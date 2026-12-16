<?php
/**
 * The Template for the game header's scoring events: two lists off the axis under the score ( board 19m ).
 *
 * Printed by the game header ( game/game.php ) and by Premium's public live route, which swaps the whole
 * `data-sl-live="events"` element when a live game's timeline changes. With no events it prints the empty,
 * hidden slot, so a live update has something to replace.
 * Data from Sports_Leagues_Game_Header::get_event_rows().
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-header-events.php.
 *
 * @var object $data - Object with args: under { home, away, aria, more }.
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

$data = (object) wp_parse_args(
	$data,
	[
		'under' => [],
	]
);

$sl_under = (array) $data->under;
?>
<?php if ( ! empty( $sl_under['home'] ) || ! empty( $sl_under['away'] ) ) : ?>
	<?php // Scoring events: two lists off the axis under the score's ":" ( board 19m ). ?>
	<div class="anwp-sl-lb__gh-sc is-events" data-sl-live="events">
		<?php foreach ( [ 'home', 'away' ] as $sl_side ) : ?>
			<?php if ( empty( $sl_under[ $sl_side ] ) ) : ?>
				<?php // A team with no scoring events keeps its half of the row, but no empty list for screen readers. ?>
				<div class="anwp-sl-lb__gh-sc-side is-<?php echo esc_attr( $sl_side ); ?>"></div>
				<?php continue; ?>
			<?php endif; ?>
			<div class="anwp-sl-lb__gh-sc-side is-<?php echo esc_attr( $sl_side ); ?>" role="list" aria-label="<?php echo esc_attr( $sl_under['aria'][ $sl_side ] ?? '' ); ?>">
				<?php foreach ( (array) $sl_under[ $sl_side ] as $sl_row ) : ?>
					<div class="anwp-sl-lb__gh-sc-row" role="listitem">
						<span class="anwp-sl-lb__gh-sc-ic" aria-hidden="true"><?php echo $sl_row['icon'] ?? ''; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- built and escaped in Sports_Leagues_Event::get_event_icon_html(). ?></span>
						<span class="anwp-sl-lb__gh-sc-name"><?php echo esc_html( $sl_row['name'] ?? '' ); ?></span>
						<?php if ( '' !== (string) ( $sl_row['label'] ?? '' ) ) : ?>
							<span class="anwp-sr-only"><?php echo esc_html( $sl_row['label'] ); ?></span>
						<?php endif; ?>
						<?php if ( '' !== (string) ( $sl_row['times'] ?? '' ) ) : ?>
							<span class="anwp-sl-lb__gh-sc-t"><?php echo esc_html( $sl_row['times'] ); ?></span>
						<?php endif; ?>
					</div>
				<?php endforeach; ?>
				<?php if ( ! empty( $sl_under['more'][ $sl_side ] ) ) : ?>
					<div class="anwp-sl-lb__gh-sc-more">
						<?php
						/* translators: %s: how many more players / events the game header doesn't list. */
						echo esc_html( sprintf( __( '+%s more', 'sports-leagues' ), number_format_i18n( absint( $sl_under['more'][ $sl_side ] ) ) ) );
						?>
					</div>
				<?php endif; ?>
			</div>
		<?php endforeach; ?>
	</div>
<?php else : ?>
	<div class="anwp-sl-lb__gh-sc is-events" data-sl-live="events" hidden></div>
<?php endif; ?>
