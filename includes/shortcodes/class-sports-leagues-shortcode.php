<?php
/**
 * Sports Leagues :: Shortcode
 *
 * @since   0.5.11
 * @package Sports_Leagues
 */

/**
 * Main shortcode controller.
 *
 * Handles TinyMCE button, REST API for form loading, and legacy AJAX endpoints.
 *
 * @since 0.5.11
 */
class Sports_Leagues_Shortcode {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->hooks();
	}

	/**
	 * Initiate hooks.
	 */
	public function hooks() {

		// Initialize MCE button
		add_action( 'admin_init', [ $this, 'mce_button' ] );

		add_action( 'after_wp_tiny_mce', [ $this, 'tinymce_l10n_vars' ] );
		add_action( 'enqueue_block_editor_assets', [ $this, 'add_l10n_to_block_editor' ] );

		// REST API route for shortcode form.
		add_action( 'rest_api_init', [ $this, 'register_rest_routes' ] );
	}

	/**
	 * Register REST API routes.
	 *
	 * @since 0.14.1
	 */
	public function register_rest_routes() {
		register_rest_route(
			'sports-leagues',
			'/shortcode-form/(?P<shortcode>[a-z0-9_-]+)',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'rest_get_shortcode_form' ],
				'permission_callback' => function () {
					return current_user_can( 'edit_posts' ) || current_user_can( 'edit_pages' );
				},
				'args'                => [
					'shortcode' => [
						'required'          => true,
						'type'              => 'string',
						'sanitize_callback' => 'sanitize_key',
					],
				],
			]
		);
	}

	/**
	 * REST callback: Get shortcode form HTML.
	 *
	 * @param WP_REST_Request $request REST request.
	 *
	 * @return WP_REST_Response
	 * @since 0.14.1
	 */
	public function rest_get_shortcode_form( WP_REST_Request $request ) {
		$shortcode = $request->get_param( 'shortcode' );

		if ( empty( $shortcode ) ) {
			return new WP_REST_Response(
				[ 'message' => 'Shortcode parameter required' ],
				400
			);
		}

		ob_start();

		/**
		 * Render form with shortcode options (core shortcodes).
		 *
		 * @since 0.14.1
		 */
		do_action( 'sports-leagues/shortcode/get_shortcode_form_' . $shortcode );

		/**
		 * Render form with shortcode options (premium shortcodes).
		 *
		 * @since 0.14.1
		 */
		do_action( 'sports-leagues/shortcode-pro/get_shortcode_form_' . $shortcode );

		/**
		 * Hook: sports-leagues/shortcodes/modal_form_shortcode
		 *
		 * Legacy hook that triggers premium shortcode forms.
		 *
		 * @since 0.5.13
		 * @deprecated 0.14.1 Use shortcode-specific hooks instead.
		 */
		do_action( 'sports-leagues/shortcodes/modal_form_shortcode', $shortcode );

		$html_output = ob_get_clean();

		return new WP_REST_Response(
			[
				'success' => true,
				'html'    => $html_output,
			],
			200
		);
	}

	/**
	 * Filter Functions with Hooks
	 *
	 * @since 0.5.11
	 */
	public function mce_button() {

		// Check if user have permission
		if ( ! current_user_can( 'edit_posts' ) && ! current_user_can( 'edit_pages' ) ) {
			return;
		}

		// Check if WYSIWYG is enabled
		if ( 'true' === get_user_option( 'rich_editing' ) ) {
			add_filter( 'mce_external_plugins', [ $this, 'add_tinymce_plugin' ] );
			add_filter( 'mce_buttons', [ $this, 'register_tinymce_button' ] );
		}
	}

	/**
	 * @param $plugin_array
	 *
	 * @return mixed
	 * @since 0.5.11
	 */
	public function add_tinymce_plugin( $plugin_array ) {
		$plugin_array['sports_leagues'] = Sports_Leagues::url( 'admin/js/tinymce-plugin.js?ver=' . Sports_Leagues::VERSION );
		return $plugin_array;
	}

	/**
	 * @param $buttons
	 *
	 * @return mixed
	 * @since 0.5.11
	 */
	public function register_tinymce_button( $buttons ) {
		array_push( $buttons, 'sports_leagues_button' );
		return $buttons;
	}

	/**
	 * Load TinyMCE localized vars
	 *
	 * @since 0.5.11
	 * @since 0.14.1 Added shortcode options and additional l10n strings for Alpine component.
	 */
	public function tinymce_l10n_vars() {
		?>
		<script type="text/javascript">
			var _sl_shortcodes_l10n = <?php echo wp_json_encode( $this->get_tinymce_l10n_vars() ); ?>;
		</script>
		<?php
	}

	/**
	 * TinyMCE shortcode button data, read by admin/js/tinymce-plugin.js.
	 *
	 * @since 0.15.0
	 *
	 * @return array
	 */
	public function get_tinymce_l10n_vars(): array {

		// Get core shortcode options (sorted alphabetically).
		$core_options = apply_filters( 'sports-leagues/shortcode/get_shortcode_options', [] );

		if ( ! empty( $core_options ) && is_array( $core_options ) ) {
			asort( $core_options );
		}

		// Get premium shortcode options (sorted alphabetically).
		$premium_options = apply_filters( 'sports-leagues/shortcode-pro/get_shortcode_options', [] );

		if ( ! empty( $premium_options ) && is_array( $premium_options ) ) {
			asort( $premium_options );
		}

		return [
			'sports_leagues'            => esc_html__( 'Sports Leagues', 'sports-leagues' ),
			'nonce'                     => wp_create_nonce( 'sl_shortcodes_nonce' ),
			'shortcode_options'         => $core_options,
			'shortcode_options_premium' => $premium_options,
			'shortcode'                 => esc_html__( 'Shortcode', 'sports-leagues' ),
			'select'                    => esc_html__( 'select', 'sports-leagues' ),
			'insert'                    => esc_html__( 'Insert Shortcode', 'sports-leagues' ),
			'copy'                      => esc_html__( 'Copy', 'sports-leagues' ),
			'cancel'                    => esc_html__( 'Close', 'sports-leagues' ),
			'copied_to_clipboard'       => esc_html__( 'Copied to Clipboard', 'sports-leagues' ),
		];
	}

	/**
	 * TinyMCE shortcode button data for the Classic block in the block editor.
	 *
	 * Attached to a src-less handle on "enqueue_block_editor_assets" (parent editor document only).
	 * It used to be echoed from "enqueue_block_assets", which WP 7.1 also fires while collecting the
	 * iframed canvas assets, before admin-header.php - that printed the script ahead of <!DOCTYPE>
	 * and put the whole editor in quirks mode (SL-BUG-123).
	 *
	 * @since 0.15.0
	 */
	public function add_l10n_to_block_editor() {
		wp_register_script( 'sl-shortcodes-l10n', false, [], Sports_Leagues::VERSION, true );
		wp_enqueue_script( 'sl-shortcodes-l10n' );
		wp_add_inline_script( 'sl-shortcodes-l10n', 'window._sl_shortcodes_l10n = ' . wp_json_encode( $this->get_tinymce_l10n_vars() ) . ';' );
	}
}
