<?php
/**
 * Player header data ( board 22, 0.15.0 step 7.8b1 ).
 *
 * Builds what `templates/player/player-band.php` prints: the LB2 player band from the player's stored fields.
 * Premium's Layout Builder 2 Player Header reads the same data ( Sports_Leagues_Premium_LB_Player delegates ) and
 * adds its right column ( last 5 games, last win, last loss ), so free and Premium bands agree:
 * - team = the stored Current Team first, else the team of his latest game ( Sports_Leagues_Player_Data::get_player_team(),
 *   board 22 Q2 ); the band takes that team's colour through the colour guard;
 * - the Full Name prints as a line under the name when it differs from the title ( case-insensitive, spaces
 *   collapsed - board 22 Q3 ), never as a "Full Name" row;
 * - the photo caption is the photo's `title` tooltip ( Q7 ), gated by `sports-leagues/tmpl-player/render_main_photo_caption`.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sports_Leagues_Player_Header class.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Player_Header {

	/**
	 * Facts on the band's strip; every other stored row folds behind "More details".
	 */
	const FACTS = 4;

	/**
	 * Social networks the player editor stores ( `_sl_{network}` ) => link text, in print order.
	 *
	 * @var string[]
	 */
	const SOCIAL_NETWORKS = [
		'twitter'   => 'X',
		'youtube'   => 'YouTube',
		'facebook'  => 'Facebook',
		'instagram' => 'Instagram',
		'twitch'    => 'Twitch',
		'discord'   => 'Discord',
		'linkedin'  => 'LinkedIn',
		'tiktok'    => 'TikTok',
		'vk'        => 'VK',
	];

	/**
	 * Band data for the classic player page ( free cut: no right column - board 22 Q1 ).
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @return array Data for templates/player/player-band.php ( [] when the post isn't a player ).
	 */
	public static function get_data( int $player_id ): array {

		$data = self::build( $player_id );

		if ( empty( $data ) ) {
			return [];
		}

		/**
		 * Filters the classic player band data before it prints.
		 *
		 * @since 0.15.0
		 *
		 * @param array $data      Band data.
		 * @param int   $player_id Player post ID.
		 */
		return (array) apply_filters( 'sports-leagues/tmpl-player/header_data', $data, $player_id );
	}

	/**
	 * Band data without the classic filter ( Premium's LB2 Player Header adds `recent` to it ).
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @return array {
	 *     player_id, team_id, name, full_name, name_h1, photo ( URL ), has_photo, photo_title, ground ( '' = the
	 *     Header colour ), position, team: { title, link, logo } | [], nationality: [ { code, name } ],
	 *     facts / more: [ { label, value, sub, flag, link, links } ], recent: [], labels: { more }
	 * } - [] when the post isn't a player.
	 */
	public static function build( int $player_id ): array {

		$post = $player_id ? get_post( $player_id ) : null;

		if ( ! $post instanceof WP_Post || 'sl_player' !== $post->post_type ) {
			return [];
		}

		$title   = (string) $post->post_title;
		$team_id = Sports_Leagues_Player_Data::get_player_team( $player_id );
		$photo   = self::get_photo( $player_id );

		[ $facts, $more ] = self::get_rows( $player_id );

		return [
			'player_id'   => $player_id,
			'team_id'     => $team_id,
			'name'        => $title,
			'full_name'   => self::get_full_name( $player_id, $title ),
			'name_h1'     => Sports_Leagues_Team_Header::is_name_h1(),
			'photo'       => $photo['url'],
			'has_photo'   => $photo['has_photo'],
			'photo_title' => $photo['title'],
			'ground'      => self::get_ground( $team_id ),
			'position'    => self::get_position( $player_id ),
			'team'        => self::get_team( $team_id ),
			'nationality' => self::get_nationality( $player_id ),
			'facts'       => $facts,
			'more'        => $more,
			'recent'      => [],
			'labels'      => [
				/* translators: %s: number of rows behind the toggle */
				'more' => __( 'More details (%s)', 'sports-leagues' ),
			],
		];
	}

	/**
	 * The player's Full Name ( `_sl_full_name`, spaces collapsed ) when it differs from the title
	 * ( case-insensitive ), else ''.
	 *
	 * @param int    $player_id Player post ID.
	 * @param string $title     Player title.
	 *
	 * @return string
	 */
	public static function get_full_name( int $player_id, string $title ): string {

		$collapse = static function ( string $text ): string {
			return trim( (string) preg_replace( '/\s+/u', ' ', $text ) );
		};

		$full = $collapse( self::get_meta_text( $player_id, '_sl_full_name' ) );

		return '' === $full || mb_strtolower( $full ) === mb_strtolower( $collapse( $title ) ) ? '' : $full;
	}

	/**
	 * The photo ( `medium` or the `sports-leagues/person/image_size` size ), else the default player photo, and its
	 * caption as the tooltip.
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @return array { url, has_photo, title }
	 */
	public static function get_photo( int $player_id ): array {

		$photo_id = absint( get_post_meta( $player_id, '_thumbnail_id', true ) );
		$url      = $photo_id ? (string) wp_get_attachment_image_url( $photo_id, apply_filters( 'sports-leagues/person/image_size', 'medium' ) ) : '';
		$caption  = '' !== $url ? trim( (string) wp_get_attachment_caption( $photo_id ) ) : '';

		/**
		 * Rendering player main photo caption ( 0.15.0: the photo's `title` tooltip ).
		 *
		 * @param bool $render_main_photo_caption
		 * @param int  $player_id
		 *
		 * @since 0.5.14
		 */
		if ( '' !== $caption && ! apply_filters( 'sports-leagues/tmpl-player/render_main_photo_caption', true, $player_id ) ) {
			$caption = '';
		}

		return [
			'url'       => '' !== $url ? $url : (string) sports_leagues()->helper->get_default_player_photo(),
			'has_photo' => '' !== $url,
			'title'     => $caption,
		];
	}

	/**
	 * The band colour: the team's stored colour through the colour guard, '' without one or with Settings ›
	 * Appearance › Style › Team and player header colour on "One colour" ( the ground stays --anwp-sl-lb-hero: the
	 * setting, dark mode ).
	 *
	 * @param int $team_id Header team ID.
	 *
	 * @return string #hex or ''.
	 */
	public static function get_ground( int $team_id ): string {

		return Sports_Leagues_Look::get_team_header_ground( $team_id );
	}

	/**
	 * The team badge.
	 *
	 * @param int $team_id Header team ID.
	 *
	 * @return array { title, link, logo } or [].
	 */
	public static function get_team( int $team_id ): array {

		$team = $team_id ? sports_leagues()->team->get_team_by_id( $team_id ) : null;

		if ( ! $team ) {
			return [];
		}

		return [
			'title' => (string) ( $team->title ?? '' ),
			'link'  => (string) ( $team->link ?? '' ),
			'logo'  => Sports_Leagues_Look::get_team_crest( $team ),
		];
	}

	/**
	 * Position name ( Sport Setup ), else the stored code.
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @return string
	 */
	public static function get_position( int $player_id ): string {

		$code = self::get_meta_text( $player_id, '_sl_position' );
		$name = '' !== $code ? (string) sports_leagues()->config->get_name_by_id( 'position', $code ) : '';

		return '' !== $name ? $name : $code;
	}

	/**
	 * Nationalities as stored.
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @return array[] Each { code, name }.
	 */
	public static function get_nationality( int $player_id ): array {

		$nationality = [];

		foreach ( (array) get_post_meta( $player_id, '_sl_nationality', true ) as $country_code ) {
			if ( is_string( $country_code ) && '' !== $country_code ) {
				$nationality[] = [
					'code' => $country_code,
					'name' => (string) sports_leagues()->data->get_country_by_code( $country_code ),
				];
			}
		}

		return $nationality;
	}

	/**
	 * The band's label / value rows: the 4 facts on the strip ( topped up from the other rows when fewer are
	 * stored ), every other stored row behind "More details". No Full Name row ( the line under the name ); the
	 * Short Name never moves onto the strip ( owner DAS, 7.8b1: it repeats the name in a fact slot ).
	 * Labels are the classic header's ( Sports_Leagues_Text keys ), so a site's renamed labels carry over.
	 *
	 * @param int $player_id Player post ID.
	 *
	 * @return array [ facts, more ] - each row { label, value, sub, flag ( country code ), link, links }.
	 */
	public static function get_rows( int $player_id ): array {

		$meta = static function ( string $key ) use ( $player_id ): string {
			return self::get_meta_text( $player_id, $key );
		};

		$row = static function ( string $label, string $value, array $extra = [] ): array {
			return array_merge(
				[
					'label' => $label,
					'value' => $value,
					'sub'   => '',
					'flag'  => '',
					'link'  => '',
					'links' => [],
				],
				$extra
			);
		};

		$facts = [];
		$more  = [];

		// Date of birth ( Settings › Player and Staff: full date + age, year only, or hidden ).
		$dob_mode = (string) Sports_Leagues_Customizer::get_value( 'player', 'date_of_birth_output' );
		$dob      = $meta( '_sl_date_of_birth' );
		$dod      = $meta( '_sl_date_of_death' );
		$dob_ts   = '' !== $dob ? strtotime( $dob ) : false;
		$dod_ts   = '' !== $dod ? strtotime( $dod ) : false;

		if ( $dob_ts && 'hide' !== $dob_mode ) {
			$age = '';

			if ( '' === $dob_mode && ! $dod_ts ) {
				$birth = DateTime::createFromFormat( 'Y-m-d', $dob, wp_timezone() );
				/* translators: %s: age in years */
				$age = $birth ? sprintf( __( 'age %s', 'sports-leagues' ), number_format_i18n( $birth->diff( current_datetime() )->y ) ) : '';
			}

			$facts[] = $row(
				Sports_Leagues_Text::get_value( 'player__header__date_of_birth', __( 'Date Of Birth', 'sports-leagues' ) ),
				date_i18n( 'year' === $dob_mode ? 'Y' : get_option( 'date_format' ), $dob_ts ),
				[ 'sub' => $age ]
			);
		}

		if ( '' !== $meta( '_sl_height' ) ) {
			$facts[] = $row( Sports_Leagues_Text::get_value( 'player__header__height', __( 'Height', 'sports-leagues' ) ), $meta( '_sl_height' ) );
		}

		if ( '' !== $meta( '_sl_weight' ) ) {
			$facts[] = $row( Sports_Leagues_Text::get_value( 'player__header__weight', __( 'Weight', 'sports-leagues' ) ), $meta( '_sl_weight' ) );
		}

		// Place of birth with the country's flag ( the classic row ); the country alone when no place is stored.
		$place        = $meta( '_sl_place_of_birth' );
		$country_code = $meta( '_sl_country_of_birth' );
		$country      = '' !== $country_code ? (string) sports_leagues()->data->get_country_by_code( $country_code ) : '';

		if ( '' !== $place ) {
			$facts[] = $row( Sports_Leagues_Text::get_value( 'player__header__place_of_birth', __( 'Place of Birth', 'sports-leagues' ) ), $place, [ 'flag' => '' !== $country ? $country_code : '' ] );
		} elseif ( '' !== $country ) {
			$facts[] = $row( __( 'Country of Birth', 'sports-leagues' ), $country, [ 'flag' => $country_code ] );
		}

		// Keyed, so the top-up below can leave it folded; array_values() drops the key.
		if ( '' !== $meta( '_sl_short_name' ) ) {
			$more['short_name'] = $row( Sports_Leagues_Text::get_value( 'player__header__short_name', __( 'Short Name', 'sports-leagues' ) ), $meta( '_sl_short_name' ) );
		}

		$national_team = absint( $meta( '_sl_national_team' ) );
		$national      = $national_team ? sports_leagues()->team->get_team_by_id( $national_team ) : null;

		if ( is_object( $national ) && '' !== (string) ( $national->title ?? '' ) ) {
			$more[] = $row(
				Sports_Leagues_Text::get_value( 'player__header__national_team', __( 'National Team', 'sports-leagues' ) ),
				(string) $national->title,
				[ 'link' => (string) ( $national->link ?? '' ) ]
			);
		}

		if ( $dod_ts ) {
			$death_age = '';

			if ( '' !== $dob ) {
				$birth = DateTime::createFromFormat( 'Y-m-d', $dob );
				$death = DateTime::createFromFormat( 'Y-m-d', $dod );
				/* translators: %s: age in years */
				$death_age = $birth && $death ? sprintf( __( 'age %s', 'sports-leagues' ), number_format_i18n( $birth->diff( $death )->y ) ) : '';
			}

			$more[] = $row( Sports_Leagues_Text::get_value( 'player__header__date_of_death', __( 'Date Of Death', 'sports-leagues' ) ), date_i18n( get_option( 'date_format' ), $dod_ts ), [ 'sub' => $death_age ] );
		}

		$custom_fields = get_post_meta( $player_id, '_sl_custom_fields', true );

		foreach ( is_array( $custom_fields ) ? $custom_fields : [] as $field_title => $field_text ) {
			if ( is_scalar( $field_text ) && '' !== trim( (string) $field_text ) ) {
				$more[] = $row( (string) $field_title, trim( (string) $field_text ) );
			}
		}

		// Social profiles ( the classic header's networks, its order ) as text links.
		$socials = [];

		foreach ( self::SOCIAL_NETWORKS as $network => $network_label ) {
			$url = esc_url_raw( $meta( '_sl_' . $network ), [ 'http', 'https' ] );

			if ( '' !== $url ) {
				$socials[] = [
					'label' => $network_label,
					'url'   => $url,
				];
			}
		}

		if ( ! empty( $socials ) ) {
			$more[] = $row( Sports_Leagues_Text::get_value( 'club__header__social', __( 'Social', 'sports-leagues' ) ), '', [ 'links' => $socials ] );
		}

		// Fill the strip up to 4 from the More rows, in their order ( LB2 owner DAS: NFL imports store height +
		// weight only, which left 2 empty columns beside 3 folded rows ). The Short Name and the social links stay folded.
		foreach ( $more as $more_key => $more_row ) {
			if ( count( $facts ) >= self::FACTS ) {
				break;
			}

			if ( 'short_name' !== $more_key && empty( $more_row['links'] ) ) {
				$facts[] = $more_row;
				unset( $more[ $more_key ] );
			}
		}

		return [ $facts, array_values( $more ) ];
	}

	/**
	 * A scalar post meta value as trimmed text ( '' for arrays / objects ).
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
