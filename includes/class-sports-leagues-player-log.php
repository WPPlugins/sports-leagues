<?php
/**
 * Player Game Log ( 0.15.0 step 7.8a, board 22 ): his games newest first with their GAME column cells, worked out
 * from one game's stored values ( calculated and composed game columns point at other GAME columns, core
 * get_stats_player_game_column_by_id() ), a stage row where the stage changes, a "Moved to" row where his team
 * changes, season highs, the Average / Total row and the "Show all" cut.
 *
 * Moved from Premium's LB2 classes ( Sports_Leagues_Premium_LB_Player_Log's Game Log part and
 * Sports_Leagues_Premium_LB_Player::get_game_log_data(), slice 7d ), whose names now delegate here, so the free
 * player page and LB2's Game Log block print the same rows. Works on Sports_Leagues_Player_Data::get_games() rows -
 * no read of its own.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Player Game Log.
 */
class Sports_Leagues_Player_Log {

	/**
	 * Game rows the Game Log shows before "Show all" ( LB2 block option default ).
	 */
	const ROWS_SHOWN = 10;

	/**
	 * Games played the shown games must hold before season highs are bold: in a 4-game log every column
	 * would have one.
	 */
	const HIGH_MIN_GAMES = 10;

	/**
	 * Column types a log cell can print.
	 */
	const GAME_TYPES = [ 'simple', 'time', 'calculated', 'composed' ];

	/**
	 * Visible game columns by id ( Sport Setup order kept ).
	 *
	 * @return array[]
	 */
	public static function get_game_columns(): array {

		$columns = [];

		foreach ( Sports_Leagues_Season_Stats::get_columns( 'game' ) as $column ) {
			$column_id = absint( $column['id'] ?? 0 );

			if ( $column_id && 'hidden' !== ( $column['visibility'] ?? '' ) && in_array( $column['type'] ?? '', self::GAME_TYPES, true ) ) {
				$columns[ $column_id ] = $column;
			}
		}

		return $columns;
	}

	/**
	 * Every game column by id, hidden ones included: a calculated or composed column may read a hidden part.
	 *
	 * @return array[]
	 */
	public static function get_all_game_columns(): array {

		$columns = [];

		foreach ( Sports_Leagues_Season_Stats::get_columns( 'game' ) as $column ) {
			if ( absint( $column['id'] ?? 0 ) ) {
				$columns[ absint( $column['id'] ) ] = $column;
			}
		}

		return $columns;
	}

	/**
	 * Game Log columns, in sections ( one per stat group when Sport Setup has groups ).
	 *
	 * Ticked columns ( LB2 block option ): in Sport Setup order, one section, no group header. Else the visible
	 * columns of his stat groups, group by group ( a column in two groups prints once, under the first ), kept
	 * only when one of the games holds a value for it. Without Sport Setup groups: every visible column with a
	 * value.
	 *
	 * @param int[]    $picked    Ticked game column ids.
	 * @param string[] $group_ids His stat groups ( Sports_Leagues_Player_Data::get_stat_groups() ).
	 * @param array[]  $games     The games the log shows.
	 *
	 * @return array[] Each { group ( name, '' = none ), columns: array[] keyed by id }; [] = nothing to show.
	 */
	public static function resolve_log_columns( array $picked, array $group_ids, array $games ): array {

		$columns = self::get_game_columns();
		$picked  = array_map( 'absint', $picked );
		$ticked  = array_intersect_key( $columns, array_flip( $picked ) );

		if ( $ticked ) {
			return [
				[
					'group'   => '',
					'columns' => $ticked,
				],
			];
		}

		$with_values = [];

		foreach ( $games as $game ) {
			$with_values += $game['stats'];
		}

		$has_value = static fn( array $column ): bool => self::column_has_value( $with_values, $column );
		$configs   = Sports_Leagues_Season_Stats::get_stat_group_config();

		if ( empty( $configs ) ) {
			$kept = array_filter( $columns, $has_value );

			return $kept ? [
				[
					'group'   => '',
					'columns' => $kept,
				],
			] : [];
		}

		$names    = array_column( $configs, 'name', 'id' );
		$placed   = [];
		$sections = [];

		foreach ( $group_ids as $group_id ) {
			$section = [];

			foreach ( $columns as $column_id => $column ) {
				if ( isset( $placed[ $column_id ] ) || ! in_array( (string) $group_id, array_map( 'strval', (array) ( $column['groups'] ?? [] ) ), true ) || ! $has_value( $column ) ) {
					continue;
				}

				$section[ $column_id ] = $column;
				$placed[ $column_id ]  = true;
			}

			if ( $section ) {
				$sections[] = [
					'group'   => (string) ( $names[ $group_id ] ?? '' ),
					'columns' => $section,
				];
			}
		}

		if ( 1 === count( $sections ) ) {
			$sections[0]['group'] = '';
		}

		return $sections;
	}

	/**
	 * A game column holds a value in a stat map ( calculated / composed: one of its parts does ).
	 *
	 * @param array $values Stat id => stored value.
	 * @param array $column Game column.
	 * @param int   $depth  Recursion guard.
	 *
	 * @return bool
	 */
	public static function column_has_value( array $values, array $column, int $depth = 0 ): bool {

		$type = (string) ( $column['type'] ?? '' );

		if ( 'simple' === $type || 'time' === $type ) {
			return isset( $values[ absint( $column['id'] ?? 0 ) ] ) && '' !== trim( (string) $values[ absint( $column['id'] ?? 0 ) ] );
		}

		if ( $depth > 2 ) {
			return false;
		}

		$all = self::get_all_game_columns();

		foreach ( [ 'field_1', 'field_2', 'field_3' ] as $key ) {
			$ref = $all[ absint( $column[ $key ] ?? 0 ) ] ?? null;

			if ( $ref && self::column_has_value( $values, $ref, $depth + 1 ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * A game column's number from a stat map ( "mm:ss" reads as seconds ), null when it has no value.
	 *
	 * @param array $values Stat id => stored value.
	 * @param array $column Game column.
	 * @param int   $depth  Recursion guard.
	 *
	 * @return float|null
	 */
	private static function get_raw( array $values, array $column, int $depth = 0 ) {

		$type = (string) ( $column['type'] ?? '' );

		if ( 'simple' === $type || 'time' === $type ) {
			$value = $values[ absint( $column['id'] ?? 0 ) ] ?? null;

			return null === $value ? null : Sports_Leagues_Season_Stats::parse_stat_number( (string) $value );
		}

		if ( 'calculated' !== $type || $depth > 2 ) {
			return null;
		}

		$all     = self::get_all_game_columns();
		$field_1 = isset( $all[ absint( $column['field_1'] ?? 0 ) ] ) ? self::get_raw( $values, $all[ absint( $column['field_1'] ) ], $depth + 1 ) : null;
		$field_2 = isset( $all[ absint( $column['field_2'] ?? 0 ) ] ) ? self::get_raw( $values, $all[ absint( $column['field_2'] ) ], $depth + 1 ) : null;

		if ( null === $field_1 && null === $field_2 ) {
			return null;
		}

		switch ( (string) ( $column['calc'] ?? '' ) ) {
			case 'ratio':
			case 'ratio_pr':
				// 0 attempts: no percentage ( board: "-" ), not 0.0.
				if ( ! $field_2 ) {
					return null;
				}

				return (float) $field_1 / $field_2 * ( 'ratio_pr' === $column['calc'] ? 100 : 1 );

			case 'difference':
				return (float) $field_1 - (float) $field_2;

			default:
				return (float) $field_1 + (float) $field_2;
		}
	}

	/**
	 * A game column's cell text from a stat map: '' = no value stored ( board 20c: "Empty = no value stored",
	 * where core's render_player_game_stats() prints 0 ), "-" = a ratio over zero attempts. Numbers go through
	 * number_format_i18n(), like the Season Statistics grid on the same page.
	 *
	 * @param array $values     Stat id => value ( stored strings, or the summary row's built ones ).
	 * @param array $column     Game column.
	 * @param bool  $min_one    At least one decimal on summed simple / sum / difference values ( the Average row ).
	 * @param bool  $with_affix Prefix / postfix ( off for the parts of a composed column ).
	 * @param int   $depth      Recursion guard.
	 *
	 * @return string
	 */
	public static function format_cell( array $values, array $column, bool $min_one = false, bool $with_affix = true, int $depth = 0 ): string {

		$type   = (string) ( $column['type'] ?? '' );
		$digits = absint( $column['digits'] ?? 0 );
		$affix  = static fn( string $text ): string => $with_affix ? (string) ( $column['prefix'] ?? '' ) . $text . (string) ( $column['postfix'] ?? '' ) : $text;

		switch ( $type ) {
			case 'time':
				$value = trim( (string) ( $values[ absint( $column['id'] ?? 0 ) ] ?? '' ) );

				// "mm:ss" prints as stored; plain minutes ( "35", an Average's "17.5" ) as a number.
				return is_numeric( $value ) ? number_format_i18n( (float) $value, $min_one ? max( 1, $digits ) : $digits ) : $value;

			case 'simple':
				$value = trim( (string) ( $values[ absint( $column['id'] ?? 0 ) ] ?? '' ) );

				if ( '' === $value ) {
					return '';
				}

				// "mm:ss" and text ( "4-23" ) print as stored.
				if ( str_contains( $value, ':' ) || ! is_numeric( $value ) ) {
					return $affix( $value );
				}

				return $affix( number_format_i18n( (float) $value, $min_one ? max( 1, $digits ) : $digits ) );

			case 'calculated':
				$raw = self::get_raw( $values, $column, $depth );

				if ( null === $raw ) {
					return self::column_has_value( $values, $column ) ? '-' : '';
				}

				$is_ratio = in_array( (string) ( $column['calc'] ?? '' ), [ 'ratio', 'ratio_pr' ], true );

				return $affix( number_format_i18n( $raw, ( $min_one && ! $is_ratio ) ? max( 1, $digits ) : $digits ) );

			case 'composed':
				if ( $depth > 2 || ! self::column_has_value( $values, $column ) ) {
					return '';
				}

				$all   = self::get_all_game_columns();
				$parts = [];

				foreach ( [ 'field_1', 'field_2', 'field_3' ] as $key ) {
					$ref = $all[ absint( $column[ $key ] ?? 0 ) ] ?? null;

					if ( $ref ) {
						$part    = self::format_cell( $values, $ref, $min_one, false, $depth + 1 );
						$parts[] = '' === $part ? '0' : $part;
					}
				}

				$separator = (string) ( $column['separator'] ?? '' );

				return implode( '' !== $separator ? $separator : '-', $parts );
		}

		return '';
	}

	/**
	 * The Average / Total row over the games he played: Totals sums the stored values, Average divides
	 * them by games played ( a max / min stat prints the best / lowest game, get_stat_results() ); calculated and
	 * composed columns are worked out from those ( FG% from the summed made / attempted, never an average of
	 * percentages ). "mm:ss" values stay "mm:ss".
	 *
	 * @param array[] $games   Game rows ( played and not - a did-not-play row adds nothing ).
	 * @param array[] $columns Columns keyed by id.
	 * @param string  $mode    `per_game` ( Average ) or `totals`.
	 *
	 * @return string[]
	 */
	public static function get_summary_cells( array $games, array $columns, string $mode ): array {

		$played = array_values( array_filter( $games, static fn( array $game ): bool => (bool) $game['played'] ) );
		$sums   = Sports_Leagues_Season_Stats::sum_games( $played );
		$count  = max( 1, count( $played ) );
		$values = [];
		$result = self::get_stat_results();

		foreach ( $sums as $stat_id => $sum ) {
			if ( ! is_int( $stat_id ) || ! $stat_id ) {
				continue;
			}

			// A "longest" stat ( NFL Lng ) prints its best game, never a sum or an average of it.
			if ( isset( $result[ $stat_id ] ) ) {
				$value = (float) ( $sums[ $result[ $stat_id ] ][ $stat_id ] ?? 0 );
			} else {
				$value = 'per_game' === $mode ? $sum / $count : $sum;
			}

			$values[ $stat_id ] = ! empty( $sums['clock'][ $stat_id ] )
				? Sports_Leagues_Season_Stats::format_total_time( round( $value ), true )
				: rtrim( rtrim( sprintf( '%.6F', $value ), '0' ), '.' );
		}

		$cells = [];

		foreach ( $columns as $column ) {
			$cells[] = self::format_cell( $values, $column, 'per_game' === $mode && ! isset( $result[ absint( $column['id'] ?? 0 ) ] ) );
		}

		return $cells;
	}

	/**
	 * Game stats whose season column keeps the game high or low ( Sport Setup › season column `result` = max |
	 * min, e.g. NFL "Lng" ): a game column has no such flag, the season column reading it does.
	 *
	 * @return array Game stat id => `max` | `min`.
	 */
	public static function get_stat_results(): array {

		$output = [];

		foreach ( Sports_Leagues_Season_Stats::get_season_columns() as $column ) {
			$result = (string) ( $column['result'] ?? '' );
			$field  = absint( $column['game_field_id'] ?? 0 );

			if ( $field && in_array( $column['type'] ?? '', [ 'simple', 'time' ], true ) && in_array( $result, [ 'max', 'min' ], true ) ) {
				$output[ $field ] = $result;
			}
		}

		return $output;
	}

	/**
	 * Season highs of the shown games: per simple number column, the best value above 0 when ONE game holds it
	 * ( marking ties bolded TD 2 in four games and Int 1 twice on an NFL QB ) - only when he played
	 * HIGH_MIN_GAMES of them.
	 *
	 * @param array[] $games   Game rows.
	 * @param array[] $columns Columns keyed by id.
	 *
	 * @return array Column id => the high.
	 */
	public static function get_highs( array $games, array $columns ): array {

		$played = array_filter( $games, static fn( array $game ): bool => (bool) $game['played'] );

		if ( count( $played ) < self::HIGH_MIN_GAMES ) {
			return [];
		}

		$highs = [];

		foreach ( $columns as $column_id => $column ) {
			if ( 'simple' !== ( $column['type'] ?? '' ) ) {
				continue;
			}

			$best  = 0.0;
			$count = 0;

			foreach ( $played as $game ) {
				$value = (string) ( $game['stats'][ $column_id ] ?? '' );

				if ( '' === $value || str_contains( $value, ':' ) || ! is_numeric( $value ) ) {
					continue;
				}

				if ( (float) $value > $best ) {
					$best  = (float) $value;
					$count = 1;
				} elseif ( $best > 0 && (float) $value === $best ) {
					++$count;
				}
			}

			if ( 1 === $count ) {
				$highs[ $column_id ] = $best;
			}
		}

		return $highs;
	}

	/**
	 * Game Log template data ( `lb2/player/game-log` ): Date | For ( his team's crest, when the games hold 2+
	 * teams ) | Opponent ( vs / @ through plays_at_home() ) | Result chip + score ( a link to the game ) | stat
	 * columns. A stage row where the stage changes ( 2+ stages shown ), a "Moved to" row where his team changes
	 * between two games, season highs bold, an Average or Total row ( 2+ played ), the rows past `rows` marked
	 * `extra` ( behind "Show all N games" ).
	 *
	 * @param int     $player_id     Player post ID.
	 * @param array[] $games         The games to list, newest first ( Sports_Leagues_Player_Data::get_scope_games() ).
	 * @param int     $season_id     Season term ID ( stat groups + stage names ).
	 * @param int     $tournament_id Root tournament ID ( stage names; 0 = every tournament ).
	 * @param array   $options       { columns ( ticked game column ids ), rows ( shown before "Show all" ), values ( auto | per_game | totals ) }.
	 *
	 * @return array
	 */
	public static function get_data( int $player_id, array $games, int $season_id, int $tournament_id = 0, array $options = [] ): array {

		$data     = 'Sports_Leagues_Player_Data';
		$groups   = empty( Sports_Leagues_Season_Stats::get_stat_group_config() ) ? [] : $data::get_stat_groups( $player_id, $season_id );
		$sections = self::resolve_log_columns( (array) ( $options['columns'] ?? [] ), $groups, $games );
		$columns  = [];

		foreach ( $sections as $section ) {
			$columns += $section['columns'];
		}

		$mode        = Sports_Leagues_Season_Stats::get_value_mode( $options['values'] ?? 'auto' );
		$highs       = self::get_highs( $games, $columns );
		$two_teams   = count( array_unique( array_column( $games, 'team_id' ) ) ) > 1;
		$two_stages  = count( array_unique( array_column( $games, 'stage_id' ) ) ) > 1;
		$stage_names = array_column( $data::get_stages( $player_id, $season_id, $tournament_id ), 'title', 'id' );
		$limit       = min( 100, max( 5, absint( $options['rows'] ?? self::ROWS_SHOWN ) ) );
		$letters     = [
			'w' => (string) Sports_Leagues_Config::get_value( 'team_series_w', 'w' ),
			'd' => (string) Sports_Leagues_Config::get_value( 'team_series_d', 'd' ),
			'l' => (string) Sports_Leagues_Config::get_value( 'team_series_l', 'l' ),
		];

		// The rows link N games: prime the posts once ( get_permalink() would load each ).
		_prime_post_caches( array_column( $games, 'game_id' ), false, false );

		$teams = [];
		$team  = function ( int $team_id ) use ( &$teams ): array {
			if ( ! isset( $teams[ $team_id ] ) ) {
				$object            = $team_id ? sports_leagues()->team->get_team_by_id( $team_id ) : null;
				$teams[ $team_id ] = is_object( $object ) ? [
					'name'  => (string) ( $object->title ?? '' ),
					'short' => Sports_Leagues_Look::get_team_name_short( $object ),
					// '' without a code or abbreviation: phones wrap the name then, instead of cutting it to 2 letters.
					'code'  => Sports_Leagues_Game_Header::has_team_code( $object ) ? Sports_Leagues_Game_Header::get_team_short_label( $object ) : '',
					'logo'  => Sports_Leagues_Look::get_team_crest( $object ),
				] : [
					'name'  => '',
					'short' => '',
					'code'  => '',
					'logo'  => '',
				];
			}

			return $teams[ $team_id ];
		};

		// "Show all" for one or two hidden games is a click for nothing: print them.
		if ( count( $games ) <= $limit + 2 ) {
			$limit = count( $games );
		}

		$rows   = [];
		$shown  = 0;
		$played = 0;

		foreach ( $games as $index => $game ) {
			$is_extra = $shown >= $limit;

			// His team changed between the game above ( newer ) and this one: the move into the newer team.
			if ( $index && $games[ $index - 1 ]['team_id'] !== $game['team_id'] ) {
				$newer  = $games[ $index - 1 ];
				$rows[] = [
					'type'  => 'move',
					'extra' => $is_extra,
					/* translators: 1: team name, 2: date of his first game for it, e.g. "7 Feb 2025" */
					'text'  => sprintf( __( 'Moved to %1$s · first game %2$s', 'sports-leagues' ), $team( $newer['team_id'] )['name'], Sports_Leagues_Look::format_short_date( $newer['kickoff'], 'year' ) ),
					'logo'  => $team( $newer['team_id'] )['logo'],
				];
			}

			if ( $two_stages && ( ! $index || $games[ $index - 1 ]['stage_id'] !== $game['stage_id'] ) ) {
				$rows[] = [
					'type'  => 'sec',
					'extra' => $is_extra,
					'text'  => (string) ( $stage_names[ $game['stage_id'] ] ?? '' ),
				];
			}

			$is_slot  = $game['home_team'] === $game['team_id'];
			$opponent = $team( $is_slot ? $game['away_team'] : $game['home_team'] );
			$result   = Sports_Leagues_Game_Sections::get_result( (object) $game, $game['team_id'] );
			$cells    = [];

			foreach ( $columns as $column_id => $column ) {
				$value   = $game['played'] ? self::format_cell( $game['stats'], $column ) : '';
				$cells[] = [
					'v'  => $value,
					'hi' => isset( $highs[ $column_id ] ) && is_numeric( $game['stats'][ $column_id ] ?? '' ) && (float) $game['stats'][ $column_id ] === $highs[ $column_id ],
				];
			}

			$rows[] = [
				'type'      => 'game',
				'extra'     => $is_extra,
				'date'      => Sports_Leagues_Look::format_short_date( $game['kickoff'], 'day' ),
				'date_full' => Sports_Leagues_Look::format_short_date( $game['kickoff'], 'year' ),
				'for'       => $team( $game['team_id'] ),
				'where'     => Sports_Leagues_Game::plays_at_home( (object) $game, $game['team_id'] ) ? _x( 'vs', 'home game, short', 'sports-leagues' ) : _x( '@', 'road game, short', 'sports-leagues' ),
				'opponent'  => $opponent,
				'result'    => $result,
				'letter'    => $letters[ $result ] ?? '',
				'score'     => $is_slot ? $game['home_scores'] . '-' . $game['away_scores'] : $game['away_scores'] . '-' . $game['home_scores'],
				'link'      => (string) get_permalink( $game['game_id'] ),
				'dnp'       => ! $game['played'],
				'cells'     => $cells,
			];

			++$shown;
			$played += $game['played'];
		}

		$heads = [];

		foreach ( $columns as $column ) {
			$heads[] = [
				'label' => Sports_Leagues_Player_Stats::column_label( $column ),
				'title' => trim( (string) ( $column['name'] ?? '' ) ),
			];
		}

		$group_row = [];

		if ( count( array_filter( array_column( $sections, 'group' ), static fn( $value ): bool => '' !== $value ) ) > 1 ) {
			foreach ( $sections as $section ) {
				$group_row[] = [
					'label' => $section['group'],
					'span'  => count( $section['columns'] ),
				];
			}
		}

		$total = [];

		if ( $played > 1 && $columns ) {
			$total = [
				'label' => 'per_game' === $mode
					/* translators: %s: number of games played */
					? sprintf( _n( 'Average · %s game', 'Average · %s games', $played, 'sports-leagues' ), number_format_i18n( $played ) )
					/* translators: %s: number of games played */
					: sprintf( _n( 'Total · %s game', 'Total · %s games', $played, 'sports-leagues' ), number_format_i18n( $played ) ),
				'cells' => self::get_summary_cells( $games, $columns, $mode ),
			];
		}

		$labels = [
			'date'      => __( 'Date', 'sports-leagues' ),
			'for'       => __( 'For', 'sports-leagues' ),
			'opponent'  => __( 'Opponent', 'sports-leagues' ),
			'result'    => __( 'Result', 'sports-leagues' ),
			'dnp'       => __( 'Did not play', 'sports-leagues' ),
			'aria'      => __( 'Game log', 'sports-leagues' ),
			/* translators: %s: number of games */
			'show_all'  => sprintf( _n( 'Show all %s game', 'Show all %s games', count( $games ), 'sports-leagues' ), number_format_i18n( count( $games ) ) ),
			'show_less' => __( 'Show fewer games', 'sports-leagues' ),
		];

		return [
			'two_teams' => $two_teams,
			'columns'   => $heads,
			'groups'    => $group_row,
			'rows'      => $rows,
			'total'     => $total,
			'has_extra' => count( $games ) > $limit,
			'labels'    => $labels,
		];
	}

	/**
	 * The player page's Game Log ( board 22, 0.15.0 step 7.8b2 ): the page season over every stage, 10 rows
	 * before "Show all", the sport's value mode. Customizer player › "Link games in player statistics to the
	 * game page" = no drops the score links here, not in get_data() ( LB2's block keeps its links ).
	 *
	 * @param int $player_id Player post ID.
	 * @param int $season_id Season term ID.
	 *
	 * @return array get_data() for `player/player-game-log-table`; [] when he has no games that season.
	 */
	public static function get_section_data( int $player_id, int $season_id ): array {

		$games = $player_id && $season_id ? Sports_Leagues_Player_Data::get_scope_games( $player_id, $season_id ) : [];

		if ( empty( $games ) ) {
			return [];
		}

		$data = self::get_data( $player_id, $games, $season_id );

		if ( 'no' === Sports_Leagues_Customizer::get_value( 'player', 'link_to_the_game_player_stats' ) ) {
			foreach ( $data['rows'] as $index => $row ) {
				if ( 'game' === $row['type'] ) {
					$data['rows'][ $index ]['link'] = '';
				}
			}
		}

		return $data;
	}
}
