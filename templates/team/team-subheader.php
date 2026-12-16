<?php
/**
 * The Template for displaying Team >> SubHeader Section.
 *
 * The team bar above a team's part of a game section or player statistics, in Layout Builder 2's look
 * ( board 20 ): the small crest and the team name, no team colour.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-subheader.php.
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
		'is_home'    => '',
		'team_logo'  => '',
		'team_title' => '',
	]
);
?>
<div class="anwp-sl-lb__team team_header team_header--<?php echo $data->is_home ? 'home' : 'away'; ?>">
	<?php if ( $data->team_logo ) : ?>
		<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $data->team_logo ); ?>" alt="" width="24" height="24" loading="lazy">
	<?php endif; ?>
	<span><?php echo esc_html( $data->team_title ); ?></span>
</div>
