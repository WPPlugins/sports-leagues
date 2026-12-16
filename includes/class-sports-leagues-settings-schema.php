<?php
/**
 * Sports Leagues :: Settings schema.
 *
 * One description of every setting on the Settings page (boards 12 / 12b, 0.15.0 Phase 5c):
 * nav group -> panel -> section -> field. Ported from FL's AnWPFL_Settings_Schema mechanics;
 * the field list is SL's own.
 *
 * Each field names where its value lives (`store`), so the REST save writes the same option
 * rows and value shapes the old screens wrote:
 *
 *   settings   -> `sports_leagues_settings`          flat key (the former CMB2 Settings page)
 *   premium    -> `sports_leagues_premium_options`   flat key (the former CMB2 Premium page)
 *   text       -> `sports_leagues_text`              flat key (the former CMB2 Text page)
 *   customizer -> `anwp-sl-customizer`               [ section ][ key ] from `path`
 *   permalinks -> `sl_permalink_structure`           JSON, entity from `path` ( 'game', ... )
 *   so_mode    -> `anwp_sl_customizer_mode`          'no' = off, row absent = on
 *   ( other )  -> a store another plugin registers on `sports-leagues/settings/stores`
 *                 ( Premium: `megamenu` -> `anwp_mm_options`, the Mega Menu add-on's row )
 *
 * `pro => true` marks a Premium field: the save drops it on a site without an active licence.
 * Premium adds its panels and fields through the `sports-leagues/settings/schema` filter.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Settings schema provider.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Settings_Schema {

	/**
	 * Field types that hold a value from a fixed list - the save whitelists them.
	 *
	 * @var string[]
	 */
	const CHOICE_TYPES = [ 'select', 'choice', 'image_choice', 'toggle', 'multicheck' ];

	/**
	 * Full schema: panel key => [ group, label, icon, desc, sections => [ [ label, fields ] ] ].
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public static function get(): array {

		$schema = [
			'general'    => self::panel_general(),
			'archives'   => self::panel_archives(),
			'fields'     => self::panel_custom_fields(),
			'appearance' => self::panel_appearance(),
			'game'       => self::panel_game(),
			'standings'  => self::panel_standings(),
			'tournament' => self::panel_tournament(),
			'team'       => self::panel_team(),
			'people'     => self::panel_people(),
			'venue'      => self::panel_venue(),
			'text'       => self::panel_text(),
			'advanced'   => self::panel_advanced(),
		];

		/**
		 * Filters the Settings page schema. Premium merges its panels and fields here.
		 *
		 * @since 0.15.0
		 *
		 * @param array $schema Panel key => panel.
		 */
		$schema = apply_filters( 'sports-leagues/settings/schema', $schema );

		// Without an active licence Premium merges nothing: say what it adds instead.
		if ( ! Sports_Leagues_REST_Settings::can_use_premium() ) {
			$schema = self::add_premium_outline( $schema, function_exists( 'slp_fs' ) ? 'unlicensed' : 'free' );
		}

		return $schema;
	}

	/**
	 * What Premium adds to each panel, for sites where it merges nothing ( free, or Premium
	 * without an active licence ). A static list - no Premium code runs. `sections` = Premium-only
	 * sections ( label, settings count, docs link, the core section it follows ); `fields` = how
	 * many Premium settings join core sections; `text` = the free teaser line.
	 *
	 * Pinned to Premium's real schema by tests/scenarios/features/settings/test-settings-roundtrip-premium.php,
	 * so it fails on drift.
	 *
	 * @since 0.15.0
	 * @return array Panel key => [ sections, fields, text ].
	 */
	public static function get_premium_outline(): array {
		return [
			'general'    => [
				'sections' => [
					[
						'id'    => 'search_engines',
						'label' => __( 'Search engines', 'sports-leagues' ),
						'count' => 1,
						'doc'   => '',
						'after' => 'video',
					],
				],
				'fields'   => 1,
				'text'     => __( 'game times in each visitor’s own timezone, and structured data that lets search engines list games as events', 'sports-leagues' ),
			],
			'game'       => [
				'sections' => [
					[
						'id'    => 'statistics',
						'label' => __( 'Statistics', 'sports-leagues' ),
						'count' => 1,
						'doc'   => '',
						'after' => 'lineups',
					],
					[
						'id'    => 'commentary',
						'label' => __( 'Commentary', 'sports-leagues' ),
						'count' => 2,
						'doc'   => Sports_Leagues_Docs::url( 'game-commentary' ),
						'after' => 'statistics',
					],
					[
						'id'    => 'formation',
						'label' => __( 'Formation', 'sports-leagues' ),
						'count' => 10,
						'doc'   => Sports_Leagues_Docs::url( 'game-formation' ),
						'after' => 'commentary',
					],
				],
				'fields'   => 4,
				'text'     => __( 'the countdown style, a scoreboard background, player photos and ratings in lineups, two-column team statistics, the play-by-play commentary and the lineup drawn on a court', 'sports-leagues' ),
			],
			'standings'  => [
				'sections' => [
					[
						'id'    => 'matrix',
						'label' => __( 'Results matrix', 'sports-leagues' ),
						'count' => 4,
						'doc'   => Sports_Leagues_Docs::url( 'results-matrix' ),
						'after' => 'table',
					],
				],
				'fields'   => 1,
				'text'     => __( 'the first view of standings with conferences and divisions, and the results matrix', 'sports-leagues' ),
			],
			'tournament' => [
				'sections' => [
					[
						'id'    => 'bracket',
						'label' => __( 'Bracket', 'sports-leagues' ),
						'count' => 2,
						'doc'   => '',
						'after' => 'page',
					],
				],
				'fields'   => 0,
				'text'     => __( 'a series total and smaller text in brackets', 'sports-leagues' ),
			],
			'team'       => [
				'sections' => [
					[
						'id'    => 'game_data',
						'label' => __( 'Game data', 'sports-leagues' ),
						'count' => 1,
						'doc'   => '',
						'after' => 'header',
					],
				],
				'fields'   => 1,
				'text'     => __( 'a game calendar in the team header, and team captains who approve game data', 'sports-leagues' ),
			],
			'appearance' => [
				'sections' => [
					[
						'id'    => 'layout_builder',
						'label' => __( 'Layout Builder', 'sports-leagues' ),
						'count' => 6,
						'doc'   => '',
						'after' => 'style',
					],
				],
				'fields'   => 0,
				'text'     => __( 'the block background, border and divider colours of Layout Builder 2 pages, the game header background ( court lines or a photo ) and the live badge colour', 'sports-leagues' ),
			],
			'text'       => [
				'sections' => [],
				'fields'   => 24,
				'text'     => __( 'the texts of live search, head to head, commentary, formation, the results matrix and the Premium stats tables', 'sports-leagues' ),
			],
		];
	}

	/**
	 * Whole panels Premium adds, for an unlicensed site: one locked card each. A free site gets
	 * none of them and no teaser ( L6 owner pick 4 ). A static list - no Premium code runs.
	 *
	 * Pinned to Premium's real panels by tests/scenarios/features/settings/test-settings-roundtrip-premium.php.
	 *
	 * @since 0.15.0
	 * @return array Panel key => [ group, label, icon, desc, count ( its visible settings ) ].
	 */
	public static function get_premium_panels(): array {
		return [
			'live' => [
				'group' => 'site',
				'label' => __( 'Live Scoring', 'sports-leagues' ),
				'icon'  => 'live',
				'desc'  => __( 'Reporting games while they are played, and what visitors see.', 'sports-leagues' ),
				'count' => 5,
			],
		];
	}

	/**
	 * Add what Premium would bring to a schema it merged nothing into.
	 *
	 * `free`: one teaser line per panel ( `teaser` ), no Premium fields or sections.
	 * `unlicensed`: each Premium-only section as a locked card ( `locked`, `count` ) that keeps its
	 * stored values; Premium fields of core sections stay out (board 12b, owner 2026-11-07). Each
	 * whole Premium panel ( get_premium_panels() ) is added with one locked card.
	 *
	 * @since 0.15.0
	 *
	 * @param array  $schema Schema.
	 * @param string $mode   free / unlicensed.
	 *
	 * @return array
	 */
	public static function add_premium_outline( array $schema, string $mode ): array {

		foreach ( self::get_premium_outline() as $panel => $outline ) {
			if ( ! isset( $schema[ $panel ] ) ) {
				continue;
			}

			if ( 'free' === $mode ) {
				$count = (int) $outline['fields'] + array_sum( array_column( $outline['sections'], 'count' ) );

				$schema[ $panel ]['teaser'] = 'text' === $panel
					? sprintf(
						/* translators: 1: number of texts, 2: short list of where they show. */
						_n( 'Premium adds %1$d text here: %2$s.', 'Premium adds %1$d texts here: %2$s.', $count, 'sports-leagues' ),
						$count,
						$outline['text']
					)
					: sprintf(
						/* translators: 1: number of settings, 2: short list of what they control. */
						_n( 'Premium adds %1$d setting here: %2$s.', 'Premium adds %1$d settings here: %2$s.', $count, 'sports-leagues' ),
						$count,
						$outline['text']
					);

				continue;
			}

			foreach ( $outline['sections'] as $section ) {
				$schema = self::insert_section(
					$schema,
					$panel,
					[
						'id'     => $section['id'],
						'label'  => $section['label'],
						'doc'    => $section['doc'],
						'locked' => true,
						'count'  => $section['count'],
						'fields' => [],
					],
					$section['after']
				);
			}
		}

		if ( 'unlicensed' === $mode ) {
			foreach ( self::get_premium_panels() as $panel => $outline ) {
				if ( isset( $schema[ $panel ] ) ) {
					continue;
				}

				$schema[ $panel ] = [
					'group'    => $outline['group'],
					'label'    => $outline['label'],
					'icon'     => $outline['icon'],
					'desc'     => $outline['desc'],
					'sections' => [
						[
							'id'     => $panel,
							'label'  => $outline['label'],
							'doc'    => '',
							'locked' => true,
							'count'  => $outline['count'],
							'fields' => [],
						],
					],
				];
			}
		}

		return $schema;
	}

	/**
	 * Insert a section into a panel after the section with id `$after` ( last when not found ).
	 *
	 * @since 0.15.0
	 *
	 * @param array  $schema  Schema.
	 * @param string $panel   Panel key.
	 * @param array  $section Section ( id, label, fields, ... ).
	 * @param string $after   Id of the section it follows.
	 *
	 * @return array
	 */
	public static function insert_section( array $schema, string $panel, array $section, string $after = '' ): array {

		if ( ! isset( $schema[ $panel ] ) ) {
			return $schema;
		}

		$sections = array_values( (array) ( $schema[ $panel ]['sections'] ?? [] ) );
		$position = count( $sections );

		foreach ( $sections as $index => $existing ) {
			if ( $after && ( $existing['id'] ?? '' ) === $after ) {
				$position = $index + 1;
				break;
			}
		}

		array_splice( $sections, $position, 0, [ $section ] );

		$schema[ $panel ]['sections'] = $sections;

		return $schema;
	}

	/**
	 * Insert fields into a panel's section, after the field with model key `$after` ( last when
	 * not found or empty ).
	 *
	 * @since 0.15.0
	 *
	 * @param array  $schema  Schema.
	 * @param string $panel   Panel key.
	 * @param string $section Section id.
	 * @param array  $fields  Fields.
	 * @param string $after   Model key of the field they follow.
	 *
	 * @return array
	 */
	public static function insert_fields( array $schema, string $panel, string $section, array $fields, string $after = '' ): array {

		foreach ( (array) ( $schema[ $panel ]['sections'] ?? [] ) as $index => $existing ) {
			if ( ( $existing['id'] ?? '' ) !== $section ) {
				continue;
			}

			$current  = array_values( (array) ( $existing['fields'] ?? [] ) );
			$position = count( $current );

			foreach ( $current as $field_index => $field ) {
				if ( $after && ( $field['key'] ?? '' ) === $after ) {
					$position = $field_index + 1;
					break;
				}
			}

			array_splice( $current, $position, 0, $fields );

			$schema[ $panel ]['sections'][ $index ]['fields'] = $current;
			break;
		}

		return $schema;
	}

	/**
	 * The nav groups, in order, with their labels.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public static function get_groups(): array {
		return [
			'site'     => __( 'Site', 'sports-leagues' ),
			'display'  => __( 'Display', 'sports-leagues' ),
			'text'     => __( 'Text', 'sports-leagues' ),
			'advanced' => __( 'Advanced', 'sports-leagues' ),
		];
	}

	/*
	|--------------------------------------------------------------------------
	| Panels
	|--------------------------------------------------------------------------
	*/

	/**
	 * Site › General.
	 *
	 * @return array
	 */
	protected static function panel_general(): array {

		$placeholders = [
			'%team_a%'     => __( 'Home team', 'sports-leagues' ),
			'%team_b%'     => __( 'Away team', 'sports-leagues' ),
			'%scores_a%'   => __( 'Home score', 'sports-leagues' ),
			'%scores_b%'   => __( 'Away score', 'sports-leagues' ),
			'%tournament%' => __( 'Tournament', 'sports-leagues' ),
			'%kickoff%'    => __( 'Kickoff date', 'sports-leagues' ),
		];

		return [
			'group'    => 'site',
			'label'    => __( 'General', 'sports-leagues' ),
			'icon'     => 'sliders',
			'desc'     => __( 'Seasons, game names, dates and video.', 'sports-leagues' ),
			'sections' => [
				[
					'id'     => 'seasons',
					'label'  => __( 'Seasons', 'sports-leagues' ),
					'desc'   => __( 'The season visitors see first.', 'sports-leagues' ),
					'doc'    => Sports_Leagues_Docs::url( 'seasons-leagues' ),
					'fields' => [
						self::setting(
							[
								'key'        => 'active_season',
								'type'       => 'select',
								'label'      => __( 'Active season', 'sports-leagues' ),
								'desc'       => __( 'Team, player, staff, official and venue pages open on this season until a visitor picks another, and the team and player editors start in it. Not selected: the latest season by name.', 'sports-leagues' ),
								'options_cb' => 'seasons',
								'allow_none' => true,
								'none_label' => __( '- not selected -', 'sports-leagues' ),
								'default'    => '',
								'width'      => 220,
							]
						),
						self::setting(
							[
								'key'       => 'hide_not_used_seasons',
								'type'      => 'toggle',
								'label'     => __( 'Hide seasons without games in season selectors', 'sports-leagues' ),
								'desc'      => __( 'On team, player, staff, official and venue pages the selector lists only the seasons that page has data in, and opens on the latest of them when the active season isn’t one.', 'sports-leagues' ),
								'on_value'  => 'yes',
								'off_value' => '',
								'default'   => '',
							]
						),
					],
				],
				[
					'id'     => 'games',
					'label'  => __( 'Games', 'sports-leagues' ),
					'desc'   => __( 'How games are named and listed.', 'sports-leagues' ),
					'fields' => [
						self::setting(
							[
								'key'     => 'team_listed_first',
								'type'    => 'choice',
								'label'   => __( 'Team listed first', 'sports-leagues' ),
								'desc'    => __( 'Which team comes first on game pages, game lists and in the game editor. Saved games keep their order, so changing this later swaps which team counts as home - for venues, home and away records and standings. Basketball and American football sites usually pick the away team.', 'sports-leagues' ),
								'options' => [
									'home' => __( 'Home team', 'sports-leagues' ),
									'away' => __( 'Away team', 'sports-leagues' ),
								],
								'default' => 'home',
							]
						),
						self::setting(
							[
								'key'          => 'game_title_generator',
								'type'         => 'text',
								'label'        => __( 'Game title rule', 'sports-leagues' ),
								'desc'         => __( 'Builds a game’s title and URL when it’s saved with new teams or a new kickoff. With a score in the rule, the title updates when the result is saved. Empty: “Home - Away”.', 'sports-leagues' ),
								'placeholder'  => __( 'Home - Away', 'sports-leagues' ),
								'mono'         => true,
								'width'        => 480,
								'default'      => '',
								'placeholders' => $placeholders,
								// A live example under the chips, built from the site's latest result.
								'example'      => 'title',
							]
						),
						self::setting(
							[
								'key'     => 'players_dropdown_sorting',
								'type'    => 'choice',
								'label'   => __( 'Player lists in the game editor', 'sports-leagues' ),
								'desc'    => __( 'The order of players in the game editor’s lineup and event pickers. Your public pages don’t change.', 'sports-leagues' ),
								'options' => [
									'number' => __( 'By number', 'sports-leagues' ),
									'name'   => __( 'By name', 'sports-leagues' ),
								],
								'default' => 'number',
							]
						),
					],
				],
				[
					'id'     => 'dates',
					'label'  => __( 'Dates and times', 'sports-leagues' ),
					'desc'   => __( 'How game dates and kickoff times are written in game lists, widgets and on player and official pages. Uses PHP date letters: j M Y = 24 Oct 2023, g:i a = 7:00 pm.', 'sports-leagues' ),
					'fields' => [
						self::setting(
							[
								'key'         => 'custom_game_date_format',
								'type'        => 'text',
								'label'       => __( 'Game date format', 'sports-leagues' ),
								'desc'        => __( 'Empty: j M Y (widgets: j M).', 'sports-leagues' ),
								'placeholder' => 'j M Y',
								'mono'        => true,
								'width'       => 170,
								'half'        => true,
								'default'     => '',
							]
						),
						self::setting(
							[
								'key'         => 'custom_game_time_format',
								'type'        => 'text',
								'label'       => __( 'Game time format', 'sports-leagues' ),
								'desc'        => __( 'Empty: the time format from Settings › General.', 'sports-leagues' ),
								'placeholder' => get_option( 'time_format' ),
								'mono'        => true,
								'width'       => 170,
								'half'        => true,
								'default'     => '',
							]
						),
						// Both formats on one kickoff, as the game lists print them.
						[
							'type'    => 'example',
							'example' => 'dates',
						],
					],
				],
				[
					'id'     => 'video',
					'label'  => __( 'Video', 'sports-leagues' ),
					'fields' => [
						self::setting(
							[
								'key'         => 'preferred_video_player',
								'type'        => 'choice',
								'label'       => __( 'Game video player', 'sports-leagues' ),
								'desc'        => __( 'The player for videos on game pages and in the video widget.', 'sports-leagues' ),
								'options'     => [
									'youtube' => __( 'YouTube only', 'sports-leagues' ),
									'mixed'   => __( 'Mixed', 'sports-leagues' ),
									'plyr'    => __( 'Plyr for all', 'sports-leagues' ),
								],
								'option_desc' => [
									'youtube' => __( 'YouTube’s own player. Vimeo and uploaded videos don’t show.', 'sports-leagues' ),
									'mixed'   => __( 'YouTube’s own player for YouTube links, Plyr for Vimeo and uploaded videos.', 'sports-leagues' ),
									'plyr'    => __( 'One player with the same look for YouTube, Vimeo and uploaded videos.', 'sports-leagues' ),
								],
								'default'     => 'plyr',
							]
						),
					],
				],
			],
		];
	}

	/**
	 * The 7 page types with a URL base and an archive switch, in board 12b's order:
	 * entity => [ label, plural, post type ].
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public static function get_archive_entities(): array {
		return [
			'player'     => [ __( 'Players', 'sports-leagues' ), __( 'players', 'sports-leagues' ), 'sl_player' ],
			'team'       => [ __( 'Teams', 'sports-leagues' ), __( 'teams', 'sports-leagues' ), 'sl_team' ],
			'game'       => [ __( 'Games', 'sports-leagues' ), __( 'games', 'sports-leagues' ), 'sl_game' ],
			'tournament' => [ __( 'Tournaments', 'sports-leagues' ), __( 'tournaments', 'sports-leagues' ), 'sl_tournament' ],
			'venue'      => [ __( 'Venues', 'sports-leagues' ), __( 'venues', 'sports-leagues' ), 'sl_venue' ],
			'official'   => [ __( 'Officials', 'sports-leagues' ), __( 'officials', 'sports-leagues' ), 'sl_official' ],
			'staff'      => [ __( 'Staff', 'sports-leagues' ), __( 'staff', 'sports-leagues' ), 'sl_staff' ],
		];
	}

	/**
	 * Site › Archives and URLs (board 12b): a URL base and an archive switch per page type, drawn
	 * by the app's archives table. Both carry `rewrite`: the save drops the rewrite rules, so
	 * WordPress rebuilds them on the next request.
	 *
	 * @return array
	 */
	protected static function panel_archives(): array {

		$fields = [];

		foreach ( self::get_archive_entities() as $entity => $meta ) {
			$fields[] = [
				'key'     => 'permalink_' . $entity,
				'type'    => 'permalink',
				'label'   => $meta[0],
				'entity'  => $entity,
				'path'    => $entity,
				'default' => $entity,
				'rewrite' => true,
				'store'   => 'permalinks',
			];

			$fields[] = self::setting(
				[
					'key'       => 'post_type_archives__' . $entity,
					'type'      => 'toggle',
					'label'     => $meta[0],
					'entity'    => $entity,
					'plural'    => $meta[1],
					'on_value'  => 'yes',
					'off_value' => 'no',
					'default'   => 'no',
					'rewrite'   => true,
				]
			);
		}

		return [
			'group'    => 'site',
			'label'    => __( 'Archives and URLs', 'sports-leagues' ),
			'icon'     => 'link',
			'desc'     => __( 'The address of each page type, and which ones get a page listing them all.', 'sports-leagues' ),
			'layout'   => 'archives',
			'sections' => [
				[
					'id'     => 'archives',
					'label'  => __( 'Archives and URLs', 'sports-leagues' ),
					'fields' => $fields,
				],
			],
		];
	}

	/**
	 * Site › Custom Fields: one list per entity, drawn by the app's custom-field layout.
	 *
	 * @return array
	 */
	protected static function panel_custom_fields(): array {

		// Entity => [ label, icon, plural for the rename warning ].
		$entities = [
			'player'   => [ __( 'Player', 'sports-leagues' ), 'player', __( 'players', 'sports-leagues' ) ],
			'team'     => [ __( 'Team', 'sports-leagues' ), 'team', __( 'teams', 'sports-leagues' ) ],
			'venue'    => [ __( 'Venue', 'sports-leagues' ), 'venue', __( 'venues', 'sports-leagues' ) ],
			'staff'    => [ __( 'Staff', 'sports-leagues' ), 'staff', __( 'staff', 'sports-leagues' ) ],
			'official' => [ __( 'Official', 'sports-leagues' ), 'official', __( 'officials', 'sports-leagues' ) ],
		];

		$sections = [];

		foreach ( $entities as $entity => $meta ) {
			$sections[] = [
				'label'  => $meta[0],
				'icon'   => $meta[1],
				'desc'   => __( 'Each name adds a text field to the edit screen. Filled values show in the page header, in this order. Drag to reorder.', 'sports-leagues' ),
				'fields' => [
					self::setting(
						[
							'key'     => $entity . '_custom_fields',
							'type'    => 'list',
							'label'   => $meta[0],
							'entity'  => $entity,
							'plural'  => $meta[2],
							'default' => [],
						]
					),
				],
			];
		}

		return [
			'group'    => 'site',
			'label'    => __( 'Custom Fields', 'sports-leagues' ),
			'icon'     => 'fields',
			'desc'     => __( 'Your own fields on the edit screens, shown on the public pages.', 'sports-leagues' ),
			'layout'   => 'custom_fields',
			'sections' => $sections,
		];
	}

	/**
	 * Display › Appearance: the 4 colours ( + preview ) and the shared style switches.
	 *
	 * @return array
	 */
	protected static function panel_appearance(): array {

		// Model keys of the 4 colours: the preview reads them.
		$colors = [
			'bg'     => [ 'bg-light', __( 'Light background', 'sports-leagues' ), '#f8f9fa', __( 'Table header rows, team bars and other light grey boxes.', 'sports-leagues' ) ],
			'sec'    => [ 'bg-secondary', __( 'Secondary background', 'sports-leagues' ), '#6c757d', __( 'Darker accents, such as the place cells of standing tables.', 'sports-leagues' ) ],
			'border' => [ 'border-light', __( 'Light border', 'sports-leagues' ), '#ced4da', __( 'Table lines and the line under block headings.', 'sports-leagues' ) ],
			'hover'  => [ 'hover-bg', __( 'Hover background', 'sports-leagues' ), '#f0f6f1', __( 'The row under the mouse in lists and tables that highlight it.', 'sports-leagues' ) ],
		];

		$color_fields = [];
		$preview_keys = [];

		foreach ( $colors as $role => $color ) {
			$color_fields[] = self::customizer(
				'colors',
				$color[0],
				[
					'type'        => 'color',
					'label'       => $color[1],
					'desc'        => $color[3],
					'placeholder' => $color[2],
					'half'        => true,
					'default'     => '',
				]
			);

			$preview_keys[ $role ] = self::customizer_key( 'colors', $color[0] );
		}

		$color_fields[] = [
			'type' => 'color_preview',
			'keys' => $preview_keys,
		];

		return [
			'group'    => 'display',
			'label'    => __( 'Appearance', 'sports-leagues' ),
			'icon'     => 'palette',
			'desc'     => __( 'Colours and style shared by every Sports Leagues page.', 'sports-leagues' ),
			'sections' => [
				[
					'id'     => 'colours',
					'label'  => __( 'Colours', 'sports-leagues' ),
					'desc'   => __( 'Leave a colour empty to keep the default.', 'sports-leagues' ),
					'fields' => $color_fields,
				],
				[
					'id'     => 'style',
					'label'  => __( 'Style', 'sports-leagues' ),
					'fields' => [
						self::customizer(
							'general',
							'flags',
							[
								'type'        => 'choice',
								'label'       => __( 'Country flags', 'sports-leagues' ),
								'options'     => [
									'circle' => __( 'Circle', 'sports-leagues' ),
									'legacy' => __( 'Legacy', 'sports-leagues' ),
								],
								'option_desc' => [
									'circle' => __( 'Round flags, sharp at any size.', 'sports-leagues' ),
									'legacy' => __( 'The older rectangular flags. Loads the old flag stylesheets on every page.', 'sports-leagues' ),
								],
								'desc'        => __( 'Every country flag the plugin shows.', 'sports-leagues' ),
								'default'     => 'circle',
							]
						),
						self::customizer(
							'general',
							'dark_mode',
							[
								'type'        => 'choice',
								'label'       => __( 'Dark mode', 'sports-leagues' ),
								'options'     => [
									'auto'  => __( 'Auto', 'sports-leagues' ),
									'light' => __( 'Always light', 'sports-leagues' ),
									'dark'  => __( 'Always dark', 'sports-leagues' ),
								],
								'option_desc' => [
									'auto'  => __( 'Follows the light / dark switch of your site, when the theme has one (AnWP Grandstand). Without a switch, pages stay light.', 'sports-leagues' ),
									'light' => __( 'Light backgrounds, even when a visitor picks dark.', 'sports-leagues' ),
									'dark'  => __( 'Dark backgrounds on every page. For a site with a dark theme: the text keeps your theme’s colour.', 'sports-leagues' ),
								],
								'desc'        => Sports_Leagues_Dark_Mode::is_site_switch_on()
									? __( 'Your site’s dark mode is on - Auto follows it.', 'sports-leagues' )
									: __( 'The backgrounds of headers, lists and tables on game, team, player and tournament pages.', 'sports-leagues' ),
								'default'     => 'auto',
							]
						),
						self::customizer(
							'general',
							'header_color',
							[
								'type'        => 'choice',
								'label'       => __( 'Team and player header colour', 'sports-leagues' ),
								'options'     => [
									'team' => __( 'Team colour', 'sports-leagues' ),
									'one'  => __( 'One colour', 'sports-leagues' ),
								],
								'option_desc' => [
									'team' => __( 'Each team header in the team’s colour, and each player header in the colour of the player’s team. A colour white text can’t be read on is darkened; a team without a colour takes the Header colour.', 'sports-leagues' ),
									'one'  => __( 'Every team and player header in the Header colour.', 'sports-leagues' ),
								],
								'desc'        => __( 'The coloured band at the top of team and player pages.', 'sports-leagues' ),
								'default'     => 'team',
							]
						),
						self::customizer(
							'general',
							'header_hex',
							[
								'type'        => 'color',
								'label'       => __( 'Header colour', 'sports-leagues' ),
								'desc'        => __( 'The ground of the game and tournament page headers, in light and dark mode - and of team and player headers on One colour, or for a team without a colour. Its text is white, so pick a dark colour: a colour the header text can’t be read on is not saved.', 'sports-leagues' ),
								'placeholder' => Sports_Leagues_Look::HERO_DEFAULT,
								'default'     => '',
								'sanitize'    => [ 'Sports_Leagues_Look', 'sanitize_header_color' ],
								'validate'    => [ 'Sports_Leagues_Look', 'get_header_color_problem' ],
							]
						),
						self::customizer(
							'general',
							'stats_text_monospace',
							[
								'type'      => 'toggle',
								'label'     => __( 'Monospace numbers in statistics tables', 'sports-leagues' ),
								'desc'      => __( 'Every digit takes the same width, so numbers line up down the columns of the statistics tables on game, team and player pages.', 'sports-leagues' ),
								'on_value'  => 'yes',
								'off_value' => '',
								'default'   => '',
							]
						),
						self::customizer(
							'general',
							'hide_post_titles',
							[
								'type'      => 'toggle',
								'label'     => __( 'Hide the page title on pages with the plugin’s own header', 'sports-leagues' ),
								'desc'      => __( 'The plugin shows its own header there, so the theme’s title would repeat it. It hides titles in the usual WordPress markup (entry-title, entry-header); a theme with other markup keeps its title.', 'sports-leagues' ),
								'on_value'  => 'yes',
								'off_value' => 'no',
								'default'   => 'yes',
							]
						),
						self::customizer(
							'general',
							'load_alternative_page_layout',
							[
								'type'        => 'choice',
								'label'       => __( 'Page layout', 'sports-leagues' ),
								'options'     => [
									''  => __( 'Theme', 'sports-leagues' ),
									'a' => __( 'Layout', 'sports-leagues' ) . ' A',
									'b' => __( 'Layout', 'sports-leagues' ) . ' B',
								],
								'option_desc' => [
									''  => __( 'Your theme’s own page template.', 'sports-leagues' ),
									'a' => __( 'Content with the sidebar after it, in the markup of the Twenty Sixteen theme.', 'sports-leagues' ),
									'b' => __( 'Content and sidebar inside a centred wrap, in the markup of the Twenty Seventeen theme.', 'sports-leagues' ),
								],
								'desc'        => __( 'For game, team, player and every other Sports Leagues page. Try A or B when your theme squeezes or breaks those pages; both keep your theme’s header and footer.', 'sports-leagues' ),
								'default'     => '',
							]
						),
					],
				],
			],
		];
	}

	/**
	 * Display › Game Page.
	 *
	 * @return array
	 */
	protected static function panel_game(): array {
		return [
			'group'    => 'display',
			'label'    => __( 'Game Page', 'sports-leagues' ),
			'icon'     => 'game',
			'desc'     => __( 'What a game page shows.', 'sports-leagues' ),
			'sections' => [
				[
					'id'     => 'header',
					'label'  => __( 'Header', 'sports-leagues' ),
					'fields' => [
						self::customizer(
							'game',
							'game_period_scores',
							[
								'type'        => 'choice',
								'label'       => __( 'Period scores', 'sports-leagues' ),
								'options'     => [
									'hide'  => __( 'Hide', 'sports-leagues' ),
									'line'  => __( 'In a line', 'sports-leagues' ),
									'table' => __( 'In a table', 'sports-leagues' ),
								],
								'option_desc' => [
									'line'  => __( 'One line of text, such as 25-20; 18-22; 30-27; 21-24.', 'sports-leagues' ),
									'table' => __( 'A small table with a column per period and the total.', 'sports-leagues' ),
								],
								'desc'        => __( 'The score of each period once the game is finished. The game header shows a table for both "In a line" and "In a table".', 'sports-leagues' ),
								'default'     => 'table',
							]
						),
						self::customizer(
							'game',
							'team_series_game_header',
							[
								'type'      => 'toggle',
								'label'     => __( 'Team form in the header', 'sports-leagues' ),
								'desc'      => __( 'Each team’s last 5 results before this game, in any competition, as win / draw / loss boxes under its name. Hover a box for that game.', 'sports-leagues' ),
								'on_value'  => 'show',
								'off_value' => 'hide',
								'default'   => 'show',
							]
						),
					],
				],
				[
					'id'     => 'lineups',
					'label'  => __( 'Lineups', 'sports-leagues' ),
					'fields' => [
						self::customizer_yes_no( 'game', 'show_player_position', __( 'Player positions', 'sports-leagues' ), __( 'Next to each player in the lineups, the missing players and the player statistics.', 'sports-leagues' ) ),
						self::customizer_yes_no( 'game', 'link_player_profile', __( 'Link players to their pages', 'sports-leagues' ), __( 'Player names in the lineups open the player’s page. Off: plain names.', 'sports-leagues' ) ),
						self::customizer_yes_no( 'game', 'show_staff_job', __( 'Staff job titles', 'sports-leagues' ), __( 'Next to each staff member in the game’s Staff section.', 'sports-leagues' ) ),
					],
				],
			],
		];
	}

	/**
	 * Display › Standings.
	 *
	 * @return array
	 */
	protected static function panel_standings(): array {
		return [
			'group'    => 'display',
			'label'    => __( 'Standings', 'sports-leagues' ),
			'icon'     => 'standing',
			'desc'     => __( 'Standing tables.', 'sports-leagues' ),
			'sections' => [
				[
					'id'     => 'table',
					'label'  => __( 'Table', 'sports-leagues' ),
					'fields' => [
						self::customizer_yes_no( 'standing', 'show_team_series', __( 'Team form', 'sports-leagues' ), __( 'Each team’s last 5 results in this stage and group, inside the team cell: at its right on wide screens, under the name on smaller ones.', 'sports-leagues' ) ),
						self::customizer_yes_no( 'standing', 'show_standing_full_screen_link', __( 'A “Full screen” link above the table', 'sports-leagues' ), __( 'Opens the table in a window that fills the screen, handy for wide tables. Hidden on phones.', 'sports-leagues' ) ),
					],
				],
			],
		];
	}

	/**
	 * Display › Tournament Page. Game-day and round order are settings-row keys the code has read
	 * for years with no control ( 2 of the 3 orphan keys ).
	 *
	 * @return array
	 */
	protected static function panel_tournament(): array {
		return [
			'group'    => 'display',
			'label'    => __( 'Tournament Page', 'sports-leagues' ),
			'icon'     => 'tournament',
			'desc'     => __( 'Tournament and stage pages.', 'sports-leagues' ),
			'sections' => [
				[
					'id'     => 'page',
					'label'  => __( 'Page', 'sports-leagues' ),
					'fields' => [
						self::customizer(
							'tournament',
							'show_selector',
							[
								'type'      => 'toggle',
								'label'     => __( 'Season selector', 'sports-leagues' ),
								'desc'      => __( 'A list under the tournament title with the other seasons of the same league: picking one opens that season’s tournament. It shows when the league has 2 or more tournaments.', 'sports-leagues' ),
								'on_value'  => '',
								'off_value' => 'hide',
								'default'   => '',
							]
						),
						self::customizer(
							'tournament',
							'stage_standings_only',
							[
								'type'      => 'toggle',
								'label'     => __( 'Only the stage’s own standings', 'sports-leagues' ),
								'desc'      => __( 'A stage page lists only that stage’s standing tables, not every stage’s.', 'sports-leagues' ),
								'on_value'  => 'yes',
								'off_value' => '',
								'default'   => '',
							]
						),
						self::setting(
							[
								'key'     => 'tournament_gameday_order',
								'type'    => 'choice',
								'label'   => __( 'Game days', 'sports-leagues' ),
								'options' => [
									''     => __( 'Game day 1 first', 'sports-leagues' ),
									'desc' => __( 'Last game day first', 'sports-leagues' ),
								],
								'desc'    => __( 'The order of game days in a stage’s game list. The games of one day stay in kickoff order.', 'sports-leagues' ),
								'default' => '',
							]
						),
						self::setting(
							[
								'key'     => 'tournament_rounds_order',
								'type'    => 'choice',
								'label'   => __( 'Knockout rounds', 'sports-leagues' ),
								'options' => [
									''     => __( 'First round first', 'sports-leagues' ),
									'desc' => __( 'Last round first', 'sports-leagues' ),
								],
								'desc'    => __( 'The order of knockout rounds on stage pages, in the order they were added or the other way round.', 'sports-leagues' ),
								'default' => '',
							]
						),
					],
				],
			],
		];
	}

	/**
	 * Display › Team Page: no core field since 0.15.0 ( Roster layout and Player statistics layout retired - one
	 * look each ). Premium adds its Header + Game data sections; a free site shows Premium's locked outline.
	 *
	 * @return array
	 */
	protected static function panel_team(): array {
		return [
			'group'    => 'display',
			'label'    => __( 'Team Page', 'sports-leagues' ),
			'icon'     => 'team',
			'desc'     => __( 'Team pages.', 'sports-leagues' ),
			'sections' => [],
		];
	}

	/**
	 * Display › Player and Staff.
	 *
	 * @return array
	 */
	protected static function panel_people(): array {
		return [
			'group'    => 'display',
			'label'    => __( 'Player and Staff', 'sports-leagues' ),
			'icon'     => 'player',
			'desc'     => __( 'Player and staff pages.', 'sports-leagues' ),
			'sections' => [
				[
					'id'     => 'photo',
					'label'  => __( 'Photo', 'sports-leagues' ),
					'fields' => [
						self::customizer(
							'player',
							'default_player_photo',
							[
								'type'     => 'image',
								'label'    => __( 'Photo when there is none', 'sports-leagues' ),
								'desc'     => __( 'Shown for players and staff without a photo. Empty: the image shown here.', 'sports-leagues' ),
								'fallback' => Sports_Leagues::url( 'public/img/empty_player.png' ),
								'square'   => true,
								'default'  => '',
							]
						),
					],
				],
				[
					'id'     => 'details',
					'label'  => __( 'Details', 'sports-leagues' ),
					'fields' => [
						self::customizer(
							'player',
							'date_of_birth_output',
							[
								'type'        => 'choice',
								'label'       => __( 'Date of birth', 'sports-leagues' ),
								'options'     => [
									''     => __( 'Full date', 'sports-leagues' ),
									'year' => __( 'Year only', 'sports-leagues' ),
									'hide' => __( 'Hide', 'sports-leagues' ),
								],
								'option_desc' => [
									''     => __( 'The date in your site’s date format, plus an Age row.', 'sports-leagues' ),
									'year' => __( 'The birth year only, no Age row.', 'sports-leagues' ),
									'hide' => __( 'Neither the date nor the age.', 'sports-leagues' ),
								],
								'desc'        => __( 'In the player page header.', 'sports-leagues' ),
								'default'     => '',
							]
						),
						self::customizer_yes_no( 'player', 'link_to_the_game_player_stats', __( 'Link games in player statistics to the game page', 'sports-leagues' ), __( 'The game column of the player page’s game-by-game statistics opens each game. Off: plain text.', 'sports-leagues' ) ),
					],
				],
			],
		];
	}

	/**
	 * Display › Venue Page: the map tiles ( settings row ) and the map consent ( Customizer row ).
	 *
	 * @return array
	 */
	protected static function panel_venue(): array {

		$consent_key = self::customizer_key( 'venue', 'map_consent_required' );

		return [
			'group'    => 'display',
			'label'    => __( 'Venue Page', 'sports-leagues' ),
			'icon'     => 'venue',
			'desc'     => __( 'Venue pages and the map.', 'sports-leagues' ),
			'sections' => [
				[
					'id'     => 'map',
					'label'  => __( 'Map', 'sports-leagues' ),
					'fields' => [
						self::setting(
							[
								'key'         => 'venue_map_tiles',
								'type'        => 'text',
								'label'       => __( 'Map tiles', 'sports-leagues' ),
								'desc'        => __( 'The map works without a key: it shows OpenStreetMap tiles with the "© OpenStreetMap contributors" credit. Empty uses OpenStreetMap. To use another tile server, enter its https address with {z}, {x} and {y}.', 'sports-leagues' ),
								'placeholder' => Sports_Leagues_Venue_Map::DEFAULT_TILES,
								'mono'        => true,
								'width'       => 480,
								'default'     => '',
								'sanitize'    => [ 'Sports_Leagues_Venue_Map', 'sanitize_tile_url' ],
							]
						),
						[
							'type'      => 'link',
							'text'      => __( 'Heavy traffic?', 'sports-leagues' ),
							'link_text' => __( 'OpenStreetMap tile usage policy', 'sports-leagues' ),
							'url'       => 'https://operations.osmfoundation.org/policies/tiles/',
							'external'  => true,
						],
					],
				],
				[
					'id'     => 'consent',
					'label'  => __( 'Consent', 'sports-leagues' ),
					'desc'   => __( 'For sites that must ask before loading content from another server.', 'sports-leagues' ),
					'fields' => [
						self::customizer(
							'venue',
							'map_consent_required',
							[
								'type'      => 'toggle',
								'label'     => __( 'Ask before loading the map', 'sports-leagues' ),
								'desc'      => __( 'Venue pages show a box with your message and a button instead of the map. The map loads only after a visitor clicks, and a cookie remembers the choice.', 'sports-leagues' ),
								'on_value'  => 'yes',
								'off_value' => '',
								'default'   => '',
							]
						),
						self::customizer(
							'venue',
							'map_consent_text',
							[
								'type'        => 'text',
								'label'       => __( 'Message', 'sports-leagues' ),
								'placeholder' => self::map_consent_text(),
								'desc'        => __( 'Empty: the text shown greyed in the field.', 'sports-leagues' ),
								'width'       => 480,
								'default'     => '',
								'show_if'     => [ 'key' => $consent_key ],
							]
						),
						self::customizer(
							'venue',
							'map_consent_btn_text',
							[
								'type'        => 'text',
								'label'       => __( 'Button', 'sports-leagues' ),
								'placeholder' => self::map_consent_button(),
								'desc'        => __( 'Empty: the text shown greyed in the field.', 'sports-leagues' ),
								'width'       => 220,
								'default'     => '',
								'show_if'     => [ 'key' => $consent_key ],
							]
						),
					],
				],
			],
		];
	}

	/**
	 * Text › Text and Labels: one section per group, built from Sports_Leagues_Text::get_fields()
	 * ( board 12b ). Each field's label is the translated default, `where` names where it shows.
	 *
	 * @return array
	 */
	protected static function panel_text(): array {

		$places      = Sports_Leagues_Text::get_places();
		$kinds       = Sports_Leagues_Text::get_kinds();
		$place_order = [];
		$label_order = [];

		// Page order: places in get_places() order, but places that share a label ( "Game page" -
		// Premium appends its own ) stay together, at their label's first place.
		foreach ( array_keys( $places ) as $index => $place_id ) {
			$label = (string) ( $places[ $place_id ][1] ?? '' );

			$label_order[ $label ]    = $label_order[ $label ] ?? $index;
			$place_order[ $place_id ] = [ $label_order[ $label ], $index ];
		}
		$can_use_pro = Sports_Leagues_REST_Settings::can_use_premium();
		$sections    = [];

		foreach ( Sports_Leagues_Text::get_groups() as $group => $label ) {
			$sections[ $group ] = [
				'id'     => $group,
				'label'  => $label,
				'fields' => [],
			];
		}

		foreach ( Sports_Leagues_Text::get_fields() as $row ) {
			$key   = (string) ( $row[0] ?? '' );
			$place = $places[ $row[2] ?? '' ] ?? null;

			// Unlicensed = no Premium schema, as on the other panels ( the free outline names them ).
			if ( '' === $key || ! $place || ! isset( $sections[ $place[0] ] ) || ( ! empty( $row[4] ) && ! $can_use_pro ) ) {
				continue;
			}

			$kind = $kinds[ $row[3] ?? '' ] ?? '';

			// No placeholder: the Default column already shows the default ( board 12b ).
			$sections[ $place[0] ]['fields'][] = self::text(
				[
					'key'   => self::text_key( $key ),
					'path'  => [ $key ],
					'type'  => 'text',
					'label' => (string) ( $row[1] ?? '' ),
					'where' => $kind
						/* translators: 1: where a text shows, e.g. Game page. 2: what it is there, e.g. section title. */
						? sprintf( _x( '%1$s · %2$s', 'where a text shows: place · kind', 'sports-leagues' ), $place[1], $kind )
						: $place[1],
					'pro'   => ! empty( $row[4] ),
					'order' => array_merge( $place_order[ $row[2] ], [ count( $sections[ $place[0] ]['fields'] ) ] ),
				]
			);
		}

		// Rows in page order: by place ( $place_order: header, page sections, tables ),
		// then as listed. The index tie-break keeps it stable on PHP 7.4.
		foreach ( $sections as &$section ) {
			usort(
				$section['fields'],
				static function ( $a, $b ) {
					return $a['order'] <=> $b['order'];
				}
			);

			foreach ( $section['fields'] as &$field ) {
				unset( $field['order'] );
			}
			unset( $field );
		}
		unset( $section );

		return [
			'group'    => 'text',
			'label'    => __( 'Text and Labels', 'sports-leagues' ),
			'icon'     => 'text',
			'desc'     => __( 'Change the words your public pages show. An empty field uses the translation.', 'sports-leagues' ),
			'layout'   => 'text',
			'sections' => array_values(
				array_filter(
					$sections,
					static function ( $section ) {
						return ! empty( $section['fields'] );
					}
				)
			),
		];
	}

	/**
	 * Flat model key of a Text and Labels field.
	 *
	 * @since 0.15.0
	 *
	 * @param string $key Key in the `sports_leagues_text` row.
	 *
	 * @return string
	 */
	public static function text_key( string $key ): string {
		return 'text_' . $key;
	}

	/**
	 * Advanced.
	 *
	 * @return array
	 */
	protected static function panel_advanced(): array {

		$sections = [
			[
				'label'  => __( 'Plugin', 'sports-leagues' ),
				'fields' => [
					self::setting(
						[
							'key'       => 'gutenberg_blocks',
							'type'      => 'toggle',
							'label'     => __( 'Load the Sports Leagues blocks', 'sports-leagues' ),
							'desc'      => __( 'The blocks in the block editor (Next Game, Games, Teams, Roster and more). Off: they leave the inserter, and blocks already on your pages stop showing. Shortcodes and widgets keep working.', 'sports-leagues' ),
							'on_value'  => 'yes',
							'off_value' => 'no',
							'default'   => 'yes',
						]
					),
					self::setting(
						[
							'key'       => 'block_theme_compat',
							'type'      => 'toggle',
							'label'     => __( 'Block theme compatibility', 'sports-leagues' ),
							'desc'      => __( 'Shows plugin pages inside the theme’s content area on block themes like Twenty Twenty-Five. Turn it off only if game, team or player pages show up empty with your theme.', 'sports-leagues' ),
							'on_value'  => 'yes',
							'off_value' => 'no',
							'default'   => 'yes',
						]
					),
					// Shown and switched on Tools › Cache; a field here so its save goes through this
					// page's route and whitelist. `hidden`: not drawn on the Settings page.
					self::setting(
						[
							'key'       => 'cache_active',
							'type'      => 'toggle',
							'label'     => __( 'Plugin cache', 'sports-leagues' ),
							'on_value'  => 'yes',
							'off_value' => 'no',
							'default'   => 'yes',
							'hidden'    => true,
						]
					),
					[
						'type'      => 'link',
						'text'      => __( 'Turn the plugin cache on or off, see what it holds and clear it in', 'sports-leagues' ),
						'link_text' => __( 'Tools › Cache', 'sports-leagues' ),
						'url'       => admin_url( 'admin.php?page=sl-toolbox&tab=cache' ),
					],
					[
						'type'      => 'link',
						'text'      => __( 'Rebuild the game index in', 'sports-leagues' ),
						'link_text' => __( 'Tools › Database', 'sports-leagues' ),
						'url'       => admin_url( 'admin.php?page=sl-toolbox&tab=database' ),
					],
				],
			],
			[
				'label'  => __( 'Legacy styles', 'sports-leagues' ),
				'desc'   => __( 'For themes and template overrides made before 0.11.', 'sports-leagues' ),
				'fields' => [
					self::customizer(
						'advanced_css',
						'load_legacy_bootstrap',
						[
							'type'      => 'toggle',
							'label'     => __( 'Legacy Bootstrap CSS', 'sports-leagues' ),
							'desc'      => __( 'Old utility classes (d-flex, m-2, text-muted and more) that template overrides from before 0.11 may still use. Off: one stylesheet less on every page. Turn it off when your theme has no Sports Leagues overrides, then check a game and a team page.', 'sports-leagues' ),
							'on_value'  => 'yes',
							'off_value' => 'no',
							'default'   => 'yes',
						]
					),
					self::customizer(
						'advanced_css',
						'load_legacy_grid',
						[
							'type'      => 'toggle',
							'label'     => __( 'Legacy grid CSS', 'sports-leagues' ),
							'desc'      => __( 'The old anwp-row / anwp-col-* grid for overrides from before 0.11. Same rule: off saves a stylesheet when nothing uses it.', 'sports-leagues' ),
							'on_value'  => 'yes',
							'off_value' => 'no',
							'default'   => 'yes',
						]
					),
				],
			],
		];

		// The SiteOrigin CSS inspector switch only means something while that plugin is active.
		if ( defined( 'SOCSS_VERSION' ) ) {
			$sections[] = [
				'label'  => __( 'SiteOrigin CSS', 'sports-leagues' ),
				'desc'   => __( 'Shows while SiteOrigin CSS is active.', 'sports-leagues' ),
				'fields' => [
					[
						'key'       => 'so_mode',
						'type'      => 'toggle',
						'label'     => __( 'Offer only Sports Leagues classes in the CSS inspector', 'sports-leagues' ),
						'desc'      => __( 'Turn it off to style other parts of the site.', 'sports-leagues' ),
						'on_value'  => 'yes',
						'off_value' => 'no',
						'default'   => 'yes',
						'store'     => 'so_mode',
					],
				],
			];
		}

		return [
			'group'    => 'advanced',
			'label'    => __( 'Advanced', 'sports-leagues' ),
			'icon'     => 'code',
			'desc'     => __( 'Change these only to fix a problem.', 'sports-leagues' ),
			'sections' => $sections,
		];
	}

	/*
	|--------------------------------------------------------------------------
	| Field marker helpers
	|--------------------------------------------------------------------------
	*/

	/**
	 * A field of the core settings row.
	 *
	 * @param array $f Field ( key + type at least ).
	 *
	 * @return array
	 */
	public static function setting( array $f ): array {
		return $f + [ 'store' => 'settings' ];
	}

	/**
	 * A field of the premium options row (Premium only).
	 *
	 * @param array $f Field ( key + type at least ).
	 *
	 * @return array
	 */
	public static function premium( array $f ): array {
		return $f + [
			'store' => 'premium',
			'pro'   => true,
		];
	}

	/**
	 * A Text and Labels field ( `sports_leagues_text` row ).
	 *
	 * @param array $f Field ( key + type at least ).
	 *
	 * @return array
	 */
	public static function text( array $f ): array {
		return $f + [ 'store' => 'text' ];
	}

	/**
	 * A field stored in the Customizer row at [ section ][ key ]. The flat model key is built
	 * from both, so two sections may share a key name.
	 *
	 * @param string $section Customizer storage section ( 'advanced_css', 'colors', ... ).
	 * @param string $key     Key inside the section.
	 * @param array  $f       Field ( type, label, default, ... ).
	 *
	 * @return array
	 */
	public static function customizer( string $section, string $key, array $f ): array {
		$f['key']  = self::customizer_key( $section, $key );
		$f['path'] = [ $section, $key ];

		return $f + [ 'store' => 'customizer' ];
	}

	/**
	 * Flat model key of a Customizer field.
	 *
	 * @param string $section Customizer storage section.
	 * @param string $key     Key inside the section.
	 *
	 * @return string
	 */
	public static function customizer_key( string $section, string $key ): string {
		return 'customizer_' . $section . '_' . trim( preg_replace( '/[^a-z0-9]+/i', '_', $key ), '_' );
	}

	/**
	 * A Customizer switch stored as `yes` / `no`, read as `'no' !==` ( On unless `no` ).
	 *
	 * @param string $section Customizer storage section.
	 * @param string $key     Key inside the section.
	 * @param string $label   Label.
	 * @param string $desc    Hint under the switch.
	 *
	 * @return array
	 */
	protected static function customizer_yes_no( string $section, string $key, string $label, string $desc = '' ): array {
		return self::customizer(
			$section,
			$key,
			[
				'type'      => 'toggle',
				'label'     => $label,
				'desc'      => $desc,
				'on_value'  => 'yes',
				'off_value' => 'no',
				'default'   => 'yes',
			]
		);
	}

	/**
	 * Default message of the map consent box ( templates/venue/venue-map.php ), also the field's placeholder.
	 *
	 * @since 0.15.0
	 * @return string
	 */
	public static function map_consent_text(): string {
		return __( 'The map loads from OpenStreetMap. Load it?', 'sports-leagues' );
	}

	/**
	 * Default button text of the map consent box, also the field's placeholder.
	 *
	 * @since 0.15.0
	 * @return string
	 */
	public static function map_consent_button(): string {
		return __( 'Load Map', 'sports-leagues' );
	}

	/*
	|--------------------------------------------------------------------------
	| Flat views
	|--------------------------------------------------------------------------
	*/

	/**
	 * Every value field, keyed by its model key. Display-only rows ( no key ) are left out.
	 *
	 * @since 0.15.0
	 *
	 * @param array|null $schema Schema ( get() when null ).
	 *
	 * @return array
	 */
	public static function get_flat( ?array $schema = null ): array {

		$flat = [];

		foreach ( $schema ?? self::get() as $panel ) {
			foreach ( (array) ( $panel['sections'] ?? [] ) as $section ) {
				foreach ( (array) ( $section['fields'] ?? [] ) as $field ) {
					if ( empty( $field['key'] ) ) {
						continue;
					}

					$field['store'] = $field['store'] ?? 'settings';

					$flat[ $field['key'] ] = $field;
				}
			}
		}

		return $flat;
	}

	/**
	 * The schema for the app: options resolved to ordered [ { value, label } ] lists.
	 *
	 * @since 0.15.0
	 *
	 * @param array|null $schema Schema ( get() when null ).
	 *
	 * @return array
	 */
	public static function get_for_js( ?array $schema = null ): array {

		$schema = $schema ?? self::get();

		foreach ( $schema as &$panel ) {
			$panel['sections'] = array_values( (array) ( $panel['sections'] ?? [] ) );

			foreach ( $panel['sections'] as &$section ) {
				$section['fields'] = array_values( (array) ( $section['fields'] ?? [] ) );

				foreach ( $section['fields'] as &$field ) {
					$field['pro'] = ! empty( $field['pro'] );

					// Server-side sanitizer / save rule callbacks: not the app's business.
					unset( $field['sanitize'], $field['validate'] );

					if ( ! empty( $field['options'] ) || ! empty( $field['options_cb'] ) ) {
						$field['options'] = self::normalize_options( $field );
						unset( $field['options_cb'], $field['option_desc'], $field['option_image'] );

						if ( ! empty( $field['image_switch'] ) ) {
							$field['image_switch'] = [
								'key'   => (string) ( $field['image_switch']['key'] ?? '' ),
								'value' => (string) ( $field['image_switch']['value'] ?? '' ),
							];
						}
					}

					if ( ! empty( $field['placeholders'] ) ) {
						$field['placeholders'] = array_map(
							static function ( $token, $label ) {
								return [
									'token' => (string) $token,
									'label' => $label,
								];
							},
							array_keys( $field['placeholders'] ),
							$field['placeholders']
						);
					}
				}
				unset( $field );
			}
			unset( $section );
		}
		unset( $panel );

		return $schema;
	}

	/**
	 * A field's options as an ordered [ { value, label } ] list.
	 *
	 * @param array $field Field.
	 *
	 * @return array
	 */
	protected static function normalize_options( array $field ): array {

		$options = [];

		if ( ! empty( $field['allow_none'] ) ) {
			$options[] = [
				'value' => '',
				'label' => $field['none_label'] ?? __( '- not selected -', 'sports-leagues' ),
			];
		}

		$source = ! empty( $field['options'] ) && is_array( $field['options'] )
			? $field['options']
			: self::resolve_dynamic_options( (string) ( $field['options_cb'] ?? '' ) );

		foreach ( $source as $value => $label ) {
			$options[] = [
				'value'     => (string) $value,
				'label'     => wp_specialchars_decode( (string) $label, ENT_QUOTES ),
				// What this option does: the page shows the selected option's line.
				'desc'      => (string) ( $field['option_desc'][ $value ] ?? '' ),
				// A picture button's image ( `image_choice` ): an image URL, or empty.
				'image'     => esc_url_raw( (string) ( $field['option_image'][ $value ] ?? '' ) ),
				// The image shown instead while another field holds `image_switch.value` ( the formation's Court colours ).
				'image_alt' => esc_url_raw( (string) ( $field['image_switch']['images'][ $value ] ?? '' ) ),
			];
		}

		return $options;
	}

	/**
	 * The values a choice field accepts - the same list the page offers.
	 *
	 * Toggles accept their on and off values; the rest their option values.
	 *
	 * @since 0.15.0
	 *
	 * @param array $field Field.
	 *
	 * @return string[]
	 */
	public static function get_allowed_values( array $field ): array {

		if ( 'toggle' === ( $field['type'] ?? '' ) ) {
			return [ (string) ( $field['on_value'] ?? 'yes' ), (string) ( $field['off_value'] ?? '' ) ];
		}

		return array_column( self::normalize_options( $field ), 'value' );
	}

	/**
	 * A dynamic options source as a value => label map.
	 *
	 * @param string $identifier Source name.
	 *
	 * @return array
	 */
	protected static function resolve_dynamic_options( string $identifier ): array {

		if ( 'seasons' === $identifier ) {
			return (array) sports_leagues()->season->get_season_options();
		}

		/**
		 * Filters the options of a dynamic options source ( Premium supplies its own ).
		 *
		 * @since 0.15.0
		 *
		 * @param array  $options    Value => label map.
		 * @param string $identifier Source name.
		 */
		return (array) apply_filters( 'sports-leagues/settings/dynamic_options', [], $identifier );
	}
}
