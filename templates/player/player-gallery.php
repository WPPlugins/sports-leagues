<?php
/**
 * The Template for displaying Player >> Gallery Section ( board 22: the team gallery's grid by photo count ).
 *
 * Data from Sports_Leagues_Team_Sections::get_gallery_output(); the grid is team/team-gallery-grid.php.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/player/player-gallery.php.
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
		'player_id' => '',
		'header'    => true,
	]
);

$sl_gallery = Sports_Leagues_Team_Sections::get_gallery_output( absint( $data->player_id ), 'sl_player' );

if ( empty( $sl_gallery ) ) {
	return;
}

// The lightbox ( baguetteBox ); modules-core/lbGallery.js binds it.
wp_enqueue_script( 'anwp-sl-justified-gallery-modal' );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--player_gallery player-gallery">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'player__player_gallery', __( 'Gallery', 'sports-leagues' ) ) ); ?></span>
			<span class="anwp-sl-lb__header-meta"><?php echo esc_html( $sl_gallery['count'] ); ?></span>
		</div>
	<?php endif; ?>

	<?php sports_leagues()->load_partial( $sl_gallery, 'team/team-gallery-grid' ); ?>
</div>
