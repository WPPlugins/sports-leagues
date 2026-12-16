<?php
/**
 * The Template for displaying Venue >> Description Section.
 *
 * Layout Builder 2's text look ( as the team page, board 21 ): the description in `anwp-sl-lb__text`, no header.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/venue/venue-description.php.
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
	]
);

$post_content = get_post_meta( $data->venue_id, '_sl_description', true );

if ( ! $post_content ) {
	return;
}
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--venue_description venue__description">
	<div class="anwp-sl-lb">
		<div class="anwp-sl-lb__text">
			<?php echo wp_kses_post( wpautop( do_shortcode( $post_content ) ) ); ?>
		</div>
	</div>
</div>
