<?php
/**
 * Standing table data for the classic standing templates ( full, mini, the tournament page ).
 *
 * One grid for free and Premium ( 0.15.0 step 7.5, boards 24 / 25 ): LB2's standings grid with FL's auto-fit
 * contract. prepare() reads the core table; build() shapes any column set ( Premium's advanced mode feeds its own )
 * into what `standing/standing-grid.php` prints:
 *   - pins: the stored `pin` flags of the column list ( 5.4d-1 ), else Played + the first ranking rule
 *     ( render fallback for lists saved before 0.15 ), else the first column ( FL R13 );
 *   - empty: columns with 0 or nothing in every row ( `data-sl-empty`, dropped first by the fit );
 *   - built-in short labels when no abbreviation is saved ( board 24 Q2 );
 *   - place colours as the bar on the place cell only ( board 24 Q4 ), the notes' %colour% lines as legend dots;
 *   - rows whose team doesn't resolve ( trashed, deleted ) are skipped ( the mini printed PHP warnings for them,
 *     board 25 ); an unpublished team keeps its row without a link ( 7.5c owner pick ).
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Sports_Leagues_Standing_Table {

	/**
	 * Place colour names the palette knows ( scss/core/public/lb2/_game-standings.scss ).
	 */
	const ZONE_NAMES = [ 'primary', 'secondary', 'success', 'warning', 'danger', 'info' ];

	/**
	 * Built-in short labels, used when no abbreviation is saved ( board 24 Q2 ). Today the raw key printed.
	 *
	 * @return string[] Column slug => label.
	 */
	public static function get_builtin_labels(): array {
		return [
			'played'   => _x( 'P', 'standing column: played', 'sports-leagues' ),
			'all_win'  => _x( 'W', 'standing column: wins', 'sports-leagues' ),
			'ft_win'   => _x( 'FTW', 'standing column: wins in full time', 'sports-leagues' ),
			'ov_win'   => _x( 'OTW', 'standing column: overtime wins', 'sports-leagues' ),
			'pen_win'  => _x( 'SOW', 'standing column: shootout wins', 'sports-leagues' ),
			'draw'     => _x( 'D', 'standing column: draws', 'sports-leagues' ),
			'all_loss' => _x( 'L', 'standing column: losses', 'sports-leagues' ),
			'ft_loss'  => _x( 'FTL', 'standing column: losses in full time', 'sports-leagues' ),
			'ov_loss'  => _x( 'OTL', 'standing column: overtime losses', 'sports-leagues' ),
			'pen_loss' => _x( 'SOL', 'standing column: shootout losses', 'sports-leagues' ),
			'sf'       => _x( 'SF', 'standing column: scores for', 'sports-leagues' ),
			'sa'       => _x( 'SA', 'standing column: scores against', 'sports-leagues' ),
			'sd'       => _x( 'SD', 'standing column: score difference', 'sports-leagues' ),
			'ratio'    => _x( 'PCT', 'standing column: win percentage', 'sports-leagues' ),
			'bpts'     => _x( 'BP', 'standing column: bonus points', 'sports-leagues' ),
			'pts'      => _x( 'Pts', 'standing column: points', 'sports-leagues' ),
		];
	}

	/**
	 * A column's head label: the saved abbreviation, else the built-in short label of its key ( board 24 Q2 ), else
	 * the fallback. An abbreviation equal to the key counts as none saved ( the Sport Setup editor reads it so too ).
	 *
	 * @param string $key      Built-in column key ( played, all_win, ... ); '' for a column without one.
	 * @param string $abbr     Saved abbreviation.
	 * @param string $fallback Label when neither exists ( the key for core columns, the name for Premium ones ).
	 *
	 * @return string
	 */
	public static function get_label( string $key, string $abbr, string $fallback ): string {

		$abbr = trim( $abbr );

		if ( '' !== $abbr && $abbr !== $key ) {
			return $abbr;
		}

		return self::get_builtin_labels()[ $key ] ?? $fallback;
	}

	/**
	 * Head cells of the core columns: the saved abbreviation, else the built-in label, else the key.
	 *
	 * @param string[] $columns Column slugs in table order.
	 *
	 * @return array[] Each { abbr, name }.
	 */
	public static function get_core_heads( array $columns ): array {

		$config = sports_leagues()->config->get_standing_config();
		$heads  = [];

		foreach ( $columns as $slug ) {
			$heads[] = [
				'abbr' => self::get_label( $slug, (string) ( $config[ $slug ]['abbr'] ?? '' ), $slug ),
				'name' => (string) ( $config[ $slug ]['name'] ?? '' ),
			];
		}

		return $heads;
	}

	/**
	 * Pinned column slugs of a standing's list: the stored `pin` flags, else Played + the first ranking rule.
	 *
	 * @param int    $standing_id Standing ID.
	 * @param string $layout      '' ( full ) or 'mini'.
	 *
	 * @return string[]
	 */
	public static function get_pinned_slugs( int $standing_id, string $layout ): array {

		$standing = sports_leagues()->standing;
		$list     = json_decode( $standing->get_rules_meta( $standing_id, 'mini' === $layout ? '_sl_columns_mini_order' : '_sl_columns_order' ), true );
		$has_pins = false;
		$pinned   = [];

		foreach ( is_array( $list ) ? $list : [] as $entry ) {
			if ( is_array( $entry ) && array_key_exists( 'pin', $entry ) ) {
				$has_pins = true;

				if ( Sports_Leagues::string_to_bool( $entry['pin'] ) ) {
					$pinned[] = (string) ( $entry['slug'] ?? '' );
				}
			}
		}

		if ( $has_pins ) {
			return $pinned;
		}

		$ranking = array_values( array_filter( explode( ',', $standing->get_rules_meta( $standing_id, '_sl_ranking_rules_current' ) ) ) );

		if ( ! $ranking ) {
			$ranking = $standing->get_rules_settings()['ranking'];
		}

		return [ 'played', (string) ( $ranking[0] ?? 'pts' ) ];
	}

	/**
	 * 1-based indexes of the pinned columns; no pinned column in the list pins the first one ( FL R13 ).
	 *
	 * @param string[] $columns Column slugs ( or ids ) in table order.
	 * @param string[] $pinned  Pinned slugs.
	 *
	 * @return int[]
	 */
	public static function get_pin_indexes( array $columns, array $pinned ): array {

		$pins = [];

		foreach ( array_values( $columns ) as $index => $slug ) {
			if ( in_array( (string) $slug, $pinned, true ) ) {
				$pins[] = $index + 1;
			}
		}

		return ( ! $pins && $columns ) ? [ 1 ] : $pins;
	}

	/**
	 * 1-based indexes of the columns with 0 or nothing in every row.
	 *
	 * @param array[] $rows Each row's cells ( strings, table order ).
	 *
	 * @return int[]
	 */
	public static function get_empty_columns( array $rows ): array {

		if ( ! $rows ) {
			return [];
		}

		$count = max( array_map( 'count', $rows ) );
		$empty = [];

		for ( $index = 0; $index < $count; $index++ ) {
			$filled = false;

			foreach ( $rows as $cells ) {
				$value = trim( (string) ( $cells[ $index ] ?? '' ) );

				if ( '' !== $value && ( ! is_numeric( $value ) || 0.0 !== (float) $value ) ) {
					$filled = true;
					break;
				}
			}

			if ( ! $filled ) {
				$empty[] = $index + 1;
			}
		}

		return $empty;
	}

	/**
	 * A stored colour, kept only when the palette knows the name or it is a valid #hex.
	 *
	 * @param string $value Stored value.
	 *
	 * @return string
	 */
	public static function sanitize_zone( string $value ): string {

		$value = strtolower( trim( $value ) );

		if ( str_starts_with( $value, '#' ) ) {
			return (string) sanitize_hex_color( $value );
		}

		return in_array( $value, self::ZONE_NAMES, true ) ? $value : '';
	}

	/**
	 * Place-cell attributes for a row's colour: the team's own colour wins over the place ( today's order ). In a
	 * conference / division table the place inside it comes before the place in the whole table ( LB2's order ).
	 *
	 * @param array $colors      Decoded `_sl_table_colors` ( p<place> / t<team id> => name or #hex ).
	 * @param int   $place       Place.
	 * @param int   $team_id     Team ID.
	 * @param int   $group_place Place inside the row's conference / division ( 0 = none ).
	 *
	 * @return array { class, style } - both '' without a colour.
	 */
	public static function get_zone_attrs( array $colors, int $place, int $team_id, int $group_place = 0 ): array {

		$keys = $group_place ? [ 't' . $team_id, 'p' . $group_place, 'p' . $place ] : [ 't' . $team_id, 'p' . $place ];

		foreach ( $keys as $key ) {
			$zone = self::sanitize_zone( is_string( $colors[ $key ] ?? null ) ? $colors[ $key ] : '' );

			if ( '' === $zone ) {
				continue;
			}

			return str_starts_with( $zone, '#' )
				? [
					'class' => 'anwp-sl-lb__zone',
					'style' => '--anwp-sl-lb-zone: ' . $zone,
				]
				: [
					'class' => 'anwp-sl-lb__zone anwp-sl-lb__zone--' . $zone,
					'style' => '',
				];
		}

		return [
			'class' => '',
			'style' => '',
		];
	}

	/**
	 * The notes, split: each line with a %colour% token ( a palette name or a #hex, FL's prepare_table_notes_bar() )
	 * becomes a legend item, the other lines stay text.
	 *
	 * @param string $notes Stored `_sl_table_notes`.
	 *
	 * @return array { zones: [ { zone, class, style, text } ], text: string[] } - zone = the sanitized colour; text is
	 *               raw, print it through wp_kses_post().
	 */
	public static function get_notes( string $notes ): array {

		$output = [
			'zones' => [],
			'text'  => [],
		];

		foreach ( preg_split( '/\R/', $notes ) as $line ) {
			$line = trim( $line );

			if ( '' === $line ) {
				continue;
			}

			if ( preg_match( '/%(#[0-9a-f]{3}(?:[0-9a-f]{3})?|[a-z]+)%/i', $line, $match ) ) {
				$zone = self::sanitize_zone( $match[1] );

				if ( '' !== $zone ) {
					$is_hex = str_starts_with( $zone, '#' );

					$output['zones'][] = [
						'zone'  => $zone,
						'class' => $is_hex ? '' : 'anwp-sl-lb__zone--' . $zone,
						'style' => $is_hex ? '--anwp-sl-lb-zone: ' . $zone : '',
						'text'  => trim( str_replace( $match[0], '', $line ) ),
					];

					continue;
				}
			}

			$output['text'][] = $line;
		}

		return $output;
	}

	/**
	 * Last 5 results per team in the standing's stage + group, oldest first ( LB2 chips ).
	 *
	 * @param int[] $team_ids    Team IDs.
	 * @param int   $standing_id Standing ID.
	 *
	 * @return array Team ID => [ { res ( w | d | l ), label, game_id } ].
	 */
	public static function get_forms( array $team_ids, int $standing_id ): array {

		$team_ids = array_values( array_filter( array_map( 'absint', $team_ids ) ) );

		if ( ! $team_ids ) {
			return [];
		}

		$letters = [
			'w' => Sports_Leagues_Config::get_value( 'team_series_w', 'w' ),
			'd' => Sports_Leagues_Config::get_value( 'team_series_d', 'd' ),
			'l' => Sports_Leagues_Config::get_value( 'team_series_l', 'l' ),
		];

		$games = sports_leagues()->game->get_games_extended(
			[
				'filter_by_team' => $team_ids,
				'finished'       => 1,
				'sort_by_date'   => 'desc',
				'group_id'       => get_post_meta( $standing_id, '_sl_group_id', true ),
				'stage_id'       => get_post_meta( $standing_id, '_sl_stage_id', true ),
			]
		);

		$output = [];

		foreach ( $games as $game ) {
			foreach ( [ 'home', 'away' ] as $side ) {
				$team_id = absint( $game->{$side . '_team'} );
				$outcome = (string) $game->{$side . '_outcome'};

				if ( '' === $outcome || ! in_array( $team_id, $team_ids, true ) || count( $output[ $team_id ] ?? [] ) >= 5 ) {
					continue;
				}

				$res = 'draw' === $outcome ? 'd' : ( str_contains( $outcome, 'loss' ) ? 'l' : 'w' );

				$output[ $team_id ][] = [
					'res'     => $res,
					'label'   => $letters[ $res ],
					'game_id' => absint( $game->game_id ),
				];
			}
		}

		return array_map( 'array_reverse', $output );
	}

	/**
	 * Phone short name: the abbreviation, else the title; an abbreviation over 14 characters gives way to the
	 * team code when one is saved ( board 25 Q1, as the list card ).
	 *
	 * @param object $team get_team_by_id() output.
	 *
	 * @return string
	 */
	public static function get_short_name( $team ): string {

		$abbr = (string) ( $team->abbr ?? '' );
		$code = (string) ( $team->code ?? '' );

		if ( '' === $abbr ) {
			return (string) $team->title;
		}

		return ( mb_strlen( $abbr ) > 14 && '' !== $code && mb_strlen( $code ) < mb_strlen( $abbr ) ) ? $code : $abbr;
	}

	/**
	 * A team the teams list leaves out ( it loads `publish` + `sl-hidden` only ) but that still exists:
	 * the same fields as get_team_by_id(), no link. Trashed and missing teams return null.
	 *
	 * @param int $team_id Team ID.
	 *
	 * @return object|null
	 * @since 0.15.0
	 */
	private static function get_unlisted_team( int $team_id ) {

		$post = get_post( $team_id );

		if ( ! $post || 'sl_team' !== $post->post_type || in_array( $post->post_status, [ 'trash', 'auto-draft' ], true ) ) {
			return null;
		}

		$logo_id = absint( get_post_meta( $team_id, '_thumbnail_id', true ) );

		return (object) [
			'id'    => $team_id,
			'title' => $post->post_title,
			'logo'  => $logo_id ? (string) wp_get_attachment_url( $logo_id ) : '',
			'link'  => '',
			'abbr'  => (string) get_post_meta( $team_id, '_sl_abbr', true ),
			'code'  => (string) get_post_meta( $team_id, '_sl_code', true ),
		];
	}

	/**
	 * The id of a standing's grid box ( the full-screen link and the conference switcher target it ).
	 *
	 * @param int    $standing_id Standing ID.
	 * @param string $layout      '' ( full ) or 'mini'.
	 *
	 * @return string
	 */
	public static function get_wrapper_id( int $standing_id, string $layout ): string {
		return ( 'mini' === $layout ? 'anwp-sl-standing-mini-' : 'anwp-modaal-standing-' ) . $standing_id;
	}

	/**
	 * A standing's table, shaped for the grid: the core table, or the column set a filter supplies. Null = nothing
	 * to print.
	 *
	 * @param int    $standing_id Standing ID.
	 * @param string $layout      '' ( full ) or 'mini'.
	 * @param object $data        Template args ( partial, exclude_ids, team_name; a filter may read more ).
	 *
	 * @return array|null See build().
	 */
	public static function prepare( int $standing_id, string $layout, $data ): ?array {

		/**
		 * Print another column set in the standing grid ( Premium's advanced mode ). Return null to keep the
		 * core table, or the build() args to print instead: heads, pins, rows, optional groups ( see build() ).
		 * Apply `partial` and `exclude_ids` yourself when the rows need them before grouping.
		 *
		 * @param array|null $source      Null.
		 * @param int        $standing_id Standing ID.
		 * @param string     $layout      '' ( full ) or 'mini'.
		 * @param object     $data        Template args.
		 *
		 * @since 0.15.0
		 */
		$source = apply_filters( 'sports-leagues/tmpl-standing/columns', null, $standing_id, $layout, $data );

		if ( is_array( $source ) ) {
			return self::build(
				array_merge(
					$source,
					[
						'standing_id' => $standing_id,
						'layout'      => $layout,
						'exclude_ids' => (string) ( $data->exclude_ids ?? '' ),
						'team_name'   => (string) ( $data->team_name ?? '' ),
					]
				)
			);
		}

		$table = json_decode( (string) get_post_meta( $standing_id, '_sl_table_main', true ) );

		if ( ! is_array( $table ) ) {
			return null;
		}

		/** This filter is documented in sports-leagues/includes/class-sports-leagues-standing.php ( change_columns_order ) */
		$columns = array_values( array_map( 'strval', (array) apply_filters( 'sports-leagues/tmpl-standing/columns_order', Sports_Leagues_Standing::get_default_columns(), $standing_id, $layout ) ) );

		if ( ! empty( $data->partial ) ) {
			$table = sports_leagues()->standing->get_standing_partial_data( $table, $data->partial );
		}

		$rows = [];

		foreach ( $table as $row ) {
			if ( ! is_object( $row ) || empty( $row->team_id ) ) {
				continue;
			}

			$cells = [];

			foreach ( $columns as $slug ) {
				$cells[] = is_scalar( $row->{$slug} ?? null ) ? (string) $row->{$slug} : '';
			}

			$rows[] = [
				'team_id' => absint( $row->team_id ),
				'place'   => absint( $row->place ?? 0 ),
				'cells'   => $cells,
			];
		}

		return self::build(
			[
				'standing_id' => $standing_id,
				'layout'      => $layout,
				'heads'       => self::get_core_heads( $columns ),
				'pins'        => self::get_pin_indexes( $columns, self::get_pinned_slugs( $standing_id, $layout ) ),
				'rows'        => $rows,
				'exclude_ids' => (string) ( $data->exclude_ids ?? '' ),
				'team_name'   => (string) ( $data->team_name ?? '' ),
			]
		);
	}

	/**
	 * Shape a standing's rows for `standing/standing-grid.php` ( any column set ).
	 *
	 * @param array $args {
	 *     standing_id, layout ( '' | 'mini' ), heads [ { abbr, name } ], pins ( 1-based indexes ),
	 *     rows [ { team_id, place, cells: string[], group ( key, optional ), group_place ( optional ) } ] in table
	 *     order, exclude_ids ( comma list ), team_name ( mini: 'abbr' prints the abbreviation ),
	 *     groups ( optional ) [ { key, heading, label } ] in print order - conference / division tables: a row
	 *     prints in its group's table with its group place; a row in no listed group isn't printed.
	 * }
	 *
	 * @return array { id, layout, heads, pins, empty, rows, groups: [ { heading, label, rows } ] ( one unlabelled
	 *               group without `groups` ), show_form, notes: get_notes() }
	 */
	public static function build( array $args ): array {

		$standing_id = absint( $args['standing_id'] ?? 0 );
		$layout      = 'mini' === ( $args['layout'] ?? '' ) ? 'mini' : '';
		$exclude     = array_filter( array_map( 'absint', explode( ',', (string) ( $args['exclude_ids'] ?? '' ) ) ) );
		$colors      = json_decode( (string) get_post_meta( $standing_id, '_sl_table_colors', true ), true );
		$colors      = is_array( $colors ) ? $colors : [];
		$show_form   = 'mini' !== $layout && 'no' !== Sports_Leagues_Customizer::get_value( 'standing', 'show_team_series' );
		$use_abbr    = 'mini' === $layout && 'abbr' === ( $args['team_name'] ?? '' );
		$group_keys  = [];
		$rows        = [];

		foreach ( (array) ( $args['groups'] ?? [] ) as $group ) {
			if ( is_array( $group ) && '' !== (string) ( $group['key'] ?? '' ) ) {
				$group_keys[] = (string) $group['key'];
			}
		}

		foreach ( (array) ( $args['rows'] ?? [] ) as $row ) {
			$team_id   = absint( $row['team_id'] ?? 0 );
			$group_key = (string) ( $row['group'] ?? '' );

			if ( ! $team_id || in_array( $team_id, $exclude, true ) || ( $group_keys && ! in_array( $group_key, $group_keys, true ) ) ) {
				continue;
			}

			$team = sports_leagues()->team->get_team_by_id( $team_id );

			// An unpublished team ( draft, pending, private ) keeps its row, name and crest without a link.
			if ( ! is_object( $team ) ) {
				$team = self::get_unlisted_team( $team_id );
			}

			// A team that no longer resolves ( deleted, trashed ): skip the row ( the mini printed warnings ).
			if ( ! is_object( $team ) ) {
				continue;
			}

			$place       = absint( $row['place'] ?? 0 );
			$group_place = $group_keys ? absint( $row['group_place'] ?? 0 ) : 0;

			$rows[] = [
				'team_id' => $team_id,
				'place'   => $place,
				'pos'     => $group_place ? $group_place : $place,
				'group'   => $group_key,
				'title'   => ( $use_abbr && $team->abbr ) ? (string) $team->abbr : (string) $team->title,
				'short'   => self::get_short_name( $team ),
				'logo'    => (string) $team->logo,
				'link'    => (string) $team->link,
				'zone'    => self::get_zone_attrs( $colors, $place, $team_id, $group_place ),
				'cells'   => array_values( array_map( 'strval', (array) ( $row['cells'] ?? [] ) ) ),
				'form'    => [],
			];
		}

		if ( $show_form && $rows ) {
			$forms = self::get_forms( wp_list_pluck( $rows, 'team_id' ), $standing_id );

			foreach ( $rows as $index => $row ) {
				$rows[ $index ]['form'] = $forms[ $row['team_id'] ] ?? [];
			}
		}

		$groups = [];

		if ( $group_keys ) {
			foreach ( (array) $args['groups'] as $group ) {
				$group_rows = array_values(
					array_filter(
						$rows,
						static function ( array $row ) use ( $group ): bool {
							return (string) ( $group['key'] ?? '' ) === $row['group'];
						}
					)
				);

				if ( $group_rows ) {
					$groups[] = [
						'heading' => (string) ( $group['heading'] ?? '' ),
						'label'   => (string) ( $group['label'] ?? '' ),
						'rows'    => $group_rows,
					];
				}
			}
		} elseif ( $rows ) {
			$groups[] = [
				'heading' => '',
				'label'   => '',
				'rows'    => $rows,
			];
		}

		return [
			'id'        => $standing_id,
			'layout'    => $layout,
			'heads'     => array_values( (array) ( $args['heads'] ?? [] ) ),
			'pins'      => array_values( array_map( 'absint', (array) ( $args['pins'] ?? [] ) ) ),
			'empty'     => self::get_empty_columns( wp_list_pluck( $rows, 'cells' ) ),
			'rows'      => $rows,
			'groups'    => $groups,
			'show_form' => $show_form && (bool) array_filter( wp_list_pluck( $rows, 'form' ) ),
			'notes'     => self::get_notes( (string) get_post_meta( $standing_id, '_sl_table_notes', true ) ),
		];
	}
}
