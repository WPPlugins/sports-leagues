<?php
/**
 * Sports Leagues :: Standing.
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Standing {

	/**
	 * Meta flag: 'yes' = the standing follows the Standing Rules tab (ranking + columns); missing = Custom.
	 *
	 * @since 0.15.0
	 */
	const USE_GLOBAL_META = '_sl_use_global';

	/**
	 * Starting-value fields (`_sl_table_initial`) => the core column calculate_standing() adds each to.
	 *
	 * @since 0.15.0
	 */
	const INITIAL_FIELD_COLUMNS = [
		'played' => 'played',
		'w'      => 'all_win',
		'd'      => 'draw',
		'l'      => 'all_loss',
		'sf'     => 'sf',
		'sa'     => 'sa',
		'pts'    => 'pts',
	];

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
		$this->register_post_type();

		// Run hooks
		$this->hooks();
	}

	/**
	 * Register Custom Post Type
	 *
	 * @since 0.1.0
	 */
	public function register_post_type() {

		// Register this CPT.
		$labels = [
			'name'               => _x( 'Standing', 'Post type general name', 'sports-leagues' ),
			'singular_name'      => _x( 'Standing', 'Post type singular name', 'sports-leagues' ),
			'menu_name'          => _x( 'Standings', 'Admin Menu text', 'sports-leagues' ),
			'name_admin_bar'     => _x( 'Standing', 'Add New on Toolbar', 'sports-leagues' ),
			'add_new'            => __( 'Add New', 'sports-leagues' ),
			'add_new_item'       => __( 'Add New Standing', 'sports-leagues' ),
			'new_item'           => __( 'New Standing', 'sports-leagues' ),
			'edit_item'          => __( 'Edit Standing', 'sports-leagues' ),
			'view_item'          => __( 'View Standing', 'sports-leagues' ),
			'all_items'          => __( 'Standings', 'sports-leagues' ),
			'search_items'       => __( 'Search Standings', 'sports-leagues' ),
			'not_found'          => __( 'No Standings found.', 'sports-leagues' ),
			'not_found_in_trash' => __( 'No Standings found in Trash.', 'sports-leagues' ),
		];

		$args = [
			'capability_type'    => 'post',
			'has_archive'        => false,
			'hierarchical'       => false,
			'labels'             => $labels,
			'public'             => false,
			'publicly_queryable' => false,
			'rewrite'            => false,
			'show_in_admin_bar'  => false,
			'show_ui'            => true,
			'supports'           => false,
			'show_in_menu'       => 'edit.php?post_type=sl_tournament',
		];

		$capabilities = Sports_Leagues::get_admin_only_capabilities();
		if ( ! empty( $capabilities ) ) {
			$args['capabilities'] = $capabilities;
		}

		register_post_type( 'sl_standing', $args );
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since  0.1.0
	 */
	public function hooks() {

		// Init metabox
		add_action( 'load-post.php', [ $this, 'init_metaboxes' ] );
		add_action( 'load-post-new.php', [ $this, 'init_metaboxes' ] );

		add_action( 'save_post_sl_standing', [ $this, 'save_metabox' ], 10, 2 );

		add_action( 'admin_enqueue_scripts', [ $this, 'admin_enqueue_scripts' ] );

		// Display recalculated notice
		add_action( 'admin_notices', [ $this, 'display_admin_standing_notice' ] );

		// Modifies columns in Admin tables
		add_action( 'manage_sl_standing_posts_custom_column', [ $this, 'columns_display' ], 10, 2 );
		add_filter( 'manage_edit-sl_standing_columns', [ $this, 'columns' ] );
		add_filter( 'manage_edit-sl_standing_sortable_columns', [ $this, 'sortable_columns' ] );

		add_filter( 'sports-leagues/tmpl-standing/columns_order', [ $this, 'change_columns_order' ], 10, 3 );

		// Admin Table filters
		add_filter( 'disable_months_dropdown', [ $this, 'disable_months_dropdown' ], 10, 2 );
		add_action( 'restrict_manage_posts', [ $this, 'add_more_filters' ] );
		add_filter( 'pre_get_posts', [ $this, 'handle_custom_filter' ] );

		add_action( 'admin_menu', [ $this, 'register_settings_menu' ] );

		add_filter(
			'list_table_primary_column',
			function ( $default, $screen_id ) {
				if ( 'edit-sl_standing' === $screen_id ) {
					return 'sl_standing_info';
				}

				return $default;
			},
			10,
			2
		);

		add_action( 'add_meta_boxes_sl_standing', [ $this, 'remove_term_metaboxes' ] );

		// Standing editor (0.15.0 5d.3r, boards 15 / 15b / 15c): one column, WP's boxes hidden from the first paint.
		add_filter( 'admin_body_class', [ $this, 'editor_body_class' ] );
		add_filter( 'get_user_option_screen_layout_sl_standing', [ $this, 'editor_screen_layout' ] );
	}

	/**
	 * Whether the current admin screen is the editor of a set-up standing.
	 *
	 * @since 0.15.0
	 * @return bool
	 */
	private function is_editor_screen(): bool {

		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;

		if ( ! $screen || 'post' !== $screen->base || 'sl_standing' !== $screen->post_type ) {
			return false;
		}

		$post_id = isset( $_GET['post'] ) ? absint( $_GET['post'] ) : 0; // phpcs:ignore WordPress.Security.NonceVerification

		return $post_id && 'yes' === get_post_meta( $post_id, '_sl_fixed', true );
	}

	/**
	 * Standing editor screen: hide WP's own boxes from the first paint (the team editor owns the styles).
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
	 * One column on the standing screen: the editor is the whole page.
	 *
	 * @since 0.15.0
	 * @return int
	 */
	public function editor_screen_layout() {
		return 1;
	}

	/**
	 * Register Settings Menu
	 *
	 * @return void
	 */
	public function register_settings_menu() {
		add_submenu_page(
			'sports-leagues',
			esc_html__( 'Standing Settings', 'sports-leagues' ),
			esc_html__( 'Standing Settings', 'sports-leagues' ),
			'manage_options',
			'sl-standing-settings',
			[ $this, 'render_settings_page' ]
		);
	}

	/**
	 * Rendering Settings page
	 */
	public function render_settings_page() {

		// Check that the user has the required capability
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'sports-leagues' ) );
		}

		// One screen for both plugins since 0.15.0: Premium adds its part to the tab payload (standing_rules filter).
		Sports_Leagues::include_file( 'admin/views/standing-settings' );
	}

	/**
	 * Whether a standing follows the Standing Rules tab (ranking + columns) instead of its own copies.
	 *
	 * Missing flag = Custom: standings made before 0.15.0, by the SportsPress import or the API wizards.
	 *
	 * @since 0.15.0
	 *
	 * @param int $standing_id Standing ID.
	 *
	 * @return bool
	 */
	public function uses_global_rules( $standing_id ): bool {
		return 'yes' === get_post_meta( absint( $standing_id ), self::USE_GLOBAL_META, true );
	}

	/**
	 * Link a standing to the Standing Rules tab, or make it Custom.
	 *
	 * Linking drops the standing's own copies (the board's "Back to global"). Custom keeps whatever
	 * copies the caller writes next (the editor's "Customize" posts them).
	 *
	 * @since 0.15.0
	 *
	 * @param int  $standing_id Standing ID.
	 * @param bool $use_global  True = follow the tab.
	 *
	 * @return void
	 */
	public function set_use_global( int $standing_id, bool $use_global ) {

		if ( ! $use_global ) {
			delete_post_meta( $standing_id, self::USE_GLOBAL_META );

			return;
		}

		update_post_meta( $standing_id, self::USE_GLOBAL_META, 'yes' );

		foreach ( $this->get_custom_rules_meta_keys() as $meta_key ) {
			delete_post_meta( $standing_id, $meta_key );
		}
	}

	/**
	 * Meta keys that hold a Custom standing's own ranking + columns (not its values).
	 *
	 * @since 0.15.0
	 *
	 * @return string[]
	 */
	public function get_custom_rules_meta_keys(): array {

		/**
		 * Filters the meta keys a Custom standing keeps its own ranking + columns in (Premium adds its two).
		 *
		 * @since 0.15.0
		 *
		 * @param string[] $meta_keys Meta keys.
		 */
		return (array) apply_filters( 'sports-leagues/standing/custom_rules_meta_keys', [ '_sl_ranking_rules_current', '_sl_columns_order', '_sl_columns_mini_order' ] );
	}

	/**
	 * Read one ranking / columns meta of a standing: its own when Custom, the Standing Rules tab's when linked.
	 *
	 * Linked values come in the stored shape, so readers don't change: `_sl_ranking_rules_current` a comma
	 * list, the column lists a JSON string. Premium maps its keys through the filter.
	 *
	 * @since 0.15.0
	 *
	 * @param int    $standing_id Standing ID.
	 * @param string $meta_key    One of get_custom_rules_meta_keys().
	 *
	 * @return string
	 */
	public function get_rules_meta( $standing_id, string $meta_key ): string {

		if ( ! $this->uses_global_rules( $standing_id ) ) {
			$value = get_post_meta( absint( $standing_id ), $meta_key, true );

			return is_string( $value ) ? $value : '';
		}

		$rules  = $this->get_rules_settings();
		$global = [
			'_sl_ranking_rules_current' => implode( ',', $rules['ranking'] ),
			'_sl_columns_order'         => (string) wp_json_encode( $rules['col_order'] ),
			'_sl_columns_mini_order'    => (string) wp_json_encode( $rules['col_order_mini'] ),
		];

		/**
		 * Filters the Standing Rules tab values a linked standing reads, keyed by the Custom meta key.
		 *
		 * @since 0.15.0
		 *
		 * @param string[] $global Meta key => value in the stored shape.
		 * @param array    $rules  get_rules_settings().
		 */
		$global = apply_filters( 'sports-leagues/standing/global_rules_meta', $global, $rules );

		return isset( $global[ $meta_key ] ) && is_string( $global[ $meta_key ] ) ? $global[ $meta_key ] : '';
	}

	/**
	 * IDs of the set-up standings that follow the Standing Rules tab (frozen included), oldest first.
	 *
	 * @since 0.15.0
	 *
	 * @return int[]
	 */
	public function get_linked_standing_ids(): array {

		$ids = get_posts(
			[
				'post_type'   => 'sl_standing',
				'post_status' => 'any',
				'numberposts' => -1,
				'fields'      => 'ids',
				'orderby'     => 'ID',
				'order'       => 'ASC',
				'meta_query'  => [ // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
					[
						'key'   => self::USE_GLOBAL_META,
						'value' => 'yes',
					],
					[
						'key'   => '_sl_fixed',
						'value' => 'yes',
					],
				],
			]
		);

		return array_map( 'absint', $ids );
	}

	/**
	 * Recalculate one batch of linked standings (the Standing Rules tab calls it after a ranking / column change).
	 *
	 * @since 0.15.0
	 *
	 * Pages by ID, not by position: a standing linked, unlinked or deleted between two calls
	 * can't shift the list and get one skipped or done twice.
	 *
	 * @param int $after_id Last standing ID done (0 = start).
	 * @param int $limit    Batch size.
	 *
	 * @return array { last_id: int, done: int, total: int, recalculated: int, finished: bool }
	 *               `done` = linked standings up to `last_id`, skipped (frozen) ones included.
	 */
	public function recalculate_linked_batch( int $after_id, int $limit = 10 ): array {

		$ids          = $this->get_linked_standing_ids();
		$remaining    = array_values(
			array_filter(
				$ids,
				static function ( $id ) use ( $after_id ) {
					return $id > $after_id;
				}
			)
		);
		$batch        = array_slice( $remaining, 0, max( 1, $limit ) );
		$last_id      = $batch ? (int) end( $batch ) : max( 0, $after_id );
		$recalculated = 0;

		foreach ( $batch as $standing_id ) {
			$recalculated += $this->recalculate_standing( $standing_id ) ? 1 : 0;
		}

		return [
			'last_id'      => $last_id,
			'done'         => count( $ids ) - count( $remaining ) + count( $batch ),
			'total'        => count( $ids ),
			'recalculated' => $recalculated,
			'finished'     => count( $remaining ) <= count( $batch ),
		];
	}

	/**
	 * The columns a standing shows when no list was ever saved. A sport loaded from its preset that can't end
	 * level gets no Draws column. A site that never loaded a preset (every upgraded one) keeps all five.
	 *
	 * @since 0.15.0
	 *
	 * @return string[]
	 */
	public static function get_default_columns(): array {

		$columns = [ 'played', 'all_win', 'draw', 'all_loss', 'pts' ];
		$marker  = Sports_Leagues_Config::get_preset_marker();

		if ( $marker['core']
			&& in_array( $marker['sport'], Sports_Leagues_Config::NO_DRAW_SPORTS, true )
			&& Sports_Leagues_Config::get_value( 'sport', '' ) === $marker['sport']
		) {
			return array_values( array_diff( $columns, [ 'draw' ] ) );
		}

		return $columns;
	}

	/**
	 * Standing Rules tab (Sport Setup): the stored ranking + column lists, normalized.
	 *
	 * Lists hold every built-in column once (missing ones hidden at the end), `display` and `pin` as booleans.
	 * A list never saved with pins gets the default ones: Played + the first ranking rule's column.
	 * Premium adds `pro` (ranking + columns) through the filter.
	 *
	 * @since 0.15.0
	 *
	 * @return array {
	 *     @type string[] $ranking        Rule slugs, first decides first.
	 *     @type array    $col_order      Main table: [ { slug, display, pin } ].
	 *     @type array    $col_order_mini Mini table: same shape.
	 * }
	 */
	public function get_rules_settings(): array {

		$ranking = get_option( 'sl_standing_settings__ranking' );

		// The old Standing Settings screen showed these three when nothing was saved.
		$ranking = is_array( $ranking ) ? array_values( array_intersect( array_filter( $ranking, 'is_string' ), Sports_Leagues_Config::STANDING_COLUMNS ) ) : [ 'pts', 'ratio', 'sd' ];

		$output = [
			'ranking'        => $ranking,
			// Never saved: the columns the standing templates ( full + mini ) show for a standing with no list ( owner DAS, Phase 7 board 24 ).
			'col_order'      => $this->normalize_column_order( get_option( 'sl_standing_settings__col_order' ), self::get_default_columns(), $ranking ),
			'col_order_mini' => $this->normalize_column_order( get_option( 'sl_standing_settings__col_order_mini' ), self::get_default_columns(), $ranking ),
		];

		/**
		 * Filters the Standing Rules tab data (Premium adds `pro`).
		 *
		 * @since 0.15.0
		 *
		 * @param array $output Ranking + column lists.
		 */
		return apply_filters( 'sports-leagues/sport-setup/standing_rules', $output );
	}

	/**
	 * Normalize one stored column list (legacy entries carry `display` as "1" / "" and a stale `name`).
	 *
	 * @since 0.15.0
	 *
	 * @param mixed    $stored        Stored option value.
	 * @param string[] $default_shown Columns shown when the list was never saved.
	 * @param string[] $ranking       Ranking rule slugs (default pins).
	 *
	 * @return array [ { slug, display, pin } ] in table order.
	 */
	private function normalize_column_order( $stored, array $default_shown, array $ranking ): array {

		$columns  = [];
		$has_pins = false;

		foreach ( is_array( $stored ) ? $stored : [] as $entry ) {
			$entry = (array) $entry;
			$slug  = isset( $entry['slug'] ) && is_string( $entry['slug'] ) ? $entry['slug'] : '';

			if ( ! in_array( $slug, Sports_Leagues_Config::STANDING_COLUMNS, true ) || isset( $columns[ $slug ] ) ) {
				continue;
			}

			$has_pins         = $has_pins || array_key_exists( 'pin', $entry );
			$columns[ $slug ] = [
				'slug'    => $slug,
				'display' => Sports_Leagues::string_to_bool( $entry['display'] ?? false ),
				'pin'     => Sports_Leagues::string_to_bool( $entry['pin'] ?? false ),
			];
		}

		foreach ( Sports_Leagues_Config::STANDING_COLUMNS as $slug ) {
			if ( ! isset( $columns[ $slug ] ) ) {
				$columns[ $slug ] = [
					'slug'    => $slug,
					// A saved list that lacks a column shows it hidden; a list never saved shows the defaults.
					'display' => ! is_array( $stored ) && in_array( $slug, $default_shown, true ),
					'pin'     => false,
				];
			}
		}

		if ( ! $has_pins ) {
			$pinned = [ 'played', $ranking[0] ?? '' ];

			foreach ( $columns as $slug => $column ) {
				$columns[ $slug ]['pin'] = in_array( $slug, $pinned, true );
			}
		}

		return array_values( $columns );
	}

	/**
	 * Check a posted Standing Rules body in full: nothing is written here, the caller writes what this returns.
	 *
	 * Free parts (each optional): `ranking` = rule slugs, `col_order` / `col_order_mini` = [ { slug, display, pin } ].
	 * An unknown or repeated slug is refused; columns a list leaves out are added at its end, hidden.
	 * `pro` is checked by Premium through `sports-leagues/sport-setup/standing_writes`; without Premium it's refused.
	 *
	 * @since 0.15.0
	 *
	 * @param array $posted Posted `standing` body.
	 *
	 * @return array|WP_Error Option name => value to store.
	 */
	public function sanitize_rules_settings( array $posted ) {

		$writes = [];

		if ( array_key_exists( 'ranking', $posted ) ) {
			if ( ! is_array( $posted['ranking'] ) || ! array_is_list( $posted['ranking'] ) ) {
				return new WP_Error( 'sl_standing_invalid', __( 'Ranking rules must be a list.', 'sports-leagues' ), [ 'status' => 400 ] );
			}

			$ranking = [];

			foreach ( $posted['ranking'] as $slug ) {
				$slug = is_scalar( $slug ) ? (string) $slug : '';

				if ( ! in_array( $slug, Sports_Leagues_Config::STANDING_COLUMNS, true ) || in_array( $slug, $ranking, true ) ) {
					return new WP_Error(
						'sl_standing_rule_invalid',
						/* translators: %s: ranking rule as posted. */
						sprintf( __( 'Ranking rule "%s" is not a standing column, or is listed twice.', 'sports-leagues' ), $slug ),
						[ 'status' => 400 ]
					);
				}

				$ranking[] = $slug;
			}

			$writes['sl_standing_settings__ranking'] = $ranking;
		}

		foreach ( [
			'col_order'      => 'sl_standing_settings__col_order',
			'col_order_mini' => 'sl_standing_settings__col_order_mini',
		] as $list_key => $option_name ) {

			if ( ! array_key_exists( $list_key, $posted ) ) {
				continue;
			}

			$columns = $this->sanitize_column_order( $posted[ $list_key ] );

			if ( is_wp_error( $columns ) ) {
				return $columns;
			}

			$writes[ $option_name ] = $columns;
		}

		/**
		 * Filters the Standing Rules options to write; Premium checks the posted `pro` part here.
		 *
		 * Return a WP_Error to refuse the whole save.
		 *
		 * @since 0.15.0
		 *
		 * @param array|WP_Error $writes Option name => value.
		 * @param array          $posted Posted `standing` body.
		 */
		$writes = apply_filters( 'sports-leagues/sport-setup/standing_writes', $writes, $posted );

		if ( is_wp_error( $writes ) ) {
			return $writes;
		}

		if ( ! is_array( $writes ) ) {
			return new WP_Error( 'sl_standing_invalid', __( 'Standing rules could not be checked.', 'sports-leagues' ), [ 'status' => 500 ] );
		}

		if ( array_key_exists( 'pro', $posted ) && ! isset( $writes['sl_standing_settings_pro__columns'] ) && ! isset( $writes['sl_standing_settings_pro__ranking'] ) ) {
			return new WP_Error( 'sl_standing_premium_only', __( 'Premium standing columns can only be saved with Sports Leagues Premium active.', 'sports-leagues' ), [ 'status' => 400 ] );
		}

		return $writes;
	}

	/**
	 * Check one posted column list.
	 *
	 * @since 0.15.0
	 *
	 * @param mixed $posted Posted list.
	 *
	 * @return array|WP_Error [ { slug, display, pin } ] with every built-in column once.
	 */
	private function sanitize_column_order( $posted ) {

		if ( ! is_array( $posted ) || ! array_is_list( $posted ) ) {
			return new WP_Error( 'sl_standing_invalid', __( 'Standing columns must be a list.', 'sports-leagues' ), [ 'status' => 400 ] );
		}

		$to_bool = static function ( $raw ): bool {
			return is_scalar( $raw ) && Sports_Leagues::string_to_bool( is_string( $raw ) ? strtolower( $raw ) : $raw );
		};

		$columns = [];

		foreach ( $posted as $entry ) {
			$slug = is_array( $entry ) && isset( $entry['slug'] ) && is_scalar( $entry['slug'] ) ? (string) $entry['slug'] : '';

			if ( ! in_array( $slug, Sports_Leagues_Config::STANDING_COLUMNS, true ) || isset( $columns[ $slug ] ) ) {
				return new WP_Error(
					'sl_standing_column_invalid',
					/* translators: %s: column slug as posted. */
					sprintf( __( 'Standing column "%s" is not a built-in column, or is listed twice.', 'sports-leagues' ), $slug ),
					[ 'status' => 400 ]
				);
			}

			$columns[ $slug ] = [
				'slug'    => $slug,
				'display' => $to_bool( $entry['display'] ?? false ),
				'pin'     => $to_bool( $entry['pin'] ?? false ),
			];
		}

		foreach ( Sports_Leagues_Config::STANDING_COLUMNS as $slug ) {
			if ( ! isset( $columns[ $slug ] ) ) {
				$columns[ $slug ] = [
					'slug'    => $slug,
					'display' => false,
					'pin'     => false,
				];
			}
		}

		return array_values( $columns );
	}

	/**
	 * Handle clone standing action.
	 *
	 * @param int $standing_id
	 * @param int $clone_id
	 *
	 * @since 0.9.0
	 */
	public function clone_standing( $standing_id, $clone_id ) {

		if ( ! current_user_can( 'edit_post', $standing_id ) ) {
			return;
		}

		if ( ! absint( $standing_id ) || ! absint( $clone_id ) ) {
			return;
		}

		$meta_fields_to_clone = [
			'_sl_table_initial',
			'_sl_table_colors',
			'_sl_ranking_rules_current',
			'_sl_manual_ordering',
			'_sl_columns_order',
			'_sl_columns_mini_order',
			'_sl_table_notes',
			self::USE_GLOBAL_META,
		];

		/**
		 * Filter Standing Data to clone
		 *
		 * @param array $meta_fields_to_clone Clone data
		 * @param int   $post_id              Standing ID
		 * @param int   $standing_id          New Cloned Standing ID
		 *
		 * @since 0.9.0
		 */
		$meta_fields_to_clone = apply_filters( 'sports-leagues/standing/fields_to_clone', $meta_fields_to_clone, $clone_id, $standing_id );

		foreach ( $meta_fields_to_clone as $meta_key ) {

			$meta_value = get_post_meta( $clone_id, $meta_key, true );

			if ( '' !== $meta_value ) {
				update_post_meta( $standing_id, $meta_key, wp_slash( $meta_value ) );
			}
		}

		update_post_meta( $standing_id, '_sl_cloned', $clone_id );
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

		return 'sl_standing' === $post_type ? true : $disable;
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

		if ( 'sl_standing' === $post_type ) {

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

		if ( 'edit.php' !== $pagenow || 'sl_standing' !== $post_type ) {
			return;
		}

		$sub_query = [];

		/*
		|--------------------------------------------------------------------
		| Filter By Season
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_season = empty( $_GET['_sl_current_season'] ) ? '' : intval( $_GET['_sl_current_season'] );

		if ( $filter_by_season ) {

			$season_args_1 = [
				'numberposts' => - 1,
				'fields'      => 'ids',
				'post_type'   => 'sl_tournament',
				'post_status' => [ 'publish', 'sl-hidden' ],
				'tax_query'   => [
					[
						'taxonomy' => 'sl_season',
						'field'    => 'id',
						'terms'    => [ $filter_by_season ],
					],
				],
			];

			$season_tournament_ids = get_posts( $season_args_1 );

			$season_args_2 = [
				'numberposts'     => - 1,
				'fields'          => 'ids',
				'post_type'       => 'sl_tournament',
				'post_status'     => [ 'publish', 'sl-hidden' ],
				'post_parent__in' => $season_tournament_ids,
			];

			$season_stage_ids = get_posts( $season_args_2 );

			$sub_query[] =
				[
					'key'     => '_sl_stage_id',
					'value'   => $season_stage_ids,
					'compare' => 'IN',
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

			$league_args_1 = [
				'numberposts' => - 1,
				'fields'      => 'ids',
				'post_type'   => 'sl_tournament',
				'post_status' => [ 'publish', 'sl-hidden' ],
				'tax_query'   => [
					[
						'taxonomy' => 'sl_league',
						'field'    => 'id',
						'terms'    => [ $filter_by_league ],
					],
				],
			];

			$league_tournament_ids = get_posts( $league_args_1 );

			$league_args_2 = [
				'numberposts'     => - 1,
				'fields'          => 'ids',
				'post_type'       => 'sl_tournament',
				'post_status'     => [ 'publish', 'sl-hidden' ],
				'post_parent__in' => $league_tournament_ids,
			];

			$league_stage_ids = get_posts( $league_args_2 );

			$sub_query[] =
				[
					'key'   => '_sl_stage_id',
					'value' => $league_stage_ids,
				];
		}

		/*
		|--------------------------------------------------------------------
		| Filter By Tournament (Dashboard link, 0.15.0): standings of its stages
		|--------------------------------------------------------------------
		*/
		// phpcs:ignore WordPress.Security.NonceVerification
		$filter_by_tournament = empty( $_GET['_sl_tournament_id'] ) ? 0 : absint( $_GET['_sl_tournament_id'] );

		if ( $filter_by_tournament ) {
			$tournament_stage_ids = get_posts(
				[
					'numberposts' => - 1,
					'fields'      => 'ids',
					'post_type'   => 'sl_tournament',
					'post_status' => [ 'publish', 'sl-hidden' ],
					'post_parent' => $filter_by_tournament,
				]
			);

			$sub_query[] =
				[
					'key'     => '_sl_stage_id',
					'value'   => $tournament_stage_ids ?: [ 0 ],
					'compare' => 'IN',
				];
		}

		/*
		|--------------------------------------------------------------------
		| Join All values to main query
		|--------------------------------------------------------------------
		*/
		if ( ! empty( $sub_query ) ) {
			$query->set(
				'meta_query',
				[
					array_merge( [ 'relation' => 'AND' ], $sub_query ),
				]
			);
		}
	}

	/**
	 * Change order for standing columns.
	 *
	 * @param array  $columns
	 * @param int    $standing_id Standing ID
	 * @param string $layout      Standing ID
	 *
	 * @return array
	 * @since 0.5.2
	 */
	public function change_columns_order( $columns, $standing_id, $layout ) {

		$meta_field    = 'mini' === $layout ? '_sl_columns_mini_order' : '_sl_columns_order';
		$columns_order = json_decode( $this->get_rules_meta( $standing_id, $meta_field ) );

		if ( $columns_order && is_array( $columns_order ) ) {

			$columns = [];

			foreach ( $columns_order as $col ) {
				if ( Sports_Leagues::string_to_bool( $col->display ) ) {
					$columns[] = $col->slug;
				}
			}
		}

		return $columns;
	}

	/**
	 * Registers admin columns to display. Hooked in via CPT_Core.
	 *
	 * @param array $columns Array of registered column names/labels.
	 *
	 * @return array          Modified array.
	 */
	public function sortable_columns( $sortable_columns ) {

		return array_merge( $sortable_columns, [ 'standing_id' => 'ID' ] );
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
			'sl_standing_info'   => esc_html__( 'Tournament', 'sports-leagues' ),
			'sl_standing_logo'   => esc_html__( 'Logo', 'sports-leagues' ),
			'sl_standing_stage'  => esc_html__( 'Stage', 'sports-leagues' ),
			'sl_standing_group'  => esc_html__( 'Group', 'sports-leagues' ),
			'sl_standing_season' => esc_html__( 'Season', 'sports-leagues' ),
			'sl_standing_teams'  => esc_html__( 'Teams', 'sports-leagues' ),
			'standing_id'        => esc_html__( 'ID', 'sports-leagues' ),
		];

		// Merge old and new columns
		$columns = array_merge( $new_columns, $columns );

		// Change columns order
		$new_columns_order = [
			'cb',
			'sl_standing_info',
			'sl_standing_logo',
			'sl_standing_stage',
			'sl_standing_group',
			'sl_standing_season',
			'sl_standing_teams',
			'standing_id',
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
	 * @param array   $column   Column currently being rendered.
	 * @param integer $post_id  ID of post to display column for.
	 *
	 * @since  0.1.0
	 */
	public function columns_display( $column, $post_id ) {

		$standing_info  = $this->get_standing_info( $post_id );
		$tournament_obj = sports_leagues()->tournament->get_tournament( $standing_info['tournament_id'] );

		switch ( $column ) {

			case 'sl_standing_info':
				if ( ! empty( $standing_info['tournament'] ) ) {
					echo esc_html( $standing_info['tournament'] );
				}

				$clone_link = admin_url( 'post-new.php?post_type=sl_standing&clone_id=' . intval( $post_id ) );
				echo '&nbsp;&nbsp;|&nbsp;&nbsp;<a href="' . esc_url( $clone_link ) . '">' . esc_html__( 'Clone', 'sports-leagues' ) . '</a>';

				break;

			case 'sl_standing_logo':
				if ( ! empty( $tournament_obj->logo ) ) {
					echo get_the_post_thumbnail( $standing_info['tournament_id'], 'thumbnail' );
				}

				break;

			case 'sl_standing_stage':
				// Stage
				if ( ! empty( $standing_info['stage'] ) ) {
					echo esc_html( $standing_info['stage'] ) . ' (ID:' . absint( $standing_info['stage_id'] ) . ')';
				}

				// Round
				if ( ! empty( $standing_info['round'] ) ) {
					echo '<br>' . esc_html__( 'Round', 'sports-leagues' ) . ': ' . esc_html( $standing_info['round'] );
				}

				break;

			case 'sl_standing_group':
				// Group
				if ( ! empty( $standing_info['group_id'] ) ) {
					echo esc_html( $standing_info['group'] ) . ' (ID:' . absint( $standing_info['group_id'] ) . ')';
				} else {
					?>
					<svg class="anwp-icon anwp-icon--octi anwp-icon--s24" style="color: #cb0404; fill: currentColor;">
						<use xlink:href="#icon-alert"></use>
					</svg>
					<div style="color: #cb0404;">
						<?php echo esc_html__( "Standing Table's group not exists", 'sports-leagues' ); ?>
					</div>
					<?php
				}

				break;

			case 'sl_standing_season':
				if ( ! empty( $tournament_obj->season_text ) ) {
					echo esc_html( $tournament_obj->season_text );
				}

				break;

			case 'sl_standing_teams':
				$teams_ids = $this->plugin->tournament->get_stage_teams( $standing_info['stage_id'], $standing_info['group_id'] );

				if ( ! empty( $teams_ids ) ) {
					?>
					<div class="p-2" style="display: flex; align-items: center; flex-wrap: wrap;">
						<?php
						foreach ( $teams_ids as $team_id ) :
							$team_obj = sports_leagues()->team->get_team_by_id( $team_id );

							if ( empty( $team_obj ) ) {
								continue;
							}
							?>
							<div style="display: flex; align-items: center; border-right: 1px solid #bbb; margin-bottom: 5px; margin-right: 8px; padding-right: 8px;">
								<?php if ( $team_obj->logo ) : ?>
									<img src="<?php echo esc_html( $team_obj->logo ); ?>" alt="" width="20" height="20" style="object-fit: contain; margin-right: 5px;">
								<?php endif; ?>
								<?php echo esc_html( $team_obj->title ); ?>
							</div>
						<?php endforeach; ?>
					</div>
					<?php
				}

				break;

			case 'standing_id':
				echo (int) $post_id;

				break;

		}
	}

	/**
	 * Get list of Standings.
	 *
	 * @return array
	 * @since 0.5.11
	 */
	public function get_standing_options() {

		static $options = null;

		if ( null === $options ) {

			$options = [];

			$posts = get_posts(
				[
					'numberposts' => - 1,
					'post_type'   => 'sl_standing',
					'post_status' => [ 'publish', 'sl-hidden' ],
				]
			);

			/** @var WP_Post $post */
			foreach ( $posts as $post ) {
				$options[ $post->ID ] = $this->get_standing_title( $post->ID );
			}

			asort( $options );
		}

		return $options;
	}

	/**
	 * Get list of Standings.
	 *
	 * @return array
	 * @since 0.5.11
	 */
	public function get_standings() {

		static $options = null;

		if ( null === $options ) {

			$options = [];

			$posts = get_posts(
				[
					'numberposts' => - 1,
					'post_type'   => 'sl_standing',
					'post_status' => [ 'publish', 'sl-hidden' ],
				]
			);

			/** @var WP_Post $post */
			foreach ( $posts as $post ) {
				$options[] = [
					'id'       => $post->ID,
					'stage_id' => get_post_meta( $post->ID, '_sl_stage_id', true ),
					'group_id' => get_post_meta( $post->ID, '_sl_group_id', true ),
				];
			}
		}

		return $options;
	}

	/**
	 * Returns recommended standing title.
	 *
	 * @param int $standing_id
	 *
	 * @return string
	 * @since 0.1.0
	 */
	public function get_standing_title( $standing_id ) {

		$data = [];

		foreach ( $this->get_standing_info( $standing_id ) as $standing_prop => $standing_info ) {
			if ( ! empty( $standing_info ) && ! in_array( $standing_prop, [ 'stage_id', 'group_id', 'tournament_id' ], true ) ) {
				$data[] = $standing_info;
			}
		}

		return implode( ' - ', $data );
	}

	/**
	 * Returns array of standing info.
	 *
	 * @param int $standing_id
	 *
	 * @return array
	 * @since 0.1.0
	 */
	public function get_standing_info( $standing_id ) {
		$output = [
			'tournament' => '',
			'stage'      => '',
			'stage_id'   => '',
			'round'      => '',
			'group'      => '',
			'group_id'   => '',
		];

		$group_id = (int) get_post_meta( $standing_id, '_sl_group_id', true );
		$stage_id = (int) get_post_meta( $standing_id, '_sl_stage_id', true );

		if ( empty( $group_id ) || empty( $stage_id ) ) {
			return $output;
		}

		$stage = get_post( $stage_id );

		if ( ! $stage instanceof WP_Post ) {
			return $output;
		}

		// Set Stage
		$output['stage']    = $stage->post_title;
		$output['stage_id'] = $stage_id;

		// Set Tournament title (parent)
		$output['tournament']    = $stage->post_parent ? get_the_title( $stage->post_parent ) : '';
		$output['tournament_id'] = $stage->post_parent ?: '';

		// Parse groups & rounds
		$groups   = json_decode( get_post_meta( $stage_id, '_sl_groups', true ) );
		$round_id = '';

		if ( is_array( $groups ) ) {
			foreach ( $groups as $group ) {
				if ( $group->id === $group_id ) {
					$output['group']    = isset( $group->title ) ? $group->title : '';
					$output['group_id'] = $group_id;
					$round_id           = isset( $group->round ) ? $group->round : '';
				}
			}
		}

		if ( intval( $round_id ) ) {
			$rounds = json_decode( get_post_meta( $stage_id, '_sl_rounds', true ) );

			if ( is_array( $rounds ) && count( $rounds ) > 1 ) {
				foreach ( $rounds as $round ) {
					if ( $round->id === $round_id ) {
						$output['round'] = isset( $round->title ) ? $round->title : '';
					}
				}
			}
		}

		return $output;
	}

	/**
	 * Meta box initialization.
	 *
	 * @since  0.1.0
	 */
	public function init_metaboxes() {
		add_action(
			'add_meta_boxes',
			function ( $post_type ) {
				if ( 'sl_standing' === $post_type ) {
					add_meta_box(
						'sl_standing_metabox',
						__( 'Standing', 'sports-leagues' ),
						[ $this, 'render_metabox' ],
						$post_type,
						'normal',
						'high'
					);
				}
			}
		);
	}

	/**
	 * Render Meta Box content for Competition Stages.
	 *
	 * @param WP_Post $post The post object.
	 *
	 * @since  0.1.0
	 */
	public function render_metabox( $post ) {

		// Add nonce for security and authentication.
		wp_nonce_field( 'anwp_save_metabox_' . $post->ID, 'anwp_metabox_nonce' );

		if ( 'yes' === get_post_meta( $post->ID, '_sl_fixed', true ) ) :

			/**
			 * Before Standing edit form
			 *
			 * @param int $post WP_Post
			 *
			 * @since 0.9.3
			 */
			do_action( 'sports-leagues/standing/above_edit_form', $post );
			?>
			<div id="sl-app-standing" class="sl-te-app"><div class="sl-te-loading"><span class="spinner is-active"></span></div></div>
			<input type="hidden" value="yes" name="_sl_fixed">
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
		<?php else : ?>

			<?php $groups_available = $this->get_tournament_groups_without_standing(); ?>
			<script type="text/javascript">
				window._slGroupsAvailable = <?php echo wp_json_encode( $groups_available ); ?>;
				window._slStandingPrefill = <?php echo wp_json_encode( $this->get_standing_prefill( $groups_available ) ); ?>;
			</script>

			<?php
			/*
			|--------------------------------------------------------------------
			| Clone Standing
			|--------------------------------------------------------------------
			*/
			$clone_id = empty( $_GET['clone_id'] ) ? 0 : absint( $_GET['clone_id'] ); // phpcs:ignore WordPress.Security.NonceVerification

			if ( $clone_id ) :
				?>
				<div class="anwp-b-wrap">
					<div class="alert alert-info mb-4">
						<b><?php echo esc_html__( 'Cloning Standing Table', 'sports-leagues' ); ?>:</b> <?php echo esc_html( $this->get_standing_title( $clone_id ) ); ?> (ID: <?php echo absint( $clone_id ); ?>)
					</div>
				</div>
				<input type="hidden" name="_clone_id" value="<?php echo absint( $clone_id ); ?>">
			<?php endif; ?>

			<div id="sl-app-standing-setup"></div>
			<?php
		endif;
	}

	/**
	 * Display successful recalculated text.
	 *
	 * @since 0.1.0
	 */
	public function display_admin_standing_notice() {

		if ( get_transient( 'sl-admin-standing-recalculated' ) ) :
			?>
			<div class="notice notice-success is-dismissible anwp-visible-after-header">
				<p><?php echo esc_html( get_transient( 'sl-admin-standing-recalculated' ) ); ?></p>
			</div>
			<?php
			delete_transient( 'sl-admin-standing-recalculated' );
		endif;
	}

	/**
	 * Load admin scripts and styles
	 *
	 * @param string $hook_suffix The current admin page.
	 *
	 * @since 0.1.0
	 */
	public function admin_enqueue_scripts( $hook_suffix ) {

		$current_screen = get_current_screen();

		if ( 'post.php' === $hook_suffix && 'sl_standing' === $current_screen->id ) {

			$post_id = get_the_ID();

			if ( 'yes' === get_post_meta( $post_id, '_sl_fixed', true ) ) {
				// JSON, not wp_localize_script(): it keeps booleans and numbers and doesn't entity-decode the notes.
				wp_add_inline_script( 'sl_admin', 'window._slStandingEditor = ' . wp_json_encode( $this->get_editor_payload( $post_id ) ) . ';', 'before' );
			}
		}
	}

	/**
	 * A stored JSON meta value, decoded to arrays (null when missing or not JSON).
	 *
	 * @param int    $post_id  Post ID.
	 * @param string $meta_key Meta key.
	 *
	 * @return array|null
	 * @since 0.15.0
	 */
	private function get_json_meta( int $post_id, string $meta_key ) {

		$value = get_post_meta( $post_id, $meta_key, true );
		$value = is_string( $value ) && '' !== $value ? json_decode( $value, true ) : null;

		return is_array( $value ) ? $value : null;
	}

	/**
	 * Header of the standing editor: where the table sits and when it was last calculated (board 15).
	 *
	 * @param int $post_id Standing ID.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_editor_header( int $post_id ): array {

		$info          = $this->get_standing_info( $post_id );
		$tournament_id = absint( $info['tournament_id'] ?? 0 );
		$tournament    = $tournament_id ? $this->plugin->tournament->get_tournament( $tournament_id ) : false;
		$last_recalc   = (string) get_post_meta( $post_id, '_sl_last_recalc', true );
		$date_format   = get_option( 'date_format' ) . ' @ ' . get_option( 'time_format' );
		$recalc        = '';

		if ( $last_recalc && strtotime( $last_recalc . ' UTC' ) ) {
			/* translators: %s: date and time of the last recalculation. */
			$recalc = sprintf( __( 'Recalculated %s', 'sports-leagues' ), wp_date( $date_format, strtotime( $last_recalc . ' UTC' ) ) );
		} elseif ( $this->is_frozen( $post_id ) && get_post_meta( $post_id, Sports_Leagues_SP_Writer::SLUG_KEY, true ) ) {
			/* translators: %s: date and time of the SportsPress import. */
			$recalc = sprintf( __( 'Imported %s', 'sports-leagues' ), get_the_date( $date_format, $post_id ) );
		}

		return [
			'tournament'  => $info['tournament'],
			'stage'       => $info['stage'],
			'round'       => $info['round'],
			'group'       => $info['group'],
			'logo'        => $tournament_id ? (string) get_the_post_thumbnail_url( $tournament_id, 'thumbnail' ) : '',
			'league'      => is_object( $tournament ) ? $tournament->league_text : '',
			'season'      => is_object( $tournament ) ? $tournament->season_text : '',
			'recalc'      => $recalc,
			'needsRecalc' => $this->needs_recalc( $post_id ),
			'sportspress' => (bool) get_post_meta( $post_id, Sports_Leagues_SP_Writer::SLUG_KEY, true ),
		];
	}

	/**
	 * Everything the standing editor starts from (0.15.0 5d.3r, boards 15 / 15b / 15c): one app for free + Premium.
	 *
	 * Premium adds `pro` (and the Results matrix format) through `sports-leagues/standing/editor_payload`.
	 * The Starting Values + Notes cards (5d.3) read `teams`, `columns`, `initial`, `frozen`, `tableNotes` and `strings`.
	 *
	 * @param int $post_id Standing ID.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function get_editor_payload( int $post_id ): array {

		$teams    = [];
		$stage_id = (int) get_post_meta( $post_id, '_sl_stage_id', true );
		$group_id = (int) get_post_meta( $post_id, '_sl_group_id', true );
		$stage    = $stage_id ? get_post( $stage_id ) : null;

		foreach ( $this->plugin->tournament->get_stage_teams( $stage_id, $group_id ) as $team_id ) {
			$team = $this->plugin->team->get_team_by_id( $team_id );

			if ( is_object( $team ) && $team->title ) {
				$teams[] = [
					'id'   => (int) $team_id,
					'name' => $team->title,
					'logo' => $team->logo ? $team->logo : '',
				];
			}
		}

		// Starting-value fields => the standing column each adds to (its label comes from Standing Rules).
		$standing_config = $this->plugin->config->get_standing_config();
		$columns         = [];
		$default_abbr    = [
			'played' => 'GP',
			'w'      => 'W',
			'd'      => 'D',
			'l'      => 'L',
			'sf'     => 'SF',
			'sa'     => 'SA',
			'pts'    => 'Pts',
		];

		foreach ( self::INITIAL_FIELD_COLUMNS as $field => $column ) {
			$config = $standing_config[ $column ] ?? [];

			$columns[] = [
				'field' => $field,
				'abbr'  => isset( $config['abbr'] ) && $config['abbr'] !== $column ? $config['abbr'] : $default_abbr[ $field ],
				'name'  => $config['name'] ?? $field,
			];
		}

		$initial = [];

		foreach ( $this->get_table_initial( $post_id ) as $team_id => $row ) {
			unset( $row['note'] );

			if ( array_filter( $row ) ) {
				$initial[ (string) $team_id ] = $row;
			}
		}

		$ranking = (string) get_post_meta( $post_id, '_sl_ranking_rules_current', true );

		if ( '' === $ranking ) {
			$ranking = get_option( 'sl_standing_settings__ranking' );
			$ranking = is_array( $ranking ) && $ranking ? array_values( $ranking ) : [ 'pts', 'ratio' ];
		} else {
			$ranking = explode( ',', $ranking );
		}

		$columns_order      = $this->get_json_meta( $post_id, '_sl_columns_order' );
		$columns_mini_order = $this->get_json_meta( $post_id, '_sl_columns_mini_order' );
		$default_order      = get_option( 'sl_standing_settings__col_order' );
		$default_mini_order = get_option( 'sl_standing_settings__col_order_mini' );

		$payload = [
			'isPremium'      => false,
			'postId'         => $post_id,
			'header'         => $this->get_editor_header( $post_id ),
			'urls'           => [
				'tournament' => $stage && $stage->post_parent ? (string) get_edit_post_link( $stage->post_parent, 'raw' ) : '',
				'stage'      => $stage ? (string) get_edit_post_link( $stage->ID, 'raw' ) : '',
				'sportSetup' => admin_url( 'admin.php?page=sl-configurator' ),
				'rules'      => admin_url( 'admin.php?page=sl-standing-settings' ),
			],
			// Ranking and Columns card (5d.3r r.3): the Standing Rules tab values (with Premium's `pro`), the Global
			// view and the copy a standing starts from when it's made Custom. Structure = the sport (draws, Add Column sample).
			'rules'          => $this->get_rules_settings(),
			'structure'      => [
				'sport' => Sports_Leagues_Config::get_value( 'sport', '' ),
			],
			// Values both plans post (core save reads them).
			'manualOrdering' => 'yes' === get_post_meta( $post_id, '_sl_manual_ordering', true ),
			'tableColors'    => (object) ( $this->get_json_meta( $post_id, '_sl_table_colors' ) ?? [] ),
			'hidePoints'     => 'hide' === Sports_Leagues_Config::get_value( 'standing_points_hide' ),
			'points'         => [
				'ft_win'   => Sports_Leagues_Config::get_value( 'points_ft_win', '-' ),
				'ov_win'   => Sports_Leagues_Config::get_value( 'points_ov_win', '-' ),
				'pen_win'  => Sports_Leagues_Config::get_value( 'points_pen_win', '-' ),
				'draw'     => Sports_Leagues_Config::get_value( 'points_draw', '-' ),
				'pen_loss' => Sports_Leagues_Config::get_value( 'points_pen_loss', '-' ),
				'ov_loss'  => Sports_Leagues_Config::get_value( 'points_ov_loss', '-' ),
				'ft_loss'  => Sports_Leagues_Config::get_value( 'points_ft_loss', '-' ),
			],
			// The free table, ranking + columns (Premium posts its own `pro` keys instead).
			'free'           => [
				'tableMain'        => $this->get_json_meta( $post_id, '_sl_table_main' ) ?? [],
				'rankingRules'     => array_values( array_filter( array_map( 'trim', $ranking ) ) ),
				'rulesAvailable'   => [ 'all_win', 'ft_win', 'ov_win', 'pen_win', 'draw', 'sf', 'sd', 'ratio', 'pts' ],
				'columnsOrder'     => $columns_order ?? ( is_array( $default_order ) && $default_order ? $default_order : null ),
				'columnsMiniOrder' => $columns_mini_order ?? ( is_array( $default_mini_order ) && $default_mini_order ? $default_mini_order : null ),
				'standingConfig'   => $this->plugin->config->get_standing_config(),
			],
			'teams'          => $teams,
			'columns'        => $columns,
			'initial'        => (object) $initial,
			'frozen'         => $this->is_frozen( $post_id ),
			'useGlobal'      => $this->uses_global_rules( $post_id ),
			'tableNotes'     => (string) get_post_meta( $post_id, '_sl_table_notes', true ),
			'strings'        => [
				'editStanding'       => __( 'Edit Standing', 'sports-leagues' ),
				'saveStanding'       => __( 'Save Standing', 'sports-leagues' ),
				'saving'             => __( 'Saving…', 'sports-leagues' ),
				'unsaved'            => __( 'Unsaved changes', 'sports-leagues' ),
				'allSaved'           => __( 'All changes saved', 'sports-leagues' ),
				'editTournament'     => __( 'Edit Tournament', 'sports-leagues' ),
				'editTournamentHint' => __( 'Teams are added and removed in the tournament\'s group', 'sports-leagues' ),
				'moveToTrash'        => __( 'Move to Trash', 'sports-leagues' ),
				'notCalculated'      => __( 'Not calculated yet', 'sports-leagues' ),
				'needsRecalc'        => __( 'Needs Recalculation', 'sports-leagues' ),
				'needsRecalcHint'    => __( 'A game in this group changed after the last recalculation. Save recalculates the table.', 'sports-leagues' ),
				/* translators: %d: number of teams in the standing's group. */
				'teamsCount'         => _n( '%d team', '%d teams', count( $teams ), 'sports-leagues' ),
				'frozen'             => __( 'Frozen', 'sports-leagues' ),
				// Standing Table card (5d.3r r.2).
				'standingTable'      => __( 'Standing Table', 'sports-leagues' ),
				'autoPosition'       => __( 'Automatic Position', 'sports-leagues' ),
				'hintAuto'           => __( 'Values come from finished games and places follow the ranking rules below. Save recalculates the table.', 'sports-leagues' ),
				'hintOrdering'       => __( 'Automatic Position is off: values still come from finished games, and you set the places with the arrows. The ranking rules aren\'t used.', 'sports-leagues' ),
				'hintFrozen'         => __( 'Frozen: finished games, starting values and Save don\'t change this table. Switch Freeze off to recalculate it on Save.', 'sports-leagues' ),
				'hintFrozenSp'       => __( 'It came from a SportsPress import with typed values.', 'sports-leagues' ),
				'notCalculatedTitle' => __( 'This table hasn\'t been calculated yet.', 'sports-leagues' ),
				/* translators: %d: number of teams in the standing's group. */
				'notCalculatedText'  => _n( 'Save the standing to build it from the %d team in this group and its finished games.', 'Save the standing to build it from the %d teams in this group and their finished games.', count( $teams ), 'sports-leagues' ),
				'move'               => __( 'Move', 'sports-leagues' ),
				/* translators: %s: team name. */
				'moveUp'             => __( 'Move %s up', 'sports-leagues' ),
				/* translators: %s: team name. */
				'moveDown'           => __( 'Move %s down', 'sports-leagues' ),
				'rowColour'          => __( 'Row colour', 'sports-leagues' ),
				/* translators: %s: team name. */
				'rowColourOf'        => __( 'Row colour, %s', 'sports-leagues' ),
				'colourBy'           => __( 'Colour by', 'sports-leagues' ),
				/* translators: %d: place in the table. */
				'placeN'             => __( 'Place %d', 'sports-leagues' ),
				/* translators: 1: first place, 2: last place of a run of places with one colour. */
				'placesRange'        => __( 'Places %1$d-%2$d', 'sports-leagues' ),
				'customColour'       => __( 'Custom colour', 'sports-leagues' ),
				/* translators: %s: colour code, e.g. #eeffe8. */
				'customHex'          => __( 'custom %s', 'sports-leagues' ),
				/* translators: %s: team name. */
				'noteTeam'           => __( 'Follows %s to any place, and wins over a place colour.', 'sports-leagues' ),
				/* translators: %d: place in the table. */
				'notePlace'          => __( 'Stays on place %d, whichever team is there. A team colour wins over it.', 'sports-leagues' ),
				'clear'              => __( 'Clear', 'sports-leagues' ),
				'apply'              => __( 'Apply', 'sports-leagues' ),
				'chipAdd'            => __( 'Add a row colour', 'sports-leagues' ),
				'chipTeam'           => __( 'Colour of this team', 'sports-leagues' ),
				/* translators: %d: place in the table. */
				'chipPlace'          => __( 'Colour of place %d', 'sports-leagues' ),
				/* translators: 1: team name, 2: colour name, 3: "by team" or "by place". */
				'chipColour'         => __( 'Row colour of %1$s: %2$s, %3$s', 'sports-leagues' ),
				/* translators: %s: team name. */
				'chipNone'           => __( 'Row colour of %s: none', 'sports-leagues' ),
				'byTeam'             => __( 'by team', 'sports-leagues' ),
				'byPlace'            => __( 'by place', 'sports-leagues' ),
				'rowColours'         => __( 'Row colours', 'sports-leagues' ),
				'rowColoursNote'     => __( 'Square: by place. Round: by team, follows the team and wins over a place colour.', 'sports-leagues' ),
				'noRowColours'       => __( 'None yet: click a place number to colour its row.', 'sports-leagues' ),
				'colours'            => [
					'primary'   => __( 'Primary', 'sports-leagues' ),
					'secondary' => __( 'Secondary', 'sports-leagues' ),
					'success'   => __( 'Success', 'sports-leagues' ),
					'warning'   => __( 'Warning', 'sports-leagues' ),
					'danger'    => __( 'Danger', 'sports-leagues' ),
					'info'      => __( 'Info', 'sports-leagues' ),
				],
				// Starting Values card.
				'valuesTitle'        => __( 'Starting Values', 'sports-leagues' ),
				'startingValues'     => __( 'Starting values', 'sports-leagues' ),
				'addedToGames'       => __( 'Added to the games', 'sports-leagues' ),
				'startingValuesDesc' => __( 'Games played before you entered them, or a deduction (a minus number). Empty cells count as 0.', 'sports-leagues' ),
				'team'               => __( 'Team', 'sports-leagues' ),
				'noStartingValues'   => __( 'No starting values: every team starts from 0.', 'sports-leagues' ),
				'addTeam'            => __( 'Add a team from this group', 'sports-leagues' ),
				'noResult'           => __( 'No team found.', 'sports-leagues' ),
				'allTeamsListed'     => __( 'Every team in this group has a row.', 'sports-leagues' ),
				'noTeams'            => __( 'This group has no teams yet. Add them on the Tournament page.', 'sports-leagues' ),
				/* translators: %s: team name. */
				'removeTeam'         => __( 'Remove %s', 'sports-leagues' ),
				'freeze'             => __( 'Freeze', 'sports-leagues' ),
				'freezeLabel'        => __( 'Freeze this table', 'sports-leagues' ),
				'notes'              => __( 'Notes', 'sports-leagues' ),
				'tableNotes'         => __( 'Table notes', 'sports-leagues' ),
				'tableNotesDesc'     => __( 'Shown under the table. A colour placeholder becomes a small swatch, so readers can match it to the coloured rows.', 'sports-leagues' ),
				'insertColour'       => __( 'Insert a colour:', 'sports-leagues' ),
				/* translators: %s: a colour placeholder, e.g. %success%. */
				'insertToken'        => __( 'Insert %s', 'sports-leagues' ),
				/* translators: %success% is a colour placeholder the notes understand: keep it as is. */
				'notesExample'       => __('Example: "%success% Playoffs (places 1-6)".', 'sports-leagues' ),
				'coloursUsed'        => __( 'Row colours in the Standing Table:', 'sports-leagues' ),
				'customNoToken'      => __( 'A custom colour has no placeholder:', 'sports-leagues' ),
				/* translators: %s: place number. */
				'place'              => __( 'place %s', 'sports-leagues' ),
				// Ranking and Columns card (5d.3r r.3, boards 15d / 15e).
				'rulesTitle'         => __( 'Ranking and Columns', 'sports-leagues' ),
				'ranking'            => __( 'Ranking', 'sports-leagues' ),
				'columns'            => __( 'Columns', 'sports-leagues' ),
				'useGlobal'          => __( 'Use Global Settings', 'sports-leagues' ),
				'hintRulesGlobal'    => __( 'Ranking and columns follow Sport Setup › Standing Rules. Change them there and every standing set to Use Global Settings is recalculated.', 'sports-leagues' ),
				'hintRulesCustom'    => __( 'This standing keeps its own ranking and columns. Switch Use Global Settings on to follow Standing Rules again.', 'sports-leagues' ),
				'confirmGlobal'      => __( 'Use the global ranking and columns?', 'sports-leagues' ),
				'confirmGlobalText'  => __( 'This standing\'s own ranking and columns are dropped. The table is recalculated with the global ones on Save.', 'sports-leagues' ),
				'cancel'             => __( 'Cancel', 'sports-leagues' ),
				'add'                => __( 'Add', 'sports-leagues' ),
				'noRule'             => __( 'No ranking rule', 'sports-leagues' ),
				'noRuleHint'         => __( 'Places stay in the order the teams were added.', 'sports-leagues' ),
				'rankIdleFrozen'     => __( 'The table is frozen, so the ranking isn\'t used until it is unfrozen.', 'sports-leagues' ),
				'rankIdleOrdering'   => __( 'Automatic Position is off, so the ranking isn\'t used: you set the places in the Standing Table.', 'sports-leagues' ),
				'rankingDesc'        => __( 'Places follow the rules top to bottom. A tie goes to the next rule.', 'sports-leagues' ),
				'columnsDescGlobal'  => __( 'Left to right. Pinned columns stay on phones.', 'sports-leagues' ),
				'columnsDescPro'     => __( 'Left to right as listed. Pinned columns stay on phones; the rest drop from the right until the table fits.', 'sports-leagues' ),
				'columnsDescFree'    => __( 'Each table has its own order. Pinned columns stay on phones; the rest drop from the right until the table fits.', 'sports-leagues' ),
				'mainTable'          => __( 'Main table', 'sports-leagues' ),
				'mainTableWhere'     => __( 'Pages + full shortcode', 'sports-leagues' ),
				'miniTable'          => __( 'Mini table', 'sports-leagues' ),
				'miniTableWhere'     => __( 'Widget + mini shortcode', 'sports-leagues' ),
				'mainOnly'           => __( 'Main only', 'sports-leagues' ),
				'miniOnly'           => __( 'Mini only', 'sports-leagues' ),
				'inTables'           => __( 'In the tables', 'sports-leagues' ),
				'hiddenFold'         => __( 'Hidden', 'sports-leagues' ),
				/* translators: %s: column names, e.g. "Home, Road and OT". */
				'hiddenFeeds'        => __( 'In no table. They feed %s.', 'sports-leagues' ),
				'hiddenNone'         => __( 'In no table.', 'sports-leagues' ),
				'notShown'           => __( 'Not shown', 'sports-leagues' ),
				'showNote'           => __( 'Show', 'sports-leagues' ),
				'actions'            => __( 'Actions', 'sports-leagues' ),
				/* translators: %s: column name. */
				'moreActions'        => __( 'Actions for %s', 'sports-leagues' ),
				'unpin'              => __( 'Unpin', 'sports-leagues' ),
				'lockRule'           => __( 'Ranks teams: remove the rule first', 'sports-leagues' ),
				/* translators: %s: column names. */
				'lockUsed'           => __( 'Used by %s: change that column first', 'sports-leagues' ),
				'deleteColumnText'   => __( 'It leaves this standing\'s tables on Save.', 'sports-leagues' ),
				'highestFirst'       => __( 'highest first', 'sports-leagues' ),
				'lowestFirst'        => __( 'lowest first', 'sports-leagues' ),
				'pinned'             => __( 'Pinned', 'sports-leagues' ),
				'editRules'          => __( 'Edit Standing Rules', 'sports-leagues' ),
				'rankFootFree'       => __( 'Each rule ranks from the highest value down. Premium adds Lowest first and ranks by any column.', 'sports-leagues' ),
				/* translators: 1: number of shown columns, 2: number of columns. */
				'shownCount'         => __( '%1$d of %2$d', 'sports-leagues' ),
				'freeColumnsFoot'    => __( 'Names and short names come from Sport Setup › Standing Rules and are shared by every standing. A column you show goes to the end of its table; drag it into place.', 'sports-leagues' ),
			],
		];

		/**
		 * Filters the standing editor payload (Premium sets `isPremium`, adds `pro` + its strings).
		 *
		 * Replaces `sports-leagues/standing/data_to_admin_vue` (0.1.0 - 0.14.x).
		 *
		 * @since 0.15.0
		 *
		 * @param array $payload Editor payload.
		 * @param int   $post_id Standing ID.
		 */
		return (array) apply_filters( 'sports-leagues/standing/editor_payload', $payload, $post_id );
	}

	/**
	 * Save the meta when the post is saved.
	 *
	 * @param int     $post_id The ID of the post being saved.
	 * @param WP_Post $post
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
		if ( 'sl_standing' !== $_POST['post_type'] ) {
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

		/** ---------------------------------------
		 * Save Standing Data
		 *
		 * @since 0.1.0
		 * ---------------------------------------*/

		$fixed = empty( $_POST['_sl_fixed'] ) ? '' : sanitize_key( $_POST['_sl_fixed'] );

		if ( 'yes' === $fixed ) {

			/**
			 * Trigger on before save standing data.
			 *
			 * @param array $_POST   Post data
			 * @param int   $post_id Standing ID
			 *
			 * @since 0.9.3
			 */
			do_action( 'sports-leagues/standing/before_save', $_POST, $post_id );

			update_post_meta( $post_id, '_sl_fixed', 'yes' );

			// Prepare data & Encode with some WP sanitization
			$table_main   = isset( $_POST['_sl_table_main'] ) ? wp_json_encode( json_decode( stripslashes( $_POST['_sl_table_main'] ) ) ) : wp_json_encode( [] );
			$table_colors = isset( $_POST['_sl_table_colors'] ) ? wp_json_encode( json_decode( stripslashes( $_POST['_sl_table_colors'] ) ) ) : wp_json_encode( [] );

			// phpcs:disable WordPress.NamingConventions
			if ( $table_main && apply_filters( 'sports-leagues/standing/save_core_standing', true, $post_id ) && isset( $_POST['_sl_table_main'] ) ) {
				update_post_meta( $post_id, '_sl_table_main', wp_slash( $table_main ) );
			}

			// Table Data (5d.3): the grid posts every row it shows ({team: {played, w, ...}}); not valid JSON = left alone.
			if ( isset( $_POST['_sl_table_initial'] ) ) {
				$initial_posted = json_decode( wp_unslash( $_POST['_sl_table_initial'] ), true ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- normalize_table_initial() casts every value.

				if ( is_array( $initial_posted ) ) {
					$table_initial = $this->normalize_table_initial( $initial_posted );

					// The note has no field in the editor: the stored one stays, even on a row the grid removed.
					foreach ( $this->get_table_initial( $post_id ) as $team_id => $row ) {
						if ( '' !== $row['note'] ) {
							$table_initial[ $team_id ]['note'] = $row['note'];
						}
					}

					$this->save_table_initial( $post_id, $table_initial );
				}
			}

			// Before the recalculation below: unfreezing recalculates on this Save, freezing keeps the table.
			if ( isset( $_POST['_sl_frozen'] ) ) {
				if ( 'yes' === sanitize_key( $_POST['_sl_frozen'] ) ) {
					update_post_meta( $post_id, '_sl_frozen', 'yes' );
				} else {
					delete_post_meta( $post_id, '_sl_frozen' );
				}
			}

			// Notes card (was the CMB2 box): wp_kses_post() as CMB2's wysiwyg, empty deletes the row as CMB2 did.
			if ( isset( $_POST['_sl_table_notes'] ) ) {
				$table_notes = wp_kses_post( wp_unslash( $_POST['_sl_table_notes'] ) );

				if ( '' === trim( $table_notes ) ) {
					delete_post_meta( $post_id, '_sl_table_notes' );
				} else {
					update_post_meta( $post_id, '_sl_table_notes', wp_slash( $table_notes ) );
				}
			}

			if ( $table_colors ) {
				update_post_meta( $post_id, '_sl_table_colors', wp_slash( $table_colors ) );
			}

			// General Data
			$data = [];

			$data['_sl_ranking_rules_current'] = isset( $_POST['_sl_ranking_rules_current'] ) ? sanitize_text_field( $_POST['_sl_ranking_rules_current'] ) : '';
			$data['_sl_manual_ordering']       = Sports_Leagues::string_to_bool( sanitize_key( $_POST['_sl_manual_ordering'] ) ) ? 'yes' : '';

			/*
			|--------------------------------------------------------------------
			| Standing Columns Order
			|--------------------------------------------------------------------
			*/
			$columns_order      = isset( $_POST['_sl_columns_order'] ) ? wp_json_encode( json_decode( stripslashes( $_POST['_sl_columns_order'] ) ) ) : wp_json_encode( [] );
			$columns_mini_order = isset( $_POST['_sl_columns_mini_order'] ) ? wp_json_encode( json_decode( stripslashes( $_POST['_sl_columns_mini_order'] ) ) ) : wp_json_encode( [] );

			if ( $columns_order ) {
				$data['_sl_columns_order']      = wp_slash( $columns_order );
				$data['_sl_columns_mini_order'] = wp_slash( $columns_mini_order );
			}

			/**
			 * Filter Standing Data before save
			 *
			 * @param array $data    Match data
			 * @param int   $post_id Standing ID
			 *
			 * @since 0.1.0
			 */
			$data = apply_filters( 'sports-leagues/standing/data_to_save', $data, $post_id );

			// Use Global (0.15.0): a posted flag wins, else the stored one. A linked standing keeps no copies.
			$use_global = isset( $_POST[ self::USE_GLOBAL_META ] ) ? 'yes' === sanitize_key( $_POST[ self::USE_GLOBAL_META ] ) : $this->uses_global_rules( $post_id );

			if ( $use_global ) {
				$data = array_diff_key( $data, array_flip( $this->get_custom_rules_meta_keys() ) );
			}

			foreach ( $data as $key => $value ) {
				update_post_meta( $post_id, $key, $value );
			}

			if ( $use_global || isset( $_POST[ self::USE_GLOBAL_META ] ) ) {
				$this->set_use_global( $post_id, $use_global );
			}

			/**
			 * Trigger on save standing data.
			 *
			 * @param array $data    Standing data
			 * @param int   $post_id Standing ID
			 *
			 * @since 0.1.0
			 */
			do_action( 'sports-leagues/standing/on_save', $data, $post_id );

			$this->recalculate_standing( $post_id );

			// phpcs:enable WordPress.NamingConventions
		} else {

			if ( isset( $_POST['select-group'] ) && 'yes' === $_POST['select-group'] ) {

				update_post_meta( $post_id, '_sl_fixed', 'yes' );

				$update_data = [
					'ID'         => $post_id,
					'post_title' => $this->get_standing_title( $post_id ),
				];

				if ( 'publish' !== $post->post_status ) {
					$update_data['post_status'] = 'publish';
				}

				remove_action( 'save_post_sl_standing', [ $this, 'save_metabox' ] );

				wp_update_post( $update_data );

				// re-hook this function (with its 2 args: a later standing save in this request fataled - SL-BUG-086)
				add_action( 'save_post_sl_standing', [ $this, 'save_metabox' ], 10, 2 );

				// A new standing follows Standing Rules; a clone keeps its source's flag + copies (fields_to_clone).
				if ( ! empty( $_POST['_clone_id'] ) && absint( $_POST['_clone_id'] ) ) {
					$this->clone_standing( $post_id, absint( $_POST['_clone_id'] ) );
				} else {
					$this->set_use_global( $post_id, true );
				}
			}

			// Save initial stage options
			$stage_group_id = trim( sanitize_key( $_POST['stage_group_id'] ) );

			if ( $stage_group_id ) {
				$group_data = explode( '_', $stage_group_id );

				if ( 2 === count( $group_data ) ) {
					update_post_meta( $post_id, '_sl_stage_id', $group_data[0] );
					update_post_meta( $post_id, '_sl_group_id', $group_data[1] );
				}
			}
		}

		return $post_id;
	}

	/**
	 * Recalculate the standings of a game's stage group.
	 *
	 * @param int $game_id
	 *
	 * @return void
	 *@since  0.1.0
	 */
	public function calculate_standing_prepare( $game_id ) {

		if ( ! intval( $game_id ) ) {
			return;
		}

		// Get competition & competitionGroup
		$stage_id = (int) get_post_meta( $game_id, '_sl_stage_id', true );
		$group_id = (int) get_post_meta( $game_id, '_sl_group_id', true );

		// Recheck
		if ( ! $stage_id || ! $group_id ) {
			return;
		}

		$this->recalculate_group_standings( $stage_id, $group_id );
	}

	/**
	 * Standings per stage group, from one query - the one lookup for recalculation and the editors.
	 *
	 * Any status but trash / auto-draft. A group can have several standings (an old clone, a
	 * second one made before the editor hid used groups): all are listed, oldest first.
	 *
	 * @param array $stage_ids Stage post IDs.
	 *
	 * @since 0.15.0
	 * @return array [ stage id => [ group id => [ standing ids, oldest first ] ] ]
	 */
	public function get_group_standing_ids( array $stage_ids ): array {

		$stage_ids = array_values( array_filter( array_map( 'absint', $stage_ids ) ) );

		if ( empty( $stage_ids ) ) {
			return [];
		}

		$standing_posts = get_posts(
			[
				'post_type'   => 'sl_standing',
				'post_status' => 'any',
				'numberposts' => -1,
				'orderby'     => 'ID',
				'order'       => 'ASC',
				'meta_query'  => [ // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
					[
						'key'     => '_sl_stage_id',
						'value'   => $stage_ids,
						'compare' => 'IN',
					],
				],
			]
		);

		$standings = [];

		foreach ( $standing_posts as $standing_post ) {
			$stage_id = absint( get_post_meta( $standing_post->ID, '_sl_stage_id', true ) );
			$group_id = absint( get_post_meta( $standing_post->ID, '_sl_group_id', true ) );

			if ( $stage_id && $group_id ) {
				$standings[ $stage_id ][ $group_id ][] = $standing_post->ID;
			}
		}

		return $standings;
	}

	/**
	 * Recalculate every standing of a stage group (a group with two standings keeps both current).
	 *
	 * @param int $stage_id Stage ID.
	 * @param int $group_id Group ID.
	 *
	 * @since 0.15.0
	 * @return int Number of standings recalculated.
	 */
	public function recalculate_group_standings( int $stage_id, int $group_id ): int {

		$standings  = $this->get_group_standing_ids( [ $stage_id ] );
		$recomputed = 0;

		foreach ( $standings[ $stage_id ][ $group_id ] ?? [] as $standing_id ) {
			$recomputed += $this->recalculate_standing( $standing_id ) ? 1 : 0;
		}

		return $recomputed;
	}

	/**
	 * Recalculate one standing by its ID.
	 *
	 * @param int $standing_id Standing ID.
	 *
	 * @since 0.15.0
	 * @return bool False when it isn't a set-up standing (`_sl_fixed`) or is frozen.
	 */
	public function recalculate_standing( $standing_id ): bool {

		$standing_post = get_post( absint( $standing_id ) );

		if ( ! $standing_post instanceof WP_Post || 'sl_standing' !== $standing_post->post_type || 'trash' === $standing_post->post_status ) {
			return false;
		}

		if ( 'yes' !== get_post_meta( $standing_post->ID, '_sl_fixed', true ) || $this->is_frozen( $standing_post->ID ) ) {
			return false;
		}

		$this->calculate_standing( $standing_post );

		return true;
	}

	/**
	 * Create the standing of a stage group - what the new-standing screen does, without a form.
	 *
	 * @param int   $stage_id Stage ID (a child sl_tournament).
	 * @param int   $group_id Group ID in that stage's `_sl_groups`.
	 * @param array $opts     { recalc: bool (default true) - false when the caller recalculates later;
	 *                        use_global: bool (default true) - follow the Standing Rules tab, like a standing made
	 *                        on the screen; false when the caller writes its own ranking (SL-BUG-156) }.
	 *
	 * @since 0.15.0
	 * @return int|WP_Error Standing ID; the existing (oldest) one when the group has a standing.
	 */
	public function create_standing( int $stage_id, int $group_id, array $opts = [] ) {

		$stage_post = get_post( $stage_id );

		if ( ! $stage_post instanceof WP_Post || 'sl_tournament' !== $stage_post->post_type || ! $stage_post->post_parent ) {
			return new WP_Error( 'sl_standing_no_stage', 'Not a stage: ' . $stage_id );
		}

		$group_ids = array_map( 'absint', wp_list_pluck( $this->plugin->tournament->read_stage_list( $stage_id, '_sl_groups' ), 'id' ) );

		if ( ! $group_id || ! in_array( $group_id, $group_ids, true ) ) {
			return new WP_Error( 'sl_standing_no_group', 'Group ' . $group_id . ' is not in stage ' . $stage_id );
		}

		$existing = $this->get_group_standing_ids( [ $stage_id ] )[ $stage_id ][ $group_id ] ?? [];

		if ( $existing ) {
			return (int) $existing[0];
		}

		// A temporary title: wp_insert_post() refuses an empty post, and the real title reads the meta.
		$standing_id = wp_insert_post(
			[
				'post_type'   => 'sl_standing',
				'post_status' => 'publish',
				'post_title'  => wp_slash( $stage_post->post_title ),
				'meta_input'  => [
					'_sl_stage_id' => $stage_id,
					'_sl_group_id' => $group_id,
					'_sl_fixed'    => 'yes',
				],
			],
			true
		);

		if ( is_wp_error( $standing_id ) ) {
			return $standing_id;
		}

		wp_update_post(
			[
				'ID'         => $standing_id,
				'post_title' => wp_slash( $this->get_standing_title( $standing_id ) ),
			]
		);

		// Without the link and without its own ranking a standing never sorts (SL-BUG-156).
		if ( $opts['use_global'] ?? true ) {
			$this->set_use_global( (int) $standing_id, true );
		}

		if ( $opts['recalc'] ?? true ) {
			$this->recalculate_standing( $standing_id );
		}

		return (int) $standing_id;
	}

	/**
	 * Recalculate Standing Table
	 *
	 * @param WP_Post $standing_post
	 *
	 * @since 0.1.0
	 */
	public function calculate_standing( $standing_post ) {

		global $wpdb;

		// A frozen table keeps its stored rows: no core and no Premium recalculation.
		if ( $this->is_frozen( $standing_post->ID ) ) {
			return;
		}

		$standing_data = [
			'stage_id'        => get_post_meta( $standing_post->ID, '_sl_stage_id', true ),
			'group_id'        => get_post_meta( $standing_post->ID, '_sl_group_id', true ),
			'manual_ordering' => get_post_meta( $standing_post->ID, '_sl_manual_ordering', true ),
			'table_initial'   => $this->get_table_initial( $standing_post->ID ),
			'ranking_rules'   => $this->get_rules_meta( $standing_post->ID, '_sl_ranking_rules_current' ),
		];

		/*
		|--------------------------------------------------------------------
		| Prepare Empty Table
		|--------------------------------------------------------------------
		*/
		$table = [];

		foreach ( $this->plugin->tournament->get_stage_teams( $standing_data['stage_id'], $standing_data['group_id'] ) as $team ) {

			if ( (int) $team ) {
				$table[ $team ] = [
					'team_id'  => $team,
					'place'    => 0,
					'played'   => 0,
					'all_win'  => 0,
					'ft_win'   => 0,
					'ov_win'   => 0,
					'pen_win'  => 0,
					'draw'     => 0,
					'all_loss' => 0,
					'ft_loss'  => 0,
					'ov_loss'  => 0,
					'pen_loss' => 0,
					'sf'       => 0,
					'sa'       => 0,
					'sd'       => 0,
					'ratio'    => 0,
					'bpts'     => 0,
					'pts'      => 0,
					'series'   => '',
				];
			}
		}

		if ( empty( $table ) ) {
			return;
		}

		// Cleared at the end: a run that dies half way leaves the flag set.
		$this->mark_needs_recalc( $standing_post->ID );

		// Get finished games. A game marked Friendly doesn't count (per-game type, `_sl_game_type` -> `status`).
		$games = $wpdb->get_results(
			$wpdb->prepare(
				"
				SELECT *
				FROM {$wpdb->prefix}sl_games
				WHERE stage_id = %d
					AND group_id = %d
					AND finished = 1
					AND status <> 'friendly'
				ORDER BY kickoff ASC
				",
				$standing_data['stage_id'],
				$standing_data['group_id']
			)
		);

		// Populate stats
		foreach ( $games as $game ) {

			// Skip games with a team that isn't in the group (it would add a row with no team_id).
			if ( ! isset( $table[ $game->home_team ], $table[ $game->away_team ] ) ) {
				continue;
			}

			// Played
			$table[ $game->home_team ]['played'] ++;
			$table[ $game->away_team ]['played'] ++;

			// Bonus Points
			$table[ $game->home_team ]['bpts'] += $game->home_bonus_points;
			$table[ $game->away_team ]['bpts'] += $game->away_bonus_points;

			// Points
			$table[ $game->home_team ]['pts'] += $game->home_points + $game->home_bonus_points;
			$table[ $game->away_team ]['pts'] += $game->away_points + $game->away_bonus_points;

			// Scores
			if ( '' !== $game->home_scores && '' !== $game->away_scores && is_numeric( $game->home_scores ) && is_numeric( $game->away_scores ) ) {
				$table[ $game->home_team ]['sf'] += $game->home_scores;
				$table[ $game->away_team ]['sf'] += $game->away_scores;

				$table[ $game->home_team ]['sa'] += $game->away_scores;
				$table[ $game->away_team ]['sa'] += $game->home_scores;
			}

			// Outcome
			if ( isset( $table[ $game->home_team ][ $game->home_outcome ] ) ) {
				$table[ $game->home_team ][ $game->home_outcome ] ++;
			}

			if ( isset( $table[ $game->away_team ][ $game->away_outcome ] ) ) {
				$table[ $game->away_team ][ $game->away_outcome ] ++;
			}
		}

		// Calculate complex fields
		foreach ( $table as $team_id => $team ) {
			$table[ $team_id ]['all_win']  = $team['ft_win'] + $team['ov_win'] + $team['pen_win'];
			$table[ $team_id ]['all_loss'] = $team['ft_loss'] + $team['ov_loss'] + $team['pen_loss'];
		}

		/*
		|--------------------------------------------------------------------
		| Initial values (added to the calculated cells)
		|--------------------------------------------------------------------
		*/
		foreach ( $standing_data['table_initial'] as $team_id => $initial ) {

			// A team removed from the group keeps its entry - writing it would add a row with no team_id.
			if ( ! isset( $table[ $team_id ] ) ) {
				continue;
			}

			$table[ $team_id ]['played']   += $initial['played'];
			$table[ $team_id ]['all_win']  += $initial['w'];
			$table[ $team_id ]['draw']     += $initial['d'];
			$table[ $team_id ]['all_loss'] += $initial['l'];
			$table[ $team_id ]['sf']       += $initial['sf'];
			$table[ $team_id ]['sa']       += $initial['sa'];
			$table[ $team_id ]['pts']      += $initial['pts'];
		}

		foreach ( $table as $team_id => $team ) {
			$table[ $team_id ]['sd']    = $team['sf'] - $team['sa'];
			$table[ $team_id ]['ratio'] = $team['played'] ? ( round( $team['all_win'] / $team['played'], 3 ) ) : 0;
		}

		$places_are_set = false;

		/*
		|--------------------------------------------------------------------
		| Ordering
		|--------------------------------------------------------------------
		*/
		if ( count( $table ) && 'yes' !== $standing_data['manual_ordering'] ) {

			/**
			 * Filter: sports-leagues/standing/custom_position_calculation
			 *
			 * @param bool
			 * @param array $table
			 * @param array $standing_data
			 *
			 *@since 0.1.0
			 *
			 */
			if ( apply_filters( 'sports-leagues/standing/custom_position_calculation', false, $table, $standing_data ) ) {

				/**
				 * Filter: sports-leagues/standing/custom_position_calculation_table
				 *
				 * @param array $table
				 * @param array $data
				 * @param array $matches
				 *
				 *@since 0.1.0
				 *
				 */
				$table = apply_filters( 'sports-leagues/standing/custom_position_calculation_table', $table, $standing_data, $games );
			} else {

				// Sorting rules
				$rules = explode( ',', $standing_data['ranking_rules'] );

				// Prepare Sorting Order
				$sorting_order = [];
				foreach ( $rules as $rule ) {
					$sorting_order[ $rule ] = 'DESC';
				}

				// Prepare Sorting Data
				$sorting_data = [];

				foreach ( $table as $row ) {
					if ( ! empty( $row['team_id'] ) ) {
						$sorting_data[ $row['team_id'] ] = [
							'team_id' => $row['team_id'],
							'place'   => 0,
							'pts'     => $row['pts'],
							'all_win' => $row['all_win'],
							'ft_win'  => $row['ft_win'],
							'ov_win'  => $row['ov_win'],
							'pen_win' => $row['pen_win'],
							'draw'    => $row['draw'],
							'sf'      => $row['sf'],
							'sd'      => $row['sd'],
							'ratio'   => $row['ratio'],
						];
					}
				}

				// Sort
				$sorting_data = wp_list_sort( $sorting_data, $sorting_order );

				foreach ( $sorting_data as $index => $row ) {
					$table[ $row['team_id'] ]['place'] = $index + 1;
				}

				$table = array_values( $table );

				// Sort by place
				$table = wp_list_sort( $table, 'place' );

				// Prevent future position calculation
				$places_are_set = true;
			}
		} else {

			$table_old = json_decode( get_post_meta( $standing_post->ID, '_sl_table_main', true ) );

			if ( is_array( $table_old ) && count( $table_old ) ) {

				$places = [];

				foreach ( $table_old as $row ) {
					if ( ! empty( $table[ $row->team_id ] ) ) {
						$table[ $row->team_id ]['place'] = $row->place;
					}
				}

				foreach ( $table as $key => $row ) {
					$places[ $key ] = $row['place'];
				}

				array_multisort( $places, SORT_ASC, $table );

			} else {
				$table = array_values( $table );
			}
		}

		// Set Place field
		if ( ! $places_are_set ) {
			$place_counter = 1;
			foreach ( $table as $index => $row ) {
				$table[ $index ]['place'] = $place_counter ++;
			}
		}

		// Save to DB
		update_post_meta( $standing_post->ID, '_sl_table_main', wp_slash( wp_json_encode( $table ) ) );
		update_post_meta( $standing_post->ID, '_sl_last_recalc', current_time( 'mysql', true ) );

		// Table recalculated notice
		$notice_text = sprintf( 'Standing Table (ID %d) has been successfully recalculated.', $standing_post->ID );
		set_transient( 'sl-admin-standing-recalculated', $notice_text, 10 );

		/**
		 * Trigger on save standing data.
		 *
		 * @param array $data    Standing data
		 * @param int   $post_id Standing ID
		 *
		 * @since 0.5.14
		 */
		do_action( 'sports-leagues/standing/standing_calculation_alternative', $standing_post, $standing_data );

		/**
		 * A standing table was recalculated and written ( core and, through the action above, Premium ).
		 *
		 * A meta write fires no post save, so caches that hold standings listen here.
		 *
		 * @param WP_Post $standing_post Standing post.
		 *
		 * @since 0.15.0
		 */
		do_action( 'sports-leagues/standing/after_calculate', $standing_post );

		delete_post_meta( $standing_post->ID, '_sl_needs_recalc' );
	}

	/**
	 * Whether the standing is frozen: its stored table is kept and never recalculated.
	 *
	 * @param int $standing_id Standing ID.
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	public function is_frozen( $standing_id ): bool {
		return 'yes' === get_post_meta( (int) $standing_id, '_sl_frozen', true );
	}

	/**
	 * Flag a standing whose table is out of date. calculate_standing() clears it.
	 *
	 * @param int $standing_id Standing ID.
	 *
	 * @since 0.15.0
	 */
	public function mark_needs_recalc( $standing_id ) {
		update_post_meta( (int) $standing_id, '_sl_needs_recalc', 'yes' );
	}

	/**
	 * Whether a standing waits for a recalculation (a run that changed its games did not finish).
	 *
	 * @param int $standing_id Standing ID.
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	public function needs_recalc( $standing_id ): bool {
		return 'yes' === get_post_meta( (int) $standing_id, '_sl_needs_recalc', true );
	}

	/**
	 * Initial values per team, added to the calculated cells (core and Premium).
	 *
	 * @param int $standing_id Standing ID.
	 *
	 * @return array [ team_id => [ played, w, d, l, sf, sa, pts (int), note (string) ] ]
	 * @since 0.15.0
	 */
	public function get_table_initial( $standing_id ): array {

		$stored = get_post_meta( (int) $standing_id, '_sl_table_initial', true );

		if ( ! is_string( $stored ) || '' === $stored ) {
			return [];
		}

		return $this->normalize_table_initial( json_decode( $stored, true ) );
	}

	/**
	 * Save the initial values. Empty rows are dropped; no rows deletes the meta.
	 *
	 * @param int   $standing_id Standing ID.
	 * @param array $rows        [ team_id => [ played, w, d, l, sf, sa, pts, note ] ], any subset of keys.
	 *
	 * @since 0.15.0
	 */
	public function save_table_initial( $standing_id, $rows ) {

		$rows = $this->normalize_table_initial( $rows );

		if ( empty( $rows ) ) {
			delete_post_meta( (int) $standing_id, '_sl_table_initial' );

			return;
		}

		update_post_meta( (int) $standing_id, '_sl_table_initial', wp_slash( wp_json_encode( (object) $rows ) ) );
	}

	/**
	 * Normalize initial values: integer team keys, all 8 fields, signed integers, plain-text note.
	 *
	 * @param mixed $rows Decoded rows.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function normalize_table_initial( $rows ): array {

		if ( ! is_array( $rows ) ) {
			return [];
		}

		$output = [];

		foreach ( $rows as $team_id => $row ) {

			if ( ! absint( $team_id ) || ! is_array( $row ) ) {
				continue;
			}

			$clean = [];

			foreach ( [ 'played', 'w', 'd', 'l', 'sf', 'sa', 'pts' ] as $field ) {
				$clean[ $field ] = isset( $row[ $field ] ) && is_numeric( $row[ $field ] ) ? (int) $row[ $field ] : 0;
			}

			$clean['note'] = isset( $row['note'] ) && is_scalar( $row['note'] ) ? sanitize_text_field( (string) $row['note'] ) : '';

			if ( '' === $clean['note'] && ! array_filter( $clean ) ) {
				continue;
			}

			$output[ absint( $team_id ) ] = $clean;
		}

		return $output;
	}

	/**
	 * 0.15.0: move the points-only `_sl_points_initial` ({team: points}) into `_sl_table_initial`.
	 *
	 * @since 0.15.0
	 */
	public function migrate_points_initial() {

		global $wpdb;

		$standing_ids = $wpdb->get_col( "SELECT DISTINCT post_id FROM {$wpdb->postmeta} WHERE meta_key = '_sl_points_initial'" );

		foreach ( $standing_ids as $standing_id ) {
			$points = json_decode( (string) get_post_meta( $standing_id, '_sl_points_initial', true ), true );
			$rows   = $this->get_table_initial( $standing_id );

			foreach ( is_array( $points ) ? $points : [] as $team_id => $team_points ) {
				$rows[ $team_id ]['pts'] = $team_points;
			}

			$this->save_table_initial( $standing_id, $rows );
			delete_post_meta( $standing_id, '_sl_points_initial' );
		}
	}

	/**
	 * Parse and prepare table notes to output.
	 *
	 * @param string $notes - Raw notes string
	 *
	 * @return string
	 * @since 0.6.1
	 */
	public function prepare_table_notes( $notes ) {

		$replace_data = [ 'info', 'warning', 'danger', 'primary', 'secondary', 'success' ];

		foreach ( $replace_data as $replace ) {
			$notes = str_ireplace( '%' . $replace . '%', '<span class="border mr-1 px-3 table-' . $replace . '"></span>', $notes );
		}

		$notes = nl2br( $notes );

		return $notes;
	}

	/**
	 * Filter standing table partition data.
	 *
	 * @param array  $table
	 * @param string $partial
	 *
	 * @return array
	 * @since 0.8.0
	 */
	public function get_standing_partial_data( $table, $partial ) {

		$first = 0;
		$last  = 0;

		if ( ! mb_strpos( $partial, '-', 1 ) && absint( $partial ) ) {
			$team_id = absint( $partial );

			foreach ( $table as $table_row ) {
				if ( $team_id === $table_row->team_id ) {

					$first = ( $table_row->place - 2 ) < 1 ? 1 : $table_row->place - 2;
					$last  = $table_row->place + 2;

					break;
				}
			}
		} elseif ( mb_strpos( $partial, '-', 1 ) ) {
			$partial_arr = explode( '-', $partial );

			$first = absint( trim( $partial_arr[0] ) );

			if ( ! empty( $partial_arr[1] ) ) {
				$last = absint( trim( $partial_arr[1] ) );
			}
		}

		if ( empty( $first ) || empty( $last ) ) {
			return $table;
		}

		foreach ( $table as $row_index => $row_item ) {
			if ( $row_item->place < $first || $row_item->place > $last ) {
				unset( $table[ $row_index ] );
			}
		}

		return $table;
	}

	/**
	 * Get list of tournament groups without assigned standings.
	 *
	 * @return array $output_data
	 * @since 0.12.4
	 */
	public function get_tournament_groups_without_standing() {

		$tournaments = sports_leagues()->tournament->get_tournaments();

		if ( empty( $tournaments ) || ! is_array( $tournaments ) ) {
			return [];
		}

		global $wpdb;

		$query = "
		SELECT p.ID, pm2.meta_value group_id, pm1.meta_value stage_id
		FROM $wpdb->posts p
		LEFT JOIN $wpdb->postmeta pm1 ON ( pm1.post_id = p.ID AND pm1.meta_key = '_sl_stage_id' )
		LEFT JOIN $wpdb->postmeta pm2 ON ( pm2.post_id = p.ID AND pm2.meta_key = '_sl_group_id' )
		LEFT JOIN $wpdb->postmeta pm3 ON ( pm3.post_id = p.ID AND pm3.meta_key = '_sl_fixed' )
		WHERE p.post_type = 'sl_standing' AND p.post_status = 'publish' AND pm3.meta_value = 'yes' AND pm1.meta_value IS NOT NULL AND pm1.meta_value != '' AND pm2.meta_value IS NOT NULL AND pm2.meta_value != ''
		";

		$query .= ' GROUP BY p.ID';

		/*
		|--------------------------------------------------------------------
		| Bump Query
		|--------------------------------------------------------------------
		*/
		$standings = $wpdb->get_results( $query ); // phpcs:ignore WordPress.DB.PreparedSQL

		$standings_map = [];
		$output_data   = [];

		if ( ! empty( $standings ) && is_array( $standings ) ) {
			foreach ( $standings as $standing ) {
				$standings_map[ $standing->stage_id ][ $standing->group_id ] = $standing->ID;
			}
		}

		foreach ( $tournaments as $tournament ) {

			if ( ! empty( $tournament->stages ) && is_array( $tournament->stages ) ) {
				foreach ( $tournament->stages as $stage ) {

					// A new tournament's first stage has no groups yet (SL-BUG-087).
					if ( 'group' !== $stage->type || ! is_array( $stage->groups ) ) {
						continue;
					}

					foreach ( $stage->groups as $group ) {

						if ( ! empty( $standings_map[ $stage->id ] ) && ! empty( $standings_map[ $stage->id ][ $group->id ] ) ) {
							continue;
						}

						if ( empty( $output_data[ $tournament->id ] ) ) {
							$output_data[ $tournament->id ] = [
								'id'     => $tournament->id,
								'title'  => $tournament->title,
								'logo'   => $tournament->logo,
								'league' => $tournament->league_text,
								'season' => $tournament->season_text,
								'groups' => [],
							];
						}

						$group_teams = [];

						if ( ! empty( $group->teams ) ) {
							foreach ( $group->teams as $team_id ) {
								$team_obj = sports_leagues()->team->get_team_by_id( $team_id );

								if ( $team_obj ) {
									$group_teams[] = [
										'id'    => $team_obj->id,
										'title' => $team_obj->title,
										'logo'  => $team_obj->logo,
									];
								}
							}
						}

						$output_data[ $tournament->id ]['groups'][] = [
							'id'          => $stage->id . '_' . $group->id,
							'group_title' => $group->title,
							'stage_title' => $stage->title,
							'teams'       => $group_teams ? wp_list_sort( $group_teams, 'title' ) : [],
						];
					}
				}
			}
		}

		return $output_data ? array_values( $output_data ) : [];
	}

	/**
	 * The new-standing screen's preselected tournament + group, from `&sl_stage_group={stage id}_{group id}`.
	 *
	 * The tournament editor's "Add Standing" link on a group passes it. A group that already has
	 * a standing (or doesn't exist) isn't in $groups_available, so nothing is preselected.
	 *
	 * @param array $groups_available get_tournament_groups_without_standing() result.
	 *
	 * @since 0.15.0
	 * @return array { tournamentId, group } or [] for none.
	 */
	public function get_standing_prefill( array $groups_available ): array {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only preselect.
		$stage_group = isset( $_GET['sl_stage_group'] ) && is_string( $_GET['sl_stage_group'] ) ? sanitize_key( wp_unslash( $_GET['sl_stage_group'] ) ) : '';

		if ( ! preg_match( '/^[1-9]\d*_[1-9]\d*$/', $stage_group ) ) {
			return [];
		}

		foreach ( $groups_available as $tournament_option ) {
			foreach ( $tournament_option['groups'] ?? [] as $group_option ) {
				if ( $stage_group === (string) $group_option['id'] ) {
					return [
						'tournamentId' => (int) $tournament_option['id'],
						'group'        => $stage_group,
					];
				}
			}
		}

		return [];
	}

	/**
	 * Remove publish metabox
	 *
	 * @param WP_Post $post Post object.
	 *
	 * @since 0.12.4
	 */
	public function remove_term_metaboxes( $post ) {
		if ( 'yes' !== get_post_meta( $post->ID, '_sl_fixed', true ) ) {
			remove_meta_box( 'submitdiv', 'sl_standing', 'side' );
		}
	}
}
