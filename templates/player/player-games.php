<?php
/**
 * The Template for displaying Player >> Played Games Section.
 *
 * Not in the default player sections since 0.15.0 ( the Game Log in player/player-stats.php lists the same games );
 * printed only when the `sports-leagues/tmpl-player/sections` filter or a theme still lists "games".
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/player/player-games.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.9.3
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'season_id' => '',
		'player_id' => '',
		'header'    => true,
	]
);

if ( empty( $data->player_id ) && empty( $data->season_id ) ) {
	return;
}

$game_ids = sports_leagues()->player->get_player_games( $data->player_id, $data->season_id );

if ( empty( $game_ids ) ) {
	return;
}

?>
<div class="player__played anwp-section">

	<?php
	if ( Sports_Leagues::string_to_bool( $data->header ) ) {
		sports_leagues()->load_partial(
			[
				'text' => __( 'Played Games', 'sports-leagues' ),
			],
			'general/header'
		);
	}

	$loader_params = [
		'include_ids'  => implode( ',', $game_ids ),
		'sort_by_date' => 'asc',
	];

	// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	echo sports_leagues()->template->shortcode_loader( 'games', $loader_params );
	?>
</div>
