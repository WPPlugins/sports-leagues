<?php
/**
 * The Template for displaying a Standing table grid ( full + mini ) - shared by the standing shortcode, the widget
 * and the tournament page.
 *
 * LB2's standings grid ( role=table, display:contents rows, sticky # + Team ) with the auto-fit contract
 * ( src/public-js/modules-core/standingAutoFit.js ):
 *   anwp-sl-lb__st-c{N}   every stat cell, N = 1-based index in the column list
 *   is-nopin             unpinned stat cells ( the no-JS container tier hides them under 560px )
 *   data-sl-pins="1,5"   pinned indexes AND the script's feature-detect marker
 *   data-sl-empty="3"    columns with 0 or nothing in every row ( dropped first )
 *   --anwp-sl-lb-st-cols / -cols-all / -cols-pin   stat track counts
 * Place colours = a bar in the # cell; team names in ink; form = LB2 result chips at the right of the team cell,
 * 5 thin bars under the name when the chips don't fit. Conference / division tables ( Premium's advanced mode ):
 * one grid per group, the conference as a heading, the division as a label over its grid.
 * `data-sl-standing-grid` is what the conference switcher replaces ( Premium's confPart.js ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/standing/standing-grid.php.
 *
 * @var object $data {
 *     table: array      - Sports_Leagues_Standing_Table::build() output.
 *     wrapper_id: string - id of the box holding the grids ( the full-screen link targets it ).
 *     label: string      - the table's accessible name.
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

$sl_table = isset( $data->table ) && is_array( $data->table ) ? $data->table : [];

if ( empty( $sl_table['heads'] ) ) {
	return;
}

$sl_count = count( $sl_table['heads'] );
$sl_pins  = array_map( 'absint', $sl_table['pins'] ?? [] );
$sl_mini  = 'mini' === ( $sl_table['layout'] ?? '' );
$sl_label = (string) ( $data->label ?? '' );

// One table per group ( conference / division ), else one unlabelled table - with its head row even without rows.
$sl_groups = empty( $sl_table['groups'] )
	? [
		[
			'heading' => '',
			'label'   => '',
			'rows'    => [],
		],
	]
	: $sl_table['groups'];

$sl_cell_class = static function ( int $index ) use ( $sl_pins ): string {
	return 'anwp-sl-lb__st-c' . $index . ( in_array( $index, $sl_pins, true ) ? '' : ' is-nopin' );
};

$sl_heading = '';
?>
<div class="anwp-sl-lb__st-grid" data-sl-standing-grid>
	<div class="anwp-sl-lb__st-body" id="<?php echo esc_attr( $data->wrapper_id ?? '' ); ?>">
		<?php foreach ( $sl_groups as $sl_group ) : ?>
			<?php
			if ( '' !== $sl_group['heading'] && $sl_group['heading'] !== $sl_heading ) :
				$sl_heading = $sl_group['heading'];
				?>
				<div class="anwp-sl-lb__st-conf"><?php echo esc_html( $sl_heading ); ?></div>
			<?php endif; ?>
			<?php if ( '' !== $sl_group['label'] ) : ?>
				<div class="anwp-sl-lb__st-label"><?php echo esc_html( $sl_group['label'] ); ?></div>
			<?php endif; ?>
			<div class="anwp-sl-lb__st-wrap">
				<div class="anwp-sl-lb__st anwp-sl-lb__st--<?php echo $sl_mini ? 'mini' : 'full'; ?><?php echo empty( $sl_table['show_form'] ) ? '' : ' has-form'; ?>"
					role="table" aria-label="<?php echo esc_attr( implode( ' · ', array_filter( [ $sl_group['heading'], $sl_group['label'], $sl_label ] ) ) ); ?>"
					data-sl-pins="<?php echo esc_attr( implode( ',', $sl_pins ) ); ?>"
					<?php if ( ! empty( $sl_table['empty'] ) ) : ?>
						data-sl-empty="<?php echo esc_attr( implode( ',', array_map( 'absint', $sl_table['empty'] ) ) ); ?>"
					<?php endif; ?>
					style="--anwp-sl-lb-st-cols: <?php echo (int) $sl_count; ?>; --anwp-sl-lb-st-cols-all: <?php echo (int) $sl_count; ?>; --anwp-sl-lb-st-cols-pin: <?php echo (int) count( $sl_pins ); ?>;">
					<div class="anwp-sl-lb__st-row is-head" role="row">
						<div role="columnheader">#</div>
						<div role="columnheader"><?php echo esc_html( Sports_Leagues_Text::get_value( 'shortcode__standing__team', __( 'Team', 'sports-leagues' ) ) ); ?></div>
						<?php foreach ( $sl_table['heads'] as $sl_index => $sl_head ) : ?>
							<div role="columnheader" class="<?php echo esc_attr( $sl_cell_class( $sl_index + 1 ) ); ?>"<?php echo '' !== ( $sl_head['name'] ?? '' ) ? ' title="' . esc_attr( $sl_head['name'] ) . '"' : ''; ?>><?php echo esc_html( $sl_head['abbr'] ?? '' ); ?></div>
						<?php endforeach; ?>
					</div>
					<?php foreach ( $sl_group['rows'] as $sl_row ) : ?>
						<div class="anwp-sl-lb__st-row team-<?php echo (int) $sl_row['team_id']; ?> place-<?php echo (int) $sl_row['place']; ?>" role="row">
							<div role="cell"<?php echo $sl_row['zone']['class'] ? ' class="' . esc_attr( $sl_row['zone']['class'] ) . '"' : ''; ?><?php echo $sl_row['zone']['style'] ? ' style="' . esc_attr( $sl_row['zone']['style'] ) . '"' : ''; ?>><?php echo (int) ( $sl_row['pos'] ?? $sl_row['place'] ); ?></div>
							<div role="cell">
								<?php if ( $sl_row['logo'] ) : ?>
									<img class="anwp-sl-lb__crest anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_row['logo'] ); ?>" alt="" width="20" height="20" loading="lazy">
								<?php endif; ?>
								<span class="anwp-sl-lb__st-team">
									<?php if ( $sl_row['link'] ) : ?>
										<a href="<?php echo esc_url( $sl_row['link'] ); ?>">
									<?php else : ?>
										<span class="anwp-sl-lb__st-name">
									<?php endif; ?>
										<span class="anwp-sl-lb__st-full"><?php echo esc_html( $sl_row['title'] ); ?></span><span class="anwp-sl-lb__st-short"><?php echo esc_html( $sl_row['short'] ); ?></span>
									<?php echo $sl_row['link'] ? '</a>' : '</span>'; ?>
									<?php if ( $sl_row['form'] ) : ?>
										<span class="anwp-sl-lb__st-bars" aria-hidden="true">
											<?php foreach ( $sl_row['form'] as $sl_chip ) : ?>
												<span class="anwp-sl-lb__st-bar anwp-sl-lb__res--<?php echo esc_attr( $sl_chip['res'] ); ?>"></span>
											<?php endforeach; ?>
										</span>
									<?php endif; ?>
								</span>
								<?php if ( $sl_row['form'] ) : ?>
									<span class="anwp-sl-lb__form anwp-sl-lb__st-form" role="list">
										<?php foreach ( $sl_row['form'] as $sl_chip ) : ?>
											<span role="listitem" class="anwp-sl-lb__res anwp-sl-lb__res--<?php echo esc_attr( $sl_chip['res'] ); ?>" data-anwp-sl-game-card-tooltip data-game-id="<?php echo (int) $sl_chip['game_id']; ?>"><?php echo esc_html( $sl_chip['label'] ); ?></span>
										<?php endforeach; ?>
									</span>
								<?php endif; ?>
							</div>
							<?php foreach ( $sl_row['cells'] as $sl_index => $sl_cell ) : ?>
								<div role="cell" class="<?php echo esc_attr( $sl_cell_class( $sl_index + 1 ) ); ?>"><?php echo esc_html( $sl_cell ); ?></div>
							<?php endforeach; ?>
						</div>
					<?php endforeach; ?>
				</div>
			</div>
		<?php endforeach; ?>
	</div>
	<?php if ( ! empty( $sl_table['notes']['zones'] ) ) : ?>
		<div class="anwp-sl-lb__zones">
			<?php foreach ( $sl_table['notes']['zones'] as $sl_zone ) : ?>
				<span class="anwp-sl-lb__zones-item"><span class="anwp-sl-lb__zones-sw <?php echo esc_attr( $sl_zone['class'] ); ?>"<?php echo $sl_zone['style'] ? ' style="' . esc_attr( $sl_zone['style'] ) . '"' : ''; ?>></span><?php echo wp_kses_post( $sl_zone['text'] ); ?></span>
			<?php endforeach; ?>
		</div>
	<?php endif; ?>
	<?php if ( ! empty( $sl_table['notes']['text'] ) ) : ?>
		<div class="anwp-sl-lb__st-notes"><?php echo wp_kses_post( implode( '<br>', $sl_table['notes']['text'] ) ); ?></div>
	<?php endif; ?>
</div>
