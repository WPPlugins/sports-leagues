<?php
/**
 * Tournament header data ( board 23, 0.15.0 step 7.9a ).
 *
 * Builds what `templates/tournament/tournament-band.php` prints: the LB2 tournament band, free cut ( logo, title,
 * meta line, season switch, stage links - no facts line, season path or Champion / Now, board 23 Q1 ). Premium's
 * Layout Builder 2 Tournament Header reads the meta line and the season switch from here
 * ( Sports_Leagues_Premium_LB_Tournament delegates ), so free and Premium bands agree.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sports_Leagues_Tournament_Header class.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Tournament_Header {

	/**
	 * Band data for the classic tournament page ( root or stage URL ).
	 *
	 * @param int  $post_id       Root or stage post ID ( the page's post ).
	 * @param bool $show_selector Print the season switch ( Customizer › Tournament › season selector ).
	 *
	 * @return array Data for templates/tournament/tournament-band.php ( [] when no root tournament resolves ).
	 */
	public static function get_data( int $post_id, bool $show_selector = true ): array {

		$root_id = self::get_root_id( $post_id );
		$root    = $root_id ? get_post( $root_id ) : null;

		if ( ! $root instanceof WP_Post ) {
			return [];
		}

		$stage_id = $root_id !== $post_id ? $post_id : 0;
		$title    = (string) $root->post_title;
		$logo_id  = absint( get_post_thumbnail_id( $root_id ) );
		$logo     = $logo_id ? wp_get_attachment_image_url( $logo_id, 'medium' ) : '';
		$seasons  = $show_selector ? self::get_seasons( $root_id ) : [];
		$current  = array_values( wp_list_filter( $seasons, [ 'current' => true ] ) );

		$data = [
			'tournament_id' => $root_id,
			'stage_id'      => $stage_id,
			'title'         => $title,
			'name_h1'       => Sports_Leagues_Team_Header::is_name_h1(),
			'logo'          => $logo ? (string) $logo : '',
			'subtitle'      => self::get_meta_line( $title, self::get_meta_parts( $root_id ) ),
			'seasons'       => $seasons,
			'season'        => $current[0]['label'] ?? '',
			'stages'        => self::get_stage_links( $root_id, $stage_id ),
			'labels'        => [
				'season' => __( 'Season', 'sports-leagues' ),
				'stages' => __( 'Stages', 'sports-leagues' ),
			],
		];

		/**
		 * Filters the classic tournament band data before it prints.
		 *
		 * @since 0.15.0
		 *
		 * @param array $data    Band data.
		 * @param int   $post_id Root or stage post ID.
		 */
		return (array) apply_filters( 'sports-leagues/tmpl-tournament/header_data', $data, $post_id );
	}

	/**
	 * The root tournament of a root or stage post ( 0 when it isn't a tournament ).
	 *
	 * @param int $post_id Root or stage post ID.
	 *
	 * @return int
	 */
	public static function get_root_id( int $post_id ): int {

		$post = $post_id ? get_post( $post_id ) : null;

		if ( ! $post instanceof WP_Post || 'sl_tournament' !== $post->post_type ) {
			return 0;
		}

		if ( ! $post->post_parent ) {
			return (int) $post->ID;
		}

		$parent = get_post( $post->post_parent );

		return $parent instanceof WP_Post && 'sl_tournament' === $parent->post_type && ! $parent->post_parent ? (int) $parent->ID : 0;
	}

	/**
	 * The meta line's parts in print order: stored subtitle, league, then the dates ( else the season ).
	 *
	 * @param int $root_id Root tournament ID.
	 *
	 * @return string[]
	 */
	public static function get_meta_parts( int $root_id ): array {

		$subtitle = get_post_meta( $root_id, '_sl_subtitle', true );
		$league   = self::get_first_term_name( $root_id, 'sl_league' );
		$from     = self::read_date( $root_id, '_sl_date_from' );
		$to       = self::read_date( $root_id, '_sl_date_to' );

		if ( '' !== $from && '' !== $to ) {
			$when = Sports_Leagues_Look::format_short_date( $from, 'year' ) . ' – ' . Sports_Leagues_Look::format_short_date( $to, 'year' );
		} else {
			$when = self::get_first_term_name( $root_id, 'sl_season' );
		}

		return [ is_string( $subtitle ) ? trim( $subtitle ) : '', $league, $when ];
	}

	/**
	 * The meta line: parts joined by a middle dot, dropping empty ones, repeats and every part the title already
	 * says ( "NBA" and "2024-2025" under "NBA 2024-2025" - board 23 Q3, free and Premium ).
	 *
	 * @param string   $title Tournament title.
	 * @param string[] $parts Parts in print order.
	 *
	 * @return string
	 */
	public static function get_meta_line( string $title, array $parts ): string {

		$title_lc = mb_strtolower( $title );
		$output   = [];

		foreach ( $parts as $part ) {
			$part = trim( (string) $part );

			if ( '' === $part || in_array( $part, $output, true ) || str_contains( $title_lc, mb_strtolower( $part ) ) ) {
				continue;
			}

			$output[] = $part;
		}

		return implode( ' · ', $output );
	}

	/**
	 * The season switch: the league's tournaments, newest first; a season two of them share ( a cup beside the
	 * league ) reads by the tournament title. Shown only with 2+.
	 *
	 * @param int $root_id Root tournament ID.
	 *
	 * @return array[] Each: { label, url, current ( bool ) } - [] with fewer than 2.
	 */
	public static function get_seasons( int $root_id ): array {

		$items   = [];
		$list    = self::get_league_tournaments( $root_id );
		$repeats = array_count_values( array_column( $list, 'season' ) );

		foreach ( $list as $item ) {
			$items[] = [
				'label'   => '' !== $item['season'] && 1 === $repeats[ $item['season'] ] ? $item['season'] : $item['title'],
				'url'     => $item['permalink'],
				'current' => $item['id'] === $root_id,
			];
		}

		return count( $items ) > 1 ? $items : [];
	}

	/**
	 * The league's public root tournaments, newest first: by season name ( natural, descending - seasons are named
	 * "2024-2025", never ordered by term id ), then start date, then ID. Includes the root itself.
	 *
	 * @param int $root_id Root tournament ID.
	 *
	 * @return array[] Each: { id, title, permalink, season }; [] when the root has no league.
	 */
	public static function get_league_tournaments( int $root_id ): array {

		$league = get_the_terms( $root_id, 'sl_league' );

		if ( ! is_array( $league ) || empty( $league[0] ) ) {
			return [];
		}

		$posts = get_posts(
			[
				'post_type'        => 'sl_tournament',
				'post_parent'      => 0,
				'post_status'      => 'publish',
				'has_password'     => false,
				'numberposts'      => -1,
				'suppress_filters' => true,
				'tax_query'        => [ // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query -- one league's roots, a short list.
					[
						'taxonomy' => 'sl_league',
						'field'    => 'term_id',
						'terms'    => (int) $league[0]->term_id,
					],
				],
			]
		);

		$output = [];

		foreach ( $posts as $post ) {
			$output[] = [
				'id'        => (int) $post->ID,
				'title'     => $post->post_title,
				'permalink' => (string) get_permalink( $post ),
				'season'    => self::get_first_term_name( (int) $post->ID, 'sl_season' ),
				'date_from' => self::read_date( (int) $post->ID, '_sl_date_from' ),
			];
		}

		usort(
			$output,
			static function ( array $a, array $b ): int {
				return strnatcasecmp( $b['season'], $a['season'] ) ?: strcmp( $b['date_from'], $a['date_from'] ) ?: $b['id'] <=> $a['id'];
			}
		);

		foreach ( $output as &$item ) {
			unset( $item['date_from'] );
		}

		unset( $item );

		return $output;
	}

	/**
	 * Stage links for the band's bottom row ( board 23 round 2 ): "All" + each public stage with a title, the
	 * page's own one current. [] with fewer than 2 stages ( the band is then `--nopath` ).
	 *
	 * @param int $root_id  Root tournament ID.
	 * @param int $stage_id The page's stage ( 0 = the root page ).
	 *
	 * @return array[] Each: { title, url, current ( bool ) }.
	 */
	public static function get_stage_links( int $root_id, int $stage_id = 0 ): array {

		$stages = get_posts(
			[
				'post_type'        => 'sl_tournament',
				'post_parent'      => $root_id,
				'post_status'      => 'publish',
				'has_password'     => false,
				'numberposts'      => -1,
				'orderby'          => [
					'menu_order' => 'ASC',
					'ID'         => 'ASC',
				],
				'suppress_filters' => true,
			]
		);

		$stages = array_values( array_filter( $stages, static fn( WP_Post $stage ): bool => '' !== trim( $stage->post_title ) ) );

		if ( count( $stages ) < 2 ) {
			return [];
		}

		$links = [
			[
				'title'   => Sports_Leagues_Text::get_value( 'tournament__tabs__all', __( 'All', 'sports-leagues' ) ),
				'url'     => (string) get_permalink( $root_id ),
				'current' => 0 === $stage_id,
			],
		];

		foreach ( $stages as $stage ) {
			$links[] = [
				'title'   => $stage->post_title,
				'url'     => (string) get_permalink( $stage ),
				'current' => (int) $stage->ID === $stage_id,
			];
		}

		return $links;
	}

	/**
	 * The name of a post's first term in a taxonomy ( '' when none ).
	 *
	 * @param int    $post_id  Post ID.
	 * @param string $taxonomy Taxonomy name.
	 *
	 * @return string
	 */
	private static function get_first_term_name( int $post_id, string $taxonomy ): string {

		$terms = get_the_terms( $post_id, $taxonomy );

		return is_array( $terms ) && isset( $terms[0] ) ? (string) $terms[0]->name : '';
	}

	/**
	 * A stored Y-m-d date ( the meta writer keeps real calendar dates only ).
	 *
	 * @param int    $post_id  Post ID.
	 * @param string $meta_key Meta key.
	 *
	 * @return string Y-m-d or ''.
	 */
	private static function read_date( int $post_id, string $meta_key ): string {

		$value = get_post_meta( $post_id, $meta_key, true );

		return is_string( $value ) && preg_match( '/^\d{4}-\d{2}-\d{2}$/', $value ) ? $value : '';
	}
}
