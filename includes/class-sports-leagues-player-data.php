<?php
/**
 * Player page data ( 0.15.0 step 7.8a, board 22 ): one read of a player's stats rows ( `sl_player_statistics` ⨝
 * `sl_games` ) and the rules the Season Statistics tables and the Game Log share - stages in tournament order,
 * stat groups as v1 places them, the teams he played for per season.
 *
 * Moved from Premium's LB2 classes ( Sports_Leagues_Premium_LB_Player_Data / LB_Team_Data, slice 7a ), whose names
 * now delegate here, so a free and a Premium player page read the same rows:
 * - stages in the tournament's `menu_order`;
 * - stat groups as v1 places them ( position + roster role ), and when those hold none of his values, the groups
 *   whose columns do ( LB2 owner decision (b), 2026-11-23 - ~300 sl-nfl receivers have no position and no roster
 *   role, which v1 maps to Passing + Rushing ).
 *
 * Only finished, dated games count ( an undated game has no place in a season or a log ). "Played" = `c_id__0` = 1;
 * a 0 row is a "did not play" row. Reads are memoized per request ( reset() clears them, for scenarios that change
 * rows mid-request ).
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Player page data.
 */
class Sports_Leagues_Player_Data {

	/**
	 * Per-request reads, keyed by method + arguments.
	 *
	 * @var array
	 */
	private static $memo = [];

	/**
	 * Clears the per-request memo ( and the core memos its reads go through ).
	 *
	 * @return void
	 */
	public static function reset(): void {
		self::$memo = [];

		Sports_Leagues_Team_Sections::reset();
		Sports_Leagues_Season_Stats::reset();
	}

	/**
	 * Every finished, dated game the player has a stats row in, newest first.
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @return array[] Each: { game_id, team_id, played ( 0 | 1 ), season_id, tournament_id, stage_id, kickoff,
	 *                 home_team, away_team, home_scores, away_scores, home_outcome, away_outcome,
	 *                 stats: { column id: stored value } ( non-empty values only ) }.
	 */
	public static function get_games( int $player_id ): array {

		if ( ! $player_id ) {
			return [];
		}

		$key = 'games|' . $player_id;

		if ( ! array_key_exists( $key, self::$memo ) ) {
			global $wpdb;

			$rows = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT s.*, g.season_id, g.tournament_id, g.stage_id, g.kickoff, g.home_team, g.away_team,
						g.home_scores, g.away_scores, g.home_outcome, g.away_outcome
					FROM {$wpdb->prefix}sl_player_statistics AS s
					INNER JOIN {$wpdb->prefix}sl_games AS g ON g.game_id = s.game_id
					WHERE s.player_id = %d AND g.finished = 1 AND g.kickoff > '0000-00-00 00:00:00'
					ORDER BY g.kickoff DESC, g.game_id DESC",
					$player_id
				),
				ARRAY_A
			) ?: [];

			$games = [];

			foreach ( $rows as $row ) {
				$stats = [];

				foreach ( $row as $column => $value ) {
					if ( str_starts_with( $column, 'c_id__' ) && '0' !== substr( $column, 6 ) && null !== $value && '' !== (string) $value ) {
						$stats[ absint( substr( $column, 6 ) ) ] = (string) $value;
					}
				}

				$games[] = [
					'game_id'       => absint( $row['game_id'] ),
					'team_id'       => absint( $row['team_id'] ),
					'played'        => absint( $row['c_id__0'] ?? 1 ) ? 1 : 0,
					'season_id'     => absint( $row['season_id'] ),
					'tournament_id' => absint( $row['tournament_id'] ),
					'stage_id'      => absint( $row['stage_id'] ),
					'kickoff'       => (string) $row['kickoff'],
					'home_team'     => absint( $row['home_team'] ),
					'away_team'     => absint( $row['away_team'] ),
					'home_scores'   => (string) $row['home_scores'],
					'away_scores'   => (string) $row['away_scores'],
					'home_outcome'  => (string) $row['home_outcome'],
					'away_outcome'  => (string) $row['away_outcome'],
					'stats'         => $stats,
				];
			}

			self::$memo[ $key ] = $games;
		}

		return self::$memo[ $key ];
	}

	/**
	 * The player's games in a scope.
	 *
	 * @param int $player_id     Player post ID.
	 * @param int $season_id     Season term ID ( 0 = every season ).
	 * @param int $tournament_id Root tournament ID ( 0 = every tournament ).
	 * @param int $stage_id      Stage ID ( 0 = every stage ).
	 *
	 * @return array[] get_games() rows, newest first.
	 */
	public static function get_scope_games( int $player_id, int $season_id = 0, int $tournament_id = 0, int $stage_id = 0 ): array {
		return array_values(
			array_filter(
				self::get_games( $player_id ),
				static function ( array $game ) use ( $season_id, $tournament_id, $stage_id ): bool {
					return ( ! $season_id || $game['season_id'] === $season_id )
						&& ( ! $tournament_id || $game['tournament_id'] === $tournament_id )
						&& ( ! $stage_id || $game['stage_id'] === $stage_id );
				}
			)
		);
	}

	/**
	 * Stages the player has games in for a season ( and tournament ), in each tournament's stage order.
	 *
	 * @param int $player_id     Player post ID.
	 * @param int $season_id     Season term ID.
	 * @param int $tournament_id Root tournament ID ( 0 = every tournament of the season ).
	 *
	 * @return array[] Each: { id, title, tournament_id, games }.
	 */
	public static function get_stages( int $player_id, int $season_id, int $tournament_id = 0 ): array {

		$counts = [];

		foreach ( self::get_scope_games( $player_id, $season_id, $tournament_id ) as $game ) {
			if ( $game['stage_id'] ) {
				$counts[ $game['stage_id'] ]['games']         = ( $counts[ $game['stage_id'] ]['games'] ?? 0 ) + 1;
				$counts[ $game['stage_id'] ]['tournament_id'] = $game['tournament_id'];
			}
		}

		if ( empty( $counts ) ) {
			return [];
		}

		_prime_post_caches( array_keys( $counts ), false, false );

		$stages = [];

		foreach ( $counts as $stage_id => $count ) {
			$post = get_post( $stage_id );

			$stages[] = [
				'id'            => $stage_id,
				'title'         => $post instanceof WP_Post ? $post->post_title : '',
				'tournament_id' => $count['tournament_id'],
				'games'         => $count['games'],
				'order'         => $post instanceof WP_Post ? (int) $post->menu_order : 0,
			];
		}

		usort(
			$stages,
			static function ( array $a, array $b ): int {
				return $a['tournament_id'] <=> $b['tournament_id'] ?: $a['order'] <=> $b['order'] ?: $a['id'] <=> $b['id'];
			}
		);

		return array_map(
			static function ( array $stage ): array {
				unset( $stage['order'] );

				return $stage;
			},
			$stages
		);
	}

	/**
	 * Stat groups ( `sl_stat_groups` ids ) whose tables the player's sections show, in Sport Setup order.
	 *
	 * v1 placement first ( core get_player_stats_grouped() ): the groups of his position, plus the groups of
	 * his roster role on each team-season when it differs ( an empty role reads as "--no--", as in v1 ).
	 * Only groups that hold some of his values are kept. When none does, the groups whose columns hold his
	 * values are used instead.
	 *
	 * @param int $player_id Player post ID.
	 * @param int $season_id Season term ID ( 0 = his whole career ).
	 *
	 * @return string[] Group ids; [] when Sport Setup has no stat groups or he has no values.
	 */
	public static function get_stat_groups( int $player_id, int $season_id = 0 ): array {

		$key = 'groups|' . $player_id . '|' . $season_id;

		if ( array_key_exists( $key, self::$memo ) ) {
			return self::$memo[ $key ];
		}

		$groups = Sports_Leagues_Season_Stats::get_stat_group_config();

		if ( empty( $groups ) ) {
			self::$memo[ $key ] = [];

			return [];
		}

		// Group => the simple / time column ids that store its values ( calculated + composed read those ).
		$group_columns = [];

		foreach ( Sports_Leagues_Season_Stats::get_columns( 'game' ) as $column ) {
			if ( ! in_array( $column['type'] ?? '', [ 'simple', 'time' ], true ) || empty( $column['id'] ) ) {
				continue;
			}

			foreach ( (array) ( $column['groups'] ?? [] ) as $group_id ) {
				$group_columns[ (string) $group_id ][] = absint( $column['id'] );
			}
		}

		$with_values = [];

		foreach ( self::get_scope_games( $player_id, $season_id ) as $game ) {
			$with_values += array_fill_keys( array_keys( $game['stats'] ), true );
		}

		$has_data = static function ( string $group_id ) use ( $group_columns, $with_values ): bool {
			foreach ( $group_columns[ $group_id ] ?? [] as $column_id ) {
				if ( isset( $with_values[ $column_id ] ) ) {
					return true;
				}
			}

			return false;
		};

		$position = get_post_meta( $player_id, '_sl_position', true );
		$position = is_scalar( $position ) ? (string) $position : '';
		$placed   = self::get_role_groups( $position, $groups );

		foreach ( self::get_player_teams_by_season( $player_id ) as $team_season => $teams ) {
			if ( $season_id && $season_id !== $team_season ) {
				continue;
			}

			foreach ( $teams as $team ) {
				$role = Sports_Leagues_Team_Sections::get_roster_role( $team['team_id'], $team_season, $player_id );

				if ( $role !== $position ) {
					$placed = array_merge( $placed, self::get_role_groups( $role, $groups ) );
				}
			}
		}

		$output = [];

		foreach ( $groups as $group ) {
			if ( in_array( $group['id'], $placed, true ) && $has_data( $group['id'] ) ) {
				$output[] = $group['id'];
			}
		}

		if ( empty( $output ) ) {
			foreach ( $groups as $group ) {
				if ( $has_data( $group['id'] ) ) {
					$output[] = $group['id'];
				}
			}
		}

		self::$memo[ $key ] = $output;

		return $output;
	}

	/**
	 * Groups listing a position or roster role ( '' = "--no--", core get_player_stat_groups() ).
	 *
	 * @param string  $role   Position or roster role.
	 * @param array[] $groups Sports_Leagues_Season_Stats::get_stat_group_config() output.
	 *
	 * @return string[]
	 */
	private static function get_role_groups( string $role, array $groups ): array {

		$role   = '' === $role ? '--no--' : $role;
		$output = [];

		foreach ( $groups as $group ) {
			if ( in_array( $role, $group['roles'], true ) ) {
				$output[] = $group['id'];
			}
		}

		return $output;
	}

	/**
	 * The team a player belongs to now: the stored Current Team ( `_sl_current_team`, when it is a team ), else
	 * the team of his latest dated game.
	 *
	 * Stored first ( board 22 Q2, owner DAS 2026-11-29 ): the free page always showed the stored team, and a site
	 * that keeps it up to date shouldn't see LB2 pick another one. The latest game decides only when nothing is
	 * stored - any stats row counts there ( a "did not play" row still lists him on the team ); unfinished games
	 * are left out, so a scheduled game with pre-filled rows can't move him early.
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @return int Team post ID, 0 when none is known.
	 */
	public static function get_player_team( int $player_id ): int {

		if ( ! $player_id ) {
			return 0;
		}

		$key = 'team|' . $player_id;

		if ( ! array_key_exists( $key, self::$memo ) ) {
			$stored = absint( get_post_meta( $player_id, '_sl_current_team', true ) );

			if ( $stored && 'sl_team' === get_post_type( $stored ) ) {
				self::$memo[ $key ] = $stored;

				return $stored;
			}

			global $wpdb;

			$team_id = absint(
				$wpdb->get_var(
					$wpdb->prepare(
						"SELECT s.team_id
						FROM {$wpdb->prefix}sl_player_statistics AS s
						INNER JOIN {$wpdb->prefix}sl_games AS g ON g.game_id = s.game_id
						WHERE s.player_id = %d AND s.team_id > 0 AND g.finished = 1 AND g.kickoff > '0000-00-00 00:00:00'
						ORDER BY g.kickoff DESC, g.game_id DESC
						LIMIT 1",
						$player_id
					)
				)
			);

			self::$memo[ $key ] = $team_id;
		}

		return self::$memo[ $key ];
	}

	/**
	 * The teams a player played for, per season, in the order he joined them.
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @return array { season id: [ { team_id, games, first, last } ] } - `games` counts every row ( played or
	 *               not ), `first` / `last` are the local kickoffs of his first and last game for the team.
	 */
	public static function get_player_teams_by_season( int $player_id ): array {

		if ( ! $player_id ) {
			return [];
		}

		$key = 'teams|' . $player_id;

		if ( ! array_key_exists( $key, self::$memo ) ) {
			global $wpdb;

			$rows = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT g.season_id, s.team_id, COUNT(*) AS games, MIN( g.kickoff ) AS first_kickoff, MAX( g.kickoff ) AS last_kickoff
					FROM {$wpdb->prefix}sl_player_statistics AS s
					INNER JOIN {$wpdb->prefix}sl_games AS g ON g.game_id = s.game_id
					WHERE s.player_id = %d AND s.team_id > 0 AND g.finished = 1 AND g.kickoff > '0000-00-00 00:00:00'
					GROUP BY g.season_id, s.team_id
					ORDER BY first_kickoff ASC, s.team_id ASC",
					$player_id
				),
				ARRAY_A
			) ?: [];

			$output = [];

			foreach ( $rows as $row ) {
				$output[ absint( $row['season_id'] ) ][] = [
					'team_id' => absint( $row['team_id'] ),
					'games'   => absint( $row['games'] ),
					'first'   => (string) $row['first_kickoff'],
					'last'    => (string) $row['last_kickoff'],
				];
			}

			self::$memo[ $key ] = $output;
		}

		return self::$memo[ $key ];
	}

	/**
	 * Missed Games rows of one season ( board 22: the page season only; LB2's rows, moved in 0.15.0 step 7.8b1 ).
	 * Venue through Sports_Leagues_Game::plays_at_home() ( a site with "Team listed first" = away stores the home
	 * team in the away slot ).
	 *
	 * @param int $player_id Player post ID.
	 * @param int $season_id Season ID.
	 *
	 * @return array[] Each { date, datetime ( Y-m-d or '' ), venue ( vs | at ), opponent, logo, tag ( Injured |
	 *                 Suspended | '' ), why ( comment ) } - [] without a season or a stored row.
	 */
	public static function get_missed_rows( int $player_id, int $season_id ): array {

		if ( ! $player_id || ! $season_id ) {
			return [];
		}

		$reasons = [
			'injured'   => Sports_Leagues_Text::get_value( 'match__missing__injured', __( 'Injured', 'sports-leagues' ) ),
			'suspended' => Sports_Leagues_Text::get_value( 'match__missing__suspended', __( 'Suspended', 'sports-leagues' ) ),
		];

		$rows = [];

		foreach ( (array) sports_leagues()->game->get_player_missed_games_by_season( $player_id, $season_id ) as $missed ) {
			$side_id  = absint( $missed->team_id ?? 0 );
			$home_id  = absint( $missed->home_team ?? 0 );
			$opponent = sports_leagues()->team->get_team_by_id( $home_id === $side_id ? absint( $missed->away_team ?? 0 ) : $home_id );
			$kickoff  = (string) ( $missed->kickoff ?? '' );
			$is_dated = false !== Sports_Leagues_Game_Header::get_kickoff_timestamp( $kickoff );

			$rows[] = [
				'date'     => $is_dated ? Sports_Leagues_Look::format_short_date( $kickoff, 'year' ) : '',
				'datetime' => $is_dated ? substr( $kickoff, 0, 10 ) : '',
				'venue'    => Sports_Leagues_Game::plays_at_home( $missed, $side_id ) ? __( 'vs', 'sports-leagues' ) : __( 'at', 'sports-leagues' ),
				'opponent' => $opponent ? (string) ( $opponent->title ?? '' ) : '',
				'logo'     => $opponent ? Sports_Leagues_Look::get_team_crest( $opponent ) : '',
				'tag'      => (string) ( $reasons[ (string) ( $missed->reason ?? '' ) ] ?? '' ),
				'why'      => trim( (string) ( $missed->comment ?? '' ) ),
			];
		}

		return $rows;
	}
}
