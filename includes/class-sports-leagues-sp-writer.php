<?php
/**
 * Sports Leagues :: SportsPress writer.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

/**
 * Writes what the SportsPress mapping plans (`Sports_Leagues_SP_Mapping`) into Sports Leagues, in batches on a cursor.
 *
 * 9c.3b: Sport Setup, positions and player stats (write_config()). 9c.4a: the run engine (steps, cursor, run log) and
 * the entities - league / season terms, venues, teams, sub-teams, players, staff, officials. 9c.4b: tournaments
 * (one per league x season pair), games, rosters. 9c.4c: standings (ranking rules, adjustments, typed tables frozen),
 * the active season and the run report. 9c.5a: per-player game data (box scores + lineups). Plan:
 * `.docs/plans/2026-11-sl-sportspress-import/PLAN.md`.
 *
 * Every imported object carries `_sl_sp_source` (post meta / term meta) = its SportsPress source key (`team:12`), so a
 * re-run finds it instead of adding a copy. Re-run = add new + fill empty (owner, 9c.4 review): new SportsPress objects
 * are created, an existing SL object only gets meta that is still empty in SL (a stored ID pointing at a deleted post
 * counts as empty), its title and slug stay. A trashed SL object stays out; a deleted one is created again.
 *
 * Meta goes through the editors' own field lists and sanitizers (`Sports_Leagues_Meta_Writer::sanitize_value()`) - the
 * editors' `save_metabox()` handlers need their nonce, so `wp_insert_post()` writes nothing else.
 */
class Sports_Leagues_SP_Writer {

	/**
	 * Source-key meta (post meta + term meta).
	 *
	 * @var string
	 */
	const SOURCE_KEY = '_sl_sp_source';

	/**
	 * Old SportsPress slug (9c.7 redirects).
	 *
	 * @var string
	 */
	const SLUG_KEY = '_sl_sp_slug';

	/**
	 * Run log option (JSON, not autoloaded).
	 *
	 * @var string
	 */
	const LOG_OPTION = 'sl_sp_import_log';

	/**
	 * Game meta: the `players_data` step wrote this game's lineups + player stats (an admin's data has no marker).
	 *
	 * @var string
	 */
	const PLAYER_DATA_KEY = '_sl_sp_player_data';

	/**
	 * Steps in run order.
	 *
	 * @var array
	 */
	const STEPS = [ 'config', 'terms', 'venues', 'teams', 'subteams', 'players', 'staff', 'officials', 'tournaments', 'games', 'rosters', 'players_data', 'standings', 'finish' ];

	/**
	 * SportsPress `sp_status` => SL special status (unplayed games only).
	 *
	 * @var array
	 */
	const SPECIAL_STATUS_MAP = [
		'tbd'       => 'TBD',
		'postponed' => 'PST',
		'cancelled' => 'CANC',
	];

	/**
	 * Default objects per batch.
	 *
	 * @var int
	 */
	const BATCH = 100;

	/**
	 * SportsPress post status => SL post status. Missing = skipped.
	 *
	 * @var array
	 */
	const STATUS_MAP = [
		'publish' => 'publish',
		'future'  => 'publish',
		'private' => 'private',
		'draft'   => 'draft',
		'pending' => 'draft',
	];

	/**
	 * Meta keys holding an SL post ID => the post type it must point at. A dangling ID counts as empty on a re-run.
	 *
	 * @var array
	 */
	const REF_META = [
		'_sl_venue'        => 'sl_venue',
		'_sl_current_team' => 'sl_team',
		'_sl_root_team'    => 'sl_team',
		'_sl_venue_id'     => 'sl_venue',
		'_thumbnail_id'    => 'attachment',
	];

	/**
	 * SL standing column => initial-values field (`normalize_table_initial()` holds these 7 only).
	 *
	 * @var array
	 */
	const INITIAL_FIELDS = [
		'played'   => 'played',
		'all_win'  => 'w',
		'draw'     => 'd',
		'all_loss' => 'l',
		'sf'       => 'sf',
		'sa'       => 'sa',
		'pts'      => 'pts',
	];

	/**
	 * Mapping.
	 *
	 * @var Sports_Leagues_SP_Mapping
	 */
	private $mapping;

	/**
	 * Reader (the mapping's - one per-request memo).
	 *
	 * @var Sports_Leagues_SP_Reader
	 */
	private $reader;

	/**
	 * write_config() result, once it ran (the mapping's plans are memoized: a second write from them would add the new
	 * stats again).
	 *
	 * @var array|WP_Error|null
	 */
	private $config_result = null;

	/**
	 * Source key => SL ID maps, per SL post type / taxonomy.
	 *
	 * @var array
	 */
	private $maps = [];

	/**
	 * Run log (loaded from / saved to the option).
	 *
	 * @var array|null
	 */
	private $log = null;

	/**
	 * Per-instance memo (step items shared by the batches of one request).
	 *
	 * @var array
	 */
	private $memo = [];

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues_SP_Mapping|null $mapping Mapping (default: a new one on a new reader).
	 */
	public function __construct( ?Sports_Leagues_SP_Mapping $mapping = null ) {
		$this->mapping = $mapping ?? new Sports_Leagues_SP_Mapping( new Sports_Leagues_SP_Reader() );
		$this->reader  = $this->mapping->get_reader();
	}

	/*
	|--------------------------------------------------------------------------
	| Run control
	|--------------------------------------------------------------------------
	*/

	/**
	 * Start a run: a fresh log with the options.
	 *
	 * @param array $options include_sample (bool, default false), official_birthdays (bool, default false),
	 *                       orphan_events (bool, default true), batch (int, 1-500).
	 *
	 * @return array Log.
	 */
	public function start_run( array $options = [] ): array {
		Sports_Leagues_SP_Redirect::save_bases();

		$this->log = [
			'run_id'              => wp_generate_uuid4(),
			'started'             => gmdate( 'Y-m-d H:i:s' ),
			'finished'            => '',
			'options'             => $this->normalize_options( $options ),
			'active_season_unset' => ! Sports_Leagues_Options::get_value( 'active_season' ),
			'cursor'              => [
				'step' => self::STEPS[0],
				'next' => 0,
			],
			'steps'               => [],
		];

		$this->save_log();

		return $this->log;
	}

	/**
	 * Run from the stored cursor to the end - picks up a run that stopped (closed tab, timeout) without redoing finished
	 * batches. Starts a new run when there is none; a finished run is returned as it is.
	 *
	 * @return array Log.
	 */
	public function continue_run(): array {
		$log = $this->get_log();

		if ( empty( $log['run_id'] ) ) {
			$this->start_run();
		}

		while ( '' === ( $this->log['finished'] ?? '' ) && '' !== ( $this->log['cursor']['step'] ?? '' ) ) {
			$this->run_step( $this->log['cursor']['step'], (int) $this->log['cursor']['next'] );
		}

		return $this->log;
	}

	/**
	 * Run every step to the end (scenarios, CLI).
	 *
	 * @param array $options Run options.
	 *
	 * @return array Log.
	 */
	public function run_all( array $options = [] ): array {
		$this->start_run( $options );

		return $this->continue_run();
	}

	/**
	 * Run state for the wizard: cursor, options, per-step counts.
	 *
	 * @return array {run_id, started, finished, options, cursor: {step, next}, steps: [step => {created, updated, skipped, done}]}
	 */
	public function get_progress(): array {
		$log   = $this->get_log();
		$steps = [];

		foreach ( self::STEPS as $step ) {
			$steps[ $step ] = $this->get_step_counts( $step ) + [ 'done' => ! empty( $log['steps'][ $step ]['finished'] ) ];
		}

		return [
			'run_id'   => $log['run_id'] ?? '',
			'started'  => $log['started'] ?? '',
			'finished' => $log['finished'] ?? '',
			'options'  => $log['options'] ?? $this->normalize_options( [] ),
			'cursor'   => $log['cursor'] ?? [
				'step' => '',
				'next' => 0,
			],
			'steps'    => $steps,
		];
	}

	/**
	 * Run one batch of one step. The cache is suspended for the batch and flushed once at its end.
	 *
	 * @param string $step  Step (self::STEPS).
	 * @param int    $after Cursor: offset into the step's source list (games: the last event ID done).
	 *
	 * @return array {done: bool, next: int, counts: array}
	 */
	public function run_step( string $step, int $after = 0 ): array {
		$log = $this->get_log();

		if ( empty( $log['run_id'] ) ) {
			$this->start_run();
		}

		if ( ! in_array( $step, self::STEPS, true ) ) {
			return [
				'done'   => true,
				'next'   => 0,
				'counts' => [],
			];
		}

		$cache = sports_leagues()->cache;
		$cache->suspend();

		if ( in_array( $step, [ 'games', 'players_data' ], true ) ) {
			// Events are read on the reader's ID cursor (`next` = the last event ID) - thousands never sit in memory.
			$events = $this->reader->get_events( max( 0, $after ), (int) $this->log['options']['batch'] );

			if ( 'games' === $step ) {
				foreach ( $events['events'] as $event ) {
					$this->write_game( $event );
				}
			} else {
				$players = $this->reader->get_event_players( wp_list_pluck( $events['events'], 'id' ) );

				foreach ( $events['events'] as $event ) {
					$this->write_game_players( $event, $players[ $event['id'] ] ?? [] );
				}
			}

			$next = (int) $events['next'];
			$done = 0 === $next;
		} else {
			$items = $this->get_step_items( $step );
			$slice = array_slice( $items, max( 0, $after ), (int) $this->log['options']['batch'], true );

			foreach ( $slice as $item ) {
				$this->write_item( $step, $item );
			}

			$next = max( 0, $after ) + count( $slice );
			$done = $next >= count( $items );
		}

		if ( $done ) {
			$this->log['steps'][ $step ]['finished'] = gmdate( 'Y-m-d H:i:s' );
		}

		// Cursor for a resume: the next batch of this step, or the start of the next step.
		$index = (int) array_search( $step, self::STEPS, true );

		$this->log['cursor'] = [
			'step' => $done ? ( self::STEPS[ $index + 1 ] ?? '' ) : $step,
			'next' => $done ? 0 : $next,
		];

		if ( $done && ! isset( self::STEPS[ $index + 1 ] ) ) {
			$this->log['finished'] = gmdate( 'Y-m-d H:i:s' );
		}

		$this->save_log();

		$cache->resume();

		return [
			'done'   => $done,
			'next'   => $done ? 0 : $next,
			'counts' => $this->get_step_counts( $step ),
		];
	}

	/**
	 * Mapping (and through it the reader) - one per-request memo for Verify.
	 *
	 * @return Sports_Leagues_SP_Mapping
	 */
	public function get_mapping(): Sports_Leagues_SP_Mapping {
		return $this->mapping;
	}

	/**
	 * Run log.
	 *
	 * @return array
	 */
	public function get_log(): array {
		if ( null === $this->log ) {
			$raw       = get_option( self::LOG_OPTION, '' );
			$decoded   = is_string( $raw ) ? json_decode( $raw, true ) : null;
			$this->log = is_array( $decoded ) ? $decoded : [];
		}

		return $this->log;
	}

	/**
	 * Created / updated / unchanged / skipped counts of one step. `updated` = an object found again and something written
	 * to it; `unchanged` = found again, nothing written (a re-run that finds nothing new).
	 *
	 * @param string $step Step.
	 *
	 * @return array
	 */
	public function get_step_counts( string $step ): array {
		$data = $this->get_log()['steps'][ $step ] ?? [];

		// A batch interrupted before its cursor was saved runs again on resume - its objects are listed twice.
		return [
			'created'   => count( array_unique( $data['created'] ?? [] ) ),
			'updated'   => count( array_diff( array_unique( $data['updated'] ?? [] ), $data['created'] ?? [] ) ),
			'unchanged' => count( array_diff( array_unique( $data['unchanged'] ?? [] ), $data['created'] ?? [], $data['updated'] ?? [] ) ),
			'skipped'   => count( $data['skipped'] ?? [] ),
		];
	}

	/**
	 * Option defaults.
	 *
	 * @param array $options Options.
	 *
	 * @return array
	 */
	private function normalize_options( array $options ): array {
		$normalized = [
			'include_sample'     => ! empty( $options['include_sample'] ),
			'official_birthdays' => ! empty( $options['official_birthdays'] ),
			// On by default (owner, 9c.3c pick 6) - FL's is off.
			'orphan_events'      => ! array_key_exists( 'orphan_events', $options ) || ! empty( $options['orphan_events'] ),
			'batch'              => max( 1, min( 500, absint( $options['batch'] ?? self::BATCH ) ) ),
		];

		/**
		 * Run options stored in the log (validated, with defaults).
		 *
		 * @param array $normalized Core options.
		 * @param array $options    Options as passed to `start_run()`.
		 *
		 * @since 0.15.0
		 */
		return (array) apply_filters( 'sports-leagues/sp_import/options', $normalized, $options ) + $normalized;
	}

	/**
	 * Save the log (JSON, not autoloaded).
	 */
	private function save_log(): void {
		update_option( self::LOG_OPTION, wp_json_encode( $this->log ), false );
	}

	/**
	 * Log one object.
	 *
	 * @param string $step   Step.
	 * @param string $action created|updated|skipped.
	 * @param string $source Source key.
	 * @param string $reason Skip reason, or a note on a written object.
	 */
	public function log_item( string $step, string $action, string $source, string $reason = '' ): void {
		if ( 'skipped' === $action ) {
			$this->log['steps'][ $step ]['skipped'][ $source ] = $reason;
		} else {
			$this->log['steps'][ $step ][ $action ][] = $source;

			if ( '' !== $reason ) {
				$this->log['steps'][ $step ]['notes'][ $source ][] = $reason;
			}
		}
	}

	/**
	 * A note on an object that was written (field left empty, value dropped).
	 *
	 * @param string $step   Step.
	 * @param string $source Source key.
	 * @param string $note   Note.
	 */
	public function log_note( string $step, string $source, string $note ): void {
		$this->log['steps'][ $step ]['notes'][ $source ][] = $note;
	}

	/**
	 * Log action of an object the step wrote or found: created, updated (found, something written) or unchanged.
	 *
	 * @param bool $created Created now.
	 * @param bool $written Something written to the found object.
	 *
	 * @return string
	 */
	private static function write_action( bool $created, bool $written ): string {
		if ( $created ) {
			return 'created';
		}

		return $written ? 'updated' : 'unchanged';
	}

	/**
	 * Skip reason for a source object, '' = import it.
	 *
	 * @param string $kind   team|player|staff|official|event.
	 * @param array  $source Reader row.
	 *
	 * @return string
	 */
	private function get_skip_reason( string $kind, array $source ): string {
		$reason = '';

		if ( 'first' === ( $source['marker'] ?? '' ) ) {
			$reason = 'sp_wizard_placeholder';
		} elseif ( 'sample' === ( $source['marker'] ?? '' ) && empty( $this->log['options']['include_sample'] ) ) {
			$reason = 'sp_sample_data';
		} elseif ( isset( $source['status'] ) && ! isset( self::STATUS_MAP[ $source['status'] ] ) ) {
			$reason = 'status_' . $source['status'];
		}

		/**
		 * Skip (or force) one SportsPress object. Return '' to import it, a reason string to skip it.
		 *
		 * @param string $reason Skip reason ('' = import).
		 * @param string $kind   team|player|staff|official|event.
		 * @param array  $source Reader row.
		 *
		 * @since 0.15.0
		 */
		return (string) apply_filters( 'sports-leagues/sp_import/skip', $reason, $kind, $source );
	}

	/*
	|--------------------------------------------------------------------------
	| Source map
	|--------------------------------------------------------------------------
	*/

	/**
	 * Source key => {id, status} for one SL post type (one bulk read, memoized; the lowest ID wins).
	 *
	 * @param string $post_type SL post type.
	 *
	 * @return array
	 */
	private function get_post_map( string $post_type ): array {
		if ( ! isset( $this->maps[ $post_type ] ) ) {
			global $wpdb;

			$rows = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT pm.meta_value AS source, p.ID AS id, p.post_status AS status FROM $wpdb->postmeta pm INNER JOIN $wpdb->posts p ON p.ID = pm.post_id WHERE pm.meta_key = %s AND p.post_type = %s ORDER BY p.ID",
					self::SOURCE_KEY,
					$post_type
				),
				ARRAY_A
			);

			$map = [];

			foreach ( $rows as $row ) {
				if ( ! isset( $map[ $row['source'] ] ) ) {
					$map[ $row['source'] ] = [
						'id'     => (int) $row['id'],
						'status' => $row['status'],
					];
				}
			}

			$this->maps[ $post_type ] = $map;
		}

		return $this->maps[ $post_type ];
	}

	/**
	 * Source key => SL term ID for one taxonomy (the lowest ID wins).
	 *
	 * @param string $taxonomy SL taxonomy.
	 *
	 * @return array
	 */
	private function get_term_map( string $taxonomy ): array {
		if ( ! isset( $this->maps[ $taxonomy ] ) ) {
			global $wpdb;

			$rows = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT tm.meta_value AS source, tm.term_id AS id FROM $wpdb->termmeta tm INNER JOIN $wpdb->term_taxonomy tt ON tt.term_id = tm.term_id WHERE tm.meta_key = %s AND tt.taxonomy = %s ORDER BY tm.term_id",
					self::SOURCE_KEY,
					$taxonomy
				),
				ARRAY_A
			);

			$this->maps[ $taxonomy ] = [];

			foreach ( $rows as $row ) {
				$this->maps[ $taxonomy ][ $row['source'] ] = $this->maps[ $taxonomy ][ $row['source'] ] ?? (int) $row['id'];
			}
		}

		return $this->maps[ $taxonomy ];
	}

	/**
	 * SL ID of an imported object, 0 = not imported (or in the SL trash).
	 *
	 * @param string $type   SL post type or taxonomy.
	 * @param string $source Source key.
	 *
	 * @return int
	 */
	public function get_sl_id( string $type, string $source ): int {
		if ( taxonomy_exists( $type ) ) {
			return $this->get_term_map( $type )[ $source ] ?? 0;
		}

		$entry = $this->get_post_map( $type )[ $source ] ?? null;

		return ( $entry && 'trash' !== $entry['status'] ) ? $entry['id'] : 0;
	}

	/**
	 * Every imported object of one SL post type / taxonomy (SL trash left out).
	 *
	 * @param string $type SL post type or taxonomy.
	 *
	 * @return array Source key => SL ID.
	 */
	public function get_source_ids( string $type ): array {
		if ( taxonomy_exists( $type ) ) {
			return $this->get_term_map( $type );
		}

		$ids = [];

		foreach ( $this->get_post_map( $type ) as $source => $entry ) {
			if ( 'trash' !== $entry['status'] ) {
				$ids[ $source ] = $entry['id'];
			}
		}

		return $ids;
	}

	/**
	 * Find or create the SL post for a source key.
	 *
	 * @param string $step      Step (log).
	 * @param string $post_type SL post type.
	 * @param string $source    Source key.
	 * @param array  $postarr   wp_insert_post() args for a new post (post_title, post_name, post_status).
	 * @param string $old_slug  SportsPress slug (9c.7 redirects).
	 *
	 * @return array {id: int, created: bool} - id 0 = skipped (logged).
	 */
	private function upsert_post( string $step, string $post_type, string $source, array $postarr, string $old_slug = '' ): array {
		$entry = $this->get_post_map( $post_type )[ $source ] ?? null;

		if ( $entry && 'trash' === $entry['status'] ) {
			$this->log_item( $step, 'skipped', $source, 'sl_trash' );

			return [
				'id'      => 0,
				'created' => false,
			];
		}

		// A post deleted in SL leaves no meta row, so it isn't in the map - created again below.
		if ( $entry ) {
			if ( '' !== $old_slug && '' === (string) get_post_meta( $entry['id'], self::SLUG_KEY, true ) ) {
				update_post_meta( $entry['id'], self::SLUG_KEY, wp_slash( $old_slug ) );
			}

			return [
				'id'      => $entry['id'],
				'created' => false,
			];
		}

		$post_id = wp_insert_post(
			wp_slash(
				array_merge(
					[
						'post_type'   => $post_type,
						'post_status' => 'publish',
						'post_author' => get_current_user_id(),
					],
					$postarr
				)
			),
			true
		);

		if ( is_wp_error( $post_id ) ) {
			$this->log_item( $step, 'skipped', $source, 'insert_failed' );

			return [
				'id'      => 0,
				'created' => false,
			];
		}

		update_post_meta( $post_id, self::SOURCE_KEY, wp_slash( $source ) );

		if ( '' !== $old_slug ) {
			update_post_meta( $post_id, self::SLUG_KEY, wp_slash( $old_slug ) );
		}

		$this->maps[ $post_type ][ $source ] = [
			'id'     => (int) $post_id,
			'status' => $postarr['post_status'] ?? 'publish',
		];

		return [
			'id'      => (int) $post_id,
			'created' => true,
		];
	}

	/*
	|--------------------------------------------------------------------------
	| Meta
	|--------------------------------------------------------------------------
	*/

	/**
	 * A value that counts as "not filled in" for the re-run rule.
	 *
	 * @param mixed $value Meta value.
	 *
	 * @return bool
	 */
	private static function is_empty_value( $value ): bool {
		return in_array( $value, [ null, '', 0, '0', [], '[]', '{}' ], true );
	}

	/**
	 * Stored meta value that counts as empty: not filled in, or an ID pointing at a post that no longer exists.
	 *
	 * @param string $key   Meta key.
	 * @param mixed  $value Stored value.
	 *
	 * @return bool
	 */
	private static function is_empty_meta( string $key, $value ): bool {
		if ( self::is_empty_value( $value ) ) {
			return true;
		}

		return isset( self::REF_META[ $key ] ) && get_post_type( absint( $value ) ) !== self::REF_META[ $key ];
	}

	/**
	 * Clean values through an editor's field list: a key the list doesn't hold is dropped, lists go in as the editor's
	 * JSON string, an invalid value is dropped.
	 *
	 * @param array $fields Meta key => sanitizer (`get_meta_fields()` of the editor).
	 * @param array $values Meta key => value (string, int or list).
	 *
	 * @return array Meta key => clean value ('' / [] = nothing to write).
	 */
	private static function clean_meta( array $fields, array $values ): array {
		$clean = [];

		foreach ( $values as $key => $value ) {
			if ( ! isset( $fields[ $key ] ) ) {
				continue;
			}

			$value = is_array( $value ) ? (string) wp_json_encode( $value ) : ( is_scalar( $value ) ? (string) $value : '' );
			$value = Sports_Leagues_Meta_Writer::sanitize_value( $value, $fields[ $key ] );

			if ( null !== $value ) {
				$clean[ $key ] = $value;
			}
		}

		return $clean;
	}

	/**
	 * Write post meta: every non-empty value on create, else only keys still empty in SL.
	 *
	 * @param int   $post_id Post ID.
	 * @param array $meta    Meta key => clean value.
	 * @param bool  $created Post created by this write.
	 *
	 * @return string[] Keys written.
	 */
	private function fill_meta( int $post_id, array $meta, bool $created ): array {
		$written = [];

		foreach ( $meta as $key => $value ) {
			if ( self::is_empty_value( $value ) ) {
				continue;
			}

			if ( $created || self::is_empty_meta( $key, get_post_meta( $post_id, $key, true ) ) ) {
				update_post_meta( $post_id, $key, wp_slash( $value ) );
				$written[] = $key;
			}
		}

		return $written;
	}

	/**
	 * Meta of one imported object after the extension filter, cleaned through the editor's field list.
	 *
	 * @param string $kind   venue|team|player|staff|official.
	 * @param array  $meta   Meta key => value.
	 * @param array  $item   Reader row.
	 * @param array  $fields Meta key => sanitizer.
	 *
	 * @return array
	 */
	private function filter_meta( string $kind, array $meta, array $item, array $fields ): array {
		$photo = $meta['_thumbnail_id'] ?? 0;

		/**
		 * Meta of one imported object before the write. Keys outside the editor's field list are dropped, values are
		 * cleaned by the editor's sanitizers; `_thumbnail_id` (the logo / photo) must name an attachment.
		 *
		 * @param array  $meta Meta key => value.
		 * @param string $kind venue|team|player|staff|official.
		 * @param array  $item Reader row.
		 *
		 * @since 0.15.0
		 */
		$meta  = (array) apply_filters( 'sports-leagues/sp_import/entity_meta', $meta, $kind, $item );
		$photo = absint( $meta['_thumbnail_id'] ?? $photo );
		$clean = self::clean_meta( $fields, $meta );

		if ( $photo && 'attachment' === get_post_type( $photo ) ) {
			$clean['_thumbnail_id'] = (string) $photo;
		}

		// The venue map point (CMB2 `anwp_map`, no Meta_Writer type): numbers only, stored as {lat, longitude}.
		$point = $meta['_sl_map'] ?? null;

		if ( 'venue' === $kind && is_array( $point ) && is_numeric( $point['lat'] ?? '' ) && is_numeric( $point['longitude'] ?? '' ) ) {
			$clean['_sl_map'] = [
				'lat'       => (string) (float) $point['lat'],
				'longitude' => (string) (float) $point['longitude'],
			];
		}

		return $clean;
	}

	/*
	|--------------------------------------------------------------------------
	| Step items
	|--------------------------------------------------------------------------
	*/

	/**
	 * Source items of a step, in a stable order (the cursor is an offset into this list).
	 *
	 * @param string $step Step.
	 *
	 * @return array
	 */
	private function get_step_items( string $step ): array {
		if ( isset( $this->memo[ 'items_' . $step ] ) ) {
			return $this->memo[ 'items_' . $step ];
		}

		switch ( $step ) {
			case 'config':
				$items = [ [ 'kind' => 'config' ] ];
				break;

			case 'terms':
				$items = [];

				foreach ( [ 'sp_league' => 'league', 'sp_season' => 'season' ] as $taxonomy => $kind ) {
					foreach ( $this->reader->get_terms( $taxonomy ) as $term ) {
						$items[] = [ 'kind' => $kind ] + $term;
					}
				}
				break;

			case 'venues':
				$items = array_values( $this->reader->get_venues() );
				break;

			case 'teams':
				$items = array_values( $this->reader->get_teams() );
				break;

			case 'subteams':
				$items = array_values( array_filter( $this->reader->get_teams(), fn( $team ) => $team['parent'] > 0 ) );
				break;

			case 'players':
				$items = array_values( $this->reader->get_players() );
				break;

			case 'staff':
				$items = array_values( $this->reader->get_staff() );
				break;

			case 'officials':
				$items = array_values( $this->reader->get_officials() );
				break;

			case 'tournaments':
				$items = array_values( $this->mapping->get_pair_plan()['pairs'] );
				break;

			case 'rosters':
				$items = array_values( $this->reader->get_teams() );
				break;

			case 'standings':
				$items = array_values( array_filter( $this->mapping->get_pair_plan()['pairs'], fn( $pair ) => ! empty( $pair['stages']['main']['standing'] ) ) );
				break;

			case 'finish':
				$items = [ [ 'kind' => 'finish' ] ];
				break;

			default:
				$items = [];
		}

		$this->memo[ 'items_' . $step ] = $items;

		return $items;
	}

	/**
	 * Write one item.
	 *
	 * @param string $step Step.
	 * @param array  $item Source item.
	 */
	private function write_item( string $step, array $item ): void {
		switch ( $step ) {
			case 'config':
				$this->write_config_step();
				break;
			case 'terms':
				$this->write_term( $item );
				break;
			case 'venues':
				$this->write_venue( $item );
				break;
			case 'teams':
				$this->write_team( $item );
				break;
			case 'subteams':
				$this->write_subteam( $item );
				break;
			case 'players':
				$this->write_person( 'player', $item );
				break;
			case 'staff':
				$this->write_person( 'staff', $item );
				break;
			case 'officials':
				$this->write_person( 'official', $item );
				break;
			case 'tournaments':
				$this->write_tournament( $item );
				break;
			case 'rosters':
				$this->write_roster( $item );
				break;
			case 'standings':
				$this->write_standing( $item );
				break;
			case 'finish':
				$this->write_finish();
				break;
		}
	}

	/*
	|--------------------------------------------------------------------------
	| Config
	|--------------------------------------------------------------------------
	*/

	/**
	 * The `config` step: write_config() into the log - stats as `stat:<sp_source>`, Sport Setup keys as notes.
	 */
	private function write_config_step(): void {
		$result = $this->write_config();

		if ( is_wp_error( $result ) ) {
			$this->log_item( 'config', 'skipped', 'config', 'config_refused:' . $result->get_error_code() );

			return;
		}

		foreach ( $result['created'] as $source ) {
			$this->log_item( 'config', 'created', 'stat:' . $source );
		}

		foreach ( $result['skipped'] as $skipped ) {
			$this->log_item( 'config', 'skipped', 'stat:' . $skipped['source'], (string) $skipped['reason'] );
		}

		foreach ( $result['config']['written'] as $key ) {
			$this->log_note( 'config', 'config', 'written:' . $key );
		}

		foreach ( $result['config']['kept'] as $key ) {
			$this->log_note( 'config', 'config', 'kept:' . $key );
		}
	}

	/*
	|--------------------------------------------------------------------------
	| Terms
	|--------------------------------------------------------------------------
	*/

	/**
	 * League or season term. An existing SL term with the same slug and no source is adopted (source meta added).
	 * SportsPress child terms (league hierarchy, playoff seasons) become their own flat SL terms.
	 *
	 * @param array $item {kind, id, name, slug, parent}.
	 */
	private function write_term( array $item ): void {
		$taxonomy = 'league' === $item['kind'] ? 'sl_league' : 'sl_season';
		$source   = $item['kind'] . ':' . $item['id'];
		$term_id  = $this->get_term_map( $taxonomy )[ $source ] ?? 0;

		if ( $term_id && term_exists( $term_id, $taxonomy ) ) {
			// Re-run: an existing term keeps its name.
			$this->log_item( 'terms', 'unchanged', $source );

			return;
		}

		$existing = get_term_by( 'slug', $item['slug'], $taxonomy );

		if ( $existing && ! get_term_meta( $existing->term_id, self::SOURCE_KEY, true ) ) {
			$term_id = (int) $existing->term_id;
			$action  = 'updated';
			$note    = 'adopted_existing_term';
		} else {
			$created = wp_insert_term( wp_slash( $item['name'] ), $taxonomy, [ 'slug' => $existing ? '' : $item['slug'] ] );

			if ( is_wp_error( $created ) ) {
				$this->log_item( 'terms', 'skipped', $source, 'insert_failed' );

				return;
			}

			$term_id = (int) $created['term_id'];
			$action  = 'created';
			$note    = '';
		}

		update_term_meta( $term_id, self::SOURCE_KEY, wp_slash( $source ) );
		$this->maps[ $taxonomy ][ $source ] = $term_id;

		$this->log_item( 'terms', $action, $source, $note );

		if ( $item['parent'] ) {
			$this->log_note( 'terms', $source, 'flattened_child_term' );
		}
	}

	/*
	|--------------------------------------------------------------------------
	| Venues
	|--------------------------------------------------------------------------
	*/

	/**
	 * Venue term => `sl_venue` post (address + map point).
	 *
	 * @param array $venue {id, name, slug, address, lat, lng}.
	 */
	private function write_venue( array $venue ): void {
		$source = 'venue:' . $venue['id'];
		$result = $this->upsert_post(
			'venues',
			'sl_venue',
			$source,
			[
				'post_title' => $venue['name'],
				'post_name'  => $venue['slug'],
			],
			$venue['slug']
		);

		if ( ! $result['id'] ) {
			return;
		}

		// The venue box is still CMB2 (`sl_venue_metabox`): `_sl_address` text, `_sl_map` {lat, longitude}.
		$meta = [ '_sl_address' => $venue['address'] ];

		if ( null !== $venue['lat'] && null !== $venue['lng'] ) {
			$meta['_sl_map'] = [
				'lat'       => $venue['lat'],
				'longitude' => $venue['lng'],
			];
		}

		$meta = $this->filter_meta( 'venue', $meta, $venue, [ '_sl_address' => 'text' ] );

		$written = $this->fill_meta( $result['id'], $meta, $result['created'] );

		$this->log_item( 'venues', self::write_action( $result['created'], (bool) $written ), $source );
	}

	/*
	|--------------------------------------------------------------------------
	| Teams
	|--------------------------------------------------------------------------
	*/

	/**
	 * Team => `sl_team` post: abbreviation, website, home venue, logo (featured image).
	 *
	 * @param array $team Reader team.
	 */
	private function write_team( array $team ): void {
		$source = 'team:' . $team['id'];
		$skip   = $this->get_skip_reason( 'team', $team );

		if ( '' !== $skip ) {
			$this->log_item( 'teams', 'skipped', $source, $skip );

			return;
		}

		$result = $this->upsert_post(
			'teams',
			'sl_team',
			$source,
			[
				'post_title'  => $team['title'],
				'post_name'   => $team['slug'],
				'post_status' => self::STATUS_MAP[ $team['status'] ],
			],
			$team['slug']
		);

		if ( ! $result['id'] ) {
			return;
		}

		$meta = [
			'_sl_abbr'      => $team['abbr'],
			'_sl_website'   => $team['url'],
			'_thumbnail_id' => $team['thumbnail_id'],
		];

		$venue_id = (int) ( $team['venue_ids'][0] ?? 0 );

		if ( $venue_id ) {
			$meta['_sl_venue'] = $this->get_sl_id( 'sl_venue', 'venue:' . $venue_id );

			if ( ! $meta['_sl_venue'] ) {
				$this->log_note( 'teams', $source, 'venue_not_imported' );
			}
		}

		if ( $team['thumbnail_id'] && 'attachment' !== get_post_type( $team['thumbnail_id'] ) ) {
			$this->log_note( 'teams', $source, 'logo_missing' );
		}

		// SL teams have one abbreviation field and no short name.
		if ( '' !== $team['short_name'] && ! in_array( $team['short_name'], [ $team['title'], $team['abbr'] ], true ) ) {
			$this->log_note( 'teams', $source, 'short_name_not_imported' );
		}

		$meta = $this->filter_meta( 'team', $meta, $team, sports_leagues()->team->get_meta_fields() );

		$written = $this->fill_meta( $result['id'], $meta, $result['created'] );

		$this->log_item( 'teams', self::write_action( $result['created'], (bool) $written ), $source );
	}

	/**
	 * Sub-team (`post_parent`) => SL sub-team: child `_sl_subteams = subteam` + `_sl_root_team`; root
	 * `_sl_subteams = root`, `_sl_root_type = team`, `_sl_root_team_title`, and the child in `_sl_subteam_list`.
	 *
	 * @param array $team Reader team with a parent.
	 */
	private function write_subteam( array $team ): void {
		$source  = 'team:' . $team['id'];
		$child   = $this->get_sl_id( 'sl_team', $source );
		$root    = $this->get_sl_id( 'sl_team', 'team:' . $team['parent'] );
		$reasons = [];

		if ( ! $child ) {
			$reasons[] = 'team_not_imported';
		}

		if ( ! $root ) {
			$reasons[] = 'parent_not_imported';
		}

		if ( $reasons ) {
			$this->log_item( 'subteams', 'skipped', $source, implode( ',', $reasons ) );

			return;
		}

		$fields = sports_leagues()->team->get_meta_fields();

		// Re-run: sub-team fields only where SL has none yet; the root's list only grows.
		$written = (bool) $this->fill_meta(
			$child,
			self::clean_meta(
				$fields,
				[
					'_sl_subteams'  => 'subteam',
					'_sl_root_team' => $root,
				]
			),
			false
		);

		$written = $this->fill_meta(
			$root,
			self::clean_meta(
				$fields,
				[
					'_sl_subteams'        => 'root',
					'_sl_root_type'       => 'team',
					'_sl_root_team_title' => get_the_title( $root ),
				]
			),
			false
		) || $written;

		$list = get_post_meta( $root, '_sl_subteam_list', true );
		$list = is_array( $list ) ? $list : [];

		if ( ! in_array( $child, array_map( 'absint', wp_list_pluck( $list, 'subteam' ) ), true ) ) {
			$list[] = [
				'title'   => $team['title'],
				'subteam' => $child,
			];

			$list = self::clean_meta( $fields, [ '_sl_subteam_list' => array_values( $list ) ] )['_sl_subteam_list'] ?? [];

			update_post_meta( $root, '_sl_subteam_list', wp_slash( $list ) );

			$written = true;
		}

		$this->log_item( 'subteams', $written ? 'updated' : 'unchanged', $source );
	}

	/*
	|--------------------------------------------------------------------------
	| People
	|--------------------------------------------------------------------------
	*/

	/**
	 * Birth date from the post date when the SportsPress Birthdays option says so, else ''.
	 *
	 * Officials have no SportsPress option and their "Birthday" is never shown on the site, so nothing says it was ever
	 * typed (else it is the post's creation date) - imported only with the `official_birthdays` run option.
	 *
	 * @param string $kind   player|staff|official.
	 * @param array  $person Reader person.
	 *
	 * @return string Y-m-d or ''.
	 */
	private function get_birth_date( string $kind, array $person ): string {
		if ( ! isset( $this->memo['birthdays'] ) ) {
			$this->memo['birthdays'] = $this->reader->get_birthday_options();
		}

		$enabled = 'official' === $kind ? ! empty( $this->log['options']['official_birthdays'] ) : ! empty( $this->memo['birthdays'][ $kind ] );

		if ( ! $enabled || ! preg_match( '/^(\d{4}-\d{2}-\d{2})/', (string) ( $person['date'] ?? '' ), $m ) ) {
			return '';
		}

		return '0000-00-00' === $m[1] ? '' : $m[1];
	}

	/**
	 * First imported team among SportsPress team IDs.
	 *
	 * @param array $team_ids SportsPress team IDs.
	 *
	 * @return int
	 */
	private function first_team( array $team_ids ): int {
		foreach ( $team_ids as $team_id ) {
			$sl_id = $this->get_sl_id( 'sl_team', 'team:' . $team_id );

			if ( $sl_id ) {
				return $sl_id;
			}
		}

		return 0;
	}

	/**
	 * Player, staff member or official => `sl_player` / `sl_staff` / `sl_official` post + meta.
	 *
	 * Players: position (the mapping's position map, first SportsPress position that maps), current team. Staff: job
	 * title (role names), current team. Officials: group (duty names). All: nationality, birth date, photo.
	 *
	 * @param string $kind   player|staff|official.
	 * @param array  $person Reader person.
	 */
	private function write_person( string $kind, array $person ): void {
		$steps  = [
			'player'   => [ 'players', 'sl_player', 'sp_position' ],
			'staff'    => [ 'staff', 'sl_staff', 'sp_role' ],
			'official' => [ 'officials', 'sl_official', 'sp_duty' ],
		];
		$step   = $steps[ $kind ][0];
		$source = $kind . ':' . $person['id'];
		$skip   = $this->get_skip_reason( $kind, $person );

		if ( '' !== $skip ) {
			$this->log_item( $step, 'skipped', $source, $skip );

			return;
		}

		$result = $this->upsert_post(
			$step,
			$steps[ $kind ][1],
			$source,
			[
				'post_title'  => $person['title'],
				'post_name'   => $person['slug'],
				'post_status' => self::STATUS_MAP[ $person['status'] ],
			],
			$person['slug']
		);

		if ( ! $result['id'] ) {
			return;
		}

		$meta = [
			'_sl_nationality'   => $person['countries'],
			'_sl_date_of_birth' => $this->get_birth_date( $kind, $person ),
			'_thumbnail_id'     => $person['thumbnail_id'],
		];

		foreach ( $person['unmapped_countries'] as $code ) {
			$this->log_note( $step, $source, 'unmapped_country:' . $code );
		}

		if ( $person['thumbnail_id'] && 'attachment' !== get_post_type( $person['thumbnail_id'] ) ) {
			$this->log_note( $step, $source, 'photo_missing' );
		}

		$terms = $this->reader->get_terms( $steps[ $kind ][2] );

		if ( 'player' === $kind ) {
			$meta['_sl_position'] = '';
			$position_map         = $this->mapping->get_position_map()['terms'];

			foreach ( $person['positions'] as $term_id ) {
				if ( '' !== (string) ( $position_map[ $term_id ]['sl'] ?? '' ) ) {
					$meta['_sl_position'] = (string) $position_map[ $term_id ]['sl'];
					break;
				}
			}

			if ( '' === $meta['_sl_position'] && $person['positions'] ) {
				$this->log_note( $step, $source, 'position_not_mapped:' . implode( '|', array_map( fn( $term_id ) => $terms[ $term_id ]['name'] ?? '', $person['positions'] ) ) );
			}
		} else {
			$names = implode( ', ', array_filter( array_map( fn( $term_id ) => $terms[ $term_id ]['name'] ?? '', $person['positions'] ) ) );

			$meta[ 'staff' === $kind ? '_sl_job_title' : '_sl_group' ] = $names;
		}

		if ( 'official' !== $kind ) {
			$meta['_sl_current_team'] = $this->first_team( $person['current_teams'] );

			if ( ! $meta['_sl_current_team'] && $person['current_teams'] ) {
				$this->log_note( $step, $source, 'current_team_not_imported' );
			}
		}

		$meta = $this->filter_meta( $kind, $meta, $person, sports_leagues()->person_editor->get_meta_fields( $kind ) );

		$written = $this->fill_meta( $result['id'], $meta, $result['created'] );

		$this->log_item( $step, self::write_action( $result['created'], (bool) $written ), $source );
	}

	/*
	|--------------------------------------------------------------------------
	| Events
	|--------------------------------------------------------------------------
	*/

	/**
	 * Where an event goes, or why it isn't imported. Reasons in order: source skips (wizard placeholder, sample data,
	 * post status - the `skip` filter, kind `event`), `player_mode`, `too_many_teams`, `team_deleted` (the team post
	 * is gone), `no_two_teams` (a placeholder, a missing or repeated team), `no_pair` (a filter left it out), `orphan_events_off`, `team_not_imported`.
	 *
	 * @param array $event Reader event.
	 *
	 * @return array {reason: string ('' = imported), place: get_event_place() ([] when skipped before it), home: int,
	 *               away: int (SL team IDs)}
	 */
	private function check_event( array $event ): array {
		$out = [
			'reason' => $this->get_skip_reason( 'event', $event ),
			'place'  => [],
			'home'   => 0,
			'away'   => 0,
		];

		if ( '' !== $out['reason'] ) {
			return $out;
		}

		if ( in_array( 'player_mode', $event['team_flags'], true ) ) {
			$out['reason'] = 'player_mode';
		} elseif ( in_array( 'too_many', $event['team_flags'], true ) ) {
			$out['reason'] = 'too_many_teams';
		} elseif ( in_array( 'missing', $event['team_flags'], true ) ) {
			$out['reason'] = 'team_deleted';
		} elseif ( ! $event['home'] || ! $event['away'] || $event['home'] === $event['away'] ) {
			$out['reason'] = 'no_two_teams';
		}

		if ( '' !== $out['reason'] ) {
			return $out;
		}

		$out['place'] = $this->mapping->get_event_place( $event );

		if ( '' === $out['place']['pair'] ) {
			$out['reason'] = 'no_pair';
		} elseif ( str_starts_with( $out['place']['pair'], 'orphan:' ) && empty( $this->log['options']['orphan_events'] ) ) {
			$out['reason'] = 'orphan_events_off';
		} else {
			$out['home'] = $this->get_sl_id( 'sl_team', 'team:' . $event['home'] );
			$out['away'] = $this->get_sl_id( 'sl_team', 'team:' . $event['away'] );

			if ( ! $out['home'] || ! $out['away'] ) {
				$out['reason'] = 'team_not_imported';
			}
		}

		return $out;
	}

	/**
	 * One scan of the events the games step imports (check_event() passes), per instance: games per pair stage (a
	 * stage, or a whole pair, with none gets no SL tournament) and each SportsPress team's last game date per pair
	 * (rosters: the team's latest season).
	 *
	 * @return array {stages: ['{pair}:{stage}' => int], team_pairs: [sp_team_id => [pair => 'Y-m-d H:i:s']]}
	 */
	private function get_event_index(): array {
		if ( isset( $this->memo['event_index'] ) ) {
			return $this->memo['event_index'];
		}

		$index  = [
			'stages'     => [],
			'team_pairs' => [],
		];
		$cursor = 0;

		do {
			$batch = $this->reader->get_events( $cursor );

			foreach ( $batch['events'] as $event ) {
				$check = $this->check_event( $event );

				if ( '' !== $check['reason'] ) {
					continue;
				}

				$pair = $check['place']['pair'];
				$key  = $pair . ':' . $check['place']['stage'];

				$index['stages'][ $key ] = ( $index['stages'][ $key ] ?? 0 ) + 1;

				foreach ( [ $event['home'], $event['away'] ] as $team_id ) {
					$index['team_pairs'][ $team_id ][ $pair ] = max( $index['team_pairs'][ $team_id ][ $pair ] ?? '', (string) $event['date'] );
				}
			}

			$cursor = $batch['next'];
		} while ( $cursor );

		$this->memo['event_index'] = $index;

		return $index;
	}

	/*
	|--------------------------------------------------------------------------
	| Tournaments
	|--------------------------------------------------------------------------
	*/

	/**
	 * League + season term of a pair. A catch-all pair goes under one "Other games" league (`league:orphan`, created
	 * when missing) and its season - or, with no season, a season named after the year (an imported season with that
	 * name is reused, else `season:y{year}` is created). FL's rule, so one migration kit fits both (D10.9).
	 *
	 * @param array $pair   Pair plan entry.
	 * @param bool  $create Create the catch-all league / year season when missing.
	 *
	 * @return array [league_id, season_id, reason] - reason '' when both resolved.
	 */
	private function get_pair_terms( array $pair, bool $create ): array {
		if ( 'orphan' !== $pair['kind'] ) {
			$league_id = $this->get_sl_id( 'sl_league', 'league:' . $pair['league_id'] );
			$season_id = $this->get_sl_id( 'sl_season', 'season:' . $pair['season_id'] );
		} else {
			if ( $create && ! $this->get_sl_id( 'sl_league', 'league:orphan' ) ) {
				$this->write_term(
					[
						'kind'   => 'league',
						'id'     => 'orphan',
						'name'   => __( 'Other games', 'sports-leagues' ),
						'slug'   => 'other-games',
						'parent' => 0,
					]
				);
			}

			$league_id = $this->get_sl_id( 'sl_league', 'league:orphan' );
			$season_id = $pair['season_id'] ? $this->get_sl_id( 'sl_season', 'season:' . $pair['season_id'] ) : $this->get_year_season( (string) $pair['year'], $create );
		}

		if ( $league_id && ! term_exists( $league_id, 'sl_league' ) ) {
			$league_id = 0;
		}

		if ( $season_id && ! term_exists( $season_id, 'sl_season' ) ) {
			$season_id = 0;
		}

		return [ $league_id, $season_id, $league_id ? ( $season_id ? '' : 'season_not_imported' ) : 'league_not_imported' ];
	}

	/**
	 * Season of a catch-all pair with no season: an imported season named after the year, else `season:y{year}`.
	 *
	 * @param string $year   Year (4 digits).
	 * @param bool   $create Create `season:y{year}` when missing.
	 *
	 * @return int SL season ID, 0 = none.
	 */
	private function get_year_season( string $year, bool $create ): int {
		if ( '' === $year ) {
			return 0;
		}

		$season_id = $this->get_sl_id( 'sl_season', 'season:y' . $year );

		if ( $season_id ) {
			return $season_id;
		}

		foreach ( $this->get_term_map( 'sl_season' ) as $term_id ) {
			$term_obj = get_term( $term_id, 'sl_season' );

			if ( $term_obj instanceof WP_Term && $term_obj->name === $year ) {
				return (int) $term_id;
			}
		}

		if ( ! $create ) {
			return 0;
		}

		$this->write_term(
			[
				'kind'   => 'season',
				'id'     => 'y' . $year,
				'name'   => $year,
				'slug'   => $year,
				'parent' => 0,
			]
		);

		return $this->get_sl_id( 'sl_season', 'season:y' . $year );
	}

	/**
	 * Stage in create_tournament()'s shape: one round, one group with the teams.
	 *
	 * @param array $stage Pair plan stage.
	 * @param array $teams SL team IDs.
	 *
	 * @return array
	 */
	private static function stage_data( array $stage, array $teams ): array {
		return [
			'stageTitle'  => $stage['title'],
			'stageStatus' => $stage['status'],
			'stageSystem' => 'group',
			'rounds'      => [
				[
					'id'     => 1,
					'title'  => '',
					'groups' => [
						[
							'id'    => 1,
							'title' => '',
							'teams' => $teams,
						],
					],
				],
			],
			'nextIdRound' => 2,
			'nextIdGroup' => 2,
		];
	}

	/**
	 * Remember an SL post this writer created outside upsert_post(): source meta + the in-memory map.
	 *
	 * @param string $post_type SL post type.
	 * @param string $source    Source key.
	 * @param int    $post_id   Post ID.
	 */
	private function remember_post( string $post_type, string $source, int $post_id ): void {
		update_post_meta( $post_id, self::SOURCE_KEY, wp_slash( $source ) );

		$this->maps[ $post_type ][ $source ] = [
			'id'     => $post_id,
			'status' => 'publish',
		];
	}

	/**
	 * League x season pair => SL tournament (`comp:{pair}`), one stage per planned stage that has games
	 * (`comp:{pair}:main` / `:cup`), each one round + one group holding the plan's teams (table + every team that
	 * played). A pair with no importable game creates nothing (`no_games` - placeholder-only pairs).
	 *
	 * Re-run (create_tournament() isn't idempotent, so the source key is looked up first): a missing stage is added, a
	 * single-group stage gets the teams it lacks; a stage an admin split into groups keeps its layout (`groups_kept`).
	 *
	 * @param array $pair Pair plan entry (Sports_Leagues_SP_Mapping::get_pair_plan()).
	 */
	private function write_tournament( array $pair ): void {
		$step   = 'tournaments';
		$source = 'comp:' . $pair['key'];

		if ( 'orphan' === $pair['kind'] && empty( $this->log['options']['orphan_events'] ) ) {
			$this->log_item( $step, 'skipped', $source, 'orphan_events_off' );

			return;
		}

		$entry = $this->get_post_map( 'sl_tournament' )[ $source ] ?? null;

		if ( $entry && 'trash' === $entry['status'] ) {
			$this->log_item( $step, 'skipped', $source, 'sl_trash' );

			return;
		}

		$games  = $this->get_event_index()['stages'];
		$stages = array_filter( $pair['stages'], fn( $stage ) => ! empty( $games[ $pair['key'] . ':' . $stage['key'] ] ) );

		if ( ! $stages ) {
			$this->log_item( $step, 'skipped', $source, 'no_games' );

			return;
		}

		[ $league_id, $season_id, $reason ] = $this->get_pair_terms( $pair, true );

		if ( '' !== $reason ) {
			$this->log_item( $step, 'skipped', $source, $reason );

			return;
		}

		$teams   = [];
		$missing = [];

		foreach ( $stages as $key => $stage ) {
			$teams[ $key ] = [];

			foreach ( $stage['teams'] as $team_id ) {
				$sl_id = $this->get_sl_id( 'sl_team', 'team:' . $team_id );

				if ( $sl_id ) {
					$teams[ $key ][] = $sl_id;
				} else {
					$missing[ $team_id ] = true;
				}
			}

			$teams[ $key ] = array_values( array_unique( $teams[ $key ] ) );
		}

		$notes = $missing ? [ 'teams_not_imported:' . count( $missing ) ] : [];

		if ( $entry ) {
			$notes = array_merge( $notes, $this->update_tournament( $entry['id'], $source, $stages, $teams ) );
		} else {
			$created = sports_leagues()->tournament->create_tournament(
				[
					'title'         => $pair['title'],
					'_sl_league_id' => $league_id,
					'_sl_season_id' => $season_id,
					'stages'        => array_map( fn( $key ) => self::stage_data( $stages[ $key ], $teams[ $key ] ), array_keys( $stages ) ),
				]
			);

			if ( is_wp_error( $created ) ) {
				$this->log_item( $step, 'skipped', $source, 'insert_failed' );

				return;
			}

			$this->remember_post( 'sl_tournament', $source, $created['id'] );

			foreach ( array_keys( $stages ) as $index => $key ) {
				if ( isset( $created['stage_ids'][ $index ] ) ) {
					$this->remember_post( 'sl_tournament', $source . ':' . $key, (int) $created['stage_ids'][ $index ] );
				}
			}
		}

		// Re-run: written only when a stage or teams were added (update_tournament() notes).
		$added = array_filter( $notes, fn( $note ) => str_starts_with( $note, 'stage_added:' ) || str_starts_with( $note, 'teams_added:' ) );

		$this->log_item( $step, $entry ? ( $added ? 'updated' : 'unchanged' ) : 'created', $source );

		foreach ( $notes as $note ) {
			$this->log_note( $step, $source, $note );
		}
	}

	/**
	 * Re-run on an imported tournament: add missing stages (after the existing ones), add missing teams to
	 * single-group stages. One save_stages() call, only when something changes.
	 *
	 * @param int    $root_id Root tournament ID.
	 * @param string $source  Root source key.
	 * @param array  $stages  Planned stages with games, by key.
	 * @param array  $teams   SL team IDs by stage key.
	 *
	 * @return string[] Notes.
	 */
	private function update_tournament( int $root_id, string $source, array $stages, array $teams ): array {
		$children = array_map(
			'intval',
			get_posts(
				[
					'post_type'   => 'sl_tournament',
					'post_parent' => $root_id,
					'post_status' => 'any',
					'orderby'     => [
						'menu_order' => 'ASC',
						'ID'         => 'ASC',
					],
					'numberposts' => -1,
					'fields'      => 'ids',
				]
			)
		);

		$posted   = array_map( fn( $child_id ) => [ 'stageId' => $child_id ], $children );
		$position = array_flip( $children );
		$added    = [];
		$new_keys = [];
		$notes    = [];

		foreach ( $stages as $key => $stage ) {
			$entry = $this->get_post_map( 'sl_tournament' )[ $source . ':' . $key ] ?? null;

			// A stage trashed in SL stays out, as every trashed object does (its games log `tournament_not_imported`).
			if ( $entry && 'trash' === $entry['status'] ) {
				$notes[] = 'stage_trashed:' . $key;
				continue;
			}

			$stage_id = $entry ? $entry['id'] : 0;

			if ( $stage_id && isset( $position[ $stage_id ] ) ) {
				$rounds = $this->merge_stage_teams( $stage_id, $teams[ $key ], $notes );

				if ( null !== $rounds ) {
					$posted[ $position[ $stage_id ] ]['rounds'] = $rounds;
				}

				continue;
			}

			if ( $stage_id ) {
				$notes[] = 'stage_moved:' . $key;
				continue;
			}

			$posted[]   = [ 'stageId' => 'new-' . $key ] + self::stage_data( $stage, $teams[ $key ] );
			$added[]    = 'new-' . $key;
			$new_keys[] = $key;
		}

		if ( ! $added && ! array_filter( $posted, fn( $stage ) => isset( $stage['rounds'] ) ) ) {
			return $notes;
		}

		$saved_ids = sports_leagues()->tournament->save_stages( $root_id, $posted, $added );
		$new_ids   = array_values( array_diff( array_map( 'intval', $saved_ids ), $children ) );

		foreach ( $new_keys as $index => $key ) {
			if ( isset( $new_ids[ $index ] ) ) {
				$this->remember_post( 'sl_tournament', $source . ':' . $key, $new_ids[ $index ] );
				$notes[] = 'stage_added:' . $key;
			}
		}

		return $notes;
	}

	/**
	 * Rounds of a single-group stage with the missing teams added to the group, in the editor's nested shape
	 * (rounds holding their groups). null = nothing to add, or not one group (`groups_kept` note).
	 *
	 * @param int   $stage_id Stage ID.
	 * @param array $teams    SL team IDs the group should hold.
	 * @param array $notes    Notes (by reference).
	 *
	 * @return array|null
	 */
	private function merge_stage_teams( int $stage_id, array $teams, array &$notes ): ?array {
		$tournament = sports_leagues()->tournament;
		$groups     = $tournament->read_stage_list( $stage_id, '_sl_groups' );

		if ( 1 !== count( $groups ) ) {
			$notes[] = 'groups_kept';

			return null;
		}

		$have = array_map( 'absint', (array) ( $groups[0]['teams'] ?? [] ) );
		$add  = array_diff( $teams, $have );

		if ( ! $add ) {
			return null;
		}

		$rounds = [];

		foreach ( $tournament->read_stage_list( $stage_id, '_sl_rounds' ) as $round ) {
			$rounds[] = [
				'id'     => absint( $round['id'] ?? 0 ),
				'title'  => (string) ( $round['title'] ?? '' ),
				'groups' => [],
			];
		}

		if ( ! $rounds ) {
			$rounds[] = [
				'id'     => 1,
				'title'  => '',
				'groups' => [],
			];
		}

		$at = 0;

		foreach ( $rounds as $index => $round ) {
			if ( absint( $groups[0]['round'] ?? 0 ) === $round['id'] ) {
				$at = $index;
			}
		}

		$rounds[ $at ]['groups'][] = [
			'id'    => absint( $groups[0]['id'] ?? 0 ),
			'title' => (string) ( $groups[0]['title'] ?? '' ),
			'teams' => array_values( array_merge( $have, $add ) ),
		];

		$notes[] = 'teams_added:' . count( $add );

		return $rounds;
	}

	/*
	|--------------------------------------------------------------------------
	| Games
	|--------------------------------------------------------------------------
	*/

	/**
	 * Group + round of a game: the stage group holding both teams, else the first group (`team_not_in_group`).
	 *
	 * @param int   $stage_id Stage ID.
	 * @param int   $home     SL home team.
	 * @param int   $away     SL away team.
	 * @param array $notes    Notes (by reference).
	 *
	 * @return int[] [group_id, round_id]
	 */
	private function find_group( int $stage_id, int $home, int $away, array &$notes ): array {
		if ( ! isset( $this->memo['groups'][ $stage_id ] ) ) {
			$this->memo['groups'][ $stage_id ] = sports_leagues()->tournament->read_stage_list( $stage_id, '_sl_groups' );
		}

		$groups = $this->memo['groups'][ $stage_id ];

		foreach ( $groups as $group ) {
			$group_teams = array_map( 'absint', (array) ( $group['teams'] ?? [] ) );

			if ( in_array( $home, $group_teams, true ) && in_array( $away, $group_teams, true ) ) {
				return [ absint( $group['id'] ?? 0 ), absint( $group['round'] ?? 0 ) ];
			}
		}

		$notes[] = $groups ? 'team_not_in_group' : 'stage_has_no_group';

		return [ absint( $groups[0]['id'] ?? 0 ), absint( $groups[0]['round'] ?? 0 ) ];
	}

	/**
	 * SportsPress event => `sl_game` post + save_game_data() (`recalc` / `cache` off - 9c.4c recalculates each
	 * standing once). The post never gets the event's `post_date`: a future-dated `publish` post turns `future`, and a
	 * `future` game has no `sl_games` row (`is_public_status()`); the kickoff lives in `datetime`.
	 *
	 * Re-run (owner pick, FL rule): a game finished in SL is untouched (`kept_sl_played`); an unplayed one follows
	 * SportsPress for kickoff, status, special status and result, and fills venue, game day, officials and video only
	 * when SL has none. Stage, group, teams and game type are written on create only.
	 *
	 * @param array $event Reader event.
	 */
	private function write_game( array $event ): void {
		$step   = 'games';
		$source = 'event:' . $event['id'];
		$check  = $this->check_event( $event );
		$reason = $check['reason'];
		$place  = $check['place'];

		// The root too: trashing a tournament leaves its stages published.
		$stage_id = '' === $reason && $this->get_sl_id( 'sl_tournament', 'comp:' . $place['pair'] ) ? $this->get_sl_id( 'sl_tournament', 'comp:' . $place['pair'] . ':' . $place['stage'] ) : 0;

		if ( '' === $reason && ! $stage_id ) {
			$reason = 'tournament_not_imported';
		}

		if ( '' !== $reason ) {
			$this->log_item( $step, 'skipped', $source, $reason );

			return;
		}

		$notes = [];

		[ $group_id, $round_id ] = $this->find_group( $stage_id, $check['home'], $check['away'], $notes );

		$mapped = $this->mapping->map_event( $event );
		$notes  = array_merge( $notes, $mapped['flags'], array_intersect( $event['result_flags'], [ 'one_side_blank', 'score_text', 'outcome_mismatch', 'outcome_no_score' ] ) );
		$played = '' !== $mapped['scores_home']['final'] && '' !== $mapped['scores_away']['final'];

		$special = '';

		if ( 'ok' !== $event['sp_status'] ) {
			if ( $played ) {
				$notes[] = 'status_' . $event['sp_status'] . '_but_played';
			} else {
				$special = self::SPECIAL_STATUS_MAP[ $event['sp_status'] ] ?? '';

				if ( '' === $special ) {
					$notes[] = 'status_' . $event['sp_status'] . '_not_imported';
				}
			}
		}

		$venue_id = 0;

		if ( $event['venue_ids'] ) {
			$venue_id = $this->get_sl_id( 'sl_venue', 'venue:' . $event['venue_ids'][0] );

			if ( ! $venue_id ) {
				$notes[] = 'venue_not_imported';
			}
		}

		$officials = [];
		$lost      = count( $event['officials_lost'] );

		foreach ( $event['officials'] as $duty_officials ) {
			foreach ( $duty_officials as $official_id ) {
				$sl_id = $this->get_sl_id( 'sl_official', 'official:' . $official_id );

				if ( $sl_id ) {
					$officials[] = $sl_id;
				} else {
					++$lost;
				}
			}
		}

		if ( $lost ) {
			$notes[] = 'officials_not_imported:' . $lost;
		}

		$data = [
			'stage_id'       => $stage_id,
			'group_id'       => $group_id,
			'round_id'       => $round_id,
			'team_home'      => $check['home'],
			'team_away'      => $check['away'],
			// Set up: sync_game_row() writes `sl_games` rows for fixed games only, and only those open in the editor.
			'fixed'          => 'yes',
			'status'         => $played ? 'finished' : 'upcoming',
			'special_status' => $special,
			'game_type'      => $place['game_type'],
			'datetime'       => sports_leagues()->helper->validate_date( (string) $event['date'] ) ? (string) $event['date'] : '',
			'venue_id'       => $venue_id,
			'gameday'        => (string) $place['gameday'],
			'officials'      => implode( ',', array_unique( $officials ) ),
			'scores_home'    => $mapped['scores_home'],
			'scores_away'    => $mapped['scores_away'],
		];

		$video = Sports_Leagues_SP_Reader::parse_video( $event['video'] );

		if ( '' !== $video['source'] ) {
			$data['video_source']    = $video['source'];
			$data['video_id']        = 'site' === $video['source'] ? '' : $video['id'];
			$data['video_media_url'] = 'site' === $video['source'] ? $video['url'] : '';
		} elseif ( '' !== $event['video'] ) {
			$notes[] = 'video_not_imported';
		}

		/**
		 * Game data before the write (save_game_data() keys). save_game_data() checks stage, group, round and teams; a
		 * refused write skips the game (`save_failed:{code}`).
		 *
		 * @param array $data  Game data.
		 * @param array $event Reader event.
		 *
		 * @since 0.15.0
		 */
		$data = (array) apply_filters( 'sports-leagues/sp_import/game_data', $data, $event );

		$result = $this->upsert_post(
			$step,
			'sl_game',
			$source,
			[
				'post_title'  => '' !== trim( $event['title'] ) ? $event['title'] : $source,
				'post_status' => self::STATUS_MAP[ $event['status'] ],
			],
			$event['slug']
		);

		if ( ! $result['id'] ) {
			return;
		}

		$game_id = $result['id'];

		if ( ! $result['created'] && 'finished' === get_post_meta( $game_id, '_sl_status', true ) ) {
			$this->log_item( $step, 'unchanged', $source, 'kept_sl_played' );

			return;
		}

		$write = $result['created'] ? $data : $this->get_rerun_game_data( $game_id, $data );
		$saved = sports_leagues()->game->save_game_data(
			$game_id,
			$write,
			[
				'recalc' => false,
				'cache'  => false,
			]
		);

		if ( is_wp_error( $saved ) ) {
			if ( $result['created'] ) {
				wp_delete_post( $game_id, true );
				unset( $this->maps['sl_game'][ $source ] );
			}

			$this->log_item( $step, 'skipped', $source, 'save_failed:' . $saved->get_error_code() );

			return;
		}

		sports_leagues()->game->update_title_after_save( $game_id, $result['created'] );

		$this->log_item( $step, $result['created'] ? 'created' : 'updated', $source );

		foreach ( array_unique( $notes ) as $note ) {
			$this->log_note( $step, $source, $note );
		}
	}

	/**
	 * Re-run data for a game that is unplayed in SL: kickoff, status, special status and result follow SportsPress;
	 * venue, game day, officials and video only fill what SL has empty (a venue ID pointing at a deleted venue is
	 * empty).
	 *
	 * @param int   $game_id Game ID.
	 * @param array $data    Full game data.
	 *
	 * @return array
	 */
	private function get_rerun_game_data( int $game_id, array $data ): array {
		$write = array_intersect_key( $data, array_flip( [ 'datetime', 'status', 'special_status', 'scores_home', 'scores_away' ] ) );

		foreach ( [ 'venue_id' => '_sl_venue_id', 'gameday' => '_sl_gameday', 'officials' => '_sl_officials' ] as $key => $meta_key ) {
			if ( ! self::is_empty_value( $data[ $key ] ?? '' ) && self::is_empty_meta( $meta_key, get_post_meta( $game_id, $meta_key, true ) ) ) {
				$write[ $key ] = $data[ $key ];
			}
		}

		if ( isset( $data['video_source'] ) && '' === (string) get_post_meta( $game_id, '_sl_video_source', true ) ) {
			$write += array_intersect_key( $data, array_flip( [ 'video_source', 'video_id', 'video_media_url' ] ) );
		}

		return $write;
	}

	/*
	|--------------------------------------------------------------------------
	| Player data (9c.5a)
	|--------------------------------------------------------------------------
	*/

	/**
	 * Lineups + player stats of one game (the `players_data` step, on the `games` event-ID cursor; after `rosters`, so
	 * a game shirt number is compared with the imported roster number).
	 *
	 * Re-run (owner pick 2, FL rule): a game is written only when SL holds no player stats, no lineup and no events
	 * for it - else it is kept, and noted `kept_sl_players` when the data isn't this importer's (no marker).
	 *
	 * Stats go through `replace_game_stats()` (one row per listed player, played = SportsPress's appeared rule);
	 * lineups through `save_game_data()` with only the people keys. A game with no players listed is not logged.
	 *
	 * @param array $event Reader event.
	 * @param array $data  `get_event_players()` row of the event ([] = none).
	 */
	private function write_game_players( array $event, array $data ): void {
		$step   = 'players_data';
		$source = 'event:' . $event['id'];
		$sides  = [
			'home' => $data['teams'][ $event['home'] ] ?? [],
			'away' => $data['teams'][ $event['away'] ] ?? [],
		];

		// Nothing to move - not logged (most games of most sites).
		if ( ! $event['home'] || ! $event['away'] || ( ! $sides['home'] && ! $sides['away'] ) ) {
			return;
		}

		$games_skip = $this->log['steps']['games']['skipped'][ $source ] ?? '';

		if ( '' !== $games_skip ) {
			$this->log_item( $step, 'skipped', $source, $games_skip );

			return;
		}

		$game_id = $this->get_sl_id( 'sl_game', $source );

		if ( ! $game_id ) {
			$this->log_item( $step, 'skipped', $source, 'game_not_imported' );

			return;
		}

		$teams = [
			'home' => absint( get_post_meta( $game_id, '_sl_team_home', true ) ),
			'away' => absint( get_post_meta( $game_id, '_sl_team_away', true ) ),
		];

		// The SL game's sides must still be the SportsPress teams (an admin may have changed them).
		if ( $teams['home'] !== $this->get_sl_id( 'sl_team', 'team:' . $event['home'] ) || $teams['away'] !== $this->get_sl_id( 'sl_team', 'team:' . $event['away'] ) ) {
			$this->log_item( $step, 'skipped', $source, 'teams_changed' );

			return;
		}

		if ( $this->game_has_player_data( $game_id ) ) {
			$this->log_item( $step, 'unchanged', $source, get_post_meta( $game_id, self::PLAYER_DATA_KEY, true ) ? '' : 'kept_sl_players' );

			return;
		}

		$notes = [];
		$built = $this->build_game_players( $game_id, $sides, $teams, $notes );

		foreach ( [ 'dangling' => 'players_deleted', 'both_teams' => 'player_both_teams', 'no_team' => 'players_no_team', 'stray' => 'players_stray' ] as $key => $note ) {
			if ( ! empty( $data[ $key ] ) ) {
				$notes[] = $note . ':' . count( $data[ $key ] );
			}
		}

		foreach ( $data['flags'] ?? [] as $flag ) {
			$notes[] = $flag;
		}

		/**
		 * Lineups + player stats of one game before the write (the D9 per-site seam).
		 *
		 * @param array $built {players_home: string (CSV as stored), players_away: string, custom_numbers: [playerId =>
		 *                     number], stats: list of replace_game_stats() rows}.
		 * @param array $event Reader event.
		 * @param array $data  Reader event players.
		 *
		 * @since 0.15.0
		 */
		$filtered = apply_filters( 'sports-leagues/sp_import/game_players', $built, $event, $data );
		$built    = is_array( $filtered ) ? array_merge( $built, array_intersect_key( $filtered, $built ) ) : $built;

		$lineup = trim( (string) $built['players_home'] . (string) $built['players_away'], ', ' );

		if ( ! $built['stats'] && '' === $lineup ) {
			$this->log_item( $step, 'skipped', $source, 'no_players_imported' );

			return;
		}

		$saved = sports_leagues()->player_stats->replace_game_stats( $game_id, (array) $built['stats'], [ 'cache' => false ] );

		if ( ! is_wp_error( $saved ) ) {
			$people = [
				'players_home' => (string) $built['players_home'],
				'players_away' => (string) $built['players_away'],
			];

			if ( $built['custom_numbers'] ) {
				$people['custom_numbers'] = (array) $built['custom_numbers'];
			}

			$saved = sports_leagues()->game->save_game_data(
				$game_id,
				$people,
				[
					'recalc' => false,
					'cache'  => false,
				]
			);

			// A refused lineup takes the stats back out: the game stays empty, so a re-run tries again.
			if ( is_wp_error( $saved ) ) {
				sports_leagues()->player_stats->replace_game_stats( $game_id, [], [ 'cache' => false ] );
			}
		}

		if ( is_wp_error( $saved ) ) {
			$this->log_item( $step, 'skipped', $source, 'save_failed:' . $saved->get_error_code() );

			return;
		}

		update_post_meta( $game_id, self::PLAYER_DATA_KEY, 1 );

		$this->log_item( $step, 'created', $source );

		foreach ( array_unique( $notes ) as $note ) {
			$this->log_note( $step, $source, $note );
		}
	}

	/**
	 * Whether SL already holds per-player data for a game: player stat rows, a lineup, or game events.
	 *
	 * @param int $game_id Game ID.
	 *
	 * @return bool
	 */
	private function game_has_player_data( int $game_id ): bool {
		global $wpdb;

		foreach ( [ '_sl_players_home', '_sl_players_away' ] as $meta_key ) {
			if ( '' !== trim( (string) get_post_meta( $game_id, $meta_key, true ), ', ' ) ) {
				return true;
			}
		}

		if ( $wpdb->get_var( $wpdb->prepare( "SELECT game_id FROM $wpdb->sl_player_statistics WHERE game_id = %d LIMIT 1", $game_id ) ) ) {
			return true;
		}

		return (bool) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $wpdb->sl_events WHERE game_id = %d LIMIT 1", $game_id ) );
	}

	/**
	 * Lineup CSVs, game shirt numbers and player stat rows of one game.
	 *
	 * Lineups: with the import's Sport Setup groups (`Sports_Leagues_SP_Mapping::LINEUP_GROUPS`) the starters go under
	 * the Lineup marker and the rest under Substitutes; a site with its own groups gets a flat list (`groups_not_mapped`).
	 * A game number goes into `custom_numbers` only when it differs from the player's roster number in the game's season.
	 * Per-game positions and substitution pairs have no SL field (S#24) - noted only.
	 *
	 * @param int   $game_id Game ID.
	 * @param array $sides   side => [sp_player_id => reader row].
	 * @param array $teams   side => SL team ID.
	 * @param array $notes   Log notes (by reference).
	 *
	 * @return array {players_home: string, players_away: string, custom_numbers: array, stats: array}
	 */
	private function build_game_players( int $game_id, array $sides, array $teams, array &$notes ): array {
		$groups    = $this->get_lineup_groups();
		$season_id = absint( get_post_meta( $game_id, '_sl_season_id', true ) );
		$built     = [
			'players_home'   => '',
			'players_away'   => '',
			'custom_numbers' => [],
			'stats'          => [],
		];

		$lost       = 0;
		$positions  = 0;
		$sub_pairs  = 0;
		$not_stored = [];

		foreach ( $sides as $side => $rows ) {
			$lineup  = [
				'starter' => [],
				'sub'     => [],
			];
			$numbers = $this->get_roster_numbers( $teams[ $side ], $season_id );

			foreach ( $rows as $sp_id => $player ) {
				$player_id = $this->get_sl_id( 'sl_player', 'player:' . $sp_id );

				if ( ! $player_id ) {
					++$lost;
					continue;
				}

				$lineup[ $player['starter'] ? 'starter' : 'sub' ][] = $player_id;

				$roster_number = $numbers[ $player_id ] ?? '';

				if ( '' !== $player['number'] && $roster_number !== $player['number'] ) {
					$built['custom_numbers'][ $player_id ] = $player['number'];
				}

				if ( $player['position_ids'] ) {
					++$positions;
				}

				if ( 'sub' === $player['status'] && $player['sub'] ) {
					++$sub_pairs;
				}

				$values = [ 0 => $player['appeared'] ? 1 : 0 ];

				foreach ( $player['stats'] as $slug => $stat ) {
					$value = $this->get_stat_value( (string) $slug, $stat, $not_stored );

					if ( null !== $value ) {
						$values[ $value[0] ] = $value[1];
					}
				}

				$built['stats'][] = [
					'team_id'   => $teams[ $side ],
					'player_id' => $player_id,
					'stats'     => $values,
				];
			}

			if ( $groups ) {
				$csv = array_merge( [ '_' . $groups['starter'] ], $lineup['starter'], [ '_' . $groups['sub'] ], $lineup['sub'] );
			} else {
				$csv = array_merge( $lineup['starter'], $lineup['sub'] );
			}

			$built[ 'players_' . $side ] = $lineup['starter'] || $lineup['sub'] ? implode( ',', $csv ) : '';
		}

		if ( ! $groups && ( $built['players_home'] || $built['players_away'] ) ) {
			$notes[] = 'groups_not_mapped';
		}

		if ( $lost ) {
			$notes[] = 'player_not_imported:' . $lost;
		}

		if ( $positions ) {
			$notes[] = 'positions_not_imported:' . $positions;
		}

		if ( $sub_pairs ) {
			$notes[] = 'sub_pairs_not_imported:' . $sub_pairs;
		}

		foreach ( $not_stored as $reason => $slugs ) {
			$notes[] = $reason . ':' . implode( ',', array_keys( $slugs ) );
		}

		return $built;
	}

	/**
	 * The player stat rows build_game_players() writes for one game, without the lineups, numbers and notes (Verify
	 * compares them with what SL holds).
	 *
	 * @param array $sides side => [sp_player_id => reader row].
	 * @param array $teams side => SL team ID.
	 *
	 * @return array list of {team_id, player_id, stats: [stat ID => value]} - stat 0 = played.
	 */
	public function get_player_stat_rows( array $sides, array $teams ): array {
		$rows       = [];
		$not_stored = [];

		foreach ( $sides as $side => $players ) {
			foreach ( $players as $sp_id => $player ) {
				$player_id = $this->get_sl_id( 'sl_player', 'player:' . $sp_id );

				if ( ! $player_id ) {
					continue;
				}

				$values = [ 0 => $player['appeared'] ? 1 : 0 ];

				foreach ( $player['stats'] as $slug => $stat ) {
					$value = $this->get_stat_value( (string) $slug, $stat, $not_stored );

					if ( null !== $value ) {
						$values[ $value[0] ] = $value[1];
					}
				}

				$rows[] = [
					'team_id'   => (int) ( $teams[ $side ] ?? 0 ),
					'player_id' => $player_id,
					'stats'     => $values,
				];
			}
		}

		return $rows;
	}

	/**
	 * One SportsPress stat value => [SL stat ID, value as SL stores it], or null when it has no SL stat or SL can't
	 * store it (recorded in `$not_stored` [reason => [slug => true]], one note per game).
	 *
	 * - number / checkbox => `simple`: a number as typed (`7.5`, `0`), else the count of a `1 (82')` value;
	 *   negative = not imported (the reader's `negative_value` flag), text = `value_not_a_number`.
	 * - time => `time` in `m:ss`, following SportsPress (`sp_value_time()`): a plain number is seconds (`82` = 1:22),
	 *   `m:ss` and `h:mm:ss` are read as typed. Anything else = `time_not_imported` (SL refuses it silently, `:360`).
	 *
	 * @param string $slug       Performance slug.
	 * @param array  $stat       Reader stat {raw, count, negative}.
	 * @param array  $not_stored Dropped values (by reference).
	 *
	 * @return array|null
	 */
	private function get_stat_value( string $slug, array $stat, array &$not_stored ): ?array {
		$columns = $this->get_game_stat_columns();

		if ( ! isset( $columns[ $slug ] ) ) {
			$not_stored['stat_not_imported'][ $slug ] = true;

			return null;
		}

		[ $stat_id, $type ] = $columns[ $slug ];

		// SL computes a calculated stat (REB, FG%) from the stored ones - the SportsPress value isn't needed.
		if ( 'calculated' === $type || $stat['negative'] ) {
			return null;
		}

		if ( 'time' === $type ) {
			$value = self::to_time_value( $stat['raw'] );

			if ( '' === $value ) {
				$not_stored['time_not_imported'][ $slug ] = true;

				return null;
			}

			return [ $stat_id, $value ];
		}

		if ( is_numeric( $stat['raw'] ) ) {
			return [ $stat_id, $stat['raw'] ];
		}

		if ( null !== $stat['count'] ) {
			return [ $stat_id, (string) $stat['count'] ];
		}

		$not_stored['value_not_a_number'][ $slug ] = true;

		return null;
	}

	/**
	 * A SportsPress time value => SL `m:ss` (minutes can pass 59). '' = not a time.
	 *
	 * SportsPress stores time performances as seconds and reads typed `m:ss` / `h:mm:ss` the same way
	 * (`sp_value_time()`, `class-sp-event.php:229`).
	 *
	 * @param string $raw Raw value.
	 *
	 * @return string
	 */
	public static function to_time_value( string $raw ): string {
		$raw = trim( $raw );

		if ( ! preg_match( '/^\d{1,6}(?::\d{1,2}){0,2}$/', $raw ) ) {
			return '';
		}

		$parts   = array_map( 'intval', explode( ':', $raw ) );
		$seconds = 0;

		foreach ( $parts as $part ) {
			$seconds = $seconds * 60 + $part;
		}

		return intdiv( $seconds, 60 ) . ':' . str_pad( (string) ( $seconds % 60 ), 2, '0', STR_PAD_LEFT );
	}

	/**
	 * Imported game stats: `performance:<slug>` stats of type simple / time (stored) or calculated (computed by SL).
	 *
	 * @return array slug => [SL stat ID, type]
	 */
	private function get_game_stat_columns(): array {
		if ( isset( $this->memo['game_stat_columns'] ) ) {
			return $this->memo['game_stat_columns'];
		}

		$columns = [];

		foreach ( sports_leagues()->player_stats->get_stat_options()['columns_game'] as $stat ) {
			$source = (string) ( $stat['sp_source'] ?? '' );

			if ( str_starts_with( $source, 'performance:' ) && absint( $stat['id'] ?? 0 ) && in_array( $stat['type'] ?? '', [ 'simple', 'time', 'calculated' ], true ) ) {
				$columns[ substr( $source, 12 ) ] = [ absint( $stat['id'] ), $stat['type'] ];
			}
		}

		$this->memo['game_stat_columns'] = $columns;

		return $columns;
	}

	/**
	 * The import's Sport Setup lineup groups, when the site has both (owner pick 3) - else null (flat lineups).
	 *
	 * @return array|null {starter: group ID, sub: group ID}
	 */
	private function get_lineup_groups(): ?array {
		if ( array_key_exists( 'lineup_groups', $this->memo ) ) {
			return $this->memo['lineup_groups'];
		}

		$ids = array_map( fn( $group ) => (string) ( $group['id'] ?? '' ), array_filter( (array) Sports_Leagues_Config::get_value( 'game_player_groups', [] ), 'is_array' ) );

		$this->memo['lineup_groups'] = array_diff( Sports_Leagues_SP_Mapping::LINEUP_GROUPS, $ids ) ? null : Sports_Leagues_SP_Mapping::LINEUP_GROUPS;

		return $this->memo['lineup_groups'];
	}

	/**
	 * Roster shirt numbers of a team in a season.
	 *
	 * @param int $team_id   SL team ID.
	 * @param int $season_id SL season term ID.
	 *
	 * @return array player ID => number (string).
	 */
	private function get_roster_numbers( int $team_id, int $season_id ): array {
		$key = 'numbers_' . $team_id . '_' . $season_id;

		if ( isset( $this->memo[ $key ] ) ) {
			return $this->memo[ $key ];
		}

		$numbers = [];

		foreach ( sports_leagues()->team->get_roster( $team_id, 'player' )[ 's:' . $season_id ] ?? [] as $row ) {
			if ( 'player' === ( $row['type'] ?? '' ) ) {
				$numbers[ (int) $row['id'] ] = trim( (string) ( $row['number'] ?? '' ) );
			}
		}

		$this->memo[ $key ] = $numbers;

		return $numbers;
	}

	/*
	|--------------------------------------------------------------------------
	| Rosters
	|--------------------------------------------------------------------------
	*/

	/**
	 * Each SportsPress team's latest season: the season of the pair holding its last imported game.
	 *
	 * @return array sp_team_id => SL season ID.
	 */
	private function get_team_latest_seasons(): array {
		if ( isset( $this->memo['team_seasons'] ) ) {
			return $this->memo['team_seasons'];
		}

		$pairs  = $this->mapping->get_pair_plan()['pairs'];
		$latest = [];

		foreach ( $this->get_event_index()['team_pairs'] as $team_id => $dates ) {
			arsort( $dates );

			foreach ( array_keys( $dates ) as $pair_key ) {
				$season_id = isset( $pairs[ $pair_key ] ) ? $this->get_pair_terms( $pairs[ $pair_key ], false )[1] : 0;

				if ( $season_id ) {
					$latest[ $team_id ] = $season_id;
					break;
				}
			}
		}

		$this->memo['team_seasons'] = $latest;

		return $latest;
	}

	/**
	 * Roster rows per SportsPress team and SL season, built once per instance.
	 *
	 * Players: one row per `sp_leagues` season link (number = `sp_number`); a current team adds the player to that
	 * team's latest season too (owner pick, 9c.4b). Staff: the same, job = role names. A current team with no imported
	 * games has no season - counted, not placed.
	 *
	 * @return array {player: [sp_team][sl_season][sl_id] => row, staff: same, no_season: [sp_team => int]}
	 */
	private function get_roster_index(): array {
		if ( isset( $this->memo['roster_index'] ) ) {
			return $this->memo['roster_index'];
		}

		$index  = [
			'player'    => [],
			'staff'     => [],
			'no_season' => [],
		];
		$latest = $this->get_team_latest_seasons();
		$roles  = $this->reader->get_terms( 'sp_role' );

		foreach ( [
			'player' => $this->reader->get_players(),
			'staff'  => $this->reader->get_staff(),
		] as $kind => $people ) {
			foreach ( $people as $person ) {
				$sl_id = $this->get_sl_id( 'sl_' . $kind, $kind . ':' . $person['id'] );

				if ( ! $sl_id ) {
					continue;
				}

				$row = 'player' === $kind
					? [
						'id'     => $sl_id,
						'number' => $person['number'],
					]
					: [
						'id'  => $sl_id,
						'job' => implode( ', ', array_filter( array_map( fn( $term_id ) => $roles[ $term_id ]['name'] ?? '', $person['positions'] ) ) ),
					];

				foreach ( $person['leagues'] as $seasons ) {
					foreach ( $seasons as $sp_season => $sp_team ) {
						$season_id = $this->get_sl_id( 'sl_season', 'season:' . $sp_season );

						if ( $season_id ) {
							$index[ $kind ][ $sp_team ][ $season_id ][ $sl_id ] = $row;
						}
					}
				}

				foreach ( array_unique( $person['current_teams'] ) as $sp_team ) {
					$season_id = $latest[ $sp_team ] ?? 0;

					if ( $season_id ) {
						$index[ $kind ][ $sp_team ][ $season_id ][ $sl_id ] = $row;
					} else {
						$index['no_season'][ $sp_team ] = ( $index['no_season'][ $sp_team ] ?? 0 ) + 1;
					}
				}
			}
		}

		$this->memo['roster_index'] = $index;

		return $index;
	}

	/**
	 * Team => SL season rosters (`_sl_roster`) and staff lists (`_sl_staff`) through add_roster_row() /
	 * add_staff_row(), no group. Re-run: only people not listed in that season are added - an existing row keeps its
	 * number, role and group.
	 *
	 * @param array $team Reader team.
	 */
	private function write_roster( array $team ): void {
		$step    = 'rosters';
		$source  = 'team:' . $team['id'];
		$team_id = $this->get_sl_id( 'sl_team', $source );

		if ( ! $team_id ) {
			$this->log_item( $step, 'skipped', $source, 'team_not_imported' );

			return;
		}

		$index  = $this->get_roster_index();
		$notes  = [];
		$counts = [
			'player' => 0,
			'staff'  => 0,
		];

		foreach ( array_keys( $counts ) as $kind ) {
			$roster = sports_leagues()->team->get_roster( $team_id, $kind );

			foreach ( $index[ $kind ][ $team['id'] ] ?? [] as $season_id => $rows ) {
				$listed = array_map( fn( $row ) => (int) $row['id'], wp_list_filter( $roster[ 's:' . $season_id ] ?? [], [ 'type' => $kind ] ) );

				foreach ( $rows as $person_id => $row ) {
					if ( in_array( (int) $person_id, $listed, true ) ) {
						continue;
					}

					$added = 'staff' === $kind
						? sports_leagues()->team->add_staff_row( $team_id, (int) $season_id, $row )
						: sports_leagues()->team->add_roster_row( $team_id, (int) $season_id, $row );

					if ( is_wp_error( $added ) ) {
						$notes[] = 'roster_refused:' . $added->get_error_code();
					} else {
						++$counts[ $kind ];
					}
				}
			}
		}

		foreach ( $counts as $kind => $count ) {
			if ( $count ) {
				$notes[] = ( 'staff' === $kind ? 'staff' : 'players' ) . '_added:' . $count;
			}
		}

		if ( ! empty( $index['no_season'][ $team['id'] ] ) ) {
			$notes[] = 'no_season:' . $index['no_season'][ $team['id'] ];
		}

		$this->log_item( $step, array_sum( $counts ) ? 'updated' : 'unchanged', $source );

		foreach ( array_unique( $notes ) as $note ) {
			$this->log_note( $step, $source, $note );
		}
	}

	/*
	|--------------------------------------------------------------------------
	| Standings
	|--------------------------------------------------------------------------
	*/

	/**
	 * Typed cells + adjustments of a SportsPress table, on SL teams and initial-values fields. An adjustment on a typed
	 * cell is dropped - SportsPress ignores it (the typed value wins outright). Cells on other SL columns (`ft_win`,
	 * `ov_loss`, `sd`, ...) or no SL column are reported, not kept.
	 *
	 * @param array $table Reader table.
	 *
	 * @return array {typed: [sl_team][field] = int, adjustments: [sl_team][field] = int, notes: string[]}
	 */
	public function get_standing_cells( array $table ): array {
		$map     = $this->reader->get_column_map();
		$trusted = $this->mapping->get_scan()['ov_trusted'];
		$out     = [
			'typed'       => [],
			'adjustments' => [],
			'notes'       => [],
		];

		foreach ( [ 'typed', 'adjustments' ] as $kind ) {
			foreach ( $table[ $kind ] as $team_id => $cells ) {
				$sl_team = $this->get_sl_id( 'sl_team', 'team:' . $team_id );

				if ( ! $sl_team ) {
					$out['notes'][] = $kind . '_team_not_imported';
					continue;
				}

				foreach ( $cells as $column => $value ) {
					$key = $map[ $column ] ?? '';

					// The games store full-time wins / losses when the site's overtime roles aren't trusted (9c.3a).
					if ( ! $trusted && in_array( $key, [ 'ft_win', 'ov_win', 'ft_loss', 'ov_loss' ], true ) ) {
						$key = str_ends_with( $key, '_win' ) ? 'all_win' : 'all_loss';
					}

					$field = self::INITIAL_FIELDS[ $key ] ?? '';

					if ( '' === $field ) {
						$out['notes'][] = $kind . '_column_not_imported:' . $column;
						continue;
					}

					if ( 'typed' === $kind ) {
						if ( ! is_numeric( $value ) ) {
							$out['notes'][] = 'typed_not_a_number:' . $column;
							continue;
						}

						$out['typed'][ $sl_team ][ $field ] = (int) round( (float) $value );
					} elseif ( ! isset( $table['typed'][ $team_id ][ $column ] ) ) {
						$out['adjustments'][ $sl_team ][ $field ] = ( $out['adjustments'][ $sl_team ][ $field ] ?? 0 ) + (int) round( (float) $value );
					}
				}
			}
		}

		return $out;
	}

	/**
	 * Finished games of a standing's group with a team the group doesn't list - SL's calculation skips them. An admin
	 * who split an imported stage into groups leaves a new team's game in the first group (`team_not_in_group`, 9c.4b).
	 *
	 * @param int   $stage_id Stage ID.
	 * @param int   $group_id Group ID.
	 * @param int[] $teams    Group teams.
	 *
	 * @return int
	 */
	private function count_games_outside_group( int $stage_id, int $group_id, array $teams ): int {
		global $wpdb;

		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT home_team, away_team FROM {$wpdb->prefix}sl_games WHERE stage_id = %d AND group_id = %d AND finished = 1",
				$stage_id,
				$group_id
			),
			ARRAY_A
		);

		return count( array_filter( $rows, fn( $row ) => ! in_array( (int) $row['home_team'], $teams, true ) || ! in_array( (int) $row['away_team'], $teams, true ) ) );
	}

	/**
	 * League x season pair => the standing of its main stage group (`standing:{pair}`), when the plan gives the stage
	 * a standing (league games, not a catch-all). D10.5 + owner pick (9c.4 review): ranking rules from the SportsPress
	 * sort priorities, the chosen table's adjustments as initial values; a table with typed cells is frozen showing
	 * them, any other stays live.
	 *
	 * Re-run (add new + fill empty): ranking rules and initial values only when empty; a live standing is recalculated
	 * (games added by this run count), a frozen one is left as it is - an unfrozen one is never frozen again. A group
	 * that already has a standing the importer didn't make keeps it (`sl_standing_exists`).
	 *
	 * @param array $pair Pair plan entry.
	 */
	private function write_standing( array $pair ): void {
		$step     = 'standings';
		$source   = 'standing:' . $pair['key'];
		$standing = sports_leagues()->standing;
		$entry    = $this->get_post_map( 'sl_standing' )[ $source ] ?? null;
		$root     = $this->get_post_map( 'sl_tournament' )[ 'comp:' . $pair['key'] ] ?? null;
		$stage    = $this->get_post_map( 'sl_tournament' )[ 'comp:' . $pair['key'] . ':main' ] ?? null;

		if ( $entry && 'trash' === $entry['status'] ) {
			$this->log_item( $step, 'skipped', $source, 'sl_trash' );

			return;
		}

		if ( ! $stage || ! $root ) {
			// A pair whose games are all skipped (placeholder teams) has no tournament - the tournaments step's reason.
			$this->log_item( $step, 'skipped', $source, empty( $this->get_event_index()['stages'][ $pair['key'] . ':main' ] ) ? 'no_games' : 'stage_not_imported' );

			return;
		}

		if ( 'trash' === $stage['status'] || 'trash' === $root['status'] ) {
			$this->log_item( $step, 'skipped', $source, 'stage_trashed' );

			return;
		}

		$groups = sports_leagues()->tournament->read_stage_list( $stage['id'], '_sl_groups' );

		if ( ! $groups ) {
			$this->log_item( $step, 'skipped', $source, 'stage_has_no_group' );

			return;
		}

		$group_id = absint( $groups[0]['id'] ?? 0 );
		$notes    = count( $groups ) > 1 ? [ 'groups_kept' ] : [];

		if ( ! $entry && ( sports_leagues()->standing->get_group_standing_ids( [ $stage['id'] ] )[ $stage['id'] ][ $group_id ] ?? [] ) ) {
			$this->log_item( $step, 'skipped', $source, 'sl_standing_exists' );

			return;
		}

		$tables = $pair['table_id'] ? $this->reader->get_tables() : [];
		$table  = $tables[ $pair['table_id'] ] ?? null;
		$cells  = $table ? $this->get_standing_cells( $table ) : [
			'typed'       => [],
			'adjustments' => [],
			'notes'       => [],
		];

		$notes = array_merge( $notes, $cells['notes'] );

		if ( $table ) {
			$notes[] = 'table:' . $table['id'];

			if ( $table['custom'] ) {
				$notes[] = 'custom_columns:' . implode( ',', $table['custom'] );
			}

			if ( '0' !== $table['date'] ) {
				$notes[] = 'date_range_ignored';
			}
		} else {
			$notes[] = 'no_sp_table';
		}

		$rules = implode( ',', $this->mapping->get_ranking_rules()['rules'] );

		if ( $entry ) {
			$standing_id = (int) $entry['id'];

			if ( '' === (string) get_post_meta( $standing_id, '_sl_ranking_rules_current', true ) ) {
				update_post_meta( $standing_id, '_sl_ranking_rules_current', $rules );
			}

			if ( $cells['adjustments'] && ! $standing->get_table_initial( $standing_id ) ) {
				$standing->save_table_initial( $standing_id, $cells['adjustments'] );
			}

			if ( $standing->is_frozen( $standing_id ) ) {
				$notes[] = 'kept_frozen';
			} else {
				$standing->recalculate_standing( $standing_id );
			}
		} else {
			$standing_id = $standing->create_standing(
				$stage['id'],
				$group_id,
				[
					'recalc'     => false,
					'use_global' => false,
				]
			);

			if ( is_wp_error( $standing_id ) ) {
				$this->log_item( $step, 'skipped', $source, 'standing_refused:' . $standing_id->get_error_code() );

				return;
			}

			$this->remember_post( 'sl_standing', $source, $standing_id );

			$postarr = [];

			if ( $table && '' !== trim( $table['title'] ) ) {
				$postarr['post_title'] = wp_slash( $table['title'] );
				update_post_meta( $standing_id, self::SLUG_KEY, wp_slash( $table['slug'] ) );
			}

			if ( $table && 'publish' !== ( self::STATUS_MAP[ $table['status'] ] ?? 'publish' ) ) {
				$postarr['post_status'] = self::STATUS_MAP[ $table['status'] ];
			}

			if ( $postarr ) {
				wp_update_post( [ 'ID' => $standing_id ] + $postarr );
			}

			update_post_meta( $standing_id, '_sl_ranking_rules_current', $rules );
			$standing->save_table_initial( $standing_id, $cells['adjustments'] );

			if ( $cells['typed'] ) {
				$notes = array_merge( $notes, $this->freeze_typed_standing( $standing_id, $cells['typed'], $cells['adjustments'] ) );
			} else {
				$standing->recalculate_standing( $standing_id );
			}
		}

		$outside = $this->count_games_outside_group( $stage['id'], $group_id, array_map( 'absint', (array) ( $groups[0]['teams'] ?? [] ) ) );

		if ( $outside ) {
			$notes[] = 'games_not_counted:' . $outside;
		}

		$this->log_item( $step, $entry ? ( in_array( 'kept_frozen', $notes, true ) ? 'unchanged' : 'updated' ) : 'created', $source );

		foreach ( array_unique( $notes ) as $note ) {
			$this->log_note( $step, $source, $note );
		}
	}

	/**
	 * Typed cells (FL `freeze_typed_standing()`): calculate once, feed `typed - computed` as extra initial values so SL's
	 * own ranking places the table, then put the initial values back to the adjustments and freeze (`_sl_frozen`).
	 * Unfreezing later gives computed + adjustments.
	 *
	 * @param int   $standing_id Standing ID.
	 * @param array $typed       [sl_team][field] = typed value.
	 * @param array $adjustments [sl_team][field] = adjustment (untyped cells only).
	 *
	 * @return string[] Notes.
	 */
	private function freeze_typed_standing( int $standing_id, array $typed, array $adjustments ): array {
		$standing = sports_leagues()->standing;
		$notes    = [];
		$keys     = array_flip( self::INITIAL_FIELDS );

		$standing->recalculate_standing( $standing_id );

		$computed = [];

		foreach ( (array) json_decode( (string) get_post_meta( $standing_id, '_sl_table_main', true ), true ) as $row ) {
			if ( isset( $row['team_id'] ) ) {
				$computed[ (int) $row['team_id'] ] = $row;
			}
		}

		$initial = $adjustments;

		foreach ( $typed as $team_id => $fields ) {
			if ( ! isset( $computed[ $team_id ] ) ) {
				$notes[] = 'typed_team_not_in_group';
				continue;
			}

			foreach ( $fields as $field => $value ) {
				// Adjustments never sit on a typed cell, so the computed value here is SL's own tally.
				$initial[ $team_id ][ $field ] = $value - (int) $computed[ $team_id ][ $keys[ $field ] ];
			}
		}

		$standing->save_table_initial( $standing_id, $initial );
		$standing->recalculate_standing( $standing_id );
		$standing->save_table_initial( $standing_id, $adjustments );

		update_post_meta( $standing_id, '_sl_frozen', 'yes' );

		$notes[] = 'frozen_typed';

		return $notes;
	}

	/*
	|--------------------------------------------------------------------------
	| Finish
	|--------------------------------------------------------------------------
	*/

	/**
	 * Season of the latest imported game: per pair the last game date, the season of the latest pair whose tournament
	 * was imported.
	 *
	 * @return int SL season ID, 0 = none.
	 */
	private function get_latest_season(): int {
		$pairs = $this->mapping->get_pair_plan()['pairs'];
		$last  = [];

		foreach ( $this->get_event_index()['team_pairs'] as $dates ) {
			foreach ( $dates as $pair_key => $date ) {
				$last[ $pair_key ] = max( $last[ $pair_key ] ?? '', $date );
			}
		}

		arsort( $last );

		foreach ( array_keys( $last ) as $pair_key ) {
			if ( ! isset( $pairs[ $pair_key ] ) || ! $this->get_sl_id( 'sl_tournament', 'comp:' . $pair_key ) ) {
				continue;
			}

			$season_id = $this->get_pair_terms( $pairs[ $pair_key ], false )[1];

			if ( $season_id ) {
				return $season_id;
			}
		}

		return 0;
	}

	/**
	 * The `finish` step: `active_season` = the season of the latest imported game, only when the site had none at run
	 * start (owner pick, 9c.4 review - a season created during the run sets it to the first one, `set_default_season()`);
	 * the ranking rules used go into the log for the report.
	 */
	private function write_finish(): void {
		$step   = 'finish';
		$source = 'active_season';

		$this->log['ranking'] = $this->mapping->get_ranking_rules();

		if ( empty( $this->log['active_season_unset'] ) ) {
			$this->log['active_season'] = 0;
			$this->log_item( $step, 'unchanged', $source, 'active_season_kept' );

			return;
		}

		$season_id = $this->get_latest_season();

		if ( ! $season_id ) {
			$this->log['active_season'] = 0;
			$this->log_item( $step, 'skipped', $source, 'no_season' );

			return;
		}

		$settings = get_option( 'sports_leagues_settings', [] );
		$settings = is_array( $settings ) ? $settings : [];

		$settings['active_season'] = $season_id;

		update_option( 'sports_leagues_settings', $settings, true );

		$this->log['active_season'] = $season_id;
		$this->log_item( $step, 'updated', $source, 'season:' . $season_id );
	}

	/**
	 * Run report for the wizard and the owner's migration kit (D10.9): per step the counts, skip reasons and note
	 * kinds (the part before `:`) with how many objects carry each; the active season set and the ranking rules used.
	 * Item detail stays in get_log().
	 *
	 * @return array {run_id, started, finished, options, active_season_unset: bool, active_season: int (0 = not set),
	 *               ranking: {rules, source, skipped}, steps: [step => {created, updated, unchanged, skipped, done, skip_reasons:
	 *               [reason => int], notes: [kind => int]}]}
	 */
	public function get_report(): array {
		$log   = $this->get_log();
		$steps = [];

		foreach ( self::STEPS as $step ) {
			$data  = $log['steps'][ $step ] ?? [];
			$notes = [];

			foreach ( $data['notes'] ?? [] as $object_notes ) {
				foreach ( array_unique( array_map( fn( $note ) => strtok( (string) $note, ':' ), (array) $object_notes ) ) as $kind ) {
					$notes[ $kind ] = ( $notes[ $kind ] ?? 0 ) + 1;
				}
			}

			ksort( $notes );

			$reasons = array_count_values( array_map( 'strval', $data['skipped'] ?? [] ) );

			ksort( $reasons );

			$steps[ $step ] = $this->get_step_counts( $step ) + [
				'done'         => ! empty( $data['finished'] ),
				'skip_reasons' => $reasons,
				'notes'        => $notes,
			];
		}

		return [
			'run_id'              => $log['run_id'] ?? '',
			'started'             => $log['started'] ?? '',
			'finished'            => $log['finished'] ?? '',
			'options'             => $log['options'] ?? $this->normalize_options( [] ),
			'active_season_unset' => ! empty( $log['active_season_unset'] ),
			'active_season'       => (int) ( $log['active_season'] ?? 0 ),
			'ranking'             => $log['ranking'] ?? [
				'rules'   => [],
				'source'  => '',
				'skipped' => [],
			],
			'steps'               => $steps,
		];
	}

	/**
	 * Why the import can't start on this SportsPress data (9c.6 pick 2): `fl` = football (soccer, Football Leagues'
	 * importer), `individual` = a player vs player sport; '' = it can.
	 *
	 * @return string ''|fl|individual
	 */
	public function get_sport_stop(): string {
		$route = $this->reader->get_sport()['route'];

		return 'sl' === $route ? '' : $route;
	}

	/**
	 * Skip reason labels: the part before `:` => label. `%s` takes the part after it (a refused save's error code).
	 * Ranking column reasons (get_report() `ranking.skipped`) and the stat plan's (`config` step, `stat:` objects) are
	 * here too. `status_*` reasons are composed - get_label() builds them.
	 *
	 * @return array reason => label
	 */
	public static function get_skip_labels(): array {
		return [
			'sp_wizard_placeholder'   => __( 'SportsPress Setup Wizard placeholder', 'sports-leagues' ),
			'sp_sample_data'          => __( 'SportsPress sample data (not included)', 'sports-leagues' ),
			'sl_trash'                => __( 'Its Sports Leagues copy is in the trash', 'sports-leagues' ),
			'insert_failed'           => __( 'WordPress refused to save it', 'sports-leagues' ),
			/* translators: %s: error code. */
			'config_refused'          => __( 'Sport Setup refused the values (%s)', 'sports-leagues' ),
			'filter'                  => __( 'Left out by a snippet', 'sports-leagues' ),
			'text'                    => __( 'Text values - Sports Leagues stats are numbers', 'sports-leagues' ),
			'format'                  => __( 'A stat format Sports Leagues has no match for', 'sports-leagues' ),
			'equation'                => __( 'An equation Sports Leagues can\'t calculate', 'sports-leagues' ),
			'equation_variable'       => __( 'Its equation uses a value Sports Leagues doesn\'t have', 'sports-leagues' ),
			'same_as_sum'             => __( 'The same as the season sum of the game stat', 'sports-leagues' ),
			'team_not_imported'       => __( 'Its team wasn\'t imported', 'sports-leagues' ),
			'parent_not_imported'     => __( 'Its parent team wasn\'t imported', 'sports-leagues' ),
			'player_mode'             => __( 'Player vs player event', 'sports-leagues' ),
			'too_many_teams'          => __( 'More than two teams', 'sports-leagues' ),
			'team_deleted'            => __( 'One team was deleted in SportsPress', 'sports-leagues' ),
			'no_two_teams'            => __( 'Not two different teams', 'sports-leagues' ),
			'no_pair'                 => __( 'No league or season', 'sports-leagues' ),
			'orphan_events_off'       => __( 'No league or season, and the catch-all tournament was off', 'sports-leagues' ),
			'league_not_imported'     => __( 'Its league wasn\'t imported', 'sports-leagues' ),
			'season_not_imported'     => __( 'Its season wasn\'t imported', 'sports-leagues' ),
			'no_games'                => __( 'No games to import', 'sports-leagues' ),
			'tournament_not_imported' => __( 'Its tournament wasn\'t imported (or is in the trash)', 'sports-leagues' ),
			/* translators: %s: error code. */
			'save_failed'             => __( 'Sports Leagues refused the game (%s)', 'sports-leagues' ),
			'game_not_imported'       => __( 'Its game wasn\'t imported', 'sports-leagues' ),
			'teams_changed'           => __( 'The game\'s teams were changed in Sports Leagues', 'sports-leagues' ),
			'no_players_imported'     => __( 'None of its players were imported', 'sports-leagues' ),
			'stage_not_imported'      => __( 'Its tournament stage wasn\'t imported', 'sports-leagues' ),
			'stage_trashed'           => __( 'Its tournament stage is in the trash', 'sports-leagues' ),
			'stage_has_no_group'      => __( 'Its tournament stage has no group', 'sports-leagues' ),
			'sl_standing_exists'      => __( 'The stage already has a standing made in Sports Leagues', 'sports-leagues' ),
			/* translators: %s: error code. */
			'standing_refused'        => __( 'Sports Leagues refused the standing (%s)', 'sports-leagues' ),
			'no_season'               => __( 'No imported season', 'sports-leagues' ),
			'priority_taken'          => __( 'Another column has the same sort priority', 'sports-leagues' ),
			'ascending'               => __( 'Sorted low to high - Sports Leagues ranks high to low', 'sports-leagues' ),
			'no_sl_column'            => __( 'No Sports Leagues standing column for it', 'sports-leagues' ),
			/* translators: %s: standing column key. */
			'not_sortable'            => __( 'Sports Leagues can\'t rank by this column (%s)', 'sports-leagues' ),
		];
	}

	/**
	 * Note kind labels: the part before `:` => label. `%s` takes the part after it (a count, a key, a name list). The
	 * game mapping flags (`Sports_Leagues_SP_Mapping::get_flag_labels()`) are game notes too. `status_*` notes are
	 * composed - get_label() builds them.
	 *
	 * @return array kind => label
	 */
	public static function get_note_labels(): array {
		return array_merge(
			Sports_Leagues_SP_Mapping::get_flag_labels(),
			[
				/* translators: %s: Sport Setup key. */
				'written'                   => __( 'Sport Setup value set: %s', 'sports-leagues' ),
				/* translators: %s: Sport Setup key. */
				'kept'                      => __( 'Sport Setup value kept as the site has it: %s', 'sports-leagues' ),
				'flattened_child_term'      => __( 'A sub-league or sub-season, imported as a top-level one', 'sports-leagues' ),
				'venue_not_imported'        => __( 'Its venue wasn\'t imported', 'sports-leagues' ),
				'logo_missing'              => __( 'Logo file missing', 'sports-leagues' ),
				'short_name_not_imported'   => __( 'Short name not imported', 'sports-leagues' ),
				/* translators: %s: country code. */
				'unmapped_country'          => __( 'Unknown nationality code: %s', 'sports-leagues' ),
				'photo_missing'             => __( 'Photo file missing', 'sports-leagues' ),
				/* translators: %s: position names. */
				'position_not_mapped'       => __( 'Position not in Sport Setup: %s', 'sports-leagues' ),
				'current_team_not_imported' => __( 'Current team wasn\'t imported', 'sports-leagues' ),
				/* translators: %s: stage key. */
				'stage_trashed'             => __( 'A stage is in the trash: %s', 'sports-leagues' ),
				/* translators: %s: stage key. */
				'stage_moved'               => __( 'A stage was moved: %s', 'sports-leagues' ),
				/* translators: %s: stage key. */
				'stage_added'               => __( 'Stage added: %s', 'sports-leagues' ),
				'groups_kept'               => __( 'Groups kept as Sports Leagues has them', 'sports-leagues' ),
				/* translators: %s: number of teams. */
				'teams_added'               => __( 'Teams added: %s', 'sports-leagues' ),
				'team_not_in_group'         => __( 'A team isn\'t in the stage group', 'sports-leagues' ),
				'stage_has_no_group'        => __( 'The stage has no group', 'sports-leagues' ),
				'one_side_blank'            => __( 'One side of the result was blank', 'sports-leagues' ),
				'score_text'                => __( 'Score with text, the number was used', 'sports-leagues' ),
				'outcome_mismatch'          => __( 'SportsPress outcome contradicts the score', 'sports-leagues' ),
				'outcome_no_score'          => __( 'Outcome without a score', 'sports-leagues' ),
				/* translators: %s: number of officials. */
				'officials_not_imported'    => __( 'Officials not imported: %s', 'sports-leagues' ),
				'video_not_imported'        => __( 'Video not on YouTube, Vimeo or this site', 'sports-leagues' ),
				'kept_sl_played'            => __( 'Already played in Sports Leagues - kept as it is', 'sports-leagues' ),
				'kept_sl_players'           => __( 'Lineups or player stats entered in Sports Leagues - kept', 'sports-leagues' ),
				/* translators: %s: number of players. */
				'players_deleted'           => __( 'Deleted players left out: %s', 'sports-leagues' ),
				/* translators: %s: number of players. */
				'player_both_teams'         => __( 'Players listed under both teams: %s', 'sports-leagues' ),
				/* translators: %s: number of players. */
				'players_no_team'           => __( 'Players listed with no team: %s', 'sports-leagues' ),
				/* translators: %s: number of players. */
				'players_stray'             => __( 'Players listed for a team not in the game: %s', 'sports-leagues' ),
				'negative_value'            => __( 'A negative player stat left out', 'sports-leagues' ),
				'minutes_differ'            => __( 'Stat number and minutes disagree - the larger was used', 'sports-leagues' ),
				'groups_not_mapped'         => __( 'No lineup groups in Sport Setup - one list per team', 'sports-leagues' ),
				/* translators: %s: number of players. */
				'player_not_imported'       => __( 'Players not imported: %s', 'sports-leagues' ),
				/* translators: %s: number of players. */
				'positions_not_imported'    => __( 'Game positions not imported: %s', 'sports-leagues' ),
				/* translators: %s: number of substitutions. */
				'sub_pairs_not_imported'    => __( 'Substitutions not imported: %s', 'sports-leagues' ),
				/* translators: %s: stat keys. */
				'stat_not_imported'         => __( 'Stats with no Sports Leagues column: %s', 'sports-leagues' ),
				/* translators: %s: stat keys. */
				'time_not_imported'         => __( 'Time values that aren\'t a time: %s', 'sports-leagues' ),
				/* translators: %s: stat keys. */
				'value_not_a_number'        => __( 'Values that aren\'t a number: %s', 'sports-leagues' ),
				/* translators: %s: error code. */
				'roster_refused'            => __( 'Sports Leagues refused a roster row (%s)', 'sports-leagues' ),
				/* translators: %s: number of players. */
				'players_added'             => __( 'Players added to the roster: %s', 'sports-leagues' ),
				/* translators: %s: number of staff. */
				'staff_added'               => __( 'Staff added to the roster: %s', 'sports-leagues' ),
				/* translators: %s: number of people. */
				'no_season'                 => __( 'People with no season to list them in: %s', 'sports-leagues' ),
				/* translators: %s: SportsPress table ID. */
				'table'                     => __( 'From SportsPress table #%s', 'sports-leagues' ),
				/* translators: %s: column keys. */
				'custom_columns'            => __( 'Custom columns not imported: %s', 'sports-leagues' ),
				'date_range_ignored'        => __( 'The table\'s date range isn\'t used - every game counts', 'sports-leagues' ),
				'no_sp_table'               => __( 'No SportsPress table - calculated from the games', 'sports-leagues' ),
				'kept_frozen'               => __( 'Frozen in Sports Leagues - kept as it is', 'sports-leagues' ),
				/* translators: %s: number of games. */
				'games_not_counted'         => __( 'Games of teams outside the group, not counted: %s', 'sports-leagues' ),
				'typed_team_not_in_group'   => __( 'A typed row\'s team isn\'t in the group', 'sports-leagues' ),
				'frozen_typed'              => __( 'Hand-typed values kept - the standing is frozen', 'sports-leagues' ),
				/* translators: %s: SL season term ID. */
				'season'                    => __( 'Active season set (season #%s)', 'sports-leagues' ),
				'active_season_kept'        => __( 'Active season kept - the site already had one', 'sports-leagues' ),
			],
			// get_standing_cells(): `{typed|adjustments}_*` notes.
			[
				'typed_team_not_imported'         => __( 'A typed row\'s team wasn\'t imported', 'sports-leagues' ),
				'adjustments_team_not_imported'   => __( 'An adjusted team wasn\'t imported', 'sports-leagues' ),
				/* translators: %s: SportsPress column key. */
				'typed_column_not_imported'       => __( 'Typed values in a column Sports Leagues has no field for: %s', 'sports-leagues' ),
				/* translators: %s: SportsPress column key. */
				'adjustments_column_not_imported' => __( 'Adjustments in a column Sports Leagues has no field for: %s', 'sports-leagues' ),
				/* translators: %s: SportsPress column key. */
				'typed_not_a_number'              => __( 'Typed values that aren\'t a number: %s', 'sports-leagues' ),
			]
		);
	}

	/**
	 * Label of one logged skip reason or note: a comma list (sub-teams) = its labels joined, `status_*` composed,
	 * else the map entry for the part before `:` with the part after it in `%s`. '' = no label (a snippet's own
	 * reason) - show the key.
	 *
	 * @param string $key  Logged reason / note.
	 * @param string $type skip|note.
	 *
	 * @return string
	 */
	public static function get_label( string $key, string $type = 'skip' ): string {
		if ( str_contains( $key, ',' ) && ! str_contains( $key, ':' ) ) {
			$labels = array_map( fn( $part ) => self::get_label( $part, $type ), explode( ',', $key ) );

			return in_array( '', $labels, true ) ? '' : implode( '; ', $labels );
		}

		if ( preg_match( '/^status_([a-z0-9_-]+?)_(but_played|not_imported)$/', $key, $m ) && 'note' === $type ) {
			return 'but_played' === $m[2]
				/* translators: %s: SportsPress event status. */
				? sprintf( __( 'Has a result while SportsPress marks it "%s" - imported as played', 'sports-leagues' ), $m[1] )
				/* translators: %s: SportsPress event status. */
				: sprintf( __( 'SportsPress status "%s" has no Sports Leagues match - not imported', 'sports-leagues' ), $m[1] );
		}

		if ( preg_match( '/^status_([a-z0-9_-]+)$/', $key, $m ) && 'skip' === $type ) {
			/* translators: %s: WordPress post status. */
			return sprintf( __( 'Post status "%s" isn\'t imported', 'sports-leagues' ), $m[1] );
		}

		$parts  = explode( ':', $key, 2 );
		$labels = 'note' === $type ? self::get_note_labels() : self::get_skip_labels();
		$label  = $labels[ $parts[0] ] ?? '';

		return str_contains( $label, '%s' ) ? sprintf( $label, $parts[1] ?? '' ) : $label;
	}

	/**
	 * Sport Setup keys this site hasn't set, then the stat groups, game stats and season stats of the stat plan in one
	 * Stats save. Safe to run again (with new instances): set keys are kept, imported stats are found by `sp_source`.
	 *
	 * Positions go first: the Stats save keeps a custom group's roles only for positions that exist. A refused Stats save
	 * leaves the Sport Setup keys written (they don't depend on it) and writes no stats.
	 *
	 * @return array|WP_Error {config: {written: string[], kept: string[]}, positions: [term_id => SL position ID ('' =
	 *                        none)], stats: [sp_source => SL stat ID] (every imported stat, earlier runs included),
	 *                        created: string[] (sp_source of the stats added now), groups_created: string[],
	 *                        skipped: list of {source, title, reason}}
	 */
	public function write_config() {
		if ( null !== $this->config_result ) {
			return $this->config_result;
		}

		$this->config_result = $this->do_write_config();

		return $this->config_result;
	}

	/**
	 * See write_config().
	 *
	 * @return array|WP_Error
	 */
	private function do_write_config() {
		$player_stats = sports_leagues()->player_stats;
		$config       = sports_leagues()->config->fill_empty( $this->mapping->get_config_plan(), 'sportspress' );

		if ( is_wp_error( $config ) ) {
			return $config;
		}

		// The sport came from SportsPress, its lists too: no SL preset part loaded (Premium offers its `pro` part).
		if ( in_array( 'sport', $config['written'], true ) ) {
			Sports_Leagues_Config::set_preset_marker( (string) Sports_Leagues_Config::get_value( 'sport', '' ), false, false, 'sportspress' );
		}

		$plan    = $this->mapping->get_stat_plan();
		$stored  = $player_stats->get_stat_options();
		$posted  = [];
		$created = [];
		$groups  = [];

		foreach ( $plan['groups'] as $group ) {
			if ( 'new' === $group['status'] ) {
				$groups[] = (string) $group['id'];
			}
		}

		// The whole group list, only when a group is added (a Stats save re-checks every group it gets).
		if ( $groups ) {
			$posted['stat_groups'] = array_map( fn( $group ) => array_diff_key( $group, [ 'status' => true ] ), $plan['groups'] );
		}

		foreach ( [
			'columns_game'   => 'game',
			'columns_season' => 'season',
		] as $list => $plan_key ) {
			foreach ( $plan[ $plan_key ] as $row ) {
				if ( 'new' !== $row['status'] ) {
					continue;
				}

				$posted[ $list ]   = $posted[ $list ] ?? $stored[ $list ];
				$posted[ $list ][] = array_merge(
					$row['stat'],
					[
						'id'        => $row['ref'],
						'sp_source' => $row['source'],
					]
				);

				$created[] = $row['source'];
			}
		}

		if ( $posted ) {
			$clean = $player_stats->sanitize_stat_options( $posted );

			if ( is_wp_error( $clean ) ) {
				return $clean;
			}

			$player_stats->save_stat_options( $clean );
		}

		$stats = [];

		foreach ( [ 'columns_game', 'columns_season' ] as $list ) {
			foreach ( $player_stats->get_stat_options()[ $list ] as $stat ) {
				if ( '' !== (string) ( $stat['sp_source'] ?? '' ) ) {
					$stats[ (string) $stat['sp_source'] ] = absint( $stat['id'] ?? 0 );
				}
			}
		}

		return [
			'config'         => $config,
			'positions'      => array_map( fn( $position ) => $position['sl'], $this->mapping->get_position_map()['terms'] ),
			'stats'          => $stats,
			'created'        => $created,
			'groups_created' => $groups,
			'skipped'        => $plan['skipped'],
		];
	}
}
