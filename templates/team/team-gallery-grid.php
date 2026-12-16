<?php
/**
 * The Template for displaying Team >> Gallery grid ( board 21 ): Layout Builder 2's gallery tiles.
 *
 * Inner HTML only: core's team/team-gallery.php and LB2's Team Gallery block ( lb2/team/gallery.php ) print the
 * section wrapper and header around it. Up to 6 tiles - past 6 photos the sixth reads "+N" and opens the lightbox,
 * which steps through every photo ( modules-core/lbGallery.js ). 1, 2, 4 and 5 tiles get their own grid
 * ( `anwp-sl-lb__gallery--t{N}` ), so 3 columns never leave an orphan row.
 * Data from Sports_Leagues_Team_Sections::get_gallery_output().
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-gallery-grid.php.
 *
 * @var array $data { photos: [ { url, thumb, alt } ], shown, more, tiles ( class or '' ), notes, label }.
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

$data = wp_parse_args(
	(array) $data,
	[
		'photos' => [],
		'shown'  => 0,
		'more'   => 0,
		'tiles'  => '',
		'notes'  => '',
		'label'  => '',
	]
);

if ( empty( $data['photos'] ) ) {
	return;
}

$sl_shown = absint( $data['shown'] );
$sl_more  = absint( $data['more'] );
?>
<div class="anwp-sl-lb__gallery <?php echo esc_attr( $data['tiles'] ); ?>" data-sl-lb-gallery>
	<?php foreach ( array_values( $data['photos'] ) as $sl_index => $sl_photo ) : ?>
		<?php
		$sl_is_more   = $sl_more && $sl_index === $sl_shown;
		$sl_is_hidden = $sl_index > $sl_shown || ( ! $sl_more && $sl_index >= $sl_shown );
		$sl_alt       = '' !== (string) ( $sl_photo['alt'] ?? '' ) ? $sl_photo['alt'] : $data['label'];
		?>
		<a class="anwp-sl-lb__gallery-tile<?php echo $sl_is_more ? ' is-more' : ''; ?><?php echo $sl_is_hidden ? ' is-hidden' : ''; ?>" href="<?php echo esc_url( $sl_photo['url'] ); ?>"<?php echo $sl_is_hidden ? ' tabindex="-1"' : ''; ?>>
			<?php if ( ! $sl_is_hidden ) : ?>
				<img src="<?php echo esc_url( $sl_photo['thumb'] ); ?>" alt="<?php echo esc_attr( $sl_is_more ? '' : $sl_alt ); ?>" loading="lazy">
			<?php endif; ?>
			<?php if ( $sl_is_more ) : ?>
				<span class="anwp-sl-lb__gallery-more">+<?php echo absint( $sl_more ); ?></span>
			<?php endif; ?>
		</a>
	<?php endforeach; ?>
</div>
<?php if ( '' !== $data['notes'] ) : ?>
	<div class="anwp-sl-lb__note"><?php echo wp_kses_post( $data['notes'] ); ?></div>
<?php endif; ?>
