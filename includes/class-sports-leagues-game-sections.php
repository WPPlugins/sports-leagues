<?php
/**
 * Game page sections data ( board 20, 0.15.0 step 7.6b ).
 *
 * Builds what the game section templates print in Layout Builder 2's look: lineups, staff, missing
 * players, video, gallery, team stats, the box score and Latest Games. Premium's Layout Builder 2 blocks
 * read the same data from here ( Sports_Leagues_Premium_LB_Game delegates ), so free and Premium sections agree.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sports_Leagues_Game_Sections class.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Game_Sections {

	/**
	 * Gallery tiles shown before the "+N" tile.
	 *
	 * @var int
	 */
	const GALLERY_TILES = 6;

	/**
	 * A box score stat group with more columns than this keeps its two team tables one under the other
	 * ( `stack` ), not side by side.
	 *
	 * @var int
	 */
	const BOX_PAIR_MAX_COLUMNS = 7;

	/**
	 * Each team's lineup by its player groups.
	 *
	 * Players listed before the first group marker form an unnamed first group; empty groups are dropped.
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $game    [ 'home_team' => int, 'away_team' => int, 'season_id' => int ].
	 * @param array $args    {
	 *     @type bool $all_rows    Every group as rows. False: the first group as rows, later groups as one
	 *                             line of names ( LB2's default ). Default true.
	 *     @type bool $label_first Name the unnamed first group after Sport Setup's first player group when
	 *                             the team has more than one group ( core lineups, board 20 ). Default false.
	 *     @type bool $minutes     Minutes played per row, where stored. Default true.
	 *     @type bool $links       Link players to their pages. Default true.
	 * }
	 *
	 * @return array[] Each team: [ 'id', 'side', 'title', 'logo', 'numbers', 'parts' => [ [ 'label', 'inline', 'people' ] ] ];
	 *                 each person: [ 'key', 'id', 'no', 'pos', 'role', 'name', 'link', 'min' ]. `numbers` = any
	 *                 listed player has a shirt number ( false: templates drop the number column ).
	 */
	public static function get_lineups( int $game_id, array $game, array $args = [] ): array {

		$args = wp_parse_args(
			$args,
			[
				'all_rows'    => true,
				'label_first' => false,
				'minutes'     => true,
				'links'       => true,
			]
		);

		$minutes_stat = $args['minutes'] ? self::get_minutes_stat() : 0;
		$season_id    = absint( $game['season_id'] ?? 0 );
		$numbers      = json_decode( (string) get_post_meta( $game_id, '_sl_custom_numbers', true ), true );
		$numbers      = is_array( $numbers ) ? $numbers : [];
		$temp_players = (array) sports_leagues()->game->get_temp_players( $game_id );
		$positions    = self::get_position_abbr_map();
		$first_group  = (array) Sports_Leagues_Config::get_value( 'game_player_groups', [] );
		$first_label  = is_array( $first_group[0] ?? null ) ? (string) ( $first_group[0]['name'] ?? '' ) : '';
		$teams        = [];

		foreach ( [ 'home', 'away' ] as $side ) {
			$team_id = absint( $game[ $side . '_team' ] ?? 0 );
			$stored  = get_post_meta( $game_id, '_sl_players_' . $side, true );
			$groups  = self::split_people_groups( is_string( $stored ) ? $stored : '' ); // A non-string meta is corrupt, never cast.
			$team    = $team_id ? sports_leagues()->team->get_team_by_id( $team_id ) : null;

			if ( empty( $groups ) || empty( $team ) ) {
				continue;
			}

			$roster = (array) sports_leagues()->team->tmpl_prepare_team_roster( $team_id, $season_id );
			$stats  = $minutes_stat ? self::get_team_game_stats( $game_id, $team_id ) : [];
			$links  = self::get_player_links( array_merge( ...array_column( $groups, 'ids' ) ) );
			$parts  = [];

			foreach ( $groups as $index => $group ) {
				$people = [];

				foreach ( $group['ids'] as $player_key ) {
					$person = self::get_lineup_person( $player_key, $roster, $temp_players, $numbers, $positions, $args['links'] ? $links : [] );

					if ( empty( $person ) ) {
						continue;
					}

					$person['min'] = $minutes_stat ? self::format_minutes( $stats[ $player_key ][ $minutes_stat ] ?? '' ) : '';
					$people[]      = $person;
				}

				if ( empty( $people ) ) {
					continue;
				}

				$label = '' !== $group['id'] ? (string) sports_leagues()->config->get_name_by_id( 'game_player_groups', $group['id'] ) : '';

				$parts[] = [
					'label'  => ( 0 === $index && ! $args['all_rows'] ) ? '' : ( '' !== $label ? $label : $group['id'] ),
					'inline' => ! $args['all_rows'] && 0 !== $index,
					'people' => $people,
				];
			}

			if ( $args['label_first'] && count( $parts ) > 1 && '' === $parts[0]['label'] ) {
				$parts[0]['label'] = $first_label;
			}

			if ( ! empty( $parts ) ) {
				$teams[] = [
					'id'      => $team_id,
					'side'    => $side,
					'title'   => (string) ( $team->title ?? '' ),
					'logo'    => Sports_Leagues_Look::get_team_crest( $team ),
					'numbers' => in_array( true, array_map( static fn( $person ) => '' !== trim( (string) $person['no'] ), array_merge( ...array_column( $parts, 'people' ) ) ), true ),
					'parts'   => $parts,
				];
			}
		}

		return $teams;
	}

	/**
	 * One lineup row: number ( the game's own, else the roster's ), position abbreviation, short name,
	 * link. Temp players have no post, so no link and no roster number.
	 *
	 * @param string $player_key   Lineup entry ( post ID or `temp__*` ).
	 * @param array  $roster       Team roster ( tmpl_prepare_team_roster() ).
	 * @param array  $temp_players Game temp players by key.
	 * @param array  $numbers      Game custom numbers by player key.
	 * @param array  $positions    Position ID => abbreviation.
	 * @param array  $links        Player ID => permalink.
	 *
	 * @return array<string, mixed> Empty when the player is gone.
	 */
	public static function get_lineup_person( string $player_key, array $roster, array $temp_players, array $numbers, array $positions, array $links ): array {

		if ( str_starts_with( $player_key, 'temp__' ) ) {
			$temp = $temp_players[ $player_key ] ?? null;

			if ( ! is_object( $temp ) ) {
				return [];
			}

			$role = (string) ( $temp->position ?? '' );

			return [
				'key'  => $player_key,
				'id'   => 0,
				'no'   => is_scalar( $numbers[ $player_key ] ?? '' ) ? (string) ( $numbers[ $player_key ] ?? '' ) : '',
				'pos'  => (string) ( $positions[ $role ] ?? '' ),
				'role' => $role,
				'name' => (string) ( $temp->title ?? '' ),
				'link' => '',
			];
		}

		$player_id = absint( $player_key );
		$player    = $player_id ? sports_leagues()->player->get_player( $player_id ) : null;

		if ( empty( $player ) || empty( $player->id ) ) {
			return [];
		}

		$roster_item = is_array( $roster[ $player_id ] ?? null ) ? $roster[ $player_id ] : [];
		$number      = $numbers[ $player_key ] ?? ( $roster_item['number'] ?? '' );
		$role        = (string) ( ( $roster_item['role'] ?? '' ) ?: ( $player->position_id ?? '' ) );

		return [
			'key'  => $player_key,
			'id'   => $player_id,
			'no'   => is_scalar( $number ) ? (string) $number : '',
			'pos'  => (string) ( $positions[ $role ] ?? '' ),
			'role' => $role,
			'name' => self::get_player_short_name( $player_id ),
			'link' => (string) ( $links[ $player_id ] ?? '' ),
		];
	}

	/**
	 * Staff: one card per staff member listed on the game - team crest, job, name, team.
	 *
	 * The job comes from the team's staff roster for the game's season, else the person's own job, else
	 * the lineup group the person is listed under. Hidden staff ( `sl-hidden` ) are listed unlinked.
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $game    [ 'home_team' => int, 'away_team' => int, 'season_id' => int ].
	 *
	 * @return array[] Each: [ 'side', 'logo', 'role', 'name', 'link', 'team' ].
	 */
	public static function get_staff( int $game_id, array $game ): array {

		$season_id  = absint( $game['season_id'] ?? 0 );
		$temp_staff = (array) sports_leagues()->game->get_temp_staff( $game_id );
		$cards      = [];

		foreach ( [ 'home', 'away' ] as $side ) {
			$team_id = absint( $game[ $side . '_team' ] ?? 0 );
			$stored  = get_post_meta( $game_id, '_sl_staff_' . $side, true );
			$groups  = self::split_people_groups( is_string( $stored ) ? $stored : '' );
			$team    = $team_id ? sports_leagues()->team->get_team_by_id( $team_id ) : null;

			if ( empty( $groups ) || empty( $team ) ) {
				continue;
			}

			$roster = (array) sports_leagues()->team->tmpl_prepare_team_staff_roster( $team_id, $season_id );

			foreach ( $groups as $group ) {
				foreach ( $group['ids'] as $staff_key ) {
					if ( str_starts_with( $staff_key, 'temp__' ) ) {
						$temp = $temp_staff[ $staff_key ] ?? null;

						if ( ! is_object( $temp ) ) {
							continue;
						}

						$name = (string) ( $temp->title ?? '' );
						$job  = (string) ( $temp->job ?? '' );
						$link = '';
					} else {
						// The post, not get_single_staff(): that list is published staff only, and a hidden
						// person still coached the game ( listed unlinked, as players and officials are ).
						$staff = get_post( absint( $staff_key ) );

						if ( ! $staff instanceof WP_Post || 'sl_staff' !== $staff->post_type || ! in_array( $staff->post_status, [ 'publish', 'sl-hidden' ], true ) ) {
							continue;
						}

						$short = trim( (string) get_post_meta( $staff->ID, '_sl_short_name', true ) );
						$name  = '' !== $short ? $short : $staff->post_title;
						$job   = (string) ( ( $roster[ $staff->ID ]['job'] ?? '' ) ?: get_post_meta( $staff->ID, '_sl_job_title', true ) );
						$link  = 'publish' === $staff->post_status ? (string) get_permalink( $staff ) : '';
					}

					if ( '' === trim( $name ) ) {
						continue;
					}

					$cards[] = [
						'side' => $side,
						'logo' => Sports_Leagues_Look::get_team_crest( $team ),
						'role' => '' !== trim( $job ) ? $job : $group['id'],
						'name' => $name,
						'link' => $link,
						'team' => (string) ( $team->title ?? '' ),
					];
				}
			}
		}

		return $cards;
	}

	/**
	 * Missing players by team: short name, the reason as a tag ( Injured / Suspended ), the comment.
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $game    [ 'home_team' => int, 'away_team' => int ].
	 *
	 * @return array[] Each team: [ 'id', 'side', 'title', 'logo', 'players' => [ [ 'id', 'name', 'link', 'tag', 'why', 'pos' ] ] ].
	 */
	public static function get_missing_players( int $game_id, array $game ): array {

		$rows = sports_leagues()->game->get_game_missing_players( $game_id );

		if ( empty( $rows ) ) {
			return [];
		}

		$reasons = [
			'injured'   => Sports_Leagues_Text::get_value( 'game__missing__injured', __( 'Injured', 'sports-leagues' ) ),
			'suspended' => Sports_Leagues_Text::get_value( 'game__missing__suspended', __( 'Suspended', 'sports-leagues' ) ),
		];

		$links     = self::get_player_links( array_map( 'absint', wp_list_pluck( $rows, 'player' ) ) );
		$positions = self::get_position_abbr_map();
		$teams     = [];

		foreach ( [ 'home', 'away' ] as $side ) {
			$team_id = absint( $game[ $side . '_team' ] ?? 0 );
			$team    = $team_id ? sports_leagues()->team->get_team_by_id( $team_id ) : null;
			$players = [];

			if ( empty( $team ) ) {
				continue;
			}

			foreach ( $rows as $row ) {
				$player_id = absint( $row->player ?? 0 );
				$player    = $player_id ? get_post( $player_id ) : null;

				// A player post the public may see ( hidden ones unlinked, as in the lineups ).
				if ( absint( $row->team ?? 0 ) !== $team_id || ! $player instanceof WP_Post || 'sl_player' !== $player->post_type || ! in_array( $player->post_status, [ 'publish', 'sl-hidden' ], true ) ) {
					continue;
				}

				$player_obj = sports_leagues()->player->get_player( $player_id );

				$players[] = [
					'id'   => $player_id,
					'name' => self::get_player_short_name( $player_id ),
					'link' => (string) ( $links[ $player_id ] ?? '' ),
					'tag'  => (string) ( $reasons[ (string) ( $row->reason ?? '' ) ] ?? '' ),
					'why'  => trim( (string) ( $row->comment ?? '' ) ),
					'pos'  => (string) ( $positions[ (string) ( $player_obj->position_id ?? '' ) ] ?? '' ),
				];
			}

			if ( ! empty( $players ) ) {
				$teams[] = [
					'id'      => $team_id,
					'side'    => $side,
					'title'   => (string) ( $team->title ?? '' ),
					'logo'    => Sports_Leagues_Look::get_team_crest( $team ),
					'players' => $players,
				];
			}
		}

		return $teams;
	}

	/**
	 * The game's videos: the main one, then the additional ones. Enqueues Plyr when an item needs it.
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return array[] Each: [ 'kind' ( youtube | plyr | native | vimeo ), 'provider', 'id', 'url', 'thumb', 'info', 'label' ].
	 */
	public static function get_videos( int $game_id ): array {

		$videos = [
			[
				'video_source'    => get_post_meta( $game_id, '_sl_video_source', true ),
				'video_id'        => get_post_meta( $game_id, '_sl_video_id', true ),
				'video_media_url' => get_post_meta( $game_id, '_sl_video_media_url', true ),
				'video_info'      => get_post_meta( $game_id, '_sl_video_info', true ),
			],
		];

		$additional = get_post_meta( $game_id, '_sl_additional_videos', true );

		foreach ( is_array( $additional ) ? $additional : [] as $video ) {
			if ( is_array( $video ) ) {
				$videos[] = $video;
			}
		}

		$player  = (string) Sports_Leagues_Options::get_value( 'preferred_video_player' );
		$yt_lite = in_array( $player, [ 'youtube', 'mixed' ], true );
		$plyr    = wp_script_is( 'plyr', 'registered' );
		$items   = [];

		foreach ( $videos as $video ) {
			$item = self::get_video_item( $video, $yt_lite, $plyr );

			if ( ! empty( $item ) ) {
				$items[] = $item;
			}
		}

		if ( in_array( 'plyr', array_column( $items, 'kind' ), true ) ) {
			wp_enqueue_script( 'plyr' );
			wp_enqueue_style( 'plyr' );
		}

		return $items;
	}

	/**
	 * One video item for the template.
	 *
	 * @param array $video   Source / ID / media URL / info ( stored meta shape ).
	 * @param bool  $yt_lite YouTube thumbnail + core modal ( "YouTube" / "Mixed" player setting ).
	 * @param bool  $plyr    Plyr is registered.
	 *
	 * @return array<string, string> Empty when the video can't play.
	 */
	private static function get_video_item( array $video, bool $yt_lite, bool $plyr ): array {

		$source    = is_scalar( $video['video_source'] ?? '' ) ? (string) ( $video['video_source'] ?? '' ) : '';
		$video_id  = is_scalar( $video['video_id'] ?? '' ) ? trim( (string) ( $video['video_id'] ?? '' ) ) : '';
		$media_url = is_scalar( $video['video_media_url'] ?? '' ) ? (string) ( $video['video_media_url'] ?? '' ) : '';
		$info      = is_scalar( $video['video_info'] ?? '' ) ? trim( (string) ( $video['video_info'] ?? '' ) ) : '';

		$item = [
			'kind'     => '',
			'provider' => $source,
			'id'       => $video_id,
			'url'      => '',
			'thumb'    => '',
			'info'     => $info,
			'label'    => __( 'Play video', 'sports-leagues' ),
		];

		if ( 'site' === $source && '' !== $media_url ) {
			$item['kind'] = $plyr ? 'plyr' : 'native';
			$item['url']  = $media_url;
		} elseif ( 'youtube' === $source && '' !== $video_id ) {
			$youtube_id = (string) sports_leagues()->helper->get_youtube_id( $video_id );

			if ( '' === $youtube_id ) {
				return [];
			}

			$item['kind']  = $yt_lite ? 'youtube' : 'plyr';
			$item['id']    = $youtube_id;
			$item['thumb'] = 'https://i.ytimg.com/vi/' . rawurlencode( $youtube_id ) . '/hqdefault.jpg';
		} elseif ( 'vimeo' === $source && '' !== $video_id ) {
			$item['kind'] = $plyr ? 'plyr' : 'vimeo';
			$item['url']  = 'https://player.vimeo.com/video/' . rawurlencode( $video_id );
		}

		return '' === $item['kind'] ? [] : $item;
	}

	/**
	 * Gallery: the game's photos for a 3-column grid; past 6, the sixth tile reads "+N". Every photo is
	 * a link ( the ones past the grid hidden ), so the lightbox steps through all of them. Enqueues the
	 * lightbox ( baguetteBox ).
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return array [ 'photos' => [ [ 'url', 'thumb', 'alt' ] ], 'shown', 'more', 'notes', 'label', 'count' ]; [] without photos.
	 */
	public static function get_gallery( int $game_id ): array {

		$gallery = get_post_meta( $game_id, '_sl_gallery', true );

		if ( empty( $gallery ) || ! is_array( $gallery ) ) {
			return [];
		}

		$photos = [];

		foreach ( $gallery as $attachment_id => $url ) {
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

		if ( empty( $photos ) ) {
			return [];
		}

		wp_enqueue_script( 'anwp-sl-justified-gallery-modal' );

		$count = count( $photos );
		$notes = get_post_meta( $game_id, '_sl_gallery_notes', true );

		return [
			'photos' => $photos,
			'count'  => $count,
			'shown'  => $count > self::GALLERY_TILES ? self::GALLERY_TILES - 1 : $count,
			'more'   => $count > self::GALLERY_TILES ? $count - ( self::GALLERY_TILES - 1 ) : 0,
			'notes'  => is_string( $notes ) ? trim( $notes ) : '',
			'label'  => __( 'Open photo', 'sports-leagues' ),
		];
	}

	/**
	 * "12 photos" - the gallery header's count.
	 *
	 * @param int $count Photos.
	 *
	 * @return string
	 */
	public static function get_photo_count_label( int $count ): string {
		/* translators: %s: number of photos */
		return sprintf( _n( '%s photo', '%s photos', $count, 'sports-leagues' ), number_format_i18n( $count ) );
	}

	/**
	 * Split a stored people list ( players / staff / officials CSV ) into its groups.
	 *
	 * `_{group}` entries start a group ( the group's config ID, or the name for staff ); people before
	 * the first marker form a group with an empty ID. Entries are post IDs or `temp__*` keys; groups
	 * with nobody in them are dropped.
	 *
	 * @param string $stored Stored CSV.
	 *
	 * @return array[] Each: [ 'id' => string, 'ids' => string[] ].
	 */
	public static function split_people_groups( string $stored ): array {

		$groups  = [];
		$current = [
			'id'  => '',
			'ids' => [],
		];

		foreach ( explode( ',', $stored ) as $entry ) {
			$entry = trim( $entry );

			if ( '' === $entry ) {
				continue;
			}

			if ( str_starts_with( $entry, '_' ) ) {
				$groups[] = $current;
				$current  = [
					'id'  => substr( $entry, 1 ),
					'ids' => [],
				];

				continue;
			}

			if ( absint( $entry ) || str_starts_with( $entry, 'temp__' ) ) {
				$current['ids'][] = str_starts_with( $entry, 'temp__' ) ? $entry : (string) absint( $entry );
			}
		}

		$groups[] = $current;

		return array_values( array_filter( $groups, static fn( $group ) => ! empty( $group['ids'] ) ) );
	}

	/**
	 * A team's player stats in the game.
	 *
	 * @param int $game_id Game post ID.
	 * @param int $team_id Team ID.
	 *
	 * @return array Player key => [ stat ID => value ].
	 */
	public static function get_team_game_stats( int $game_id, int $team_id ): array {

		/**
		 * Filter: a team's player stats in a game before the stored ones are read ( Premium: a live
		 * game's API stats ). Return a non-empty array to use it.
		 *
		 * @since 0.15.0
		 *
		 * @param array $stats   Empty.
		 * @param int   $game_id Game post ID.
		 * @param int   $team_id Team ID.
		 */
		$stats = apply_filters( 'sports-leagues/game/team_player_stats', [], $game_id, $team_id );

		return ( is_array( $stats ) && $stats ) ? $stats : (array) sports_leagues()->player_stats->get_game_stats( $game_id, $team_id );
	}

	/**
	 * Game stat column behind "minutes" ( 0 = none ): the first column of the Time type, else a simple
	 * one named Minutes / Min ( NBA imports store minutes as a simple column ).
	 *
	 * @return int
	 */
	public static function get_minutes_stat(): int {

		$columns = json_decode( (string) get_option( 'sl_columns_game' ), true );
		$columns = is_array( $columns ) ? $columns : [];

		foreach ( $columns as $column ) {
			if ( 'time' === ( $column['type'] ?? '' ) && absint( $column['id'] ?? 0 ) ) {
				return absint( $column['id'] );
			}
		}

		foreach ( $columns as $column ) {
			if ( 'simple' !== ( $column['type'] ?? '' ) ) {
				continue;
			}

			foreach ( [ 'abbr', 'name' ] as $field ) {
				if ( preg_match( '/^(min|mins|minutes)$/i', trim( (string) ( $column[ $field ] ?? '' ) ) ) ) {
					return absint( $column['id'] ?? 0 );
				}
			}
		}

		return 0;
	}

	/**
	 * "29 min" from a stored minutes value, also from a whole-minute "29:00" ( NBA imports ); any other
	 * "mm:ss" value prints as stored, an empty or zero one as ''.
	 *
	 * @param mixed $value Stored stat value.
	 *
	 * @return string
	 */
	public static function format_minutes( $value ): string {

		$value = is_scalar( $value ) ? trim( (string) $value ) : '';

		if ( '' === $value || ( is_numeric( $value ) && 0.0 === (float) $value ) || preg_match( '/^0+:00$/', $value ) ) {
			return '';
		}

		if ( preg_match( '/^(\d+):00$/', $value, $whole ) ) {
			$value = (string) absint( $whole[1] );
		}

		/* translators: %s: minutes played, e.g. "29" */
		return is_numeric( $value ) ? sprintf( __( '%s min', 'sports-leagues' ), $value ) : $value;
	}

	/**
	 * Position ID => abbreviation ( the name when the position has none ), from Sport Setup.
	 *
	 * @return string[]
	 */
	public static function get_position_abbr_map(): array {

		$map = [];

		foreach ( (array) Sports_Leagues_Config::get_value( 'position', [] ) as $position ) {
			if ( is_array( $position ) && isset( $position['id'] ) && is_scalar( $position['id'] ) ) {
				$map[ (string) $position['id'] ] = (string) ( ( $position['abbr'] ?? '' ) ?: ( $position['name'] ?? '' ) );
			}
		}

		return $map;
	}

	/**
	 * Player links, with the players' meta loaded in one query first ( core's get_permalinks_by_ids()
	 * skips the meta cache, and the rows then read the short name per player ).
	 *
	 * @param array $ids Player IDs.
	 *
	 * @return array Permalinks by player ID.
	 */
	public static function get_player_links( array $ids ): array {

		$ids = array_values( array_filter( wp_parse_id_list( $ids ) ) );

		if ( $ids ) {
			update_postmeta_cache( $ids );
		}

		return sports_leagues()->player->get_permalinks_by_ids( $ids );
	}

	/**
	 * "D. Roddy": the player's Short Name, else the first initial + the last word of the name; a suffix
	 * keeps its surname ( "Marvin Jones Jr." -> "M. Jones Jr." ).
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

		$last = (string) array_pop( $parts );

		if ( count( $parts ) > 1 && preg_match( '/^(jr|sr|ii|iii|iv|v)\.?$/i', $last ) ) {
			$last = (string) array_pop( $parts ) . ' ' . $last;
		}

		return mb_substr( (string) $parts[0], 0, 1 ) . '. ' . $last;
	}

	// ------------------------------------------------------------------
	// Team stats, Box Score, Latest Games ( step 7.6b-2 )
	// ------------------------------------------------------------------

	/**
	 * Team crest + title for a section's team line.
	 *
	 * @param int $team_id Team ID.
	 *
	 * @return array{title: string, logo: string}
	 */
	public static function get_team_head( int $team_id ): array {

		$team = $team_id ? sports_leagues()->team->get_team_by_id( $team_id ) : null;

		return [
			'title' => (string) ( $team->title ?? '' ),
			'logo'  => Sports_Leagues_Look::get_team_crest( $team ),
		];
	}

	/**
	 * "Home" / "Away" from the team's real venue ( "Team listed first" = away stores the home team in the
	 * `away_team` slot ).
	 *
	 * @param array|object $game    Game with `home_team` / `away_team` slots.
	 * @param int          $team_id Team ID.
	 *
	 * @return string
	 */
	public static function get_side_label( $game, int $team_id ): string {
		return Sports_Leagues_Game::plays_at_home( $game, $team_id ) ? __( 'Home', 'sports-leagues' ) : __( 'Away', 'sports-leagues' );
	}

	/**
	 * Team Statistics: one row per Sport Setup team stat with a value on either side, as stored.
	 *
	 * Bars show each team's share of the pair; the higher value leads, the lower one for turnovers and
	 * fouls ( found by name ). Values: the filter ( Premium: a live game's API stats ), else
	 * `$args['values']`, else `_sl_team_stats_{side}`.
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $game    [ 'home_team' => int, 'away_team' => int ].
	 * @param array $args    {
	 *     @type array    $values [ 'home' => [ stat id => value ], 'away' => [...] ] - [] = read them.
	 *     @type string[] $picked Stat IDs to show ( [] or none still in Sport Setup = all ).
	 * }
	 *
	 * @return array{home: array, away: array, rows: array[]} `rows` empty = nothing to show.
	 */
	public static function get_team_stats( int $game_id, array $game, array $args = [] ): array {

		/**
		 * Filter: a game's team stats before the passed or stored ones ( Premium: a live game's API
		 * stats ). Return [ 'home' => array, 'away' => array ] to use it.
		 *
		 * @since 0.15.0
		 *
		 * @param array $values  Empty.
		 * @param int   $game_id Game post ID.
		 */
		$values = apply_filters( 'sports-leagues/game/team_stats', [], $game_id );
		$values = isset( $values['home'], $values['away'] ) && is_array( $values['home'] ) && is_array( $values['away'] ) ? $values : [];

		if ( empty( $values ) && isset( $args['values']['home'], $args['values']['away'] ) && is_array( $args['values']['home'] ) && is_array( $args['values']['away'] ) ) {
			$values = $args['values'];
		}

		foreach ( $values ? [] : [ 'home', 'away' ] as $side ) {
			$stored          = get_post_meta( $game_id, '_sl_team_stats_' . $side, true );
			$decoded         = is_string( $stored ) ? json_decode( $stored, true ) : null;
			$values[ $side ] = is_array( $decoded ) ? $decoded : [];
		}

		$config = (array) Sports_Leagues_Config::get_value( 'game_team_stats', [] );
		$known  = array_map( 'strval', array_filter( array_column( array_filter( $config, 'is_array' ), 'id' ), 'is_scalar' ) );

		// Picked stats since removed from Sport Setup don't count: none left = all.
		$picked = array_values( array_intersect( array_map( 'strval', (array) ( $args['picked'] ?? [] ) ), $known ) );
		$rows   = [];

		foreach ( $config as $stat ) {
			$stat_id = is_array( $stat ) && isset( $stat['id'] ) && is_scalar( $stat['id'] ) ? (string) $stat['id'] : '';

			if ( '' === $stat_id || ( $picked && ! in_array( $stat_id, $picked, true ) ) ) {
				continue;
			}

			$home = is_scalar( $values['home'][ $stat_id ] ?? null ) ? trim( (string) $values['home'][ $stat_id ] ) : '';
			$away = is_scalar( $values['away'][ $stat_id ] ?? null ) ? trim( (string) $values['away'][ $stat_id ] ) : '';

			if ( '' === $home && '' === $away ) {
				continue;
			}

			$label  = (string) ( $stat['name'] ?? $stat_id );
			$rows[] = self::get_team_stat_row(
				$label,
				'' === $home ? '0' : $home,
				'' === $away ? '0' : $away,
				(bool) preg_match( '/turnover|foul/i', $label )
			);
		}

		return [
			'home' => self::get_team_head( absint( $game['home_team'] ?? 0 ) ),
			'away' => self::get_team_head( absint( $game['away_team'] ?? 0 ) ),
			'rows' => $rows,
		];
	}

	/**
	 * Team Statistics columns when nothing picks them: 1, or what the filter says ( Premium: the sport
	 * preset's - American football 2 ).
	 *
	 * @param int $rows Rows to show ( one row stays in 1 column ).
	 *
	 * @return int 1 | 2
	 */
	public static function get_team_stats_columns( int $rows ): int {

		/**
		 * Filter: Team Statistics columns, '1' or '2'.
		 *
		 * @since 0.15.0
		 *
		 * @param string $columns '1'.
		 */
		$columns = (string) apply_filters( 'sports-leagues/game/team_stats_columns', '1' );

		return '2' === $columns && $rows > 1 ? 2 : 1;
	}

	/**
	 * One Team Statistics row: values, bar widths ( share of the pair ) and the leading side.
	 *
	 * A value reads as a number with its % sign or thousands commas dropped, "mm:ss" as seconds;
	 * anything else gives no bar and no leader.
	 *
	 * @param string $label     Stat name.
	 * @param string $home      Home value as stored.
	 * @param string $away      Away value as stored.
	 * @param bool   $low_leads True when the lower value is the better one.
	 *
	 * @return array{label: string, home: string, away: string, home_w: int, away_w: int, lead: string}
	 */
	public static function get_team_stat_row( string $label, string $home, string $away, bool $low_leads = false ): array {

		$home_n = self::parse_stat_number( $home );
		$away_n = self::parse_stat_number( $away );
		$total  = ( null === $home_n || null === $away_n ) ? 0.0 : abs( $home_n ) + abs( $away_n );
		$home_w = $total > 0 ? (int) round( abs( $home_n ) / $total * 100 ) : 0;
		$lead   = '';

		if ( null !== $home_n && null !== $away_n && $home_n !== $away_n ) {
			$lead = ( $home_n > $away_n ) !== $low_leads ? 'home' : 'away';
		}

		return [
			'label'  => $label,
			'home'   => $home,
			'away'   => $away,
			'home_w' => $home_w,
			'away_w' => $total > 0 ? 100 - $home_w : 0,
			'lead'   => $lead,
		];
	}

	/**
	 * A stat value as a number: "49.4%", "1,204", "-5" and "33:12" ( seconds ) read; other text is null.
	 *
	 * @param string $value Value as stored.
	 *
	 * @return float|null
	 */
	public static function parse_stat_number( string $value ) {

		$value = str_replace( [ ',', '%', ' ' ], '', trim( $value ) );

		if ( preg_match( '/^(\d+):([0-5]\d)$/', $value, $time ) ) {
			return (float) ( absint( $time[1] ) * 60 + absint( $time[2] ) );
		}

		return is_numeric( $value ) ? (float) $value : null;
	}

	/**
	 * Box Score ( board 19b / 20 ): one table per team, the columns of Sport Setup › Game player stats that
	 * aren't hidden, a Totals row, then the players who did not play.
	 *
	 * Rows: a game with player groups in its lineup ( Starters / Bench ) lists them in lineup order under
	 * the group names; a game without ( NBA imports ) is one list by minutes played, most first. With stat
	 * groups set up ( Sport Setup › Stats, e.g. goalies ) and 2+ of them holding players, each gets its own
	 * table with its own columns; players the stat groups don't place are left out. A column with no value
	 * for any player of the table is dropped. Each table's best value in the highlighted stats ( filter;
	 * Premium: the sport preset's points, rebounds, assists ) is marked. Did not play = played flag 0
	 * ( `c_id__0` ), listed in the lineup with no stats row, or 0 minutes with every other stat 0 or empty
	 * ( an import's bench row; only when the sport has a minutes stat ).
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $game    [ 'home_team' => int, 'away_team' => int, 'season_id' => int ].
	 * @param array $args    {
	 *     @type bool  $show_dnp Did-not-play lines. Default true.
	 *     @type array $stats    Team ID => player stats, used before the stored / filtered ones ( live
	 *                           loaders ). Default [].
	 * }
	 *
	 * @return array{teams: array[], pairs: array[]} `teams` empty = nothing to show. Each team: { title,
	 *               logo, side, tables, dnp }; `pairs` see get_box_score_pairs().
	 */
	public static function get_box_score( int $game_id, array $game, array $args = [] ): array {

		$output = [
			'teams' => [],
			'pairs' => [],
		];

		$columns = json_decode( (string) get_option( 'sl_columns_game' ) );

		if ( ! is_array( $columns ) ) {
			return $output;
		}

		$columns = array_values(
			array_filter(
				$columns,
				static fn( $column ) => is_object( $column ) && absint( $column->id ?? 0 ) && 'hidden' !== ( $column->visibility ?? '' )
					&& in_array( $column->type ?? '', [ 'simple', 'time', 'calculated', 'composed' ], true )
			)
		);

		if ( empty( $columns ) ) {
			return $output;
		}

		$stat_groups = json_decode( (string) get_option( 'sl_stat_groups' ) );
		$stat_groups = is_array( $stat_groups ) ? array_values( array_filter( $stat_groups, 'is_object' ) ) : [];
		$show_dnp    = ! empty( $args['show_dnp'] ?? true );
		$teams       = [];

		foreach ( [ 'home', 'away' ] as $side ) {
			$team_id = absint( $game[ $side . '_team' ] ?? 0 );
			$team    = $team_id ? sports_leagues()->team->get_team_by_id( $team_id ) : null;

			if ( empty( $team ) ) {
				continue;
			}

			$stats = is_array( $args['stats'][ $team_id ] ?? null ) && $args['stats'][ $team_id ] ? $args['stats'][ $team_id ] : self::get_team_game_stats( $game_id, $team_id );
			$box   = self::get_box_score_team( $game_id, $team_id, $side, absint( $game['season_id'] ?? 0 ), $columns, $stat_groups, $stats );

			if ( empty( $box['tables'] ) ) {
				continue;
			}

			$teams[] = [
				'title'  => (string) ( $team->title ?? '' ),
				'logo'   => Sports_Leagues_Look::get_team_crest( $team ),
				'side'   => self::get_side_label( $game, $team_id ),
				'tables' => $box['tables'],
				'dnp'    => $show_dnp ? $box['dnp'] : [],
			];
		}

		return [
			'teams' => $teams,
			'pairs' => self::get_box_score_pairs( $teams, $stat_groups ),
		];
	}

	/**
	 * The box score by stat group: one row per stat group in Sport Setup order, each team's table of that
	 * group side by side ( home slot left ), like an American football box score. Only when the game's tables
	 * span 2+ stat groups; otherwise the template keeps one box per team. A group whose tables have more
	 * than BOX_PAIR_MAX_COLUMNS columns is marked `stack`; the CSS stacks every group in a narrow block.
	 *
	 * @param array[]  $teams       get_box_score() teams ( each has `tables` with `group_id` / `group` ).
	 * @param object[] $stat_groups Sport Setup stat groups.
	 *
	 * @return array[] Each: { label, stack: bool, sides: ( table|null )[] keyed like $teams } - [] = by team.
	 */
	private static function get_box_score_pairs( array $teams, array $stat_groups ): array {

		$by_group = [];

		if ( count( $teams ) < 2 ) {
			return [];
		}

		foreach ( $teams as $team_index => $team ) {
			foreach ( (array) $team['tables'] as $table ) {
				if ( '' === (string) ( $table['group_id'] ?? '' ) ) {
					return [];
				}

				$by_group[ $table['group_id'] ][ $team_index ] = $table;
			}
		}

		if ( count( $by_group ) < 2 ) {
			return [];
		}

		$pairs = [];

		foreach ( $stat_groups as $stat_group ) {
			$group_id = (string) ( $stat_group->id ?? '' );

			if ( empty( $by_group[ $group_id ] ) ) {
				continue;
			}

			$sides = [];
			$stack = false;

			foreach ( array_keys( $teams ) as $team_index ) {
				$table                = $by_group[ $group_id ][ $team_index ] ?? null;
				$sides[ $team_index ] = $table;

				if ( $table && count( (array) $table['columns'] ) > self::BOX_PAIR_MAX_COLUMNS ) {
					$stack = true;
				}
			}

			$pairs[] = [
				'label' => (string) ( $stat_group->name ?? '' ),
				'stack' => $stack,
				'sides' => $sides,
			];
		}

		return $pairs;
	}

	/**
	 * One team's box score: tables ( one, or one per stat group ) and the did-not-play names.
	 *
	 * @param int      $game_id     Game post ID.
	 * @param int      $team_id     Team ID.
	 * @param string   $side        home | away.
	 * @param int      $season_id   Game season ID.
	 * @param object[] $columns     Visible game stat columns.
	 * @param object[] $stat_groups Sport Setup stat groups ( [] = none ).
	 * @param array    $stats       Player key => stat values.
	 *
	 * @return array{tables: array[], dnp: array[]}
	 */
	private static function get_box_score_team( int $game_id, int $team_id, string $side, int $season_id, array $columns, array $stat_groups, array $stats ): array {

		$stored  = get_post_meta( $game_id, '_sl_players_' . $side, true );
		$stored  = is_string( $stored ) ? $stored : ''; // A non-string meta is corrupt, never cast.
		$groups  = self::split_people_groups( $stored );
		$listed  = array_merge( [], ...array_column( $groups, 'ids' ) );
		$extra   = array_diff( array_map( 'strval', array_keys( $stats ) ), $listed );
		$minutes_stat = self::get_minutes_stat();
		$played       = static function ( string $key ) use ( $stats, $minutes_stat ): bool {
			if ( ! isset( $stats[ $key ] ) || '0' === (string) ( $stats[ $key ][0] ?? '1' ) ) {
				return false;
			}

			// An import's bench row ( NBA: played flag on, "0:00" and every stat 0 ) never left the bench.
			// Only with a minutes stat stored as 0: without one, an all-zero row can still be a game played.
			$minutes = $minutes_stat ? self::parse_stat_number( is_scalar( $stats[ $key ][ $minutes_stat ] ?? '' ) ? (string) ( $stats[ $key ][ $minutes_stat ] ?? '' ) : '' ) : null;

			if ( 0.0 !== $minutes ) {
				return true;
			}

			foreach ( (array) $stats[ $key ] as $stat_id => $value ) {
				$value  = is_scalar( $value ) ? trim( (string) $value ) : '';
				$number = self::parse_stat_number( $value );

				if ( 0 !== absint( $stat_id ) && ( null === $number ? '' !== $value : 0.0 !== $number ) ) {
					return true;
				}
			}

			return false;
		};
		$people  = [];
		$dnp     = [];
		$numbers = json_decode( (string) get_post_meta( $game_id, '_sl_custom_numbers', true ), true );
		$roster  = (array) sports_leagues()->team->tmpl_prepare_team_roster( $team_id, $season_id );
		$temp    = (array) sports_leagues()->game->get_temp_players( $game_id );
		$links   = self::get_player_links( array_merge( $listed, $extra ) );
		$pos_map = self::get_position_abbr_map();
		$numbers = is_array( $numbers ) ? $numbers : [];

		// Players with stats but not in the lineup ( an import that sent no lineup ) join the last group.
		if ( $extra ) {
			if ( empty( $groups ) ) {
				$groups[] = [
					'id'  => '',
					'ids' => [],
				];
			}

			$groups[ count( $groups ) - 1 ]['ids'] = array_merge( $groups[ count( $groups ) - 1 ]['ids'], array_values( $extra ) );
		}

		foreach ( $groups as $group ) {
			foreach ( $group['ids'] as $player_key ) {
				$person = self::get_lineup_person( (string) $player_key, $roster, $temp, $numbers, $pos_map, $links );

				if ( empty( $person ) ) {
					continue;
				}

				if ( ! $played( (string) $player_key ) ) {
					$dnp[] = $person;
					continue;
				}

				$person['key']   = (string) $player_key;
				$person['group'] = $group['id'];
				$people[]        = $person;
			}
		}

		if ( empty( $people ) ) {
			return [
				'tables' => [],
				'dnp'    => [],
			];
		}

		$has_groups   = count( array_filter( $groups, static fn( $group ) => '' !== $group['id'] ) ) > 0;

		/**
		 * Filter: stat IDs whose best value per box score table is marked ( Premium: the sport preset's ).
		 *
		 * @since 0.15.0
		 *
		 * @param int[] $highlight Empty.
		 */
		$highlight = array_map( 'absint', (array) apply_filters( 'sports-leagues/game/box_score_highlight', [] ) );

		if ( ! $has_groups && $minutes_stat ) {
			$seconds = static function ( $value ): float {
				$number = self::parse_stat_number( is_scalar( $value ) ? (string) $value : '' );

				return null === $number ? 0.0 : $number;
			};

			// Stable: equal minutes keep the lineup order.
			$order = array_flip( array_column( $people, 'key' ) );

			usort(
				$people,
				static function ( $a, $b ) use ( $stats, $minutes_stat, $seconds, $order ) {
					$diff = $seconds( $stats[ $b['key'] ][ $minutes_stat ] ?? '' ) <=> $seconds( $stats[ $a['key'] ][ $minutes_stat ] ?? '' );

					return $diff ? $diff : $order[ $a['key'] ] <=> $order[ $b['key'] ];
				}
			);
		}

		$tables = [];

		foreach ( self::split_by_stat_group( $people, $stat_groups, $team_id, $season_id, $stats, $stored, $temp, $columns ) as $part ) {
			$part_columns = $columns;

			if ( isset( $part['group_id'] ) ) {
				$part_columns = array_values(
					array_filter(
						$columns,
						static fn( $column ) => is_array( $column->groups ?? null ) && in_array( $part['group_id'], $column->groups, true )
					)
				);
			}

			$part_columns = self::drop_empty_box_columns( $part_columns, $part['people'], $stats );

			if ( empty( $part_columns ) || empty( $part['people'] ) ) {
				continue;
			}

			$tables[] = [
				'label'    => $part['label'],
				'group_id' => (string) ( $part['group_id'] ?? '' ),
				'group'    => (string) ( $part['name'] ?? '' ),
				'columns'  => array_map(
					static fn( $column ) => [
						'label' => Sports_Leagues_Player_Stats::column_label( $column ),
						'title' => (string) ( $column->name ?? '' ),
					],
					$part_columns
				),
				'rows'     => self::get_box_score_rows( $part['people'], $part_columns, $stats, $has_groups, $highlight ),
			];
		}

		return [
			'tables' => $tables,
			'dnp'    => $dnp,
		];
	}

	/**
	 * Columns with a stored value for at least one of the table's players. A simple or time column
	 * nobody has a value in would print a column of zeros; a calculated or composed one stays while
	 * one of its source columns has data.
	 *
	 * @param object[] $columns Table columns.
	 * @param array[]  $people  The table's players ( each has `key` ).
	 * @param array    $stats   Player key => stat values.
	 *
	 * @return object[]
	 */
	private static function drop_empty_box_columns( array $columns, array $people, array $stats ): array {

		$has_data = [];

		foreach ( $people as $person ) {
			foreach ( (array) ( $stats[ $person['key'] ] ?? [] ) as $stat_id => $value ) {
				if ( $stat_id && is_scalar( $value ) && '' !== trim( (string) $value ) ) {
					$has_data[ absint( $stat_id ) ] = true;
				}
			}
		}

		return array_values(
			array_filter(
				$columns,
				static function ( $column ) use ( $has_data ) {
					if ( in_array( $column->type, [ 'simple', 'time' ], true ) ) {
						return isset( $has_data[ absint( $column->id ) ] );
					}

					foreach ( [ 'field_1', 'field_2', 'field_3' ] as $field ) {
						if ( isset( $column->{$field} ) && is_scalar( $column->{$field} ) && isset( $has_data[ absint( $column->{$field} ) ] ) ) {
							return true;
						}
					}

					return false;
				}
			)
		);
	}

	/**
	 * Players split by stat group: one part per stat group holding players when 2+ do ( label = the
	 * group name ), else one part. Placement: get_game_stats_grouped() ( roster groups, one group per
	 * player ), except that a player whose position a custom group lists goes in every custom group
	 * listing it, where he has data ( get_custom_group_members(), SL-BUG-116 ).
	 *
	 * @param array[]  $people      Players who played, in display order ( each has `key` ).
	 * @param object[] $stat_groups Sport Setup stat groups.
	 * @param int      $team_id     Team ID.
	 * @param int      $season_id   Season ID.
	 * @param array    $stats       Player key => stat values.
	 * @param string   $stored      Stored lineup CSV.
	 * @param array    $temp        Temp players.
	 * @param object[] $columns     Visible game stat columns.
	 *
	 * @return array[] Each: [ label, people, group_id? ] - no group_id = every visible column.
	 */
	private static function split_by_stat_group( array $people, array $stat_groups, int $team_id, int $season_id, array $stats, string $stored, array $temp, array $columns ): array {

		if ( empty( $stat_groups ) ) {
			return [
				[
					'label'  => '',
					'people' => $people,
				],
			];
		}

		$lineup  = implode( ',', array_unique( array_merge( array_column( $people, 'key' ), array_filter( explode( ',', $stored ) ) ) ) );
		$placed  = sports_leagues()->player_stats->get_game_stats_grouped( $team_id, $season_id, $stat_groups, (object) $stats, $lineup, $temp );
		$by_key  = array_column( $people, null, 'key' );
		$parts   = [];
		$members = self::get_custom_group_members( $people, $stat_groups, $columns, $stats, $temp );

		foreach ( $placed as $group ) {
			$group_id = (string) ( $group['id'] ?? '' );
			$ids      = array_flip( array_diff( array_map( 'strval', (array) ( $group['ids'] ?? [] ) ), $members['keys'] ) );
			$ids     += array_flip( $members['groups'][ $group_id ] ?? [] );

			// Display order ( minutes / lineup ), not the placement order.
			$group_people = array_values( array_filter( $by_key, static fn( $person ) => isset( $ids[ $person['key'] ] ) ) );

			if ( $group_people ) {
				$parts[] = [
					'label'    => (string) ( $group['name'] ?? '' ),
					'name'     => (string) ( $group['name'] ?? '' ),
					'people'   => $group_people,
					'group_id' => (string) ( $group['id'] ?? '' ),
				];
			}
		}

		if ( count( $parts ) < 2 ) {
			foreach ( $parts as &$part ) {
				$part['label'] = '';
			}
			unset( $part );
		}

		return $parts;
	}

	/**
	 * Custom stat groups by position: a position may be listed in several custom groups ( American football:
	 * QB in Passing, Rushing and Fumbles ), and the player belongs in each of them where he has data in one of
	 * the group's columns. get_game_stats_grouped() keeps one group per position ( the last group listing it ),
	 * which left an NFL quarterback under Fumbles only ( SL-BUG-116 ). Players whose position no custom group
	 * lists keep get_game_stats_grouped()'s placement ( roster groups ).
	 *
	 * @param array[]  $people      Players who played ( each has `key` ).
	 * @param object[] $stat_groups Sport Setup stat groups.
	 * @param object[] $columns     Visible game stat columns.
	 * @param array    $stats       Player key => stat values.
	 * @param array    $temp        Temp players ( key => object with `position` ).
	 *
	 * @return array{keys: string[], groups: array<string, string[]>} `keys` = the players placed here
	 *               ( dropped from get_game_stats_grouped()'s placement ), `groups` = custom group ID => keys.
	 */
	private static function get_custom_group_members( array $people, array $stat_groups, array $columns, array $stats, array $temp ): array {

		$output = [
			'keys'   => [],
			'groups' => [],
		];

		$role_groups = [];

		foreach ( $stat_groups as $stat_group ) {
			if ( 'custom' !== ( $stat_group->type ?? '' ) || ! is_array( $stat_group->roles ?? null ) ) {
				continue;
			}

			foreach ( $stat_group->roles as $role ) {
				$role_groups[ (string) $role ][] = (string) ( $stat_group->id ?? '' );
			}
		}

		if ( empty( $role_groups ) ) {
			return $output;
		}

		$positions = (array) sports_leagues()->player->get_positions_map();

		foreach ( $people as $person ) {
			$key = (string) $person['key'];

			// get_game_stats_grouped()'s position rule: the temp player's own, else the player's; none = '--no--'.
			if ( str_starts_with( $key, 'temp__' ) ) {
				$position = (string) ( ( $temp[ $key ]->position ?? '' ) ?: '--no--' );
			} else {
				$position = (string) ( ( $positions[ $key ] ?? '' ) ?: '--no--' );
			}

			if ( empty( $role_groups[ $position ] ) ) {
				continue;
			}

			$output['keys'][] = $key;

			foreach ( array_unique( $role_groups[ $position ] ) as $group_id ) {
				$group_columns = array_filter(
					$columns,
					static fn( $column ) => is_array( $column->groups ?? null ) && in_array( $group_id, $column->groups, true )
				);

				if ( self::drop_empty_box_columns( $group_columns, [ $person ], $stats ) ) {
					$output['groups'][ $group_id ][] = $key;
				}
			}
		}

		return $output;
	}

	/**
	 * Box score rows of one table: a section row per lineup group ( when the game has groups ), the
	 * players, then Totals.
	 *
	 * Totals: simple and time columns are summed, calculated and composed ones are worked out from the
	 * sums ( FG% from the summed made / attempted ); +/-, rating and non-number columns stay empty.
	 * The table's best value ( above 0, ties all marked ) is marked in the `$highlight` columns.
	 *
	 * @param array[]  $people     Players ( get_lineup_person() + key, group ).
	 * @param object[] $columns    Table columns.
	 * @param array    $stats      Player key => stat values.
	 * @param bool     $has_groups Section rows per lineup group.
	 * @param int[]    $highlight  Stat IDs whose best value is marked.
	 *
	 * @return array[] Each: [ type: sec | player | tot, name, pos, link, cells: array[] of { v: string, hi: bool } ].
	 */
	private static function get_box_score_rows( array $people, array $columns, array $stats, bool $has_groups, array $highlight = [] ): array {

		$rows    = [];
		$current = null;
		$sums    = [];
		$no_sum  = [];
		$clock   = [];
		$best    = [];

		foreach ( $highlight as $stat_id ) {
			foreach ( $people as $person ) {
				$number = self::parse_stat_number( (string) ( $stats[ $person['key'] ][ $stat_id ] ?? '' ) );

				if ( null !== $number && $number > 0 && $number > ( $best[ $stat_id ] ?? 0 ) ) {
					$best[ $stat_id ] = $number;
				}
			}
		}

		foreach ( $people as $person ) {
			if ( $has_groups && $person['group'] !== $current ) {
				$current = $person['group'];
				$label   = '' !== $current ? (string) sports_leagues()->config->get_name_by_id( 'game_player_groups', $current ) : '';
				$rows[]  = [
					'type'  => 'sec',
					'name'  => '' !== $label ? $label : $current,
					'cells' => [],
				];
			}

			$values = (array) ( $stats[ $person['key'] ] ?? [] );
			$cells  = [];

			foreach ( $columns as $column ) {
				$stat_id = absint( $column->id );
				$cells[] = [
					'v'  => (string) sports_leagues()->player_stats->render_player_game_stats( $values, $column ),
					'hi' => isset( $best[ $stat_id ] ) && 'simple' === $column->type && self::parse_stat_number( (string) ( $values[ $stat_id ] ?? '' ) ) === $best[ $stat_id ],
				];
			}

			foreach ( $values as $stat_id => $value ) {
				if ( ! $stat_id || '' === (string) $value ) {
					continue;
				}

				$number = self::parse_stat_number( (string) $value );

				if ( null === $number ) {
					$no_sum[ $stat_id ] = true;
					continue;
				}

				if ( str_contains( (string) $value, ':' ) ) {
					$clock[ $stat_id ] = true;
				}

				$sums[ $stat_id ] = ( $sums[ $stat_id ] ?? 0 ) + $number;
			}

			$rows[] = [
				'type'  => 'player',
				'name'  => $person['name'],
				'pos'   => $person['pos'],
				'link'  => $person['link'],
				'cells' => $cells,
			];
		}

		$totals = [];

		foreach ( $columns as $column ) {
			$stat_id = absint( $column->id );
			$label   = trim( (string) ( $column->abbr ?? '' ) . ' ' . (string) ( $column->name ?? '' ) );

			if ( in_array( $column->type, [ 'simple', 'time' ], true ) && ( isset( $no_sum[ $stat_id ] ) || ! isset( $sums[ $stat_id ] ) || preg_match( '/\+\/-|plus\s*minus|rating/i', $label ) ) ) {
				$value = '';
			} elseif ( 'time' === $column->type || isset( $clock[ $stat_id ] ) ) {
				// "mm:ss" values ( a Time column, or NBA's simple Min column ) were summed as seconds.
				$value = self::format_total_time( $sums[ $stat_id ] ?? 0.0, isset( $clock[ $stat_id ] ) );
			} else {
				$value = (string) sports_leagues()->player_stats->render_player_game_stats( $sums, $column );
			}

			$totals[] = [
				'v'  => $value,
				'hi' => false,
			];
		}

		$rows[] = [
			'type'  => 'tot',
			'name'  => '',
			'cells' => $totals,
		];

		return $rows;
	}

	/**
	 * A summed minutes column in the shape its values are stored in: "240:00" when they are "mm:ss",
	 * else the plain sum.
	 *
	 * @param float $sum   Summed value ( seconds for "mm:ss" values ).
	 * @param bool  $clock The values were "mm:ss".
	 *
	 * @return string
	 */
	private static function format_total_time( float $sum, bool $clock ): string {

		if ( $clock ) {
			return sprintf( '%d:%02d', (int) floor( $sum / 60 ), (int) $sum % 60 );
		}

		return (string) ( 0.0 === fmod( $sum, 1.0 ) ? (int) $sum : $sum );
	}

	/**
	 * Latest Games ( board 20 ): each team's last 5 finished games before kickoff, any tournament or
	 * season, the two teams side by side. Games from an earlier season sit under one divider naming it.
	 *
	 * @param int   $game_id Game post ID ( never listed ).
	 * @param array $game    [ 'home_team' => int, 'away_team' => int, 'kickoff' => string, 'season_id' => int ].
	 *
	 * @return array[] Each team: { title, logo, rows } ( get_recent_rows() ); [] when neither has a game.
	 */
	public static function get_latest_games( int $game_id, array $game ): array {

		$teams = [];
		$shown = false;

		foreach ( [ 'home', 'away' ] as $side ) {
			$team_id = absint( $game[ $side . '_team' ] ?? 0 );

			if ( ! $team_id ) {
				continue;
			}

			$args = [
				'filter_by_team' => $team_id,
				'finished'       => 1,
				'sort_by_date'   => 'desc',
				// A few extra rows: undated games are dropped below.
				'limit'          => 10,
				'exclude_ids'    => $game_id ? (string) $game_id : '',
			];

			$kickoff = (string) ( $game['kickoff'] ?? '' );

			if ( '' !== $kickoff && ! str_starts_with( $kickoff, '0000-00-00' ) ) {
				$args['kickoff_before'] = $kickoff;
			}

			$games = sports_leagues()->game->get_games_extended( $args );
			$games = array_values(
				array_filter(
					is_array( $games ) ? $games : [],
					static fn( $row ) => '' !== (string) ( $row->kickoff ?? '' ) && ! str_starts_with( (string) $row->kickoff, '0000-00-00' )
				)
			);

			$rows    = self::get_recent_rows( array_slice( $games, 0, 5 ), $team_id, absint( $game['season_id'] ?? 0 ) );
			$shown   = $shown || (bool) $rows;
			$teams[] = array_merge(
				self::get_team_head( $team_id ),
				[
					'rows' => $rows,
				]
			);
		}

		return $shown ? $teams : [];
	}

	/**
	 * One team's recent game rows ( Latest Games, Premium's Form ): date, H / A, opponent, score from the
	 * team's side, result letter; the first row from an earlier season carries a divider.
	 *
	 * @param object[] $games     sl_games rows, newest first.
	 * @param int      $team_id   Team ID.
	 * @param int      $season_id The game's season ( others are "earlier" ).
	 *
	 * @return array[] Each: { divider, date, venue, link, opp, logo, score, result: w|d|l|'', letter }.
	 */
	public static function get_recent_rows( array $games, int $team_id, int $season_id ): array {

		$letters = [
			'w' => (string) Sports_Leagues_Config::get_value( 'team_series_w', 'w' ),
			'd' => (string) Sports_Leagues_Config::get_value( 'team_series_d', 'd' ),
			'l' => (string) Sports_Leagues_Config::get_value( 'team_series_l', 'l' ),
		];
		$rows    = [];
		$divided = false;

		foreach ( $games as $game ) {
			$result   = self::get_result( $game, $team_id );
			$is_home  = absint( $game->home_team ) === $team_id;
			$opponent = sports_leagues()->team->get_team_by_id( absint( $is_home ? $game->away_team : $game->home_team ) );
			$earlier  = absint( $game->season_id ) !== $season_id;
			$ts       = strtotime( (string) $game->kickoff );

			$rows[] = [
				'divider' => $earlier && ! $divided ? self::get_season_label( absint( $game->season_id ) ) : '',
				'date'    => $ts ? date_i18n( $earlier ? 'j M Y' : 'j M', $ts ) : '',
				'venue'   => Sports_Leagues_Game::plays_at_home( $game, $team_id ) ? _x( 'H', 'home game, one letter', 'sports-leagues' ) : _x( 'A', 'away game, one letter', 'sports-leagues' ),
				'link'    => (string) get_permalink( absint( $game->game_id ) ),
				'opp'     => (string) ( $opponent->title ?? '' ),
				'logo'    => Sports_Leagues_Look::get_team_crest( $opponent ),
				'score'   => $is_home ? $game->home_scores . ' - ' . $game->away_scores : $game->away_scores . ' - ' . $game->home_scores,
				'result'  => $result,
				'letter'  => $letters[ $result ] ?? '',
			];

			$divided = $divided || $earlier;
		}

		return $rows;
	}

	/**
	 * A game's result for one team: w, d, l ( '' when the outcome isn't set ).
	 *
	 * @param object $game    sl_games row.
	 * @param int    $team_id Team ID.
	 *
	 * @return string
	 */
	public static function get_result( $game, int $team_id ): string {

		$outcome = (string) ( absint( $game->home_team ?? 0 ) === $team_id ? ( $game->home_outcome ?? '' ) : ( $game->away_outcome ?? '' ) );

		if ( '' === $outcome ) {
			return '';
		}

		if ( 'draw' === $outcome ) {
			return 'd';
		}

		return str_contains( $outcome, 'loss' ) ? 'l' : 'w';
	}

	/**
	 * "2024-2025 season": the divider over earlier-season rows.
	 *
	 * @param int $season_id Season term ID.
	 *
	 * @return string
	 */
	public static function get_season_label( int $season_id ): string {

		$term = $season_id ? get_term( $season_id, 'sl_season' ) : null;
		$name = $term instanceof WP_Term ? $term->name : '';

		/* translators: %s: season name, e.g. "2024-2025" */
		return '' !== $name ? sprintf( __( '%s season', 'sports-leagues' ), $name ) : __( 'Earlier season', 'sports-leagues' );
	}
}
