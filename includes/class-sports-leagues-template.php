<?php
/**
 * Template Loader
 * Sports Leagues :: Template.
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Template extends Gamajo_Template_Loader {

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 * @since  0.1.0
	 */
	protected $plugin = null;

	/**
	 * Reference to the root directory path of this plugin.
	 * Can either be a defined constant, or a relative reference from where the subclass lives.
	 *
	 * @since 0.1.0
	 * @var string
	 */
	protected $plugin_directory = null;

	/**
	 * Prefix for filter names.
	 *
	 * @since 0.1.0
	 * @var string
	 */
	protected $filter_prefix = 'sl';

	/**
	 * Directory name where custom templates for this plugin should be found in the theme.
	 *
	 * @since 0.1.0
	 * @var string
	 */
	protected $theme_template_directory = 'sports-leagues';

	/**
	 * Template files loading right now, outermost first ( see locate_template() ).
	 *
	 * @since 0.15.0
	 * @var string[]
	 */
	private $loading = [];


	/**
	 * Constructor.
	 *
	 * @since  0.1.0
	 *
	 * @param  Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {

		$this->plugin           = $plugin;
		$this->plugin_directory = $this->plugin->path;

		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since  0.1.0
	 */
	public function hooks() {

		/**
		 * Template loader
		 *
		 * @since 0.1.0
		 */
		add_filter( 'the_content', [ $this, 'content_loader' ] );

		/**
		 * Override single layout file.
		 * more info - /wp-includes/template.php:62
		 *
		 * @since 0.5.3
		 */
		add_filter( 'single_template', [ $this, 'template_loader' ] );
	}

	/**
	 * Load CPT content
	 *
	 * @param string $content Content of the current post.
	 *
	 * @global       $post    WP_Post
	 *
	 * @return string
	 * @since 0.1.0
	 */
	public function content_loader( $content ) {

		global $post;

		// A password-protected page keeps core's password form: the_content() runs this filter on the form too (SL-BUG-095)
		if ( $post && in_array( $post->post_type, $this->plugin->get_post_types(), true ) && is_singular() && in_the_loop() && is_main_query() && ! post_password_required() ) {

			/*
			 * Echo only in a classic body render (the_content after wp_head). A block theme renders
			 * the whole template - this filter included - before <!DOCTYPE> is printed
			 * (wp-includes/template-canvas.php), so an echo there lands above the document.
			 * Anywhere else return the markup like a regular content filter (port of FL-BUG-313).
			 * Settings › Advanced "Block theme compatibility" off, or the "sports-leagues/template/block_theme_compat"
			 * filter set to false = always echo (pre-0.14.2 behavior). The setting is the filter's default.
			 */
			$block_theme_compat = 'no' !== Sports_Leagues_Options::get_value( 'block_theme_compat' );
			$echo_output        = ! apply_filters( 'sports-leagues/template/block_theme_compat', $block_theme_compat ) || ( did_action( 'wp_head' ) && ! doing_action( 'wp_head' ) );

			if ( ! $echo_output ) {
				ob_start();
			}

			if ( apply_filters( 'sports-leagues/template/load_default_template', true, $post->post_type, $post ) ) {
				// Prepare layout
				$layout = get_post_meta( $post->ID, '_sl_tmpl_layout', true );
				$layout = empty( $layout ) ? '' : ( '-' . sanitize_key( $layout ) );

				$this->get_template_part( 'content-' . str_replace( 'sl_', '', $post->post_type ), $layout );
			} else {
				do_action( 'sports-leagues/template/load_alt_template', $post->post_type, $post );
			}

			// Disable default content
			return $echo_output ? '' : (string) ob_get_clean();
		}

		return $content;
	}

	/**
	 * Load shortcodes
	 *
	 * @param string $shortcode
	 * @param mixed  $atts
	 *
	 *
	 * @return string
	 * @since 0.1.0
	 */
	public function shortcode_loader( $shortcode, $atts ) {

		// Start an output buffer.
		ob_start();

		// Convert options to object
		$atts = (object) $atts;

		// Check layout (add extra dash)
		$layout = empty( $atts->layout ) ? '' : ( '-' . sanitize_key( $atts->layout ) );

		$this->set_template_data( $atts )->get_template_part( 'shortcode-' . sanitize_key( $shortcode ), $layout );

		// Return the output buffer.
		return ob_get_clean();
	}

	/**
	 * Load widget content
	 *
	 * @param string $widget
	 * @param array  $atts
	 *
	 *
	 * @return string
	 * @since 0.1.0
	 */
	public function widget_loader( $widget, $atts ) {

		// Start an output buffer.
		ob_start();

		// Start widget markup.
		echo $atts['before_widget']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped

		// Maybe display widget title.
		echo ( $atts['title'] ) ? $atts['before_title'] . esc_html( $atts['title'] ) . $atts['after_title'] : ''; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped

		// Check widget layout (add extra dash for layout)
		$layout = empty( $atts['layout'] ) ? '' : ( '-' . sanitize_key( $atts['layout'] ) );

		$this->set_template_data( $atts )->get_template_part( 'widget-' . sanitize_key( $widget ), $layout );

		// End the widget markup.
		echo $atts['after_widget']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped

		// Return the output buffer.
		return ob_get_clean();
	}

	/**
	 * Get template file to load.
	 *
	 * @param string $template The path of the template to include.
	 *
	 * @since 0.5.3
	 * @return string
	 */
	public function template_loader( $template ) {

		$current_theme = get_template();
		$new_template  = '';

		$available_post_types = sports_leagues()->get_post_types();

		$alternative_layout = Sports_Leagues_Customizer::get_value( 'general', 'load_alternative_page_layout' );

		if ( $alternative_layout ) {
			if ( in_array( get_post_type(), $available_post_types, true ) ) {
				$new_template = sports_leagues()->path . 'theme-support/layout-' . sanitize_key( $alternative_layout ) . '.php';
			}
		}

		if ( 'twentysixteen' === $current_theme ) {
			if ( in_array( get_post_type(), $available_post_types, true ) ) {
				$new_template = sports_leagues()->path . 'theme-support/twentysixteen/single.php';
			}
		}

		return ( $new_template && file_exists( $new_template ) ) ? $new_template : $template;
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

		if ( property_exists( $this, $field ) ) {
			return $this->$field;
		}

		throw new Exception( 'Invalid ' . __CLASS__ . ' property: ' . $field );
	}

	/**
	 * The folders the loader looks in, in lookup order: child theme, theme,
	 * Premium, plugin, plus any added through the `sl_template_paths` filter.
	 *
	 * @since 0.15.0
	 *
	 * @return string[] Priority => folder path with a trailing slash.
	 */
	public function get_lookup_paths(): array {
		return $this->get_template_paths();
	}

	/**
	 * Locates a template file and loads it, refusing to load a file that is loading right now.
	 *
	 * A theme copy from before 0.15.0 can ask for a variant that no longer ships ( game-player-stats--v0,
	 * player-stats--v1, ... ). The lookup then falls back to the base name and finds that same theme copy,
	 * which loads itself until PHP runs out of memory. A file already on the load stack is skipped instead:
	 * the next match in lookup order loads ( normally the plugin's own template ), or nothing when there is none.
	 *
	 * @since 0.15.0
	 *
	 * @param string|array $template_names Template file(s) to search for, in order.
	 * @param bool         $load           If true the template file will be loaded if it is found.
	 * @param bool         $require_once   Whether to require_once or require. Has no effect if $load is false.
	 *
	 * @return string|false The template filename if one is located.
	 */
	public function locate_template( $template_names, $load = false, $require_once = true ) {

		$located = parent::locate_template( $template_names, false, $require_once );

		if ( ! $load || ! $located ) {
			return $located;
		}

		if ( in_array( $located, $this->loading, true ) ) {
			$located = $this->locate_not_loading( (array) $template_names );

			if ( ! $located ) {
				return false;
			}
		}

		$this->loading[] = $located;

		try {
			load_template( $located, $require_once );
		} finally {
			array_pop( $this->loading );
		}

		return $located;
	}

	/**
	 * The first template file in lookup order that isn't loading right now.
	 *
	 * @since 0.15.0
	 *
	 * @param array $template_names Template file names, most specific first.
	 *
	 * @return string|false File path, or false when every match is loading.
	 */
	private function locate_not_loading( array $template_names ) {

		foreach ( array_filter( $template_names ) as $template_name ) {
			$template_name = ltrim( $template_name, '/' );

			foreach ( $this->get_template_paths() as $template_path ) {
				$file = $template_path . $template_name;

				if ( ! in_array( $file, $this->loading, true ) && file_exists( $file ) ) {
					return $file;
				}
			}
		}

		return false;
	}
}
