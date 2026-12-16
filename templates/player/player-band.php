<?php
/**
 * The player band ( board 22, 0.15.0 step 7.8b1 ): one template for the classic player page
 * ( player/player-header.php ) and Premium's Layout Builder 2 Player Header ( lb2/player/header.php loads it ).
 *
 * Data from Sports_Leagues_Player_Header::get_data(); Premium adds `recent`. No right column ( every free band,
 * a Premium one before his first result ) = `--solo`: the facts sit under the name column.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/player/player-band.php.
 *
 * @var array $data {
 *     name, full_name, name_h1 ( bool: the name is the page h1 ), photo ( URL ), has_photo, photo_title, ground ( '' = the Header colour ), position,
 *     team: { title, link, logo } | [], nationality: [ { code, name } ],
 *     facts / more: [ { label, value, sub, flag, link, links: [ { label, url } ] } ],
 *     recent: { form: [ { result, label, title } ], label, summary, win, loss, labels } | [],
 *     labels: { more }
 * }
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
		'name'        => '',
		'full_name'   => '',
		'name_h1'     => false,
		'photo'       => '',
		'has_photo'   => false,
		'photo_title' => '',
		'ground'      => '',
		'position'    => '',
		'team'        => [],
		'nationality' => [],
		'facts'       => [],
		'more'        => [],
		'recent'      => [],
		'labels'      => [],
	]
);

$sl_recent  = (array) $data['recent'];
$sl_classes = 'anwp-sl-lb__player-header'
	. ( empty( $sl_recent ) ? ' anwp-sl-lb__player-header--solo' : '' )
	. ( empty( $data['facts'] ) && empty( $data['more'] ) ? ' is-bare' : '' );

// The name is the page h1 only when the theme title is hidden ( decision 28 ), else a div.
$sl_name_tag = $data['name_h1'] ? 'h1' : 'div';

$sl_print_rows = static function ( array $rows ) {
	foreach ( $rows as $sl_meta_row ) :
		?>
		<div class="anwp-sl-lb__player-header-meta-row">
			<span class="anwp-sl-lb__player-header-meta-label"><?php echo esc_html( $sl_meta_row['label'] ); ?></span>
			<span class="anwp-sl-lb__player-header-meta-value">
				<?php
				if ( '' !== $sl_meta_row['flag'] ) {
					sports_leagues()->load_partial(
						[
							'country_code'  => $sl_meta_row['flag'],
							'wrapper_class' => 'anwp-sl-lb__flag',
							'width'         => 16,
						],
						'general/flag'
					);
				}

				if ( ! empty( $sl_meta_row['links'] ) ) :
					foreach ( $sl_meta_row['links'] as $sl_link_index => $sl_social ) :
						echo $sl_link_index ? '<span aria-hidden="true"> · </span>' : '';
						?>
						<a href="<?php echo esc_url( $sl_social['url'] ); ?>" target="_blank" rel="noopener"><?php echo esc_html( $sl_social['label'] ); ?></a>
						<?php
					endforeach;
				elseif ( '' !== $sl_meta_row['link'] ) :
					?>
					<a href="<?php echo esc_url( $sl_meta_row['link'] ); ?>"><?php echo esc_html( $sl_meta_row['value'] ); ?></a>
				<?php else : ?>
					<span><?php echo esc_html( $sl_meta_row['value'] ); ?></span>
				<?php endif; ?>
				<?php if ( '' !== $sl_meta_row['sub'] ) : ?>
					<small><?php echo esc_html( $sl_meta_row['sub'] ); ?></small>
				<?php endif; ?>
			</span>
		</div>
		<?php
	endforeach;
};
?>
<div class="<?php echo esc_attr( $sl_classes ); ?>"<?php echo '' !== $data['ground'] ? ' style="--ph-team: ' . esc_attr( $data['ground'] ) . '"' : ''; ?>>
	<div class="anwp-sl-lb__player-header-body">
		<div class="anwp-sl-lb__player-header-left">
			<div class="anwp-sl-lb__player-header-main">
				<img class="anwp-sl-lb__player-header-photo<?php echo $data['has_photo'] ? '' : ' is-empty'; ?>" src="<?php echo esc_url( $data['photo'] ); ?>" alt="<?php echo esc_attr( $data['has_photo'] ? $data['name'] : '' ); ?>"<?php echo '' !== $data['photo_title'] ? ' title="' . esc_attr( $data['photo_title'] ) . '"' : ''; ?> width="72" height="72">
				<div class="anwp-sl-lb__player-header-id">
					<<?php echo tag_escape( $sl_name_tag ); ?> class="anwp-sl-lb__player-header-name"><?php echo esc_html( $data['name'] ); ?></<?php echo tag_escape( $sl_name_tag ); ?>>
					<?php if ( '' !== $data['full_name'] ) : ?>
						<div class="anwp-sl-lb__player-header-fullname"><?php echo esc_html( $data['full_name'] ); ?></div>
					<?php endif; ?>
					<?php if ( '' !== $data['position'] || ! empty( $data['team'] ) || ! empty( $data['nationality'] ) ) : ?>
						<div class="anwp-sl-lb__player-header-badges">
							<?php if ( '' !== $data['position'] ) : ?>
								<span class="anwp-sl-lb__player-header-pos"><?php echo esc_html( $data['position'] ); ?></span>
							<?php endif; ?>

							<?php
							if ( ! empty( $data['team'] ) ) :
								$sl_team_tag = '' !== $data['team']['link'] ? 'a' : 'span';
								?>
								<<?php echo tag_escape( $sl_team_tag ); ?> class="anwp-sl-lb__player-header-team"<?php echo 'a' === $sl_team_tag ? ' href="' . esc_url( $data['team']['link'] ) . '"' : ''; ?>>
									<?php if ( '' !== $data['team']['logo'] ) : ?>
										<img src="<?php echo esc_url( $data['team']['logo'] ); ?>" alt="" width="22" height="22" loading="lazy">
									<?php endif; ?>
									<span><?php echo esc_html( $data['team']['title'] ); ?></span>
								</<?php echo tag_escape( $sl_team_tag ); ?>>
							<?php endif; ?>

							<?php foreach ( $data['nationality'] as $sl_country ) : ?>
								<span class="anwp-sl-lb__player-header-nat">
									<?php
									sports_leagues()->load_partial(
										[
											'country_code'  => $sl_country['code'],
											'wrapper_class' => 'anwp-sl-lb__flag',
											'width'         => 16,
										],
										'general/flag'
									);
									?>
									<span><?php echo esc_html( $sl_country['name'] ); ?></span>
								</span>
							<?php endforeach; ?>
						</div>
					<?php endif; ?>
				</div>
			</div>

			<?php if ( ! empty( $data['facts'] ) ) : ?>
				<div class="anwp-sl-lb__player-header-meta">
					<?php $sl_print_rows( $data['facts'] ); ?>
				</div>
			<?php endif; ?>

			<?php if ( ! empty( $data['more'] ) ) : ?>
				<details class="anwp-sl-lb__player-header-more">
					<summary><?php echo esc_html( sprintf( $data['labels']['more'] ?? '%s', number_format_i18n( count( $data['more'] ) ) ) ); ?></summary>
					<div class="anwp-sl-lb__player-header-meta">
						<?php $sl_print_rows( $data['more'] ); ?>
					</div>
				</details>
			<?php endif; ?>
		</div>

		<?php if ( ! empty( $sl_recent ) ) : ?>
			<div class="anwp-sl-lb__player-header-right">
				<div>
					<div class="anwp-sl-lb__player-header-k"><?php echo esc_html( $sl_recent['label'] ); ?></div>
					<div class="anwp-sl-lb__form">
						<?php foreach ( $sl_recent['form'] as $sl_chip ) : ?>
							<span class="anwp-sl-lb__res anwp-sl-lb__res--<?php echo esc_attr( $sl_chip['result'] ); ?>" title="<?php echo esc_attr( $sl_chip['title'] ); ?>"><?php echo esc_html( $sl_chip['label'] ); ?></span>
						<?php endforeach; ?>
					</div>
					<div class="anwp-sl-lb__player-header-sum"><?php echo esc_html( $sl_recent['summary'] ); ?></div>
				</div>
				<?php foreach ( [ 'win', 'loss' ] as $sl_result_key ) : ?>
					<?php if ( ! empty( $sl_recent[ $sl_result_key ] ) ) : ?>
						<div>
							<div class="anwp-sl-lb__player-header-k"><?php echo esc_html( $sl_recent['labels'][ $sl_result_key ] ); ?></div>
							<div class="anwp-sl-lb__player-header-v">
								<span><?php echo esc_html( $sl_recent[ $sl_result_key ]['date'] ); ?></span>
								<small><?php echo esc_html( $sl_recent[ $sl_result_key ]['line'] ); ?></small>
							</div>
						</div>
					<?php endif; ?>
				<?php endforeach; ?>
			</div>
		<?php endif; ?>
	</div>
</div>
