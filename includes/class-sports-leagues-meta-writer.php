<?php
/**
 * Sports Leagues :: Meta Writer.
 *
 * The CMB2-free post meta writer shared by the Vue entity editors (team, player, staff,
 * official, venue). Each editor declares its fields as meta key => sanitizer; the stored shapes
 * match what the CMB2 boxes stored before 0.15.0.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Meta_Writer {

	/**
	 * Save the meta fields posted by an editor.
	 *
	 * A field that isn't posted is left alone - its part of the editor didn't mount (SL-BUG-035).
	 * A field posted empty, or empty after sanitizing, is deleted.
	 *
	 * @param int   $post_id Post ID. The caller has checked the nonce and capability.
	 * @param array $fields  Meta key => sanitizer name, or the allowed values of a select.
	 *
	 * @since 0.15.0
	 */
	public static function save( int $post_id, array $fields ) {

		foreach ( $fields as $meta_key => $sanitizer ) {

			// phpcs:ignore WordPress.Security.NonceVerification.Missing -- verified by the caller.
			if ( ! isset( $_POST[ $meta_key ] ) || ! is_string( $_POST[ $meta_key ] ) ) {
				continue;
			}

			// phpcs:ignore WordPress.Security.NonceVerification.Missing, WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- verified by the caller, sanitized below per field.
			$value = self::sanitize_value( wp_unslash( $_POST[ $meta_key ] ), $sanitizer );

			if ( null === $value ) {
				continue;
			}

			if ( '' === $value || [] === $value ) {
				delete_post_meta( $post_id, $meta_key );
			} else {
				update_post_meta( $post_id, $meta_key, wp_slash( $value ) );
			}
		}
	}

	/**
	 * Sanitize one posted meta value.
	 *
	 * @param string       $value     Unslashed posted value.
	 * @param string|array $sanitizer Sanitizer name, or the allowed values of a select.
	 *
	 * @since 0.15.0
	 * @return string|array|null '' or [] = delete, null = invalid JSON, leave the meta alone.
	 */
	public static function sanitize_value( string $value, $sanitizer ) {

		if ( is_array( $sanitizer ) ) {
			return in_array( $value, $sanitizer, true ) ? $value : '';
		}

		if ( str_starts_with( $sanitizer, 'json_' ) ) {
			if ( '' === trim( $value ) ) {
				return '';
			}

			$decoded = json_decode( $value, true );

			return is_array( $decoded ) ? self::sanitize_json_value( $decoded, $sanitizer ) : null;
		}

		switch ( $sanitizer ) {
			case 'kses':
				return wp_kses_post( $value );

			case 'url':
				return esc_url_raw( trim( $value ) );

			case 'social_url':
				return esc_url_raw( trim( $value ), [ 'http', 'https' ] );

			case 'id':
				return absint( $value ) ? (string) absint( $value ) : '';

			case 'color':
				return (string) sanitize_hex_color( trim( $value ) );

			case 'date':
				// Y-m-d only, a real calendar date.
				$value = trim( $value );

				if ( ! preg_match( '/^(\d{4})-(\d{2})-(\d{2})$/', $value, $parts ) ) {
					return '';
				}

				return checkdate( (int) $parts[2], (int) $parts[3], (int) $parts[1] ) ? $value : '';

			default:
				return sanitize_text_field( $value );
		}
	}

	/**
	 * Sanitize a decoded list / map field into the shape CMB2 stored.
	 *
	 * @param array  $decoded   The posted JSON, decoded.
	 * @param string $sanitizer json_subteams, json_gallery, json_custom_fields, json_codes, json_history, json_ids or json_map.
	 *
	 * @since 0.15.0
	 * @return array|null An empty array means delete, null = leave the meta alone (a half-typed map point).
	 */
	private static function sanitize_json_value( array $decoded, string $sanitizer ): ?array {

		switch ( $sanitizer ) {
			case 'json_ids':
				// A list of post ids (venue teams), stored as CMB2's multiselect list of id strings.
				$ids = [];

				foreach ( $decoded as $id ) {
					$id = is_scalar( $id ) ? absint( $id ) : 0;

					if ( $id && ! in_array( (string) $id, $ids, true ) ) {
						$ids[] = (string) $id;
					}
				}

				return $ids;

			case 'json_map':
				// The venue map point: { lat, longitude } as numeric strings, as CMB2's `anwp_map` stored it.
				$lat       = is_scalar( $decoded['lat'] ?? null ) ? trim( (string) $decoded['lat'] ) : '';
				$longitude = is_scalar( $decoded['longitude'] ?? null ) ? trim( (string) $decoded['longitude'] ) : '';

				if ( '' === $lat && '' === $longitude ) {
					return [];
				}

				if ( ! is_numeric( $lat ) || ! is_numeric( $longitude ) || abs( (float) $lat ) > 90 || abs( (float) $longitude ) > 180 ) {
					return null;
				}

				return [
					'lat'       => (string) (float) $lat,
					'longitude' => (string) (float) $longitude,
				];

			case 'json_subteams':
				$rows = [];

				foreach ( $decoded as $row ) {
					if ( ! is_array( $row ) ) {
						continue;
					}

					$title   = sanitize_text_field( (string) ( $row['title'] ?? '' ) );
					$subteam = absint( $row['subteam'] ?? 0 );

					if ( '' === $title && ! $subteam ) {
						continue;
					}

					$rows[] = [
						'title'   => $title,
						'subteam' => $subteam ? (string) $subteam : '',
					];
				}

				return $rows;

			case 'json_gallery':
				// Posted as a list of { id, url } (keeps the order), stored as CMB2's id => url map.
				$gallery = [];

				foreach ( $decoded as $image ) {
					if ( ! is_array( $image ) ) {
						continue;
					}

					$attachment_id = absint( $image['id'] ?? 0 );
					$url           = is_string( $image['url'] ?? null ) ? esc_url_raw( $image['url'] ) : '';

					if ( $attachment_id && $url ) {
						$gallery[ $attachment_id ] = $url;
					}
				}

				return $gallery;

			case 'json_custom_fields':
				$fields = [];

				foreach ( $decoded as $label => $field_value ) {
					$label = sanitize_text_field( (string) $label );

					if ( '' !== $label && is_scalar( $field_value ) ) {
						$fields[ $label ] = sanitize_text_field( (string) $field_value );
					}
				}

				return $fields;

			case 'json_codes':
				// A list of country codes (people's nationality), stored as CMB2's multiselect list.
				$codes = [];

				foreach ( $decoded as $code ) {
					$code = is_scalar( $code ) ? sanitize_text_field( (string) $code ) : '';

					if ( '' !== $code && ! in_array( $code, $codes, true ) ) {
						$codes[] = $code;
					}
				}

				return $codes;

			case 'json_history':
				// Staff history: a list of { job, from, to, team } in the posted order; every row keeps all 4 keys.
				$rows = [];

				foreach ( $decoded as $row ) {
					if ( ! is_array( $row ) ) {
						continue;
					}

					$history_team = absint( $row['team'] ?? 0 );

					$item = [
						'job'  => sanitize_text_field( (string) ( $row['job'] ?? '' ) ),
						'from' => sanitize_text_field( (string) ( $row['from'] ?? '' ) ),
						'to'   => sanitize_text_field( (string) ( $row['to'] ?? '' ) ),
						'team' => $history_team ? (string) $history_team : '',
					];

					if ( '' !== implode( '', $item ) ) {
						$rows[] = $item;
					}
				}

				return $rows;

			default:
				return [];
		}
	}
}
