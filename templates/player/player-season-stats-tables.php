<?php
/**
 * Season Statistics tables ( LB2's player_stats markup, board 20 / 22 ): one grid per stat group - a row per
 * team × stage, a Total row - on the game box score's div grid ( table roles, sticky first column, sideways
 * scroll ). One template for the classic player page ( player/player-total-stats.php, a Per game and a Totals
 * pane ) and Premium's Layout Builder 2 Season Statistics block ( lb2/player/season-stats.php loads it ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/player/player-season-stats-tables.php.
 *
 * @var array $data {
 *     mode: string - "Per game" or "Totals" ( '' = none: the classic page's pane pills name it ),
 *     tables: array[] - each { name ( '' = one table ), aria, first, columns: string[],
 *                       rows: array[] { label, logo, team, cells: string[], total } } ( Sports_Leagues_Season_Stats::get_player_tables() ).
 * }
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

$data = wp_parse_args(
	(array) $data,
	[
		'mode'   => '',
		'tables' => [],
	]
);

if ( empty( $data['tables'] ) ) {
	return;
}
?>
<div class="anwp-sl-lb__season-stats">
	<?php foreach ( $data['tables'] as $sl_index => $sl_table ) : ?>
		<?php if ( '' !== $sl_table['name'] || '' !== $data['mode'] ) : ?>
			<div class="anwp-sl-lb__season-stats-cap">
				<span class="anwp-sl-lb__season-stats-group"><?php echo esc_html( $sl_table['name'] ); ?></span>
				<?php if ( 0 === $sl_index && '' !== $data['mode'] ) : ?>
					<span class="anwp-sl-lb__season-stats-mode"><?php echo esc_html( $data['mode'] ); ?></span>
				<?php endif; ?>
			</div>
		<?php endif; ?>
		<div class="anwp-sl-lb__box-scroll">
			<div class="anwp-sl-lb__box-grid anwp-sl-lb__season-grid" style="<?php echo esc_attr( '--anwp-sl-lb-box-cols:' . count( $sl_table['columns'] ) ); ?>" role="table" aria-label="<?php echo esc_attr( $sl_table['aria'] ); ?>">
				<div class="anwp-sl-lb__box-row is-head" role="row">
					<div role="columnheader"><?php echo esc_html( $sl_table['first'] ); ?></div>
					<?php foreach ( $sl_table['columns'] as $sl_column ) : ?>
						<div role="columnheader"><?php echo esc_html( $sl_column ); ?></div>
					<?php endforeach; ?>
				</div>
				<?php foreach ( $sl_table['rows'] as $sl_row ) : ?>
					<div class="anwp-sl-lb__box-row<?php echo $sl_row['total'] ? ' is-tot' : ''; ?>" role="row">
						<div role="<?php echo $sl_row['total'] ? 'cell' : 'rowheader'; ?>">
							<?php if ( '' !== $sl_row['logo'] ) : ?>
								<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_row['logo'] ); ?>" alt="<?php echo esc_attr( $sl_row['team'] ); ?>" width="18" height="18" loading="lazy">
							<?php endif; ?>
							<span class="anwp-sl-lb__box-name"><?php echo esc_html( $sl_row['label'] ); ?></span>
						</div>
						<?php foreach ( $sl_row['cells'] as $sl_cell ) : ?>
							<div role="cell"><?php echo esc_html( $sl_cell ); ?></div>
						<?php endforeach; ?>
					</div>
				<?php endforeach; ?>
			</div>
		</div>
	<?php endforeach; ?>
</div>
