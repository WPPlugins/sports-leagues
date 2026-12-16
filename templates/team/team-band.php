<?php
/**
 * The Template for displaying the Team band ( boards 21 / 25, 0.15.0 step 7.7a ).
 *
 * One band for the classic team page ( team/team-header.php, data from Sports_Leagues_Team_Header::get_data() )
 * and Premium's Layout Builder Team Header block ( lb2/team/header.php ): team colour ground, logo on a white
 * disc, name + full-name line, flag + City · Conference · Division, season facts ( Premium ), meta row with
 * custom fields and social links, subteam links in the bottom row, right column with the form strip ( Premium ),
 * or a photo column ( the classic venue page, Sports_Leagues_Venue_Header::get_data(), board 25 Q5 ).
 * Compact ( smaller logo and name ) when nothing prints under the identity but subteam links.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-band.php.
 *
 * @var array $data {
 *     team_id, title, full_name, name_h1 ( bool: the name is the page h1 ), logo ( url ), color ( #hex, contrast-guarded; '' = the header colour ),
 *     subtitle, country ( code or '' ), facts: [ { label, value } ], caption, meta: [ { label, value, url } ],
 *     meta_html ( hook output for the meta row ), socials: [ { network, label, url, d } ],
 *     subteams: [ { title, url, current } ], form: [ { result, label, title } ], last_win / last_loss: { date, link, crest, line } or [],
 *     photo_id ( attachment ID: a photo column right of the band, phones under it ),
 *     labels.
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
		'team_id'   => 0,
		'title'     => '',
		'full_name' => '',
		'name_h1'   => false,
		'logo'      => '',
		'color'     => '',
		'subtitle'  => '',
		'country'   => '',
		'facts'     => [],
		'caption'   => '',
		'meta'      => [],
		'meta_html' => '',
		'socials'   => [],
		'subteams'  => [],
		'form'      => [],
		'last_win'  => [],
		'last_loss' => [],
		'photo_id'  => 0,
		'labels'    => [],
	]
);

if ( '' === $data['title'] ) {
	return;
}

$th_recent = array_filter(
	[
		'w' => [ $data['labels']['last_win'] ?? '', $data['last_win'] ],
		'l' => [ $data['labels']['last_loss'] ?? '', $data['last_loss'] ],
	],
	static function ( array $item ): bool {
		return ! empty( $item[1] );
	}
);

$th_has_right = ! empty( $data['form'] ) || ! empty( $th_recent );
$th_has_meta  = ! empty( $data['meta'] ) || ! empty( $data['socials'] ) || '' !== trim( (string) $data['meta_html'] );

// The name is the page h1 only when the theme title is hidden ( decision 28 ), else a div.
$th_name_tag = $data['name_h1'] ? 'h1' : 'div';

$th_photo_id = absint( $data['photo_id'] );

// Board 21 round 2: no meta row, no socials, no facts and no right column = a compact band ( a photo isn't compact ).
$th_compact = ! $th_has_meta && empty( $data['facts'] ) && ! $th_has_right && ! $th_photo_id;
?>
<div class="anwp-sl-lb__team-header<?php echo $th_compact ? ' anwp-sl-lb__team-header--compact' : ''; ?>"<?php echo '' !== $data['color'] ? ' style="--th-team: ' . esc_attr( $data['color'] ) . '"' : ''; ?>>
	<div class="anwp-sl-lb__team-header-left">
		<div class="anwp-sl-lb__team-header-main">
			<?php if ( '' !== $data['logo'] ) : ?>
				<img class="anwp-sl-lb__team-header-logo" src="<?php echo esc_url( $data['logo'] ); ?>" width="76" height="76" alt="">
			<?php endif; ?>
			<div class="anwp-sl-lb__team-header-identity">
				<<?php echo tag_escape( $th_name_tag ); ?> class="anwp-sl-lb__team-header-name"><?php echo esc_html( $data['title'] ); ?></<?php echo tag_escape( $th_name_tag ); ?>>
				<?php if ( '' !== $data['full_name'] ) : ?>
					<div class="anwp-sl-lb__team-header-fullname"><?php echo esc_html( $data['full_name'] ); ?></div>
				<?php endif; ?>
				<?php if ( '' !== $data['subtitle'] || '' !== $data['country'] ) : ?>
					<div class="anwp-sl-lb__team-header-subtitle">
						<?php
						if ( '' !== $data['country'] ) {
							sports_leagues()->load_partial(
								[
									'country_code'  => $data['country'],
									'wrapper_class' => 'anwp-sl-lb__team-header-flag',
									'width'         => 18,
								],
								'general/flag'
							);
						}
						?>
						<?php if ( '' !== $data['subtitle'] ) : ?>
							<span><?php echo esc_html( $data['subtitle'] ); ?></span>
						<?php endif; ?>
					</div>
				<?php endif; ?>
			</div>
		</div>

		<?php if ( ! empty( $data['facts'] ) ) : ?>
			<dl class="anwp-sl-lb__team-header-facts" aria-label="<?php echo esc_attr( $data['labels']['facts'] ?? '' ); ?>">
				<?php foreach ( $data['facts'] as $th_fact ) : ?>
					<div class="anwp-sl-lb__team-header-fact">
						<dt><?php echo esc_html( $th_fact['label'] ); ?></dt>
						<dd><?php echo esc_html( $th_fact['value'] ); ?></dd>
					</div>
				<?php endforeach; ?>
			</dl>
			<?php if ( '' !== $data['caption'] ) : ?>
				<div class="anwp-sl-lb__team-header-caption"><?php echo esc_html( $data['caption'] ); ?></div>
			<?php endif; ?>
		<?php endif; ?>

		<?php if ( $th_has_meta ) : ?>
			<div class="anwp-sl-lb__team-header-meta">
				<?php foreach ( $data['meta'] as $th_row ) : ?>
					<span>
						<small><?php echo esc_html( $th_row['label'] ); ?></small>
						<?php if ( '' !== $th_row['url'] ) : ?>
							<a href="<?php echo esc_url( $th_row['url'] ); ?>"<?php echo str_starts_with( $th_row['url'], home_url() ) ? '' : ' target="_blank" rel="nofollow noopener"'; ?>><?php echo esc_html( $th_row['value'] ); ?></a>
						<?php else : ?>
							<?php echo esc_html( $th_row['value'] ); ?>
						<?php endif; ?>
					</span>
				<?php endforeach; ?>
				<?php
				// Output of the old header's `fields_top` / `fields_bottom` hooks ( team/team-header.php collects it ).
				echo $data['meta_html']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- hook output, escaped by its callbacks.
				?>
				<?php if ( ! empty( $data['socials'] ) ) : ?>
					<span class="anwp-sl-lb__team-header-social">
						<?php foreach ( $data['socials'] as $th_social ) : ?>
							<a href="<?php echo esc_url( $th_social['url'] ); ?>" target="_blank" rel="nofollow noopener" aria-label="<?php echo esc_attr( $th_social['label'] ); ?>" title="<?php echo esc_attr( $th_social['label'] ); ?>">
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="<?php echo esc_attr( $th_social['d'] ); ?>"></path></svg>
							</a>
						<?php endforeach; ?>
					</span>
				<?php endif; ?>
			</div>
		<?php endif; ?>

		<?php
		// Board 25 Q4: subteams as links in the band's bottom row; the page's own team is the white pill, never a link.
		if ( ! empty( $data['subteams'] ) ) :
			?>
			<nav class="anwp-sl-lb__team-subs" aria-label="<?php echo esc_attr( $data['labels']['subteams'] ?? '' ); ?>">
				<?php foreach ( $data['subteams'] as $th_sub ) : ?>
					<?php if ( ! empty( $th_sub['current'] ) ) : ?>
						<span class="anwp-sl-lb__team-sub is-current" aria-current="page"><?php echo esc_html( $th_sub['title'] ); ?></span>
					<?php else : ?>
						<a class="anwp-sl-lb__team-sub" href="<?php echo esc_url( $th_sub['url'] ); ?>"><?php echo esc_html( $th_sub['title'] ); ?></a>
					<?php endif; ?>
				<?php endforeach; ?>
			</nav>
		<?php endif; ?>
	</div>

	<?php if ( $th_photo_id ) : ?>
		<div class="anwp-sl-lb__team-header-photo">
			<?php
			echo wp_get_attachment_image(
				$th_photo_id,
				'large',
				false,
				[ 'sizes' => '(max-width: 639px) 100vw, 320px' ]
			);
			?>
		</div>
	<?php endif; ?>

	<?php if ( $th_has_right ) : ?>
		<div class="anwp-sl-lb__team-header-right">
			<?php if ( ! empty( $data['form'] ) ) : ?>
				<div>
					<div class="anwp-sl-lb__team-header-k"><?php echo esc_html( $data['labels']['form'] ?? '' ); ?></div>
					<div class="anwp-sl-lb__form" role="list" aria-label="<?php echo esc_attr( $data['labels']['form'] ?? '' ); ?>">
						<?php foreach ( $data['form'] as $th_chip ) : ?>
							<span role="listitem" class="anwp-sl-lb__res anwp-sl-lb__res--<?php echo esc_attr( $th_chip['result'] ); ?>" title="<?php echo esc_attr( $th_chip['title'] ); ?>"><?php echo esc_html( $th_chip['label'] ); ?></span>
						<?php endforeach; ?>
					</div>
				</div>
			<?php endif; ?>
			<?php foreach ( $th_recent as $th_item ) : ?>
				<div>
					<div class="anwp-sl-lb__team-header-k"><?php echo esc_html( $th_item[0] ); ?></div>
					<div class="anwp-sl-lb__team-header-v">
						<a href="<?php echo esc_url( $th_item[1]['link'] ); ?>"><?php echo esc_html( $th_item[1]['date'] ); ?></a>
						<small>
							<?php if ( '' !== $th_item[1]['crest'] ) : ?>
								<img src="<?php echo esc_url( $th_item[1]['crest'] ); ?>" width="16" height="16" alt="">
							<?php endif; ?>
							<span><?php echo esc_html( $th_item[1]['line'] ); ?></span>
						</small>
					</div>
				</div>
			<?php endforeach; ?>
		</div>
	<?php endif; ?>
</div>
