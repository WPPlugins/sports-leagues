<?php
/**
 * The Template for displaying the page Season pills ( board 21, 0.15.0 step 7.7a ).
 *
 * One row of season links in the Layout Builder pill look, in place of the classic season `<select>`.
 * Seasons come from Sports_Leagues_Helper::get_season_switch() ( today's list and the "Hide seasons without
 * games" setting ); the first 4 show as pills ( 3 on phones ), the rest under "More", and the page's season
 * always stays on screen. Plain links: every pill opens the page for that season.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/general/season-pills.php.
 *
 * @var object|array $data {
 *     selector_context: string - team | player | ... ( the setting's filter ),
 *     selector_id: int - the entity ID,
 *     season_id: int - the page's season,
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
		'selector_context' => '',
		'selector_id'      => 0,
		'season_id'        => 0,
	]
);

if ( empty( $data['season_id'] ) ) {
	return;
}

$sl_seasons = sports_leagues()->helper->get_season_switch(
	$data['season_id'],
	[
		'context' => $data['selector_context'],
		'id'      => $data['selector_id'],
	]
);

// One season = no pills ( board 21 round 2; the classic dropdown hid under 2 seasons too ).
if ( count( $sl_seasons ) < 2 ) {
	return;
}

$sl_pill_limit   = 4;
$sl_mobile_limit = 3;
$sl_visible      = array_slice( $sl_seasons, 0, $sl_pill_limit );
$sl_overflow     = array_slice( $sl_seasons, $sl_pill_limit );

// Keep the page's season on screen, in season order: an overflow season takes the last pill, and the pill
// it replaces leads the "More" list.
$sl_overflow_index = array_search( true, array_column( $sl_overflow, 'current' ), true );

if ( false !== $sl_overflow_index ) {
	$sl_displaced = array_pop( $sl_visible );
	$sl_visible[] = $sl_overflow[ $sl_overflow_index ];

	unset( $sl_overflow[ $sl_overflow_index ] );
	$sl_overflow = array_merge( [ $sl_displaced ], array_values( $sl_overflow ) );
}

// Phones show the first pills and the current one; the others fold into "More" ( same order there ).
$sl_active_index = array_search( true, array_column( $sl_visible, 'current' ), true );
$sl_phone_keep   = range( 0, $sl_mobile_limit - 1 );

if ( false !== $sl_active_index && $sl_active_index >= $sl_mobile_limit ) {
	$sl_phone_keep = array_merge( range( 0, $sl_mobile_limit - 2 ), [ $sl_active_index ] );
}

$sl_mobile_only = array_values( array_diff_key( $sl_visible, array_flip( $sl_phone_keep ) ) );
?>
<div class="anwp-sl-lb__page-season">
	<nav class="anwp-sl-lb__filters" aria-label="<?php esc_attr_e( 'Season', 'sports-leagues' ); ?>">
		<div class="anwp-sl-lb__filters-row">
			<?php foreach ( $sl_visible as $sl_index => $sl_season ) : ?>
				<a class="anwp-sl-lb__pill<?php echo $sl_season['current'] ? ' anwp-sl-lb__pill--active' : ''; ?><?php echo in_array( $sl_index, $sl_phone_keep, true ) ? '' : ' anwp-sl-lb__pill--overflow-sm'; ?>" href="<?php echo esc_url( $sl_season['url'] ); ?>"<?php echo $sl_season['current'] ? ' aria-current="page"' : ''; ?>><?php echo esc_html( $sl_season['name'] ); ?></a>
			<?php endforeach; ?>

			<?php if ( ! empty( $sl_mobile_only ) || ! empty( $sl_overflow ) ) : ?>
				<details class="anwp-sl-lb__filters-more<?php echo empty( $sl_overflow ) ? ' anwp-sl-lb__filters-more--mobile-only' : ''; ?>">
					<summary class="anwp-sl-lb__pill anwp-sl-lb__filters-more-toggle"><?php esc_html_e( 'More', 'sports-leagues' ); ?></summary>
					<div class="anwp-sl-lb__filters-more-menu">
						<?php
						foreach ( [ $sl_mobile_only, $sl_overflow ] as $sl_list_index => $sl_list ) :
							foreach ( $sl_list as $sl_season ) :
								// The first list holds the pills phones fold away: in the menu under 600px only.
								?>
								<a class="anwp-sl-lb__filters-more-item<?php echo 0 === $sl_list_index ? ' anwp-sl-lb__filters-more-item--mobile-only' : ''; ?>" href="<?php echo esc_url( $sl_season['url'] ); ?>"><?php echo esc_html( $sl_season['name'] ); ?></a>
								<?php
							endforeach;
						endforeach;
						?>
					</div>
				</details>
			<?php endif; ?>
		</div>
	</nav>
</div>
