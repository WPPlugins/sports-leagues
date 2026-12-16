<?php
/**
 * The Template for displaying Standing Table Shortcode.
 *
 * LB2's standings grid with column auto-fit ( the grid itself: standing/standing-grid.php ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/shortcode-standing.php.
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

// Check for required data
if ( empty( $data->id ) || 'sl_standing' !== get_post_type( $data->id ) ) {
	return;
}

// Merge with default params ( before the layout filter, so an alternative layout gets them too - SL-BUG-058 )
$data = (object) wp_parse_args(
	$data,
	[
		'title'           => '',
		'context'         => 'shortcode',
		'partial'         => '',
		'subheader_text'  => '',
		'subheader_class' => '',
		'bottom_link'     => '',
		'link_text'       => '',
		'exclude_ids'     => '',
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

$standing_id = (int) $data->id;
$table       = Sports_Leagues_Standing_Table::prepare( $standing_id, '', $data );

// Check data is valid
if ( null === $table ) {
	return;
}

$show_full_screen = 'no' !== Sports_Leagues_Customizer::get_value( 'standing', 'show_standing_full_screen_link' );
$wrapper_id       = Sports_Leagues_Standing_Table::get_wrapper_id( $standing_id, '' );

ob_start();

/**
 * Fires in the standing's top row, between the group label and the full-screen link
 * ( Premium prints its conference / division switcher here ).
 *
 * @param object $data        Template args.
 * @param int    $standing_id Standing ID.
 * @param string $layout      '' ( full ) or 'mini' ( the mini has no top row: there it fires right above the grid ).
 *
 * @since 0.15.0
 */
do_action( 'sports-leagues/tmpl-standing/before_grid', $data, $standing_id, '' );

$top_extra = trim( ob_get_clean() );
?>
<div class="anwp-sl-lb anwp-sl-lb--standing standing standing--shortcode standing__inner standing-<?php echo (int) $standing_id; ?> context--<?php echo esc_attr( $data->context ); ?>">
	<?php if ( $data->title ) : ?>
		<div class="anwp-sl-lb__header"><span class="anwp-sl-lb__header-text standing__title"><?php echo esc_html( $data->title ); ?></span></div>
	<?php endif; ?>

	<?php if ( $data->subheader_text || $show_full_screen || $top_extra ) : ?>
		<div class="anwp-sl-lb__st-top <?php echo esc_attr( $data->subheader_class ); ?>">
			<?php if ( $data->subheader_text ) : ?>
				<div class="anwp-sl-lb__st-group"><?php echo esc_html( $data->subheader_text ); ?></div>
			<?php endif; ?>

			<?php echo $top_extra; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- action output, escaped by its callbacks ?>

			<?php if ( $show_full_screen ) : ?>
				<a class="anwp-sl-lb__st-full-screen anwp-sl-modal-full-open" href="#" data-target="#<?php echo esc_attr( $wrapper_id ); ?>">
					<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
					<?php echo esc_html( Sports_Leagues_Text::get_value( 'shortcode__standing__show_in_full_screen', __( 'show in full screen', 'sports-leagues' ) ) ); ?>
				</a>
			<?php endif; ?>
		</div>
	<?php endif; ?>

	<?php
	sports_leagues()->load_partial(
		[
			'table'      => $table,
			'wrapper_id' => $wrapper_id,
			'label'      => $data->subheader_text ? $data->subheader_text : ( $data->title ? $data->title : get_the_title( $standing_id ) ),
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
