<?php
/**
 * The Template for displaying Game >> Player Stats Section ( Box Score ).
 *
 * Layout Builder 2's look ( board 20, one Box Score for every site - the v0 / v1 / v2 layouts retired in
 * 0.15.0 ): one table per team, or one per stat group with the two teams side by side, a Totals row and
 * the players who did not play. A div grid with table roles ( no <table>: themes style table cells );
 * the name column stays put while the grid scrolls sideways.
 *
 * Data from Sports_Leagues_Game_Sections::get_box_score(). `players_home_data` / `players_away_data`
 * ( Premium's live API boxes ) are used before the stored stats.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game-player-stats.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.6.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$data = (object) wp_parse_args(
	$data,
	[
		'game_id'           => '',
		'home_team'         => '',
		'away_team'         => '',
		'season_id'         => '',
		'header'            => true,
		'players_home_data' => [],
		'players_away_data' => [],
	]
);

$sl_stats = [];

foreach ( [ 'home', 'away' ] as $sl_side ) {
	$sl_passed = json_decode( wp_json_encode( $data->{'players_' . $sl_side . '_data'} ), true );

	if ( is_array( $sl_passed ) && $sl_passed ) {
		$sl_stats[ absint( $data->{$sl_side . '_team'} ) ] = $sl_passed;
	}
}

$sl_box = Sports_Leagues_Game_Sections::get_box_score(
	absint( $data->game_id ),
	[
		'home_team' => absint( $data->home_team ),
		'away_team' => absint( $data->away_team ),
		'season_id' => absint( $data->season_id ),
	],
	[ 'stats' => $sl_stats ]
);

if ( empty( $sl_box['teams'] ) ) {
	return;
}

$sl_labels = [
	'player' => Sports_Leagues_Text::get_value( 'game__player_stats__player', __( 'Player', 'sports-leagues' ) ),
	'totals' => Sports_Leagues_Text::get_value( 'game__player_stats__totals', __( 'Totals', 'sports-leagues' ) ),
	'dnp'    => __( 'Did not play:', 'sports-leagues' ),
];

$sl_show_position = 'no' !== Sports_Leagues_Customizer::get_value( 'game', 'show_player_position' );

/**
 * Hook: sports-leagues/tmpl-game/player_stats_before
 *
 * @param object $data Game data
 *
 * @since 0.5.18
 */
do_action( 'sports-leagues/tmpl-game/player_stats_before', $data );

// One table: the scroll frame and its grid.
$sl_print_table = static function ( array $sl_table, string $sl_label ) use ( $sl_labels, $sl_show_position ) {
	$sl_cols = count( (array) ( $sl_table['columns'] ?? [] ) );
	?>
	<div class="anwp-sl-lb__box-scroll">
		<div class="anwp-sl-lb__box-grid" role="table" aria-label="<?php echo esc_attr( $sl_label ); ?>" style="--anwp-sl-lb-box-cols: <?php echo absint( $sl_cols ); ?>">
			<div class="anwp-sl-lb__box-row is-head" role="row">
				<div role="columnheader"><?php echo esc_html( $sl_labels['player'] ); ?></div>
				<?php foreach ( (array) $sl_table['columns'] as $sl_column ) : ?>
					<div role="columnheader"<?php echo '' !== (string) ( $sl_column['title'] ?? '' ) && $sl_column['title'] !== $sl_column['label'] ? ' title="' . esc_attr( $sl_column['title'] ) . '"' : ''; ?>><?php echo esc_html( $sl_column['label'] ?? '' ); ?></div>
				<?php endforeach; ?>
			</div>

			<?php foreach ( (array) ( $sl_table['rows'] ?? [] ) as $sl_row ) : ?>
				<?php if ( 'sec' === ( $sl_row['type'] ?? '' ) ) : ?>
					<div class="anwp-sl-lb__box-row is-sec" role="row">
						<div role="rowheader"><?php echo esc_html( $sl_row['name'] ?? '' ); ?></div>
						<?php for ( $sl_i = 0; $sl_i < $sl_cols; $sl_i++ ) : ?>
							<div role="cell"></div>
						<?php endfor; ?>
					</div>
				<?php else : ?>
					<div class="anwp-sl-lb__box-row<?php echo 'tot' === ( $sl_row['type'] ?? '' ) ? ' is-tot' : ''; ?>" role="row">
						<div role="rowheader">
							<?php if ( 'tot' === ( $sl_row['type'] ?? '' ) ) : ?>
								<?php echo esc_html( $sl_labels['totals'] ); ?>
							<?php else : ?>
								<?php if ( $sl_show_position ) : ?>
									<span class="anwp-sl-lb__box-pos"><?php echo esc_html( $sl_row['pos'] ?? '' ); ?></span>
								<?php endif; ?>
								<?php if ( ! empty( $sl_row['link'] ) ) : ?>
									<a href="<?php echo esc_url( $sl_row['link'] ); ?>" class="anwp-sl-lb__box-name"><?php echo esc_html( $sl_row['name'] ?? '' ); ?></a>
								<?php else : ?>
									<span class="anwp-sl-lb__box-name"><?php echo esc_html( $sl_row['name'] ?? '' ); ?></span>
								<?php endif; ?>
							<?php endif; ?>
						</div>
						<?php foreach ( (array) ( $sl_row['cells'] ?? [] ) as $sl_cell ) : ?>
							<div role="cell"<?php echo ! empty( $sl_cell['hi'] ) ? ' class="anwp-sl-lb__box-hi"' : ''; ?>><?php echo esc_html( $sl_cell['v'] ?? '' ); ?></div>
						<?php endforeach; ?>
					</div>
				<?php endif; ?>
			<?php endforeach; ?>
		</div>
	</div>
	<?php
};

// A team's did-not-play line.
$sl_print_dnp = static function ( array $sl_team ) use ( $sl_labels ) {
	?>
	<div class="anwp-sl-lb__box-dnp">
		<b><?php echo esc_html( $sl_labels['dnp'] ); ?></b>
		<?php
		foreach ( array_values( (array) $sl_team['dnp'] ) as $sl_index => $sl_person ) {
			if ( $sl_index ) {
				echo '<span aria-hidden="true">, </span>';
			}

			if ( ! empty( $sl_person['link'] ) ) {
				echo '<a href="' . esc_url( $sl_person['link'] ) . '">' . esc_html( $sl_person['name'] ?? '' ) . '</a>';
			} else {
				echo '<span>' . esc_html( $sl_person['name'] ?? '' ) . '</span>';
			}
		}
		?>
	</div>
	<?php
};

// A team line: crest, name, and Home / Away ( the box head; small inside a pair ).
$sl_print_team = static function ( array $sl_team, bool $sl_small = false ) {
	?>
	<div class="anwp-sl-lb__team<?php echo $sl_small ? ' anwp-sl-lb__box-side-team' : ''; ?>">
		<?php if ( ! empty( $sl_team['logo'] ) ) : ?>
			<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $sl_team['logo'] ); ?>" alt="" width="24" height="24" loading="lazy">
		<?php endif; ?>
		<span><?php echo esc_html( $sl_team['title'] ?? '' ); ?></span>
		<span class="anwp-sl-lb__team-side"><?php echo esc_html( $sl_team['side'] ?? '' ); ?></span>
	</div>
	<?php
};
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--game_player_stats game__player-stats">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'game__player_stats__players_statistics', __( 'Players Statistics', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<?php if ( ! empty( $sl_box['pairs'] ) ) : ?>
		<div class="anwp-sl-lb__box-by-group">
			<?php // The two teams once, over the side-by-side columns ( the CSS shows it only side by side ). ?>
			<div class="anwp-sl-lb__box-heads" aria-hidden="true">
				<?php foreach ( $sl_box['teams'] as $sl_team ) : ?>
					<?php $sl_print_team( $sl_team ); ?>
				<?php endforeach; ?>
			</div>
			<?php foreach ( $sl_box['pairs'] as $sl_pair ) : ?>
				<div class="anwp-sl-lb__box-pair<?php echo ! empty( $sl_pair['stack'] ) ? ' is-stack' : ''; ?>">
					<div class="anwp-sl-lb__box-group"><?php echo esc_html( $sl_pair['label'] ?? '' ); ?></div>
					<div class="anwp-sl-lb__box-sides">
						<?php foreach ( $sl_box['teams'] as $sl_index => $sl_team ) : ?>
							<?php $sl_table = $sl_pair['sides'][ $sl_index ] ?? null; ?>
							<?php if ( empty( $sl_table ) ) : ?>
								<div class="anwp-sl-lb__box-side is-empty" aria-hidden="true"></div>
							<?php else : ?>
								<div class="anwp-sl-lb__box-side">
									<?php $sl_print_team( $sl_team, true ); ?>
									<?php $sl_print_table( $sl_table, (string) ( $sl_team['title'] ?? '' ) . ' - ' . (string) ( $sl_pair['label'] ?? '' ) ); ?>
								</div>
							<?php endif; ?>
						<?php endforeach; ?>
					</div>
				</div>
			<?php endforeach; ?>

			<?php if ( array_filter( array_column( $sl_box['teams'], 'dnp' ) ) ) : ?>
				<div class="anwp-sl-lb__box-pair is-dnp">
					<div class="anwp-sl-lb__box-sides">
						<?php foreach ( $sl_box['teams'] as $sl_team ) : ?>
							<?php if ( empty( $sl_team['dnp'] ) ) : ?>
								<div class="anwp-sl-lb__box-side is-empty" aria-hidden="true"></div>
							<?php else : ?>
								<div class="anwp-sl-lb__box-side">
									<?php $sl_print_team( $sl_team, true ); ?>
									<?php $sl_print_dnp( $sl_team ); ?>
								</div>
							<?php endif; ?>
						<?php endforeach; ?>
					</div>
				</div>
			<?php endif; ?>
		</div>
	<?php else : ?>
		<?php foreach ( $sl_box['teams'] as $sl_team ) : ?>
			<div class="anwp-sl-lb__box">
				<?php $sl_print_team( $sl_team ); ?>

				<?php foreach ( (array) ( $sl_team['tables'] ?? [] ) as $sl_table ) : ?>
					<?php if ( '' !== (string) ( $sl_table['label'] ?? '' ) ) : ?>
						<div class="anwp-sl-lb__box-group"><?php echo esc_html( $sl_table['label'] ); ?></div>
					<?php endif; ?>
					<?php $sl_print_table( $sl_table, (string) ( $sl_team['title'] ?? '' ) . ( '' !== (string) ( $sl_table['label'] ?? '' ) ? ' - ' . $sl_table['label'] : '' ) ); ?>
				<?php endforeach; ?>

				<?php if ( ! empty( $sl_team['dnp'] ) ) : ?>
					<?php $sl_print_dnp( $sl_team ); ?>
				<?php endif; ?>
			</div>
		<?php endforeach; ?>
	<?php endif; ?>
</div>
