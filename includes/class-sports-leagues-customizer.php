<?php
/**
 * Sports Leagues :: Customizer.
 *
 * @package Sports_Leagues
 */

class Sports_Leagues_Customizer {

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 */
	protected $plugin = null;

	/**
	 * Constructor.
	 * Register Custom Post Types.
	 *
	 * See documentation in CPT_Core, and in wp-includes/post.php.
	 *
	 * @param  Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;

		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 */
	public function hooks() {
		// The Customizer panel is retired (0.15.0 5c.2c): Settings writes the same `anwp-sl-customizer` row.

		// phpcs:ignore WordPress.Security.NonceVerification
		if ( defined( 'SOCSS_VERSION' ) && ! is_admin() && isset( $_GET['so_css_preview'] ) && 'no' !== get_option( 'anwp_sl_customizer_mode' ) ) {
			add_filter( 'wp_enqueue_scripts', [ $this, 'enqueue_so_css_inspector_scripts' ], 20, 1 );
		}
	}

	/**
	 * @return void
	 */
	public function enqueue_so_css_inspector_scripts() {
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			return;
		}

		wp_deregister_script( 'siteorigin-css-inspector' );

		wp_enqueue_script(
			'siteorigin-css-inspector',
			Sports_Leagues::url( 'includes/customizer/so-css-inspector-mod.min.js' ),
			[
				'jquery',
				'underscore',
				'backbone',
			],
			'1.5.1',
			true
		);

		wp_localize_script( 'siteorigin-css-inspector', 'socssOptions', array() );

		$plugin_customizer_classes = [
			'game-header',
			'game-header__top',
			'game-header__kickoff',
			'game-header__team-wrapper',
			'game-header__team-logo',
			'game-header__team',
			'game-header__team-link',
			'game-header__scores-number',
			'game-header__events',
			'game-header__finished-label',
			'game-header__footer',
			'player-header',
			'player-header__logo-wrapper',
			'player-header__logo',
			'player-header__options',
			'player-header__option-title',
			'player-header__option-value',
			'player-description',
			'player-gallery',
			'player-gallery__notes',
			'staff-header',
			'staff-header__logo-wrapper',
			'staff-header__logo',
			'staff-header__options',
			'staff-header__option-title',
			'staff-header__option-value',
			'team-header',
			'team-header__logo-wrapper',
			'team-header__logo',
			'team-header__options',
			'team-header__option-title',
			'team-header__option-value',
			'team-description',
			'anwp-sl-nodata',
			'anwp-block-header',
			'anwp-block-subheader',
			'team-gallery',
			'team-gallery__notes',
			'team__team-players-stats',
			'anwp-sl-season-selector',
			'anwp-season-dropdown',
			'team__roster',
			'team-roster',
			'team-roster__th-wrapper',
			'team-roster__th-number',
			'team-roster__th',
			'team-roster__number',
			'team-roster__photo',
			'team-roster__player',
			'team-roster__role',
			'team-roster__age-label',
			'team-roster__age',
			'team-roster__age-text',
			'team-roster__nationality',
			'team-roster-grid',
			'team-roster-grid__header',
			'team-roster-grid__block',
			'team-roster-grid__photo-wrapper',
			'team-roster-grid__photo',
			'team-roster-grid__player-number',
			'team-roster-grid__player-content',
			'team-roster-grid__status-badge',
			'team-roster-grid__name',
			'team-roster-grid__player-param',
			'team-roster-grid__player-param-title',
			'team-roster-grid__player-param-value',
			'team-roster-grid__role',
			'team-roster-grid__age',
			'team-roster-grid__nationality',
			'anwp-stats-table',
			'game-widget',
			'game-widget__venue',
			'game-widget__tournament',
			'game-widget__teams',
			'game-widget__team',
			'game-widget__team-title',
			'game-widget__team-logo',
			'anwp-game-preview-link',
			'anwp-sl-game-countdown__inner',
			'anwp-sl-game-countdown',
			'anwp-sl-game-countdown__item',
			'anwp-sl-game-countdown__label',
			'anwp-sl-game-countdown__value',
			'anwp-sl-game-countdown__separator',
		];

		$plugin_customizer_classes = apply_filters( 'sports-leagues/customizer/plugin-classes', $plugin_customizer_classes );

		wp_localize_script( 'siteorigin-css-inspector', '_AnWP_CSS_Classes', $plugin_customizer_classes );
		wp_localize_script(
			'siteorigin-css-inspector',
			'_AnWP_SOCSS_Mode',
			[
				'admin_url' => esc_url_raw( Sports_Leagues_Settings_Page::get_url( 'appearance' ) ),
				'active'    => true,
			]
		);
	}

	/**
	 * Get Customizer CSS
	 *
	 * @return string
	 * @since 0.11.0
	 */
	public function get_customizer_css() {

		$output_css = '';

		$plugin_options = get_option( 'anwp-sl-customizer' );

		if ( empty( $plugin_options ) ) {
			return '';
		}

		/*
		|--------------------------------------------------------------------
		| Load colors
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $plugin_options['colors']['border-light'] ) && '#ced4da' !== $plugin_options['colors']['border-light'] ) {
			$output_css .= sprintf( '.anwp-border-light, .anwp-block-header {border-color: %s !important;}', esc_attr( $plugin_options['colors']['border-light'] ) );
			$output_css .= sprintf( '.anwp-b-wrap .table-bordered, .anwp-b-wrap .table-bordered th, .anwp-b-wrap .table-bordered td {border-color: %s !important;}', esc_attr( $plugin_options['colors']['border-light'] ) );
		}

		if ( ! empty( $plugin_options['colors']['bg-light'] ) && '#f8f9fa' !== $plugin_options['colors']['bg-light'] ) {
			// Through the token, so dark mode ( Sports_Leagues_Dark_Mode ) still replaces the light colour.
			$output_css .= sprintf( '.anwp-bg-light {background-color: var(--sl-bg-light, %s) !important;}', esc_attr( $plugin_options['colors']['bg-light'] ) );
		}

		if ( ! empty( $plugin_options['colors']['bg-secondary'] ) && '#6c757d' !== $plugin_options['colors']['bg-secondary'] ) {
			$output_css .= sprintf( '.anwp-bg-secondary {background-color: %s !important;}', esc_attr( $plugin_options['colors']['bg-secondary'] ) );
		}

		if ( ! empty( $plugin_options['colors']['hover-bg'] ) && '#f0f6f1' !== $plugin_options['colors']['hover-bg'] ) {
			$output_css .= sprintf( '.anwp-sl-hover:hover, .anwp-sl-hover:hover .anwp-bg-light {background-color: var(--sl-bg-success-lightest, %s) !important;}', esc_attr( $plugin_options['colors']['hover-bg'] ) );
		}

		return $output_css;
	}

	/**
	 * Get Customizer saved option
	 *
	 * @param string $section
	 * @param string $key
	 * @param mixed  $default
	 *
	 * @return mixed
	 */
	public static function get_value( $section, $key, $default = '' ) {

		static $customizer_options = null;

		if ( null === $customizer_options ) {
			$customizer_options = get_option( 'anwp-sl-customizer' );
		}

		if ( empty( $customizer_options ) || empty( $section ) || empty( $key ) ) {
			return $default;
		}

		if ( ']' === mb_substr( $key, -1 ) ) {
			$array_parsed = explode( '[', trim( $key, ']' ) );

			if ( empty( $customizer_options[ $section ] ) || ! isset( $customizer_options[ $section ][ $array_parsed[0] ] ) || empty( $array_parsed[1] ) || ! isset( $customizer_options[ $section ][ $array_parsed[0] ][ $array_parsed[1] ] ) ) {
				return $default;
			}

			return $customizer_options[ $section ][ $array_parsed[0] ][ $array_parsed[1] ];

		} else {
			if ( empty( $customizer_options[ $section ] ) || ! isset( $customizer_options[ $section ][ $key ] ) ) {
				return $default;
			}
		}

		return $customizer_options[ $section ][ $key ];
	}
}
