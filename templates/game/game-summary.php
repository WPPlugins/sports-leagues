<?php
/**
 * The Template for displaying Game >> Summary Section.
 *
 * Layout Builder 2's look ( board 20 ): the editor's text under a section header.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-summary.php.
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

$data = (object) wp_parse_args(
	$data,
	[
		'summary' => '',
		'header'  => true,
	]
);

if ( empty( $data->summary ) || ! is_string( $data->summary ) ) {
	return;
}

/**
 * Hook: sports-leagues/tmpl-game/summary_before
 *
 * @param object $data Game data
 *
 * @since 0.1.0
 */
do_action( 'sports-leagues/tmpl-game/summary_before', $data );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--game_summary">
	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'game__summary__game_summary', __( 'Game Summary', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<?php // The `anwp-sl-lb` scope carries the paragraph spacing past a theme's content rules ( _content.scss ). ?>
	<div class="anwp-sl-lb">
		<div class="anwp-sl-lb__text game__summary">
			<?php echo wp_kses_post( wpautop( do_shortcode( $data->summary ) ) ); ?>
		</div>
	</div>
</div>
