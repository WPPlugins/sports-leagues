<?php
/**
 * The Template for displaying Venue >> Finished Games.
 *
 * Layout Builder 2's section header and list rows ( board 25 Q5, as the team page ); an empty list prints nothing.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/venue/venue-finished.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.11.0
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
		'venue_id'  => '',
		'header'    => true,
		'season_id' => '',
	]
);

if ( ! apply_filters( 'sports-leagues/tmpl-venue/render_finished_games', true, $data->venue_id ) ) {
	return;
}

// 10 rows, then "Load more" ( as the team page; was every game of the season ).
$games_args = [
	'venue_id'       => $data->venue_id,
	'season_id'      => $data->season_id,
	'finished'       => 1,
	'limit'          => 10,
	'sort_by_date'   => 'desc',
	'show_load_more' => true,
];

$games_html = sports_leagues()->template->shortcode_loader( 'games', $games_args );

if ( empty( $games_html ) ) {
	return;
}
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--venue_finished venue__finished">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'venue__finished_games', __( 'Finished Games', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<?php echo $games_html; //phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
