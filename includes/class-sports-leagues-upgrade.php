<?php
/**
 * Sports Leagues :: Upgrade
 *
 * @since   0.5.13
 * @package Sports_Leagues
 */

class Sports_Leagues_Upgrade {

	/**
	 * Options-table lock held while the core upgrade runs.
	 */
	const DB_LOCK_KEY = 'sl_db_upgrade.lock';

	/**
	 * Option with the last failed core upgrade (JSON). Deleted when an upgrade finishes.
	 */
	const DB_ERROR_OPTION = 'sl_db_upgrade_error';

	/**
	 * Parent plugin class.
	 *
	 * @var    Sports_Leagues
	 */
	protected $plugin = null;

	/**
	 * Constructor.
	 *
	 * @param  Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;
		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 */
	public function hooks() {
		add_action( 'init', [ $this, 'upgrade_check' ], 1 );
		add_action( 'rest_api_init', [ $this, 'add_rest_routes' ] );
	}

	/**
	 * The single upgrade entry point: schema (sl_db_version), then version steps (sl_version).
	 *
	 * Runs on every request, front end included. The autoloaded compare stays first, so
	 * normal requests never touch the lock. A failed upgrade keeps the lock: it's the retry
	 * backoff until the lock goes stale.
	 *
	 * @since 0.15.0
	 */
	public function upgrade_check() {
		if ( (int) get_option( 'sl_db_version' ) >= Sports_Leagues::DB_VERSION && get_option( 'sl_version', '0.1.0' ) === Sports_Leagues::VERSION ) {
			return;
		}

		if ( ! self::acquire_db_lock( self::DB_LOCK_KEY ) ) {
			return;
		}

		try {
			$finished = $this->run_upgrade();
		} catch ( Throwable $e ) {
			$finished = false;
			self::record_upgrade_error( self::DB_ERROR_OPTION, 'sl_db_version', $e->getMessage() );
		}

		if ( $finished ) {
			$this->complete_upgrade();
		}
	}

	/**
	 * Run the pending schema and version steps. Call only while holding the lock.
	 *
	 * @return bool True when the upgrade is finished. False when it failed or a late step is still queued.
	 * @since 0.15.0
	 */
	private function run_upgrade(): bool {
		// Read past alloptions: a request that waited out a finished run still holds the old values.
		if ( (int) self::get_stored_option( 'sl_db_version' ) < Sports_Leagues::DB_VERSION && ! $this->update_db() ) {
			return false;
		}

		$version_saved = self::get_stored_option( 'sl_version' ) ?: '0.1.0';

		if ( Sports_Leagues::VERSION === $version_saved ) {
			return true;
		}

		// An upload or auto update skips the activation hook. WP rebuilds the rules on its next read, after init.
		delete_option( 'rewrite_rules' );

		$this->version_upgrade( $version_saved );

		// Late: the standings lookup needs the sl-hidden status, which premium registers on init.
		if ( version_compare( $version_saved, '0.15.0', '<' ) ) {
			add_action( 'init', [ $this, 'run_late_upgrade_steps' ], 99 );

			return false;
		}

		update_option( 'sl_version', Sports_Leagues::VERSION, true );

		return true;
	}

	/**
	 * Steps that need everything registered on init. sl_version moves only after they ran,
	 * and the lock taken in upgrade_check() is held until then.
	 *
	 * @since 0.15.0
	 */
	public function run_late_upgrade_steps() {
		try {
			// Before the game rows: their standing recalculation reads only the new meta (SL-BUG-170).
			$this->plugin->standing->migrate_points_initial();
			$this->upgrade_0_15_game_rows();
			$this->plugin->game->fill_game_types();
			self::upgrade_0_15_game_stats_meta();
			self::upgrade_0_15_played_flag();
			self::upgrade_0_15_dashboard_setup();
			self::upgrade_0_15_settings_moved_notice();

			update_option( 'sl_version', Sports_Leagues::VERSION, true );

			$this->complete_upgrade();
		} catch ( Throwable $e ) {
			self::record_upgrade_error( self::DB_ERROR_OPTION, 'sl_db_version', $e->getMessage() );
		}
	}

	/**
	 * Clear the last failure and release the lock.
	 *
	 * @since 0.15.0
	 */
	private function complete_upgrade() {
		delete_option( self::DB_ERROR_OPTION );
		self::release_db_lock( self::DB_LOCK_KEY );
	}

	/**
	 * Take an options-table lock (pattern: WC_Install::create_lock()).
	 *
	 * INSERT IGNORE on the unique option_name gives the row to exactly one racer. One
	 * conditional UPDATE takes over a stale lock, so two requests can't both retake it.
	 * Not add_option(): its ON DUPLICATE KEY UPDATE returns true for every racer. Direct
	 * $wpdb only - the row is never read through get_option().
	 *
	 * @param string $key   Lock option name.
	 * @param int    $stale Seconds after which a held lock may be taken over.
	 *
	 * @return bool True when this request holds the lock.
	 * @since 0.15.0
	 */
	public static function acquire_db_lock( string $key, int $stale = 15 * MINUTE_IN_SECONDS ): bool {
		global $wpdb;

		$now = time();

		$locked = $wpdb->query(
			$wpdb->prepare(
				"INSERT IGNORE INTO {$wpdb->options} ( option_name, option_value, autoload ) VALUES ( %s, %d, 'no' )",
				$key,
				$now
			)
		);

		if ( 1 === $locked ) {
			return true;
		}

		$taken = $wpdb->query(
			$wpdb->prepare(
				"UPDATE {$wpdb->options} SET option_value = %d WHERE option_name = %s AND option_value < %d",
				$now,
				$key,
				$now - $stale
			)
		);

		return 1 === $taken;
	}

	/**
	 * Release a lock taken by acquire_db_lock().
	 *
	 * @param string $key Lock option name.
	 *
	 * @since 0.15.0
	 */
	public static function release_db_lock( string $key ) {
		global $wpdb;

		$wpdb->delete( $wpdb->options, [ 'option_name' => $key ], [ '%s' ] );
	}

	/**
	 * Read an option from the table, past alloptions and the object cache.
	 *
	 * @param string $name Option name.
	 *
	 * @return string Empty when the option doesn't exist.
	 * @since 0.15.0
	 */
	public static function get_stored_option( string $name ): string {
		global $wpdb;

		return (string) $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM {$wpdb->options} WHERE option_name = %s", $name ) );
	}

	/**
	 * Log an upgrade failure and keep it for the System Info report.
	 *
	 * @param string $option         Error option name.
	 * @param string $version_option Option holding the stored DB version.
	 * @param string $message        Failure description.
	 *
	 * @since 0.15.0
	 */
	public static function record_upgrade_error( string $option, string $version_option, string $message ) {
		// phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_error_log
		error_log( '[Sports Leagues] Upgrade failed: ' . $message );

		$error = [
			'time'       => time(),
			'db_version' => (int) self::get_stored_option( $version_option ),
			'message'    => $message,
		];

		update_option( $option, wp_json_encode( $error ), false );
	}

	/**
	 * Run dbDelta() when the live schema needs it, then verify the result.
	 *
	 * Neither dbDelta() nor $wpdb->last_error reports every failure: dbDelta adds each
	 * column with its own ALTER and last_error only holds the last query's error, so the
	 * live schema decides. "Duplicate column/key name" noise from a re-run isn't a failure.
	 *
	 * @param string $sql Multi-table CREATE TABLE SQL.
	 *
	 * @return string Failure description, empty on success.
	 * @since 0.15.0
	 */
	public static function apply_schema( string $sql ): string {
		global $wpdb;

		require_once ABSPATH . 'wp-admin/includes/upgrade.php';

		if ( ! self::schema_is_present( $sql ) ) {
			dbDelta( $sql );
		}

		$db_error = $wpdb->last_error;

		if ( '' !== $db_error && ! str_contains( $db_error, 'Duplicate ' ) ) {
			return 'dbDelta: ' . $db_error;
		}

		$gaps = self::get_schema_gaps( $sql );

		return empty( $gaps ) ? '' : 'Schema incomplete: ' . implode( ', ', $gaps );
	}

	/**
	 * Whether the live database has every column and named index declared in $sql.
	 *
	 * Compares names only, so a release that changes a column type must run its own
	 * guarded ALTER.
	 *
	 * @param string $sql Multi-table CREATE TABLE SQL.
	 *
	 * @return bool False when anything is missing or the check can't be trusted (run dbDelta).
	 * @since 0.15.0
	 */
	public static function schema_is_present( string $sql ): bool {
		$expected = self::parse_schema_manifest( $sql );

		if ( empty( $expected ) ) {
			return false;
		}

		// Guards against a parser regression that would skip dbDelta for good. The smallest SL tables have 4 columns.
		foreach ( $expected as $manifest ) {
			if ( count( $manifest['columns'] ) < 3 ) {
				return false;
			}
		}

		$live = self::read_live_schema( array_keys( $expected ) );

		if ( null === $live ) {
			return false;
		}

		foreach ( $expected as $table => $manifest ) {
			$table_key = strtolower( $table );

			foreach ( $manifest['columns'] as $column ) {
				if ( ! isset( $live[ $table_key ]['columns'][ $column ] ) ) {
					return false;
				}
			}

			foreach ( $manifest['indexes'] as $index ) {
				if ( ! isset( $live[ $table_key ]['indexes'][ $index ] ) ) {
					return false;
				}
			}
		}

		return true;
	}

	/**
	 * List the tables ("table") and columns ("table.column") declared in $sql that the
	 * live database doesn't have. Columns only, not indexes: a false "missing" holds back
	 * the version bump, and index names are the less reliable half of the manifest.
	 *
	 * Fails open: returns [] when the manifest can't be parsed or the schema can't be read,
	 * so a bug in this check never blocks an upgrade on its own.
	 *
	 * @param string $sql Multi-table CREATE TABLE SQL.
	 *
	 * @return string[]
	 * @since 0.15.0
	 */
	public static function get_schema_gaps( string $sql ): array {
		$expected = self::parse_schema_manifest( $sql );

		if ( empty( $expected ) ) {
			return [];
		}

		$live = self::read_live_schema( array_keys( $expected ) );

		if ( null === $live ) {
			return [];
		}

		$gaps = [];

		foreach ( $expected as $table => $manifest ) {
			$table_key = strtolower( $table );

			if ( empty( $live[ $table_key ]['columns'] ) ) {
				$gaps[] = $table;
				continue;
			}

			foreach ( $manifest['columns'] as $column ) {
				if ( ! isset( $live[ $table_key ]['columns'][ $column ] ) ) {
					$gaps[] = $table . '.' . $column;
				}
			}
		}

		return $gaps;
	}

	/**
	 * Read the columns and indexes of the given tables from information_schema.
	 *
	 * @param string[] $tables Table names.
	 *
	 * @return array|null [ lowercase table => [ columns => [ name => true ], indexes => [ name => true ] ] ], null when the read failed.
	 * @since 0.15.0
	 */
	private static function read_live_schema( array $tables ) {
		// Aliases: information_schema column names are uppercase on MariaDB and in MySQL 8.
		$columns = self::read_schema_rows( 'SELECT table_name AS tn, column_name AS cn FROM information_schema.columns', $tables );

		if ( null === $columns ) {
			return null;
		}

		$indexes = self::read_schema_rows( 'SELECT table_name AS tn, index_name AS idn FROM information_schema.statistics', $tables );

		if ( null === $indexes ) {
			return null;
		}

		$live = [];

		foreach ( $columns as $row ) {
			$live[ strtolower( $row['tn'] ) ]['columns'][ strtolower( $row['cn'] ) ] = true;
		}

		foreach ( $indexes as $row ) {
			$live[ strtolower( $row['tn'] ) ]['indexes'][ strtolower( $row['idn'] ) ] = true;
		}

		return $live;
	}

	/**
	 * Run one information_schema read, limited to the given tables in the current database.
	 *
	 * @param string   $select Literal SELECT ... FROM information_schema.x clause.
	 * @param string[] $tables Table names.
	 *
	 * @return array|null Rows, null when the query failed.
	 * @since 0.15.0
	 */
	private static function read_schema_rows( string $select, array $tables ) {
		global $wpdb;

		$rows = $wpdb->get_results(
			$wpdb->prepare(
				$select . ' WHERE table_schema = DATABASE() AND table_name IN ( ' . implode( ',', array_fill( 0, count( $tables ), '%s' ) ) . ' )', // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared
				$tables
			),
			ARRAY_A
		);

		return '' === $wpdb->last_error ? $rows : null;
	}

	/**
	 * Parse a multi-table CREATE TABLE string into [ table => [ columns => [], indexes => [] ] ]
	 * with lowercase column and index names. PRIMARY KEY is recorded as "primary".
	 *
	 * @param string $sql Multi-table CREATE TABLE SQL.
	 *
	 * @return array Empty when no CREATE TABLE statement is recognized.
	 * @since 0.15.0
	 */
	private static function parse_schema_manifest( string $sql ): array {
		$manifest = [];

		foreach ( preg_split( '/;\s*[\r\n]/', $sql ) as $statement ) {
			if ( ! preg_match( '/^CREATE\s+TABLE\s+`?(\w+)`?\s*\((.*)\)[^)]*$/is', trim( $statement ), $matches ) ) {
				continue;
			}

			$columns = [];
			$indexes = [];

			foreach ( preg_split( '/,\s*[\r\n]+/', $matches[2] ) as $line ) {
				$line = trim( $line );

				if ( preg_match( '/^PRIMARY\s+KEY\s*\(/i', $line ) ) {
					$indexes[] = 'primary';
				} elseif ( preg_match( '/^(?:UNIQUE\s+|FULLTEXT\s+|SPATIAL\s+)?(?:KEY|INDEX)\s+`?(\w+)`?\s*\(/i', $line, $index ) ) {
					$indexes[] = strtolower( $index[1] );
				} elseif ( preg_match( '/^`?(\w+)`?\s+\w/', $line, $column ) ) {
					$columns[] = strtolower( $column[1] );
				}
			}

			if ( ! empty( $columns ) ) {
				$manifest[ $matches[1] ] = [
					'columns' => $columns,
					'indexes' => $indexes,
				];
			}
		}

		return $manifest;
	}

	/**
	 * Update plugin DB
	 *
	 * @since 0.1.0
	 */
	public function update_db() {

		global $wpdb;

		/**
		 * Remove OLD Stats keys
		 */
		if ( $wpdb->get_var( "SHOW TABLES LIKE '{$wpdb->prefix}sl_events';" ) ) {
			if ( $wpdb->get_var( "SHOW KEYS FROM `{$wpdb->prefix}sl_events` WHERE Key_name = 'type' AND Column_name = 'type';" ) ) {
				$wpdb->query( "ALTER TABLE {$wpdb->prefix}sl_events DROP KEY `type`;" );
			}

			if ( $wpdb->get_var( "SHOW KEYS FROM `{$wpdb->prefix}sl_events` WHERE Key_name = 'team_id' AND Column_name = 'team_id';" ) ) {
				$wpdb->query( "ALTER TABLE {$wpdb->prefix}sl_events DROP KEY `team_id`;" );
			}

			if ( $wpdb->get_var( "SHOW KEYS FROM `{$wpdb->prefix}sl_events` WHERE Key_name = 'player_id' AND Column_name = 'player_id';" ) ) {
				$wpdb->query( "ALTER TABLE {$wpdb->prefix}sl_events DROP KEY `player_id`;" );
			}

			if ( $wpdb->get_var( "SHOW KEYS FROM `{$wpdb->prefix}sl_events` WHERE Key_name = 'team_id_opp' AND Column_name = 'team_id_opp';" ) ) {
				$wpdb->query( "ALTER TABLE {$wpdb->prefix}sl_events DROP KEY `team_id_opp`;" );
			}
		}

		$sql = self::get_schema_sql();

		$failure = self::apply_schema( $sql );

		Sports_Leagues_DB::flush_schema_cache();

		if ( '' !== $failure ) {
			self::record_upgrade_error( self::DB_ERROR_OPTION, 'sl_db_version', $failure );

			return false;
		}

		// DB 12 - signed points columns. apply_schema() compares names only, so the type change needs its own ALTER.
		$failure = self::widen_points_columns();

		if ( '' !== $failure ) {
			self::record_upgrade_error( self::DB_ERROR_OPTION, 'sl_db_version', $failure );

			return false;
		}

		// v0.13.0 - special column for migration
		if ( $wpdb->get_var( "SHOW TABLES LIKE '{$wpdb->prefix}sl_player_stats';" ) ) {
			if ( ! $wpdb->get_var( "SHOW COLUMNS FROM `{$wpdb->prefix}sl_player_stats` LIKE 'migrated';" ) ) {
				$wpdb->query( "ALTER TABLE {$wpdb->prefix}sl_player_stats ADD COLUMN `migrated` TINYINT UNSIGNED NOT NULL DEFAULT '0';" );
			}
		}

		update_option( 'sl_db_version', Sports_Leagues::DB_VERSION, true );

		return true;
	}

	/**
	 * Turn the 4 sl_games points columns from tinyint UNSIGNED into signed smallint (SL-BUG-071).
	 *
	 * Runs only while a column still has the old type, so a current site never gets the DDL.
	 *
	 * @return string Failure description, empty on success.
	 * @since 0.15.0
	 */
	public static function widen_points_columns(): string {
		global $wpdb;

		$columns = [ 'home_points', 'away_points', 'home_bonus_points', 'away_bonus_points' ];
		$live    = $wpdb->get_results( "SHOW COLUMNS FROM `{$wpdb->prefix}sl_games`", OBJECT_K );

		if ( empty( $live ) ) {
			return 'Points columns: sl_games not readable';
		}

		// By reference: the check runs again on the re-read after the ALTER
		$is_current = function ( $column ) use ( &$live ) {
			$column_type = strtolower( $live[ $column ]->Type ?? '' ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase

			return str_starts_with( $column_type, 'smallint' ) && ! str_contains( $column_type, 'unsigned' );
		};

		$stale = array_values( array_filter( $columns, fn( $column ) => ! $is_current( $column ) ) );

		if ( empty( $stale ) ) {
			return '';
		}

		$modify = implode( ', ', array_map( fn( $column ) => "MODIFY `{$column}` smallint(6) NOT NULL DEFAULT '0'", $stale ) );

		$wpdb->query( "ALTER TABLE `{$wpdb->prefix}sl_games` {$modify}" ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.DirectDatabaseQuery.SchemaChange -- the upgrade's own type change; column names from the literal list above.

		Sports_Leagues_DB::flush_schema_cache();

		$live = $wpdb->get_results( "SHOW COLUMNS FROM `{$wpdb->prefix}sl_games`", OBJECT_K );

		$still_stale = array_filter( $columns, fn( $column ) => ! $is_current( $column ) );

		return empty( $still_stale ) ? '' : 'Points columns not widened: ' . implode( ', ', $still_stale ) . ( $wpdb->last_error ? ' (' . $wpdb->last_error . ')' : '' );
	}

	/**
	 * The CREATE TABLE SQL of the 4 core tables, for dbDelta() and the Health check.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public static function get_schema_sql(): string {
		global $wpdb;

		$charset_collate = $wpdb->has_cap( 'collation' ) ? $wpdb->get_charset_collate() : '';

		return "
CREATE TABLE {$wpdb->prefix}sl_games (
  `game_id` bigint(20) UNSIGNED NOT NULL,
  `tournament_id` bigint(20) UNSIGNED NOT NULL,
  `stage_id` bigint(20) UNSIGNED NOT NULL,
  `league_id` bigint(20) UNSIGNED NOT NULL,
  `season_id` bigint(20) UNSIGNED NOT NULL,
  `group_id` int(10) UNSIGNED NOT NULL,
  `round_id` int(10) UNSIGNED NOT NULL,
  `home_team` bigint(20) UNSIGNED NOT NULL,
  `away_team` bigint(20) UNSIGNED NOT NULL,
  `kickoff` datetime NOT NULL default '0000-00-00 00:00:00',
  `kickoff_gmt` datetime NOT NULL default '0000-00-00 00:00:00',
  `venue_id` bigint(20) UNSIGNED NOT NULL DEFAULT '0',
  `game_day` tinyint(3) UNSIGNED NOT NULL DEFAULT '0',
  `status` varchar(20) DEFAULT '' NOT NULL,
  `finished` tinyint(1) NOT NULL DEFAULT '0',
  `priority` tinyint(1) UNSIGNED NOT NULL DEFAULT '0',
  `home_scores` varchar(10) NOT NULL DEFAULT '',
  `away_scores` varchar(10) NOT NULL DEFAULT '',
  `home_points` smallint(6) NOT NULL DEFAULT '0',
  `away_points` smallint(6) NOT NULL DEFAULT '0',
  `home_bonus_points` smallint(6) NOT NULL DEFAULT '0',
  `away_bonus_points` smallint(6) NOT NULL DEFAULT '0',
  `home_outcome` varchar(10) NOT NULL DEFAULT '',
  `away_outcome` varchar(10) NOT NULL DEFAULT '',
  `special_status` varchar(20) NOT NULL DEFAULT '',
  `extra_info` longtext NOT NULL,
  PRIMARY KEY  (`game_id`),
  KEY `tournament_id` (`tournament_id`),
  KEY `stage_id` (`stage_id`),
  KEY `home_team` (`home_team`),
  KEY `away_team` (`away_team`),
  KEY `kickoff` (`kickoff`),
  KEY `venue_id` (`venue_id`),
  KEY `status` (`status`),
  KEY `finished` (`finished`),
  KEY `priority` (`priority`)
) $charset_collate;
CREATE TABLE {$wpdb->prefix}sl_events (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `type` varchar(200) DEFAULT '' NOT NULL,
  `game_id` bigint(20) UNSIGNED NOT NULL,
  `team_id` bigint(20) UNSIGNED NOT NULL,
  `team_id_opp` bigint(20) UNSIGNED NOT NULL,
  `time` varchar(50) DEFAULT '' NOT NULL,
  `player_id` bigint(20) UNSIGNED NOT NULL,
  `sorting` int(10) UNSIGNED NOT NULL,
  `score` varchar(50) DEFAULT '' NOT NULL,
  `comment` text NOT NULL,
  `params` longtext NOT NULL,
  `player_out` varchar(50) DEFAULT '' NOT NULL,
  PRIMARY KEY  (`id`),
  KEY `game_id` (`game_id`)
) $charset_collate;
CREATE TABLE {$wpdb->prefix}sl_missing_players (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `game_id` bigint(20) UNSIGNED NOT NULL,
  `player_id` bigint(20) UNSIGNED NOT NULL,
  `team_id` bigint(20) UNSIGNED NOT NULL,
  `reason` varchar(20) NOT NULL DEFAULT '',
  `comment` text NOT NULL,
  PRIMARY KEY  (id),
  KEY `game_id` (`game_id`),
  KEY `player_id` (`player_id`),
  KEY `team_id` (`team_id`)
) $charset_collate;
CREATE TABLE {$wpdb->prefix}sl_player_statistics (
  `game_id` bigint(20) UNSIGNED NOT NULL,
  `player_id` bigint(20) UNSIGNED NOT NULL,
  `team_id` bigint(20) UNSIGNED NOT NULL,
  `c_id__0` tinyint(3) UNSIGNED NOT NULL DEFAULT '1',
  PRIMARY KEY  (`game_id`,`team_id`,`player_id`),
  KEY `player_id` (`player_id`),
  KEY `game_id` (`game_id`),
  KEY `c_id__0` (`c_id__0`),
  KEY `team_id` (`team_id`)
) $charset_collate;
";
	}

	/**
	 * Run the version steps. sl_version moves after each one, so a step that fails is the
	 * only one a later run repeats.
	 *
	 * @param string $version_saved Stored plugin version.
	 */
	private function version_upgrade( string $version_saved ) {
		if ( version_compare( $version_saved, '0.5.14', '<' ) ) {
			update_option( 'sl_version', '0.5.14', true );
		}

		if ( version_compare( $version_saved, '0.10.0', '<' ) ) {
			$this->convert_old_config_to_new_format();
			update_option( 'sl_version', '0.10.0', true );
		}

		if ( version_compare( $version_saved, '0.10.0', '=' ) ) {
			$this->reset_v010_cache();
		}

		if ( version_compare( $version_saved, '0.11.0', '<' ) ) {
			$this->upgrade_0_11_customizer();
			update_option( 'sl_version', '0.11.0', true );
		}

		if ( version_compare( $version_saved, '0.12.5.1', '<' ) ) {
			$this->upgrade_0_12_6_football();
			update_option( 'sl_version', '0.12.5.1', true );
		}

		/*
		|--------------------------------------------------------------------
		| Introduce Data Schema in v0.13
		|--------------------------------------------------------------------
		*/
		if ( version_compare( $version_saved, '0.12.8', '<' ) ) {
			update_option( 'sl_data_schema', empty( $this->get_toolbox_updater_tasks( 'tasks' ) ) ? 13 : 12, true );
			update_option( 'sl_version', '0.12.8', true );
		}
	}

	/**
	 * 0.15.0: sl_games holds published, fixed games only. Drop the other rows and recalculate
	 * the standings that counted them. Safe to run twice.
	 *
	 * @since 0.15.0
	 */
	public function upgrade_0_15_game_rows() {
		foreach ( $this->plugin->game->delete_non_public_rows() as $game_id ) {
			$this->plugin->standing->calculate_standing_prepare( $game_id );
		}
	}

	/**
	 * 0.15.0: `_sl_temp_player_stats` becomes JSON ( an old serialized list is converted, an empty one
	 * deleted ) and the `_sl_events` mirror goes - the change hash reads the sl_events rows. Safe to run twice.
	 *
	 * @since 0.15.0
	 */
	public static function upgrade_0_15_game_stats_meta() {
		global $wpdb;

		$rows = $wpdb->get_results( $wpdb->prepare( "SELECT meta_id, post_id, meta_value FROM {$wpdb->postmeta} WHERE meta_key = %s", '_sl_temp_player_stats' ) );

		foreach ( $rows as $row ) {
			if ( ! is_serialized( $row->meta_value ) ) {
				continue;
			}

			$value = unserialize( $row->meta_value, [ 'allowed_classes' => false ] ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.serialize_unserialize

			if ( empty( $value ) || ! is_array( $value ) ) {
				delete_metadata_by_mid( 'post', $row->meta_id );
			} else {
				// No wp_slash(): unlike update_post_meta(), update_metadata_by_mid() doesn't unslash
				update_metadata_by_mid( 'post', $row->meta_id, wp_json_encode( array_values( $value ) ) );
			}
		}

		delete_post_meta_by_key( '_sl_events' );
	}

	/**
	 * 0.15.0 ( SL-BUG-107 ): since 0.14.0 the API importers stored their player stats rows as "did not play"
	 * ( c_id__0 = 0 ). A row with any stat value set is marked played; a row with none keeps 0. Runs once, on
	 * this upgrade only: since 0.15.0 the game editor and the SportsPress importer store played 0 with stats
	 * on purpose ( an unused sub ), so a later run would overwrite them. Safe to run twice.
	 *
	 * @return int Rows marked played.
	 * @throws RuntimeException When the update fails ( the step runs again on the next request ).
	 * @since 0.15.0
	 */
	public static function upgrade_0_15_played_flag(): int {
		global $wpdb;

		$stat_ids = array_diff( sports_leagues()->player_stats->get_player_db_stat_ids(), [ 0 ] );

		if ( empty( $stat_ids ) ) {
			return 0;
		}

		$stat_columns = implode(
			', ',
			array_map(
				function ( $stat_id ) {
					return '`c_id__' . absint( $stat_id ) . '`';
				},
				$stat_ids
			)
		);

		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.DirectDatabaseQuery -- $stat_columns built from absint() ids
		$updated = $wpdb->query( "UPDATE {$wpdb->prefix}sl_player_statistics SET c_id__0 = 1 WHERE c_id__0 = 0 AND CONCAT_WS( '', {$stat_columns} ) <> ''" );

		if ( false === $updated ) {
			throw new RuntimeException( 'Played flag repair failed: ' . esc_html( $wpdb->last_error ) );
		}

		if ( $updated ) {
			sports_leagues()->cache->flush_all_cache();
		}

		return (int) $updated;
	}

	/**
	 * 0.15.0: a site that already has games starts with the Dashboard Setup list hidden.
	 * New sites (and sites with no games yet) see it. Never overwrites a stored choice.
	 *
	 * @since 0.15.0
	 */
	public static function upgrade_0_15_dashboard_setup() {
		global $wpdb;

		if ( false !== get_option( Sports_Leagues_Dashboard::SETUP_HIDDEN_OPTION ) ) {
			return;
		}

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		if ( absint( $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}sl_games" ) ) > 0 ) {
			add_option( Sports_Leagues_Dashboard::SETUP_HIDDEN_OPTION, 'yes', '', false );
		}
	}

	/**
	 * 0.15.0: a site that used the old settings screens ( CMB2 Settings, Text Options, Sports
	 * Settings, the Customizer panel ) gets the one-time "Settings moved" notice on Settings.
	 * A new site has none of their rows yet, so it never sees it.
	 *
	 * @since 0.15.0
	 */
	public static function upgrade_0_15_settings_moved_notice() {

		foreach ( [ 'sports_leagues_settings', 'sports_leagues_text', 'sports_leagues_premium_options', 'anwp-sl-customizer' ] as $row ) {
			if ( false !== get_option( $row ) ) {
				add_option( Sports_Leagues_REST_Settings::MOVED_NOTICE_OPTION, 'yes', '', false );

				return;
			}
		}
	}

	/**
	 * Register REST routes.
	 */
	public function add_rest_routes() {
		register_rest_route(
			'sports-leagues/api-toolbox-updater',
			'/get_toolbox_updater_tasks/',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'get_toolbox_updater_tasks' ],
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
			]
		);

		register_rest_route(
			'sports-leagues/api-toolbox-updater',
			'/sync_table__player_statistics/',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'run_sync_table_player_statistics' ],
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
			]
		);

		register_rest_route(
			'sports-leagues/api-toolbox-updater',
			'/migrate_table__sl_player_stats/',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'run_migrate_table_sl_player_stats' ],
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
			]
		);

		register_rest_route(
			'sports-leagues/api-toolbox-updater',
			'/hide/',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'hide_migrate_notice' ],
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
			]
		);
	}

	/**
	 * v0.12.6
	 */
	public function upgrade_0_12_6_football() {
		if ( 'am_football' === Sports_Leagues_Config::get_value( 'sport' ) ) {
			$sports_leagues_config          = get_option( 'sports_leagues_config', [] );
			$sports_leagues_config['sport'] = 'football';

			update_option( 'sports_leagues_config', $sports_leagues_config, true );
		}
	}

	/**
	 * v0.11.0
	 */
	public function upgrade_0_11_customizer() {

		$customizer_settings = [];

		if ( Sports_Leagues_Options::get_value( 'load_alternative_page_layout' ) ) {
			if ( ! isset( $customizer_settings['general'] ) ) {
				$customizer_settings['general'] = [];
			}

			$customizer_settings['general']['load_alternative_page_layout'] = Sports_Leagues_Options::get_value( 'load_alternative_page_layout' );
		}

		if ( 'no' === Sports_Leagues_Options::get_value( 'hide_post_titles' ) ) {
			if ( ! isset( $customizer_settings['general'] ) ) {
				$customizer_settings['general'] = [];
			}

			$customizer_settings['general']['hide_post_titles'] = 'no';
		}

		if ( Sports_Leagues_Options::get_value( 'team_roster_layout' ) ) {
			if ( ! isset( $customizer_settings['roster'] ) ) {
				$customizer_settings['roster'] = [];
			}

			$customizer_settings['roster']['team_roster_layout'] = 'grid';
		}

		if ( Sports_Leagues_Options::get_value( 'default_player_photo' ) ) {
			if ( ! isset( $customizer_settings['player'] ) ) {
				$customizer_settings['player'] = [];
			}

			$customizer_settings['player']['default_player_photo'] = Sports_Leagues_Options::get_value( 'default_player_photo' );
		}

		if ( 'no' === Sports_Leagues_Options::get_value( 'link_to_the_game_player_stats' ) ) {
			if ( ! isset( $customizer_settings['player'] ) ) {
				$customizer_settings['player'] = [];
			}

			$customizer_settings['player']['link_to_the_game_player_stats'] = 'no';
		}

		if ( 'title' === Sports_Leagues_Options::get_value( 'team_name_slim' ) ) {
			if ( ! isset( $customizer_settings['game_list'] ) ) {
				$customizer_settings['game_list'] = [];
			}

			$customizer_settings['game_list']['team_name_slim'] = 'title';
		}

		if ( 'no' === Sports_Leagues_Options::get_value( 'colorize_team_header' ) ) {
			if ( ! isset( $customizer_settings['game'] ) ) {
				$customizer_settings['game'] = [];
			}

			$customizer_settings['game']['colorize_team_header'] = 'no';
		}

		if ( 'no' === Sports_Leagues_Options::get_value( 'show_player_position' ) ) {
			if ( ! isset( $customizer_settings['game'] ) ) {
				$customizer_settings['game'] = [];
			}

			$customizer_settings['game']['show_player_position'] = 'no';
		}

		if ( 'no' === Sports_Leagues_Options::get_value( 'show_staff_job' ) ) {
			if ( ! isset( $customizer_settings['game'] ) ) {
				$customizer_settings['game'] = [];
			}

			$customizer_settings['game']['show_staff_job'] = 'no';
		}

		if ( 'hide' === Sports_Leagues_Options::get_value( 'team_series_game_header' ) ) {
			if ( ! isset( $customizer_settings['game'] ) ) {
				$customizer_settings['game'] = [];
			}

			$customizer_settings['game']['team_series_game_header'] = 'hide';
		}

		if ( 'no' === Sports_Leagues_Options::get_value( 'show_team_series' ) ) {
			if ( ! isset( $customizer_settings['standing'] ) ) {
				$customizer_settings['standing'] = [];
			}

			$customizer_settings['standing']['show_team_series'] = 'no';
		}

		if ( 'no' === Sports_Leagues_Options::get_value( 'show_standing_full_screen_link' ) ) {
			if ( ! isset( $customizer_settings['standing'] ) ) {
				$customizer_settings['standing'] = [];
			}

			$customizer_settings['standing']['show_standing_full_screen_link'] = 'no';
		}

		if ( in_array( Sports_Leagues_Options::get_value( 'game_period_scores' ), [ 'hide', 'line' ], true ) ) {
			if ( ! isset( $customizer_settings['game'] ) ) {
				$customizer_settings['game'] = [];
			}

			$customizer_settings['game']['game_period_scores'] = Sports_Leagues_Options::get_value( 'game_period_scores' );
		}

		if ( ! empty( $customizer_settings ) ) {
			update_option( 'anwp-sl-customizer', $customizer_settings, true );
		}
	}

	/**
	 * Reset v0.10 cache
	 */
	public function reset_v010_cache() {

		$cached_keys = get_option( 'sl_cached_keys', [] );

		if ( empty( $cached_keys ) ) {
			return;
		}

		foreach ( $cached_keys as $cached_key ) {
			delete_transient( $cached_key );
		}

		delete_option( 'sl_cached_keys' );
	}

	/**
	 * Migrate config to v0.10
	 */
	public function convert_old_config_to_new_format() {

		$old_config = get_option( 'sports_leagues_config' );

		if ( ! empty( $old_config ) ) {

			$new_config = [];

			// Position
			if ( ! empty( $old_config['position'] ) && is_array( $old_config['position'] ) ) {

				$new_config['position'] = [];

				foreach ( $old_config['position'] as $position_option ) {
					$new_config['position'][] = [
						'name' => isset( $position_option['name'] ) ? $position_option['name'] : '',
						'id'   => isset( $position_option['name'] ) ? $position_option['name'] : '',
						'abbr' => isset( $position_option['abbr'] ) ? $position_option['abbr'] : '',
					];
				}
			}

			// ID -> NAME options
			foreach ( [ 'roster_groups', 'game_player_groups', 'official_groups', 'staff_roster_groups', 'game_staff_groups', 'game_team_stats' ] as $config_option_2 ) {
				if ( ! empty( $old_config[ $config_option_2 ] ) && is_array( $old_config[ $config_option_2 ] ) ) {

					$new_config[ $config_option_2 ] = [];

					foreach ( $old_config[ $config_option_2 ] as $config_option_2_item ) {
						$new_config[ $config_option_2 ][] = [
							'name' => isset( $config_option_2_item ) ? $config_option_2_item : '',
							'id'   => isset( $config_option_2_item ) ? $config_option_2_item : '',
						];
					}
				}
			}

			// Copy
			$copied_options = [
				'roster_status',
				'points_ft_win',
				'points_ov_win',
				'points_pen_win',
				'points_draw',
				'points_pen_loss',
				'points_ov_loss',
				'points_ft_loss',
				'num_of_periods',
				'team_series_w',
				'team_series_d',
				'team_series_l',
				'standing_str__played',
				'standing_str__all_win',
				'standing_str__ft_win',
				'standing_str__ov_win',
				'standing_str__pen_win',
				'standing_str__draw',
				'standing_str__all_loss',
				'standing_str__ft_loss',
				'standing_str__ov_loss',
				'standing_str__pen_loss',
				'standing_str__sf',
				'standing_str__sa',
				'standing_str__sd',
				'standing_str__ratio',
				'standing_str__bpts',
				'standing_str__pts',
			];

			foreach ( $copied_options as $config_option_3 ) {
				if ( isset( $old_config[ $config_option_3 ] ) ) {
					$new_config[ $config_option_3 ] = $old_config[ $config_option_3 ];
				}
			}

			update_option( 'sports_leagues_config', $new_config, true );
			update_option( 'sports_leagues_config__b10', $old_config, false );
		}
	}

	/**
	 */
	public function get_toolbox_updater_tasks( $output = '' ) {
		global $wpdb;

		$tasks = [];

		/*
		|--------------------------------------------------------------------
		| Check database structure mirrors statistic's config
		|--------------------------------------------------------------------
		*/
		$stat_columns_to_create = sports_leagues()->player_stats->check_player_stats_db_sync_needed();

		if ( $stat_columns_to_create ) {
			$tasks[] = [
				'status'      => 'pending',
				'total'       => count( $stat_columns_to_create ),
				'order'       => 5,
				'title'       => __( 'Add new player stats columns', 'sports-leagues' ),
				'slug'        => 'sync_table__player_statistics',
				'description' => __( 'Your player game stats have columns that the sl_player_statistics table doesn\'t have yet.', 'sports-leagues' ),
				'unit'        => 'columns',
				'subtasks'    => $stat_columns_to_create,
			];
		}

		/*
		|--------------------------------------------------------------------
		| Migrate Player Statistics to players table
		|--------------------------------------------------------------------
		*/
		if ( $wpdb->get_var( "SHOW TABLES LIKE '{$wpdb->prefix}sl_player_stats';" ) ) {
			if ( intval( $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}sl_player_stats WHERE migrated = 0;" ) ) ) {
				$games_to_migrate = $wpdb->get_col( "SELECT DISTINCT game_id FROM {$wpdb->prefix}sl_player_stats WHERE migrated = 0;" );

				$tasks[] = [
					'status'      => 'pending',
					'total'       => count( $games_to_migrate ),
					'order'       => 10,
					'title'       => __( 'Move old player stats to the new table', 'sports-leagues' ),
					'slug'        => 'migrate_table__sl_player_stats',
					'description' => __( 'Copies the rows of the old sl_player_stats table into sl_player_statistics, one game at a time.', 'sports-leagues' ),
					'unit'        => 'games',
					'subtasks'    => $games_to_migrate,
				];
			}
		}

		/*
		|--------------------------------------------------------------------
		| Output
		|--------------------------------------------------------------------
		*/
		$updater_tasks = wp_list_sort( apply_filters( 'sports-leagues/toolbox-updater/get_updater_tasks', $tasks ), 'order' );

		if ( 12 === absint( get_option( 'sl_data_schema' ) ) && empty( $updater_tasks ) ) {
			sports_leagues()->cache->flush_all_cache();
			update_option( 'sl_data_schema', 13, true );
		}

		do_action( 'sports-leagues/toolbox-updater/after_get_updater_tasks', $updater_tasks );

		if ( 'tasks' === $output ) {
			return $updater_tasks;
		}

		return rest_ensure_response( [ 'tasks' => $updater_tasks ] );
	}

	/**
	 * Run task to create statistical column in players table.
	 *
	 * @param WP_REST_Request $request
	 *
	 * @return WP_Error|WP_HTTP_Response|WP_REST_Response
	 */
	public function run_sync_table_player_statistics( WP_REST_Request $request ) {
		$subtasks = array_map( 'absint', $request->get_param( 'subtasks' ) );

		foreach ( $subtasks as $subtask ) {
			$create_result = sports_leagues()->player_stats->create_stat_column_in_players_table( $subtask );

			if ( false === $create_result ) {
				global $wpdb;

				return new WP_Error( 'anwp_rest_error', 'Error DB - :' . absint( $wpdb->last_error ?? '' ), [ 'status' => 400 ] );
			}
		}

		return rest_ensure_response( [] );
	}

	/**
	 * Run task to migrate "player_stats" data to "players" table.
	 *
	 * @param WP_REST_Request $request
	 *
	 * @return WP_Error|WP_HTTP_Response|WP_REST_Response
	 */
	public function run_migrate_table_sl_player_stats( WP_REST_Request $request ) {
		global $wpdb;

		$game_ids = array_map( 'absint', $request->get_param( 'subtasks' ) );
		$columns  = json_decode( get_option( 'sl_columns_game' ), true );

		if ( empty( $game_ids ) ) {
			return rest_ensure_response( [] );
		}

		foreach ( $game_ids as $game_id ) {
			$items = $wpdb->get_results(
				$wpdb->prepare(
					"
				SELECT *
				FROM {$wpdb->prefix}sl_player_stats
				WHERE game_id = %d
				",
					$game_id
				)
			);

			$club_player__grouped = [];

			foreach ( $items as $item ) {
				$slug = $item->team_id . '-' . $item->player_id;

				if ( empty( $club_player__grouped[ $slug ] ) ) {
					$club_player__grouped[ $slug ] = [];
				}

				$club_player__grouped[ $slug ][ $item->stats_id ] = $item->value;
			}

			foreach ( $club_player__grouped as $group_slug => $group_data ) {
				$slugs = explode( '-', $group_slug );

				if ( ! sports_leagues()->player_stats->update_player_advanced_game_stats( $game_id, $slugs[1], $slugs[0], $group_data ) ) {
					if ( 'sl_game' === get_post_type( $game_id ) && ! empty( $columns ) ) {
						return new WP_Error( 'anwp_rest_error', 'Error updating data - ID:' . absint( $game_id ) . ' - Data: ' . wp_json_encode( $group_data ), [ 'status' => 400 ] );
					}
				}
			}

			$wpdb->update(
				$wpdb->prefix . 'sl_player_stats',
				[ 'migrated' => 1 ],
				[ 'game_id' => $game_id ]
			);
		}

		return rest_ensure_response( [] );
	}

	/**
	 * Force hide v0.13.0 migration notice.
	 */
	public function hide_migrate_notice() {
		if ( 13 > absint( get_option( 'sl_data_schema' ) ) ) {
			sports_leagues()->cache->flush_all_cache();
			update_option( 'sl_data_schema', 13, true );
		}

		return rest_ensure_response( [] );
	}
}
