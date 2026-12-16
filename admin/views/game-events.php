<?php
/**
 * Sport Setup > Game Events tab (boards 5h / 5i / 5j, rebuilt in 0.15.0 Phase 5.4c).
 *
 * @link       https://anwp.pro
 * @since      0.7.1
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

$sl_app_data = [
	'tab'         => 'events',
	'rest_root'   => esc_url_raw( rest_url() ),
	'rest_nonce'  => wp_create_nonce( 'wp_rest' ),
	'config'      => [ 'sport' => Sports_Leagues_Config::get_value( 'sport', '' ) ],
	'events'      => sports_leagues()->event->get_configurator_events(),
	// Exact case (Sports_Leagues_Event::get_usage_counts()); an object, so an empty list stays {} in JS.
	'usage'       => (object) sports_leagues()->event->get_usage_counts(),
	'icons'       => sports_leagues()->event->get_admin_icons(),
	'sports'      => array_map(
		function ( $sport ) {
			return [
				'slug'  => $sport['slug'],
				'title' => $sport['title'],
			];
		},
		Sports_Leagues_Config::get_sports_available()
	),
	'premium'     => class_exists( 'Sports_Leagues_Premium' ),
	'premium_url' => 'https://anwp.pro/sports-leagues-premium-addon/?utm_source=plugin-admin&utm_medium=referral&utm_campaign=sl-premium&utm_content=sport-setup',
];
?>
<script type="text/javascript">
	var _slSportSetup = <?php echo wp_json_encode( $sl_app_data ); ?>;
</script>
<div class="wrap">
	<?php Sports_Leagues_Admin_UI::group_header( 'sport-setup', 'events', Sports_Leagues_Docs::url( 'game-events' ) ); ?>
	<div id="sl-app-sport-setup"></div>
</div>
