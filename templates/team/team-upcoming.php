<?php
/**
 * The Template for displaying Team >> Upcoming Section.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-upcoming.php.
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
 * Hook: sports-leagues/tmpl-team/before_upcoming
 *
 * @since 0.5.5
 *
 * @param WP_Post $team_post
 * @param integer $data->season_id
 */
do_action( 'sports-leagues/tmpl-team/before_upcoming', $team_post, $data->season_id );

/**
 * Filter: sports-leagues/tmpl-team/upcoming_limit
 *
 * @param int     $limit
 * @param WP_Post $team_post
 * @param integer $season_id
 *
 * @since 0.5.5
 */
$games_limit = apply_filters( 'sports-leagues/tmpl-team/upcoming_limit', 10, $team_post, $data->season_id );
$team_ids    = sports_leagues()->team->get_subteam_ids( $data->team_id );

$loader_params = [
	'filter_by_team' => $team_ids,
	'finished'       => 0,
	'date_from'      => current_time( 'Y-m-d' ), // Upcoming = from today on ( board 23 Q4 ): a past-dated game without a result isn't upcoming.
	'season_id'      => $data->season_id,
	'limit'          => $games_limit,
	'sort_by_date'   => 'asc',
	'show_load_more' => true,
	'outcome_id'     => $data->team_id, // The page team: bold ( board 20c Q2 ).
];

$games_output = sports_leagues()->template->shortcode_loader( 'games', $loader_params );

if ( ! $games_output ) {
	// Nothing from today on, but the team has played in the season: the season is over for it ( a past season
	// never gets fixtures ), so the section goes and Finished Games moves up ( 0.15.0 step 7.7b ). A season
	// without any game keeps the "No games" note.
	$has_finished = ! empty(
		sports_leagues()->game->get_games_extended(
			[
				'filter_by_team' => $team_ids,
				'finished'       => 1,
				'season_id'      => $data->season_id,
				'limit'          => 1,
			]
		)
	);

	/**
	 * Filters whether the team page leaves out an empty Upcoming section ( default: when the team has a finished
	 * game in the season ).
	 *
	 * @since 0.15.0
	 *
	 * @param bool    $hide      Leave the section out.
	 * @param WP_Post $team_post Team post.
	 * @param int     $season_id Season term ID.
	 */
	if ( apply_filters( 'sports-leagues/tmpl-team/hide_empty_upcoming', $has_finished, $team_post, $data->season_id ) ) {
		return;
	}
}
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--team_upcoming team__upcoming">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'team__upcoming__upcoming', __( 'Upcoming', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<?php
	if ( $games_output ) {
		// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		echo $games_output;
	} else {
		echo '<div class="anwp-sl-lb__empty">' . esc_html( Sports_Leagues_Text::get_value( 'team__upcoming__no_games', __( 'No games', 'sports-leagues' ) ) ) . '</div>';
	}
	?>
</div>
