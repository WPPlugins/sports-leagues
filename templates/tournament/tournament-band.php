<?php
/**
 * The Template for displaying the Tournament band ( boards 22g / 23, 0.15.0 step 7.9a ).
 *
 * One band for the classic tournament page ( tournament/tournament-header.php, data from
 * Sports_Leagues_Tournament_Header::get_data() ) and Premium's Layout Builder Tournament Header block
 * ( lb2/tournament/header.php ). On the hero ground ( the header colour from Settings › Appearance ). Left: logo,
 * title, meta line, the season switch and the facts line ( Premium ); under them the season path ( Premium ) or the
 * stage links ( classic page: "All" + one link per stage ). Right: the Champion, else the Now panel ( Premium ).
 * `--solo` = no right column, `--nopath` = no path and no stage links ( one row, board 23 ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/tournament/tournament-band.php.
 *
 * @var array $data {
 *     tournament_id, title, name_h1 ( bool: the title is the page h1 ), title_link ( url: the title links there -
 *     the Tournament Header shortcode's "Title as a Link", else '' ), logo ( url ), subtitle ( the meta line ),
 *     season ( summary text ), seasons: [ { label, url, current } ], facts ( bool: print the facts line ),
 *     teams, played, total ( ints ),
 *     champion: { name, link, crest, line } or [],
 *     now: { label, live, latest: { when, link, rows: [ { name, crest, score, win } ] } or [],
 *            next: { when, link, teams: [ { name, crest } ] } or [] } or [],
 *     path: { overview: { title, line, url, current }, steps: [ { title, line, url, current, state, friendly, fill } ] } or [],
 *     stages: [ { title, url, current } ],
 *     labels.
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
		'tournament_id' => 0,
		'title'         => '',
		'name_h1'       => false,
		'title_link'    => '',
		'logo'          => '',
		'subtitle'      => '',
		'season'        => '',
		'seasons'       => [],
		'facts'         => false,
		'teams'         => 0,
		'played'        => 0,
		'total'         => 0,
		'champion'      => [],
		'now'           => [],
		'path'          => [],
		'stages'        => [],
		'labels'        => [],
	]
);

if ( '' === $data['title'] ) {
	return;
}

$th_labels   = (array) $data['labels'];
$th_has_side = ! empty( $data['champion'] ) || ! empty( $data['now'] );
$th_class    = 'anwp-sl-lb__tour-header' . ( $th_has_side ? '' : ' anwp-sl-lb__tour-header--solo' ) . ( empty( $data['path'] ) && empty( $data['stages'] ) ? ' anwp-sl-lb__tour-header--nopath' : '' );

// The title is the page h1 only when the theme title is hidden ( decision 28 ), else a div.
$th_name_tag = $data['name_h1'] ? 'h1' : 'div';

// A year range ( "2024-2025", "2024/25" ) never breaks at its hyphen or slash: on a phone "Elite League 2024-" / "2025"
// read like a typo. Digits and the joiners only, on escaped text, so the span adds no markup of the title's own.
$th_title_html = preg_replace( '/\d+(?:(?:[-\/\x{2013}]|&#8211;)\d+)+/u', '<span class="anwp-sl-lb__nowrap">$0</span>', esc_html( $data['title'] ) );

if ( '' !== $data['title_link'] ) {
	$th_title_html = '<a class="anwp-sl-lb__tour-title-link" href="' . esc_url( $data['title_link'] ) . '">' . $th_title_html . '</a>';
}
?>
<div class="<?php echo esc_attr( $th_class ); ?>">
	<div class="anwp-sl-lb__tour-head">
		<?php if ( '' !== $data['logo'] ) : ?>
			<img class="anwp-sl-lb__tour-logo" src="<?php echo esc_url( $data['logo'] ); ?>" width="64" height="64" alt="">
		<?php endif; ?>
		<div class="anwp-sl-lb__tour-id">
			<<?php echo tag_escape( $th_name_tag ); ?> class="anwp-sl-lb__tour-title"><?php echo $th_title_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- esc_html() output, only a digit run wrapped in a static span + an esc_url() link. ?></<?php echo tag_escape( $th_name_tag ); ?>>
			<?php if ( '' !== $data['subtitle'] ) : ?>
				<div class="anwp-sl-lb__tour-meta"><?php echo esc_html( $data['subtitle'] ); ?></div>
			<?php endif; ?>
			<?php if ( ! empty( $data['seasons'] ) || $data['facts'] ) : ?>
			<div class="anwp-sl-lb__tour-facts">
				<?php if ( ! empty( $data['seasons'] ) ) : ?>
					<details class="anwp-sl-lb__tour-season">
						<summary aria-label="<?php echo esc_attr( ( $th_labels['season'] ?? '' ) . ': ' . $data['season'] ); ?>"><?php echo esc_html( $data['season'] ); ?></summary>
						<div class="anwp-sl-lb__tour-season-menu">
							<?php foreach ( $data['seasons'] as $th_season ) : ?>
								<a href="<?php echo esc_url( $th_season['url'] ); ?>"<?php echo $th_season['current'] ? ' aria-current="page"' : ''; ?>><?php echo esc_html( $th_season['label'] ); ?></a>
							<?php endforeach; ?>
						</div>
					</details>
				<?php endif; ?>
				<?php if ( $data['facts'] ) : // Premium: teams + games played ( board 23 Q1: not in the free band ). ?>
				<span class="anwp-sl-lb__tour-count">
					<?php if ( $data['total'] ) : ?>
						<?php if ( $data['teams'] ) : ?>
							<span><?php echo esc_html( sprintf( $th_labels['teams'] ?? '%s', number_format_i18n( $data['teams'] ) ) ); ?></span>
						<?php endif; ?>
						<span>
							<?php
							if ( $data['played'] === $data['total'] ) {
								echo esc_html( sprintf( $th_labels['all_played'] ?? '%s', number_format_i18n( $data['total'] ) ) );
							} else {
								echo wp_kses(
									sprintf( esc_html( $th_labels['played'] ?? '%1$s / %2$s' ), '<b>' . esc_html( number_format_i18n( $data['played'] ) ) . '</b>', esc_html( number_format_i18n( $data['total'] ) ) ),
									[ 'b' => [] ]
								);
							}
							?>
						</span>
					<?php else : ?>
						<span><?php echo esc_html( $th_labels['no_games'] ?? '' ); ?></span>
					<?php endif; ?>
				</span>
				<?php endif; ?>
			</div>
			<?php endif; ?>
		</div>
	</div>

	<?php if ( ! empty( $data['champion'] ) ) : ?>
		<div class="anwp-sl-lb__tour-side anwp-sl-lb__tour-side--champ">
			<div class="anwp-sl-lb__tour-k"><?php echo esc_html( $th_labels['champion'] ?? '' ); ?></div>
			<a class="anwp-sl-lb__tour-champ" href="<?php echo esc_url( $data['champion']['link'] ); ?>">
				<?php if ( '' !== $data['champion']['crest'] ) : ?>
					<img src="<?php echo esc_url( $data['champion']['crest'] ); ?>" width="44" height="44" alt="">
				<?php endif; ?>
				<span><?php echo esc_html( $data['champion']['name'] ); ?></span>
			</a>
			<div class="anwp-sl-lb__tour-champ-line"><?php echo esc_html( $data['champion']['line'] ); ?></div>
		</div>
	<?php elseif ( ! empty( $data['now'] ) ) : ?>
		<div class="anwp-sl-lb__tour-side">
			<div class="anwp-sl-lb__tour-k">
				<?php if ( $data['now']['live'] ) : ?>
					<i class="anwp-sl-lb__tour-pulse" aria-hidden="true"></i>
				<?php endif; ?>
				<span><?php echo esc_html( $data['now']['label'] ); ?></span>
			</div>
			<?php if ( ! empty( $data['now']['latest'] ) ) : ?>
				<a class="anwp-sl-lb__tour-game" href="<?php echo esc_url( $data['now']['latest']['link'] ); ?>">
					<span class="anwp-sl-lb__tour-when"><?php echo esc_html( $data['now']['latest']['when'] ); ?></span>
					<?php foreach ( $data['now']['latest']['rows'] as $th_row ) : ?>
						<span class="anwp-sl-lb__tour-row<?php echo $th_row['win'] ? ' is-win' : ''; ?>">
							<?php if ( '' !== $th_row['crest'] ) : ?>
								<img src="<?php echo esc_url( $th_row['crest'] ); ?>" width="22" height="22" alt="">
							<?php else : ?>
								<span aria-hidden="true"></span>
							<?php endif; ?>
							<span class="anwp-sl-lb__tour-name"><?php echo esc_html( $th_row['name'] ); ?></span>
							<span class="anwp-sl-lb__tour-score"><?php echo esc_html( $th_row['score'] ); ?></span>
						</span>
					<?php endforeach; ?>
				</a>
			<?php endif; ?>
			<?php if ( ! empty( $data['now']['next'] ) ) : ?>
				<a class="anwp-sl-lb__tour-next" href="<?php echo esc_url( $data['now']['next']['link'] ); ?>">
					<span class="anwp-sl-lb__tour-when"><?php echo esc_html( $data['now']['next']['when'] ); ?></span>
					<span class="anwp-sl-lb__tour-vs">
						<?php foreach ( $data['now']['next']['teams'] as $th_index => $th_team ) : ?>
							<?php if ( $th_index ) : ?>
								<span class="anwp-sl-lb__tour-v" aria-hidden="true">v</span>
							<?php endif; ?>
							<span>
								<?php if ( '' !== $th_team['crest'] ) : ?>
									<img src="<?php echo esc_url( $th_team['crest'] ); ?>" width="18" height="18" alt="">
								<?php endif; ?>
								<?php echo esc_html( $th_team['name'] ); ?>
							</span>
						<?php endforeach; ?>
					</span>
				</a>
			<?php endif; ?>
		</div>
	<?php endif; ?>

	<?php if ( ! empty( $data['path'] ) ) : ?>
		<nav class="anwp-sl-lb__tour-path" aria-label="<?php echo esc_attr( $th_labels['stages'] ?? '' ); ?>" data-sl-lb-tour-path>
			<?php $th_overview = $data['path']['overview']; ?>
			<a class="anwp-sl-lb__tour-step anwp-sl-lb__tour-step--overview<?php echo $th_overview['current'] ? ' is-current' : ''; ?>" href="<?php echo esc_url( $th_overview['url'] ); ?>"<?php echo $th_overview['current'] ? ' aria-current="page"' : ''; ?>>
				<span class="anwp-sl-lb__tour-step-title"><?php echo esc_html( $th_overview['title'] ); ?></span>
				<span class="anwp-sl-lb__tour-track" aria-hidden="true"><span></span></span>
				<span class="anwp-sl-lb__tour-step-line"><?php echo esc_html( $th_overview['line'] ); ?></span>
			</a>
			<?php
			foreach ( $data['path']['steps'] as $th_step ) :
				$th_class = 'anwp-sl-lb__tour-step is-' . $th_step['state'] . ( $th_step['friendly'] ? ' is-friendly' : '' ) . ( $th_step['current'] ? ' is-current' : '' );
				?>
				<a class="<?php echo esc_attr( $th_class ); ?>" href="<?php echo esc_url( $th_step['url'] ); ?>" style="--tour-fill: <?php echo esc_attr( (string) $th_step['fill'] ); ?>%"<?php echo $th_step['current'] ? ' aria-current="page"' : ''; ?>>
					<span class="anwp-sl-lb__tour-step-title">
						<?php if ( 'done' === $th_step['state'] ) : ?>
							<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
						<?php elseif ( 'now' === $th_step['state'] ) : ?>
							<i class="anwp-sl-lb__tour-pulse" aria-hidden="true"></i>
						<?php endif; ?>
						<span><?php echo esc_html( $th_step['title'] ); ?></span>
					</span>
					<span class="anwp-sl-lb__tour-track" aria-hidden="true"><span></span></span>
					<span class="anwp-sl-lb__tour-step-line"><?php echo esc_html( $th_step['line'] ); ?></span>
				</a>
			<?php endforeach; ?>
		</nav>
	<?php elseif ( ! empty( $data['stages'] ) ) : // Classic page: stage links in the path's place, real links, never folded ( board 23 round 2, Q6 ). ?>
		<nav class="anwp-sl-lb__tour-stages" aria-label="<?php echo esc_attr( $th_labels['stages'] ?? '' ); ?>">
			<?php foreach ( $data['stages'] as $th_stage ) : ?>
				<a class="anwp-sl-lb__tour-stage<?php echo $th_stage['current'] ? ' is-current' : ''; ?>" href="<?php echo esc_url( $th_stage['url'] ); ?>"<?php echo $th_stage['current'] ? ' aria-current="page"' : ''; ?>><?php echo esc_html( $th_stage['title'] ); ?></a>
			<?php endforeach; ?>
		</nav>
	<?php endif; ?>
</div>
