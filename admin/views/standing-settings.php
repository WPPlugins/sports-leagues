<?php
/**
 * Sport Setup > Standing Rules tab (boards 5l / 5m / 5n, rebuilt in 0.15.0 Phase 5.4d).
 *
 * @link       https://anwp.pro
 * @since      0.10.2
 *
 * @package    Sports_Leagues
 * @subpackage Sports_Leagues/admin/views
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! current_user_can( 'manage_options' ) ) {
	wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
}

$sl_app_data = [
	'tab'         => 'standing',
	'rest_root'   => esc_url_raw( rest_url() ),
	'rest_nonce'  => wp_create_nonce( 'wp_rest' ),
	'config'      => Sports_Leagues_Config::get_tab_config( 'standing' ),
	// From the Sport tab: the Points grid asks overtime / shootout points only when they're on; the preview's
	// sample teams draw when the sport has draws.
	'structure'   => [
		'sport'          => Sports_Leagues_Config::get_value( 'sport', '' ),
		'overtimes_hide' => Sports_Leagues_Config::get_value( 'overtimes_hide', '' ),
		'penalty_hide'   => Sports_Leagues_Config::get_value( 'penalty_hide', '' ),
	],
	'standing'    => sports_leagues()->standing->get_rules_settings(),
	// Built-in column names (what a column is called until it's renamed).
	'columns'     => wp_list_pluck( sports_leagues()->config->get_standing_config(), 'origin' ),
	'premium'     => class_exists( 'Sports_Leagues_Premium' ),
	'premium_url' => 'https://anwp.pro/sports-leagues-premium-addon/?utm_source=plugin-admin&utm_medium=referral&utm_campaign=sl-premium&utm_content=sport-setup',
	// Premium's part of the sport preset that was never loaded: the row above the tab (0.15.0 6.5).
	'presetGap'   => (object) Sports_Leagues_Config::get_preset_gap(),
];
?>
<script type="text/javascript">
	var _slSportSetup = <?php echo wp_json_encode( $sl_app_data ); ?>;
</script>
<div class="wrap">
	<?php Sports_Leagues_Admin_UI::group_header( 'sport-setup', 'standing' ); ?>
	<div id="sl-app-sport-setup"></div>
</div>
