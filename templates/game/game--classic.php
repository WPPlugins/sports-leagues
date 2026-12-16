<?php
/**
 * The Template for displaying Game (classic version) - the list card.
 *
 * This template can be overridden by copying it to yourtheme/sports-leagues/game/game--classic.php.
 *
 * Since 0.15.0 ( step 7.13b ) the Classic item is the list card ( game--slim.php ): the one-row item with
 * abbreviations retired, and the list card already takes FL's phone row in a narrow list ( a sidebar ).
 * Sites that picked Classic keep their setting.
 *
 * @var object $data - Object with shortcode args.
 *
 * @author         Andrei Strekozov <anwp.pro>
 * @package        Sports-Leagues/Templates
 * @since          0.5.9
 *
 * @version        0.15.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

sports_leagues()->load_partial( $data, 'game/game', 'slim' );
