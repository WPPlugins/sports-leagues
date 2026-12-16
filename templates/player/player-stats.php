<?php
/**
 * The Template for displaying Player >> Game Log Section.
 *
 * Layout Builder 2's Game Log look ( board 22, 0.15.0 step 7.8b2 ): one list of his games in the page season,
 * newest first - Date | For ( after a trade ) | Opponent | Result + score | stats, 10 rows before "Show all"
 * ( modules-core/showAll.js ). Replaces the old Player Stats and Played Games sections, which listed the same
 * games. Data from Sports_Leagues_Player_Log::get_section_data(), table from player/player-game-log-table.php.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/player/player-stats.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.6.0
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

$sl_log = Sports_Leagues_Player_Log::get_section_data( absint( $data->player_id ), absint( $data->season_id ) );

if ( empty( $sl_log ) ) {
	return;
}
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--player_game_log player_stats player-section">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'player__player_stats__player_stats', __( 'Game Log', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<?php
	/**
	 * Hook: sports-leagues/tmpl-player/player_stats_before
	 *
	 * @param object $data Player data
	 *
	 * @since 0.6.0
	 */
	do_action( 'sports-leagues/tmpl-player/player_stats_before', $data );

	sports_leagues()->load_partial( $sl_log, 'player/player-game-log-table' );
	?>
</div>
