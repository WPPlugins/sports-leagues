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
 * @property-read Sports_Leagues_Config_History $config_history
 * @property-read Sports_Leagues_Customizer   $customizer
 * @property-read Sports_Leagues_Data         $data
 * @property-read Sports_Leagues_Dashboard    $dashboard
 * @property-read Sports_Leagues_Data_Port    $data_port
 * @property-read Sports_Leagues_Game         $game
 * @property-read Sports_Leagues_Health       $health
 * @property-read Sports_Leagues_Helper       $helper
 * @property-read Sports_Leagues_Event        $event
 * @property-read Sports_Leagues_League       $league
 * @property-read Sports_Leagues_Options      $options
 * @property-read Sports_Leagues_Player       $player
 * @property-read Sports_Leagues_Player_Stats $player_stats
 * @property-read Sports_Leagues_Official     $official
 * @property-read Sports_Leagues_Person_Editor $person_editor
 * @property-read Sports_Leagues_Games_List   $games_list
 * @property-read Sports_Leagues_Staff        $staff
 * @property-read Sports_Leagues_Season       $season
 * @property-read Sports_Leagues_Sample_Data  $sample_data
 * @property-read Sports_Leagues_Setup        $setup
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
	const VERSION = '0.15.0';

	/**
	 * Current DB structure version.
	 *
	 * @var    int
	 * @since  0.1.0
	 */
	const DB_VERSION = 13;

	/**
	 * Oldest Premium this core starts. An older one calls core code 0.15.0 removed
	 * ( save_game_statistics(), the CMB2 hooks ), see stop_outdated_premium().
	 *
	 * @var    string
	 * @since  0.15.0
	 */
	const MIN_PREMIUM_VERSION = '0.15.0';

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
	 * Instance of Sports_Leagues_Health
	 *
	 * @since 0.15.0
	 * @var Sports_Leagues_Health
	 */
	protected $health;

	/**
	 * Instance of Sports_Leagues_Dashboard
	 *
	 * @since 0.15.0
	 * @var Sports_Leagues_Dashboard
	 */
	protected $dashboard;

	/**
	 * Instance of Sports_Leagues_Sample_Data
	 *
	 * @since 0.15.0
	 * @var Sports_Leagues_Sample_Data
	 */
	protected $sample_data;

	/**
	 * Instance of Sports_Leagues_Setup
	 *
	 * @since 0.15.0
	 * @var Sports_Leagues_Setup
	 */
	protected $setup;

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
	 * Instance of Sports_Leagues_Config_History
	 *
	 * @since 0.15.0
	 * @var Sports_Leagues_Config_History
	 */
	protected $config_history;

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
	 * Instance of Sports_Leagues_Person_Editor
	 *
	 * @since 0.15.0
	 * @var Sports_Leagues_Person_Editor
	 */
	protected $person_editor;

	/**
	 * Instance of Sports_Leagues_Games_List
	 *
	 * @since 0.15.0
	 * @var Sports_Leagues_Games_List
	 */
	protected $games_list;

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
	 * Instance of Sports_Leagues_Data_Port
	 *
	 * @since 0.15.0
	 * @var Sports_Leagues_Data_Port
	 */
	protected $data_port;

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
	 * Version of an active Premium too old to start on this core ( stop_outdated_premium() ), else empty.
	 *
	 * @since 0.15.0
	 * @var string
	 */
	private $outdated_premium = '';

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

		Sports_Leagues_DB::register_tables();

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
		$this->config_history = new Sports_Leagues_Config_History( $this );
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

		// Editors
		$this->person_editor = new Sports_Leagues_Person_Editor( $this );
		$this->games_list    = new Sports_Leagues_Games_List( $this );

		// Others
		$this->assets     = new Sports_Leagues_Assets( $this );
		$this->data       = new Sports_Leagues_Data( $this );
		$this->data_port  = new Sports_Leagues_Data_Port( $this );
		$this->template   = new Sports_Leagues_Template( $this );
		$this->helper     = new Sports_Leagues_Helper( $this );
		$this->health     = new Sports_Leagues_Health( $this );
		$this->dashboard  = new Sports_Leagues_Dashboard( $this );
		$this->cache      = new Sports_Leagues_Cache( $this );
		$this->customizer = new Sports_Leagues_Customizer( $this );
		$this->blocks     = new Sports_Leagues_Blocks( $this );
		$this->sample_data = new Sports_Leagues_Sample_Data( $this );
		$this->setup       = new Sports_Leagues_Setup( $this );

		new Sports_Leagues_Upgrade( $this );
		new Sports_Leagues_SP_Import_Admin();
		new Sports_Leagues_SP_Redirect();
		new Sports_Leagues_REST_Settings();
		new Sports_Leagues_Venue_Map();
		new Sports_Leagues_Settings_Page();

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

		// Hidden status: same priority as Premium's own registration, which is added later and replaces this one.
		add_action( 'init', [ $this, 'register_hidden_post_status' ], 5 );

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
		add_action( 'admin_menu', [ $this, 'redirect_legacy_admin_pages' ], 1 );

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
					'tournament_id'     => $post->ID,
					'include_protected' => true,
				],
				'ids'
			);

			$stage_games = sports_leagues()->game->get_games_extended(
				[
					'stage_id'          => $post->ID,
					'include_protected' => true,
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

		$stage_type_info = get_transient( 'anwp-admin-stage-type-info' );

		if ( $stage_type_info ) :
			?>
			<div class="notice notice-info is-dismissible notice-alt anwp-visible-after-header">
				<p><?php echo esc_html( $stage_type_info ); ?></p>
			</div>
			<?php
			delete_transient( 'anwp-admin-stage-type-info' );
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
				'doc'       => '<a href="' . esc_url( Sports_Leagues_Docs::url( 'root' ) ) . '" target="_blank">' . esc_html__( 'Documentation', 'sports-leagues' ) . '</a>',
				'changelog' => '<a href="https://support.anwp.pro/knowledge-bases/12-sl-changelog/categories/72-basic-version/articles" target="_blank">' . esc_html__( 'Changelog', 'sports-leagues' ) . '</a>',
				'premium'   => '<a href="https://anwp.pro/sports-leagues-premium-addon/?utm_source=plugin-admin&amp;utm_medium=referral&amp;utm_campaign=sl-premium&amp;utm_content=plugins-list" target="_blank">' . esc_html__( 'Go Premium', 'sports-leagues' ) . '</a>',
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
				'page_title'  => esc_html__( 'Tools', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Tools', 'sports-leagues' ),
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
			'sl-tools'     => [
				'parent_slug' => 'sports-leagues',
				'page_title'  => esc_html__( 'Import & Export', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Import & Export', 'sports-leagues' ),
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
				'parent_slug' => 'sports-leagues',
				'page_title'  => esc_html__( 'Sport Setup', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Sport Setup', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'sl-configurator',
				'output_func' => [ $this, 'render_configurator_page' ],
			],
			'stats'           => [
				'parent_slug' => 'sports-leagues',
				'page_title'  => esc_html__( 'Player Stats', 'sports-leagues' ),
				'menu_title'  => esc_html__( 'Player Stats', 'sports-leagues' ),
				'capability'  => 'manage_options',
				'menu_slug'   => 'sl-player-stats',
				'output_func' => [ $this, 'render_player_stats_page' ],
			],
			'sl-events'       => [
				'parent_slug' => 'sports-leagues',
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
	 * - Teams & People (Teams, Players, Staff, Officials, Venues)
	 * - Tournaments (Tournaments, Games, Standings, Leagues, Seasons)
	 *
	 * @since 0.15.0
	 */
	public function register_entity_menus() {

		// Teams & People (position 41, after Tournaments) - the link opens the first item, Teams.
		add_menu_page(
			esc_html__( 'Teams & People', 'sports-leagues' ),
			esc_html__( 'Teams & People', 'sports-leagues' ),
			'edit_posts',
			'edit.php?post_type=sl_player',
			'',
			self::SVG_VS,
			41
		);

		// Tournaments (position 40) - links to All Tournaments.
		add_menu_page(
			esc_html__( 'Tournaments', 'sports-leagues' ),
			esc_html__( 'Tournaments', 'sports-leagues' ),
			'edit_posts',
			'edit.php?post_type=sl_tournament',
			'',
			self::SVG_CUP,
			40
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

		// Order the submenus once every page is registered.
		add_action( 'admin_menu', [ $this, 'order_admin_menus' ], 999 );
	}

	/**
	 * Open the new place of a page whose old URL no longer resolves (0.15.0 Phase 5.2).
	 *
	 * Runs on `admin_menu`, before WordPress checks access to the requested page.
	 *
	 * @since 0.15.0
	 */
	public function redirect_legacy_admin_pages() {
		global $pagenow;

		// phpcs:ignore WordPress.Security.NonceVerification
		$page   = isset( $_GET['page'] ) ? sanitize_key( wp_unslash( $_GET['page'] ) ) : '';
		$target = '';

		// `sl-plugin-customize` opens Settings › Appearance: Sports_Leagues_Settings_Page::get_legacy_redirect_target().
		if ( 'sl-standing-settings' === $page && 'admin.php' !== $pagenow ) {
			// Was under Tournaments (edit.php?post_type=sl_tournament&page=...), now under Sports Leagues.
			$target = admin_url( 'admin.php?page=sl-standing-settings' );
		}

		if ( $target ) {
			wp_safe_redirect( $target );
			exit;
		}
	}

	/**
	 * Order the plugin submenus and hide the pages behind a merged item (0.15.0 Phase 5.2).
	 *
	 * Runs late on `admin_menu`, once core, Premium and add-ons have registered their pages.
	 * Items are matched by slug, never by their translated titles.
	 *
	 * @since 0.15.0
	 */
	public function order_admin_menus() {
		global $submenu;

		$this->order_submenu(
			'edit.php?post_type=sl_player',
			[
				'edit.php?post_type=sl_team',
				'edit.php?post_type=sl_player',
				'edit.php?post_type=sl_staff',
				'edit.php?post_type=sl_official',
				'edit.php?post_type=sl_venue',
			]
		);

		$this->order_submenu(
			'edit.php?post_type=sl_tournament',
			[
				'edit.php?post_type=sl_tournament',
				'edit.php?post_type=sl_game',
				'edit.php?post_type=sl_standing',
				'edit-tags.php?taxonomy=sl_league&post_type=sl_tournament',
				'edit-tags.php?taxonomy=sl_season&post_type=sl_tournament',
			]
		);

		/**
		 * Filters the order of the Sports Leagues submenu (menu slugs). Pages not listed sit
		 * between "head" and "tail" in the order they were registered.
		 *
		 * @since 0.15.0
		 *
		 * @param array $order {
		 *     @type array $head Slugs at the top.
		 *     @type array $tail Slugs at the bottom.
		 * }
		 */
		$order = apply_filters(
			'sports-leagues/admin/menu_order',
			[
				'head' => [ 'sports-leagues', 'sl-configurator', 'sl-settings', 'sl-shortcodes', 'sl-import-tool', 'sl-toolbox', 'support' ],
				'tail' => [ 'redirect_sl_premium' ],
			]
		);

		$this->order_submenu( 'sports-leagues', $order['head'] ?? [], $order['tail'] ?? [] );

		if ( empty( $submenu['sports-leagues'] ) ) {
			return;
		}

		// The pages behind a merged item stay registered (old slugs keep working), hidden in the menu.
		$hidden = array_merge( ...array_values( Sports_Leagues_Admin_UI::MENU_GROUPS ) );

		foreach ( $submenu['sports-leagues'] as $index => $item ) {
			if ( in_array( $item[2] ?? '', $hidden, true ) ) {
				$submenu['sports-leagues'][ $index ][4] = trim( ( $item[4] ?? '' ) . ' hidden' ); // phpcs:ignore WordPress.WP.GlobalVariablesOverride
			}
		}
	}

	/**
	 * Order the items of one submenu by slug.
	 *
	 * @since 0.15.0
	 *
	 * @param string $parent_slug Parent menu slug.
	 * @param array  $head        Slugs at the top, in this order.
	 * @param array  $tail        Slugs at the bottom, in this order.
	 */
	private function order_submenu( string $parent_slug, array $head, array $tail = [] ) {
		global $submenu;

		if ( empty( $submenu[ $parent_slug ] ) || ! is_array( $submenu[ $parent_slug ] ) ) {
			return;
		}

		$head_items = [];
		$tail_items = [];
		$rest       = [];

		foreach ( $submenu[ $parent_slug ] as $item ) {
			$slug     = $item[2] ?? '';
			$head_pos = array_search( $slug, $head, true );
			$tail_pos = array_search( $slug, $tail, true );

			if ( false !== $head_pos ) {
				$head_items[ $head_pos ] = $item;
			} elseif ( false !== $tail_pos ) {
				$tail_items[ $tail_pos ] = $item;
			} else {
				$rest[] = $item;
			}
		}

		ksort( $head_items );
		ksort( $tail_items );

		// phpcs:ignore WordPress.WP.GlobalVariablesOverride
		$submenu[ $parent_slug ] = array_merge( array_values( $head_items ), $rest, array_values( $tail_items ) );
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
		global $pagenow, $plugin_page;

		// phpcs:ignore WordPress.Security.NonceVerification
		$taxonomy = isset( $_GET['taxonomy'] ) ? sanitize_key( wp_unslash( $_GET['taxonomy'] ) ) : '';

		// Fix Tournaments submenu highlighting for League/Season taxonomy pages.
		if ( 'edit-tags.php' === $pagenow && in_array( $taxonomy, [ 'sl_league', 'sl_season' ], true ) ) {
			return 'edit-tags.php?taxonomy=' . $taxonomy . '&post_type=sl_tournament';
		}

		// A page behind a merged item highlights that item (Sport Setup, Settings).
		foreach ( Sports_Leagues_Admin_UI::MENU_GROUPS as $lead_slug => $group_pages ) {
			if ( in_array( (string) $plugin_page, $group_pages, true ) ) {
				return $lead_slug;
			}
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
			wp_redirect( Sports_Leagues_Docs::url( 'root' ) );
			die;
		}

		// phpcs:ignore WordPress.Security.NonceVerification
		if ( isset( $_GET['page'] ) && 'redirect_sl_premium' === $_GET['page'] ) {
			// phpcs:ignore WordPress.Security.SafeRedirect
			wp_redirect( 'https://anwp.pro/sports-leagues-premium-addon/?utm_source=plugin-admin&utm_medium=referral&utm_campaign=sl-premium&utm_content=menu' );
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
		// Setup wizard: the next admin page opens it while the site has no games (Sports_Leagues_Setup::get_redirect_url()).
		Sports_Leagues_Setup::flag_redirect();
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
	 * Register the `sl-hidden` status when Premium doesn't: posts hidden with Premium keep their names in games,
	 * lineups and tables after it is switched off or its licence expires (SL-BUG-173). Kept out of the admin
	 * lists: their Quick Edit has no Hidden option here and would publish the post.
	 *
	 * @since 0.15.0
	 */
	public function register_hidden_post_status() {
		register_post_status(
			'sl-hidden',
			[
				'label'                     => __( 'Hidden', 'sports-leagues' ),
				'exclude_from_search'       => true,
				'public'                    => false,
				'internal'                  => false,
				'protected'                 => true,
				'private'                   => false,
				'publicly_queryable'        => false,
				'show_in_admin_all_list'    => false,
				'show_in_admin_status_list' => false,
				'sl_core_fallback'          => true,
			]
		);
	}

	/**
	 * Can posts be set to Hidden on this site? Only with Premium's version of the status.
	 *
	 * @since 0.15.0
	 *
	 * @return bool
	 */
	public static function can_hide_posts(): bool {
		$status = get_post_status_object( 'sl-hidden' );

		return $status && empty( $status->sl_core_fallback );
	}

	/**
	 * Init hooks
	 *
	 * @since  0.1.0
	 */
	public function init() {

		/*
		 * No load_plugin_textdomain(): WordPress loads the wp.org language pack just in time on the
		 * first __() at or after init, and languages/ ships no .mo. On WP 6.7+ the call would also
		 * replace the custom path Premium sets for this domain at plugins_loaded:15
		 * ( Sports_Leagues_Premium_Translations ), so its bundled files would never load (SL-BUG-153).
		 */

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
			case 'config_history':
			case 'customizer':
			case 'game':
			case 'data':
			case 'data_port':
			case 'dashboard':
			case 'event':
			case 'health':
			case 'helper':
			case 'league':
			case 'options':
			case 'path':
			case 'player':
			case 'player_stats':
			case 'official':
			case 'person_editor':
			case 'games_list':
			case 'sample_data':
			case 'season':
			case 'setup':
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
		/**
		 * Filters whether the plugin's post types are editable by administrators only.
		 *
		 * Returning false is not a supported setup. The post types then use the default "post"
		 * capabilities, but the editors still call REST routes that need manage_options, and
		 * the save handlers ( publish, clone, stage and standing saves ) are written for
		 * administrators. To let other users edit games, use the premium User Roles.
		 *
		 * @param bool $admin_only Default true.
		 */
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
	 * Get active season.
	 *
	 * The season a page opens on when the URL has no `?season=`. Since 0.15.0 a team / player page whose season
	 * here has no games for that team / player opens on its latest season with games ( owner answer 2 ).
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

			$season_id = absint( $season_id ? : sports_leagues()->season->get_max_season_id() );

		} elseif ( absint( $instance_id ) ) {

			$filtered_season_slugs = sports_leagues()->helper->get_filtered_seasons( $instance_type, $instance_id );

			// Check if active system season exists in team's seasons
			if ( $season_id ) {
				$season_slug = sports_leagues()->season->get_season_slug_by_id( $season_id );

				if ( in_array( $season_slug, $filtered_season_slugs, true ) ) {
					return $this->get_played_season_fallback( (int) $season_id, absint( $instance_id ), (string) $instance_type );
				}
			}

			if ( ! empty( $filtered_season_slugs ) ) {
				$season_id = $this->get_latest_played_season_id( $filtered_season_slugs );

				// No games in any of them (squad-only seasons): the old slug order.
				if ( ! $season_id ) {
					rsort( $filtered_season_slugs, SORT_NUMERIC );
					$season_id = sports_leagues()->season->get_season_id_by_slug( $filtered_season_slugs[0] );
				}
			}
		}

		return $this->get_played_season_fallback( (int) $season_id, absint( $instance_id ), (string) $instance_type );
	}

	/**
	 * The season a team / player page opens on: the given one when the team ( its subteams for a summary team ) or
	 * the player has games in it, else the latest season with games ( owner answer 2 ), else the given one.
	 *
	 * Team games = what the team page lists ( owner pick, session 225 ): finished games and games from today on - a
	 * season of past-dated games without a result would open on two empty lists. Player games = rows he played
	 * ( `c_id__0`, as Sports_Leagues_Helper::get_filtered_seasons() ).
	 *
	 * @param int    $season_id     Season the page would open on.
	 * @param int    $instance_id   Team or player ID.
	 * @param string $instance_type team | player ( other types return $season_id ).
	 *
	 * @return int
	 * @since 0.15.0
	 */
	private function get_played_season_fallback( int $season_id, int $instance_id, string $instance_type ): int {

		global $wpdb;

		if ( ! $instance_id || ! in_array( $instance_type, [ 'team', 'player' ], true ) ) {
			return $season_id;
		}

		static $played = [];

		$key = $instance_type . '|' . $instance_id;

		if ( ! isset( $played[ $key ] ) ) {
			if ( 'team' === $instance_type ) {
				$team_ids     = array_values( array_filter( array_map( 'absint', (array) sports_leagues()->team->get_subteam_ids( $instance_id, true ) ) ) );
				$placeholders = implode( ',', array_fill( 0, count( $team_ids ), '%d' ) );

				// phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- $placeholders is a list of %d.
				$played[ $key ] = $team_ids ? $wpdb->get_col(
					$wpdb->prepare(
						"SELECT season_id FROM {$wpdb->prefix}sl_games WHERE season_id > 0 AND ( home_team IN ( {$placeholders} ) OR away_team IN ( {$placeholders} ) ) AND ( finished = 1 OR kickoff >= %s ) GROUP BY season_id ORDER BY MAX( kickoff ) DESC",
						array_merge( $team_ids, $team_ids, [ current_time( 'Y-m-d' ) . ' 00:00:00' ] )
					)
				) : [];
				// phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare
			} else {
				$played[ $key ] = $wpdb->get_col(
					$wpdb->prepare(
						"SELECT g.season_id FROM {$wpdb->prefix}sl_player_statistics s INNER JOIN {$wpdb->prefix}sl_games g ON g.game_id = s.game_id WHERE s.player_id = %d AND s.c_id__0 = 1 AND g.season_id > 0 GROUP BY g.season_id ORDER BY MAX( g.kickoff ) DESC",
						$instance_id
					)
				);
			}

			$played[ $key ] = array_map( 'absint', $played[ $key ] );
		}

		if ( empty( $played[ $key ] ) || in_array( $season_id, $played[ $key ], true ) ) {
			return $season_id;
		}

		return $played[ $key ][0];
	}

	/**
	 * Of the given seasons, the one whose games run latest (slugs sort "spring-2024" or "2023-24" wrong).
	 *
	 * @param string[] $season_slugs Season term slugs.
	 *
	 * @return int Season ID, 0 when none of them has a game.
	 * @since 0.15.0
	 */
	private function get_latest_played_season_id( array $season_slugs ): int {

		global $wpdb;

		$season_ids = array_filter( array_map( [ sports_leagues()->season, 'get_season_id_by_slug' ], $season_slugs ) );

		if ( empty( $season_ids ) ) {
			return 0;
		}

		$placeholders = implode( ',', array_fill( 0, count( $season_ids ), '%d' ) );

		// phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- $placeholders is a list of %d.
		return (int) $wpdb->get_var(
			$wpdb->prepare(
				"SELECT season_id FROM {$wpdb->prefix}sl_games WHERE season_id IN ( {$placeholders} ) ORDER BY kickoff DESC LIMIT 1",
				array_values( $season_ids )
			)
		);
		// phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare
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
					<a href="<?php echo esc_url( self_admin_url( 'admin.php?page=sl-toolbox&tab=database' ) ); ?>" class="button button-primary"><?php echo esc_html__( 'Database Updater', 'sports-leagues' ); ?></a>
				</p>
				<p class="anwp-notice-clear-both"></p>
			</div>
			<?php
		}
	}

	/**
	 * Whether a Premium of this version is too old to start on this core.
	 *
	 * @since 0.15.0
	 *
	 * @param string $premium_version Premium version ( Sports_Leagues_Premium::VERSION ).
	 *
	 * @return bool
	 */
	public static function is_premium_outdated( string $premium_version ): bool {
		return version_compare( $premium_version, self::MIN_PREMIUM_VERSION, '<' );
	}

	/**
	 * Keeps a Premium older than MIN_PREMIUM_VERSION from starting on this core.
	 *
	 * A customer often gets the free plugin's update from wordpress.org before the Premium one: Premium 0.14.x
	 * only checks for core 0.13.4.1+, then fatals on a role user's game save and its API import cron
	 * ( save_game_statistics() ) and runs its admin screens without scripts. Its hooks() is removed before
	 * plugins_loaded:10 runs it, so nothing of it starts but its Freemius SDK - the Premium update still shows.
	 *
	 * Hooked at plugins_loaded:5. A Premium 0.15+ never matches: it carries a newer VERSION.
	 *
	 * @since 0.15.0
	 *
	 * @param string|null $premium_version Premium version to judge; empty = the active Premium's ( do_action( 'plugins_loaded' ) passes '' ).
	 *
	 * @return void
	 */
	public function stop_outdated_premium( $premium_version = null ) {

		if ( ! is_string( $premium_version ) || '' === $premium_version ) {
			if ( ! class_exists( 'Sports_Leagues_Premium', false ) || ! function_exists( 'sports_leagues_premium' ) ) {
				return;
			}

			$premium_version = defined( 'Sports_Leagues_Premium::VERSION' ) ? (string) Sports_Leagues_Premium::VERSION : '0';
		}

		if ( ! self::is_premium_outdated( (string) $premium_version ) || ! function_exists( 'sports_leagues_premium' ) ) {
			return;
		}

		$this->outdated_premium = (string) $premium_version;

		remove_action( 'plugins_loaded', [ sports_leagues_premium(), 'hooks' ] );
		add_action( 'admin_notices', [ $this, 'notice_outdated_premium' ] );
	}

	/**
	 * Admin notice: the active Premium is too old for this core and doesn't run ( stop_outdated_premium() ).
	 *
	 * @since 0.15.0
	 * @return void
	 */
	public function notice_outdated_premium() {

		if ( '' === $this->outdated_premium || ! current_user_can( 'activate_plugins' ) ) {
			return;
		}

		?>
		<div class="notice notice-error">
			<p>
				<?php
				printf(
					/* translators: 1: installed Premium version, 2: this Sports Leagues version, 3: oldest Premium version that works with it */
					esc_html__( 'Sports Leagues Premium %1$s doesn\'t work with Sports Leagues %2$s, so its features are turned off. Update Sports Leagues Premium to %3$s or newer.', 'sports-leagues' ),
					esc_html( $this->outdated_premium ),
					esc_html( self::VERSION ),
					esc_html( self::MIN_PREMIUM_VERSION )
				);
				?>
				<a href="<?php echo esc_url( self_admin_url( 'plugins.php' ) ); ?>"><?php esc_html_e( 'Go to Plugins', 'sports-leagues' ); ?></a>
			</p>
		</div>
		<?php
	}
}
