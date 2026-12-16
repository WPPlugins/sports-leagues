<?php
/**
 * Sports Leagues Player Stats.
 *
 * @since   0.5.18
 * @package Sports_Leagues
 */

class Sports_Leagues_Player_Stats {

	/**
	 * Parent plugin class.
	 *
	 * @var    Sports_Leagues
	 * @since  0.5.18
	 */
	protected $plugin = null;

	/**
	 * Constructor.
	 *
	 * @param  Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;
		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since  0.5.18
	 */
	public function hooks() {
		add_action( 'sports-leagues/game/after_save', [ $this, 'save_player_stats_data' ], 10, 3 );
		add_filter( 'sports-leagues/game/edit_form_data', [ $this, 'modify_edit_vue_data' ], 10, 2 );
		add_filter( 'sports-leagues/game/editor_payload', [ $this, 'add_editor_payload' ], 10, 2 );
	}

	/**
	 * Save Player Stats Game data ( `sports-leagues/game/after_save` and the roles editor ).
	 *
	 * Neither `_sl_player_stats_home` nor `_sl_player_stats_away` sent = nothing touched. One side sent =
	 * that side replaced, the other kept as stored. Writes through replace_game_stats().
	 *
	 * @param WP_Post $post
	 * @param array   $data - Game Data
	 * @param array   $post_data - Already unslashed
	 *
	 * @since 0.5.18
	 */
	public function save_player_stats_data( WP_Post $post, array $data, array $post_data ) {

		if ( ! isset( $post_data['_sl_player_stats_home'] ) && ! isset( $post_data['_sl_player_stats_away'] ) ) {
			return;
		}

		$rows = [];

		foreach ( [ 'home', 'away' ] as $side ) {

			$team_id = absint( $data[ 'team_' . $side ] ?? 0 );

			if ( ! $team_id ) {
				continue;
			}

			// Side not sent: keep what is stored
			if ( ! isset( $post_data[ '_sl_player_stats_' . $side ] ) ) {
				foreach ( (array) $this->get_game_stats( $post->ID, $team_id ) as $player_id => $player_stats ) {
					$rows[] = [
						'team_id'   => $team_id,
						'player_id' => $player_id,
						'stats'     => $player_stats,
					];
				}

				continue;
			}

			// Flat format: keys like "{player_id}-{stat_id}"
			$player_stats = json_decode( (string) $post_data[ '_sl_player_stats_' . $side ], true );
			$side_rows    = [];

			foreach ( is_array( $player_stats ) ? $player_stats : [] as $key => $stat_value ) {
				$parts = explode( '-', (string) $key, 2 );

				if ( 2 !== count( $parts ) || ! is_numeric( $parts[1] ) || is_array( $stat_value ) ) {
					continue;
				}

				// A broken key is skipped here, not refused by the writer ( it would drop the whole save )
				if ( ! absint( $parts[0] ) && ! str_starts_with( $parts[0], 'temp__' ) ) {
					continue;
				}

				$side_rows[ $parts[0] ]['team_id']   = $team_id;
				$side_rows[ $parts[0] ]['player_id'] = $parts[0];

				$side_rows[ $parts[0] ]['stats'][ $parts[1] ] = $stat_value;
			}

			$rows = array_merge( $rows, array_values( $side_rows ) );
		}

		$this->replace_game_stats( $post->ID, $rows, [ 'cache' => false ] );
	}

	/**
	 * Replace all player stats of a game: the editor save and the importer.
	 *
	 * Every row is checked before anything is written ( one bad row = WP_Error, nothing written ). Then the
	 * rows are upserted and only after that the game's rows not in the new set are removed - the table has
	 * no ENGINE clause, so a transaction can't be relied on; this order never shows an empty game, and a
	 * failed write keeps the old rows. A stat not passed is stored empty, played ( stat 0 ) as 0.
	 * Temporary players ( 'temp__x' ) go to the `_sl_temp_player_stats` meta ( JSON, deleted when empty ).
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $rows    List of [ 'team_id' => int, 'player_id' => int|'temp__x', 'stats' => [ statId => value ] ].
	 * @param array $opts    cache ( default true ) - flush the `sl_game` cache group; false when the caller's save does it.
	 *
	 * @return true|WP_Error
	 * @since 0.15.0
	 */
	public function replace_game_stats( int $game_id, array $rows, array $opts = [] ) {
		global $wpdb;

		$team_ids = $this->get_game_team_ids( $game_id );

		if ( is_wp_error( $team_ids ) ) {
			return $team_ids;
		}

		$columns    = $this->get_writable_stat_columns();
		$table_rows = [];
		$temp_stats = [];

		foreach ( $rows as $row ) {
			$team_id   = absint( $row['team_id'] ?? 0 );
			$player_id = $row['player_id'] ?? '';

			if ( ! in_array( $team_id, $team_ids, true ) ) {
				return new WP_Error( 'sl_stats_invalid_team', 'Team is not in the game' );
			}

			$is_temp = is_string( $player_id ) && str_starts_with( $player_id, 'temp__' );

			if ( ! $is_temp && ( ! is_numeric( $player_id ) || absint( $player_id ) < 1 ) ) {
				return new WP_Error( 'sl_stats_invalid_player', 'Invalid player' );
			}

			$values = $this->sanitize_stat_values( is_array( $row['stats'] ?? null ) ? $row['stats'] : [], $columns );

			if ( $is_temp ) {
				foreach ( $values as $stat_id => $value ) {
					$temp_stats[] = [
						'player_id' => sanitize_key( $player_id ),
						'stats_id'  => $stat_id,
						'team_id'   => $team_id,
						'value'     => $value,
					];
				}

				continue;
			}

			$player_id = absint( $player_id );
			$table_row = [
				'game_id'   => $game_id,
				'team_id'   => $team_id,
				'player_id' => $player_id,
				'c_id__0'   => absint( $values[0] ?? 0 ),
			];

			foreach ( array_keys( $columns ) as $stat_id ) {
				$table_row[ 'c_id__' . $stat_id ] = $values[ $stat_id ] ?? '';
			}

			$table_rows[ $team_id . '-' . $player_id ] = $table_row;
		}

		if ( $table_rows && false === $this->upsert_stat_rows( array_values( $table_rows ), array_keys( reset( $table_rows ) ) ) ) {
			return new WP_Error( 'sl_stats_write_failed', 'Player stats were not saved' );
		}

		// Remove the rows not in the new set
		if ( $table_rows ) {
			$keep = implode(
				',',
				array_map(
					function ( $table_row ) {
						return '(' . absint( $table_row['team_id'] ) . ',' . absint( $table_row['player_id'] ) . ')';
					},
					$table_rows
				)
			);

			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- $keep is built from absint() values
			$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->sl_player_statistics} WHERE game_id = %d AND (team_id, player_id) NOT IN ({$keep})", $game_id ) );
		} else {
			$wpdb->delete( $wpdb->sl_player_statistics, [ 'game_id' => $game_id ] );
		}

		if ( $temp_stats ) {
			update_post_meta( $game_id, '_sl_temp_player_stats', wp_slash( wp_json_encode( $temp_stats ) ) );
		} else {
			delete_post_meta( $game_id, '_sl_temp_player_stats' );
		}

		if ( false !== ( $opts['cache'] ?? true ) ) {
			$this->plugin->cache->on_data_write( 'sl_game' );
		}

		return true;
	}

	/**
	 * Merge stat values into one player's game row: the passed columns are written, every other column
	 * keeps its value. A missing row is inserted ( columns not passed get the table defaults: played 1, stats empty ).
	 *
	 * @param int   $game_id   Game post ID.
	 * @param int   $team_id   Team ID ( home or away of the game ).
	 * @param int   $player_id Player ID.
	 * @param array $values    [ statId => value ]; 0 = played.
	 * @param array $opts      cache ( default true ) - flush the `sl_game` cache group.
	 *
	 * @return true|WP_Error
	 * @since 0.15.0
	 */
	public function merge_player_stats( int $game_id, int $team_id, int $player_id, array $values, array $opts = [] ) {

		$team_ids = $this->get_game_team_ids( $game_id );

		if ( is_wp_error( $team_ids ) ) {
			return $team_ids;
		}

		if ( ! in_array( $team_id, $team_ids, true ) ) {
			return new WP_Error( 'sl_stats_invalid_team', 'Team is not in the game' );
		}

		if ( $player_id < 1 ) {
			return new WP_Error( 'sl_stats_invalid_player', 'Invalid player' );
		}

		$values = $this->sanitize_stat_values( $values, $this->get_writable_stat_columns() );

		if ( empty( $values ) ) {
			return true;
		}

		$row = [
			'game_id'   => $game_id,
			'team_id'   => $team_id,
			'player_id' => $player_id,
		];

		foreach ( $values as $stat_id => $value ) {
			$row[ 'c_id__' . $stat_id ] = 0 === $stat_id ? absint( $value ) : $value;
		}

		$update_columns = array_diff( array_keys( $row ), [ 'game_id', 'team_id', 'player_id' ] );

		if ( false === $this->upsert_stat_rows( [ $row ], $update_columns ) ) {
			return new WP_Error( 'sl_stats_write_failed', 'Player stats were not saved' );
		}

		if ( false !== ( $opts['cache'] ?? true ) ) {
			$this->plugin->cache->on_data_write( 'sl_game' );
		}

		return true;
	}

	/**
	 * Home and away team IDs of a game.
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return int[]|WP_Error
	 * @since 0.15.0
	 */
	private function get_game_team_ids( int $game_id ) {

		if ( 'sl_game' !== get_post_type( $game_id ) ) {
			return new WP_Error( 'sl_stats_invalid_game', 'Not a game' );
		}

		$team_ids = array_filter(
			[
				absint( get_post_meta( $game_id, '_sl_team_home', true ) ),
				absint( get_post_meta( $game_id, '_sl_team_away', true ) ),
			]
		);

		if ( empty( $team_ids ) ) {
			return new WP_Error( 'sl_stats_invalid_game', 'The game has no teams' );
		}

		return array_values( $team_ids );
	}

	/**
	 * Game stats a write can store: simple / time columns of the config that exist in the table.
	 * The table column list is cached per request ( Sports_Leagues_DB ) - create_stat_column_in_players_table()
	 * flushes it, so a column created earlier in the request is writable.
	 *
	 * @return array [ statId => type ]
	 * @since 0.15.0
	 */
	private function get_writable_stat_columns(): array {
		global $wpdb;

		$table_columns = $this->plugin->game->get_columns( $wpdb->sl_player_statistics );
		$config        = json_decode( (string) get_option( 'sl_columns_game' ), true );
		$columns       = [];

		foreach ( is_array( $config ) ? $config : [] as $column ) {
			$stat_id = absint( $column['id'] ?? 0 );
			$type    = $column['type'] ?? '';

			if ( $stat_id && in_array( $type, [ 'simple', 'time' ], true ) && in_array( 'c_id__' . $stat_id, $table_columns, true ) ) {
				$columns[ $stat_id ] = $type;
			}
		}

		return $columns;
	}

	/**
	 * Keep the stat values a write can store: known stat IDs ( and 0 = played ), scalar, not empty,
	 * time values in the m:ss shape, text sanitized and cut to the column size.
	 *
	 * @param array $values  [ statId => value ].
	 * @param array $columns get_writable_stat_columns().
	 *
	 * @return array [ statId ( int ) => value ]
	 * @since 0.15.0
	 */
	private function sanitize_stat_values( array $values, array $columns ): array {
		$clean = [];

		foreach ( $values as $stat_id => $value ) {
			if ( ! is_numeric( $stat_id ) || ! is_scalar( $value ) ) {
				continue;
			}

			$stat_id = absint( $stat_id );
			$value   = sanitize_text_field( (string) $value );

			if ( '' === $value || ( $stat_id && ! isset( $columns[ $stat_id ] ) ) ) {
				continue;
			}

			if ( 0 === $stat_id ) {
				$clean[0] = absint( $value );
				continue;
			}

			if ( 'time' === $columns[ $stat_id ] && ( mb_strlen( $value ) < 4 || ':' !== mb_substr( $value, -3, 1 ) ) ) {
				continue;
			}

			$clean[ $stat_id ] = mb_substr( $value, 0, 100 );
		}

		return $clean;
	}

	/**
	 * One multi-row INSERT ... ON DUPLICATE KEY UPDATE into sl_player_statistics.
	 * Every row has the same columns; column names come from get_writable_stat_columns() only.
	 *
	 * @param array    $rows           Rows ( column => value ), same keys in each.
	 * @param string[] $update_columns Columns a duplicate key overwrites.
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	private function upsert_stat_rows( array $rows, array $update_columns ): bool {
		global $wpdb;

		$columns      = array_keys( $rows[0] );
		$placeholders = [];
		$values       = [];

		foreach ( $rows as $row ) {
			$row_placeholders = [];

			foreach ( $columns as $column ) {
				$row_placeholders[] = is_int( $row[ $column ] ) ? '%d' : '%s';
				$values[]           = $row[ $column ];
			}

			$placeholders[] = '(' . implode( ',', $row_placeholders ) . ')';
		}

		$update = implode(
			',',
			array_map(
				function ( $column ) {
					return "`{$column}` = VALUES(`{$column}`)";
				},
				array_diff( $update_columns, [ 'game_id', 'team_id', 'player_id' ] )
			)
		);

		$sql = "INSERT INTO {$wpdb->sl_player_statistics} (`" . implode( '`,`', $columns ) . '`) VALUES ' . implode( ',', $placeholders ) . " ON DUPLICATE KEY UPDATE {$update}";

		// phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared -- column names are whitelisted, values go through prepare()
		return false !== $wpdb->query( $wpdb->prepare( $sql, $values ) );
	}

	/**
	 * Modify Game edit JS data for player statistics.
	 * Enhances the game edit data with player statistics information for the Vue.js frontend.
	 *
	 * @param array   $data    Game data to be modified
	 * @param integer $post_id Game post ID
	 *
	 * @return array Modified game data with the following additions:
	 *               - statsPlayersColumns: Player statistics column configuration
	 *               - statGroups: Statistics grouping configuration
	 *               - statsPlayersHomeData: Home team player stats data (JSON encoded)
	 *               - statsPlayersAwayData: Away team player stats data (JSON encoded)
	 *
	 * The method:
	 * 1. Validates team data exists
	 * 2. Adds player statistics column configuration
	 * 3. Adds statistics grouping configuration
	 * 4. Gets and formats home team player statistics
	 * 5. Gets and formats away team player statistics
	 * 6. JSON encodes the home/away player statistics data
	 * @since 0.5.18
	 */
	public function modify_edit_vue_data( array $data, int $post_id ): array {

		// Validate team data exists
		$home_team_id = $data['team_home']->id ?? 0;
		$away_team_id = $data['team_away']->id ?? 0;

		if ( ! $home_team_id || ! $away_team_id ) {
			error_log( 'modify_edit_vue_data: Missing team data for game ' . $post_id );
			return $data;
		}

		// Get stats configuration (with validation)
		$stats_columns = get_option( 'sl_columns_game' );
		$stat_groups   = get_option( 'sl_stat_groups' );

		$data['statsPlayersColumns'] = $stats_columns ?: '';
		$data['statGroups']          = $stat_groups ?: '';

		// Process home and away team stats using helper method
		$data['statsPlayersHomeData'] = $this->format_team_stats_for_vue(
			$this->get_game_stats( $post_id, $home_team_id )
		);

		$data['statsPlayersAwayData'] = $this->format_team_stats_for_vue(
			$this->get_game_stats( $post_id, $away_team_id )
		);

		return $data;
	}

	/**
	 * Player stats for the game editor payload (`sports-leagues/game/editor_payload`, 0.15.0 5b.5).
	 *
	 * @param array   $payload Editor data.
	 * @param WP_Post $post    Game post.
	 *
	 * @return array Payload with `playerStats`: columns + groups (Sport Setup › Stats), home / away
	 *               values as { "playerId-statId": value } (players and temp players).
	 * @since 0.15.0
	 */
	public function add_editor_payload( array $payload, WP_Post $post ): array {

		$columns = json_decode( (string) get_option( 'sl_columns_game' ), true );
		$groups  = json_decode( (string) get_option( 'sl_stat_groups' ), true );
		$values  = [];

		foreach ( [ 'home', 'away' ] as $side ) {
			$team_id = absint( $payload['teams'][ $side ]['id'] ?? 0 );

			$values[ $side ] = (object) ( $team_id ? json_decode( $this->format_team_stats_for_vue( $this->get_game_stats( $post->ID, $team_id ) ), true ) : [] );
		}

		$payload['playerStats'] = [
			'columns' => is_array( $columns ) ? $columns : [],
			'groups'  => is_array( $groups ) ? $groups : [],
			'home'    => $values['home'],
			'away'    => $values['away'],
		];

		return $payload;
	}

	/**
	 * Format team player stats for Vue.js consumption.
	 *
	 * Converts nested player/stat data into a flat key-value structure
	 * suitable for JSON encoding and Vue.js data binding.
	 *
	 * @param object $game_stats Player stats from get_game_stats()
	 *
	 * @return string JSON-encoded stats data
	 * @since 0.14.0
	 */
	private function format_team_stats_for_vue( $game_stats ): string {
		$formatted_stats = [];

		foreach ( $game_stats as $player_id => $player_data ) {
			foreach ( $player_data as $stat_id => $stat_value ) {
				// For stat_id 0 (games played), ensure it's an integer
				// For all other stats, preserve the raw value
				$value = ( 0 === absint( $stat_id ) ) ? absint( $stat_value ) : $stat_value;

				$formatted_stats["{$player_id}-{$stat_id}"] = $value;
			}
		}

		return wp_json_encode( $formatted_stats );
	}

	/**
	 * Get game stats for team.
	 *
	 * @param int $post_id
	 * @param int $team_id
	 *
	 * @return object
	 * @since 0.5.18
	 */
	public function get_game_stats( $post_id, $team_id ) {

		global $wpdb;

		$output = [];

		$saved_items = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT * FROM {$wpdb->prefix}sl_player_statistics WHERE game_id = %d AND team_id = %d",
				$post_id,
				$team_id
			)
		);

		foreach ( $saved_items as $player_data ) {
			foreach ( $player_data as $col => $val ) {
				if ( in_array( $col, [ 'game_id', 'player_id', 'team_id' ], true ) || '' === $val ) {
					continue;
				}

				$stat_id = absint( str_replace( 'c_id__', '', $col ) );

				if ( $stat_id || 'c_id__0' === $col ) {
					$output[ $player_data->player_id ][ $stat_id ] = $val;
				}
			}
		}

		// JSON since 0.15.0; anything else ( an old array, converted by the 0.15 upgrade ) reads as empty
		$temp_stats = get_post_meta( $post_id, '_sl_temp_player_stats', true );
		$temp_stats = is_string( $temp_stats ) ? json_decode( $temp_stats, true ) : [];
		$temp_items = [];

		if ( ! empty( $temp_stats ) && is_array( $temp_stats ) ) {
			foreach ( $temp_stats as $stat_row ) {

				if ( absint( $stat_row['team_id'] ) === absint( $team_id ) ) {
					$temp_items[] = (object) [
						'player_id' => $stat_row['player_id'],
						'value'     => $stat_row['value'],
						'stats_id'  => $stat_row['stats_id'],
					];
				}
			}
		}

		foreach ( $temp_items as $item ) {
			$output[ $item->player_id ][ $item->stats_id ] = $item->value;
		}

		return (object) $output;
	}

	/**
	 * Get game players grouped by Stat Group
	 *
	 * @param $home_team
	 * @param $season_id
	 * @param $stat_groups
	 * @param $stats_players_data
	 * @param $game_players
	 * @param $temp_players
	 *
	 * @return array
	 */
	public function get_game_stats_grouped( $home_team, $season_id, $stat_groups, $stats_players_data, $game_players, $temp_players ) {

		static $positions_map = null;

		if ( null === $positions_map ) {
			$positions_map = sports_leagues()->player->get_positions_map();
		}

		$roster_players_ids = sports_leagues()->player_stats->get_team_season_players_grouped(
			[
				'team_id'   => $home_team,
				'season_id' => $season_id,
			]
		);

		$grouped_stats              = [];
		$position_to_group_map      = [];
		$player_to_roster_group_map = [];

		foreach ( $stat_groups as $group_index => $group ) {
			$grouped_stats[ $group->id ] = [
				'ids'   => [],
				'index' => $group_index,
				'name'  => $group->name,
				'id'    => $group->id,
				'type'  => $group->type,
			];

			if ( ! empty( $group->roles ) && is_array( $group->roles ) ) {
				foreach ( $group->roles as $role ) {
					$position_to_group_map[ $role ] = $group->id;
				}
			}
		}

		if ( ! empty( $roster_players_ids ) && is_array( $roster_players_ids ) ) {
			foreach ( $roster_players_ids as $roster_group => $player_ids ) {
				if ( ! empty( $player_ids ) && is_array( $player_ids ) ) {
					foreach ( $player_ids as $player_id ) {
						$player_to_roster_group_map[ $player_id ] = $roster_group;
					}
				}
			}
		}

		$game_players = $game_players ? explode( ',', $game_players ) : [];

		if ( ! empty( $game_players ) && is_array( $game_players ) ) {
			foreach ( $game_players as $game_player_id ) {
				if ( '_' === mb_substr( $game_player_id, 0, 1 ) || ( empty( $stats_players_data->{$game_player_id} ) && mb_strpos( $game_player_id, 'temp__' ) === false ) ) {
					continue;
				}

				if ( mb_strpos( $game_player_id, 'temp__' ) !== false ) {
					if ( empty( $temp_players[ $game_player_id ] ) ) {
						continue;
					}

					$player_position = empty( $temp_players[ $game_player_id ]->position ) ? '--no--' : $temp_players[ $game_player_id ]->position;
				} else {
					$player_position = empty( $positions_map[ $game_player_id ] ) ? '--no--' : $positions_map[ $game_player_id ];
				}

				if ( ! empty( $position_to_group_map[ $player_position ] ) ) {
					$grouped_stats[ $position_to_group_map[ $player_position ] ]['ids'][] = $game_player_id;
					continue;
				}

				if ( ! empty( $player_to_roster_group_map[ $game_player_id ] )
				     && isset( $grouped_stats[ $player_to_roster_group_map[ $game_player_id ] ]['type'] )
				     && 'roster' === $grouped_stats[ $player_to_roster_group_map[ $game_player_id ] ]['type'] ) {
					$grouped_stats[ $player_to_roster_group_map[ $game_player_id ] ]['ids'][] = $game_player_id;
				}
			}
		}

		return wp_list_sort( array_values( $grouped_stats ), 'index' );
	}

	/**
	 * Get game players grouped by Stat Group
	 *
	 * @param $team_id
	 * @param $season_id
	 * @param $player_stats
	 * @param $stat_groups
	 *
	 * @return array
	 */
	public function get_team_season_player_stats_grouped_position( $team_id, $season_id, $player_stats, $stat_groups ) {

		/*
		|--------------------------------------------------------------------
		| Prepare group map
		|--------------------------------------------------------------------
		*/
		$stat_group_map = [
			'roster' => [],
			'custom' => [],
		];

		foreach ( $stat_groups as $stat_group_index => $stat_group ) {

			$stat_group->platers = [];

			if ( ! empty( $stat_group->roles ) && is_array( $stat_group->roles ) ) {
				foreach ( $stat_group->roles as $role ) {
					if ( 'roster' === $stat_group->type ) {
						$stat_group_map['roster'][ $role ] = $stat_group_index;
					}
				}
			}
		}

		/*
		|--------------------------------------------------------------------
		| Ger player position from the roster
		|--------------------------------------------------------------------
		*/
		$player_position_map = sports_leagues()->player->get_positions_map();
		$roster_position_map = [];

		$roster_data = json_decode( get_post_meta( $team_id, '_sl_roster', true ) );

		if ( ! empty( $roster_data->{'s:' . $season_id} ) ) {
			foreach ( $roster_data->{'s:' . $season_id} as $roster_item ) {
				if ( 'player' === $roster_item->type && absint( $roster_item->id ) ) {
					$roster_position_map[ $roster_item->id ] = $roster_item->role;
				}
			}
		}

		/*
		|--------------------------------------------------------------------
		| Ger player position from the roster
		|--------------------------------------------------------------------
		*/
		foreach ( $player_stats as $player_id => $player_stat ) {
			$player_stat_group_index = null;

			// Get roster position
			$player_position = '';

			if ( ! empty( $roster_position_map[ $player_id ] ) ) {
				$player_position = $roster_position_map[ $player_id ];
			} elseif ( ! empty( $player_position_map[ $player_id ] ) ) {
				$player_position = $player_position_map[ $player_id ];
			}

			if ( empty( $player_position ) ) {
				continue;
			}

			// Get group index
			if ( isset( $stat_group_map['roster'][ $player_position ] ) ) {
				$player_stat_group_index = $stat_group_map['roster'][ $player_position ];
			} elseif ( isset( $stat_group_map['custom'][ $player_position ] ) ) {
				$player_stat_group_index = $stat_group_map['custom'][ $player_position ];
			}

			if ( null === $player_stat_group_index ) {
				continue;
			}

			$stat_groups[ $player_stat_group_index ]->players[] = [
				'player_id' => $player_id,
				'stats'     => $player_stat,
			];
		}

		return $stat_groups;
	}

	/**
	 * Get game players grouped by Stat Group
	 *
	 * @param $player_stats
	 * @param $stat_groups
	 *
	 * @return array
	 */
	public function get_team_season_player_stats_grouped( $player_stats, $stat_groups, $stats_columns_season ) {
		foreach ( $stat_groups as $stat_group ) {
			$stat_group->players = [];

			$stat_ids = [];

			foreach ( $stats_columns_season as $column ) {
				if ( ( ! empty( $column->groups ) && ! in_array( $stat_group->id, $column->groups, true ) ) || 'hidden' === $column->visibility || 'played' === $column->type || empty( $column->game_field_id ) ) {
					continue;
				}

				$stat_ids[] = absint( $column->game_field_id );

				foreach ( $player_stats as $player_id => $player_stat ) {
					if ( ! empty( array_intersect( array_keys( $player_stat ), $stat_ids ) ) ) {
						$stat_group->players[ $player_id ] = [
							'player_id' => $player_id,
							'stats'     => $player_stat,
						];
					}
				}
			}
		}

		return $stat_groups;
	}

	/**
	 * Get all player stats for selected season.
	 * Used at the Player page.
	 *
	 * @param array $player_stats = [
	 *     $team_id => [
	 *          $game_id => [
	 *              [stats] => [
	 *                  0 => 12,
	 *                  1 => 14,
	 *              ],
	 *              [game] => (object) [
	 *                  'value => 0,
	 *                  'team_id => 14,
	 *                  'stats_id => 18,
	 *                  'game_id => 151,
	 *                  'tournament_id => 68,
	 *                  'stage_id => 69,
	 *                  'home_team => 16,
	 *                  'away_team => 18,
	 *                  'kickoff => '2022-08-28 22:30:00',
	 *                  'home_scores => 9,
	 *                  'away_scores => 11,
	 *                  'home_outcome => 'ft_loss',
	 *                  'away_outcome => 'ft_win,
	 *              ]
	 *          ]
	 *      ]
	 * ]
	 * @param $data
	 *
	 * @return array
	 * @since 0.12.6
	 */
	public function get_player_stats_grouped( $player_stats, $data ) {

		$output = [];
		$data   = (object) $data;

		$player_position = get_post_meta( $data->player_id, '_sl_position', true );
		$stat_groups     = get_option( 'sl_stat_groups' ) ? json_decode( get_option( 'sl_stat_groups' ) ) : '';
		$stats_columns   = json_decode( get_option( 'sl_columns_game' ) );

		foreach ( $player_stats as $team_id => $team_data ) {
			$player_stat_groups = sports_leagues()->player_stats->get_player_stat_groups( $player_position, $stat_groups );
			$roster_position    = sports_leagues()->player_stats->get_player_season_roster_position( $team_id, $data->season_id, $data->player_id );

			if ( $roster_position !== $player_position ) {
				$maybe_player_stat_groups = sports_leagues()->player_stats->get_player_stat_groups( $roster_position, $stat_groups );

				if ( $maybe_player_stat_groups ) {
					$player_stat_groups = array_merge( $player_stat_groups, $maybe_player_stat_groups );
				}
			}

			if ( empty( $player_stat_groups ) ) {
				continue;
			}

			$player_stat_groups = array_unique( $player_stat_groups );

			$team_output = [];

			foreach ( $player_stat_groups as $player_stat_group ) {
				$stat_group_output = [];

				foreach ( $team_data as $game_id => $game_data ) {

					$game_output = [];

					foreach ( $stats_columns as $column ) {
						if ( 'hidden' === $column->visibility || ! in_array( $player_stat_group, $column->groups, true ) ) {
							continue;
						}

						if ( in_array( $column->type, [ 'simple', 'time' ], true ) ) {
							if ( ! isset( $game_data['stats'][ $column->id ] ) ) {
								continue;
							}
						} elseif ( in_array( $column->type, [ 'calculated', 'composed' ], true ) ) {
							if ( ! isset( $game_data['stats'][ $column->field_1 ] ) ) {
								continue;
							}
						}

						$game_output[] = $game_data;
					}

					if ( ! empty( $game_output ) ) {
						$stat_group_output[ $game_id ] = $game_data;
					}
				} // END OF $team_data

				if ( ! empty( $stat_group_output ) ) {
					$team_output[ $player_stat_group ] = $stat_group_output;
				}
			} // END OF $player_stat_groups

			if ( ! empty( $team_output ) ) {
				$output[ $team_id ] = $team_output;
			}
		} // END OF $player_stats

		return $output;
	}

	/**
	 * Get all player stats for selected season.
	 * Used at the Player page.
	 *
	 * @param int $player_id
	 * @param int $season_id
	 *
	 * @return array
	 * @since 0.6.0
	 */
	public function get_player_stats( $player_id, $season_id ) {

		/*
		|--------------------------------------------------------------------
		| Try to get from cache
		|--------------------------------------------------------------------
		*/
		$cache_key = 'SL-get_player_stats__' . md5( maybe_serialize( $player_id . '-' . $season_id ) );

		if ( sports_leagues()->cache->get( $cache_key, 'sl_game' ) ) {
			return sports_leagues()->cache->get( $cache_key, 'sl_game' );
		}

		/*
		|--------------------------------------------------------------------
		| Get from DB
		|--------------------------------------------------------------------
		*/
		global $wpdb;

		$output = [];

		$items = $wpdb->get_results(
			$wpdb->prepare(
				"
					SELECT a.*, b.tournament_id, b.stage_id, b.home_team, b.away_team, b.kickoff, b.home_scores, b.away_scores, b.home_outcome, b.away_outcome
					FROM {$wpdb->prefix}sl_player_statistics a
					LEFT JOIN {$wpdb->prefix}sl_games b ON a.game_id = b.game_id
					WHERE a.player_id = %d AND b.season_id = %d
					ORDER BY b.kickoff
					",
				$player_id,
				$season_id
			)
		);

		foreach ( $items as $item ) {

			foreach ( $item as $col => $val ) {
				if ( str_contains( $col, 'c_id__' ) && '' !== $val ) {
					$stat_id = str_replace( 'c_id__', '', $col );

					$output[ $item->team_id ][ $item->game_id ]['stats'][ $stat_id ] = $val;
				}
			}

			// Game data
			$output[ $item->team_id ][ $item->game_id ]['data'] = $item;
		}

		/*
		|--------------------------------------------------------------------
		| Save transient
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $output ) ) {
			sports_leagues()->cache->set( $cache_key, $output, 'sl_game' );
		}

		return $output;
	}

	/**
	 * Get aggregate players statistics.
	 * Used in widgets and shortcodes.
	 *
	 * @param array|object $options
	 *
	 * @return array
	 * @since 0.7.0
	 */
	public function get_players_aggregate_stats( $options ) {

		$options = (object) wp_parse_args(
			$options,
			[
				'stats_id'        => '',
				'game_id'         => '',
				'team_id'         => '',
				'tournament_id'   => '',
				'stage_id'        => '',
				'league_id'       => '',
				'season_id'       => '',
				'group_id'        => '',
				'round_id'        => '',
				'venue_id'        => '',
				'game_day'        => '',
				'order'           => '',
				'position'        => '',
				'link_to_profile' => 0,
				'limit'           => 0,
				'soft_limit'      => 0,
				'soft_limit_qty'  => '',
				'offset'          => '',
				'hide_zero'       => 1,
			]
		);

		/*
		|--------------------------------------------------------------------
		| Build DataBase Query
		|--------------------------------------------------------------------
		*/
		global $wpdb;

		$stats_id    = absint( $options->stats_id );
		$stats_table = $wpdb->prefix . 'sl_player_statistics';
		$games_table = $wpdb->prefix . 'sl_games';
		$ordering    = 'ASC' === mb_strtoupper( $options->order ) ? '' : 'DESC';

		$stats_column = sports_leagues()->player_stats->get_stats_player_game_column_by_id( $stats_id );

		// An unknown stat comes back as an empty object, which empty() never sees: its c_id__N column doesn't exist (SL-BUG-104)
		if ( $stats_id && empty( (array) $stats_column ) ) {
			return [];
		}

		$stat_query = '';

		$maybe_join_positions = '';
		if ( trim( $options->position ) ) {
			$maybe_join_positions = "LEFT JOIN $wpdb->postmeta pm1 ON ( pm1.post_id = st1.player_id AND pm1.meta_key = '_sl_position' )";
		}

		if ( 'calculated' === $stats_column->type ) {

			if ( ! absint( $stats_column->field_1 ) || ! absint( $stats_column->field_2 ) ) {
				return [];
			}

			$stats_column_1 = sports_leagues()->player_stats->get_stats_player_game_column_by_id( $stats_column->field_1 );
			$stats_column_2 = sports_leagues()->player_stats->get_stats_player_game_column_by_id( $stats_column->field_2 );

			if ( ! in_array( $stats_column_1->type, [ 'simple' ], true ) || ! in_array( $stats_column_2->type, [ 'simple' ], true ) ) {
				return [];
			}

			$stat_query_1 = 'SUM( st1.c_id__' . absint( $stats_column->field_1 ) . ' )';
			$stat_query_2 = 'SUM( st1.c_id__' . absint( $stats_column->field_2 ) . ' )';

			switch ( $stats_column->calc ) {
				case 'sum':
					$stat_query = "( $stat_query_1 + $stat_query_2 ) as qty";
					break;

				case 'difference':
					$stat_query = "( $stat_query_1 - $stat_query_2 ) as qty";
					break;

				case 'ratio':
					$stat_query = "IFNULL( $stat_query_1 / NULLIF( $stat_query_2, 0 ), 0 ) as qty"; // 0, not NULL, for a zero divisor ( SL-BUG-065 )
					break;

				case 'ratio_pr':
					$stat_query = "IFNULL( $stat_query_1 / NULLIF( $stat_query_2, 0 ) * 100, 0 ) as qty";
					break;
			}

			$query = "
				SELECT st1.player_id ID, $stat_query, SUM( st1.c_id__0 ) as gp, GROUP_CONCAT( DISTINCT st1.team_id ) as teams
				FROM $stats_table st1
				JOIN $games_table gt ON ( gt.game_id = st1.game_id )
				$maybe_join_positions
				WHERE gt.status = 'official'
				";
		} else {
			switch ( $stats_column->type ) {
				case 'time':
					$stat_query = 'SUM( TIME_TO_SEC( st1.c_id__' . absint( $stats_id ) . ' ) ) as qty';
					break;

				case 'simple':
				default:
					$stat_query = 'SUM( st1.c_id__' . absint( $stats_id ) . ' ) as qty';
					break;
			}

			$query = "
				SELECT st1.player_id ID, $stat_query, SUM( st1.c_id__0 ) as gp, GROUP_CONCAT( DISTINCT st1.team_id ) as teams
				FROM $stats_table st1
				JOIN $games_table gt ON ( gt.game_id = st1.game_id )
				$maybe_join_positions
				WHERE gt.status = 'official'
				";
		}

		/**==================
		 * WHERE filter by positions
		 *================ */
		if ( trim( $options->position ) ) {
			$positions = explode( ',', trim( $options->position ) );

			if ( ! empty( $positions ) && is_array( $positions ) && count( $positions ) ) {

				// Prepare include format and placeholders
				$include_placeholders = array_fill( 0, count( $positions ), '%s' );
				$include_format       = implode( ', ', $include_placeholders );

				$query .= $wpdb->prepare( " AND pm1.meta_value IN ({$include_format})", $positions ); // phpcs:ignore
			}
		}

		/**==================
		 * WHERE filter by game_id
		 *================ */
		if ( absint( $options->game_id ) ) {
			$query .= $wpdb->prepare( ' AND st1.game_id = %d ', $options->game_id );
		}

		/**==================
		 * WHERE filter by team_id
		 *================ */
		if ( absint( $options->team_id ) ) {
			$query .= $wpdb->prepare( ' AND st1.team_id = %d ', $options->team_id );
		}

		/**==================
		 * WHERE filter by tournament_id
		 *================ */
		if ( absint( $options->tournament_id ) ) {
			$query .= $wpdb->prepare( ' AND gt.tournament_id = %d ', $options->tournament_id );
		}

		/**==================
		 * WHERE filter by stage_id
		 *================ */
		if ( absint( $options->stage_id ) ) {
			$query .= $wpdb->prepare( ' AND gt.stage_id = %d ', $options->stage_id );
		}

		/**==================
		 * WHERE filter by league_id
		 *================ */
		if ( absint( $options->league_id ) ) {
			$query .= $wpdb->prepare( ' AND gt.league_id = %d ', $options->league_id );
		}

		/**==================
		 * WHERE filter by season_id
		 *================ */
		if ( absint( $options->season_id ) ) {
			$query .= $wpdb->prepare( ' AND gt.season_id = %d ', $options->season_id );
		}

		/**==================
		 * WHERE filter by group_id
		 *================ */
		if ( absint( $options->group_id ) ) {
			$query .= $wpdb->prepare( ' AND gt.group_id = %d ', $options->group_id );
		}

		/**==================
		 * WHERE filter by round_id
		 *================ */
		if ( absint( $options->round_id ) ) {
			$query .= $wpdb->prepare( ' AND gt.round_id = %d ', $options->round_id );
		}

		/**==================
		 * WHERE filter by venue_id
		 *================ */
		if ( absint( $options->venue_id ) ) {
			$query .= $wpdb->prepare( ' AND gt.venue_id = %d ', $options->venue_id );
		}

		/**==================
		 * WHERE filter by game_day
		 *================ */
		if ( absint( $options->game_day ) ) {
			$query .= $wpdb->prepare( ' AND gt.game_day = %d ', $options->game_day );
		}

		/**==================
		 * GROUP
		 *================ */
		$query .= ' GROUP BY st1.player_id';

		/*
		|--------------------------------------------------------------------
		| Soft Limit & Hide Zero
		|--------------------------------------------------------------------
		*/
		$having_query = [];

		if ( absint( $options->soft_limit_qty ) ) {
			if ( 'DESC' !== $ordering ) {
				$having_query[] = $wpdb->prepare( ' qty <= %d ', $options->soft_limit_qty );
			} else {
				$having_query[] = $wpdb->prepare( ' qty >= %d ', $options->soft_limit_qty );
			}
		}

		if ( Sports_Leagues::string_to_bool( $options->hide_zero ) ) {
			$having_query[] = ' qty != 0 ';
		}

		if ( ! empty( $having_query ) ) {
			$query .= ' HAVING ' . implode( ' AND ', $having_query );
		}

		/*
		|--------------------------------------------------------------------
		| Order
		|--------------------------------------------------------------------
		*/
		$query .= " ORDER BY qty $ordering";

		/**==================
		 * LIMIT clause
		 *================ */
		$limit = absint( $options->limit );

		if ( $limit ) {
			if ( absint( $options->offset ) ) {
				$query .= $wpdb->prepare( ' LIMIT %d, %d', $options->offset, $options->limit );
			} else {
				$query .= $wpdb->prepare( ' LIMIT %d', $options->limit );
			}

			if ( Sports_Leagues::string_to_bool( $options->soft_limit ) ) {
				$soft_limit_qty = $wpdb->get_row( $query, OBJECT, ( $limit - 1 ) ); // phpcs:ignore WordPress.DB.PreparedSQL

				if ( ! empty( $soft_limit_qty ) && isset( $soft_limit_qty->qty ) ) {
					$options->limit          = 0;
					$options->soft_limit     = 0;
					$options->soft_limit_qty = $soft_limit_qty->qty;

					return $this->get_players_aggregate_stats( $options );
				}
			}
		}

		/**==================
		 * Bump Query
		 *================ */
		$players = $wpdb->get_results( $query ); // phpcs:ignore WordPress.DB.PreparedSQL

		foreach ( $players as $player ) {
			$player_data = sports_leagues()->player->get_player( $player->ID );

			$player->player_name        = $player_data->name;
			$player->player_position    = $player_data->position;
			$player->player_nationality = $player_data->nationality;
		}

		/**==================
		 * Add photo ID
		 *================ */
		if ( Sports_Leagues::string_to_bool( $options->link_to_profile ) ) {

			// Get player data
			$player_ids    = wp_list_pluck( $players, 'ID' );
			$posts_players = [];

			if ( ! empty( $player_ids ) && is_array( $player_ids ) ) {
				$player_ids = array_unique( $player_ids );

				$args = [
					'include'       => $player_ids,
					'cache_results' => false,
					'post_type'     => [ 'sl_player' ],
				];

				/** @var WP_Post $player_post */
				foreach ( get_posts( $args ) as $player_post ) {
					$posts_players[ $player_post->ID ] = [
						'link' => get_permalink( $player_post ),
					];
				}
			}

			foreach ( $players as $player ) {
				$player->link = empty( $posts_players[ $player->ID ] ) ? '' : $posts_players[ $player->ID ]['link'];
			}
		}

		return $players;
	}

	/**
	 * Get player stats for season.
	 *
	 * @param int $team_id
	 * @param int $season_id
	 *
	 * @return array
	 * @since 0.6.1
	 */
	public function get_team_players_stats( $team_id, $season_id ) {

		/*
		|--------------------------------------------------------------------
		| Try to get from cache
		|--------------------------------------------------------------------
		*/
		$cache_key = 'SL-get_team_players_stats_v2__' . md5( maybe_serialize( $team_id . '-' . $season_id ) );

		if ( sports_leagues()->cache->get( $cache_key, 'sl_game' ) ) {
			return sports_leagues()->cache->get( $cache_key, 'sl_game' );
		}

		/*
		|--------------------------------------------------------------------
		| Get from DB
		|--------------------------------------------------------------------
		*/
		global $wpdb;

		$output = [];

		$items = $wpdb->get_results(
			$wpdb->prepare(
				"
					SELECT a.*
					FROM {$wpdb->prefix}sl_player_statistics a
					LEFT JOIN {$wpdb->prefix}sl_games b ON a.game_id = b.game_id
					WHERE a.team_id = %d AND b.season_id = %d AND b.`status` = 'official'
					",
				$team_id,
				$season_id
			)
		);

		foreach ( $items as $item ) {
			foreach ( $item as $col => $val ) {
				if ( str_contains( $col, 'c_id__' ) && '' !== $val ) {
					$stat_id = str_replace( 'c_id__', '', $col );

					$output[ $item->player_id ][ $item->game_id ][ $stat_id ] = $val;
				}
			}
		}

		/*
		|--------------------------------------------------------------------
		| Save transient
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $output ) ) {
			sports_leagues()->cache->set( $cache_key, $output, 'sl_game' );
		}

		return $output;
	}

	/**
	 * Get player total stats for season.
	 *
	 * @param int $player_id
	 * @param int $season_id
	 *
	 * @return array
	 * @since 0.9.5
	 */
	public function get_player_total_stats( $player_id, $season_id ) {
		/*
		|--------------------------------------------------------------------
		| Try to get from cache
		|--------------------------------------------------------------------
		*/
		$cache_key = 'SL-get_player_total_stats__' . md5( maybe_serialize( $player_id . '-' . $season_id ) );

		if ( sports_leagues()->cache->get( $cache_key, 'sl_game' ) ) {
			return sports_leagues()->cache->get( $cache_key, 'sl_game' );
		}

		/*
		|--------------------------------------------------------------------
		| Get from DB
		|--------------------------------------------------------------------
		*/
		global $wpdb;

		$output = [];

		$items = $wpdb->get_results(
			$wpdb->prepare(
				"
					SELECT a.*, b.stage_id
					FROM {$wpdb->prefix}sl_player_statistics a
					LEFT JOIN {$wpdb->prefix}sl_games b ON a.game_id = b.game_id
					WHERE a.player_id = %d AND b.season_id = %d
					",
				$player_id,
				$season_id
			)
		);

		foreach ( $items as $item ) {
			foreach ( $item as $col => $val ) {
				if ( str_contains( $col, 'c_id__' ) && '' !== $val ) {
					$stat_id = str_replace( 'c_id__', '', $col );

					$output[ $item->team_id ][ $item->stage_id ][ $item->game_id ][ $stat_id ] = $val;
				}
			}
		}

		/*
		|--------------------------------------------------------------------
		| Save transient
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $output ) ) {
			sports_leagues()->cache->set( $cache_key, $output, 'sl_game' );
		}

		return $output;
	}

	/**
	 * Get sums of player stats (grouped and filtered)
	 *
	 * @param array $player_stats = [
	 *  $team_id => [
	 *      $stage_id => [
	 *         0 => 12, // stat_id => value
	 *         1 => 14,
	 *     ]
	 *  ]
	 *]
	 *
	 * @param object $data
	 * @param array $stat_groups
	 *
	 * @return array
	 * @since 0.12.6
	 */
	public function get_player_total_stats_sums_grouped( $player_stats, $data, $stat_groups ) {

		$output = [];

		$player_position      = get_post_meta( $data->player_id, '_sl_position', true );
		$player_stat_groups   = sports_leagues()->player_stats->get_player_stat_groups( $player_position, $stat_groups );
		$stats_columns_season = json_decode( get_option( 'sl_columns_season' ) );

		foreach ( array_keys( $player_stats ) as $player_team_id ) {
			if ( 'totals' !== $player_team_id ) {
				$roster_position = sports_leagues()->player_stats->get_player_season_roster_position( $player_team_id, $data->season_id, $data->player_id );

				if ( $roster_position !== $player_position ) {
					$maybe_player_stat_groups = sports_leagues()->player_stats->get_player_stat_groups( $roster_position, $stat_groups );

					if ( $maybe_player_stat_groups ) {
						$player_stat_groups = array_merge( $player_stat_groups, $maybe_player_stat_groups );
					}
				}
			}
		}

		$player_stat_groups = array_unique( $player_stat_groups );

		foreach ( $player_stat_groups as $player_stat_group ) {

			$stat_group_output = [];

			foreach ( $player_stats as $team_id => $team_data ) {
				$team_output = [];

				foreach ( $team_data as $stage_id => $stage_data ) {
					$stage_output = [];

					foreach ( $stats_columns_season as $column ) {

						if ( 'hidden' === $column->visibility || ! in_array( $player_stat_group, $column->groups, true ) ) {
							continue;
						}

						if ( in_array( $column->type, [ 'simple', 'time' ], true ) ) {
							if ( ! isset( $stage_data[ $column->game_field_id ] ) ) {
								continue;
							}
						} elseif ( in_array( $column->type, [ 'calculated', 'composed', 'played' ], true ) ) {
							continue;
						}

						$stage_output[] = $stage_data;
					}

					if ( ! empty( $stage_output ) ) {
						$team_output[ $stage_id ] = $stage_data;
					}
				} // END OF $team_data

				if ( ! empty( $team_output ) ) {
					$stat_group_output[ $team_id ] = $team_output;
				}
			} // END OF $player_stats

			if ( ! empty( $stat_group_output ) ) {
				$output[ $player_stat_group ] = $stat_group_output;
			}
		} // END OF $player_stat_groups

		return $output;
	}

	/**
	 * Get sums of player stats.
	 *
	 * @param array $player_stats
	 * @param array $stats_columns_season
	 *
	 * @return array
	 * @since 0.9.5
	 */
	public function get_player_total_stats_sums( $player_stats, $stats_columns_season ) {

		$output_data = [];

		if ( empty( $player_stats ) ) {
			return [];
		}

		// Get field ids to count
		$simple_ids = [ 0 ];

		foreach ( $stats_columns_season as $column ) {
			if ( 'simple' === $column->type && ! empty( $column->game_field_id ) && absint( $column->game_field_id ) ) {
				$simple_ids[] = absint( $column->game_field_id );
			}
		}

		// Get time ids
		$time_ids = [];

		foreach ( $stats_columns_season as $column ) {
			if ( 'time' === $column->type && ! empty( $column->game_field_id ) && absint( $column->game_field_id ) ) {
				$time_ids[] = absint( $column->game_field_id );
			}
		}

		foreach ( $player_stats as $team_id => $team_data ) {
			if ( ! empty( $team_data ) && is_array( $team_data ) ) {
				foreach ( $team_data as $stage_id => $stage_data ) {
					if ( ! empty( $stage_data ) && is_array( $stage_data ) ) {
						foreach ( $stage_data as $game_data ) {
							if ( ! empty( $game_data ) && is_array( $game_data ) ) {
								foreach ( $game_data as $stats_id => $stats_value ) {
									if ( in_array( (int) $stats_id, $time_ids, true ) ) {

										if ( mb_strlen( $stats_value ) && ':' !== mb_substr( $stats_value, - 3, 1 ) ) {
											continue;
										}

										if ( mb_strlen( $stats_value ) < 4 ) {
											continue;
										}

										if ( ! isset( $output_data[ $team_id ][ $stage_id ][ $stats_id ] ) ) {
											$output_data[ $team_id ][ $stage_id ][ $stats_id ] = 0;
										}

										if ( ! isset( $output_data['totals'][ $stats_id ] ) ) {
											$output_data['totals'][ $stats_id ] = 0;
										}

										$time_arr = explode( ':', $stats_value, 2 );

										$output_data[ $team_id ][ $stage_id ][ $stats_id ] += absint( $time_arr[0] ) * 60 + absint( $time_arr[1] );
										$output_data['totals'][ $stats_id ]                += absint( $time_arr[0] ) * 60 + absint( $time_arr[1] );

									} elseif ( in_array( (int) $stats_id, $simple_ids, true ) && is_numeric( $stats_value ) ) {

										if ( ! isset( $output_data[ $team_id ][ $stage_id ][ $stats_id ] ) ) {
											$output_data[ $team_id ][ $stage_id ][ $stats_id ]        = 0;
											$output_data[ $team_id ][ $stage_id ]['min'][ $stats_id ] = 0;
											$output_data[ $team_id ][ $stage_id ]['max'][ $stats_id ] = 0;
										}

										if ( ! isset( $output_data['totals'][ $stats_id ] ) ) {
											$output_data['totals'][ $stats_id ]        = 0;
											$output_data['totals']['min'][ $stats_id ] = $stats_value;
											$output_data['totals']['max'][ $stats_id ] = $stats_value;
										}

										$output_data[ $team_id ][ $stage_id ][ $stats_id ] += $stats_value;
										$output_data['totals'][ $stats_id ]                += $stats_value;

										if ( $output_data['totals']['min'][ $stats_id ] > $stats_value ) {
											$output_data['totals']['min'][ $stats_id ] = $stats_value;
										}

										if ( $output_data['totals']['max'][ $stats_id ] < $stats_value ) {
											$output_data['totals']['max'][ $stats_id ] = $stats_value;
										}

										if ( $output_data[ $team_id ][ $stage_id ]['min'][ $stats_id ] > $stats_value ) {
											$output_data[ $team_id ][ $stage_id ]['min'][ $stats_id ] = $stats_value;
										}

										if ( $output_data[ $team_id ][ $stage_id ]['max'][ $stats_id ] < $stats_value ) {
											$output_data[ $team_id ][ $stage_id ]['max'][ $stats_id ] = $stats_value;
										}
									}
								}
							}
						}
					}
				}
			}
		}

		return $output_data;
	}

	/**
	 * Get sums of player stats.
	 *
	 * @param array $player_stats
	 * @param array $stats_columns_season
	 *
	 * @return array
	 * @since 0.6.1
	 */
	public function get_team_players_stats_sums( $player_stats, $stats_columns_season ) {

		$output_data = [];

		// Get field ids to count
		$simple_ids = [ 0 ];
		$time_ids = [];

		foreach ( $stats_columns_season as $column ) {
			$column = (array) $column;

			if ( 'simple' === $column['type'] && absint( $column['game_field_id'] ?? 0 ) ) {
				$simple_ids[] = absint( $column['game_field_id'] );
			} elseif ( 'time' === $column['type'] && absint( $column['game_field_id'] ?? 0 ) ) {
				$time_ids[] = absint( $column['game_field_id'] );
			}
		}

		foreach ( $player_stats as $player_id => $player_data ) {
			if ( ! empty( $player_data ) && is_array( $player_data ) ) {
				foreach ( $player_data as $game_data ) {
					if ( ! empty( $game_data ) && is_array( $game_data ) ) {
						foreach ( $game_data as $stats_id => $stats_value ) {
							if ( in_array( (int) $stats_id, $time_ids, true ) ) {

								if ( mb_strlen( $stats_value ) && ':' !== mb_substr( $stats_value, - 3, 1 ) ) {
									continue;
								}

								if ( mb_strlen( $stats_value ) < 4 ) {
									continue;
								}

								if ( ! isset( $output_data[ $player_id ][ $stats_id ] ) ) {
									$output_data[ $player_id ][ $stats_id ] = 0;
								}

								$time_arr = explode( ':', $stats_value, 2 );

								$output_data[ $player_id ][ $stats_id ] += absint( $time_arr[0] ) * 60 + absint( $time_arr[1] );

							} elseif ( in_array( (int) $stats_id, $simple_ids, true ) && is_numeric( $stats_value ) ) {

								if ( ! isset( $output_data[ $player_id ][ $stats_id ] ) ) {
									$output_data[ $player_id ][ $stats_id ]        = 0;
									$output_data[ $player_id ]['min'][ $stats_id ] = $stats_value;
									$output_data[ $player_id ]['max'][ $stats_id ] = $stats_value;
								}

								$output_data[ $player_id ][ $stats_id ] += $stats_value;

								if ( $output_data[ $player_id ]['min'][ $stats_id ] > $stats_value ) {
									$output_data[ $player_id ]['min'][ $stats_id ] = $stats_value;
								}

								if ( $output_data[ $player_id ]['max'][ $stats_id ] < $stats_value ) {
									$output_data[ $player_id ]['max'][ $stats_id ] = $stats_value;
								}
							}
						}
					}
				}
			}
		}

		return $output_data;
	}

	/**
	 * Get teams players for selected season grouped by roster groups.
	 *
	 * @param array $args
	 *
	 * @return array $output_data
	 * @since 0.5.18
	 */
	public function get_team_season_players_grouped( $args ) {

		$output_data = [];

		// Prepare data
		$team_id   = absint( $args['team_id'] );
		$season_id = absint( $args['season_id'] );

		// Check season id assigned
		if ( ! $season_id || ! $team_id ) {
			return $output_data;
		}

		// Get team squad meta (for all seasons)
		$squad_all = json_decode( get_post_meta( $team_id, '_sl_roster', true ) );

		if ( empty( $squad_all ) ) {
			return $output_data;
		}

		if ( ! empty( $squad_all->{'s:' . $season_id} ) ) {

			$squad_items = $squad_all->{'s:' . $season_id};
			$last_group  = '_';

			foreach ( $squad_items as $squad_item ) {
				if ( 'group' === $squad_item->type ) {
					$last_group = $squad_item->title;
				} elseif ( 'player' === $squad_item->type && absint( $squad_item->id ) ) {
					$output_data[ $last_group ][] = $squad_item->id;
				}
			}
		}

		return $output_data;
	}

	/**
	 * Get player roster group.
	 *
	 * @param int $team_id
	 * @param int $season_id
	 * @param int $player_id
	 *
	 * @return string
	 * @since 0.6.0
	 */
	public function get_player_season_roster_group( $team_id, $season_id, $player_id ) {

		$roster_group = '';

		// Prepare data
		$team_id   = absint( $team_id );
		$season_id = absint( $season_id );
		$player_id = absint( $player_id );

		// Check season id assigned
		if ( ! $season_id || ! $team_id || ! $player_id ) {
			return $roster_group;
		}

		// Get team squad meta (for all seasons)
		$squad_all = json_decode( get_post_meta( $team_id, '_sl_roster', true ) );

		if ( empty( $squad_all ) ) {
			return $roster_group;
		}

		if ( ! empty( $squad_all->{'s:' . $season_id} ) ) {

			$squad_items = $squad_all->{'s:' . $season_id};
			$last_group  = '_';

			foreach ( $squad_items as $squad_item ) {
				if ( 'group' === $squad_item->type ) {
					$last_group = $squad_item->title;
				} elseif ( 'player' === $squad_item->type && absint( $squad_item->id ) && absint( $squad_item->id ) === $player_id ) {
					$roster_group = $last_group;
				}
			}
		}

		return $roster_group;
	}

	/**
	 * Get player roster group.
	 *
	 * @param int $team_id
	 * @param int $season_id
	 * @param int $player_id
	 *
	 * @return string
	 * @since 0.12.0
	 */
	public function get_player_season_roster_position( $team_id, $season_id, $player_id ) {

		// Prepare data
		$team_id   = absint( $team_id );
		$season_id = absint( $season_id );
		$player_id = absint( $player_id );

		// Check season id assigned
		if ( ! $season_id || ! $team_id || ! $player_id ) {
			return '';
		}

		// Get team squad meta (for all seasons)
		$squad_all = json_decode( get_post_meta( $team_id, '_sl_roster', true ) );

		if ( empty( $squad_all ) ) {
			return '';
		}

		$roster_position = '';

		if ( ! empty( $squad_all->{'s:' . $season_id} ) ) {

			$squad_items = $squad_all->{'s:' . $season_id};

			foreach ( $squad_items as $squad_item ) {
				if ( 'player' === $squad_item->type && $squad_item->role && absint( $squad_item->id ) === $player_id ) {
					$roster_position = $squad_item->role;
				}
			}
		}

		return $roster_position;
	}

	/**
	 * Render player game stats value.
	 *
	 * @param      $player_stats
	 * @param      $column
	 * @param bool $raw_value
	 *
	 * @return string
	 */
	public function render_player_game_stats( $player_stats, $column, $raw_value = false ) {

		$output = 0;

		if ( empty( $column->type ) || ! in_array( $column->type, [ 'simple', 'time', 'composed', 'calculated' ], true ) ) {
			return $output;
		}

		if ( in_array( $column->type, [ 'simple', 'time' ], true ) && ! isset( $player_stats[ $column->id ] ) ) {
			return $output;
		}

		switch ( $column->type ) {
			case 'time':
				$output = $player_stats[ $column->id ];
				break;

			case 'simple':
				$stats_value = empty( $player_stats[ $column->id ] ) ? 0 : $player_stats[ $column->id ];
				$output      = is_numeric( $stats_value ) ? number_format( floatval( $stats_value ), absint( $column->digits ), '.', '' ) : $stats_value;

				if ( ! empty( $column->prefix ) && ! $raw_value ) {
					$output = $column->prefix . $output;
				}

				if ( ! empty( $column->postfix ) && ! $raw_value ) {
					$output = $output . $column->postfix;
				}

				break;

			case 'calculated':
				$field_1 = ( isset( $column->field_1 ) && '' !== $column->field_1 ) ? $this->get_calculated_game_operand( $player_stats, $column->field_1 ) : 0.0;
				$field_2 = ( isset( $column->field_2 ) && '' !== $column->field_2 ) ? $this->get_calculated_game_operand( $player_stats, $column->field_2 ) : 0.0;

				switch ( $column->calc ) {
					case 'sum':
						$output = $field_1 + $field_2;
						break;

					case 'difference':
						$output = $field_1 - $field_2;
						break;

					// A numeric zero check: a formatted "0.0" is truthy and divided by zero ( SL-BUG-065 ).
					case 'ratio':
						$output = 0.0 !== $field_2 ? ( $field_1 / $field_2 ) : 0;
						break;

					case 'ratio_pr':
						$output = 0.0 !== $field_2 ? ( $field_1 / $field_2 * 100 ) : 0;
						break;
				}

				$output = number_format( $output, absint( $column->digits ), '.', '' );

				if ( ! empty( $column->prefix ) && ! $raw_value ) {
					$output = $column->prefix . $output;
				}

				if ( ! empty( $column->postfix ) && ! $raw_value ) {
					$output = $output . $column->postfix;
				}
				break;

			case 'composed':
				$fields = [];

				if ( isset( $column->field_1 ) && '' !== $column->field_1 ) {
					$fields[] = $this->render_player_game_stats( $player_stats, $this->get_stats_player_game_column_by_id( $column->field_1 ), true );
				}

				if ( isset( $column->field_2 ) && '' !== $column->field_2 ) {
					$fields[] = $this->render_player_game_stats( $player_stats, $this->get_stats_player_game_column_by_id( $column->field_2 ), true );
				}

				if ( isset( $column->field_3 ) && '' !== $column->field_3 ) {
					$fields[] = $this->render_player_game_stats( $player_stats, $this->get_stats_player_game_column_by_id( $column->field_3 ), true );
				}

				$separator = $column->separator ?: '-';

				if ( ! empty( $fields ) ) {
					$output = implode( $separator, $fields );
				}

				break;
		}

		return $output;
	}

	/**
	 * One operand of a calculated game stat, as a number. A time stat counts as minutes ( "12:30" = 12.5,
	 * "1:02:30" = 62.5 ): it is stored as text, which used to read as 0 ( SL-BUG-066 ).
	 *
	 * @param array      $player_stats Player game stats, column ID => value.
	 * @param int|string $field_id     Source game column ID.
	 *
	 * @return float
	 * @since 0.15.0
	 */
	private function get_calculated_game_operand( $player_stats, $field_id ): float {

		$operand_column = $this->get_stats_player_game_column_by_id( $field_id );
		$value          = $this->render_player_game_stats( $player_stats, $operand_column, true );

		if ( 'time' === ( $operand_column->type ?? '' ) && preg_match( '/^(?:(\d+):)?(\d+):([0-5]\d)$/', trim( $value ), $time_parts ) ) {
			return (int) $time_parts[1] * 60 + (int) $time_parts[2] + (int) $time_parts[3] / 60;
		}

		return is_numeric( $value ) ? (float) $value : 0.0;
	}

	/**
	 * Calculate data-order attribute for DataTables sorting.
	 *
	 * Extracts the sortable value from a rendered cell value by removing
	 * prefixes, postfixes, and formatting (e.g., colons from time values).
	 *
	 * @param string $cell_value The rendered cell value
	 * @param object $column     The column configuration object
	 *
	 * @return string The sortable value for data-order attribute, empty if not needed
	 * @since 0.14.0
	 */
	public function calculate_data_order( $cell_value, $column ) {
		$data_order = '';

		// Handle time type columns (remove colons for proper sorting)
		if ( 'time' === $column->type ) {
			$data_order = str_replace( ':', '', $cell_value );
		} elseif ( ( isset( $column->prefix ) && '' !== $column->prefix ) || ( isset( $column->postfix ) && '' !== $column->postfix ) ) {
			// Handle columns with prefix/postfix (strip them for numeric sorting)
			$data_order = $cell_value;

			if ( isset( $column->prefix ) && '' !== $column->prefix ) {
				$data_order = ltrim( $data_order, $column->prefix );
			}

			if ( isset( $column->postfix ) && '' !== $column->postfix ) {
				$data_order = rtrim( $data_order, $column->postfix );
			}
		}

		return $data_order;
	}

	/**
	 * Render team player season stats value.
	 *
	 * @param      $player_stats
	 * @param      $column
	 * @param bool $raw_value
	 * @param bool $time_formated
	 *
	 * @return string
	 * @since 0.6.1
	 */
	public function render_team_player_season_stats( $player_stats, $column, $raw_value = false, $time_formated = false ) {

		$output = 0;

		if ( empty( $column->type ) || ! in_array( $column->type, [ 'simple', 'time', 'played', 'composed', 'calculated' ], true ) ) {
			return $output;
		}

		if ( in_array( $column->type, [ 'simple', 'time' ], true ) && ! isset( $player_stats[ $column->game_field_id ] ) ) {
			return $output;
		}

		$game_played = isset( $player_stats[0] ) ? $player_stats[0] : 0;

		switch ( $column->type ) {
			case 'played':
				$output = $game_played;
				break;

			case 'time':
				if ( 'sum' === $column->result ) {
					$output = isset( $player_stats[ $column->game_field_id ] ) ? $player_stats[ $column->game_field_id ] : 0;
				} elseif ( 'average' === $column->result ) {
					if ( absint( $game_played ) && ! empty( $player_stats[ $column->game_field_id ] ) ) {
						$output = round( $player_stats[ $column->game_field_id ] / $game_played );
					}
				}

				if ( $time_formated ) {
					$output = absint( $output / 60 ) . ':' . str_pad( absint( $output % 60 ), 2, '0', STR_PAD_LEFT );
				}

				break;

			case 'simple':
				if ( 'sum' === $column->result ) {
					$output = isset( $player_stats[ $column->game_field_id ] ) ? $player_stats[ $column->game_field_id ] : 0;
				} elseif ( 'max' === $column->result ) {
					$output = isset( $player_stats['max'][ $column->game_field_id ] ) ? $player_stats['max'][ $column->game_field_id ] : 0;
				} elseif ( 'min' === $column->result ) {
					$output = isset( $player_stats['min'][ $column->game_field_id ] ) ? $player_stats['min'][ $column->game_field_id ] : 0;
				} elseif ( 'average' === $column->result ) {
					if ( absint( $game_played ) && ! empty( $player_stats[ $column->game_field_id ] ) ) {
						$output = $player_stats[ $column->game_field_id ] / $game_played;
					}
				}

				// Check output not empty
				if ( empty( $output ) ) {
					$output = 0;
				}

				$output = number_format( $output, absint( $column->digits ), '.', '' );

				if ( ! empty( $column->prefix ) && ! $raw_value ) {
					$output = $column->prefix . $output;
				}

				if ( ! empty( $column->postfix ) && ! $raw_value ) {
					$output = $output . $column->postfix;
				}

				break;

			case 'calculated':
				$field_1 = ( isset( $column->field_1 ) && '' !== $column->field_1 ) ? $this->render_team_player_season_stats( $player_stats, $this->get_stats_season_player_game_column_by_id( $column->field_1 ), true ) : 0;
				$field_2 = ( isset( $column->field_2 ) && '' !== $column->field_2 ) ? $this->render_team_player_season_stats( $player_stats, $this->get_stats_season_player_game_column_by_id( $column->field_2 ), true ) : 0;

				// Numbers, not the formatted strings: "0.00" is truthy and divided by zero ( SL-BUG-065 ).
				$field_1 = is_numeric( $field_1 ) ? (float) $field_1 : 0.0;
				$field_2 = is_numeric( $field_2 ) ? (float) $field_2 : 0.0;

				switch ( $column->calc ) {
					case 'sum':
						$output = $field_1 + $field_2;
						break;

					case 'difference':
						$output = $field_1 - $field_2;
						break;

					case 'ratio':
						$output = 0.0 !== $field_2 ? ( $field_1 / $field_2 ) : 0;
						break;

					case 'ratio_pr':
						$output = 0.0 !== $field_2 ? ( $field_1 / $field_2 * 100 ) : 0;
						break;
				}

				$output = number_format( $output, absint( $column->digits ), '.', '' );

				if ( ! empty( $column->prefix ) && ! $raw_value ) {
					$output = $column->prefix . $output;
				}

				if ( ! empty( $column->postfix ) && ! $raw_value ) {
					$output = $output . $column->postfix;
				}
				break;

			case 'composed':
				$fields = [];

				if ( isset( $column->field_1 ) && '' !== $column->field_1 ) {
					$fields[] = $this->render_team_player_season_stats( $player_stats, $this->get_stats_season_player_game_column_by_id( $column->field_1 ), true, true );
				}

				if ( isset( $column->field_2 ) && '' !== $column->field_2 ) {
					$fields[] = $this->render_team_player_season_stats( $player_stats, $this->get_stats_season_player_game_column_by_id( $column->field_2 ), true, true );
				}

				if ( isset( $column->field_3 ) && '' !== $column->field_3 ) {
					$fields[] = $this->render_team_player_season_stats( $player_stats, $this->get_stats_season_player_game_column_by_id( $column->field_3 ), true, true );
				}

				$separator = $column->separator ?: '-';

				if ( ! empty( $fields ) ) {
					$output = implode( $separator, $fields );
				}

				break;
		}

		return $output;
	}

	/**
	 * Get Player Game Stats column by id.
	 *
	 * @param int $column_id
	 *
	 * @return object
	 * @since 0.5.18
	 */
	public function get_stats_player_game_column_by_id( $column_id ) {
		$column = (object) [];

		$columns = json_decode( get_option( 'sl_columns_game' ) );

		if ( empty( $columns ) ) {
			return $column;
		}

		$column_filtered = wp_list_filter( $columns, [ 'id' => absint( $column_id ) ] );

		if ( ! empty( $column_filtered ) && is_array( $column_filtered ) ) {
			return reset( $column_filtered );
		}

		return $column;
	}

	/**
	 * Get Player Stats Group by id.
	 *
	 * @param int $group_id
	 *
	 * @return object
	 * @since 0.12.5
	 */
	public function get_stats_group_by_id( $group_id ) {
		$stat_groups = get_option( 'sl_stat_groups' ) ? json_decode( get_option( 'sl_stat_groups' ) ) : '';

		foreach ( $stat_groups as $stat_group ) {
			if ( $group_id === $stat_group->id ) {
				return $stat_group;
			}
		}

		return (object) [];
	}

	/**
	 * Get Stats Game options
	 *
	 * @return array
	 * @since 0.7.0
	 */
	public function get_stats_game_simple_options() {
		$options = [];

		$columns = json_decode( get_option( 'sl_columns_game' ) );

		if ( empty( $columns ) || ! is_array( $columns ) ) {
			return $options;
		}

		foreach ( $columns as $column ) {
			if ( 'simple' === $column->type ) {
				$options[ $column->id ] = $column->name;
			}
		}

		return $options;
	}

	/**
	 * Get Stats Game options (simple + time + calculated)
	 *
	 * @return array
	 * @since 0.9ю5
	 */
	public function get_stats_game_countable_options() {

		$options = [];

		$columns = json_decode( get_option( 'sl_columns_game' ) );

		if ( empty( $columns ) || ! is_array( $columns ) ) {
			return $options;
		}

		foreach ( $columns as $column ) {
			if ( in_array( $column->type, [ 'simple', 'time', 'calculated' ], true ) ) {
				$options[ $column->id ] = $column->name;
			}
		}

		return $options;
	}

	/**
	 * Get Season Player Game Stats column by id.
	 *
	 * @param int $column_id
	 *
	 * @return object
	 * @since 0.5.18
	 */
	public function get_stats_season_player_game_column_by_id( $column_id ) {
		$column = (object) [];

		$columns = json_decode( get_option( 'sl_columns_season' ) );

		if ( empty( $columns ) ) {
			return $column;
		}

		$column_filtered = wp_list_filter( $columns, [ 'id' => absint( $column_id ) ] );

		if ( ! empty( $column_filtered ) && is_array( $column_filtered ) ) {
			return reset( $column_filtered );
		}

		return $column;
	}

	/**
	 * Remove game player stats.
	 *
	 * @param $game_id
	 *
	 * @return bool
	 * @since 0.6.1
	 */
	public function remove_game_player_stats( $game_id ) {
		global $wpdb;

		if ( ! absint( $game_id ) ) {
			return false;
		}

		$stats_table = $wpdb->prefix . 'sl_player_statistics';

		return $wpdb->delete( $stats_table, [ 'game_id' => $game_id ] );
	}

	public function get_player_stat_group( $position, $stat_groups = [] ) {
		if ( empty( $stat_groups ) ) {
			$stat_groups = get_option( 'sl_stat_groups' ) ? json_decode( get_option( 'sl_stat_groups' ) ) : [];
		}

		$group_map = [];

		foreach ( $stat_groups as $stat_group ) {
			if ( ! empty( $stat_group->roles ) ) {
				foreach ( $stat_group->roles as $role ) {
					$group_map[ $role ] = $stat_group->id;
				}
			}
		}

		if ( empty( $position ) ) {
			$position = '--no--';
		}

		return isset( $group_map[ $position ] ) ? $group_map[ $position ] : '';
	}

	/**
	 * Get player statistical groups assigned.
	 *
	 * @param $position
	 * @param $stat_groups
	 *
	 * @return mixed|string
	 * @since 0.12.5
	 */
	public function get_player_stat_groups( $position, $stat_groups = [] ) {
		if ( empty( $stat_groups ) ) {
			$stat_groups = get_option( 'sl_stat_groups' ) ? json_decode( get_option( 'sl_stat_groups' ) ) : [];
		}

		$group_map = [];

		foreach ( $stat_groups as $stat_group ) {
			if ( ! empty( $stat_group->roles ) ) {
				foreach ( $stat_group->roles as $role ) {
					$group_map[ $role ][] = $stat_group->id;
				}
			}
		}

		if ( empty( $position ) ) {
			$position = '--no--';
		}

		return isset( $group_map[ $position ] ) ? $group_map[ $position ] : [];
	}

	/**
	 * Check if table structure sync needed with Player Statistics config
	 *
	 * @return int[] Stat/Column IDs to create
	 */
	public function check_player_stats_db_sync_needed(): array {
		global $wpdb;

		$stat_config = json_decode( get_option( 'sl_columns_game' ), true ) ?: [];

		if ( empty( $stat_config ) ) {
			return [];
		}

		$columns_to_create = [];

		foreach ( $stat_config as $stat_column ) {
			if ( ! in_array( $stat_column['type'], [ 'simple', 'time' ], true ) || ! absint( $stat_column['id'] ) ) {
				continue;
			}

			$column_slug = 'c_id__' . absint( $stat_column['id'] );

			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
			if ( ! $wpdb->get_var( "SHOW COLUMNS FROM {$wpdb->prefix}sl_player_statistics LIKE '$column_slug';" ) ) {
				$columns_to_create[] = absint( $stat_column['id'] );
			}
		}

		return $columns_to_create;
	}

	/**
	 * Create Statistical column in Players Table
	 *
	 * @param int $stat_id
	 *
	 * @return bool
	 */
	public function create_stat_column_in_players_table( int $stat_id ) {
		global $wpdb;

		$columns = json_decode( get_option( 'sl_columns_game' ), true );

		if ( empty( $columns ) ) {
			return true;
		}

		$stat_column_exists_in_config = false;

		foreach ( $columns as $column ) {
			if ( absint( $column['id'] ) === $stat_id && in_array( $column['type'], [ 'simple', 'time' ], true ) ) {
				$stat_column_exists_in_config = true;
				break;
			}
		}

		if ( ! $stat_column_exists_in_config ) {
			return true;
		}

		$column_slug = 'c_id__' . absint( $stat_id );

		try {
			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
			if ( ! $wpdb->get_var( "SHOW COLUMNS FROM `{$wpdb->prefix}sl_player_statistics` LIKE '$column_slug';" ) ) {
				// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
				$created = (bool) $wpdb->query( "ALTER TABLE {$wpdb->prefix}sl_player_statistics ADD COLUMN `{$column_slug}` varchar(100) NOT NULL DEFAULT '';" );

				// The writers read the column list cached per request
				Sports_Leagues_DB::flush_schema_cache();

				return $created;
			}
		} catch ( Exception $exception ) {
			error_log( $exception ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_error_log
			return false;
		}

		return true;
	}

	/**
	 * Update Player Advanced Stats game data
	 *
	 * @param int   $game_id
	 * @param int   $player_id
	 * @param int   $team_id
	 * @param array $st_data
	 *
	 * @since 0.13.0
	 * @return bool
	 */
	public function update_player_advanced_game_stats( int $game_id, int $player_id, int $team_id, array $st_data ): bool {
		global $wpdb;

		if ( empty( $game_id ) || empty( $player_id ) || empty( $team_id ) ) {
			return false;
		}

		$columns = json_decode( get_option( 'sl_columns_game' ), true );

		if ( empty( $columns ) ) {
			return false;
		}

		// The API importers send no played key: a row they write means the player played ( SL-BUG-107 )
		$update_data_arr = [
			'c_id__0' => absint( $st_data[0] ?? 1 ),
		];

		foreach ( $columns as $column ) {
			if ( in_array( $column['type'], [ 'simple', 'time' ], true ) && absint( $column['id'] ) ) {
				$update_data_arr[ 'c_id__' . absint( $column['id'] ) ] = $st_data[ $column['id'] ] ?? '';
			}
		}

		return false !== $wpdb->replace(
			$wpdb->prefix . 'sl_player_statistics',
			array_merge(
				$update_data_arr,
				[
					'game_id'   => $game_id,
					'player_id' => $player_id,
					'team_id'   => $team_id,
				]
			)
		);
	}

	public function get_player_db_stat_ids() {
		global $wpdb;

		$columns = [];

		$fields = $wpdb->get_results( 'DESCRIBE ' . $wpdb->prefix . 'sl_player_statistics' );

		if ( is_array( $fields ) ) {
			foreach ( $fields as $column ) {
				if ( false !== strpos( $column->Field, 'c_id__' ) ) { //phpcs:ignore WordPress.NamingConventions
					$columns[] = absint( str_replace( 'c_id__', '', $column->Field ) ); //phpcs:ignore WordPress.NamingConventions
				}
			}
		}

		return $columns;
	}

	/**
	 * Stat types each player stat list takes.
	 *
	 * @since 0.15.0
	 */
	const STAT_TYPES = [
		'columns_game'   => [ 'simple', 'time', 'composed', 'calculated' ],
		'columns_season' => [ 'simple', 'time', 'played', 'composed', 'calculated' ],
	];

	/**
	 * Stored player stat options (Sport Setup > Stats), decoded.
	 *
	 * @since 0.15.0
	 *
	 * @return array stat_groups, columns_game, columns_season (lists) + columns_game_last_id, columns_season_last_id.
	 */
	public function get_stat_options(): array {

		$decode = static function ( string $option_name ): array {
			$raw = get_option( $option_name, '' );

			// A non-string value is corrupt: plugin-owned options hold JSON strings.
			$list = is_string( $raw ) ? json_decode( $raw, true ) : [];

			return is_array( $list ) ? array_values( array_filter( $list, 'is_array' ) ) : [];
		};

		return [
			'stat_groups'            => $decode( 'sl_stat_groups' ),
			'columns_game'           => $decode( 'sl_columns_game' ),
			'columns_season'         => $decode( 'sl_columns_season' ),
			'columns_game_last_id'   => absint( get_option( 'sl_columns_game_last_id' ) ),
			'columns_season_last_id' => absint( get_option( 'sl_columns_season_last_id' ) ),
		];
	}

	/**
	 * Check posted player stat options (Sport Setup > Stats) against the stored ones.
	 *
	 * Only the posted lists are returned. Rules:
	 * - a stat keeps its numeric ID and type for good; a new stat posts a "new-…" ID and gets the next
	 *   free one here (references to it inside the same post are rewritten), so a deleted stat's ID - and
	 *   the game data in its column - is never reused. A numeric ID that isn't stored is refused;
	 * - a game stat can be removed only while no other stat uses it and its column holds no game data;
	 *   a season stat only while no other season stat uses it;
	 * - a reference to a stat that doesn't exist (and wasn't removed now) is cleared;
	 * - stat groups: a "custom" group's ticks are kept for current positions + "--no--" only.
	 *
	 * @since 0.15.0
	 *
	 * @param array $posted Posted `stat_groups`, `columns_game`, `columns_season` (any of them).
	 *
	 * @return array|WP_Error Option values to save.
	 */
	public function sanitize_stat_options( array $posted ) {

		$stored = $this->get_stat_options();
		$output = [];

		/*
		|--------------------------------------------------------------------
		| Stat groups
		|--------------------------------------------------------------------
		*/
		$groups = $stored['stat_groups'];

		if ( isset( $posted['stat_groups'] ) && is_array( $posted['stat_groups'] ) ) {
			$roles  = array_merge( wp_list_pluck( sports_leagues()->config->get_options( 'position' ), 'id' ), [ '--no--' ] );
			$roles  = array_map( 'strval', $roles );
			$groups = [];
			$ids    = [];

			foreach ( $posted['stat_groups'] as $group ) {
				if ( ! is_array( $group ) ) {
					continue;
				}

				$group_id = self::stat_text( $group['id'] ?? '' );

				if ( '' === $group_id || isset( $ids[ $group_id ] ) ) {
					continue;
				}

				$ids[ $group_id ] = true;
				$type             = 'roster' === ( $group['type'] ?? '' ) ? 'roster' : 'custom';
				$group_roles      = array_values(
					array_unique(
						array_filter(
							array_map( [ __CLASS__, 'stat_text' ], (array) ( $group['roles'] ?? [] ) ),
							static function ( string $role ): bool {
								return '' !== $role;
							}
						)
					)
				);

				// A roster group's "roles" are roster group IDs (get_team_season_player_stats_grouped_position()): kept as they are.
				if ( 'custom' === $type ) {
					$group_roles = array_values( array_intersect( $group_roles, $roles ) );
				}

				$groups[] = [
					'id'    => $group_id,
					'name'  => self::stat_text( $group['name'] ?? '' ),
					'type'  => $type,
					'roles' => $group_roles,
				];
			}

			$output['stat_groups'] = $groups;
		}

		$group_ids = array_map( 'strval', wp_list_pluck( $groups, 'id' ) );

		/*
		|--------------------------------------------------------------------
		| Game + season stats: fields, IDs and types
		|--------------------------------------------------------------------
		*/
		$lists = [];

		foreach ( self::STAT_TYPES as $list_key => $types ) {
			if ( ! isset( $posted[ $list_key ] ) || ! is_array( $posted[ $list_key ] ) ) {
				$lists[ $list_key ] = $stored[ $list_key ];
				continue;
			}

			$stored_types = wp_list_pluck( $stored[ $list_key ], 'type', 'id' );
			$items        = [];
			$seen         = [];

			foreach ( $posted[ $list_key ] as $item ) {
				if ( ! is_array( $item ) ) {
					continue;
				}

				$raw_id = is_scalar( $item['id'] ?? '' ) ? (string) $item['id'] : '';
				$type   = self::stat_text( $item['type'] ?? '' );

				if ( preg_match( '/^new-[a-z0-9-]+$/i', $raw_id ) ) {
					$stat_id = $raw_id;

					if ( ! in_array( $type, $types, true ) ) {
						return new WP_Error( 'sl_stat_invalid_type', __( 'A new stat has an unknown type.', 'sports-leagues' ), [ 'status' => 400 ] );
					}
				} else {
					$stat_id = absint( $raw_id );

					if ( ! $stat_id || ! isset( $stored_types[ $stat_id ] ) ) {
						return new WP_Error( 'sl_stat_unknown_id', __( 'A stat has an ID that isn\'t saved. Reload the page and try again.', 'sports-leagues' ), [ 'status' => 400 ] );
					}

					// The type decides how saved data is read: it can't change after a stat is added.
					$type = (string) $stored_types[ $stat_id ];
				}

				if ( isset( $seen[ $stat_id ] ) ) {
					return new WP_Error( 'sl_stat_duplicate_id', __( 'Two stats have the same ID. Reload the page and try again.', 'sports-leagues' ), [ 'status' => 400 ] );
				}

				$seen[ $stat_id ] = true;
				$items[]          = self::sanitize_stat_item( $item, $stat_id, $type, $group_ids );
			}

			$lists[ $list_key ] = $items;
		}

		/*
		|--------------------------------------------------------------------
		| New IDs: the next free one, never lower than any ID ever given
		|--------------------------------------------------------------------
		*/
		$id_maps  = [];
		$last_ids = [];

		foreach ( array_keys( self::STAT_TYPES ) as $list_key ) {
			$last_id = max( array_merge( [ $stored[ $list_key . '_last_id' ] ], array_map( 'absint', wp_list_pluck( $stored[ $list_key ], 'id' ) ) ) );
			$map     = [];

			foreach ( $lists[ $list_key ] as $index => $item ) {
				if ( is_string( $item['id'] ) ) {
					$map[ $item['id'] ]                 = ++$last_id;
					$lists[ $list_key ][ $index ]['id'] = $last_id;
				}
			}

			$id_maps[ $list_key ]  = $map;
			$last_ids[ $list_key ] = $last_id;
		}

		/*
		|--------------------------------------------------------------------
		| References + the delete rule
		|--------------------------------------------------------------------
		*/
		$names   = [];
		$final   = [];
		$removed = [];

		foreach ( array_keys( self::STAT_TYPES ) as $list_key ) {
			$names[ $list_key ]   = wp_list_pluck( $stored[ $list_key ], 'name', 'id' );
			$final[ $list_key ]   = array_map( 'absint', wp_list_pluck( $lists[ $list_key ], 'id' ) );
			$removed[ $list_key ] = array_diff( array_map( 'absint', array_keys( $names[ $list_key ] ) ), $final[ $list_key ] );
		}

		// Reference field => the list it points into.
		$ref_fields = [
			'columns_game'   => [
				'field_1' => 'columns_game',
				'field_2' => 'columns_game',
				'field_3' => 'columns_game',
			],
			'columns_season' => [
				'game_field_id' => 'columns_game',
				'field_1'       => 'columns_season',
				'field_2'       => 'columns_season',
				'field_3'       => 'columns_season',
			],
		];

		foreach ( $ref_fields as $list_key => $fields ) {
			foreach ( $lists[ $list_key ] as $index => $item ) {
				foreach ( $fields as $field => $target ) {
					if ( ! array_key_exists( $field, $item ) ) {
						continue;
					}

					$ref = $item[ $field ];

					if ( is_string( $ref ) && isset( $id_maps[ $target ][ $ref ] ) ) {
						$ref = $id_maps[ $target ][ $ref ];
					} else {
						$ref = absint( $ref );
					}

					if ( $ref && in_array( $ref, $removed[ $target ], true ) ) {
						return new WP_Error(
							'sl_stat_in_use',
							sprintf(
								/* translators: 1: stat name, 2: name of the stat that uses it. */
								__( '"%1$s" can\'t be deleted: "%2$s" uses it. Change or delete "%2$s" first.', 'sports-leagues' ),
								$names[ $target ][ $ref ] ?? $ref,
								$item['name']
							),
							[ 'status' => 400 ]
						);
					}

					$lists[ $list_key ][ $index ][ $field ] = ( $ref && in_array( $ref, $final[ $target ], true ) ) ? $ref : '';
				}
			}
		}

		$stored_game_types = wp_list_pluck( $stored['columns_game'], 'type', 'id' );
		$removed_entered   = array_filter(
			$removed['columns_game'],
			function ( $stat_id ) use ( $stored_game_types ) {
				return in_array( $stored_game_types[ $stat_id ] ?? '', [ 'simple', 'time' ], true );
			}
		);

		foreach ( $this->get_stat_ids_with_data( $removed_entered ) as $stat_id ) {
			return new WP_Error(
				'sl_stat_has_data',
				sprintf(
					/* translators: %s: stat name. */
					__( '"%s" can\'t be deleted: games have data for it. Hide it instead.', 'sports-leagues' ),
					$names['columns_game'][ $stat_id ] ?? $stat_id
				),
				[ 'status' => 400 ]
			);
		}

		foreach ( array_keys( self::STAT_TYPES ) as $list_key ) {
			if ( isset( $posted[ $list_key ] ) && is_array( $posted[ $list_key ] ) ) {
				$output[ $list_key ]              = $lists[ $list_key ];
				$output[ $list_key . '_last_id' ] = $last_ids[ $list_key ];
			}
		}

		return $output;
	}

	/**
	 * One posted game or season stat, sanitized. References stay raw here (resolved by the caller).
	 *
	 * @since 0.15.0
	 *
	 * @param array      $item      Posted stat.
	 * @param int|string $stat_id   Stored ID, or the posted "new-…" ID.
	 * @param string     $type      Stat type (stored type for a saved stat).
	 * @param string[]   $group_ids Stat group IDs after this save.
	 *
	 * @return array
	 */
	private static function sanitize_stat_item( array $item, $stat_id, string $type, array $group_ids ): array {

		$enum = static function ( $value, array $allowed ): string {
			$value = is_scalar( $value ) ? (string) $value : '';

			return in_array( $value, $allowed, true ) ? $value : '';
		};

		$ref = static function ( $value ) {
			if ( is_string( $value ) && preg_match( '/^new-[a-z0-9-]+$/i', $value ) ) {
				return $value;
			}

			return absint( is_scalar( $value ) ? $value : 0 );
		};

		$clean = [];

		// Keys this screen doesn't know (a future or add-on field) are kept as plain text.
		foreach ( $item as $key => $value ) {
			if ( is_string( $key ) && is_scalar( $value ) ) {
				$clean[ sanitize_key( $key ) ] = self::stat_text( $value );
			}
		}

		$clean['type']       = $type;
		$clean['name']       = self::stat_text( $item['name'] ?? '' );
		$clean['abbr']       = self::stat_text( $item['abbr'] ?? '' );
		$clean['visibility'] = 'hidden' === ( $item['visibility'] ?? '' ) ? 'hidden' : '';
		$clean['groups']     = array_values( array_intersect( array_unique( array_map( [ __CLASS__, 'stat_text' ], (array) ( $item['groups'] ?? [] ) ) ), $group_ids ) );
		$clean['id']         = $stat_id;

		// Prefix, postfix and separator keep their spaces ("7 - 15", " %").
		foreach ( [ 'prefix', 'postfix', 'separator' ] as $key ) {
			if ( array_key_exists( $key, $item ) ) {
				$clean[ $key ] = self::stat_affix( $item[ $key ] );
			}
		}

		if ( array_key_exists( 'digits', $item ) ) {
			$digits          = min( 4, absint( is_scalar( $item['digits'] ) ? $item['digits'] : 0 ) );
			$clean['digits'] = $digits ? (string) $digits : '';
		}

		if ( array_key_exists( 'calc', $item ) ) {
			$clean['calc'] = $enum( $item['calc'], [ 'sum', 'difference', 'ratio', 'ratio_pr' ] );
		}

		if ( array_key_exists( 'result', $item ) ) {
			$clean['result'] = $enum( $item['result'], [ 'sum', 'average', 'min', 'max' ] );
		}

		foreach ( [ 'field_1', 'field_2', 'field_3', 'game_field_id' ] as $key ) {
			if ( array_key_exists( $key, $item ) ) {
				$clean[ $key ] = $ref( $item[ $key ] );
			}
		}

		return $clean;
	}

	/**
	 * Column header of a player stat on the site: its short name, or its name when it has none
	 * (SL-BUG-064 - neither the Stats tab nor the old editor requires a short name).
	 *
	 * @since 0.15.0
	 *
	 * @param object|array $column Stat column (`columns_game` / `columns_season` item).
	 *
	 * @return string Unescaped label.
	 */
	public static function column_label( $column ): string {
		$column = (array) $column;
		$abbr   = trim( (string) ( $column['abbr'] ?? '' ) );

		return '' !== $abbr ? $abbr : (string) ( $column['name'] ?? '' );
	}

	/**
	 * Plain one-line text of a posted stat value.
	 *
	 * @since 0.15.0
	 *
	 * @param mixed $value Posted value.
	 *
	 * @return string
	 */
	public static function stat_text( $value ): string {
		return is_scalar( $value ) ? trim( sanitize_text_field( (string) $value ) ) : '';
	}

	/**
	 * Prefix / postfix / separator: tags and line breaks removed, spaces kept, 20 characters at most.
	 *
	 * @since 0.15.0
	 *
	 * @param mixed $value Posted value.
	 *
	 * @return string
	 */
	private static function stat_affix( $value ): string {
		// wp_strip_all_tags() without its trim().
		$value = is_scalar( $value ) ? preg_replace( '@<(script|style)[^>]*?>.*?</\\1>@si', '', (string) $value ) : '';
		$value = wp_check_invalid_utf8( strip_tags( $value ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions.strip_tags_strip_tags -- wp_strip_all_tags() trims; affixes keep their spaces.

		return mb_substr( str_replace( [ "\r", "\n", "\t" ], ' ', $value ), 0, 20 );
	}

	/**
	 * Save checked player stat options (from sanitize_stat_options()) and add the table
	 * columns new entered stats need.
	 *
	 * @since 0.15.0
	 *
	 * @param array $options Option values.
	 */
	public function save_stat_options( array $options ): void {

		// Autoload as before 0.15: season stats are read on most player pages.
		$autoload = [
			'stat_groups'            => false,
			'columns_game'           => false,
			'columns_game_last_id'   => false,
			'columns_season'         => true,
			'columns_season_last_id' => false,
		];

		foreach ( $autoload as $key => $autoload_option ) {
			if ( ! array_key_exists( $key, $options ) ) {
				continue;
			}

			$value = is_array( $options[ $key ] ) ? wp_json_encode( $options[ $key ] ) : absint( $options[ $key ] );

			update_option( 'sl_' . $key, $value, $autoload_option );
		}

		foreach ( $this->check_player_stats_db_sync_needed() as $stat_column_to_create ) {
			$this->create_stat_column_in_players_table( $stat_column_to_create );
		}
	}

	/**
	 * Game stats whose column in the player statistics table holds a value in any row.
	 *
	 * @since 0.15.0
	 *
	 * @param int[] $stat_ids Game stat IDs to check.
	 *
	 * @return int[]
	 */
	public function get_stat_ids_with_data( array $stat_ids ): array {
		global $wpdb;

		$columns = $this->get_player_db_stat_ids();
		$output  = [];

		foreach ( array_unique( array_map( 'absint', $stat_ids ) ) as $stat_id ) {
			if ( ! $stat_id || ! in_array( $stat_id, $columns, true ) ) {
				continue;
			}

			// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
			if ( $wpdb->get_var( $wpdb->prepare( 'SELECT 1 FROM %i WHERE %i <> %s LIMIT 1', $wpdb->prefix . 'sl_player_statistics', 'c_id__' . $stat_id, '' ) ) ) {
				$output[] = $stat_id;
			}
		}

		return $output;
	}

	/**
	 * Prepare player stats template data.
	 *
	 * Consolidates all data preparation logic for player stats templates,
	 * including fetching stats columns, game permalinks, and team data.
	 *
	 * @param object $data Template data object with player_id and season_id
	 *
	 * @return object|false Prepared template data object or false on error
	 * @since 0.14.0
	 */
	public function prepare_player_stats_template_data( $data ) {
		// Parse and validate input data
		$data = (object) wp_parse_args(
			$data,
			[
				'season_id' => '',
				'player_id' => '',
			]
		);

		// Get and validate stats columns
		$stats_columns = json_decode( get_option( 'sl_columns_game' ) );

		if ( empty( $stats_columns ) ) {
			return false;
		}

		// Get stat groups
		$stat_groups = get_option( 'sl_stat_groups' ) ? json_decode( get_option( 'sl_stat_groups' ) ) : '';

		// Get player stats
		$player_stats = $this->get_player_stats( $data->player_id, $data->season_id );

		// Prepare game permalinks (batch fetch for performance)
		$game_permalinks = [];

		if ( 'no' !== Sports_Leagues_Customizer::get_value( 'player', 'link_to_the_game_player_stats' ) ) {
			$game_ids = [];

			if ( ! empty( $stat_groups ) ) {
				// For grouped stats (v0/main template)
				$player_stats_grouped = $this->get_player_stats_grouped( $player_stats, $data );

				if ( ! empty( $player_stats_grouped ) && is_array( $player_stats_grouped ) ) {
					foreach ( $player_stats_grouped as $team_data ) {
						foreach ( $team_data as $stat_group_data ) {
							$game_ids = array_merge( $game_ids, array_keys( $stat_group_data ) );
						}
					}
				}
			} else {
				// For non-grouped stats (v1/v2 templates)
				if ( ! empty( $player_stats ) && is_array( $player_stats ) ) {
					foreach ( $player_stats as $team_data ) {
						$game_ids = array_merge( $game_ids, array_keys( $team_data ) );
					}
				}
			}

			if ( ! empty( $game_ids ) ) {
				$game_permalinks = sports_leagues()->game->get_permalinks_by_ids( $game_ids );
			}
		}

		// Prepare team data (batch fetch to avoid N+1 queries)
		$team_ids = ! empty( $player_stats ) ? array_keys( $player_stats ) : [];
		$teams_data = [];

		if ( ! empty( $team_ids ) ) {
			foreach ( $team_ids as $team_id ) {
				$teams_data[ $team_id ] = sports_leagues()->team->get_team_by_id( $team_id );
			}
		}

		// Return consolidated data object
		return (object) [
			'stats_columns'        => $stats_columns,
			'stat_groups'          => $stat_groups,
			'player_stats'         => $player_stats,
			'player_stats_grouped' => ! empty( $stat_groups ) ? $this->get_player_stats_grouped( $player_stats, $data ) : [],
			'game_permalinks'      => $game_permalinks,
			'teams_data'           => $teams_data,
			'custom_date_format'   => sports_leagues()->get_option_value( 'custom_game_date_format' ),
			'stats_class'          => 'yes' === Sports_Leagues_Customizer::get_value( 'general', 'stats_text_monospace' ) ? ' anwp-text-monospace ' : 'anwp-text-sm',
		];
	}
}
