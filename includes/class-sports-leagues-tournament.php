<?php
/**
 * Sports Leagues :: Tournament.
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Tournament {

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 * @since  0.1.0
	 */
	protected $plugin = null;

	/**
	 * Titles of the stages / rounds / groups the last save_stages() kept because they have games.
	 *
	 * @var array
	 * @since 0.15.0
	 */
	protected $refused_deletes = [];

	/**
	 * Stages whose Type the last save_stages() changed, and what their games did.
	 *
	 * @var array [ [ title, type, moved, kept ] ]
	 * @since 0.15.0
	 */
	protected $stage_type_changes = [];

	/**
	 * Constructor.
	 * Register Custom Post Types.
	 *
	 * @param  Sports_Leagues $plugin Main plugin object.
	 *
	 * @since  0.1.0
	 */
	public function __construct( $plugin ) {

		// Assign main plugin class
		$this->plugin = $plugin;

		// Register CPT
		$this->register_post_type( $plugin );

		// Bump Hooks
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
		$permalink_slug      = empty( $permalink_structure['tournament'] ) ? 'tournament' : $permalink_structure['tournament'];

		$labels = [
			'name'                  => _x( 'Tournaments', 'Post type general name', 'sports-leagues' ),
			'singular_name'         => _x( 'Tournament', 'Post type singular name', 'sports-leagues' ),
			'menu_name'             => _x( 'Tournaments', 'Admin Menu text', 'sports-leagues' ),
			'name_admin_bar'        => _x( 'Tournament', 'Add New on Toolbar', 'sports-leagues' ),
			'add_new'               => __( 'New Tournament', 'sports-leagues' ),
			'add_new_item'          => __( 'Add New Tournament', 'sports-leagues' ),
			'new_item'              => __( 'New Tournament', 'sports-leagues' ),
			'edit_item'             => __( 'Edit Tournament', 'sports-leagues' ),
			'view_item'             => __( 'View Tournament', 'sports-leagues' ),
			'all_items'             => __( 'Tournaments', 'sports-leagues' ),
			'search_items'          => __( 'Search Tournaments', 'sports-leagues' ),
			'not_found'             => __( 'No Tournaments found.', 'sports-leagues' ),
			'not_found_in_trash'    => __( 'No Tournaments found in Trash.', 'sports-leagues' ),
			'featured_image'        => __( 'Tournament logo', 'sports-leagues' ),
			'set_featured_image'    => __( 'Set logo', 'sports-leagues' ),
			'remove_featured_image' => __( 'Remove logo', 'sports-leagues' ),
			'use_featured_image'    => __( 'Use as Tournament logo', 'sports-leagues' ),
		];

		$args = [
			'labels'             => $labels,
			'public'             => true,
			'publicly_queryable' => true,
			'show_ui'            => true,
			'show_in_menu'       => 'edit.php?post_type=sl_tournament',
			'query_var'          => true,
			'capability_type'    => 'post',
			'has_archive'        => 'yes' === Sports_Leagues_Options::get_value( 'post_type_archives__tournament' ),
			'hierarchical'       => true,
			'show_in_rest'       => true,
			'rest_base'          => 'sl_tournaments',
			'rewrite'            => [ 'slug' => $permalink_slug ],
			'supports'           => [ 'thumbnail', 'comments' ],
			'taxonomies'         => [ 'sl_league', 'sl_season' ],
		];

		$capabilities = Sports_Leagues::get_admin_only_capabilities();
		if ( ! empty( $capabilities ) ) {
			$args['capabilities'] = $capabilities;
		}

		register_post_type( 'sl_tournament', $args );
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since  0.1.0
	 */
	public function hooks() {

		// Tournament editor (0.15.0 5b.4b): one Vue page under the title, saved with the post form.
		add_action( 'edit_form_after_title', [ $this, 'render_editor' ] );
		add_filter( 'get_user_option_screen_layout_sl_tournament', [ $this, 'editor_screen_layout' ] );
		add_filter( 'admin_body_class', [ $this, 'editor_body_class' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'load_data_to_script' ] );

		// A stage is edited inside its root tournament's editor.
		add_action( 'load-post.php', [ $this, 'redirect_stage_edit' ] );

		add_action( 'save_post_sl_tournament', [ $this, 'save_metabox' ], 10, 2 );

		// Modifies columns in Admin tables
		add_action( 'manage_sl_tournament_posts_custom_column', [ $this, 'columns_display' ], 10, 2 );
		add_filter( 'manage_edit-sl_tournament_columns', [ $this, 'columns' ] );

		add_action( 'rest_api_init', [ $this, 'add_rest_routes' ] );

		// Remove taxonomy metaboxes
		add_action( 'add_meta_boxes_sl_tournament', [ $this, 'remove_term_metaboxes' ], 10, 1 );

		// Render Custom Content below
		add_action(
			'sports-leagues/tmpl-tournament-stage/after_wrapper',
			function ( $stage_id ) {

				$content_below = get_post_meta( $stage_id, '_sl_bottom_content', true );

				if ( trim( $content_below ) ) {
					echo '<div class="anwp-b-wrap mt-4">' . do_shortcode( $content_below ) . '</div>';
				}
			}
		);

		// Admin Table filters
		add_filter( 'disable_months_dropdown', [ $this, 'disable_months_dropdown' ], 10, 2 );
		add_action( 'restrict_manage_posts', [ $this, 'add_more_filters' ] );
		add_filter( 'pre_get_posts', [ $this, 'handle_custom_filter' ] );

		add_action( 'before_delete_post', [ $this, 'remove_stages' ], 10, 2 );

		// Clone Tournament
		add_filter( 'page_row_actions', [ $this, 'modify_quick_actions' ], 10, 2 );
		add_action( 'wp_ajax_sl_clone_tournament', [ $this, 'process_clone_tournament' ] );
		add_action( 'admin_footer-edit.php', [ $this, 'include_admin_clone_tournament_modaal' ], 99 );
	}

	/**
	 * Filters the array of row action links on the Pages list table.
	 *
	 * @param array $actions
	 * @param WP_Post $post
	 *
	 * @return array
	 * @since 0.12.4
	 */
	public function modify_quick_actions( $actions, $post ) {

		if ( 'sl_tournament' === $post->post_type && current_user_can( 'edit_post', $post->ID ) ) {
			$actions['clone-tournament'] = '<a data-tournament-id="' . absint( $post->ID ) . '" class="anwp-sl-tournament-clone-action" href="#">' . esc_html__( 'Clone', 'sports-leagues' ) . '</a>';
		}

		return $actions;
	}

	/**
	 * Add modal to clone tournament.
	 *
	 * @since 0.12.4
	 * @since 0.15.0 A native <dialog> (Modaal removed), opened by sl-admin.js with showModal().
	 */
	public function include_admin_clone_tournament_modaal() {

		// Load styles and scripts (limit to tournament page)
		$current_screen = get_current_screen();

		if ( ! empty( $current_screen->id ) && 'edit-sl_tournament' === $current_screen->id ) {
			?>
			<dialog id="anwp-sl-tournament-clone-modaal" class="anwp-sl-dialog" aria-labelledby="anwp-sl-tournament-clone-modaal__title">
				<div class="anwp-sl-dialog__header">
					<h3 id="anwp-sl-tournament-clone-modaal__title" style="margin: 0"><?php echo esc_html__( 'Clone Tournament', 'sports-leagues' ); ?></h3>
				</div>
				<div class="anwp-sl-dialog__content">
					<table class="form-table" role="presentation">
						<tr>
							<th scope="row"><label for="anwp-sl-clone-season-id"><?php echo esc_html__( 'Season', 'sports-leagues' ); ?></label></th>
							<td>
								<select id="anwp-sl-clone-season-id">
									<?php foreach ( sports_leagues()->season->get_season_options() as $season_id => $season_title ) : ?>
										<option value="<?php echo esc_attr( $season_id ); ?>"><?php echo esc_html( $season_title ); ?></option>
									<?php endforeach; ?>
								</select>
							</td>
						</tr>
					</table>
				</div>
				<div class="anwp-sl-dialog__footer">
					<span class="spinner"></span>
					<button type="button" id="anwp-sl-tournament-clone-modaal__cancel" class="button"><?php echo esc_html__( 'Close', 'sports-leagues' ); ?></button>
					<button type="button" id="anwp-sl-tournament-clone-modaal__clone" class="button button-primary"><?php echo esc_html__( 'Clone', 'sports-leagues' ); ?></button>
				</div>
			</dialog>
			<?php
		}
	}

	/**
	 * Handle clone tournament action.
	 *
	 * @since 0.12.4
	 */
	public function process_clone_tournament() {

		// Check if our nonce is set.
		if ( ! isset( $_POST['nonce'] ) ) {
			wp_send_json_error( 'Error : Unauthorized action' );
		}

		// Verify that the nonce is valid.
		if ( ! wp_verify_nonce( $_POST['nonce'], 'ajax_anwpsl_nonce' ) ) {
			wp_send_json_error( 'Error : Unauthorized action' );
		}

		$tournament_id = isset( $_POST['tournament_id'] ) ? absint( $_POST['tournament_id'] ) : 0;
		$season_id     = isset( $_POST['season_id'] ) ? absint( $_POST['season_id'] ) : 0;

		if ( ! $tournament_id || ! $season_id || ! current_user_can( 'edit_post', $tournament_id ) ) {
			wp_send_json_error( 'Error : Invalid Data' );
		}

		$cloned_id = wp_insert_post(
			[
				'post_type'   => 'sl_tournament',
				'post_status' => 'publish',
			]
		);

		if ( $cloned_id ) {
			$tournament_obj = sports_leagues()->tournament->get_tournament( $tournament_id );

			$meta_fields_to_clone = [
				'_sl_subtitle',
				'_sl_date_from',
				'_sl_date_to',
				'_sl_logo_small_id',
				'_sl_logo_small',
				'_thumbnail_id',
			];

			/**
			 * Filter Tournament Data to clone
			 *
			 * @param array $meta_fields_to_clone Clone data
			 * @param int   $tournament_id        Tournament ID
			 * @param int   $cloned_id            New Cloned Tournament ID
			 *
			 * @since 0.12.4
			 */
			$meta_fields_to_clone = apply_filters( 'sports-leagues/tournament/fields_to_clone', $meta_fields_to_clone, $tournament_id, $cloned_id );

			foreach ( $meta_fields_to_clone as $meta_key ) {

				$meta_value = get_post_meta( $tournament_id, $meta_key, true );

				if ( '' !== $meta_value ) {
					update_post_meta( $cloned_id, $meta_key, wp_slash( $meta_value ) );
				}
			}

			/*
			|--------------------------------------------------------------------
			| League
			|--------------------------------------------------------------------
			*/
			if ( ! empty( $tournament_obj->league_id ) ) {
				wp_set_object_terms( $cloned_id, $tournament_obj->league_id, 'sl_league' );
			}

			/*
			|--------------------------------------------------------------------
			| Season
			|--------------------------------------------------------------------
			*/
			wp_set_object_terms( $cloned_id, $season_id, 'sl_season' );

			/*
			|--------------------------------------------------------------------
			| Generate Post Title
			|--------------------------------------------------------------------
			*/
			wp_update_post(
				[
					'ID'         => $cloned_id,
					'post_title' => $tournament_obj->league_text . ' ' . get_term( $season_id, 'sl_season' )->name,
				]
			);

			update_post_meta( $cloned_id, '_sl_cloned', $tournament_id );

			/*
			|--------------------------------------------------------------------
			| Clone Stages
			|--------------------------------------------------------------------
			*/
			foreach ( $tournament_obj->stages as $stage ) {
				$cloned_stage_id = wp_insert_post(
					[
						'post_type'   => 'sl_tournament',
						'post_status' => 'publish',
						'post_title'  => sanitize_text_field( $stage->title ),
						'post_parent' => $cloned_id,
						'menu_order'  => $stage->order,
					]
				);

				if ( $cloned_stage_id ) {

					$stage_meta_fields_to_clone = [
						'_sl_stage_status',
						'_sl_stage_system',
						'_sl_next_id_group',
						'_sl_next_id_round',
						'_sl_rounds',
						'_sl_groups',
						'_sl_bottom_content',
					];

					/**
					 * Filter Tournament Stage Data to clone
					 *
					 * @param array $stage_meta_fields_to_clone Clone data
					 * @param int   $stage_id                   Standing ID
					 * @param int   $cloned_stage_id            New Cloned Standing ID
					 *
					 * @since 0.12.4
					 */
					$stage_meta_fields_to_clone = apply_filters( 'sports-leagues/tournament-stage/fields_to_clone', $stage_meta_fields_to_clone, $stage->id, $cloned_stage_id );

					foreach ( $stage_meta_fields_to_clone as $meta_key ) {

						$meta_value = get_post_meta( $stage->id, $meta_key, true );

						if ( '' !== $meta_value ) {
							update_post_meta( $cloned_stage_id, $meta_key, wp_slash( $meta_value ) );
						}
					}

					update_post_meta( $cloned_stage_id, '_sl_cloned', $stage->id );
				}
			}
		}

		wp_send_json_success( [ 'link' => admin_url( 'post.php?post=' . intval( $cloned_id ) . '&action=edit' ) ] );
	}

	/**
	 * Fires before removing a post.
	 *
	 * @param int     $post_ID Post ID.
	 * @param WP_Post $post
	 *
	 * @since 0.1.0
	 */
	public function remove_stages( $post_ID, $post ) {
		if ( 'sl_tournament' === $post->post_type && ! $post->post_parent ) {

			$posts_to_delete = get_posts(
				[
					'post_type'      => 'sl_tournament',
					'posts_per_page' => - 1,
					'post_parent'    => $post_ID,
					'post_status'    => [ 'publish', 'sl-hidden' ],
				]
			);

			if ( ! empty( $posts_to_delete ) && is_array( $posts_to_delete ) ) {
				foreach ( $posts_to_delete as $post_to_delete ) {
					if ( $post_to_delete->ID && $post_ID === $post_to_delete->post_parent && 'sl_tournament' === $post_to_delete->post_type ) {
						wp_delete_post( $post_to_delete->ID, true );
					}
				}
			}
		}
	}

	/**
	 * Filters whether to remove the 'Months' drop-down from the post list table.
	 *
	 * @param bool   $disable   Whether to disable the drop-down. Default false.
	 * @param string $post_type The post type.
	 *
	 * @return bool
	 */
	public function disable_months_dropdown( $disable, $post_type ) {

		return 'sl_tournament' === $post_type ? true : $disable;
	}

	/**
	 * Fires before the Filter button on the Posts and Pages list tables.
	 *
	 * The Filter button allows sorting by date and/or category on the
	 * Posts list table, and sorting by date on the Pages list table.
	 *
	 * @param string $post_type The post type slug.
	 */
	public function add_more_filters( $post_type ) {

		if ( 'sl_tournament' === $post_type ) {

			ob_start();

			/*
			|--------------------------------------------------------------------
			| Filter By League
			|--------------------------------------------------------------------
			*/
			$leagues = get_terms(
				[
					'taxonomy'   => 'sl_league',
					'hide_empty' => false,
				]
			);

			if ( ! is_wp_error( $leagues ) && ! empty( $leagues ) ) {
				// phpcs:ignore WordPress.Security.NonceVerification
				$current_league_filter = empty( $_GET['_sl_current_league'] ) ? '' : absint( $_GET['_sl_current_league'] );
				?>

				<select name='_sl_current_league' id='anwp_league_filter' class='postform'>
					<option value=''><?php echo esc_html__( 'All Leagues', 'sports-leagues' ); ?></option>
					<?php foreach ( $leagues as $league ) : ?>
						<option value="<?php echo esc_attr( $league->term_id ); ?>" <?php selected( $league->term_id, $current_league_filter ); ?>>
							- <?php echo esc_html( $league->name ); ?>
						</option>
					<?php endforeach; ?>
				</select>
				<?php
			}

			/*
			|--------------------------------------------------------------------
			| Filter By Season
			|--------------------------------------------------------------------
			*/
			$seasons = get_terms(
				[
					'taxonomy'   => 'sl_season',
					'hide_empty' => false,
				]
			);

			if ( ! is_wp_error( $seasons ) && ! empty( $seasons ) ) {
				// phpcs:ignore WordPress.Security.NonceVerification
				$current_season_filter = empty( $_GET['_sl_current_season'] ) ? '' : absint( $_GET['_sl_current_season'] );
				?>

				<select name='_sl_current_season' id='anwp_season_filter' class='postform'>
					<option value=''><?php echo esc_html__( 'All Seasons', 'sports-leagues' ); ?></option>
					<?php foreach ( $seasons as $season ) : ?>
						<option value="<?php echo esc_attr( $season->term_id ); ?>" <?php selected( $season->term_id, $current_season_filter ); ?>>
							- <?php echo esc_html( $season->name ); ?>
						</option>
					<?php endforeach; ?>
				</select>
				<?php
			}

			// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			echo ob_get_clean();
		}
	}

	/**
	 * Handle custom filter.
	 *
	 * @param WP_Query $query
	 */
	public function handle_custom_filter( $query ) {
		global $post_type, $pagenow;

		// Check main query in admin
		if ( ! is_admin() || ! $query->is_main_query() ) {
			return;
		}

		if ( 'edit.php' !== $pagenow || 'sl_tournament' !== $post_type ) {
			return;
		}

		// phpcs:ignore WordPress.Security.NonceVerification
		$trash_page = isset( $_GET['post_status'] ) && 'trash' === $_GET['post_status'];

		// Show only parents
		if ( ! $trash_page ) {
			$query->set( 'post_parent', 0 );
		}

		// Prepare Taxonomy filter
		$tax_query = [];

		/*
		|--------------------------------------------------------------------
		| Filter By Season
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_season = empty( $_GET['_sl_current_season'] ) ? '' : intval( $_GET['_sl_current_season'] );

		if ( $filter_by_season ) {
			$tax_query[] =
				[
					'taxonomy' => 'sl_season',
					'terms'    => $filter_by_season,
				];
		}

		/*
		|--------------------------------------------------------------------
		| Filter By League
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_league = empty( $_GET['_sl_current_league'] ) ? '' : intval( $_GET['_sl_current_league'] );

		if ( $filter_by_league ) {
			$tax_query[] =
				[
					'taxonomy' => 'sl_league',
					'terms'    => $filter_by_league,
				];
		}

		/*
		|--------------------------------------------------------------------
		| Join All values to main query
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $tax_query ) ) {
			$query->set(
				'tax_query',
				[
					array_merge( [ 'relation' => 'AND' ], $tax_query ),
				]
			);
		}
	}

	/**
	 * Remove term metaboxes.
	 *
	 * @since 0.1.0
	 */
	public function remove_term_metaboxes() {
		remove_meta_box( 'tagsdiv-sl_league', 'sl_tournament', 'side' );
		remove_meta_box( 'tagsdiv-sl_season', 'sl_tournament', 'side' );

		$post = get_post();

		if ( isset( $post->post_parent ) && 0 === $post->post_parent ) {
			remove_meta_box( 'submitdiv', 'sl_tournament', 'side' );
		}
	}

	/**
	 * Register REST routes.
	 *
	 * @since 0.1.0
	 */
	public function add_rest_routes() {
		// Register route to get groups
		register_rest_route(
			'sports-leagues',
			'/get-tournament-groups/(?P<id>\d+)',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'get_tournament_groups' ],
				'permission_callback' => function () {
					return current_user_can( 'edit_others_pages' );
				},
			]
		);

		register_rest_route(
			'sports-leagues/v1',
			'/get-tournaments/',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'get_tournaments' ],
				'permission_callback' => function () {
					return current_user_can( 'edit_others_pages' );
				},
			]
		);
	}

	/**
	 * The root tournament being edited on this screen (post.php / post-new.php), or null.
	 *
	 * A stage's edit screen is redirected to its root (redirect_stage_edit()), so a stage never gets the editor.
	 *
	 * @since 0.15.0
	 * @return WP_Post|null
	 */
	private function get_editor_post() {

		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;

		if ( ! $screen || 'post' !== $screen->base || 'sl_tournament' !== $screen->post_type ) {
			return null;
		}

		$post = get_post();

		return ( $post instanceof WP_Post && 'sl_tournament' === $post->post_type && 0 === absint( $post->post_parent ) ) ? $post : null;
	}

	/**
	 * Tournament editor screen: one column, so the editor spans the page (0.15.0 5b.4b).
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
	 * Tournament editor screen: hide WP's own boxes from the first paint, not only once the editor mounted.
	 *
	 * Same classes as the team editor, which owns the shared styles.
	 *
	 * @param string $classes Space-separated admin body classes.
	 *
	 * @since 0.15.0
	 * @return string
	 */
	public function editor_body_class( $classes ) {

		if ( $this->get_editor_post() ) {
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

		if ( ! in_array( $hook_suffix, [ 'post.php', 'post-new.php' ], true ) ) {
			return;
		}

		$post = $this->get_editor_post();

		if ( ! $post ) {
			return;
		}

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only: which stage tab to open.
		$open_stage_id = isset( $_GET['sl_stage'] ) && is_scalar( $_GET['sl_stage'] ) ? absint( $_GET['sl_stage'] ) : 0;

		/*
		 * No WP autosave here. The CPT has no title support, so there is no `#title`: once TinyMCE is on
		 * the screen (page text), autosave.js compares '' with the saved title, sees a change on every
		 * heartbeat, stores an empty-title autosave ("There is an autosave of this post…") and makes
		 * post.js ask "Leave site?" on every leave. The editor tracks its own unsaved state.
		 */
		wp_dequeue_script( 'autosave' );

		// JSON, not wp_localize_script(): it keeps booleans and numbers.
		wp_add_inline_script( 'sl_admin', 'window._slTournament = ' . wp_json_encode( $this->get_editor_payload( $post, $open_stage_id ) ) . ';', 'before' );
	}

	/**
	 * Render the tournament editor under the title: the Vue app root.
	 *
	 * @param WP_Post $post The post object.
	 *
	 * @since 0.15.0
	 */
	public function render_editor( $post ) {

		if ( 'sl_tournament' !== $post->post_type || absint( $post->post_parent ) ) {
			return;
		}

		wp_nonce_field( 'anwp_save_metabox_' . $post->ID, 'anwp_metabox_nonce' );
		?>
		<div id="sl-app-tournament" class="sl-te-app"><div class="sl-te-loading"><span class="spinner is-active"></span></div></div>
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
	 * The tournament editor's payload (`window._slTournament`) for a root tournament.
	 *
	 * Rounds carry their groups nested, as the editor posts them back. Counts come from one
	 * GROUP BY (get_stage_game_counts()), standings from one query; both meta forms of
	 * `_sl_rounds` / `_sl_groups` are read (read_stage_list()).
	 *
	 * @param WP_Post $post          Root tournament.
	 * @param int     $open_stage_id Stage to open first (`&sl_stage=`); 0 or not a stage of this root = none.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public function get_editor_payload( WP_Post $post, int $open_stage_id = 0 ): array {

		$tournament_obj = $this->get_tournament( $post->ID );
		$stages         = [];
		$stage_titles   = [];

		if ( ! empty( $tournament_obj->stages ) && is_array( $tournament_obj->stages ) ) {
			foreach ( $tournament_obj->stages as $stage ) {
				$stage_titles[ absint( $stage->id ) ] = $stage->title;
			}
		}

		$stage_ids = array_keys( $stage_titles );

		$game_counts = $this->get_stage_game_counts( $post->ID );
		$standings   = $this->get_stage_standing_ids( $stage_ids );

		foreach ( $stage_ids as $stage_id ) {

			$stage_rounds = [];

			foreach ( $this->read_stage_list( $stage_id, '_sl_rounds' ) as $stage_round ) {
				$round_id = isset( $stage_round['id'] ) && is_numeric( $stage_round['id'] ) ? (int) $stage_round['id'] : 0;

				$stage_round['gameCount'] = $game_counts['rounds'][ $stage_id ][ $round_id ] ?? 0;
				$stage_round['groups']    = [];

				$stage_rounds[ $round_id ] = $stage_round;
			}

			foreach ( $this->read_stage_list( $stage_id, '_sl_groups' ) as $stage_group ) {
				$group_id = isset( $stage_group['id'] ) && is_numeric( $stage_group['id'] ) ? (int) $stage_group['id'] : 0;
				$round_id = isset( $stage_group['round'] ) && is_numeric( $stage_group['round'] ) ? (int) $stage_group['round'] : 0;

				if ( ! isset( $stage_rounds[ $round_id ] ) ) {
					continue;
				}

				$stage_group['gameCount']  = $game_counts['groups'][ $stage_id ][ $group_id ] ?? 0;
				$stage_group['standingId'] = $standings[ $stage_id ][ $group_id ] ?? 0;

				// Raw title (the post is cached by get_stage_standing_ids()): the group footer link and the delete confirm name it.
				$stage_group['standingTitle'] = $stage_group['standingId'] ? (string) get_post_field( 'post_title', $stage_group['standingId'], 'raw' ) : '';

				$stage_rounds[ $round_id ]['groups'][] = $stage_group;
			}

			$stage_data = [
				'stageTitle'  => $stage_titles[ $stage_id ],
				'stageId'     => $stage_id,
				'stageStatus' => get_post_meta( $stage_id, '_sl_stage_status', true ),
				// No stored format (stages an API import created) = Groups, as the editor draws it; the next save stores it.
				'stageSystem' => 'knockout' === get_post_meta( $stage_id, '_sl_stage_system', true ) ? 'knockout' : 'group',
				'nextIdGroup' => absint( get_post_meta( $stage_id, '_sl_next_id_group', true ) ),
				'nextIdRound' => absint( get_post_meta( $stage_id, '_sl_next_id_round', true ) ),
				'rounds'      => array_values( $stage_rounds ),
				'pageText'    => (string) get_post_meta( $stage_id, '_sl_bottom_content', true ),
				'gameCount'   => $game_counts['stages'][ $stage_id ] ?? 0,
			];

			/**
			 * Filter one stage of the tournament editor payload.
			 *
			 * @param array $stage_data Stage: rounds are arrays with nested `groups`.
			 *
			 * @since 0.12.0
			 */
			$stages[] = apply_filters( 'sports-leagues/tournament/stage-admin-app-data', $stage_data );
		}

		$teams = [];

		foreach ( $this->plugin->team->get_team_objects() as $team ) {
			$teams[ $team->id ] = [
				'id'    => $team->id,
				'title' => $team->title,
				'logo'  => $team->logo,
				// Code, else abbreviation ( '' = none ): the bracket names a matchup's teams by it ( "DEN / BUF" ).
				'code'  => Sports_Leagues_Game_Header::has_team_code( $team ) ? Sports_Leagues_Game_Header::get_team_short_label( $team ) : '',
			];
		}

		$logo_id  = absint( get_post_thumbnail_id( $post ) );
		$is_new   = 'auto-draft' === $post->post_status;
		$is_shown = 'publish' === $post->post_status;

		// "View Stage": a published stage's page.
		$stage_urls = [];

		foreach ( $stage_ids as $stage_id ) {
			$stage_urls[ $stage_id ] = 'publish' === get_post_status( $stage_id ) ? get_permalink( $stage_id ) : '';
		}

		$tournament_data = [
			'tournamentId'    => $post->ID,
			'tournamentTitle' => $post->post_title,
			'isNew'           => $is_new,
			'viewUrl'         => $is_shown ? get_permalink( $post ) : '',
			'trashUrl'        => $is_new ? '' : wp_specialchars_decode( (string) get_delete_post_link( $post->ID ) ), // The link comes HTML-escaped (&amp;).
			'subtitle'        => get_post_meta( $post->ID, '_sl_subtitle', true ),
			'dateFrom'        => get_post_meta( $post->ID, '_sl_date_from', true ),
			'dateTo'          => get_post_meta( $post->ID, '_sl_date_to', true ),
			'logoId'          => $logo_id,
			'logo'            => $logo_id ? (string) wp_get_attachment_image_url( $logo_id, 'medium' ) : '',
			'logoSmall'       => (string) get_post_meta( $post->ID, '_sl_logo_small', true ),
			'logoSmallId'     => absint( get_post_meta( $post->ID, '_sl_logo_small_id', true ) ),
			'seasonId'        => isset( $tournament_obj->season_id ) ? $tournament_obj->season_id : '',
			'leagueId'        => isset( $tournament_obj->league_id ) ? $tournament_obj->league_id : '',
			'leaguesList'     => $this->plugin->league->get_leagues_list(),
			'seasonsList'     => $this->plugin->season->get_seasons_list(),
			'teams'           => $teams,
			'stages'          => $stages,
			'stageUrls'       => $stage_urls,
			'openStageId'     => in_array( $open_stage_id, $stage_ids, true ) ? $open_stage_id : 0,
			'isPremium'       => false,
			'adminUrls'       => [
				'gamesList'   => admin_url( 'edit.php?post_type=sl_game' ),
				'standingNew' => admin_url( 'post-new.php?post_type=sl_standing' ),
				'postEdit'    => admin_url( 'post.php?action=edit&post=' ),
				'leagues'     => admin_url( 'edit-tags.php?taxonomy=sl_league&post_type=sl_tournament' ),
				'seasons'     => admin_url( 'edit-tags.php?taxonomy=sl_season&post_type=sl_tournament' ),
			],
		];

		/**
		 * Filter the tournament editor payload. Premium adds `isPremium` + root `conferences`.
		 *
		 * @param array   $tournament_data Payload.
		 * @param WP_Post $post            Root tournament.
		 *
		 * @since 0.15.0
		 */
		return apply_filters( 'sports-leagues/tournament/admin-app-data', $tournament_data, $post );
	}

	/**
	 * Standing per stage group, from one query.
	 *
	 * @param array $stage_ids Stage post IDs.
	 *
	 * @since 0.15.0
	 * @return array [ stage id => [ group id => standing id ] ] - the oldest standing when a group has several.
	 */
	public function get_stage_standing_ids( array $stage_ids ): array {

		$standings = [];

		foreach ( $this->plugin->standing->get_group_standing_ids( $stage_ids ) as $stage_id => $groups ) {
			foreach ( $groups as $group_id => $standing_ids ) {
				$standings[ $stage_id ][ $group_id ] = $standing_ids[0];
			}
		}

		return $standings;
	}

	/**
	 * Where a stage's edit screen goes: its root tournament's editor, that stage open.
	 *
	 * @param int $post_id Post ID from post.php.
	 *
	 * @since 0.15.0
	 * @return string Root editor URL, '' when the post isn't a stage.
	 */
	public function get_stage_edit_redirect( int $post_id ): string {
		$stage_post = $post_id ? get_post( $post_id ) : null;

		if ( ! ( $stage_post instanceof WP_Post ) || 'sl_tournament' !== $stage_post->post_type || ! $stage_post->post_parent ) {
			return '';
		}

		return add_query_arg(
			[
				'post'     => absint( $stage_post->post_parent ),
				'action'   => 'edit',
				'sl_stage' => $stage_post->ID,
			],
			admin_url( 'post.php' )
		);
	}

	/**
	 * Send a stage's edit screen (post.php?post=STAGE&action=edit) to its root tournament's editor.
	 *
	 * The stages are edited inside the root editor; only GET edit requests are redirected,
	 * so trash / untrash / form posts on post.php run as before.
	 *
	 * @since 0.15.0
	 */
	public function redirect_stage_edit() {
		// phpcs:disable WordPress.Security.NonceVerification.Recommended -- read-only redirect.
		$request_method = isset( $_SERVER['REQUEST_METHOD'] ) ? sanitize_key( wp_unslash( $_SERVER['REQUEST_METHOD'] ) ) : '';
		$request_action = isset( $_GET['action'] ) && is_string( $_GET['action'] ) ? sanitize_key( wp_unslash( $_GET['action'] ) ) : '';

		if ( 'get' !== $request_method || 'edit' !== $request_action || ! isset( $_GET['post'] ) || ! is_scalar( $_GET['post'] ) ) {
			return;
		}

		$redirect_url = $this->get_stage_edit_redirect( absint( $_GET['post'] ) );
		// phpcs:enable WordPress.Security.NonceVerification.Recommended

		if ( $redirect_url ) {
			wp_safe_redirect( $redirect_url );
			exit;
		}
	}

	/**
	 * Save the meta when the post is saved.
	 *
	 * @param int     $post_id The ID of the post being saved.
	 * @param WP_Post $post    Post object.
	 *
	 * @return bool|int
	 *@since  0.1.0
	 */
	public function save_metabox( $post_id, $post ) {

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
		if ( 'sl_tournament' !== $_POST['post_type'] ) {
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

		// prevent direct stage save
		if ( absint( $post->post_parent ) ) {
			return $post_id;
		}

		/* OK, it's safe for us to save the data now. */

		$post_data = wp_unslash( $_POST );

		$root_data = $this->save_root( $post_id, $post_data );

		// Create slug
		$this->create_tournament_slug( $post, $post_id );

		if ( isset( $post_data['add_new_stage'] ) && 'yes' === $post_data['add_new_stage'] ) {

			/** ---------------------------------------
			 * Create a New Stage (on tournament setup)
			 *
			 * @since 0.1.0
			 * ---------------------------------------*/

			remove_action( 'save_post_sl_tournament', [ $this, 'save_metabox' ] );

			wp_publish_post( $post_id );

			wp_insert_post(
				[
					'post_parent' => $post_id,
					'post_type'   => 'sl_tournament',
					'post_title'  => 'Regular Season',
					'post_status' => 'publish',
					'meta_input'  => [
						'_sl_stage_system'  => 'group',
						'_sl_stage_status'  => 'official',
						'_sl_next_id_round' => 1,
						'_sl_next_id_group' => 1,
					],
				]
			);

			add_action( 'save_post_sl_tournament', [ $this, 'save_metabox' ], 10, 2 );

		} elseif ( isset( $post_data['_sl_stages_data'] ) && is_string( $post_data['_sl_stages_data'] ) ) {

			$stages = json_decode( $post_data['_sl_stages_data'], true );

			// Broken JSON = touch nothing, not even the removals.
			if ( is_array( $stages ) && array_is_list( $stages ) ) {
				$this->save_stages(
					$post_id,
					$stages,
					$this->parse_stage_id_list( $post_data['_sl_stages_added'] ?? '' ),
					$this->parse_stage_id_list( $post_data['_sl_stages_removed'] ?? '' ),
					$post_data
				);

				if ( $this->refused_deletes ) {
					set_transient(
						'anwp-admin-pre-remove-warning',
						sprintf(
							/* translators: %s: comma-separated list of stage, round and group titles. */
							__( 'Not deleted, because they have games: %s. First, move or delete their games.', 'sports-leagues' ),
							implode( ', ', $this->refused_deletes )
						),
						30
					);
				}

				if ( $this->stage_type_changes ) {
					set_transient( 'anwp-admin-stage-type-info', $this->get_stage_type_notice(), 30 );
				}

				/**
				 * Fires after save stages.
				 *
				 * @param WP_Post $post
				 * @param array   $root_data Root meta saved by this request: meta key => value ('' = deleted).
				 * @param array   $post_data
				 *
				 * @since 0.11.1
				 */
				do_action( 'sports-leagues/stages/after_save', $post, $root_data, $post_data );
			}
		}

		/**
		 * Fires after the tournament editor saved a root tournament.
		 *
		 * Premium saves its root keys here (Conferences and Divisions).
		 *
		 * @param int   $post_id   Root tournament ID.
		 * @param array $post_data Unslashed posted data.
		 *
		 * @since 0.15.0
		 */
		do_action( 'sports-leagues/tournament/on_save', $post_id, $post_data );

		return $post_id;
	}

	/**
	 * Create a root tournament with its stages - the editor's save, without a form (importers).
	 *
	 * Everything is checked before the first write. Stages use the editor's stage shape and are all
	 * new; groups list their teams, so standings can be created right after.
	 *
	 * @param array $data {
	 *     Unslashed values.
	 *
	 *     @type string $title          Tournament title (required).
	 *     @type int    $_sl_league_id  League term ID (optional, an existing term).
	 *     @type int    $_sl_season_id  Season term ID (optional, an existing term).
	 *     @type array  $stages         List of { stageTitle (required), stageStatus, stageSystem,
	 *                                  rounds: [ { id, title, groups: [ { id, title, teams } ] } ],
	 *                                  nextIdRound, nextIdGroup, pageText }.
	 *     + get_root_meta_fields() keys, and keys for `tournament/on_save` listeners
	 *       (Premium: `_sl_pro_conf`, a list). Listeners get the editor's posted shape:
	 *       an array value is passed as its JSON string.
	 * }
	 *
	 * @since 0.15.0
	 * @return array|WP_Error { id: root ID, stage_ids: [ stage IDs in order ] }
	 */
	public function create_tournament( array $data ) {

		$title = isset( $data['title'] ) && is_string( $data['title'] ) ? sanitize_text_field( $data['title'] ) : '';

		if ( '' === $title ) {
			return new WP_Error( 'sl_tournament_no_title', 'Tournament title is empty' );
		}

		$stages = $data['stages'] ?? [];

		if ( ! is_array( $stages ) || ! array_is_list( $stages ) ) {
			return new WP_Error( 'sl_tournament_bad_stages', 'Stages must be a list' );
		}

		$added = [];

		foreach ( $stages as $index => $stage ) {
			$stage_title = is_array( $stage ) && isset( $stage['stageTitle'] ) && is_scalar( $stage['stageTitle'] ) ? sanitize_text_field( (string) $stage['stageTitle'] ) : '';

			if ( '' === $stage_title ) {
				return new WP_Error( 'sl_tournament_bad_stage', 'Stage ' . ( $index + 1 ) . ' has no title' );
			}

			$stages[ $index ]['stageId'] = 'new-' . $index;
			$added[]                     = 'new-' . $index;
		}

		$root_id = wp_insert_post(
			[
				'post_type'   => 'sl_tournament',
				'post_status' => 'publish',
				'post_title'  => wp_slash( $title ),
			],
			true
		);

		if ( is_wp_error( $root_id ) ) {
			return $root_id;
		}

		$root_data = $this->save_root( $root_id, $data );

		$this->create_tournament_slug( get_post( $root_id ), $root_id );

		$stage_ids = $stages ? $this->save_stages( $root_id, $stages, $added, [], $data ) : [];

		/** This action is documented in save_metabox() above. */
		do_action( 'sports-leagues/stages/after_save', get_post( $root_id ), $root_data, $data );

		// The editor posts list / map fields as JSON strings, and on_save listeners read that shape.
		$posted_shape = $data;

		unset( $posted_shape['stages'] );

		foreach ( $posted_shape as $key => $value ) {
			if ( is_array( $value ) ) {
				$posted_shape[ $key ] = wp_json_encode( $value );
			}
		}

		/** This action is documented in save_metabox() above. */
		do_action( 'sports-leagues/tournament/on_save', $root_id, $posted_shape );

		return [
			'id'        => (int) $root_id,
			'stage_ids' => $stage_ids,
		];
	}

	/**
	 * Root tournament meta the editor posts: meta key => sanitizer (Sports_Leagues_Meta_Writer).
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public function get_root_meta_fields(): array {
		return [
			'_sl_subtitle'      => 'text',
			'_sl_date_from'     => 'date',
			'_sl_date_to'       => 'date',
			'_sl_logo_small'    => 'url',
			'_sl_logo_small_id' => 'id',
		];
	}

	/**
	 * Save a root tournament's terms and meta.
	 *
	 * A key that isn't in $data is left alone; one posted empty (or empty after sanitizing) is deleted.
	 * No $_POST inside: the editor and the importers call the same method.
	 *
	 * @param int   $root_id Root tournament ID. The caller has checked the capability.
	 * @param array $data    Unslashed values: `_sl_league_id`, `_sl_season_id` + get_root_meta_fields() keys.
	 *
	 * @since 0.15.0
	 * @return array Meta key => saved value ('' = deleted) for the keys that were in $data.
	 */
	public function save_root( int $root_id, array $data ): array {

		$tournament_prev = $this->get_tournament( $root_id );

		$terms = [
			'sl_league' => [ '_sl_league_id', 'league_id' ],
			'sl_season' => [ '_sl_season_id', 'season_id' ],
		];

		foreach ( $terms as $taxonomy_name => list( $data_key, $prev_key ) ) {
			$term_id = isset( $data[ $data_key ] ) && is_scalar( $data[ $data_key ] ) ? absint( $data[ $data_key ] ) : 0;

			if ( ! $term_id || ! term_exists( $term_id, $taxonomy_name ) ) {
				continue;
			}

			if ( empty( $tournament_prev ) || absint( $tournament_prev->{$prev_key} ) !== $term_id ) {
				wp_set_object_terms( $root_id, [ $term_id ], $taxonomy_name );
			}
		}

		$saved = [];

		foreach ( $this->get_root_meta_fields() as $meta_key => $sanitizer ) {
			if ( ! isset( $data[ $meta_key ] ) || ! is_string( $data[ $meta_key ] ) ) {
				continue;
			}

			$value = Sports_Leagues_Meta_Writer::sanitize_value( $data[ $meta_key ], $sanitizer );

			if ( '' === $value ) {
				delete_post_meta( $root_id, $meta_key );
			} else {
				update_post_meta( $root_id, $meta_key, wp_slash( $value ) );
			}

			$saved[ $meta_key ] = $value;
		}

		return $saved;
	}

	/**
	 * Save the stages of a root tournament: create, update, reorder, remove.
	 *
	 * Stage order = the order of $stages (menu_order). Only stages that are children of $root_id
	 * are updated or removed. Fires `sports-leagues/stage/after_save` per saved stage with the
	 * posted stage as an object and its real `stageId` (premium saves its stage keys there).
	 *
	 * @param int   $root_id   Root tournament ID. The caller has checked the capability.
	 * @param array $stages    List of stages (unslashed, decoded as arrays) - the editor's stage objects.
	 * @param array $added     `stageId` values of new stages (the editor's `temp-…` ids).
	 * @param array $removed   Stage post IDs to delete. A stage still in $stages is kept.
	 * @param array $post_data Passed on to `stage/after_save`.
	 *
	 * @since 0.15.0
	 * @return array Saved stage IDs in stage order.
	 */
	public function save_stages( int $root_id, array $stages, array $added = [], array $removed = [], array $post_data = [] ): array {

		$this->refused_deletes    = [];
		$this->stage_type_changes = [];

		$game_counts = $this->get_stage_game_counts( $root_id );
		$posted_ids  = [];

		foreach ( $stages as $stage ) {
			if ( is_array( $stage ) && isset( $stage['stageId'] ) && is_scalar( $stage['stageId'] ) ) {
				$posted_ids[] = absint( $stage['stageId'] );
			}
		}

		foreach ( $removed as $stage_to_delete ) {
			$stage_to_delete = absint( $stage_to_delete );

			if ( ! $stage_to_delete || in_array( $stage_to_delete, $posted_ids, true ) || ! $this->is_stage_of( $stage_to_delete, $root_id ) ) {
				continue;
			}

			// A stage with games is kept: refused here, not left to the pre_delete_post guard.
			if ( ! empty( $game_counts['stages'][ $stage_to_delete ] ) ) {
				$this->refused_deletes[] = get_the_title( $stage_to_delete );
				continue;
			}

			$this->trash_standings( $stage_to_delete );

			wp_delete_post( $stage_to_delete, true );
		}

		$saved_ids = [];

		foreach ( $stages as $stage ) {
			if ( ! is_array( $stage ) || ! isset( $stage['stageId'] ) || ! is_scalar( $stage['stageId'] ) ) {
				continue;
			}

			$stage_order = count( $saved_ids );
			$stage_title = isset( $stage['stageTitle'] ) && is_scalar( $stage['stageTitle'] ) ? sanitize_text_field( (string) $stage['stageTitle'] ) : null;

			if ( in_array( (string) $stage['stageId'], $added, true ) ) {
				$stage_id = wp_insert_post(
					[
						'post_parent' => $root_id,
						'post_type'   => 'sl_tournament',
						'post_title'  => wp_slash( (string) $stage_title ),
						'post_status' => 'publish',
						'menu_order'  => $stage_order,
					]
				);

				if ( ! $stage_id ) {
					continue;
				}
			} else {
				$stage_id = absint( $stage['stageId'] );

				if ( ! $stage_id || ! $this->is_stage_of( $stage_id, $root_id ) ) {
					continue;
				}

				$stage_post_prev  = get_post( $stage_id );
				$post_update_data = [];

				if ( null !== $stage_title && $stage_title !== $stage_post_prev->post_title ) {
					$post_update_data['post_title'] = wp_slash( $stage_title );
				}

				if ( $stage_order !== (int) $stage_post_prev->menu_order ) {
					$post_update_data['menu_order'] = $stage_order;
				}

				if ( ! empty( $post_update_data ) ) {
					wp_update_post( array_merge( [ 'ID' => $stage_id ], $post_update_data ) );
				}
			}

			$this->save_stage_meta(
				$stage_id,
				$stage,
				[
					'groups' => $game_counts['groups'][ $stage_id ] ?? [],
					'rounds' => $game_counts['rounds'][ $stage_id ] ?? [],
				]
			);

			$saved_ids[]      = $stage_id;
			$stage['stageId'] = $stage_id;

			/**
			 * Fires after save stage.
			 *
			 * @param object $stage_data The posted stage (unslashed) with its real stageId.
			 * @param array  $post_data
			 *
			 * @since 0.11.1
			 */
			do_action( 'sports-leagues/stage/after_save', json_decode( wp_json_encode( $stage ) ), $post_data );
		}

		return $saved_ids;
	}

	/**
	 * Save one stage's meta. A key that isn't in $stage is left alone.
	 *
	 * A stored group or round that has games is kept even when the posted rounds drop it (a stale
	 * form); a dropped group without games takes its standings to the trash.
	 *
	 * @param int   $stage_id Stage post ID.
	 * @param array $stage    The stage (unslashed): stageStatus, stageSystem, rounds (+ nextIdRound / nextIdGroup), pageText.
	 * @param array $games    Game counts of this stage: { groups: [ group id => n ], rounds: [ round id => n ] }.
	 *
	 * @since 0.15.0
	 */
	protected function save_stage_meta( int $stage_id, array $stage, array $games = [] ) {

		$choices = [
			'stageStatus' => [ '_sl_stage_status', [ 'official', 'friendly' ] ],
			'stageSystem' => [ '_sl_stage_system', [ 'group', 'knockout' ] ],
		];

		foreach ( $choices as $stage_key => list( $meta_key, $allowed ) ) {
			if ( isset( $stage[ $stage_key ] ) && in_array( $stage[ $stage_key ], $allowed, true ) ) {
				if ( 'stageStatus' === $stage_key ) {
					$this->realign_stage_games( $stage_id, $stage[ $stage_key ] );
				}

				update_post_meta( $stage_id, $meta_key, $stage[ $stage_key ] );
			}
		}

		if ( isset( $stage['rounds'] ) && is_array( $stage['rounds'] ) ) {
			$stored_rounds = $this->read_stage_list( $stage_id, '_sl_rounds' );
			$stored_groups = $this->read_stage_list( $stage_id, '_sl_groups' );

			// New ids start above the stored ones too: a stale form's counter must not hand out the id of a dropped group that has games.
			$structure = $this->sanitize_stage_structure(
				$stage['rounds'],
				max(
					isset( $stage['nextIdRound'] ) && is_scalar( $stage['nextIdRound'] ) ? absint( $stage['nextIdRound'] ) : 0,
					absint( get_post_meta( $stage_id, '_sl_next_id_round', true ) ),
					$this->max_list_id( $stored_rounds ) + 1
				),
				max(
					isset( $stage['nextIdGroup'] ) && is_scalar( $stage['nextIdGroup'] ) ? absint( $stage['nextIdGroup'] ) : 0,
					absint( get_post_meta( $stage_id, '_sl_next_id_group', true ) ),
					$this->max_list_id( $stored_groups ) + 1
				)
			);

			$structure = $this->keep_used_structure( $stage_id, $structure, $stored_rounds, $stored_groups, $games );

			update_post_meta( $stage_id, '_sl_rounds', wp_slash( wp_json_encode( $structure['rounds'] ) ) );
			update_post_meta( $stage_id, '_sl_groups', wp_slash( wp_json_encode( $structure['groups'] ) ) );
			update_post_meta( $stage_id, '_sl_next_id_round', $structure['next_round'] );
			update_post_meta( $stage_id, '_sl_next_id_group', $structure['next_group'] );
		}

		if ( isset( $stage['pageText'] ) && is_string( $stage['pageText'] ) ) {
			$page_text = Sports_Leagues_Meta_Writer::sanitize_value( $stage['pageText'], 'kses' );

			if ( '' === trim( $page_text ) ) {
				delete_post_meta( $stage_id, '_sl_bottom_content' );
			} else {
				update_post_meta( $stage_id, '_sl_bottom_content', wp_slash( $page_text ) );
			}
		}
	}

	/**
	 * Sanitize a stage's posted rounds (each with nested groups) into the stored shapes.
	 *
	 * Rounds -> [{id, title}], groups -> one flat list [{id, title, round, teams[]}] in round + group
	 * order. A group's `round` is the round it is nested under. A missing or repeated id (rounds per
	 * stage, groups per stage) gets the next free one; the first holder keeps it, so games stay on it.
	 *
	 * @param array $rounds     Posted rounds.
	 * @param int   $next_round Posted next round id.
	 * @param int   $next_group Posted next group id.
	 *
	 * @since 0.15.0
	 * @return array { rounds, groups, next_round, next_group }
	 */
	public function sanitize_stage_structure( array $rounds, int $next_round, int $next_group ): array {

		// A positive integer or 0 - not absint(), which turns -3 into a valid-looking 3.
		$positive_int = static function ( $value ): int {
			return is_numeric( $value ) && (int) $value > 0 ? (int) $value : 0;
		};

		$posted_id = static function ( $item ) use ( $positive_int ): int {
			return $positive_int( $item['id'] ?? 0 );
		};

		$posted_title = static function ( $item ): string {
			return isset( $item['title'] ) && is_scalar( $item['title'] ) ? sanitize_text_field( (string) $item['title'] ) : '';
		};

		// New ids start above every posted id, so a repaired id never takes one that is in use.
		$max_round = 0;
		$max_group = 0;

		foreach ( $rounds as $round ) {
			if ( ! is_array( $round ) ) {
				continue;
			}

			$max_round = max( $max_round, $posted_id( $round ) );

			foreach ( ( isset( $round['groups'] ) && is_array( $round['groups'] ) ) ? $round['groups'] : [] as $group ) {
				$max_group = is_array( $group ) ? max( $max_group, $posted_id( $group ) ) : $max_group;
			}
		}

		$next_round = max( $next_round, $max_round + 1 );
		$next_group = max( $next_group, $max_group + 1 );

		$round_rows = [];
		$group_rows = [];

		foreach ( $rounds as $round ) {
			if ( ! is_array( $round ) ) {
				continue;
			}

			$round_id = $posted_id( $round );

			if ( ! $round_id || isset( $round_rows[ $round_id ] ) ) {
				$round_id = $next_round++;
			}

			$round_rows[ $round_id ] = [
				'id'    => $round_id,
				'title' => $posted_title( $round ),
			];

			foreach ( ( isset( $round['groups'] ) && is_array( $round['groups'] ) ) ? $round['groups'] : [] as $group ) {
				if ( ! is_array( $group ) ) {
					continue;
				}

				$group_id = $posted_id( $group );

				if ( ! $group_id || isset( $group_rows[ $group_id ] ) ) {
					$group_id = $next_group++;
				}

				$teams = [];

				foreach ( ( isset( $group['teams'] ) && is_array( $group['teams'] ) ) ? $group['teams'] : [] as $team_id ) {
					$team_id = $positive_int( $team_id );

					if ( $team_id && ! in_array( $team_id, $teams, true ) ) {
						$teams[] = $team_id;
					}
				}

				$group_rows[ $group_id ] = [
					'id'    => $group_id,
					'title' => $posted_title( $group ),
					'round' => $round_id,
					'teams' => $teams,
				];
			}
		}

		return [
			'rounds'     => array_values( $round_rows ),
			'groups'     => array_values( $group_rows ),
			'next_round' => $next_round,
			'next_group' => $next_group,
		];
	}

	/**
	 * Whether a post is a stage of the given root tournament.
	 *
	 * @param int $stage_id Post ID.
	 * @param int $root_id  Root tournament ID.
	 *
	 * @since 0.15.0
	 * @return bool
	 */
	protected function is_stage_of( int $stage_id, int $root_id ): bool {
		$stage_post = get_post( $stage_id );

		return ( $stage_post instanceof WP_Post ) && 'sl_tournament' === $stage_post->post_type && $root_id === (int) $stage_post->post_parent;
	}

	/**
	 * Titles of the stages / rounds / groups the last save_stages() kept because they have games.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public function get_refused_deletes(): array {
		return $this->refused_deletes;
	}

	/**
	 * Stages whose Type the last save_stages() changed: [ [ title, type, moved, kept ] ].
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public function get_stage_type_changes(): array {
		return $this->stage_type_changes;
	}

	/**
	 * A stage's Type ( Official / Friendly ) is about to change: its games still on the old type
	 * move with it; a game with its own type keeps it (SL-BUG-070). Call before the stage meta
	 * is written - the stored value is the old type.
	 *
	 * @param int    $stage_id Stage post ID.
	 * @param string $new_type 'official' or 'friendly'.
	 *
	 * @since 0.15.0
	 */
	protected function realign_stage_games( int $stage_id, string $new_type ) {
		$old_type = 'friendly' === get_post_meta( $stage_id, '_sl_stage_status', true ) ? 'friendly' : 'official';

		if ( $old_type === $new_type ) {
			return;
		}

		$game_ids = get_posts(
			[
				'post_type'   => 'sl_game',
				'post_status' => 'any',
				'numberposts' => -1,
				'fields'      => 'ids',
				'meta_key'    => '_sl_stage_id', // phpcs:ignore WordPress.DB.SlowDBQuery
				'meta_value'  => (string) $stage_id, // phpcs:ignore WordPress.DB.SlowDBQuery
			]
		);

		if ( empty( $game_ids ) ) {
			return;
		}

		$moved = [];

		// No type yet = the stage's ( old ) type, which get_game_type() would store.
		foreach ( $game_ids as $game_id ) {
			if ( in_array( get_post_meta( $game_id, '_sl_game_type', true ), [ '', $old_type ], true ) ) {
				$moved[] = (int) $game_id;
			}
		}

		$this->plugin->game->set_games_type( $moved, $new_type );

		$this->stage_type_changes[] = [ get_the_title( $stage_id ), $new_type, count( $moved ), count( $game_ids ) - count( $moved ) ];
	}

	/**
	 * The notice for the last save's stage Type changes, or ''.
	 *
	 * @since 0.15.0
	 * @return string
	 */
	public function get_stage_type_notice(): string {
		$lines = [];

		foreach ( $this->stage_type_changes as list( $title, $type, $moved, $kept ) ) {
			$line = sprintf(
				/* translators: 1: stage title, 2: Official or Friendly, 3: number of games */
				_n( '%1$s is now %2$s: %3$d game moved with it.', '%1$s is now %2$s: %3$d games moved with it.', $moved, 'sports-leagues' ),
				$title,
				'friendly' === $type ? __( 'Friendly', 'sports-leagues' ) : __( 'Official', 'sports-leagues' ),
				$moved
			);

			if ( $kept ) {
				/* translators: %d: number of games */
				$line .= ' ' . sprintf( _n( '%d game kept its own type.', '%d games kept their own type.', $kept, 'sports-leagues' ), $kept );
			}

			$lines[] = $line;
		}

		return implode( ' ', $lines );
	}

	/**
	 * Game counts of a root tournament's stages, from one GROUP BY on `sl_games.stage_id`.
	 *
	 * Keyed by stage (indexed), not by `tournament_id`: each stage is counted exactly, and
	 * `group_id` / `round_id` are unindexed.
	 *
	 * @param int $root_id Root tournament ID.
	 *
	 * @since 0.15.0
	 * @return array { stages: [ stage id => n ], groups: [ stage id => [ group id => n ] ], rounds: [ stage id => [ round id => n ] ] }
	 */
	public function get_stage_game_counts( int $root_id ): array {
		global $wpdb;

		$counts = [
			'stages' => [],
			'groups' => [],
			'rounds' => [],
		];

		$stage_ids = $root_id ? get_posts(
			[
				'post_type'   => 'sl_tournament',
				'post_parent' => $root_id,
				'post_status' => 'any',
				'numberposts' => -1,
				'fields'      => 'ids',
			]
		) : [];

		if ( empty( $stage_ids ) ) {
			return $counts;
		}

		$placeholders = implode( ',', array_fill( 0, count( $stage_ids ), '%d' ) );

		$rows = $wpdb->get_results(
			$wpdb->prepare(
				// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- placeholders built from count.
				"SELECT stage_id, group_id, round_id, COUNT(*) AS qty FROM {$wpdb->prefix}sl_games WHERE stage_id IN ( $placeholders ) GROUP BY stage_id, group_id, round_id",
				array_map( 'absint', $stage_ids )
			),
			ARRAY_A
		);

		foreach ( $rows ?: [] as $row ) {
			$stage_id = (int) $row['stage_id'];
			$qty      = (int) $row['qty'];

			$counts['stages'][ $stage_id ] = ( $counts['stages'][ $stage_id ] ?? 0 ) + $qty;

			foreach ( [ 'groups' => 'group_id', 'rounds' => 'round_id' ] as $level => $column ) {
				$item_id = (int) $row[ $column ];

				if ( $item_id ) {
					$counts[ $level ][ $stage_id ][ $item_id ] = ( $counts[ $level ][ $stage_id ][ $item_id ] ?? 0 ) + $qty;
				}
			}
		}

		return $counts;
	}

	/**
	 * Read a stage's `_sl_rounds` / `_sl_groups` in either stored form.
	 *
	 * The editor stores slashed JSON; the NBA / NFL wizards store the remote value raw, which can
	 * be undecodable (a lost backslash). Undecodable or missing = empty list, no warning.
	 *
	 * @param int    $stage_id Stage post ID.
	 * @param string $meta_key `_sl_rounds` or `_sl_groups`.
	 *
	 * @since 0.15.0
	 * @return array List of items (arrays).
	 */
	public function read_stage_list( int $stage_id, string $meta_key ): array {
		$value = get_post_meta( $stage_id, $meta_key, true );

		if ( is_string( $value ) ) {
			$value = '' === $value ? [] : json_decode( $value, true );
		}

		if ( ! is_array( $value ) ) {
			return [];
		}

		return array_values( array_filter( $value, 'is_array' ) );
	}

	/**
	 * Highest positive `id` in a list of rounds or groups.
	 *
	 * @param array $items Rounds or groups.
	 *
	 * @since 0.15.0
	 * @return int 0 for none.
	 */
	protected function max_list_id( array $items ): int {
		$max_id = 0;

		foreach ( $items as $item ) {
			if ( isset( $item['id'] ) && is_numeric( $item['id'] ) ) {
				$max_id = max( $max_id, (int) $item['id'] );
			}
		}

		return $max_id;
	}

	/**
	 * Put back the stored groups and rounds that have games but are missing from a sanitized structure.
	 *
	 * A stale form can post a stage without a group or round that got games since it loaded.
	 * Dropping it would orphan the games, so it is appended back (a group brings its round with
	 * it) and its title is added to the refused deletes. A dropped group without games is gone,
	 * and its standings go to the trash (owner decision 3, 5b.4).
	 *
	 * @param int   $stage_id      Stage post ID.
	 * @param array $structure     sanitize_stage_structure() result.
	 * @param array $stored_rounds read_stage_list( `_sl_rounds` ) before the save.
	 * @param array $stored_groups read_stage_list( `_sl_groups` ) before the save.
	 * @param array $games         { groups: [ group id => n ], rounds: [ round id => n ] }.
	 *
	 * @since 0.15.0
	 * @return array The structure with the kept items appended.
	 */
	protected function keep_used_structure( int $stage_id, array $structure, array $stored_rounds, array $stored_groups, array $games ): array {

		$round_ids = array_fill_keys( array_column( $structure['rounds'], 'id' ), true );
		$group_ids = array_fill_keys( array_column( $structure['groups'], 'id' ), true );

		$stored_round_titles = [];

		foreach ( $stored_rounds as $round ) {
			if ( isset( $round['id'] ) && is_numeric( $round['id'] ) && (int) $round['id'] > 0 ) {
				$stored_round_titles[ (int) $round['id'] ] = isset( $round['title'] ) && is_scalar( $round['title'] ) ? sanitize_text_field( (string) $round['title'] ) : '';
			}
		}

		$keep_round = function ( int $round_id ) use ( &$structure, &$round_ids, $stored_round_titles ) {
			$round_title = $stored_round_titles[ $round_id ] ?? '';

			$structure['rounds'][]    = [
				'id'    => $round_id,
				'title' => $round_title,
			];
			$round_ids[ $round_id ]   = true;
			$this->refused_deletes[] = '' === $round_title ? '#' . $round_id : $round_title;
		};

		foreach ( $stored_groups as $group ) {
			$group_id = isset( $group['id'] ) && is_numeric( $group['id'] ) ? (int) $group['id'] : 0;

			if ( $group_id <= 0 || isset( $group_ids[ $group_id ] ) ) {
				continue;
			}

			if ( empty( $games['groups'][ $group_id ] ) ) {
				$this->trash_standings( $stage_id, $group_id );
				continue;
			}

			$round_id = isset( $group['round'] ) && is_numeric( $group['round'] ) ? max( 0, (int) $group['round'] ) : 0;

			if ( $round_id && ! isset( $round_ids[ $round_id ] ) ) {
				$keep_round( $round_id );
			}

			$teams = array_values( array_unique( array_filter( array_map( 'absint', isset( $group['teams'] ) && is_array( $group['teams'] ) ? $group['teams'] : [] ) ) ) );

			$group_title = isset( $group['title'] ) && is_scalar( $group['title'] ) ? sanitize_text_field( (string) $group['title'] ) : '';

			$structure['groups'][]    = [
				'id'    => $group_id,
				'title' => $group_title,
				'round' => $round_id,
				'teams' => $teams,
			];
			$group_ids[ $group_id ]   = true;
			$this->refused_deletes[] = '' === $group_title ? '#' . $group_id : $group_title;
		}

		foreach ( array_keys( $stored_round_titles ) as $round_id ) {
			if ( ! isset( $round_ids[ $round_id ] ) && ! empty( $games['rounds'][ $round_id ] ) ) {
				$keep_round( $round_id );
			}
		}

		return $structure;
	}

	/**
	 * Move a stage's standings (or one group's) to the trash.
	 *
	 * @param int $stage_id Stage post ID.
	 * @param int $group_id Group ID, 0 = every standing of the stage.
	 *
	 * @since 0.15.0
	 */
	protected function trash_standings( int $stage_id, int $group_id = 0 ) {
		$meta_query = [
			[
				'key'   => '_sl_stage_id',
				'value' => $stage_id,
			],
		];

		if ( $group_id ) {
			$meta_query[] = [
				'key'   => '_sl_group_id',
				'value' => $group_id,
			];
		}

		$standing_ids = get_posts(
			[
				'post_type'   => 'sl_standing',
				'post_status' => 'any',
				'numberposts' => -1,
				'fields'      => 'ids',
				'meta_query'  => $meta_query, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
			]
		);

		foreach ( $standing_ids as $standing_id ) {
			wp_trash_post( $standing_id );
		}
	}

	/**
	 * Split a posted `|` list of stage ids (`_sl_stages_added` / `_sl_stages_removed`).
	 *
	 * @param mixed $value Posted value.
	 *
	 * @since 0.15.0
	 * @return array Non-empty strings.
	 */
	protected function parse_stage_id_list( $value ): array {
		if ( ! is_string( $value ) || '' === $value ) {
			return [];
		}

		return array_values(
			array_filter(
				array_map( 'trim', explode( '|', $value ) ),
				static function ( string $item ): bool {
					return '' !== $item;
				}
			)
		);
	}

	/**
	 * Creates tournament slug.
	 *
	 * @param WP_Post $post
	 * @param int     $post_id
	 *
	 * @since 0.5.4
	 */
	public function create_tournament_slug( $post, $post_id ) {
		$slug = wp_unique_post_slug( sanitize_title_with_dashes( $post->post_title ), $post_id, $post->post_status, $post->post_type, $post->post_parent );

		if ( $post->post_name !== $slug ) {

			remove_action( 'save_post_sl_tournament', [ $this, 'save_metabox' ] );

			wp_update_post(
				[
					'ID'        => $post_id,
					'post_name' => $slug,
				]
			);

			// re-hook this function
			add_action( 'save_post_sl_tournament', [ $this, 'save_metabox' ], 10, 2 );
		}
	}

	/**
	 * Registers admin columns to display.
	 *
	 * @param  array $columns Array of registered column names/labels.
	 *
	 * @return array          Modified array.
	 * @since  0.1.0
	 */
	public function columns( $columns ) {

		// Add new columns
		$new_columns = [
			'sl_stages'     => esc_html__( 'Stages', 'sports-leagues' ),
			'tournament_id' => esc_html__( 'ID', 'sports-leagues' ),
			'sl_games_qty'  => esc_html__( 'Games', 'sports-leagues' ),
		];

		// Merge old and new columns
		$columns = array_merge( $new_columns, $columns );

		// Change columns order
		$new_columns_order = [
			'cb',
			'title',
			'sl_stages',
			'taxonomy-sl_league',
			'taxonomy-sl_season',
			'sl_games_qty',
			'tournament_id',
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
	 * Handles admin column display.
	 *
	 * @param array   $column  Column currently being rendered.
	 * @param integer $post_id ID of post to display column for.
	 *
	 *@since  0.1.0
	 *
	 */
	public function columns_display( $column, $post_id ) {

		switch ( $column ) {

			case 'tournament_id':
				echo (int) $post_id;
				break;

			case 'sl_games_qty':
				echo esc_html( wp_get_post_parent_id( $post_id ) ? $this->get_stages_games_qty( $post_id ) : $this->get_tournament_games_qty( $post_id ) );
				break;

			case 'sl_stages':
				$stages   = $this->get_tournament_stages( $post_id );
				$stage_no = 1;

				if ( ! wp_get_post_parent_id( $post_id ) ) {
					foreach ( $stages as $stage ) {
						echo '#' . absint( $stage_no ) . ' / ';
						echo esc_html( $stage->title ) . ' / ';
						echo esc_html( $stage->type ) . ' / ';
						echo 'Stage ID: ' . absint( $stage->id ) . ' / ';
						echo 'Games: ' . absint( $this->get_stages_games_qty( $stage->id ) ) . ' / ';
						echo sprintf( '<a target="_blank" href="%s">%s</a>', esc_url( get_permalink( $stage->id ) ), esc_html__( 'view', 'sports-leagues' ) );
						echo '<br>';

						$stage_no ++;
					}
				}

				break;
		}
	}

	/**
	 * Get root tournaments.
	 *
	 * @return array
	 * @since 0.1.0
	 */
	public function get_root_tournament_options( $output = 'id-title' ) {

		$options = [];

		$tournaments = get_posts(
			[
				'numberposts' => - 1,
				'post_type'   => 'sl_tournament',
				'post_parent' => 0,
				'post_status' => [ 'publish', 'sl-hidden' ],
			]
		);

		/** @var WP_Post $tournament */
		foreach ( $tournaments as $tournament ) {
			if ( 'id-title' === $output ) {
				$options[ $tournament->ID ] = $tournament->post_title;
			} elseif ( 'objects' === $output ) {
				$options[] = (object) [
					'id'    => $tournament->ID,
					'title' => $tournament->post_title,
				];
			}
		}

		return $options;
	}

	/**
	 * Get stage options.
	 *
	 * @return array
	 * @since 0.5.9
	 */
	public function get_stage_options() {
		static $options = null;

		if ( null === $options ) {

			$options      = [];
			$root_options = $this->get_root_tournament_options();

			$stages = get_posts(
				[
					'numberposts'         => - 1,
					'post_type'           => 'sl_tournament',
					'post_parent__not_in' => [ 0 ],
					'orderby'             => 'parent',
					'post_status'         => [ 'publish', 'sl-hidden' ],
				]
			);

			/** @var WP_Post $stage */
			foreach ( $stages as $stage ) {
				$root_tournament       = isset( $root_options[ $stage->post_parent ] ) ? ( $root_options[ $stage->post_parent ] . ' - ' ) : '';
				$options[ $stage->ID ] = $root_tournament . $stage->post_title;
			}
		}

		return $options;
	}

	/**
	 * Get tournament title.
	 *
	 * @param $id
	 *
	 * @return string
	 * @since 0.5.6
	 */
	public function get_title( $id ) {
		$post = get_post( $id );

		return isset( $post->post_title ) ? $post->post_title : '';
	}

	/**
	 * Get stages with groups for selected tournament.
	 * Callback for the rest route "/get-tournament-groups/<tournament_id>".
	 *
	 * @param object $data - WP_REST_Request
	 *
	 * @return string $output_data -
	 *@since 0.1.0
	 */
	public function get_tournament_groups( $data ) {

		$output_data = '';

		// Prepare data
		$id = (int) $data['id'];

		// Check id assigned
		if ( ! $id ) {
			return $output_data;
		}

		$stages = get_posts(
			[
				'post_parent' => $id,
				'numberposts' => - 1,
				'post_type'   => 'sl_tournament',
				'meta_key'    => '_sl_stage_system',
				'meta_value'  => 'group',
				'post_status' => [ 'publish', 'sl-hidden' ],
			]
		);

		/** @var WP_Post $stage */
		foreach ( $stages as $stage ) {

			foreach ( $this->get_stage_groups( $stage->ID ) as $key => $title ) {
				$output_data .= '<option value="' . esc_attr( $key ) . '">' . esc_html( $stage->post_title ) . ' - ' . esc_html( $title ) . '</option>';
			}
		}

		return $output_data;
	}

	/**
	 * Get Stage groups.
	 *
	 * @param $stage_id
	 *
	 * @return array
	 * @since 0.1.0
	 */
	public function get_stage_groups( $stage_id ) {

		$options = [];

		$groups = get_post_meta( (int) $stage_id, '_sl_groups', true );

		// Check group meta data exists
		if ( empty( $groups ) ) {
			return $options;
		}

		$groups = json_decode( $groups );

		// Check groups decoded properly
		if ( null === $groups || ! is_array( $groups ) ) {
			return $options;
		}

		// Add round title to groups
		foreach ( $groups as $group_index => $group ) {

			// Add group option
			$options[ $stage_id . '_' . $group->id ] = $group->title;
		}

		return $options;
	}

	/**
	 * Get list of teams by selected stage and group.
	 *
	 * @param int   $stage_id
	 * @param mixed $group_id ID for one group or 'all'
	 *
	 * @return array    Teams IDs
	 * @since 0.1.0
	 */
	public function get_stage_teams( $stage_id, $group_id ) {

		$groups = get_post_meta( (int) $stage_id, '_sl_groups', true );

		if ( empty( $groups ) ) {
			return [];
		}

		$groups = json_decode( $groups );

		if ( ! is_array( $groups ) ) {
			return [];
		}

		// Get all stage teams
		if ( 'all' === $group_id ) {
			$teams = [];

			foreach ( $groups as $group ) {
				if ( ! empty( $group->teams ) && is_array( $group->teams ) ) {
					$teams = array_merge( $teams, $group->teams );
				}
			}

			return array_unique( $teams );
		}

		// Get teams for one group
		foreach ( $groups as $group ) {
			if ( intval( $group->id ) === intval( $group_id ) && ! empty( $group->teams ) && is_array( $group->teams ) ) {
				return $group->teams;
			}
		}

		return [];
	}

	/**
	 * Get list of teams by Tournament
	 *
	 * @param int $tournament_id
	 *
	 * @return array    Teams IDs
	 */
	public function get_tournament_teams( $tournament_id ) {

		$tournament_obj = sports_leagues()->tournament->get_tournament( $tournament_id );
		$teams_array    = [];

		if ( ! empty( $tournament_obj->stages ) ) {
			foreach ( $tournament_obj->stages as $stage ) {
				$teams_array = array_merge( $teams_array, sports_leagues()->tournament->get_stage_teams( $stage->id, 'all' ) );
			}
		}

		return array_unique( array_map( 'absint', $teams_array ) );
	}

	/**
	 * Get round title.
	 *
	 * @param int $round_id
	 * @param int $stage_id
	 *
	 * @return string
	 * @since 0.1.0
	 */
	public function get_round_title( $round_id, $stage_id ) {
		$output = '';

		$rounds = json_decode( get_post_meta( $stage_id, '_sl_rounds', true ) );

		if ( null !== $rounds && is_array( $rounds ) ) {
			foreach ( $rounds as $round ) {
				if ( intval( $round_id ) === $round->id && ! empty( $round->title ) ) {
					$output = $round->title;
				}
			}
		}

		return $output;
	}

	/**
	 * Get list of tournaments.
	 * Used on admin Standing page.
	 * Used on admin Game page.
	 *
	 * @return array $output_data -
	 * @since 0.1.0
	 */
	public function get_tournaments() {

		static $output_data = null;

		if ( null === $output_data ) {

			$output_data = [];

			$all_tournaments = get_posts(
				[
					'numberposts'      => - 1,
					'post_type'        => 'sl_tournament',
					'suppress_filters' => false,
					'orderby'          => 'name',
					'order'            => 'ASC',
					'post_status'      => [ 'publish', 'sl-hidden' ],
				]
			);

			/*
			|--------------------------------------------------------------------
			| Prepare parent tournaments
			|--------------------------------------------------------------------
			*/
			/** @var WP_Post $tournament */
			foreach ( $all_tournaments as $tournament ) {

				if ( 0 !== $tournament->post_parent ) {
					continue;
				}

				$obj              = (object) [];
				$obj->id          = $tournament->ID;
				$obj->title       = $tournament->post_title;
				$obj->logo        = get_the_post_thumbnail_url( $tournament->ID );
				$obj->season_id   = 0;
				$obj->league_id   = 0;
				$obj->league_text = '';
				$obj->season_text = '';
				$obj->stages      = [];

				// Get Season and League
				$terms = wp_get_post_terms( $tournament->ID, [ 'sl_league', 'sl_season' ] );

				if ( is_array( $terms ) ) {
					foreach ( $terms as $term ) {

						if ( 'sl_league' === $term->taxonomy && $term->term_id ) {
							$obj->league_id   = $term->term_id;
							$obj->league_text = $term->name;
						}

						if ( 'sl_season' === $term->taxonomy ) {
							$obj->season_id   = $term->term_id;
							$obj->season_text = $term->name;
						}
					}
				}

				$output_data[ $tournament->ID ] = $obj;
			}

			/*
			|--------------------------------------------------------------------
			| Prepare child tournaments
			|--------------------------------------------------------------------
			*/
			/** @var WP_Post $tournament */
			foreach ( $all_tournaments as $tournament ) {

				if ( 0 === $tournament->post_parent ) {
					continue;
				}

				if ( ! empty( $output_data[ $tournament->post_parent ] ) ) {
					$obj         = (object) [];
					$obj->id     = $tournament->ID;
					$obj->title  = $tournament->post_title ? : esc_html__( '- no title -', 'sports-leagues' );
					$obj->groups = json_decode( get_post_meta( $tournament->ID, '_sl_groups', true ) );
					$obj->rounds = json_decode( get_post_meta( $tournament->ID, '_sl_rounds', true ) );
					$obj->type   = get_post_meta( $tournament->ID, '_sl_stage_system', true );
					$obj->order  = $tournament->menu_order;

					$output_data[ $tournament->post_parent ]->stages[] = $obj;
				}
			}

			foreach ( $output_data as $root_tournament ) {
				if ( ! empty( $root_tournament->stages ) ) {
					$root_tournament->stages = wp_list_sort( $root_tournament->stages, 'order' );
				}
			}

			$output_data = array_values( $output_data );
		}

		return $output_data;
	}

	/**
	 * Get tournament stages.
	 *
	 * @param $tournament_id
	 *
	 * @return array|mixed
	 * @since 0.7.0
	 */
	public function get_tournament_stages( $tournament_id ) {

		$stages = [];

		$tournaments = $this->get_tournaments();

		if ( ! empty( $tournaments ) ) {
			$filtered_tournaments = array_values( wp_list_filter( $tournaments, [ 'id' => $tournament_id ] ) );

			if ( isset( $filtered_tournaments[0] ) && isset( $filtered_tournaments[0]->stages ) ) {
				$stages = $filtered_tournaments[0]->stages;
			}
		}

		return $stages;
	}

	/**
	 * Get array of tournament for shortcodes by provided arguments.
	 *
	 * @param object|array $options
	 *
	 * @return array|null|object
	 * @since 0.5.17
	 */
	public function get_tournaments_extended( $options ) {

		$options = (object) wp_parse_args(
			$options,
			[
				'status'       => '',
				'sort_by_date' => '',
				'limit'        => 0,
				'exclude_ids'  => '',
				'include_ids'  => '',
				'date_from'    => '',
				'date_to'      => '',
			]
		);

		$args = [
			'post_type'   => 'sl_tournament',
			'post_parent' => 0,
			'post_status' => [ 'publish', 'sl-hidden' ],
		];

		$meta_query = [];

		/*
		|--------------------------------------------------------------------
		| Status
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $options->status ) && in_array( $options->status, [ 'finished', 'active', 'upcoming' ], true ) ) {
			$current_date = current_time( 'Y-m-d' );

			switch ( $options->status ) {
				case 'finished':
					$meta_query[] = [
						'key'     => '_sl_date_to',
						'value'   => $current_date,
						'compare' => '<',
						'type'    => 'DATE',
					];

					break;

				case 'upcoming':
					$meta_query[] = [
						'key'     => '_sl_date_from',
						'value'   => $current_date,
						'compare' => '>',
						'type'    => 'DATE',
					];

					break;

				case 'active':
					$meta_query[] = [
						'key'     => '_sl_date_from',
						'value'   => $current_date,
						'compare' => '<=',
						'type'    => 'DATE',
					];

					$meta_query[] = [
						'key'     => '_sl_date_to',
						'value'   => $current_date,
						'compare' => '>=',
						'type'    => 'DATE',
					];

					break;
			}
		}

		/*
		|--------------------------------------------------------------------
		| Sort By Date
		|--------------------------------------------------------------------
		*/
		// Sorted here after the query (SL-BUG-050): WP has no 'meta_value_date' orderby, and a
		// meta_key / EXISTS join drops tournaments without a start date or sorts them on a random meta row
		$date_order = strtoupper( trim( $options->sort_by_date ) );
		$date_order = in_array( $date_order, [ 'ASC', 'DESC' ], true ) ? $date_order : '';

		/*
		|--------------------------------------------------------------------
		| Exclude & Include IDs
		|--------------------------------------------------------------------
		*/
		$args['exclude'] = $options->exclude_ids;
		$args['include'] = $options->include_ids;

		/*
		|--------------------------------------------------------------------
		| Limit
		|--------------------------------------------------------------------
		*/
		$args['numberposts'] = absint( $options->limit ) ?: - 1;

		/*
		|--------------------------------------------------------------------
		| Date From
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $options->date_from ) && sports_leagues()->helper->validate_date( $options->date_from, 'Y-m-d' ) ) {
			$meta_query[] = [
				'key'     => '_sl_date_from',
				'value'   => $options->date_from,
				'compare' => '>=',
				'type'    => 'DATE',
			];
		}

		/*
		|--------------------------------------------------------------------
		| Date To
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $options->date_to ) && sports_leagues()->helper->validate_date( $options->date_to, 'Y-m-d' ) ) {
			$meta_query[] = [
				'key'     => '_sl_date_to',
				'value'   => $options->date_to,
				'compare' => '<=',
				'type'    => 'DATE',
			];
		}

		/*
		|--------------------------------------------------------------------
		| Meta Query
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $meta_query ) ) {
			$args['meta_query'] = $meta_query;
		}

		/*
		|--------------------------------------------------------------------
		| Get WP Posts
		|--------------------------------------------------------------------
		*/
		if ( '' === $date_order ) {
			return get_posts( $args );
		}

		// get_posts() ignores numberposts when include is set - keep that
		$limit               = empty( $options->include_ids ) ? absint( $options->limit ) : 0;
		$args['numberposts'] = -1;

		$tournaments = get_posts( $args );
		$positions   = array_flip( wp_list_pluck( $tournaments, 'ID' ) );

		// Dated first by start date, undated last; ties keep the WP order (usort isn't stable on PHP 7)
		usort(
			$tournaments,
			function ( $a, $b ) use ( $date_order, $positions ) {
				$date_a = (string) get_post_meta( $a->ID, '_sl_date_from', true );
				$date_b = (string) get_post_meta( $b->ID, '_sl_date_from', true );

				if ( '' === $date_a || '' === $date_b ) {
					$result = ( '' === $date_a ) <=> ( '' === $date_b );
				} else {
					$result = 'ASC' === $date_order ? strcmp( $date_a, $date_b ) : strcmp( $date_b, $date_a );
				}

				return $result ?: $positions[ $a->ID ] <=> $positions[ $b->ID ];
			}
		);

		return $limit ? array_slice( $tournaments, 0, $limit ) : $tournaments;
	}

	/**
	 * Get Standing for tournament (stage).
	 *
	 * @param $stage_id
	 * @param $group_id
	 *
	 * @return array
	 * @since 0.1.0
	 */
	public function tmpl_get_stage_standings( $stage_id, $group_id ) {
		$standings = get_posts(
			[
				'ignore_sticky_posts' => true,
				'numberposts'         => 1,
				'post_type'           => 'sl_standing',
				'post_status'         => [ 'publish', 'sl-hidden' ],
				'meta_query'          => [
					[
						'key'   => '_sl_stage_id',
						'value' => $stage_id,
					],
					[
						'key'   => '_sl_group_id',
						'value' => $group_id,
					],
				],
			]
		);

		return $standings;
	}

	/**
	 * Get array of the games for Tournament.
	 *
	 * @param int $stage_id
	 *
	 * @return array|null|object
	 * @since 0.1.0
	 */
	public function get_tournament_games( $stage_id ) {

		global $wpdb;

		$order = ( 'desc' === Sports_Leagues_Options::get_value( 'tournament_gameday_order' ) ) ? 'DESC' : 'ASC';

		$games = $wpdb->get_results(
			$wpdb->prepare(
			// phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
				"
					SELECT *
					FROM {$wpdb->prefix}sl_games
					WHERE stage_id = %d
					ORDER BY game_day {$order}, kickoff ASC
				",
				// phpcs:enable
				$stage_id
			)
		);

		// Populate Object Cache
		$ids = wp_list_pluck( $games, 'game_id' );

		// Get links
		$game_posts = [];

		$args = [
			'include'       => $ids,
			'post_type'     => 'sl_game',
			'post_status'   => [ 'publish', 'sl-hidden' ],
			'cache_results' => false,
		];

		/** @var WP_Post $game_post */
		foreach ( get_posts( $args ) as $game_post ) {
			$game_posts[ $game_post->ID ] = $game_post;
		}

		// Add extra data to game
		foreach ( $games as $game ) {
			$game->permalink = get_permalink( isset( $game_posts[ $game->game_id ] ) ? $game_posts[ $game->game_id ] : $game->game_id );
			$game->aggtext   = sports_leagues()->game->get_game_aggtext( $game->game_id );
		}

		return $games;
	}

	/**
	 * Get number of games for selected tournament.
	 *
	 * @param $tournament_id
	 *
	 * @return mixed|string
	 * @since 0.5.9
	 */
	public function get_tournament_games_qty( $tournament_id ) {

		static $options = null;

		if ( null === $options ) {
			global $wpdb;

			$options = [];

			$games_qty = $wpdb->get_results(
				"
				SELECT COUNT(*) as qty, tournament_id
				FROM {$wpdb->prefix}sl_games
				GROUP BY tournament_id
				"
			);

			if ( ! empty( $games_qty ) && is_array( $games_qty ) ) {
				$options = wp_list_pluck( $games_qty, 'qty', 'tournament_id' );
			}
		}

		return isset( $options[ $tournament_id ] ) ? $options[ $tournament_id ] : '';
	}

	/**
	 * Get number of games for selected tournament stage.
	 *
	 * @param $stage_id
	 *
	 * @return mixed|string
	 * @since 0.5.9
	 */
	public function get_stages_games_qty( $stage_id ) {

		static $options = null;

		if ( null === $options ) {
			global $wpdb;

			$options = [];

			$games_qty = $wpdb->get_results(
				"
				SELECT COUNT(*) as qty, stage_id
				FROM {$wpdb->prefix}sl_games
				GROUP BY stage_id
				"
			);

			if ( ! empty( $games_qty ) && is_array( $games_qty ) ) {
				$options = wp_list_pluck( $games_qty, 'qty', 'stage_id' );
			}
		}

		return isset( $options[ $stage_id ] ) ? $options[ $stage_id ] : '';
	}

	/**
	 * Get competition data.
	 *
	 * @param $id
	 *
	 * @return object|bool
	 *
	 * @since 0.11.0
	 */
	public function get_tournament( $id ) {
		$tournament_obj = array_values( wp_list_filter( $this->get_tournaments(), [ 'id' => absint( $id ) ] ) );

		return empty( $tournament_obj ) ? false : $tournament_obj[0];
	}
}
