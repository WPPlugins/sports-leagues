<?php
/**
 * Import from SportsPress page for Sports Leagues (the wizard app mounts here).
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
<div class="wrap" id="sl-sp-import-wrapper">

	<?php
	Sports_Leagues_Admin_UI::page_header(
		[
			'title' => __( 'Import from SportsPress', 'sports-leagues' ),
			'docs'  => Sports_Leagues_Docs::url( 'sportspress-import' ),
		]
	);
	?>

	<div id="sl-sp-import-app"></div>
</div>
