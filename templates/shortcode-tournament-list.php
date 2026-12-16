<?php
/**
 * The Template for displaying Tournament List Shortcode.
 *
 * Since 0.15.0 ( step 7.13a ) one row per tournament in the Layout Builder 2 look: logo, title and the tournament
 * band's meta line ( subtitle · league · dates, minus what the title already says ). Was a stack of Tournament
 * Header boxes. A row links only when the tournament is published - a Hidden one has no page ( SL-BUG-059 ).
 * A tournament running today ( inside its stored dates ) carries a "Current" chip; 2 columns from a 720px width.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/shortcode-tournament-list.php.
 *
 * @var object $data - Object with shortcode data.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.5.17
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

$data = (object) wp_parse_args(
	$data,
	[
		'status'       => '',
		'sort_by_date' => '',
		'limit'        => 0,
		'exclude_ids'  => '',
		'include_ids'  => '',
		'date_from'    => '',
		'date_to'      => '',
	]
);

$tournaments = sports_leagues()->tournament->get_tournaments_extended( $data );

if ( empty( $tournaments ) ) {
	return;
}

// The logo column only when one of the tournaments has a logo: empty squares on every row read as broken images.
$sl_logos = [];

foreach ( $tournaments as $tournament ) {
	$sl_logos[ $tournament->ID ] = (string) get_the_post_thumbnail_url( $tournament, 'medium' );
}

$sl_has_logo = (bool) array_filter( $sl_logos );

// "Current" = today inside the stored dates, the same rule as status="active" ( get_tournaments_extended() ).
$sl_today = current_time( 'Y-m-d' );
?>
<div class="anwp-sl-lb tournament__list tournament-list--shortcode">
	<div class="anwp-sl-lb__tour-list">
		<?php
		foreach ( $tournaments as $tournament ) :
			$sl_title = (string) $tournament->post_title;
			$sl_logo  = $sl_logos[ $tournament->ID ];
			$sl_meta  = Sports_Leagues_Tournament_Header::get_meta_line( $sl_title, Sports_Leagues_Tournament_Header::get_meta_parts( (int) $tournament->ID ) );
			$sl_link  = 'publish' === get_post_status( $tournament ) ? get_permalink( $tournament ) : '';
			$sl_tag   = $sl_link ? 'a' : 'div';
			$sl_from  = (string) get_post_meta( $tournament->ID, '_sl_date_from', true );
			$sl_to    = (string) get_post_meta( $tournament->ID, '_sl_date_to', true );
			$sl_now   = preg_match( '/^\d{4}-\d{2}-\d{2}\|\d{4}-\d{2}-\d{2}$/', $sl_from . '|' . $sl_to ) && $sl_from <= $sl_today && $sl_today <= $sl_to; // Both dates Y-m-d, as the band reads them.
			?>
			<<?php echo tag_escape( $sl_tag ); ?> class="anwp-sl-lb__tour-list-item"<?php echo $sl_link ? ' href="' . esc_url( $sl_link ) . '"' : ''; ?>>
				<?php if ( $sl_logo ) : ?>
					<img class="anwp-sl-lb__tour-list-logo" src="<?php echo esc_url( $sl_logo ); ?>" width="40" height="40" alt="" loading="lazy">
				<?php elseif ( $sl_has_logo ) : ?>
					<span class="anwp-sl-lb__tour-list-logo anwp-sl-lb__tour-list-logo--empty" aria-hidden="true"></span>
				<?php endif; ?>
				<span class="anwp-sl-lb__tour-list-id">
					<span class="anwp-sl-lb__tour-list-title">
						<span><?php echo esc_html( $sl_title ); ?></span>
						<?php if ( $sl_now ) : ?>
							<span class="anwp-sl-lb__tour-list-chip"><?php echo esc_html_x( 'Current', 'tournament list: the tournament running today', 'sports-leagues' ); ?></span>
						<?php endif; ?>
					</span>
					<?php if ( '' !== $sl_meta ) : ?>
						<span class="anwp-sl-lb__tour-list-meta"><?php echo esc_html( $sl_meta ); ?></span>
					<?php endif; ?>
				</span>
			</<?php echo tag_escape( $sl_tag ); ?>>
		<?php endforeach; ?>
	</div>
</div>
