<?php
/**
 * Sports Leagues :: Settings REST controller.
 *
 * `sports-leagues/v1/settings`: GET the values of every schema field, POST the changed ones.
 * Admin only, registered on rest_api_init (never behind is_admin()).
 *
 * The save routes each value by its field's `store` ( see Sports_Leagues_Settings_Schema ) and
 * keeps every option row's other keys, so values the page doesn't show ( an importer's
 * writes, a removed setting ) survive a save. Empty values follow each row's old screen:
 * the 3 former CMB2 rows drop the key ( CMB2_Field::save_field() ), the Customizer row
 * stores '' ( Customizer behaviour ).
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Settings REST controller.
 *
 * @since 0.15.0
 */
class Sports_Leagues_REST_Settings {

	/**
	 * Option row of each flat store.
	 *
	 * @var array
	 */
	const ROWS = [
		'settings' => 'sports_leagues_settings',
		'premium'  => 'sports_leagues_premium_options',
		'text'     => 'sports_leagues_text',
	];

	/**
	 * Constructor.
	 */
	public function __construct() {
		add_action( 'rest_api_init', [ $this, 'register_routes' ] );
	}

	/**
	 * Register the route.
	 *
	 * @return void
	 */
	public function register_routes() {
		register_rest_route(
			'sports-leagues/v1',
			'/settings',
			[
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'get_settings' ],
					'permission_callback' => [ $this, 'permissions_check' ],
				],
				[
					'methods'             => WP_REST_Server::CREATABLE,
					'callback'            => [ $this, 'save_settings' ],
					'permission_callback' => [ $this, 'permissions_check' ],
					'args'                => [
						'values' => [
							'type'     => 'object',
							'required' => true,
						],
					],
				],
			]
		);

		// Custom Fields rename warning: how many posts hold a value under a field name.
		register_rest_route(
			'sports-leagues/v1',
			'/settings/custom-field-usage',
			[
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => [ $this, 'get_custom_field_usage' ],
				'permission_callback' => [ $this, 'permissions_check' ],
				'args'                => [
					'entity' => [
						'type'     => 'string',
						'required' => true,
						'enum'     => array_keys( self::CUSTOM_FIELD_TYPES ),
					],
					'name'   => [
						'type'      => 'string',
						'required'  => true,
						'minLength' => 1,
					],
				],
			]
		);

		// General › Dates and times: the formats as the game lists print them.
		register_rest_route(
			'sports-leagues/v1',
			'/settings/date-preview',
			[
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => [ $this, 'get_date_preview' ],
				'permission_callback' => [ $this, 'permissions_check' ],
				'args'                => [
					'date_format' => [
						'type'    => 'string',
						'default' => '',
					],
					'time_format' => [
						'type'    => 'string',
						'default' => '',
					],
				],
			]
		);

		// The one-time "Settings moved" notice: dismissed for the site.
		register_rest_route(
			'sports-leagues/v1',
			'/settings/moved-notice',
			[
				'methods'             => WP_REST_Server::DELETABLE,
				'callback'            => [ $this, 'dismiss_moved_notice' ],
				'permission_callback' => [ $this, 'permissions_check' ],
			]
		);
	}

	/**
	 * Post type of each Custom Fields list.
	 *
	 * @var array
	 */
	const CUSTOM_FIELD_TYPES = [
		'player'   => 'sl_player',
		'team'     => 'sl_team',
		'venue'    => 'sl_venue',
		'staff'    => 'sl_staff',
		'official' => 'sl_official',
	];

	/**
	 * Option that shows the "Settings moved" notice ( set by the 0.15.0 upgrade on sites that had
	 * the old settings pages ).
	 *
	 * @var string
	 */
	const MOVED_NOTICE_OPTION = 'sl_settings_moved_notice';

	/**
	 * GET: how many posts of an entity hold a value under a custom field name.
	 *
	 * The values live in `_sl_custom_fields`, a serialized label => value array, so a LIKE only
	 * narrows the rows: each one is decoded and counted when the name is a key with a value the
	 * page header would print ( it skips empty() ones ). Trashed and auto-draft posts don't count.
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response
	 */
	public function get_custom_field_usage( WP_REST_Request $request ) {
		global $wpdb;

		$post_type = self::CUSTOM_FIELD_TYPES[ (string) $request->get_param( 'entity' ) ];
		$name      = (string) $request->get_param( 'name' );

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$rows = $wpdb->get_col(
			$wpdb->prepare(
				"SELECT pm.meta_value FROM {$wpdb->postmeta} pm
				INNER JOIN {$wpdb->posts} p ON p.ID = pm.post_id
				WHERE pm.meta_key = '_sl_custom_fields' AND p.post_type = %s AND p.post_status NOT IN ( 'trash', 'auto-draft' )
				AND pm.meta_value LIKE %s",
				$post_type,
				'%' . $wpdb->esc_like( $name ) . '%'
			)
		);

		$count = 0;

		foreach ( $rows as $raw ) {
			// Never unserialize objects from the DB ( SW-BUG-001 ): a plain array is all a row may hold.
			$fields = is_serialized( $raw ) ? @unserialize( trim( $raw ), [ 'allowed_classes' => false ] ) : null; // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged, WordPress.PHP.DiscouragedPHPFunctions.serialize_unserialize -- a corrupt row counts as no value.

			if ( is_array( $fields ) && array_key_exists( $name, $fields ) && is_scalar( $fields[ $name ] ) && ! empty( $fields[ $name ] ) ) {
				++$count;
			}
		}

		return rest_ensure_response( [ 'count' => $count ] );
	}

	/**
	 * GET: the sample kickoff written with the posted formats, by the same calls the game lists
	 * use ( Sports_Leagues_Game, empty date = `j M Y`, empty time = the WordPress time format ),
	 * plus the title rule's %kickoff% ( empty date = `Y-m-d` ).
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response
	 */
	public function get_date_preview( WP_REST_Request $request ) {
		return rest_ensure_response(
			self::format_sample_kickoff(
				sanitize_text_field( (string) $request->get_param( 'date_format' ) ),
				sanitize_text_field( (string) $request->get_param( 'time_format' ) )
			)
		);
	}

	/**
	 * The sample kickoff in the given formats ( '' = each reader's default ).
	 *
	 * @since 0.15.0
	 *
	 * @param string $date_format Game date format.
	 * @param string $time_format Game time format.
	 *
	 * @return array { date, time, kickoff }
	 */
	public static function format_sample_kickoff( string $date_format, string $time_format ): array {

		$sample    = self::get_sample_game();
		$timestamp = (int) get_date_from_gmt( $sample['kickoff'], 'U' );

		return [
			'date'    => date_i18n( '' !== $date_format ? $date_format : 'j M Y', $timestamp ),
			'time'    => date_i18n( '' !== $time_format ? $time_format : get_option( 'time_format' ), $timestamp ),
			'kickoff' => date_i18n( '' !== $date_format ? $date_format : 'Y-m-d', $timestamp ),
		];
	}

	/**
	 * The game the live examples use: the site's latest finished game, else made-up names and
	 * the current time.
	 *
	 * @since 0.15.0
	 *
	 * @return array { home, away, home_scores, away_scores, tournament, kickoff ( GMT ) }
	 */
	public static function get_sample_game(): array {
		global $wpdb;

		static $sample = null;

		if ( null !== $sample ) {
			return $sample;
		}

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$game = $wpdb->get_row(
			"SELECT g.home_team, g.away_team, g.home_scores, g.away_scores, g.tournament_id, g.kickoff
			FROM {$wpdb->sl_games} g
			INNER JOIN {$wpdb->posts} p ON p.ID = g.game_id AND p.post_status = 'publish'
			WHERE g.finished = 1 AND g.home_team > 0 AND g.away_team > 0 AND g.kickoff > '1000-01-01'
			ORDER BY g.kickoff DESC
			LIMIT 1",
			ARRAY_A
		);

		$home = $game ? (string) sports_leagues()->team->get_team_title_by_id( $game['home_team'] ) : '';
		$away = $game ? (string) sports_leagues()->team->get_team_title_by_id( $game['away_team'] ) : '';

		if ( $game && $home && $away ) {
			$sample = [
				'home'        => $home,
				'away'        => $away,
				'home_scores' => (string) $game['home_scores'],
				'away_scores' => (string) $game['away_scores'],
				'tournament'  => $game['tournament_id'] ? get_the_title( (int) $game['tournament_id'] ) : '',
				'kickoff'     => (string) $game['kickoff'],
			];
		} else {
			$sample = [
				'home'        => __( 'Home team', 'sports-leagues' ),
				'away'        => __( 'Away team', 'sports-leagues' ),
				'home_scores' => '2',
				'away_scores' => '1',
				'tournament'  => __( 'Tournament', 'sports-leagues' ),
				'kickoff'     => current_time( 'mysql', true ),
			];
		}

		return $sample;
	}

	/**
	 * DELETE: hide the "Settings moved" notice for good.
	 *
	 * @return WP_REST_Response
	 */
	public function dismiss_moved_notice() {
		delete_option( self::MOVED_NOTICE_OPTION );

		return rest_ensure_response( [ 'dismissed' => true ] );
	}

	/**
	 * Admin only.
	 *
	 * @return true|WP_Error
	 */
	public function permissions_check() {
		if ( current_user_can( 'manage_options' ) ) {
			return true;
		}

		return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to change the settings.', 'sports-leagues' ), [ 'status' => rest_authorization_required_code() ] );
	}

	/**
	 * GET: every field's stored value.
	 *
	 * @return WP_REST_Response
	 */
	public function get_settings() {
		return rest_ensure_response( [ 'values' => self::get_values() ] );
	}

	/**
	 * POST: sanitize, whitelist, route by store and persist the posted values.
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response
	 */
	public function save_settings( WP_REST_Request $request ) {

		$values      = (array) $request->get_param( 'values' );
		$schema      = Sports_Leagues_Settings_Schema::get_flat();
		$can_use_pro = self::can_use_premium();

		$updates = [
			'settings'   => [],
			'premium'    => [],
			'text'       => [],
			'customizer' => [],
			'permalinks' => [],
			'so_mode'    => [],
		];

		$flush_rewrite = false;
		$external      = self::get_external_stores();
		$refused       = [];

		foreach ( $values as $key => $value ) {

			// Not a field of this page: never written.
			if ( ! isset( $schema[ $key ] ) ) {
				continue;
			}

			$field = $schema[ $key ];
			$store = $field['store'] ?? 'settings';

			if ( ! isset( $updates[ $store ] ) && ! isset( $external[ $store ] ) ) {
				continue;
			}

			// Premium fields: only with an active licence, whatever the page sent.
			if ( ( ! empty( $field['pro'] ) || 'premium' === $store ) && ! $can_use_pro ) {
				continue;
			}

			// A store another plugin owns sanitizes with its own rules: hand it the raw value.
			if ( isset( $external[ $store ] ) ) {
				$updates[ $store ][ $key ] = $value;
				continue;
			}

			$clean = $this->sanitize_field( $value, $field );

			// A field with a save rule: a refused value keeps the stored one, and the reason goes back.
			if ( isset( $field['validate'] ) && is_callable( $field['validate'] ) ) {
				$problem = (string) call_user_func( $field['validate'], $clean );

				if ( '' !== $problem ) {
					$refused[ $key ] = $problem;
					continue;
				}
			}

			if ( ! empty( $field['rewrite'] ) && self::read_field( $field ) !== $clean ) {
				$flush_rewrite = true;
			}

			if ( 'customizer' === $store ) {
				list( $section, $sub ) = $field['path'];

				$updates['customizer'][ $section ][ $sub ] = $clean;
			} elseif ( 'permalinks' === $store ) {
				$updates['permalinks'][ $field['path'] ] = $clean;
				$flush_rewrite                           = true;
			} else {
				$updates[ $store ][ $key ] = $clean;
			}
		}

		foreach ( self::ROWS as $store => $row ) {
			if ( $updates[ $store ] ) {
				$this->save_flat_row( $row, $updates[ $store ], $schema );
			}
		}

		if ( $updates['customizer'] ) {
			$this->save_customizer( $updates['customizer'] );
		}

		if ( $updates['permalinks'] ) {
			$this->save_permalinks( $updates['permalinks'] );
		}

		foreach ( $external as $store => $handlers ) {
			if ( ! empty( $updates[ $store ] ) ) {
				call_user_func( $handlers['save'], $updates[ $store ], $schema );
			}
		}

		if ( isset( $updates['so_mode']['so_mode'] ) ) {
			if ( 'no' === $updates['so_mode']['so_mode'] ) {
				update_option( 'anwp_sl_customizer_mode', 'no', false );
			} else {
				delete_option( 'anwp_sl_customizer_mode' );
			}
		}

		// The post types registered at `init` of THIS request still carry the old slugs /
		// archive flags, so flush_rewrite_rules() here would rebuild the old rules. Drop them
		// instead: WordPress rebuilds them on the next request, from the new registrations.
		if ( $flush_rewrite ) {
			delete_option( 'rewrite_rules' );
		}

		/**
		 * Fires after the Settings page saved.
		 *
		 * @since 0.15.0
		 *
		 * @param array $updates Sanitized values by store.
		 */
		do_action( 'sports-leagues/settings/saved', $updates );

		return rest_ensure_response(
			[
				'saved'   => true,
				'values'  => self::get_values(),
				// Key => reason, for the fields whose save rule refused the posted value ( kept as stored ).
				'refused' => (object) $refused,
			]
		);
	}

	/**
	 * Write changed keys into a flat option row, keeping its other keys. An empty value drops
	 * the key, as the CMB2 page save did, so the reader's default applies again.
	 *
	 * Raw row write: REST input isn't slashed, and CMB2_Options::set() would unslash the row.
	 *
	 * A field with a `path` lives deeper in the row ( a CMB2 group: `formation_bg_options[0][…]` );
	 * an empty leaf is dropped there, and so is a group left empty, as CMB2 dropped them.
	 *
	 * @param string $row     Option name.
	 * @param array  $updates Key => sanitized value.
	 * @param array  $schema  Flat schema ( model key => field ).
	 *
	 * @return void
	 */
	private function save_flat_row( string $row, array $updates, array $schema ) {

		$options = get_option( $row, [] );
		$options = is_array( $options ) ? $options : [];

		foreach ( $updates as $key => $value ) {
			$empty = null === $value || '' === $value || false === $value || [] === $value;
			$path  = isset( $schema[ $key ]['path'] ) && is_array( $schema[ $key ]['path'] ) ? array_map( 'strval', $schema[ $key ]['path'] ) : [ (string) $key ];

			$options = self::write_path( $options, $path, $value, $empty );
		}

		update_option( $row, $options, true );
	}

	/**
	 * Set or drop one value at a path of nested arrays. Dropping it drops a parent it left empty.
	 *
	 * @param array $data  Array.
	 * @param array $path  Keys, outermost first.
	 * @param mixed $value Value.
	 * @param bool  $drop  Drop the leaf instead of setting it.
	 *
	 * @return array
	 */
	private static function write_path( array $data, array $path, $value, bool $drop ): array {

		$key = array_shift( $path );

		if ( ! $path ) {
			if ( $drop ) {
				unset( $data[ $key ] );
			} else {
				$data[ $key ] = $value;
			}

			return $data;
		}

		$child = isset( $data[ $key ] ) && is_array( $data[ $key ] ) ? $data[ $key ] : [];
		$child = self::write_path( $child, $path, $value, $drop );

		if ( $child ) {
			$data[ $key ] = $child;
		} else {
			unset( $data[ $key ] );
		}

		return $data;
	}

	/**
	 * Merge [ section ][ key ] values into the Customizer row ( '' is stored, as the
	 * Customizer stores it ).
	 *
	 * @param array $updates Section => key => value.
	 *
	 * @return void
	 */
	private function save_customizer( array $updates ) {

		$options = get_option( 'anwp-sl-customizer', [] );
		$options = is_array( $options ) ? $options : [];

		foreach ( $updates as $section => $keys ) {
			$current = isset( $options[ $section ] ) && is_array( $options[ $section ] ) ? $options[ $section ] : [];

			foreach ( $keys as $key => $value ) {
				if ( is_array( $value ) ) {
					$current[ $key ] = array_merge( isset( $current[ $key ] ) && is_array( $current[ $key ] ) ? $current[ $key ] : [], $value );
				} else {
					$current[ $key ] = $value;
				}
			}

			$options[ $section ] = $current;
		}

		update_option( 'anwp-sl-customizer', $options );
	}

	/**
	 * Merge URL bases into `sl_permalink_structure` ( JSON, as the Permalinks screen wrote it ).
	 *
	 * An empty base drops its key, so the post type's own default applies again. A base another
	 * page type would also use is not saved ( two post types on one base break both ): that entity
	 * keeps its stored base.
	 *
	 * @param array $updates Entity => base.
	 *
	 * @return void
	 */
	private function save_permalinks( array $updates ) {

		$stored = json_decode( (string) get_option( 'sl_permalink_structure', '' ), true );
		$stored = is_array( $stored ) ? $stored : [];
		$merged = $stored;

		foreach ( $updates as $entity => $base ) {
			if ( '' === $base ) {
				unset( $merged[ $entity ] );
			} else {
				$merged[ $entity ] = $base;
			}
		}

		$effective = static function ( array $row, string $entity ): string {
			return strtolower( '' !== (string) ( $row[ $entity ] ?? '' ) ? (string) $row[ $entity ] : $entity );
		};

		$entities = array_keys( Sports_Leagues_Settings_Schema::get_archive_entities() );

		foreach ( array_keys( $updates ) as $entity ) {
			foreach ( $entities as $other ) {
				if ( $other !== $entity && $effective( $merged, $entity ) === $effective( $merged, $other ) ) {
					if ( isset( $stored[ $entity ] ) ) {
						$merged[ $entity ] = $stored[ $entity ];
					} else {
						unset( $merged[ $entity ] );
					}
					break;
				}
			}
		}

		update_option( 'sl_permalink_structure', wp_json_encode( $merged ), true );
	}

	/**
	 * Every field's stored value, keyed by its model key; null when nothing is stored.
	 *
	 * Read straight from the option rows ( get_option() ), not through the accessors:
	 * Sports_Leagues_Customizer::get_value() keeps a static copy for the request.
	 *
	 * @since 0.15.0
	 *
	 * @return array
	 */
	public static function get_values(): array {

		$values = [];

		foreach ( Sports_Leagues_Settings_Schema::get_flat() as $key => $field ) {
			$values[ $key ] = self::read_field( $field );
		}

		return $values;
	}

	/**
	 * One field's stored value ( null = not stored ).
	 *
	 * @param array $field Field.
	 *
	 * @return mixed
	 */
	private static function read_field( array $field ) {

		$store = $field['store'] ?? 'settings';

		if ( isset( self::ROWS[ $store ] ) ) {
			$row = get_option( self::ROWS[ $store ], [] );

			foreach ( isset( $field['path'] ) && is_array( $field['path'] ) ? $field['path'] : [ $field['key'] ] as $key ) {
				if ( ! is_array( $row ) || ! array_key_exists( $key, $row ) ) {
					return null;
				}

				$row = $row[ $key ];
			}

			return $row;
		}

		if ( 'customizer' === $store ) {
			$row = get_option( 'anwp-sl-customizer', [] );

			list( $section, $sub ) = $field['path'];

			if ( ! is_array( $row ) || ! isset( $row[ $section ] ) || ! is_array( $row[ $section ] ) ) {
				return null;
			}

			return $row[ $section ][ $sub ] ?? null;
		}

		if ( 'permalinks' === $store ) {
			$row = json_decode( (string) get_option( 'sl_permalink_structure', '' ), true );

			return is_array( $row ) && isset( $row[ $field['path'] ] ) ? $row[ $field['path'] ] : null;
		}

		if ( 'so_mode' === $store ) {
			return 'no' === get_option( 'anwp_sl_customizer_mode' ) ? 'no' : 'yes';
		}

		$external = self::get_external_stores();

		if ( isset( $external[ $store ] ) ) {
			return call_user_func( $external[ $store ]['read'], $field );
		}

		return null;
	}

	/**
	 * Stores another plugin owns ( Premium's Mega Menu add-on row ), with their read and save
	 * callbacks. Only entries with both callables count.
	 *
	 * @since 0.15.0
	 *
	 * @return array Store => [ read => callable( array $field ): mixed ( null = not stored ),
	 *               save => callable( array $values, array $schema ): void ( model key => raw value ) ].
	 */
	public static function get_external_stores(): array {

		/**
		 * Filters the option stores another plugin owns. The save hands each store's posted values
		 * raw ( model key => value, licence-checked, not sanitized ): the store's save callback
		 * sanitizes them with its own rules and writes its row.
		 *
		 * @since 0.15.0
		 *
		 * @param array $stores Store => [ read => callable, save => callable ].
		 */
		$stores = apply_filters( 'sports-leagues/settings/stores', [] );
		$valid  = [];

		foreach ( is_array( $stores ) ? $stores : [] as $store => $handlers ) {
			// Core's own stores can't be taken over.
			if ( in_array( $store, [ 'settings', 'premium', 'text', 'customizer', 'permalinks', 'so_mode' ], true ) ) {
				continue;
			}

			if ( is_array( $handlers ) && is_callable( $handlers['read'] ?? null ) && is_callable( $handlers['save'] ?? null ) ) {
				$valid[ (string) $store ] = $handlers;
			}
		}

		return $valid;
	}

	/**
	 * Whether Premium is active with a licence that lets it run.
	 *
	 * @return bool
	 */
	public static function can_use_premium(): bool {

		$can_use = function_exists( 'slp_fs' ) && class_exists( 'Sports_Leagues_Premium_Options' ) && slp_fs()->can_use_premium_code();

		/**
		 * Filters whether the Settings page treats Premium as licensed. It can only take the
		 * licence away ( a scenario plays an unlicensed site ), never grant one.
		 *
		 * @since 0.15.0
		 *
		 * @param bool $can_use Premium is active with a licence that lets it run.
		 */
		return $can_use && (bool) apply_filters( 'sports-leagues/settings/can_use_premium', $can_use );
	}

	/**
	 * Licence state and links for the page.
	 *
	 * @since 0.15.0
	 *
	 * @return array
	 */
	public static function get_license(): array {

		$premium_installed = function_exists( 'slp_fs' );
		$can_use_pro       = self::can_use_premium();

		return [
			'canUsePro'        => $can_use_pro,
			'premiumInstalled' => $premium_installed,
			'upgradeUrl'       => 'https://anwp.pro/sports-leagues-premium-addon/?utm_source=plugin-admin&utm_medium=referral&utm_campaign=sl-premium&utm_content=settings',
			// Unlicensed Premium: the locked sections point at licence activation.
			'activateUrl'      => $premium_installed && ! $can_use_pro ? slp_fs()->get_activation_url() : '',
		];
	}

	/**
	 * Sanitize a value by its field. Choice types only take a value the page offers;
	 * anything else stores the field default.
	 *
	 * @param mixed $value Raw value.
	 * @param array $field Field.
	 *
	 * @return mixed
	 */
	protected function sanitize_field( $value, array $field ) {

		$type = $field['type'] ?? 'text';

		// A field with its own rule ( e.g. the map tile URL: esc_url_raw() would strip its braces ).
		if ( isset( $field['sanitize'] ) && is_callable( $field['sanitize'] ) ) {
			return call_user_func( $field['sanitize'], $value );
		}

		switch ( $type ) {
			case 'list':
				$rows = array_map(
					static function ( $row ) {
						return is_scalar( $row ) ? sanitize_text_field( (string) $row ) : '';
					},
					is_array( $value ) ? array_values( $value ) : []
				);

				return array_values( array_filter( $rows, static fn( $row ) => '' !== $row ) );

			case 'multicheck':
				$allowed = Sports_Leagues_Settings_Schema::get_allowed_values( $field );
				$checked = is_array( $value ) ? array_map( 'strval', array_filter( $value, 'is_scalar' ) ) : [];

				return array_values( array_intersect( $checked, $allowed ) );

			case 'select':
			case 'choice':
			case 'image_choice':
			case 'toggle':
				$value = is_scalar( $value ) ? sanitize_text_field( (string) $value ) : '';

				return in_array( $value, Sports_Leagues_Settings_Schema::get_allowed_values( $field ), true ) ? $value : (string) ( $field['default'] ?? '' );

			case 'number':
				if ( ! is_numeric( $value ) ) {
					return '';
				}

				// A field with a `min` ( the live refresh seconds ): a lower number saves as the min, as the page's input allows.
				return isset( $field['min'] ) && is_numeric( $field['min'] ) ? max( $field['min'] + 0, $value + 0 ) : $value + 0;

			case 'color':
				$color = is_scalar( $value ) ? sanitize_hex_color( (string) $value ) : null;

				return null === $color ? (string) ( $field['default'] ?? '' ) : strtolower( $color );

			case 'image':
			case 'url':
				return is_scalar( $value ) ? esc_url_raw( (string) $value ) : '';

			case 'textarea':
				return is_scalar( $value ) ? sanitize_textarea_field( (string) $value ) : '';

			case 'permalink':
				// sanitize_permalink() keeps a leading slash; the panel prints it before the base already.
				return is_scalar( $value ) ? ltrim( sports_leagues()->options->sanitize_permalink( (string) $value, (string) ( $field['default'] ?? '' ) ), '/' ) : (string) ( $field['default'] ?? '' );

			case 'text':
			default:
				return is_scalar( $value ) ? sanitize_text_field( (string) $value ) : '';
		}
	}
}
