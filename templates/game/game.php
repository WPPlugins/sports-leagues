<?php
/**
 * The Template for displaying the Game header.
 *
 * One header for free and Premium in Layout Builder 2's look ( board 20 / 20b ): the dark band with the
 * meta line, both teams, the score or kickoff, the period grid, the scoring events and the info line.
 * Data from Sports_Leagues_Game_Header::get_data().
 *
 * Live hooks: the `data-sl-live*` attributes are the slots of Premium's live scoring read path
 * ( `data-sl-live-kickoff` = the kickoff an unfinished game opens its poll window from ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game.php.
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

$sl_header = Sports_Leagues_Game_Header::get_data( $data );

if ( empty( $sl_header ) ) {
	return;
}

$sl_scored     = 'finished' === $sl_header['state'];
$sl_live       = 'live' === $sl_header['state'] ? (array) ( $sl_header['live'] ?? [] ) : [];
$sl_home_score = (string) $sl_header['scores']['home'];
$sl_away_score = (string) $sl_header['scores']['away'];
$sl_numeric    = is_numeric( $sl_home_score ) && is_numeric( $sl_away_score );
$sl_home_lose  = $sl_scored && $sl_numeric && $sl_home_score + 0 < $sl_away_score + 0;
$sl_away_lose  = $sl_scored && $sl_numeric && $sl_away_score + 0 < $sl_home_score + 0;
$sl_under      = (array) $sl_header['under'];
$sl_bg_type    = (string) ( $sl_header['background']['type'] ?? '' );
$sl_bg_url     = (string) ( $sl_header['background']['url'] ?? '' );

$sl_gh_classes = [
	'anwp-sl-lb__gh',
	'anwp-sl-lb__gh--' . sanitize_html_class( $sl_header['state'] ),
	$sl_header['compact'] ? 'anwp-sl-lb__gh--compact' : '',
	$sl_header['countdown'] ? 'has-cd' : '',
	'photo' === $sl_bg_type && $sl_bg_url ? 'is-photo' : '',
];

$sl_render_side = static function ( array $team, string $side ) use ( $sl_header ) {
	?>
	<div class="anwp-sl-lb__gh-team anwp-sl-lb__gh-team--<?php echo esc_attr( $side ); ?><?php echo empty( $team['form'] ) ? '' : ' has-form'; ?>">
		<?php if ( ! empty( $team['logo'] ) ) : ?>
			<img class="anwp-sl-lb__gh-logo" src="<?php echo esc_url( $team['logo'] ); ?>" alt="" width="76" height="76" loading="lazy">
		<?php endif; ?>
		<?php
		// A long name gets its abbreviation as a phone-width fallback ( the CSS swaps them; screen readers keep the full name ).
		$sl_nick = esc_html( $team['title'] ?? '' );

		if ( ! empty( $team['short'] ) ) {
			$sl_nick = '<span class="anwp-sl-lb__gh-full">' . $sl_nick . '</span><span class="anwp-sl-lb__gh-short" aria-hidden="true">' . esc_html( $team['short'] ) . '</span>';
		}
		?>
		<div class="anwp-sl-lb__gh-nick<?php echo empty( $team['short'] ) ? '' : ' has-short'; ?>">
			<?php if ( ! empty( $team['link'] ) ) : ?>
				<a href="<?php echo esc_url( $team['link'] ); ?>"><?php echo $sl_nick; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above. ?></a>
			<?php else : ?>
				<?php echo $sl_nick; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above. ?>
			<?php endif; ?>
		</div>
		<?php if ( ! empty( $team['form'] ) ) : ?>
			<div class="anwp-sl-lb__form" role="list" aria-label="<?php echo esc_attr( $sl_header['labels']['form'] ); ?>">
				<?php foreach ( $team['form'] as $sl_chip ) : ?>
					<span role="listitem" class="anwp-sl-lb__res anwp-sl-lb__res--<?php echo esc_attr( $sl_chip['result'] ); ?>" title="<?php echo esc_attr( $sl_chip['title'] ); ?>"><?php echo esc_html( $sl_chip['label'] ); ?></span>
				<?php endforeach; ?>
			</div>
		<?php endif; ?>
	</div>
	<?php
};
?>
<div class="anwp-sl-lb__block anwp-sl-lb__block--game_header game-header game-status__<?php echo absint( $sl_header['finished'] ); ?> anwp-section"
	data-sl-game-datetime="<?php echo esc_attr( $sl_header['kickoff_c'] ); ?>">
	<div class="<?php echo esc_attr( implode( ' ', array_filter( $sl_gh_classes ) ) ); ?>" data-sl-live-game="<?php echo absint( $sl_header['game_id'] ); ?>"<?php echo $sl_live ? ' data-sl-live-state="' . esc_attr( $sl_live['state'] ?? 'live' ) . '"' : ''; ?><?php echo ! $sl_live && ! empty( $sl_header['poll_from'] ) ? ' data-sl-live-kickoff="' . absint( $sl_header['poll_from'] ) . '"' : ''; ?>>

		<?php // Background layer ( Premium › Header background, board 26 ): the sport's court lines, or the photo under the header colour. ?>
		<?php if ( 'lines' === $sl_bg_type && $sl_bg_url ) : ?>
			<span class="anwp-sl-lb__gh-lines" aria-hidden="true" style="<?php echo esc_attr( 'background-image: url("' . esc_url_raw( $sl_bg_url ) . '")' ); ?>"></span>
		<?php elseif ( 'photo' === $sl_bg_type && $sl_bg_url ) : ?>
			<img class="anwp-sl-lb__gh-photo" src="<?php echo esc_url( $sl_bg_url ); ?>" alt="" loading="lazy">
		<?php endif; ?>

		<?php if ( $sl_header['meta'] ) : ?>
			<div class="anwp-sl-lb__gh-meta">
				<?php foreach ( $sl_header['meta'] as $sl_item ) : ?>
					<?php if ( $sl_item['url'] ) : ?>
						<a href="<?php echo esc_url( $sl_item['url'] ); ?>"><?php echo esc_html( $sl_item['text'] ); ?></a>
					<?php else : ?>
						<span><?php echo esc_html( $sl_item['text'] ); ?></span>
					<?php endif; ?>
				<?php endforeach; ?>
			</div>
		<?php endif; ?>

		<div class="anwp-sl-lb__gh-main">
			<?php $sl_render_side( (array) $sl_header['home'], 'home' ); ?>

			<div class="anwp-sl-lb__gh-mid">
				<?php // Before the result the score stays hidden ( a live script fills it and shows it ), "vs" stands in; a live game shows it. ?>
				<div class="anwp-sl-lb__gh-score"<?php echo $sl_scored || $sl_live ? '' : ' hidden'; ?>>
					<span class="game--home-score<?php echo $sl_home_lose ? ' is-lose' : ''; ?>" data-sl-live="home"><?php echo esc_html( $sl_home_score ); ?></span>
					<span class="anwp-sl-lb__gh-sep" aria-hidden="true">:</span>
					<span class="game--away-score<?php echo $sl_away_lose ? ' is-lose' : ''; ?>" data-sl-live="away"><?php echo esc_html( $sl_away_score ); ?></span>
				</div>
				<?php if ( ! $sl_scored && ! $sl_live ) : ?>
					<span class="anwp-sl-lb__gh-vs" aria-hidden="true"><?php echo esc_html( $sl_header['labels']['vs'] ); ?></span>
				<?php endif; ?>

				<?php // No whitespace inside: an empty chip hides ( :empty ) until the live script writes the clock. ?>
				<?php if ( $sl_live ) : ?>
					<span class="anwp-sl-lb__gh-status game-header__live-status is-live<?php echo 'break' === ( $sl_live['status']['chip'] ?? '' ) ? ' is-break' : ''; ?>" data-sl-live="status"><?php echo Sports_Leagues_Game_Header::get_live_status_html( $sl_live ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in get_live_status_html(). ?></span>
					<?php if ( '' !== (string) ( $sl_live['status']['note'] ?? '' ) ) : ?>
						<span class="anwp-sl-lb__gh-note"><?php echo esc_html( $sl_live['status']['note'] ); ?></span>
					<?php endif; ?>
				<?php else : ?>
					<span class="anwp-sl-lb__gh-status game-header__live-status" data-sl-live="status"><?php echo esc_html( $sl_header['status'] ); ?></span>
				<?php endif; ?>

				<?php if ( $sl_header['time'] ) : ?>
					<span class="anwp-sl-lb__gh-time"><?php echo esc_html( $sl_header['time'] ); ?></span>
				<?php endif; ?>

				<?php if ( $sl_header['countdown'] ) : ?>
					<div class="anwp-sl-lb__cd" role="timer" aria-label="<?php echo esc_attr( $sl_header['labels']['countdown'] ); ?>"
						data-sl-lb-countdown="<?php echo esc_attr( $sl_header['countdown']['datetime'] ); ?>"
						data-sl-lb-countdown-done="<?php echo esc_attr( $sl_header['countdown']['waiting'] ); ?>">
						<?php foreach ( $sl_header['countdown']['units'] as $sl_unit ) : ?>
							<div><span class="anwp-sl-lb__cd-n" data-sl-lb-cd="<?php echo esc_attr( $sl_unit['u'] ); ?>"><?php echo esc_html( $sl_unit['n'] ); ?></span><span class="anwp-sl-lb__cd-l"><?php echo esc_html( $sl_unit['l'] ); ?></span></div>
						<?php endforeach; ?>
					</div>
				<?php endif; ?>

				<?php if ( $sl_header['waiting'] ) : ?>
					<span class="anwp-sl-lb__gh-waiting"><?php echo esc_html( $sl_header['waiting'] ); ?></span>
				<?php endif; ?>
			</div>

			<?php $sl_render_side( (array) $sl_header['away'], 'away' ); ?>

			<?php if ( ! empty( $sl_header['periods']['rows'] ) ) : ?>
				<?php
				sports_leagues()->load_partial(
					[
						'periods' => $sl_header['periods'],
						'label'   => $sl_header['labels']['periods'],
					],
					'game/game-periods'
				);
				?>
			<?php elseif ( ! $sl_scored ) : ?>
				<?php // A live game's grid before any period has a score ( the live script swaps it in ) and the API live script's grid; empty = hidden. ?>
				<div class="anwp-sl-lb__gh-live-periods game-header__countdown" data-sl-live="periods"></div>
			<?php endif; ?>
		</div>

		<?php
		sports_leagues()->load_partial(
			[
				'under' => $sl_under,
			],
			'game/game-header-events'
		);
		?>

		<?php if ( $sl_header['info'] ) : ?>
			<div class="anwp-sl-lb__gh-foot">
				<span class="anwp-sl-lb__gh-info">
					<?php foreach ( $sl_header['info'] as $sl_item ) : ?>
						<?php if ( isset( $sl_item['people'] ) ) : ?>
							<span class="anwp-sl-lb__gh-off">
								<?php if ( '' !== $sl_item['label'] ) : ?>
									<span class="anwp-sl-lb__gh-off-label"><?php echo esc_html( $sl_item['label'] ); ?>:</span>
								<?php endif; ?>
								<?php
								// One string: template whitespace between the names would print "A , B".
								$sl_people = [];

								foreach ( $sl_item['people'] as $sl_person ) {
									$sl_people[] = $sl_person['url']
										? '<a href="' . esc_url( $sl_person['url'] ) . '">' . esc_html( $sl_person['text'] ) . '</a>'
										: '<span>' . esc_html( $sl_person['text'] ) . '</span>';
								}

								echo implode( ', ', $sl_people ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above.
								?>
							</span>
						<?php elseif ( $sl_item['url'] ) : ?>
							<a href="<?php echo esc_url( $sl_item['url'] ); ?>"><?php echo esc_html( $sl_item['text'] ); ?></a>
						<?php else : ?>
							<span><?php echo esc_html( $sl_item['text'] ); ?></span>
						<?php endif; ?>
					<?php endforeach; ?>
				</span>
			</div>
		<?php endif; ?>
	</div>
	<?php
	/**
	 * Game actions ( Premium Advanced Buttons ) - under the band, on the page ground.
	 *
	 * @since 0.1.0
	 */
	do_action( 'sports-leagues/game-actions', (array) $data, 'game-header' );
	?>
</div>
