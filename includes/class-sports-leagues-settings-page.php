<?php
/**
 * Sports Leagues :: Settings page.
 *
 * Registers Sports Leagues › Settings (boards 12 / 12b, 0.15.0 Phase 5c), the Vue app that
 * replaces the CMB2 Settings, Text and Premium pages and the Customizer panel. Hands the app
 * its schema, values and REST credentials as `window._slSettings`, and 302-redirects a retired
 * page's slug to its panel.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Settings page controller.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Settings_Page {

	/**
	 * Page slug.
	 *
	 * @var string
	 */
	const SLUG = 'sl-settings';

	/**
	 * Script handle of the app.
	 *
	 * @var string
	 */
	const SCRIPT_HANDLE = 'sl-settings-app';

	/**
	 * Constructor.
	 */
	public function __construct() {
		add_filter( 'sports-leagues/admin/submenu_pages', [ $this, 'add_submenu_page' ] );
		add_filter( 'sports-leagues/admin/plugin_pages', [ $this, 'add_plugin_page' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'enqueue_assets' ] );

		// Fires (wp-admin/includes/menu.php) right before WordPress refuses an unregistered
		// `?page=` slug with a 403 - before admin_init, which would be too late.
		add_action( 'admin_page_access_denied', [ $this, 'redirect_legacy_slugs' ] );

		// WP 7.2+ refuses an unregistered slug with a 404 first and never reaches the hook above.
		add_action( 'wp_admin_page_not_found', [ $this, 'redirect_legacy_slugs' ] );
	}

	/**
	 * Where a retired settings page's slug now opens. Pure, so a scenario can assert it.
	 *
	 * The redirect fires only once a slug is no longer registered: each CMB2 page retires in the
	 * 5c slice that gives its last key a panel (owner, 2026-11-17), and until then it still opens.
	 *
	 * @since 0.15.0
	 *
	 * @param string $page The requested `?page=` value.
	 *
	 * @return string Admin URL, or '' for any other slug.
	 */
	public static function get_legacy_redirect_target( string $page ): string {

		$map = [
			'sports_leagues_settings'        => '',
			'sports_leagues_text'            => 'text',
			'sports_leagues_premium_options' => 'game',
			// The Customize page ( gone in 5.2 ) and the Customizer panel ( retired in 5c.2c ).
			'sl-plugin-customize'            => 'appearance',
		];

		/**
		 * Filters the retired settings slugs: slug => panel key ( '' = the first panel ). A slug
		 * redirects only once nothing registers it.
		 *
		 * @since 0.15.0
		 *
		 * @param array $map Slug => panel key.
		 */
		$map = (array) apply_filters( 'sports-leagues/settings/legacy_slugs', $map );

		if ( ! array_key_exists( $page, $map ) ) {
			return '';
		}

		return self::get_url( $map[ $page ] );
	}

	/**
	 * URL of the Settings page, opened on a panel.
	 *
	 * @since 0.15.0
	 *
	 * @param string $panel Panel key ( `appearance`, `text`, ... ); '' = the first panel.
	 *
	 * @return string
	 */
	public static function get_url( string $panel = '' ): string {
		return admin_url( 'admin.php?page=' . self::SLUG ) . ( $panel ? '#' . $panel : '' );
	}

	/**
	 * 302 a retired settings page's slug to its panel ( temporary: a 301 is cached for good ).
	 *
	 * @since 0.15.0
	 *
	 * @return void
	 */
	public function redirect_legacy_slugs() {

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$page   = isset( $_GET['page'] ) ? sanitize_key( wp_unslash( $_GET['page'] ) ) : '';
		$target = $page ? self::get_legacy_redirect_target( $page ) : '';

		if ( $target ) {
			wp_safe_redirect( $target, 302 );
			exit;
		}
	}

	/**
	 * Register the page under Sports Leagues.
	 *
	 * @param mixed $pages Submenu pages (a filter value).
	 *
	 * @return mixed
	 */
	public function add_submenu_page( $pages ) {
		if ( ! is_array( $pages ) ) {
			return $pages;
		}

		$pages['sl-settings'] = [
			'parent_slug' => 'sports-leagues',
			'page_title'  => esc_html__( 'Settings', 'sports-leagues' ),
			'menu_title'  => esc_html__( 'Settings', 'sports-leagues' ),
			'capability'  => 'manage_options',
			'menu_slug'   => self::SLUG,
			'output_func' => [ $this, 'render_page' ],
		];

		return $pages;
	}

	/**
	 * The shared SL admin styles load on this page too.
	 *
	 * @param mixed $pages Screen IDs (a filter value).
	 *
	 * @return mixed
	 */
	public function add_plugin_page( $pages ) {
		if ( ! is_array( $pages ) ) {
			return $pages;
		}

		$pages[] = Sports_Leagues_Admin_UI::screen_id( self::SLUG );

		return $pages;
	}

	/**
	 * Page output: header + the app's mount point.
	 *
	 * @return void
	 */
	public function render_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		Sports_Leagues::include_file( 'admin/views/settings' );
	}

	/**
	 * The app on its own page (its own bundle).
	 *
	 * @param string $hook_suffix Admin page hook suffix.
	 *
	 * @return void
	 */
	public function enqueue_assets( string $hook_suffix ) {
		if ( ! str_ends_with( $hook_suffix, '_page_' . self::SLUG ) || ! file_exists( Sports_Leagues::dir( 'admin/js/app/settings.min.js' ) ) ) {
			return;
		}

		if ( ! wp_script_is( 'vuejs-sl-3', 'registered' ) ) {
			wp_register_script( 'vuejs-sl-3', Sports_Leagues::url( 'vendor/vuejs/vue.runtime.global.prod.min.js' ), [], Sports_Leagues::VERSION, false );
		}

		wp_enqueue_script( self::SCRIPT_HANDLE, Sports_Leagues::url( 'admin/js/app/settings.min.js' ), [ 'vuejs-sl-3', 'wp-i18n' ], Sports_Leagues::VERSION, true );
		wp_set_script_translations( self::SCRIPT_HANDLE, 'sports-leagues', Sports_Leagues::dir( 'languages' ) );

		// The image fields pick from the media library ( Player and Staff › Photo ).
		wp_enqueue_media();

		// JSON, not wp_localize_script(): it keeps booleans, numbers and nulls. HEX_TAG: stored values (a custom
		// field name another writer saved) can't close the <script> tag.
		wp_add_inline_script( self::SCRIPT_HANDLE, 'window._slSettings = ' . wp_json_encode( self::get_page_data(), JSON_HEX_TAG | JSON_HEX_AMP ) . ';', 'before' );

		if ( file_exists( Sports_Leagues::dir( 'admin/js/app/settings.min.css' ) ) ) {
			wp_enqueue_style( self::SCRIPT_HANDLE, Sports_Leagues::url( 'admin/js/app/settings.min.css' ), [], Sports_Leagues::VERSION );
		}
	}

	/**
	 * Data for the app.
	 *
	 * @since 0.15.0
	 *
	 * @return array
	 */
	public static function get_page_data(): array {

		$schema = Sports_Leagues_Settings_Schema::get();

		return [
			'schema'      => Sports_Leagues_Settings_Schema::get_for_js( $schema ),
			'groups'      => Sports_Leagues_Settings_Schema::get_groups(),
			'values'      => Sports_Leagues_REST_Settings::get_values(),
			'preview'     => self::get_preview_teams(),
			'license'     => Sports_Leagues_REST_Settings::get_license(),
			'archives'    => self::get_archive_samples(),
			'sample'      => Sports_Leagues_REST_Settings::get_sample_game(),
			'dates'       => Sports_Leagues_REST_Settings::format_sample_kickoff(
				(string) Sports_Leagues_Options::get_value( 'custom_game_date_format', '' ),
				(string) Sports_Leagues_Options::get_value( 'custom_game_time_format', '' )
			),
			'movedNotice' => 'yes' === get_option( Sports_Leagues_REST_Settings::MOVED_NOTICE_OPTION ),
			'rest'        => [
				'root'  => esc_url_raw( rest_url() ),
				'nonce' => wp_create_nonce( 'wp_rest' ),
			],
		];
	}

	/**
	 * What the Archives and URLs table shows around each base: the path before it ( the site's
	 * folder + the permalink front ), a real slug of each page type, and whether the site uses
	 * plain links ( then no base applies ).
	 *
	 * @since 0.15.0
	 *
	 * @return array { prefix, trailing, plain, slugs: entity => slug }
	 */
	public static function get_archive_samples(): array {
		global $wpdb, $wp_rewrite;

		$slugs = [];

		foreach ( Sports_Leagues_Settings_Schema::get_archive_entities() as $entity => $meta ) {
			// Top-level posts only: a tournament's stages are its child posts.
			// phpcs:ignore WordPress.DB.DirectDatabaseQuery
			$slugs[ $entity ] = (string) $wpdb->get_var(
				$wpdb->prepare(
					"SELECT post_name FROM {$wpdb->posts} WHERE post_type = %s AND post_status = 'publish' AND post_parent = 0 AND post_name != '' ORDER BY ID DESC LIMIT 1",
					$meta[2]
				)
			);
		}

		$home_path = (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH );

		return [
			// The post types register with `with_front`: a /blog/%postname%/ site puts their bases under /blog/.
			'prefix'   => untrailingslashit( $home_path ) . ( $wp_rewrite ? $wp_rewrite->front : '/' ),
			'trailing' => str_ends_with( (string) get_option( 'permalink_structure' ), '/' ),
			'plain'    => ! $wp_rewrite || ! $wp_rewrite->using_permalinks(),
			'slugs'    => $slugs,
		];
	}

	/**
	 * Up to 4 of the site's teams ( name + logo ) for the Appearance colour preview.
	 *
	 * @since 0.15.0
	 *
	 * @return array
	 */
	public static function get_preview_teams(): array {

		$teams = [];

		foreach ( array_slice( (array) sports_leagues()->team->get_team_objects(), 0, 4 ) as $team ) {
			$teams[] = [
				'name' => (string) $team->title,
				'logo' => (string) ( $team->logo_small ? $team->logo_small : $team->logo ),
			];
		}

		return $teams;
	}
}
