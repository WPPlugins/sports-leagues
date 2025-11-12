<?php
/**
 * Sports Leagues :: Shortcode > Roster.
 *
 * @since   0.14.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Shortcode_Roster {

	private string $shortcode = 'sl-roster';

	/**
	 * Constructor.
	 */
	public function __construct() {

		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 */
	public function hooks() {
		add_action( 'init', [ $this, 'shortcode_init' ] );
	}

	/**
	 * Add shortcode.
	 */
	public function shortcode_init() {
		add_shortcode( $this->shortcode, [ $this, 'render_shortcode' ] );
	}

	/**
	 * Rendering shortcode.
	 *
	 * @param $atts
	 *
	 * @return string
	 */
	public function render_shortcode( $atts ): string {

		$defaults = [
			'title'     => '',
			'season_id' => '',
			'team_id'   => '',
			'layout'    => '',
			'header'    => false,
		];

		// Parse defaults and create a shortcode.
		$atts = shortcode_atts( $defaults, (array) $atts, $this->shortcode );

		return sports_leagues()->template->shortcode_loader( 'roster', $atts );
	}
}

// Bump
new Sports_Leagues_Shortcode_Roster();
