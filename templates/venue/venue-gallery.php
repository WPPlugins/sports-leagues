<?php
/**
 * The Template for displaying Venue >> Gallery.
 *
 * Layout Builder 2's gallery tiles ( as the team page, board 21 ): the grid is team/team-gallery-grid.php, data
 * from Sports_Leagues_Team_Sections::get_gallery_output().
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/venue/venue-gallery.php.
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
		'venue_id' => '',
		'header'   => true,
	]
);

$venue = get_post( $data->venue_id );

if ( ! apply_filters( 'sports-leagues/tmpl-venue/render_gallery', true, $venue ) ) {
	return;
}

$sl_gallery = Sports_Leagues_Team_Sections::get_gallery_output( absint( $data->venue_id ), 'sl_venue' );

if ( empty( $sl_gallery ) ) {
	return;
}

// The lightbox ( baguetteBox ); modules-core/lbGallery.js binds it.
wp_enqueue_script( 'anwp-sl-justified-gallery-modal' );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--venue_gallery venue__gallery-wrapper venue-gallery">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'venue__venue_gallery', __( 'Venue Gallery', 'sports-leagues' ) ) ); ?></span>
			<span class="anwp-sl-lb__header-meta"><?php echo esc_html( $sl_gallery['count'] ); ?></span>
		</div>
	<?php endif; ?>

	<?php sports_leagues()->load_partial( $sl_gallery, 'team/team-gallery-grid' ); ?>
</div>
