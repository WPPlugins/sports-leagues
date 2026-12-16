<?php
/**
 * Settings page for Sports Leagues (the Settings app mounts here, 0.15.0 Phase 5c).
 *
 * @link       https://anwp.pro
 * @since      0.15.0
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
?>
<div class="wrap" id="sl-settings-wrapper">

	<?php
	Sports_Leagues_Admin_UI::page_header(
		[
			'title' => __( 'Settings', 'sports-leagues' ),
			'docs'  => Sports_Leagues_Docs::url( 'root' ),
		]
	);
	?>

	<div id="sl-settings-app">
		<p class="sl-te-loading"><span class="spinner is-active"></span><?php echo esc_html__( 'Loading…', 'sports-leagues' ); ?></p>
	</div>
</div>
