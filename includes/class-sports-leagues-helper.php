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

		// Modify CMB2 metabox form
		add_filter( 'cmb2_get_metabox_form_format', [ $this, 'modify_cmb2_metabox_form_format' ], 10, 3 );

		add_action( 'admin_init', [ $this, 'download_csv' ] );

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

		$import_status = [
			'result'     => 'error',
			'post_title' => '',
			'post_url'   => '',
			'post_edit'  => '',
		];

		switch ( $params['type'] ) {
			case 'teams':
				$import_status = $this->import_teams( $params, $import_status );
				break;

			case 'players':
				$import_status = $this->import_players( $params, $import_status );
				break;

			case 'staff':
				$import_status = $this->import_staff( $params, $import_status );
				break;

			case 'officials':
				$import_status = $this->import_official( $params, $import_status );
				break;

			case 'venues':
				$import_status = $this->import_venues( $params, $import_status );
				break;
		}

		return rest_ensure_response( $import_status );
	}

	/**
	 * Import Teams.
	 *
	 * @param $params
	 * @param $import_status
	 *
	 * @return array
	 * @since 0.5.2
	 */
	protected function import_teams( $params, $import_status ) {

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
				$import_status['post_title'] = 'Empty title not allowed';

				return $import_status;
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
				$import_status['post_title'] = 'Invalid Team ID or External Team ID';

				return $import_status;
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
					if ( 'yes' === sanitize_text_field( $value ) ) {
						$team_data['meta_input']['_sl_is_national_team'] = 'yes';
					}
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
			$custom_fields_old = get_post_meta( $team_data['ID'], '_sl_custom_fields', true );

			if ( ! empty( $custom_fields_old ) && is_array( $custom_fields_old ) ) {
				$custom_fields_data = array_merge( $custom_fields_old, $custom_fields_data );
			}
		}

		if ( ! empty( $custom_fields_data ) ) {
			$team_data['meta_input']['_sl_custom_fields'] = $custom_fields_data;
		}

		$post_id = $insert_mode ? wp_insert_post( $team_data ) : wp_update_post( $team_data );

		if ( absint( $post_id ) ) {
			$post_obj = get_post( $post_id );

			$import_status['result']     = 'success';
			$import_status['post_title'] = $post_obj->post_title;
			$import_status['post_url']   = get_permalink( $post_obj );
			$import_status['post_edit']  = get_edit_post_link( $post_obj );
		}

		return $import_status;
	}

	/**
	 * Import Venues.
	 *
	 * @param $params
	 * @param $import_status
	 *
	 * @return array
	 * @since 0.10.3
	 */
	protected function import_venues( $params, $import_status ) {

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
				$import_status['post_title'] = 'Empty title not allowed';

				return $import_status;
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
				$import_status['post_title'] = 'Invalid Venue ID or External Venue ID';

				return $import_status;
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
			$custom_fields_old = get_post_meta( $venue_data['ID'], '_sl_custom_fields', true );

			if ( ! empty( $custom_fields_old ) && is_array( $custom_fields_old ) ) {
				$custom_fields_data = array_merge( $custom_fields_old, $custom_fields_data );
			}
		}

		if ( ! empty( $custom_fields_data ) ) {
			$venue_data['meta_input']['_sl_custom_fields'] = $custom_fields_data;
		}

		$post_id = $insert_mode ? wp_insert_post( $venue_data ) : wp_update_post( $venue_data );

		if ( absint( $post_id ) ) {
			$post_obj = get_post( $post_id );

			$import_status['result']     = 'success';
			$import_status['post_title'] = $post_obj->post_title;
			$import_status['post_url']   = get_permalink( $post_obj );
			$import_status['post_edit']  = get_edit_post_link( $post_obj );
		}

		return $import_status;
	}

	/**
	 * Import Players.
	 *
	 * @param $params
	 * @param $import_status
	 *
	 * @return array
	 * @since 0.5.2
	 */
	protected function import_players( $params, $import_status ) {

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
				$import_status['post_title'] = 'Empty Name not allowed';

				return $import_status;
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
				$import_status['post_title'] = 'Invalid Player ID or External Player ID';

				return $import_status;
			}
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
					// Resolve country name to code if not already a valid code
					$player_data['meta_input']['_sl_nationality'][] = sports_leagues()->data->get_country_code_by_name( sanitize_text_field( $value ) );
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
			$custom_fields_old = get_post_meta( $player_data['ID'], '_sl_custom_fields', true );

			if ( ! empty( $custom_fields_old ) && is_array( $custom_fields_old ) ) {
				$custom_fields_data = array_merge( $custom_fields_old, $custom_fields_data );
			}
		}

		if ( ! empty( $custom_fields_data ) ) {
			$player_data['meta_input']['_sl_custom_fields'] = $custom_fields_data;
		}

		$post_id = $insert_mode ? wp_insert_post( $player_data ) : wp_update_post( $player_data );

		if ( absint( $post_id ) ) {
			$post_obj = get_post( $post_id );

			$import_status['result']     = 'success';
			$import_status['post_title'] = $post_obj->post_title;
			$import_status['post_url']   = get_permalink( $post_obj );
			$import_status['post_edit']  = get_edit_post_link( $post_obj );
		}

		return $import_status;
	}

	/**
	 * Import Staff.
	 *
	 * @param $params
	 * @param $import_status
	 *
	 * @return array
	 * @since 0.10.3
	 */
	protected function import_staff( $params, $import_status ) {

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
				$import_status['staff_name'] = 'Empty Name not allowed';

				return $import_status;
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
				$import_status['post_title'] = 'Invalid Staff ID or External Staff ID';

				return $import_status;
			}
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
					// Resolve country name to code if not already a valid code
					$staff_data['meta_input']['_sl_nationality'][] = sports_leagues()->data->get_country_code_by_name( sanitize_text_field( $value ) );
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
			$custom_fields_old = get_post_meta( $staff_data['ID'], '_sl_custom_fields', true );

			if ( ! empty( $custom_fields_old ) && is_array( $custom_fields_old ) ) {
				$custom_fields_data = array_merge( $custom_fields_old, $custom_fields_data );
			}
		}

		if ( ! empty( $custom_fields_data ) ) {
			$staff_data['meta_input']['_sl_custom_fields'] = $custom_fields_data;
		}

		$post_id = $insert_mode ? wp_insert_post( $staff_data ) : wp_update_post( $staff_data );

		if ( absint( $post_id ) ) {
			$post_obj = get_post( $post_id );

			$import_status['result']     = 'success';
			$import_status['post_title'] = $post_obj->post_title;
			$import_status['post_url']   = get_permalink( $post_obj );
			$import_status['post_edit']  = get_edit_post_link( $post_obj );
		}

		return $import_status;
	}

	/**
	 * Import Official.
	 *
	 * @param $params
	 * @param $import_status
	 *
	 * @return array
	 * @since 0.10.3
	 */
	protected function import_official( $params, $import_status ) {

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
				$import_status['post_title'] = 'Empty name not allowed';

				return $import_status;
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
				$import_status['post_title'] = 'Invalid Official ID or External Official ID';

				return $import_status;
			}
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
					// Resolve country name to code if not already a valid code
					$official_data['meta_input']['_sl_nationality'][] = sports_leagues()->data->get_country_code_by_name( sanitize_text_field( $value ) );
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
			$custom_fields_old = get_post_meta( $official_data['ID'], '_sl_custom_fields', true );

			if ( ! empty( $custom_fields_old ) && is_array( $custom_fields_old ) ) {
				$custom_fields_data = array_merge( $custom_fields_old, $custom_fields_data );
			}
		}

		if ( ! empty( $custom_fields_data ) ) {
			$official_data['meta_input']['_sl_custom_fields'] = $custom_fields_data;
		}

		$post_id = $insert_mode ? wp_insert_post( $official_data ) : wp_update_post( $official_data );

		if ( absint( $post_id ) ) {
			$post_obj = get_post( $post_id );

			$import_status['result']     = 'success';
			$import_status['post_title'] = $post_obj->post_title;
			$import_status['post_url']   = get_permalink( $post_obj );
			$import_status['post_edit']  = get_edit_post_link( $post_obj );
		}

		return $import_status;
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

	public function season_dropdown( $season_id, $echo = true, $class = '', $filter = [] ) {

		// Get all season options
		$season_options = sports_leagues()->season->get_season_slug_options();

		/*
		|--------------------------------------------------------------------
		| Hide dropdown when number of seasons < 2
		|--------------------------------------------------------------------
		*/
		if ( count( $season_options ) < 2 ) {
			return '';
		}

		/*
		|--------------------------------------------------------------------
		| Get filtered season options
		|--------------------------------------------------------------------
		*/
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
			return '';
		}

		/*
		|--------------------------------------------------------------------
		| Prepare season data
		|--------------------------------------------------------------------
		*/
		if ( empty( $active_season_id ) ) {
			$active_season_id = sports_leagues()->get_active_season();
		}

		$active_season_slug = sports_leagues()->season->get_season_slug_by_id( $active_season_id );
		$selected_season    = intval( $season_id ) === $active_season_id ? $active_season_slug : sports_leagues()->season->get_season_slug_by_id( $season_id );

		ob_start();
		?>
		<select class="anwp-season-dropdown w-auto <?php echo esc_attr( $class ); ?>">
			<?php
			foreach ( $season_options as $s ) :
				$data_url = $s['slug'] === $active_season_slug ? remove_query_arg( 'season' ) : add_query_arg( 'season', $s['slug'] );
				?>
				<option <?php selected( $s['slug'], $selected_season ); ?> data-href="<?php echo esc_url( $data_url ); ?>" value="<?php echo esc_attr( $s['slug'] ); ?>"><?php echo esc_attr( $s['name'] ); ?></option>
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

		$params = $request->get_query_params();
		$option = empty( $params['option'] ) ? 0 : intval( $params['option'] );

		$rows_affected = 0;

		if ( empty( $option ) ) {

			// Reset games statistics
			$wpdb->query( 'TRUNCATE ' . $wpdb->prefix . 'sl_games' );

			// Get all fixed games
			$games = get_posts(
				[
					'numberposts' => - 1,
					'post_type'   => 'sl_game',
					'post_status' => [ 'publish', 'sl-hidden' ],
				]
			);

			$wpdb->query( 'SET autocommit = 0;' );

			foreach ( $games as $game ) {

				if ( 'yes' === get_post_meta( $game->ID, '_sl_fixed', true ) ) {

					// Prepare data
					$data = [
						'game_id'       => $game->ID,
						'tournament_id' => get_post_meta( $game->ID, '_sl_tournament_id', true ),
						'stage_id'      => get_post_meta( $game->ID, '_sl_stage_id', true ),
						'league_id'     => get_post_meta( $game->ID, '_sl_league_id', true ),
						'season_id'     => get_post_meta( $game->ID, '_sl_season_id', true ),
						'group_id'      => get_post_meta( $game->ID, '_sl_group_id', true ),
						'round_id'      => get_post_meta( $game->ID, '_sl_group_id', true ),
						'team_home'     => get_post_meta( $game->ID, '_sl_team_home', true ),
						'team_away'     => get_post_meta( $game->ID, '_sl_team_away', true ),
						'datetime'      => get_post_meta( $game->ID, '_sl_datetime', true ) ?: '0000-00-00 00:00:00',
						'venue_id'      => get_post_meta( $game->ID, '_sl_venue_id', true ),
						'gameday'       => get_post_meta( $game->ID, '_sl_gameday', true ),
						'priority'      => get_post_meta( $game->ID, '_sl_game_priority', true ),
						'status'        => get_post_meta( $game->ID, '_sl_status', true ),

					];

					$data['stage_status'] = intval( $data['stage_id'] ) ? get_post_meta( $data['stage_id'], '_sl_stage_status', true ) : '';

					/*
					|--------------------------------------------------------------------
					| Complex fields
					|--------------------------------------------------------------------
					*/
					// Get scores data
					$home_scores_json = json_decode( get_post_meta( $game->ID, '_sl_scores_home', true ) );
					$away_scores_json = json_decode( get_post_meta( $game->ID, '_sl_scores_away', true ) );

					// Validate
					$home_scores = empty( $home_scores_json ) ? (object) [] : $home_scores_json;
					$away_scores = empty( $away_scores_json ) ? (object) [] : $away_scores_json;

					// Fetch data
					$data['home_scores'] = isset( $home_scores->final ) ? sanitize_text_field( $home_scores->final ) : '';
					$data['away_scores'] = isset( $away_scores->final ) ? sanitize_text_field( $away_scores->final ) : '';

					$data['home_outcome'] = empty( $home_scores->outcome ) ? '' : sanitize_key( $home_scores->outcome );
					$data['away_outcome'] = empty( $away_scores->outcome ) ? '' : sanitize_key( $away_scores->outcome );

					$data['home_pts'] = empty( $home_scores->pts ) ? 0 : intval( $home_scores->pts );
					$data['away_pts'] = empty( $away_scores->pts ) ? 0 : intval( $away_scores->pts );

					$data['home_bpts'] = empty( $home_scores->bpts ) ? 0 : intval( $home_scores->bpts );
					$data['away_bpts'] = empty( $away_scores->bpts ) ? 0 : intval( $away_scores->bpts );

					$rows_affected += (int) $this->plugin->game->save_game_statistics( $data );
				}
			}

			$wpdb->query( 'COMMIT;' );
			$wpdb->query( 'SET autocommit = 1;' );
		} elseif ( $option < 0 ) {

			$option = absint( $option );

			$games_ids = get_posts(
				[
					'numberposts' => - 1,
					'post_type'   => 'sl_game',
					'post_status' => [ 'publish', 'sl-hidden' ],
					'fields'      => 'ids',
				]
			);

			$stats_ids = $wpdb->get_col(
				"
				SELECT game_id
				FROM {$wpdb->prefix}sl_games
				"
			);

			$stats_ids = array_map( 'intval', $stats_ids );

			$ids = array_diff( $games_ids, $stats_ids );
			$ids = array_slice( $ids, 0, $option );

			// Get all fixed games
			$games = get_posts(
				[
					'numberposts' => - 1,
					'post_type'   => 'sl_game',
					'post_status' => [ 'publish', 'sl-hidden' ],
					'include'     => $ids,
				]
			);

			foreach ( $games as $game ) {

				if ( 'yes' === get_post_meta( $game->ID, '_sl_fixed', true ) ) {
					try {

						$data = [
							'game_id'       => $game->ID,
							'tournament_id' => get_post_meta( $game->ID, '_sl_tournament_id', true ),
							'stage_id'      => get_post_meta( $game->ID, '_sl_stage_id', true ),
							'league_id'     => get_post_meta( $game->ID, '_sl_league_id', true ),
							'season_id'     => get_post_meta( $game->ID, '_sl_season_id', true ),
							'group_id'      => get_post_meta( $game->ID, '_sl_group_id', true ),
							'round_id'      => get_post_meta( $game->ID, '_sl_group_id', true ),
							'team_home'     => get_post_meta( $game->ID, '_sl_team_home', true ),
							'team_away'     => get_post_meta( $game->ID, '_sl_team_away', true ),
							'datetime'      => get_post_meta( $game->ID, '_sl_datetime', true ) ?: '0000-00-00 00:00:00',
							'venue_id'      => get_post_meta( $game->ID, '_sl_venue_id', true ),
							'gameday'       => get_post_meta( $game->ID, '_sl_gameday', true ),
							'priority'      => get_post_meta( $game->ID, '_sl_game_priority', true ),
							'status'        => get_post_meta( $game->ID, '_sl_status', true ),

						];

						$data['stage_status'] = intval( $data['stage_id'] ) ? get_post_meta( $data['stage_id'], '_sl_stage_status', true ) : '';

						/*
						|--------------------------------------------------------------------
						| Complex fields
						|--------------------------------------------------------------------
						*/
						// Get scores data
						$home_scores_json = json_decode( get_post_meta( $game->ID, '_sl_scores_home', true ) );
						$away_scores_json = json_decode( get_post_meta( $game->ID, '_sl_scores_away', true ) );

						// Validate
						$home_scores = empty( $home_scores_json ) ? (object) [] : $home_scores_json;
						$away_scores = empty( $away_scores_json ) ? (object) [] : $away_scores_json;

						// Fetch data
						$data['home_scores'] = isset( $home_scores->final ) ? sanitize_text_field( $home_scores->final ) : '';
						$data['away_scores'] = isset( $away_scores->final ) ? sanitize_text_field( $away_scores->final ) : '';

						$data['home_outcome'] = empty( $home_scores->outcome ) ? '' : sanitize_key( $home_scores->outcome );
						$data['away_outcome'] = empty( $away_scores->outcome ) ? '' : sanitize_key( $away_scores->outcome );

						$data['home_pts'] = empty( $home_scores->pts ) ? 0 : intval( $home_scores->pts );
						$data['away_pts'] = empty( $away_scores->pts ) ? 0 : intval( $away_scores->pts );

						$data['home_bpts'] = empty( $home_scores->bpts ) ? 0 : intval( $home_scores->bpts );
						$data['away_bpts'] = empty( $away_scores->bpts ) ? 0 : intval( $away_scores->bpts );

						$rows_affected += (int) $this->plugin->game->save_game_statistics( $data );

					} catch ( RuntimeException $e ) {
						continue;
					}
				}
			}
		}

		return $rows_affected;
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
			$country_code = maybe_unserialize( get_post_meta( $player->ID, '_sl_nationality', true ) )[0] ?? '';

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

		$games = sports_leagues()->game->get_games_extended( $args, 'stats' );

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

		$games = sports_leagues()->game->get_games_extended( $args, 'stats' );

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
	 * Create metabox navigation items
	 *
	 * @param array $nav_items
	 *
	 * @return string
	 * @since 0.10.0
	 */
	public function create_metabox_navigation( $nav_items ) {

		ob_start();

		$item_count = 0;

		foreach ( $nav_items as $nav_item ) :

			$nav_item = wp_parse_args(
				$nav_item,
				[
					'type'         => 'link',
					'icon'         => '',
					'icon_classes' => 'anwp-icon--octi',
					'classes'      => '',
					'label'        => '',
					'slug'         => '',
				]
			);

			// Handle separator type (group header)
			if ( 'separator' === $nav_item['type'] ) :
				?>
				<li class="anwp-sl-metabox-page-nav__separator d-block m-0 anwp-bg-gray-100 anwp-border anwp-border-gray-500 <?php echo $item_count ? 'anwp-border-top-0 mt-2' : ''; ?>">
					<span class="d-block anwp-text-xs anwp-text-gray-600 anwp-font-semibold py-1 px-3 anwp-uppercase">
						<?php echo esc_html( $nav_item['label'] ); ?>
					</span>
				</li>
				<?php
				$item_count++;
				continue;
			endif;
			?>
			<li class="anwp-sl-metabox-page-nav__item d-block m-0 anwp-border anwp-border-gray-500 <?php echo $item_count ? 'anwp-border-top-0' : ''; ?>">
				<a class="anwp-sl-smooth-scroll d-flex align-items-center text-decoration-none anwp-link-without-effects anwp-text-gray-800 py-2 px-1 <?php echo esc_attr( $nav_item['classes'] ); ?>" href="#<?php echo esc_attr( $nav_item['slug'] ); ?>">
					<svg class="anwp-icon anwp-icon--s16 d-inline-block mx-2 anwp-flex-none anwp-fill-current <?php echo esc_attr( $nav_item['icon_classes'] ); ?>">
						<use xlink:href="#icon-<?php echo esc_attr( $nav_item['icon'] ); ?>"></use>
					</svg>
					<span class="ml-1"><?php echo esc_html( $nav_item['label'] ); ?></span>
				</a>
			</li>
			<?php

			$item_count++;

		endforeach; ?>
		<li class="anwp-sl-metabox-page-nav__item d-block m-0 anwp-border anwp-border-gray-500 anwp-border-top-0">
			<a class="d-flex align-items-center text-decoration-none anwp-link-without-effects anwp-text-gray-800 py-2 px-1 anwp-sl-collapse-menu" href="#">
				<svg class="anwp-icon anwp-icon--s16 anwp-icon--feather d-inline-block mx-2 anwp-flex-none">
					<use xlink:href="#icon-arrow-left-circle"></use>
				</svg>
				<span class="ml-1"><?php echo esc_html__( 'Collapse menu' ); ?></span>
			</a>
		</li>
		<?php

		return ob_get_clean();
	}

	/**
	 * Modify CMB2 Default Form Output
	 * Remove form tag and submit button
	 *
	 * @param string $form_format Form output format
	 * @param string $object_id   In the case of an options page, this will be the option key
	 * @param object $cmb         CMB2 object. Can use $cmb->cmb_id to retrieve the metabox ID
	 *
	 * @return string               Possibly modified form output
	 * @since 0.10.0
	 */
	public function modify_cmb2_metabox_form_format( $form_format, $object_id, $cmb ) {

		if ( in_array( $cmb->cmb_id, [ 'sl_team_metabox', 'sl_game_cmb2_metabox' ], true ) ) {
			$form_format = '<input type="hidden" name="object_id" value="%2$s">';
		}

		return $form_format;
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
	 * Download CSV files.
	 *
	 * @since 0.10.2
	 */
	public function download_csv() {

		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}

		// phpcs:ignore WordPress.Security.NonceVerification -- presence gate only; nonce verified via check_admin_referer() below.
		if ( empty( $_GET['sl_export'] ) ) {
			return;
		}

		// Check if we are in WP-Admin
		if ( ! is_admin() ) {
			return;
		}

		check_admin_referer( 'sl_export', 'sl_nonce' );

		$export_type = sanitize_key( wp_unslash( $_GET['sl_export'] ) );

		switch ( $export_type ) {
			case 'players':
				$this->download_csv_players();
				break;
		}
	}

	/**
	 * Download CSV files - Players.
	 *
	 * @since 0.10.2
	 */
	private function download_csv_players() {

		/*
		|--------------------------------------------------------------------
		| Mapping Data
		|--------------------------------------------------------------------
		*/
		$map_clubs     = sports_leagues()->team->get_team_options();
		$map_countries = sports_leagues()->data->get_countries();

		$custom_fields = sports_leagues()->get_option_value( 'player_custom_fields' );

		$header_row = [
			'Player Name',
			'Short Name',
			'Full Name',
			'Weight',
			'Height',
			'Position',
			'National Team',
			'Current Team',
			'Place of Birth',
			'Country of Birth',
			'Date of Birth',
			'Date of Death',
			'Bio',
			'Nationality #1',
			'Nationality #2',
			'Player ID',
			'Player External ID',
		];

		if ( ! empty( $custom_fields ) && is_array( $custom_fields ) ) {
			$header_row = array_merge( $header_row, $custom_fields );
		}

		$data_rows = [];

		$posts = get_posts(
			[
				'numberposts' => - 1,
				'post_type'   => 'sl_player',
				'post_status' => [ 'publish', 'sl-hidden' ],
			]
		);

		/** @var  $p WP_Post */
		foreach ( $posts as $p ) {

			/*
			|--------------------------------------------------------------------
			| Prepare Nationality data
			|--------------------------------------------------------------------
			*/
			$player_nationality   = maybe_unserialize( get_post_meta( $p->ID, '_sl_nationality', true ) );
			$player_nationality_1 = '';
			$player_nationality_2 = '';

			if ( is_array( $player_nationality ) ) {
				if ( ! empty( $player_nationality[0] ) && ! empty( $map_countries[ $player_nationality[0] ] ) ) {
					$player_nationality_1 = $map_countries[ $player_nationality[0] ];
				}
				if ( ! empty( $player_nationality[1] ) && ! empty( $map_countries[ $player_nationality[1] ] ) ) {
					$player_nationality_2 = $map_countries[ $player_nationality[1] ];
				}
			}

			$country_of_birth = get_post_meta( $p->ID, '_sl_country_of_birth', true ) ?: '';

			if ( ! empty( $country_of_birth ) ) {
				$country_of_birth = isset( $map_countries[ $country_of_birth ] ) ? $map_countries[ $country_of_birth ] : '';
			}

			$single_row_data = [
				$p->post_title,
				get_post_meta( $p->ID, '_sl_short_name', true ),
				get_post_meta( $p->ID, '_sl_full_name', true ),
				get_post_meta( $p->ID, '_sl_weight', true ),
				get_post_meta( $p->ID, '_sl_height', true ),
				get_post_meta( $p->ID, '_sl_position', true ),
				isset( $map_clubs[ get_post_meta( $p->ID, '_sl_national_team', true ) ] ) ? $map_clubs[ get_post_meta( $p->ID, '_sl_national_team', true ) ] : '',
				isset( $map_clubs[ get_post_meta( $p->ID, '_sl_current_team', true ) ] ) ? $map_clubs[ get_post_meta( $p->ID, '_sl_current_team', true ) ] : '',
				get_post_meta( $p->ID, '_sl_place_of_birth', true ),
				$country_of_birth,
				get_post_meta( $p->ID, '_sl_date_of_birth', true ),
				get_post_meta( $p->ID, '_sl_date_of_death', true ),
				get_post_meta( $p->ID, '_sl_bio', true ),
				$player_nationality_1,
				$player_nationality_2,
				$p->ID,
				get_post_meta( $p->ID, '_sl_player_external_id', true ),
			];

			/*
			|--------------------------------------------------------------------
			| Custom fields
			|--------------------------------------------------------------------
			*/
			if ( ! empty( $custom_fields ) && is_array( $custom_fields ) ) {
				$custom_fields_data = get_post_meta( $p->ID, '_sl_custom_fields', true );

				foreach ( $custom_fields as $custom_field ) {
					if ( ! empty( $custom_fields_data ) && is_array( $custom_fields_data ) && ! empty( $custom_fields_data[ $custom_field ] ) ) {
						$single_row_data[] = $custom_fields_data[ $custom_field ];
					} else {
						$single_row_data[] = '';
					}
				}
			}

			$data_rows[] = $single_row_data;
		}

		ob_start();

		$fh = @fopen( 'php://output', 'w' ); // phpcs:ignore

		fprintf( $fh, chr( 0xEF ) . chr( 0xBB ) . chr( 0xBF ) );
		header( 'Cache-Control: must-revalidate, post-check=0, pre-check=0' );
		header( 'Content-Description: File Transfer' );
		header( 'Content-type: text/csv' );
		header( 'Content-Disposition: attachment; filename=players.csv' );
		header( 'Expires: 0' );
		header( 'Pragma: public' );

		$safe_header = array_map( [ $this, 'csv_sanitize_cell' ], $header_row );
		fputcsv( $fh, $safe_header );

		foreach ( $data_rows as $data_row ) {
			$safe_row = array_map( [ $this, 'csv_sanitize_cell' ], $data_row );
			fputcsv( $fh, $safe_row );
		}

		fclose( $fh ); // phpcs:ignore

		ob_end_flush();

		die();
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

		return 'publish' === $post->post_status && '' === $post->post_password;
	}

	/**
	 * Neutralize spreadsheet formula injection in CSV cells.
	 * If a value begins (after optional whitespace) with =, +, -, or @,
	 * prefix it with a single quote to force literal interpretation.
	 *
	 * @param mixed $value
	 *
	 * @return string
	 */
	private function csv_sanitize_cell( $value ): string {
		// Normalize to string
		if ( is_null( $value ) ) {
			$value = '';
		} elseif ( is_bool( $value ) ) {
			$value = $value ? '1' : '0';
		} elseif ( is_array( $value ) || is_object( $value ) ) {
			$value = (string) wp_json_encode( $value );
		} else {
			$value = (string) $value;
		}

		// Remove any NUL bytes
		$value = str_replace( "\0", '', $value );

		// If the value starts with optional whitespace followed by a formula-triggering character, neutralize it
		if ( preg_match( '/^\s*[=\+\-@]/u', $value ) ) {
			$value = "'" . $value;
		}

		return $value;
	}
}
