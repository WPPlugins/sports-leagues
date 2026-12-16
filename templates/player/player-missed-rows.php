<?php
/**
 * Missed Games rows ( LB2's player_missed markup ): one template for the classic player page
 * ( player/player-missed.php ) and Premium's Layout Builder 2 Missed Games block ( lb2/player/missed-games.php
 * loads it ). A date | opponent + tag row, the comment under the opponent.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/player/player-missed-rows.php.
 *
 * @var array $data { rows: array[] - each { date, datetime, venue ( "vs" / "at" ), opponent, logo, tag, why } } ( Sports_Leagues_Player_Data::get_missed_rows() ).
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

$data = wp_parse_args( (array) $data, [ 'rows' => [] ] );

if ( empty( $data['rows'] ) ) {
	return;
}
?>
<div class="anwp-sl-lb__missed">
	<?php foreach ( $data['rows'] as $sl_missed_row ) : ?>
		<div class="anwp-sl-lb__missed-row">
			<?php if ( '' !== $sl_missed_row['datetime'] ) : ?>
				<time class="anwp-sl-lb__missed-date" datetime="<?php echo esc_attr( $sl_missed_row['datetime'] ); ?>"><?php echo esc_html( $sl_missed_row['date'] ); ?></time>
			<?php else : ?>
				<span class="anwp-sl-lb__missed-date"></span>
			<?php endif; ?>
			<span class="anwp-sl-lb__missed-opp">
				<span class="anwp-sl-lb__missed-venue"><?php echo esc_html( $sl_missed_row['venue'] ); ?></span>
				<?php if ( '' !== $sl_missed_row['logo'] ) : ?>
					<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_missed_row['logo'] ); ?>" alt="" width="20" height="20" loading="lazy">
				<?php endif; ?>
				<span class="anwp-sl-lb__missed-team"><?php echo esc_html( $sl_missed_row['opponent'] ); ?></span>
				<?php if ( '' !== $sl_missed_row['tag'] ) : ?>
					<span class="anwp-sl-lb__mp-tag"><?php echo esc_html( $sl_missed_row['tag'] ); ?></span>
				<?php endif; ?>
			</span>
			<?php if ( '' !== $sl_missed_row['why'] ) : ?>
				<span class="anwp-sl-lb__mp-why"><?php echo esc_html( $sl_missed_row['why'] ); ?></span>
			<?php endif; ?>
		</div>
	<?php endforeach; ?>
</div>
