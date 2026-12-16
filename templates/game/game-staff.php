<?php
/**
 * The Template for displaying Game >> Staff section.
 *
 * Layout Builder 2's look ( board 20 ): one card per staff member - team crest, job, name, team - in a home
 * and an away column, like the lineups ( an empty side keeps its column ).
 * Data from Sports_Leagues_Game_Sections::get_staff().
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-staff.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.5.14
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
		'season_id' => '',
		'header'    => true,
	]
);

$sl_cards = Sports_Leagues_Game_Sections::get_staff(
	absint( $data->game_id ),
	[
		'home_team' => absint( $data->home_team ),
		'away_team' => absint( $data->away_team ),
		'season_id' => absint( $data->season_id ),
	]
);

if ( empty( $sl_cards ) ) {
	return;
}

$sl_show_job = 'no' !== Sports_Leagues_Customizer::get_value( 'game', 'show_staff_job' );

/**
 * Trigger on before rendering game staff.
 *
 * @param object $data Game data
 *
 * @since 0.5.14
 */
do_action( 'sports-leagues/tmpl-game/staff_before', $data );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--game_staff game__staff-list">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'game__staff__staff', __( 'Staff', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<div class="anwp-sl-lb__staff">
		<?php foreach ( [ 'home', 'away' ] as $sl_side ) : ?>
		<?php $sl_side_cards = wp_list_filter( $sl_cards, [ 'side' => $sl_side ] ); ?>
		<div class="anwp-sl-lb__staff-team anwp-sl-lb__staff-team--<?php echo esc_attr( $sl_side ); ?><?php echo empty( $sl_side_cards ) ? ' is-empty' : ''; ?>">
		<?php foreach ( $sl_side_cards as $sl_card ) : ?>
			<div class="anwp-sl-lb__staff-card">
				<?php if ( ! empty( $sl_card['logo'] ) ) : ?>
					<img src="<?php echo esc_url( $sl_card['logo'] ); ?>" alt="" width="40" height="40" loading="lazy">
				<?php else : ?>
					<span></span>
				<?php endif; ?>
				<div>
					<?php if ( $sl_show_job && '' !== (string) $sl_card['role'] ) : ?>
						<div class="anwp-sl-lb__staff-role"><?php echo esc_html( $sl_card['role'] ); ?></div>
					<?php endif; ?>
					<?php if ( ! empty( $sl_card['link'] ) ) : ?>
						<a class="anwp-sl-lb__staff-name" href="<?php echo esc_url( $sl_card['link'] ); ?>"><?php echo esc_html( $sl_card['name'] ); ?></a>
					<?php else : ?>
						<span class="anwp-sl-lb__staff-name"><?php echo esc_html( $sl_card['name'] ); ?></span>
					<?php endif; ?>
					<?php if ( '' !== (string) $sl_card['team'] ) : ?>
						<div class="anwp-sl-lb__staff-more"><?php echo esc_html( $sl_card['team'] ); ?></div>
					<?php endif; ?>
				</div>
			</div>
		<?php endforeach; ?>
		</div>
		<?php endforeach; ?>
	</div>
</div>
