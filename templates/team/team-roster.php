<?php
/**
 * The Template for displaying Team >> Roster Section.
 *
 * Layout Builder 2's roster look ( board 21 ): the season's stored roster as cards under its group rows - photo or
 * initials, name, position, age / height, flag, shirt number. Stored only ( board 21 Q3: no "played for the team"
 * fallback in core ). A root team of the "summary" type keeps the roster summary list of its subteams.
 * Data from Sports_Leagues_Team_Sections.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-roster.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.1.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Parse template data
$data = (object) wp_parse_args(
	$data,
	[
		'team_id'   => '',
		'season_id' => '',
		'header'    => true,
	]
);

$team_post = get_post( $data->team_id );

/**
 * Hook: sports-leagues/tmpl-team/before_roster
 *
 * @since 0.1.0
 *
 * @param WP_Post $team_post
 * @param integer $season_id
 */
do_action( 'sports-leagues/tmpl-team/before_roster', $team_post, $data->season_id );

/**
 * Filter: sports-leagues/tmpl-team/render_roster
 *
 * @since 0.1.0
 *
 * @param bool
 * @param WP_Post $team_post
 * @param integer $season_id
 */
if ( ! apply_filters( 'sports-leagues/tmpl-team/render_roster', true, $team_post, $data->season_id ) ) {
	return;
}

if ( 'summary' === get_post_meta( $data->team_id, '_sl_root_type', true ) ) {
	?>
	<div class="team__roster anwp-section">
		<?php
		$sl_summary = sports_leagues()->template->shortcode_loader(
			'roster-summary',
			[
				'team_id'         => $data->team_id,
				'season_id'       => $data->season_id,
				'season_dropdown' => 'hide',
			]
		);

		echo $sl_summary; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		?>
	</div>
	<?php
} else {
	$sl_people = Sports_Leagues_Team_Sections::get_people_output( Sports_Leagues_Team_Sections::get_roster_groups( absint( $data->team_id ), absint( $data->season_id ) ), 'stored' );
	?>
	<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--team_roster team__roster">
		<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
			<div class="anwp-sl-lb__header">
				<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'shortcode__roster__roster', __( 'Roster', 'sports-leagues' ) ) ); ?></span>
				<?php if ( ! empty( $sl_people['meta'] ) ) : ?>
					<span class="anwp-sl-lb__header-meta"><?php echo esc_html( $sl_people['meta'] ); ?></span>
				<?php endif; ?>
			</div>
		<?php endif; ?>

		<?php
		if ( empty( $sl_people ) ) {
			echo '<div class="anwp-sl-lb__empty">' . esc_html( Sports_Leagues_Text::get_value( 'shortcode__roster__no_players_in_roster', __( 'No players in roster', 'sports-leagues' ) ) ) . '</div>';
		} else {
			sports_leagues()->load_partial( $sl_people, 'team/team-people' );
		}
		?>
	</div>
	<?php
}

/**
 * Hook: sports-leagues/tmpl-team/after_roster
 *
 * @since 0.1.0
 *
 * @param WP_Post $team_post
 * @param integer $season_id
 */
do_action( 'sports-leagues/tmpl-team/after_roster', $team_post, $data->season_id );
