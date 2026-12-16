<?php
/**
 * The Template for displaying Team >> Description Section.
 *
 * Layout Builder 2's text look ( board 21 ): the description in `anwp-sl-lb__text`, no header ( as before ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-description.php.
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
		'description' => '',
	]
);

if ( ! trim( $data->description ) ) {
	return;
}
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--team_description team__description team-description">
	<div class="anwp-sl-lb">
		<div class="anwp-sl-lb__text">
			<?php echo wp_kses_post( wpautop( do_shortcode( $data->description ) ) ); ?>
		</div>
	</div>
</div>
