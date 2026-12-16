<?php
/**
 * Health Class
 * Sports Leagues :: Health.
 *
 * Tools > Health checks, after FL's AnWPFL_Health: one REST test per check that only
 * reads, and a REST fix for the checks that can repair data themselves.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Sports_Leagues_Health {

	/**
	 * Games a UTC kickoff fix repairs per request.
	 */
	const FIX_BATCH = 200;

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
		add_action( 'rest_api_init', [ $this, 'add_rest_routes' ] );
	}

	/**
	 * The checks in display order.
	 *
	 * A test returns [ status => ok|problems, text, fixes ]. Each fix is [ label, url ]
	 * (opens a screen) or [ label, action => true ] (POSTs this check's fix, which writes data).
	 *
	 * @since 0.15.0
	 *
	 * @return array Slug => [ title, description, test => callable, fix => callable|null ].
	 */
	public function get_checks(): array {
		$checks = [
			'plugin_tables'            => [
				'title'       => __( 'Plugin tables', 'sports-leagues' ),
				'description' => __( 'Looks for the 4 Sports Leagues tables and their columns in the database.', 'sports-leagues' ),
				'test'        => function () {
					return $this->test_tables( Sports_Leagues_Upgrade::get_schema_sql() );
				},
				'fix'         => null,
			],
			'items_in_trash'           => [
				'title'       => __( 'Items in the trash', 'sports-leagues' ),
				'description' => __( 'Looks for games, tournaments and teams in the trash.', 'sports-leagues' ),
				'test'        => [ $this, 'test_items_in_trash' ],
				'fix'         => null,
			],
			'games_without_tournament' => [
				'title'       => __( 'Games without a tournament', 'sports-leagues' ),
				'description' => __( 'Looks for games with no tournament, or with one that was deleted.', 'sports-leagues' ),
				'test'        => [ $this, 'test_games_without_tournament' ],
				'fix'         => null,
			],
			'player_stats_columns'     => [
				'title'       => __( 'Player stats columns', 'sports-leagues' ),
				'description' => __( 'Compares your player game stats with the columns of the sl_player_statistics table.', 'sports-leagues' ),
				'test'        => [ $this, 'test_player_stats_columns' ],
				'fix'         => null,
			],
			'utc_kickoff'              => [
				'title'       => __( 'UTC kickoff times', 'sports-leagues' ),
				'description' => __( 'Looks for finished games with an empty UTC kickoff time.', 'sports-leagues' ),
				'test'        => [ $this, 'test_utc_kickoff' ],
				'fix'         => [ $this, 'fix_utc_kickoff' ],
			],
		];

		/**
		 * Filters the Tools > Health checks (Premium adds its tables).
		 *
		 * @since 0.15.0
		 *
		 * @param array $checks Slug => [ title, description, test, fix ]. Slugs: lowercase letters and "_". A fix gets one argument:
		 *                      the count its earlier calls of the same run fixed.
		 */
		return apply_filters( 'sports-leagues/health/checks', $checks );
	}

	/**
	 * Register REST routes.
	 *
	 * @since 0.15.0
	 */
	public function add_rest_routes() {

		$args = [
			'check' => [
				'type'              => 'string',
				'required'          => true,
				'validate_callback' => function ( $value ) {
					return is_string( $value ) && array_key_exists( $value, $this->get_checks() );
				},
			],
		];

		register_rest_route(
			'sports-leagues/v1',
			'/health/test/(?P<check>[a-z_]+)',
			[
				'methods'             => 'GET',
				'callback'            => [ $this, 'rest_test' ],
				'permission_callback' => [ $this, 'check_permission' ],
				'args'                => $args,
			]
		);

		register_rest_route(
			'sports-leagues/v1',
			'/health/fix/(?P<check>[a-z_]+)',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'rest_fix' ],
				'permission_callback' => [ $this, 'check_permission' ],
				'args'                => $args,
			]
		);
	}

	/**
	 * Only administrators run checks and fixes.
	 *
	 * @return true|WP_Error
	 */
	public function check_permission() {
		if ( current_user_can( 'manage_options' ) ) {
			return true;
		}

		return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to do that.', 'sports-leagues' ), [ 'status' => rest_authorization_required_code() ] );
	}

	/**
	 * GET /health/test/{check}
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response
	 */
	public function rest_test( WP_REST_Request $request ) {
		return rest_ensure_response( $this->run_test( (string) $request->get_param( 'check' ) ) );
	}

	/**
	 * POST /health/fix/{check} - runs the fix, then the test again.
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response|WP_Error Fix result + `check` (the new test result).
	 */
	public function rest_fix( WP_REST_Request $request ) {
		$slug   = (string) $request->get_param( 'check' );
		$checks = $this->get_checks();

		if ( empty( $checks[ $slug ]['fix'] ) || ! is_callable( $checks[ $slug ]['fix'] ) ) {
			return new WP_Error( 'sl_health_no_fix', __( 'This check has no fix.', 'sports-leagues' ), [ 'status' => 400 ] );
		}

		// `done`: what the earlier calls of this run fixed, so the result text can name the total.
		$result          = (array) call_user_func( $checks[ $slug ]['fix'], absint( $request->get_param( 'done' ) ) );
		$result['check'] = $this->run_test( $slug );

		return rest_ensure_response( $result );
	}

	/**
	 * Run one check's test.
	 *
	 * @param string $slug Check slug.
	 *
	 * @return array [ status, text, fixes ].
	 */
	public function run_test( string $slug ): array {
		$checks = $this->get_checks();

		if ( empty( $checks[ $slug ]['test'] ) || ! is_callable( $checks[ $slug ]['test'] ) ) {
			return $this->result( 'problems', __( 'This check is not available.', 'sports-leagues' ) );
		}

		return wp_parse_args(
			(array) call_user_func( $checks[ $slug ]['test'] ),
			[
				'status' => 'problems',
				'text'   => '',
				'fixes'  => [],
			]
		);
	}

	/*
	|--------------------------------------------------------------------
	| Tests
	|--------------------------------------------------------------------
	*/

	/**
	 * Tables + columns declared in a CREATE TABLE SQL that the database lacks.
	 * Public: Premium runs it on its own SQL.
	 *
	 * @param string $sql Multi-table CREATE TABLE SQL.
	 *
	 * @return array Test result.
	 */
	public function test_tables( string $sql ): array {
		global $wpdb;

		$strip = function ( $name ) use ( $wpdb ) {
			return str_starts_with( $name, $wpdb->prefix ) ? substr( $name, strlen( $wpdb->prefix ) ) : $name;
		};

		preg_match_all( '/CREATE TABLE\s+`?([A-Za-z0-9_]+)`?/', $sql, $matches );

		$tables = array_map( $strip, $matches[1] );
		$gaps   = array_map( $strip, Sports_Leagues_Upgrade::get_schema_gaps( $sql ) );

		if ( $gaps ) {
			return $this->result(
				'problems',
				/* translators: %s: comma-separated missing tables and columns (table.column). */
				sprintf( __( 'Missing in the database: %s. Ask support for help and add the system info from the Support page.', 'sports-leagues' ), implode( ', ', $gaps ) )
			);
		}

		return $this->result(
			'ok',
			/* translators: 1: number of tables, 2: comma-separated table names. */
			sprintf( __( 'All %1$d tables exist: %2$s.', 'sports-leagues' ), count( $tables ), implode( ', ', $tables ) )
		);
	}

	/**
	 * Games, tournaments and teams in the trash.
	 *
	 * @return array Test result.
	 */
	public function test_items_in_trash(): array {
		$types = [
			'sl_game'       => [
				/* translators: %d: number of games. */
				'count' => _n_noop( '%d game', '%d games', 'sports-leagues' ),
				'fix'   => __( 'Open games in the trash', 'sports-leagues' ),
			],
			'sl_tournament' => [
				/* translators: %d: number of tournaments. */
				'count' => _n_noop( '%d tournament', '%d tournaments', 'sports-leagues' ),
				'fix'   => __( 'Open tournaments in the trash', 'sports-leagues' ),
			],
			'sl_team'       => [
				/* translators: %d: number of teams. */
				'count' => _n_noop( '%d team', '%d teams', 'sports-leagues' ),
				'fix'   => __( 'Open teams in the trash', 'sports-leagues' ),
			],
		];

		$parts = [];
		$fixes = [];

		foreach ( $types as $post_type => $labels ) {
			$counts  = wp_count_posts( $post_type );
			$trashed = isset( $counts->trash ) ? (int) $counts->trash : 0;

			if ( $trashed ) {
				$parts[] = sprintf( translate_nooped_plural( $labels['count'], $trashed, 'sports-leagues' ), $trashed );
				$fixes[] = [
					'label' => $labels['fix'],
					'url'   => admin_url( 'edit.php?post_status=trash&post_type=' . $post_type ),
				];
			}
		}

		if ( empty( $parts ) ) {
			return $this->result( 'ok', __( 'No games, tournaments or teams in the trash.', 'sports-leagues' ) );
		}

		/* translators: %s: list of counts, e.g. "3 games and 1 tournament". */
		return $this->result( 'problems', sprintf( __( 'In the trash: %s.', 'sports-leagues' ), wp_sprintf_l( '%l', $parts ) ), $fixes );
	}

	/**
	 * Games with no tournament, or with a tournament ID no tournament has.
	 *
	 * @return array Test result.
	 */
	public function test_games_without_tournament(): array {
		global $wpdb;

		$rows = $wpdb->get_results(
			"
			SELECT p.ID AS game_id, COALESCE( pm.meta_value, '' ) AS tournament_id
			FROM {$wpdb->posts} p
			LEFT JOIN {$wpdb->postmeta} pm ON ( pm.post_id = p.ID AND pm.meta_key = '_sl_tournament_id' )
			LEFT JOIN {$wpdb->posts} t ON ( t.ID = CAST( pm.meta_value AS UNSIGNED ) AND t.post_type = 'sl_tournament' )
			WHERE p.post_type = 'sl_game'
				AND p.post_status NOT IN ( 'trash', 'auto-draft' )
				AND t.ID IS NULL
			",
			ARRAY_A
		);

		$no_tournament = [];
		$by_missing_id = [];

		foreach ( $rows as $row ) {
			$tournament_id = absint( $row['tournament_id'] );

			if ( $tournament_id ) {
				$by_missing_id[ $tournament_id ][ (int) $row['game_id'] ] = true;
			} else {
				$no_tournament[ (int) $row['game_id'] ] = true;
			}
		}

		if ( empty( $no_tournament ) && empty( $by_missing_id ) ) {
			return $this->result( 'ok', __( 'Every game belongs to a tournament.', 'sports-leagues' ) );
		}

		$text  = [];
		$fixes = [];
		$list  = admin_url( 'edit.php?post_type=sl_game&post_status=all' );

		if ( $no_tournament ) {
			$games_qty = count( $no_tournament );

			/* translators: %d: number of games. */
			$text[]  = sprintf( _n( '%d game has no tournament.', '%d games have no tournament.', $games_qty, 'sports-leagues' ), $games_qty );
			$fixes[] = [
				/* translators: %d: number of games. */
				'label' => sprintf( _n( 'Show the %d game', 'Show the %d games', $games_qty, 'sports-leagues' ), $games_qty ),
				'url'   => add_query_arg( '_sl_tournament_id', 'none', $list ),
			];
		}

		ksort( $by_missing_id );

		foreach ( $by_missing_id as $tournament_id => $game_ids ) {
			$games_qty = count( $game_ids );

			/* translators: 1: number of games, 2: tournament ID. */
			$text[]  = sprintf( _n( '%1$d game points to a deleted tournament (ID %2$d).', '%1$d games point to a deleted tournament (ID %2$d).', $games_qty, 'sports-leagues' ), $games_qty, $tournament_id );
			$fixes[] = [
				/* translators: %d: tournament ID. */
				'label' => sprintf( _n( 'Show the game of ID %d', 'Show the games of ID %d', $games_qty, 'sports-leagues' ), $tournament_id ),
				'url'   => add_query_arg( '_sl_tournament_id', $tournament_id, $list ),
			];
		}

		return $this->result( 'problems', implode( ' ', $text ), $fixes );
	}

	/**
	 * Player game stats with no column in sl_player_statistics.
	 *
	 * @return array Test result.
	 */
	public function test_player_stats_columns(): array {
		$missing = count( $this->plugin->player_stats->check_player_stats_db_sync_needed() );

		if ( ! $missing ) {
			return $this->result( 'ok', __( 'The table has a column for every player game stat.', 'sports-leagues' ) );
		}

		return $this->result(
			'problems',
			/* translators: %d: number of player game stats. */
			sprintf( _n( '%d player game stat has no column in the sl_player_statistics table yet.', '%d player game stats have no column in the sl_player_statistics table yet.', $missing, 'sports-leagues' ), $missing ),
			[
				[
					'label' => __( 'Update the database', 'sports-leagues' ),
					'url'   => admin_url( 'admin.php?page=sl-toolbox&tab=database' ),
				],
			]
		);
	}

	/**
	 * Finished games whose sl_games row has a kickoff but no UTC kickoff
	 * (index rebuilds before 0.15.0 cleared it, SL-BUG-026).
	 *
	 * @return array Test result.
	 */
	public function test_utc_kickoff(): array {
		$games_qty = $this->count_games_without_utc_kickoff();

		if ( ! $games_qty ) {
			return $this->result( 'ok', __( 'Every finished game has a UTC kickoff time.', 'sports-leagues' ) );
		}

		return $this->result(
			'problems',
			/* translators: %d: number of games. */
			sprintf( _n( '%d game has an empty UTC kickoff time. A game index rebuild before 0.15 cleared it.', '%d games have an empty UTC kickoff time. A game index rebuild before 0.15 cleared it.', $games_qty, 'sports-leagues' ), $games_qty ),
			[
				[
					/* translators: %d: number of games. */
					'label'  => sprintf( _n( 'Fix %d game', 'Fix %d games', $games_qty, 'sports-leagues' ), $games_qty ),
					'action' => true,
				],
			]
		);
	}

	/**
	 * FROM + WHERE of the sl_games rows with a kickoff and a zero UTC kickoff, limited
	 * to the games sync_game_row() rewrites (published, fixed). Rows of other games are
	 * stale index rows, which a game index rebuild deletes - counting them here would
	 * leave the fix stuck on rows it can't change.
	 *
	 * @return string
	 */
	private function get_utc_kickoff_rows_sql(): string {
		global $wpdb;

		return "
			FROM {$wpdb->prefix}sl_games g
			INNER JOIN {$wpdb->posts} p ON ( p.ID = g.game_id AND p.post_type = 'sl_game' AND p.post_status = 'publish' )
			INNER JOIN {$wpdb->postmeta} pm ON ( pm.post_id = g.game_id AND pm.meta_key = '_sl_fixed' AND pm.meta_value = 'yes' )
			WHERE g.kickoff_gmt = '0000-00-00 00:00:00'
				AND g.kickoff <> '0000-00-00 00:00:00'
		";
	}

	/**
	 * Count the rows a UTC kickoff fix can repair.
	 *
	 * @return int
	 */
	private function count_games_without_utc_kickoff(): int {
		global $wpdb;

		return (int) $wpdb->get_var( 'SELECT COUNT( DISTINCT g.game_id ) ' . $this->get_utc_kickoff_rows_sql() ); // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared -- static SQL built from $wpdb table names.
	}

	/*
	|--------------------------------------------------------------------
	| Fixes
	|--------------------------------------------------------------------
	*/

	/**
	 * Rebuild up to FIX_BATCH rows without a UTC kickoff from post meta. The single
	 * writer derives kickoff_gmt from the kickoff and the site timezone when the
	 * `_sl_datetime_gmt` meta is empty.
	 *
	 * @param int $done Games the earlier calls of this run fixed (the screen sends it), for the total in `text`.
	 *
	 * @return array [ fixed, remaining, text ]. The screen repeats the call while `fixed` > 0 and `remaining` > 0.
	 */
	public function fix_utc_kickoff( int $done = 0 ): array {
		global $wpdb;

		$before   = $this->count_games_without_utc_kickoff();
		$game_ids = $wpdb->get_col(
			$wpdb->prepare(
				'SELECT DISTINCT g.game_id ' . $this->get_utc_kickoff_rows_sql() . ' ORDER BY g.game_id LIMIT %d', // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared -- static SQL built from $wpdb table names.
				self::FIX_BATCH
			)
		);

		foreach ( $game_ids as $game_id ) {
			$this->plugin->game->sync_game_row( (int) $game_id );
		}

		$remaining = $this->count_games_without_utc_kickoff();
		$fixed     = max( 0, $before - $remaining );
		$total     = $done + $fixed;

		return [
			'fixed'     => $fixed,
			'remaining' => $remaining,
			/* translators: %d: number of games. */
			'text'      => sprintf( _n( '%d game now has a UTC kickoff time.', '%d games now have a UTC kickoff time.', $total, 'sports-leagues' ), $total ),
		];
	}

	/**
	 * Build a test result.
	 *
	 * @param string $status "ok" or "problems".
	 * @param string $text   Result line.
	 * @param array  $fixes  Fix descriptors.
	 *
	 * @return array
	 */
	private function result( string $status, string $text, array $fixes = [] ): array {
		return [
			'status' => $status,
			'text'   => $text,
			'fixes'  => $fixes,
		];
	}
}
