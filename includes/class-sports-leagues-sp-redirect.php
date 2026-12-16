<?php
/**
 * Sports Leagues :: Import from SportsPress - old URL redirects.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

/**
 * 301s old SportsPress URLs (`/event/{slug}`, `/team/{slug}`, ...) to the SL objects the importer made from them (FL
 * `AnWPFL_SP_Redirect` port, 9c.7b).
 *
 * - The import saves SportsPress's URL bases in `sl_sp_redirects` (SportsPress's uninstall deletes its own options);
 * - the hook exists only when that option does - checked in the autoloaded options, so a site that never imported runs
 *   no query;
 * - it acts on a 404 only: while SportsPress is active its pages answer, and an SL object that kept its SportsPress slug
 *   under the same base (`team`, `player`, `staff`, `official`, `venue` are SL's defaults too) answers itself;
 * - it runs before `redirect_canonical()` (priority 10), whose loose 404 guess (`post_name LIKE 'slug%'`) would send an
 *   old event URL to an unrelated post;
 * - target = the published SL post of the kind's type whose `_sl_sp_slug` is the URL's last segment (`sl_team` isn't
 *   hierarchical, so `/team/{parent}/{child}/` goes by the child). `sl_standing` has no public page (owner pick 2,
 *   9c.7 review): a `/table/` URL goes to the page of the standing's tournament stage.
 *
 * Plan: `.docs/plans/2026-11-sl-sportspress-import/PLAN.md` (9c.7b).
 */
class Sports_Leagues_SP_Redirect {

	/**
	 * Option: SportsPress URL bases, JSON `{kind: base}` (autoloaded - it gates the hook).
	 *
	 * @var string
	 */
	const OPTION = 'sl_sp_redirects';

	/**
	 * SportsPress kind (its `sportspress_{kind}_slug` option, default = the kind) => SL post type.
	 *
	 * @var array
	 */
	const KINDS = [
		'event'    => 'sl_game',
		'team'     => 'sl_team',
		'venue'    => 'sl_venue',
		'player'   => 'sl_player',
		'staff'    => 'sl_staff',
		'official' => 'sl_official',
		'table'    => 'sl_standing',
	];

	/**
	 * Constructor.
	 */
	public function __construct() {
		if ( isset( wp_load_alloptions()[ self::OPTION ] ) ) {
			add_action( 'template_redirect', [ $this, 'maybe_redirect' ], 5 );
		}
	}

	/**
	 * Save SportsPress's URL bases (called at the start of every import run).
	 */
	public static function save_bases(): void {
		$bases = [];

		foreach ( array_keys( self::KINDS ) as $kind ) {
			$base = get_option( 'sportspress_' . $kind . '_slug', $kind );
			$base = is_string( $base ) ? trim( $base, '/ ' ) : '';

			$bases[ $kind ] = '' !== $base ? $base : $kind;
		}

		update_option( self::OPTION, wp_json_encode( $bases ), true );
	}

	/**
	 * Saved SportsPress URL bases.
	 *
	 * @return array Kind => base.
	 */
	public static function get_bases(): array {
		$raw   = get_option( self::OPTION, '' );
		$bases = is_string( $raw ) ? json_decode( $raw, true ) : null;
		$bases = is_array( $bases ) ? array_intersect_key( $bases, self::KINDS ) : [];

		/**
		 * SportsPress URL bases the old-URL redirects look under.
		 *
		 * @param array $bases Kind (event, team, venue, player, staff, official, table) => base.
		 *
		 * @since 0.15.0
		 */
		return (array) apply_filters( 'sports-leagues/sp_import/redirect_bases', $bases );
	}

	/**
	 * 404 under an old SportsPress base => 301 to the SL object.
	 */
	public function maybe_redirect(): void {
		if ( ! is_404() || empty( $_SERVER['REQUEST_URI'] ) ) {
			return;
		}

		$path = (string) wp_parse_url( esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ), PHP_URL_PATH );
		$url  = $this->get_redirect_url( $path );

		if ( '' !== $url && wp_safe_redirect( $url, 301, 'AnWP Sports Leagues' ) ) {
			exit;
		}
	}

	/**
	 * SL URL for an old SportsPress path ('' = none).
	 *
	 * @param string $path Request path (with the home path of a subdirectory install).
	 *
	 * @return string
	 */
	public function get_redirect_url( string $path ): string {
		global $wpdb;

		$path      = trim( strtolower( $path ), '/' );
		$request   = $path;
		$home_path = trim( strtolower( (string) wp_parse_url( home_url(), PHP_URL_PATH ) ), '/' );

		if ( '' !== $home_path ) {
			if ( ! str_starts_with( $path, $home_path . '/' ) ) {
				return '';
			}

			$path = substr( $path, strlen( $home_path ) + 1 );
		}

		foreach ( self::get_bases() as $kind => $base ) {
			$base = trim( strtolower( (string) $base ), '/' );

			if ( '' === $base || ! str_starts_with( $path, $base . '/' ) ) {
				continue;
			}

			// Hierarchical SportsPress teams: `/team/{parent}/{child}/` - the slug is the last segment.
			$segments = array_filter( explode( '/', substr( $path, strlen( $base ) + 1 ) ), fn( $segment ) => '' !== $segment );
			$slug     = (string) end( $segments );

			if ( ! preg_match( '/^[a-z0-9%_-]+$/', $slug ) ) {
				continue;
			}

			$post_id = (int) $wpdb->get_var(
				$wpdb->prepare(
					"SELECT p.ID FROM $wpdb->postmeta pm INNER JOIN $wpdb->posts p ON p.ID = pm.post_id WHERE pm.meta_key = %s AND pm.meta_value = %s AND p.post_type = %s AND p.post_status = 'publish' ORDER BY p.ID LIMIT 1",
					Sports_Leagues_SP_Writer::SLUG_KEY,
					$slug,
					self::KINDS[ $kind ]
				)
			);

			$url = $post_id ? $this->get_target_url( $kind, $post_id ) : '';

			if ( '' === $url ) {
				continue;
			}

			/**
			 * Target of an old SportsPress URL.
			 *
			 * @param string $url  SL URL.
			 * @param string $kind SportsPress kind (event, team, venue, player, staff, official, table).
			 * @param string $slug Old SportsPress slug.
			 *
			 * @since 0.15.0
			 */
			$url = (string) apply_filters( 'sports-leagues/sp_import/redirect_url', $url, $kind, $slug );

			if ( '' === $url || trim( strtolower( (string) wp_parse_url( $url, PHP_URL_PATH ) ), '/' ) === $request ) {
				return '';
			}

			return $url;
		}

		return '';
	}

	/**
	 * Public URL of an SL post found for a kind ('' = none). A standing has no page: its tournament stage's page shows
	 * it (`content-tournament.php` opens a stage URL on that stage).
	 *
	 * @param string $kind    SportsPress kind.
	 * @param int    $post_id SL post ID.
	 *
	 * @return string
	 */
	private function get_target_url( string $kind, int $post_id ): string {
		if ( 'table' === $kind ) {
			$post_id = absint( get_post_meta( $post_id, '_sl_stage_id', true ) );

			if ( ! $post_id || 'sl_tournament' !== get_post_type( $post_id ) || 'publish' !== get_post_status( $post_id ) ) {
				return '';
			}
		}

		return (string) get_permalink( $post_id );
	}
}
