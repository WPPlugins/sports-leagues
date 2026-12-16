<?php
/**
 * The Template for displaying team content.
 * Content only (without title and comments).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/content-team.php.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.1.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

// Prepare tmpl data
$team = get_post();

// A hidden team ( Premium registers the `sl-hidden` status ) has no public page.
if ( 'sl-hidden' === $team->post_status ) {
	return;
}

$prefix = '_sl_';
$data   = [];

$fields = [
	'abbr',
	'description',
	'city',
	'nationality',
	'address',
	'website',
	'founded',
	'venue',
	'twitter',
	'youtube',
	'facebook',
	'instagram',
	'vk',
	'tiktok',
	'linkedin',
	'discord',
	'twitch',
	'conference',
	'division',
];

foreach ( $fields as $field ) {
	$data[ $field ] = $team->{$prefix . $field};
}

/**
 * Filter: sports-leagues/tmpl-team/data_fields
 *
 * @since 0.1.0
 *
 * @param array   $data
 * @param WP_Post $team
 */
$data = apply_filters( 'sports-leagues/tmpl-team/data_fields', $data, $team );

$data['team_id']   = $team->ID;
$data['season_id'] = sports_leagues()->season->get_season_id_maybe( $_GET, sports_leagues()->get_active_instance_season( $team->ID, 'team' ) ); // phpcs:ignore WordPress.Security.NonceVerification

/**
 * Hook: sports-leagues/tmpl-team/before_wrapper
 *
 * @since 0.1.0
 *
 * @param WP_Post $team
 */
do_action( 'sports-leagues/tmpl-team/before_wrapper', $team );
?>
<div class="anwp-b-wrap team team-page team-<?php echo (int) $team->ID; ?>">
	<?php
	$team_sections = [
		'header',
		'description',
		'upcoming',
		'finished',
		'roster',
		'players-stats',
		'staff',
		'gallery',
	];

	/**
	 * Filter: sports-leagues/tmpl-team/sections
	 *
	 * @since 0.1.0
	 *
	 * @param array   $team_sections
	 * @param array   $data
	 */
	$team_sections = apply_filters( 'sports-leagues/tmpl-team/sections', $team_sections, $data );

	// The game lists ( Upcoming + Finished ) get a side column when something prints into it ( Premium: the
	// Game calendar, 0.15.0 step 7.7a ); shown from a 1000px wide page column ( lb2/_team-header.scss ).
	$games_sections = [ 'upcoming', 'finished' ];
	$games_aside    = '';

	if ( array_intersect( $games_sections, $team_sections ) ) {
		ob_start();

		/**
		 * Fires to fill the side column of the team page's game lists ( Upcoming + Finished ).
		 *
		 * @since 0.15.0
		 *
		 * @param array $data Team data ( team_id, season_id, ... ).
		 */
		do_action( 'sports-leagues/tmpl-team/games_aside', $data );

		$games_aside = trim( (string) ob_get_clean() );
	}

	$games_open  = false;
	$close_games = static function ( string $aside ) {
		echo '</div><aside class="anwp-sl-lb anwp-sl-lb__team-games-aside">' . $aside . '</aside></div></div>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- hook output, escaped by its callbacks.
	};

	foreach ( $team_sections as $section ) {
		$is_games = in_array( $section, $games_sections, true );

		if ( $games_open && ! $is_games ) {
			$close_games( $games_aside );

			$games_open  = false;
			$games_aside = '';
		}

		if ( $is_games && '' !== $games_aside && ! $games_open ) {
			echo '<div class="anwp-section anwp-sl-lb__team-games-wrap"><div class="anwp-sl-lb__team-games"><div class="anwp-sl-lb__team-games-main">';

			$games_open = true;
		}

		sports_leagues()->load_partial( $data, 'team/team-' . sanitize_key( $section ) );
	}

	if ( $games_open ) {
		$close_games( $games_aside );
	}
	?>
</div>
<?php
/**
 * Hook: sports-leagues/tmpl-team/after_wrapper
 *
 * @since 0.1.0
 *
 * @param WP_Post $team
 */
do_action( 'sports-leagues/tmpl-team/after_wrapper', $team );
