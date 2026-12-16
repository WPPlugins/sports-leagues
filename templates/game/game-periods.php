<?php
/**
 * The Template for the game header's period scores grid ( Layout Builder 2 look, board 20 ).
 *
 * Printed by the game header ( game/game.php ) and by Premium's API live output for the period scores.
 * Data from Sports_Leagues_Game_Header::get_periods().
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-periods.php.
 *
 * @var object $data - Object with args: periods { cols, rows }, label.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.15.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'periods' => [],
		'label'   => '',
	]
);

$sl_periods = (array) $data->periods;

if ( empty( $sl_periods['rows'] ) ) {
	return;
}
?>
<div class="anwp-sl-lb__periods" style="--cols: <?php echo absint( $sl_periods['cols'] ?? 0 ); ?>" role="table" aria-label="<?php echo esc_attr( $data->label ); ?>" data-sl-live="periods">
	<?php foreach ( $sl_periods['rows'] as $sl_row_index => $sl_row ) : ?>
		<div class="anwp-sl-lb__periods-row" role="row">
			<?php foreach ( $sl_row as $sl_cell_index => $sl_cell ) : ?>
				<?php $sl_role = 0 === $sl_row_index ? 'columnheader' : ( 0 === $sl_cell_index ? 'rowheader' : 'cell' ); ?>
				<?php if ( ! empty( $sl_cell['logo'] ) ) : ?>
					<?php // A team with no code / abbreviation: crests on both rows, the name for screen readers ( board 19m ). ?>
					<div class="<?php echo esc_attr( $sl_cell['cls'] ); ?>" role="<?php echo esc_attr( $sl_role ); ?>" title="<?php echo esc_attr( $sl_cell['v'] ); ?>"><img class="anwp-sl-lb__crest-sm anwp-sl-lb__periods-crest" src="<?php echo esc_url( $sl_cell['logo'] ); ?>" alt="" width="18" height="18" loading="lazy"><span class="anwp-sr-only"><?php echo esc_html( $sl_cell['v'] ); ?></span></div>
				<?php else : ?>
					<div class="<?php echo esc_attr( $sl_cell['cls'] ); ?>" role="<?php echo esc_attr( $sl_role ); ?>"<?php echo empty( $sl_cell['title'] ) ? '' : ' title="' . esc_attr( $sl_cell['title'] ) . '"'; ?>><?php echo esc_html( $sl_cell['v'] ); ?></div>
				<?php endif; ?>
			<?php endforeach; ?>
		</div>
	<?php endforeach; ?>
</div>
