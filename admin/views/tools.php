<?php
/**
 * Import & Export page for Sports Leagues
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
?>
<div class="wrap" id="anwp-sl-import-wrapper">

	<?php
	Sports_Leagues_Admin_UI::page_header(
		[
			'title' => __( 'Import & Export', 'sports-leagues' ),
			'docs'  => Sports_Leagues_Docs::url( 'import-export' ),
		]
	);
	?>

	<?php Sports_Leagues::include_file( 'admin/views/tools-import' ); ?>
</div>
