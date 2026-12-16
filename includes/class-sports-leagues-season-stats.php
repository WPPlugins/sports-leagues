<?php
/**
 * Season stat values ( 0.15.0 step 7.7b2 ): the Sport Setup season columns ( `sl_columns_season` ) evaluated on
 * sums of game stats rows - the numbers the classic team page's Player Stats and LB2's player / team / tournament
 * blocks share.
 *
 * Moved from Premium's LB2 classes ( Sports_Leagues_Premium_LB_Player_Season, LB_Player_Data's column reads,
 * LB_Format's number helpers ), whose names now delegate here. The columns are evaluated the way core's
 * render_team_player_season_stats() does ( played / simple / time / calculated / composed; calculated and
 * composed fields point at other SEASON columns ), on sums shaped like core's get_player_total_stats_sums():
 * `0` = games played, a game stat id => its sum, `max` / `min` maps.
 *
 * Value mode ( owner pick, 2026-11-23 ): Automatic = per game for basketball ( the sport preset's sport ),
 * totals for every other or unset sport. Per game divides the summed columns by games played; a ratio, a
 * max / min and a composed column read the same in both modes.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Season stat values.
 */
class Sports_Leagues_Season_Stats {

	/**
	 * Per-request reads ( decoded Sport Setup options ).
	 *
	 * @var array
	 */
	private static $memo = [];

	/**
	 * Clears the per-request memo ( scenarios that change Sport Setup mid-request ).
	 *
	 * @return void
	 */
	public static function reset(): void {
		self::$memo = [];
	}

	/**
	 * Stat columns from Sport Setup, decoded once per request.
	 *
	 * @param string $type `game` ( sl_columns_game ) or `season` ( sl_columns_season ).
	 *
	 * @return array[] Columns as associative arrays, in the stored order.
	 */
	public static function get_columns( string $type = 'game' ): array {

		$key = 'columns|' . $type;

		if ( ! array_key_exists( $key, self::$memo ) ) {
			$stored  = get_option( 'season' === $type ? 'sl_columns_season' : 'sl_columns_game' );
			$decoded = is_string( $stored ) && '' !== $stored ? json_decode( $stored, true ) : null;

			self::$memo[ $key ] = array_values( array_filter( is_array( $decoded ) ? $decoded : [], 'is_array' ) );
		}

		return self::$memo[ $key ];
	}

	/**
	 * Sport Setup stat groups, decoded once per request.
	 *
	 * @return array[] Each: { id ( string ), name, roles ( string[] ) }.
	 */
	public static function get_stat_group_config(): array {

		$key = 'group_config';

		if ( ! array_key_exists( $key, self::$memo ) ) {
			$stored  = get_option( 'sl_stat_groups' );
			$decoded = is_string( $stored ) && '' !== $stored ? json_decode( $stored, true ) : null;
			$groups  = [];

			foreach ( is_array( $decoded ) ? $decoded : [] as $group ) {
				if ( ! is_array( $group ) || ! isset( $group['id'] ) || ! is_scalar( $group['id'] ) || '' === (string) $group['id'] ) {
					continue;
				}

				$groups[] = [
					'id'    => (string) $group['id'],
					'name'  => is_scalar( $group['name'] ?? null ) ? (string) $group['name'] : '',
					'roles' => array_map( 'strval', array_filter( (array) ( $group['roles'] ?? [] ), 'is_scalar' ) ),
				];
			}

			self::$memo[ $key ] = $groups;
		}

		return self::$memo[ $key ];
	}

	/**
	 * A stat value as a number: "49.4%", "1,204", "-5" and "33:12" ( seconds ) read; other text is null.
	 *
	 * @param string $value Value as stored.
	 *
	 * @return float|null
	 */
	public static function parse_stat_number( string $value ) {

		$value = str_replace( [ ',', '%', ' ' ], '', trim( $value ) );

		if ( preg_match( '/^(\d+):([0-5]\d)$/', $value, $time ) ) {
			return (float) ( absint( $time[1] ) * 60 + absint( $time[2] ) );
		}

		return is_numeric( $value ) ? (float) $value : null;
	}

	/**
	 * A summed minutes column in the shape its values are stored in: "240:00" when they are "mm:ss",
	 * else the plain sum.
	 *
	 * @param float $sum   Summed value ( seconds for "mm:ss" values ).
	 * @param bool  $clock The values were "mm:ss".
	 *
	 * @return string
	 */
	public static function format_total_time( float $sum, bool $clock ): string {

		if ( $clock ) {
			return sprintf( '%d:%02d', (int) floor( $sum / 60 ), (int) $sum % 60 );
		}

		return (string) ( 0.0 === fmod( $sum, 1.0 ) ? (int) $sum : $sum );
	}

	/**
	 * The value mode of a block: `per_game` or `totals`.
	 *
	 * @param mixed $option Block option `values` ( auto | per_game | totals ).
	 *
	 * @return string
	 */
	public static function get_value_mode( $option ): string {

		$option = is_scalar( $option ) ? (string) $option : 'auto';

		if ( in_array( $option, [ 'per_game', 'totals' ], true ) ) {
			return $option;
		}

		return 'basketball' === Sports_Leagues_Sport_Preset::get_sport() ? 'per_game' : 'totals';
	}

	/**
	 * Season columns by id ( Sport Setup order kept ).
	 *
	 * @return array[]
	 */
	public static function get_season_columns(): array {

		$columns = [];

		foreach ( self::get_columns( 'season' ) as $column ) {
			if ( isset( $column['id'] ) && absint( $column['id'] ) ) {
				$columns[ absint( $column['id'] ) ] = $column;
			}
		}

		return $columns;
	}

	/**
	 * Visible season columns of a stat group ( '' = every visible column: Sport Setup has no stat groups ).
	 *
	 * @param string $group_id Stat group id.
	 *
	 * @return array[] Keyed by column id.
	 */
	public static function get_group_columns( string $group_id ): array {

		$output = [];

		foreach ( self::get_season_columns() as $column_id => $column ) {
			if ( 'hidden' === ( $column['visibility'] ?? '' ) ) {
				continue;
			}

			if ( '' === $group_id || in_array( $group_id, array_map( 'strval', (array) ( $column['groups'] ?? [] ) ), true ) ) {
				$output[ $column_id ] = $column;
			}
		}

		return $output;
	}

	/**
	 * Sums of a set of game rows, in core's shape ( get_player_total_stats_sums() ): `0` = games played,
	 * game stat id => sum, `max` / `min` => stat id => the game high / low, `clock` => stat id => true when its
	 * values were "mm:ss" ( summed as seconds ).
	 *
	 * @param array[] $games Rows, each { played ( 0 | 1 ), stats: { game stat id: stored value } }.
	 *
	 * @return array
	 */
	public static function sum_games( array $games ): array {

		$sums = [
			0       => 0,
			'max'   => [],
			'min'   => [],
			'clock' => [],
		];

		foreach ( $games as $game ) {
			$sums[0] += $game['played'];

			foreach ( $game['stats'] as $stat_id => $value ) {
				$number = self::parse_stat_number( $value );

				if ( null === $number ) {
					continue;
				}

				if ( str_contains( $value, ':' ) ) {
					$sums['clock'][ $stat_id ] = true;
				}

				$sums[ $stat_id ]         = ( $sums[ $stat_id ] ?? 0 ) + $number;
				$sums['max'][ $stat_id ] = isset( $sums['max'][ $stat_id ] ) ? max( $sums['max'][ $stat_id ], $number ) : $number;
				$sums['min'][ $stat_id ] = isset( $sums['min'][ $stat_id ] ) ? min( $sums['min'][ $stat_id ], $number ) : $number;
			}
		}

		return $sums;
	}

	/**
	 * A season column's value from sums.
	 *
	 * @param array  $sums      sum_games() result.
	 * @param array  $column    Season column.
	 * @param string $mode      `per_game` or `totals`.
	 * @param int    $depth     Recursion guard for calculated / composed fields.
	 *
	 * @return array { raw ( float|null - null = no value ), text ( number with prefix / postfix; '-' = none ),
	 *               number ( formatted, no affixes ), postfix, is_pct ( a ratio column ), per_game ( the value was divided ) }
	 */
	public static function get_column_value( array $sums, array $column, string $mode, int $depth = 0 ): array {

		$type     = (string) ( $column['type'] ?? '' );
		$played   = (float) ( $sums[0] ?? 0 );
		$digits   = absint( $column['digits'] ?? 0 );
		$per_game = false;
		$raw      = null;
		$text     = null;

		switch ( $type ) {
			case 'played':
				$raw    = $played;
				$digits = 0;
				break;

			case 'simple':
			case 'time':
				$field = absint( $column['game_field_id'] ?? 0 );

				if ( ! $field || ! isset( $sums[ $field ] ) ) {
					$raw = 0.0;
					break;
				}

				$result = (string) ( $column['result'] ?? 'sum' );

				if ( 'max' === $result || 'min' === $result ) {
					$raw = (float) ( $sums[ $result ][ $field ] ?? 0 );
				} elseif ( 'average' === $result ) {
					$raw = $played ? $sums[ $field ] / $played : 0.0;
				} else {
					$raw = (float) $sums[ $field ];

					if ( 'per_game' === $mode ) {
						$raw      = $played ? $raw / $played : 0.0;
						$per_game = true;
					}
				}

				// "mm:ss" values only: a time column storing plain minutes ( "35" ) reads as a number, not "0:35".
				if ( ! empty( $sums['clock'][ $field ] ) ) {
					$text = self::format_total_time( round( $raw ), true );
				}

				break;

			case 'calculated':
				$calc   = (string) ( $column['calc'] ?? '' );
				$fields = [];

				foreach ( [ 'field_1', 'field_2' ] as $key ) {
					$ref           = self::get_season_columns()[ absint( $column[ $key ] ?? 0 ) ] ?? null;
					$fields[ $key ] = ( $ref && $depth < 3 ) ? self::get_column_value( $sums, $ref, 'totals', $depth + 1 )['raw'] : null;
				}

				$field_1 = (float) ( $fields['field_1'] ?? 0 );
				$field_2 = (float) ( $fields['field_2'] ?? 0 );

				if ( 'ratio' === $calc || 'ratio_pr' === $calc ) {
					$raw = $field_2 ? $field_1 / $field_2 * ( 'ratio_pr' === $calc ? 100 : 1 ) : null;
				} else {
					$raw = 'difference' === $calc ? $field_1 - $field_2 : $field_1 + $field_2;

					if ( 'per_game' === $mode ) {
						$raw      = $played ? $raw / $played : 0.0;
						$per_game = true;
					}
				}

				break;

			case 'composed':
				$parts = [];

				foreach ( [ 'field_1', 'field_2', 'field_3' ] as $key ) {
					$ref = self::get_season_columns()[ absint( $column[ $key ] ?? 0 ) ] ?? null;

					if ( $ref && $depth < 3 ) {
						$part    = self::get_column_value( $sums, $ref, 'totals', $depth + 1 );
						$parts[] = $part['number'];
					}
				}

				$text = $parts ? implode( (string) ( $column['separator'] ?? '' ) ?: '-', $parts ) : '';
				break;
		}

		if ( $per_game ) {
			$digits = max( 1, $digits );
		}

		$number = $text ?? ( null === $raw ? '-' : number_format_i18n( $raw, $digits ) );
		$affix  = null !== $raw && 'composed' !== $type && 'played' !== $type;

		return [
			'raw'      => $raw,
			'number'   => $number,
			'postfix'  => $affix ? (string) ( $column['postfix'] ?? '' ) : '',
			'text'     => $affix ? (string) ( $column['prefix'] ?? '' ) . $number . (string) ( $column['postfix'] ?? '' ) : $number,
			'is_pct'   => 'calculated' === $type && in_array( (string) ( $column['calc'] ?? '' ), [ 'ratio', 'ratio_pr' ], true ),
			'per_game' => $per_game,
		];
	}

	/**
	 * A column holds one of his values in the sums ( a calculated / composed column: one of its fields does ).
	 *
	 * @param array $sums   sum_games() result.
	 * @param array $column Season column.
	 * @param int   $depth  Recursion guard.
	 *
	 * @return bool
	 */
	public static function has_value( array $sums, array $column, int $depth = 0 ): bool {

		$type = (string) ( $column['type'] ?? '' );

		if ( 'simple' === $type || 'time' === $type ) {
			return isset( $sums[ absint( $column['game_field_id'] ?? 0 ) ] );
		}

		if ( ( 'calculated' === $type || 'composed' === $type ) && $depth < 3 ) {
			foreach ( [ 'field_1', 'field_2', 'field_3' ] as $key ) {
				$ref = self::get_season_columns()[ absint( $column[ $key ] ?? 0 ) ] ?? null;

				if ( $ref && self::has_value( $sums, $ref, $depth + 1 ) ) {
					return true;
				}
			}
		}

		return false;
	}

	/**
	 * The minutes game stat: a time column, else a simple one named min / mins / minutes ( NBA imports store
	 * "29:00" in a simple column ). 0 = the sport has none.
	 *
	 * @return int Game stat id.
	 */
	public static function get_minutes_stat(): int {

		foreach ( self::get_columns( 'game' ) as $column ) {
			$type = (string) ( $column['type'] ?? '' );

			if ( 'time' === $type || ( 'simple' === $type && ( preg_match( '/^(min|mins|minutes?)$/i', trim( (string) ( $column['abbr'] ?? '' ) ) ) || preg_match( '/^(min|mins|minutes?)$/i', trim( (string) ( $column['name'] ?? '' ) ) ) ) ) ) {
				return absint( $column['id'] ?? 0 );
			}
		}

		return 0;
	}

	/**
	 * A player's Season Statistics tables ( the player page section, LB2's Season Statistics block ): a row per
	 * team and stage ( teams oldest first, stages in tournament order ), a Total row with 2+ rows, a table per
	 * stat group. Moved from Sports_Leagues_Premium_LB_Player::get_season_stats_tables() ( 7.8a ).
	 *
	 * @param int     $player_id Player post ID.
	 * @param int     $season_id Season term ID.
	 * @param array[] $games     His games that season, newest first ( Sports_Leagues_Player_Data::get_scope_games() ).
	 * @param string  $mode      `per_game` or `totals`.
	 *
	 * @return array[] Each { name ( '' with one table ), aria, first, columns: string[], rows: array[] { label, logo, team, cells: string[], total } }.
	 */
	public static function get_player_tables( int $player_id, int $season_id, array $games, string $mode ): array {

		$data    = 'Sports_Leagues_Player_Data';
		$configs = self::get_stat_group_config();

		if ( empty( $configs ) ) {
			$group_ids = [ '' ];
		} else {
			$group_ids = $data::get_stat_groups( $player_id, $season_id );
		}

		if ( empty( $group_ids ) ) {
			return [];
		}

		$group_names = array_column( $configs, 'name', 'id' );

		// Team × stage buckets: teams oldest first, stages in tournament order.
		$stage_order = array_flip( array_column( $data::get_stages( $player_id, $season_id ), 'id' ) );
		$stage_names = array_column( $data::get_stages( $player_id, $season_id ), 'title', 'id' );
		$buckets     = [];

		foreach ( array_reverse( $games ) as $game ) {
			$buckets[ $game['team_id'] ][ $game['stage_id'] ][] = $game;
		}

		foreach ( $buckets as $team_id => $stages ) {
			uksort(
				$stages,
				static function ( $a, $b ) use ( $stage_order ): int {
					return ( $stage_order[ $a ] ?? PHP_INT_MAX ) <=> ( $stage_order[ $b ] ?? PHP_INT_MAX );
				}
			);

			$buckets[ $team_id ] = $stages;
		}

		$teams = [];

		foreach ( array_keys( $buckets ) as $team_id ) {
			$team              = sports_leagues()->team->get_team_by_id( $team_id );
			$teams[ $team_id ] = [
				'name' => $team ? (string) ( $team->title ?? '' ) : '',
				'logo' => $team ? Sports_Leagues_Look::get_team_crest( $team ) : '',
			];
		}

		$tables = [];

		foreach ( $group_ids as $group_id ) {
			$columns = self::get_group_columns( $group_id );

			if ( empty( $columns ) ) {
				continue;
			}

			$rows      = [];
			$row_games = []; // The Total sums only the rows this table shows ( a dropped stage's games would add to GP ).

			foreach ( $buckets as $team_id => $stages ) {
				foreach ( $stages as $stage_id => $stage_games ) {
					$sums = self::sum_games( $stage_games );

					// v1 drops a stage that holds none of the group's values ( get_player_total_stats_sums_grouped() ).
					// Games played counts in his one table only: a goalie whose only season column is GP keeps his rows
					// ( SL-BUG-131 ); with 2+ tables GP alone doesn't put a stage in a group's table.
					$has_value = false;

					foreach ( $columns as $column ) {
						if ( 'played' === ( $column['type'] ?? '' ) ? ( count( $group_ids ) < 2 && $sums[0] > 0 ) : self::has_value( $sums, $column ) ) {
							$has_value = true;
							break;
						}
					}

					if ( ! $has_value ) {
						continue;
					}

					$row_games = array_merge( $row_games, $stage_games );
					$rows[]    = [
						'label' => (string) ( $stage_names[ $stage_id ] ?? '' ),
						'logo'  => $teams[ $team_id ]['logo'],
						'team'  => $teams[ $team_id ]['name'],
						'cells' => array_values( array_map( static fn( array $column ): string => self::get_column_value( $sums, $column, $mode )['text'], $columns ) ),
						'total' => false,
					];
				}
			}

			if ( empty( $rows ) ) {
				continue;
			}

			if ( count( $rows ) > 1 ) {
				$total_sums = self::sum_games( $row_games );
				$rows[]     = [
					'label' => __( 'Total', 'sports-leagues' ),
					'logo'  => '',
					'team'  => '',
					'cells' => array_values( array_map( static fn( array $column ): string => self::get_column_value( $total_sums, $column, $mode )['text'], $columns ) ),
					'total' => true,
				];
			}

			$name = '' === $group_id ? '' : (string) ( $group_names[ $group_id ] ?? '' );

			$tables[] = [
				'name'    => $name,
				'aria'    => '' !== $name ? $name : __( 'Season Statistics', 'sports-leagues' ),
				'first'   => count( $teams ) > 1 ? __( 'Team / Stage', 'sports-leagues' ) : __( 'Stage', 'sports-leagues' ),
				'columns' => array_values( array_map( [ 'Sports_Leagues_Player_Stats', 'column_label' ], $columns ) ),
				'rows'    => $rows,
			];
		}

		// One table: no group name ( board 20 ).
		if ( 1 === count( $tables ) ) {
			$tables[0]['name'] = '';
		}

		return $tables;
	}

	/**
	 * The player page's Season Statistics ( board 22 Q4, 0.15.0 step 7.8b2 ): the page season over every stage,
	 * a Per game and a Totals pane ( the sport's mode open, as the team page's Player Stats ), each the tables of
	 * get_player_tables().
	 *
	 * @param int $player_id Player post ID.
	 * @param int $season_id Season term ID.
	 *
	 * @return array { panes: array[] { key, label, active, tables }, labels: { modes } }; [] when he has no rows.
	 */
	public static function get_player_panes( int $player_id, int $season_id ): array {

		$games = $player_id && $season_id ? Sports_Leagues_Player_Data::get_scope_games( $player_id, $season_id ) : [];

		if ( empty( $games ) ) {
			return [];
		}

		$open   = self::get_value_mode( 'auto' );
		$labels = [
			'per_game' => __( 'Per game', 'sports-leagues' ),
			'totals'   => __( 'Totals', 'sports-leagues' ),
		];
		$panes  = [];

		foreach ( $labels as $mode => $label ) {
			$tables = self::get_player_tables( $player_id, $season_id, $games, $mode );

			if ( empty( $tables ) ) {
				return [];
			}

			$panes[] = [
				'key'    => $mode,
				'label'  => $label,
				'active' => $mode === $open,
				'tables' => $tables,
			];
		}

		return [
			'panes'  => $panes,
			'labels' => [
				'modes' => __( 'Values', 'sports-leagues' ),
			],
		];
	}
}
