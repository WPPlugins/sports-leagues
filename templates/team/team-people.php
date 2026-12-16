<?php
/**
 * The Template for displaying Team >> people cards ( roster + staff, board 21 ): Layout Builder 2's roster look.
 *
 * Inner HTML only: core's team/team-roster.php + team/team-staff.php and LB2's Team Roster / Staff blocks
 * ( lb2/team/roster.php ) print the section wrapper and header around it. Data from
 * Sports_Leagues_Team_Sections::get_people_output(). Cards past the shown set are printed with `is-extra`
 * ( every width ) or `is-extra-sm` ( phones ) and shown by the public bundle ( modules-core/showAll.js ),
 * one "Show all" per group.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/team/team-people.php.
 *
 * @var array $data {
 *     groups: array[] - each { title ( '' = no heading ), count ( formatted ), is_left, more ( 'all' | 'phone' | '' ),
 *             show ( "Show all N" ), cards: [ { id, name, link ( '' = no page ), photo, initials, pos ( position abbr /
 *             staff job ), line ( "27 y.o. · 1.96m" ), flag ( country code ), number, games ( "86 games" ),
 *             left ( "Last game 2 Feb · moved to Spurs" ), left_crest, extra ( 'all' | 'phone' | '' ) } ] },
 *     labels: { show_less }.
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
		'groups' => [],
		'labels' => [],
	]
);

if ( empty( $data['groups'] ) ) {
	return;
}

$sl_extra_class = [
	'all'   => ' is-extra',
	'phone' => ' is-extra-sm',
];
?>
<div class="anwp-sl-lb__roster-wrap">
	<?php foreach ( $data['groups'] as $sl_group ) : ?>
		<div class="anwp-sl-lb__roster-group<?php echo empty( $sl_group['is_left'] ) ? '' : ' is-left'; ?>"<?php echo '' !== ( $sl_group['more'] ?? '' ) ? ' data-sl-lb-show-all-scope' : ''; ?>>
			<?php if ( '' !== ( $sl_group['title'] ?? '' ) ) : ?>
				<div class="anwp-sl-lb__roster-title"><?php echo esc_html( $sl_group['title'] ); ?> <small><?php echo esc_html( $sl_group['count'] ?? '' ); ?></small></div>
			<?php endif; ?>
			<div class="anwp-sl-lb__roster">
				<?php foreach ( (array) ( $sl_group['cards'] ?? [] ) as $sl_card ) : ?>
					<div class="anwp-sl-lb__roster-card<?php echo esc_attr( $sl_extra_class[ $sl_card['extra'] ?? '' ] ?? '' ); ?>">
						<?php if ( '' !== ( $sl_card['photo'] ?? '' ) ) : ?>
							<img class="anwp-sl-lb__roster-photo" src="<?php echo esc_url( $sl_card['photo'] ); ?>" alt="" width="36" height="36" loading="lazy">
						<?php else : ?>
							<span class="anwp-sl-lb__roster-ini" aria-hidden="true"><?php echo esc_html( $sl_card['initials'] ?? '' ); ?></span>
						<?php endif; ?>
						<span class="anwp-sl-lb__roster-body">
							<span class="anwp-sl-lb__roster-name"><?php echo esc_html( $sl_card['name'] ?? '' ); ?></span>
							<?php if ( '' !== ( $sl_card['left'] ?? '' ) ) : ?>
								<span class="anwp-sl-lb__roster-left">
									<?php if ( '' !== ( $sl_card['left_crest'] ?? '' ) ) : ?>
										<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_card['left_crest'] ); ?>" alt="" width="18" height="18" loading="lazy">
									<?php endif; ?>
									<span><?php echo esc_html( $sl_card['left'] ); ?></span>
								</span>
							<?php endif; ?>
							<?php if ( '' !== ( $sl_card['pos'] ?? '' ) || '' !== ( $sl_card['line'] ?? '' ) || '' !== ( $sl_card['flag'] ?? '' ) ) : ?>
								<span class="anwp-sl-lb__roster-line">
									<?php if ( '' !== ( $sl_card['pos'] ?? '' ) ) : ?>
										<span class="anwp-sl-lb__roster-pos"><?php echo esc_html( $sl_card['pos'] ); ?></span>
									<?php endif; ?>
									<?php if ( '' !== ( $sl_card['line'] ?? '' ) ) : ?>
										<span><?php echo esc_html( $sl_card['line'] ); ?></span>
									<?php endif; ?>
									<?php
									if ( '' !== ( $sl_card['flag'] ?? '' ) ) {
										sports_leagues()->load_partial(
											[
												'country_code'  => $sl_card['flag'],
												'wrapper_class' => 'anwp-sl-lb__roster-flag',
												'width'         => 14,
											],
											'general/flag'
										);
									}
									?>
								</span>
							<?php endif; ?>
						</span>
						<?php if ( '' !== ( $sl_card['number'] ?? '' ) ) : ?>
							<span class="anwp-sl-lb__roster-num"><?php echo esc_html( $sl_card['number'] ); ?></span>
						<?php elseif ( '' !== ( $sl_card['games'] ?? '' ) ) : ?>
							<span class="anwp-sl-lb__roster-gp"><?php echo esc_html( $sl_card['games'] ); ?></span>
						<?php endif; ?>
						<?php if ( '' !== ( $sl_card['link'] ?? '' ) ) : ?>
							<a class="anwp-sl-lb__roster-link" href="<?php echo esc_url( $sl_card['link'] ); ?>" aria-label="<?php echo esc_attr( $sl_card['name'] ?? '' ); ?>"></a>
						<?php endif; ?>
					</div>
				<?php endforeach; ?>
			</div>
			<?php if ( '' !== ( $sl_group['more'] ?? '' ) ) : ?>
				<button type="button" class="anwp-sl-lb__more-btn<?php echo 'phone' === $sl_group['more'] ? ' anwp-sl-lb__more-btn--sm' : ''; ?>" aria-expanded="false" data-sl-lb-show-all data-sl-lb-label-less="<?php echo esc_attr( $data['labels']['show_less'] ?? '' ); ?>"><?php echo esc_html( $sl_group['show'] ?? '' ); ?></button>
			<?php endif; ?>
		</div>
	<?php endforeach; ?>
</div>
