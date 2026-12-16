<?php
/**
 * Sports Leagues Event.
 *
 * @since   0.5.15
 * @package Sports_Leagues
 */

class Sports_Leagues_Event {

	/**
	 * Parent plugin class.
	 *
	 * @var    Sports_Leagues
	 * @since  0.5.15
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
	 *
	 * @since  0.5.15
	 */
	public function hooks() {
		// Game Events are saved through Sport Setup (`sports-leagues/v1/sport-setup/save`, tab=events) since 0.15.0.
	}

	/**
	 * Values each display place stores. The 2nd value (on, no time) is what a legacy '' meant: every
	 * render path shows an event whose place is anything but 'no'.
	 *
	 * `show_in_timeline` (Premium's Game Timeline block, Events style) reads the same way: a type saved
	 * before the key existed shows.
	 *
	 * @since 0.15.0
	 *
	 * @return array Option key => allowed values.
	 */
	public static function get_place_values(): array {
		return [
			'show_in_game_header'      => [ 'no', 'player_icon', 'player_icon_time' ],
			'show_in_players_block'    => [ 'no', 'icon', 'icon_time' ],
			'show_in_commentary_block' => [ 'no', 'yes' ],
			'show_in_timeline'         => [ 'no', 'yes' ],
		];
	}

	/**
	 * How often each event type is used in `sl_events`.
	 *
	 * Exact case (owner pick, session 47): every render path matches a type case-sensitively, while the
	 * column's `_ci` collation would fold `Period` and `period` together.
	 *
	 * `no_player` = events with no player (API imports): the game header and player list never show those
	 * (get_game_events_to_render(), render_event()). A temporary player (`temp__…` in `params`) counts as one.
	 *
	 * @since 0.15.0
	 *
	 * @return array Type => [ 'events' => int, 'games' => int, 'no_player' => int ].
	 */
	public function get_usage_counts(): array {

		global $wpdb;

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery -- admin screen payload + save guard, must be live.
		$rows = $wpdb->get_results( "SELECT CAST(type AS BINARY) AS type_bin, COUNT(*) AS events, COUNT(DISTINCT game_id) AS games, SUM(player_id = 0 AND LEFT(params, 6) <> 'temp__') AS no_player FROM {$wpdb->sl_events} GROUP BY type_bin", ARRAY_A );

		$counts = [];

		foreach ( $rows ?: [] as $row ) {
			$counts[ (string) $row['type_bin'] ] = [
				'events'    => (int) $row['events'],
				'games'     => (int) $row['games'],
				'no_player' => (int) $row['no_player'],
			];
		}

		return $counts;
	}

	/**
	 * Check a posted Game Events list (Sport Setup, tab=events) before anything is written.
	 *
	 * - a stored slug is the type's identity: kept as is, its row starts from the stored one, so keys the
	 *   post leaves out (Premium's while Premium is off, `api_slug`) stay;
	 * - a new slug: letters, digits, `_` and `-`, at most 100; no two slugs equal or equal but for case
	 *   (a case-only pair that is already stored stays);
	 * - icon: '' or a slug of get_event_icons() (an unknown icon already stored on that type stays);
	 * - the 4 places: get_place_values(), legacy '' becomes the "on, no time" value;
	 * - `icon_color`: '' or a hex colour;
	 * - `commentary_block_mid_bg` (the classic Commentary's middle colour, retired in 0.15.0): a posted value
	 *   is ignored, a stored one stays;
	 * - `custom_svg` ("Your own SVG"): rebuilt by sanitize_custom_svg(), refused when no shape is left;
	 * - unknown scalar keys kept as text;
	 * - a stored type that the post drops is refused while `sl_events` holds it (exact case).
	 *
	 * @since 0.15.0
	 *
	 * @param mixed $posted Posted list.
	 *
	 * @return array|WP_Error Event rows to store.
	 */
	public function sanitize_events( $posted ) {

		if ( ! is_array( $posted ) || ! array_is_list( $posted ) ) {
			return new WP_Error( 'sl_event_invalid', __( 'Game events must be a list.', 'sports-leagues' ), [ 'status' => 400 ] );
		}

		$stored = [];

		foreach ( (array) self::get_value( 'events', [] ) as $stored_event ) {
			if ( is_array( $stored_event ) && isset( $stored_event['name'] ) && '' !== (string) $stored_event['name'] ) {
				$stored[ (string) $stored_event['name'] ] = $stored_event;
			}
		}

		$known      = [ 'name', 'displayName', 'icon', 'custom_icon', 'custom_icon_id', 'custom_svg', 'show_in_game_header', 'show_in_players_block', 'show_in_commentary_block', 'show_in_timeline', 'icon_color', 'commentary_block_mid_bg', 'kind', 'id' ];
		$icon_slugs = wp_list_pluck( $this->get_event_icons(), 'slug' );
		$events     = [];
		$seen       = [];

		foreach ( $posted as $row ) {

			if ( ! is_array( $row ) ) {
				return new WP_Error( 'sl_event_invalid', __( 'Each game event must be an object.', 'sports-leagues' ), [ 'status' => 400 ] );
			}

			$name      = isset( $row['name'] ) && is_scalar( $row['name'] ) ? trim( (string) $row['name'] ) : '';
			$is_stored = '' !== $name && isset( $stored[ $name ] );

			if ( ! $is_stored && ! preg_match( '/^[A-Za-z0-9_-]{1,100}$/', $name ) ) {
				return new WP_Error(
					'sl_event_slug_invalid',
					/* translators: %s: event slug as posted. */
					sprintf( __( 'Event slug "%s" can only hold letters, digits, "_" and "-".', 'sports-leagues' ), $name ),
					[ 'status' => 400 ]
				);
			}

			$lower = strtolower( $name );

			if ( isset( $seen[ $lower ] ) && ! ( $is_stored && isset( $stored[ $seen[ $lower ] ] ) && $seen[ $lower ] !== $name ) ) {
				return new WP_Error(
					'sl_event_slug_taken',
					/* translators: %s: event slug. */
					sprintf( __( 'Event slug "%s" is already used by another event type.', 'sports-leagues' ), $name ),
					[ 'status' => 400 ]
				);
			}

			$seen[ $lower ] = $name;

			$event = $is_stored ? $stored[ $name ] : [];
			unset( $event['id'] );

			foreach ( $row as $key => $value ) {
				if ( ! in_array( $key, $known, true ) && preg_match( '/^[A-Za-z0-9_]{1,64}$/', (string) $key ) && ( is_scalar( $value ) || null === $value ) ) {
					$event[ $key ] = sanitize_text_field( (string) $value );
				}
			}

			$event['name']        = $name;
			$event['displayName'] = array_key_exists( 'displayName', $row ) && is_scalar( $row['displayName'] ) ? sanitize_text_field( (string) $row['displayName'] ) : (string) ( $event['displayName'] ?? '' );

			if ( array_key_exists( 'icon', $row ) ) {
				$icon = is_scalar( $row['icon'] ) ? (string) $row['icon'] : '';

				if ( '' !== $icon && ! in_array( $icon, $icon_slugs, true ) && ! ( $is_stored && (string) ( $stored[ $name ]['icon'] ?? '' ) === $icon ) ) {
					return new WP_Error(
						'sl_event_icon_unknown',
						/* translators: %1$s: icon slug, %2$s: event slug. */
						sprintf( __( 'Unknown icon "%1$s" on event "%2$s".', 'sports-leagues' ), $icon, $name ),
						[ 'status' => 400 ]
					);
				}

				$event['icon'] = $icon;
			}

			if ( array_key_exists( 'custom_icon', $row ) ) {
				$event['custom_icon'] = is_scalar( $row['custom_icon'] ) ? esc_url_raw( (string) $row['custom_icon'] ) : '';
			}

			if ( array_key_exists( 'custom_icon_id', $row ) ) {
				$event['custom_icon_id'] = is_scalar( $row['custom_icon_id'] ) && absint( $row['custom_icon_id'] ) ? (string) absint( $row['custom_icon_id'] ) : '';
			}

			if ( array_key_exists( 'custom_svg', $row ) ) {
				$svg = self::sanitize_custom_svg( $row['custom_svg'] );

				if ( is_wp_error( $svg ) ) {
					return new WP_Error(
						$svg->get_error_code(),
						/* translators: %1$s: event slug, %2$s: why the SVG was refused. */
						sprintf( __( 'Your own SVG on event "%1$s": %2$s', 'sports-leagues' ), $name, $svg->get_error_message() ),
						[ 'status' => 400 ]
					);
				}

				$event['custom_svg'] = $svg;
			}

			foreach ( self::get_place_values() as $place => $allowed ) {
				if ( array_key_exists( $place, $row ) ) {
					$value = is_scalar( $row[ $place ] ) ? (string) $row[ $place ] : '';

					if ( '' === $value ) {
						$value = $allowed[1];
					} elseif ( ! in_array( $value, $allowed, true ) ) {
						return new WP_Error(
							'sl_event_place_invalid',
							/* translators: %1$s: setting key, %2$s: event slug. */
							sprintf( __( 'Invalid value for "%1$s" on event "%2$s".', 'sports-leagues' ), $place, $name ),
							[ 'status' => 400 ]
						);
					}

					$event[ $place ] = $value;
				} elseif ( ! in_array( $place, [ 'show_in_commentary_block', 'show_in_timeline' ], true ) && ! isset( $event[ $place ] ) ) {
					$event[ $place ] = 'no';
				}
			}

			foreach ( [ 'icon_color' ] as $color_key ) {
				if ( array_key_exists( $color_key, $row ) ) {
					$color = is_scalar( $row[ $color_key ] ) ? trim( (string) $row[ $color_key ] ) : '';

					if ( '' !== $color && ! sanitize_hex_color( $color ) ) {
						return new WP_Error(
							'sl_event_color_invalid',
							/* translators: %1$s: setting key, %2$s: event slug. */
							sprintf( __( 'Invalid colour for "%1$s" on event "%2$s".', 'sports-leagues' ), $color_key, $name ),
							[ 'status' => 400 ]
						);
					}

					$event[ $color_key ] = $color;
				}
			}

			// Kind: Normal is stored as no key, so the rows of every other type stay as they were.
			if ( array_key_exists( 'kind', $row ) ) {
				$kind = is_scalar( $row['kind'] ) ? (string) $row['kind'] : null;

				if ( null === $kind || ! in_array( $kind, self::get_kind_values(), true ) ) {
					return new WP_Error(
						'sl_event_kind_invalid',
						/* translators: %s: event slug. */
						sprintf( __( 'Invalid kind on event "%s".', 'sports-leagues' ), $name ),
						[ 'status' => 400 ]
					);
				}

				if ( '' === $kind ) {
					unset( $event['kind'] );
				} else {
					$event['kind'] = $kind;
				}
			}

			$events[] = $event;
		}

		// Delete guard: a used type stays (deleting it would hide its events on every game page).
		$removed = array_diff( array_map( 'strval', array_keys( $stored ) ), wp_list_pluck( $events, 'name' ) );
		$usage   = $removed ? $this->get_usage_counts() : [];
		$in_use  = [];

		foreach ( $removed as $type ) {
			if ( ! empty( $usage[ $type ]['events'] ) ) {
				$in_use[ $type ] = $usage[ $type ]['events'];
			}
		}

		if ( $in_use ) {
			return new WP_Error(
				'sl_event_in_use',
				/* translators: %s: comma-separated event slugs. */
				sprintf( __( 'Used in games, so they can\'t be deleted: %s', 'sports-leagues' ), implode( ', ', array_keys( $in_use ) ) ),
				[
					'status' => 400,
					'types'  => $in_use,
				]
			);
		}

		return $events;
	}

	/**
	 * Kinds of event type: '' = Normal ( one player or none ), `substitution` = the player coming on
	 * ( `player_id` ) + the player going off ( `sl_events.player_out` ).
	 *
	 * @since 0.15.0
	 *
	 * @return string[]
	 */
	public static function get_kind_values(): array {
		return [ '', 'substitution' ];
	}

	/**
	 * Is this event type ( exact name ) a substitution in Sport Setup?
	 *
	 * @since 0.15.0
	 *
	 * @param string $type Event type name.
	 *
	 * @return bool
	 */
	public static function is_substitution_type( string $type ): bool {

		if ( '' === $type ) {
			return false;
		}

		foreach ( (array) self::get_value( 'events', [] ) as $event_option ) {
			if ( is_array( $event_option ) && (string) ( $event_option['name'] ?? '' ) === $type ) {
				return 'substitution' === ( $event_option['kind'] ?? '' );
			}
		}

		return false;
	}

	/**
	 * A player reference as `sl_events.player_out` stores it: a player ID or a `temp__N` key, '' for anything else.
	 *
	 * @since 0.15.0
	 *
	 * @param mixed $value Posted value.
	 *
	 * @return string
	 */
	public static function sanitize_player_ref( $value ): string {

		$value = is_scalar( $value ) ? trim( (string) $value ) : '';

		if ( preg_match( '/^temp__[A-Za-z0-9_-]{1,40}$/', $value ) ) {
			return $value;
		}

		return self::get_player_post_id( $value ) ? (string) absint( $value ) : '';
	}

	/**
	 * A posted player reference as a player ID: the ID when it names an `sl_player` post, else 0 ( a `temp__`
	 * key, an empty value, any other post ). The public game page prints the title of the post an event names,
	 * so a role user mustn't be able to point one at a draft page ( SL-BUG-158 ).
	 *
	 * @since 0.15.0
	 *
	 * @param mixed $value Posted value.
	 *
	 * @return int
	 */
	public static function get_player_post_id( $value ): int {

		$value = is_scalar( $value ) ? trim( (string) $value ) : '';

		if ( ! ctype_digit( $value ) || ! absint( $value ) ) {
			return 0;
		}

		return 'sl_player' === get_post_type( absint( $value ) ) ? absint( $value ) : 0;
	}

	/**
	 * Names of the Sport Setup event types of kind Substitution.
	 *
	 * @since 0.15.0
	 *
	 * @return string[]
	 */
	public static function get_substitution_types(): array {

		$types = [];

		foreach ( (array) self::get_value( 'events', [] ) as $event_option ) {
			if ( is_array( $event_option ) && 'substitution' === ( $event_option['kind'] ?? '' ) && '' !== (string) ( $event_option['name'] ?? '' ) ) {
				$types[] = (string) $event_option['name'];
			}
		}

		return $types;
	}

	/**
	 * The game's substitutions that name both players, in game order ( sorting, then ID ): an event of a
	 * Substitution type with `player_out`. Old single-player substitutions and events of a type no longer
	 * of kind Substitution are left out - they swap nobody.
	 *
	 * @since 0.15.0
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return array[] Each [ 'id' => int, 'type' => string, 'team' => int, 'time' => string,
	 *                 'on' => string ( player ID or `temp__N` ), 'off' => string ( same ) ].
	 */
	public function get_game_substitutions( int $game_id ): array {

		global $wpdb;

		$types = self::get_substitution_types();

		if ( ! $game_id || empty( $types ) ) {
			return [];
		}

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT id, type, team_id, time, player_id, params, player_out FROM {$wpdb->prefix}sl_events WHERE game_id = %d AND player_out != '' ORDER BY sorting, id",
				$game_id
			)
		);

		$subs = [];

		foreach ( (array) $rows as $row ) {
			$on  = absint( $row->player_id ) ? (string) absint( $row->player_id ) : self::sanitize_player_ref( $row->params );
			$off = self::sanitize_player_ref( $row->player_out );

			if ( ! in_array( (string) $row->type, $types, true ) || '' === $on || '' === $off || $on === $off ) {
				continue;
			}

			$subs[] = [
				'id'   => absint( $row->id ),
				'type' => (string) $row->type,
				'team' => absint( $row->team_id ),
				'time' => trim( (string) $row->time ),
				'on'   => $on,
				'off'  => $off,
			];
		}

		return $subs;
	}

	/**
	 * A player reference's short name: the player's Short Name, a temporary player's title, '' when gone.
	 *
	 * @since 0.15.0
	 *
	 * @param string $ref          Player ID or `temp__N`.
	 * @param array  $temp_players The game's temporary players ( Sports_Leagues_Game::get_temp_players() ).
	 *
	 * @return string
	 */
	public static function get_player_ref_name( string $ref, array $temp_players ): string {

		if ( str_starts_with( $ref, 'temp__' ) ) {
			return is_object( $temp_players[ $ref ] ?? null ) ? trim( (string) ( $temp_players[ $ref ]->title ?? '' ) ) : '';
		}

		return absint( $ref ) ? Sports_Leagues_Game_Sections::get_player_short_name( absint( $ref ) ) : '';
	}

	/**
	 * Line-ups: each substitution marks both players - an arrow in + the time on the player coming on, an
	 * arrow out + the time on the player going off, the tooltip naming the other one ( FL's way, board 5 ).
	 * Shown whatever the type's Players list place ( owner, step 7.11c-2c ).
	 *
	 * @since 0.15.0
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return array {
	 *     @type array $marks     Player key => [ [ 'dir' => 'in' | 'out', 'icon' => SVG, 'time' => string, 'title' => string ] ],
	 *                            game order.
	 *     @type int[] $event_ids The events shown as marks ( the template leaves their own icon out ).
	 * }
	 */
	public function get_lineup_substitution_marks( int $game_id ): array {

		$output = [
			'marks'     => [],
			'event_ids' => [],
		];

		$subs = $this->get_game_substitutions( $game_id );

		if ( empty( $subs ) ) {
			return $output;
		}

		$temp_players = (array) $this->plugin->game->get_temp_players( $game_id );
		$icons        = [
			'in'  => $this->get_event_icon_svg( [ 'icon' => 'arrow-in' ] ),
			'out' => $this->get_event_icon_svg( [ 'icon' => 'arrow-out' ] ),
		];

		foreach ( $subs as $sub ) {
			$output['event_ids'][] = $sub['id'];

			$output['marks'][ $sub['on'] ][] = [
				'dir'   => 'in',
				'icon'  => $icons['in'],
				'time'  => $sub['time'],
				/* translators: %s: name of the player going off. */
				'title' => sprintf( __( 'On for %s', 'sports-leagues' ), self::get_player_ref_name( $sub['off'], $temp_players ) ),
			];

			$output['marks'][ $sub['off'] ][] = [
				'dir'   => 'out',
				'icon'  => $icons['out'],
				'time'  => $sub['time'],
				/* translators: %s: name of the player coming on. */
				'title' => sprintf( __( 'Replaced by %s', 'sports-leagues' ), self::get_player_ref_name( $sub['on'], $temp_players ) ),
			];
		}

		return $output;
	}

	/**
	 * Store checked Game Events (sanitize_events()) - other keys of the option stay.
	 *
	 * @since 0.15.0
	 *
	 * @param array $events Event rows.
	 */
	public function save_events( array $events ): void {

		$option = get_option( 'sports_leagues_event', [] );
		$option = is_array( $option ) ? $option : [];

		$option['events'] = $events;

		// Read on every game page (header, player list, commentary): autoload.
		update_option( 'sports_leagues_event', $option, true );
	}

	/**
	 * Reads one key of the option row ( `all` = the whole row ).
	 *
	 * @since  0.5.15
	 *
	 * @param  string $key     Options array key
	 * @param  mixed  $default Optional default value
	 * @return mixed           Option value
	 */
	public static function get_value( $key = '', $default = false ) {

		$opts = get_option( 'sports_leagues_event', $default );

		$val = $default;

		if ( 'all' === $key ) {
			$val = $opts;
		} elseif ( is_array( $opts ) && array_key_exists( $key, $opts ) && false !== $opts[ $key ] ) {
			$val = $opts[ $key ];
		}

		return $val;
	}

	/**
	 * Built-in event icons (board 5j): single-colour SVGs in `icons/`, drawn inline so they take a colour.
	 *
	 * Sport keys follow Sports_Leagues_Config::get_sports_available() ('all' = every sport). Colour = the
	 * icon's default ('' = the theme's text colour).
	 *
	 * @since 0.15.0
	 *
	 * @return array Slug => [ sport, color, label ].
	 */
	private static function get_builtin_icons(): array {
		return [
			'arrow-in'     => [ 'all', '#439328', __( 'Substitution in', 'sports-leagues' ) ],
			'arrow-out'    => [ 'all', '#F44336', __( 'Substitution out', 'sports-leagues' ) ],
			'substitution' => [ 'all', '', __( 'Substitution', 'sports-leagues' ) ],
			'yellow-card'  => [ 'all', '#AD8200', __( 'Yellow card', 'sports-leagues' ) ],
			'red-card'     => [ 'all', '#F44336', __( 'Red card', 'sports-leagues' ) ],
			'yellow-red'   => [ 'all', '#F44336', __( 'Second yellow', 'sports-leagues' ) ],
			'foul'         => [ 'all', '', __( 'Foul', 'sports-leagues' ) ],
			'injury'       => [ 'all', '', __( 'Injury', 'sports-leagues' ) ],
			'timeout'      => [ 'all', '', __( 'Timeout', 'sports-leagues' ) ],
			'review'       => [ 'all', '', __( 'Video review', 'sports-leagues' ) ],
			'period'       => [ 'all', '', __( 'Period start / end', 'sports-leagues' ) ],
			'assist'       => [ 'all', '', __( 'Assist', 'sports-leagues' ) ],
			'star'         => [ 'all', '#AD8200', __( 'Player of the game', 'sports-leagues' ) ],
			'goal'         => [ 'all', '', __( 'Goal', 'sports-leagues' ) ],
			'suspension'   => [ 'all', '', __( 'Suspension / penalty', 'sports-leagues' ) ],
			'hand'         => [ 'all', '', __( 'Block / save', 'sports-leagues' ) ],
			'basket-ball'  => [ 'basketball', '#D65A1E', __( 'Basket (any score)', 'sports-leagues' ) ],
			'bb-1'         => [ 'basketball', '#D65A1E', __( 'Free throw (1)', 'sports-leagues' ) ],
			'bb-2'         => [ 'basketball', '#D65A1E', __( '2 points', 'sports-leagues' ) ],
			'bb-3'         => [ 'basketball', '#D65A1E', __( '3 points', 'sports-leagues' ) ],
			'bb-rebound'   => [ 'basketball', '#D65A1E', __( 'Rebound', 'sports-leagues' ) ],
			'bb-tech'      => [ 'basketball', '', __( 'Technical foul', 'sports-leagues' ) ],
			'hb-ball'      => [ 'handball', '', __( 'Goal (handball)', 'sports-leagues' ) ],
			'hb-7m'        => [ 'handball', '', __( '7-metre throw', 'sports-leagues' ) ],
			'rb-ball'      => [ 'rugby', '', __( 'Rugby ball', 'sports-leagues' ) ],
			'rb-try'       => [ 'rugby', '', __( 'Try', 'sports-leagues' ) ],
			'rb-kick'      => [ 'rugby', '', __( 'Conversion / kick at goal', 'sports-leagues' ) ],
			'am'           => [ 'football', '#A0682C', __( 'Football', 'sports-leagues' ) ],
			'am-6'         => [ 'football', '#A0682C', __( 'Touchdown (6)', 'sports-leagues' ) ],
			'am-1'         => [ 'football', '#A0682C', __( 'Extra point (1)', 'sports-leagues' ) ],
			'am-2'         => [ 'football', '#A0682C', __( 'Two-point conversion', 'sports-leagues' ) ],
			'am-3'         => [ 'football', '#A0682C', __( 'Field goal (3)', 'sports-leagues' ) ],
			'am-goal'      => [ 'football', '#A0682C', __( 'Goal posts', 'sports-leagues' ) ],
			'am-sf'        => [ 'football', '#A0682C', __( 'Safety', 'sports-leagues' ) ],
			'am-int'       => [ 'football', '#A0682C', __( 'Interception', 'sports-leagues' ) ],
			'am-fumble'    => [ 'football', '#A0682C', __( 'Fumble', 'sports-leagues' ) ],
			'puck'         => [ 'ice_hockey', '', __( 'Puck', 'sports-leagues' ) ],
			'ih-goal'      => [ 'ice_hockey', '', __( 'Goal (hockey net)', 'sports-leagues' ) ],
			'ck-ball'      => [ 'cricket', '#F44336', __( 'Cricket ball', 'sports-leagues' ) ],
			'ck-wicket'    => [ 'cricket', '', __( 'Wicket (out)', 'sports-leagues' ) ],
			'ck-4'         => [ 'cricket', '#F44336', __( 'Four', 'sports-leagues' ) ],
			'ck-6'         => [ 'cricket', '#F44336', __( 'Six', 'sports-leagues' ) ],
			'ck-bat'       => [ 'cricket', '', __( 'Fifty / hundred', 'sports-leagues' ) ],
			'vb-ball'      => [ 'volleyball', '', __( 'Point', 'sports-leagues' ) ],
			'vb-ace'       => [ 'volleyball', '', __( 'Ace (serve)', 'sports-leagues' ) ],
			'vb-spike'     => [ 'volleyball', '', __( 'Attack / kill', 'sports-leagues' ) ],
		];
	}

	/**
	 * Get predefined event icons.
	 *
	 * @since 0.5.15
	 * @since 0.15.0 Board 5j set (46 icons) with `color` (default, '' = text colour) and `label`.
	 * @return array
	 */
	public function get_event_icons() {

		static $options = null;

		if ( null === $options ) {

			$options = [];

			foreach ( self::get_builtin_icons() as $slug => $icon ) {
				$options[] = [
					'slug'  => $slug,
					'url'   => Sports_Leagues::url( 'icons/' . $slug . '.svg' ),
					'sport' => $icon[0],
					'color' => $icon[1],
					'label' => $icon[2],
				];
			}

			/**
			 * Extend list of predefined icons.
			 *
			 * @param array  List default icons.
			 *
			 * @since 0.5.15
			 */
			$options = apply_filters( 'sports-leagues/config/event_icons_default', $options );
		}

		return $options;
	}

	/**
	 * Icons for the Game Events tab: every icon of get_event_icons(), built-in ones with their path data
	 * so the admin draws them inline in the event's colour (as get_event_icon_svg() does on the site).
	 * Filter-added or filter-overridden icons have no paths: the admin shows their image.
	 *
	 * @since 0.15.0
	 *
	 * @return array List of [ slug, url, sport, color, label, paths ].
	 */
	public function get_admin_icons(): array {

		$builtins = self::get_builtin_icons();
		$icons    = [];

		foreach ( $this->get_event_icons() as $icon ) {

			$slug  = (string) ( $icon['slug'] ?? '' );
			$url   = (string) ( $icon['url'] ?? '' );
			$paths = [];

			if ( '' === $slug ) {
				continue;
			}

			if ( isset( $builtins[ $slug ] ) && Sports_Leagues::url( 'icons/' . $slug . '.svg' ) === $url ) {
				$svg = file_get_contents( Sports_Leagues::dir( 'icons/' . $slug . '.svg' ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- plugin's own file.

				if ( $svg && preg_match_all( '#<path\s[^>]*\bd="([^"]+)"#', $svg, $matches ) ) {
					$paths = $matches[1];
				}
			}

			$icons[] = [
				'slug'  => $slug,
				'url'   => esc_url_raw( $url ),
				'sport' => (string) ( $icon['sport'] ?? 'all' ),
				'color' => sanitize_hex_color( $icon['color'] ?? '' ) ?: '',
				'label' => (string) ( $icon['label'] ?? $slug ),
				'paths' => $paths,
			];
		}

		return $icons;
	}

	/**
	 * Inline SVG of an event's built-in icon or its own pasted SVG (`custom_svg`), in the event's colour
	 * (`icon_color`), else the built-in icon's default, else the text colour.
	 *
	 * Returns '' for an uploaded or filter-added icon (callers print its URL as before) and for no icon.
	 * Inline, not a CSS mask: a mask image is fetched in CORS mode and draws nothing from a cross-origin
	 * asset CDN (owner pick, session 47).
	 *
	 * @since 0.15.0
	 *
	 * @param array  $event_option One row of the `sports_leagues_event` option.
	 * @param string $css_class    Extra class on the <svg>.
	 *
	 * @return string SVG markup (escaped), or ''.
	 */
	public function get_event_icon_svg( array $event_option, string $css_class = '' ): string {

		static $inner = [];

		$slug     = (string) ( $event_option['icon'] ?? '' );
		$builtins = self::get_builtin_icons();

		// A filter may point a built-in slug at another file: print that one as an image.
		if ( ! isset( $builtins[ $slug ] ) || $this->get_icon_url_by_slug( $slug ) !== Sports_Leagues::url( 'icons/' . $slug . '.svg' ) ) {

			// No icon of the list: the event's own SVG, if any. Its shapes carry fill / stroke = currentColor
			// or none, painted from the colour by `.sl-event-icon--own` (core `_icons.scss`).
			$own = '' === $this->get_icon_url_by_slug( $slug ) ? self::get_clean_custom_svg( $event_option['custom_svg'] ?? '' ) : '';

			if ( '' === $own ) {
				return '';
			}

			$color = sanitize_hex_color( $event_option['icon_color'] ?? '' );

			// $own starts with "<svg " (built by sanitize_custom_svg()): our attributes go in front of its own.
			return sprintf(
				'<svg class="%s"%s aria-hidden="true" focusable="false"%s',
				esc_attr( trim( 'sl-event-icon sl-event-icon--own ' . $css_class ) ),
				$color ? ' style="color:' . esc_attr( $color ) . ';--sl-event-icon-color:' . esc_attr( $color ) . '"' : '',
				substr( $own, 4 )
			);
		}

		if ( ! isset( $inner[ $slug ] ) ) {
			$svg = file_get_contents( Sports_Leagues::dir( 'icons/' . $slug . '.svg' ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- plugin's own file.

			// Closing tags, not "/>": WP 7.2 wp_kses() drops the slash outside an <svg>, so the next path nests and isn't drawn.
			$inner[ $slug ] = ( $svg && preg_match( '#^<svg[^>]*>(.*)</svg>\s*$#s', $svg, $matches ) ) ? str_replace( '/>', '></path>', $matches[1] ) : '';
		}

		if ( '' === $inner[ $slug ] ) {
			return '';
		}

		$color = sanitize_hex_color( $event_option['icon_color'] ?? '' ) ?: $builtins[ $slug ][1];

		return sprintf(
			'<svg class="%s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"%s aria-hidden="true" focusable="false">%s</svg>',
			esc_attr( trim( 'sl-event-icon ' . $css_class ) ),
			// `color` alone loses to a parent's `color: … !important` (Premium scoreboard): the CSS paints from the variable.
			$color ? ' style="color:' . esc_attr( $color ) . ';--sl-event-icon-color:' . esc_attr( $color ) . '"' : '',
			wp_kses(
				$inner[ $slug ],
				[
					'path' => [
						'd'      => true,
						'fill'   => true,
						'stroke' => true,
					],
				]
			)
		);
	}

	/**
	 * An event's icon as ready markup: the inline SVG, or the uploaded image (also a listed slug a filter
	 * points at another file) as an <img>.
	 *
	 * @since 0.15.0
	 *
	 * @param array $event_option One row of the `sports_leagues_event` option.
	 *
	 * @return string Icon markup (escaped), or '' when the event has no icon.
	 */
	public function get_event_icon_html( array $event_option ): string {

		$svg = $this->get_event_icon_svg( $event_option );

		if ( '' !== $svg ) {
			return $svg;
		}

		$url = esc_url( $this->get_event_icon_url( $event_option ) );

		return '' === $url ? '' : '<img class="sl-event-icon-img" src="' . $url . '" alt="" loading="lazy">';
	}

	/**
	 * URL of an event's icon for code that draws it as an image (game editor, the fallback branch of the
	 * printers): a listed icon, else the event's own SVG as a data URI (sanitized again here), else the
	 * uploaded image.
	 *
	 * @since 0.15.0
	 *
	 * @param array $event_option One row of the `sports_leagues_event` option.
	 *
	 * @return string URL, or ''.
	 */
	public function get_event_icon_url( array $event_option ): string {

		$url = empty( $event_option['icon'] ) ? '' : (string) $this->get_icon_url_by_slug( $event_option['icon'] );

		if ( '' === $url ) {
			$own = self::get_clean_custom_svg( $event_option['custom_svg'] ?? '' );

			if ( '' !== $own ) {
				$url = 'data:image/svg+xml,' . rawurlencode( $own );
			} elseif ( ! empty( $event_option['custom_icon'] ) ) {
				$url = (string) $event_option['custom_icon'];
			}
		}

		return $url;
	}

	/**
	 * A stored `custom_svg` sanitized again (once per request), '' when it fails.
	 *
	 * The option may be written by other code than sanitize_events(), so nothing stored is printed as is.
	 *
	 * @since 0.15.0
	 *
	 * @param mixed $svg Stored value.
	 *
	 * @return string Clean SVG, or ''.
	 */
	private static function get_clean_custom_svg( $svg ): string {

		static $clean = [];

		if ( ! is_string( $svg ) || '' === trim( $svg ) ) {
			return '';
		}

		$key = md5( $svg );

		if ( ! isset( $clean[ $key ] ) ) {
			$result        = self::sanitize_custom_svg( $svg );
			$clean[ $key ] = is_string( $result ) ? $result : '';
		}

		return $clean[ $key ];
	}

	/**
	 * "Your own SVG": rebuild a pasted SVG from its shapes only (owner pick, session 47).
	 *
	 * Nothing of the input is passed through: a new SVG is written from what survives.
	 * - elements: `path`, `circle`, `rect`, `line`, `polyline`, `polygon`, `ellipse`, `g` (SVG namespace or
	 *   none); anything else is dropped with all it holds (script, style, foreignObject, a, use, image, defs,
	 *   title, editor metadata);
	 * - attributes: the element's geometry, `transform`, `stroke-width`, `stroke-linecap`, `stroke-linejoin`,
	 *   `fill-rule`, `clip-rule`, each checked against its value pattern; no namespaced attribute (xlink:href),
	 *   no `on*`, `style`, `class`, `id`, `href`;
	 * - paint: single colour. Every shape gets an explicit `fill` and `stroke` of `currentColor` or `none`
	 *   (inherited from its parents as SVG does, default fill on / stroke off), so the event colour paints it
	 *   and a theme's `svg path { fill: … }` can't;
	 * - root: `viewBox` (4 numbers; else from `width` / `height`; else 0 0 24 24) + the inheritable stroke
	 *   attributes;
	 * - a DOCTYPE without an internal subset is skipped; entity declarations are refused.
	 *
	 * @since 0.15.0
	 *
	 * @param mixed $svg Pasted SVG code.
	 *
	 * @return string|WP_Error Clean SVG ('' for an empty input), or why it was refused.
	 */
	public static function sanitize_custom_svg( $svg ) {

		if ( ! is_scalar( $svg ) ) {
			return new WP_Error( 'sl_event_svg_invalid', __( 'the SVG must be text.', 'sports-leagues' ) );
		}

		$svg = trim( (string) $svg );

		if ( '' === $svg ) {
			return '';
		}

		if ( strlen( $svg ) > 32768 ) {
			return new WP_Error( 'sl_event_svg_too_big', __( 'the code is over 32 KB. Icons are usually under 5 KB.', 'sports-leagues' ) );
		}

		if ( ! class_exists( 'DOMDocument' ) ) {
			return new WP_Error( 'sl_event_svg_no_dom', __( 'this server has no PHP DOM extension, which the check needs.', 'sports-leagues' ) );
		}

		if ( false !== stripos( $svg, '<!ENTITY' ) ) {
			return new WP_Error( 'sl_event_svg_entity', __( 'the code declares XML entities.', 'sports-leagues' ) );
		}

		// Illustrator and Inkscape exports start with a DOCTYPE: skip it (no internal subset, see above).
		$svg = preg_replace( '/<!DOCTYPE[^>\[]*>/i', '', $svg );

		$doc  = new DOMDocument();
		$prev = libxml_use_internal_errors( true );
		$ok   = $doc->loadXML( $svg, LIBXML_NONET );

		libxml_clear_errors();
		libxml_use_internal_errors( $prev );

		$root = $ok ? $doc->documentElement : null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- DOM API.

		if ( ! $root || 'svg' !== $root->localName || ! self::is_svg_namespace( $root ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- DOM API.
			return new WP_Error( 'sl_event_svg_invalid', __( 'this isn\'t SVG code. Paste the whole <svg>…</svg> element.', 'sports-leagues' ) );
		}

		$paint = self::get_svg_paint( $root, [ 'currentColor', 'none' ] );
		$count = 0;
		$inner = self::get_svg_shapes( $root, $paint, 0, $count );

		if ( '' === $inner ) {
			return new WP_Error( 'sl_event_svg_empty', __( 'no shape left to draw. Only path, circle, rect, line, polyline, polygon, ellipse and g are kept.', 'sports-leagues' ) );
		}

		$view_box = preg_split( '/[\s,]+/', trim( (string) $root->getAttribute( 'viewBox' ) ) );

		if ( 4 !== count( $view_box ) || array_filter( $view_box, [ __CLASS__, 'is_not_svg_number' ] ) ) {
			// Kept as the checked strings, not floats: PHP 7.4 prints a float with the locale's decimal comma.
			$width    = preg_replace( '/px$/', '', trim( $root->getAttribute( 'width' ) ) );
			$height   = preg_replace( '/px$/', '', trim( $root->getAttribute( 'height' ) ) );
			$view_box = ! self::is_not_svg_number( $width ) && ! self::is_not_svg_number( $height ) && (float) $width > 0 && (float) $height > 0 ? [ '0', '0', $width, $height ] : [ '0', '0', '24', '24' ];
		}

		return sprintf(
			'<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s"%s>%s</svg>',
			esc_attr( implode( ' ', $view_box ) ),
			self::get_svg_attributes( $root, [] ),
			$inner
		);
	}

	/**
	 * Shapes under an SVG node, rebuilt (sanitize_custom_svg()).
	 *
	 * @since 0.15.0
	 *
	 * @param DOMNode $node   Parent node.
	 * @param array   $paint  Inherited [ fill, stroke ].
	 * @param int     $depth  Nesting depth of `g`.
	 * @param int     $count  Elements written so far.
	 *
	 * @return string Markup.
	 */
	private static function get_svg_shapes( DOMNode $node, array $paint, int $depth, int &$count ): string {

		$geometry = [
			'path'     => [ 'd' ],
			'circle'   => [ 'cx', 'cy', 'r' ],
			'ellipse'  => [ 'cx', 'cy', 'rx', 'ry' ],
			'rect'     => [ 'x', 'y', 'width', 'height', 'rx', 'ry' ],
			'line'     => [ 'x1', 'y1', 'x2', 'y2' ],
			'polyline' => [ 'points' ],
			'polygon'  => [ 'points' ],
			'g'        => [],
		];

		$html = '';

		foreach ( $node->childNodes as $child ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- DOM API.

			if ( ! $child instanceof DOMElement || ! isset( $geometry[ $child->localName ] ) || ! self::is_svg_namespace( $child ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- DOM API.
				continue;
			}

			if ( ++$count > 500 ) {
				break;
			}

			$tag         = $child->localName; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- DOM API.
			$child_paint = self::get_svg_paint( $child, $paint );

			if ( 'g' === $tag ) {
				$inner = $depth < 10 ? self::get_svg_shapes( $child, $child_paint, $depth + 1, $count ) : '';

				if ( '' !== $inner ) {
					$html .= '<g' . self::get_svg_attributes( $child, [] ) . '>' . $inner . '</g>';
				}

				continue;
			}

			$html .= sprintf(
				'<%1$s%2$s fill="%3$s" stroke="%4$s"/>',
				$tag,
				self::get_svg_attributes( $child, $geometry[ $tag ] ),
				$child_paint[0],
				$child_paint[1]
			);
		}

		return $html;
	}

	/**
	 * An element's fill / stroke as `currentColor` or `none`: 'none' / 'transparent' = none, any other
	 * value = currentColor, missing = inherited.
	 *
	 * @since 0.15.0
	 *
	 * @param DOMElement $element Element.
	 * @param array      $paint   Inherited [ fill, stroke ].
	 *
	 * @return array [ fill, stroke ].
	 */
	private static function get_svg_paint( DOMElement $element, array $paint ): array {

		foreach ( [ 'fill', 'stroke' ] as $index => $attribute ) {
			if ( $element->hasAttribute( $attribute ) ) {
				$value           = strtolower( trim( $element->getAttribute( $attribute ) ) );
				$paint[ $index ] = in_array( $value, [ 'none', 'transparent' ], true ) ? 'none' : 'currentColor';
			}
		}

		return $paint;
	}

	/**
	 * Checked attributes of an SVG element as markup: the given geometry ones + the shared ones.
	 *
	 * @since 0.15.0
	 *
	 * @param DOMElement $element  Element.
	 * @param array      $geometry Geometry attribute names of this element.
	 *
	 * @return string ` name="value"` pairs.
	 */
	private static function get_svg_attributes( DOMElement $element, array $geometry ): string {

		$number = '/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?(?:px|%)?$/';
		$rules  = array_fill_keys( $geometry, $number ) + [
			'transform'       => '/^(?:\s*(?:matrix|translate|scale|rotate|skewX|skewY)\s*\([0-9eE\s,.+-]*\)\s*,?)+$/',
			'stroke-width'    => $number,
			'stroke-linecap'  => '/^(?:butt|round|square)$/',
			'stroke-linejoin' => '/^(?:miter|round|bevel|arcs|miter-clip)$/',
			'fill-rule'       => '/^(?:nonzero|evenodd)$/',
			'clip-rule'       => '/^(?:nonzero|evenodd)$/',
		];

		if ( in_array( 'd', $geometry, true ) ) {
			$rules['d'] = '/^[MmZzLlHhVvCcSsQqTtAa0-9eE\s,.+-]+$/';
		}

		if ( in_array( 'points', $geometry, true ) ) {
			$rules['points'] = '/^[0-9eE\s,.+-]+$/';
		}

		$html = '';

		foreach ( $rules as $name => $pattern ) {
			// getAttribute() reads only an attribute with no namespace: `xlink:href` and the like never get here.
			$value = $element->hasAttribute( $name ) ? trim( $element->getAttribute( $name ) ) : '';

			if ( '' !== $value && preg_match( $pattern, $value ) ) {
				$html .= ' ' . $name . '="' . esc_attr( $value ) . '"';
			}
		}

		return $html;
	}

	/**
	 * Whether an element is in the SVG namespace (or in none, for a pasted fragment without xmlns).
	 *
	 * @since 0.15.0
	 *
	 * @param DOMNode $node Element.
	 *
	 * @return bool
	 */
	private static function is_svg_namespace( DOMNode $node ): bool {
		return null === $node->namespaceURI || 'http://www.w3.org/2000/svg' === $node->namespaceURI; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- DOM API.
	}

	/**
	 * Array filter: a viewBox part that isn't a plain number.
	 *
	 * @since 0.15.0
	 *
	 * @param string $part Part.
	 *
	 * @return bool
	 */
	private static function is_not_svg_number( $part ): bool {
		return ! preg_match( '/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/', (string) $part );
	}

	/**
	 * Get event icon URL.
	 *
	 * @param string $slug
	 *
	 * @return string
	 * @since 0.5.15
	 */
	public function get_icon_url_by_slug( $slug ) {

		$url = '';

		$icons = $this->get_event_icons();

		foreach ( $icons as $icon ) {
			if ( $slug === $icon['slug'] ) {
				$url = $icon['url'];
				break;
			}
		}

		return $url;
	}

	/**
	 * Get event options.
	 *
	 * @return array (name => icon)
	 * @since 0.5.15
	 */
	public function get_options() {

		$options = [];
		$events  = self::get_value( 'events' );

		if ( ! empty( $events ) && is_array( $events ) ) {
			foreach ( $events as $event ) {

				if ( empty( $event['name'] ) ) {
					continue;
				}

				$options[ $event['name'] ] = $this->get_event_icon_url( $event );
			}
		}

		return $options;
	}

	/**
	 * Event types for the game editor (0.15.0 5b.5), in Sport Setup order.
	 *
	 * `noTeam`: every event of the type saved on this site has no team (the API importers' `period`
	 * rows), so the editor's event dialog picks "No team" for it. The column's `_ci` collation folds
	 * case here on purpose, unlike get_usage_counts(): it only pre-picks a toggle, and an imported
	 * `period` must count for a Sport Setup type named `Period`.
	 *
	 * @since 0.15.0
	 * @return array List of [ name, displayName, icon (URL or data URI), color ('' = text colour), noTeam ].
	 */
	public function get_editor_event_types(): array {

		global $wpdb;

		$types    = [];
		$events   = self::get_value( 'events' );
		$builtins = self::get_builtin_icons();

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery -- the game editor's payload, must be live.
		$teamless = $wpdb->get_col( "SELECT LOWER(type) FROM {$wpdb->sl_events} GROUP BY type HAVING SUM(team_id <> 0) = 0" );
		$teamless = array_flip( array_map( 'strval', $teamless ?: [] ) );

		foreach ( is_array( $events ) ? $events : [] as $event ) {

			if ( ! is_array( $event ) || empty( $event['name'] ) ) {
				continue;
			}

			$slug = (string) ( $event['icon'] ?? '' );

			$types[] = [
				'name'        => (string) $event['name'],
				'displayName' => (string) ( $event['displayName'] ?? '' ),
				'icon'        => $this->get_event_icon_url( $event ),
				'color'       => (string) ( sanitize_hex_color( $event['icon_color'] ?? '' ) ?: ( $builtins[ $slug ][1] ?? '' ) ),
				'noTeam'      => isset( $teamless[ strtolower( (string) $event['name'] ) ] ),
				'kind'        => (string) ( $event['kind'] ?? '' ),
			];
		}

		return $types;
	}

	/**
	 * Get Events for Configurator
	 *
	 * @return array
	 * @since 0.7.1
	 */
	public function get_configurator_events() {

		$parsed_events = [];

		// Get Saved Events
		$game_events = self::get_value( 'events' );

		$parsed_fields = [
			'name'                  => '',
			'icon'                  => '',
			'custom_icon'           => '',
			'custom_icon_id'        => '',
			'custom_svg'            => '',
			'show_in_game_header'   => '',
			'show_in_players_block' => '',
			'icon_color'            => '',
			'kind'                  => '',
		];

		/**
		 * Extend list of events.
		 *
		 * @param array  List default parsed events.
		 *
		 * @since 0.7.1
		 */
		$parsed_fields = apply_filters( 'sports-leagues/config/event_parsed_fields', $parsed_fields );

		if ( ! empty( $game_events ) && is_array( $game_events ) ) {
			foreach ( $game_events as $event_index => $game_event ) {
				$game_event = wp_parse_args(
					$game_event,
					$parsed_fields
				);

				$game_event['id'] = $event_index;
				$parsed_events[]  = $game_event;
			}
		}

		return $parsed_events;
	}

	/**
	 * Save Game events
	 *
	 * @param WP_Post $post
	 * @param array   $game_data
	 * @param array   $posted
	 *
	 * @since 0.5.15
	 */
	public function save_game_events( $post, $game_data, $posted ) {

		global $wpdb;

		$table = $wpdb->prefix . 'sl_events';

		/*
		|--------------------------------------------------------------------
		| Get Events from POST data - not posted ( or not a JSON list ) = this game's events stay as stored
		|--------------------------------------------------------------------
		*/
		$posted_events = $posted['_sl_game_events'] ?? null;

		if ( ! is_string( $posted_events ) ) {
			return;
		}

		$events = '' === $posted_events ? [] : json_decode( $posted_events );

		if ( ! is_array( $events ) ) {
			return;
		}

		// Reported live: the Live Desk writes the events. A list posted from a tab opened before Go Live would delete them.
		if ( $this->plugin->game->is_live_locked( (int) $post->ID ) ) {
			return;
		}

		/*
		|--------------------------------------------------------------------
		| Delete not exist events
		|--------------------------------------------------------------------
		*/
		// Get Saved IDs - only this game's own rows can be updated or deleted
		$ids_old = array_map(
			'absint',
			$wpdb->get_col(
				$wpdb->prepare(
					"
					SELECT id
					FROM $table
					WHERE game_id = %d
					",
					$post->ID
				)
			)
		);

		$events = array_values( array_filter( (array) $events, 'is_object' ) );

		// A posted id that isn't one of this game's rows ( a stale form, another game's event ) saves as a new event
		foreach ( $events as $event ) {
			$event->id = in_array( absint( $event->id ?? 0 ), $ids_old, true ) ? absint( $event->id ) : 0;
		}

		$ids_to_delete = array_diff( $ids_old, wp_list_pluck( $events, 'id' ) );

		foreach ( $ids_to_delete as $id ) {
			$wpdb->delete( $table, [ 'id' => $id ] );
		}

		/*
		|--------------------------------------------------------------------
		| Prepare data for save
		|--------------------------------------------------------------------
		*/
		foreach ( $events as $sorting => $event ) {

			$player = is_scalar( $event->player ?? '' ) ? (string) ( $event->player ?? '' ) : '';

			// Prepare data to insert
			$data = [
				'type'        => is_scalar( $event->type ?? '' ) ? sanitize_text_field( (string) ( $event->type ?? '' ) ) : '',
				'game_id'     => $post->ID,
				'team_id'     => absint( $event->team ?? 0 ),
				'team_id_opp' => '',
				'time'        => is_scalar( $event->time ?? '' ) ? sanitize_text_field( (string) ( $event->time ?? '' ) ) : '',
				'player_id'   => self::get_player_post_id( $player ),
				'sorting'     => $sorting,
				'score'       => '',
				'params'      => str_contains( $player, 'temp__' ) ? sanitize_text_field( $player ) : '',
				'comment'     => is_scalar( $event->comment ?? '' ) ? sanitize_textarea_field( (string) ( $event->comment ?? '' ) ) : '',
			];

			// The player going off: substitution types only ( a Normal event keeps the column's default ).
			if ( self::is_substitution_type( $data['type'] ) ) {
				$data['player_out'] = self::sanitize_player_ref( $event->player_out ?? '' );
			}

			if ( $data['team_id'] ) {
				$data['team_id_opp'] = absint( $data['team_id'] ) === absint( $game_data['team_home'] ) ? $game_data['team_away'] : $game_data['team_home'];
			}

			if ( $event->id ) {
				$data['id'] = $event->id;
			}

			/**
			 * Filters event data before save to DB
			 *
			 * @param array   $data
			 * @param WP_Post $post
			 * @param array   $game_data
			 * @param array   $posted
			 * @param object  $event
			 *
			 * @since 0.5.15
			 */
			$data = apply_filters( 'sports-leagues/event/saved_data', $data, $post, $game_data, $posted, $event );

			// Insert data to DB
			$wpdb->replace( $table, $data );
		}
	}

	/**
	 * Add one event to a game ( the Live Desk; the game editor saves its whole list through save_game_events() ).
	 *
	 * The row is built as the editor builds it and runs through the same `sports-leagues/event/saved_data`
	 * filter, with an event object of the editor's shape ( Premium fills `score` from it ).
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $event   { type: event name, team: team ID ( one of the game's, 0 = none ), player: player ID
	 *                       or `temp__N`, time: display text, comment, score: "home:away" text, sorting: int,
	 *                       player_out: player ID or `temp__N`, kept for a substitution type only }.
	 *
	 * @return int|WP_Error The new event ID.
	 * @since 0.15.0
	 */
	public function add_event( int $game_id, array $event ) {
		global $wpdb;

		$data = $this->get_single_event_data( $game_id, $event );

		if ( is_wp_error( $data ) ) {
			return $data;
		}

		if ( ! $wpdb->insert( $wpdb->sl_events, $data ) ) {
			return new WP_Error( 'sl_event_write_failed', 'The event could not be saved' );
		}

		return (int) $wpdb->insert_id;
	}

	/**
	 * Change one event of a game. Keys not passed keep their stored value.
	 *
	 * @param int   $game_id  Game post ID.
	 * @param int   $event_id Event ID ( must be one of this game's ).
	 * @param array $changes  Keys of add_event()'s `$event`.
	 *
	 * @return true|WP_Error
	 * @since 0.15.0
	 */
	public function update_event( int $game_id, int $event_id, array $changes ) {
		global $wpdb;

		$row = $this->get_game_event( $game_id, $event_id );

		if ( null === $row ) {
			return new WP_Error( 'sl_event_not_found', 'Not an event of this game' );
		}

		$stored = [
			'type'    => $row->type,
			'team'    => (int) $row->team_id,
			'player'  => str_contains( (string) $row->params, 'temp__' ) ? $row->params : (int) $row->player_id,
			'time'    => $row->time,
			'comment' => $row->comment,
			'score'   => $row->score,
			'sorting' => (int) $row->sorting,
		];

		if ( property_exists( $row, 'player_out' ) ) {
			$stored['player_out'] = (string) $row->player_out;
		}

		$data = $this->get_single_event_data( $game_id, array_merge( $stored, $changes ), $event_id );

		// A type that is no longer a substitution clears the player going off.
		if ( property_exists( $row, 'player_out' ) && ! isset( $data['player_out'] ) && ! is_wp_error( $data ) ) {
			$data['player_out'] = '';
		}

		if ( is_wp_error( $data ) ) {
			return $data;
		}

		// Never replace(): it deletes the row and inserts it again, wiping what the data doesn't carry.
		if ( false === $wpdb->update(
			$wpdb->sl_events,
			$data,
			[
				'id'      => $event_id,
				'game_id' => $game_id,
			]
		) ) {
			return new WP_Error( 'sl_event_write_failed', 'The event could not be saved' );
		}

		return true;
	}

	/**
	 * Delete one event of a game.
	 *
	 * @param int $game_id  Game post ID.
	 * @param int $event_id Event ID.
	 *
	 * @return bool True when this game's event was deleted.
	 * @since 0.15.0
	 */
	public function delete_event( int $game_id, int $event_id ): bool {
		global $wpdb;

		return (bool) $wpdb->delete(
			$wpdb->sl_events,
			[
				'id'      => $event_id,
				'game_id' => $game_id,
			],
			[ '%d', '%d' ]
		);
	}

	/**
	 * One event row of a game.
	 *
	 * @param int $game_id  Game post ID.
	 * @param int $event_id Event ID.
	 *
	 * @return object|null The `sl_events` row, null when the game has no such event.
	 * @since 0.15.0
	 */
	public function get_game_event( int $game_id, int $event_id ): ?object {
		global $wpdb;

		$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->sl_events} WHERE id = %d AND game_id = %d", $event_id, $game_id ) );

		return is_object( $row ) ? $row : null;
	}

	/**
	 * Column values of one event, built as save_game_events() builds them, filtered by `sports-leagues/event/saved_data`.
	 *
	 * @param int   $game_id  Game post ID.
	 * @param array $event    See add_event().
	 * @param int   $event_id Stored event ID, 0 = a new event.
	 *
	 * @return array|WP_Error
	 * @since 0.15.0
	 */
	private function get_single_event_data( int $game_id, array $event, int $event_id = 0 ) {

		$post = get_post( $game_id );

		if ( ! $post instanceof WP_Post || 'sl_game' !== $post->post_type ) {
			return new WP_Error( 'sl_event_invalid_game', 'Not a game' );
		}

		$game_data = $this->plugin->game->get_saved_game_data( $game_id );
		$type      = is_scalar( $event['type'] ?? '' ) ? sanitize_text_field( (string) ( $event['type'] ?? '' ) ) : '';
		$team_id   = absint( $event['team'] ?? 0 );
		$teams     = [ absint( $game_data['team_home'] ?? 0 ), absint( $game_data['team_away'] ?? 0 ) ];
		$player    = is_scalar( $event['player'] ?? '' ) ? (string) ( $event['player'] ?? '' ) : '';

		if ( '' === $type ) {
			return new WP_Error( 'sl_event_invalid_type', 'An event needs a type' );
		}

		if ( $team_id && ! in_array( $team_id, $teams, true ) ) {
			return new WP_Error( 'sl_event_invalid_team', 'Not a team of this game' );
		}

		// The editor's event object: the filter's listeners read these keys.
		$event_object = (object) [
			'id'      => $event_id,
			'type'    => $type,
			'team'    => $team_id ?: '',
			'player'  => $player,
			'time'    => is_scalar( $event['time'] ?? '' ) ? (string) ( $event['time'] ?? '' ) : '',
			'comment' => is_scalar( $event['comment'] ?? '' ) ? (string) ( $event['comment'] ?? '' ) : '',
			'score'   => is_scalar( $event['score'] ?? '' ) ? (string) ( $event['score'] ?? '' ) : '',
		];

		$data = [
			'type'        => $type,
			'game_id'     => $game_id,
			'team_id'     => $team_id,
			'team_id_opp' => $team_id ? ( $team_id === $teams[0] ? $teams[1] : $teams[0] ) : 0,
			'time'        => sanitize_text_field( $event_object->time ),
			'player_id'   => self::get_player_post_id( $player ),
			'sorting'     => absint( $event['sorting'] ?? 0 ),
			'score'       => '',
			'params'      => str_contains( $player, 'temp__' ) ? sanitize_text_field( $player ) : '',
			'comment'     => sanitize_textarea_field( $event_object->comment ),
		];

		// The player going off: substitution types only ( a Normal event keeps the column's default ).
		if ( self::is_substitution_type( $type ) ) {
			$data['player_out']       = self::sanitize_player_ref( $event['player_out'] ?? '' );
			$event_object->player_out = $data['player_out'];
		}

		/** This filter is documented in save_game_events() above. */
		$data = apply_filters( 'sports-leagues/event/saved_data', $data, $post, $game_data, [], $event_object );

		unset( $data['id'] );

		return $data;
	}

	/**
	 * Get Game events to edit
	 *
	 * @param int $post_id
	 *
	 * @return array
	 * @since 0.5.15
	 */
	public function get_game_events_to_edit( $post_id ) {

		global $wpdb;

		$events = [];

		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"
					SELECT *
					FROM {$wpdb->prefix}sl_events
					WHERE game_id = %d
					ORDER BY sorting
					",
				$post_id
			)
		);

		foreach ( $rows as $row ) {

			$event = [
				'id'      => $row->id,
				'type'    => $row->type,
				'team'    => absint( $row->team_id ) ?: '',
				'time'    => $row->time,
				'comment' => $row->comment,
				'player'  => absint( $row->player_id ) ?: '',
			];

			if ( mb_strpos( $row->params, 'temp__' ) !== false ) {
				$event['player'] = $row->params;
			}

			// The player going off ( substitutions ), '' for every other event.
			$event['player_out'] = (string) ( $row->player_out ?? '' );

			/**
			 * Filters event data prepared for edit form
			 *
			 * @param array  $event
			 * @param int    $post_id
			 * @param object $row
			 *
			 * @since 0.5.15
			 */
			$event = apply_filters( 'sports-leagues/event/prepared_event_data_to_edit', $event, $post_id, $row );

			$events[] = $event;
		}

		return $events;
	}

	/**
	 * Get Game events to render
	 *
	 * @param int    $post_id
	 * @param string $type
	 *
	 * @return array
	 * @since 0.5.15
	 */
	public function get_game_events_to_render( $post_id, $type ) {

		global $wpdb;

		$events = [];

		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"
					SELECT *
					FROM {$wpdb->prefix}sl_events
					WHERE game_id = %d
					ORDER BY sorting
					",
				$post_id
			)
		);

		foreach ( $rows as $row ) {
			if ( ! absint( $row->player_id ) && mb_strpos( $row->params, 'temp__' ) !== false ) {
				$row->player_id = $row->params;
			}
		}

		$events_config = self::get_value( 'events' );

		switch ( $type ) {

			/*
			|--------------------------------------------------------------------
			| Players Block
			|--------------------------------------------------------------------
			*/
			case 'players':
				$supported_events = wp_list_filter(
					$events_config,
					[ 'show_in_players_block' => 'no' ],
					'NOT'
				);

				$supported_event_types = wp_list_pluck( $supported_events, 'name' );

				foreach ( $rows as $row ) {
					if ( in_array( $row->type, $supported_event_types, true ) && absint( $row->player_id ) ) {
						$events[ $row->player_id ][] = $row;
					}
				}

				break;

			/*
			|--------------------------------------------------------------------
			| Header
			|--------------------------------------------------------------------
			*/
			case 'header':
				$supported_events = wp_list_filter(
					$events_config,
					[ 'show_in_game_header' => 'no' ],
					'NOT'
				);

				$supported_event_types = wp_list_pluck( $supported_events, 'name' );

				foreach ( $rows as $row ) {

					if ( in_array( $row->type, $supported_event_types, true ) && isset( $row->team_id ) && absint( $row->team_id ) ) {
						$events[ $row->team_id ][] = $row;
					}
				}

				break;
		}

		return $events;
	}

	/**
	 * Rendering Event on frontend.
	 *
	 * @param $context
	 * @param $event_object
	 * @param $side
	 * @param $temp_players
	 *
	 * @since 0.5.15
	 */
	public function render_event( $context, $event_object, $side = '', $temp_players = [] ) {

		static $events_config = null;

		if ( null === $events_config ) {
			$event_options = self::get_value( 'events' );

			foreach ( $event_options as $event_option ) {

				if ( empty( $event_option['name'] ) ) {
					continue;
				}

				$events_config[ $event_option['name'] ] = $event_option;

				$events_config[ $event_option['name'] ]['icon_url'] = $this->get_event_icon_url( $event_option );
				$events_config[ $event_option['name'] ]['icon_svg'] = $this->get_event_icon_svg( $event_option );
			}
		}

		if ( empty( $events_config[ $event_object->type ] ) ) {
			return;
		}

		$current_event = $events_config[ $event_object->type ];

		switch ( $context ) {
			case 'players':
				if ( empty( $current_event['icon_url'] ) ) {
					return;
				}
				?>
				<div class="ml-2 text-nowrap d-flex align-items-center">
					<?php if ( $current_event['icon_svg'] ) : ?>
						<span class="d-inline-block game-player__event"><?php echo $current_event['icon_svg']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- built and escaped in get_event_icon_svg(). ?></span>
					<?php else : ?>
						<span class="d-inline-block game-player__event" style="background-image: url(<?php echo esc_url( $current_event['icon_url'] ); ?>);"></span>
					<?php endif; ?>
					<?php if ( 'icon_time' === $current_event['show_in_players_block'] ) : ?>
						<span class="d-inline-block game-player__event-time ml-1"><?php echo esc_html( $event_object->time ); ?></span>
					<?php endif; ?>
				</div>
				<?php
				break;

			case 'header':
				if ( empty( $event_object->player_id ) ) {
					return;
				}

				if ( mb_strpos( $event_object->player_id, 'temp__' ) !== false && ! empty( $temp_players ) && ! empty( $temp_players[ $event_object->player_id ] ) ) {
					$player             = $temp_players[ $event_object->player_id ];
					$player->name_short = $player->title;
				} else {
					$player = $this->plugin->player->get_player( $event_object->player_id );
				}
				?>
				<div class="d-flex flex-wrap align-items-center game-header__event <?php echo ( 'away' === $side ) ? 'flex-row-reverse' : ''; ?> mb-2 mb-sm-0">
					<?php if ( ! empty( $current_event['icon_svg'] ) ) : ?>
						<span class="game-header__event-icon d-inline-block anwp-flex-none anwp-w-15 anwp-h-15 mx-1"><?php echo $current_event['icon_svg']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- built and escaped in get_event_icon_svg(). ?></span>
					<?php else : ?>
						<img loading="lazy" class="game-header__event-icon anwp-object-contain anwp-w-15 anwp-h-15 mx-1"
								src="<?php echo esc_url( $current_event['icon_url'] ?? '' ); ?>" alt="event icon">
					<?php endif; ?>

					<?php if ( 'player_icon_time' === $current_event['show_in_game_header'] ) : ?>
						<span class="game-header__event-time mx-sm-1 mx-2"><?php echo esc_html( $event_object->time ); ?></span>
						<span class="game-header__event-separator d-none d-sm-block anwp-opacity-50 mx-1">-</span>
					<?php endif; ?>

					<div class="d-sm-none w-100"></div>
					<div class="game-header__event-player text-nowrap mx-1"><?php echo isset( $player->name_short ) ? esc_html( $player->name_short ) : ''; ?></div>
				</div>
				<?php
				break;
		}
	}

	/**
	 * Remove game events.
	 *
	 * @param $game_id
	 *
	 * @return bool
	 * @since 0.6.1
	 */
	public function remove_game_events( $game_id ) {
		global $wpdb;

		if ( ! absint( $game_id ) ) {
			return false;
		}

		$table = $wpdb->prefix . 'sl_events';

		return $wpdb->delete( $table, [ 'game_id' => absint( $game_id ) ] );
	}

	/**
	 * Get event display name by event name.
	 *
	 * @param string $event_name Event name to look up.
	 *
	 * @return string Event display name if found, event name otherwise.
	 * @since 0.14.1
	 */
	public static function get_event_display_name( $event_name ) {

		static $display_names = null;

		if ( empty( $event_name ) ) {
			return '';
		}

		// Build lookup array once per request
		if ( null === $display_names ) {
			$display_names = [];
			$events        = self::get_value( 'events' );

			if ( ! empty( $events ) && is_array( $events ) ) {
				foreach ( $events as $event ) {
					if ( ! empty( $event['name'] ) ) {
						$display_names[ $event['name'] ] = ! empty( $event['displayName'] ) ? $event['displayName'] : $event['name'];
					}
				}
			}
		}

		return isset( $display_names[ $event_name ] ) ? $display_names[ $event_name ] : $event_name;
	}
}
