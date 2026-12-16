<?php
/**
 * Sports Leagues Config.
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

/**
 * Sports_Leagues_Config class.
 *
 * @since 0.1.0
 */
class Sports_Leagues_Config {

	/**
	 * Standings the Standing Rules tab recalculates per request (`sport-setup/standing-recalc`).
	 *
	 * @since 0.15.0
	 */
	const STANDING_RECALC_BATCH = 10;

	/**
	 * Parent plugin class.
	 *
	 * @var    Sports_Leagues
	 * @since  0.1.0
	 */
	protected $plugin = null;

	/**
	 * Option key
	 *
	 * @var    string
	 * @since  0.1.0
	 */
	public static $key = 'sports_leagues_config';

	/**
	 * Built-in standing columns, in the default table order (slug = the calculator's key).
	 *
	 * @since 0.15.0
	 *
	 * @var string[]
	 */
	public const STANDING_COLUMNS = [ 'played', 'all_win', 'ft_win', 'ov_win', 'pen_win', 'draw', 'all_loss', 'ft_loss', 'ov_loss', 'pen_loss', 'sf', 'sa', 'sd', 'ratio', 'bpts', 'pts' ];

	/**
	 * Sport presets whose games can't end level: their default standing has no Draws column.
	 *
	 * @since 0.15.0
	 *
	 * @var string[]
	 */
	public const NO_DRAW_SPORTS = [ 'basketball', 'volleyball', 'ice_hockey', 'baseball', 'cs', 'dota2', 'lol' ];

	/**
	 * Position tile colours (a position's `color`; the tints live in the admin apps). '' = the default:
	 * the sport preset's colour for that position, else one by its order.
	 *
	 * @since 0.15.0
	 *
	 * @var string[]
	 */
	public const POSITION_COLORS = [ 'blue', 'green', 'amber', 'red', 'purple', 'teal', 'pink', 'gray' ];

	/**
	 * Game outcomes in the order of a preset's `points` list (each gives a `points_{outcome}` key).
	 *
	 * @since 0.15.0
	 *
	 * @var string[]
	 */
	public const POINTS_ORDER = [ 'ft_win', 'ov_win', 'pen_win', 'draw', 'pen_loss', 'ov_loss', 'ft_loss' ];

	/**
	 * Game format types (`format.type`): periods, innings, sets (maps, games) or the final score only.
	 *
	 * @since 0.15.0
	 *
	 * @var string[]
	 */
	public const FORMAT_TYPES = [ 'timed', 'innings', 'sets', 'simple' ];

	/**
	 * What one period is called (`format.periods.word`). Permanent ids: the label is translated on output.
	 *
	 * @since 0.15.0
	 *
	 * @var string[]
	 */
	public const PERIOD_WORDS = [ 'quarter', 'half', 'period', 'inning', 'set', 'map', 'game' ];

	/**
	 * Optional live-scoring extras (`format.extras`): `outs` = the innings out counter.
	 *
	 * @since 0.15.0
	 *
	 * @var string[]
	 */
	public const FORMAT_EXTRAS = [ 'outs' ];

	/**
	 * Option: which sport preset was loaded last and which of its parts (JSON { sport, core, pro, source }).
	 * Premium reads it to offer a preset's `pro` part the site never loaded (0.15.0 Phase 6).
	 *
	 * @since 0.15.0
	 *
	 * @var string
	 */
	public const PRESET_MARKER = 'sl_sport_preset';

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 *
	 * @since  0.1.0
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;
		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 */
	public function hooks() {
		add_action( 'rest_api_init', [ $this, 'add_rest_routes' ] );
	}

	/**
	 * Register REST routes.
	 *
	 * @since 0.13.2
	 */
	public function add_rest_routes() {

		register_rest_route(
			'sports-leagues/v1',
			'/sport-setup/save',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'save_sport_setup_tab' ],
				'permission_callback' => [ $this, 'check_permission' ],
				'args'                => [
					'tab'      => [
						'required' => true,
						'type'     => 'string',
						'enum'     => array_keys( self::get_tab_keys() ),
					],
					'config'   => [
						'required' => true,
						'type'     => 'object',
					],
					// Stats tab only: stat_groups, columns_game, columns_season (any of them).
					'stats'    => [
						'required' => false,
						'type'     => 'object',
					],
					// Game Events tab only: the whole list of event types (Sports_Leagues_Event::sanitize_events()).
					'events'   => [
						'required' => false,
						'type'     => 'array',
					],
					// Standing Rules tab only: ranking, col_order, col_order_mini, pro (Sports_Leagues_Standing::sanitize_rules_settings()).
					'standing' => [
						'required' => false,
						'type'     => 'object',
					],
				],
			]
		);

		register_rest_route(
			'sports-leagues/v1',
			'/sport-setup/preset',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'save_sport_preset' ],
				'permission_callback' => [ $this, 'check_permission' ],
				'args'                => [
					'sport' => [
						'required' => true,
						'type'     => 'string',
						'enum'     => array_keys( self::get_recommended_configs() ),
					],
					// Also load the sport's player stats + game events, into the lists the site has none of.
					'lists' => [
						'required' => false,
						'type'     => 'boolean',
						'default'  => false,
					],
				],
			]
		);

		// Standing Rules tab, after a save that changed the ranking or the Premium columns: one batch per call.
		register_rest_route(
			'sports-leagues/v1',
			'/sport-setup/standing-recalc',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'recalc_linked_standings' ],
				'permission_callback' => [ $this, 'check_permission' ],
				'args'                => [
					// The `last_id` of the previous batch, 0 for the first.
					'after' => [
						'required' => true,
						'type'     => 'integer',
						'minimum'  => 0,
					],
				],
			]
		);
	}

	/**
	 * Recalculate the next batch of standings set to Use Global.
	 *
	 * @since 0.15.0
	 *
	 * @param WP_REST_Request $request Request with `after` (last standing ID done).
	 *
	 * @return WP_REST_Response { last_id, done, total, recalculated, finished }
	 */
	public function recalc_linked_standings( WP_REST_Request $request ) {
		return rest_ensure_response( sports_leagues()->standing->recalculate_linked_batch( (int) $request->get_param( 'after' ), self::STANDING_RECALC_BATCH ) );
	}

	/**
	 * The parts of the Standing Rules that change a linked standing's stored values (not its display).
	 *
	 * Free ranking (order counts); Premium ranking (column + order, not its name); Premium columns by ID
	 * with only the fields the calculation reads - Premium stores each value under its column ID, so
	 * order, name, short name, colours, border, visibility, layout and pin are display-only.
	 *
	 * @since 0.15.0
	 *
	 * @param array $rules Sports_Leagues_Standing::get_rules_settings().
	 *
	 * @return string JSON, to compare a before and an after.
	 */
	private static function get_standing_calc_signature( array $rules ): string {

		$pro_ranking = [];
		$pro_columns = [];

		foreach ( $rules['pro']['ranking'] ?? [] as $rule ) {
			$pro_ranking[] = [ (string) ( $rule['id'] ?? '' ), (string) ( $rule['order'] ?? '' ) ];
		}

		foreach ( $rules['pro']['columns'] ?? [] as $column ) {
			$column = (array) $column;
			$values = [];

			foreach ( [ 'type', 'key', 'games', 'side', 'field_1', 'field_2', 'field_3', 'calc', 'digits' ] as $field ) {
				$values[ $field ] = isset( $column[ $field ] ) && is_scalar( $column[ $field ] ) ? (string) $column[ $field ] : '';
			}

			$pro_columns[ (string) ( $column['id'] ?? '' ) ] = $values;
		}

		ksort( $pro_columns );

		return (string) wp_json_encode( [ array_values( $rules['ranking'] ?? [] ), $pro_ranking, $pro_columns ] );
	}

	/**
	 * Sport Setup routes: administrators only.
	 *
	 * @since 0.15.0
	 *
	 * @return true|WP_Error
	 */
	public function check_permission() {
		if ( current_user_can( 'manage_options' ) ) {
			return true;
		}

		return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to do that.', 'sports-leagues' ), [ 'status' => rest_authorization_required_code() ] );
	}

	/**
	 * Config keys each Sport Setup tab saves (5.4b-d add the other tabs).
	 *
	 * @since 0.15.0
	 *
	 * @return array Tab key => config keys.
	 */
	public static function get_tab_keys(): array {
		return [
			'sport'    => [
				'sport',
				'position',
				'roster_status',
				'roster_groups',
				'game_player_groups',
				'staff_roster_groups',
				'game_staff_groups',
				'official_groups',
				'tournament_types',
				'num_of_periods',
				'overtimes_hide',
				'penalty_hide',
				'format',
			],
			// Player stats are separate options, saved through the `stats` body (Sports_Leagues_Player_Stats).
			'stats'    => [
				'game_team_stats',
			],
			// Game events are a separate option, saved through the `events` body (Sports_Leagues_Event).
			'events'   => [],
			// Ranking + column lists are separate options, saved through the `standing` body (Sports_Leagues_Standing).
			'standing' => array_merge(
				[
					'points_ft_win',
					'points_ov_win',
					'points_pen_win',
					'points_draw',
					'points_pen_loss',
					'points_ov_loss',
					'points_ft_loss',
					'standing_points_hide',
					'bonus_points_hide',
				],
				array_map(
					static function ( $slug ) {
						return 'standing_str__' . $slug;
					},
					self::STANDING_COLUMNS
				),
				[
					'team_series_w',
					'team_series_d',
					'team_series_l',
				]
			),
		];
	}

	/**
	 * Saved values of one Sport Setup tab, with defaults for keys never saved.
	 *
	 * @since 0.15.0
	 *
	 * @param string $tab Tab key.
	 *
	 * @return array Config key => value.
	 */
	public static function get_tab_config( string $tab ): array {

		$defaults = [
			'sport'          => '',
			'num_of_periods' => '3',
			'overtimes_hide' => '',
			'penalty_hide'   => '',
			'team_series_w'  => 'w',
			'team_series_d'  => 'd',
			'team_series_l'  => 'l',
		];

		$config = get_option( self::$key, [] );
		$config = is_array( $config ) ? $config : [];
		$output = [];

		foreach ( self::get_tab_keys()[ $tab ] ?? [] as $config_key ) {
			if ( str_starts_with( $config_key, 'standing_str__' ) ) {
				$defaults[ $config_key ] = [
					'name' => '',
					'abbr' => '',
				];
			} elseif ( str_starts_with( $config_key, 'points_' ) || str_ends_with( $config_key, '_points_hide' ) ) {
				$defaults[ $config_key ] = '';
			}

			$output[ $config_key ] = $config[ $config_key ] ?? ( $defaults[ $config_key ] ?? [] );
		}

		return $output;
	}

	/**
	 * Save one Sport Setup tab: only that tab's keys, merged into the stored config.
	 *
	 * @since 0.15.0
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response|WP_Error
	 */
	public function save_sport_setup_tab( WP_REST_Request $request ) {

		$tab    = $request->get_param( 'tab' );
		$posted = (array) $request->get_param( 'config' );
		$values = [];

		foreach ( self::get_tab_keys()[ $tab ] as $config_key ) {
			if ( array_key_exists( $config_key, $posted ) ) {
				$values[ $config_key ] = $this->sanitize_config_value( $config_key, $posted[ $config_key ] );

				if ( is_wp_error( $values[ $config_key ] ) ) {
					return $values[ $config_key ];
				}
			}
		}

		// A countdown starts at the period length: with none, the Live Desk clock would start at 0:00 and stop.
		$format = $values['format'] ?? [];

		if ( 'timed' === ( $format['type'] ?? '' ) && 'down' === $format['periods']['clock'] && ! $format['periods']['length_sec'] ) {
			return new WP_Error( 'sl_sport_setup_clock_length', __( 'A clock that counts down needs a period length.', 'sports-leagues' ), [ 'status' => 400 ] );
		}

		// Player stats are checked in full before anything is written: a refused delete saves nothing.
		$stat_options = [];
		$posted_stats = $request->get_param( 'stats' );

		if ( 'stats' === $tab && is_array( $posted_stats ) ) {
			$stat_options = sports_leagues()->player_stats->sanitize_stat_options( $posted_stats );

			if ( is_wp_error( $stat_options ) ) {
				return $stat_options;
			}
		}

		// Game events: same rule - a refused delete or a bad row saves nothing.
		$events        = null;
		$posted_events = $request->get_param( 'events' );

		if ( 'events' === $tab && is_array( $posted_events ) ) {
			$events = sports_leagues()->event->sanitize_events( $posted_events );

			if ( is_wp_error( $events ) ) {
				return $events;
			}
		}

		// Standing Rules: ranking + column lists (core) and the Premium columns (filter), all checked first.
		$standing_writes = [];
		$posted_standing = $request->get_param( 'standing' );

		if ( 'standing' === $tab && is_array( $posted_standing ) ) {
			$standing_writes = sports_leagues()->standing->sanitize_rules_settings( $posted_standing );

			if ( is_wp_error( $standing_writes ) ) {
				return $standing_writes;
			}
		}

		if ( empty( $values ) && empty( $stat_options ) && null === $events && empty( $standing_writes ) ) {
			return new WP_Error( 'sl_sport_setup_nothing_to_save', __( 'Nothing to save.', 'sports-leagues' ), [ 'status' => 400 ] );
		}

		// Use Global: a ranking or Premium column change re-places linked standings (the tab runs the batches).
		$rules_before = $standing_writes ? sports_leagues()->standing->get_rules_settings() : [];

		foreach ( $standing_writes as $option_name => $option_value ) {
			// Read by the admin standing screens and the standings set to Use Global (not on every page: no autoload).
			update_option( $option_name, $option_value, false );
		}

		if ( $values ) {
			$this->merge_config( $values, 'tab:' . $tab );
		}

		if ( $stat_options ) {
			sports_leagues()->player_stats->save_stat_options( $stat_options );
		}

		if ( null !== $events ) {
			sports_leagues()->event->save_events( $events );
		}

		$response = [ 'config' => self::get_tab_config( $tab ) ];

		// A sport change on the Sport tab can open or close the Premium preset gap (the row above the tab).
		if ( 'sport' === $tab ) {
			$response['gap'] = (object) self::get_preset_gap();

			// The format in force: with none stored it follows the sport, which this save may have changed.
			$response['format'] = self::get_format();
		}

		if ( 'stats' === $tab ) {
			$response['stats'] = sports_leagues()->player_stats->get_stat_options();
		}

		if ( 'events' === $tab ) {
			$response['events'] = sports_leagues()->event->get_configurator_events();
			$response['usage']  = sports_leagues()->event->get_usage_counts();
		}

		if ( 'standing' === $tab ) {
			$response['standing'] = sports_leagues()->standing->get_rules_settings();

			// Only a change to what the values come from asks for a recalculation (free columns are display-only).
			if ( $rules_before && self::get_standing_calc_signature( $rules_before ) !== self::get_standing_calc_signature( $response['standing'] ) ) {
				$response['recalc'] = [ 'total' => count( sports_leagues()->standing->get_linked_standing_ids() ) ];
			}
		}

		return rest_ensure_response( $response );
	}

	/**
	 * Load a sport preset: replaces the lists it defines, the game structure, the
	 * standing points and the standing column names. Lists the preset doesn't define stay. With `lists`, also the
	 * sport's player stats + game events, each only when the site has none (Sports_Leagues_Sport_Preset_Lists::load()).
	 *
	 * @since 0.15.0
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response { config, lists: { stats, events } (loaded|kept|none|failed; empty without `lists`), pro: bool,
	 *                          gap: get_preset_gap() - {} when nothing is missing }
	 */
	public function save_sport_preset( WP_REST_Request $request ) {

		$loaded = $this->load_preset( (string) $request->get_param( 'sport' ), (bool) $request->get_param( 'lists' ), 'sport-setup' );

		return rest_ensure_response(
			[
				'config' => self::get_tab_config( 'sport' ),
				'lists'  => (object) $loaded['lists'],
				'pro'    => $loaded['pro'],
				'gap'    => (object) self::get_preset_gap(),
			]
		);
	}

	/**
	 * Load a sport preset (Sport Setup, the setup wizard): the core part, the player stats + game events when asked,
	 * then `sport_preset_loaded` (Premium writes the `pro` part there). A sport without a preset (Other) only sets
	 * the sport.
	 *
	 * @since 0.15.0
	 *
	 * @param string $sport  Sport slug (get_sports_available()).
	 * @param bool   $lists  Also load the player stats + game events (Sports_Leagues_Sport_Preset_Lists::load()).
	 * @param string $source Load path: sport-setup, wizard.
	 *
	 * @return array { lists: { stats, events } (empty without `lists`), pro: bool - the `pro` part was written }
	 */
	public function load_preset( string $sport, bool $lists, string $source ): array {

		$preset = self::get_recommended_configs()[ $sport ] ?? null;

		if ( null === $preset ) {
			$this->merge_config( [ 'sport' => $sport ], 'preset:' . $sport );
			self::set_preset_marker( $sport, false, false, $source );

			return [
				'lists' => [],
				'pro'   => false,
			];
		}

		$values = [ 'sport' => $sport ];

		foreach ( [ 'position', 'roster_status', 'roster_groups', 'game_player_groups', 'staff_roster_groups', 'game_staff_groups', 'official_groups', 'game_team_stats' ] as $config_key ) {
			if ( isset( $preset[ $config_key ] ) ) {
				$values[ $config_key ] = $preset[ $config_key ];
			}
		}

		// Only what the preset sets: a key it leaves out keeps the site's value (blanking it wiped the points).
		foreach ( [ 'num_of_periods', 'points_ft_win', 'points_ov_win', 'points_pen_win', 'points_draw', 'points_pen_loss', 'points_ov_loss', 'points_ft_loss', 'bonus_points_hide', 'standing_points_hide', 'overtimes_hide', 'penalty_hide' ] as $config_key ) {
			if ( isset( $preset[ $config_key ] ) ) {
				$values[ $config_key ] = $preset[ $config_key ];
			}
		}

		foreach ( $preset as $config_key => $config_value ) {
			if ( str_starts_with( $config_key, 'standing_str__' ) ) {
				$values[ $config_key ] = $config_value;
			}
		}

		// The format's count and switches land in their stored keys (num_of_periods, overtimes_hide, penalty_hide).
		if ( ! empty( $preset['format'] ) && is_array( $preset['format'] ) ) {
			$format     = self::normalize_format( $preset['format'] );
			$event_keys = Sports_Leagues_Sport_Preset_Lists::get_event_keys_after_load( $sport, $lists );

			// A score button links only to an event the site will have (a site keeping its own events may lack it).
			foreach ( $format['score_actions'] as $index => $score_action ) {
				if ( '' !== $score_action['event'] && ! in_array( $score_action['event'], $event_keys, true ) ) {
					$format['score_actions'][ $index ]['event'] = '';
				}
			}

			[ $values['format'], $format_keys ] = self::split_format( $format );

			$values = array_merge( $values, $format_keys );
		}

		$this->merge_config( $values, 'preset:' . $sport );
		self::set_preset_marker( $sport, true, false, $source );

		// After the config: stat groups point at the positions just saved.
		$loaded_lists = $lists ? Sports_Leagues_Sport_Preset_Lists::load( $sport ) : [];

		/**
		 * A sport preset's core part was loaded (Sport Setup). Premium writes the preset's `pro` part here and
		 * marks it loaded (set_preset_marker()).
		 *
		 * @since 0.15.0
		 *
		 * @param string $sport  Sport slug.
		 * @param array  $preset get_recommended_configs() entry, with its `pro` part when Premium added one.
		 * @param string $source Load path: sport-setup, wizard.
		 */
		do_action( 'sports-leagues/config/sport_preset_loaded', $sport, $preset, $source );

		return [
			'lists' => $loaded_lists,
			'pro'   => self::get_preset_marker()['pro'],
		];
	}

	/**
	 * Record a sport preset load (PRESET_MARKER). Every load path writes it: Sport Setup, the setup wizard, the
	 * SportsPress import (sport set, no preset lists = `core` false).
	 *
	 * @since 0.15.0
	 *
	 * @param string $sport  Sport slug.
	 * @param bool   $core   The preset's core part was loaded.
	 * @param bool   $pro    The preset's `pro` part was loaded.
	 * @param string $source Load path: sport-setup, wizard, sportspress.
	 */
	public static function set_preset_marker( string $sport, bool $core, bool $pro, string $source ): void {
		$marker = [
			'sport'  => sanitize_key( $sport ),
			'core'   => $core,
			'pro'    => $pro,
			'source' => sanitize_key( $source ),
		];

		// Read only by the Dashboard and Sport Setup screens: no autoload.
		update_option( self::PRESET_MARKER, wp_json_encode( $marker ), false );
	}

	/**
	 * The last sport preset load (PRESET_MARKER), or an empty marker when none was recorded.
	 *
	 * @since 0.15.0
	 *
	 * @return array { sport: string, core: bool, pro: bool, source: string }
	 */
	public static function get_preset_marker(): array {
		$stored = get_option( self::PRESET_MARKER, '' );
		$marker = is_string( $stored ) ? json_decode( $stored, true ) : null;
		$marker = is_array( $marker ) ? $marker : [];

		return [
			'sport'  => sanitize_key( (string) ( $marker['sport'] ?? '' ) ),
			'core'   => ! empty( $marker['core'] ),
			'pro'    => ! empty( $marker['pro'] ),
			'source' => sanitize_key( (string) ( $marker['source'] ?? '' ) ),
		];
	}

	/**
	 * A part of the site's sport preset that was never loaded - Premium's `pro` part when core loaded first and
	 * Premium came later. Shown in the Dashboard Setup card and Sport Setup.
	 *
	 * @since 0.15.0
	 *
	 * @return array { sport, label, filled: bool }, [] when nothing is missing.
	 */
	public static function get_preset_gap(): array {

		/**
		 * The part of the site's sport preset that was never loaded (Premium: its `pro` part).
		 *
		 * @since 0.15.0
		 *
		 * @param array $gap { sport, label, filled: bool - the options it would write hold values } or [].
		 */
		$gap = apply_filters( 'sports-leagues/config/preset_gap', [] );

		return is_array( $gap ) ? $gap : [];
	}

	/**
	 * Write Sport Setup values into the keys this site hasn't set; set keys are kept (importers: the site's own
	 * config wins). Every value is cleaned as a Sport Setup save cleans it, and checked before anything is written.
	 *
	 * Unset = the key is missing; `''` for `sport` and the `points_*` keys (`''` = "not set" there); an empty list
	 * for the list keys. `''` on `overtimes_hide` / `penalty_hide` / `*_points_hide` means "shown" - a choice, kept.
	 *
	 * @since 0.15.0
	 *
	 * @param array  $values   Config key => value (Sport Setup tab keys only).
	 * @param string $importer Importer slug for Sport Setup history (e.g. `sportspress`).
	 * @param bool   $dry_run  Check only: the same answer, nothing written (an importer's preview).
	 *
	 * @return array|WP_Error {written: string[] (written, or would be on a dry run), kept: string[] (set keys whose
	 *                        value differs from the one offered)}
	 */
	public function fill_empty( array $values, string $importer = '', bool $dry_run = false ) {

		$allowed = array_merge( ...array_values( self::get_tab_keys() ) );
		$config  = get_option( self::$key, [] );
		$config  = is_array( $config ) ? $config : [];
		$writes  = [];
		$kept    = [];

		foreach ( $values as $config_key => $value ) {
			$config_key = (string) $config_key;

			if ( ! in_array( $config_key, $allowed, true ) ) {
				/* translators: %s: config key. */
				return new WP_Error( 'sl_config_unknown_key', sprintf( __( 'Unknown Sport Setup key "%s".', 'sports-leagues' ), $config_key ) );
			}

			$clean = $this->sanitize_config_value( $config_key, $value );

			if ( is_wp_error( $clean ) ) {
				return $clean;
			}

			$stored = $config[ $config_key ] ?? null;
			$unset  = ! array_key_exists( $config_key, $config )
				|| ( '' === $stored && ( 'sport' === $config_key || str_starts_with( $config_key, 'points_' ) ) )
				|| ( is_array( $stored ) && empty( $stored ) && is_array( $clean ) );

			if ( $unset ) {
				$writes[ $config_key ] = $clean;
			} elseif ( $this->sanitize_config_value( $config_key, $stored ) !== $clean ) {
				// Compared cleaned: a value stored before a field was added (a position's colour) isn't a difference.
				$kept[] = $config_key;
			}
		}

		if ( $writes && ! $dry_run ) {
			$this->merge_config( $writes, 'import:' . sanitize_key( $importer ) );
		}

		return [
			'written' => array_keys( $writes ),
			'kept'    => $kept,
		];
	}

	/**
	 * Merge values into the stored config.
	 *
	 * @since 0.15.0
	 *
	 * @param array  $values Config key => value.
	 * @param string $source Sport Setup history source (Sports_Leagues_Config_History::with_source()).
	 */
	private function merge_config( array $values, string $source ): void {

		$config = get_option( self::$key, [] );
		$config = is_array( $config ) ? $config : [];

		Sports_Leagues_Config_History::with_source(
			$source,
			static function () use ( $config, $values ) {
				// Read on most front-end requests (templates, game editor): autoload.
				update_option( self::$key, array_merge( $config, $values ), true );
			}
		);
	}

	/**
	 * Sanitize one posted Sport Setup value by its key.
	 *
	 * @since 0.15.0
	 *
	 * @param string $config_key Config key.
	 * @param mixed  $value      Posted value.
	 *
	 * @return array|string|WP_Error WP_Error for a value that can't be cleaned without losing what was meant (points).
	 */
	private function sanitize_config_value( string $config_key, $value ) {

		$text = static function ( $raw ): string {
			return is_scalar( $raw ) ? trim( sanitize_text_field( (string) $raw ) ) : '';
		};

		// Standing points: '' = not set, else a whole number from -99 to 999.
		if ( str_starts_with( $config_key, 'points_' ) ) {
			$points = $text( $value );

			if ( '' === $points ) {
				return '';
			}

			if ( ! preg_match( '/^-?\d{1,3}$/', $points ) || (int) $points < -99 ) {
				return new WP_Error(
					'sl_sport_setup_points_invalid',
					/* translators: %s: points value as posted. */
					sprintf( __( 'Points must be a whole number from -99 to 999, "%s" isn\'t.', 'sports-leagues' ), $points ),
					[ 'status' => 400 ]
				);
			}

			return (string) (int) $points;
		}

		// Standing column names: '' keeps the built-in name / abbreviation.
		if ( str_starts_with( $config_key, 'standing_str__' ) ) {
			$names = is_array( $value ) ? $value : [];

			return [
				'name' => $text( $names['name'] ?? '' ),
				'abbr' => mb_substr( $text( $names['abbr'] ?? '' ), 0, 20 ),
			];
		}

		// Form letters (W / D / L): empty saves the default letter, so the form never prints blanks.
		if ( str_starts_with( $config_key, 'team_series_' ) ) {
			$letter = mb_substr( $text( $value ), 0, 5 );

			return '' === $letter ? substr( $config_key, -1 ) : $letter;
		}

		switch ( $config_key ) {
			case 'sport':
				$sport = sanitize_key( $text( $value ) );

				return in_array( $sport, wp_list_pluck( self::get_sports_available(), 'slug' ), true ) ? $sport : '';

			case 'num_of_periods':
				return (string) min( 20, max( 1, absint( $text( $value ) ) ) );

			case 'overtimes_hide':
			case 'penalty_hide':
			case 'standing_points_hide':
			case 'bonus_points_hide':
				return 'hide' === $value ? 'hide' : '';

			case 'roster_status':
				return array_values( array_unique( array_filter( array_map( $text, (array) $value ) ) ) );

			case 'format':
				// Empty = not set: get_format() falls back to the sport preset's format. The count and the
				// switches live in num_of_periods / overtimes_hide / penalty_hide, so they're dropped here.
				return is_array( $value ) && $value ? self::split_format( self::normalize_format( $value ) )[0] : [];
		}

		// Lists of { name, id } items; positions also keep an abbreviation.
		$items = [];
		$ids   = [];

		foreach ( (array) $value as $item ) {
			if ( ! is_array( $item ) ) {
				continue;
			}

			$name = $text( $item['name'] ?? '' );

			if ( '' === $name ) {
				continue;
			}

			// An item keeps its ID for good (saved data maps by it). A duplicate gets "-2", as on add.
			$item_id = $text( $item['id'] ?? '' );
			$item_id = '' === $item_id ? $name : $item_id;
			$base_id = $item_id;
			$counter = 1;

			while ( isset( $ids[ $item_id ] ) ) {
				$item_id = $base_id . '-' . ( ++$counter );
			}

			$ids[ $item_id ] = true;

			$clean = [
				'name' => $name,
				'id'   => $item_id,
			];

			if ( 'position' === $config_key ) {
				$clean['abbr']  = $text( $item['abbr'] ?? '' );
				$clean['color'] = in_array( $item['color'] ?? '', self::POSITION_COLORS, true ) ? $item['color'] : '';
			}

			$items[] = $clean;
		}

		return $items;
	}

	/**
	 * Reads one key of the option row ( `all` = the whole row ).
	 *
	 * @since  0.1.0
	 *
	 * @param  string $key     Options array key
	 * @param  mixed  $default Optional default value
	 * @return mixed           Option value
	 */
	public static function get_value( $key = '', $default = false ) {

		$opts = get_option( self::$key, $default );

		$val = $default;

		if ( 'all' === $key ) {
			$val = $opts;
		} elseif ( is_array( $opts ) && array_key_exists( $key, $opts ) && false !== $opts[ $key ] ) {
			$val = $opts[ $key ];
		}

		return $val;
	}

	/**
	 * Get player positions.
	 *
	 * @return array
	 * @since 0.1.0
	 */
	public function get_player_positions() {

		$options   = [];
		$positions = self::get_value( 'position' );

		if ( empty( $positions ) || ! is_array( $positions ) ) {
			return $options;
		}

		foreach ( $positions as $position ) {
			$options[ $position['id'] ] = $position['name'];
		}

		return $options;
	}

	/**
	 * A position's tile colour: its own one, else the sport preset's colour for the same position ID
	 * (sites set up before 0.15.0 store none). '' = none known: the app picks one by the position's order.
	 *
	 * @param array $position Sport Setup position item [ id, name, abbr, color ].
	 *
	 * @return string One of POSITION_COLORS, or ''.
	 * @since 0.15.0
	 */
	public static function get_position_color( array $position ): string {

		$color = $position['color'] ?? '';

		if ( in_array( $color, self::POSITION_COLORS, true ) ) {
			return $color;
		}

		static $preset_colors = null;

		if ( null === $preset_colors ) {
			$preset_colors = [];
			$sport         = self::get_value( 'sport' );
			$preset        = is_string( $sport ) && $sport ? self::get_recommended_configs()[ $sport ] ?? [] : [];

			foreach ( (array) ( $preset['position'] ?? [] ) as $item ) {
				$preset_colors[ (string) $item['id'] ] = $item['color'];
			}
		}

		return $preset_colors[ (string) ( $position['id'] ?? '' ) ] ?? '';
	}

	/**
	 * The score columns of a game, in order: regular periods, overtimes (extra innings), shootout.
	 *
	 * Labels come from the game format (get_period_label()); the keys are the `_sl_scores_*` keys.
	 * Score only lists none; sets list one column per set (map, game), with no overtime or shootout.
	 *
	 * @param int $overtimes Overtime columns to list (none while overtimes are off in Sport Setup).
	 *
	 * @return array List of [ key, label, kind ] - kind: period, overtime or shootout.
	 * @since 0.15.0
	 */
	public static function get_periods( int $overtimes = 0 ): array {

		$format  = self::get_format();
		$periods = [];

		if ( 'simple' === $format['type'] ) {
			return $periods;
		}

		for ( $number = 1; $number <= $format['periods']['count']; $number++ ) {
			$periods[] = [
				'key'   => 'p' . $number,
				'label' => self::get_period_label( 'p' . $number, $format ),
				'kind'  => 'period',
			];
		}

		if ( $format['overtime']['enabled'] ) {
			for ( $number = 1; $number <= $overtimes; $number++ ) {
				$periods[] = [
					'key'   => 'ov' . $number,
					'label' => self::get_period_label( 'ov' . $number, $format ),
					'kind'  => 'overtime',
				];
			}
		}

		if ( $format['shootout']['enabled'] ) {
			$periods[] = [
				'key'   => 'pen',
				'label' => self::get_period_label( 'pen', $format ),
				'kind'  => 'shootout',
			];
		}

		return $periods;
	}

	/**
	 * How the sport is played (0.15.0 live.md 3.1): the stored `format`, else the sport preset's format
	 * (configs saved before 0.15.0 have none), else periods with the stored number of periods.
	 *
	 * `periods.count`, `overtime.enabled` and `shootout.enabled` are read from num_of_periods / overtimes_hide /
	 * penalty_hide - the stored source, no second copy. `sets.best_of` is the number of periods. Overtime is
	 * only on for periods and innings (extra innings), a shootout only for periods.
	 *
	 * @return array {
	 *     type: timed|innings|sets|simple,
	 *     periods: { count: int, word: string, short: string, length_sec: int, clock: down|up|none },
	 *     overtime: { enabled: bool, short: string, length_sec: int, max: int },
	 *     shootout: { enabled: bool, word: shootout|penalties },
	 *     sets: { best_of: int, points_to: int, decider_to: int, win_by: int },
	 *     score_actions: array[] { id, label, points: int, event },
	 *     extras: string[]
	 * }
	 * @since 0.15.0
	 */
	public static function get_format(): array {

		$config = get_option( self::$key, [] );
		$config = is_array( $config ) ? $config : [];
		$stored = $config['format'] ?? [];
		$source = is_array( $stored ) && $stored ? $stored : ( self::get_preset_format( (string) ( $config['sport'] ?? '' ) ) ?? [] );
		$format = self::normalize_format( $source );
		$type   = $format['type'];

		// The stored keys win; a site that never saved them (a fresh install) takes the preset's value.
		$count = array_key_exists( 'num_of_periods', $config ) ? absint( $config['num_of_periods'] ) : ( $format['periods']['count'] ?? 3 );

		$overtime = array_key_exists( 'overtimes_hide', $config ) ? 'hide' !== $config['overtimes_hide'] : ( $format['overtime']['enabled'] ?? true );
		$shootout = array_key_exists( 'penalty_hide', $config ) ? 'hide' !== $config['penalty_hide'] : ( $format['shootout']['enabled'] ?? true );

		$format['periods']['count']    = min( 20, max( 1, $count ) );
		$format['overtime']['enabled'] = $overtime && in_array( $type, [ 'timed', 'innings' ], true );
		$format['shootout']['enabled'] = $shootout && 'timed' === $type;
		$format['sets']['best_of']     = $format['periods']['count'];

		return $format;
	}

	/**
	 * Short score column label of one `_sl_scores_*` key: `p3` → "Q3", `ov1` → "OT", `ov2` → "2OT" (extra innings
	 * carry on the inning numbers: 10, 11), `pen` → "SO" / "Pen.". An unknown key is returned as it is.
	 *
	 * @param string     $key    Score key.
	 * @param array|null $format get_format() (pass it in a loop), null = read it.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public static function get_period_label( string $key, ?array $format = null ): string {

		$format = $format ?? self::get_format();

		if ( 'pen' === $key ) {
			return 'shootout' === $format['shootout']['word']
				? _x( 'SO', 'score column, short: shootout', 'sports-leagues' )
				: _x( 'Pen.', 'score column, short: penalty shootout', 'sports-leagues' );
		}

		if ( ! preg_match( '/^(p|ov)([1-9]\d*)$/', $key, $matches ) ) {
			return $key;
		}

		$number = (int) $matches[2];

		if ( 'ov' === $matches[1] && 'innings' !== $format['type'] ) {
			if ( 1 === $number ) {
				return $format['overtime']['short'];
			}

			return $number . $format['overtime']['short'];
		}

		if ( 'ov' === $matches[1] ) {
			$number += $format['periods']['count'];
		}

		return $format['periods']['short'] . $number;
	}

	/**
	 * Every score key a game shows, in order: the format's regular periods (more when a game stores more), then
	 * each stored overtime and a stored shootout - whatever Sport Setup hides now, a stored value is listed.
	 *
	 * @param array      $sides  Score arrays of the game (`_sl_scores_home`, `_sl_scores_away`, decoded - a failed
	 *                           json_decode() null is skipped); [] = the format's regular periods only.
	 * @param array|null $format get_format(), null = read it.
	 *
	 * @return string[] Keys: p1..pN, ov1..ovM, pen.
	 * @since 0.15.0
	 */
	public static function get_period_keys( array $sides = [], ?array $format = null ): array {

		$format  = $format ?? self::get_format();
		$highest = [
			'p'   => 'simple' === $format['type'] ? 0 : $format['periods']['count'],
			'ov'  => 0,
			'pen' => 0,
		];

		foreach ( $sides as $scores ) {
			foreach ( is_array( $scores ) ? $scores : [] as $key => $value ) {
				if ( ! is_scalar( $value ) || '' === (string) $value ) {
					continue;
				}

				if ( 'pen' === $key ) {
					$highest['pen'] = 1;
				} elseif ( preg_match( '/^(p|ov)([1-9]\d*)$/', (string) $key, $matches ) ) {
					$highest[ $matches[1] ] = max( $highest[ $matches[1] ], (int) $matches[2] );
				}
			}
		}

		$keys = [];

		foreach ( [ 'p', 'ov' ] as $prefix ) {
			for ( $number = 1; $number <= $highest[ $prefix ]; $number++ ) {
				$keys[] = $prefix . $number;
			}
		}

		if ( $highest['pen'] ) {
			$keys[] = 'pen';
		}

		return $keys;
	}

	/**
	 * A sport preset's `format`, once per request.
	 *
	 * @param string $sport Sport slug.
	 *
	 * @return array|null Null when the sport has no preset or its preset no format.
	 * @since 0.15.0
	 */
	private static function get_preset_format( string $sport ): ?array {

		static $formats = [];

		if ( '' === $sport ) {
			return null;
		}

		if ( ! array_key_exists( $sport, $formats ) ) {
			$preset             = self::get_recommended_configs()[ $sport ] ?? [];
			$formats[ $sport ]  = ! empty( $preset['format'] ) && is_array( $preset['format'] ) ? $preset['format'] : null;
		}

		return $formats[ $sport ];
	}

	/**
	 * A clean game format with every key: unknown keys dropped, values clamped, missing ones defaulted.
	 * `periods.count`, `overtime.enabled` and `shootout.enabled` are kept only when given (a preset sets
	 * them; split_format() moves them to their stored keys).
	 *
	 * @param array $raw Format as posted, stored or preset.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public static function normalize_format( array $raw ): array {

		$text = static function ( $value, int $max ): string {
			return is_scalar( $value ) ? mb_substr( trim( sanitize_text_field( (string) $value ) ), 0, $max ) : '';
		};

		$number = static function ( $value, int $min, int $max, int $fallback ): int {
			return is_numeric( $value ) ? min( $max, max( $min, (int) $value ) ) : $fallback;
		};

		$part = static function ( string $key ) use ( $raw ): array {
			return isset( $raw[ $key ] ) && is_array( $raw[ $key ] ) ? $raw[ $key ] : [];
		};

		$type     = in_array( $raw['type'] ?? '', self::FORMAT_TYPES, true ) ? $raw['type'] : 'timed';
		$periods  = $part( 'periods' );
		$overtime = $part( 'overtime' );
		$shootout = $part( 'shootout' );
		$sets     = $part( 'sets' );

		$default_words = [
			'timed'   => 'period',
			'innings' => 'inning',
			'sets'    => 'set',
			'simple'  => 'period',
		];

		$word = in_array( $periods['word'] ?? '', self::PERIOD_WORDS, true ) ? $periods['word'] : $default_words[ $type ];

		$format = [
			'type'          => $type,
			'periods'       => [
				'word'       => $word,
				// '' = the number alone ("1", "2" - innings); a missing one takes the word's short label.
				'short'      => array_key_exists( 'short', $periods ) ? $text( $periods['short'], 5 ) : self::get_default_period_short( $word ),
				'length_sec' => $number( $periods['length_sec'] ?? 0, 0, 7200, 0 ),
				'clock'      => in_array( $periods['clock'] ?? '', [ 'down', 'up', 'none' ], true ) ? $periods['clock'] : 'none',
			],
			'overtime'      => [
				// Never empty: the first overtime column shows the label alone.
				'short'      => $text( $overtime['short'] ?? '', 5 ) ?: _x( 'OT', 'score column, short: overtime', 'sports-leagues' ),
				'length_sec' => $number( $overtime['length_sec'] ?? 0, 0, 7200, 0 ),
				'max'        => $number( $overtime['max'] ?? 0, 0, 20, 0 ),
			],
			'shootout'      => [
				'word' => in_array( $shootout['word'] ?? '', [ 'shootout', 'penalties' ], true ) ? $shootout['word'] : 'penalties',
			],
			'sets'          => [
				'points_to'  => $number( $sets['points_to'] ?? 25, 1, 999, 25 ),
				// 0 = the deciding set is played to points_to as well.
				'decider_to' => $number( $sets['decider_to'] ?? 0, 0, 999, 0 ),
				'win_by'     => $number( $sets['win_by'] ?? 2, 1, 9, 2 ),
			],
			'score_actions' => [],
			'extras'        => array_values( array_intersect( self::FORMAT_EXTRAS, (array) ( $raw['extras'] ?? [] ) ) ),
		];

		if ( array_key_exists( 'count', $periods ) ) {
			$format['periods']['count'] = $number( $periods['count'], 1, 20, 3 );
		}

		if ( array_key_exists( 'enabled', $overtime ) ) {
			$format['overtime']['enabled'] = (bool) $overtime['enabled'];
		}

		if ( array_key_exists( 'enabled', $shootout ) ) {
			$format['shootout']['enabled'] = (bool) $shootout['enabled'];
		}

		// Score buttons: an id is permanent once saved (a duplicate gets "-2", as list items do).
		$ids = [];

		foreach ( (array) ( $raw['score_actions'] ?? [] ) as $action ) {
			if ( count( $format['score_actions'] ) >= 20 ) {
				break;
			}

			if ( ! is_array( $action ) ) {
				continue;
			}

			$label  = $text( $action['label'] ?? '', 30 );
			$points = $number( $action['points'] ?? 0, -99, 99, 0 );

			if ( '' === $label || 0 === $points ) {
				continue;
			}

			$base_id   = sanitize_key( (string) ( is_scalar( $action['id'] ?? '' ) ? ( $action['id'] ?? '' ) : '' ) );
			$base_id   = '' === $base_id ? ( sanitize_key( str_replace( ' ', '-', $label ) ) ?: 'score' ) : $base_id;
			$action_id = $base_id;
			$counter   = 1;

			while ( isset( $ids[ $action_id ] ) ) {
				$action_id = $base_id . '-' . ( ++$counter );
			}

			$ids[ $action_id ] = true;

			$format['score_actions'][] = [
				'id'     => $action_id,
				'label'  => $label,
				'points' => $points,
				'event'  => sanitize_key( is_scalar( $action['event'] ?? '' ) ? (string) ( $action['event'] ?? '' ) : '' ),
			];
		}

		return $format;
	}

	/**
	 * Split a normalized format into what `format` stores and the values of the keys that hold its count and
	 * switches (num_of_periods, overtimes_hide, penalty_hide) - only those the format gives.
	 *
	 * @param array $format normalize_format() output.
	 *
	 * @return array [ array $stored_format, array $config_values ]
	 * @since 0.15.0
	 */
	private static function split_format( array $format ): array {

		$values = [];

		if ( isset( $format['periods']['count'] ) ) {
			$values['num_of_periods'] = (string) $format['periods']['count'];
		}

		if ( isset( $format['overtime']['enabled'] ) ) {
			$values['overtimes_hide'] = $format['overtime']['enabled'] ? '' : 'hide';
		}

		if ( isset( $format['shootout']['enabled'] ) ) {
			$values['penalty_hide'] = $format['shootout']['enabled'] ? '' : 'hide';
		}

		unset( $format['periods']['count'], $format['overtime']['enabled'], $format['shootout']['enabled'], $format['sets']['best_of'] );

		return [ $format, $values ];
	}

	/**
	 * Short label a period word starts with when the format gives none (Q, H, P, S, M, G; innings: the number alone).
	 *
	 * @param string $word One of PERIOD_WORDS.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	private static function get_default_period_short( string $word ): string {

		switch ( $word ) {
			case 'quarter':
				return _x( 'Q', 'score column, short: quarter', 'sports-leagues' );
			case 'half':
				return _x( 'H', 'score column, short: half', 'sports-leagues' );
			case 'set':
				return _x( 'S', 'score column, short: set', 'sports-leagues' );
			case 'map':
				return _x( 'M', 'score column, short: map', 'sports-leagues' );
			case 'game':
				return _x( 'G', 'score column, short: game', 'sports-leagues' );
			case 'inning':
				return '';
		}

		return _x( 'P', 'score column, short: period', 'sports-leagues' );
	}

	/**
	 * Returns config options for selected value.
	 *
	 * @param string $value
	 *
	 * @return array
	 * @since 0.1.0
	 */
	public function get_options( $value ) {

		$options = self::get_value( $value );

		if ( ! empty( $options ) && is_array( $options ) ) {
			return $options;
		}

		return [];
	}

	/**
	 * Get Standing config data.
	 *
	 * @return array
	 * @since 0.1.0
	 */
	public function get_standing_config() {

		$options = [];

		$columns = [
			'played'   => esc_html__( 'Played', 'sports-leagues' ),
			'all_win'  => esc_html__( 'Win - all', 'sports-leagues' ),
			'ft_win'   => esc_html__( 'Win - full time', 'sports-leagues' ),
			'ov_win'   => esc_html__( 'Win - overtime', 'sports-leagues' ),
			'pen_win'  => esc_html__( 'Win - penalty', 'sports-leagues' ),
			'draw'     => esc_html__( 'Draw', 'sports-leagues' ),
			'all_loss' => esc_html__( 'Loss - all', 'sports-leagues' ),
			'ft_loss'  => esc_html__( 'Loss - full time', 'sports-leagues' ),
			'ov_loss'  => esc_html__( 'Loss - overtime', 'sports-leagues' ),
			'pen_loss' => esc_html__( 'Loss - penalty', 'sports-leagues' ),
			'sf'       => esc_html__( 'Scores - for', 'sports-leagues' ),
			'sa'       => esc_html__( 'Scores - against', 'sports-leagues' ),
			'sd'       => esc_html__( 'Scores - difference', 'sports-leagues' ),
			'ratio'    => esc_html__( 'Ratio (win/played)', 'sports-leagues' ),
			'bpts'     => esc_html__( 'Bonus Points', 'sports-leagues' ),
			'pts'      => esc_html__( 'Points', 'sports-leagues' ),
		];

		foreach ( $columns as $key => $origin ) {

			$option_value = self::get_value( 'standing_str__' . sanitize_key( $key ) );

			$options[ $key ] = [
				'origin' => $origin,
				'key'    => $key,
				'abbr'   => empty( $option_value['abbr'] ) ? $key : $option_value['abbr'],
				'name'   => empty( $option_value['name'] ) ? $origin : $option_value['name'],
			];
		}

		return $options;
	}

	/**
	 * Get available sports for configuration.
	 *
	 * Every sport with a preset (get_recommended_configs()) is listed here too: the `sport` sanitizer stores ''
	 * for a slug missing from this list. The icon is drawn from `admin/data/icons.json`, keyed by the slug.
	 *
	 * @return array Array of sports with slug and title.
	 * @since 0.14.1
	 * @since 0.15.0 12 more sports (Phase 6 slugs: permanent config ids); the emoji `icon` is gone.
	 */
	public static function get_sports_available() {
		return [
			[
				'slug'  => 'basketball',
				'title' => esc_html__( 'Basketball', 'sports-leagues' ),
			],
			[
				'slug'  => 'handball',
				'title' => esc_html__( 'Handball', 'sports-leagues' ),
			],
			[
				'slug'  => 'rugby',
				'title' => esc_html__( 'Rugby', 'sports-leagues' ),
			],
			[
				'slug'  => 'football',
				'title' => esc_html__( 'American football', 'sports-leagues' ),
			],
			[
				'slug'  => 'ice_hockey',
				'title' => esc_html__( 'Ice hockey', 'sports-leagues' ),
			],
			[
				'slug'  => 'volleyball',
				'title' => esc_html__( 'Volleyball', 'sports-leagues' ),
			],
			[
				'slug'  => 'baseball',
				'title' => esc_html__( 'Baseball', 'sports-leagues' ),
			],
			[
				'slug'  => 'cricket',
				'title' => esc_html__( 'Cricket', 'sports-leagues' ),
			],
			[
				'slug'  => 'aussie_rules',
				'title' => esc_html__( 'Australian rules football', 'sports-leagues' ),
			],
			[
				'slug'  => 'water_polo',
				'title' => esc_html__( 'Water polo', 'sports-leagues' ),
			],
			[
				'slug'  => 'netball',
				'title' => esc_html__( 'Netball', 'sports-leagues' ),
			],
			[
				'slug'  => 'floorball',
				'title' => esc_html__( 'Floorball', 'sports-leagues' ),
			],
			[
				'slug'  => 'lacrosse',
				'title' => esc_html__( 'Lacrosse', 'sports-leagues' ),
			],
			[
				'slug'  => 'field_hockey',
				'title' => esc_html__( 'Field hockey', 'sports-leagues' ),
			],
			[
				'slug'  => 'cs',
				'title' => esc_html__( 'Counter-Strike', 'sports-leagues' ),
			],
			[
				'slug'  => 'dota2',
				'title' => esc_html__( 'Dota 2', 'sports-leagues' ),
			],
			[
				'slug'  => 'lol',
				'title' => esc_html__( 'League of Legends', 'sports-leagues' ),
			],
			[
				'slug'  => 'other',
				'title' => esc_html__( 'Other', 'sports-leagues' ),
			],
		];
	}

	/**
	 * Get recommended configurations for all sports.
	 *
	 * Each preset has a core part (the Sport Setup keys below) and an optional `pro` part that Premium adds
	 * through the `sports-leagues/config/sport_presets` filter - the free plugin carries no Premium data.
	 *
	 * Raw shape, parsed into arrays ready for saving:
	 * - `format`: the game format (normalize_format()); it also gives num_of_periods / overtimes_hide /
	 *   penalty_hide, which the parser adds from it (one source per preset).
	 * - `points`: 7 numbers in POINTS_ORDER order, all set in every preset (a preset load no longer blanks
	 *   the keys it leaves out, so a missing one would keep the previous sport's value).
	 * - `standing_points_hide` / `bonus_points_hide`: set in every preset, for the same reason.
	 *
	 * @return array Associative array of sport configs keyed by sport slug.
	 * @since 0.14.1
	 * @since 0.15.0 `format`, `points` and the hide flags in every preset; 12 more sports; the `pro` filter.
	 */
	public static function get_recommended_configs() {

		$timed = static function ( int $count, string $word, int $length_min, string $clock, bool $overtime, int $overtime_min, string $shootout = '' ): array {
			return [
				'type'     => 'timed',
				'periods'  => [
					'count'      => $count,
					'word'       => $word,
					'length_sec' => $length_min * MINUTE_IN_SECONDS,
					'clock'      => $clock,
				],
				'overtime' => [
					'enabled'    => $overtime,
					'length_sec' => $overtime_min * MINUTE_IN_SECONDS,
				],
				'shootout' => [
					'enabled' => '' !== $shootout,
					'word'    => '' === $shootout ? 'penalties' : $shootout,
				],
			];
		};

		$sets = static function ( int $best_of, string $word, int $points_to, int $decider_to, int $win_by ): array {
			return [
				'type'     => 'sets',
				'periods'  => [
					'count' => $best_of,
					'word'  => $word,
				],
				'overtime' => [ 'enabled' => false ],
				'shootout' => [ 'enabled' => false ],
				'sets'     => [
					'points_to'  => $points_to,
					'decider_to' => $decider_to,
					'win_by'     => $win_by,
				],
			];
		};

		// $event: the sport's preset game event the button writes (Sports_Leagues_Sport_Preset_Lists slug).
		$action = static function ( string $id, string $label, int $points, string $event = '' ): array {
			return [
				'id'     => $id,
				'label'  => $label,
				'points' => $points,
				'event'  => $event,
			];
		};

		$goal = [ $action( 'goal', esc_html_x( 'Goal', 'score button', 'sports-leagues' ), 1 ) ];

		// Sports whose preset event list has a Goal (ice hockey, handball).
		$goal_event = [ $action( 'goal', esc_html_x( 'Goal', 'score button', 'sports-leagues' ), 1, 'goal' ) ];

		$esports_format = static function ( array $format ) use ( $action ): array {
			$format['score_actions'] = [ $action( 'game', esc_html_x( 'Game won', 'score button', 'sports-leagues' ), 1 ) ];

			return $format;
		};

		// Raw recommended config with translatable strings.
		$raw_config = [
			'basketball'   => [
				'title'                  => esc_html__( 'Basketball', 'sports-leagues' ),
				'position'               => esc_html_x( 'Point Guard|P-G;Shooting Guard|S-G;Small Forward|S-F;Power Forward|P-F;Center|C;Power Forward and Center|C-F;Point Guard and Shooting Guard|G;Forward Center|F-C;Small Forward and Power Forward|F;Shooting Guard and Small Forward|G-F', 'config basketball: position', 'sports-leagues' ),
				'position_colors'        => 'blue;blue;green;green;red;purple;blue;purple;green;teal',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config basketball: roster-status', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Starters;Bench', 'config basketball: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Field Goals %;Three Pointers %;Free Throws %;Rebounds;Assists;Steals;Blocks;Turnovers;Fouls', 'config basketball: game-team-stats', 'sports-leagues' ),
				'format'                 => array_merge(
					$timed( 4, 'quarter', 12, 'down', true, 5 ),
					[
						'score_actions' => [
							$action( 'free-throw', esc_html_x( 'Free throw', 'score button', 'sports-leagues' ), 1, 'free_throw' ),
							$action( 'two-pointer', esc_html_x( 'Two-pointer', 'score button', 'sports-leagues' ), 2, 'two_pointer' ),
							$action( 'three-pointer', esc_html_x( 'Three-pointer', 'score button', 'sports-leagues' ), 3, 'three_pointer' ),
						],
					]
				),
				// FIBA: 2 for a win, 1 for a loss.
				'points'                 => [ 2, 2, 2, 1, 1, 1, 1 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__all_win'  => esc_html_x( 'Wins|W', 'config basketball: standing_str__all_win', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Losses|L', 'config basketball: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__ratio'    => esc_html_x( 'Winning Percentage|PCT', 'config basketball: standing_str__ratio', 'sports-leagues' ),
			],
			'ice_hockey'   => [
				'title'                  => esc_html__( 'Ice hockey', 'sports-leagues' ),
				'position'               => esc_html_x( 'Goaltender|G;Left Defenceman|L;Right Defenceman|R;Left Wing|LW;Centre|C;Right Wing|RW', 'config ice_hockey: position', 'sports-leagues' ),
				'position_colors'        => 'blue;green;green;red;red;red',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config ice_hockey: roster-status', 'sports-leagues' ),
				'roster_groups'          => esc_html_x( 'Goalies;Defense;Forwards', 'config ice_hockey: roster-groups', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Goalies;Defense;Forwards', 'config ice_hockey: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Shots;Hits;Faceoffs Won;Power Play Opportunities;Total Penalties;Penalty Minutes;Blocked Shots;Takeaways;Giveaways', 'config ice_hockey: game-team-stats', 'sports-leagues' ),
				'format'                 => array_merge( $timed( 3, 'period', 20, 'down', true, 5, 'shootout' ), [ 'score_actions' => $goal_event ] ),
				'points'                 => [ 2, 2, 2, 1, 1, 1, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Games Played|GP', 'config ice_hockey: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Wins|W', 'config ice_hockey: standing_str__all_win', 'sports-leagues' ),
				'standing_str__ft_loss'  => esc_html_x( 'Losses|L', 'config ice_hockey: standing_str__ft_loss', 'sports-leagues' ),
				'standing_str__ov_loss'  => esc_html_x( 'Overtime Losses|OTL', 'config ice_hockey: standing_str_ov_loss', 'sports-leagues' ),
				'standing_str__pen_loss' => esc_html_x( 'Shootout Losses|SOL', 'config ice_hockey: standing_str_pen_loss', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Total Points|PTS', 'config ice_hockey: standing_str__pts', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Goals For|GF', 'config ice_hockey: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Goals Against|GA', 'config ice_hockey: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Goal Differential|DIFF', 'config ice_hockey: standing_str__sd', 'sports-leagues' ),
			],
			'handball'     => [
				'title'                  => esc_html__( 'Handball', 'sports-leagues' ),
				'position'               => esc_html_x( 'Goalkeeper|GK;Left Back|LB;Centre Back|CB;Right Back|RB;Left Winger|LW;Right Winger|RW;Line Player|LP', 'config handball: position', 'sports-leagues' ),
				'position_colors'        => 'blue;green;green;green;amber;amber;red',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config handball: roster-status', 'sports-leagues' ),
				'roster_groups'          => esc_html_x( 'Goalkeepers;Field players', 'config handball: roster-groups', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Lineups;Substitutes', 'config handball: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Total Shots;Total Goals;7m Shots;7m Goals;Total Misses;Technical Faults;2 min Suspensions;Warnings;Disqualifications', 'config handball: game-team-stats', 'sports-leagues' ),
				'format'                 => array_merge( $timed( 2, 'half', 30, 'up', false, 5 ), [ 'score_actions' => $goal_event ] ),
				'points'                 => [ 2, 2, 2, 1, 0, 0, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Played|Pld', 'config handball: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Won|W', 'config handball: standing_str__all_win', 'sports-leagues' ),
				'standing_str__draw'     => esc_html_x( 'Drawn|D', 'config handball: standing_str__draw', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Lost|L', 'config handball: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Goals For|GF', 'config handball: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Goals Against|GA', 'config handball: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Goal Difference|GD', 'config handball: standing_str__sd', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config handball: standing_str__pts', 'sports-leagues' ),
			],
			'rugby'        => [
				'title'                  => esc_html__( 'Rugby', 'sports-leagues' ),
				'position'               => esc_html_x( 'Full back;Right wing;Outside centre;Inside centre;Left wing;Fly-half;Scrum-half;Loosehead prop;Hooker;Tighthead prop;Lock;Blindside flanker;Openside flanker;Number eight', 'config rugby: position', 'sports-leagues' ),
				'position_colors'        => 'blue;teal;green;green;teal;amber;amber;red;red;red;purple;pink;pink;pink',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config rugby: roster-status', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Lineups;Substitutes', 'config rugby: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Possession;Territory;Clean breaks;Defenders beaten;Rucks won%;Mauls won;Offloads;Turnovers won;Tackles made;Tackles missed;Tackle success %;Lineouts won;Lineouts lost;Scrums won;Scrums lost;Restarts won;Restarts lost;Penalties conceded;Yellow cards;Red cards', 'config rugby: game-team-stats', 'sports-leagues' ),
				'format'                 => array_merge(
					$timed( 2, 'half', 40, 'up', false, 10 ),
					[
						'score_actions' => [
							$action( 'try', esc_html_x( 'Try', 'score button', 'sports-leagues' ), 5, 'try' ),
							$action( 'conversion', esc_html_x( 'Conversion', 'score button', 'sports-leagues' ), 2, 'conversion' ),
							$action( 'penalty', esc_html_x( 'Penalty goal', 'score button', 'sports-leagues' ), 3, 'penalty_goal' ),
							$action( 'drop-goal', esc_html_x( 'Drop goal', 'score button', 'sports-leagues' ), 3, 'drop_goal' ),
						],
					]
				),
				'points'                 => [ 4, 4, 4, 2, 0, 0, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => '',
				'standing_str__played'   => esc_html_x( 'Played|P', 'config rugby: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Win|W', 'config rugby: standing_str__all_win', 'sports-leagues' ),
				'standing_str__draw'     => esc_html_x( 'Draw|D', 'config rugby: standing_str__draw', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Lose|L', 'config rugby: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Points For|PF', 'config rugby: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Points Against|PA', 'config rugby: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Points Difference|PD', 'config rugby: standing_str__sd', 'sports-leagues' ),
				'standing_str__bpts'     => esc_html_x( 'Bonus Points|BP', 'config rugby: standing_str__bpts', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config rugby: standing_str__pts', 'sports-leagues' ),
			],
			'football'     => [
				'title'                => esc_html__( 'American football', 'sports-leagues' ),
				'position'             => esc_html_x( 'Safety|S;Cornerback|CB;Defensive end|DE;Defensive tackle|DT;Fullback|FB;Guard|G;Linebacker|LB;Long snapper|LS;Offensive tackle|OT;Punter|P;Placekicker|PK;Quarterback|QB;Running back|RB;Tight end|TE;Wide receiver|WR', 'config football: position', 'sports-leagues' ),
				'position_colors'      => 'pink;pink;red;red;teal;purple;amber;gray;purple;gray;gray;blue;teal;green;green',
				'roster_status'        => esc_html_x( 'in team;on loan;on trial', 'config football: roster-status', 'sports-leagues' ),
				'game_team_stats'      => esc_html_x( 'Total 1st Downs;Passing 1st Downs;Rushing 1st Downs;1st Downs from Penalties;Total Plays;Total Yards;Yards per Play;Total Drives;Total Passing;Yards per Pass;Interceptions Thrown;Sacks-Yards Lost;Total Rushing;Rushing Attempts;Yards per Rush;Penalties;Total Turnovers;Fumbles lost;Turnovers Interceptions;Possession;Total Interceptions;Total Safeties', 'config football: game-team-stats', 'sports-leagues' ),
				'format'               => array_merge(
					$timed( 4, 'quarter', 15, 'down', true, 10 ),
					[
						'score_actions' => [
							$action( 'touchdown', esc_html_x( 'Touchdown', 'score button', 'sports-leagues' ), 6, 'touchdown' ),
							$action( 'extra-point', esc_html_x( 'Extra point', 'score button', 'sports-leagues' ), 1, 'extra_point' ),
							$action( 'two-point', esc_html_x( 'Two-point conversion', 'score button', 'sports-leagues' ), 2, 'two_point' ),
							$action( 'field-goal', esc_html_x( 'Field goal', 'score button', 'sports-leagues' ), 3, 'field_goal' ),
							$action( 'safety', esc_html_x( 'Safety', 'score button', 'sports-leagues' ), 2, 'safety' ),
						],
					]
				),
				// Ranked by winning percentage; points hidden (a tie = half a win, as 2 / 1 / 0).
				'points'               => [ 2, 2, 2, 1, 0, 0, 0 ],
				'standing_points_hide' => 'hide',
				'bonus_points_hide'    => 'hide',
			],
			'volleyball'   => [
				'title'                  => esc_html__( 'Volleyball', 'sports-leagues' ),
				'position'               => esc_html_x( 'Setter|S;Outside Hitter|OH;Opposite|OPP;Middle Blocker|MB;Libero|L;Defensive Specialist|DS', 'config volleyball: position', 'sports-leagues' ),
				'position_colors'        => 'blue;red;red;green;amber;teal',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config volleyball: roster-status', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Starters;Substitutes', 'config volleyball: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Attacks;Kills;Attack %;Aces;Service Errors;Blocks;Digs;Receptions;Reception %', 'config volleyball: game-team-stats', 'sports-leagues' ),
				'format'                 => array_merge(
					$sets( 5, 'set', 25, 15, 2 ),
					[ 'score_actions' => [ $action( 'point', esc_html_x( 'Point', 'score button', 'sports-leagues' ), 1 ) ] ]
				),
				// 3-0 / 3-1 = 3 / 0, 3-2 = 2 / 1 (a 3-2 game is recorded as an overtime outcome).
				'points'                 => [ 3, 2, 2, 1, 1, 1, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Matches Played|MP', 'config volleyball: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Won|W', 'config volleyball: standing_str__all_win', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Lost|L', 'config volleyball: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Sets Won|SW', 'config volleyball: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Sets Lost|SL', 'config volleyball: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Set Difference|SD', 'config volleyball: standing_str__sd', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config volleyball: standing_str__pts', 'sports-leagues' ),
			],
			'baseball'     => [
				'title'                  => esc_html__( 'Baseball', 'sports-leagues' ),
				'position'               => esc_html_x( 'Pitcher|P;Catcher|C;First Baseman|1B;Second Baseman|2B;Third Baseman|3B;Shortstop|SS;Left Fielder|LF;Center Fielder|CF;Right Fielder|RF;Designated Hitter|DH', 'config baseball: position', 'sports-leagues' ),
				'position_colors'        => 'blue;purple;green;green;green;green;red;red;red;gray',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config baseball: roster-status', 'sports-leagues' ),
				'roster_groups'          => esc_html_x( 'Pitchers;Catchers;Infielders;Outfielders', 'config baseball: roster-groups', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Starting Lineup;Bench', 'config baseball: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Hits;Errors;Left on Base;Home Runs;Strikeouts;Walks;Stolen Bases;Batting Average', 'config baseball: game-team-stats', 'sports-leagues' ),
				'format'                 => [
					'type'          => 'innings',
					'periods'       => [
						'count' => 9,
						'word'  => 'inning',
						'short' => '',
					],
					'overtime'      => [ 'enabled' => true ],
					'shootout'      => [ 'enabled' => false ],
					'score_actions' => [ $action( 'run', esc_html_x( 'Run', 'score button', 'sports-leagues' ), 1 ) ],
					'extras'        => [ 'outs' ],
				],
				// Ranked by winning percentage; points hidden.
				'points'                 => [ 1, 1, 1, 0, 0, 0, 0 ],
				'standing_points_hide'   => 'hide',
				'bonus_points_hide'      => 'hide',
				'standing_str__all_win'  => esc_html_x( 'Wins|W', 'config baseball: standing_str__all_win', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Losses|L', 'config baseball: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__ratio'    => esc_html_x( 'Winning Percentage|PCT', 'config baseball: standing_str__ratio', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Runs Scored|RS', 'config baseball: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Runs Allowed|RA', 'config baseball: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Run Differential|DIFF', 'config baseball: standing_str__sd', 'sports-leagues' ),
			],
			'cricket'      => [
				'title'                  => esc_html__( 'Cricket', 'sports-leagues' ),
				'position'               => esc_html_x( 'Batter|BAT;Bowler|BOWL;All-rounder|AR;Wicket-keeper|WK', 'config cricket: position', 'sports-leagues' ),
				'position_colors'        => 'blue;red;green;amber',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config cricket: roster-status', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Playing XI;Substitutes', 'config cricket: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Runs;Wickets;Overs;Run Rate;Fours;Sixes;Extras;Wides;No-balls', 'config cricket: game-team-stats', 'sports-leagues' ),
				// Final score only: runs / wickets don't fit the period score columns.
				'format'                 => [
					'type'     => 'simple',
					'periods'  => [ 'count' => 1 ],
					'overtime' => [ 'enabled' => false ],
					'shootout' => [ 'enabled' => false ],
				],
				// A tie or no result = 1.
				'points'                 => [ 2, 2, 2, 1, 0, 0, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Matches|M', 'config cricket: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Won|W', 'config cricket: standing_str__all_win', 'sports-leagues' ),
				'standing_str__draw'     => esc_html_x( 'Tied / No result|T', 'config cricket: standing_str__draw', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Lost|L', 'config cricket: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Runs For|RF', 'config cricket: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Runs Against|RA', 'config cricket: standing_str__sa', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config cricket: standing_str__pts', 'sports-leagues' ),
			],
			'aussie_rules' => [
				'title'                  => esc_html__( 'Australian rules football', 'sports-leagues' ),
				'position'               => esc_html_x( 'Defender|DEF;Midfielder|MID;Ruck|RUC;Forward|FWD', 'config aussie_rules: position', 'sports-leagues' ),
				'position_colors'        => 'blue;green;purple;red',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config aussie_rules: roster-status', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Starting;Interchange', 'config aussie_rules: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Disposals;Kicks;Handballs;Marks;Tackles;Hitouts;Clearances;Inside 50s;Free Kicks For;Free Kicks Against', 'config aussie_rules: game-team-stats', 'sports-leagues' ),
				'format'                 => array_merge(
					$timed( 4, 'quarter', 20, 'up', false, 5 ),
					[
						'score_actions' => [
							$action( 'goal', esc_html_x( 'Goal', 'score button', 'sports-leagues' ), 6 ),
							$action( 'behind', esc_html_x( 'Behind', 'score button', 'sports-leagues' ), 1 ),
						],
					]
				),
				// Premiership points 4 / 2 / 0. The percentage column is Premium's (the preset's `pro` part).
				'points'                 => [ 4, 4, 4, 2, 0, 0, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Played|P', 'config aussie_rules: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Won|W', 'config aussie_rules: standing_str__all_win', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Lost|L', 'config aussie_rules: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__draw'     => esc_html_x( 'Drawn|D', 'config aussie_rules: standing_str__draw', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Points For|PF', 'config aussie_rules: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Points Against|PA', 'config aussie_rules: standing_str__sa', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Premiership Points|Pts', 'config aussie_rules: standing_str__pts', 'sports-leagues' ),
			],
			'water_polo'   => [
				'title'                  => esc_html__( 'Water polo', 'sports-leagues' ),
				'position'               => esc_html_x( 'Goalkeeper|GK;Centre Forward|CF;Centre Back|CB;Wing|W;Driver|D;Point|P', 'config water_polo: position', 'sports-leagues' ),
				'position_colors'        => 'blue;red;green;amber;amber;teal',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config water_polo: roster-status', 'sports-leagues' ),
				'roster_groups'          => esc_html_x( 'Goalkeepers;Field players', 'config water_polo: roster-groups', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Starting Seven;Substitutes', 'config water_polo: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Shots;Goals;Exclusions;Penalties;Steals;Blocks;Turnovers;Sprints Won', 'config water_polo: game-team-stats', 'sports-leagues' ),
				'format'                 => array_merge( $timed( 4, 'quarter', 8, 'down', false, 3, 'penalties' ), [ 'score_actions' => $goal ] ),
				// A draw goes to penalties: 3 for a win, 2 / 1 after penalties.
				'points'                 => [ 3, 2, 2, 1, 1, 1, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Played|P', 'config water_polo: standing_str__played', 'sports-leagues' ),
				'standing_str__ft_win'   => esc_html_x( 'Won|W', 'config water_polo: standing_str__ft_win', 'sports-leagues' ),
				'standing_str__pen_win'  => esc_html_x( 'Won on Penalties|PW', 'config water_polo: standing_str__pen_win', 'sports-leagues' ),
				'standing_str__pen_loss' => esc_html_x( 'Lost on Penalties|PL', 'config water_polo: standing_str__pen_loss', 'sports-leagues' ),
				'standing_str__ft_loss'  => esc_html_x( 'Lost|L', 'config water_polo: standing_str__ft_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Goals For|GF', 'config water_polo: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Goals Against|GA', 'config water_polo: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Goal Difference|GD', 'config water_polo: standing_str__sd', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config water_polo: standing_str__pts', 'sports-leagues' ),
			],
			'netball'      => [
				'title'                  => esc_html__( 'Netball', 'sports-leagues' ),
				'position'               => esc_html_x( 'Goal Shooter|GS;Goal Attack|GA;Wing Attack|WA;Centre|C;Wing Defence|WD;Goal Defence|GD;Goal Keeper|GK', 'config netball: position', 'sports-leagues' ),
				'position_colors'        => 'red;red;amber;green;teal;blue;blue',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config netball: roster-status', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Starting Seven;Bench', 'config netball: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Goals;Goal Attempts;Shooting %;Centre Pass Receives;Feeds;Gains;Intercepts;Rebounds;Penalties;Turnovers', 'config netball: game-team-stats', 'sports-leagues' ),
				'format'                 => array_merge( $timed( 4, 'quarter', 15, 'down', false, 7 ), [ 'score_actions' => $goal ] ),
				'points'                 => [ 2, 2, 2, 1, 0, 0, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Played|P', 'config netball: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Won|W', 'config netball: standing_str__all_win', 'sports-leagues' ),
				'standing_str__draw'     => esc_html_x( 'Drawn|D', 'config netball: standing_str__draw', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Lost|L', 'config netball: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Goals For|GF', 'config netball: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Goals Against|GA', 'config netball: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Goal Difference|GD', 'config netball: standing_str__sd', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config netball: standing_str__pts', 'sports-leagues' ),
			],
			'floorball'    => [
				'title'                 => esc_html__( 'Floorball', 'sports-leagues' ),
				'position'              => esc_html_x( 'Goalkeeper|GK;Defender|D;Centre|C;Forward|F', 'config floorball: position', 'sports-leagues' ),
				'position_colors'       => 'blue;green;amber;red',
				'roster_status'         => esc_html_x( 'in team;on loan;on trial', 'config floorball: roster-status', 'sports-leagues' ),
				'roster_groups'         => esc_html_x( 'Goalkeepers;Defenders;Forwards', 'config floorball: roster-groups', 'sports-leagues' ),
				'game_player_groups'    => esc_html_x( 'Goalkeepers;Defenders;Forwards', 'config floorball: game-player-groups', 'sports-leagues' ),
				'game_team_stats'       => esc_html_x( 'Shots;Shots on Goal;Saves;Penalty Minutes;Power Play Goals;Faceoffs Won;Blocked Shots', 'config floorball: game-team-stats', 'sports-leagues' ),
				'format'                => array_merge( $timed( 3, 'period', 20, 'down', true, 10, 'penalties' ), [ 'score_actions' => $goal ] ),
				// 3 for a win, 2 / 1 after overtime or penalty shots.
				'points'                => [ 3, 2, 2, 1, 1, 1, 0 ],
				'standing_points_hide'  => '',
				'bonus_points_hide'     => 'hide',
				'standing_str__played'  => esc_html_x( 'Games Played|GP', 'config floorball: standing_str__played', 'sports-leagues' ),
				'standing_str__ft_win'  => esc_html_x( 'Wins|W', 'config floorball: standing_str__ft_win', 'sports-leagues' ),
				'standing_str__ov_win'  => esc_html_x( 'Overtime Wins|OTW', 'config floorball: standing_str__ov_win', 'sports-leagues' ),
				'standing_str__ov_loss' => esc_html_x( 'Overtime Losses|OTL', 'config floorball: standing_str__ov_loss', 'sports-leagues' ),
				'standing_str__ft_loss' => esc_html_x( 'Losses|L', 'config floorball: standing_str__ft_loss', 'sports-leagues' ),
				'standing_str__sf'      => esc_html_x( 'Goals For|GF', 'config floorball: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'      => esc_html_x( 'Goals Against|GA', 'config floorball: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'      => esc_html_x( 'Goal Difference|GD', 'config floorball: standing_str__sd', 'sports-leagues' ),
				'standing_str__pts'     => esc_html_x( 'Points|Pts', 'config floorball: standing_str__pts', 'sports-leagues' ),
			],
			'lacrosse'     => [
				'title'                  => esc_html__( 'Lacrosse', 'sports-leagues' ),
				'position'               => esc_html_x( 'Attack|A;Midfield|M;Defense|D;Goalie|G;Faceoff Specialist|FO;Long-Stick Midfielder|LSM', 'config lacrosse: position', 'sports-leagues' ),
				'position_colors'        => 'red;green;blue;purple;amber;teal',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config lacrosse: roster-status', 'sports-leagues' ),
				'roster_groups'          => esc_html_x( 'Attack;Midfield;Defense;Goalies', 'config lacrosse: roster-groups', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Starters;Bench', 'config lacrosse: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Shots;Shots on Goal;Ground Balls;Faceoffs Won;Turnovers;Caused Turnovers;Saves;Penalties;Clears', 'config lacrosse: game-team-stats', 'sports-leagues' ),
				'format'                 => array_merge( $timed( 4, 'quarter', 15, 'down', true, 4 ), [ 'score_actions' => $goal ] ),
				'points'                 => [ 2, 2, 2, 1, 0, 0, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Games Played|GP', 'config lacrosse: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Wins|W', 'config lacrosse: standing_str__all_win', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Losses|L', 'config lacrosse: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Goals For|GF', 'config lacrosse: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Goals Against|GA', 'config lacrosse: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Goal Difference|DIFF', 'config lacrosse: standing_str__sd', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config lacrosse: standing_str__pts', 'sports-leagues' ),
			],
			'field_hockey' => [
				'title'                  => esc_html__( 'Field hockey', 'sports-leagues' ),
				'position'               => esc_html_x( 'Goalkeeper|GK;Defender|DF;Midfielder|MF;Forward|FW', 'config field_hockey: position', 'sports-leagues' ),
				'position_colors'        => 'blue;green;amber;red',
				'roster_status'          => esc_html_x( 'in team;on loan;on trial', 'config field_hockey: roster-status', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Starting Eleven;Substitutes', 'config field_hockey: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Shots;Shots on Goal;Penalty Corners;Penalty Strokes;Circle Entries;Possession %;Green Cards;Yellow Cards', 'config field_hockey: game-team-stats', 'sports-leagues' ),
				'format'                 => array_merge( $timed( 4, 'quarter', 15, 'down', false, 5, 'shootout' ), [ 'score_actions' => $goal ] ),
				// A draw goes to a shootout: 3 for a win, 2 / 1 after the shootout.
				'points'                 => [ 3, 2, 2, 1, 1, 1, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Played|P', 'config field_hockey: standing_str__played', 'sports-leagues' ),
				'standing_str__ft_win'   => esc_html_x( 'Won|W', 'config field_hockey: standing_str__ft_win', 'sports-leagues' ),
				'standing_str__pen_win'  => esc_html_x( 'Shootout Wins|SOW', 'config field_hockey: standing_str__pen_win', 'sports-leagues' ),
				'standing_str__pen_loss' => esc_html_x( 'Shootout Losses|SOL', 'config field_hockey: standing_str__pen_loss', 'sports-leagues' ),
				'standing_str__ft_loss'  => esc_html_x( 'Lost|L', 'config field_hockey: standing_str__ft_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Goals For|GF', 'config field_hockey: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Goals Against|GA', 'config field_hockey: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Goal Difference|GD', 'config field_hockey: standing_str__sd', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config field_hockey: standing_str__pts', 'sports-leagues' ),
			],
			'cs'           => [
				'title'                  => esc_html__( 'Counter-Strike', 'sports-leagues' ),
				'position'               => esc_html_x( 'Rifler|RIF;AWPer|AWP;Entry Fragger|ENT;Support|SUP;In-game Leader|IGL', 'config cs: position', 'sports-leagues' ),
				'position_colors'        => 'red;purple;amber;green;blue',
				'roster_status'          => esc_html_x( 'active;benched;on loan;on trial', 'config cs: roster-status', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Players;Substitutes', 'config cs: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Rounds Won;Kills;Deaths;Assists;Headshots;Bomb Plants;Bomb Defuses', 'config cs: game-team-stats', 'sports-leagues' ),
				// Each map row holds the rounds; the final score is maps won.
				'format'                 => array_merge(
					$sets( 3, 'map', 13, 13, 2 ),
					[ 'score_actions' => [ $action( 'round', esc_html_x( 'Round', 'score button', 'sports-leagues' ), 1 ) ] ]
				),
				'points'                 => [ 3, 3, 3, 1, 0, 0, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Matches|MP', 'config cs: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Wins|W', 'config cs: standing_str__all_win', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Losses|L', 'config cs: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Maps Won|MW', 'config cs: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Maps Lost|ML', 'config cs: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Map Difference|+/-', 'config cs: standing_str__sd', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config cs: standing_str__pts', 'sports-leagues' ),
			],
			'dota2'        => [
				'title'                  => esc_html__( 'Dota 2', 'sports-leagues' ),
				'position'               => esc_html_x( 'Carry|1;Mid|2;Offlane|3;Soft Support|4;Hard Support|5', 'config dota2: position', 'sports-leagues' ),
				'position_colors'        => 'red;amber;green;teal;blue',
				'roster_status'          => esc_html_x( 'active;benched;on loan;on trial', 'config dota2: roster-status', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Players;Substitutes', 'config dota2: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Kills;Deaths;Assists;Towers Destroyed;Roshan Kills;Net Worth', 'config dota2: game-team-stats', 'sports-leagues' ),
				// A game is won or lost (1 - 0 in its row); the final score is games won.
				'format'                 => $esports_format( $sets( 3, 'game', 1, 0, 1 ) ),
				'points'                 => [ 3, 3, 3, 1, 0, 0, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Matches|MP', 'config dota2: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Wins|W', 'config dota2: standing_str__all_win', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Losses|L', 'config dota2: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Games Won|GW', 'config dota2: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Games Lost|GL', 'config dota2: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Game Difference|+/-', 'config dota2: standing_str__sd', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config dota2: standing_str__pts', 'sports-leagues' ),
			],
			'lol'          => [
				'title'                  => esc_html__( 'League of Legends', 'sports-leagues' ),
				'position'               => esc_html_x( 'Top|TOP;Jungle|JGL;Mid|MID;Bot|BOT;Support|SUP', 'config lol: position', 'sports-leagues' ),
				'position_colors'        => 'green;teal;amber;red;blue',
				'roster_status'          => esc_html_x( 'active;benched;on loan;on trial', 'config lol: roster-status', 'sports-leagues' ),
				'game_player_groups'     => esc_html_x( 'Players;Substitutes', 'config lol: game-player-groups', 'sports-leagues' ),
				'game_team_stats'        => esc_html_x( 'Kills;Deaths;Assists;Towers;Dragons;Barons;Gold', 'config lol: game-team-stats', 'sports-leagues' ),
				'format'                 => $esports_format( $sets( 3, 'game', 1, 0, 1 ) ),
				'points'                 => [ 3, 3, 3, 1, 0, 0, 0 ],
				'standing_points_hide'   => '',
				'bonus_points_hide'      => 'hide',
				'standing_str__played'   => esc_html_x( 'Matches|MP', 'config lol: standing_str__played', 'sports-leagues' ),
				'standing_str__all_win'  => esc_html_x( 'Wins|W', 'config lol: standing_str__all_win', 'sports-leagues' ),
				'standing_str__all_loss' => esc_html_x( 'Losses|L', 'config lol: standing_str__all_loss', 'sports-leagues' ),
				'standing_str__sf'       => esc_html_x( 'Games Won|GW', 'config lol: standing_str__sf', 'sports-leagues' ),
				'standing_str__sa'       => esc_html_x( 'Games Lost|GL', 'config lol: standing_str__sa', 'sports-leagues' ),
				'standing_str__sd'       => esc_html_x( 'Game Difference|+/-', 'config lol: standing_str__sd', 'sports-leagues' ),
				'standing_str__pts'      => esc_html_x( 'Points|Pts', 'config lol: standing_str__pts', 'sports-leagues' ),
			],
		];

		$parsed_config = [];

		// Parse each sport configuration.
		foreach ( $raw_config as $sport_slug => $sport_config ) {

			$parsed_config[ $sport_slug ] = $sport_config;

			// Add sport slug to config (used by Dashboard quick setup).
			$parsed_config[ $sport_slug ]['sport'] = $sport_slug;

			// Parse position field: "Name|Abbr;Name2|Abbr2" => array of [name, id, abbr, color].
			// Colours come from the untranslated `position_colors` list, by index (translators can't break them).
			if ( ! empty( $sport_config['position'] ) ) {
				$parsed_data = [];
				$colors      = explode( ';', $sport_config['position_colors'] );

				foreach ( explode( ';', $sport_config['position'] ) as $field_data ) {
					if ( ! empty( $field_data ) ) {
						$field_data_inner = explode( '|', $field_data );
						$color            = $colors[ count( $parsed_data ) ] ?? '';

						$parsed_data[] = [
							'name'  => $field_data_inner[0],
							'id'    => $field_data_inner[0],
							'abbr'  => $field_data_inner[1] ?? '',
							'color' => in_array( $color, self::POSITION_COLORS, true ) ? $color : '',
						];
					}
				}

				$parsed_config[ $sport_slug ]['position'] = $parsed_data;
			}

			unset( $parsed_config[ $sport_slug ]['position_colors'] );

			// Parse roster_status field: "status1;status2" => simple array.
			if ( ! empty( $sport_config['roster_status'] ) ) {
				$parsed_data = [];

				foreach ( explode( ';', $sport_config['roster_status'] ) as $field_data ) {
					if ( ! empty( $field_data ) ) {
						$parsed_data[] = $field_data;
					}
				}

				$parsed_config[ $sport_slug ]['roster_status'] = $parsed_data;
			}

			// Parse group fields: "Name1;Name2" => array of [name, id].
			foreach ( [ 'roster_groups', 'game_player_groups', 'game_team_stats' ] as $field_slug ) {
				if ( ! empty( $sport_config[ $field_slug ] ) ) {
					$parsed_data = [];

					foreach ( explode( ';', $sport_config[ $field_slug ] ) as $field_data ) {
						if ( ! empty( $field_data ) ) {
							$parsed_data[] = [
								'name' => $field_data,
								'id'   => $field_data,
							];
						}
					}

					$parsed_config[ $sport_slug ][ $field_slug ] = $parsed_data;
				}
			}

			// Points: the 7 numbers => points_* keys (strings, as Sport Setup stores them).
			foreach ( self::POINTS_ORDER as $index => $outcome ) {
				$parsed_config[ $sport_slug ][ 'points_' . $outcome ] = (string) $sport_config['points'][ $index ];
			}

			unset( $parsed_config[ $sport_slug ]['points'] );

			// The format's count and switches in their stored keys (the Sport tab reads num_of_periods / penalty_hide).
			$parsed_config[ $sport_slug ] = array_merge( $parsed_config[ $sport_slug ], self::split_format( self::normalize_format( $sport_config['format'] ) )[1] );

			// Parse standing columns: "Name|Abbr" => [name, abbr].
			foreach ( self::STANDING_COLUMNS as $column ) {
				$field_slug  = 'standing_str__' . $column;
				$parsed_data = [
					'name' => '',
					'abbr' => '',
				];

				if ( ! empty( $sport_config[ $field_slug ] ) ) {
					$field_data_inner = explode( '|', $sport_config[ $field_slug ] );

					$parsed_data = [
						'name' => $field_data_inner[0],
						'abbr' => $field_data_inner[1] ?? '',
					];
				}

				$parsed_config[ $sport_slug ][ $field_slug ] = $parsed_data;
			}
		}

		/**
		 * Sport presets, keyed by sport slug. Premium adds each preset's `pro` part here (Premium standing
		 * columns + ranking); core never reads `pro`. Every slug must stay in get_sports_available() too.
		 *
		 * @since 0.15.0
		 *
		 * @param array $parsed_config Sport slug => preset.
		 */
		return apply_filters( 'sports-leagues/config/sport_presets', $parsed_config );
	}

	/**
	 * Get field name by its id
	 *
	 * @param string $field
	 * @param string $field_id
	 * @param bool   $return_empty_false
	 *
	 * @return string
	 * @since 0.10.0
	 */
	public function get_name_by_id( $field, $field_id, $return_empty_false = false ) {

		$options    = [];
		$field_name = '';

		static $cached_output = [];

		if ( ! empty( $cached_output[ $field ] ) && ! empty( $cached_output[ $field ][ $field_id ] ) ) {
			return $cached_output[ $field ][ $field_id ];
		}

		switch ( $field ) {
			case 'position':
				$options = $this->get_options( 'position' );
				break;

			case 'game_player_groups':
				$options = $this->get_options( 'game_player_groups' );
				break;

			case 'official_groups':
				$options = $this->get_options( 'official_groups' );
				break;

			case 'staff_roster_groups':
				$options = $this->get_options( 'staff_roster_groups' );
				break;

			case 'roster_groups':
				$options = $this->get_options( 'roster_groups' );
				break;
		}

		$cached_output[ $field ] = [];

		foreach ( $options as $single_option ) {

			$cached_output[ $field ][ $single_option['id'] ] = $single_option['name'];

			if ( $single_option['id'] === $field_id ) {
				$field_name = $single_option['name'];
			}
		}

		return $field_name ?: ( $return_empty_false ? false : $field_id );
	}
}
