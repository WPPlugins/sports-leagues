<?php
/**
 * Sports Leagues :: Venue.
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Venue {

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 * @since  0.1.0
	 */
	protected $plugin = null;

	/**
	 * Constructor.
	 * Register Custom Post Types.
	 *
	 * @since  0.1.0
	 * @param  Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {

		// Save core plugin to var
		$this->plugin = $plugin;

		// Register CPT
		$this->register_post_type( $plugin );

		// Run hooks
		$this->hooks();
	}

	/**
	 * Register Custom Post Type
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 *
	 * @since 0.1.0
	 */
	public function register_post_type( $plugin ) {

		$permalink_structure = $plugin->options->get_permalink_structure();
		$permalink_slug      = empty( $permalink_structure['venue'] ) ? 'venue' : $permalink_structure['venue'];

		// Register this CPT.
		$labels = [
			'name'                  => _x( 'Venues', 'Post type general name', 'sports-leagues' ),
			'singular_name'         => _x( 'Venue', 'Post type singular name', 'sports-leagues' ),
			'menu_name'             => _x( 'Venues', 'Admin Menu text', 'sports-leagues' ),
			'name_admin_bar'        => _x( 'Venue', 'Add New on Toolbar', 'sports-leagues' ),
			'add_new'               => __( 'Add New', 'sports-leagues' ),
			'add_new_item'          => __( 'Add New Venue', 'sports-leagues' ),
			'new_item'              => __( 'New Venue', 'sports-leagues' ),
			'edit_item'             => __( 'Edit Venue', 'sports-leagues' ),
			'view_item'             => __( 'View Venue', 'sports-leagues' ),
			'all_items'             => __( 'Venues', 'sports-leagues' ),
			'search_items'          => __( 'Search Venues', 'sports-leagues' ),
			'not_found'             => __( 'No Venues found.', 'sports-leagues' ),
			'not_found_in_trash'    => __( 'No Venues found in Trash.', 'sports-leagues' ),
			'featured_image'        => __( 'Venue photo', 'sports-leagues' ),
			'set_featured_image'    => __( 'Set Venue photo', 'sports-leagues' ),
			'remove_featured_image' => __( 'Remove Venue photo', 'sports-leagues' ),
			'use_featured_image'    => __( 'Use as Venue photo', 'sports-leagues' ),
		];

		$args = [
			'labels'             => $labels,
			'public'             => true,
			'publicly_queryable' => true,
			'show_ui'            => true,
			'show_in_menu'       => 'edit.php?post_type=sl_player',
			'query_var'          => true,
			'rewrite'            => [ 'slug' => $permalink_slug ],
			'capability_type'    => 'post',
			'has_archive'        => 'yes' === Sports_Leagues_Options::get_value( 'post_type_archives__venue' ),
			'hierarchical'       => false,
			'supports'           => [ 'title', 'thumbnail', 'comments' ],
		];

		$capabilities = Sports_Leagues::get_admin_only_capabilities();
		if ( ! empty( $capabilities ) ) {
			$args['capabilities'] = $capabilities;
		}

		register_post_type( 'sl_venue', $args );
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since  0.1.0
	 */
	public function hooks() {

		// The editor: one Vue page under the title, saved with the post form (0.15.0 5d.2, was a CMB2 box).
		add_action( 'save_post', [ $this, 'save_metabox' ], 10, 2 );
		add_action( 'edit_form_after_title', [ $this, 'render_editor' ] );
		add_filter( 'admin_body_class', [ $this, 'editor_body_class' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'load_data_to_script' ] );
		add_filter( 'get_user_option_screen_layout_sl_venue', [ $this, 'editor_screen_layout' ] );

		// Render Custom Content below
		add_action(
			'sports-leagues/tmpl-venue/after_wrapper',
			function ( $venue ) {

				$content_below = get_post_meta( $venue->ID, '_sl_bottom_content', true );

				if ( trim( $content_below ) ) {
					echo '<div class="anwp-b-wrap mt-4">' . do_shortcode( $content_below ) . '</div>';
				}
			}
		);

		// Filters the title field placeholder text.
		add_filter( 'enter_title_here', [ $this, 'title' ], 10, 2 );

		// Modifies columns in Admin tables
		add_action( 'manage_sl_venue_posts_custom_column', [ $this, 'columns_display' ], 10, 2 );
		add_filter( 'manage_edit-sl_venue_columns', [ $this, 'columns' ] );
		add_filter( 'manage_edit-sl_venue_sortable_columns', [ $this, 'sortable_columns' ] );
	}

	/**
	 * Filters CPT title entry placeholder text
	 *
	 * @param string  $title Placeholder text. Default 'Enter title here'.
	 * @param WP_Post $post  Post object.
	 *
	 * @return string        Modified placeholder text
	 */
	public function title( $title, $post ) {

		if ( isset( $post->post_type ) && 'sl_venue' === $post->post_type ) {
			return esc_html__( 'Venue Name', 'sports-leagues' );
		}

		return $title;
	}

	/**
	 * Venue editor screen: one column, so the editor spans the page.
	 *
	 * Side metaboxes of other plugins render below the editor.
	 *
	 * @since 0.15.0
	 * @return int
	 */
	public function editor_screen_layout() {
		return 1;
	}

	/**
	 * Whether the current admin screen is the venue edit screen.
	 *
	 * @since 0.15.0
	 * @return bool
	 */
	private function is_editor_screen(): bool {

		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;

		return $screen && 'post' === $screen->base && 'sl_venue' === $screen->post_type;
	}

	/**
	 * Venue editor screen: hide WP's own boxes from the first paint (the team editor owns the styles).
	 *
	 * @param string $classes Space-separated admin body classes.
	 *
	 * @since 0.15.0
	 * @return string
	 */
	public function editor_body_class( $classes ) {

		if ( $this->is_editor_screen() ) {
			$classes .= ' sl-te-pending';
		}

		return $classes;
	}

	/**
	 * Print the editor payload before the admin script.
	 *
	 * @param string $hook_suffix The current admin page.
	 *
	 * @since 0.15.0
	 */
	public function load_data_to_script( $hook_suffix ) {

		if ( ! in_array( $hook_suffix, [ 'post.php', 'post-new.php' ], true ) || ! $this->is_editor_screen() ) {
			return;
		}

		$post = get_post();

		if ( ! $post ) {
			return;
		}

		// JSON, not wp_localize_script(): it keeps booleans and numbers.
		wp_add_inline_script( 'sl_admin', 'window._slVenue = ' . wp_json_encode( $this->get_editor_payload( $post ) ) . ';', 'before' );
	}

	/**
	 * Render the venue editor under the title: the Vue app root (boards 14 / 14b, 0.15.0 5d.2).
	 *
	 * @param WP_Post $post The post object.
	 *
	 * @since 0.15.0
	 */
	public function render_editor( $post ) {

		if ( 'sl_venue' !== $post->post_type ) {
			return;
		}

		wp_nonce_field( 'anwp_save_metabox_' . $post->ID, 'anwp_metabox_nonce' );
		?>
		<div id="sl-app-venue" class="sl-te-app"><div class="sl-te-loading"><span class="spinner is-active"></span></div></div>
		<script>
			// Failsafe (the body class hides WP's boxes before the editor mounts): no editor 3s after load = WP's boxes back.
			window.addEventListener( 'load', function () {
				setTimeout( function () {
					if ( ! document.body.classList.contains( 'sl-te-active' ) ) {
						document.body.classList.remove( 'sl-te-pending' );
					}
				}, 3000 );
			} );
		</script>
		<?php
	}

	/**
	 * The data the venue editor starts from.
	 *
	 * @param WP_Post $post Venue post.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public function get_editor_payload( WP_Post $post ): array {

		$meta = [];

		foreach ( array_keys( $this->get_meta_fields() ) as $meta_key ) {
			$meta[ $meta_key ] = get_post_meta( $post->ID, $meta_key, true );
		}

		// The editor holds the gallery as a list: a JSON object with numeric keys loses the order in JS.
		$gallery = [];

		foreach ( is_array( $meta['_sl_gallery'] ) ? $meta['_sl_gallery'] : [] as $attachment_id => $url ) {
			$gallery[] = [
				'id'  => absint( $attachment_id ),
				'url' => (string) $url,
			];
		}

		$meta['_sl_gallery'] = $gallery;

		// Team ids as strings, as stored (CMB2's multiselect list).
		$meta['_sl_teams'] = array_map( 'strval', array_values( array_filter( array_map( 'absint', is_array( $meta['_sl_teams'] ) ? $meta['_sl_teams'] : [] ) ) ) );

		// The map point as two strings ('' when unset).
		$map = is_array( $meta['_sl_map'] ) ? $meta['_sl_map'] : [];

		$meta['_sl_map'] = [
			'lat'       => is_scalar( $map['lat'] ?? null ) ? (string) $map['lat'] : '',
			'longitude' => is_scalar( $map['longitude'] ?? null ) ? (string) $map['longitude'] : '',
		];

		// Custom fields as a JSON object: field names "0", "1", ... would otherwise encode as a list,
		// which the editor reads as empty and a Save deletes (SL-BUG-155).
		$meta['_sl_custom_fields'] = (object) ( is_array( $meta['_sl_custom_fields'] ) ? $meta['_sl_custom_fields'] : [] );

		$teams = [];

		foreach ( $this->plugin->team->get_team_objects() as $team ) {
			$teams[] = [
				'id'   => (string) absint( $team->id ),
				'name' => (string) $team->title,
				'logo' => (string) ( $team->logo_small ? $team->logo_small : $team->logo ),
			];
		}

		$custom_fields = Sports_Leagues_Options::get_value( 'venue_custom_fields' );
		$photo_id      = (int) get_post_thumbnail_id( $post );

		$payload = [
			'post'         => [
				'id'        => $post->ID,
				'status'    => $post->post_status,
				'isNew'     => 'auto-draft' === $post->post_status,
				'viewUrl'   => 'publish' === $post->post_status ? get_permalink( $post ) : '',
				'hasHidden' => Sports_Leagues::can_hide_posts(),
			],
			'title'        => $post->post_title,
			'photo'        => [
				'id'  => $photo_id,
				'url' => $photo_id ? (string) wp_get_attachment_image_url( $photo_id, 'medium' ) : '',
			],
			'meta'         => $meta,
			'teams'        => $teams,
			'customFields' => is_array( $custom_fields ) ? array_values( array_filter( array_map( 'strval', $custom_fields ) ) ) : [],
			// Leaflet map: tiles + attribution; the address search goes through the site ( Nominatim ).
			'map'          => Sports_Leagues_Venue_Map::get_map_config(),
			'rest'         => [
				'geocode' => esc_url_raw( rest_url( 'sports-leagues/v1/venue/geocode' ) ),
				'nonce'   => wp_create_nonce( 'wp_rest' ),
			],
			'urls'         => [
				'settings'      => Sports_Leagues_Settings_Page::get_url( 'fields' ),
				'venueSettings' => Sports_Leagues_Settings_Page::get_url( 'venue' ),
				'teamEdit'      => admin_url( 'post.php?action=edit&post=' ),
			],
		];

		/**
		 * Filters the data the venue editor starts from.
		 *
		 * @param array   $payload Editor data.
		 * @param WP_Post $post    Venue post.
		 *
		 * @since 0.15.0
		 */
		return apply_filters( 'sports-leagues/venue/editor_payload', $payload, $post );
	}

	/**
	 * Save the venue meta when the post is saved from the editor.
	 *
	 * @param int $post_id The ID of the post being saved.
	 *
	 * @since 0.15.0
	 */
	public function save_metabox( $post_id ) {

		if ( 'sl_venue' !== get_post_type( $post_id ) ) {
			return;
		}

		// Only the editor's form carries this nonce; any other save_post leaves the meta alone.
		$nonce = isset( $_POST['anwp_metabox_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['anwp_metabox_nonce'] ) ) : '';

		if ( ! $nonce || ! wp_verify_nonce( $nonce, 'anwp_save_metabox_' . $post_id ) ) {
			return;
		}

		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return;
		}

		if ( ! current_user_can( 'edit_post', $post_id ) ) {
			return;
		}

		if ( is_multisite() && ms_is_switched() ) {
			return;
		}

		Sports_Leagues_Meta_Writer::save( (int) $post_id, $this->get_meta_fields() );

		/**
		 * Fires after the venue editor saved its meta.
		 *
		 * @param int   $post_id Post ID.
		 * @param array $_POST   The posted form.
		 *
		 * @since 0.15.0
		 */
		do_action( 'sports-leagues/venue/on_save', $post_id, $_POST );
	}

	/**
	 * Venue meta the editor posts: meta key => sanitizer.
	 *
	 * Shapes match what the CMB2 box `sl_venue_metabox` stored (pinned by
	 * tests/scenarios/features/venue-editor/). List / map keys (`json_*`) arrive as one JSON
	 * string each and are stored as PHP arrays. Premium's scoreboard image is saved by Premium
	 * on `sports-leagues/venue/on_save`.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public function get_meta_fields(): array {
		return [
			'_sl_teams'             => 'json_ids',
			'_sl_address'           => 'text',
			'_sl_city'              => 'text',
			'_sl_website'           => 'text',
			'_sl_capacity'          => 'text',
			'_sl_opened'            => 'text',
			'_sl_venue_external_id' => 'text',
			'_sl_map'               => 'json_map',
			'_sl_description'       => 'kses',
			'_sl_custom_fields'     => 'json_custom_fields',
			'_sl_gallery'           => 'json_gallery',
			'_sl_gallery_notes'     => 'kses',
			'_sl_bottom_content'    => 'kses',
		];
	}

	/**
	 * Get Venue options
	 *
	 * @since 0.1.0
	 * @return array
	 */
	public function get_venue_options() {

		static $options = null;

		if ( null === $options ) {

			$options = [];

			global $wpdb;

			$rows = $wpdb->get_results(
				"
					SELECT ID, post_title
					FROM $wpdb->posts
					WHERE post_status = 'publish' AND post_type = 'sl_venue'
					ORDER BY post_title
				"
			);

			foreach ( $rows as $venue ) {
				$options[ $venue->ID ] = $venue->post_title;
			}
		}

		return $options;
	}

	/**
	 * Get Venue name by ID
	 *
	 * @return string
	 * @since 0.10.0
	 */
	public function get_venue_title_by_id( $venue_id ) {

		$venue_options = $this->get_venue_options();

		return isset( $venue_options[ $venue_id ] ) ? $venue_options[ $venue_id ] : '';
	}

	/**
	 * Get Venue obj options
	 *
	 * @since 0.9.2
	 * @return array
	 */
	public function get_venue_obj_options() {

		static $options = null;

		if ( null === $options ) {

			foreach ( $this->get_venue_options() as $venue_id => $venue_title ) {
				$options[] = (object) [
					'id'    => $venue_id,
					'title' => $venue_title,
				];
			}
		}

		return $options;
	}

	/**
	 * Registers admin columns to display. Hooked in via CPT_Core.
	 *
	 * @param array $columns Array of registered column names/labels.
	 *
	 * @return array          Modified array.
	 */
	public function sortable_columns( $sortable_columns ) {

		return array_merge( $sortable_columns, [ 'sl_venue_id' => 'ID' ] );
	}

	/**
	 * Registers admin columns to display. Hooked in via CPT_Core.
	 *
	 * @since  0.1.0
	 *
	 * @param  array $columns Array of registered column names/labels.
	 * @return array          Modified array.
	 */
	public function columns( $columns ) {

		// Add new columns
		$new_columns = [
			'sl_city'     => esc_html__( 'City', 'sports-leagues' ),
			'sl_venue_id' => esc_html__( 'ID', 'sports-leagues' ),
		];

		// Merge old and new columns
		$columns = array_merge( $new_columns, $columns );

		// Change columns order
		$new_columns_order = [ 'cb', 'title', 'sl_city', 'comments', 'date', 'sl_venue_id' ];
		$new_columns       = [];

		foreach ( $new_columns_order as $c ) {

			if ( isset( $columns[ $c ] ) ) {
				$new_columns[ $c ] = $columns[ $c ];
			}
		}

		return $new_columns;
	}

	/**
	 * Handles admin column display. Hooked in via CPT_Core.
	 *
	 * @since  0.1.0
	 *
	 * @param array   $column   Column currently being rendered.
	 * @param integer $post_id  ID of post to display column for.
	 */
	public function columns_display( $column, $post_id ) {
		switch ( $column ) {
			case 'sl_city':
				echo esc_html( get_post_meta( $post_id, '_sl_city', true ) );
				break;

			case 'sl_venue_id':
				echo absint( $post_id );
				break;
		}
	}

	/**
	 * Get Post ID by External id
	 *
	 * @param $external_id
	 *
	 * @return string|null
	 * @since 0.10.3
	 */
	public function get_venue_id_by_external_id( $external_id ) {

		global $wpdb;

		return $wpdb->get_var(
			$wpdb->prepare(
				"
				SELECT post_id
				FROM $wpdb->postmeta
				WHERE meta_key = '_sl_venue_external_id' AND meta_value = %s
				",
				$external_id
			)
		);
	}
}
