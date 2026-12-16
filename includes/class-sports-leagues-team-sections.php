<?php
/**
 * Team page sections in the Layout Builder look ( 0.15.0 step 7.7b, board 21 ): the data the classic team page and
 * LB2's team blocks share - the stored roster / staff rows with their groups, the players a team used in a season,
 * person cards, the "Show all" cut of a card group and the gallery.
 *
 * Moved from Premium's LB2 classes ( Sports_Leagues_Premium_LB_Team_Data / LB_Team, slices 6a / 7a ), whose names
 * now delegate here, so a free and a Premium team page read the same rows. Reads are memoized per request
 * ( reset() clears them, for scenarios that change rows mid-request ).
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Team section data.
 */
class Sports_Leagues_Team_Sections {

	/**
	 * Cards a roster / staff group shows before "Show all" ( every width ).
	 */
	const ROSTER_SHOWN = 24;

	/**
	 * Cards a roster / staff group shows before "Show all" on phones.
	 */
	const ROSTER_SHOWN_PHONE = 12;

	/**
	 * Per-request reads, keyed by method + arguments.
	 *
	 * @var array
	 */
	private static $memo = [];

	/**
	 * Clears the per-request memo.
	 *
	 * @return void
	 */
	public static function reset(): void {
		self::$memo = [];
	}

	/**
	 * A team's stored roster for a season ( players and staff as entered on the team edit screen ), the raw entries
	 * v1's readers see. Moved from Sports_Leagues_Premium_LB_Team_Data ( 7.8a ).
	 *
	 * @param int $team_id   Team post ID.
	 * @param int $season_id Season term ID.
	 *
	 * @return array[] Each: { id, type ( player | staff ), role, number } - role = the roster position.
	 */
	public static function get_roster( int $team_id, int $season_id ): array {

		if ( ! $team_id || ! $season_id ) {
			return [];
		}

		$key = 'roster|' . $team_id . '|' . $season_id;

		if ( ! array_key_exists( $key, self::$memo ) ) {
			$stored = get_post_meta( $team_id, '_sl_roster', true );
			$all    = is_string( $stored ) && '' !== $stored ? json_decode( $stored, true ) : null;
			$items  = is_array( $all ) ? ( $all[ 's:' . $season_id ] ?? [] ) : [];
			$output = [];

			foreach ( is_array( $items ) ? $items : [] as $item ) {
				if ( ! is_array( $item ) || empty( $item['id'] ) ) {
					continue;
				}

				$output[] = [
					'id'     => absint( $item['id'] ),
					'type'   => is_string( $item['type'] ?? null ) ? $item['type'] : '',
					'role'   => is_scalar( $item['role'] ?? null ) ? (string) $item['role'] : '',
					'number' => is_scalar( $item['number'] ?? null ) ? (string) $item['number'] : '',
				];
			}

			self::$memo[ $key ] = $output;
		}

		return self::$memo[ $key ];
	}

	/**
	 * A player's roster position in a team's season roster ( '' when he isn't listed or has none ).
	 *
	 * Same answer as core's get_player_season_roster_position() ( the last matching entry wins ).
	 *
	 * @param int $team_id   Team post ID.
	 * @param int $season_id Season term ID.
	 * @param int $player_id Player post ID.
	 *
	 * @return string
	 */
	public static function get_roster_role( int $team_id, int $season_id, int $player_id ): string {

		$role = '';

		foreach ( self::get_roster( $team_id, $season_id ) as $item ) {
			if ( 'player' === $item['type'] && '' !== $item['role'] && $item['id'] === $player_id ) {
				$role = $item['role'];
			}
		}

		return $role;
	}

	/**
	 * A team's stored roster for a season as the team page shows it: core's normalized rows ( the editor's own
	 * read ), each person with the title of the group row above it ( "Goalies", "Defense"... ).
	 *
	 * Drops what the editor drops ( a repeated person keeps its first row ) and keeps the group rows - their ids
	 * are 'group_X' strings.
	 *
	 * @param int    $team_id   Team post ID.
	 * @param int    $season_id Season term ID.
	 * @param string $kind      'player' ( `_sl_roster` ) or 'staff' ( `_sl_staff` ).
	 *
	 * @return array[] In stored order. Players: { id, role, number, status, group }; staff: { id, job, group }.
	 *                 `group` = '' above the first group row.
	 */
	public static function get_roster_rows( int $team_id, int $season_id, string $kind = 'player' ): array {

		if ( ! $team_id || ! $season_id ) {
			return [];
		}

		$kind = 'staff' === $kind ? 'staff' : 'player';
		$key  = 'rows|' . $kind . '|' . $team_id . '|' . $season_id;

		if ( ! array_key_exists( $key, self::$memo ) ) {
			$rows   = sports_leagues()->team->get_roster( $team_id, $kind )[ 's:' . $season_id ] ?? [];
			$group  = '';
			$output = [];

			foreach ( $rows as $row ) {
				if ( 'group' === $row['type'] ) {
					$group = (string) $row['title'];
					continue;
				}

				$output[] = 'staff' === $kind
					? [
						'id'    => (int) $row['id'],
						'job'   => (string) $row['job'],
						'group' => $group,
					]
					: [
						'id'     => (int) $row['id'],
						'role'   => (string) $row['role'],
						'number' => (string) $row['number'],
						'status' => (string) $row['status'],
						'group'  => $group,
					];
			}

			self::$memo[ $key ] = $output;
		}

		return self::$memo[ $key ];
	}

	/**
	 * The seasons a team stores staff for ( the Staff section hides on a team that has none anywhere - most
	 * teams: `_sl_staff` is `{"s:3":[]}`-shaped on every dev site ).
	 *
	 * @param int $team_id Team post ID.
	 *
	 * @return int[] Season term IDs with 1+ staff person.
	 */
	public static function get_staff_seasons( int $team_id ): array {

		if ( ! $team_id ) {
			return [];
		}

		$key = 'staff_seasons|' . $team_id;

		if ( ! array_key_exists( $key, self::$memo ) ) {
			$seasons = [];

			foreach ( sports_leagues()->team->get_roster( $team_id, 'staff' ) as $season_key => $rows ) {
				foreach ( (array) $rows as $row ) {
					if ( 'group' !== ( $row['type'] ?? '' ) && absint( $row['id'] ?? 0 ) ) {
						$seasons[] = absint( str_replace( 's:', '', (string) $season_key ) );
						break;
					}
				}
			}

			self::$memo[ $key ] = array_values( array_filter( $seasons ) );
		}

		return self::$memo[ $key ];
	}

	/**
	 * The players a team used in a season, with the team each one left for.
	 *
	 * One query: every finished, dated stats row of the season for the players with a row for the team, folded
	 * here. A player is listed with 1+ games played for the team ( `c_id__0`, all stages; a row with played 0
	 * is a DNP and counts nowhere ). He left when his last game played in the season was for another team; a
	 * tie on the kickoff keeps him here.
	 *
	 * @param int $team_id   Team post ID.
	 * @param int $season_id Season term ID.
	 *
	 * @return array[] player_id => { id, games ( for the team ), last ( kickoff of his last game for the team ),
	 *                 left_team ( team ID of his last game of the season when it isn't this team, else 0 ) },
	 *                 most games first, then by player ID.
	 */
	public static function get_season_squad( int $team_id, int $season_id ): array {

		if ( ! $team_id || ! $season_id ) {
			return [];
		}

		$key = 'squad|' . $team_id . '|' . $season_id;

		if ( array_key_exists( $key, self::$memo ) ) {
			return self::$memo[ $key ];
		}

		global $wpdb;

		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT s.player_id, s.team_id, s.c_id__0 AS played, g.kickoff
				FROM {$wpdb->prefix}sl_player_statistics AS s
				INNER JOIN {$wpdb->prefix}sl_games AS g ON g.game_id = s.game_id
				WHERE g.season_id = %d AND g.finished = 1 AND g.kickoff > '0000-00-00 00:00:00'
					AND s.player_id IN (
						SELECT s2.player_id
						FROM {$wpdb->prefix}sl_player_statistics AS s2
						INNER JOIN {$wpdb->prefix}sl_games AS g2 ON g2.game_id = s2.game_id
						WHERE s2.team_id = %d AND s2.player_id > 0 AND g2.season_id = %d AND g2.finished = 1 AND g2.kickoff > '0000-00-00 00:00:00'
					)",
				$season_id,
				$team_id,
				$season_id
			),
			ARRAY_A
		) ?: [];

		$players = [];

		foreach ( $rows as $row ) {
			$player_id = absint( $row['player_id'] );
			$row_team  = absint( $row['team_id'] );
			$kickoff   = (string) $row['kickoff'];

			if ( ! isset( $players[ $player_id ] ) ) {
				$players[ $player_id ] = [
					'id'        => $player_id,
					'games'     => 0,
					'last'      => '',
					'any_last'  => '',
					'any_teams' => [],
				];
			}

			// A DNP row ( played 0 ) is no game: it moves neither his last game nor the team he left for.
			if ( ! absint( $row['played'] ) ) {
				continue;
			}

			if ( $row_team === $team_id ) {
				++$players[ $player_id ]['games'];
				$players[ $player_id ]['last'] = max( $players[ $player_id ]['last'], $kickoff );
			}

			if ( $kickoff > $players[ $player_id ]['any_last'] ) {
				$players[ $player_id ]['any_last']  = $kickoff;
				$players[ $player_id ]['any_teams'] = [ $row_team ];
			} elseif ( $kickoff === $players[ $player_id ]['any_last'] ) {
				$players[ $player_id ]['any_teams'][] = $row_team;
			}
		}

		$output = [];

		foreach ( $players as $player_id => $player ) {
			if ( $player['games'] < 1 ) {
				continue;
			}

			$output[ $player_id ] = [
				'id'        => $player_id,
				'games'     => $player['games'],
				'last'      => $player['last'],
				'left_team' => in_array( $team_id, $player['any_teams'], true ) ? 0 : (int) reset( $player['any_teams'] ),
			];
		}

		uasort(
			$output,
			static function ( array $a, array $b ): int {
				return [ $b['games'], $a['id'] ] <=> [ $a['games'], $b['id'] ];
			}
		);

		self::$memo[ $key ] = $output;

		return $output;
	}

	/**
	 * A team's or a player's gallery ( `_sl_gallery`: attachment id => url, as core saves it ) and its notes.
	 *
	 * @param int    $team_id   Team ( or player ) post ID.
	 * @param string $post_type sl_team | sl_player ( the player page's gallery, 0.15.0 step 7.8b1 ).
	 *
	 * @return array { photos: [ { url, thumb ( medium size, else the url ), alt } ], notes: string }.
	 */
	public static function get_gallery( int $team_id, string $post_type = 'sl_team' ): array {

		$photos = [];
		$stored = $team_id && in_array( $post_type, [ 'sl_team', 'sl_player', 'sl_venue' ], true ) && get_post_type( $team_id ) === $post_type ? get_post_meta( $team_id, '_sl_gallery', true ) : [];

		foreach ( is_array( $stored ) ? $stored : [] as $attachment_id => $url ) {
			if ( ! is_scalar( $url ) || '' === (string) $url ) {
				continue;
			}

			$attachment_id = absint( $attachment_id );
			$thumb         = $attachment_id ? wp_get_attachment_image_url( $attachment_id, 'medium' ) : '';

			$photos[] = [
				'url'   => (string) $url,
				'thumb' => $thumb ? (string) $thumb : (string) $url,
				'alt'   => $attachment_id ? trim( (string) get_post_meta( $attachment_id, '_wp_attachment_image_alt', true ) ) : '',
			];
		}

		$notes = $photos ? get_post_meta( $team_id, '_sl_gallery_notes', true ) : '';

		return [
			'photos' => $photos,
			'notes'  => is_string( $notes ) ? trim( $notes ) : '',
		];
	}

	/**
	 * The gallery as the grid template prints it: 6 tiles at most - past 6 photos the sixth tile reads "+N" and
	 * opens the lightbox, which steps through every photo.
	 *
	 * @param int    $team_id   Team ( or player ) post ID.
	 * @param string $post_type sl_team | sl_player.
	 *
	 * @return array { photos, shown, more, tiles ( grid modifier class or '' ), notes, label ( alt fallback ),
	 *               count ( "4 photos" ) } - no photos = [].
	 */
	public static function get_gallery_output( int $team_id, string $post_type = 'sl_team' ): array {

		$gallery = self::get_gallery( $team_id, $post_type );
		$count   = count( $gallery['photos'] );

		if ( ! $count ) {
			return [];
		}

		$shown = $count > 6 ? 5 : $count;
		$more  = $count > 6 ? $count - 5 : 0;

		return [
			'photos' => $gallery['photos'],
			'shown'  => $shown,
			'more'   => $more,
			'tiles'  => self::get_gallery_tiles_class( $more ? $shown + 1 : $count ),
			'notes'  => $gallery['notes'],
			'label'  => __( 'Open photo', 'sports-leagues' ),
			'count'  => Sports_Leagues_Game_Sections::get_photo_count_label( $count ),
		];
	}

	/**
	 * Gallery grid modifier by tile count ( board 21 round 2 ): 1 = one wide tile, 2 = two columns, 4 = one row
	 * ( 2 x 2 on phones ), 5 = 2 big + 3; 3 and 6 keep the 3-column grid ( no class ), so no row is left with
	 * an orphan tile.
	 *
	 * @param int $tiles Tiles the grid shows ( "+N" counts as one ).
	 *
	 * @return string Class name or ''.
	 */
	public static function get_gallery_tiles_class( int $tiles ): string {
		return in_array( $tiles, [ 1, 2, 4, 5 ], true ) ? 'anwp-sl-lb__gallery--t' . $tiles : '';
	}

	/**
	 * Card data of players or staff: name, link ( published only ), photo or initials, position ( players ) /
	 * job ( staff ), "27 y.o. · 1.96m" line and the first nationality. One posts query, attachments primed.
	 *
	 * @param int[]  $ids       Person post IDs.
	 * @param string $post_type sl_player | sl_staff.
	 * @param string $age_at    Local datetime ages are counted at ( the season's last finished game ).
	 *
	 * @return array[] id => { id, name, link, photo, initials, pos, job, line, flag, number, games, left, left_crest }.
	 */
	public static function get_person_cards( array $ids, string $post_type, string $age_at ): array {

		$ids = array_values( array_unique( array_filter( array_map( 'absint', $ids ) ) ) );

		if ( empty( $ids ) ) {
			return [];
		}

		$posts = get_posts(
			[
				'include'                => $ids,
				'post_type'              => $post_type,
				'post_status'            => [ 'publish', 'sl-hidden' ],
				'update_post_term_cache' => false,
			]
		);

		$photo_ids = [];

		foreach ( $posts as $post ) {
			$photo_ids[] = absint( get_post_meta( $post->ID, '_thumbnail_id', true ) );
		}

		if ( array_filter( $photo_ids ) ) {
			_prime_post_caches( array_filter( $photo_ids ) );
		}

		$positions = 'sl_player' === $post_type ? Sports_Leagues_Game_Sections::get_position_abbr_map() : [];
		$show_age  = '' === (string) Sports_Leagues_Customizer::get_value( 'player', 'date_of_birth_output' );
		$age_date  = date_create( $age_at, wp_timezone() ) ?: current_datetime();
		/* translators: %s: age in years */
		$age_label = __( '%s y.o.', 'sports-leagues' );
		$output    = [];

		foreach ( $posts as $post ) {
			$meta = static function ( string $key ) use ( $post ): string {
				$value = get_post_meta( $post->ID, $key, true );

				return is_scalar( $value ) ? trim( (string) $value ) : '';
			};

			$line     = [];
			$photo_id = absint( get_post_meta( $post->ID, '_thumbnail_id', true ) );
			$birth    = $show_age && '' === $meta( '_sl_date_of_death' ) ? DateTime::createFromFormat( '!Y-m-d', $meta( '_sl_date_of_birth' ), wp_timezone() ) : false;

			if ( $birth && $birth < $age_date ) {
				$line[] = sprintf( $age_label, number_format_i18n( $birth->diff( $age_date )->y ) );
			}

			// "6-5 (1.96m)" ( NBA imports ) -> "1.96m"; anything else as stored, unless it's cut off: no digit, or
			// a trailing dash ( sl-nba's "6-" ).
			$height = $meta( '_sl_height' );

			if ( preg_match( '/\d/', $height ) && ! preg_match( '/-\s*$/', $height ) ) {
				$line[] = preg_match( '/\(([^)]+)\)/', $height, $match ) ? trim( $match[1] ) : $height;
			}

			$countries = get_post_meta( $post->ID, '_sl_nationality', true );
			$country   = is_array( $countries ) ? (string) ( array_values( array_filter( $countries, 'is_string' ) )[0] ?? '' ) : '';

			$output[ $post->ID ] = [
				'id'         => $post->ID,
				'name'       => get_the_title( $post ),
				'link'       => 'publish' === $post->post_status ? (string) get_permalink( $post ) : '',
				'photo'      => $photo_id ? (string) wp_get_attachment_image_url( $photo_id, 'thumbnail' ) : '',
				'initials'   => self::get_initials( get_the_title( $post ) ),
				'pos'        => $positions[ $meta( '_sl_position' ) ] ?? '',
				'job'        => 'sl_staff' === $post_type ? $meta( '_sl_job_title' ) : '',
				'line'       => implode( ' · ', $line ),
				'flag'       => $country,
				'number'     => '',
				'games'      => '',
				'left'       => '',
				'left_crest' => '',
			];
		}

		return $output;
	}

	/**
	 * Two initials from a name: the first letters of its first and last words.
	 *
	 * @param string $name Person name.
	 *
	 * @return string
	 */
	public static function get_initials( string $name ): string {

		$parts = preg_split( '/[\s.]+/u', trim( $name ), -1, PREG_SPLIT_NO_EMPTY );

		if ( empty( $parts ) ) {
			return '';
		}

		$first = mb_substr( (string) $parts[0], 0, 1 );

		return mb_strtoupper( count( $parts ) > 1 ? $first . mb_substr( (string) end( $parts ), 0, 1 ) : $first );
	}

	/**
	 * "86 games" ( '' for none ).
	 *
	 * @param int $games Games played.
	 *
	 * @return string
	 */
	public static function format_games_count( int $games ): string {
		/* translators: %s: number of games */
		return $games > 0 ? sprintf( _n( '%s game', '%s games', $games, 'sports-leagues' ), number_format_i18n( $games ) ) : '';
	}

	/**
	 * The date ages are counted at for a season: the team's last finished, dated game in it, else now ( a season
	 * of fixtures only ).
	 *
	 * @param int $team_id   Team post ID.
	 * @param int $season_id Season term ID.
	 *
	 * @return string Local datetime.
	 */
	public static function get_season_age_date( int $team_id, int $season_id ): string {

		global $wpdb;

		$kickoff = $team_id && $season_id ? $wpdb->get_var(
			$wpdb->prepare(
				"SELECT MAX( kickoff ) FROM {$wpdb->prefix}sl_games
				WHERE season_id = %d AND finished = 1 AND kickoff > '0000-00-00 00:00:00' AND ( home_team = %d OR away_team = %d )",
				$season_id,
				$team_id,
				$team_id
			)
		) : '';

		return $kickoff ? (string) $kickoff : current_datetime()->format( 'Y-m-d H:i:s' );
	}

	/**
	 * A team's stored players of a season as card groups ( the roster's group rows, '' = no heading ): the season's
	 * roster position first ( it can differ from the player's current one ), the shirt number, else "N games".
	 *
	 * @param int $team_id   Team post ID.
	 * @param int $season_id Season term ID.
	 *
	 * @return array[] Each { title, cards } - see get_person_cards().
	 */
	public static function get_roster_groups( int $team_id, int $season_id ): array {

		$stored = self::get_roster_rows( $team_id, $season_id, 'player' );

		if ( empty( $stored ) ) {
			return [];
		}

		$squad     = self::get_season_squad( $team_id, $season_id );
		$cards     = self::get_person_cards( array_column( $stored, 'id' ), 'sl_player', self::get_season_age_date( $team_id, $season_id ) );
		$positions = Sports_Leagues_Game_Sections::get_position_abbr_map();
		$groups    = [];

		foreach ( $stored as $row ) {
			if ( empty( $cards[ $row['id'] ] ) ) {
				continue;
			}

			$card = $cards[ $row['id'] ];

			$card['pos']    = $positions[ $row['role'] ] ?? $card['pos'];
			$card['number'] = $row['number'];
			$card['games']  = '' === $row['number'] ? self::format_games_count( $squad[ $row['id'] ]['games'] ?? 0 ) : '';

			$groups[ $row['group'] ]['title']   = $row['group'];
			$groups[ $row['group'] ]['cards'][] = $card;
		}

		return array_values( $groups );
	}

	/**
	 * A team's stored staff of a season as card groups, the job in the position slot ( the season's job, else the
	 * person's own ).
	 *
	 * @param int $team_id   Team post ID.
	 * @param int $season_id Season term ID.
	 *
	 * @return array[] Each { title, cards }.
	 */
	public static function get_staff_groups( int $team_id, int $season_id ): array {

		$rows   = self::get_roster_rows( $team_id, $season_id, 'staff' );
		$cards  = $rows ? self::get_person_cards( array_column( $rows, 'id' ), 'sl_staff', self::get_season_age_date( $team_id, $season_id ) ) : [];
		$groups = [];

		foreach ( $rows as $row ) {
			if ( empty( $cards[ $row['id'] ] ) ) {
				continue;
			}

			$card        = $cards[ $row['id'] ];
			$card['pos'] = '' !== trim( $row['job'] ) ? trim( $row['job'] ) : $card['job'];

			$groups[ $row['group'] ]['title']   = $row['group'];
			$groups[ $row['group'] ]['cards'][] = $card;
		}

		return array_values( $groups );
	}

	/**
	 * Card groups as the people template prints them: empty groups dropped, cards past ROSTER_SHOWN
	 * ( ROSTER_SHOWN_PHONE on phones ) marked for "Show all", and the header meta = the head count.
	 *
	 * @param array[] $groups Each { title ( '' = no heading ), is_left, cards }.
	 * @param string  $kind   stored ( a stored roster ) | played ( LB2's fallback from games ) | staff.
	 *
	 * @return array { groups: array[] ( the people template's ), meta: string, extras: bool ( a "Show all"
	 *               button prints ), labels: { show_less } } - no groups = [].
	 */
	public static function get_people_output( array $groups, string $kind ): array {

		$output = [];
		$extras = false;
		$total  = 0;

		foreach ( $groups as $group ) {
			$count = count( $group['cards'] ?? [] );

			if ( ! $count ) {
				continue;
			}

			foreach ( $group['cards'] as $index => $card ) {
				$group['cards'][ $index ]['extra'] = $index >= self::ROSTER_SHOWN ? 'all' : ( $index >= self::ROSTER_SHOWN_PHONE ? 'phone' : '' );
			}

			// 'all' = a button at every width, 'phone' = only where the phone cut applies.
			$more = $count > self::ROSTER_SHOWN ? 'all' : ( $count > self::ROSTER_SHOWN_PHONE ? 'phone' : '' );

			$output[] = [
				'title'   => (string) ( $group['title'] ?? '' ),
				'count'   => number_format_i18n( $count ),
				'is_left' => ! empty( $group['is_left'] ),
				'cards'   => $group['cards'],
				'more'    => $more,
				/* translators: %s: number of people in the group */
				'show'    => sprintf( __( 'Show all %s', 'sports-leagues' ), number_format_i18n( $count ) ),
			];

			$extras = $extras || '' !== $more;
			$total += $count;
		}

		if ( empty( $output ) ) {
			return [];
		}

		if ( 'played' === $kind ) {
			/* translators: %s: number of players */
			$meta = _n( '%s player with games', '%s players with games', $total, 'sports-leagues' );
		} elseif ( 'staff' === $kind ) {
			/* translators: %s: number of staff members */
			$meta = _n( '%s staff member', '%s staff members', $total, 'sports-leagues' );
		} else {
			/* translators: %s: number of players */
			$meta = _n( '%s player', '%s players', $total, 'sports-leagues' );
		}

		return [
			'groups' => $output,
			'meta'   => sprintf( $meta, number_format_i18n( $total ) ),
			'extras' => $extras,
			'labels' => [
				'show_less' => __( 'Show fewer', 'sports-leagues' ),
			],
		];
	}
}
