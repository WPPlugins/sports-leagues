<?php
/**
 * The Template for displaying Next Game Widget.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/widget-next-game.php.
 *
 * @var object $data - Object with widget data.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.5.6
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

// Prevent errors with new params
$args = (object) wp_parse_args(
	$data,
	[
		'team_a'         => '',
		'team_b'         => '',
		'team_id'        => '',
		'tournament_id'  => '',
		'stage_id'       => '',
		'season_id'      => '',
		'show_team_name' => '',
		'game_link_text' => '',
		'exclude_ids'    => '',
		'include_ids'    => '',
		'limit'          => 1,
		'offset'         => '',
		'max_size'       => '',
		'transparent_bg' => '',
	]
);

$date_from = '';

if ( function_exists( 'current_datetime' ) && empty( $args->include_ids ) ) {
	$date_from = current_datetime()->format( 'Y-m-d' );
}

// Get tournament games
$games = sports_leagues()->game->get_games_extended(
	[
		'tournament_id'  => $args->tournament_id,
		'stage_id'       => $args->stage_id,
		'season_id'      => $args->season_id,
		'finished'       => 0,
		'filter_by_team' => $args->team_id,
		'limit'          => $args->limit,
		'sort_by_date'   => 'asc',
		'exclude_ids'    => $args->exclude_ids,
		'include_ids'    => $args->include_ids,
		'offset'         => $args->offset,
		'date_from'      => $date_from,
		'team_a'         => $args->team_a,
		'team_b'         => $args->team_b,
	]
);

if ( empty( $games ) || empty( $games[0]->game_id ) ) {
	return;
}

?>
<div class="anwp-sl-lb__wgames">
	<?php
	foreach ( $games as $widget_game ) {
		$card_data = sports_leagues()->game->prepare_tmpl_game_data( $widget_game );

		$card_data->action_context = 'widget-next';
		$card_data->show_team_name = $args->show_team_name;
		$card_data->max_size       = $args->max_size;
		$card_data->transparent_bg = $args->transparent_bg;
		$card_data->link_text      = $args->game_link_text;

		sports_leagues()->load_partial( $card_data, 'game/game-widget-card' );
	}
	?>
</div>
