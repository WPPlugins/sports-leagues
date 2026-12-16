<?php
/**
 * Sport Setup > Stats tab (boards 5f / 5g, rebuilt in 0.15.0 Phase 5.4b).
 *
 * @link       https://anwp.pro
 * @since      0.5.18
 *
 * @package    Sports_Leagues
 * @subpackage Sports_Leagues/admin/views
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Must check that the user has the required capability
if ( ! current_user_can( 'manage_options' ) ) {
	wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
}

$sl_stat_options = sports_leagues()->player_stats->get_stat_options();

// Entered game stats whose column holds game data: they can be hidden, not deleted (the lock count).
$sl_entered_ids = [];

foreach ( $sl_stat_options['columns_game'] as $sl_column ) {
	if ( in_array( $sl_column['type'] ?? '', [ 'simple', 'time' ], true ) ) {
		$sl_entered_ids[] = absint( $sl_column['id'] ?? 0 );
	}
}

// Preset team stats per sport, for the Team stats card ("Use preset" + suggested items).
$sl_presets = [];

foreach ( Sports_Leagues_Config::get_recommended_configs() as $sl_sport_slug => $sl_preset ) {
	$sl_presets[ $sl_sport_slug ] = [ 'game_team_stats' => $sl_preset['game_team_stats'] ?? [] ];
}

$sl_app_data = [
	'tab'           => 'stats',
	'rest_root'     => esc_url_raw( rest_url() ),
	'rest_nonce'    => wp_create_nonce( 'wp_rest' ),
	'config'        => array_merge( Sports_Leagues_Config::get_tab_config( 'stats' ), [ 'sport' => Sports_Leagues_Config::get_value( 'sport', '' ) ] ),
	'stats'         => $sl_stat_options,
	'with_data'     => sports_leagues()->player_stats->get_stat_ids_with_data( $sl_entered_ids ),
	'positions'     => array_values( sports_leagues()->config->get_options( 'position' ) ),
	'roster_groups' => array_values( sports_leagues()->config->get_options( 'roster_groups' ) ),
	'sports'        => array_map(
		function ( $sport ) {
			return [
				'slug'  => $sport['slug'],
				'title' => $sport['title'],
			];
		},
		Sports_Leagues_Config::get_sports_available()
	),
	'presets'       => $sl_presets,
	'premium'       => class_exists( 'Sports_Leagues_Premium' ),
	'premium_url'   => 'https://anwp.pro/sports-leagues-premium-addon/?utm_source=plugin-admin&utm_medium=referral&utm_campaign=sl-premium&utm_content=sport-setup',
];
?>
<script type="text/javascript">
	var _slSportSetup = <?php echo wp_json_encode( $sl_app_data ); ?>;
</script>
<div class="wrap">
	<?php Sports_Leagues_Admin_UI::group_header( 'sport-setup', 'stats' ); ?>
	<div id="sl-app-sport-setup"></div>
</div>
