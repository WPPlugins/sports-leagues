<?php
/**
 * Sports Leagues Text.
 *
 * The public texts a site can reword ( Settings › Text and Labels, 0.15.0 Phase 5c.3a ), stored
 * in the `sports_leagues_text` row as key => text. An empty key reads the translated default.
 *
 * @since   0.5.14
 * @package Sports_Leagues
 */

/**
 * Sports_Leagues_Text class.
 */
class Sports_Leagues_Text {

	/**
	 * Parent plugin class.
	 *
	 * @var    Sports_Leagues
	 */
	protected $plugin = null;

	/**
	 * Option key.
	 *
	 * @var    string
	 */
	protected static $key = 'sports_leagues_text';

	/**
	 * Constructor.
	 *
	 * @param  Sports_Leagues $plugin Main plugin object.
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;
	}

	/**
	 * The groups of the Text and Labels panel, in order: id => label. Premium adds `live`.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public static function get_groups(): array {

		$groups = [
			'game'       => __( 'Game', 'sports-leagues' ),
			'team'       => __( 'Team', 'sports-leagues' ),
			'player'     => __( 'Player', 'sports-leagues' ),
			'staff'      => __( 'Staff', 'sports-leagues' ),
			'official'   => __( 'Official', 'sports-leagues' ),
			'tournament' => __( 'Tournament', 'sports-leagues' ),
			'venue'      => __( 'Venue', 'sports-leagues' ),
			'shortcodes' => __( 'Shortcodes and widgets', 'sports-leagues' ),
		];

		/**
		 * Filters the groups of the Text and Labels panel.
		 *
		 * @since 0.15.0
		 *
		 * @param array $groups Group id => label, in order.
		 */
		return (array) apply_filters( 'sports-leagues/text/groups', $groups );
	}

	/**
	 * Where each text shows: place id => [ group id, label ]. Checked against the templates that
	 * read the texts ( 0.15.0 Phase 5c.3a ).
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public static function get_places(): array {

		$places = [
			'game_header'          => [ 'game', __( 'Game header', 'sports-leagues' ) ],
			'game_status'          => [ 'game', __( 'Game header and game lists', 'sports-leagues' ) ],
			'game_countdown'       => [ 'game', __( 'Countdown', 'sports-leagues' ) ],
			'game_latest'          => [ 'game', __( 'Game page', 'sports-leagues' ) ],
			'game_players'         => [ 'game', __( 'Game page', 'sports-leagues' ) ],
			'game_staff'           => [ 'game', __( 'Game page', 'sports-leagues' ) ],
			'game_summary'         => [ 'game', __( 'Game page', 'sports-leagues' ) ],
			'game_team_stats'      => [ 'game', __( 'Game page', 'sports-leagues' ) ],
			'game_video'           => [ 'game', __( 'Game page', 'sports-leagues' ) ],
			'game_gallery'         => [ 'game', __( 'Game page', 'sports-leagues' ) ],
			'game_player_stats'    => [ 'game', __( 'Player stats table', 'sports-leagues' ) ],
			'game_missing'         => [ 'game', __( 'Missing players table', 'sports-leagues' ) ],
			'team_header'          => [ 'team', __( 'Team header', 'sports-leagues' ) ],
			'team_finished'        => [ 'team', __( 'Team page', 'sports-leagues' ) ],
			'team_upcoming'        => [ 'team', __( 'Team page', 'sports-leagues' ) ],
			'team_gallery'         => [ 'team', __( 'Team page', 'sports-leagues' ) ],
			'team_players_stats'   => [ 'team', __( 'Players stats table', 'sports-leagues' ) ],
			'player_header'        => [ 'player', __( 'Player header', 'sports-leagues' ) ],
			'player_gallery'       => [ 'player', __( 'Player page', 'sports-leagues' ) ],
			'player_stats'         => [ 'player', __( 'Game log', 'sports-leagues' ) ],
			'player_total_stats'   => [ 'player', __( 'Season statistics', 'sports-leagues' ) ],
			'player_missed'        => [ 'player', __( 'Missed games table', 'sports-leagues' ) ],
			'player_birthdays'     => [ 'player', __( 'Birthdays widget', 'sports-leagues' ) ],
			'staff_header'         => [ 'staff', __( 'Staff header', 'sports-leagues' ) ],
			'staff_history'        => [ 'staff', __( 'Career table', 'sports-leagues' ) ],
			'staff_fixtures'       => [ 'staff', __( 'Staff page', 'sports-leagues' ) ],
			'staff_games'          => [ 'staff', __( 'Staff page', 'sports-leagues' ) ],
			'official_header'      => [ 'official', __( 'Official header', 'sports-leagues' ) ],
			'official_fixtures'    => [ 'official', __( 'Official page', 'sports-leagues' ) ],
			'official_games'       => [ 'official', __( 'Official page', 'sports-leagues' ) ],
			'tournament_stage'     => [ 'tournament', __( 'Stage games', 'sports-leagues' ) ],
			'tournament_tabs'      => [ 'tournament', __( 'Tournament games', 'sports-leagues' ) ],
			'tournament_structure' => [ 'tournament', __( 'Tournament page', 'sports-leagues' ) ],
			'venue_header'         => [ 'venue', __( 'Venue header', 'sports-leagues' ) ],
			'venue_map'            => [ 'venue', __( 'Venue page', 'sports-leagues' ) ],
			'venue_upcoming'       => [ 'venue', __( 'Venue page', 'sports-leagues' ) ],
			'venue_finished'       => [ 'venue', __( 'Venue page', 'sports-leagues' ) ],
			'venue_gallery'        => [ 'venue', __( 'Venue page', 'sports-leagues' ) ],
			'players_stats'        => [ 'shortcodes', __( 'Players stats tables', 'sports-leagues' ) ],
			'games_list'           => [ 'shortcodes', __( 'Games shortcode', 'sports-leagues' ) ],
			'load_more'            => [ 'shortcodes', __( 'Game lists and search', 'sports-leagues' ) ],
			'player_card'          => [ 'shortcodes', __( 'Player card', 'sports-leagues' ) ],
			'roster'               => [ 'shortcodes', __( 'Roster shortcode', 'sports-leagues' ) ],
			'staff_roster'         => [ 'shortcodes', __( 'Staff shortcode', 'sports-leagues' ) ],
			'standings'            => [ 'shortcodes', __( 'Standings', 'sports-leagues' ) ],
			'birthdays_widget'     => [ 'shortcodes', __( 'Birthdays widget', 'sports-leagues' ) ],
		];

		/**
		 * Filters where the texts show ( Premium adds its places ).
		 *
		 * @since 0.15.0
		 *
		 * @param array $places Place id => [ group id, label ].
		 */
		return (array) apply_filters( 'sports-leagues/text/places', $places );
	}

	/**
	 * What a text is where it shows ( "Game page · section title" ): kind id => label.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public static function get_kinds(): array {
		return [
			'title'   => __( 'section title', 'sports-leagues' ),
			'label'   => __( 'label', 'sports-leagues' ),
			'column'  => __( 'column', 'sports-leagues' ),
			'status'  => __( 'status', 'sports-leagues' ),
			'heading' => __( 'group heading', 'sports-leagues' ),
			'tab'     => __( 'tab', 'sports-leagues' ),
			'button'  => __( 'button', 'sports-leagues' ),
			'link'    => __( 'link', 'sports-leagues' ),
			'unit'    => __( 'unit', 'sports-leagues' ),
			'empty'   => __( 'message when empty', 'sports-leagues' ),
			'message' => __( 'message', 'sports-leagues' ),
		];
	}

	/**
	 * Every text a site can reword: [ key, translated default, place id, kind id ], plus `true`
	 * as a 5th item for a Premium text. The Settings panel is built from this list ( not retyped ),
	 * and tests/scenarios/features/settings/test-settings-roundtrip-text.php checks that every key
	 * the code reads is in it.
	 *
	 * @since 0.15.0
	 * @return array
	 */
	public static function get_fields(): array {

		$fields = [
			// Game.
			[ 'game__header__game_day', __( 'Game Day', 'sports-leagues' ), 'game_header', 'label' ],
			[ 'game__header__attendance', __( 'Attendance', 'sports-leagues' ), 'game_header', 'label' ],
			[ 'game__header__full_time', __( 'Full Time', 'sports-leagues' ), 'game_header', 'status' ],
			[ 'game__latest__latest_games', __( 'Latest Games', 'sports-leagues' ), 'game_latest', 'title' ],
			[ 'game__players__players', __( 'Players', 'sports-leagues' ), 'game_players', 'title' ],
			[ 'game__staff__staff', __( 'Staff', 'sports-leagues' ), 'game_staff', 'title' ],
			[ 'game__summary__game_summary', __( 'Game Summary', 'sports-leagues' ), 'game_summary', 'title' ],
			[ 'game__team_stats__team_statistics', __( 'Team Statistics', 'sports-leagues' ), 'game_team_stats', 'title' ],
			[ 'game__player_stats__players_statistics', __( 'Players Statistics', 'sports-leagues' ), 'game_player_stats', 'title' ],
			[ 'game__player_stats__player', __( 'Player', 'sports-leagues' ), 'game_player_stats', 'column' ],
			[ 'game__player_stats__totals', __( 'Totals', 'sports-leagues' ), 'game_player_stats', 'column' ],
			[ 'game__video__video', __( 'Video', 'sports-leagues' ), 'game_video', 'title' ],
			[ 'game__game_gallery', __( 'Gallery', 'sports-leagues' ), 'game_gallery', 'title' ],
			[ 'game__missing__suspended', __( 'Suspended', 'sports-leagues' ), 'game_missing', 'status' ],
			[ 'game__missing__injured', __( 'Injured', 'sports-leagues' ), 'game_missing', 'status' ],
			[ 'game__missing__missing_players', __( 'Missing Players', 'sports-leagues' ), 'game_missing', 'title' ],
			[ 'game__game__game_postponed', __( 'Game Postponed', 'sports-leagues' ), 'game_status', 'status' ],
			[ 'game__game__game_cancelled', __( 'Game Cancelled', 'sports-leagues' ), 'game_status', 'status' ],
			[ 'game__game__game_abandoned', __( 'Game Abandoned', 'sports-leagues' ), 'game_status', 'status' ],
			[ 'data__countdown__days', _x( 'days', 'flip countdown', 'sports-leagues' ), 'game_countdown', 'unit' ],
			[ 'data__countdown__hours', _x( 'hours', 'flip countdown', 'sports-leagues' ), 'game_countdown', 'unit' ],
			[ 'data__countdown__minutes', _x( 'minutes', 'flip countdown', 'sports-leagues' ), 'game_countdown', 'unit' ],
			[ 'data__countdown__seconds', _x( 'seconds', 'flip countdown', 'sports-leagues' ), 'game_countdown', 'unit' ],

			// Team.
			[ 'team__team_gallery', __( 'Gallery', 'sports-leagues' ), 'team_gallery', 'title' ],
			[ 'team__finished__finished_games', __( 'Finished Games', 'sports-leagues' ), 'team_finished', 'title' ],
			[ 'team__finished__no_games', __( 'No games', 'sports-leagues' ), 'team_finished', 'empty' ],
			[ 'team__header__address', __( 'Address', 'sports-leagues' ), 'team_header', 'label' ],
			[ 'team__header__website', __( 'Website', 'sports-leagues' ), 'team_header', 'label' ],
			[ 'team__header__founded', __( 'Founded', 'sports-leagues' ), 'team_header', 'label' ],
			[ 'team__header__venue', __( 'Venue', 'sports-leagues' ), 'team_header', 'label' ],
			[ 'team__upcoming__upcoming', __( 'Upcoming', 'sports-leagues' ), 'team_upcoming', 'title' ],
			[ 'team__upcoming__no_games', __( 'No games', 'sports-leagues' ), 'team_upcoming', 'empty' ],
			[ 'team__team_players_stats__no_data', __( 'No data', 'sports-leagues' ), 'team_players_stats', 'empty' ],
			[ 'team__team_players_stats__player', __( 'Player', 'sports-leagues' ), 'team_players_stats', 'column' ],
			[ 'team__team_players_stats__players_stats', __( 'Player Stats', 'sports-leagues' ), 'team_players_stats', 'title' ],

			// Player.
			[ 'player__player_gallery', __( 'Gallery', 'sports-leagues' ), 'player_gallery', 'title' ],
			[ 'player__header__short_name', __( 'Short Name', 'sports-leagues' ), 'player_header', 'label' ],
			[ 'player__header__national_team', __( 'National Team', 'sports-leagues' ), 'player_header', 'label' ],
			[ 'player__header__place_of_birth', __( 'Place of Birth', 'sports-leagues' ), 'player_header', 'label' ],
			[ 'player__header__date_of_birth', __( 'Date Of Birth', 'sports-leagues' ), 'player_header', 'label' ],
			[ 'player__header__date_of_death', __( 'Date Of Death', 'sports-leagues' ), 'player_header', 'label' ],
			[ 'player__header__weight', __( 'Weight', 'sports-leagues' ), 'player_header', 'label' ],
			[ 'player__header__height', __( 'Height', 'sports-leagues' ), 'player_header', 'label' ],
			[ 'club__header__social', __( 'Social', 'sports-leagues' ), 'player_header', 'label' ],
			[ 'player__birthdays__years', __( 'years', 'sports-leagues' ), 'player_birthdays', 'unit' ],
			[ 'player__player_stats__player_stats', __( 'Game Log', 'sports-leagues' ), 'player_stats', 'title' ],
			[ 'player__missed__missed_games', __( 'Missed Games', 'sports-leagues' ), 'player_missed', 'title' ],
			[ 'match__missing__suspended', __( 'Suspended', 'sports-leagues' ), 'player_missed', 'status' ],
			[ 'match__missing__injured', __( 'Injured', 'sports-leagues' ), 'player_missed', 'status' ],
			[ 'player__player_total_stats__total_stats', __( 'Season Statistics', 'sports-leagues' ), 'player_total_stats', 'title' ],
			[ 'player__player_total_stats__no_data', __( 'No Data', 'sports-leagues' ), 'player_total_stats', 'empty' ],

			// Staff.
			[ 'staff__header__job', __( 'Job', 'sports-leagues' ), 'staff_header', 'label' ],
			[ 'staff__header__current_team', __( 'Current Team', 'sports-leagues' ), 'staff_header', 'label' ],
			[ 'staff__header__nationality', __( 'Nationality', 'sports-leagues' ), 'staff_header', 'label' ],
			[ 'staff__header__place_of_birth', __( 'Place of Birth', 'sports-leagues' ), 'staff_header', 'label' ],
			[ 'staff__header__date_of_birth', __( 'Date Of Birth', 'sports-leagues' ), 'staff_header', 'label' ],
			[ 'staff__header__age', __( 'Age', 'sports-leagues' ), 'staff_header', 'label' ],
			[ 'staff__history__career', __( 'Career', 'sports-leagues' ), 'staff_history', 'title' ],
			[ 'staff__history__club', __( 'Club', 'sports-leagues' ), 'staff_history', 'column' ],
			[ 'staff__history__job_title', __( 'Job Title', 'sports-leagues' ), 'staff_history', 'column' ],
			[ 'staff__history__from', __( 'From', 'sports-leagues' ), 'staff_history', 'column' ],
			[ 'staff__history__to', __( 'To', 'sports-leagues' ), 'staff_history', 'column' ],
			[ 'staff__games__no_data', __( 'No Data', 'sports-leagues' ), 'staff_games', 'empty' ],
			[ 'staff__fixtures__upcoming', __( 'Upcoming', 'sports-leagues' ), 'staff_fixtures', 'title' ],
			[ 'staff__games__finished', __( 'Finished Games', 'sports-leagues' ), 'staff_games', 'title' ],

			// Official.
			[ 'official__header__group', _x( 'Group', 'official group label', 'sports-leagues' ), 'official_header', 'label' ],
			[ 'official__header__nationality', __( 'Nationality', 'sports-leagues' ), 'official_header', 'label' ],
			[ 'official__header__place_of_birth', __( 'Place of Birth', 'sports-leagues' ), 'official_header', 'label' ],
			[ 'official__header__date_of_birth', __( 'Date Of Birth', 'sports-leagues' ), 'official_header', 'label' ],
			[ 'official__header__age', __( 'Age', 'sports-leagues' ), 'official_header', 'label' ],
			[ 'official__fixtures__upcoming', __( 'Upcoming', 'sports-leagues' ), 'official_fixtures', 'title' ],
			[ 'official__games__finished', __( 'Finished Games', 'sports-leagues' ), 'official_games', 'title' ],
			[ 'official__games__no_data', __( 'No Data', 'sports-leagues' ), 'official_games', 'empty' ],

			// Tournament.
			[ 'tournament__stage__game_day', __( 'Game Day', 'sports-leagues' ), 'tournament_stage', 'heading' ],
			[ 'tournament__tabs__all', __( 'All', 'sports-leagues' ), 'tournament_tabs', 'tab' ],
			[ 'tournament__structure__latest_scores', __( 'Latest Scores', 'sports-leagues' ), 'tournament_structure', 'title' ],
			[ 'tournament__structure__upcoming_games', __( 'Upcoming Games', 'sports-leagues' ), 'tournament_structure', 'title' ],
			[ 'tournament__structure__standing_tables', __( 'Standing Tables', 'sports-leagues' ), 'tournament_structure', 'title' ],

			// Venue.
			[ 'venue__city', __( 'City', 'sports-leagues' ), 'venue_header', 'label' ],
			[ 'venue__teams', __( 'Teams', 'sports-leagues' ), 'venue_header', 'label' ],
			[ 'venue__address', __( 'Address', 'sports-leagues' ), 'venue_header', 'label' ],
			[ 'venue__capacity', __( 'Capacity', 'sports-leagues' ), 'venue_header', 'label' ],
			[ 'venue__opened', __( 'Opened', 'sports-leagues' ), 'venue_header', 'label' ],
			[ 'venue__website', __( 'Website', 'sports-leagues' ), 'venue_header', 'label' ],
			[ 'venue__upcoming_games', __( 'Upcoming Games', 'sports-leagues' ), 'venue_upcoming', 'title' ],
			[ 'venue__finished_games', __( 'Finished Games', 'sports-leagues' ), 'venue_finished', 'title' ],
			[ 'venue__venue_gallery', __( 'Venue Gallery', 'sports-leagues' ), 'venue_gallery', 'title' ],
			[ 'venue__location', __( 'Location', 'sports-leagues' ), 'venue_map', 'title' ],

			// Shortcodes and widgets.
			[ 'widget__birthdays__no_upcoming_birthdays', __( 'No Upcoming Birthdays', 'sports-leagues' ), 'birthdays_widget', 'empty' ],
			[ 'shortcode__players_stats__rank', __( '#', 'sports-leagues' ), 'players_stats', 'column' ],
			[ 'shortcode__players_stats__player', __( 'Player', 'sports-leagues' ), 'players_stats', 'column' ],
			[ 'shortcode__players_stats__games_played', __( 'Games Played', 'sports-leagues' ), 'players_stats', 'column' ],
			[ 'shortcode__players_stats__gp', __( 'GP', 'sports-leagues' ), 'players_stats', 'column' ],
			[ 'shortcode__games__game_day', __( 'Game Day', 'sports-leagues' ), 'games_list', 'heading' ],
			[ 'shortcode__player_card__team', __( 'Team', 'sports-leagues' ), 'player_card', 'label' ],
			[ 'shortcode__roster__roster', __( 'Roster', 'sports-leagues' ), 'roster', 'title' ],
			[ 'shortcode__roster__no_players_in_roster', __( 'No players in roster', 'sports-leagues' ), 'roster', 'empty' ],
			[ 'shortcode__roster__age', __( 'Age', 'sports-leagues' ), 'roster', 'column' ],
			[ 'shortcode__roster__nationality', __( 'Nationality', 'sports-leagues' ), 'roster', 'column' ],
			[ 'shortcode__roster__position', __( 'Position', 'sports-leagues' ), 'roster', 'column' ],
			[ 'shortcode__staff__staff', __( 'Staff', 'sports-leagues' ), 'staff_roster', 'title' ],
			[ 'shortcode__staff__age', __( 'Age', 'sports-leagues' ), 'staff_roster', 'column' ],
			[ 'shortcode__staff__nationality', __( 'Nationality', 'sports-leagues' ), 'staff_roster', 'column' ],
			[ 'shortcode__staff__job', __( 'Job', 'sports-leagues' ), 'staff_roster', 'column' ],
			[ 'shortcode__standing__show_in_full_screen', __( 'show in full screen', 'sports-leagues' ), 'standings', 'link' ],
			[ 'shortcode__standing__team', __( 'Team', 'sports-leagues' ), 'standings', 'column' ],
			[ 'general__load_more', __( 'Load More', 'sports-leagues' ), 'load_more', 'button' ],
			[ 'players__stats__show_full_list', __( 'Show full list', 'sports-leagues' ), 'players_stats', 'button' ],
		];

		/**
		 * Filters the texts of the Text and Labels panel ( Premium adds its texts ).
		 *
		 * @since 0.15.0
		 *
		 * @param array $fields [ key, default, place id, kind id, is Premium ] rows.
		 */
		return (array) apply_filters( 'sports-leagues/text/fields', $fields );
	}


	/**
	 * Read one text key, or the whole row with 'all'.
	 *
	 * Reads get_option(), never CMB2's per-request copy: the Settings page writes this row
	 * raw, and a CMB2 copy would read stale after that save (0.15.0 Phase 5c.1).
	 * CMB2_Option::get() semantics: a missing key or a stored false returns $default.
	 *
	 * @param  string $key     Options array key
	 * @param  mixed  $default Optional default value
	 * @return mixed           Option value
	 */
	public static function get_value( $key = '', $default = false ) {
		$opts = get_option( self::$key, [] );
		$opts = is_array( $opts ) ? $opts : [];

		if ( 'all' === $key ) {
			return $opts;
		}

		if ( array_key_exists( $key, $opts ) && false !== $opts[ $key ] ) {
			return $opts[ $key ];
		}

		return $default;
	}

	/**
	 * Collect the printf() conversion specifiers in a string (escaped %% ignored), sorted for
	 * comparison. Used to verify a customer text override keeps the placeholders of its default.
	 *
	 * @param string $str Format string.
	 *
	 * @return array Sorted list of specifiers, e.g. [ '%1$s', '%2$s' ] or [ '%s' ].
	 * @since 0.15.0
	 */
	private static function get_format_placeholders( $str ) {

		$str = str_replace( '%%', '', (string) $str );

		preg_match_all( '/%\d*\$?[bcdeEfFgGosuxX]/', $str, $matches );

		$found = $matches[0];
		sort( $found );

		return $found;
	}

	/**
	 * Like get_value(), but for strings passed to sprintf(). The customer override is honored only
	 * when it keeps the exact set of printf placeholders ( %s, %1$s, ... ) of the default; an override
	 * that drops or mangles one falls back to $default, so sprintf() never fatals with
	 * ArgumentCountError. Ported from FL ( AnWPFL_Text::get_value_format() ).
	 *
	 * @param string $key      Option key.
	 * @param string $fallback Default format string (must carry the placeholders).
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public static function get_value_format( $key = '', $fallback = '' ) {

		$value = self::get_value( $key, $fallback );

		if ( ! is_string( $value ) || '' === $value || $value === $fallback ) {
			return $fallback;
		}

		return self::get_format_placeholders( $value ) === self::get_format_placeholders( $fallback ) ? $value : $fallback;
	}

	/**
	 * Plural-form index the site locale uses for a count.
	 *
	 * WP 6.5+ returns WP_Translations for the default domain, which has no select_plural_form(), so
	 * the rule is read from the locale's "Plural-Forms" header (->headers on both WP_Translations and
	 * the legacy Translations classes) and evaluated with WP's Plural_Forms.
	 *
	 * @param int $number The count.
	 *
	 * @return int
	 * @since 0.15.0
	 */
	private static function get_plural_form_index( $number ) {

		$fallback = 1 === $number ? 0 : 1;

		/** @var Translations|NOOP_Translations|WP_Translations $translations WP 6.5+ returns WP_Translations, which the stubs omit. */
		$translations = get_translations_for_domain( 'default' );

		if ( method_exists( $translations, 'select_plural_form' ) ) {
			return (int) $translations->select_plural_form( $number );
		}

		$headers = array_change_key_case( (array) $translations->headers, CASE_LOWER );

		// Plural_Forms comes with wp-includes/pomo ( always loaded by wp-settings.php ).
		if ( empty( $headers['plural-forms'] ) || ! class_exists( 'Plural_Forms' ) || ! preg_match( '/plural\s*=\s*([^;]+)/', $headers['plural-forms'], $matches ) ) {
			return $fallback;
		}

		try {
			return (int) ( new Plural_Forms( trim( $matches[1] ) ) )->get( $number );
		} catch ( Exception $e ) {
			return $fallback;
		}
	}

	/**
	 * Plural-aware text override from ONE pipe-delimited field.
	 *
	 * The admin types every plural form their language needs, separated by "|", in the locale's
	 * plural-form order ("%s game|%s games", Polish "%s mecz|%s mecze|%s meczów"); the locale's own
	 * rule picks the form for the count. An empty field returns $nooped (the caller's _n() result),
	 * so the .po translation still applies. A form that drops or mangles the placeholder of its
	 * default falls back to that default form, so sprintf() can't fatal. Ported from FL
	 * ( AnWPFL_Text::get_value_plural() ).
	 *
	 * @param string $key      Option key (one pipe-delimited field).
	 * @param array  $defaults Ordered default forms, e.g. [ '%s game', '%s games' ].
	 * @param int    $number   The count that selects the form.
	 * @param string $nooped   The caller's _n( ... ) result (the no-override / .po path).
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public static function get_value_plural( $key, $defaults, $number, $nooped ) {

		$override = self::get_value( $key, '' );
		$override = is_string( $override ) ? trim( $override ) : '';

		if ( '' === $override ) {
			return $nooped;
		}

		$forms = array_map( 'trim', explode( '|', $override ) );
		$index = self::get_plural_form_index( (int) $number );

		$chosen  = $forms[ $index ] ?? $forms[0];
		$default = $defaults[ $index ] ?? ( $defaults[0] ?? '' );

		if ( '' === $chosen ) {
			return '' !== $default ? $default : $nooped;
		}

		return self::get_format_placeholders( $chosen ) === self::get_format_placeholders( $default ) ? $chosen : $default;
	}

	/**
	 * Returns config options for selected value.
	 *
	 * @param string $value
	 *
	 * @return array
	 */
	public function get_options( $value ) {

		$options = self::get_value( $value );

		if ( ! empty( $options ) && is_array( $options ) ) {
			return $options;
		}

		return [];
	}
}
