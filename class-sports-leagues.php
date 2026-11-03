<?php
/**
 * Sports Leagues :: Main Class
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

/**
 * Autoloads files with classes when needed.
 *
 * Note: Shortcode classes are loaded explicitly via load_shortcodes(),
 * not via this autoloader. This keeps shortcode loading reliable and debuggable.
 *
 * @since  0.1.0
 *
 * @param  string $class_name Name of the class being requested.
 */
function sports_leagues_autoload_classes( $class_name ) {

	// If our class doesn't have our prefix, don't load it.
	if ( 0 !== strpos( $class_name, 'Sports_Leagues_' ) ) {
		return;
	}

	// Set up our filename.
	$filename = strtolower( str_replace( '_', '-', substr( $class_name, strlen( 'Sports_Leagues_' ) ) ) );

	Sports_Leagues::include_file( 'includes/class-sports-leagues-' . $filename );
}

spl_autoload_register( 'sports_leagues_autoload_classes' );

/**
 * Main initiation class.
 *
 * @property-read Sports_Leagues_Assets       $assets
 * @property-read Sports_Leagues_Blocks       $blocks
 * @property-read Sports_Leagues_Cache        $cache
 * @property-read Sports_Leagues_Config       $config
 * @property-read Sports_Leagues_Customizer   $customizer
 * @property-read Sports_Leagues_Data         $data
 * @property-read Sports_Leagues_Game         $game
 * @property-read Sports_Leagues_Helper       $helper
 * @property-read Sports_Leagues_Event        $event
 * @property-read Sports_Leagues_League       $league
 * @property-read Sports_Leagues_Options      $options
 * @property-read Sports_Leagues_Player       $player
 * @property-read Sports_Leagues_Player_Stats $player_stats
 * @property-read Sports_Leagues_Official     $official
 * @property-read Sports_Leagues_Staff        $staff
 * @property-read Sports_Leagues_Season       $season
 * @property-read Sports_Leagues_Standing     $standing
 * @property-read Sports_Leagues_Team         $team
 * @property-read Sports_Leagues_Template     $template
 * @property-read Sports_Leagues_Text         $text
 * @property-read Sports_Leagues_Tournament   $tournament
 * @property-read Sports_Leagues_Venue        $venue
 * @property-read string                      $path     Path of plugin directory
 *
 * @since  0.1.0
 */
final class Sports_Leagues { // phpcs:ignore

	/**
	 * Current version.
	 *
	 * @var    string
	 * @since  0.1.0
	 */
	const VERSION = '0.14.3';

	/**
	 * Current DB structure version.
	 *
	 * @var    int
	 * @since  0.1.0
	 */
	const DB_VERSION = 10;

	/**
	 * Menu Icon.
	 *
	 * @var    string
	 * @since  0.1.0
	 */
	const SVG_CUP = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAuNDc5IDEuMDY0IDE5LjA5OSAxOC45MzYiPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik02IDE5SDV2MWgxMHYtMWgtMXYtMWgtMS4xMzVhNy4xNjQgNy4xNjQgMCAwIDEtLjc2NS0xLjUgMTAuMTkgMTAuMTkgMCAwIDEtLjU1My0yLjQ3MWMxLjc4LS42MzkgMy4xMjMtMi4zNDcgMy4zOTEtNC40MzcgMS40NjctLjgyOCAzLjIyMi0yLjA2NyAzLjkwNi0zLjMwNS45OC0xLjY1Ny45OC0zLjMxNCAwLTQuMTQzLS45NTUtLjgwNy0yLjg0MS0uODI4LTMuODQ0LjcwM1YxLjA2NEg1LjAxNnYxLjcxOWMtMS4wMTQtMS40NjYtMi44Ni0xLjQzNC0zLjgwMS0uNjM5LS45ODEuODI5LS45ODEgMi40ODYgMCA0LjE0My42NzQgMS4yMjEgMi4zODkgMi40NDEgMy44NDIgMy4yNjguMjU3IDIuMTA3IDEuNjA2IDMuODMxIDMuMzk2IDQuNDc0QTEwLjE5IDEwLjE5IDAgMCAxIDcuOSAxNi41YTcuMTY0IDcuMTY0IDAgMCAxLS43NjUgMS41SDZ2MXoiLz48L3N2Zz4=';
	const SVG_VS  = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJmaWxsOm5vbmUiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGRlZnM+PGNsaXBQYXRoIGlkPSJhIj48cGF0aCBkPSJNMCAwaDIwdjIwSDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI2EpIj48cGF0aCBkPSJNNi42NjcgMXMyLjg1NyAyLjEyNSA2LjY2NiAyLjEyNUMxMy4zMzMgMTQuODEyIDYuNjY3IDE4IDYuNjY3IDE4UzAgMTQuODEyIDAgMy4xMjVDMy44MSAzLjEyNSA2LjY2NyAxIDYuNjY3IDF6Ii8+PHBhdGggZD0iTTEzLjMzMyAxUzE2LjE5IDMuMTI1IDIwIDMuMTI1QzIwIDE0LjgxMiAxMy4zMzMgMTggMTMuMzMzIDE4UzYuNjY3IDE0LjgxMiA2LjY2NyAzLjEyNUMxMC40NzYgMy4xMjUgMTMuMzMzIDEgMTMuMzMzIDF6IiBmaWxsLW9wYWNpdHk9Ii40Ii8+PC9nPjwvc3ZnPg==';
	const SVG_SL  = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNy4wMzkyMiA1LjE4NkM3LjY4MzIyIDUuMTg2IDguMjMzODkgNS4yNzkzNCA4LjY5MTIyIDUuNDY2QzkuMTQ4NTYgNS42NDMzNCA5LjU5MTg5IDUuOTIzMzQgMTAuMDIxMiA2LjMwNkw5LjI5MzIyIDcuMTE4QzguOTI5MjIgNi44Mjg2NyA4LjU2OTg5IDYuNjE4NjcgOC4yMTUyMiA2LjQ4OEM3Ljg2OTg5IDYuMzQ4IDcuNDk2NTYgNi4yNzggNy4wOTUyMiA2LjI3OEM2LjU5MTIyIDYuMjc4IDYuMTc1ODkgNi4zOTQ2NyA1Ljg0OTIyIDYuNjI4QzUuNTIyNTYgNi44NjEzNCA1LjM1OTIyIDcuMjAyIDUuMzU5MjIgNy42NUM1LjM1OTIyIDcuOTMgNS40MTUyMiA4LjE2OCA1LjUyNzIyIDguMzY0QzUuNjM5MjIgOC41NTA2NyA1Ljg0NDU2IDguNzIzMzQgNi4xNDMyMiA4Ljg4MkM2LjQ1MTIyIDkuMDQwNjcgNi44OTQ1NiA5LjIwODY3IDcuNDczMjIgOS4zODZDOC4wNzk4OSA5LjU3MjY3IDguNTgzODkgOS43NzMzNCA4Ljk4NTIyIDkuOTg4MDFDOS4zODY1NiAxMC4yMDI3IDkuNzA4NTYgMTAuNTAxMyA5Ljk1MTIyIDEwLjg4NEMxMC4yMDMyIDExLjI1NzMgMTAuMzI5MiAxMS43MzMzIDEwLjMyOTIgMTIuMzEyQzEwLjMyOTIgMTIuODcyIDEwLjE4OTIgMTMuMzY2NyA5LjkwOTIyIDEzLjc5NkM5LjYzODU2IDE0LjIyNTMgOS4yNDE4OSAxNC41NjEzIDguNzE5MjIgMTQuODA0QzguMjA1ODkgMTUuMDQ2NyA3LjU5NDU2IDE1LjE2OCA2Ljg4NTIyIDE1LjE2OEM1LjU1MDU2IDE1LjE2OCA0LjQ1ODU2IDE0Ljc1MjcgMy42MDkyMiAxMy45MjJMNC4zMzcyMiAxMy4xMUM0LjcyOTIyIDEzLjQyNzMgNS4xMjU4OSAxMy42NyA1LjUyNzIyIDEzLjgzOEM1LjkyODU2IDEzLjk5NjcgNi4zNzY1NiAxNC4wNzYgNi44NzEyMiAxNC4wNzZDNy40Njg1NiAxNC4wNzYgNy45NjMyMiAxMy45MzEzIDguMzU1MjIgMTMuNjQyQzguNzQ3MjIgMTMuMzQzMyA4Ljk0MzIyIDEyLjkxNCA4Ljk0MzIyIDEyLjM1NEM4Ljk0MzIyIDEyLjAzNjcgOC44ODI1NiAxMS43NzUzIDguNzYxMjIgMTEuNTdDOC42Mzk4OSAxMS4zNTUzIDguNDI5ODkgMTEuMTY0IDguMTMxMjIgMTAuOTk2QzcuODQxODkgMTAuODI4IDcuNDE3MjIgMTAuNjYgNi44NTcyMiAxMC40OTJDNS44Njc4OSAxMC4xOTMzIDUuMTQ0NTYgOS44MzQgNC42ODcyMiA5LjQxNEM0LjIyOTg5IDguOTk0IDQuMDAxMjIgOC40MjQ2NyA0LjAwMTIyIDcuNzA2QzQuMDAxMjIgNy4yMjA2NyA0LjEyNzIyIDYuNzg2NjcgNC4zNzkyMiA2LjQwNEM0LjY0MDU2IDYuMDIxMzQgNC45OTk4OSA1LjcyMjY3IDUuNDU3MjIgNS41MDhDNS45MjM4OSA1LjI5MzM0IDYuNDUxMjIgNS4xODYgNy4wMzkyMiA1LjE4NloiIGZpbGw9ImJsYWNrIi8+PHBhdGggZD0iTTEzLjA1ODEgNS4zNTRWMTMuODM4SDE3LjAyMDFMMTYuODY2MSAxNUgxMS43MjgxVjUuMzU0SDEzLjA1ODFaIiBmaWxsPSJibGFjayIvPjxwYXRoIGQ9Ik0wIC04Ljc0MjI4ZS0wN0wyMCAwTDIwIDFMLTQuMzcxMTRlLTA4IDAuOTk5OTk5TDAgLTguNzQyMjhlLTA3WiIgZmlsbD0iYmxhY2siLz48cGF0aCBkPSJNMCAxOUwyMCAxOUwyMCAyMEwtNC4zNzExNGUtMDggMjBMMCAxOVoiIGZpbGw9ImJsYWNrIi8+PHBhdGggZD0iTTIwIDBMMjAgMjBMMTkgMjBMMTkgLTguNzQyMjllLTA4TDIwIDBaIiBmaWxsPSJibGFjayIvPjxwYXRoIGQ9Ik0xIDBMMSAyMEwtMS43ODgxNGUtMDYgMjBMOS4xMzk5MWUtMDcgLTguNzQyMjllLTA4TDEgMFoiIGZpbGw9ImJsYWNrIi8+PC9zdmc+';

	/**
	 * URL of plugin directory.
	 *
	 * @var    string
	 * @since  0.1.0
	 */
	protected $url = '';

	/**
	 * Path of plugin directory.
	 *
	 * @var    string
	 * @since  0.1.0
	 */
	protected $path = '';

	/**
	 * Plugin basename.
	 *
	 * @var    string
	 * @since  0.1.0
	 */
	protected $basename = '';

	/**
	 * Instance of AnWPFL_Customizer
	 *
	 * @since 0.11.0
	 * @var Sports_Leagues_Customizer
	 */
	protected $customizer;

	/**
	 * Singleton instance of plugin.
	 *
	 * @var    Sports_Leagues
	 * @since  0.1.0
	 */
	protected static $single_instance = null;

	/**
	 * Instance of Sports_Leagues_Team
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Team
	 */
	protected $team;

	/**
	 * Instance of Sports_Leagues_Game
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Game
	 */
	protected $game;

	/**
	 * Instance of Sports_Leagues_Helper
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Helper
	 */
	protected $helper;

	/**
	 * Instance of Sports_Leagues_Tournament
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Tournament
	 */
	protected $tournament;

	/**
	 * Instance of Sports_Leagues_League
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_League
	 */
	protected $league;

	/**
	 * Instance of Sports_Leagues_Season
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Season
	 */
	protected $season;

	/**
	 * Instance of Sports_Leagues_Options
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Options
	 */
	protected $options;

	/**
	 * Instance of Sports_Leagues_Config
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Config
	 */
	protected $config;

	/**
	 * Instance of Sports_Leagues_Cache
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Cache
	 */
	protected $cache;

	/**
	 * Instance of Sports_Leagues_Venue
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Venue
	 */
	protected $venue;

	/**
	 * Instance of Sports_Leagues_Player
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Player
	 */
	protected $player;

	/**
	 * Instance of Sports_Leagues_Event
	 *
	 * @since 0.5.15
	 * @var Sports_Leagues_Event
	 */
	protected $event;

	/**
	 * Instance of Sports_Leagues_Player_Stats
	 *
	 * @since 0.5.18
	 * @var Sports_Leagues_Player_Stats
	 */
	protected $player_stats;

	/**
	 * Instance of Sports_Leagues_Official
	 *
	 * @since 0.5.13
	 * @var Sports_Leagues_Official
	 */
	protected $official;

	/**
	 * Instance of Sports_Leagues_Staff
	 *
	 * @since 0.5.14
	 * @var Sports_Leagues_Staff
	 */
	protected $staff;

	/**
	 * Instance of Sports_Leagues_Text
	 *
	 * @since 0.5.14
	 * @var Sports_Leagues_Text
	 */
	protected $text;

	/**
	 * Instance of Sports_Leagues_Data
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Data
	 */
	protected $data;

	/**
	 * Instance of Sports_Leagues_Template
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Template
	 */
	protected $template;

	/**
	 * Instance of Sports_Leagues_Standing
	 *
	 * @since 0.1.0
	 * @var Sports_Leagues_Standing
	 */
	protected $standing;

	/**
	 * Instance of Sports_Leagues_Blocks
	 *
	 * @var Sports_Leagues_Blocks
	 */
	protected $blocks;

	/**
	 * Instance of Sports_Leagues_Assets
	 */
	protected Sports_Leagues_Assets $assets;

	/**
	 * Plugin Post Types
	 *
	 * @since 0.1.0
	 * @var array
	 */
	protected $plugin_post_types = [];

	/**
	 * Creates or returns an instance of this class.
	 *
	 * @since   0.1.0
	 * @return  Sports_Leagues A single instance of this class.
	 */
	public static function get_instance() {

		if ( null === self::$single_instance ) {
			self::$single_instance = new self();
		}

		return self::$single_instance;
	}

	/**
	 * Sets up our plugin.
	 *
	 * @since  0.1.0
	 */
	protected function __construct() {
		$this->basename = plugin_basename( self::dir( 'sports-leagues.php' ) );
		$this->url      = plugin_dir_url( __FILE__ );
		$this->path     = plugin_dir_path( __FILE__ );

		/**
		 * Set available plugin post types.
		 *
		 * @param array $array List of plugin pages to load styles.
		 *
		 * @since 0.1.0
		 */
		$this->plugin_post_types = apply_filters(
			'sports-leagues/config/plugin_post_types',
			[
				'sl_player',
				'sl_venue',
				'sl_team',
				'sl_tournament',
				'sl_standing',
				'sl_game',
				'sl_official',
				'sl_staff',
			]
		);
	}

	/**
	 * Attach other plugin classes to the base plugin class.
	 *
	 * @since  0.1.0
	 */
	public function plugin_classes() {

		// Options
		$this->options      = new Sports_Leagues_Options( $this );
		$this->config       = new Sports_Leagues_Config( $this );
		$this->event        = new Sports_Leagues_Event( $this );
		$this->player_stats = new Sports_Leagues_Player_Stats( $this );
		$this->text         = new Sports_Leagues_Text( $this );

		// Taxonomies
		$this->league = new Sports_Leagues_League( $this );
		$this->season = new Sports_Leagues_Season( $this );

		// CPT
		$this->tournament = new Sports_Leagues_Tournament( $this );
		$this->player     = new Sports_Leagues_Player( $this );
		$this->team       = new Sports_Leagues_Team( $this );
		$this->venue      = new Sports_Leagues_Venue( $this );
		$this->standing   = new Sports_Leagues_Standing( $this );
		$this->game       = new Sports_Leagues_Game( $this );
		$this->official   = new Sports_Leagues_Official( $this );
		$this->staff      = new Sports_Leagues_Staff( $this );

		// Others
		$this->assets     = new Sports_Leagues_Assets( $this );
		$this->data       = new Sports_Leagues_Data( $this );
		$this->template   = new Sports_Leagues_Template( $this );
		$this->helper     = new Sports_Leagues_Helper( $this );
		$this->cache      = new Sports_Leagues_Cache( $this );
		$this->customizer = new Sports_Leagues_Customizer( $this );
		$this->blocks     = new Sports_Leagues_Blocks( $this );

		new Sports_Leagues_Upgrade( $this );

		// Load shortcodes.
		$this->load_shortcodes();
	}

	/**
	 * Load all shortcode classes.
	 *
	 * Load shortcode base classes early.
	 *
	 * Called during plugins_loaded to ensure base classes are available
	 * for premium plugins that extend them on init hook.
	 *
	 * @since 0.14.1
	 */
	protected function load_shortcode_base_classes(): void {
		$dir = self::dir( 'includes/shortcodes/' );

		// Load base infrastructure (order matters).
		// These must be available before premium plugins load their shortcodes.
		require_once $dir . 'class-sports-leagues-shortcode-base.php';
		require_once $dir . 'class-sports-leagues-shortcode-field-renderer.php';
		require_once $dir . 'class-sports-leagues-shortcode.php';
	}

	/**
	 * Load and instantiate all shortcodes.
	 *
	 * Uses explicit require_once for reliability - no autoloader magic.
	 * Clear, debuggable loading with centralized instantiation.
	 *
	 * Note: Base classes are loaded earlier in load_shortcode_base_classes().
	 *
	 * @since 0.14.1
	 */
	protected function load_shortcodes(): void {
		$dir = self::dir( 'includes/shortcodes/' );

		// Instantiate main shortcode controller (TinyMCE, REST API).
		new Sports_Leagues_Shortcode();

		// Load and instantiate each shortcode from definitions.
		foreach ( $this->get_shortcode_definitions() as $key => $def ) {
			$file      = $def['file'] ?? '';
			$classname = $def['class'] ?? '';

			if ( empty( $file ) || empty( $classname ) ) {
				continue;
			}

			// Support both relative (to $dir) and absolute paths.
			$filepath = str_contains( $file, '/' ) ? $file : $dir . $file;

			if ( ! file_exists( $filepath ) ) {
				continue;
			}

			require_once $filepath;

			// Instantiate if class exists (use false to skip autoloader).
			if ( class_exists( $classname, false ) ) {
				new $classname();
			}
		}
	}

	/**
	 * Get core shortcode definitions.
	 *
	 * Single source of truth for shortcode loading and UI options.
	 *
	 * @since 0.14.1
	 *
	 * @return array Shortcode definitions with file, class, and label.
	 */
	protected function get_shortcode_definitions(): array {
		return [
			'standing' => [
				'file'  => 'class-sports-leagues-shortcode-standing.php',
				'class' => 'Sports_Leagues_Shortcode_Standing',
				'label' => __( 'Standing Table', 'sports-leagues' ),
			],
			'teams' => [
				'file'  => 'class-sports-leagues-shortcode-teams.php',
				'class' => 'Sports_Leagues_Shortcode_Teams',
				'label' => __( 'Teams', 'sports-leagues' ),
			],
			'tournament-header' => [
				'file'  => 'class-sports-leagues-shortcode-tournament-header.php',
				'class' => 'Sports_Leagues_Shortcode_Tournament_Header',
				'label' => __( 'Tournament Header', 'sports-leagues' ),
			],
			'tournament-list' => [
				'file'  => 'class-sports-leagues-shortcode-tournament-list.php',
				'class' => 'Sports_Leagues_Shortcode_Tournament_List',
				'label' => __( 'Tournament List', 'sports-leagues' ),
			],
			'games' => [
				'file'  => 'class-sports-leagues-shortcode-games.php',
				'class' => 'Sports_Leagues_Shortcode_Games',
				'label' => __( 'Games', 'sports-leagues' ),
			],
			'players-stats' => [
				'file'  => 'class-sports-leagues-shortcode-players-stats.php',
				'class' => 'Sports_Leagues_Shortcode_Players_Stats',
				'label' => __( 'Players Stats', 'sports-leagues' ),
			],
			'roster' => [
				'file'  => 'class-sports-leagues-shortcode-roster.php',
				'class' => 'Sports_Leagues_Shortcode_Roster',
				'label' => __( 'Roster', 'sports-leagues' ),
			],
			'preview' => [
				'file'  => 'class-sports-leagues-shortcode-preview.php',
				'class' => 'Sports_Leagues_Shortcode_Preview',
				'label' => '', // Internal use, not shown in dropdown.
			],
		];
	}

	/**
	 * Get shortcode options for UI dropdowns.
	 *
	 * Returns key => label pairs for the shortcode builder dropdown.
	 * Uses definitions as single source of truth.
	 *
	 * @since 0.14.1
	 *
	 * @return array Shortcode key => label pairs.
	 */
	public function get_shortcode_options(): array {
		$options = [];

		foreach ( $this->get_shortcode_definitions() as $key => $def ) {
			// Skip shortcodes without labels (internal use).
			if ( ! empty( $def['label'] ) ) {
				$options[ $key ] = $def['label'];
			}
		}

		asort( $options );

		return $options;
	}

	/**
	 * Add hooks and filters.
	 * Priority needs to be
	 * < 10 for CPT_Core,
	 * < 5 for Taxonomy_Core,
	 * and 0 for Widgets because widgets_init runs at init priority 1.
	 *
	 * @since  0.1.0
	 */
	public function hooks() {

		// Load shortcode base classes early so premium plugins can extend them.
		// Runs on plugins_loaded (this method is called from plugins_loaded hook).
		$this->load_shortcode_base_classes();

		// Initialize plugin
		add_action( 'init', [ $this, 'init' ], 0 );

		// Initialize widgets
		add_action( 'widgets_init', [ $this, 'register_widgets' ], 0 );

		/**
		 * Register menu pages
		 *
		 * @since 0.1.0
		 */
		add_action( 'admin_menu', [ $this, 'register_menus' ], 5 );
		add_action( 'admin_menu', [ $this, 'register_entity_menus' ], 5 );
		add_action( 'admin_menu', [ $this, 'register_alt_menus' ], 11 );

		// Fix submenu highlighting for custom parent menus.
		add_filter( 'submenu_file', [ $this, 'fix_submenu_highlight' ] );
		add_filter( 'parent_file', [ $this, 'fix_parent_highlight' ] );

		/**
		 * Add body classes
		 *
		 * @since 0.1.0
		 */
		add_filter( 'body_class', [ $this, 'add_body_classes' ] );

		/**
		 * Filters the retrieved excerpt.
		 *
		 * @since 0.1.0
		 */
		add_filter( 'get_the_excerpt', [ $this, 'get_the_excerpt' ], 5, 2 );

		/**
		 * Renders notice if CMB2 not installed.
		 *
		 * @since 0.1.0
		 */
		add_action( 'admin_notices', [ $this, 'notice_cmb_not_installed' ] );

		add_action( 'admin_notices', [ $this, 'notice_data_migration_required' ] );

		/**
		 * Add plugin meta links.
		 *
		 * @since 0.1.0
		 */
		add_filter( 'plugin_row_meta', [ $this, 'add_plugin_meta_links' ], 10, 2 );

		/**
		 * Hide thumbnail image on plugin pages
		 *
		 * @since 0.1.0
		 */
		add_filter( 'post_thumbnail_html', [ $this, 'filter_post_thumbnail' ], 10, 2 );

		/**
		 * Remove empty <p> tags around shortcodes.
		 *
		 * @since 0.5.3
		 */
		add_filter( 'the_content', [ $this, 'shortcode_empty_paragraph_fix' ], 10 );

		/**
		 * Add redirect to premium page.
		 *
		 * @since 0.5.8
		 */
		add_action( 'admin_init', [ $this, 'docs_page_redirect' ] );

		/**
		 * Fix Divi content duplication
		 *
		 * @since 0.6.2
		 */
		add_filter( 'et_first_image_use_custom_content', [ $this, 'fix_divi_duplicate_content' ], 20, 3 );

		/**
		 * Add modal wrappers
		 *
		 * @since 0.12.4
		 */
		add_action( 'wp_footer', [ $this, 'add_modal_wrappers' ], 99 );

		add_action( 'admin_notices', [ $this, 'display_admin_pre_remove_notice' ] );
		add_action( 'pre_delete_term', [ $this, 'maybe_prevent_delete_term' ], 10, 2 );
		add_filter( 'pre_delete_post', [ $this, 'maybe_prevent_delete_tournament' ], 10, 2 );
		add_filter( 'pre_trash_post', [ $this, 'maybe_prevent_delete_tournament' ], 10, 2 );

		/**
		 * Don't expose the users who created plugin posts (oEmbed, feeds, users sitemap, REST users list + single user).
		 *
		 * @since 0.14.3
		 */
		add_filter( 'oembed_response_data', [ $this, 'hide_oembed_author' ], 10, 2 );
		add_filter( 'wp_sitemaps_users_query_args', [ $this, 'exclude_plugin_authors' ] );
		add_filter( 'rest_user_query', [ $this, 'exclude_plugin_authors_rest' ] );
		add_filter( 'rest_request_before_callbacks', [ $this, 'hide_plugin_author_rest_item' ], 10, 3 );
		add_filter( 'the_author', [ $this, 'hide_feed_author' ] );
	}

	/**
	 * Check the possibility to delete Tournament
	 *
	 * @param WP_Post|false|null $delete Whether to go forward with deletion.
	 * @param WP_Post            $post   Post object.
	 *
	 * @since 0.13.0
	 */
	public function maybe_prevent_delete_tournament( $delete, $post ) {

		if ( ! empty( $post->post_type ) && 'sl_tournament' === $post->post_type ) {

			$games = sports_leagues()->game->get_games_extended(
				[
					'tournament_id' => $post->ID,
				],
				'ids'
			);

			$stage_games = sports_leagues()->game->get_games_extended(
				[
					'stage_id' => $post->ID,
				],
				'ids'
			);

			if ( count( $games ) || count( $stage_games ) ) {
				set_transient( 'anwp-admin-pre-remove-warning', esc_html__( 'It is prohibited to delete a Tournament with Games. First, remove the attached Games.', 'sports-leagues' ), 10 );

				return $post->ID;
			}
		}

		return $delete;
	}

	/**
	 * Check the possibility to delete Season or League
	 *
	 * @param int    $term_id     Term ID.
	 * @param string $taxonomy Taxonomy name.
	 *
	 * @since 0.13.0
	 */
	public function maybe_prevent_delete_term( int $term_id, string $taxonomy ) {

		if ( in_array( $taxonomy, [ 'sl_season', 'sl_league' ], true ) ) {

			$posts = get_posts(
				[
					'post_type'      => 'sl_tournament',
					'posts_per_page' => - 1,
					'post_status'    => [ 'publish', 'sl-hidden' ],
					'tax_query'      => [
						[
							'taxonomy' => $taxonomy,
							'field'    => 'id',
							'terms'    => $term_id,
						],
					],
				]
			);

			if ( count( $posts ) ) {
				set_transient( 'anwp-admin-pre-remove-warning', esc_html__( 'It is prohibited to delete a League or a Season that has Competitions linked to it.', 'sports-leagues' ), 10 );
				wp_die();
			}
		}
	}

	/**
	 * Display pre-remove warning message
	 *
	 * @since 0.13.0
	 */
	public function display_admin_pre_remove_notice() {

		if ( get_transient( 'anwp-admin-pre-remove-warning' ) ) :
			?>
			<div class="notice notice-error is-dismissible notice-alt anwp-visible-after-header">
				<p><?php echo esc_html( get_transient( 'anwp-admin-pre-remove-warning' ) ); ?></p>
			</div>
			<?php
			delete_transient( 'anwp-admin-pre-remove-warning' );
		endif;
	}

	/**
	 * Fix duplicate content on Divi sometimes.
	 *
	 * @param         $bool
	 * @param         $content
	 * @param WP_Post $post
	 *
	 * @return bool|string
	 * @since 0.6.2
	 */
	public function fix_divi_duplicate_content( $bool, $content, $post ) {

		if ( in_array( $post->post_type, $this->plugin_post_types, true ) ) {
			return '';
		}

		return $bool;
	}

	/**
	 * Replace the post author in oEmbed data of plugin posts with the site name.
	 * Same values WP uses for a post without an author.
	 *
	 * @param array   $data The response data.
	 * @param WP_Post $post The post object.
	 *
	 * @return array
	 * @since 0.14.3
	 */
	public function hide_oembed_author( $data, $post ) {

		if ( in_array( $post->post_type, $this->plugin_post_types, true ) ) {
			$data['author_name'] = get_bloginfo( 'name' );
			$data['author_url']  = get_home_url();
		}

		return $data;
	}

	/**
	 * Don't count plugin posts when listing authors (users sitemap).
	 *
	 * An empty "has_published_posts" means "all users" in WP_User_Query,
	 * so a list left with plugin post types only matches nobody.
	 *
	 * @param array $args WP_User_Query arguments.
	 *
	 * @return array
	 * @since 0.14.3
	 */
	public function exclude_plugin_authors( $args ) {

		if ( empty( $args['has_published_posts'] ) || ! is_array( $args['has_published_posts'] ) ) {
			return $args;
		}

		$args['has_published_posts'] = array_values( array_diff( $args['has_published_posts'], $this->plugin_post_types ) );

		if ( empty( $args['has_published_posts'] ) ) {
			$args['include'] = [ 0 ];
		}

		return $args;
	}

	/**
	 * Don't count plugin posts in the public REST users list (/wp/v2/users).
	 * Users who can list users get the full list.
	 *
	 * @param array $args WP_User_Query arguments.
	 *
	 * @return array
	 * @since 0.14.3
	 */
	public function exclude_plugin_authors_rest( $args ) {

		if ( current_user_can( 'list_users' ) ) {
			return $args;
		}

		return $this->exclude_plugin_authors( $args );
	}

	/**
	 * Don't let plugin posts make a user public in the REST single-user endpoint (/wp/v2/users/<id>).
	 *
	 * WP core shows a user to anyone who has a published post in a REST post type (sl_tournament is one).
	 * Recount without the plugin post types and return core's own "cannot view" error when nothing is left.
	 * Runs before the endpoint's permission check; unknown users fall through to core's 404.
	 *
	 * @param WP_REST_Response|WP_HTTP_Response|WP_Error|mixed $response Result to send to the client.
	 * @param array                                            $handler  Route handler used for the request.
	 * @param WP_REST_Request                                  $request  Request used to generate the response.
	 *
	 * @return WP_REST_Response|WP_HTTP_Response|WP_Error|mixed
	 * @since 0.14.3
	 */
	public function hide_plugin_author_rest_item( $response, $handler, $request ) {

		$callback = $handler['callback'] ?? null;

		if ( is_wp_error( $response ) || ! is_array( $callback ) || ! ( $callback[0] instanceof WP_REST_Users_Controller ) || 'get_item' !== ( $callback[1] ?? '' ) ) {
			return $response;
		}

		$user_id = absint( $request['id'] );

		if ( ! $user_id || ! get_userdata( $user_id ) || get_current_user_id() === $user_id || current_user_can( 'list_users' ) || current_user_can( 'edit_user', $user_id ) ) {
			return $response;
		}

		$types = array_values( array_diff( get_post_types( [ 'show_in_rest' => true ], 'names' ), $this->plugin_post_types ) );

		if ( ! empty( $types ) && count_user_posts( $user_id, $types ) ) {
			return $response;
		}

		return new WP_Error(
			'rest_user_cannot_view',
			__( 'Sorry, you are not allowed to list users.' ), // phpcs:ignore WordPress.WP.I18n.MissingArgDomain -- WP core's own message for this case, translated by core.
			[ 'status' => rest_authorization_required_code() ]
		);
	}

	/**
	 * Show the site name as the author of plugin posts in feeds (<dc:creator>).
	 *
	 * @param string|null $display_name The author's display name.
	 *
	 * @return string|null
	 * @since 0.14.3
	 */
	public function hide_feed_author( $display_name ) {

		if ( is_feed() && in_array( get_post_type(), $this->plugin_post_types, true ) ) {
			return get_bloginfo( 'name' );
		}

		return $display_name;
	}

	/**
	 * Filters the content to remove any extra paragraph or break tags
	 * caused by shortcodes.
	 *
	 * @param string $content String of HTML content.
	 *
	 * @return string $content Amended string of HTML content.
	 * @since 0.5.6
	 *
	 */
	public function shortcode_empty_paragraph_fix( $content ) {

		if ( apply_filters( 'sports-leagues/config/disable_shortcode_empty_paragraph_fix', false ) ) {
			return $content;
		}

		$array = [
			'<p>['    => '[',
			']</p>'   => ']',
			']<br />' => ']',
		];

		return strtr( $content, $array );
	}

	/**
	 * Add body classes.
	 *
	 * @param array $classes
	 *
	 * @return array
	 * @since 0.1.0
	 */
	public function add_body_classes( $classes ) {
		global $is_IE;

		// If it's IE, add a class.
		if ( $is_IE ) {
			$classes[] = 'ie';
		}

		if ( 'no' !== Sports_Leagues_Customizer::get_value( 'general', 'hide_post_titles' ) ) {
			$classes[] = 'anwp-hide-titles';
		}

		$classes[] = 'theme--' . wp_get_theme()->get_template();

		// ANWP-CSS v2.0.0 scope class - boosts specificity of spacing/display/text-align utilities (0,2,0) to beat theme selectors like .entry-content p (0,1,1).
		if ( ! in_array( 'anwp-css-body', $classes, true ) ) {
			$classes[] = 'anwp-css-body';
		}

		return $classes;
	}

	/**
	 * Hide post thumbnail at the post top.
	 * @param $html
	 *
	 * @return string
	 */
	public function filter_post_thumbnail( $html ) {

		if ( ! is_main_query() || ! is_singular( [ 'sl_player', 'sl_official', 'sl_staff', 'sl_team', 'sl_tournament', 'sl_venue' ] ) ) {
			return $html;
		}

		/**
		 * Disable this filter for supported themes.
		 *
		 * @since 0.1.0
		 *
		 * @param bool
		 */
		$disable_theme_thumb = apply_filters( 'sports-leagues/config/disable_theme_thumb', true );

		return $disable_theme_thumb ? '' : $html;
	}

	/**
	 * Renders notice if CMB2 not installed.
	 *
	 * @since 0.1.0
	 */
	public function notice_cmb_not_installed() {

		if ( defined( 'CMB2_LOADED' ) ) {
			return;
		}

		if ( ! current_user_can( 'install_plugins' ) ) {
			return;
		}

		// phpcs:ignore WordPress.Security.NonceVerification
		if ( isset( $_GET['action'] ) && 'install-plugin' === $_GET['action'] ) {
			return;
		}

		// Check CMB2 installed
		if ( ! function_exists( 'get_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}

		$all_plugins      = get_plugins();
		$plugin_installed = isset( $all_plugins['cmb2/init.php'] );
		?>
		<div class="notice anwp-sl-cmb2-notice">
			<img src="<?php echo esc_url( self::url( 'admin/img/sl-icon.png' ) ); ?>" alt="">
			<img src="<?php echo esc_url( self::url( 'admin/img/cmb2-icon.png' ) ); ?>" alt="">
			<h3>Please install and activate CMB2 plugin</h3>
			<p>CMB2 is required for proper work of AnWP Sports Leagues, and is used for building metaboxes and custom fields.</p>
			<p>

				<?php if ( $plugin_installed && current_user_can( 'activate_plugins' ) ) : ?>
					<a href="<?php echo esc_url( wp_nonce_url( 'plugins.php?action=activate&plugin=' . rawurlencode( 'cmb2/init.php' ), 'activate-plugin_cmb2/init.php' ) ); ?>" class="button button-primary"><?php echo esc_html__( 'Activate plugin', 'sports-leagues' ); ?></a>
				<?php elseif ( current_user_can( 'install_plugins' ) ) : ?>
					<a href="<?php echo esc_url( wp_nonce_url( self_admin_url( 'update.php?action=install-plugin&plugin=cmb2' ), 'install-plugin_cmb2' ) ); ?>" class="button button-primary"><?php echo esc_html__( 'Install plugin', 'sports-leagues' ); ?></a>
				<?php endif; ?>

				<a class="button" href="https://wordpress.org/plugins/cmb2/" target="_blank"><?php echo esc_html__( 'Plugin page at wp.org', 'sports-leagues' ); ?></a>
			</p>
			<p class="anwp-notice-clear-both"></p>
		</div>
		<?php
	}

	/**
	 * Filters the retrieved excerpt.
	 *
	 * @param string  $post_excerpt The post excerpt.
	 * @param WP_Post $post         Post object.
	 *
	 * @since 0.1.0
	 * @return string Modified post excerpt
	 */
	public function get_the_excerpt( $post_excerpt, $post ) {

		if ( in_array( $post->post_type, $this->plugin_post_types, true ) && empty( $post_excerpt ) ) {
			$post_excerpt = $post->post_title;
		}

		return $post_excerpt;
	}

	/**
	 * Add plugin meta links.
	 *
	 * @param array  $links       An array of the plugin's metadata,
	 *                            including the version, author,
	 *                            author URI, and plugin URI.
	 * @param string $file        Path to the plugin file, relative to the plugins directory.
	 *
	 * @since 0.1.0
	 * @return array
	 */
	public function add_plugin_meta_links( $links, $file ) {

		if ( false !== strpos( $file, $this->basename ) ) {
			$new_links = [
				'doc'       => '<a href="https://anwppro.userecho.com/communities/4-sports-leagues" target="_blank">' . esc_html__( 'Documentation', 'sports-leagues' ) . '</a>',
				'changelog' => '<a href="https://anwppro.userecho.com/knowledge-bases/12-sl-changelog/categories/72-basic-version/articles" target="_blank">' . esc_html__( 'Changelog', 'sports-leagues' ) . '</a>',
				'premium'   => '<a href="https://anwp.pro/sports-leagues-premium-addon/" target="_blank">' . esc_html__( 'Go Premium', 'sports-leagues' ) . '</a>',
			];

			$links = array_merge( $links, $new_links );
		}

		return $links;
	}

	/**
	 * Register menu pages.
	 *
	 * @since 0.1.0
	 */
	public function register_menus() {

		add_menu_page(
			esc_html_x( 'Sports Leagues', 'admin page title', 'sports-leagues' ),
			esc_html_x( 'Sports Leagues', 'admin menu title', 'sports-leagues' ),
			'manage_options',
			'sports-leagues',
			[ $this, 'render_dashboard_page' ],
			self::SVG_SL,
			36
		);

		/*
		|--------------------------------------------------------------------------
		| Prepare submenu pages
		|--------------------------------------------------------------------------
		*/
		$submenu_pages = [
			'sl-dashboard' => [
				'parent_slug' => 'sports-leagues',
				'page_title'  => esc_html__( 'Dashboard', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Dashboard', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'sports-leagues',
				'output_func' => '',
			],
			'shortcodes'   => [
				'parent_slug' => 'sports-leagues',
				'page_title'  => esc_html__( 'Shortcodes', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Shortcodes', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'sl-shortcodes',
				'output_func' => [ $this, 'render_shortcode_page' ],
			],
			'toolbox'      => [
				'parent_slug' => 'sports-leagues',
				'page_title'  => esc_html__( 'Toolbox', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Toolbox', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'sl-toolbox',
				'output_func' => [ $this, 'render_toolbox_page' ],
			],
			'support'      => [
				'parent_slug' => 'sports-leagues',
				'page_title'  => esc_html__( 'Support', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Support', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'support',
				'output_func' => [ $this, 'render_support_page' ],
			],
			'premium'      => [
				'parent_slug' => 'sports-leagues',
				'page_title'  => '',
				'menu_title'  => '<span style="color: #fd7e14">' . esc_html__( 'Go Premium', 'sports-leagues' ) . '</span>',
				'capability'  => 'manage_options',
				'menu_slug'   => 'redirect_sl_premium',
				'output_func' => [ $this, 'docs_page_redirect' ],
			],
			'customize'    => [
				'parent_slug' => 'sports-leagues',
				'page_title'  => esc_html__( 'Customize', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Customize', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'sl-plugin-customize',
				'output_func' => [ $this, 'render_customize_page' ],
			],
			'sl-tools'     => [
				'parent_slug' => 'sports-leagues',
				'page_title'  => esc_html__( 'Import Data', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Import Data Tool', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'sl-import-tool',
				'output_func' => [ $this, 'render_import_tool_page' ],
			],
		];

		/**
		 * Filters loaded submenu pages.
		 *
		 * @since 0.1.0
		 *
		 * @param array Array of submenus
		 */
		$submenu_pages = apply_filters( 'sports-leagues/admin/submenu_pages', $submenu_pages );

		foreach ( $submenu_pages as $m ) {
			add_submenu_page( $m['parent_slug'], $m['page_title'], $m['menu_title'], $m['capability'], $m['menu_slug'], $m['output_func'] );
		}
	}

	/**
	 * Rendering Customize Page
	 *
	 * @since 0.11.0
	 */
	public function render_customize_page() {

		//must check that the user has the required capability
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		self::include_file( 'admin/views/customize' );
	}

	/**
	 * Rendering Optimizer Page
	 */
	public function render_toolbox_page() {

		//must check that the user has the required capability
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		self::include_file( 'admin/views/toolbox' );
	}

	/**
	 * Register settings menu pages.
	 *
	 * @since 0.6.0
	 */
	public function register_alt_menus() {
		/*
		|--------------------------------------------------------------------------
		| Settings Menu
		|--------------------------------------------------------------------------
		*/
		$submenu_settings_pages = [
			'sl-configurator' => [
				'parent_slug' => 'sports_leagues_settings',
				'page_title'  => esc_html__( 'Sport Configurator', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Sport Configurator', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'sl-configurator',
				'output_func' => [ $this, 'render_configurator_page' ],
			],
			'stats'           => [
				'parent_slug' => 'sports_leagues_settings',
				'page_title'  => esc_html__( 'Player Stats', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Player Stats', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'sl-player-stats',
				'output_func' => [ $this, 'render_player_stats_page' ],
			],
			'sl-events'       => [
				'parent_slug' => 'sports_leagues_settings',
				'page_title'  => esc_html__( 'Game Events', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Game Events', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'sports_leagues_event',
				'output_func' => [ $this, 'render_events_config_page' ],
			],
		];

		/**
		 * Filters loaded submenu pages.
		 *
		 * @since 0.6.0
		 *
		 * @param array Array of submenus
		 */
		$submenu_settings_pages = apply_filters( 'sports-leagues/admin/submenu_settings_pages', $submenu_settings_pages );

		foreach ( $submenu_settings_pages as $m ) {
			add_submenu_page( $m['parent_slug'], $m['page_title'], $m['menu_title'], $m['capability'], $m['menu_slug'], $m['output_func'] );
		}
	}

	/**
	 * Register entity group menus.
	 *
	 * Creates parent menus for CPT grouping:
	 * - Teams & People (Players, Officials, Staff, Teams, Venues)
	 * - Tournaments (Tournaments, Leagues, Seasons, Games, Standings)
	 * - Translations (Text Strings)
	 *
	 * @since 0.15.0
	 */
	public function register_entity_menus() {

		// Teams & People (position 40) - links to All Players.
		add_menu_page(
			esc_html__( 'Teams & People', 'sports-leagues' ),
			esc_html__( 'Teams & People', 'sports-leagues' ),
			'edit_posts',
			'edit.php?post_type=sl_player',
			'',
			self::SVG_VS,
			40
		);

		// Tournaments (position 41) - links to All Tournaments.
		add_menu_page(
			esc_html__( 'Tournaments', 'sports-leagues' ),
			esc_html__( 'Tournaments', 'sports-leagues' ),
			'edit_posts',
			'edit.php?post_type=sl_tournament',
			'',
			self::SVG_CUP,
			41
		);

		// Add Leagues taxonomy to Tournaments menu.
		add_submenu_page(
			'edit.php?post_type=sl_tournament',
			esc_html__( 'Leagues', 'sports-leagues' ),
			esc_html__( 'Leagues', 'sports-leagues' ),
			'manage_categories',
			'edit-tags.php?taxonomy=sl_league&post_type=sl_tournament'
		);

		// Add Seasons taxonomy to Tournaments menu.
		add_submenu_page(
			'edit.php?post_type=sl_tournament',
			esc_html__( 'Seasons', 'sports-leagues' ),
			esc_html__( 'Seasons', 'sports-leagues' ),
			'manage_categories',
			'edit-tags.php?taxonomy=sl_season&post_type=sl_tournament'
		);

		// Translations (position 38) - links to Text Options CMB2 page.
		add_menu_page(
			esc_html__( 'Translations', 'sports-leagues' ),
			esc_html__( 'Translations', 'sports-leagues' ),
			'manage_options',
			'anwp_sl_text',
			'',
			'dashicons-translation',
			38
		);

		// Add deduplication at the end of admin_menu.
		add_action( 'admin_menu', [ $this, 'remove_duplicate_submenus' ], 999 );
	}

	/**
	 * Remove duplicate submenus and reorder.
	 *
	 * When CPTs are grouped under parent menus, WordPress creates duplicate entries.
	 * This method cleans up and ensures proper ordering.
	 *
	 * @since 0.15.0
	 */
	public function remove_duplicate_submenus() {
		global $submenu;

		// Teams & People menu: ensure "Players" is first.
		$teams_slug = 'edit.php?post_type=sl_player';

		if ( isset( $submenu[ $teams_slug ] ) ) {
			$player_title = esc_html__( 'Players', 'sports-leagues' );
			$player_item  = null;
			$others       = [];

			foreach ( $submenu[ $teams_slug ] as $item ) {
				// Match "All Players" or "Players".
				if ( isset( $item[0] ) && ( $item[0] === $player_title || false !== strpos( $item[0], $player_title ) ) ) {
					$player_item = $item;
				} else {
					$others[] = $item;
				}
			}

			$new_order = $player_item ? array_merge( [ $player_item ], $others ) : $others;

			$submenu[ $teams_slug ] = [];
			$pos                    = 5;

			foreach ( $new_order as $item ) {
				$submenu[ $teams_slug ][ $pos ] = $item;
				$pos                           += 5;
			}
		}

		// Tournaments menu: ensure "Tournaments" is first.
		$tournament_slug = 'edit.php?post_type=sl_tournament';

		if ( isset( $submenu[ $tournament_slug ] ) ) {
			$tournament_title = esc_html__( 'Tournaments', 'sports-leagues' );
			$tournament_item  = null;
			$others           = [];

			foreach ( $submenu[ $tournament_slug ] as $item ) {
				// Match "All Tournaments" or "Tournaments".
				if ( isset( $item[0] ) && ( $item[0] === $tournament_title || false !== strpos( $item[0], $tournament_title ) ) ) {
					$tournament_item = $item;
				} else {
					$others[] = $item;
				}
			}

			$new_order = $tournament_item ? array_merge( [ $tournament_item ], $others ) : $others;

			$submenu[ $tournament_slug ] = [];
			$pos                         = 5;

			foreach ( $new_order as $item ) {
				$submenu[ $tournament_slug ][ $pos ] = $item;
				$pos                                += 5;
			}
		}

		// Rename "Settings & Tools" submenu to "Sports Settings" for clarity.
		if ( isset( $submenu['sports_leagues_settings'][0][0] ) ) {
			$submenu['sports_leagues_settings'][0][0] = esc_html__( 'Sports Settings', 'sports-leagues' );
		}

		// Translations menu: ensure "Text Options" is first, remove "Translations" duplicate.
		$translations_slug = 'anwp_sl_text';

		if ( isset( $submenu[ $translations_slug ] ) ) {
			$text_options_title = esc_html__( 'Text Options', 'sports-leagues' );
			$text_options_item  = null;
			$others             = [];

			foreach ( $submenu[ $translations_slug ] as $item ) {
				// Find the Text Options item (CMB2-created submenu).
				if ( isset( $item[0] ) && $item[0] === $text_options_title ) {
					$text_options_item = $item;
				} elseif ( isset( $item[0] ) && $item[0] !== esc_html__( 'Translations', 'sports-leagues' ) ) {
					// Keep other items but skip the auto-generated "Translations" duplicate.
					$others[] = $item;
				}
			}

			// Rebuild submenu with Text Options first.
			if ( $text_options_item ) {
				$new_order = array_merge( [ $text_options_item ], $others );

				$submenu[ $translations_slug ] = [];
				$pos                           = 5;

				foreach ( $new_order as $item ) {
					$submenu[ $translations_slug ][ $pos ] = $item;
					$pos                                  += 5;
				}
			}
		}
	}

	/**
	 * Fix submenu highlighting for custom parent menus.
	 *
	 * @since 0.15.0
	 *
	 * @param string $submenu_file The current submenu file.
	 *
	 * @return string Modified submenu file.
	 */
	public function fix_submenu_highlight( $submenu_file ) {
		global $pagenow;

		// phpcs:ignore WordPress.Security.NonceVerification
		$taxonomy = isset( $_GET['taxonomy'] ) ? sanitize_key( wp_unslash( $_GET['taxonomy'] ) ) : '';

		// Fix Tournaments submenu highlighting for League/Season taxonomy pages.
		if ( 'edit-tags.php' === $pagenow && in_array( $taxonomy, [ 'sl_league', 'sl_season' ], true ) ) {
			return 'edit-tags.php?taxonomy=' . $taxonomy . '&post_type=sl_tournament';
		}

		return $submenu_file;
	}

	/**
	 * Fix parent menu highlighting for grouped CPTs.
	 *
	 * @since 0.15.0
	 *
	 * @param string $parent_file The current parent file.
	 *
	 * @return string Modified parent file.
	 */
	public function fix_parent_highlight( $parent_file ) {
		global $pagenow, $typenow;

		// phpcs:ignore WordPress.Security.NonceVerification
		$taxonomy = isset( $_GET['taxonomy'] ) ? sanitize_key( wp_unslash( $_GET['taxonomy'] ) ) : '';

		// Fix Tournaments menu parent highlighting for League/Season taxonomy pages.
		if ( 'edit-tags.php' === $pagenow && in_array( $taxonomy, [ 'sl_league', 'sl_season' ], true ) ) {
			return 'edit.php?post_type=sl_tournament';
		}

		// Fix highlighting for CPTs under Teams & People.
		$teams_people_cpts = [ 'sl_player', 'sl_official', 'sl_staff', 'sl_team', 'sl_venue' ];

		if ( in_array( $typenow, $teams_people_cpts, true ) ) {
			return 'edit.php?post_type=sl_player';
		}

		// Fix highlighting for CPTs under Tournaments.
		$tournament_cpts = [ 'sl_tournament', 'sl_game', 'sl_standing' ];

		if ( in_array( $typenow, $tournament_cpts, true ) ) {
			return 'edit.php?post_type=sl_tournament';
		}

		// Fix highlighting for Translations menu pages.
		// phpcs:ignore WordPress.Security.NonceVerification
		$page = isset( $_GET['page'] ) ? sanitize_key( wp_unslash( $_GET['page'] ) ) : '';

		if ( 'admin.php' === $pagenow && 'anwp_sl_text' === $page ) {
			return 'anwp_sl_text';
		}

		return $parent_file;
	}

	/**
	 * Rendering Configurator Page
	 *
	 * @since 0.10.0
	 */
	public function render_configurator_page() {

		// Must check that the user has the required capability
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		self::include_file( 'admin/views/configurator' );
	}

	/**
	 * Rendering Docs page
	 *
	 * @since 0.5.8
	 */
	public function docs_page_redirect() {

		// phpcs:ignore WordPress.Security.NonceVerification
		if ( isset( $_GET['page'] ) && 'redirect_sl_docs' === $_GET['page'] ) {
			// phpcs:ignore WordPress.Security.SafeRedirect
			wp_redirect( 'https://anwppro.userecho.com/communities/4-sports-leagues' );
			die;
		}

		// phpcs:ignore WordPress.Security.NonceVerification
		if ( isset( $_GET['page'] ) && 'redirect_sl_premium' === $_GET['page'] ) {
			// phpcs:ignore WordPress.Security.SafeRedirect
			wp_redirect( 'https://www.anwp.pro/sports-leagues-premium-addon/' );
			die;
		}
	}

	/**
	 * Rendering Shortcodes page
	 *
	 * @since 0.5.5
	 */
	public function render_shortcode_page() {

		// Check that the user has the required capability
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		self::include_file( 'admin/views/shortcodes' );
	}

	/**
	 * Rendering Player Stats Config page
	 *
	 * @since 0.5.18
	 */
	public function render_player_stats_page() {

		// Must check that the user has the required capability
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		self::include_file( 'admin/views/player-stats' );
	}

	/**
	 * Rendering Events Config
	 *
	 * @since 0.7.1
	 */
	public function render_events_config_page() {

		// Must check that the user has the required capability
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		self::include_file( 'admin/views/game-events' );
	}

	/**
	 * Rendering Tools page
	 *
	 * @since 0.12.2
	 */
	public function render_import_tool_page() {

		// Check that the user has the required capability
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		self::include_file( 'admin/views/tools' );
	}

	/**
	 * Rendering Dashboard page
	 *
	 * @since 0.11.0
	 */
	public function render_dashboard_page() {

		//must check that the user has the required capability
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		self::include_file( 'admin/views/dashboard' );
	}

	/**
	 * Get dashboard data for the admin dashboard page.
	 *
	 * @since 0.14.1
	 *
	 * @return array Dashboard data including entity counts, add permissions, and user status.
	 */
	public function get_dashboard_data(): array {
		global $wpdb;

		// Entity counts (WordPress caches these internally).
		$counts = [
			'leagues'     => absint( wp_count_terms( [ 'taxonomy' => 'sl_league', 'hide_empty' => false ] ) ),
			'seasons'     => absint( wp_count_terms( [ 'taxonomy' => 'sl_season', 'hide_empty' => false ] ) ),
			'teams'       => absint( wp_count_posts( 'sl_team' )->publish ?? 0 ),
			'players'     => absint( wp_count_posts( 'sl_player' )->publish ?? 0 ),
			'tournaments' => absint( wp_count_posts( 'sl_tournament' )->publish ?? 0 ),
			'venues'      => absint( wp_count_posts( 'sl_venue' )->publish ?? 0 ),
			'staff'       => absint( wp_count_posts( 'sl_staff' )->publish ?? 0 ),
			'officials'   => absint( wp_count_posts( 'sl_official' )->publish ?? 0 ),
			'standings'   => absint( wp_count_posts( 'sl_standing' )->publish ?? 0 ),
			'games'       => absint( $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}sl_games" ) ?? 0 ),
		];

		// Dependency checks for conditional Add buttons.
		$can_add = [
			'tournaments' => ( $counts['leagues'] > 0 && $counts['seasons'] > 0 ),
			'games'       => ( $counts['tournaments'] > 0 && $counts['teams'] >= 2 ),
			'standings'   => ( $counts['tournaments'] > 0 ),
		];

		// New user detection (no games = new user).
		$is_new_user = ( 0 === $counts['games'] );

		// Premium API Import check.
		$is_premium_new = false;

		if ( function_exists( 'sports_leagues_premium' ) ) {
			$api_config     = get_option( 'sl_api_import_config', [] );
			$is_premium_new = empty( $api_config['key'] ?? '' ) && ! function_exists( 'anwp_hub' );
		}

		// Sport configuration status.
		$sport_config = Sports_Leagues_Config::get_value( 'sport' );

		return [
			'counts'           => $counts,
			'can_add'          => $can_add,
			'is_new_user'      => $is_new_user,
			'is_premium_new'   => $is_premium_new,
			'has_sport_config' => ! empty( $sport_config ),
			'current_sport'    => $sport_config,
		];
	}

	/**
	 * Parse changelog file and return structured data.
	 *
	 * @since 0.14.1
	 *
	 * @param string $file_path Path to changelog.txt file.
	 * @param int    $limit     Maximum number of versions to return. Default 3.
	 *
	 * @return array Array of version data with version, date, and changes.
	 */
	public function parse_changelog( string $file_path, int $limit = 3 ): array {
		if ( ! file_exists( $file_path ) ) {
			return [];
		}

		// Emoji map for change type prefixes (supports both Title Case and lowercase).
		$emoji_map = [
			'add'         => '🟢',
			'fix'         => '🟠',
			'fixed'       => '🟠',
			'performance' => '🟡',
			'update'      => '🔵',
			'improved'    => '🔵',
			'tweak'       => '⚪',
			'changed'     => '🔵',
		];

		$content  = file_get_contents( $file_path ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
		$versions = [];

		// Match version blocks: = X.Y.Z - DATE = or = X.Y.Z - WIP =
		preg_match_all( '/^= ([0-9.]+) - ([^=]+) =\s*\n((?:\* .+\n?)+)/m', $content, $matches, PREG_SET_ORDER );

		foreach ( array_slice( $matches, 0, $limit ) as $match ) {
			$version = $match[1];
			$date    = trim( $match[2] );
			$changes = array_filter( array_map( 'trim', explode( "\n", trim( $match[3] ) ) ) );

			// Process each change line: remove "* ", add emoji based on prefix.
			$changes = array_map(
				function ( $line ) use ( $emoji_map ) {
					$line = preg_replace( '/^\*\s*/', '', $line );

					// Extract prefix (first word before " - " or ": ").
					if ( preg_match( '/^(\w+)\s*[-:]\s*/', $line, $prefix_match ) ) {
						$prefix = strtolower( $prefix_match[1] );
						$emoji  = $emoji_map[ $prefix ] ?? '';

						if ( $emoji ) {
							$line = $emoji . ' ' . $line;
						}
					}

					return $line;
				},
				$changes
			);

			$versions[] = [
				'version' => $version,
				'date'    => $date,
				'changes' => array_values( $changes ),
			];
		}

		return $versions;
	}

	/**
	 * Rendering Tutorials page
	 *
	 * @since 0.1.0
	 */
	public function render_support_page() {

		// check that the user has the required capability
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		self::include_file( 'admin/views/support' );
	}

	/**
	 * Activate the plugin.
	 *
	 * @since  0.1.0
	 */
	public function activate() {

	}

	/**
	 * Deactivate the plugin.
	 * Uninstall routines should be in uninstall.php.
	 *
	 * @since  0.1.0
	 */
	public function deactivate() {
		// Add deactivation cleanup functionality here.
	}

	/**
	 * Init hooks
	 *
	 * @since  0.1.0
	 */
	public function init() {

		// Load translated strings for plugin.
		load_plugin_textdomain( 'sports-leagues', false, dirname( $this->basename ) . '/languages/' );

		/*
		|--------------------------------------------------------------------------
		| Gamajo_Template_Loader
		|
		| @link      http://github.com/GaryJones/Gamajo-Template-Loader
		| @license   GPL-2.0-or-later
		| @version   1.3.1
		|--------------------------------------------------------------------------
		*/
		require_once self::dir( 'vendor/class-gamajo-template-loader.php' );

		// Initialize plugin classes.
		$this->plugin_classes();

		// Include Extra CMB2 fields.
		$this->cmb2_init();
	}

	/**
	 * Init CMB2 and extra fields
	 *
	 * @since  0.1.0
	 */
	public function cmb2_init() {

		if ( ! is_admin() || wp_doing_ajax() ) {
			return;
		}

		/*
		|--------------------------------------------------------------------------
		| CMB2 Fields
		|--------------------------------------------------------------------------
		*/
		require_once self::dir( 'includes/cmb2-fields/cmb-field-map.php' );
		require_once self::dir( 'includes/cmb2-fields/cmb-field-simple-trigger.php' );
		require_once self::dir( 'includes/cmb2-fields/cmb-anwp-custom-fields.php' );
		require_once self::dir( 'includes/cmb2-fields/cmb-anwp-repeated.php' );
		require_once self::dir( 'includes/cmb2-fields/cmb-field-translated-text.php' );

		/*
		|--------------------------------------------------------------------------
		| CMB2 Select2
		|--------------------------------------------------------------------------
		*/
		require_once self::dir( 'includes/cmb2-fields/class-anwp-sl-cmb2-field-select2.php' );

		add_action(
			'admin_enqueue_scripts',
			function () {
				if ( wp_script_is( 'anwp-select2', 'enqueued' ) ) {
					wp_enqueue_script( 'anwp-sl-cmb-select2-init', self::url( 'admin/js/cmb-select2.js' ), [ 'anwp-select2', 'jquery-ui-sortable' ], self::VERSION, false );
				}
			}
		);
	}

	/**
	 * Overrides CMB2 label layout.
	 *
	 * @param            $field_args
	 * @param CMB2_Field $field
	 *
	 * @return string Label html markup.
	 * @since  0.1.0
	 */
	public function cmb2_field_label( $field_args, $field ) {

		if ( ! $field->args( 'name' ) ) {
			return '';
		}

		$output = sprintf( "\n" . '<label class="anwp-cmb2-label" for="%1$s">%2$s', $field->id(), $field->args( 'name' ) );

		// Check tooltip
		if ( ! empty( $field->args( 'label_tooltip' ) ) ) {
			$output .= '<span data-sl_tippy data-tippy-content="' . esc_attr( $field->args( 'label_tooltip' ) ) . '"><svg class="anwp-icon"><use xlink:href="#icon-info"></use></svg></span>';
		}

		$output .= '</label>' . "\n";

		// Check helper text
		if ( ! empty( $field->args( 'label_help' ) ) ) {
			$output .= "\n" . '<span class="anwp-cmb2-label__helper">' . $field->args( 'label_help' ) . '</span>';
		}

		return $output;
	}

	/**
	 * Register widgets.
	 *
	 * @since 0.1.0
	 */
	public function register_widgets() {

		// include classes
		self::include_file( 'includes/widgets/class-sports-leagues-widget' );
		self::include_file( 'includes/widgets/class-sports-leagues-widget-player' );
		self::include_file( 'includes/widgets/class-sports-leagues-widget-standing' );
		self::include_file( 'includes/widgets/class-sports-leagues-widget-next-game' );
		self::include_file( 'includes/widgets/class-sports-leagues-widget-last-game' );
		self::include_file( 'includes/widgets/class-sports-leagues-widget-teams' );
		self::include_file( 'includes/widgets/class-sports-leagues-widget-games' );
		self::include_file( 'includes/widgets/class-sports-leagues-widget-birthdays' );
		self::include_file( 'includes/widgets/class-sports-leagues-widget-players-stats' );
		self::include_file( 'includes/widgets/class-sports-leagues-widget-video' );

		// register widgets
		register_widget( 'Sports_Leagues_Widget_Player' );
		register_widget( 'Sports_Leagues_Widget_Standing' );
		register_widget( 'Sports_Leagues_Widget_Next_Game' );
		register_widget( 'Sports_Leagues_Widget_Last_Game' );
		register_widget( 'Sports_Leagues_Widget_Teams' );
		register_widget( 'Sports_Leagues_Widget_Games' );
		register_widget( 'Sports_Leagues_Widget_Birthdays' );
		register_widget( 'Sports_Leagues_Widget_Players_Stats' );
		register_widget( 'Sports_Leagues_Widget_Video' );
	}

	/**
	 * Magic getter for our object.
	 *
	 * @since  0.1.0
	 *
	 * @param  string $field Field to get.
	 *
	 * @throws Exception     Throws an exception if the field is invalid.
	 * @return mixed         Value of the field.
	 */
	public function __get( $field ) {
		switch ( $field ) {
			case 'version':
				return self::VERSION;
			case 'basename':
			case 'cache':
			case 'config':
			case 'customizer':
			case 'game':
			case 'data':
			case 'event':
			case 'helper':
			case 'league':
			case 'options':
			case 'path':
			case 'player':
			case 'player_stats':
			case 'official':
			case 'season':
			case 'standing':
			case 'staff':
			case 'team':
			case 'template':
			case 'text':
			case 'tournament':
			case 'url':
			case 'venue':
			case 'blocks':
			case 'assets':
				return $this->$field;
			default:
				throw new Exception( 'Invalid ' . __CLASS__ . ' property: ' . $field );
		}
	}

	/**
	 * Include a file from the includes directory.
	 *
	 * @param  string $filename Name of the file to be included.
	 *
	 * @return boolean          Result of include call.
	 * @since  0.1.0
	 */
	public static function include_file( $filename ) {
		$file = self::dir( $filename . '.php' );

		if ( file_exists( $file ) ) {
			return include_once $file;
		}

		return false;
	}

	/**
	 * This plugin's directory.
	 *
	 * @param  string $path (optional) appended path.
	 *
	 * @return string       Directory and path.
	 * @since  0.1.0
	 */
	public static function dir( $path = '' ) {
		static $dir;
		$dir = $dir ? : trailingslashit( dirname( __FILE__ ) );

		return $dir . $path;
	}

	/**
	 * This plugin's url.
	 *
	 * @since  0.1.0
	 *
	 * @param  string $path (optional) appended path.
	 *
	 * @return string       URL and path.
	 */
	public static function url( $path = '' ) {
		static $url;
		$url = $url ? : trailingslashit( plugin_dir_url( __FILE__ ) );

		return $url . $path;
	}

	/**
	 * Load template partial.
	 * Proxy for template rendering class method.
	 *
	 * @param array|object $atts
	 * @param string       $slug
	 * @param string       $layout
	 *
	 * @since 0.1.0
	 * @return string
	 */
	public function load_partial( $atts, $slug, $layout = '' ) {

		$layout = empty( $layout ) ? '' : ( '-' . sanitize_key( $layout ) );
		return $this->template->set_template_data( $atts )->get_template_part( $slug, $layout );
	}

	/**
	 * Get list of plugin post types.
	 *
	 * @since 0.1.0
	 * @return array
	 */
	public function get_post_types() {
		return $this->plugin_post_types;
	}

	/**
	 * Get Options value.
	 *
	 * @param  string $value
	 * @param  mixed $default
	 *
	 * @return string
	 * @since  0.1.0
	 */
	public function get_option_value( $value, $default = false ) {
		return Sports_Leagues_Options::get_value( $value, $default );
	}

	/**
	 * Get active season.
	 *
	 * @return int
	 * @since 0.1.0
	 */
	public function get_active_season() {

		return absint( $this->get_option_value( 'active_season' ) ? : sports_leagues()->season->get_max_season_id() );
	}

	/**
	 * Get POST season.
	 *
	 * @return int
	 * @since 0.6.2
	 */
	public function get_post_season() {

		static $season_id = null;

		if ( null === $season_id ) {

			// phpcs:ignore WordPress.Security.NonceVerification
			if ( ! empty( $_GET['season'] ) ) {
				// phpcs:ignore WordPress.Security.NonceVerification
				$maybe_season_id = sports_leagues()->season->get_season_id_by_slug( sanitize_key( $_GET['season'] ) );

				if ( ! empty( $maybe_season_id ) ) {
					$season_id = $maybe_season_id;
				}
			}

			if ( empty( $season_id ) ) {
				$season_id = $this->get_active_season();
			}
		}

		return absint( $season_id );
	}

	/**
	 * Converts a string to a bool.
	 * From WOO
	 *
	 * @since 0.1.0
	 * @param string $string String to convert.
	 * @return bool
	 */
	public static function string_to_bool( $string ) {
		return is_bool( $string ) ? $string : ( 1 === $string || 'yes' === $string || 'true' === $string || '1' === $string );
	}

	/**
	 * Get admin-only capabilities for CPTs.
	 *
	 * Returns capabilities array that restricts CPT access to administrators only.
	 * Used by all plugin CPTs for consistent capability handling.
	 *
	 * @since 0.14.0
	 *
	 * @return array Capabilities array or empty array if admin-only access is disabled.
	 */
	public static function get_admin_only_capabilities(): array {
		if ( ! apply_filters( 'sports-leagues/config/cpt_only_admin_access', true ) ) {
			return [];
		}

		return [
			'edit_post'         => 'manage_options',
			'read_post'         => 'manage_options',
			'delete_post'       => 'manage_options',
			'edit_posts'        => 'manage_options',
			'edit_others_posts' => 'manage_options',
			'delete_posts'      => 'manage_options',
			'publish_posts'     => 'manage_options',
		];
	}

	/**
	 * Return localized menu prefix.
	 *
	 * @return string
	 * @since 0.5.12
	 */
	public function get_l10n_menu_prefix() {
		return sanitize_title( _x( 'Sports Leagues', 'admin menu title', 'sports-leagues' ) );
	}

	/**
	 * Return localized settings menu prefix.
	 *
	 * @return string
	 * @since 0.6.0
	 */
	public function get_l10n_menu_settings_prefix() {
		return sanitize_title( _x( 'Settings & Tools', 'admin menu title', 'sports-leagues' ) );
	}

	/**
	 * Get active season.
	 *
	 * @param int    $instance_id
	 * @param string $instance_type
	 *
	 * @return int
	 * @since 0.11.0
	 */
	public function get_active_instance_season( $instance_id, $instance_type ) {

		// Get season ID from plugin options.
		$season_id = Sports_Leagues_Options::get_value( 'active_season' );

		if ( 'yes' !== Sports_Leagues_Options::get_value( 'hide_not_used_seasons' ) ) {

			return absint( $season_id ? : sports_leagues()->season->get_max_season_id() );

		} elseif ( absint( $instance_id ) ) {

			$filtered_season_slugs = sports_leagues()->helper->get_filtered_seasons( $instance_type, $instance_id );

			// Check if active system season exists in team's seasons
			if ( $season_id ) {
				$season_slug = sports_leagues()->season->get_season_slug_by_id( $season_id );

				if ( in_array( $season_slug, $filtered_season_slugs, true ) ) {
					return (int) $season_id;
				}
			}

			if ( ! empty( $filtered_season_slugs ) ) {
				rsort( $filtered_season_slugs, SORT_NUMERIC );
				$season_id = sports_leagues()->season->get_season_id_by_slug( $filtered_season_slugs[0] );
			}
		}

		return (int) $season_id;
	}

	/**
	 * Add modaal wrappers.
	 *
	 * @return void
	 * @since 0.12.4
	 */
	public function add_modal_wrappers() {
		if ( in_array( Sports_Leagues_Options::get_value( 'preferred_video_player' ), [ 'youtube', 'mixed' ], true ) ) {
			?>
			<div id="anwp-sl-v-modal" class="anwp-sl-v-modal" aria-hidden="true">
				<div class="anwp-sl-v-modal__overlay" tabindex="-1" data-micromodal-close>
					<div class="anwp-sl-v-modal__container" role="dialog" aria-modal="true">
						<button class="anwp-sl-v-modal__close" aria-label="Close modal" type="button" data-micromodal-close></button>
						<div id="anwp-sl-v-spinner"></div>
						<figure id="anwp-sl-v-modal__container"></figure>
					</div>
				</div>
			</div>
			<?php
		}
		?>
		<div id="anwp-sl-modal--stat-players" class="anwp-sl-modal" aria-hidden="true">
			<div class="anwp-sl-modal__overlay" tabindex="-1" data-micromodal-close>
				<div class="anwp-sl-modal__container anwp-b-wrap anwp-overflow-y-auto anwp-w-500 px-3" role="dialog" aria-modal="true">
					<button tabindex="-1" class="anwp-sl-modal__close" aria-label="Close modal" type="button" data-micromodal-close></button>

					<div id="anwp-sl-modal-stat-players__players" class="shortcode-stat_players stat-players anwp-sl-border anwp-border-light"></div>
					<div id="anwp-sl-modal-stat-players__loader" class="anwp-text-center mt-3 d-none d-print-none">
						<img src="<?php echo esc_url( admin_url( '/images/spinner.gif' ) ); ?>" alt="spinner" class="d-inline-block">
					</div>
					<div class="d-none mt-2 anwp-text-center" id="anwp-sl-modal-stat-players__load-more">
						<div class="position-relative anwp-sl-btn anwp-text-base w-100 anwp-cursor-pointer">
							<?php echo esc_html( Sports_Leagues_Text::get_value( 'general__load_more', __( 'load more', 'sports-leagues' ) ) ); ?>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div id="anwp-sl-modal-full" class="anwp-sl-modal" aria-hidden="true">
			<div class="anwp-sl-modal__container anwp-sl-modal__container--full anwp-b-wrap anwp-overflow-y-auto" role="dialog" aria-modal="true">
				<button tabindex="-1" class="anwp-sl-modal__close" aria-label="Close modal" type="button" data-micromodal-close></button>
				<div id="anwp-sl-modal-full__container" class="anwp-sl-modal-full__container"></div>
			</div>
		</div>
		<?php
	}

	public static function is_editing_block_on_backend(): bool {
		return defined( 'REST_REQUEST' ) && true === REST_REQUEST && 'edit' === filter_input( INPUT_GET, 'context', FILTER_SANITIZE_SPECIAL_CHARS );
	}

	/**
	 * Renders notice if Data Migration is required
	 *
	 * @since 0.13.0
	 */
	public function notice_data_migration_required() {

		$active_page = $_GET['page'] ?? ''; // phpcs:ignore

		/*
		|--------------------------------------------------------------------
		| v0.13.0
		|--------------------------------------------------------------------
		*/
		if ( absint( get_option( 'sl_data_schema' ) ) < 13 && 'sl-toolbox' !== $active_page ) {
			?>
			<div class="notice anwp-sl-cmb2-notice">
				<img src="<?php echo esc_url( self::url( 'admin/img/sl-icon.png' ) ); ?>" alt="fl icon">
				<h3>Important Notice: Data Migration Required</h3>
				<p>v0.13.0 introduces new player statistics structure that enhances performance and add possibilities to make complex queries. Open the Database Updater tool to migrate your data to the new format.</p>
				<p>
					<a href="<?php echo esc_url( self_admin_url( 'admin.php?page=sl-toolbox' ) ); ?>" class="button button-primary"><?php echo esc_html__( 'Database Updater', 'sports-leagues' ); ?></a>
				</p>
				<p class="anwp-notice-clear-both"></p>
			</div>
			<?php
		}
	}
}
