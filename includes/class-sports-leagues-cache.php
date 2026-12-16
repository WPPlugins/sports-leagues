<?php
/**
 * Sports Leagues :: Cache.
 *
 * @since   0.10.0
 * @package Sports_Leagues
 *
 */

/**
 * Sports Leagues :: Cache class.
 *
 * @since 0.1.0
 */
class Sports_Leagues_Cache {

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 */
	protected $plugin = null;

	/**
	 * Is cache active.
	 *
	 * @var bool
	 */
	protected $active = true;

	/**
	 * Dependent group => option holding its tracked keys.
	 *
	 * @var array<string, string>
	 */
	protected $groups_map = [];

	/**
	 * Import mode: post changes don't flush or schedule a reflush until resume().
	 *
	 * @var bool
	 * @since 0.15.0
	 */
	protected $suspended = false;

	/**
	 * Post types whose save also flushes another dependent group: post type => group.
	 *
	 * Cached game queries carry team names / logos and stage data, and all of them are tracked
	 * under `sl_game`, so a team or tournament (stage) save flushes that group too.
	 *
	 * @var array<string, string>
	 * @since 0.15.0
	 */
	protected $post_type_flushes = [
		'sl_team'       => 'sl_game',
		'sl_tournament' => 'sl_game',
	];

	/**
	 * Constructor.
	 *
	 * @param  Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {

		global $wp_version;

		$this->plugin = $plugin;

		$this->groups_map = [
			'sl_game'   => 'sl_cached_keys__game',
			'sl_player' => 'sl_cached_keys__player',
		];

		$this->active = 'no' !== Sports_Leagues_Options::get_value( 'cache_active', $this->active );

		/**
		 * Disable/Enable cache
		 *
		 * @param bool $is_active
		 *
		 * @since 0.10.0
		 */
		$this->active = apply_filters( 'sports-leagues/cache/active', $this->active );

		if ( ! wp_next_scheduled( 'anwp_sl_cache_maybe_cleanup' ) && $this->active ) {
			wp_schedule_event( time() + 86400, version_compare( $wp_version, '5.4', '>=' ) ? 'weekly' : 'daily', 'anwp_sl_cache_maybe_cleanup' );
		}

		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since  0.10.0
	 */
	public function hooks() {
		add_action( 'before_delete_post', [ $this, 'on_modify_post' ], 10, 2 );
		add_action( 'edit_post', [ $this, 'on_modify_post' ], 10, 2 );
		add_action( 'wp_insert_post', [ $this, 'on_modify_post' ], 10, 2 );
		add_action( 'anwp_sl_edit_post', [ $this, 'on_modify_post' ], 10, 2 );

		// Cron actions
		add_action( 'anwp_sl_cache_maybe_cleanup', [ $this, 'cleanup_generated_keys' ], 10, 1 );
		add_action( 'anwp_sl_cache_maybe_reflush', [ $this, 'flush_cache_by_post_type' ], 10, 1 );
	}

	/**
	 * Get cached value
	 *
	 * @param string $cache_key
	 * @param string $dependent_group
	 * @param mixed  $default Returned on a miss; pass `false` to tell a cached empty value from a miss.
	 *
	 * @return array|mixed
	 */
	public function get( $cache_key, $dependent_group = '', $default = [] ) {

		if ( ! $this->active ) {
			return false;
		}

		if ( $dependent_group && ! in_array( $cache_key, $this->get_saved_keys( $dependent_group ), true ) ) {
			return false;
		}

		$response = get_transient( $cache_key );

		return false !== $response ? $response : $default;
	}

	/**
	 * Set cached value.
	 *
	 * @param       $cache_key
	 * @param       $value
	 * @param       $dependent_group
	 */
	public function set( $cache_key, $value, $dependent_group = '' ) {

		if ( ! $this->active ) {
			return;
		}

		$expiration = $this->get_key_expiration( $cache_key );

		if ( $expiration ) {
			set_transient( $cache_key, $value, $expiration );

			// Add generated keys to the options
			if ( $dependent_group ) {
				if ( is_array( $dependent_group ) ) {
					foreach ( $dependent_group as $group ) {
						$this->maybe_add_cached_key( $cache_key, $group );
					}
				} else {
					$this->maybe_add_cached_key( $cache_key, $dependent_group );
				}
			}
		}
	}

	/**
	 * Maybe add cached key to the saved option
	 *
	 * @param string $cache_key
	 * @param string $dependent_group
	 */
	private function maybe_add_cached_key( $cache_key, $dependent_group ) {
		global $wpdb;

		if ( ! in_array( $cache_key, $this->get_saved_keys( $dependent_group ), true ) && ! empty( $this->groups_map[ $dependent_group ] ) ) {
			$wpdb->query(
				$wpdb->prepare(
					"
			        UPDATE $wpdb->options
			        SET option_value = CONCAT(option_value, %s)
			        WHERE option_name = %s
			        ",
					'+' . $cache_key . '+',
					$this->groups_map[ $dependent_group ]
				)
			);
		}
	}

	/**
	 * Get key expiration.
	 *
	 * @param string $cache_key
	 *
	 * @return string
	 */
	private function get_key_expiration( $cache_key ) {

		$expiration_map = [
			'SL-PLAYERS-LIST'                       => DAY_IN_SECONDS,
			'SL-OFFICIALS-LIST'                     => WEEK_IN_SECONDS,
			'SL-STAFF-LIST'                         => WEEK_IN_SECONDS,
			'SL-PLAYER-PHOTO-MAP'                   => DAY_IN_SECONDS,
			'SL-STAFF-PHOTO-MAP'                    => DAY_IN_SECONDS,
			'SL-get_players_stats_totals_custom_v2' => DAY_IN_SECONDS,
			'SL-SHORTCODE_players-stats'            => DAY_IN_SECONDS,
			'SL-get_team_players_stats_v2'          => DAY_IN_SECONDS,
			'SL-get_player_total_stats'             => DAY_IN_SECONDS,
			'SL-get_player_stats'                   => DAY_IN_SECONDS,
			'SL-STAFF_get_staff_games'              => DAY_IN_SECONDS,
			'SL-OFFICIAL_get_official_games'        => DAY_IN_SECONDS,
			'SL-PLAYER_get_birthdays'               => DAY_IN_SECONDS,
		];

		$cache_group = explode( '__', $cache_key )[0];

		/**
		 * Add/Modify expiration keys (group) map
		 *
		 * @param array  $expiration_map
		 * @param string $cache_group
		 * @param string $cache_key
		 */
		$expiration_map = apply_filters( 'sports-leagues/cache/expiration', $expiration_map, $cache_group, $cache_key );

		return isset( $expiration_map[ $cache_group ] ) ? $expiration_map[ $cache_group ] : HOUR_IN_SECONDS;
	}

	/**
	 * Delete cache
	 *
	 * @param $cache_key
	 */
	public function delete( $cache_key ) {
		delete_transient( $cache_key );
	}

	/**
	 * Start import mode for this request: post changes skip the per-post flush and the reflush cron.
	 *
	 * Per request - a batched import calls it in every batch, then resume() once at the end of each.
	 *
	 * @since 0.15.0
	 */
	public function suspend() {
		$this->suspended = true;
	}

	/**
	 * End import mode with one full flush.
	 *
	 * @return bool False when the cache wasn't suspended (nothing flushed).
	 * @since 0.15.0
	 */
	public function resume() {

		if ( ! $this->suspended ) {
			return false;
		}

		$this->suspended = false;

		return $this->flush_all_cache();
	}

	/**
	 * Whether import mode is on.
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	public function is_suspended() {
		return $this->suspended;
	}

	/**
	 * A raw table write ( no post save ) changed data cached under a group: flush it now and once
	 * more after the propagation window, like a post save does. No-op while suspended or inactive.
	 *
	 * @param string $group A groups_map key ( 'sl_game', 'sl_player' ).
	 *
	 * @since 0.15.0
	 */
	public function on_data_write( string $group ) {

		if ( ! $this->active || $this->suspended || empty( $this->groups_map[ $group ] ) ) {
			return;
		}

		$this->flush_cache_by_post_type( $group );
		$this->schedule_cache_reflush( $group );
	}

	/**
	 * Run on post delete/update to invalidate some cache.
	 *
	 * @param int     $post_id
	 * @param WP_Post $post_obj
	 */
	public function on_modify_post( $post_id, $post_obj ) {

		if ( ! $this->active || $this->suspended ) {
			return;
		}

		if ( isset( $post_obj->post_type ) ) {
			$this->flush_cache_by_post_type( $post_obj->post_type );

			// On modify Plugin Instances
			if ( ! empty( $this->groups_map[ $post_obj->post_type ] ) ) {
				$this->schedule_cache_reflush( $post_obj->post_type );
			}

			$also_group = $this->post_type_flushes[ $post_obj->post_type ] ?? '';

			if ( $also_group && ! empty( $this->groups_map[ $also_group ] ) ) {
				$this->flush_cache_by_post_type( $also_group );
				$this->schedule_cache_reflush( $also_group );
			}
		}
	}

	/**
	 * Flush cache by post type
	 *
	 * @param string $post_type
	 */
	public function flush_cache_by_post_type( $post_type ) {

		if ( ! $this->active || empty( $post_type ) ) {
			return;
		}

		/*
		|--------------------------------------------------------------------
		| Remove Static Keys
		|--------------------------------------------------------------------
		*/

		// On modify PLAYER
		if ( 'sl_player' === $post_type ) {
			$this->delete( 'SL-PLAYERS-LIST' );
			$this->delete( 'SL-PLAYER-PHOTO-MAP' );
		}

		// On modify OFFICIAL
		if ( 'sl_official' === $post_type ) {
			$this->delete( 'SL-OFFICIALS-LIST' );
		}

		// On modify STAFF
		if ( 'sl_staff' === $post_type ) {
			$this->delete( 'SL-STAFF-LIST' );
			$this->delete( 'SL-STAFF-PHOTO-MAP' );
		}

		/*
		|--------------------------------------------------------------------
		| Remove Dynamic Keys
		|--------------------------------------------------------------------
		*/

		// On modify Plugin Instances
		if ( ! empty( $this->groups_map[ $post_type ] ) ) {
			$this->remove_cached_group_keys( $post_type );
		}

		/**
		 * The cache was flushed for a post type: a post save, a raw table write ( on_data_write() ),
		 * the reflush cron or a direct call. Fires for every post type the save hooks see.
		 *
		 * Caches that don't track their keys ( Premium Layout Builder 2 swap renders ) listen here.
		 *
		 * @param string $post_type Post type, or a dependent group key.
		 *
		 * @since 0.15.0
		 */
		do_action( 'sports-leagues/cache/flushed', (string) $post_type );
	}

	/**
	 * Schedule Re-Flush cache to fix trailing queries
	 *
	 * @param string $post_type
	 */
	private function schedule_cache_reflush( $post_type ) {

		if ( empty( $post_type ) ) {
			return;
		}

		$args = [ $post_type ];

		if ( wp_next_scheduled( 'anwp_sl_cache_maybe_reflush', $args ) ) {
			wp_clear_scheduled_hook( 'anwp_sl_cache_maybe_reflush', $args );
		}

		wp_schedule_single_event( time() + 180, 'anwp_sl_cache_maybe_reflush', $args );
	}

	/**
	 * Run on post update to invalidate some cache.
	 *
	 * @param string $dependent_group
	 * @since 0.10.0
	 */
	private function remove_cached_group_keys( $dependent_group ) {

		global $wpdb;

		if ( empty( $dependent_group ) || empty( $this->groups_map[ $dependent_group ] ) ) {
			return;
		}

		$saved_keys = $this->get_saved_keys( $dependent_group, true );
		$wpdb->update( $wpdb->options, [ 'option_value' => '' ], [ 'option_name' => $this->groups_map[ $dependent_group ] ] );

		// Re-read the now empty list, or a set() later in this request sees its key as tracked and never records it
		$this->get_saved_keys( $dependent_group, true );

		foreach ( $saved_keys as $saved_key ) {

			if ( empty( $saved_key ) ) {
				continue;
			}

			$this->delete( $saved_key );
		}
	}

	/**
	 * Remove single cached key
	 *
	 * @param string $cached_key
	 * @param string $dependent_group
	 *
	 * @since 0.10.0
	 */
	private function remove_cached_group_key( $cached_key, $dependent_group ) {

		global $wpdb;

		if ( empty( $cached_key ) || empty( $dependent_group ) || empty( $this->groups_map[ $dependent_group ] ) ) {
			return;
		}

		$wpdb->query(
			$wpdb->prepare(
				"
			        UPDATE $wpdb->options
			        SET option_value = REPLACE(option_value, %s, '')
			        WHERE option_name = %s
			        ",
				'+' . $cached_key . '+',
				$this->groups_map[ $dependent_group ]
			)
		);
	}

	/**
	 * Removes all cache items.
	 *
	 * @return bool
	 * @since 0.10.0
	 */
	public function flush_all_cache() {

		/*
		|--------------------------------------------------------------------
		| Remove Static Keys
		|--------------------------------------------------------------------
		*/
		$this->delete( 'SL-PLAYERS-LIST' );
		$this->delete( 'SL-OFFICIALS-LIST' );
		$this->delete( 'SL-STAFF-LIST' );
		$this->delete( 'SL-PLAYER-PHOTO-MAP' );
		$this->delete( 'SL-STAFF-PHOTO-MAP' );

		/*
		|--------------------------------------------------------------------
		| Remove Generated Keys
		|--------------------------------------------------------------------
		*/
		foreach ( array_keys( $this->groups_map ) as $cached_group ) {
			$this->remove_cached_group_keys( $cached_group );
		}

		/** This action is documented in includes/class-sports-leagues-cache.php ( flush_cache_by_post_type() ) */
		do_action( 'sports-leagues/cache/flushed', 'all' );

		return true;
	}

	/**
	 * What the cache holds, for Tools › Cache (0.15.0 Phase 5c.1).
	 *
	 * Generated keys are counted from the tracked-key lists (cleaned weekly, so a few may have
	 * expired already); the 5 static lists are checked one by one.
	 *
	 * @since 0.15.0
	 *
	 * @return array {
	 *     @type bool   $active   The cache works on this site (setting + `sports-leagues/cache/active` filter).
	 *     @type bool   $setting  The Plugin cache setting is on.
	 *     @type string $storage  'object' ( a persistent object cache ) or 'database' ( transients ).
	 *     @type array  $rows     [ group, type, items, expires ] by cache key group, most items first.
	 * }
	 */
	public function get_status(): array {

		$rows = [];

		// Static lists => the post type whose save deletes them ( flush_cache_by_post_type() ).
		$static_keys = [
			'SL-PLAYERS-LIST'     => 'player',
			'SL-PLAYER-PHOTO-MAP' => 'player',
			'SL-OFFICIALS-LIST'   => 'official',
			'SL-STAFF-LIST'       => 'staff',
			'SL-STAFF-PHOTO-MAP'  => 'staff',
		];

		foreach ( $static_keys as $static_key => $cleared_by ) {
			$rows[ $static_key ] = [
				'group'   => $static_key,
				'type'    => $cleared_by,
				'items'   => false === get_transient( $static_key ) ? 0 : 1,
				'expires' => (int) $this->get_key_expiration( $static_key ),
			];
		}

		foreach ( array_keys( $this->groups_map ) as $dependent_group ) {
			foreach ( $this->get_saved_keys( $dependent_group, true ) as $cached_key ) {
				$group = explode( '__', $cached_key )[0];

				if ( ! isset( $rows[ $group ] ) ) {
					$rows[ $group ] = [
						'group'   => $group,
						'type'    => 'sl_player' === $dependent_group ? 'player' : 'game',
						'items'   => 0,
						'expires' => (int) $this->get_key_expiration( $cached_key ),
					];
				}

				++$rows[ $group ]['items'];
			}
		}

		// Plain names for the cache groups the plugins write ( an unknown group shows its code only ).
		$labels = [
			'SL-PLAYERS-LIST'                              => __( 'Player list', 'sports-leagues' ),
			'SL-PLAYER-PHOTO-MAP'                          => __( 'Player photos', 'sports-leagues' ),
			'SL-OFFICIALS-LIST'                            => __( 'Official list', 'sports-leagues' ),
			'SL-STAFF-LIST'                                => __( 'Staff list', 'sports-leagues' ),
			'SL-STAFF-PHOTO-MAP'                           => __( 'Staff photos', 'sports-leagues' ),
			'SL-SHORTCODE_players-stats'                   => __( 'Players Stats shortcode', 'sports-leagues' ),
			'SL-SHORTCODE_players-stats-pro'               => __( 'Advanced Players Stats shortcode', 'sports-leagues' ),
			'SL-SHORTCODE_teams-stats-pro'                 => __( 'Teams Stats shortcode', 'sports-leagues' ),
			'SL-get_team_players_stats_v2'                 => __( 'Team page player statistics', 'sports-leagues' ),
			'SL-get_players_stats_totals_custom_v2'        => __( 'Player statistics totals', 'sports-leagues' ),
			'SL-get_player_total_stats'                    => __( 'Player page totals', 'sports-leagues' ),
			'SL-get_player_stats'                          => __( 'Player page game statistics', 'sports-leagues' ),
			'SL-STAFF_get_staff_games'                     => __( 'Staff page games', 'sports-leagues' ),
			'SL-OFFICIAL_get_official_games'               => __( 'Official page games', 'sports-leagues' ),
			'SL-PLAYER_get_birthdays'                      => __( 'Birthdays', 'sports-leagues' ),
			'SL-PRO-GAMES_get_calendar_games_dates'        => __( 'Games calendar dates', 'sports-leagues' ),
			'SL-PRO-GAMES_get_calendar_slider_games_dates' => __( 'Calendar slider dates', 'sports-leagues' ),
			'SL-PRO-PLAYER_get_player_season_stats'        => __( 'Player season statistics', 'sports-leagues' ),
			'SL-PRO-TEAM_get_team_calendar_dates'          => __( 'Team calendar dates', 'sports-leagues' ),
		];

		foreach ( $rows as $group => $row ) {
			$rows[ $group ]['label'] = $labels[ $group ] ?? '';
		}

		$rows = array_values( $rows );

		usort(
			$rows,
			static function ( $a, $b ) {
				return $b['items'] <=> $a['items'] ?: strcmp( $a['group'], $b['group'] );
			}
		);

		return [
			'active'  => (bool) $this->active,
			'setting' => 'no' !== Sports_Leagues_Options::get_value( 'cache_active' ),
			'storage' => wp_using_ext_object_cache() ? 'object' : 'database',
			'rows'    => $rows,
		];
	}

	/**
	 * Clean Up generated expired keys (CRON)
	 *
	 * @return bool
	 */
	public function cleanup_generated_keys() {

		foreach ( array_keys( $this->groups_map ) as $cached_group ) {
			foreach ( $this->get_saved_keys( $cached_group ) as $cached_key ) {
				if ( false === get_transient( $cached_key ) ) {
					$this->remove_cached_group_key( $cached_key, $cached_group );
				}
			}
		}

		return true;
	}

	/**
	 * Get saved cached keys
	 *
	 * @param $group
	 * @param $force_get
	 *
	 * @return mixed|string
	 */
	private function get_saved_keys( $group = 'sl_game', $force_get = false ) {

		global $wpdb;
		static $keys = [];

		if ( empty( $this->groups_map[ $group ] ) ) {
			return [];
		}

		if ( ! isset( $keys[ $group ] ) || $force_get ) {

			$keys[ $group ] = [];

			$row = $wpdb->get_row( $wpdb->prepare( "SELECT option_value FROM $wpdb->options WHERE option_name = %s LIMIT 1", $this->groups_map[ $group ] ) );

			if ( is_object( $row ) && ! empty( $row->option_value ) ) {
				foreach ( explode( '++', $row->option_value ) as $cached_key ) {
					if ( $cached_key ) {
						$keys[ $group ][] = trim( $cached_key, '+' );
					}
				}
			} elseif ( ! is_object( $row ) ) {
				update_option( $this->groups_map[ $group ], '', false );
			}
		}

		return $keys[ $group ];
	}
}
