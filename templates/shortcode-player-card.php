<?php
/**
 * The Template for displaying Player Card - the LB look ( 0.15.0 step 7.13b ): photo, name, flag + position, label rows, profile link.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/shortcode-player-card.php.
 *
 * @var object $data - Object with widget data.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports_Leagues/Templates
 * @since         0.1.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

$data = (object) wp_parse_args(
	$data,
	[
		'player_id'         => '',
		'options_text'      => '',
		'context'           => 'shortcode',
		'profile_link'      => 'yes',
		'profile_link_text' => 'profile',
		'show_team'         => 0,
	]
);

if ( empty( $data->player_id ) ) {
	return;
}

// Check player exists
$player = get_post( $data->player_id );

if ( empty( $player->post_type ) || ! in_array( $player->post_type, [ 'sl_player', 'sl_referee', 'sl_staff' ], true ) ) {
	return;
}

// Nationality
$nationality = get_post_meta( $player->ID, '_sl_nationality', true );

$photo_id = get_post_meta( $player->ID, '_thumbnail_id', true );
$team_id  = get_post_meta( $player->ID, '_sl_current_team', true );

// Team row: only for a team that still exists ( a deleted team left an empty row ).
$team_title = Sports_Leagues::string_to_bool( $data->show_team ) && absint( $team_id ) ? (string) sports_leagues()->team->get_team_title_by_id( $team_id ) : '';

$position = sports_leagues()->config->get_name_by_id( 'position', get_post_meta( $player->ID, '_sl_position', true ) );

// Option rows from `options_text` ( "Label: value | Label: value" ); a line without a colon is a label alone.
$player_rows = [];

foreach ( explode( '|', (string) $data->options_text ) as $player_option ) {
	if ( ! trim( $player_option ) ) {
		continue;
	}

	$option_parts  = explode( ':', $player_option, 2 );
	$player_rows[] = [ trim( $option_parts[0] ), trim( $option_parts[1] ?? '' ) ];
}
?>
<div class="anwp-sl-lb__pcard context--<?php echo esc_attr( $data->context ); ?>">
	<div class="anwp-sl-lb__pcard-head">
		<?php if ( $photo_id ) : ?>
			<?php echo wp_get_attachment_image( $photo_id, 'medium', false, [ 'class' => 'anwp-sl-lb__pcard-photo' ] ); ?>
		<?php endif; ?>
		<div class="anwp-sl-lb__pcard-who">
			<div class="anwp-sl-lb__pcard-name"><?php echo esc_html( $player->post_title ); ?></div>
			<?php if ( ( ! empty( $nationality ) && is_array( $nationality ) ) || $position ) : ?>
				<div class="anwp-sl-lb__pcard-meta">
					<?php
					if ( ! empty( $nationality ) && is_array( $nationality ) ) :
						foreach ( $nationality as $country_code ) :
							sports_leagues()->load_partial(
								[
									'width'        => 20,
									'country_code' => $country_code,
								],
								'general/flag'
							);
						endforeach;
					endif;
					?>
					<?php if ( $position ) : ?>
						<span><?php echo esc_html( $position ); ?></span>
					<?php endif; ?>
				</div>
			<?php endif; ?>
		</div>
	</div>

	<?php if ( '' !== $team_title || $player_rows ) : ?>
		<div class="anwp-sl-lb__pcard-rows">
			<?php
			if ( '' !== $team_title ) :
				$team_logo = get_the_post_thumbnail_url( $team_id );
				?>
				<div class="anwp-sl-lb__pcard-row">
					<span class="anwp-sl-lb__pcard-label"><?php echo esc_html( Sports_Leagues_Text::get_value( 'shortcode__player_card__team', __( 'Team', 'sports-leagues' ) ) ); ?></span>
					<a class="anwp-sl-lb__pcard-value anwp-sl-lb__pcard-team" href="<?php echo esc_url( get_permalink( $team_id ) ); ?>">
						<?php if ( $team_logo ) : ?>
							<img class="anwp-sl-lb__crest-sm" src="<?php echo esc_url( $team_logo ); ?>" alt="" width="20" height="20" loading="lazy">
						<?php endif; ?>
						<span><?php echo esc_html( $team_title ); ?></span>
					</a>
				</div>
			<?php endif; ?>

			<?php foreach ( $player_rows as $player_row ) : ?>
				<div class="anwp-sl-lb__pcard-row">
					<span class="anwp-sl-lb__pcard-label"><?php echo esc_html( $player_row[0] ); ?></span>
					<span class="anwp-sl-lb__pcard-value"><?php echo esc_html( $player_row[1] ); ?></span>
				</div>
			<?php endforeach; ?>
		</div>
	<?php endif; ?>

	<?php if ( Sports_Leagues::string_to_bool( $data->profile_link ) ) : ?>
		<a class="anwp-sl-lb__pcard-link" href="<?php echo esc_url( get_permalink( $player ) ); ?>"><?php echo esc_html( $data->profile_link_text ); ?></a>
	<?php endif; ?>
</div>
