<?php
/**
 * The Template for displaying Player >> Missed Games Section.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/player/player-missed.php.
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
		'player_id' => '',
		'season_id' => '',
		'header'    => true,
	]
);

// The page season only ( board 22 ): the season pills under the header pick it.
$sl_rows = Sports_Leagues_Player_Data::get_missed_rows( absint( $data->player_id ), absint( $data->season_id ) );

if ( empty( $sl_rows ) ) {
	return;
}
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--player_missed player__missed player-section">

	<?php if ( sports_leagues()->string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'player__missed__missed_games', __( 'Missed Games', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<?php sports_leagues()->load_partial( [ 'rows' => $sl_rows ], 'player/player-missed-rows' ); ?>
</div>
