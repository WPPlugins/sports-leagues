<?php
/**
 * The Template for displaying Teams Shortcode.
 *
 * Since 0.15.0 ( step 7.13a ) one tile per team in the Layout Builder 2 look: crest over the full name ( two lines
 * at most ), the tiles fill the width ( default ) or keep a fixed column count ( 2col / 3col / 4col / 6col ).
 * The Teams widget and the Teams block print it too - the block adds `list` ( one row per team ), the
 * abbreviation as the name, the small logo and a name size. A team without a page ( Hidden ) is a tile without a link.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/shortcode-teams.php.
 *
 * @var object $data - Object with shortcode data.
 *
 * @author           Andrei Strekozov <anwp.pro>
 * @package          Sports-Leagues/Templates
 *
 * @since            0.5.5
 *
 * @version          0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

$data = (object) wp_parse_args(
	$data,
	[
		'stage_id'       => '',
		'layout'         => '',
		'context'        => 'shortcode',
		'logo_height'    => '50px',
		'logo_width'     => '50px',
		'exclude_ids'    => '',
		'include_ids'    => '',
		'show_team_name' => '1',
		'name'           => 'title', // title | abbr ( the Teams block's "Abbreviation", full name without one )
		'logo_size'      => 'big', // big | small ( the Teams block )
		'text_size'      => '', // name font size in px ( the Teams block )
		'class'          => '',
	]
);

if ( ! empty( $data->include_ids ) ) {
	$teams_array = wp_parse_id_list( $data->include_ids );
} else {

	if ( empty( $data->stage_id ) ) {
		return;
	}

	$teams_array = sports_leagues()->tournament->get_stage_teams( $data->stage_id, 'all' );

	// Check exclude ids
	if ( ! empty( $data->exclude_ids ) ) {
		$exclude     = $data->exclude_ids ? wp_parse_id_list( $data->exclude_ids ) : [];
		$teams_array = array_diff( $teams_array, $exclude );
	}
}

$sl_teams = [];

foreach ( $teams_array as $team ) {
	$team_data = sports_leagues()->team->get_team_by_id( $team );

	if ( empty( $team_data->id ) || ! intval( $team_data->id ) ) {
		continue;
	}

	$sl_teams[] = $team_data;
}

if ( empty( $sl_teams ) ) {
	return;
}

$sl_layout    = in_array( $data->layout, [ '2col', '3col', '4col', '6col', 'list' ], true ) ? $data->layout : 'fill';
$sl_show_name = Sports_Leagues::string_to_bool( $data->show_team_name );

// The crest size of the fill layout ( the column layouts size it by the column ); the shortcode class validated it.
// A width of "auto" stays unset: the tile width is calc()-ed from it.
$sl_size_style = '';

if ( in_array( $sl_layout, [ 'fill', 'list' ], true ) ) {
	$sl_size_style = ( 'auto' === $data->logo_width ? '' : '--sl-teams-logo-w:' . $data->logo_width . ';' ) . '--sl-teams-logo-h:' . $data->logo_height . ';';
}

if ( absint( $data->text_size ) ) {
	$sl_size_style .= '--sl-teams-name-size:' . absint( $data->text_size ) . 'px;';
}
?>
<div class="anwp-sl-lb teams teams--shortcode context--<?php echo esc_attr( $data->context . ' ' . $data->class ); ?>">
	<div class="anwp-sl-lb__teams anwp-sl-lb__teams--<?php echo esc_attr( $sl_layout . ( $sl_show_name ? '' : ' anwp-sl-lb__teams--noname' ) ); ?>"<?php echo $sl_size_style ? ' style="' . esc_attr( $sl_size_style ) . '"' : ''; ?>>
		<?php
		foreach ( $sl_teams as $team_data ) :
			$sl_logo = 'small' === $data->logo_size && ! empty( $team_data->logo_small ) ? $team_data->logo_small : ( $team_data->logo ?: ( $team_data->logo_small ?? '' ) );
			$sl_name = 'abbr' === $data->name && '' !== (string) $team_data->abbr ? (string) $team_data->abbr : (string) $team_data->title;
			$sl_tag  = $team_data->link ? 'a' : 'div';
			?>
			<<?php echo tag_escape( $sl_tag ); ?> class="anwp-sl-lb__teams-item"
				<?php if ( $team_data->link ) : ?>
					href="<?php echo esc_url( $team_data->link ); ?>"
				<?php endif; ?>
				<?php if ( ! $sl_show_name ) : ?>
					title="<?php echo esc_attr( $team_data->title ); ?>"<?php echo $team_data->link ? ' aria-label="' . esc_attr( $team_data->title ) . '"' : ''; ?>
				<?php endif; ?>>
				<?php if ( $sl_logo ) : ?>
					<img class="anwp-sl-lb__teams-logo" src="<?php echo esc_url( $sl_logo ); ?>" alt="" loading="lazy">
				<?php else : ?>
					<span class="anwp-sl-lb__teams-logo anwp-sl-lb__teams-logo--empty" aria-hidden="true"></span>
				<?php endif; ?>
				<?php if ( $sl_show_name ) : ?>
					<span class="anwp-sl-lb__teams-name"><?php echo esc_html( $sl_name ); ?></span>
				<?php endif; ?>
			</<?php echo tag_escape( $sl_tag ); ?>>
		<?php endforeach; ?>
	</div>
</div>
