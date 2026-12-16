<?php
/**
 * Sports Leagues :: DB.
 *
 * Base class for custom tables with a single integer primary key.
 * Ported from AnWP Football Leagues `AnWPFL_DB` (FL 0.19), with these changes:
 * - columns that don't exist are reported, not dropped silently (FL trap: `upsert()` whitelist);
 * - `fetch_rows()` primes the row cache, `fetch_columns()` is the uncached narrow read (FL trap: no prime);
 * - the column list is cached per request, so a write costs one query, not three;
 * - the table name is resolved through `$wpdb->prefix` on every call, so `switch_to_blog()` is safe.
 *
 * Subclasses set `$table` ( no prefix ) and `$primary_key` in their constructor, or redeclare
 * them typed ( `protected string $table = 'sl_games';` ) - an untyped redeclaration is a fatal.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

/**
 * Sports Leagues :: DB.
 */
abstract class Sports_Leagues_DB {

	/**
	 * Core custom tables, registered on `$wpdb` by register_tables().
	 *
	 * @since 0.15.0
	 */
	const CORE_TABLES = [
		'sl_games',
		'sl_events',
		'sl_missing_players',
		'sl_player_statistics',
	];

	/**
	 * Table name without the WordPress prefix (e.g. 'sl_games').
	 *
	 * @var string
	 */
	protected string $table = '';

	/**
	 * Primary key column - a single integer column.
	 *
	 * @var string
	 */
	protected string $primary_key = '';

	/**
	 * Per-request row cache shared by all subclasses.
	 * Keyed by "{full table name}-{id}"; null = the row is known not to exist.
	 *
	 * @var array<string, array|null>
	 */
	private static array $row_cache = [];

	/**
	 * Per-request column lists, keyed by full table name.
	 *
	 * @var array<string, string[]>
	 */
	private static array $columns_cache = [];

	/**
	 * Unknown-column reports already raised as notices in this request.
	 *
	 * @var array<string, bool>
	 */
	private static array $reported = [];

	/**
	 * Register the core tables on `$wpdb` ( `$wpdb->sl_games` etc. ).
	 * Added to `$wpdb->tables`, so `switch_to_blog()` re-prefixes them.
	 *
	 * @since 0.15.0
	 */
	public static function register_tables(): void {
		global $wpdb;

		foreach ( self::CORE_TABLES as $table ) {
			$wpdb->$table = $wpdb->prefix . $table;

			if ( ! in_array( $table, $wpdb->tables, true ) ) {
				$wpdb->tables[] = $table;
			}
		}
	}

	/**
	 * Forget the cached column lists. Call after dbDelta() or an ALTER TABLE.
	 *
	 * @since 0.15.0
	 */
	public static function flush_schema_cache(): void {
		self::$columns_cache = [];
	}

	/**
	 * Full table name for the current blog.
	 *
	 * @since 0.15.0
	 *
	 * @return string
	 */
	public function table_name(): string {
		global $wpdb;

		return $wpdb->prefix . $this->table;
	}

	/**
	 * Build cache key from table name and row ID.
	 *
	 * @param int $id Row ID.
	 *
	 * @return string
	 */
	private function cache_key( int $id ): string {
		return $this->table_name() . '-' . $id;
	}

	/**
	 * Get a single full row by primary key.
	 *
	 * Uses the per-request cache, including negative caching of missing rows.
	 * A failed query is not cached.
	 *
	 * @param int $id Row ID.
	 *
	 * @return array|null Row as associative array or null if not found.
	 */
	public function get_row( int $id ): ?array {

		if ( $id <= 0 ) {
			return null;
		}

		$key = $this->cache_key( $id );

		if ( array_key_exists( $key, self::$row_cache ) ) {
			return self::$row_cache[ $key ];
		}

		global $wpdb;

		$table = $this->table_name();

		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- table and PK come from the subclass, not from input.
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM `{$table}` WHERE `{$this->primary_key}` = %d", $id ), ARRAY_A );

		if ( '' !== $wpdb->last_error ) {
			return null;
		}

		self::$row_cache[ $key ] = $row;

		return $row;
	}

	/**
	 * Cached row without a query. Doesn't tell "not cached" from "cached as null" - see has_cached_row().
	 *
	 * @param int $id Row ID.
	 *
	 * @return array|null
	 */
	protected function get_cached_row( int $id ): ?array {
		return self::$row_cache[ $this->cache_key( $id ) ] ?? null;
	}

	/**
	 * Whether a row ID is in the cache (even as null).
	 *
	 * @param int $id Row ID.
	 *
	 * @return bool
	 */
	protected function has_cached_row( int $id ): bool {
		return array_key_exists( $this->cache_key( $id ), self::$row_cache );
	}

	/**
	 * Push a full row (or null for a missing one) into the cache.
	 * Never push a partial row: get_row() callers expect every column.
	 *
	 * @param int        $id  Row ID.
	 * @param array|null $row Full row or null.
	 */
	protected function cache_row( int $id, ?array $row ): void {
		self::$row_cache[ $this->cache_key( $id ) ] = $row;
	}

	/**
	 * Cache null for IDs known not to exist in this table (post IDs of other post types).
	 * Doesn't overwrite IDs already cached.
	 *
	 * @param int[] $ids Post IDs known to not exist in this table.
	 */
	public function prime_missing_ids( array $ids ): void {
		foreach ( $ids as $id ) {
			$id = (int) $id;

			if ( $id <= 0 || $this->has_cached_row( $id ) ) {
				continue;
			}

			$this->cache_row( $id, null );
		}
	}

	/**
	 * Invalidate a single row in the cache.
	 *
	 * @param int $id Row ID.
	 */
	protected function invalidate_cache( int $id ): void {
		unset( self::$row_cache[ $this->cache_key( $id ) ] );
	}

	/**
	 * Reset row cache for this table, or all tables.
	 *
	 * @param bool $all Clear cache for all tables (default: this table only).
	 */
	public function reset_cache( bool $all = false ): void {
		if ( $all ) {
			self::$row_cache = [];
			return;
		}

		$prefix = $this->table_name() . '-';

		foreach ( self::$row_cache as $key => $_ ) {
			if ( str_starts_with( $key, $prefix ) ) {
				unset( self::$row_cache[ $key ] );
			}
		}
	}

	/**
	 * Bulk fetch full rows by primary key - cache-aware.
	 *
	 * Cached IDs are served from the cache; the rest are read in one query and primed
	 * (found rows as rows, missing IDs as null), so later get_row() calls cost nothing.
	 *
	 * @since 0.15.0 Primes the row cache ( FL's version didn't ).
	 *
	 * @param int[] $ids Row IDs.
	 *
	 * @return array[] Full rows keyed by primary key, missing IDs left out.
	 */
	protected function fetch_rows( array $ids ): array {
		$ids = array_unique( array_filter( array_map( 'absint', $ids ) ) );

		if ( empty( $ids ) ) {
			return [];
		}

		$missing = [];

		foreach ( $ids as $id ) {
			if ( ! $this->has_cached_row( $id ) ) {
				$missing[] = $id;
			}
		}

		if ( $missing ) {
			global $wpdb;

			$table = $this->table_name();
			$pk    = $this->primary_key;

			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- table and PK come from the subclass, placeholders built from count.
			$rows = $wpdb->get_results( $wpdb->prepare( "SELECT * FROM `{$table}` WHERE `{$pk}` IN (" . implode( ',', array_fill( 0, count( $missing ), '%d' ) ) . ')', $missing ), ARRAY_A );

			if ( '' === $wpdb->last_error ) {
				$found = [];

				foreach ( (array) $rows as $row ) {
					$found[ (int) $row[ $pk ] ] = $row;
				}

				foreach ( $missing as $id ) {
					$this->cache_row( $id, $found[ $id ] ?? null );
				}
			}
		}

		$keyed = [];

		foreach ( $ids as $id ) {
			$row = $this->get_cached_row( $id );

			if ( null !== $row ) {
				$keyed[ $id ] = $row;
			}
		}

		return $keyed;
	}

	/**
	 * Bulk fetch some columns by primary key - never cached.
	 *
	 * For narrow reads (lists, counts). The primary key is always included.
	 * Unknown columns are reported and left out.
	 *
	 * @since 0.15.0
	 *
	 * @param int[]    $ids     Row IDs.
	 * @param string[] $columns Column names.
	 *
	 * @return array[] Partial rows keyed by primary key.
	 */
	protected function fetch_columns( array $ids, array $columns ): array {
		$ids = array_unique( array_filter( array_map( 'absint', $ids ) ) );

		if ( empty( $ids ) ) {
			return [];
		}

		$pk      = $this->primary_key;
		$columns = array_keys( $this->whitelist( array_fill_keys( $columns, '' ), __FUNCTION__, 0 ) );
		$columns = array_unique( array_merge( [ $pk ], $columns ) );
		$select  = '`' . implode( '`, `', $columns ) . '`';
		$table   = $this->table_name();

		global $wpdb;

		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- columns whitelisted against DESCRIBE, placeholders built from count.
		$rows = $wpdb->get_results( $wpdb->prepare( "SELECT {$select} FROM `{$table}` WHERE `{$pk}` IN (" . implode( ',', array_fill( 0, count( $ids ), '%d' ) ) . ')', $ids ), ARRAY_A );

		$keyed = [];

		foreach ( (array) $rows as $row ) {
			$keyed[ (int) $row[ $pk ] ] = $row;
		}

		return $keyed;
	}

	/**
	 * Insert or update a row.
	 *
	 * Uses INSERT ... ON DUPLICATE KEY UPDATE. Only columns listed in $update_columns
	 * are modified on conflict - prevents core saves from clobbering premium columns
	 * (and vice versa). Identifying columns go in $data but not in $update_columns:
	 * a fresh INSERT gets them, an UPDATE keeps the stored values.
	 *
	 * Columns that don't exist in the table are reported ( sports-leagues/db/columns_dropped )
	 * and left out; the real columns are still written.
	 *
	 * Pass null ( not '' ) for a nullable column - it's written as SQL NULL.
	 *
	 * @param int   $id             Row ID (primary key value).
	 * @param array $data           Column => value pairs for INSERT.
	 * @param array $update_columns Column names to include in ON DUPLICATE KEY UPDATE.
	 *
	 * @return bool True on success, false on failure.
	 */
	public function upsert( int $id, array $data, array $update_columns ): bool {
		global $wpdb;

		if ( $id <= 0 || empty( $data ) || empty( $update_columns ) ) {
			return false;
		}

		$data[ $this->primary_key ] = $id;

		$update_columns = array_map( 'strtolower', $update_columns );
		$data           = $this->whitelist( $data, __FUNCTION__, $id, $update_columns );
		$data_keys      = array_keys( $data );

		// Only update columns that exist in $data ( whitelisted against the table above ).
		$update_columns = array_values( array_intersect( $update_columns, $data_keys ) );

		if ( empty( $update_columns ) ) {
			return false;
		}

		// Null values emit literal SQL NULL - %s with null gives '', which a DATE DEFAULT NULL column stores as '0000-00-00'.
		$insert_columns = '`' . implode( '`, `', $data_keys ) . '`';
		$insert_places  = [];
		$insert_values  = [];

		foreach ( $data_keys as $col ) {
			if ( null === $data[ $col ] ) {
				$insert_places[] = 'NULL';
			} else {
				$insert_places[] = '%s';
				$insert_values[] = $data[ $col ];
			}
		}

		$insert_places = implode( ', ', $insert_places );

		$update_parts  = [];
		$update_values = [];

		foreach ( $update_columns as $col ) {
			if ( null === $data[ $col ] ) {
				$update_parts[] = "`$col` = NULL";
			} else {
				$update_parts[]  = "`$col` = %s";
				$update_values[] = $data[ $col ];
			}
		}

		$update_clause = implode( ', ', $update_parts );
		$all_values    = array_merge( $insert_values, $update_values ); // Never empty: the primary key is always bound.
		$table         = $this->table_name();

		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- columns whitelisted against DESCRIBE, %s placeholders built in $insert_places / $update_clause.
		$result = $wpdb->query( $wpdb->prepare( "INSERT INTO `{$table}` ({$insert_columns}) VALUES ({$insert_places}) ON DUPLICATE KEY UPDATE {$update_clause}", $all_values ) );

		$this->invalidate_cache( $id );

		return false !== $result;
	}

	/**
	 * Update a row.
	 *
	 * @param int    $row_id Value of the $where column.
	 * @param array  $data   Column => value pairs; unknown columns are reported and left out.
	 * @param string $where  Column to match on ( default: primary key ).
	 *
	 * @return bool True on success ( also when no row matched ), false on failure.
	 */
	public function update( int $row_id, array $data = [], string $where = '' ): bool {
		global $wpdb;

		if ( $row_id <= 0 ) {
			return false;
		}

		if ( '' === $where ) {
			$where = $this->primary_key;
		}

		$where = strtolower( $where );
		$data  = $this->whitelist( $data, __FUNCTION__, $row_id, [ $where ] );

		if ( empty( $data ) || ! in_array( $where, $this->get_columns(), true ) ) {
			return false;
		}

		if ( false === $wpdb->update( $this->table_name(), $data, [ $where => $row_id ] ) ) {
			return false;
		}

		// Matched on another column: we don't know which primary keys changed.
		if ( $where === $this->primary_key ) {
			$this->invalidate_cache( $row_id );
		} else {
			$this->reset_cache();
		}

		return true;
	}

	/**
	 * Insert a new row.
	 *
	 * @param array $data Column => value pairs; unknown columns are reported and left out.
	 *
	 * @return int|false Number of rows inserted, or false on error.
	 */
	public function insert( array $data ) {
		global $wpdb;

		$data   = array_change_key_case( $data );
		$row_id = (int) ( $data[ $this->primary_key ] ?? 0 );
		$data   = $this->whitelist( $data, __FUNCTION__, $row_id );

		if ( empty( $data ) ) {
			return false;
		}

		$result = $wpdb->insert( $this->table_name(), $data );

		// Drop a negative-cache entry for the new row.
		$row_id = $row_id ? $row_id : (int) $wpdb->insert_id;

		if ( $row_id > 0 ) {
			$this->invalidate_cache( $row_id );
		}

		return $result;
	}

	/**
	 * Delete a row identified by the primary key.
	 *
	 * @param int $row_id Row ID.
	 *
	 * @return bool
	 */
	public function delete( int $row_id = 0 ): bool {
		global $wpdb;

		if ( $row_id <= 0 ) {
			return false;
		}

		if ( false === $wpdb->delete( $this->table_name(), [ $this->primary_key => $row_id ], [ '%d' ] ) ) {
			return false;
		}

		$this->invalidate_cache( $row_id );

		return true;
	}

	/**
	 * Columns of a table, cached per request.
	 * A missing table returns [] and isn't cached.
	 *
	 * @param string $table Full table name ( default: this table ).
	 *
	 * @return string[]
	 */
	public function get_columns( string $table = '' ): array {
		global $wpdb;

		if ( '' === $table ) {
			$table = $this->table_name();
		}

		if ( isset( self::$columns_cache[ $table ] ) ) {
			return self::$columns_cache[ $table ];
		}

		if ( ! $this->table_exists( $table ) ) {
			return [];
		}

		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- table name checked by table_exists().
		$columns = $wpdb->get_col( "DESCRIBE `{$table}`", 0 );

		if ( empty( $columns ) ) {
			return [];
		}

		self::$columns_cache[ $table ] = array_map( 'strtolower', $columns );

		return self::$columns_cache[ $table ];
	}

	/**
	 * Checks whether a table exists in DB.
	 *
	 * @param string $table Full table name.
	 *
	 * @return bool
	 */
	public function table_exists( string $table ): bool {
		global $wpdb;

		return $table === $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( $table ) ) );
	}

	/**
	 * Keep only real columns; report the rest.
	 *
	 * @since 0.15.0
	 *
	 * @param array    $data       Column => value pairs.
	 * @param string   $method     Calling method, for the report.
	 * @param int      $row_id     Row ID, for the report ( 0 when unknown ).
	 * @param string[] $also_check More column names to validate ( upsert's update list, update's $where ).
	 *
	 * @return array Whitelisted data with lower-case keys.
	 */
	private function whitelist( array $data, string $method, int $row_id, array $also_check = [] ): array {
		$data    = array_change_key_case( $data );
		$columns = $this->get_columns();
		$unknown = array_merge(
			array_diff( array_map( 'strval', array_keys( $data ) ), $columns ),
			array_diff( $also_check, $columns )
		);

		if ( $unknown ) {
			$this->report_unknown_columns( array_values( array_unique( $unknown ) ), $method, $row_id );
		}

		return array_intersect_key( $data, array_flip( $columns ) );
	}

	/**
	 * Report columns that were left out of a read or write.
	 *
	 * The action fires on every call; the notice and the Query Monitor warning once per request
	 * for each table + method + column set, so a bulk import doesn't flood the log.
	 *
	 * @since 0.15.0
	 *
	 * @param string[] $unknown Column names that don't exist in the table.
	 * @param string   $method  Calling method.
	 * @param int      $row_id  Row ID ( 0 when unknown ).
	 */
	private function report_unknown_columns( array $unknown, string $method, int $row_id ): void {
		$table = $this->table_name();
		$key   = $table . '|' . $method . '|' . implode( ',', $unknown );

		if ( ! isset( self::$reported[ $key ] ) ) {
			self::$reported[ $key ] = true;

			$message = sprintf(
				'Unknown column(s) %1$s in table %2$s were left out of %3$s() ( row %4$d ). Check the CREATE TABLE in the upgrade class.',
				implode( ', ', $unknown ),
				$table,
				$method,
				$row_id
			);

			_doing_it_wrong( esc_html( static::class . '::' . $method ), esc_html( $message ), '0.15.0' );
			do_action( 'qm/warning', $message );
		}

		/**
		 * Fires when a read or write left out columns that don't exist in the table.
		 *
		 * @since 0.15.0
		 *
		 * @param string   $table   Full table name.
		 * @param string[] $unknown Column names left out.
		 * @param int      $row_id  Row ID ( 0 when unknown ).
		 * @param string   $method  upsert, update, insert or fetch_columns.
		 */
		do_action( 'sports-leagues/db/columns_dropped', $table, $unknown, $row_id, $method );
	}
}
