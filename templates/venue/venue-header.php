<?php
/**
 * The Template for displaying Venue >> Header Section.
 *
 * The team band in the hero colour ( board 25 Q5, team/team-band.php, data from
 * Sports_Leagues_Venue_Header::get_data() ): venue facts in the meta row, teams as pills, the photo on the
 * right ( its caption under the band ), then the page's season pills ( only when the venue has games ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/venue/venue-header.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.11.0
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
		'venue_id'      => '',
		'season_id'     => '',
		'show_selector' => true,
	]
);

$sl_band = Sports_Leagues_Venue_Header::get_data( absint( $data->venue_id ) );

if ( empty( $sl_band ) ) {
	return;
}

$venue = get_post( $data->venue_id );

// The old header table's field hooks print into the band's meta row.
ob_start();

/**
 * Hook: sports-leagues/tmpl-venue/fields_top ( 0.15.0: inside the band's meta row ).
 *
 * @since 0.5.2
 *
 * @param WP_Post $venue
 */
do_action( 'sports-leagues/tmpl-venue/fields_top', $venue );

/**
 * Hook: sports-leagues/tmpl-venue/fields_bottom ( 0.15.0: inside the band's meta row ).
 *
 * @since 0.5.2
 *
 * @param WP_Post $venue
 */
do_action( 'sports-leagues/tmpl-venue/fields_bottom', $venue );

$sl_band['meta_html'] = (string) ob_get_clean();

$sl_caption = ! empty( $sl_band['photo_id'] ) ? trim( (string) wp_get_attachment_caption( absint( $sl_band['photo_id'] ) ) ) : '';
?>
<div class="anwp-section anwp-sl-lb anwp-sl-lb--venue venue__header-wrap">
	<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--team_header anwp-sl-lb__block--venue_header venue__header">
		<?php sports_leagues()->load_partial( $sl_band, 'team/team-band' ); ?>

		<?php if ( '' !== $sl_caption ) : ?>
			<div class="anwp-sl-lb__venue-caption"><?php echo esc_html( $sl_caption ); ?></div>
		<?php endif; ?>
	</div>
	<?php
	// A venue without games gets no pills: every season would open the same empty page.
	if ( $data->show_selector && Sports_Leagues_Venue_Header::has_games( absint( $data->venue_id ) ) ) {
		sports_leagues()->load_partial(
			[
				'selector_context' => 'venue',
				'selector_id'      => $data->venue_id,
				'season_id'        => $data->season_id,
			],
			'general/season-pills'
		);
	}
	?>
</div>
