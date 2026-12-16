<?php
/**
 * Shortcodes page for Sports Leagues
 *
 * @link       https://anwp.pro
 * @since      0.5.5
 *
 * @package    Sports_Leagues
 * @subpackage Sports_Leagues/admin/views
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<div class="wrap">
	<?php
	Sports_Leagues_Admin_UI::page_header(
		[
			'title' => __( 'Shortcodes', 'sports-leagues' ),
			'docs'  => Sports_Leagues_Docs::url( 'shortcode-builder' ),
		]
	);

	Sports_Leagues::include_file( 'admin/views/shortcodes-builder' );
	?>
</div>
