<?php
/**
 * The Template for displaying Team >> Player Stats Section.
 *
 * Layout Builder 2's Player Stats look ( board 21 / 21c, 0.15.0 step 7.7b2 ): the page season's players over every
 * stage, Per game and Totals panes ( the sport's mode open ), one table per stat group with values or the
 * basketball preset table, sortable headers, "Show all" past 15 rows ( 10 on phones ). Data from
 * Sports_Leagues_Team_Player_Stats::get_output(), tables from team/team-players-stats-table.php.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-players-stats.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.6.1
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
		'team_id'   => '',
		'header'    => true,
	]
);

/**
 * Hook: sports-leagues/tmpl-team/team_players_stats_before
 *
 * @param object $data Team data
 *
 * @since 0.6.1
 */
do_action( 'sports-leagues/tmpl-team/team_players_stats_before', $data );

$sl_output = Sports_Leagues_Team_Player_Stats::get_output( absint( $data->team_id ), absint( $data->season_id ), 0 );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--team_player_stats team__team-players-stats">
	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'team__team_players_stats__players_stats', __( 'Player Stats', 'sports-leagues' ) ) ); ?></span>
			<?php if ( ! empty( $sl_output['meta'] ) ) : ?>
				<span class="anwp-sl-lb__header-meta"><?php echo esc_html( $sl_output['meta'] ); ?></span>
			<?php endif; ?>
		</div>
	<?php endif; ?>

	<?php
	if ( empty( $sl_output ) ) {
		echo '<div class="anwp-sl-lb__empty">' . esc_html( Sports_Leagues_Text::get_value( 'team__team_players_stats__no_data', __( 'No data', 'sports-leagues' ) ) ) . '</div>';
	} else {
		sports_leagues()->load_partial( $sl_output, 'team/team-players-stats-table' );
	}
	?>
</div>
