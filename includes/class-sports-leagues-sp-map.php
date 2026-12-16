<?php
/**
 * Sports Leagues :: SportsPress map.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

/**
 * Static SportsPress => Sports Leagues tables for the SportsPress importer: countries and sport presets.
 *
 * Ported from Football Leagues' `AnWPFL_SP_Map` (countries). Positions are not mapped here - SportsPress positions
 * are matched by name against the site's own `position` config (`Sports_Leagues_SP_Reader::match_position()`).
 *
 * Plan: `.docs/plans/2026-11-sl-sportspress-import/PLAN.md` (9c.2b).
 */
class Sports_Leagues_SP_Map {

	/**
	 * SportsPress country code => SL country code.
	 *
	 * SportsPress uses its own three-letter codes (`class-sp-countries.php`), not ISO3: `ger`, `ned`, `eng`, `crc`.
	 * No SL code: `prk` (North Korea), `lao` (Laos), `sxm` (Sint Maarten), `wif` (West Indies) - reported as unmapped.
	 *
	 * @var array
	 */
	const COUNTRIES = [
		'afg' => 'af',
		'aia' => 'ai',
		'alb' => 'al',
		'alg' => 'dz',
		'and' => 'ad',
		'ang' => 'ao',
		'arg' => 'ar',
		'arm' => 'am',
		'aru' => 'aw',
		'asa' => 'ds',
		'atg' => 'ag',
		'aus' => 'au',
		'aut' => 'at',
		'aze' => 'az',
		'bah' => 'bs',
		'ban' => 'bd',
		'bdi' => 'bi',
		'bel' => 'be',
		'ben' => 'bj',
		'ber' => 'bm',
		'bfa' => 'bf',
		'bhr' => 'bh',
		'bhu' => 'bt',
		'bih' => 'ba',
		'blr' => 'by',
		'blz' => 'bz',
		'bol' => 'bo',
		'bot' => 'bw',
		'bra' => 'br',
		'brb' => 'bb',
		'bru' => 'bn',
		'bul' => 'bg',
		'cam' => 'kh',
		'can' => 'ca',
		'cay' => 'ky',
		'cgo' => 'cg',
		'cha' => 'td',
		'chi' => 'cl',
		'chn' => 'cn',
		'civ' => 'ci',
		'cmr' => 'cm',
		'cod' => 'cd',
		'cok' => 'ck',
		'col' => 'co',
		'com' => 'km',
		'cpv' => 'cv',
		'crc' => 'cr',
		'cro' => 'hr',
		'cta' => 'cf',
		'cub' => 'cu',
		'cuw' => 'cw',
		'cyp' => 'cy',
		'cze' => 'cz',
		'den' => 'dk',
		'dji' => 'dj',
		'dma' => 'dm',
		'dom' => 'do',
		'ecu' => 'ec',
		'egy' => 'eg',
		'eng' => '_England',
		'eqg' => 'gq',
		'eri' => 'er',
		'esh' => 'eh',
		'esp' => 'es',
		'est' => 'ee',
		'eth' => 'et',
		'fij' => 'fj',
		'fin' => 'fi',
		'fra' => 'fr',
		'fro' => 'fo',
		'fsm' => 'fm',
		'gab' => 'ga',
		'gam' => 'gm',
		'gbr' => 'gb',
		'geo' => 'ge',
		'ger' => 'de',
		'gha' => 'gh',
		'gib' => 'gi',
		'glp' => 'gp',
		'gnb' => 'gw',
		'gre' => 'gr',
		'grl' => 'gl',
		'grn' => 'gd',
		'gua' => 'gt',
		'guf' => 'gf',
		'gui' => 'gn',
		'gum' => 'gu',
		'guy' => 'gy',
		'hai' => 'ht',
		'hkg' => 'hk',
		'hon' => 'hn',
		'hun' => 'hu',
		'idn' => 'id',
		'ind' => 'in',
		'irl' => 'ie',
		'irn' => 'ir',
		'irq' => 'iq',
		'isl' => 'is',
		'isr' => 'il',
		'ita' => 'it',
		'jam' => 'jm',
		'jor' => 'jo',
		'jpn' => 'jp',
		'kaz' => 'kz',
		'ken' => 'ke',
		'kgz' => 'kg',
		'kir' => 'ki',
		'kor' => 'kr',
		'kos' => 'xk',
		'ksa' => 'sa',
		'kuw' => 'kw',
		'lbr' => 'lr',
		'lby' => 'ly',
		'lca' => 'lc',
		'les' => 'ls',
		'lib' => 'lb',
		'lie' => 'li',
		'ltu' => 'lt',
		'lux' => 'lu',
		'lva' => 'lv',
		'mac' => 'mo',
		'mad' => 'mg',
		'mar' => 'ma',
		'mas' => 'my',
		'mco' => 'mc',
		'mda' => 'md',
		'mdv' => 'mv',
		'mex' => 'mx',
		'mhl' => 'mh',
		'mkd' => 'mk',
		'mli' => 'ml',
		'mlt' => 'mt',
		'mne' => 'me',
		'mng' => 'mn',
		'moz' => 'mz',
		'mri' => 'mu',
		'msr' => 'ms',
		'mtn' => 'mr',
		'mtq' => 'mq',
		'mwi' => 'mw',
		'mya' => 'mm',
		'nam' => 'na',
		'nca' => 'ni',
		'ncl' => 'nc',
		'ned' => 'nl',
		'nep' => 'np',
		'nga' => 'ng',
		'nig' => 'ne',
		'nir' => '_Northern_Ireland',
		'nor' => 'no',
		'nru' => 'nr',
		'nzl' => 'nz',
		'oma' => 'om',
		'pak' => 'pk',
		'pan' => 'pa',
		'par' => 'py',
		'per' => 'pe',
		'phi' => 'ph',
		'ple' => 'ps',
		'plw' => 'pw',
		'png' => 'pg',
		'pol' => 'pl',
		'por' => 'pt',
		'pur' => 'pr',
		'pyf' => 'pf',
		'qat' => 'qa',
		'reu' => 're',
		'rou' => 'ro',
		'rsa' => 'za',
		'rus' => 'ru',
		'rwa' => 'rw',
		'sam' => 'ws',
		'sco' => '_Scotland',
		'sdn' => 'sd',
		'sen' => 'sn',
		'sey' => 'sc',
		'sin' => 'sg',
		'skn' => 'kn',
		'sle' => 'sl',
		'slv' => 'sv',
		'smr' => 'sm',
		'sol' => 'sb',
		'som' => 'so',
		'srb' => 'rs',
		'sri' => 'lk',
		'ssd' => 'ss',
		'stp' => 'st',
		'sui' => 'ch',
		'sur' => 'sr',
		'svk' => 'sk',
		'svn' => 'si',
		'swe' => 'se',
		'swz' => 'sz',
		'syr' => 'sy',
		'tah' => 'pf',
		'tan' => 'tz',
		'tca' => 'tc',
		'tga' => 'to',
		'tha' => 'th',
		'tjk' => 'tj',
		'tkm' => 'tm',
		'tls' => 'tp',
		'tog' => 'tg',
		'tpe' => 'tw',
		'tri' => 'tt',
		'tun' => 'tn',
		'tur' => 'tr',
		'tuv' => 'tv',
		'uae' => 'ae',
		'uga' => 'ug',
		'ukr' => 'ua',
		'uru' => 'uy',
		'usa' => 'us',
		'uzb' => 'uz',
		'van' => 'vu',
		'vat' => 'va',
		'ven' => 've',
		'vgb' => 'vg',
		'vie' => 'vn',
		'vin' => 'vc',
		'vir' => 'vi',
		'wal' => '_Wales',
		'yem' => 'ye',
		'zam' => 'zm',
		'zim' => 'zw',
	];

	/**
	 * SportsPress sport preset (`sportspress_sport` option = preset file name) => where its data goes.
	 *
	 * `sl` = this importer, with the SL sport slug (`Sports_Leagues_Config::get_sports_available()`); `fl` = Football
	 * Leagues' importer; `individual` = player-vs-player presets SL has no model for (skipped).
	 *
	 * @var array preset => [route, SL sport slug]
	 */
	const SPORTS = [
		'ice-hockey'   => [ 'sl', 'ice_hockey' ],
		'basketball'   => [ 'sl', 'basketball' ],
		'handball'     => [ 'sl', 'handball' ],
		'football'     => [ 'sl', 'football' ],
		'rugby-union'  => [ 'sl', 'rugby' ],
		'rugby-league' => [ 'sl', 'rugby' ],
		'baseball'     => [ 'sl', 'baseball' ],
		'softball'     => [ 'sl', 'baseball' ],
		'footy'        => [ 'sl', 'aussie_rules' ],
		'water-polo'   => [ 'sl', 'water_polo' ],
		'volleyball'   => [ 'sl', 'volleyball' ],
		'netball'      => [ 'sl', 'netball' ],
		'floorball'    => [ 'sl', 'floorball' ],
		'lacrosse'     => [ 'sl', 'lacrosse' ],
		'cricket'      => [ 'sl', 'cricket' ],
		'custom'       => [ 'sl', 'other' ],
		'soccer'       => [ 'fl', '' ],
		'futsal'       => [ 'fl', '' ],
		'squash'       => [ 'individual', '' ],
		'table-tennis' => [ 'individual', '' ],
		'tennis'       => [ 'individual', '' ],
		'darts'        => [ 'individual', '' ],
		'golf'         => [ 'individual', '' ],
		'snooker'      => [ 'individual', '' ],
		'csgo'         => [ 'sl', 'cs' ],
		'dota2'        => [ 'sl', 'dota2' ],
		'lol'          => [ 'sl', 'lol' ],
	];

	/**
	 * SL country code for a SportsPress country code.
	 *
	 * @param string $sp_code SportsPress three-letter code.
	 *
	 * @return string SL code, '' when there is none.
	 */
	public static function country( string $sp_code ): string {
		return self::COUNTRIES[ strtolower( trim( $sp_code ) ) ] ?? '';
	}

	/**
	 * Route + SL sport slug of a SportsPress preset.
	 *
	 * @param string $preset Preset slug (`ice-hockey`).
	 *
	 * @return array {route: sl|fl|individual, sport: string} - an unknown preset goes to SL as `other`.
	 */
	public static function sport( string $preset ): array {
		$row = self::SPORTS[ $preset ] ?? [ 'sl', 'other' ];

		return [
			'route' => $row[0],
			'sport' => $row[1],
		];
	}

	/**
	 * Preset a site's config most likely came from, when the `sportspress_sport` option is gone (SportsPress's
	 * uninstall deletes it). Read from the result slugs, which SportsPress makes from the preset's result names
	 * (`sp_get_eos_safe_slug()`: `1st` => `first`) and sites rarely rename. First match wins.
	 *
	 * Ice hockey and floorball ship the same results; handball and soccer too (told apart by the points column).
	 *
	 * @param array  $result_slugs   `sp_result` slugs.
	 * @param string $primary        Primary result slug.
	 * @param float  $win_points     Points per win in the site's points column, 0 when there is none.
	 *
	 * @return string Preset slug, '' when nothing matches.
	 */
	public static function fingerprint( array $result_slugs, string $primary, float $win_points ): string {
		$has = fn( string ...$slugs ) => ! array_diff( $slugs, $result_slugs );

		if ( $has( 'r', 'h', 'e' ) ) {
			return 'baseball';
		}

		if ( $has( 'behinds' ) ) {
			return 'footy';
		}

		if ( $has( 'tries' ) ) {
			return 'rugby-union';
		}

		if ( $has( 'td' ) ) {
			return 'football';
		}

		if ( $has( 'firsthalf', 'secondhalf' ) ) {
			return 2.0 === $win_points ? 'handball' : 'soccer';
		}

		if ( 'goals' === $primary && $has( 'first', 'second', 'third' ) && ! $has( 'fourth' ) ) {
			return 'ice-hockey';
		}

		if ( 'points' === $primary && $has( 'one', 'two', 'three', 'four' ) ) {
			return 'basketball';
		}

		return '';
	}
}
