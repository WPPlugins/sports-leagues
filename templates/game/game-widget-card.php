<?php
/**
 * The Template for displaying the game card of the Last Game and Next Game widgets ( + blocks ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-widget-card.php.
 *
 * LB2's game card ( Card A, game--card-a.php ) sized for a sidebar: tournament line, crest over the full name
 * on each side with the score ( or the time ) between, the date, the venue, then the widget's link. The whole
 * card links to the game. 0.15.0 step 7.13b - one card for widget-last-game.php, widget-next-game.php and
 * Premium's widget-premium-next-game.php ( which passes its countdown in `timer` ).
 *
 * @var object $data - Game data ( Sports_Leagues_Game::prepare_tmpl_game_data() ) + the widget args below.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.15.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'aggtext'        => '',
		'away_logo'      => '',
		'away_outcome'   => '',
		'away_scores'    => '',
		'away_title'     => '',
		'finished'       => '',
		'game_date'      => '',
		'game_id'        => '',
		'game_time'      => '',
		'home_logo'      => '',
		'home_outcome'   => '',
		'home_scores'    => '',
		'home_title'     => '',
		'kickoff'        => '',
		'kickoff_c'      => '',
		'permalink'      => '',
		'special_status' => '',
		'stage_id'       => '',
		'tournament_id'  => '',
		'venue_id'       => '',
		// Widget args.
		'action_context' => 'widget-last', // `sports-leagues/game-actions` context: widget-last / widget-next.
		'show_team_name' => 1,
		'show_league'    => 1,
		'show_venue'     => 1,
		'max_size'       => '',
		'transparent_bg' => '',
		'link_text'      => '',
		'timer'          => '', // Premium: '' ( the date ), flip, simple.
	]
);

$sl_finished = Sports_Leagues::string_to_bool( $data->finished );
$sl_special  = sports_leagues()->game->get_special_status_label( (string) $data->special_status );
$sl_ts       = $data->kickoff && '0000-00-00 00:00:00' !== $data->kickoff ? strtotime( $data->kickoff ) : 0;
$sl_has_time = 'TBD' !== $data->special_status && '00:00' !== $data->game_time && $data->game_time;
$sl_names    = Sports_Leagues::string_to_bool( $data->show_team_name );
$sl_live     = $sl_finished ? [] : Sports_Leagues_Game_Header::get_live( absint( $data->game_id ) );
$sl_poll     = $sl_live ? 0 : Sports_Leagues_Game_Header::get_poll_kickoff( $sl_finished, (string) $data->kickoff, (string) $data->special_status );
$sl_top      = Sports_Leagues::string_to_bool( $data->show_league ) ? trim( sports_leagues()->tournament->get_title( $data->tournament_id ) . ' · ' . sports_leagues()->tournament->get_title( $data->stage_id ), ' ·' ) : '';
$sl_venue    = Sports_Leagues::string_to_bool( $data->show_venue ) && absint( $data->venue_id ) ? get_the_title( absint( $data->venue_id ) ) : '';
$sl_city     = $sl_venue ? get_post_meta( absint( $data->venue_id ), '_sl_city', true ) : '';
$sl_timer    = ! $sl_finished && ! $sl_live && in_array( $data->timer, [ 'flip', 'simple' ], true ); // The countdown prints nothing once kickoff has passed.
$sl_win      = [];

foreach ( [ 'home', 'away' ] as $sl_side ) {
	$sl_outcome         = (string) $data->{$sl_side . '_outcome'};
	$sl_win[ $sl_side ] = $sl_finished && '' !== $sl_outcome && 'draw' !== $sl_outcome && ! str_contains( $sl_outcome, 'loss' );
}

// Crest size: the widget's Max Size, else 56px ( CSS ).
$sl_style = absint( $data->max_size ) ? '--sl-wcard-crest: ' . absint( $data->max_size ) . 'px;' : '';

$sl_classes = [ 'anwp-sl-lb__gcard', 'game-card', 'game-card--widget', 'game-list', 'game-list--status-' . absint( $data->finished ) ];

if ( ! $sl_finished ) {
	$sl_classes[] = 'is-fixture';
}

if ( $sl_live ) {
	$sl_classes[] = 'game-list__live-init';
	$sl_classes[] = 'game-list__is-live';
}

if ( Sports_Leagues::string_to_bool( $data->transparent_bg ) ) {
	$sl_classes[] = 'is-transparent';
}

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
<div class="<?php echo esc_attr( implode( ' ', $sl_classes ) ); ?>" style="<?php echo esc_attr( $sl_style ); ?>"
	data-sl-game="<?php echo absint( $data->game_id ); ?>" data-sl-live-game="<?php echo absint( $data->game_id ); ?>"
	<?php if ( $sl_live ) : ?>
		data-sl-live-state="<?php echo esc_attr( $sl_live['state'] ); ?>"
	<?php endif; ?>
	<?php if ( $sl_poll ) : ?>
		data-sl-live-kickoff="<?php echo absint( $sl_poll ); ?>"
	<?php endif; ?>
	data-sl-game-datetime="<?php echo esc_attr( $data->kickoff_c ); ?>"
>
	<?php if ( $sl_top ) : ?>
		<div class="anwp-sl-lb__gcard-top"><?php echo esc_html( $sl_top ); ?></div>
	<?php endif; ?>
	<div class="anwp-sl-lb__gcard-main">
		<?php foreach ( [ 'home', 'away' ] as $sl_index => $sl_side ) : ?>
			<?php if ( 1 === $sl_index ) : ?>
				<div class="anwp-sl-lb__gcard-score">
					<?php if ( ! $sl_finished ) : ?>
						<span class="anwp-sl-lb__gcard-time<?php echo $sl_special ? ' is-special' : ''; ?>"><?php echo esc_html( $sl_special ?: ( $sl_has_time ? $data->game_time : '-' ) ); ?></span>
					<?php endif; ?>
					<b class="game-list--home-score<?php echo $sl_win['home'] ? ' is-win' : ''; ?>" data-sl-live="home"><?php echo esc_html( $sl_finished ? $data->home_scores : ( $sl_live ? (string) $sl_live['home'] : '-' ) ); ?></b>
					<span class="anwp-sl-lb__gcard-sep">:</span>
					<b class="game-list--away-score<?php echo $sl_win['away'] ? ' is-win' : ''; ?>" data-sl-live="away"><?php echo esc_html( $sl_finished ? $data->away_scores : ( $sl_live ? (string) $sl_live['away'] : '-' ) ); ?></b>
				</div>
			<?php endif; ?>
			<div class="anwp-sl-lb__gcard-team<?php echo $sl_win[ $sl_side ] ? ' is-win' : ''; ?>">
				<?php if ( $data->{$sl_side . '_logo'} ) : ?>
					<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $data->{$sl_side . '_logo'} ); ?>" alt="<?php echo esc_attr( $sl_names ? '' : $data->{$sl_side . '_title'} ); ?>" width="56" height="56" loading="lazy">
				<?php endif; ?>
				<span class="<?php echo $sl_names ? '' : 'anwp-sr-only'; ?>"><?php echo esc_html( $data->{$sl_side . '_title'} ); ?></span>
			</div>
		<?php endforeach; ?>
	</div>
	<?php if ( $data->aggtext ) : ?>
		<div class="anwp-sl-lb__gcard-note"><?php echo esc_html( $data->aggtext ); ?></div>
	<?php endif; ?>
	<?php if ( $sl_live ) : ?>
		<div class="anwp-sl-lb__gcard-when game-list--kickoff<?php echo 'break' === $sl_live['status']['chip'] ? ' is-break' : ''; ?>" data-sl-live="status"><?php echo Sports_Leagues_Game_Header::get_live_status_html( $sl_live ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in get_live_status_html(). ?></div>
	<?php elseif ( $sl_ts ) : ?>
		<div class="anwp-sl-lb__gcard-when game-list--kickoff" data-sl-live="status">
			<span><?php echo esc_html( date_i18n( 'D', $sl_ts ) ); ?></span> <span class="game__date-formatted"><?php echo esc_html( $data->game_date ); ?></span><?php if ( $sl_finished && $sl_has_time ) : ?> · <span class="game__time-formatted"><?php echo esc_html( $data->game_time ); ?></span><?php endif; ?>
		</div>
	<?php endif; ?>
	<?php if ( $sl_venue ) : ?>
		<div class="anwp-sl-lb__gcard-venue">
			<svg class="anwp-icon" aria-hidden="true"><use href="#icon-location"></use></svg>
			<span><?php echo esc_html( $sl_venue . ( $sl_city ? ', ' . $sl_city : '' ) ); ?></span>
		</div>
	<?php endif; ?>
	<?php
	if ( $sl_timer ) {
		$data->context = 'widget';
		sports_leagues()->load_partial( $data, 'game/game-countdown', 'flip' === $data->timer ? 'modern' : '' );
	}

	do_action( 'sports-leagues/game-actions', (array) $data, $data->action_context );
	?>
	<?php if ( $data->link_text ) : ?>
		<span class="anwp-sl-lb__gcard-link" aria-hidden="true"><?php echo esc_html( $data->link_text ); ?></span>
	<?php endif; ?>
	<a class="anwp-link-cover anwp-link-without-effects" href="<?php echo esc_url( $data->permalink ); ?>" aria-label="<?php echo esc_attr( $sl_aria_label ); ?>"></a>
</div>
