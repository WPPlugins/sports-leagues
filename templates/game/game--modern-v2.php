<?php
/**
 * Retired partial ( 0.15.0 ): Premium's modern v1 / v2 pair is gone, the Modern item is the two-row card ( game--modern.php ).
 *
 * Kept for 0.15.x so a theme copy of the old Premium `game--modern.php` that still loads this name gets
 * the new item, not the whole game header per row ( the loader falls back to `game/game.php` for a
 * missing name ). Removed in 0.16.
 *
 * @var object $data - Object with shortcode args.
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

sports_leagues()->load_partial( $data, 'game/game', 'modern' );
