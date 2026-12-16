<?php
/**
 * Venue header data ( board 25 Q5, 0.15.0 step 7.10 ).
 *
 * Builds what `templates/team/team-band.php` prints on the classic venue page: the team band in the hero
 * colour ( no LB2 venue entity ), the venue facts in its meta row, the venue's teams as pills in the bottom row
 * and the featured photo in the band's right column ( owner pick, session 258 ).
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sports_Leagues_Venue_Header class.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Venue_Header {

	/**
	 * Band data for the classic venue page.
	 *
	 * @param int $venue_id Venue post ID.
	 *
	 * @return array Data for templates/team/team-band.php ( [] when the venue doesn't resolve ).
	 */
	public static function get_data( int $venue_id ): array {

		$post = $venue_id ? get_post( $venue_id ) : null;

		if ( ! $post instanceof WP_Post || 'sl_venue' !== $post->post_type ) {
			return [];
		}

		$data = [
			'venue_id' => $venue_id,
			'title'    => (string) $post->post_title,
			'name_h1'  => Sports_Leagues_Team_Header::is_name_h1(),
			'color'    => '', // The hero colour ( the band's --th-team fallback ).
			'meta'     => self::get_meta_rows( $venue_id ),
			'subteams' => self::get_teams( $venue_id ),
			'photo_id' => self::get_photo_id( $venue_id ),
			'labels'   => [
				'subteams' => Sports_Leagues_Text::get_value( 'venue__teams', __( 'Teams', 'sports-leagues' ) ),
			],
		];

		/**
		 * Filters the classic venue band data before it prints.
		 *
		 * @since 0.15.0
		 *
		 * @param array $data     Band data.
		 * @param int   $venue_id Venue post ID.
		 */
		return (array) apply_filters( 'sports-leagues/tmpl-venue/header_data', $data, $venue_id );
	}

	/**
	 * City / Address / Capacity / Opened / Website rows, then the custom fields - stored ones only.
	 *
	 * @param int $venue_id Venue post ID.
	 *
	 * @return array[] Each: { label, value, url }.
	 */
	public static function get_meta_rows( int $venue_id ): array {

		$rows   = [];
		$fields = [
			'city'     => Sports_Leagues_Text::get_value( 'venue__city', __( 'City', 'sports-leagues' ) ),
			'address'  => Sports_Leagues_Text::get_value( 'venue__address', __( 'Address', 'sports-leagues' ) ),
			'capacity' => Sports_Leagues_Text::get_value( 'venue__capacity', __( 'Capacity', 'sports-leagues' ) ),
			'opened'   => Sports_Leagues_Text::get_value( 'venue__opened', __( 'Opened', 'sports-leagues' ) ),
		];

		foreach ( $fields as $field => $label ) {
			$value = self::get_meta_text( $venue_id, '_sl_' . $field );

			if ( '' === $value ) {
				continue;
			}

			// A plain number reads with thousands separators ( "18064" -> "18,064" ); typed text stays as typed.
			if ( 'capacity' === $field && ctype_digit( $value ) ) {
				$value = number_format_i18n( (int) $value );
			}

			$rows[] = [
				'label' => $label,
				'value' => $value,
				'url'   => '',
			];
		}

		$website = self::get_meta_text( $venue_id, '_sl_website' );

		if ( '' !== $website ) {
			$rows[] = [
				'label' => Sports_Leagues_Text::get_value( 'venue__website', __( 'Website', 'sports-leagues' ) ),
				'value' => rtrim( (string) preg_replace( '#^https?://#i', '', $website ), '/' ),
				'url'   => $website,
			];
		}

		// Custom fields ( venue editor: title => text ) - rows of the old header table, now meta row entries.
		$custom = get_post_meta( $venue_id, '_sl_custom_fields', true );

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
	 * The venue's teams ( `_sl_teams` ) as band pills: published teams only, in the stored order.
	 *
	 * @param int $venue_id Venue post ID.
	 *
	 * @return array[] Each: { title, url, current } ( current is always false: the page isn't a team ).
	 */
	public static function get_teams( int $venue_id ): array {

		$stored = get_post_meta( $venue_id, '_sl_teams', true );
		$teams  = [];

		foreach ( is_array( $stored ) ? array_unique( array_map( 'absint', $stored ) ) : [] as $team_id ) {
			if ( ! $team_id || 'sl_team' !== get_post_type( $team_id ) || 'publish' !== get_post_status( $team_id ) ) {
				continue;
			}

			$teams[] = [
				'title'   => get_the_title( $team_id ),
				'url'     => (string) get_permalink( $team_id ),
				'current' => false,
			];
		}

		return $teams;
	}

	/**
	 * Whether any listed game is played at the venue, in any season ( the page's season pills need one: without,
	 * every pill opens the same empty page - owner review, session 258 ).
	 *
	 * @param int $venue_id Venue post ID.
	 *
	 * @return bool
	 */
	public static function has_games( int $venue_id ): bool {

		if ( ! $venue_id ) {
			return false;
		}

		return ! empty(
			sports_leagues()->game->get_games_extended(
				[
					'venue_id' => $venue_id,
					'limit'    => 1,
				]
			)
		);
	}

	/**
	 * The featured photo's attachment ID ( 0 when none or the attachment is gone ).
	 *
	 * @param int $venue_id Venue post ID.
	 *
	 * @return int
	 */
	public static function get_photo_id( int $venue_id ): int {

		$photo_id = absint( get_post_thumbnail_id( $venue_id ) );

		return $photo_id && wp_attachment_is_image( $photo_id ) ? $photo_id : 0;
	}

	/**
	 * A scalar meta value as trimmed text ( '' for arrays / objects ).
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
