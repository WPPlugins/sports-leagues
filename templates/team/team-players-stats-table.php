<?php
/**
 * The Template for displaying Team >> Player Stats tables ( board 21 / 21c ): Layout Builder 2's player stats look.
 *
 * Inner HTML only: core's team/team-players-stats.php and LB2's Team Player Stats block ( lb2/team/player-stats.php )
 * print the section wrapper and header around it. Data from Sports_Leagues_Team_Player_Stats::get_output().
 * Client-side, from core's public bundle and Premium's LB2 bundle alike:
 * - Per game / Totals and the stat groups are pane rows ( modules-core/lbPanes.js: a `data-sl-lb-panes` root
 *   per row, the group root nested in each mode panel );
 * - headers sort the table ( modules-core/lbSortTable.js, `data-sl-lb-sort-*` ); it re-applies
 *   `is-extra` / `is-extra-sm` to the new order;
 * - rows past `shown` ( `phone` on phones ) carry `is-extra` / `is-extra-sm` until "Show all"
 *   ( modules-core/showAll.js );
 * - the header row is its own strip ( `data-sl-lb-sticky-head` ) that sticks under LB2's Section Nav ( else under the
 *   admin bar ); modules-core/lbStickyHead.js mirrors the body's sideways scroll ( `data-sl-lb-sticky-body` ) into it.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-players-stats-table.php.
 *
 * @var array $data {
 *     panes: array[] - per mode { key ( per_game | totals ), label, active, tables: array[] { key, label ( '' = one
 *            table ), active, sort ( index of the sorted column ), columns: array[] { label, name, played },
 *            rows: array[] { name, link, pos, left, extra ( all | phone | '' ), cells: array[] { raw, text } },
 *            more ( all | phone | '' ), show ( the "Show all" label ) } },
 *     shown: int - rows before "Show all",
 *     phone: int - rows before "Show all" on phones,
 *     labels: { table, modes, groups, player, left, left_hint, show_less }.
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
		'panes'  => [],
		'shown'  => 15,
		'phone'  => 10,
		'labels' => [],
	]
);

if ( empty( $data['panes'] ) ) {
	return;
}

$sl_labels = (array) $data['labels'];
$sl_extra  = [
	'all'   => ' is-extra',
	'phone' => ' is-extra-sm',
];

/**
 * A pane pill row ( panes.js ).
 *
 * @param array[] $sl_items Each { key, label, active }.
 * @param string  $sl_aria  Row name.
 */
$sl_pill_row = static function ( array $sl_items, string $sl_aria ) {
	?>
	<div class="anwp-sl-lb__filters anwp-sl-lb__panes-nav" role="group" aria-label="<?php echo esc_attr( $sl_aria ); ?>">
		<div class="anwp-sl-lb__filters-row">
			<?php foreach ( $sl_items as $sl_item ) : ?>
				<button type="button" class="anwp-sl-lb__pill<?php echo ! empty( $sl_item['active'] ) ? ' anwp-sl-lb__pill--active' : ''; ?>" data-sl-lb-pane="<?php echo esc_attr( $sl_item['key'] ?? '' ); ?>" aria-pressed="<?php echo ! empty( $sl_item['active'] ) ? 'true' : 'false'; ?>"><?php echo esc_html( $sl_item['label'] ?? '' ); ?></button>
			<?php endforeach; ?>
		</div>
	</div>
	<?php
};
?>
<div class="anwp-sl-lb__panes anwp-sl-lb__team-players-wrap" data-sl-lb-panes>
	<?php $sl_pill_row( $data['panes'], (string) ( $sl_labels['modes'] ?? '' ) ); ?>

	<?php foreach ( $data['panes'] as $sl_pane ) : ?>
		<?php $sl_has_groups = count( $sl_pane['tables'] ?? [] ) > 1; ?>
		<div class="anwp-sl-lb__panes-panel" data-sl-lb-pane-panel="<?php echo esc_attr( $sl_pane['key'] ?? '' ); ?>"<?php echo empty( $sl_pane['active'] ) ? ' hidden' : ''; ?>>
			<div class="anwp-sl-lb__panes" data-sl-lb-panes>
				<?php
				if ( $sl_has_groups ) {
					$sl_pill_row( $sl_pane['tables'], (string) ( $sl_labels['groups'] ?? '' ) );
				}
				?>

				<?php foreach ( $sl_pane['tables'] as $sl_table ) : ?>
					<?php $sl_sort = absint( $sl_table['sort'] ?? 0 ); ?>
					<div class="anwp-sl-lb__panes-panel anwp-sl-lb__team-players-pane" data-sl-lb-pane-panel="<?php echo esc_attr( $sl_table['key'] ?? '' ); ?>"<?php echo $sl_has_groups && empty( $sl_table['active'] ) ? ' hidden' : ''; ?><?php echo '' !== ( $sl_table['more'] ?? '' ) ? ' data-sl-lb-show-all-scope' : ''; ?>>
						<div class="anwp-sl-lb__box-table" role="table" aria-label="<?php echo esc_attr( trim( ( $sl_labels['table'] ?? '' ) . ( '' !== ( $sl_table['label'] ?? '' ) ? ' - ' . $sl_table['label'] : '' ) . ' - ' . ( $sl_pane['label'] ?? '' ) ) ); ?>" style="--anwp-sl-lb-box-cols: <?php echo absint( count( $sl_table['columns'] ?? [] ) ); ?>" data-sl-lb-sort-table data-sl-lb-shown="<?php echo absint( $data['shown'] ); ?>" data-sl-lb-shown-sm="<?php echo absint( $data['phone'] ); ?>">
							<div class="anwp-sl-lb__box-head" data-sl-lb-sticky-head>
								<div class="anwp-sl-lb__box-grid anwp-sl-lb__team-players" role="rowgroup">
									<div class="anwp-sl-lb__box-row is-head" role="row">
										<div role="columnheader" aria-sort="none"><button type="button" class="anwp-sl-lb__sort-btn" data-sl-lb-sort="name"><?php echo esc_html( $sl_labels['player'] ?? '' ); ?></button></div>
										<?php foreach ( $sl_table['columns'] as $sl_index => $sl_column ) : ?>
											<div role="columnheader" class="<?php echo $sl_index === $sl_sort ? 'is-sort' : ''; ?>" aria-sort="<?php echo $sl_index === $sl_sort ? 'descending' : 'none'; ?>"><button type="button" class="anwp-sl-lb__sort-btn" data-sl-lb-sort="<?php echo absint( $sl_index ); ?>" title="<?php echo esc_attr( $sl_column['name'] ?? '' ); ?>"><?php echo esc_html( $sl_column['label'] ?? '' ); ?></button></div>
										<?php endforeach; ?>
									</div>
								</div>
							</div>
							<div class="anwp-sl-lb__box-scroll" data-sl-lb-sticky-body>
								<div class="anwp-sl-lb__box-grid anwp-sl-lb__team-players" role="rowgroup">
									<?php foreach ( $sl_table['rows'] as $sl_row ) : ?>
										<div class="anwp-sl-lb__box-row<?php echo esc_attr( $sl_extra[ $sl_row['extra'] ?? '' ] ?? '' ); ?>" role="row" data-sl-lb-sort-row data-sl-lb-sort-name="<?php echo esc_attr( $sl_row['name'] ?? '' ); ?>">
											<div role="cell">
												<span class="anwp-sl-lb__box-pos"><?php echo esc_html( $sl_row['pos'] ?? '' ); ?></span>
												<?php if ( '' !== ( $sl_row['link'] ?? '' ) ) : ?>
													<a class="anwp-sl-lb__box-name" href="<?php echo esc_url( $sl_row['link'] ); ?>"><?php echo esc_html( $sl_row['name'] ?? '' ); ?></a>
												<?php else : ?>
													<span class="anwp-sl-lb__box-name"><?php echo esc_html( $sl_row['name'] ?? '' ); ?></span>
												<?php endif; ?>
												<?php if ( ! empty( $sl_row['left'] ) ) : ?>
													<span class="anwp-sl-lb__left-tag" title="<?php echo esc_attr( $sl_labels['left_hint'] ?? '' ); ?>"><?php echo esc_html( $sl_labels['left'] ?? '' ); ?></span>
												<?php endif; ?>
											</div>
											<?php foreach ( $sl_row['cells'] as $sl_index => $sl_cell ) : ?>
												<div role="cell" class="<?php echo $sl_index === $sl_sort ? 'is-sort-col' : ''; ?>" data-sl-lb-sort-value="<?php echo esc_attr( null === $sl_cell['raw'] ? '' : (string) $sl_cell['raw'] ); ?>"><?php echo esc_html( $sl_cell['text'] ?? '-' ); ?></div>
											<?php endforeach; ?>
										</div>
									<?php endforeach; ?>
								</div>
							</div>
						</div>
						<?php if ( '' !== ( $sl_table['more'] ?? '' ) ) : ?>
							<button type="button" class="anwp-sl-lb__more-btn<?php echo 'phone' === $sl_table['more'] ? ' anwp-sl-lb__more-btn--sm' : ''; ?>" aria-expanded="false" data-sl-lb-show-all data-sl-lb-label-less="<?php echo esc_attr( $sl_labels['show_less'] ?? '' ); ?>"><?php echo esc_html( $sl_table['show'] ?? '' ); ?></button>
						<?php endif; ?>
					</div>
				<?php endforeach; ?>
			</div>
		</div>
	<?php endforeach; ?>
</div>
