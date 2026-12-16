<?php
/**
 * The Template for displaying Team >> Gallery Section.
 *
 * Layout Builder 2's look ( board 21 ): the photo count in the header, the grid from team/team-gallery-grid.php.
 * Data from Sports_Leagues_Team_Sections::get_gallery_output().
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-gallery.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.7.0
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
		'team_id' => '',
		'header'  => true,
	]
);

$sl_gallery = Sports_Leagues_Team_Sections::get_gallery_output( absint( $data->team_id ) );

if ( empty( $sl_gallery ) ) {
	return;
}

// The lightbox ( baguetteBox ); modules-core/lbGallery.js binds it.
wp_enqueue_script( 'anwp-sl-justified-gallery-modal' );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--team_gallery team-gallery">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'team__team_gallery', __( 'Gallery', 'sports-leagues' ) ) ); ?></span>
			<span class="anwp-sl-lb__header-meta"><?php echo esc_html( $sl_gallery['count'] ); ?></span>
		</div>
	<?php endif; ?>

	<?php sports_leagues()->load_partial( $sl_gallery, 'team/team-gallery-grid' ); ?>
</div>
