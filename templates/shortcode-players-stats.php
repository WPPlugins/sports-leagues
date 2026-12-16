<?php
/**
 * The Template for displaying Players Stats Shortcode.
 *
 * Since 0.15.0 ( step 7.13a ) a ranked list in the Layout Builder 2 look ( a div grid with table roles, no
 * Bootstrap table ): rank, photo, name + flags over the team(s) and position, games played, the stat. The number
 * columns keep one width, so the rows line up; in a narrow container ( the widget, a phone ) the photo shrinks and
 * the position goes. The Players Stats block and widget print it too.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/shortcode-players-stats.php.
 *
 * @var object $data - Object with shortcode data.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.7.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

$data = (object) wp_parse_args(
	$data,
	[
		'stats_id'          => '',
		'game_id'           => '',
		'team_id'           => '',
		'tournament_id'     => '',
		'stage_id'          => '',
		'league_id'         => '',
		'season_id'         => '',
		'group_id'          => '',
		'round_id'          => '',
		'venue_id'          => '',
		'game_day'          => '',
		'order'             => '',
		'position'          => '',
		'limit'             => 0,
		'soft_limit'        => 0,
		'soft_limit_qty'    => '',
		'show_position'     => 1,
		'show_team'         => 1,
		'show_nationality'  => 1,
		'show_photo'        => 1,
		'show_games_played' => 0,
		'link_to_profile'   => 0,
		'context'           => 'shortcode',
		'show_full'         => 0,
	]
);

if ( '' === $data->stats_id ) {
	return;
}

// Try to get from cache
$cache_key = 'SL-SHORTCODE_players-stats__' . md5( maybe_serialize( $data ) );

if ( sports_leagues()->cache->get( $cache_key, 'sl_game' ) ) {
	$players = sports_leagues()->cache->get( $cache_key, 'sl_game' );
} else {
	// Load data in default way
	$players = sports_leagues()->player_stats->get_players_aggregate_stats( $data );

	// Save transient
	if ( ! empty( $players ) ) {
		sports_leagues()->cache->set( $cache_key, $players, 'sl_game' );
	}
}

if ( empty( $players ) ) {
	return;
}

$stats_column     = sports_leagues()->player_stats->get_stats_player_game_column_by_id( $data->stats_id );
$default_photo    = sports_leagues()->helper->get_default_player_photo();
$player_photo_map = sports_leagues()->player->get_player_photo_map();

$sl_show_photo    = Sports_Leagues::string_to_bool( $data->show_photo );
$sl_show_team     = Sports_Leagues::string_to_bool( $data->show_team );
$sl_show_position = Sports_Leagues::string_to_bool( $data->show_position );
$sl_show_flags    = Sports_Leagues::string_to_bool( $data->show_nationality );
$sl_show_gp       = Sports_Leagues::string_to_bool( $data->show_games_played );
$sl_link_profile  = Sports_Leagues::string_to_bool( $data->link_to_profile );
$sl_stat_label    = Sports_Leagues_Player_Stats::column_label( $stats_column );
?>
<div class="anwp-sl-lb players-stats players-stats--context-<?php echo esc_attr( $data->context ); ?>">
	<div class="anwp-sl-lb__pstats<?php echo $sl_show_gp ? ' anwp-sl-lb__pstats--gp' : ''; ?>" role="table" aria-label="<?php echo esc_attr( $stats_column->name ?: $sl_stat_label ); ?>">
		<div class="anwp-sl-lb__pstats-row is-head" role="row">
			<span class="anwp-sl-lb__pstats-rank" role="columnheader"><?php echo esc_html( Sports_Leagues_Text::get_value( 'shortcode__players_stats__rank', __( '#', 'sports-leagues' ) ) ); ?></span>
			<span class="anwp-sl-lb__pstats-player" role="columnheader"><?php echo esc_html( Sports_Leagues_Text::get_value( 'shortcode__players_stats__player', __( 'Player', 'sports-leagues' ) ) ); ?></span>
			<?php if ( $sl_show_gp ) : ?>
				<span class="anwp-sl-lb__pstats-num" role="columnheader" title="<?php echo esc_attr( Sports_Leagues_Text::get_value( 'shortcode__players_stats__games_played', __( 'Games Played', 'sports-leagues' ) ) ); ?>">
					<?php echo esc_html( Sports_Leagues_Text::get_value( 'shortcode__players_stats__gp', __( 'GP', 'sports-leagues' ) ) ); ?>
				</span>
			<?php endif; ?>
			<span class="anwp-sl-lb__pstats-num is-stat" role="columnheader"<?php echo $stats_column->name ? ' title="' . esc_attr( $stats_column->name ) . '"' : ''; ?>><?php echo esc_html( $sl_stat_label ); ?></span>
		</div>

		<?php foreach ( $players as $index => $player ) : ?>
			<div class="anwp-sl-lb__pstats-row" role="row">
				<span class="anwp-sl-lb__pstats-rank" role="cell"><?php echo intval( $index + 1 ); ?></span>
				<span class="anwp-sl-lb__pstats-player" role="cell">
					<?php if ( $sl_show_photo ) : ?>
						<img class="anwp-sl-lb__pstats-photo" src="<?php echo esc_url( $player_photo_map[ $player->ID ] ?? $default_photo ); ?>" alt="" width="32" height="32" loading="lazy">
					<?php endif; ?>
					<span class="anwp-sl-lb__pstats-id">
						<span class="anwp-sl-lb__pstats-name">
							<?php if ( $sl_link_profile && $player->link ) : ?>
								<a href="<?php echo esc_url( $player->link ); ?>"><?php echo esc_html( $player->player_name ); ?></a>
							<?php else : ?>
								<span><?php echo esc_html( $player->player_name ); ?></span>
							<?php endif; ?>
							<?php
							if ( $sl_show_flags && ! empty( $player->player_nationality ) ) :
								$countries = maybe_unserialize( $player->player_nationality );

								if ( ! empty( $countries ) && is_array( $countries ) ) :
									foreach ( $countries as $country_code ) :
										sports_leagues()->load_partial(
											[
												'country_code'  => $country_code,
												'wrapper_class' => 'anwp-sl-lb__pstats-flag',
												'width'         => 14,
											],
											'general/flag'
										);
									endforeach;
								endif;
							endif;
							?>
						</span>
						<?php
						$sl_position = $sl_show_position && $player->player_position ? (string) sports_leagues()->config->get_name_by_id( 'position', $player->player_position ) : '';
						$sl_teams    = $sl_show_team ? array_filter( array_map( [ sports_leagues()->team, 'get_team_by_id' ], explode( ',', (string) $player->teams ) ), static fn( $sl_team ) => ! empty( $sl_team->id ) ) : [];

						if ( $sl_teams || '' !== $sl_position ) :
							?>
							<span class="anwp-sl-lb__pstats-line<?php echo count( $sl_teams ) > 1 ? ' is-multi' : ''; ?>">
								<?php
								if ( $sl_teams ) :
									foreach ( $sl_teams as $team_data ) :
										?>
										<span class="anwp-sl-lb__pstats-team">
											<?php if ( $team_data->logo ) : ?>
												<img src="<?php echo esc_url( $team_data->logo ); ?>" alt="" title="<?php echo esc_attr( $team_data->title ); ?>" width="16" height="16" loading="lazy">
											<?php endif; ?>
											<span><?php echo esc_html( $team_data->title ); ?></span>
										</span>
										<?php
									endforeach;
								endif;
								?>
								<?php if ( '' !== $sl_position ) : ?>
									<span class="anwp-sl-lb__pstats-pos"><?php echo esc_html( $sl_position ); ?></span>
								<?php endif; ?>
							</span>
						<?php endif; ?>
					</span>
				</span>

				<?php if ( $sl_show_gp ) : ?>
					<span class="anwp-sl-lb__pstats-num" role="cell"><?php echo esc_html( $player->gp ); ?></span>
				<?php endif; ?>

				<span class="anwp-sl-lb__pstats-num is-stat" role="cell">
					<?php
					if ( 'simple' === $stats_column->type ) {
						echo esc_html( $player->qty );
					} elseif ( 'time' === $stats_column->type ) {
						echo esc_html( absint( $player->qty / 3600 ) . date( ':s', mktime( 0, 0, $player->qty / 60 ) ) ); // phpcs:ignore WordPress.DateTime.RestrictedFunctions.date_date -- minutes:seconds of a duration, no timezone.
					} elseif ( 'calculated' === $stats_column->type ) {
						echo esc_html( ( $stats_column->prefix ?? '' ) . number_format( $player->qty, absint( $stats_column->digits ), '.', '' ) . ( $stats_column->postfix ?? '' ) );
					}
					?>
				</span>
			</div>
		<?php endforeach; ?>
	</div>

	<?php if ( Sports_Leagues::string_to_bool( $data->show_full ) ) : ?>
		<a class="anwp-sl-lb__more-btn anwp-sl-lb__pstats-full anwp-sl-modal-stat-players-list" href="#"
			data-anwp-args="<?php echo esc_attr( sports_leagues()->player->get_serialized_stat_players_data( $data ) ); ?>">
			<?php echo esc_html( Sports_Leagues_Text::get_value( 'players__stats__show_full_list', __( 'Show full list', 'sports-leagues' ) ) ); ?>
		</a>
	<?php endif; ?>
</div>
