<?php
/**
 * Sports Leagues :: Setup wizard (server side, 0.15.0 Phase 6.4).
 *
 * Copied on purpose from Tennis Leagues' `AnwpTL_Setup` (validate everything first, then write, take it all back on a
 * failure) and FL's shipped `AnWPFL_Setup` (routes on `rest_api_init`, the first-activation redirect and its gates,
 * the hidden page, games in resumable batches, sample results removed with one recalculation).
 *
 * - GET    `sports-leagues/v1/setup`         - state + progress (resume after a closed tab);
 * - POST   `sports-leagues/v1/setup/run`     - validate, then load the sport preset and create league, season,
 *                                              teams, tournament and standing - all of it or nothing;
 * - POST   `sports-leagues/v1/setup/games`   - one batch of the round-robin schedule (with sample results);
 * - POST   `sports-leagues/v1/setup/skip`    - Skip setup (a finished or running setup stays);
 * - DELETE `sports-leagues/v1/setup/samples` - remove the sample results (Sports_Leagues_Sample_Data::remove()).
 *
 * Games sit OUTSIDE the rollback, as in TL and FL: `setup/run` commits the structure, then each `setup/games` call
 * writes up to BATCH_SIZE games. A stopped batch keeps what it wrote and the next call carries on from the
 * recorded game ids, so a 380-game schedule never has to be undone in one request and a closed tab loses nothing.
 *
 * Plan: `.docs/plans/2026-11-release-0.15.0/PLAN.md` Phase 6 (6.4, "Build notes - copy TL's wizard").
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sports Leagues :: Setup wizard.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Setup {

	/**
	 * REST namespace (admin).
	 *
	 * @var string
	 */
	public const REST_NAMESPACE = 'sports-leagues/v1';

	/**
	 * Hidden wizard page slug (no menu item).
	 *
	 * @var string
	 */
	public const MENU_SLUG = 'sl-setup';

	/**
	 * Setup state + answers (JSON, not autoloaded).
	 *
	 * @var string
	 */
	public const OPTION = 'sl_setup_wizard';

	/**
	 * First-activation redirect flag (transient). Premium's activation sets it by name (a bundled core may not be
	 * loaded yet then).
	 *
	 * @var string
	 */
	public const REDIRECT_TRANSIENT = 'sl_setup_redirect';

	/**
	 * Games per `setup/games` call (filter `sports-leagues/setup/batch_size`).
	 *
	 * @var int
	 */
	public const BATCH_SIZE = 50;

	/**
	 * Most teams one run takes.
	 *
	 * @var int
	 */
	public const TEAMS_MAX = 40;

	/**
	 * Most games one run schedules.
	 *
	 * @var int
	 */
	public const GAMES_MAX = 1000;

	/**
	 * The group (and round) the wizard's stage gets.
	 *
	 * @var int
	 */
	public const GROUP_ID = 1;

	/**
	 * Options a failed run puts back as they were (option => autoload): the sport config + its history, the preset
	 * marker, the player stats + game events lists, and `sports_leagues_settings` (`active_season`). Premium adds its
	 * standing options (filter `sports-leagues/setup/rollback_options`).
	 *
	 * @var array
	 */
	private const ROLLBACK_OPTIONS = [
		'sports_leagues_config'         => true,
		'sports_leagues_config_history' => false,
		'sl_sport_preset'               => false,
		'sl_stat_groups'                => false,
		'sl_columns_game'               => false,
		'sl_columns_game_last_id'       => false,
		'sl_columns_season'             => true,
		'sl_columns_season_last_id'     => false,
		'sports_leagues_event'          => true,
		'sports_leagues_settings'       => true,
	];

	/**
	 * Wizard steps a field belongs to (a refusal sends the wizard back to the earliest one).
	 *
	 * @var array
	 */
	private const FIELD_STEPS = [
		'sport'      => 1,
		'league'     => 2,
		'season'     => 2,
		'teams'      => 3,
		'tournament' => 4,
		'starts'     => 4,
		'ends'       => 4,
		'games'      => 5,
		'legs'       => 5,
		'time'       => 5,
	];

	/**
	 * Parent plugin.
	 *
	 * @var Sports_Leagues
	 */
	protected $plugin;

	/**
	 * What the current run made, for undo(): group => ids (`terms` = [ id, taxonomy ] pairs).
	 *
	 * @var array|null
	 */
	private $created = null;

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
	 * Hooks. REST routes on `rest_api_init`, never inside an is_admin() block (false for /wp-json/).
	 */
	public function hooks() {
		add_action( 'rest_api_init', [ $this, 'register_routes' ] );
		add_filter( 'sports-leagues/admin/submenu_pages', [ $this, 'add_page' ] );
		add_filter( 'sports-leagues/admin/plugin_pages', [ $this, 'add_plugin_page' ] );
		add_action( 'admin_head', [ $this, 'hide_page' ] );
		add_action( 'admin_init', [ $this, 'maybe_redirect' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'enqueue_assets' ] );
	}

	/*
	|--------------------------------------------------------------------
	| State
	|--------------------------------------------------------------------
	*/

	/**
	 * Saved setup state.
	 *
	 * @return array {
	 *     @type string $state          '' (not started) | running (games pending) | done | skipped.
	 *     @type int    $at             Last change, Unix time.
	 *     @type string $seed           Run id (seeds the sample scores).
	 *     @type string $sport          Sport the run loaded.
	 *     @type int    $league_id      League.
	 *     @type int    $season_id      Season.
	 *     @type int[]  $team_ids       Teams in the group, in line order.
	 *     @type int    $tournament_id  Root tournament.
	 *     @type int    $stage_id       Its stage.
	 *     @type int    $standing_id    The group's standing.
	 *     @type array  $schedule       { games: none|schedule|results, legs, starts, ends, time }.
	 *     @type int[]  $game_ids       Games written, in fixture order.
	 * }
	 */
	public function get_state(): array {
		$raw   = get_option( self::OPTION, '' );
		$saved = is_string( $raw ) && '' !== $raw ? json_decode( $raw, true ) : [];

		return array_merge(
			[
				'state'         => '',
				'at'            => 0,
				'seed'          => '',
				'sport'         => '',
				'league_id'     => 0,
				'season_id'     => 0,
				'team_ids'      => [],
				'tournament_id' => 0,
				'stage_id'      => 0,
				'standing_id'   => 0,
				'schedule'      => [],
				'game_ids'      => [],
			],
			is_array( $saved ) ? $saved : []
		);
	}

	/**
	 * Save the setup state (merged into the saved one).
	 *
	 * @param array $changes Keys to change.
	 *
	 * @return array The saved state.
	 */
	private function save_state( array $changes ): array {
		$state       = array_merge( $this->get_state(), $changes );
		$state['at'] = time();

		// Read by the wizard and the Dashboard only: no autoload.
		update_option( self::OPTION, wp_json_encode( $state ), false );

		return $state;
	}

	/**
	 * Whether the site has any game.
	 *
	 * @return bool
	 */
	public function has_games(): bool {
		global $wpdb;

		return (bool) $wpdb->get_var( "SELECT 1 FROM {$wpdb->sl_games} LIMIT 1" ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery
	}

	/**
	 * Setup not started (nor skipped) and the site has no games.
	 *
	 * @return bool
	 */
	public function is_pending(): bool {
		return '' === $this->get_state()['state'] && ! $this->has_games();
	}

	/**
	 * Skip setup. A finished or running setup stays as it is.
	 *
	 * @return array Progress.
	 */
	public function skip(): array {
		if ( '' === $this->get_state()['state'] ) {
			$this->save_state( [ 'state' => 'skipped' ] );
		}

		return $this->get_progress();
	}

	/**
	 * State + progress for the wizard and the Dashboard.
	 *
	 * @return array { state, sport, tournament_id, stage_id, standing_id, done, total, samples: bool }
	 */
	public function get_progress(): array {
		$state = $this->get_state();
		$games = $state['schedule']['games'] ?? 'none';
		$total = 'none' === $games || ! in_array( $state['state'], [ 'running', 'done' ], true )
			? 0
			: count( self::round_robin( $state['team_ids'], absint( $state['schedule']['legs'] ?? 1 ) ) );

		return [
			'state'         => $state['state'],
			'sport'         => $state['sport'],
			'tournament_id' => absint( $state['tournament_id'] ),
			'stage_id'      => absint( $state['stage_id'] ),
			'standing_id'   => self::live_standing( $state['standing_id'] ),
			'done'          => min( count( $state['game_ids'] ), $total ),
			'total'         => $total,
			'samples'       => $this->plugin->sample_data->exists(),
		];
	}

	/*
	|--------------------------------------------------------------------
	| Redirect + page
	|--------------------------------------------------------------------
	*/

	/**
	 * Set the first-activation redirect flag (core activate(); Premium's activation sets the transient itself).
	 */
	public static function flag_redirect(): void {
		set_transient( self::REDIRECT_TRANSIENT, 1, HOUR_IN_SECONDS );
	}

	/**
	 * Where the first-activation redirect goes now ('' = not now).
	 *
	 * Bulk and network activations drop the flag (no surprise redirect later). AJAX, cron, iframes, a user without
	 * `manage_options` and Freemius' licence screen keep it for the next admin page.
	 *
	 * @return string
	 */
	public function get_redirect_url(): string {

		if ( ! get_transient( self::REDIRECT_TRANSIENT ) ) {
			return '';
		}

		// Before the bulk-activation check: a guest request to admin-post.php runs admin_init too, and would drop the flag.
		if ( ! current_user_can( 'manage_options' ) ) {
			return '';
		}

		if ( is_network_admin() || isset( $_GET['activate-multi'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only flag check.
			delete_transient( self::REDIRECT_TRANSIENT );

			return '';
		}

		if ( wp_doing_ajax() || wp_doing_cron() || defined( 'IFRAME_REQUEST' ) ) {
			return '';
		}

		$freemius_wait = function_exists( 'slp_fs' ) && slp_fs()->is_activation_mode();

		/**
		 * Wait with the setup redirect (Freemius licence screen; it empties the submenu meanwhile).
		 *
		 * @param bool $wait Wait.
		 *
		 * @since 0.15.0
		 */
		if ( apply_filters( 'sports-leagues/setup/redirect_wait', $freemius_wait ) ) {
			return '';
		}

		delete_transient( self::REDIRECT_TRANSIENT );

		return $this->is_pending() ? admin_url( 'admin.php?page=' . self::MENU_SLUG ) : '';
	}

	/**
	 * First-activation redirect (admin_init). Never under WP-CLI - the flag stays for the next admin page.
	 */
	public function maybe_redirect() {
		if ( defined( 'WP_CLI' ) && WP_CLI ) {
			return;
		}

		$url = $this->get_redirect_url();

		if ( '' !== $url ) {
			wp_safe_redirect( $url );
			exit;
		}
	}

	/**
	 * The wizard page under the main menu; hide_page() takes it out of the menu.
	 *
	 * @param mixed $pages Submenu pages (a filter value).
	 *
	 * @return mixed
	 */
	public function add_page( $pages ) {
		if ( ! is_array( $pages ) ) {
			return $pages;
		}

		$pages[ self::MENU_SLUG ] = [
			'parent_slug' => 'sports-leagues',
			'page_title'  => esc_html__( 'Set Up Sports Leagues', 'sports-leagues' ),
			'menu_title'  => esc_html__( 'Set Up Sports Leagues', 'sports-leagues' ),
			'capability'  => 'manage_options',
			'menu_slug'   => self::MENU_SLUG,
			'output_func' => [ $this, 'render_page' ],
		];

		return $pages;
	}

	/**
	 * Out of the menu, still reachable. At admin_head: on admin_menu the page's parent wouldn't resolve ("Cannot load").
	 */
	public function hide_page() {
		remove_submenu_page( 'sports-leagues', self::MENU_SLUG );
	}

	/**
	 * The shared SL admin styles (page header) load on the wizard page too: they're enqueued for the screens on
	 * this list (`Sports_Leagues_Assets::admin_enqueue_scripts()`).
	 *
	 * @param mixed $pages Screen IDs (a filter value).
	 *
	 * @return mixed
	 */
	public function add_plugin_page( $pages ) {
		if ( ! is_array( $pages ) ) {
			return $pages;
		}

		$pages[] = Sports_Leagues_Admin_UI::screen_id( self::MENU_SLUG );

		return $pages;
	}

	/**
	 * Page output: the wizard app's mount point.
	 */
	public function render_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		Sports_Leagues::include_file( 'admin/views/setup' );
	}

	/**
	 * The wizard app on its own page (its own bundle, boards 3 / 3b).
	 *
	 * @param string $hook_suffix Admin page hook suffix.
	 */
	public function enqueue_assets( string $hook_suffix ) {
		if ( ! str_ends_with( $hook_suffix, '_page_' . self::MENU_SLUG ) || ! file_exists( Sports_Leagues::dir( 'admin/js/app/setup.min.js' ) ) ) {
			return;
		}

		if ( ! wp_script_is( 'vuejs-sl-3', 'registered' ) ) {
			wp_register_script( 'vuejs-sl-3', Sports_Leagues::url( 'vendor/vuejs/vue.runtime.global.prod.min.js' ), [], Sports_Leagues::VERSION, false );
		}

		wp_enqueue_script( 'sl-setup', Sports_Leagues::url( 'admin/js/app/setup.min.js' ), [ 'vuejs-sl-3', 'wp-i18n' ], Sports_Leagues::VERSION, true );
		wp_set_script_translations( 'sl-setup', 'sports-leagues', Sports_Leagues::dir( 'languages' ) );

		// JSON, not wp_localize_script(): that one casts top-level booleans to strings.
		wp_add_inline_script( 'sl-setup', 'window._slSetup = ' . wp_json_encode( $this->get_page_data(), JSON_HEX_TAG | JSON_HEX_AMP ) . ';', 'before' );

		if ( file_exists( Sports_Leagues::dir( 'admin/js/app/setup.min.css' ) ) ) {
			wp_enqueue_style( 'sl-setup', Sports_Leagues::url( 'admin/js/app/setup.min.css' ), [], Sports_Leagues::VERSION );
		}
	}

	/**
	 * Data for the wizard app (`window._slSetup`).
	 *
	 * @return array
	 */
	public function get_page_data(): array {
		$tz_string = wp_timezone_string();
		$offset    = (float) get_option( 'gmt_offset', 0 );
		$utc       = 'UTC' . ( $offset >= 0 ? '+' : '-' ) . str_replace( [ '.25', '.5', '.75' ], [ ':15', ':30', ':45' ], (string) abs( $offset ) );

		$terms = static function ( string $taxonomy ): array {
			$names = get_terms(
				[
					'taxonomy'   => $taxonomy,
					'hide_empty' => false,
					'fields'     => 'names',
					'number'     => 500,
				]
			);

			return is_array( $names ) ? array_map( 'html_entity_decode', $names ) : [];
		};

		return [
			'rest_root'    => esc_url_raw( rest_url() ),
			'rest_nonce'   => wp_create_nonce( 'wp_rest' ),
			'progress'     => $this->get_progress(),
			'summary'      => $this->get_run_summary(),
			'sports'       => self::get_sport_cards(),
			'siteSport'    => (string) Sports_Leagues_Config::get_value( 'sport', '' ),
			'leagues'      => $terms( 'sl_league' ),
			'seasons'      => $terms( 'sl_season' ),
			'teamsMax'     => self::TEAMS_MAX,
			'gamesMax'     => self::GAMES_MAX,
			'plainLinks'   => '' === (string) get_option( 'permalink_structure' ),
			'today'        => wp_date( 'Y-m-d' ),
			'timezone'     => preg_match( '/^[+-]\d{2}:\d{2}$/', $tz_string ) || 'UTC' === $tz_string ? $utc : $utc . ' (' . $tz_string . ')',
			'timezoneUtc0' => 0.0 === $offset && in_array( $tz_string, [ 'UTC', '+00:00', '' ], true ),
			'dateFormat'   => (string) get_option( 'date_format', 'F j, Y' ),
			'timeFormat'   => (string) get_option( 'time_format', 'H:i' ),
			'startOfWeek'  => absint( get_option( 'start_of_week', 1 ) ),
			'meridiem'     => [
				'am' => $GLOBALS['wp_locale']->get_meridiem( 'am' ),
				'pm' => $GLOBALS['wp_locale']->get_meridiem( 'pm' ),
				'AM' => $GLOBALS['wp_locale']->get_meridiem( 'AM' ),
				'PM' => $GLOBALS['wp_locale']->get_meridiem( 'PM' ),
			],
			'urls'         => [
				'dashboard'  => admin_url( 'admin.php?page=sports-leagues' ),
				'permalinks' => admin_url( 'options-permalink.php' ),
				'timezone'   => admin_url( 'options-general.php#timezone_string' ),
				'edit'       => admin_url( 'post.php?action=edit&post=' ),
				'games'      => admin_url( 'edit.php?post_type=sl_game&_sl_tournament_id=' ),
				'sportSetup' => admin_url( 'admin.php?page=sl-configurator' ),
				'docs'       => Sports_Leagues_Docs::url( 'root' ),
			],
		];
	}

	/**
	 * The Sport step's cards: every sport with its preset's format and the lists it can load.
	 *
	 * @return array[] { slug, title, format: { type, count, word }|null, stats: bool, events: bool }
	 */
	public static function get_sport_cards(): array {
		$presets = Sports_Leagues_Config::get_recommended_configs();
		$lists   = Sports_Leagues_Sport_Preset_Lists::get_available();
		$cards   = [];

		foreach ( Sports_Leagues_Config::get_sports_available() as $sport ) {
			$slug   = (string) ( $sport['slug'] ?? '' );
			$format = null;

			if ( ! empty( $presets[ $slug ]['format'] ) && is_array( $presets[ $slug ]['format'] ) ) {
				$normalized = Sports_Leagues_Config::normalize_format( $presets[ $slug ]['format'] );
				$format     = [
					'type'  => $normalized['type'],
					'count' => absint( $normalized['periods']['count'] ?? 0 ),
					'word'  => $normalized['periods']['word'],
				];
			}

			$cards[] = [
				'slug'   => $slug,
				'title'  => html_entity_decode( (string) ( $sport['title'] ?? $slug ) ),
				'format' => $format,
				'stats'  => ! empty( $lists[ $slug ]['stats'] ),
				'events' => ! empty( $lists[ $slug ]['events'] ),
			];
		}

		return $cards;
	}

	/**
	 * What a saved run made, for the Done and Creating steps after a reload (the answers live in the browser
	 * only until Create Everything).
	 *
	 * @return array { sport, sportTitle, stats, events, league, season, seasonActive, teams, tournament, tournamentUrl,
	 *               standingId (0 once deleted), games: none|schedule|results, schedule: get_schedule_summary()|null,
	 *               samplesGone: bool }, [] before a run.
	 */
	public function get_run_summary(): array {
		$state = $this->get_state();

		if ( ! in_array( $state['state'], [ 'running', 'done' ], true ) ) {
			return [];
		}

		$schedule = (array) $state['schedule'];
		$games    = in_array( $schedule['games'] ?? '', [ 'none', 'schedule', 'results' ], true ) ? $schedule['games'] : 'none';
		$teams    = array_map( 'absint', (array) $state['team_ids'] );
		$league   = get_term( absint( $state['league_id'] ), 'sl_league' );
		$season   = get_term( absint( $state['season_id'] ), 'sl_season' );
		$lists    = Sports_Leagues_Sport_Preset_Lists::get_site_lists();
		$summary  = null;

		if ( 'none' !== $games && count( $teams ) > 1 ) {
			$legs    = 2 === absint( $schedule['legs'] ?? 1 ) ? 2 : 1;
			$summary = self::get_schedule_summary(
				count( $teams ),
				[
					'legs'   => $legs,
					'starts' => (string) ( $schedule['starts'] ?? '' ),
					'ends'   => (string) ( $schedule['ends'] ?? '' ),
					'time'   => (string) ( $schedule['time'] ?? '' ),
					'total'  => count( self::round_robin( $teams, $legs ) ),
				]
			);
		}

		$tournament_id = absint( $state['tournament_id'] );

		return [
			'sport'         => (string) $state['sport'],
			'sportTitle'    => html_entity_decode( (string) ( array_column( Sports_Leagues_Config::get_sports_available(), 'title', 'slug' )[ $state['sport'] ] ?? $state['sport'] ) ),
			'stats'         => $lists['stats'],
			'events'        => $lists['events'],
			'league'        => $league instanceof WP_Term ? html_entity_decode( $league->name ) : '',
			'season'        => $season instanceof WP_Term ? html_entity_decode( $season->name ) : '',
			'seasonActive'  => absint( Sports_Leagues_Options::get_value( 'active_season' ) ) === absint( $state['season_id'] ),
			'teams'         => count( $teams ),
			'tournament'    => $tournament_id ? html_entity_decode( get_the_title( $tournament_id ) ) : '',
			'tournamentUrl' => $tournament_id ? (string) get_permalink( $tournament_id ) : '',
			'standingId'    => self::live_standing( $state['standing_id'] ),
			'games'         => $games,
			'schedule'      => $summary,
			// "Remove the sample results" ran (marker gone): the Done view says "None yet", not the old schedule.
			'samplesGone'   => 'results' === $games && 'done' === $state['state'] && ! $this->plugin->sample_data->exists(),
		];
	}

	/**
	 * The wizard's standing id while that standing still exists (an admin may delete it), else 0.
	 *
	 * @param mixed $standing_id Stored id.
	 *
	 * @return int
	 */
	private static function live_standing( $standing_id ): int {
		$standing_id = absint( $standing_id );

		return $standing_id && 'sl_standing' === get_post_type( $standing_id ) ? $standing_id : 0;
	}

	/*
	|--------------------------------------------------------------------
	| REST
	|--------------------------------------------------------------------
	*/

	/**
	 * REST routes.
	 */
	public function register_routes() {

		register_rest_route(
			self::REST_NAMESPACE,
			'/setup',
			[
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => [ $this, 'rest_get_state' ],
				'permission_callback' => [ $this, 'permissions_check' ],
			]
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/setup/run',
			[
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => [ $this, 'rest_run' ],
				'permission_callback' => [ $this, 'permissions_check' ],
				'args'                => [
					'sport'       => [
						'type'      => 'string',
						'maxLength' => 40,
						'default'   => '',
					],
					'lists'       => [
						'type'    => 'boolean',
						'default' => true,
					],
					'league'      => [
						'type'      => 'string',
						'maxLength' => 200,
						'default'   => '',
					],
					'season'      => [
						'type'      => 'string',
						'maxLength' => 200,
						'default'   => '',
					],
					'make_active' => [
						'type'    => 'boolean',
						'default' => true,
					],
					'teams'       => [
						'type'     => 'array',
						'items'    => [
							'type'      => 'string',
							'maxLength' => 200,
						],
						'maxItems' => 200,
						'default'  => [],
					],
					'tournament'  => [
						'type'      => 'string',
						'maxLength' => 200,
						'default'   => '',
					],
					'starts'      => [
						'type'      => 'string',
						'maxLength' => 10,
						'default'   => '',
					],
					'ends'        => [
						'type'      => 'string',
						'maxLength' => 10,
						'default'   => '',
					],
					'games'       => [
						'type'    => 'string',
						'enum'    => [ 'none', 'schedule', 'results' ],
						'default' => 'schedule',
					],
					'legs'        => [
						'type'    => 'integer',
						'enum'    => [ 1, 2 ],
						'default' => 1,
					],
					'time'        => [
						'type'      => 'string',
						'maxLength' => 5,
						'default'   => '',
					],
				],
			]
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/setup/games',
			[
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => [ $this, 'rest_games' ],
				'permission_callback' => [ $this, 'permissions_check' ],
			]
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/setup/skip',
			[
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => [ $this, 'rest_skip' ],
				'permission_callback' => [ $this, 'permissions_check' ],
			]
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/setup/samples',
			[
				'methods'             => WP_REST_Server::DELETABLE,
				'callback'            => [ $this, 'rest_remove_samples' ],
				'permission_callback' => [ $this, 'permissions_check' ],
			]
		);
	}

	/**
	 * Permission callback: site admins only.
	 *
	 * @return true|WP_Error
	 */
	public function permissions_check() {
		if ( current_user_can( 'manage_options' ) ) {
			return true;
		}

		return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to do that.', 'sports-leagues' ), [ 'status' => rest_authorization_required_code() ] );
	}

	/**
	 * GET setup.
	 *
	 * @return WP_REST_Response
	 */
	public function rest_get_state() {
		return rest_ensure_response( $this->get_progress() );
	}

	/**
	 * POST setup/run.
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response|WP_Error
	 */
	public function rest_run( WP_REST_Request $request ) {
		$result = $this->run( $request->get_params() );

		return is_wp_error( $result ) ? $result : new WP_REST_Response( $result, 201 );
	}

	/**
	 * POST setup/games.
	 *
	 * @return WP_REST_Response|WP_Error
	 */
	public function rest_games() {
		$result = $this->run_games();

		return is_wp_error( $result ) ? $result : rest_ensure_response( $result );
	}

	/**
	 * POST setup/skip.
	 *
	 * @return WP_REST_Response
	 */
	public function rest_skip() {
		return rest_ensure_response( $this->skip() );
	}

	/**
	 * DELETE setup/samples.
	 *
	 * @return WP_REST_Response|WP_Error
	 */
	public function rest_remove_samples() {
		if ( 'running' === $this->get_state()['state'] ) {
			return new WP_Error( 'sl_setup_running', __( 'Setup is still creating games. Finish it first.', 'sports-leagues' ), [ 'status' => 409 ] );
		}

		$result = $this->plugin->sample_data->remove();

		return is_wp_error( $result ) ? $result : rest_ensure_response( $result );
	}

	/*
	|--------------------------------------------------------------------
	| Run
	|--------------------------------------------------------------------
	*/

	/**
	 * Validate everything, then load the sport preset and create league, season, teams, tournament and standing -
	 * or nothing: a failure takes back every post and term this run made and puts the options back.
	 *
	 * @param array $payload Wizard answers (see the `setup/run` route args).
	 *
	 * @return array|WP_Error Created ids, the schedule summary and progress, or a refusal
	 *                        `{ status 400, params: field => message, step, notice }`.
	 */
	public function run( array $payload ) {

		if ( in_array( $this->get_state()['state'], [ 'running', 'done' ], true ) ) {
			return new WP_Error( 'sl_setup_done', __( 'Setup has already run on this site.', 'sports-leagues' ), [ 'status' => 409 ] );
		}

		$plan = $this->plan( $payload );

		if ( is_wp_error( $plan ) ) {
			return $plan;
		}

		/**
		 * Options a failed setup run puts back (option => autoload).
		 *
		 * @param array $options Option name => autoload.
		 *
		 * @since 0.15.0
		 */
		$options = (array) apply_filters( 'sports-leagues/setup/rollback_options', self::ROLLBACK_OPTIONS );
		$prior   = [];

		foreach ( $options as $option_name => $autoload ) {
			$prior[ $option_name ] = [ get_option( $option_name ), (bool) $autoload ];
		}

		$this->created = array_fill_keys( [ 'standings', 'tournaments', 'teams', 'terms' ], [] );

		try {
			$ids = $this->write_all( $plan );
		} catch ( RuntimeException $e ) {
			$this->undo( $prior );

			return new WP_Error(
				'sl_setup_failed',
				sprintf(
					/* translators: %s: what went wrong */
					__( 'Setup couldn\'t finish: %s. Nothing was created and your settings are as they were. Try again, or skip setup.', 'sports-leagues' ),
					rtrim( $e->getMessage(), '.' )
				),
				[ 'status' => 500 ]
			);
		} finally {
			$created       = $this->created;
			$this->created = null;
		}

		$schedule = $plan['schedule'];
		$running  = 'none' !== $schedule['games'];

		$this->save_state(
			[
				'state'         => $running ? 'running' : 'done',
				'seed'          => wp_generate_password( 12, false ),
				'sport'         => $plan['sport'],
				'league_id'     => $ids['league_id'],
				'season_id'     => $ids['season_id'],
				'team_ids'      => $ids['team_ids'],
				'tournament_id' => $ids['tournament_id'],
				'stage_id'      => $ids['stage_id'],
				'standing_id'   => $ids['standing_id'],
				'schedule'      => [
					'games'  => $schedule['games'],
					'legs'   => $schedule['legs'],
					'starts' => $schedule['starts'],
					'ends'   => $schedule['ends'],
					'time'   => $schedule['time'],
				],
				'game_ids'      => [],
			]
		);

		// Every id this run made, so a half-done schedule of sample results is still removable.
		if ( 'results' === $schedule['games'] ) {
			$terms = [
				'leagues' => [],
				'seasons' => [],
			];

			foreach ( $created['terms'] as [ $term_id, $taxonomy ] ) {
				$terms[ 'sl_league' === $taxonomy ? 'leagues' : 'seasons' ][] = $term_id;
			}

			$this->plugin->sample_data->start(
				$ids['stage_id'],
				self::GROUP_ID,
				[
					'games'       => [],
					'standings'   => $created['standings'],
					'tournaments' => $created['tournaments'],
					'teams'       => $created['teams'],
					'leagues'     => $terms['leagues'],
					'seasons'     => $terms['seasons'],
				]
			);
		}

		return array_merge(
			$ids,
			[
				'schedule' => $running ? self::get_schedule_summary( $plan['team_count'], $schedule ) : null,
				'progress' => $this->get_progress(),
				'summary'  => $this->get_run_summary(),
			]
		);
	}

	/**
	 * Normalize + validate the answers. Writes nothing.
	 *
	 * @param array $payload Wizard answers.
	 *
	 * @return array|WP_Error Plan, or a refusal.
	 */
	public function plan( array $payload ) {
		$errors = [];

		$sport = sanitize_key( (string) ( $payload['sport'] ?? '' ) );

		if ( ! in_array( $sport, array_column( Sports_Leagues_Config::get_sports_available(), 'slug' ), true ) ) {
			$errors['sport'] = __( 'Pick a sport.', 'sports-leagues' );
		}

		$league_name = self::clean_name( $payload['league'] ?? '' );
		$season_name = self::clean_name( $payload['season'] ?? '' );

		if ( '' === $league_name ) {
			$errors['league'] = __( 'Enter a league name.', 'sports-leagues' );
		}

		if ( '' === $season_name ) {
			$errors['season'] = __( 'Enter a season name.', 'sports-leagues' );
		}

		// Teams: a name twice (case and spaces ignored) = one team, reported back; a name that is a team reuses it.
		$names = [];
		$twice = [];

		foreach ( (array) ( $payload['teams'] ?? [] ) as $raw ) {
			$name = self::clean_name( $raw );

			if ( '' === $name ) {
				continue;
			}

			$key = mb_strtolower( $name );

			if ( isset( $names[ $key ] ) ) {
				$twice[ $key ] = $names[ $key ];
				continue;
			}

			$names[ $key ] = $name;
		}

		$team_count = count( $names );

		if ( $team_count < 2 ) {
			$errors['teams'] = __( 'Add at least two teams. Every game needs two.', 'sports-leagues' );
		} elseif ( $team_count > self::TEAMS_MAX ) {
			/* translators: %d: most teams. */
			$errors['teams'] = sprintf( __( 'Setup takes up to %d teams. Add more in the tournament editor later.', 'sports-leagues' ), self::TEAMS_MAX );
		}

		$tournament = self::clean_name( $payload['tournament'] ?? '' );

		if ( '' === $tournament ) {
			$tournament = trim( $league_name . ' ' . $season_name );
		}

		$starts = self::clean_date( $payload['starts'] ?? '' );
		$ends   = self::clean_date( $payload['ends'] ?? '' );

		if ( false === $starts ) {
			$errors['starts'] = __( 'Enter the start date as YYYY-MM-DD.', 'sports-leagues' );
		}

		if ( false === $ends ) {
			$errors['ends'] = __( 'Enter the end date as YYYY-MM-DD.', 'sports-leagues' );
		} elseif ( $starts && $ends && $ends < $starts ) {
			$errors['ends'] = __( 'The tournament can\'t end before it starts.', 'sports-leagues' );
		}

		$games = in_array( $payload['games'] ?? '', [ 'none', 'schedule', 'results' ], true ) ? $payload['games'] : 'schedule';
		$legs  = 2 === absint( $payload['legs'] ?? 1 ) ? 2 : 1;
		$time  = is_string( $payload['time'] ?? null ) ? trim( $payload['time'] ) : '';
		$total = 'none' === $games ? 0 : intdiv( $team_count * ( $team_count - 1 ), 2 ) * $legs;

		if ( 'none' !== $games ) {
			if ( ! $starts ) {
				$errors['starts'] = $errors['starts'] ?? __( 'Pick the start date: the first round is played on it.', 'sports-leagues' );
			}

			if ( ! preg_match( '/^([01]\d|2[0-3]):[0-5]\d$/', $time ) ) {
				$errors['time'] = __( 'Enter a kickoff time, for example 19:00.', 'sports-leagues' );
			}

			if ( $total > self::GAMES_MAX ) {
				/* translators: %s: most games. */
				$errors['legs'] = sprintf( __( 'That is more than %s games. Choose Once or fewer teams.', 'sports-leagues' ), number_format_i18n( self::GAMES_MAX ) );
			}
		}

		if ( $errors ) {
			return self::refusal( $errors );
		}

		// By name: term_exists() matches the slug first, so a differently named term with the same slug would be reused.
		$league = get_term_by( 'name', $league_name, 'sl_league' );
		$season = get_term_by( 'name', $season_name, 'sl_season' );

		return [
			'sport'      => $sport,
			'lists'      => ! empty( $payload['lists'] ),
			'league'     => [
				'name' => $league_name,
				'id'   => $league instanceof WP_Term ? (int) $league->term_id : 0,
			],
			'season'     => [
				'name'   => $season_name,
				'id'     => $season instanceof WP_Term ? (int) $season->term_id : 0,
				'active' => ! empty( $payload['make_active'] ),
			],
			'teams'      => array_values( $names ),
			'team_count' => $team_count,
			'twice'      => array_values( $twice ),
			'tournament' => $tournament,
			'schedule'   => [
				'games'  => $games,
				'legs'   => $legs,
				'starts' => (string) $starts,
				'ends'   => (string) $ends,
				'time'   => 'none' === $games ? '' : $time,
				'total'  => $total,
			],
		];
	}

	/**
	 * Write the plan. Every new post and term is tracked for undo(); any failure throws.
	 *
	 * @param array $plan plan() output.
	 *
	 * @return array Created and reused ids.
	 * @throws RuntimeException On a failed write.
	 */
	private function write_all( array $plan ): array {

		// The sport first: games and standings read its format and points.
		$preset = $this->plugin->config->load_preset( $plan['sport'], $plan['lists'], 'wizard' );

		$league_id = $plan['league']['id'] ? $plan['league']['id'] : $this->insert_term( $plan['league']['name'], 'sl_league' );
		$season_id = $plan['season']['id'] ? $plan['season']['id'] : $this->insert_term( $plan['season']['name'], 'sl_season' );

		if ( $plan['season']['active'] ) {
			$settings = get_option( 'sports_leagues_settings', [] );
			$settings = is_array( $settings ) ? $settings : [];

			$settings['active_season'] = $season_id;

			update_option( 'sports_leagues_settings', $settings, true );
		}

		$team_ids = [];
		$reused   = [];

		foreach ( $plan['teams'] as $name ) {
			$existing = self::find_team( $name );

			if ( $existing ) {
				$team_ids[] = $existing;
				$reused[]   = $existing;
				continue;
			}

			$team_ids[] = $this->insert_post( 'sl_team', $name, 'teams' );
		}

		$team_ids = array_values( array_unique( $team_ids ) );

		// No Ends (the default, one round a week): the tournament ends on its last round, so it has both dates for
		// the Dashboard's active / upcoming rules. Without games there's no last round: no end date.
		$date_to = $plan['schedule']['ends'];

		if ( '' === $date_to && 'none' !== $plan['schedule']['games'] ) {
			$date_to = self::get_schedule_summary( count( $team_ids ), $plan['schedule'] )['last'];
		}

		$tournament = $this->plugin->tournament->create_tournament(
			[
				'title'         => $plan['tournament'],
				'_sl_league_id' => $league_id,
				'_sl_season_id' => $season_id,
				'_sl_date_from' => $plan['schedule']['starts'],
				'_sl_date_to'   => $date_to,
				'stages'        => [
					[
						'stageTitle'  => __( 'Regular Season', 'sports-leagues' ),
						'stageStatus' => 'official',
						'stageSystem' => 'group',
						'rounds'      => [
							[
								'id'     => 1,
								'title'  => '',
								'groups' => [
									[
										'id'    => self::GROUP_ID,
										'title' => '',
										'teams' => $team_ids,
									],
								],
							],
						],
						'nextIdRound' => 2,
						'nextIdGroup' => self::GROUP_ID + 1,
					],
				],
			]
		);

		if ( is_wp_error( $tournament ) || empty( $tournament['stage_ids'][0] ) ) {
			if ( ! is_wp_error( $tournament ) && ! empty( $tournament['id'] ) ) {
				$this->created['tournaments'][] = (int) $tournament['id'];
			}

			throw new RuntimeException( __( 'the tournament could not be saved', 'sports-leagues' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.ExceptionNotEscaped -- REST JSON message, not HTML.
		}

		$this->created['tournaments'][] = (int) $tournament['id'];

		$stage_id    = (int) $tournament['stage_ids'][0];
		$standing_id = $this->plugin->standing->create_standing( $stage_id, self::GROUP_ID );

		if ( is_wp_error( $standing_id ) ) {
			throw new RuntimeException( __( 'the standing could not be saved', 'sports-leagues' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.ExceptionNotEscaped -- REST JSON message, not HTML.
		}

		$this->created['standings'][] = (int) $standing_id;

		/**
		 * The setup run wrote its structure (tests inject a failure here; nothing after it can fail).
		 *
		 * @param array $created Group => ids made so far.
		 *
		 * @since 0.15.0
		 */
		do_action( 'sports-leagues/setup/structure_written', $this->created );

		return [
			'sport'         => $plan['sport'],
			'lists'         => (object) $preset['lists'],
			'pro'           => $preset['pro'],
			'league_id'     => $league_id,
			'season_id'     => $season_id,
			'team_ids'      => $team_ids,
			'teams_created' => count( $this->created['teams'] ),
			'teams_reused'  => array_values( array_unique( $reused ) ),
			'teams_twice'   => $plan['twice'],
			'tournament_id' => (int) $tournament['id'],
			'stage_id'      => $stage_id,
			'standing_id'   => (int) $standing_id,
		];
	}

	/**
	 * Insert a term (tracked).
	 *
	 * @param string $name     Name.
	 * @param string $taxonomy Taxonomy.
	 *
	 * @return int Term id.
	 * @throws RuntimeException On failure.
	 */
	private function insert_term( string $name, string $taxonomy ): int {
		$term = wp_insert_term( $name, $taxonomy );

		if ( is_wp_error( $term ) || empty( $term['term_id'] ) ) {
			/* translators: %s: name of the league or season. */
			throw new RuntimeException( sprintf( __( '%s could not be created', 'sports-leagues' ), $name ) ); // phpcs:ignore WordPress.Security.EscapeOutput.ExceptionNotEscaped -- REST JSON message, not HTML.
		}

		$this->created['terms'][] = [ (int) $term['term_id'], $taxonomy ];

		return (int) $term['term_id'];
	}

	/**
	 * Insert a published post (tracked).
	 *
	 * @param string $post_type Post type.
	 * @param string $title     Title.
	 * @param string $group     Tracking group.
	 *
	 * @return int Post id.
	 * @throws RuntimeException On failure.
	 */
	private function insert_post( string $post_type, string $title, string $group ): int {
		$post_id = wp_insert_post(
			wp_slash(
				[
					'post_type'   => $post_type,
					'post_title'  => $title,
					'post_status' => 'publish',
					'post_author' => get_current_user_id(),
				]
			),
			true
		);

		if ( is_wp_error( $post_id ) ) {
			/* translators: %s: name of the team. */
			throw new RuntimeException( sprintf( __( '%s could not be created', 'sports-leagues' ), $title ) ); // phpcs:ignore WordPress.Security.EscapeOutput.ExceptionNotEscaped -- REST JSON message, not HTML.
		}

		$this->created[ $group ][] = (int) $post_id;

		return (int) $post_id;
	}

	/**
	 * Take back a failed run: standing, tournament (its stages go with it), teams, terms - newest first - then the
	 * options as they were before the run (sport config, lists, preset marker, active season, Premium's columns).
	 *
	 * @param array $prior Option name => [ value before the run (false = didn't exist), autoload ].
	 */
	private function undo( array $prior ): void {

		foreach ( [ 'standings', 'tournaments', 'teams' ] as $group ) {
			foreach ( array_reverse( $this->created[ $group ] ?? [] ) as $post_id ) {
				wp_delete_post( $post_id, true );
			}
		}

		foreach ( array_reverse( $this->created['terms'] ?? [] ) as [ $term_id, $taxonomy ] ) {
			wp_delete_term( $term_id, $taxonomy );
		}

		foreach ( $prior as $option_name => [ $value, $autoload ] ) {
			if ( false === $value ) {
				delete_option( $option_name );
			} else {
				update_option( $option_name, $value, $autoload );
			}
		}
	}

	/*
	|--------------------------------------------------------------------
	| Games
	|--------------------------------------------------------------------
	*/

	/**
	 * One batch of the schedule (with sample results when asked). A failed write stops the run where it is; the
	 * next call carries on after the last recorded game. The standing is recalculated after each results batch, so
	 * a closed tab never leaves it stale.
	 *
	 * @return array|WP_Error Progress, or why the run stopped (`data.progress`).
	 */
	public function run_games() {

		$state = $this->get_state();

		if ( 'running' !== $state['state'] ) {
			return new WP_Error( 'sl_setup_not_running', __( 'There are no games waiting to be created.', 'sports-leagues' ), [ 'status' => 409 ] );
		}

		/**
		 * Games per setup batch.
		 *
		 * @param int $size Games.
		 *
		 * @since 0.15.0
		 */
		$limit    = max( 1, absint( apply_filters( 'sports-leagues/setup/batch_size', self::BATCH_SIZE ) ) );
		$schedule = $state['schedule'];
		$fixtures = self::round_robin( array_map( 'absint', $state['team_ids'] ), absint( $schedule['legs'] ?? 1 ) );
		$dates    = self::get_round_dates( (string) $schedule['starts'], (string) $schedule['ends'], $fixtures ? max( array_column( $fixtures, 'round' ) ) : 0 );
		$results  = 'results' === ( $schedule['games'] ?? '' );
		$format   = $results ? Sports_Leagues_Config::get_format() : [];
		$game_ids = array_map( 'absint', $state['game_ids'] );
		$written  = [];
		$error    = '';

		foreach ( array_slice( $fixtures, count( $game_ids ), $limit, true ) as $index => $fixture ) {
			$game_id = $this->write_game( $state, $fixture, $dates[ $fixture['round'] ] . ' ' . $schedule['time'], $results ? $this->plugin->sample_data->get_sample_scores( $state['seed'] . '-' . $index, $format, $state['sport'] ) : null );

			if ( is_wp_error( $game_id ) ) {
				$error = $game_id->get_error_message();
				break;
			}

			// Recorded at once: a stopped batch carries on after it, and a sample game is removable from here on.
			$game_ids[] = $game_id;
			$written[]  = $game_id;

			$this->save_state( [ 'game_ids' => $game_ids ] );

			if ( $results ) {
				$this->plugin->sample_data->add_ids( 'games', [ $game_id ] );
			}
		}

		if ( $written ) {
			if ( $results ) {
				$this->plugin->standing->recalculate_standing( absint( $state['standing_id'] ) );
			}

			$last = end( $written );
			do_action( 'anwp_sl_edit_post', $last, get_post( $last ) );
		}

		if ( '' !== $error ) {
			return new WP_Error(
				'sl_setup_stopped',
				$error,
				[
					'status'   => 500,
					'progress' => $this->get_progress(),
				]
			);
		}

		if ( count( $game_ids ) >= count( $fixtures ) ) {
			$this->save_state( [ 'state' => 'done' ] );
		}

		return $this->get_progress();
	}

	/**
	 * Write one game: the post, then its data through save_game_data() (no recalculation, no cache flush - the batch
	 * does both once), then its title.
	 *
	 * @param array      $state    Setup state.
	 * @param array      $fixture  { round, home, away }.
	 * @param string     $datetime Kickoff, Y-m-d H:i (site time).
	 * @param array|null $scores   Sample scores { home, away }, null = a scheduled game.
	 *
	 * @return int|WP_Error Game id.
	 */
	private function write_game( array $state, array $fixture, string $datetime, ?array $scores ) {

		// The game data goes in after the insert: without _sl_fixed the publish transition neither writes the row nor recalculates.
		$game_id = wp_insert_post(
			wp_slash(
				[
					'post_title'  => get_post_field( 'post_title', $fixture['home'] ) . ' - ' . get_post_field( 'post_title', $fixture['away'] ),
					'post_type'   => 'sl_game',
					'post_status' => 'publish',
					'post_author' => get_current_user_id(),
				]
			),
			true
		);

		if ( is_wp_error( $game_id ) ) {
			return new WP_Error( 'sl_setup_game', __( 'A game could not be created.', 'sports-leagues' ) );
		}

		$data = [
			'stage_id'  => absint( $state['stage_id'] ),
			'group_id'  => self::GROUP_ID,
			'round_id'  => 1,
			'team_home' => $fixture['home'],
			'team_away' => $fixture['away'],
			'datetime'  => $datetime,
			'gameday'   => $fixture['round'],
			'status'    => null === $scores ? 'upcoming' : 'finished',
			'fixed'     => 'yes',
		];

		if ( null !== $scores ) {
			$data['scores_home'] = $scores['home'];
			$data['scores_away'] = $scores['away'];
		}

		$saved = $this->plugin->game->save_game_data(
			$game_id,
			$data,
			[
				'recalc' => false,
				'cache'  => false,
			]
		);

		if ( is_wp_error( $saved ) ) {
			wp_delete_post( $game_id, true );

			return $saved;
		}

		$this->plugin->game->update_title_after_save( $game_id, true );

		return (int) $game_id;
	}

	/*
	|--------------------------------------------------------------------
	| Schedule
	|--------------------------------------------------------------------
	*/

	/**
	 * Round-robin fixtures (circle method): every pair once per leg, the second leg with home and away swapped. An
	 * odd team count gets a bye each round. Same teams in the same order = the same list, so a stopped run resumes
	 * at its index.
	 *
	 * @param int[] $team_ids Team ids, in line order.
	 * @param int   $legs     1 or 2.
	 *
	 * @return array[] { round (from 1), home, away }, in round order.
	 */
	public static function round_robin( array $team_ids, int $legs ): array {

		$teams = array_values( $team_ids );

		if ( count( $teams ) < 2 ) {
			return [];
		}

		if ( count( $teams ) % 2 ) {
			$teams[] = 0;
		}

		$count    = count( $teams );
		$rounds   = $count - 1;
		$fixtures = [];

		for ( $round = 0; $round < $rounds; $round++ ) {
			for ( $pair = 0; $pair < $count / 2; $pair++ ) {
				$home = $teams[ $pair ];
				$away = $teams[ $count - 1 - $pair ];

				if ( ! $home || ! $away ) {
					continue;
				}

				// Alternate home and away for the fixed first team and across rounds.
				if ( ( 0 === $pair && $round % 2 ) || ( $pair > 0 && $pair % 2 ) ) {
					[ $home, $away ] = [ $away, $home ];
				}

				$fixtures[] = [
					'round' => $round + 1,
					'home'  => $home,
					'away'  => $away,
				];
			}

			// Rotate every team but the first.
			$moving = array_slice( $teams, 1 );
			array_unshift( $moving, array_pop( $moving ) );
			$teams = array_merge( [ $teams[0] ], $moving );
		}

		if ( 2 === $legs ) {
			foreach ( $fixtures as $fixture ) {
				if ( $fixture['round'] > $rounds ) {
					break;
				}

				$fixtures[] = [
					'round' => $fixture['round'] + $rounds,
					'home'  => $fixture['away'],
					'away'  => $fixture['home'],
				];
			}
		}

		return $fixtures;
	}

	/**
	 * Days between rounds (board 3b, frozen 6.0): (Ends - Starts) / (rounds - 1), floored; 7 or more is rounded down
	 * to whole weeks, so every round keeps the Starts weekday; 0 = one round a day. No Ends = one round a week.
	 *
	 * @param string $starts Y-m-d.
	 * @param string $ends   Y-m-d or ''.
	 * @param int    $rounds Rounds.
	 *
	 * @return int Days, at least 1.
	 */
	public static function get_round_interval( string $starts, string $ends, int $rounds ): int {

		if ( '' === $ends ) {
			return 7;
		}

		if ( $rounds < 2 ) {
			return 1;
		}

		$days     = (int) ( ( strtotime( $ends . ' 00:00:00 UTC' ) - strtotime( $starts . ' 00:00:00 UTC' ) ) / DAY_IN_SECONDS );
		$interval = intdiv( max( 0, $days ), $rounds - 1 );

		if ( $interval >= 7 ) {
			$interval -= $interval % 7;
		}

		return max( 1, $interval );
	}

	/**
	 * Each round's date, round number => Y-m-d. Rounds that don't fit before Ends still get a date, one a day past it.
	 *
	 * @param string $starts Y-m-d.
	 * @param string $ends   Y-m-d or ''.
	 * @param int    $rounds Rounds.
	 *
	 * @return array
	 */
	public static function get_round_dates( string $starts, string $ends, int $rounds ): array {

		$interval = self::get_round_interval( $starts, $ends, $rounds );
		$first    = new DateTimeImmutable( $starts, new DateTimeZone( 'UTC' ) );
		$dates    = [];

		for ( $round = 1; $round <= $rounds; $round++ ) {
			$dates[ $round ] = $first->modify( '+' . ( ( $round - 1 ) * $interval ) . ' days' )->format( 'Y-m-d' );
		}

		return $dates;
	}

	/**
	 * The schedule in numbers, for the Done step ("15 in 5 rounds at 19:00") and the late-rounds warning.
	 *
	 * @param int   $team_count Teams.
	 * @param array $schedule   plan() schedule.
	 *
	 * @return array { games, rounds, interval, first, last, late: rounds after Ends, time }
	 */
	public static function get_schedule_summary( int $team_count, array $schedule ): array {

		$rounds = ( 0 === $team_count % 2 ? $team_count - 1 : $team_count ) * $schedule['legs'];
		$dates  = self::get_round_dates( $schedule['starts'], $schedule['ends'], $rounds );
		$late   = '' === $schedule['ends'] ? 0 : count( array_filter( $dates, fn( $date ) => $date > $schedule['ends'] ) );

		return [
			'games'    => $schedule['total'],
			'rounds'   => $rounds,
			'interval' => self::get_round_interval( $schedule['starts'], $schedule['ends'], $rounds ),
			'first'    => $dates ? reset( $dates ) : '',
			'last'     => $dates ? end( $dates ) : '',
			'late'     => $late,
			'time'     => $schedule['time'],
		];
	}

	/*
	|--------------------------------------------------------------------
	| Helpers
	|--------------------------------------------------------------------
	*/

	/**
	 * A wizard name: plain text, inner spaces collapsed.
	 *
	 * @param mixed $value Raw value.
	 *
	 * @return string
	 */
	private static function clean_name( $value ): string {
		$value = is_scalar( $value ) ? sanitize_text_field( (string) $value ) : '';

		return trim( (string) preg_replace( '/\s+/u', ' ', $value ) );
	}

	/**
	 * A Y-m-d date: '' when empty, false when it isn't a real date.
	 *
	 * @param mixed $value Raw value.
	 *
	 * @return string|false
	 */
	private static function clean_date( $value ) {
		$value = is_string( $value ) ? trim( $value ) : '';

		if ( '' === $value ) {
			return '';
		}

		$date = DateTime::createFromFormat( '!Y-m-d', $value );

		return $date && $date->format( 'Y-m-d' ) === $value ? $value : false;
	}

	/**
	 * A published team with exactly this name (the lowest id when two share it).
	 *
	 * @param string $name Team name.
	 *
	 * @return int Team id or 0.
	 */
	private static function find_team( string $name ): int {
		global $wpdb;

		return (int) $wpdb->get_var( // phpcs:ignore WordPress.DB.DirectDatabaseQuery
			$wpdb->prepare(
				"SELECT ID FROM {$wpdb->posts} WHERE post_type = 'sl_team' AND post_status = 'publish' AND post_title = %s ORDER BY ID ASC LIMIT 1",
				$name
			)
		);
	}

	/**
	 * Refusal: every field error, the earliest step to go back to and a summary line.
	 *
	 * @param array $errors Field => message.
	 *
	 * @return WP_Error
	 */
	private static function refusal( array $errors ): WP_Error {
		$step = min( array_map( fn( $field ) => self::FIELD_STEPS[ $field ] ?? 5, array_keys( $errors ) ) );

		return new WP_Error(
			'sl_setup_invalid',
			reset( $errors ),
			[
				'status' => 400,
				'params' => $errors,
				'step'   => $step,
				/* translators: %d: number of problems. */
				'notice' => sprintf( _n( 'Fix %d problem before Create Everything.', 'Fix %d problems before Create Everything.', count( $errors ), 'sports-leagues' ), count( $errors ) ),
			]
		);
	}
}
