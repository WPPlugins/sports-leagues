<?php
/**
 * The Template for displaying Game (Card A) - LB2's game card ( board 20c ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game--card-a.php.
 *
 * Tournament · stage on top, crests, short names, the winner's score bold, date · time ( or the special
 * status ) under it. Kept for the live list script until Phase 6b L4: `data-sl-game`, `game-list`,
 * `game-list--status-*`, `game-list--kickoff`, `game-list--home-score` / `--away-score`. A game live now
 * ( Premium live scoring, Sports_Leagues_Game_Header::get_live() ) prints its running score, the status chip in
 * place of the date ( board 20cs ), `game-list__live-init` + `game-list__is-live` and `data-sl-live-state`; an
 * unfinished one `data-sl-live-kickoff` ( unix: the live script polls from 15 min before to 400 min after ).
 *
 * @var object $data - Object with shortcode args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.5.13
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'away_abbr'          => '',
		'away_logo'          => '',
		'away_outcome'       => '',
		'away_scores'        => '',
		'away_title'         => '',
		'game_id'            => '',
		'finished'           => '',
		'home_abbr'          => '',
		'home_logo'          => '',
		'home_outcome'       => '',
		'home_scores'        => '',
		'home_title'         => '',
		'permalink'          => '',
		'show_team_name'     => true,
		'show_game_datetime' => true,
		'stage_id'           => '',
		'tournament_id'      => '',
		'kickoff'            => '',
		'kickoff_c'          => '',
		'game_date'          => '',
		'game_time'          => '',
		'special_status'     => '',
		'datetime_tz'        => true,
	]
);

$sl_finished = Sports_Leagues::string_to_bool( $data->finished );
$sl_special  = sports_leagues()->game->get_special_status_label( (string) $data->special_status );
$sl_has_time = 'TBD' !== $data->special_status && $data->game_time;
$sl_top      = trim( sports_leagues()->tournament->get_title( $data->tournament_id ) . ' · ' . sports_leagues()->tournament->get_title( $data->stage_id ), ' ·' );
$sl_win      = [];
$sl_live     = $sl_finished ? [] : Sports_Leagues_Game_Header::get_live( absint( $data->game_id ) );
$sl_poll     = $sl_live ? 0 : Sports_Leagues_Game_Header::get_poll_kickoff( $sl_finished, (string) $data->kickoff, (string) $data->special_status );

foreach ( [ 'home', 'away' ] as $sl_side ) {
	$sl_outcome         = (string) $data->{$sl_side . '_outcome'};
	$sl_win[ $sl_side ] = $sl_finished && '' !== $sl_outcome && 'draw' !== $sl_outcome && ! str_contains( $sl_outcome, 'loss' );
}

/*
|--------------------------------------------------------------------
| Screen reader label for the cover link
|--------------------------------------------------------------------
*/
$sl_home_name = $data->home_title ?: $data->home_abbr;
$sl_away_name = $data->away_title ?: $data->away_abbr;

if ( $sl_special && ! $sl_finished ) {
	$sl_aria_label = sprintf(
		/* translators: 1: Home team, 2: Away team, 3: Game status (Postponed, Cancelled...) */
		__( 'View game: %1$s vs %2$s - %3$s', 'sports-leagues' ),
		$sl_home_name,
		$sl_away_name,
		$sl_special
	);
} elseif ( $sl_finished || $sl_live ) {
	$sl_aria_label = sprintf(
		/* translators: 1: Home team, 2: Away team, 3: Home score, 4: Away score */
		__( 'View game: %1$s vs %2$s - %3$s-%4$s', 'sports-leagues' ),
		$sl_home_name,
		$sl_away_name,
		$sl_live ? $sl_live['home'] : $data->home_scores,
		$sl_live ? $sl_live['away'] : $data->away_scores
	);
} else {
	$sl_aria_label = sprintf(
		/* translators: 1: Home team, 2: Away team, 3: Game date and time */
		__( 'View game: %1$s vs %2$s - %3$s', 'sports-leagues' ),
		$sl_home_name,
		$sl_away_name,
		trim( $data->game_date . ' ' . ( $sl_has_time ? $data->game_time : '' ) )
	);
}
?>
<div class="anwp-sl-lb__gcard game-card game-card--a game-list game-list--status-<?php echo absint( $data->finished ); ?><?php echo $sl_finished ? '' : ' is-fixture'; ?><?php echo $sl_live ? ' game-list__live-init game-list__is-live' : ''; ?>"
	data-sl-game="<?php echo absint( $data->game_id ); ?>" data-sl-live-game="<?php echo absint( $data->game_id ); ?>"
	<?php if ( $sl_live ) : ?>
		data-sl-live-state="<?php echo esc_attr( $sl_live['state'] ); ?>"
	<?php endif; ?>
	<?php if ( $sl_poll ) : ?>
		data-sl-live-kickoff="<?php echo absint( $sl_poll ); ?>"
	<?php endif; ?>
	<?php if ( Sports_Leagues::string_to_bool( $data->datetime_tz ) ) : ?>
		data-sl-game-datetime="<?php echo esc_attr( $data->kickoff_c ); ?>" data-sl-date-format="v2"
	<?php endif; ?>
>
	<div class="anwp-sl-lb__gcard-top"><?php echo esc_html( $sl_top ); ?></div>
	<div class="anwp-sl-lb__gcard-main">
		<div class="anwp-sl-lb__gcard-team<?php echo $sl_win['home'] ? ' is-win' : ''; ?>">
			<?php if ( $data->home_logo ) : ?>
				<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $data->home_logo ); ?>" alt="" width="40" height="40">
			<?php endif; ?>
			<?php if ( $data->show_team_name ) : ?>
				<span><?php echo esc_html( $data->home_abbr ); ?></span>
			<?php endif; ?>
		</div>
		<div class="anwp-sl-lb__gcard-score">
			<?php if ( ! $sl_finished ) : ?>
				<span class="anwp-sl-lb__gcard-time"><?php echo esc_html( $sl_special ?: ( $sl_has_time ? $data->game_time : '-' ) ); ?></span>
			<?php endif; ?>
			<b class="game-list--home-score<?php echo $sl_win['home'] ? ' is-win' : ''; ?>" data-sl-live="home"><?php echo esc_html( $sl_finished ? $data->home_scores : ( $sl_live ? (string) $sl_live['home'] : '-' ) ); ?></b>
			<span class="anwp-sl-lb__gcard-sep">:</span>
			<b class="game-list--away-score<?php echo $sl_win['away'] ? ' is-win' : ''; ?>" data-sl-live="away"><?php echo esc_html( $sl_finished ? $data->away_scores : ( $sl_live ? (string) $sl_live['away'] : '-' ) ); ?></b>
		</div>
		<div class="anwp-sl-lb__gcard-team<?php echo $sl_win['away'] ? ' is-win' : ''; ?>">
			<?php if ( $data->away_logo ) : ?>
				<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $data->away_logo ); ?>" alt="" width="40" height="40">
			<?php endif; ?>
			<?php if ( $data->show_team_name ) : ?>
				<span><?php echo esc_html( $data->away_abbr ); ?></span>
			<?php endif; ?>
		</div>
	</div>
	<?php do_action( 'sports-leagues/game-actions', (array) $data, 'game-card-a', 'mb-2' ); ?>
	<?php if ( $sl_live ) : ?>
		<div class="anwp-sl-lb__gcard-when game-list--kickoff<?php echo 'break' === $sl_live['status']['chip'] ? ' is-break' : ''; ?>" data-sl-live="status"><?php echo Sports_Leagues_Game_Header::get_live_status_html( $sl_live ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in get_live_status_html(). ?></div>
	<?php elseif ( $data->show_game_datetime && $data->kickoff && '0000-00-00 00:00:00' !== $data->kickoff ) : ?>
		<div class="anwp-sl-lb__gcard-when game-list--kickoff" data-sl-live="status"><span class="game__date-formatted"><?php echo esc_html( $data->game_date ); ?></span><?php if ( $sl_finished && $sl_has_time ) : ?> · <span class="game__time-formatted"><?php echo esc_html( $data->game_time ); ?></span><?php endif; ?></div>
	<?php endif; ?>
	<a class="anwp-link-cover anwp-link-without-effects" href="<?php echo esc_url( $data->permalink ); ?>" aria-label="<?php echo esc_attr( $sl_aria_label ); ?>"></a>
</div>
