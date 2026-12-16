<?php
/**
 * Team header data ( boards 21 / 25 / 21q, 0.15.0 step 7.7a ).
 *
 * Builds what `templates/team/team-band.php` prints: the LB2 team band from the team's stored fields.
 * Premium's Layout Builder 2 Team Header reads the meta row, social links, full-name line and subteam
 * links from here ( Sports_Leagues_Premium_LB_Team delegates ), so free and Premium bands agree.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sports_Leagues_Team_Header class.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Team_Header {

	/**
	 * Social networks the team editor stores ( `_sl_{network}` ), in print order.
	 *
	 * @var string[]
	 */
	const SOCIAL_NETWORKS = [ 'twitter', 'facebook', 'youtube', 'instagram', 'linkedin', 'tiktok', 'vk', 'discord', 'twitch' ];

	/**
	 * Band data for the classic team page ( free cut: no season facts, no form strip - board 21 Q1 ).
	 *
	 * @param int $team_id Team post ID.
	 *
	 * @return array Data for templates/team/team-band.php ( [] when the team doesn't resolve ).
	 */
	public static function get_data( int $team_id ): array {

		$post = $team_id ? get_post( $team_id ) : null;
		$team = $team_id ? sports_leagues()->team->get_team_by_id( $team_id ) : null;

		if ( ! $post instanceof WP_Post || 'sl_team' !== $post->post_type || empty( $team ) ) {
			return [];
		}

		$title   = (string) $post->post_title;
		$country = self::get_meta_text( $team_id, '_sl_nationality' );

		$data = [
			'team_id'   => $team_id,
			'title'     => $title,
			'full_name' => self::get_full_name( $team_id, $title ),
			'name_h1'   => self::is_name_h1(),
			'logo'      => self::get_logo( $team_id, $team ),
			'color'     => Sports_Leagues_Look::get_team_header_ground( $team_id ),
			'subtitle'  => self::get_subtitle(
				[
					self::get_meta_text( $team_id, '_sl_city' ),
					self::get_meta_text( $team_id, '_sl_conference' ),
					self::get_meta_text( $team_id, '_sl_division' ),
				]
			),
			'country'   => '' !== $country && '' !== (string) sports_leagues()->data->get_country_by_code( $country ) ? $country : '',
			'meta'      => self::get_meta_rows( $team_id ),
			'socials'   => self::get_social_links( self::get_socials( $team_id ) ),
			'subteams'  => self::get_subteams( $team_id ),
			'labels'    => [
				'subteams' => __( 'Teams', 'sports-leagues' ),
			],
		];

		/**
		 * Filters the classic team band data before it prints.
		 *
		 * @since 0.15.0
		 *
		 * @param array $data    Band data.
		 * @param int   $team_id Team post ID.
		 */
		return (array) apply_filters( 'sports-leagues/tmpl-team/header_data', $data, $team_id );
	}

	/**
	 * The band logo: the full-size logo's `medium` copy, else the crest ( LB2's rule ).
	 *
	 * @param int    $team_id Team post ID.
	 * @param object $team    Team object ( get_team_by_id() ).
	 *
	 * @return string
	 */
	public static function get_logo( int $team_id, $team ): string {

		$logo_id = absint( get_post_thumbnail_id( $team_id ) );
		$logo    = $logo_id ? wp_get_attachment_image_url( $logo_id, 'medium' ) : '';

		return $logo ? (string) $logo : Sports_Leagues_Look::get_team_crest( $team );
	}

	/**
	 * The team's Full Name ( `_sl_full_name` ) when it differs from the title ( case-insensitive ), else ''.
	 *
	 * @param int    $team_id Team post ID.
	 * @param string $title   Team title.
	 *
	 * @return string
	 */
	public static function get_full_name( int $team_id, string $title ): string {

		$full = self::get_meta_text( $team_id, '_sl_full_name' );

		return '' === $full || 0 === strcasecmp( $full, trim( $title ) ) ? '' : $full;
	}

	/**
	 * Subtitle "City · Conference · Division", empty parts dropped.
	 *
	 * @param string[] $parts Parts in print order.
	 *
	 * @return string
	 */
	public static function get_subtitle( array $parts ): string {
		return implode( ' · ', array_filter( array_map( 'trim', array_map( 'strval', $parts ) ), static fn( string $part ): bool => '' !== $part ) );
	}

	/**
	 * The name is the page h1 only when the theme title is hidden ( decision 28 ), else a div.
	 *
	 * @return bool
	 */
	public static function is_name_h1(): bool {
		return 'no' !== Sports_Leagues_Customizer::get_value( 'general', 'hide_post_titles' );
	}

	/**
	 * Founded / Venue / Address / Website rows, then the custom fields - stored ones only.
	 *
	 * @param int $team_id Team post ID.
	 *
	 * @return array[] Each: { label, value, url }.
	 */
	public static function get_meta_rows( int $team_id ): array {

		$rows    = [];
		$founded = self::get_meta_text( $team_id, '_sl_founded' );

		if ( '' !== $founded ) {
			$rows[] = [
				'label' => Sports_Leagues_Text::get_value( 'team__header__founded', __( 'Founded', 'sports-leagues' ) ),
				'value' => $founded,
				'url'   => '',
			];
		}

		$venue_id = absint( self::get_meta_text( $team_id, '_sl_venue' ) );
		$venue    = $venue_id ? get_post( $venue_id ) : null;

		if ( $venue instanceof WP_Post && 'sl_venue' === $venue->post_type && 'publish' === $venue->post_status ) {
			$rows[] = [
				'label' => Sports_Leagues_Text::get_value( 'team__header__venue', __( 'Venue', 'sports-leagues' ) ),
				'value' => get_the_title( $venue ),
				'url'   => (string) get_permalink( $venue ),
			];
		}

		$address = self::get_meta_text( $team_id, '_sl_address' );

		if ( '' !== $address ) {
			$rows[] = [
				'label' => Sports_Leagues_Text::get_value( 'team__header__address', __( 'Address', 'sports-leagues' ) ),
				'value' => $address,
				'url'   => '',
			];
		}

		$website = self::get_meta_text( $team_id, '_sl_website' );

		if ( '' !== $website ) {
			$rows[] = [
				'label' => Sports_Leagues_Text::get_value( 'team__header__website', __( 'Website', 'sports-leagues' ) ),
				'value' => rtrim( (string) preg_replace( '#^https?://#i', '', $website ), '/' ),
				'url'   => $website,
			];
		}

		// Custom fields ( team editor: title => text ) - rows of the old header table, now meta row entries.
		$custom = get_post_meta( $team_id, '_sl_custom_fields', true );

		foreach ( is_array( $custom ) ? $custom : [] as $field_title => $field_text ) {
			if ( is_scalar( $field_text ) && '' !== trim( (string) $field_text ) ) {
				$rows[] = [
					'label' => (string) $field_title,
					'value' => trim( (string) $field_text ),
					'url'   => '',
				];
			}
		}

		return $rows;
	}

	/**
	 * Stored social links ( network => url, non-empty only ).
	 *
	 * @param int $team_id Team post ID.
	 *
	 * @return array
	 */
	public static function get_socials( int $team_id ): array {

		$socials = [];

		foreach ( self::SOCIAL_NETWORKS as $network ) {
			$url = self::get_meta_text( $team_id, '_sl_' . $network );

			if ( '' !== $url ) {
				$socials[ $network ] = $url;
			}
		}

		return $socials;
	}

	/**
	 * Social links with their names and line icons ( board 21d: one ink on the team colour - core's sprite
	 * icons carry brand fills, which CSS can't change through `<use>`, and X's black vanished there ).
	 *
	 * @param array $socials network => url ( non-empty only ).
	 *
	 * @return array[] Each: { network, label, url, d ( 24px stroke path ) }.
	 */
	public static function get_social_links( array $socials ): array {

		$icons = [
			'twitter'   => [ 'X', 'M4 4l16 16M20 4L4 20' ],
			'facebook'  => [ 'Facebook', 'M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z' ],
			'youtube'   => [ 'YouTube', 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9.5l4.5 2.5-4.5 2.5z' ],
			'instagram' => [ 'Instagram', 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7zM17.5 6.5h.01' ],
			'linkedin'  => [ 'LinkedIn', 'M4 9.5h3V20H4zM5.5 4a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3zM10 20V9.5h3v1.5a3.5 3.5 0 0 1 7 1.5V20h-3v-6.5a1.5 1.5 0 0 0-3 0V20z' ],
			'tiktok'    => [ 'TikTok', 'M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3a5 5 0 0 0 5 5' ],
			'vk'        => [ 'VK', 'M3 7c1 6 5 10 10 10v-4c2 0 3 2 4 4h3c-1-3-3-5-4-6c1-1 3-3 3-4h-3c-1 2-2 3-3 3V7h-3v7c-2-1-3-4-3-7z' ],
			'discord'   => [ 'Discord', 'M8 6.5a13 13 0 0 1 8 0M7.5 17.5a12 12 0 0 0 9 0M6 6.5l-2.5 9c2 2 4 3 5.5 3l1-2M18 6.5l2.5 9c-2 2-4 3-5.5 3l-1-2M9.5 12h.01M14.5 12h.01' ],
			'twitch'    => [ 'Twitch', 'M4 3h16v11l-5 5h-4l-3 3v-3H4zM10 8v4M15 8v4' ],
		];

		$links = [];

		foreach ( $socials as $network => $url ) {
			if ( isset( $icons[ $network ] ) ) {
				$links[] = [
					'network' => $network,
					'label'   => $icons[ $network ][0],
					'url'     => (string) $url,
					'd'       => $icons[ $network ][1],
				];
			}
		}

		return $links;
	}

	/**
	 * Subteam links for the band's bottom row ( board 25 Q4 ): the root team first ( its "Root team title",
	 * else its post title ), then each subteam with a team post and a title; the page's own team is current.
	 *
	 * @param int $team_id Team post ID.
	 *
	 * @return array[] Each: { id, title, url, current } - [] when the team has no subteam group.
	 */
	public static function get_subteams( int $team_id ): array {

		$role = self::get_meta_text( $team_id, '_sl_subteams' );
		$root = 'root' === $role ? $team_id : absint( self::get_meta_text( $team_id, '_sl_root_team' ) );

		if ( ! $root || ! in_array( $role, [ 'root', 'subteam' ], true ) ) {
			return [];
		}

		$list  = get_post_meta( $root, '_sl_subteam_list', true );
		$links = [];

		foreach ( is_array( $list ) ? $list : [] as $item ) {
			$subteam_id = is_array( $item ) ? absint( $item['subteam'] ?? 0 ) : 0;
			$title      = is_array( $item ) && is_scalar( $item['title'] ?? null ) ? trim( (string) $item['title'] ) : '';

			if ( $subteam_id && '' !== $title && 'sl_team' === get_post_type( $subteam_id ) ) {
				$links[] = [
					'id'      => $subteam_id,
					'title'   => $title,
					'url'     => (string) get_permalink( $subteam_id ),
					'current' => $subteam_id === $team_id,
				];
			}
		}

		if ( empty( $links ) ) {
			return [];
		}

		$root_title = self::get_meta_text( $root, '_sl_root_team_title' );

		array_unshift(
			$links,
			[
				'id'      => $root,
				'title'   => '' !== $root_title ? $root_title : get_the_title( $root ),
				'url'     => (string) get_permalink( $root ),
				'current' => $root === $team_id,
			]
		);

		return $links;
	}

	/**
	 * A scalar post meta value, trimmed ( '' otherwise ).
	 *
	 * @param int    $post_id  Post ID.
	 * @param string $meta_key Meta key.
	 *
	 * @return string
	 */
	private static function get_meta_text( int $post_id, string $meta_key ): string {

		$value = get_post_meta( $post_id, $meta_key, true );

		return is_scalar( $value ) ? trim( (string) $value ) : '';
	}
}
