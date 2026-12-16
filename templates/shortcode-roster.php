<?php
/**
 * The Template for displaying Team Roster.
 *
 * Since 0.15.0 ( step 7.13a ) the team page's roster cards ( team/team-people.php, board 21 ) in place of the
 * table: the same groups, photos, numbers and "Show all" as core's team/team-roster.php. The Roster block prints
 * it too. `layout="table"` = the old table ( shortcode-roster--table.php ), `layout="grid"` = shortcode-roster--grid.php.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/shortcode-roster.php.
 *
 * @var object $data - Object with shortcode data.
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

// Check required params
if ( empty( $data->team_id ) || empty( $data->season_id ) ) {
	return;
}

$data = (object) wp_parse_args(
	$data,
	[
		'team_id'   => '',
		'season_id' => '',
		'class'     => '',
		'title'     => '',
		'header'    => true,
	]
);

$sl_people = Sports_Leagues_Team_Sections::get_people_output( Sports_Leagues_Team_Sections::get_roster_groups( absint( $data->team_id ), absint( $data->season_id ) ), 'stored' );
?>
<div class="anwp-sl-lb roster roster--shortcode <?php echo esc_attr( $data->class ); ?>">
	<div class="anwp-sl-lb__block anwp-sl-lb__block--team_roster">
		<?php if ( Sports_Leagues::string_to_bool( $data->header ) || $data->title ) : ?>
			<div class="anwp-sl-lb__header">
				<span class="anwp-sl-lb__header-text"><?php echo esc_html( $data->title ?: Sports_Leagues_Text::get_value( 'shortcode__roster__roster', __( 'Roster', 'sports-leagues' ) ) ); ?></span>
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
</div>
