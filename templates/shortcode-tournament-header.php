<?php
/**
 * The Template for displaying Tournament Header Shortcode.
 *
 * Since 0.15.0 ( step 7.13a ) the tournament page's band ( tournament/tournament-band.php, data from
 * Sports_Leagues_Tournament_Header::get_data() ): the shortcode, the Tournament Header block and the old Builder's
 * header block look like the tournament page, never as its h1, and without its stage links ( one row ). Only a
 * public tournament renders ( published or Hidden, stage and root alike ); "Title as a Link" links a published one only - a Hidden tournament has no page.
 * The `layout="v1"` file is gone: the loader falls back to this one.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/shortcode-tournament-header.php.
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

$data = (object) wp_parse_args(
	$data,
	[
		'title_as_link'   => 0,
		'tournament_id'   => '',
		'stage_id'        => '',
		'season_selector' => 0,
		'title'           => '',
		'class'           => '',
		'title_field'     => '',
	]
);

if ( ! absint( $data->tournament_id ) ) {
	return;
}

$sl_post_id = absint( $data->stage_id ) ?: absint( $data->tournament_id );
$sl_root_id = Sports_Leagues_Tournament_Header::get_root_id( $sl_post_id );
$sl_public  = [ 'publish', 'sl-hidden' ];

// SL-BUG-060: another post type, a draft, a private or trashed tournament printed by ID.
if ( ! $sl_root_id || ! in_array( get_post_status( $sl_root_id ), $sl_public, true ) || ! in_array( get_post_status( $sl_post_id ), $sl_public, true ) ) {
	return;
}

$sl_band = Sports_Leagues_Tournament_Header::get_data( $sl_post_id, Sports_Leagues::string_to_bool( $data->season_selector ) );

if ( empty( $sl_band ) ) {
	return;
}

$sl_band['name_h1'] = false;

// No stage links outside the tournament page ( owner, session 261 ): on a post they lead away from it. One row.
$sl_band['stages'] = [];

if ( '' !== trim( (string) $data->title ) ) {
	$sl_band['title'] = (string) $data->title;
} elseif ( 'league' === $data->title_field ) {
	$sl_tournament = sports_leagues()->tournament->get_tournament( $sl_root_id );
	$sl_league     = $sl_tournament ? (string) ( $sl_tournament->league_text ?? '' ) : '';

	if ( '' !== $sl_league ) {
		$sl_band['title'] = $sl_league;
	}
}

// SL-BUG-059: a Hidden tournament keeps its name, no link ( it would 404 ).
if ( Sports_Leagues::string_to_bool( $data->title_as_link ) && 'publish' === get_post_status( $sl_post_id ) && 'publish' === get_post_status( $sl_root_id ) ) {
	$sl_band['title_link'] = (string) get_permalink( $sl_post_id );
}
?>
<div class="anwp-sl-lb anwp-sl-lb--tournament sl-tournament-header <?php echo esc_attr( $data->class ); ?>">
	<div class="anwp-sl-lb__block anwp-sl-lb__block--tournament_header">
		<?php sports_leagues()->load_partial( $sl_band, 'tournament/tournament-band' ); ?>
	</div>
</div>
