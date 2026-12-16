<?php
/**
 * Retired partial ( 0.15.0 ): Premium's classic v1 / v2 pair is gone, the Classic item is the list card.
 *
 * Kept for 0.15.x so a theme copy of the old Premium `game--classic.php` that still loads this name gets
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

sports_leagues()->load_partial( $data, 'game/game', 'slim' );
