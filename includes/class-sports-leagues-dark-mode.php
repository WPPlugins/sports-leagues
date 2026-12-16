<?php
/**
 * Dark mode of the classic output - the dark values of the --sl-* ground tokens.
 *
 * Plugin dark-mode contract shared by the AnWP plugins (AnWP Grandstand plan
 * `2026-11-plugin-dark-mode`, C1-C7):
 * - the component rules read `var(--sl-*, <literal>)`; SL declares no light value, so a site
 *   without dark output keeps each rule's own colour;
 * - this class prints the dark values, inline after the core stylesheet ( no extra request ),
 *   keyed on the theme's colour switch ( `data-anwp-color-mode` on <html>, printed by AnWP
 *   g-blocks only when a theme offers dark mode );
 * - one setting, Appearance › Style › Dark mode: Auto ( follow the site switch, default ) /
 *   Always light ( nothing printed ) / Always dark ( the same values on :root ).
 *
 * The tokens are grounds only: SL text takes the theme's ink, which is light on a dark page.
 * Premium's Layout Builder 2 dark map follows the same setting ( Sports_Leagues_Premium_LB_Styles ).
 *
 * Don't rename this class: AnWP Grandstand detects SL's dark output by class_exists() on it
 * ( AnWP_Grandstand_Dark_Mode::PLUGINS ) and otherwise lists SL as "stays light".
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

defined( 'ABSPATH' ) || exit;

class Sports_Leagues_Dark_Mode {

	/**
	 * Setting values: auto ( the site switch ) / light ( no dark block ) / dark ( always ).
	 *
	 * @var string[]
	 */
	const MODES = [ 'auto', 'light', 'dark' ];

	/**
	 * Dark values of the ground tokens, aligned with Layout Builder 2's dark map ( surface #161a22,
	 * surface-alt #1e222c, tint #262b37, border #2e3442 ).
	 *
	 * contrast.js on every ground: Grandstand dark ink #f1f2f4 10.73:1 or more, its muted #a5abb8
	 * 5.22:1, `ink-strong` 9.91:1, `ink-muted` 5.07:1 ( the lowest pair: on primary-light ); on the
	 * Grandstand page ( #16181d / #1f2229 ) ink-muted reads 6.71:1. The tinted grounds keep their hue at a low
	 * lightness, so a success / danger / warning row still reads as one.
	 *
	 * `line` ( grid lines of Tabulator, the team calendar and the team bars, also read by AnWP g-blocks'
	 * table + team-bar skin ) is decorative: 1.40:1 on bg-white, like Layout Builder 2's border.
	 * `ink-faint` = the team calendar's other-month days, faint on purpose ( 3.07:1 on bg-light; the
	 * light vendor colour reads 1.66:1 ).
	 * `invert` = a filter, not a colour: it turns the default player photo into a dark avatar ( #1f1f1f, figure
	 * #6c6c6c ) and the black X mark into #e0e0e0 ( 12.05:1 on bg-light ).
	 *
	 * @var array
	 */
	const DARK_TOKENS = [
		'--sl-bg-white'            => '#161a22',
		'--sl-bg-light'            => '#1e222c',
		'--sl-bg-gray-light'       => '#262b37',
		'--sl-bg-gray'             => '#2e3442',
		'--sl-bg-secondary-light'  => '#2e3442',
		'--sl-bg-primary-light'    => '#23365a',
		'--sl-bg-primary-lightest' => '#1a2638',
		'--sl-bg-success-light'    => '#1e3a2a',
		'--sl-bg-success-lightest' => '#19291f',
		'--sl-bg-info-light'       => '#173a40',
		'--sl-bg-warning-light'    => '#3d3418',
		'--sl-bg-danger-light'     => '#3d1f22',
		'--sl-ink-strong'          => '#e7e9f0',
		'--sl-ink-muted'           => '#a3a8b8',
		'--sl-line'                => '#2e3442',
		'--sl-ink-faint'           => '#666d7e',
		'--sl-invert'              => 'invert(.88)',
	];

	/**
	 * Attach the dark block to the core stylesheet handle.
	 *
	 * @param string $handle Enqueued core style handle ( LTR or RTL ).
	 *
	 * @return void
	 */
	public static function add_inline_css( string $handle ) {

		$css = self::build_css( self::DARK_TOKENS, self::get_mode() );

		if ( '' !== $css ) {
			wp_add_inline_style( $handle, $css );
		}
	}

	/**
	 * The saved mode.
	 *
	 * @return string auto / light / dark.
	 */
	public static function get_mode(): string {

		$mode = Sports_Leagues_Customizer::get_value( 'general', 'dark_mode', 'auto' );

		/**
		 * Filter the dark mode of the plugin output ( classic and Layout Builder 2 ).
		 *
		 * @since 0.15.0
		 *
		 * @param string $mode auto ( follow the site switch ) / light / dark.
		 */
		$mode = apply_filters( 'sports-leagues/dark_mode', $mode );

		return in_array( $mode, self::MODES, true ) ? $mode : 'auto';
	}

	/**
	 * Dark token block for a mode.
	 *
	 * @param array  $tokens Custom property => value.
	 * @param string $mode   auto / light / dark.
	 *
	 * @return string '' in Always light or with no tokens.
	 */
	public static function build_css( array $tokens, string $mode ): string {

		if ( 'light' === $mode || ! $tokens ) {
			return '';
		}

		$declarations = '';

		foreach ( $tokens as $name => $value ) {
			$declarations .= $name . ':' . $value . ';';
		}

		if ( 'dark' === $mode ) {
			return ':root{' . $declarations . '}';
		}

		return ':root[data-anwp-color-mode="dark"]{' . $declarations . '}'
			. '@media (prefers-color-scheme:dark){:root[data-anwp-color-mode="system"]{' . $declarations . '}}';
	}

	/**
	 * Whether the site offers its visitors a dark mode switch ( AnWP g-blocks, turned on by a theme ).
	 *
	 * @return bool
	 */
	public static function is_site_switch_on(): bool {
		return class_exists( 'AnWP_G_Blocks_Color_Mode' ) && AnWP_G_Blocks_Color_Mode::is_enabled();
	}
}
