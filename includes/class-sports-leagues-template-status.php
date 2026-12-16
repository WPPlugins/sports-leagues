<?php
/**
 * Template Status Class
 * Sports Leagues :: Template Status.
 *
 * Finds the theme (or third-party) copies of Sports Leagues templates and compares
 * their `@version` line with the plugin's copy. Port of FL's AnWPFL_Template_Status,
 * without its migration-pattern rules (FL-only).
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Sports_Leagues_Template_Status {

	/**
	 * Every plugin template, with its override when a theme or plugin has one.
	 *
	 * Status: "current" (override version >= plugin version), "outdated" (lower),
	 * "unknown" (one of the two copies has no @version line), "" (not overridden).
	 *
	 * @since 0.15.0
	 *
	 * @return array Relative path => [ plugin_version, override_version, override_path, source, status ], sorted by path.
	 */
	public function get_rows(): array {
		$override_dirs = $this->get_override_dirs();
		$rows          = [];

		foreach ( $this->get_plugin_templates() as $relative => $plugin_file ) {
			$plugin_version = $this->get_template_version( $plugin_file );
			$override       = $this->find_override( $relative, $override_dirs );

			if ( null === $override ) {
				$rows[ $relative ] = [
					'plugin_version'   => $plugin_version,
					'override_version' => '',
					'override_path'    => '',
					'source'           => '',
					'status'           => '',
				];
				continue;
			}

			$override_version = $this->get_template_version( $override['path'] );

			if ( '' === $override_version || '' === $plugin_version ) {
				$status = 'unknown';
			} else {
				$status = version_compare( $override_version, $plugin_version, '<' ) ? 'outdated' : 'current';
			}

			$rows[ $relative ] = [
				'plugin_version'   => $plugin_version,
				'override_version' => $override_version,
				'override_path'    => $override['path'],
				'source'           => $override['source'],
				'status'           => $status,
			];
		}

		ksort( $rows );

		return $rows;
	}

	/**
	 * Only the overridden templates.
	 *
	 * @since 0.15.0
	 *
	 * @return array Same shape as get_rows().
	 */
	public function get_overrides(): array {
		return array_filter(
			$this->get_rows(),
			function ( $row ) {
				return '' !== $row['status'];
			}
		);
	}

	/**
	 * Plugin templates, core then Premium. A Premium file with the same relative
	 * path replaces the core one - the loader finds Premium's first (priority 50 vs 100).
	 *
	 * @return array Relative path => absolute file path.
	 */
	private function get_plugin_templates(): array {
		$templates = [];

		foreach ( $this->get_plugin_dirs() as $dir ) {
			foreach ( $this->scan_directory( $dir ) as $file ) {
				$templates[ substr( $file, strlen( $dir ) ) ] = $file;
			}
		}

		return $templates;
	}

	/**
	 * The plugin's own template folders, core first.
	 *
	 * @return string[] Folder paths with a trailing slash.
	 */
	private function get_plugin_dirs(): array {
		$dirs = [ trailingslashit( Sports_Leagues::dir( 'templates' ) ) ];

		if ( class_exists( 'Sports_Leagues_Premium' ) ) {
			$dirs[] = trailingslashit( Sports_Leagues_Premium::dir( 'templates' ) );
		}

		return $dirs;
	}

	/**
	 * The loader's lookup folders without the plugin's own, in lookup order.
	 *
	 * @return string[] Priority => folder path with a trailing slash.
	 */
	private function get_override_dirs(): array {
		$plugin_dirs = array_map( [ $this, 'real_dir' ], $this->get_plugin_dirs() );

		return array_filter(
			sports_leagues()->template->get_lookup_paths(),
			function ( $dir ) use ( $plugin_dirs ) {
				return ! in_array( $this->real_dir( $dir ), $plugin_dirs, true );
			}
		);
	}

	/**
	 * A folder path with symlinks resolved (the bundled core and the dev symlink
	 * reach the same folder by two paths).
	 *
	 * @param string $dir Folder path.
	 *
	 * @return string
	 */
	private function real_dir( string $dir ): string {
		$real = realpath( $dir );

		return trailingslashit( false === $real ? $dir : $real );
	}

	/**
	 * The first lookup folder that has its own copy of a template.
	 *
	 * @param string   $relative      Template path relative to the templates folder.
	 * @param string[] $override_dirs Priority => folder from get_override_dirs().
	 *
	 * @return array|null [ path, source ], null when no folder has one.
	 */
	private function find_override( string $relative, array $override_dirs ): ?array {
		foreach ( $override_dirs as $dir ) {
			if ( file_exists( $dir . $relative ) ) {
				return [
					'path'   => $dir . $relative,
					'source' => $this->identify_source( $dir ),
				];
			}
		}

		return null;
	}

	/**
	 * Where an override folder is: "child" theme, "theme", or the name of the
	 * plugin folder that added it through `sl_template_paths`.
	 *
	 * @param string $dir Override folder with a trailing slash.
	 *
	 * @return string
	 */
	private function identify_source( string $dir ): string {
		$theme_dir = 'sports-leagues/';

		if ( get_stylesheet_directory() !== get_template_directory() && trailingslashit( get_stylesheet_directory() ) . $theme_dir === $dir ) {
			return 'child';
		}

		if ( trailingslashit( get_template_directory() ) . $theme_dir === $dir ) {
			return 'theme';
		}

		return basename( dirname( $dir ) );
	}

	/**
	 * The @version value from the first 8 KB of a template ( as WordPress get_file_data() reads headers ). A line
	 * count was too short: LB2's block-filters.php documents its data before the tag, on line 50.
	 *
	 * @param string $file_path Absolute file path.
	 *
	 * @return string Empty when the file has no @version line.
	 */
	private function get_template_version( string $file_path ): string {
		$head = file_get_contents( $file_path, false, null, 0, 8192 ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- a local template file, as get_file_data() reads it.

		if ( false === $head ) {
			return '';
		}

		if ( preg_match( '/@version\s+([\d.]+)/', $head, $matches ) ) {
			return $matches[1];
		}

		return '';
	}

	/**
	 * Every .php template under a folder, without the `index.php` guards.
	 *
	 * @param string $dir Absolute folder path.
	 *
	 * @return string[] Absolute file paths.
	 */
	private function scan_directory( string $dir ): array {
		if ( ! is_dir( $dir ) ) {
			return [];
		}

		$files    = [];
		$iterator = new RecursiveIteratorIterator( new RecursiveDirectoryIterator( $dir, RecursiveDirectoryIterator::SKIP_DOTS ) );

		foreach ( $iterator as $file ) {
			if ( ! $file->isFile() || 'php' !== strtolower( $file->getExtension() ) || 'index.php' === $file->getFilename() ) {
				continue;
			}

			$files[] = $file->getPathname();
		}

		return $files;
	}
}
