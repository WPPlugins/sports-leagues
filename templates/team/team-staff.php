<?php
/**
 * The Template for displaying Team >> Roster Staff Section.
 *
 * Layout Builder 2's roster look ( board 21 ): the season's stored staff as cards under its group rows, the job in
 * the position slot. Nothing prints when the season stores no staff. Data from Sports_Leagues_Team_Sections.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-staff.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.5.14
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
 * Hook: sports-leagues/tmpl-team/before_staff_roster
 *
 * @since 0.5.14
 *
 * @param WP_Post $team_post
 * @param integer $season_id
 */
do_action( 'sports-leagues/tmpl-team/before_staff_roster', $team_post, $data->season_id );

/**
 * Filter: sports-leagues/tmpl-team/render_staff_roster
 *
 * @since 0.5.14
 *
 * @param bool
 * @param WP_Post $team_post
 * @param integer $season_id
 */
if ( ! apply_filters( 'sports-leagues/tmpl-team/render_staff_roster', true, $team_post, $data->season_id ) ) {
	return;
}

$sl_people = Sports_Leagues_Team_Sections::get_people_output( Sports_Leagues_Team_Sections::get_staff_groups( absint( $data->team_id ), absint( $data->season_id ) ), 'staff' );

if ( empty( $sl_people ) ) {
	return;
}
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--team_staff team__staff">
	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'shortcode__staff__staff', __( 'Staff', 'sports-leagues' ) ) ); ?></span>
			<span class="anwp-sl-lb__header-meta"><?php echo esc_html( $sl_people['meta'] ); ?></span>
		</div>
	<?php endif; ?>

	<?php sports_leagues()->load_partial( $sl_people, 'team/team-people' ); ?>
</div>
<?php
/**
 * Hook: sports-leagues/tmpl-team/after_staff_roster
 *
 * @since 0.5.14
 *
 * @param WP_Post $team_post
 * @param integer $season_id
 */
do_action( 'sports-leagues/tmpl-team/after_staff_roster', $team_post, $data->season_id );
