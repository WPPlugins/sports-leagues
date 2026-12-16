<?php
/**
 * The Template for displaying Tournament >> Games.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/tournament/tournament-games.php.
 *
 * @var object    $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.12.0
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
		'tournament_id' => '',
		'stage_id'      => '',
		'stage_links'   => false,
	]
);

if ( empty( $data->tournament_id ) ) {
	return;
}

$tournament_obj = sports_leagues()->tournament->get_tournament( $data->tournament_id );

if ( empty( $tournament_obj ) ) {
	return;
}

$games = sports_leagues()->tournament->get_tournament_games( $data->tournament_id );
?>
<div class="tournament__games anwp-section">

	<?php
	/*
	|--------------------------------------------------------------------
	| Stage links ( board 23: in the band; only the old Builder's Games block, which has no band, asks for them here )
	|--------------------------------------------------------------------
	*/
	$sl_stage_links = Sports_Leagues::string_to_bool( $data->stage_links ) ? Sports_Leagues_Tournament_Header::get_stage_links( absint( $data->tournament_id ), absint( $data->stage_id ) ) : [];

	if ( ! empty( $sl_stage_links ) ) :
		?>
		<div class="anwp-sl-lb__page-season">
			<nav class="anwp-sl-lb__filters" aria-label="<?php esc_attr_e( 'Stages', 'sports-leagues' ); ?>">
				<div class="anwp-sl-lb__filters-row">
					<?php foreach ( $sl_stage_links as $sl_stage_link ) : ?>
						<a class="anwp-sl-lb__pill<?php echo $sl_stage_link['current'] ? ' anwp-sl-lb__pill--active' : ''; ?>" href="<?php echo esc_url( $sl_stage_link['url'] ); ?>"<?php echo $sl_stage_link['current'] ? ' aria-current="page"' : ''; ?>><?php echo esc_html( $sl_stage_link['title'] ); ?></a>
					<?php endforeach; ?>
				</div>
			</nav>
		</div>
		<?php
	endif;

	/**
	 * Hook: sports-leagues/tmpl-tournament/games_before_latest
	 *
	 * Above Latest Scores ( Premium: the knockout brackets ).
	 *
	 * @since 0.15.0
	 *
	 * @param object $tournament_obj Tournament object ( get_tournament() )
	 * @param object $data           Template args ( tournament_id, stage_id, stage_links )
	 */
	do_action( 'sports-leagues/tmpl-tournament/games_before_latest', $tournament_obj, $data );

	/*
	| Group labels: round · stage. A list of one group stage ( a one-stage tournament or a group stage's URL ) prints
	| none - each would repeat the stage the band names, and a group stage has no round titles. A knockout stage
	| keeps them ( the round ). 0.15.0 step 7.9b.
	*/
	$sl_list_stages = $data->stage_id ? wp_list_filter( (array) ( $tournament_obj->stages ?? [] ), [ 'id' => absint( $data->stage_id ) ] ) : (array) ( $tournament_obj->stages ?? [] );
	$sl_group_by    = 1 === count( $sl_list_stages ) && 'knockout' !== ( reset( $sl_list_stages )->type ?? '' ) ? '' : 'round_stage';

	/*
	|--------------------------------------------------------------------
	| Latest Scores
	|--------------------------------------------------------------------
	*/
	$shortcode_attr = [
		'finished'        => 1,
		'limit'           => 10,
		'sort_by_date'    => 'desc',
		'group_by'        => $sl_group_by,
		'header_style'    => 'subheader',
		'show_load_more'  => true,
		'tournament_id'   => $data->tournament_id,
		'stage_id'        => $data->stage_id,
		'tournament_logo' => 0, // No crest per row on the tournament's own page ( board 20c Q3 ).
	];

	$output_latest_scores = sports_leagues()->template->shortcode_loader( 'games', $shortcode_attr );

	// Under an LB block header ( board 23, as the team page lists ), was the classic general/header bar.
	if ( ! empty( $output_latest_scores ) ) :
		?>
		<div class="anwp-sl-lb__block anwp-sl-lb__block--tournament_latest tournament__latest">
			<div class="anwp-sl-lb__header"><span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'tournament__structure__latest_scores', __( 'Latest Scores', 'sports-leagues' ) ) ); ?></span></div>
			<?php
			// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			echo $output_latest_scores;
			?>
		</div>
		<?php
	endif;

	/*
	|--------------------------------------------------------------------
	| Upcoming Games
	|--------------------------------------------------------------------
	*/
	$shortcode_attr = [
		'finished'        => 0,
		'limit'           => 10,
		'date_from'       => current_time( 'Y-m-d' ), // Upcoming = from today on ( board 23 Q4 ): a past-dated game without a result isn't upcoming.
		'group_by'        => $sl_group_by,
		'header_style'    => 'subheader',
		'sort_by_date'    => 'asc',
		'show_load_more'  => true,
		'tournament_id'   => $data->tournament_id,
		'stage_id'        => $data->stage_id,
		'tournament_logo' => 0, // No crest per row on the tournament's own page ( board 20c Q3 ).
	];

	$output_html_up = sports_leagues()->template->shortcode_loader( 'games', $shortcode_attr );

	if ( ! empty( $output_html_up ) ) :
		?>
		<div class="anwp-sl-lb__block anwp-sl-lb__block--tournament_upcoming tournament__upcoming">
			<div class="anwp-sl-lb__header"><span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'tournament__structure__upcoming_games', __( 'Upcoming Games', 'sports-leagues' ) ) ); ?></span></div>
			<?php
			// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			echo $output_html_up;
			?>
		</div>
		<?php
	endif;
	?>

</div>
