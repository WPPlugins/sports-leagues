<?php
/**
 * Sports Leagues :: SportsPress reader.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

/**
 * Reads raw SportsPress data (posts, postmeta, terms, term options) for the SportsPress importer.
 *
 * Read-only: no writes, never calls SportsPress functions, works with SportsPress inactive (its uninstall
 * deletes every `sportspress_%` option, data stays). Raw SQL with explicit columns, events read in ID-range
 * batches. Serialized meta goes through `unserialize( $v, [ 'allowed_classes' => false ] )` only.
 *
 * Ported from Football Leagues' `AnWPFL_SP_Reader` (FL 0.19.1). SL-only: sport detection (`get_sport()`), event mode
 * (`sp_mode`), events with more than two teams, the equation parser (`parse_equation()`, `get_points_rule()`), positions
 * matched against the site's `position` config; per-player data is always counted (all free, D10.1).
 *
 * Plan: `.docs/plans/2026-11-sl-sportspress-import/PLAN.md` (9c.2b).
 */
class Sports_Leagues_SP_Reader {

	/**
	 * Events per batch.
	 *
	 * @var int
	 */
	const BATCH = 2000;

	/**
	 * Example IDs kept per report flag.
	 *
	 * @var int
	 */
	const EXAMPLES = 20;

	/**
	 * Outcome with no condition: played games that must carry it before its meaning is inferred (Q15).
	 *
	 * @var int
	 */
	const OUTCOME_INFER_MIN = 5;

	/**
	 * Outcome with no condition: share of its games that must agree on win / draw / loss (Q15).
	 *
	 * @var float
	 */
	const OUTCOME_INFER_SHARE = 0.9;

	/**
	 * Content post types counted in the inventory.
	 *
	 * @var array
	 */
	const POST_TYPES = [ 'sp_event', 'sp_team', 'sp_player', 'sp_staff', 'sp_official', 'sp_table', 'sp_list', 'sp_calendar', 'sp_sponsor' ];

	/**
	 * Configuration post types (site-defined results, outcomes, columns, statistics).
	 *
	 * @var array
	 */
	const CONFIG_TYPES = [ 'sp_result', 'sp_outcome', 'sp_performance', 'sp_column', 'sp_statistic', 'sp_metric' ];

	/**
	 * SportsPress taxonomies.
	 *
	 * @var array
	 */
	const TAXONOMIES = [ 'sp_league', 'sp_season', 'sp_venue', 'sp_position', 'sp_role', 'sp_duty' ];

	/**
	 * Display-only table column equations (SportsPress `sportspress_equation_presets`, `class-sp-league-table.php:693`).
	 * Not stats - SL renders its own form - so they never block a table import.
	 *
	 * @var array
	 */
	const DISPLAY_EQUATIONS = [ '$gamesback', '$streak', '$form', '$last5', '$last10', '$homerecord', '$awayrecord' ];

	/**
	 * Keys inside an `sp_players` row that are not statistics.
	 *
	 * @var array
	 */
	const NON_STAT_KEYS = [ 'number', 'position', 'status', 'sub' ];

	/**
	 * Event meta keys read per batch.
	 *
	 * @var array
	 */
	const EVENT_META_KEYS = [ 'sp_team', 'sp_results', 'sp_status', 'sp_format', 'sp_day', 'sp_player', 'sp_players', 'sp_video', 'sp_officials', 'sp_mode' ];

	/**
	 * Per-instance memo (post ID maps, config, terms).
	 *
	 * @var array
	 */
	private $memo = [];

	/*
	|--------------------------------------------------------------------------
	| Helpers
	|--------------------------------------------------------------------------
	*/

	/**
	 * Whether the site holds SportsPress events (any post status).
	 *
	 * @return bool
	 */
	public function has_data(): bool {
		global $wpdb;

		return (bool) $wpdb->get_var( "SELECT ID FROM $wpdb->posts WHERE post_type = 'sp_event' LIMIT 1" );
	}

	/**
	 * Unserialize a meta value safely - never instantiates an object.
	 *
	 * @param mixed $value Raw meta value.
	 *
	 * @return mixed Plain value; null for corrupt data or data holding an object.
	 */
	public static function safe_unserialize( $value ) {
		if ( ! is_string( $value ) || ! is_serialized( $value ) ) {
			return $value;
		}

		// phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.serialize_unserialize, WordPress.PHP.NoSilencedErrors.Discouraged
		$data = @unserialize( trim( $value ), [ 'allowed_classes' => false ] );

		if ( false === $data && 'b:0;' !== trim( $value ) ) {
			return null;
		}

		return self::holds_object( $data ) ? null : $data;
	}

	/**
	 * Whether a value is or contains an object.
	 *
	 * @param mixed $value Value.
	 *
	 * @return bool
	 */
	private static function holds_object( $value ): bool {
		if ( is_object( $value ) ) {
			return true;
		}

		if ( is_array( $value ) ) {
			foreach ( $value as $item ) {
				if ( self::holds_object( $item ) ) {
					return true;
				}
			}
		}

		return false;
	}

	/**
	 * Parse a free-text SportsPress score.
	 *
	 * Goals are free text on real sites (`0(K)`, `5 (K)` forfeits, `2 (pen 3:2)`): the leading integer is the
	 * score, anything else is flagged. Blank = unplayed (an int cast would fake a 0).
	 *
	 * @param mixed $raw Raw value.
	 *
	 * @return array {raw: string, value: int|null, blank: bool, text: bool}
	 */
	public static function parse_score( $raw ): array {
		$raw = is_scalar( $raw ) ? trim( (string) $raw ) : '';

		if ( '' === $raw ) {
			return [
				'raw'   => '',
				'value' => null,
				'blank' => true,
				'text'  => false,
			];
		}

		$value = preg_match( '/^-?\d+/', $raw, $m ) ? (int) $m[0] : null;

		return [
			'raw'   => $raw,
			'value' => $value,
			'blank' => false,
			'text'  => null === $value || (string) $value !== $raw,
		];
	}

	/**
	 * Parse a per-player performance value from `sp_players`.
	 *
	 * Counts are free text after an admin save (`sanitize_text_field`): a plain number (`2`), the rendered form with
	 * minutes (`1 (82')`, `4 (68', 70', 72')` - copied from the REST output) or minutes only (`(66')`). A blank count
	 * with minutes = one event per minute. Negative numbers (keepers' goals conceded typed as negative goals) are
	 * flagged, never counted.
	 *
	 * @param mixed $raw Raw value.
	 *
	 * @return array {raw: string, count: int|null (null = blank or not a number), minutes: array, negative: bool}
	 */
	public static function parse_stat_value( $raw ): array {
		$raw = is_scalar( $raw ) ? trim( (string) $raw ) : '';
		$out = [
			'raw'      => $raw,
			'count'    => null,
			'minutes'  => [],
			'negative' => false,
		];

		if ( '' === $raw || ! preg_match( '/^(-?\d+)?\s*(?:\((.*)\))?$/s', $raw, $m ) || ( '' === ( $m[1] ?? '' ) && ! isset( $m[2] ) ) ) {
			return $out;
		}

		if ( '' !== $m[1] ) {
			$out['count'] = (int) $m[1];
		}

		if ( null !== $out['count'] && $out['count'] < 0 ) {
			$out['negative'] = true;
			$out['count']    = 0;

			return $out;
		}

		foreach ( isset( $m[2] ) ? explode( ',', $m[2] ) : [] as $minute ) {
			$minute = self::parse_minute( $minute );

			if ( $minute ) {
				$out['minutes'][] = $minute;
			}
		}

		if ( null === $out['count'] ) {
			$out['count'] = count( $out['minutes'] );
		}

		return $out;
	}

	/**
	 * Parse one minute (`82`, `82'`, `45+2'`, `90 + 3`).
	 *
	 * @param mixed $raw Raw minute.
	 *
	 * @return array {minute: int, add: int}; [] when blank or not a minute.
	 */
	public static function parse_minute( $raw ): array {
		$raw = is_scalar( $raw ) ? trim( str_replace( [ "'", '’', '"', '′' ], '', (string) $raw ) ) : '';

		if ( ! preg_match( '/^(\d{1,3})(?:\s*\+\s*(\d{1,2}))?$/', $raw, $m ) || ! (int) $m[1] ) {
			return [];
		}

		return [
			'minute' => (int) $m[1],
			'add'    => (int) ( $m[2] ?? 0 ),
		];
	}

	/**
	 * `sp_video` URL => SL game video fields (`video_source` / `video_id` / `video_media_url`, `save_game_data()`).
	 *
	 * SL plays YouTube / Vimeo by ID and media-library files by URL (`templates/game/game-video.php`). Any other
	 * host = `source` '' (not importable).
	 *
	 * @param string $url Video URL.
	 *
	 * @return array {source: ''|'youtube'|'vimeo'|'site', id: string, url: string}
	 */
	public static function parse_video( string $url ): array {
		$url = trim( $url );
		$out = [
			'source' => '',
			'id'     => '',
			'url'    => $url,
		];

		if ( '' === $url ) {
			return $out;
		}

		if ( preg_match( '~(?:youtube(?:-nocookie)?\.com/(?:watch\?(?:.*&)?v=|embed/|shorts/|live/|v/)|youtu\.be/)([A-Za-z0-9_-]{11})~', $url, $m ) ) {
			$out['source'] = 'youtube';
			$out['id']     = $m[1];
		} elseif ( preg_match( '~vimeo\.com/(?:video/|channels/[^/]+/|groups/[^/]+/videos/)?(\d+)~', $url, $m ) ) {
			$out['source'] = 'vimeo';
			$out['id']     = $m[1];
		} else {
			$uploads = wp_get_upload_dir()['baseurl'];

			if ( $uploads && str_starts_with( preg_replace( '~^https?:~', '', $url ), preg_replace( '~^https?:~', '', $uploads ) ) ) {
				$out['source'] = 'site';
			}
		}

		return $out;
	}

	/**
	 * Post ID => post status for one post type (all statuses).
	 *
	 * @param string $post_type Post type.
	 *
	 * @return array
	 */
	private function get_post_ids( string $post_type ): array {
		if ( isset( $this->memo[ 'ids_' . $post_type ] ) ) {
			return $this->memo[ 'ids_' . $post_type ];
		}

		global $wpdb;

		$rows = $wpdb->get_results( $wpdb->prepare( "SELECT ID, post_status FROM $wpdb->posts WHERE post_type = %s", $post_type ), ARRAY_A );

		$this->memo[ 'ids_' . $post_type ] = array_column( $rows, 'post_status', 'ID' );

		return $this->memo[ 'ids_' . $post_type ];
	}

	/**
	 * Posts of one type with title + slug + parent.
	 *
	 * @param string $post_type Post type.
	 *
	 * @return array ID => row.
	 */
	private function get_posts_rows( string $post_type ): array {
		global $wpdb;

		$rows = $wpdb->get_results(
			$wpdb->prepare( "SELECT ID, post_status, post_date, post_title, post_name, post_parent, menu_order FROM $wpdb->posts WHERE post_type = %s ORDER BY ID", $post_type ),
			ARRAY_A
		);

		return array_column( $rows, null, 'ID' );
	}

	/**
	 * Meta values for posts, grouped by post and key, in `meta_id` order.
	 *
	 * @param array $ids  Post IDs.
	 * @param array $keys Meta keys.
	 *
	 * @return array [post_id][meta_key][] = raw value.
	 */
	private function get_meta( array $ids, array $keys ): array {
		$ids = array_values( array_filter( array_map( 'absint', $ids ) ) );

		if ( empty( $ids ) || empty( $keys ) ) {
			return [];
		}

		global $wpdb;

		$out = [];

		foreach ( array_chunk( $ids, self::BATCH ) as $chunk ) {
			$id_ph  = implode( ',', array_fill( 0, count( $chunk ), '%d' ) );
			$key_ph = implode( ',', array_fill( 0, count( $keys ), '%s' ) );

			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
			$rows = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT post_id, meta_key, meta_value FROM $wpdb->postmeta WHERE post_id IN ($id_ph) AND meta_key IN ($key_ph) ORDER BY meta_id", // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
					array_merge( $chunk, $keys )
				),
				ARRAY_A
			);

			foreach ( $rows as $row ) {
				$out[ (int) $row['post_id'] ][ $row['meta_key'] ][] = $row['meta_value'];
			}
		}

		return $out;
	}

	/**
	 * Term links for posts, by taxonomy, sorted by term ID.
	 *
	 * @param array $ids        Post IDs.
	 * @param array $taxonomies Taxonomies.
	 *
	 * @return array [object_id][taxonomy][] = term_id.
	 */
	private function get_term_links( array $ids, array $taxonomies ): array {
		$ids = array_values( array_filter( array_map( 'absint', $ids ) ) );

		if ( empty( $ids ) ) {
			return [];
		}

		global $wpdb;

		$out = [];

		foreach ( array_chunk( $ids, self::BATCH ) as $chunk ) {
			$id_ph  = implode( ',', array_fill( 0, count( $chunk ), '%d' ) );
			$tax_ph = implode( ',', array_fill( 0, count( $taxonomies ), '%s' ) );

			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
			$rows = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT tr.object_id, tt.taxonomy, tt.term_id FROM $wpdb->term_relationships tr INNER JOIN $wpdb->term_taxonomy tt ON tt.term_taxonomy_id = tr.term_taxonomy_id WHERE tr.object_id IN ($id_ph) AND tt.taxonomy IN ($tax_ph) ORDER BY tt.term_id", // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
					array_merge( $chunk, $taxonomies )
				),
				ARRAY_A
			);

			foreach ( $rows as $row ) {
				$out[ (int) $row['object_id'] ][ $row['taxonomy'] ][] = (int) $row['term_id'];
			}
		}

		return $out;
	}

	/**
	 * SportsPress placeholder markers: `_sp_sample = 1` (its sample data importer, `class-sp-admin-sample-data.php`,
	 * and the Setup Wizard's sample calendar / table / list) and `_sp_first = 1` (the Setup Wizard's draft
	 * "Team A vs Team B" event, `class-sp-admin-setup-wizard.php:843`).
	 *
	 * @return array post_id => 'first'|'sample' ('first' wins when both are set).
	 */
	public function get_markers(): array {
		if ( isset( $this->memo['markers'] ) ) {
			return $this->memo['markers'];
		}

		global $wpdb;

		$rows = $wpdb->get_results(
			"SELECT post_id, meta_key FROM $wpdb->postmeta WHERE meta_key IN ('_sp_sample', '_sp_first') AND meta_value = '1' ORDER BY meta_id",
			ARRAY_A
		);

		$markers = [];

		foreach ( $rows as $row ) {
			$post_id = (int) $row['post_id'];

			if ( '_sp_first' === $row['meta_key'] || ! isset( $markers[ $post_id ] ) ) {
				$markers[ $post_id ] = '_sp_first' === $row['meta_key'] ? 'first' : 'sample';
			}
		}

		$this->memo['markers'] = $markers;

		return $markers;
	}

	/**
	 * Whether any event lists players (an `sp_players` box score or an `sp_player` lineup ID) - one query, for the
	 * Sport Setup lineup groups the import offers (9c.5a).
	 *
	 * @return bool
	 */
	public function has_event_players(): bool {
		if ( isset( $this->memo['has_event_players'] ) ) {
			return $this->memo['has_event_players'];
		}

		global $wpdb;

		$found = $wpdb->get_var(
			"SELECT pm.meta_id FROM $wpdb->postmeta pm INNER JOIN $wpdb->posts p ON p.ID = pm.post_id AND p.post_type = 'sp_event'
			WHERE pm.meta_key IN ('sp_players', 'sp_player') AND pm.meta_value NOT IN ('', '0', 'a:0:{}') LIMIT 1"
		);

		$this->memo['has_event_players'] = null !== $found;

		return $this->memo['has_event_players'];
	}

	/**
	 * Whether the SportsPress Birthdays module shows the post date as a birthday.
	 *
	 * SportsPress has no birth date field: with `sportspress_{player|staff}_show_birthday = yes` the post date is the
	 * birthday (`modules/sportspress-birthdays.php:173`). Its uninstall deletes the options.
	 *
	 * @return array {player: ?bool, staff: ?bool} - null = option missing.
	 */
	public function get_birthday_options(): array {
		global $wpdb;

		$rows = $wpdb->get_results(
			"SELECT option_name, option_value FROM $wpdb->options WHERE option_name IN ('sportspress_player_show_birthday', 'sportspress_staff_show_birthday')",
			ARRAY_A
		);

		$values = array_column( $rows, 'option_value', 'option_name' );
		$out    = [];

		foreach ( [ 'player', 'staff' ] as $kind ) {
			$value        = $values[ 'sportspress_' . $kind . '_show_birthday' ] ?? null;
			$out[ $kind ] = null === $value ? null : 'yes' === $value;
		}

		return $out;
	}

	/**
	 * Decoded single meta value (first row).
	 *
	 * @param array  $meta Meta of one post ([key][] = raw).
	 * @param string $key  Meta key.
	 *
	 * @return mixed|null
	 */
	private function meta_first( array $meta, string $key ) {
		return isset( $meta[ $key ][0] ) ? self::safe_unserialize( $meta[ $key ][0] ) : null;
	}

	/**
	 * Integer meta rows (multi-row keys such as `sp_team`, `sp_player`).
	 *
	 * @param array  $meta Meta of one post.
	 * @param string $key  Meta key.
	 *
	 * @return int[]
	 */
	private function meta_ints( array $meta, string $key ): array {
		return array_map( 'intval', $meta[ $key ] ?? [] );
	}

	/*
	|--------------------------------------------------------------------------
	| Inventory + config
	|--------------------------------------------------------------------------
	*/

	/**
	 * Primary result key - the result whose value is the score.
	 *
	 * `sportspress_primary_result` when the option still exists, else the `sp_result` with the highest
	 * `menu_order` (SportsPress `sp_get_main_result_option()` fallback), else `goals`.
	 *
	 * @return string
	 */
	public function get_primary_result_key(): string {
		if ( isset( $this->memo['primary_result'] ) ) {
			return $this->memo['primary_result'];
		}

		global $wpdb;

		$key = (string) $wpdb->get_var( "SELECT option_value FROM $wpdb->options WHERE option_name = 'sportspress_primary_result'" );

		if ( '' === $key ) {
			$key = (string) $wpdb->get_var( "SELECT post_name FROM $wpdb->posts WHERE post_type = 'sp_result' AND post_status = 'publish' ORDER BY menu_order DESC, ID DESC LIMIT 1" );
		}

		$this->memo['primary_result'] = '' === $key ? 'goals' : $key;

		return $this->memo['primary_result'];
	}

	/**
	 * Site-defined configuration: results, outcomes (with `sp_condition`), columns (with equations), statistics.
	 *
	 * `priority` = a table column's sort priority (`sp_priority`, 1 = first; 0 = none) and `sort` its direction (`sp_order`,
	 * SportsPress default DESC), for the standing's ranking rules.
	 *
	 * @return array [post_type][slug] = {id, title, order, equation, condition, priority, sort}
	 */
	public function get_config(): array {
		if ( isset( $this->memo['config'] ) ) {
			return $this->memo['config'];
		}

		$config = array_fill_keys( self::CONFIG_TYPES, [] );

		foreach ( self::CONFIG_TYPES as $type ) {
			$rows = $this->get_posts_rows( $type );
			$meta = $this->get_meta( array_keys( $rows ), [ 'sp_equation', 'sp_condition', 'sp_priority', 'sp_order' ] );

			foreach ( $rows as $id => $row ) {
				if ( 'publish' !== $row['post_status'] ) {
					continue;
				}

				$config[ $type ][ $row['post_name'] ] = [
					'id'        => (int) $id,
					'title'     => wp_specialchars_decode( $row['post_title'], ENT_QUOTES ),
					'order'     => (int) $row['menu_order'],
					'equation'  => isset( $meta[ $id ]['sp_equation'][0] ) ? trim( $meta[ $id ]['sp_equation'][0] ) : '',
					'condition' => $meta[ $id ]['sp_condition'][0] ?? '',
					'priority'  => absint( $meta[ $id ]['sp_priority'][0] ?? 0 ),
					'sort'      => 'ASC' === strtoupper( trim( (string) ( $meta[ $id ]['sp_order'][0] ?? '' ) ) ) ? 'ASC' : 'DESC',
				];
			}
		}

		$this->memo['config'] = $config;

		return $config;
	}

	/**
	 * Outcome slug => condition (`>` win, `=` draw, `<` loss). Outcome slugs are site-defined (`ganado`).
	 *
	 * Stored conditions first; an outcome saved with none ("—") gets the one its games show (Q15).
	 *
	 * @return array
	 */
	public function get_outcome_conditions(): array {
		if ( isset( $this->memo['outcome_conditions'] ) ) {
			return $this->memo['outcome_conditions'];
		}

		$stored   = $this->get_stored_outcome_conditions();
		$inferred = $this->get_inferred_outcome_conditions();

		/**
		 * Outcome slug => condition (`>` / `=` / `<`) the importer reads SportsPress outcomes with.
		 *
		 * @param array $conditions Stored conditions + inferred ones.
		 * @param array $stored     Stored conditions (slug => '' when saved with none).
		 * @param array $inferred   Inferred conditions of the outcomes saved with none ('' = unclear).
		 */
		$conditions = apply_filters( 'sports-leagues/sp_import/outcome_conditions', array_filter( $stored ) + array_filter( $inferred ), $stored, $inferred );

		$this->memo['outcome_conditions'] = is_array( $conditions ) ? array_filter( $conditions, 'is_string' ) : [];

		return $this->memo['outcome_conditions'];
	}

	/**
	 * Stored outcome conditions. SportsPress saves them through `sanitize_text_field()`, so an admin-saved loss
	 * outcome holds `&lt;`; "—" is saved as `0`.
	 *
	 * @return array slug => condition ('' = none)
	 */
	private function get_stored_outcome_conditions(): array {
		$conditions = [];

		foreach ( $this->get_config()['sp_outcome'] as $slug => $outcome ) {
			$condition = trim( wp_specialchars_decode( (string) $outcome['condition'], ENT_QUOTES ) );

			$conditions[ $slug ] = '0' === $condition ? '' : $condition;
		}

		return $conditions;
	}

	/**
	 * Conditions of the outcomes saved with none, read from the played games that carry them: the side scored more
	 * (`>`), the same (`=`) or less (`<`). Set only when OUTCOME_INFER_SHARE of at least OUTCOME_INFER_MIN games
	 * agree (SportsPress tallies tables by slug, so such an outcome still counts on the old site).
	 *
	 * @return array slug => condition ('' = unclear); [] when every outcome has a condition.
	 */
	public function get_inferred_outcome_conditions(): array {
		if ( isset( $this->memo['inferred_outcomes'] ) ) {
			return $this->memo['inferred_outcomes'];
		}

		$unknown = array_keys( array_filter( $this->get_stored_outcome_conditions(), fn( $condition ) => '' === $condition ) );

		$this->memo['inferred_outcomes'] = [];

		if ( ! $unknown ) {
			return [];
		}

		global $wpdb;

		$primary = $this->get_primary_result_key();
		$tally   = array_fill_keys( $unknown, [] );
		$after   = 0;

		do {
			$rows = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT pm.meta_id, pm.meta_value FROM $wpdb->postmeta pm INNER JOIN $wpdb->posts p ON p.ID = pm.post_id WHERE pm.meta_key = 'sp_results' AND p.post_type = 'sp_event' AND pm.meta_id > %d ORDER BY pm.meta_id LIMIT %d",
					$after,
					self::BATCH
				),
				ARRAY_A
			);

			foreach ( $rows as $row ) {
				$after   = (int) $row['meta_id'];
				$results = self::safe_unserialize( $row['meta_value'] );
				$sides   = [];

				foreach ( is_array( $results ) ? $results : [] as $team_id => $side ) {
					if ( (int) $team_id > 0 && is_array( $side ) ) {
						$sides[] = $side;
					}
				}

				if ( 2 !== count( $sides ) ) {
					continue;
				}

				$score = [ self::parse_score( $sides[0][ $primary ] ?? '' )['value'], self::parse_score( $sides[1][ $primary ] ?? '' )['value'] ];

				if ( null === $score[0] || null === $score[1] ) {
					continue;
				}

				foreach ( [ 0, 1 ] as $i ) {
					$relation = [ 1 => '>', 0 => '=', -1 => '<' ][ $score[ $i ] <=> $score[ 1 - $i ] ];

					foreach ( array_unique( array_filter( (array) ( $sides[ $i ]['outcome'] ?? [] ), 'is_string' ) ) as $slug ) {
						if ( isset( $tally[ $slug ] ) ) {
							$tally[ $slug ][ $relation ] = ( $tally[ $slug ][ $relation ] ?? 0 ) + 1;
						}
					}
				}
			}
		} while ( count( $rows ) === self::BATCH );

		$inferred = [];

		foreach ( $tally as $slug => $counts ) {
			$total = array_sum( $counts );

			arsort( $counts );

			$inferred[ $slug ] = ( $total >= self::OUTCOME_INFER_MIN && reset( $counts ) / $total >= self::OUTCOME_INFER_SHARE ) ? (string) key( $counts ) : '';
		}

		$this->memo['inferred_outcomes'] = $inferred;

		return $inferred;
	}

	/**
	 * Outcome slug => its condition and its role in an SL standing.
	 *
	 * Outcomes are grouped by condition. A group holding both stored-condition outcomes and inferred ones (the hockey /
	 * volleyball presets ship `Overtime loss` / `Overtime win` with no condition) = stored ones `ft`, inferred ones
	 * `ov`. Any other group = every slug `all` (a site can keep `win` next to a localised `ganado`). Outcomes with no
	 * condition that couldn't be inferred are left out.
	 *
	 * `$fold_ov` = every slug `all`: the mapping step (`Sports_Leagues_SP_Mapping`) trusts an `ov` role only when the
	 * site has an OT or shootout result column with values (9c.3 review - polialmeria's `ganado` read as overtime).
	 *
	 * @param bool $fold_ov Fold `ft` / `ov` into `all`.
	 *
	 * @return array slug => {condition: '>'|'='|'<', role: all|ft|ov}
	 */
	public function get_outcome_roles( bool $fold_ov = false ): array {
		$memo_key = $fold_ov ? 'outcome_roles_folded' : 'outcome_roles';

		if ( isset( $this->memo[ $memo_key ] ) ) {
			return $this->memo[ $memo_key ];
		}

		$stored = array_filter( $this->get_stored_outcome_conditions() );
		$groups = [];

		foreach ( $this->get_outcome_conditions() as $slug => $condition ) {
			if ( in_array( $condition, [ '>', '=', '<' ], true ) ) {
				$groups[ $condition ][ $slug ] = isset( $stored[ $slug ] );
			}
		}

		$roles = [];

		foreach ( $groups as $condition => $slugs ) {
			$mixed = in_array( true, $slugs, true ) && in_array( false, $slugs, true );

			foreach ( $slugs as $slug => $is_stored ) {
				$roles[ $slug ] = [
					'condition' => $condition,
					'role'      => ( $mixed && ! $fold_ov ) ? ( $is_stored ? 'ft' : 'ov' ) : 'all',
				];
			}
		}

		$this->memo[ $memo_key ] = $roles;

		return $roles;
	}

	/**
	 * SL standing key of one outcome by its condition and role.
	 *
	 * @param array $role get_outcome_roles() row.
	 *
	 * @return string
	 */
	private static function outcome_key( array $role ): string {
		if ( '=' === $role['condition'] ) {
			return 'draw';
		}

		return ( 'all' === $role['role'] ? 'all' : $role['role'] ) . ( '>' === $role['condition'] ? '_win' : '_loss' );
	}

	/**
	 * Linear sum of variables (`$win*2+$overtimeloss`, `$goalsfor-$goalsagainst`, `2*$win`) => variable => coefficient.
	 *
	 * @param string $equation Normalized equation (no whitespace).
	 *
	 * @return array|null null when it isn't a plain linear sum.
	 */
	private static function parse_linear( string $equation ): ?array {
		$terms  = [];
		$offset = 0;
		$length = strlen( $equation );

		while ( $offset < $length ) {
			if ( ! preg_match( '/\G([+-]?)(?:(\d+(?:\.\d+)?)\*)?\$([a-z0-9_]+)(?:\*(\d+(?:\.\d+)?))?/', $equation, $m, 0, $offset ) ) {
				return null;
			}

			// A second term needs its sign (`$a$b` isn't a sum).
			if ( $offset > 0 && '' === $m[1] ) {
				return null;
			}

			$coefficient = ( '-' === $m[1] ? -1 : 1 ) * ( '' !== $m[2] ? (float) $m[2] : 1 ) * ( '' !== ( $m[4] ?? '' ) ? (float) $m[4] : 1 );

			$terms[ $m[3] ] = ( $terms[ $m[3] ] ?? 0 ) + $coefficient;
			$offset        += strlen( $m[0] );
		}

		return $terms ? $terms : null;
	}

	/**
	 * One SportsPress table equation, read for SL.
	 *
	 * SportsPress variables (`class-sp-league-table.php`): `$eventsplayed` (games with an outcome), `$<result>for` /
	 * `$<result>against` per result column, `$<outcome>` per outcome. Read:
	 *   - `key`     - an SL standing column: `$eventsplayed` = played, primary result for / against / for - against =
	 *                 sf / sa / sd, a single outcome = its outcome_key(), `$<win>/$eventsplayed` (`*100` too) = ratio
	 *                 when that win outcome is `all` (SL's ratio counts every win; a regulation-only share = display);
	 *   - `points`  - any other sum of outcomes (`$win*2+$overtimeloss`), `terms` = slug => coefficient, `unresolved` =
	 *                 its outcomes with no condition;
	 *   - `display` - SportsPress's display presets (DISPLAY_EQUATIONS) and other per-game averages
	 *                 (`$pointsfor/$eventsplayed`) - SL has no column for them (owner, 9c.2b);
	 *   - `custom`  - anything else (other result columns, `_home` / `_away` splits, products, unknown variables).
	 *
	 * @param string $equation Equation as stored.
	 *
	 * @return array {kind: key|points|display|custom, key: string, terms: array, unresolved: string[]}
	 */
	public function parse_equation( string $equation ): array {
		$out = [
			'kind'       => 'custom',
			'key'        => '',
			'terms'      => [],
			'unresolved' => [],
		];

		$equation = self::normalize_equation( $equation );

		if ( '' === $equation ) {
			return $out;
		}

		if ( in_array( $equation, self::DISPLAY_EQUATIONS, true ) ) {
			$out['kind'] = 'display';

			return $out;
		}

		$per_game = false;

		if ( preg_match( '/^\((.+)\)\/\$eventsplayed(?:\*100)?$/', $equation, $m ) || preg_match( '/^(\$[a-z0-9_]+)\/\$eventsplayed(?:\*100)?$/', $equation, $m ) ) {
			$per_game = true;
			$equation = $m[1];
		}

		$terms = self::parse_linear( $equation );

		if ( null === $terms ) {
			return $out;
		}

		$primary  = $this->get_primary_result_key();
		$roles    = $this->get_outcome_roles();
		$outcomes = $this->get_config()['sp_outcome'];
		$vars     = [];

		foreach ( $terms as $name => $coefficient ) {
			if ( 'eventsplayed' === $name ) {
				$vars['played'] = $coefficient;
			} elseif ( $primary . 'for' === $name ) {
				$vars['sf'] = $coefficient;
			} elseif ( $primary . 'against' === $name ) {
				$vars['sa'] = $coefficient;
			} elseif ( isset( $roles[ $name ] ) || isset( $outcomes[ $name ] ) ) {
				$vars[ 'outcome:' . $name ] = $coefficient;
			} else {
				return $out;
			}
		}

		$outcome_terms = [];

		foreach ( $vars as $var => $coefficient ) {
			if ( str_starts_with( $var, 'outcome:' ) ) {
				$outcome_terms[ substr( $var, 8 ) ] = $coefficient;
			}
		}

		$single = 1 === count( $outcome_terms ) && count( $vars ) === 1 && 1.0 === (float) reset( $outcome_terms ) ? (string) key( $outcome_terms ) : '';

		if ( $per_game ) {
			if ( '' !== $single && isset( $roles[ $single ] ) && '>' === $roles[ $single ]['condition'] && 'all' === $roles[ $single ]['role'] ) {
				$out['kind'] = 'key';
				$out['key']  = 'ratio';
			} else {
				$out['kind'] = 'display';
			}

			return $out;
		}

		$plain = array_map( 'floatval', $vars );

		if ( [ 'played' => 1.0 ] === $plain ) {
			$out['key'] = 'played';
		} elseif ( [ 'sf' => 1.0 ] === $plain ) {
			$out['key'] = 'sf';
		} elseif ( [ 'sa' => 1.0 ] === $plain ) {
			$out['key'] = 'sa';
		} elseif ( [ 'sf' => 1.0, 'sa' => -1.0 ] === $plain ) {
			$out['key'] = 'sd';
		} elseif ( '' !== $single && isset( $roles[ $single ] ) ) {
			$out['key'] = self::outcome_key( $roles[ $single ] );
		} elseif ( $outcome_terms && count( $outcome_terms ) === count( $vars ) && '' === $single ) {
			$out['kind']       = 'points';
			$out['key']        = 'pts';
			$out['terms']      = $outcome_terms;
			$out['unresolved'] = array_values( array_diff( array_keys( $outcome_terms ), array_keys( $roles ) ) );

			return $out;
		} else {
			return $out;
		}

		$out['kind'] = 'key';

		return $out;
	}

	/**
	 * Every table column's parse_equation() result.
	 *
	 * @return array column slug => parse_equation() row
	 */
	public function get_column_equations(): array {
		if ( isset( $this->memo['column_equations'] ) ) {
			return $this->memo['column_equations'];
		}

		$out = [];

		foreach ( $this->get_config()['sp_column'] as $slug => $column ) {
			$out[ $slug ] = $this->parse_equation( $column['equation'] );
		}

		$this->memo['column_equations'] = $out;

		return $out;
	}

	/**
	 * Site points rule => SL `points_*` config keys, read from the site's points column.
	 *
	 * Points column = a `points` column; with several, the one with the best sort priority, then menu order (each is
	 * listed in `columns`). Per condition: `ft` / `all` outcomes give the full-time points, `ov` ones the overtime +
	 * penalty points (= full-time when the condition has no `ov` outcome). An outcome missing from the equation = 0.
	 * A condition with no outcome on the site (hockey has no draw) sets nothing. Hockey preset `$win*2+$overtimeloss`
	 * = ft / ov / pen win 2, ft loss 0, ov / pen loss 1 - SL's own ice hockey config.
	 *
	 * @return array {column: string, columns: string[], points: [points_* => int|float], unresolved: string[]};
	 *               `points` empty when there's no points column, an outcome in it has no condition (`unresolved`), or
	 *               one outcome slot has two coefficients.
	 *
	 * @param bool $fold_ov Read the outcomes with get_outcome_roles( true ) (`ov` roles folded into `all`).
	 */
	public function get_points_rule( bool $fold_ov = false ): array {
		$config  = $this->get_config()['sp_column'];
		$columns = array_keys( array_filter( $this->get_column_equations(), fn( $parsed ) => 'points' === $parsed['kind'] ) );

		usort(
			$columns,
			function ( $a, $b ) use ( $config ) {
				$pa = $config[ $a ]['priority'] ? $config[ $a ]['priority'] : PHP_INT_MAX;
				$pb = $config[ $b ]['priority'] ? $config[ $b ]['priority'] : PHP_INT_MAX;

				return [ $pa, $config[ $a ]['order'], $config[ $a ]['id'] ] <=> [ $pb, $config[ $b ]['order'], $config[ $b ]['id'] ];
			}
		);

		$out = [
			'column'     => $columns[0] ?? '',
			'columns'    => $columns,
			'points'     => [],
			'unresolved' => [],
		];

		if ( '' === $out['column'] ) {
			return $out;
		}

		$parsed            = $this->get_column_equations()[ $out['column'] ];
		$out['unresolved'] = $parsed['unresolved'];
		$by_role           = [];

		// An outcome with no condition (too few games to infer one) could be a win or a loss slot - no guessed rule.
		if ( $out['unresolved'] ) {
			return $out;
		}

		// [condition][ft|ov] = coefficients of the slot's outcomes in the equation ([] = slot exists, none listed = 0).
		foreach ( $this->get_outcome_roles( $fold_ov ) as $slug => $role ) {
			$slot = 'ov' === $role['role'] ? 'ov' : 'ft';

			$by_role[ $role['condition'] ][ $slot ] = $by_role[ $role['condition'] ][ $slot ] ?? [];

			if ( isset( $parsed['terms'][ $slug ] ) ) {
				$by_role[ $role['condition'] ][ $slot ][] = (float) $parsed['terms'][ $slug ];
			}
		}

		$names = [
			'>' => [ 'points_ft_win', 'points_ov_win', 'points_pen_win' ],
			'=' => [ 'points_draw' ],
			'<' => [ 'points_ft_loss', 'points_ov_loss', 'points_pen_loss' ],
		];

		$points = [];

		foreach ( $names as $condition => $keys ) {
			if ( empty( $by_role[ $condition ] ) ) {
				continue;
			}

			$values = [];

			foreach ( [ 'ft', 'ov' ] as $slot ) {
				if ( ! isset( $by_role[ $condition ][ $slot ] ) ) {
					$values[ $slot ] = null;
					continue;
				}

				$list = array_values( array_unique( $by_role[ $condition ][ $slot ], SORT_REGULAR ) );

				if ( count( $list ) > 1 ) {
					return $out;
				}

				$values[ $slot ] = $list ? $list[0] : 0.0;
			}

			$ft = $values['ft'] ?? 0.0;
			$ov = $values['ov'] ?? $ft;

			$points[ $keys[0] ] = $ft;

			if ( isset( $keys[1] ) ) {
				$points[ $keys[1] ] = $ov;
				$points[ $keys[2] ] = $ov;
			}
		}

		$out['points'] = array_map( fn( $v ) => floor( $v ) === $v ? (int) $v : $v, $points );

		return $out;
	}

	/**
	 * Equation with all whitespace removed (`$win * 3 + $draw` = `$win*3+$draw`).
	 *
	 * @param string $equation Equation.
	 *
	 * @return string
	 */
	public static function normalize_equation( string $equation ): string {
		return preg_replace( '/\s+/', '', $equation );
	}

	/**
	 * SportsPress column slug => SL standing key (`pts` for a points column), 'display' = no SL column (display preset or
	 * per-game average), '' = custom column.
	 *
	 * @return array
	 */
	public function get_column_map(): array {
		$map = [];

		foreach ( $this->get_column_equations() as $slug => $parsed ) {
			$map[ $slug ] = 'custom' === $parsed['kind'] ? '' : ( 'display' === $parsed['kind'] ? 'display' : $parsed['key'] );
		}

		return $map;
	}

	/**
	 * Published performances (`sp_performance`) - each number one becomes an SL player stat column (9c.3).
	 *
	 * Slugs and titles are site-defined and often localised; the icon + colour (Icons module) are language-free but set
	 * only on SportsPress's default performances. `sp_timed` '' = timed (SportsPress default), `sp_format` '' = number.
	 *
	 * `description` = the excerpt (presets: `Goals` for `G`); `positions` = `sp_position` term IDs the performance is
	 * listed for (none = every position, as SportsPress shows it); `equation` / `precision` for the `equation` format.
	 *
	 * @return array slug => {id, title, singular, description, order, icon, color, format, timed, sendoff, positions,
	 *               equation, precision}
	 */
	public function get_performances(): array {
		if ( isset( $this->memo['performances'] ) ) {
			return $this->memo['performances'];
		}

		$rows     = $this->get_posts_rows( 'sp_performance' );
		$meta     = $this->get_meta( array_keys( $rows ), [ 'sp_singular', 'sp_icon', 'sp_color', 'sp_format', 'sp_timed', 'sp_sendoff', 'sp_equation', 'sp_precision' ] );
		$links    = $this->get_term_links( array_keys( $rows ), [ 'sp_position' ] );
		$excerpts = $this->get_excerpts( array_keys( $rows ) );
		$out      = [];

		foreach ( $rows as $id => $row ) {
			if ( 'publish' !== $row['post_status'] || '' === $row['post_name'] ) {
				continue;
			}

			$value = fn( string $key ) => trim( (string) ( $meta[ $id ][ $key ][0] ?? '' ) );

			$out[ $row['post_name'] ] = [
				'id'       => (int) $id,
				'slug'     => $row['post_name'],
				'title'    => wp_specialchars_decode( $row['post_title'], ENT_QUOTES ),
				'singular' => wp_specialchars_decode( $value( 'sp_singular' ), ENT_QUOTES ),
				'order'    => (int) $row['menu_order'],
				'icon'     => $value( 'sp_icon' ),
				'color'    => strtolower( $value( 'sp_color' ) ),
				'format'   => '' === $value( 'sp_format' ) ? 'number' : $value( 'sp_format' ),
				'timed'    => '' === $value( 'sp_timed' ) || (bool) (int) $value( 'sp_timed' ),
				'sendoff'  => (bool) (int) $value( 'sp_sendoff' ),
			];

			$out[ $row['post_name'] ]['description'] = $excerpts[ $id ] ?? '';
			$out[ $row['post_name'] ]['positions']   = $links[ $id ]['sp_position'] ?? [];
			$out[ $row['post_name'] ]['equation']    = $value( 'sp_equation' );
			$out[ $row['post_name'] ]['precision']   = absint( $value( 'sp_precision' ) );
		}

		$this->memo['performances'] = $out;

		return $out;
	}

	/**
	 * Published player statistics (`sp_statistic`): season values SportsPress calculates from performances
	 * (`$g / $s * 100`). 9c.3b maps the simple ones to SL season stats.
	 *
	 * @return array slug => {id, slug, title, description, order, equation, precision}
	 */
	public function get_statistics(): array {
		if ( isset( $this->memo['statistics'] ) ) {
			return $this->memo['statistics'];
		}

		$rows     = $this->get_posts_rows( 'sp_statistic' );
		$meta     = $this->get_meta( array_keys( $rows ), [ 'sp_equation', 'sp_precision' ] );
		$excerpts = $this->get_excerpts( array_keys( $rows ) );
		$out      = [];

		foreach ( $rows as $id => $row ) {
			if ( 'publish' !== $row['post_status'] || '' === $row['post_name'] ) {
				continue;
			}

			$out[ $row['post_name'] ] = [
				'id'          => (int) $id,
				'slug'        => $row['post_name'],
				'title'       => wp_specialchars_decode( $row['post_title'], ENT_QUOTES ),
				'description' => $excerpts[ $id ] ?? '',
				'order'       => (int) $row['menu_order'],
				'equation'    => trim( (string) ( $meta[ $id ]['sp_equation'][0] ?? '' ) ),
				'precision'   => absint( $meta[ $id ]['sp_precision'][0] ?? 0 ),
			];
		}

		$this->memo['statistics'] = $out;

		return $out;
	}

	/**
	 * Excerpts of config posts (performance / statistic descriptions), plain text.
	 *
	 * @param array $ids Post IDs.
	 *
	 * @return array ID => text ('' rows left out).
	 */
	private function get_excerpts( array $ids ): array {
		$ids = array_values( array_filter( array_map( 'absint', $ids ) ) );

		if ( empty( $ids ) ) {
			return [];
		}

		global $wpdb;

		$out = [];

		foreach ( array_chunk( $ids, self::BATCH ) as $chunk ) {
			$id_ph = implode( ',', array_fill( 0, count( $chunk ), '%d' ) );

			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
			$rows = $wpdb->get_results( $wpdb->prepare( "SELECT ID, post_excerpt FROM $wpdb->posts WHERE ID IN ($id_ph) AND post_excerpt <> ''", $chunk ), ARRAY_A );

			foreach ( $rows as $row ) {
				$out[ (int) $row['ID'] ] = trim( wp_strip_all_tags( wp_specialchars_decode( $row['post_excerpt'], ENT_QUOTES ) ) );
			}
		}

		return $out;
	}

	/**
	 * Counts per post type and post status, terms per taxonomy, the sport option.
	 *
	 * @return array
	 */
	public function get_inventory(): array {
		global $wpdb;

		$types   = array_merge( self::POST_TYPES, self::CONFIG_TYPES );
		$type_ph = implode( ',', array_fill( 0, count( $types ), '%s' ) );

		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		$rows = $wpdb->get_results(
			$wpdb->prepare( "SELECT post_type, post_status, COUNT(*) AS n FROM $wpdb->posts WHERE post_type IN ($type_ph) GROUP BY post_type, post_status", $types ), // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
			ARRAY_A
		);

		$counts = [];

		foreach ( $rows as $row ) {
			$counts[ $row['post_type'] ][ $row['post_status'] ] = (int) $row['n'];
		}

		$tax_ph = implode( ',', array_fill( 0, count( self::TAXONOMIES ), '%s' ) );

		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		$terms = $wpdb->get_results(
			$wpdb->prepare( "SELECT taxonomy, COUNT(*) AS n, SUM( parent > 0 ) AS children FROM $wpdb->term_taxonomy WHERE taxonomy IN ($tax_ph) GROUP BY taxonomy", self::TAXONOMIES ), // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
			ARRAY_A
		);

		$sport = $wpdb->get_var( "SELECT option_value FROM $wpdb->options WHERE option_name = 'sportspress_sport'" );

		return [
			'counts'         => $counts,
			'terms'          => array_column( $terms, null, 'taxonomy' ),
			'sport'          => null === $sport ? null : (string) $sport,
			'primary_result' => $this->get_primary_result_key(),
		];
	}

	/**
	 * Site-wide event mode: `sportspress_mode` (`sp-core-functions.php` `sp_get_post_mode()` fallback), else `team`
	 * (SportsPress's uninstall deletes the option). An event's own `sp_mode` meta wins over it.
	 *
	 * @return string team|player
	 */
	public function get_default_mode(): string {
		if ( ! isset( $this->memo['default_mode'] ) ) {
			global $wpdb;

			$mode = (string) $wpdb->get_var( "SELECT option_value FROM $wpdb->options WHERE option_name = 'sportspress_mode'" );

			$this->memo['default_mode'] = 'player' === $mode ? 'player' : 'team';
		}

		return $this->memo['default_mode'];
	}

	/**
	 * Which sport the SportsPress data is, and where it goes.
	 *
	 * `sportspress_sport` (= the preset file name) when it exists, else a guess from the result columns
	 * (`Sports_Leagues_SP_Map::fingerprint()`). Compared with this site's SL sport, which can be '' (never set up).
	 *
	 * @return array {preset: string ('' = unknown), source: option|fingerprint|none, route: sl|fl|individual,
	 *               sport: SL sport slug ('' = unknown or not an SL sport), site_sport: string, matches: bool}
	 */
	public function get_sport(): array {
		if ( isset( $this->memo['sport'] ) ) {
			return $this->memo['sport'];
		}

		$preset = (string) $this->get_inventory()['sport'];
		$source = 'option';

		if ( '' === $preset ) {
			$win    = (float) ( $this->get_points_rule()['points']['points_ft_win'] ?? 0 );
			$preset = Sports_Leagues_SP_Map::fingerprint( array_keys( $this->get_config()['sp_result'] ), $this->get_primary_result_key(), $win );
			$source = '' === $preset ? 'none' : 'fingerprint';
		}

		$target     = '' === $preset ? [
			'route' => 'sl',
			'sport' => '',
		] : Sports_Leagues_SP_Map::sport( $preset );
		$site_sport = (string) Sports_Leagues_Config::get_value( 'sport', '' );

		$this->memo['sport'] = [
			'preset'     => $preset,
			'source'     => $source,
			'route'      => $target['route'],
			'sport'      => $target['sport'],
			'site_sport' => $site_sport,
			'matches'    => 'sl' === $target['route'] && ( '' === $site_sport || '' === $target['sport'] || $site_sport === $target['sport'] ),
		];

		return $this->memo['sport'];
	}

	/**
	 * Terms of one taxonomy.
	 *
	 * @param string $taxonomy Taxonomy.
	 *
	 * @return array term_id => {id, name, slug, parent}
	 */
	public function get_terms( string $taxonomy ): array {
		if ( isset( $this->memo[ 'terms_' . $taxonomy ] ) ) {
			return $this->memo[ 'terms_' . $taxonomy ];
		}

		global $wpdb;

		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT t.term_id AS id, t.name, t.slug, tt.parent FROM $wpdb->terms t INNER JOIN $wpdb->term_taxonomy tt ON tt.term_id = t.term_id WHERE tt.taxonomy = %s ORDER BY t.term_id",
				$taxonomy
			),
			ARRAY_A
		);

		$terms = [];

		foreach ( $rows as $row ) {
			$terms[ (int) $row['id'] ] = [
				'id'     => (int) $row['id'],
				'name'   => wp_specialchars_decode( $row['name'], ENT_QUOTES ),
				'slug'   => $row['slug'],
				'parent' => (int) $row['parent'],
			];
		}

		$this->memo[ 'terms_' . $taxonomy ] = $terms;

		return $terms;
	}

	/*
	|--------------------------------------------------------------------------
	| Events
	|--------------------------------------------------------------------------
	*/

	/**
	 * One batch of events, normalized, on an ID cursor.
	 *
	 * @param int $after_id Cursor: read events with ID > this.
	 * @param int $limit    Batch size.
	 *
	 * @return array {events: array, next: int} - next = 0 when done.
	 */
	public function get_events( int $after_id = 0, int $limit = self::BATCH ): array {
		global $wpdb;

		$limit = max( 1, $limit );

		$posts = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT ID, post_status, post_date, post_title, post_name FROM $wpdb->posts WHERE post_type = 'sp_event' AND ID > %d ORDER BY ID LIMIT %d",
				$after_id,
				$limit
			),
			ARRAY_A
		);

		if ( empty( $posts ) ) {
			return [
				'events' => [],
				'next'   => 0,
			];
		}

		$ids   = array_map( 'intval', wp_list_pluck( $posts, 'ID' ) );
		$meta  = $this->get_meta( $ids, self::EVENT_META_KEYS );
		$terms = $this->get_term_links( $ids, [ 'sp_league', 'sp_season', 'sp_venue' ] );

		$events = [];

		foreach ( $posts as $post_row ) {
			$id       = (int) $post_row['ID'];
			$events[] = $this->normalize_event( $post_row, $meta[ $id ] ?? [], $terms[ $id ] ?? [] );
		}

		return [
			'events' => $events,
			'next'   => count( $posts ) < $limit ? 0 : end( $ids ),
		];
	}

	/**
	 * Normalize one event.
	 *
	 * @param array $post_row Post row.
	 * @param array $meta     Event meta ([key][] = raw).
	 * @param array $terms    Event terms ([taxonomy][] = term_id).
	 *
	 * @return array
	 */
	private function normalize_event( array $post_row, array $meta, array $terms ): array {
		$team_posts   = $this->get_post_ids( 'sp_team' );
		$player_posts = $this->get_post_ids( 'sp_player' );
		$primary      = $this->get_primary_result_key();
		$conditions   = $this->get_outcome_conditions();

		// Mode: `player` = competitors are players - `sp_team` holds player IDs while `sp_results` / `sp_players` keep
		// the old team keys (owned fixture), so such an event is skipped whole, never read as a team game.
		$mode = $this->meta_first( $meta, 'sp_mode' );
		$mode = is_string( $mode ) && '' !== $mode ? $mode : $this->get_default_mode();

		// Teams: two `sp_team` rows, home first (meta order). `-1` = "— None —" placeholder. More than two = a
		// multi-team event SL has no model for (skipped); fewer than two = a team is missing.
		$team_ids   = $this->meta_ints( $meta, 'sp_team' );
		$team_flags = [];
		$sides      = [];

		foreach ( 'player' === $mode ? [] : array_slice( $team_ids, 0, 2 ) as $team_id ) {
			if ( $team_id <= 0 ) {
				$team_flags[] = 'placeholder';
				$sides[]      = 0;
			} elseif ( ! isset( $team_posts[ $team_id ] ) ) {
				$team_flags[] = 'missing';
				$sides[]      = 0;
			} else {
				$sides[] = $team_id;
			}
		}

		if ( 'player' === $mode ) {
			$team_flags[] = 'player_mode';
		} elseif ( count( $team_ids ) > 2 ) {
			$team_flags[] = 'too_many';
		} elseif ( count( $team_ids ) < 2 ) {
			$team_flags[] = 'too_few';
		}

		if ( 2 === count( $sides ) && $sides[0] && $sides[0] === $sides[1] ) {
			$team_flags[] = 'same_twice';
		}

		$home = $sides[0] ?? 0;
		$away = $sides[1] ?? 0;

		// Results: `sp_results[team]{firsthalf, secondhalf, goals, outcome[]}` - keyed by team, not side.
		$results      = $this->meta_first( $meta, 'sp_results' );
		$results      = is_array( $results ) && 'player' !== $mode ? $results : [];
		$result_flags = [];
		$scores       = [];

		foreach ( [ 'home' => $team_ids[0] ?? 0, 'away' => $team_ids[1] ?? 0 ] as $side => $team_id ) {
			$row = ( $team_id && isset( $results[ $team_id ] ) && is_array( $results[ $team_id ] ) ) ? $results[ $team_id ] : [];

			$scores[ $side ] = [
				'score'    => self::parse_score( $row[ $primary ] ?? '' ),
				'results'  => array_diff_key( $row, [ 'outcome' => true ] ),
				'outcomes' => array_values( array_filter( (array) ( $row['outcome'] ?? [] ), 'is_string' ) ),
			];
		}

		$home_blank = $scores['home']['score']['blank'];
		$away_blank = $scores['away']['score']['blank'];
		$played     = ! $home_blank && ! $away_blank;

		if ( $home_blank !== $away_blank ) {
			$result_flags[] = 'one_side_blank';
		}

		if ( $scores['home']['score']['text'] || $scores['away']['score']['text'] ) {
			$result_flags[] = 'score_text';
		}

		$stray = array_diff( array_map( 'intval', array_keys( $results ) ), array_slice( $team_ids, 0, 2 ), [ 0 ] );

		if ( $stray ) {
			$result_flags[] = 'stray_result_keys';
		}

		// SportsPress tallies W/D/L from the stored outcome: a side without one drops out of its table, and an
		// outcome on a game without a score (double forfeit) counts there - SL counts scores, so both differ.
		$has_outcome = [];

		foreach ( [ 'home', 'away' ] as $side ) {
			$has_outcome[ $side ] = (bool) array_filter( $scores[ $side ]['outcomes'], fn( $slug ) => isset( $conditions[ $slug ] ) );
		}

		if ( $played && ( ! $has_outcome['home'] || ! $has_outcome['away'] ) ) {
			$result_flags[] = 'outcome_missing';
		} elseif ( ! $played && ( $has_outcome['home'] || $has_outcome['away'] ) ) {
			$result_flags[] = 'outcome_no_score';
		}

		// Outcome vs goals: SportsPress tallies tables from the stored outcome, SL from scores.
		if ( $played && null !== $scores['home']['score']['value'] && null !== $scores['away']['score']['value'] ) {
			$diff     = $scores['home']['score']['value'] <=> $scores['away']['score']['value'];
			$expected = [
				'home' => [ 1 => '>', 0 => '=', -1 => '<' ][ $diff ],
				'away' => [ 1 => '<', 0 => '=', -1 => '>' ][ $diff ],
			];

			$stored = [];

			foreach ( $expected as $side => $condition ) {
				$stored[ $side ] = array_filter( array_map( fn( $slug ) => $conditions[ $slug ] ?? '', $scores[ $side ]['outcomes'] ) );
			}

			$contradicts = false;

			foreach ( $expected as $side => $condition ) {
				if ( $stored[ $side ] && ! in_array( $condition, $stored[ $side ], true ) ) {
					$contradicts = true;
				}
			}

			if ( $contradicts ) {
				// Level score + one win and one loss = decided on penalties (winner in the outcome or the score text).
				$decided = 0 === $diff && (
					( in_array( '>', $stored['home'], true ) && in_array( '<', $stored['away'], true ) )
					|| ( in_array( '<', $stored['home'], true ) && in_array( '>', $stored['away'], true ) )
				);

				$result_flags[] = $decided ? 'level_score_decided' : 'outcome_mismatch';
			}
		}

		// Players: lineup rows (`sp_player`, `0` = team separator) + per-player stats (`sp_players`, key 0 = totals).
		$lineup = array_values( array_filter( $this->meta_ints( $meta, 'sp_player' ) ) );
		$stats  = $this->meta_first( $meta, 'sp_players' );
		$stats  = is_array( $stats ) ? $stats : [];

		$stats_players = [];
		$stat_columns  = [];

		foreach ( $stats as $team_key => $team_rows ) {
			if ( ! (int) $team_key || ! is_array( $team_rows ) ) {
				continue;
			}

			foreach ( $team_rows as $player_key => $player_row ) {
				if ( ! (int) $player_key ) {
					continue;
				}

				$stats_players[] = (int) $player_key;

				foreach ( (array) $player_row as $stat_key => $stat_value ) {
					if ( ! in_array( $stat_key, self::NON_STAT_KEYS, true ) && '' !== trim( (string) ( is_scalar( $stat_value ) ? $stat_value : '' ) ) ) {
						$stat_columns[ $stat_key ] = true;
					}
				}
			}
		}

		$all_players = array_unique( array_merge( $lineup, $stats_players ) );
		$dangling    = array_values( array_filter( $all_players, fn( $player_id ) => ! isset( $player_posts[ $player_id ] ) ) );

		$day = $this->meta_first( $meta, 'sp_day' );
		$day = is_scalar( $day ) ? trim( (string) $day ) : '';

		$sp_status = $this->meta_first( $meta, 'sp_status' );
		$format    = $this->meta_first( $meta, 'sp_format' );

		$video = $this->meta_first( $meta, 'sp_video' );
		$video = is_string( $video ) ? trim( $video ) : '';

		// Officials: `sp_officials` = [duty_term_id => [official_id, ...]]; 0 / deleted officials dropped.
		$official_posts     = $this->get_post_ids( 'sp_official' );
		$officials          = [];
		$officials_dangling = [];
		$officials_meta     = $this->meta_first( $meta, 'sp_officials' );

		foreach ( is_array( $officials_meta ) ? $officials_meta : [] as $duty_id => $official_ids ) {
			foreach ( (array) $official_ids as $official_id ) {
				$official_id = (int) $official_id;

				if ( $official_id <= 0 || ! (int) $duty_id ) {
					continue;
				}

				if ( isset( $official_posts[ $official_id ] ) ) {
					$officials[ (int) $duty_id ][] = $official_id;
				} else {
					$officials_dangling[] = $official_id;
				}
			}
		}

		return [
			'id'              => (int) $post_row['ID'],
			'status'          => $post_row['post_status'],
			'date'            => $post_row['post_date'],
			'title'           => $post_row['post_title'],
			'slug'            => (string) ( $post_row['post_name'] ?? '' ),
			'video'           => $video,
			'officials'       => $officials,
			'officials_lost'  => array_values( array_unique( $officials_dangling ) ),
			'marker'          => $this->get_markers()[ (int) $post_row['ID'] ] ?? '',
			'mode'            => 'player' === $mode ? 'player' : 'team',
			'team_ids'        => $team_ids,
			'home'            => $home,
			'away'            => $away,
			'team_flags'      => array_values( array_unique( $team_flags ) ),
			'home_score'      => $scores['home']['score'],
			'away_score'      => $scores['away']['score'],
			'home_results'    => $scores['home']['results'],
			'away_results'    => $scores['away']['results'],
			'home_outcomes'   => $scores['home']['outcomes'],
			'away_outcomes'   => $scores['away']['outcomes'],
			'played'          => $played,
			'result_flags'    => array_values( array_unique( $result_flags ) ),
			'stray_teams'     => array_values( $stray ),
			'sp_status'       => is_string( $sp_status ) && '' !== $sp_status ? $sp_status : 'ok',
			'format'          => is_string( $format ) && '' !== $format ? $format : 'league',
			'day'             => $day,
			'day_number'      => preg_match( '/^\d+$/', $day ) ? (int) $day : null,
			'league_ids'      => $terms['sp_league'] ?? [],
			'season_ids'      => $terms['sp_season'] ?? [],
			'venue_ids'       => $terms['sp_venue'] ?? [],
			'lineup_players'  => $lineup,
			'stats_players'   => array_values( array_unique( $stats_players ) ),
			'stat_columns'    => array_keys( $stat_columns ),
			'dangling_player' => $dangling,
		];
	}

	/**
	 * Per-player game data of a set of events (the per-player step, 9c.5, reads it; the report counts it).
	 *
	 * Rules (FL Phase 5 step 1 survey): team = the `sp_players` key (separators in `sp_player` are unreliable on real
	 * sites); `sp_player` separators place only players with no `sp_players` row; a player under both teams stays on
	 * the first. Key-0 totals rows, deleted players and teams that aren't one of the two event teams are skipped.
	 * Appeared = SportsPress's rule (`class-sp-player.php`): status isn't `sub`, or `sub` (the player replaced) is set.
	 * Minutes come from `sp_timeline`, else from the value (`1 (82')`); a count and minutes that disagree keep the
	 * larger number (Q18).
	 *
	 * @param array $event_ids Event IDs.
	 *
	 * @return array event_id => {teams: [team_id => [player_id => row]], stats_only: bool, dangling: int[],
	 *               both_teams: int[], no_team: int[], stray: int[], flags: string[]}; row = {player, team, status,
	 *               starter, sub, appeared, number, position_ids, position, sub_minutes, stats: [slug => {raw, count,
	 *               minutes, negative, differ}]}
	 */
	public function get_event_players( array $event_ids ): array {
		$player_posts = $this->get_post_ids( 'sp_player' );
		$positions    = $this->get_terms( 'sp_position' );
		$meta_all     = $this->get_meta( $event_ids, [ 'sp_team', 'sp_player', 'sp_players', 'sp_timeline', 'sp_order' ] );
		$out          = [];

		foreach ( array_map( 'absint', $event_ids ) as $event_id ) {
			$meta     = $meta_all[ $event_id ] ?? [];
			$team_ids = $this->meta_ints( $meta, 'sp_team' );
			$sides    = array_values( array_unique( array_filter( array_slice( $team_ids, 0, 2 ), fn( $id ) => $id > 0 ) ) );
			$lineup   = $this->meta_ints( $meta, 'sp_player' );
			$stats    = $this->meta_first( $meta, 'sp_players' );
			$timeline = $this->meta_first( $meta, 'sp_timeline' );
			$order    = $this->meta_first( $meta, 'sp_order' );
			$stats    = is_array( $stats ) ? $stats : [];
			$timeline = is_array( $timeline ) ? $timeline : [];
			$order    = is_array( $order ) ? $order : [];

			$event = [
				'teams'      => array_fill_keys( $sides, [] ),
				'stats_only' => ! array_filter( $lineup ),
				'dangling'   => [],
				'both_teams' => [],
				'no_team'    => [],
				'stray'      => [],
				'flags'      => [],
			];

			$placed = [];

			// 1. `sp_players` rows: team = the key.
			foreach ( $stats as $team_key => $team_rows ) {
				$team_id = (int) $team_key;

				if ( $team_id <= 0 || ! is_array( $team_rows ) ) {
					continue;
				}

				foreach ( $team_rows as $player_key => $player_row ) {
					$player_id = (int) $player_key;

					if ( $player_id <= 0 ) {
						continue;
					}

					if ( isset( $placed[ $player_id ] ) ) {
						if ( $placed[ $player_id ] !== $team_id ) {
							$event['both_teams'][] = $player_id;
						}

						continue;
					}

					$placed[ $player_id ] = $team_id;

					if ( ! isset( $player_posts[ $player_id ] ) ) {
						$event['dangling'][] = $player_id;
					} elseif ( ! isset( $event['teams'][ $team_id ] ) ) {
						$event['stray'][] = $player_id;
					} else {
						$event['teams'][ $team_id ][ $player_id ] = $this->normalize_event_player(
							$player_id,
							$team_id,
							is_array( $player_row ) ? $player_row : [],
							is_array( $timeline[ $team_id ][ $player_id ] ?? null ) ? $timeline[ $team_id ][ $player_id ] : [],
							$positions,
							$event['flags']
						);
					}
				}
			}

			// 2. `sp_player` rows with no `sp_players` row: team = the separator slice (SportsPress `sp_array_between`).
			$slice = -1;

			foreach ( $lineup as $player_id ) {
				if ( 0 === $player_id ) {
					++$slice;
					continue;
				}

				if ( $player_id < 0 || isset( $placed[ $player_id ] ) ) {
					continue;
				}

				$team_id              = $slice >= 0 ? (int) ( $team_ids[ $slice ] ?? 0 ) : 0;
				$placed[ $player_id ] = $team_id;

				if ( ! isset( $player_posts[ $player_id ] ) ) {
					$event['dangling'][] = $player_id;
				} elseif ( $slice < 0 || $team_id <= 0 ) {
					$event['no_team'][] = $player_id;
				} elseif ( ! isset( $event['teams'][ $team_id ] ) ) {
					$event['stray'][] = $player_id;
				} else {
					$event['teams'][ $team_id ][ $player_id ] = $this->normalize_event_player( $player_id, $team_id, [], [], $positions, $event['flags'] );
				}
			}

			// Row order: `sp_order` first, then the order read above.
			foreach ( $event['teams'] as $team_id => $rows ) {
				$ranked = array_values( array_intersect( array_map( 'intval', (array) ( $order[ $team_id ] ?? [] ) ), array_keys( $rows ) ) );

				$event['teams'][ $team_id ] = array_replace( array_fill_keys( $ranked, null ), $rows );
			}

			$event['dangling']   = array_values( array_unique( $event['dangling'] ) );
			$event['both_teams'] = array_values( array_unique( $event['both_teams'] ) );
			$event['flags']      = array_values( array_unique( $event['flags'] ) );

			$out[ $event_id ] = $event;
		}

		return $out;
	}

	/**
	 * One player row of an event.
	 *
	 * @param int   $player_id Player ID.
	 * @param int   $team_id   Team ID.
	 * @param array $row       `sp_players[team][player]` (`[]` = listed in `sp_player` only).
	 * @param array $timeline  `sp_timeline[team][player]` ([slug | 'sub'][] = minute).
	 * @param array $positions `sp_position` terms.
	 * @param array $flags     Event flags (by reference): `negative_value`, `minutes_differ`.
	 *
	 * @return array
	 */
	private function normalize_event_player( int $player_id, int $team_id, array $row, array $timeline, array $positions, array &$flags ): array {
		$status = is_scalar( $row['status'] ?? '' ) ? trim( (string) ( $row['status'] ?? '' ) ) : '';
		$sub    = is_scalar( $row['sub'] ?? 0 ) ? absint( $row['sub'] ?? 0 ) : 0;

		$position_ids = array_values( array_filter( array_map( 'intval', (array) ( $row['position'] ?? [] ) ), fn( $id ) => $id > 0 ) );
		$position     = '';

		foreach ( $position_ids as $term_id ) {
			$position = $this->match_position( $positions[ $term_id ]['name'] ?? '' );

			if ( '' !== $position ) {
				break;
			}
		}

		$minutes_of = function ( $key ) use ( $timeline ): array {
			$list = [];

			foreach ( (array) ( $timeline[ $key ] ?? [] ) as $minute ) {
				$minute = self::parse_minute( $minute );

				if ( $minute ) {
					$list[] = $minute;
				}
			}

			return $list;
		};

		$stats = [];

		foreach ( $row as $key => $value ) {
			if ( in_array( $key, self::NON_STAT_KEYS, true ) || ! is_scalar( $value ) || '' === trim( (string) $value ) ) {
				continue;
			}

			$stat    = self::parse_stat_value( $value );
			$minutes = $minutes_of( $key ) ?: $stat['minutes'];
			$differ  = $minutes && null !== $stat['count'] && count( $minutes ) !== $stat['count'];

			$stat['minutes'] = $minutes;
			$stat['differ']  = $differ;

			if ( null !== $stat['count'] ) {
				$stat['count'] = max( $stat['count'], count( $minutes ) );
			}

			if ( $stat['negative'] ) {
				$flags[] = 'negative_value';
			}

			if ( $differ ) {
				$flags[] = 'minutes_differ';
			}

			$stats[ (string) $key ] = $stat;
		}

		return [
			'player'       => $player_id,
			'team'         => $team_id,
			'status'       => $status,
			'starter'      => 'sub' !== $status,
			'sub'          => $sub,
			'appeared'     => 'sub' !== $status || $sub > 0,
			'number'       => is_scalar( $row['number'] ?? '' ) ? trim( (string) ( $row['number'] ?? '' ) ) : '',
			'position_ids' => $position_ids,
			'position'     => $position,
			'sub_minutes'  => $minutes_of( 'sub' ),
			'stats'        => $stats,
		];
	}

	/*
	|--------------------------------------------------------------------------
	| Entities
	|--------------------------------------------------------------------------
	*/

	/**
	 * Teams (sub-teams by `post_parent`).
	 *
	 * @return array ID => {id, status, title, slug, parent, league_ids, season_ids, venue_ids, abbr, short_name, url,
	 *               thumbnail_id, marker}
	 */
	public function get_teams(): array {
		if ( isset( $this->memo['teams'] ) ) {
			return $this->memo['teams'];
		}

		$rows    = $this->get_posts_rows( 'sp_team' );
		$terms   = $this->get_term_links( array_keys( $rows ), [ 'sp_league', 'sp_season', 'sp_venue' ] );
		$meta    = $this->get_meta( array_keys( $rows ), [ 'sp_abbreviation', 'sp_short_name', 'sp_url', '_thumbnail_id' ] );
		$markers = $this->get_markers();
		$teams   = [];

		foreach ( $rows as $id => $row ) {
			$teams[ $id ] = [
				'id'           => (int) $id,
				'status'       => $row['post_status'],
				'title'        => $row['post_title'],
				'slug'         => $row['post_name'],
				'parent'       => (int) $row['post_parent'],
				'league_ids'   => $terms[ $id ]['sp_league'] ?? [],
				'season_ids'   => $terms[ $id ]['sp_season'] ?? [],
				'venue_ids'    => $terms[ $id ]['sp_venue'] ?? [],
				'abbr'         => trim( (string) ( $meta[ $id ]['sp_abbreviation'][0] ?? '' ) ),
				'short_name'   => trim( (string) ( $meta[ $id ]['sp_short_name'][0] ?? '' ) ),
				'url'          => trim( (string) ( $meta[ $id ]['sp_url'][0] ?? '' ) ),
				'thumbnail_id' => absint( $meta[ $id ]['_thumbnail_id'][0] ?? 0 ),
				'marker'       => $markers[ $id ] ?? '',
			];
		}

		$this->memo['teams'] = $teams;

		return $teams;
	}

	/**
	 * Players.
	 *
	 * Nationality = one `sp_nationality` row per code, saved in the admin form's (alphabetical) order - the first
	 * row is not the primary one.
	 *
	 * @return array ID => {id, status, date, title, slug, thumbnail_id, marker, leagues, number, nationalities, countries,
	 *               unmapped_countries, positions, position_codes (SL position ids), unmapped_positions, current_teams, past_teams}
	 */
	public function get_players(): array {
		return $this->get_people( 'sp_player', 'sp_position' );
	}

	/**
	 * Staff.
	 *
	 * @return array Same shape as get_players(); positions = `sp_role` term IDs.
	 */
	public function get_staff(): array {
		return $this->get_people( 'sp_staff', 'sp_role' );
	}

	/**
	 * Officials (SportsPress Pro). Empty on free sites.
	 *
	 * @return array Same shape as get_players(); positions = `sp_duty` term IDs.
	 */
	public function get_officials(): array {
		return $this->get_people( 'sp_official', 'sp_duty' );
	}

	/**
	 * Person posts (player / staff / official).
	 *
	 * @param string $post_type Post type.
	 * @param string $taxonomy  Role taxonomy.
	 *
	 * @return array
	 */
	private function get_people( string $post_type, string $taxonomy ): array {
		$rows = $this->get_posts_rows( $post_type );

		if ( empty( $rows ) ) {
			return [];
		}

		$ids    = array_keys( $rows );
		$meta    = $this->get_meta( $ids, [ 'sp_number', 'sp_nationality', 'sp_current_team', 'sp_past_team', 'sp_leagues', '_thumbnail_id' ] );
		$terms   = $this->get_term_links( $ids, [ $taxonomy ] );
		$names   = $this->get_terms( $taxonomy );
		$markers = $this->get_markers();
		$people  = [];

		foreach ( $rows as $id => $row ) {
			$nationalities = array_values( array_filter( array_map( 'trim', $meta[ $id ]['sp_nationality'] ?? [] ) ) );
			$countries     = [];
			$unmapped      = [];

			foreach ( $nationalities as $code ) {
				$sl_code = Sports_Leagues_SP_Map::country( $code );

				if ( '' === $sl_code ) {
					$unmapped[] = $code;
				} else {
					$countries[] = $sl_code;
				}
			}

			$term_ids       = $terms[ $id ][ $taxonomy ] ?? [];
			$position_codes = [];
			$unmapped_pos   = [];

			if ( 'sp_position' === $taxonomy ) {
				foreach ( $term_ids as $term_id ) {
					$name = $names[ $term_id ]['name'] ?? '';
					$code = $this->match_position( $name );

					if ( '' === $code ) {
						$unmapped_pos[] = $name;
					} else {
						$position_codes[] = $code;
					}
				}
			}

			// `sp_leagues` = [league][season] => team ID (`-1` = blank).
			$leagues = [];
			$raw     = $this->meta_first( $meta[ $id ] ?? [], 'sp_leagues' );

			foreach ( is_array( $raw ) ? $raw : [] as $league_id => $seasons ) {
				foreach ( is_array( $seasons ) ? $seasons : [] as $season_id => $team_id ) {
					if ( (int) $league_id > 0 && (int) $season_id > 0 && is_numeric( $team_id ) && (int) $team_id > 0 ) {
						$leagues[ (int) $league_id ][ (int) $season_id ] = (int) $team_id;
					}
				}
			}

			$people[ $id ] = [
				'id'                 => (int) $id,
				'status'             => $row['post_status'],
				'date'               => $row['post_date'],
				'title'              => $row['post_title'],
				'slug'               => $row['post_name'],
				'thumbnail_id'       => absint( $meta[ $id ]['_thumbnail_id'][0] ?? 0 ),
				'marker'             => $markers[ $id ] ?? '',
				'leagues'            => $leagues,
				'number'             => trim( (string) ( $meta[ $id ]['sp_number'][0] ?? '' ) ),
				'nationalities'      => $nationalities,
				'countries'          => array_values( array_unique( $countries ) ),
				'unmapped_countries' => $unmapped,
				'positions'          => $term_ids,
				'position_codes'     => array_values( array_unique( $position_codes ) ),
				'unmapped_positions' => $unmapped_pos,
				'current_teams'      => array_values( array_filter( $this->meta_ints( $meta[ $id ] ?? [], 'sp_current_team' ), fn( $v ) => $v > 0 ) ),
				'past_teams'         => array_values( array_filter( $this->meta_ints( $meta[ $id ] ?? [], 'sp_past_team' ), fn( $v ) => $v > 0 ) ),
			];
		}

		return $people;
	}

	/**
	 * Venues - `sp_venue` terms + `taxonomy_{id}` options (legacy term meta).
	 *
	 * Coordinates are doubles in sample data and strings after an admin save - both accepted.
	 *
	 * @return array term_id => {id, name, slug, address, lat, lng}
	 */
	public function get_venues(): array {
		$terms = $this->get_terms( 'sp_venue' );

		if ( empty( $terms ) ) {
			return [];
		}

		global $wpdb;

		$names = array_map( fn( $term_id ) => 'taxonomy_' . $term_id, array_keys( $terms ) );
		$ph    = implode( ',', array_fill( 0, count( $names ), '%s' ) );

		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		$rows = $wpdb->get_results(
			$wpdb->prepare( "SELECT option_name, option_value FROM $wpdb->options WHERE option_name IN ($ph)", $names ), // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
			ARRAY_A
		);

		$options = array_column( $rows, 'option_value', 'option_name' );
		$venues  = [];

		foreach ( $terms as $term_id => $term ) {
			$data = self::safe_unserialize( $options[ 'taxonomy_' . $term_id ] ?? '' );
			$data = is_array( $data ) ? $data : [];

			$lat = $data['sp_latitude'] ?? '';
			$lng = $data['sp_longitude'] ?? '';

			$venues[ $term_id ] = $term + [
				'address' => trim( (string) ( $data['sp_address'] ?? '' ) ),
				'lat'     => is_numeric( $lat ) ? (float) $lat : null,
				'lng'     => is_numeric( $lng ) ? (float) $lng : null,
			];
		}

		return $venues;
	}

	/*
	|--------------------------------------------------------------------------
	| Tables
	|--------------------------------------------------------------------------
	*/

	/**
	 * League tables.
	 *
	 * SportsPress stores no table output - `SP_League_Table::data()` computes it on render. Stored: the team set
	 * (`sp_select` auto = teams with the table's league + season terms, manual = `sp_team` rows), hand-typed cells
	 * `sp_teams[team][column]` ('' = not typed; a typed cell wins outright), `sp_adjustments[team][column]`
	 * (added to computed cells only), columns, a date filter.
	 *
	 * @return array ID => table
	 */
	public function get_tables(): array {
		$rows = $this->get_posts_rows( 'sp_table' );

		if ( empty( $rows ) ) {
			return [];
		}

		$ids        = array_keys( $rows );
		$meta       = $this->get_meta( $ids, [ 'sp_select', 'sp_team', 'sp_teams', 'sp_adjustments', 'sp_columns', 'sp_date', 'sp_date_from', 'sp_date_to', 'sp_event_status' ] );
		$terms      = $this->get_term_links( $ids, [ 'sp_league', 'sp_season' ] );
		$column_map = $this->get_column_map();
		$teams      = null;
		$tables     = [];

		foreach ( $rows as $id => $row ) {
			$table_meta = $meta[ $id ] ?? [];
			$league_ids = $terms[ $id ]['sp_league'] ?? [];
			$season_ids = $terms[ $id ]['sp_season'] ?? [];
			$select     = 'auto' === $this->meta_first( $table_meta, 'sp_select' ) ? 'auto' : 'manual';

			if ( 'auto' === $select ) {
				$teams    = $teams ?? $this->get_teams();
				$team_ids = [];

				foreach ( $teams as $team ) {
					if ( 'publish' === $team['status']
						&& ( ! $league_ids || array_intersect( $league_ids, $team['league_ids'] ) )
						&& ( ! $season_ids || array_intersect( $season_ids, $team['season_ids'] ) ) ) {
						$team_ids[] = $team['id'];
					}
				}
			} else {
				$team_ids = array_values( array_unique( array_filter( $this->meta_ints( $table_meta, 'sp_team' ), fn( $v ) => $v > 0 ) ) );
			}

			$columns = $this->meta_first( $table_meta, 'sp_columns' );
			$columns = is_array( $columns ) ? array_values( array_filter( $columns, 'is_string' ) ) : array_keys( $column_map );

			$typed = [];
			$names = [];
			$cells = $this->meta_first( $table_meta, 'sp_teams' );

			foreach ( is_array( $cells ) ? $cells : [] as $team_id => $team_cells ) {
				foreach ( (array) $team_cells as $column => $value ) {
					$value = is_scalar( $value ) ? trim( (string) $value ) : '';

					if ( '' === $value || ! (int) $team_id ) {
						continue;
					}

					if ( 'name' === $column ) {
						$names[ (int) $team_id ] = $value;
					} else {
						$typed[ (int) $team_id ][ $column ] = $value;
					}
				}
			}

			$adjustments = [];
			$adjust_meta = $this->meta_first( $table_meta, 'sp_adjustments' );

			foreach ( is_array( $adjust_meta ) ? $adjust_meta : [] as $team_id => $team_cells ) {
				foreach ( (array) $team_cells as $column => $value ) {
					if ( (int) $team_id && is_numeric( $value ) && 0.0 !== (float) $value ) {
						$adjustments[ (int) $team_id ][ $column ] = (float) $value;
					}
				}
			}

			$custom = array_values( array_filter( $columns, fn( $slug ) => '' === ( $column_map[ $slug ] ?? '' ) ) );
			$date   = $this->meta_first( $table_meta, 'sp_date' );
			$date   = is_scalar( $date ) ? (string) $date : '0';

			if ( $custom ) {
				$verdict = 'custom_columns';
			} elseif ( $typed || $adjustments ) {
				$verdict = 'recompute_overrides';
			} else {
				$verdict = 'recompute';
			}

			$tables[ $id ] = [
				'id'           => (int) $id,
				'status'       => $row['post_status'],
				'title'        => $row['post_title'],
				'slug'         => $row['post_name'],
				'marker'       => $this->get_markers()[ (int) $id ] ?? '',
				'league_ids'   => $league_ids,
				'season_ids'   => $season_ids,
				'select'       => $select,
				'team_ids'     => $team_ids,
				'columns'      => $columns,
				'column_map'   => array_intersect_key( $column_map, array_flip( $columns ) ),
				'custom'       => $custom,
				'typed'        => $typed,
				'names'        => $names,
				'adjustments'  => $adjustments,
				'date'         => '' === $date ? '0' : $date,
				'date_from'    => (string) $this->meta_first( $table_meta, 'sp_date_from' ),
				'date_to'      => (string) $this->meta_first( $table_meta, 'sp_date_to' ),
				'event_status' => array_values( (array) ( $this->meta_first( $table_meta, 'sp_event_status' ) ?? [ 'publish', 'future' ] ) ),
				'verdict'      => $verdict,
			];
		}

		return $tables;
	}

	/*
	|--------------------------------------------------------------------------
	| Dry-run report
	|--------------------------------------------------------------------------
	*/

	/**
	 * Dry-run report: counts and flags over the whole site. No writes.
	 *
	 * @return array
	 */
	public function get_report(): array {
		$started   = microtime( true );
		$inventory = $this->get_inventory();
		$flags     = [];
		$flag      = function ( string $key, $example ) use ( &$flags ) {
			if ( ! isset( $flags[ $key ] ) ) {
				$flags[ $key ] = [
					'count'    => 0,
					'examples' => [],
				];
			}

			++$flags[ $key ]['count'];

			if ( count( $flags[ $key ]['examples'] ) < self::EXAMPLES ) {
				$flags[ $key ]['examples'][] = $example;
			}
		};

		$events = [
			'total'          => 0,
			'played'         => 0,
			'by_status'      => [],
			'by_sp_status'   => [],
			'by_format'      => [],
			'with_lineup'    => 0,
			'with_stats'     => 0,
			'stat_columns'   => [],
			'pairs'          => [],
			'dangling_teams' => [],
		];

		// Per-player counts - per-player data always moves in SL (D10.1), so they're always read.
		$player_counts = [
			'games'        => 0,
			'with_minutes' => 0,
			'appearances'  => 0,
			'stat_columns' => [],
			'not_imported' => [],
			'minute_less'  => 0,
		];

		$cursor = 0;

		do {
			$batch     = $this->get_events( $cursor );
			$team_mode = [];

			foreach ( $batch['events'] as $event ) {
				$id = $event['id'];

				++$events['total'];
				$events['by_status'][ $event['status'] ]       = ( $events['by_status'][ $event['status'] ] ?? 0 ) + 1;
				$events['by_sp_status'][ $event['sp_status'] ] = ( $events['by_sp_status'][ $event['sp_status'] ] ?? 0 ) + 1;
				$events['by_format'][ $event['format'] ]       = ( $events['by_format'][ $event['format'] ] ?? 0 ) + 1;

				// Player-mode events are skipped whole: one flag, nothing else read from them.
				if ( 'player' === $event['mode'] ) {
					$flag( 'events_team_player_mode', $id );
					continue;
				}

				$team_mode[] = $id;

				if ( $event['played'] ) {
					++$events['played'];
				} elseif ( 'publish' === $event['status'] ) {
					$flag( 'events_published_unplayed', $id );
				}

				foreach ( $event['team_flags'] as $team_flag ) {
					$flag( 'events_team_' . $team_flag, $id );
				}

				foreach ( $event['result_flags'] as $result_flag ) {
					$flag( 'events_' . $result_flag, $id );
				}

				foreach ( $event['team_ids'] as $team_id ) {
					if ( $team_id > 0 && ! isset( $this->get_post_ids( 'sp_team' )[ $team_id ] ) ) {
						$events['dangling_teams'][ $team_id ] = true;
					}
				}

				if ( 'ok' !== $event['sp_status'] ) {
					$flag( 'events_status_' . $event['sp_status'], $id );
				}

				if ( ! in_array( $event['format'], [ 'league', 'friendly' ], true ) ) {
					$flag( 'events_format_' . $event['format'], $id );
				}

				if ( '' !== $event['day'] && null === $event['day_number'] ) {
					$flag( 'events_day_text', $id );
				}

				if ( '' === trim( $event['title'] ) ) {
					$flag( 'events_untitled', $id );
				}

				if ( ! $event['league_ids'] ) {
					$flag( 'events_no_league', $id );
				}

				if ( ! $event['season_ids'] ) {
					$flag( 'events_no_season', $id );
				}

				if ( count( $event['league_ids'] ) > 1 ) {
					$flag( 'events_multi_league', $id );
				}

				if ( count( $event['season_ids'] ) > 1 ) {
					$flag( 'events_multi_season', $id );
				}

				if ( $event['dangling_player'] ) {
					$flag( 'events_dangling_players', $id );
				}

				if ( '' !== $event['video'] && '' === self::parse_video( $event['video'] )['source'] ) {
					$flag( 'events_video_unknown', $id );
				}

				if ( $event['officials_lost'] ) {
					$flag( 'events_officials_dangling', $id );
				}

				if ( $event['lineup_players'] ) {
					++$events['with_lineup'];
				}

				if ( $event['stat_columns'] ) {
					++$events['with_stats'];

					foreach ( $event['stat_columns'] as $column ) {
						$events['stat_columns'][ $column ] = ( $events['stat_columns'][ $column ] ?? 0 ) + 1;
					}
				}

				if ( $event['league_ids'] && $event['season_ids'] ) {
					$pair = $event['league_ids'][0] . ':' . $event['season_ids'][0];

					$events['pairs'][ $pair ] = ( $events['pairs'][ $pair ] ?? 0 ) + 1;
				}
			}

			if ( $team_mode ) {
				$this->count_player_data( $team_mode, $player_counts, $flag );
			}

			$cursor = $batch['next'];
		} while ( $cursor );

		// Tables per league x season pair.
		$tables      = $this->get_tables();
		$table_pairs = [];
		$verdicts    = [];

		foreach ( $tables as $table ) {
			$verdicts[ $table['verdict'] ] = ( $verdicts[ $table['verdict'] ] ?? 0 ) + 1;

			if ( count( $table['league_ids'] ) > 1 ) {
				$flag( 'tables_multi_league', $table['id'] );
			}

			if ( $table['custom'] ) {
				$flag( 'tables_custom_columns', $table['id'] );
			}

			if ( $table['typed'] ) {
				$flag( 'tables_typed_cells', $table['id'] );
			}

			if ( $table['adjustments'] ) {
				$flag( 'tables_adjustments', $table['id'] );
			}

			if ( '0' !== $table['date'] ) {
				$flag( 'tables_date_filter', $table['id'] );
			}

			foreach ( $table['league_ids'] as $league_id ) {
				foreach ( $table['season_ids'] as $season_id ) {
					$table_pairs[ $league_id . ':' . $season_id ][] = $table['id'];
				}
			}
		}

		foreach ( $events['pairs'] as $pair => $count ) {
			$pair_tables = $table_pairs[ $pair ] ?? [];

			if ( ! $pair_tables ) {
				$flag( 'pairs_no_table', $pair );
			} elseif ( count( $pair_tables ) > 1 ) {
				$flag( 'pairs_multi_table', $pair );
			}
		}

		foreach ( $this->get_config()['sp_column'] as $slug => $column ) {
			if ( '' === ( $this->get_column_map()[ $slug ] ?? '' ) ) {
				$flag( 'columns_custom_equation', $slug );
			}
		}

		$outcome_conditions = $this->get_outcome_conditions();

		foreach ( array_keys( $this->get_inferred_outcome_conditions() ) as $slug ) {
			$outcome_id = (int) ( $this->get_config()['sp_outcome'][ $slug ]['id'] ?? 0 );

			$flag( isset( $outcome_conditions[ $slug ] ) ? 'outcomes_inferred' : 'outcomes_no_condition', $outcome_id );
		}

		// People.
		$players    = $this->get_players();
		$duplicates = [];

		foreach ( $players as $player ) {
			if ( $player['unmapped_countries'] ) {
				$flag( 'players_unmapped_country', $player['id'] );
			}

			if ( count( $player['nationalities'] ) > 1 ) {
				$flag( 'players_second_nationality', $player['id'] );
			}

			if ( $player['unmapped_positions'] ) {
				$flag( 'players_unmapped_position', $player['id'] );
			}

			if ( count( $player['positions'] ) > 1 ) {
				$flag( 'players_multi_position', $player['id'] );
			}

			if ( wp_specialchars_decode( $player['title'], ENT_QUOTES ) !== $player['title'] ) {
				$flag( 'players_html_entities', $player['id'] );
			}

			$duplicates[ self::name_key( $player['title'] ) ][] = $player['id'];
		}

		foreach ( $duplicates as $name => $player_ids ) {
			if ( '' !== $name && count( $player_ids ) > 1 ) {
				$flag( 'players_duplicate_name', $player_ids );
			}
		}

		// Placeholders: SportsPress sample data (skipped unless included) + the Setup Wizard's draft event (never).
		foreach ( $this->get_markers() as $post_id => $marker ) {
			$flag( 'first' === $marker ? 'objects_wizard_placeholder' : 'objects_sample_data', $post_id );
		}

		$birthdays = $this->get_birthday_options();

		// Sport: football / futsal = Football Leagues' importer, player-vs-player presets = no SL model.
		$sport = $this->get_sport();

		if ( 'fl' === $sport['route'] ) {
			$flag( 'site_sport_football', $sport['preset'] );
		} elseif ( 'individual' === $sport['route'] ) {
			$flag( 'site_sport_individual', $sport['preset'] );
		} elseif ( ! $sport['matches'] ) {
			$flag( 'site_sport_differs', $sport['sport'] . ' / ' . $sport['site_sport'] );
		}

		if ( 'fingerprint' === $sport['source'] ) {
			$flag( 'site_sport_guessed', $sport['preset'] );
		} elseif ( 'none' === $sport['source'] ) {
			$flag( 'site_sport_unknown', '' );
		}

		// Points rule: several points columns (the first one is used), or one that can't be read as SL points.
		$points_rule = $this->get_points_rule();

		if ( count( $points_rule['columns'] ) > 1 ) {
			$flag( 'columns_multi_points', $points_rule['columns'] );
		}

		if ( '' !== $points_rule['column'] && ( ! $points_rule['points'] || $points_rule['unresolved'] ) ) {
			$flag( 'points_rule_unclear', $points_rule['column'] );
		}

		foreach ( $player_counts['stat_columns'] as $slug => $count ) {
			$flag( 'performances_stat_column', $slug );
		}

		foreach ( $player_counts['not_imported'] as $slug => $count ) {
			$flag( 'performances_not_imported', $slug );
		}

		// Historical season totals (D10.7): counted, not imported in v1.
		$season_totals = $this->get_season_totals();

		foreach ( $season_totals['player_ids'] as $player_id ) {
			$flag( 'players_season_totals', $player_id );
		}

		// Result columns in SportsPress order (9c.3 maps them to periods / OT / shootout).
		$results = [];

		foreach ( $this->get_config()['sp_result'] as $slug => $result ) {
			$results[ $slug ] = [
				'title'   => $result['title'],
				'order'   => $result['order'],
				'primary' => $this->get_primary_result_key() === $slug,
			];
		}

		$result_config = $this->get_config()['sp_result'];

		// Menu order, then post ID (PHP 7.4 sorts aren't stable).
		uksort( $results, fn( $a, $b ) => [ $result_config[ $a ]['order'], $result_config[ $a ]['id'] ] <=> [ $result_config[ $b ]['order'], $result_config[ $b ]['id'] ] );

		// Outcomes: condition + standing role, and where the condition came from.
		$roles    = $this->get_outcome_roles();
		$inferred = $this->get_inferred_outcome_conditions();
		$outcomes = [];

		foreach ( $this->get_config()['sp_outcome'] as $slug => $outcome ) {
			$outcomes[ $slug ] = [
				'title'     => $outcome['title'],
				'condition' => $roles[ $slug ]['condition'] ?? '',
				'role'      => $roles[ $slug ]['role'] ?? '',
				'source'    => isset( $inferred[ $slug ] ) ? ( '' === $inferred[ $slug ] ? 'none' : 'inferred' ) : 'stored',
			];
		}

		// SportsPress positions by name against this site's SL `position` config (9c.3 maps the rest).
		$positions = [];

		foreach ( $this->get_terms( 'sp_position' ) as $term_id => $term ) {
			$positions[ $term_id ] = [
				'name'    => $term['name'],
				'sl'      => $this->match_position( $term['name'] ),
				'players' => 0,
			];
		}

		foreach ( $players as $player ) {
			foreach ( $player['positions'] as $term_id ) {
				if ( isset( $positions[ $term_id ] ) ) {
					++$positions[ $term_id ]['players'];
				}
			}
		}

		$sl_positions = [];
		$config_rows  = Sports_Leagues_Config::get_value( 'position', [] );

		foreach ( is_array( $config_rows ) ? $config_rows : [] as $row ) {
			if ( is_array( $row ) && '' !== (string) ( $row['id'] ?? '' ) ) {
				$sl_positions[ (string) $row['id'] ] = (string) ( $row['name'] ?? '' );
			}
		}

		ksort( $flags );
		arsort( $events['stat_columns'] );

		return [
			'inventory'      => $inventory,
			'sport'          => $sport,
			'points_rule'    => $points_rule,
			'results'        => $results,
			'outcomes'       => $outcomes,
			'columns'        => $this->get_column_map(),
			'positions'      => $positions,
			'sl_positions'   => $sl_positions,
			'season_totals'  => array_diff_key( $season_totals, [ 'player_ids' => true ] ),
			'events'         => array_merge(
				$events,
				[
					'pairs'          => count( $events['pairs'] ),
					'dangling_teams' => array_keys( $events['dangling_teams'] ),
				]
			),
			'tables'         => [
				'total'    => count( $tables ),
				'verdicts' => $verdicts,
			],
			'people'         => [
				'players'   => count( $players ),
				'staff'     => count( $this->get_staff() ),
				'officials' => count( $this->get_officials() ),
				'teams'     => count( $this->get_post_ids( 'sp_team' ) ),
				'venues'    => count( $this->get_terms( 'sp_venue' ) ),
			],
			'flags'          => $flags,
			'birthdays'      => $birthdays,
			'player_stats'   => $events['with_stats'] > 0,
			'players_data'   => $player_counts,
			'time_ms'        => (int) round( ( microtime( true ) - $started ) * 1000 ),
			'memory_peak_mb' => round( memory_get_peak_usage() / 1048576, 1 ),
		];
	}

	/**
	 * Add one batch of events to the report's per-player counts.
	 *
	 * @param array    $event_ids Event IDs.
	 * @param array    $counts    Counts (by reference): games, with_minutes, appearances, stat_columns / not_imported
	 *                            [slug => values], minute_less (substitutions with no minute).
	 * @param callable $flag      Report flag adder ( $key, $example ).
	 */
	private function count_player_data( array $event_ids, array &$counts, callable $flag ): void {
		$performances = $this->get_performances();

		foreach ( $this->get_event_players( $event_ids ) as $event_id => $event ) {
			$rows = array_merge( [], ...array_values( array_map( 'array_values', $event['teams'] ) ) );

			if ( $rows ) {
				++$counts['games'];
			}

			if ( $event['both_teams'] ) {
				$flag( 'events_player_both_teams', $event_id );
			}

			foreach ( $event['flags'] as $event_flag ) {
				$flag( 'events_' . $event_flag, $event_id );
			}

			$has_minutes  = false;
			$minutes_lost = false;

			foreach ( $rows as $row ) {
				if ( $row['appeared'] ) {
					++$counts['appearances'];
				}

				if ( 'sub' === $row['status'] && $row['sub'] ) {
					if ( $row['sub_minutes'] ) {
						$has_minutes = true;
					} else {
						++$counts['minute_less'];
						$minutes_lost = true;
					}
				}

				// Number, time and checkbox performances become SL player stats (9c.3b, written in 9c.5a); text doesn't move.
				foreach ( $row['stats'] as $slug => $stat ) {
					// A number stat counts when above 0 - decimals too (`7.5`: no count, but the stat column takes it).
					if ( $stat['negative'] || ( isset( $performances[ $slug ] ) && 'number' === $performances[ $slug ]['format'] && ! $stat['count'] && ! ( is_numeric( $stat['raw'] ) && (float) $stat['raw'] > 0 ) ) ) {
						continue;
					}

					$bucket = isset( $performances[ $slug ], Sports_Leagues_SP_Mapping::FORMAT_TYPES[ $performances[ $slug ]['format'] ] ) ? 'stat_columns' : 'not_imported';

					$counts[ $bucket ][ $slug ] = ( $counts[ $bucket ][ $slug ] ?? 0 ) + 1;

					if ( $stat['minutes'] ) {
						$has_minutes = true;
					}
				}
			}

			if ( $has_minutes ) {
				++$counts['with_minutes'];
			}

			if ( $minutes_lost ) {
				$flag( 'events_minutes_unknown', $event_id );
			}
		}
	}

	/**
	 * Duplicate-name key: entities decoded, `(dup)` / `(C)` style suffixes and accents removed, lowercase.
	 *
	 * @param string $title Player title.
	 *
	 * @return string
	 */
	public static function name_key( string $title ): string {
		$name = wp_specialchars_decode( $title, ENT_QUOTES );
		$name = preg_replace( '/(\s*\([^)]*\))+\s*$/u', '', $name );
		$name = remove_accents( $name );

		return trim( preg_replace( '/\s+/u', ' ', mb_strtolower( $name ) ) );
	}

	/**
	 * SL position a SportsPress position name matches: an SL `position` config row with the same name, else the same
	 * abbreviation (case, accents and extra spaces ignored). SportsPress positions are site-defined and often don't
	 * match (hockey preset `Skater` / `Goalie` vs SL `Goaltender`) - those are reported, mapped in 9c.3.
	 *
	 * @param string $name SportsPress position name.
	 *
	 * @return string SL position id ('' = no match).
	 */
	public function match_position( string $name ): string {
		if ( ! isset( $this->memo['sl_positions'] ) ) {
			$rows  = Sports_Leagues_Config::get_value( 'position', [] );
			$rows  = is_array( $rows ) ? array_filter( $rows, fn( $row ) => is_array( $row ) && '' !== (string) ( $row['id'] ?? '' ) ) : [];
			$names = [];
			$abbrs = [];

			foreach ( $rows as $row ) {
				$names[ self::label_key( (string) ( $row['name'] ?? '' ) ) ] ??= (string) $row['id'];
				$abbrs[ self::label_key( (string) ( $row['abbr'] ?? '' ) ) ] ??= (string) $row['id'];
			}

			unset( $names[''], $abbrs[''] );

			$this->memo['sl_positions'] = $names + $abbrs;
		}

		return $this->memo['sl_positions'][ self::label_key( $name ) ] ?? '';
	}

	/**
	 * Comparison key of a label: entities decoded, accents removed, lowercase, single spaces.
	 *
	 * @param string $label Label.
	 *
	 * @return string
	 */
	private static function label_key( string $label ): string {
		return trim( preg_replace( '/\s+/u', ' ', mb_strtolower( remove_accents( wp_specialchars_decode( $label, ENT_QUOTES ) ) ) ) );
	}

	/**
	 * Player season totals typed into the SportsPress Statistics box (D10.7: counted in the report, not imported in v1).
	 *
	 * `sp_statistics` player meta = [league_id][season_id][stat slug] => value. Season key `0` = the league-total (career)
	 * row. An admin save stores every stat as a key, untyped ones as '' - only typed (non-blank) values count.
	 *
	 * @return array {players: int, rows: int (season rows with a typed value), career_rows: int, values: int,
	 *               stats: [slug => values], player_ids: int[]}
	 */
	public function get_season_totals(): array {
		$out = [
			'players'     => 0,
			'rows'        => 0,
			'career_rows' => 0,
			'values'      => 0,
			'stats'       => [],
			'player_ids'  => [],
		];

		$rows = $this->get_posts_rows( 'sp_player' );

		if ( empty( $rows ) ) {
			return $out;
		}

		foreach ( $this->get_meta( array_keys( $rows ), [ 'sp_statistics' ] ) as $player_id => $meta ) {
			$leagues = $this->meta_first( $meta, 'sp_statistics' );
			$typed   = false;

			foreach ( is_array( $leagues ) ? $leagues : [] as $seasons ) {
				foreach ( is_array( $seasons ) ? $seasons : [] as $season_id => $stats ) {
					$values = 0;

					foreach ( is_array( $stats ) ? $stats : [] as $slug => $value ) {
						if ( ! is_scalar( $value ) || '' === trim( (string) $value ) ) {
							continue;
						}

						++$values;
						$out['stats'][ (string) $slug ] = ( $out['stats'][ (string) $slug ] ?? 0 ) + 1;
					}

					if ( $values ) {
						$typed          = true;
						$out['values'] += $values;

						++$out[ 0 === (int) $season_id ? 'career_rows' : 'rows' ];
					}
				}
			}

			if ( $typed ) {
				++$out['players'];
				$out['player_ids'][] = (int) $player_id;
			}
		}

		arsort( $out['stats'] );

		return $out;
	}

	/**
	 * Report flag labels. Every key has a group in get_flag_groups().
	 *
	 * @return array flag => label
	 */
	public function get_flag_labels(): array {
		return [
			'events_published_unplayed'  => __( 'Published events without a result', 'sports-leagues' ),
			'events_team_placeholder'    => __( 'Events with a blank team ("None")', 'sports-leagues' ),
			'events_team_missing'        => __( 'Events with a deleted team', 'sports-leagues' ),
			'events_team_too_many'       => __( 'Events with more than two teams', 'sports-leagues' ),
			'events_team_too_few'        => __( 'Events with fewer than two teams', 'sports-leagues' ),
			'events_team_same_twice'     => __( 'Events with the same team twice', 'sports-leagues' ),
			'events_team_player_mode'    => __( 'Player vs player events', 'sports-leagues' ),
			'events_one_side_blank'      => __( 'Results with one side blank', 'sports-leagues' ),
			'events_score_text'          => __( 'Scores with text (forfeits, shootouts)', 'sports-leagues' ),
			'events_stray_result_keys'   => __( 'Results stored for a team not in the event', 'sports-leagues' ),
			'events_outcome_mismatch'    => __( 'Stored outcome contradicts the score', 'sports-leagues' ),
			'events_level_score_decided' => __( 'Level scores with a winner (shootouts, penalties)', 'sports-leagues' ),
			'events_outcome_missing'     => __( 'Played events with no outcome for a team', 'sports-leagues' ),
			'events_outcome_no_score'    => __( 'Events with an outcome but no score', 'sports-leagues' ),
			'events_status_postponed'    => __( 'Postponed events', 'sports-leagues' ),
			'events_status_cancelled'    => __( 'Cancelled events', 'sports-leagues' ),
			'events_status_tbd'          => __( 'Events with time TBD', 'sports-leagues' ),
			'events_format_tournament'   => __( 'Tournament-format events', 'sports-leagues' ),
			'events_day_text'            => __( 'Match days that are not a number', 'sports-leagues' ),
			'events_untitled'            => __( 'Untitled events', 'sports-leagues' ),
			'events_no_league'           => __( 'Events without a league', 'sports-leagues' ),
			'events_no_season'           => __( 'Events without a season', 'sports-leagues' ),
			'events_multi_league'        => __( 'Events in 2+ leagues (first one used)', 'sports-leagues' ),
			'events_multi_season'        => __( 'Events in 2+ seasons (first one used)', 'sports-leagues' ),
			'events_dangling_players'    => __( 'Events listing deleted players', 'sports-leagues' ),
			'events_video_unknown'       => __( 'Event videos not on YouTube, Vimeo or this site', 'sports-leagues' ),
			'events_officials_dangling'  => __( 'Events listing deleted officials', 'sports-leagues' ),
			'events_player_both_teams'   => __( 'Events listing a player under both teams', 'sports-leagues' ),
			'events_negative_value'      => __( 'Player stats with a negative number', 'sports-leagues' ),
			'events_minutes_differ'      => __( 'Player stats where the number and the minutes disagree', 'sports-leagues' ),
			'events_minutes_unknown'     => __( 'Substitutions without a minute', 'sports-leagues' ),
			'performances_stat_column'   => __( 'Player stats that become stat columns', 'sports-leagues' ),
			'performances_not_imported'  => __( 'Player stats that are not numbers', 'sports-leagues' ),
			'tables_multi_league'        => __( 'League tables in 2+ leagues', 'sports-leagues' ),
			'tables_custom_columns'      => __( 'League tables with custom columns', 'sports-leagues' ),
			'tables_typed_cells'         => __( 'League tables with hand-typed values', 'sports-leagues' ),
			'tables_adjustments'         => __( 'League tables with adjustments', 'sports-leagues' ),
			'tables_date_filter'         => __( 'League tables limited to a date range', 'sports-leagues' ),
			'pairs_no_table'             => __( 'League + season pairs without a league table', 'sports-leagues' ),
			'pairs_multi_table'          => __( 'League + season pairs with 2+ league tables', 'sports-leagues' ),
			'columns_custom_equation'    => __( 'Table columns with a custom equation', 'sports-leagues' ),
			'columns_multi_points'       => __( 'Several points columns (the first by sort priority is used)', 'sports-leagues' ),
			'points_rule_unclear'        => __( 'Points rule that can\'t be read', 'sports-leagues' ),
			'outcomes_inferred'          => __( 'Outcomes with no condition, read from their games', 'sports-leagues' ),
			'outcomes_no_condition'      => __( 'Outcomes with no condition', 'sports-leagues' ),
			'players_unmapped_country'   => __( 'Players with an unknown nationality code', 'sports-leagues' ),
			'players_second_nationality' => __( 'Players with 2+ nationalities', 'sports-leagues' ),
			'players_unmapped_position'  => __( 'Players with a position this site doesn\'t have', 'sports-leagues' ),
			'players_multi_position'     => __( 'Players with 2+ positions', 'sports-leagues' ),
			'players_html_entities'      => __( 'Player names with HTML entities', 'sports-leagues' ),
			'players_duplicate_name'     => __( 'Possible duplicate players (same name)', 'sports-leagues' ),
			'players_season_totals'      => __( 'Players with season totals typed in by hand', 'sports-leagues' ),
			'site_sport_football'        => __( 'SportsPress sport is football (soccer)', 'sports-leagues' ),
			'site_sport_individual'      => __( 'SportsPress sport is a player vs player sport', 'sports-leagues' ),
			'site_sport_differs'         => __( 'SportsPress sport differs from this site\'s sport', 'sports-leagues' ),
			'site_sport_guessed'         => __( 'SportsPress sport guessed from the result columns', 'sports-leagues' ),
			'site_sport_unknown'         => __( 'SportsPress sport unknown', 'sports-leagues' ),
			'objects_sample_data'        => __( 'SportsPress sample data (skipped unless included)', 'sports-leagues' ),
			'objects_wizard_placeholder' => __( 'SportsPress Setup Wizard placeholders (never imported)', 'sports-leagues' ),
		];
	}

	/**
	 * One-line hints under a report flag in the wizard (what the import does about it). Flags without a hint show their
	 * label only.
	 *
	 * @return array flag => hint
	 */
	public function get_flag_hints(): array {
		return [
			'events_published_unplayed'  => __( 'Imported as games still to be played', 'sports-leagues' ),
			'events_team_too_many'       => __( 'A Sports Leagues game has two teams, so these are not imported', 'sports-leagues' ),
			'events_team_player_mode'    => __( 'Sports Leagues has no player vs player games, so these are not imported', 'sports-leagues' ),
			'events_score_text'          => __( 'Read as the number in front: "3 (K)" imports as 3', 'sports-leagues' ),
			'events_stray_result_keys'   => __( 'Only the results of the two event teams are read', 'sports-leagues' ),
			'events_one_side_blank'      => __( 'Imported as not played', 'sports-leagues' ),
			'events_outcome_mismatch'    => __( 'Sports Leagues counts the score, so a standing can differ from SportsPress', 'sports-leagues' ),
			'events_level_score_decided' => __( 'Imported as a shootout win for the team SportsPress marks as the winner (the shootout score when the site has one)', 'sports-leagues' ),
			'events_outcome_missing'     => __( 'SportsPress leaves these out of its tables; Sports Leagues counts them', 'sports-leagues' ),
			'events_outcome_no_score'    => __( 'Imported without a score, so they are not counted in standings', 'sports-leagues' ),
			'events_day_text'            => __( 'A leading number is used as the round ("1. kolo" = 1), else it is left empty', 'sports-leagues' ),
			'events_no_league'           => __( 'Imported into an "Other games" tournament per season - switch it off in step 2', 'sports-leagues' ),
			'events_no_season'           => __( 'Imported into an "Other games" tournament per season - switch it off in step 2', 'sports-leagues' ),
			'events_multi_league'        => __( 'Each game goes to one tournament; the report names the other league', 'sports-leagues' ),
			'events_multi_season'        => __( 'Each game goes to one tournament; the report names the other season', 'sports-leagues' ),
			'events_dangling_players'    => __( 'The game imports; the deleted players are left out', 'sports-leagues' ),
			'events_officials_dangling'  => __( 'The game imports; the deleted officials are left out', 'sports-leagues' ),
			'events_player_both_teams'   => __( 'The player stays on the first team listed', 'sports-leagues' ),
			'events_negative_value'      => __( 'Left out', 'sports-leagues' ),
			'events_minutes_differ'      => __( 'The larger number is imported', 'sports-leagues' ),
			'events_minutes_unknown'     => __( 'The substitute imports in the lineup; who came on for whom isn\'t imported', 'sports-leagues' ),
			'performances_stat_column'   => __( 'Each one becomes a player stat column', 'sports-leagues' ),
			'tables_typed_cells'         => __( 'Typed values replace the calculated ones in the imported standing', 'sports-leagues' ),
			'tables_adjustments'         => __( 'Adjustments move to the standing\'s initial data', 'sports-leagues' ),
			'tables_date_filter'         => __( 'Sports Leagues counts every game of the tournament', 'sports-leagues' ),
			'tables_custom_columns'      => __( 'The standard columns move; custom ones don\'t', 'sports-leagues' ),
			'columns_multi_points'       => __( 'The other points columns are not imported', 'sports-leagues' ),
			'points_rule_unclear'        => __( 'No guessed rule is imported. Check the points in the standing settings after the import', 'sports-leagues' ),
			'outcomes_inferred'          => __( 'Read as win, draw or loss from the scores of their games. One with no condition next to one that has it counts as overtime', 'sports-leagues' ),
			'outcomes_no_condition'      => __( 'Fewer than 5 games to read one from. Left out of the outcome checks; scores import as usual', 'sports-leagues' ),
			'pairs_no_table'             => __( 'Sports Leagues calculates their standing from the games', 'sports-leagues' ),
			'players_unmapped_country'   => __( 'They import without that nationality', 'sports-leagues' ),
			'players_second_nationality' => __( 'The first one SportsPress lists becomes the nationality', 'sports-leagues' ),
			'players_unmapped_position'  => __( 'A site with no positions gets the SportsPress ones. Else a position Sport Setup doesn\'t have imports as none - see Sport Setup below', 'sports-leagues' ),
			'players_multi_position'     => __( 'The first known position is used', 'sports-leagues' ),
			'players_duplicate_name'     => __( 'Both copies import. Merge them later if they are one person', 'sports-leagues' ),
			'players_season_totals'      => __( 'Not imported in this version. Sports Leagues adds up player stats from the games', 'sports-leagues' ),
			'site_sport_football'        => __( 'Use the Football Leagues importer for this data', 'sports-leagues' ),
			'site_sport_individual'      => __( 'Sports Leagues has no player vs player sports', 'sports-leagues' ),
			'site_sport_differs'         => __( 'Check the sport in the Sports Leagues settings before importing', 'sports-leagues' ),
			'site_sport_guessed'         => __( 'The SportsPress sport setting is gone', 'sports-leagues' ),
			'site_sport_unknown'         => __( 'The SportsPress sport setting is gone and the result columns match no known sport', 'sports-leagues' ),
			'objects_sample_data'        => __( 'Include it in step 2', 'sports-leagues' ),
		];
	}

	/**
	 * Wizard group of each report flag: `fixed` = the importer handles it, `check` = imported, worth a look in Sports
	 * Leagues afterwards, `skip` = not imported, `stop` = the import can't start (a sport Sports Leagues doesn't take - the
	 * wizard shows these as the sport line, not in a group). Every key of get_flag_labels() has one group.
	 *
	 * @return array flag => fixed|check|skip|stop
	 */
	public static function get_flag_groups(): array {
		return [
			'events_published_unplayed'  => 'fixed',
			'events_team_placeholder'    => 'skip',
			'events_team_missing'        => 'skip',
			'events_team_too_many'       => 'skip',
			'events_team_too_few'        => 'skip',
			'events_team_same_twice'     => 'skip',
			'events_team_player_mode'    => 'skip',
			'events_one_side_blank'      => 'check',
			'events_score_text'          => 'fixed',
			'events_stray_result_keys'   => 'fixed',
			'events_outcome_mismatch'    => 'check',
			'events_level_score_decided' => 'check',
			'events_outcome_missing'     => 'check',
			'events_outcome_no_score'    => 'check',
			'events_status_postponed'    => 'fixed',
			'events_status_cancelled'    => 'fixed',
			'events_status_tbd'          => 'fixed',
			'events_format_tournament'   => 'check',
			'events_day_text'            => 'fixed',
			'events_untitled'            => 'fixed',
			'events_no_league'           => 'check',
			'events_no_season'           => 'check',
			'events_multi_league'        => 'fixed',
			'events_multi_season'        => 'fixed',
			'events_dangling_players'    => 'skip',
			'events_video_unknown'       => 'skip',
			'events_officials_dangling'  => 'skip',
			'events_player_both_teams'   => 'fixed',
			'events_negative_value'      => 'skip',
			'events_minutes_differ'      => 'fixed',
			'events_minutes_unknown'     => 'check',
			'performances_stat_column'   => 'fixed',
			'performances_not_imported'  => 'skip',
			'tables_multi_league'        => 'fixed',
			'tables_custom_columns'      => 'check',
			'tables_typed_cells'         => 'check',
			'tables_adjustments'         => 'check',
			'tables_date_filter'         => 'check',
			'pairs_no_table'             => 'check',
			'pairs_multi_table'          => 'check',
			'columns_custom_equation'    => 'check',
			'columns_multi_points'       => 'fixed',
			'points_rule_unclear'        => 'check',
			'outcomes_inferred'          => 'fixed',
			'outcomes_no_condition'      => 'check',
			'players_unmapped_country'   => 'check',
			'players_second_nationality' => 'check',
			'players_unmapped_position'  => 'check',
			'players_multi_position'     => 'fixed',
			'players_html_entities'      => 'fixed',
			'players_duplicate_name'     => 'check',
			'players_season_totals'      => 'skip',
			'site_sport_football'        => 'stop',
			'site_sport_individual'      => 'stop',
			'site_sport_differs'         => 'check',
			'site_sport_guessed'         => 'check',
			'site_sport_unknown'         => 'check',
			'objects_sample_data'        => 'fixed',
			'objects_wizard_placeholder' => 'fixed',
		];
	}

	/**
	 * Report as copy-pasteable plain text (support tool).
	 *
	 * @param array    $report        get_report() output.
	 * @param string[] $mapping_lines Sports_Leagues_SP_Mapping::get_report_lines() - a "Mapping" section before the flags.
	 *
	 * @return string
	 */
	public function format_report( array $report, array $mapping_lines = [] ): string {
		$lines  = [];
		$labels = $this->get_flag_labels();
		$counts = $report['inventory']['counts'];

		$lines[] = 'SportsPress dry-run report';
		$lines[] = 'Sport: ' . self::format_sport( $report['sport'] );
		$lines[] = 'Primary result: ' . $report['inventory']['primary_result'];

		$parts = [];

		foreach ( $report['results'] as $slug => $result ) {
			$parts[] = sprintf( '%s (%s%s)', $slug, $result['title'], $result['primary'] ? ', primary' : '' );
		}

		$lines[] = 'Result columns: ' . ( $parts ? implode( ', ', $parts ) : 'none' );

		$parts   = [];
		$kinds   = [
			'>' => 'win',
			'=' => 'draw',
			'<' => 'loss',
		];
		$has_ov  = false;
		$no_cond = [];

		foreach ( $report['outcomes'] as $slug => $outcome ) {
			if ( '' === $outcome['condition'] ) {
				$parts[]   = $slug . ' (no condition)';
				$no_cond[] = $slug;
				continue;
			}

			$part = $kinds[ $outcome['condition'] ] ?? $outcome['condition'];

			if ( 'ft' === $outcome['role'] ) {
				$part .= ', regulation';
			} elseif ( 'ov' === $outcome['role'] ) {
				$part  .= ', overtime';
				$has_ov = true;
			}

			if ( 'inferred' === $outcome['source'] ) {
				$part .= ', read from its games';
			}

			$parts[] = sprintf( '%s (%s)', $slug, $part );
		}

		$lines[] = 'Outcomes: ' . ( $parts ? implode( ', ', $parts ) : 'none' );

		if ( $no_cond ) {
			$lines[] = sprintf( 'Note: %s - no condition and fewer than %d games to read one from.', implode( ', ', $no_cond ), self::OUTCOME_INFER_MIN );
		}

		if ( $has_ov ) {
			$lines[] = 'Note: an outcome with no condition next to one that has it counts as overtime. SportsPress does not say which is overtime and which is a shootout, so a shootout outcome left blank reads as overtime too.';
		}

		$lines[] = 'Points rule: ' . self::format_points_rule( $report['points_rule'] );

		$parts = [];

		foreach ( $report['columns'] as $slug => $key ) {
			$parts[] = $slug . ' -> ' . ( '' === $key ? 'custom' : ( 'display' === $key ? 'not moved' : $key ) );
		}

		$lines[] = 'Table columns: ' . ( $parts ? implode( ', ', $parts ) : 'none' );

		$parts = [];

		foreach ( $report['positions'] as $position ) {
			$sl_name = (string) ( $report['sl_positions'][ $position['sl'] ] ?? '' );
			$sl      = '' === $position['sl'] ? 'no match' : ( '' === $sl_name ? $position['sl'] : $sl_name );
			$parts[] = sprintf( '%s -> %s (%d players)', $position['name'], $sl, $position['players'] );
		}

		$lines[] = 'Positions: ' . ( $parts ? implode( ', ', $parts ) : 'none' );
		$lines[] = 'Sports Leagues positions on this site: ' . ( $report['sl_positions'] ? implode( ', ', array_filter( $report['sl_positions'] ) ) : 'none set up' );

		$totals  = $report['season_totals'];
		$lines[] = $totals['players']
			? sprintf(
				'Player season totals (Statistics box, not imported in this version): %d players, %d season rows, %d career rows, %d values (%s)',
				$totals['players'],
				$totals['rows'],
				$totals['career_rows'],
				$totals['values'],
				implode( ', ', array_keys( $totals['stats'] ) )
			)
			: 'Player season totals: none';

		$lines[] = '';

		foreach ( self::POST_TYPES as $type ) {
			if ( ! empty( $counts[ $type ] ) ) {
				$parts = [];

				foreach ( $counts[ $type ] as $status => $n ) {
					$parts[] = $status . ' ' . $n;
				}

				$lines[] = sprintf( '%s: %d (%s)', $type, array_sum( $counts[ $type ] ), implode( ', ', $parts ) );
			}
		}

		$events  = $report['events'];
		$lines[] = '';
		$lines[] = sprintf(
			'Events: %d, played %d, with lineups %d, with player stats %d, league+season pairs %d',
			$events['total'],
			$events['played'],
			$events['with_lineup'],
			$events['with_stats'],
			$events['pairs']
		);
		$lines[] = sprintf( 'Tables: %d %s', $report['tables']['total'], wp_json_encode( $report['tables']['verdicts'] ) );

		if ( $events['stat_columns'] ) {
			$lines[] = 'Player stat columns: ' . implode( ', ', array_keys( $events['stat_columns'] ) );
		}

		$data = $report['players_data'];

		if ( $data['games'] ) {
			$lines[] = sprintf( 'Player game data: %d games, %d appearances, %d substitutions with no minute', $data['games'], $data['appearances'], $data['minute_less'] );
		}

		// Minutes (`sp_timeline`, `1 (82')`, substitution times) would become game events - none on the 7 surveyed sites (9c.5b).
		if ( $data['with_minutes'] ) {
			$lines[] = sprintf( 'Event minutes (goal, card and substitution times, not imported in this version): %d games', $data['with_minutes'] );
		}

		if ( $data['stat_columns'] ) {
			$lines[] = 'New stat columns: ' . implode( ', ', array_keys( $data['stat_columns'] ) );
		}

		if ( $report['people']['players'] && empty( $report['birthdays']['player'] ) ) {
			$lines[] = __( 'Note: player birth dates are not imported - the SportsPress Birthdays option is off or gone.', 'sports-leagues' );
		}

		if ( $mapping_lines ) {
			$lines[] = '';
			$lines[] = 'Mapping:';

			foreach ( $mapping_lines as $line ) {
				$lines[] = $line;
			}
		}

		$lines[] = '';
		$lines[] = 'Flags:';

		foreach ( $report['flags'] as $key => $flag ) {
			$examples = array_map( fn( $v ) => is_array( $v ) ? implode( '+', $v ) : (string) $v, $flag['examples'] );
			$lines[]  = sprintf( '- %s: %d [%s]', $labels[ $key ] ?? $key, $flag['count'], implode( ', ', $examples ) );
		}

		$lines[] = '';
		$lines[] = sprintf( '%d ms, %s MB peak', $report['time_ms'], $report['memory_peak_mb'] );

		return implode( "\n", $lines );
	}

	/**
	 * Sport line of the text report: what SportsPress says, where it goes, this site's SL sport.
	 *
	 * @param array $sport get_sport() output.
	 *
	 * @return string
	 */
	private static function format_sport( array $sport ): string {
		if ( '' === $sport['preset'] ) {
			$from = 'SportsPress unknown (sport setting gone, result columns match no known sport)';
		} else {
			$from = 'SportsPress ' . $sport['preset'] . ( 'fingerprint' === $sport['source'] ? ' (guessed from the result columns, sport setting gone)' : '' );
		}

		if ( 'fl' === $sport['route'] ) {
			$to = 'Football Leagues importer, not Sports Leagues';
		} elseif ( 'individual' === $sport['route'] ) {
			$to = 'player vs player, not supported';
		} else {
			$to = 'Sports Leagues ' . ( '' === $sport['sport'] ? 'unknown' : $sport['sport'] );
		}

		$site = '' === $sport['site_sport'] ? 'not set' : $sport['site_sport'];

		return sprintf( '%s -> %s | this site: %s%s', $from, $to, $site, $sport['matches'] ? '' : ' (differs)' );
	}

	/**
	 * Points line of the text report. No rule is ever guessed: an unread rule says why.
	 *
	 * @param array $rule get_points_rule() output.
	 *
	 * @return string
	 */
	private static function format_points_rule( array $rule ): string {
		if ( '' === $rule['column'] ) {
			return 'none (no points column)';
		}

		$column = sprintf( 'column %s', $rule['column'] ) . ( count( $rule['columns'] ) > 1 ? ' of ' . implode( ', ', $rule['columns'] ) : '' );

		if ( $rule['unresolved'] ) {
			return sprintf( '%s, not read - %s has no condition and fewer than %d games to read one from. No guessed rule is imported.', $column, implode( ', ', $rule['unresolved'] ), self::OUTCOME_INFER_MIN );
		}

		if ( ! $rule['points'] ) {
			return $column . ', not read - two outcomes of one kind give different points (SportsPress does not say which is overtime and which is a shootout). No guessed rule is imported.';
		}

		$names = [
			'points_ft_win'  => 'win',
			'points_ov_win'  => 'OT/SO win',
			'points_draw'    => 'draw',
			'points_ft_loss' => 'loss',
			'points_ov_loss' => 'OT/SO loss',
		];
		$parts = [];

		foreach ( $names as $key => $name ) {
			if ( isset( $rule['points'][ $key ] ) ) {
				$parts[] = $name . ' ' . $rule['points'][ $key ];
			}
		}

		return $column . ': ' . implode( ', ', $parts );
	}
}
