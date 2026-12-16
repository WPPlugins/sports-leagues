<?php
/**
 * The players of a team over a season ( 0.15.0 step 7.7b2 ): the Player Stats tables of the classic team page and
 * of LB2's team / tournament blocks.
 *
 * Moved from Premium's Sports_Leagues_Premium_LB_Team_Players ( LB2 slice 6d.2 ), whose names now delegate here;
 * its Top Players boards stay in Premium and read these sums. ONE row-level read per team + season ( every
 * finished, dated stats row the team's players have FOR the team; friendlies kept - the LB2 rule ), folded here
 * by player, then filtered by stage. Values come from the season columns ( `sl_columns_season` ) through
 * Sports_Leagues_Season_Stats::sum_games() / get_column_value(): no SQL SUMs, so "mm:ss" values add up as clock
 * time and a `result=max` column ( NFL "Lng" ) stays the game high ( team-design.md decisions 8 + 9 ).
 *
 * Tables: basketball = one table from the sport preset ( GP MIN PTS REB AST STL BLK TO FG% 3P% FT% +/- by
 * season-column name; MIN from the minutes game stat - sl-nba has no Minutes season column ); else one table per
 * Sport Setup stat group with values ( its visible columns; a player is listed in a group he has values in ),
 * else one table of every visible column.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Team Player Stats data.
 */
class Sports_Leagues_Team_Player_Stats {

	/**
	 * Column key of the synthetic minutes column ( not a season column id ).
	 */
	const MINUTES_KEY = '_min';

	/**
	 * Table rows shown before "Show all".
	 */
	const SHOWN = 15;

	/**
	 * Table rows shown before "Show all" on phones.
	 */
	const SHOWN_PHONE = 10;

	/**
	 * Request memo.
	 *
	 * @var array
	 */
	private static $memo = [];

	/**
	 * Drop the request memo ( scenarios between fixture writes ).
	 *
	 * @return void
	 */
	public static function reset(): void {
		self::$memo = [];
	}

	/**
	 * Every finished, dated stats row the team's players have for the team in a season, by player.
	 *
	 * @param int $team_id   Team post ID.
	 * @param int $season_id Season term ID.
	 *
	 * @return array player_id => array[] { game_id, stage_id, played ( 0 | 1 ), stats: { game stat id: value } },
	 *               players by ID.
	 */
	public static function get_season_rows( int $team_id, int $season_id ): array {

		if ( ! $team_id || ! $season_id ) {
			return [];
		}

		$key = 'rows|' . $team_id . '|' . $season_id;

		if ( array_key_exists( $key, self::$memo ) ) {
			return self::$memo[ $key ];
		}

		global $wpdb;

		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT s.*, g.stage_id
				FROM {$wpdb->prefix}sl_player_statistics AS s
				INNER JOIN {$wpdb->prefix}sl_games AS g ON g.game_id = s.game_id
				WHERE s.team_id = %d AND g.season_id = %d AND g.finished = 1 AND g.kickoff > '0000-00-00 00:00:00' AND s.player_id > 0
				ORDER BY s.player_id ASC, g.kickoff ASC, g.game_id ASC",
				$team_id,
				$season_id
			),
			ARRAY_A
		) ?: [];

		$output = [];

		foreach ( $rows as $row ) {
			$stats = [];

			foreach ( $row as $column => $value ) {
				if ( str_starts_with( $column, 'c_id__' ) && '0' !== substr( $column, 6 ) && null !== $value && '' !== (string) $value ) {
					$stats[ absint( substr( $column, 6 ) ) ] = (string) $value;
				}
			}

			// Same played rule as the LB2 player page ( LB_Player_Data::get_games() ). `c_id__0` is NOT NULL DEFAULT 1 on
			// every dev site ( sl-nfl: 77,950 rows, all 1 ), so the `?? 1` only covers a table without the column.
			$output[ absint( $row['player_id'] ) ][] = [
				'game_id'  => absint( $row['game_id'] ),
				'stage_id' => absint( $row['stage_id'] ),
				'played'   => absint( $row['c_id__0'] ?? 1 ) ? 1 : 0,
				'stats'    => $stats,
			];
		}

		self::$memo[ $key ] = $output;

		return $output;
	}

	/**
	 * Sums per player in a scope ( players with 1+ game played ), plus the team's games with player stats.
	 *
	 * @param int $team_id   Team post ID.
	 * @param int $season_id Season term ID.
	 * @param int $stage_id  Stage ID ( 0 = every stage ).
	 *
	 * @return array { games: int, players: player_id => sum_games() result }
	 */
	public static function get_scope_sums( int $team_id, int $season_id, int $stage_id ): array {

		$key = 'sums|' . $team_id . '|' . $season_id . '|' . $stage_id;

		if ( array_key_exists( $key, self::$memo ) ) {
			return self::$memo[ $key ];
		}

		$output = [
			'games'   => 0,
			'players' => [],
		];
		$games  = [];

		foreach ( self::get_season_rows( $team_id, $season_id ) as $player_id => $rows ) {
			$scoped = [];

			foreach ( $rows as $row ) {
				if ( ! $stage_id || $row['stage_id'] === $stage_id ) {
					$scoped[]                 = $row;
					$games[ $row['game_id'] ] = true;
				}
			}

			$sums = Sports_Leagues_Season_Stats::sum_games( $scoped );

			if ( $sums[0] > 0 ) {
				$output['players'][ $player_id ] = $sums;
			}
		}

		$output['games']    = count( $games );
		self::$memo[ $key ] = $output;

		return $output;
	}

	/**
	 * The played ( Games Played ) column.
	 *
	 * @param array[] $columns Season columns by id.
	 *
	 * @return int Column id, 0 = none.
	 */
	private static function find_played_column( array $columns ): int {

		foreach ( $columns as $column_id => $column ) {
			if ( 'played' === ( $column['type'] ?? '' ) ) {
				return $column_id;
			}
		}

		return 0;
	}

	/**
	 * A column holds a value of any player in the sums ( the played column always does ).
	 *
	 * @param array $column  Season column.
	 * @param array $players player_id => sums.
	 *
	 * @return bool
	 */
	public static function column_has_values( array $column, array $players ): bool {

		if ( 'played' === ( $column['type'] ?? '' ) ) {
			return true;
		}

		foreach ( $players as $sums ) {
			if ( Sports_Leagues_Season_Stats::has_value( $sums, $column ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * Player Stats tables of a scope ( see the class doc ).
	 *
	 * @param int $team_id   Team post ID.
	 * @param int $season_id Season term ID.
	 * @param int $stage_id  Stage ID ( 0 = every stage ).
	 *
	 * @return array[] Each { key, name ( '' for a single table ), columns: array[] { key ( column id or `_min` ), label,
	 *                 name ( full, for the header title ), played ( bool ) }, players: int[] ( listed players ), sort ( index of
	 *                 the default sort column ) }; [] when no player has a game in the scope.
	 */
	public static function get_tables( int $team_id, int $season_id, int $stage_id ): array {
		return self::build_tables( self::get_scope_sums( $team_id, $season_id, $stage_id )['players'] );
	}

	/**
	 * Player Stats tables of a set of player sums ( a team's scope, or a tournament stage - LB2's tournament block ).
	 *
	 * @param array $players player_id => sum_games() result.
	 *
	 * @return array[] See get_tables().
	 */
	public static function build_tables( array $players ): array {

		if ( empty( $players ) ) {
			return [];
		}

		$season_columns = Sports_Leagues_Season_Stats::get_group_columns( '' );
		$tables         = [];

		$preset = Sports_Leagues_Sport_Preset::match_stat_ids( 'season_table', $season_columns );

		if ( $preset ) {
			$columns = [];
			$played  = self::find_played_column( $season_columns );
			$minutes = Sports_Leagues_Season_Stats::get_minutes_stat();

			if ( $played ) {
				$columns[] = $played;
			}

			if ( $minutes && self::players_have_stat( $minutes, $players ) ) {
				$columns[] = self::MINUTES_KEY;
			}

			foreach ( $preset as $column_id ) {
				if ( self::column_has_values( $season_columns[ $column_id ], $players ) ) {
					$columns[] = $column_id;
				}
			}

			// A renamed Sport Setup matches too little of the preset: every visible column instead.
			if ( count( $columns ) >= 4 ) {
				$tables[] = self::build_table( 'all', '', $columns, array_keys( $players ), $season_columns );
			}
		}

		if ( empty( $tables ) ) {
			$groups = Sports_Leagues_Season_Stats::get_stat_group_config();

			foreach ( $groups ?: [ [ 'id' => '', 'name' => '' ] ] as $group ) {
				$group_columns = Sports_Leagues_Season_Stats::get_group_columns( $group['id'] );
				$columns       = [];
				$listed        = [];

				foreach ( $group_columns as $column_id => $column ) {
					if ( self::column_has_values( $column, $players ) ) {
						$columns[] = $column_id;
					}
				}

				// A player is listed in a group he has a value in ( the played column alone doesn't count with 2+ groups;
				// in the one table it does, so a goalie with only GP is listed - SL-BUG-131 ).
				foreach ( $players as $player_id => $sums ) {
					foreach ( $columns as $column_id ) {
						$is_played = 'played' === ( $group_columns[ $column_id ]['type'] ?? '' );

						if ( $is_played ? ( count( $groups ) < 2 && $sums[0] > 0 ) : Sports_Leagues_Season_Stats::has_value( $sums, $group_columns[ $column_id ] ) ) {
							$listed[] = $player_id;
							break;
						}
					}
				}

				if ( $listed ) {
					$tables[] = self::build_table( '' === $group['id'] ? 'all' : 'g' . md5( $group['id'] ), count( $groups ) > 1 ? $group['name'] : '', $columns, $listed, $season_columns );
				}
			}
		}

		return $tables;
	}

	/**
	 * A player has a value of a game stat in the sums.
	 *
	 * @param int   $stat_id Game stat id.
	 * @param array $players player_id => sums.
	 *
	 * @return bool
	 */
	private static function players_have_stat( int $stat_id, array $players ): bool {

		foreach ( $players as $sums ) {
			if ( isset( $sums[ $stat_id ] ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * One table: its columns with labels and the default sort column ( "Points", else the first sport preset
	 * board column in it, else the first counting column ).
	 *
	 * @param string  $key            Pane key.
	 * @param string  $name           Group name ( '' = single table ).
	 * @param array   $column_keys    Column ids / `_min`, in order.
	 * @param int[]   $players        Listed player ids.
	 * @param array[] $season_columns Visible season columns by id.
	 *
	 * @return array
	 */
	private static function build_table( string $key, string $name, array $column_keys, array $players, array $season_columns ): array {

		$columns    = [];
		$sort       = -1;
		$rank       = PHP_INT_MAX;
		$candidates = [];
		$prefer     = [];

		foreach ( $column_keys as $column_key ) {
			if ( isset( $season_columns[ $column_key ] ) && 'played' !== ( $season_columns[ $column_key ]['type'] ?? '' ) ) {
				$candidates[ $column_key ] = $season_columns[ $column_key ];

				if ( ! $prefer && 'points' === strtolower( trim( (string) ( $season_columns[ $column_key ]['name'] ?? '' ) ) ) ) {
					$prefer[] = $column_key;
				}
			}
		}

		$prefer = array_merge( $prefer, Sports_Leagues_Sport_Preset::match_stat_ids( 'boards', $candidates ) );

		foreach ( $column_keys as $index => $column_key ) {
			if ( self::MINUTES_KEY === $column_key ) {
				$columns[] = [
					'key'    => self::MINUTES_KEY,
					'label'  => _x( 'MIN', 'minutes played, table header', 'sports-leagues' ),
					'name'   => __( 'Minutes', 'sports-leagues' ),
					'played' => false,
				];

				continue;
			}

			$column    = $season_columns[ $column_key ] ?? [];
			$col_name  = trim( (string) ( $column['name'] ?? '' ) );
			$is_played = 'played' === ( $column['type'] ?? '' );
			$columns[] = [
				'key'    => $column_key,
				'label'  => trim( (string) ( $column['abbr'] ?? '' ) ) ?: $col_name,
				'name'   => $col_name,
				'played' => $is_played,
			];

			if ( $is_played ) {
				continue;
			}

			$found = array_search( $column_key, $prefer, true );

			if ( false !== $found && $found < $rank ) {
				$rank = $found;
				$sort = $index;
			}

			if ( -1 === $sort && PHP_INT_MAX === $rank ) {
				$sort = $index;
			}
		}

		return [
			'key'     => $key,
			'name'    => $name,
			'columns' => $columns,
			'players' => $players,
			'sort'    => max( 0, $sort ),
		];
	}

	/**
	 * A cell of a table: the value of a column ( or of the minutes stat ) from a player's sums.
	 *
	 * @param array      $sums       sum_games() result.
	 * @param int|string $column_key Season column id or `_min`.
	 * @param string     $mode       `per_game` or `totals`.
	 *
	 * @return array { raw ( float|null ), text }
	 */
	public static function get_cell( array $sums, $column_key, string $mode ): array {

		if ( self::MINUTES_KEY === $column_key ) {
			$stat = Sports_Leagues_Season_Stats::get_minutes_stat();

			if ( ! $stat || ! isset( $sums[ $stat ] ) ) {
				return [
					'raw'  => null,
					'text' => '-',
				];
			}

			// "mm:ss" values were summed as seconds; plain values are minutes.
			$minutes = empty( $sums['clock'][ $stat ] ) ? (float) $sums[ $stat ] : $sums[ $stat ] / 60;

			if ( 'per_game' === $mode ) {
				$minutes = $sums[0] ? $minutes / $sums[0] : 0.0;
			}

			return [
				'raw'  => $minutes,
				'text' => number_format_i18n( $minutes, 'per_game' === $mode ? 1 : 0 ),
			];
		}

		$column = Sports_Leagues_Season_Stats::get_season_columns()[ absint( $column_key ) ] ?? null;

		if ( ! $column ) {
			return [
				'raw'  => null,
				'text' => '-',
			];
		}

		if ( 'played' !== ( $column['type'] ?? '' ) && ! Sports_Leagues_Season_Stats::has_value( $sums, $column ) ) {
			return [
				'raw'  => null,
				'text' => '-',
			];
		}

		$value = Sports_Leagues_Season_Stats::get_column_value( $sums, $column, $mode );
		$text  = $value['text'];

		if ( null !== $value['raw'] ) {
			// A ratio keeps one decimal at least ( sl-nba stores 0 digits: FG% "47" for 46.9 - board 21 shows 46.9 ).
			if ( $value['is_pct'] && ! absint( $column['digits'] ?? 0 ) ) {
				$text = (string) ( $column['prefix'] ?? '' ) . number_format_i18n( $value['raw'], 1 ) . (string) ( $column['postfix'] ?? '' );
			}

			// Plus / minus carries its sign ( board 21: "+0.5" ).
			if ( '+/-' === trim( (string) ( $column['abbr'] ?? '' ) ) && $value['raw'] > 0 ) {
				$text = '+' . $text;
			}
		}

		return [
			'raw'  => $value['raw'],
			'text' => $text,
		];
	}

	/**
	 * The players a Player Stats table or a leaderboard lists: short name ( else the title ), link ( published only ),
	 * position abbreviation and whether he left the team during the season.
	 *
	 * @param int[] $ids       Player post IDs.
	 * @param int   $team_id   Team post ID.
	 * @param int   $season_id Season term ID.
	 *
	 * @return array player_id => { name, link, pos, left }
	 */
	public static function get_people( array $ids, int $team_id, int $season_id ): array {

		if ( empty( $ids ) ) {
			return [];
		}

		_prime_post_caches( $ids, false, true );

		$squad     = Sports_Leagues_Team_Sections::get_season_squad( $team_id, $season_id );
		$positions = Sports_Leagues_Game_Sections::get_position_abbr_map();
		$output    = [];

		foreach ( $ids as $player_id ) {
			$post = get_post( $player_id );

			if ( ! $post instanceof WP_Post ) {
				continue;
			}

			$short    = trim( (string) get_post_meta( $player_id, '_sl_short_name', true ) );
			$position = get_post_meta( $player_id, '_sl_position', true );
			$position = is_scalar( $position ) ? (string) $position : '';

			$output[ $player_id ] = [
				'name' => '' !== $short ? $short : get_the_title( $post ),
				'link' => 'publish' === $post->post_status ? (string) get_permalink( $post ) : '',
				'pos'  => $positions[ $position ] ?? '',
				'left' => ! empty( $squad[ $player_id ]['left_team'] ),
			];
		}

		return $output;
	}

	/**
	 * Player Stats output of a scope ( board 21 / 21c ): Per game and Totals panes ( the sport's mode open ), each
	 * with the scope's tables ( one per stat group with values, or the basketball preset table ), rows sorted by
	 * the table's sort column ( high to low, a missing value last, then games played, then the name ), the rows
	 * past SHOWN ( SHOWN_PHONE on phones ) marked for "Show all". The data of core's `team/team-players-stats-table`
	 * partial, which the classic team page and LB2's Team Player Stats block both print.
	 *
	 * @param int $team_id   Team post ID.
	 * @param int $season_id Season term ID.
	 * @param int $stage_id  Stage ID ( 0 = every stage ).
	 *
	 * @return array { panes, shown, phone, labels, meta ( "24 players": the players the tables list ) }; [] when no
	 *               player has a game in the scope.
	 */
	public static function get_output( int $team_id, int $season_id, int $stage_id ): array {

		$tables = self::get_tables( $team_id, $season_id, $stage_id );

		if ( empty( $tables ) ) {
			return [];
		}

		$sums   = self::get_scope_sums( $team_id, $season_id, $stage_id )['players'];
		$people = self::get_people( array_keys( $sums ), $team_id, $season_id );
		$open   = Sports_Leagues_Season_Stats::get_value_mode( 'auto' );
		$modes  = [
			'per_game' => __( 'Per game', 'sports-leagues' ),
			'totals'   => __( 'Totals', 'sports-leagues' ),
		];
		$panes  = [];

		foreach ( $modes as $mode => $mode_label ) {
			$pane = [
				'key'    => $mode,
				'label'  => $mode_label,
				'active' => $mode === $open,
				'tables' => [],
			];

			foreach ( $tables as $index => $table ) {
				$rows = [];

				foreach ( $table['players'] as $player_id ) {
					$cells = [];

					foreach ( $table['columns'] as $column ) {
						$cells[] = self::get_cell( $sums[ $player_id ], $column['key'], $mode );
					}

					$rows[] = [
						'id'    => $player_id,
						'name'  => $people[ $player_id ]['name'] ?? '',
						'link'  => $people[ $player_id ]['link'] ?? '',
						'pos'   => $people[ $player_id ]['pos'] ?? '',
						'left'  => ! empty( $people[ $player_id ]['left'] ),
						'games' => (int) $sums[ $player_id ][0],
						'cells' => $cells,
					];
				}

				$sort = $table['sort'];

				// The sort column high to low, a missing value last; then games played, then the name.
				usort(
					$rows,
					static function ( array $a, array $b ) use ( $sort ): int {
						$a_raw = $a['cells'][ $sort ]['raw'];
						$b_raw = $b['cells'][ $sort ]['raw'];

						return [ null === $a_raw, $b_raw ?? 0, $b['games'], $a['name'] ] <=> [ null === $b_raw, $a_raw ?? 0, $a['games'], $b['name'] ];
					}
				);

				foreach ( $rows as $row_index => $row ) {
					$rows[ $row_index ]['extra'] = $row_index >= self::SHOWN ? 'all' : ( $row_index >= self::SHOWN_PHONE ? 'phone' : '' );
				}

				$count            = count( $rows );
				$pane['tables'][] = [
					'key'     => $table['key'],
					'label'   => $table['name'],
					'active'  => 0 === $index,
					'sort'    => $sort,
					'columns' => $table['columns'],
					'rows'    => $rows,
					'more'    => $count > self::SHOWN ? 'all' : ( $count > self::SHOWN_PHONE ? 'phone' : '' ),
					/* translators: %s: number of players */
					'show'    => sprintf( _n( 'Show all %s player', 'Show all %s players', $count, 'sports-leagues' ), number_format_i18n( $count ) ),
				];
			}

			$panes[] = $pane;
		}

		// Players the tables list ( a player with games but no value in any table isn't one - sl-hockey: 19 of 22 ).
		$listed = count( array_unique( array_merge( ...array_column( $tables, 'players' ) ) ) );

		return [
			'panes'  => $panes,
			'shown'  => self::SHOWN,
			'phone'  => self::SHOWN_PHONE,
			'labels' => [
				'table'     => __( 'Player statistics', 'sports-leagues' ),
				'modes'     => __( 'Values', 'sports-leagues' ),
				'groups'    => __( 'Stat groups', 'sports-leagues' ),
				'player'    => Sports_Leagues_Text::get_value( 'team__team_players_stats__player', __( 'Player', 'sports-leagues' ) ),
				'left'      => _x( 'Left', 'player left the team during the season', 'sports-leagues' ),
				'left_hint' => __( 'Left the team during the season', 'sports-leagues' ),
				'show_less' => __( 'Show fewer', 'sports-leagues' ),
			],
			/* translators: %s: number of players the tables list */
			'meta'   => sprintf( _n( '%s player', '%s players', $listed, 'sports-leagues' ), number_format_i18n( $listed ) ),
		];
	}
}
