<?php
/**
 * Support page for Sports Leagues
 *
 * @link       https://anwp.pro
 * @since      0.1.0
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

global $wp_version, $wpdb;

$database_tables = $wpdb->get_results(
	$wpdb->prepare(
		"SELECT table_name AS 'name'
				FROM information_schema.TABLES
				WHERE table_schema = %s
				ORDER BY name ASC;",
		DB_NAME
	)
);

try {
	$games = get_posts(
		[
			'numberposts' => - 1,
			'post_type'   => 'sl_game',
			'post_status' => 'publish',
			'fields'      => 'ids',
		]
	);

	$games_qty = is_array( $games ) ? count( $games ) : 0;

	$stats_qty = $wpdb->get_var(
		"
				SELECT COUNT(*)
				FROM {$wpdb->prefix}sl_games
				"
	);
} catch ( RuntimeException $e ) {
	$games_qty = 0;
	$stats_qty = 0;
}

$active_plugins      = get_option( 'active_plugins' );
$active_plugins_list = [];

if ( is_array( $active_plugins ) ) {
	foreach ( $active_plugins as $plugin_path ) {
		$parts                 = explode( '/', $plugin_path );
		$active_plugins_list[] = $parts[0];
	}
}

$db_tables_list = [];

if ( ! empty( $database_tables ) && is_array( $database_tables ) ) {
	$db_tables_list = wp_list_pluck( $database_tables, 'name' );
}
?>

<div class="wrap anwp-b-wrap anwp-w-max-1000">
	<!-- Header -->
	<h1 class="wp-heading-inline"><?php esc_html_e( 'Plugin Support', 'sports-leagues' ); ?></h1>
	<hr class="anwp-my-3">

	<!-- Support Info Box -->
	<div class="anwp-mb-4 anwp-p-4 anwp-bg-blue-100 anwp-border anwp-border-blue-600 anwp-rounded">
		<div class="anwp-d-flex anwp-items-start anwp-gap-3">
			<span class="dashicons dashicons-sos anwp-dashicons-24 anwp-text-blue-600 anwp-shrink-0" style="margin-top: 2px;"></span>
			<div>
				<h3 class="anwp-mt-0 anwp-mb-2 anwp-text-blue-800 anwp-font-semibold">
					<?php esc_html_e( 'Need Help?', 'sports-leagues' ); ?>
				</h3>
				<p class="anwp-mt-0 anwp-mb-3 anwp-text-sm anwp-text-blue-700">
					<?php echo esc_html_x( 'If you find a bug, need help, or would like to request a feature, please visit our support forum.', 'support page', 'sports-leagues' ); ?>
				</p>
				<a href="https://support.anwp.pro/communities/4-sports-leagues"
				   target="_blank"
				   class="button button-primary anwp-d-inline-flex anwp-items-center anwp-justify-center">
					<span class="dashicons dashicons-external anwp-dashicons-18"></span>
					<span class="anwp-ml-2"><?php echo esc_html_x( 'Visit Support Forum', 'support page', 'sports-leagues' ); ?></span>
				</a>
			</div>
		</div>
	</div>

	<!-- Stats Grid -->
	<div class="anwp-mb-4 anwp-p-4 anwp-bg-white anwp-border anwp-border-gray-400 anwp-rounded">
		<h2 class="anwp-mt-0 anwp-mb-3 anwp-text-lg anwp-font-semibold">
			<?php echo esc_html_x( 'Quick Overview', 'support page', 'sports-leagues' ); ?>
		</h2>

		<div class="anwp-d-grid anwp-grid-cols-2 anwp-grid-cols-md-3 anwp-grid-cols-lg-6 anwp-gap-3">
			<!-- Plugin Version -->
			<div class="anwp-p-3 anwp-bg-gray-50 anwp-rounded anwp-text-center">
				<span class="dashicons dashicons-admin-plugins anwp-dashicons-24 anwp-text-gray-600 anwp-mb-1"></span>
				<div class="anwp-text-base anwp-font-bold anwp-text-gray-900"><?php echo esc_html( Sports_Leagues::VERSION ); ?></div>
				<div class="anwp-text-xs anwp-text-gray-600"><?php esc_html_e( 'Plugin', 'sports-leagues' ); ?></div>
			</div>

			<!-- WordPress Version -->
			<div class="anwp-p-3 anwp-bg-gray-50 anwp-rounded anwp-text-center">
				<span class="dashicons dashicons-wordpress anwp-dashicons-24 anwp-text-gray-600 anwp-mb-1"></span>
				<div class="anwp-text-base anwp-font-bold anwp-text-gray-900"><?php echo esc_html( $wp_version ); ?></div>
				<div class="anwp-text-xs anwp-text-gray-600"><?php esc_html_e( 'WordPress', 'sports-leagues' ); ?></div>
			</div>

			<!-- PHP Version -->
			<div class="anwp-p-3 anwp-bg-gray-50 anwp-rounded anwp-text-center">
				<span class="dashicons dashicons-editor-code anwp-dashicons-24 anwp-text-gray-600 anwp-mb-1"></span>
				<div class="anwp-text-base anwp-font-bold anwp-text-gray-900"><?php echo esc_html( phpversion() ); ?></div>
				<div class="anwp-text-xs anwp-text-gray-600"><?php esc_html_e( 'PHP', 'sports-leagues' ); ?></div>
			</div>

			<!-- DB Version -->
			<div class="anwp-p-3 anwp-bg-gray-50 anwp-rounded anwp-text-center">
				<span class="dashicons dashicons-database anwp-dashicons-24 anwp-text-gray-600 anwp-mb-1"></span>
				<div class="anwp-text-base anwp-font-bold anwp-text-gray-900"><?php echo esc_html( get_option( 'sl_db_version' ) ); ?></div>
				<div class="anwp-text-xs anwp-text-gray-600"><?php esc_html_e( 'DB Version', 'sports-leagues' ); ?></div>
			</div>

			<!-- Games -->
			<div class="anwp-p-3 anwp-bg-gray-50 anwp-rounded anwp-text-center">
				<span class="dashicons dashicons-megaphone anwp-dashicons-24 anwp-text-gray-600 anwp-mb-1"></span>
				<div class="anwp-text-base anwp-font-bold anwp-text-gray-900"><?php echo (int) $games_qty; ?></div>
				<div class="anwp-text-xs anwp-text-gray-600"><?php esc_html_e( 'Games', 'sports-leagues' ); ?></div>
			</div>

			<!-- Stats Records -->
			<div class="anwp-p-3 anwp-bg-gray-50 anwp-rounded anwp-text-center">
				<span class="dashicons dashicons-chart-bar anwp-dashicons-24 anwp-text-gray-600 anwp-mb-1"></span>
				<div class="anwp-text-base anwp-font-bold anwp-text-gray-900"><?php echo (int) $stats_qty; ?></div>
				<div class="anwp-text-xs anwp-text-gray-600"><?php esc_html_e( 'Stats Records', 'sports-leagues' ); ?></div>
			</div>
		</div>
	</div>

	<!-- Environment Details -->
	<div class="anwp-mb-4 anwp-p-4 anwp-bg-white anwp-border anwp-border-gray-400 anwp-rounded">
		<h2 class="anwp-mt-0 anwp-mb-3 anwp-text-lg anwp-font-semibold">
			<?php echo esc_html_x( 'Environment Details', 'support page', 'sports-leagues' ); ?>
		</h2>

		<table class="wp-list-table widefat striped">
			<tbody>
				<tr>
					<td class="anwp-px-3 anwp-font-semibold" style="width: 200px;">
						<?php esc_html_e( 'Server Timezone', 'sports-leagues' ); ?>
					</td>
					<td class="anwp-px-3"><?php echo esc_html( date_default_timezone_get() ); ?></td>
				</tr>
				<tr>
					<td class="anwp-px-3 anwp-font-semibold">
						<?php esc_html_e( 'WordPress Timezone', 'sports-leagues' ); ?>
					</td>
					<td class="anwp-px-3"><?php echo esc_html( get_option( 'timezone_string' ) ?: __( 'Not set', 'sports-leagues' ) ); ?></td>
				</tr>
				<tr>
					<td class="anwp-px-3 anwp-font-semibold">
						<?php esc_html_e( 'Current Date', 'sports-leagues' ); ?>
					</td>
					<td class="anwp-px-3"><?php echo esc_html( date_i18n( 'Y-m-d H:i:s' ) ); ?></td>
				</tr>
				<tr>
					<td class="anwp-px-3 anwp-font-semibold">
						<?php esc_html_e( 'Site Locale', 'sports-leagues' ); ?>
					</td>
					<td class="anwp-px-3"><?php echo esc_html( get_locale() ); ?></td>
				</tr>
			</tbody>
		</table>
	</div>

	<!-- Active Plugins -->
	<div class="anwp-mb-4 anwp-p-4 anwp-bg-white anwp-border anwp-border-gray-400 anwp-rounded">
		<h2 class="anwp-mt-0 anwp-mb-3 anwp-text-lg anwp-font-semibold anwp-d-flex anwp-items-center">
			<span class="dashicons dashicons-admin-plugins anwp-dashicons-18 anwp-text-gray-600 anwp-mr-2"></span>
			<?php
			printf(
				/* translators: %d: number of active plugins */
				esc_html__( 'Active Plugins (%d)', 'sports-leagues' ),
				count( $active_plugins_list )
			);
			?>
		</h2>
		<?php if ( ! empty( $active_plugins_list ) ) : ?>
			<div class="anwp-d-flex anwp-flex-wrap anwp-gap-2">
				<?php foreach ( $active_plugins_list as $plugin_name ) : ?>
					<span class="anwp-px-2 anwp-py-1 anwp-bg-gray-100 anwp-text-gray-700 anwp-text-sm anwp-rounded">
						<?php echo esc_html( $plugin_name ); ?>
					</span>
				<?php endforeach; ?>
			</div>
		<?php else : ?>
			<p class="anwp-text-gray-500 anwp-text-sm anwp-m-0"><?php esc_html_e( 'No active plugins found.', 'sports-leagues' ); ?></p>
		<?php endif; ?>
	</div>

	<!-- Database Tables -->
	<div class="anwp-mb-4 anwp-p-4 anwp-bg-white anwp-border anwp-border-gray-400 anwp-rounded">
		<h2 class="anwp-mt-0 anwp-mb-3 anwp-text-lg anwp-font-semibold anwp-d-flex anwp-items-center">
			<span class="dashicons dashicons-database anwp-dashicons-18 anwp-text-gray-600 anwp-mr-2"></span>
			<?php
			printf(
				/* translators: %d: number of database tables */
				esc_html__( 'Database Tables (%d)', 'sports-leagues' ),
				count( $db_tables_list )
			);
			?>
		</h2>
		<?php if ( ! empty( $db_tables_list ) ) : ?>
			<div class="anwp-d-flex anwp-flex-wrap anwp-gap-2">
				<?php foreach ( $db_tables_list as $table_name ) : ?>
					<span class="anwp-px-2 anwp-py-1 anwp-text-sm anwp-rounded <?php echo strpos( $table_name, '_sl_' ) !== false ? 'anwp-bg-blue-100 anwp-text-blue-700' : 'anwp-bg-gray-100 anwp-text-gray-700'; ?>">
						<?php echo esc_html( $table_name ); ?>
					</span>
				<?php endforeach; ?>
			</div>
		<?php else : ?>
			<p class="anwp-text-gray-500 anwp-text-sm anwp-m-0"><?php esc_html_e( 'No database tables found.', 'sports-leagues' ); ?></p>
		<?php endif; ?>
	</div>

	<!-- Setup history -->
	<?php $sl_setup_history = sports_leagues()->config_history->get_text(); ?>
	<div class="anwp-p-4 anwp-mb-4 anwp-bg-gray-50 anwp-border anwp-border-gray-400 anwp-rounded">
		<h3 class="anwp-mt-0 anwp-mb-2 anwp-text-base anwp-font-semibold anwp-d-flex anwp-items-center">
			<span class="dashicons dashicons-backup anwp-dashicons-18 anwp-text-gray-600 anwp-mr-2"></span>
			<?php esc_html_e( 'Setup history', 'sports-leagues' ); ?>
		</h3>
		<p class="anwp-text-sm anwp-text-gray-600 anwp-mt-0 anwp-mb-3">
			<?php
			/* translators: %d: number of changes kept. */
			echo esc_html( sprintf( __( 'Every change to Sport Setup, newest first (the last %d are kept). Copy it when a setup change may have caused an issue.', 'sports-leagues' ), Sports_Leagues_Config_History::MAX_ENTRIES ) );
			?>
		</p>
		<?php if ( '' === $sl_setup_history ) : ?>
			<p class="anwp-text-gray-500 anwp-text-sm anwp-m-0"><?php esc_html_e( 'No Sport Setup changes recorded yet.', 'sports-leagues' ); ?></p>
		<?php else : ?>
			<textarea id="anwp-setup-history" readonly class="large-text code" rows="10" style="font-family: monospace; font-size: 12px;"><?php echo esc_textarea( $sl_setup_history ); ?></textarea>
			<button type="button" class="button anwp-mt-2 anwp-d-inline-flex anwp-items-center anwp-justify-center" onclick="document.getElementById('anwp-setup-history').select(); document.execCommand('copy'); this.querySelector('.anwp-copy-text').textContent = '<?php esc_attr_e( 'Copied!', 'sports-leagues' ); ?>'; setTimeout(() => this.querySelector('.anwp-copy-text').textContent = '<?php esc_attr_e( 'Copy to Clipboard', 'sports-leagues' ); ?>', 2000);">
				<span class="dashicons dashicons-admin-page anwp-dashicons-18"></span>
				<span class="anwp-ml-2 anwp-copy-text"><?php esc_html_e( 'Copy to Clipboard', 'sports-leagues' ); ?></span>
			</button>
		<?php endif; ?>
	</div>

	<!-- Copy System Info -->
	<div class="anwp-p-4 anwp-bg-gray-50 anwp-border anwp-border-gray-400 anwp-rounded">
		<h3 class="anwp-mt-0 anwp-mb-2 anwp-text-base anwp-font-semibold anwp-d-flex anwp-items-center">
			<span class="dashicons dashicons-clipboard anwp-dashicons-18 anwp-text-gray-600 anwp-mr-2"></span>
			<?php esc_html_e( 'Copy System Info', 'sports-leagues' ); ?>
		</h3>
		<p class="anwp-text-sm anwp-text-gray-600 anwp-mt-0 anwp-mb-3">
			<?php esc_html_e( 'Copy this information when reporting issues to help us diagnose problems faster.', 'sports-leagues' ); ?>
		</p>
		<textarea id="anwp-system-info" readonly class="large-text code" rows="8" style="font-family: monospace; font-size: 12px;"><?php
			echo "=== AnWP Sports Leagues System Info ===\n";
			echo "Plugin Version: " . esc_html( Sports_Leagues::VERSION ) . "\n";
			echo "WordPress Version: " . esc_html( $wp_version ) . "\n";
			echo "PHP Version: " . esc_html( phpversion() ) . "\n";
			echo "DB Version: " . esc_html( get_option( 'sl_db_version' ) ) . "\n";
			echo get_option( 'sl_db_upgrade_error' ) ? "Upgrade Error: " . esc_html( get_option( 'sl_db_upgrade_error' ) ) . "\n" : '';
			echo "Games: " . (int) $games_qty . "\n";
			echo "Stats Records: " . (int) $stats_qty . "\n";
			echo "Server Timezone: " . esc_html( date_default_timezone_get() ) . "\n";
			echo "WP Timezone: " . esc_html( get_option( 'timezone_string' ) ?: 'Not set' ) . "\n";
			echo "Site Locale: " . esc_html( get_locale() ) . "\n";
			echo "Active Plugins: " . esc_html( implode( ', ', $active_plugins_list ) ) . "\n";
			echo '' === $sl_setup_history ? '' : "\n=== Setup history (last 10) ===\n" . esc_textarea( sports_leagues()->config_history->get_text( 10 ) ) . "\n";
			?></textarea>
		<button type="button" class="button anwp-mt-2 anwp-d-inline-flex anwp-items-center anwp-justify-center" onclick="document.getElementById('anwp-system-info').select(); document.execCommand('copy'); this.querySelector('.anwp-copy-text').textContent = '<?php esc_attr_e( 'Copied!', 'sports-leagues' ); ?>'; setTimeout(() => this.querySelector('.anwp-copy-text').textContent = '<?php esc_attr_e( 'Copy to Clipboard', 'sports-leagues' ); ?>', 2000);">
			<span class="dashicons dashicons-admin-page anwp-dashicons-18"></span>
			<span class="anwp-ml-2 anwp-copy-text"><?php esc_html_e( 'Copy to Clipboard', 'sports-leagues' ); ?></span>
		</button>
	</div>
</div>
