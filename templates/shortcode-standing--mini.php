<?php
/**
 * The Template for displaying Standing Table Shortcode. Layout "mini". Used for widget.
 *
 * Same grid as the full table ( standing/standing-grid.php ): the mini column list, the team abbreviation by
 * default, no form, no full-screen link.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/shortcode-standing--mini.php.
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

// Defaults first: an alternative layout must get `team_name => abbr` too ( SL-BUG-058 ).
$data = (object) wp_parse_args(
	$data,
	[
		'title'       => '',
		'id'          => '',
		'exclude_ids' => '',
		'context'     => '',
		'team_name'   => 'abbr',
		'partial'     => '',
		'bottom_link' => '',
		'link_text'   => '',
	]
);

/**
 * Disable loading default standing layout.
 *
 * @param $data
 *
 * @since 0.5.14
 */
if ( apply_filters( 'sports-leagues/tmpl-standing/disable_default_layout', false, $data ) ) {

	/**
	 * Use this hook to load alternative layout.
	 *
	 * @param object $data
	 *
	 * @since 0.5.14
	 */
	do_action( 'sports-leagues/tmpl-standing/alternative_layout', $data );

	return;
}

$standing_id = ( 'widget' === $data->context && ! empty( $data->standing ) ) ? absint( $data->standing ) : absint( $data->id );

// Check for required data
if ( ! $standing_id || 'sl_standing' !== get_post_type( $standing_id ) ) {
	return;
}

$table = Sports_Leagues_Standing_Table::prepare( $standing_id, 'mini', $data );

if ( null === $table ) {
	return;
}
?>
<div class="anwp-sl-lb anwp-sl-lb--standing standing standing--widget standing__inner standing-<?php echo (int) $standing_id; ?> context--<?php echo esc_attr( $data->context ); ?>">
	<?php if ( $data->title ) : ?>
		<div class="anwp-sl-lb__header"><span class="anwp-sl-lb__header-text standing__title"><?php echo esc_html( $data->title ); ?></span></div>
	<?php endif; ?>

	<?php
	/** This action is documented in sports-leagues/templates/shortcode-standing.php */
	do_action( 'sports-leagues/tmpl-standing/before_grid', $data, $standing_id, 'mini' );

	sports_leagues()->load_partial(
		[
			'table'      => $table,
			'wrapper_id' => Sports_Leagues_Standing_Table::get_wrapper_id( $standing_id, 'mini' ),
			'label'      => $data->title ? $data->title : get_the_title( $standing_id ),
		],
		'standing/standing-grid'
	);
	?>

	<?php
	if ( 'tournament' === $data->bottom_link ) :
		$stage_post = get_post( absint( get_post_meta( $standing_id, '_sl_stage_id', true ) ) );

		if ( $stage_post && $stage_post->post_parent ) :
			?>
			<div class="anwp-sl-lb__st-link">
				<a href="<?php echo esc_url( get_permalink( $stage_post->post_parent ) ); ?>"><?php echo esc_html( $data->link_text ? $data->link_text : get_the_title( $stage_post->post_parent ) ); ?></a>
			</div>
			<?php
		endif;
	endif;
	?>
</div>
