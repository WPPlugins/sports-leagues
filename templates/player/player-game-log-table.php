<?php
/**
 * Game Log table ( LB2's player_game_log markup, board 20 / 22 ): his games newest first on the game box score's
 * div grid ( table roles, Date + Opponent pinned, sideways scroll ) - stage rows, "Moved to" rows, season highs
 * bold, an Average / Total row, "Show all N games". One template for the classic player page
 * ( player/player-stats.php ) and Premium's Layout Builder 2 Game Log block ( lb2/player/game-log.php loads it ).
 * Rows past the shown count carry `is-extra` until "Show all" ( modules-core/showAll.js ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/player/player-game-log-table.php.
 *
 * @var array $data {
 *     two_teams: bool - the For column ( his team's crest ),
 *     columns: array[] - each { label, title },
 *     groups: array[] - the group header row ( [] = none ), each { label, span },
 *     rows: array[] - each { type ( game | sec | move ), extra, ... } ( Sports_Leagues_Player_Log::get_data() ),
 *     total: array - { label, cells: string[] } ( [] = none ),
 *     has_extra: bool,
 *     labels: array.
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
		'two_teams' => false,
		'columns'   => [],
		'groups'    => [],
		'rows'      => [],
		'total'     => [],
		'has_extra' => false,
		'labels'    => [],
	]
);

if ( empty( $data['rows'] ) ) {
	return;
}

$sl_labels = $data['labels'];
$sl_cols   = count( $data['columns'] );

// An opponent without a code prints its name on phones, in a wider column.
$sl_names = in_array( '', array_column( array_column( $data['rows'], 'opponent' ), 'code' ), true );
?>
<div class="anwp-sl-lb__game-log-wrap" data-sl-lb-show-all-scope>
	<div class="anwp-sl-lb__box-scroll">
		<div class="anwp-sl-lb__box-grid anwp-sl-lb__game-log<?php echo $data['two_teams'] ? '' : ' is-one-team'; ?><?php echo $sl_names ? ' has-names' : ''; ?>" style="<?php echo esc_attr( '--anwp-sl-lb-box-cols:' . $sl_cols ); ?>" role="table" aria-label="<?php echo esc_attr( $sl_labels['aria'] ?? '' ); ?>">
			<?php if ( ! empty( $data['groups'] ) ) : ?>
				<div class="anwp-sl-lb__box-row is-groups" role="presentation">
					<div class="is-lead"></div>
					<?php foreach ( $data['groups'] as $sl_group ) : ?>
						<div class="is-span" style="<?php echo esc_attr( 'grid-column: span ' . absint( $sl_group['span'] ) ); ?>"><?php echo esc_html( $sl_group['label'] ); ?></div>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>
			<div class="anwp-sl-lb__box-row is-head" role="row">
				<div role="columnheader"><?php echo esc_html( $sl_labels['date'] ?? '' ); ?></div>
				<?php if ( $data['two_teams'] ) : ?>
					<div class="is-for" role="columnheader"><?php echo esc_html( $sl_labels['for'] ?? '' ); ?></div>
				<?php endif; ?>
				<div class="is-opp" role="columnheader"><?php echo esc_html( $sl_labels['opponent'] ?? '' ); ?></div>
				<div class="is-res" role="columnheader"><?php echo esc_html( $sl_labels['result'] ?? '' ); ?></div>
				<?php foreach ( $data['columns'] as $sl_column ) : ?>
					<div role="columnheader"<?php echo '' !== $sl_column['title'] && $sl_column['title'] !== $sl_column['label'] ? ' title="' . esc_attr( $sl_column['title'] ) . '"' : ''; ?>><?php echo esc_html( $sl_column['label'] ); ?></div>
				<?php endforeach; ?>
			</div>
			<?php
			foreach ( $data['rows'] as $sl_row ) :
				$sl_extra = $sl_row['extra'] ? ' is-extra' : '';

				if ( 'sec' === $sl_row['type'] ) :
					?>
					<div class="anwp-sl-lb__box-row is-sec<?php echo esc_attr( $sl_extra ); ?>" role="row">
						<div role="cell" style="grid-column: 1 / -1"><?php echo esc_html( $sl_row['text'] ); ?></div>
					</div>
					<?php
					continue;
				endif;

				if ( 'move' === $sl_row['type'] ) :
					?>
					<div class="anwp-sl-lb__box-row is-move<?php echo esc_attr( $sl_extra ); ?>" role="row">
						<div role="cell" style="grid-column: 1 / -1">
							<?php if ( '' !== $sl_row['logo'] ) : ?>
								<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_row['logo'] ); ?>" alt="" width="18" height="18" loading="lazy">
							<?php endif; ?>
							<span><?php echo esc_html( $sl_row['text'] ); ?></span>
						</div>
					</div>
					<?php
					continue;
				endif;
				?>
				<div class="anwp-sl-lb__box-row<?php echo $sl_row['dnp'] ? ' is-dnp' : ''; ?><?php echo esc_attr( $sl_extra ); ?>" role="row">
					<div role="cell" title="<?php echo esc_attr( $sl_row['date_full'] ); ?>"><?php echo esc_html( $sl_row['date'] ); ?></div>
					<?php if ( $data['two_teams'] ) : ?>
						<div class="is-for" role="cell">
							<?php if ( '' !== $sl_row['for']['logo'] ) : ?>
								<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_row['for']['logo'] ); ?>" alt="<?php echo esc_attr( $sl_row['for']['name'] ); ?>" title="<?php echo esc_attr( $sl_row['for']['name'] ); ?>" width="18" height="18" loading="lazy">
							<?php else : ?>
								<span class="anwp-sl-lb__game-log-abbr" title="<?php echo esc_attr( $sl_row['for']['name'] ); ?>"><?php echo esc_html( Sports_Leagues_Team_Sections::get_initials( $sl_row['for']['short'] ) ); ?></span>
							<?php endif; ?>
						</div>
					<?php endif; ?>
					<div class="is-opp" role="cell">
						<small><?php echo esc_html( $sl_row['where'] ); ?></small>
						<?php if ( '' !== $sl_row['opponent']['logo'] ) : ?>
							<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_row['opponent']['logo'] ); ?>" alt="" width="18" height="18" loading="lazy">
						<?php endif; ?>
						<b<?php echo '' === $sl_row['opponent']['code'] ? ' class="is-name"' : ''; ?> title="<?php echo esc_attr( $sl_row['opponent']['name'] ); ?>"><span class="anwp-sl-lb__game-log-long"><?php echo esc_html( $sl_row['opponent']['short'] ); ?></span><span class="anwp-sl-lb__game-log-code"><?php echo esc_html( $sl_row['opponent']['code'] ); ?></span></b>
					</div>
					<div class="is-res" role="cell">
						<span class="anwp-sl-lb__game-res">
							<?php if ( '' !== $sl_row['result'] ) : ?>
								<span class="anwp-sl-lb__res anwp-sl-lb__res--<?php echo esc_attr( $sl_row['result'] ); ?>"><?php echo esc_html( $sl_row['letter'] ); ?></span>
							<?php endif; ?>
							<?php if ( '' !== $sl_row['link'] ) : ?>
								<a href="<?php echo esc_url( $sl_row['link'] ); ?>"><?php echo esc_html( $sl_row['score'] ); ?></a>
							<?php else : ?>
								<span><?php echo esc_html( $sl_row['score'] ); ?></span>
							<?php endif; ?>
						</span>
					</div>
					<?php if ( $sl_row['dnp'] ) : ?>
						<?php if ( $sl_cols ) : ?>
							<div class="is-dnp-note" role="cell" style="<?php echo esc_attr( 'grid-column: span ' . $sl_cols ); ?>"><?php echo esc_html( $sl_labels['dnp'] ?? '' ); ?></div>
						<?php endif; ?>
					<?php else : ?>
						<?php foreach ( $sl_row['cells'] as $sl_cell ) : ?>
							<div role="cell"<?php echo $sl_cell['hi'] ? ' class="anwp-sl-lb__box-hi"' : ''; ?>><?php echo esc_html( $sl_cell['v'] ); ?></div>
						<?php endforeach; ?>
					<?php endif; ?>
				</div>
			<?php endforeach; ?>
			<?php if ( ! empty( $data['total'] ) ) : ?>
				<div class="anwp-sl-lb__box-row is-tot" role="row">
					<div class="is-lead" role="cell"><?php echo esc_html( $data['total']['label'] ); ?></div>
					<?php foreach ( $data['total']['cells'] as $sl_cell ) : ?>
						<div role="cell"><?php echo esc_html( $sl_cell ); ?></div>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>
		</div>
	</div>
	<?php if ( $data['has_extra'] ) : ?>
		<div class="anwp-sl-lb__game-log-foot">
			<button type="button" class="anwp-sl-lb__more-btn" aria-expanded="false" data-sl-lb-show-all data-sl-lb-label-less="<?php echo esc_attr( $sl_labels['show_less'] ?? '' ); ?>"><?php echo esc_html( $sl_labels['show_all'] ?? '' ); ?></button>
		</div>
	<?php endif; ?>
</div>
