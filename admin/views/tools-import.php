<?php
/**
 * Import & Export page: data and mount point of the Vue app.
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
<script type="text/javascript">
	window._slImportTool            = {};
	window._slImportTool.pages      = <?php echo wp_json_encode( sports_leagues()->data_port->get_pages() ); ?>;
	window._slImportTool.rest_root  = '<?php echo esc_url_raw( rest_url() ); ?>';
	window._slImportTool.rest_nonce = '<?php echo wp_create_nonce( 'wp_rest' ); ?>';
	window._slImportTool.date_order = '<?php echo esc_js( sports_leagues()->data->get_import_date_order() ); ?>';
	window._slImportTool.week_start = <?php echo absint( get_option( 'start_of_week', 1 ) ); ?>;
</script>

<div id="anwp-sl-batch-import-tool-app"></div>
