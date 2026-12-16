<?php
/**
 * Shared admin UI parts for Sports Leagues screens.
 *
 * @link       https://anwp.pro
 * @since      0.15.0
 *
 * @package    Sports_Leagues
 * @subpackage Sports_Leagues/includes
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Admin UI helpers (board 1 "Admin shell", 0.15.0 Phase 5.1).
 *
 * @since 0.15.0
 */
class Sports_Leagues_Admin_UI {

	/**
	 * Menu items that stand for several pages until their screens are rebuilt (0.15.0 Phase 5.2).
	 * Lead menu slug => the pages behind its tab row. The pages stay registered (old slugs keep
	 * working) but are hidden in the menu, and the lead item is highlighted on them.
	 *
	 * @since 0.15.0
	 * @var array
	 */
	const MENU_GROUPS = [
		'sl-configurator' => [ 'sl-player-stats', 'sports_leagues_event', 'sl-standing-settings' ],
	];

	/**
	 * Screen id of a plugin admin page, as WordPress gave it at registration.
	 *
	 * The id starts with the sanitized, translated title of the parent menu, so it can't be
	 * hardcoded. Call it on `admin_enqueue_scripts` or later.
	 *
	 * @since 0.15.0
	 *
	 * @param string $menu_slug   Page slug (`admin.php?page=` value).
	 * @param string $parent_slug Parent menu slug.
	 *
	 * @return string
	 */
	public static function screen_id( string $menu_slug, string $parent_slug = 'sports-leagues' ): string {

		if ( ! function_exists( 'get_plugin_page_hookname' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}

		return get_plugin_page_hookname( $menu_slug, $parent_slug );
	}

	/**
	 * Screen ids of several plugin admin pages under the Sports Leagues menu.
	 *
	 * @since 0.15.0
	 *
	 * @param array $menu_slugs Page slugs.
	 *
	 * @return array
	 */
	public static function screen_ids( array $menu_slugs ): array {
		return array_map( [ __CLASS__, 'screen_id' ], $menu_slugs );
	}

	/**
	 * Tab row of a merged screen.
	 *
	 * @since 0.15.0
	 *
	 * @param string $group "sport-setup" or "tools".
	 *
	 * @return array Tab key => [ label, url, pro ].
	 */
	public static function get_tabs( string $group ): array {

		$page_url = static function ( string $slug ): string {
			return admin_url( 'admin.php?page=' . $slug );
		};

		$groups = [
			'sport-setup' => [
				'sport'    => [ 'label' => __( 'Sport', 'sports-leagues' ), 'url' => $page_url( 'sl-configurator' ) ],
				'stats'    => [ 'label' => __( 'Stats', 'sports-leagues' ), 'url' => $page_url( 'sl-player-stats' ) ],
				'events'   => [ 'label' => __( 'Game Events', 'sports-leagues' ), 'url' => $page_url( 'sports_leagues_event' ) ],
				'standing' => [ 'label' => __( 'Standing Rules', 'sports-leagues' ), 'url' => $page_url( 'sl-standing-settings' ) ],
			],
			// Support stays its own menu item (owner, 5.2).
			'tools'       => [
				'health'   => [ 'label' => __( 'Health', 'sports-leagues' ), 'url' => $page_url( 'sl-toolbox' ) ],
				'database' => [ 'label' => __( 'Database', 'sports-leagues' ), 'url' => $page_url( 'sl-toolbox&tab=database' ) ],
				'cache'    => [ 'label' => __( 'Cache', 'sports-leagues' ), 'url' => $page_url( 'sl-toolbox&tab=cache' ) ],
			],
		];

		/**
		 * Filters the tab row of a merged admin screen.
		 *
		 * @since 0.15.0
		 *
		 * @param array  $tabs  Tab key => [ label, url, pro ].
		 * @param string $group "sport-setup" or "tools".
		 */
		return apply_filters( 'sports-leagues/admin/page_tabs', $groups[ $group ] ?? [], $group );
	}

	/**
	 * Header of a merged screen: its menu name + the tab row over its pages.
	 *
	 * @since 0.15.0
	 *
	 * @param string $group   "sport-setup" or "tools".
	 * @param string $current Current tab key.
	 * @param string $docs    Documentation URL.
	 */
	public static function group_header( string $group, string $current, string $docs = '' ): void {

		$titles = [
			'sport-setup' => __( 'Sport Setup', 'sports-leagues' ),
			'tools'       => __( 'Tools', 'sports-leagues' ),
		];

		$tabs = self::get_tabs( $group );

		self::page_header(
			[
				'title'   => $titles[ $group ] ?? '',
				'docs'    => $docs,
				'tabs'    => count( $tabs ) > 1 ? $tabs : [], // A single tab is no choice: no tab row.
				'current' => $current,
			]
		);
	}

	/**
	 * Print the page header: screen name, optional version, Documentation link,
	 * optional same-window tabs (`?tab=`).
	 *
	 * Call it inside the screen's `<div class="wrap">`. WordPress places admin
	 * notices after the `wp-header-end` line it prints.
	 *
	 * @since 0.15.0
	 *
	 * @param array $args {
	 *     @type string $title       Screen name only (no plugin prefix). Required.
	 *     @type string $docs        Documentation URL on anwp.pro/docs. Empty = no link.
	 *     @type bool   $version     Show the plugin version (Dashboard, Tools > Support only).
	 *     @type array  $tabs        Tab key => label (`?tab=` on $base_url, the first key is the default tab),
	 *                               or tab key => [ label, url, pro ] for a tab that opens another page.
	 *     @type string $current     Current tab key.
	 *     @type string $base_url    Screen URL the tab links are built from.
	 *     @type string $tabs_label  Accessible name of the tab nav.
	 * }
	 */
	public static function page_header( array $args ): void {

		$args = wp_parse_args(
			$args,
			[
				'title'      => '',
				'docs'       => '',
				'version'    => false,
				'tabs'       => [],
				'current'    => '',
				'base_url'   => '',
				'tabs_label' => '',
			]
		);
		?>
		<div class="sl-page-head">
			<h1><?php echo esc_html( $args['title'] ); ?></h1>

			<?php if ( $args['version'] ) : ?>
				<span class="sl-page-head__version">
					<?php
					echo esc_html( Sports_Leagues::VERSION );

					if ( class_exists( 'Sports_Leagues_Premium' ) && defined( 'Sports_Leagues_Premium::VERSION' ) ) {
						/* translators: %s: Sports Leagues Premium version number */
						echo esc_html( ' · ' . sprintf( __( 'Premium %s', 'sports-leagues' ), Sports_Leagues_Premium::VERSION ) );
					}
					?>
				</span>
			<?php endif; ?>

			<?php if ( $args['docs'] ) : ?>
				<a class="sl-page-head__docs" href="<?php echo esc_url( $args['docs'] ); ?>" target="_blank" rel="noopener">
					<span class="dashicons dashicons-editor-help" aria-hidden="true"></span>
					<?php echo esc_html__( 'Documentation', 'sports-leagues' ); ?>
					<span class="screen-reader-text"><?php echo esc_html__( '(opens in a new tab)', 'sports-leagues' ); ?></span>
				</a>
			<?php endif; ?>
		</div>
		<hr class="wp-header-end">
		<?php
		if ( empty( $args['tabs'] ) ) {
			return;
		}

		$default_tab = (string) array_key_first( $args['tabs'] );
		?>
		<nav class="nav-tab-wrapper sl-page-tabs" aria-label="<?php echo esc_attr( $args['tabs_label'] ?: $args['title'] ); ?>">
			<?php
			foreach ( $args['tabs'] as $tab_key => $tab ) :
				$tab_key   = (string) $tab_key;
				$is_active = $tab_key === $args['current'];

				// A tab is a label (same-screen `?tab=` link) or [ label, url, pro ] (link to another page).
				if ( is_array( $tab ) ) {
					$tab_label = $tab['label'] ?? '';
					$tab_url   = $tab['url'] ?? '';
				} else {
					$tab_label = $tab;
					$tab_url   = $tab_key === $default_tab ? $args['base_url'] : add_query_arg( 'tab', $tab_key, $args['base_url'] );
				}
				?>
				<a href="<?php echo esc_url( $tab_url ); ?>"
					class="nav-tab <?php echo esc_attr( $is_active ? 'nav-tab-active' : '' ); ?>"
					<?php echo $is_active ? 'aria-current="page"' : ''; ?>>
					<?php if ( ! empty( $tab['pro'] ) ) : ?>
						<span class="anwpsl-pro-badge"><span><?php echo esc_html_x( 'PRO', 'premium badge', 'sports-leagues' ); ?></span></span>
					<?php endif; ?>
					<?php echo esc_html( $tab_label ); ?>
				</a>
				<?php
			endforeach;
			?>
		</nav>
		<?php
	}

	/**
	 * Path data of the SL icon set, name => `d` (board 1b: 24px grid, 1.5px line, no fill).
	 * One file for PHP views and the Vue `SlIcon` component.
	 *
	 * @since 0.15.0
	 *
	 * @return array
	 */
	public static function get_icon_paths(): array {
		static $paths = null;

		if ( null === $paths ) {
			$json  = file_get_contents( Sports_Leagues::dir( 'admin/data/icons.json' ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
			$paths = json_decode( (string) $json, true );
			$paths = is_array( $paths ) ? $paths : [];
		}

		return $paths;
	}

	/**
	 * SVG markup of one SL icon, in `currentColor`. An unknown name gives the empty ring (`todo`).
	 *
	 * @since 0.15.0
	 *
	 * @param string $name Icon name or stored sport slug.
	 * @param int    $size Width and height in px.
	 *
	 * @return string Escaped SVG markup.
	 */
	public static function icon( string $name, int $size = 24 ): string {
		$paths = self::get_icon_paths();
		$path  = $paths[ $name ] ?? ( $paths['todo'] ?? '' );

		return sprintf(
			'<svg class="sl-icon" width="%1$d" height="%1$d" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="%2$s"/></svg>',
			absint( $size ),
			esc_attr( $path )
		);
	}

	/**
	 * The live chip: the one mark for "this game is live" in wp-admin ( Games list, Dashboard ). Red while the
	 * game is played, amber on a break; its text is the live status ( "Q3", "Half-time" ).
	 *
	 * @since 0.15.0
	 *
	 * @param array  $live A game of Sports_Leagues_Game::get_admin_live_games().
	 * @param string $url  Live Desk link, '' for a chip that isn't a link.
	 *
	 * @return string Escaped HTML.
	 */
	public static function live_chip( array $live, string $url = '' ): string {
		$text  = '' === (string) ( $live['chip'] ?? '' ) ? _x( 'Live', 'live chip without a period or clock', 'sports-leagues' ) : (string) $live['chip'];
		$class = 'sl-livec' . ( 'break' === ( $live['state'] ?? '' ) ? ' is-break' : '' );
		$inner = '<span class="sl-livec__dot" aria-hidden="true"></span>' . esc_html( $text );

		/* translators: %s: name of the user reporting the game live */
		$title = '' === (string) ( $live['reporter'] ?? '' ) ? '' : sprintf( ' title="%s"', esc_attr( sprintf( __( 'Reported by %s', 'sports-leagues' ), $live['reporter'] ) ) );

		if ( '' === $url ) {
			return sprintf( '<span class="%1$s"%2$s>%3$s</span>', esc_attr( $class ), $title, $inner );
		}

		/* translators: %s: live status of a game, e.g. "Q3" or "Half-time" */
		$label = sprintf( __( 'Open the Live Desk: %s', 'sports-leagues' ), $text );

		return sprintf( '<a class="%1$s" href="%2$s"%3$s aria-label="%4$s">%5$s</a>', esc_attr( $class ), esc_url( $url ), $title, esc_attr( $label ), $inner );
	}
}
