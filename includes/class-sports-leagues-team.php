<?php
/**
 * Sports Leagues :: Team.
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Team {

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 * @since  0.1.0
	 */
	protected $plugin = null;

	/**
	 * Teams data.
	 *
	 * @since  0.1.0
	 */
	protected static $teams_data = null;

	/**
	 * Constructor.
	 * Register Custom Post Types.
	 *
	 * @param  Sports_Leagues $plugin Main plugin object.
	 *
	 * @since  0.1.0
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
		$permalink_slug      = empty( $permalink_structure['team'] ) ? 'team' : $permalink_structure['team'];

		// Register this CPT.
		$labels = [
			'name'                  => _x( 'Teams', 'Post type general name', 'sports-leagues' ),
			'singular_name'         => _x( 'Team', 'Post type singular name', 'sports-leagues' ),
			'menu_name'             => _x( 'Teams', 'Admin Menu text', 'sports-leagues' ),
			'name_admin_bar'        => _x( 'Team', 'Add New on Toolbar', 'sports-leagues' ),
			'add_new'               => __( 'Add New Team', 'sports-leagues' ),
			'add_new_item'          => __( 'Add New Team', 'sports-leagues' ),
			'new_item'              => __( 'New Team', 'sports-leagues' ),
			'edit_item'             => __( 'Edit Team', 'sports-leagues' ),
			'view_item'             => __( 'View Team', 'sports-leagues' ),
			'all_items'             => __( 'Teams', 'sports-leagues' ),
			'search_items'          => __( 'Search Teams', 'sports-leagues' ),
			'not_found'             => __( 'No Teams found.', 'sports-leagues' ),
			'not_found_in_trash'    => __( 'No Teams found in Trash.', 'sports-leagues' ),
			'featured_image'        => __( 'Team logo', 'sports-leagues' ),
			'set_featured_image'    => __( 'Set Team logo', 'sports-leagues' ),
			'remove_featured_image' => __( 'Remove Team logo', 'sports-leagues' ),
			'use_featured_image'    => __( 'Use as Team logo', 'sports-leagues' ),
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
			'has_archive'        => 'yes' === Sports_Leagues_Options::get_value( 'post_type_archives__team' ),
			'hierarchical'       => false,
			'supports'           => [ 'title', 'thumbnail', 'comments' ],
		];

		$capabilities = Sports_Leagues::get_admin_only_capabilities();
		if ( ! empty( $capabilities ) ) {
			$args['capabilities'] = $capabilities;
		}

		register_post_type( 'sl_team', $args );
	}

	/**
	 * Initiate our hooks.
	 */
	public function hooks() {

		// Team editor (0.15.0 5b.1a): one Vue page under the title, saved with the post form.
		add_action( 'edit_form_after_title', [ $this, 'render_editor' ] );
		add_filter( 'get_user_option_screen_layout_sl_team', [ $this, 'editor_screen_layout' ] );
		add_filter( 'admin_body_class', [ $this, 'editor_body_class' ] );
		add_action( 'save_post', [ $this, 'save_metabox' ], 10, 2 );

		add_action( 'admin_enqueue_scripts', [ $this, 'load_data_to_script' ] );

		// Render Custom Content below
		add_action(
			'sports-leagues/tmpl-team/after_wrapper',
			function ( $team ) {

				$content_below = get_post_meta( $team->ID, '_sl_bottom_content', true );

				if ( trim( $content_below ) ) {
					echo '<div class="anwp-b-wrap mt-4">' . do_shortcode( $content_below ) . '</div>';
				}
			}
		);

		// Filters the title field placeholder text.
		add_filter( 'enter_title_here', [ $this, 'title' ], 10, 2 );

		// Modifies columns in Admin tables
		add_action( 'manage_sl_team_posts_custom_column', [ $this, 'columns_display' ], 10, 2 );
		add_filter( 'manage_edit-sl_team_columns', [ $this, 'columns' ] );
		add_filter( 'manage_edit-sl_team_sortable_columns', [ $this, 'sortable_columns' ] );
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

		if ( isset( $post->post_type ) && 'sl_team' === $post->post_type ) {
			return esc_html__( 'Team Name', 'sports-leagues' );
		}

		return $title;
	}

	/**
	 * Injects some data to the script.
	 *
	 * @param string $hook_suffix The current admin page.
	 *
	 * @since 0.1.0
	 */
	public function load_data_to_script( $hook_suffix ) {

		$current_screen = get_current_screen();

		if ( in_array( $hook_suffix, [ 'post.php', 'post-new.php' ], true ) && 'sl_team' === $current_screen->id ) {

			$post_id = get_the_ID();

			// Team editor (0.15.0 5b.1a). JSON, not wp_localize_script(): it keeps booleans and numbers.
			wp_add_inline_script( 'sl_admin', 'window._slTeam = ' . wp_json_encode( $this->get_editor_payload( get_post( $post_id ) ) ) . ';', 'before' );
		}
	}

	/**
	 * Team editor screen: one column, so the editor spans the page (0.15.0 5b.1a).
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
	 * Team editor screen: hide WP's own boxes from the first paint, not only once the editor mounted.
	 *
	 * @param string $classes Space-separated admin body classes.
	 *
	 * @since 0.15.0
	 * @return string
	 */
	public function editor_body_class( $classes ) {

		$screen = get_current_screen();

		if ( $screen && 'post' === $screen->base && 'sl_team' === $screen->post_type ) {
			$classes .= ' sl-te-pending';
		}

		return $classes;
	}

	/**
	 * Whether the site has a season. Roster and staff are kept per season.
	 *
	 * @since 0.15.0
	 * @return bool
	 */
	private function has_seasons(): bool {
		return (bool) (int) get_terms(
			[
				'taxonomy'   => 'sl_season',
				'hide_empty' => false,
				'fields'     => 'count',
			]
		);
	}

	/**
	 * Render the team editor under the title: the Vue app root and the slots it moves into place.
	 *
	 * The nonce always renders, so the team saves on a site with no season yet.
	 *
	 * @param WP_Post $post The post object.
	 *
	 * @since 0.15.0
	 */
	public function render_editor( $post ) {

		if ( 'sl_team' !== $post->post_type ) {
			return;
		}

		wp_nonce_field( 'anwp_save_metabox_' . $post->ID, 'anwp_metabox_nonce' );
		?>
		<div id="sl-app-team" class="sl-te-app"><div class="sl-te-loading"><span class="spinner is-active"></span></div></div>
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
		<div id="sl-team-slots" hidden>
			<div data-sl-team-slot="bottom" class="anwp-b-wrap">
				<?php
				/**
				 * Fires at the bottom of the team editor.
				 *
				 * @since 0.10.0
				 */
				do_action( 'sports-leagues/team/metabox_bottom' );
				?>
			</div>
		</div>
		<?php
	}

	/**
	 * Section nav entries other plugins add through `sports-leagues/team/metabox_nav_items`.
	 *
	 * The filter gets the pre-0.15 list, so existing callbacks can still find their insert point.
	 * The core entries are dropped from the result: the editor draws its own.
	 *
	 * @since 0.15.0
	 * @return array List of [ 'label', 'slug', 'icon' ].
	 */
	private function get_extra_nav_items(): array {

		$core_slugs = [
			'anwp-sl-general-metabox',
			'anwp-sl-desc-metabox',
			'anwp-sl-social-metabox',
			'anwp-sl-subteams-metabox',
			'anwp-sl-media-metabox',
			'anwp-sl-custom_fields-metabox',
			'anwp-sl-bottom_content-metabox',
			'anwp-sl-roster-metabox',
			'anwp-sl-staff-metabox',
		];

		$nav_items = array_map(
			function ( $slug ) {
				return [
					'icon'  => '',
					'label' => '',
					'slug'  => $slug,
				];
			},
			$core_slugs
		);

		/**
		 * Modify the team editor section nav.
		 *
		 * Items: [ 'label', 'slug' (the id of the element to scroll to), 'icon' ].
		 *
		 * @since 0.10.0
		 */
		$nav_items = apply_filters( 'sports-leagues/team/metabox_nav_items', $nav_items );

		$extra = [];

		foreach ( (array) $nav_items as $item ) {
			if ( ! is_array( $item ) || empty( $item['slug'] ) || in_array( $item['slug'], $core_slugs, true ) ) {
				continue;
			}

			$extra[] = [
				'label' => wp_strip_all_tags( $item['label'] ?? '' ),
				'slug'  => sanitize_html_class( $item['slug'] ),
				'icon'  => sanitize_key( $item['icon'] ?? '' ),
			];
		}

		return $extra;
	}

	/**
	 * Team custom field labels from Settings (`team_custom_fields`).
	 *
	 * @since 0.15.0
	 * @return string[]
	 */
	private function get_custom_field_labels(): array {

		$labels = Sports_Leagues_Options::get_value( 'team_custom_fields' );

		return is_array( $labels ) ? array_values( array_filter( array_map( 'strval', $labels ) ) ) : [];
	}

	/**
	 * Roster + staff data for the team editor (0.15.0 5b.1b).
	 *
	 * `_sl_roster` / `_sl_staff` go through as stored (decoded to objects, so `{}` stays `{}`).
	 * Players and staff that are in a roster but not published come as `unpublished`, so the
	 * editor can show them muted instead of dropping them from view.
	 *
	 * @param WP_Post $post Team post.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	private function get_roster_payload( WP_Post $post ): array {

		$roster = json_decode( (string) get_post_meta( $post->ID, '_sl_roster', true ) );
		$staff  = json_decode( (string) get_post_meta( $post->ID, '_sl_staff', true ) );
		$roster = is_object( $roster ) ? $roster : new stdClass();
		$staff  = is_object( $staff ) ? $staff : new stdClass();

		$players = $this->plugin->player->get_team_editor_players();

		$staff_list = [];

		foreach ( (array) $this->plugin->staff->get_staff_list() as $member ) {
			$staff_list[] = [
				'id'     => absint( $member->id ),
				'name'   => (string) $member->title,
				'teamId' => absint( $member->team_id ),
				'job'    => (string) $member->job,
				'nat'    => (string) $member->country,
				'photo'  => (string) $member->photo,
			];
		}

		// Ids the rosters hold, by type, that aren't in the published lists above.
		$known   = [
			'player' => array_column( $players, 'id' ),
			'staff'  => array_column( $staff_list, 'id' ),
		];
		$missing = [];

		foreach ( [ $roster, $staff ] as $by_season ) {
			foreach ( (array) $by_season as $items ) {
				foreach ( is_array( $items ) ? $items : [] as $item ) {
					$type = $item->type ?? '';
					$id   = absint( $item->id ?? 0 );

					if ( $id && isset( $known[ $type ] ) && ! in_array( $id, $known[ $type ], true ) ) {
						$missing[ $id ] = $id;
					}
				}
			}
		}

		$unpublished = [];

		if ( $missing ) {
			$drafts = get_posts(
				[
					'post_type'              => [ 'sl_player', 'sl_staff' ],
					'post_status'            => [ 'draft', 'pending', 'private', 'future' ],
					'post__in'               => array_values( $missing ),
					'numberposts'            => -1,
					'orderby'                => 'post__in',
					'update_post_term_cache' => false,
				]
			);

			foreach ( $drafts as $draft ) {
				$unpublished[] = [
					'id'      => $draft->ID,
					'type'    => 'sl_player' === $draft->post_type ? 'player' : 'staff',
					'name'    => $draft->post_title,
					'editUrl' => (string) get_edit_post_link( $draft->ID, 'raw' ),
				];
			}
		}

		$team_map = [];

		foreach ( $this->get_team_objects() as $team ) {
			$team_map[] = [
				'id'   => absint( $team->id ),
				'name' => (string) $team->title,
				'abbr' => (string) $team->abbr,
				'logo' => (string) ( $team->logo_small ? $team->logo_small : $team->logo ),
			];
		}

		$seasons = [];

		foreach ( $this->plugin->season->get_seasons_list() as $season ) {
			$seasons[] = [
				'id'    => absint( $season->id ),
				'title' => (string) $season->title,
			];
		}

		$sport   = (string) Sports_Leagues_Config::get_value( 'sport' );
		$configs = Sports_Leagues_Config::get_recommended_configs();

		return [
			'roster'       => $roster,
			'staff'        => $staff,
			'players'      => $players,
			'staffList'    => $staff_list,
			'unpublished'  => $unpublished,
			'teams'        => $team_map,
			'seasons'      => $seasons,
			'activeSeason' => $this->plugin->get_active_season(),
			'positions'    => array_values( $this->plugin->config->get_options( 'position' ) ),
			'groups'       => array_values( $this->plugin->config->get_options( 'roster_groups' ) ),
			'statuses'     => array_values( array_map( 'strval', $this->plugin->config->get_options( 'roster_status' ) ) ),
			'staffGroups'  => array_values( $this->plugin->config->get_options( 'staff_roster_groups' ) ),
			'sport'        => (string) ( $configs[ $sport ]['title'] ?? '' ),
			'defaultPhoto' => (string) $this->plugin->helper->get_default_player_photo(),
		];
	}

	/**
	 * Data the team editor starts from.
	 *
	 * @param WP_Post $post Team post.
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

		// Custom fields as a JSON object: field names "0", "1", ... would otherwise encode as a list,
		// which the editor reads as empty and a Save deletes (SL-BUG-155).
		$meta['_sl_custom_fields'] = (object) ( is_array( $meta['_sl_custom_fields'] ) ? $meta['_sl_custom_fields'] : [] );

		$countries = [];

		foreach ( (array) $this->plugin->data->get_countries() as $code => $name ) {
			$countries[] = [
				'code' => (string) $code,
				'name' => (string) $name,
			];
		}

		$to_list = function ( $options ) use ( $post ) {
			$list = [];

			foreach ( (array) $options as $id => $title ) {
				if ( absint( $id ) && absint( $id ) !== $post->ID ) {
					$list[] = [
						'id'    => (string) absint( $id ),
						'title' => (string) $title,
					];
				}
			}

			return $list;
		};

		$logo_id = (int) get_post_thumbnail_id( $post );

		$payload = [
			'post'         => [
				'id'        => $post->ID,
				'status'    => $post->post_status,
				'isNew'     => 'auto-draft' === $post->post_status,
				'viewUrl'   => 'publish' === $post->post_status ? get_permalink( $post ) : '',
				'hasHidden' => Sports_Leagues::can_hide_posts(),
			],
			'title'        => $post->post_title,
			'logo'         => [
				'id'  => $logo_id,
				'url' => $logo_id ? (string) wp_get_attachment_image_url( $logo_id, 'medium' ) : '',
			],
			'meta'         => $meta,
			'countries'    => $countries,
			'venues'       => $to_list( $this->plugin->venue->get_venue_options() ),
			'rootTeams'    => $to_list( $this->get_root_team_options() ),
			'teams'        => $to_list( $this->get_team_options() ),
			'customFields' => $this->get_custom_field_labels(),
			'hasSeasons'   => $this->has_seasons(),
			'roster'       => $this->get_roster_payload( $post ),
			'isPremium'    => class_exists( 'Sports_Leagues_Premium' ),
			'navExtra'     => $this->get_extra_nav_items(),
			'urls'         => [
				'settings'   => Sports_Leagues_Settings_Page::get_url( 'fields' ),
				'seasons'    => admin_url( 'edit-tags.php?taxonomy=sl_season&post_type=sl_tournament' ),
				'sportSetup' => admin_url( 'admin.php?page=sl-configurator' ),
			],
		];

		/**
		 * Filters the data the team editor starts from.
		 *
		 * Premium adds its cards' data as `pro` (Game page, Trophies, Advanced); the editor draws
		 * those cards only when `pro` is there.
		 *
		 * @param array   $payload Editor data.
		 * @param WP_Post $post    Team post.
		 *
		 * @since 0.15.0
		 */
		return apply_filters( 'sports-leagues/team/editor_payload', $payload, $post );
	}

	/**
	 * Save the meta when the post is saved.
	 *
	 * @param int $post_id The ID of the post being saved.
	 *
	 * @since  0.1.0
	 * @return bool|int
	 */
	public function save_metabox( $post_id ) {

		/*
		 * We need to verify this came from the our screen and with proper authorization,
		 * because save_post can be triggered at other times.
		 */

		// Check if our nonce is set.
		if ( ! isset( $_POST['anwp_metabox_nonce'] ) ) {
			return $post_id;
		}

		// Verify that the nonce is valid.
		if ( ! wp_verify_nonce( $_POST['anwp_metabox_nonce'], 'anwp_save_metabox_' . $post_id ) ) {
			return $post_id;
		}

		// Check post type
		if ( 'sl_team' !== $_POST['post_type'] ) {
			return $post_id;
		}

		/*
		 * If this is an autosave, our form has not been submitted,
		 * so we don't want to do anything.
		 */
		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return $post_id;
		}

		// Check the user's permissions.
		if ( ! current_user_can( 'edit_post', $post_id ) ) {
			return $post_id;
		}

		// check if there was a multisite switch before
		if ( is_multisite() && ms_is_switched() ) {
			return $post_id;
		}

		/* OK, it's safe for us to save the data now. */

		Sports_Leagues_Meta_Writer::save( $post_id, $this->get_meta_fields() );

		/** ---------------------------------------
		 * Save Roster Data
		 * ---------------------------------------*/

		// Write only what the app posted: a missing field means it didn't mount, not "empty" (SL-BUG-035).
		$roster = json_decode( wp_unslash( $_POST['_sl_roster'] ?? '' ) );
		$staff  = json_decode( wp_unslash( $_POST['_sl_staff'] ?? '' ) );

		if ( is_array( $roster ) || is_object( $roster ) ) {
			$this->save_roster( $post_id, 'player', $this->normalize_roster( $roster, 'player' ) );
		}

		if ( is_array( $staff ) || is_object( $staff ) ) {
			$this->save_roster( $post_id, 'staff', $this->normalize_roster( $staff, 'staff' ) );
		}

		/**
		 * Trigger on save team data.
		 *
		 * @param array $post_id
		 * @param array $_POST
		 *
		 * @since 0.10.0
		 */
		do_action( 'sports-leagues/team/on_save', $post_id, $_POST );

		return $post_id;
	}

	/**
	 * Row fields per roster kind: row type => kept fields. `player` = `_sl_roster`, `staff` = `_sl_staff`.
	 *
	 * @param string $kind 'player' | 'staff'.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	private function get_roster_row_fields( string $kind ): array {
		return [
			'group' => [ 'id', 'title', 'type' ],
			$kind   => 'staff' === $kind ? [ 'id', 'job', 'title', 'type' ] : [ 'id', 'role', 'title', 'number', 'status', 'type' ],
		];
	}

	/**
	 * Normalize a roster (`_sl_roster` or `_sl_staff`) into the stored shape.
	 *
	 * Keys `s:{season id}` => list of rows. Group rows `{ id: 'group_X', title: X, type: 'group' }`
	 * are separators: a person belongs to the group row above them. Kept: rows of a deleted person
	 * or of a group no longer in Sport Setup (SL-BUG-034). Dropped: other keys, rows that aren't
	 * objects, rows of another type, person rows without a positive id, a repeated person or group
	 * in one season (the first one stays), unknown fields. Text is plain text; integers stay integers.
	 *
	 * @param mixed  $roster Decoded roster (object or array).
	 * @param string $kind   'player' | 'staff'.
	 *
	 * @since 0.15.0
	 * @return array Season key => rows. Encode as an object: `(object) $roster`.
	 */
	public function normalize_roster( $roster, string $kind ): array {

		$fields = $this->get_roster_row_fields( $kind );
		$output = [];

		foreach ( ( is_array( $roster ) || is_object( $roster ) ) ? (array) $roster : [] as $season_key => $rows ) {

			if ( ! preg_match( '/^s:[1-9]\d*$/', (string) $season_key ) || ! ( is_array( $rows ) || is_object( $rows ) ) ) {
				continue;
			}

			$clean_rows = [];
			$seen       = [];

			foreach ( (array) $rows as $row ) {
				$row  = ( is_array( $row ) || is_object( $row ) ) ? (array) $row : [];
				$type = isset( $row['type'] ) && is_string( $row['type'] ) ? $row['type'] : '';

				if ( ! isset( $fields[ $type ] ) ) {
					continue;
				}

				$clean = [];

				foreach ( $fields[ $type ] as $field ) {
					$value = $row[ $field ] ?? '';

					$clean[ $field ] = is_int( $value ) ? $value : ( is_scalar( $value ) ? sanitize_text_field( (string) $value ) : '' );
				}

				if ( 'group' === $type ) {
					$clean['id'] = '' === $clean['id'] ? 'group_' . $clean['title'] : $clean['id'];
				} else {
					$clean['id'] = is_numeric( $clean['id'] ) && (int) $clean['id'] > 0 ? (int) $clean['id'] : 0;
				}

				$seen_key = $type . ':' . $clean['id'];

				if ( ! $clean['id'] || 'group_' === $clean['id'] || isset( $seen[ $seen_key ] ) ) {
					continue;
				}

				$seen[ $seen_key ] = true;
				$clean_rows[]      = $clean;
			}

			$output[ $season_key ] = $clean_rows;
		}

		return $output;
	}

	/**
	 * A team's roster, normalized.
	 *
	 * @param int    $team_id Team ID.
	 * @param string $kind    'player' (`_sl_roster`) | 'staff' (`_sl_staff`).
	 *
	 * @since 0.15.0
	 * @return array Season key => rows.
	 */
	public function get_roster( int $team_id, string $kind ): array {
		return $this->normalize_roster( json_decode( (string) get_post_meta( $team_id, 'staff' === $kind ? '_sl_staff' : '_sl_roster', true ) ), $kind );
	}

	/**
	 * Store a normalized roster.
	 *
	 * @param int    $team_id Team ID.
	 * @param string $kind    'player' | 'staff'.
	 * @param array  $roster  normalize_roster() result.
	 *
	 * @since 0.15.0
	 */
	private function save_roster( int $team_id, string $kind, array $roster ) {
		update_post_meta( $team_id, 'staff' === $kind ? '_sl_staff' : '_sl_roster', wp_slash( wp_json_encode( (object) $roster ) ) );
	}

	/**
	 * Add a player to a team's season roster, or update their row (one row per player and season).
	 *
	 * @param int    $team_id   Team ID.
	 * @param int    $season_id Season term ID.
	 * @param array  $row       { id (sl_player ID, required), role, number, status, title (default: the player's name) }.
	 *                          On an existing row only the passed fields change.
	 * @param string $group     Sport Setup roster group (the group row's title). '' = no group.
	 *
	 * @since 0.15.0
	 * @return true|WP_Error
	 */
	public function add_roster_row( int $team_id, int $season_id, array $row, string $group = '' ) {
		return $this->add_person_row( 'player', $team_id, $season_id, $row, $group );
	}

	/**
	 * Add a staff member to a team's season staff list, or update their row.
	 *
	 * @param int    $team_id   Team ID.
	 * @param int    $season_id Season term ID.
	 * @param array  $row       { id (sl_staff ID, required), job, title (default: the person's name) }.
	 * @param string $group     Sport Setup staff group (the group row's title). '' = no group.
	 *
	 * @since 0.15.0
	 * @return true|WP_Error
	 */
	public function add_staff_row( int $team_id, int $season_id, array $row, string $group = '' ) {
		return $this->add_person_row( 'staff', $team_id, $season_id, $row, $group );
	}

	/**
	 * Shared body of add_roster_row() / add_staff_row().
	 *
	 * A new row goes at the end of its group's block (the group row is added at the end of the list
	 * when missing); with no group, at the end of the rows above the first group row. An existing
	 * row moves only when a different group is passed.
	 *
	 * @param string $kind      'player' | 'staff'.
	 * @param int    $team_id   Team ID.
	 * @param int    $season_id Season term ID.
	 * @param array  $row       Row fields.
	 * @param string $group     Group title, '' = none.
	 *
	 * @since 0.15.0
	 * @return true|WP_Error
	 */
	private function add_person_row( string $kind, int $team_id, int $season_id, array $row, string $group ) {

		$person_id = isset( $row['id'] ) && is_numeric( $row['id'] ) ? (int) $row['id'] : 0;
		$person    = $person_id > 0 ? get_post( $person_id ) : null;

		if ( 'sl_team' !== get_post_type( $team_id ) ) {
			return new WP_Error( 'sl_roster_no_team', 'Not a team: ' . $team_id );
		}

		if ( ! $season_id || ! term_exists( $season_id, 'sl_season' ) ) {
			return new WP_Error( 'sl_roster_no_season', 'Not a season: ' . $season_id );
		}

		if ( ! $person instanceof WP_Post || 'sl_' . $kind !== $person->post_type ) {
			return new WP_Error( 'sl_roster_no_person', 'Not a ' . $kind . ': ' . $person_id );
		}

		$roster     = $this->get_roster( $team_id, $kind );
		$season_key = 's:' . $season_id;
		$rows       = $roster[ $season_key ] ?? [];
		$group      = sanitize_text_field( $group );
		$fields     = $this->get_roster_row_fields( $kind )[ $kind ];
		$existing   = null;

		foreach ( $rows as $index => $stored ) {
			if ( $kind === $stored['type'] && $person_id === $stored['id'] ) {
				$existing = $index;
				break;
			}
		}

		if ( null !== $existing ) {
			$new_row = $rows[ $existing ];

			if ( '' === $group || $group === $this->get_row_group( $rows, $existing ) ) {
				$group = null; // Stays where it is.
			} else {
				array_splice( $rows, $existing, 1 );
			}
		} else {
			$new_row = array_fill_keys( $fields, '' );

			$new_row['title'] = $person->post_title;
		}

		foreach ( $fields as $field ) {
			if ( ! in_array( $field, [ 'id', 'type' ], true ) && array_key_exists( $field, $row ) ) {
				$new_row[ $field ] = $row[ $field ];
			}
		}

		$new_row['id']   = $person_id;
		$new_row['type'] = $kind;

		if ( null === $group ) {
			$rows[ $existing ] = $new_row;
		} else {
			array_splice( $rows, $this->get_group_insert_position( $rows, $group ), 0, [ $new_row ] );
		}

		$roster[ $season_key ] = $rows;

		// Through the normalizer: the passed fields get the same cleaning as a team save.
		$this->save_roster( $team_id, $kind, $this->normalize_roster( $roster, $kind ) );

		return true;
	}

	/**
	 * The group (row title) a row belongs to: the nearest group row above it.
	 *
	 * @param array $rows  Season rows.
	 * @param int   $index Row index.
	 *
	 * @since 0.15.0
	 * @return string '' = above the first group row.
	 */
	private function get_row_group( array $rows, int $index ): string {

		for ( $i = $index - 1; $i >= 0; $i-- ) {
			if ( 'group' === $rows[ $i ]['type'] ) {
				return (string) $rows[ $i ]['title'];
			}
		}

		return '';
	}

	/**
	 * Where a new row of a group goes. Adds the group row (at the end) when the list has none.
	 *
	 * @param array  $rows  Season rows, by reference.
	 * @param string $group Group title, '' = no group (before the first group row).
	 *
	 * @since 0.15.0
	 * @return int Insert index.
	 */
	private function get_group_insert_position( array &$rows, string $group ): int {

		$in_group = '' === $group;

		foreach ( $rows as $index => $stored ) {
			if ( 'group' !== $stored['type'] ) {
				continue;
			}

			// The next group row ends the block.
			if ( $in_group ) {
				return $index;
			}

			$in_group = $group === (string) $stored['title'];
		}

		if ( ! $in_group ) {
			$rows[] = [
				'id'    => 'group_' . $group,
				'title' => $group,
				'type'  => 'group',
			];
		}

		return count( $rows );
	}

	/**
	 * Team meta the editor posts: meta key => sanitizer.
	 *
	 * Shapes match what the CMB2 team boxes stored (0.15.0 5b.1a). List / map keys
	 * (`json_*`) arrive as one JSON string each and are stored as PHP arrays.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public function get_meta_fields(): array {
		return [
			'_sl_abbr'             => 'text',
			'_sl_code'             => 'text',
			'_sl_full_name'        => 'text',
			'_sl_city'             => 'text',
			'_sl_address'          => 'text',
			'_sl_website'          => 'url',
			'_sl_founded'          => 'text',
			'_sl_conference'       => 'text',
			'_sl_division'         => 'text',
			'_sl_team_external_id' => 'text',
			'_sl_nationality'      => 'text',
			'_sl_venue'            => 'id',
			'_sl_main_color'       => 'color',
			'_sl_is_national_team' => [ 'yes' ],
			'_sl_logo_small'       => 'url',
			'_sl_logo_small_id'    => 'id',
			'_sl_description'      => 'kses',
			'_sl_bottom_content'   => 'kses',
			'_sl_gallery_notes'    => 'kses',
			'_sl_twitter'          => 'social_url',
			'_sl_facebook'         => 'social_url',
			'_sl_youtube'          => 'social_url',
			'_sl_linkedin'         => 'social_url',
			'_sl_tiktok'           => 'social_url',
			'_sl_vk'               => 'social_url',
			'_sl_discord'          => 'social_url',
			'_sl_twitch'           => 'social_url',
			'_sl_instagram'        => 'social_url',
			'_sl_subteams'         => [ 'root', 'subteam' ],
			'_sl_root_team'        => 'id',
			'_sl_root_type'        => [ 'team', 'summary' ],
			'_sl_root_team_title'  => 'text',
			'_sl_subteam_list'     => 'json_subteams',
			'_sl_gallery'          => 'json_gallery',
			'_sl_custom_fields'    => 'json_custom_fields',
		];
	}

	/**
	 * Registers admin columns to display. Hooked in via CPT_Core.
	 *
	 * @param array $columns Array of registered column names/labels.
	 *
	 * @return array          Modified array.
	 */
	public function sortable_columns( $sortable_columns ) {

		return array_merge( $sortable_columns, [ 'team_id' => 'ID' ] );
	}

	/**
	 * Registers admin columns to display. Hooked in via CPT_Core.
	 *
	 * @since  0.1.0
	 *
	 * @param  array $columns Array of registered column names/labels.
	 *
	 * @return array          Modified array.
	 */
	public function columns( $columns ) {
		// Add new columns
		$new_columns = [
			'sl_team_logo'  => esc_html__( 'Logo', 'sports-leagues' ),
			'team_id'       => esc_html__( 'ID', 'sports-leagues' ),
			'sl_team_color' => esc_html__( 'Team Color', 'sports-leagues' ),
			'sl_team_abbr'  => esc_html__( 'Abbr', 'sports-leagues' ),
		];

		// Merge old and new columns
		$columns = array_merge( $new_columns, $columns );

		// Change columns order
		$new_columns_order = [
			'cb',
			'title',
			'sl_team_logo',
			'sl_team_abbr',
			'sl_team_color',
			'comments',
			'date',
			'team_id',
		];

		$new_columns = [];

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
	 * @param array   $column  Column currently being rendered.
	 * @param integer $post_id ID of post to display column for.
	 */
	public function columns_display( $column, $post_id ) {
		switch ( $column ) {
			case 'sl_team_logo':
				echo get_the_post_thumbnail( $post_id, 'thumbnail' );
				break;

			case 'sl_team_abbr':
				echo esc_html( get_post_meta( $post_id, '_sl_abbr', true ) );
				echo '<br>';
				echo esc_html( get_post_meta( $post_id, '_sl_code', true ) );
				break;

			case 'sl_team_color':
				$team_color = get_post_meta( $post_id, '_sl_main_color', true );
				if ( $team_color ) {
					echo '<div style="background-color: ' . esc_attr( $team_color ) . '; width: 30px; height: 50px;">&nbsp;</div>';
				}
				break;

			case 'team_id':
				echo (int) $post_id;
				break;
		}
	}

	/**
	 * Method returns team options.
	 *
	 * @return array
	 * @since 0.1.0
	 */
	public function get_team_options() {

		static $options = null;

		if ( null === $options ) {

			$options = [];

			$teams = get_posts(
				[
					'numberposts' => - 1,
					'post_type'   => 'sl_team',
					'order'       => 'ASC',
					'orderby'     => 'title',
					'post_status' => [ 'publish', 'sl-hidden' ],
				]
			);

			/** @var WP_Post $team */
			foreach ( $teams as $team ) {
				$options[ $team->ID ] = $team->post_title;
			}
		}

		return $options;
	}

	/**
	 * Get Team ID by title.
	 *
	 * @param string $title Team title to search for.
	 *
	 * @return int Team ID or 0 if not found.
	 * @since 0.14.1
	 */
	public function get_team_id_by_title( $title ) {

		if ( empty( $title ) ) {
			return 0;
		}

		$title = trim( $title );

		foreach ( $this->get_team_options() as $team_id => $team_name ) {
			if ( $team_name === $title ) {
				return (int) $team_id;
			}
		}

		return 0;
	}

	/**
	 * Get teams as array of objects.
	 *
	 * @since 0.1.0
	 * @return array $output_data - Array of teams data (id, title)
	 */
	public function get_team_objects() {

		static $options = null;

		if ( null === $options ) {

			$options = [];

			$all_teams = get_posts(
				[
					'numberposts' => - 1,
					'post_type'   => 'sl_team',
					'order'       => 'ASC',
					'orderby'     => 'title',
					'post_status' => [ 'publish', 'sl-hidden' ],
				]
			);

			/** @var WP_Post $team */
			foreach ( $all_teams as $team ) {
				$team_obj             = new stdClass();
				$team_obj->id         = $team->ID;
				$team_obj->title      = $team->post_title;
				$team_obj->logo_id    = get_post_meta( $team->ID, '_thumbnail_id', true ) && ! is_wp_error( get_post_meta( $team->ID, '_thumbnail_id', true ) ) ? get_post_meta( $team->ID, '_thumbnail_id', true ) : '';
				$team_obj->logo       = '';
				$team_obj->logo_small = get_post_meta( $team->ID, '_sl_logo_small', true );
				$team_obj->link       = 'publish' === get_post_status( $team ) ? get_permalink( $team->ID ) : '';
				$team_obj->abbr       = get_post_meta( $team->ID, '_sl_abbr', true );
				$team_obj->code       = get_post_meta( $team->ID, '_sl_code', true );

				$options[] = $team_obj;
			}

			$logo_ids = wp_list_pluck( $options, 'logo_id' );
			$logo_map = $this->plugin->helper->get_thumb_urls_by_post_ids( $logo_ids );

			$upload_dir      = wp_get_upload_dir();
			$upload_dir_path = empty( $upload_dir['baseurl'] ) ? '' : trailingslashit( $upload_dir['baseurl'] );

			if ( is_ssl() ) {
				$upload_dir_path = str_replace( 'http://', 'https://', $upload_dir_path );
			}

			foreach ( $options as $option ) {

				if ( ! empty( $logo_map[ $option->logo_id ] ) && ! empty( $logo_map[ $option->logo_id ]->meta_value ) ) {
					$option->logo = $upload_dir_path . $logo_map[ $option->logo_id ]->meta_value;
				}
			}
		}

		return $options;
	}

	/**
	 * Get Team title by id
	 *
	 * @param int $team_id
	 *
	 * @since 0.1.0
	 * @return string - Team title
	 */
	public function get_team_title_by_id( $team_id ) {

		// Check and validate id
		if ( ! absint( $team_id ) ) {
			return '';
		}

		$team_options = $this->get_team_options();

		return empty( $team_options[ $team_id ] ) ? '' : $team_options[ $team_id ];
	}

	/**
	 * Get Team data by id
	 *
	 * @param int $team_id
	 *
	 * @since 0.1.0
	 * @return bool|object
	 */
	public function get_team_by_id( $team_id ) {

		// Check and validate id
		if ( ! intval( $team_id ) ) {
			return false;
		}

		// Check teams cache
		$this->populate_teams_data();

		return empty( self::$teams_data[ $team_id ] ) ? false : self::$teams_data[ $team_id ];
	}

	/**
	 * Prepare teams
	 *
	 * @since 0.1.0
	 */
	protected function populate_teams_data() {

		if ( null !== self::$teams_data ) {
			return;
		}

		$teams_data = [];

		foreach ( $this->get_team_objects() as $obj ) {
			$teams_data[ $obj->id ] = $obj;
		}

		self::$teams_data = $teams_data;
	}

	/**
	 * Helper function to prepare team roster.
	 *
	 * @param int  $team_id
	 * @param int  $season_id
	 *
	 * @since 0.1.0
	 * @return array
	 */
	public function tmpl_prepare_team_roster( $team_id, $season_id ) {

		$roster_raw  = json_decode( get_post_meta( $team_id, '_sl_roster', true ) );
		$season_slug = 's:' . (int) $season_id;

		$roster_output = [];

		if ( null === $roster_raw || ! isset( $roster_raw->{$season_slug} ) || ! is_array( $roster_raw->{$season_slug} ) ) {
			return $roster_output;
		}

		/*
		|--------------------------------------------------------------------
		| Prepare WP_Post Objects
		|--------------------------------------------------------------------
		*/
		$players_ids = array_values( wp_list_pluck( wp_list_filter( $roster_raw->{$season_slug}, [ 'type' => 'player' ] ), 'id' ) );

		$players_query = get_posts(
			[
				'post_type'   => 'sl_player',
				'post_status' => [ 'publish', 'sl-hidden' ],
				'include'     => $players_ids,
			]
		);

		$player_objects = [];

		foreach ( $players_query as $player_query_object ) {
			$player_objects[ $player_query_object->ID ] = $player_query_object;
		}

		$player_photos = $this->plugin->player->get_player_photo_map();

		/*
		|--------------------------------------------------------------------
		| Prepare Roster Output
		|--------------------------------------------------------------------
		*/
		foreach ( $roster_raw->{$season_slug} as $roster_item ) {

			if ( empty( $roster_item->type ) ) {
				continue;
			}

			if ( 'group' === $roster_item->type ) {
				$roster_output[ $roster_item->id ] = (array) $roster_item;
			} elseif ( 'player' === $roster_item->type && ! empty( $player_objects[ $roster_item->id ] ) ) {

				$current_player = $player_objects[ $roster_item->id ];

				try {
					$birth_date_obj = DateTime::createFromFormat( 'Y-m-d', $current_player->_sl_date_of_birth );
					$age            = $birth_date_obj ? $birth_date_obj->diff( new DateTime() )->y : '-';
				} catch ( Exception $e ) {
					$age = '-';
				}

				$roster_output[ $roster_item->id ] = [
					'role'        => isset( $roster_item->role ) ? $roster_item->role : '',
					'number'      => isset( $roster_item->number ) ? $roster_item->number : '',
					'status'      => isset( $roster_item->status ) ? $roster_item->status : '',
					'type'        => isset( $roster_item->type ) ? $roster_item->type : '',
					'title'       => isset( $roster_item->title ) ? $roster_item->title : '',
					'photo'       => isset( $player_photos[ $roster_item->id ] ) ? $player_photos[ $roster_item->id ] : '',
					'name'        => $current_player->post_title,
					'age'         => $age,
					'age2'        => $current_player->_sl_date_of_birth,
					'link'        => 'publish' === $current_player->post_status ? get_permalink( $current_player ) : '',
					'nationality' => $current_player->_sl_nationality,
				];
			}
		}

		return $roster_output;
	}

	/**
	 * Helper function to prepare team staff roster.
	 *
	 * @param int  $team_id
	 * @param int  $season_id
	 *
	 * @since 0.1.0
	 * @return array
	 */
	public function tmpl_prepare_team_staff_roster( $team_id, $season_id ) {

		$roster_raw  = json_decode( get_post_meta( $team_id, '_sl_staff', true ) );
		$season_slug = 's:' . (int) $season_id;

		$roster = [];

		if ( null === $roster_raw || ! isset( $roster_raw->{$season_slug} ) || ! is_array( $roster_raw->{$season_slug} ) ) {
			return $roster;
		}

		foreach ( $roster_raw->{$season_slug} as $s ) {
			$roster[ $s->id ] = [
				'job'   => isset( $s->job ) ? $s->job : '',
				'type'  => isset( $s->type ) ? $s->type : '',
				'title' => isset( $s->title ) ? $s->title : '',
			];

			$roster[ $s->id ]['name']        = '';
			$roster[ $s->id ]['photo']       = '';
			$roster[ $s->id ]['nationality'] = [];
			$roster[ $s->id ]['age']         = '';
			$roster[ $s->id ]['age2']        = '';
		}

		$players_ids = array_filter( array_map( 'intval', array_keys( $roster ) ) );

		$players_query = get_posts(
			[
				'post_type'   => 'sl_staff',
				'post_status' => [ 'publish', 'sl-hidden' ],
				'include'     => $players_ids,
			]
		);

		foreach ( $players_query as $player ) {

			if ( isset( $roster[ $player->ID ] ) ) {

				try {
					$birth_date_obj = DateTime::createFromFormat( 'Y-m-d', $player->_sl_date_of_birth );
					$age            = $birth_date_obj ? $birth_date_obj->diff( new DateTime() )->y : '-';
				} catch ( Exception $e ) {
					$age = '-';
				}

				$roster[ $player->ID ]['name']        = $player->post_title;
				$roster[ $player->ID ]['photo']       = get_the_post_thumbnail_url( $player->ID );
				$roster[ $player->ID ]['nationality'] = $player->_sl_nationality;
				$roster[ $player->ID ]['age']         = $age;
				$roster[ $player->ID ]['age2']        = $player->_sl_date_of_birth;
			}
		}

		return $roster;
	}

	/**
	 * Helper function to prepare team staff roster.
	 *
	 * @param int  $team_id
	 * @param int  $season_id
	 *
	 * @since 0.5.14
	 * @return array
	 */
	public function tmpl_prepare_staff_team_roster( $team_id, $season_id ) {

		$roster_raw  = json_decode( get_post_meta( $team_id, '_sl_staff', true ) );
		$season_slug = 's:' . (int) $season_id;

		$roster = [];

		if ( null === $roster_raw || ! isset( $roster_raw->{$season_slug} ) || ! is_array( $roster_raw->{$season_slug} ) ) {
			return $roster;
		}

		foreach ( $roster_raw->{$season_slug} as $s ) {
			$roster[ $s->id ] = [
				'job'   => isset( $s->job ) ? $s->job : '',
				'type'  => isset( $s->type ) ? $s->type : '',
				'title' => isset( $s->title ) ? $s->title : '',
			];

			$roster[ $s->id ]['name']        = '';
			$roster[ $s->id ]['photo']       = '';
			$roster[ $s->id ]['nationality'] = [];
			$roster[ $s->id ]['age']         = '';
			$roster[ $s->id ]['age2']        = '';
		}

		$players_ids = array_filter( array_map( 'intval', array_keys( $roster ) ) );

		$players_query = get_posts(
			[
				'post_type'   => 'sl_staff',
				'post_status' => [ 'publish', 'sl-hidden' ],
				'include'     => $players_ids,
			]
		);

		foreach ( $players_query as $player ) {

			if ( isset( $roster[ $player->ID ] ) ) {

				try {
					$birth_date_obj = DateTime::createFromFormat( 'Y-m-d', $player->_sl_date_of_birth );
					$age            = $birth_date_obj ? $birth_date_obj->diff( new DateTime() )->y : '-';
				} catch ( Exception $e ) {
					$age = '-';
				}

				$roster[ $player->ID ]['name']        = $player->post_title;
				$roster[ $player->ID ]['photo']       = get_the_post_thumbnail_url( $player->ID );
				$roster[ $player->ID ]['nationality'] = $player->_sl_nationality;
				$roster[ $player->ID ]['age']         = $age;
				$roster[ $player->ID ]['age2']        = $player->_sl_date_of_birth;
			}
		}

		return $roster;
	}

	/**
	 * Get teams players for selected season.
	 *
	 * @param array $args
	 *
	 * @return array $output_data
	 * @since 0.5.3
	 */
	public function get_team_season_players( $args, $output = '' ) {

		$output_data = [];

		// Prepare data
		$team_id   = (int) $args['team_id'];
		$season_id = (int) $args['season_id'];

		// Check season id assigned
		if ( ! $season_id || ! $team_id ) {
			return $output_data;
		}

		// Get team squad meta (for all seasons)
		$squad_all = json_decode( get_post_meta( $team_id, '_sl_roster', true ) );

		if ( empty( $squad_all ) ) {
			return $output_data;
		}

		if ( ! empty( $squad_all->{'s:' . $season_id} ) ) {
			$output_data = $squad_all->{'s:' . $season_id};

			$output_data = wp_list_filter( $output_data, [ 'type' => 'player' ] );

			if ( 'short' === $output ) {
				return $output_data;
			}

			foreach ( $output_data as $player ) {

				$player_obj = $this->plugin->player->get_player( $player->id );

				$player->name        = $player_obj->name;
				$player->nationality = is_array( $player_obj->nationality ) ? implode( ',', $player_obj->nationality ) : '';
			}
		}

		return $output_data;
	}

	/**
	 * Get teams staff for selected season.
	 *
	 * @param array $args
	 *
	 * @return array $output_data
	 * @since 0.5.14
	 */
	public function get_team_season_staff( $args ) {

		$output_data = [];

		// Prepare data
		$team_id   = (int) $args['team_id'];
		$season_id = (int) $args['season_id'];

		// Check season id assigned
		if ( ! $season_id || ! $team_id ) {
			return $output_data;
		}

		// Get team squad meta (for all seasons)
		$squad_all = json_decode( get_post_meta( $team_id, '_sl_staff', true ) );

		if ( empty( $squad_all ) ) {
			return $output_data;
		}

		if ( ! empty( $squad_all->{'s:' . $season_id} ) ) {
			$output_data = $squad_all->{'s:' . $season_id};

			$output_data = wp_list_filter( $output_data, [ 'type' => 'staff' ] );

			foreach ( $output_data as $staff ) {

				$staff_post = get_post( $staff->id );

				$staff->name        = $staff_post->post_title;
				$staff->nationality = is_array( $staff_post->nationality ) ? implode( ',', $staff_post->nationality ) : '';
			}
		}

		return empty( $output_data ) ? [] : array_values( $output_data );
	}

	/**
	 * Get team color.
	 *
	 * @param int  $team_id
	 * @param bool $is_home
	 *
	 * @return string $output_data
	 * @since 0.5.3
	 */
	public function get_team_color( $team_id, $is_home = true ) {

		$color = get_post_meta( $team_id, '_sl_main_color', true );

		if ( empty( $color ) ) {
			$color = $is_home ? '#0085ba' : '#dc3545';
		}

		return $color;
	}

	/**
	 * Helper function, returns national Teams map with id and title
	 *
	 * @since 0.10.2
	 * @return array $output_data - Array of teams data (id => title)
	 */
	public function get_national_team_options() {

		static $options = null;

		if ( null === $options ) {
			global $wpdb;

			$clubs = $wpdb->get_results(
				"
				SELECT m.post_id, p.post_title
				FROM $wpdb->postmeta m
				LEFT JOIN $wpdb->posts p ON m.post_id = p.ID
				WHERE m.meta_key = '_sl_is_national_team' AND m.meta_value = 'yes'
				"
			);

			foreach ( $clubs as $club ) {
				$options[ $club->post_id ] = $club->post_title;
			}
		}

		return $options;
	}

	/**
	 * Get Post ID by External id
	 *
	 * @param $external_id
	 *
	 * @return string|null
	 * @since 0.10.2
	 */
	public function get_team_id_by_external_id( $external_id ) {

		global $wpdb;

		return $wpdb->get_var(
			$wpdb->prepare(
				"
				SELECT post_id
				FROM $wpdb->postmeta
				WHERE meta_key = '_sl_team_external_id' AND meta_value = %s
				",
				$external_id
			)
		);
	}

	/**
	 * Get squad seasons ids
	 *
	 * @param int $club_id
	 *
	 * @return array $output_data
	 * @since 0.11.0
	 */
	public function get_team_squad_season_ids( $club_id ) {

		// Get squad data
		$squad = json_decode( get_post_meta( $club_id, '_sl_roster', true ) );

		if ( empty( $squad ) ) {
			return [];
		}

		$squad_seasons = [];

		foreach ( $squad as $squad_slug => $squad_data ) {
			if ( empty( $squad_data ) ) {
				continue;
			}

			$squad_seasons[] = str_replace( 's:', '', $squad_slug );
		}

		return $squad_seasons ? : [];
	}

	/**
	 * Helper function, returns clubs map with id and title
	 *
	 * @since 0.12.1
	 * @return array $output_data - Array of clubs data (id => title)
	 */
	public function get_root_team_options() {

		global $wpdb;

		$root_ids = $wpdb->get_col(
			"
			SELECT post_id
			FROM $wpdb->postmeta
			WHERE meta_key = '_sl_subteams' AND meta_value = 'root'
			"
		);

		$options = [];

		foreach ( $this->get_team_options() as $team_id => $team_title ) {
			if ( in_array( (string) $team_id, $root_ids, true ) ) {
				$options[ $team_id ] = $team_title;
			}
		}

		return $options;
	}

	/**
	 * Get subteam ids
	 *
	 * @param int $team_id
	 * @param bool $array_output
	 *
	 * @return string|int|array
	 * @since 0.12.1
	 */
	public function get_subteam_ids( $team_id, $array_output = false ) {

		if ( 'summary' === get_post_meta( $team_id, '_sl_root_type', true ) ) {
			$subteam_list = get_post_meta( $team_id, '_sl_subteam_list', true );

			if ( ! empty( $subteam_list ) && is_array( $subteam_list ) ) {
				$team_ids = [];

				foreach ( $subteam_list as $subteam_item ) {
					$team_ids[] = $subteam_item['subteam'];
				}

				$output = $array_output ? $team_ids : implode( ',', $team_ids );
			}
		}

		return empty( $output ) ? $team_id : $output;
	}

	/**
	 * Get team country
	 *
	 * @param int $team_id
	 *
	 * @return string
	 */
	public function get_team_country( int $team_id ): string {

		static $options = null;

		if ( null === $options ) {
			global $wpdb;

			$team_countries = $wpdb->get_results(
				"
				SELECT post_id, meta_value as country
				FROM $wpdb->postmeta
				WHERE meta_key = '_sl_nationality' AND meta_value != ''
				",
				OBJECT_K
			);

			foreach ( $team_countries as $team_country ) {
				$options[ $team_country->post_id ] = $team_country->country;
			}
		}

		return $options[ $team_id ] ?? '';
	}
}
