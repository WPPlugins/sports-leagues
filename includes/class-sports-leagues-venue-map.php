<?php
/**
 * Sports Leagues :: Venue Map (Leaflet + OpenStreetMap, 0.15.0 5d.2b).
 *
 * The venue map in the editor (pin picker) and on the venue page: map tiles, their attribution
 * and an address search through Nominatim. Replaces Google Maps; `_sl_map` ( { lat, longitude } )
 * is unchanged, so no data moves.
 *
 * OpenStreetMap Foundation usage policies (tiles: operations.osmfoundation.org/policies/tiles,
 * Nominatim: operations.osmfoundation.org/policies/nominatim; read 2026-11-17). Any change to
 * this class or to the two map scripts must keep every rule below:
 *
 * Tiles
 * - The default URL is exactly https://tile.openstreetmap.org/{z}/{x}/{y}.png (no subdomains).
 * - "© OpenStreetMap contributors", linked to https://www.openstreetmap.org/copyright, stays
 *   visible on the map (Leaflet's attribution control; never hidden or removed).
 * - No cache-busting / no-cache headers, no prefetching or bulk / offline downloads; tiles load
 *   only for what the visitor looks at.
 * - No Referrer-Policy that strips the Referer from tile requests (Leaflet's default sends it).
 * - Access "may be withdrawn" at any time, so the tile URL is a setting (Settings › Venue Page)
 *   and a filter, never hard-coded only.
 *
 * Nominatim
 * - At most 1 request per second for the whole site (claim_request_slot()).
 * - No autocomplete / search-as-you-type: a search runs only on an explicit submit.
 * - Requests carry an identifying User-Agent (a browser can't set one, so the search goes through
 *   this site's REST route, never from the browser to Nominatim directly).
 * - Results are cached (transient per query).
 * - The service is switchable without a plugin update (endpoint filter).
 * - Results show the ODbL attribution next to them.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Venue map: tiles, attribution, geocoding.
 */
class Sports_Leagues_Venue_Map {

	/**
	 * OSMF standard tile layer.
	 */
	const DEFAULT_TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

	/**
	 * Nominatim search endpoint (OSMF).
	 */
	const DEFAULT_GEOCODER = 'https://nominatim.openstreetmap.org/search';

	/**
	 * Option with the time of the last Nominatim request ( microtime, autoload off ).
	 */
	const LAST_REQUEST_OPTION = 'sl_geocode_last_request';

	/**
	 * Minimum seconds between two Nominatim requests from this site.
	 */
	const REQUEST_INTERVAL = 1.0;

	/**
	 * Transient prefix of cached searches.
	 */
	const CACHE_PREFIX = 'sl_geocode_';

	/**
	 * Constructor.
	 */
	public function __construct() {
		add_action( 'rest_api_init', [ $this, 'add_rest_routes' ] );
		add_action( 'wp_enqueue_scripts', [ __CLASS__, 'register_assets' ], 5 );
		add_action( 'admin_enqueue_scripts', [ __CLASS__, 'register_assets' ], 5 );
	}

	/**
	 * Register the vendored Leaflet ( enqueued by the venue editor and the venue map template ).
	 */
	public static function register_assets() {
		wp_register_style( 'anwp-sl-leaflet', Sports_Leagues::url( 'vendor/leaflet/leaflet.css' ), [], '1.9.4' );
		wp_register_script( 'anwp-sl-leaflet', Sports_Leagues::url( 'vendor/leaflet/leaflet.js' ), [], '1.9.4', true );
	}

	/**
	 * Enqueue Leaflet ( registers it first when called before the enqueue hooks ).
	 */
	public static function enqueue_assets() {
		if ( ! wp_script_is( 'anwp-sl-leaflet', 'registered' ) ) {
			self::register_assets();
		}

		wp_enqueue_style( 'anwp-sl-leaflet' );
		wp_enqueue_script( 'anwp-sl-leaflet' );
	}

	/*
	|--------------------------------------------------------------------------
	| Tiles
	|--------------------------------------------------------------------------
	*/

	/**
	 * Tile URL template the maps use: the Settings › Venue Page value, else the OSM default.
	 *
	 * @return string
	 */
	public static function get_tile_url(): string {
		$tiles = self::sanitize_tile_url( Sports_Leagues_Options::get_value( 'venue_map_tiles', '' ) );

		/**
		 * Filters the map tile URL template ( Leaflet format: {z}, {x}, {y}, optional {s} and {r} ).
		 *
		 * @param string $tiles Tile URL template.
		 *
		 * @since 0.15.0
		 */
		$filtered = self::sanitize_tile_url( apply_filters( 'sports-leagues/venue/map_tile_url', '' === $tiles ? self::DEFAULT_TILES : $tiles ) );

		return '' === $filtered ? self::DEFAULT_TILES : $filtered;
	}

	/**
	 * A tile URL template, or '' when it isn't one: https, a host, and {z}, {x} and {y}.
	 * esc_url_raw() alone would strip the braces, so the placeholders are swapped out around it.
	 *
	 * @param mixed $value Raw value.
	 *
	 * @return string
	 */
	public static function sanitize_tile_url( $value ): string {

		if ( ! is_scalar( $value ) ) {
			return '';
		}

		$value = trim( sanitize_text_field( (string) $value ) );

		if ( '' === $value ) {
			return '';
		}

		foreach ( [ '{z}', '{x}', '{y}' ] as $required ) {
			if ( ! str_contains( $value, $required ) ) {
				return '';
			}
		}

		$tokens = [
			'{z}' => 'slzzz',
			'{x}' => 'slxxx',
			'{y}' => 'slyyy',
			'{s}' => 'slsss',
			'{r}' => 'slrrr',
		];

		$tokenized = strtr( $value, $tokens );

		// A brace left over = a placeholder Leaflet doesn't know ( it would throw on every tile ).
		// Checked before esc_url_raw(), which would quietly strip it.
		if ( 1 === preg_match( '/[{}]/', $tokenized ) ) {
			return '';
		}

		$clean = esc_url_raw( $tokenized, [ 'https' ] );

		if ( '' === $clean || '' === (string) wp_parse_url( $clean, PHP_URL_HOST ) ) {
			return '';
		}

		return strtr( $clean, array_flip( $tokens ) );
	}

	/**
	 * Map attribution ( HTML, shown by Leaflet's attribution control ).
	 *
	 * @return string
	 */
	public static function get_attribution(): string {
		$attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

		/**
		 * Filters the map attribution. Keep "© OpenStreetMap contributors" for OSM-based tiles
		 * and add your tile provider's own line when you use another server.
		 *
		 * @param string $attribution HTML ( links only ).
		 *
		 * @since 0.15.0
		 */
		$attribution = wp_kses(
			(string) apply_filters( 'sports-leagues/venue/map_attribution', $attribution ),
			[
				'a' => [
					'href'   => true,
					'target' => true,
					'rel'    => true,
				],
			]
		);

		return '' === trim( $attribution ) ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' : $attribution;
	}

	/**
	 * Settings the two map scripts read.
	 *
	 * @return array{tiles: string, attribution: string, maxZoom: int}
	 */
	public static function get_map_config(): array {
		return [
			'tiles'       => self::get_tile_url(),
			'attribution' => self::get_attribution(),
			'maxZoom'     => 19,
		];
	}

	/**
	 * The venue page's "Open in OpenStreetMap" link ( board 25 Q5 ): the pin at zoom 17 on openstreetmap.org,
	 * where the full map, directions and other layers are. Stays openstreetmap.org whatever the tile server.
	 *
	 * @param mixed $lat       Stored latitude.
	 * @param mixed $longitude Stored longitude.
	 *
	 * @return string URL, '' when the pair isn't a valid coordinate.
	 */
	public static function get_osm_url( $lat, $longitude ): string {

		if ( ! is_numeric( $lat ) || ! is_numeric( $longitude ) || abs( (float) $lat ) > 90 || abs( (float) $longitude ) > 180 ) {
			return '';
		}

		// 6 decimals ( ~0.1 m, as the editor stores them ), trailing zeros dropped, never an exponent.
		$lat       = rtrim( rtrim( sprintf( '%.6F', (float) $lat ), '0' ), '.' );
		$longitude = rtrim( rtrim( sprintf( '%.6F', (float) $longitude ), '0' ), '.' );

		return sprintf( 'https://www.openstreetmap.org/?mlat=%1$s&mlon=%2$s#map=17/%1$s/%2$s', $lat, $longitude );
	}

	/*
	|--------------------------------------------------------------------------
	| Address search ( Nominatim )
	|--------------------------------------------------------------------------
	*/

	/**
	 * Register REST routes.
	 */
	public function add_rest_routes() {
		register_rest_route(
			'sports-leagues/v1',
			'/venue/geocode',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'rest_geocode' ],
				'permission_callback' => [ $this, 'check_permission' ],
				'args'                => [
					'q' => [
						'required'  => true,
						'type'      => 'string',
						'minLength' => 2,
						'maxLength' => 200,
					],
				],
			]
		);
	}

	/**
	 * Whoever can edit venues may search.
	 *
	 * @return bool|WP_Error
	 */
	public function check_permission() {
		$post_type = get_post_type_object( 'sl_venue' );

		if ( $post_type && current_user_can( $post_type->cap->edit_posts ) ) {
			return true;
		}

		return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to do that.', 'sports-leagues' ), [ 'status' => rest_authorization_required_code() ] );
	}

	/**
	 * GET /venue/geocode?q=
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response|WP_Error
	 */
	public function rest_geocode( WP_REST_Request $request ) {
		$results = $this->geocode( (string) $request->get_param( 'q' ) );

		if ( is_wp_error( $results ) ) {
			return $results;
		}

		return rest_ensure_response(
			[
				'results'     => $results,
				'attribution' => __( 'Search data © OpenStreetMap contributors, ODbL.', 'sports-leagues' ),
			]
		);
	}

	/**
	 * Look an address or place up.
	 *
	 * @param string $query Address or place as typed.
	 *
	 * @return array|WP_Error List of { lat, longitude, label, street, city } ( strings ), up to 5.
	 */
	public function geocode( string $query ) {

		$query = trim( sanitize_text_field( $query ) );

		if ( mb_strlen( $query ) < 2 ) {
			return new WP_Error( 'sl_geocode_query', __( 'Type an address or a place.', 'sports-leagues' ), [ 'status' => 400 ] );
		}

		$endpoint = self::get_geocoder_endpoint();
		$language = str_replace( '_', '-', get_user_locale() );
		$key      = self::CACHE_PREFIX . md5( $endpoint . '|' . $language . '|' . mb_strtolower( $query ) );
		$cached   = get_transient( $key );

		if ( is_array( $cached ) ) {
			return $cached;
		}

		if ( ! $this->claim_request_slot() ) {
			return new WP_Error( 'sl_geocode_busy', __( 'Another search is running. Try again in a second.', 'sports-leagues' ), [ 'status' => 429 ] );
		}

		$url = add_query_arg(
			[
				'q'               => rawurlencode( $query ),
				'format'          => 'jsonv2',
				'addressdetails'  => 1,
				'limit'           => 5,
				'accept-language' => rawurlencode( $language ),
			],
			$endpoint
		);

		$response = wp_safe_remote_get(
			$url,
			[
				'timeout'    => 10,
				'user-agent' => self::get_user_agent(),
				'headers'    => [ 'Accept' => 'application/json' ],
			]
		);

		if ( is_wp_error( $response ) ) {
			return new WP_Error( 'sl_geocode_failed', __( 'The address search didn\'t answer. Try again, or type the coordinates.', 'sports-leagues' ), [ 'status' => 502 ] );
		}

		$code = (int) wp_remote_retrieve_response_code( $response );
		$rows = json_decode( (string) wp_remote_retrieve_body( $response ), true );

		if ( 200 !== $code || ! is_array( $rows ) || ! array_is_list( $rows ) ) {
			return new WP_Error(
				'sl_geocode_failed',
				/* translators: %d: HTTP status code of the address search service. */
				sprintf( __( 'The address search failed (HTTP %d). Try again later, or type the coordinates.', 'sports-leagues' ), $code ),
				[ 'status' => 502 ]
			);
		}

		$results = array_values( array_filter( array_map( [ __CLASS__, 'map_result' ], $rows ) ) );

		set_transient( $key, $results, WEEK_IN_SECONDS );

		return $results;
	}

	/**
	 * Nominatim-compatible search endpoint.
	 *
	 * @return string
	 */
	public static function get_geocoder_endpoint(): string {

		/**
		 * Filters the address search endpoint. Any Nominatim-compatible `/search` works
		 * ( your own Nominatim, a commercial host - put its key in the URL ).
		 *
		 * @param string $endpoint URL.
		 *
		 * @since 0.15.0
		 */
		$endpoint = esc_url_raw( (string) apply_filters( 'sports-leagues/venue/geocode_endpoint', self::DEFAULT_GEOCODER ), [ 'https', 'http' ] );

		return '' === $endpoint ? self::DEFAULT_GEOCODER : $endpoint;
	}

	/**
	 * Identifying User-Agent: plugin, version and site.
	 *
	 * @return string
	 */
	public static function get_user_agent(): string {
		return sprintf( 'AnWP Sports Leagues/%s (+%s)', Sports_Leagues::VERSION, home_url( '/' ) );
	}

	/**
	 * One Nominatim result as the editor uses it.
	 *
	 * @param mixed $row Result row.
	 *
	 * @return array|null
	 */
	protected static function map_result( $row ): ?array {

		if ( ! is_array( $row ) || ! isset( $row['lat'], $row['lon'] ) || ! is_numeric( $row['lat'] ) || ! is_numeric( $row['lon'] ) ) {
			return null;
		}

		$address = is_array( $row['address'] ?? null ) ? $row['address'] : [];
		$text    = static fn( $value ): string => is_scalar( $value ) ? sanitize_text_field( (string) $value ) : '';
		$street  = '' !== $text( $address['road'] ?? '' ) ? trim( $text( $address['house_number'] ?? '' ) . ' ' . $text( $address['road'] ) ) : '';
		$city    = '';

		foreach ( [ 'city', 'town', 'village', 'municipality', 'hamlet', 'county' ] as $part ) {
			if ( '' !== $text( $address[ $part ] ?? '' ) ) {
				$city = $text( $address[ $part ] );
				break;
			}
		}

		return [
			'lat'       => (string) round( (float) $row['lat'], 6 ),
			'longitude' => (string) round( (float) $row['lon'], 6 ),
			'label'     => $text( $row['display_name'] ?? '' ),
			'street'    => $street,
			'city'      => $city,
		];
	}

	/**
	 * Claim the site's Nominatim slot: true when no request went out in the last second.
	 * Atomic ( a conditional UPDATE ), so two admins searching at once can't both pass;
	 * the second waits out the rest of the second once, then gives up.
	 *
	 * @return bool
	 */
	protected function claim_request_slot(): bool {
		global $wpdb;

		add_option( self::LAST_REQUEST_OPTION, '0', '', false );

		if ( $this->take_request_slot() ) {
			return true;
		}

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$last = (float) $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM {$wpdb->options} WHERE option_name = %s", self::LAST_REQUEST_OPTION ) );
		$wait = $last + self::REQUEST_INTERVAL - microtime( true );

		// Held further ahead than one interval ( another server's clock ): don't wait that long.
		if ( $wait > self::REQUEST_INTERVAL ) {
			return false;
		}

		if ( $wait > 0 ) {
			usleep( (int) ceil( $wait * 1000000 ) + 1000 );
		}

		return $this->take_request_slot();
	}

	/**
	 * One try at the slot: stamp "now" only if the last request is at least an interval old.
	 *
	 * @return bool
	 */
	protected function take_request_slot(): bool {
		global $wpdb;

		$now = microtime( true );

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$claimed = $wpdb->query(
			$wpdb->prepare(
				"UPDATE {$wpdb->options} SET option_value = %s WHERE option_name = %s AND option_value + 0 <= %f",
				sprintf( '%.4F', $now ),
				self::LAST_REQUEST_OPTION,
				$now - self::REQUEST_INTERVAL
			)
		);

		if ( 1 !== $claimed ) {
			return false;
		}

		wp_cache_delete( self::LAST_REQUEST_OPTION, 'options' );

		return true;
	}
}
