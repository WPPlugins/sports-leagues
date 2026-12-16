/* eslint-disable camelcase */

/**
 * TinyMCE Shortcode Plugin
 *
 * Uses shared Alpine.js shortcodeBuilder component in a native <dialog>.
 *
 * @since 0.5.11
 * @since 0.14.1 Refactored to use Alpine.js shortcodeBuilder component
 * @since 0.15.0 Native <dialog> instead of Modaal, no jQuery
 */

// Initialize plugin object
window.SportsLeaguesShortcodeButton = window.SportsLeaguesShortcodeButton || {};

// Localization vars
window._sl_shortcodes_l10n = window._sl_shortcodes_l10n || {};

( function( window, document, plugin ) {
	'use strict';

	var dialog = null;
	var backdrop = null;

	plugin.init = function() {
		tinymce.create( 'tinymce.plugins.sports_leagues', {
			init: function( editor ) {
				editor.addButton( 'sports_leagues_button', {
					title: _sl_shortcodes_l10n.sports_leagues,
					icon: 'icon sl-shortcode-button-icon',
					onclick: function() {
						plugin.openDialog();
					},
				} );
			},
			createControl: function() {
				return null;
			},
		} );

		tinymce.PluginManager.add( 'sports_leagues', tinymce.plugins.sports_leagues );
	};

	/*
	 * The dialog opens with show(), not showModal(): its ID pickers open the Alpine selector (.sl-x-modal,
	 * z-index 100910) and Tom Select appends its dropdown to body - a top-layer dialog would cover both.
	 * So it keeps a z-index (.anwp-sl-dialog--layer), brings its own backdrop and handles Esc.
	 * Built on every open and removed on close:
	 * - the Alpine instance of the admin global bundle starts the sl-x-data markup through its MutationObserver
	 *   (window.Alpine isn't that instance), and its destroy() drops the Tom Select instances on removal,
	 *   so every open starts empty;
	 * - a WP modal ( the block editor's Classic block edits in one ) sets aria-hidden on the body's other
	 *   children while it's open - a dialog kept in the DOM would be hidden from screen readers next time.
	 */
	plugin.createDialog = function() {
		// Localization data for the Alpine component
		window._sl_shortcode_builder_l10n = window._sl_shortcode_builder_l10n || {
			nonce: _sl_shortcodes_l10n.nonce,
			copied_to_clipboard: _sl_shortcodes_l10n.copied_to_clipboard || 'Copied to Clipboard',
		};

		backdrop = document.createElement( 'div' );
		backdrop.id = 'anwp-sl-shortcode-modal-backdrop';
		backdrop.className = 'anwp-sl-dialog-backdrop';
		backdrop.hidden = true;
		backdrop.addEventListener( 'click', function() {
			window.closeShortcodeModal();
		} );

		dialog = document.createElement( 'dialog' );
		dialog.id = 'anwp-sl-shortcode-modal';
		dialog.className = 'anwp-sl-dialog anwp-sl-dialog--layer';
		dialog.setAttribute( 'aria-label', _sl_shortcodes_l10n.sports_leagues || 'Sports Leagues' );
		dialog.innerHTML = plugin.getDialogHtml();

		document.body.appendChild( backdrop );
		document.body.appendChild( dialog );
	};

	plugin.getDialogHtml = function() {
		return `
			<div
				class="anwp-sl-shortcode-modal-content"
				sl-x-data="shortcodeBuilder({ isModal: true })"
				sl-x-on:shortcode-inserted.window="closeShortcodeModal()"
			>
				<div class="anwp-sl-dialog__header d-flex align-items-center">
					<label for="anwp-sl-shortcode-modal__selector" class="mr-2">${ _sl_shortcodes_l10n.shortcode || 'Shortcode' }</label>
					<select
						id="anwp-sl-shortcode-modal__selector"
						class="flex-grow-1"
						sl-x-model="selectedShortcode"
						sl-x-on:change="loadForm()"
					>
						<option value="">- ${ _sl_shortcodes_l10n.select || 'select' } -</option>
						${ plugin.getShortcodeOptionsHtml() }
					</select>
					<span class="spinner ml-2" sl-x-bind:class="{ 'is-active': loading }"></span>
				</div>

				<div
					class="anwp-sl-dialog__content"
					sl-x-ref="formWrap"
					sl-x-html="formHtml"
					sl-x-on:input.debounce.150ms="buildShortcode()"
					sl-x-on:change="buildShortcode()"
					sl-x-on:update-x-sl-outer-wrapper.window="buildShortcode()"
				></div>

				<div class="anwp-sl-dialog__footer">
					<button
						type="button"
						class="button"
						onclick="window.closeShortcodeModal()"
					>${ _sl_shortcodes_l10n.cancel || 'Close' }</button>
					<button
						type="button"
						class="button button-primary"
						sl-x-on:click="insertToEditor()"
						sl-x-bind:disabled="!shortcodeString"
					>${ _sl_shortcodes_l10n.insert || 'Insert Shortcode' }</button>
				</div>
			</div>
		`;
	};

	plugin.getShortcodeOptionsHtml = function() {
		var html = '';

		// Core options first (already sorted alphabetically from PHP)
		var coreOptions = _sl_shortcodes_l10n.shortcode_options || {};
		var coreKeys = Object.keys( coreOptions ).sort( function( a, b ) {
			return coreOptions[ a ].localeCompare( coreOptions[ b ] );
		} );

		coreKeys.forEach( function( key ) {
			html += '<option value="' + key + '">' + coreOptions[ key ] + '</option>';
		} );

		// Premium options after core (already sorted alphabetically from PHP)
		var premiumOptions = _sl_shortcodes_l10n.shortcode_options_premium || {};
		var premiumKeys = Object.keys( premiumOptions ).sort( function( a, b ) {
			return premiumOptions[ a ].localeCompare( premiumOptions[ b ] );
		} );

		premiumKeys.forEach( function( key ) {
			html += '<option value="' + key + '">' + premiumOptions[ key ] + '</option>';
		} );

		return html;
	};

	// The Alpine ID selector opened from the dialog ( x-show = display: none when closed )
	plugin.selectorOpen = function() {
		var selector = document.querySelector( '.sl-x-modal' );

		return selector && 'none' !== window.getComputedStyle( selector ).display;
	};

	plugin.onKeydown = function( e ) {
		// Esc belongs to the open selector, or to an open Tom Select dropdown
		if ( 'Escape' !== e.key || plugin.selectorOpen() || ( e.target.closest && e.target.closest( '.ts-wrapper.dropdown-active' ) ) ) {
			return;
		}

		// Capture phase + stopPropagation: no document / window shortcut handler acts on this Esc as well
		// ( Post Grid lost Esc to Elementor's ). The Classic block modal's own Esc sits on its frame, outside the dialog.
		e.preventDefault();
		e.stopPropagation();
		window.closeShortcodeModal();
	};

	plugin.openDialog = function() {
		if ( dialog ) {
			return;
		}

		plugin.createDialog();
		backdrop.hidden = false;
		dialog.show();
		document.addEventListener( 'keydown', plugin.onKeydown, true );
	};

	// Global close function: the Close button and the `shortcode-inserted` event call it
	window.closeShortcodeModal = function() {
		if ( ! dialog ) {
			return;
		}

		document.removeEventListener( 'keydown', plugin.onKeydown, true );
		dialog.close();
		dialog.remove();
		backdrop.remove();
		dialog = null;
		backdrop = null;

		if ( typeof tinymce !== 'undefined' && tinymce.activeEditor ) {
			tinymce.activeEditor.focus();
		}
	};

	plugin.init();
}( window, document, window.SportsLeaguesShortcodeButton ) );
