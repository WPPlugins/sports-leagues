<?php
/**
 * Sports Leagues :: SportsPress mapping.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

/**
 * The SportsPress importer's mapping step: what the reader found => what Sports Leagues stores. Read-only.
 *
 * Game mapping (9c.3a):
 *   - result columns => SL score keys: the primary result = `final`, periods = `p1..pN` (by their number, not by menu
 *     order), overtime = `ov1..`, shootout = `pen`, bonus points = `bpts`; anything else (power-play goals, hits,
 *     touchdowns) is not moved;
 *   - the outcome of every game from its scores (never the outcome slug): ft / ov / pen from the OT and shootout
 *     columns, else the period sum, else the stored outcome's `ov` role - trusted only when the site has an OT or
 *     shootout column with values (the polialmeria `ganado` finding, 9c.2c);
 *   - points: the site's rule, else the SL sport preset (only when the site has a points column), else none - never a
 *     guessed rule; each game's `pts` = this site's points for its outcome (a `points_*` key already set in Sport Setup
 *     wins over the proposed one - owner pick: fill empty keys only);
 *   - the Sport Setup keys the import proposes (`num_of_periods`, `overtimes_hide`, `penalty_hide`, `points_*`).
 *
 * Config mapping (9c.3b):
 *   - the Sport Setup values (above + `sport` + the position list when the site has none), written by
 *     `Sports_Leagues_SP_Writer::write_config()` into unset keys only;
 *   - SportsPress positions => SL positions: created from the terms on a site with none, else matched by name /
 *     abbreviation / goalie alias - unmatched = no position, never appended to the site's list;
 *   - stat groups (one per SportsPress position on a site with none, a `--no--` fallback - A8), game stats from
 *     performances, season stats (a sum per game stat + `sp_statistic` equations) - each new stat keyed by `sp_source`.
 *
 * Tournament shape = 9c.3c. Plan: `.docs/plans/2026-11-sl-sportspress-import/PLAN.md` (9c.3).
 *
 * Every plan is read once per instance (memo): build a new instance after a write.
 */
class Sports_Leagues_SP_Mapping {

	/**
	 * Share of checkable games whose periods (+ overtime) add up to the final score for the site's periods to count as
	 * a score breakdown. Volleyball sets (25-20, ...) don't add up to sets won, so their period sums are never used.
	 *
	 * @var float
	 */
	const PERIODS_ADD_UP_SHARE = 0.9;

	/**
	 * Report examples per flag.
	 *
	 * @var int
	 */
	const EXAMPLES = 20;

	/**
	 * Period result slugs of the SportsPress presets (and common variants) => period number.
	 *
	 * @var array
	 */
	const PERIOD_SLUGS = [
		'first'      => 1,
		'second'     => 2,
		'third'      => 3,
		'fourth'     => 4,
		'fifth'      => 5,
		'sixth'      => 6,
		'seventh'    => 7,
		'eighth'     => 8,
		'ninth'      => 9,
		'tenth'      => 10,
		'one'        => 1,
		'two'        => 2,
		'three'      => 3,
		'four'       => 4,
		'five'       => 5,
		'six'        => 6,
		'seven'      => 7,
		'eight'      => 8,
		'nine'       => 9,
		'ten'        => 10,
		'firsthalf'  => 1,
		'secondhalf' => 2,
		'q1'         => 1,
		'q2'         => 2,
		'q3'         => 3,
		'q4'         => 4,
		'h1'         => 1,
		'h2'         => 2,
	];

	/**
	 * Overtime result slugs / labels (softball's `extra` = extra innings).
	 *
	 * @var string[]
	 */
	const OVERTIME_NAMES = [ 'ot', 'overtime', 'extratime', 'extra time', 'et', 'aet', 'extra' ];

	/**
	 * Shootout result slugs / labels.
	 *
	 * @var string[]
	 */
	const SHOOTOUT_NAMES = [ 'so', 'shootout', 'shootouts', 'shoot-out', 'pen', 'pens', 'penalties', 'ps', 'pso' ];

	/**
	 * Bonus-point result slugs / labels (rugby presets: `BP`).
	 *
	 * @var string[]
	 */
	const BONUS_NAMES = [ 'bp', 'bonus', 'bonuspoints', 'bonus points' ];

	/**
	 * SL outcome keys (the `points_*` suffixes).
	 *
	 * @var string[]
	 */
	const OUTCOMES = [ 'ft_win', 'ov_win', 'pen_win', 'draw', 'pen_loss', 'ov_loss', 'ft_loss' ];

	/**
	 * Goalkeeper position names: a SportsPress position named one of these matches an SL position named another.
	 *
	 * @var string[]
	 */
	const GOALIE_NAMES = [ 'goalie', 'goaltender', 'goalkeeper', 'keeper', 'netminder' ];

	/**
	 * ID of the fallback stat group for players with no position (A8).
	 *
	 * @var string
	 */
	const NO_POSITION_GROUP = 'sp-no-position';

	/**
	 * Sport Setup game player groups the import adds on a site with none (9c.5a, owner pick 3): starters / bench.
	 *
	 * @var array
	 */
	const LINEUP_GROUPS = [
		'starter' => 'sp-lineup',
		'sub'     => 'sp-substitutes',
	];

	/**
	 * SL stat type per SportsPress performance format (`equation` => `calculated` when it parses; `text` = skipped).
	 *
	 * @var array
	 */
	const FORMAT_TYPES = [
		'number'   => 'simple',
		'time'     => 'time',
		'checkbox' => 'simple',
	];

	/**
	 * A `sp_day` value that is a round number (`3`, `3.`) - anything else (a date, `Final`) makes no game day.
	 *
	 * @var string
	 */
	const GAME_DAY_PATTERN = '/^(\d{1,4})\.?$/';

	/**
	 * Reader.
	 *
	 * @var Sports_Leagues_SP_Reader
	 */
	private $reader;

	/**
	 * Per-instance memo.
	 *
	 * @var array
	 */
	private $memo = [];

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues_SP_Reader $reader Reader.
	 */
	public function __construct( Sports_Leagues_SP_Reader $reader ) {
		$this->reader = $reader;
	}

	/**
	 * Reader the mapping reads from (the writer shares its per-request memo).
	 *
	 * @return Sports_Leagues_SP_Reader
	 */
	public function get_reader(): Sports_Leagues_SP_Reader {
		return $this->reader;
	}

	/*
	|--------------------------------------------------------------------------
	| Result columns
	|--------------------------------------------------------------------------
	*/

	/**
	 * Result column slug => SL score key.
	 *
	 * Slug first, then the label (`1st`, `2nd Half`, `2.`, `Q3`, `OT`, `SO`, `BP`). Periods are numbered by what they
	 * say, then menu order; numbers that skip (`1`, `2`, `4`) close up to `p1..p3`. One shootout and one bonus column
	 * at most - a second one is not moved.
	 *
	 * @return array {columns: [slug => {key, kind: final|period|overtime|shootout|bonus|none, title}],
	 *               periods: int, overtimes: int, shootout: string (slug), bonus: string (slug)}
	 */
	public function get_result_map(): array {
		if ( isset( $this->memo['result_map'] ) ) {
			return $this->memo['result_map'];
		}

		$primary = $this->reader->get_primary_result_key();
		$results = $this->reader->get_config()['sp_result'];

		uasort( $results, fn( $a, $b ) => [ $a['order'], $a['id'] ] <=> [ $b['order'], $b['id'] ] );

		$columns   = [];
		$periods   = [];
		$overtimes = [];
		$shootout  = '';
		$bonus     = '';

		foreach ( $results as $slug => $result ) {
			$slug  = (string) $slug;
			$kind  = $slug === $primary ? 'final' : $this->result_kind( $slug, (string) $result['title'] );

			if ( 'final' !== $kind ) {
				/**
				 * What one SportsPress result column is to Sports Leagues (the primary result stays `final`).
				 *
				 * A site's own column the name rules misread (`pp` typed as overtime, a `4th` that is no period)
				 * is one snippet. Anything but the 5 kinds is ignored.
				 *
				 * @since 0.15.0
				 *
				 * @param string $kind  period|overtime|shootout|bonus|none.
				 * @param string $slug  Result slug.
				 * @param string $title Result label.
				 */
				$filtered = apply_filters( 'sports-leagues/sp_import/result_kind', $kind, $slug, (string) $result['title'] );
				$kind     = in_array( $filtered, [ 'period', 'overtime', 'shootout', 'bonus', 'none' ], true ) ? $filtered : $kind;
			}
			$entry = [
				'key'   => 'final' === $kind ? 'final' : '',
				'kind'  => $kind,
				'title' => (string) $result['title'],
			];

			if ( 'period' === $kind ) {
				$periods[ $slug ] = $this->period_number( $slug, (string) $result['title'] );
			} elseif ( 'overtime' === $kind ) {
				$overtimes[] = $slug;
			} elseif ( 'shootout' === $kind ) {
				if ( '' === $shootout ) {
					$shootout     = $slug;
					$entry['key'] = 'pen';
				} else {
					$entry['kind'] = 'none';
				}
			} elseif ( 'bonus' === $kind ) {
				if ( '' === $bonus ) {
					$bonus        = $slug;
					$entry['key'] = 'bpts';
				} else {
					$entry['kind'] = 'none';
				}
			}

			$columns[ $slug ] = $entry;
		}

		// Stable: equal numbers keep menu order.
		$order = array_flip( array_keys( $periods ) );
		uksort( $periods, fn( $a, $b ) => [ $periods[ $a ], $order[ $a ] ] <=> [ $periods[ $b ], $order[ $b ] ] );

		$number = 0;

		foreach ( array_keys( $periods ) as $slug ) {
			$columns[ $slug ]['key'] = 'p' . ( ++$number );
		}

		foreach ( $overtimes as $index => $slug ) {
			$columns[ $slug ]['key'] = 'ov' . ( $index + 1 );
		}

		$this->memo['result_map'] = [
			'columns'   => $columns,
			'periods'   => count( $periods ),
			'overtimes' => count( $overtimes ),
			'shootout'  => $shootout,
			'bonus'     => $bonus,
		];

		return $this->memo['result_map'];
	}

	/**
	 * Kind of one non-primary result column.
	 *
	 * @param string $slug  Result slug.
	 * @param string $title Result label.
	 *
	 * @return string period|overtime|shootout|bonus|none
	 */
	private function result_kind( string $slug, string $title ): string {
		$label = self::label_key( $title );

		foreach ( [ $slug, $label ] as $name ) {
			if ( in_array( $name, self::SHOOTOUT_NAMES, true ) ) {
				return 'shootout';
			}

			if ( in_array( $name, self::OVERTIME_NAMES, true ) ) {
				return 'overtime';
			}

			if ( in_array( $name, self::BONUS_NAMES, true ) ) {
				return 'bonus';
			}
		}

		return $this->period_number( $slug, $title ) ? 'period' : 'none';
	}

	/**
	 * Period number of a result column: the slug (`first`, `one`, `q3`), else a label that starts with it (`1`, `1st`,
	 * `2nd Half`, `3.`, `Q2`). 0 = not a period.
	 *
	 * @param string $slug  Result slug.
	 * @param string $title Result label.
	 *
	 * @return int
	 */
	private function period_number( string $slug, string $title ): int {
		if ( isset( self::PERIOD_SLUGS[ $slug ] ) ) {
			return self::PERIOD_SLUGS[ $slug ];
		}

		$label = self::label_key( $title );

		if ( preg_match( '/^q?([1-9]\d?)(?:st|nd|rd|th|\.)?(?:\s+\S+)?$/', $label, $m ) ) {
			return (int) $m[1];
		}

		return 0;
	}

	/**
	 * Comparison key of a label: entities decoded, `&nbsp;` gone, lowercase, single spaces.
	 *
	 * @param string $label Label.
	 *
	 * @return string
	 */
	private static function label_key( string $label ): string {
		$label = str_replace( "\xC2\xA0", ' ', html_entity_decode( $label, ENT_QUOTES | ENT_HTML5, 'UTF-8' ) );

		return trim( preg_replace( '/\s+/u', ' ', mb_strtolower( $label ) ) );
	}

	/*
	|--------------------------------------------------------------------------
	| Site scan
	|--------------------------------------------------------------------------
	*/

	/**
	 * One pass over the events: do the periods add up to the final score, and which columns hold values.
	 *
	 * A checkable game = played, every period column typed on both sides. It adds up when periods + overtime = final on both
	 * sides, or the loser's do and the winner's are one short (a shootout goal counted in the final - hockey). Events
	 * the importer skips (player mode, not two teams) are left out.
	 *
	 * @return array {events: int, played: int, period_checkable: int, period_consistent: int, periods_add_up: bool,
	 *               overtime_games: int, shootout_games: int, bonus_games: int, ov_trusted: bool}
	 */
	public function get_scan(): array {
		if ( isset( $this->memo['scan'] ) ) {
			return $this->memo['scan'];
		}

		$scan = [
			'events'            => 0,
			'played'            => 0,
			'period_checkable'  => 0,
			'period_consistent' => 0,
			'periods_add_up'    => false,
			'overtime_games'    => 0,
			'shootout_games'    => 0,
			'bonus_games'       => 0,
			'ov_trusted'        => false,
		];

		$this->each_event(
			function ( array $event ) use ( &$scan ) {
				$scan['events']++;

				$values = $this->side_values( $event );

				if ( null === $values['home']['final'] || null === $values['away']['final'] ) {
					return;
				}

				$scan['played']++;

				if ( $values['home']['has_ov'] || $values['away']['has_ov'] ) {
					$scan['overtime_games']++;
				}

				if ( $this->has_shootout_score( $values ) ) {
					$scan['shootout_games']++;
				}

				if ( null !== $values['home']['bpts'] || null !== $values['away']['bpts'] ) {
					$scan['bonus_games']++;
				}

				if ( ! $values['home']['has_periods'] || ! $values['away']['has_periods'] ) {
					return;
				}

				$scan['period_checkable']++;

				$home = $values['home']['regulation'] + $values['home']['ov'];
				$away = $values['away']['regulation'] + $values['away']['ov'];

				$adds_up = ( $home === $values['home']['final'] && $away === $values['away']['final'] )
					|| ( $home === $away && abs( $values['home']['final'] - $values['away']['final'] ) === 1
						&& min( $values['home']['final'], $values['away']['final'] ) === $home );

				if ( $adds_up ) {
					$scan['period_consistent']++;
				}
			}
		);

		$scan['periods_add_up'] = $scan['period_checkable'] > 0 && $scan['period_consistent'] / $scan['period_checkable'] >= self::PERIODS_ADD_UP_SHARE;
		$scan['ov_trusted']     = $scan['overtime_games'] + $scan['shootout_games'] > 0;

		$this->memo['scan'] = $scan;

		return $scan;
	}

	/**
	 * Run a callback on every event the importer maps (team mode, two teams), batch by batch.
	 *
	 * @param callable $callback Gets the reader's normalized event.
	 */
	private function each_event( callable $callback ): void {
		$cursor = 0;

		do {
			$batch = $this->reader->get_events( $cursor );

			foreach ( $batch['events'] as $event ) {
				if ( array_intersect( [ 'player_mode', 'too_many', 'too_few' ], $event['team_flags'] ) ) {
					continue;
				}

				$callback( $event );
			}

			$cursor = $batch['next'];
		} while ( $cursor );
	}

	/**
	 * Both sides' numbers, read through the result map.
	 *
	 * @param array $event Reader event.
	 *
	 * `has_periods` = every period column holds a number (a game with a period left blank - a lost period, a 7-inning
	 * game on a 10-inning site - says nothing about the regulation score).
	 *
	 * @return array [home|away] => {final: int|null, regulation: int, has_periods: bool, ov: int, has_ov: bool,
	 *               pen: int|null, bpts: int|null}
	 */
	private function side_values( array $event ): array {
		$map = $this->get_result_map();
		$out = [];

		foreach ( [ 'home', 'away' ] as $side ) {
			$row     = $event[ $side . '_results' ];
			$periods = 0;
			$values  = [
				'final'       => $event[ $side . '_score' ]['value'],
				'regulation'  => 0,
				'has_periods' => false,
				'ov'          => 0,
				'has_ov'      => false,
				'pen'         => null,
				'bpts'        => null,
			];

			foreach ( $map['columns'] as $slug => $column ) {
				$value = Sports_Leagues_SP_Reader::parse_score( $row[ $slug ] ?? '' )['value'];

				if ( null === $value ) {
					continue;
				}

				switch ( $column['kind'] ) {
					case 'period':
						$values['regulation'] += $value;
						++$periods;
						break;

					case 'overtime':
						$values['ov'] += $value;
						$values['has_ov'] = $values['has_ov'] || 0 !== $value;
						break;

					case 'shootout':
						if ( 'pen' === $column['key'] ) {
							$values['pen'] = $value;
						}
						break;

					case 'bonus':
						if ( 'bpts' === $column['key'] ) {
							$values['bpts'] = $value;
						}
						break;
				}
			}

			$values['has_periods'] = $map['periods'] > 0 && $periods === $map['periods'];

			$out[ $side ] = $values;
		}

		return $out;
	}

	/**
	 * A shootout score: any value above 0 on either side. A blank side counts as 0 (augsburger types `1` for the
	 * winner only).
	 *
	 * @param array $values side_values() output.
	 *
	 * @return bool
	 */
	private function has_shootout_score( array $values ): bool {
		return ( $values['home']['pen'] ?? 0 ) + ( $values['away']['pen'] ?? 0 ) > 0;
	}

	/**
	 * Winner of the shootout score ('' = none or level).
	 *
	 * @param array $values side_values() output.
	 *
	 * @return string home|away|''
	 */
	private function shootout_winner( array $values ): string {
		$home = $values['home']['pen'] ?? 0;
		$away = $values['away']['pen'] ?? 0;

		return $home === $away ? '' : ( $home > $away ? 'home' : 'away' );
	}

	/*
	|--------------------------------------------------------------------------
	| Points
	|--------------------------------------------------------------------------
	*/

	/**
	 * The points rule the import uses.
	 *
	 * Source `site` = the site's points column read by the reader (`ov` roles folded into `all` unless the scan trusts
	 * them); `preset` = the site has a points column but no readable rule, and the SL sport (this site's, else the one
	 * the SportsPress sport maps to) has points in its Sport Setup preset (every preset since 0.15.0); `none` = no rule
	 * (no points column, or a points column with no preset to fall back on - SL `other`).
	 *
	 * `effective` = what each game's `pts` uses: a `points_*` key already set on this site wins, else the proposed one.
	 *
	 * @return array {source: site|preset|filter|none, sport: string (SL slug the preset came from), column: string,
	 *               proposed: [points_* => int|float], effective: [points_* => int|float|''], kept: string[] (keys
	 *               this site already set that differ from the proposed value)}
	 */
	public function get_points(): array {
		if ( isset( $this->memo['points'] ) ) {
			return $this->memo['points'];
		}

		$rule  = $this->reader->get_points_rule( ! $this->get_scan()['ov_trusted'] );
		$sport = $this->reader->get_sport();
		$slug  = '' !== $sport['site_sport'] ? $sport['site_sport'] : ( 'sl' === $sport['route'] ? $sport['sport'] : '' );
		$out   = [
			'source'    => 'none',
			'sport'     => '',
			'column'    => $rule['column'],
			'proposed'  => [],
			'effective' => [],
			'kept'      => [],
		];

		if ( $rule['points'] ) {
			$out['source']   = 'site';
			$out['proposed'] = $rule['points'];
		} elseif ( '' !== $rule['column'] && '' !== $slug ) {
			$preset = Sports_Leagues_Config::get_recommended_configs()[ $slug ] ?? [];

			foreach ( self::OUTCOMES as $outcome ) {
				if ( isset( $preset[ 'points_' . $outcome ] ) && is_numeric( $preset[ 'points_' . $outcome ] ) ) {
					$out['proposed'][ 'points_' . $outcome ] = 0 + $preset[ 'points_' . $outcome ];
				}
			}

			if ( $out['proposed'] ) {
				$out['source'] = 'preset';
				$out['sport']  = $slug;
			}
		}

		/**
		 * The points rule the import proposes (and each game's `pts` uses where Sport Setup has no value).
		 *
		 * The importer never guesses one: a site whose rule can't be read (hockey ties, a points column with no
		 * preset) gets its rule from a snippet. Only the 7 `points_*` keys with numbers are kept; a changed rule
		 * reads as source `filter`.
		 *
		 * @since 0.15.0
		 *
		 * @param array  $proposed points_* => int|float.
		 * @param string $source   site|preset|none.
		 * @param array  $rule     The reader's points rule (get_points_rule()).
		 */
		$filtered = apply_filters( 'sports-leagues/sp_import/points', $out['proposed'], $out['source'], $rule );

		// Both sides in one shape (OUTCOMES order, numbers): the reader's rule comes in its own key order.
		$normalize = static function ( $points ): array {
			$clean = [];

			foreach ( self::OUTCOMES as $outcome ) {
				if ( is_array( $points ) && isset( $points[ 'points_' . $outcome ] ) && is_numeric( $points[ 'points_' . $outcome ] ) ) {
					$clean[ 'points_' . $outcome ] = 0 + $points[ 'points_' . $outcome ];
				}
			}

			return $clean;
		};

		if ( is_array( $filtered ) && $normalize( $filtered ) !== $normalize( $out['proposed'] ) ) {
			$out['proposed'] = $normalize( $filtered );
			$out['source']   = 'filter';
		}

		foreach ( self::OUTCOMES as $outcome ) {
			$key    = 'points_' . $outcome;
			$stored = Sports_Leagues_Config::get_value( $key, '' );

			if ( is_scalar( $stored ) && is_numeric( $stored ) ) {
				$out['effective'][ $key ] = 0 + $stored;

				if ( isset( $out['proposed'][ $key ] ) && (float) $out['proposed'][ $key ] !== (float) $stored ) {
					$out['kept'][] = $key;
				}
			} else {
				$out['effective'][ $key ] = $out['proposed'][ $key ] ?? '';
			}
		}

		$this->memo['points'] = $out;

		return $out;
	}

	/*
	|--------------------------------------------------------------------------
	| Sport Setup keys
	|--------------------------------------------------------------------------
	*/

	/**
	 * Sport Setup values the import proposes. Written in 9c.3b / 9c.4 into keys this site hasn't set (owner pick).
	 *
	 * `num_of_periods` only when the site has period columns; `overtimes_hide` / `penalty_hide` = shown when a mapped
	 * column holds values in a played game, else hidden; `points_*` = get_points() proposed.
	 *
	 * @return array config key => value (strings, as Sport Setup stores them)
	 */
	public function get_config_proposal(): array {
		$map  = $this->get_result_map();
		$scan = $this->get_scan();
		$out  = [];

		if ( $map['periods'] > 0 ) {
			$out['num_of_periods'] = (string) min( 20, $map['periods'] );
		}

		$out['overtimes_hide'] = $map['overtimes'] > 0 && $scan['overtime_games'] > 0 ? '' : 'hide';
		$out['penalty_hide']   = '' !== $map['shootout'] && $scan['shootout_games'] > 0 ? '' : 'hide';

		foreach ( $this->get_points()['proposed'] as $key => $value ) {
			$out[ $key ] = (string) $value;
		}

		return $out;
	}

	/**
	 * Everything the import offers Sport Setup: get_config_proposal() + `sport` (the SL sport the SportsPress preset
	 * maps to) + `game_player_groups` (Lineup / Substitutes, only on a site with no game groups and only when events
	 * list players - owner pick 3, 9c.5) + `position` (only on a site with no positions: the SportsPress terms become
	 * the list). `Sports_Leagues_Config::fill_empty()` decides per key - the site's own values win.
	 *
	 * @return array config key => value
	 */
	public function get_config_plan(): array {
		$values = $this->get_config_proposal();
		$sport  = $this->reader->get_sport();

		if ( 'sl' === $sport['route'] && '' !== $sport['sport'] ) {
			$values['sport'] = $sport['sport'];
		}

		if ( ! Sports_Leagues_Config::get_value( 'game_player_groups', [] ) && $this->reader->has_event_players() ) {
			$values['game_player_groups'] = [
				[
					'name' => __( 'Lineup', 'sports-leagues' ),
					'id'   => self::LINEUP_GROUPS['starter'],
				],
				[
					'name' => __( 'Substitutes', 'sports-leagues' ),
					'id'   => self::LINEUP_GROUPS['sub'],
				],
			];
		}

		/**
		 * Sport Setup values the import offers (written only into keys the site hasn't set). Values are cleaned
		 * and checked by `Sports_Leagues_Config::fill_empty()`. The position list isn't here: it follows the
		 * position map (`sports-leagues/sp_import/position`).
		 *
		 * @since 0.15.0
		 *
		 * @param array                    $values Config key => value.
		 * @param Sports_Leagues_SP_Reader $reader Reader.
		 */
		$filtered = apply_filters( 'sports-leagues/sp_import/config', $values, $this->reader );
		$values   = is_array( $filtered ) ? array_diff_key( $filtered, [ 'position' => true ] ) : $values;

		$create = $this->get_position_map()['create'];

		if ( $create ) {
			$values['position'] = $create;
		}

		return $values;
	}

	/**
	 * What the run would do to Sport Setup, without writing: `Sports_Leagues_Config::fill_empty()` on a dry run over
	 * get_config_plan(), plus the site's current values (the wizard's "Kept" badges - a lineup group or position list
	 * the site already has is never offered, so it shows as the site's value).
	 *
	 * @return array {offered: get_config_plan(), write: string[] (keys the run fills), kept: string[] (set keys whose
	 *               value differs from the offered one), site: [key => current value, null = unset], error: string
	 *               (a value Sport Setup refuses - the run would skip the config step with this code; '' = none)}
	 */
	public function get_setup_check(): array {
		$values = $this->get_config_plan();
		$result = sports_leagues()->config->fill_empty( $values, 'sportspress', true );
		$keys   = array_merge( [ 'sport', 'num_of_periods', 'overtimes_hide', 'penalty_hide', 'game_player_groups', 'position' ], array_map( fn( $outcome ) => 'points_' . $outcome, self::OUTCOMES ) );
		$site   = [];

		foreach ( array_unique( array_merge( $keys, array_keys( $values ) ) ) as $key ) {
			$site[ $key ] = Sports_Leagues_Config::get_value( $key, null );
		}

		return [
			'offered' => $values,
			'write'   => is_wp_error( $result ) ? [] : $result['written'],
			'kept'    => is_wp_error( $result ) ? [] : $result['kept'],
			'site'    => $site,
			'error'   => is_wp_error( $result ) ? $result->get_error_code() : '',
		];
	}

	/**
	 * Labels of the game mapping flags (map_event() `flags`; the writer logs them as game notes too).
	 *
	 * @return array flag => label
	 */
	public static function get_flag_labels(): array {
		return [
			'level_shootout'        => __( 'Level score, the shootout decided it', 'sports-leagues' ),
			'level_score_decided'   => __( 'Level score with a winner marked in SportsPress - imported as a shootout win', 'sports-leagues' ),
			'shootout_from_periods' => __( 'Shootout win read from the period scores', 'sports-leagues' ),
			'extra_time_unknown'    => __( 'Overtime win read from the period scores', 'sports-leagues' ),
			'overtime_from_outcome' => __( 'Overtime win read from the SportsPress outcome', 'sports-leagues' ),
		];
	}

	/*
	|--------------------------------------------------------------------------
	| Positions
	|--------------------------------------------------------------------------
	*/

	/**
	 * SportsPress positions => SL position IDs.
	 *
	 * A site with no SL positions gets the SportsPress terms as its list (`created`): one SL position per name, its ID
	 * as Sport Setup gives one (the name, `-2` on a clash). Else per term: an SL position with the same name or
	 * abbreviation (`match`), else goalkeeper names on both sides (`alias`), else none - the player gets no position
	 * and the `--no--` stat group. Nothing is added to a site's own list (owner pick: its config wins). A term no player
	 * and no performance lists is not created (`unused`).
	 *
	 * @return array {terms: [term_id => {name, slug, sl: string ('' = none), source: created|match|alias|unused|none|filter}],
	 *               create: list of {name, id, abbr} ([] on a site with positions)}
	 */
	public function get_position_map(): array {
		if ( isset( $this->memo['positions'] ) ) {
			return $this->memo['positions'];
		}

		$terms = $this->reader->get_terms( 'sp_position' );
		$rows  = Sports_Leagues_Config::get_value( 'position', [] );
		$rows  = is_array( $rows ) ? array_values( array_filter( $rows, fn( $row ) => is_array( $row ) && '' !== (string) ( $row['id'] ?? '' ) ) ) : [];
		$out   = [
			'terms'  => [],
			'create' => [],
		];

		$entry = fn( array $term, string $sl, string $source ) => [
			'name'   => $term['name'],
			'slug'   => (string) $term['slug'],
			'sl'     => $sl,
			'source' => $source,
		];

		if ( ! $rows ) {
			$by_name = [];
			$ids     = [];
			$used    = [];

			// Only positions a player or a performance lists: preset bases leave dozens of unused ones (rowletteagles 44).
			foreach ( array_merge( $this->reader->get_players(), $this->reader->get_performances() ) as $item ) {
				foreach ( $item['positions'] as $term_id ) {
					$used[ $term_id ] = true;
				}
			}

			foreach ( $terms as $term_id => $term ) {
				// As Sport Setup cleans a position name.
				$name = trim( sanitize_text_field( $term['name'] ) );

				if ( '' === $name || ! isset( $used[ $term_id ] ) ) {
					$out['terms'][ $term_id ] = $entry( $term, '', '' === $name ? 'none' : 'unused' );
					continue;
				}

				$key = self::label_key( $name );

				if ( ! isset( $by_name[ $key ] ) ) {
					$position_id = $name;
					$counter     = 1;

					while ( isset( $ids[ $position_id ] ) ) {
						$position_id = $name . '-' . ( ++$counter );
					}

					$ids[ $position_id ] = true;
					$by_name[ $key ]     = $position_id;
					$out['create'][]     = [
						'name' => $name,
						'id'   => $position_id,
						'abbr' => '',
					];
				}

				$out['terms'][ $term_id ] = $entry( $term, $by_name[ $key ], 'created' );
			}

			$this->memo['positions'] = $this->filter_positions( $out, array_column( $out['create'], 'id' ) );

			return $this->memo['positions'];
		}

		$goalie = '';

		foreach ( $rows as $row ) {
			if ( in_array( self::label_key( (string) ( $row['name'] ?? '' ) ), self::GOALIE_NAMES, true ) ) {
				$goalie = (string) $row['id'];
				break;
			}
		}

		foreach ( $terms as $term_id => $term ) {
			$sl = $this->reader->match_position( $term['name'] );

			if ( '' !== $sl ) {
				$out['terms'][ $term_id ] = $entry( $term, $sl, 'match' );
			} elseif ( '' !== $goalie && in_array( self::label_key( $term['name'] ), self::GOALIE_NAMES, true ) ) {
				$out['terms'][ $term_id ] = $entry( $term, $goalie, 'alias' );
			} else {
				$out['terms'][ $term_id ] = $entry( $term, '', 'none' );
			}
		}

		$this->memo['positions'] = $this->filter_positions( $out, array_map( 'strval', array_column( $rows, 'id' ) ) );

		return $this->memo['positions'];
	}

	/**
	 * The `sports-leagues/sp_import/position` filter over a position map.
	 *
	 * @param array    $out     get_position_map() output.
	 * @param string[] $allowed SL position IDs a term may map to (the site's list, or the one the import creates).
	 *
	 * @return array Same shape; a term the filter moved gets source `filter`.
	 */
	private function filter_positions( array $out, array $allowed ): array {
		$terms = $this->reader->get_terms( 'sp_position' );

		foreach ( $out['terms'] as $term_id => $position ) {
			/**
			 * SL position a SportsPress position maps to ('' = none: the player gets no position and the `--no--`
			 * stat group). Only an ID from the site's list - or from the list the import creates on a site with
			 * none - is taken; anything else is ignored. A snippet can't add positions.
			 *
			 * @since 0.15.0
			 *
			 * @param string $sl     SL position ID.
			 * @param array  $term   SportsPress term {id, name, slug, parent}.
			 * @param string $source created|match|alias|unused|none.
			 */
			$sl = apply_filters( 'sports-leagues/sp_import/position', $position['sl'], $terms[ $term_id ], $position['source'] );
			$sl = is_scalar( $sl ) ? (string) $sl : $position['sl'];

			if ( $sl !== $position['sl'] && ( '' === $sl || in_array( $sl, $allowed, true ) ) ) {
				$out['terms'][ $term_id ]['sl']     = $sl;
				$out['terms'][ $term_id ]['source'] = 'filter';
			}
		}

		return $out;
	}

	/*
	|--------------------------------------------------------------------------
	| Player stats
	|--------------------------------------------------------------------------
	*/

	/**
	 * Player stats the import adds: stat groups, game stats (one per performance), season stats.
	 *
	 * - Groups: on a site with none, one per SportsPress position that a performance lists and that maps to an SL
	 *   position (ID `sp-<term slug>`); a fallback group for `--no--` (A8) when no group lists it. A site's own groups
	 *   are kept as they are.
	 * - Game stats: number => `simple`, time => `time`, checkbox => `simple` (1 / blank), equation => `calculated` when
	 *   it is two imported stats joined by + - / (`* 100` = percent), text => skipped. Name = the description (`Goals`),
	 *   short name = the title (`G`). Groups: those listing an SL position of the performance's positions (no positions
	 *   = every group), plus every `--no--` group.
	 * - Season stats: a sum per entered game stat; `sp_statistic` `$eventsplayed` => `played` (SL's per-game played flag
	 *   - a hidden one, source `played`, when only a `… / $eventsplayed` statistic needs it); two-variable equations over
	 *   those => `calculated`; one performance alone = its sum (skipped, `same_as_sum`). `$eventsattended` /
	 *   `$eventsstarted` have no SL counterpart (`equation_variable`).
	 *
	 * A stat imported before (same `sp_source`) is reused as it is - renamed, regrouped or hidden on the site stays so.
	 * New stats carry `new-g-N` / `new-s-N` refs that the writer posts through `sanitize_stat_options()`.
	 *
	 * @return array {groups: list of stored groups + new ones, each with `status` existing|new;
	 *               game / season: list of {source, ref: int|string, status: existing|new, stat: fields to post};
	 *               skipped: list of {source, title, reason: text|format|equation|equation_variable|same_as_sum|filter};
	 *               positions_no_group: SportsPress term IDs whose SL position no group lists}
	 */
	public function get_stat_plan(): array {
		if ( isset( $this->memo['stat_plan'] ) ) {
			return $this->memo['stat_plan'];
		}

		$stored       = sports_leagues()->player_stats->get_stat_options();
		$positions    = $this->get_position_map()['terms'];
		$performances = $this->reader->get_performances();
		$statistics   = $this->reader->get_statistics();
		$order        = fn( $a, $b ) => [ $a['order'], $a['id'] ] <=> [ $b['order'], $b['id'] ];
		$plan         = [
			'groups'             => [],
			'game'               => [],
			'season'             => [],
			'skipped'            => [],
			'positions_no_group' => [],
		];

		uasort( $performances, $order );
		uasort( $statistics, $order );

		/*
		| Groups
		*/
		foreach ( $stored['stat_groups'] as $group ) {
			$plan['groups'][] = array_merge( $group, [ 'status' => 'existing' ] );
		}

		$listed = [];

		foreach ( $performances as $performance ) {
			foreach ( $performance['positions'] as $term_id ) {
				$listed[ $term_id ] = true;
			}
		}

		if ( ! $stored['stat_groups'] ) {
			$roles_taken = [];

			foreach ( $positions as $term_id => $position ) {
				if ( ! isset( $listed[ $term_id ] ) || '' === $position['sl'] || isset( $roles_taken[ $position['sl'] ] ) ) {
					continue;
				}

				$roles_taken[ $position['sl'] ] = true;
				$plan['groups'][]               = [
					'id'     => 'sp-' . $position['slug'],
					'name'   => $position['name'],
					'type'   => 'custom',
					'roles'  => [ $position['sl'] ],
					'status' => 'new',
				];
			}
		}

		$roles_of = fn( array $group ) => array_map( 'strval', (array) ( $group['roles'] ?? [] ) );
		$custom   = array_values( array_filter( $plan['groups'], fn( $group ) => 'roster' !== ( $group['type'] ?? '' ) ) );

		if ( ! array_filter( $custom, fn( $group ) => in_array( '--no--', $roles_of( $group ), true ) ) ) {
			$fallback = [
				'id'     => self::NO_POSITION_GROUP,
				'name'   => __( 'Players', 'sports-leagues' ),
				'type'   => 'custom',
				'roles'  => [ '--no--' ],
				'status' => 'new',
			];

			$plan['groups'][] = $fallback;
			$custom[]         = $fallback;
		}

		$all_groups = array_map( fn( $group ) => (string) $group['id'], $custom );

		// Groups of a performance: those listing an SL position of its positions (none listed = all), + `--no--` groups.
		$groups_for = function ( array $term_ids ) use ( $custom, $positions, $roles_of, $all_groups ): array {
			if ( ! $term_ids ) {
				return $all_groups;
			}

			$roles = [];

			foreach ( $term_ids as $term_id ) {
				if ( '' !== ( $positions[ $term_id ]['sl'] ?? '' ) ) {
					$roles[] = $positions[ $term_id ]['sl'];
				}
			}

			$ids = [];

			foreach ( $custom as $group ) {
				if ( array_intersect( $roles, $roles_of( $group ) ) || in_array( '--no--', $roles_of( $group ), true ) ) {
					$ids[] = (string) $group['id'];
				}
			}

			return $ids;
		};

		foreach ( array_keys( $listed ) as $term_id ) {
			$sl = $positions[ $term_id ]['sl'] ?? '';

			if ( '' !== $sl && ! array_filter( $custom, fn( $group ) => in_array( $sl, $roles_of( $group ), true ) ) ) {
				$plan['positions_no_group'][] = $term_id;
			}
		}

		/*
		| Stats
		*/
		$existing = [
			'columns_game'   => [],
			'columns_season' => [],
		];

		foreach ( array_keys( $existing ) as $list_key ) {
			foreach ( $stored[ $list_key ] as $stat ) {
				if ( '' !== (string) ( $stat['sp_source'] ?? '' ) && absint( $stat['id'] ?? 0 ) ) {
					$existing[ $list_key ][ (string) $stat['sp_source'] ] = absint( $stat['id'] );
				}
			}
		}

		$counter = [
			'columns_game'   => 0,
			'columns_season' => 0,
		];

		// Plan one stat; null = a snippet skipped it (its season sum / equations then skip too, `equation_variable`).
		$add = function ( string $list_key, string $source, array $stat ) use ( &$plan, &$counter, $existing ) {
			$new = ! isset( $existing[ $list_key ][ $source ] );

			if ( $new ) {
				/**
				 * A player stat the import adds (stats imported before are kept as the site has them). False skips
				 * it; fields are cleaned by the Stats save (`sanitize_stat_options()`), and the type, ID and
				 * references stay the importer's.
				 *
				 * @since 0.15.0
				 *
				 * @param array|false $stat     Stat fields (name, abbr, visibility, groups, digits, ...).
				 * @param string      $source   `performance:<slug>`, `sum:<slug>`, `statistic:<slug>` or `played`.
				 * @param string      $list_key columns_game|columns_season.
				 */
				$filtered = apply_filters( 'sports-leagues/sp_import/stat', $stat, $source, $list_key );

				if ( false === $filtered ) {
					$plan['skipped'][] = [
						'source' => $source,
						'title'  => '' !== $stat['abbr'] ? $stat['abbr'] : $stat['name'],
						'reason' => 'filter',
					];

					return null;
				}

				if ( is_array( $filtered ) ) {
					$keep = array_intersect_key( $stat, array_flip( [ 'type', 'game_field_id', 'field_1', 'field_2', 'field_3', 'calc', 'result' ] ) );
					$stat = array_merge( $filtered, $keep );
				}
			}

			$row = [
				'source' => $source,
				'ref'    => $new ? ( 'columns_game' === $list_key ? 'new-g-' : 'new-s-' ) . ( ++$counter[ $list_key ] ) : $existing[ $list_key ][ $source ],
				'status' => $new ? 'new' : 'existing',
				'stat'   => $new ? $stat : [],
			];

			$plan[ 'columns_game' === $list_key ? 'game' : 'season' ][] = $row;

			return $row['ref'];
		};

		$skip = function ( string $source, string $title, string $reason ) use ( &$plan ) {
			$plan['skipped'][] = [
				'source' => $source,
				'title'  => $title,
				'reason' => $reason,
			];
		};

		$names = fn( array $item ) => '' !== $item['description'] ? [ $item['description'], $item['title'] ] : [ $item['title'], '' ];

		// Game stats entered per game (number, time, checkbox).
		$entered = [];

		foreach ( $performances as $slug => $performance ) {
			$source = 'performance:' . $slug;

			if ( 'equation' === $performance['format'] ) {
				continue;
			}

			if ( ! isset( self::FORMAT_TYPES[ $performance['format'] ] ) ) {
				$skip( $source, $performance['title'], 'text' === $performance['format'] ? 'text' : 'format' );
				continue;
			}

			[ $name, $abbr ] = $names( $performance );

			$type = self::FORMAT_TYPES[ $performance['format'] ];
			$stat = [
				'type'       => $type,
				'name'       => $name,
				'abbr'       => $abbr,
				'visibility' => '',
				'groups'     => $groups_for( $performance['positions'] ),
			];

			if ( 'simple' === $type ) {
				$stat += [
					'prefix'  => '',
					'postfix' => '',
					'digits'  => self::digits( $performance['precision'] ),
				];
			}

			$ref = $add( 'columns_game', $source, $stat );

			if ( null !== $ref ) {
				$entered[ $slug ] = array_merge( $stat, [ 'ref' => $ref ] );
			}
		}

		// Equation performances: calculated from two entered game stats.
		foreach ( $performances as $slug => $performance ) {
			if ( 'equation' !== $performance['format'] ) {
				continue;
			}

			$source = 'performance:' . $slug;
			$parsed = self::parse_stat_equation( $performance['equation'] );

			if ( ! $parsed || '' === $parsed['calc'] ) {
				$skip( $source, $performance['title'], 'equation' );
				continue;
			}

			if ( ! isset( $entered[ $parsed['a'] ], $entered[ $parsed['b'] ] ) ) {
				$skip( $source, $performance['title'], 'equation_variable' );
				continue;
			}

			[ $name, $abbr ] = $names( $performance );

			$add(
				'columns_game',
				$source,
				[
					'type'       => 'calculated',
					'name'       => $name,
					'abbr'       => $abbr,
					'visibility' => '',
					'groups'     => $groups_for( $performance['positions'] ),
					'field_1'    => $entered[ $parsed['a'] ]['ref'],
					'field_2'    => $entered[ $parsed['b'] ]['ref'],
					'calc'       => $parsed['calc'],
					'digits'     => self::digits( $performance['precision'] ),
					'prefix'     => '',
					'postfix'    => '',
				]
			);
		}

		// Season sums, one per entered game stat. Variable name => {ref, groups}.
		$season = [];

		foreach ( $entered as $slug => $game ) {
			$stat = [
				'type'          => $game['type'],
				'name'          => $game['name'],
				'abbr'          => $game['abbr'],
				'visibility'    => '',
				'groups'        => $game['groups'],
				'game_field_id' => $game['ref'],
				'result'        => 'sum',
			];

			if ( 'simple' === $game['type'] ) {
				$stat += [
					'prefix'  => '',
					'postfix' => '',
					'digits'  => $game['digits'],
				];
			}

			$ref = $add( 'columns_season', 'sum:' . $slug, $stat );

			if ( null !== $ref ) {
				$season[ $slug ] = [
					'ref'    => $ref,
					'groups' => $game['groups'],
				];
			}
		}

		// Games played first: calculated stats may divide by it. One `played` stat at most.
		$done = [];

		foreach ( $statistics as $slug => $statistic ) {
			$parsed = self::parse_stat_equation( $statistic['equation'] );

			if ( ! $parsed || '' !== $parsed['calc'] || 'eventsplayed' !== $parsed['a'] || isset( $season['eventsplayed'] ) ) {
				continue;
			}

			[ $name, $abbr ] = $names( $statistic );

			$done[ $slug ] = true;
			$ref           = $add(
				'columns_season',
				'statistic:' . $slug,
				[
					'type'       => 'played',
					'name'       => $name,
					'abbr'       => $abbr,
					'visibility' => '',
					'groups'     => $all_groups,
				]
			);

			if ( null !== $ref ) {
				$season['eventsplayed'] = [
					'ref'    => $ref,
					'groups' => $all_groups,
				];
			}
		}

		// No `$eventsplayed` statistic but a per-game ratio needs it (basketball's G is `$eventsattended`): a hidden one.
		if ( ! isset( $season['eventsplayed'] ) && ! $done ) {
			foreach ( $statistics as $statistic ) {
				$parsed = self::parse_stat_equation( $statistic['equation'] );

				if ( $parsed && '' !== $parsed['calc'] && 'eventsplayed' === $parsed['b'] && isset( $season[ $parsed['a'] ] ) ) {
					$ref = $add(
						'columns_season',
						'played',
						[
							'type'       => 'played',
							'name'       => __( 'Games played', 'sports-leagues' ),
							'abbr'       => _x( 'GP', 'games played, short', 'sports-leagues' ),
							'visibility' => 'hidden',
							'groups'     => $all_groups,
						]
					);

					if ( null !== $ref ) {
						$season['eventsplayed'] = [
							'ref'    => $ref,
							'groups' => $all_groups,
						];
					}
					break;
				}
			}
		}

		foreach ( $statistics as $slug => $statistic ) {
			if ( isset( $done[ $slug ] ) ) {
				continue;
			}

			$source = 'statistic:' . $slug;
			$parsed = self::parse_stat_equation( $statistic['equation'] );

			if ( ! $parsed ) {
				$skip( $source, $statistic['title'], 'equation' );
				continue;
			}

			if ( '' === $parsed['calc'] ) {
				// One stat alone = the sum (or the games-played stat) already imported for it.
				$skip( $source, $statistic['title'], isset( $season[ $parsed['a'] ] ) ? 'same_as_sum' : 'equation_variable' );
				continue;
			}

			if ( ! isset( $season[ $parsed['a'] ], $season[ $parsed['b'] ] ) ) {
				$skip( $source, $statistic['title'], 'equation_variable' );
				continue;
			}

			[ $name, $abbr ] = $names( $statistic );

			$add(
				'columns_season',
				$source,
				[
					'type'       => 'calculated',
					'name'       => $name,
					'abbr'       => $abbr,
					'visibility' => '',
					'groups'     => array_values( array_unique( array_merge( $season[ $parsed['a'] ]['groups'], $season[ $parsed['b'] ]['groups'] ) ) ),
					'field_1'    => $season[ $parsed['a'] ]['ref'],
					'field_2'    => $season[ $parsed['b'] ]['ref'],
					'calc'       => $parsed['calc'],
					'digits'     => self::digits( $statistic['precision'] ),
					'prefix'     => '',
					'postfix'    => '',
				]
			);
		}

		$this->memo['stat_plan'] = $plan;

		return $plan;
	}

	/**
	 * A SportsPress equation SL can store: one variable, or two joined by `+` / `-` / `/` - `/ … * 100` (or
	 * `* 100 / …`) is a percentage. Anything else (constants, three variables, `$win * 2 + …`) = null.
	 *
	 * @param string $equation SportsPress equation (`$g / $s * 100`).
	 *
	 * @return array|null {calc: ''|sum|difference|ratio|ratio_pr, a: string, b: string} (variables without `$`)
	 */
	private static function parse_stat_equation( string $equation ): ?array {
		$equation = strtolower( preg_replace( '/\s+/', '', $equation ) );
		$var      = '\(?\$([a-z0-9_]+)\)?';

		if ( preg_match( '/^' . $var . '$/', $equation, $m ) ) {
			return [
				'calc' => '',
				'a'    => $m[1],
				'b'    => '',
			];
		}

		if ( preg_match( '/^\(?' . $var . '\/' . $var . '\)?\*100$/', $equation, $m )
			|| preg_match( '/^100\*\(?' . $var . '\/' . $var . '\)?$/', $equation, $m )
			|| preg_match( '/^' . $var . '\*100\/' . $var . '$/', $equation, $m ) ) {
			return [
				'calc' => 'ratio_pr',
				'a'    => $m[1],
				'b'    => $m[2],
			];
		}

		if ( preg_match( '/^\(?' . $var . '([+\-\/])' . $var . '\)?$/', $equation, $m ) ) {
			return [
				'calc' => [
					'+' => 'sum',
					'-' => 'difference',
					'/' => 'ratio',
				][ $m[2] ],
				'a'    => $m[1],
				'b'    => $m[3],
			];
		}

		return null;
	}

	/**
	 * SL `digits` from a SportsPress precision: '' for none, at most 4 (the Stats tab's limit).
	 *
	 * @param int $precision Decimal places.
	 *
	 * @return string
	 */
	private static function digits( int $precision ): string {
		return $precision > 0 ? (string) min( 4, $precision ) : '';
	}

	/*
	|--------------------------------------------------------------------------
	| One game
	|--------------------------------------------------------------------------
	*/

	/**
	 * One reader event => the SL `scores_home` / `scores_away` of save_game_data().
	 *
	 * Each side: `final` + every mapped column (`p1..`, `ov1..`, `pen`, `bpts`) as a number string ('' = blank; free
	 * text keeps its leading number, as the reader reads the score), `outcome` and `pts` ('' while unplayed or with no
	 * points rule). Outcome, in this order:
	 *   1. level final: a shootout score => `pen` for its winner (`level_shootout`); a stored win + loss => `pen` for
	 *      the stored winner (`level_score_decided` - an OT goal would be in the final); else `draw`;
	 *   2. a shootout score => `pen`;
	 *   3. overtime values that differ => `ov`;
	 *   4. won by one, periods that add up (site), all typed and level here, the loser's final = periods + OT =>
	 *      decided after regulation:
	 *      `pen` when the site types OT values elsewhere (`shootout_from_periods`), else `ov` (`extra_time_unknown` -
	 *      SportsPress can't tell);
	 *   5. won by one, the winner's stored outcome has the `ov` role and the site has OT / shootout values => `ov`
	 *      (`overtime_from_outcome`);
	 *   6. `ft`.
	 *
	 * @param array $event Reader event (get_events()).
	 *
	 * @return array {scores_home: array, scores_away: array, outcome: string (home side's SL outcome key), flags: string[]}
	 */
	public function map_event( array $event ): array {
		$map    = $this->get_result_map();
		$values = $this->side_values( $event );
		$out    = [
			'scores_home' => [],
			'scores_away' => [],
			'outcome'     => '',
			'flags'       => [],
		];

		foreach ( [ 'home', 'away' ] as $side ) {
			$scores = [ 'final' => null === $values[ $side ]['final'] ? '' : (string) $values[ $side ]['final'] ];

			foreach ( $map['columns'] as $slug => $column ) {
				if ( '' === $column['key'] || 'final' === $column['key'] ) {
					continue;
				}

				$value = Sports_Leagues_SP_Reader::parse_score( $event[ $side . '_results' ][ $slug ] ?? '' )['value'];

				$scores[ $column['key'] ] = null === $value ? '' : (string) $value;
			}

			$scores['outcome'] = '';
			$scores['pts']     = '';

			$out[ 'scores_' . $side ] = $scores;
		}

		if ( null === $values['home']['final'] || null === $values['away']['final'] ) {
			return $out;
		}

		[ $winner, $kind, $flag ] = $this->decide( $event, $values );

		if ( 'draw' === $kind ) {
			$home = 'draw';
			$away = 'draw';
		} else {
			$home = $kind . ( 'home' === $winner ? '_win' : '_loss' );
			$away = $kind . ( 'away' === $winner ? '_win' : '_loss' );
		}

		$effective = $this->get_points()['effective'];

		$out['scores_home']['outcome'] = $home;
		$out['scores_away']['outcome'] = $away;
		$out['scores_home']['pts']     = (string) $effective[ 'points_' . $home ];
		$out['scores_away']['pts']     = (string) $effective[ 'points_' . $away ];
		$out['outcome']                = $home;

		if ( '' !== $flag ) {
			$out['flags'][] = $flag;
		}

		return $out;
	}

	/**
	 * Winner, kind and flag of a played game (see map_event()).
	 *
	 * @param array $event  Reader event.
	 * @param array $values side_values() output.
	 *
	 * @return array [winner: home|away|'', kind: ft|ov|pen|draw, flag: string]
	 */
	private function decide( array $event, array $values ): array {
		$home = $values['home'];
		$away = $values['away'];

		if ( $home['final'] === $away['final'] ) {
			if ( '' !== $this->shootout_winner( $values ) ) {
				return [ $this->shootout_winner( $values ), 'pen', 'level_shootout' ];
			}

			$stored = $this->stored_winner( $event );

			if ( '' !== $stored ) {
				return [ $stored, 'pen', 'level_score_decided' ];
			}

			return [ '', 'draw', '' ];
		}

		$winner = $home['final'] > $away['final'] ? 'home' : 'away';
		$loser  = 'home' === $winner ? 'away' : 'home';

		if ( '' !== $this->shootout_winner( $values ) ) {
			return [ $winner, 'pen', '' ];
		}

		if ( ( $home['has_ov'] || $away['has_ov'] ) && $home['ov'] !== $away['ov'] ) {
			return [ $winner, 'ov', '' ];
		}

		$scan = $this->get_scan();

		// Below: no OT / shootout value in this game. Sudden death and a shootout both end one apart - a wider gap
		// (a forfeit typed as 0-5 with zero periods, a 12-2 tagged with an `ov`-role outcome) stays a full-time result.
		$by_one = 1 === abs( $home['final'] - $away['final'] );

		if ( $by_one && $scan['periods_add_up'] && $home['has_periods'] && $away['has_periods'] && $home['regulation'] === $away['regulation']
			&& $values[ $loser ]['final'] === $values[ $loser ]['regulation'] + $values[ $loser ]['ov'] ) {
			return $scan['overtime_games'] > 0 ? [ $winner, 'pen', 'shootout_from_periods' ] : [ $winner, 'ov', 'extra_time_unknown' ];
		}

		if ( $by_one && $scan['ov_trusted'] ) {
			$roles = $this->reader->get_outcome_roles();

			foreach ( $event[ $winner . '_outcomes' ] as $slug ) {
				if ( isset( $roles[ $slug ] ) && '>' === $roles[ $slug ]['condition'] && 'ov' === $roles[ $slug ]['role'] ) {
					return [ $winner, 'ov', 'overtime_from_outcome' ];
				}
			}
		}

		return [ $winner, 'ft', '' ];
	}

	/**
	 * Side whose stored outcome is a win while the other's is a loss ('' = none / both / unknown conditions).
	 *
	 * @param array $event Reader event.
	 *
	 * @return string home|away|''
	 */
	private function stored_winner( array $event ): string {
		$conditions = $this->reader->get_outcome_conditions();
		$read       = fn( string $side ) => array_filter( array_map( fn( $slug ) => $conditions[ $slug ] ?? '', $event[ $side . '_outcomes' ] ) );
		$home       = $read( 'home' );
		$away       = $read( 'away' );

		if ( in_array( '>', $home, true ) && in_array( '<', $away, true ) && ! in_array( '<', $home, true ) ) {
			return 'home';
		}

		if ( in_array( '>', $away, true ) && in_array( '<', $home, true ) && ! in_array( '<', $away, true ) ) {
			return 'away';
		}

		return '';
	}

	/*
	|--------------------------------------------------------------------------
	| League x season pairs
	|--------------------------------------------------------------------------
	*/

	/**
	 * Pair key of an event: `{league}:{season}` (SportsPress term IDs, first of each), else a catch-all key -
	 * `orphan:{season}` for an event with a season but no league, `orphan:y{year}` (event year) for the rest.
	 *
	 * The writer imports catch-all keys only when its `orphan_events` run option is on (default on, 9c.3c pick 6).
	 *
	 * @param array $event Reader event.
	 *
	 * @return string '' = not imported (a filter said so)
	 */
	public function get_event_pair( array $event ): string {
		if ( $event['league_ids'] && $event['season_ids'] ) {
			$key = $event['league_ids'][0] . ':' . $event['season_ids'][0];
		} elseif ( $event['season_ids'] ) {
			$key = 'orphan:' . $event['season_ids'][0];
		} else {
			$key = 'orphan:y' . substr( (string) $event['date'], 0, 4 );
		}

		/**
		 * League x season pair a SportsPress event imports into (D10.9 seam).
		 *
		 * `{league}:{season}` or `orphan:{season}` with SportsPress term IDs that exist, `orphan:y{year}`, or '' to
		 * leave the event out. Anything else is ignored.
		 *
		 * @param string $key   Pair key.
		 * @param array  $event Reader event.
		 *
		 * @since 0.15.0
		 */
		$filtered = apply_filters( 'sports-leagues/sp_import/event_pair', $key, $event );

		if ( $filtered === $key || ! is_string( $filtered ) ) {
			return $key;
		}

		return ( '' === $filtered || $this->is_pair_key( $filtered ) ) ? $filtered : $key;
	}

	/**
	 * Is it a pair key whose terms exist?
	 *
	 * @param string $key Pair key.
	 *
	 * @return bool
	 */
	private function is_pair_key( string $key ): bool {
		$leagues = $this->reader->get_terms( 'sp_league' );
		$seasons = $this->reader->get_terms( 'sp_season' );

		if ( preg_match( '/^(\d+):(\d+)$/', $key, $m ) ) {
			return isset( $leagues[ (int) $m[1] ], $seasons[ (int) $m[2] ] );
		}

		if ( preg_match( '/^orphan:(\d+)$/', $key, $m ) ) {
			return isset( $seasons[ (int) $m[1] ] );
		}

		return (bool) preg_match( '/^orphan:y\d{4}$/', $key );
	}

	/**
	 * Tournament plan: one SL tournament per league x season pair (and per catch-all key), read-only (9c.3c picks).
	 *
	 * - Stages: `main` holds league + friendly games; tournament-format games get their own `cup` stage when the pair
	 *   has other games too (SportsPress tables count league games only), else they are the main stage. A stage of only
	 *   friendlies is a friendly stage. A standing only for a stage with league games, never in a catch-all (it mixes
	 *   leagues).
	 * - One round, one group per stage. The main group = the pair's table with the most teams (tie: typed cells or
	 *   adjustments, then the lowest ID) + every team that played in the stage; other tables are not used.
	 * - Game days: from `sp_day` when more than half the games carry one and every value is a round number.
	 *
	 * Events the importer skips (player mode, not two teams) are left out; a pair with no games gets no tournament.
	 *
	 * @return array {pairs: [key => {key, kind: pair|orphan, league_id, season_id, year, title, events: int,
	 *               table_id: int, tables: int[], teams_added: int, game_day: bool, game_day_reason:
	 *               numbers|few|text|none, stages: [main|cup => {key, kind: league|friendly|cup, title, status: official|friendly, standing: bool,
	 *               events: int, teams: int[]}], source: importer|filter}],
	 *               tables_unused: [table_id => other_table|no_games|no_league_games|no_pair], left_out: int}
	 */
	public function get_pair_plan(): array {
		if ( isset( $this->memo['pair_plan'] ) ) {
			return $this->memo['pair_plan'];
		}

		$collect  = [];
		$left_out = 0;

		$this->each_event(
			function ( array $event ) use ( &$collect, &$left_out ) {
				$key = $this->get_event_pair( $event );

				if ( '' === $key ) {
					$left_out++;
					return;
				}

				$collect[ $key ] = $collect[ $key ] ?? [
					'events'  => 0,
					'days'    => [],
					'formats' => [
						'league'     => 0,
						'friendly'   => 0,
						'tournament' => 0,
					],
					'teams'   => [
						'main' => [],
						'cup'  => [],
					],
				];

				$format = in_array( $event['format'], [ 'friendly', 'tournament' ], true ) ? $event['format'] : 'league';
				$stage  = 'tournament' === $format ? 'cup' : 'main';

				$collect[ $key ]['events']++;
				$collect[ $key ]['formats'][ $format ]++;

				if ( '' !== $event['day'] ) {
					$collect[ $key ]['days'][] = $event['day'];
				}

				foreach ( [ $event['home'], $event['away'] ] as $team_id ) {
					if ( $team_id > 0 ) {
						$collect[ $key ]['teams'][ $stage ][ $team_id ] = true;
					}
				}
			}
		);

		$tables_by_pair = [];
		$tables_unused  = [];

		foreach ( $this->reader->get_tables() as $table ) {
			if ( 'trash' === $table['status'] ) {
				continue;
			}

			if ( ! $table['league_ids'] || ! $table['season_ids'] ) {
				$tables_unused[ $table['id'] ] = 'no_pair';
				continue;
			}

			foreach ( $table['league_ids'] as $league_id ) {
				foreach ( $table['season_ids'] as $season_id ) {
					$tables_by_pair[ $league_id . ':' . $season_id ][ $table['id'] ] = $table;
				}
			}
		}

		$leagues = $this->reader->get_terms( 'sp_league' );
		$seasons = $this->reader->get_terms( 'sp_season' );
		$pairs   = [];

		foreach ( $collect as $key => $data ) {
			$key    = (string) $key;
			$orphan = str_starts_with( $key, 'orphan:' );
			$ids    = $orphan ? [ 0, (int) substr( $key, 7 ) ] : array_map( 'intval', explode( ':', $key ) );
			$year   = str_starts_with( $key, 'orphan:y' ) ? substr( $key, 8 ) : '';
			$season = '' === $year ? (string) ( $seasons[ $ids[1] ]['name'] ?? '' ) : $year;

			if ( $orphan ) {
				/* translators: %s: season name or year */
				$title = sprintf( __( 'Other games %s', 'sports-leagues' ), $season );
			} else {
				$title = trim( ( $leagues[ $ids[0] ]['name'] ?? '' ) . ' ' . $season );
			}

			$tables = $tables_by_pair[ $key ] ?? [];

			uasort(
				$tables,
				fn( $a, $b ) => [ count( $b['team_ids'] ), (int) ( $b['typed'] || $b['adjustments'] ), $a['id'] ]
					<=> [ count( $a['team_ids'] ), (int) ( $a['typed'] || $a['adjustments'] ), $b['id'] ]
			);

			$pair = [
				'key'             => $key,
				'kind'            => $orphan ? 'orphan' : 'pair',
				'league_id'       => $ids[0],
				'season_id'       => '' === $year ? $ids[1] : 0,
				'year'            => $year,
				'title'           => $title,
				'events'          => $data['events'],
				'table_id'        => $tables ? (int) array_key_first( $tables ) : 0,
				'tables'          => array_map( 'intval', array_keys( $tables ) ),
				'teams_added'     => 0,
				'game_day'        => false,
				'game_day_reason' => self::game_day_reason( $data['days'], $data['events'] ),
				'stages'          => [],
				'source'          => 'importer',
			];

			// A standing only from league games, never in a catch-all (it mixes leagues) - no standing, no table.
			$standing = $data['formats']['league'] > 0 && ! $orphan;

			if ( ! $standing ) {
				$pair['table_id'] = 0;
			}

			$pair['game_day'] = 'numbers' === $pair['game_day_reason'];

			/**
			 * Tournament plan of one league x season pair (D10.9 seam).
			 *
			 * Taken: `title` (a non-empty string), `table_id` (0 or one of the pair's `tables`, on a pair with league
			 * games), `game_day` (false, or true when every `sp_day` value is a round number). Everything else is the
			 * importer's.
			 *
			 * @param array  $pair Pair plan (stages not built yet).
			 * @param string $key  Pair key.
			 *
			 * @since 0.15.0
			 */
			$filtered = apply_filters( 'sports-leagues/sp_import/pair', $pair, $key );
			$filtered = is_array( $filtered ) ? $filtered : [];
			$changed  = false;
			$title    = isset( $filtered['title'] ) && is_string( $filtered['title'] ) ? sanitize_text_field( $filtered['title'] ) : '';

			if ( '' !== $title && $title !== $pair['title'] ) {
				$pair['title'] = $title;
				$changed       = true;
			}

			if ( $standing && isset( $filtered['table_id'] ) && is_int( $filtered['table_id'] ) && $filtered['table_id'] !== $pair['table_id']
				&& ( 0 === $filtered['table_id'] || in_array( $filtered['table_id'], $pair['tables'], true ) ) ) {
				$pair['table_id'] = $filtered['table_id'];
				$changed          = true;
			}

			if ( isset( $filtered['game_day'] ) && is_bool( $filtered['game_day'] ) && $filtered['game_day'] !== $pair['game_day']
				&& ( ! $filtered['game_day'] || in_array( $pair['game_day_reason'], [ 'numbers', 'few' ], true ) ) ) {
				$pair['game_day'] = $filtered['game_day'];
				$changed          = true;
			}

			$pair['source'] = $changed ? 'filter' : 'importer';

			// Stages.
			$main_events = $data['formats']['league'] + $data['formats']['friendly'];
			$cup_events  = $data['formats']['tournament'];
			$table_teams = $pair['table_id'] ? $tables[ $pair['table_id'] ]['team_ids'] : [];
			$main_played = array_keys( $main_events ? $data['teams']['main'] : $data['teams']['cup'] );
			$main_teams  = array_values( array_unique( array_merge( $table_teams, $main_played ) ) );

			$pair['teams_added'] = $pair['table_id'] ? count( array_diff( $main_played, $table_teams ) ) : 0;

			if ( ! $main_events ) {
				$main_title  = __( 'Cup', 'sports-leagues' );
				$main_status = 'official';
				$main_kind   = 'cup';
			} elseif ( ! $data['formats']['league'] ) {
				$main_title  = __( 'Friendlies', 'sports-leagues' );
				$main_status = 'friendly';
				$main_kind   = 'friendly';
			} else {
				$main_title  = $orphan ? __( 'Games', 'sports-leagues' ) : __( 'Regular season', 'sports-leagues' );
				$main_status = 'official';
				$main_kind   = 'league';
			}

			$pair['stages']['main'] = [
				'key'      => 'main',
				'kind'     => $main_kind,
				'title'    => $main_title,
				'status'   => $main_status,
				'standing' => $standing,
				'events'   => $main_events ? $main_events : $cup_events,
				'teams'    => $main_teams,
			];

			if ( $main_events && $cup_events ) {
				$pair['stages']['cup'] = [
					'key'      => 'cup',
					'kind'     => 'cup',
					'title'    => __( 'Cup', 'sports-leagues' ),
					'status'   => 'official',
					'standing' => false,
					'events'   => $cup_events,
					'teams'    => array_keys( $data['teams']['cup'] ),
				];
			}

			foreach ( $pair['tables'] as $table_id ) {
				if ( $table_id !== $pair['table_id'] && ! isset( $tables_unused[ $table_id ] ) ) {
					$tables_unused[ $table_id ] = $standing ? 'other_table' : 'no_league_games';
				}
			}

			$pairs[ $key ] = $pair;
		}

		foreach ( $tables_by_pair as $key => $tables ) {
			if ( ! isset( $pairs[ $key ] ) ) {
				foreach ( array_keys( $tables ) as $table_id ) {
					$tables_unused[ $table_id ] = $tables_unused[ $table_id ] ?? 'no_games';
				}
			}
		}

		// A table used by one pair is used, whatever another pair it is linked to says.
		foreach ( $pairs as $pair ) {
			unset( $tables_unused[ $pair['table_id'] ] );
		}

		ksort( $tables_unused );

		$this->memo['pair_plan'] = [
			'pairs'         => $pairs,
			'tables_unused' => $tables_unused,
			'left_out'      => $left_out,
		];

		return $this->memo['pair_plan'];
	}

	/**
	 * Why a pair gets game days or not.
	 *
	 * @param string[] $days   Non-empty `sp_day` values of the pair's games.
	 * @param int      $events Games in the pair.
	 *
	 * @return string numbers (more than half carry one, all round numbers) | few (all numbers, half or fewer carry one) |
	 *                text (a date or other text among them) | none
	 */
	private static function game_day_reason( array $days, int $events ): string {
		if ( ! $days ) {
			return 'none';
		}

		foreach ( $days as $day ) {
			if ( ! preg_match( self::GAME_DAY_PATTERN, $day ) ) {
				return 'text';
			}
		}

		return count( $days ) * 2 > $events ? 'numbers' : 'few';
	}

	/**
	 * Where one event goes: pair, stage, game type, game day.
	 *
	 * @param array $event Reader event.
	 *
	 * @return array {pair: string ('' = not imported), stage: main|cup|'', game_type: official|friendly, gameday: int|''}
	 */
	public function get_event_place( array $event ): array {
		$out = [
			'pair'      => '',
			'stage'     => '',
			'game_type' => 'friendly' === $event['format'] ? 'friendly' : 'official',
			'gameday'   => '',
		];

		if ( array_intersect( [ 'player_mode', 'too_many', 'too_few' ], $event['team_flags'] ) ) {
			return $out;
		}

		$key  = $this->get_event_pair( $event );
		$pair = $this->get_pair_plan()['pairs'][ $key ] ?? null;

		if ( null === $pair ) {
			return $out;
		}

		$out['pair']  = $key;
		$out['stage'] = 'tournament' === $event['format'] && isset( $pair['stages']['cup'] ) ? 'cup' : 'main';

		if ( $pair['game_day'] && preg_match( self::GAME_DAY_PATTERN, $event['day'], $m ) ) {
			$out['gameday'] = (int) $m[1];
		}

		return $out;
	}

	/*
	|--------------------------------------------------------------------------
	| Report
	|--------------------------------------------------------------------------
	*/

	/**
	 * Mapping lines of the dry-run report (the reader's format_report() prints them in a "Mapping" section).
	 *
	 * @return string[]
	 */
	public function get_report_lines(): array {
		$lines   = [];
		$summary = $this->get_summary();
		$points  = $this->get_points();

		$parts = [];

		foreach ( array_filter( $summary['outcomes'] ) as $key => $n ) {
			$parts[] = $key . ' ' . $n;
		}

		$lines[] = sprintf( 'Games: %d mapped, %d played; outcomes (one per side): %s', $summary['games'], $summary['played'], $parts ? implode( ', ', $parts ) : 'none' );

		foreach ( $summary['flags'] as $flag => $data ) {
			$lines[] = sprintf( '- %s: %d [%s]', $flag, $data['count'], implode( ', ', array_slice( $data['examples'], 0, 5 ) ) );
		}

		$parts = [];

		foreach ( $points['effective'] as $key => $value ) {
			if ( '' !== $value ) {
				$parts[] = substr( $key, 7 ) . ' ' . $value;
			}
		}

		$lines[] = sprintf(
			'Points: %s%s',
			[
				'site'   => 'the SportsPress points column',
				'preset' => 'Sports Leagues ' . $points['sport'] . ' defaults (no rule read from SportsPress)',
				'filter' => 'set by a filter',
				'none'   => 'none',
			][ $points['source'] ] ?? $points['source'],
			$parts ? ' - ' . implode( ', ', $parts ) : ''
		);

		if ( $points['kept'] ) {
			$lines[] = 'Points kept from this site\'s Sport Setup: ' . implode( ', ', $points['kept'] );
		}

		if ( $summary['points_missing'] ) {
			$lines[] = sprintf( 'Game sides with no points: %d (no points for their outcome in the rule - old ties on hockey sites; not guessed)', $summary['points_missing'] );
		}

		$parts = [];

		foreach ( $this->get_config_plan() as $key => $value ) {
			if ( 'position' === $key ) {
				$value = implode( ' | ', wp_list_pluck( (array) $value, 'name' ) );
			}

			$parts[] = $key . '=' . ( is_scalar( $value ) ? (string) $value : wp_json_encode( $value ) );
		}

		$lines[] = 'Sport Setup to fill (empty keys only): ' . ( $parts ? implode( ', ', $parts ) : 'nothing' );

		$parts = [];

		foreach ( $this->get_position_map()['terms'] as $term ) {
			$parts[] = sprintf( '%s -> %s (%s)', $term['name'], '' === $term['sl'] ? 'no position' : $term['sl'], $term['source'] );
		}

		$lines[] = 'Position mapping: ' . ( $parts ? implode( ', ', $parts ) : 'none' );

		$stats  = $this->get_stat_plan();
		$counts = [];

		foreach ( [ 'game', 'season' ] as $list ) {
			$new             = count( array_filter( $stats[ $list ], fn( $row ) => 'new' === $row['status'] ) );
			$counts[ $list ] = sprintf( '%d %s (%d new)', count( $stats[ $list ] ), $list, $new );
		}

		$groups  = array_map( fn( $group ) => $group['name'] . ( 'new' === ( $group['status'] ?? '' ) ? ' (new)' : '' ), $stats['groups'] );
		$lines[] = sprintf( 'Stats: %s; groups: %s', implode( ', ', $counts ), $groups ? implode( ', ', $groups ) : 'none' );

		if ( $stats['skipped'] ) {
			$lines[] = 'Stats skipped: ' . implode( ', ', array_map( fn( $row ) => $row['title'] . ' (' . $row['reason'] . ')', $stats['skipped'] ) );
		}

		if ( $stats['positions_no_group'] ) {
			$terms   = $this->reader->get_terms( 'sp_position' );
			$lines[] = 'Positions no stat group lists: ' . implode( ', ', array_map( fn( $id ) => $terms[ $id ]['name'] ?? (string) $id, $stats['positions_no_group'] ) );
		}

		$plan   = $this->get_pair_plan();
		$pairs  = $plan['pairs'];
		$orphan = array_filter( $pairs, fn( $pair ) => 'orphan' === $pair['kind'] );
		$stages = array_merge( ...array_values( array_map( fn( $pair ) => array_values( $pair['stages'] ), $pairs ) ) );
		$days   = array_count_values( array_column( $pairs, 'game_day_reason' ) );

		$lines[] = sprintf(
			'Tournaments: %d from league + season pairs, %d catch-all (%d games with no league or season; run option, on by default)',
			count( $pairs ) - count( $orphan ),
			count( $orphan ),
			array_sum( array_column( $orphan, 'events' ) )
		);
		$lines[] = sprintf(
			'Stages: %d (cup %d, friendly %d, with a standing %d)',
			count( $stages ),
			count( array_filter( $stages, fn( $stage ) => 'cup' === $stage['kind'] ) ),
			count( array_filter( $stages, fn( $stage ) => 'friendly' === $stage['status'] ) ),
			count( array_filter( $stages, fn( $stage ) => $stage['standing'] ) )
		);
		$lines[] = sprintf(
			'Game days from SportsPress "Match Day": %d tournaments; not used - dates or text %d, on half the games or fewer %d',
			count( array_filter( $pairs, fn( $pair ) => $pair['game_day'] ) ),
			$days['text'] ?? 0,
			$days['few'] ?? 0
		);

		$reasons = array_fill_keys( [ 'other_table', 'no_games', 'no_league_games', 'no_pair' ], 0 );

		foreach ( $plan['tables_unused'] as $reason ) {
			++$reasons[ $reason ];
		}

		$lines[] = sprintf(
			'Tables: %d used for a standing, %d not used (another table of the pair %d, pair with no games %d, no league games %d, no league or season %d); %d tournaments add teams that played but aren\'t in the table',
			count( array_filter( array_column( $pairs, 'table_id' ) ) ),
			count( $plan['tables_unused'] ),
			$reasons['other_table'],
			$reasons['no_games'],
			$reasons['no_league_games'],
			$reasons['no_pair'],
			count( array_filter( array_column( $pairs, 'teams_added' ) ) )
		);

		if ( $plan['left_out'] ) {
			$lines[] = sprintf( 'Games left out by a filter: %d', $plan['left_out'] );
		}

		$ranking = $this->get_ranking_rules();
		$lines[] = sprintf( 'Standing ranking: %s (%s)', implode( ', ', $ranking['rules'] ), $ranking['source'] );

		if ( $ranking['skipped'] ) {
			$lines[] = 'Sort columns not used: ' . implode( ', ', array_map( fn( $slug, $reason ) => $slug . ' (' . $reason . ')', array_keys( $ranking['skipped'] ), $ranking['skipped'] ) );
		}

		return $lines;
	}

	/*
	|--------------------------------------------------------------------------
	| Summary
	|--------------------------------------------------------------------------
	*/

	/**
	 * Standing ranking rules from the SportsPress table sort priorities (`sp_priority` 1 first, `sp_order`), as SL
	 * `_sl_ranking_rules_current` keys.
	 *
	 * SportsPress sorts by every column with a priority (a repeated priority: the first column holding it). SL ranks by
	 * `pts all_win ft_win ov_win pen_win draw sf sd ratio`, all descending - a column with another key, no SL key or an
	 * ascending sort is skipped and reported; the rest keep their order. `ft_win` / `ov_win` read as `all_win` when the
	 * site's overtime roles aren't trusted (the games store full-time wins then). No usable column = the site's own
	 * Standing Rules (`sl_standing_settings__ranking`, `source` default).
	 *
	 * @return array {rules: string[], source: sportspress|default|filter, skipped: [column slug => reason]}
	 */
	public function get_ranking_rules(): array {
		if ( isset( $this->memo['ranking_rules'] ) ) {
			return $this->memo['ranking_rules'];
		}

		$sortable = [ 'pts', 'all_win', 'ft_win', 'ov_win', 'pen_win', 'draw', 'sf', 'sd', 'ratio' ];
		$columns  = array_filter( $this->reader->get_config()['sp_column'], fn( $column ) => $column['priority'] > 0 );
		$map      = $this->reader->get_column_map();
		$trusted  = $this->get_scan()['ov_trusted'];
		$rules    = [];
		$skipped  = [];
		$seen     = [];

		uasort( $columns, fn( $a, $b ) => [ $a['priority'], $a['order'], $a['id'] ] <=> [ $b['priority'], $b['order'], $b['id'] ] );

		foreach ( $columns as $slug => $column ) {
			$slug = (string) $slug;

			// SportsPress keeps the first column of a priority (`class-sp-league-table.php` priorities array).
			if ( isset( $seen[ $column['priority'] ] ) ) {
				$skipped[ $slug ] = 'priority_taken';
				continue;
			}

			$seen[ $column['priority'] ] = true;

			$key = $map[ $slug ] ?? '';

			if ( ! $trusted && in_array( $key, [ 'ft_win', 'ov_win' ], true ) ) {
				$key = 'all_win';
			}

			if ( 'ASC' === $column['sort'] ) {
				$skipped[ $slug ] = 'ascending';
			} elseif ( ! in_array( $key, $sortable, true ) ) {
				$skipped[ $slug ] = '' === $key || 'display' === $key ? 'no_sl_column' : 'not_sortable:' . $key;
			} elseif ( ! in_array( $key, $rules, true ) ) {
				$rules[] = $key;
			}
		}

		$source = $rules ? 'sportspress' : 'default';

		if ( ! $rules ) {
			$rules = sports_leagues()->standing->get_rules_settings()['ranking'];
		}

		/**
		 * Ranking rules of imported standings (D10.9 seam). SL sortable keys only; an empty or invalid list is ignored.
		 *
		 * @param string[] $rules   Rule keys, first decides first.
		 * @param array    $columns SportsPress columns with a priority, in priority order (slug => reader config row).
		 *
		 * @since 0.15.0
		 */
		$filtered = apply_filters( 'sports-leagues/sp_import/ranking_rules', $rules, $columns );

		if ( is_array( $filtered ) && $filtered !== $rules ) {
			$clean = array_values( array_unique( array_filter( $filtered, fn( $key ) => is_string( $key ) && in_array( $key, $sortable, true ) ) ) );

			if ( $clean && count( $clean ) === count( $filtered ) ) {
				$rules  = $clean;
				$source = 'filter';
			}
		}

		$this->memo['ranking_rules'] = [
			'rules'   => array_values( $rules ),
			'source'  => $source,
			'skipped' => $skipped,
		];

		return $this->memo['ranking_rules'];
	}

	/**
	 * Game mapping summary for the report (9c.3c prints it): outcome counts (home side + away side = 2 per game),
	 * mapping flags with examples, games with no `pts` while a rule is set.
	 *
	 * @return array {games: int, played: int, outcomes: [key => count], flags: [flag => {count, examples}],
	 *               points_missing: int}
	 */
	public function get_summary(): array {
		if ( isset( $this->memo['summary'] ) ) {
			return $this->memo['summary'];
		}

		$summary = [
			'games'          => 0,
			'played'         => 0,
			'outcomes'       => array_fill_keys( self::OUTCOMES, 0 ),
			'flags'          => [],
			'points_missing' => 0,
		];

		$has_rule = 'none' !== $this->get_points()['source'];

		$this->each_event(
			function ( array $event ) use ( &$summary, $has_rule ) {
				$summary['games']++;

				$mapped = $this->map_event( $event );

				if ( '' === $mapped['outcome'] ) {
					return;
				}

				$summary['played']++;

				foreach ( [ 'scores_home', 'scores_away' ] as $side ) {
					$summary['outcomes'][ $mapped[ $side ]['outcome'] ]++;

					if ( $has_rule && '' === $mapped[ $side ]['pts'] ) {
						$summary['points_missing']++;
					}
				}

				foreach ( $mapped['flags'] as $flag ) {
					$summary['flags'][ $flag ] = $summary['flags'][ $flag ] ?? [
						'count'    => 0,
						'examples' => [],
					];

					$summary['flags'][ $flag ]['count']++;

					if ( count( $summary['flags'][ $flag ]['examples'] ) < self::EXAMPLES ) {
						$summary['flags'][ $flag ]['examples'][] = $event['id'];
					}
				}
			}
		);

		$this->memo['summary'] = $summary;

		return $summary;
	}
}
