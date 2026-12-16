<?php
/**
 * Sport Setup > Sport tab (board 5, rebuilt in 0.15.0 Phase 5.4a).
 *
 * @link       https://anwp.pro
 * @since      0.10.0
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

// Preset lists + game structure per sport, for "Use the ... list / values" (the whole preset loads over REST).
$sl_preset_keys = array_merge( Sports_Leagues_Config::get_tab_keys()['sport'], [ 'title' ] );
$sl_presets     = [];

foreach ( Sports_Leagues_Config::get_recommended_configs() as $sl_sport_slug => $sl_preset ) {
	$sl_presets[ $sl_sport_slug ] = array_intersect_key( $sl_preset, array_flip( $sl_preset_keys ) );
}

// Score buttons ( board L0-4 ): the events a button can write, stored on it as sanitize_key() of the name.
$sl_event_types = [];

foreach ( (array) Sports_Leagues_Event::get_value( 'events', [] ) as $sl_event ) {
	if ( is_array( $sl_event ) && is_string( $sl_event['name'] ?? null ) && '' !== $sl_event['name'] ) {
		$sl_event_types[] = [
			'name'  => $sl_event['name'],
			'key'   => sanitize_key( $sl_event['name'] ),
			'label' => is_string( $sl_event['displayName'] ?? null ) && '' !== trim( $sl_event['displayName'] ) ? trim( $sl_event['displayName'] ) : $sl_event['name'],
			'icon'  => sports_leagues()->event->get_event_icon_url( $sl_event ),
		];
	}
}

$sl_app_data = [
	'rest_root'   => esc_url_raw( rest_url() ),
	'rest_nonce'  => wp_create_nonce( 'wp_rest' ),
	'config'      => Sports_Leagues_Config::get_tab_config( 'sport' ),
	// The format in force ( the stored one, else the sport preset's ): the score-button editor starts from it.
	'format'      => Sports_Leagues_Config::get_format(),
	'eventTypes'  => $sl_event_types,
	'sports'      => array_map(
		function ( $sport ) {
			return [
				'slug'  => $sport['slug'],
				'title' => $sport['title'],
			];
		},
		Sports_Leagues_Config::get_sports_available()
	),
	'presets'     => $sl_presets,
	// Which presets carry player stats / game events, and which of those lists the site already has (0.15.0 6.3).
	'presetLists' => Sports_Leagues_Sport_Preset_Lists::get_available(),
	'siteLists'   => Sports_Leagues_Sport_Preset_Lists::get_site_lists(),
	// Players per position ID: usage counts + the warning before a used position is removed (0.15.0 5b.5c).
	'posUsage'    => (object) sports_leagues()->player->get_position_counts(),
	// Premium's part of the sport preset that was never loaded: the row above the tab (0.15.0 6.5).
	'presetGap'   => (object) Sports_Leagues_Config::get_preset_gap(),
	'standingUrl' => admin_url( 'admin.php?page=sl-standing-settings' ),
];
?>
<script type="text/javascript">
	var _slSportSetup = <?php echo wp_json_encode( $sl_app_data ); ?>;
</script>
<div class="wrap">
	<?php Sports_Leagues_Admin_UI::group_header( 'sport-setup', 'sport' ); ?>
	<div id="sl-app-sport-setup"></div>
</div>
