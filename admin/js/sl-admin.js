/**
 * Sports Leagues Admin Scripts
 * https://anwp.pro
 *
 * Licensed under the GPLv2+ license.
 */

window.SportsLeaguesAdmin = window.SportsLeaguesAdmin || {};

( function( window, document, $, plugin ) {

	'use strict';

	var $c = {};

	plugin.init = function() {
		plugin.cache();
		plugin.bindEvents();
	};

	plugin.cache = function() {
		$c.window = $( window );
		$c.body   = $( document.body );
	};

	plugin.bindEvents = function() {

		if ( 'loading' !== document.readyState ) {
			plugin.onPageReady();
		} else {
			document.addEventListener( 'DOMContentLoaded', plugin.onPageReady );
		}
	};

	plugin.onPageReady = function() {
		plugin.tableInputNavigation();
		plugin.initTournamentCloneModaal();
	};

	plugin.tableInputNavigation = function() {
		$( '.anwp-input-table' ).find( 'td input' ).on( 'keyup', function( e ) {
			if ( 39 === e.which  ) { // right arrow
				$( this ).closest( 'td' ).next().find( 'input' ).focus();
			} else if ( 37 === e.which ) { // left arrow
				$( this ).closest( 'td' ).prev().find( 'input' ).focus();
			} else if ( 40 === e.which ) { // down arrow
				$( this ).closest( 'tr' ).next().find( 'td:eq(' + $( this ).closest( 'td' ).index() + ')' ).find( 'input' ).focus();
			} else if ( 38 === e.which ) { // up arrow
				$( this ).closest( 'tr' ).prev().find( 'td:eq(' + $( this ).closest( 'td' ).index() + ')' ).find( 'input' ).focus();
			}
		} );
	};

	/**
	 * Tournament list "Clone" row action: a native <dialog> opened with showModal() (no nested
	 * pickers, so the top layer is fine). Esc closes it natively; a click on the backdrop closes
	 * it when both press and release land there. Nothing closes it while a clone is running.
	 *
	 * @since 0.15.0 Native <dialog> (Modaal removed)
	 */
	plugin.initTournamentCloneModaal = function() {
		const dialog = document.getElementById( 'anwp-sl-tournament-clone-modaal' );

		if ( ! dialog ) {
			return;
		}

		let tournamentId   = 0;
		let processing     = false;
		let downOnBackdrop = false;

		$c.body.on( 'click', '.anwp-sl-tournament-clone-action', function( e ) {
			e.preventDefault();
			tournamentId = $( this ).data( 'tournament-id' );
			dialog.showModal();
		} );

		// The dialog has no padding, so a target of the dialog itself is its ::backdrop
		dialog.addEventListener( 'mousedown', function( e ) {
			downOnBackdrop = e.target === dialog;
		} );

		dialog.addEventListener( 'click', function( e ) {
			if ( downOnBackdrop && e.target === dialog && ! processing ) {
				dialog.close();
			}

			downOnBackdrop = false;
		} );

		dialog.addEventListener( 'cancel', function( e ) {
			if ( processing ) {
				e.preventDefault();
			}
		} );

		$( '#anwp-sl-tournament-clone-modaal__cancel' ).on( 'click', function( e ) {
			e.preventDefault();

			if ( ! processing ) {
				dialog.close();
			}
		} );

		$( '#anwp-sl-tournament-clone-modaal__clone' ).on( 'click', function( e ) {
			if ( processing ) {
				return false;
			}

			processing = true;
			e.preventDefault();

			const $spinner = $( dialog ).find( '.spinner' );
			$spinner.addClass( 'is-active' );

			$.ajax( {
				url: ajaxurl,
				type: 'POST',
				dataType: 'json',
				data: {
					action: 'sl_clone_tournament',
					nonce: anwpslGlobals.ajaxNonce,
					tournament_id: tournamentId,
					season_id: $( '#anwp-sl-clone-season-id' ).val(),
				},
			} ).done( function( response ) {
				if ( response.success ) {
					location.href = response.data.link;
				} else {
					location.reload();
				}

				$spinner.removeClass( 'is-active' );
			} ).fail( function() {
				// Let the dialog close again (it is locked while a clone runs)
				processing = false;
				$spinner.removeClass( 'is-active' );
			} );
		} );
	};

	$( plugin.init );
}( window, document, jQuery, window.SportsLeaguesAdmin ) );
