<?php
/**
 * The Template for displaying Team >> Header Section.
 *
 * The team band ( boards 21 / 25, team/team-band.php ), then the `sports-leagues/tmpl-team/after_header` row
 * ( Premium: Trophies + Game calendar, board 21q ) and the page's season pills.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-header.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.1.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Parse template data
$data = (object) wp_parse_args(
	$data,
	[
		'team_id'       => '',
		'season_id'     => '',
		'show_selector' => true,
	]
);

$team_post = get_post( $data->team_id );
$sl_band   = Sports_Leagues_Team_Header::get_data( absint( $data->team_id ) );

if ( empty( $sl_band ) ) {
	return;
}

/**
 * Hook: sports-leagues/tmpl-team/before_header
 *
 * @param object $data
 *
 * @since 0.1.0
 */
do_action( 'sports-leagues/tmpl-team/before_header', $data );

// The old header table's field hooks print into the band's meta row.
ob_start();

/**
 * Fires before fields in Team header ( 0.15.0: inside the band's meta row ).
 *
 * @param WP_Post $team_post
 * @param object  $data
 *
 * @since 0.1.0
 */
do_action( 'sports-leagues/tmpl-team/fields_top', $team_post, $data );

/**
 * Fires after fields in the Team header ( 0.15.0: inside the band's meta row ).
 *
 * @param WP_Post $team_post
 * @param object  $data
 *
 * @since 0.1.0
 */
do_action( 'sports-leagues/tmpl-team/fields_bottom', $team_post, $data );

$sl_band['meta_html'] = (string) ob_get_clean();
?>
<div class="anwp-section anwp-sl-lb anwp-sl-lb--team team__header-wrap" id="anwp-team-header">
	<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--team_header team__header team-header">
		<?php
		sports_leagues()->load_partial( $sl_band, 'team/team-band' );

		/**
		 * Fires at the bottom of Team header.
		 *
		 * @param WP_Post $team_post
		 * @param object  $data
		 *
		 * @since 0.1.0
		 */
		do_action( 'sports-leagues/tmpl-team/header_bottom', $team_post, $data );
		?>
	</div>
	<?php
	/**
	 * Fires under the team band ( Premium: Trophies + Game calendar ).
	 *
	 * @param object $data Header args ( team_id, season_id ).
	 *
	 * @since 0.15.0
	 */
	do_action( 'sports-leagues/tmpl-team/after_header', $data );

	if ( $data->show_selector ) {
		sports_leagues()->load_partial(
			[
				'selector_context' => 'team',
				'selector_id'      => $data->team_id,
				'season_id'        => $data->season_id,
			],
			'general/season-pills'
		);
	}
	?>
</div>
