<?php
/**
 * Sport Setup history: every change to the `sports_leagues_config` option, as a readable summary.
 *
 * Hooks the option itself (`add_option_` / `update_option_`), so every writer is logged: Sport Setup tab saves,
 * preset loads, importers (`fill_empty()`), the API setups, SL Kit and third-party code. Known writers name
 * themselves with with_source(); any other write gets a source from the request (REST route, WP-CLI, cron, admin page).
 *
 * Entries keep structured changes (keys, IDs, values), turned into text when shown, so an entry reads right after
 * a language switch. Newest first, at most MAX_ENTRIES, in one option that isn't autoloaded.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sports Leagues :: Config History.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Config_History {

	/**
	 * Option holding the entries (newest first).
	 *
	 * @var string
	 */
	public const OPTION = 'sports_leagues_config_history';

	/**
	 * Entries kept.
	 *
	 * @var int
	 */
	public const MAX_ENTRIES = 50;

	/**
	 * Lines one entry shows before "+N more".
	 *
	 * @var int
	 */
	public const MAX_LINES = 20;

	/**
	 * Config keys holding lists of { name, id } items, matched by ID.
	 *
	 * @var string[]
	 */
	public const LIST_KEYS = [ 'position', 'roster_groups', 'game_player_groups', 'staff_roster_groups', 'game_staff_groups', 'official_groups', 'tournament_types', 'game_team_stats' ];

	/**
	 * Source of the write in progress (see with_source()). '' = derived from the request.
	 *
	 * @var string
	 */
	private static $source = '';

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 */
	protected $plugin = null;

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;
		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 */
	public function hooks() {
		add_action( 'add_option_' . Sports_Leagues_Config::$key, [ $this, 'on_add_option' ], 10, 2 );
		add_action( 'update_option_' . Sports_Leagues_Config::$key, [ $this, 'on_update_option' ], 10, 2 );
	}

	/**
	 * Run a config write under a named source: `tab:{tab}`, `preset:{sport}`, `import:{importer}`, `api:{name}`.
	 *
	 * @param string   $source Source code.
	 * @param callable $write  The write.
	 *
	 * @return mixed What $write returns.
	 */
	public static function with_source( string $source, callable $write ) {

		$previous     = self::$source;
		self::$source = $source;

		try {
			return $write();
		} finally {
			self::$source = $previous;
		}
	}

	/**
	 * The option row was created.
	 *
	 * @param string $option Option name.
	 * @param mixed  $value  New value.
	 */
	public function on_add_option( $option, $value ) {
		$this->record( [], $value );
	}

	/**
	 * The option row changed (WordPress skips this when the value is the same).
	 *
	 * @param mixed $old_value Old value.
	 * @param mixed $value     New value.
	 */
	public function on_update_option( $old_value, $value ) {
		$this->record( $old_value, $value );
	}

	/**
	 * Store one entry for a write, when it changed something.
	 *
	 * @param mixed $old_value Old value.
	 * @param mixed $value     New value.
	 */
	private function record( $old_value, $value ): void {

		$changes = $this->get_changes( is_array( $old_value ) ? $old_value : [], is_array( $value ) ? $value : [] );

		if ( empty( $changes ) ) {
			return;
		}

		$user    = wp_get_current_user();
		$entries = self::get_entries();

		array_unshift(
			$entries,
			[
				'time'    => time(),
				'user'    => (int) $user->ID,
				'login'   => (string) $user->user_login,
				'source'  => '' === self::$source ? $this->get_request_source() : self::$source,
				'changes' => $changes,
			]
		);

		// Read on the Support page only.
		update_option( self::OPTION, array_slice( $entries, 0, self::MAX_ENTRIES ), false );
	}

	/**
	 * Stored entries, newest first.
	 *
	 * @return array[]
	 */
	public static function get_entries(): array {

		$entries = get_option( self::OPTION, [] );

		return is_array( $entries ) ? array_values( array_filter( $entries, 'is_array' ) ) : [];
	}

	/**
	 * Where a write without a named source came from.
	 *
	 * @return string
	 */
	private function get_request_source(): string {

		if ( defined( 'WP_CLI' ) && WP_CLI ) {
			return 'cli';
		}

		if ( wp_doing_cron() ) {
			return 'cron';
		}

		if ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
			$route = $GLOBALS['wp']->query_vars['rest_route'] ?? '';

			return 'rest:' . sanitize_text_field( (string) $route );
		}

		// phpcs:disable WordPress.Security.NonceVerification.Recommended -- a label for the log, nothing is acted on.
		if ( wp_doing_ajax() ) {
			return 'ajax:' . sanitize_key( wp_unslash( $_REQUEST['action'] ?? '' ) );
		}

		if ( is_admin() ) {
			global $pagenow;

			return 'admin:' . sanitize_key( wp_unslash( $_GET['page'] ?? (string) $pagenow ) );
		}
		// phpcs:enable WordPress.Security.NonceVerification.Recommended

		return 'other';
	}

	/**
	 * Structured changes between two config values, in Sport Setup order; unknown keys come last as one change.
	 *
	 * @param array $old_config Old config.
	 * @param array $new_config New config.
	 *
	 * @return array[]
	 */
	public function get_changes( array $old_config, array $new_config ): array {

		$known   = array_merge( ...array_values( Sports_Leagues_Config::get_tab_keys() ) );
		$changes = [];
		$other   = [];

		foreach ( array_unique( array_merge( $known, array_keys( $old_config ), array_keys( $new_config ) ) ) as $config_key ) {
			$config_key = (string) $config_key;
			$old_value  = $old_config[ $config_key ] ?? null;
			$new_value  = $new_config[ $config_key ] ?? null;

			if ( $old_value === $new_value ) {
				continue;
			}

			if ( ! in_array( $config_key, $known, true ) ) {
				$other[] = $config_key;
				continue;
			}

			if ( in_array( $config_key, self::LIST_KEYS, true ) ) {
				$change = $this->get_list_change( $config_key, (array) $old_value, (array) $new_value );
			} elseif ( 'roster_status' === $config_key ) {
				$change = $this->get_strings_change( (array) $old_value, (array) $new_value );
			} elseif ( str_starts_with( $config_key, 'standing_str__' ) ) {
				$change = $this->get_column_change( $old_value, $new_value );
			} elseif ( 'format' === $config_key ) {
				$change = $this->get_format_change( $old_value, $new_value );
			} else {
				$change = [
					'type' => 'value',
					'from' => is_scalar( $old_value ) ? (string) $old_value : null,
					'to'   => is_scalar( $new_value ) ? (string) $new_value : null,
				];

				$change = $change['from'] === $change['to'] ? [] : $change;
			}

			if ( $change ) {
				$changes[] = [ 'key' => $config_key ] + $change;
			}
		}

		if ( $other ) {
			$changes[] = [
				'key'  => '',
				'type' => 'other',
				'keys' => $other,
			];
		}

		return $changes;
	}

	/**
	 * List change by item ID: added, removed (positions: with the players holding it), renamed, field edits
	 * (abbreviation, colour) and "reordered" when the kept items changed order.
	 *
	 * @param string $config_key Config key.
	 * @param array  $old_items  Old list.
	 * @param array  $new_items  New list.
	 *
	 * @return array Empty when nothing a reader would see changed.
	 */
	private function get_list_change( string $config_key, array $old_items, array $new_items ): array {

		$old_by_id = $this->index_items( $old_items );
		$new_by_id = $this->index_items( $new_items );
		$change    = [
			'type'      => 'list',
			'added'     => [],
			'removed'   => [],
			'renamed'   => [],
			'edited'    => [],
			'reordered' => false,
		];

		foreach ( $new_by_id as $item_id => $item ) {
			if ( ! isset( $old_by_id[ $item_id ] ) ) {
				$change['added'][] = [
					'id'   => (string) $item_id,
					'name' => $item['name'],
				];
				continue;
			}

			$old_item = $old_by_id[ $item_id ];

			if ( $old_item['name'] !== $item['name'] ) {
				$change['renamed'][] = [
					'id'   => (string) $item_id,
					'from' => $old_item['name'],
					'to'   => $item['name'],
				];
			}

			foreach ( [ 'abbr', 'color' ] as $field ) {
				if ( $old_item[ $field ] !== $item[ $field ] ) {
					$change['edited'][] = [
						'name'  => $item['name'],
						'field' => $field,
						'from'  => $old_item[ $field ],
						'to'    => $item[ $field ],
					];
				}
			}
		}

		$removed_ids = array_diff( array_keys( $old_by_id ), array_keys( $new_by_id ) );
		$counts      = ( 'position' === $config_key && $removed_ids ) ? sports_leagues()->player->get_position_counts() : [];

		foreach ( $removed_ids as $item_id ) {
			$removed = [
				'id'   => (string) $item_id,
				'name' => $old_by_id[ $item_id ]['name'],
			];

			if ( 'position' === $config_key ) {
				$removed['players'] = $counts[ (string) $item_id ] ?? 0;
			}

			$change['removed'][] = $removed;
		}

		$kept_old = array_values( array_intersect( array_map( 'strval', array_keys( $old_by_id ) ), array_map( 'strval', array_keys( $new_by_id ) ) ) );
		$kept_new = array_values( array_intersect( array_map( 'strval', array_keys( $new_by_id ) ), array_map( 'strval', array_keys( $old_by_id ) ) ) );

		$change['reordered'] = $kept_old !== $kept_new;

		if ( ! $change['added'] && ! $change['removed'] && ! $change['renamed'] && ! $change['edited'] && ! $change['reordered'] ) {
			return [];
		}

		return $change;
	}

	/**
	 * Items keyed by ID (an item without one uses its name, as Sport Setup does).
	 *
	 * @param array $items List items.
	 *
	 * @return array ID => { name, abbr, color }.
	 */
	private function index_items( array $items ): array {

		$by_id = [];

		foreach ( $items as $item ) {
			if ( ! is_array( $item ) ) {
				continue;
			}

			$name    = is_scalar( $item['name'] ?? '' ) ? (string) ( $item['name'] ?? '' ) : '';
			$item_id = is_scalar( $item['id'] ?? '' ) ? (string) ( $item['id'] ?? '' ) : '';
			$item_id = '' === $item_id ? $name : $item_id;

			if ( '' === $item_id || isset( $by_id[ $item_id ] ) ) {
				continue;
			}

			$by_id[ $item_id ] = [
				'name'  => $name,
				'abbr'  => is_scalar( $item['abbr'] ?? '' ) ? (string) ( $item['abbr'] ?? '' ) : '',
				'color' => is_scalar( $item['color'] ?? '' ) ? (string) ( $item['color'] ?? '' ) : '',
			];
		}

		return $by_id;
	}

	/**
	 * Change of a plain string list (roster statuses): added, removed, reordered.
	 *
	 * @param array $old_list Old list.
	 * @param array $new_list New list.
	 *
	 * @return array
	 */
	private function get_strings_change( array $old_list, array $new_list ): array {

		$old_list = array_values( array_unique( array_map( 'strval', array_filter( $old_list, 'is_scalar' ) ) ) );
		$new_list = array_values( array_unique( array_map( 'strval', array_filter( $new_list, 'is_scalar' ) ) ) );

		$change = [
			'type'      => 'strings',
			'added'     => array_values( array_diff( $new_list, $old_list ) ),
			'removed'   => array_values( array_diff( $old_list, $new_list ) ),
			'reordered' => array_values( array_intersect( $old_list, $new_list ) ) !== array_values( array_intersect( $new_list, $old_list ) ),
		];

		return ( $change['added'] || $change['removed'] || $change['reordered'] ) ? $change : [];
	}

	/**
	 * Change of one standing column's name / abbreviation.
	 *
	 * @param mixed $old_value Old { name, abbr }.
	 * @param mixed $new_value New { name, abbr }.
	 *
	 * @return array
	 */
	private function get_column_change( $old_value, $new_value ): array {

		$change = [ 'type' => 'column' ];

		foreach ( [ 'name', 'abbr' ] as $field ) {
			$from = is_array( $old_value ) && is_scalar( $old_value[ $field ] ?? '' ) ? (string) ( $old_value[ $field ] ?? '' ) : '';
			$to   = is_array( $new_value ) && is_scalar( $new_value[ $field ] ?? '' ) ? (string) ( $new_value[ $field ] ?? '' ) : '';

			if ( $from !== $to ) {
				$change[ $field ] = [
					'from' => $from,
					'to'   => $to,
				];
			}
		}

		return count( $change ) > 1 ? $change : [];
	}

	/**
	 * Game format change: each changed field with its old and new value as text (score buttons as "+3 Three").
	 * An empty format = the sport preset's one, shown as "not set".
	 *
	 * @param mixed $old_value Old stored format.
	 * @param mixed $new_value New stored format.
	 *
	 * @return array { type: format, fields: { field: { from, to } } }, empty when nothing changed.
	 * @since 0.15.0
	 */
	private function get_format_change( $old_value, $new_value ): array {

		$flatten = static function ( $format ): array {
			$fields = [];

			foreach ( is_array( $format ) ? $format : [] as $key => $value ) {
				if ( 'score_actions' === $key ) {
					$fields[ $key ] = implode(
						', ',
						array_map(
							static function ( $action ) {
								return is_array( $action ) ? sprintf( '%+d %s', (int) ( $action['points'] ?? 0 ), (string) ( $action['label'] ?? '' ) ) : '';
							},
							(array) $value
						)
					);
				} elseif ( 'extras' === $key ) {
					$fields[ $key ] = implode( ', ', array_filter( (array) $value, 'is_scalar' ) );
				} elseif ( is_array( $value ) ) {
					foreach ( $value as $field => $field_value ) {
						$fields[ $key . '.' . $field ] = is_scalar( $field_value ) ? (string) $field_value : '';
					}
				} elseif ( is_scalar( $value ) ) {
					$fields[ $key ] = (string) $value;
				}
			}

			return $fields;
		};

		$old    = $flatten( $old_value );
		$new    = $flatten( $new_value );
		$fields = [];

		foreach ( array_unique( array_merge( array_keys( $old ), array_keys( $new ) ) ) as $field ) {
			if ( ( $old[ $field ] ?? '' ) !== ( $new[ $field ] ?? '' ) ) {
				$fields[ $field ] = [
					'from' => $old[ $field ] ?? '',
					'to'   => $new[ $field ] ?? '',
				];
			}
		}

		return $fields ? [
			'type'   => 'format',
			'fields' => $fields,
		] : [];
	}

	/*
	|--------------------------------------------------------------------------
	| Text
	|--------------------------------------------------------------------------
	*/

	/**
	 * The newest entries as plain text, for the Support page and the copied System Info.
	 *
	 * @param int $limit Entries.
	 *
	 * @return string '' when nothing is recorded.
	 */
	public function get_text( int $limit = self::MAX_ENTRIES ): string {

		$blocks = [];

		foreach ( array_slice( self::get_entries(), 0, $limit ) as $entry ) {
			$lines = $this->get_entry_lines( $entry );

			if ( count( $lines ) > self::MAX_LINES ) {
				$more  = count( $lines ) - self::MAX_LINES;
				$lines = array_slice( $lines, 0, self::MAX_LINES );

				/* translators: %d: number of change lines not shown. */
				$lines[] = sprintf( _n( '+%d more', '+%d more', $more, 'sports-leagues' ), $more );
			}

			$blocks[] = $this->get_entry_heading( $entry ) . "\n  " . implode( "\n  ", $lines );
		}

		return implode( "\n", $blocks );
	}

	/**
	 * "2026-11-16 14:05 (12:05 UTC) · admin · Sport Setup, Sport tab".
	 *
	 * @param array $entry Entry.
	 *
	 * @return string
	 */
	private function get_entry_heading( array $entry ): string {

		$time     = absint( $entry['time'] ?? 0 );
		$site     = wp_date( 'Y-m-d H:i', $time );
		$utc      = gmdate( 'Y-m-d', $time ) === wp_date( 'Y-m-d', $time ) ? gmdate( 'H:i', $time ) : gmdate( 'Y-m-d H:i', $time );
		$login    = (string) ( $entry['login'] ?? '' );
		$user_ref = '' === $login ? __( 'no user', 'sports-leagues' ) : $login;

		/* translators: 1: date and time in the site's time zone, 2: the same time in UTC, 3: user login, 4: where the change came from. */
		return sprintf( __( '%1$s (%2$s UTC) · %3$s · %4$s', 'sports-leagues' ), $site, $utc, $user_ref, $this->get_source_label( (string) ( $entry['source'] ?? '' ) ) );
	}

	/**
	 * Readable source.
	 *
	 * @param string $source Source code.
	 *
	 * @return string
	 */
	public function get_source_label( string $source ): string {

		[ $kind, $detail ] = array_pad( explode( ':', $source, 2 ), 2, '' );

		switch ( $kind ) {
			case 'tab':
				$tabs = [
					'sport'    => __( 'Sport', 'sports-leagues' ),
					'stats'    => __( 'Stats', 'sports-leagues' ),
					'events'   => __( 'Events', 'sports-leagues' ),
					'standing' => __( 'Standing', 'sports-leagues' ),
				];

				/* translators: %s: Sport Setup tab name. */
				return sprintf( __( 'Sport Setup, %s tab', 'sports-leagues' ), $tabs[ $detail ] ?? $detail );

			case 'preset':
				return __( 'Sport Setup preset', 'sports-leagues' );

			case 'import':
				if ( 'sportspress' === $detail ) {
					return __( 'SportsPress import', 'sports-leagues' );
				}

				if ( '' === $detail ) {
					return __( 'Import', 'sports-leagues' );
				}

				/* translators: %s: importer name. */
				return sprintf( __( 'Import (%s)', 'sports-leagues' ), $detail );

			case 'api':
				/* translators: %s: API name, e.g. nba. */
				return sprintf( __( 'API-Sports %s setup', 'sports-leagues' ), strtoupper( $detail ) );

			case 'cli':
				return 'WP-CLI';

			case 'cron':
				return 'WP-Cron';

			case 'rest':
				/* translators: %s: REST route. */
				return sprintf( __( 'REST request %s', 'sports-leagues' ), $detail );

			case 'ajax':
				/* translators: %s: AJAX action. */
				return sprintf( __( 'AJAX request %s', 'sports-leagues' ), $detail );

			case 'admin':
				/* translators: %s: admin page slug. */
				return sprintf( __( 'Admin page %s', 'sports-leagues' ), $detail );
		}

		return __( 'Other code', 'sports-leagues' );
	}

	/**
	 * One line per changed key; a preset load starts with "Loaded the X preset".
	 *
	 * @param array $entry Entry.
	 *
	 * @return string[]
	 */
	public function get_entry_lines( array $entry ): array {

		$lines  = [];
		$source = (string) ( $entry['source'] ?? '' );

		if ( str_starts_with( $source, 'preset:' ) ) {
			/* translators: %s: sport name. */
			$lines[] = sprintf( __( 'Loaded the %s preset', 'sports-leagues' ), $this->get_sport_title( substr( $source, 7 ) ) );
		}

		foreach ( (array) ( $entry['changes'] ?? [] ) as $change ) {
			if ( is_array( $change ) ) {
				$lines[] = $this->get_change_line( $change );
			}
		}

		return $lines;
	}

	/**
	 * One change as text.
	 *
	 * @param array $change Change.
	 *
	 * @return string
	 */
	private function get_change_line( array $change ): string {

		$config_key = (string) ( $change['key'] ?? '' );

		switch ( $change['type'] ?? '' ) {
			case 'other':
				/* translators: %s: comma-separated config keys. */
				return sprintf( __( 'Other keys changed: %s', 'sports-leagues' ), implode( ', ', (array) ( $change['keys'] ?? [] ) ) );

			case 'list':
				$parts = $this->get_list_parts( $change );
				break;

			case 'strings':
				$parts = [];

				if ( ! empty( $change['added'] ) ) {
					/* translators: %s: comma-separated names. */
					$parts[] = sprintf( __( 'added %s', 'sports-leagues' ), implode( ', ', (array) $change['added'] ) );
				}

				if ( ! empty( $change['removed'] ) ) {
					/* translators: %s: comma-separated names. */
					$parts[] = sprintf( __( 'removed %s', 'sports-leagues' ), implode( ', ', (array) $change['removed'] ) );
				}

				if ( ! empty( $change['reordered'] ) ) {
					$parts[] = __( 'reordered', 'sports-leagues' );
				}
				break;

			case 'column':
				$parts = [];

				foreach ( [ 'name', 'abbr' ] as $field ) {
					if ( isset( $change[ $field ] ) ) {
						$parts[] = sprintf(
							/* translators: 1: "name" or "abbreviation", 2: old value, 3: new value. */
							__( '%1$s %2$s → %3$s', 'sports-leagues' ),
							'name' === $field ? __( 'name', 'sports-leagues' ) : __( 'abbreviation', 'sports-leagues' ),
							$this->quote( $change[ $field ]['from'] ?? '' ),
							$this->quote( $change[ $field ]['to'] ?? '' )
						);
					}
				}
				break;

			case 'format':
				$parts = [];

				foreach ( (array) ( $change['fields'] ?? [] ) as $field => $values ) {
					$parts[] = sprintf(
						/* translators: 1: game format field name, 2: old value, 3: new value. */
						__( '%1$s %2$s → %3$s', 'sports-leagues' ),
						$this->get_format_field_label( (string) $field ),
						$this->get_value_text( '', $values['from'] ?? null ),
						$this->get_value_text( '', $values['to'] ?? null )
					);
				}
				break;

			default:
				/* translators: 1: old value, 2: new value. */
				$parts = [ sprintf( __( '%1$s → %2$s', 'sports-leagues' ), $this->get_value_text( $config_key, $change['from'] ?? null ), $this->get_value_text( $config_key, $change['to'] ?? null ) ) ];
		}

		/* translators: 1: Sport Setup setting name, 2: what changed in it. */
		return sprintf( __( '%1$s: %2$s', 'sports-leagues' ), $this->get_key_label( $config_key ), implode( '; ', $parts ) );
	}

	/**
	 * Parts of a list change line.
	 *
	 * @param array $change List change.
	 *
	 * @return string[]
	 */
	private function get_list_parts( array $change ): array {

		$parts = [];

		if ( ! empty( $change['added'] ) ) {
			/* translators: %s: comma-separated item names. */
			$parts[] = sprintf( __( 'added %s', 'sports-leagues' ), implode( ', ', wp_list_pluck( (array) $change['added'], 'name' ) ) );
		}

		if ( ! empty( $change['removed'] ) ) {
			$names = [];

			foreach ( (array) $change['removed'] as $item ) {
				$names[] = isset( $item['players'] )
					/* translators: 1: position name, 2: number of players. */
					? sprintf( _n( '%1$s (%2$d player)', '%1$s (%2$d players)', (int) $item['players'], 'sports-leagues' ), $item['name'], (int) $item['players'] )
					: $item['name'];
			}

			/* translators: %s: comma-separated item names. */
			$parts[] = sprintf( __( 'removed %s', 'sports-leagues' ), implode( ', ', $names ) );
		}

		foreach ( (array) ( $change['renamed'] ?? [] ) as $item ) {
			/* translators: 1: old name, 2: new name, 3: item ID. */
			$parts[] = sprintf( __( 'renamed %1$s → %2$s (ID %3$s)', 'sports-leagues' ), $item['from'], $item['to'], $item['id'] );
		}

		foreach ( (array) ( $change['edited'] ?? [] ) as $item ) {
			if ( 'color' === $item['field'] ) {
				/* translators: 1: item name, 2: old colour, 3: new colour. */
				$parts[] = sprintf( __( 'colour of %1$s: %2$s → %3$s', 'sports-leagues' ), $item['name'], $this->get_color_text( $item['from'] ), $this->get_color_text( $item['to'] ) );
			} else {
				/* translators: 1: item name, 2: old abbreviation, 3: new abbreviation. */
				$parts[] = sprintf( __( 'abbreviation of %1$s: %2$s → %3$s', 'sports-leagues' ), $item['name'], $this->quote( $item['from'] ), $this->quote( $item['to'] ) );
			}
		}

		if ( ! empty( $change['reordered'] ) ) {
			$parts[] = __( 'reordered', 'sports-leagues' );
		}

		return $parts;
	}

	/**
	 * Setting name, as Sport Setup shows it.
	 *
	 * @param string $config_key Config key.
	 *
	 * @return string
	 */
	private function get_key_label( string $config_key ): string {

		$labels = [
			'sport'                => __( 'Sport', 'sports-leagues' ),
			'position'             => __( 'Positions', 'sports-leagues' ),
			'roster_status'        => __( 'Roster statuses', 'sports-leagues' ),
			'roster_groups'        => __( 'Roster groups', 'sports-leagues' ),
			'game_player_groups'   => __( 'Game groups', 'sports-leagues' ),
			'staff_roster_groups'  => __( 'Staff roster groups', 'sports-leagues' ),
			'game_staff_groups'    => __( 'Staff game groups', 'sports-leagues' ),
			'official_groups'      => __( 'Official groups', 'sports-leagues' ),
			'tournament_types'     => __( 'Tournament types', 'sports-leagues' ),
			'num_of_periods'       => __( 'Periods', 'sports-leagues' ),
			'overtimes_hide'       => __( 'Overtime', 'sports-leagues' ),
			'penalty_hide'         => __( 'Shootout', 'sports-leagues' ),
			'format'               => __( 'Game format', 'sports-leagues' ),
			'game_team_stats'      => __( 'Team stats', 'sports-leagues' ),
			'points_ft_win'        => __( 'Points: Full-time win', 'sports-leagues' ),
			'points_ov_win'        => __( 'Points: Overtime win', 'sports-leagues' ),
			'points_pen_win'       => __( 'Points: Shootout win', 'sports-leagues' ),
			'points_draw'          => __( 'Points: Draw', 'sports-leagues' ),
			'points_pen_loss'      => __( 'Points: Shootout loss', 'sports-leagues' ),
			'points_ov_loss'       => __( 'Points: Overtime loss', 'sports-leagues' ),
			'points_ft_loss'       => __( 'Points: Full-time loss', 'sports-leagues' ),
			'standing_points_hide' => __( 'Points for results', 'sports-leagues' ),
			'bonus_points_hide'    => __( 'Bonus points', 'sports-leagues' ),
			'team_series_w'        => __( 'Form letter: Win', 'sports-leagues' ),
			'team_series_d'        => __( 'Form letter: Draw', 'sports-leagues' ),
			'team_series_l'        => __( 'Form letter: Loss', 'sports-leagues' ),
		];

		if ( str_starts_with( $config_key, 'standing_str__' ) ) {
			/* translators: %s: standing column key, e.g. pts. */
			return sprintf( __( 'Standing column %s', 'sports-leagues' ), substr( $config_key, 14 ) );
		}

		return $labels[ $config_key ] ?? $config_key;
	}

	/**
	 * Game format field name, as the Game format card shows it.
	 *
	 * @param string $field Flattened field (`periods.short`).
	 *
	 * @return string
	 * @since 0.15.0
	 */
	private function get_format_field_label( string $field ): string {

		$labels = [
			'type'                => __( 'played in', 'sports-leagues' ),
			'periods.word'        => __( 'period name', 'sports-leagues' ),
			'periods.short'       => __( 'period short label', 'sports-leagues' ),
			'periods.length_sec'  => __( 'period length (seconds)', 'sports-leagues' ),
			'periods.clock'       => __( 'clock', 'sports-leagues' ),
			'overtime.short'      => __( 'overtime short label', 'sports-leagues' ),
			'overtime.length_sec' => __( 'overtime length (seconds)', 'sports-leagues' ),
			'overtime.max'        => __( 'overtimes at most', 'sports-leagues' ),
			'shootout.word'       => __( 'shootout name', 'sports-leagues' ),
			'sets.points_to'      => __( 'set won at', 'sports-leagues' ),
			'sets.decider_to'     => __( 'deciding set won at', 'sports-leagues' ),
			'sets.win_by'         => __( 'lead to win a set', 'sports-leagues' ),
			'score_actions'       => __( 'score buttons', 'sports-leagues' ),
			'extras'              => __( 'extras', 'sports-leagues' ),
		];

		return $labels[ $field ] ?? $field;
	}

	/**
	 * A single value as text.
	 *
	 * @param string      $config_key Config key.
	 * @param string|null $value      Value (null = missing).
	 *
	 * @return string
	 */
	private function get_value_text( string $config_key, ?string $value ): string {

		if ( str_ends_with( $config_key, '_hide' ) ) {
			// Overtime / Shootout / Points for results / Bonus points: 'hide' = off.
			return 'hide' === $value ? __( 'off', 'sports-leagues' ) : __( 'on', 'sports-leagues' );
		}

		if ( null === $value || '' === $value ) {
			return __( 'not set', 'sports-leagues' );
		}

		if ( 'sport' === $config_key ) {
			return $this->get_sport_title( $value );
		}

		return is_numeric( $value ) ? $value : $this->quote( $value );
	}

	/**
	 * Sport title by slug.
	 *
	 * @param string $slug Sport slug.
	 *
	 * @return string
	 */
	private function get_sport_title( string $slug ): string {

		foreach ( Sports_Leagues_Config::get_sports_available() as $sport ) {
			if ( $sport['slug'] === $slug ) {
				return wp_specialchars_decode( $sport['title'] );
			}
		}

		return $slug;
	}

	/**
	 * Position colour name ('' = the default).
	 *
	 * @param string $color Colour key.
	 *
	 * @return string
	 */
	private function get_color_text( string $color ): string {

		$names = [
			'blue'   => __( 'Blue', 'sports-leagues' ),
			'green'  => __( 'Green', 'sports-leagues' ),
			'amber'  => __( 'Amber', 'sports-leagues' ),
			'red'    => __( 'Red', 'sports-leagues' ),
			'purple' => __( 'Purple', 'sports-leagues' ),
			'teal'   => __( 'Teal', 'sports-leagues' ),
			'pink'   => __( 'Pink', 'sports-leagues' ),
			'gray'   => __( 'Grey', 'sports-leagues' ),
		];

		return '' === $color ? __( 'default', 'sports-leagues' ) : ( $names[ $color ] ?? $color );
	}

	/**
	 * A value in quotes, or "empty".
	 *
	 * @param string $value Value.
	 *
	 * @return string
	 */
	private function quote( string $value ): string {
		/* translators: %s: a value in quotes. */
		return '' === $value ? __( 'empty', 'sports-leagues' ) : sprintf( __( '"%s"', 'sports-leagues' ), $value );
	}
}
