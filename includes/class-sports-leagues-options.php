<?php
/**
 * Sports Leagues Options.
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

/**
 * Sports_Leagues_Options class.
 *
 * @since 0.1.0
 */
class Sports_Leagues_Options {

	/**
	 * Parent plugin class.
	 *
	 * @var    Sports_Leagues
	 * @since  0.1.0
	 */
	protected $plugin = null;

	/**
	 * Permalink settings.
	 *
	 * @var array
	 * @since 0.5.11
	 */
	protected $permalinks = [];

	/**
	 * Option key, and option page slug.
	 *
	 * @var    string
	 * @since  0.1.0
	 */
	protected static $key = 'sports_leagues_settings';

	/**
	 * Options Page hook.
	 *
	 * @var string
	 */
	protected $options_page = '';

	/**
	 * Constructor.
	 *
	 * @since  0.1.0
	 *
	 * @param  Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;
		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since  0.1.0
	 */
	public function hooks() {

		// The CMB2 Settings page is retired ( 0.15.0 5c.3b ): its values are on Settings, its slug 302s there.

		// Override permalink structure
		add_action( 'current_screen', [ $this, 'manage_permalink_structure' ] );
	}

	/**
	 * Manage permalink structure.
	 *
	 * @since 0.5.11
	 */
	public function manage_permalink_structure() {
		$screen = get_current_screen();

		if ( 'options-permalink' !== $screen->id ) {
			return;
		}

		// Get saved permalinks structure
		$this->permalinks = $this->get_permalink_structure();

		$this->permalinks_options();
		$this->save_permalinks_options();
	}

	/**
	 * Rendering permalinks input fields.
	 *
	 * @since 0.5.11
	 */
	public function permalinks_options() {

		add_settings_field(
			'sl_game_base_slug',
			esc_html__( 'SL Game base', 'sports-leagues' ),
			[ $this, 'permalink_game_slug_input' ],
			'permalink',
			'optional'
		);

		add_settings_field(
			'sl_tournament_base_slug',
			esc_html__( 'SL Tournament base', 'sports-leagues' ),
			[ $this, 'permalink_tournament_slug_input' ],
			'permalink',
			'optional'
		);

		add_settings_field(
			'sl_team_base_slug',
			esc_html__( 'SL Team base', 'sports-leagues' ),
			[ $this, 'permalink_team_slug_input' ],
			'permalink',
			'optional'
		);

		add_settings_field(
			'sl_player_base_slug',
			esc_html__( 'SL Player base', 'sports-leagues' ),
			[ $this, 'permalink_player_slug_input' ],
			'permalink',
			'optional'
		);

		add_settings_field(
			'sl_official_base_slug',
			esc_html__( 'SL Official base', 'sports-leagues' ),
			[ $this, 'permalink_official_slug_input' ],
			'permalink',
			'optional'
		);

		add_settings_field(
			'sl_staff_base_slug',
			esc_html__( 'SL Staff base', 'sports-leagues' ),
			[ $this, 'permalink_staff_slug_input' ],
			'permalink',
			'optional'
		);

		add_settings_field(
			'sl_venue_base_slug',
			esc_html__( 'SL Venue base', 'sports-leagues' ),
			[ $this, 'permalink_venue_slug_input' ],
			'permalink',
			'optional'
		);
	}

	/**
	 * Rendering Game input field.
	 *
	 * @since 0.5.11
	 */
	public function permalink_game_slug_input() {
		?>
		<input name="sl_game_base_slug" type="text" class="regular-text code" value="<?php echo esc_attr( $this->permalinks['game'] ); ?>" placeholder="<?php echo esc_attr_x( 'game', 'slug', 'sports-leagues' ); ?>"/>
		<?php
	}

	/**
	 * Rendering Tournament input field.
	 *
	 * @since 0.5.11
	 */
	public function permalink_tournament_slug_input() {
		?>
		<input name="sl_tournament_base_slug" type="text" class="regular-text code" value="<?php echo esc_attr( $this->permalinks['tournament'] ); ?>" placeholder="<?php echo esc_attr_x( 'tournament', 'slug', 'sports-leagues' ); ?>"/>
		<?php
	}

	/**
	 * Rendering Team input field.
	 *
	 * @since 0.5.11
	 */
	public function permalink_team_slug_input() {
		?>
		<input name="sl_team_base_slug" type="text" class="regular-text code" value="<?php echo esc_attr( $this->permalinks['team'] ); ?>" placeholder="<?php echo esc_attr_x( 'team', 'slug', 'sports-leagues' ); ?>"/>
		<?php
	}

	/**
	 * Rendering Player input field.
	 *
	 * @since 0.5.11
	 */
	public function permalink_player_slug_input() {
		?>
		<input name="sl_player_base_slug" type="text" class="regular-text code" value="<?php echo esc_attr( $this->permalinks['player'] ); ?>" placeholder="<?php echo esc_attr_x( 'player', 'slug', 'sports-leagues' ); ?>"/>
		<?php
	}

	/**
	 * Rendering Official input field.
	 *
	 * @since 0.5.13
	 */
	public function permalink_official_slug_input() {
		?>
		<input name="sl_official_base_slug" type="text" class="regular-text code" value="<?php echo esc_attr( $this->permalinks['official'] ); ?>" placeholder="<?php echo esc_attr_x( 'official', 'slug', 'sports-leagues' ); ?>"/>
		<?php
	}

	/**
	 * Rendering Staff input field.
	 *
	 * @since 0.5.14
	 */
	public function permalink_staff_slug_input() {
		?>
		<input name="sl_staff_base_slug" type="text" class="regular-text code" value="<?php echo esc_attr( $this->permalinks['staff'] ); ?>" placeholder="<?php echo esc_attr_x( 'staff', 'slug', 'sports-leagues' ); ?>"/>
		<?php
	}

	/**
	 * Rendering Venue input field.
	 *
	 * @since 0.5.11
	 */
	public function permalink_venue_slug_input() {
		?>
		<input name="sl_venue_base_slug" type="text" class="regular-text code" value="<?php echo esc_attr( $this->permalinks['venue'] ); ?>" placeholder="<?php echo esc_attr_x( 'venue', 'slug', 'sports-leagues' ); ?>"/>
		<?php
	}

	/**
	 * Save the permalinks settings.
	 *
	 * @since 0.5.11
	 */
	public function save_permalinks_options() {
		if ( ! is_admin() ) {
			return;
		}

		if ( ! isset( $_POST['permalink_structure'] ) ) {
			return;
		}

		// Verify WordPress permalink settings nonce.
		if ( ! isset( $_POST['_wpnonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ), 'update-permalink' ) ) {
			return;
		}

		$permalink_settings = wp_parse_args(
			$this->get_permalink_structure(),
			[
				'game'       => 'game',
				'tournament' => 'tournament',
				'team'       => 'team',
				'player'     => 'player',
				'official'   => 'official',
				'staff'      => 'staff',
				'venue'      => 'venue',
			]
		);

		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- sanitize_permalink handles sanitization
		$permalink_settings['game']       = isset( $_POST['sl_game_base_slug'] ) ? $this->sanitize_permalink( wp_unslash( $_POST['sl_game_base_slug'] ), $permalink_settings['game'] ) : $permalink_settings['game'];
		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- sanitize_permalink handles sanitization
		$permalink_settings['tournament'] = isset( $_POST['sl_tournament_base_slug'] ) ? $this->sanitize_permalink( wp_unslash( $_POST['sl_tournament_base_slug'] ), $permalink_settings['tournament'] ) : $permalink_settings['tournament'];
		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- sanitize_permalink handles sanitization
		$permalink_settings['team']       = isset( $_POST['sl_team_base_slug'] ) ? $this->sanitize_permalink( wp_unslash( $_POST['sl_team_base_slug'] ), $permalink_settings['team'] ) : $permalink_settings['team'];
		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- sanitize_permalink handles sanitization
		$permalink_settings['player']     = isset( $_POST['sl_player_base_slug'] ) ? $this->sanitize_permalink( wp_unslash( $_POST['sl_player_base_slug'] ), $permalink_settings['player'] ) : $permalink_settings['player'];
		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- sanitize_permalink handles sanitization
		$permalink_settings['official']   = isset( $_POST['sl_official_base_slug'] ) ? $this->sanitize_permalink( wp_unslash( $_POST['sl_official_base_slug'] ), $permalink_settings['official'] ) : $permalink_settings['official'];
		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- sanitize_permalink handles sanitization
		$permalink_settings['staff']      = isset( $_POST['sl_staff_base_slug'] ) ? $this->sanitize_permalink( wp_unslash( $_POST['sl_staff_base_slug'] ), $permalink_settings['staff'] ) : $permalink_settings['staff'];
		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- sanitize_permalink handles sanitization
		$permalink_settings['venue']      = isset( $_POST['sl_venue_base_slug'] ) ? $this->sanitize_permalink( wp_unslash( $_POST['sl_venue_base_slug'] ), $permalink_settings['venue'] ) : $permalink_settings['venue'];

		update_option( 'sl_permalink_structure', wp_json_encode( $permalink_settings ), true );
		flush_rewrite_rules();
	}

	/**
	 * Sanitize permalink.
	 *
	 * @param string $value   -
	 * @param string $default -
	 *
	 * @return string
	 * @since  0.5.11
	 */
	public function sanitize_permalink( $value, $default ) {
		global $wpdb;

		$value = $wpdb->strip_invalid_text_for_column( $wpdb->options, 'option_value', $value );

		if ( is_wp_error( $value ) ) {
			return $default;
		} else {
			$value = esc_url_raw( $value );
			$value = str_replace( 'http://', '', $value );
		}

		return untrailingslashit( $value );
	}

	/**
	 * Method returns permalink structure.
	 *
	 * @since 0.5.11
	 */
	public function get_permalink_structure() {

		$permalink_settings = (array) json_decode( get_option( 'sl_permalink_structure', '' ), true );

		$permalinks = wp_parse_args(
			$permalink_settings,
			[
				'game'       => 'game',
				'tournament' => 'tournament',
				'team'       => 'team',
				'player'     => 'player',
				'official'   => 'official',
				'staff'      => 'staff',
				'venue'      => 'venue',
			]
		);

		$permalinks = array_map( 'wp_unslash', $permalinks );

		/**
		 * Filter permalink structure.
		 *
		 * @since 0.5.11
		 */
		$permalinks = apply_filters( 'sports-leagues/config/permalinks', $permalinks );

		return $permalinks;
	}

	/**
	 * Read one settings key, or the whole row with 'all'.
	 *
	 * Reads get_option(), never CMB2's per-request copy: the Settings page writes this row
	 * raw, and a CMB2 copy would read stale after that save (0.15.0 Phase 5c.1).
	 * CMB2_Option::get() semantics: a missing key or a stored false returns $default.
	 *
	 * @since  0.1.0
	 *
	 * @param  string $key     Options array key
	 * @param  mixed  $default Optional default value
	 * @return mixed           Option value
	 */
	public static function get_value( $key = '', $default = false ) {
		$opts = get_option( self::$key, [] );
		$opts = is_array( $opts ) ? $opts : [];

		if ( 'all' === $key ) {
			return $opts;
		}

		if ( array_key_exists( $key, $opts ) && false !== $opts[ $key ] ) {
			return $opts[ $key ];
		}

		return $default;
	}
}
