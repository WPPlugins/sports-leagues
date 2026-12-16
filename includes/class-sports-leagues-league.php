<?php
/**
 * Sports Leagues :: League.
 *
 * @since   0.1.0
 * @package Sports_Leagues
 */

class Sports_Leagues_League {

	/**
	 * Nonce action of the Country + Priority term fields.
	 *
	 * @since 0.15.0
	 */
	const FIELDS_NONCE = 'sl_league_term_fields';

	/**
	 * Lowest and highest league priority (empty counts as 10).
	 *
	 * @since 0.15.0
	 */
	const PRIORITY_MIN = 1;
	const PRIORITY_MAX     = 20;
	const PRIORITY_DEFAULT = 10;

	/**
	 * Parent plugin class.
	 *
	 * @var    Sports_Leagues
	 * @since  0.1.0
	 */
	protected $plugin = null;

	/**
	 * Constructor.
	 * Register Taxonomy.
	 *
	 * @since  0.1.0
	 *
	 * @param  Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {

		// Assign main plugin class
		$this->plugin = $plugin;

		// Register League Taxonomy
		$this->register_taxonomy();

		// Init hooks
		$this->hooks();
	}

	/**
	 * Register taxonomy.
	 *
	 * @since 0.1.0
	 */
	public function register_taxonomy() {

		$labels = [
			'name'                       => _x( 'Leagues', 'taxonomy general name', 'sports-leagues' ),
			'singular_name'              => _x( 'League', 'taxonomy singular name', 'sports-leagues' ),
			'search_items'               => __( 'Search Leagues', 'sports-leagues' ),
			'popular_items'              => __( 'Popular Leagues', 'sports-leagues' ),
			'all_items'                  => __( 'All Leagues', 'sports-leagues' ),
			'parent_item'                => null,
			'parent_item_colon'          => null,
			'edit_item'                  => __( 'Edit League', 'sports-leagues' ),
			'update_item'                => __( 'Update League', 'sports-leagues' ),
			'add_new_item'               => __( 'Add New League', 'sports-leagues' ),
			'new_item_name'              => __( 'New League Title', 'sports-leagues' ),
			'separate_items_with_commas' => __( 'Separate Leagues with commas', 'sports-leagues' ),
			'add_or_remove_items'        => __( 'Add or remove Leagues', 'sports-leagues' ),
			'choose_from_most_used'      => __( 'Choose from the most used Leagues', 'sports-leagues' ),
			'not_found'                  => __( 'No Leagues found.', 'sports-leagues' ),
			'menu_name'                  => __( 'Leagues', 'sports-leagues' ),
		];

		$args = [
			'hierarchical'      => false,
			'show_in_nav_menus' => false,
			'labels'            => $labels,
			'show_ui'           => true,
			'show_admin_column' => true,
			'query_var'         => true,
			'rewrite'           => [ 'slug' => 'league' ],
		];

		register_taxonomy( 'sl_league', [ 'sl_tournament' ], $args );
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since 0.1.0
	 */
	public function hooks() {

		add_filter( 'manage_sl_league_custom_column', [ $this, 'columns_display' ], 10, 3 );
		add_filter( 'manage_edit-sl_league_columns', [ $this, 'columns' ], 10, 1 );
		add_filter( 'default_hidden_columns', [ $this, 'default_hidden_columns' ], 10, 2 );

		// Country + Priority on WordPress' own term forms (boards 16 / 16b, 0.15.0 5d.1; was a CMB2 box)
		add_action( 'sl_league_add_form_fields', [ $this, 'render_add_form_fields' ] );
		add_action( 'sl_league_edit_form_fields', [ $this, 'render_edit_form_fields' ] );
		add_action( 'created_sl_league', [ $this, 'save_term_fields' ] );
		add_action( 'edited_sl_league', [ $this, 'save_term_fields' ] );
	}

	/**
	 * Country select: regions + countries by name, then the home nations (England, Scotland, ...).
	 * A plain select that works without JS; the term screen's Vue island turns it into a combobox with flags.
	 *
	 * @param string $current Saved country code.
	 *
	 * @since 0.15.0
	 */
	private function render_country_select( string $current ) {

		$main      = [];
		$nations   = [];
		$countries = (array) $this->plugin->data->get_countries();

		foreach ( $countries as $code => $name ) {
			$code = (string) $code;

			// "_England" etc. - one underscore (two = a region like "__Europe")
			if ( str_starts_with( $code, '_' ) && ! str_starts_with( $code, '__' ) ) {
				$nations[ $code ] = $name;
			} else {
				$main[ $code ] = $name;
			}
		}

		// A code no longer in the list (a filter removed it) stays selected, so a save keeps it
		if ( '' !== $current && ! isset( $countries[ $current ] ) ) {
			$main = [ $current => $current ] + $main;
		}

		echo '<select name="_sl_country" id="sl-league-country" class="sl-league-country-select">';
		echo '<option value="">' . esc_html__( 'No country', 'sports-leagues' ) . '</option>';

		foreach ( $main as $code => $name ) {
			echo '<option value="' . esc_attr( $code ) . '"' . selected( $current, $code, false ) . '>' . esc_html( $name ) . '</option>';
		}

		if ( $nations ) {
			echo '<optgroup label="' . esc_attr__( 'Home nations', 'sports-leagues' ) . '">';

			foreach ( $nations as $code => $name ) {
				echo '<option value="' . esc_attr( $code ) . '"' . selected( $current, $code, false ) . '>' . esc_html( $name ) . '</option>';
			}

			echo '</optgroup>';
		}

		echo '</select>';
	}

	/**
	 * Hint texts of the two fields.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_field_hints(): array {
		return [
			'country'  => __( 'Type to search. Shows as a flag next to the league in game lists and tournament headers.', 'sports-leagues' ),
			/* translators: 1: lowest priority (1), 2: highest priority (20), 3: priority used when empty (10) */
			'priority' => sprintf( __( '%1$d to %2$d. Lower comes first when game lists are grouped by tournament. Empty counts as %3$d.', 'sports-leagues' ), self::PRIORITY_MIN, self::PRIORITY_MAX, self::PRIORITY_DEFAULT ),
		];
	}

	/**
	 * Country + Priority on the Add New League form.
	 *
	 * @since 0.15.0
	 */
	public function render_add_form_fields() {

		$hints = $this->get_field_hints();

		wp_nonce_field( self::FIELDS_NONCE, '_sl_league_nonce' );
		?>
		<div class="form-field term-sl-country-wrap">
			<label for="sl-league-country" id="sl-league-country-label"><?php esc_html_e( 'Country', 'sports-leagues' ); ?></label>
			<?php $this->render_country_select( '' ); ?>
			<p id="sl-league-country-hint"><?php echo esc_html( $hints['country'] ); ?></p>
		</div>
		<div class="form-field term-sl-priority-wrap">
			<label for="sl-league-priority"><?php esc_html_e( 'Priority', 'sports-leagues' ); ?></label>
			<input name="_sl_priority" id="sl-league-priority" class="sl-league-priority" type="number" min="<?php echo (int) self::PRIORITY_MIN; ?>" max="<?php echo (int) self::PRIORITY_MAX; ?>" step="1" value="" aria-describedby="sl-league-priority-hint">
			<p id="sl-league-priority-hint"><?php echo esc_html( $hints['priority'] ); ?></p>
		</div>
		<?php
	}

	/**
	 * Country + Priority on the Edit League form.
	 *
	 * @param WP_Term $term Term being edited.
	 *
	 * @since 0.15.0
	 */
	public function render_edit_form_fields( $term ) {

		$hints    = $this->get_field_hints();
		$country  = (string) get_term_meta( $term->term_id, '_sl_country', true );
		$priority = (string) get_term_meta( $term->term_id, '_sl_priority', true );
		?>
		<tr class="form-field term-sl-country-wrap">
			<th scope="row"><label for="sl-league-country" id="sl-league-country-label"><?php esc_html_e( 'Country', 'sports-leagues' ); ?></label></th>
			<td>
				<?php
				wp_nonce_field( self::FIELDS_NONCE, '_sl_league_nonce' );
				$this->render_country_select( $country );
				?>
				<p class="description" id="sl-league-country-hint"><?php echo esc_html( $hints['country'] ); ?></p>
			</td>
		</tr>
		<tr class="form-field term-sl-priority-wrap">
			<th scope="row"><label for="sl-league-priority"><?php esc_html_e( 'Priority', 'sports-leagues' ); ?></label></th>
			<td>
				<input name="_sl_priority" id="sl-league-priority" class="sl-league-priority" type="number" min="<?php echo (int) self::PRIORITY_MIN; ?>" max="<?php echo (int) self::PRIORITY_MAX; ?>" step="1" value="<?php echo esc_attr( $priority ); ?>" aria-describedby="sl-league-priority-hint">
				<p class="description" id="sl-league-priority-hint"><?php echo esc_html( $hints['priority'] ); ?></p>
			</td>
		</tr>
		<?php
	}

	/**
	 * Saves Country + Priority from the add / edit forms (same keys and shapes as the CMB2 box: strings, empty = no row).
	 *
	 * Runs only with the forms' own nonce, so Quick Edit and wp_insert_term() / wp_update_term() calls from code leave both untouched.
	 *
	 * @param int $term_id Term ID.
	 *
	 * @since 0.15.0
	 */
	public function save_term_fields( $term_id ) {

		if ( ! isset( $_POST['_sl_league_nonce'] ) || ! wp_verify_nonce( sanitize_key( wp_unslash( $_POST['_sl_league_nonce'] ) ), self::FIELDS_NONCE ) ) {
			return;
		}

		if ( ! current_user_can( 'edit_term', $term_id ) ) {
			return;
		}

		if ( isset( $_POST['_sl_country'] ) ) {
			$country = sanitize_text_field( wp_unslash( $_POST['_sl_country'] ) );
			$current = (string) get_term_meta( $term_id, '_sl_country', true );

			// An unchanged code is left alone, so one a filter removed from the list survives a save
			if ( '' === $country ) {
				delete_term_meta( $term_id, '_sl_country' );
			} elseif ( $country !== $current && array_key_exists( $country, (array) $this->plugin->data->get_countries() ) ) {
				update_term_meta( $term_id, '_sl_country', $country );
			}
		}

		if ( isset( $_POST['_sl_priority'] ) ) {
			$priority = trim( sanitize_text_field( wp_unslash( $_POST['_sl_priority'] ) ) );

			if ( '' === $priority || ! is_numeric( $priority ) ) {
				delete_term_meta( $term_id, '_sl_priority' );
			} else {
				update_term_meta( $term_id, '_sl_priority', (string) min( self::PRIORITY_MAX, max( self::PRIORITY_MIN, (int) $priority ) ) );
			}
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

		// Country + Priority after Slug, before Count (where the CMB2 box put them)
		$output = [];

		foreach ( $columns as $key => $label ) {
			if ( 'posts' === $key ) {
				$output['sl_league_country']  = esc_html__( 'Country', 'sports-leagues' );
				$output['sl_league_priority'] = esc_html__( 'Priority', 'sports-leagues' );
			}

			$output[ $key ] = $label;
		}

		if ( ! isset( $output['sl_league_country'] ) ) {
			$output['sl_league_country']  = esc_html__( 'Country', 'sports-leagues' );
			$output['sl_league_priority'] = esc_html__( 'Priority', 'sports-leagues' );
		}

		// Add new columns
		$new_columns = [
			'sl_league_id' => esc_html__( 'ID', 'sports-leagues' ),
		];

		return array_merge( $output, $new_columns );
	}

	/**
	 * Description hidden by default on the Leagues list (board 16: Name, Slug, Country, Priority, Count, ID).
	 * Screen Options brings it back; a saved choice wins over this default.
	 *
	 * @param array     $hidden Hidden columns.
	 * @param WP_Screen $screen Current screen.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function default_hidden_columns( $hidden, $screen ) {

		if ( 'edit-sl_league' === $screen->id ) {
			$hidden[] = 'description';
		}

		return $hidden;
	}

	/**
	 * Handles admin column display.
	 *
	 * @param string $blank_string Blank string.
	 * @param string $column_name  Name of the column.
	 * @param int    $term_id      Term ID.
	 *
	 * @since  0.1.0
	 */
	public function columns_display( $blank_string, $column_name, $term_id ) {
		switch ( $column_name ) {
			case 'sl_league_id':
				echo (int) $term_id;
				break;

			case 'sl_league_country':
				$code = (string) get_term_meta( $term_id, '_sl_country', true );

				if ( '' === $code ) {
					echo '<span class="sl-league-dim" aria-hidden="true">&mdash;</span><span class="screen-reader-text">' . esc_html__( 'No country', 'sports-leagues' ) . '</span>';
					break;
				}

				$name = $this->plugin->data->get_country_by_code( $code );

				echo '<span class="sl-league-cntry">';
				echo '<svg class="sl-league-flag" width="18" height="18" aria-hidden="true"><use href="' . esc_url( $this->plugin->helper->get_flags_sprite_url() . '#sl-flag--' . $this->plugin->helper->get_flag_symbol( $code ) ) . '"></use></svg>';
				echo esc_html( $name ? $name : $code );
				echo '</span>';
				break;

			case 'sl_league_priority':
				$priority = (string) get_term_meta( $term_id, '_sl_priority', true );

				if ( '' === $priority ) {
					/* translators: %d: priority used when none is set (10) */
					echo '<span class="sl-league-dim" title="' . esc_attr( sprintf( __( 'Not set, counts as %d', 'sports-leagues' ), self::PRIORITY_DEFAULT ) ) . '">' . (int) self::PRIORITY_DEFAULT . '</span>';
				} else {
					echo esc_html( $priority );
				}
				break;
		}
	}

	/**
	 * Helper function, returns leagues with id and title.
	 * Can be used as callback with options.
	 *
	 * @since 0.1.0
	 * @return array $output_data [ <league_id> => <league_title> ]
	 */
	public function get_league_options() {

		static $output_data = null;

		if ( null === $output_data ) {

			$output_data = [];

			$all_leagues = get_terms(
				[
					'taxonomy'   => 'sl_league',
					'hide_empty' => false,
					'orderby'    => 'name',
					'order'      => 'DESC',
				]
			);

			/** @var WP_Term $league */
			foreach ( $all_leagues as $league ) {
				$output_data[ $league->term_id ] = $league->name;
			}
		}

		return $output_data;
	}

	/**
	 * Helper function, returns leagues objects.
	 * Used in Vue multiselect
	 *
	 * @since 0.1.0
	 * @return array $output_data
	 */
	public function get_leagues_list() {

		static $output_data = null;

		if ( null === $output_data ) {

			$output_data = [];

			$all_leagues = get_terms(
				[
					'taxonomy'   => 'sl_league',
					'hide_empty' => false,
					'orderby'    => 'name',
					'order'      => 'ASC',
				]
			);

			/** @var WP_Term $league */
			foreach ( $all_leagues as $league ) {

				$country_code = get_term_meta( $league->term_id, '_sl_country', true );

				$output_data[] = (object) [
					'id'           => $league->term_id,
					'name'         => $league->name,
					'country_code' => $country_code ?: '',
					'country'      => sports_leagues()->data->get_country_by_code( $country_code ),
				];
			}
		}

		return $output_data;
	}

	/**
	 * Get league Country code by league ID
	 *
	 * @param int $league_id
	 *
	 * @return string
	 * @since 0.13.6
	 */
	public function get_league_country_code( int $league_id ): string {

		static $output_data = null;

		if ( null === $output_data ) {
			global $wpdb;

			// An array even when no league has a country, so the query runs once per request
			$output_data = [];

			$codes = $wpdb->get_results(
				"
				SELECT term_id, meta_value
				FROM $wpdb->termmeta
				WHERE meta_key = '_sl_country' AND meta_value != ''
				"
			) ? : [];

			foreach ( $codes as $code ) {
				$output_data[ $code->term_id ] = $code->meta_value;
			}
		}

		return $output_data[ $league_id ] ?? '';
	}

	/**
	 * Get league priority by league ID
	 *
	 * @param int $league_id
	 *
	 * @return string
	 * @since 0.13.6
	 */
	public function get_league_priority( int $league_id ): string {

		return $this->get_all_league_priority()[ $league_id ] ?? '';
	}

	/**
	 * @return array [ <league_id> => <priority> ], empty when no league has one
	 */
	private function get_all_league_priority() {

		static $output_data = null;

		if ( null === $output_data ) {
			global $wpdb;

			// An array even when no league has a priority, so the query runs once per request
			$output_data = [];

			$codes = $wpdb->get_results(
				"
				SELECT term_id, meta_value
				FROM $wpdb->termmeta
				WHERE meta_key = '_sl_priority' AND meta_value != ''
				"
			) ? : [];

			foreach ( $codes as $code ) {
				$output_data[ $code->term_id ] = $code->meta_value;
			}
		}

		return $output_data;
	}

	/**
	 * Sort Matches by competition order and ID
	 *
	 * @param $games
	 *
	 * @return array
	 */
	public function sort_games_by_league_priority( $games ) {

		if ( empty( $games ) || ! is_array( $games ) || empty( $this->get_all_league_priority() ) ) {
			return $games;
		}

		foreach ( $games as $game_index => $game ) {
			$game->league_priority = '' === sports_leagues()->league->get_league_priority( $game->league_id ) ? 10 : (int) sports_leagues()->league->get_league_priority( $game->league_id );
			$game->pre_sort_index  = $game_index;
		}

		return wp_list_sort(
			$games,
			[
				'league_priority' => 'ASC',
				'pre_sort_index'  => 'ASC',
			]
		);
	}

	/**
	 * Generate a unique slug for a league.
	 *
	 * @param string $base_slug The base slug to generate a unique version from.
	 *
	 * @return string The generated unique slug.
	 */
	public function generate_unique_league_slug( string $base_slug ): string {
		$existing_slugs = get_terms(
			[
				'taxonomy'   => 'sl_league',
				'fields'     => 'slugs',
				'hide_empty' => false,
			]
		);

		$base_slug = sanitize_title( $base_slug );

		// Use the list of slugs to perform a check
		if ( is_wp_error( $existing_slugs ) || empty( $existing_slugs ) || ! in_array( $base_slug, $existing_slugs, true ) ) {
			return $base_slug;
		}

		$slug_increment = 2;
		$current_slug   = $base_slug . '-' . $slug_increment;

		while ( in_array( $current_slug, $existing_slugs, true ) ) {
			++$slug_increment;
			$current_slug = $base_slug . '-' . $slug_increment;
		}

		return $current_slug;
	}
}
