<?php
/**
 * The Layout Builder 2 look in core - tokens, colours and crests shared by the classic pages
 * and Premium's Layout Builder 2 ( 0.15.0 Phase 7: the classic pages take LB2's look ).
 *
 * - The light --anwp-sl-lb-* tokens live in `scss/core/public/lb2/_tokens.scss` ( built into
 *   `public/css/lb.css`, handle Sports_Leagues_Assets::LB_STYLE ); this class prints their dark
 *   values inline after that stylesheet, keyed like Sports_Leagues_Dark_Mode ( same setting ).
 * - Premium's Sports_Leagues_Premium_LB_Styles prints its own full token block ( with the
 *   Layout Builder settings ) and turns this one off through `sports-leagues/look/print_dark_tokens`,
 *   so a saved header colour isn't beaten by a dark block printed twice.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

defined( 'ABSPATH' ) || exit;

class Sports_Leagues_Look {

	/**
	 * Dark values of the --anwp-sl-lb-* tokens ( boards 19i / 19j, "SL Game Page (LB2)" ).
	 *
	 * contrast.js, every text pair on surface / surface-alt / tint: 5.97:1 or more ( ink-muted on
	 * tint is the lowest ); win / loss on their fills 8.83 / 7.81; accent 8.48 on surface. The
	 * hairlines ( border 1.40, control-border + header-rule 1.56, rule 1.18 ) are decorative:
	 * every control is named by its text. The hero mixes ( -2 / -muted / -dim ) follow --hero
	 * on their own ( color-mix in _tokens.scss ).
	 *
	 * @var array
	 */
	const DARK_TOKENS = [
		'--anwp-sl-lb-ink'            => '#e7e9f0',
		'--anwp-sl-lb-heading'        => '#f1f2f6',
		'--anwp-sl-lb-label-strong'   => '#c3c8d4',
		'--anwp-sl-lb-label'          => '#b3b8c6',
		'--anwp-sl-lb-ink-muted'      => '#a3a8b8',
		'--anwp-sl-lb-surface'        => '#161a22',
		'--anwp-sl-lb-surface-solid'  => '#161a22',
		'--anwp-sl-lb-surface-alt'    => '#1e222c',
		'--anwp-sl-lb-tint'           => '#262b37',
		'--anwp-sl-lb-border'         => '#2e3442',
		'--anwp-sl-lb-control-border' => '#353b4a',
		'--anwp-sl-lb-rule'           => '#232835',
		'--anwp-sl-lb-header-rule'    => '#353b4a',
		'--anwp-sl-lb-accent'         => '#93b4ff',
		'--anwp-sl-lb-win'            => '#86efac',
		'--anwp-sl-lb-win-fill'       => '#1e3a2a',
		'--anwp-sl-lb-loss'           => '#fca5a5',
		'--anwp-sl-lb-loss-fill'      => '#3d1f22',
		'--anwp-sl-lb-live'           => '#c2410c',
		'--anwp-sl-lb-home'           => '#93b4ff',
		'--anwp-sl-lb-away'           => '#6ee7a0',
		'--anwp-sl-lb-series-1'       => '#93b4ff',
		'--anwp-sl-lb-series-2'       => '#fdba74',
		'--anwp-sl-lb-series-3'       => '#c3c8d4',
		'--anwp-sl-lb-hero'           => '#0d1120',
		'--anwp-sl-lb-gh-edge'        => '#353b4a',
		'--anwp-sl-lb-shadow-sticky'  => '0 6px 12px -8px rgba(0,0,0,.7)',
	];

	/**
	 * Default header ground ( --anwp-sl-lb-hero in _tokens.scss ), also the colour of a team that stores none.
	 */
	const HERO_DEFAULT = '#141a2e';

	/**
	 * Lowest contrast the header text may have on the header colour ( WCAG AA, normal text ).
	 */
	const HERO_MIN_RATIO = 4.5;

	/**
	 * Share of white in the header's secondary text ( --anwp-sl-lb-hero-muted: color-mix 75% white ).
	 */
	const HERO_MUTED_WHITE = 0.75;

	/**
	 * Attach the header colour and the dark token block to the LB look stylesheet handle.
	 *
	 * @param string $handle Enqueued LB look style handle ( LTR or RTL ).
	 *
	 * @return void
	 */
	public static function add_inline_css( string $handle ) {

		$css = self::get_inline_css();

		if ( '' !== $css ) {
			wp_add_inline_style( $handle, $css );
		}
	}

	/**
	 * The CSS add_inline_css() attaches: the Header colour on the light :root ( kept in dark ) and the dark token
	 * block for the colour mode; '' when Premium prints its own block.
	 *
	 * @return string
	 */
	public static function get_inline_css(): string {

		/**
		 * Whether core prints the dark --anwp-sl-lb-* block. Premium turns it off: it prints the full
		 * block itself, with the Layout Builder settings ( block background, header colour ).
		 *
		 * @since 0.15.0
		 *
		 * @param bool $print Print it ( default true ).
		 */
		if ( ! apply_filters( 'sports-leagues/look/print_dark_tokens', true ) ) {
			return '';
		}

		// The header colour ( Settings › Appearance › Style ) is the site's choice in both modes ( board 19k ).
		$hero   = self::get_header_color();
		$tokens = self::DARK_TOKENS;

		if ( '' !== $hero ) {
			unset( $tokens['--anwp-sl-lb-hero'] );
		}

		return ( '' !== $hero ? ':root{--anwp-sl-lb-hero:' . $hero . ';}' : '' )
			. Sports_Leagues_Dark_Mode::build_css( $tokens, Sports_Leagues_Dark_Mode::get_mode() );
	}

	/**
	 * Settings › Appearance › Style › Header colour ( Customizer general/header_hex, 0.15.0 step 7.8b1 - was
	 * Premium's Layout Builder "Game header colour" ): the ground of the game and tournament headers, and of team
	 * and player headers on "One colour" or for a team without a colour. Re-checked on read: a direct write can
	 * store a colour the save would refuse.
	 *
	 * @return string #rrggbb, or '' = the default ( --anwp-sl-lb-hero in _tokens.scss ).
	 */
	public static function get_header_color(): string {

		$hex = self::sanitize_header_color( Sports_Leagues_Customizer::get_value( 'general', 'header_hex', '' ) );

		return '' !== $hex && '' === self::get_header_color_problem( $hex ) ? $hex : '';
	}

	/**
	 * Settings save rule of the Header colour ( decision 9, TL's refusal ): the header's white text and its 75%
	 * secondary text must both read at 4.5:1 on the colour.
	 *
	 * @param mixed $value Sanitized value ( '' = back to the default ).
	 *
	 * @return string '' when the colour may be saved, else the reason, naming the colour and its ratio.
	 */
	public static function get_header_color_problem( $value ): string {

		$hex = is_string( $value ) ? strtolower( (string) sanitize_hex_color( $value ) ) : '';

		if ( '' === $hex ) {
			return '';
		}

		$white = self::contrast_ratio( '#ffffff', $hex );
		$muted = self::contrast_ratio( self::mix_with_white( $hex, self::HERO_MUTED_WHITE ), $hex );
		$worst = min( $white, $muted );

		if ( $worst >= self::HERO_MIN_RATIO ) {
			return '';
		}

		return sprintf(
			/* translators: 1: the colour, e.g. "#2563eb", 2: its contrast ratio, e.g. "3.61:1" */
			__( 'Header colour was not saved: the header’s grey text reads at %2$s on %1$s, and text needs 4.5:1. Pick a darker colour.', 'sports-leagues' ),
			$hex,
			number_format_i18n( floor( $worst * 100 ) / 100, 2 ) . ':1'
		);
	}

	/**
	 * Settings sanitizer of the Header colour: a hex, lowercased; the default stored empty.
	 *
	 * @param mixed $value Posted value.
	 *
	 * @return string
	 */
	public static function sanitize_header_color( $value ): string {

		$hex = is_scalar( $value ) ? strtolower( (string) sanitize_hex_color( (string) $value ) ) : '';

		// #rgb -> #rrggbb, so the default check and the ratio see one spelling.
		if ( 4 === strlen( $hex ) ) {
			$hex = '#' . $hex[1] . $hex[1] . $hex[2] . $hex[2] . $hex[3] . $hex[3];
		}

		return self::HERO_DEFAULT === $hex ? '' : $hex;
	}

	/**
	 * Ground of an entity header in a stored colour ( header B - team / player pages, decision 21d ).
	 *
	 * The colour as stored when white AND the 75% white mix ( the header's secondary text ) both reach
	 * 4.5:1 on it; else mixed with the default header colour ( HERO_DEFAULT ) in 10% steps until both pass.
	 * Nothing is refused here: the colour is an entity's own ( `_sl_main_color` ), so the header darkens it.
	 *
	 * @param string $color Stored colour ( '' or not a hex = the default ).
	 *
	 * @return string #rrggbb.
	 */
	public static function get_entity_header_color( string $color ): string {

		$hex = strtolower( (string) sanitize_hex_color( trim( $color ) ) );

		if ( 4 === strlen( $hex ) ) {
			$hex = '#' . $hex[1] . $hex[1] . $hex[2] . $hex[2] . $hex[3] . $hex[3];
		}

		if ( '' === $hex ) {
			return self::HERO_DEFAULT;
		}

		for ( $step = 10; $step >= 0; $step-- ) {
			$ground = 10 === $step ? $hex : self::mix( $hex, self::HERO_DEFAULT, $step / 10 );
			$white  = self::contrast_ratio( '#ffffff', $ground );
			$muted  = self::contrast_ratio( self::mix_with_white( $ground, self::HERO_MUTED_WHITE ), $ground );

			if ( min( $white, $muted ) >= self::HERO_MIN_RATIO ) {
				return $ground;
			}
		}

		return self::HERO_DEFAULT;
	}

	/**
	 * Settings › Appearance › Style › Team and player header colour ( 0.15.0 step 7.8b1 ): `team` ( default ) = each
	 * team / player band in that team's colour; `one` = every band in the header colour ( --anwp-sl-lb-hero: the
	 * default, or Premium's Header colour ), so the bands print no colour of their own.
	 *
	 * @return bool
	 */
	public static function uses_team_header_colors(): bool {
		return 'one' !== Sports_Leagues_Customizer::get_value( 'general', 'header_color', 'team' );
	}

	/**
	 * The ground a team / player band prints inline ( --th-team / --ph-team ): the team's stored colour through
	 * the colour guard; '' on "One colour" or for a team without a colour, so the band takes the Header colour
	 * ( --anwp-sl-lb-hero ) - one rule for the team band, the player band and Premium's LB2 Team Header.
	 *
	 * @param int $team_id Team post ID ( 0 = none ).
	 *
	 * @return string #rrggbb or ''.
	 */
	public static function get_team_header_ground( int $team_id ): string {

		if ( ! $team_id || ! self::uses_team_header_colors() ) {
			return '';
		}

		$color = self::get_team_color( $team_id );

		return self::HERO_DEFAULT !== $color ? self::get_entity_header_color( $color ) : '';
	}

	/**
	 * The team colour as stored ( `_sl_main_color` ), else HERO_DEFAULT - never core's blue / red fallback.
	 *
	 * @param int $team_id Team post ID.
	 *
	 * @return string Lowercase #hex.
	 */
	public static function get_team_color( int $team_id ): string {

		$stored = $team_id ? get_post_meta( $team_id, '_sl_main_color', true ) : '';
		$color  = is_string( $stored ) ? sanitize_hex_color( trim( $stored ) ) : '';

		return $color ? strtolower( $color ) : self::HERO_DEFAULT;
	}

	/**
	 * A team crest URL at a size fit for a 24-76px crest ( LB2 4f.1 page weight check ).
	 *
	 * The team object's `logo` is the full upload ( 1200px PNGs on API-imported sites, ~65 KB each ).
	 * Order: the team's own small logo ( `_sl_logo_small`, the classic templates' choice for small
	 * spots ), then a resized copy of the logo attachment, then the full file. The resized copy is
	 * `thumbnail` only when the site doesn't crop it ( a 150px square crop cuts wide logos ), else
	 * `medium`. Read through wp_get_attachment_image_url(), so CDN / offload filters apply; every
	 * team logo's attachment post + meta are primed once.
	 *
	 * @param object|false|null $team Team object ( get_team_by_id() ).
	 *
	 * @return string
	 */
	public static function get_team_crest( $team ): string {

		static $urls   = [];
		static $primed = false;

		if ( ! is_object( $team ) ) {
			return '';
		}

		$small   = (string) ( $team->logo_small ?? '' );
		$logo_id = absint( $team->logo_id ?? 0 );
		$key     = absint( $team->id ?? 0 ) . ':' . $logo_id . ':' . $small;

		if ( isset( $urls[ $key ] ) ) {
			return $urls[ $key ];
		}

		$url = $small;

		if ( '' === $url && $logo_id ) {
			if ( ! $primed ) {
				$primed   = true;
				$logo_ids = array_filter( array_map( 'absint', wp_list_pluck( sports_leagues()->team->get_team_objects(), 'logo_id' ) ) );

				// The attachment posts AND their meta: wp_get_attachment_image_url() reads both, and with
				// only the meta primed every crest cost one get_post() query ( +10 on an NBA game page ).
				if ( $logo_ids ) {
					_prime_post_caches( $logo_ids, false, true );
				}
			}

			$url = (string) wp_get_attachment_image_url( $logo_id, get_option( 'thumbnail_crop' ) ? 'medium' : 'thumbnail' );
		}

		if ( '' === $url ) {
			$url = (string) ( $team->logo ?? '' );
		}

		$urls[ $key ] = $url;

		return $url;
	}

	/**
	 * Short team name for tight spots ( Game Log opponent, "Moved to" row ): the abbreviation, else the name.
	 * Moved from Sports_Leagues_Premium_LB_Format ( 7.8a ).
	 *
	 * @param object $team Team object ( get_team_by_id() ).
	 *
	 * @return string
	 */
	public static function get_team_name_short( $team ): string {
		return (string) ( ( $team->abbr ?? '' ) ?: ( $team->title ?? '' ) );
	}

	/**
	 * A kickoff as a short local date: `year` "7 Feb 2025", `weekday` "Fri 7 Feb", `day` "7 Feb".
	 * Moved from Sports_Leagues_Premium_LB_Format ( 7.8a ).
	 *
	 * @param string $kickoff Local kickoff ( Y-m-d H:i:s ).
	 * @param string $format  `year` | `weekday` | `day`.
	 *
	 * @return string '' when the kickoff doesn't parse.
	 */
	public static function format_short_date( string $kickoff, string $format ): string {

		$formats = [
			'year'    => 'j M Y',
			'weekday' => 'D j M',
			'day'     => 'j M',
		];

		$ts = strtotime( $kickoff );

		return $ts ? date_i18n( $formats[ $format ] ?? $formats['year'], $ts ) : '';
	}

	/**
	 * WCAG 2 contrast ratio of two #rrggbb / #rgb colours.
	 *
	 * @param string $a Colour.
	 * @param string $b Colour.
	 *
	 * @return float
	 */
	public static function contrast_ratio( string $a, string $b ): float {

		$la = self::relative_luminance( $a );
		$lb = self::relative_luminance( $b );

		return ( max( $la, $lb ) + 0.05 ) / ( min( $la, $lb ) + 0.05 );
	}

	/**
	 * `color-mix( in srgb, {a} {share}, {b} )` - the mix runs on the gamma-encoded channels, as the browser's.
	 *
	 * @param string $a     Colour.
	 * @param string $b     Colour.
	 * @param float  $share Share of $a ( 0..1 ).
	 *
	 * @return string #rrggbb.
	 */
	public static function mix( string $a, string $b, float $share ): string {

		$from = self::hex_to_rgb( $a );
		$to   = self::hex_to_rgb( $b );
		$out  = '#';

		foreach ( $from as $i => $channel ) {
			$out .= sprintf( '%02x', (int) round( $share * $channel + ( 1 - $share ) * $to[ $i ] ) );
		}

		return $out;
	}

	/**
	 * `color-mix( in srgb, #fff {share}, {hex} )` - the mix runs on the gamma-encoded channels.
	 *
	 * @param string $hex   Colour.
	 * @param float  $share Share of white ( 0..1 ).
	 *
	 * @return string #rrggbb.
	 */
	public static function mix_with_white( string $hex, float $share ): string {

		$out = '#';

		foreach ( self::hex_to_rgb( $hex ) as $channel ) {
			$out .= sprintf( '%02x', (int) round( $share * 255 + ( 1 - $share ) * $channel ) );
		}

		return $out;
	}

	/**
	 * WCAG relative luminance.
	 *
	 * @param string $hex Colour.
	 *
	 * @return float
	 */
	protected static function relative_luminance( string $hex ): float {

		$rgb = self::hex_to_rgb( $hex );
		$lin = array_map(
			static function ( int $channel ): float {
				$value = $channel / 255;

				return $value <= 0.03928 ? $value / 12.92 : ( ( $value + 0.055 ) / 1.055 ) ** 2.4;
			},
			$rgb
		);

		return 0.2126 * $lin[0] + 0.7152 * $lin[1] + 0.0722 * $lin[2];
	}

	/**
	 * Channels of a #rrggbb / #rgb colour.
	 *
	 * @param string $hex Colour.
	 *
	 * @return int[] [ r, g, b ].
	 */
	protected static function hex_to_rgb( string $hex ): array {

		$hex = ltrim( $hex, '#' );

		if ( 3 === strlen( $hex ) ) {
			$hex = $hex[0] . $hex[0] . $hex[1] . $hex[1] . $hex[2] . $hex[2];
		}

		return [ (int) hexdec( substr( $hex, 0, 2 ) ), (int) hexdec( substr( $hex, 2, 2 ) ), (int) hexdec( substr( $hex, 4, 2 ) ) ];
	}
}
