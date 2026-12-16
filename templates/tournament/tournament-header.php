<?php
/**
 * The Template for displaying Tournament >> Header ( board 23, 0.15.0 step 7.9a ).
 *
 * The tournament page header: the LB2 tournament band, free cut ( logo, title, meta line, season switch, stage
 * links ), printed by tournament/tournament-band.php from Sports_Leagues_Tournament_Header::get_data(). Was the
 * Tournament Header shortcode ( shortcode-tournament-header.php ), which keeps its own look for the shortcode,
 * the block and the tournament list.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/tournament/tournament-header.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.15.0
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
		'tournament_id' => '',
		'stage_id'      => '',
		'show_selector' => true,
	]
);

$sl_band = Sports_Leagues_Tournament_Header::get_data( absint( $data->stage_id ?: $data->tournament_id ), Sports_Leagues::string_to_bool( $data->show_selector ) );

if ( empty( $sl_band ) ) {
	return;
}
?>
<div class="anwp-section anwp-sl-lb anwp-sl-lb--tournament tournament__header-wrap">
	<div class="anwp-sl-lb__block anwp-sl-lb__block--tournament_header tournament__header">
		<?php sports_leagues()->load_partial( $sl_band, 'tournament/tournament-band' ); ?>
	</div>
</div>
