<?php
/**
 * Setup wizard page (hidden, no menu item). The Vue app mounts on #sl-setup-app (boards 3 / 3b, 0.15.0 step 6.5).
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
<div class="wrap sl-setup">
	<?php
	Sports_Leagues_Admin_UI::page_header(
		[
			'title' => __( 'Set Up Sports Leagues', 'sports-leagues' ),
			'docs'  => Sports_Leagues_Docs::url( 'root' ),
		]
	);
	?>
	<div id="sl-setup-app"></div>
	<noscript><p><?php echo esc_html__( 'The setup wizard needs JavaScript.', 'sports-leagues' ); ?></p></noscript>
</div>
