<?php
/**
 * Player stats + game events of the sport presets (0.15.0 Phase 6.3).
 *
 * Kept out of Sports_Leagues_Config::get_recommended_configs(), which every REST request builds for its `enum`:
 * these lists are built only when a preset loads them or a screen asks which sports have them.
 *
 * Player stats exist for the 16 sports SportsPress ships a preset for (its `performance` + `statistics`, given a
 * sanity pass: no checkbox per set, no text columns, no formula with constants or 3 operands, no ratio over a
 * baseball / cricket `6.2` innings / overs value) - basketball and American football checked against the NBA /
 * NFL setup data. Field hockey and Other have none. Game events exist for the 7 sports with event icons.
 *
 * Both load only into empty lists (owner, 2026-11-28): a site that already has player stats or event types keeps
 * them, so sports never get mixed and no stat or event type that games use is touched.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sports Leagues :: Sport Preset Lists.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Sport_Preset_Lists {

	/**
	 * Sports with player stats, per sport: stat groups, game stats, season stats (not built, just the slugs).
	 *
	 * @var string[]
	 */
	public const STAT_SPORTS = [ 'basketball', 'football', 'ice_hockey', 'handball', 'rugby', 'volleyball', 'baseball', 'cricket', 'cs', 'dota2', 'lol', 'aussie_rules', 'water_polo', 'netball', 'floorball', 'lacrosse' ];

	/**
	 * Sports with game events.
	 *
	 * @var string[]
	 */
	public const EVENT_SPORTS = [ 'basketball', 'football', 'ice_hockey', 'handball', 'rugby', 'cricket', 'volleyball' ];

	/**
	 * Which lists each sport has, for the Sport tab and the setup wizard ("Also load player stats and game events").
	 *
	 * @return array Sport slug => { stats: bool, events: bool }.
	 */
	public static function get_available(): array {
		$output = [];

		foreach ( array_keys( Sports_Leagues_Config::get_recommended_configs() ) as $sport ) {
			$output[ $sport ] = [
				'stats'  => in_array( $sport, self::STAT_SPORTS, true ),
				'events' => in_array( $sport, self::EVENT_SPORTS, true ),
			];
		}

		return $output;
	}

	/**
	 * Which lists the site already has (a preset only fills empty ones).
	 *
	 * @return array { stats: bool, events: bool }
	 */
	public static function get_site_lists(): array {
		$stored = sports_leagues()->player_stats->get_stat_options();

		return [
			'stats'  => ! empty( $stored['columns_game'] ) || ! empty( $stored['columns_season'] ),
			'events' => ! empty( Sports_Leagues_Event::get_value( 'events', [] ) ),
		];
	}

	/**
	 * Load a sport's player stats and game events into the lists the site has none of.
	 *
	 * Call it after the preset's core part is saved: stat groups point at the stored positions.
	 *
	 * @param string $sport Sport slug.
	 *
	 * @return array { stats: loaded|kept|none|failed, events: loaded|kept|none|failed }
	 */
	public static function load( string $sport ): array {
		$site   = self::get_site_lists();
		$result = [
			'stats'  => 'none',
			'events' => 'none',
		];

		$stats = self::get_stats( $sport );

		if ( $stats ) {
			if ( $site['stats'] ) {
				$result['stats'] = 'kept';
			} else {
				$clean = sports_leagues()->player_stats->sanitize_stat_options( $stats );

				if ( is_wp_error( $clean ) ) {
					$result['stats'] = 'failed';
				} else {
					sports_leagues()->player_stats->save_stat_options( $clean );
					$result['stats'] = 'loaded';
				}
			}
		}

		$events = self::get_events( $sport );

		if ( $events ) {
			if ( $site['events'] ) {
				$result['events'] = 'kept';
			} else {
				$clean = sports_leagues()->event->sanitize_events( $events );

				if ( is_wp_error( $clean ) ) {
					$result['events'] = 'failed';
				} else {
					sports_leagues()->event->save_events( $clean );
					$result['events'] = 'loaded';
				}
			}
		}

		return $result;
	}

	/**
	 * The game event keys ( sanitize_key() of the names ) a site has once load() ran: its own events when it has
	 * any (load() keeps them), else the sport's preset events when `$lists` loads them, else none.
	 *
	 * A preset score button links to an event by this key; a link to a key outside this list is dropped
	 * (Sports_Leagues_Config::load_preset()).
	 *
	 * @since 0.15.0
	 *
	 * @param string $sport Sport slug.
	 * @param bool   $lists The load includes the player stats + game events.
	 *
	 * @return string[]
	 */
	public static function get_event_keys_after_load( string $sport, bool $lists ): array {
		$events = (array) Sports_Leagues_Event::get_value( 'events', [] );

		if ( ! $events && $lists ) {
			$events = self::get_events( $sport );
		}

		$keys = [];

		foreach ( $events as $event ) {
			$name = is_array( $event ) && is_string( $event['name'] ?? null ) ? sanitize_key( $event['name'] ) : '';

			if ( '' !== $name ) {
				$keys[] = $name;
			}
		}

		return $keys;
	}

	/**
	 * A sport's player stats, shaped as a Stats tab post: `new-g-*` / `new-s-*` IDs and references that
	 * Sports_Leagues_Player_Stats::sanitize_stat_options() turns into stored IDs.
	 *
	 * Stat groups point at the stored positions: a preset position is matched by its ID, then its name.
	 *
	 * @param string $sport Sport slug.
	 *
	 * @return array { stat_groups, columns_game, columns_season }, empty when the sport has none.
	 */
	public static function get_stats( string $sport ): array {
		$definitions = self::get_stat_definitions();
		$stats       = isset( $definitions[ $sport ] ) ? self::build_stats( $sport, $definitions[ $sport ] ) : [];

		/**
		 * Player stats a sport preset loads (Stats tab post shape: `new-g-*` / `new-s-*` IDs and references).
		 * Return an empty array for none. Checked by sanitize_stat_options() before anything is written.
		 *
		 * @since 0.15.0
		 *
		 * @param array  $stats { stat_groups, columns_game, columns_season } or empty.
		 * @param string $sport Sport slug.
		 */
		$stats = apply_filters( 'sports-leagues/config/preset_stats', $stats, $sport );

		return is_array( $stats ) ? $stats : [];
	}

	/**
	 * A sport's game event types, as Game Events tab rows (Sports_Leagues_Event::sanitize_events()).
	 *
	 * @param string $sport Sport slug.
	 *
	 * @return array Event rows, empty when the sport has none.
	 */
	public static function get_events( string $sport ): array {
		$definitions = self::get_event_definitions();
		$events      = [];
		$places      = [
			'h'  => [ 'player_icon_time', 'no', 'yes' ],
			'p'  => [ 'no', 'icon', 'yes' ],
			'pt' => [ 'no', 'icon_time', 'yes' ],
			'hp' => [ 'player_icon_time', 'icon', 'yes' ],
			'ht' => [ 'player_icon_time', 'icon_time', 'yes' ],
			'c'  => [ 'no', 'no', 'yes' ],
		];

		// Premium's Game Timeline draws basketball and handball as a lead line: their scoring types start off in the Events style.
		$timeline_off = [
			'basketball' => [ 'free_throw', 'two_pointer', 'three_pointer' ],
			'handball'   => [ 'goal', 'seven_metre' ],
		];

		foreach ( $definitions[ $sport ] ?? [] as $slug => $definition ) {
			[ $display_name, $icon, $place ] = $definition;

			$event = [
				'name'                     => $slug,
				'displayName'              => $display_name,
				'icon'                     => $icon,
				'show_in_game_header'      => $places[ $place ][0],
				'show_in_players_block'    => $places[ $place ][1],
				'show_in_commentary_block' => $places[ $place ][2],
			];

			// Kind ( 4th item ): only a non-Normal kind is stored.
			if ( ! empty( $definition[3] ) ) {
				$event['kind'] = $definition[3];
			}

			if ( in_array( $slug, $timeline_off[ $sport ] ?? [], true ) ) {
				$event['show_in_timeline'] = 'no';
			}

			$events[] = $event;
		}

		/**
		 * Game event types a sport preset loads (Game Events tab rows). Return an empty array for none.
		 * Checked by Sports_Leagues_Event::sanitize_events() before anything is written.
		 *
		 * @since 0.15.0
		 *
		 * @param array  $events Event rows.
		 * @param string $sport  Sport slug.
		 */
		$events = apply_filters( 'sports-leagues/config/preset_events', $events, $sport );

		return is_array( $events ) ? $events : [];
	}

	/**
	 * One sport's stat definition => a Stats tab post.
	 *
	 * Definition:
	 * - `groups`: key => [ name, roles ]; roles = `all` (every stored position + `--no--`), `rest` (the positions no
	 *   other group lists + `--no--`) or a list of indexes into the preset's position list (translation-safe);
	 * - `played`: label of the season "games played" stat (optional, "Games played|GP" when left out);
	 * - `game`: key => [ "Name|Abbr", options ]: `type` time|calculated (simple when left out), `calc` "op a b" over
	 *   game keys, `digits`, `groups` (group keys; the first group when left out), `hidden`, `season` sum|max|average
	 *   or false (the season stat of an entered game stat; sum when left out), `season_label` (its own label);
	 * - `season`: key => [ "Name|Abbr", options ]: `calc` "op a b" over season keys (an entered game key = its season
	 *   stat, `gp` = games played) or `of` + `result` (a second season stat of one game stat), `digits`, `hidden`,
	 *   `after` (placed after that key's season stat; at the end when left out).
	 *
	 * @param string $sport      Sport slug.
	 * @param array  $definition Stat definition.
	 *
	 * @return array { stat_groups, columns_game, columns_season }
	 */
	private static function build_stats( string $sport, array $definition ): array {

		$label = static function ( string $raw ): array {
			$parts = explode( '|', $raw );

			return [ $parts[0], $parts[1] ?? '' ];
		};

		$preset_positions = Sports_Leagues_Config::get_recommended_configs()[ $sport ]['position'] ?? [];
		$stored_positions = sports_leagues()->config->get_options( 'position' );

		// Preset position index => stored position ID (by ID, then by name).
		$position_ids = [];

		foreach ( $preset_positions as $index => $preset_position ) {
			foreach ( $stored_positions as $stored_position ) {
				if ( (string) ( $stored_position['id'] ?? '' ) === (string) $preset_position['id'] || (string) ( $stored_position['name'] ?? '' ) === (string) $preset_position['name'] ) {
					$position_ids[ $index ] = (string) $stored_position['id'];
					break;
				}
			}
		}

		$all_ids = array_map(
			static function ( $position ): string {
				return (string) ( $position['id'] ?? '' );
			},
			$stored_positions
		);

		/*
		| Groups
		*/
		$claimed = [];

		foreach ( $definition['groups'] as [ , $roles ] ) {
			if ( is_array( $roles ) ) {
				foreach ( $roles as $index ) {
					if ( isset( $position_ids[ $index ] ) ) {
						$claimed[] = $position_ids[ $index ];
					}
				}
			}
		}

		$groups    = [];
		$group_ids = [];

		foreach ( $definition['groups'] as $group_key => [ $group_name, $roles ] ) {
			if ( 'all' === $roles ) {
				$group_roles = array_merge( $all_ids, [ '--no--' ] );
			} elseif ( 'rest' === $roles ) {
				$group_roles = array_merge( array_values( array_diff( $all_ids, $claimed ) ), [ '--no--' ] );
			} else {
				$group_roles = array_values( array_intersect_key( $position_ids, array_flip( $roles ) ) );
			}

			$group_ids[ $group_key ] = 'preset-' . $group_key;
			$groups[]                = [
				'id'    => $group_ids[ $group_key ],
				'name'  => $group_name,
				'type'  => 'custom',
				'roles' => array_values(
					array_unique(
						array_filter(
							$group_roles,
							static function ( string $role ): bool {
								return '' !== $role;
							}
						)
					)
				),
			];
		}

		$first_group = array_key_first( $group_ids );
		$groups_of   = static function ( array $options ) use ( $group_ids, $first_group ): array {
			$keys = $options['groups'] ?? [ $first_group ];

			return array_values( array_intersect_key( $group_ids, array_flip( $keys ) ) );
		};

		/*
		| Game stats
		*/
		$game        = [];
		$game_groups = [];
		$entered     = [];

		foreach ( $definition['game'] as $key => $item ) {
			[ $name, $abbr ] = $label( $item[0] );

			$type = $item['type'] ?? 'simple';
			$stat = [
				'id'         => 'new-g-' . $key,
				'type'       => $type,
				'name'       => $name,
				'abbr'       => $abbr,
				'visibility' => empty( $item['hidden'] ) ? '' : 'hidden',
				'groups'     => $groups_of( $item ),
			];

			if ( 'calculated' === $type ) {
				[ $calc, $field_1, $field_2 ] = explode( ' ', $item['calc'] );

				$stat += [
					'field_1' => 'new-g-' . $field_1,
					'field_2' => 'new-g-' . $field_2,
					'calc'    => $calc,
				];
			}

			if ( 'time' !== $type ) {
				$stat += [
					'prefix'  => '',
					'postfix' => '',
					'digits'  => isset( $item['digits'] ) ? (string) $item['digits'] : '',
				];
			}

			$game[]              = $stat;
			$game_groups[ $key ] = $stat['groups'];

			if ( 'calculated' !== $type && false !== ( $item['season'] ?? 'sum' ) ) {
				$entered[ $key ] = $item;
			}
		}

		/*
		| Season stats: games played, one per entered game stat, then the extra ones (or after their `after` key)
		*/
		$all_group_ids = array_values( $group_ids );
		$played        = $label( $definition['played'] ?? _x( 'Games played|GP', 'player stat: name|short name', 'sports-leagues' ) );
		$season_groups = [ 'gp' => $all_group_ids ];
		$season        = [
			[
				'id'         => 'new-s-gp',
				'type'       => 'played',
				'name'       => $played[0],
				'abbr'       => $played[1],
				'visibility' => '',
				'groups'     => $all_group_ids,
			],
		];

		$season_of = static function ( string $key, array $item, string $id, string $result, array $own_label = [] ) use ( $label, $game_groups ): array {
			[ $name, $abbr ] = $own_label ? $own_label : $label( $item[0] );

			$type = $item['type'] ?? 'simple';
			$stat = [
				'id'            => $id,
				'type'          => $type,
				'name'          => $name,
				'abbr'          => $abbr,
				'visibility'    => '',
				'groups'        => $game_groups[ $key ],
				'game_field_id' => 'new-g-' . $key,
				'result'        => $result,
			];

			if ( 'time' !== $type ) {
				$stat += [
					'prefix'  => '',
					'postfix' => '',
					'digits'  => isset( $item['digits'] ) ? (string) $item['digits'] : '',
				];
			}

			return $stat;
		};

		$sums = [];

		foreach ( $entered as $key => $item ) {
			$own_label             = isset( $item['season_label'] ) ? $label( $item['season_label'] ) : [];
			$sums[ $key ]          = $season_of( $key, $item, 'new-s-' . $key, $item['season'] ?? 'sum', $own_label );
			$season_groups[ $key ] = $game_groups[ $key ];
		}

		$extra = [];

		foreach ( $definition['season'] ?? [] as $key => $item ) {
			if ( isset( $item['of'] ) ) {
				$stat = $season_of( $item['of'], $definition['game'][ $item['of'] ], 'new-s-' . $key, $item['result'], $label( $item[0] ) );
			} else {
				[ $name, $abbr ]              = $label( $item[0] );
				[ $calc, $field_1, $field_2 ] = explode( ' ', $item['calc'] );

				$stat = [
					'id'         => 'new-s-' . $key,
					'type'       => 'calculated',
					'name'       => $name,
					'abbr'       => $abbr,
					'visibility' => empty( $item['hidden'] ) ? '' : 'hidden',
					'groups'     => array_values( array_unique( array_merge( $season_groups[ $field_1 ] ?? [], $season_groups[ $field_2 ] ?? [] ) ) ),
					'field_1'    => 'new-s-' . $field_1,
					'field_2'    => 'new-s-' . $field_2,
					'calc'       => $calc,
					'prefix'     => '',
					'postfix'    => '',
					'digits'     => isset( $item['digits'] ) ? (string) $item['digits'] : '',
				];
			}

			$season_groups[ $key ] = $stat['groups'];
			$extra[]               = [ $item['after'] ?? '', $stat ];
		}

		// Place each extra stat after its `after` key (an extra placed after another extra follows it).
		$ordered = array_values( $sums );

		foreach ( $extra as [ $after, $stat ] ) {
			$position = count( $ordered );

			if ( '' !== $after ) {
				foreach ( $ordered as $index => $placed ) {
					if ( 'new-s-' . $after === $placed['id'] ) {
						$position = $index + 1;
						break;
					}
				}
			}

			array_splice( $ordered, $position, 0, [ $stat ] );
		}

		return [
			'stat_groups'    => $groups,
			'columns_game'   => $game,
			'columns_season' => array_merge( $season, $ordered ),
		];
	}

	/**
	 * Player stat definitions per sport (build_stats() explains the shape).
	 *
	 * Position indexes follow the preset's `position` list in Sports_Leagues_Config::get_recommended_configs().
	 *
	 * @return array
	 */
	private static function get_stat_definitions(): array {

		$players     = __( 'Players', 'sports-leagues' );
		$goalkeepers = __( 'Goalkeepers', 'sports-leagues' );
		$goalies     = __( 'Goalies', 'sports-leagues' );

		// Shared by several sports.
		$goals      = _x( 'Goals|G', 'player stat: name|short name', 'sports-leagues' );
		$assists    = _x( 'Assists|A', 'player stat: name|short name', 'sports-leagues' );
		$points     = _x( 'Points|P', 'player stat: name|short name', 'sports-leagues' );
		$pim        = _x( 'Penalty minutes|PIM', 'player stat: name|short name', 'sports-leagues' );
		$sog        = _x( 'Shots on goal|SOG', 'player stat: name|short name', 'sports-leagues' );
		$shots      = _x( 'Shots|SH', 'player stat: name|short name', 'sports-leagues' );
		$saves      = _x( 'Saves|SV', 'player stat: name|short name', 'sports-leagues' );
		$against    = _x( 'Goals against|GA', 'player stat: name|short name', 'sports-leagues' );
		$faced      = _x( 'Shots faced|SA', 'player stat: name|short name', 'sports-leagues' );
		$save_pct   = _x( 'Save percentage|SV%', 'player stat: name|short name', 'sports-leagues' );
		$shot_pct   = _x( 'Shooting percentage|S%', 'player stat: name|short name', 'sports-leagues' );
		$gaa        = _x( 'Goals against average|GAA', 'player stat: name|short name', 'sports-leagues' );
		$yellow     = _x( 'Yellow cards|YC', 'player stat: name|short name', 'sports-leagues' );
		$red        = _x( 'Red cards|RC', 'player stat: name|short name', 'sports-leagues' );
		$kills      = _x( 'Kills|K', 'player stat: name|short name', 'sports-leagues' );
		$deaths     = _x( 'Deaths|D', 'player stat: name|short name', 'sports-leagues' );
		$kda_parts  = _x( 'Kills + assists|K+A', 'player stat: name|short name', 'sports-leagues' );
		$kda        = _x( 'KDA ratio|KDA', 'player stat: name|short name', 'sports-leagues' );
		$plus_minus = _x( 'Plus-minus|+/-', 'player stat: name|short name', 'sports-leagues' );

		return [
			'basketball'   => [
				'groups' => [ 'players' => [ $players, 'all' ] ],
				'game'   => [
					'min'        => [ _x( 'Minutes|MIN', 'player stat: name|short name', 'sports-leagues' ), 'type' => 'time' ],
					'pts'        => [ _x( 'Points|PTS', 'player stat: name|short name', 'sports-leagues' ) ],
					'fgm'        => [ _x( 'Field goals made|FGM', 'player stat: name|short name', 'sports-leagues' ) ],
					'fga'        => [ _x( 'Field goals attempted|FGA', 'player stat: name|short name', 'sports-leagues' ) ],
					'fg-pct'     => [ _x( 'Field goal percentage|FG%', 'player stat: name|short name', 'sports-leagues' ), 'type' => 'calculated', 'calc' => 'ratio_pr fgm fga', 'digits' => 1 ],
					'3pm'        => [ _x( '3-pointers made|3PM', 'player stat: name|short name', 'sports-leagues' ) ],
					'3pa'        => [ _x( '3-pointers attempted|3PA', 'player stat: name|short name', 'sports-leagues' ) ],
					'3p-pct'     => [ _x( '3-point percentage|3P%', 'player stat: name|short name', 'sports-leagues' ), 'type' => 'calculated', 'calc' => 'ratio_pr 3pm 3pa', 'digits' => 1 ],
					'ftm'        => [ _x( 'Free throws made|FTM', 'player stat: name|short name', 'sports-leagues' ) ],
					'fta'        => [ _x( 'Free throws attempted|FTA', 'player stat: name|short name', 'sports-leagues' ) ],
					'ft-pct'     => [ _x( 'Free throw percentage|FT%', 'player stat: name|short name', 'sports-leagues' ), 'type' => 'calculated', 'calc' => 'ratio_pr ftm fta', 'digits' => 1 ],
					'oreb'       => [ _x( 'Offensive rebounds|OREB', 'player stat: name|short name', 'sports-leagues' ) ],
					'dreb'       => [ _x( 'Defensive rebounds|DREB', 'player stat: name|short name', 'sports-leagues' ) ],
					'reb'        => [ _x( 'Rebounds|REB', 'player stat: name|short name', 'sports-leagues' ), 'type' => 'calculated', 'calc' => 'sum oreb dreb' ],
					'ast'        => [ _x( 'Assists|AST', 'player stat: name|short name', 'sports-leagues' ) ],
					'stl'        => [ _x( 'Steals|STL', 'player stat: name|short name', 'sports-leagues' ) ],
					'blk'        => [ _x( 'Blocks|BLK', 'player stat: name|short name', 'sports-leagues' ) ],
					'tov'        => [ _x( 'Turnovers|TOV', 'player stat: name|short name', 'sports-leagues' ) ],
					'pf'         => [ _x( 'Personal fouls|PF', 'player stat: name|short name', 'sports-leagues' ) ],
					'plus-minus' => [ $plus_minus ],
				],
				'season' => [
					'fg-pct' => [ _x( 'Field goal percentage|FG%', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio_pr fgm fga', 'digits' => 1, 'after' => 'fga' ],
					'3p-pct' => [ _x( '3-point percentage|3P%', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio_pr 3pm 3pa', 'digits' => 1, 'after' => '3pa' ],
					'ft-pct' => [ _x( 'Free throw percentage|FT%', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio_pr ftm fta', 'digits' => 1, 'after' => 'fta' ],
					'reb'    => [ _x( 'Rebounds|REB', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'sum oreb dreb', 'after' => 'dreb' ],
					'ppg'    => [ _x( 'Points per game|PPG', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio pts gp', 'digits' => 1 ],
					'rpg'    => [ _x( 'Rebounds per game|RPG', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio reb gp', 'digits' => 1 ],
					'apg'    => [ _x( 'Assists per game|APG', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio ast gp', 'digits' => 1 ],
				],
			],

			// Positions: Safety 0, Cornerback 1, Defensive end 2, Defensive tackle 3, Fullback 4, Guard 5, Linebacker 6,
			// Long snapper 7, Offensive tackle 8, Punter 9, Placekicker 10, Quarterback 11, Running back 12, Tight end 13,
			// Wide receiver 14. Groups as the NFL setup has them, fewer of them.
			'football'     => [
				'groups' => [
					'passing'   => [ __( 'Passing', 'sports-leagues' ), [ 11 ] ],
					'rushing'   => [ __( 'Rushing', 'sports-leagues' ), [ 11, 12, 4, 14, 13 ] ],
					'receiving' => [ __( 'Receiving', 'sports-leagues' ), [ 14, 13, 12, 4 ] ],
					'defense'   => [ __( 'Defense', 'sports-leagues' ), [ 2, 3, 6, 1, 0 ] ],
					'kicking'   => [ __( 'Kicking', 'sports-leagues' ), [ 10 ] ],
					'punting'   => [ __( 'Punting', 'sports-leagues' ), [ 9 ] ],
				],
				'game'   => [
					'cmp'      => [ _x( 'Completions|CMP', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'passing' ] ],
					'att'      => [ _x( 'Passing attempts|ATT', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'passing' ] ],
					'pass-yds' => [ _x( 'Passing yards|YDS', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'passing' ] ],
					'pass-td'  => [ _x( 'Passing touchdowns|TD', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'passing' ] ],
					'int'      => [ _x( 'Interceptions thrown|INT', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'passing' ] ],
					'sck'      => [ _x( 'Times sacked|SCK', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'passing' ] ],
					'car'      => [ _x( 'Carries|CAR', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'rushing' ] ],
					'rush-yds' => [ _x( 'Rushing yards|YDS', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'rushing' ] ],
					'rush-td'  => [ _x( 'Rushing touchdowns|TD', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'rushing' ] ],
					'rush-lng' => [ _x( 'Longest rush|LNG', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'rushing' ], 'season' => 'max' ],
					'rec'      => [ _x( 'Receptions|REC', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'receiving' ] ],
					'rec-yds'  => [ _x( 'Receiving yards|YDS', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'receiving' ] ],
					'rec-td'   => [ _x( 'Receiving touchdowns|TD', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'receiving' ] ],
					'tkl'      => [ _x( 'Tackles|TKL', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'defense' ] ],
					'sacks'    => [ _x( 'Sacks|SACK', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'defense' ], 'digits' => 1 ],
					'def-int'  => [ _x( 'Interceptions|INT', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'defense' ] ],
					'ff'       => [ _x( 'Forced fumbles|FF', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'defense' ] ],
					'fgm'      => [ _x( 'Field goals made|FGM', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'kicking' ] ],
					'fga'      => [ _x( 'Field goals attempted|FGA', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'kicking' ] ],
					'fg-lng'   => [ _x( 'Longest field goal|LNG', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'kicking' ], 'season' => 'max' ],
					'xpm'      => [ _x( 'Extra points made|XPM', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'kicking' ] ],
					'xpa'      => [ _x( 'Extra points attempted|XPA', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'kicking' ] ],
					'punts'    => [ _x( 'Punts|NO', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'punting' ] ],
					'punt-yds' => [ _x( 'Punting yards|YDS', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'punting' ] ],
				],
				'season' => [
					'cmp-pct'  => [ _x( 'Completion percentage|PCT', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio_pr cmp att', 'digits' => 1, 'after' => 'att' ],
					'ypa'      => [ _x( 'Yards per pass attempt|AVG', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio pass-yds att', 'digits' => 1, 'after' => 'pass-yds' ],
					'ypc'      => [ _x( 'Yards per carry|AVG', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio rush-yds car', 'digits' => 1, 'after' => 'rush-yds' ],
					'ypr'      => [ _x( 'Yards per reception|AVG', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio rec-yds rec', 'digits' => 1, 'after' => 'rec-yds' ],
					'fg-pct'   => [ _x( 'Field goal percentage|PCT', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio_pr fgm fga', 'digits' => 1, 'after' => 'fga' ],
					'punt-avg' => [ _x( 'Yards per punt|AVG', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio punt-yds punts', 'digits' => 1 ],
				],
			],

			// Positions: Goaltender 0, Left Defenceman 1, Right Defenceman 2, Left Wing 3, Centre 4, Right Wing 5.
			'ice_hockey'   => [
				'groups' => [
					'skaters' => [ __( 'Skaters', 'sports-leagues' ), 'rest' ],
					'goalies' => [ $goalies, [ 0 ] ],
				],
				'game'   => [
					'g'          => [ $goals ],
					'a'          => [ $assists ],
					'p'          => [ $points, 'type' => 'calculated', 'calc' => 'sum g a' ],
					'plus-minus' => [ $plus_minus ],
					'pim'        => [ $pim, 'groups' => [ 'skaters', 'goalies' ] ],
					'sog'        => [ $sog ],
					'hit'        => [ _x( 'Hits|HIT', 'player stat: name|short name', 'sports-leagues' ) ],
					'sa'         => [ _x( 'Shots against|SA', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'goalies' ] ],
					'ga'         => [ $against, 'groups' => [ 'goalies' ] ],
					'sv'         => [ $saves, 'groups' => [ 'goalies' ], 'type' => 'calculated', 'calc' => 'difference sa ga' ],
					'sv-pct'     => [ $save_pct, 'groups' => [ 'goalies' ], 'type' => 'calculated', 'calc' => 'ratio sv sa', 'digits' => 3 ],
				],
				'season' => [
					'p'      => [ $points, 'calc' => 'sum g a', 'after' => 'a' ],
					's-pct'  => [ $shot_pct, 'calc' => 'ratio_pr g sog', 'digits' => 1, 'after' => 'sog' ],
					'sv'     => [ $saves, 'calc' => 'difference sa ga', 'after' => 'ga' ],
					'sv-pct' => [ $save_pct, 'calc' => 'ratio sv sa', 'digits' => 3, 'after' => 'sv' ],
					'gaa'    => [ $gaa, 'calc' => 'ratio ga gp', 'digits' => 2, 'after' => 'sv-pct' ],
				],
			],

			// Positions: Goalkeeper 0, Left Back 1, Centre Back 2, Right Back 3, Left Winger 4, Right Winger 5, Line Player 6.
			'handball'     => [
				'groups' => [
					'field'       => [ __( 'Field players', 'sports-leagues' ), 'rest' ],
					'goalkeepers' => [ $goalkeepers, [ 0 ] ],
				],
				'game'   => [
					'g'    => [ $goals ],
					'sh'   => [ $shots ],
					'7m'   => [ _x( '7-metre goals|7M', 'player stat: name|short name', 'sports-leagues' ) ],
					'ast'  => [ _x( 'Assists|AST', 'player stat: name|short name', 'sports-leagues' ) ],
					'2min' => [ _x( '2-minute suspensions|2MIN', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'field', 'goalkeepers' ] ],
					'yc'   => [ $yellow, 'groups' => [ 'field', 'goalkeepers' ] ],
					'rc'   => [ $red, 'groups' => [ 'field', 'goalkeepers' ] ],
					'sv'   => [ $saves, 'groups' => [ 'goalkeepers' ] ],
					'sa'   => [ $faced, 'groups' => [ 'goalkeepers' ] ],
				],
				'season' => [
					's-pct'  => [ $shot_pct, 'calc' => 'ratio_pr g sh', 'digits' => 1, 'after' => 'sh' ],
					'sv-pct' => [ $save_pct, 'calc' => 'ratio_pr sv sa', 'digits' => 1, 'after' => 'sa' ],
				],
			],

			// Points entered, not calculated: a try is 4 in league and 5 in union.
			'rugby'        => [
				'groups' => [ 'players' => [ $players, 'all' ] ],
				'game'   => [
					't'   => [ _x( 'Tries|T', 'player stat: name|short name', 'sports-leagues' ) ],
					'c'   => [ _x( 'Conversions|C', 'player stat: name|short name', 'sports-leagues' ) ],
					'pg'  => [ _x( 'Penalty goals|PG', 'player stat: name|short name', 'sports-leagues' ) ],
					'dg'  => [ _x( 'Drop goals|DG', 'player stat: name|short name', 'sports-leagues' ) ],
					'pts' => [ _x( 'Points|PTS', 'player stat: name|short name', 'sports-leagues' ) ],
					'tkl' => [ _x( 'Tackles|TKL', 'player stat: name|short name', 'sports-leagues' ) ],
					'yc'  => [ $yellow ],
					'rc'  => [ $red ],
				],
			],

			// SportsPress's per-set checkboxes are left out; its A/S used an assists stat it didn't have.
			'volleyball'   => [
				'groups' => [ 'players' => [ $players, 'all' ] ],
				'game'   => [
					'sets' => [ _x( 'Sets played|S', 'player stat: name|short name', 'sports-leagues' ) ],
					'k'    => [ $kills ],
					'e'    => [ _x( 'Attack errors|E', 'player stat: name|short name', 'sports-leagues' ) ],
					'ta'   => [ _x( 'Total attacks|TA', 'player stat: name|short name', 'sports-leagues' ) ],
					'ke'   => [ _x( 'Kills minus errors|K-E', 'player stat: name|short name', 'sports-leagues' ), 'type' => 'calculated', 'calc' => 'difference k e', 'hidden' => true ],
					'pct'  => [ _x( 'Hitting percentage|PCT', 'player stat: name|short name', 'sports-leagues' ), 'type' => 'calculated', 'calc' => 'ratio ke ta', 'digits' => 3 ],
					'a'    => [ $assists ],
					'sa'   => [ _x( 'Service aces|SA', 'player stat: name|short name', 'sports-leagues' ) ],
					'b'    => [ _x( 'Blocks|B', 'player stat: name|short name', 'sports-leagues' ) ],
					'dig'  => [ _x( 'Digs|DIG', 'player stat: name|short name', 'sports-leagues' ) ],
					'pts'  => [ _x( 'Points|PTS', 'player stat: name|short name', 'sports-leagues' ) ],
				],
				'season' => [
					'ke'  => [ _x( 'Kills minus errors|K-E', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'difference k e', 'hidden' => true, 'after' => 'ta' ],
					'pct' => [ _x( 'Hitting percentage|PCT', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio ke ta', 'digits' => 3, 'after' => 'ke' ],
					'kps' => [ _x( 'Kills per set|K/S', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio k sets', 'digits' => 2 ],
					'aps' => [ _x( 'Assists per set|A/S', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio a sets', 'digits' => 2 ],
					'bps' => [ _x( 'Blocks per set|B/S', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio b sets', 'digits' => 2 ],
					'dps' => [ _x( 'Digs per set|D/S', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio dig sets', 'digits' => 2 ],
				],
			],

			// Positions: Pitcher 0 ... Designated Hitter 9. Pitchers bat too (no DH everywhere). No ERA / WHIP: innings
			// pitched are written 6.2 for 6 2/3, which a ratio would read as a decimal.
			'baseball'     => [
				'groups' => [
					'batting'  => [ __( 'Batting', 'sports-leagues' ), 'all' ],
					'pitching' => [ __( 'Pitching', 'sports-leagues' ), [ 0 ] ],
				],
				'game'   => [
					'ab'   => [ _x( 'At bats|AB', 'player stat: name|short name', 'sports-leagues' ) ],
					'r'    => [ _x( 'Runs|R', 'player stat: name|short name', 'sports-leagues' ) ],
					'h'    => [ _x( 'Hits|H', 'player stat: name|short name', 'sports-leagues' ) ],
					'2b'   => [ _x( 'Doubles|2B', 'player stat: name|short name', 'sports-leagues' ) ],
					'3b'   => [ _x( 'Triples|3B', 'player stat: name|short name', 'sports-leagues' ) ],
					'hr'   => [ _x( 'Home runs|HR', 'player stat: name|short name', 'sports-leagues' ) ],
					'rbi'  => [ _x( 'Runs batted in|RBI', 'player stat: name|short name', 'sports-leagues' ) ],
					'bb'   => [ _x( 'Walks|BB', 'player stat: name|short name', 'sports-leagues' ) ],
					'so'   => [ _x( 'Strikeouts|SO', 'player stat: name|short name', 'sports-leagues' ) ],
					'sb'   => [ _x( 'Stolen bases|SB', 'player stat: name|short name', 'sports-leagues' ) ],
					'ip'   => [ _x( 'Innings pitched|IP', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'pitching' ], 'digits' => 1, 'season' => false ],
					'p-h'  => [ _x( 'Hits allowed|H', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'pitching' ] ],
					'p-r'  => [ _x( 'Runs allowed|R', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'pitching' ] ],
					'er'   => [ _x( 'Earned runs|ER', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'pitching' ] ],
					'p-bb' => [ _x( 'Walks allowed|BB', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'pitching' ] ],
					'p-so' => [ _x( 'Strikeouts pitched|SO', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'pitching' ] ],
					'p-hr' => [ _x( 'Home runs allowed|HR', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'pitching' ] ],
				],
				'season' => [
					'avg' => [ _x( 'Batting average|AVG', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio h ab', 'digits' => 3, 'after' => 'sb' ],
				],
			],

			// Positions: Batter 0, Bowler 1, All-rounder 2, Wicket-keeper 3. Overs are written 3.4 for 3 overs 4 balls:
			// no season sum and no economy rate.
			'cricket'      => [
				'played' => _x( 'Matches|Mat', 'player stat: name|short name', 'sports-leagues' ),
				'groups' => [
					'batting' => [ __( 'Batting', 'sports-leagues' ), 'all' ],
					'bowling' => [ __( 'Bowling', 'sports-leagues' ), [ 1, 2 ] ],
				],
				'game'   => [
					'r'  => [ _x( 'Runs|R', 'player stat: name|short name', 'sports-leagues' ) ],
					'b'  => [ _x( 'Balls faced|B', 'player stat: name|short name', 'sports-leagues' ) ],
					'4s' => [ _x( 'Fours|4s', 'player stat: name|short name', 'sports-leagues' ) ],
					'6s' => [ _x( 'Sixes|6s', 'player stat: name|short name', 'sports-leagues' ) ],
					'o'  => [ _x( 'Overs|O', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'bowling' ], 'digits' => 1, 'season' => false ],
					'm'  => [ _x( 'Maidens|M', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'bowling' ] ],
					'rc' => [ _x( 'Runs conceded|R', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'bowling' ] ],
					'w'  => [ _x( 'Wickets|W', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'bowling' ] ],
				],
				'season' => [
					'hs'   => [ _x( 'Highest score|HS', 'player stat: name|short name', 'sports-leagues' ), 'of' => 'r', 'result' => 'max', 'after' => 'r' ],
					'sr'   => [ _x( 'Strike rate|SR', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio_pr r b', 'digits' => 2, 'after' => 'b' ],
					'bavg' => [ _x( 'Bowling average|AVG', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio rc w', 'digits' => 2, 'after' => 'w' ],
				],
			],

			// SportsPress has Kills / Deaths / Assists + a KDA; CS reads K/D and +/- instead.
			'cs'           => [
				'groups' => [ 'players' => [ $players, 'all' ] ],
				'game'   => [
					'k'      => [ $kills ],
					'd'      => [ $deaths ],
					'a'      => [ $assists ],
					'kd'     => [ _x( 'K/D ratio|K/D', 'player stat: name|short name', 'sports-leagues' ), 'type' => 'calculated', 'calc' => 'ratio k d', 'digits' => 2 ],
					'diff'   => [ $plus_minus, 'type' => 'calculated', 'calc' => 'difference k d' ],
					'hs'     => [ _x( 'Headshots|HS', 'player stat: name|short name', 'sports-leagues' ) ],
					'hs-pct' => [ _x( 'Headshot percentage|HS%', 'player stat: name|short name', 'sports-leagues' ), 'type' => 'calculated', 'calc' => 'ratio_pr hs k', 'digits' => 1 ],
				],
				'season' => [
					'kd'     => [ _x( 'K/D ratio|K/D', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio k d', 'digits' => 2, 'after' => 'a' ],
					'diff'   => [ $plus_minus, 'calc' => 'difference k d', 'after' => 'kd' ],
					'hs-pct' => [ _x( 'Headshot percentage|HS%', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio_pr hs k', 'digits' => 1, 'after' => 'hs' ],
				],
			],

			// SportsPress ships only a "Rating adjustment" here: hand-written.
			'dota2'        => [
				'groups' => [ 'players' => [ $players, 'all' ] ],
				'game'   => [
					'k'   => [ $kills ],
					'd'   => [ $deaths ],
					'a'   => [ $assists ],
					'ka'  => [ $kda_parts, 'type' => 'calculated', 'calc' => 'sum k a', 'hidden' => true ],
					'kda' => [ $kda, 'type' => 'calculated', 'calc' => 'ratio ka d', 'digits' => 2 ],
					'lh'  => [ _x( 'Last hits|LH', 'player stat: name|short name', 'sports-leagues' ) ],
					'dn'  => [ _x( 'Denies|DN', 'player stat: name|short name', 'sports-leagues' ) ],
					'gpm' => [ _x( 'Gold per minute|GPM', 'player stat: name|short name', 'sports-leagues' ), 'season' => 'average' ],
					'xpm' => [ _x( 'Experience per minute|XPM', 'player stat: name|short name', 'sports-leagues' ), 'season' => 'average' ],
				],
				'season' => [
					'ka'  => [ $kda_parts, 'calc' => 'sum k a', 'hidden' => true, 'after' => 'a' ],
					'kda' => [ $kda, 'calc' => 'ratio ka d', 'digits' => 2, 'after' => 'ka' ],
				],
			],

			// SportsPress's gold per minute divides by minutes played, which SL doesn't record: an average gold instead.
			'lol'          => [
				'groups' => [ 'players' => [ $players, 'all' ] ],
				'game'   => [
					'k'    => [ $kills ],
					'd'    => [ $deaths ],
					'a'    => [ $assists ],
					'ka'   => [ $kda_parts, 'type' => 'calculated', 'calc' => 'sum k a', 'hidden' => true ],
					'kda'  => [ $kda, 'type' => 'calculated', 'calc' => 'ratio ka d', 'digits' => 2 ],
					'cs'   => [ _x( 'Creep score|CS', 'player stat: name|short name', 'sports-leagues' ), 'season' => 'average', 'season_label' => _x( 'Average creep score|CS', 'player stat: name|short name', 'sports-leagues' ) ],
					'gold' => [ _x( 'Gold earned|Gold', 'player stat: name|short name', 'sports-leagues' ), 'season' => 'average', 'season_label' => _x( 'Average gold earned|Gold', 'player stat: name|short name', 'sports-leagues' ) ],
					'vs'   => [ _x( 'Vision score|VS', 'player stat: name|short name', 'sports-leagues' ), 'season' => 'average', 'season_label' => _x( 'Average vision score|VS', 'player stat: name|short name', 'sports-leagues' ) ],
				],
				'season' => [
					'ka'  => [ $kda_parts, 'calc' => 'sum k a', 'hidden' => true, 'after' => 'a' ],
					'kda' => [ $kda, 'calc' => 'ratio ka d', 'digits' => 2, 'after' => 'ka' ],
				],
			],

			// Disposals = kicks + handballs (SportsPress enters all three).
			'aussie_rules' => [
				'groups' => [ 'players' => [ $players, 'all' ] ],
				'game'   => [
					'k'  => [ _x( 'Kicks|K', 'player stat: name|short name', 'sports-leagues' ) ],
					'hb' => [ _x( 'Handballs|HB', 'player stat: name|short name', 'sports-leagues' ) ],
					'd'  => [ _x( 'Disposals|D', 'player stat: name|short name', 'sports-leagues' ), 'type' => 'calculated', 'calc' => 'sum k hb' ],
					'm'  => [ _x( 'Marks|M', 'player stat: name|short name', 'sports-leagues' ) ],
					't'  => [ _x( 'Tackles|T', 'player stat: name|short name', 'sports-leagues' ) ],
					'ho' => [ _x( 'Hitouts|HO', 'player stat: name|short name', 'sports-leagues' ) ],
					'g'  => [ $goals ],
					'b'  => [ _x( 'Behinds|B', 'player stat: name|short name', 'sports-leagues' ) ],
				],
				'season' => [
					'd'   => [ _x( 'Disposals|D', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'sum k hb', 'after' => 'hb' ],
					'dpg' => [ _x( 'Disposals per game|D/G', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio d gp', 'digits' => 1, 'after' => 'd' ],
				],
			],

			// Positions: Goalkeeper 0, Centre Forward 1, Centre Back 2, Wing 3, Driver 4, Point 5. SportsPress's win / draw /
			// loss ratios are team results, not player stats.
			'water_polo'   => [
				'groups' => [
					'field'       => [ __( 'Field players', 'sports-leagues' ), 'rest' ],
					'goalkeepers' => [ $goalkeepers, [ 0 ] ],
				],
				'game'   => [
					'g'      => [ $goals ],
					'sh'     => [ $shots ],
					'a'      => [ $assists ],
					'stl'    => [ _x( 'Steals|STL', 'player stat: name|short name', 'sports-leagues' ) ],
					'ex'     => [ _x( 'Exclusions|EX', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'field', 'goalkeepers' ] ],
					'sv'     => [ $saves, 'groups' => [ 'goalkeepers' ] ],
					'ga'     => [ $against, 'groups' => [ 'goalkeepers' ] ],
					'sa'     => [ $faced, 'groups' => [ 'goalkeepers' ], 'type' => 'calculated', 'calc' => 'sum sv ga' ],
					'sv-pct' => [ $save_pct, 'groups' => [ 'goalkeepers' ], 'type' => 'calculated', 'calc' => 'ratio_pr sv sa', 'digits' => 1 ],
				],
				'season' => [
					's-pct'  => [ $shot_pct, 'calc' => 'ratio_pr g sh', 'digits' => 1, 'after' => 'sh' ],
					'sa'     => [ $faced, 'calc' => 'sum sv ga', 'after' => 'ga' ],
					'sv-pct' => [ $save_pct, 'calc' => 'ratio_pr sv sa', 'digits' => 1, 'after' => 'sa' ],
				],
			],

			// Positions: Goal Shooter 0, Goal Attack 1, Wing Attack 2, Centre 3, Wing Defence 4, Goal Defence 5, Goal Keeper 6.
			// Full names instead of SportsPress's bare letters; "GA" is a position here, so assists are AST.
			'netball'      => [
				'groups' => [
					'shooting' => [ __( 'Shooting', 'sports-leagues' ), [ 0, 1 ] ],
					'players'  => [ $players, 'all' ],
				],
				'game'   => [
					'g'      => [ $goals, 'groups' => [ 'shooting' ] ],
					'att'    => [ _x( 'Goal attempts|ATT', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'shooting' ] ],
					'sh-pct' => [ $shot_pct, 'groups' => [ 'shooting' ], 'type' => 'calculated', 'calc' => 'ratio_pr g att' ],
					'ast'    => [ _x( 'Goal assists|AST', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'players' ] ],
					'cpr'    => [ _x( 'Centre pass receives|CPR', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'players' ] ],
					'int'    => [ _x( 'Intercepts|INT', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'players' ] ],
					'defl'   => [ _x( 'Deflections|DEF', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'players' ] ],
					'reb'    => [ _x( 'Rebounds|REB', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'players' ] ],
					'pen'    => [ _x( 'Penalties|PEN', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'players' ] ],
					'to'     => [ _x( 'Turnovers|TO', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'players' ] ],
				],
				'season' => [
					'sh-pct' => [ $shot_pct, 'calc' => 'ratio_pr g att', 'digits' => 1, 'after' => 'att' ],
				],
			],

			// Positions: Goalkeeper 0, Defender 1, Centre 2, Forward 3.
			'floorball'    => [
				'groups' => [
					'players'     => [ $players, 'rest' ],
					'goalkeepers' => [ $goalkeepers, [ 0 ] ],
				],
				'game'   => [
					'g'      => [ $goals ],
					'a'      => [ $assists ],
					'p'      => [ $points, 'type' => 'calculated', 'calc' => 'sum g a' ],
					'sog'    => [ $sog ],
					'pim'    => [ $pim, 'groups' => [ 'players', 'goalkeepers' ] ],
					'sa'     => [ $faced, 'groups' => [ 'goalkeepers' ] ],
					'ga'     => [ $against, 'groups' => [ 'goalkeepers' ] ],
					'sv'     => [ $saves, 'groups' => [ 'goalkeepers' ], 'type' => 'calculated', 'calc' => 'difference sa ga' ],
					'sv-pct' => [ $save_pct, 'groups' => [ 'goalkeepers' ], 'type' => 'calculated', 'calc' => 'ratio_pr sv sa', 'digits' => 1 ],
				],
				'season' => [
					'p'      => [ $points, 'calc' => 'sum g a', 'after' => 'a' ],
					's-pct'  => [ $shot_pct, 'calc' => 'ratio_pr g sog', 'digits' => 1, 'after' => 'sog' ],
					'sv'     => [ $saves, 'calc' => 'difference sa ga', 'after' => 'ga' ],
					'sv-pct' => [ $save_pct, 'calc' => 'ratio_pr sv sa', 'digits' => 1, 'after' => 'sv' ],
					'gaa'    => [ $gaa, 'calc' => 'ratio ga gp', 'digits' => 2, 'after' => 'sv-pct' ],
				],
			],

			// Positions: Attack 0, Midfield 1, Defense 2, Goalie 3, Faceoff Specialist 4, Long-Stick Midfielder 5.
			// SportsPress's shooting "percentage" was a 0-1 ratio: a percentage here.
			'lacrosse'     => [
				'groups' => [
					'players' => [ $players, 'rest' ],
					'goalies' => [ $goalies, [ 3 ] ],
				],
				'game'   => [
					'g'      => [ $goals ],
					'a'      => [ $assists ],
					'p'      => [ $points, 'type' => 'calculated', 'calc' => 'sum g a' ],
					'sh'     => [ $shots ],
					'sog'    => [ $sog ],
					'gb'     => [ _x( 'Ground balls|GB', 'player stat: name|short name', 'sports-leagues' ), 'groups' => [ 'players', 'goalies' ] ],
					'ct'     => [ _x( 'Caused turnovers|CT', 'player stat: name|short name', 'sports-leagues' ) ],
					'fow'    => [ _x( 'Faceoffs won|FOW', 'player stat: name|short name', 'sports-leagues' ) ],
					'pim'    => [ $pim, 'groups' => [ 'players', 'goalies' ] ],
					'sv'     => [ $saves, 'groups' => [ 'goalies' ] ],
					'ga'     => [ $against, 'groups' => [ 'goalies' ] ],
					'sa'     => [ $faced, 'groups' => [ 'goalies' ], 'type' => 'calculated', 'calc' => 'sum sv ga' ],
					'sv-pct' => [ $save_pct, 'groups' => [ 'goalies' ], 'type' => 'calculated', 'calc' => 'ratio_pr sv sa', 'digits' => 1 ],
				],
				'season' => [
					'p'       => [ $points, 'calc' => 'sum g a', 'after' => 'a' ],
					's-pct'   => [ $shot_pct, 'calc' => 'ratio_pr g sh', 'digits' => 1, 'after' => 'sh' ],
					'sog-pct' => [ _x( 'Shots on goal percentage|SOG%', 'player stat: name|short name', 'sports-leagues' ), 'calc' => 'ratio_pr sog sh', 'digits' => 1, 'after' => 'sog' ],
					'sa'      => [ $faced, 'calc' => 'sum sv ga', 'after' => 'ga' ],
					'sv-pct'  => [ $save_pct, 'calc' => 'ratio_pr sv sa', 'digits' => 1, 'after' => 'sa' ],
					'gaa'     => [ $gaa, 'calc' => 'ratio ga gp', 'digits' => 2, 'after' => 'sv-pct' ],
				],
			],
		];
	}

	/**
	 * Game event definitions per sport: slug => [ display name, icon, places, kind ( optional, Sports_Leagues_Event::get_kind_values() ) ]. Places: `c` commentary only,
	 * `p` + the player list icon, `pt` + player list icon with time, `h` + game header, `hp` header + player list,
	 * `ht` header + player list with time.
	 *
	 * @return array
	 */
	private static function get_event_definitions(): array {

		$timeout      = [ _x( 'Timeout', 'game event', 'sports-leagues' ), 'timeout', 'c' ];
		$substitution = [ _x( 'Substitution', 'game event', 'sports-leagues' ), 'substitution', 'c', 'substitution' ];
		$yellow       = [ _x( 'Yellow card', 'game event', 'sports-leagues' ), 'yellow-card', 'pt' ];
		$red          = [ _x( 'Red card', 'game event', 'sports-leagues' ), 'red-card', 'ht' ];

		return [
			'basketball' => [
				'free_throw'     => [ _x( 'Free throw', 'game event', 'sports-leagues' ), 'bb-1', 'c' ],
				'two_pointer'    => [ _x( '2-point basket', 'game event', 'sports-leagues' ), 'bb-2', 'c' ],
				'three_pointer'  => [ _x( '3-point basket', 'game event', 'sports-leagues' ), 'bb-3', 'c' ],
				'foul'           => [ _x( 'Personal foul', 'game event', 'sports-leagues' ), 'foul', 'c' ],
				'technical_foul' => [ _x( 'Technical foul', 'game event', 'sports-leagues' ), 'bb-tech', 'p' ],
				'timeout'        => $timeout,
				'substitution'   => $substitution,
			],
			'football'   => [
				'touchdown'    => [ _x( 'Touchdown', 'game event', 'sports-leagues' ), 'am-6', 'hp' ],
				'extra_point'  => [ _x( 'Extra point', 'game event', 'sports-leagues' ), 'am-1', 'c' ],
				'two_point'    => [ _x( 'Two-point conversion', 'game event', 'sports-leagues' ), 'am-2', 'c' ],
				'field_goal'   => [ _x( 'Field goal', 'game event', 'sports-leagues' ), 'am-3', 'hp' ],
				'safety'       => [ _x( 'Safety', 'game event', 'sports-leagues' ), 'am-sf', 'h' ],
				'interception' => [ _x( 'Interception', 'game event', 'sports-leagues' ), 'am-int', 'p' ],
				'fumble'       => [ _x( 'Fumble', 'game event', 'sports-leagues' ), 'am-fumble', 'c' ],
			],
			'ice_hockey' => [
				'goal'    => [ _x( 'Goal', 'game event', 'sports-leagues' ), 'ih-goal', 'ht' ],
				'assist'  => [ _x( 'Assist', 'game event', 'sports-leagues' ), 'assist', 'p' ],
				'penalty' => [ _x( 'Penalty', 'game event', 'sports-leagues' ), 'suspension', 'pt' ],
				'timeout' => $timeout,
			],
			// 50+ goals a game: commentary only.
			'handball'   => [
				'goal'        => [ _x( 'Goal', 'game event', 'sports-leagues' ), 'hb-ball', 'c' ],
				'seven_metre' => [ _x( '7-metre goal', 'game event', 'sports-leagues' ), 'hb-7m', 'c' ],
				'yellow_card' => $yellow,
				'suspension'  => [ _x( '2-minute suspension', 'game event', 'sports-leagues' ), 'suspension', 'pt' ],
				'red_card'    => $red,
				'timeout'     => $timeout,
			],
			'rugby'      => [
				'try'          => [ _x( 'Try', 'game event', 'sports-leagues' ), 'rb-try', 'hp' ],
				'conversion'   => [ _x( 'Conversion', 'game event', 'sports-leagues' ), 'rb-kick', 'p' ],
				'penalty_goal' => [ _x( 'Penalty goal', 'game event', 'sports-leagues' ), 'rb-kick', 'hp' ],
				'drop_goal'    => [ _x( 'Drop goal', 'game event', 'sports-leagues' ), 'rb-kick', 'hp' ],
				'yellow_card'  => $yellow,
				'red_card'     => $red,
				'substitution' => $substitution,
			],
			'cricket'    => [
				'wicket'  => [ _x( 'Wicket', 'game event', 'sports-leagues' ), 'ck-wicket', 'p' ],
				'four'    => [ _x( 'Four', 'game event', 'sports-leagues' ), 'ck-4', 'c' ],
				'six'     => [ _x( 'Six', 'game event', 'sports-leagues' ), 'ck-6', 'c' ],
				'fifty'   => [ _x( 'Fifty', 'game event', 'sports-leagues' ), 'ck-bat', 'p' ],
				'hundred' => [ _x( 'Hundred', 'game event', 'sports-leagues' ), 'ck-bat', 'p' ],
			],
			'volleyball' => [
				'ace'          => [ _x( 'Service ace', 'game event', 'sports-leagues' ), 'vb-ace', 'c' ],
				'kill'         => [ _x( 'Attack point', 'game event', 'sports-leagues' ), 'vb-spike', 'c' ],
				'block'        => [ _x( 'Block point', 'game event', 'sports-leagues' ), 'hand', 'c' ],
				'timeout'      => $timeout,
				'substitution' => $substitution,
			],
		];
	}
}
