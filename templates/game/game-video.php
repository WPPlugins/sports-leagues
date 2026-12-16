<?php
/**
 * The Template for displaying Game >> Video section.
 *
 * Layout Builder 2's look ( board 20 ): the main video, then the additional ones. YouTube with the
 * "YouTube" / "Mixed" player setting = a thumbnail that opens core's video modal; other videos play in
 * Plyr. Data from Sports_Leagues_Game_Sections::get_videos().
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-video.php.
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

$data = (object) wp_parse_args(
	$data,
	[
		'game_id' => '',
		'header'  => true,
	]
);

$sl_items = Sports_Leagues_Game_Sections::get_videos( absint( $data->game_id ) );

if ( empty( $sl_items ) ) {
	return;
}

/**
 * Hook: sports-leagues/tmpl-game/video_before
 *
 * @param object $data Game data
 *
 * @since 0.1.0
 */
do_action( 'sports-leagues/tmpl-game/video_before', $data );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--game_video">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'game__video__video', __( 'Video', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<div class="anwp-sl-lb__videos game__video">
		<?php foreach ( $sl_items as $sl_item ) : ?>
			<?php $sl_title = '' !== $sl_item['info'] ? $sl_item['info'] : $sl_item['label']; ?>
			<div class="anwp-sl-lb__video-item">
				<?php if ( 'youtube' === $sl_item['kind'] ) : ?>
					<button type="button" class="anwp-sl-lb__video anwp-sl-v-video__item" data-url="<?php echo esc_attr( $sl_item['id'] ); ?>" aria-label="<?php echo esc_attr( $sl_title ); ?>">
						<img class="anwp-sl-lb__video-thumb" src="<?php echo esc_url( $sl_item['thumb'] ); ?>" alt="" width="480" height="360" loading="lazy">
						<span class="anwp-sl-lb__video-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" focusable="false"><path d="M8 5v14l11-7z" fill="currentColor"></path></svg></span>
						<?php if ( '' !== $sl_item['info'] ) : ?>
							<span class="anwp-sl-lb__video-cap"><?php echo esc_html( $sl_item['info'] ); ?></span>
						<?php endif; ?>
					</button>
				<?php else : ?>
					<div class="anwp-sl-lb__video-frame">
						<?php if ( 'plyr' === $sl_item['kind'] && 'site' === $sl_item['provider'] ) : ?>
							<video class="anwp-sl-video-player" playsinline controls preload="metadata">
								<source src="<?php echo esc_url( $sl_item['url'] ); ?>" type="video/mp4">
							</video>
						<?php elseif ( 'plyr' === $sl_item['kind'] ) : ?>
							<div class="anwp-sl-video-player" data-plyr-provider="<?php echo esc_attr( $sl_item['provider'] ); ?>" data-plyr-embed-id="<?php echo esc_attr( $sl_item['id'] ); ?>"></div>
						<?php elseif ( 'native' === $sl_item['kind'] ) : ?>
							<video playsinline controls preload="metadata">
								<source src="<?php echo esc_url( $sl_item['url'] ); ?>" type="video/mp4">
							</video>
						<?php elseif ( 'vimeo' === $sl_item['kind'] ) : ?>
							<iframe src="<?php echo esc_url( $sl_item['url'] ); ?>" title="<?php echo esc_attr( $sl_title ); ?>" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
						<?php endif; ?>
					</div>
					<?php if ( '' !== $sl_item['info'] ) : ?>
						<div class="anwp-sl-lb__note"><?php echo esc_html( $sl_item['info'] ); ?></div>
					<?php endif; ?>
				<?php endif; ?>
			</div>
		<?php endforeach; ?>
	</div>
</div>
