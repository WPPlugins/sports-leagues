<?php
/**
 * Sports Leagues :: Game.
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Game extends Sports_Leagues_DB {

	/**
	 * Table name without the WordPress prefix.
	 *
	 * @var string
	 * @since 0.15.0
	 */
	protected string $table = 'sl_games';

	/**
	 * Primary key of the table ( the sl_game post ID ).
	 *
	 * @var string
	 * @since 0.15.0
	 */
	protected string $primary_key = 'game_id';

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 * @since  0.1.0
	 */
	protected $plugin = null;

	/**
	 * Per-request copy of the password-protected game IDs; null = not loaded.
	 *
	 * @var int[]|null
	 * @since 0.15.0
	 */
	protected ?array $protected_game_ids = null;

	/**
	 * Per-request copy of the games live in wp-admin ( get_admin_live_games() ); null = not read.
	 *
	 * @var array[]|null
	 * @since 0.15.0
	 */
	protected ?array $admin_live_games = null;

	/**
	 * Constructor.
	 * Register Custom Post Types.
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 *
	 * @since  0.1.0
	 */
	public function __construct( $plugin ) {

		// Save core plugin to var
		$this->plugin = $plugin;

		// Register CPT
		$this->register_post_type( $plugin );

		// Run hooks
		$this->hooks();
	}

	/**
	 * Register Custom Post Type
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 *
	 * @since 0.1.0
	 */
	public function register_post_type( $plugin ) {

		$permalink_structure = $plugin->options->get_permalink_structure();
		$permalink_slug      = empty( $permalink_structure['game'] ) ? 'game' : $permalink_structure['game'];

		// Register this CPT.
		$labels = [
			'name'               => _x( 'Game', 'Post type general name', 'sports-leagues' ),
			'singular_name'      => _x( 'Game', 'Post type singular name', 'sports-leagues' ),
			'menu_name'          => _x( 'Game', 'Admin Menu text', 'sports-leagues' ),
			'name_admin_bar'     => _x( 'Game', 'Add New on Toolbar', 'sports-leagues' ),
			'add_new'            => __( 'Add New', 'sports-leagues' ),
			'add_new_item'       => __( 'Add New Game', 'sports-leagues' ),
			'new_item'           => __( 'New Game', 'sports-leagues' ),
			'edit_item'          => __( 'Edit Game', 'sports-leagues' ),
			'view_item'          => __( 'View Game', 'sports-leagues' ),
			'all_items'          => __( 'Games', 'sports-leagues' ),
			'search_items'       => __( 'Search Games', 'sports-leagues' ),
			'not_found'          => __( 'No Games found.', 'sports-leagues' ),
			'not_found_in_trash' => __( 'No Games found in Trash.', 'sports-leagues' ),
		];

		$args = [
			'capability_type'    => 'post',
			'has_archive'        => 'yes' === Sports_Leagues_Options::get_value( 'post_type_archives__game' ),
			'hierarchical'       => false,
			'labels'             => $labels,
			'public'             => true,
			'publicly_queryable' => true,
			'rewrite'            => [ 'slug' => $permalink_slug ],
			'show_in_admin_bar'  => true,
			'show_in_menu'       => 'edit.php?post_type=sl_tournament',
			'show_ui'            => true,
			'supports'           => [ 'thumbnail', 'comments' ],
		];

		$capabilities = Sports_Leagues::get_admin_only_capabilities();
		if ( ! empty( $capabilities ) ) {
			$args['capabilities'] = $capabilities;
		}

		register_post_type( 'sl_game', $args );
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since  0.1.0
	 */
	public function hooks() {

		add_action( 'load-post.php', [ $this, 'init_metaboxes' ] );
		add_action( 'load-post-new.php', [ $this, 'init_metaboxes' ] );
		add_action( 'save_post_sl_game', [ $this, 'save_metabox' ], 10, 2 );

		// Keep sl_games publish-only on every status change ( Quick Edit, bulk edit, REST, cron publish )
		add_action( 'transition_post_status', [ $this, 'on_transition_post_status' ], 10, 3 );

		// A game saved in this request can change the password-protected list
		add_action( 'clean_post_cache', [ $this, 'reset_protected_game_ids' ] );

		// Games list: columns, cells, row actions and the filter bar are Sports_Leagues_Games_List (0.15.0 5b.3b)
		add_filter( 'manage_edit-sl_game_sortable_columns', [ $this, 'sortable_columns' ] );
		add_filter( 'views_edit-sl_game', [ $this, 'add_result_views' ] );
		add_filter( 'posts_clauses', [ $this, 'filter_list_clauses' ], 10, 2 );

		add_action( 'admin_enqueue_scripts', [ $this, 'admin_enqueue_scripts' ] );

		// Game editor (0.15.0 5b.5b): the Vue shell under the title on a set-up game; the old app and the
		// CMB2 box sit in its slot until 5b.5e.
		add_action( 'edit_form_after_title', [ $this, 'render_editor' ] );
		add_filter( 'get_user_option_screen_layout_sl_game', [ $this, 'editor_screen_layout' ] );
		add_filter( 'admin_body_class', [ $this, 'editor_body_class' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'load_data_to_script' ] );

		// Recalculate stats on game untrashed
		add_action( 'untrashed_post', [ $this, 'on_game_untrashed' ] );
		add_action( 'admin_notices', [ $this, 'on_game_untrashed_notices' ] );

		// Remove stats on post delete
		add_action( 'trashed_post', [ $this, 'on_game_trashed' ] );
		add_action( 'delete_post', [ $this, 'on_game_deleted' ] );

		// Admin Table filters
		add_filter( 'disable_months_dropdown', [ $this, 'disable_months_dropdown' ], 10, 2 );
		add_filter( 'pre_get_posts', [ $this, 'handle_custom_filter' ] );

		// Render Custom Content below
		add_action(
			'sports-leagues/tmpl-game/after_wrapper',
			function ( $game ) {

				$content_below = get_post_meta( $game->ID, '_sl_bottom_content', true );

				if ( trim( $content_below ) ) {
					echo '<div class="anwp-b-wrap mt-4">' . do_shortcode( $content_below ) . '</div>';
				}
			}
		);

		add_action( 'rest_api_init', [ $this, 'add_rest_routes' ] );
	}

	public function add_rest_routes() {
		register_rest_route(
			'sports-leagues/public',
			'/games/load_more_games/',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'load_more_games' ],
				'permission_callback' => function () {
					return true;
				},
			]
		);

		register_rest_route(
			'sports-leagues/public',
			'/game/get-game-tooltip-core/(?P<game_id>[0-9]+)',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'get_game_card' ],
				'permission_callback' => function () {
					return true;
				},
			]
		);

		register_rest_route(
			'sports-leagues/v1',
			'/games/(?P<game_id>[0-9]+)/result',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'save_list_result' ],
				'permission_callback' => [ $this, 'check_result_permission' ],
				'args'                => [
					'game_id'    => [
						'required' => true,
						'type'     => 'integer',
						'minimum'  => 1,
					],
					'home_score' => [
						'required' => true,
						'type'     => 'integer',
						'minimum'  => 0,
						'maximum'  => 9999,
					],
					'away_score' => [
						'required' => true,
						'type'     => 'integer',
						'minimum'  => 0,
						'maximum'  => 9999,
					],
					'result'     => [
						'required' => true,
						'type'     => 'string',
						'enum'     => array_keys( $this->plugin->helper->get_outcome_options() ),
					],
				],
			]
		);
	}

	/**
	 * Games list "Add result" needs manage_options and the right to edit that game.
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return bool|WP_Error
	 * @since 0.15.0
	 */
	public function check_result_permission( WP_REST_Request $request ) {
		if ( current_user_can( 'manage_options' ) && current_user_can( 'edit_post', absint( $request->get_param( 'game_id' ) ) ) ) {
			return true;
		}

		return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to do that.', 'sports-leagues' ), [ 'status' => rest_authorization_required_code() ] );
	}

	/**
	 * Games list "Add result": final scores + the home outcome of a published, set-up game. Goes through
	 * the Games import's Update path (meta, sl_games row, points from Sport Setup, title, cache), then
	 * recalculates the game's standing. Events, player stats and `sports-leagues/game/after_save` are
	 * left alone: they read the editor's form.
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response|WP_Error
	 * @since 0.15.0
	 */
	public function save_list_result( WP_REST_Request $request ) {
		$game_id = absint( $request->get_param( 'game_id' ) );

		if ( 'sl_game' !== get_post_type( $game_id ) || 'publish' !== get_post_status( $game_id ) ) {
			return new WP_Error( 'sl_game_result', __( 'Only a published game can get a result here. Open the game to edit it.', 'sports-leagues' ), [ 'status' => 400 ] );
		}

		if ( $this->is_live_locked( $game_id ) ) {
			return new WP_Error( 'sl_game_live', __( 'This game is being reported live. Its result is saved from the Live Desk.', 'sports-leagues' ), [ 'status' => 409 ] );
		}

		$saved = $this->plugin->data_port->update_game_result(
			$game_id,
			[
				'home_score' => (string) absint( $request->get_param( 'home_score' ) ),
				'away_score' => (string) absint( $request->get_param( 'away_score' ) ),
				'result'     => sanitize_key( $request->get_param( 'result' ) ),
			]
		);

		if ( 'updated' !== ( $saved['state'] ?? '' ) ) {
			return new WP_Error( 'sl_game_result', wp_strip_all_tags( (string) ( $saved['message'] ?? '' ) ), [ 'status' => 400 ] );
		}

		$this->plugin->standing->calculate_standing_prepare( $game_id );

		$row = $this->get_row( $game_id );

		return rest_ensure_response(
			[
				'game'   => [
					'id'           => $game_id,
					'home_score'   => (string) ( $row['home_scores'] ?? '' ),
					'away_score'   => (string) ( $row['away_scores'] ?? '' ),
					'home_outcome' => (string) ( $row['home_outcome'] ?? '' ),
					'away_outcome' => (string) ( $row['away_outcome'] ?? '' ),
					'finished'     => 1 === absint( $row['finished'] ?? 0 ),
				],
				'counts' => $this->get_result_counts(),
			]
		);
	}

	/**
	 * Games being reported live, as wp-admin shows them ( the Games list, the Dashboard ): keyed by game ID.
	 * Core has no live data of its own - Premium answers the filter from its live rows. Only a published,
	 * set-up game that isn't finished counts ( a row in sl_games ), so every reader agrees on the list.
	 *
	 * @return array[] Game ID => {
	 *     state: live|break, home: int, away: int ( running score of the two listing slots ),
	 *     chip: string ( "Q3", "Half-time" - the period, no clock ), reporter: string ( display name, '' when an import feeds the game ),
	 *     source: string, desk_url: string ( '' when the current user can't open the Live Desk )
	 * }
	 * @since 0.15.0
	 */
	public function get_admin_live_games(): array {
		global $wpdb;

		if ( null !== $this->admin_live_games ) {
			return $this->admin_live_games;
		}

		/**
		 * Filters the games live now, for wp-admin ( Premium live scoring fills it ).
		 *
		 * @since 0.15.0
		 *
		 * @param array[] $games Game ID => { state: live|break, home, away, chip, reporter, source, desk_url }.
		 */
		$found = apply_filters( 'sports-leagues/admin/live_games', [] );
		$games = [];

		foreach ( is_array( $found ) ? $found : [] as $game_id => $game ) {
			$game_id = absint( $game_id );

			if ( ! $game_id || ! is_array( $game ) || ! in_array( $game['state'] ?? '', [ 'live', 'break' ], true ) ) {
				continue;
			}

			$games[ $game_id ] = [
				'state'    => (string) $game['state'],
				'home'     => absint( $game['home'] ?? 0 ),
				'away'     => absint( $game['away'] ?? 0 ),
				'chip'     => is_scalar( $game['chip'] ?? null ) ? sanitize_text_field( (string) $game['chip'] ) : '',
				'reporter' => is_scalar( $game['reporter'] ?? null ) ? sanitize_text_field( (string) $game['reporter'] ) : '',
				'source'   => is_scalar( $game['source'] ?? null ) ? sanitize_key( (string) $game['source'] ) : '',
				'desk_url' => is_scalar( $game['desk_url'] ?? null ) ? esc_url_raw( (string) $game['desk_url'] ) : '',
			];
		}

		if ( $games ) {
			$ids = implode( ',', array_keys( $games ) );

			// phpcs:ignore WordPress.DB.DirectDatabaseQuery, WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- $ids are absint() keys.
			$open = array_map( 'absint', (array) $wpdb->get_col( "SELECT game_id FROM {$wpdb->prefix}sl_games WHERE finished = 0 AND game_id IN ({$ids})" ) );

			$games = array_intersect_key( $games, array_flip( $open ) );
		}

		$this->admin_live_games = $games;

		return $games;
	}

	/**
	 * Forget the live games read for this request ( scenarios that change a live row and read again in one process ).
	 *
	 * @return void
	 * @since 0.15.0
	 */
	public function reset_admin_live_games(): void {
		$this->admin_live_games = null;
	}

	/**
	 * Is the game's result locked by live reporting? While a reporter has the game live ( Premium: a hand-reported
	 * live row, live or on a break - not an API-fed one ), the Live Desk owns its status, scores and events: the
	 * editor, the role editor, the Games list and the Data import must not write them ( a tab opened before
	 * Go Live would delete the reporter's events and overwrite the score ). Read fresh on every call.
	 *
	 * @param int $game_id Game ID.
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	public function is_live_locked( int $game_id ): bool {

		/**
		 * Filters whether live reporting locks a game's result ( Premium live scoring answers it ).
		 *
		 * @since 0.15.0
		 *
		 * @param bool $locked  False by default.
		 * @param int  $game_id Game ID.
		 */
		return true === apply_filters( 'sports-leagues/game/live_locked', false, $game_id );
	}

	/**
	 * Game data without the keys the live lock keeps ( status, scores + outcome ) while the game is locked.
	 *
	 * @param int   $game_id Game ID.
	 * @param array $data    save_game_data() input.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function drop_live_locked_data( int $game_id, array $data ): array {

		$locked_keys = [ 'status', 'scores_home', 'scores_away' ];

		if ( ! array_intersect_key( $data, array_flip( $locked_keys ) ) || ! $this->is_live_locked( $game_id ) ) {
			return $data;
		}

		return array_diff_key( $data, array_flip( $locked_keys ) );
	}

	/**
	 * The Live Desk link of a game that isn't live yet ( "Report Live" ), '' when there is no live reporting
	 * or the current user can't report this game. Ask only for a published, set-up game that isn't finished.
	 *
	 * @param int $game_id Game ID.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public function get_live_report_url( int $game_id ): string {

		/**
		 * Filters the link that starts live reporting of a game ( Premium live scoring: its Live Desk ).
		 *
		 * @since 0.15.0
		 *
		 * @param string $url     '' = no link.
		 * @param int    $game_id Game ID.
		 */
		$url = apply_filters( 'sports-leagues/admin/live_report_url', '', $game_id );

		return is_string( $url ) ? esc_url_raw( $url ) : '';
	}

	/**
	 * Waiting for a result: a published, set-up game (a row in sl_games) whose kickoff has passed,
	 * not finished, no special status, not being reported live. Shared by the Dashboard and the Games list.
	 *
	 * @param string $alias Table alias of sl_games, '' for none.
	 * @param string $now   Site-local Y-m-d H:i:s, '' for now.
	 *
	 * @return string Prepared SQL condition.
	 * @since 0.15.0
	 */
	public static function get_waiting_where( string $alias = '', string $now = '' ): string {
		global $wpdb;

		$col = preg_match( '/^[a-z_]+$/', $alias ) ? $alias . '.' : '';
		$now = '' === $now ? current_time( 'mysql' ) : $now;

		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- $col is a checked alias.
		$where = $wpdb->prepare( "{$col}finished = 0 AND {$col}special_status = '' AND {$col}kickoff > '1000-01-01 00:00:00' AND {$col}kickoff <= %s", $now );

		// A game on the Live Desk has its result on the way: it's "Live", not "Waiting" ( keys are absint() ).
		$live_ids = array_keys( sports_leagues()->game->get_admin_live_games() );

		if ( $live_ids ) {
			$where .= " AND {$col}game_id NOT IN (" . implode( ',', $live_ids ) . ')';
		}

		return $where;
	}

	/**
	 * Is the away team listed first ( Settings › "Team listed first" )?
	 *
	 * The sl_games `home_team` / `away_team` columns ( and `_sl_team_home` / `_sl_team_away` ) are listing
	 * slots: the first slot holds the team printed first. With "away" the real home team sits in the second
	 * slot - the NBA / NFL importers store it there and the standing calculators read it that way. So output
	 * prints the slots in their order and never swaps them; only a venue question ( home / road, vs / @, the
	 * home venue ) goes through get_home_slot() / plays_at_home().
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	public static function is_away_first(): bool {
		return 'away' === Sports_Leagues_Options::get_value( 'team_listed_first' );
	}

	/**
	 * The slot that holds the real home team.
	 *
	 * @return string 'home' ( the first slot ) | 'away' ( the second slot, away team listed first ).
	 * @since 0.15.0
	 */
	public static function get_home_slot(): string {
		return self::is_away_first() ? 'away' : 'home';
	}

	/**
	 * Does the team play this game at home ( the real venue, not the listing slot )?
	 *
	 * @param object|array $game    sl_games row ( `home_team`, `away_team` ).
	 * @param int          $team_id Team ID.
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	public static function plays_at_home( $game, int $team_id ): bool {

		$game = (object) $game;
		$slot = self::get_home_slot() . '_team';

		return $team_id > 0 && absint( $game->{$slot} ?? 0 ) === $team_id;
	}

	/**
	 * The "round · stage" group label of a game row ( game lists with `group_by` = round_stage ).
	 *
	 * The stage title, led by the round title when the round has its own name: not on a group stage, not the
	 * default "Round Title", not a copy of the stage title. One builder for the list and Load More, so a loaded
	 * batch prints the label the first page printed ( 0.15.0 step 7.9b, board 23: a middle dot, was " - " ).
	 *
	 * @param object $game sl_games row ( tournament_id, stage_id, round_id ).
	 *
	 * @return string '' when the stage isn't found.
	 * @since 0.15.0
	 */
	public static function get_round_stage_label( $game ): string {
		$tournament_obj = sports_leagues()->tournament->get_tournament( $game->tournament_id ?? 0 );

		if ( empty( $tournament_obj->stages ) ) {
			return '';
		}

		$stage_obj = array_values( wp_list_filter( $tournament_obj->stages, [ 'id' => $game->stage_id ?? 0 ] ) )[0] ?? null;

		if ( empty( $stage_obj ) ) {
			return '';
		}

		$parts     = [ $stage_obj->title ];
		$round_obj = array_values( wp_list_filter( $stage_obj->rounds ?? [], [ 'id' => $game->round_id ?? 0 ] ) )[0] ?? null;

		if ( 'group' !== $stage_obj->type && $round_obj && $round_obj->title && __( 'Round Title', 'sports-leagues' ) !== $round_obj->title && $round_obj->title !== $stage_obj->title ) {
			array_unshift( $parts, $round_obj->title );
		}

		return implode( ' · ', $parts );
	}

	/**
	 * The kickoff day ( site time, Y-m-d ) of a game row, '' without a kickoff.
	 *
	 * Game lists print a run of same-day rows with the date once ( `same_day`, board 20c ).
	 *
	 * @param object $game sl_games row.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public static function get_kickoff_day( $game ): string {

		$day = substr( (string) ( $game->kickoff ?? '' ), 0, 10 );

		return $day > '1000-01-01' ? $day : '';
	}

	/**
	 * Games waiting for a result and finished games (published + set up, rows in sl_games).
	 *
	 * @return array {waiting: int, finished: int}
	 * @since 0.15.0
	 */
	public function get_result_counts(): array {
		global $wpdb;

		$waiting_where = self::get_waiting_where();

		// phpcs:disable WordPress.DB.DirectDatabaseQuery, WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- $waiting_where is prepared.
		$waiting  = absint( $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}sl_games WHERE {$waiting_where}" ) );
		$finished = absint( $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}sl_games WHERE finished = 1" ) );
		// phpcs:enable WordPress.DB.DirectDatabaseQuery, WordPress.DB.PreparedSQL.InterpolatedNotPrepared

		return [
			'waiting'  => $waiting,
			'finished' => $finished,
		];
	}

	/**
	 * IDs of published games with a post password.
	 *
	 * "sl_games" holds published games only, so the password is the one thing a game list
	 * can't see without "wp_posts". This list is almost always empty, which is why it is
	 * looked up once and cached instead of joined into every games query.
	 *
	 * @return int[]
	 * @since 0.15.0
	 */
	public function get_protected_game_ids(): array {

		if ( null !== $this->protected_game_ids ) {
			return $this->protected_game_ids;
		}

		// Stored wrapped: an empty list has to be told apart from "not cached"
		$cache_key = 'SL-GAMES-PROTECTED__ids';
		$cached    = sports_leagues()->cache->get( $cache_key, 'sl_game' );

		if ( is_array( $cached ) && isset( $cached['ids'] ) && is_array( $cached['ids'] ) ) {
			$this->protected_game_ids = array_map( 'absint', $cached['ids'] );

			return $this->protected_game_ids;
		}

		global $wpdb;

		$this->protected_game_ids = array_map( 'absint', $wpdb->get_col( "SELECT ID FROM {$wpdb->posts} WHERE post_type = 'sl_game' AND post_status = 'publish' AND post_password <> ''" ) );

		sports_leagues()->cache->set( $cache_key, [ 'ids' => $this->protected_game_ids ], 'sl_game' );

		return $this->protected_game_ids;
	}

	/**
	 * Forget the per-request copy of the password-protected game IDs.
	 *
	 * The cached copy is in the "sl_game" group, which the cache class flushes on every game save.
	 *
	 * @since 0.15.0
	 */
	public function reset_protected_game_ids() {
		$this->protected_game_ids = null;
	}

	/**
	 * Get array of games for widgets and shortcodes.
	 *
	 * @param object|array $options
	 *
	 * @param string       $result
	 *
	 * @return array|null|object
	 * @since 0.5.5
	 */
	public function get_games_extended( $options, $result = '' ) {

		global $wpdb;

		$options = (object) wp_parse_args(
			$options,
			[
				'tournament_id'      => '',
				'stage_id'           => '',
				'season_id'          => '',
				'league_id'          => '',
				'group_id'           => '',
				'round_id'           => '',
				'venue_id'           => '',
				'date_from'          => '',
				'date_to'            => '',
				'finished'           => '',
				'filter_by_team'     => '',
				'h2h'                => '',
				'filter_by_game_day' => '',
				'days_offset'        => '',
				'days_offset_to'     => '',
				'priority'           => '',
				'sort_by_date'       => '',
				'sort_by_game_day'   => '',
				'limit'              => '',
				'kickoff_before'     => '',
				'exclude_ids'        => '',
				'include_ids'        => '',
				'team_a'             => '',
				'team_b'             => '',
				'offset'             => '',
				'include_protected'  => false,
			]
		);

		$query = "
		SELECT *
		FROM {$wpdb->prefix}sl_games
		WHERE 1=1
		";

		/*
		|--------------------------------------------------------------------
		| WHERE not password-protected (SL-BUG-093)
		|--------------------------------------------------------------------
		| A game list is public output: pages, widgets and the public routes that take ids
		| from the visitor. Admin and editing callers pass "include_protected".
		*/
		if ( ! $options->include_protected ) {
			$protected_ids = $this->get_protected_game_ids();

			if ( $protected_ids ) {
				$protected_format = implode( ', ', array_fill( 0, count( $protected_ids ), '%d' ) );

				$query .= $wpdb->prepare( " AND game_id NOT IN ({$protected_format})", $protected_ids ); // phpcs:ignore
			}
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by tournament_id
		|--------------------------------------------------------------------
		*/
		if ( absint( $options->tournament_id ) ) {
			$query .= $wpdb->prepare( ' AND tournament_id = %d ', $options->tournament_id );
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by stage_id
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->stage_id ) {
			$query .= $wpdb->prepare( ' AND stage_id = %d ', $options->stage_id );
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by season_id
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->season_id ) {
			$query .= $wpdb->prepare( ' AND season_id = %d ', $options->season_id );
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by league_id
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->league_id ) {
			$query .= $wpdb->prepare( ' AND league_id = %d ', $options->league_id );
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by group_id
		|--------------------------------------------------------------------
		*/
		if ( absint( $options->group_id ) ) {
			$query .= $wpdb->prepare( ' AND group_id = %d ', $options->group_id );
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by round_id
		|--------------------------------------------------------------------
		*/
		if ( absint( $options->round_id ) ) {
			$query .= $wpdb->prepare( ' AND round_id = %d ', $options->round_id );
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by venue_id
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->venue_id ) {
			$query .= $wpdb->prepare( ' AND venue_id = %d ', $options->venue_id );
		}

		/*
		|--------------------------------------------------------------------
		| WHERE exclude ids
		|--------------------------------------------------------------------
		*/
		if ( trim( $options->exclude_ids ) ) {
			$exclude_ids = wp_parse_id_list( $options->exclude_ids );

			if ( ! empty( $exclude_ids ) && is_array( $exclude_ids ) && count( $exclude_ids ) ) {

				// Prepare exclude format and placeholders
				$exclude_placeholders = array_fill( 0, count( $exclude_ids ), '%s' );
				$exclude_format       = implode( ', ', $exclude_placeholders );

				$query .= $wpdb->prepare( " AND game_id NOT IN ({$exclude_format})", $exclude_ids ); // phpcs:ignore
			}
		}

		/*
		|--------------------------------------------------------------------
		| WHERE include ids
		|--------------------------------------------------------------------
		*/
		if ( trim( $options->include_ids ) ) {
			$include_ids = wp_parse_id_list( $options->include_ids );

			if ( ! empty( $include_ids ) && is_array( $include_ids ) && count( $include_ids ) ) {

				// Prepare include format and placeholders
				$include_placeholders = array_fill( 0, count( $include_ids ), '%s' );
				$include_format       = implode( ', ', $include_placeholders );

				$query .= $wpdb->prepare( " AND game_id IN ({$include_format})", $include_ids ); // phpcs:ignore
			}
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by date_to
		|--------------------------------------------------------------------
		*/
		if ( trim( $options->date_to ) ) {
			$date_to = explode( ' ', $options->date_to )[0];

			if ( sports_leagues()->helper->validate_date( $date_to, 'Y-m-d' ) ) {
				$query .= $wpdb->prepare( ' AND kickoff <= %s ', $date_to . ' 23:59:59' );
			}
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by kickoff_before
		|--------------------------------------------------------------------
		*/
		if ( trim( $options->kickoff_before ) ) {

			if ( sports_leagues()->helper->validate_date( $options->kickoff_before ) ) {
				$query .= $wpdb->prepare( ' AND kickoff < %s ', $options->kickoff_before );
			}
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by date_from
		|--------------------------------------------------------------------
		*/
		if ( trim( $options->date_from ) ) {
			$date_from = explode( ' ', $options->date_from )[0];

			if ( sports_leagues()->helper->validate_date( $date_from, 'Y-m-d' ) ) {
				$query .= $wpdb->prepare( ' AND kickoff >= %s ', $date_from . ' 00:00:00' );
			}
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by finished
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->finished ) {
			$query .= $wpdb->prepare( ' AND finished = %d ', $options->finished );
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by team
		|--------------------------------------------------------------------
		*/
		if ( absint( $options->filter_by_team ) ) {

			$teams  = wp_parse_id_list( $options->filter_by_team );
			$format = implode( ', ', array_fill( 0, count( $teams ), '%d' ) );

			$query .= $wpdb->prepare( " AND ( home_team IN ({$format}) OR away_team IN ({$format}) ) ", array_merge( $teams, $teams ) ); // phpcs:ignore
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by team a/b
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $options->team_a ) ) {
			$query .= $wpdb->prepare( ' AND home_team = %d ', $options->team_a );
		}

		if ( ! empty( $options->team_b ) ) {
			$query .= $wpdb->prepare( ' AND away_team = %d ', $options->team_b );
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by h2h
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->h2h ) {

			$teams = explode( ',', $options->h2h );
			if ( ! empty( $teams[0] ) && ! empty( $teams[1] ) && absint( $teams[0] ) && absint( $teams[1] ) ) {
				$query .= $wpdb->prepare(
					' AND ( ( home_team = %d AND away_team = %d ) OR ( home_team = %d AND away_team = %d ) )',
					$teams[0],
					$teams[1],
					$teams[1],
					$teams[0]
				);
			}
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by game_day
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->filter_by_game_day ) {

			$game_days = wp_parse_id_list( $options->filter_by_game_day );
			$format    = implode( ', ', array_fill( 0, count( $game_days ), '%d' ) );

			$query .= $wpdb->prepare( " AND game_day IN ({$format}) ", $game_days ); // phpcs:ignore
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by days offset
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->days_offset ) {

			$days_offset = intval( $options->days_offset );

			if ( $days_offset < 0 ) {
				$query .= $wpdb->prepare( " AND kickoff >= DATE_SUB(CURDATE(), INTERVAL %d DAY) ", absint( $days_offset ) ); // phpcs:ignore
			} else {
				$query .= $wpdb->prepare( " AND kickoff >= DATE_ADD(CURDATE(), INTERVAL %d DAY) ", absint( $days_offset ) ); // phpcs:ignore
			}
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by days offset to
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->days_offset_to ) {

			$days_offset_to = intval( $options->days_offset_to );

			if ( $days_offset_to < 0 ) {
				$query .= $wpdb->prepare( " AND kickoff < DATE_SUB(CURDATE(), INTERVAL %d DAY) ", absint( $days_offset_to ) ); // phpcs:ignore
			} else {
				$query .= $wpdb->prepare( " AND kickoff < DATE_ADD(CURDATE(), INTERVAL %d DAY) ", absint( $days_offset_to ) ); // phpcs:ignore
			}
		}

		/*
		|--------------------------------------------------------------------
		| WHERE filter by priority
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->priority ) {

			if ( absint( $options->priority ) ) {
				$query .= $wpdb->prepare( " AND priority >= %d ", absint( $options->priority ) ); // phpcs:ignore
			}
		}

		/*
		|--------------------------------------------------------------------
		| ORDER BY date, game day
		|--------------------------------------------------------------------
		*/
		// Callers pass any case: shortcode attrs as typed, the H2H block 'ASC' (SL-BUG-073)
		$sort_by_date = strtolower( sanitize_key( $options->sort_by_date ) );
		$sort_by_date = in_array( $sort_by_date, [ 'asc', 'desc' ], true ) ? $sort_by_date : '';

		if ( '' !== $options->sort_by_game_day ) {

			// Whitelisted: sanitize_key() keeps "-", so "desc--" commented out the LIMIT (SL-BUG-088)
			$game_day_order = 'asc' === strtolower( sanitize_key( $options->sort_by_game_day ) ) ? 'ASC' : 'DESC';

			if ( 'ASC' === $game_day_order ) {
				$query .= " ORDER BY game_day $game_day_order, CASE WHEN kickoff = '0000-00-00 00:00:00' THEN 1 ELSE 0 END, kickoff ASC";
			} elseif ( 'desc' === $sort_by_date ) {
				$query .= " ORDER BY game_day $game_day_order, CASE WHEN kickoff = '0000-00-00 00:00:00' THEN 1 ELSE 0 END, kickoff DESC";
			} else {
				// A DESC game day lists its games in time order too (SL-BUG-055)
				$query .= " ORDER BY game_day $game_day_order, CASE WHEN kickoff = '0000-00-00 00:00:00' THEN 1 ELSE 0 END, kickoff ASC";
			}
		} elseif ( 'asc' === $sort_by_date ) {
			$query .= ' ORDER BY CASE WHEN kickoff = "0000-00-00 00:00:00" THEN 1 ELSE 0 END, kickoff ASC, game_id ASC';
		} elseif ( 'desc' === $sort_by_date ) {
			$query .= ' ORDER BY CASE WHEN kickoff = "0000-00-00 00:00:00" THEN 1 ELSE 0 END, kickoff DESC, game_id DESC';
		}

		/*
		|--------------------------------------------------------------------
		| Limit
		|--------------------------------------------------------------------
		*/
		if ( '' !== $options->limit && $options->limit > 0 ) {
			if ( ! empty( $options->offset ) && absint( $options->offset ) ) {
				$query .= $wpdb->prepare( ' LIMIT %d,%d', $options->offset, $options->limit );
			} else {
				$query .= $wpdb->prepare( ' LIMIT %d', $options->limit );
			}
		}

		$games = $wpdb->get_results( $query ); // phpcs:ignore WordPress.DB.PreparedSQL

		if ( 'stats' === $result ) {
			return $games;
		}

		// Populate Object Cache
		$ids = wp_list_pluck( $games, 'game_id' );

		if ( 'ids' === $result ) {
			return $ids;
		}

		// Get game links
		$game_posts = [];

		$args = [
			'include'       => $ids,
			'post_type'     => 'sl_game',
			'cache_results' => false,
		];

		/** @var WP_Post $game_post */
		foreach ( get_posts( $args ) as $game_post ) {
			$game_posts[ $game_post->ID ] = $game_post;
		}

		// Add extra data to game
		foreach ( $games as $game ) {
			$game->permalink = get_permalink( isset( $game_posts[ $game->game_id ] ) ? $game_posts[ $game->game_id ] : $game->game_id );
			$game->aggtext   = $this->get_game_aggtext( $game->game_id );
		}

		return $games;
	}

	/**
	 * Filters whether to remove the 'Months' drop-down from the post list table.
	 *
	 * @param bool   $disable   Whether to disable the drop-down. Default false.
	 * @param string $post_type The post type.
	 *
	 * @return bool
	 * @since 0.1.0
	 */
	public function disable_months_dropdown( $disable, $post_type ) {

		return 'sl_game' === $post_type ? true : $disable;
	}

	/**
	 * Meta box initialization.
	 *
	 * @since  0.1.0
	 */
	public function init_metaboxes() {
		add_action(
			'add_meta_boxes_sl_game',
			function ( $post ) {
				add_meta_box(
					'sl_game_metabox',
					esc_html__( 'Game', 'sports-leagues' ),
					[ $this, 'render_metabox' ],
					'sl_game',
					'normal',
					'high'
				);

				// The editor's Details card posts comment_status ( 0.15.0 5b.5b ); the Comments list box stays.
				if ( $post instanceof WP_Post && $this->is_editor_game( $post ) ) {
					remove_meta_box( 'commentstatusdiv', 'sl_game', 'normal' );
				}
			}
		);
	}

	/**
	 * The screen a game opens on ( 0.15.0 5b.5e-3 ).
	 *
	 * @param WP_Post $post Game post.
	 *
	 * @return string `editor` ( set up: `_sl_fixed` ), `setup` ( a new game, or one not set up yet ),
	 *                `structure` ( Change Structure, `?setup-game-structure=yes` on a set-up game ),
	 *                `no-tournament` ( the site has none ), '' = not a game.
	 * @since 0.15.0
	 */
	public function get_game_screen( WP_Post $post ): string {

		if ( 'sl_game' !== $post->post_type ) {
			return '';
		}

		if ( ! $this->plugin->tournament->get_tournaments() ) {
			return 'no-tournament';
		}

		if ( 'yes' !== get_post_meta( $post->ID, '_sl_fixed', true ) ) {
			return 'setup';
		}

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only: which screen to show.
		return isset( $_GET['setup-game-structure'] ) && 'yes' === $_GET['setup-game-structure'] ? 'structure' : 'editor';
	}

	/**
	 * Whether a game opens in the game editor ( 0.15.0 5b.5b ): set up ( `_sl_fixed` ), not on the
	 * Change Structure screen, and the site has a tournament.
	 *
	 * @param WP_Post $post Game post.
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	public function is_editor_game( WP_Post $post ): bool {
		return 'editor' === $this->get_game_screen( $post );
	}

	/**
	 * The game on the current edit screen ( post.php or post-new.php ) with its screen, else null.
	 *
	 * @return array|null [ post => WP_Post, screen => get_game_screen() ]
	 * @since 0.15.0
	 */
	public function get_current_game_screen(): ?array {

		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;

		if ( ! $screen || 'post' !== $screen->base || 'sl_game' !== $screen->post_type ) {
			return null;
		}

		$post = get_post();

		if ( ! $post instanceof WP_Post ) {
			return null;
		}

		$game_screen = $this->get_game_screen( $post );

		return $game_screen ? [
			'post'   => $post,
			'screen' => $game_screen,
		] : null;
	}

	/**
	 * The game on the current edit screen when it opens in the game editor, else null.
	 *
	 * @return WP_Post|null
	 * @since 0.15.0
	 */
	public function get_editor_post(): ?WP_Post {

		$current = $this->get_current_game_screen();

		return $current && 'editor' === $current['screen'] ? $current['post'] : null;
	}

	/**
	 * Every game screen ( editor, setup card, no tournament ): one column, so the card spans the page.
	 * Side metaboxes render below it.
	 *
	 * @param mixed $layout The user's stored column count.
	 *
	 * @return mixed
	 * @since 0.15.0
	 */
	public function editor_screen_layout( $layout ) {
		return $this->get_current_game_screen() ? 1 : $layout;
	}

	/**
	 * Game screens: hide WP's boxes from the first paint ( the team editor's classes ) and the game box
	 * frame. The setup card hides them too ( board 7b: the card only, owner pick 5b.5e-3 ); the no-tournament
	 * card is PHP, so its screen starts "active" ( nothing to wait for ).
	 *
	 * @param string $classes Space-separated admin body classes.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public function editor_body_class( $classes ) {

		$current = $this->get_current_game_screen();

		if ( ! $current ) {
			return $classes;
		}

		if ( 'editor' === $current['screen'] ) {
			$classes .= ' sl-te-pending sl-ge-screen';
		} elseif ( 'no-tournament' === $current['screen'] ) {
			$classes .= ' sl-te-active sl-ge-screen sl-gs-screen';
		} else {
			$classes .= ' sl-te-pending sl-ge-screen sl-gs-screen';
		}

		return $classes;
	}

	/**
	 * Print the screen's payload before the admin script: the editor's, or the setup card's.
	 *
	 * @param string $hook_suffix The current admin page.
	 *
	 * @since 0.15.0
	 */
	public function load_data_to_script( $hook_suffix ) {

		if ( ! in_array( $hook_suffix, [ 'post.php', 'post-new.php' ], true ) ) {
			return;
		}

		$current = $this->get_current_game_screen();

		if ( ! $current ) {
			return;
		}

		// JSON, not wp_localize_script(): it keeps booleans and numbers.
		if ( 'editor' === $current['screen'] ) {
			wp_add_inline_script( 'sl_admin', 'window._slGameEditor = ' . wp_json_encode( $this->get_editor_payload( $current['post'] ) ) . ';', 'before' );
		} elseif ( in_array( $current['screen'], [ 'setup', 'structure' ], true ) ) {
			wp_add_inline_script( 'sl_admin', 'window._slGameSetup = ' . wp_json_encode( $this->get_setup_payload( $current['post'], 'structure' === $current['screen'] ) ) . ';', 'before' );
		}
	}

	/**
	 * Render the game screen under the title: the Vue app root ( editor or setup card ), or the
	 * no-tournament card ( board 7b screen 13 ).
	 *
	 * The nonce and `_sl_fixed` are printed by render_metabox(); the editor moves that box's content
	 * into its slot.
	 *
	 * @param WP_Post $post The post object.
	 *
	 * @since 0.15.0
	 */
	public function render_editor( $post ) {

		$game_screen = $this->get_game_screen( $post );

		if ( 'no-tournament' === $game_screen ) {
			$this->render_no_tournament_card();

			return;
		}

		if ( ! $game_screen ) {
			return;
		}
		?>
		<div id="sl-app-game" class="sl-te-app"><div class="sl-te-loading"><span class="spinner is-active"></span></div></div>
		<script>
			// Failsafe (the body class hides WP's boxes before the editor mounts): no editor 3s after load = WP's boxes back.
			window.addEventListener( 'load', function () {
				setTimeout( function () {
					if ( ! document.body.classList.contains( 'sl-te-active' ) ) {
						document.body.classList.remove( 'sl-te-pending' );
					}
				}, 3000 );
			} );
		</script>
		<?php
	}

	/**
	 * Render Meta Box content for Game Data.
	 *
	 * @param WP_Post $post The post object.
	 *
	 * @since  0.1.0
	 */
	public function render_metabox( $post ) {

		// No tournament: render_editor() prints the card ( board 7b screen 13 ).
		if ( ! $this->plugin->tournament->get_tournaments() ) {
			return;
		}

		// Add nonce for security and authentication.
		wp_nonce_field( 'anwp_save_metabox_' . $post->ID, 'anwp_metabox_nonce' );

		if ( $this->is_editor_game( $post ) ) :
			/*
			 * The game editor ( render_editor(), 0.15.0 5b.5b-e ) holds every section; this box only keeps the
			 * nonce, `_sl_fixed` and the old actions ( hidden with the box frame ).
			 */
			?>
			<div id="sl-game-legacy" class="anwp-b-wrap">

				<?php do_action( 'sports-leagues/game/before_app' ); ?>

				<?php
				/**
				 * Fires at the bottom of Metabox.
				 *
				 * @since 0.10.0
				 */
				do_action( 'sports-leagues/game/metabox_bottom' );
				?>

				<input type="hidden" value="yes" name="_sl_fixed">

				<?php
				// WP's Discussion box is removed here ( init_metaboxes() ), and WP saves pings closed when
				// `ping_status` isn't posted: keep a stored "open" as it is.
				if ( 'open' === $post->ping_status ) :
					?>
					<input type="hidden" value="open" name="ping_status">
					<?php
				endif;
				?>

				<?php
				/**
				 * Fires at the bottom of Game edit form.
				 *
				 * @since 0.10.0
				 */
				do_action( 'sports-leagues/game/edit_form_bottom' );
				?>
			</div>
			<?php
		endif;

		// A new game and Change Structure: the setup card ( render_editor() ) posts its own fields; this box keeps the nonce.
	}

	/**
	 * The no-tournament card ( board 7b screen 13 ): what a game needs first, and an empty preview.
	 *
	 * @since 0.15.0
	 */
	private function render_no_tournament_card() {

		$team_icon = Sports_Leagues_Admin_UI::icon( 'team', 28 );
		?>
		<div class="sl-te-card sl-gs-card">
			<div class="sl-te-ch"><span class="sl-te-ci"><?php echo Sports_Leagues_Admin_UI::icon( 'game', 20 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static SVG markup. ?></span><h2><?php echo esc_html__( 'New Game', 'sports-leagues' ); ?></h2></div>
			<div class="sl-gs">
				<div class="sl-gs-empty">
					<span class="sl-gs-empty-i" aria-hidden="true"><?php echo Sports_Leagues_Admin_UI::icon( 'tournament', 28 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static SVG markup. ?></span>
					<p class="sl-gs-empty-t"><?php echo esc_html__( 'Create a tournament first', 'sports-leagues' ); ?></p>
					<p><?php echo esc_html__( 'Every game belongs to a tournament. You need a league, a season and at least two teams for it.', 'sports-leagues' ); ?></p>
					<a href="<?php echo esc_url( admin_url( 'post-new.php?post_type=sl_tournament' ) ); ?>" class="button button-primary"><?php echo esc_html__( 'Add Tournament', 'sports-leagues' ); ?></a>
				</div>
				<div class="sl-gs-prev is-empty" aria-hidden="true">
					<span class="sl-gs-cap"><?php echo esc_html__( 'Preview', 'sports-leagues' ); ?></span>
					<div class="sl-gs-vs">
						<div class="sl-gs-t"><span class="sl-gs-nologo"><?php echo $team_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static SVG markup. ?></span><b><?php echo esc_html__( 'Home team', 'sports-leagues' ); ?></b></div>
						<span class="sl-gs-x"><?php echo esc_html__( 'vs', 'sports-leagues' ); ?></span>
						<div class="sl-gs-t"><span class="sl-gs-nologo"><?php echo $team_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static SVG markup. ?></span><b><?php echo esc_html__( 'Away team', 'sports-leagues' ); ?></b></div>
					</div>
					<p class="sl-gs-note"><?php echo esc_html__( 'The two teams and the tournament path show here as you pick them.', 'sports-leagues' ); ?></p>
				</div>
			</div>
		</div>
		<?php
	}

	/**
	 * Save the meta when the post is saved.
	 *
	 * @param int     $post_id The ID of the post being saved.
	 * @param WP_Post $post
	 *
	 * @return bool|int
	 * @since  0.1.0
	 */
	public function save_metabox( $post_id, $post ) {

		/*
		 * We need to verify this came from the our screen and with proper authorization,
		 * because save_post can be triggered at other times.
		 */

		// Check if our nonce is set.
		if ( ! isset( $_POST['anwp_metabox_nonce'] ) ) {
			return $post_id;
		}

		// Verify that the nonce is valid.
		if ( ! wp_verify_nonce( $_POST['anwp_metabox_nonce'], 'anwp_save_metabox_' . $post_id ) ) {
			return $post_id;
		}

		// Check post type
		if ( 'sl_game' !== $_POST['post_type'] ) {
			return $post_id;
		}

		/*
		 * If this is an autosave, our form has not been submitted,
		 * so we don't want to do anything.
		 */
		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return $post_id;
		}

		// Check the user's permissions.
		if ( ! current_user_can( 'edit_post', $post_id ) ) {
			return $post_id;
		}

		// check if there was a multisite switch before
		if ( is_multisite() && ms_is_switched() ) {
			return $post_id;
		}

		/* OK, it's safe for us to save the data now. */

		/** ---------------------------------------
		 * Save Game Data
		 *
		 * @since 0.1.0
		 * ---------------------------------------*/

		$fixed = empty( $_POST['_sl_fixed'] ) ? '' : sanitize_key( $_POST['_sl_fixed'] );

		$setup    = isset( $_POST['_sl_game_setup'] ) ? sanitize_key( $_POST['_sl_game_setup'] ) : '';
		$saved_ok = false;
		$rename   = false;

		// What renames a game ( update_title_after_save() ): its teams or kickoff, compared with the stored ones.
		$before = [
			'team_home' => absint( get_post_meta( $post_id, '_sl_team_home', true ) ),
			'team_away' => absint( get_post_meta( $post_id, '_sl_team_away', true ) ),
			'datetime'  => (string) get_post_meta( $post_id, '_sl_datetime', true ),
		];

		if ( 'yes' === $setup ) {

			/** ---------------------------------------
			 * Game Setup Saving ( a new game, or Change Structure )
			 *
			 * @since 0.1.0
			 * @since 0.15.0 Through save_game_data(): the stage, group, round and teams are checked.
			 * ---------------------------------------*/
			$saved = $this->save_game_data( (int) $post_id, $this->get_posted_setup_data( wp_unslash( $_POST ) ), [ 'cache' => false ] );

			if ( is_wp_error( $saved ) ) {
				set_transient(
					'anwp-admin-pre-remove-warning',
					sprintf(
						/* translators: %s: the reason, e.g. "Group not found in this stage". */
						__( 'Game structure not saved: %s', 'sports-leagues' ),
						$saved->get_error_message()
					),
					30
				);
			} else {
				$saved_ok = true;
				$rename   = absint( get_post_meta( $post_id, '_sl_team_home', true ) ) !== $before['team_home']
					|| absint( get_post_meta( $post_id, '_sl_team_away', true ) ) !== $before['team_away'];
			}
		} elseif ( 'yes' === $fixed ) {

			/** ---------------------------------------
			 * Game Data Saving
			 *
			 * @since 0.1.0
			 * ---------------------------------------*/

			$post_data   = wp_unslash( $_POST );
			// Reported live: the status and scores stay the Live Desk's ( a tab opened before Go Live still posts them ).
			$posted_game = $this->drop_live_locked_data( (int) $post_id, $this->get_posted_game_data( $post_data ) );

			// Finished needs both final scores and a result: refused = nothing of the form is written ( owner pick, 5b.5a step 7 ).
			$finished_error = $this->get_finished_result_error( (int) $post_id, $posted_game );

			if ( $finished_error ) {
				set_transient(
					'anwp-admin-pre-remove-warning',
					sprintf(
						/* translators: %s: the reason, e.g. "A finished game needs both final scores". */
						__( 'Game not saved: %s', 'sports-leagues' ),
						$finished_error->get_error_message()
					),
					30
				);

				return $post_id;
			}

			/*
			|--------------------------------------------------------------------
			| Publish Draft Game
			|--------------------------------------------------------------------
			*/
			if ( 'draft' === $_POST['post_status'] && 'draft' === $post->post_status && isset( $_POST['save-publish-game'] ) && 'yes' === $_POST['save-publish-game'] ) {
				remove_action( 'save_post_sl_game', [ $this, 'save_metabox' ] );
				wp_publish_post( $post );
				add_action( 'save_post_sl_game', [ $this, 'save_metabox' ], 10, 2 );
			}

			$saved_ok = ! is_wp_error( $this->save_game_data( (int) $post_id, $posted_game, [ 'cache' => false ] ) );

			// The data shape the event and after_save listeners read
			$data = $this->get_saved_game_data( (int) $post_id );

			// Saving Events
			$this->plugin->event->save_game_events( $post, $data, $post_data );

			/**
			 * Fires after save game.
			 *
			 * @param WP_Post $post
			 * @param array   $data
			 * @param array   $post_data
			 *
			 * @since 0.5.15
			 */
			do_action( 'sports-leagues/game/after_save', $post, $data, $post_data );

			/**
			 * Fires after the game editor saved a game - the editor only ( the roles editor and importers
			 * never fire it ), so editor-only fields ( Premium scoreboard image, Custom Code ) save here.
			 *
			 * @param int   $post_id Game ID.
			 * @param array $_POST   Slashed form data; the nonce and capability are checked.
			 *
			 * @since 0.15.0
			 */
			do_action( 'sports-leagues/game/on_save', $post_id, $_POST ); // phpcs:ignore WordPress.Security.NonceVerification.Missing -- verified at the top of save_metabox().

			$after_time = (string) get_post_meta( $post_id, '_sl_datetime', true );
			$rename     = $after_time !== $before['datetime'] && strtotime( $after_time ) !== strtotime( $before['datetime'] );
		}

		/*
		|--------------------------------------------------------------------
		| Title + slug: the Games list rule ( 0.15.0 5b.5, decision 3 )
		|--------------------------------------------------------------------
		*/
		if ( $saved_ok ) {
			$this->update_title_after_save( (int) $post_id, $rename );
		}

		return $post_id;
	}

	/**
	 * The game editor's Finished check ( 0.15.0 5b.5a step 7 ): a finished game needs both final scores
	 * as numbers and a result ( the home outcome ). The editor path only - importers, the roles editor and
	 * the API sources keep their own rules.
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $data    The form as save_game_data() input ( get_posted_game_data() ); a key not
	 *                       posted counts as stored.
	 *
	 * @return WP_Error|null Null when the save may go ahead.
	 * @since 0.15.0
	 */
	private function get_finished_result_error( int $game_id, array $data ): ?WP_Error {

		$game_status = $data['status'] ?? (string) get_post_meta( $game_id, '_sl_status', true );

		if ( 'finished' !== $game_status ) {
			return null;
		}

		$scores = [];

		foreach ( [ 'home', 'away' ] as $side ) {
			$scores[ $side ] = $data[ 'scores_' . $side ] ?? json_decode( (string) get_post_meta( $game_id, '_sl_scores_' . $side, true ), true );
			$scores[ $side ] = is_array( $scores[ $side ] ) ? $scores[ $side ] : [];
		}

		if ( ! is_numeric( $scores['home']['final'] ?? '' ) || ! is_numeric( $scores['away']['final'] ?? '' ) ) {
			return new WP_Error( 'sl_game_data_finished_scores', __( 'A finished game needs both final scores', 'sports-leagues' ) );
		}

		$outcome = $scores['home']['outcome'] ?? '';

		if ( ! is_string( $outcome ) || ! array_key_exists( $outcome, $this->plugin->helper->get_outcome_options() ) ) {
			return new WP_Error( 'sl_game_data_finished_result', __( 'A finished game needs a result', 'sports-leagues' ) );
		}

		return null;
	}

	/**
	 * The title + slug rule after a game save - the editor, Data Port and the Games list result save
	 * share it (0.15.0 5b.5, decision 3): a game is renamed only when its teams or kickoff changed,
	 * so a saved result never moves its URL. A Game Title Generator pattern with `%scores_a%` /
	 * `%scores_b%` still gets its title rewritten, the slug kept.
	 *
	 * @param int  $game_id Game post ID.
	 * @param bool $rename  The teams or the kickoff changed (or a new game): save the title and slug.
	 *
	 * @return void
	 * @since 0.15.0
	 */
	public function update_title_after_save( int $game_id, bool $rename ): void {

		$title_pattern = trim( (string) Sports_Leagues_Options::get_value( 'game_title_generator' ) );

		if ( ! $rename && ! str_contains( $title_pattern, '%scores_a%' ) && ! str_contains( $title_pattern, '%scores_b%' ) ) {
			return;
		}

		$this->update_title_and_slug( $game_id, $this->get_saved_game_data( $game_id ), ! $rename );
	}

	/**
	 * Compose a game's title and slug from its data and save them when they changed.
	 *
	 * @param int   $post_id   Game post ID.
	 * @param array $data      Game data: team_home, team_away, datetime + what the title generator reads.
	 * @param bool  $keep_slug Save the title only (a result save: the slug has no scores).
	 *
	 * @return void
	 * @since 0.15.0 Moved out of save_metabox() so the import shares it.
	 */
	public function update_title_and_slug( int $post_id, array $data, bool $keep_slug = false ): void {

		/**
		 * Update Game title and slug.
		 *
		 * @since 0.1.0
		 */
		$post      = get_post( $post_id );
		$home_team = $this->plugin->team->get_team_title_by_id( $data['team_home'] );
		$away_team = $this->plugin->team->get_team_title_by_id( $data['team_away'] );

		if ( ! $home_team || ! $away_team ) {
			return;
		}

		if ( trim( Sports_Leagues_Options::get_value( 'game_title_generator' ) ) ) {
			$game_title = $this->get_game_title_generated( $data, $home_team, $away_team );
		} else {
			// Compose Game title
			$game_title = sanitize_text_field( $home_team . ' - ' . $away_team );

			/**
			 * Filters a game title before save.
			 *
			 * @param string  $game_title Game title to be returned.
			 * @param string  $home_team  Home team title.
			 * @param string  $away_team  Away team title.
			 * @param WP_Post $post       Game WP_Post object
			 * @param array   $data       Game data
			 *
			 * @since 0.1.0
			 */
			$game_title = apply_filters( 'sports-leagues/game/title_to_save', $game_title, $home_team, $away_team, $post, $data );
		}

		// Compose Game slug
		$game_slug = [ $home_team, $away_team ];
		if ( ! empty( $data['datetime'] ) ) {
			$game_slug[] = explode( ' ', $data['datetime'] )[0];
		}

		$game_slug = implode( ' ', $game_slug );

		/**
		 * Filters a game slug before save.
		 *
		 * @param string  $game_slug Game slug to be returned.
		 * @param WP_Post $post      Game WP_Post object
		 * @param array   $data      Game data
		 *
		 * @since 0.1.0
		 */
		$game_slug = apply_filters( 'sports-leagues/game/slug_to_save', $game_slug, $post, $data );

		// Make game slug unique
		$game_slug = wp_unique_post_slug( sanitize_title_with_dashes( $game_slug ), $post_id, $post->post_status, $post->post_type, $post->post_parent );

		if ( $keep_slug ) {
			$game_slug = $post->post_name;
		}

		if ( $post->post_name !== $game_slug || $post->post_title !== $game_title ) {

			remove_action( 'save_post_sl_game', [ $this, 'save_metabox' ] );

			wp_update_post(
				[
					'ID'         => $post_id,
					'post_name'  => $game_slug,
					'post_title' => $game_title,
				]
			);

			add_action( 'save_post_sl_game', [ $this, 'save_metabox' ], 10, 2 );
		}
	}

	/**
	 * The one writer of a game's data: post meta, then the sl_games row, the standing and the cache.
	 *
	 * No $_POST inside. Values come decoded and unslashed ( arrays, not JSON strings ).
	 * **A key that isn't passed is left untouched.** Never fires `sports-leagues/game/after_save`
	 * ( its listeners read form keys ) and never changes the title or slug - both stay with the callers.
	 *
	 * Keys:
	 * - setup: stage_id ( tournament, league and season come from it ), group_id, round_id, team_home, team_away, fixed ( 'yes' / '' )
	 * - details: status ( upcoming / finished ), special_status ( a get_special_statuses() code, cleared on finished ),
	 *   game_type ( official / friendly ), datetime ( Y-m-d H:i[:s], GMT derived ), venue_id, attendance, gameday,
	 *   game_number, aggtext, priority, external_id
	 * - people: players_home, players_away, staff_home, staff_away, officials ( CSV as stored ),
	 *   temp_players, temp_staffs, temp_officials ( lists; empty deletes the meta )
	 * - result: scores_home, scores_away ( {final, p1.., ov.., pen, outcome, pts, bpts} )
	 * - extras: team_stats_home, team_stats_away ( {statId: value} ), custom_numbers ( {playerId: number} ),
	 *   missing_players ( list of {player, team, reason, comment} )
	 * - text and media ( empty deletes the meta ): summary, bottom_content ( HTML ), video_source ( site / youtube / vimeo ),
	 *   video_id, video_media_url, video_media_url_id, video_info, gallery ( {attachmentId: url} ), gallery_notes,
	 *   additional_videos ( list of {video_source, video_id, video_media_url, video_media_url_id, video_info} )
	 *
	 * Options: recalc ( default true ) - recalculate the standing now; false when the caller does it once at the end.
	 *          cache ( default true ) - fire `anwp_sl_edit_post`; false when the caller's own save triggers the flush.
	 *          live ( default false ) - the live reporting's own write ( Finish, Reopen ): passes the live lock.
	 *
	 * **Live lock:** while a game is reported live ( is_live_locked() ), the status and the scores ( outcome
	 * included ) are left out of the save unless `live` is set - every other key is written. A writer that
	 * saves only a result checks is_live_locked() first and says so ( the Games list, the Data import ).
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $data    Game data, see above.
	 * @param array $opts    Options, see above.
	 *
	 * @return true|WP_Error
	 * @since 0.15.0
	 */
	public function save_game_data( int $game_id, array $data, array $opts = [] ) {

		$post = get_post( $game_id );

		if ( ! $post instanceof WP_Post || 'sl_game' !== $post->post_type ) {
			return new WP_Error( 'sl_game_data_invalid_game', 'Not a game' );
		}

		if ( empty( $opts['live'] ) ) {
			$data = $this->drop_live_locked_data( $game_id, $data );
		}

		$meta = $this->get_setup_meta_to_save( $game_id, $data );

		if ( is_wp_error( $meta ) ) {
			return $meta;
		}

		// Moved to another stage group ( Change Structure ): the old group's standing is recalculated too
		$old_group = [ absint( get_post_meta( $game_id, '_sl_stage_id', true ) ), absint( get_post_meta( $game_id, '_sl_group_id', true ) ) ];

		$meta = array_merge( $meta, $this->get_detail_meta_to_save( $game_id, $data ) );

		foreach ( [ 'players_home', 'players_away', 'staff_home', 'staff_away', 'officials' ] as $key ) {
			if ( array_key_exists( $key, $data ) ) {
				$meta[ '_sl_' . $key ] = sanitize_text_field( (string) $data[ $key ] );
			}
		}

		foreach ( [ 'home', 'away' ] as $side ) {
			if ( array_key_exists( 'scores_' . $side, $data ) ) {
				$scores = $this->sanitize_flat_object( $data[ 'scores_' . $side ] );

				$meta[ '_sl_scores_' . $side ] = wp_json_encode( (object) $scores );
				$meta[ '_sl_' . $side . '_score' ] = $scores['final'] ?? '';
			}

			if ( array_key_exists( 'team_stats_' . $side, $data ) ) {
				$meta[ '_sl_team_stats_' . $side ] = wp_json_encode( (object) $this->sanitize_flat_object( $data[ 'team_stats_' . $side ] ) );
			}
		}

		if ( array_key_exists( 'custom_numbers', $data ) ) {
			$meta['_sl_custom_numbers'] = wp_json_encode( (object) $this->sanitize_flat_object( $data['custom_numbers'] ) );
		}

		$missing_players = null;

		if ( array_key_exists( 'missing_players', $data ) ) {
			$missing_players = $this->sanitize_missing_players( $data['missing_players'] );

			$meta['_sl_missing_players'] = wp_json_encode( $missing_players );
		}

		foreach ( $meta as $meta_key => $meta_value ) {
			update_post_meta( $game_id, $meta_key, wp_slash( $meta_value ) );
		}

		// Text and media: an empty value removes the meta ( as the CMB2 box did )
		foreach ( $this->get_media_meta_to_save( $game_id, $data ) as $meta_key => $meta_value ) {
			if ( '' === $meta_value || [] === $meta_value ) {
				delete_post_meta( $game_id, $meta_key );
			} else {
				update_post_meta( $game_id, $meta_key, wp_slash( $meta_value ) );
			}
		}

		// Temp people: an empty list removes the meta
		foreach ( [ 'temp_players', 'temp_staffs', 'temp_officials' ] as $key ) {
			if ( ! array_key_exists( $key, $data ) ) {
				continue;
			}

			$people = $this->sanitize_temp_people( $data[ $key ], $key );

			if ( ! $people ) {
				delete_post_meta( $game_id, '_sl_' . $key );
			} else {
				update_post_meta( $game_id, '_sl_' . $key, wp_slash( wp_json_encode( $people ) ) );
			}
		}

		if ( self::is_public_status( $post->post_status ) ) {
			$this->sync_game_row( $game_id );

			if ( null !== $missing_players ) {
				$this->save_missing_players( json_decode( wp_json_encode( $missing_players ) ), $game_id );
			}
		} else {
			$this->remove_game_statistics( $game_id );
		}

		if ( false !== ( $opts['recalc'] ?? true ) ) {
			$this->plugin->standing->calculate_standing_prepare( $game_id );

			$new_group = [ absint( get_post_meta( $game_id, '_sl_stage_id', true ) ), absint( get_post_meta( $game_id, '_sl_group_id', true ) ) ];

			if ( $old_group[0] && $old_group[1] && $old_group !== $new_group ) {
				$this->plugin->standing->recalculate_group_standings( $old_group[0], $old_group[1] );
			}
		}

		if ( false !== ( $opts['cache'] ?? true ) ) {
			do_action( 'anwp_sl_edit_post', $game_id, get_post( $game_id ) );
		}

		return true;
	}

	/**
	 * Setup meta of save_game_data(): stage, group, round, teams, fixed. The tournament, league and
	 * season follow the stage, so a game can't point at another tournament's terms.
	 *
	 * Checks: a group or round other than 0 ( none ) must be one of the stage's - the passed one, or
	 * the stage passed with the stored part ( a move has to bring its group ); home and away must differ.
	 * Stored values not passed aren't checked otherwise, so a legacy game keeps saving.
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $data    Game data.
	 *
	 * @return array|WP_Error Meta key => value.
	 * @since 0.15.0
	 */
	private function get_setup_meta_to_save( int $game_id, array $data ) {

		$meta = [];

		if ( array_key_exists( 'stage_id', $data ) ) {
			$stage_id      = absint( $data['stage_id'] );
			$tournament_id = $stage_id ? (int) wp_get_post_parent_id( $stage_id ) : 0;

			if ( ! $tournament_id || 'sl_tournament' !== get_post_type( $stage_id ) ) {
				return new WP_Error( 'sl_game_data_invalid_stage', 'Not a tournament stage' );
			}

			$meta['_sl_stage_id']      = $stage_id;
			$meta['_sl_tournament_id'] = $tournament_id;

			foreach ( [ 'sl_league' => '_sl_league_id', 'sl_season' => '_sl_season_id' ] as $taxonomy => $meta_key ) {
				$terms = get_the_terms( $tournament_id, $taxonomy );

				$meta[ $meta_key ] = is_array( $terms ) && ! empty( $terms[0]->term_id ) ? $terms[0]->term_id : '';
			}
		}

		foreach ( [ 'group_id', 'round_id' ] as $key ) {
			if ( array_key_exists( $key, $data ) ) {
				$meta[ '_sl_' . $key ] = absint( $data[ $key ] );
			}
		}

		foreach ( [ 'team_home', 'team_away' ] as $key ) {
			if ( ! array_key_exists( $key, $data ) ) {
				continue;
			}

			$team_id = absint( $data[ $key ] );

			if ( 'sl_team' !== get_post_type( $team_id ) ) {
				return new WP_Error( 'sl_game_data_invalid_team', 'Not a team' );
			}

			$meta[ '_sl_' . $key ] = $team_id;
		}

		$stage_id = $meta['_sl_stage_id'] ?? absint( get_post_meta( $game_id, '_sl_stage_id', true ) );

		$part_errors = [
			'group_id' => [ '_sl_groups', 'sl_game_data_invalid_group', __( 'Group not found in this stage', 'sports-leagues' ) ],
			'round_id' => [ '_sl_rounds', 'sl_game_data_invalid_round', __( 'Round not found in this stage', 'sports-leagues' ) ],
		];

		foreach ( $part_errors as $key => $part ) {
			if ( ! array_key_exists( $key, $data ) && ! array_key_exists( 'stage_id', $data ) ) {
				continue;
			}

			$part_id = $meta[ '_sl_' . $key ] ?? absint( get_post_meta( $game_id, '_sl_' . $key, true ) );

			if ( $part_id && ! in_array( $part_id, $this->get_stage_part_ids( $stage_id, $part[0] ), true ) ) {
				return new WP_Error( $part[1], $part[2] );
			}
		}

		if ( array_key_exists( 'team_home', $data ) || array_key_exists( 'team_away', $data ) ) {
			$team_home = $meta['_sl_team_home'] ?? absint( get_post_meta( $game_id, '_sl_team_home', true ) );
			$team_away = $meta['_sl_team_away'] ?? absint( get_post_meta( $game_id, '_sl_team_away', true ) );

			if ( $team_home && $team_home === $team_away ) {
				return new WP_Error( 'sl_game_data_same_teams', __( 'Home Team and Away Team must be different', 'sports-leagues' ) );
			}
		}

		if ( array_key_exists( 'fixed', $data ) ) {
			$meta['_sl_fixed'] = 'yes' === $data['fixed'] ? 'yes' : '';
		}

		return $meta;
	}

	/**
	 * IDs of a stage's groups or rounds.
	 *
	 * @param int    $stage_id Stage post ID.
	 * @param string $meta_key `_sl_groups` or `_sl_rounds`.
	 *
	 * @return int[]
	 * @since 0.15.0
	 */
	private function get_stage_part_ids( int $stage_id, string $meta_key ): array {

		$ids = [];

		foreach ( $stage_id ? $this->plugin->tournament->read_stage_list( $stage_id, $meta_key ) : [] as $item ) {
			if ( isset( $item['id'] ) && is_numeric( $item['id'] ) ) {
				$ids[] = (int) $item['id'];
			}
		}

		return $ids;
	}

	/**
	 * Detail meta of save_game_data(): status, kickoff, venue and the other plain fields.
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $data    Game data.
	 *
	 * @return array Meta key => value.
	 * @since 0.15.0
	 */
	private function get_detail_meta_to_save( int $game_id, array $data ): array {

		$meta = [];

		if ( array_key_exists( 'status', $data ) ) {
			$meta['_sl_status'] = 'finished' === $data['status'] ? 'finished' : ( 'upcoming' === $data['status'] ? 'upcoming' : '' );
		}

		$status = $meta['_sl_status'] ?? get_post_meta( $game_id, '_sl_status', true );

		if ( array_key_exists( 'special_status', $data ) ) {
			$meta['_sl_special_status'] = isset( $this->get_special_statuses()[ $data['special_status'] ] ) ? $data['special_status'] : '';
		}

		// A finished game has no special status
		if ( 'finished' === $status && ( array_key_exists( '_sl_special_status', $meta ) || array_key_exists( '_sl_status', $meta ) ) ) {
			$meta['_sl_special_status'] = '';
		}

		if ( array_key_exists( 'game_type', $data ) && in_array( $data['game_type'], [ 'official', 'friendly' ], true ) ) {
			$meta['_sl_game_type'] = $data['game_type'];
		}

		if ( array_key_exists( 'datetime', $data ) ) {
			$datetime = sanitize_text_field( (string) $data['datetime'] );
			$datetime = 16 === strlen( $datetime ) ? $datetime . ':00' : $datetime;
			$datetime = $this->plugin->helper->validate_date( $datetime ) ? $datetime : '';

			$meta['_sl_datetime']     = $datetime;
			$meta['_sl_datetime_gmt'] = $datetime ? get_gmt_from_date( $datetime ) : '';
		}

		if ( array_key_exists( 'venue_id', $data ) ) {
			$meta['_sl_venue_id'] = absint( $data['venue_id'] ) ? absint( $data['venue_id'] ) : '';
		}

		if ( array_key_exists( 'priority', $data ) ) {
			$meta['_sl_game_priority'] = absint( $data['priority'] ) ? absint( $data['priority'] ) : '';
		}

		foreach ( [ 'attendance', 'gameday' ] as $key ) {
			if ( array_key_exists( $key, $data ) ) {
				$meta[ '_sl_' . $key ] = sanitize_key( (string) $data[ $key ] );
			}
		}

		// Stored as typed ( "G 12" ), not as a key ( owner pick, audit B10 ).
		if ( array_key_exists( 'game_number', $data ) ) {
			$meta['_sl_game_number'] = sanitize_text_field( (string) $data['game_number'] );
		}

		if ( array_key_exists( 'aggtext', $data ) ) {
			$meta['_sl_aggtext'] = sanitize_text_field( (string) $data['aggtext'] );
		}

		if ( array_key_exists( 'external_id', $data ) ) {
			$meta['_sl_game_external_id'] = sanitize_text_field( (string) $data['external_id'] );
		}

		return $meta;
	}

	/**
	 * Text and media meta of save_game_data(), in the shapes the CMB2 box stored and the templates read
	 * ( game-summary.php, game-video.php, game-gallery.php, the builder blocks ). '' / [] = delete.
	 *
	 * Summary and bottom content go through sanitize_cmb2_sl_text() ( raw for manage_options, else
	 * wp_kses_post() ); a value equal to the stored one is skipped, so a non-admin's save can't strip
	 * an admin's markup. Every additional video row carries all 5 keys ( game-video.php reads them
	 * without isset() ); rows with no source, ID, file or caption are dropped.
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $data    Game data.
	 *
	 * @return array Meta key => value.
	 * @since 0.15.0
	 */
	private function get_media_meta_to_save( int $game_id, array $data ): array {

		$meta = [];

		foreach ( [ 'summary', 'bottom_content' ] as $key ) {
			if ( ! array_key_exists( $key, $data ) || ! is_scalar( $data[ $key ] ) ) {
				continue;
			}

			$value = (string) $data[ $key ];

			if ( (string) get_post_meta( $game_id, '_sl_' . $key, true ) === $value ) {
				continue;
			}

			$meta[ '_sl_' . $key ] = '' === trim( $value ) ? '' : (string) $this->plugin->helper->sanitize_cmb2_sl_text( $value );
		}

		if ( array_key_exists( 'video_source', $data ) ) {
			$meta['_sl_video_source'] = $this->sanitize_video_source( $data['video_source'] );
		}

		foreach ( [ 'video_id', 'video_info' ] as $key ) {
			if ( array_key_exists( $key, $data ) ) {
				$meta[ '_sl_' . $key ] = is_scalar( $data[ $key ] ) ? sanitize_text_field( (string) $data[ $key ] ) : '';
			}
		}

		if ( array_key_exists( 'video_media_url', $data ) ) {
			$meta['_sl_video_media_url'] = is_scalar( $data['video_media_url'] ) ? esc_url_raw( (string) $data['video_media_url'] ) : '';
		}

		if ( array_key_exists( 'video_media_url_id', $data ) ) {
			$meta['_sl_video_media_url_id'] = is_scalar( $data['video_media_url_id'] ) && absint( $data['video_media_url_id'] ) ? absint( $data['video_media_url_id'] ) : '';
		}

		if ( array_key_exists( 'gallery', $data ) ) {
			$gallery = [];

			foreach ( is_array( $data['gallery'] ) ? $data['gallery'] : [] as $attachment_id => $url ) {
				$url = is_scalar( $url ) ? esc_url_raw( (string) $url ) : '';

				if ( absint( $attachment_id ) && '' !== $url ) {
					$gallery[ absint( $attachment_id ) ] = $url;
				}
			}

			$meta['_sl_gallery'] = $gallery;
		}

		if ( array_key_exists( 'gallery_notes', $data ) ) {
			$meta['_sl_gallery_notes'] = is_scalar( $data['gallery_notes'] ) ? sanitize_textarea_field( (string) $data['gallery_notes'] ) : '';
		}

		if ( array_key_exists( 'additional_videos', $data ) ) {
			$videos = [];

			foreach ( is_array( $data['additional_videos'] ) ? $data['additional_videos'] : [] as $row ) {
				$row   = is_array( $row ) ? $row : [];
				$video = [
					'video_source'       => $this->sanitize_video_source( $row['video_source'] ?? '' ),
					'video_id'           => is_scalar( $row['video_id'] ?? '' ) ? sanitize_text_field( (string) ( $row['video_id'] ?? '' ) ) : '',
					'video_media_url'    => is_scalar( $row['video_media_url'] ?? '' ) ? esc_url_raw( (string) ( $row['video_media_url'] ?? '' ) ) : '',
					'video_media_url_id' => is_scalar( $row['video_media_url_id'] ?? '' ) && absint( $row['video_media_url_id'] ?? 0 ) ? absint( $row['video_media_url_id'] ) : '',
					'video_info'         => is_scalar( $row['video_info'] ?? '' ) ? sanitize_text_field( (string) ( $row['video_info'] ?? '' ) ) : '',
				];

				if ( '' !== $video['video_source'] || '' !== $video['video_id'] || '' !== $video['video_media_url'] || '' !== $video['video_info'] ) {
					$videos[] = $video;
				}
			}

			$meta['_sl_additional_videos'] = $videos;
		}

		return $meta;
	}

	/**
	 * A video source as the editor offers it: site, youtube, vimeo, else ''.
	 *
	 * @param mixed $source Posted value.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	private function sanitize_video_source( $source ): string {
		return is_string( $source ) && in_array( $source, [ 'site', 'youtube', 'vimeo' ], true ) ? $source : '';
	}

	/**
	 * A flat key => scalar map ( scores, team stats, shirt numbers ): numbers kept, text sanitized,
	 * nested values dropped.
	 *
	 * @param mixed $values Array or object.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function sanitize_flat_object( $values ): array {

		$clean = [];

		foreach ( (array) $values as $key => $value ) {
			if ( is_int( $value ) || is_float( $value ) ) {
				$clean[ sanitize_text_field( (string) $key ) ] = $value;
			} elseif ( is_scalar( $value ) ) {
				$clean[ sanitize_text_field( (string) $key ) ] = sanitize_text_field( (string) $value );
			}
		}

		return $clean;
	}

	/**
	 * Temporary people as stored: a list of rows with a `temp__N` id and the keys the editors write
	 * ( addTemp() in the game editor, the role editor's add dialogs ). Values as plain text, numbers kept;
	 * a row without a valid id, an unknown key and a nested value are dropped.
	 *
	 * @param mixed  $rows List of arrays or objects.
	 * @param string $kind temp_players | temp_staffs | temp_officials
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function sanitize_temp_people( $rows, string $kind ): array {

		$keys = [
			'temp_players'   => [ 'id', 'birthdate', 'photo', 'team_id', 'country', 'position', 'title', 'context' ],
			'temp_staffs'    => [ 'id', 'team_id', 'country', 'job', 'title', 'context' ],
			'temp_officials' => [ 'id', 'title', 'group', 'country' ],
		];

		$clean = [];

		foreach ( is_array( $rows ) ? $rows : [] as $row ) {
			$row = array_intersect_key( $this->sanitize_flat_object( $row ), array_flip( $keys[ $kind ] ?? [] ) );

			if ( preg_match( '/^temp__\d+$/', (string) ( $row['id'] ?? '' ) ) ) {
				$clean[] = $row;
			}
		}

		return $clean;
	}

	/**
	 * Missing players as stored: a list of {player, team, reason, comment}. Rows without a player
	 * are dropped; an unknown reason becomes 'other'.
	 *
	 * @param mixed $rows List of arrays or objects.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function sanitize_missing_players( $rows ): array {

		$clean = [];

		foreach ( (array) $rows as $row ) {
			$row    = (array) $row;
			$player = absint( $row['player'] ?? 0 );

			if ( ! $player ) {
				continue;
			}

			$clean[] = [
				'player'  => $player,
				'team'    => absint( $row['team'] ?? 0 ),
				'reason'  => in_array( $row['reason'] ?? '', [ 'injured', 'suspended', 'other' ], true ) ? $row['reason'] : 'other',
				'comment' => sanitize_textarea_field( (string) ( $row['comment'] ?? '' ) ),
			];
		}

		return $clean;
	}

	/**
	 * Team stats posted as a pipe list in Sport Setup order ( the game editors ), keyed by stat ID.
	 * A list that doesn't match the configured stats gives an empty map.
	 *
	 * @param string $pipe_list Values joined with '|'.
	 *
	 * @return array Stat ID => value.
	 * @since 0.15.0
	 */
	public function parse_team_stats_pipe( string $pipe_list ): array {

		$config_ids = wp_list_pluck( Sports_Leagues_Config::get_value( 'game_team_stats', [] ), 'id' );
		$values     = '' === $pipe_list ? [] : explode( '|', $pipe_list );

		if ( ! count( $values ) || count( $values ) !== count( $config_ids ) ) {
			return [];
		}

		return array_combine( $config_ids, $values );
	}

	/**
	 * The setup form ( a new game, or Change Structure; unslashed $_POST ) as save_game_data() input.
	 *
	 * The form starts empty, so no stage picked = nothing to save. The tournament, league and season
	 * follow the stage ( the posted tournament isn't read ); an empty group or round is 0 ( none );
	 * a team not picked stays as stored. `fixed` only with "Save & Continue" and both teams.
	 *
	 * @param array $post_data Unslashed $_POST.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_posted_setup_data( array $post_data ): array {

		$stage_id = is_scalar( $post_data['_sl_stage_id'] ?? '' ) ? absint( $post_data['_sl_stage_id'] ?? 0 ) : 0;

		if ( ! $stage_id ) {
			return [];
		}

		$data = [ 'stage_id' => $stage_id ];

		foreach ( [ 'group_id' => '_sl_group_id', 'round_id' => '_sl_round_id', 'team_home' => '_sl_team_home_id', 'team_away' => '_sl_team_away_id' ] as $key => $field ) {
			$value = is_scalar( $post_data[ $field ] ?? '' ) ? absint( $post_data[ $field ] ?? 0 ) : 0;

			if ( $value || in_array( $key, [ 'group_id', 'round_id' ], true ) ) {
				$data[ $key ] = $value;
			}
		}

		if ( 'yes' === ( $post_data['anwp-game-setup-submit'] ?? '' ) && ! empty( $data['team_home'] ) && ! empty( $data['team_away'] ) ) {
			$data['fixed'] = 'yes';
		}

		return $data;
	}

	/**
	 * The game editor's form ( unslashed $_POST ) as save_game_data() input. Only posted fields are
	 * passed, so a field the form didn't send stays as stored.
	 *
	 * @param array $post_data Unslashed $_POST.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_posted_game_data( array $post_data ): array {

		$data = [];

		$plain_fields = [
			'status',
			'special_status',
			'game_type',
			'venue_id',
			'attendance',
			'gameday',
			'game_number',
			'aggtext',
			'datetime',
			'players_home',
			'players_away',
			'staff_home',
			'staff_away',
			'officials',
		];

		foreach ( $plain_fields as $key ) {
			if ( isset( $post_data[ '_sl_' . $key ] ) ) {
				$data[ $key ] = (string) $post_data[ '_sl_' . $key ];
			}
		}

		if ( isset( $post_data['_sl_game_priority'] ) ) {
			$data['priority'] = (string) $post_data['_sl_game_priority'];
		}

		// Text and media, under the names the CMB2 box posts
		foreach ( [ 'summary', 'bottom_content', 'video_source', 'video_id', 'video_media_url', 'video_media_url_id', 'video_info', 'gallery_notes' ] as $key ) {
			if ( isset( $post_data[ '_sl_' . $key ] ) && is_scalar( $post_data[ '_sl_' . $key ] ) ) {
				$data[ $key ] = (string) $post_data[ '_sl_' . $key ];
			}
		}

		// {attachmentId: url} and a list of rows; '' = empty ( an empty list has no inputs to post )
		foreach ( [ 'gallery', 'additional_videos' ] as $key ) {
			if ( isset( $post_data[ '_sl_' . $key ] ) ) {
				$data[ $key ] = is_array( $post_data[ '_sl_' . $key ] ) ? $post_data[ '_sl_' . $key ] : [];
			}
		}

		foreach ( [ 'temp_players', 'temp_staffs', 'temp_officials', 'scores_home', 'scores_away', 'custom_numbers', 'missing_players' ] as $key ) {
			if ( isset( $post_data[ '_sl_' . $key ] ) ) {
				$decoded      = json_decode( (string) $post_data[ '_sl_' . $key ], true );
				$data[ $key ] = is_array( $decoded ) ? $decoded : [];
			}
		}

		// The editor posts JSON {statId: value} ( a value may hold '|' ); the old app's pipe list still works.
		foreach ( [ 'home', 'away' ] as $side ) {
			if ( isset( $post_data[ '_sl_team_stats_' . $side ] ) && is_scalar( $post_data[ '_sl_team_stats_' . $side ] ) ) {
				$posted  = (string) $post_data[ '_sl_team_stats_' . $side ];
				$decoded = str_starts_with( $posted, '{' ) ? json_decode( $posted, true ) : null;

				$data[ 'team_stats_' . $side ] = is_array( $decoded ) ? $decoded : $this->parse_team_stats_pipe( $posted );
			}
		}

		return $data;
	}

	/**
	 * A saved game in the `$data` shape that `sports-leagues/game/after_save`, `save_game_events()`
	 * and `sports-leagues/event/saved_data` listeners read.
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function get_saved_game_data( int $game_id ): array {

		$data = $this->get_game_input_from_meta( $game_id );

		foreach ( [ 'attendance', 'game_number', 'aggtext', 'players_home', 'players_away', 'staff_home', 'staff_away', 'officials' ] as $key ) {
			$data[ $key ] = get_post_meta( $game_id, '_sl_' . $key, true );
		}

		$data['game_id'] = $game_id;

		return $data;
	}

	/**
	 * A game's missing players from the table, in the stored meta shape {player, team, reason, comment}.
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return object[]
	 * @since 0.15.0
	 */
	public function get_game_missing_players( int $game_id ): array {
		global $wpdb;

		if ( ! $game_id ) {
			return [];
		}

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT player_id AS player, team_id AS team, reason, comment FROM {$wpdb->prefix}sl_missing_players WHERE game_id = %d ORDER BY id",
				$game_id
			)
		);

		return is_array( $rows ) ? $rows : [];
	}

	/**
	 * The game editor's payload (0.15.0 5b.5): one shape for a new game, Change Structure and a
	 * fixed game. Reads only the game, its teams and the site lists - no request values.
	 *
	 * Stored plain strings (lineups, staff, officials) stay as stored, the form posts them back that
	 * way; JSON meta comes decoded. The legacy `_slGame` builder in admin_enqueue_scripts() stays
	 * for the Premium role editor (decision 1).
	 *
	 * @param WP_Post $post Game post.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function get_editor_payload( WP_Post $post ): array {

		$game_id = $post->ID;

		$text = static function ( string $meta_key ) use ( $game_id ): string {
			$value = get_post_meta( $game_id, $meta_key, true );

			return is_scalar( $value ) ? (string) $value : '';
		};

		$json = static function ( string $meta_key ) use ( $text ): array {
			$value = json_decode( $text( $meta_key ), true );

			return is_array( $value ) ? $value : [];
		};

		$stage_id     = absint( $text( '_sl_stage_id' ) );
		$season_id    = absint( $text( '_sl_season_id' ) );
		$team_home_id = absint( $text( '_sl_team_home' ) );
		$team_away_id = absint( $text( '_sl_team_away' ) );
		$scores_home  = $json( '_sl_scores_home' );
		$scores_away  = $json( '_sl_scores_away' );
		$is_new       = 'auto-draft' === $post->post_status;

		// Overtimes the game holds: the highest ovN with a value on either side.
		$overtimes = 0;

		foreach ( array_merge( array_keys( array_filter( $scores_home, 'is_scalar' ) ), array_keys( array_filter( $scores_away, 'is_scalar' ) ) ) as $score_key ) {
			if ( preg_match( '/^ov(\d+)$/', (string) $score_key, $matches ) && '' !== (string) ( $scores_home[ $score_key ] ?? '' ) . (string) ( $scores_away[ $score_key ] ?? '' ) ) {
				$overtimes = max( $overtimes, absint( $matches[1] ) );
			}
		}

		$gallery = [];

		foreach ( is_array( get_post_meta( $game_id, '_sl_gallery', true ) ) ? get_post_meta( $game_id, '_sl_gallery', true ) : [] as $attachment_id => $url ) {
			$gallery[] = [
				'id'  => absint( $attachment_id ),
				'url' => is_scalar( $url ) ? (string) $url : '',
			];
		}

		$additional_videos = get_post_meta( $game_id, '_sl_additional_videos', true );

		$events = [];

		foreach ( $this->plugin->event->get_game_events_to_edit( $game_id ) as $event ) {
			$event['id'] = absint( $event['id'] ?? 0 );
			$events[]    = $event;
		}

		$missing = [];

		foreach ( $this->get_game_missing_players( $game_id ) as $row ) {
			$missing[] = [
				'player'  => absint( $row->player ),
				'team'    => absint( $row->team ),
				'reason'  => (string) $row->reason,
				'comment' => (string) $row->comment,
			];
		}

		$thumbnail_id = (int) get_post_thumbnail_id( $post );
		$home_team_id = 'away' === self::get_home_slot() ? $team_away_id : $team_home_id;

		$payload = [
			'post'          => [
				'id'            => $game_id,
				'title'         => $post->post_title,
				'status'        => $post->post_status,
				'isNew'         => $is_new,
				'fixed'         => 'yes' === $text( '_sl_fixed' ),
				'viewUrl'       => 'publish' === $post->post_status ? (string) get_permalink( $post ) : '',
				'trashUrl'      => $is_new ? '' : wp_specialchars_decode( (string) get_delete_post_link( $game_id ) ), // The link comes HTML-escaped (&amp;).
				'modified'      => $post->post_modified_gmt,
				'commentsOpen'  => 'open' === $post->comment_status,
				'featuredImage' => [
					'id'  => $thumbnail_id,
					'url' => $thumbnail_id ? (string) wp_get_attachment_image_url( $thumbnail_id, 'medium' ) : '',
				],
			],
			'structure'     => [
				'tournament' => $this->get_editor_post_ref( absint( $text( '_sl_tournament_id' ) ) ),
				'stage'      => $this->get_editor_post_ref( $stage_id ) + [ 'type' => $stage_id ? (string) get_post_meta( $stage_id, '_sl_stage_system', true ) : '' ],
				'group'      => $this->get_editor_stage_part( $stage_id, '_sl_groups', absint( $text( '_sl_group_id' ) ) ),
				'round'      => $this->get_editor_stage_part( $stage_id, '_sl_rounds', absint( $text( '_sl_round_id' ) ) ),
				'leagueId'   => absint( $text( '_sl_league_id' ) ),
				'seasonId'   => $season_id,
			],
			'teams'         => [
				'home' => $this->get_editor_team( $team_home_id ),
				'away' => $this->get_editor_team( $team_away_id ),
			],
			'details'       => [
				'status'        => $text( '_sl_status' ),
				'specialStatus' => $text( '_sl_special_status' ),
				'datetime'      => $text( '_sl_datetime' ),
				'timezone'      => wp_timezone_string(),
				'venueId'       => absint( $text( '_sl_venue_id' ) ),
				'venueDefault'  => $home_team_id ? absint( get_post_meta( $home_team_id, '_sl_venue', true ) ) : 0,
				'attendance'    => $text( '_sl_attendance' ),
				'gameday'       => $text( '_sl_gameday' ),
				'gameNumber'    => $text( '_sl_game_number' ),
				'gameType'      => $is_new ? 'official' : $this->get_game_type( $game_id ),
				'aggtext'       => $text( '_sl_aggtext' ),
			],
			'result'        => [
				'home' => (object) $scores_home,
				'away' => (object) $scores_away,
			],
			// Every stored overtime, at least 5 listed: the editor shows `overtimeCount` and adds the next one with its label.
			'periods'       => Sports_Leagues_Config::get_periods( max( $overtimes, 5 ) ),
			'overtimeCount' => $overtimes,
			'people'        => [
				'lineups'       => [
					'home' => $text( '_sl_players_home' ),
					'away' => $text( '_sl_players_away' ),
				],
				'customNumbers' => (object) $json( '_sl_custom_numbers' ),
				'staff'         => [
					'home' => $text( '_sl_staff_home' ),
					'away' => $text( '_sl_staff_away' ),
				],
				'officials'     => $text( '_sl_officials' ),
				'missing'       => $missing,
				'temp'          => [
					'players'   => array_values( $json( '_sl_temp_players' ) ),
					'staff'     => array_values( $json( '_sl_temp_staffs' ) ),
					'officials' => array_values( $json( '_sl_temp_officials' ) ),
				],
				'rosters'       => [
					'home' => $this->get_editor_season_roster( $team_home_id, $season_id ),
					'away' => $this->get_editor_season_roster( $team_away_id, $season_id ),
				],
				'teamStats'     => [
					'home' => (object) $json( '_sl_team_stats_home' ),
					'away' => (object) $json( '_sl_team_stats_away' ),
				],
			],
			'events'        => $events,
			'media'         => [
				'summary'          => $text( '_sl_summary' ),
				'bottomContent'    => $text( '_sl_bottom_content' ),
				'videoSource'      => $text( '_sl_video_source' ),
				'videoId'          => $text( '_sl_video_id' ),
				'videoMediaUrl'    => $text( '_sl_video_media_url' ),
				'videoMediaUrlId'  => absint( $text( '_sl_video_media_url_id' ) ),
				'videoInfo'        => $text( '_sl_video_info' ),
				'additionalVideos' => is_array( $additional_videos ) ? array_values( array_filter( $additional_videos, 'is_array' ) ) : [],
				'gallery'          => $gallery,
				'galleryNotes'     => $text( '_sl_gallery_notes' ),
			],
			'lookups'       => $this->get_editor_lookups(),
			'config'        => [
				'pointsHidden'      => 'hide' === Sports_Leagues_Config::get_value( 'standing_points_hide' ),
				'bonusPointsHidden' => 'hide' === Sports_Leagues_Config::get_value( 'bonus_points_hide' ),
				'overtimesHidden'   => 'hide' === Sports_Leagues_Config::get_value( 'overtimes_hide' ),
				'penaltyHidden'     => 'hide' === Sports_Leagues_Config::get_value( 'penalty_hide' ),
				'playerGroups'      => (array) Sports_Leagues_Config::get_value( 'game_player_groups', [] ),
				'staffGroups'       => (array) Sports_Leagues_Config::get_value( 'game_staff_groups', [] ),
				'officialGroups'    => (array) Sports_Leagues_Config::get_value( 'official_groups', [] ),
				'teamStats'         => (array) Sports_Leagues_Config::get_value( 'game_team_stats', [] ),
				'teamListedFirst'   => self::is_away_first() ? 'away' : 'home',
			],
			'isPremium'     => false,
			'urls'          => [
				'gamesList'  => admin_url( 'edit.php?post_type=sl_game' ),
				'postEdit'   => admin_url( 'post.php?action=edit&post=' ),
				'sportSetup' => admin_url( 'admin.php?page=sl-configurator' ),
				'statsSetup' => admin_url( 'admin.php?page=sl-player-stats' ),
				'settings'   => Sports_Leagues_Settings_Page::get_url(),
			],
		];

		/**
		 * Filters the data the game editor starts from.
		 *
		 * Core player stats adds `playerStats`; Premium sets `isPremium` and adds `pro` (priority,
		 * scoreboard image, role lock, custom code, formations, buttons).
		 *
		 * @param array   $payload Editor data.
		 * @param WP_Post $post    Game post.
		 *
		 * @since 0.15.0
		 */
		return apply_filters( 'sports-leagues/game/editor_payload', $payload, $post );
	}

	/**
	 * A tournament or stage as the editor names it.
	 *
	 * @param int $post_id Post ID, 0 = none.
	 *
	 * @return array [ id, title ] - the raw title, '' for none.
	 * @since 0.15.0
	 */
	private function get_editor_post_ref( int $post_id ): array {
		return [
			'id'    => $post_id,
			'title' => $post_id ? (string) get_post_field( 'post_title', $post_id, 'raw' ) : '',
		];
	}

	/**
	 * A game's group or round, looked up in its stage.
	 *
	 * @param int    $stage_id Stage ID.
	 * @param string $meta_key `_sl_groups` or `_sl_rounds`.
	 * @param int    $part_id  Stored group / round id, 0 = none.
	 *
	 * @return array [ id, title, missing ] - missing: an id the stage no longer has ("Group #ID (deleted)").
	 * @since 0.15.0
	 */
	private function get_editor_stage_part( int $stage_id, string $meta_key, int $part_id ): array {

		$part = [
			'id'      => $part_id,
			'title'   => '',
			'missing' => false,
		];

		if ( ! $part_id ) {
			return $part;
		}

		foreach ( $stage_id ? $this->plugin->tournament->read_stage_list( $stage_id, $meta_key ) : [] as $item ) {
			if ( isset( $item['id'] ) && is_numeric( $item['id'] ) && (int) $item['id'] === $part_id ) {
				$part['title'] = is_scalar( $item['title'] ?? '' ) ? (string) ( $item['title'] ?? '' ) : '';

				return $part;
			}
		}

		$part['missing'] = true;

		return $part;
	}

	/**
	 * One team of the game header. Read from the team post, not the per-request team list.
	 * Public for Premium's Live Desk, which shows the teams the way the editor does.
	 *
	 * @param int $team_id Team ID, 0 = none picked.
	 *
	 * @return array [ id, title, fullName, abbr, logo, color, link ] - color '' = no team colour.
	 * @since 0.15.0
	 */
	public function get_editor_team( int $team_id ): array {

		$team = $team_id ? get_post( $team_id ) : null;

		if ( ! $team || 'sl_team' !== $team->post_type ) {
			return [
				'id'       => $team_id,
				'title'    => '',
				'fullName' => '',
				'abbr'     => '',
				'logo'     => '',
				'color'    => '',
				'link'     => '',
			];
		}

		return [
			'id'       => $team_id,
			'title'    => $team->post_title,
			'fullName' => (string) get_post_meta( $team_id, '_sl_full_name', true ),
			'abbr'     => (string) get_post_meta( $team_id, '_sl_abbr', true ),
			'logo'     => (string) get_the_post_thumbnail_url( $team, 'medium' ),
			'color'    => (string) sanitize_hex_color( (string) get_post_meta( $team_id, '_sl_main_color', true ) ),
			'link'     => 'publish' === $team->post_status ? (string) get_permalink( $team ) : '',
		];
	}

	/**
	 * A team's season roster for the lineup tray: players in roster order, staff ids.
	 * Public for Premium's Live Desk ( its player picker reads the same roster ).
	 *
	 * @param int $team_id   Team ID.
	 * @param int $season_id Season term ID.
	 *
	 * @return array [ players => [ id, number, pos ], staff => int[] ]
	 * @since 0.15.0
	 */
	public function get_editor_season_roster( int $team_id, int $season_id ): array {

		$players = [];

		$rows = $this->plugin->team->get_team_season_players(
			[
				'team_id'   => $team_id,
				'season_id' => $season_id,
			],
			'short'
		);

		foreach ( (array) $rows as $row ) {
			if ( absint( $row->id ?? 0 ) ) {
				$players[] = [
					'id'     => absint( $row->id ),
					'number' => is_scalar( $row->number ?? '' ) ? (string) ( $row->number ?? '' ) : '',
					'pos'    => is_scalar( $row->role ?? '' ) ? (string) ( $row->role ?? '' ) : '',
				];
			}
		}

		return [
			'players' => $players,
			'staff'   => array_values( array_filter( array_map( 'absint', (array) $this->plugin->staff->get_team_season_staff( $team_id, $season_id ) ) ) ),
		];
	}

	/**
	 * The site lists the game editor picks from.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_editor_lookups(): array {

		$to_list = static function ( array $options, string $key = 'id', string $value = 'title' ): array {
			$list = [];

			foreach ( $options as $option_key => $option_value ) {
				$list[] = [
					$key   => 'id' === $key ? absint( $option_key ) : (string) $option_key,
					$value => (string) $option_value,
				];
			}

			return $list;
		};

		$teams = [];

		foreach ( $this->plugin->team->get_team_objects() as $team ) {
			$teams[] = [
				'id'    => absint( $team->id ),
				'title' => (string) $team->title,
				'abbr'  => (string) $team->abbr,
				'logo'  => (string) $team->logo,
			];
		}

		$staff = [];

		foreach ( (array) $this->plugin->staff->get_staff_list() as $member ) {
			$staff[] = [
				'id'     => absint( $member->id ),
				'name'   => (string) $member->title,
				'teamId' => absint( $member->team_id ),
				'job'    => (string) $member->job,
				'nat'    => (string) $member->country,
				'photo'  => (string) $member->photo,
			];
		}

		$officials = [];

		foreach ( (array) $this->plugin->official->get_officials() as $official ) {
			$officials[] = [
				'id'    => absint( $official->id ),
				'name'  => (string) $official->title,
				'group' => (string) $official->group,
				'nat'   => (string) $official->country,
			];
		}

		$positions = [];

		foreach ( (array) Sports_Leagues_Config::get_value( 'position', [] ) as $position ) {
			if ( is_array( $position ) && isset( $position['id'] ) && is_scalar( $position['id'] ) ) {
				$positions[] = [
					'id'    => (string) $position['id'],
					'name'  => (string) ( $position['name'] ?? '' ),
					'abbr'  => (string) ( $position['abbr'] ?? '' ),
					'color' => Sports_Leagues_Config::get_position_color( $position ),
				];
			}
		}

		$outcomes = [];

		foreach ( $this->plugin->helper->get_outcome_options() as $outcome_key => $outcome ) {
			$outcomes[] = [
				'key'    => $outcome_key,
				'title'  => $outcome['title'],
				'points' => (string) $outcome['points'],
				'opp'    => $outcome['opp'],
			];
		}

		return [
			'tournaments'     => $this->get_editor_tournament_tree(),
			'teams'           => $teams,
			'venues'          => $to_list( (array) $this->plugin->venue->get_venue_options() ),
			'players'         => $this->plugin->player->get_team_editor_players(),
			'staff'           => $staff,
			'officials'       => $officials,
			'positions'       => $positions,
			'eventTypes'      => $this->plugin->event->get_editor_event_types(),
			'outcomes'        => $outcomes,
			'specialStatuses' => $to_list( $this->get_special_statuses(), 'code', 'label' ),
			'countries'       => $to_list( (array) $this->plugin->data->get_countries(), 'code', 'name' ),
		];
	}

	/**
	 * Tournaments with their stages, rounds and groups, for Change Structure and a new game.
	 *
	 * @return array List of [ id, title, leagueId, seasonId, stages => [ id, title, type, rounds, groups ] ].
	 * @since 0.15.0
	 */
	private function get_editor_tournament_tree(): array {

		$tree = [];

		foreach ( $this->plugin->tournament->get_tournaments() as $tournament ) {

			$stages = [];

			foreach ( (array) $tournament->stages as $stage ) {

				$stage_id = absint( $stage->id );
				$rounds   = [];
				$groups   = [];

				foreach ( $this->plugin->tournament->read_stage_list( $stage_id, '_sl_rounds' ) as $item ) {
					if ( isset( $item['id'] ) && is_numeric( $item['id'] ) ) {
						$rounds[] = [
							'id'    => (int) $item['id'],
							'title' => is_scalar( $item['title'] ?? '' ) ? (string) ( $item['title'] ?? '' ) : '',
						];
					}
				}

				foreach ( $this->plugin->tournament->read_stage_list( $stage_id, '_sl_groups' ) as $item ) {
					if ( isset( $item['id'] ) && is_numeric( $item['id'] ) ) {
						$groups[] = [
							'id'    => (int) $item['id'],
							'title' => is_scalar( $item['title'] ?? '' ) ? (string) ( $item['title'] ?? '' ) : '',
							'round' => is_numeric( $item['round'] ?? '' ) ? (int) $item['round'] : 0,
							'teams' => array_values( array_filter( array_map( 'absint', is_array( $item['teams'] ?? null ) ? $item['teams'] : [] ) ) ),
						];
					}
				}

				$stages[] = [
					'id'     => $stage_id,
					'title'  => (string) $stage->title,
					'type'   => (string) $stage->type,
					'rounds' => $rounds,
					'groups' => $groups,
				];
			}

			$tree[] = [
				'id'       => absint( $tournament->id ),
				'title'    => (string) $tournament->title,
				'logo'     => (string) $tournament->logo,
				'leagueId' => absint( $tournament->league_id ),
				'seasonId' => absint( $tournament->season_id ),
				'stages'   => $stages,
			];
		}

		return $tree;
	}

	/**
	 * The setup card's payload ( board 7b screens 12 + 14, 0.15.0 5b.5e-3 ): a new game, or Change Structure.
	 * No request values inside; the caller says which screen.
	 *
	 * @param WP_Post $post      Game post.
	 * @param bool    $structure Change Structure ( a set-up game ), else a new game / one not set up yet.
	 *
	 * @return array [ post, current, tournaments ( newest first ), teams ]
	 * @since 0.15.0
	 */
	public function get_setup_payload( WP_Post $post, bool $structure ): array {

		$game_id  = $post->ID;
		$meta_int = static function ( string $meta_key ) use ( $game_id ): int {
			$value = get_post_meta( $game_id, $meta_key, true );

			return is_scalar( $value ) ? absint( $value ) : 0;
		};

		$stage_id = $meta_int( '_sl_stage_id' );

		// Newest first ( owner pick ): the tournament created last on top.
		$tournaments = $this->get_editor_tournament_tree();
		usort( $tournaments, static fn( $a, $b ) => $b['id'] <=> $a['id'] );

		$teams = [];

		foreach ( $this->plugin->team->get_team_objects() as $team ) {
			$teams[] = [
				'id'    => absint( $team->id ),
				'title' => (string) $team->title,
				'logo'  => (string) $team->logo,
			];
		}

		$payload = [
			'post'        => [
				'id'        => $game_id,
				'isNew'     => 'auto-draft' === $post->post_status,
				'structure' => $structure,
				'editUrl'   => admin_url( 'post.php?post=' . $game_id . '&action=edit' ),
			],
			// What is stored: picked up front, and the "Now" line of Change Structure ( group / round `missing` = "Group #ID (deleted)" ).
			'current'     => [
				'tournament' => $this->get_editor_post_ref( $meta_int( '_sl_tournament_id' ) ),
				'stage'      => $this->get_editor_post_ref( $stage_id ),
				'group'      => $this->get_editor_stage_part( $stage_id, '_sl_groups', $meta_int( '_sl_group_id' ) ),
				'round'      => $this->get_editor_stage_part( $stage_id, '_sl_rounds', $meta_int( '_sl_round_id' ) ),
				'home'       => $this->get_editor_post_ref( $meta_int( '_sl_team_home' ) ),
				'away'       => $this->get_editor_post_ref( $meta_int( '_sl_team_away' ) ),
			],
			'tournaments' => $tournaments,
			'teams'       => $teams,
			'awayFirst'   => self::is_away_first(),
		];

		/**
		 * Filters the game setup card's payload.
		 *
		 * @param array   $payload   Setup card data.
		 * @param WP_Post $post      Game post.
		 * @param bool    $structure Change Structure, else a new game.
		 *
		 * @since 0.15.0
		 */
		return apply_filters( 'sports-leagues/game/setup_payload', $payload, $post, $structure );
	}

	/**
	 * Load admin scripts and styles
	 *
	 * @param string $hook_suffix The current admin page.
	 *
	 * @since 0.1.0
	 */
	public function admin_enqueue_scripts( $hook_suffix ) {

		$current_screen    = get_current_screen();
		$is_game_edit_page = in_array( $hook_suffix, [ 'post.php', 'post-new.php' ], true ) && 'sl_game' === $current_screen->id;

		if ( apply_filters( 'sports-leagues/admin/is_game_edit_page', $is_game_edit_page ) ) {

			// phpcs:ignore WordPress.Security.NonceVerification
			$setup_game = isset( $_GET['setup-game-structure'] ) && 'yes' === $_GET['setup-game-structure'];

			$post_id = apply_filters( 'sports-leagues/admin/alt_game_edit_id', get_the_ID() );

			/*
			|--------------------------------------------------------------------
			| Game Edit
			|--------------------------------------------------------------------
			*/
			if ( ! $setup_game && 'yes' === get_post_meta( $post_id, '_sl_fixed', true ) ) {

				$season_id = get_post_meta( $post_id, '_sl_season_id', true );

				/*
				|--------------------------------------------------------------------
				| Prepare Teams Data
				|--------------------------------------------------------------------
				*/

				$team_home_id = get_post_meta( $post_id, '_sl_team_home', true );
				$team_away_id = get_post_meta( $post_id, '_sl_team_away', true );

				$team_home_obj = $this->plugin->team->get_team_by_id( $team_home_id );
				$team_away_obj = $this->plugin->team->get_team_by_id( $team_away_id );

				$team_home = (object) [
					'id'    => $team_home_id,
					'title' => $team_home_obj->title,
					'logo'  => $team_home_obj->logo,
				];

				$team_away = (object) [
					'id'    => $team_away_id,
					'title' => $team_away_obj->title,
					'logo'  => $team_away_obj->logo,
				];

				/*
				|--------------------------------------------------------------------
				| Prepare players
				|--------------------------------------------------------------------
				*/
				$home_players = $this->plugin->team->get_team_season_players(
					[
						'team_id'   => $team_home_id,
						'season_id' => $season_id,
					],
					'short'
				);

				$away_players = $this->plugin->team->get_team_season_players(
					[
						'team_id'   => $team_away_id,
						'season_id' => $season_id,
					],
					'short'
				);

				/*
				|--------------------------------------------------------------------
				| Players in Squad + Number
				|--------------------------------------------------------------------
				*/
				$home_squad_numbers = [];
				$away_squad_numbers = [];
				$squad_position_map = [];

				foreach ( $home_players as $player ) {
					$home_squad_numbers[ $player->id ] = isset( $player->number ) ? $player->number : '';

					if ( ! empty( $player->role ) ) {
						$squad_position_map[ $player->id ] = $player->role;
					}
				}

				foreach ( $away_players as $player ) {
					$away_squad_numbers[ $player->id ] = isset( $player->number ) ? $player->number : '';

					if ( ! empty( $player->role ) ) {
						$squad_position_map[ $player->id ] = $player->role;
					}
				}

				/*
				|--------------------------------------------------------------------
				| JS APP options
				|--------------------------------------------------------------------
				*/
				$player_actions = [
					[
						'name'  => 'Team Roster',
						'value' => 'team_roster',
					],
					[
						'name'  => 'Team Players',
						'value' => 'team_players',
					],
					[
						'name'  => 'Search By Name',
						'value' => 'search_by_name',
					],
				];

				$staff_actions = [
					[
						'name'  => 'Team Roster',
						'value' => 'team_roster',
					],
					[
						'name'  => 'Team Staff',
						'value' => 'team_staff',
					],
					[
						'name'  => 'Search By Name',
						'value' => 'search_by_name',
					],
				];

				$game_data = [
					'player_actions'         => $player_actions,
					'staff_actions'          => $staff_actions,
					'can_edit_temp_player'   => 'yes',
					'can_edit_temp_staff'    => 'yes',
					'can_edit_temp_official' => 'yes',
					'can_edit_player_number' => 'yes',
					'playersHome'            => get_post_meta( $post_id, '_sl_players_home', true ),
					'playersAway'            => get_post_meta( $post_id, '_sl_players_away', true ),
					'rosterHomeNumbers'      => empty( $home_squad_numbers ) ? (object) [] : $home_squad_numbers,
					'rosterHomeOrder'        => array_keys( $home_squad_numbers ),
					'rosterAwayNumbers'      => empty( $away_squad_numbers ) ? (object) [] : $away_squad_numbers,
					'rosterAwayOrder'        => array_keys( $away_squad_numbers ),
					'default_photo'          => sports_leagues()->helper->get_default_player_photo(),
					'gameDay'                => get_post_meta( $post_id, '_sl_gameday', true ),
					'gameNumber'             => get_post_meta( $post_id, '_sl_game_number', true ),
					'venue_id'               => get_post_meta( $post_id, '_sl_venue_id', true ),
					'attendance'             => get_post_meta( $post_id, '_sl_attendance', true ),
					'special_status'         => get_post_meta( $post_id, '_sl_special_status', true ),
					'aggtext'                => get_post_meta( $post_id, '_sl_aggtext', true ),
					'status'                 => get_post_meta( $post_id, '_sl_status', true ),
					'datetime'               => get_post_meta( $post_id, '_sl_datetime', true ),
					'scoresHome'             => get_post_meta( $post_id, '_sl_scores_home', true ),
					'scoresAway'             => get_post_meta( $post_id, '_sl_scores_away', true ),
					'customNumbers'          => get_post_meta( $post_id, '_sl_custom_numbers', true ),
					'optionsPlayers'         => $this->plugin->player->get_players_list( $squad_position_map ),
					'optionsTeamMap'         => $this->plugin->team->get_team_options(),
					'optionsPositionMap'     => $this->plugin->config->get_player_positions(),
					'optionsOfficials'       => $this->plugin->official->get_officials(),
					'playersHomeGame'        => get_post_meta( $post_id, '_sl_players_home', true ),
					'playersAwayGame'        => get_post_meta( $post_id, '_sl_players_away', true ),
					'optionsStaff'           => $this->plugin->staff->get_staff_list(),
					'team_home'              => $team_home,
					'team_away'              => $team_away,
					'homeStaff'              => get_post_meta( $post_id, '_sl_staff_home', true ),
					'awayStaff'              => get_post_meta( $post_id, '_sl_staff_away', true ),
					'homeRosterStaff'        => $this->plugin->staff->get_team_season_staff( $team_home_id, $season_id ),
					'awayRosterStaff'        => $this->plugin->staff->get_team_season_staff( $team_away_id, $season_id ),
					'teamStatsHome'          => get_post_meta( $post_id, '_sl_team_stats_home', true ),
					'teamStatsAway'          => get_post_meta( $post_id, '_sl_team_stats_away', true ),
					'officialsGame'          => get_post_meta( $post_id, '_sl_officials', true ),
					'gameEvents'             => $this->plugin->event->get_game_events_to_edit( $post_id ),
					'missingPlayers'         => get_post_meta( $post_id, '_sl_missing_players', true ),
					'tempPlayers'            => get_post_meta( $post_id, '_sl_temp_players', true ),
					'tempStaffs'             => get_post_meta( $post_id, '_sl_temp_staffs', true ),
					'tempOfficials'          => get_post_meta( $post_id, '_sl_temp_officials', true ),
				];

				/**
				 * Filters a game data.
				 *
				 * @param array $game_data Game data
				 * @param int   $post_id   Game Post ID
				 *
				 * @since 0.1.0
				 */
				$game_data = apply_filters( 'sports-leagues/game/edit_form_data', $game_data, $post_id );

				wp_localize_script( 'sl_admin', '_slGame', $game_data );
				wp_localize_script( 'sl_admin', '_slEventOptions', $this->plugin->event->get_options() );

				$game_points = sports_leagues()->helper->get_outcome_options();
				wp_localize_script( 'sl_admin', '_slGamePoints', $game_points );

				// Get number of overtimes
				$scores_home      = json_decode( get_post_meta( $post_id, '_sl_scores_home', true ) );
				$scores_away      = json_decode( get_post_meta( $post_id, '_sl_scores_away', true ) );
				$num_of_overtimes = $this->get_number_of_game_overtimes( $post_id, $scores_home, $scores_away );

				$game_config = [
					'l10n_datepicker'   => sports_leagues()->data->get_vue_datepicker_locale(),
					'num_of_periods'    => (int) Sports_Leagues_Config::get_value( 'num_of_periods', '3' ),
					'hide_points'       => Sports_Leagues_Config::get_value( 'standing_points_hide' ),
					'hide_bonus_points' => Sports_Leagues_Config::get_value( 'bonus_points_hide' ),
					'overtimes_hide'    => Sports_Leagues_Config::get_value( 'overtimes_hide' ),
					'penalty_hide'      => Sports_Leagues_Config::get_value( 'penalty_hide' ),
					'num_of_overtimes'  => $num_of_overtimes,
					'venues'            => $this->plugin->venue->get_venue_obj_options(),
					'venue_default'     => get_post_meta( 'away' === self::get_home_slot() ? $team_away_id : $team_home_id, '_sl_venue', true ),
					'game_groups'       => Sports_Leagues_Config::get_value( 'game_player_groups', [] ),
					'player_positions'  => array_keys( sports_leagues()->config->get_player_positions() ),
					'game_staff_groups' => Sports_Leagues_Config::get_value( 'game_staff_groups', [] ),
					'game_stats'        => Sports_Leagues_Config::get_value( 'game_team_stats', [] ),
					'official_groups'   => Sports_Leagues_Config::get_value( 'official_groups', [] ),
					'countries'         => sports_leagues()->data->get_countries(),
				];

				wp_localize_script( 'sl_admin', '_slGameConfig', $game_config );

				/*
				|--------------------------------------------------------------------
				| L10n
				|--------------------------------------------------------------------
				*/
				$game_l10n = [
					'add_official_as_text'   => esc_html__( 'Add official as text string without creating its profile in the site database.', 'sports-leagues' ),
					'add_player_as_text'     => esc_html__( 'Add player as text string without creating its profile in the site database.', 'sports-leagues' ),
					'add_staff_as_text'      => esc_html__( 'Add staff as text string without creating its profile in the site database.', 'sports-leagues' ),
					'add_temporary_official' => esc_html__( 'Add Temporary Official', 'sports-leagues' ),
					'add_temporary_player'   => esc_html__( 'Add Temporary Player', 'sports-leagues' ),
					'add_temporary_staff'    => esc_html__( 'Add Temporary Staff', 'sports-leagues' ),
					'group'                  => esc_html__( 'Group', 'sports-leagues' ),
					'job'                    => esc_html__( 'Job', 'sports-leagues' ),
					'nationality'            => esc_html__( 'Nationality', 'sports-leagues' ),
					'official_name'          => esc_html__( 'Official Name', 'sports-leagues' ),
					'player_name'            => esc_html__( 'Player Name', 'sports-leagues' ),
					'position'               => esc_html__( 'Position', 'sports-leagues' ),
					'saved_official'         => esc_html__( 'Saved Official', 'sports-leagues' ),
					'saved_players'          => esc_html__( 'Saved Players', 'sports-leagues' ),
					'saved_staff'            => esc_html__( 'Saved Staff', 'sports-leagues' ),
					'select_saved_official'  => esc_html__( 'Select from the list of officials saved on the site.', 'sports-leagues' ),
					'select_saved_players'   => esc_html__( 'Select from the list of players saved on the site.', 'sports-leagues' ),
					'select_saved_staff'     => esc_html__( 'Select from the list of staff saved on the site.', 'sports-leagues' ),
					'staff_name'             => esc_html__( 'Staff Name', 'sports-leagues' ),
					'temporary_official'     => esc_html__( 'Temporary Official', 'sports-leagues' ),
					'temporary_players'      => esc_html__( 'Temporary Player', 'sports-leagues' ),
					'temporary_staff'        => esc_html__( 'Temporary Staff', 'sports-leagues' ),
				];

				wp_localize_script( 'sl_admin', '_slGame_l10n', $game_l10n );
			}
			// A new game / Change Structure: the setup card's payload, load_data_to_script() ( 0.15.0 5b.5e-3 ).
		}
	}

	/**
	 * Registers admin columns to display. Hooked in via CPT_Core.
	 *
	 * @param array $columns Array of registered column names/labels.
	 *
	 * @return array          Modified array.
	 */
	public function sortable_columns( $sortable_columns ) {

		return array_merge(
			$sortable_columns,
			[
				'game_id'       => 'ID',
				// Kickoff, newest first, is the list's default order (handle_custom_filter()).
				'game_datetime' => [ 'sl_kickoff', true, '', '', 'desc' ],
			]
		);
	}

	/**
	 * Prime the sl_games rows of these games in one query (the Games list page).
	 *
	 * @param int[] $game_ids Game IDs.
	 *
	 * @since 0.15.0
	 */
	public function prime_rows( array $game_ids ): void {
		$this->fetch_rows( $game_ids );
	}

	/**
	 * Games list views: "Live", "Waiting for a result" and "Finished" after WordPress' status views.
	 * All count published, set-up games (rows in sl_games), as the Dashboard does.
	 *
	 * @param array $views View key => link HTML.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function add_result_views( $views ) {
		$counts  = $this->get_result_counts();
		$current = sanitize_key( wp_unslash( $_GET['sl_view'] ?? '' ) ); // phpcs:ignore WordPress.Security.NonceVerification

		$counts['live'] = count( $this->get_admin_live_games() );

		$labels = [
			'live'     => _x( 'Live', 'games list view: games being reported live', 'sports-leagues' ),
			'waiting'  => __( 'Waiting for a result', 'sports-leagues' ),
			'finished' => __( 'Finished', 'sports-leagues' ),
		];

		foreach ( $labels as $key => $label ) {
			$is_current = $current === $key;

			// As WordPress does with its status views, a view with no games isn't shown.
			if ( ! $counts[ $key ] && ! $is_current ) {
				continue;
			}

			$views[ 'sl-' . $key ] = sprintf(
				'<a href="%s"%s>%s <span class="count">(%s)</span></a>',
				esc_url( admin_url( 'edit.php?post_type=sl_game&sl_view=' . $key ) ),
				$is_current ? ' class="current" aria-current="page"' : '',
				esc_html( $label ),
				esc_html( number_format_i18n( $counts[ $key ] ) )
			);
		}

		return $views;
	}

	/**
	 * Games list SQL: the view's join on sl_games and the kickoff order. A correlated subquery
	 * orders by `_sl_datetime`, so a game without a kickoff stays listed (last when newest first)
	 * and no row repeats. Acts only on the query handle_custom_filter() marked.
	 *
	 * @param array    $clauses Query clauses.
	 * @param WP_Query $query   Query.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function filter_list_clauses( $clauses, $query ) {
		global $wpdb;

		$view  = $query->get( 'sl_list_view' );
		$order = $query->get( 'sl_list_kickoff' );

		if ( in_array( $view, [ 'waiting', 'finished' ], true ) ) {
			$clauses['join']  .= " INNER JOIN {$wpdb->prefix}sl_games sl_list_g ON sl_list_g.game_id = {$wpdb->posts}.ID";
			$clauses['where'] .= ' AND ' . ( 'waiting' === $view ? self::get_waiting_where( 'sl_list_g' ) : 'sl_list_g.finished = 1' );
		} elseif ( 'live' === $view ) {
			// The games on the Live Desk now ( keys are absint() ); none = an empty list.
			$live_ids = array_keys( $this->get_admin_live_games() );

			$clauses['where'] .= $live_ids ? " AND {$wpdb->posts}.ID IN (" . implode( ',', $live_ids ) . ')' : ' AND 1 = 0';
		}

		if ( in_array( $order, [ 'ASC', 'DESC' ], true ) ) {
			$clauses['orderby'] = $wpdb->prepare( "( SELECT MAX( sl_list_k.meta_value ) FROM {$wpdb->postmeta} sl_list_k WHERE sl_list_k.post_id = {$wpdb->posts}.ID AND sl_list_k.meta_key = %s ) ", '_sl_datetime' ) . $order . ", {$wpdb->posts}.ID " . $order;
		}

		return $clauses;
	}

	/**
	 * Handle custom filter.
	 *
	 * @param WP_Query $query
	 */
	public function handle_custom_filter( $query ) {
		global $post_type, $pagenow;

		// Check main query in admin
		if ( ! is_admin() || ! $query->is_main_query() ) {
			return;
		}

		if ( 'edit.php' !== $pagenow || 'sl_game' !== $post_type ) {
			return;
		}

		/*
		|--------------------------------------------------------------------
		| Waiting for a result / Finished views + kickoff order (filter_list_clauses())
		|--------------------------------------------------------------------
		*/
		// phpcs:disable WordPress.Security.NonceVerification
		$list_view = sanitize_key( wp_unslash( $_GET['sl_view'] ?? '' ) );
		$orderby   = sanitize_key( wp_unslash( $_GET['orderby'] ?? '' ) );
		$order     = sanitize_key( wp_unslash( $_GET['order'] ?? '' ) );
		// phpcs:enable WordPress.Security.NonceVerification

		if ( in_array( $list_view, [ 'live', 'waiting', 'finished' ], true ) ) {
			$query->set( 'sl_list_view', $list_view );
		}

		if ( '' === $orderby || 'sl_kickoff' === $orderby ) {
			$query->set( 'sl_list_kickoff', 'sl_kickoff' === $orderby && 'asc' === $order ? 'ASC' : 'DESC' );
		}

		$sub_query = [];

		/*
		|--------------------------------------------------------------------
		| Filter By Team
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_team = empty( $_GET['_sl_current_team'] ) ? '' : intval( $_GET['_sl_current_team'] );

		if ( $filter_by_team ) {
			$sub_query[] =
				[
					'relation' => 'OR',
					[
						'key'   => '_sl_team_home',
						'value' => $filter_by_team,
					],
					[
						'key'   => '_sl_team_away',
						'value' => $filter_by_team,
					],
				];
		}

		/*
		|--------------------------------------------------------------------
		| Filter By Season
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_season = empty( $_GET['_sl_current_season'] ) ? '' : intval( $_GET['_sl_current_season'] );

		if ( $filter_by_season ) {
			$sub_query[] =
				[
					'key'   => '_sl_season_id',
					'value' => $filter_by_season,
				];
		}

		/*
		|--------------------------------------------------------------------
		| Filter By Tournament
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_tournament = empty( $_GET['_sl_tournament_id'] ) ? '' : intval( $_GET['_sl_tournament_id'] );

		if ( $filter_by_tournament ) {
			$sub_query[] =
				[
					'key'   => '_sl_tournament_id',
					'value' => $filter_by_tournament,
				];
		} elseif ( 'none' === sanitize_key( wp_unslash( $_GET['_sl_tournament_id'] ?? '' ) ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			// Games with no tournament ( the Tools > Health "Games without a tournament" link ).
			$sub_query[] =
				[
					'relation' => 'OR',
					[
						'key'     => '_sl_tournament_id',
						'compare' => 'NOT EXISTS',
					],
					[
						'key'     => '_sl_tournament_id',
						'value'   => [ '', '0' ],
						'compare' => 'IN',
					],
				];
		}

		/*
		|--------------------------------------------------------------------
		| Filter By Stage
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_stage = empty( $_GET['_sl_stage_id'] ) ? '' : intval( $_GET['_sl_stage_id'] );

		if ( $filter_by_stage ) {
			$sub_query[] =
				[
					'key'   => '_sl_stage_id',
					'value' => $filter_by_stage,
				];

			/*
			|--------------------------------------------------------------------
			| Filter By Group (group ids are per stage - only with a stage)
			|--------------------------------------------------------------------
			*/
			// phpcs:ignore WordPress.Security.NonceVerification
			$filter_by_group = empty( $_GET['_sl_group_id'] ) ? 0 : absint( $_GET['_sl_group_id'] );

			if ( $filter_by_group ) {
				$sub_query[] =
					[
						'key'   => '_sl_group_id',
						'value' => $filter_by_group,
					];
			}
		}

		/*
		|--------------------------------------------------------------------
		| Filter By Game Day
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_gameday = empty( $_GET['_sl_gameday'] ) ? '' : intval( $_GET['_sl_gameday'] );

		if ( $filter_by_gameday ) {
			$sub_query[] =
				[
					'key'   => '_sl_gameday',
					'value' => $filter_by_gameday,
				];
		}

		/*
		|--------------------------------------------------------------------
		| Filter By League
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_league = empty( $_GET['_sl_current_league'] ) ? '' : intval( $_GET['_sl_current_league'] );

		if ( $filter_by_league ) {
			$sub_query[] =
				[
					'key'   => '_sl_league_id',
					'value' => $filter_by_league,
				];
		}

		/*
		|--------------------------------------------------------------------
		| Filter By Status
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_status = empty( $_GET['_sl_current_status'] ) ? '' : sanitize_text_field( wp_unslash( $_GET['_sl_current_status'] ) );

		// Upcoming = not finished, a game saved without `_sl_status` included (0.15.0 5b.3d).
		if ( 'upcoming' === $filter_by_status ) {
			$sub_query[] =
				[
					'relation' => 'OR',
					[
						'key'     => '_sl_status',
						'compare' => 'NOT EXISTS',
					],
					[
						'key'     => '_sl_status',
						'value'   => 'finished',
						'compare' => '!=',
					],
				];
		} elseif ( 'finished' === $filter_by_status ) {
			$sub_query[] =
				[
					'key'   => '_sl_status',
					'value' => 'finished',
				];
		} elseif ( array_key_exists( $filter_by_status, $this->get_special_statuses() ) ) {
			$sub_query[] =
				[
					'key'   => '_sl_special_status',
					'value' => $filter_by_status,
				];
		}

		/*
		|--------------------------------------------------------------------
		| Filter By Date From/To
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_date_from = empty( $_GET['_sl_date_from'] ) ? '' : sanitize_text_field( $_GET['_sl_date_from'] );

		if ( $filter_by_date_from ) {

			$sub_query[] =
				[
					'key'     => '_sl_datetime',
					'value'   => $filter_by_date_from . ' 00:00:00',
					'compare' => '>=',
				];
		}

		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_date_to = empty( $_GET['_sl_date_to'] ) ? '' : sanitize_text_field( $_GET['_sl_date_to'] );

		if ( $filter_by_date_to ) {

			$sub_query[] =
				[
					'key'     => '_sl_datetime',
					'value'   => $filter_by_date_to . ' 23:59:59',
					'compare' => '<=',
				];
		}

		if ( ! empty( $sub_query ) ) {
			$query->set(
				'meta_query',
				[
					array_merge( [ 'relation' => 'AND' ], $sub_query ),
				]
			);
		}
	}

	/**
	 * Prepare untrashed notices.
	 *
	 * @param int $post_id
	 *
	 * @since 0.1.0
	 */
	public function on_game_untrashed( $post_id ) {
		if ( 'sl_game' === get_post_type( $post_id ) ) {
			$notice_text = esc_html__( 'Please re-save untrashed game to update statistics and events.', 'sports-leagues' );
			set_transient( 'anwp-admin-game-untrashed', $notice_text, 5 );
		}
	}

	/**
	 * Rendering untrashed notices.
	 *
	 * @since 0.1.0
	 */
	public function on_game_untrashed_notices() {
		if ( get_transient( 'anwp-admin-game-untrashed' ) ) :
			?>
			<div class="notice notice-info is-dismissible anwp-visible-after-header">
				<p><?php echo esc_html( get_transient( 'anwp-admin-game-untrashed' ) ); ?></p>
			</div>
			<?php
			delete_transient( 'anwp-admin-game-untrashed' );
		endif;
	}

	/**
	 * Fires post trashed.
	 *
	 * @param int $post_ID Post ID.
	 *
	 * @since 0.1.0
	 */
	public function on_game_trashed( $post_ID ) {

		// Check post type
		if ( 'sl_game' === get_post_type( $post_ID ) ) {

			// Remove game stats
			$this->remove_game_statistics( $post_ID );
		}
	}

	/**
	 * Fires after removing a post.
	 *
	 * @param int $post_ID Post ID.
	 *
	 * @since 0.6.1
	 */
	public function on_game_deleted( $post_ID ) {

		// Check post type
		if ( 'sl_game' === get_post_type( $post_ID ) ) {

			// Remove game stats
			$this->remove_game_statistics( $post_ID );

			// Remove missing players
			$this->remove_game_missing_players( $post_ID );

			// Remove game events
			$this->plugin->event->remove_game_events( $post_ID );

			// Remove game player stats
			$this->plugin->player_stats->remove_game_player_stats( $post_ID );
		}
	}

	/**
	 * Removes game statistics from DB.
	 *
	 * @param int $game_id
	 *
	 * @since 0.1.0
	 */
	private function remove_game_statistics( $game_id ) {

		global $wpdb;

		$game_id = (int) $game_id;

		// Read before the delete: on a permanent delete the post meta is already gone ( wp_delete_post() order ).
		$tournament_id = absint( $wpdb->get_var( $wpdb->prepare( "SELECT tournament_id FROM {$wpdb->prefix}sl_games WHERE game_id = %d", $game_id ) ) );
		$deleted       = $wpdb->delete( $this->table_name(), [ 'game_id' => $game_id ], [ '%d' ] );

		$this->invalidate_cache( $game_id );

		// Recalculate standing - only a removed row changes it
		if ( $deleted ) {
			$this->plugin->standing->calculate_standing_prepare( $game_id );

			$this->fire_row_changed( $game_id, $tournament_id );
		}
	}

	/**
	 * Post statuses whose games own an sl_games row - the public read model.
	 *
	 * @param string $post_status Post status.
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	public static function is_public_status( string $post_status ): bool {
		return 'publish' === $post_status;
	}

	/**
	 * Special statuses of a game that isn't finished: code => short label. Every one of them
	 * keeps the game out of the standings ( not finished ) and out of the Waiting counts.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function get_special_statuses(): array {
		return [
			'PST'  => __( 'Postponed', 'sports-leagues' ),
			'TBD'  => __( 'Time to be defined', 'sports-leagues' ),
			'CANC' => __( 'Cancelled', 'sports-leagues' ),
			'ABD'  => __( 'Abandoned', 'sports-leagues' ),
		];
	}

	/**
	 * The label a game template shows instead of the countdown, or '' when the special status
	 * has none ( TBD only hides the time ).
	 *
	 * @param string $special_status Special status code.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public function get_special_status_label( string $special_status ): string {
		switch ( $special_status ) {
			case 'PST':
				return Sports_Leagues_Text::get_value( 'game__game__game_postponed', __( 'Game Postponed', 'sports-leagues' ) );
			case 'CANC':
				return Sports_Leagues_Text::get_value( 'game__game__game_cancelled', __( 'Game Cancelled', 'sports-leagues' ) );
			case 'ABD':
				return Sports_Leagues_Text::get_value( 'game__game__game_abandoned', __( 'Game Abandoned', 'sports-leagues' ) );
		}

		return '';
	}

	/**
	 * A game's type: official or friendly. Stored per game ( `_sl_game_type` ), so a stage
	 * can hold exceptions; a game without one takes its stage's type, and that is stored.
	 * Anything but a friendly stage counts as official.
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return string 'official' or 'friendly'.
	 * @since 0.15.0
	 */
	public function get_game_type( int $game_id ): string {
		$type = get_post_meta( $game_id, '_sl_game_type', true );

		if ( in_array( $type, [ 'official', 'friendly' ], true ) ) {
			return $type;
		}

		$stage_id = absint( get_post_meta( $game_id, '_sl_stage_id', true ) );
		$type     = $stage_id && 'friendly' === get_post_meta( $stage_id, '_sl_stage_status', true ) ? 'friendly' : 'official';

		if ( $stage_id ) {
			update_post_meta( $game_id, '_sl_game_type', $type );
		}

		return $type;
	}

	/**
	 * Give every game without a type its stage's type ( empty or unknown = official ), then
	 * align the sl_games `status` of those games. Safe to run twice.
	 *
	 * @return int Games that got a type.
	 * @since 0.15.0
	 */
	public function fill_game_types(): int {
		global $wpdb;

		// phpcs:disable WordPress.DB.DirectDatabaseQuery
		$filled = $wpdb->query(
			"INSERT INTO {$wpdb->postmeta} ( post_id, meta_key, meta_value )
			SELECT g.ID, '_sl_game_type', IF( ss.meta_value = 'friendly', 'friendly', 'official' )
			FROM {$wpdb->posts} g
			JOIN {$wpdb->postmeta} gs ON gs.post_id = g.ID AND gs.meta_key = '_sl_stage_id'
			LEFT JOIN {$wpdb->postmeta} ss ON ss.post_id = CAST( gs.meta_value AS UNSIGNED ) AND ss.meta_key = '_sl_stage_status'
			LEFT JOIN {$wpdb->postmeta} gt ON gt.post_id = g.ID AND gt.meta_key = '_sl_game_type'
			WHERE g.post_type = 'sl_game' AND gt.meta_id IS NULL"
		);

		// The rows follow the meta. Joined on integer IDs only: no sl_games / postmeta collation mix.
		$friendly_ids = "SELECT post_id FROM {$wpdb->postmeta} WHERE meta_key = '_sl_game_type' AND meta_value = 'friendly'";

		$wpdb->query( "UPDATE {$wpdb->prefix}sl_games SET status = 'friendly' WHERE status <> 'friendly' AND game_id IN ( {$friendly_ids} )" ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- no input.
		$wpdb->query( "UPDATE {$wpdb->prefix}sl_games SET status = 'official' WHERE status <> 'official' AND game_id NOT IN ( {$friendly_ids} )" ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- no input.
		// phpcs:enable WordPress.DB.DirectDatabaseQuery

		wp_cache_flush_runtime();
		$this->reset_cache();
		$this->plugin->cache->flush_cache_by_post_type( 'sl_game' );

		return (int) $filled;
	}

	/**
	 * Set the type of these games: the meta and the sl_games `status` ( a game without a row,
	 * a draft, gets the meta only ).
	 *
	 * @param int[]  $game_ids Game post IDs.
	 * @param string $type     'official' or 'friendly'.
	 *
	 * @since 0.15.0
	 */
	public function set_games_type( array $game_ids, string $type ) {
		global $wpdb;

		$game_ids = array_values( array_filter( array_map( 'absint', $game_ids ) ) );

		if ( empty( $game_ids ) || ! in_array( $type, [ 'official', 'friendly' ], true ) ) {
			return;
		}

		foreach ( $game_ids as $game_id ) {
			update_post_meta( $game_id, '_sl_game_type', $type );
		}

		foreach ( array_chunk( $game_ids, 500 ) as $chunk ) {
			$placeholders = implode( ',', array_fill( 0, count( $chunk ), '%d' ) );

			// phpcs:ignore WordPress.DB.DirectDatabaseQuery, WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- placeholders built from count.
			$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}sl_games SET status = %s WHERE game_id IN ( {$placeholders} )", array_merge( [ $type ], $chunk ) ) );
		}

		$this->reset_cache();
		$this->plugin->cache->flush_cache_by_post_type( 'sl_game' );
	}

	/**
	 * Keep sl_games publish-only on every status change - Quick Edit, bulk edit, REST, cron publish.
	 * save_metabox() runs after this ( save_post fires later ) and writes its own fresh data.
	 *
	 * @param string  $new_status New post status.
	 * @param string  $old_status Old post status.
	 * @param mixed   $post       Post object ( any value a third-party do_action() passes ).
	 *
	 * @since 0.15.0
	 */
	public function on_transition_post_status( $new_status, $old_status, $post ) {

		if ( ! $post instanceof WP_Post || 'sl_game' !== $post->post_type ) {
			return;
		}

		$is_public = self::is_public_status( (string) $new_status );

		if ( self::is_public_status( (string) $old_status ) === $is_public ) {
			return;
		}

		if ( ! $is_public ) {
			$this->remove_game_statistics( $post->ID );

			return;
		}

		if ( $this->sync_game_row( $post->ID ) ) {
			$this->plugin->standing->calculate_standing_prepare( $post->ID );
		}
	}

	/**
	 * Rebuild a game's sl_games row from its post meta ( the source of truth ).
	 * Fixed games in a public status only - for any other game nothing is written.
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return bool True when the row was written.
	 * @since 0.15.0
	 */
	public function sync_game_row( int $game_id ): bool {

		$post = get_post( $game_id );

		if ( ! $post instanceof WP_Post || 'sl_game' !== $post->post_type || ! self::is_public_status( $post->post_status ) ) {
			return false;
		}

		if ( 'yes' !== get_post_meta( $game_id, '_sl_fixed', true ) ) {
			return false;
		}

		return $this->save_game( $game_id, $this->get_game_input_from_meta( $game_id ) );
	}

	/**
	 * Delete sl_games rows of games that are gone, not published or not fixed.
	 *
	 * @return int[] One game ID per affected stage + group, for a standings recalculation.
	 * @since 0.15.0
	 */
	public function delete_non_public_rows(): array {

		global $wpdb;

		// Read before the delete. A game whose post is gone has no meta to find its standing with.
		$game_ids = $wpdb->get_col(
			"
			SELECT MIN( g.game_id )
			FROM {$wpdb->prefix}sl_games g
			INNER JOIN {$wpdb->posts} gp ON gp.ID = g.game_id
			LEFT JOIN {$wpdb->posts} p ON p.ID = g.game_id AND p.post_type = 'sl_game' AND p.post_status = 'publish'
			LEFT JOIN {$wpdb->postmeta} pm ON pm.post_id = p.ID AND pm.meta_key = '_sl_fixed' AND pm.meta_value = 'yes'
			WHERE pm.post_id IS NULL
			GROUP BY g.stage_id, g.group_id
			"
		);

		$deleted = $wpdb->query(
			"
			DELETE g FROM {$wpdb->prefix}sl_games g
			LEFT JOIN {$wpdb->posts} p ON p.ID = g.game_id AND p.post_type = 'sl_game' AND p.post_status = 'publish'
			LEFT JOIN {$wpdb->postmeta} pm ON pm.post_id = p.ID AND pm.meta_key = '_sl_fixed' AND pm.meta_value = 'yes'
			WHERE pm.post_id IS NULL
			"
		);

		$this->reset_cache();

		if ( $deleted ) {
			$this->plugin->cache->flush_cache_by_post_type( 'sl_game' );
		}

		return array_map( 'intval', $game_ids );
	}

	/**
	 * Read a game's save_game() input from its post meta.
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_game_input_from_meta( int $game_id ): array {

		$data = [
			'tournament_id'  => get_post_meta( $game_id, '_sl_tournament_id', true ),
			'stage_id'       => get_post_meta( $game_id, '_sl_stage_id', true ),
			'league_id'      => get_post_meta( $game_id, '_sl_league_id', true ),
			'season_id'      => get_post_meta( $game_id, '_sl_season_id', true ),
			'group_id'       => get_post_meta( $game_id, '_sl_group_id', true ),
			'round_id'       => get_post_meta( $game_id, '_sl_round_id', true ),
			'team_home'      => get_post_meta( $game_id, '_sl_team_home', true ),
			'team_away'      => get_post_meta( $game_id, '_sl_team_away', true ),
			'datetime'       => get_post_meta( $game_id, '_sl_datetime', true ),
			'datetime_gmt'   => get_post_meta( $game_id, '_sl_datetime_gmt', true ),
			'special_status' => get_post_meta( $game_id, '_sl_special_status', true ),
			'venue_id'       => get_post_meta( $game_id, '_sl_venue_id', true ),
			'gameday'        => get_post_meta( $game_id, '_sl_gameday', true ),
			'priority'       => get_post_meta( $game_id, '_sl_game_priority', true ),
			'status'         => get_post_meta( $game_id, '_sl_status', true ),
		];

		$data['stage_status'] = $this->get_game_type( $game_id );

		foreach ( [ 'home', 'away' ] as $side ) {
			$scores = json_decode( get_post_meta( $game_id, '_sl_scores_' . $side, true ) );
			$scores = is_object( $scores ) ? $scores : (object) [];

			$data[ $side . '_scores' ]  = isset( $scores->final ) ? sanitize_text_field( $scores->final ) : '';
			$data[ $side . '_outcome' ] = empty( $scores->outcome ) ? '' : sanitize_key( $scores->outcome );
			$data[ $side . '_pts' ]     = empty( $scores->pts ) ? 0 : intval( $scores->pts );
			$data[ $side . '_bpts' ]    = empty( $scores->bpts ) ? 0 : intval( $scores->bpts );
		}

		return $data;
	}

	/**
	 * Writes a game's sl_games row - the pre-0.15.0 name, kept for custom code that still calls it.
	 * Premium 0.14.x calls it too, but Sports_Leagues::stop_outdated_premium() keeps that one from starting.
	 *
	 * @param array $data Game data: 'game_id' plus the save_game() keys.
	 *
	 * @return bool True when the row was written.
	 * @since      0.1.0
	 * @deprecated 0.15.0 Use save_game().
	 */
	public function save_game_statistics( $data ): bool {

		_deprecated_function( __METHOD__, '0.15.0', 'Sports_Leagues_Game::save_game()' );

		$data    = (array) $data;
		$game_id = absint( $data['game_id'] ?? 0 );

		return $game_id ? $this->save_game( $game_id, $data ) : false;
	}

	/**
	 * The single sl_games writer.
	 *
	 * Writes only the columns the caller passes ( a partial upsert ): the rest - premium
	 * `extra_info` included - keep their stored values; a new row gets the defaults.
	 * A game outside a public status never gets a row: an existing one is removed.
	 *
	 * Input keys ( the save_metabox() shape ): tournament_id, stage_id, league_id, season_id,
	 * group_id, round_id, team_home, team_away, datetime, datetime_gmt, special_status, venue_id,
	 * gameday, stage_status, status ( 'finished' or not ), priority, home_scores, away_scores,
	 * home_outcome, away_outcome, home_pts, away_pts, home_bpts, away_bpts.
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $data    Game data, see above.
	 *
	 * @return bool True when the row was written.
	 * @since 0.15.0
	 */
	public function save_game( int $game_id, array $data ): bool {

		$post = get_post( $game_id );

		if ( ! $post instanceof WP_Post || 'sl_game' !== $post->post_type ) {
			return false;
		}

		if ( ! self::is_public_status( $post->post_status ) ) {
			$this->remove_game_statistics( $game_id );

			return false;
		}

		$game_data = $this->map_game_columns( $data );

		$game_data['game_id'] = $game_id;

		/**
		 * Filter the sl_games columns before save. Holds only the columns being written.
		 *
		 * @param array $game_data Column => value ( partial, keyed by sl_games column ).
		 * @param array $data      Input data.
		 *
		 * @since 0.1.0
		 * @since 0.15.0 Partial - only the columns being written.
		 */
		$game_data = apply_filters( 'sports-leagues/game/data_save_db', $game_data, $data );

		$update_columns = array_values( array_diff( array_keys( $game_data ), [ 'game_id' ] ) );

		if ( empty( $update_columns ) ) {
			return false;
		}

		// A new row gets every NOT NULL column; an existing row keeps the ones not passed
		$insert_defaults = [
			'tournament_id' => 0,
			'stage_id'      => 0,
			'league_id'     => 0,
			'season_id'     => 0,
			'group_id'      => 1,
			'round_id'      => 1,
			'home_team'     => 0,
			'away_team'     => 0,
			'extra_info'    => '',
		];

		$written = $this->upsert( $game_id, array_merge( $insert_defaults, $game_data ), $update_columns );

		if ( $written ) {
			$this->fire_row_changed( $game_id, absint( $game_data['tournament_id'] ?? get_post_meta( $game_id, '_sl_tournament_id', true ) ) );
		}

		return $written;
	}

	/**
	 * An sl_games row was written or removed. Fired by the two row writers ( save_game(), remove_game_statistics() ),
	 * so it covers every path: the game editor, batch writers with `recalc` / `cache` off, API imports, live
	 * scoring, a trash, delete or unpublish.
	 *
	 * @param int $game_id       Game post ID.
	 * @param int $tournament_id Root tournament ID of the row ( 0 = unknown ).
	 *
	 * @return void
	 * @since 0.15.0
	 */
	private function fire_row_changed( int $game_id, int $tournament_id ) {

		/**
		 * A game's sl_games row was written or removed ( Premium's bracket wiring syncs the tournament once at shutdown ).
		 *
		 * @param int $game_id       Game post ID.
		 * @param int $tournament_id Root tournament ID ( 0 = unknown ).
		 *
		 * @since 0.15.0
		 */
		do_action( 'sports-leagues/game/row_changed', $game_id, $tournament_id );
	}

	/**
	 * Map save_game() input keys to sl_games columns. Only the keys passed are mapped.
	 *
	 * @param array $data Game data, see save_game().
	 *
	 * @return array Column => value.
	 * @since 0.15.0
	 */
	private function map_game_columns( array $data ): array {

		$int_columns = [
			'tournament_id' => 'tournament_id',
			'stage_id'      => 'stage_id',
			'league_id'     => 'league_id',
			'season_id'     => 'season_id',
			'group_id'      => 'group_id',
			'round_id'      => 'round_id',
			'team_home'     => 'home_team',
			'team_away'     => 'away_team',
			'venue_id'      => 'venue_id',
			'gameday'       => 'game_day',
			'priority'      => 'priority',
		];

		// Signed: Sport Setup allows negative points per outcome (SL-BUG-071)
		$points_columns = [
			'home_pts'  => 'home_points',
			'away_pts'  => 'away_points',
			'home_bpts' => 'home_bonus_points',
			'away_bpts' => 'away_bonus_points',
		];

		$text_columns = [
			'special_status' => 'special_status',
			'stage_status'   => 'status',
			'home_scores'    => 'home_scores',
			'away_scores'    => 'away_scores',
			'home_outcome'   => 'home_outcome',
			'away_outcome'   => 'away_outcome',
		];

		$game_data = [];

		foreach ( $int_columns as $key => $column ) {
			if ( array_key_exists( $key, $data ) ) {
				$game_data[ $column ] = absint( $data[ $key ] );
			}
		}

		// Clamped to the signed smallint range, so strict mode can't refuse the row
		foreach ( $points_columns as $key => $column ) {
			if ( array_key_exists( $key, $data ) ) {
				$game_data[ $column ] = max( -32768, min( 32767, intval( $data[ $key ] ) ) );
			}
		}

		foreach ( $text_columns as $key => $column ) {
			if ( array_key_exists( $key, $data ) ) {
				$game_data[ $column ] = sanitize_text_field( (string) $data[ $key ] );
			}
		}

		if ( array_key_exists( 'status', $data ) ) {
			$game_data['finished'] = 'finished' === $data['status'] ? 1 : 0;
		}

		// A finished game has no special status
		if ( 1 === ( $game_data['finished'] ?? 0 ) ) {
			$game_data['special_status'] = '';
		}

		$zero_date = '0000-00-00 00:00:00';

		if ( array_key_exists( 'datetime', $data ) ) {
			$kickoff              = sanitize_text_field( (string) $data['datetime'] );
			$game_data['kickoff'] = $kickoff && $this->plugin->helper->validate_date( $kickoff ) ? $kickoff : $zero_date;
		}

		if ( array_key_exists( 'datetime_gmt', $data ) ) {
			$kickoff_gmt              = sanitize_text_field( (string) $data['datetime_gmt'] );
			$game_data['kickoff_gmt'] = $kickoff_gmt && $this->plugin->helper->validate_date( $kickoff_gmt ) ? $kickoff_gmt : $zero_date;
		}

		// Derive the GMT kickoff when the caller leaves it out ( SL-BUG-026 )
		$passed_gmt = $game_data['kickoff_gmt'] ?? $zero_date;

		if ( isset( $game_data['kickoff'] ) && $zero_date !== $game_data['kickoff'] && $zero_date === $passed_gmt ) {
			$game_data['kickoff_gmt'] = get_gmt_from_date( $game_data['kickoff'] );
		}

		return $game_data;
	}

	/**
	 * Get game data.
	 *
	 * @param $game_id
	 *
	 * @return object|null The sl_games row, null when the game has none.
	 * @since 0.1.0
	 * @since 0.15.0 Reads through the row cache - a write in the same request is seen.
	 */
	public function get_game_data( $game_id ) {

		$row = $this->get_row( (int) $game_id );

		return $row ? (object) $row : null;
	}

	/**
	 * Get game data for rendering a single game.
	 *
	 * A game outside the public status has no sl_games row, but it can still be previewed:
	 * a fixed game gets an unsaved row built from its post meta. Only for rendering that one
	 * game - writers and importers use get_game_data().
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return object|null Row-shaped object, null for an unknown or unfixed game.
	 * @since 0.15.0
	 */
	public function get_game_render_data( int $game_id ) {

		$row = $this->get_game_data( $game_id );

		if ( $row ) {
			return $row;
		}

		$post = get_post( $game_id );

		if ( ! $post instanceof WP_Post || 'sl_game' !== $post->post_type || 'yes' !== get_post_meta( $game_id, '_sl_fixed', true ) ) {
			return null;
		}

		return (object) array_merge(
			array_fill_keys( $this->get_columns(), '' ),
			$this->map_game_columns( $this->get_game_input_from_meta( $game_id ) ),
			[ 'game_id' => $game_id ]
		);
	}

	/**
	 * Get game data.
	 *
	 * @param object $game_data
	 * @param array  $args
	 *
	 * @return object
	 * @since 0.1.0
	 */
	public function prepare_tmpl_game_data( $game_data, $args = [] ) {

		$args = wp_parse_args(
			$args,
			[
				'show_team_logo'     => 1,
				'show_game_datetime' => 1,
				'show_team_name'     => 1,
				'team_links'         => 0,
				'tournament_logo'    => 1,
			]
		);

		$team_home = sports_leagues()->team->get_team_by_id( $game_data->home_team );
		$team_away = sports_leagues()->team->get_team_by_id( $game_data->away_team );

		if ( empty( $team_home ) || empty( $team_away ) ) {
			return $game_data;
		}

		/*
		|--------------------------------------------------------------------
		| Date and time formats
		|--------------------------------------------------------------------
		*/
		$custom_date_format = sports_leagues()->get_option_value( 'custom_game_date_format' ) ?: 'j M Y';
		$custom_time_format = sports_leagues()->get_option_value( 'custom_game_time_format' ) ?: get_option( 'time_format' );

		$game_data->game_date = date_i18n( $custom_date_format, get_date_from_gmt( $game_data->kickoff, 'U' ) );
		$game_data->game_time = date_i18n( $custom_time_format, get_date_from_gmt( $game_data->kickoff, 'U' ) );
		$game_data->kickoff_c = date_i18n( 'c', strtotime( $game_data->kickoff ) );

		/*
		|--------------------------------------------------------------------
		| Attach args
		|--------------------------------------------------------------------
		*/
		$game_data->show_team_name     = Sports_Leagues::string_to_bool( $args['show_team_name'] );
		$game_data->show_team_logo     = Sports_Leagues::string_to_bool( $args['show_team_logo'] );
		$game_data->show_game_datetime = Sports_Leagues::string_to_bool( $args['show_game_datetime'] );
		$game_data->team_links         = Sports_Leagues::string_to_bool( $args['team_links'] );
		$game_data->tournament_logo    = Sports_Leagues::string_to_bool( $args['tournament_logo'] );
		$game_data->outcome_id         = isset( $args['outcome_id'] ) ? $args['outcome_id'] : '';

		/*
		|--------------------------------------------------------------------
		| Logos
		|--------------------------------------------------------------------
		*/
		$game_data->home_logo = $game_data->show_team_logo ? $team_home->logo : '';
		$game_data->away_logo = $game_data->show_team_logo ? $team_away->logo : '';

		/*
		|--------------------------------------------------------------------
		| Titles
		|--------------------------------------------------------------------
		*/
		$game_data->home_title = $team_home->title;
		$game_data->away_title = $team_away->title;
		$game_data->home_abbr  = $team_home->abbr ?: $team_home->title;
		$game_data->away_abbr  = $team_away->abbr ?: $team_away->title;
		$game_data->home_code  = $team_home->code ?: $team_home->abbr;
		$game_data->away_code  = $team_away->code ?: $team_away->abbr;

		/*
		|--------------------------------------------------------------------
		| Links
		|--------------------------------------------------------------------
		*/
		$game_data->home_link = $team_home->link;
		$game_data->away_link = $team_away->link;

		return $game_data;
	}

	/**
	 * Prepare Players array for edit game form.
	 *
	 * @param array $players
	 *
	 * @return array
	 * @since 0.5.3
	 */
	protected function prepare_players_for_game_edit( $players ) {

		/*
		|--------------------------------------------------------------------
		| Sorting Players
		|--------------------------------------------------------------------
		*/
		$sorting = Sports_Leagues_Options::get_value( 'players_dropdown_sorting', 'number' );

		if ( in_array( $sorting, [ 'number', 'name' ], true ) ) {
			$players = wp_list_sort( $players, $sorting );
		}

		return $players;
	}

	/**
	 * Get scores for game periods.
	 *
	 * @param int    $game_id
	 * @param object $game_data
	 * @param string $output_type
	 *
	 * @return string
	 * @since 0.5.6
	 */
	public function get_scores_for_periods( $game_id, $game_data, $output_type = 'line' ) {
		$output = '';

		$scores_home = json_decode( get_post_meta( $game_id, '_sl_scores_home', true ) );
		$scores_away = json_decode( get_post_meta( $game_id, '_sl_scores_away', true ) );

		$num_of_periods   = (int) Sports_Leagues_Config::get_value( 'num_of_periods', '3' );
		$num_of_overtimes = $this->get_number_of_game_overtimes( $game_id, $scores_home, $scores_away );

		if ( empty( $scores_home ) || empty( $scores_away ) ) {
			return $output;
		}

		/*
		|--------------------------------------------------------------------
		| Table Output
		|--------------------------------------------------------------------
		*/
		if ( 'table' === $output_type ) {
			$table_data = [
				'home' => [],
				'away' => [],
			];

			for ( $p = 1; $p <= $num_of_periods; $p ++ ) {

				$prop = 'p' . $p;

				if ( isset( $scores_home->{$prop} ) && isset( $scores_away->{$prop} ) && ( '' !== $scores_away->{$prop} || '' !== $scores_home->{$prop} ) ) {
					$table_data['home'][] = $scores_home->{$prop};
					$table_data['away'][] = $scores_away->{$prop};
				}
			}

			ob_start();
			?>
			<table class="table table-bordered table-sm w-auto mx-auto anwp-border-0">
				<tr>
					<td class="pr-3"><?php echo esc_html( isset( $game_data->home_abbr ) ? $game_data->home_abbr : '' ); ?></td>
					<?php foreach ( $table_data['home'] as $home_scores ) : ?>
						<td><?php echo esc_html( $home_scores ); ?></td>
					<?php endforeach; ?>
					<td class="anwp-bg-gray-300"><?php echo esc_html( isset( $scores_home->final ) ? $scores_home->final : '' ); ?></td>
				</tr>
				<tr>
					<td class="pr-3"><?php echo esc_html( isset( $game_data->away_abbr ) ? $game_data->away_abbr : '' ); ?></td>
					<?php foreach ( $table_data['away'] as $away_scores ) : ?>
						<td><?php echo esc_html( $away_scores ); ?></td>
					<?php endforeach; ?>
					<td class="anwp-bg-gray-300"><?php echo esc_html( isset( $scores_away->final ) ? $scores_away->final : '' ); ?></td>
				</tr>
			</table>
			<?php
			return ob_get_clean();
		}

		/*
		|--------------------------------------------------------------------
		| Line Output
		|--------------------------------------------------------------------
		*/
		for ( $p = 1; $p <= $num_of_periods; $p ++ ) {

			$prop = 'p' . $p;
			if ( isset( $scores_home->{$prop} ) && '' !== $scores_home->{$prop} && isset( $scores_away->{$prop} ) && '' !== $scores_away->{$prop} ) {
				$output .= ' ' . esc_html( $scores_home->{$prop} ) . '-' . esc_html( $scores_away->{$prop} ) . ';';
			}
		}

		for ( $o = 1; $o <= $num_of_overtimes; $o ++ ) {

			$prop = 'ov' . $o;
			if ( isset( $scores_home->{$prop} ) && '' !== $scores_home->{$prop} && isset( $scores_away->{$prop} ) && '' !== $scores_away->{$prop} ) {
				$output .= ' ' . esc_html( $scores_home->{$prop} ) . '-' . esc_html( $scores_away->{$prop} ) . ';';
			}
		}

		return rtrim( $output, '; ' );

	}

	/**
	 * Generate Match title
	 *
	 * @param array  $data
	 * @param string $home_team
	 * @param string $away_team
	 *
	 * @return string
	 * @since 0.6.4
	 */
	public function get_game_title_generated( $data, $home_team, $away_team ) {

		$data = wp_parse_args(
			$data,
			[
				'status'        => '',
				'home_scores'   => '',
				'away_scores'   => '',
				'tournament_id' => '',
				'datetime'      => '',
			]
		);

		// %team_home% - %team_away% - %scores_home% - %scores_away% - %tournament% - %kickoff%
		$game_title = trim( Sports_Leagues_Options::get_value( 'game_title_generator' ) );

		if ( false !== mb_strpos( $game_title, '%team_a%' ) ) {
			$game_title = str_ireplace( '%team_a%', $home_team, $game_title );
		}

		if ( false !== mb_strpos( $game_title, '%team_b%' ) ) {
			$game_title = str_ireplace( '%team_b%', $away_team, $game_title );
		}

		if ( false !== mb_strpos( $game_title, '%scores_a%' ) || false !== mb_strpos( $game_title, '%scores_b%' ) ) {
			$scores_home = '?';
			$scores_away = '?';

			if ( 'finished' === $data['status'] ) {
				$scores_home = $data['home_scores'];
				$scores_away = $data['away_scores'];
			}

			$game_title = str_ireplace( '%scores_a%', $scores_home, $game_title );
			$game_title = str_ireplace( '%scores_b%', $scores_away, $game_title );
		}

		if ( false !== mb_strpos( $game_title, '%tournament%' ) ) {
			$tournament_title = get_the_title( $data['tournament_id'] );
			$game_title       = str_ireplace( '%tournament%', $tournament_title, $game_title );
		}

		if ( false !== mb_strpos( $game_title, '%kickoff%' ) ) {
			$custom_date_format = sports_leagues()->get_option_value( 'custom_game_date_format' );
			$game_title         = str_ireplace( '%kickoff%', date_i18n( $custom_date_format ?: 'Y-m-d', get_date_from_gmt( $data['datetime'], 'U' ) ), $game_title );
		}

		return sanitize_text_field( $game_title );
	}

	/**
	 * Get all Games with video
	 *
	 * @return array
	 * @since 0.8.0
	 */
	public function get_games_with_video() {

		static $ids = null;

		if ( null === $ids ) {
			global $wpdb;

			$ids = $wpdb->get_col(
				"
				SELECT post_id
				FROM $wpdb->postmeta
				WHERE meta_key = '_sl_video_source' AND meta_value != ''
				"
			);

			$ids = array_unique( array_map( 'absint', $ids ) );
		}

		return $ids;
	}

	/**
	 * Get number of game overtimes.
	 *
	 * @param $game_id
	 * @param $home_scores
	 * @param $away_scores
	 *
	 * @return int
	 * @since 0.8.0
	 */
	public function get_number_of_game_overtimes( $game_id, $home_scores, $away_scores ) {
		$game_status = get_post_meta( $game_id, '_sl_status', true );

		if ( 'finished' !== $game_status ) {
			return 0;
		}

		$ov_numbers = [ 0 ];

		foreach ( [ $home_scores, $away_scores ] as $score_group ) {
			if ( ! empty( $score_group ) && is_object( $score_group ) ) {
				foreach ( $score_group as $key => $value ) {
					if ( 0 === strpos( $key, 'ov' ) && '' !== $value ) {
						$number = ltrim( $key, 'ov' );

						if ( absint( $number ) ) {
							$ov_numbers[] = absint( $number );
						}
					}
				}
			}
		}

		return max( $ov_numbers );
	}

	/**
	 * Save Missing Players
	 *
	 * @param array $data
	 * @param int   $game_id
	 *
	 * @return bool
	 * @since 0.9.1
	 */
	public function save_missing_players( $data, $game_id ) {

		global $wpdb;

		if ( ! absint( $game_id ) ) {
			return false;
		}

		$this->remove_game_missing_players( $game_id );

		/*
		|--------------------------------------------------------------------
		| Prepare data for save
		|--------------------------------------------------------------------
		*/
		$table = $wpdb->prefix . 'sl_missing_players';

		foreach ( $data as $missing_player ) {

			if ( ! absint( $missing_player->player ) ) {
				continue;
			}

			// Prepare data to insert
			$data = [
				'reason'    => $missing_player->reason,
				'game_id'   => $game_id,
				'team_id'   => absint( $missing_player->team ),
				'player_id' => absint( $missing_player->player ),
				'comment'   => sanitize_textarea_field( $missing_player->comment ),
			];

			// Insert data to DB
			$wpdb->insert( $table, $data );
		}

		return true;
	}

	/**
	 * Remove game missing players.
	 *
	 * @param $game_id
	 *
	 * @return bool
	 * @since 0.9.1
	 */
	public function remove_game_missing_players( $game_id ) {
		global $wpdb;

		if ( ! absint( $game_id ) ) {
			return false;
		}

		$table = $wpdb->prefix . 'sl_missing_players';

		return $wpdb->delete( $table, [ 'game_id' => absint( $game_id ) ] );
	}

	/**
	 * Get Missed games by player ID and season ID.
	 *
	 * @param $player_id
	 * @param $season_id
	 *
	 * @return array
	 * @since 0.9.1
	 */
	public function get_player_missed_games_by_season( $player_id, $season_id ) {
		global $wpdb;

		if ( ! absint( $player_id ) || ! absint( $season_id ) ) {
			return [];
		}

		// Get games with custom outcome
		$query = "
		SELECT p.game_id, p.player_id, p.team_id, p.reason, p.comment, m.kickoff, m.tournament_id, m.stage_id, m.home_team, m.away_team, m.home_scores, m.away_scores
		FROM {$wpdb->prefix}sl_missing_players p
		LEFT JOIN {$wpdb->prefix}sl_games m ON p.game_id = m.game_id
		";

		$query .= $wpdb->prepare( ' WHERE m.season_id = %d AND p.player_id = %d', $season_id, $player_id );
		$query .= ' ORDER BY m.kickoff DESC';

		$matches = $wpdb->get_results( $query ); // phpcs:ignore WordPress.DB.PreparedSQL

		if ( empty( $matches ) ) {
			return [];
		}

		return $matches;
	}

	/**
	 * Get game outcome label
	 *
	 * @param object $data
	 * @param string $class
	 *
	 * @return string
	 * @since 0.9.2
	 */
	public function get_game_outcome_label( $data, $class = '' ) {

		// Merge with default params
		$data = (object) wp_parse_args(
			$data,
			[
				'outcome_id'   => '',
				'home_team'    => '',
				'away_team'    => '',
				'home_outcome' => '',
				'away_outcome' => '',
			]
		);

		$outcome_id = absint( $data->outcome_id );
		$home_id    = absint( $data->home_team );
		$away_id    = absint( $data->away_team );

		if ( ! absint( $data->finished ) || ( $outcome_id !== $home_id && $outcome_id !== $away_id ) ) {
			return '<span class="anwp-sl-outcome-label anwp-w-30 anwp-h-30 ' . esc_attr( $class ) . '"></span>';
		}

		$series_map = [
			'w' => Sports_Leagues_Config::get_value( 'team_series_w', 'w' ),
			'd' => Sports_Leagues_Config::get_value( 'team_series_d', 'd' ),
			'l' => Sports_Leagues_Config::get_value( 'team_series_l', 'l' ),
		];

		$outcome = $outcome_id === $home_id ? $data->home_outcome : $data->away_outcome;

		switch ( $outcome ) {
			case 'draw':
				$outcome_label = $series_map['d'];
				$outcome_class = 'anwp-bg-warning';
				break;

			case 'pen_loss':
			case 'ov_loss':
			case 'ft_loss':
				$outcome_label = $series_map['l'];
				$outcome_class = 'anwp-bg-danger';
				break;

			default:
				$outcome_label = $series_map['w'];
				$outcome_class = 'anwp-bg-success';
		}

		ob_start();
		?>
		<span class="anwp-sl-outcome-label anwp-w-30 anwp-h-30 text-uppercase anwp-opacity-90 text-monospace text-white <?php echo esc_attr( $outcome_class . ' ' . $class ); ?>">
			<?php echo esc_html( $outcome_label ); ?>
		</span>
		<?php
		return ob_get_clean();
	}

	/**
	 * Get games links
	 *
	 * @param array $ids
	 *
	 * @return array
	 * @since 0.9.3
	 */
	public function get_permalinks_by_ids( $ids ) {

		$ids = wp_parse_id_list( $ids );

		$args = [
			'include'                => $ids,
			'post_type'              => 'sl_game',
			'update_post_meta_cache' => false,
		];

		$output = [];

		/** @var WP_Post $game_post */
		foreach ( get_posts( $args ) as $game_post ) {
			$output[ $game_post->ID ] = get_permalink( $game_post );
		}

		return $output;
	}

	/**
	 * Render period scores
	 *
	 * @param object $game_id
	 *
	 * @return string
	 * @since 0.9.5
	 */
	public function render_period_scores( $game_data ) {

		$output_type = Sports_Leagues_Customizer::get_value( 'game', 'game_period_scores', 'table' );

		if ( 'hide' === $output_type ) {
			return '';
		}

		$scores_for_period = sports_leagues()->game->get_scores_for_periods( $game_data->game_id, $game_data, $output_type );

		if ( empty( $scores_for_period ) ) {
			return '';
		}

		return '<div class="game-header__period_scores anwp-text-center mt-2">' . $scores_for_period . '</div>';
	}

	/**
	 * Game Card tooltip Output
	 *
	 * @since 0.9.5
	 */
	public function get_game_card( WP_REST_Request $request ) {

		$params  = $request->get_params();
		$game_id = intval( $params['game_id'] ?? 0 );

		if ( ! $game_id ) {
			return new WP_Error( 'rest_invalid', 'Game is not set', [ 'status' => 400 ] );
		}

		// sl_games rows outlive Quick Edit unpublish, and password-protected games keep theirs ( SL-BUG-018 ).
		if ( ! Sports_Leagues_Helper::is_public_entity( $game_id, 'sl_game' ) ) {
			return new WP_Error( 'rest_not_found', 'Game not found', [ 'status' => 404 ] );
		}

		$game = sports_leagues()->game->get_game_data( $game_id );

		if ( empty( $game ) ) {
			return new WP_Error( 'rest_invalid', 'Game Data is Empty', [ 'status' => 400 ] );
		}

		$game->permalink = get_permalink( $game_id );

		ob_start();

		$tmpl_data = sports_leagues()->game->prepare_tmpl_game_data( $game, [] );
		sports_leagues()->load_partial( $tmpl_data, 'game/game', 'card-a' );

		$html_output = ob_get_clean();

		return rest_ensure_response( [ 'html' => $html_output ] );
	}

	/**
	 * Get aggregate texts for the selected game.
	 *
	 * @return string
	 * @since 0.10.0
	 */
	public function get_game_aggtext( $game_id ) {

		static $all_agg_texts = null;

		if ( null === $all_agg_texts ) {

			global $wpdb;

			$all_agg_texts = $wpdb->get_results(
				"
					SELECT post_id, meta_value
					FROM $wpdb->postmeta
					WHERE meta_key = '_sl_aggtext' AND meta_value != ''
				",
				OBJECT_K
			);
		}

		return isset( $all_agg_texts[ $game_id ]->meta_value ) ? $all_agg_texts[ $game_id ]->meta_value : '';
	}

	/**
	 * Get prepared list of temporary players
	 *
	 * @param $game_id
	 *
	 * @return array
	 */
	public function get_temp_players( $game_id ) {

		$temp_players = get_post_meta( $game_id, '_sl_temp_players', true ) ? json_decode( get_post_meta( $game_id, '_sl_temp_players', true ) ) : [];

		if ( empty( $temp_players ) ) {
			return [];
		}

		$output = [];

		foreach ( $temp_players as $temp_player ) {
			$output[ $temp_player->id ] = $temp_player;
		}

		return $output;
	}

	/**
	 * Get prepared list of temporary staff
	 *
	 * @param $game_id
	 *
	 * @return array
	 */
	public function get_temp_staff( $game_id ) {

		$temp_staffs = get_post_meta( $game_id, '_sl_temp_staffs', true ) ? json_decode( get_post_meta( $game_id, '_sl_temp_staffs', true ) ) : [];

		if ( empty( $temp_staffs ) ) {
			return [];
		}

		$output = [];

		foreach ( $temp_staffs as $temp_staff ) {
			$output[ $temp_staff->id ] = $temp_staff;
		}

		return $output;
	}

	/**
	 * Get prepared list of temporary officials
	 *
	 * @param $game_id
	 *
	 * @return array
	 */
	public function get_temp_officials( $game_id ) {

		$temp_officials = get_post_meta( $game_id, '_sl_temp_officials', true ) ? json_decode( get_post_meta( $game_id, '_sl_temp_officials', true ) ) : [];

		if ( empty( $temp_officials ) ) {
			return [];
		}

		$output = [];

		foreach ( $temp_officials as $temp_official ) {
			$output[ $temp_official->id ] = $temp_official;
		}

		return $output;
	}

	/**
	 * Get "load more" data
	 *
	 * @param $data
	 *
	 * @return string
	 * @since 0.12.0
	 */
	public function get_serialized_load_more_data( $data ) {

		$default_data = [
			'tournament_id'      => '',
			'stage_id'           => '',
			'season_id'          => '',
			'league_id'          => '',
			'group_id'           => '',
			'round_id'           => '',
			'venue_id'           => '',
			'date_from'          => '',
			'date_to'            => '',
			'finished'           => '',
			'filter_by_team'     => '',
			'h2h'                => '',
			'filter_by_game_day' => '',
			'days_offset'        => '',
			'days_offset_to'     => '',
			'priority'           => '',
			'sort_by_date'       => '',
			'sort_by_game_day'   => '',
			'limit'              => '',
			'kickoff_before'     => '',
			'exclude_ids'        => '',
			'include_ids'        => '',
			'team_a'             => '',
			'team_b'             => '',
			'offset'             => '',
			'header_style'       => 'header',
			'header_class'       => '',
			'group_by'           => '',
			// Display args: the next batch renders like the first ( SL-BUG-052 ).
			'game_layout'        => 'slim',
			'show_team_logo'     => 1,
			'show_team_name'     => 1,
			'show_game_datetime' => 1,
			'tournament_logo'    => 1,
			'outcome_id'         => '',
		];

		$options = wp_parse_args( $data, $default_data );
		$output  = array_intersect_key( $options, $default_data );

		// Replace null with empty string
		$output = array_map(
			function ( $e ) {
				return is_null( $e ) ? '' : $e;
			},
			$output
		);

		return wp_json_encode( $output );
	}

	/**
	 * Handle ajax request and provide posts to load.
	 *
	 * @since 0.12.0
	 */
	public function load_more_games( WP_REST_Request $request ) {

		$args        = $request->get_params();
		$post_loaded = isset( $args['loaded'] ) ? absint( $args['loaded'] ) : 0;
		$post_qty    = isset( $args['qty'] ) ? absint( $args['qty'] ) : 0;

		/**
		 * Most games one public "load more" request returns ( SL-BUG-017 ).
		 *
		 * @param int $max_qty Default 50.
		 *
		 * @since 0.14.3
		 */
		$post_qty = min( $post_qty, absint( apply_filters( 'sports-leagues/game/load_more_max_qty', 50 ) ) );

		// Parse with default values
		$args = wp_parse_args(
			wp_unslash( $args ),
			[
				'tournament_id'      => '',
				'stage_id'           => '',
				'season_id'          => '',
				'league_id'          => '',
				'group_id'           => '',
				'round_id'           => '',
				'venue_id'           => '',
				'date_from'          => '',
				'date_to'            => '',
				'finished'           => '',
				'filter_by_team'     => '',
				'h2h'                => '',
				'filter_by_game_day' => '',
				'days_offset'        => '',
				'days_offset_to'     => '',
				'priority'           => '',
				'sort_by_date'       => '',
				'sort_by_game_day'   => '',
				'limit'              => '',
				'kickoff_before'     => '',
				'exclude_ids'        => '',
				'include_ids'        => '',
				'team_a'             => '',
				'team_b'             => '',
				'header_style'       => 'header',
				'header_class'       => '',
				'group_by'           => '',
				'game_layout'        => 'slim',
				'show_team_logo'     => 1,
				'show_team_name'     => 1,
				'show_game_datetime' => 1,
				'tournament_logo'    => 1,
				'outcome_id'         => '',
			]
		);

		$data = [];

		foreach ( $args as $arg_key => $arg_value ) {
			$data[ $arg_key ] = sanitize_text_field( $arg_value );
		}

		$data['limit']  = $post_qty + 1;
		$data['offset'] = $post_loaded;

		// A list item, never a free partial name ( the value comes from the request ).
		$game_layout = in_array( $data['game_layout'], [ 'slim', 'classic', 'modern' ], true ) ? $data['game_layout'] : 'slim';

		// The loop above copies every request key: a visitor must not switch the password filter off (SL-BUG-093)
		$data['include_protected'] = false;

		// Get games
		$games = sports_leagues()->game->get_games_extended( $data );

		// Check next time "load more"
		$next_load = count( $games ) > $post_qty;

		if ( $next_load ) {
			array_pop( $games );
		}

		$group_current = isset( $args['group'] ) ? sanitize_text_field( $args['group'] ) : '';
		$prev_day      = '';

		// Start output
		ob_start();

		foreach ( $games as $ii => $game ) {

			if ( '' !== $data['group_by'] ) {
				$group_text = '';

				/*
				|--------------------------------------------------------------------
				| Group Options
				|--------------------------------------------------------------------
				*/
				if ( 'round_stage' === $data['group_by'] && ( $game->round_id . '_' . $game->stage_id ) !== $group_current ) {
					/*
					|--------------------------------------------------------------------
					| Round >> Stage
					|--------------------------------------------------------------------
					*/
					$group_current = $game->round_id . '_' . $game->stage_id;
					$group_text    = self::get_round_stage_label( $game );
				} elseif ( 'stage' === $data['group_by'] && $group_current !== $game->stage_id && intval( $game->stage_id ) ) {
					/*
					|--------------------------------------------------------------------
					| Group >> Stage
					|--------------------------------------------------------------------
					*/
					$stage_post = get_post( $game->stage_id );

					if ( $stage_post ) {
						$group_text    = $stage_post->post_title;
						$group_current = $game->stage_id;
					}
				} elseif ( in_array( $data['group_by'], [ 'game_day', 'gameday' ], true ) && $group_current !== $game->game_day && intval( $game->game_day ) ) {
					/*
					|--------------------------------------------------------------------
					| Group >> Game Day
					|--------------------------------------------------------------------
					*/
					$group_text    = esc_html( Sports_Leagues_Text::get_value( 'shortcode__games__game_day', __( 'Game Day', 'sports-leagues' ) ) ) . ': ' . esc_html( $game->game_day );
					$group_current = $game->game_day;
				} elseif ( 'day' === $data['group_by'] ) {
					/*
					|--------------------------------------------------------------------
					| Group >> Day
					|--------------------------------------------------------------------
					*/
					$day_to_compare = date( 'Y-m-d', strtotime( $game->kickoff ) );

					if ( $day_to_compare !== $group_current ) {
						$group_text    = date( 'j M Y', strtotime( $game->kickoff ) );
						$group_current = $day_to_compare;
					}
				} elseif ( 'month' === $data['group_by'] ) {
					/*
					|--------------------------------------------------------------------
					| Group >> Month
					|--------------------------------------------------------------------
					*/
					$month_to_compare = date( 'Y-m', strtotime( $game->kickoff ) );

					if ( $month_to_compare !== $group_current ) {
						$group_text    = date( 'M Y', strtotime( $game->kickoff ) );
						$group_current = $month_to_compare;
					}
				}

				// The list's day labels, as shortcode-games.php.
				if ( $group_text ) {
					echo '<div class="anwp-sl-lb__day ' . ( 'round_stage' === $data['group_by'] ? 'anwp-sl-lb__list-group ' : '' ) . esc_attr( $data['header_class'] ) . '">' . esc_html( $group_text ) . '</div>';
				}
			}

			$game_data = sports_leagues()->game->prepare_tmpl_game_data( $game, $data );

			// Same-day runs as shortcode-games.php ( the batch's first row prints its date ).
			$game_day            = self::get_kickoff_day( $game );
			$game_data->same_day = '' !== $game_day && $game_day === $prev_day;
			$prev_day            = $game_day;

			sports_leagues()->load_partial( $game_data, 'game/game', $game_layout );
		}

		$html_output = ob_get_clean();

		wp_send_json_success(
			[
				'html'   => $html_output,
				'next'   => $next_load,
				'group'  => $group_current,
				'offset' => $post_loaded + count( $games ),
			]
		);
	}
}
