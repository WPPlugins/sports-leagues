<?php
/**
 * The Template for displaying Team >> Finished Section.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-finished.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.5.5
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Parse template data
$data = (object) wp_parse_args(
	$data,
	[
		'team_id'   => '',
		'season_id' => '',
		'header'    => true,
	]
);

$team_post = get_post( $data->team_id );

/**
 * Hook: sports-leagues/tmpl-team/before_finished
 *
 * @since 0.5.5
 *
 * @param WP_Post $team_post
 * @param integer $season_id
 */
do_action( 'sports-leagues/tmpl-team/before_finished', $team_post, $data->season_id );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--team_finished team__finished">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'team__finished__finished_games', __( 'Finished Games', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<?php
	/*
	|--------------------------------------------------------------------
	| Finished Matches
	|--------------------------------------------------------------------
	*/
	$shortcode_loader = [
		'filter_by_team' => sports_leagues()->team->get_subteam_ids( $data->team_id ),
		'season_id'      => $data->season_id,
		'finished'       => 1,
		'limit'          => 10,
		'sort_by_date'   => 'desc',
		'show_load_more' => true,
		'outcome_id'     => $data->team_id, // The page team: bold, its own score box in its result colour ( board 20c Q2 ).
	];

	$games_output = sports_leagues()->template->shortcode_loader( 'games', $shortcode_loader );

	if ( $games_output ) {
		// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		echo $games_output;
	} else {
		echo '<div class="anwp-sl-lb__empty">' . esc_html( Sports_Leagues_Text::get_value( 'team__finished__no_games', __( 'No games', 'sports-leagues' ) ) ) . '</div>';
	}
	?>
</div>
