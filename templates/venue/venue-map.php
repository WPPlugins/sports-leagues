<?php
/**
 * The Template for displaying Venue >> Map Section.
 *
 * Layout Builder 2's section header, the map 440px tall ( 320px under a 640px block ) and an "Open in
 * OpenStreetMap" link under it ( board 25 Q5, 0.15.0 step 7.10 ).
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/venue/venue-map.php.
 *
 * @var object $data - Object with args.
 *
 * @author        Andrei Strekozov <anwp.pro>
 * @package       Sports-Leagues/Templates
 * @since         0.11.0
 *
 * @version       0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Parse template data
$data = (object) wp_parse_args(
	$data,
	[
		'venue_id' => '',
		'header'   => true,
	]
);

$map_data = get_post_meta( $data->venue_id, '_sl_map', true );

if ( ! is_array( $map_data ) || empty( $map_data['lat'] ) || empty( $map_data['longitude'] ) ) {
	return;
}

$is_consent_required = 'yes' === sports_leagues()->customizer->get_value( 'venue', 'map_consent_required' );

if ( $is_consent_required ) {
	$cookies = wp_unslash( $_COOKIE );

	if ( isset( $cookies['__sl_map_consent_allow'] ) && 'yes' === $cookies['__sl_map_consent_allow'] ) {
		$is_consent_required = false;
	}
}

// Leaflet + OpenStreetMap tiles ( Sports_Leagues_Venue_Map has the OSMF rules ): loaded only once the map shows.
if ( ! $is_consent_required ) {
	Sports_Leagues_Venue_Map::enqueue_assets();
}

$map_config = Sports_Leagues_Venue_Map::get_map_config();
$osm_url    = Sports_Leagues_Venue_Map::get_osm_url( $map_data['lat'], $map_data['longitude'] );
?>
<div class="anwp-section anwp-sl-lb__block anwp-sl-lb__block--venue_map venue__map">

	<?php if ( Sports_Leagues::string_to_bool( $data->header ) ) : ?>
		<div class="anwp-sl-lb__header">
			<span class="anwp-sl-lb__header-text"><?php echo esc_html( Sports_Leagues_Text::get_value( 'venue__location', __( 'Location', 'sports-leagues' ) ) ); ?></span>
		</div>
	<?php endif; ?>

	<div class="anwp-sl-lb__venue-map">
		<?php if ( $is_consent_required ) : ?>
			<div class="venue-map__consent anwp-sl-lb__venue-consent p-4 anwp-bg-light">
				<p class="anwp-text-center mt-3">
					<?php echo esc_html( sports_leagues()->customizer->get_value( 'venue', 'map_consent_text' ) ?: Sports_Leagues_Settings_Schema::map_consent_text() ); ?>
				</p>
				<p class="anwp-text-center mt-1">
					<button id="anwp-sl-map-consent-allow" class="button" type="button">
						<?php echo esc_html( sports_leagues()->customizer->get_value( 'venue', 'map_consent_btn_text' ) ?: Sports_Leagues_Settings_Schema::map_consent_button() ); ?>
					</button>
				</p>
				<p class="anwp-text-center mt-3">
					<img src="<?php echo esc_url( Sports_Leagues::url( 'public/img/google-maps-placeholder.png' ) ); ?>" alt="map placeholder">
				</p>
			</div>
		<?php else : ?>
			<div id="map--venue" class="map map--venue" data-lat="<?php echo esc_attr( $map_data['lat'] ); ?>" data-longitude="<?php echo esc_attr( $map_data['longitude'] ); ?>"
				data-tiles="<?php echo esc_attr( $map_config['tiles'] ); ?>" data-attribution="<?php echo esc_attr( $map_config['attribution'] ); ?>" data-max-zoom="<?php echo absint( $map_config['maxZoom'] ); ?>"></div>
		<?php endif; ?>

		<?php if ( '' !== $osm_url ) : ?>
			<a class="anwp-sl-lb__venue-osm" href="<?php echo esc_url( $osm_url ); ?>" target="_blank" rel="noopener"><?php esc_html_e( 'Open in OpenStreetMap', 'sports-leagues' ); ?><span aria-hidden="true"> ↗</span></a>
		<?php endif; ?>
	</div>
</div>
