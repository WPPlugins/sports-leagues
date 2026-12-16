<?php
/**
 * Tools: Health (default tab) + Database (board 6, 0.15.0 Phase 5.3b).
 *
 * @link       https://anwp.pro
 * @since      0.13.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! current_user_can( 'manage_options' ) ) {
	wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
}

// phpcs:ignore WordPress.Security.NonceVerification
$active_tab = sanitize_key( $_GET['tab'] ?? '' );
$active_tab = in_array( $active_tab, [ 'database', 'cache' ], true ) ? $active_tab : 'health';

$app_options = [
	'rest_root'  => esc_url_raw( rest_url() ),
	'rest_nonce' => wp_create_nonce( 'wp_rest' ),
];

if ( 'cache' === $active_tab ) {
	$app_options['cache'] = sports_leagues()->cache->get_status();
} elseif ( 'database' === $active_tab ) {
	$app_options['db_version']         = absint( get_option( 'sl_db_version' ) );
	$app_options['premium_db_version'] = class_exists( 'Sports_Leagues_Premium' ) ? absint( get_option( 'sl_premium_db_version' ) ) : 0;
	$app_options['game_index']         = sports_leagues()->helper->get_game_index_counts();
} else {
	$app_options['checks'] = [];

	foreach ( sports_leagues()->health->get_checks() as $check_slug => $check ) {
		$app_options['checks'][] = [
			'slug'        => $check_slug,
			'title'       => $check['title'] ?? '',
			'description' => $check['description'] ?? '',
		];
	}

	$template_sources = [
		'child' => __( 'Child theme', 'sports-leagues' ),
		'theme' => __( 'Theme', 'sports-leagues' ),
	];

	$app_options['templates'] = [];

	foreach ( ( new Sports_Leagues_Template_Status() )->get_rows() as $template_path => $template ) {
		$app_options['templates'][] = [
			'path'   => $template_path,
			'plugin' => $template['plugin_version'],
			'yours'  => $template['override_version'],
			'file'   => $template['override_path'] ? str_replace( trailingslashit( wp_normalize_path( WP_CONTENT_DIR ) ), '', wp_normalize_path( $template['override_path'] ) ) : '',
			'where'  => $template_sources[ $template['source'] ] ?? $template['source'],
			'status' => $template['status'],
		];
	}
}
?>
<script type="text/javascript">
	window._slToolbox = <?php echo wp_json_encode( $app_options ); ?>;
</script>
<div class="wrap">
	<?php Sports_Leagues_Admin_UI::group_header( 'tools', $active_tab ); ?>

	<?php if ( 'database' === $active_tab ) : ?>
		<div id="sl-app-toolbox--updater"></div>
	<?php elseif ( 'cache' === $active_tab ) : ?>
		<div id="sl-app-tools-cache"></div>
	<?php else : ?>
		<div id="sl-app-tools-health"></div>
	<?php endif; ?>
</div>
