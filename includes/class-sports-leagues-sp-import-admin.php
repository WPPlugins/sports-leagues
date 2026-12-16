<?php
/**
 * Sports Leagues :: Import from SportsPress (wizard page + REST).
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

/**
 * "Import from SportsPress" wizard: the Sports Leagues submenu page, its one-time admin notice and the REST routes
 * under `sports-leagues/sp-import/` (every route `manage_options`):
 *
 * - GET  `report`         - dry-run report (reader) + its text, flag labels / groups / hints, example names, and the
 *                           read-only mapping (sport, Sport Setup check, points, positions, stats, ranking, plan counts);
 * - POST `start`          - new run with the options (refused for a soccer or player vs player SportsPress site);
 * - POST `step`           - one batch of one writer step on a cursor;
 * - GET  `progress`       - run state (resume after a closed tab) + the run report with its labels;
 * - POST `dismiss-notice` - hide the one-time notice for the current user.
 *
 * The page and the notice exist only while the site holds SportsPress events or an import log. Ported from FL's
 * `AnWPFL_SP_Import_Admin` (0.19.1). Plan: `.docs/plans/2026-11-sl-sportspress-import/PLAN.md` (9c.6b).
 */
class Sports_Leagues_SP_Import_Admin {

	/**
	 * REST namespace.
	 *
	 * @var string
	 */
	const REST_NAMESPACE = 'sports-leagues';

	/**
	 * Admin page slug.
	 *
	 * @var string
	 */
	const MENU_SLUG = 'sl-sp-import';

	/**
	 * Script handle of the wizard app (9c.6c).
	 *
	 * @var string
	 */
	const SCRIPT_HANDLE = 'sl-sp-import';

	/**
	 * User meta: the notice was dismissed.
	 *
	 * @var string
	 */
	const NOTICE_META = 'sl_sp_import_notice_dismissed';

	/**
	 * SportsPress plugin basenames (free, Pro).
	 *
	 * @var string[]
	 */
	const SP_BASENAMES = [ 'sportspress/sportspress.php', 'sportspress-pro/sportspress-pro.php' ];

	/**
	 * Memo: {data: bool, log: bool}.
	 *
	 * @var array|null
	 */
	private $state = null;

	/**
	 * Constructor.
	 */
	public function __construct() {
		add_action( 'rest_api_init', [ $this, 'register_routes' ] );
		add_filter( 'sports-leagues/admin/submenu_pages', [ $this, 'add_submenu_page' ] );
		add_filter( 'sports-leagues/admin/menu_order', [ $this, 'set_menu_order' ] );
		add_filter( 'sports-leagues/admin/plugin_pages', [ $this, 'add_plugin_page' ] );
		add_action( 'admin_notices', [ $this, 'render_notice' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'enqueue_assets' ] );
	}

	/*
	|--------------------------------------------------------------------------
	| Page + notice
	|--------------------------------------------------------------------------
	*/

	/**
	 * Whether the site holds SportsPress events.
	 *
	 * @return bool
	 */
	public function has_data(): bool {
		return $this->get_state()['data'];
	}

	/**
	 * Whether an import log exists (an import was started).
	 *
	 * @return bool
	 */
	public function has_log(): bool {
		return $this->get_state()['log'];
	}

	/**
	 * Both checks, memoized. The log is read by its option ID only - the value itself can be large.
	 *
	 * @return array {data: bool, log: bool}
	 */
	private function get_state(): array {
		if ( null === $this->state ) {
			global $wpdb;

			$this->state = [
				'data' => ( new Sports_Leagues_SP_Reader() )->has_data(),
				'log'  => (bool) $wpdb->get_var( $wpdb->prepare( "SELECT option_id FROM $wpdb->options WHERE option_name = %s LIMIT 1", Sports_Leagues_SP_Writer::LOG_OPTION ) ),
			];
		}

		return $this->state;
	}

	/**
	 * Whether the Import from SportsPress menu item shows: an admin, and SportsPress data or an import log.
	 *
	 * @return bool
	 */
	public function should_show_menu(): bool {
		return current_user_can( 'manage_options' ) && ( $this->has_data() || $this->has_log() );
	}

	/**
	 * Sports Leagues > Import from SportsPress - only while there is SportsPress data or an import log.
	 *
	 * @param mixed $pages Submenu pages (a filter value - another callback may have broken it).
	 *
	 * @return mixed
	 */
	public function add_submenu_page( $pages ) {
		if ( ! is_array( $pages ) || ! $this->should_show_menu() ) {
			return $pages;
		}

		$pages['sp-import'] = [
			'parent_slug' => 'sports-leagues',
			'page_title'  => esc_html__( 'Import from SportsPress', 'sports-leagues' ),
			'menu_title'  => esc_html__( 'Import from SportsPress', 'sports-leagues' ),
			'capability'  => 'manage_options',
			'menu_slug'   => self::MENU_SLUG,
			'output_func' => [ $this, 'render_page' ],
		];

		return $pages;
	}

	/**
	 * Place the item right after Import & Export (9c.6 pick 4).
	 *
	 * @param mixed $order {head: string[], tail: string[]} (a filter value).
	 *
	 * @return mixed
	 */
	public function set_menu_order( $order ) {
		if ( ! is_array( $order ) || ! isset( $order['head'] ) || ! is_array( $order['head'] ) || in_array( self::MENU_SLUG, $order['head'], true ) ) {
			return $order;
		}

		$index = array_search( 'sl-import-tool', $order['head'], true );

		if ( false === $index ) {
			$order['head'][] = self::MENU_SLUG;
		} else {
			array_splice( $order['head'], $index + 1, 0, [ self::MENU_SLUG ] );
		}

		return $order;
	}

	/**
	 * The shared SL admin styles (page header, admin CSS build) load on the wizard page too: they're enqueued for the
	 * screens on this list (`Sports_Leagues_Assets::admin_enqueue_scripts()`).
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
	 * Page output.
	 */
	public function render_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		Sports_Leagues::include_file( 'admin/views/sp-import' );
	}

	/**
	 * Whether a screen is the wizard page.
	 *
	 * @param string $screen_id Screen ID (or hook suffix).
	 *
	 * @return bool
	 */
	private static function is_page_screen( string $screen_id ): bool {
		return str_ends_with( $screen_id, '_page_' . self::MENU_SLUG );
	}

	/**
	 * The wizard app on its own page (its own bundle - never the shared admin-core).
	 *
	 * @param string $hook_suffix Admin page hook suffix.
	 */
	public function enqueue_assets( string $hook_suffix ) {
		if ( ! self::is_page_screen( $hook_suffix ) || ! file_exists( Sports_Leagues::dir( 'admin/js/app/sp-import.min.js' ) ) ) {
			return;
		}

		if ( ! wp_script_is( 'vuejs-sl-3', 'registered' ) ) {
			wp_register_script( 'vuejs-sl-3', Sports_Leagues::url( 'vendor/vuejs/vue.runtime.global.prod.min.js' ), [], Sports_Leagues::VERSION, false );
		}

		wp_enqueue_script( self::SCRIPT_HANDLE, Sports_Leagues::url( 'admin/js/app/sp-import.min.js' ), [ 'vuejs-sl-3', 'wp-i18n' ], Sports_Leagues::VERSION, true );
		wp_set_script_translations( self::SCRIPT_HANDLE, 'sports-leagues', Sports_Leagues::dir( 'languages' ) );
		wp_add_inline_script( self::SCRIPT_HANDLE, 'window._slSpImport = ' . wp_json_encode( self::get_page_data() ) . ';', 'before' );

		if ( file_exists( Sports_Leagues::dir( 'admin/js/app/sp-import.min.css' ) ) ) {
			wp_enqueue_style( self::SCRIPT_HANDLE, Sports_Leagues::url( 'admin/js/app/sp-import.min.css' ), [], Sports_Leagues::VERSION );
		}
	}

	/**
	 * Data for the Vue app (`window._slSpImport`).
	 *
	 * @return array
	 */
	public static function get_page_data(): array {
		return [
			'rest_root'           => esc_url_raw( rest_url() ),
			'rest_nonce'          => wp_create_nonce( 'wp_rest' ),
			'active_season_unset' => ! Sports_Leagues_Options::get_value( 'active_season' ),
			'deactivate_url'      => self::get_deactivate_url(),
			'tournaments_url'     => admin_url( 'edit.php?post_type=sl_tournament' ),
			'sport_setup_url'     => admin_url( 'admin.php?page=sl-configurator' ),
			'edit_url'            => admin_url( 'post.php?action=edit&post=' ),
			'docs_url'            => Sports_Leagues_Docs::url( 'sportspress-import' ),
			'steps'               => Sports_Leagues_SP_Writer::STEPS,
			// Last Import's Verify line: the stored summary of the current run's check (null = not checked yet).
			'verify_last'         => Sports_Leagues_SP_Verify::get_last(),
			// The report holds slugs and keys only: the Check's sport line and Sport Setup rows show these names.
			'sports'              => array_map( fn( $title ) => wp_specialchars_decode( $title, ENT_QUOTES ), wp_list_pluck( Sports_Leagues_Config::get_sports_available(), 'title', 'slug' ) ),
			'columns'             => array_map( fn( $column ) => wp_specialchars_decode( $column['name'], ENT_QUOTES ), sports_leagues()->config->get_standing_config() ),
		];
	}

	/**
	 * WordPress's own nonce'd deactivate URL for the active SportsPress plugin (free or Pro), '' when none is active.
	 *
	 * @return string
	 */
	public static function get_deactivate_url(): string {
		// is_plugin_active()'s own check, without loading wp-admin/includes/plugin.php (REST and front-end requests).
		$active = (array) get_option( 'active_plugins', [] );

		if ( is_multisite() ) {
			$active = array_merge( $active, array_keys( (array) get_site_option( 'active_sitewide_plugins', [] ) ) );
		}

		foreach ( self::SP_BASENAMES as $basename ) {
			if ( in_array( $basename, $active, true ) ) {
				// Not wp_nonce_url(): it HTML-escapes the `&`s, and this URL is bound to an href by Vue.
				return add_query_arg(
					[
						'action'   => 'deactivate',
						'plugin'   => rawurlencode( $basename ),
						'_wpnonce' => wp_create_nonce( 'deactivate-plugin_' . $basename ),
					],
					admin_url( 'plugins.php' )
				);
			}
		}

		return '';
	}

	/**
	 * Whether the notice shows on a screen: Dashboard, Plugins, Sports Leagues screens (SL post types, `sports-leagues`
	 * pages) - never the wizard page itself.
	 *
	 * @param WP_Screen|null $screen Screen.
	 *
	 * @return bool
	 */
	public static function is_notice_screen( $screen ): bool {
		if ( ! $screen instanceof WP_Screen ) {
			return false;
		}

		if ( in_array( $screen->id, [ 'dashboard', 'plugins' ], true ) ) {
			return true;
		}

		if ( self::is_page_screen( $screen->id ) ) {
			return false;
		}

		return str_starts_with( (string) $screen->post_type, 'sl_' ) || str_contains( $screen->id, 'sports-leagues' );
	}

	/**
	 * One-time notice: SportsPress data found, no import yet. Dismissed per user (REST `dismiss-notice`, nonce +
	 * `manage_options`).
	 */
	public function render_notice() {
		if ( ! current_user_can( 'manage_options' ) || get_user_meta( get_current_user_id(), self::NOTICE_META, true ) ) {
			return;
		}

		if ( ! self::is_notice_screen( get_current_screen() ) || ! $this->has_data() || $this->has_log() ) {
			return;
		}

		$url = menu_page_url( self::MENU_SLUG, false );

		if ( ! $url ) {
			return;
		}

		// Dashboard + Plugins load no SL admin CSS - the card styles travel with the notice.
		?>
		<style>
			.sl-sp-import-notice.notice { display: flex; gap: 12px; align-items: flex-start; padding: 12px 38px 12px 16px; background: #f0f6fc; border-left-color: #2271b1; }
			.sl-sp-import-notice__icon.dashicons { flex: none; width: 32px; height: 32px; font-size: 32px; color: #2271b1; }
			.sl-sp-import-notice__title { font-size: 15px; font-weight: 600; }
			.sl-sp-import-notice__actions { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; }
		</style>
		<div class="notice notice-info is-dismissible sl-sp-import-notice">
			<span class="dashicons dashicons-migrate sl-sp-import-notice__icon" aria-hidden="true"></span>
			<div>
				<p class="sl-sp-import-notice__title"><?php echo esc_html__( 'Move your SportsPress site into Sports Leagues', 'sports-leagues' ); ?></p>
				<p><?php echo esc_html__( 'Teams, players, tournaments, games and box scores come over in a few clicks. SportsPress keeps its data.', 'sports-leagues' ); ?></p>
				<p class="sl-sp-import-notice__actions">
					<a class="button button-primary" href="<?php echo esc_url( $url ); ?>"><?php echo esc_html__( 'Import from SportsPress', 'sports-leagues' ); ?></a>
					<button type="button" class="button-link sl-sp-import-notice__later"><?php echo esc_html__( 'Not now', 'sports-leagues' ); ?></button>
				</p>
			</div>
		</div>
		<?php
		// WP's dismiss button only hides the notice - store the dismissal for this user. "Not now" = the same dismiss.
		?>
		<script>
			document.addEventListener( 'click', function ( e ) {
				var later = e.target.closest( '.sl-sp-import-notice__later' );

				if ( later ) {
					var dismiss = later.closest( '.sl-sp-import-notice' ).querySelector( '.notice-dismiss' );

					if ( dismiss ) {
						dismiss.click();
					}

					return;
				}

				if ( e.target.closest( '.sl-sp-import-notice .notice-dismiss' ) ) {
					fetch( <?php echo wp_json_encode( esc_url_raw( rest_url( self::REST_NAMESPACE . '/sp-import/dismiss-notice' ) ) ); ?>, {
						method: 'POST',
						credentials: 'same-origin',
						headers: { 'X-WP-Nonce': <?php echo wp_json_encode( wp_create_nonce( 'wp_rest' ) ); ?> }
					} );
				}
			} );
		</script>
		<?php
	}

	/*
	|--------------------------------------------------------------------------
	| REST
	|--------------------------------------------------------------------------
	*/

	/**
	 * REST routes.
	 */
	public function register_routes() {
		foreach ( [ 'report' => 'get_report', 'progress' => 'get_progress', 'verify' => 'get_verify' ] as $route => $callback ) {
			register_rest_route(
				self::REST_NAMESPACE,
				'/sp-import/' . $route,
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, $callback ],
					'permission_callback' => [ $this, 'permissions_check' ],
				]
			);
		}

		register_rest_route(
			self::REST_NAMESPACE,
			'/sp-import/start',
			[
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => [ $this, 'start_run' ],
				'permission_callback' => [ $this, 'permissions_check' ],
				'args'                => [
					'include_sample'     => [
						'type'    => 'boolean',
						'default' => false,
					],
					'official_birthdays' => [
						'type'    => 'boolean',
						'default' => false,
					],
					// On by default (owner, 9c.3c pick 6) - FL's is off.
					'orphan_events'      => [
						'type'    => 'boolean',
						'default' => true,
					],
				],
			]
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/sp-import/step',
			[
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => [ $this, 'run_step' ],
				'permission_callback' => [ $this, 'permissions_check' ],
				'args'                => [
					'step'   => [
						'type'     => 'string',
						'enum'     => Sports_Leagues_SP_Writer::STEPS,
						'required' => true,
					],
					'cursor' => [
						'type'    => 'integer',
						'minimum' => 0,
						'default' => 0,
					],
				],
			]
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/sp-import/dismiss-notice',
			[
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => [ $this, 'dismiss_notice' ],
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

		return new WP_Error(
			'rest_forbidden',
			__( 'Sorry, you are not allowed to do that.', 'sports-leagues' ),
			[ 'status' => rest_authorization_required_code() ]
		);
	}

	/**
	 * Dry-run report + the read-only mapping (reads only).
	 *
	 * @return WP_REST_Response
	 */
	public function get_report() {
		$reader  = new Sports_Leagues_SP_Reader();
		$mapping = new Sports_Leagues_SP_Mapping( $reader );
		$writer  = new Sports_Leagues_SP_Writer( $mapping );
		$report  = $reader->get_report();
		$summary = $mapping->get_summary();
		$stats   = $mapping->get_stat_plan();

		return rest_ensure_response(
			[
				'report'   => $report,
				'text'     => $reader->format_report( $report, $mapping->get_report_lines() ),
				'labels'   => $reader->get_flag_labels(),
				'groups'   => Sports_Leagues_SP_Reader::get_flag_groups(),
				'hints'    => $reader->get_flag_hints(),
				'examples' => $this->get_example_names( $report['flags'] ),
				'mapping'  => [
					'sport'         => $reader->get_sport(),
					'stop'          => $writer->get_sport_stop(),
					'setup'         => $mapping->get_setup_check(),
					'points'        => $mapping->get_points(),
					'positions'     => $mapping->get_position_map(),
					'stats'         => $stats,
					'ranking'       => $mapping->get_ranking_rules(),
					'plan'          => $this->get_plan_counts( $mapping->get_pair_plan() ),
					'summary'       => $summary,
					'flag_labels'   => Sports_Leagues_SP_Mapping::get_flag_labels(),
					'flag_examples' => $this->get_example_names( $summary['flags'] ),
					'stat_skipped'  => $this->get_labels( array_column( $stats['skipped'], 'reason' ), 'skip' ),
				],
			]
		);
	}

	/**
	 * Tile counts of the tournament plan.
	 *
	 * @param array $plan Sports_Leagues_SP_Mapping::get_pair_plan().
	 *
	 * @return array {tournaments, stages, standings, game_days, tables_unused, left_out}
	 */
	private function get_plan_counts( array $plan ): array {
		$out = [
			'tournaments'   => count( $plan['pairs'] ),
			'stages'        => 0,
			'standings'     => 0,
			'game_days'     => 0,
			'tables_unused' => count( $plan['tables_unused'] ),
			'left_out'      => (int) $plan['left_out'],
		];

		foreach ( $plan['pairs'] as $pair ) {
			$out['stages']    += count( $pair['stages'] );
			$out['standings'] += count( array_filter( $pair['stages'], fn( $stage ) => ! empty( $stage['standing'] ) ) );
			$out['game_days'] += $pair['game_day'] ? 1 : 0;
		}

		return $out;
	}

	/**
	 * Report examples as names: post IDs -> titles, ID lists (possible duplicates) -> "Name + Name", `league:season`
	 * term ID pairs -> term names, anything else (slugs, "a / b") as it is. SportsPress may be inactive, so names come
	 * from raw SQL, never SportsPress.
	 *
	 * @param array $flags Flags: key => {count, examples}.
	 *
	 * @return array flag => string[]
	 */
	private function get_example_names( array $flags ): array {
		global $wpdb;

		$post_ids = [];
		$term_ids = [];

		foreach ( $flags as $flag ) {
			foreach ( (array) ( $flag['examples'] ?? [] ) as $example ) {
				if ( is_int( $example ) ) {
					$post_ids[] = $example;
				} elseif ( is_array( $example ) && array_filter( $example, 'is_int' ) === $example ) {
					$post_ids = array_merge( $post_ids, $example );
				} elseif ( is_string( $example ) && preg_match( '/^(\d+):(\d+)$/', $example, $m ) ) {
					$term_ids[] = (int) $m[1];
					$term_ids[] = (int) $m[2];
				}
			}
		}

		$titles   = [];
		$terms    = [];
		$post_ids = array_values( array_unique( array_filter( $post_ids ) ) );
		$term_ids = array_values( array_unique( array_filter( $term_ids ) ) );

		if ( $post_ids ) {
			$ph   = implode( ',', array_fill( 0, count( $post_ids ), '%d' ) );
			$rows = $wpdb->get_results( $wpdb->prepare( "SELECT ID, post_title FROM $wpdb->posts WHERE ID IN ($ph)", $post_ids ), ARRAY_A ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare

			$titles = array_column( $rows, 'post_title', 'ID' );
		}

		if ( $term_ids ) {
			$ph   = implode( ',', array_fill( 0, count( $term_ids ), '%d' ) );
			$rows = $wpdb->get_results( $wpdb->prepare( "SELECT term_id, name FROM $wpdb->terms WHERE term_id IN ($ph)", $term_ids ), ARRAY_A ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare

			$terms = array_column( $rows, 'name', 'term_id' );
		}

		$title = function ( int $id ) use ( $titles ): string {
			$name = trim( wp_specialchars_decode( (string) ( $titles[ $id ] ?? '' ), ENT_QUOTES ) );

			return '' === $name ? '#' . $id : $name;
		};

		$out = [];

		foreach ( $flags as $key => $flag ) {
			$out[ $key ] = [];

			foreach ( (array) ( $flag['examples'] ?? [] ) as $example ) {
				if ( is_int( $example ) ) {
					$out[ $key ][] = $title( $example );
				} elseif ( is_array( $example ) && array_filter( $example, 'is_int' ) === $example ) {
					$out[ $key ][] = implode( ' + ', array_map( $title, $example ) );
				} elseif ( is_array( $example ) ) {
					$out[ $key ][] = implode( ', ', array_map( 'strval', $example ) );
				} elseif ( is_string( $example ) && preg_match( '/^(\d+):(\d+)$/', $example, $m ) ) {
					$out[ $key ][] = ( $terms[ (int) $m[1] ] ?? '#' . $m[1] ) . ' ' . ( $terms[ (int) $m[2] ] ?? '#' . $m[2] );
				} else {
					$out[ $key ][] = (string) $example;
				}
			}
		}

		return $out;
	}

	/**
	 * Labels of logged keys (Sports_Leagues_SP_Writer::get_label()); a key with no label maps to itself.
	 *
	 * @param string[] $keys Keys.
	 * @param string   $type skip|note.
	 *
	 * @return array key => label
	 */
	private function get_labels( array $keys, string $type ): array {
		$out = [];

		foreach ( array_unique( array_map( 'strval', $keys ) ) as $key ) {
			$label       = Sports_Leagues_SP_Writer::get_label( $key, $type );
			$out[ $key ] = '' === $label ? $key : $label;
		}

		return $out;
	}

	/**
	 * Run state + the run report with labels for every skip reason, note kind and ranking reason it holds.
	 *
	 * @return WP_REST_Response
	 */
	public function get_progress() {
		$writer = new Sports_Leagues_SP_Writer();
		$report = $writer->get_report();
		$skip   = array_values( $report['ranking']['skipped'] );
		$notes  = [];

		foreach ( $report['steps'] as $step ) {
			$skip  = array_merge( $skip, array_keys( $step['skip_reasons'] ) );
			$notes = array_merge( $notes, array_keys( $step['notes'] ) );
		}

		return rest_ensure_response(
			$writer->get_progress() + [
				'report' => $report,
				'labels' => [
					'skip_reasons' => $this->get_labels( $skip, 'skip' ),
					'notes'        => $this->get_labels( $notes, 'note' ),
				],
			]
		);
	}

	/**
	 * Verify (9c.7a): SportsPress read again and compared with what SL holds; the summary is stored for the Last
	 * Import box. Labels for every skip reason and standing reason the result holds, names for every key and SL ID.
	 *
	 * @return WP_REST_Response
	 */
	public function get_verify() {
		// One request reads every event + standing: 164 MB peak on the largest fixture (ghtbl, 9c.7b). A REST request
		// doesn't get wp-admin's raise, so ask for the same one (WP_MAX_MEMORY_LIMIT, where the host allows it).
		wp_raise_memory_limit( 'admin' );

		$verify = new Sports_Leagues_SP_Verify();
		$result = $verify->run_and_store();

		if ( empty( $result['ran'] ) ) {
			return rest_ensure_response( $result );
		}

		$keys = [];

		foreach ( $result['skipped'] as $reasons ) {
			$keys = array_merge( $keys, array_map( 'strval', array_keys( $reasons ) ) );
		}

		foreach ( $result['counts'] as $count ) {
			$keys = array_merge( $keys, array_map( 'strval', array_keys( $count['reasons'] ) ) );
		}

		foreach ( $result['standings']['examples'] as $example ) {
			$keys = array_merge( $keys, $example['table_reasons'] );

			foreach ( $example['rows'] as $row ) {
				$keys = array_merge( $keys, array_column( $row['reasons'], 'flag' ) );
			}
		}

		$labels = [];

		foreach ( array_unique( $keys ) as $key ) {
			$label          = Sports_Leagues_SP_Verify::get_label( $key );
			$labels[ $key ] = '' === $label ? $key : $label;
		}

		return rest_ensure_response(
			$result + [
				'text'   => $verify->format(),
				'labels' => $labels,
				'names'  => $verify->get_names(),
			]
		);
	}

	/**
	 * Refusal for a SportsPress sport Sports Leagues doesn't take, null when the import can run.
	 *
	 * @param Sports_Leagues_SP_Writer $writer Writer.
	 *
	 * @return WP_Error|null
	 */
	private function get_sport_error( Sports_Leagues_SP_Writer $writer ): ?WP_Error {
		$stop = $writer->get_sport_stop();

		if ( '' === $stop ) {
			return null;
		}

		return new WP_Error(
			'sl_sp_import_wrong_sport',
			'fl' === $stop
				? __( 'This SportsPress site is football (soccer). Use the Football Leagues importer for it.', 'sports-leagues' )
				: __( 'This SportsPress site is a player vs player sport. Sports Leagues has no player vs player sports.', 'sports-leagues' ),
			[
				'status' => 409,
				'stop'   => $stop,
			]
		);
	}

	/**
	 * Start a new run.
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response|WP_Error
	 */
	public function start_run( WP_REST_Request $request ) {
		$writer = new Sports_Leagues_SP_Writer();
		$error  = $this->get_sport_error( $writer );

		if ( $error ) {
			return $error;
		}

		// Extension switches (`sports-leagues/sp_import/options`) ride along; the batch size is not a request option.
		$options = array_merge(
			(array) $request->get_params(),
			[
				'include_sample'     => (bool) $request->get_param( 'include_sample' ),
				'official_birthdays' => (bool) $request->get_param( 'official_birthdays' ),
				'orphan_events'      => (bool) $request->get_param( 'orphan_events' ),
			]
		);

		unset( $options['batch'] );

		$writer->start_run( $options );

		return rest_ensure_response( $writer->get_progress() );
	}

	/**
	 * One batch of one step.
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response|WP_Error
	 */
	public function run_step( WP_REST_Request $request ) {
		$writer = new Sports_Leagues_SP_Writer();
		$error  = $this->get_sport_error( $writer );

		if ( $error ) {
			return $error;
		}

		$result = $writer->run_step( (string) $request->get_param( 'step' ), (int) $request->get_param( 'cursor' ) );

		return rest_ensure_response( $result + [ 'progress' => $writer->get_progress() ] );
	}

	/**
	 * Hide the one-time notice for the current user.
	 *
	 * @return WP_REST_Response
	 */
	public function dismiss_notice() {
		update_user_meta( get_current_user_id(), self::NOTICE_META, 1 );

		return rest_ensure_response( [ 'dismissed' => true ] );
	}
}
