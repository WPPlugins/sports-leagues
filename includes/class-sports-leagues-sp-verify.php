<?php
/**
 * Sports Leagues :: SportsPress import check.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

/**
 * Verify step of the SportsPress importer (D10.9, FL `AnWPFL_SP_Verify` port): reads SportsPress again with the reader
 * and compares it with the SL objects found through `_sl_sp_source`. Reads only - it never recalculates a standing.
 *
 * - counts per kind: SportsPress objects vs SL objects, skipped (with the run log reason), missing;
 * - per game: teams, score, outcome, kickoff, status;
 * - per marked game (`_sl_sp_player_data`, games SL edited are left out): each player's played flag and stat values;
 * - per standing with a SportsPress table: the stored rows vs a tally of SportsPress's own kind (owner pick 1, 9c.7
 *   review) - W / D / L from the stored outcomes, played = games with an outcome, scores for / against - plus the
 *   table's adjustments, its typed cells winning outright. SL has no read-only standing calculation
 *   (`calculate_standing()` writes), and SportsPress computes its tables on render, so the tally stands in for both.
 *   A difference lists the games that explain it: an outcome that contradicts the score, a played game with no
 *   outcome (SportsPress leaves it out), an outcome with no score, a text score or one side blank (SportsPress counts
 *   the outcome, SL the score), a game the import skipped;
 *   and the table's own notes (date range, games outside the group);
 * - every skipped row of the run log, grouped by step and reason.
 *
 * The wizard's Verify box (REST `sp-import/verify`) and the scenarios share it. Plan:
 * `.docs/plans/2026-11-sl-sportspress-import/PLAN.md` (9c.7a).
 */
class Sports_Leagues_SP_Verify {

	/**
	 * Examples kept per list.
	 *
	 * @var int
	 */
	const EXAMPLES = 20;

	/**
	 * Differing cells listed per standing, at most.
	 *
	 * @var int
	 */
	const ROWS = 10;

	/**
	 * Games that explain one team's standing difference, at most.
	 *
	 * @var int
	 */
	const REASONS = 5;

	/**
	 * Option: summary of the last check (the wizard's Last Import box). JSON, not autoloaded.
	 *
	 * @var string
	 */
	const RESULT_OPTION = 'sl_sp_import_verify';

	/**
	 * Kind => [writer step, SL post type / taxonomy, source key prefix].
	 *
	 * @var array
	 */
	const KINDS = [
		'leagues'     => [ 'terms', 'sl_league', 'league:' ],
		'seasons'     => [ 'terms', 'sl_season', 'season:' ],
		'venues'      => [ 'venues', 'sl_venue', 'venue:' ],
		'teams'       => [ 'teams', 'sl_team', 'team:' ],
		'players'     => [ 'players', 'sl_player', 'player:' ],
		'staff'       => [ 'staff', 'sl_staff', 'staff:' ],
		'officials'   => [ 'officials', 'sl_official', 'official:' ],
		'tournaments' => [ 'tournaments', 'sl_tournament', 'comp:' ],
		'games'       => [ 'games', 'sl_game', 'event:' ],
		'tables'      => [ 'standings', 'sl_standing', 'table:' ],
		'standings'   => [ 'standings', 'sl_standing', 'standing:' ],
	];

	/**
	 * Reader result flags that explain a standing difference (SportsPress tallies outcomes, SL scores).
	 *
	 * @var string[]
	 */
	const REASON_FLAGS = [ 'outcome_mismatch', 'outcome_missing', 'outcome_no_score', 'score_text', 'one_side_blank' ];

	/**
	 * Standing log notes that explain a difference for every team of the table.
	 *
	 * @var string[]
	 */
	const TABLE_REASONS = [ 'date_range_ignored', 'games_not_counted' ];

	/**
	 * Writer (source map, run log, mapping, reader).
	 *
	 * @var Sports_Leagues_SP_Writer
	 */
	private $writer;

	/**
	 * Mapping.
	 *
	 * @var Sports_Leagues_SP_Mapping
	 */
	private $mapping;

	/**
	 * Reader.
	 *
	 * @var Sports_Leagues_SP_Reader
	 */
	private $reader;

	/**
	 * Result (memo).
	 *
	 * @var array|null
	 */
	private $result = null;

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues_SP_Writer|null $writer Writer (default: a new one on a new mapping + reader).
	 */
	public function __construct( ?Sports_Leagues_SP_Writer $writer = null ) {
		$this->writer  = $writer ?? new Sports_Leagues_SP_Writer();
		$this->mapping = $this->writer->get_mapping();
		$this->reader  = $this->mapping->get_reader();
	}

	/**
	 * Writer (for a `sports-leagues/sp_import/verify` extension).
	 *
	 * @return Sports_Leagues_SP_Writer
	 */
	public function get_writer(): Sports_Leagues_SP_Writer {
		return $this->writer;
	}

	/**
	 * Check result.
	 *
	 * @return array {ran, run_id, finished, checked_at, match, counts_match, counts: [kind => {source, imported,
	 *               skipped, missing, match, examples}], games: {checked, differ, fields, examples}, players_data:
	 *               {checked, differ, fields, examples}, standings: {checked, differ, explained, examples}, skipped:
	 *               [step => [reason => sources[]]], time_ms}
	 */
	public function to_array(): array {
		if ( null === $this->result ) {
			$this->result = $this->run();
		}

		return $this->result;
	}

	/**
	 * Run the check and store its summary for the Last Import box.
	 *
	 * @return array to_array().
	 */
	public function run_and_store(): array {
		$result = $this->to_array();

		if ( ! empty( $result['ran'] ) ) {
			update_option( self::RESULT_OPTION, wp_json_encode( self::get_summary( $result ) ), false );
		}

		return $result;
	}

	/**
	 * Summary of a result (no example lists).
	 *
	 * @param array $result to_array().
	 *
	 * @return array {run_id, checked_at, match, counts_match, kinds_differ: string[], games, players_data, standings}
	 */
	public static function get_summary( array $result ): array {
		$part = fn( string $key ) => array_intersect_key( (array) ( $result[ $key ] ?? [] ), array_flip( [ 'checked', 'differ', 'explained' ] ) );

		return [
			'run_id'       => (string) ( $result['run_id'] ?? '' ),
			'checked_at'   => (string) ( $result['checked_at'] ?? '' ),
			'match'        => ! empty( $result['match'] ),
			'counts_match' => ! empty( $result['counts_match'] ),
			'kinds_differ' => array_keys( array_filter( (array) ( $result['counts'] ?? [] ), fn( $count ) => empty( $count['match'] ) ) ),
			'games'        => $part( 'games' ),
			'players_data' => $part( 'players_data' ),
			'standings'    => $part( 'standings' ),
		];
	}

	/**
	 * Stored summary of the last check, null = none for the current run log.
	 *
	 * @return array|null
	 */
	public static function get_last(): ?array {
		$raw     = get_option( self::RESULT_OPTION, '' );
		$summary = is_string( $raw ) ? json_decode( $raw, true ) : null;
		$log     = ( new Sports_Leagues_SP_Writer() )->get_log();

		if ( ! is_array( $summary ) || empty( $log['run_id'] ) || ( $summary['run_id'] ?? '' ) !== $log['run_id'] ) {
			return null;
		}

		return $summary;
	}

	/**
	 * Build the result.
	 *
	 * @return array
	 */
	private function run(): array {
		$started = microtime( true );
		$log     = $this->writer->get_log();

		if ( empty( $log['run_id'] ) ) {
			return [
				'ran'   => false,
				'match' => false,
			];
		}

		$plan      = $this->mapping->get_pair_plan();
		$tally     = $this->get_tally_setup( $plan );
		$games     = $this->check_games( $log, $tally );
		$players   = $this->check_players_data();
		$standings = $this->check_standings( $log, $tally );
		$counts    = [];

		foreach ( array_keys( self::KINDS ) as $kind ) {
			$counts[ $kind ] = $this->count_kind( $kind, $log, $plan, $games['sources'] );
		}

		unset( $games['sources'] );

		$counts_match = ! array_filter( $counts, fn( $count ) => ! $count['match'] );

		$result = [
			'ran'          => true,
			'run_id'       => $log['run_id'],
			'finished'     => $log['finished'] ?? '',
			'checked_at'   => gmdate( 'Y-m-d H:i:s' ),
			'match'        => $counts_match && ! $games['differ'] && ! $players['differ'] && ! $standings['differ'],
			'counts_match' => $counts_match,
			'counts'       => $counts,
			'games'        => $games,
			'players_data' => $players,
			'standings'    => $standings,
			'skipped'      => $this->get_skipped( $log ),
			'time_ms'      => 0,
		];

		/**
		 * Verify result. An extension adds its own compare under its own key and ANDs it into `match`.
		 *
		 * @param array                   $result Result.
		 * @param array                   $log    Run log.
		 * @param Sports_Leagues_SP_Verify $verify Verify.
		 *
		 * @since 0.15.0
		 */
		$result = (array) apply_filters( 'sports-leagues/sp_import/verify', $result, $log, $this );

		$result['time_ms'] = (int) round( ( microtime( true ) - $started ) * 1000 );

		return $result;
	}

	/*
	|--------------------------------------------------------------------------
	| Counts
	|--------------------------------------------------------------------------
	*/

	/**
	 * Counts of one kind.
	 *
	 * @param string $kind       Kind.
	 * @param array  $log        Run log.
	 * @param array  $plan       Pair plan.
	 * @param array  $event_keys Event source keys (read once by the game check).
	 *
	 * @return array {source, imported, skipped, missing, match, examples, reasons: [reason => {n, examples}]}
	 */
	private function count_kind( string $kind, array $log, array $plan, array $event_keys ): array {
		[ $step, $type, $prefix ] = self::KINDS[ $kind ];

		$skipped = $log['steps'][ $step ]['skipped'] ?? [];

		if ( 'tables' === $kind ) {
			[ $keys, $live, $skipped ] = $this->get_table_keys( $plan, $skipped );
		} else {
			$keys = $this->get_source_keys( $kind, $prefix, $log, $plan, $event_keys );
			$live = $this->writer->get_source_ids( $type );
		}

		$imported = 0;
		$skip     = 0;
		$missing  = [];
		$per_n    = [];
		$per_keys = [];

		foreach ( $keys as $key ) {
			if ( isset( $live[ $key ] ) ) {
				++$imported;
			} elseif ( isset( $skipped[ $key ] ) ) {
				++$skip;

				// The wizard's "Why" per kind: a table the plan left out has its reason in the plan, not in the log.
				$reason = (string) $skipped[ $key ];

				$per_n[ $reason ] = ( $per_n[ $reason ] ?? 0 ) + 1;

				if ( self::EXAMPLES > count( $per_keys[ $reason ] ?? [] ) ) {
					$per_keys[ $reason ][] = $key;
				}
			} else {
				$missing[] = $key;
			}
		}

		$reasons = [];

		foreach ( $per_n as $reason => $n ) {
			$reasons[ $reason ] = [
				'n'        => $n,
				'examples' => $per_keys[ $reason ] ?? [],
			];
		}

		return [
			'source'   => count( $keys ),
			'imported' => $imported,
			'skipped'  => $skip,
			'missing'  => count( $missing ),
			'match'    => ! $missing,
			'examples' => array_slice( $missing, 0, self::EXAMPLES ),
			'reasons'  => $reasons,
		];
	}

	/**
	 * SportsPress source keys of one kind. Tournaments come from the pair plan (one per league x season), standings
	 * from the run log - neither is a single SportsPress object.
	 *
	 * @param string $kind       Kind.
	 * @param string $prefix     Source key prefix.
	 * @param array  $log        Run log.
	 * @param array  $plan       Pair plan.
	 * @param array  $event_keys Event source keys.
	 *
	 * @return string[]
	 */
	private function get_source_keys( string $kind, string $prefix, array $log, array $plan, array $event_keys ): array {
		switch ( $kind ) {
			case 'leagues':
				$ids = array_keys( $this->reader->get_terms( 'sp_league' ) );
				break;
			case 'seasons':
				$ids = array_keys( $this->reader->get_terms( 'sp_season' ) );
				break;
			case 'venues':
				$ids = array_keys( $this->reader->get_venues() );
				break;
			case 'teams':
				$ids = array_keys( $this->reader->get_teams() );
				break;
			case 'players':
				$ids = array_keys( $this->reader->get_players() );
				break;
			case 'staff':
				$ids = array_keys( $this->reader->get_staff() );
				break;
			case 'officials':
				$ids = array_keys( $this->reader->get_officials() );
				break;
			case 'tournaments':
				$ids = array_keys( $plan['pairs'] );
				break;
			case 'games':
				return $event_keys;
			default:
				$step = $log['steps']['standings'] ?? [];

				return array_values( array_unique( array_merge( $step['created'] ?? [], $step['updated'] ?? [], $step['unchanged'] ?? [], array_keys( $step['skipped'] ?? [] ) ) ) );
		}

		return array_map( fn( $id ) => $prefix . $id, $ids );
	}

	/**
	 * League tables: each SportsPress table the pair plan knows (trashed ones aren't), "imported" = the table of a pair
	 * whose standing SL holds, skipped = a table the plan leaves out (`other_table`, `no_games`, ...) or whose pair's
	 * standing was skipped (that reason).
	 *
	 * @param array $plan    Pair plan.
	 * @param array $skipped Standings step skips.
	 *
	 * @return array [keys, live: key => standing ID, skipped: key => reason]
	 */
	private function get_table_keys( array $plan, array $skipped ): array {
		$standings = $this->writer->get_source_ids( 'sl_standing' );
		$keys      = [];
		$live      = [];
		$skip      = [];

		foreach ( $plan['pairs'] as $pair ) {
			if ( ! $pair['table_id'] ) {
				continue;
			}

			$key    = 'table:' . $pair['table_id'];
			$keys[] = $key;
			$source = 'standing:' . $pair['key'];

			if ( isset( $standings[ $source ] ) ) {
				$live[ $key ] = $standings[ $source ];
			} elseif ( isset( $skipped[ $source ] ) ) {
				$skip[ $key ] = $skipped[ $source ];
			}
		}

		foreach ( $plan['tables_unused'] as $table_id => $reason ) {
			$key          = 'table:' . $table_id;
			$keys[]       = $key;
			$skip[ $key ] = $reason;
		}

		return [ array_values( array_unique( $keys ) ), $live, $skip ];
	}

	/*
	|--------------------------------------------------------------------------
	| Games
	|--------------------------------------------------------------------------
	*/

	/**
	 * Per-game check over every SportsPress event (reader ID cursor, one row query per batch). Feeds the standings
	 * tally on the way.
	 *
	 * @param array $log   Run log.
	 * @param array $tally Tally setup (by reference: filled per pair).
	 *
	 * @return array {checked, differ, fields: [field => count], examples: [{source, game_id, field, expected, actual}], sources}
	 */
	private function check_games( array $log, array &$tally ): array {
		global $wpdb;

		$games    = $this->writer->get_source_ids( 'sl_game' );
		$skipped  = $log['steps']['games']['skipped'] ?? [];
		$sources  = [];
		$checked  = 0;
		$differ   = [];
		$fields   = [];
		$examples = [];
		$cursor   = 0;

		$add = function ( string $source, int $game_id, string $field, string $expected, string $actual ) use ( &$differ, &$fields, &$examples ) {
			$differ[ $source ] = true;
			$fields[ $field ]  = ( $fields[ $field ] ?? 0 ) + 1;

			if ( count( $examples ) < self::EXAMPLES ) {
				$examples[] = [
					'source'   => $source,
					'game_id'  => $game_id,
					'field'    => $field,
					'expected' => $expected,
					'actual'   => $actual,
				];
			}
		};

		do {
			$batch = $this->reader->get_events( $cursor );
			$ids   = [];

			foreach ( $batch['events'] as $event ) {
				$source    = 'event:' . $event['id'];
				$sources[] = $source;

				if ( isset( $games[ $source ] ) ) {
					$ids[] = $games[ $source ];
				}
			}

			$rows = [];

			if ( $ids ) {
				$placeholders = implode( ',', array_fill( 0, count( $ids ), '%d' ) );

				// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare
				$results = $wpdb->get_results( $wpdb->prepare( "SELECT game_id, home_team, away_team, finished, home_scores, away_scores, home_outcome, away_outcome, kickoff, special_status FROM {$wpdb->prefix}sl_games WHERE game_id IN ($placeholders)", $ids ), ARRAY_A );

				foreach ( $results as $row ) {
					$rows[ (int) $row['game_id'] ] = $row;
				}
			}

			foreach ( $batch['events'] as $event ) {
				$source  = 'event:' . $event['id'];
				$game_id = $games[ $source ] ?? 0;

				$this->add_to_tally( $tally, $event, $game_id, $skipped[ $source ] ?? '' );

				if ( isset( $skipped[ $source ] ) && ! $game_id ) {
					continue;
				}

				++$checked;

				$row = $rows[ $game_id ] ?? null;

				if ( ! $row ) {
					$add( $source, $game_id, 'missing', 'game', $game_id ? 'post without a game row' : 'no game' );
					continue;
				}

				foreach ( $this->compare_game( $event, $row ) as $field => [ $expected, $actual ] ) {
					$add( $source, $game_id, $field, $expected, $actual );
				}
			}

			$cursor = $batch['next'];
		} while ( $cursor );

		return [
			'checked'  => $checked,
			'differ'   => count( $differ ),
			'fields'   => $fields,
			'examples' => $examples,
			'sources'  => $sources,
		];
	}

	/**
	 * Differences between a SportsPress event and its SL game row - what the games step writes from it.
	 *
	 * @param array $event Reader event.
	 * @param array $row   `sl_games` row.
	 *
	 * @return array field => [expected, actual]
	 */
	private function compare_game( array $event, array $row ): array {
		$diff   = [];
		$home   = $this->writer->get_sl_id( 'sl_team', 'team:' . $event['home'] );
		$away   = $this->writer->get_sl_id( 'sl_team', 'team:' . $event['away'] );
		$mapped = $this->mapping->map_event( $event );
		$final  = [ (string) ( $mapped['scores_home']['final'] ?? '' ), (string) ( $mapped['scores_away']['final'] ?? '' ) ];
		$played = '' !== $final[0] && '' !== $final[1];

		if ( $home !== (int) $row['home_team'] || $away !== (int) $row['away_team'] ) {
			$diff['teams'] = [ $home . ' - ' . $away, (int) $row['home_team'] . ' - ' . (int) $row['away_team'] ];
		}

		$expected_score = $played ? $final[0] . '-' . $final[1] : 'unplayed';
		$actual_score   = (int) $row['finished'] ? $row['home_scores'] . '-' . $row['away_scores'] : 'unplayed';

		if ( $expected_score !== $actual_score ) {
			$diff['score'] = [ $expected_score, $actual_score ];
		}

		if ( $played ) {
			$expected_outcome = (string) ( $mapped['scores_home']['outcome'] ?? '' ) . ' / ' . (string) ( $mapped['scores_away']['outcome'] ?? '' );
			$actual_outcome   = $row['home_outcome'] . ' / ' . $row['away_outcome'];

			if ( $expected_outcome !== $actual_outcome ) {
				$diff['outcome'] = [ $expected_outcome, $actual_outcome ];
			}
		}

		$kickoff = sports_leagues()->helper->validate_date( (string) $event['date'] ) ? (string) $event['date'] : '0000-00-00 00:00:00';

		if ( $kickoff !== (string) $row['kickoff'] ) {
			$diff['date'] = [ $kickoff, (string) $row['kickoff'] ];
		}

		$status = ( $played || 'ok' === $event['sp_status'] ) ? '' : ( Sports_Leagues_SP_Writer::SPECIAL_STATUS_MAP[ $event['sp_status'] ] ?? '' );

		if ( $status !== (string) $row['special_status'] ) {
			$diff['status'] = [ $status, (string) $row['special_status'] ];
		}

		return $diff;
	}

	/*
	|--------------------------------------------------------------------------
	| Per-player data
	|--------------------------------------------------------------------------
	*/

	/**
	 * Per player of every game the `players_data` step wrote (marker meta - a game SL already had player data for is
	 * left out): the row exists, its played flag and every stat value the step writes vs `sl_player_statistics`.
	 * The `game_players` filter's changes aren't known here - a site that uses it shows them as differences.
	 *
	 * @return array {checked, differ, fields: [field => count], examples: [{source, game_id, player_id, field, expected, actual}]}
	 */
	private function check_players_data(): array {
		global $wpdb;

		$games  = $this->writer->get_source_ids( 'sl_game' );
		$marked = array_flip( array_map( 'intval', $wpdb->get_col( $wpdb->prepare( "SELECT post_id FROM $wpdb->postmeta WHERE meta_key = %s", Sports_Leagues_SP_Writer::PLAYER_DATA_KEY ) ) ) );

		$checked  = 0;
		$differ   = [];
		$fields   = [];
		$examples = [];
		$cursor   = 0;

		$add = function ( string $source, int $game_id, int $player_id, string $field, string $expected, string $actual ) use ( &$differ, &$fields, &$examples ) {
			$differ[ $source ] = true;
			$fields[ $field ]  = ( $fields[ $field ] ?? 0 ) + 1;

			if ( count( $examples ) < self::EXAMPLES ) {
				$examples[] = [
					'source'    => $source,
					'game_id'   => $game_id,
					'player_id' => $player_id,
					'field'     => $field,
					'expected'  => $expected,
					'actual'    => $actual,
				];
			}
		};

		if ( ! $marked ) {
			return [
				'checked'  => 0,
				'differ'   => 0,
				'fields'   => [],
				'examples' => [],
			];
		}

		do {
			$batch  = $this->reader->get_events( $cursor );
			$events = [];

			foreach ( $batch['events'] as $event ) {
				$game_id = $games[ 'event:' . $event['id'] ] ?? 0;

				if ( $game_id && isset( $marked[ $game_id ] ) ) {
					$events[ $event['id'] ] = [ $event, $game_id ];
				}
			}

			if ( $events ) {
				$data   = $this->reader->get_event_players( array_keys( $events ) );
				$stored = $this->get_stat_rows( array_column( $events, 1 ) );

				foreach ( $events as $event_id => [ $event, $game_id ] ) {
					++$checked;

					$source = 'event:' . $event_id;
					$teams  = [
						'home' => $this->writer->get_sl_id( 'sl_team', 'team:' . $event['home'] ),
						'away' => $this->writer->get_sl_id( 'sl_team', 'team:' . $event['away'] ),
					];
					$sides  = [
						'home' => $data[ $event_id ]['teams'][ $event['home'] ] ?? [],
						'away' => $data[ $event_id ]['teams'][ $event['away'] ] ?? [],
					];
					$rows   = $stored[ $game_id ] ?? [];

					foreach ( $this->writer->get_player_stat_rows( $sides, $teams ) as $expected ) {
						$key       = $expected['team_id'] . '-' . $expected['player_id'];
						$player_id = (int) $expected['player_id'];
						$row       = $rows[ $key ] ?? null;

						unset( $rows[ $key ] );

						if ( ! $row ) {
							$add( $source, $game_id, $player_id, 'player', 'row', 'no row' );
							continue;
						}

						foreach ( $expected['stats'] as $stat_id => $value ) {
							$want = 0 === $stat_id ? (string) (int) $value : self::stored_value( (string) $value );
							$got  = array_key_exists( 'c_id__' . $stat_id, $row ) ? (string) $row[ 'c_id__' . $stat_id ] : null;

							if ( null === $got || ! self::same_value( $want, $got ) ) {
								$add( $source, $game_id, $player_id, 0 === $stat_id ? 'played' : 'stat:' . $stat_id, $want, $got ?? 'no column' );
							}
						}
					}

					foreach ( $rows as $row ) {
						$add( $source, $game_id, (int) $row['player_id'], 'player', 'no row', 'row' );
					}
				}
			}

			$cursor = (int) $batch['next'];
		} while ( $cursor );

		return [
			'checked'  => $checked,
			'differ'   => count( $differ ),
			'fields'   => $fields,
			'examples' => $examples,
		];
	}

	/**
	 * `sl_player_statistics` rows of some games.
	 *
	 * @param int[] $game_ids Game IDs.
	 *
	 * @return array game_id => ["{team_id}-{player_id}" => row]
	 */
	private function get_stat_rows( array $game_ids ): array {
		global $wpdb;

		$game_ids = array_values( array_filter( array_map( 'absint', $game_ids ) ) );

		if ( ! $game_ids ) {
			return [];
		}

		$placeholders = implode( ',', array_fill( 0, count( $game_ids ), '%d' ) );

		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare
		$results = $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}sl_player_statistics WHERE game_id IN ($placeholders)", $game_ids ), ARRAY_A );
		$out     = [];

		foreach ( $results as $row ) {
			$out[ (int) $row['game_id'] ][ (int) $row['team_id'] . '-' . (int) $row['player_id'] ] = $row;
		}

		return $out;
	}

	/**
	 * A stat value as replace_game_stats() stores it (sanitized text, 100 characters).
	 *
	 * @param string $value Value.
	 *
	 * @return string
	 */
	private static function stored_value( string $value ): string {
		return mb_substr( sanitize_text_field( $value ), 0, 100 );
	}

	/**
	 * Same stored value: equal text, or equal numbers (`7.50` = `7.5`).
	 *
	 * @param string $want Expected.
	 * @param string $got  Stored.
	 *
	 * @return bool
	 */
	private static function same_value( string $want, string $got ): bool {
		return $want === $got || ( is_numeric( $want ) && is_numeric( $got ) && (float) $want === (float) $got );
	}

	/*
	|--------------------------------------------------------------------------
	| Standings
	|--------------------------------------------------------------------------
	*/

	/**
	 * Tally buckets for every imported standing whose pair has a SportsPress table.
	 *
	 * @param array $plan Pair plan.
	 *
	 * @return array pair key => {table: reader table, teams: [sp_team => counts], reasons: [sp_team => [{flag, source}]]}
	 */
	private function get_tally_setup( array $plan ): array {
		$standings = $this->writer->get_source_ids( 'sl_standing' );
		$tables    = null;
		$tally     = [];

		foreach ( $plan['pairs'] as $key => $pair ) {
			if ( ! $pair['table_id'] || ! isset( $standings[ 'standing:' . $key ] ) ) {
				continue;
			}

			$tables = $tables ?? $this->reader->get_tables();

			if ( ! isset( $tables[ $pair['table_id'] ] ) ) {
				continue;
			}

			$tally[ $key ] = [
				'table'   => $tables[ $pair['table_id'] ],
				'teams'   => [],
				'reasons' => [],
			];
		}

		return $tally;
	}

	/**
	 * Count one event into its pair's tally the way SportsPress tallies a league table: only the main stage, no friendlies, only the
	 * table's event statuses, a side counts when it has an outcome (W / D / L from its condition, scores for / against
	 * with it). Events that explain a difference are remembered per team.
	 *
	 * @param array  $tally   Tally (by reference).
	 * @param array  $event   Reader event.
	 * @param int    $game_id SL game ID (0 = not imported).
	 * @param string $skip    Games step skip reason ('' = none).
	 */
	private function add_to_tally( array &$tally, array $event, int $game_id, string $skip ): void {
		if ( ! $tally || ! $event['home'] || ! $event['away'] ) {
			return;
		}

		$place = $this->mapping->get_event_place( $event );

		// SportsPress tables leave friendlies out, and so does an SL standing.
		if ( ! isset( $tally[ $place['pair'] ] ) || 'main' !== $place['stage'] || 'friendly' === $place['game_type'] ) {
			return;
		}

		$bucket = &$tally[ $place['pair'] ];
		$source = 'event:' . $event['id'];
		$flags  = array_values( array_intersect( $event['result_flags'], self::REASON_FLAGS ) );

		if ( '' !== $skip ) {
			$flags[] = 'game_skipped:' . $skip;
		}

		foreach ( $flags as $flag ) {
			foreach ( [ $event['home'], $event['away'] ] as $team_id ) {
				if ( count( $bucket['reasons'][ $team_id ] ?? [] ) < self::REASONS ) {
					$bucket['reasons'][ $team_id ][] = [
						'flag'    => $flag,
						'source'  => $source,
						'game_id' => $game_id,
					];
				}
			}
		}

		if ( ! in_array( $event['status'], (array) $bucket['table']['event_status'], true ) ) {
			return;
		}

		$conditions = $this->reader->get_outcome_conditions();
		$sides      = [
			'home' => [ $event['home'], $event['home_outcomes'], $event['home_score']['value'], $event['away_score']['value'] ],
			'away' => [ $event['away'], $event['away_outcomes'], $event['away_score']['value'], $event['home_score']['value'] ],
		];

		foreach ( $sides as [ $team_id, $outcomes, $for, $against ] ) {
			$found = array_filter( array_map( fn( $slug ) => $conditions[ $slug ] ?? '', $outcomes ) );

			if ( ! $found ) {
				continue;
			}

			$counts = $bucket['teams'][ $team_id ] ?? array_fill_keys( [ 'played', 'all_win', 'draw', 'all_loss', 'sf', 'sa' ], 0 );

			++$counts['played'];

			if ( in_array( '>', $found, true ) ) {
				++$counts['all_win'];
			} elseif ( in_array( '=', $found, true ) ) {
				++$counts['draw'];
			} elseif ( in_array( '<', $found, true ) ) {
				++$counts['all_loss'];
			}

			$counts['sf'] += (int) round( (float) $for );
			$counts['sa'] += (int) round( (float) $against );

			$bucket['teams'][ $team_id ] = $counts;
		}

		unset( $bucket );
	}

	/**
	 * Per-standing check: the stored rows vs the SportsPress tally plus the table's adjustments, typed cells winning
	 * outright. Points are compared only where SportsPress typed them - its points column is a site formula.
	 *
	 * @param array $log   Run log.
	 * @param array $tally Filled tally.
	 *
	 * @return array {checked, differ, explained, examples: one per differing standing, unexplained first - [{source,
	 *               standing_id, explained, table_reasons: string[], rows: [{team_id, field, expected, actual, reasons:
	 *               [{flag, source, game_id}]}]}]}
	 */
	private function check_standings( array $log, array $tally ): array {
		$standings = $this->writer->get_source_ids( 'sl_standing' );
		$fields    = array_flip( Sports_Leagues_SP_Writer::INITIAL_FIELDS );
		$checked   = 0;
		$differ    = [];
		$explained = [];
		$examples  = [];

		foreach ( $tally as $key => $bucket ) {
			$source      = 'standing:' . $key;
			$standing_id = (int) $standings[ $source ];
			$table       = $bucket['table'];
			$cells       = $this->writer->get_standing_cells( $table );
			$notes       = (array) ( $log['steps']['standings']['notes'][ $source ] ?? [] );
			$table_notes = array_values( array_filter( $notes, fn( $note ) => in_array( strtok( (string) $note, ':' ), self::TABLE_REASONS, true ) ) );
			$actual      = [];

			++$checked;

			foreach ( (array) json_decode( (string) get_post_meta( $standing_id, '_sl_table_main', true ), true ) as $row ) {
				if ( isset( $row['team_id'] ) ) {
					$actual[ (int) $row['team_id'] ] = $row;
				}
			}

			$all_explained = true;
			$rows          = [];

			foreach ( $table['team_ids'] as $sp_team ) {
				$team_id = $this->writer->get_sl_id( 'sl_team', 'team:' . $sp_team );

				if ( ! $team_id ) {
					continue;
				}

				$expected = $bucket['teams'][ $sp_team ] ?? array_fill_keys( [ 'played', 'all_win', 'draw', 'all_loss', 'sf', 'sa' ], 0 );

				foreach ( $cells['adjustments'][ $team_id ] ?? [] as $field => $value ) {
					if ( isset( $fields[ $field ], $expected[ $fields[ $field ] ] ) ) {
						$expected[ $fields[ $field ] ] += $value;
					}
				}

				foreach ( $cells['typed'][ $team_id ] ?? [] as $field => $value ) {
					if ( isset( $fields[ $field ] ) ) {
						$expected[ $fields[ $field ] ] = $value;
					}
				}

				$diff = [];

				if ( ! isset( $actual[ $team_id ] ) ) {
					$diff['team'] = [ 'in table', 'missing' ];
				} else {
					foreach ( $expected as $column => $value ) {
						$want = (int) $value;
						$got  = (int) ( $actual[ $team_id ][ $column ] ?? 0 );

						if ( $want !== $got ) {
							$diff[ $column ] = [ (string) $want, (string) $got ];
						}
					}
				}

				if ( ! $diff ) {
					continue;
				}

				$differ[ $source ] = true;
				$reasons           = $bucket['reasons'][ $sp_team ] ?? [];

				if ( ! $reasons && ! $table_notes ) {
					$all_explained = false;
				}

				foreach ( $diff as $column => [ $want, $got ] ) {
					if ( self::ROWS > count( $rows ) ) {
						$rows[] = [
							'team_id'  => $team_id,
							'field'    => $column,
							'expected' => $want,
							'actual'   => $got,
							'reasons'  => $reasons,
						];
					}
				}
			}

			if ( ! isset( $differ[ $source ] ) ) {
				continue;
			}

			if ( $all_explained ) {
				$explained[ $source ] = true;
			}

			// Unexplained standings first, so a capped list never hides one.
			if ( self::EXAMPLES > count( $examples ) || ! $all_explained ) {
				$examples[] = [
					'source'        => $source,
					'standing_id'   => $standing_id,
					'explained'     => $all_explained,
					'table_reasons' => $table_notes,
					'rows'          => $rows,
				];
			}
		}

		usort( $examples, fn( $x, $y ) => (int) $x['explained'] <=> (int) $y['explained'] );

		$examples = array_slice( $examples, 0, self::EXAMPLES );

		return [
			'checked'   => $checked,
			'differ'    => count( $differ ),
			'explained' => count( $explained ),
			'examples'  => $examples,
		];
	}

	/*
	|--------------------------------------------------------------------------
	| Skipped + text
	|--------------------------------------------------------------------------
	*/

	/**
	 * Skipped rows of the run log.
	 *
	 * @param array $log Run log.
	 *
	 * @return array [step => [reason => source keys]]
	 */
	private function get_skipped( array $log ): array {
		$out = [];

		foreach ( Sports_Leagues_SP_Writer::STEPS as $step ) {
			foreach ( $log['steps'][ $step ]['skipped'] ?? [] as $source => $reason ) {
				$out[ $step ][ (string) $reason ][] = (string) $source;
			}
		}

		return $out;
	}

	/**
	 * Labels of the reasons Verify adds itself: league tables the plan leaves out, games that explain a standing
	 * difference (`game_skipped:{reason}` - `%s` = that reason's label). Every other reason is a writer one
	 * (Sports_Leagues_SP_Writer::get_label()).
	 *
	 * @return array reason => label
	 */
	public static function get_labels(): array {
		return [
			'other_table'      => __( 'Another table of the same league and season was used', 'sports-leagues' ),
			'no_league_games'  => __( 'Its league and season have no league games (friendlies or cup only)', 'sports-leagues' ),
			'no_games'         => __( 'Its league and season have no games to import', 'sports-leagues' ),
			'no_pair'          => __( 'It has no league or no season', 'sports-leagues' ),
			'outcome_mismatch' => __( 'SportsPress counted the stored outcome, which contradicts the score - Sports Leagues counts the score', 'sports-leagues' ),
			'outcome_missing'  => __( 'Played, but with no outcome in SportsPress - SportsPress leaves it out, Sports Leagues counts it', 'sports-leagues' ),
			'outcome_no_score' => __( 'An outcome with no score - SportsPress counts it, Sports Leagues doesn\'t', 'sports-leagues' ),
			'score_text'       => __( 'A score that isn\'t a number - SportsPress counts the outcome, Sports Leagues reads the number in it or none', 'sports-leagues' ),
			'one_side_blank'   => __( 'Only one side has a score - SportsPress counts the outcome, Sports Leagues has no result', 'sports-leagues' ),
			/* translators: %s: why the import skipped the game. */
			'game_skipped'     => __( 'Not imported (%s) - SportsPress counts it', 'sports-leagues' ),
		];
	}

	/**
	 * Label of one reason: Verify's own first, else the writer's; '' = none.
	 *
	 * @param string $key Reason.
	 *
	 * @return string
	 */
	public static function get_label( string $key ): string {
		$labels = self::get_labels();
		$base   = strtok( $key, ':' );

		if ( 'game_skipped' === $base ) {
			$reason = (string) substr( $key, strlen( 'game_skipped:' ) );
			$label  = Sports_Leagues_SP_Writer::get_label( $reason );

			return sprintf( $labels['game_skipped'], '' === $label ? $reason : $label );
		}

		return $labels[ $key ] ?? Sports_Leagues_SP_Writer::get_label( $key );
	}

	/**
	 * Names of every SportsPress source key and SL object the result lists. SportsPress may be inactive, so names come
	 * from raw SQL. A league x season key (`comp:` / `standing:`) gets the plan's tournament title.
	 *
	 * @return array {sources: [key => name], sl: [SL post ID => title]}
	 */
	public function get_names(): array {
		global $wpdb;

		$result = $this->to_array();
		$keys   = [];
		$sl_ids = [];

		foreach ( (array) ( $result['skipped'] ?? [] ) as $reasons ) {
			foreach ( $reasons as $sources ) {
				$keys = array_merge( $keys, array_slice( $sources, 0, self::EXAMPLES ) );
			}
		}

		foreach ( (array) ( $result['counts'] ?? [] ) as $count ) {
			$keys = array_merge( $keys, $count['examples'] );

			foreach ( $count['reasons'] ?? [] as $reason ) {
				$keys = array_merge( $keys, $reason['examples'] );
			}
		}

		foreach ( [ 'games', 'players_data', 'standings' ] as $part ) {
			foreach ( (array) ( $result[ $part ]['examples'] ?? [] ) as $example ) {
				$keys[] = $example['source'];

				foreach ( array_merge( [ $example ], $example['rows'] ?? [] ) as $row ) {
					foreach ( [ 'game_id', 'team_id', 'standing_id', 'player_id' ] as $id_key ) {
						if ( ! empty( $row[ $id_key ] ) ) {
							$sl_ids[] = (int) $row[ $id_key ];
						}
					}

					foreach ( $row['reasons'] ?? [] as $reason ) {
						$keys[] = $reason['source'];

						if ( $reason['game_id'] ) {
							$sl_ids[] = (int) $reason['game_id'];
						}
					}
				}
			}
		}

		$post_ids  = [];
		$term_ids  = [];
		$event_ids = [];
		$pairs     = $this->mapping->get_pair_plan()['pairs'];
		$parsed    = [];

		foreach ( array_unique( $keys ) as $key ) {
			$prefix = strtok( $key, ':' );
			$rest   = (string) substr( $key, strlen( $prefix ) + 1 );

			if ( 'event' === $prefix ) {
				$event_ids[]    = (int) $rest;
				$post_ids[]     = (int) $rest;
				$parsed[ $key ] = [ 'event', (int) $rest ];
			} elseif ( in_array( $prefix, [ 'team', 'player', 'staff', 'official', 'table' ], true ) ) {
				$post_ids[]     = (int) $rest;
				$parsed[ $key ] = [ 'post', (int) $rest ];
			} elseif ( in_array( $prefix, [ 'league', 'season', 'venue' ], true ) ) {
				$term_ids[]     = (int) $rest;
				$parsed[ $key ] = [ 'term', (int) $rest ];
			} elseif ( in_array( $prefix, [ 'comp', 'standing' ], true ) ) {
				$pair           = (string) preg_replace( '/:(main|cup)$/', '', $rest );
				$parsed[ $key ] = [ $prefix, $pair ];

				if ( 'standing' === $prefix && ! empty( $pairs[ $pair ]['table_id'] ) ) {
					$post_ids[] = (int) $pairs[ $pair ]['table_id'];
				}
			}
		}

		// A game is named "Home - Away" in SportsPress's team order (what the import used, and what SL titles the
		// game) - the event title is free text and can name the teams the other way round.
		$sides = $this->get_event_sides( $event_ids );

		foreach ( $sides as $pair_ids ) {
			$post_ids = array_merge( $post_ids, $pair_ids );
		}

		$titles = $this->get_titles( "SELECT ID, post_title FROM $wpdb->posts WHERE ID IN (%s)", array_merge( $post_ids, $sl_ids ) );
		$terms  = $this->get_titles( "SELECT term_id, name FROM $wpdb->terms WHERE term_id IN (%s)", $term_ids );
		$out    = [
			'sources' => [],
			'sl'      => [],
		];

		foreach ( $parsed as $key => [ $kind, $id ] ) {
			if ( 'post' === $kind ) {
				$name = $titles[ $id ] ?? '';
			} elseif ( 'event' === $kind ) {
				[ $home, $away ] = ( $sides[ $id ] ?? [] ) + [ 0, 0 ];

				$name = '' !== ( $titles[ $home ] ?? '' ) && '' !== ( $titles[ $away ] ?? '' )
					? $titles[ $home ] . ' - ' . $titles[ $away ]
					: ( $titles[ $id ] ?? '' );
			} elseif ( 'term' === $kind ) {
				$name = $terms[ $id ] ?? '';
			} else {
				$name  = $pairs[ $id ]['title'] ?? '';
				$table = 'standing' === $kind ? ( $titles[ (int) ( $pairs[ $id ]['table_id'] ?? 0 ) ] ?? '' ) : '';

				// A standing is named after its SportsPress table (the title "Open the standing" opens), league and
				// season after it.
				if ( '' !== $table && $table !== $name ) {
					/* translators: 1: SportsPress league table title, 2: league and season (tournament title) */
					$name = '' === $name ? $table : sprintf( __( '%1$s (%2$s)', 'sports-leagues' ), $table, $name );
				}
			}

			$out['sources'][ $key ] = '' === $name ? $key : $name;
		}

		foreach ( array_unique( $sl_ids ) as $id ) {
			$out['sl'][ $id ] = '' === ( $titles[ $id ] ?? '' ) ? '#' . $id : $titles[ $id ];
		}

		return $out;
	}

	/**
	 * SportsPress event ID => its first two `sp_team` IDs (home, away).
	 *
	 * @param int[] $event_ids SportsPress event IDs.
	 *
	 * @return array [event ID => int[]]
	 */
	private function get_event_sides( array $event_ids ): array {
		global $wpdb;

		$event_ids = array_values( array_unique( array_filter( array_map( 'absint', $event_ids ) ) ) );

		if ( ! $event_ids ) {
			return [];
		}

		$placeholders = implode( ',', array_fill( 0, count( $event_ids ), '%d' ) );

		// Raw SQL: SportsPress may be inactive. Meta order = team order, as the reader reads it.
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- $placeholders only %d
		$rows = $wpdb->get_results( $wpdb->prepare( "SELECT post_id, meta_value FROM $wpdb->postmeta WHERE meta_key = 'sp_team' AND post_id IN ($placeholders) ORDER BY meta_id", $event_ids ), ARRAY_N );
		$out  = [];

		foreach ( $rows as [ $event_id, $team_id ] ) {
			$out[ (int) $event_id ][] = (int) $team_id;
		}

		return array_map( static fn( $ids ) => array_slice( $ids, 0, 2 ), $out );
	}

	/**
	 * ID => decoded title of some rows.
	 *
	 * @param string $sql SELECT of two columns (ID, title) with `IN (%s)` for the ID list.
	 * @param int[]  $ids IDs.
	 *
	 * @return array
	 */
	private function get_titles( string $sql, array $ids ): array {
		global $wpdb;

		$ids = array_values( array_unique( array_filter( array_map( 'absint', $ids ) ) ) );

		if ( ! $ids ) {
			return [];
		}

		$placeholders = implode( ',', array_fill( 0, count( $ids ), '%d' ) );

		// phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- $sql is a fixed SELECT from this class, $placeholders only %d
		$rows = $wpdb->get_results( $wpdb->prepare( str_replace( 'IN (%s)', "IN ($placeholders)", $sql ), $ids ), ARRAY_N );
		$out  = [];

		foreach ( $rows as [ $id, $title ] ) {
			$out[ (int) $id ] = trim( wp_specialchars_decode( (string) $title, ENT_QUOTES ) );
		}

		return $out;
	}

	/**
	 * Check as copy-pasteable plain text (support tool).
	 *
	 * @return string
	 */
	public function format(): string {
		$result = $this->to_array();

		if ( empty( $result['ran'] ) ) {
			return 'SportsPress import check: no import has run yet.';
		}

		$matching  = [];
		$differing = [];

		foreach ( $result['counts'] as $kind => $count ) {
			if ( $count['match'] ) {
				if ( $count['source'] ) {
					$matching[] = $kind . ' ' . $count['imported'];
				}
				continue;
			}

			$differing[] = sprintf(
				'%s: SportsPress %d, Sports Leagues %d, skipped %d, missing %d [%s]',
				$kind,
				$count['source'],
				$count['imported'],
				$count['skipped'],
				$count['missing'],
				implode( ', ', $count['examples'] )
			);
		}

		$lines   = [];
		$lines[] = 'SportsPress import check';
		$lines[] = sprintf( 'Run %s, finished %s', $result['run_id'], '' !== $result['finished'] ? $result['finished'] : '-' );
		$lines[] = '';

		if ( $matching ) {
			$lines[] = 'Counts match: ' . implode( ', ', $matching );
		}

		$lines = array_merge( $lines, $differing );

		foreach ( [ 'games' => 'Games', 'players_data' => 'Box scores (games)', 'standings' => 'Standings' ] as $part => $label ) {
			if ( ! isset( $result[ $part ]['checked'] ) ) {
				continue;
			}

			$lines[] = sprintf( '%s checked: %d, differ: %d', $label, $result[ $part ]['checked'], $result[ $part ]['differ'] ) . ( isset( $result[ $part ]['explained'] ) ? sprintf( ', explained: %d', $result[ $part ]['explained'] ) : '' );

			if ( ! empty( $result[ $part ]['fields'] ) ) {
				$lines[] = '  ' . implode( ', ', array_map( fn( $field, $n ) => $field . ' ' . $n, array_keys( $result[ $part ]['fields'] ), $result[ $part ]['fields'] ) );
			}

			foreach ( $result[ $part ]['examples'] as $example ) {
				// A standing groups its rows; games and box scores are one row each.
				$rows = $example['rows'] ?? [ $example ];

				if ( isset( $example['rows'] ) ) {
					$lines[] = sprintf( '  - %s%s%s', $example['source'], $example['explained'] ? '' : ' (not explained)', $example['table_reasons'] ? ' [' . implode( '; ', $example['table_reasons'] ) . ']' : '' );
				}

				foreach ( $rows as $row ) {
					$why = array_map( fn( $reason ) => $reason['flag'] . ' ' . $reason['source'], $row['reasons'] ?? [] );

					$lines[] = sprintf(
						'%s%s%s %s: expected %s, got %s%s',
						isset( $example['rows'] ) ? '      ' : '  - ',
						isset( $example['rows'] ) ? '' : $row['source'],
						( isset( $row['team_id'] ) ? ' team ' . $row['team_id'] : '' ) . ( isset( $row['player_id'] ) ? ' player ' . $row['player_id'] : '' ),
						$row['field'],
						$row['expected'],
						$row['actual'],
						$why ? ' (' . implode( '; ', $why ) . ')' : ''
					);
				}
			}
		}

		$lines[] = '';
		$lines[] = 'Skipped:';

		foreach ( $result['skipped'] as $step => $reasons ) {
			foreach ( $reasons as $reason => $sources ) {
				$lines[] = sprintf( '- %s / %s: %d [%s]', $step, $reason, count( $sources ), implode( ', ', array_slice( $sources, 0, self::EXAMPLES ) ) );
			}
		}

		$lines[] = '';
		$lines[] = sprintf( '%d ms', $result['time_ms'] );

		return implode( "\n", $lines );
	}
}
