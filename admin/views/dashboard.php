<?php
/**
 * Dashboard page for AnWP Sports Leagues
 *
 * @link       https://anwp.pro
 * @since      0.11.0
 * @since      0.14.1 Redesigned as Dashboard with stats and changelog.
 * @since      0.15.0 Rebuilt to board 4: Setup checklist, Games, Active tournaments, Your data, Sport line.
 *
 * @package    Sports_Leagues
 * @subpackage Sports_Leagues/admin/views
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! current_user_can( 'manage_options' ) ) {
	wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
}

$sl_data  = sports_leagues()->dashboard->get_data();
$sl_setup = $sl_data['setup'];
$sl_samp  = $sl_data['samples'];
$sl_gap   = $sl_data['preset_gap'];
$sl_games = $sl_data['games'];
$sl_tours = $sl_data['tournaments'];
$sl_tiles = $sl_data['tiles'];
$sl_sport = $sl_data['sport'];
$sl_news  = $sl_data['news'];

$sl_show_games = ! empty( $sl_games['live'] ) || ! empty( $sl_games['today'] ) || ! empty( $sl_games['waiting'] ) || ! empty( $sl_games['next'] );

// Add New ▾ order (board 4): the things added most first.
$sl_add_order = [ 'teams', 'games', 'tournaments', 'standings', 'players', 'staff', 'officials', 'venues', 'leagues', 'seasons' ];

// What's new stays closed until the user opens it; postbox.js stores the closed list per user.
$sl_closed_boxes = get_user_option( 'closedpostboxes_toplevel_page_sports-leagues' );
$sl_news_closed  = is_array( $sl_closed_boxes ) ? in_array( 'sl-dash-news', $sl_closed_boxes, true ) : true;

$sl_new_tab = '<span class="screen-reader-text">' . esc_html__( '(opens in a new tab)', 'sports-leagues' ) . '</span>';

/**
 * One game row of the Games card.
 *
 * @param array  $game Row from Sports_Leagues_Dashboard::get_games().
 * @param string $kind live (chip, running score, Live Desk), today (kickoff time, Report Live),
 *                     waiting (Add result) or next.
 */
$sl_game_row = static function ( array $game, string $kind ) {
	$sl_live = 'live' === $kind ? $game['live'] : [];
	$sl_desk = $sl_live ? $sl_live['desk_url'] : '';
	?>
	<div class="sl-dash-game">
		<?php if ( $sl_live ) : ?>
			<span class="sl-dash-game__date"><?php echo Sports_Leagues_Admin_UI::live_chip( $sl_live ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in live_chip() ?></span>
		<?php else : ?>
			<span class="sl-dash-game__date"><?php echo esc_html( 'today' === $kind ? $game['time'] : $game['date'] ); ?></span>
		<?php endif; ?>
		<a class="sl-dash-game__match" href="<?php echo esc_url( $sl_desk ? $sl_desk : $game['edit_url'] ); ?>">
			<?php foreach ( [ 'home', 'away' ] as $sl_side ) : ?>
				<?php if ( 'away' === $sl_side && $sl_live ) : ?>
					<span class="sl-dash-game__sc"><?php echo esc_html( $sl_live['home'] . ' : ' . $sl_live['away'] ); ?></span>
				<?php elseif ( 'away' === $sl_side ) : ?>
					<span class="sl-dash-game__v"><?php echo esc_html_x( 'v', 'between the two teams of a game', 'sports-leagues' ); ?></span>
				<?php endif; ?>
				<?php if ( $game[ $sl_side ]['logo'] ) : ?>
					<img src="<?php echo esc_url( $game[ $sl_side ]['logo'] ); ?>" alt="" width="24" height="24" loading="lazy">
				<?php else : ?>
					<span class="sl-dash-game__nologo"><?php echo Sports_Leagues_Admin_UI::icon( 'team', 16 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
				<?php endif; ?>
				<b><?php echo esc_html( $game[ $sl_side ]['title'] ); ?></b>
			<?php endforeach; ?>
		</a>
		<?php if ( $sl_live && '' !== $sl_live['reporter'] ) : ?>
			<?php /* translators: %s: name of the user reporting the game live */ ?>
			<span class="sl-dash-game__where"><?php echo esc_html( sprintf( __( 'Reported by %s', 'sports-leagues' ), $sl_live['reporter'] ) ); ?></span>
		<?php else : ?>
			<span class="sl-dash-game__where"><?php echo esc_html( $game['where'] ); ?></span>
		<?php endif; ?>
		<?php if ( $sl_desk ) : ?>
			<a class="sl-dash-game__result" href="<?php echo esc_url( $sl_desk ); ?>"><?php echo esc_html__( 'Live Desk', 'sports-leagues' ); ?></a>
		<?php elseif ( 'today' === $kind ) : ?>
			<a class="sl-dash-game__result" href="<?php echo esc_url( $game['report_url'] ); ?>"><?php echo esc_html__( 'Report Live', 'sports-leagues' ); ?></a>
		<?php elseif ( 'waiting' === $kind ) : ?>
			<a class="sl-dash-game__result" href="<?php echo esc_url( $game['result_url'] ); ?>"><?php echo esc_html__( 'Add result', 'sports-leagues' ); ?></a>
		<?php else : ?>
			<span></span>
		<?php endif; ?>
	</div>
	<?php
};
?>
<div class="wrap sl-dash">

	<?php
	Sports_Leagues_Admin_UI::page_header(
		[
			'title'   => __( 'Dashboard', 'sports-leagues' ),
			'docs'    => Sports_Leagues_Docs::url( 'root' ),
			'version' => true,
		]
	);

	// "Remove the sample results" reloads here with the count (read-only, display only).
	$sl_removed = isset( $_GET['sl_samples_removed'] ) ? absint( $_GET['sl_samples_removed'] ) : null; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
	?>

	<?php if ( null !== $sl_removed ) : ?>
		<div class="notice notice-success inline sl-dash-notice" role="status">
			<p>
				<?php
				/* translators: %d: number of sample games removed */
				echo esc_html( sprintf( _n( 'Sample results removed: %d game.', 'Sample results removed: %d games.', $sl_removed, 'sports-leagues' ), $sl_removed ) );
				?>
			</p>
		</div>
	<?php endif; ?>

	<?php if ( $sl_samp ) : ?>
		<div class="notice notice-warning inline sl-dash-notice">
			<p>
				<strong><?php echo esc_html__( 'Sample results are on your public pages.', 'sports-leagues' ); ?></strong>
				<?php
				echo esc_html(
					$sl_samp['tournament']
						/* translators: 1: number of sample games, 2: tournament name */
						? sprintf( _n( 'The %1$d game in %2$s has a made-up score. It shows on the game, team and tournament pages, and the standing is calculated from it. Remove it before you enter real results.', 'The %1$d games in %2$s have made-up scores. They show on the game, team and tournament pages, and the standing is calculated from them. Remove them before you enter real results.', $sl_samp['games'], 'sports-leagues' ), $sl_samp['games'], $sl_samp['tournament'] )
						/* translators: %d: number of sample games */
						: sprintf( _n( 'The %d sample game has a made-up score. It shows on the game, team and tournament pages, and the standing is calculated from it. Remove it before you enter real results.', 'The %d sample games have made-up scores. They show on the game, team and tournament pages, and the standing is calculated from them. Remove them before you enter real results.', $sl_samp['games'], 'sports-leagues' ), $sl_samp['games'] )
				);
				?>
			</p>
			<button type="button" class="button button-compact sl-dash-rm-open"><?php echo esc_html__( 'Remove the sample results', 'sports-leagues' ); ?></button>
		</div>

		<?php // Board 4b confirm. ?>
		<dialog class="sl-ss-dialog" id="sl-dash-rm" aria-labelledby="sl-dash-rm-t" data-url="<?php echo esc_url( rest_url( 'sports-leagues/v1/setup/samples' ) ); ?>" data-nonce="<?php echo esc_attr( wp_create_nonce( 'wp_rest' ) ); ?>" data-done="<?php echo esc_url( admin_url( 'admin.php?page=sports-leagues' ) ); ?>">
			<h2 class="sl-ss-dialog__title" id="sl-dash-rm-t"><?php echo esc_html__( 'Remove the sample results?', 'sports-leagues' ); ?></h2>
			<p class="sl-ss-dialog__text">
				<?php
				/* translators: %d: number of sample games */
				echo esc_html( sprintf( _n( 'This deletes the %d sample game. The standing stays and is empty until you enter real results. Your teams, league, season and tournament stay too.', 'This deletes the %d sample games. The standing stays and is empty until you enter real results. Your teams, league, season and tournament stay too.', $sl_samp['games'], 'sports-leagues' ), $sl_samp['games'] ) );
				?>
			</p>
			<p class="sl-ss-dialog__text sl-dash-dialog__more"><?php echo esc_html__( 'Games you added yourself are kept. A sample game you edited is still a sample game and is removed too.', 'sports-leagues' ); ?></p>
			<p class="sl-dash-dialog__error" role="alert" hidden><?php echo esc_html__( 'Couldn\'t remove the sample results. Reload the page and try again.', 'sports-leagues' ); ?></p>
			<div class="sl-ss-dialog__actions">
				<button type="button" class="button sl-dash-dialog-cancel"><?php echo esc_html__( 'Cancel', 'sports-leagues' ); ?></button>
				<button type="button" class="button button-primary sl-dash-rm-yes"><?php echo esc_html__( 'Remove sample results', 'sports-leagues' ); ?></button>
			</div>
		</dialog>
	<?php endif; ?>

	<div class="sl-dash__grid">
		<div class="sl-dash__col">

			<?php if ( ! $sl_setup['hidden'] ) : ?>
				<div class="postbox sl-dash-setup" id="sl-dash-setup">
					<div class="postbox-header">
						<h2 class="sl-dash-h">
							<?php echo esc_html__( 'Setup', 'sports-leagues' ); ?>
							<span class="sl-dash-count">
								<?php
								/* translators: %d: number of setup steps done, out of 5 */
								echo esc_html( sprintf( __( '%d of 5 done', 'sports-leagues' ), $sl_setup['done'] ) );
								?>
							</span>
						</h2>
						<div class="sl-dash-hact">
							<?php if ( $sl_setup['all_done'] ) : ?>
								<span class="sl-dash-hide-error" role="alert" hidden><?php echo esc_html__( 'Couldn\'t hide the list. Reload the page and try again.', 'sports-leagues' ); ?></span>
								<button type="button" class="button-link sl-dash-hide" data-url="<?php echo esc_url( rest_url( 'sports-leagues/v1/dashboard/setup' ) ); ?>" data-nonce="<?php echo esc_attr( wp_create_nonce( 'wp_rest' ) ); ?>">
									<?php echo esc_html__( 'Hide this list', 'sports-leagues' ); ?>
								</button>
							<?php else : ?>
								<a class="button button-compact button-primary" href="<?php echo esc_url( $sl_setup['next_url'] ); ?>">
									<?php echo 0 === $sl_setup['done'] ? esc_html__( 'Start setup', 'sports-leagues' ) : esc_html__( 'Continue setup', 'sports-leagues' ); ?>
								</a>
							<?php endif; ?>
						</div>
					</div>
					<div class="inside">
						<?php if ( $sl_setup['all_done'] ) : ?>
							<div class="sl-dash-steps">
								<div class="sl-dash-step is-done">
									<span class="sl-dash-step__icon"><?php echo Sports_Leagues_Admin_UI::icon( 'check' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
									<span class="sl-dash-step__text"><span class="sl-dash-step__label"><?php echo esc_html__( 'Setup done. Your league is ready.', 'sports-leagues' ); ?></span></span>
									<?php if ( $sl_setup['done_url'] ) : ?>
										<a class="sl-dash-step__link" href="<?php echo esc_url( $sl_setup['done_url'] ); ?>"><?php echo esc_html__( 'See the tournament page', 'sports-leagues' ); ?></a>
									<?php endif; ?>
								</div>
							</div>
						<?php else : ?>
							<div class="sl-dash-progress" role="progressbar" aria-label="<?php echo esc_attr__( 'Setup progress', 'sports-leagues' ); ?>" aria-valuemin="0" aria-valuemax="5" aria-valuenow="<?php echo absint( $sl_setup['done'] ); ?>">
								<i style="width: <?php echo absint( $sl_setup['done'] * 20 ); ?>%"></i>
							</div>
							<div class="sl-dash-steps">
								<?php foreach ( $sl_setup['steps'] as $sl_step ) : ?>
									<div class="sl-dash-step <?php echo $sl_step['done'] ? 'is-done' : ''; ?>">
										<span class="sl-dash-step__icon">
											<?php echo Sports_Leagues_Admin_UI::icon( $sl_step['done'] ? 'check' : 'todo' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?>
											<span class="screen-reader-text"><?php echo $sl_step['done'] ? esc_html__( 'Done:', 'sports-leagues' ) : esc_html__( 'To do:', 'sports-leagues' ); ?></span>
										</span>
										<span class="sl-dash-step__text">
											<span class="sl-dash-step__label"><?php echo esc_html( $sl_step['label'] ); ?></span>
											<span class="sl-dash-step__desc"><?php echo esc_html( $sl_step['desc'] ); ?></span>
										</span>
										<a class="sl-dash-step__link" href="<?php echo esc_url( $sl_step['url'] ); ?>"><?php echo esc_html( $sl_step['link_label'] ); ?></a>
									</div>
								<?php endforeach; ?>
							</div>
						<?php endif; ?>

						<?php if ( $sl_gap ) : ?>
							<?php // Premium came after the sport was loaded: its part of the preset (standing columns + ranking) was never loaded. ?>
							<div class="sl-dash-gap" data-url="<?php echo esc_url( rest_url( 'sports-leagues/v1/sport-setup/pro-part' ) ); ?>" data-nonce="<?php echo esc_attr( wp_create_nonce( 'wp_rest' ) ); ?>">
								<span class="sl-dash-step__icon"><?php echo Sports_Leagues_Admin_UI::icon( 'gem' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
								<span class="sl-dash-step__text">
									<span class="sl-dash-step__label sl-dash-gap__desc">
										<?php
										/* translators: %s: sport name */
										echo esc_html( sprintf( __( 'Premium has extra setup for %s', 'sports-leagues' ), $sl_gap['label'] ?? '' ) );
										?>
									</span>
									<span class="sl-dash-step__label sl-dash-gap__done" hidden>
										<?php
										/* translators: %s: sport name */
										echo esc_html( sprintf( __( 'Premium setup for %s is loaded', 'sports-leagues' ), $sl_gap['label'] ?? '' ) );
										?>
									</span>
									<?php // What the part adds (Premium's columns + ranking, by abbreviation), else a general line. ?>
									<span class="sl-dash-step__desc sl-dash-gap__desc"><?php echo esc_html( ( $sl_gap['desc'] ?? '' ) ? $sl_gap['desc'] : __( 'Standing columns and ranking rules made for this sport.', 'sports-leagues' ) ); ?></span>
									<span class="sl-dash-step__desc sl-dash-gap__done" hidden><a href="<?php echo esc_url( admin_url( 'admin.php?page=sl-standing-settings' ) ); ?>"><?php echo esc_html__( 'See them in Sport Setup › Standing Rules', 'sports-leagues' ); ?></a></span>
									<span class="sl-dash-gap__error" role="alert" hidden><?php echo esc_html__( 'Couldn\'t load the Premium setup. Reload the page and try again.', 'sports-leagues' ); ?></span>
								</span>
								<button type="button" class="button button-compact sl-dash-gap-btn"><?php echo esc_html__( 'Load it', 'sports-leagues' ); ?></button>
							</div>
							<dialog class="sl-ss-dialog" id="sl-dash-gap-ask" aria-labelledby="sl-dash-gap-t">
								<h2 class="sl-ss-dialog__title" id="sl-dash-gap-t"><?php echo esc_html__( 'Replace your standing columns?', 'sports-leagues' ); ?></h2>
								<p class="sl-ss-dialog__text"><?php echo esc_html__( 'The site already has its own Premium standing columns or ranking. Loading the Premium setup replaces both. Your sport, stats and games stay as they are.', 'sports-leagues' ); ?></p>
								<div class="sl-ss-dialog__actions">
									<button type="button" class="button sl-dash-dialog-cancel"><?php echo esc_html__( 'Cancel', 'sports-leagues' ); ?></button>
									<button type="button" class="button button-primary sl-dash-gap-yes"><?php echo esc_html__( 'Replace them', 'sports-leagues' ); ?></button>
								</div>
							</dialog>
						<?php endif; ?>
					</div>
				</div>
			<?php endif; ?>

			<?php if ( $sl_show_games ) : ?>
				<div class="postbox sl-dash-games">
					<div class="postbox-header">
						<h2 class="sl-dash-h">
							<span class="sl-dash-h__icon"><?php echo Sports_Leagues_Admin_UI::icon( 'game', 20 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
							<?php echo esc_html__( 'Games', 'sports-leagues' ); ?>
						</h2>
						<?php if ( $sl_tiles['items']['games']['can_add'] ) : ?>
							<div class="sl-dash-hact">
								<a class="button button-compact anwp-btn-icon" href="<?php echo esc_url( $sl_tiles['items']['games']['add_url'] ); ?>">
									<span class="dashicons dashicons-plus-alt2" aria-hidden="true"></span>
									<?php echo esc_html__( 'Add Game', 'sports-leagues' ); ?>
								</a>
							</div>
						<?php endif; ?>
					</div>
					<div class="inside sl-dash-flush">
						<?php if ( ! empty( $sl_games['live'] ) ) : ?>
							<div class="sl-dash-gsec">
								<h3 class="sl-dash-gsec__h">
									<span class="sl-dash-gsec__dot is-live" aria-hidden="true"></span>
									<?php echo esc_html__( 'Live now', 'sports-leagues' ); ?>
									<a class="sl-dash-count" href="<?php echo esc_url( $sl_games['live_url'] ); ?>"><?php echo esc_html( number_format_i18n( $sl_games['live_count'] ) ); ?><span class="screen-reader-text"> <?php echo esc_html__( 'games: open the Live list', 'sports-leagues' ); ?></span></a>
								</h3>
								<?php
								foreach ( $sl_games['live'] as $sl_game ) {
									$sl_game_row( $sl_game, 'live' );
								}
								?>
							</div>
						<?php endif; ?>
						<?php if ( ! empty( $sl_games['today'] ) ) : ?>
							<div class="sl-dash-gsec">
								<h3 class="sl-dash-gsec__h">
									<span class="sl-dash-gsec__dot is-today" aria-hidden="true"></span>
									<?php echo esc_html__( 'Today', 'sports-leagues' ); ?>
									<a class="sl-dash-count" href="<?php echo esc_url( $sl_games['today_url'] ); ?>"><?php echo esc_html( number_format_i18n( $sl_games['today_count'] ) ); ?><span class="screen-reader-text"> <?php echo esc_html__( 'games: open today\'s games in the list', 'sports-leagues' ); ?></span></a>
								</h3>
								<?php
								foreach ( $sl_games['today'] as $sl_game ) {
									$sl_game_row( $sl_game, 'today' );
								}
								?>
							</div>
						<?php endif; ?>
						<?php if ( ! empty( $sl_games['waiting'] ) ) : ?>
							<div class="sl-dash-gsec">
								<h3 class="sl-dash-gsec__h">
									<span class="sl-dash-gsec__dot" aria-hidden="true"></span>
									<?php echo esc_html__( 'Waiting for a result', 'sports-leagues' ); ?>
									<a class="sl-dash-count" href="<?php echo esc_url( $sl_games['waiting_url'] ); ?>"><?php echo esc_html( number_format_i18n( $sl_games['waiting_count'] ) ); ?><span class="screen-reader-text"> <?php echo esc_html__( 'games: open the Waiting for a result list', 'sports-leagues' ); ?></span></a>
								</h3>
								<?php
								foreach ( $sl_games['waiting'] as $sl_game ) {
									$sl_game_row( $sl_game, 'waiting' );
								}
								?>
							</div>
						<?php endif; ?>
						<?php if ( ! empty( $sl_games['next'] ) ) : ?>
							<div class="sl-dash-gsec">
								<h3 class="sl-dash-gsec__h"><?php echo esc_html__( 'Next games', 'sports-leagues' ); ?></h3>
								<?php
								foreach ( $sl_games['next'] as $sl_game ) {
									$sl_game_row( $sl_game, 'next' );
								}
								?>
							</div>
						<?php endif; ?>
						<p class="sl-dash-foot">
							<?php if ( ! empty( $sl_games['live'] ) ) : ?>
								<?php echo esc_html__( 'Live now: games open in the Live Desk.', 'sports-leagues' ); ?>
							<?php endif; ?>
							<?php if ( ! empty( $sl_games['today'] ) ) : ?>
								<?php echo esc_html__( 'Today: kickoff is today and the game hasn\'t started.', 'sports-leagues' ); ?>
							<?php endif; ?>
							<?php if ( ! empty( $sl_games['waiting'] ) && ( ! empty( $sl_games['live'] ) || ! empty( $sl_games['today'] ) ) ) : ?>
								<?php echo esc_html__( 'Waiting for a result: the kickoff has passed and the game still has no score.', 'sports-leagues' ); ?>
							<?php elseif ( ! empty( $sl_games['waiting'] ) ) : ?>
								<?php echo esc_html__( 'Waiting for a result: the kickoff has passed and the game still has no score. Newest first, up to 5. Click a game to open it.', 'sports-leagues' ); ?>
							<?php endif; ?>
							<a href="<?php echo esc_url( $sl_tiles['items']['games']['list_url'] ); ?>"><?php echo esc_html__( 'All games', 'sports-leagues' ); ?></a>
						</p>
					</div>
				</div>
			<?php endif; ?>

			<?php if ( ! empty( $sl_tours['items'] ) ) : ?>
				<div class="postbox sl-dash-tours">
					<div class="postbox-header">
						<h2 class="sl-dash-h">
							<span class="sl-dash-h__icon"><?php echo Sports_Leagues_Admin_UI::icon( 'tournament', 20 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
							<?php echo esc_html__( 'Active tournaments', 'sports-leagues' ); ?>
							<span class="sl-dash-count"><?php echo esc_html( number_format_i18n( $sl_tours['count'] ) ); ?></span>
						</h2>
						<div class="sl-dash-hact">
							<a class="button button-compact" href="<?php echo esc_url( $sl_tiles['items']['tournaments']['list_url'] ); ?>"><?php echo esc_html__( 'All Tournaments', 'sports-leagues' ); ?></a>
						</div>
					</div>
					<div class="inside sl-dash-flush">
						<?php foreach ( $sl_tours['items'] as $sl_tour ) : ?>
							<?php $sl_pct = $sl_tour['total'] ? round( $sl_tour['played'] / $sl_tour['total'] * 100 ) : 0; ?>
							<div class="sl-dash-tour">
								<?php if ( $sl_tour['logo'] ) : ?>
									<img class="sl-dash-tour__logo" src="<?php echo esc_url( $sl_tour['logo'] ); ?>" alt="" width="40" height="40" loading="lazy">
								<?php else : ?>
									<span class="sl-dash-tile"><?php echo Sports_Leagues_Admin_UI::icon( 'tournament' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
								<?php endif; ?>
								<span class="sl-dash-tour__name">
									<a href="<?php echo esc_url( $sl_tour['edit_url'] ); ?>"><?php echo esc_html( $sl_tour['title'] ); ?></a>
									<span class="sl-dash-tour__stage"><?php echo esc_html( $sl_tour['stage'] ); ?></span>
									<?php if ( $sl_tour['starts'] ) : ?>
										<span class="sl-tools-badge sl-dash-tour__soon">
											<span class="sl-tools-badge__ring" aria-hidden="true"></span>
											<?php
											/* translators: %s: tournament start date */
											echo esc_html( sprintf( __( 'Upcoming · starts %s', 'sports-leagues' ), date_i18n( _x( 'M j', 'upcoming tournament start date', 'sports-leagues' ), strtotime( $sl_tour['starts'] ) ) ) );
											?>
										</span>
									<?php endif; ?>
								</span>
								<span class="sl-dash-tour__prog">
									<?php if ( $sl_tour['played'] ) : ?>
										<?php
										/* translators: %s: tournament name */
										$sl_prog_label = sprintf( __( '%s: games played', 'sports-leagues' ), $sl_tour['title'] );
										?>
										<span class="sl-dash-bar" role="progressbar" aria-label="<?php echo esc_attr( $sl_prog_label ); ?>" aria-valuemin="0" aria-valuemax="<?php echo absint( $sl_tour['total'] ); ?>" aria-valuenow="<?php echo absint( $sl_tour['played'] ); ?>"><i style="width: <?php echo absint( $sl_pct ); ?>%"></i></span>
										<span class="sl-dash-tour__line">
											<?php
											echo esc_html(
												sprintf(
													$sl_tour['sample']
														/* translators: 1: games played, 2: all games of the tournament - the wizard's made-up results */
														? _n( '%1$s of %2$s game played (sample results)', '%1$s of %2$s games played (sample results)', $sl_tour['total'], 'sports-leagues' )
														/* translators: 1: games played, 2: all games of the tournament */
														: _n( '%1$s of %2$s game played', '%1$s of %2$s games played', $sl_tour['total'], 'sports-leagues' ),
													number_format_i18n( $sl_tour['played'] ),
													number_format_i18n( $sl_tour['total'] )
												)
											);
											?>
										</span>
									<?php else : ?>
										<span class="sl-dash-tour__line">
											<?php
											echo esc_html(
												sprintf(
													/* translators: %s: number of games in a tournament that has no results yet */
													_n( 'No results yet · %s game', 'No results yet · %s games', $sl_tour['total'], 'sports-leagues' ),
													number_format_i18n( $sl_tour['total'] )
												)
											);
											?>
										</span>
									<?php endif; ?>
								</span>
								<span class="sl-dash-tour__act">
									<a href="<?php echo esc_url( $sl_tour['standings_url'] ); ?>"><?php echo esc_html__( 'Standings', 'sports-leagues' ); ?></a>
									<a href="<?php echo esc_url( $sl_tour['games_url'] ); ?>"><?php echo esc_html__( 'Games', 'sports-leagues' ); ?></a>
								</span>
							</div>
						<?php endforeach; ?>
					</div>
				</div>
			<?php endif; ?>

			<div class="postbox sl-dash-data">
				<div class="postbox-header">
					<h2 class="sl-dash-h"><?php echo esc_html__( 'Your data', 'sports-leagues' ); ?></h2>
					<div class="sl-dash-hact">
						<button type="button" class="button button-compact anwp-btn-icon sl-dash-add-btn" popovertarget="sl-dash-add">
							<span class="dashicons dashicons-plus-alt2" aria-hidden="true"></span>
							<?php echo esc_html__( 'Add New', 'sports-leagues' ); ?>
							<span class="dashicons dashicons-arrow-down-alt2 sl-dash-add-btn__caret" aria-hidden="true"></span>
						</button>
						<div class="sl-dash-add" id="sl-dash-add" popover role="group" aria-label="<?php echo esc_attr__( 'Add new', 'sports-leagues' ); ?>">
							<?php
							foreach ( $sl_add_order as $sl_key ) :
								$sl_item = $sl_tiles['items'][ $sl_key ];
								$sl_icon = Sports_Leagues_Admin_UI::icon( $sl_item['icon'], 16 );
								?>
								<?php if ( $sl_item['can_add'] ) : ?>
									<a class="sl-dash-add__item" href="<?php echo esc_url( $sl_item['add_url'] ); ?>">
										<span class="sl-dash-add__icon"><?php echo $sl_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
										<?php echo esc_html( $sl_item['add_label'] ); ?>
									</a>
								<?php else : ?>
									<span class="sl-dash-add__item is-off" aria-disabled="true">
										<span class="sl-dash-add__icon"><?php echo $sl_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
										<?php echo esc_html( $sl_item['add_label'] ); ?>
										<small><?php echo esc_html( $sl_item['need'] ); ?></small>
									</span>
								<?php endif; ?>
							<?php endforeach; ?>
						</div>
					</div>
				</div>
				<div class="inside">
					<div class="sl-dash-strip">
						<?php foreach ( $sl_tiles['items'] as $sl_item ) : ?>
							<a class="sl-dash-strip__item <?php echo $sl_item['count'] ? '' : 'is-zero'; ?>" href="<?php echo esc_url( $sl_item['list_url'] ); ?>">
								<span class="sl-dash-strip__icon"><?php echo Sports_Leagues_Admin_UI::icon( $sl_item['icon'], 16 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
								<b><?php echo esc_html( number_format_i18n( $sl_item['count'] ) ); ?></b>
								<span class="sl-dash-strip__label"><?php echo esc_html( $sl_item['label'] ); ?></span>
							</a>
						<?php endforeach; ?>
					</div>
					<?php if ( $sl_tiles['blocked'] ) : ?>
						<p class="sl-dash-need">
							<?php echo esc_html( $sl_tiles['blocked'] ); ?>
							<a href="<?php echo esc_url( $sl_tiles['blocked_url'] ); ?>"><?php echo esc_html( $sl_tiles['blocked_link_label'] ); ?></a>
						</p>
					<?php endif; ?>
				</div>
			</div>

		</div>

		<div class="sl-dash__col">

			<div class="postbox sl-dash-sport">
				<div class="inside">
					<span class="sl-dash-tile"><?php echo Sports_Leagues_Admin_UI::icon( $sl_sport['slug'] ?: 'sliders' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
					<span class="sl-dash-sport__text">
						<b><?php echo esc_html( $sl_sport['title'] ); ?></b>
						<span class="sl-dash-sport__line <?php echo $sl_sport['set_up'] ? '' : 'is-off'; ?>"><?php echo esc_html( $sl_sport['line'] ); ?></span>
					</span>
					<a class="button button-compact" href="<?php echo esc_url( $sl_sport['url'] ); ?>"><?php echo esc_html( $sl_sport['link_label'] ); ?></a>
				</div>
			</div>

			<?php if ( 'premium' === $sl_data['promo'] ) : ?>
				<div class="postbox">
					<div class="postbox-header">
						<h2 class="sl-dash-h"><?php echo esc_html__( 'Sports Leagues Premium', 'sports-leagues' ); ?> <span class="sl-dash-badge is-info"><?php echo esc_html_x( 'PRO', 'premium badge', 'sports-leagues' ); ?></span></h2>
					</div>
					<div class="inside">
						<ul class="sl-dash-list">
							<li><?php echo esc_html__( 'Layout Builder for team, player, game and tournament pages', 'sports-leagues' ); ?></li>
							<li><?php echo esc_html__( 'Tournament brackets', 'sports-leagues' ); ?></li>
							<li><?php echo esc_html__( 'Live game updates', 'sports-leagues' ); ?></li>
							<li><?php echo esc_html__( 'AI Writer for game previews and reports', 'sports-leagues' ); ?></li>
							<li><?php echo esc_html__( 'User roles and game edit rights', 'sports-leagues' ); ?></li>
						</ul>
						<a class="button button-primary" href="https://anwp.pro/sports-leagues-premium-addon/?utm_source=plugin-admin&amp;utm_medium=referral&amp;utm_campaign=sl-premium&amp;utm_content=dashboard" target="_blank" rel="noopener"><?php echo esc_html__( 'Get Premium', 'sports-leagues' ); ?><?php echo $sl_new_tab; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above ?></a>
						<p class="sl-dash-small">
							<?php echo esc_html__( 'Automatic data import from live sports APIs is a separate plugin:', 'sports-leagues' ); ?>
							<a href="https://anwp.pro/sports-api-hub/" target="_blank" rel="noopener"><?php echo esc_html__( 'Sports API Hub', 'sports-leagues' ); ?><?php echo $sl_new_tab; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above ?></a>.
						</p>
					</div>
				</div>
			<?php elseif ( 'hub' === $sl_data['promo'] ) : ?>
				<div class="postbox">
					<div class="postbox-header">
						<h2 class="sl-dash-h"><?php echo esc_html__( 'Import games automatically', 'sports-leagues' ); ?></h2>
					</div>
					<div class="inside">
						<p class="sl-dash-text"><?php echo esc_html__( 'Sports API Hub imports games, box scores, standings and player stats from live sports APIs. It\'s a separate plugin.', 'sports-leagues' ); ?></p>
						<a class="button" href="https://anwp.pro/sports-api-hub/" target="_blank" rel="noopener"><?php echo esc_html__( 'Learn about Sports API Hub', 'sports-leagues' ); ?><?php echo $sl_new_tab; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above ?></a>
					</div>
				</div>
			<?php endif; ?>

			<div class="postbox">
				<div class="postbox-header">
					<h2 class="sl-dash-h"><?php echo esc_html__( 'Support', 'sports-leagues' ); ?></h2>
				</div>
				<div class="inside">
					<?php if ( $sl_data['premium'] ) : ?>
						<p class="sl-dash-text"><?php echo esc_html__( 'Your licence includes ticket support.', 'sports-leagues' ); ?></p>
						<a class="button" href="<?php echo esc_url( admin_url( 'admin.php?page=support' ) ); ?>"><?php echo esc_html__( 'Open a support ticket', 'sports-leagues' ); ?></a>
					<?php else : ?>
						<p class="sl-dash-text"><?php echo esc_html__( 'Ask in the community forum. Premium includes ticket support.', 'sports-leagues' ); ?></p>
						<a class="button" href="https://support.anwp.pro/communities/4-sports-leagues" target="_blank" rel="noopener"><?php echo esc_html__( 'Community forum', 'sports-leagues' ); ?><?php echo $sl_new_tab; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above ?></a>
					<?php endif; ?>
				</div>
			</div>

			<?php if ( ! empty( $sl_news ) ) : ?>
				<div class="postbox sl-dash-news <?php echo $sl_news_closed ? 'closed' : ''; ?>" id="sl-dash-news">
					<div class="postbox-header">
						<h2 class="hndle is-non-sortable sl-dash-h">
							<?php
							/* translators: %s: plugin version number */
							echo esc_html( sprintf( __( 'What\'s new in %s', 'sports-leagues' ), $sl_news['version'] ) );
							?>
						</h2>
						<div class="handle-actions hide-if-no-js">
							<button type="button" class="handlediv" aria-expanded="<?php echo $sl_news_closed ? 'false' : 'true'; ?>">
								<span class="screen-reader-text"><?php echo esc_html__( 'Toggle panel: What\'s new', 'sports-leagues' ); ?></span>
								<span class="toggle-indicator" aria-hidden="true"></span>
							</button>
						</div>
					</div>
					<div class="inside">
						<ul class="sl-dash-news__list">
							<?php foreach ( $sl_news['items'] as $sl_news_item ) : ?>
								<li>
									<span class="sl-dash-badge is-<?php echo esc_attr( $sl_news_item['type'] ); ?>"><?php echo esc_html( $sl_news_item['label'] ); ?></span>
									<span><?php echo esc_html( $sl_news_item['text'] ); ?></span>
								</li>
							<?php endforeach; ?>
						</ul>
						<a href="<?php echo esc_url( $sl_news['url'] ); ?>" target="_blank" rel="noopener"><?php echo esc_html__( 'Full changelog', 'sports-leagues' ); ?><?php echo $sl_new_tab; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above ?></a>
					</div>
				</div>
				<?php wp_nonce_field( 'closedpostboxes', 'closedpostboxesnonce', false ); ?>
			<?php endif; ?>
		</div>
	</div>
</div>
<script>
	document.addEventListener( 'DOMContentLoaded', function() {
		// What's new open / closed, saved per user.
		if ( window.postboxes && window.pagenow ) {
			window.postboxes.add_postbox_toggles( window.pagenow );
		}

		// Hide the finished Setup list.
		var hideBtn = document.querySelector( '.sl-dash-hide' );

		if ( hideBtn ) {
			hideBtn.addEventListener( 'click', function() {
				var errorEl = document.querySelector( '.sl-dash-hide-error' );

				hideBtn.disabled = true;
				errorEl.hidden = true;

				fetch( hideBtn.dataset.url, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': hideBtn.dataset.nonce },
					body: JSON.stringify( { hidden: true } )
				} ).then( function( response ) {
					if ( ! response.ok ) {
						throw new Error( response.status );
					}

					document.getElementById( 'sl-dash-setup' ).remove();
				} ).catch( function() {
					hideBtn.disabled = false;
					errorEl.hidden = false;
				} );
			} );
		}

		// A dialog's Cancel closes it.
		document.querySelectorAll( '.sl-dash-dialog-cancel' ).forEach( function( cancelBtn ) {
			cancelBtn.addEventListener( 'click', function() {
				cancelBtn.closest( 'dialog' ).close();
			} );
		} );

		// Remove the sample results (board 4b): confirm, delete, reload with the count.
		var rmDialog = document.getElementById( 'sl-dash-rm' );
		var rmOpen = document.querySelector( '.sl-dash-rm-open' );

		if ( rmDialog && rmOpen && rmDialog.showModal ) {
			rmOpen.addEventListener( 'click', function() {
				rmDialog.showModal();
			} );

			rmDialog.querySelector( '.sl-dash-rm-yes' ).addEventListener( 'click', function( event ) {
				var yesBtn = event.currentTarget;
				var errorEl = rmDialog.querySelector( '.sl-dash-dialog__error' );

				yesBtn.disabled = true;
				errorEl.hidden = true;

				fetch( rmDialog.dataset.url, {
					method: 'DELETE',
					headers: { 'X-WP-Nonce': rmDialog.dataset.nonce }
				} ).then( function( response ) {
					if ( ! response.ok ) {
						throw new Error( response.status );
					}

					return response.json();
				} ).then( function( data ) {
					var doneUrl = new URL( rmDialog.dataset.done, window.location.href );

					doneUrl.searchParams.set( 'sl_samples_removed', String( parseInt( data && data.games, 10 ) || 0 ) );
					window.location.assign( doneUrl.toString() );
				} ).catch( function() {
					yesBtn.disabled = false;
					errorEl.hidden = false;
				} );
			} );
		}

		// Premium's part of the sport preset: load it; a site with its own standing columns (409) is asked first.
		var gapRow = document.querySelector( '.sl-dash-gap' );
		var gapAsk = document.getElementById( 'sl-dash-gap-ask' );

		if ( gapRow && gapAsk && gapAsk.showModal ) {
			var gapBtn = gapRow.querySelector( '.sl-dash-gap-btn' );
			var gapError = gapRow.querySelector( '.sl-dash-gap__error' );

			var loadGap = function( replace ) {
				gapBtn.disabled = true;
				gapError.hidden = true;

				fetch( gapRow.dataset.url, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': gapRow.dataset.nonce },
					body: JSON.stringify( { replace: replace } )
				} ).then( function( response ) {
					if ( 409 === response.status && ! replace ) {
						gapBtn.disabled = false;
						gapAsk.showModal();

						return;
					}

					if ( ! response.ok ) {
						throw new Error( response.status );
					}

					gapBtn.remove();
					gapRow.classList.add( 'is-done' );
					gapRow.querySelectorAll( '.sl-dash-gap__desc' ).forEach( function( el ) { el.hidden = true; } );
					gapRow.querySelectorAll( '.sl-dash-gap__done' ).forEach( function( el ) { el.hidden = false; } );
				} ).catch( function() {
					gapBtn.disabled = false;
					gapError.hidden = false;
				} );
			};

			gapBtn.addEventListener( 'click', function() {
				loadGap( false );
			} );

			gapAsk.querySelector( '.sl-dash-gap-yes' ).addEventListener( 'click', function() {
				gapAsk.close();
				loadGap( true );
			} );
		}

		// Add New ▾: the popover sits under its button, right edges aligned, and follows it on scroll.
		var addMenu = document.getElementById( 'sl-dash-add' );
		var addBtn = document.querySelector( '.sl-dash-add-btn' );

		if ( addMenu && addBtn && addMenu.showPopover ) {
			var placeMenu = function() {
				var rect = addBtn.getBoundingClientRect();
				var width = 260;

				addMenu.style.top = ( rect.bottom + 4 ) + 'px';
				addMenu.style.left = Math.max( 8, Math.min( rect.right - width, window.innerWidth - width - 8 ) ) + 'px';
			};

			var placeIfOpen = function() {
				if ( addMenu.matches( ':popover-open' ) ) {
					placeMenu();
				}
			};

			addMenu.addEventListener( 'beforetoggle', function( event ) {
				if ( 'open' === event.newState ) {
					placeMenu();
				}
			} );

			window.addEventListener( 'scroll', placeIfOpen, { passive: true } );
			window.addEventListener( 'resize', placeIfOpen );
		}
	} );
</script>
