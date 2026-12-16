<?php
/**
 * The Template for displaying Game >> Latest Section.
 *
 * Layout Builder 2's look ( board 20 ): each team's last 5 finished games before kickoff, any tournament
 * or season, the two teams side by side - date, H / A, opponent, score from the team's side, result.
 * Data from Sports_Leagues_Game_Sections::get_latest_games().
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-latest.php.
 *
 * @var object $data - Object with args.
 *
 * @author          Andrei Strekozov <anwp.pro>
 * @package         Sports-Leagues/Templates
 *
 * @version         0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'game_id'   => '',
		'home_team' => '',
		'away_team' => '',
		'season_id' => '',
		'kickoff'   => '',
		'header'    => true,
	]
);

$sl_teams = Sports_Leagues_Game_Sections::get_latest_games(
	absint( $data->game_id ),
	[
		'home_team' => absint( $data->home_team ),
		'away_team' => absint( $data->away_team ),
		'season_id' => absint( $data->season_id ),
		'kickoff'   => (string) $data->kickoff,
	]
);

if ( empty( $sl_teams ) ) {
	return;
}
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--game_latest game__latest">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'game__latest__latest_games', __( 'Latest Games', 'sports-leagues' ) ) ); ?></span>
			<span class="anwp-sl-lb__header-meta"><?php echo esc_html__( 'before this game', 'sports-leagues' ); ?></span>
		</div>
	<?php endif; ?>

	<div class="anwp-sl-lb__recent anwp-sl-lb__recent--columns">
		<?php foreach ( $sl_teams as $sl_team ) : ?>
			<div class="anwp-sl-lb__recent-team">
				<div class="anwp-sl-lb__team">
					<?php if ( ! empty( $sl_team['logo'] ) ) : ?>
						<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_team['logo'] ); ?>" alt="" width="24" height="24" loading="lazy">
					<?php endif; ?>
					<span><?php echo esc_html( $sl_team['title'] ); ?></span>
				</div>
				<?php foreach ( $sl_team['rows'] as $sl_row ) : ?>
					<?php if ( '' !== $sl_row['divider'] ) : ?>
						<div class="anwp-sl-lb__lg-season"><?php echo esc_html( $sl_row['divider'] ); ?></div>
					<?php endif; ?>
					<a href="<?php echo esc_url( $sl_row['link'] ); ?>" class="anwp-sl-lb__lg">
						<span class="anwp-sl-lb__lg-date"><?php echo esc_html( $sl_row['date'] ); ?></span>
						<span class="anwp-sl-lb__lg-ha"><?php echo esc_html( $sl_row['venue'] ); ?></span>
						<?php if ( ! empty( $sl_row['logo'] ) ) : ?>
							<img class="anwp-sl-lb__lg-crest anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_row['logo'] ); ?>" alt="" width="18" height="18" loading="lazy">
						<?php else : ?>
							<span class="anwp-sl-lb__lg-crest"></span>
						<?php endif; ?>
						<span class="anwp-sl-lb__lg-opp"><?php echo esc_html( $sl_row['opp'] ); ?></span>
						<span class="anwp-sl-lb__lg-sc"><?php echo esc_html( $sl_row['score'] ); ?></span>
						<?php if ( '' !== $sl_row['result'] ) : ?>
							<span class="anwp-sl-lb__res anwp-sl-lb__res--<?php echo esc_attr( $sl_row['result'] ); ?>"><?php echo esc_html( $sl_row['letter'] ); ?></span>
						<?php else : ?>
							<span></span>
						<?php endif; ?>
					</a>
				<?php endforeach; ?>
			</div>
		<?php endforeach; ?>
	</div>
</div>
