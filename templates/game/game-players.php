<?php
/**
 * The Template for displaying Game >> Players List section.
 *
 * Layout Builder 2's look ( board 20 ): each team's lineup as rows - number, position badge, short name,
 * the player's game events and minutes - under the player group names ( Starters / Bench ).
 * Data from Sports_Leagues_Game_Sections::get_lineups().
 *
 * Premium prints its player photo and rating through the `lineup_show_photo` and `lineup_player_extra` filters.
 * A substitution naming both players marks each of them: arrow in / out + time ( step 7.11c-2c ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-players.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.5.3
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'game_id'   => '',
		'home_team' => '',
		'away_team' => '',
		'season_id' => '',
		'header'    => true,
	]
);

$sl_teams = Sports_Leagues_Game_Sections::get_lineups(
	absint( $data->game_id ),
	[
		'home_team' => absint( $data->home_team ),
		'away_team' => absint( $data->away_team ),
		'season_id' => absint( $data->season_id ),
	],
	[
		'all_rows'    => true,
		'label_first' => true,
		'links'       => 'no' !== Sports_Leagues_Customizer::get_value( 'game', 'link_player_profile' ),
	]
);

if ( empty( $sl_teams ) ) {
	return;
}

$sl_show_position = 'no' !== Sports_Leagues_Customizer::get_value( 'game', 'show_player_position' );
$sl_events        = sports_leagues()->event->get_game_events_to_render( $data->game_id, 'players' );

// Substitutions naming both players: arrow in / out + time on each of them, in place of the event's own icon.
$sl_subs = sports_leagues()->event->get_lineup_substitution_marks( absint( $data->game_id ) );

foreach ( $sl_subs['event_ids'] ? $sl_events : [] as $sl_key => $sl_player_events ) {
	$sl_events[ $sl_key ] = array_filter( $sl_player_events, static fn( $sl_event ) => ! in_array( absint( $sl_event->id ), $sl_subs['event_ids'], true ) );
}

/**
 * Filter: sports-leagues/tmpl-game/lineup_show_photo - a player photo in each lineup row ( Premium ).
 *
 * @since 0.15.0
 *
 * @param bool   $show_photo Default false.
 * @param object $data       Game data.
 */
$sl_show_photo = (bool) apply_filters( 'sports-leagues/tmpl-game/lineup_show_photo', false, $data );

// A column of placeholder silhouettes says nothing: no photo on any listed player = no photo column.
if ( $sl_show_photo ) {
	$sl_show_photo = false;

	foreach ( $sl_teams as $sl_team ) {
		foreach ( array_merge( ...array_column( $sl_team['parts'], 'people' ) ) as $sl_person ) {
			$sl_player_obj = $sl_person['id'] ? sports_leagues()->player->get_player( $sl_person['id'] ) : null;

			if ( ! empty( $sl_player_obj->photo ) ) {
				$sl_show_photo = true;
				break 2;
			}
		}
	}
}

$sl_default_photo = $sl_show_photo ? sports_leagues()->helper->get_default_player_photo() : '';

/**
 * Trigger on before rendering game players.
 *
 * @param object $data Game data
 *
 * @since 0.5.3
 */
do_action( 'sports-leagues/tmpl-game/players_before', $data );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--game_lineups game__players-list">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'game__players__players', __( 'Players', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<?php
	/**
	 * Trigger on before rendering game players.
	 *
	 * @param object $data Game data
	 *
	 * @since 0.5.3
	 */
	do_action( 'sports-leagues/tmpl-game/players_after_header', $data );
	?>

	<div class="anwp-sl-lb__lineups<?php echo $sl_show_photo ? ' has-photo' : ''; ?>">
		<?php foreach ( $sl_teams as $sl_team ) : ?>
			<div class="anwp-sl-lb__lineup anwp-sl-lb__lineup--<?php echo esc_attr( $sl_team['side'] ); ?><?php echo empty( $sl_team['numbers'] ) ? ' no-numbers' : ''; ?>">
				<div class="anwp-sl-lb__team">
					<?php if ( ! empty( $sl_team['logo'] ) ) : ?>
						<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_team['logo'] ); ?>" alt="" width="24" height="24" loading="lazy">
					<?php endif; ?>
					<span><?php echo esc_html( $sl_team['title'] ); ?></span>
				</div>

				<?php foreach ( $sl_team['parts'] as $sl_part ) : ?>
					<?php if ( '' !== (string) $sl_part['label'] ) : ?>
						<div class="anwp-sl-lb__lu-sec"><?php echo esc_html( $sl_part['label'] ); ?></div>
					<?php endif; ?>

					<?php foreach ( $sl_part['people'] as $sl_person ) : ?>
						<?php
						/**
						 * Filter: sports-leagues/tmpl-game/lineup_player_extra - HTML at the end of a lineup row
						 * ( Premium: the player rating ). Escape it before returning.
						 *
						 * @since 0.15.0
						 *
						 * @param string $html    Default ''.
						 * @param array  $person  Row data ( key, id, no, pos, role, name, link, min ).
						 * @param int    $team_id Team ID.
						 * @param object $data    Game data.
						 */
						$sl_extra = (string) apply_filters( 'sports-leagues/tmpl-game/lineup_player_extra', '', $sl_person, $sl_team['id'], $data );
						$sl_photo = '';

						if ( $sl_show_photo ) {
							$sl_player_obj = $sl_person['id'] ? sports_leagues()->player->get_player( $sl_person['id'] ) : null;
							$sl_photo      = empty( $sl_player_obj->photo ) ? $sl_default_photo : $sl_player_obj->photo;
						}
						?>
						<div class="anwp-sl-lb__lu-row">
							<?php if ( ! empty( $sl_team['numbers'] ) && '' !== trim( $sl_person['no'] ) ) : ?>
								<span class="anwp-sl-lb__lu-no"><?php echo esc_html( $sl_person['no'] ); ?></span>
							<?php elseif ( ! empty( $sl_team['numbers'] ) ) : ?>
								<span class="anwp-sl-lb__lu-no" aria-hidden="true">&ndash;</span>
							<?php endif; ?>
							<?php if ( $sl_show_position && '' !== $sl_person['pos'] ) : ?>
								<span class="anwp-sl-lb__pos"><?php echo esc_html( $sl_person['pos'] ); ?></span>
							<?php else : ?>
								<span></span>
							<?php endif; ?>
							<?php if ( $sl_show_photo ) : ?>
								<img class="anwp-sl-lb__lu-photo" src="<?php echo esc_url( $sl_photo ); ?>" alt="" width="32" height="32" loading="lazy">
							<?php endif; ?>
							<?php if ( '' !== $sl_person['link'] ) : ?>
								<a class="anwp-sl-lb__lu-name" href="<?php echo esc_url( $sl_person['link'] ); ?>"><?php echo esc_html( $sl_person['name'] ); ?></a>
							<?php else : ?>
								<span class="anwp-sl-lb__lu-name"><?php echo esc_html( $sl_person['name'] ); ?></span>
							<?php endif; ?>
							<div class="anwp-sl-lb__lu-extra">
								<?php
								foreach ( (array) ( $sl_events[ $sl_person['key'] ] ?? [] ) as $sl_event ) {
									sports_leagues()->event->render_event( 'players', $sl_event );
								}
								?>
								<?php foreach ( $sl_subs['marks'][ $sl_person['key'] ] ?? [] as $sl_mark ) : ?>
									<div class="ml-2 text-nowrap d-flex align-items-center game-player__sub game-player__sub--<?php echo esc_attr( $sl_mark['dir'] ); ?>" data-toggle="anwp-sl-tooltip" data-tippy-content="<?php echo esc_attr( $sl_mark['title'] ); ?>">
										<span class="d-inline-block game-player__event" aria-hidden="true"><?php echo $sl_mark['icon']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- built and escaped in get_event_icon_svg(). ?></span>
										<span class="anwp-sr-only"><?php echo esc_html( $sl_mark['title'] ); ?></span>
										<?php if ( '' !== $sl_mark['time'] ) : ?>
											<span class="d-inline-block game-player__event-time ml-1"><?php echo esc_html( $sl_mark['time'] ); ?></span>
										<?php endif; ?>
									</div>
								<?php endforeach; ?>
								<?php if ( '' !== $sl_person['min'] ) : ?>
									<span><?php echo esc_html( $sl_person['min'] ); ?></span>
								<?php endif; ?>
								<?php echo $sl_extra; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped by the filter callback. ?>
							</div>
						</div>
					<?php endforeach; ?>
				<?php endforeach; ?>
			</div>
		<?php endforeach; ?>
	</div>
</div>
