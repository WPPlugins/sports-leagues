<?php
/**
 * Sports Leagues :: Helper.
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Helper {

	/**
	 * Parent plugin class.
	 */
	protected ?Sports_Leagues $plugin = null;

	/**
	 * Flags sprite version - set by ~/dev/anwp-flags/sync.sh sl whenever public/img/flags.svg changes,
	 * so browsers and CDNs fetch the new file.
	 */
	const FLAGS_SPRITE_VERSION = '202610161359';

	private static array $selector_context = [ 'player', 'team', 'game', 'tournament', 'season', 'stage', 'league', 'venue' ];

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 *
	 * @since  0.1.0
	 *
	 */
	public function __construct( $plugin ) {

		$this->plugin = $plugin;
		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since 0.1.0
	 */
	public function hooks() {
		add_action( 'rest_api_init', [ $this, 'add_rest_routes' ] );

		// Theme overrides of general/flag.php may hardcode an old sprite file.
		add_filter( 'sports-leagues/media/modify_url_svg_sprite', [ $this, 'normalize_flags_sprite_url' ], 1 );
	}

	/**
	 * Flags sprite URL with the cache-busting version arg.
	 *
	 * @return string
	 */
	public function get_flags_sprite_url(): string {
		return Sports_Leagues::url( 'public/img/flags.svg' ) . '?ver=' . self::FLAGS_SPRITE_VERSION;
	}

	/**
	 * Points an old sprite file (flags.svg, flags-v{N}.svg) at the current sprite.
	 *
	 * @param mixed $url Sprite URL - a filter callback, so a theme may pass a non-string.
	 *
	 * @return mixed
	 */
	public function normalize_flags_sprite_url( $url ) {
		$base = Sports_Leagues::url( 'public/img/' );

		if ( is_string( $url ) && str_starts_with( $url, $base ) && preg_match( '/^flags(-v\d+)?\.svg$/', substr( $url, strlen( $base ) ) ) ) {
			return $this->get_flags_sprite_url();
		}

		return $url;
	}

	/**
	 * Sprite symbol for a country code: "_England" -> "-england", continents -> "--world", unknown -> "xx".
	 * Use as "#sl-flag--{symbol}".
	 *
	 * @param string $country_code Country code as saved (e.g. "it", "_England", "__World").
	 *
	 * @return string
	 */
	public function get_flag_symbol( string $country_code ): string {
		if ( in_array( $country_code, [ '__Africa', '__Asia', '__NC_America', '__Oceania', '__South_America' ], true ) ) {
			return '--world';
		}

		$symbol = strtolower( str_replace( '_', '-', $country_code ) );

		return in_array( $symbol, sports_leagues()->data->get_available_circle_flags(), true ) ? $symbol : 'xx';
	}

	/**
	 * Register REST routes.
	 *
	 * @since 0.5.2
	 */
	public function add_rest_routes() {

		register_rest_route(
			'sports-leagues',
			'/import/(?P<type>[a-z]+)/',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'save_import_data' ],
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
			]
		);

		register_rest_route(
			'sports-leagues',
			'/helper/recalculate-index-tables',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'recalculate_index_tables' ],
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
			]
		);

		register_rest_route(
			'sports-leagues',
			'/helper/flush-plugin-cache',
			[
				'methods'             => 'POST',
				'callback'            => [ $this->plugin->cache, 'flush_all_cache' ],
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
			]
		);

		register_rest_route(
			'sports-leagues',
			'/helper/get-selector-global-options',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'get_selector_global_options' ],
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
			]
		);

		register_rest_route(
			'sports-leagues',
			'/helper/get-selector-data/(?P<args>[a-zA-Z0-9-_~%:,]+)',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'get_selector_data' ],
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
			]
		);

		register_rest_route(
			'sports-leagues',
			'/helper/get-selector-initial/(?P<args>[a-zA-Z0-9-_~%:,]+)',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'get_selector_initial' ],
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
			]
		);
	}

	/**
	 * Handle import Rest request.
	 *
	 * @param WP_REST_Request $request
	 *
	 * @return mixed|WP_REST_Response
	 * @since 0.5.2
	 */
	public function save_import_data( WP_REST_Request $request ) {

		$params = $request->get_params();

		// A cell copied from our CSV export keeps its formula-guard apostrophe: take it off before any type reads the row
		if ( isset( $params['row_data'] ) && is_array( $params['row_data'] ) ) {
			$params['row_data'] = array_map( [ $this->plugin->data_port, 'remove_formula_guard' ], $params['row_data'] );
		}

		$import_status = $this->get_import_error( __( 'Unknown import type', 'sports-leagues' ) );

		switch ( $params['type'] ) {
			case 'teams':
				$import_status = $this->import_teams( $params );
				break;

			case 'players':
				$import_status = $this->import_players( $params );
				break;

			case 'staff':
				$import_status = $this->import_staff( $params );
				break;

			case 'officials':
				$import_status = $this->import_official( $params );
				break;

			case 'venues':
				$import_status = $this->import_venues( $params );
				break;

			case 'games':
				$import_status = $this->plugin->data_port->import_game( $params );
				break;

			case 'standings':
				$import_status = $this->plugin->data_port->recalculate_game_standings( $params );
				break;
		}

		return rest_ensure_response( $import_status );
	}

	/**
	 * Import row result: an error.
	 *
	 * @param string $message Error text shown in the row result.
	 *
	 * @return array {state, message, links, id}
	 * @since 0.15.0
	 */
	public function get_import_error( string $message ): array {
		return [
			'state'   => 'error',
			'message' => $message,
			'links'   => [],
			'id'      => 0,
		];
	}

	/**
	 * Import row result after wp_insert_post() / wp_update_post().
	 *
	 * @param int|WP_Error $post_id     Saved post ID (0 or WP_Error on failure).
	 * @param bool         $insert_mode Insert (created) or Update (updated).
	 *
	 * @return array {state, message, links, id}
	 * @since 0.15.0
	 */
	public function get_import_result( $post_id, bool $insert_mode ): array {

		$post_obj = absint( $post_id ) ? get_post( $post_id ) : null;

		if ( ! $post_obj ) {
			return $this->get_import_error( __( 'Import failed', 'sports-leagues' ) );
		}

		return [
			'state'   => $insert_mode ? 'created' : 'updated',
			'message' => $post_obj->post_title,
			'links'   => [
				[
					'label' => __( 'View', 'sports-leagues' ),
					'url'   => get_permalink( $post_obj ),
				],
				[
					'label' => __( 'Edit', 'sports-leagues' ),
					'url'   => get_edit_post_link( $post_obj, 'raw' ),
				],
			],
			'id'      => $post_obj->ID,
		];
	}

	/**
	 * First date column in the row that isn't a real Y-m-d date (SL-BUG-022). Empty cells pass.
	 *
	 * @param array $row_data Import row.
	 * @param array $slugs    Date column slugs.
	 *
	 * @return string Error message, '' when every date is valid.
	 * @since 0.15.0
	 */
	protected function get_import_date_error( array $row_data, array $slugs ): string {

		foreach ( $slugs as $slug ) {
			$value = isset( $row_data[ $slug ] ) && is_scalar( $row_data[ $slug ] ) ? trim( (string) $row_data[ $slug ] ) : '';

			if ( '' === $value ) {
				continue;
			}

			$date = DateTime::createFromFormat( '!Y-m-d', $value );

			if ( ! $date || $date->format( 'Y-m-d' ) !== $value ) {
				/* translators: %s: import column slug, e.g. date_of_birth */
				return sprintf( __( 'Invalid date in %s: use YYYY-MM-DD', 'sports-leagues' ), $slug );
			}
		}

		return '';
	}

	/**
	 * Nationality codes after an import row: Nationality 1 / 2 replace their own position in the
	 * stored pair, so a row with only one of them keeps the other.
	 *
	 * @param array $row_data Import row.
	 * @param int   $post_id  Updated post ID, 0 on insert.
	 *
	 * @return array|null Codes to save, null when the row has no nationality.
	 * @since 0.15.0
	 */
	protected function get_import_nationality( array $row_data, int $post_id ): ?array {

		$codes = [];

		foreach ( [ 'nationality_1', 'nationality_2' ] as $index => $slug ) {
			if ( ! empty( $row_data[ $slug ] ) && is_scalar( $row_data[ $slug ] ) ) {
				$codes[ $index ] = sports_leagues()->data->get_country_code_by_name( sanitize_text_field( $row_data[ $slug ] ) );
			}
		}

		if ( empty( $codes ) ) {
			return null;
		}

		$stored = $post_id ? get_post_meta( $post_id, '_sl_nationality', true ) : [];
		$stored = is_array( $stored ) ? array_values( $stored ) : [];

		return array_values( array_filter( array_replace( $stored, $codes ) ) );
	}

	/**
	 * Import Teams.
	 *
	 * @param $params
	 *
	 * @return array
	 * @since 0.5.2
	 */
	protected function import_teams( $params ) {

		$current_user_id = get_current_user_id();
		$current_time    = current_time( 'mysql' );

		$row_data    = $params['row_data'];
		$insert_mode = 'insert' === $params['mode'];

		$custom_fields_data = [];

		if ( $insert_mode ) {
			$team_data = [
				'post_title'   => '',
				'post_content' => '',
				'post_type'    => 'sl_team',
				'post_status'  => 'publish',
				'post_author'  => $current_user_id,
				'meta_input'   => [
					'_sl_import_time' => $current_time,
				],
			];

			if ( empty( trim( $row_data['team_title'] ) ) ) {
				return $this->get_import_error( __( 'Empty title not allowed', 'sports-leagues' ) );
			}
		} else {
			$team_data = [
				'ID'         => '',
				'post_type'  => 'sl_team',
				'meta_input' => [
					'_sl_import_time' => $current_time,
				],
			];

			if ( ! empty( $row_data['team_id'] ) ) {
				if ( 'sl_team' === get_post_type( absint( $row_data['team_id'] ) ) ) {
					$team_data['ID'] = absint( $row_data['team_id'] );
				}
			} elseif ( ! empty( $row_data['team_external_id'] ) ) {
				$maybe_team_id = sports_leagues()->team->get_team_id_by_external_id( $row_data['team_external_id'] );

				if ( ! empty( $maybe_team_id ) ) {
					$team_data['ID'] = absint( $maybe_team_id );
				}
			}

			if ( empty( $team_data['ID'] ) ) {
				return $this->get_import_error( __( 'Invalid Team ID or External Team ID', 'sports-leagues' ) );
			}
		}

		foreach ( $row_data as $slug => $value ) {

			if ( empty( $value ) || in_array( $slug, [ 'import_info', 'import_status' ], true ) ) {
				continue;
			}

			switch ( $slug ) {
				case 'team_title':
					$team_data['post_title'] = sanitize_text_field( $value );
					break;

				case 'abbreviation':
					$team_data['meta_input']['_sl_abbr'] = sanitize_text_field( $value );
					break;

				case 'city':
					$team_data['meta_input']['_sl_city'] = sanitize_text_field( $value );
					break;

				case 'address':
					$team_data['meta_input']['_sl_address'] = sanitize_text_field( $value );
					break;

				case 'website':
					$team_data['meta_input']['_sl_website'] = sanitize_text_field( $value );
					break;

				case 'founded':
					$team_data['meta_input']['_sl_founded'] = sanitize_text_field( $value );
					break;

				case 'country':
					// Resolve country name to code if not already a valid code
					$team_data['meta_input']['_sl_nationality'] = sports_leagues()->data->get_country_code_by_name( sanitize_text_field( $value ) );
					break;

				case 'team_external_id':
					$team_data['meta_input']['_sl_team_external_id'] = sanitize_text_field( $value );
					break;

				case 'is_national_team':
					// "no" clears the flag: the team editor stores "no" as an empty value
					$team_data['meta_input']['_sl_is_national_team'] = 'yes' === strtolower( sanitize_text_field( $value ) ) ? 'yes' : '';
					break;

				default:
					if ( 0 === mb_strpos( $slug, 'cf__' ) ) {

						$maybe_custom_field = mb_substr( $slug, 4 );

						if ( ! empty( $maybe_custom_field ) ) {
							$custom_fields_data[ $maybe_custom_field ] = sanitize_text_field( $value );
						}
					}
			}
		}

		// Custom Fields
		if ( ! empty( $custom_fields_data ) ) {
			$custom_fields_old = get_post_meta( $team_data['ID'] ?? 0, '_sl_custom_fields', true );

			if ( ! empty( $custom_fields_old ) && is_array( $custom_fields_old ) ) {
				$custom_fields_data = array_merge( $custom_fields_old, $custom_fields_data );
			}
		}

		if ( ! empty( $custom_fields_data ) ) {
			$team_data['meta_input']['_sl_custom_fields'] = $custom_fields_data;
		}

		$post_id = $insert_mode ? wp_insert_post( $team_data ) : wp_update_post( $team_data );

		return $this->get_import_result( $post_id, $insert_mode );
	}

	/**
	 * Import Venues.
	 *
	 * @param $params
	 *
	 * @return array
	 * @since 0.10.3
	 */
	protected function import_venues( $params ) {

		$current_user_id = get_current_user_id();
		$current_time    = current_time( 'mysql' );

		$row_data    = $params['row_data'];
		$insert_mode = 'insert' === $params['mode'];

		$custom_fields_data = [];

		if ( $insert_mode ) {
			$venue_data = [
				'post_title'   => '',
				'post_content' => '',
				'post_type'    => 'sl_venue',
				'post_status'  => 'publish',
				'post_author'  => $current_user_id,
				'meta_input'   => [
					'_sl_import_time' => $current_time,
				],
			];

			if ( empty( trim( $row_data['venue_title'] ) ) ) {
				return $this->get_import_error( __( 'Empty title not allowed', 'sports-leagues' ) );
			}
		} else {
			$venue_data = [
				'ID'         => '',
				'post_type'  => 'sl_venue',
				'meta_input' => [
					'_sl_import_time' => $current_time,
				],
			];

			if ( ! empty( $row_data['venue_id'] ) ) {
				if ( 'sl_venue' === get_post_type( absint( $row_data['venue_id'] ) ) ) {
					$venue_data['ID'] = absint( $row_data['venue_id'] );
				}
			} elseif ( ! empty( $row_data['venue_external_id'] ) ) {
				$maybe_venue_id = sports_leagues()->venue->get_venue_id_by_external_id( $row_data['venue_external_id'] );

				if ( ! empty( $maybe_venue_id ) ) {
					$venue_data['ID'] = absint( $maybe_venue_id );
				}
			}

			if ( empty( $venue_data['ID'] ) ) {
				return $this->get_import_error( __( 'Invalid Venue ID or External Venue ID', 'sports-leagues' ) );
			}
		}

		foreach ( $row_data as $slug => $value ) {

			if ( empty( $value ) || in_array( $slug, [ 'import_info', 'import_status' ], true ) ) {
				continue;
			}

			switch ( $slug ) {
				case 'venue_title':
					$venue_data['post_title'] = sanitize_text_field( $value );
					break;

				case 'city':
					$venue_data['meta_input']['_sl_city'] = sanitize_text_field( $value );
					break;

				case 'address':
					$venue_data['meta_input']['_sl_address'] = sanitize_text_field( $value );
					break;

				case 'website':
					$venue_data['meta_input']['_sl_website'] = sanitize_text_field( $value );
					break;

				case 'capacity':
					$venue_data['meta_input']['_sl_capacity'] = sanitize_text_field( $value );
					break;

				case 'opened':
					$venue_data['meta_input']['_sl_opened'] = sanitize_text_field( $value );
					break;

				case 'description':
					$venue_data['meta_input']['_sl_description'] = sanitize_textarea_field( $value );
					break;

				case 'venue_external_id':
					$venue_data['meta_input']['_sl_venue_external_id'] = sanitize_text_field( $value );
					break;

				default:
					if ( 0 === mb_strpos( $slug, 'cf__' ) ) {

						$maybe_custom_field = mb_substr( $slug, 4 );

						if ( ! empty( $maybe_custom_field ) ) {
							$custom_fields_data[ $maybe_custom_field ] = sanitize_text_field( $value );
						}
					}
			}
		}

		// Custom Fields
		if ( ! empty( $custom_fields_data ) ) {
			$custom_fields_old = get_post_meta( $venue_data['ID'] ?? 0, '_sl_custom_fields', true );

			if ( ! empty( $custom_fields_old ) && is_array( $custom_fields_old ) ) {
				$custom_fields_data = array_merge( $custom_fields_old, $custom_fields_data );
			}
		}

		if ( ! empty( $custom_fields_data ) ) {
			$venue_data['meta_input']['_sl_custom_fields'] = $custom_fields_data;
		}

		$post_id = $insert_mode ? wp_insert_post( $venue_data ) : wp_update_post( $venue_data );

		return $this->get_import_result( $post_id, $insert_mode );
	}

	/**
	 * Import Players.
	 *
	 * @param $params
	 *
	 * @return array
	 * @since 0.5.2
	 */
	protected function import_players( $params ) {

		$current_user_id = get_current_user_id();
		$current_time    = current_time( 'mysql' );

		$row_data    = $params['row_data'];
		$insert_mode = 'insert' === $params['mode'];

		$custom_fields_data = [];

		if ( $insert_mode ) {
			$player_data = [
				'post_title'   => '',
				'post_content' => '',
				'post_type'    => 'sl_player',
				'post_status'  => 'publish',
				'post_author'  => $current_user_id,
				'meta_input'   => [
					'_sl_import_time' => $current_time,
				],
			];

			if ( empty( trim( $row_data['player_name'] ) ) ) {
				return $this->get_import_error( __( 'Empty Name not allowed', 'sports-leagues' ) );
			}
		} else {
			$player_data = [
				'ID'         => '',
				'post_type'  => 'sl_player',
				'meta_input' => [
					'_sl_import_time' => $current_time,
				],
			];

			if ( ! empty( $row_data['player_id'] ) ) {
				if ( 'sl_player' === get_post_type( absint( $row_data['player_id'] ) ) ) {
					$player_data['ID'] = absint( $row_data['player_id'] );
				}
			} elseif ( ! empty( $row_data['player_external_id'] ) ) {
				$maybe_player_id = sports_leagues()->player->get_player_id_by_external_id( $row_data['player_external_id'] );

				if ( ! empty( $maybe_player_id ) ) {
					$player_data['ID'] = absint( $maybe_player_id );
				}
			}

			if ( empty( $player_data['ID'] ) ) {
				return $this->get_import_error( __( 'Invalid Player ID or External Player ID', 'sports-leagues' ) );
			}
		}

		$date_error = $this->get_import_date_error( $row_data, [ 'date_of_birth', 'date_of_death' ] );

		if ( $date_error ) {
			return $this->get_import_error( $date_error );
		}

		foreach ( $row_data as $slug => $value ) {

			if ( empty( $value ) || in_array( $slug, [ 'import_info', 'import_status' ], true ) ) {
				continue;
			}

			switch ( $slug ) {
				case 'player_name':
					$player_data['post_title'] = sanitize_text_field( $value );
					break;

				case 'short_name':
					$player_data['meta_input']['_sl_short_name'] = sanitize_text_field( $value );
					break;

				case 'full_name':
					$player_data['meta_input']['_sl_full_name'] = sanitize_text_field( $value );
					break;

				case 'weight':
					$player_data['meta_input']['_sl_weight'] = sanitize_text_field( $value );
					break;

				case 'height':
					$player_data['meta_input']['_sl_height'] = sanitize_text_field( $value );
					break;

				case 'position':
					// Resolve position name to key if not already a valid key
					$player_data['meta_input']['_sl_position'] = sports_leagues()->data->get_position_key_by_name( sanitize_text_field( $value ) );
					break;

				case 'current_team':
				case 'national_team':
					// Resolve team name to ID if value is not numeric
					$sanitized_value = sanitize_text_field( $value );

					if ( is_numeric( $sanitized_value ) ) {
						$player_data['meta_input'][ '_sl_' . $slug ] = $sanitized_value;
					} else {
						$team_id = sports_leagues()->team->get_team_id_by_title( $sanitized_value );
						$player_data['meta_input'][ '_sl_' . $slug ] = $team_id ?: $sanitized_value;
					}
					break;

				case 'place_of_birth':
					$player_data['meta_input']['_sl_place_of_birth'] = sanitize_text_field( $value );
					break;

				case 'date_of_birth':
					$player_data['meta_input']['_sl_date_of_birth'] = sanitize_text_field( $value );
					break;

				case 'date_of_death':
					$player_data['meta_input']['_sl_date_of_death'] = sanitize_text_field( $value );
					break;

				case 'nationality_1':
				case 'nationality_2':
					// Merged into the stored pair after the loop (get_import_nationality)
					break;

				case 'country_of_birth':
					// Resolve country name to code if not already a valid code
					$player_data['meta_input']['_sl_country_of_birth'] = sports_leagues()->data->get_country_code_by_name( sanitize_text_field( $value ) );
					break;

				case 'bio':
					$player_data['meta_input']['_sl_bio'] = sanitize_textarea_field( $value );
					break;

				case 'player_external_id':
					$player_data['meta_input']['_sl_player_external_id'] = sanitize_text_field( $value );
					break;

				default:
					if ( 0 === mb_strpos( $slug, 'cf__' ) ) {

						$maybe_custom_field = mb_substr( $slug, 4 );

						if ( ! empty( $maybe_custom_field ) ) {
							$custom_fields_data[ $maybe_custom_field ] = sanitize_text_field( $value );
						}
					}
			}
		}

		// Custom Fields
		if ( ! empty( $custom_fields_data ) ) {
			$custom_fields_old = get_post_meta( $player_data['ID'] ?? 0, '_sl_custom_fields', true );

			if ( ! empty( $custom_fields_old ) && is_array( $custom_fields_old ) ) {
				$custom_fields_data = array_merge( $custom_fields_old, $custom_fields_data );
			}
		}

		if ( ! empty( $custom_fields_data ) ) {
			$player_data['meta_input']['_sl_custom_fields'] = $custom_fields_data;
		}

		$nationality = $this->get_import_nationality( $row_data, $insert_mode ? 0 : absint( $player_data['ID'] ) );

		if ( null !== $nationality ) {
			$player_data['meta_input']['_sl_nationality'] = $nationality;
		}

		$post_id = $insert_mode ? wp_insert_post( $player_data ) : wp_update_post( $player_data );

		return $this->get_import_result( $post_id, $insert_mode );
	}

	/**
	 * Import Staff.
	 *
	 * @param $params
	 *
	 * @return array
	 * @since 0.10.3
	 */
	protected function import_staff( $params ) {

		$current_user_id = get_current_user_id();
		$current_time    = current_time( 'mysql' );

		$row_data    = $params['row_data'];
		$insert_mode = 'insert' === $params['mode'];

		$custom_fields_data = [];

		if ( $insert_mode ) {
			$staff_data = [
				'post_title'   => '',
				'post_content' => '',
				'post_type'    => 'sl_staff',
				'post_status'  => 'publish',
				'post_author'  => $current_user_id,
				'meta_input'   => [
					'_sl_import_time' => $current_time,
				],
			];

			if ( empty( trim( $row_data['staff_name'] ) ) ) {
				return $this->get_import_error( __( 'Empty Name not allowed', 'sports-leagues' ) );
			}
		} else {
			$staff_data = [
				'ID'         => '',
				'post_type'  => 'sl_staff',
				'meta_input' => [
					'_sl_import_time' => $current_time,
				],
			];

			if ( ! empty( $row_data['staff_id'] ) ) {
				if ( 'sl_staff' === get_post_type( absint( $row_data['staff_id'] ) ) ) {
					$staff_data['ID'] = absint( $row_data['staff_id'] );
				}
			} elseif ( ! empty( $row_data['staff_external_id'] ) ) {
				$maybe_staff_id = sports_leagues()->staff->get_staff_id_by_external_id( $row_data['staff_external_id'] );

				if ( ! empty( $maybe_staff_id ) ) {
					$staff_data['ID'] = absint( $maybe_staff_id );
				}
			}

			if ( empty( $staff_data['ID'] ) ) {
				return $this->get_import_error( __( 'Invalid Staff ID or External Staff ID', 'sports-leagues' ) );
			}
		}

		$date_error = $this->get_import_date_error( $row_data, [ 'date_of_birth' ] );

		if ( $date_error ) {
			return $this->get_import_error( $date_error );
		}

		foreach ( $row_data as $slug => $value ) {

			if ( empty( $value ) || in_array( $slug, [ 'import_info', 'import_status' ], true ) ) {
				continue;
			}

			switch ( $slug ) {
				case 'staff_name':
					$staff_data['post_title'] = sanitize_text_field( $value );
					break;

				case 'short_name':
					$staff_data['meta_input']['_sl_short_name'] = sanitize_text_field( $value );
					break;

				case 'current_team':
					// Resolve team name to ID if value is not numeric
					$sanitized_value = sanitize_text_field( $value );

					if ( is_numeric( $sanitized_value ) ) {
						$staff_data['meta_input']['_sl_current_team'] = $sanitized_value;
					} else {
						$team_id = sports_leagues()->team->get_team_id_by_title( $sanitized_value );
						$staff_data['meta_input']['_sl_current_team'] = $team_id ?: $sanitized_value;
					}
					break;

				case 'job_title':
					$staff_data['meta_input']['_sl_job_title'] = sanitize_text_field( $value );
					break;

				case 'place_of_birth':
					$staff_data['meta_input']['_sl_place_of_birth'] = sanitize_text_field( $value );
					break;

				case 'date_of_birth':
					$staff_data['meta_input']['_sl_date_of_birth'] = sanitize_text_field( $value );
					break;

				case 'bio':
					$staff_data['meta_input']['_sl_bio'] = sanitize_textarea_field( $value );
					break;

				case 'position':
					// Resolve position name to key if not already a valid key
					$staff_data['meta_input']['_sl_position'] = sports_leagues()->data->get_position_key_by_name( sanitize_text_field( $value ) );
					break;

				case 'nationality_1':
				case 'nationality_2':
					// Merged into the stored pair after the loop (get_import_nationality)
					break;

				case 'staff_external_id':
					$staff_data['meta_input']['_sl_staff_external_id'] = sanitize_text_field( $value );
					break;

				default:
					if ( 0 === mb_strpos( $slug, 'cf__' ) ) {

						$maybe_custom_field = mb_substr( $slug, 4 );

						if ( ! empty( $maybe_custom_field ) ) {
							$custom_fields_data[ $maybe_custom_field ] = sanitize_text_field( $value );
						}
					}
			}
		}

		// Custom Fields
		if ( ! empty( $custom_fields_data ) ) {
			$custom_fields_old = get_post_meta( $staff_data['ID'] ?? 0, '_sl_custom_fields', true );

			if ( ! empty( $custom_fields_old ) && is_array( $custom_fields_old ) ) {
				$custom_fields_data = array_merge( $custom_fields_old, $custom_fields_data );
			}
		}

		if ( ! empty( $custom_fields_data ) ) {
			$staff_data['meta_input']['_sl_custom_fields'] = $custom_fields_data;
		}

		$nationality = $this->get_import_nationality( $row_data, $insert_mode ? 0 : absint( $staff_data['ID'] ) );

		if ( null !== $nationality ) {
			$staff_data['meta_input']['_sl_nationality'] = $nationality;
		}

		$post_id = $insert_mode ? wp_insert_post( $staff_data ) : wp_update_post( $staff_data );

		return $this->get_import_result( $post_id, $insert_mode );
	}

	/**
	 * Import Official.
	 *
	 * @param $params
	 *
	 * @return array
	 * @since 0.10.3
	 */
	protected function import_official( $params ) {

		$current_user_id = get_current_user_id();
		$current_time    = current_time( 'mysql' );

		$row_data    = $params['row_data'];
		$insert_mode = 'insert' === $params['mode'];

		$custom_fields_data = [];

		if ( $insert_mode ) {
			$official_data = [
				'post_title'   => '',
				'post_content' => '',
				'post_type'    => 'sl_official',
				'post_status'  => 'publish',
				'post_author'  => $current_user_id,
				'meta_input'   => [
					'_sl_import_time' => $current_time,
				],
			];

			if ( empty( trim( $row_data['official_name'] ) ) ) {
				return $this->get_import_error( __( 'Empty name not allowed', 'sports-leagues' ) );
			}
		} else {
			$official_data = [
				'ID'         => '',
				'post_type'  => 'sl_official',
				'meta_input' => [
					'_sl_import_time' => $current_time,
				],
			];

			if ( ! empty( $row_data['official_id'] ) ) {
				if ( 'sl_official' === get_post_type( absint( $row_data['official_id'] ) ) ) {
					$official_data['ID'] = absint( $row_data['official_id'] );
				}
			} elseif ( ! empty( $row_data['official_external_id'] ) ) {
				$maybe_official_id = sports_leagues()->official->get_official_id_by_external_id( $row_data['official_external_id'] );

				if ( ! empty( $maybe_official_id ) ) {
					$official_data['ID'] = absint( $maybe_official_id );
				}
			}

			if ( empty( $official_data['ID'] ) ) {
				return $this->get_import_error( __( 'Invalid Official ID or External Official ID', 'sports-leagues' ) );
			}
		}

		$date_error = $this->get_import_date_error( $row_data, [ 'date_of_birth' ] );

		if ( $date_error ) {
			return $this->get_import_error( $date_error );
		}

		foreach ( $row_data as $slug => $value ) {

			if ( empty( $value ) || in_array( $slug, [ 'import_info', 'import_status' ], true ) ) {
				continue;
			}

			switch ( $slug ) {
				case 'official_name':
					$official_data['post_title'] = sanitize_text_field( $value );
					break;

				case 'short_name':
					$official_data['meta_input']['_sl_short_name'] = sanitize_text_field( $value );
					break;

				case 'place_of_birth':
					$official_data['meta_input']['_sl_place_of_birth'] = sanitize_text_field( $value );
					break;

				case 'date_of_birth':
					$official_data['meta_input']['_sl_date_of_birth'] = sanitize_text_field( $value );
					break;

				case 'bio':
					$official_data['meta_input']['_sl_bio'] = sanitize_textarea_field( $value );
					break;

				case 'nationality_1':
				case 'nationality_2':
					// Merged into the stored pair after the loop (get_import_nationality)
					break;

				case 'official_external_id':
					$official_data['meta_input']['_sl_official_external_id'] = sanitize_text_field( $value );
					break;

				default:
					if ( 0 === mb_strpos( $slug, 'cf__' ) ) {

						$maybe_custom_field = mb_substr( $slug, 4 );

						if ( ! empty( $maybe_custom_field ) ) {
							$custom_fields_data[ $maybe_custom_field ] = sanitize_text_field( $value );
						}
					}
			}
		}

		// Custom Fields
		if ( ! empty( $custom_fields_data ) ) {
			$custom_fields_old = get_post_meta( $official_data['ID'] ?? 0, '_sl_custom_fields', true );

			if ( ! empty( $custom_fields_old ) && is_array( $custom_fields_old ) ) {
				$custom_fields_data = array_merge( $custom_fields_old, $custom_fields_data );
			}
		}

		if ( ! empty( $custom_fields_data ) ) {
			$official_data['meta_input']['_sl_custom_fields'] = $custom_fields_data;
		}

		$nationality = $this->get_import_nationality( $row_data, $insert_mode ? 0 : absint( $official_data['ID'] ) );

		if ( null !== $nationality ) {
			$official_data['meta_input']['_sl_nationality'] = $nationality;
		}

		$post_id = $insert_mode ? wp_insert_post( $official_data ) : wp_update_post( $official_data );

		return $this->get_import_result( $post_id, $insert_mode );
	}

	/**
	 * Magic getter for our object.
	 *
	 * @param string $field Field to get.
	 *
	 * @return mixed         Value of the field.
	 * @throws Exception     Throws an exception if the field is invalid.
	 * @since  0.1.0
	 *
	 */
	public function __get( $field ) {

		if ( property_exists( $this, $field ) ) {
			return $this->$field;
		}

		throw new Exception( 'Invalid ' . __CLASS__ . ' property: ' . $field );
	}

	/**
	 * Validate datetime.
	 * From - https://secure.php.net/manual/en/function.checkdate.php#113205
	 *
	 * @param        $date
	 * @param string $format
	 *
	 * @return bool
	 * @since 0.1.0
	 */
	public function validate_date( $date, $format = 'Y-m-d H:i:s' ) {
		$d = DateTime::createFromFormat( $format, $date );

		return $d && $d->format( $format ) === $date;
	}

	/**
	 * Get filtered seasons
	 *
	 * @param string $type
	 * @param int    $id
	 *
	 * @return array
	 * @since 0.11.0
	 */
	public function get_filtered_seasons( $type, $id ) {

		static $options = [
			'player'   => [],
			'staff'    => [],
			'team'     => [],
			'venue'    => [],
			'official' => [],
		];

		// Validate data
		if ( ! in_array( $type, [ 'team', 'staff', 'official', 'venue', 'player' ], true ) ) {
			return [];
		}

		// Return cached
		if ( ! empty( $options[ $type ][ absint( $id ) ] ) ) {
			return $options[ $type ][ absint( $id ) ];
		}

		global $wpdb;

		if ( 'player' === $type ) {
			$options[ $type ][ absint( $id ) ] = $wpdb->get_col(
				$wpdb->prepare(
					"
					SELECT DISTINCT t.slug
					FROM {$wpdb->prefix}sl_player_statistics a
					LEFT JOIN {$wpdb->prefix}sl_games b ON a.game_id = b.game_id
					LEFT JOIN {$wpdb->terms} t ON t.term_id = b.season_id
					WHERE a.c_id__0 = 1 AND a.player_id = %d
					",
					$id
				)
			);
		} elseif ( 'team' === $type ) {
			$options[ $type ][ absint( $id ) ] = $wpdb->get_col(
				$wpdb->prepare(
					"
					SELECT DISTINCT t.slug
					FROM {$wpdb->prefix}sl_games a
					LEFT JOIN {$wpdb->terms} t ON t.term_id = a.season_id
					WHERE a.home_team = %d OR a.away_team = %d
					",
					$id,
					$id
				)
			);

			/*
			|--------------------------------------------------------------------
			| Get club squad slugs
			|--------------------------------------------------------------------
			*/
			$squad_season_ids = sports_leagues()->team->get_team_squad_season_ids( $id );

			if ( ! empty( $squad_season_ids ) ) {
				foreach ( $squad_season_ids as $squad_season_id ) {
					$squad_season_slug = sports_leagues()->season->get_season_slug_by_id( $squad_season_id );

					if ( $squad_season_slug && ! in_array( $squad_season_slug, $options[ $type ][ absint( $id ) ], true ) ) {
						$options[ $type ][ absint( $id ) ][] = $squad_season_slug;
					}
				}
			}
		} elseif ( 'venue' === $type ) {
			$options[ $type ][ absint( $id ) ] = $wpdb->get_col(
				$wpdb->prepare(
					"
					SELECT DISTINCT t.slug
					FROM {$wpdb->prefix}sl_games a
					LEFT JOIN {$wpdb->terms} t ON t.term_id = a.season_id
					WHERE a.venue_id = %d
					",
					$id
				)
			);
		} elseif ( 'official' === $type ) {

			$query = "
					SELECT DISTINCT t.slug
					FROM {$wpdb->prefix}sl_games g
					LEFT JOIN $wpdb->postmeta pm ON ( pm.post_id = g.game_id AND pm.meta_key = '_sl_officials' )
					LEFT JOIN {$wpdb->terms} t ON t.term_id = g.season_id
			";

			$query .= ' WHERE ( pm.meta_value LIKE "' . absint( $id ) . '" OR pm.meta_value LIKE "' . absint( $id ) . ',%" OR pm.meta_value LIKE "%,' . absint( $id ) . '" OR pm.meta_value LIKE "%,' . absint( $id ) . ',%" ) ';

			// phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared
			$options[ $type ][ absint( $id ) ] = $wpdb->get_col( $query );
		} elseif ( 'staff' === $type ) {

			$query = "
					SELECT DISTINCT t.slug
					FROM {$wpdb->prefix}sl_games g
					LEFT JOIN $wpdb->postmeta pm1 ON ( pm1.post_id = g.game_id AND pm1.meta_key = '_sl_staff_home' )
					LEFT JOIN $wpdb->postmeta pm2 ON ( pm2.post_id = g.game_id AND pm2.meta_key = '_sl_staff_away' )
					LEFT JOIN {$wpdb->terms} t ON t.term_id = g.season_id
			";

			$query .= ' WHERE ( pm1.meta_value LIKE "' . absint( $id ) . '" OR pm1.meta_value LIKE "' . absint( $id ) . ',%" OR pm1.meta_value LIKE "%,' . absint( $id ) . '" OR pm1.meta_value LIKE "%,' . absint( $id ) . ',%" ';
			$query .= ' OR      pm2.meta_value LIKE "' . absint( $id ) . '" OR pm2.meta_value LIKE "' . absint( $id ) . ',%" OR pm2.meta_value LIKE "%,' . absint( $id ) . '" OR pm2.meta_value LIKE "%,' . absint( $id ) . ',%" ) ';

			// phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared
			$options[ $type ][ absint( $id ) ] = $wpdb->get_col( $query );
		}

		return empty( $options[ $type ][ absint( $id ) ] ) ? [] : $options[ $type ][ absint( $id ) ];
	}

	/**
	 * Seasons a page's season switch offers ( the classic `<select>` and the team page's season pills, 7.7a ).
	 *
	 * Every season, or with Settings › "Hide seasons without games in season selectors" only the entity's own.
	 * The season the page opens on without `?season=` links to the page without the arg.
	 *
	 * @param int|string $season_id The page's season.
	 * @param array      $filter    { context: team|player|staff|official|venue|..., id }.
	 *
	 * @return array[] Each: { slug, name, url, current } - [] when fewer than 2 seasons exist or none is left.
	 * @since 0.15.0
	 */
	public function get_season_switch( $season_id, $filter = [] ): array {

		// Get all season options
		$season_options = sports_leagues()->season->get_season_slug_options();

		// Hide the switch when number of seasons < 2
		if ( count( $season_options ) < 2 ) {
			return [];
		}

		// Get filtered season options
		if ( 'yes' === Sports_Leagues_Options::get_value( 'hide_not_used_seasons' ) && ! empty( $filter['context'] ) && absint( $filter['id'] ) ) {
			$season_slugs     = $this->get_filtered_seasons( $filter['context'], absint( $filter['id'] ) );
			$filtered_options = [];

			foreach ( $season_options as $option ) {
				if ( in_array( $option['slug'], $season_slugs, true ) ) {
					$filtered_options[] = $option;
				}
			}

			$season_options = $filtered_options;

			if ( in_array( $filter['context'], [ 'team', 'staff', 'official', 'venue', 'player' ], true ) ) {
				$active_season_id = sports_leagues()->get_active_instance_season( $filter['id'], $filter['context'] );
			}
		}

		if ( empty( $season_options ) ) {
			return [];
		}

		// A team / player page may open on another season than the site's ( owner answer 2 ): the season
		// without `?season=` must be the one the page opens on, or the site's season can't be picked.
		if ( empty( $active_season_id ) && in_array( $filter['context'] ?? '', [ 'team', 'player' ], true ) && absint( $filter['id'] ?? 0 ) ) {
			$active_season_id = sports_leagues()->get_active_instance_season( absint( $filter['id'] ), $filter['context'] );
		}

		if ( empty( $active_season_id ) ) {
			$active_season_id = sports_leagues()->get_active_season();
		}

		$active_season_slug = sports_leagues()->season->get_season_slug_by_id( $active_season_id );
		$selected_season    = intval( $season_id ) === $active_season_id ? $active_season_slug : sports_leagues()->season->get_season_slug_by_id( $season_id );
		$switch             = [];

		foreach ( $season_options as $s ) {
			$switch[] = [
				'slug'    => (string) $s['slug'],
				'name'    => (string) $s['name'],
				'url'     => $s['slug'] === $active_season_slug ? remove_query_arg( 'season' ) : add_query_arg( 'season', $s['slug'] ),
				'current' => $s['slug'] === $selected_season,
			];
		}

		return $switch;
	}

	public function season_dropdown( $season_id, $echo = true, $class = '', $filter = [] ) {

		$season_options = $this->get_season_switch( $season_id, $filter );

		if ( empty( $season_options ) ) {
			return '';
		}

		ob_start();
		?>
		<select class="anwp-season-dropdown w-auto <?php echo esc_attr( $class ); ?>">
			<?php foreach ( $season_options as $s ) : ?>
				<option <?php selected( $s['current'] ); ?> data-href="<?php echo esc_url( $s['url'] ); ?>" value="<?php echo esc_attr( $s['slug'] ); ?>"><?php echo esc_attr( $s['name'] ); ?></option>
			<?php endforeach; ?>
		</select>
		<?php

		$output = ob_get_clean();

		/**
		 * Filter season dropdown output.
		 *
		 * @param string $output
		 * @param int    $season_id
		 *
		 * @since 0.11.0
		 */
		$output = apply_filters( 'sports-leagues/layout/season_dropdown', $output, $season_id );

		if ( $echo ) {
			// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			echo $output;
		}

		return $output;
	}

	/**
	 * Get default player photo.
	 *
	 * @return string
	 * @since 0.1.0
	 */
	public function get_default_player_photo() {

		// Get photo from plugin options
		$photo = Sports_Leagues_Customizer::get_value( 'player', 'default_player_photo' );

		if ( ! $photo ) {
			$photo = Sports_Leagues::url( 'public/img/empty_player.png' );
		}

		return $photo;
	}

	/**
	 * Callback for the rest route "/helper/recalculate-index-tables/"
	 *
	 * @param WP_REST_Request $request
	 *
	 * @return mixed
	 * @since 0.5.3
	 */
	public function recalculate_index_tables( WP_REST_Request $request ) {

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( 'Access Denied !!!' );
		}

		global $wpdb;

		// The Toolbox posts it in the body
		$option = intval( $request->get_param( 'option' ) );

		$rows_affected = 0;

		if ( empty( $option ) ) {

			// Drop rows of games that are gone, not published or not fixed. Not TRUNCATE: it would wipe extra_info.
			$this->plugin->game->delete_non_public_rows();

			$game_ids = get_posts(
				[
					'numberposts' => - 1,
					'post_type'   => 'sl_game',
					'post_status' => 'publish',
					'fields'      => 'ids',
				]
			);

			$wpdb->query( 'SET autocommit = 0;' );

			foreach ( $game_ids as $game_id ) {
				$rows_affected += (int) $this->plugin->game->sync_game_row( (int) $game_id );
			}

			$wpdb->query( 'COMMIT;' );
			$wpdb->query( 'SET autocommit = 1;' );
		} elseif ( $option < 0 ) {

			$games_ids = get_posts(
				[
					'numberposts' => - 1,
					'post_type'   => 'sl_game',
					'post_status' => 'publish',
					'fields'      => 'ids',
					'meta_key'    => '_sl_fixed', // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key -- admin Toolbox only.
					'meta_value'  => 'yes', // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_value -- admin Toolbox only.
				]
			);

			$stats_ids = array_map( 'intval', $wpdb->get_col( "SELECT game_id FROM {$wpdb->prefix}sl_games" ) );

			// Missing rows only, N per request
			foreach ( array_slice( array_diff( array_map( 'intval', $games_ids ), $stats_ids ), 0, absint( $option ) ) as $game_id ) {
				$rows_affected += (int) $this->plugin->game->sync_game_row( (int) $game_id );
			}
		}

		// Tools > Database refreshes its Game index card from the new counts.
		return array_merge( [ 'rows' => $rows_affected ], $this->get_game_index_counts() );
	}

	/**
	 * Game index counts for Tools > Database: finished (published, fixed) games, rows in
	 * the sl_games index, and finished games without a row.
	 *
	 * @since 0.15.0
	 *
	 * @return array [ games, index, missing ].
	 */
	public function get_game_index_counts(): array {
		global $wpdb;

		$finished = "
			FROM {$wpdb->posts} p
			INNER JOIN {$wpdb->postmeta} pm ON ( pm.post_id = p.ID AND pm.meta_key = '_sl_fixed' AND pm.meta_value = 'yes' )
			WHERE p.post_type = 'sl_game' AND p.post_status = 'publish'
		";

		// phpcs:disable WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- static SQL built from $wpdb table names.
		$games   = (int) $wpdb->get_var( 'SELECT COUNT( DISTINCT p.ID ) ' . $finished );
		$index   = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}sl_games" );
		$missing = (int) $wpdb->get_var( "SELECT COUNT( DISTINCT p.ID ) {$finished} AND NOT EXISTS ( SELECT 1 FROM {$wpdb->prefix}sl_games g WHERE g.game_id = p.ID )" );
		// phpcs:enable WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.PreparedSQL.InterpolatedNotPrepared

		return [
			'games'   => $games,
			'index'   => $index,
			'missing' => $missing,
		];
	}

	/**
	 * Renders country flag by players nationality.
	 *
	 * @param array $codes
	 *
	 * @return string
	 * @since  0.5.3
	 * @deprecated
	 */
	public function render_player_flag( $codes ) {

		$output = '';

		if ( empty( $codes ) || ! is_array( $codes ) ) {
			return $output;
		}

		ob_start();
		foreach ( $codes as $code ) :
			?>
			<div class="f16" data-toggle="anwp-sl-tooltip" data-tippy-content="<?php echo esc_attr( sports_leagues()->data->get_country_by_code( $code ) ); ?>">
				<span class="flag <?php echo esc_attr( $code ); ?>"></span>
			</div>
			<?php
		endforeach;

		return ob_get_clean();
	}

	/**
	 * Renders team header block.
	 *
	 * @param string $team_logo
	 * @param string $team_title
	 * @param int    $team_id
	 * @param bool   $is_home
	 *
	 * @return string
	 * @since  0.5.3
	 */
	public function render_team_header( $team_logo, $team_title, $team_id, $is_home = true ) {

		if ( empty( $team_title ) && empty( $team_logo ) ) {
			return '';
		}

		$team_color = sports_leagues()->team->get_team_color( $team_id, $is_home );

		ob_start();

		sports_leagues()->load_partial(
			[
				'team_logo'       => $team_logo,
				'team_title'      => $team_title,
				'is_home'         => $is_home,
				'bg_color'        => $this->hex2rgba( $team_color, 0.1 ),
				'team_color'      => $team_color,
				'colorize_header' => 'no' !== Sports_Leagues_Customizer::get_value( 'game', 'colorize_team_header' ),
			],
			'team/team-subheader'
		);

		return ob_get_clean();
	}

	/**
	 * Converts HEX to RGBA
	 *
	 * @param      $color
	 * @param int  $opacity
	 *
	 * @return string
	 * @since 0.5.3
	 */
	public function hex2rgba( $color, $opacity ) {

		$default = 'rgb(0,0,0)';

		if ( empty( $color ) ) {
			return $default;
		}

		if ( '#' === mb_substr( $color, 0, 1 ) ) {
			$color = mb_substr( $color, 1 );
		}

		if ( 6 === strlen( $color ) ) {
			$hex = [ $color[0] . $color[1], $color[2] . $color[3], $color[4] . $color[5] ];
		} elseif ( 3 === strlen( $color ) ) {
			$hex = [ $color[0] . $color[0], $color[1] . $color[1], $color[2] . $color[2] ];
		} else {
			return $default;
		}

		$rgb = array_map( 'hexdec', $hex );

		return $opacity < 1 ? 'rgba(' . implode( ',', $rgb ) . ',' . $opacity . ')' : 'rgb(' . implode( ',', $rgb ) . ')';
	}

	/**
	 * Method returns outcome data.
	 *
	 * @return array
	 * @since 0.5.7
	 */
	public function get_outcome_options() {
		$options = [
			'ft_win'   => [
				'title'  => esc_html__( 'Full-time win', 'sports-leagues' ),
				'points' => Sports_Leagues_Config::get_value( 'points_ft_win', '' ),
				'opp'    => 'ft_loss',
			],
			'ov_win'   => [
				'title'  => esc_html__( 'Overtime win', 'sports-leagues' ),
				'points' => Sports_Leagues_Config::get_value( 'points_ov_win', '' ),
				'opp'    => 'ov_loss',
			],
			'pen_win'  => [
				'title'  => esc_html__( 'Penalty shootout win', 'sports-leagues' ),
				'points' => Sports_Leagues_Config::get_value( 'points_pen_win', '' ),
				'opp'    => 'pen_loss',
			],
			'draw'     => [
				'title'  => esc_html__( 'Draw', 'sports-leagues' ),
				'points' => Sports_Leagues_Config::get_value( 'points_draw', '' ),
				'opp'    => 'draw',
			],
			'pen_loss' => [
				'title'  => esc_html__( 'Penalty shootout loss', 'sports-leagues' ),
				'points' => Sports_Leagues_Config::get_value( 'points_pen_loss', '' ),
				'opp'    => 'pen_win',
			],
			'ov_loss'  => [
				'title'  => esc_html__( 'Overtime loss', 'sports-leagues' ),
				'points' => Sports_Leagues_Config::get_value( 'points_ov_loss', '' ),
				'opp'    => 'ov_win',
			],
			'ft_loss'  => [
				'title'  => esc_html__( 'Full-time loss', 'sports-leagues' ),
				'points' => Sports_Leagues_Config::get_value( 'points_ft_loss', '' ),
				'opp'    => 'ft_win',
			],
		];

		return $options;
	}

	/**
	 * Method returns outcome title by slug.
	 *
	 * @param string $slug
	 *
	 * @return string
	 * @since 0.5.7
	 */
	public function get_outcome_option_by_slug( $slug ) {

		$title = '';

		$options = $this->get_outcome_options();

		if ( ! empty( $options[ $slug ] ) && ! empty( ! empty( $options[ $slug ]['title'] ) ) ) {
			$title = $options[ $slug ]['title'];
		}

		return $title;
	}

	/**
	 * Rendering team form.
	 *
	 * @param array $args
	 *
	 * @return string
	 * @since 0.5.12
	 */
	public function get_team_form( $args ) {

		$args = (object) wp_parse_args(
			$args,
			[
				'team_id'        => '',
				'standing_id'    => '',
				'kickoff_before' => '',
				'date_to'        => '',
				'echo'           => true,
			]
		);

		if ( empty( $args->team_id ) ) {
			return '';
		}

		$series_map = [
			'w' => Sports_Leagues_Config::get_value( 'team_series_w', 'w' ),
			'd' => Sports_Leagues_Config::get_value( 'team_series_d', 'd' ),
			'l' => Sports_Leagues_Config::get_value( 'team_series_l', 'l' ),
		];

		$games_options = [
			'filter_by_team' => $args->team_id,
			'kickoff_before' => $args->kickoff_before,
			'finished'       => 1,
			'limit'          => 5,
			'sort_by_date'   => 'desc',
			'class'          => '',
		];

		if ( ! empty( $args->date_to ) ) {
			$games_options['date_to'] = $args->date_to;
		}

		if ( ! empty( $args->standing_id ) && absint( $args->standing_id ) ) {
			$games_options['group_id'] = get_post_meta( absint( $args->standing_id ), '_sl_group_id', true );
			$games_options['stage_id'] = get_post_meta( absint( $args->standing_id ), '_sl_stage_id', true );
		}

		// Get latest games
		$games = sports_leagues()->game->get_games_extended( $games_options );

		if ( ! empty( $games ) && is_array( $games ) ) {
			$games = array_reverse( $games );
		}

		ob_start();
		?>
		<div class="club-form">
			<?php
			foreach ( $games as $game ) :

				$outcome = absint( $args->team_id ) === absint( $game->home_team ) ? $game->home_outcome : $game->away_outcome;

				if ( empty( $outcome ) ) {
					continue;
				}

				switch ( $outcome ) {
					case 'draw':
						$outcome_label = $series_map['d'];
						$outcome_class = 'anwp-bg-warning';
						break;

					case 'pen_loss':
					case 'ov_loss':
					case 'ft_loss':
						$outcome_label = $series_map['l'];
						$outcome_class = 'anwp-bg-danger';
						break;

					default:
						$outcome_label = $series_map['w'];
						$outcome_class = 'anwp-bg-success';
				}
				?>
				<span data-anwp-sl-game-card-tooltip data-game-id="<?php echo absint( $game->game_id ); ?>"
						class="my-1 d-inline-block team-form__item px-2 text-white text-uppercase anwp-cursor-pointer text-monospace <?php echo esc_attr( $outcome_class ); ?>">
					<?php echo esc_html( $outcome_label ); ?>
				</span>
			<?php endforeach; ?>
		</div>
		<?php
		$output = ob_get_clean();

		if ( $args->echo ) {
			// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			echo $output;
		}

		return $output;
	}

	/**
	 * Get teams form. Used for Standing table.
	 *
	 * @param array $ids
	 * @param int   $standing_id
	 *
	 * @return array
	 * @since 0.5.13
	 */
	public function get_teams_form( $ids, $standing_id ) {

		$ids = array_map( 'absint', $ids );

		if ( empty( $ids ) ) {
			return [];
		}

		$series_map = [
			'w' => Sports_Leagues_Config::get_value( 'team_series_w', 'w' ),
			'd' => Sports_Leagues_Config::get_value( 'team_series_d', 'd' ),
			'l' => Sports_Leagues_Config::get_value( 'team_series_l', 'l' ),
		];

		$games_options = [
			'filter_by_team' => $ids,
			'finished'       => 1,
			'sort_by_date'   => 'desc',
			'class'          => '',
		];

		if ( ! empty( $standing_id ) && absint( $standing_id ) ) {
			$games_options['group_id'] = get_post_meta( absint( $standing_id ), '_sl_group_id', true );
			$games_options['stage_id'] = get_post_meta( absint( $standing_id ), '_sl_stage_id', true );
		}

		// Get latest games
		$games = sports_leagues()->game->get_games_extended( $games_options );

		$team_data = array_fill_keys(
			$ids,
			[
				'games' => [],
				'html'  => '',
			]
		);

		foreach ( $games as $game ) {
			if ( isset( $team_data[ $game->home_team ] ) ) {
				$team_data[ $game->home_team ]['games'][] = $game;
			}

			if ( isset( $team_data[ $game->away_team ] ) ) {
				$team_data[ $game->away_team ]['games'][] = $game;
			}
		}

		foreach ( $team_data as $team_id => $team ) {
			$team['games'] = array_slice( $team['games'], 0, 5 );

			if ( ! empty( $team['games'] ) && is_array( $team['games'] ) ) {
				$team['games'] = array_reverse( $team['games'] );
			}

			ob_start();
			?>
			<div class="club-form">
				<?php
				foreach ( $team['games'] as $game ) :

					$outcome = absint( $team_id ) === absint( $game->home_team ) ? $game->home_outcome : $game->away_outcome;

					if ( empty( $outcome ) ) {
						continue;
					}

					switch ( $outcome ) {
						case 'draw':
							$outcome_label = $series_map['d'];
							$outcome_class = 'anwp-bg-warning';
							break;

						case 'pen_loss':
						case 'ov_loss':
						case 'ft_loss':
							$outcome_label = $series_map['l'];
							$outcome_class = 'anwp-bg-danger';
							break;

						default:
							$outcome_label = $series_map['w'];
							$outcome_class = 'anwp-bg-success';
					}
					?>
					<span data-anwp-sl-game-card-tooltip data-game-id="<?php echo absint( $game->game_id ); ?>"
							class="my-1 d-inline-block team-form__item px-2 text-white text-uppercase text-monospace <?php echo esc_attr( $outcome_class ); ?>">
					<?php echo esc_html( $outcome_label ); ?>
				</span>
				<?php endforeach; ?>
			</div>
			<?php
			$team_data[ $team_id ]['html'] = ob_get_clean();
		}

		return wp_list_pluck( $team_data, 'html' );
	}

	/**
	 * Get post thumb urls.
	 *
	 * @param $thumb_ids
	 *
	 * @return array
	 * @since 0.5.13
	 */
	public function get_thumb_urls_by_post_ids( $thumb_ids ) {
		global $wpdb;

		if ( empty( $thumb_ids ) ) {
			return [];
		}

		$thumb_ids = array_map( 'absint', $thumb_ids );

		$query_string = '"' . implode( '","', $thumb_ids ) . '"';

		$items = $wpdb->get_results(
		// phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
			"
				SELECT post_id, meta_value
				FROM $wpdb->postmeta
				WHERE meta_key = '_wp_attached_file'
					AND post_id IN ($query_string)
			",
			OBJECT_K
		// phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		);

		return $items;
	}

	/**
	 * Get Instance Selector Data
	 *
	 * @param WP_REST_Request $request
	 *
	 * @return WP_Error|WP_HTTP_Response|WP_REST_Response
	 */
	public function get_selector_data( WP_REST_Request $request ) {

		$params = $request->get_params();
		$args   = self::parse_rest_url_params( $params['args'] );

		$args = wp_parse_args(
			$args,
			[
				'context'   => '',
				's'         => '',
				'teams'     => '',
				'countries' => '',
				'team_a'    => '',
				'team_b'    => '',
				'seasons'   => '',
				'leagues'   => '',
			]
		);

		if ( ! in_array( $args['context'], self::$selector_context, true ) ) {
			return rest_ensure_response( [] );
		}

		$items = [];

		switch ( $args['context'] ) {
			case 'player':
				$items = $this->get_selector_player_data( $args );
				break;

			case 'team':
				$items = $this->get_selector_team_data( $args );
				break;

			case 'game':
				$items = $this->get_selector_game_data( $args );
				break;

			case 'tournament':
				$items = $this->get_selector_tournament_data( $args );
				break;

			case 'stage':
				$items = $this->get_selector_stage_data( $args );
				break;

			case 'season':
				$items = $this->get_selector_season_data( $args );
				break;

			case 'league':
				$items = $this->get_selector_league_data( $args );
				break;

			case 'venue':
				$items = $this->get_selector_venue_data( $args );
				break;
		}

		return rest_ensure_response( $items );
	}

	/**
	 * Get Instance Selector Data
	 *
	 * @param WP_REST_Request $request
	 *
	 * @return WP_Error|WP_HTTP_Response|WP_REST_Response
	 */
	public function get_selector_initial( WP_REST_Request $request ) {

		$params = $request->get_params();
		$args   = self::parse_rest_url_params( $params['args'] );

		$args = wp_parse_args(
			$args,
			[
				'context' => '',
				'initial' => '',
			]
		);

		if ( ! in_array( $args['context'], self::$selector_context, true ) ) {
			return rest_ensure_response( [] );
		}

		if ( empty( trim( $args['initial'] ) ) ) {
			return rest_ensure_response( [] );
		}

		$data_initial = wp_parse_id_list( $args['initial'] );
		$output       = '';

		switch ( $args['context'] ) {
			case 'player':
				$output = $this->get_selector_player_initial( $data_initial );
				break;

			case 'team':
				$output = $this->get_selector_team_initial( $data_initial );
				break;

			case 'game':
				$output = $this->get_selector_game_initial( $data_initial );
				break;

			case 'tournament':
				$output = $this->get_selector_tournament_initial( $data_initial );
				break;

			case 'stage':
				$output = $this->get_selector_stage_initial( $data_initial );
				break;

			case 'season':
				$output = $this->get_selector_season_initial( $data_initial );
				break;

			case 'league':
				$output = $this->get_selector_league_initial( $data_initial );
				break;

			case 'venue':
				$output = $this->get_selector_venue_initial( $data_initial );
				break;
		}

		return rest_ensure_response( [ 'items' => $output ] );
	}

	/**
	 * Get selector player initial data.
	 *
	 * @param array $data_initial
	 *
	 * @return array
	 * @since 0.9.0
	 */
	private function get_selector_player_initial( array $data_initial ): array {

		$query_args = [
			'post_type'               => [ 'sl_player' ],
			'posts_per_page'          => 30,
			'include'                 => $data_initial,
			'cache_results'           => false,
			'update_post_meta_cache'  => false,
			'update_post_term_cache ' => false,
			'post_status'             => [ 'publish', 'sl-hidden' ],
		];

		$results = get_posts( $query_args );

		if ( empty( $results ) || ! is_array( $results ) ) {
			return [];
		}

		$output = [];

		foreach ( $results as $result_item ) {
			$output[] = [
				'id'    => $result_item->ID,
				'title' => $result_item->post_title,
			];
		}

		return $output;
	}

	/**
	 * Get selector team initial data.
	 *
	 * @param array $data_initial
	 *
	 * @return array
	 * @since 0.9.0
	 */
	private function get_selector_team_initial( array $data_initial ): array {

		$query_args = [
			'post_type'               => [ 'sl_team' ],
			'posts_per_page'          => 50,
			'include'                 => $data_initial,
			'cache_results'           => false,
			'update_post_meta_cache'  => false,
			'update_post_term_cache ' => false,
			'post_status'             => [ 'publish', 'sl-hidden' ],
		];

		$results = get_posts( $query_args );

		if ( empty( $results ) || ! is_array( $results ) ) {
			return [];
		}

		$output = [];

		foreach ( $results as $result_item ) {
			$output[] = [
				'id'    => $result_item->ID,
				'title' => $result_item->post_title,
				'img'   => sports_leagues()->team->get_team_by_id( $result_item->ID )->logo ?: sports_leagues()->team->get_team_by_id( $result_item->ID )->logo_small,
			];
		}

		return $output;
	}

	/**
	 * Get selector player data.
	 *
	 * @param array $search_data
	 *
	 * @return false|string
	 * @since 0.9.0
	 */
	private function get_selector_player_data( array $search_data ): array {

		$query_args = [
			'post_type'      => [ 'sl_player' ],
			'posts_per_page' => 30,
			'post_status'    => [ 'publish', 'sl-hidden' ],
			's'              => $search_data['s'],
		];

		$meta_query = [];

		if ( ! empty( $search_data['teams'] ) && absint( $search_data['teams'] ) ) {
			$meta_query[] = [
				'key'   => '_sl_current_team',
				'value' => absint( $search_data['teams'] ),
			];
		}

		if ( ! empty( $search_data['countries'] ) ) {
			$meta_query[] = [
				'key'     => '_sl_nationality',
				'value'   => '"' . sanitize_text_field( $search_data['countries'] ) . '"',
				'compare' => 'LIKE',
			];
		}

		if ( ! empty( $meta_query ) ) {
			$query_args['meta_query'] = $meta_query;
		}

		$results = get_posts( $query_args );

		$output = [
			'columns' => [
				[
					'slug'  => 'title',
					'title' => esc_html__( 'Player Name', 'sports-league' ),
				],
				[
					'slug'  => 'date_of_birth',
					'title' => esc_html__( 'Date of Birth', 'sports-league' ),
				],
				[
					'slug'  => 'team',
					'title' => esc_html__( 'Team', 'sports-league' ),
				],
				[
					'slug'  => 'flag',
					'title' => esc_html__( 'Country', 'sports-league' ),
				],
				[
					'slug'  => 'id',
					'title' => esc_html__( 'ID', 'sports-league' ),
				],
			],
			'rows'    => [],
		];

		foreach ( $results as $player ) {
			$country_code = ( (array) get_post_meta( $player->ID, '_sl_nationality', true ) )[0] ?? '';

			$team_id       = (int) get_post_meta( $player->ID, '_sl_current_team', true );
			$teams_options = $this->plugin->team->get_team_options();

			$output['rows'][] = [
				'title'         => $player->post_title,
				'id'            => $player->ID,
				'date_of_birth' => get_post_meta( $player->ID, '_sl_date_of_birth', true ),
				'flag'          => $country_code ? ( $this->get_flags_sprite_url() . '#sl-flag--' . $this->get_flag_symbol( $country_code ) ) : '',
				'country'       => $country_code ? ( sports_leagues()->data->get_country_by_code( $country_code ) ) : '',
				'team'          => $teams_options[ $team_id ] ?? '',
			];
		}

		return $output;
	}

	/**
	 * Get selector game data.
	 *
	 * @param array $search_data
	 *
	 * @return false|string
	 * @since 0.9.2
	 */
	private function get_selector_game_data( array $search_data ): array {

		$args = [
			'season_id'    => absint( $search_data['seasons'] ) ?: '',
			'team_a'       => absint( $search_data['team_a'] ),
			'team_b'       => absint( $search_data['team_b'] ),
			'sort_by_date' => 'asc',
			'limit'        => 50,
		];

		if ( ! empty( $search_data['date'] ) ) {
			$args['date_to']   = sanitize_text_field( $search_data['date'] );
			$args['date_from'] = sanitize_text_field( $search_data['date'] );
		}

		// Admin game selector: a password-protected game stays selectable
		$games = sports_leagues()->game->get_games_extended( $args + [ 'include_protected' => true ], 'stats' );

		$output = [
			'columns' => [
				[
					'slug'  => 'title',
					'title' => '',
				],
				[
					'slug'  => 'id',
					'title' => esc_html__( 'ID', 'sports-leagues' ),
				],
			],
			'rows'    => [],
		];

		foreach ( $games as $game ) {

			$team_a_title = sports_leagues()->team->get_team_by_id( $game->home_team )->title;
			$team_b_title = sports_leagues()->team->get_team_by_id( $game->away_team )->title;
			$game_scores  = absint( $game->finished ) ? ( $game->home_scores . ':' . $game->away_scores ) : '?:?';
			$game_date    = explode( ' ', $game->kickoff )[0];
			$game_title   = $team_a_title . ' - ' . $team_b_title . ' - ' . $game_date . ' - ' . $game_scores;

			$output['rows'][] = [
				'title' => $game_title,
				'id'    => $game->game_id,
			];
		}

		return $output;
	}

	/**
	 * Get selector game initial data.
	 *
	 * @param array $data_initial
	 *
	 * @return array
	 * @since 0.9.2
	 */
	private function get_selector_game_initial( array $data_initial ): array {

		$args = [
			'include_ids'  => implode( ',', $data_initial ),
			'sort_by_date' => 'asc',
		];

		// Admin game selector: a password-protected game stays selectable
		$games = sports_leagues()->game->get_games_extended( $args + [ 'include_protected' => true ], 'stats' );

		if ( empty( $games ) || ! is_array( $games ) ) {
			return [];
		}

		$output = [];

		foreach ( $games as $game ) {

			$team_a_title = sports_leagues()->team->get_team_by_id( $game->home_team )->title;
			$team_b_title = sports_leagues()->team->get_team_by_id( $game->away_team )->title;
			$game_scores  = absint( $game->finished ) ? ( $game->home_scores . ':' . $game->away_scores ) : '?:?';
			$game_date    = explode( ' ', $game->kickoff )[0];

			$output[] = [
				'id'    => $game->game_id,
				'title' => $team_a_title . ' - ' . $team_b_title . ' - ' . $game_date . ' - ' . $game_scores,
			];
		}

		return $output;
	}

	/**
	 * Get selector team data.
	 *
	 * @param array $search_data
	 *
	 * @return array
	 * @since 0.9.0
	 */
	private function get_selector_team_data( array $search_data ): array {

		$query_args = [
			'post_type'      => [ 'sl_team' ],
			'posts_per_page' => 30,
			's'              => $search_data['s'],
			'orderby'        => 'title',
			'order'          => 'ASC',
			'post_status'    => [ 'publish', 'sl-hidden' ],
		];

		$meta_query = [];

		if ( ! empty( $search_data['countries'] ) ) {
			$meta_query[] = [
				'key'   => '_sl_nationality',
				'value' => sanitize_text_field( $search_data['countries'] ),
			];
		}

		if ( ! empty( $meta_query ) ) {
			$query_args['meta_query'] = $meta_query;
		}

		$results = get_posts( $query_args );

		$output = [
			'columns' => [
				[
					'slug'  => 'img',
					'title' => '',
				],
				[
					'slug'  => 'title',
					'title' => esc_html__( 'Team Title', 'sports-leagues' ),
				],
				[
					'slug'  => 'city',
					'title' => esc_html__( 'City', 'sports-leagues' ),
				],
				[
					'slug'  => 'flag',
					'title' => esc_html__( 'Country', 'sports-leagues' ),
				],
				[
					'slug'  => 'id',
					'title' => esc_html__( 'ID', 'sports-leagues' ),
				],
			],
			'rows'    => [],
		];

		/** @var WP_Post $team */
		foreach ( $results as $team ) {
			$country_code = get_post_meta( $team->ID, '_sl_nationality', true );

			$output['rows'][] = [
				'title'   => $team->post_title,
				'id'      => $team->ID,
				'city'    => esc_html( get_post_meta( $team->ID, '_sl_city', true ) ),
				'flag'    => $country_code ? ( $this->get_flags_sprite_url() . '#sl-flag--' . $this->get_flag_symbol( $country_code ) ) : '',
				'country' => $country_code ? ( sports_leagues()->data->get_country_by_code( $country_code ) ) : '',
				'img'     => sports_leagues()->team->get_team_by_id( $team->ID )->logo_small ?: sports_leagues()->team->get_team_by_id( $team->ID )->logo,
			];
		}

		return $output;
	}

	/**
	 * Get selector Tournament initial data.
	 *
	 * @param array $data_initial
	 *
	 * @return array
	 * @since 0.12.4
	 */
	private function get_selector_tournament_initial( array $data_initial ): array {

		$output = [];
		foreach ( $data_initial as $id ) {
			$tournament_obj = sports_leagues()->tournament->get_tournament( $id );

			if ( $tournament_obj->id ?? 0 ) {
				$output[] = [
					'id'    => $tournament_obj->id,
					'title' => $tournament_obj->title,
					'img'   => $tournament_obj->logo ?: '',
				];
			}
		}

		return $output;
	}

	/**
	 * Get selector Tournament Stage initial data.
	 *
	 * @param array $data_initial
	 *
	 * @return array
	 * @since 0.12.4
	 */
	private function get_selector_stage_initial( array $data_initial ): array {

		if ( empty( $data_initial ) || ! is_array( $data_initial ) ) {
			return [];
		}

		$query_args = [
			'post_type'               => [ 'sl_tournament' ],
			'posts_per_page'          => 50,
			'post_status'             => [ 'publish', 'sl-hidden' ],
			'include'                 => $data_initial,
			'cache_results'           => false,
			'update_post_meta_cache'  => false,
			'update_post_term_cache ' => false,
			'post_parent__not_in'     => [ 0 ],
		];

		$results = get_posts( $query_args );

		if ( empty( $results ) || ! is_array( $results ) ) {
			return [];
		}

		$output = [];

		/** @var $result_item WP_Post */
		foreach ( $results as $result_item ) {
			$output[] = [
				'id'    => $result_item->ID,
				'title' => sports_leagues()->tournament->get_tournament( $result_item->post_parent )->title . ' - ' . $result_item->post_title,
				'img'   => sports_leagues()->tournament->get_tournament( $result_item->post_parent )->logo ?: '',
			];
		}

		return $output;
	}

	/**
	 * Get selector tournament data.
	 *
	 * @param array $search_data
	 *
	 * @return array
	 * @since 0.12.4
	 */
	private function get_selector_tournament_data( array $search_data ): array {

		$query_args = [
			'post_type'   => [ 'sl_tournament' ],
			'numberposts' => 30,
			's'           => $search_data['s'],
			'orderby'     => 'title',
			'order'       => 'ASC',
			'fields'      => 'ids',
			'post_parent' => 0,
			'post_status' => [ 'publish', 'sl-hidden' ],
		];

		$tax_query = [];

		if ( ! empty( $search_data['seasons'] ) && absint( $search_data['seasons'] ) ) {
			$tax_query[] =
				[
					'taxonomy' => 'sl_season',
					'terms'    => absint( $search_data['seasons'] ),
				];
		}

		if ( ! empty( $search_data['leagues'] ) && absint( $search_data['leagues'] ) ) {
			$tax_query[] =
				[
					'taxonomy' => 'sl_league',
					'terms'    => absint( $search_data['leagues'] ),
				];
		}

		if ( ! empty( $tax_query ) ) {
			$query_args['tax_query'] = $tax_query;
		}

		$tournament_ids = get_posts( $query_args );

		$output = [
			'columns' => [
				[
					'slug'  => 'img',
					'title' => '',
				],
				[
					'slug'  => 'title',
					'title' => esc_html__( 'Tournament', 'sports-leagues' ),
				],
				[
					'slug'  => 'season',
					'title' => esc_html__( 'Season', 'sports-leagues' ),
				],
				[
					'slug'  => 'id',
					'title' => esc_html__( 'ID', 'sports-leagues' ),
				],
			],
			'rows'    => [],
		];

		foreach ( $tournament_ids as $tournament_id ) {
			$tournament_obj = sports_leagues()->tournament->get_tournament( $tournament_id );

			if ( $tournament_obj ) {
				$output['rows'][] = [
					'title'  => $tournament_obj->title,
					'season' => $tournament_obj->season_text,
					'id'     => $tournament_obj->id,
					'img'    => $tournament_obj->logo ?: '',
				];
			}
		}

		return $output;
	}

	/**
	 * Get selector tournament data.
	 *
	 * @param array $search_data
	 *
	 * @return array
	 * @since 0.12.4
	 */
	private function get_selector_stage_data( array $search_data ): array {

		$query_args = [
			'post_type'   => [ 'sl_tournament' ],
			'numberposts' => 30,
			's'           => $search_data['s'],
			'orderby'     => 'title',
			'order'       => 'ASC',
			'fields'      => 'ids',
			'post_parent' => 0,
			'post_status' => [ 'publish', 'sl-hidden' ],
		];

		$tax_query = [];

		if ( ! empty( $search_data['season'] ) && absint( $search_data['season'] ) ) {
			$tax_query[] =
				[
					'taxonomy' => 'sl_season',
					'terms'    => absint( $search_data['season'] ),
				];
		}

		if ( ! empty( $search_data['league'] ) && absint( $search_data['league'] ) ) {
			$tax_query[] =
				[
					'taxonomy' => 'sl_league',
					'terms'    => absint( $search_data['league'] ),
				];
		}

		if ( ! empty( $tax_query ) ) {
			$query_args['tax_query'] = $tax_query;
		}

		$tournament_ids = get_posts( $query_args );

		$output = [
			'columns' => [
				[
					'slug'  => 'img',
					'title' => '',
				],
				[
					'slug'  => 'title',
					'title' => esc_html__( 'Tournament', 'sports-leagues' ),
				],
				[
					'slug'  => 'season',
					'title' => esc_html__( 'Season', 'sports-leagues' ),
				],
				[
					'slug'  => 'id',
					'title' => esc_html__( 'ID', 'sports-leagues' ),
				],
			],
			'rows'    => [],
		];

		foreach ( $tournament_ids as $tournament_id ) {
			$tournament_obj = sports_leagues()->tournament->get_tournament( $tournament_id );

			if ( $tournament_obj && ! empty( $tournament_obj->stages ) ) {
				foreach ( $tournament_obj->stages as $stage ) {
					$output['rows'][] = [
						'title'  => $tournament_obj->title . ' - ' . $stage->title,
						'season' => $tournament_obj->season_text,
						'id'     => $stage->id,
						'img'    => $tournament_obj->logo ?: '',
					];
				}
			}
		}

		return $output;
	}

	/**
	 * Get selector season data.
	 *
	 * @param array $search_data
	 *
	 * @return array
	 * @since 0.12.4
	 */
	private function get_selector_season_data( array $search_data ): array {
		$all_seasons = get_terms(
			[
				'number'     => 50,
				'search'     => $search_data['s'],
				'orderby'    => 'name',
				'taxonomy'   => 'sl_season',
				'hide_empty' => false,
			]
		);

		$output = [
			'columns' => [
				[
					'slug'  => 'title',
					'title' => esc_html__( 'Season', 'sports-leagues' ),
				],
				[
					'slug'  => 'id',
					'title' => esc_html__( 'ID', 'sports-leagues' ),
				],
			],
			'rows'    => [],
		];

		foreach ( $all_seasons as $season_obj ) {
			$output['rows'][] = [
				'id'    => $season_obj->term_id,
				'title' => $season_obj->name,
			];
		}

		return $output;
	}

	/**
	 * Get selector Season initial data.
	 *
	 * @param array $data_initial
	 *
	 * @return array
	 * @since 0.12.4
	 */
	private function get_selector_season_initial( array $data_initial ): array {

		$query_args = [
			'number'     => 50,
			'include'    => $data_initial,
			'orderby'    => 'name',
			'taxonomy'   => 'sl_season',
			'hide_empty' => false,
		];

		$results = get_terms( $query_args );

		if ( empty( $results ) || ! is_array( $results ) ) {
			return [];
		}

		$output = [];

		foreach ( $results as $season_obj ) {
			$output[] = [
				'id'    => $season_obj->term_id,
				'title' => $season_obj->name,
			];
		}

		return $output;
	}

	/**
	 * Get selector venue data.
	 *
	 * @param array $search_data
	 *
	 * @return array
	 * @since 0.14.1
	 */
	private function get_selector_venue_data( array $search_data ): array {
		$query_args = [
			'post_type'      => [ 'sl_venue' ],
			'posts_per_page' => 30,
			's'              => $search_data['s'],
			'orderby'        => 'title',
			'order'          => 'ASC',
			'post_status'    => [ 'publish' ],
		];

		$results = get_posts( $query_args );

		$output = [
			'columns' => [
				[
					'slug'  => 'title',
					'title' => esc_html__( 'Venue', 'sports-leagues' ),
				],
				[
					'slug'  => 'city',
					'title' => esc_html__( 'City', 'sports-leagues' ),
				],
				[
					'slug'  => 'id',
					'title' => esc_html__( 'ID', 'sports-leagues' ),
				],
			],
			'rows'    => [],
		];

		/** @var WP_Post $venue */
		foreach ( $results as $venue ) {
			$output['rows'][] = [
				'id'    => $venue->ID,
				'title' => $venue->post_title,
				'city'  => esc_html( get_post_meta( $venue->ID, '_sl_city', true ) ),
			];
		}

		return $output;
	}

	/**
	 * Get selector venue initial data.
	 *
	 * @param array $data_initial
	 *
	 * @return array
	 * @since 0.14.1
	 */
	private function get_selector_venue_initial( array $data_initial ): array {
		$query_args = [
			'post_type'               => [ 'sl_venue' ],
			'posts_per_page'          => 50,
			'include'                 => $data_initial,
			'cache_results'           => false,
			'update_post_meta_cache'  => false,
			'update_post_term_cache ' => false,
			'post_status'             => [ 'publish' ],
		];

		$results = get_posts( $query_args );

		if ( empty( $results ) || ! is_array( $results ) ) {
			return [];
		}

		$output = [];

		foreach ( $results as $venue ) {
			$output[] = [
				'id'    => $venue->ID,
				'title' => $venue->post_title,
			];
		}

		return $output;
	}

	/**
	 * Get selector league data.
	 *
	 * @param array $search_data
	 *
	 * @return array
	 * @since 0.14.1
	 */
	private function get_selector_league_data( array $search_data ): array {
		$all_leagues = get_terms(
			[
				'number'     => 50,
				'search'     => $search_data['s'],
				'orderby'    => 'name',
				'taxonomy'   => 'sl_league',
				'hide_empty' => false,
			]
		);

		$output = [
			'columns' => [
				[
					'slug'  => 'title',
					'title' => esc_html__( 'League', 'sports-leagues' ),
				],
				[
					'slug'  => 'id',
					'title' => esc_html__( 'ID', 'sports-leagues' ),
				],
			],
			'rows'    => [],
		];

		foreach ( $all_leagues as $league_obj ) {
			$output['rows'][] = [
				'id'    => $league_obj->term_id,
				'title' => $league_obj->name,
			];
		}

		return $output;
	}

	/**
	 * Get selector league initial data.
	 *
	 * @param array $data_initial
	 *
	 * @return array
	 * @since 0.14.1
	 */
	private function get_selector_league_initial( array $data_initial ): array {
		$query_args = [
			'number'     => 50,
			'include'    => $data_initial,
			'orderby'    => 'name',
			'taxonomy'   => 'sl_league',
			'hide_empty' => false,
		];

		$results = get_terms( $query_args );

		if ( empty( $results ) || ! is_array( $results ) ) {
			return [];
		}

		$output = [];

		foreach ( $results as $league_obj ) {
			$output[] = [
				'id'    => $league_obj->term_id,
				'title' => $league_obj->name,
			];
		}

		return $output;
	}

	/**
	 * Recursive sanitization.
	 *
	 * @param string|array
	 *
	 * @return string|array
	 */
	public function recursive_sanitize( $value ) {
		if ( is_array( $value ) ) {
			return array_map( [ $this, 'recursive_sanitize' ], $value );
		} else {
			return is_scalar( $value ) ? sanitize_text_field( $value ) : $value;
		}
	}

	/**
	 * Get options in Select2 format
	 *
	 * @param array
	 *
	 * @return array
	 */
	public function get_select2_formatted_options( $options ) {
		$output = [];

		foreach ( $options as $option_key => $option_text ) {
			$output[] = [
				'id'   => $option_key,
				'text' => $option_text,
			];
		}

		return $output;
	}

	/**
	 * Get Youtube ID from url
	 *
	 * @param $url
	 *
	 * @return string Youtube ID or empty string
	 */
	public function get_youtube_id( $url ) {

		if ( mb_strlen( $url ) <= 11 ) {
			return $url;
		}

		preg_match( "/^(?:http(?:s)?:\/\/)?(?:www\.)?(?:m\.)?(?:youtu\.be\/|youtube\.com\/(?:(?:watch)?\?(?:.*&)?v(?:i)?=|(?:embed|v|vi|user)\/))([^\?&\"'>]+)/", $url, $matches );

		return isset( $matches[1] ) ? $matches[1] : '';
	}

	/**
	 * Create metabox header
	 *
	 * @param array $data
	 *
	 * @return string
	 * @since 0.10.0
	 */
	public function create_metabox_header( $data ) {

		$data = wp_parse_args(
			$data,
			[
				'icon'         => '',
				'classes'      => 'mb-4',
				'icon_classes' => 'anwp-icon--octi',
				'label'        => '',
				'slug'         => '',
			]
		);

		// put some code into echo() to fix formatting issue
		ob_start();
		echo '<div class="anwp-border anwp-border-gray-500 ' . esc_attr( $data['classes'] ) . '" id="' . esc_attr( $data['slug'] ) . '">';
		?>
		<div class="anwp-border-bottom anwp-border-gray-500 bg-white d-flex align-items-center px-1 py-2 anwp-text-gray-700 anwp-font-semibold">
			<svg class="anwp-icon anwp-icon--s16 mx-2 anwp-fill-current <?php echo esc_attr( $data['icon_classes'] ); ?>">
				<use xlink:href="#icon-<?php echo esc_attr( $data['icon'] ); ?>"></use>
			</svg>
			<span><?php echo esc_html( $data['label'] ); ?></span>
		</div>
		<?php
		echo '<div class="bg-white p-3">';

		return ob_get_clean();
	}

	/**
	 * Handles sanitization for text field.
	 *
	 * @param mixed $value The unsanitized value from the form.
	 *
	 * @return mixed                  Sanitized value to be stored.
	 */
	public function sanitize_cmb2_sl_text( $value ) {

		if ( current_user_can( 'manage_options' ) || apply_filters( 'sports-leagues/cmb2_text_content/allow_unsanitized', false ) ) {
			return $value;
		}

		return wp_kses_post( $value );
	}

	/**
	 * Get Global Selector Data
	 *
	 * @return WP_Error|WP_HTTP_Response|WP_REST_Response
	 */
	public function get_selector_global_options() {

		$options = [];

		// Seasons
		$options['seasons'] = sports_leagues()->helper->get_select2_formatted_options( sports_leagues()->season->get_season_options() );

		// Leagues
		$options['leagues'] = [];
		foreach ( sports_leagues()->league->get_league_options() as $league_id => $league_title ) {
			$country = sports_leagues()->data->get_country_by_code( sports_leagues()->league->get_league_country_code( $league_id ) );

			$options['leagues'][] = [
				'id'   => $league_id,
				'text' => $league_title . ( $country ? " ($country)" : '' ),
			];
		}

		$options['leagues'] = wp_list_sort( $options['leagues'], 'text' );

		// Countries
		$options['countries'] = [];
		$flags_url = $this->get_flags_sprite_url();
		foreach ( sports_leagues()->data->get_countries() as $option_key => $option_text ) {
			$options['countries'][] = [
				'id'   => $option_key,
				'text' => $option_text,
				'flag' => $flags_url . '#sl-flag--' . $this->get_flag_symbol( (string) $option_key ),
			];
		}

		$options['countries'] = wp_list_sort( $options['countries'], 'text' );

		// teams
		$options['teams'] = [];
		foreach ( sports_leagues()->team->get_team_options() as $option_key => $option_text ) {
			$options['teams'][] = [
				'id'   => $option_key,
				'text' => $option_text,
				'img'  => sports_leagues()->team->get_team_by_id( $option_key )->logo ?: sports_leagues()->team->get_team_by_id( $option_key )->logo_small,
			];
		}

		$options['teams'] = wp_list_sort( $options['teams'], 'text' );

		return rest_ensure_response( [ 'options' => $options ] );
	}

	/**
	 * Parse Url params from WP Json request and return array with params.
	 *
	 * @param string $params_string
	 *
	 * @return array
	 */
	public static function parse_rest_url_params( string $params_string ): array {

		$args = [];

		foreach ( explode( '~', $params_string ) as $arg_string ) {
			$arg_parsed = explode( ':', $arg_string, 2 );

			if ( isset( $arg_parsed[1] ) ) {
				$args[ sanitize_key( $arg_parsed[0] ) ] = sanitize_text_field( urldecode( $arg_parsed[1] ) );
			}
		}

		return $args;
	}

	/**
	 * Is this entity public - published and not password-protected.
	 *
	 * Gate for public REST routes that return or render one entity ( SL-BUG-018 ). The sl_games row is
	 * not enough: password-protected games keep "publish", and Quick Edit unpublishes a game without
	 * removing its row. The password is checked on the post row, not the visitor's cookie, because
	 * public responses can be cached by a CDN.
	 *
	 * @param WP_Post|int $post      Post or post ID.
	 * @param string      $post_type Expected post type; '' = any.
	 *
	 * @return bool
	 * @since 0.14.3
	 */
	public static function is_public_entity( $post, string $post_type = '' ): bool {

		$post = get_post( $post );

		if ( ! $post instanceof WP_Post || ( '' !== $post_type && $post_type !== $post->post_type ) ) {
			return false;
		}

		if ( 'publish' !== $post->post_status || '' !== $post->post_password ) {
			return false;
		}

		// A child post ( a tournament stage ) is public only while every parent is ( FL-BUG-438's twin ).
		// The depth cap stops a parent loop; a chain deeper than that isn't public.
		for ( $depth = 0; $post->post_parent && $depth < 5; $depth++ ) {
			$post = get_post( $post->post_parent );

			if ( ! $post instanceof WP_Post || 'publish' !== $post->post_status || '' !== $post->post_password ) {
				return false;
			}
		}

		return ! $post->post_parent;
	}
}
