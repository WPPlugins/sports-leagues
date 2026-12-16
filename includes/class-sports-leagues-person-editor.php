<?php
/**
 * Sports Leagues :: Person Editor.
 *
 * One Vue editor for players, staff and officials (0.15.0 Phase 5b.2), told apart by `kind`.
 * This class owns the save: one CMB2-free writer over a field list per kind.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Person_Editor {

	/**
	 * Post type => kind.
	 *
	 * @since 0.15.0
	 */
	const KINDS = [
		'sl_player'   => 'player',
		'sl_staff'    => 'staff',
		'sl_official' => 'official',
	];

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 * @since 0.15.0
	 */
	protected $plugin = null;

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 *
	 * @since 0.15.0
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;

		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since 0.15.0
	 */
	public function hooks() {
		add_action( 'save_post', [ $this, 'save_metabox' ], 10, 2 );

		// The editor: one Vue page under the title, saved with the post form (0.15.0 5b.2a).
		add_action( 'edit_form_after_title', [ $this, 'render_editor' ] );
		add_filter( 'admin_body_class', [ $this, 'editor_body_class' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'load_data_to_script' ] );

		foreach ( array_keys( self::KINDS ) as $post_type ) {
			add_filter( "get_user_option_screen_layout_{$post_type}", [ $this, 'editor_screen_layout' ] );
		}
	}

	/**
	 * The kind of the person edit screen we are on, or '' elsewhere.
	 *
	 * @since 0.15.0
	 * @return string
	 */
	private function get_screen_kind(): string {

		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;

		if ( ! $screen || 'post' !== $screen->base ) {
			return '';
		}

		return self::KINDS[ $screen->post_type ] ?? '';
	}

	/**
	 * Person editor screen: one column, so the editor spans the page.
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
	 * Person editor screen: hide WP's own boxes from the first paint, not only once the editor mounted.
	 *
	 * Same classes as the team editor, which owns the shared styles.
	 *
	 * @param string $classes Space-separated admin body classes.
	 *
	 * @since 0.15.0
	 * @return string
	 */
	public function editor_body_class( $classes ) {

		if ( $this->get_screen_kind() ) {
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

		if ( ! in_array( $hook_suffix, [ 'post.php', 'post-new.php' ], true ) || ! $this->get_screen_kind() ) {
			return;
		}

		$post = get_post();

		if ( ! $post ) {
			return;
		}

		// JSON, not wp_localize_script(): it keeps booleans and numbers.
		wp_add_inline_script( 'sl_admin', 'window._slPerson = ' . wp_json_encode( $this->get_editor_payload( $post ) ) . ';', 'before' );
	}

	/**
	 * Render the person editor under the title: the Vue app root and the bottom slot it moves into place.
	 *
	 * @param WP_Post $post The post object.
	 *
	 * @since 0.15.0
	 */
	public function render_editor( $post ) {

		$kind = self::KINDS[ $post->post_type ] ?? '';

		if ( ! $kind ) {
			return;
		}

		wp_nonce_field( 'anwp_save_metabox_' . $post->ID, 'anwp_metabox_nonce' );
		?>
		<div id="sl-app-person" class="sl-te-app"><div class="sl-te-loading"><span class="spinner is-active"></span></div></div>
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
		<div id="sl-person-slots" hidden>
			<div data-sl-person-slot="bottom" class="anwp-b-wrap">
				<?php
				/**
				 * Fires at the bottom of the person editor.
				 *
				 * The dynamic part is the kind: player, staff or official.
				 *
				 * @param WP_Post $post The person post.
				 *
				 * @since 0.15.0
				 */
				do_action( "sports-leagues/{$kind}/metabox_bottom", $post );
				?>
			</div>
		</div>
		<?php
	}

	/**
	 * The data the person editor starts from.
	 *
	 * @param WP_Post $post Person post.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public function get_editor_payload( WP_Post $post ): array {

		$kind   = self::KINDS[ $post->post_type ] ?? '';
		$plugin = sports_leagues();

		$meta = [];

		foreach ( array_keys( $this->get_meta_fields( $kind ) ) as $meta_key ) {
			$meta[ $meta_key ] = get_post_meta( $post->ID, $meta_key, true );
		}

		// Staff history as a list of { job, from, to, team } in the stored order, all 4 keys as strings
		// (the writer's json_history shape). Rows that aren't arrays are dropped, as the writer drops them.
		if ( array_key_exists( '_sl_staff_history_metabox_group', $meta ) ) {
			$history = [];

			foreach ( is_array( $meta['_sl_staff_history_metabox_group'] ) ? $meta['_sl_staff_history_metabox_group'] : [] as $history_row ) {
				if ( ! is_array( $history_row ) ) {
					continue;
				}

				$item = [];

				foreach ( [ 'job', 'from', 'to', 'team' ] as $history_key ) {
					$item[ $history_key ] = is_scalar( $history_row[ $history_key ] ?? null ) ? (string) $history_row[ $history_key ] : '';
				}

				$history[] = $item;
			}

			$meta['_sl_staff_history_metabox_group'] = $history;
		}

		// The editor holds the gallery as a list: a JSON object with numeric keys loses the order in JS.
		if ( array_key_exists( '_sl_gallery', $meta ) ) {
			$gallery = [];

			foreach ( is_array( $meta['_sl_gallery'] ) ? $meta['_sl_gallery'] : [] as $attachment_id => $url ) {
				$gallery[] = [
					'id'  => absint( $attachment_id ),
					'url' => (string) $url,
				];
			}

			$meta['_sl_gallery'] = $gallery;
		}

		$meta['_sl_nationality'] = array_values( array_filter( array_map( 'strval', (array) $meta['_sl_nationality'] ) ) );

		// Custom fields as a JSON object: field names "0", "1", ... would otherwise encode as a list,
		// which the editor reads as empty and a Save deletes (SL-BUG-155).
		$meta['_sl_custom_fields'] = (object) ( is_array( $meta['_sl_custom_fields'] ) ? $meta['_sl_custom_fields'] : [] );

		$countries = [];

		foreach ( (array) $plugin->data->get_countries() as $code => $name ) {
			$countries[] = [
				'code' => (string) $code,
				'name' => (string) $name,
			];
		}

		$teams = [];

		foreach ( $plugin->team->get_team_objects() as $team ) {
			$teams[] = [
				'id'   => (string) absint( $team->id ),
				'name' => (string) $team->title,
				'logo' => (string) ( $team->logo_small ? $team->logo_small : $team->logo ),
			];
		}

		$to_list = function ( $options ) {
			$list = [];

			foreach ( (array) $options as $id => $name ) {
				$list[] = [
					'id'   => (string) $id,
					'name' => (string) $name,
				];
			}

			return $list;
		};

		$custom_fields = Sports_Leagues_Options::get_value( "{$kind}_custom_fields" );
		$photo_id      = (int) get_post_thumbnail_id( $post );

		$payload = [
			'kind'          => $kind,
			'post'          => [
				'id'        => $post->ID,
				'status'    => $post->post_status,
				'isNew'     => 'auto-draft' === $post->post_status,
				'viewUrl'   => 'publish' === $post->post_status ? get_permalink( $post ) : '',
				'hasHidden' => Sports_Leagues::can_hide_posts(),
			],
			'title'         => $post->post_title,
			'photo'         => [
				'id'  => $photo_id,
				'url' => $photo_id ? (string) wp_get_attachment_image_url( $photo_id, 'medium' ) : '',
			],
			'defaultPhoto'  => (string) $plugin->helper->get_default_player_photo(),
			'meta'          => $meta,
			'countries'     => $countries,
			'teams'         => $teams,
			'nationalTeams' => 'player' === $kind ? $to_list( $plugin->team->get_national_team_options() ) : [],
			'positions'     => 'player' === $kind ? $to_list( $plugin->config->get_player_positions() ) : [],
			'groups'        => 'official' === $kind ? $to_list( $plugin->official->get_official_groups() ) : [],
			'customFields'  => is_array( $custom_fields ) ? array_values( array_filter( array_map( 'strval', $custom_fields ) ) ) : [],
			'rosters'       => 'player' === $kind ? $this->get_player_rosters( $post->ID ) : [],
			'activeSeason'  => (int) $plugin->get_active_season(),
			'isPremium'     => class_exists( 'Sports_Leagues_Premium' ),
			'urls'          => [
				'settings'   => Sports_Leagues_Settings_Page::get_url( 'fields' ),
				'sportSetup' => admin_url( 'admin.php?page=sl-configurator' ),
				'teamEdit'   => admin_url( 'post.php?action=edit&post=' ),
			],
		];

		/**
		 * Filters the data the person editor starts from.
		 *
		 * The dynamic part is the kind: player, staff or official.
		 *
		 * @param array   $payload Editor data.
		 * @param WP_Post $post    Person post.
		 *
		 * @since 0.15.0
		 */
		return apply_filters( "sports-leagues/{$kind}/editor_payload", $payload, $post );
	}

	/**
	 * The team roster rows of a player, across all teams and seasons (the editor's read-only Rosters card).
	 *
	 * Rosters live on the teams (`_sl_roster`: `s:{seasonId}` => rows), so this reads every team
	 * roster whose JSON mentions the id, then decodes it and keeps the player rows whose id is this
	 * one exactly: ids are stored as int or as string, and `LIKE '%12%'` also finds 123.
	 * Newest season first (the season list order), then by team name.
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @since 0.15.0
	 * @return array List of { teamId, teamName, seasonId, seasonTitle, number, role, status }.
	 */
	public function get_player_rosters( int $player_id ): array {

		global $wpdb;

		if ( $player_id <= 0 ) {
			return [];
		}

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery -- an admin screen read; the JSON check below needs the raw rows.
		$teams = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT p.ID, p.post_title, pm.meta_value
				FROM {$wpdb->postmeta} pm
				INNER JOIN {$wpdb->posts} p ON p.ID = pm.post_id
				WHERE pm.meta_key = '_sl_roster'
					AND p.post_type = 'sl_team'
					AND p.post_status NOT IN ( 'trash', 'auto-draft' )
					AND pm.meta_value LIKE %s",
				'%' . $wpdb->esc_like( (string) $player_id ) . '%'
			)
		);

		$season_order = [];
		$season_title = [];

		foreach ( $this->plugin->season->get_seasons_list() as $index => $season ) {
			$season_order[ (int) $season->id ] = $index;
			$season_title[ (int) $season->id ] = (string) $season->title;
		}

		$rows = [];

		foreach ( $teams as $team ) {
			$roster = json_decode( (string) $team->meta_value );

			if ( ! is_object( $roster ) ) {
				continue;
			}

			foreach ( get_object_vars( $roster ) as $season_key => $items ) {
				if ( ! is_array( $items ) || ! preg_match( '/^s:(\d+)$/', (string) $season_key, $matches ) ) {
					continue;
				}

				$season_id = (int) $matches[1];

				foreach ( $items as $item ) {
					if ( ! is_object( $item ) || 'player' !== ( $item->type ?? '' ) || ! is_scalar( $item->id ?? null ) || (string) $player_id !== (string) $item->id ) {
						continue;
					}

					$rows[] = [
						'teamId'      => (string) $team->ID,
						'teamName'    => (string) $team->post_title,
						'seasonId'    => $season_id,
						'seasonTitle' => $season_title[ $season_id ] ?? '',
						'number'      => is_scalar( $item->number ?? null ) ? (string) $item->number : '',
						'role'        => is_scalar( $item->role ?? null ) ? (string) $item->role : '',
						'status'      => is_scalar( $item->status ?? null ) ? (string) $item->status : '',
					];
				}
			}
		}

		usort(
			$rows,
			function ( $a, $b ) use ( $season_order ) {
				$order_a = $season_order[ $a['seasonId'] ] ?? PHP_INT_MAX;
				$order_b = $season_order[ $b['seasonId'] ] ?? PHP_INT_MAX;

				return $order_a <=> $order_b ? $order_a <=> $order_b : strcasecmp( $a['teamName'], $b['teamName'] );
			}
		);

		return $rows;
	}

	/**
	 * Save the person meta when the post is saved from the editor.
	 *
	 * @param int $post_id The ID of the post being saved.
	 *
	 * @since 0.15.0
	 */
	public function save_metabox( $post_id ) {

		$kind = self::KINDS[ get_post_type( $post_id ) ] ?? '';

		if ( ! $kind ) {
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

		Sports_Leagues_Meta_Writer::save( (int) $post_id, $this->get_meta_fields( $kind ) );

		/**
		 * Fires after the person editor saved its meta.
		 *
		 * The dynamic part is the kind: player, staff or official.
		 *
		 * @param int   $post_id Post ID.
		 * @param array $_POST   The posted form.
		 *
		 * @since 0.15.0
		 */
		do_action( "sports-leagues/{$kind}/on_save", $post_id, $_POST );
	}

	/**
	 * Person meta the editor posts, per kind: meta key => sanitizer.
	 *
	 * Shapes match what the CMB2 boxes stored (`sl_{kind}_metabox`, pinned by
	 * tests/scenarios/features/person-editor/). List / map keys (`json_*`) arrive as one JSON
	 * string each and are stored as PHP arrays. Position, official group and country are
	 * stored as posted (sanitize_text_field), as CMB2 did: a value no longer in Sport Setup
	 * survives a save.
	 *
	 * @param string $kind player, staff or official.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public function get_meta_fields( string $kind ): array {

		$shared = [
			'_sl_short_name'     => 'text',
			'_sl_place_of_birth' => 'text',
			'_sl_date_of_birth'  => 'text',
			'_sl_nationality'    => 'json_codes',
			'_sl_bio'            => 'kses',
			'_sl_bottom_content' => 'kses',
			'_sl_custom_fields'  => 'json_custom_fields',
		];

		switch ( $kind ) {
			case 'player':
				return array_merge(
					$shared,
					[
						'_sl_full_name'          => 'text',
						'_sl_weight'             => 'text',
						'_sl_height'             => 'text',
						'_sl_position'           => 'text',
						'_sl_current_team'       => 'id',
						'_sl_national_team'      => 'id',
						'_sl_country_of_birth'   => 'text',
						'_sl_date_of_death'      => 'text',
						'_sl_player_external_id' => 'text',
						'_sl_gallery'            => 'json_gallery',
						'_sl_gallery_notes'      => 'kses',
						'_sl_twitter'            => 'social_url',
						'_sl_facebook'           => 'social_url',
						'_sl_youtube'            => 'social_url',
						'_sl_linkedin'           => 'social_url',
						'_sl_tiktok'             => 'social_url',
						'_sl_vk'                 => 'social_url',
						'_sl_discord'            => 'social_url',
						'_sl_twitch'             => 'social_url',
						'_sl_instagram'          => 'social_url',
					]
				);

			case 'staff':
				return array_merge(
					$shared,
					[
						'_sl_current_team'                => 'id',
						'_sl_job_title'                   => 'text',
						'_sl_staff_external_id'           => 'text',
						'_sl_staff_history_metabox_group' => 'json_history',
					]
				);

			case 'official':
				return array_merge(
					$shared,
					[
						'_sl_group'                => 'text',
						'_sl_official_external_id' => 'text',
					]
				);

			default:
				return [];
		}
	}
}
