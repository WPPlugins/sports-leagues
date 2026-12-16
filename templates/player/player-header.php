<?php
/**
 * The Template for displaying Player >> Header Section.
 *
 * The player band ( board 22, player/player-band.php ), then the page's season pills.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/player/player-header.php.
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
		'player_id'     => '',
		'season_id'     => '',
		'show_selector' => true,
	]
);

$sl_band = Sports_Leagues_Player_Header::get_data( absint( $data->player_id ) );

if ( empty( $sl_band ) ) {
	return;
}

/**
 * Hook: sports-leagues/tmpl-player/before_header
 *
 * @since 0.1.0
 * @since 0.15.0 $player is the band data ( Sports_Leagues_Player_Header::get_data() ) as an object.
 *
 * @param object $player
 * @param object $data
 */
do_action( 'sports-leagues/tmpl-player/before_header', (object) $sl_band, $data );
?>
<div class="anwp-section anwp-sl-lb anwp-sl-lb--player player__header-wrap">
	<div class="anwp-sl-lb__block anwp-sl-lb__block--player_header">
		<?php sports_leagues()->load_partial( $sl_band, 'player/player-band' ); ?>
	</div>
	<?php
	if ( $data->show_selector ) {
		sports_leagues()->load_partial(
			[
				'selector_context' => 'player',
				'selector_id'      => $data->player_id,
				'season_id'        => $data->season_id,
			],
			'general/season-pills'
		);
	}
	?>
</div>
