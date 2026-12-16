<?php
/**
 * The Template for displaying Game (slim version) - the list card ( board 20c ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game--slim.php.
 *
 * One card for free and Premium: LB2's schedule row ( `anwp-sl-lb__sched-row` ) from the classic game data.
 * Teams print in listing order ( the `home_team` slot first, see Sports_Leagues_Game::is_away_first() ).
 * With `outcome_id` ( a team page ) that team's name is bold and its own score box takes its result colour;
 * without it the winner is bold and its score sits on the tint.
 *
 * Kept for the live list script until Phase 6b L4: `data-sl-game`, `game-list`, `game-list--status-*`,
 * `game-list--kickoff` ( the status chip ), `game-list--home-score` / `--away-score` ( printed hidden on a fixture ).
 * A game live now ( Premium live scoring, Sports_Leagues_Game_Header::get_live() ) prints its running score,
 * the status chip ( board 20cs ), the `game-list__live-init` + `game-list__is-live` classes and
 * `data-sl-live-state`; an unfinished one `data-sl-live-kickoff` ( unix: the live script polls from 15 min
 * before to 400 min after ).
 *
 * @var object $data - Object with shortcode args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.1.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'aggtext'            => '',
		'away_abbr'          => '',
		'away_code'          => '',
		'away_logo'          => '',
		'away_outcome'       => '',
		'away_scores'        => '',
		'away_team'          => '',
		'away_title'         => '',
		'finished'           => '',
		'game_date'          => '',
		'game_id'            => '',
		'game_time'          => '',
		'home_abbr'          => '',
		'home_code'          => '',
		'home_logo'          => '',
		'home_outcome'       => '',
		'home_scores'        => '',
		'home_team'          => '',
		'home_title'         => '',
		'kickoff'            => '',
		'kickoff_c'          => '',
		'permalink'          => '',
		'show_game_datetime' => true,
		'stage_id'           => '',
		'tournament_id'      => '',
		'tournament_logo'    => true,
		'venue_id'           => '',
		'special_status'     => '',
		'outcome_id'         => '',
		'datetime_tz'        => true,
		'same_day'           => false,
	]
);

$sl_finished = Sports_Leagues::string_to_bool( $data->finished );
$sl_special  = sports_leagues()->game->get_special_status_label( (string) $data->special_status );
$sl_venue    = absint( $data->venue_id ) ? sports_leagues()->venue->get_venue_title_by_id( $data->venue_id ) : '';
$sl_ts       = $data->kickoff && '0000-00-00 00:00:00' !== $data->kickoff ? strtotime( $data->kickoff ) : 0;
$sl_has_time = 'TBD' !== $data->special_status && '00:00' !== $data->game_time && $data->game_time;
$sl_live     = $sl_finished ? [] : Sports_Leagues_Game_Header::get_live( absint( $data->game_id ) );
$sl_poll     = $sl_live ? 0 : Sports_Leagues_Game_Header::get_poll_kickoff( $sl_finished, (string) $data->kickoff, (string) $data->special_status );

/*
|--------------------------------------------------------------------
| Phone label: the abbreviation; one over 14 characters ( a site that saved
| the full name there ) gives way to the team code when one is saved ( board 25 Q1 ).
|--------------------------------------------------------------------
*/
foreach ( [ 'home', 'away' ] as $sl_side ) {
	$sl_abbr = (string) $data->{$sl_side . '_abbr'};
	$sl_code = (string) $data->{$sl_side . '_code'};

	if ( mb_strlen( $sl_abbr ) > 14 && '' !== $sl_code && mb_strlen( $sl_code ) < mb_strlen( $sl_abbr ) ) {
		$data->{$sl_side . '_abbr'} = $sl_code;
	}
}

/*
|--------------------------------------------------------------------
| Tones: the page team ( outcome_id ) - bold name, its own box in its result colour.
| No page team: the winner bold, its score on the tint.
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

$sl_classes = [ 'anwp-sl-lb__sched-row', 'game-list', 'game-list--slim', 'game-list--status-' . absint( $data->finished ) ];

if ( ! $sl_finished ) {
	$sl_classes[] = 'is-fixture';
}

if ( $sl_live ) {
	$sl_classes[] = 'game-list__live-init';
	$sl_classes[] = 'game-list__is-live';
}

if ( ! $sl_page_team ) {
	$sl_classes[] = 'is-neutral';

	if ( $sl_finished && ! $sl_tones['home'][0] && ! $sl_tones['away'][0] ) {
		$sl_classes[] = 'is-draw';
	}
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
	<span class="anwp-sl-lb__sched-date">
		<?php if ( $sl_ts && $data->show_game_datetime && $data->same_day ) : ?>
			<span class="anwp-sr-only"><span class="game__date-formatted"><?php echo esc_html( $data->game_date ); ?></span> <?php echo esc_html( date_i18n( 'D', $sl_ts ) ); ?></span>
			<?php if ( $sl_finished && $sl_has_time ) : ?>
				<span class="game__time-formatted"><?php echo esc_html( $data->game_time ); ?></span>
			<?php endif; ?>
		<?php elseif ( $sl_ts && $data->show_game_datetime ) : ?>
			<b class="game__date-formatted"><?php echo esc_html( $data->game_date ); ?></b>
			<span><?php echo esc_html( date_i18n( 'D', $sl_ts ) ); ?><?php if ( $sl_finished && $sl_has_time ) : ?> · <span class="game__time-formatted"><?php echo esc_html( $data->game_time ); ?></span><?php endif; ?></span>
		<?php endif; ?>
		<?php if ( $sl_venue ) : ?>
			<span class="anwp-sl-lb__sched-venue"><?php echo esc_html( $sl_venue ); ?></span>
		<?php endif; ?>
		<?php if ( $sl_live ) : ?>
			<span class="anwp-sl-lb__sched-live game-list--kickoff<?php echo 'break' === $sl_live['status']['chip'] ? ' is-break' : ''; ?>" data-sl-live="status"><?php echo Sports_Leagues_Game_Header::get_live_status_html( $sl_live ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in get_live_status_html(). ?></span>
		<?php elseif ( ! $sl_finished ) : ?>
			<span class="anwp-sl-lb__sched-live game-list--kickoff" data-sl-live="status"></span>
		<?php endif; ?>
	</span>
	<span class="anwp-sl-lb__sched-team is-home<?php echo $sl_tones['home'][0] ? ' is-us' : ''; ?>">
		<span class="anwp-sl-lb__sched-full"><?php echo esc_html( $data->home_title ); ?></span>
		<span class="anwp-sl-lb__sched-short"><?php echo esc_html( $data->home_abbr ); ?></span>
		<?php if ( $data->home_logo ) : ?>
			<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $data->home_logo ); ?>" alt="" width="24" height="24">
		<?php endif; ?>
	</span>
	<span class="anwp-sl-lb__sched-score">
		<?php if ( $sl_finished ) : ?>
			<span class="game-list--home-score <?php echo esc_attr( $sl_tones['home'][1] ); ?>" data-sl-live="home"><?php echo esc_html( '' !== (string) $data->home_scores ? $data->home_scores : '-' ); ?></span>
			<span class="game-list--away-score <?php echo esc_attr( $sl_tones['away'][1] ); ?>" data-sl-live="away"><?php echo esc_html( '' !== (string) $data->away_scores ? $data->away_scores : '-' ); ?></span>
		<?php else : ?>
			<span class="anwp-sl-lb__sched-time<?php echo $sl_special ? ' is-special' : ''; ?>"><?php echo esc_html( $sl_special ?: ( $sl_has_time ? $data->game_time : '-' ) ); ?></span>
			<span class="game-list--home-score" data-sl-live="home"><?php echo esc_html( $sl_live ? (string) $sl_live['home'] : '-' ); ?></span>
			<span class="game-list--away-score" data-sl-live="away"><?php echo esc_html( $sl_live ? (string) $sl_live['away'] : '-' ); ?></span>
		<?php endif; ?>
	</span>
	<span class="anwp-sl-lb__sched-team<?php echo $sl_tones['away'][0] ? ' is-us' : ''; ?>">
		<?php if ( $data->away_logo ) : ?>
			<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $data->away_logo ); ?>" alt="" width="24" height="24">
		<?php endif; ?>
		<span class="anwp-sl-lb__sched-full"><?php echo esc_html( $data->away_title ); ?></span>
		<span class="anwp-sl-lb__sched-short"><?php echo esc_html( $data->away_abbr ); ?></span>
	</span>
	<span class="anwp-sl-lb__sched-tour">
		<?php if ( $sl_tour_logo ) : ?>
			<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_tour_logo ); ?>" alt="<?php echo esc_attr( $sl_tour_title ); ?>" title="<?php echo esc_attr( $sl_tour_title ); ?>" width="24" height="24">
		<?php endif; ?>
	</span>
	<?php if ( $data->aggtext ) : ?>
		<span class="anwp-sl-lb__sched-note"><?php echo esc_html( $data->aggtext ); ?></span>
	<?php endif; ?>
	<?php
	/**
	 * Inject extra actions info game slim.
	 * Hook: sports-leagues/tmpl-game-slim/extra_action
	 *
	 * @since 0.1.0
	 *
	 * @param object $data
	 */
	do_action( 'sports-leagues/tmpl-game-slim/extra_action', $data );

	do_action( 'sports-leagues/game-actions', (array) $data, 'game-slim-center' );
	?>
	<a class="anwp-link-cover anwp-link-without-effects" href="<?php echo esc_url( $data->permalink ); ?>" aria-label="<?php echo esc_attr( $sl_aria_label ); ?>"></a>
</div>
