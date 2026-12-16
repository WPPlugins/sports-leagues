<?php
/**
 * Sports Leagues :: Block > Teams
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Block_Teams {

	/**
	 * Constructor.
	 */
	public function __construct() {
		add_action( 'init', [ $this, 'register_blocks' ] );
	}

	/**
	 * Register blocks.
	 */
	public function register_blocks() {
		register_block_type(
			Sports_Leagues::dir( 'gutenberg/blocks/teams' ),
			[
				'title'           => 'SL Teams',
				'render_callback' => [ $this, 'server_side_render' ],
			]
		);
	}

	/**
	 * Register blocks.
	 *
	 * @param array    $attr           the block attributes
	 * @param string   $content        the block content
	 * @param WP_Block $block_instance The instance of the WP_Block class that represents the block being rendered
	 */
	public function server_side_render( $attr, $content, $block_instance ) {

		$attr = wp_parse_args(
			$attr,
			[
				'tournament_id'  => '',
				'stage_id'       => '',
				'logo_size'      => 'big',
				'layout'         => '',
				'show_team_name' => 1,
				'exclude_ids'    => '',
				'include_ids'    => '',
				'team_title'     => '',
				'text_size'      => '',
				'width'          => '50',
			]
		);

		if ( empty( $attr['tournament_id'] ) && empty( $attr['stage_id'] ) && empty( $attr['include_ids'] ) && Sports_Leagues::is_editing_block_on_backend() ) {
			ob_start();
			sports_leagues()->load_partial(
				[
					'no_data_text' => __( 'Please specify Tournament, Stage or Include IDs', 'sports-leagues' ),
				],
				'general/no-data'
			);

			return ob_get_clean();
		}

		$teams_array = [];

		if ( ! empty( $attr['include_ids'] ) ) {
			$teams_array = wp_parse_id_list( $attr['include_ids'] );
		} elseif ( ! empty( $attr['stage_id'] ) ) {
			$teams_array = sports_leagues()->tournament->get_stage_teams( $attr['stage_id'], 'all' );

			// Check exclude ids
			if ( ! empty( $attr['exclude_ids'] ) ) {
				$teams_array = array_diff( $teams_array, wp_parse_id_list( $attr['exclude_ids'] ) );
			}
		} elseif ( ! empty( $attr['tournament_id'] ) ) {
			$tournament_obj = sports_leagues()->tournament->get_tournament( $attr['tournament_id'] );

			if ( ! empty( $tournament_obj->stages ) ) {
				foreach ( $tournament_obj->stages as $stage ) {
					$teams_array = array_merge( $teams_array, sports_leagues()->tournament->get_stage_teams( $stage->id, 'all' ) );
				}

				$teams_array = array_unique( array_map( 'absint', $teams_array ) );
			}

			// Check exclude ids
			if ( ! empty( $attr['exclude_ids'] ) ) {
				$teams_array = array_diff( $teams_array, wp_parse_id_list( $attr['exclude_ids'] ) );
			}
		}

		ob_start();

		if ( empty( $teams_array ) && Sports_Leagues::is_editing_block_on_backend() ) {
			sports_leagues()->load_partial(
				[
					'no_data_text' => __( 'No teams', 'sports-leagues' ),
				],
				'general/no-data'
			);

			return ob_get_clean();
		}

		ob_end_clean();

		// Since 0.15.0 ( step 7.13a ) the [sl-teams] tiles ( templates/shortcode-teams.php ): the block's own markup
		// overlapped its names once the Bootstrap classes were gone and linked a Hidden team to the current page.
		$logo_px = ( absint( $attr['width'] ) ?: 50 ) . 'px';

		return sports_leagues()->template->shortcode_loader(
			'teams',
			[
				'include_ids'    => implode( ',', array_map( 'absint', $teams_array ) ),
				'layout'         => 'list' === $attr['layout'] ? 'list' : '',
				'context'        => 'block',
				'logo_width'     => $logo_px,
				'logo_height'    => $logo_px,
				'show_team_name' => $attr['show_team_name'],
				'name'           => 'title' === $attr['team_title'] ? 'title' : 'abbr',
				'logo_size'      => empty( $attr['logo_size'] ) ? 'small' : 'big',
				'text_size'      => absint( $attr['text_size'] ),
				'class'          => Sports_Leagues::is_editing_block_on_backend() ? 'anwp-sl-disable-link' : '',
			]
		);
	}
}

return new Sports_Leagues_Block_Teams();
