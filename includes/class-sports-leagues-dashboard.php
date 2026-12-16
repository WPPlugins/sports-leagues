<?php
/**
 * Dashboard Class
 * Sports Leagues :: Dashboard.
 *
 * Everything the Dashboard (board 4) shows: the Setup checklist, the Games card, active
 * tournaments, the counts with their Add rules, the Sport line, the promo and What's new.
 * Reads only; the one write is hiding the Setup list.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Sports_Leagues_Dashboard {

	/**
	 * 'yes' = the Setup list is hidden. Absent = shown (sites that had games on update to 0.15 get 'yes').
	 */
	const SETUP_HIDDEN_OPTION = 'sl_dashboard_setup_hidden';

	/**
	 * Rows per Games card list.
	 */
	const GAMES_LIMIT = 5;

	/**
	 * Rows in the Active tournaments card.
	 */
	const TOURNAMENTS_LIMIT = 5;

	/**
	 * A tournament without both dates stays active this many days after its last game.
	 */
	const ACTIVE_DAYS = 30;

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
	 * Register REST routes.
	 *
	 * @since 0.15.0
	 */
	public function add_rest_routes() {
		register_rest_route(
			'sports-leagues/v1',
			'/dashboard/setup',
			[
				'methods'             => 'POST',
				'callback'            => [ $this, 'save_setup_hidden' ],
				'permission_callback' => [ $this, 'check_permission' ],
				'args'                => [
					'hidden' => [
						'required' => true,
						'type'     => 'boolean',
					],
				],
			]
		);
	}

	/**
	 * Dashboard routes need manage_options.
	 *
	 * @since 0.15.0
	 *
	 * @return bool|WP_Error
	 */
	public function check_permission() {
		if ( current_user_can( 'manage_options' ) ) {
			return true;
		}

		return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to do that.', 'sports-leagues' ), [ 'status' => rest_authorization_required_code() ] );
	}

	/**
	 * Hide or show the Setup list.
	 *
	 * @since 0.15.0
	 *
	 * @param WP_REST_Request $request Request.
	 *
	 * @return WP_REST_Response
	 */
	public function save_setup_hidden( WP_REST_Request $request ): WP_REST_Response {
		$hidden = (bool) $request->get_param( 'hidden' );

		if ( $hidden ) {
			update_option( self::SETUP_HIDDEN_OPTION, 'yes', false );
		} else {
			delete_option( self::SETUP_HIDDEN_OPTION );
		}

		return rest_ensure_response( [ 'hidden' => $hidden ] );
	}

	/**
	 * All Dashboard data.
	 *
	 * @since 0.15.0
	 *
	 * @return array {
	 *     @type array  $counts      Entity key => published count (10 keys).
	 *     @type array  $tiles       Count strip + Add New ▾, in menu order (see get_tiles()).
	 *     @type array  $setup       Setup checklist (see get_setup()).
	 *     @type array  $games       Games card (see get_games()).
	 *     @type array  $tournaments Active tournaments (see get_active_tournaments()).
	 *     @type array  $sport       Sport line (see get_sport()).
	 *     @type string $promo       'premium' (free), 'hub' (Premium without an API key or Sports API Hub) or ''.
	 *     @type bool   $premium     Premium is loaded.
	 *     @type array  $news        What's new (see get_news()).
	 * }
	 */
	public function get_data(): array {
		$counts = $this->get_counts();

		return [
			'counts'      => $counts,
			'tiles'       => $this->get_tiles( $counts ),
			'setup'       => $this->get_setup( $counts ),
			'samples'     => $this->get_samples(),
			'preset_gap'  => Sports_Leagues_Config::get_preset_gap(),
			'games'       => $this->get_games(),
			'tournaments' => $this->get_active_tournaments(),
			'sport'       => $this->get_sport(),
			'promo'       => $this->get_promo(),
			'premium'     => function_exists( 'sports_leagues_premium' ),
			/**
			 * Filters the Dashboard's What's new (Premium adds its changelog lines).
			 *
			 * @since 0.15.0
			 *
			 * @param array                    $news      [ version, items, url ] or [].
			 * @param Sports_Leagues_Dashboard $dashboard This class (get_news() parses a changelog.txt).
			 */
			'news'        => apply_filters( 'sports-leagues/dashboard/news', $this->get_news( Sports_Leagues::dir( 'changelog.txt' ) ), $this ),
		];
	}

	/**
	 * Published counts (WordPress caches the post and term counts).
	 *
	 * @since 0.15.0
	 *
	 * @return array
	 */
	public function get_counts(): array {
		global $wpdb;

		$posts = static function ( string $post_type ): int {
			return absint( wp_count_posts( $post_type )->publish ?? 0 );
		};

		$counts = [
			// Stages are sl_tournament posts too (post_parent = the tournament): count the tournaments only.
			'tournaments' => absint( $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->posts} WHERE post_type = 'sl_tournament' AND post_status = 'publish' AND post_parent = 0" ) ), // phpcs:ignore WordPress.DB.DirectDatabaseQuery
			'games'       => absint( $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}sl_games" ) ), // phpcs:ignore WordPress.DB.DirectDatabaseQuery
			'standings'   => $posts( 'sl_standing' ),
			'leagues'     => absint( wp_count_terms( [ 'taxonomy' => 'sl_league', 'hide_empty' => false ] ) ),
			'seasons'     => absint( wp_count_terms( [ 'taxonomy' => 'sl_season', 'hide_empty' => false ] ) ),
			'teams'       => $posts( 'sl_team' ),
			'players'     => $posts( 'sl_player' ),
			'staff'       => $posts( 'sl_staff' ),
			'officials'   => $posts( 'sl_official' ),
			'venues'      => $posts( 'sl_venue' ),
		];

		/**
		 * The Dashboard's published counts: the stats strip, the Setup checklist and what Add New blocks (no
		 * tournament = no Add Game / Add Standing).
		 *
		 * @since 0.15.0
		 *
		 * @param array $counts Key => count: tournaments (top-level only), games, standings, leagues, seasons, teams,
		 *                      players, staff, officials, venues.
		 */
		$filtered = apply_filters( 'sports-leagues/dashboard/counts', $counts );

		return is_array( $filtered ) ? array_map( 'absint', array_merge( $counts, $filtered ) ) : $counts;
	}

	/**
	 * Count tiles in menu order, with the Add rules: tournaments need a league and a season,
	 * games need a tournament and 2 teams, standings need a tournament.
	 *
	 * @since 0.15.0
	 *
	 * @param array $counts From get_counts().
	 *
	 * @return array {
	 *     @type array  $items   Key => [ icon, label, add_label, count, list_url, add_url, can_add, need ].
	 *     @type string $blocked One line under the strip when something can't be added yet, else ''.
	 *     @type string $blocked_link_label Link text for that line.
	 *     @type string $blocked_url        Its URL.
	 * }
	 */
	public function get_tiles( array $counts ): array {
		$no_league_season = ! ( $counts['leagues'] > 0 && $counts['seasons'] > 0 );

		$game_need = '';

		if ( 0 === $counts['tournaments'] ) {
			$game_need = __( 'Needs a tournament.', 'sports-leagues' );
		} elseif ( $counts['teams'] < 2 ) {
			$game_need = __( 'Needs 2 teams.', 'sports-leagues' );
		}

		$list_post = static function ( string $post_type ): string {
			return admin_url( 'edit.php?post_type=' . $post_type );
		};

		$new_post = static function ( string $post_type ): string {
			return admin_url( 'post-new.php?post_type=' . $post_type );
		};

		$term_page = static function ( string $taxonomy ): string {
			return admin_url( 'edit-tags.php?taxonomy=' . $taxonomy . '&post_type=sl_tournament' );
		};

		$items = [
			'tournaments' => [ 'tournament', __( 'Tournaments', 'sports-leagues' ), __( 'Tournament', 'sports-leagues' ), $list_post( 'sl_tournament' ), $new_post( 'sl_tournament' ), $no_league_season ? __( 'Needs a league and a season.', 'sports-leagues' ) : '' ],
			'games'       => [ 'game', __( 'Games', 'sports-leagues' ), __( 'Game', 'sports-leagues' ), $list_post( 'sl_game' ), $new_post( 'sl_game' ), $game_need ],
			'standings'   => [ 'standing', __( 'Standings', 'sports-leagues' ), __( 'Standing', 'sports-leagues' ), $list_post( 'sl_standing' ), $new_post( 'sl_standing' ), 0 === $counts['tournaments'] ? __( 'Needs a tournament.', 'sports-leagues' ) : '' ],
			'leagues'     => [ 'league', __( 'Leagues', 'sports-leagues' ), __( 'League', 'sports-leagues' ), $term_page( 'sl_league' ), $term_page( 'sl_league' ), '' ],
			'seasons'     => [ 'season', __( 'Seasons', 'sports-leagues' ), __( 'Season', 'sports-leagues' ), $term_page( 'sl_season' ), $term_page( 'sl_season' ), '' ],
			'teams'       => [ 'team', __( 'Teams', 'sports-leagues' ), __( 'Team', 'sports-leagues' ), $list_post( 'sl_team' ), $new_post( 'sl_team' ), '' ],
			'players'     => [ 'player', __( 'Players', 'sports-leagues' ), __( 'Player', 'sports-leagues' ), $list_post( 'sl_player' ), $new_post( 'sl_player' ), '' ],
			'staff'       => [ 'staff', __( 'Staff', 'sports-leagues' ), __( 'Staff', 'sports-leagues' ), $list_post( 'sl_staff' ), $new_post( 'sl_staff' ), '' ],
			'officials'   => [ 'official', __( 'Officials', 'sports-leagues' ), __( 'Official', 'sports-leagues' ), $list_post( 'sl_official' ), $new_post( 'sl_official' ), '' ],
			'venues'      => [ 'venue', __( 'Venues', 'sports-leagues' ), __( 'Venue', 'sports-leagues' ), $list_post( 'sl_venue' ), $new_post( 'sl_venue' ), '' ],
		];

		$output = [];

		foreach ( $items as $key => $item ) {
			$output[ $key ] = [
				'icon'      => $item[0],
				'label'     => $item[1],
				'add_label' => $item[2],
				'count'     => $counts[ $key ],
				'list_url'  => $item[3],
				'add_url'   => $item[4],
				'can_add'   => '' === $item[5],
				'need'      => $item[5],
			];
		}

		// One line under the strip instead of a note in each tile.
		$blocked = [ '', '', '' ];

		if ( $no_league_season ) {
			$blocked = [ __( 'Tournaments need a league and a season; games and standings need a tournament.', 'sports-leagues' ), __( 'Add a league and a season', 'sports-leagues' ), $term_page( 'sl_league' ) ];
		} elseif ( 0 === $counts['tournaments'] ) {
			$blocked = [ __( 'Games and standings need a tournament first.', 'sports-leagues' ), __( 'Add a tournament', 'sports-leagues' ), $new_post( 'sl_tournament' ) ];
		} elseif ( $counts['teams'] < 2 ) {
			$blocked = [ __( 'Games need two teams first.', 'sports-leagues' ), __( 'Add teams', 'sports-leagues' ), $new_post( 'sl_team' ) ];
		}

		return [
			'items'              => $output,
			'blocked'            => $blocked[0],
			'blocked_link_label' => $blocked[1],
			'blocked_url'        => $blocked[2],
		];
	}

	/**
	 * Setup checklist: the wizard's 5 steps, each read from real data. Open steps link to the
	 * screen that does the step (Phase 6 re-points them to the wizard).
	 *
	 * @since 0.15.0
	 *
	 * @param array $counts From get_counts().
	 *
	 * @return array {
	 *     @type bool   $hidden   The owner hid the list.
	 *     @type int    $done     Steps done, 0-5.
	 *     @type bool   $all_done All 5 done.
	 *     @type string $next_url Link of the first open step ('' when all done) - the header button.
	 *     @type string $done_url Public page of the only tournament ('' with none or several) - "Setup done" line.
	 *     @type array  $steps    Key => [ done, label, desc, link_label, url ].
	 * }
	 */
	public function get_setup( array $counts ): array {
		$sport         = (string) Sports_Leagues_Config::get_value( 'sport' );
		$active_season = absint( Sports_Leagues_Options::get_value( 'active_season' ) );
		$season_term   = $active_season ? get_term( $active_season, 'sl_season' ) : null;
		$season_name   = $season_term instanceof WP_Term ? $season_term->name : '';

		$sport_title = '';

		foreach ( Sports_Leagues_Config::get_sports_available() as $sport_item ) {
			if ( ( $sport_item['slug'] ?? '' ) === $sport ) {
				$sport_title = $sport_item['title'] ?? '';
			}
		}

		$sport_set   = '' !== $sport || $this->has_unnamed_sport();
		$sport_title = $sport_title ?: ( '' !== $sport ? $sport : __( 'Sport', 'sports-leagues' ) );
		$sport_url   = admin_url( 'admin.php?page=sl-configurator' );

		// Step 1: sport.
		$has_stats  = ! empty( json_decode( (string) get_option( 'sl_columns_game', '[]' ), true ) );
		$has_events = ! empty( Sports_Leagues_Event::get_value( 'events', [] ) );

		$steps = [];

		$steps['sport'] = [
			'done'       => $sport_set,
			'label'      => __( 'Sport', 'sports-leagues' ),
			/* translators: %s: sport name */
			'desc'       => $sport_set ? ( $has_stats && $has_events ? sprintf( __( '%s, with player stats and game events', 'sports-leagues' ), $sport_title ) : $sport_title ) : __( 'Pick a sport to load its periods, positions and standing rules.', 'sports-leagues' ),
			'link_label' => $sport_set ? __( 'Sport Setup', 'sports-leagues' ) : __( 'Choose a sport', 'sports-leagues' ),
			'url'        => $sport_url,
		];

		// Step 2: league + season, one of them the active season.
		$league_done = $counts['leagues'] > 0 && $counts['seasons'] > 0 && '' !== $season_name;
		$league_url  = admin_url( 'edit-tags.php?taxonomy=sl_league&post_type=sl_tournament' );

		if ( $league_done ) {
			$league_terms = 1 === $counts['leagues'] ? get_terms( [ 'taxonomy' => 'sl_league', 'hide_empty' => false, 'number' => 1 ] ) : [];
			$league_name  = is_array( $league_terms ) && ! empty( $league_terms[0] ) ? $league_terms[0]->name : sprintf(
				/* translators: %d: number of leagues */
				_n( '%d league', '%d leagues', $counts['leagues'], 'sports-leagues' ),
				$counts['leagues']
			);

			$league_desc = sprintf(
				/* translators: 1: league name or "3 leagues", 2: season name */
				__( '%1$s · %2$s, the active season', 'sports-leagues' ),
				$league_name,
				$season_name
			);
		} else {
			$league_desc = __( 'A league and a season, set as the active season.', 'sports-leagues' );
			$league_link = __( 'Add them', 'sports-leagues' );

			if ( $counts['leagues'] > 0 && 0 === $counts['seasons'] ) {
				$league_url  = admin_url( 'edit-tags.php?taxonomy=sl_season&post_type=sl_tournament' );
				$league_link = __( 'Add a season', 'sports-leagues' );
			} elseif ( $counts['leagues'] > 0 && $counts['seasons'] > 0 ) {
				$league_url  = Sports_Leagues_Settings_Page::get_url( 'general' );
				$league_link = __( 'Set the active season', 'sports-leagues' );
			}
		}

		$steps['league'] = [
			'done'       => $league_done,
			'label'      => __( 'League and season', 'sports-leagues' ),
			'desc'       => $league_desc,
			'link_label' => $league_done ? __( 'Leagues', 'sports-leagues' ) : $league_link,
			'url'        => $league_url,
		];

		// Step 3: teams.
		$teams_done = $counts['teams'] >= 2;

		$steps['teams'] = [
			'done'       => $teams_done,
			'label'      => __( 'Teams', 'sports-leagues' ),
			/* translators: %d: number of teams */
			'desc'       => $teams_done ? sprintf( _n( '%d team', '%d teams', $counts['teams'], 'sports-leagues' ), $counts['teams'] ) : __( 'At least two teams.', 'sports-leagues' ),
			'link_label' => $teams_done ? __( 'Teams', 'sports-leagues' ) : __( 'Add teams', 'sports-leagues' ),
			'url'        => admin_url( $teams_done ? 'edit.php?post_type=sl_team' : 'post-new.php?post_type=sl_team' ),
		];

		// Step 4: tournament.
		$tour_done = $counts['tournaments'] > 0;
		$tour_desc = __( 'One round-robin group with your teams.', 'sports-leagues' );
		$tour_link = __( 'Create it', 'sports-leagues' );
		$tour_url  = admin_url( 'post-new.php?post_type=sl_tournament' );
		$done_url  = '';

		if ( $tour_done ) {
			$tour_link = __( 'Tournaments', 'sports-leagues' );
			$tour_url  = admin_url( 'edit.php?post_type=sl_tournament' );
			/* translators: %d: number of tournaments */
			$tour_desc = sprintf( _n( '%d tournament', '%d tournaments', $counts['tournaments'], 'sports-leagues' ), $counts['tournaments'] );

			if ( 1 === $counts['tournaments'] ) {
				$tour_ids = get_posts(
					[
						'post_type'   => 'sl_tournament',
						'post_parent' => 0,
						'post_status' => 'publish',
						'numberposts' => 1,
						'fields'      => 'ids',
					]
				);

				if ( ! empty( $tour_ids[0] ) ) {
					$tour_desc = get_the_title( $tour_ids[0] );
					$tour_link = __( 'Open the tournament', 'sports-leagues' );
					$tour_url  = self::edit_url( $tour_ids[0] );
					$done_url  = (string) get_permalink( $tour_ids[0] );
				}
			}
		}

		$steps['tournament'] = [
			'done'       => $tour_done,
			'label'      => __( 'Tournament', 'sports-leagues' ),
			'desc'       => $tour_desc,
			'link_label' => $tour_link,
			'url'        => $tour_url,
		];

		// Step 5: games. A stopped wizard run hasn't made all of them yet.
		$wizard_state = (string) ( $this->plugin->setup->get_state()['state'] ?? '' );
		$running      = 'running' === $wizard_state;
		$games_done   = $counts['games'] > 0 && ! $running;
		$games_desc   = __( 'A round-robin schedule. Sample results are optional.', 'sports-leagues' );

		if ( $games_done ) {
			$games_desc = $this->plugin->sample_data->exists()
				/* translators: %d: number of games */
				? sprintf( _n( '%d game, with sample results', '%d games, with sample results', $counts['games'], 'sports-leagues' ), $counts['games'] )
				/* translators: %d: number of games */
				: sprintf( _n( '%d game', '%d games', $counts['games'], 'sports-leagues' ), $counts['games'] );
		}

		$steps['games'] = [
			'done'       => $games_done,
			'label'      => __( 'Games', 'sports-leagues' ),
			'desc'       => $games_desc,
			'link_label' => $games_done ? __( 'Games', 'sports-leagues' ) : __( 'Schedule games', 'sports-leagues' ),
			'url'        => admin_url( $games_done ? 'edit.php?post_type=sl_game' : 'post-new.php?post_type=sl_game' ),
		];

		// An open step opens the wizard while it hasn't run and the site has no games (same rule as FL), its own
		// screen after. A stopped run carries on from where it stopped (`resume`).
		if ( $running || ( 'done' !== $wizard_state && 0 === $counts['games'] ) ) {
			$wizard_url = add_query_arg(
				$running ? [ 'page' => Sports_Leagues_Setup::MENU_SLUG, 'resume' => 1 ] : [ 'page' => Sports_Leagues_Setup::MENU_SLUG ],
				admin_url( 'admin.php' )
			);

			foreach ( $steps as $key => $step ) {
				if ( ! $step['done'] ) {
					$steps[ $key ]['url'] = $wizard_url;
				}
			}
		}

		$done     = count( array_filter( wp_list_pluck( $steps, 'done' ) ) );
		$next_url = '';

		foreach ( $steps as $step ) {
			if ( ! $step['done'] ) {
				$next_url = $step['url'];
				break;
			}
		}

		return [
			'hidden'   => 'yes' === get_option( self::SETUP_HIDDEN_OPTION ),
			'done'     => $done,
			'all_done' => count( $steps ) === $done,
			'next_url' => $next_url,
			'done_url' => $done_url,
			'steps'    => $steps,
		];
	}

	/**
	 * Sample-results warning (board 4): the wizard's sample games still on the site. Hidden while the wizard is still
	 * creating them (the remover refuses then).
	 *
	 * @since 0.15.0
	 *
	 * @return array { games: int, tournament: string }, [] with no sample results.
	 */
	public function get_samples(): array {
		$marker = $this->plugin->sample_data->get();

		if ( [] === $marker || 'running' === ( $this->plugin->setup->get_state()['state'] ?? '' ) ) {
			return [];
		}

		$game_ids = array_values( array_filter( array_map( 'absint', (array) ( $marker['ids']['games'] ?? [] ) ) ) );
		$games    = $game_ids ? get_posts(
			[
				'post_type'   => 'sl_game',
				'post_status' => 'any',
				'post__in'    => $game_ids,
				'numberposts' => -1,
				'fields'      => 'ids',
			]
		) : [];

		$tournament_id = absint( ( (array) ( $marker['ids']['tournaments'] ?? [] ) )[0] ?? 0 );

		return [
			'games'      => count( $games ),
			'tournament' => $tournament_id && get_post( $tournament_id ) ? get_the_title( $tournament_id ) : '',
		];
	}

	/**
	 * Games card. Live now = games being reported live (Premium live scoring), by kickoff. Today = kickoff
	 * today, not finished, not live, no special status - listed only with live reporting, each with its
	 * Report Live link. Waiting = the kickoff has passed, no result, no special status (postponed,
	 * cancelled), not live; newest first. Next = kickoff still to come, soonest first (from tomorrow
	 * while the Today group shows).
	 *
	 * @since 0.15.0
	 *
	 * @return array {
	 *     @type array  $live          Rows (see prepare_game_rows()) + live (Sports_Leagues_Game::get_admin_live_games()), up to GAMES_LIMIT.
	 *     @type int    $live_count    All live games.
	 *     @type string $live_url      The Games list's Live view.
	 *     @type array  $today         Rows + time + report_url, up to GAMES_LIMIT.
	 *     @type int    $today_count   All of today's games still to be played.
	 *     @type string $today_url     The Games list filtered to today.
	 *     @type array  $waiting       Rows + result_url (the row in the Waiting view), up to GAMES_LIMIT.
	 *     @type int    $waiting_count All waiting games.
	 *     @type string $waiting_url   The Games list's Waiting for a result view.
	 *     @type array  $next          Rows, up to GAMES_LIMIT.
	 * }
	 */
	public function get_games(): array {
		global $wpdb;

		$now       = current_time( 'mysql' );
		$today     = substr( $now, 0, 10 );
		$day_end   = $today . ' 23:59:59';
		$next_from = $now;

		$live_games = $this->plugin->game->get_admin_live_games();
		$live_rows  = [];
		$today_rows = [];
		$today_all  = 0;

		// phpcs:disable WordPress.DB.DirectDatabaseQuery
		if ( $live_games ) {
			$live_ids = implode( ',', array_keys( $live_games ) );

			// phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- $live_ids are absint() keys.
			$live_found = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT game_id, tournament_id, stage_id, group_id, home_team, away_team, kickoff FROM {$wpdb->prefix}sl_games WHERE game_id IN ({$live_ids}) ORDER BY kickoff ASC, game_id ASC LIMIT %d",
					self::GAMES_LIMIT
				),
				ARRAY_A
			);
			// phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared

			foreach ( $this->prepare_game_rows( $live_found ?: [], false ) as $row ) {
				$row['live'] = $live_games[ $row['id'] ];
				$live_rows[] = $row;
			}
		}

		// Today's games matter here only with a Live Desk to open ( Premium answers the filter ).
		if ( has_filter( 'sports-leagues/admin/live_report_url' ) ) {
			$today_where = $wpdb->prepare( "finished = 0 AND special_status = '' AND kickoff >= %s AND kickoff <= %s", $today . ' 00:00:00', $day_end );

			if ( $live_games ) {
				$today_where .= ' AND game_id NOT IN (' . implode( ',', array_keys( $live_games ) ) . ')';
			}

			// phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- $today_where is prepared above, the IDs are absint() keys.
			$today_found = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT game_id, tournament_id, stage_id, group_id, home_team, away_team, kickoff FROM {$wpdb->prefix}sl_games WHERE {$today_where} ORDER BY kickoff ASC, game_id ASC LIMIT %d",
					self::GAMES_LIMIT
				),
				ARRAY_A
			);

			foreach ( $this->prepare_game_rows( $today_found ?: [], false ) as $index => $row ) {
				$row['report_url'] = $this->plugin->game->get_live_report_url( $row['id'] );

				if ( '' === $row['report_url'] ) {
					continue;
				}

				$row['time']  = date_i18n( get_option( 'time_format' ), strtotime( $today_found[ $index ]['kickoff'] ) );
				$today_rows[] = $row;
			}

			if ( $today_rows ) {
				$today_all = absint( $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}sl_games WHERE {$today_where}" ) );
				$next_from = $day_end;
			}
			// phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		}

		$waiting_where = Sports_Leagues_Game::get_waiting_where( '', $now );

		// phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- $waiting_where is prepared above.
		$waiting_count = absint( $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}sl_games WHERE {$waiting_where}" ) );

		$waiting = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT game_id, tournament_id, stage_id, group_id, home_team, away_team, kickoff FROM {$wpdb->prefix}sl_games WHERE {$waiting_where} ORDER BY kickoff DESC, game_id DESC LIMIT %d",
				self::GAMES_LIMIT
			),
			ARRAY_A
		);
		// phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared

		$next = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT game_id, tournament_id, stage_id, group_id, home_team, away_team, kickoff FROM {$wpdb->prefix}sl_games WHERE finished = 0 AND special_status = '' AND kickoff > %s ORDER BY kickoff ASC, game_id ASC LIMIT %d",
				$next_from,
				self::GAMES_LIMIT
			),
			ARRAY_A
		);
		// phpcs:enable WordPress.DB.DirectDatabaseQuery

		// Add result opens the game's row in the Waiting view (same order as here, so the row is on page 1).
		$waiting_url  = admin_url( 'edit.php?post_type=sl_game&sl_view=waiting' );
		$waiting_rows = $this->prepare_game_rows( $waiting ?: [], false );

		foreach ( $waiting_rows as $index => $row ) {
			$waiting_rows[ $index ]['result_url'] = $waiting_url . '#post-' . $row['id'];
		}

		return [
			'live'          => $live_rows,
			'live_count'    => count( $live_games ),
			'live_url'      => admin_url( 'edit.php?post_type=sl_game&sl_view=live' ),
			'today'         => $today_rows,
			'today_count'   => $today_all,
			'today_url'     => admin_url( 'edit.php?post_type=sl_game&_sl_date_from=' . $today . '&_sl_date_to=' . $today ),
			'waiting'       => $waiting_rows,
			'waiting_count' => $waiting_count,
			'waiting_url'   => $waiting_url,
			'next'          => $this->prepare_game_rows( $next ?: [], true ),
		];
	}

	/**
	 * Game rows for the card.
	 *
	 * @since 0.15.0
	 *
	 * @param array $rows      sl_games rows.
	 * @param bool  $with_time Add the kickoff time to the date.
	 *
	 * @return array [ id, date, edit_url, home => [ title, logo ], away => [ title, logo ], where ].
	 */
	protected function prepare_game_rows( array $rows, bool $with_time ): array {
		$output = [];

		foreach ( $rows as $row ) {
			$timestamp = strtotime( $row['kickoff'] );

			if ( wp_date( 'Y' ) === gmdate( 'Y', $timestamp ) ) {
				/* translators: date of a game on the Dashboard, PHP date format (https://www.php.net/manual/datetime.format.php) */
				$date = date_i18n( _x( 'D j M', 'dashboard game date', 'sports-leagues' ), $timestamp );
			} else {
				/* translators: date of a game in another year on the Dashboard, PHP date format (https://www.php.net/manual/datetime.format.php) */
				$date = date_i18n( _x( 'D j M Y', 'dashboard game date, other year', 'sports-leagues' ), $timestamp );
			}

			if ( $with_time ) {
				$date .= ' · ' . date_i18n( get_option( 'time_format' ), $timestamp );
			}

			$output[] = [
				'id'       => absint( $row['game_id'] ),
				'date'     => $date,
				'edit_url' => self::edit_url( absint( $row['game_id'] ) ),
				'home'     => $this->get_team_card( absint( $row['home_team'] ) ),
				'away'     => $this->get_team_card( absint( $row['away_team'] ) ),
				'where'    => $this->get_game_where( absint( $row['tournament_id'] ), absint( $row['stage_id'] ), absint( $row['group_id'] ) ),
			];
		}

		return $output;
	}

	/**
	 * Editor link of a game or tournament. Built directly: the Dashboard is manage_options only,
	 * and get_edit_post_link() is '' when the user check fails (CLI, a REST call without a user).
	 *
	 * @param int $post_id Post ID.
	 *
	 * @return string
	 */
	protected static function edit_url( int $post_id ): string {
		return admin_url( 'post.php?post=' . $post_id . '&action=edit' );
	}

	/**
	 * Team title + logo for a game row.
	 *
	 * @param int $team_id Team ID.
	 *
	 * @return array [ title, logo ].
	 */
	protected function get_team_card( int $team_id ): array {
		$team = $this->plugin->team->get_team_by_id( $team_id );

		return [
			'title' => is_object( $team ) ? (string) $team->title : '',
			'logo'  => is_object( $team ) ? (string) ( $team->logo_small ?: $team->logo ) : '',
		];
	}

	/**
	 * Where a game is played: tournament, then the stage when there are several, then the group
	 * when its stage has several.
	 *
	 * @param int $tournament_id Tournament ID.
	 * @param int $stage_id      Stage ID.
	 * @param int $group_id      Group ID inside the stage.
	 *
	 * @return string
	 */
	protected function get_game_where( int $tournament_id, int $stage_id, int $group_id ): string {
		$tournament = $this->plugin->tournament->get_tournament( $tournament_id );

		if ( ! is_object( $tournament ) ) {
			return '';
		}

		$parts  = [ $tournament->title ];
		$stages = is_array( $tournament->stages ) ? $tournament->stages : [];

		foreach ( $stages as $stage ) {
			if ( absint( $stage->id ) !== $stage_id ) {
				continue;
			}

			if ( count( $stages ) > 1 ) {
				$parts[] = $stage->title;
			}

			$groups = is_array( $stage->groups ) ? $stage->groups : [];

			if ( count( $groups ) > 1 ) {
				foreach ( $groups as $group ) {
					if ( absint( $group->id ?? 0 ) === $group_id && ! empty( $group->title ) ) {
						$parts[] = $group->title;
					}
				}
			}
		}

		return implode( ' · ', array_filter( $parts ) );
	}

	/**
	 * Active tournaments. With both dates set, the dates decide (today between them), and one starting within
	 * ACTIVE_DAYS days is listed too, as upcoming (owner 2026-11-29: the wizard's tournament starts next Saturday).
	 * Without them, a tournament is active while it has a game with no result (postponed and
	 * cancelled games don't count) or a game in the last ACTIVE_DAYS days (owner, 2026-11-11).
	 * Most recent game first, upcoming ones last.
	 *
	 * @since 0.15.0
	 *
	 * @return array {
	 *     @type int   $count All active + upcoming tournaments.
	 *     @type array $items Up to TOURNAMENTS_LIMIT: [ id, title, logo, edit_url, stage, played, total, games_url, standings_url,
	 *                        starts: Y-m-d of an upcoming one, else '', sample: holds the wizard's sample results ].
	 * }
	 */
	public function get_active_tournaments(): array {
		global $wpdb;

		$now = current_time( 'mysql' );

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT tournament_id, COUNT(*) AS total, SUM( finished = 1 ) AS played,
					SUM( finished = 0 AND special_status = '' ) AS open_games,
					MAX( CASE WHEN kickoff > '1000-01-01 00:00:00' AND kickoff <= %s THEN kickoff END ) AS last_kickoff
				FROM {$wpdb->prefix}sl_games
				GROUP BY tournament_id",
				$now
			),
			ARRAY_A
		);

		$games = [];

		foreach ( $rows ?: [] as $row ) {
			$games[ absint( $row['tournament_id'] ) ] = $row;
		}

		$active = [];

		foreach ( $this->plugin->tournament->get_tournaments() as $tournament ) {
			if ( 'publish' !== get_post_status( $tournament->id ) ) {
				continue;
			}

			$stats     = $games[ absint( $tournament->id ) ] ?? [];
			$date_from = get_post_meta( $tournament->id, '_sl_date_from', true );
			$date_to   = get_post_meta( $tournament->id, '_sl_date_to', true );
			$upcoming  = self::is_upcoming_tournament( $date_from, $date_to, $now );

			if ( ! $upcoming && ! self::is_active_tournament( $date_from, $date_to, $stats, $now ) ) {
				continue;
			}

			$active[] = [
				'tournament' => $tournament,
				'stats'      => $stats,
				'starts'     => $upcoming ? (string) $date_from : '',
				'sort'       => $upcoming ? '' : (string) ( $stats['last_kickoff'] ?? '' ),
			];
		}

		usort(
			$active,
			static function ( $a, $b ) {
				return strcmp( $b['sort'], $a['sort'] ) ?: absint( $b['tournament']->id ) <=> absint( $a['tournament']->id );
			}
		);

		$items       = [];
		$sample_tour = array_map( 'absint', (array) ( $this->plugin->sample_data->get()['ids']['tournaments'] ?? [] ) );

		foreach ( array_slice( $active, 0, self::TOURNAMENTS_LIMIT ) as $item ) {
			$tournament = $item['tournament'];

			$items[] = [
				'id'            => absint( $tournament->id ),
				'title'         => (string) $tournament->title,
				'logo'          => (string) $tournament->logo,
				'edit_url'      => self::edit_url( absint( $tournament->id ) ),
				'stage'         => $this->get_stage_line( $tournament ),
				'played'        => absint( $item['stats']['played'] ?? 0 ),
				'total'         => absint( $item['stats']['total'] ?? 0 ),
				'games_url'     => admin_url( 'edit.php?post_type=sl_game&_sl_tournament_id=' . absint( $tournament->id ) ),
				'standings_url' => admin_url( 'edit.php?post_type=sl_standing&_sl_tournament_id=' . absint( $tournament->id ) ),
				'starts'        => $item['starts'],
				'sample'        => in_array( absint( $tournament->id ), $sample_tour, true ),
			];
		}

		return [
			'count' => count( $active ),
			'items' => $items,
		];
	}

	/**
	 * The upcoming-tournament rule: both dates set (Y-m-d), and the first one after today but within ACTIVE_DAYS days.
	 *
	 * @since 0.15.0
	 *
	 * @param mixed  $date_from `_sl_date_from` meta.
	 * @param mixed  $date_to   `_sl_date_to` meta.
	 * @param string $now       Site-local 'Y-m-d H:i:s'.
	 *
	 * @return bool
	 */
	public static function is_upcoming_tournament( $date_from, $date_to, string $now ): bool {
		$date_from = is_string( $date_from ) ? trim( $date_from ) : '';
		$date_to   = is_string( $date_to ) ? trim( $date_to ) : '';

		if ( ! preg_match( '/^\d{4}-\d{2}-\d{2}$/', $date_from ) || ! preg_match( '/^\d{4}-\d{2}-\d{2}$/', $date_to ) ) {
			return false;
		}

		$today = substr( $now, 0, 10 );
		$until = gmdate( 'Y-m-d', strtotime( $today . ' UTC' ) + self::ACTIVE_DAYS * DAY_IN_SECONDS );

		return $today < $date_from && $date_from <= $until;
	}

	/**
	 * The active-tournament rule. Both dates set (Y-m-d) → today must be between them.
	 * Otherwise → a game with no result and no special status, or a game in the last
	 * ACTIVE_DAYS days.
	 *
	 * @since 0.15.0
	 *
	 * @param mixed  $date_from `_sl_date_from` meta.
	 * @param mixed  $date_to   `_sl_date_to` meta.
	 * @param array  $stats     [ open_games, last_kickoff ] from sl_games (empty = no games).
	 * @param string $now       Site-local 'Y-m-d H:i:s'.
	 *
	 * @return bool
	 */
	public static function is_active_tournament( $date_from, $date_to, array $stats, string $now ): bool {
		$validate = static function ( $date ): string {
			$date = is_string( $date ) ? trim( $date ) : '';

			return preg_match( '/^\d{4}-\d{2}-\d{2}$/', $date ) ? $date : '';
		};

		$date_from = $validate( $date_from );
		$date_to   = $validate( $date_to );

		if ( $date_from && $date_to ) {
			$today = substr( $now, 0, 10 );

			return $date_from <= $today && $today <= $date_to;
		}

		$recent = gmdate( 'Y-m-d H:i:s', strtotime( $now . ' UTC' ) - self::ACTIVE_DAYS * DAY_IN_SECONDS );

		return absint( $stats['open_games'] ?? 0 ) > 0 || ( ! empty( $stats['last_kickoff'] ) && $stats['last_kickoff'] >= $recent );
	}

	/**
	 * One line about a tournament's structure: "Regular Season · 2 groups" or "3 stages".
	 *
	 * @param object $tournament From Sports_Leagues_Tournament::get_tournaments().
	 *
	 * @return string
	 */
	protected function get_stage_line( $tournament ): string {
		$stages = is_array( $tournament->stages ) ? $tournament->stages : [];

		if ( count( $stages ) > 1 ) {
			/* translators: %d: number of tournament stages */
			return sprintf( _n( '%d stage', '%d stages', count( $stages ), 'sports-leagues' ), count( $stages ) );
		}

		if ( empty( $stages ) ) {
			return '';
		}

		$groups = is_array( $stages[0]->groups ) ? count( $stages[0]->groups ) : 0;
		$parts  = [ $stages[0]->title ];

		if ( $groups > 1 ) {
			/* translators: %d: number of groups in a stage */
			$parts[] = sprintf( _n( '%d group', '%d groups', $groups, 'sports-leagues' ), $groups );
		}

		return implode( ' · ', array_filter( $parts ) );
	}

	/**
	 * Sport line: what Sport Setup holds, as counts.
	 *
	 * @since 0.15.0
	 *
	 * @return array {
	 *     @type string $slug   Stored sport slug ('' = none picked; also the icon name).
	 *     @type string $title  Sport name, or "No sport yet".
	 *     @type string $line   "4 periods · 13 game stats · …", or what to do.
	 *     @type bool   $set_up Stats, events or standing rules are saved.
	 *     @type string $url    Sport Setup.
	 *     @type string $link_label Button text.
	 * }
	 */
	public function get_sport(): array {
		$slug  = (string) Sports_Leagues_Config::get_value( 'sport' );
		$url   = admin_url( 'admin.php?page=sl-configurator' );
		$title = '';

		foreach ( Sports_Leagues_Config::get_sports_available() as $sport_item ) {
			if ( ( $sport_item['slug'] ?? '' ) === $slug ) {
				$title = $sport_item['title'] ?? '';
			}
		}

		if ( '' === $slug && ! $this->has_unnamed_sport() ) {
			return [
				'slug'       => '',
				'title'      => __( 'No sport yet', 'sports-leagues' ),
				'line'       => __( 'Pick a sport to load its periods, positions and standing rules.', 'sports-leagues' ),
				'set_up'     => false,
				'url'        => $url,
				'link_label' => __( 'Choose a Sport', 'sports-leagues' ),
			];
		}

		$periods      = absint( Sports_Leagues_Config::get_value( 'num_of_periods' ) );
		$game_stats   = json_decode( (string) get_option( 'sl_columns_game', '[]' ), true );
		$season_stats = json_decode( (string) get_option( 'sl_columns_season', '[]' ), true );
		$events       = Sports_Leagues_Event::get_value( 'events', [] );
		$ranking      = get_option( 'sl_standing_settings__ranking' );

		$counts = [
			'game'    => is_array( $game_stats ) ? count( $game_stats ) : 0,
			'season'  => is_array( $season_stats ) ? count( $season_stats ) : 0,
			'events'  => is_array( $events ) ? count( $events ) : 0,
			'ranking' => is_array( $ranking ) ? count( $ranking ) : 0,
		];

		$parts = [];

		if ( $periods ) {
			/* translators: %d: number of periods in a game */
			$parts[] = sprintf( _n( '%d period', '%d periods', $periods, 'sports-leagues' ), $periods );
		}

		if ( $counts['game'] ) {
			/* translators: %d: number of player game stats */
			$parts[] = sprintf( _n( '%d game stat', '%d game stats', $counts['game'], 'sports-leagues' ), $counts['game'] );
		}

		if ( $counts['season'] ) {
			/* translators: %d: number of player season stats */
			$parts[] = sprintf( _n( '%d season stat', '%d season stats', $counts['season'], 'sports-leagues' ), $counts['season'] );
		}

		if ( $counts['events'] ) {
			/* translators: %d: number of game event types */
			$parts[] = sprintf( _n( '%d event type', '%d event types', $counts['events'], 'sports-leagues' ), $counts['events'] );
		}

		if ( $counts['ranking'] ) {
			/* translators: %d: number of standing ranking rules */
			$parts[] = sprintf( _n( '%d ranking rule', '%d ranking rules', $counts['ranking'], 'sports-leagues' ), $counts['ranking'] );
		}

		$set_up = $counts['game'] + $counts['season'] + $counts['events'] + $counts['ranking'] > 0;

		if ( ! $set_up ) {
			$parts[] = __( 'stats, events and standing rules not set up yet', 'sports-leagues' );
		}

		return [
			'slug'       => $slug,
			'title'      => $title ?: ( '' !== $slug ? $slug : __( 'Sport', 'sports-leagues' ) ),
			'line'       => implode( ' · ', $parts ),
			'set_up'     => $set_up,
			'url'        => $url,
			'link_label' => __( 'Sport Setup', 'sports-leagues' ),
		];
	}

	/**
	 * A site set up before Sport Setup stored the sport by name: no `sport` key, but its own positions
	 * (SL-BUG-167). Its sport counts as set; nothing guesses which sport it is.
	 *
	 * @since 0.15.0
	 *
	 * @return bool
	 */
	private function has_unnamed_sport(): bool {
		$positions = Sports_Leagues_Config::get_value( 'position', [] );

		return '' === (string) Sports_Leagues_Config::get_value( 'sport' ) && is_array( $positions ) && ! empty( $positions );
	}

	/**
	 * Which promo block shows: Premium in free, Sports API Hub in Premium without an
	 * api-sports key or the Hub, none otherwise.
	 *
	 * @since 0.15.0
	 *
	 * @return string 'premium', 'hub' or ''.
	 */
	public function get_promo(): string {
		if ( ! function_exists( 'sports_leagues_premium' ) ) {
			return 'premium';
		}

		$api_config = get_option( 'sl_api_import_config', [] );
		$has_key    = is_array( $api_config ) && ! empty( $api_config['key'] );

		return $has_key || function_exists( 'anwp_hub' ) ? '' : 'hub';
	}

	/**
	 * What's new: the latest version in a changelog.txt ("= 0.14.3 - 2026-11-03 =" then
	 * "* Fix - text" lines). Add → New, Fix → Fix, any other type → Update.
	 *
	 * @since 0.15.0
	 *
	 * @param string $file_path Path to changelog.txt.
	 *
	 * @return array [ version, items => [ [ type, label, text ] ], url ] or [] without a readable entry.
	 */
	public function get_news( string $file_path ): array {
		if ( ! is_readable( $file_path ) ) {
			return [];
		}

		$content = (string) file_get_contents( $file_path ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents

		if ( ! preg_match( '/^= ([0-9.]+) - [^=]+ =\s*\n((?:\* .+\n?)+)/m', $content, $match ) ) {
			return [];
		}

		$types = [
			'add'   => [ 'new', __( 'New', 'sports-leagues' ) ],
			'fix'   => [ 'fix', __( 'Fix', 'sports-leagues' ) ],
			'fixed' => [ 'fix', __( 'Fix', 'sports-leagues' ) ],
		];

		$items = [];

		foreach ( array_filter( array_map( 'trim', explode( "\n", $match[2] ) ) ) as $line ) {
			$line = preg_replace( '/^\*\s*/', '', $line );
			$type = [ 'update', __( 'Update', 'sports-leagues' ) ];

			if ( preg_match( '/^(\w+)\s*[-:]\s*(.+)$/', $line, $parts ) ) {
				$type = $types[ strtolower( $parts[1] ) ] ?? $type;
				$line = $parts[2];
			}

			$items[] = [
				'type'  => $type[0],
				'label' => $type[1],
				'text'  => $line,
			];
		}

		return [
			'version' => $match[1],
			'items'   => array_slice( $items, 0, 8 ),
			'url'     => 'https://wordpress.org/plugins/sports-leagues/#developers',
		];
	}
}
