<?php
/**
 * The Template for displaying Game >> Team Stats Section.
 *
 * Layout Builder 2's look ( board 20 ): value, home bar, label, away bar, value; the higher value leads.
 * Data from Sports_Leagues_Game_Sections::get_team_stats(). Values passed in `team_stats_home` /
 * `team_stats_away` ( Premium's live API boxes ) are used before the stored ones.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-team-stats.php.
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
		'game_id'         => '',
		'home_team'       => '',
		'away_team'       => '',
		'team_stats_home' => '',
		'team_stats_away' => '',
		'header'          => true,
	]
);

$sl_values = [];

// Passed values ( content-game.php reads the stored ones; Premium's live boxes pass the API's ).
if ( ! empty( (array) $data->team_stats_home ) || ! empty( (array) $data->team_stats_away ) ) {
	$sl_values = [
		'home' => json_decode( wp_json_encode( $data->team_stats_home ), true ),
		'away' => json_decode( wp_json_encode( $data->team_stats_away ), true ),
	];

	$sl_values['home'] = is_array( $sl_values['home'] ) ? $sl_values['home'] : [];
	$sl_values['away'] = is_array( $sl_values['away'] ) ? $sl_values['away'] : [];
}

$sl_stats = Sports_Leagues_Game_Sections::get_team_stats(
	absint( $data->game_id ),
	[
		'home_team' => absint( $data->home_team ),
		'away_team' => absint( $data->away_team ),
	],
	[ 'values' => $sl_values ]
);

if ( empty( $sl_stats['rows'] ) ) {
	return;
}

// Premium's Team statistics layout: Two columns ( `modern` ), else Automatic ( the sport's ).
if ( 'modern' === Sports_Leagues_Customizer::get_value( 'layout', 'game_teams_stats' ) ) {
	$sl_two_cols = count( $sl_stats['rows'] ) > 1;
} else {
	$sl_two_cols = 2 === Sports_Leagues_Game_Sections::get_team_stats_columns( count( $sl_stats['rows'] ) );
}

/**
 * Hook: sports-leagues/tmpl-game/team_stats_before
 *
 * @param object $data Game data
 *
 * @since 0.5.3
 */
do_action( 'sports-leagues/tmpl-game/team_stats_before', $data );

// The team head: home left, away right. Two columns print it above each column, the copy hidden from
// screen readers and, under 720px ( one column again ), from view ( _game-stats.scss ).
$sl_render_head = static function ( string $extra = '' ) use ( $sl_stats ) {
	?>
	<div class="anwp-sl-lb__cmp-head<?php echo esc_attr( $extra ); ?>"<?php echo ' is-col-2' === $extra ? ' aria-hidden="true"' : ''; ?>>
		<?php foreach ( [ 'home', 'away' ] as $sl_side ) : ?>
			<span class="anwp-sl-lb__team">
				<?php if ( ! empty( $sl_stats[ $sl_side ]['logo'] ) ) : ?>
					<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_stats[ $sl_side ]['logo'] ); ?>" alt="" width="24" height="24" loading="lazy">
				<?php endif; ?>
				<span><?php echo esc_html( $sl_stats[ $sl_side ]['title'] ?? '' ); ?></span>
			</span>
		<?php endforeach; ?>
	</div>
	<?php
};
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--game_stats game__team-stats">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'game__team_stats__team_statistics', __( 'Team Statistics', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<?php if ( $sl_two_cols ) : ?>
		<div class="anwp-sl-lb__cmp-cols" style="--rows: <?php echo absint( ceil( count( $sl_stats['rows'] ) / 2 ) ); ?>">
			<?php $sl_render_head( ' is-col-1' ); ?>
			<?php $sl_render_head( ' is-col-2' ); ?>
	<?php else : ?>
		<?php $sl_render_head(); ?>
	<?php endif; ?>

	<?php foreach ( $sl_stats['rows'] as $sl_row ) : ?>
		<div class="anwp-sl-lb__cmp">
			<span class="anwp-sl-lb__cmp-v<?php echo 'home' === $sl_row['lead'] ? ' anwp-sl-lb__cmp-v--lead' : ''; ?>"><?php echo esc_html( $sl_row['home'] ); ?></span>
			<span class="anwp-sl-lb__cmp-t anwp-sl-lb__cmp-t--home" aria-hidden="true"><span class="anwp-sl-lb__cmp-b anwp-sl-lb__cmp-b--home" style="width: <?php echo absint( $sl_row['home_w'] ); ?>%"></span></span>
			<span class="anwp-sl-lb__cmp-l"><?php echo esc_html( $sl_row['label'] ); ?></span>
			<span class="anwp-sl-lb__cmp-t" aria-hidden="true"><span class="anwp-sl-lb__cmp-b anwp-sl-lb__cmp-b--away" style="width: <?php echo absint( $sl_row['away_w'] ); ?>%"></span></span>
			<span class="anwp-sl-lb__cmp-v anwp-sl-lb__cmp-v--a<?php echo 'away' === $sl_row['lead'] ? ' anwp-sl-lb__cmp-v--lead' : ''; ?>"><?php echo esc_html( $sl_row['away'] ); ?></span>
		</div>
	<?php endforeach; ?>

	<?php if ( $sl_two_cols ) : ?>
		</div>
	<?php endif; ?>
</div>
