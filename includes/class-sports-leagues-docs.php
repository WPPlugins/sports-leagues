<?php
/**
 * Customer docs links - the one place every admin help link takes its URL from.
 *
 * Core and Premium ask for a page by key ( `Sports_Leagues_Docs::url( 'layout-builder' )` ), so a
 * moved or renamed doc is one line in PAGES. Topics with no anwp.pro doc yet still point at their
 * old knowledge-base article: each one 301s to its doc once the docs plan writes it
 * ( .docs/plans/2026-10-sl-docs-seo ), and its row here then moves to the doc path.
 *
 * @package Sports_Leagues
 * @since   0.15.0
 */

defined( 'ABSPATH' ) || exit;

class Sports_Leagues_Docs {

	/**
	 * Docs root on anwp.pro. A relative path in PAGES is appended to it.
	 *
	 * @var string
	 */
	const BASE = 'https://anwp.pro/docs/sports-leagues/';

	/**
	 * The old knowledge base, for topics that have no doc yet.
	 *
	 * @var string
	 */
	const KB = 'https://support.anwp.pro/knowledge-bases/6/articles/';

	/**
	 * Page key => path under BASE, or a full URL.
	 *
	 * @var string[]
	 */
	const PAGES = [
		'root'                   => '',

		// Core.
		'seasons-leagues'        => '2-core-concepts/seasons-leagues/',
		'shortcode-builder'      => '3-display-shortcodes/shortcode-builder/',
		'games'                  => '3-display-shortcodes/games/',
		'players-stats'          => '3-display-shortcodes/players-stats/',
		'roster'                 => '3-display-shortcodes/roster/',
		'standing'               => '3-display-shortcodes/standing/',
		'teams'                  => '3-display-shortcodes/teams/',
		'tournament-header'      => '3-display-shortcodes/tournament-header/',
		'tournament-list'        => '3-display-shortcodes/tournament-list/',
		'game-events'            => '4-core-features/game-events/',
		'import-export'          => '5-data-management/import-export-tool/',
		'sportspress-import'     => '5-data-management/', // No SportsPress import doc yet.

		// Premium.
		'advanced-buttons'       => '6-premium-features/advanced-buttons/',
		'ai-writer'              => '6-premium-features/ai-writer/',
		'api-import'             => '6-premium-features/api-import/',
		'entity-links'           => '6-premium-features/entity-links/',
		'layout-builder'         => '6-premium-features/layout-builder/',
		'results-matrix'         => '6-premium-features/results-matrix/',
		'standing-advanced'      => '6-premium-features/standing-table-advanced-features/',
		'calendar-slider'        => '6-premium-features/premium-shortcodes/calendar-slider-shortcode/',
		'entity-posts'           => '6-premium-features/premium-shortcodes/entity-posts-shortcode/',
		'game-shortcode'         => '6-premium-features/premium-shortcodes/game-shortcode/',
		'gameday-slides'         => '6-premium-features/premium-shortcodes/gameday-slides-shortcode/',
		'games-h2h'              => '6-premium-features/premium-shortcodes/games-head-to-head-shortcode/',
		'games-scoreboard'       => '6-premium-features/premium-shortcodes/games-scoreboard-shortcode/',
		'officials'              => '6-premium-features/premium-shortcodes/officials-shortcode/',
		'player-stats-panel'     => '6-premium-features/premium-shortcodes/player-stats-panel-shortcode/',
		'players-stats-advanced' => '6-premium-features/premium-shortcodes/advanced-player-statistics-shortcode/',
		'players-stats-custom'   => '6-premium-features/premium-shortcodes/custom-player-statistics-shortcode/',
		'search'                 => '6-premium-features/premium-shortcodes/search-shortcode/',
		'teams-stats'            => '6-premium-features/premium-shortcodes/team-statistics-shortcode/',
		'tournament-list-mini'   => '6-premium-features/premium-shortcodes/tournament-list-mini-shortcode/',

		// No doc yet - the knowledge-base article.
		'widget-birthdays'       => self::KB . '605-birthdays-widget',
		'widget-games'           => self::KB . '101-games-widget',
		'widget-next-game'       => self::KB . '92-next-game-widget',
		'widget-player'          => self::KB . '105-player-widget',
		'widget-players-stats'   => self::KB . '608-players-stats-widget',
		'widget-standing'        => self::KB . '91-standing-table-widget',
		'widget-teams'           => self::KB . '93-teams-widget',
		'widget-calendar'        => self::KB . '171-calendar-widget',
		'widget-gamedays'        => self::KB . '172-gameday-slides-widget',
		'widget-next-game-pro'   => self::KB . '170-next-game-widget',
		'game-commentary'        => self::KB . '217-commentary-play-by-play-block',
		'game-formation'         => self::KB . '207-teams-formation',
		'game-rating'            => self::KB . '1164-players-game-rating',
		'game-scoreboard'        => self::KB . '214-game-scoreboard-with-image-background',
		'premium-first-steps'    => self::KB . '637-first-steps-after-installing-premium-addon',
	];

	/**
	 * URL of a docs page.
	 *
	 * @param string $page   Key in PAGES. An unknown key returns the docs root.
	 * @param string $anchor Optional heading id on that page, without the `#`.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public static function url( string $page, string $anchor = '' ): string {

		$path = self::PAGES[ $page ] ?? '';
		$url  = str_starts_with( $path, 'https://' ) ? $path : self::BASE . $path;

		return '' === $anchor ? $url : $url . '#' . $anchor;
	}
}
