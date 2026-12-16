<?php
/**
 * Game header data ( board 20 / 20b, 0.15.0 step 7.6a ).
 *
 * Builds what `templates/game/game.php` prints: the LB2 game header look from the classic game data.
 * Premium's Layout Builder 2 header reads the same form chips, period grid and scoring-event rows
 * from here ( Sports_Leagues_Premium_LB_Game delegates ), so free and Premium headers agree.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sports_Leagues_Game_Header class.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Game_Header {

	/**
	 * Most scoring-event rows per team; more = the first 5 + "+N more".
	 *
	 * @var int
	 */
	const EVENT_ROWS_MAX = 6;

	/**
	 * From this many events of one type a player's row shows "×N" instead of the times.
	 *
	 * @var int
	 */
	const EVENT_TIMES_MAX = 4;

	/**
	 * Header data from the classic game data ( prepare_tmpl_game_data() ).
	 *
	 * A finished game = score, Full Time, period grid and the scoring events; otherwise the special
	 * status, the kickoff time and a countdown, or "Waiting for the result" once the kickoff has passed.
	 * Compact ( logos beside the names, board 20 ) when nothing prints under the score.
	 *
	 * @param object|array $game Classic game data.
	 *
	 * @return array Data for templates/game/game.php ( [] when a team doesn't resolve ).
	 */
	public static function get_data( $game ): array {

		$game    = (object) $game;
		$game_id = absint( $game->game_id ?? 0 );
		$home_id = absint( $game->home_team ?? 0 );
		$away_id = absint( $game->away_team ?? 0 );
		$home    = $home_id ? sports_leagues()->team->get_team_by_id( $home_id ) : null;
		$away    = $away_id ? sports_leagues()->team->get_team_by_id( $away_id ) : null;

		if ( ! $game_id || empty( $home ) || empty( $away ) ) {
			return [];
		}

		$finished   = Sports_Leagues::string_to_bool( $game->finished ?? '' );
		$kickoff    = (string) ( $game->kickoff ?? '' );
		$kickoff_ts = self::get_kickoff_timestamp( $kickoff );
		$special    = (string) ( $game->special_status ?? '' );
		$show_form  = 'hide' !== Sports_Leagues_Customizer::get_value( 'game', 'team_series_game_header' );

		$data = [
			'game_id'   => $game_id,
			'state'     => $finished ? 'finished' : 'upcoming',
			'finished'  => $finished ? 1 : 0,
			'kickoff_c' => (string) ( $game->kickoff_c ?? '' ),
			'poll_from' => self::get_poll_kickoff( $finished, $kickoff, $special ),
			'meta'      => self::get_meta( $game, $kickoff_ts, $special ),
			'home'      => self::get_team( $home, $home_id, $kickoff, $show_form ),
			'away'      => self::get_team( $away, $away_id, $kickoff, $show_form ),
			'scores'    => [
				'home' => $finished ? (string) ( $game->home_scores ?? '' ) : '',
				'away' => $finished ? (string) ( $game->away_scores ?? '' ) : '',
			],
			'status'    => '',
			'live'      => [],
			'periods'   => [],
			'time'      => '',
			'countdown' => [],
			'waiting'   => '',
			'under'     => [],
			'info'      => self::get_info( $game_id, $game ),
			'compact'   => false,
			'labels'    => [
				'periods'   => __( 'Score by period', 'sports-leagues' ),
				'form'      => __( 'Last 5 games', 'sports-leagues' ),
				'countdown' => __( 'Countdown to the start', 'sports-leagues' ),
				'vs'        => _x( 'vs', 'versus, between the team names', 'sports-leagues' ),
			],
		];

		// Background layer: plain here; Premium's Header background setting fills lines ( the ground's line art ) or a photo.
		$data['background'] = [
			'type' => 'plain',
			'url'  => '',
		];

		if ( $finished ) {
			$data['status'] = Sports_Leagues_Text::get_value( 'game__header__full_time', __( 'Full Time', 'sports-leagues' ) );
			$data['under']  = self::get_event_rows( self::get_event_db_rows( $game_id ), $game_id, $home_id, $away_id );

			// Settings › Game Page › Period scores: Hide drops the grid; "In a line" and "In a table" both get it.
			if ( 'hide' !== Sports_Leagues_Customizer::get_value( 'game', 'game_period_scores', 'table' ) ) {
				$data['periods'] = self::get_periods( $home, $away, self::get_stored_scores( $game_id ) );
			}
		} else {
			self::fill_upcoming( $data, $kickoff_ts, $special );
		}

		$data['compact'] = empty( $data['periods']['rows'] ) && empty( $data['under']['home'] ) && empty( $data['under']['away'] );

		/**
		 * Filters the classic game header data before it prints.
		 *
		 * Premium's live scoring sets `state` = live with the running score, the status chip ( `live`, see
		 * get_live() ), the period grid and the scoring events.
		 *
		 * @since 0.15.0
		 *
		 * @param array  $data Header data.
		 * @param object $game Classic game data.
		 */
		return (array) apply_filters( 'sports-leagues/tmpl-game/header_data', $data, $game );
	}

	/**
	 * A game's live state, when it's being reported live now or is on a break ( Premium live scoring ).
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return array Empty when the game isn't live, else {
	 *     state: live|break, home: int, away: int,
	 *     status: { chip: live|break, label: string, detail: string, note: string },
	 *     clock: null|{ sec: int, run: bool, dir: down|up, len: int } - `sec` at `now`,
	 *     now: int ( unix time the clock was read at )
	 * }
	 * @since 0.15.0
	 */
	public static function get_live( int $game_id ): array {

		/**
		 * Filters a game's live state ( Premium fills it from its live store ).
		 *
		 * @since 0.15.0
		 *
		 * @param array $live    [] or the live state ( see Sports_Leagues_Game_Header::get_live() ).
		 * @param int   $game_id Game post ID.
		 */
		$live = apply_filters( 'sports-leagues/game/live_state', [], $game_id );

		if ( ! is_array( $live ) || ! in_array( $live['state'] ?? '', [ 'live', 'break' ], true ) ) {
			return [];
		}

		$status = is_array( $live['status'] ?? null ) ? $live['status'] : [];
		$clock  = is_array( $live['clock'] ?? null ) ? $live['clock'] : null;

		return [
			'state'  => (string) $live['state'],
			'home'   => absint( $live['home'] ?? 0 ),
			'away'   => absint( $live['away'] ?? 0 ),
			'status' => [
				'chip'   => 'break' === ( $status['chip'] ?? '' ) ? 'break' : 'live',
				'label'  => is_scalar( $status['label'] ?? null ) ? (string) $status['label'] : '',
				'detail' => is_scalar( $status['detail'] ?? null ) ? (string) $status['detail'] : '',
				'note'   => is_scalar( $status['note'] ?? null ) ? (string) $status['note'] : '',
			],
			'clock'  => null === $clock ? null : [
				'sec' => absint( $clock['sec'] ?? 0 ),
				'run' => ! empty( $clock['run'] ),
				'dir' => 'up' === ( $clock['dir'] ?? '' ) ? 'up' : 'down',
				'len' => absint( $clock['len'] ?? 0 ),
			],
			'now'    => absint( $live['now'] ?? time() ),
		];
	}

	/**
	 * The live status chip's inside ( boards 20b / 20cs ): the label, then a "·" and the clock or the detail
	 * ( outs, set points ). The clock span carries its anchor for the live script: the value at
	 * `data-sl-clock-at`, whether it runs, its direction and its limit ( 0 = none ).
	 *
	 * @param array $live Live state ( get_live() ).
	 *
	 * @return string Escaped HTML, no whitespace between the parts ( an empty chip hides on :empty ).
	 * @since 0.15.0
	 */
	public static function get_live_status_html( array $live ): string {

		$status = (array) ( $live['status'] ?? [] );
		$clock  = $live['clock'] ?? null;
		$html   = esc_html( (string) ( $status['label'] ?? '' ) );
		$dot    = '' === $html ? '' : '<span class="anwp-sl-lb__gh-dot" aria-hidden="true">·</span>';

		if ( is_array( $clock ) ) {
			$html .= $dot . sprintf(
				'<span data-sl-live="clock" data-sl-clock-sec="%1$d" data-sl-clock-run="%2$d" data-sl-clock-dir="%3$s" data-sl-clock-len="%4$d" data-sl-clock-at="%5$d">%6$s</span>',
				absint( $clock['sec'] ?? 0 ),
				empty( $clock['run'] ) ? 0 : 1,
				esc_attr( 'up' === ( $clock['dir'] ?? '' ) ? 'up' : 'down' ),
				absint( $clock['len'] ?? 0 ),
				absint( $live['now'] ?? 0 ),
				esc_html( self::format_clock( absint( $clock['sec'] ?? 0 ) ) )
			);
		} elseif ( '' !== (string) ( $status['detail'] ?? '' ) ) {
			$html .= $dot . esc_html( (string) $status['detail'] );
		}

		return $html;
	}

	/**
	 * The live status as plain text: "Q3 · 4:12", "▲ 7th · 2 outs", "Half-time".
	 *
	 * @param array $live Live state ( get_live() ).
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public static function get_live_status_text( array $live ): string {

		$status = (array) ( $live['status'] ?? [] );
		$parts  = [ (string) ( $status['label'] ?? '' ) ];

		if ( is_array( $live['clock'] ?? null ) ) {
			$parts[] = self::format_clock( absint( $live['clock']['sec'] ?? 0 ) );
		} else {
			$parts[] = (string) ( $status['detail'] ?? '' );
		}

		return implode( ' · ', array_filter( $parts, static fn( string $part ): bool => '' !== $part ) );
	}

	/**
	 * A game clock as "m:ss" ( the Live Desk's and the event times' format ).
	 *
	 * @param int $seconds Seconds.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public static function format_clock( int $seconds ): string {

		$seconds = max( 0, $seconds );

		return intdiv( $seconds, 60 ) . ':' . str_pad( (string) ( $seconds % 60 ), 2, '0', STR_PAD_LEFT );
	}

	/**
	 * Meta line: tournament ( linked ), stage, game day, game number, date and time.
	 *
	 * @param object    $game       Classic game data.
	 * @param int|false $kickoff_ts Kickoff timestamp ( false = no date ).
	 * @param string    $special    Special status ( TBD hides the time ).
	 *
	 * @return array[] Each: [ 'text' => string, 'url' => string, 'date' => string ( date only, when a date ) ].
	 */
	private static function get_meta( $game, $kickoff_ts, string $special ): array {

		$meta          = [];
		$tournament_id = absint( $game->tournament_id ?? 0 );
		$stage_id      = absint( $game->stage_id ?? 0 );
		$game_number   = trim( (string) get_post_meta( absint( $game->game_id ), '_sl_game_number', true ) );

		if ( $tournament_id ) {
			$meta[] = [
				'text' => (string) get_the_title( $tournament_id ),
				'url'  => (string) get_permalink( $tournament_id ),
			];
		}

		if ( $stage_id && $stage_id !== $tournament_id ) {
			$meta[] = [
				'text' => (string) get_the_title( $stage_id ),
				'url'  => '',
			];
		}

		if ( absint( $game->game_day ?? 0 ) ) {
			$meta[] = [
				'text' => Sports_Leagues_Text::get_value( 'game__header__game_day', __( 'Game Day', 'sports-leagues' ) ) . ': ' . absint( $game->game_day ),
				'url'  => '',
			];
		}

		if ( '' !== $game_number ) {
			$meta[] = [
				/* translators: %s: the game number from the game editor, e.g. "112". */
				'text' => sprintf( _x( 'Game %s', 'game number in the game header', 'sports-leagues' ), $game_number ),
				'url'  => '',
			];
		}

		if ( $kickoff_ts && Sports_Leagues::string_to_bool( $game->show_game_datetime ?? true ) ) {
			$date = wp_date( self::get_date_format(), $kickoff_ts );

			$meta[] = [
				'text' => 'TBD' === $special ? $date : $date . ' · ' . wp_date( self::get_time_format(), $kickoff_ts ),
				'url'  => '',
				'date' => $date,
			];
		}

		return array_values( array_filter( $meta, static fn( $item ) => '' !== $item['text'] ) );
	}

	/**
	 * One side of the header: name, phone short name, crest, link and the last-5 form chips.
	 *
	 * @param object $team      Team object ( get_team_by_id() ).
	 * @param int    $team_id   Team ID.
	 * @param string $kickoff   Local kickoff ( form = finished games before it ).
	 * @param bool   $show_form Whether to load the form.
	 *
	 * @return array
	 */
	private static function get_team( $team, int $team_id, string $kickoff, bool $show_form ): array {

		$title = (string) ( $team->title ?? '' );
		$abbr  = trim( (string) ( $team->abbr ?? '' ) );

		return [
			'id'    => $team_id,
			'title' => $title,
			// A name over 14 characters stacks 3-4 lines next to the score at phone width: the abbreviation there.
			'short' => mb_strlen( $title ) > 14 && '' !== $abbr && $abbr !== $title ? $abbr : '',
			'logo'  => Sports_Leagues_Look::get_team_crest( $team ),
			'link'  => (string) ( $team->link ?? '' ),
			'form'  => $show_form ? self::get_form_chips( $team_id, $kickoff ) : [],
		];
	}

	/**
	 * The last 5 finished games of a team before a kickoff, oldest first.
	 *
	 * Labels are Sport Setup's form letters ( team_series_w / d / l ).
	 *
	 * @param int    $team_id Team ID.
	 * @param string $kickoff Local kickoff ( '' or a zero date = no upper bound ).
	 *
	 * @return array[] Each: [ 'result' => w|d|l, 'label' => string, 'title' => string ].
	 */
	public static function get_form_chips( int $team_id, string $kickoff ): array {

		if ( ! $team_id ) {
			return [];
		}

		$options = [
			'filter_by_team' => $team_id,
			'finished'       => 1,
			'limit'          => 5,
			'sort_by_date'   => 'desc',
		];

		if ( '' !== $kickoff && '0000-00-00 00:00:00' !== $kickoff ) {
			$options['kickoff_before'] = $kickoff;
		}

		$games = sports_leagues()->game->get_games_extended( $options );

		if ( empty( $games ) || ! is_array( $games ) ) {
			return [];
		}

		$letters = [
			'w' => (string) Sports_Leagues_Config::get_value( 'team_series_w', 'w' ),
			'd' => (string) Sports_Leagues_Config::get_value( 'team_series_d', 'd' ),
			'l' => (string) Sports_Leagues_Config::get_value( 'team_series_l', 'l' ),
		];

		$chips = [];

		foreach ( array_reverse( $games ) as $form_game ) {
			$is_home = absint( $form_game->home_team ) === $team_id;
			$outcome = (string) ( $is_home ? $form_game->home_outcome : $form_game->away_outcome );

			if ( '' === $outcome ) {
				continue;
			}

			if ( 'draw' === $outcome ) {
				$result = 'd';
			} elseif ( in_array( $outcome, [ 'pen_loss', 'ov_loss', 'ft_loss' ], true ) ) {
				$result = 'l';
			} else {
				$result = 'w';
			}

			$opponent = sports_leagues()->team->get_team_title_by_id( absint( $is_home ? $form_game->away_team : $form_game->home_team ) );
			$score    = $is_home ? $form_game->home_scores . '-' . $form_game->away_scores : $form_game->away_scores . '-' . $form_game->home_scores;

			$chips[] = [
				'result' => $result,
				'label'  => $letters[ $result ],
				/* translators: 1: score from the team's side, e.g. "112-104", 2: opponent name */
				'title'  => sprintf( Sports_Leagues_Game::plays_at_home( $form_game, $team_id ) ? __( '%1$s vs %2$s', 'sports-leagues' ) : __( '%1$s at %2$s', 'sports-leagues' ), $score, $opponent ),
			];
		}

		return $chips;
	}

	/**
	 * A game's stored period scores ( `_sl_scores_home` / `_sl_scores_away` ).
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return array { home: array, away: array } keyed p1.., ov1.., pen, final.
	 */
	public static function get_stored_scores( int $game_id ): array {

		$scores = [];

		foreach ( [ 'home', 'away' ] as $side ) {
			$raw             = json_decode( (string) get_post_meta( $game_id, '_sl_scores_' . $side, true ), true );
			$scores[ $side ] = is_array( $raw ) ? $raw : [];
		}

		return $scores;
	}

	/**
	 * Period scores grid: header row, then one row per team ( label, each period, total ).
	 *
	 * Regular periods always ( a live game shows the ones still to play empty ); overtimes and the
	 * shootout only when a side has a value in them. Labels come from Sports_Leagues_Config::get_periods().
	 *
	 * @param object $home    Home team object.
	 * @param object $away    Away team object.
	 * @param array  $scores  { home, away } keyed p1.., ov1.., pen, final.
	 * @param bool   $is_live Mark the period being played ( the last one with a value ).
	 *
	 * @return array { cols: int, rows: array[][] } - each cell [ 'v' => string, 'cls' => string ]; [] when
	 *               no period has a score.
	 */
	public static function get_periods( $home, $away, array $scores, bool $is_live = false ): array {

		$scores = [
			'home' => (array) ( $scores['home'] ?? [] ),
			'away' => (array) ( $scores['away'] ?? [] ),
		];

		$has = static function ( string $key ) use ( $scores ): bool {
			return '' !== (string) ( $scores['home'][ $key ] ?? '' ) || '' !== (string) ( $scores['away'][ $key ] ?? '' );
		};

		$overtimes = 0;

		while ( $has( 'ov' . ( $overtimes + 1 ) ) ) {
			++$overtimes;
		}

		$columns = [];

		foreach ( Sports_Leagues_Config::get_periods( $overtimes ) as $period ) {
			if ( 'period' === $period['kind'] || $has( $period['key'] ) ) {
				$columns[] = $period;
			}
		}

		$any = false;

		foreach ( $columns as $column ) {
			$any = $any || $has( $column['key'] );
		}

		if ( ! $any ) {
			return [];
		}

		$now = -1;

		if ( $is_live ) {
			foreach ( $columns as $index => $column ) {
				if ( $has( $column['key'] ) ) {
					$now = $index;
				}
			}
		}

		$head = [
			[
				'v'   => '',
				'cls' => 'is-head',
			],
		];

		foreach ( $columns as $column ) {
			$head[] = [
				'v'   => (string) $column['label'],
				'cls' => 'is-head',
			];
		}

		$head[] = [
			'v'   => _x( 'T', 'score column, short: total', 'sports-leagues' ),
			'cls' => 'is-head',
		];

		$rows = [ $head ];

		// The 40px label column fits a code or an abbreviation, not a name: when either team has neither,
		// both rows show crests, a team without one its name cut off ( board 19m ).
		$use_crests = ! self::has_team_code( $home ) || ! self::has_team_code( $away );

		foreach ( [
			'home' => $home,
			'away' => $away,
		] as $side => $team ) {
			$label = [
				'v'   => self::get_team_short_label( $team ),
				'cls' => 'is-team',
			];

			if ( $use_crests ) {
				$label['logo'] = Sports_Leagues_Look::get_team_crest( $team );
				$label['v']    = (string) ( $team->title ?? '' );

				if ( '' === $label['logo'] ) {
					$label['cls']  .= ' is-name';
					$label['title'] = $label['v'];
				} else {
					$label['cls'] .= ' is-crest';
				}
			}

			$row = [ $label ];

			foreach ( $columns as $index => $column ) {
				$row[] = [
					'v'   => (string) ( $scores[ $side ][ $column['key'] ] ?? '' ),
					'cls' => $index === $now ? 'is-now' : '',
				];
			}

			$row[] = [
				'v'   => (string) ( $scores[ $side ]['final'] ?? '' ),
				'cls' => 'is-tot',
			];

			$rows[] = $row;
		}

		return [
			'cols' => count( $columns ) + 1,
			'rows' => $rows,
		];
	}

	/**
	 * Short team label for the period grid: code, then abbreviation, then the name.
	 *
	 * @param object $team Team object.
	 *
	 * @return string
	 */
	public static function get_team_short_label( $team ): string {
		return (string) ( ( $team->code ?? '' ) ?: ( ( $team->abbr ?? '' ) ?: ( $team->title ?? '' ) ) );
	}

	/**
	 * Whether a team has a code or an abbreviation ( get_team_short_label() then doesn't fall back to the name ).
	 *
	 * @param object $team Team object.
	 *
	 * @return bool
	 */
	public static function has_team_code( $team ): bool {
		return '' !== trim( (string) ( $team->code ?? '' ) ) || '' !== trim( (string) ( $team->abbr ?? '' ) );
	}

	/**
	 * A game's `sl_events` rows in their saved order, with the players' meta primed.
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return object[]
	 */
	public static function get_event_db_rows( int $game_id ): array {

		global $wpdb;

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$rows = (array) $wpdb->get_results(
			$wpdb->prepare(
				"SELECT * FROM {$wpdb->prefix}sl_events WHERE game_id = %d ORDER BY sorting, id",
				$game_id
			)
		);

		// get_player_short_name() reads each player's Short Name: one meta query for all of them.
		$player_ids = array_values( array_filter( wp_parse_id_list( wp_list_pluck( $rows, 'player_id' ) ) ) );

		if ( $player_ids ) {
			update_postmeta_cache( $player_ids );
		}

		return $rows;
	}

	/**
	 * Scoring-event rows under the score ( board 19m / 20, Q5 short names ).
	 *
	 * Event types shown unless Sport Setup sets "Show in game header" to `no` ( an unset value shows ).
	 * One row per player and type, in order of their first event. The times follow when the type is set
	 * to icon + time and the player has 1-3 of them, each with a time; else "×N" from 2 events. Up to 6
	 * rows per team, else 5 and the rest counted in `more`.
	 *
	 * @param object[] $rows    Event rows ( sl_events shape: type, team_id, player_id, params, time ).
	 * @param int      $game_id Game post ID ( temporary players ).
	 * @param int      $home_id Home team ID.
	 * @param int      $away_id Away team ID.
	 *
	 * @return array Empty when no event qualifies, else { mode: 'events', home, away ( rows { icon, label, name,
	 *               times } ), more { home, away }, aria { home, away } ( team names ) }.
	 */
	public static function get_event_rows( array $rows, int $game_id, int $home_id, int $away_id ): array {

		$config = [];

		foreach ( (array) Sports_Leagues_Event::get_value( 'events', [] ) as $event_config ) {
			if ( is_array( $event_config ) && isset( $event_config['name'] ) && is_scalar( $event_config['name'] ) && '' !== (string) $event_config['name'] ) {
				$config[ (string) $event_config['name'] ] = $event_config;
			}
		}

		$sides = [];

		if ( $home_id ) {
			$sides[ $home_id ] = 'home';
		}

		if ( $away_id && ! isset( $sides[ $away_id ] ) ) {
			$sides[ $away_id ] = 'away';
		}

		$temp   = null;
		$groups = [
			'home' => [],
			'away' => [],
		];

		foreach ( $rows as $event ) {
			$type       = (string) ( $event->type ?? '' );
			$side       = $sides[ absint( $event->team_id ?? 0 ) ] ?? '';
			$show       = is_scalar( $config[ $type ]['show_in_game_header'] ?? null ) ? (string) $config[ $type ]['show_in_game_header'] : '';
			$player_id  = absint( $event->player_id ?? 0 );
			$player_key = $player_id ? 'p' . $player_id : '';
			$name       = '';

			// A period marker has no team, so it has no side.
			if ( '' === $side || ! isset( $config[ $type ] ) || 'no' === $show ) {
				continue;
			}

			if ( $player_id ) {
				$name = self::get_player_short_name( $player_id );
			} elseif ( preg_match( '/temp__[\w-]+/', (string) ( $event->params ?? '' ), $temp_key ) ) {
				$temp = $temp ?? (array) sports_leagues()->game->get_temp_players( $game_id );

				if ( is_object( $temp[ $temp_key[0] ] ?? null ) ) {
					$name       = trim( (string) ( $temp[ $temp_key[0] ]->title ?? '' ) );
					$player_key = 't' . $temp_key[0];
				}
			}

			if ( '' === $name ) {
				continue;
			}

			$key = $player_key . '|' . $type;

			if ( ! isset( $groups[ $side ][ $key ] ) ) {
				$display = is_scalar( $config[ $type ]['displayName'] ?? null ) ? trim( (string) $config[ $type ]['displayName'] ) : '';

				$groups[ $side ][ $key ] = [
					'icon'  => sports_leagues()->event->get_event_icon_html( $config[ $type ] ),
					'label' => '' !== $display ? $display : $type,
					'name'  => $name,
					'timed' => 'player_icon_time' === $show,
					'times' => [],
					'count' => 0,
				];
			}

			++$groups[ $side ][ $key ]['count'];

			$time = trim( (string) ( $event->time ?? '' ) );

			if ( '' !== $time ) {
				$groups[ $side ][ $key ]['times'][] = $time;
			}
		}

		if ( ! $groups['home'] && ! $groups['away'] ) {
			return [];
		}

		$under = [
			'mode' => 'events',
			'home' => [],
			'away' => [],
			'more' => [
				'home' => 0,
				'away' => 0,
			],
			'aria' => [
				'home' => $home_id ? sports_leagues()->team->get_team_title_by_id( $home_id ) : '',
				'away' => $away_id ? sports_leagues()->team->get_team_title_by_id( $away_id ) : '',
			],
		];

		foreach ( $groups as $side => $side_groups ) {
			$side_rows = [];

			foreach ( $side_groups as $group ) {
				$times = '';

				// The times only when each event has one: "12" for 2 goals would read as one.
				if ( $group['timed'] && $group['count'] < self::EVENT_TIMES_MAX && count( $group['times'] ) === $group['count'] ) {
					$times = implode( ', ', $group['times'] );
				} elseif ( $group['count'] > 1 ) {
					/* translators: %s: how many times a player did it, e.g. "4" -> "×4". */
					$times = sprintf( _x( '×%s', 'event count in the game header', 'sports-leagues' ), number_format_i18n( $group['count'] ) );
				}

				$side_rows[] = [
					'icon'  => $group['icon'],
					'label' => $group['label'],
					'name'  => $group['name'],
					'times' => $times,
				];
			}

			if ( count( $side_rows ) > self::EVENT_ROWS_MAX ) {
				$under['more'][ $side ] = count( $side_rows ) - ( self::EVENT_ROWS_MAX - 1 );
				$side_rows              = array_slice( $side_rows, 0, self::EVENT_ROWS_MAX - 1 );
			}

			$under[ $side ] = $side_rows;
		}

		return $under;
	}

	/**
	 * "D. Roddy": the player's Short Name, else the first initial + the last word of the name.
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @return string
	 */
	public static function get_player_short_name( int $player_id ): string {

		// Only an sl_player has a name to show: an event or line-up row naming another post ( a draft page, a deleted post ) prints nothing ( SL-BUG-158 ).
		if ( 'sl_player' !== get_post_type( $player_id ) ) {
			return '';
		}

		$short = trim( (string) get_post_meta( $player_id, '_sl_short_name', true ) );

		if ( '' !== $short ) {
			return $short;
		}

		$parts = preg_split( '/\s+/', trim( (string) get_the_title( $player_id ) ) );

		if ( count( $parts ) < 2 ) {
			return (string) ( $parts[0] ?? '' );
		}

		return mb_substr( (string) $parts[0], 0, 1 ) . '. ' . (string) end( $parts );
	}

	/**
	 * Info line under the scoreboard ( board 20 Q4 ): venue · attendance · aggregate text · officials.
	 *
	 * @param int    $game_id Game post ID.
	 * @param object $game    Classic game data ( venue_id ).
	 *
	 * @return array[] Each: [ 'text' => string, 'url' => string ] or, for an officials group,
	 *                 [ 'label' => string, 'people' => [ [ 'text', 'url' ], ... ] ].
	 */
	public static function get_info( int $game_id, $game ): array {

		$info     = [];
		$venue_id = absint( $game->venue_id ?? 0 );
		$venue    = $venue_id ? get_post( $venue_id ) : null;

		if ( $venue instanceof WP_Post && 'publish' === $venue->post_status ) {
			$info[] = [
				'text' => $venue->post_title,
				'url'  => (string) get_permalink( $venue ),
			];
		}

		$attendance = get_post_meta( $game_id, '_sl_attendance', true );
		$aggtext    = get_post_meta( $game_id, '_sl_aggtext', true );

		if ( is_scalar( $attendance ) && absint( $attendance ) ) {
			$info[] = [
				'text' => Sports_Leagues_Text::get_value( 'game__header__attendance', __( 'Attendance', 'sports-leagues' ) ) . ': ' . number_format_i18n( absint( $attendance ) ),
				'url'  => '',
			];
		}

		if ( is_string( $aggtext ) && '' !== trim( $aggtext ) ) {
			$info[] = [
				'text' => trim( $aggtext ),
				'url'  => '',
			];
		}

		return array_merge( $info, self::get_officials( $game_id ) );
	}

	/**
	 * The game's officials by group, in the saved order ( `_sl_officials`: "_group,id,temp__x,_group2,id" ).
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return array[] Each: [ 'label' => string ( '' = no group ), 'people' => [ [ 'text', 'url' ], ... ] ].
	 */
	public static function get_officials( int $game_id ): array {

		$stored = get_post_meta( $game_id, '_sl_officials', true );

		if ( ! is_string( $stored ) || '' === trim( $stored ) ) {
			return [];
		}

		$temp   = null;
		$groups = [];
		$group  = '';

		foreach ( explode( ',', $stored ) as $item ) {
			$item = trim( $item );

			if ( '' === $item ) {
				continue;
			}

			if ( '_' === $item[0] ) {
				$group = (string) substr( $item, 1 );
				continue;
			}

			$person = null;

			if ( str_starts_with( $item, 'temp__' ) ) {
				$temp = $temp ?? (array) sports_leagues()->game->get_temp_officials( $game_id );
				$name = is_object( $temp[ $item ] ?? null ) ? trim( (string) ( $temp[ $item ]->title ?? '' ) ) : '';

				if ( '' !== $name ) {
					$person = [
						'text' => $name,
						'url'  => '',
					];
				}
			} elseif ( absint( $item ) ) {
				$post = get_post( absint( $item ) );

				if ( $post instanceof WP_Post && 'sl_official' === $post->post_type && 'publish' === $post->post_status ) {
					$person = [
						'text' => (string) get_the_title( $post ),
						'url'  => (string) get_permalink( $post ),
					];
				}
			}

			if ( null === $person ) {
				continue;
			}

			if ( ! isset( $groups[ $group ] ) ) {
				$label = '' !== $group && '_' !== $group ? (string) sports_leagues()->config->get_name_by_id( 'official_groups', $group ) : '';

				$groups[ $group ] = [
					'label'  => $label,
					'people' => [],
				];
			}

			$groups[ $group ]['people'][] = $person;
		}

		return array_values( $groups );
	}

	/**
	 * Upcoming middle: special status label, time, countdown or the waiting line.
	 *
	 * A special status replaces the countdown ( TBD too: the time it would count to is not set ). A
	 * kickoff in the past on an unfinished game shows "Waiting for the result". A zero kickoff shows nothing.
	 *
	 * @param array     $data       Header data ( by reference ).
	 * @param int|false $kickoff_ts Kickoff timestamp.
	 * @param string    $special    Special status.
	 *
	 * @return void
	 */
	private static function fill_upcoming( array &$data, $kickoff_ts, string $special ): void {

		$waiting = __( 'Waiting for the result', 'sports-leagues' );

		if ( '' !== $special ) {
			$data['status'] = sports_leagues()->game->get_special_status_label( $special );

			if ( 'TBD' !== $special || ! $kickoff_ts ) {
				return;
			}
		}

		if ( ! $kickoff_ts ) {
			return;
		}

		$left = $kickoff_ts - time();

		// Past the kickoff the time says nothing the meta line doesn't: the waiting line alone.
		if ( $left <= 0 ) {
			$data['waiting'] = $waiting;

			return;
		}

		if ( 'TBD' === $special ) {
			return;
		}

		$data['time'] = wp_date( self::get_time_format(), $kickoff_ts );

		// The big time under "vs" shows it: the meta line keeps the date only.
		foreach ( $data['meta'] as &$meta_item ) {
			if ( isset( $meta_item['date'] ) ) {
				$meta_item['text'] = $meta_item['date'];
			}
		}
		unset( $meta_item );

		$data['countdown'] = [
			'datetime' => wp_date( 'c', $kickoff_ts ),
			'waiting'  => $waiting,
			'units'    => [
				[
					'n' => str_pad( (string) floor( $left / DAY_IN_SECONDS ), 2, '0', STR_PAD_LEFT ),
					'l' => Sports_Leagues_Text::get_value( 'data__countdown__days', _x( 'days', 'flip countdown', 'sports-leagues' ) ),
					'u' => 'days',
				],
				[
					'n' => str_pad( (string) floor( ( $left % DAY_IN_SECONDS ) / HOUR_IN_SECONDS ), 2, '0', STR_PAD_LEFT ),
					'l' => Sports_Leagues_Text::get_value( 'data__countdown__hours', _x( 'hours', 'flip countdown', 'sports-leagues' ) ),
					'u' => 'hours',
				],
				[
					'n' => str_pad( (string) floor( ( $left % HOUR_IN_SECONDS ) / MINUTE_IN_SECONDS ), 2, '0', STR_PAD_LEFT ),
					'l' => Sports_Leagues_Text::get_value( 'data__countdown__minutes', _x( 'minutes', 'flip countdown', 'sports-leagues' ) ),
					'u' => 'minutes',
				],
				[
					'n' => str_pad( (string) ( $left % MINUTE_IN_SECONDS ), 2, '0', STR_PAD_LEFT ),
					'l' => Sports_Leagues_Text::get_value( 'data__countdown__seconds', _x( 'seconds', 'flip countdown', 'sports-leagues' ) ),
					'u' => 'seconds',
				],
			],
		];
	}

	/**
	 * The kickoff a live script opens its poll window from ( `data-sl-live-kickoff` ): unix, 0 for a finished
	 * game, a special status ( TBD, postponed, ... ) or no date.
	 *
	 * @param bool   $finished Finished.
	 * @param string $kickoff  Local `Y-m-d H:i:s`.
	 * @param string $special  Special status.
	 *
	 * @return int
	 * @since 0.15.0
	 */
	public static function get_poll_kickoff( bool $finished, string $kickoff, string $special ): int {

		if ( $finished || '' !== $special ) {
			return 0;
		}

		return (int) self::get_kickoff_timestamp( $kickoff );
	}

	/**
	 * Unix timestamp of a site-local kickoff ( false for an empty or zero date ).
	 *
	 * @param string $kickoff Local `Y-m-d H:i:s`.
	 *
	 * @return int|false
	 */
	public static function get_kickoff_timestamp( string $kickoff ) {

		if ( '' === $kickoff || '0000-00-00 00:00:00' === $kickoff ) {
			return false;
		}

		$kickoff_obj = date_create( $kickoff, wp_timezone() );

		return $kickoff_obj ? $kickoff_obj->getTimestamp() : false;
	}

	/**
	 * Game date format ( Settings › Display custom format, else the site's ).
	 *
	 * @return string
	 */
	public static function get_date_format(): string {
		return (string) ( sports_leagues()->get_option_value( 'custom_game_date_format' ) ?: get_option( 'date_format' ) );
	}

	/**
	 * Game time format ( Settings › Display custom format, else the site's ).
	 *
	 * @return string
	 */
	public static function get_time_format(): string {
		return (string) ( sports_leagues()->get_option_value( 'custom_game_time_format' ) ?: get_option( 'time_format' ) );
	}
}
