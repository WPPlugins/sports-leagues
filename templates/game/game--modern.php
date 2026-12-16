<?php
/**
 * The Template for displaying Game (modern version) - the two-row list card.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game--modern.php.
 *
 * One item for free and Premium ( 0.15.0 step 7.13b, Q1: Premium's v2 folded in, v1 retired ): a date line,
 * then one row per team - crest, full name, score box. Made for narrow places ( a sidebar, the Games widget ):
 * the full name gets the row, wraps to 2 lines at most. Tones as the list card ( game--slim.php ): with
 * `outcome_id` that team is bold and its box takes its result colour; without it the winner is bold, its
 * score on the tint. A fixture prints its time on the date line and its score boxes hidden ( live.js fills
 * them ); a game live now prints its running score and the status chip.
 *
 * @var object $data - Object with shortcode args.
 *
 * @author         Andrei Strekozov <anwp.pro>
 * @package        Sports-Leagues/Templates
 * @since          0.5.9
 *
 * @version        0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'aggtext'            => '',
		'away_logo'          => '',
		'away_outcome'       => '',
		'away_scores'        => '',
		'away_team'          => '',
		'away_title'         => '',
		'finished'           => '',
		'game_date'          => '',
		'game_id'            => '',
		'game_time'          => '',
		'home_logo'          => '',
		'home_outcome'       => '',
		'home_scores'        => '',
		'home_team'          => '',
		'home_title'         => '',
		'kickoff'            => '',
		'kickoff_c'          => '',
		'permalink'          => '',
		'show_game_datetime' => true,
		'show_team_name'     => true,
		'stage_id'           => '',
		'tournament_id'      => '',
		'tournament_logo'    => true,
		'venue_id'           => '',
		'special_status'     => '',
		'outcome_id'         => '',
		'datetime_tz'        => true,
	]
);

$sl_finished = Sports_Leagues::string_to_bool( $data->finished );
$sl_special  = sports_leagues()->game->get_special_status_label( (string) $data->special_status );
$sl_venue    = absint( $data->venue_id ) ? sports_leagues()->venue->get_venue_title_by_id( $data->venue_id ) : '';
$sl_ts       = $data->kickoff && '0000-00-00 00:00:00' !== $data->kickoff ? strtotime( $data->kickoff ) : 0;
$sl_has_time = 'TBD' !== $data->special_status && '00:00' !== $data->game_time && $data->game_time;
$sl_names    = Sports_Leagues::string_to_bool( $data->show_team_name );
$sl_live     = $sl_finished ? [] : Sports_Leagues_Game_Header::get_live( absint( $data->game_id ) );
$sl_poll     = $sl_live ? 0 : Sports_Leagues_Game_Header::get_poll_kickoff( $sl_finished, (string) $data->kickoff, (string) $data->special_status );

/*
|--------------------------------------------------------------------
| Tones ( as the list card )
|--------------------------------------------------------------------
*/
$sl_page_team = absint( $data->outcome_id );
$sl_tones     = [];

foreach ( [ 'home', 'away' ] as $sl_side ) {
	$sl_outcome = (string) $data->{$sl_side . '_outcome'};
	$sl_loss    = $sl_finished && str_contains( $sl_outcome, 'loss' );
	$sl_win     = $sl_finished && '' !== $sl_outcome && 'draw' !== $sl_outcome && ! $sl_loss;

	if ( $sl_page_team ) {
		$sl_us   = absint( $data->{$sl_side . '_team'} ) === $sl_page_team;
		$sl_tone = $sl_us ? ( $sl_win ? 'is-w' : ( $sl_loss ? 'is-l' : '' ) ) : '';
	} else {
		$sl_us   = $sl_win;
		$sl_tone = $sl_win ? 'is-top' : '';
	}

	$sl_tones[ $sl_side ] = [ $sl_us, $sl_tone ];
}

$sl_classes = [ 'anwp-sl-lb__mcard', 'game-list', 'game-list--modern', 'game-list--status-' . absint( $data->finished ) ];

if ( ! $sl_finished ) {
	$sl_classes[] = 'is-fixture';
}

if ( $sl_live ) {
	$sl_classes[] = 'game-list__live-init';
	$sl_classes[] = 'game-list__is-live';
}

if ( ! $sl_page_team ) {
	$sl_classes[] = 'is-neutral';
}

/*
|--------------------------------------------------------------------
| Tournament crest ( off on the tournament's own lists )
|--------------------------------------------------------------------
*/
$sl_tour_logo  = Sports_Leagues::string_to_bool( $data->tournament_logo ) ? get_the_post_thumbnail_url( $data->tournament_id ) : '';
$sl_tour_title = $sl_tour_logo ? trim( sports_leagues()->tournament->get_title( $data->tournament_id ) . ' · ' . sports_leagues()->tournament->get_title( $data->stage_id ), ' ·' ) : '';

/*
|--------------------------------------------------------------------
| Screen reader label for the cover link
|--------------------------------------------------------------------
*/
if ( $sl_special && ! $sl_finished ) {
	$sl_aria_label = sprintf(
		/* translators: 1: Home team, 2: Away team, 3: Game status (Postponed, Cancelled...) */
		__( 'View game: %1$s vs %2$s - %3$s', 'sports-leagues' ),
		$data->home_title,
		$data->away_title,
		$sl_special
	);
} elseif ( $sl_finished || $sl_live ) {
	$sl_aria_label = sprintf(
		/* translators: 1: Home team, 2: Away team, 3: Home score, 4: Away score */
		__( 'View game: %1$s vs %2$s - %3$s-%4$s', 'sports-leagues' ),
		$data->home_title,
		$data->away_title,
		$sl_live ? $sl_live['home'] : $data->home_scores,
		$sl_live ? $sl_live['away'] : $data->away_scores
	);
} else {
	$sl_aria_label = sprintf(
		/* translators: 1: Home team, 2: Away team, 3: Game date and time */
		__( 'View game: %1$s vs %2$s - %3$s', 'sports-leagues' ),
		$data->home_title,
		$data->away_title,
		trim( $data->game_date . ' ' . ( $sl_has_time ? $data->game_time : '' ) )
	);
}
?>
<div class="<?php echo esc_attr( implode( ' ', $sl_classes ) ); ?>" data-sl-game="<?php echo absint( $data->game_id ); ?>" data-sl-live-game="<?php echo absint( $data->game_id ); ?>"
	<?php if ( $sl_live ) : ?>
		data-sl-live-state="<?php echo esc_attr( $sl_live['state'] ); ?>"
	<?php endif; ?>
	<?php if ( $sl_poll ) : ?>
		data-sl-live-kickoff="<?php echo absint( $sl_poll ); ?>"
	<?php endif; ?>
	<?php if ( Sports_Leagues::string_to_bool( $data->datetime_tz ) ) : ?>
		data-sl-game-datetime="<?php echo esc_attr( $data->kickoff_c ); ?>"
	<?php endif; ?>
>
	<div class="anwp-sl-lb__mcard-top">
		<span class="anwp-sl-lb__mcard-when">
			<?php if ( $sl_ts && $data->show_game_datetime ) : ?>
				<b class="game__date-formatted"><?php echo esc_html( $data->game_date ); ?></b>
				<span><?php echo esc_html( date_i18n( 'D', $sl_ts ) ); ?><?php if ( $sl_has_time ) : ?> · <span class="game__time-formatted"><?php echo esc_html( $data->game_time ); ?></span><?php endif; ?></span>
			<?php endif; ?>
			<?php if ( $sl_special && ! $sl_finished ) : ?>
				<span class="anwp-sl-lb__mcard-special"><?php echo esc_html( $sl_special ); ?></span>
			<?php endif; ?>
			<?php if ( $sl_live ) : ?>
				<span class="anwp-sl-lb__sched-live game-list--kickoff<?php echo 'break' === $sl_live['status']['chip'] ? ' is-break' : ''; ?>" data-sl-live="status"><?php echo Sports_Leagues_Game_Header::get_live_status_html( $sl_live ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in get_live_status_html(). ?></span>
			<?php elseif ( ! $sl_finished ) : ?>
				<span class="anwp-sl-lb__sched-live game-list--kickoff" data-sl-live="status"></span>
			<?php endif; ?>
		</span>
		<?php if ( $sl_tour_logo ) : ?>
			<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_tour_logo ); ?>" alt="<?php echo esc_attr( $sl_tour_title ); ?>" title="<?php echo esc_attr( $sl_tour_title ); ?>" width="20" height="20">
		<?php endif; ?>
	</div>
	<?php foreach ( [ 'home', 'away' ] as $sl_side ) : ?>
		<div class="anwp-sl-lb__mcard-team<?php echo $sl_tones[ $sl_side ][0] ? ' is-us' : ''; ?>">
			<?php if ( $data->{$sl_side . '_logo'} ) : ?>
				<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $data->{$sl_side . '_logo'} ); ?>" alt="" width="24" height="24">
			<?php endif; ?>
			<span class="anwp-sl-lb__mcard-name<?php echo $sl_names ? '' : ' anwp-sr-only'; ?>"><?php echo esc_html( $data->{$sl_side . '_title'} ); ?></span>
			<?php if ( $sl_finished ) : ?>
				<span class="anwp-sl-lb__mcard-score game-list--<?php echo esc_attr( $sl_side ); ?>-score <?php echo esc_attr( $sl_tones[ $sl_side ][1] ); ?>" data-sl-live="<?php echo esc_attr( $sl_side ); ?>"><?php echo esc_html( '' !== (string) $data->{$sl_side . '_scores'} ? $data->{$sl_side . '_scores'} : '-' ); ?></span>
			<?php else : ?>
				<span class="anwp-sl-lb__mcard-score game-list--<?php echo esc_attr( $sl_side ); ?>-score" data-sl-live="<?php echo esc_attr( $sl_side ); ?>"><?php echo esc_html( $sl_live ? (string) $sl_live[ $sl_side ] : '-' ); ?></span>
			<?php endif; ?>
		</div>
	<?php endforeach; ?>
	<?php if ( $data->aggtext ) : ?>
		<div class="anwp-sl-lb__mcard-note"><?php echo esc_html( $data->aggtext ); ?></div>
	<?php endif; ?>
	<?php if ( $sl_venue ) : ?>
		<div class="anwp-sl-lb__mcard-venue"><?php echo esc_html( $sl_venue ); ?></div>
	<?php endif; ?>
	<?php do_action( 'sports-leagues/game-actions', (array) $data, 'game-modern' ); ?>
	<a class="anwp-link-cover anwp-link-without-effects" href="<?php echo esc_url( $data->permalink ); ?>" aria-label="<?php echo esc_attr( $sl_aria_label ); ?>"></a>
</div>
