<?php
/**
 * Sport stat presets ( LB2 sport presets plan, P1; moved to core in 0.15.0 step 7.7b2 ).
 *
 * Moved from Premium's Sports_Leagues_Premium_LB_Sport_Preset, whose methods now delegate here, so the
 * classic team page's Player Stats and LB2's blocks pick the same stats.
 *
 * Which stats a block picks by default, per sport: the game header's top players, Players to Watch, Top
 * Performers, the box-score bold ( game stats, get_game_stat_ids() ); the player's Season Record tiles, Top
 * Players boards, the basketball Player Stats table ( season columns ) and the Team Season Statistics rows
 * ( team stats ) through match_stat_ids(), on the columns the block already holds. One entry per Sport Setup
 * sport slug; adding a sport = adding an entry, no block code change. Read at render time, so a sport change reaches saved layouts with no migration,
 * and an explicit block option always wins over these defaults. An entry can also set the Automatic value
 * of a block option ( Team Stats columns, get_block_option() ).
 *
 * A site with no sport gets the basketball entry only when its game stats carry the basketball signature
 * ( points, rebounds and assists all found ), so a basketball site that never picked a preset keeps its
 * defaults. Any other site with no sport ( or a sport with no entry ) gets no stats here and each block
 * falls back to its own generic default.
 *
 * No public filter on purpose ( owner, 2026-11-25 ): a filter would freeze the entry format as an API.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

defined( 'ABSPATH' ) || exit;

/**
 * Sport stat presets.
 */
class Sports_Leagues_Sport_Preset {

	/**
	 * Stat keys: one whole-string pattern each, matched against a column's abbreviation or name, any case.
	 * Keys for different sports may match the same column ( `ast` vs `assists` ): the basketball keys never
	 * accept a one-letter abbreviation.
	 */
	const STATS = [
		// Basketball.
		'pts'      => '/^(pts|points?)$/i',
		'reb'      => '/^(reb|rebounds?|total rebounds?)$/i',
		'ast'      => '/^(ast|assists?)$/i',
		'stl'      => '/^(stl|steals?)$/i',
		'blk'      => '/^(blk|blocks?)$/i',
		'tov'      => '/^(turnovers?|to|tov)$/i',
		'fg_pct'   => '/^((field goals?|fg)\s*(%|pct)|field goal percentage)$/i',
		'fg3_pct'  => '/^(3-point field goals?|three pointers?|3-?pt?|3p)\s*(%|pct)$/i',
		'ft_pct'   => '/^(free throws?|ft)\s*(%|pct)$/i',
		'plus_min' => '/^(\+\/-|plus[\s-]*minus)$/i',

		// American football: every group's abbreviation is "Yds" / "TD", so these match names only.
		'pass_yds' => '/^passing yards$/i',
		'pass_td'  => '/^passing touchdowns?$/i',
		'pass_int' => '/^passing interceptions?$/i',
		'rush_yds' => '/^rushing yards$/i',
		'rush_td'  => '/^rushing touchdowns?$/i',
		'rec'      => '/^(receiving )?receptions$/i',
		'rec_yds'  => '/^receiving yards$/i',
		'rec_td'   => '/^receiving touchdowns?$/i',
		'tackles'  => '/^(tckl|tackles|total tackles)$/i',
		'sacks'    => '/^sacks$/i',
		'int'      => '/^total interceptions?$/i',
		'fg_made'  => '/^field goals made$/i',
		'fg_pts'   => '/^field goal points$/i',
		'punts'    => '/^punts$/i',
		'punt_yds' => '/^punts yards$/i',
		'kr_yds'   => '/^kick returns yards$/i',
		'pr_yds'   => '/^punt returns yards$/i',

		// American football team stats ( Sport Setup game_team_stats, matched by name ).
		'yds'      => '/^total yards$/i',
		'tm_pass'  => '/^total passing$/i',
		'tm_rush'  => '/^total rushing$/i',
		'yds_play' => '/^yards per play$/i',
		'first_dn' => '/^total 1st downs$/i',
		'tm_tov'   => '/^total turnovers$/i',
		'tm_sck'   => '/^total sacks$/i',
		'plays'    => '/^total plays$/i',

		// Team stats of any sport: the synthetic Points Allowed row is matched by its English name.
		'allowed'  => '/^points (against|allowed)$/i',

		// Ice hockey, handball, rugby.
		'goals'    => '/^(g|goals?)$/i',
		'assists'  => '/^(a|ast|assists?)$/i',
		'points'   => '/^(p|pts|points?)$/i',
		'saves'    => '/^(sv|saves?)$/i',
		'shots'    => '/^(sh|shots?)$/i',
		'pim'      => '/^(pim|penalty minutes)$/i',
		'goals_7m' => '/^(7m|7 ?m goals?)$/i',
		'tries'    => '/^(tries|try)$/i',
	];

	/**
	 * Roles per sport, each a list of stat keys in display order.
	 *
	 * - primary:    the game header's top players with no scoring events, Players to Watch default stat.
	 * - performers: Top Performers default stats.
	 * - highlight:  box-score stats whose best value per table is marked.
	 *
	 * Season columns ( sl_columns_season ) and team stats, matched with match_stat_ids():
	 * - tiles:        player Season Record tiles ( and Form / Top Performances, which reuse them ), among his
	 *                 stat groups' columns with values - goalkeeper keys can sit in the list, a field player
	 *                 has no value for them.
	 * - boards:       team Top Players boards; a Player Stats table sorts by "Points", else by these.
	 * - season_table: team Player Stats as one table ( after Games Played + Minutes ); none = one table per
	 *                 stat group.
	 * - team_rows:    Team Season Statistics rows shown before "Show all"; none = the first 10. Handball
	 *                 and ice hockey have none on purpose: their 8-9 rows all show.
	 *
	 * Not a role: `options` = Automatic values of block options ( get_block_option() ): team_stats_columns
	 * ( Team Stats "Columns", '1' or '2' ), game_flow_style ( Premium's Game Timeline "Style", 'lead' = the
	 * lead line; a sport without it shows the events ).
	 */
	const SPORTS = [
		'basketball' => [
			'options'      => [
				'game_flow_style' => 'lead', // 90+ scoring events a game: the margin reads, the chips don't.
			],
			'primary'      => [ 'pts' ],
			'performers'   => [ 'pts', 'reb', 'ast', 'stl', 'blk' ],
			'highlight'    => [ 'pts', 'reb', 'ast' ],
			'tiles'        => [ 'pts', 'reb', 'ast', 'fg_pct' ],
			'boards'       => [ 'pts', 'reb', 'ast', 'stl' ],
			'season_table' => [ 'pts', 'reb', 'ast', 'stl', 'blk', 'tov', 'fg_pct', 'fg3_pct', 'ft_pct', 'plus_min' ],
			'team_rows'    => [ 'pts', 'allowed', 'fg_pct', 'fg3_pct', 'ft_pct', 'reb', 'ast', 'stl', 'blk', 'tov' ],
		],
		'football'   => [
			'primary'    => [ 'pass_yds' ],
			'performers' => [ 'pass_yds', 'rush_yds', 'rec_yds', 'tackles', 'sacks' ],
			'highlight'  => [ 'pass_yds', 'rush_yds', 'rec_yds', 'tackles' ],
			'tiles'      => [ 'pass_yds', 'pass_td', 'pass_int', 'rush_yds', 'rush_td', 'rec', 'rec_yds', 'rec_td', 'tackles', 'sacks', 'int', 'fg_made', 'fg_pts', 'punts', 'punt_yds', 'kr_yds', 'pr_yds' ],
			'boards'     => [ 'pass_yds', 'rush_yds', 'rec_yds', 'tackles' ],
			'team_rows'  => [ 'yds', 'tm_pass', 'tm_rush', 'yds_play', 'first_dn', 'allowed', 'tm_tov', 'tm_sck', 'int', 'plays' ],
			'options'    => [
				'team_stats_columns' => '2', // 30 team stats on sl-nfl: one column is a long scroll ( P4 ).
			],
		],
		'ice_hockey' => [
			'primary'    => [ 'goals' ],
			'performers' => [ 'goals', 'assists', 'points', 'saves' ],
			'highlight'  => [ 'goals', 'assists', 'points', 'saves' ],
			'tiles'      => [ 'goals', 'assists', 'points' ],
			'boards'     => [ 'goals', 'assists', 'points', 'pim' ],
		],
		'handball'   => [
			'primary'    => [ 'goals' ],
			'performers' => [ 'goals', 'saves', 'assists', 'goals_7m' ],
			'highlight'  => [ 'goals', 'saves' ],
			'tiles'      => [ 'goals', 'saves', 'assists', 'goals_7m', 'shots' ],
			'boards'     => [ 'goals', 'saves', 'assists', 'goals_7m' ],
			'options'    => [
				'game_flow_style' => 'lead', // 50+ goals a game, as basketball ( owner, 2026-12-06; no handball event data on the dev sites ).
			],
		],
		'rugby'      => [ // Unverified: no rugby data on the dev sites.
			'primary'    => [ 'points' ],
			'performers' => [ 'tries', 'points', 'tackles' ],
			'highlight'  => [ 'tries', 'points', 'tackles' ],
			'tiles'      => [ 'tries', 'points', 'tackles' ],
			'boards'     => [ 'tries', 'points', 'tackles' ],
		],
	];

	/**
	 * Stat keys a no-sport site needs, all of them, to count as basketball.
	 */
	const BASKETBALL_SIGNATURE = [ 'pts', 'reb', 'ast' ];

	/**
	 * Raw `sl_columns_game` value the memo was built from.
	 *
	 * @var string|null
	 */
	private static $raw_columns = null;

	/**
	 * Visible simple game columns, Sport Setup order: [ [ id, abbr, name ], ... ].
	 *
	 * @var array
	 */
	private static $columns = [];

	/**
	 * The sport whose entry applies: Sport Setup's sport when it has an entry, else basketball by
	 * signature on a site with no sport, else ''.
	 *
	 * @return string
	 */
	public static function get_sport(): string {

		$sport = (string) Sports_Leagues_Config::get_value( 'sport', '' );

		if ( '' !== $sport ) {
			return isset( self::SPORTS[ $sport ] ) ? $sport : '';
		}

		$found = self::find_game_stat_ids( self::BASKETBALL_SIGNATURE );

		return count( $found ) === count( self::BASKETBALL_SIGNATURE ) ? 'basketball' : '';
	}

	/**
	 * Sport Setup's title for the sport whose entry applies ( "Handball" ), for the builder's text.
	 *
	 * @return string '' when no entry applies.
	 */
	public static function get_sport_label(): string {

		$sport = self::get_sport();

		if ( '' === $sport ) {
			return '';
		}

		return wp_specialchars_decode( (string) ( Sports_Leagues_Config::get_recommended_configs()[ $sport ]['title'] ?? '' ), ENT_QUOTES );
	}

	/**
	 * Visible simple game stat IDs for a role of the current sport, in role order; a stat key with no
	 * matching column is skipped.
	 *
	 * @param string $role primary, performers or highlight.
	 *
	 * @return int[] Empty when the sport has no entry or no column matches.
	 */
	public static function get_game_stat_ids( string $role ): array {

		$sport = self::get_sport();

		if ( '' === $sport ) {
			return [];
		}

		return self::find_game_stat_ids( self::SPORTS[ $sport ][ $role ] ?? [] );
	}

	/**
	 * Keys of the given columns that a role of the current sport picks, in role order; a stat key with no
	 * matching column is skipped. The caller decides which columns count ( visible, his groups, with values ).
	 *
	 * @param string  $role    tiles, boards, season_table or team_rows ( any role works ).
	 * @param array[] $columns Key => column with `abbr` and / or `name`.
	 *
	 * @return array Keys of $columns; empty when the sport has no entry or no column matches.
	 */
	public static function match_stat_ids( string $role, array $columns ): array {

		$sport = self::get_sport();

		if ( '' === $sport ) {
			return [];
		}

		return array_values( self::match_keys( self::SPORTS[ $sport ][ $role ] ?? [], $columns ) );
	}

	/**
	 * match_stat_ids() keyed by the stat key that took each column ( Team Stats prints its short label ).
	 *
	 * @param string  $role    Any role.
	 * @param array[] $columns Key => column with `abbr` and / or `name`.
	 *
	 * @return array Stat key => key of $columns, in role order.
	 */
	public static function match_stat_keys( string $role, array $columns ): array {

		$sport = self::get_sport();

		return '' === $sport ? [] : self::match_keys( self::SPORTS[ $sport ][ $role ] ?? [], $columns );
	}

	/**
	 * A block option's Automatic value for the current sport ( the entry's `options` ).
	 *
	 * @param string $key Option key: team_stats_columns, game_flow_style.
	 *
	 * @return string '' when the sport has no entry or doesn't set the option ( the block's own default ).
	 */
	public static function get_block_option( string $key ): string {

		$sport = self::get_sport();

		return '' === $sport ? '' : (string) ( self::SPORTS[ $sport ]['options'][ $key ] ?? '' );
	}

	/**
	 * Filter `sports-leagues/game/box_score_highlight`: the sport's highlighted stats ( basketball: points,
	 * rebounds, assists ) when no earlier filter set any - the classic box score and LB2's alike.
	 *
	 * @param mixed $ids Stat IDs from earlier filters.
	 *
	 * @return int[]
	 */
	public static function filter_box_score_highlight( $ids ): array {
		return is_array( $ids ) && $ids ? $ids : self::get_game_stat_ids( 'highlight' );
	}

	/**
	 * Filter `sports-leagues/game/team_stats_columns`: the sport's Team Statistics columns ( American
	 * football 2 ), else the value given.
	 *
	 * @param mixed $columns '1' or '2'.
	 *
	 * @return string
	 */
	public static function filter_team_stats_columns( $columns ): string {

		$preset = self::get_block_option( 'team_stats_columns' );

		return '' !== $preset ? $preset : (string) $columns;
	}

	/**
	 * Visible simple game stat IDs for stat keys.
	 *
	 * @param string[] $keys Keys of self::STATS.
	 *
	 * @return int[]
	 */
	private static function find_game_stat_ids( array $keys ): array {

		$columns = [];

		foreach ( self::get_game_columns() as $column ) {
			$columns[ $column['id'] ] = $column;
		}

		return array_values( self::match_keys( $keys, $columns ) );
	}

	/**
	 * Per stat key, the key of the first column ( given order ) whose name matches, else whose abbreviation
	 * matches - whole string, any case. Names first: a "Points" column beats an earlier one whose
	 * abbreviation happens to read "Points". A column taken by an earlier key is passed over.
	 *
	 * @param string[] $keys    Keys of self::STATS.
	 * @param array[]  $columns Key => column with `abbr` and / or `name`.
	 *
	 * @return array Stat key => column key, in $keys order.
	 */
	private static function match_keys( array $keys, array $columns ): array {

		$found = [];

		foreach ( $keys as $key ) {
			if ( ! isset( self::STATS[ $key ] ) ) {
				continue;
			}

			foreach ( [ 'name', 'abbr' ] as $field ) {
				foreach ( $columns as $column_key => $column ) {
					if ( ! in_array( $column_key, $found, true ) && preg_match( self::STATS[ $key ], trim( (string) ( $column[ $field ] ?? '' ) ) ) ) {
						$found[ $key ] = $column_key;
						continue 3;
					}
				}
			}
		}

		return $found;
	}

	/**
	 * Visible simple game columns, rebuilt whenever the stored option changes.
	 *
	 * @return array
	 */
	private static function get_game_columns(): array {

		$raw = get_option( 'sl_columns_game' );
		$raw = is_string( $raw ) ? $raw : '';

		if ( $raw === self::$raw_columns ) {
			return self::$columns;
		}

		$columns = json_decode( $raw, true );

		self::$raw_columns = $raw;
		self::$columns     = [];

		foreach ( is_array( $columns ) ? $columns : [] as $column ) {
			$stat_id = absint( $column['id'] ?? 0 );

			if ( ! $stat_id || 'simple' !== ( $column['type'] ?? '' ) || 'hidden' === ( $column['visibility'] ?? '' ) ) {
				continue;
			}

			self::$columns[] = [
				'id'   => $stat_id,
				'abbr' => trim( (string) ( $column['abbr'] ?? '' ) ),
				'name' => trim( (string) ( $column['name'] ?? '' ) ),
			];
		}

		return self::$columns;
	}
}
