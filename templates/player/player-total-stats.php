<?php
/**
 * The Template for displaying Player >> Season Statistics Section.
 *
 * Layout Builder 2's Season Statistics look ( board 22 Q4, 0.15.0 step 7.8b2 ): the page season over every
 * stage, a Per game and a Totals pane ( the sport's mode open, modules-core/lbPanes.js ), one table per stat
 * group - a row per team × stage, a Total row. Data from Sports_Leagues_Season_Stats::get_player_panes(), tables
 * from player/player-season-stats-tables.php.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/player/player-total-stats.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.9.5
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'season_id' => '',
		'player_id' => '',
		'header'    => true,
	]
);

if ( ! absint( $data->player_id ) ) {
	return;
}

$sl_output = Sports_Leagues_Season_Stats::get_player_panes( absint( $data->player_id ), absint( $data->season_id ) );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--player_stats player-total-stats player-section">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'player__player_total_stats__total_stats', __( 'Season Statistics', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<?php if ( empty( $sl_output ) ) : ?>
		<div class="anwp-sl-lb__empty"><?php echo esc_html( Sports_Leagues_Text::get_value( 'player__player_total_stats__no_data', __( 'No Data', 'sports-leagues' ) ) ); ?></div>
	<?php else : ?>
		<div class="anwp-sl-lb__panes" data-sl-lb-panes>
			<div class="anwp-sl-lb__filters anwp-sl-lb__panes-nav" role="group" aria-label="<?php echo esc_attr( $sl_output['labels']['modes'] ); ?>">
				<div class="anwp-sl-lb__filters-row">
					<?php foreach ( $sl_output['panes'] as $sl_pane ) : ?>
						<button type="button" class="anwp-sl-lb__pill<?php echo $sl_pane['active'] ? ' anwp-sl-lb__pill--active' : ''; ?>" data-sl-lb-pane="<?php echo esc_attr( $sl_pane['key'] ); ?>" aria-pressed="<?php echo $sl_pane['active'] ? 'true' : 'false'; ?>"><?php echo esc_html( $sl_pane['label'] ); ?></button>
					<?php endforeach; ?>
				</div>
			</div>
			<?php foreach ( $sl_output['panes'] as $sl_pane ) : ?>
				<div data-sl-lb-pane-panel="<?php echo esc_attr( $sl_pane['key'] ); ?>"<?php echo $sl_pane['active'] ? '' : ' hidden'; ?>>
					<?php
					sports_leagues()->load_partial(
						[
							'mode'   => '',
							'tables' => $sl_pane['tables'],
						],
						'player/player-season-stats-tables'
					);
					?>
				</div>
			<?php endforeach; ?>
		</div>
	<?php endif; ?>
</div>
