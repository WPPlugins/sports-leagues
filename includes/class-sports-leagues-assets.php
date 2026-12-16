<?php
/**
 * Sports Leagues :: Assets.
 *
 * @since   0.14.0
 * @package Sports_Leagues
 *
 */

/**
 * Sports Leagues :: Assets class.
 */
class Sports_Leagues_Assets {

	/**
	 * Handle of the Layout Builder 2 look stylesheet ( public/css/lb.css ). Premium's public
	 * stylesheet lists it as a dependency, so it prints first: Premium builds on its rules and
	 * overrides some, and Premium's own stylesheet prints ahead of core's styles.css.
	 *
	 * @since 0.15.0
	 */
	const LB_STYLE = 'sl_lb';

	protected ?Sports_Leagues $plugin = null;

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( Sports_Leagues $plugin ) {
		$this->plugin = $plugin;

		// Run Hooks
		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 */
	public function hooks() {

		/**
		 * Enqueue admin scripts
		 */
		add_action( 'admin_enqueue_scripts', [ $this, 'admin_enqueue_scripts' ], 8 );

		/**
		 * Enqueue public styles - front end, and both block editor documents ( see editor_enqueue_styles() ).
		 */
		add_action( 'wp_enqueue_scripts', [ $this, 'public_enqueue_styles' ] );
		add_action( 'enqueue_block_assets', [ $this, 'editor_enqueue_styles' ] );

		/**
		 * Enqueue public scripts - front end, and both block editor documents ( see editor_enqueue_scripts() ).
		 */
		add_action( 'wp_enqueue_scripts', [ $this, 'public_enqueue_scripts' ] );
		add_action( 'enqueue_block_assets', [ $this, 'editor_enqueue_scripts' ] );

		/**
		 * Add svg icons to the footer
		 */
		add_action( 'admin_footer', [ $this, 'include_admin_svg_icons' ], 99 );

		/**
		 * Add svg icons to the public side
		 */
		add_action( 'wp_footer', [ $this, 'include_public_svg_icons' ], 99 );

		/**
		 * Add the public svg sprite to the WP 7.1 iframed editor canvas.
		 */
		add_action( 'enqueue_block_assets', [ $this, 'editor_canvas_svg_icons' ] );

		/**
		 * Script translations: name core's JSON by the path below core's own folder, bundled or not (SL-BUG-153).
		 */
		add_filter( 'load_script_textdomain_relative_path', [ __CLASS__, 'script_translations_relative_path' ], 10, 2 );
	}

	/**
	 * A core script's path relative to core's own folder, for its translation file name.
	 *
	 * WordPress names a script's JSON by md5 of its path below the plugin folder the URL sits in.
	 * In bundled mode core lives in Premium's core/ folder, so WordPress hashes
	 * `core/admin/js/admin-core.js` while every JSON (Premium's and the wp.org pack's) is named for
	 * `admin/js/admin-core.js`, and the screen stays English. Mapping every script under
	 * Sports_Leagues::url() covers the block editor scripts too. Standalone, the answer is the one
	 * WordPress computed already. Paths are compared, not URLs - WordPress matches by path as well.
	 * WordPress strips `.min` after this filter.
	 *
	 * @since 0.15.0
	 *
	 * @param string|false $relative What WordPress computed, false when it gave up.
	 * @param string       $src      The script's full URL.
	 *
	 * @return string|false
	 */
	public static function script_translations_relative_path( $relative, $src ) {
		$base = (string) wp_parse_url( Sports_Leagues::url(), PHP_URL_PATH );
		$path = (string) wp_parse_url( (string) $src, PHP_URL_PATH );

		if ( '' === $base || ! str_starts_with( $path, $base ) ) {
			return $relative;
		}

		return substr( $path, strlen( $base ) );
	}

	/**
	 * Add SVG definitions to the admin footer.
	 */
	public function include_admin_svg_icons() {

		// Define SVG sprite file.
		$svg_icons = Sports_Leagues::dir( 'admin/img/svg-icons.svg' );

		// If it exists, include it.
		if ( file_exists( $svg_icons ) ) {
			require_once $svg_icons;
		}
	}

	/**
	 * Add SVG definitions to the public footer.
	 */
	public function include_public_svg_icons() {

		// Define SVG sprite file.
		$svg_icons = Sports_Leagues::dir( 'public/img/svg-icons.svg' );

		// If it exists, include it.
		if ( file_exists( $svg_icons ) ) {
			require_once $svg_icons;
		}
	}

	/**
	 * Add the public SVG sprite to the WP 7.1 iframed editor canvas.
	 *
	 * SL templates draw their icons as SAME-document fragment references - <use xlink:href="#icon-*">
	 * - so the sprite has to sit in the same document as the markup that points at it. The front end
	 * gets it on "wp_footer", but _wp_get_iframed_editor_assets() builds the canvas document out of
	 * wp_print_styles() + wp_print_head_scripts() + wp_print_footer_scripts() and fires no footer
	 * action ( wp-includes/block-editor.php ), so every icon in a block preview renders blank.
	 *
	 * The collected assets are concatenated into the canvas <head>, and the editor drops the whole
	 * initial <body>, so the sprite cannot travel as plain markup. It ships as an inline script on a
	 * src-less handle instead - see get_svg_sprite_inline_js(). Same approach as FL 0.18.5.
	 *
	 * @since 0.15.0
	 */
	public function editor_canvas_svg_icons() {

		if ( ! self::is_iframed_editor_canvas() ) {
			return;
		}

		$inline_js = self::get_svg_sprite_inline_js( Sports_Leagues::dir( 'public/img/svg-icons.svg' ), 'sl-canvas-icons' );

		if ( '' === $inline_js ) {
			return;
		}

		wp_register_script( 'sl-canvas-icons', false, [], Sports_Leagues::VERSION, true );
		wp_enqueue_script( 'sl-canvas-icons' );
		wp_add_inline_script( 'sl-canvas-icons', $inline_js );
	}

	/**
	 * Whether the current "enqueue_block_assets" pass is collecting assets for the iframed editor
	 * canvas ( as opposed to the front end or the parent editor document ).
	 *
	 * _wp_get_iframed_editor_assets() forces "should_load_block_editor_scripts_and_styles" to false for
	 * the duration of its own do_action( 'enqueue_block_assets' ). In wp-admin that hook otherwise only
	 * fires from wp_common_block_scripts_and_styles(), which early-returns when the same flag is false -
	 * so inside an "enqueue_block_assets" callback the pair below is an exact test, not a heuristic.
	 *
	 * Only call from an "enqueue_block_assets" callback.
	 *
	 * @since 0.15.0
	 *
	 * @return bool
	 */
	public static function is_iframed_editor_canvas(): bool {

		return is_admin() && ! wp_should_load_block_editor_scripts_and_styles();
	}

	/**
	 * Build the inline JS that injects an SVG sprite into the current document.
	 *
	 * Shared by core and premium - both ship their own public sprite and both have to reach the canvas.
	 * The script runs while the canvas <head> is still parsing, so it appends to documentElement when
	 * there is no body yet; <use href="#id"> resolves by document-wide id lookup, so the position in the
	 * tree does not matter.
	 *
	 * @since 0.15.0
	 *
	 * @param string $sprite_file Absolute path to the SVG sprite file.
	 * @param string $marker_id   Id stamped on the injected <svg>, also used as the re-run guard.
	 *
	 * @return string Inline JS, or an empty string when the sprite is missing or unreadable.
	 */
	public static function get_svg_sprite_inline_js( string $sprite_file, string $marker_id ): string {

		if ( ! file_exists( $sprite_file ) ) {
			return '';
		}

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local plugin asset, not a remote request.
		$sprite = trim( (string) file_get_contents( $sprite_file ) );

		if ( '' === $sprite ) {
			return '';
		}

		return sprintf(
			'(function(){if(document.getElementById(%1$s)){return;}var h=document.createElement("div");h.innerHTML=%2$s;var s=h.firstElementChild;if(s){s.id=%1$s;(document.body||document.documentElement).appendChild(s);}})();',
			wp_json_encode( $marker_id ),
			wp_json_encode( $sprite, JSON_HEX_TAG | JSON_HEX_AMP )
		);
	}

	/**
	 * Load admin scripts and styles
	 */
	public function admin_enqueue_scripts() {

		// Load global styles
		if ( is_rtl() ) {
			wp_enqueue_style( 'sl_styles_global_rtl', Sports_Leagues::url( 'admin/css/global-rtl.css' ), [], Sports_Leagues::VERSION );
			wp_enqueue_style( 'sl_styles_global_rtl_extra', Sports_Leagues::url( 'admin/css/global-rtl-extra.css' ), [], Sports_Leagues::VERSION );
		} else {
			wp_enqueue_style( 'sl_styles_global', Sports_Leagues::url( 'admin/css/global.css' ), [], Sports_Leagues::VERSION );
		}

		/*
		|--------------------------------------------------------------------------
		| Global JS
		|--------------------------------------------------------------------------
		*/
		wp_enqueue_script( 'anwp-sl-js-global', Sports_Leagues::url( 'admin/js/anwp-sl-global.min.js' ), [], Sports_Leagues::VERSION, false );

		wp_localize_script(
			'anwp-sl-js-global',
			'anwpslGlobals',
			[
				'ajaxNonce'     => wp_create_nonce( 'ajax_anwpsl_nonce' ),
				'selectorHtml'  => $this->include_selector_modaal(),
				'rest_root'     => esc_url_raw( rest_url() ),
				'rest_nonce'    => wp_create_nonce( 'wp_rest' ),
				'countries'     => [],
				'teams'         => [],
				'seasons'       => [],
				'leagues'       => [],
				'optionsLoaded' => false,
				'context_l10n'  => [
					'team'       => esc_html__( 'Team', 'sports-leagues' ),
					'game'       => esc_html__( 'Game', 'sports-leagues' ),
					'player'     => esc_html__( 'Player', 'sports-leagues' ),
					'tournament' => esc_html__( 'Tournament', 'sports-leagues' ),
					'stage'      => esc_html__( 'Stage', 'sports-leagues' ),
				],
			]
		);

		/*
		|--------------------------------------------------------------------------
		| Select2 - 4.0.13
		|
		| @license  MIT
		| @link     https://select2.github.io
		|--------------------------------------------------------------------------
		*/
		wp_enqueue_script( 'anwp-select2', Sports_Leagues::url( 'vendor/select2/select2.full.min.js' ), [ 'jquery' ], '4.0.13', false );
		wp_enqueue_style( 'anwp-select2', Sports_Leagues::url( 'vendor/select2/select2.min.css' ), [], '4.0.13' );

		// Load styles and scripts (limit to plugin pages)
		$current_screen = get_current_screen();

		$game_events_screen = Sports_Leagues_Admin_UI::screen_id( 'sports_leagues_event' );

		$plugin_pages = array_merge(
			[
				'sl_player',
				'sl_team',
				'sl_venue',
				'sl_tournament',
				'sl_standing',
				'sl_game',
				'sl_official',
				'sl_staff',
				'toplevel_page_sports-leagues',

				// Game Admin List
				'edit-sl_game',

				// Tournament Admin List
				'edit-sl_tournament',

				// Leagues list + Add / Edit League (0.15.0 5d.1)
				'edit-sl_league',
			],
			// Pages under the Sports Leagues menu (screen ids from their registration, 0.15.0).
			Sports_Leagues_Admin_UI::screen_ids(
				[
					'support',
					'sl-standing-settings',
					'sl-toolbox',
					'sports_leagues_event',
					'sl-import-tool',
					'sl-player-stats',
					'sl-shortcodes',
					'sl-configurator',
				]
			)
		);

		/**
		 * Filters plugin pages.
		 *
		 * @param array $plugin_pages List of plugin pages to load styles.
		 *
		 * @since 0.1.0
		 */
		$plugin_pages = apply_filters( 'sports-leagues/admin/plugin_pages', $plugin_pages );

		if ( $game_events_screen === $current_screen->id ) {
			wp_enqueue_media();
		}

		// Load Common files
		if ( in_array( $current_screen->id, $plugin_pages, true ) ) {

			/*
			|--------------------------------------------------------------------------
			| CSS Styles
			|--------------------------------------------------------------------------
			*/
			if ( is_rtl() ) {
				wp_enqueue_style( 'sl_styles_rtl', Sports_Leagues::url( 'admin/css/styles-rtl.min.css' ), [], Sports_Leagues::VERSION );
			} else {
				wp_enqueue_style( 'sl_styles', Sports_Leagues::url( 'admin/css/styles.min.css' ), [], Sports_Leagues::VERSION );
			}

			/*
			|--------------------------------------------------------------------------
			| Migration CSS (deprecated Bootstrap grid from anwp-css)
			|
			| Provides .anwp-row, .anwp-col-*, .anwp-container classes for admin pages
			| that still use Bootstrap-style grid layout.
			|
			| @since 0.14.1
			| @deprecated Will be removed when all admin pages migrate to CSS Grid.
			|--------------------------------------------------------------------------
			*/
			wp_enqueue_style( 'sl_migration', Sports_Leagues::url( 'admin/css/styles-migration.min.css' ), [], Sports_Leagues::VERSION );

			wp_enqueue_style( 'microtip', Sports_Leagues::url( 'admin/css/microtip.min.css' ), [], Sports_Leagues::VERSION );

			/*
			|--------------------------------------------------------------------------
			| FlatPickr Styles
			|--------------------------------------------------------------------------
			*/
			wp_enqueue_style( 'sl_flatpickr', Sports_Leagues::url( 'admin/css/flatpickr.min.css' ), [], '4.6.3' );
			wp_enqueue_style( 'sl_flatpickr_theme', Sports_Leagues::url( 'admin/css/flatpickr_airbnb.css' ), [], '4.6.3' );

			/*
			|--------------------------------------------------------------------------
			| Toastr
			|
			| @license  MIT
			| @link     https://github.com/CodeSeven/toastr
			|--------------------------------------------------------------------------
			*/
			wp_enqueue_script( 'toastr', Sports_Leagues::url( 'vendor/toastr/toastr.min.js' ), [], '2.1.4', false ); // ToDo deprecated - will be removed soon (replaced with notyf)

			/*
			|--------------------------------------------------------------------------
			| notyf
			|
			| @license  MIT
			| @link     https://github.com/caroso1222/notyf
			|--------------------------------------------------------------------------
			*/
			wp_enqueue_script( 'notyf', Sports_Leagues::url( 'vendor/notyf/notyf.min.js' ), [], '3.10.0', false );

			/*
			|--------------------------------------------------------------------------
			| Tippy.js
			| * (c) atomiks
			| * MIT
			|--------------------------------------------------------------------------
			*/
			wp_enqueue_script( 'tippy', Sports_Leagues::url( 'vendor/tippy/tippy-bundle.umd.min.js' ), [ 'popperjs' ], '6.2.3', true );
			wp_enqueue_style( 'tippy-light-border', Sports_Leagues::url( 'vendor/tippy/light-border.css' ), [], '6.1.1' );

			/*
			|--------------------------------------------------------------------------
			| Popper.js (UMD)
			| * (c) Federico Zivolo
			| * MIT
			|--------------------------------------------------------------------------
			*/
			wp_enqueue_script( 'popperjs', Sports_Leagues::url( 'vendor/popperjs/popper.min.js' ), [], '2.2.3', true );

			/*
			|--------------------------------------------------------------------------
			| Main admin JS
			|--------------------------------------------------------------------------
			*/
			wp_enqueue_script( 'sl_admin', Sports_Leagues::url( 'admin/js/sl-admin.min.js' ), [ 'jquery', 'underscore', 'jquery-ui-sortable' ], Sports_Leagues::VERSION, true );

			wp_localize_script(
				'sl_admin',
				'anwp',
				[
					'rest_root'   => esc_url_raw( rest_url() ),
					'rest_nonce'  => wp_create_nonce( 'wp_rest' ),
					'admin_url'   => admin_url(),
					'spinner_url' => admin_url( '/images/spinner.gif' ),
				]
			);

			wp_localize_script( 'sl_admin', 'sl_admin_l10n', $this->plugin->data->get_l10n_admin() );

			// Circle flags in the admin Vue apps (src/vue/components/AppFlag.vue)
			wp_localize_script(
				'sl_admin',
				'sl_admin_flags',
				[
					'sprite_url' => $this->plugin->helper->get_flags_sprite_url(),
					'symbols'    => $this->plugin->data->get_available_circle_flags(),
				]
			);

			/*
			|--------------------------------------------------------------------------
			| Load Apps
			|--------------------------------------------------------------------------
			*/
			$this->app_scripts_loader( $current_screen->id );
		}

		// Leaflet for the venue editor's map picker only
		if ( 'sl_venue' === $current_screen->id ) {
			Sports_Leagues_Venue_Map::enqueue_assets();
		}
	}

	public function app_scripts_loader( $current_screen_id ) {

		wp_register_script( 'vuejs-sl-3', Sports_Leagues::url( 'vendor/vuejs/vue.runtime.global.prod.min.js' ), [], Sports_Leagues::VERSION, false );

		$loader_data = [];

		if ( in_array( $current_screen_id, Sports_Leagues_Admin_UI::screen_ids( [ 'sl-configurator', 'sl-player-stats', 'sports_leagues_event', 'sl-standing-settings' ] ), true ) ) {
			/*
			|--------------------------------------------------------------------------
			| Sport Setup (Sport, Stats, Game Events + Standing Rules tabs)
			|--------------------------------------------------------------------------
			*/
			$loader_data['src']          = Sports_Leagues::url( 'admin/js/app/sport-setup.min.js' );
			$loader_data['deps']         = [ 'vuejs-sl-3', 'wp-i18n' ];
			$loader_data['translations'] = true;

		} elseif ( 'sl_team' === $current_screen_id ) {
			/*
			|--------------------------------------------------------------------------
			| Team Edit (0.15.0 5b.1a): the editor, then the roster app it hosts until 5b.1b
			|--------------------------------------------------------------------------
			*/
			$loader_data['src']          = Sports_Leagues::url( 'admin/js/app/team.min.js' );
			$loader_data['deps']         = [ 'vuejs-sl-3', 'sl_admin', 'wp-i18n' ];
			$loader_data['translations'] = true;

			wp_enqueue_editor();
			wp_enqueue_media();
		} elseif ( isset( Sports_Leagues_Person_Editor::KINDS[ $current_screen_id ] ) ) {
			/*
			|--------------------------------------------------------------------------
			| Player / Staff / Official Edit (0.15.0 5b.2a): one editor, `kind` per post type
			|--------------------------------------------------------------------------
			*/
			$loader_data['src']          = Sports_Leagues::url( 'admin/js/app/person.min.js' );
			$loader_data['deps']         = [ 'vuejs-sl-3', 'sl_admin', 'wp-i18n' ];
			$loader_data['translations'] = true;

			wp_enqueue_editor();
			wp_enqueue_media();
		} elseif ( 'sl_venue' === $current_screen_id ) {
			/*
			|--------------------------------------------------------------------------
			| Venue Edit (0.15.0 5d.2): the person editor's layout + the map picker
			|--------------------------------------------------------------------------
			*/
			$loader_data['src']          = Sports_Leagues::url( 'admin/js/app/venue.min.js' );
			$loader_data['deps']         = [ 'vuejs-sl-3', 'sl_admin', 'wp-i18n', 'anwp-sl-leaflet' ];
			$loader_data['translations'] = true;

			wp_enqueue_editor();
			wp_enqueue_media();
		} elseif ( 'edit-sl_game' === $current_screen_id ) {
			/*
			|--------------------------------------------------------------------------
			| Games list (0.15.0 5b.3b): filter bar, Add result and notice islands
			|--------------------------------------------------------------------------
			*/
			$loader_data['src']          = Sports_Leagues::url( 'admin/js/app/games-list.min.js' );
			$loader_data['deps']         = [ 'vuejs-sl-3', 'sl_admin', 'wp-i18n' ];
			$loader_data['translations'] = true;
		} elseif ( 'edit-sl_league' === $current_screen_id ) {
			/*
			|--------------------------------------------------------------------------
			| Leagues list + Add / Edit League (0.15.0 5d.1): the Country combobox island
			|--------------------------------------------------------------------------
			*/
			$loader_data['src']          = Sports_Leagues::url( 'admin/js/app/league.min.js' );
			$loader_data['deps']         = [ 'vuejs-sl-3', 'sl_admin', 'jquery', 'wp-i18n' ];
			$loader_data['translations'] = true;
		} elseif ( 'sl_tournament' === $current_screen_id ) {
			/*
			|--------------------------------------------------------------------------
			| Tournament Edit (0.15.0 5b.4b): one editor for free + premium
			|--------------------------------------------------------------------------
			*/
			$loader_data['src']          = Sports_Leagues::url( 'admin/js/app/tournament.min.js' );
			$loader_data['deps']         = [ 'vuejs-sl-3', 'sl_admin', 'wp-i18n' ];
			$loader_data['translations'] = true;

			wp_enqueue_editor();
			wp_enqueue_media();
		} elseif ( 'sl_game' === $current_screen_id && in_array( sports_leagues()->game->get_current_game_screen()['screen'] ?? '', [ 'editor', 'setup', 'structure' ], true ) ) {
			/*
			|--------------------------------------------------------------------------
			| Game Edit (0.15.0 5b.5b) + the setup card for a new game / Change Structure (5b.5e-3)
			|--------------------------------------------------------------------------
			*/
			$loader_data['src']          = Sports_Leagues::url( 'admin/js/app/game.min.js' );
			$loader_data['deps']         = [ 'vuejs-sl-3', 'sl_admin', 'wp-i18n' ];
			$loader_data['translations'] = true;

			// Text and Media (5b.5e-1): CMB2's wp_editor() used to bring these.
			if ( sports_leagues()->game->get_editor_post() ) {
				wp_enqueue_editor();
				wp_enqueue_media();
			}
		} elseif ( 'sl_standing' === $current_screen_id ) {
			/*
			|--------------------------------------------------------------------------
			| Standing
			|--------------------------------------------------------------------------
			*/
			if ( 'yes' !== get_post_meta( get_the_ID(), '_sl_fixed', true ) ) {
				$loader_data['src'] = Sports_Leagues::url( 'admin/js/app/standing-setup.min.js' );
			} else {
				$loader_data['src']  = Sports_Leagues::url( 'admin/js/app/standing.min.js' );
				$loader_data['deps'] = [ 'vuejs-sl-3', 'sl_admin', 'wp-color-picker', 'wp-i18n' ];

				// Ranking and Columns (5d.3r r.3) reuses the Standing Rules tab's rows + column dialog, whose strings are wp.i18n.
				$loader_data['translations'] = true;
				wp_enqueue_style( 'wp-color-picker' );

				// Table notes editor (5d.3): CMB2's wp_editor() used to bring these.
				wp_enqueue_editor();
				wp_enqueue_media();
			}
		}

		/**
		 * Modify App loader scripts and data
		 *
		 * @since 0.11.1
		 *
		 * @param array $loader_data
		 * @param string $current_screen_id
		 */
		$loader_data = apply_filters( 'sports-leagues/admin/app_js_loader', $loader_data, $current_screen_id );

		/*
		|--------------------------------------------------------------------------
		| Try to load script
		|--------------------------------------------------------------------------
		*/
		if ( is_array( $loader_data ) && ! empty( $loader_data['src'] ) ) {
			$script_data = wp_parse_args(
				$loader_data,
				[
					'src'       => '',
					'deps'      => [ 'vuejs-sl-3', 'sl_admin' ],
					'in_footer' => true,
				]
			);

			wp_enqueue_script( 'sl-admin-vue', $script_data['src'], $script_data['deps'], Sports_Leagues::VERSION, $script_data['in_footer'] );

			// wp.i18n strings: WP looks the JSON up by the md5 of the unminified path (admin/js/app/{name}.js).
			if ( ! empty( $script_data['translations'] ) ) {
				wp_set_script_translations( 'sl-admin-vue', 'sports-leagues', Sports_Leagues::dir( 'languages' ) );
			}
		}

		/*
		|--------------------------------------------------------------------------
		| Admin App
		|--------------------------------------------------------------------------
		*/
		$admin_app_pages   = Sports_Leagues_Admin_UI::screen_ids( [ 'sl-import-tool', 'sl-toolbox' ] );
		$admin_app_pages[] = 'sl_game';

		// Dashboard (board 4): What's new folds with WP's postbox.js, which keeps the state per user.
		if ( 'toplevel_page_sports-leagues' === $current_screen_id ) {
			wp_enqueue_script( 'postbox' );
		}

		if ( in_array( $current_screen_id, $admin_app_pages, true ) ) {
			wp_enqueue_script( 'sl-admin-core-app', Sports_Leagues::url( 'admin/js/admin-core.min.js' ), [ 'wp-i18n' ], Sports_Leagues::VERSION, true );

			// Data Import grid strings (wp.i18n). WP looks the JSON up as "sports-leagues-{locale}-{md5 of admin/js/admin-core.js}.json":
			// in bundled mode script_translations_relative_path() keeps that name (SL-BUG-153).
			wp_set_script_translations( 'sl-admin-core-app', 'sports-leagues', Sports_Leagues::dir( 'languages' ) );
		}
	}

	/**
	 * Load selector modal
	 *
	 * @return string
	 * @since 0.9.0
	 */
	public function include_selector_modaal(): string {
		ob_start();
		?>
		<div sl-x-data sl-x-cloak sl-x-show="$store.selectorSLModal.isOpen" sl-x-trap.inert.noscroll="$store.selectorSLModal.isOpen" class="anwp-d-flex--noimp sl-x-modal">
			<div sl-x-show="$store.selectorSLModal.isOpen" class="anwp-d-flex--noimp sl-x-modal__wrapper">
				<div class="sl-x-modal__header">
					<h3 style="margin: 0">SL Selector: <span sl-x-text="$store.selectorSLModal.contextHeader"></span></h3>
				</div>

				<div sl-x-on:click="$store.selectorSLModal.closeModal()" class="sl-x-modal__close-button">
					<span>X</span>
				</div>

				<div class="sl-x-modal__section sl-x-modal__search-bar">
					<div class="sl-x-modal__bar-group anwp-mr-2 anwp-mt-2">
						<label for="sl-x-modal__field__search"><?php echo esc_html__( 'start typing name or title ...', 'sports-leagues' ); ?></label>
						<input sl-x-on:input.debounce="$store.selectorSLModal.sendSearchRequest()" sl-x-model="$store.selectorSLModal.s" name="s" type="text" id="sl-x-modal__field__search" value="" class="sl-shortcode-attr code">
					</div>
					<div sl-x-show="['player'].includes( $store.selectorSLModal.context ) && ! $store.selectorSLModal.isLoadingGlobals" class="sl-x-modal__bar-group anwp-mr-2 anwp-mt-2">
						<div class="anwp-d-flex--noimp">
							<label for="sl-x-modal__field__club"><?php echo esc_html__( 'Team', 'sports-leagues' ); ?></label>
							<span class="anwp-d-flex--noimp sl-x-modal__clear-filter"
								sl-x-on:click="$store.selectorSLModal.clearFilter('teams')"
								sl-x-show="$store.selectorSLModal.filterValues['teams']">X</span>
						</div>
						<select name="teams" id="sl-x-modal__field__club" class="sl-x-modal__select">
							<option value="">- select -</option>
						</select>
					</div>
					<div sl-x-show="['game'].includes( $store.selectorSLModal.context ) && ! $store.selectorSLModal.isLoadingGlobals" class="sl-x-modal__bar-group anwp-mr-2 anwp-mt-2">
						<div class="anwp-d-flex--noimp">
							<label for="sl-x-modal__field__club-home"><?php echo esc_html__( 'Team A', 'sports-leagues' ); ?></label>
							<span class="anwp-d-flex--noimp sl-x-modal__clear-filter"
								sl-x-on:click="$store.selectorSLModal.clearFilter('team_a')"
								sl-x-show="$store.selectorSLModal.filterValues['team_a']">X</span>
						</div>
						<select name="team_a" id="sl-x-modal__field__club-home" class="sl-x-modal__select">
							<option value="">- select -</option>
						</select>
					</div>
					<div sl-x-show="['game'].includes( $store.selectorSLModal.context ) && ! $store.selectorSLModal.isLoadingGlobals" class="sl-x-modal__bar-group anwp-mr-2 anwp-mt-2">
						<div class="anwp-d-flex--noimp">
							<label for="sl-x-modal__field__club-away"><?php echo esc_html__( 'Team B', 'sports-leagues' ); ?></label>
							<span class="anwp-d-flex--noimp sl-x-modal__clear-filter"
								sl-x-on:click="$store.selectorSLModal.clearFilter('team_b')"
								sl-x-show="$store.selectorSLModal.filterValues['team_b']">X</span>
						</div>
						<select name="team_b" id="sl-x-modal__field__club-away" class="sl-x-modal__select">
							<option value="">- select -</option>
						</select>
					</div>
					<div sl-x-show="['game','tournament'].includes( $store.selectorSLModal.context ) && ! $store.selectorSLModal.isLoadingGlobals" class="sl-x-modal__bar-group anwp-mr-2 anwp-mt-2">
						<div class="anwp-d-flex--noimp">
							<label for="sl-x-modal__field__season">
								<?php echo esc_html__( 'Season', 'sports-leagues' ); ?>
							</label>
							<span class="anwp-d-flex--noimp sl-x-modal__clear-filter"
								sl-x-on:click="$store.selectorSLModal.clearFilter('seasons')"
								sl-x-show="$store.selectorSLModal.filterValues['seasons']">X</span>
						</div>

						<select name="seasons" id="sl-x-modal__field__season" class="sl-x-modal__select"></select>
					</div>
					<div sl-x-show="['tournament'].includes( $store.selectorSLModal.context ) && ! $store.selectorSLModal.isLoadingGlobals" class="sl-x-modal__bar-group anwp-mr-2 anwp-mt-2">
						<div class="anwp-d-flex--noimp">
							<label for="sl-x-modal__field__league"><?php echo esc_html__( 'League', 'sports-leagues' ); ?></label>
							<span class="anwp-d-flex--noimp sl-x-modal__clear-filter"
								sl-x-on:click="$store.selectorSLModal.clearFilter('leagues')"
								sl-x-show="$store.selectorSLModal.filterValues['leagues']">X</span>
						</div>
						<select name="leagues" id="sl-x-modal__field__league" class="sl-x-modal__select"></select>
					</div>
					<div sl-x-show="['player','team'].includes( $store.selectorSLModal.context ) && ! $store.selectorSLModal.isLoadingGlobals" class="sl-x-modal__bar-group anwp-mr-2 anwp-mt-2">
						<div class="anwp-d-flex--noimp">
							<label for="sl-x-modal__field__country"><?php echo esc_html__( 'Country/Nationality', 'sports-leagues' ); ?></label>
							<span class="anwp-d-flex--noimp sl-x-modal__clear-filter"
								sl-x-on:click="$store.selectorSLModal.clearFilter('countries')"
								sl-x-show="$store.selectorSLModal.filterValues['countries']">X</span>
						</div>
						<select name="countries" id="sl-x-modal__field__country" class="sl-x-modal__select"></select>
					</div>
					<div sl-x-show="['game'].includes( $store.selectorSLModal.context )" class="sl-x-modal__bar-group anwp-mr-2 anwp-mt-2">
						<div class="anwp-d-flex--noimp">
							<label for="anwp-x-modal__field__date"><?php echo esc_html__( 'Date', 'sports-leagues' ); ?></label>
						</div>
						<input sl-x-on:change="$store.selectorSLModal.sendSearchRequest()" sl-x-model="$store.selectorSLModal.date" name="date" type="date" id="anwp-x-modal__field__date" value="" class="sl-shortcode-attr code">
					</div>
					<div sl-x-show="$store.selectorSLModal.isLoadingGlobals" class="anwp-mt-2 anwp-d-flex--noimp anwp-align-items-center">
						<span class="spinner is-active" style="float: none; margin-top: 0;"></span>
					</div>
				</div>

				<div class="sl-x-modal__section sl-x-modal__section--secondary">
					<h4 style="margin: 0"><?php echo esc_html__( 'Selected Values', 'sports-leagues' ); ?>
						<span sl-x-show="$store.selectorSLModal.single"> (max - 1)</span>:
						<span sl-x-bind:class="$store.selectorSLModal.isLoadingInitial? 'is-active' : ''" class="spinner" style="float: none; margin-top: 0;"></span>
					</h4>
					<div sl-x-show="$store.selectorSLModal.selectedItems.length" sl-x-transition class="sl-x-modal__selected-wrapper">
						<template sl-x-for="selectedItem in $store.selectorSLModal.selectedItems">
							<div class="sl-x-modal__selected-item">
								<img sl-x-show="selectedItem.img" sl-x-bind:src="selectedItem.img" class="anwp-mr-2" alt="logo" style="width: 25px; height: 25px; object-fit: contain;" />
								<span sl-x-text="selectedItem.title"></span>
								<button sl-x-on:click="$store.selectorSLModal.removeSelected( selectedItem.id )"
									type="button" class="button button-small">
									X
								</button>
							</div>
						</template>
					</div>
					<div sl-x-show="!$store.selectorSLModal.selectedItems.length">
						- <?php echo esc_html__( 'none', 'sports-leagues' ); ?> -
					</div>
				</div>

				<div class="sl-x-modal__section sl-x-modal__section-main">
					<table sl-x-show="$store.selectorSLModal.rows.length && !$store.selectorSLModal.isLoadingContent" class="wp-list-table widefat striped table-view-list">
						<thead>
						<tr sl-x-show="$store.selectorSLModal.columns.length">
							<td class="manage-column check-column"></td>
							<template sl-x-for="column in $store.selectorSLModal.columns">
								<td class="manage-column" sl-x-text="column.title"></td>
							</template>
						</tr>
						</thead>

						<tbody>
						<template sl-x-for="row in $store.selectorSLModal.rows">
							<tr>
								<td>
									<button
										sl-x-on:click="$store.selectorSLModal.addToSelected( row.id, row.title, row.img || '' )"
										sl-x-bind:disabled="$store.selectorSLModal.selectedItemIds.includes( row.id )"
										type="button" class="button button-small sl-x-modal__section-action">
										+
									</button>
								</td>
								<template sl-x-for="column in $store.selectorSLModal.columns">
									<td sl-x-bind:class="'img' === column.slug ? 'anwp-w-10' : ''">
										<template sl-x-if="'img' === column.slug && row.img">
											<img sl-x-bind:src="row.img" class="anwp-admin-table-league-logo" alt="logo" style="width: 30px; height: 30px; object-fit: contain;" />
										</template>
										<template sl-x-if="'flag' === column.slug && row.flag">
											<svg class="fl-flag--rounded " width="25" height="25">
												<use sl-x-bind:href="row.flag"></use>
											</svg>
										</template>
										<template sl-x-if="'img' !== column.slug && 'flag' !== column.slug">
											<span sl-x-text="row[column.slug]"></span>
										</template>
									</td>
								</template>
							</tr>
						</template>
						</tbody>

						<tfoot>
						<tr>
							<td class="manage-column check-column"></td>
							<template sl-x-for="column in $store.selectorSLModal.columns">
								<td class="manage-column" sl-x-text="column.title"></td>
							</template>
						</tr>
						</tfoot>
					</table>
					<div sl-x-show="!$store.selectorSLModal.rows.length && !$store.selectorSLModal.isLoadingContent"
						class="anwp-alert-warning">- <?php echo esc_html__( 'nothing found', 'sports-leagues' ); ?> -
					</div>
				</div>
				<span sl-x-show="$store.selectorSLModal.isLoadingContent"
					sl-x-bind:class="$store.selectorSLModal.isLoadingContent? 'is-active' : ''"
					class="spinner sl-x-modal__spinner"></span>


				<div class="sl-x-modal__footer">
					<button sl-x-on:click="$store.selectorSLModal.closeModal()" class="button">
						<?php echo esc_html__( 'Cancel', 'sports-leagues' ); ?>
					</button>
					<button sl-x-on:click="$store.selectorSLModal.insertSelected()" class="button button-primary anwp-ml-2">
						<?php echo esc_html__( 'Insert', 'sports-leagues' ); ?>
					</button>
				</div>
			</div>
		</div>
		<?php
		return ob_get_clean();
	}


	/**
	 * Public styles in the block editor - the parent document and the WP 7.1 iframed canvas.
	 *
	 * "enqueue_block_assets" is the only hook that reaches the canvas. WP fires it once per editor
	 * document, each time against its own WP_Styles, so each gets one copy of the inline CSS - no
	 * "run once" guard ( the canvas pass runs first and would starve the parent ).
	 * The front end keeps "wp_enqueue_scripts": there "enqueue_block_assets" fires from
	 * wp_common_block_scripts_and_styles(), ahead of the theme's sheets, and would change the cascade.
	 *
	 * @since 0.15.0
	 */
	public function editor_enqueue_styles() {

		if ( ! is_admin() ) {
			return;
		}

		$this->public_enqueue_styles();
	}

	/**
	 * Load public styles.
	 *
	 * @since 0.15.0
	 */
	public function public_enqueue_styles() {

		/*
		|--------------------------------------------------------------------------
		| Basic Styles
		|--------------------------------------------------------------------------
		*/
		$dynamic_css = $this->plugin->customizer->get_customizer_css();

		// Layout Builder 2 look ( tokens + the blocks the classic pages share with Premium ).
		wp_enqueue_style( self::LB_STYLE, Sports_Leagues::url( is_rtl() ? 'public/css/lb-rtl.min.css' : 'public/css/lb.min.css' ), [], Sports_Leagues::VERSION );
		Sports_Leagues_Look::add_inline_css( self::LB_STYLE );

		if ( is_rtl() ) {
			wp_enqueue_style( 'sl_styles_rtl', Sports_Leagues::url( 'public/css/styles-rtl.min.css' ), [], Sports_Leagues::VERSION );

			if ( $dynamic_css ) {
				wp_add_inline_style( 'sl_styles_rtl', wp_strip_all_tags( $dynamic_css ) );
			}

			Sports_Leagues_Dark_Mode::add_inline_css( 'sl_styles_rtl' );
		} else {
			wp_enqueue_style( 'sl_styles', Sports_Leagues::url( 'public/css/styles.min.css' ), [], Sports_Leagues::VERSION );

			if ( $dynamic_css ) {
				wp_add_inline_style( 'sl_styles', wp_strip_all_tags( $dynamic_css ) );
			}

			Sports_Leagues_Dark_Mode::add_inline_css( 'sl_styles' );
		}

		/*
		|--------------------------------------------------------------------------
		| Legacy CSS (optional, for backward compatibility)
		|--------------------------------------------------------------------------
		*/
		$this->maybe_load_legacy_css();

		/*
		|--------------------------------------------------------------------------
		| World Flags Sprite
		|--------------------------------------------------------------------------
		*/
		if ( 'legacy' === sports_leagues()->customizer->get_value( 'general', 'flags' ) ) {
			wp_enqueue_style( 'sl_flags', Sports_Leagues::url( 'vendor/world-flags-sprite/stylesheets/flags32.css' ), [], Sports_Leagues::VERSION );
			wp_enqueue_style( 'sl_flags_16', Sports_Leagues::url( 'vendor/world-flags-sprite/stylesheets/flags16.css' ), [], Sports_Leagues::VERSION );
		}

		/*
		|--------------------------------------------------------------------------
		| Additional Inline CSS
		|--------------------------------------------------------------------------
		*/
		$inline_css = [
			'[sl-x-cloak] { display: none !important; }', // AlpineJS support
			'body:not(.editor-styles-wrapper) .sl-not-ready {opacity: 0; transition: opacity 0.5s ease; visibility: hidden;}', // Hide some content before DOM loaded (never in the iframed editor canvas - it doesn't get .sl-ready)
			'body.sl-ready .sl-not-ready {opacity: 1; visibility: visible;}',
		];

		wp_add_inline_style( is_rtl() ? 'sl_styles_rtl' : 'sl_styles', implode( ' ', $inline_css ) );
	}

	/**
	 * Public scripts in the block editor - the parent document and the WP 7.1 iframed canvas.
	 *
	 * Same shape as editor_enqueue_styles(): the bundle runs inside the canvas, where the block
	 * previews live ( listeners bound in the parent never see the canvas DOM ). One copy of the
	 * inline "window.AnWPSL" per editor document, no "run once" guard. The front end keeps
	 * "wp_enqueue_scripts": "enqueue_block_assets" fires there ahead of the theme's scripts.
	 *
	 * @since 0.15.0
	 */
	public function editor_enqueue_scripts() {

		if ( ! is_admin() ) {
			return;
		}

		$this->public_enqueue_scripts();
	}

	/**
	 * Data for the public "window.AnWPSL" object - shared by the core and premium bundles.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public function get_public_js_data(): array {
		return [
			'ajax_url'     => admin_url( 'admin-ajax.php' ),
			'spinner_url'  => admin_url( '/images/spinner.gif' ),
			'loader'       => includes_url( 'js/tinymce/skins/lightgray/img/loader.gif' ),
			'public_nonce' => wp_create_nonce( 'sl-public-nonce' ),
			'rest_root'    => esc_url_raw( rest_url() ),
			'native_yt'    => in_array( Sports_Leagues_Options::get_value( 'preferred_video_player' ), [ 'youtube', 'mixed' ], true ) ? 'yes' : '',
			// Plyr's icon sprite and blank video ship in core ( Plyr's defaults load them from cdn.plyr.io ).
			'plyr_url'     => Sports_Leagues::url( 'vendor/plyr/' ),
		];
	}

	/**
	 * Load public scripts.
	 *
	 * Styles are in public_enqueue_styles().
	 *
	 * @since 0.1.0
	 */
	public function public_enqueue_scripts() {

		/*
		|--------------------------------------------------------------------------
		| Plyr
		| @licence - MIT
		| @url - https://plyr.io/
		|--------------------------------------------------------------------------
		*/
		if ( apply_filters( 'sports-leagues/config/load_plyr', true ) && 'youtube' !== Sports_Leagues_Options::get_value( 'preferred_video_player' ) ) {
			wp_register_script( 'plyr', Sports_Leagues::url( 'vendor/plyr/plyr.polyfilled.min.js' ), [], '3.8.3', false );
			wp_register_style( 'plyr', Sports_Leagues::url( 'vendor/plyr/plyr.css' ), [], '3.8.3' );
		}

		/*
		|--------------------------------------------------------------------------
		| Justified Gallery
		|--------------------------------------------------------------------------
		*/
		wp_register_script( 'anwp-sl-justified-gallery', Sports_Leagues::url( 'vendor/flickr-justified-gallery/fjGallery.min.js' ), [], Sports_Leagues::VERSION, true );
		wp_register_script( 'anwp-sl-justified-gallery-modal', Sports_Leagues::url( 'vendor/baguette-box/baguetteBox.min.js' ), [], Sports_Leagues::VERSION, true );

		/*
		|--------------------------------------------------------------------------
		| Data Tables
		| @license: MIT - https://datatables.net/
		|--------------------------------------------------------------------------
		*/
		wp_register_style( 'anwp-data-tables', Sports_Leagues::url( 'vendor/datatables/datatables.min.css' ), [], Sports_Leagues::VERSION );
		wp_register_script( 'anwp-data-tables', Sports_Leagues::url( 'vendor/datatables/datatables.min.js' ), [ 'jquery' ], Sports_Leagues::VERSION, false );
		wp_register_script( 'sl-data-tables', Sports_Leagues::url( 'public/js/sl-datatables.min.js' ), [ 'anwp-data-tables' ], Sports_Leagues::VERSION, false );

		/*
		|--------------------------------------------------------------------------
		| Main JS
		|--------------------------------------------------------------------------
		*/
		wp_enqueue_script( 'anwp-sl-public', Sports_Leagues::url( 'public/js/sl-public.min.js' ), [], Sports_Leagues::VERSION, true );

		// sl_l10n
		wp_add_inline_script(
			'anwp-sl-public',
			'window.AnWPSL = ' . wp_json_encode( $this->get_public_js_data() ),
			'before'
		);
	}

	/**
	 * Conditionally load legacy CSS files for backward compatibility.
	 *
	 * @since 0.14.1
	 */
	protected function maybe_load_legacy_css() {

		/*
		|--------------------------------------------------------------------------
		| Legacy Bootstrap CSS (for backwards compatibility)
		|--------------------------------------------------------------------------
		*/
		$load_legacy_bootstrap = 'no' !== Sports_Leagues_Customizer::get_value( 'advanced_css', 'load_legacy_bootstrap', '' );

		/**
		 * Filter whether to load legacy Bootstrap CSS.
		 *
		 * @since 0.14.1
		 *
		 * @param bool $load_legacy_bootstrap Whether to load legacy Bootstrap CSS.
		 */
		$load_legacy_bootstrap = apply_filters( 'sports-leagues/assets/load_legacy_bootstrap', $load_legacy_bootstrap );

		if ( $load_legacy_bootstrap ) {
			if ( is_rtl() ) {
				wp_enqueue_style( 'sl_legacy_bootstrap_rtl', Sports_Leagues::url( 'public/css/styles-legacy-bootstrap-rtl.min.css' ), [ 'sl_styles_rtl' ], Sports_Leagues::VERSION );
			} else {
				wp_enqueue_style( 'sl_legacy_bootstrap', Sports_Leagues::url( 'public/css/styles-legacy-bootstrap.min.css' ), [ 'sl_styles' ], Sports_Leagues::VERSION );
			}

			/**
			 * Fires after legacy Bootstrap CSS is enqueued.
			 *
			 * @since 0.14.1
			 */
			do_action( 'sports-leagues/legacy_bootstrap_enqueued' );
		}

		/*
		|--------------------------------------------------------------------------
		| Legacy Grid CSS (for backwards compatibility)
		|--------------------------------------------------------------------------
		*/
		$load_legacy_grid = 'no' !== Sports_Leagues_Customizer::get_value( 'advanced_css', 'load_legacy_grid', '' );

		/**
		 * Filter whether to load legacy Grid CSS.
		 *
		 * @since 0.14.1
		 *
		 * @param bool $load_legacy_grid Whether to load legacy Grid CSS.
		 */
		$load_legacy_grid = apply_filters( 'sports-leagues/assets/load_legacy_grid', $load_legacy_grid );

		if ( $load_legacy_grid ) {
			if ( is_rtl() ) {
				wp_enqueue_style( 'sl_legacy_grid_rtl', Sports_Leagues::url( 'public/css/styles-legacy-grid-rtl.min.css' ), [ 'sl_styles_rtl' ], Sports_Leagues::VERSION );
			} else {
				wp_enqueue_style( 'sl_legacy_grid', Sports_Leagues::url( 'public/css/styles-legacy-grid.min.css' ), [ 'sl_styles' ], Sports_Leagues::VERSION );
			}

			/**
			 * Fires after legacy Grid CSS is enqueued.
			 *
			 * @since 0.14.1
			 */
			do_action( 'sports-leagues/legacy_grid_enqueued' );
		}
	}
}
