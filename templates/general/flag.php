<?php
/**
 * The Template for displaying flag.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/general/flag.php.
 *
 * @var object $data - Object with widget data.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.13.6
 *
 * @version       0.14.2
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

$data = wp_parse_args(
	$data,
	[
		'country_code'  => '',
		'wrapper_class' => '',
		'size'          => 16,
		'width'         => 0,
	]
);

if ( empty( $data['country_code'] ) ) {
	return;
}

/*
|--------------------------------------------------------------------
| Load Legacy flags
|--------------------------------------------------------------------
*/
if ( 'legacy' === sports_leagues()->customizer->get_value( 'general', 'flags' ) ) {
	sports_leagues()->load_partial( $data, 'general/flag--legacy' );

	return;
}

static $flags_url = null;

if ( null === $flags_url ) {
	// Filtered URL must stay same-origin - browsers block cross-origin SVG <use> refs (used below), even with CORS headers.
	$flags_url = apply_filters( 'sports-leagues/media/modify_url_svg_sprite', sports_leagues()->helper->get_flags_sprite_url() );
}

/*
|--------------------------------------------------------------------
| Size
|--------------------------------------------------------------------
*/
if ( absint( $data['width'] ) > 10 ) {
	$flag_size = absint( $data['width'] );
} else {
	$flag_size = 32 === absint( $data['size'] ) ? 25 : 18;
}

/*
|--------------------------------------------------------------------
| Parsed country code
|--------------------------------------------------------------------
*/
$code_parsed = sports_leagues()->helper->get_flag_symbol( (string) $data['country_code'] );

/*
|--------------------------------------------------------------------
| Render Flag
|--------------------------------------------------------------------
*/
?>
<svg class="sl-flag--rounded <?php echo esc_attr( $data['wrapper_class'] ); ?>"
	data-toggle="anwp-sl-tooltip" data-tippy-content="<?php echo esc_attr( sports_leagues()->data->get_country_by_code( $data['country_code'] ) ); ?>"
	width="<?php echo absint( $flag_size ); ?>" height="<?php echo absint( $flag_size ); ?>">
	<use xlink:href="<?php echo esc_url( $flags_url ); ?>#sl-flag--<?php echo esc_attr( $code_parsed ); ?>"></use>
</svg>

