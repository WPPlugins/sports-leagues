<?php
/**
 * The Template for displaying Game >> Missing Players section.
 *
 * Layout Builder 2's look ( board 20 ): each team's missing players - short name, the comment under it,
 * the reason as a tag ( Injured / Suspended ). Data from Sports_Leagues_Game_Sections::get_missing_players().
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-missing.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.9.1
 *
 * @version       0.15.0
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
		'header'    => true,
	]
);

$sl_teams = Sports_Leagues_Game_Sections::get_missing_players(
	absint( $data->game_id ),
	[
		'home_team' => absint( $data->home_team ),
		'away_team' => absint( $data->away_team ),
	]
);

if ( empty( $sl_teams ) ) {
	return;
}

$sl_show_position = 'no' !== Sports_Leagues_Customizer::get_value( 'game', 'show_player_position' );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--game_missing_players game__missing-players">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'game__missing__missing_players', __( 'Missing Players', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<div class="anwp-sl-lb__missing">
		<?php foreach ( $sl_teams as $sl_team ) : ?>
			<div>
				<div class="anwp-sl-lb__team">
					<?php if ( ! empty( $sl_team['logo'] ) ) : ?>
						<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_team['logo'] ); ?>" alt="" width="24" height="24" loading="lazy">
					<?php endif; ?>
					<span><?php echo esc_html( $sl_team['title'] ); ?></span>
				</div>
				<?php foreach ( $sl_team['players'] as $sl_player ) : ?>
					<div class="anwp-sl-lb__mp-row">
						<?php if ( ! empty( $sl_player['link'] ) ) : ?>
							<a class="anwp-sl-lb__mp-name" href="<?php echo esc_url( $sl_player['link'] ); ?>"><?php echo esc_html( $sl_player['name'] ); ?></a>
						<?php else : ?>
							<span class="anwp-sl-lb__mp-name"><?php echo esc_html( $sl_player['name'] ); ?></span>
						<?php endif; ?>
						<?php
						$sl_why = array_filter( [ $sl_show_position ? $sl_player['pos'] : '', $sl_player['why'] ], 'strlen' );
						?>
						<?php if ( $sl_why ) : ?>
							<span class="anwp-sl-lb__mp-why"><?php echo esc_html( implode( ' · ', $sl_why ) ); ?></span>
						<?php endif; ?>
						<?php if ( '' !== $sl_player['tag'] ) : ?>
							<span class="anwp-sl-lb__mp-tag"><?php echo esc_html( $sl_player['tag'] ); ?></span>
						<?php endif; ?>
					</div>
				<?php endforeach; ?>
			</div>
		<?php endforeach; ?>
	</div>
</div>
