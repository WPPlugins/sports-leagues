<?php
/**
 * The Template for displaying Game >> Gallery section.
 *
 * Layout Builder 2's look ( board 20 ): a 3-column grid; past 6 photos the sixth tile reads "+N" and
 * opens the lightbox, which steps through every photo. Data from Sports_Leagues_Game_Sections::get_gallery().
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-gallery.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.7.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'game_id' => '',
		'header'  => true,
	]
);

$sl_gallery = Sports_Leagues_Game_Sections::get_gallery( absint( $data->game_id ) );

if ( empty( $sl_gallery ) ) {
	return;
}

$sl_shown = absint( $sl_gallery['shown'] );
$sl_more  = absint( $sl_gallery['more'] );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--game_gallery">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'game__game_gallery', __( 'Gallery', 'sports-leagues' ) ) ); ?></span>
			<span class="anwp-sl-lb__header-meta"><?php echo esc_html( Sports_Leagues_Game_Sections::get_photo_count_label( $sl_gallery['count'] ) ); ?></span>
		</div>
	<?php endif; ?>

	<div class="anwp-sl-lb__gallery" data-sl-lb-gallery>
		<?php foreach ( array_values( $sl_gallery['photos'] ) as $sl_index => $sl_photo ) : ?>
			<?php
			$sl_is_more   = $sl_more && $sl_index === $sl_shown;
			$sl_is_hidden = $sl_index > $sl_shown || ( ! $sl_more && $sl_index >= $sl_shown );
			$sl_alt       = '' !== $sl_photo['alt'] ? $sl_photo['alt'] : $sl_gallery['label'];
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

	<?php if ( '' !== $sl_gallery['notes'] ) : ?>
		<div class="anwp-sl-lb__note"><?php echo wp_kses_post( $sl_gallery['notes'] ); ?></div>
	<?php endif; ?>
</div>
