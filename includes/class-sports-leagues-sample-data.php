<?php
/**
 * Sports Leagues :: Sample data (setup wizard "Schedule with sample results").
 *
 * Copied on purpose from Tennis Leagues' `AnwpTL_Sample_Data` (an id-list marker option, a removal order, a search
 * rule tied to the marker) with SL's scope (0.15.0 Phase 6.4):
 *
 * - The marker `sl_sample_data` (JSON, autoload off) lists every id the wizard made, by group, so it is written as the
 *   ids appear (a half-done run is still removable). It exists only when the wizard wrote sample results.
 * - "Remove the sample results" deletes only the sample games (board 4b): teams, league, season, tournament and the
 *   standing stay (owner 2026-11-29: the standing is kept, recalculated empty, ready for real results). The stage
 *   group is recalculated once after the deletes (a hard-deleted game doesn't recalculate it on its own).
 *   An edited sample game is still a sample game: its id stays in the list.
 * - Search (owner DAS 2026-11-10, TL's rule): a sample game's page is `noindex, follow` and left out of the sitemaps
 *   (core, Yoast, Rank Math) while its id is in the marker. Tournament and team pages stay indexable.
 *
 * The made-up scores come from get_sample_scores(), per game format (periods, innings, sets, final score only).
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sports Leagues :: Sample data.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Sample_Data {

	/**
	 * Marker option (JSON, not autoloaded).
	 *
	 * @var string
	 */
	public const OPTION = 'sl_sample_data';

	/**
	 * Id groups the marker records.
	 *
	 * @var string[]
	 */
	public const GROUPS = [ 'games', 'standings', 'tournaments', 'teams', 'leagues', 'seasons' ];

	/**
	 * Points per period of a timed sport: [ min, max ] for one side (made-up, roughly the real game).
	 *
	 * @var array
	 */
	private const PERIOD_RANGES = [
		'basketball'   => [ 14, 32 ],
		'ice_hockey'   => [ 0, 2 ],
		'handball'     => [ 9, 17 ],
		'rugby'        => [ 0, 17 ],
		'football'     => [ 0, 14 ],
		'aussie_rules' => [ 8, 34 ],
		'water_polo'   => [ 0, 4 ],
		'netball'      => [ 9, 17 ],
		'floorball'    => [ 0, 3 ],
		'lacrosse'     => [ 0, 5 ],
		'field_hockey' => [ 0, 2 ],
	];

	/**
	 * Parent plugin.
	 *
	 * @var Sports_Leagues
	 */
	protected $plugin;

	/**
	 * Sample game ids => true, read once per request (null = not read yet).
	 *
	 * @var array|null
	 */
	private $noindex = null;

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;
		$this->hooks();
	}

	/**
	 * Search hooks, every request (sitemaps and feeds aren't admin). Each reads the marker only on a game page or a
	 * sitemap.
	 */
	public function hooks() {
		add_filter( 'wp_robots', [ $this, 'filter_wp_robots' ] );
		add_filter( 'wpseo_robots_array', [ $this, 'filter_seo_plugin_robots' ] );
		add_filter( 'rank_math/frontend/robots', [ $this, 'filter_seo_plugin_robots' ] );

		add_filter( 'wp_sitemaps_posts_query_args', [ $this, 'filter_sitemap_query_args' ], 10, 2 );
		add_filter( 'wpseo_exclude_from_sitemap_by_post_ids', [ $this, 'filter_yoast_sitemap_exclusions' ] );
		add_filter( 'rank_math/sitemap/entry', [ $this, 'filter_rank_math_sitemap_entry' ], 10, 3 );
	}

	/*
	|--------------------------------------------------------------------
	| Marker
	|--------------------------------------------------------------------
	*/

	/**
	 * The marker, empty when there is none. A value that isn't our JSON reads as none: get_option() unserializes
	 * before we see it, so anything but a string isn't ours.
	 *
	 * @return array { installed_at, stage_id, group_id, ids: { games, standings, tournaments, teams, leagues, seasons } }
	 */
	public function get(): array {
		$raw  = get_option( self::OPTION, '' );
		$data = is_string( $raw ) && '' !== $raw ? json_decode( $raw, true ) : null;

		if ( ! is_array( $data ) ) {
			return [];
		}

		$ids = is_array( $data['ids'] ?? null ) ? $data['ids'] : [];

		foreach ( self::GROUPS as $group ) {
			$ids[ $group ] = array_values( array_unique( array_filter( array_map( 'absint', (array) ( $ids[ $group ] ?? [] ) ) ) ) );
		}

		return [
			'installed_at' => absint( $data['installed_at'] ?? 0 ),
			'stage_id'     => absint( $data['stage_id'] ?? 0 ),
			'group_id'     => absint( $data['group_id'] ?? 0 ),
			'ids'          => array_intersect_key( $ids, array_flip( self::GROUPS ) ),
		];
	}

	/**
	 * Whether the site has sample results.
	 *
	 * @return bool
	 */
	public function exists(): bool {
		return [] !== $this->get();
	}

	/**
	 * Start a marker (the wizard, before its first sample game).
	 *
	 * @param int   $stage_id Wizard stage.
	 * @param int   $group_id Wizard group.
	 * @param array $ids      Group => ids the wizard made so far.
	 */
	public function start( int $stage_id, int $group_id, array $ids ): void {
		$this->save(
			[
				'installed_at' => time(),
				'stage_id'     => $stage_id,
				'group_id'     => $group_id,
				'ids'          => $ids,
			]
		);
	}

	/**
	 * Add ids to a group of the marker (no marker = nothing).
	 *
	 * @param string $group A GROUPS entry.
	 * @param int[]  $ids   Ids.
	 */
	public function add_ids( string $group, array $ids ): void {
		$data = $this->get();

		if ( ! $data || ! in_array( $group, self::GROUPS, true ) ) {
			return;
		}

		$data['ids'][ $group ] = array_merge( $data['ids'][ $group ], array_map( 'absint', $ids ) );

		$this->save( $data );
	}

	/**
	 * Save the marker.
	 *
	 * @param array $data Marker.
	 */
	private function save( array $data ): void {
		// Read on a game page and in sitemaps only: no autoload.
		update_option( self::OPTION, wp_json_encode( $data ), false );

		$this->noindex = null;
	}

	/**
	 * Drop the marker.
	 */
	public function clear(): void {
		delete_option( self::OPTION );

		$this->noindex = null;
	}

	/*
	|--------------------------------------------------------------------
	| Remove
	|--------------------------------------------------------------------
	*/

	/**
	 * Remove the sample results: the sample games (an edited one too), then one recalculation of the wizard's stage
	 * group, so its standing stays, empty and ready for real results (owner 2026-11-29: a deleted standing left the
	 * tournament without a table). A hard delete doesn't recalculate per game: `on_game_deleted()` runs on
	 * `delete_post`, after WordPress removed the game's `_sl_stage_id` meta. Teams, league, season, tournament and
	 * standing stay.
	 *
	 * @return array|WP_Error { games: int } removed.
	 */
	public function remove() {
		$data = $this->get();

		if ( ! $data ) {
			return new WP_Error( 'sl_sample_none', __( 'There are no sample results to remove.', 'sports-leagues' ), [ 'status' => 404 ] );
		}

		$removed = [ 'games' => 0 ];

		foreach ( $data['ids']['games'] as $post_id ) {
			if ( 'sl_game' === get_post_type( $post_id ) && wp_delete_post( $post_id, true ) ) {
				++$removed['games'];
			}
		}

		if ( $data['stage_id'] && $data['group_id'] ) {
			$this->plugin->standing->recalculate_group_standings( $data['stage_id'], $data['group_id'] );
		}

		$this->clear();

		return $removed;
	}

	/*
	|--------------------------------------------------------------------
	| Scores
	|--------------------------------------------------------------------
	*/

	/**
	 * Made-up scores of one game, the same every time for one seed: both sides' `_sl_scores_*` objects
	 * (Sports_Leagues_Game::save_game_data() `scores_home` / `scores_away`), outcome and points included.
	 *
	 * - Periods: a score per period; level after them = overtime when the format has one (an overtime that stays
	 *   level goes to a shootout when there is one), else a shootout, else a draw.
	 * - Innings: runs per inning; level = extra innings when the format allows them, else a draw.
	 * - Sets (sets, maps, games): best of N, points per set; a game that went to the deciding set is an `ov_*`
	 *   result when the site gives that outcome its own points (volleyball: 3-2 = 2 / 1), else `ft_*`.
	 * - Final score only: one number a side; level = a draw.
	 *
	 * @param string     $seed   Seed (the wizard run + the fixture index).
	 * @param array|null $format Sports_Leagues_Config::get_format(), null = read it.
	 * @param string     $sport  Sport slug, '' = the site's.
	 *
	 * @return array { home: array, away: array }
	 */
	public function get_sample_scores( string $seed, ?array $format = null, string $sport = '' ): array {

		$format = $format ?? Sports_Leagues_Config::get_format();
		$sport  = '' !== $sport ? $sport : (string) Sports_Leagues_Config::get_value( 'sport', '' );
		$state  = crc32( $seed );

		// A small seeded generator: mt_srand() would reseed every other caller's random numbers. Its high bits only:
		// the low bits of a power-of-two LCG repeat (bit 0 flips every call, so two coin flips always disagreed).
		$rand = static function ( int $min, int $max ) use ( &$state ): int {
			$state = ( $state * 1103515245 + 12345 ) & 0x7fffffff;

			return $max <= $min ? $min : $min + ( ( $state >> 16 ) % ( $max - $min + 1 ) );
		};

		switch ( $format['type'] ) {
			case 'sets':
				$sides = $this->score_sets( $format, $rand );
				break;

			case 'innings':
				$sides = $this->score_periods( $format, [ 0, 2 ], $rand, true );
				break;

			case 'simple':
				$home  = $rand( 110, 210 );
				$away  = $rand( 110, 210 );
				$sides = [
					[ 'final' => $home ],
					[ 'final' => $away ],
					$home === $away ? 'draw' : ( $home > $away ? 'ft_win' : 'ft_loss' ),
				];
				break;

			default:
				$sides = $this->score_periods( $format, self::PERIOD_RANGES[ $sport ] ?? [ 0, 3 ], $rand, false );
		}

		[ $home, $away, $outcome ] = $sides;

		$options = $this->plugin->helper->get_outcome_options();

		$home['outcome'] = $outcome;
		$away['outcome'] = $options[ $outcome ]['opp'];
		$home['pts']     = (string) $options[ $outcome ]['points'];
		$away['pts']     = (string) $options[ $away['outcome'] ]['points'];

		return [
			'home' => array_map( 'strval', $home ),
			'away' => array_map( 'strval', $away ),
		];
	}

	/**
	 * Periods or innings: [ home scores, away scores, home outcome ].
	 *
	 * @param array    $format  Game format.
	 * @param int[]    $range   [ min, max ] per period.
	 * @param callable $rand    Seeded generator ( min, max ).
	 * @param bool     $innings Innings: extra innings instead of overtime + shootout.
	 *
	 * @return array
	 */
	private function score_periods( array $format, array $range, callable $rand, bool $innings ): array {

		$home = [];
		$away = [];

		for ( $period = 1; $period <= $format['periods']['count']; $period++ ) {
			// Innings: mostly no runs.
			$home[ 'p' . $period ] = $innings ? max( 0, $rand( -2, $range[1] ) ) : $rand( $range[0], $range[1] );
			$away[ 'p' . $period ] = $innings ? max( 0, $rand( -2, $range[1] ) ) : $rand( $range[0], $range[1] );
		}

		$home['final'] = array_sum( $home );
		$away['final'] = array_sum( $away );

		if ( $home['final'] !== $away['final'] ) {
			return [ $home, $away, $home['final'] > $away['final'] ? 'ft_win' : 'ft_loss' ];
		}

		$home_wins = 1 === $rand( 0, 1 );

		if ( $innings ) {
			if ( empty( $format['overtime']['enabled'] ) ) {
				return [ $home, $away, 'draw' ];
			}

			// Level innings first, then the deciding one.
			$extra = $rand( 1, 3 );

			for ( $inning = 1; $inning <= $extra; $inning++ ) {
				$runs                  = $inning < $extra ? $rand( 0, 1 ) : 0;
				$home[ 'ov' . $inning ] = $runs + ( $inning === $extra && $home_wins ? $rand( 1, 2 ) : 0 );
				$away[ 'ov' . $inning ] = $runs + ( $inning === $extra && ! $home_wins ? $rand( 1, 2 ) : 0 );
			}

			$home['final'] += $this->sum_keys( $home, 'ov' );
			$away['final'] += $this->sum_keys( $away, 'ov' );

			return [ $home, $away, $home_wins ? 'ov_win' : 'ov_loss' ];
		}

		$overtime = ! empty( $format['overtime']['enabled'] );
		$shootout = ! empty( $format['shootout']['enabled'] );

		if ( $overtime ) {
			// With a shootout to follow, half the overtimes stay level.
			$decided = ! $shootout || 1 === $rand( 0, 1 );
			$base    = $rand( $range[0], max( $range[0], intdiv( $range[1], 3 ) ) );

			$home['ov1'] = $base + ( $decided && $home_wins ? max( 1, intdiv( $range[1], 4 ) ) : 0 );
			$away['ov1'] = $base + ( $decided && ! $home_wins ? max( 1, intdiv( $range[1], 4 ) ) : 0 );

			$home['final'] += $home['ov1'];
			$away['final'] += $away['ov1'];

			if ( $decided ) {
				return [ $home, $away, $home_wins ? 'ov_win' : 'ov_loss' ];
			}
		}

		if ( $shootout ) {
			$loser = $rand( 1, 4 );

			$home['pen'] = $home_wins ? $loser + 1 : $loser;
			$away['pen'] = $home_wins ? $loser : $loser + 1;

			return [ $home, $away, $home_wins ? 'pen_win' : 'pen_loss' ];
		}

		return [ $home, $away, 'draw' ];
	}

	/**
	 * Sets, maps or games: [ home scores, away scores, home outcome ]. `final` = sets won, p1..pN = points per set.
	 *
	 * @param array    $format Game format.
	 * @param callable $rand   Seeded generator ( min, max ).
	 *
	 * @return array
	 */
	private function score_sets( array $format, callable $rand ): array {

		$best_of   = max( 1, (int) $format['sets']['best_of'] );
		$needed    = intdiv( $best_of, 2 ) + 1;
		$loser_won = $rand( 0, $needed - 1 );
		$played    = $needed + $loser_won;
		$home_wins = 1 === $rand( 0, 1 );

		// The winner takes the last set; the loser's sets fall anywhere before it.
		$order = array_merge( array_fill( 0, $loser_won, false ), array_fill( 0, $needed - 1, true ) );

		for ( $index = count( $order ) - 1; $index > 0; $index-- ) {
			$swap           = $rand( 0, $index );
			$keep           = $order[ $index ];
			$order[ $index ] = $order[ $swap ];
			$order[ $swap ] = $keep;
		}

		$order[] = true;

		$home = [];
		$away = [];

		foreach ( $order as $index => $winner_takes ) {
			$number = $index + 1;
			$to     = $number === $best_of && $format['sets']['decider_to'] > 0 ? (int) $format['sets']['decider_to'] : (int) $format['sets']['points_to'];
			$to     = max( 1, $to );

			if ( $to <= 1 ) {
				$won  = 1;
				$lost = 0;
			} elseif ( $format['sets']['win_by'] >= 2 && 0 === $rand( 0, 3 ) ) {
				// Past the target: two clear points.
				$lost = $to - 1 + $rand( 0, 3 );
				$won  = $lost + 2;
			} else {
				$won  = $to;
				$lost = $rand( 0, $to - 2 );
			}

			$home_takes = $winner_takes === $home_wins;

			$home[ 'p' . $number ] = $home_takes ? $won : $lost;
			$away[ 'p' . $number ] = $home_takes ? $lost : $won;
		}

		$home['final'] = $home_wins ? $needed : $loser_won;
		$away['final'] = $home_wins ? $loser_won : $needed;

		$points      = $this->plugin->helper->get_outcome_options();
		$own_points  = '' !== (string) $points['ov_win']['points'] && (string) $points['ov_win']['points'] !== (string) $points['ft_win']['points'];
		$went_deeper = $played === $best_of && $best_of >= 3 && $own_points;
		$prefix      = $went_deeper ? 'ov' : 'ft';

		return [ $home, $away, $prefix . ( $home_wins ? '_win' : '_loss' ) ];
	}

	/**
	 * Sum of the `{prefix}N` keys of a score array.
	 *
	 * @param array  $scores Scores.
	 * @param string $prefix Key prefix.
	 *
	 * @return int
	 */
	private function sum_keys( array $scores, string $prefix ): int {
		$sum = 0;

		foreach ( $scores as $key => $value ) {
			if ( preg_match( '/^' . $prefix . '\d+$/', (string) $key ) ) {
				$sum += (int) $value;
			}
		}

		return $sum;
	}

	/*
	|--------------------------------------------------------------------
	| Search
	|--------------------------------------------------------------------
	*/

	/**
	 * Whether a post's page is kept out of search: a sample game.
	 *
	 * @param int $post_id Post ID.
	 *
	 * @return bool
	 */
	public function is_noindex( int $post_id ): bool {
		return isset( $this->get_noindex()[ $post_id ] );
	}

	/**
	 * Sample game ids.
	 *
	 * @return int[]
	 */
	public function get_noindex_ids(): array {
		return array_keys( $this->get_noindex() );
	}

	/**
	 * Sample game id => true, read once per request.
	 *
	 * @return array
	 */
	private function get_noindex(): array {
		if ( null === $this->noindex ) {
			$this->noindex = array_fill_keys( $this->get()['ids']['games'] ?? [], true );
		}

		return $this->noindex;
	}

	/**
	 * The current request is a sample game's page.
	 *
	 * @return bool
	 */
	private function is_sample_game_page(): bool {
		return is_singular( 'sl_game' ) && $this->is_noindex( (int) get_queried_object_id() );
	}

	/**
	 * `wp_robots`: `noindex, follow` on a sample game's page.
	 *
	 * @param mixed $robots Directives (a filter value).
	 *
	 * @return mixed
	 */
	public function filter_wp_robots( $robots ) {
		if ( ! is_array( $robots ) || ! $this->is_sample_game_page() ) {
			return $robots;
		}

		$robots['noindex'] = true;
		$robots['follow']  = true;

		unset( $robots['index'], $robots['nofollow'] );

		return $robots;
	}

	/**
	 * Yoast SEO / Rank Math robots arrays (`index` => 'noindex', `follow` => 'follow') on a sample game's page.
	 *
	 * @param mixed $robots Directives (a filter value).
	 *
	 * @return mixed
	 */
	public function filter_seo_plugin_robots( $robots ) {
		if ( ! is_array( $robots ) || ! $this->is_sample_game_page() ) {
			return $robots;
		}

		$robots['index']  = 'noindex';
		$robots['follow'] = 'follow';

		return $robots;
	}

	/**
	 * Core sitemaps: the game sitemap leaves the sample games out.
	 *
	 * @param mixed  $args      WP_Query args (a filter value).
	 * @param string $post_type Post type.
	 *
	 * @return mixed
	 */
	public function filter_sitemap_query_args( $args, $post_type ) {
		if ( 'sl_game' !== $post_type || ! is_array( $args ) ) {
			return $args;
		}

		$ids = $this->get_noindex_ids();

		if ( $ids ) {
			$args['post__not_in'] = array_merge( (array) ( $args['post__not_in'] ?? [] ), $ids );
		}

		return $args;
	}

	/**
	 * Yoast SEO sitemaps: leave the sample games out.
	 *
	 * @param mixed $ids Excluded post ids (a filter value).
	 *
	 * @return array
	 */
	public function filter_yoast_sitemap_exclusions( $ids ) {
		return array_merge( is_array( $ids ) ? $ids : [], $this->get_noindex_ids() );
	}

	/**
	 * Rank Math sitemaps: false drops a sample game's entry.
	 *
	 * @param array|false $url   Sitemap entry.
	 * @param string      $type  Entry type (post, term, user).
	 * @param mixed       $entry The post (a filter value).
	 *
	 * @return array|false
	 */
	public function filter_rank_math_sitemap_entry( $url, $type, $entry ) {
		if ( 'post' !== $type || ! is_object( $entry ) || 'sl_game' !== ( $entry->post_type ?? '' ) ) {
			return $url;
		}

		return $this->is_noindex( (int) ( $entry->ID ?? 0 ) ) ? false : $url;
	}
}
