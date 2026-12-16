(function(){"use strict";
(function(factory) {
	typeof define === "function" && define.amd ? define([], factory) : factory();
})(function() {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = "/*\n * AnWP Sheet - grid styles. Ported from the frozen boards' sheet.css (canvas \"AnWP Sheet\", v19,\n * 2026-11-03): `sh-*` there = `anwp-sheet__*` here. Colours = AnWP Admin (WP 7.1) measured tokens,\n * contrast checked on the boards. Logical properties throughout (RTL). Never `scoped`: these rules must\n * reach the cells the grid generates.\n *\n * How it reaches the page: the consumer imports this file in its admin entry; its Vite IIFE (FL) / UMD (SL)\n * build carries it inside the JS and adds it as a `<style>` (PLAN.md Phase 2, settled 2026-11-04; test/delivery.test.js).\n */\n\n.anwp-sheet {\n	--anwp-sheet-row-height: 32px;\n	--anwp-sheet-head-height: 32px;\n	--anwp-sheet-accent: #3858e9;\n	--anwp-sheet-accent-ink: #183ad6;\n	--anwp-sheet-ink: #1e1e1e;\n	--anwp-sheet-muted: #646970;\n	--anwp-sheet-frame: #c3c4c7;\n	--anwp-sheet-line: #dcdcde;\n	--anwp-sheet-head: #f6f7f7;\n	/* read-only cells and a locked column's header (board Locks E1): WP's admin grey */\n	--anwp-sheet-locked: #f0f0f1;\n	--anwp-sheet-range: #eef1fd;\n	--anwp-sheet-sel: #e5eafc;\n	--anwp-sheet-bg: #fff;\n	/* a cell the consumer staged and hasn't saved (`cellMark`, FL names board 17): lilac, ink 14.76 on it */\n	--anwp-sheet-staged: #f4effc;\n\n	position: relative;\n	font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen-Sans, Ubuntu, Cantarell, \"Helvetica Neue\", sans-serif;\n	font-size: 13px;\n	line-height: 1.4;\n	color: var(--anwp-sheet-ink);\n	text-align: start;\n}\n\n.anwp-sheet,\n.anwp-sheet *,\n.anwp-sheet *::before,\n.anwp-sheet *::after {\n	box-sizing: border-box;\n}\n\n.anwp-sheet__scroll {\n	position: relative;\n	overflow: auto;\n	overscroll-behavior: contain auto; /* x contained (no swipe-back), y chains to the page */\n	touch-action: pan-x pan-y;\n	border: 1px solid var(--anwp-sheet-frame);\n	background: var(--anwp-sheet-bg);\n	box-shadow: 0 1px 1px rgba(0, 0, 0, .04);\n	outline: none;\n}\n\n.anwp-sheet__head {\n	position: sticky;\n	top: 0;\n	z-index: 3;\n}\n\n.anwp-sheet__body {\n	position: relative;\n}\n\n.anwp-sheet__row {\n	display: grid;\n	position: absolute;\n	inset-inline-start: 0;\n	width: 100%;\n	height: var(--anwp-sheet-row-height);\n}\n\n.anwp-sheet__row--head {\n	position: relative;\n	height: var(--anwp-sheet-head-height);\n}\n\n/* header cells */\n.anwp-sheet__h {\n	display: flex;\n	align-items: center;\n	gap: 4px;\n	min-width: 0;\n	padding: 0 8px;\n	background: var(--anwp-sheet-head);\n	border-bottom: 1px solid var(--anwp-sheet-frame);\n	border-inline-end: 1px solid var(--anwp-sheet-line);\n	font-weight: 600;\n	color: #2c3338;\n	white-space: nowrap;\n	overflow: hidden;\n	user-select: none;\n}\n\n.anwp-sheet__ht {\n	position: relative; /* above a locked header's lock */\n	overflow: hidden;\n	text-overflow: ellipsis;\n}\n\n.anwp-sheet__h.is-num {\n	justify-content: flex-end;\n}\n\n/* a wrapped number label ends at the same edge as a one-line one (board Locks) */\n.anwp-sheet__h.is-num .anwp-sheet__ht {\n	text-align: end;\n}\n\n/* a locked column (`readOnly: true`, board Locks E1): its header shares the cells' grey with a 2px grey rule under it\n   (3.68:1 on the grey; the active column's rule is the accent), and a big faint lock behind the label - 3/4 of the\n   header's height at 14%, on the side the label doesn't start from. The rule is the signal, the lock the look. */\n.anwp-sheet__h.is-ro {\n	position: relative;\n	background: var(--anwp-sheet-locked);\n	box-shadow: inset 0 -2px 0 #787c82;\n}\n\n.anwp-sheet__h .dashicons {\n	--anwp-sheet-mark: calc(var(--anwp-sheet-head-height) * .75);\n	position: absolute;\n	top: 50%;\n	inset-inline-start: 2px;\n	width: var(--anwp-sheet-mark);\n	height: var(--anwp-sheet-mark);\n	margin-top: calc(var(--anwp-sheet-mark) / -2);\n	font-size: var(--anwp-sheet-mark);\n	line-height: 1;\n	color: var(--anwp-sheet-muted);\n	opacity: .14;\n	pointer-events: none;\n}\n\n.anwp-sheet__h:not(.is-num) .dashicons {\n	inset-inline-start: auto;\n	inset-inline-end: 2px;\n}\n\n.anwp-sheet__h.is-sel .dashicons {\n	color: var(--anwp-sheet-accent-ink);\n}\n\n.anwp-sheet__h.is-sel {\n	background: var(--anwp-sheet-sel);\n	color: var(--anwp-sheet-accent-ink);\n	box-shadow: inset 0 -2px 0 var(--anwp-sheet-accent);\n}\n\n.anwp-sheet__corner {\n	position: sticky;\n	inset-inline-start: 0;\n	z-index: 1;\n	justify-content: center;\n	color: var(--anwp-sheet-muted);\n	font-weight: 400;\n	border-inline-end-color: var(--anwp-sheet-frame);\n}\n\n.anwp-sheet__h--result {\n	grid-column: -2;\n	position: sticky;\n	inset-inline-end: 0;\n	z-index: 1;\n	background: var(--anwp-sheet-head);\n	border-inline-start: 1px solid var(--anwp-sheet-frame);\n	border-inline-end: 0;\n}\n\n/* row numbers */\n.anwp-sheet__rn {\n	position: sticky;\n	inset-inline-start: 0;\n	z-index: 2;\n	display: flex;\n	align-items: center;\n	justify-content: flex-end;\n	padding: 0 8px;\n	background: var(--anwp-sheet-head);\n	border-bottom: 1px solid var(--anwp-sheet-line);\n	border-inline-end: 1px solid var(--anwp-sheet-frame);\n	color: var(--anwp-sheet-muted);\n	font-variant-numeric: tabular-nums;\n	user-select: none;\n}\n\n.anwp-sheet__rn.is-sel {\n	background: var(--anwp-sheet-sel);\n	color: var(--anwp-sheet-accent-ink);\n	font-weight: 600;\n	box-shadow: inset -2px 0 0 var(--anwp-sheet-accent);\n}\n\n.anwp-sheet[dir=\"rtl\"] .anwp-sheet__rn.is-sel {\n	box-shadow: inset 2px 0 0 var(--anwp-sheet-accent);\n}\n\n/* a label row header, `rowHeader` (board Grid gk / field, `sh-rn.is-player` + `sh-shirt`): shirt number + name */\n.anwp-sheet__rn.is-label {\n	justify-content: flex-start;\n	gap: 8px;\n	color: var(--anwp-sheet-ink);\n}\n\n.anwp-sheet__badge {\n	flex: none;\n	width: 22px;\n	text-align: end;\n	color: var(--anwp-sheet-muted);\n}\n\n.anwp-sheet__rn.is-sel .anwp-sheet__badge {\n	color: var(--anwp-sheet-accent-ink);\n}\n\n.anwp-sheet__rl {\n	min-width: 0;\n	overflow: hidden;\n	text-overflow: ellipsis;\n	white-space: nowrap;\n}\n\n/* wrapped headers, `wrapHeaders` (board `sh-h.is-wrap`; the taller header is `.is-tall-head`, after the coarse rule) */\n.anwp-sheet__h.is-wrap {\n	align-items: flex-end;\n	padding-bottom: 6px;\n	font-size: 11px;\n	line-height: 1.25;\n	white-space: normal;\n}\n\n/* cells */\n.anwp-sheet__c {\n	position: relative;\n	display: block;\n	line-height: calc(var(--anwp-sheet-row-height) - 1px);\n	min-width: 0;\n	padding: 0 8px;\n	background: var(--anwp-sheet-bg);\n	border-bottom: 1px solid var(--anwp-sheet-line);\n	border-inline-end: 1px solid var(--anwp-sheet-line);\n	white-space: pre;\n	overflow: hidden;\n	text-overflow: ellipsis;\n	cursor: cell;\n	user-select: none;\n}\n\n.anwp-sheet__c.is-num {\n	text-align: end;\n	font-variant-numeric: tabular-nums;\n}\n\n.anwp-sheet__c.is-range {\n	background: var(--anwp-sheet-range);\n}\n\n.anwp-sheet__c.is-ro {\n	background: var(--anwp-sheet-locked);\n	color: #50575e;\n}\n\n.anwp-sheet__c.is-bad {\n	background: #fcf0f1;\n}\n\n.anwp-sheet__c.is-warn {\n	background: #fcf9e8;\n}\n\n/* staged (`cellMark`): lilac tint + the small mark at the cell's end (#5b3cc4 on #e9e1fb 5.76) */\n.anwp-sheet__c.is-staged,\n.anwp-sheet .anwp-sheet__card.is-staged,\n.anwp-sheet .anwp-sheet__fin.is-staged {\n	background-color: var(--anwp-sheet-staged);\n}\n\n.anwp-sheet__c.has-mark {\n	padding-inline-end: 34px;\n}\n\n.anwp-sheet__mark {\n	position: absolute;\n	top: 50%;\n	inset-inline-end: 6px;\n	margin-top: -8px;\n	padding: 0 5px;\n	font-size: 10px;\n	font-weight: 700;\n	line-height: 16px;\n	letter-spacing: .04em;\n	color: #5b3cc4;\n	background: #e9e1fb;\n	border-radius: 2px;\n	pointer-events: none;\n}\n\n/* the active dropdown / picker cell's button takes the same corner */\n.anwp-sheet__c.has-btn .anwp-sheet__mark {\n	display: none;\n}\n\n/* an empty cell's grey text (column `placeholder`): never a value. #646970 on #fff 5.53, on the lilac 4.90, on #f0f0f1 4.86 */\n.anwp-sheet__ph {\n	color: var(--anwp-sheet-muted);\n	font-style: italic;\n}\n\n.anwp-sheet__c.is-bad::before,\n.anwp-sheet__c.is-warn::before {\n	content: \"\";\n	position: absolute;\n	top: 0;\n	inset-inline-end: 0;\n	border-style: solid;\n	border-width: 0 9px 9px 0;\n	border-color: transparent #cc1818 transparent transparent;\n}\n\n.anwp-sheet__c.is-warn::before {\n	border-color: transparent #8a5a00 transparent transparent;\n}\n\n.anwp-sheet[dir=\"rtl\"] .anwp-sheet__c.is-bad::before,\n.anwp-sheet[dir=\"rtl\"] .anwp-sheet__c.is-warn::before {\n	border-width: 0 0 9px 9px;\n	border-color: transparent transparent transparent #cc1818;\n}\n\n.anwp-sheet[dir=\"rtl\"] .anwp-sheet__c.is-warn::before {\n	border-color: transparent transparent transparent #8a5a00;\n}\n\n.anwp-sheet.is-focused .anwp-sheet__c.is-active::after {\n	content: \"\";\n	position: absolute;\n	inset: 0;\n	border: 2px solid var(--anwp-sheet-accent);\n	pointer-events: none;\n}\n\n.anwp-sheet.is-editing .anwp-sheet__c.is-active::after {\n	display: none;\n}\n\n/* range outline: one box over the selected cells, under the sticky row numbers */\n.anwp-sheet__range {\n	position: absolute;\n	z-index: 1;\n	border: 1px solid var(--anwp-sheet-accent);\n	pointer-events: none;\n}\n\n/* row move (G7, `reorder`; board ManualStatsStates mv-sel / mv-drag). The grip = the column panel's drag handle,\n   on a selected row's number under the pointer: accent ink on the selected number's tint = 6.69:1. The dragged\n   block greys out where it was (muted on head grey = 5.15:1); the drop line is the accent, 5.61:1 on white\n   (contrast.js on the board, 2026-11-14). */\n.anwp-sheet__rn.is-grab {\n	cursor: grab;\n}\n\n.anwp-sheet__grip {\n	display: none;\n	flex: none;\n	width: 14px !important;\n	height: 14px !important;\n	color: var(--anwp-sheet-accent-ink);\n	font-size: 14px !important;\n}\n\n.anwp-sheet:not(.is-coarse) .anwp-sheet__rn.is-grab:hover {\n	justify-content: space-between;\n}\n\n.anwp-sheet:not(.is-coarse) .anwp-sheet__rn.is-grab.is-label:hover {\n	justify-content: flex-start;\n}\n\n.anwp-sheet:not(.is-coarse) .anwp-sheet__rn.is-grab:hover .anwp-sheet__grip {\n	display: inline-block;\n}\n\n.anwp-sheet__rn.is-sel.is-moving,\n.anwp-sheet__c.is-moving {\n	background: var(--anwp-sheet-head);\n	color: var(--anwp-sheet-muted);\n}\n\n.anwp-sheet.is-moving-rows .anwp-sheet__scroll {\n	cursor: grabbing;\n}\n\n/* above the sticky row numbers and result column (z 2, earlier in the body), under the sticky header / totals (z 3) */\n.anwp-sheet__drop {\n	position: absolute;\n	z-index: 2;\n	inset-inline-start: 0;\n	inset-inline-end: 0;\n	height: 2px;\n	background: var(--anwp-sheet-accent);\n	pointer-events: none;\n}\n\n.anwp-sheet__drop::before {\n	content: \"\";\n	position: absolute;\n	inset-inline-start: 0;\n	top: -3px;\n	width: 8px;\n	height: 8px;\n	border-radius: 50%;\n	background: var(--anwp-sheet-accent);\n}\n\n/* the ghost at the pointer: the dragged rows' number + first two cells */\n.anwp-sheet__drag {\n	width: 360px;\n	padding: 4px 0;\n	pointer-events: none;\n}\n\n.anwp-sheet__drag-row {\n	display: flex;\n	align-items: center;\n	gap: 8px;\n	height: 28px;\n	padding: 0 10px;\n	overflow: hidden;\n	white-space: nowrap;\n}\n\n.anwp-sheet__drag-n {\n	flex: none;\n	width: 18px;\n	color: var(--anwp-sheet-muted);\n	font-variant-numeric: tabular-nums;\n	text-align: end;\n}\n\n.anwp-sheet__drag-a {\n	flex: none;\n	width: 76px;\n	overflow: hidden;\n	text-overflow: ellipsis;\n}\n\n.anwp-sheet__drag-b {\n	min-width: 0;\n	overflow: hidden;\n	text-overflow: ellipsis;\n}\n\n/* result column (D10): pinned to the row end; on the last track, after the empty spare-width track */\n.anwp-sheet__r {\n	grid-column: -2;\n	position: sticky;\n	inset-inline-end: 0;\n	z-index: 2;\n	display: flex;\n	align-items: center;\n	gap: 6px;\n	min-width: 0;\n	padding: 0 8px;\n	background: var(--anwp-sheet-bg);\n	border-bottom: 1px solid var(--anwp-sheet-line);\n	border-inline-start: 1px solid var(--anwp-sheet-frame);\n	box-shadow: -6px 0 6px -6px rgba(0, 0, 0, .18);\n	white-space: nowrap;\n	overflow: hidden;\n}\n\n.anwp-sheet[dir=\"rtl\"] .anwp-sheet__r {\n	box-shadow: 6px 0 6px -6px rgba(0, 0, 0, .18);\n}\n\n.anwp-sheet__r[aria-haspopup] {\n	cursor: pointer;\n}\n\n.anwp-sheet__r.is-range {\n	background: var(--anwp-sheet-range);\n}\n\n/* pinned first columns (G9, `pinStart`): sticky beside the row numbers, offset inline by the grid. The result\n   column's look - a frame line at the edge, and its shadow once the view is scrolled sideways. Same layers as the\n   row numbers: 2 in the body / totals, 1 in the header. */\n.anwp-sheet__h.is-pin {\n	position: sticky;\n	z-index: 1;\n}\n\n.anwp-sheet__c.is-pin,\n.anwp-sheet__t.is-pin {\n	position: sticky;\n	z-index: 2;\n}\n\n.anwp-sheet__h.is-pin-end,\n.anwp-sheet__c.is-pin-end,\n.anwp-sheet__t.is-pin-end {\n	border-inline-end-color: var(--anwp-sheet-frame);\n}\n\n.anwp-sheet.is-scrolled-x .is-pin-end {\n	box-shadow: 6px 0 6px -6px rgba(0, 0, 0, .18);\n}\n\n.anwp-sheet[dir=\"rtl\"].is-scrolled-x .is-pin-end {\n	box-shadow: -6px 0 6px -6px rgba(0, 0, 0, .18);\n}\n\n.anwp-sheet.is-scrolled-x .anwp-sheet__h.is-sel.is-pin-end {\n	box-shadow: inset 0 -2px 0 var(--anwp-sheet-accent), 6px 0 6px -6px rgba(0, 0, 0, .18);\n}\n\n.anwp-sheet[dir=\"rtl\"].is-scrolled-x .anwp-sheet__h.is-sel.is-pin-end {\n	box-shadow: inset 0 -2px 0 var(--anwp-sheet-accent), -6px 0 6px -6px rgba(0, 0, 0, .18);\n}\n\n/* the sticky overlay over the pinned columns: their share of the range outline + their touch handles, so both move\n   with the pinned cells (the body's outline slides under them). In flow at the body's top, 0 tall. */\n.anwp-sheet__pins {\n	position: sticky;\n	inset-inline-start: 0;\n	z-index: 2;\n	height: 0;\n	pointer-events: none;\n}\n\n.anwp-sheet__pins .anwp-sheet__handle {\n	pointer-events: auto;\n}\n\n.anwp-sheet__range.is-open-end {\n	border-inline-end: 0;\n}\n\n.anwp-sheet.is-focused .anwp-sheet__r.is-active::after {\n	content: \"\";\n	position: absolute;\n	inset: 0;\n	border: 2px solid var(--anwp-sheet-accent);\n	pointer-events: none;\n}\n\n/* totals row (D26, boards Totals / TotalsStates `sh-rn.is-total` + `sh-t`): read-only, pinned to the grid's bottom,\n   never copied, pasted into or saved. #1e1e1e on #f0f0f1 = 14.64:1, the \"avg\" tag #646970 on #f0f0f1 = 4.86:1\n   (contrast.js on the board, 2026-11-13) */\n.anwp-sheet__foot {\n	position: sticky;\n	bottom: 0;\n	z-index: 3;\n}\n\n/* The browser's own scroll-into-view (find in page, test tools) stops a row above the pinned totals, not under it.\n   --anwp-sheet-foot-rows: the G6 foot rows under the totals row (set by the grid). */\n.anwp-sheet__scroll.has-totals {\n	scroll-padding-bottom: calc(var(--anwp-sheet-row-height) + 2px + (var(--anwp-sheet-row-height) + 1px) * var(--anwp-sheet-foot-rows, 0));\n}\n\n.anwp-sheet__row--total {\n	position: relative;\n	height: calc(var(--anwp-sheet-row-height) + 2px);\n}\n\n.anwp-sheet__rn.is-total {\n	justify-content: flex-start;\n	background: #f0f0f1;\n	color: var(--anwp-sheet-ink);\n	font-weight: 600;\n	border-top: 2px solid #949494;\n	border-bottom: 0;\n}\n\n.anwp-sheet__rn.is-total.is-sel {\n	background: var(--anwp-sheet-sel);\n	color: var(--anwp-sheet-accent-ink);\n}\n\n.anwp-sheet__t {\n	position: relative;\n	display: flex;\n	align-items: center;\n	justify-content: flex-end;\n	gap: 4px;\n	min-width: 0;\n	padding: 0 8px;\n	background: #f0f0f1;\n	border-top: 2px solid #949494;\n	border-inline-end: 1px solid var(--anwp-sheet-line);\n	font-weight: 600;\n	color: var(--anwp-sheet-ink);\n	font-variant-numeric: tabular-nums;\n	white-space: nowrap;\n	overflow: hidden;\n	cursor: default;\n	user-select: none;\n}\n\n.anwp-sheet__r--total {\n	background: #f0f0f1;\n	border-top: 2px solid #949494;\n	border-bottom: 0;\n}\n\n.anwp-sheet__agg {\n	font-size: 11px;\n	font-weight: 400;\n	color: var(--anwp-sheet-muted);\n}\n\n.anwp-sheet.is-focused .anwp-sheet__t.is-active::after {\n	content: \"\";\n	position: absolute;\n	inset: 0;\n	border: 2px solid var(--anwp-sheet-accent);\n	pointer-events: none;\n}\n\n/* a cell left out of the total because it isn't a number: the amber corner, as on a flagged cell */\n.anwp-sheet__t.is-warn::before {\n	content: \"\";\n	position: absolute;\n	top: 0;\n	inset-inline-end: 0;\n	border-style: solid;\n	border-width: 0 9px 9px 0;\n	border-color: transparent #8a5a00 transparent transparent;\n}\n\n.anwp-sheet[dir=\"rtl\"] .anwp-sheet__t.is-warn::before {\n	border-width: 0 0 9px 9px;\n	border-color: transparent transparent transparent #8a5a00;\n}\n\n/* G6 foot rows (board BuiltIns \"Team line\"): the totals row's colours; a 1px rule, not its 2px, keeps the pinned\n   rows one block. */\n.anwp-sheet__row--foot {\n	height: calc(var(--anwp-sheet-row-height) + 1px);\n}\n\n.anwp-sheet__rn.is-foot {\n	gap: 6px;\n}\n\n.anwp-sheet__rn.is-foot,\n.anwp-sheet__t.is-foot,\n.anwp-sheet__r--total.is-foot {\n	border-top: 1px solid var(--anwp-sheet-frame);\n}\n\n.anwp-sheet__more {\n	flex: none;\n	width: 16px;\n	height: 16px;\n	font-size: 16px;\n	color: var(--anwp-sheet-accent);\n}\n\n.anwp-sheet__chip {\n	display: inline-flex;\n	flex: none;\n	align-items: center;\n	gap: 2px;\n	height: 20px;\n	padding-block: 0;\n	padding-inline: 3px 6px;\n	border-radius: 2px;\n	font-size: 12px;\n	font-weight: 500;\n	line-height: 20px;\n}\n\n.anwp-sheet__chip .dashicons {\n	font-size: 14px;\n	width: 14px;\n	height: 14px;\n}\n\n.anwp-sheet__chip.is-ok { background: #edfaef; color: #00450c; }\n.anwp-sheet__chip.is-info { background: #f0f6fc; color: #043959; }\n.anwp-sheet__chip.is-neutral { background: #f0f0f1; color: #3c434a; }\n.anwp-sheet__chip.is-bad { background: #fcf0f1; color: #8a2424; }\n.anwp-sheet__chip.is-warn { background: #fcf9e8; color: #614200; }\n\n.anwp-sheet__rmsg {\n	flex: 1 1 auto;\n	min-width: 0;\n	overflow: hidden;\n	text-overflow: ellipsis;\n	color: #50575e;\n}\n\n/* A row result with a caveat (`warn`): amber, 6.8:1 on white. */\n.anwp-sheet__rmsg.is-warn {\n	color: #8a4b00;\n}\n\n.anwp-sheet__rmsg.is-pending {\n	color: var(--anwp-sheet-muted);\n}\n\n.anwp-sheet__rlinks {\n	display: flex;\n	flex: none;\n	gap: 8px;\n	margin-inline-start: auto;\n}\n\n.anwp-sheet__rlinks a {\n	color: var(--anwp-sheet-accent);\n	text-decoration: underline;\n}\n\n/* popovers (context menu, result details): Popover API, top layer, placed by the grid (core/place.js) */\n.anwp-sheet__pop {\n	position: fixed;\n	inset: auto;\n	margin: 0;\n	padding: 0;\n	background: var(--anwp-sheet-bg);\n	border: 1px solid var(--anwp-sheet-frame);\n	border-radius: 2px;\n	box-shadow: 0 2px 6px rgba(0, 0, 0, .08), 0 10px 24px rgba(0, 0, 0, .12);\n	color: var(--anwp-sheet-ink);\n	font-size: 13px;\n	white-space: normal;\n	outline: none;\n}\n\n.anwp-sheet__menu {\n	width: 260px;\n	padding: 4px 0;\n}\n\n.anwp-sheet__mi {\n	display: flex;\n	align-items: center;\n	gap: 8px;\n	width: 100%;\n	height: 32px;\n	padding: 0 12px;\n	border: 0;\n	border-radius: 0;\n	background: none;\n	color: inherit;\n	font: inherit;\n	text-align: start;\n	cursor: pointer;\n}\n\n.anwp-sheet__mi:hover,\n.anwp-sheet__mi:focus {\n	background: var(--anwp-sheet-range);\n	outline: none;\n}\n\n/* The tint alone is 1.13:1 on white - too faint to find keyboard focus by (1.4.11): add a ring. */\n.anwp-sheet__mi:focus-visible {\n	box-shadow: inset 0 0 0 2px var(--anwp-sheet-accent);\n}\n\n.anwp-sheet__mi[aria-disabled=\"true\"] {\n	background: none;\n	color: #8a8a8a;\n	cursor: default;\n}\n\n.anwp-sheet__kbd {\n	margin-inline-start: auto;\n	color: var(--anwp-sheet-muted);\n	font-size: 12px;\n}\n\n.anwp-sheet__mi[aria-disabled=\"true\"] .anwp-sheet__kbd {\n	color: inherit;\n}\n\n.anwp-sheet__sep {\n	height: 1px;\n	margin: 4px 0;\n	background: #f0f0f1;\n}\n\n/* message under the active cell (boards \"Invalid value\", \"Paste blocked\"); clicks pass through to the cell */\n.anwp-sheet__msg:popover-open {\n	display: flex;\n	align-items: flex-start;\n	gap: 6px;\n	max-width: 320px;\n	padding: 6px 10px;\n	border-color: #cc1818;\n	box-shadow: 0 2px 6px rgba(0, 0, 0, .08);\n	pointer-events: none;\n}\n\n.anwp-sheet__msg .dashicons {\n	flex: none;\n	width: 16px;\n	height: 16px;\n	margin-top: 1px;\n	font-size: 16px;\n	color: #cc1818;\n}\n\n.anwp-sheet__msg.is-warn { border-color: #8a5a00; }\n.anwp-sheet__msg.is-warn .dashicons { color: #8a5a00; }\n.anwp-sheet__msg.is-info { border-color: #949494; }\n.anwp-sheet__msg.is-info .dashicons { color: var(--anwp-sheet-muted); }\n\n/* cell button on the active dropdown / date / time cell (board `sh-cbtn`): opens its picker on the release */\n.anwp-sheet__c.has-btn {\n	padding-inline-end: 30px;\n}\n\n.anwp-sheet__cbtn {\n	position: absolute;\n	top: 50%;\n	inset-inline-end: 4px;\n	display: inline-flex;\n	align-items: center;\n	justify-content: center;\n	width: 22px;\n	height: 22px;\n	margin-top: -11px;\n	border-radius: 2px;\n	color: var(--anwp-sheet-accent);\n	cursor: pointer;\n}\n\n.anwp-sheet__cbtn:hover {\n	background: var(--anwp-sheet-range);\n}\n\n.anwp-sheet__cbtn .dashicons {\n	width: 16px;\n	height: 16px;\n	font-size: 16px;\n}\n\n/* lock on the active read-only cell (board Validation field-lock, `sh-lockc`): 12px, at the cell's start */\n.anwp-sheet__c.has-lock {\n	padding-inline-start: 24px;\n}\n\n.anwp-sheet__lock.dashicons {\n	position: absolute;\n	top: 50%;\n	inset-inline-start: 8px;\n	width: 12px;\n	height: 12px;\n	margin-top: -6px;\n	font-size: 12px;\n	line-height: 1;\n	color: var(--anwp-sheet-muted);\n}\n\n/* checkbox cell (board States `sh-chk`): a centred 16px box, accent fill when on; Space or a click on it toggles */\n.anwp-sheet__c.is-chk {\n	text-align: center;\n}\n\n.anwp-sheet__chk {\n	display: inline-flex;\n	align-items: center;\n	justify-content: center;\n	width: 16px;\n	height: 16px;\n	vertical-align: middle;\n	border: 1px solid var(--anwp-sheet-ink);\n	border-radius: 2px;\n	background: var(--anwp-sheet-bg);\n	color: #fff;\n	cursor: pointer;\n}\n\n.anwp-sheet__chk.is-on {\n	background: var(--anwp-sheet-accent);\n	border-color: var(--anwp-sheet-accent);\n}\n\n.anwp-sheet__chk .dashicons {\n	width: 16px;\n	height: 16px;\n	font-size: 16px;\n}\n\n.anwp-sheet__chk:not(.is-on) .dashicons {\n	visibility: hidden;\n}\n\n.anwp-sheet__c.is-ro .anwp-sheet__chk {\n	cursor: default;\n}\n\n/* dropdown list (boards Pickers dd / ddmiss): fixed option height, so a long list can be virtualized */\n.anwp-sheet__list {\n	--anwp-sheet-opt-height: 32px;\n}\n\n.anwp-sheet__list-note {\n	margin: 0;\n	padding: 8px 12px 4px;\n	color: #50575e;\n}\n\n.anwp-sheet__opts {\n	max-height: calc(8 * var(--anwp-sheet-opt-height) + 8px);\n	padding: 4px 0;\n	overflow-y: auto;\n	overscroll-behavior: contain;\n}\n\n.anwp-sheet__opts-in {\n	position: relative;\n}\n\n.anwp-sheet__opt {\n	position: absolute;\n	inset-inline: 0;\n	height: var(--anwp-sheet-opt-height);\n	padding: 0 12px;\n	line-height: var(--anwp-sheet-opt-height);\n	white-space: pre;\n	overflow: hidden;\n	text-overflow: ellipsis;\n	cursor: pointer;\n}\n\n/* what Enter picks: the tint alone is 1.13:1 on white, the menu's ring is 4.98:1 on the tint (D15) */\n.anwp-sheet__opt.is-hl {\n	background: var(--anwp-sheet-range);\n	box-shadow: inset 0 0 0 2px var(--anwp-sheet-accent);\n}\n\n.anwp-sheet__opt.is-sel {\n	font-weight: 600;\n}\n\n.anwp-sheet__opt strong {\n	font-weight: 700;\n}\n\n.anwp-sheet__keep {\n	position: static;\n	display: flex;\n	align-items: center;\n	gap: 8px;\n	height: auto;\n	padding: 8px 12px;\n	line-height: 1.4;\n	white-space: normal;\n}\n\n.anwp-sheet__keep .dashicons {\n	flex: none;\n	color: #8a5a00;\n}\n\n.anwp-sheet__keep small {\n	display: block;\n	font-size: 12px;\n	color: var(--anwp-sheet-muted);\n}\n\n.anwp-sheet__list-foot {\n	padding: 6px 12px;\n	border-top: 1px solid #f0f0f1;\n	font-size: 12px;\n	color: var(--anwp-sheet-muted);\n}\n\n/* date / time picker (boards Pickers date / dt / time) */\n.anwp-sheet__cal-pop.is-datetime:popover-open {\n	display: flex;\n}\n\n.anwp-sheet__cal {\n	width: 284px;\n	padding: 12px;\n}\n\n.anwp-sheet__cal-head {\n	display: flex;\n	align-items: center;\n	justify-content: space-between;\n	margin-bottom: 8px;\n	font-size: 14px;\n	font-weight: 600;\n}\n\n.anwp-sheet__cal-nav,\n.anwp-sheet__cal-clear {\n	padding: 0;\n	border: 0;\n	background: none;\n	color: var(--anwp-sheet-ink);\n	font: inherit;\n	cursor: pointer;\n}\n\n.anwp-sheet__cal-nav {\n	display: inline-flex;\n	align-items: center;\n	justify-content: center;\n	width: 32px;\n	height: 32px;\n	border-radius: 2px;\n}\n\n.anwp-sheet__cal-nav:hover,\n.anwp-sheet__day:hover,\n.anwp-sheet__time-it:hover {\n	background: var(--anwp-sheet-range);\n}\n\n.anwp-sheet__cal-grid {\n	display: grid;\n	grid-template-columns: repeat(7, minmax(0, 1fr));\n	gap: 2px;\n}\n\n.anwp-sheet__cal-row {\n	display: contents;\n}\n\n.anwp-sheet__wd {\n	padding: 4px 0;\n	font-size: 11px;\n	font-weight: 600;\n	text-align: center;\n	color: var(--anwp-sheet-muted);\n}\n\n.anwp-sheet__day {\n	display: flex;\n	align-items: center;\n	justify-content: center;\n	height: 32px;\n	border-radius: 2px;\n	font-variant-numeric: tabular-nums;\n	cursor: pointer;\n}\n\n.anwp-sheet__day.is-out {\n	color: #757575;\n}\n\n.anwp-sheet__day.is-sel,\n.anwp-sheet__time-it.is-sel {\n	background: var(--anwp-sheet-accent);\n	color: #fff;\n	font-weight: 600;\n}\n\n.anwp-sheet__day.is-focus,\n.anwp-sheet__time-it.is-focus {\n	box-shadow: inset 0 0 0 2px var(--anwp-sheet-accent);\n}\n\n/* The cursor on the picked day / item: a white ring inside the accent, else the ring vanishes in the fill. */\n.anwp-sheet__day.is-sel.is-focus,\n.anwp-sheet__time-it.is-sel.is-focus {\n	box-shadow: inset 0 0 0 2px var(--anwp-sheet-accent), inset 0 0 0 4px #fff;\n}\n\n.anwp-sheet__cal-foot {\n	display: flex;\n	align-items: center;\n	justify-content: space-between;\n	margin-top: 8px;\n	padding-top: 8px;\n	border-top: 1px solid #f0f0f1;\n	font-size: 12px;\n	color: var(--anwp-sheet-muted);\n}\n\n.anwp-sheet__cal-clear {\n	font-size: 13px;\n	color: var(--anwp-sheet-accent);\n	text-decoration: underline;\n}\n\n.anwp-sheet__time {\n	display: flex;\n	gap: 8px;\n	padding: 12px;\n}\n\n.is-datetime > .anwp-sheet__time {\n	border-inline-start: 1px solid #f0f0f1;\n}\n\n.anwp-sheet__time-col {\n	width: 64px;\n}\n\n.anwp-sheet__time-lab {\n	padding-bottom: 4px;\n	font-size: 11px;\n	font-weight: 600;\n	text-align: center;\n	color: var(--anwp-sheet-muted);\n}\n\n.anwp-sheet__time-list {\n	height: 194px;\n	border: 1px solid #949494;\n	border-radius: 2px;\n	overflow-y: auto;\n	overscroll-behavior: contain;\n	scrollbar-width: thin;\n}\n\n.anwp-sheet__time-it {\n	height: 32px;\n	line-height: 32px;\n	text-align: center;\n	font-variant-numeric: tabular-nums;\n	cursor: pointer;\n}\n\n/* result details (board \"Result details\", D10) */\n.anwp-sheet__rpop {\n	width: 340px;\n	max-width: calc(100vw - 16px);\n	padding: 12px;\n}\n\n.anwp-sheet__rpop-head {\n	display: flex;\n	align-items: center;\n	gap: 8px;\n	margin-bottom: 8px;\n}\n\n.anwp-sheet__rpop-title {\n	min-width: 0;\n	overflow: hidden;\n	text-overflow: ellipsis;\n	white-space: nowrap;\n	font-size: 14px;\n}\n\n.anwp-sheet__rpop-close {\n	display: inline-flex;\n	flex: none;\n	align-items: center;\n	justify-content: center;\n	width: 24px;\n	height: 24px;\n	margin-inline-start: auto;\n	padding: 0;\n	border: 0;\n	border-radius: 2px;\n	background: none;\n	color: var(--anwp-sheet-ink);\n	cursor: pointer;\n}\n\n.anwp-sheet__rpop-close:focus-visible,\n.anwp-sheet__linkbtn:focus-visible {\n	outline: 2px solid var(--anwp-sheet-accent);\n	outline-offset: 1px;\n}\n\n.anwp-sheet__rpop-msg {\n	margin: 0 0 8px;\n	color: #50575e;\n}\n\n.anwp-sheet__rpop-list {\n	display: flex;\n	flex-direction: column;\n	gap: 8px;\n}\n\n.anwp-sheet__rpop-item {\n	display: flex;\n	align-items: flex-start;\n	gap: 8px;\n}\n\n.anwp-sheet__rpop-item .dashicons {\n	flex: none;\n	width: 16px;\n	height: 16px;\n	margin-top: 1px;\n	font-size: 16px;\n	color: var(--anwp-sheet-muted);\n}\n\n.anwp-sheet__rpop-item .dashicons.is-bad {\n	color: #cc1818;\n}\n\n.anwp-sheet__rpop-text {\n	flex: 1 1 auto;\n	overflow-wrap: anywhere;\n}\n\n/* \"Go to cell\" acts in the grid, so it is a button that looks like the board's link */\n.anwp-sheet__linkbtn {\n	flex: none;\n	padding: 0;\n	border: 0;\n	background: none;\n	color: var(--anwp-sheet-accent);\n	font: inherit;\n	text-decoration: underline;\n	white-space: nowrap;\n	cursor: pointer;\n}\n\n/* the focus input: invisible on the active cell, the editor while editing (A8) */\n.anwp-sheet__input {\n	position: absolute;\n	top: 0;\n	left: 0;\n	z-index: 5;\n	width: 1px;\n	height: var(--anwp-sheet-row-height);\n	margin: 0;\n	/* --anwp-sheet-ghost: room for the mask's hint (set by the grid while it shows) */\n	padding-block: 0;\n	padding-inline: 8px calc(8px + var(--anwp-sheet-ghost, 0px));\n	border: 0;\n	border-radius: 0;\n	outline: none;\n	resize: none;\n	overflow: hidden;\n	background: var(--anwp-sheet-bg);\n	color: var(--anwp-sheet-ink);\n	font: inherit;\n	line-height: calc(var(--anwp-sheet-row-height) - 2px);\n	white-space: pre;\n	opacity: 0;\n	pointer-events: none;\n	box-shadow: none;\n}\n\n.anwp-sheet__input.is-edit {\n	opacity: 1;\n	pointer-events: auto;\n	box-shadow: 0 0 0 2px var(--anwp-sheet-accent), 0 3px 8px rgba(0, 0, 0, .16);\n}\n\n.anwp-sheet__input.is-num {\n	text-align: end;\n}\n\n.anwp-sheet__input.is-edit:focus {\n	outline: none;\n	box-shadow: 0 0 0 2px var(--anwp-sheet-accent), 0 3px 8px rgba(0, 0, 0, .16);\n}\n\n/* mask hint over the editor (boards: edit-mask `2003-0` + `_-__`, field `84:1` + `_`): a copy of the editor's\n   text in transparent ink, then the hint */\n.anwp-sheet__ghost {\n	position: absolute;\n	z-index: 6;\n	padding: 0 8px;\n	overflow: hidden;\n	font: inherit;\n	line-height: calc(var(--anwp-sheet-row-height) - 2px);\n	white-space: pre;\n	color: transparent;\n	pointer-events: none;\n}\n\n.anwp-sheet__ghost.is-num {\n	text-align: end;\n}\n\n.anwp-sheet__ghost > span {\n	unicode-bidi: isolate;\n}\n\n.anwp-sheet__ghost-t {\n	color: #757575;\n}\n\n/* screen-reader-only live regions */\n.anwp-sheet__sr {\n	position: absolute;\n	width: 1px;\n	height: 1px;\n	margin: -1px;\n	padding: 0;\n	overflow: hidden;\n	clip-path: inset(50%);\n	white-space: nowrap;\n	border: 0;\n}\n\n/* coarse pointer (board Tablet, `.sh.is-coarse`; PLAN.md Phase 4 T3): 44px rows and targets */\n.anwp-sheet.is-coarse {\n	--anwp-sheet-row-height: 44px;\n	--anwp-sheet-head-height: 40px;\n	font-size: 14px;\n}\n\n/* wrapped headers need 2-3 lines, on a coarse pointer too (after it, as on the board) */\n.anwp-sheet.is-tall-head {\n	--anwp-sheet-head-height: 48px;\n}\n\n/* a long-press is the grid's menu: no text selection, iOS callout or tap flash under a finger */\n.anwp-sheet.is-coarse .anwp-sheet__scroll {\n	-webkit-user-select: none;\n	user-select: none;\n	-webkit-touch-callout: none;\n	-webkit-tap-highlight-color: transparent;\n}\n\n/* a swipe past the grid's (or the card list's) end scrolls the page on: a grid can fill a phone held sideways, and\n   `contain` left only the page margin to scroll it (real-phone pass, 4.7). A mouse wheel keeps x `contain`, y chains (wheel trap on a wide-only sheet, 2026-11-17). */\n.anwp-sheet.is-coarse .anwp-sheet__scroll,\n.anwp-sheet.is-coarse .anwp-sheet__cardscroll {\n	overscroll-behavior: auto;\n}\n\n/* iOS zooms the page into a focused field under 16px - and the focus input is always focused */\n.anwp-sheet.is-coarse .anwp-sheet__input,\n.anwp-sheet.is-coarse .anwp-sheet__ghost {\n	font-size: 16px;\n}\n\n.anwp-sheet.is-coarse .anwp-sheet__list {\n	--anwp-sheet-opt-height: 44px;\n}\n\n.anwp-sheet.is-coarse .anwp-sheet__mi {\n	height: 44px;\n}\n\n/* the board's touch menu has no shortcut column */\n.anwp-sheet.is-coarse .anwp-sheet__kbd {\n	display: none;\n}\n\n/* the native date / time input over the editing cell (board TabletDate `sh-native`, T5): the editor's frame, 16px.\n   Two classes (and :focus): WP admin's `input[type=date]` rules are (0,1,1), their :focus (0,2,1). */\n.anwp-sheet .anwp-sheet__native,\n.anwp-sheet .anwp-sheet__native:focus {\n	position: absolute;\n	z-index: 5;\n	box-sizing: border-box;\n	min-height: 0;\n	margin: 0;\n	padding: 0 8px;\n	border: 0;\n	border-radius: 0;\n	outline: none;\n	background: var(--anwp-sheet-bg);\n	color: var(--anwp-sheet-ink);\n	font: inherit;\n	font-size: 16px;\n	line-height: normal;\n	box-shadow: 0 0 0 2px var(--anwp-sheet-accent), 0 3px 8px rgba(0, 0, 0, .16);\n}\n\n.anwp-sheet .anwp-sheet__native[hidden] {\n	display: none;\n}\n\n/* a handle's target reaches past the last row / column: don't let it grow the scroll area */\n.anwp-sheet.is-coarse .anwp-sheet__body {\n	overflow: clip;\n}\n\n/* range handles (board Tablet `touch-range`, `sh-handle`; T4): a 16px dot centred on the corner, a 44px target.\n   Above the sticky row numbers like the board, under the header. Only the handle stops the native pan. */\n.anwp-sheet__handle {\n	position: absolute;\n	z-index: 2;\n	width: 16px;\n	height: 16px;\n	margin-block-start: -8px;\n	margin-inline-start: -8px;\n	border: 2px solid var(--anwp-sheet-bg);\n	border-radius: 50%;\n	background: var(--anwp-sheet-accent);\n	box-shadow: 0 0 0 1px var(--anwp-sheet-accent);\n	touch-action: none;\n}\n\n.anwp-sheet__handle::before {\n	content: \"\";\n	position: absolute;\n	inset: -16px;\n}\n\n/* row form (board Phone `list`, `ph-card`; T7): the grid below `formBelow`, one card per non-blank row */\n.anwp-sheet__cardbar {\n	display: flex;\n	flex-wrap: wrap;\n	gap: 8px;\n	margin-block-end: 10px;\n}\n\n/* WP 7.1's secondary `.button` (measured, AnWP Admin), at the board's 44px; the demo has no WP styles */\n.anwp-sheet .anwp-sheet__btn {\n	display: inline-flex;\n	align-items: center;\n	gap: 4px;\n	min-height: 44px;\n	margin: 0;\n	padding: 0 14px;\n	border: 1px solid var(--anwp-sheet-accent);\n	border-radius: 2px;\n	background: transparent;\n	color: var(--anwp-sheet-accent);\n	font: inherit;\n	font-size: 14px;\n	font-weight: 500;\n	white-space: nowrap;\n	cursor: pointer;\n}\n\n.anwp-sheet .anwp-sheet__btn:hover {\n	border-color: var(--anwp-sheet-accent-ink);\n	background: rgba(56, 88, 233, .04);\n	color: var(--anwp-sheet-accent-ink);\n}\n\n.anwp-sheet .anwp-sheet__btn:active {\n	background: rgba(56, 88, 233, .08);\n}\n\n.anwp-sheet .anwp-sheet__btn:focus-visible {\n	outline: 1px solid transparent;\n	box-shadow: 0 0 0 1.5px var(--anwp-sheet-accent);\n}\n\n.anwp-sheet__hint {\n	margin-block-end: 6px;\n	color: var(--anwp-sheet-muted);\n	font-size: 13px;\n}\n\n.anwp-sheet__cardscroll {\n	overflow: auto;\n	overscroll-behavior: contain;\n}\n\n.anwp-sheet__cardlist {\n	position: relative;\n}\n\n/* 64px each; a card's top border sits on the one above's bottom border (board: margin-bottom -1px) */\n.anwp-sheet__item {\n	position: absolute;\n	inset-inline: 0;\n	height: 64px;\n}\n\n.anwp-sheet .anwp-sheet__card {\n	display: flex;\n	align-items: center;\n	gap: 10px;\n	width: 100%;\n	height: 64px;\n	margin: 0;\n	padding: 8px 12px;\n	border: 1px solid var(--anwp-sheet-frame);\n	border-radius: 0;\n	background: var(--anwp-sheet-bg);\n	color: #3c434a;\n	font: inherit;\n	font-size: 14px;\n	text-align: start;\n	cursor: pointer;\n	-webkit-tap-highlight-color: transparent;\n}\n\n.anwp-sheet .anwp-sheet__card.is-bad {\n	box-shadow: inset 0 0 0 1px #cc1818;\n}\n\n.anwp-sheet .anwp-sheet__card:focus-visible {\n	position: relative;\n	z-index: 1;\n	outline: none;\n	box-shadow: inset 0 0 0 2px var(--anwp-sheet-accent);\n}\n\n.anwp-sheet__cnum {\n	flex: none;\n	width: max(24px, var(--anwp-sheet-num, 0px));\n	color: var(--anwp-sheet-muted);\n	font-variant-numeric: tabular-nums;\n	text-align: end;\n}\n\n.anwp-sheet__cmain {\n	flex: 1 1 auto;\n	min-width: 0;\n}\n\n.anwp-sheet__cmain > strong,\n.anwp-sheet__cmain > span {\n	display: block;\n	overflow: hidden;\n	text-overflow: ellipsis;\n	white-space: nowrap;\n}\n\n.anwp-sheet__cmain > strong {\n	color: var(--anwp-sheet-ink);\n	font-size: 15px;\n}\n\n.anwp-sheet__cmain > span {\n	color: var(--anwp-sheet-muted);\n	font-size: 13px;\n}\n\n.anwp-sheet__cpend {\n	flex: none;\n	color: var(--anwp-sheet-muted);\n	font-size: 13px;\n}\n\n.anwp-sheet__chev {\n	flex: none;\n	color: var(--anwp-sheet-muted);\n}\n\n.anwp-sheet[dir=\"rtl\"] .anwp-sheet__chev,\n.anwp-sheet[dir=\"rtl\"] .anwp-sheet__farrow {\n	transform: scaleX(-1);\n}\n\n/* edit dialog (board PhoneEdit `ph-dlg`; T8): a modal <dialog>, the whole screen on a phone */\n.anwp-sheet .anwp-sheet__form {\n	inset: 0;\n	width: 100%;\n	max-width: 100%;\n	height: 100%;\n	max-height: 100%;\n	margin: 0;\n	padding: 0;\n	border: 0;\n	background: var(--anwp-sheet-bg);\n	color: #3c434a;\n	font-size: 14px;\n}\n\n.anwp-sheet .anwp-sheet__form[open] {\n	display: flex;\n	flex-direction: column;\n}\n\n.anwp-sheet__form::backdrop {\n	background: rgba(0, 0, 0, .35);\n}\n\n/* a narrow grid on a wide screen: a 600px column, not the whole window */\n@media (min-width: 640px) {\n	.anwp-sheet .anwp-sheet__form {\n		width: 600px;\n		height: auto;\n		max-height: calc(100% - 48px);\n		margin: auto;\n		border: 1px solid var(--anwp-sheet-frame);\n		box-shadow: 0 3px 12px rgba(0, 0, 0, .15);\n	}\n}\n\n.anwp-sheet__fhead {\n	display: flex;\n	flex: none;\n	align-items: center;\n	gap: 8px;\n	height: 56px;\n	padding-inline: 16px 4px;\n	border-block-end: 1px solid var(--anwp-sheet-line);\n}\n\n.anwp-sheet__fhead h2 {\n	margin: 0;\n	padding: 0;\n	color: var(--anwp-sheet-ink);\n	font-size: 18px;\n	font-weight: 600;\n	line-height: 1.3;\n	outline: none;\n}\n\n.anwp-sheet .anwp-sheet__fx {\n	display: inline-flex;\n	align-items: center;\n	justify-content: center;\n	width: 44px;\n	height: 44px;\n	margin: 0;\n	margin-inline-start: auto;\n	padding: 0;\n	border: 0;\n	border-radius: 2px;\n	background: transparent;\n	color: var(--anwp-sheet-ink);\n	cursor: pointer;\n}\n\n.anwp-sheet .anwp-sheet__fx:focus-visible {\n	outline: none;\n	box-shadow: inset 0 0 0 2px var(--anwp-sheet-accent);\n}\n\n.anwp-sheet__fbody {\n	flex: 1 1 auto;\n	min-height: 0;\n	padding: 12px 16px;\n	overflow: auto;\n	overscroll-behavior: contain;\n}\n\n.anwp-sheet__fres {\n	display: flex;\n	flex-wrap: wrap;\n	align-items: center;\n	gap: 8px;\n	margin-block-end: 14px;\n	padding: 8px 10px;\n	border: 1px solid var(--anwp-sheet-frame);\n	background: #f0f6fc;\n}\n\n.anwp-sheet__fres.is-bad { background: #fcf0f1; }\n.anwp-sheet__fres.is-warn { background: #fcf9e8; }\n.anwp-sheet__fres.is-ok { background: #edfaef; }\n.anwp-sheet__fres.is-neutral { background: #f6f7f7; }\n\n.anwp-sheet__fres a {\n	color: var(--anwp-sheet-accent);\n	text-decoration: underline;\n}\n\n/* two columns: number / duration / time fields share a line (board: Weight + Height), the rest span both */\n.anwp-sheet__fields {\n	display: grid;\n	grid-template-columns: 1fr 1fr;\n	column-gap: 12px;\n}\n\n.anwp-sheet__f {\n	grid-column: 1 / -1;\n	min-width: 0;\n	margin-block-end: 14px;\n}\n\n.anwp-sheet__f.is-half {\n	grid-column: auto;\n}\n\n.anwp-sheet__flabel {\n	display: flex;\n	align-items: center;\n	gap: 4px;\n	margin-block-end: 4px;\n	color: var(--anwp-sheet-ink);\n	font-size: 14px;\n	font-weight: 600;\n}\n\n.anwp-sheet__flabel .dashicons {\n	width: 16px;\n	height: 16px;\n	font-size: 16px;\n	color: var(--anwp-sheet-muted);\n}\n\n/* two classes: over WP admin's input[type=text] / select (0,1,1) and their :focus (0,2,1) */\n.anwp-sheet .anwp-sheet__fin {\n	display: block;\n	width: 100%;\n	max-width: none;\n	height: 44px;\n	min-height: 44px;\n	margin: 0;\n	padding: 0 12px;\n	border: 1px solid #949494;\n	border-radius: 2px;\n	background-color: var(--anwp-sheet-bg);\n	color: var(--anwp-sheet-ink);\n	font-family: inherit;\n	font-size: 16px;\n	/* one line, centred: WebKit doesn't centre a native date / time value in a taller box */\n	line-height: 42px;\n	box-shadow: none;\n}\n\n.anwp-sheet select.anwp-sheet__fin {\n	padding-inline-end: 32px;\n}\n\n.anwp-sheet textarea.anwp-sheet__fin {\n	height: auto;\n	min-height: 88px;\n	padding-block: 10px;\n	line-height: 1.4;\n	resize: vertical;\n}\n\n.anwp-sheet .anwp-sheet__fin:focus {\n	border-color: var(--anwp-sheet-accent);\n	outline: 1px solid transparent;\n	box-shadow: 0 0 0 1px var(--anwp-sheet-accent);\n}\n\n.anwp-sheet .anwp-sheet__fin.is-warn {\n	border-color: #8a5a00;\n	background-color: #fcf9e8;\n}\n\n.anwp-sheet .anwp-sheet__fin.is-bad {\n	border-color: #cc1818;\n	background-color: #fcf0f1;\n}\n\n.anwp-sheet .anwp-sheet__fin[readonly] {\n	border-color: var(--anwp-sheet-line);\n	background-color: var(--anwp-sheet-head);\n	color: #50575e;\n}\n\n.anwp-sheet__fcheck {\n	display: flex;\n	align-items: center;\n	gap: 10px;\n	min-height: 44px;\n	color: var(--anwp-sheet-ink);\n	font-size: 14px;\n	font-weight: 600;\n	cursor: pointer;\n}\n\n.anwp-sheet .anwp-sheet__fcheck input {\n	width: 20px;\n	height: 20px;\n	margin: 0;\n	accent-color: var(--anwp-sheet-accent);\n}\n\n/* the flag under a field (board `ph-err`) */\n.anwp-sheet__ferr {\n	display: flex;\n	gap: 4px;\n	margin-block-start: 4px;\n	font-size: 13px;\n	color: #614200;\n}\n\n.anwp-sheet__ferr.is-error { color: #8a2424; }\n.anwp-sheet__ferr.is-info { color: var(--anwp-sheet-muted); }\n\n.anwp-sheet__ferr .dashicons {\n	flex: none;\n	width: 16px;\n	height: 16px;\n	font-size: 16px;\n}\n\n.anwp-sheet__ffoot {\n	display: flex;\n	flex: none;\n	gap: 8px;\n	padding: 10px 16px;\n	border-block-start: 1px solid var(--anwp-sheet-line);\n	background: var(--anwp-sheet-bg);\n}\n\n.anwp-sheet .anwp-sheet__btn.is-primary {\n	margin-inline-start: auto;\n	border-color: var(--anwp-sheet-accent);\n	background: var(--anwp-sheet-accent);\n	color: #fff;\n}\n\n.anwp-sheet .anwp-sheet__btn.is-primary:hover {\n	border-color: var(--anwp-sheet-accent-ink);\n	background: var(--anwp-sheet-accent-ink);\n	color: #fff;\n}\n\n.anwp-sheet .anwp-sheet__btn[aria-disabled=\"true\"] {\n	border-color: var(--anwp-sheet-line);\n	background: var(--anwp-sheet-head);\n	color: #a7aaad;\n	cursor: default;\n}\n\n/* paste box (board PhonePaste `ph-cols` / `ph-ta`; T9): the edit dialog's frame */\n.anwp-sheet__pintro,\n.anwp-sheet__psum {\n	margin: 0;\n	font-size: 14px;\n}\n\n.anwp-sheet__psum {\n	margin-block-start: 10px;\n	color: var(--anwp-sheet-ink);\n}\n\n.anwp-sheet__pcols {\n	display: flex;\n	flex-wrap: wrap;\n	gap: 4px;\n	margin: 6px 0 12px;\n}\n\n.anwp-sheet__pcols span {\n	padding: 2px 6px;\n	border-radius: 2px;\n	background: #f0f0f1;\n	font-size: 12px;\n}\n\n/* two classes: over WP admin's textarea and textarea:focus (0,1,1) */\n.anwp-sheet .anwp-sheet__pbox {\n	display: block;\n	width: 100%;\n	height: 220px;\n	margin: 0;\n	padding: 10px 12px;\n	border: 1px solid #949494;\n	border-radius: 2px;\n	background: var(--anwp-sheet-bg);\n	color: var(--anwp-sheet-ink);\n	font: 14px/1.5 Consolas, Monaco, monospace;\n	white-space: pre;\n	overflow: auto;\n	resize: none;\n	box-shadow: none;\n}\n\n/* 16px on a phone: iOS zooms into a smaller field */\n.anwp-sheet.is-coarse .anwp-sheet__pbox {\n	font-size: 16px;\n}\n\n.anwp-sheet .anwp-sheet__pbox:focus {\n	border-color: var(--anwp-sheet-accent);\n	outline: 1px solid transparent;\n	box-shadow: 0 0 0 1px var(--anwp-sheet-accent);\n}\n\n/* help line (board \"Keyboard shortcuts\") */\n.anwp-sheet-help {\n	display: grid;\n	grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n	gap: 6px 24px;\n	font-size: 13px;\n	color: #3c434a;\n}\n\n.anwp-sheet-help__item {\n	display: flex;\n	flex-wrap: wrap;\n	align-items: center;\n	gap: 4px 6px;\n}\n\n.anwp-sheet-help kbd {\n	display: inline-block;\n	min-width: 18px;\n	padding: 0 5px;\n	border: 1px solid #c3c4c7;\n	border-bottom-width: 2px;\n	border-radius: 2px;\n	background: #fff;\n	color: #1e1e1e;\n	font: 12px/18px -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n	text-align: center;\n}\n/*$vite$:1*/";
	document.head.appendChild(__vite_style__);
	// \0rolldown/runtime.js
	var __defProp = Object.defineProperty;
	var __exportAll = (all, no_symbols) => {
		let target = {};
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
		if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
		return target;
	};
	// node_modules/@vue/runtime-core/node_modules/@vue/shared/dist/shared.esm-bundler.js
	/**
	* @vue/shared v3.5.33
	* (c) 2018-present Yuxi (Evan) You and Vue contributors
	* @license MIT
	**/
	// @__NO_SIDE_EFFECTS__
	function makeMap$1(str) {
		const map = /* @__PURE__ */ Object.create(null);
		for (const key of str.split(",")) map[key] = 1;
		return (val) => val in map;
	}
	var EMPTY_OBJ = {};
	var EMPTY_ARR = [];
	var NOOP = () => {};
	var NO = () => false;
	var isOn$1 = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
	var isModelListener$1 = (key) => key.startsWith("onUpdate:");
	var extend$2 = Object.assign;
	var remove = (arr, el) => {
		const i = arr.indexOf(el);
		if (i > -1) arr.splice(i, 1);
	};
	var hasOwnProperty$2 = Object.prototype.hasOwnProperty;
	var hasOwn = (val, key) => hasOwnProperty$2.call(val, key);
	var isArray$2 = Array.isArray;
	var isMap = (val) => toTypeString$1(val) === "[object Map]";
	var isSet$1 = (val) => toTypeString$1(val) === "[object Set]";
	var isDate$2 = (val) => toTypeString$1(val) === "[object Date]";
	var isFunction$3 = (val) => typeof val === "function";
	var isString$2 = (val) => typeof val === "string";
	var isSymbol$1 = (val) => typeof val === "symbol";
	var isObject$2 = (val) => val !== null && typeof val === "object";
	var isPromise = (val) => {
		return (isObject$2(val) || isFunction$3(val)) && isFunction$3(val.then) && isFunction$3(val.catch);
	};
	var objectToString$1 = Object.prototype.toString;
	var toTypeString$1 = (value) => objectToString$1.call(value);
	var toRawType = (value) => {
		return toTypeString$1(value).slice(8, -1);
	};
	var isPlainObject$2 = (val) => toTypeString$1(val) === "[object Object]";
	var isIntegerKey = (key) => isString$2(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
	var isReservedProp = /* @__PURE__ */ makeMap$1(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");
	var cacheStringFunction$1 = (fn) => {
		const cache = /* @__PURE__ */ Object.create(null);
		return ((str) => {
			return cache[str] || (cache[str] = fn(str));
		});
	};
	var camelizeRE$1 = /-\w/g;
	var camelize$1 = cacheStringFunction$1((str) => {
		return str.replace(camelizeRE$1, (c) => c.slice(1).toUpperCase());
	});
	var hyphenateRE$1 = /\B([A-Z])/g;
	var hyphenate$1 = cacheStringFunction$1((str) => str.replace(hyphenateRE$1, "-$1").toLowerCase());
	var capitalize$1 = cacheStringFunction$1((str) => {
		return str.charAt(0).toUpperCase() + str.slice(1);
	});
	var toHandlerKey$1 = cacheStringFunction$1((str) => {
		return str ? `on${capitalize$1(str)}` : ``;
	});
	var hasChanged = (value, oldValue) => !Object.is(value, oldValue);
	var invokeArrayFns$1 = (fns, ...arg) => {
		for (let i = 0; i < fns.length; i++) fns[i](...arg);
	};
	var def = (obj, key, value, writable = false) => {
		Object.defineProperty(obj, key, {
			configurable: true,
			enumerable: false,
			writable,
			value
		});
	};
	var looseToNumber$1 = (val) => {
		const n = parseFloat(val);
		return isNaN(n) ? val : n;
	};
	var _globalThis;
	var getGlobalThis = () => {
		return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
	};
	function normalizeStyle(value) {
		if (isArray$2(value)) {
			const res = {};
			for (let i = 0; i < value.length; i++) {
				const item = value[i];
				const normalized = isString$2(item) ? parseStringStyle(item) : normalizeStyle(item);
				if (normalized) for (const key in normalized) res[key] = normalized[key];
			}
			return res;
		} else if (isString$2(value) || isObject$2(value)) return value;
	}
	var listDelimiterRE = /;(?![^(]*\))/g;
	var propertyDelimiterRE = /:([^]+)/;
	var styleCommentRE = /\/\*[^]*?\*\//g;
	function parseStringStyle(cssText) {
		const ret = {};
		cssText.replace(styleCommentRE, "").split(listDelimiterRE).forEach((item) => {
			if (item) {
				const tmp = item.split(propertyDelimiterRE);
				tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
			}
		});
		return ret;
	}
	function normalizeClass(value) {
		let res = "";
		if (isString$2(value)) res = value;
		else if (isArray$2(value)) for (let i = 0; i < value.length; i++) {
			const normalized = normalizeClass(value[i]);
			if (normalized) res += normalized + " ";
		}
		else if (isObject$2(value)) {
			for (const name in value) if (value[name]) res += name + " ";
		}
		return res.trim();
	}
	function looseCompareArrays$1(a, b) {
		if (a.length !== b.length) return false;
		let equal = true;
		for (let i = 0; equal && i < a.length; i++) equal = looseEqual$1(a[i], b[i]);
		return equal;
	}
	function looseEqual$1(a, b) {
		if (a === b) return true;
		let aValidType = isDate$2(a);
		let bValidType = isDate$2(b);
		if (aValidType || bValidType) return aValidType && bValidType ? a.getTime() === b.getTime() : false;
		aValidType = isSymbol$1(a);
		bValidType = isSymbol$1(b);
		if (aValidType || bValidType) return a === b;
		aValidType = isArray$2(a);
		bValidType = isArray$2(b);
		if (aValidType || bValidType) return aValidType && bValidType ? looseCompareArrays$1(a, b) : false;
		aValidType = isObject$2(a);
		bValidType = isObject$2(b);
		if (aValidType || bValidType) {
			if (!aValidType || !bValidType) return false;
			if (Object.keys(a).length !== Object.keys(b).length) return false;
			for (const key in a) {
				const aHasKey = a.hasOwnProperty(key);
				const bHasKey = b.hasOwnProperty(key);
				if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual$1(a[key], b[key])) return false;
			}
		}
		return String(a) === String(b);
	}
	var isRef$1 = (val) => {
		return !!(val && val["__v_isRef"] === true);
	};
	var toDisplayString = (val) => {
		return isString$2(val) ? val : val == null ? "" : isArray$2(val) || isObject$2(val) && (val.toString === objectToString$1 || !isFunction$3(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
	};
	var replacer = (_key, val) => {
		if (isRef$1(val)) return replacer(_key, val.value);
		else if (isMap(val)) return { [`Map(${val.size})`]: [...val.entries()].reduce((entries, [key, val2], i) => {
			entries[stringifySymbol(key, i) + " =>"] = val2;
			return entries;
		}, {}) };
		else if (isSet$1(val)) return { [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v)) };
		else if (isSymbol$1(val)) return stringifySymbol(val);
		else if (isObject$2(val) && !isArray$2(val) && !isPlainObject$2(val)) return String(val);
		return val;
	};
	var stringifySymbol = (v, i = "") => {
		var _a;
		return isSymbol$1(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v;
	};
	// node_modules/@vue/runtime-core/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
	/**
	* @vue/reactivity v3.5.33
	* (c) 2018-present Yuxi (Evan) You and Vue contributors
	* @license MIT
	**/
	var activeEffectScope;
	var EffectScope = class {
		constructor(detached = false) {
			this.detached = detached;
			/**
			* @internal
			*/
			this._active = true;
			/**
			* @internal track `on` calls, allow `on` call multiple times
			*/
			this._on = 0;
			/**
			* @internal
			*/
			this.effects = [];
			/**
			* @internal
			*/
			this.cleanups = [];
			this._isPaused = false;
			this.__v_skip = true;
			this.parent = activeEffectScope;
			if (!detached && activeEffectScope) this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(this) - 1;
		}
		get active() {
			return this._active;
		}
		pause() {
			if (this._active) {
				this._isPaused = true;
				let i, l;
				if (this.scopes) for (i = 0, l = this.scopes.length; i < l; i++) this.scopes[i].pause();
				for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].pause();
			}
		}
		/**
		* Resumes the effect scope, including all child scopes and effects.
		*/
		resume() {
			if (this._active) {
				if (this._isPaused) {
					this._isPaused = false;
					let i, l;
					if (this.scopes) for (i = 0, l = this.scopes.length; i < l; i++) this.scopes[i].resume();
					for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].resume();
				}
			}
		}
		run(fn) {
			if (this._active) {
				const currentEffectScope = activeEffectScope;
				try {
					activeEffectScope = this;
					return fn();
				} finally {
					activeEffectScope = currentEffectScope;
				}
			}
		}
		/**
		* This should only be called on non-detached scopes
		* @internal
		*/
		on() {
			if (++this._on === 1) {
				this.prevScope = activeEffectScope;
				activeEffectScope = this;
			}
		}
		/**
		* This should only be called on non-detached scopes
		* @internal
		*/
		off() {
			if (this._on > 0 && --this._on === 0) {
				if (activeEffectScope === this) activeEffectScope = this.prevScope;
				else {
					let current = activeEffectScope;
					while (current) {
						if (current.prevScope === this) {
							current.prevScope = this.prevScope;
							break;
						}
						current = current.prevScope;
					}
				}
				this.prevScope = void 0;
			}
		}
		stop(fromParent) {
			if (this._active) {
				this._active = false;
				let i, l;
				for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].stop();
				this.effects.length = 0;
				for (i = 0, l = this.cleanups.length; i < l; i++) this.cleanups[i]();
				this.cleanups.length = 0;
				if (this.scopes) {
					for (i = 0, l = this.scopes.length; i < l; i++) this.scopes[i].stop(true);
					this.scopes.length = 0;
				}
				if (!this.detached && this.parent && !fromParent) {
					const last = this.parent.scopes.pop();
					if (last && last !== this) {
						this.parent.scopes[this.index] = last;
						last.index = this.index;
					}
				}
				this.parent = void 0;
			}
		}
	};
	function effectScope(detached) {
		return new EffectScope(detached);
	}
	function getCurrentScope() {
		return activeEffectScope;
	}
	function onScopeDispose(fn, failSilently = false) {
		if (activeEffectScope) activeEffectScope.cleanups.push(fn);
	}
	var activeSub;
	var pausedQueueEffects = /* @__PURE__ */ new WeakSet();
	var ReactiveEffect = class {
		constructor(fn) {
			this.fn = fn;
			/**
			* @internal
			*/
			this.deps = void 0;
			/**
			* @internal
			*/
			this.depsTail = void 0;
			/**
			* @internal
			*/
			this.flags = 5;
			/**
			* @internal
			*/
			this.next = void 0;
			/**
			* @internal
			*/
			this.cleanup = void 0;
			this.scheduler = void 0;
			if (activeEffectScope && activeEffectScope.active) activeEffectScope.effects.push(this);
		}
		pause() {
			this.flags |= 64;
		}
		resume() {
			if (this.flags & 64) {
				this.flags &= -65;
				if (pausedQueueEffects.has(this)) {
					pausedQueueEffects.delete(this);
					this.trigger();
				}
			}
		}
		/**
		* @internal
		*/
		notify() {
			if (this.flags & 2 && !(this.flags & 32)) return;
			if (!(this.flags & 8)) batch(this);
		}
		run() {
			if (!(this.flags & 1)) return this.fn();
			this.flags |= 2;
			cleanupEffect(this);
			prepareDeps(this);
			const prevEffect = activeSub;
			const prevShouldTrack = shouldTrack;
			activeSub = this;
			shouldTrack = true;
			try {
				return this.fn();
			} finally {
				cleanupDeps(this);
				activeSub = prevEffect;
				shouldTrack = prevShouldTrack;
				this.flags &= -3;
			}
		}
		stop() {
			if (this.flags & 1) {
				for (let link = this.deps; link; link = link.nextDep) removeSub(link);
				this.deps = this.depsTail = void 0;
				cleanupEffect(this);
				this.onStop && this.onStop();
				this.flags &= -2;
			}
		}
		trigger() {
			if (this.flags & 64) pausedQueueEffects.add(this);
			else if (this.scheduler) this.scheduler();
			else this.runIfDirty();
		}
		/**
		* @internal
		*/
		runIfDirty() {
			if (isDirty(this)) this.run();
		}
		get dirty() {
			return isDirty(this);
		}
	};
	var batchDepth = 0;
	var batchedSub;
	var batchedComputed;
	function batch(sub, isComputed = false) {
		sub.flags |= 8;
		if (isComputed) {
			sub.next = batchedComputed;
			batchedComputed = sub;
			return;
		}
		sub.next = batchedSub;
		batchedSub = sub;
	}
	function startBatch() {
		batchDepth++;
	}
	function endBatch() {
		if (--batchDepth > 0) return;
		if (batchedComputed) {
			let e = batchedComputed;
			batchedComputed = void 0;
			while (e) {
				const next = e.next;
				e.next = void 0;
				e.flags &= -9;
				e = next;
			}
		}
		let error;
		while (batchedSub) {
			let e = batchedSub;
			batchedSub = void 0;
			while (e) {
				const next = e.next;
				e.next = void 0;
				e.flags &= -9;
				if (e.flags & 1) try {
					e.trigger();
				} catch (err) {
					if (!error) error = err;
				}
				e = next;
			}
		}
		if (error) throw error;
	}
	function prepareDeps(sub) {
		for (let link = sub.deps; link; link = link.nextDep) {
			link.version = -1;
			link.prevActiveLink = link.dep.activeLink;
			link.dep.activeLink = link;
		}
	}
	function cleanupDeps(sub) {
		let head;
		let tail = sub.depsTail;
		let link = tail;
		while (link) {
			const prev = link.prevDep;
			if (link.version === -1) {
				if (link === tail) tail = prev;
				removeSub(link);
				removeDep(link);
			} else head = link;
			link.dep.activeLink = link.prevActiveLink;
			link.prevActiveLink = void 0;
			link = prev;
		}
		sub.deps = head;
		sub.depsTail = tail;
	}
	function isDirty(sub) {
		for (let link = sub.deps; link; link = link.nextDep) if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) return true;
		if (sub._dirty) return true;
		return false;
	}
	function refreshComputed(computed) {
		if (computed.flags & 4 && !(computed.flags & 16)) return;
		computed.flags &= -17;
		if (computed.globalVersion === globalVersion) return;
		computed.globalVersion = globalVersion;
		if (!computed.isSSR && computed.flags & 128 && (!computed.deps && !computed._dirty || !isDirty(computed))) return;
		computed.flags |= 2;
		const dep = computed.dep;
		const prevSub = activeSub;
		const prevShouldTrack = shouldTrack;
		activeSub = computed;
		shouldTrack = true;
		try {
			prepareDeps(computed);
			const value = computed.fn(computed._value);
			if (dep.version === 0 || hasChanged(value, computed._value)) {
				computed.flags |= 128;
				computed._value = value;
				dep.version++;
			}
		} catch (err) {
			dep.version++;
			throw err;
		} finally {
			activeSub = prevSub;
			shouldTrack = prevShouldTrack;
			cleanupDeps(computed);
			computed.flags &= -3;
		}
	}
	function removeSub(link, soft = false) {
		const { dep, prevSub, nextSub } = link;
		if (prevSub) {
			prevSub.nextSub = nextSub;
			link.prevSub = void 0;
		}
		if (nextSub) {
			nextSub.prevSub = prevSub;
			link.nextSub = void 0;
		}
		if (dep.subs === link) {
			dep.subs = prevSub;
			if (!prevSub && dep.computed) {
				dep.computed.flags &= -5;
				for (let l = dep.computed.deps; l; l = l.nextDep) removeSub(l, true);
			}
		}
		if (!soft && !--dep.sc && dep.map) dep.map.delete(dep.key);
	}
	function removeDep(link) {
		const { prevDep, nextDep } = link;
		if (prevDep) {
			prevDep.nextDep = nextDep;
			link.prevDep = void 0;
		}
		if (nextDep) {
			nextDep.prevDep = prevDep;
			link.nextDep = void 0;
		}
	}
	var shouldTrack = true;
	var trackStack = [];
	function pauseTracking() {
		trackStack.push(shouldTrack);
		shouldTrack = false;
	}
	function resetTracking() {
		const last = trackStack.pop();
		shouldTrack = last === void 0 ? true : last;
	}
	function cleanupEffect(e) {
		const { cleanup } = e;
		e.cleanup = void 0;
		if (cleanup) {
			const prevSub = activeSub;
			activeSub = void 0;
			try {
				cleanup();
			} finally {
				activeSub = prevSub;
			}
		}
	}
	var globalVersion = 0;
	var Link = class {
		constructor(sub, dep) {
			this.sub = sub;
			this.dep = dep;
			this.version = dep.version;
			this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
		}
	};
	var Dep = class {
		constructor(computed) {
			this.computed = computed;
			this.version = 0;
			/**
			* Link between this dep and the current active effect
			*/
			this.activeLink = void 0;
			/**
			* Doubly linked list representing the subscribing effects (tail)
			*/
			this.subs = void 0;
			/**
			* For object property deps cleanup
			*/
			this.map = void 0;
			this.key = void 0;
			/**
			* Subscriber counter
			*/
			this.sc = 0;
			/**
			* @internal
			*/
			this.__v_skip = true;
		}
		track(debugInfo) {
			if (!activeSub || !shouldTrack || activeSub === this.computed) return;
			let link = this.activeLink;
			if (link === void 0 || link.sub !== activeSub) {
				link = this.activeLink = new Link(activeSub, this);
				if (!activeSub.deps) activeSub.deps = activeSub.depsTail = link;
				else {
					link.prevDep = activeSub.depsTail;
					activeSub.depsTail.nextDep = link;
					activeSub.depsTail = link;
				}
				addSub(link);
			} else if (link.version === -1) {
				link.version = this.version;
				if (link.nextDep) {
					const next = link.nextDep;
					next.prevDep = link.prevDep;
					if (link.prevDep) link.prevDep.nextDep = next;
					link.prevDep = activeSub.depsTail;
					link.nextDep = void 0;
					activeSub.depsTail.nextDep = link;
					activeSub.depsTail = link;
					if (activeSub.deps === link) activeSub.deps = next;
				}
			}
			return link;
		}
		trigger(debugInfo) {
			this.version++;
			globalVersion++;
			this.notify(debugInfo);
		}
		notify(debugInfo) {
			startBatch();
			try {
				for (let link = this.subs; link; link = link.prevSub) if (link.sub.notify()) link.sub.dep.notify();
			} finally {
				endBatch();
			}
		}
	};
	function addSub(link) {
		link.dep.sc++;
		if (link.sub.flags & 4) {
			const computed = link.dep.computed;
			if (computed && !link.dep.subs) {
				computed.flags |= 20;
				for (let l = computed.deps; l; l = l.nextDep) addSub(l);
			}
			const currentTail = link.dep.subs;
			if (currentTail !== link) {
				link.prevSub = currentTail;
				if (currentTail) currentTail.nextSub = link;
			}
			link.dep.subs = link;
		}
	}
	var targetMap = /* @__PURE__ */ new WeakMap();
	var ITERATE_KEY = /* @__PURE__ */ Symbol("");
	var MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol("");
	var ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol("");
	function track(target, type, key) {
		if (shouldTrack && activeSub) {
			let depsMap = targetMap.get(target);
			if (!depsMap) targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
			let dep = depsMap.get(key);
			if (!dep) {
				depsMap.set(key, dep = new Dep());
				dep.map = depsMap;
				dep.key = key;
			}
			dep.track();
		}
	}
	function trigger(target, type, key, newValue, oldValue, oldTarget) {
		const depsMap = targetMap.get(target);
		if (!depsMap) {
			globalVersion++;
			return;
		}
		const run = (dep) => {
			if (dep) dep.trigger();
		};
		startBatch();
		if (type === "clear") depsMap.forEach(run);
		else {
			const targetIsArray = isArray$2(target);
			const isArrayIndex = targetIsArray && isIntegerKey(key);
			if (targetIsArray && key === "length") {
				const newLength = Number(newValue);
				depsMap.forEach((dep, key2) => {
					if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol$1(key2) && key2 >= newLength) run(dep);
				});
			} else {
				if (key !== void 0 || depsMap.has(void 0)) run(depsMap.get(key));
				if (isArrayIndex) run(depsMap.get(ARRAY_ITERATE_KEY));
				switch (type) {
					case "add":
						if (!targetIsArray) {
							run(depsMap.get(ITERATE_KEY));
							if (isMap(target)) run(depsMap.get(MAP_KEY_ITERATE_KEY));
						} else if (isArrayIndex) run(depsMap.get("length"));
						break;
					case "delete":
						if (!targetIsArray) {
							run(depsMap.get(ITERATE_KEY));
							if (isMap(target)) run(depsMap.get(MAP_KEY_ITERATE_KEY));
						}
						break;
					case "set": if (isMap(target)) run(depsMap.get(ITERATE_KEY));
				}
			}
		}
		endBatch();
	}
	function getDepFromReactive(object, key) {
		const depMap = targetMap.get(object);
		return depMap && depMap.get(key);
	}
	function reactiveReadArray(array) {
		const raw = /* @__PURE__ */ toRaw(array);
		if (raw === array) return raw;
		track(raw, "iterate", ARRAY_ITERATE_KEY);
		return /* @__PURE__ */ isShallow(array) ? raw : raw.map(toReactive);
	}
	function shallowReadArray(arr) {
		track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
		return arr;
	}
	function toWrapped(target, item) {
		if (/* @__PURE__ */ isReadonly(target)) return /* @__PURE__ */ isReactive(target) ? toReadonly(toReactive(item)) : toReadonly(item);
		return toReactive(item);
	}
	var arrayInstrumentations = {
		__proto__: null,
		[Symbol.iterator]() {
			return iterator$1(this, Symbol.iterator, (item) => toWrapped(this, item));
		},
		concat(...args) {
			return reactiveReadArray(this).concat(...args.map((x) => isArray$2(x) ? reactiveReadArray(x) : x));
		},
		entries() {
			return iterator$1(this, "entries", (value) => {
				value[1] = toWrapped(this, value[1]);
				return value;
			});
		},
		every(fn, thisArg) {
			return apply(this, "every", fn, thisArg, void 0, arguments);
		},
		filter(fn, thisArg) {
			return apply(this, "filter", fn, thisArg, (v) => v.map((item) => toWrapped(this, item)), arguments);
		},
		find(fn, thisArg) {
			return apply(this, "find", fn, thisArg, (item) => toWrapped(this, item), arguments);
		},
		findIndex(fn, thisArg) {
			return apply(this, "findIndex", fn, thisArg, void 0, arguments);
		},
		findLast(fn, thisArg) {
			return apply(this, "findLast", fn, thisArg, (item) => toWrapped(this, item), arguments);
		},
		findLastIndex(fn, thisArg) {
			return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
		},
		forEach(fn, thisArg) {
			return apply(this, "forEach", fn, thisArg, void 0, arguments);
		},
		includes(...args) {
			return searchProxy(this, "includes", args);
		},
		indexOf(...args) {
			return searchProxy(this, "indexOf", args);
		},
		join(separator) {
			return reactiveReadArray(this).join(separator);
		},
		lastIndexOf(...args) {
			return searchProxy(this, "lastIndexOf", args);
		},
		map(fn, thisArg) {
			return apply(this, "map", fn, thisArg, void 0, arguments);
		},
		pop() {
			return noTracking(this, "pop");
		},
		push(...args) {
			return noTracking(this, "push", args);
		},
		reduce(fn, ...args) {
			return reduce(this, "reduce", fn, args);
		},
		reduceRight(fn, ...args) {
			return reduce(this, "reduceRight", fn, args);
		},
		shift() {
			return noTracking(this, "shift");
		},
		some(fn, thisArg) {
			return apply(this, "some", fn, thisArg, void 0, arguments);
		},
		splice(...args) {
			return noTracking(this, "splice", args);
		},
		toReversed() {
			return reactiveReadArray(this).toReversed();
		},
		toSorted(comparer) {
			return reactiveReadArray(this).toSorted(comparer);
		},
		toSpliced(...args) {
			return reactiveReadArray(this).toSpliced(...args);
		},
		unshift(...args) {
			return noTracking(this, "unshift", args);
		},
		values() {
			return iterator$1(this, "values", (item) => toWrapped(this, item));
		}
	};
	function iterator$1(self, method, wrapValue) {
		const arr = shallowReadArray(self);
		const iter = arr[method]();
		if (arr !== self && !/* @__PURE__ */ isShallow(self)) {
			iter._next = iter.next;
			iter.next = () => {
				const result = iter._next();
				if (!result.done) result.value = wrapValue(result.value);
				return result;
			};
		}
		return iter;
	}
	var arrayProto = Array.prototype;
	function apply(self, method, fn, thisArg, wrappedRetFn, args) {
		const arr = shallowReadArray(self);
		const needsWrap = arr !== self && !/* @__PURE__ */ isShallow(self);
		const methodFn = arr[method];
		if (methodFn !== arrayProto[method]) {
			const result2 = methodFn.apply(self, args);
			return needsWrap ? toReactive(result2) : result2;
		}
		let wrappedFn = fn;
		if (arr !== self) {
			if (needsWrap) wrappedFn = function(item, index) {
				return fn.call(this, toWrapped(self, item), index, self);
			};
			else if (fn.length > 2) wrappedFn = function(item, index) {
				return fn.call(this, item, index, self);
			};
		}
		const result = methodFn.call(arr, wrappedFn, thisArg);
		return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
	}
	function reduce(self, method, fn, args) {
		const arr = shallowReadArray(self);
		const needsWrap = arr !== self && !/* @__PURE__ */ isShallow(self);
		let wrappedFn = fn;
		let wrapInitialAccumulator = false;
		if (arr !== self) {
			if (needsWrap) {
				wrapInitialAccumulator = args.length === 0;
				wrappedFn = function(acc, item, index) {
					if (wrapInitialAccumulator) {
						wrapInitialAccumulator = false;
						acc = toWrapped(self, acc);
					}
					return fn.call(this, acc, toWrapped(self, item), index, self);
				};
			} else if (fn.length > 3) wrappedFn = function(acc, item, index) {
				return fn.call(this, acc, item, index, self);
			};
		}
		const result = arr[method](wrappedFn, ...args);
		return wrapInitialAccumulator ? toWrapped(self, result) : result;
	}
	function searchProxy(self, method, args) {
		const arr = /* @__PURE__ */ toRaw(self);
		track(arr, "iterate", ARRAY_ITERATE_KEY);
		const res = arr[method](...args);
		if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
			args[0] = /* @__PURE__ */ toRaw(args[0]);
			return arr[method](...args);
		}
		return res;
	}
	function noTracking(self, method, args = []) {
		pauseTracking();
		startBatch();
		const res = (/* @__PURE__ */ toRaw(self))[method].apply(self, args);
		endBatch();
		resetTracking();
		return res;
	}
	var isNonTrackableKeys = /* @__PURE__ */ makeMap$1(`__proto__,__v_isRef,__isVue`);
	var builtInSymbols = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol$1));
	function hasOwnProperty$1(key) {
		if (!isSymbol$1(key)) key = String(key);
		const obj = /* @__PURE__ */ toRaw(this);
		track(obj, "has", key);
		return obj.hasOwnProperty(key);
	}
	var BaseReactiveHandler = class {
		constructor(_isReadonly = false, _isShallow = false) {
			this._isReadonly = _isReadonly;
			this._isShallow = _isShallow;
		}
		get(target, key, receiver) {
			if (key === "__v_skip") return target["__v_skip"];
			const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
			if (key === "__v_isReactive") return !isReadonly2;
			else if (key === "__v_isReadonly") return isReadonly2;
			else if (key === "__v_isShallow") return isShallow2;
			else if (key === "__v_raw") {
				if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) return target;
				return;
			}
			const targetIsArray = isArray$2(target);
			if (!isReadonly2) {
				let fn;
				if (targetIsArray && (fn = arrayInstrumentations[key])) return fn;
				if (key === "hasOwnProperty") return hasOwnProperty$1;
			}
			const res = Reflect.get(target, key, /* @__PURE__ */ isRef(target) ? target : receiver);
			if (isSymbol$1(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) return res;
			if (!isReadonly2) track(target, "get", key);
			if (isShallow2) return res;
			if (/* @__PURE__ */ isRef(res)) {
				const value = targetIsArray && isIntegerKey(key) ? res : res.value;
				return isReadonly2 && isObject$2(value) ? /* @__PURE__ */ readonly(value) : value;
			}
			if (isObject$2(res)) return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
			return res;
		}
	};
	var MutableReactiveHandler = class extends BaseReactiveHandler {
		constructor(isShallow2 = false) {
			super(false, isShallow2);
		}
		set(target, key, value, receiver) {
			let oldValue = target[key];
			const isArrayWithIntegerKey = isArray$2(target) && isIntegerKey(key);
			if (!this._isShallow) {
				const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
				if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
					oldValue = /* @__PURE__ */ toRaw(oldValue);
					value = /* @__PURE__ */ toRaw(value);
				}
				if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
					if (isOldValueReadonly) return true;
					else {
						oldValue.value = value;
						return true;
					}
				}
			}
			const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
			const result = Reflect.set(target, key, value, /* @__PURE__ */ isRef(target) ? target : receiver);
			if (target === /* @__PURE__ */ toRaw(receiver)) {
				if (!hadKey) trigger(target, "add", key, value);
				else if (hasChanged(value, oldValue)) trigger(target, "set", key, value, oldValue);
			}
			return result;
		}
		deleteProperty(target, key) {
			const hadKey = hasOwn(target, key);
			const oldValue = target[key];
			const result = Reflect.deleteProperty(target, key);
			if (result && hadKey) trigger(target, "delete", key, void 0, oldValue);
			return result;
		}
		has(target, key) {
			const result = Reflect.has(target, key);
			if (!isSymbol$1(key) || !builtInSymbols.has(key)) track(target, "has", key);
			return result;
		}
		ownKeys(target) {
			track(target, "iterate", isArray$2(target) ? "length" : ITERATE_KEY);
			return Reflect.ownKeys(target);
		}
	};
	var ReadonlyReactiveHandler = class extends BaseReactiveHandler {
		constructor(isShallow2 = false) {
			super(true, isShallow2);
		}
		set(target, key) {
			return true;
		}
		deleteProperty(target, key) {
			return true;
		}
	};
	var mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
	var readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
	var shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
	var toShallow = (value) => value;
	var getProto = (v) => Reflect.getPrototypeOf(v);
	function createIterableMethod(method, isReadonly2, isShallow2) {
		return function(...args) {
			const target = this["__v_raw"];
			const rawTarget = /* @__PURE__ */ toRaw(target);
			const targetIsMap = isMap(rawTarget);
			const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
			const isKeyOnly = method === "keys" && targetIsMap;
			const innerIterator = target[method](...args);
			const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
			!isReadonly2 && track(rawTarget, "iterate", isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY);
			return extend$2(Object.create(innerIterator), { next() {
				const { value, done } = innerIterator.next();
				return done ? {
					value,
					done
				} : {
					value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
					done
				};
			} });
		};
	}
	function createReadonlyMethod(type) {
		return function(...args) {
			return type === "delete" ? false : type === "clear" ? void 0 : this;
		};
	}
	function createInstrumentations(readonly, shallow) {
		const instrumentations = {
			get(key) {
				const target = this["__v_raw"];
				const rawTarget = /* @__PURE__ */ toRaw(target);
				const rawKey = /* @__PURE__ */ toRaw(key);
				if (!readonly) {
					if (hasChanged(key, rawKey)) track(rawTarget, "get", key);
					track(rawTarget, "get", rawKey);
				}
				const { has } = getProto(rawTarget);
				const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
				if (has.call(rawTarget, key)) return wrap(target.get(key));
				else if (has.call(rawTarget, rawKey)) return wrap(target.get(rawKey));
				else if (target !== rawTarget) target.get(key);
			},
			get size() {
				const target = this["__v_raw"];
				!readonly && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
				return target.size;
			},
			has(key) {
				const target = this["__v_raw"];
				const rawTarget = /* @__PURE__ */ toRaw(target);
				const rawKey = /* @__PURE__ */ toRaw(key);
				if (!readonly) {
					if (hasChanged(key, rawKey)) track(rawTarget, "has", key);
					track(rawTarget, "has", rawKey);
				}
				return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
			},
			forEach(callback, thisArg) {
				const observed = this;
				const target = observed["__v_raw"];
				const rawTarget = /* @__PURE__ */ toRaw(target);
				const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
				!readonly && track(rawTarget, "iterate", ITERATE_KEY);
				return target.forEach((value, key) => {
					return callback.call(thisArg, wrap(value), wrap(key), observed);
				});
			}
		};
		extend$2(instrumentations, readonly ? {
			add: createReadonlyMethod("add"),
			set: createReadonlyMethod("set"),
			delete: createReadonlyMethod("delete"),
			clear: createReadonlyMethod("clear")
		} : {
			add(value) {
				const target = /* @__PURE__ */ toRaw(this);
				const proto = getProto(target);
				const rawValue = /* @__PURE__ */ toRaw(value);
				const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
				if (!(proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue))) {
					target.add(valueToAdd);
					trigger(target, "add", valueToAdd, valueToAdd);
				}
				return this;
			},
			set(key, value) {
				if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) value = /* @__PURE__ */ toRaw(value);
				const target = /* @__PURE__ */ toRaw(this);
				const { has, get } = getProto(target);
				let hadKey = has.call(target, key);
				if (!hadKey) {
					key = /* @__PURE__ */ toRaw(key);
					hadKey = has.call(target, key);
				}
				const oldValue = get.call(target, key);
				target.set(key, value);
				if (!hadKey) trigger(target, "add", key, value);
				else if (hasChanged(value, oldValue)) trigger(target, "set", key, value, oldValue);
				return this;
			},
			delete(key) {
				const target = /* @__PURE__ */ toRaw(this);
				const { has, get } = getProto(target);
				let hadKey = has.call(target, key);
				if (!hadKey) {
					key = /* @__PURE__ */ toRaw(key);
					hadKey = has.call(target, key);
				}
				const oldValue = get ? get.call(target, key) : void 0;
				const result = target.delete(key);
				if (hadKey) trigger(target, "delete", key, void 0, oldValue);
				return result;
			},
			clear() {
				const target = /* @__PURE__ */ toRaw(this);
				const hadItems = target.size !== 0;
				const oldTarget = void 0;
				const result = target.clear();
				if (hadItems) trigger(target, "clear", void 0, void 0, oldTarget);
				return result;
			}
		});
		[
			"keys",
			"values",
			"entries",
			Symbol.iterator
		].forEach((method) => {
			instrumentations[method] = createIterableMethod(method, readonly, shallow);
		});
		return instrumentations;
	}
	function createInstrumentationGetter(isReadonly2, shallow) {
		const instrumentations = createInstrumentations(isReadonly2, shallow);
		return (target, key, receiver) => {
			if (key === "__v_isReactive") return !isReadonly2;
			else if (key === "__v_isReadonly") return isReadonly2;
			else if (key === "__v_raw") return target;
			return Reflect.get(hasOwn(instrumentations, key) && key in target ? instrumentations : target, key, receiver);
		};
	}
	var mutableCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(false, false) };
	var shallowCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(false, true) };
	var readonlyCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(true, false) };
	var reactiveMap = /* @__PURE__ */ new WeakMap();
	var shallowReactiveMap = /* @__PURE__ */ new WeakMap();
	var readonlyMap = /* @__PURE__ */ new WeakMap();
	var shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
	function targetTypeMap(rawType) {
		switch (rawType) {
			case "Object":
			case "Array": return 1;
			case "Map":
			case "Set":
			case "WeakMap":
			case "WeakSet": return 2;
			default: return 0;
		}
	}
	function getTargetType(value) {
		return value["__v_skip"] || !Object.isExtensible(value) ? 0 : targetTypeMap(toRawType(value));
	}
	// @__NO_SIDE_EFFECTS__
	function reactive(target) {
		if (/* @__PURE__ */ isReadonly(target)) return target;
		return createReactiveObject(target, false, mutableHandlers, mutableCollectionHandlers, reactiveMap);
	}
	// @__NO_SIDE_EFFECTS__
	function shallowReactive(target) {
		return createReactiveObject(target, false, shallowReactiveHandlers, shallowCollectionHandlers, shallowReactiveMap);
	}
	// @__NO_SIDE_EFFECTS__
	function readonly(target) {
		return createReactiveObject(target, true, readonlyHandlers, readonlyCollectionHandlers, readonlyMap);
	}
	function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
		if (!isObject$2(target)) return target;
		if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) return target;
		const targetType = getTargetType(target);
		if (targetType === 0) return target;
		const existingProxy = proxyMap.get(target);
		if (existingProxy) return existingProxy;
		const proxy = new Proxy(target, targetType === 2 ? collectionHandlers : baseHandlers);
		proxyMap.set(target, proxy);
		return proxy;
	}
	// @__NO_SIDE_EFFECTS__
	function isReactive(value) {
		if (/* @__PURE__ */ isReadonly(value)) return /* @__PURE__ */ isReactive(value["__v_raw"]);
		return !!(value && value["__v_isReactive"]);
	}
	// @__NO_SIDE_EFFECTS__
	function isReadonly(value) {
		return !!(value && value["__v_isReadonly"]);
	}
	// @__NO_SIDE_EFFECTS__
	function isShallow(value) {
		return !!(value && value["__v_isShallow"]);
	}
	// @__NO_SIDE_EFFECTS__
	function isProxy(value) {
		return value ? !!value["__v_raw"] : false;
	}
	// @__NO_SIDE_EFFECTS__
	function toRaw(observed) {
		const raw = observed && observed["__v_raw"];
		return raw ? /* @__PURE__ */ toRaw(raw) : observed;
	}
	function markRaw(value) {
		if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) def(value, "__v_skip", true);
		return value;
	}
	var toReactive = (value) => isObject$2(value) ? /* @__PURE__ */ reactive(value) : value;
	var toReadonly = (value) => isObject$2(value) ? /* @__PURE__ */ readonly(value) : value;
	// @__NO_SIDE_EFFECTS__
	function isRef(r) {
		return r ? r["__v_isRef"] === true : false;
	}
	// @__NO_SIDE_EFFECTS__
	function ref(value) {
		return createRef(value, false);
	}
	// @__NO_SIDE_EFFECTS__
	function shallowRef(value) {
		return createRef(value, true);
	}
	function createRef(rawValue, shallow) {
		if (/* @__PURE__ */ isRef(rawValue)) return rawValue;
		return new RefImpl(rawValue, shallow);
	}
	var RefImpl = class {
		constructor(value, isShallow2) {
			this.dep = new Dep();
			this["__v_isRef"] = true;
			this["__v_isShallow"] = false;
			this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
			this._value = isShallow2 ? value : toReactive(value);
			this["__v_isShallow"] = isShallow2;
		}
		get value() {
			this.dep.track();
			return this._value;
		}
		set value(newValue) {
			const oldValue = this._rawValue;
			const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
			newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
			if (hasChanged(newValue, oldValue)) {
				this._rawValue = newValue;
				this._value = useDirectValue ? newValue : toReactive(newValue);
				this.dep.trigger();
			}
		}
	};
	function unref(ref2) {
		return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
	}
	var shallowUnwrapHandlers = {
		get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
		set: (target, key, value, receiver) => {
			const oldValue = target[key];
			if (/* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
				oldValue.value = value;
				return true;
			} else return Reflect.set(target, key, value, receiver);
		}
	};
	function proxyRefs(objectWithRefs) {
		return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
	}
	// @__NO_SIDE_EFFECTS__
	function toRefs(object) {
		const ret = isArray$2(object) ? new Array(object.length) : {};
		for (const key in object) ret[key] = propertyToRef(object, key);
		return ret;
	}
	var ObjectRefImpl = class {
		constructor(_object, key, _defaultValue) {
			this._object = _object;
			this._defaultValue = _defaultValue;
			this["__v_isRef"] = true;
			this._value = void 0;
			this._key = isSymbol$1(key) ? key : String(key);
			this._raw = /* @__PURE__ */ toRaw(_object);
			let shallow = true;
			let obj = _object;
			if (!isArray$2(_object) || isSymbol$1(this._key) || !isIntegerKey(this._key)) do
				shallow = !/* @__PURE__ */ isProxy(obj) || /* @__PURE__ */ isShallow(obj);
			while (shallow && (obj = obj["__v_raw"]));
			this._shallow = shallow;
		}
		get value() {
			let val = this._object[this._key];
			if (this._shallow) val = unref(val);
			return this._value = val === void 0 ? this._defaultValue : val;
		}
		set value(newVal) {
			if (this._shallow && /* @__PURE__ */ isRef(this._raw[this._key])) {
				const nestedRef = this._object[this._key];
				if (/* @__PURE__ */ isRef(nestedRef)) {
					nestedRef.value = newVal;
					return;
				}
			}
			this._object[this._key] = newVal;
		}
		get dep() {
			return getDepFromReactive(this._raw, this._key);
		}
	};
	function propertyToRef(source, key, defaultValue) {
		return new ObjectRefImpl(source, key, defaultValue);
	}
	var ComputedRefImpl = class {
		constructor(fn, setter, isSSR) {
			this.fn = fn;
			this.setter = setter;
			/**
			* @internal
			*/
			this._value = void 0;
			/**
			* @internal
			*/
			this.dep = new Dep(this);
			/**
			* @internal
			*/
			this.__v_isRef = true;
			/**
			* @internal
			*/
			this.deps = void 0;
			/**
			* @internal
			*/
			this.depsTail = void 0;
			/**
			* @internal
			*/
			this.flags = 16;
			/**
			* @internal
			*/
			this.globalVersion = globalVersion - 1;
			/**
			* @internal
			*/
			this.next = void 0;
			this.effect = this;
			this["__v_isReadonly"] = !setter;
			this.isSSR = isSSR;
		}
		/**
		* @internal
		*/
		notify() {
			this.flags |= 16;
			if (!(this.flags & 8) && activeSub !== this) {
				batch(this, true);
				return true;
			}
		}
		get value() {
			const link = this.dep.track();
			refreshComputed(this);
			if (link) link.version = this.dep.version;
			return this._value;
		}
		set value(newValue) {
			if (this.setter) this.setter(newValue);
		}
	};
	// @__NO_SIDE_EFFECTS__
	function computed$1(getterOrOptions, debugOptions, isSSR = false) {
		let getter;
		let setter;
		if (isFunction$3(getterOrOptions)) getter = getterOrOptions;
		else {
			getter = getterOrOptions.get;
			setter = getterOrOptions.set;
		}
		return new ComputedRefImpl(getter, setter, isSSR);
	}
	var INITIAL_WATCHER_VALUE = {};
	var cleanupMap = /* @__PURE__ */ new WeakMap();
	var activeWatcher = void 0;
	function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
		if (owner) {
			let cleanups = cleanupMap.get(owner);
			if (!cleanups) cleanupMap.set(owner, cleanups = []);
			cleanups.push(cleanupFn);
		}
	}
	function watch$1(source, cb, options = EMPTY_OBJ) {
		const { immediate, deep, once, scheduler, augmentJob, call } = options;
		const reactiveGetter = (source2) => {
			if (deep) return source2;
			if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0) return traverse(source2, 1);
			return traverse(source2);
		};
		let effect;
		let getter;
		let cleanup;
		let boundCleanup;
		let forceTrigger = false;
		let isMultiSource = false;
		if (/* @__PURE__ */ isRef(source)) {
			getter = () => source.value;
			forceTrigger = /* @__PURE__ */ isShallow(source);
		} else if (/* @__PURE__ */ isReactive(source)) {
			getter = () => reactiveGetter(source);
			forceTrigger = true;
		} else if (isArray$2(source)) {
			isMultiSource = true;
			forceTrigger = source.some((s) => /* @__PURE__ */ isReactive(s) || /* @__PURE__ */ isShallow(s));
			getter = () => source.map((s) => {
				if (/* @__PURE__ */ isRef(s)) return s.value;
				else if (/* @__PURE__ */ isReactive(s)) return reactiveGetter(s);
				else if (isFunction$3(s)) return call ? call(s, 2) : s();
			});
		} else if (isFunction$3(source)) {
			if (cb) getter = call ? () => call(source, 2) : source;
			else getter = () => {
				if (cleanup) {
					pauseTracking();
					try {
						cleanup();
					} finally {
						resetTracking();
					}
				}
				const currentEffect = activeWatcher;
				activeWatcher = effect;
				try {
					return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
				} finally {
					activeWatcher = currentEffect;
				}
			};
		} else getter = NOOP;
		if (cb && deep) {
			const baseGetter = getter;
			const depth = deep === true ? Infinity : deep;
			getter = () => traverse(baseGetter(), depth);
		}
		const scope = getCurrentScope();
		const watchHandle = () => {
			effect.stop();
			if (scope && scope.active) remove(scope.effects, effect);
		};
		if (once && cb) {
			const _cb = cb;
			cb = (...args) => {
				_cb(...args);
				watchHandle();
			};
		}
		let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
		const job = (immediateFirstRun) => {
			if (!(effect.flags & 1) || !effect.dirty && !immediateFirstRun) return;
			if (cb) {
				const newValue = effect.run();
				if (deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
					if (cleanup) cleanup();
					const currentWatcher = activeWatcher;
					activeWatcher = effect;
					try {
						const args = [
							newValue,
							oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
							boundCleanup
						];
						oldValue = newValue;
						call ? call(cb, 3, args) : cb(...args);
					} finally {
						activeWatcher = currentWatcher;
					}
				}
			} else effect.run();
		};
		if (augmentJob) augmentJob(job);
		effect = new ReactiveEffect(getter);
		effect.scheduler = scheduler ? () => scheduler(job, false) : job;
		boundCleanup = (fn) => onWatcherCleanup(fn, false, effect);
		cleanup = effect.onStop = () => {
			const cleanups = cleanupMap.get(effect);
			if (cleanups) {
				if (call) call(cleanups, 4);
				else for (const cleanup2 of cleanups) cleanup2();
				cleanupMap.delete(effect);
			}
		};
		if (cb) {
			if (immediate) job(true);
			else oldValue = effect.run();
		} else if (scheduler) scheduler(job.bind(null, true), true);
		else effect.run();
		watchHandle.pause = effect.pause.bind(effect);
		watchHandle.resume = effect.resume.bind(effect);
		watchHandle.stop = watchHandle;
		return watchHandle;
	}
	function traverse(value, depth = Infinity, seen) {
		if (depth <= 0 || !isObject$2(value) || value["__v_skip"]) return value;
		seen = seen || /* @__PURE__ */ new Map();
		if ((seen.get(value) || 0) >= depth) return value;
		seen.set(value, depth);
		depth--;
		if (/* @__PURE__ */ isRef(value)) traverse(value.value, depth, seen);
		else if (isArray$2(value)) for (let i = 0; i < value.length; i++) traverse(value[i], depth, seen);
		else if (isSet$1(value) || isMap(value)) value.forEach((v) => {
			traverse(v, depth, seen);
		});
		else if (isPlainObject$2(value)) {
			for (const key in value) traverse(value[key], depth, seen);
			for (const key of Object.getOwnPropertySymbols(value)) if (Object.prototype.propertyIsEnumerable.call(value, key)) traverse(value[key], depth, seen);
		}
		return value;
	}
	// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
	/**
	* @vue/runtime-core v3.5.33
	* (c) 2018-present Yuxi (Evan) You and Vue contributors
	* @license MIT
	**/
	function callWithErrorHandling(fn, instance, type, args) {
		try {
			return args ? fn(...args) : fn();
		} catch (err) {
			handleError(err, instance, type);
		}
	}
	function callWithAsyncErrorHandling(fn, instance, type, args) {
		if (isFunction$3(fn)) {
			const res = callWithErrorHandling(fn, instance, type, args);
			if (res && isPromise(res)) res.catch((err) => {
				handleError(err, instance, type);
			});
			return res;
		}
		if (isArray$2(fn)) {
			const values = [];
			for (let i = 0; i < fn.length; i++) values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
			return values;
		}
	}
	function handleError(err, instance, type, throwInDev = true) {
		const contextVNode = instance ? instance.vnode : null;
		const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
		if (instance) {
			let cur = instance.parent;
			const exposedInstance = instance.proxy;
			const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
			while (cur) {
				const errorCapturedHooks = cur.ec;
				if (errorCapturedHooks) {
					for (let i = 0; i < errorCapturedHooks.length; i++) if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) return;
				}
				cur = cur.parent;
			}
			if (errorHandler) {
				pauseTracking();
				callWithErrorHandling(errorHandler, null, 10, [
					err,
					exposedInstance,
					errorInfo
				]);
				resetTracking();
				return;
			}
		}
		logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
	}
	function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
		if (throwInProd) throw err;
		else console.error(err);
	}
	var queue = [];
	var flushIndex = -1;
	var pendingPostFlushCbs = [];
	var activePostFlushCbs = null;
	var postFlushIndex = 0;
	var resolvedPromise = /* @__PURE__ */ Promise.resolve();
	var currentFlushPromise = null;
	function nextTick(fn) {
		const p = currentFlushPromise || resolvedPromise;
		return fn ? p.then(this ? fn.bind(this) : fn) : p;
	}
	function findInsertionIndex(id) {
		let start = flushIndex + 1;
		let end = queue.length;
		while (start < end) {
			const middle = start + end >>> 1;
			const middleJob = queue[middle];
			const middleJobId = getId(middleJob);
			if (middleJobId < id || middleJobId === id && middleJob.flags & 2) start = middle + 1;
			else end = middle;
		}
		return start;
	}
	function queueJob(job) {
		if (!(job.flags & 1)) {
			const jobId = getId(job);
			const lastJob = queue[queue.length - 1];
			if (!lastJob || !(job.flags & 2) && jobId >= getId(lastJob)) queue.push(job);
			else queue.splice(findInsertionIndex(jobId), 0, job);
			job.flags |= 1;
			queueFlush();
		}
	}
	function queueFlush() {
		if (!currentFlushPromise) currentFlushPromise = resolvedPromise.then(flushJobs);
	}
	function queuePostFlushCb(cb) {
		if (!isArray$2(cb)) {
			if (activePostFlushCbs && cb.id === -1) activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
			else if (!(cb.flags & 1)) {
				pendingPostFlushCbs.push(cb);
				cb.flags |= 1;
			}
		} else pendingPostFlushCbs.push(...cb);
		queueFlush();
	}
	function flushPreFlushCbs(instance, seen, i = flushIndex + 1) {
		for (; i < queue.length; i++) {
			const cb = queue[i];
			if (cb && cb.flags & 2) {
				if (instance && cb.id !== instance.uid) continue;
				queue.splice(i, 1);
				i--;
				if (cb.flags & 4) cb.flags &= -2;
				cb();
				if (!(cb.flags & 4)) cb.flags &= -2;
			}
		}
	}
	function flushPostFlushCbs(seen) {
		if (pendingPostFlushCbs.length) {
			const deduped = [...new Set(pendingPostFlushCbs)].sort((a, b) => getId(a) - getId(b));
			pendingPostFlushCbs.length = 0;
			if (activePostFlushCbs) {
				activePostFlushCbs.push(...deduped);
				return;
			}
			activePostFlushCbs = deduped;
			for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
				const cb = activePostFlushCbs[postFlushIndex];
				if (cb.flags & 4) cb.flags &= -2;
				if (!(cb.flags & 8)) cb();
				cb.flags &= -2;
			}
			activePostFlushCbs = null;
			postFlushIndex = 0;
		}
	}
	var getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
	function flushJobs(seen) {
		try {
			for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
				const job = queue[flushIndex];
				if (job && !(job.flags & 8)) {
					if (job.flags & 4) job.flags &= -2;
					callWithErrorHandling(job, job.i, job.i ? 15 : 14);
					if (!(job.flags & 4)) job.flags &= -2;
				}
			}
		} finally {
			for (; flushIndex < queue.length; flushIndex++) {
				const job = queue[flushIndex];
				if (job) job.flags &= -2;
			}
			flushIndex = -1;
			queue.length = 0;
			flushPostFlushCbs(seen);
			currentFlushPromise = null;
			if (queue.length || pendingPostFlushCbs.length) flushJobs(seen);
		}
	}
	var currentRenderingInstance = null;
	var currentScopeId = null;
	function setCurrentRenderingInstance(instance) {
		const prev = currentRenderingInstance;
		currentRenderingInstance = instance;
		currentScopeId = instance && instance.type.__scopeId || null;
		return prev;
	}
	function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
		if (!ctx) return fn;
		if (fn._n) return fn;
		const renderFnWithContext = (...args) => {
			if (renderFnWithContext._d) setBlockTracking(-1);
			const prevInstance = setCurrentRenderingInstance(ctx);
			let res;
			try {
				res = fn(...args);
			} finally {
				setCurrentRenderingInstance(prevInstance);
				if (renderFnWithContext._d) setBlockTracking(1);
			}
			return res;
		};
		renderFnWithContext._n = true;
		renderFnWithContext._c = true;
		renderFnWithContext._d = true;
		return renderFnWithContext;
	}
	function withDirectives(vnode, directives) {
		if (currentRenderingInstance === null) return vnode;
		const instance = getComponentPublicInstance(currentRenderingInstance);
		const bindings = vnode.dirs || (vnode.dirs = []);
		for (let i = 0; i < directives.length; i++) {
			let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i];
			if (dir) {
				if (isFunction$3(dir)) dir = {
					mounted: dir,
					updated: dir
				};
				if (dir.deep) traverse(value);
				bindings.push({
					dir,
					instance,
					value,
					oldValue: void 0,
					arg,
					modifiers
				});
			}
		}
		return vnode;
	}
	function invokeDirectiveHook(vnode, prevVNode, instance, name) {
		const bindings = vnode.dirs;
		const oldBindings = prevVNode && prevVNode.dirs;
		for (let i = 0; i < bindings.length; i++) {
			const binding = bindings[i];
			if (oldBindings) binding.oldValue = oldBindings[i].value;
			let hook = binding.dir[name];
			if (hook) {
				pauseTracking();
				callWithAsyncErrorHandling(hook, instance, 8, [
					vnode.el,
					binding,
					vnode,
					prevVNode
				]);
				resetTracking();
			}
		}
	}
	function provide(key, value) {
		if (currentInstance) {
			let provides = currentInstance.provides;
			const parentProvides = currentInstance.parent && currentInstance.parent.provides;
			if (parentProvides === provides) provides = currentInstance.provides = Object.create(parentProvides);
			provides[key] = value;
		}
	}
	function inject(key, defaultValue, treatDefaultAsFactory = false) {
		const instance = getCurrentInstance();
		if (instance || currentApp) {
			let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
			if (provides && key in provides) return provides[key];
			else if (arguments.length > 1) return treatDefaultAsFactory && isFunction$3(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
		}
	}
	function hasInjectionContext() {
		return !!(getCurrentInstance() || currentApp);
	}
	var ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
	var useSSRContext = () => {
		{
			const ctx = inject(ssrContextKey);
			if (!ctx) {}
			return ctx;
		}
	};
	function watch(source, cb, options) {
		return doWatch(source, cb, options);
	}
	function doWatch(source, cb, options = EMPTY_OBJ) {
		const { immediate, deep, flush, once } = options;
		const baseWatchOptions = extend$2({}, options);
		const runsImmediately = cb && immediate || !cb && flush !== "post";
		let ssrCleanup;
		if (isInSSRComponentSetup) {
			if (flush === "sync") {
				const ctx = useSSRContext();
				ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
			} else if (!runsImmediately) {
				const watchStopHandle = () => {};
				watchStopHandle.stop = NOOP;
				watchStopHandle.resume = NOOP;
				watchStopHandle.pause = NOOP;
				return watchStopHandle;
			}
		}
		const instance = currentInstance;
		baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
		let isPre = false;
		if (flush === "post") baseWatchOptions.scheduler = (job) => {
			queuePostRenderEffect(job, instance && instance.suspense);
		};
		else if (flush !== "sync") {
			isPre = true;
			baseWatchOptions.scheduler = (job, isFirstRun) => {
				if (isFirstRun) job();
				else queueJob(job);
			};
		}
		baseWatchOptions.augmentJob = (job) => {
			if (cb) job.flags |= 4;
			if (isPre) {
				job.flags |= 2;
				if (instance) {
					job.id = instance.uid;
					job.i = instance;
				}
			}
		};
		const watchHandle = watch$1(source, cb, baseWatchOptions);
		if (isInSSRComponentSetup) {
			if (ssrCleanup) ssrCleanup.push(watchHandle);
			else if (runsImmediately) watchHandle();
		}
		return watchHandle;
	}
	function instanceWatch(source, value, options) {
		const publicThis = this.proxy;
		const getter = isString$2(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
		let cb;
		if (isFunction$3(value)) cb = value;
		else {
			cb = value.handler;
			options = value;
		}
		const reset = setCurrentInstance(this);
		const res = doWatch(getter, cb.bind(publicThis), options);
		reset();
		return res;
	}
	function createPathGetter(ctx, path) {
		const segments = path.split(".");
		return () => {
			let cur = ctx;
			for (let i = 0; i < segments.length && cur; i++) cur = cur[segments[i]];
			return cur;
		};
	}
	var TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
	var isTeleport = (type) => type.__isTeleport;
	var leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
	function setTransitionHooks(vnode, hooks) {
		if (vnode.shapeFlag & 6 && vnode.component) {
			vnode.transition = hooks;
			setTransitionHooks(vnode.component.subTree, hooks);
		} else if (vnode.shapeFlag & 128) {
			vnode.ssContent.transition = hooks.clone(vnode.ssContent);
			vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
		} else vnode.transition = hooks;
	}
	// @__NO_SIDE_EFFECTS__
	function defineComponent(options, extraOptions) {
		return isFunction$3(options) ? /* @__PURE__ */ (() => extend$2({ name: options.name }, extraOptions, { setup: options }))() : options;
	}
	function markAsyncBoundary(instance) {
		instance.ids = [
			instance.ids[0] + instance.ids[2]++ + "-",
			0,
			0
		];
	}
	function isTemplateRefKey(refs, key) {
		let desc;
		return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
	}
	var pendingSetRefMap = /* @__PURE__ */ new WeakMap();
	function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
		if (isArray$2(rawRef)) {
			rawRef.forEach((r, i) => setRef(r, oldRawRef && (isArray$2(oldRawRef) ? oldRawRef[i] : oldRawRef), parentSuspense, vnode, isUnmount));
			return;
		}
		if (isAsyncWrapper(vnode) && !isUnmount) {
			if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
			return;
		}
		const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
		const value = isUnmount ? null : refValue;
		const { i: owner, r: ref } = rawRef;
		const oldRef = oldRawRef && oldRawRef.r;
		const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
		const setupState = owner.setupState;
		const rawSetupState = /* @__PURE__ */ toRaw(setupState);
		const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
			if (isTemplateRefKey(refs, key)) return false;
			return hasOwn(rawSetupState, key);
		};
		const canSetRef = (ref2, key) => {
			if (key && isTemplateRefKey(refs, key)) return false;
			return true;
		};
		if (oldRef != null && oldRef !== ref) {
			invalidatePendingSetRef(oldRawRef);
			if (isString$2(oldRef)) {
				refs[oldRef] = null;
				if (canSetSetupRef(oldRef)) setupState[oldRef] = null;
			} else if (/* @__PURE__ */ isRef(oldRef)) {
				const oldRawRefAtom = oldRawRef;
				if (canSetRef(oldRef, oldRawRefAtom.k)) oldRef.value = null;
				if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
			}
		}
		if (isFunction$3(ref)) callWithErrorHandling(ref, owner, 12, [value, refs]);
		else {
			const _isString = isString$2(ref);
			const _isRef = /* @__PURE__ */ isRef(ref);
			if (_isString || _isRef) {
				const doSet = () => {
					if (rawRef.f) {
						const existing = _isString ? canSetSetupRef(ref) ? setupState[ref] : refs[ref] : canSetRef(ref) || !rawRef.k ? ref.value : refs[rawRef.k];
						if (isUnmount) isArray$2(existing) && remove(existing, refValue);
						else if (!isArray$2(existing)) {
							if (_isString) {
								refs[ref] = [refValue];
								if (canSetSetupRef(ref)) setupState[ref] = refs[ref];
							} else {
								const newVal = [refValue];
								if (canSetRef(ref, rawRef.k)) ref.value = newVal;
								if (rawRef.k) refs[rawRef.k] = newVal;
							}
						} else if (!existing.includes(refValue)) existing.push(refValue);
					} else if (_isString) {
						refs[ref] = value;
						if (canSetSetupRef(ref)) setupState[ref] = value;
					} else if (_isRef) {
						if (canSetRef(ref, rawRef.k)) ref.value = value;
						if (rawRef.k) refs[rawRef.k] = value;
					}
				};
				if (value) {
					const job = () => {
						doSet();
						pendingSetRefMap.delete(rawRef);
					};
					job.id = -1;
					pendingSetRefMap.set(rawRef, job);
					queuePostRenderEffect(job, parentSuspense);
				} else {
					invalidatePendingSetRef(rawRef);
					doSet();
				}
			}
		}
	}
	function invalidatePendingSetRef(rawRef) {
		const pendingSetRef = pendingSetRefMap.get(rawRef);
		if (pendingSetRef) {
			pendingSetRef.flags |= 8;
			pendingSetRefMap.delete(rawRef);
		}
	}
	getGlobalThis().requestIdleCallback;
	getGlobalThis().cancelIdleCallback;
	var isAsyncWrapper = (i) => !!i.type.__asyncLoader;
	var isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
	function onActivated(hook, target) {
		registerKeepAliveHook(hook, "a", target);
	}
	function onDeactivated(hook, target) {
		registerKeepAliveHook(hook, "da", target);
	}
	function registerKeepAliveHook(hook, type, target = currentInstance) {
		const wrappedHook = hook.__wdc || (hook.__wdc = () => {
			let current = target;
			while (current) {
				if (current.isDeactivated) return;
				current = current.parent;
			}
			return hook();
		});
		injectHook(type, wrappedHook, target);
		if (target) {
			let current = target.parent;
			while (current && current.parent) {
				if (isKeepAlive(current.parent.vnode)) injectToKeepAliveRoot(wrappedHook, type, target, current);
				current = current.parent;
			}
		}
	}
	function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
		const injected = injectHook(type, hook, keepAliveRoot, true);
		onUnmounted(() => {
			remove(keepAliveRoot[type], injected);
		}, target);
	}
	function injectHook(type, hook, target = currentInstance, prepend = false) {
		if (target) {
			const hooks = target[type] || (target[type] = []);
			const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
				pauseTracking();
				const reset = setCurrentInstance(target);
				const res = callWithAsyncErrorHandling(hook, target, type, args);
				reset();
				resetTracking();
				return res;
			});
			if (prepend) hooks.unshift(wrappedHook);
			else hooks.push(wrappedHook);
			return wrappedHook;
		}
	}
	var createHook = (lifecycle) => (hook, target = currentInstance) => {
		if (!isInSSRComponentSetup || lifecycle === "sp") injectHook(lifecycle, (...args) => hook(...args), target);
	};
	var onBeforeMount = createHook("bm");
	var onMounted = createHook("m");
	var onBeforeUpdate = createHook("bu");
	var onUpdated = createHook("u");
	var onBeforeUnmount = createHook("bum");
	var onUnmounted = createHook("um");
	var onServerPrefetch = createHook("sp");
	var onRenderTriggered = createHook("rtg");
	var onRenderTracked = createHook("rtc");
	function onErrorCaptured(hook, target = currentInstance) {
		injectHook("ec", hook, target);
	}
	var COMPONENTS = "components";
	function resolveComponent(name, maybeSelfReference) {
		return resolveAsset(COMPONENTS, name, true, maybeSelfReference) || name;
	}
	var NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
	function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
		const instance = currentRenderingInstance || currentInstance;
		if (instance) {
			const Component = instance.type;
			if (type === COMPONENTS) {
				const selfName = getComponentName(Component, false);
				if (selfName && (selfName === name || selfName === camelize$1(name) || selfName === capitalize$1(camelize$1(name)))) return Component;
			}
			const res = resolve(instance[type] || Component[type], name) || resolve(instance.appContext[type], name);
			if (!res && maybeSelfReference) return Component;
			return res;
		}
	}
	function resolve(registry, name) {
		return registry && (registry[name] || registry[camelize$1(name)] || registry[capitalize$1(camelize$1(name))]);
	}
	function renderList(source, renderItem, cache, index) {
		let ret;
		const cached = cache && cache[index];
		const sourceIsArray = isArray$2(source);
		if (sourceIsArray || isString$2(source)) {
			const sourceIsReactiveArray = sourceIsArray && /* @__PURE__ */ isReactive(source);
			let needsWrap = false;
			let isReadonlySource = false;
			if (sourceIsReactiveArray) {
				needsWrap = !/* @__PURE__ */ isShallow(source);
				isReadonlySource = /* @__PURE__ */ isReadonly(source);
				source = shallowReadArray(source);
			}
			ret = new Array(source.length);
			for (let i = 0, l = source.length; i < l; i++) ret[i] = renderItem(needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i])) : toReactive(source[i]) : source[i], i, void 0, cached && cached[i]);
		} else if (typeof source === "number") {
			ret = new Array(source);
			for (let i = 0; i < source; i++) ret[i] = renderItem(i + 1, i, void 0, cached && cached[i]);
		} else if (isObject$2(source)) {
			if (source[Symbol.iterator]) ret = Array.from(source, (item, i) => renderItem(item, i, void 0, cached && cached[i]));
			else {
				const keys = Object.keys(source);
				ret = new Array(keys.length);
				for (let i = 0, l = keys.length; i < l; i++) {
					const key = keys[i];
					ret[i] = renderItem(source[key], key, i, cached && cached[i]);
				}
			}
		} else ret = [];
		if (cache) cache[index] = ret;
		return ret;
	}
	function renderSlot(slots, name, props = {}, fallback, noSlotted) {
		if (currentRenderingInstance.ce || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.ce) {
			const hasProps = Object.keys(props).length > 0;
			if (name !== "default") props.name = name;
			return openBlock(), createBlock(Fragment, null, [createVNode("slot", props, fallback && fallback())], hasProps ? -2 : 64);
		}
		let slot = slots[name];
		if (slot && slot._c) slot._d = false;
		openBlock();
		const validSlotContent = slot && ensureValidVNode(slot(props));
		const slotKey = props.key || validSlotContent && validSlotContent.key;
		const rendered = createBlock(Fragment, { key: (slotKey && !isSymbol$1(slotKey) ? slotKey : `_${name}`) + (!validSlotContent && fallback ? "_fb" : "") }, validSlotContent || (fallback ? fallback() : []), validSlotContent && slots._ === 1 ? 64 : -2);
		if (!noSlotted && rendered.scopeId) rendered.slotScopeIds = [rendered.scopeId + "-s"];
		if (slot && slot._c) slot._d = true;
		return rendered;
	}
	function ensureValidVNode(vnodes) {
		return vnodes.some((child) => {
			if (!isVNode(child)) return true;
			if (child.type === Comment) return false;
			if (child.type === Fragment && !ensureValidVNode(child.children)) return false;
			return true;
		}) ? vnodes : null;
	}
	var getPublicInstance = (i) => {
		if (!i) return null;
		if (isStatefulComponent(i)) return getComponentPublicInstance(i);
		return getPublicInstance(i.parent);
	};
	var publicPropertiesMap = /* @__PURE__ */ extend$2(/* @__PURE__ */ Object.create(null), {
		$: (i) => i,
		$el: (i) => i.vnode.el,
		$data: (i) => i.data,
		$props: (i) => i.props,
		$attrs: (i) => i.attrs,
		$slots: (i) => i.slots,
		$refs: (i) => i.refs,
		$parent: (i) => getPublicInstance(i.parent),
		$root: (i) => getPublicInstance(i.root),
		$host: (i) => i.ce,
		$emit: (i) => i.emit,
		$options: (i) => resolveMergedOptions(i),
		$forceUpdate: (i) => i.f || (i.f = () => {
			queueJob(i.update);
		}),
		$nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
		$watch: (i) => instanceWatch.bind(i)
	});
	var hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
	var PublicInstanceProxyHandlers = {
		get({ _: instance }, key) {
			if (key === "__v_skip") return true;
			const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
			if (key[0] !== "$") {
				const n = accessCache[key];
				if (n !== void 0) switch (n) {
					case 1: return setupState[key];
					case 2: return data[key];
					case 4: return ctx[key];
					case 3: return props[key];
				}
				else if (hasSetupBinding(setupState, key)) {
					accessCache[key] = 1;
					return setupState[key];
				} else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
					accessCache[key] = 2;
					return data[key];
				} else if (hasOwn(props, key)) {
					accessCache[key] = 3;
					return props[key];
				} else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
					accessCache[key] = 4;
					return ctx[key];
				} else if (shouldCacheAccess) accessCache[key] = 0;
			}
			const publicGetter = publicPropertiesMap[key];
			let cssModule, globalProperties;
			if (publicGetter) {
				if (key === "$attrs") track(instance.attrs, "get", "");
				return publicGetter(instance);
			} else if ((cssModule = type.__cssModules) && (cssModule = cssModule[key])) return cssModule;
			else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
				accessCache[key] = 4;
				return ctx[key];
			} else if (globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)) return globalProperties[key];
		},
		set({ _: instance }, key, value) {
			const { data, setupState, ctx } = instance;
			if (hasSetupBinding(setupState, key)) {
				setupState[key] = value;
				return true;
			} else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
				data[key] = value;
				return true;
			} else if (hasOwn(instance.props, key)) return false;
			if (key[0] === "$" && key.slice(1) in instance) return false;
			else ctx[key] = value;
			return true;
		},
		has({ _: { data, setupState, accessCache, ctx, appContext, props, type } }, key) {
			let cssModules;
			return !!(accessCache[key] || data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
		},
		defineProperty(target, key, descriptor) {
			if (descriptor.get != null) target._.accessCache[key] = 0;
			else if (hasOwn(descriptor, "value")) this.set(target, key, descriptor.value, null);
			return Reflect.defineProperty(target, key, descriptor);
		}
	};
	function normalizePropsOrEmits(props) {
		return isArray$2(props) ? props.reduce((normalized, p) => (normalized[p] = null, normalized), {}) : props;
	}
	var shouldCacheAccess = true;
	function applyOptions(instance) {
		const options = resolveMergedOptions(instance);
		const publicThis = instance.proxy;
		const ctx = instance.ctx;
		shouldCacheAccess = false;
		if (options.beforeCreate) callHook(options.beforeCreate, instance, "bc");
		const { data: dataOptions, computed: computedOptions, methods, watch: watchOptions, provide: provideOptions, inject: injectOptions, created, beforeMount, mounted, beforeUpdate, updated, activated, deactivated, beforeDestroy, beforeUnmount, destroyed, unmounted, render, renderTracked, renderTriggered, errorCaptured, serverPrefetch, expose, inheritAttrs, components, directives, filters } = options;
		const checkDuplicateProperties = null;
		if (injectOptions) resolveInjections(injectOptions, ctx, checkDuplicateProperties);
		if (methods) for (const key in methods) {
			const methodHandler = methods[key];
			if (isFunction$3(methodHandler)) ctx[key] = methodHandler.bind(publicThis);
		}
		if (dataOptions) {
			const data = dataOptions.call(publicThis, publicThis);
			if (!isObject$2(data)) {} else instance.data = /* @__PURE__ */ reactive(data);
		}
		shouldCacheAccess = true;
		if (computedOptions) for (const key in computedOptions) {
			const opt = computedOptions[key];
			const c = computed({
				get: isFunction$3(opt) ? opt.bind(publicThis, publicThis) : isFunction$3(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP,
				set: !isFunction$3(opt) && isFunction$3(opt.set) ? opt.set.bind(publicThis) : NOOP
			});
			Object.defineProperty(ctx, key, {
				enumerable: true,
				configurable: true,
				get: () => c.value,
				set: (v) => c.value = v
			});
		}
		if (watchOptions) for (const key in watchOptions) createWatcher(watchOptions[key], ctx, publicThis, key);
		if (provideOptions) {
			const provides = isFunction$3(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
			Reflect.ownKeys(provides).forEach((key) => {
				provide(key, provides[key]);
			});
		}
		if (created) callHook(created, instance, "c");
		function registerLifecycleHook(register, hook) {
			if (isArray$2(hook)) hook.forEach((_hook) => register(_hook.bind(publicThis)));
			else if (hook) register(hook.bind(publicThis));
		}
		registerLifecycleHook(onBeforeMount, beforeMount);
		registerLifecycleHook(onMounted, mounted);
		registerLifecycleHook(onBeforeUpdate, beforeUpdate);
		registerLifecycleHook(onUpdated, updated);
		registerLifecycleHook(onActivated, activated);
		registerLifecycleHook(onDeactivated, deactivated);
		registerLifecycleHook(onErrorCaptured, errorCaptured);
		registerLifecycleHook(onRenderTracked, renderTracked);
		registerLifecycleHook(onRenderTriggered, renderTriggered);
		registerLifecycleHook(onBeforeUnmount, beforeUnmount);
		registerLifecycleHook(onUnmounted, unmounted);
		registerLifecycleHook(onServerPrefetch, serverPrefetch);
		if (isArray$2(expose)) {
			if (expose.length) {
				const exposed = instance.exposed || (instance.exposed = {});
				expose.forEach((key) => {
					Object.defineProperty(exposed, key, {
						get: () => publicThis[key],
						set: (val) => publicThis[key] = val,
						enumerable: true
					});
				});
			} else if (!instance.exposed) instance.exposed = {};
		}
		if (render && instance.render === NOOP) instance.render = render;
		if (inheritAttrs != null) instance.inheritAttrs = inheritAttrs;
		if (components) instance.components = components;
		if (directives) instance.directives = directives;
		if (serverPrefetch) markAsyncBoundary(instance);
	}
	function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
		if (isArray$2(injectOptions)) injectOptions = normalizeInject(injectOptions);
		for (const key in injectOptions) {
			const opt = injectOptions[key];
			let injected;
			if (isObject$2(opt)) {
				if ("default" in opt) injected = inject(opt.from || key, opt.default, true);
				else injected = inject(opt.from || key);
			} else injected = inject(opt);
			if (/* @__PURE__ */ isRef(injected)) Object.defineProperty(ctx, key, {
				enumerable: true,
				configurable: true,
				get: () => injected.value,
				set: (v) => injected.value = v
			});
			else ctx[key] = injected;
		}
	}
	function callHook(hook, instance, type) {
		callWithAsyncErrorHandling(isArray$2(hook) ? hook.map((h) => h.bind(instance.proxy)) : hook.bind(instance.proxy), instance, type);
	}
	function createWatcher(raw, ctx, publicThis, key) {
		let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
		if (isString$2(raw)) {
			const handler = ctx[raw];
			if (isFunction$3(handler)) watch(getter, handler);
		} else if (isFunction$3(raw)) watch(getter, raw.bind(publicThis));
		else if (isObject$2(raw)) {
			if (isArray$2(raw)) raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
			else {
				const handler = isFunction$3(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
				if (isFunction$3(handler)) watch(getter, handler, raw);
			}
		}
	}
	function resolveMergedOptions(instance) {
		const base = instance.type;
		const { mixins, extends: extendsOptions } = base;
		const { mixins: globalMixins, optionsCache: cache, config: { optionMergeStrategies } } = instance.appContext;
		const cached = cache.get(base);
		let resolved;
		if (cached) resolved = cached;
		else if (!globalMixins.length && !mixins && !extendsOptions) resolved = base;
		else {
			resolved = {};
			if (globalMixins.length) globalMixins.forEach((m) => mergeOptions(resolved, m, optionMergeStrategies, true));
			mergeOptions(resolved, base, optionMergeStrategies);
		}
		if (isObject$2(base)) cache.set(base, resolved);
		return resolved;
	}
	function mergeOptions(to, from, strats, asMixin = false) {
		const { mixins, extends: extendsOptions } = from;
		if (extendsOptions) mergeOptions(to, extendsOptions, strats, true);
		if (mixins) mixins.forEach((m) => mergeOptions(to, m, strats, true));
		for (const key in from) if (asMixin && key === "expose") {} else {
			const strat = internalOptionMergeStrats[key] || strats && strats[key];
			to[key] = strat ? strat(to[key], from[key]) : from[key];
		}
		return to;
	}
	var internalOptionMergeStrats = {
		data: mergeDataFn,
		props: mergeEmitsOrPropsOptions,
		emits: mergeEmitsOrPropsOptions,
		methods: mergeObjectOptions,
		computed: mergeObjectOptions,
		beforeCreate: mergeAsArray,
		created: mergeAsArray,
		beforeMount: mergeAsArray,
		mounted: mergeAsArray,
		beforeUpdate: mergeAsArray,
		updated: mergeAsArray,
		beforeDestroy: mergeAsArray,
		beforeUnmount: mergeAsArray,
		destroyed: mergeAsArray,
		unmounted: mergeAsArray,
		activated: mergeAsArray,
		deactivated: mergeAsArray,
		errorCaptured: mergeAsArray,
		serverPrefetch: mergeAsArray,
		components: mergeObjectOptions,
		directives: mergeObjectOptions,
		watch: mergeWatchOptions,
		provide: mergeDataFn,
		inject: mergeInject
	};
	function mergeDataFn(to, from) {
		if (!from) return to;
		if (!to) return from;
		return function mergedDataFn() {
			return extend$2(isFunction$3(to) ? to.call(this, this) : to, isFunction$3(from) ? from.call(this, this) : from);
		};
	}
	function mergeInject(to, from) {
		return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
	}
	function normalizeInject(raw) {
		if (isArray$2(raw)) {
			const res = {};
			for (let i = 0; i < raw.length; i++) res[raw[i]] = raw[i];
			return res;
		}
		return raw;
	}
	function mergeAsArray(to, from) {
		return to ? [...new Set([].concat(to, from))] : from;
	}
	function mergeObjectOptions(to, from) {
		return to ? extend$2(/* @__PURE__ */ Object.create(null), to, from) : from;
	}
	function mergeEmitsOrPropsOptions(to, from) {
		if (to) {
			if (isArray$2(to) && isArray$2(from)) return [.../* @__PURE__ */ new Set([...to, ...from])];
			return extend$2(/* @__PURE__ */ Object.create(null), normalizePropsOrEmits(to), normalizePropsOrEmits(from != null ? from : {}));
		} else return from;
	}
	function mergeWatchOptions(to, from) {
		if (!to) return from;
		if (!from) return to;
		const merged = extend$2(/* @__PURE__ */ Object.create(null), to);
		for (const key in from) merged[key] = mergeAsArray(to[key], from[key]);
		return merged;
	}
	function createAppContext() {
		return {
			app: null,
			config: {
				isNativeTag: NO,
				performance: false,
				globalProperties: {},
				optionMergeStrategies: {},
				errorHandler: void 0,
				warnHandler: void 0,
				compilerOptions: {}
			},
			mixins: [],
			components: {},
			directives: {},
			provides: /* @__PURE__ */ Object.create(null),
			optionsCache: /* @__PURE__ */ new WeakMap(),
			propsCache: /* @__PURE__ */ new WeakMap(),
			emitsCache: /* @__PURE__ */ new WeakMap()
		};
	}
	var uid$1 = 0;
	function createAppAPI(render, hydrate) {
		return function createApp(rootComponent, rootProps = null) {
			if (!isFunction$3(rootComponent)) rootComponent = extend$2({}, rootComponent);
			if (rootProps != null && !isObject$2(rootProps)) rootProps = null;
			const context = createAppContext();
			const installedPlugins = /* @__PURE__ */ new WeakSet();
			const pluginCleanupFns = [];
			let isMounted = false;
			const app = context.app = {
				_uid: uid$1++,
				_component: rootComponent,
				_props: rootProps,
				_container: null,
				_context: context,
				_instance: null,
				version,
				get config() {
					return context.config;
				},
				set config(v) {},
				use(plugin, ...options) {
					if (installedPlugins.has(plugin)) {} else if (plugin && isFunction$3(plugin.install)) {
						installedPlugins.add(plugin);
						plugin.install(app, ...options);
					} else if (isFunction$3(plugin)) {
						installedPlugins.add(plugin);
						plugin(app, ...options);
					}
					return app;
				},
				mixin(mixin) {
					if (!context.mixins.includes(mixin)) context.mixins.push(mixin);
					return app;
				},
				component(name, component) {
					if (!component) return context.components[name];
					context.components[name] = component;
					return app;
				},
				directive(name, directive) {
					if (!directive) return context.directives[name];
					context.directives[name] = directive;
					return app;
				},
				mount(rootContainer, isHydrate, namespace) {
					if (!isMounted) {
						const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
						vnode.appContext = context;
						if (namespace === true) namespace = "svg";
						else if (namespace === false) namespace = void 0;
						if (isHydrate && hydrate) hydrate(vnode, rootContainer);
						else render(vnode, rootContainer, namespace);
						isMounted = true;
						app._container = rootContainer;
						rootContainer.__vue_app__ = app;
						return getComponentPublicInstance(vnode.component);
					}
				},
				onUnmount(cleanupFn) {
					pluginCleanupFns.push(cleanupFn);
				},
				unmount() {
					if (isMounted) {
						callWithAsyncErrorHandling(pluginCleanupFns, app._instance, 16);
						render(null, app._container);
						delete app._container.__vue_app__;
					}
				},
				provide(key, value) {
					context.provides[key] = value;
					return app;
				},
				runWithContext(fn) {
					const lastApp = currentApp;
					currentApp = app;
					try {
						return fn();
					} finally {
						currentApp = lastApp;
					}
				}
			};
			return app;
		};
	}
	var currentApp = null;
	var getModelModifiers = (props, modelName) => {
		return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize$1(modelName)}Modifiers`] || props[`${hyphenate$1(modelName)}Modifiers`];
	};
	function emit(instance, event, ...rawArgs) {
		if (instance.isUnmounted) return;
		const props = instance.vnode.props || EMPTY_OBJ;
		let args = rawArgs;
		const isModelListener = event.startsWith("update:");
		const modifiers = isModelListener && getModelModifiers(props, event.slice(7));
		if (modifiers) {
			if (modifiers.trim) args = rawArgs.map((a) => isString$2(a) ? a.trim() : a);
			if (modifiers.number) args = rawArgs.map(looseToNumber$1);
		}
		let handlerName;
		let handler = props[handlerName = toHandlerKey$1(event)] || props[handlerName = toHandlerKey$1(camelize$1(event))];
		if (!handler && isModelListener) handler = props[handlerName = toHandlerKey$1(hyphenate$1(event))];
		if (handler) callWithAsyncErrorHandling(handler, instance, 6, args);
		const onceHandler = props[handlerName + `Once`];
		if (onceHandler) {
			if (!instance.emitted) instance.emitted = {};
			else if (instance.emitted[handlerName]) return;
			instance.emitted[handlerName] = true;
			callWithAsyncErrorHandling(onceHandler, instance, 6, args);
		}
	}
	var mixinEmitsCache = /* @__PURE__ */ new WeakMap();
	function normalizeEmitsOptions(comp, appContext, asMixin = false) {
		const cache = asMixin ? mixinEmitsCache : appContext.emitsCache;
		const cached = cache.get(comp);
		if (cached !== void 0) return cached;
		const raw = comp.emits;
		let normalized = {};
		let hasExtends = false;
		if (!isFunction$3(comp)) {
			const extendEmits = (raw2) => {
				const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
				if (normalizedFromExtend) {
					hasExtends = true;
					extend$2(normalized, normalizedFromExtend);
				}
			};
			if (!asMixin && appContext.mixins.length) appContext.mixins.forEach(extendEmits);
			if (comp.extends) extendEmits(comp.extends);
			if (comp.mixins) comp.mixins.forEach(extendEmits);
		}
		if (!raw && !hasExtends) {
			if (isObject$2(comp)) cache.set(comp, null);
			return null;
		}
		if (isArray$2(raw)) raw.forEach((key) => normalized[key] = null);
		else extend$2(normalized, raw);
		if (isObject$2(comp)) cache.set(comp, normalized);
		return normalized;
	}
	function isEmitListener(options, key) {
		if (!options || !isOn$1(key)) return false;
		key = key.slice(2).replace(/Once$/, "");
		return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate$1(key)) || hasOwn(options, key);
	}
	function renderComponentRoot(instance) {
		const { type: Component, vnode, proxy, withProxy, propsOptions: [propsOptions], slots, attrs, emit, render, renderCache, props, data, setupState, ctx, inheritAttrs } = instance;
		const prev = setCurrentRenderingInstance(instance);
		let result;
		let fallthroughAttrs;
		try {
			if (vnode.shapeFlag & 4) {
				const proxyToUse = withProxy || proxy;
				const thisProxy = proxyToUse;
				result = normalizeVNode(render.call(thisProxy, proxyToUse, renderCache, props, setupState, data, ctx));
				fallthroughAttrs = attrs;
			} else {
				const render2 = Component;
				result = normalizeVNode(render2.length > 1 ? render2(props, {
					attrs,
					slots,
					emit
				}) : render2(props, null));
				fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
			}
		} catch (err) {
			blockStack.length = 0;
			handleError(err, instance, 1);
			result = createVNode(Comment);
		}
		let root = result;
		if (fallthroughAttrs && inheritAttrs !== false) {
			const keys = Object.keys(fallthroughAttrs);
			const { shapeFlag } = root;
			if (keys.length) {
				if (shapeFlag & 7) {
					if (propsOptions && keys.some(isModelListener$1)) fallthroughAttrs = filterModelListeners(fallthroughAttrs, propsOptions);
					root = cloneVNode(root, fallthroughAttrs, false, true);
				}
			}
		}
		if (vnode.dirs) {
			root = cloneVNode(root, null, false, true);
			root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
		}
		if (vnode.transition) setTransitionHooks(root, vnode.transition);
		result = root;
		setCurrentRenderingInstance(prev);
		return result;
	}
	var getFunctionalFallthrough = (attrs) => {
		let res;
		for (const key in attrs) if (key === "class" || key === "style" || isOn$1(key)) (res || (res = {}))[key] = attrs[key];
		return res;
	};
	var filterModelListeners = (attrs, props) => {
		const res = {};
		for (const key in attrs) if (!isModelListener$1(key) || !(key.slice(9) in props)) res[key] = attrs[key];
		return res;
	};
	function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
		const { props: prevProps, children: prevChildren, component } = prevVNode;
		const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
		const emits = component.emitsOptions;
		if (nextVNode.dirs || nextVNode.transition) return true;
		if (optimized && patchFlag >= 0) {
			if (patchFlag & 1024) return true;
			if (patchFlag & 16) {
				if (!prevProps) return !!nextProps;
				return hasPropsChanged(prevProps, nextProps, emits);
			} else if (patchFlag & 8) {
				const dynamicProps = nextVNode.dynamicProps;
				for (let i = 0; i < dynamicProps.length; i++) {
					const key = dynamicProps[i];
					if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) return true;
				}
			}
		} else {
			if (prevChildren || nextChildren) {
				if (!nextChildren || !nextChildren.$stable) return true;
			}
			if (prevProps === nextProps) return false;
			if (!prevProps) return !!nextProps;
			if (!nextProps) return true;
			return hasPropsChanged(prevProps, nextProps, emits);
		}
		return false;
	}
	function hasPropsChanged(prevProps, nextProps, emitsOptions) {
		const nextKeys = Object.keys(nextProps);
		if (nextKeys.length !== Object.keys(prevProps).length) return true;
		for (let i = 0; i < nextKeys.length; i++) {
			const key = nextKeys[i];
			if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) return true;
		}
		return false;
	}
	function hasPropValueChanged(nextProps, prevProps, key) {
		const nextProp = nextProps[key];
		const prevProp = prevProps[key];
		if (key === "style" && isObject$2(nextProp) && isObject$2(prevProp)) return !looseEqual$1(nextProp, prevProp);
		return nextProp !== prevProp;
	}
	function updateHOCHostEl({ vnode, parent, suspense }, el) {
		while (parent) {
			const root = parent.subTree;
			if (root.suspense && root.suspense.activeBranch === vnode) {
				root.suspense.vnode.el = root.el = el;
				vnode = root;
			}
			if (root === vnode) {
				(vnode = parent.vnode).el = el;
				parent = parent.parent;
			} else break;
		}
		if (suspense && suspense.activeBranch === vnode) suspense.vnode.el = el;
	}
	var internalObjectProto = {};
	var createInternalObject = () => Object.create(internalObjectProto);
	var isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
	function initProps(instance, rawProps, isStateful, isSSR = false) {
		const props = {};
		const attrs = createInternalObject();
		instance.propsDefaults = /* @__PURE__ */ Object.create(null);
		setFullProps(instance, rawProps, props, attrs);
		for (const key in instance.propsOptions[0]) if (!(key in props)) props[key] = void 0;
		if (isStateful) instance.props = isSSR ? props : /* @__PURE__ */ shallowReactive(props);
		else if (!instance.type.props) instance.props = attrs;
		else instance.props = props;
		instance.attrs = attrs;
	}
	function updateProps(instance, rawProps, rawPrevProps, optimized) {
		const { props, attrs, vnode: { patchFlag } } = instance;
		const rawCurrentProps = /* @__PURE__ */ toRaw(props);
		const [options] = instance.propsOptions;
		let hasAttrsChanged = false;
		if ((optimized || patchFlag > 0) && !(patchFlag & 16)) {
			if (patchFlag & 8) {
				const propsToUpdate = instance.vnode.dynamicProps;
				for (let i = 0; i < propsToUpdate.length; i++) {
					let key = propsToUpdate[i];
					if (isEmitListener(instance.emitsOptions, key)) continue;
					const value = rawProps[key];
					if (options) {
						if (hasOwn(attrs, key)) {
							if (value !== attrs[key]) {
								attrs[key] = value;
								hasAttrsChanged = true;
							}
						} else {
							const camelizedKey = camelize$1(key);
							props[camelizedKey] = resolvePropValue(options, rawCurrentProps, camelizedKey, value, instance, false);
						}
					} else if (value !== attrs[key]) {
						attrs[key] = value;
						hasAttrsChanged = true;
					}
				}
			}
		} else {
			if (setFullProps(instance, rawProps, props, attrs)) hasAttrsChanged = true;
			let kebabKey;
			for (const key in rawCurrentProps) if (!rawProps || !hasOwn(rawProps, key) && ((kebabKey = hyphenate$1(key)) === key || !hasOwn(rawProps, kebabKey))) {
				if (options) {
					if (rawPrevProps && (rawPrevProps[key] !== void 0 || rawPrevProps[kebabKey] !== void 0)) props[key] = resolvePropValue(options, rawCurrentProps, key, void 0, instance, true);
				} else delete props[key];
			}
			if (attrs !== rawCurrentProps) {
				for (const key in attrs) if (!rawProps || !hasOwn(rawProps, key) && true) {
					delete attrs[key];
					hasAttrsChanged = true;
				}
			}
		}
		if (hasAttrsChanged) trigger(instance.attrs, "set", "");
	}
	function setFullProps(instance, rawProps, props, attrs) {
		const [options, needCastKeys] = instance.propsOptions;
		let hasAttrsChanged = false;
		let rawCastValues;
		if (rawProps) for (let key in rawProps) {
			if (isReservedProp(key)) continue;
			const value = rawProps[key];
			let camelKey;
			if (options && hasOwn(options, camelKey = camelize$1(key))) {
				if (!needCastKeys || !needCastKeys.includes(camelKey)) props[camelKey] = value;
				else (rawCastValues || (rawCastValues = {}))[camelKey] = value;
			} else if (!isEmitListener(instance.emitsOptions, key)) {
				if (!(key in attrs) || value !== attrs[key]) {
					attrs[key] = value;
					hasAttrsChanged = true;
				}
			}
		}
		if (needCastKeys) {
			const rawCurrentProps = /* @__PURE__ */ toRaw(props);
			const castValues = rawCastValues || EMPTY_OBJ;
			for (let i = 0; i < needCastKeys.length; i++) {
				const key = needCastKeys[i];
				props[key] = resolvePropValue(options, rawCurrentProps, key, castValues[key], instance, !hasOwn(castValues, key));
			}
		}
		return hasAttrsChanged;
	}
	function resolvePropValue(options, props, key, value, instance, isAbsent) {
		const opt = options[key];
		if (opt != null) {
			const hasDefault = hasOwn(opt, "default");
			if (hasDefault && value === void 0) {
				const defaultValue = opt.default;
				if (opt.type !== Function && !opt.skipFactory && isFunction$3(defaultValue)) {
					const { propsDefaults } = instance;
					if (key in propsDefaults) value = propsDefaults[key];
					else {
						const reset = setCurrentInstance(instance);
						value = propsDefaults[key] = defaultValue.call(null, props);
						reset();
					}
				} else value = defaultValue;
				if (instance.ce) instance.ce._setProp(key, value);
			}
			if (opt[0]) {
				if (isAbsent && !hasDefault) value = false;
				else if (opt[1] && (value === "" || value === hyphenate$1(key))) value = true;
			}
		}
		return value;
	}
	var mixinPropsCache = /* @__PURE__ */ new WeakMap();
	function normalizePropsOptions(comp, appContext, asMixin = false) {
		const cache = asMixin ? mixinPropsCache : appContext.propsCache;
		const cached = cache.get(comp);
		if (cached) return cached;
		const raw = comp.props;
		const normalized = {};
		const needCastKeys = [];
		let hasExtends = false;
		if (!isFunction$3(comp)) {
			const extendProps = (raw2) => {
				hasExtends = true;
				const [props, keys] = normalizePropsOptions(raw2, appContext, true);
				extend$2(normalized, props);
				if (keys) needCastKeys.push(...keys);
			};
			if (!asMixin && appContext.mixins.length) appContext.mixins.forEach(extendProps);
			if (comp.extends) extendProps(comp.extends);
			if (comp.mixins) comp.mixins.forEach(extendProps);
		}
		if (!raw && !hasExtends) {
			if (isObject$2(comp)) cache.set(comp, EMPTY_ARR);
			return EMPTY_ARR;
		}
		if (isArray$2(raw)) for (let i = 0; i < raw.length; i++) {
			const normalizedKey = camelize$1(raw[i]);
			if (validatePropName(normalizedKey)) normalized[normalizedKey] = EMPTY_OBJ;
		}
		else if (raw) for (const key in raw) {
			const normalizedKey = camelize$1(key);
			if (validatePropName(normalizedKey)) {
				const opt = raw[key];
				const prop = normalized[normalizedKey] = isArray$2(opt) || isFunction$3(opt) ? { type: opt } : extend$2({}, opt);
				const propType = prop.type;
				let shouldCast = false;
				let shouldCastTrue = true;
				if (isArray$2(propType)) for (let index = 0; index < propType.length; ++index) {
					const type = propType[index];
					const typeName = isFunction$3(type) && type.name;
					if (typeName === "Boolean") {
						shouldCast = true;
						break;
					} else if (typeName === "String") shouldCastTrue = false;
				}
				else shouldCast = isFunction$3(propType) && propType.name === "Boolean";
				prop[0] = shouldCast;
				prop[1] = shouldCastTrue;
				if (shouldCast || hasOwn(prop, "default")) needCastKeys.push(normalizedKey);
			}
		}
		const res = [normalized, needCastKeys];
		if (isObject$2(comp)) cache.set(comp, res);
		return res;
	}
	function validatePropName(key) {
		if (key[0] !== "$" && !isReservedProp(key)) return true;
		return false;
	}
	var isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
	var normalizeSlotValue = (value) => isArray$2(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
	var normalizeSlot = (key, rawSlot, ctx) => {
		if (rawSlot._n) return rawSlot;
		const normalized = withCtx((...args) => {
			return normalizeSlotValue(rawSlot(...args));
		}, ctx);
		normalized._c = false;
		return normalized;
	};
	var normalizeObjectSlots = (rawSlots, slots, instance) => {
		const ctx = rawSlots._ctx;
		for (const key in rawSlots) {
			if (isInternalKey(key)) continue;
			const value = rawSlots[key];
			if (isFunction$3(value)) slots[key] = normalizeSlot(key, value, ctx);
			else if (value != null) {
				const normalized = normalizeSlotValue(value);
				slots[key] = () => normalized;
			}
		}
	};
	var normalizeVNodeSlots = (instance, children) => {
		const normalized = normalizeSlotValue(children);
		instance.slots.default = () => normalized;
	};
	var assignSlots = (slots, children, optimized) => {
		for (const key in children) if (optimized || !isInternalKey(key)) slots[key] = children[key];
	};
	var initSlots = (instance, children, optimized) => {
		const slots = instance.slots = createInternalObject();
		if (instance.vnode.shapeFlag & 32) {
			const type = children._;
			if (type) {
				assignSlots(slots, children, optimized);
				if (optimized) def(slots, "_", type, true);
			} else normalizeObjectSlots(children, slots);
		} else if (children) normalizeVNodeSlots(instance, children);
	};
	var updateSlots = (instance, children, optimized) => {
		const { vnode, slots } = instance;
		let needDeletionCheck = true;
		let deletionComparisonTarget = EMPTY_OBJ;
		if (vnode.shapeFlag & 32) {
			const type = children._;
			if (type) {
				if (optimized && type === 1) needDeletionCheck = false;
				else assignSlots(slots, children, optimized);
			} else {
				needDeletionCheck = !children.$stable;
				normalizeObjectSlots(children, slots);
			}
			deletionComparisonTarget = children;
		} else if (children) {
			normalizeVNodeSlots(instance, children);
			deletionComparisonTarget = { default: 1 };
		}
		if (needDeletionCheck) {
			for (const key in slots) if (!isInternalKey(key) && deletionComparisonTarget[key] == null) delete slots[key];
		}
	};
	var queuePostRenderEffect = queueEffectWithSuspense;
	function createRenderer(options) {
		return baseCreateRenderer(options);
	}
	function baseCreateRenderer(options, createHydrationFns) {
		const target = getGlobalThis();
		target.__VUE__ = true;
		const { insert: hostInsert, remove: hostRemove, patchProp: hostPatchProp, createElement: hostCreateElement, createText: hostCreateText, createComment: hostCreateComment, setText: hostSetText, setElementText: hostSetElementText, parentNode: hostParentNode, nextSibling: hostNextSibling, setScopeId: hostSetScopeId = NOOP, insertStaticContent: hostInsertStaticContent } = options;
		const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
			if (n1 === n2) return;
			if (n1 && !isSameVNodeType(n1, n2)) {
				anchor = getNextHostNode(n1);
				unmount(n1, parentComponent, parentSuspense, true);
				n1 = null;
			}
			if (n2.patchFlag === -2) {
				optimized = false;
				n2.dynamicChildren = null;
			}
			const { type, ref, shapeFlag } = n2;
			switch (type) {
				case Text:
					processText(n1, n2, container, anchor);
					break;
				case Comment:
					processCommentNode(n1, n2, container, anchor);
					break;
				case Static:
					if (n1 == null) mountStaticNode(n2, container, anchor, namespace);
					break;
				case Fragment:
					processFragment(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					break;
				default: if (shapeFlag & 1) processElement(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else if (shapeFlag & 6) processComponent(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else if (shapeFlag & 64) type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
				else if (shapeFlag & 128) type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
			}
			if (ref != null && parentComponent) setRef(ref, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
			else if (ref == null && n1 && n1.ref != null) setRef(n1.ref, null, parentSuspense, n1, true);
		};
		const processText = (n1, n2, container, anchor) => {
			if (n1 == null) hostInsert(n2.el = hostCreateText(n2.children), container, anchor);
			else {
				const el = n2.el = n1.el;
				if (n2.children !== n1.children) hostSetText(el, n2.children);
			}
		};
		const processCommentNode = (n1, n2, container, anchor) => {
			if (n1 == null) hostInsert(n2.el = hostCreateComment(n2.children || ""), container, anchor);
			else n2.el = n1.el;
		};
		const mountStaticNode = (n2, container, anchor, namespace) => {
			[n2.el, n2.anchor] = hostInsertStaticContent(n2.children, container, anchor, namespace, n2.el, n2.anchor);
		};
		const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
			let next;
			while (el && el !== anchor) {
				next = hostNextSibling(el);
				hostInsert(el, container, nextSibling);
				el = next;
			}
			hostInsert(anchor, container, nextSibling);
		};
		const removeStaticNode = ({ el, anchor }) => {
			let next;
			while (el && el !== anchor) {
				next = hostNextSibling(el);
				hostRemove(el);
				el = next;
			}
			hostRemove(anchor);
		};
		const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			if (n2.type === "svg") namespace = "svg";
			else if (n2.type === "math") namespace = "mathml";
			if (n1 == null) mountElement(n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else {
				const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
				try {
					if (customElement) customElement._beginPatch();
					patchElement(n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				} finally {
					if (customElement) customElement._endPatch();
				}
			}
		};
		const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			let el;
			let vnodeHook;
			const { props, shapeFlag, transition, dirs } = vnode;
			el = vnode.el = hostCreateElement(vnode.type, namespace, props && props.is, props);
			if (shapeFlag & 8) hostSetElementText(el, vnode.children);
			else if (shapeFlag & 16) mountChildren(vnode.children, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(vnode, namespace), slotScopeIds, optimized);
			if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "created");
			setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
			if (props) {
				for (const key in props) if (key !== "value" && !isReservedProp(key)) hostPatchProp(el, key, null, props[key], namespace, parentComponent);
				if ("value" in props) hostPatchProp(el, "value", null, props.value, namespace);
				if (vnodeHook = props.onVnodeBeforeMount) invokeVNodeHook(vnodeHook, parentComponent, vnode);
			}
			if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
			const needCallTransitionHooks = needTransition(parentSuspense, transition);
			if (needCallTransitionHooks) transition.beforeEnter(el);
			hostInsert(el, container, anchor);
			if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) queuePostRenderEffect(() => {
				try {
					vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
					needCallTransitionHooks && transition.enter(el);
					dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
				} finally {}
			}, parentSuspense);
		};
		const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
			if (scopeId) hostSetScopeId(el, scopeId);
			if (slotScopeIds) for (let i = 0; i < slotScopeIds.length; i++) hostSetScopeId(el, slotScopeIds[i]);
			if (parentComponent) {
				let subTree = parentComponent.subTree;
				if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
					const parentVNode = parentComponent.vnode;
					setScopeId(el, parentVNode, parentVNode.scopeId, parentVNode.slotScopeIds, parentComponent.parent);
				}
			}
		};
		const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
			for (let i = start; i < children.length; i++) {
				const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
				patch(null, child, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
		};
		const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			const el = n2.el = n1.el;
			let { patchFlag, dynamicChildren, dirs } = n2;
			patchFlag |= n1.patchFlag & 16;
			const oldProps = n1.props || EMPTY_OBJ;
			const newProps = n2.props || EMPTY_OBJ;
			let vnodeHook;
			parentComponent && toggleRecurse(parentComponent, false);
			if (vnodeHook = newProps.onVnodeBeforeUpdate) invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
			if (dirs) invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
			parentComponent && toggleRecurse(parentComponent, true);
			if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) hostSetElementText(el, "");
			if (dynamicChildren) patchBlockChildren(n1.dynamicChildren, dynamicChildren, el, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds);
			else if (!optimized) patchChildren(n1, n2, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds, false);
			if (patchFlag > 0) {
				if (patchFlag & 16) patchProps(el, oldProps, newProps, parentComponent, namespace);
				else {
					if (patchFlag & 2) {
						if (oldProps.class !== newProps.class) hostPatchProp(el, "class", null, newProps.class, namespace);
					}
					if (patchFlag & 4) hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
					if (patchFlag & 8) {
						const propsToUpdate = n2.dynamicProps;
						for (let i = 0; i < propsToUpdate.length; i++) {
							const key = propsToUpdate[i];
							const prev = oldProps[key];
							const next = newProps[key];
							if (next !== prev || key === "value") hostPatchProp(el, key, prev, next, namespace, parentComponent);
						}
					}
				}
				if (patchFlag & 1) {
					if (n1.children !== n2.children) hostSetElementText(el, n2.children);
				}
			} else if (!optimized && dynamicChildren == null) patchProps(el, oldProps, newProps, parentComponent, namespace);
			if ((vnodeHook = newProps.onVnodeUpdated) || dirs) queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
				dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
			}, parentSuspense);
		};
		const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
			for (let i = 0; i < newChildren.length; i++) {
				const oldVNode = oldChildren[i];
				const newVNode = newChildren[i];
				const container = oldVNode.el && (oldVNode.type === Fragment || !isSameVNodeType(oldVNode, newVNode) || oldVNode.shapeFlag & 198) ? hostParentNode(oldVNode.el) : fallbackContainer;
				patch(oldVNode, newVNode, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, true);
			}
		};
		const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
			if (oldProps !== newProps) {
				if (oldProps !== EMPTY_OBJ) {
					for (const key in oldProps) if (!isReservedProp(key) && !(key in newProps)) hostPatchProp(el, key, oldProps[key], null, namespace, parentComponent);
				}
				for (const key in newProps) {
					if (isReservedProp(key)) continue;
					const next = newProps[key];
					const prev = oldProps[key];
					if (next !== prev && key !== "value") hostPatchProp(el, key, prev, next, namespace, parentComponent);
				}
				if ("value" in newProps) hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
			}
		};
		const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
			const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
			let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
			if (fragmentSlotScopeIds) slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
			if (n1 == null) {
				hostInsert(fragmentStartAnchor, container, anchor);
				hostInsert(fragmentEndAnchor, container, anchor);
				mountChildren(n2.children || [], container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			} else if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
				patchBlockChildren(n1.dynamicChildren, dynamicChildren, container, parentComponent, parentSuspense, namespace, slotScopeIds);
				if (n2.key != null || parentComponent && n2 === parentComponent.subTree) traverseStaticChildren(n1, n2, true);
			} else patchChildren(n1, n2, container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		};
		const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			n2.slotScopeIds = slotScopeIds;
			if (n1 == null) {
				if (n2.shapeFlag & 512) parentComponent.ctx.activate(n2, container, anchor, namespace, optimized);
				else mountComponent(n2, container, anchor, parentComponent, parentSuspense, namespace, optimized);
			} else updateComponent(n1, n2, optimized);
		};
		const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
			const instance = initialVNode.component = createComponentInstance(initialVNode, parentComponent, parentSuspense);
			if (isKeepAlive(initialVNode)) instance.ctx.renderer = internals;
			setupComponent(instance, false, optimized);
			if (instance.asyncDep) {
				parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized);
				if (!initialVNode.el) {
					const placeholder = instance.subTree = createVNode(Comment);
					processCommentNode(null, placeholder, container, anchor);
					initialVNode.placeholder = placeholder.el;
				}
			} else setupRenderEffect(instance, initialVNode, container, anchor, parentSuspense, namespace, optimized);
		};
		const updateComponent = (n1, n2, optimized) => {
			const instance = n2.component = n1.component;
			if (shouldUpdateComponent(n1, n2, optimized)) {
				if (instance.asyncDep && !instance.asyncResolved) {
					updateComponentPreRender(instance, n2, optimized);
					return;
				} else {
					instance.next = n2;
					instance.update();
				}
			} else {
				n2.el = n1.el;
				instance.vnode = n2;
			}
		};
		const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
			const componentUpdateFn = () => {
				if (!instance.isMounted) {
					let vnodeHook;
					const { el, props } = initialVNode;
					const { bm, m, parent, root, type } = instance;
					const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
					toggleRecurse(instance, false);
					if (bm) invokeArrayFns$1(bm);
					if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) invokeVNodeHook(vnodeHook, parent, initialVNode);
					toggleRecurse(instance, true);
					if (el && hydrateNode) {
						const hydrateSubTree = () => {
							instance.subTree = renderComponentRoot(instance);
							hydrateNode(el, instance.subTree, instance, parentSuspense, null);
						};
						if (isAsyncWrapperVNode && type.__asyncHydrate) type.__asyncHydrate(el, instance, hydrateSubTree);
						else hydrateSubTree();
					} else {
						if (root.ce && root.ce._hasShadowRoot()) root.ce._injectChildStyle(type, instance.parent ? instance.parent.type : void 0);
						const subTree = instance.subTree = renderComponentRoot(instance);
						patch(null, subTree, container, anchor, instance, parentSuspense, namespace);
						initialVNode.el = subTree.el;
					}
					if (m) queuePostRenderEffect(m, parentSuspense);
					if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
						const scopedInitialVNode = initialVNode;
						queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode), parentSuspense);
					}
					if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) instance.a && queuePostRenderEffect(instance.a, parentSuspense);
					instance.isMounted = true;
					initialVNode = container = anchor = null;
				} else {
					let { next, bu, u, parent, vnode } = instance;
					{
						const nonHydratedAsyncRoot = locateNonHydratedAsyncRoot(instance);
						if (nonHydratedAsyncRoot) {
							if (next) {
								next.el = vnode.el;
								updateComponentPreRender(instance, next, optimized);
							}
							nonHydratedAsyncRoot.asyncDep.then(() => {
								queuePostRenderEffect(() => {
									if (!instance.isUnmounted) update();
								}, parentSuspense);
							});
							return;
						}
					}
					let originNext = next;
					let vnodeHook;
					toggleRecurse(instance, false);
					if (next) {
						next.el = vnode.el;
						updateComponentPreRender(instance, next, optimized);
					} else next = vnode;
					if (bu) invokeArrayFns$1(bu);
					if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) invokeVNodeHook(vnodeHook, parent, next, vnode);
					toggleRecurse(instance, true);
					const nextTree = renderComponentRoot(instance);
					const prevTree = instance.subTree;
					instance.subTree = nextTree;
					patch(prevTree, nextTree, hostParentNode(prevTree.el), getNextHostNode(prevTree), instance, parentSuspense, namespace);
					next.el = nextTree.el;
					if (originNext === null) updateHOCHostEl(instance, nextTree.el);
					if (u) queuePostRenderEffect(u, parentSuspense);
					if (vnodeHook = next.props && next.props.onVnodeUpdated) queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, next, vnode), parentSuspense);
				}
			};
			instance.scope.on();
			const effect = instance.effect = new ReactiveEffect(componentUpdateFn);
			instance.scope.off();
			const update = instance.update = effect.run.bind(effect);
			const job = instance.job = effect.runIfDirty.bind(effect);
			job.i = instance;
			job.id = instance.uid;
			effect.scheduler = () => queueJob(job);
			toggleRecurse(instance, true);
			update();
		};
		const updateComponentPreRender = (instance, nextVNode, optimized) => {
			nextVNode.component = instance;
			const prevProps = instance.vnode.props;
			instance.vnode = nextVNode;
			instance.next = null;
			updateProps(instance, nextVNode.props, prevProps, optimized);
			updateSlots(instance, nextVNode.children, optimized);
			pauseTracking();
			flushPreFlushCbs(instance);
			resetTracking();
		};
		const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
			const c1 = n1 && n1.children;
			const prevShapeFlag = n1 ? n1.shapeFlag : 0;
			const c2 = n2.children;
			const { patchFlag, shapeFlag } = n2;
			if (patchFlag > 0) {
				if (patchFlag & 128) {
					patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					return;
				} else if (patchFlag & 256) {
					patchUnkeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					return;
				}
			}
			if (shapeFlag & 8) {
				if (prevShapeFlag & 16) unmountChildren(c1, parentComponent, parentSuspense);
				if (c2 !== c1) hostSetElementText(container, c2);
			} else if (prevShapeFlag & 16) {
				if (shapeFlag & 16) patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else unmountChildren(c1, parentComponent, parentSuspense, true);
			} else {
				if (prevShapeFlag & 8) hostSetElementText(container, "");
				if (shapeFlag & 16) mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
		};
		const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			c1 = c1 || EMPTY_ARR;
			c2 = c2 || EMPTY_ARR;
			const oldLength = c1.length;
			const newLength = c2.length;
			const commonLength = Math.min(oldLength, newLength);
			let i = 0;
			for (; i < commonLength; i++) {
				const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
				patch(c1[i], nextChild, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
			if (oldLength > newLength) unmountChildren(c1, parentComponent, parentSuspense, true, false, commonLength);
			else mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, commonLength);
		};
		const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			let i = 0;
			const l2 = c2.length;
			let e1 = c1.length - 1;
			let e2 = l2 - 1;
			while (i <= e1 && i <= e2) {
				const n1 = c1[i];
				const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
				if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else break;
				i++;
			}
			while (i <= e1 && i <= e2) {
				const n1 = c1[e1];
				const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
				if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else break;
				e1--;
				e2--;
			}
			if (i > e1) {
				if (i <= e2) {
					const nextPos = e2 + 1;
					const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
					while (i <= e2) {
						patch(null, c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]), container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
						i++;
					}
				}
			} else if (i > e2) while (i <= e1) {
				unmount(c1[i], parentComponent, parentSuspense, true);
				i++;
			}
			else {
				const s1 = i;
				const s2 = i;
				const keyToNewIndexMap = /* @__PURE__ */ new Map();
				for (i = s2; i <= e2; i++) {
					const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
					if (nextChild.key != null) keyToNewIndexMap.set(nextChild.key, i);
				}
				let j;
				let patched = 0;
				const toBePatched = e2 - s2 + 1;
				let moved = false;
				let maxNewIndexSoFar = 0;
				const newIndexToOldIndexMap = new Array(toBePatched);
				for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
				for (i = s1; i <= e1; i++) {
					const prevChild = c1[i];
					if (patched >= toBePatched) {
						unmount(prevChild, parentComponent, parentSuspense, true);
						continue;
					}
					let newIndex;
					if (prevChild.key != null) newIndex = keyToNewIndexMap.get(prevChild.key);
					else for (j = s2; j <= e2; j++) if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
						newIndex = j;
						break;
					}
					if (newIndex === void 0) unmount(prevChild, parentComponent, parentSuspense, true);
					else {
						newIndexToOldIndexMap[newIndex - s2] = i + 1;
						if (newIndex >= maxNewIndexSoFar) maxNewIndexSoFar = newIndex;
						else moved = true;
						patch(prevChild, c2[newIndex], container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
						patched++;
					}
				}
				const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
				j = increasingNewIndexSequence.length - 1;
				for (i = toBePatched - 1; i >= 0; i--) {
					const nextIndex = s2 + i;
					const nextChild = c2[nextIndex];
					const anchorVNode = c2[nextIndex + 1];
					const anchor = nextIndex + 1 < l2 ? anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode) : parentAnchor;
					if (newIndexToOldIndexMap[i] === 0) patch(null, nextChild, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					else if (moved) {
						if (j < 0 || i !== increasingNewIndexSequence[j]) move(nextChild, container, anchor, 2);
						else j--;
					}
				}
			}
		};
		const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
			const { el, type, transition, children, shapeFlag } = vnode;
			if (shapeFlag & 6) {
				move(vnode.component.subTree, container, anchor, moveType);
				return;
			}
			if (shapeFlag & 128) {
				vnode.suspense.move(container, anchor, moveType);
				return;
			}
			if (shapeFlag & 64) {
				type.move(vnode, container, anchor, internals);
				return;
			}
			if (type === Fragment) {
				hostInsert(el, container, anchor);
				for (let i = 0; i < children.length; i++) move(children[i], container, anchor, moveType);
				hostInsert(vnode.anchor, container, anchor);
				return;
			}
			if (type === Static) {
				moveStaticNode(vnode, container, anchor);
				return;
			}
			if (moveType !== 2 && shapeFlag & 1 && transition) {
				if (moveType === 0) {
					transition.beforeEnter(el);
					hostInsert(el, container, anchor);
					queuePostRenderEffect(() => transition.enter(el), parentSuspense);
				} else {
					const { leave, delayLeave, afterLeave } = transition;
					const remove2 = () => {
						if (vnode.ctx.isUnmounted) hostRemove(el);
						else hostInsert(el, container, anchor);
					};
					const performLeave = () => {
						if (el._isLeaving) el[leaveCbKey](true);
						leave(el, () => {
							remove2();
							afterLeave && afterLeave();
						});
					};
					if (delayLeave) delayLeave(el, remove2, performLeave);
					else performLeave();
				}
			} else hostInsert(el, container, anchor);
		};
		const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
			const { type, props, ref, children, dynamicChildren, shapeFlag, patchFlag, dirs, cacheIndex, memo } = vnode;
			if (patchFlag === -2) optimized = false;
			if (ref != null) {
				pauseTracking();
				setRef(ref, null, parentSuspense, vnode, true);
				resetTracking();
			}
			if (cacheIndex != null) parentComponent.renderCache[cacheIndex] = void 0;
			if (shapeFlag & 256) {
				parentComponent.ctx.deactivate(vnode);
				return;
			}
			const shouldInvokeDirs = shapeFlag & 1 && dirs;
			const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
			let vnodeHook;
			if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) invokeVNodeHook(vnodeHook, parentComponent, vnode);
			if (shapeFlag & 6) unmountComponent(vnode.component, parentSuspense, doRemove);
			else {
				if (shapeFlag & 128) {
					vnode.suspense.unmount(parentSuspense, doRemove);
					return;
				}
				if (shouldInvokeDirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
				if (shapeFlag & 64) vnode.type.remove(vnode, parentComponent, parentSuspense, internals, doRemove);
				else if (dynamicChildren && !dynamicChildren.hasOnce && (type !== Fragment || patchFlag > 0 && patchFlag & 64)) unmountChildren(dynamicChildren, parentComponent, parentSuspense, false, true);
				else if (type === Fragment && patchFlag & 384 || !optimized && shapeFlag & 16) unmountChildren(children, parentComponent, parentSuspense);
				if (doRemove) remove(vnode);
			}
			const shouldInvalidateMemo = memo != null && cacheIndex == null;
			if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
				shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
				if (shouldInvalidateMemo) vnode.el = null;
			}, parentSuspense);
		};
		const remove = (vnode) => {
			const { type, el, anchor, transition } = vnode;
			if (type === Fragment) {
				removeFragment(el, anchor);
				return;
			}
			if (type === Static) {
				removeStaticNode(vnode);
				return;
			}
			const performRemove = () => {
				hostRemove(el);
				if (transition && !transition.persisted && transition.afterLeave) transition.afterLeave();
			};
			if (vnode.shapeFlag & 1 && transition && !transition.persisted) {
				const { leave, delayLeave } = transition;
				const performLeave = () => leave(el, performRemove);
				if (delayLeave) delayLeave(vnode.el, performRemove, performLeave);
				else performLeave();
			} else performRemove();
		};
		const removeFragment = (cur, end) => {
			let next;
			while (cur !== end) {
				next = hostNextSibling(cur);
				hostRemove(cur);
				cur = next;
			}
			hostRemove(end);
		};
		const unmountComponent = (instance, parentSuspense, doRemove) => {
			const { bum, scope, job, subTree, um, m, a } = instance;
			invalidateMount(m);
			invalidateMount(a);
			if (bum) invokeArrayFns$1(bum);
			scope.stop();
			if (job) {
				job.flags |= 8;
				unmount(subTree, instance, parentSuspense, doRemove);
			}
			if (um) queuePostRenderEffect(um, parentSuspense);
			queuePostRenderEffect(() => {
				instance.isUnmounted = true;
			}, parentSuspense);
		};
		const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
			for (let i = start; i < children.length; i++) unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
		};
		const getNextHostNode = (vnode) => {
			if (vnode.shapeFlag & 6) return getNextHostNode(vnode.component.subTree);
			if (vnode.shapeFlag & 128) return vnode.suspense.next();
			const el = hostNextSibling(vnode.anchor || vnode.el);
			const teleportEnd = el && el[TeleportEndKey];
			return teleportEnd ? hostNextSibling(teleportEnd) : el;
		};
		let isFlushing = false;
		const render = (vnode, container, namespace) => {
			let instance;
			if (vnode == null) {
				if (container._vnode) {
					unmount(container._vnode, null, null, true);
					instance = container._vnode.component;
				}
			} else patch(container._vnode || null, vnode, container, null, null, null, namespace);
			container._vnode = vnode;
			if (!isFlushing) {
				isFlushing = true;
				flushPreFlushCbs(instance);
				flushPostFlushCbs();
				isFlushing = false;
			}
		};
		const internals = {
			p: patch,
			um: unmount,
			m: move,
			r: remove,
			mt: mountComponent,
			mc: mountChildren,
			pc: patchChildren,
			pbc: patchBlockChildren,
			n: getNextHostNode,
			o: options
		};
		let hydrate;
		let hydrateNode;
		if (createHydrationFns) [hydrate, hydrateNode] = createHydrationFns(internals);
		return {
			render,
			hydrate,
			createApp: createAppAPI(render, hydrate)
		};
	}
	function resolveChildrenNamespace({ type, props }, currentNamespace) {
		return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
	}
	function toggleRecurse({ effect, job }, allowed) {
		if (allowed) {
			effect.flags |= 32;
			job.flags |= 4;
		} else {
			effect.flags &= -33;
			job.flags &= -5;
		}
	}
	function needTransition(parentSuspense, transition) {
		return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
	}
	function traverseStaticChildren(n1, n2, shallow = false) {
		const ch1 = n1.children;
		const ch2 = n2.children;
		if (isArray$2(ch1) && isArray$2(ch2)) for (let i = 0; i < ch1.length; i++) {
			const c1 = ch1[i];
			let c2 = ch2[i];
			if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
				if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
					c2 = ch2[i] = cloneIfMounted(ch2[i]);
					c2.el = c1.el;
				}
				if (!shallow && c2.patchFlag !== -2) traverseStaticChildren(c1, c2);
			}
			if (c2.type === Text) {
				if (c2.patchFlag === -1) c2 = ch2[i] = cloneIfMounted(c2);
				c2.el = c1.el;
			}
			if (c2.type === Comment && !c2.el) c2.el = c1.el;
		}
	}
	function getSequence(arr) {
		const p = arr.slice();
		const result = [0];
		let i, j, u, v, c;
		const len = arr.length;
		for (i = 0; i < len; i++) {
			const arrI = arr[i];
			if (arrI !== 0) {
				j = result[result.length - 1];
				if (arr[j] < arrI) {
					p[i] = j;
					result.push(i);
					continue;
				}
				u = 0;
				v = result.length - 1;
				while (u < v) {
					c = u + v >> 1;
					if (arr[result[c]] < arrI) u = c + 1;
					else v = c;
				}
				if (arrI < arr[result[u]]) {
					if (u > 0) p[i] = result[u - 1];
					result[u] = i;
				}
			}
		}
		u = result.length;
		v = result[u - 1];
		while (u-- > 0) {
			result[u] = v;
			v = p[v];
		}
		return result;
	}
	function locateNonHydratedAsyncRoot(instance) {
		const subComponent = instance.subTree.component;
		if (subComponent) {
			if (subComponent.asyncDep && !subComponent.asyncResolved) return subComponent;
			else return locateNonHydratedAsyncRoot(subComponent);
		}
	}
	function invalidateMount(hooks) {
		if (hooks) for (let i = 0; i < hooks.length; i++) hooks[i].flags |= 8;
	}
	function resolveAsyncComponentPlaceholder(anchorVnode) {
		if (anchorVnode.placeholder) return anchorVnode.placeholder;
		const instance = anchorVnode.component;
		if (instance) return resolveAsyncComponentPlaceholder(instance.subTree);
		return null;
	}
	var isSuspense = (type) => type.__isSuspense;
	function queueEffectWithSuspense(fn, suspense) {
		if (suspense && suspense.pendingBranch) {
			if (isArray$2(fn)) suspense.effects.push(...fn);
			else suspense.effects.push(fn);
		} else queuePostFlushCb(fn);
	}
	var Fragment = /* @__PURE__ */ Symbol.for("v-fgt");
	var Text = /* @__PURE__ */ Symbol.for("v-txt");
	var Comment = /* @__PURE__ */ Symbol.for("v-cmt");
	var Static = /* @__PURE__ */ Symbol.for("v-stc");
	var blockStack = [];
	var currentBlock = null;
	function openBlock(disableTracking = false) {
		blockStack.push(currentBlock = disableTracking ? null : []);
	}
	function closeBlock() {
		blockStack.pop();
		currentBlock = blockStack[blockStack.length - 1] || null;
	}
	var isBlockTreeEnabled = 1;
	function setBlockTracking(value, inVOnce = false) {
		isBlockTreeEnabled += value;
		if (value < 0 && currentBlock && inVOnce) currentBlock.hasOnce = true;
	}
	function setupBlock(vnode) {
		vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
		closeBlock();
		if (isBlockTreeEnabled > 0 && currentBlock) currentBlock.push(vnode);
		return vnode;
	}
	function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
		return setupBlock(createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, true));
	}
	function createBlock(type, props, children, patchFlag, dynamicProps) {
		return setupBlock(createVNode(type, props, children, patchFlag, dynamicProps, true));
	}
	function isVNode(value) {
		return value ? value.__v_isVNode === true : false;
	}
	function isSameVNodeType(n1, n2) {
		return n1.type === n2.type && n1.key === n2.key;
	}
	var normalizeKey = ({ key }) => key != null ? key : null;
	var normalizeRef = ({ ref, ref_key, ref_for }) => {
		if (typeof ref === "number") ref = "" + ref;
		return ref != null ? isString$2(ref) || /* @__PURE__ */ isRef(ref) || isFunction$3(ref) ? {
			i: currentRenderingInstance,
			r: ref,
			k: ref_key,
			f: !!ref_for
		} : ref : null;
	};
	function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
		const vnode = {
			__v_isVNode: true,
			__v_skip: true,
			type,
			props,
			key: props && normalizeKey(props),
			ref: props && normalizeRef(props),
			scopeId: currentScopeId,
			slotScopeIds: null,
			children,
			component: null,
			suspense: null,
			ssContent: null,
			ssFallback: null,
			dirs: null,
			transition: null,
			el: null,
			anchor: null,
			target: null,
			targetStart: null,
			targetAnchor: null,
			staticCount: 0,
			shapeFlag,
			patchFlag,
			dynamicProps,
			dynamicChildren: null,
			appContext: null,
			ctx: currentRenderingInstance
		};
		if (needFullChildrenNormalization) {
			normalizeChildren(vnode, children);
			if (shapeFlag & 128) type.normalize(vnode);
		} else if (children) vnode.shapeFlag |= isString$2(children) ? 8 : 16;
		if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock && (vnode.patchFlag > 0 || shapeFlag & 6) && vnode.patchFlag !== 32) currentBlock.push(vnode);
		return vnode;
	}
	var createVNode = _createVNode;
	function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
		if (!type || type === NULL_DYNAMIC_COMPONENT) type = Comment;
		if (isVNode(type)) {
			const cloned = cloneVNode(type, props, true);
			if (children) normalizeChildren(cloned, children);
			if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
				if (cloned.shapeFlag & 6) currentBlock[currentBlock.indexOf(type)] = cloned;
				else currentBlock.push(cloned);
			}
			cloned.patchFlag = -2;
			return cloned;
		}
		if (isClassComponent(type)) type = type.__vccOpts;
		if (props) {
			props = guardReactiveProps(props);
			let { class: klass, style } = props;
			if (klass && !isString$2(klass)) props.class = normalizeClass(klass);
			if (isObject$2(style)) {
				if (/* @__PURE__ */ isProxy(style) && !isArray$2(style)) style = extend$2({}, style);
				props.style = normalizeStyle(style);
			}
		}
		const shapeFlag = isString$2(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject$2(type) ? 4 : isFunction$3(type) ? 2 : 0;
		return createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, isBlockNode, true);
	}
	function guardReactiveProps(props) {
		if (!props) return null;
		return /* @__PURE__ */ isProxy(props) || isInternalObject(props) ? extend$2({}, props) : props;
	}
	function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
		const { props, ref, patchFlag, children, transition } = vnode;
		const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
		const cloned = {
			__v_isVNode: true,
			__v_skip: true,
			type: vnode.type,
			props: mergedProps,
			key: mergedProps && normalizeKey(mergedProps),
			ref: extraProps && extraProps.ref ? mergeRef && ref ? isArray$2(ref) ? ref.concat(normalizeRef(extraProps)) : [ref, normalizeRef(extraProps)] : normalizeRef(extraProps) : ref,
			scopeId: vnode.scopeId,
			slotScopeIds: vnode.slotScopeIds,
			children,
			target: vnode.target,
			targetStart: vnode.targetStart,
			targetAnchor: vnode.targetAnchor,
			staticCount: vnode.staticCount,
			shapeFlag: vnode.shapeFlag,
			patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
			dynamicProps: vnode.dynamicProps,
			dynamicChildren: vnode.dynamicChildren,
			appContext: vnode.appContext,
			dirs: vnode.dirs,
			transition,
			component: vnode.component,
			suspense: vnode.suspense,
			ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
			ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
			placeholder: vnode.placeholder,
			el: vnode.el,
			anchor: vnode.anchor,
			ctx: vnode.ctx,
			ce: vnode.ce
		};
		if (transition && cloneTransition) setTransitionHooks(cloned, transition.clone(cloned));
		return cloned;
	}
	function createTextVNode(text = " ", flag = 0) {
		return createVNode(Text, null, text, flag);
	}
	function createCommentVNode(text = "", asBlock = false) {
		return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
	}
	function normalizeVNode(child) {
		if (child == null || typeof child === "boolean") return createVNode(Comment);
		else if (isArray$2(child)) return createVNode(Fragment, null, child.slice());
		else if (isVNode(child)) return cloneIfMounted(child);
		else return createVNode(Text, null, String(child));
	}
	function cloneIfMounted(child) {
		return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
	}
	function normalizeChildren(vnode, children) {
		let type = 0;
		const { shapeFlag } = vnode;
		if (children == null) children = null;
		else if (isArray$2(children)) type = 16;
		else if (typeof children === "object") {
			if (shapeFlag & 65) {
				const slot = children.default;
				if (slot) {
					slot._c && (slot._d = false);
					normalizeChildren(vnode, slot());
					slot._c && (slot._d = true);
				}
				return;
			} else {
				type = 32;
				const slotFlag = children._;
				if (!slotFlag && !isInternalObject(children)) children._ctx = currentRenderingInstance;
				else if (slotFlag === 3 && currentRenderingInstance) {
					if (currentRenderingInstance.slots._ === 1) children._ = 1;
					else {
						children._ = 2;
						vnode.patchFlag |= 1024;
					}
				}
			}
		} else if (isFunction$3(children)) {
			children = {
				default: children,
				_ctx: currentRenderingInstance
			};
			type = 32;
		} else {
			children = String(children);
			if (shapeFlag & 64) {
				type = 16;
				children = [createTextVNode(children)];
			} else type = 8;
		}
		vnode.children = children;
		vnode.shapeFlag |= type;
	}
	function mergeProps(...args) {
		const ret = {};
		for (let i = 0; i < args.length; i++) {
			const toMerge = args[i];
			for (const key in toMerge) if (key === "class") {
				if (ret.class !== toMerge.class) ret.class = normalizeClass([ret.class, toMerge.class]);
			} else if (key === "style") ret.style = normalizeStyle([ret.style, toMerge.style]);
			else if (isOn$1(key)) {
				const existing = ret[key];
				const incoming = toMerge[key];
				if (incoming && existing !== incoming && !(isArray$2(existing) && existing.includes(incoming))) ret[key] = existing ? [].concat(existing, incoming) : incoming;
				else if (incoming == null && existing == null && !isModelListener$1(key)) ret[key] = incoming;
			} else if (key !== "") ret[key] = toMerge[key];
		}
		return ret;
	}
	function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
		callWithAsyncErrorHandling(hook, instance, 7, [vnode, prevVNode]);
	}
	var emptyAppContext = createAppContext();
	var uid = 0;
	function createComponentInstance(vnode, parent, suspense) {
		const type = vnode.type;
		const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
		const instance = {
			uid: uid++,
			vnode,
			type,
			parent,
			appContext,
			root: null,
			next: null,
			subTree: null,
			effect: null,
			update: null,
			job: null,
			scope: new EffectScope(true),
			render: null,
			proxy: null,
			exposed: null,
			exposeProxy: null,
			withProxy: null,
			provides: parent ? parent.provides : Object.create(appContext.provides),
			ids: parent ? parent.ids : [
				"",
				0,
				0
			],
			accessCache: null,
			renderCache: [],
			components: null,
			directives: null,
			propsOptions: normalizePropsOptions(type, appContext),
			emitsOptions: normalizeEmitsOptions(type, appContext),
			emit: null,
			emitted: null,
			propsDefaults: EMPTY_OBJ,
			inheritAttrs: type.inheritAttrs,
			ctx: EMPTY_OBJ,
			data: EMPTY_OBJ,
			props: EMPTY_OBJ,
			attrs: EMPTY_OBJ,
			slots: EMPTY_OBJ,
			refs: EMPTY_OBJ,
			setupState: EMPTY_OBJ,
			setupContext: null,
			suspense,
			suspenseId: suspense ? suspense.pendingId : 0,
			asyncDep: null,
			asyncResolved: false,
			isMounted: false,
			isUnmounted: false,
			isDeactivated: false,
			bc: null,
			c: null,
			bm: null,
			m: null,
			bu: null,
			u: null,
			um: null,
			bum: null,
			da: null,
			a: null,
			rtg: null,
			rtc: null,
			ec: null,
			sp: null
		};
		instance.ctx = { _: instance };
		instance.root = parent ? parent.root : instance;
		instance.emit = emit.bind(null, instance);
		if (vnode.ce) vnode.ce(instance);
		return instance;
	}
	var currentInstance = null;
	var getCurrentInstance = () => currentInstance || currentRenderingInstance;
	var internalSetCurrentInstance;
	var setInSSRSetupState;
	{
		const g = getGlobalThis();
		const registerGlobalSetter = (key, setter) => {
			let setters;
			if (!(setters = g[key])) setters = g[key] = [];
			setters.push(setter);
			return (v) => {
				if (setters.length > 1) setters.forEach((set) => set(v));
				else setters[0](v);
			};
		};
		internalSetCurrentInstance = registerGlobalSetter(`__VUE_INSTANCE_SETTERS__`, (v) => currentInstance = v);
		setInSSRSetupState = registerGlobalSetter(`__VUE_SSR_SETTERS__`, (v) => isInSSRComponentSetup = v);
	}
	var setCurrentInstance = (instance) => {
		const prev = currentInstance;
		internalSetCurrentInstance(instance);
		instance.scope.on();
		return () => {
			instance.scope.off();
			internalSetCurrentInstance(prev);
		};
	};
	var unsetCurrentInstance = () => {
		currentInstance && currentInstance.scope.off();
		internalSetCurrentInstance(null);
	};
	function isStatefulComponent(instance) {
		return instance.vnode.shapeFlag & 4;
	}
	var isInSSRComponentSetup = false;
	function setupComponent(instance, isSSR = false, optimized = false) {
		isSSR && setInSSRSetupState(isSSR);
		const { props, children } = instance.vnode;
		const isStateful = isStatefulComponent(instance);
		initProps(instance, props, isStateful, isSSR);
		initSlots(instance, children, optimized || isSSR);
		const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
		isSSR && setInSSRSetupState(false);
		return setupResult;
	}
	function setupStatefulComponent(instance, isSSR) {
		const Component = instance.type;
		instance.accessCache = /* @__PURE__ */ Object.create(null);
		instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
		const { setup } = Component;
		if (setup) {
			pauseTracking();
			const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
			const reset = setCurrentInstance(instance);
			const setupResult = callWithErrorHandling(setup, instance, 0, [instance.props, setupContext]);
			const isAsyncSetup = isPromise(setupResult);
			resetTracking();
			reset();
			if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) markAsyncBoundary(instance);
			if (isAsyncSetup) {
				setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
				if (isSSR) return setupResult.then((resolvedResult) => {
					handleSetupResult(instance, resolvedResult, isSSR);
				}).catch((e) => {
					handleError(e, instance, 0);
				});
				else instance.asyncDep = setupResult;
			} else handleSetupResult(instance, setupResult, isSSR);
		} else finishComponentSetup(instance, isSSR);
	}
	function handleSetupResult(instance, setupResult, isSSR) {
		if (isFunction$3(setupResult)) {
			if (instance.type.__ssrInlineRender) instance.ssrRender = setupResult;
			else instance.render = setupResult;
		} else if (isObject$2(setupResult)) instance.setupState = proxyRefs(setupResult);
		finishComponentSetup(instance, isSSR);
	}
	var compile;
	var installWithProxy;
	function finishComponentSetup(instance, isSSR, skipOptions) {
		const Component = instance.type;
		if (!instance.render) {
			if (!isSSR && compile && !Component.render) {
				const template = Component.template || resolveMergedOptions(instance).template;
				if (template) {
					const { isCustomElement, compilerOptions } = instance.appContext.config;
					const { delimiters, compilerOptions: componentCompilerOptions } = Component;
					Component.render = compile(template, extend$2(extend$2({
						isCustomElement,
						delimiters
					}, compilerOptions), componentCompilerOptions));
				}
			}
			instance.render = Component.render || NOOP;
			if (installWithProxy) installWithProxy(instance);
		}
		{
			const reset = setCurrentInstance(instance);
			pauseTracking();
			try {
				applyOptions(instance);
			} finally {
				resetTracking();
				reset();
			}
		}
	}
	var attrsProxyHandlers = { get(target, key) {
		track(target, "get", "");
		return target[key];
	} };
	function createSetupContext(instance) {
		const expose = (exposed) => {
			instance.exposed = exposed || {};
		};
		return {
			attrs: new Proxy(instance.attrs, attrsProxyHandlers),
			slots: instance.slots,
			emit: instance.emit,
			expose
		};
	}
	function getComponentPublicInstance(instance) {
		if (instance.exposed) return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
			get(target, key) {
				if (key in target) return target[key];
				else if (key in publicPropertiesMap) return publicPropertiesMap[key](instance);
			},
			has(target, key) {
				return key in target || key in publicPropertiesMap;
			}
		}));
		else return instance.proxy;
	}
	function getComponentName(Component, includeInferred = true) {
		return isFunction$3(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
	}
	function isClassComponent(value) {
		return isFunction$3(value) && "__vccOpts" in value;
	}
	var computed = (getterOrOptions, debugOptions) => {
		return /* @__PURE__ */ computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
	};
	function h$1(type, propsOrChildren, children) {
		try {
			setBlockTracking(-1);
			const l = arguments.length;
			if (l === 2) {
				if (isObject$2(propsOrChildren) && !isArray$2(propsOrChildren)) {
					if (isVNode(propsOrChildren)) return createVNode(type, null, [propsOrChildren]);
					return createVNode(type, propsOrChildren);
				} else return createVNode(type, null, propsOrChildren);
			} else {
				if (l > 3) children = Array.prototype.slice.call(arguments, 2);
				else if (l === 3 && isVNode(children)) children = [children];
				return createVNode(type, propsOrChildren, children);
			}
		} finally {
			setBlockTracking(1);
		}
	}
	var version = "3.5.33";
	// node_modules/@vue/runtime-dom/node_modules/@vue/shared/dist/shared.esm-bundler.js
	/**
	* @vue/shared v3.5.33
	* (c) 2018-present Yuxi (Evan) You and Vue contributors
	* @license MIT
	**/
	// @__NO_SIDE_EFFECTS__
	function makeMap(str) {
		const map = /* @__PURE__ */ Object.create(null);
		for (const key of str.split(",")) map[key] = 1;
		return (val) => val in map;
	}
	var isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
	var isModelListener = (key) => key.startsWith("onUpdate:");
	var extend$1 = Object.assign;
	var isArray$1 = Array.isArray;
	var isSet = (val) => toTypeString(val) === "[object Set]";
	var isDate$1 = (val) => toTypeString(val) === "[object Date]";
	var isFunction$2 = (val) => typeof val === "function";
	var isString$1 = (val) => typeof val === "string";
	var isSymbol = (val) => typeof val === "symbol";
	var isObject$1 = (val) => val !== null && typeof val === "object";
	var objectToString = Object.prototype.toString;
	var toTypeString = (value) => objectToString.call(value);
	var cacheStringFunction = (fn) => {
		const cache = /* @__PURE__ */ Object.create(null);
		return ((str) => {
			return cache[str] || (cache[str] = fn(str));
		});
	};
	var camelizeRE = /-\w/g;
	var camelize = cacheStringFunction((str) => {
		return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
	});
	var hyphenateRE = /\B([A-Z])/g;
	var hyphenate = cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
	var capitalize = cacheStringFunction((str) => {
		return str.charAt(0).toUpperCase() + str.slice(1);
	});
	var invokeArrayFns = (fns, ...arg) => {
		for (let i = 0; i < fns.length; i++) fns[i](...arg);
	};
	var looseToNumber = (val) => {
		const n = parseFloat(val);
		return isNaN(n) ? val : n;
	};
	var isSpecialBooleanAttr = /* @__PURE__ */ makeMap(`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`);
	function includeBooleanAttr(value) {
		return !!value || value === "";
	}
	function looseCompareArrays(a, b) {
		if (a.length !== b.length) return false;
		let equal = true;
		for (let i = 0; equal && i < a.length; i++) equal = looseEqual(a[i], b[i]);
		return equal;
	}
	function looseEqual(a, b) {
		if (a === b) return true;
		let aValidType = isDate$1(a);
		let bValidType = isDate$1(b);
		if (aValidType || bValidType) return aValidType && bValidType ? a.getTime() === b.getTime() : false;
		aValidType = isSymbol(a);
		bValidType = isSymbol(b);
		if (aValidType || bValidType) return a === b;
		aValidType = isArray$1(a);
		bValidType = isArray$1(b);
		if (aValidType || bValidType) return aValidType && bValidType ? looseCompareArrays(a, b) : false;
		aValidType = isObject$1(a);
		bValidType = isObject$1(b);
		if (aValidType || bValidType) {
			if (!aValidType || !bValidType) return false;
			if (Object.keys(a).length !== Object.keys(b).length) return false;
			for (const key in a) {
				const aHasKey = a.hasOwnProperty(key);
				const bHasKey = b.hasOwnProperty(key);
				if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key])) return false;
			}
		}
		return String(a) === String(b);
	}
	function looseIndexOf(arr, val) {
		return arr.findIndex((item) => looseEqual(item, val));
	}
	// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
	/**
	* @vue/runtime-dom v3.5.33
	* (c) 2018-present Yuxi (Evan) You and Vue contributors
	* @license MIT
	**/
	var policy = void 0;
	var tt$1 = typeof window !== "undefined" && window.trustedTypes;
	if (tt$1) try {
		policy = /* @__PURE__ */ tt$1.createPolicy("vue", { createHTML: (val) => val });
	} catch (e) {}
	var unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
	var svgNS = "http://www.w3.org/2000/svg";
	var mathmlNS = "http://www.w3.org/1998/Math/MathML";
	var doc = typeof document !== "undefined" ? document : null;
	var templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
	var nodeOps = {
		insert: (child, parent, anchor) => {
			parent.insertBefore(child, anchor || null);
		},
		remove: (child) => {
			const parent = child.parentNode;
			if (parent) parent.removeChild(child);
		},
		createElement: (tag, namespace, is, props) => {
			const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
			if (tag === "select" && props && props.multiple != null) el.setAttribute("multiple", props.multiple);
			return el;
		},
		createText: (text) => doc.createTextNode(text),
		createComment: (text) => doc.createComment(text),
		setText: (node, text) => {
			node.nodeValue = text;
		},
		setElementText: (el, text) => {
			el.textContent = text;
		},
		parentNode: (node) => node.parentNode,
		nextSibling: (node) => node.nextSibling,
		querySelector: (selector) => doc.querySelector(selector),
		setScopeId(el, id) {
			el.setAttribute(id, "");
		},
		insertStaticContent(content, parent, anchor, namespace, start, end) {
			const before = anchor ? anchor.previousSibling : parent.lastChild;
			if (start && (start === end || start.nextSibling)) while (true) {
				parent.insertBefore(start.cloneNode(true), anchor);
				if (start === end || !(start = start.nextSibling)) break;
			}
			else {
				templateContainer.innerHTML = unsafeToTrustedHTML(namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content);
				const template = templateContainer.content;
				if (namespace === "svg" || namespace === "mathml") {
					const wrapper = template.firstChild;
					while (wrapper.firstChild) template.appendChild(wrapper.firstChild);
					template.removeChild(wrapper);
				}
				parent.insertBefore(template, anchor);
			}
			return [before ? before.nextSibling : parent.firstChild, anchor ? anchor.previousSibling : parent.lastChild];
		}
	};
	var vtcKey = /* @__PURE__ */ Symbol("_vtc");
	function patchClass(el, value, isSVG) {
		const transitionClasses = el[vtcKey];
		if (transitionClasses) value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
		if (value == null) el.removeAttribute("class");
		else if (isSVG) el.setAttribute("class", value);
		else el.className = value;
	}
	var vShowOriginalDisplay = /* @__PURE__ */ Symbol("_vod");
	var vShowHidden = /* @__PURE__ */ Symbol("_vsh");
	var vShow = {
		name: "show",
		beforeMount(el, { value }, { transition }) {
			el[vShowOriginalDisplay] = el.style.display === "none" ? "" : el.style.display;
			if (transition && value) transition.beforeEnter(el);
			else setDisplay(el, value);
		},
		mounted(el, { value }, { transition }) {
			if (transition && value) transition.enter(el);
		},
		updated(el, { value, oldValue }, { transition }) {
			if (!value === !oldValue) return;
			if (transition) {
				if (value) {
					transition.beforeEnter(el);
					setDisplay(el, true);
					transition.enter(el);
				} else transition.leave(el, () => {
					setDisplay(el, false);
				});
			} else setDisplay(el, value);
		},
		beforeUnmount(el, { value }) {
			setDisplay(el, value);
		}
	};
	function setDisplay(el, value) {
		el.style.display = value ? el[vShowOriginalDisplay] : "none";
		el[vShowHidden] = !value;
	}
	var CSS_VAR_TEXT = /* @__PURE__ */ Symbol("");
	var displayRE = /(?:^|;)\s*display\s*:/;
	function patchStyle(el, prev, next) {
		const style = el.style;
		const isCssString = isString$1(next);
		let hasControlledDisplay = false;
		if (next && !isCssString) {
			if (prev) {
				if (!isString$1(prev)) {
					for (const key in prev) if (next[key] == null) setStyle(style, key, "");
				} else for (const prevStyle of prev.split(";")) {
					const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
					if (next[key] == null) setStyle(style, key, "");
				}
			}
			for (const key in next) {
				if (key === "display") hasControlledDisplay = true;
				const value = next[key];
				if (value != null) {
					if (!shouldPreserveTextareaResizeStyle(el, key, !isString$1(prev) && prev ? prev[key] : void 0, value)) setStyle(style, key, value);
				} else setStyle(style, key, "");
			}
		} else if (isCssString) {
			if (prev !== next) {
				const cssVarText = style[CSS_VAR_TEXT];
				if (cssVarText) next += ";" + cssVarText;
				style.cssText = next;
				hasControlledDisplay = displayRE.test(next);
			}
		} else if (prev) el.removeAttribute("style");
		if (vShowOriginalDisplay in el) {
			el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
			if (el[vShowHidden]) style.display = "none";
		}
	}
	var importantRE = /\s*!important$/;
	function setStyle(style, name, val) {
		if (isArray$1(val)) val.forEach((v) => setStyle(style, name, v));
		else {
			if (val == null) val = "";
			if (name.startsWith("--")) style.setProperty(name, val);
			else {
				const prefixed = autoPrefix(style, name);
				if (importantRE.test(val)) style.setProperty(hyphenate(prefixed), val.replace(importantRE, ""), "important");
				else style[prefixed] = val;
			}
		}
	}
	var prefixes = [
		"Webkit",
		"Moz",
		"ms"
	];
	var prefixCache = {};
	function autoPrefix(style, rawName) {
		const cached = prefixCache[rawName];
		if (cached) return cached;
		let name = camelize$1(rawName);
		if (name !== "filter" && name in style) return prefixCache[rawName] = name;
		name = capitalize(name);
		for (let i = 0; i < prefixes.length; i++) {
			const prefixed = prefixes[i] + name;
			if (prefixed in style) return prefixCache[rawName] = prefixed;
		}
		return rawName;
	}
	function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
		return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString$1(next) && prev === next;
	}
	var xlinkNS = "http://www.w3.org/1999/xlink";
	function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
		if (isSVG && key.startsWith("xlink:")) {
			if (value == null) el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
			else el.setAttributeNS(xlinkNS, key, value);
		} else if (value == null || isBoolean && !includeBooleanAttr(value)) el.removeAttribute(key);
		else el.setAttribute(key, isBoolean ? "" : isSymbol(value) ? String(value) : value);
	}
	function patchDOMProp(el, key, value, parentComponent, attrName) {
		if (key === "innerHTML" || key === "textContent") {
			if (value != null) el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
			return;
		}
		const tag = el.tagName;
		if (key === "value" && tag !== "PROGRESS" && !tag.includes("-")) {
			const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
			const newValue = value == null ? el.type === "checkbox" ? "on" : "" : String(value);
			if (oldValue !== newValue || !("_value" in el)) el.value = newValue;
			if (value == null) el.removeAttribute(key);
			el._value = value;
			return;
		}
		let needRemove = false;
		if (value === "" || value == null) {
			const type = typeof el[key];
			if (type === "boolean") value = includeBooleanAttr(value);
			else if (value == null && type === "string") {
				value = "";
				needRemove = true;
			} else if (type === "number") {
				value = 0;
				needRemove = true;
			}
		}
		try {
			el[key] = value;
		} catch (e) {}
		needRemove && el.removeAttribute(attrName || key);
	}
	function addEventListener(el, event, handler, options) {
		el.addEventListener(event, handler, options);
	}
	function removeEventListener(el, event, handler, options) {
		el.removeEventListener(event, handler, options);
	}
	var veiKey = /* @__PURE__ */ Symbol("_vei");
	function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
		const invokers = el[veiKey] || (el[veiKey] = {});
		const existingInvoker = invokers[rawName];
		if (nextValue && existingInvoker) existingInvoker.value = nextValue;
		else {
			const [name, options] = parseName(rawName);
			if (nextValue) addEventListener(el, name, invokers[rawName] = createInvoker(nextValue, instance), options);
			else if (existingInvoker) {
				removeEventListener(el, name, existingInvoker, options);
				invokers[rawName] = void 0;
			}
		}
	}
	var optionsModifierRE = /(?:Once|Passive|Capture)$/;
	function parseName(name) {
		let options;
		if (optionsModifierRE.test(name)) {
			options = {};
			let m;
			while (m = name.match(optionsModifierRE)) {
				name = name.slice(0, name.length - m[0].length);
				options[m[0].toLowerCase()] = true;
			}
		}
		return [name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2)), options];
	}
	var cachedNow = 0;
	var p$1 = /* @__PURE__ */ Promise.resolve();
	var getNow = () => cachedNow || (p$1.then(() => cachedNow = 0), cachedNow = Date.now());
	function createInvoker(initialValue, instance) {
		const invoker = (e) => {
			if (!e._vts) e._vts = Date.now();
			else if (e._vts <= invoker.attached) return;
			callWithAsyncErrorHandling(patchStopImmediatePropagation(e, invoker.value), instance, 5, [e]);
		};
		invoker.value = initialValue;
		invoker.attached = getNow();
		return invoker;
	}
	function patchStopImmediatePropagation(e, value) {
		if (isArray$1(value)) {
			const originalStop = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				originalStop.call(e);
				e._stopped = true;
			};
			return value.map((fn) => (e2) => !e2._stopped && fn && fn(e2));
		} else return value;
	}
	var isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
	var patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
		const isSVG = namespace === "svg";
		if (key === "class") patchClass(el, nextValue, isSVG);
		else if (key === "style") patchStyle(el, prevValue, nextValue);
		else if (isOn(key)) {
			if (!isModelListener(key)) patchEvent(el, key, prevValue, nextValue, parentComponent);
		} else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
			patchDOMProp(el, key, nextValue);
			if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
		} else if (el._isVueCE && (shouldSetAsPropForVueCE(el, key) || el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString$1(nextValue)))) patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
		else {
			if (key === "true-value") el._trueValue = nextValue;
			else if (key === "false-value") el._falseValue = nextValue;
			patchAttr(el, key, nextValue, isSVG);
		}
	};
	function shouldSetAsProp(el, key, value, isSVG) {
		if (isSVG) {
			if (key === "innerHTML" || key === "textContent") return true;
			if (key in el && isNativeOn(key) && isFunction$2(value)) return true;
			return false;
		}
		if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") return false;
		if (key === "sandbox" && el.tagName === "IFRAME") return false;
		if (key === "form") return false;
		if (key === "list" && el.tagName === "INPUT") return false;
		if (key === "type" && el.tagName === "TEXTAREA") return false;
		if (key === "width" || key === "height") {
			const tag = el.tagName;
			if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") return false;
		}
		if (isNativeOn(key) && isString$1(value)) return false;
		return key in el;
	}
	function shouldSetAsPropForVueCE(el, key) {
		const props = el._def.props;
		if (!props) return false;
		const camelKey = camelize(key);
		return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
	}
	var getModelAssigner = (vnode) => {
		const fn = vnode.props["onUpdate:modelValue"] || false;
		return isArray$1(fn) ? (value) => invokeArrayFns(fn, value) : fn;
	};
	var assignKey = /* @__PURE__ */ Symbol("_assign");
	var vModelCheckbox = {
		deep: true,
		created(el, _, vnode) {
			el[assignKey] = getModelAssigner(vnode);
			addEventListener(el, "change", () => {
				const modelValue = el._modelValue;
				const elementValue = getValue(el);
				const checked = el.checked;
				const assign = el[assignKey];
				if (isArray$1(modelValue)) {
					const index = looseIndexOf(modelValue, elementValue);
					const found = index !== -1;
					if (checked && !found) assign(modelValue.concat(elementValue));
					else if (!checked && found) {
						const filtered = [...modelValue];
						filtered.splice(index, 1);
						assign(filtered);
					}
				} else if (isSet(modelValue)) {
					const cloned = new Set(modelValue);
					if (checked) cloned.add(elementValue);
					else cloned.delete(elementValue);
					assign(cloned);
				} else assign(getCheckboxValue(el, checked));
			});
		},
		mounted: setChecked,
		beforeUpdate(el, binding, vnode) {
			el[assignKey] = getModelAssigner(vnode);
			setChecked(el, binding, vnode);
		}
	};
	function setChecked(el, { value, oldValue }, vnode) {
		el._modelValue = value;
		let checked;
		if (isArray$1(value)) checked = looseIndexOf(value, vnode.props.value) > -1;
		else if (isSet(value)) checked = value.has(vnode.props.value);
		else {
			if (value === oldValue) return;
			checked = looseEqual(value, getCheckboxValue(el, true));
		}
		if (el.checked !== checked) el.checked = checked;
	}
	var vModelRadio = {
		created(el, { value }, vnode) {
			el.checked = looseEqual(value, vnode.props.value);
			el[assignKey] = getModelAssigner(vnode);
			addEventListener(el, "change", () => {
				el[assignKey](getValue(el));
			});
		},
		beforeUpdate(el, { value, oldValue }, vnode) {
			el[assignKey] = getModelAssigner(vnode);
			if (value !== oldValue) el.checked = looseEqual(value, vnode.props.value);
		}
	};
	var vModelSelect = {
		deep: true,
		created(el, { value, modifiers: { number } }, vnode) {
			const isSetModel = isSet(value);
			addEventListener(el, "change", () => {
				const selectedVal = Array.prototype.filter.call(el.options, (o) => o.selected).map((o) => number ? looseToNumber(getValue(o)) : getValue(o));
				el[assignKey](el.multiple ? isSetModel ? new Set(selectedVal) : selectedVal : selectedVal[0]);
				el._assigning = true;
				nextTick(() => {
					el._assigning = false;
				});
			});
			el[assignKey] = getModelAssigner(vnode);
		},
		mounted(el, { value }) {
			setSelected(el, value);
		},
		beforeUpdate(el, _binding, vnode) {
			el[assignKey] = getModelAssigner(vnode);
		},
		updated(el, { value }) {
			if (!el._assigning) setSelected(el, value);
		}
	};
	function setSelected(el, value) {
		const isMultiple = el.multiple;
		const isArrayValue = isArray$1(value);
		if (isMultiple && !isArrayValue && !isSet(value)) return;
		for (let i = 0, l = el.options.length; i < l; i++) {
			const option = el.options[i];
			const optionValue = getValue(option);
			if (isMultiple) {
				if (isArrayValue) {
					const optionType = typeof optionValue;
					if (optionType === "string" || optionType === "number") option.selected = value.some((v) => String(v) === String(optionValue));
					else option.selected = looseIndexOf(value, optionValue) > -1;
				} else option.selected = value.has(optionValue);
			} else if (looseEqual(getValue(option), value)) {
				if (el.selectedIndex !== i) el.selectedIndex = i;
				return;
			}
		}
		if (!isMultiple && el.selectedIndex !== -1) el.selectedIndex = -1;
	}
	function getValue(el) {
		return "_value" in el ? el._value : el.value;
	}
	function getCheckboxValue(el, checked) {
		const key = checked ? "_trueValue" : "_falseValue";
		return key in el ? el[key] : checked;
	}
	var systemModifiers = [
		"ctrl",
		"shift",
		"alt",
		"meta"
	];
	var modifierGuards = {
		stop: (e) => e.stopPropagation(),
		prevent: (e) => e.preventDefault(),
		self: (e) => e.target !== e.currentTarget,
		ctrl: (e) => !e.ctrlKey,
		shift: (e) => !e.shiftKey,
		alt: (e) => !e.altKey,
		meta: (e) => !e.metaKey,
		left: (e) => "button" in e && e.button !== 0,
		middle: (e) => "button" in e && e.button !== 1,
		right: (e) => "button" in e && e.button !== 2,
		exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
	};
	var withModifiers = (fn, modifiers) => {
		if (!fn) return fn;
		const cache = fn._withMods || (fn._withMods = {});
		const cacheKey = modifiers.join(".");
		return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
			for (let i = 0; i < modifiers.length; i++) {
				const guard = modifierGuards[modifiers[i]];
				if (guard && guard(event, modifiers)) return;
			}
			return fn(event, ...args);
		}));
	};
	var keyNames = {
		esc: "escape",
		space: " ",
		up: "arrow-up",
		left: "arrow-left",
		right: "arrow-right",
		down: "arrow-down",
		delete: "backspace"
	};
	var withKeys = (fn, modifiers) => {
		const cache = fn._withKeys || (fn._withKeys = {});
		const cacheKey = modifiers.join(".");
		return cache[cacheKey] || (cache[cacheKey] = ((event) => {
			if (!("key" in event)) return;
			const eventKey = hyphenate(event.key);
			if (modifiers.some((k) => k === eventKey || keyNames[k] === eventKey)) return fn(event);
		}));
	};
	var rendererOptions = /* @__PURE__ */ extend$1({ patchProp }, nodeOps);
	var renderer;
	function ensureRenderer() {
		return renderer || (renderer = createRenderer(rendererOptions));
	}
	var createApp = ((...args) => {
		const app = ensureRenderer().createApp(...args);
		const { mount } = app;
		app.mount = (containerOrSelector) => {
			const container = normalizeContainer(containerOrSelector);
			if (!container) return;
			const component = app._component;
			if (!isFunction$2(component) && !component.render && !component.template) component.template = container.innerHTML;
			if (container.nodeType === 1) container.textContent = "";
			const proxy = mount(container, false, resolveRootNamespace(container));
			if (container instanceof Element) {
				container.removeAttribute("v-cloak");
				container.setAttribute("data-v-app", "");
			}
			return proxy;
		};
		return app;
	});
	function resolveRootNamespace(container) {
		if (container instanceof SVGElement) return "svg";
		if (typeof MathMLElement === "function" && container instanceof MathMLElement) return "mathml";
	}
	function normalizeContainer(container) {
		if (isString$1(container)) return document.querySelector(container);
		return container;
	}
	// node_modules/pinia/dist/pinia.mjs
	/*!
	* pinia v3.0.4
	* (c) 2025 Eduardo San Martin Morote
	* @license MIT
	*/
	var IS_CLIENT = typeof window !== "undefined";
	/**
	* setActivePinia must be called to handle SSR at the top of functions like
	* `fetch`, `setup`, `serverPrefetch` and others
	*/
	var activePinia;
	/**
	* Sets or unsets the active pinia. Used in SSR and internally when calling
	* actions and getters
	*
	* @param pinia - Pinia instance
	*/
	var setActivePinia = (pinia) => activePinia = pinia;
	var piniaSymbol = Symbol();
	function isPlainObject$1(o) {
		return o && typeof o === "object" && Object.prototype.toString.call(o) === "[object Object]" && typeof o.toJSON !== "function";
	}
	/**
	* Possible types for SubscriptionCallback
	*/
	var MutationType;
	(function(MutationType) {
		/**
		* Direct mutation of the state:
		*
		* - `store.name = 'new name'`
		* - `store.$state.name = 'new name'`
		* - `store.list.push('new item')`
		*/
		MutationType["direct"] = "direct";
		/**
		* Mutated the state with `$patch` and an object
		*
		* - `store.$patch({ name: 'newName' })`
		*/
		MutationType["patchObject"] = "patch object";
		/**
		* Mutated the state with `$patch` and a function
		*
		* - `store.$patch(state => state.name = 'newName')`
		*/
		MutationType["patchFunction"] = "patch function";
	})(MutationType || (MutationType = {}));
	var _global$1 = /*#__PURE__*/ (() => typeof window === "object" && window.window === window ? window : typeof self === "object" && self.self === self ? self : typeof global === "object" && global.global === global ? global : typeof globalThis === "object" ? globalThis : { HTMLElement: null })();
	function bom(blob, { autoBom = false } = {}) {
		if (autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(blob.type)) return new Blob([String.fromCharCode(65279), blob], { type: blob.type });
		return blob;
	}
	function download(url, name, opts) {
		const xhr = new XMLHttpRequest();
		xhr.open("GET", url);
		xhr.responseType = "blob";
		xhr.onload = function() {
			saveAs(xhr.response, name, opts);
		};
		xhr.onerror = function() {
			console.error("could not download file");
		};
		xhr.send();
	}
	function corsEnabled(url) {
		const xhr = new XMLHttpRequest();
		xhr.open("HEAD", url, false);
		try {
			xhr.send();
		} catch (e) {}
		return xhr.status >= 200 && xhr.status <= 299;
	}
	function click(node) {
		try {
			node.dispatchEvent(new MouseEvent("click"));
		} catch (e) {
			const evt = new MouseEvent("click", {
				bubbles: true,
				cancelable: true,
				view: window,
				detail: 0,
				screenX: 80,
				screenY: 20,
				clientX: 80,
				clientY: 20,
				ctrlKey: false,
				altKey: false,
				shiftKey: false,
				metaKey: false,
				button: 0,
				relatedTarget: null
			});
			node.dispatchEvent(evt);
		}
	}
	var _navigator$1 = typeof navigator === "object" ? navigator : { userAgent: "" };
	var isMacOSWebView = /*#__PURE__*/ (() => /Macintosh/.test(_navigator$1.userAgent) && /AppleWebKit/.test(_navigator$1.userAgent) && !/Safari/.test(_navigator$1.userAgent))();
	var saveAs = !IS_CLIENT ? () => {} : typeof HTMLAnchorElement !== "undefined" && "download" in HTMLAnchorElement.prototype && !isMacOSWebView ? downloadSaveAs : "msSaveOrOpenBlob" in _navigator$1 ? msSaveAs : fileSaverSaveAs;
	function downloadSaveAs(blob, name = "download", opts) {
		const a = document.createElement("a");
		a.download = name;
		a.rel = "noopener";
		if (typeof blob === "string") {
			a.href = blob;
			if (a.origin !== location.origin) {
				if (corsEnabled(a.href)) download(blob, name, opts);
				else {
					a.target = "_blank";
					click(a);
				}
			} else click(a);
		} else {
			a.href = URL.createObjectURL(blob);
			setTimeout(function() {
				URL.revokeObjectURL(a.href);
			}, 4e4);
			setTimeout(function() {
				click(a);
			}, 0);
		}
	}
	function msSaveAs(blob, name = "download", opts) {
		if (typeof blob === "string") {
			if (corsEnabled(blob)) download(blob, name, opts);
			else {
				const a = document.createElement("a");
				a.href = blob;
				a.target = "_blank";
				setTimeout(function() {
					click(a);
				});
			}
		} else navigator.msSaveOrOpenBlob(bom(blob, opts), name);
	}
	function fileSaverSaveAs(blob, name, opts, popup) {
		popup = popup || open("", "_blank");
		if (popup) popup.document.title = popup.document.body.innerText = "downloading...";
		if (typeof blob === "string") return download(blob, name, opts);
		const force = blob.type === "application/octet-stream";
		const isSafari = /constructor/i.test(String(_global$1.HTMLElement)) || "safari" in _global$1;
		const isChromeIOS = /CriOS\/[\d]+/.test(navigator.userAgent);
		if ((isChromeIOS || force && isSafari || isMacOSWebView) && typeof FileReader !== "undefined") {
			const reader = new FileReader();
			reader.onloadend = function() {
				let url = reader.result;
				if (typeof url !== "string") {
					popup = null;
					throw new Error("Wrong reader.result type");
				}
				url = isChromeIOS ? url : url.replace(/^data:[^;]*;/, "data:attachment/file;");
				if (popup) popup.location.href = url;
				else location.assign(url);
				popup = null;
			};
			reader.readAsDataURL(blob);
		} else {
			const url = URL.createObjectURL(blob);
			if (popup) popup.location.assign(url);
			else location.href = url;
			popup = null;
			setTimeout(function() {
				URL.revokeObjectURL(url);
			}, 4e4);
		}
	}
	var { assign: assign$1 } = Object;
	/**
	* Creates a Pinia instance to be used by the application
	*/
	function createPinia() {
		const scope = effectScope(true);
		const state = scope.run(() => /* @__PURE__ */ ref({}));
		let _p = [];
		let toBeInstalled = [];
		const pinia = markRaw({
			install(app) {
				setActivePinia(pinia);
				pinia._a = app;
				app.provide(piniaSymbol, pinia);
				app.config.globalProperties.$pinia = pinia;
				toBeInstalled.forEach((plugin) => _p.push(plugin));
				toBeInstalled = [];
			},
			use(plugin) {
				if (!this._a) toBeInstalled.push(plugin);
				else _p.push(plugin);
				return this;
			},
			_p,
			_a: null,
			_e: scope,
			_s: /* @__PURE__ */ new Map(),
			state
		});
		return pinia;
	}
	var noop$1 = () => {};
	function addSubscription(subscriptions, callback, detached, onCleanup = noop$1) {
		subscriptions.add(callback);
		const removeSubscription = () => {
			subscriptions.delete(callback) && onCleanup();
		};
		if (!detached && getCurrentScope()) onScopeDispose(removeSubscription);
		return removeSubscription;
	}
	function triggerSubscriptions(subscriptions, ...args) {
		subscriptions.forEach((callback) => {
			callback(...args);
		});
	}
	var fallbackRunWithContext = (fn) => fn();
	/**
	* Marks a function as an action for `$onAction`
	* @internal
	*/
	var ACTION_MARKER = Symbol();
	/**
	* Action name symbol. Allows to add a name to an action after defining it
	* @internal
	*/
	var ACTION_NAME = Symbol();
	function mergeReactiveObjects(target, patchToApply) {
		if (target instanceof Map && patchToApply instanceof Map) patchToApply.forEach((value, key) => target.set(key, value));
		else if (target instanceof Set && patchToApply instanceof Set) patchToApply.forEach(target.add, target);
		for (const key in patchToApply) {
			if (!patchToApply.hasOwnProperty(key)) continue;
			const subPatch = patchToApply[key];
			const targetValue = target[key];
			if (isPlainObject$1(targetValue) && isPlainObject$1(subPatch) && target.hasOwnProperty(key) && !/* @__PURE__ */ isRef(subPatch) && !/* @__PURE__ */ isReactive(subPatch)) target[key] = mergeReactiveObjects(targetValue, subPatch);
			else target[key] = subPatch;
		}
		return target;
	}
	var skipHydrateSymbol = Symbol();
	/**
	* Returns whether a value should be hydrated
	*
	* @param obj - target variable
	* @returns true if `obj` should be hydrated
	*/
	function shouldHydrate(obj) {
		return !isPlainObject$1(obj) || !Object.prototype.hasOwnProperty.call(obj, skipHydrateSymbol);
	}
	var { assign } = Object;
	function isComputed(o) {
		return !!(/* @__PURE__ */ isRef(o) && o.effect);
	}
	function createOptionsStore(id, options, pinia, hot) {
		const { state, actions, getters } = options;
		const initialState = pinia.state.value[id];
		let store;
		function setup() {
			if (!initialState && true)
 /* istanbul ignore if */
			pinia.state.value[id] = state ? state() : {};
			return assign(/* @__PURE__ */ toRefs(pinia.state.value[id]), actions, Object.keys(getters || {}).reduce((computedGetters, name) => {
				computedGetters[name] = markRaw(computed(() => {
					setActivePinia(pinia);
					const store = pinia._s.get(id);
					return getters[name].call(store, store);
				}));
				return computedGetters;
			}, {}));
		}
		store = createSetupStore(id, setup, options, pinia, hot, true);
		return store;
	}
	function createSetupStore($id, setup, options = {}, pinia, hot, isOptionsStore) {
		let scope;
		const optionsForPlugin = assign({ actions: {} }, options);
		const $subscribeOptions = { deep: true };
		let isListening;
		let isSyncListening;
		let subscriptions = /* @__PURE__ */ new Set();
		let actionSubscriptions = /* @__PURE__ */ new Set();
		let debuggerEvents;
		const initialState = pinia.state.value[$id];
		if (!isOptionsStore && !initialState && true)
 /* istanbul ignore if */
		pinia.state.value[$id] = {};
		let activeListener;
		function $patch(partialStateOrMutator) {
			let subscriptionMutation;
			isListening = isSyncListening = false;
			if (typeof partialStateOrMutator === "function") {
				partialStateOrMutator(pinia.state.value[$id]);
				subscriptionMutation = {
					type: MutationType.patchFunction,
					storeId: $id,
					events: debuggerEvents
				};
			} else {
				mergeReactiveObjects(pinia.state.value[$id], partialStateOrMutator);
				subscriptionMutation = {
					type: MutationType.patchObject,
					payload: partialStateOrMutator,
					storeId: $id,
					events: debuggerEvents
				};
			}
			const myListenerId = activeListener = Symbol();
			nextTick().then(() => {
				if (activeListener === myListenerId) isListening = true;
			});
			isSyncListening = true;
			triggerSubscriptions(subscriptions, subscriptionMutation, pinia.state.value[$id]);
		}
		const $reset = isOptionsStore ? function $reset() {
			const { state } = options;
			const newState = state ? state() : {};
			this.$patch(($state) => {
				assign($state, newState);
			});
		} : noop$1;
		function $dispose() {
			scope.stop();
			subscriptions.clear();
			actionSubscriptions.clear();
			pinia._s.delete($id);
		}
		/**
		* Helper that wraps function so it can be tracked with $onAction
		* @param fn - action to wrap
		* @param name - name of the action
		*/
		const action = (fn, name = "") => {
			if (ACTION_MARKER in fn) {
				fn[ACTION_NAME] = name;
				return fn;
			}
			const wrappedAction = function() {
				setActivePinia(pinia);
				const args = Array.from(arguments);
				const afterCallbackSet = /* @__PURE__ */ new Set();
				const onErrorCallbackSet = /* @__PURE__ */ new Set();
				function after(callback) {
					afterCallbackSet.add(callback);
				}
				function onError(callback) {
					onErrorCallbackSet.add(callback);
				}
				triggerSubscriptions(actionSubscriptions, {
					args,
					name: wrappedAction[ACTION_NAME],
					store,
					after,
					onError
				});
				let ret;
				try {
					ret = fn.apply(this && this.$id === $id ? this : store, args);
				} catch (error) {
					triggerSubscriptions(onErrorCallbackSet, error);
					throw error;
				}
				if (ret instanceof Promise) return ret.then((value) => {
					triggerSubscriptions(afterCallbackSet, value);
					return value;
				}).catch((error) => {
					triggerSubscriptions(onErrorCallbackSet, error);
					return Promise.reject(error);
				});
				triggerSubscriptions(afterCallbackSet, ret);
				return ret;
			};
			wrappedAction[ACTION_MARKER] = true;
			wrappedAction[ACTION_NAME] = name;
			return wrappedAction;
		};
		const store = /* @__PURE__ */ reactive({
			_p: pinia,
			$id,
			$onAction: addSubscription.bind(null, actionSubscriptions),
			$patch,
			$reset,
			$subscribe(callback, options = {}) {
				const removeSubscription = addSubscription(subscriptions, callback, options.detached, () => stopWatcher());
				const stopWatcher = scope.run(() => watch(() => pinia.state.value[$id], (state) => {
					if (options.flush === "sync" ? isSyncListening : isListening) callback({
						storeId: $id,
						type: MutationType.direct,
						events: debuggerEvents
					}, state);
				}, assign({}, $subscribeOptions, options)));
				return removeSubscription;
			},
			$dispose
		});
		pinia._s.set($id, store);
		const setupStore = (pinia._a && pinia._a.runWithContext || fallbackRunWithContext)(() => pinia._e.run(() => (scope = effectScope()).run(() => setup({ action }))));
		for (const key in setupStore) {
			const prop = setupStore[key];
			if (/* @__PURE__ */ isRef(prop) && !isComputed(prop) || /* @__PURE__ */ isReactive(prop)) {
				if (!isOptionsStore) {
					if (initialState && shouldHydrate(prop)) {
						if (/* @__PURE__ */ isRef(prop)) prop.value = initialState[key];
						else mergeReactiveObjects(prop, initialState[key]);
					}
					pinia.state.value[$id][key] = prop;
				}
			} else if (typeof prop === "function") {
				setupStore[key] = action(prop, key);
				optionsForPlugin.actions[key] = prop;
			}
		}
		/* istanbul ignore if */
		assign(store, setupStore);
		assign(/* @__PURE__ */ toRaw(store), setupStore);
		Object.defineProperty(store, "$state", {
			get: () => pinia.state.value[$id],
			set: (state) => {
				$patch(($state) => {
					assign($state, state);
				});
			}
		});
		pinia._p.forEach((extender) => {
			assign(store, scope.run(() => extender({
				store,
				app: pinia._a,
				pinia,
				options: optionsForPlugin
			})));
		});
		if (initialState && isOptionsStore && options.hydrate) options.hydrate(store.$state, initialState);
		isListening = true;
		isSyncListening = true;
		return store;
	}
	/*! #__NO_SIDE_EFFECTS__ */
	function defineStore(id, setup, setupOptions) {
		let options;
		const isSetupStore = typeof setup === "function";
		options = isSetupStore ? setupOptions : setup;
		function useStore(pinia, hot) {
			const hasContext = hasInjectionContext();
			pinia = pinia || (hasContext ? inject(piniaSymbol, null) : null);
			if (pinia) setActivePinia(pinia);
			pinia = activePinia;
			if (!pinia._s.has(id)) {
				if (isSetupStore) createSetupStore(id, setup, options, pinia);
				else createOptionsStore(id, options, pinia);
			}
			return pinia._s.get(id);
		}
		useStore.$id = id;
		return useStore;
	}
	// src/vue/admin-core/helpers/safeJsonParse.js
	function safeJsonParse(jsonString, returnValue = {}) {
		if (!jsonString || "" === jsonString || "[]" === jsonString || "{}" === jsonString) return returnValue;
		try {
			return JSON.parse(jsonString);
		} catch (e) {
			console.error("JSON Parse error - " + e + "; jsonString - " + jsonString);
			return returnValue;
		}
	}
	// src/vue/admin-core/import-tool/columnSettings.js
	/**
	* The Import tab's column order and visibility per type, saved on Apply in localStorage
	* (`sl-import-tool--{slug}`). The grid and the Export tab both read it, so "Same as Import"
	* writes the columns the grid shows, in the grid's order (0.15.0 Phase 9a.4).
	*/
	var columnsStorageKey = (slug) => `sl-import-tool--${slug}`;
	/**
	* A type's columns with the saved order and visibility applied: saved columns first, in the
	* saved order; columns the save doesn't know (added since) follow in PHP order. Returns copies.
	*
	* @param {Array}  columns Columns from PHP (page.columns).
	* @param {string} slug    Type slug.
	* @return {Array}
	*/
	function readSavedColumns(columns, slug) {
		let saved = [];
		try {
			saved = safeJsonParse(window.localStorage.getItem(columnsStorageKey(slug)), []) || [];
		} catch (e) {
			saved = [];
		}
		const list = (columns || []).map((column) => ({ ...column }));
		if (!Array.isArray(saved) || !saved.length) return list;
		return list.map((column, index) => {
			const savedIndex = saved.findIndex((c) => c.name === column.name);
			if (savedIndex > -1) column.visible = saved[savedIndex].visible ?? column.visible;
			return {
				column,
				sort: savedIndex > -1 ? savedIndex : 100 + index
			};
		}).sort((a, b) => a.sort - b.sort).map(({ column }) => column);
	}
	// node_modules/axios/lib/helpers/bind.js
	/**
	* Create a bound version of a function with a specified `this` context
	*
	* @param {Function} fn - The function to bind
	* @param {*} thisArg - The value to be passed as the `this` parameter
	* @returns {Function} A new function that will call the original function with the specified `this` context
	*/
	function bind(fn, thisArg) {
		return function wrap() {
			return fn.apply(thisArg, arguments);
		};
	}
	// node_modules/axios/lib/utils.js
	var { toString } = Object.prototype;
	var { getPrototypeOf } = Object;
	var { iterator, toStringTag } = Symbol;
	var kindOf = ((cache) => (thing) => {
		const str = toString.call(thing);
		return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
	})(Object.create(null));
	var kindOfTest = (type) => {
		type = type.toLowerCase();
		return (thing) => kindOf(thing) === type;
	};
	var typeOfTest = (type) => (thing) => typeof thing === type;
	/**
	* Determine if a value is a non-null object
	*
	* @param {Object} val The value to test
	*
	* @returns {boolean} True if value is an Array, otherwise false
	*/
	var { isArray } = Array;
	/**
	* Determine if a value is undefined
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if the value is undefined, otherwise false
	*/
	var isUndefined = typeOfTest("undefined");
	/**
	* Determine if a value is a Buffer
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a Buffer, otherwise false
	*/
	function isBuffer(val) {
		return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && isFunction$1(val.constructor.isBuffer) && val.constructor.isBuffer(val);
	}
	/**
	* Determine if a value is an ArrayBuffer
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is an ArrayBuffer, otherwise false
	*/
	var isArrayBuffer = kindOfTest("ArrayBuffer");
	/**
	* Determine if a value is a view on an ArrayBuffer
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a view on an ArrayBuffer, otherwise false
	*/
	function isArrayBufferView(val) {
		let result;
		if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) result = ArrayBuffer.isView(val);
		else result = val && val.buffer && isArrayBuffer(val.buffer);
		return result;
	}
	/**
	* Determine if a value is a String
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a String, otherwise false
	*/
	var isString = typeOfTest("string");
	/**
	* Determine if a value is a Function
	*
	* @param {*} val The value to test
	* @returns {boolean} True if value is a Function, otherwise false
	*/
	var isFunction$1 = typeOfTest("function");
	/**
	* Determine if a value is a Number
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a Number, otherwise false
	*/
	var isNumber = typeOfTest("number");
	/**
	* Determine if a value is an Object
	*
	* @param {*} thing The value to test
	*
	* @returns {boolean} True if value is an Object, otherwise false
	*/
	var isObject = (thing) => thing !== null && typeof thing === "object";
	/**
	* Determine if a value is a Boolean
	*
	* @param {*} thing The value to test
	* @returns {boolean} True if value is a Boolean, otherwise false
	*/
	var isBoolean = (thing) => thing === true || thing === false;
	/**
	* Determine if a value is a plain Object
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a plain Object, otherwise false
	*/
	var isPlainObject = (val) => {
		if (kindOf(val) !== "object") return false;
		const prototype = getPrototypeOf(val);
		return (prototype === null || prototype === Object.prototype || Object.getPrototypeOf(prototype) === null) && !(toStringTag in val) && !(iterator in val);
	};
	/**
	* Determine if a value is an empty object (safely handles Buffers)
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is an empty object, otherwise false
	*/
	var isEmptyObject = (val) => {
		if (!isObject(val) || isBuffer(val)) return false;
		try {
			return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
		} catch (e) {
			return false;
		}
	};
	/**
	* Determine if a value is a Date
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a Date, otherwise false
	*/
	var isDate = kindOfTest("Date");
	/**
	* Determine if a value is a File
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a File, otherwise false
	*/
	var isFile = kindOfTest("File");
	/**
	* Determine if a value is a React Native Blob
	* React Native "blob": an object with a `uri` attribute. Optionally, it can
	* also have a `name` and `type` attribute to specify filename and content type
	*
	* @see https://github.com/facebook/react-native/blob/26684cf3adf4094eb6c405d345a75bf8c7c0bf88/Libraries/Network/FormData.js#L68-L71
	*
	* @param {*} value The value to test
	*
	* @returns {boolean} True if value is a React Native Blob, otherwise false
	*/
	var isReactNativeBlob = (value) => {
		return !!(value && typeof value.uri !== "undefined");
	};
	/**
	* Determine if environment is React Native
	* ReactNative `FormData` has a non-standard `getParts()` method
	*
	* @param {*} formData The formData to test
	*
	* @returns {boolean} True if environment is React Native, otherwise false
	*/
	var isReactNative = (formData) => formData && typeof formData.getParts !== "undefined";
	/**
	* Determine if a value is a Blob
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a Blob, otherwise false
	*/
	var isBlob = kindOfTest("Blob");
	/**
	* Determine if a value is a FileList
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a FileList, otherwise false
	*/
	var isFileList = kindOfTest("FileList");
	/**
	* Determine if a value is a Stream
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a Stream, otherwise false
	*/
	var isStream = (val) => isObject(val) && isFunction$1(val.pipe);
	/**
	* Determine if a value is a FormData
	*
	* @param {*} thing The value to test
	*
	* @returns {boolean} True if value is an FormData, otherwise false
	*/
	function getGlobal() {
		if (typeof globalThis !== "undefined") return globalThis;
		if (typeof self !== "undefined") return self;
		if (typeof window !== "undefined") return window;
		if (typeof global !== "undefined") return global;
		return {};
	}
	var G = getGlobal();
	var FormDataCtor = typeof G.FormData !== "undefined" ? G.FormData : void 0;
	var isFormData = (thing) => {
		if (!thing) return false;
		if (FormDataCtor && thing instanceof FormDataCtor) return true;
		const proto = getPrototypeOf(thing);
		if (!proto || proto === Object.prototype) return false;
		if (!isFunction$1(thing.append)) return false;
		const kind = kindOf(thing);
		return kind === "formdata" || kind === "object" && isFunction$1(thing.toString) && thing.toString() === "[object FormData]";
	};
	/**
	* Determine if a value is a URLSearchParams object
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a URLSearchParams object, otherwise false
	*/
	var isURLSearchParams = kindOfTest("URLSearchParams");
	var [isReadableStream, isRequest, isResponse, isHeaders] = [
		"ReadableStream",
		"Request",
		"Response",
		"Headers"
	].map(kindOfTest);
	/**
	* Trim excess whitespace off the beginning and end of a string
	*
	* @param {String} str The String to trim
	*
	* @returns {String} The String freed of excess whitespace
	*/
	var trim = (str) => {
		return str.trim ? str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
	};
	/**
	* Iterate over an Array or an Object invoking a function for each item.
	*
	* If `obj` is an Array callback will be called passing
	* the value, index, and complete array for each item.
	*
	* If 'obj' is an Object callback will be called passing
	* the value, key, and complete object for each property.
	*
	* @param {Object|Array<unknown>} obj The object to iterate
	* @param {Function} fn The callback to invoke for each item
	*
	* @param {Object} [options]
	* @param {Boolean} [options.allOwnKeys = false]
	* @returns {any}
	*/
	function forEach(obj, fn, { allOwnKeys = false } = {}) {
		if (obj === null || typeof obj === "undefined") return;
		let i;
		let l;
		if (typeof obj !== "object") obj = [obj];
		if (isArray(obj)) for (i = 0, l = obj.length; i < l; i++) fn.call(null, obj[i], i, obj);
		else {
			if (isBuffer(obj)) return;
			const keys = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
			const len = keys.length;
			let key;
			for (i = 0; i < len; i++) {
				key = keys[i];
				fn.call(null, obj[key], key, obj);
			}
		}
	}
	/**
	* Finds a key in an object, case-insensitive, returning the actual key name.
	* Returns null if the object is a Buffer or if no match is found.
	*
	* @param {Object} obj - The object to search.
	* @param {string} key - The key to find (case-insensitive).
	* @returns {?string} The actual key name if found, otherwise null.
	*/
	function findKey(obj, key) {
		if (isBuffer(obj)) return null;
		key = key.toLowerCase();
		const keys = Object.keys(obj);
		let i = keys.length;
		let _key;
		while (i-- > 0) {
			_key = keys[i];
			if (key === _key.toLowerCase()) return _key;
		}
		return null;
	}
	var _global = (() => {
		if (typeof globalThis !== "undefined") return globalThis;
		return typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
	})();
	var isContextDefined = (context) => !isUndefined(context) && context !== _global;
	/**
	* Accepts varargs expecting each argument to be an object, then
	* immutably merges the properties of each object and returns result.
	*
	* When multiple objects contain the same key the later object in
	* the arguments list will take precedence.
	*
	* Example:
	*
	* ```js
	* const result = merge({foo: 123}, {foo: 456});
	* console.log(result.foo); // outputs 456
	* ```
	*
	* @param {Object} obj1 Object to merge
	*
	* @returns {Object} Result of all merge properties
	*/
	function merge(...objs) {
		const { caseless, skipUndefined } = isContextDefined(this) && this || {};
		const result = {};
		const assignValue = (val, key) => {
			if (key === "__proto__" || key === "constructor" || key === "prototype") return;
			const targetKey = caseless && findKey(result, key) || key;
			const existing = hasOwnProperty(result, targetKey) ? result[targetKey] : void 0;
			if (isPlainObject(existing) && isPlainObject(val)) result[targetKey] = merge(existing, val);
			else if (isPlainObject(val)) result[targetKey] = merge({}, val);
			else if (isArray(val)) result[targetKey] = val.slice();
			else if (!skipUndefined || !isUndefined(val)) result[targetKey] = val;
		};
		for (let i = 0, l = objs.length; i < l; i++) objs[i] && forEach(objs[i], assignValue);
		return result;
	}
	/**
	* Extends object a by mutably adding to it the properties of object b.
	*
	* @param {Object} a The object to be extended
	* @param {Object} b The object to copy properties from
	* @param {Object} thisArg The object to bind function to
	*
	* @param {Object} [options]
	* @param {Boolean} [options.allOwnKeys]
	* @returns {Object} The resulting value of object a
	*/
	var extend = (a, b, thisArg, { allOwnKeys } = {}) => {
		forEach(b, (val, key) => {
			if (thisArg && isFunction$1(val)) Object.defineProperty(a, key, {
				__proto__: null,
				value: bind(val, thisArg),
				writable: true,
				enumerable: true,
				configurable: true
			});
			else Object.defineProperty(a, key, {
				__proto__: null,
				value: val,
				writable: true,
				enumerable: true,
				configurable: true
			});
		}, { allOwnKeys });
		return a;
	};
	/**
	* Remove byte order marker. This catches EF BB BF (the UTF-8 BOM)
	*
	* @param {string} content with BOM
	*
	* @returns {string} content value without BOM
	*/
	var stripBOM = (content) => {
		if (content.charCodeAt(0) === 65279) content = content.slice(1);
		return content;
	};
	/**
	* Inherit the prototype methods from one constructor into another
	* @param {function} constructor
	* @param {function} superConstructor
	* @param {object} [props]
	* @param {object} [descriptors]
	*
	* @returns {void}
	*/
	var inherits = (constructor, superConstructor, props, descriptors) => {
		constructor.prototype = Object.create(superConstructor.prototype, descriptors);
		Object.defineProperty(constructor.prototype, "constructor", {
			__proto__: null,
			value: constructor,
			writable: true,
			enumerable: false,
			configurable: true
		});
		Object.defineProperty(constructor, "super", {
			__proto__: null,
			value: superConstructor.prototype
		});
		props && Object.assign(constructor.prototype, props);
	};
	/**
	* Resolve object with deep prototype chain to a flat object
	* @param {Object} sourceObj source object
	* @param {Object} [destObj]
	* @param {Function|Boolean} [filter]
	* @param {Function} [propFilter]
	*
	* @returns {Object}
	*/
	var toFlatObject = (sourceObj, destObj, filter, propFilter) => {
		let props;
		let i;
		let prop;
		const merged = {};
		destObj = destObj || {};
		if (sourceObj == null) return destObj;
		do {
			props = Object.getOwnPropertyNames(sourceObj);
			i = props.length;
			while (i-- > 0) {
				prop = props[i];
				if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
					destObj[prop] = sourceObj[prop];
					merged[prop] = true;
				}
			}
			sourceObj = filter !== false && getPrototypeOf(sourceObj);
		} while (sourceObj && (!filter || filter(sourceObj, destObj)) && sourceObj !== Object.prototype);
		return destObj;
	};
	/**
	* Determines whether a string ends with the characters of a specified string
	*
	* @param {String} str
	* @param {String} searchString
	* @param {Number} [position= 0]
	*
	* @returns {boolean}
	*/
	var endsWith = (str, searchString, position) => {
		str = String(str);
		if (position === void 0 || position > str.length) position = str.length;
		position -= searchString.length;
		const lastIndex = str.indexOf(searchString, position);
		return lastIndex !== -1 && lastIndex === position;
	};
	/**
	* Returns new array from array like object or null if failed
	*
	* @param {*} [thing]
	*
	* @returns {?Array}
	*/
	var toArray = (thing) => {
		if (!thing) return null;
		if (isArray(thing)) return thing;
		let i = thing.length;
		if (!isNumber(i)) return null;
		const arr = new Array(i);
		while (i-- > 0) arr[i] = thing[i];
		return arr;
	};
	/**
	* Checking if the Uint8Array exists and if it does, it returns a function that checks if the
	* thing passed in is an instance of Uint8Array
	*
	* @param {TypedArray}
	*
	* @returns {Array}
	*/
	var isTypedArray = ((TypedArray) => {
		return (thing) => {
			return TypedArray && thing instanceof TypedArray;
		};
	})(typeof Uint8Array !== "undefined" && getPrototypeOf(Uint8Array));
	/**
	* For each entry in the object, call the function with the key and value.
	*
	* @param {Object<any, any>} obj - The object to iterate over.
	* @param {Function} fn - The function to call for each entry.
	*
	* @returns {void}
	*/
	var forEachEntry = (obj, fn) => {
		const _iterator = (obj && obj[iterator]).call(obj);
		let result;
		while ((result = _iterator.next()) && !result.done) {
			const pair = result.value;
			fn.call(obj, pair[0], pair[1]);
		}
	};
	/**
	* It takes a regular expression and a string, and returns an array of all the matches
	*
	* @param {string} regExp - The regular expression to match against.
	* @param {string} str - The string to search.
	*
	* @returns {Array<boolean>}
	*/
	var matchAll = (regExp, str) => {
		let matches;
		const arr = [];
		while ((matches = regExp.exec(str)) !== null) arr.push(matches);
		return arr;
	};
	var isHTMLForm = kindOfTest("HTMLFormElement");
	var toCamelCase = (str) => {
		return str.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function replacer(m, p1, p2) {
			return p1.toUpperCase() + p2;
		});
	};
	var hasOwnProperty = (({ hasOwnProperty }) => (obj, prop) => hasOwnProperty.call(obj, prop))(Object.prototype);
	/**
	* Determine if a value is a RegExp object
	*
	* @param {*} val The value to test
	*
	* @returns {boolean} True if value is a RegExp object, otherwise false
	*/
	var isRegExp = kindOfTest("RegExp");
	var reduceDescriptors = (obj, reducer) => {
		const descriptors = Object.getOwnPropertyDescriptors(obj);
		const reducedDescriptors = {};
		forEach(descriptors, (descriptor, name) => {
			let ret;
			if ((ret = reducer(descriptor, name, obj)) !== false) reducedDescriptors[name] = ret || descriptor;
		});
		Object.defineProperties(obj, reducedDescriptors);
	};
	/**
	* Makes all methods read-only
	* @param {Object} obj
	*/
	var freezeMethods = (obj) => {
		reduceDescriptors(obj, (descriptor, name) => {
			if (isFunction$1(obj) && [
				"arguments",
				"caller",
				"callee"
			].includes(name)) return false;
			const value = obj[name];
			if (!isFunction$1(value)) return;
			descriptor.enumerable = false;
			if ("writable" in descriptor) {
				descriptor.writable = false;
				return;
			}
			if (!descriptor.set) descriptor.set = () => {
				throw Error("Can not rewrite read-only method '" + name + "'");
			};
		});
	};
	/**
	* Converts an array or a delimited string into an object set with values as keys and true as values.
	* Useful for fast membership checks.
	*
	* @param {Array|string} arrayOrString - The array or string to convert.
	* @param {string} delimiter - The delimiter to use if input is a string.
	* @returns {Object} An object with keys from the array or string, values set to true.
	*/
	var toObjectSet = (arrayOrString, delimiter) => {
		const obj = {};
		const define = (arr) => {
			arr.forEach((value) => {
				obj[value] = true;
			});
		};
		isArray(arrayOrString) ? define(arrayOrString) : define(String(arrayOrString).split(delimiter));
		return obj;
	};
	var noop = () => {};
	var toFiniteNumber = (value, defaultValue) => {
		return value != null && Number.isFinite(value = +value) ? value : defaultValue;
	};
	/**
	* If the thing is a FormData object, return true, otherwise return false.
	*
	* @param {unknown} thing - The thing to check.
	*
	* @returns {boolean}
	*/
	function isSpecCompliantForm(thing) {
		return !!(thing && isFunction$1(thing.append) && thing[toStringTag] === "FormData" && thing[iterator]);
	}
	/**
	* Recursively converts an object to a JSON-compatible object, handling circular references and Buffers.
	*
	* @param {Object} obj - The object to convert.
	* @returns {Object} The JSON-compatible object.
	*/
	var toJSONObject = (obj) => {
		const stack = new Array(10);
		const visit = (source, i) => {
			if (isObject(source)) {
				if (stack.indexOf(source) >= 0) return;
				if (isBuffer(source)) return source;
				if (!("toJSON" in source)) {
					stack[i] = source;
					const target = isArray(source) ? [] : {};
					forEach(source, (value, key) => {
						const reducedValue = visit(value, i + 1);
						!isUndefined(reducedValue) && (target[key] = reducedValue);
					});
					stack[i] = void 0;
					return target;
				}
			}
			return source;
		};
		return visit(obj, 0);
	};
	/**
	* Determines if a value is an async function.
	*
	* @param {*} thing - The value to test.
	* @returns {boolean} True if value is an async function, otherwise false.
	*/
	var isAsyncFn = kindOfTest("AsyncFunction");
	/**
	* Determines if a value is thenable (has then and catch methods).
	*
	* @param {*} thing - The value to test.
	* @returns {boolean} True if value is thenable, otherwise false.
	*/
	var isThenable = (thing) => thing && (isObject(thing) || isFunction$1(thing)) && isFunction$1(thing.then) && isFunction$1(thing.catch);
	/**
	* Provides a cross-platform setImmediate implementation.
	* Uses native setImmediate if available, otherwise falls back to postMessage or setTimeout.
	*
	* @param {boolean} setImmediateSupported - Whether setImmediate is supported.
	* @param {boolean} postMessageSupported - Whether postMessage is supported.
	* @returns {Function} A function to schedule a callback asynchronously.
	*/
	var _setImmediate = ((setImmediateSupported, postMessageSupported) => {
		if (setImmediateSupported) return setImmediate;
		return postMessageSupported ? ((token, callbacks) => {
			_global.addEventListener("message", ({ source, data }) => {
				if (source === _global && data === token) callbacks.length && callbacks.shift()();
			}, false);
			return (cb) => {
				callbacks.push(cb);
				_global.postMessage(token, "*");
			};
		})(`axios@${Math.random()}`, []) : (cb) => setTimeout(cb);
	})(typeof setImmediate === "function", isFunction$1(_global.postMessage));
	/**
	* Schedules a microtask or asynchronous callback as soon as possible.
	* Uses queueMicrotask if available, otherwise falls back to process.nextTick or _setImmediate.
	*
	* @type {Function}
	*/
	var asap = typeof queueMicrotask !== "undefined" ? queueMicrotask.bind(_global) : typeof process !== "undefined" && process.nextTick || _setImmediate;
	var isIterable = (thing) => thing != null && isFunction$1(thing[iterator]);
	var utils_default = {
		isArray,
		isArrayBuffer,
		isBuffer,
		isFormData,
		isArrayBufferView,
		isString,
		isNumber,
		isBoolean,
		isObject,
		isPlainObject,
		isEmptyObject,
		isReadableStream,
		isRequest,
		isResponse,
		isHeaders,
		isUndefined,
		isDate,
		isFile,
		isReactNativeBlob,
		isReactNative,
		isBlob,
		isRegExp,
		isFunction: isFunction$1,
		isStream,
		isURLSearchParams,
		isTypedArray,
		isFileList,
		forEach,
		merge,
		extend,
		trim,
		stripBOM,
		inherits,
		toFlatObject,
		kindOf,
		kindOfTest,
		endsWith,
		toArray,
		forEachEntry,
		matchAll,
		isHTMLForm,
		hasOwnProperty,
		hasOwnProp: hasOwnProperty,
		reduceDescriptors,
		freezeMethods,
		toObjectSet,
		toCamelCase,
		noop,
		toFiniteNumber,
		findKey,
		global: _global,
		isContextDefined,
		isSpecCompliantForm,
		toJSONObject,
		isAsyncFn,
		isThenable,
		setImmediate: _setImmediate,
		asap,
		isIterable
	};
	// node_modules/axios/lib/helpers/parseHeaders.js
	var ignoreDuplicateOf = utils_default.toObjectSet([
		"age",
		"authorization",
		"content-length",
		"content-type",
		"etag",
		"expires",
		"from",
		"host",
		"if-modified-since",
		"if-unmodified-since",
		"last-modified",
		"location",
		"max-forwards",
		"proxy-authorization",
		"referer",
		"retry-after",
		"user-agent"
	]);
	/**
	* Parse headers into an object
	*
	* ```
	* Date: Wed, 27 Aug 2014 08:58:49 GMT
	* Content-Type: application/json
	* Connection: keep-alive
	* Transfer-Encoding: chunked
	* ```
	*
	* @param {String} rawHeaders Headers needing to be parsed
	*
	* @returns {Object} Headers parsed into an object
	*/
	var parseHeaders_default = (rawHeaders) => {
		const parsed = {};
		let key;
		let val;
		let i;
		rawHeaders && rawHeaders.split("\n").forEach(function parser(line) {
			i = line.indexOf(":");
			key = line.substring(0, i).trim().toLowerCase();
			val = line.substring(i + 1).trim();
			if (!key || parsed[key] && ignoreDuplicateOf[key]) return;
			if (key === "set-cookie") {
				if (parsed[key]) parsed[key].push(val);
				else parsed[key] = [val];
			} else parsed[key] = parsed[key] ? parsed[key] + ", " + val : val;
		});
		return parsed;
	};
	// node_modules/axios/lib/core/AxiosHeaders.js
	var $internals = Symbol("internals");
	var INVALID_HEADER_VALUE_CHARS_RE = /[^\x09\x20-\x7E\x80-\xFF]/g;
	function trimSPorHTAB(str) {
		let start = 0;
		let end = str.length;
		while (start < end) {
			const code = str.charCodeAt(start);
			if (code !== 9 && code !== 32) break;
			start += 1;
		}
		while (end > start) {
			const code = str.charCodeAt(end - 1);
			if (code !== 9 && code !== 32) break;
			end -= 1;
		}
		return start === 0 && end === str.length ? str : str.slice(start, end);
	}
	function normalizeHeader(header) {
		return header && String(header).trim().toLowerCase();
	}
	function sanitizeHeaderValue(str) {
		return trimSPorHTAB(str.replace(INVALID_HEADER_VALUE_CHARS_RE, ""));
	}
	function normalizeValue(value) {
		if (value === false || value == null) return value;
		return utils_default.isArray(value) ? value.map(normalizeValue) : sanitizeHeaderValue(String(value));
	}
	function parseTokens(str) {
		const tokens = Object.create(null);
		const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
		let match;
		while (match = tokensRE.exec(str)) tokens[match[1]] = match[2];
		return tokens;
	}
	var isValidHeaderName = (str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());
	function matchHeaderValue(context, value, header, filter, isHeaderNameFilter) {
		if (utils_default.isFunction(filter)) return filter.call(this, value, header);
		if (isHeaderNameFilter) value = header;
		if (!utils_default.isString(value)) return;
		if (utils_default.isString(filter)) return value.indexOf(filter) !== -1;
		if (utils_default.isRegExp(filter)) return filter.test(value);
	}
	function formatHeader(header) {
		return header.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str) => {
			return char.toUpperCase() + str;
		});
	}
	function buildAccessors(obj, header) {
		const accessorName = utils_default.toCamelCase(" " + header);
		[
			"get",
			"set",
			"has"
		].forEach((methodName) => {
			Object.defineProperty(obj, methodName + accessorName, {
				__proto__: null,
				value: function(arg1, arg2, arg3) {
					return this[methodName].call(this, header, arg1, arg2, arg3);
				},
				configurable: true
			});
		});
	}
	var AxiosHeaders = class {
		constructor(headers) {
			headers && this.set(headers);
		}
		set(header, valueOrRewrite, rewrite) {
			const self = this;
			function setHeader(_value, _header, _rewrite) {
				const lHeader = normalizeHeader(_header);
				if (!lHeader) throw new Error("header name must be a non-empty string");
				const key = utils_default.findKey(self, lHeader);
				if (!key || self[key] === void 0 || _rewrite === true || _rewrite === void 0 && self[key] !== false) self[key || _header] = normalizeValue(_value);
			}
			const setHeaders = (headers, _rewrite) => utils_default.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));
			if (utils_default.isPlainObject(header) || header instanceof this.constructor) setHeaders(header, valueOrRewrite);
			else if (utils_default.isString(header) && (header = header.trim()) && !isValidHeaderName(header)) setHeaders(parseHeaders_default(header), valueOrRewrite);
			else if (utils_default.isObject(header) && utils_default.isIterable(header)) {
				let obj = {}, dest, key;
				for (const entry of header) {
					if (!utils_default.isArray(entry)) throw TypeError("Object iterator must return a key-value pair");
					obj[key = entry[0]] = (dest = obj[key]) ? utils_default.isArray(dest) ? [...dest, entry[1]] : [dest, entry[1]] : entry[1];
				}
				setHeaders(obj, valueOrRewrite);
			} else header != null && setHeader(valueOrRewrite, header, rewrite);
			return this;
		}
		get(header, parser) {
			header = normalizeHeader(header);
			if (header) {
				const key = utils_default.findKey(this, header);
				if (key) {
					const value = this[key];
					if (!parser) return value;
					if (parser === true) return parseTokens(value);
					if (utils_default.isFunction(parser)) return parser.call(this, value, key);
					if (utils_default.isRegExp(parser)) return parser.exec(value);
					throw new TypeError("parser must be boolean|regexp|function");
				}
			}
		}
		has(header, matcher) {
			header = normalizeHeader(header);
			if (header) {
				const key = utils_default.findKey(this, header);
				return !!(key && this[key] !== void 0 && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
			}
			return false;
		}
		delete(header, matcher) {
			const self = this;
			let deleted = false;
			function deleteHeader(_header) {
				_header = normalizeHeader(_header);
				if (_header) {
					const key = utils_default.findKey(self, _header);
					if (key && (!matcher || matchHeaderValue(self, self[key], key, matcher))) {
						delete self[key];
						deleted = true;
					}
				}
			}
			if (utils_default.isArray(header)) header.forEach(deleteHeader);
			else deleteHeader(header);
			return deleted;
		}
		clear(matcher) {
			const keys = Object.keys(this);
			let i = keys.length;
			let deleted = false;
			while (i--) {
				const key = keys[i];
				if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
					delete this[key];
					deleted = true;
				}
			}
			return deleted;
		}
		normalize(format) {
			const self = this;
			const headers = {};
			utils_default.forEach(this, (value, header) => {
				const key = utils_default.findKey(headers, header);
				if (key) {
					self[key] = normalizeValue(value);
					delete self[header];
					return;
				}
				const normalized = format ? formatHeader(header) : String(header).trim();
				if (normalized !== header) delete self[header];
				self[normalized] = normalizeValue(value);
				headers[normalized] = true;
			});
			return this;
		}
		concat(...targets) {
			return this.constructor.concat(this, ...targets);
		}
		toJSON(asStrings) {
			const obj = Object.create(null);
			utils_default.forEach(this, (value, header) => {
				value != null && value !== false && (obj[header] = asStrings && utils_default.isArray(value) ? value.join(", ") : value);
			});
			return obj;
		}
		[Symbol.iterator]() {
			return Object.entries(this.toJSON())[Symbol.iterator]();
		}
		toString() {
			return Object.entries(this.toJSON()).map(([header, value]) => header + ": " + value).join("\n");
		}
		getSetCookie() {
			return this.get("set-cookie") || [];
		}
		get [Symbol.toStringTag]() {
			return "AxiosHeaders";
		}
		static from(thing) {
			return thing instanceof this ? thing : new this(thing);
		}
		static concat(first, ...targets) {
			const computed = new this(first);
			targets.forEach((target) => computed.set(target));
			return computed;
		}
		static accessor(header) {
			const accessors = (this[$internals] = this[$internals] = { accessors: {} }).accessors;
			const prototype = this.prototype;
			function defineAccessor(_header) {
				const lHeader = normalizeHeader(_header);
				if (!accessors[lHeader]) {
					buildAccessors(prototype, _header);
					accessors[lHeader] = true;
				}
			}
			utils_default.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
			return this;
		}
	};
	AxiosHeaders.accessor([
		"Content-Type",
		"Content-Length",
		"Accept",
		"Accept-Encoding",
		"User-Agent",
		"Authorization"
	]);
	utils_default.reduceDescriptors(AxiosHeaders.prototype, ({ value }, key) => {
		let mapped = key[0].toUpperCase() + key.slice(1);
		return {
			get: () => value,
			set(headerValue) {
				this[mapped] = headerValue;
			}
		};
	});
	utils_default.freezeMethods(AxiosHeaders);
	// node_modules/axios/lib/core/AxiosError.js
	var REDACTED = "[REDACTED ****]";
	function hasOwnOrPrototypeToJSON(source) {
		if (utils_default.hasOwnProp(source, "toJSON")) return true;
		let prototype = Object.getPrototypeOf(source);
		while (prototype && prototype !== Object.prototype) {
			if (utils_default.hasOwnProp(prototype, "toJSON")) return true;
			prototype = Object.getPrototypeOf(prototype);
		}
		return false;
	}
	function redactConfig(config, redactKeys) {
		const lowerKeys = new Set(redactKeys.map((k) => String(k).toLowerCase()));
		const seen = [];
		const visit = (source) => {
			if (source === null || typeof source !== "object") return source;
			if (utils_default.isBuffer(source)) return source;
			if (seen.indexOf(source) !== -1) return void 0;
			if (source instanceof AxiosHeaders) source = source.toJSON();
			seen.push(source);
			let result;
			if (utils_default.isArray(source)) {
				result = [];
				source.forEach((v, i) => {
					const reducedValue = visit(v);
					if (!utils_default.isUndefined(reducedValue)) result[i] = reducedValue;
				});
			} else {
				if (!utils_default.isPlainObject(source) && hasOwnOrPrototypeToJSON(source)) {
					seen.pop();
					return source;
				}
				result = Object.create(null);
				for (const [key, value] of Object.entries(source)) {
					const reducedValue = lowerKeys.has(key.toLowerCase()) ? REDACTED : visit(value);
					if (!utils_default.isUndefined(reducedValue)) result[key] = reducedValue;
				}
			}
			seen.pop();
			return result;
		};
		return visit(config);
	}
	var AxiosError = class AxiosError extends Error {
		static from(error, code, config, request, response, customProps) {
			const axiosError = new AxiosError(error.message, code || error.code, config, request, response);
			axiosError.cause = error;
			axiosError.name = error.name;
			if (error.status != null && axiosError.status == null) axiosError.status = error.status;
			customProps && Object.assign(axiosError, customProps);
			return axiosError;
		}
		/**
		* Create an Error with the specified message, config, error code, request and response.
		*
		* @param {string} message The error message.
		* @param {string} [code] The error code (for example, 'ECONNABORTED').
		* @param {Object} [config] The config.
		* @param {Object} [request] The request.
		* @param {Object} [response] The response.
		*
		* @returns {Error} The created error.
		*/
		constructor(message, code, config, request, response) {
			super(message);
			Object.defineProperty(this, "message", {
				__proto__: null,
				value: message,
				enumerable: true,
				writable: true,
				configurable: true
			});
			this.name = "AxiosError";
			this.isAxiosError = true;
			code && (this.code = code);
			config && (this.config = config);
			request && (this.request = request);
			if (response) {
				this.response = response;
				this.status = response.status;
			}
		}
		toJSON() {
			const config = this.config;
			const redactKeys = config && utils_default.hasOwnProp(config, "redact") ? config.redact : void 0;
			const serializedConfig = utils_default.isArray(redactKeys) && redactKeys.length > 0 ? redactConfig(config, redactKeys) : utils_default.toJSONObject(config);
			return {
				message: this.message,
				name: this.name,
				description: this.description,
				number: this.number,
				fileName: this.fileName,
				lineNumber: this.lineNumber,
				columnNumber: this.columnNumber,
				stack: this.stack,
				config: serializedConfig,
				code: this.code,
				status: this.status
			};
		}
	};
	AxiosError.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
	AxiosError.ERR_BAD_OPTION = "ERR_BAD_OPTION";
	AxiosError.ECONNABORTED = "ECONNABORTED";
	AxiosError.ETIMEDOUT = "ETIMEDOUT";
	AxiosError.ECONNREFUSED = "ECONNREFUSED";
	AxiosError.ERR_NETWORK = "ERR_NETWORK";
	AxiosError.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
	AxiosError.ERR_DEPRECATED = "ERR_DEPRECATED";
	AxiosError.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
	AxiosError.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
	AxiosError.ERR_CANCELED = "ERR_CANCELED";
	AxiosError.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
	AxiosError.ERR_INVALID_URL = "ERR_INVALID_URL";
	AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
	// node_modules/axios/lib/helpers/toFormData.js
	/**
	* Determines if the given thing is a array or js object.
	*
	* @param {string} thing - The object or array to be visited.
	*
	* @returns {boolean}
	*/
	function isVisitable(thing) {
		return utils_default.isPlainObject(thing) || utils_default.isArray(thing);
	}
	/**
	* It removes the brackets from the end of a string
	*
	* @param {string} key - The key of the parameter.
	*
	* @returns {string} the key without the brackets.
	*/
	function removeBrackets(key) {
		return utils_default.endsWith(key, "[]") ? key.slice(0, -2) : key;
	}
	/**
	* It takes a path, a key, and a boolean, and returns a string
	*
	* @param {string} path - The path to the current key.
	* @param {string} key - The key of the current object being iterated over.
	* @param {string} dots - If true, the key will be rendered with dots instead of brackets.
	*
	* @returns {string} The path to the current key.
	*/
	function renderKey(path, key, dots) {
		if (!path) return key;
		return path.concat(key).map(function each(token, i) {
			token = removeBrackets(token);
			return !dots && i ? "[" + token + "]" : token;
		}).join(dots ? "." : "");
	}
	/**
	* If the array is an array and none of its elements are visitable, then it's a flat array.
	*
	* @param {Array<any>} arr - The array to check
	*
	* @returns {boolean}
	*/
	function isFlatArray(arr) {
		return utils_default.isArray(arr) && !arr.some(isVisitable);
	}
	var predicates = utils_default.toFlatObject(utils_default, {}, null, function filter(prop) {
		return /^is[A-Z]/.test(prop);
	});
	/**
	* Convert a data object to FormData
	*
	* @param {Object} obj
	* @param {?Object} [formData]
	* @param {?Object} [options]
	* @param {Function} [options.visitor]
	* @param {Boolean} [options.metaTokens = true]
	* @param {Boolean} [options.dots = false]
	* @param {?Boolean} [options.indexes = false]
	*
	* @returns {Object}
	**/
	/**
	* It converts an object into a FormData object
	*
	* @param {Object<any, any>} obj - The object to convert to form data.
	* @param {string} formData - The FormData object to append to.
	* @param {Object<string, any>} options
	*
	* @returns
	*/
	function toFormData(obj, formData, options) {
		if (!utils_default.isObject(obj)) throw new TypeError("target must be an object");
		formData = formData || new FormData();
		options = utils_default.toFlatObject(options, {
			metaTokens: true,
			dots: false,
			indexes: false
		}, false, function defined(option, source) {
			return !utils_default.isUndefined(source[option]);
		});
		const metaTokens = options.metaTokens;
		const visitor = options.visitor || defaultVisitor;
		const dots = options.dots;
		const indexes = options.indexes;
		const _Blob = options.Blob || typeof Blob !== "undefined" && Blob;
		const maxDepth = options.maxDepth === void 0 ? 100 : options.maxDepth;
		const useBlob = _Blob && utils_default.isSpecCompliantForm(formData);
		if (!utils_default.isFunction(visitor)) throw new TypeError("visitor must be a function");
		function convertValue(value) {
			if (value === null) return "";
			if (utils_default.isDate(value)) return value.toISOString();
			if (utils_default.isBoolean(value)) return value.toString();
			if (!useBlob && utils_default.isBlob(value)) throw new AxiosError("Blob is not supported. Use a Buffer instead.");
			if (utils_default.isArrayBuffer(value) || utils_default.isTypedArray(value)) return useBlob && typeof Blob === "function" ? new Blob([value]) : Buffer.from(value);
			return value;
		}
		/**
		* Default visitor.
		*
		* @param {*} value
		* @param {String|Number} key
		* @param {Array<String|Number>} path
		* @this {FormData}
		*
		* @returns {boolean} return true to visit the each prop of the value recursively
		*/
		function defaultVisitor(value, key, path) {
			let arr = value;
			if (utils_default.isReactNative(formData) && utils_default.isReactNativeBlob(value)) {
				formData.append(renderKey(path, key, dots), convertValue(value));
				return false;
			}
			if (value && !path && typeof value === "object") {
				if (utils_default.endsWith(key, "{}")) {
					key = metaTokens ? key : key.slice(0, -2);
					value = JSON.stringify(value);
				} else if (utils_default.isArray(value) && isFlatArray(value) || (utils_default.isFileList(value) || utils_default.endsWith(key, "[]")) && (arr = utils_default.toArray(value))) {
					key = removeBrackets(key);
					arr.forEach(function each(el, index) {
						!(utils_default.isUndefined(el) || el === null) && formData.append(indexes === true ? renderKey([key], index, dots) : indexes === null ? key : key + "[]", convertValue(el));
					});
					return false;
				}
			}
			if (isVisitable(value)) return true;
			formData.append(renderKey(path, key, dots), convertValue(value));
			return false;
		}
		const stack = [];
		const exposedHelpers = Object.assign(predicates, {
			defaultVisitor,
			convertValue,
			isVisitable
		});
		function build(value, path, depth = 0) {
			if (utils_default.isUndefined(value)) return;
			if (depth > maxDepth) throw new AxiosError("Object is too deeply nested (" + depth + " levels). Max depth: " + maxDepth, AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED);
			if (stack.indexOf(value) !== -1) throw Error("Circular reference detected in " + path.join("."));
			stack.push(value);
			utils_default.forEach(value, function each(el, key) {
				if ((!(utils_default.isUndefined(el) || el === null) && visitor.call(formData, el, utils_default.isString(key) ? key.trim() : key, path, exposedHelpers)) === true) build(el, path ? path.concat(key) : [key], depth + 1);
			});
			stack.pop();
		}
		if (!utils_default.isObject(obj)) throw new TypeError("data must be an object");
		build(obj);
		return formData;
	}
	// node_modules/axios/lib/helpers/AxiosURLSearchParams.js
	/**
	* It encodes a string by replacing all characters that are not in the unreserved set with
	* their percent-encoded equivalents
	*
	* @param {string} str - The string to encode.
	*
	* @returns {string} The encoded string.
	*/
	function encode$1(str) {
		const charMap = {
			"!": "%21",
			"'": "%27",
			"(": "%28",
			")": "%29",
			"~": "%7E",
			"%20": "+"
		};
		return encodeURIComponent(str).replace(/[!'()~]|%20/g, function replacer(match) {
			return charMap[match];
		});
	}
	/**
	* It takes a params object and converts it to a FormData object
	*
	* @param {Object<string, any>} params - The parameters to be converted to a FormData object.
	* @param {Object<string, any>} options - The options object passed to the Axios constructor.
	*
	* @returns {void}
	*/
	function AxiosURLSearchParams(params, options) {
		this._pairs = [];
		params && toFormData(params, this, options);
	}
	var prototype = AxiosURLSearchParams.prototype;
	prototype.append = function append(name, value) {
		this._pairs.push([name, value]);
	};
	prototype.toString = function toString(encoder) {
		const _encode = encoder ? function(value) {
			return encoder.call(this, value, encode$1);
		} : encode$1;
		return this._pairs.map(function each(pair) {
			return _encode(pair[0]) + "=" + _encode(pair[1]);
		}, "").join("&");
	};
	// node_modules/axios/lib/helpers/buildURL.js
	/**
	* It replaces URL-encoded forms of `:`, `$`, `,`, and spaces with
	* their plain counterparts (`:`, `$`, `,`, `+`).
	*
	* @param {string} val The value to be encoded.
	*
	* @returns {string} The encoded value.
	*/
	function encode(val) {
		return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
	}
	/**
	* Build a URL by appending params to the end
	*
	* @param {string} url The base of the url (e.g., http://www.google.com)
	* @param {object} [params] The params to be appended
	* @param {?(object|Function)} options
	*
	* @returns {string} The formatted url
	*/
	function buildURL(url, params, options) {
		if (!params) return url;
		const _encode = options && options.encode || encode;
		const _options = utils_default.isFunction(options) ? { serialize: options } : options;
		const serializeFn = _options && _options.serialize;
		let serializedParams;
		if (serializeFn) serializedParams = serializeFn(params, _options);
		else serializedParams = utils_default.isURLSearchParams(params) ? params.toString() : new AxiosURLSearchParams(params, _options).toString(_encode);
		if (serializedParams) {
			const hashmarkIndex = url.indexOf("#");
			if (hashmarkIndex !== -1) url = url.slice(0, hashmarkIndex);
			url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
		}
		return url;
	}
	// node_modules/axios/lib/core/InterceptorManager.js
	var InterceptorManager = class {
		constructor() {
			this.handlers = [];
		}
		/**
		* Add a new interceptor to the stack
		*
		* @param {Function} fulfilled The function to handle `then` for a `Promise`
		* @param {Function} rejected The function to handle `reject` for a `Promise`
		* @param {Object} options The options for the interceptor, synchronous and runWhen
		*
		* @return {Number} An ID used to remove interceptor later
		*/
		use(fulfilled, rejected, options) {
			this.handlers.push({
				fulfilled,
				rejected,
				synchronous: options ? options.synchronous : false,
				runWhen: options ? options.runWhen : null
			});
			return this.handlers.length - 1;
		}
		/**
		* Remove an interceptor from the stack
		*
		* @param {Number} id The ID that was returned by `use`
		*
		* @returns {void}
		*/
		eject(id) {
			if (this.handlers[id]) this.handlers[id] = null;
		}
		/**
		* Clear all interceptors from the stack
		*
		* @returns {void}
		*/
		clear() {
			if (this.handlers) this.handlers = [];
		}
		/**
		* Iterate over all the registered interceptors
		*
		* This method is particularly useful for skipping over any
		* interceptors that may have become `null` calling `eject`.
		*
		* @param {Function} fn The function to call for each interceptor
		*
		* @returns {void}
		*/
		forEach(fn) {
			utils_default.forEach(this.handlers, function forEachHandler(h) {
				if (h !== null) fn(h);
			});
		}
	};
	// node_modules/axios/lib/defaults/transitional.js
	var transitional_default = {
		silentJSONParsing: true,
		forcedJSONParsing: true,
		clarifyTimeoutError: false,
		legacyInterceptorReqResOrdering: true
	};
	// node_modules/axios/lib/platform/browser/index.js
	var browser_default = {
		isBrowser: true,
		classes: {
			URLSearchParams: typeof URLSearchParams !== "undefined" ? URLSearchParams : AxiosURLSearchParams,
			FormData: typeof FormData !== "undefined" ? FormData : null,
			Blob: typeof Blob !== "undefined" ? Blob : null
		},
		protocols: [
			"http",
			"https",
			"file",
			"blob",
			"url",
			"data"
		]
	};
	// node_modules/axios/lib/platform/common/utils.js
	var utils_exports = /* @__PURE__ */ __exportAll({
		hasBrowserEnv: () => hasBrowserEnv,
		hasStandardBrowserEnv: () => hasStandardBrowserEnv,
		hasStandardBrowserWebWorkerEnv: () => hasStandardBrowserWebWorkerEnv,
		navigator: () => _navigator,
		origin: () => origin
	});
	var hasBrowserEnv = typeof window !== "undefined" && typeof document !== "undefined";
	var _navigator = typeof navigator === "object" && navigator || void 0;
	/**
	* Determine if we're running in a standard browser environment
	*
	* This allows axios to run in a web worker, and react-native.
	* Both environments support XMLHttpRequest, but not fully standard globals.
	*
	* web workers:
	*  typeof window -> undefined
	*  typeof document -> undefined
	*
	* react-native:
	*  navigator.product -> 'ReactNative'
	* nativescript
	*  navigator.product -> 'NativeScript' or 'NS'
	*
	* @returns {boolean}
	*/
	var hasStandardBrowserEnv = hasBrowserEnv && (!_navigator || [
		"ReactNative",
		"NativeScript",
		"NS"
	].indexOf(_navigator.product) < 0);
	/**
	* Determine if we're running in a standard browser webWorker environment
	*
	* Although the `isStandardBrowserEnv` method indicates that
	* `allows axios to run in a web worker`, the WebWorker will still be
	* filtered out due to its judgment standard
	* `typeof window !== 'undefined' && typeof document !== 'undefined'`.
	* This leads to a problem when axios post `FormData` in webWorker
	*/
	var hasStandardBrowserWebWorkerEnv = (() => {
		return typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope && typeof self.importScripts === "function";
	})();
	var origin = hasBrowserEnv && window.location.href || "http://localhost";
	// node_modules/axios/lib/platform/index.js
	var platform_default = {
		...utils_exports,
		...browser_default
	};
	// node_modules/axios/lib/helpers/toURLEncodedForm.js
	function toURLEncodedForm(data, options) {
		return toFormData(data, new platform_default.classes.URLSearchParams(), {
			visitor: function(value, key, path, helpers) {
				if (platform_default.isNode && utils_default.isBuffer(value)) {
					this.append(key, value.toString("base64"));
					return false;
				}
				return helpers.defaultVisitor.apply(this, arguments);
			},
			...options
		});
	}
	// node_modules/axios/lib/helpers/formDataToJSON.js
	/**
	* It takes a string like `foo[x][y][z]` and returns an array like `['foo', 'x', 'y', 'z']
	*
	* @param {string} name - The name of the property to get.
	*
	* @returns An array of strings.
	*/
	function parsePropPath(name) {
		return utils_default.matchAll(/\w+|\[(\w*)]/g, name).map((match) => {
			return match[0] === "[]" ? "" : match[1] || match[0];
		});
	}
	/**
	* Convert an array to an object.
	*
	* @param {Array<any>} arr - The array to convert to an object.
	*
	* @returns An object with the same keys and values as the array.
	*/
	function arrayToObject(arr) {
		const obj = {};
		const keys = Object.keys(arr);
		let i;
		const len = keys.length;
		let key;
		for (i = 0; i < len; i++) {
			key = keys[i];
			obj[key] = arr[key];
		}
		return obj;
	}
	/**
	* It takes a FormData object and returns a JavaScript object
	*
	* @param {string} formData The FormData object to convert to JSON.
	*
	* @returns {Object<string, any> | null} The converted object.
	*/
	function formDataToJSON(formData) {
		function buildPath(path, value, target, index) {
			let name = path[index++];
			if (name === "__proto__") return true;
			const isNumericKey = Number.isFinite(+name);
			const isLast = index >= path.length;
			name = !name && utils_default.isArray(target) ? target.length : name;
			if (isLast) {
				if (utils_default.hasOwnProp(target, name)) target[name] = utils_default.isArray(target[name]) ? target[name].concat(value) : [target[name], value];
				else target[name] = value;
				return !isNumericKey;
			}
			if (!target[name] || !utils_default.isObject(target[name])) target[name] = [];
			if (buildPath(path, value, target[name], index) && utils_default.isArray(target[name])) target[name] = arrayToObject(target[name]);
			return !isNumericKey;
		}
		if (utils_default.isFormData(formData) && utils_default.isFunction(formData.entries)) {
			const obj = {};
			utils_default.forEachEntry(formData, (name, value) => {
				buildPath(parsePropPath(name), value, obj, 0);
			});
			return obj;
		}
		return null;
	}
	// node_modules/axios/lib/defaults/index.js
	var own = (obj, key) => obj != null && utils_default.hasOwnProp(obj, key) ? obj[key] : void 0;
	/**
	* It takes a string, tries to parse it, and if it fails, it returns the stringified version
	* of the input
	*
	* @param {any} rawValue - The value to be stringified.
	* @param {Function} parser - A function that parses a string into a JavaScript object.
	* @param {Function} encoder - A function that takes a value and returns a string.
	*
	* @returns {string} A stringified version of the rawValue.
	*/
	function stringifySafely(rawValue, parser, encoder) {
		if (utils_default.isString(rawValue)) try {
			(parser || JSON.parse)(rawValue);
			return utils_default.trim(rawValue);
		} catch (e) {
			if (e.name !== "SyntaxError") throw e;
		}
		return (encoder || JSON.stringify)(rawValue);
	}
	var defaults = {
		transitional: transitional_default,
		adapter: [
			"xhr",
			"http",
			"fetch"
		],
		transformRequest: [function transformRequest(data, headers) {
			const contentType = headers.getContentType() || "";
			const hasJSONContentType = contentType.indexOf("application/json") > -1;
			const isObjectPayload = utils_default.isObject(data);
			if (isObjectPayload && utils_default.isHTMLForm(data)) data = new FormData(data);
			if (utils_default.isFormData(data)) return hasJSONContentType ? JSON.stringify(formDataToJSON(data)) : data;
			if (utils_default.isArrayBuffer(data) || utils_default.isBuffer(data) || utils_default.isStream(data) || utils_default.isFile(data) || utils_default.isBlob(data) || utils_default.isReadableStream(data)) return data;
			if (utils_default.isArrayBufferView(data)) return data.buffer;
			if (utils_default.isURLSearchParams(data)) {
				headers.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
				return data.toString();
			}
			let isFileList;
			if (isObjectPayload) {
				const formSerializer = own(this, "formSerializer");
				if (contentType.indexOf("application/x-www-form-urlencoded") > -1) return toURLEncodedForm(data, formSerializer).toString();
				if ((isFileList = utils_default.isFileList(data)) || contentType.indexOf("multipart/form-data") > -1) {
					const env = own(this, "env");
					const _FormData = env && env.FormData;
					return toFormData(isFileList ? { "files[]": data } : data, _FormData && new _FormData(), formSerializer);
				}
			}
			if (isObjectPayload || hasJSONContentType) {
				headers.setContentType("application/json", false);
				return stringifySafely(data);
			}
			return data;
		}],
		transformResponse: [function transformResponse(data) {
			const transitional = own(this, "transitional") || defaults.transitional;
			const forcedJSONParsing = transitional && transitional.forcedJSONParsing;
			const responseType = own(this, "responseType");
			const JSONRequested = responseType === "json";
			if (utils_default.isResponse(data) || utils_default.isReadableStream(data)) return data;
			if (data && utils_default.isString(data) && (forcedJSONParsing && !responseType || JSONRequested)) {
				const strictJSONParsing = !(transitional && transitional.silentJSONParsing) && JSONRequested;
				try {
					return JSON.parse(data, own(this, "parseReviver"));
				} catch (e) {
					if (strictJSONParsing) {
						if (e.name === "SyntaxError") throw AxiosError.from(e, AxiosError.ERR_BAD_RESPONSE, this, null, own(this, "response"));
						throw e;
					}
				}
			}
			return data;
		}],
		/**
		* A timeout in milliseconds to abort a request. If set to 0 (default) a
		* timeout is not created.
		*/
		timeout: 0,
		xsrfCookieName: "XSRF-TOKEN",
		xsrfHeaderName: "X-XSRF-TOKEN",
		maxContentLength: -1,
		maxBodyLength: -1,
		env: {
			FormData: platform_default.classes.FormData,
			Blob: platform_default.classes.Blob
		},
		validateStatus: function validateStatus(status) {
			return status >= 200 && status < 300;
		},
		headers: { common: {
			Accept: "application/json, text/plain, */*",
			"Content-Type": void 0
		} }
	};
	utils_default.forEach([
		"delete",
		"get",
		"head",
		"post",
		"put",
		"patch",
		"query"
	], (method) => {
		defaults.headers[method] = {};
	});
	// node_modules/axios/lib/core/transformData.js
	/**
	* Transform the data for a request or a response
	*
	* @param {Array|Function} fns A single function or Array of functions
	* @param {?Object} response The response object
	*
	* @returns {*} The resulting transformed data
	*/
	function transformData(fns, response) {
		const config = this || defaults;
		const context = response || config;
		const headers = AxiosHeaders.from(context.headers);
		let data = context.data;
		utils_default.forEach(fns, function transform(fn) {
			data = fn.call(config, data, headers.normalize(), response ? response.status : void 0);
		});
		headers.normalize();
		return data;
	}
	// node_modules/axios/lib/cancel/isCancel.js
	function isCancel(value) {
		return !!(value && value.__CANCEL__);
	}
	// node_modules/axios/lib/cancel/CanceledError.js
	var CanceledError = class extends AxiosError {
		/**
		* A `CanceledError` is an object that is thrown when an operation is canceled.
		*
		* @param {string=} message The message.
		* @param {Object=} config The config.
		* @param {Object=} request The request.
		*
		* @returns {CanceledError} The created error.
		*/
		constructor(message, config, request) {
			super(message == null ? "canceled" : message, AxiosError.ERR_CANCELED, config, request);
			this.name = "CanceledError";
			this.__CANCEL__ = true;
		}
	};
	// node_modules/axios/lib/core/settle.js
	/**
	* Resolve or reject a Promise based on response status.
	*
	* @param {Function} resolve A function that resolves the promise.
	* @param {Function} reject A function that rejects the promise.
	* @param {object} response The response.
	*
	* @returns {object} The response.
	*/
	function settle(resolve, reject, response) {
		const validateStatus = response.config.validateStatus;
		if (!response.status || !validateStatus || validateStatus(response.status)) resolve(response);
		else reject(new AxiosError("Request failed with status code " + response.status, response.status >= 400 && response.status < 500 ? AxiosError.ERR_BAD_REQUEST : AxiosError.ERR_BAD_RESPONSE, response.config, response.request, response));
	}
	// node_modules/axios/lib/helpers/parseProtocol.js
	function parseProtocol(url) {
		const match = /^([-+\w]{1,25}):(?:\/\/)?/.exec(url);
		return match && match[1] || "";
	}
	// node_modules/axios/lib/helpers/speedometer.js
	/**
	* Calculate data maxRate
	* @param {Number} [samplesCount= 10]
	* @param {Number} [min= 1000]
	* @returns {Function}
	*/
	function speedometer(samplesCount, min) {
		samplesCount = samplesCount || 10;
		const bytes = new Array(samplesCount);
		const timestamps = new Array(samplesCount);
		let head = 0;
		let tail = 0;
		let firstSampleTS;
		min = min !== void 0 ? min : 1e3;
		return function push(chunkLength) {
			const now = Date.now();
			const startedAt = timestamps[tail];
			if (!firstSampleTS) firstSampleTS = now;
			bytes[head] = chunkLength;
			timestamps[head] = now;
			let i = tail;
			let bytesCount = 0;
			while (i !== head) {
				bytesCount += bytes[i++];
				i = i % samplesCount;
			}
			head = (head + 1) % samplesCount;
			if (head === tail) tail = (tail + 1) % samplesCount;
			if (now - firstSampleTS < min) return;
			const passed = startedAt && now - startedAt;
			return passed ? Math.round(bytesCount * 1e3 / passed) : void 0;
		};
	}
	// node_modules/axios/lib/helpers/throttle.js
	/**
	* Throttle decorator
	* @param {Function} fn
	* @param {Number} freq
	* @return {Function}
	*/
	function throttle(fn, freq) {
		let timestamp = 0;
		let threshold = 1e3 / freq;
		let lastArgs;
		let timer;
		const invoke = (args, now = Date.now()) => {
			timestamp = now;
			lastArgs = null;
			if (timer) {
				clearTimeout(timer);
				timer = null;
			}
			fn(...args);
		};
		const throttled = (...args) => {
			const now = Date.now();
			const passed = now - timestamp;
			if (passed >= threshold) invoke(args, now);
			else {
				lastArgs = args;
				if (!timer) timer = setTimeout(() => {
					timer = null;
					invoke(lastArgs);
				}, threshold - passed);
			}
		};
		const flush = () => lastArgs && invoke(lastArgs);
		return [throttled, flush];
	}
	// node_modules/axios/lib/helpers/progressEventReducer.js
	var progressEventReducer = (listener, isDownloadStream, freq = 3) => {
		let bytesNotified = 0;
		const _speedometer = speedometer(50, 250);
		return throttle((e) => {
			const rawLoaded = e.loaded;
			const total = e.lengthComputable ? e.total : void 0;
			const loaded = total != null ? Math.min(rawLoaded, total) : rawLoaded;
			const progressBytes = Math.max(0, loaded - bytesNotified);
			const rate = _speedometer(progressBytes);
			bytesNotified = Math.max(bytesNotified, loaded);
			listener({
				loaded,
				total,
				progress: total ? loaded / total : void 0,
				bytes: progressBytes,
				rate: rate ? rate : void 0,
				estimated: rate && total ? (total - loaded) / rate : void 0,
				event: e,
				lengthComputable: total != null,
				[isDownloadStream ? "download" : "upload"]: true
			});
		}, freq);
	};
	var progressEventDecorator = (total, throttled) => {
		const lengthComputable = total != null;
		return [(loaded) => throttled[0]({
			lengthComputable,
			total,
			loaded
		}), throttled[1]];
	};
	var asyncDecorator = (fn) => (...args) => utils_default.asap(() => fn(...args));
	// node_modules/axios/lib/helpers/isURLSameOrigin.js
	var isURLSameOrigin_default = platform_default.hasStandardBrowserEnv ? ((origin, isMSIE) => (url) => {
		url = new URL(url, platform_default.origin);
		return origin.protocol === url.protocol && origin.host === url.host && (isMSIE || origin.port === url.port);
	})(new URL(platform_default.origin), platform_default.navigator && /(msie|trident)/i.test(platform_default.navigator.userAgent)) : () => true;
	// node_modules/axios/lib/helpers/cookies.js
	var cookies_default = platform_default.hasStandardBrowserEnv ? {
		write(name, value, expires, path, domain, secure, sameSite) {
			if (typeof document === "undefined") return;
			const cookie = [`${name}=${encodeURIComponent(value)}`];
			if (utils_default.isNumber(expires)) cookie.push(`expires=${new Date(expires).toUTCString()}`);
			if (utils_default.isString(path)) cookie.push(`path=${path}`);
			if (utils_default.isString(domain)) cookie.push(`domain=${domain}`);
			if (secure === true) cookie.push("secure");
			if (utils_default.isString(sameSite)) cookie.push(`SameSite=${sameSite}`);
			document.cookie = cookie.join("; ");
		},
		read(name) {
			if (typeof document === "undefined") return null;
			const cookies = document.cookie.split(";");
			for (let i = 0; i < cookies.length; i++) {
				const cookie = cookies[i].replace(/^\s+/, "");
				const eq = cookie.indexOf("=");
				if (eq !== -1 && cookie.slice(0, eq) === name) return decodeURIComponent(cookie.slice(eq + 1));
			}
			return null;
		},
		remove(name) {
			this.write(name, "", Date.now() - 864e5, "/");
		}
	} : {
		write() {},
		read() {
			return null;
		},
		remove() {}
	};
	// node_modules/axios/lib/helpers/isAbsoluteURL.js
	/**
	* Determines whether the specified URL is absolute
	*
	* @param {string} url The URL to test
	*
	* @returns {boolean} True if the specified URL is absolute, otherwise false
	*/
	function isAbsoluteURL(url) {
		if (typeof url !== "string") return false;
		return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
	}
	// node_modules/axios/lib/helpers/combineURLs.js
	/**
	* Creates a new URL by combining the specified URLs
	*
	* @param {string} baseURL The base URL
	* @param {string} relativeURL The relative URL
	*
	* @returns {string} The combined URL
	*/
	function combineURLs(baseURL, relativeURL) {
		return relativeURL ? baseURL.replace(/\/?\/$/, "") + "/" + relativeURL.replace(/^\/+/, "") : baseURL;
	}
	// node_modules/axios/lib/core/buildFullPath.js
	/**
	* Creates a new URL by combining the baseURL with the requestedURL,
	* only when the requestedURL is not already an absolute URL.
	* If the requestURL is absolute, this function returns the requestedURL untouched.
	*
	* @param {string} baseURL The base URL
	* @param {string} requestedURL Absolute or relative URL to combine
	*
	* @returns {string} The combined full path
	*/
	function buildFullPath(baseURL, requestedURL, allowAbsoluteUrls) {
		let isRelativeUrl = !isAbsoluteURL(requestedURL);
		if (baseURL && (isRelativeUrl || allowAbsoluteUrls === false)) return combineURLs(baseURL, requestedURL);
		return requestedURL;
	}
	// node_modules/axios/lib/core/mergeConfig.js
	var headersToObject = (thing) => thing instanceof AxiosHeaders ? { ...thing } : thing;
	/**
	* Config-specific merge-function which creates a new config-object
	* by merging two configuration objects together.
	*
	* @param {Object} config1
	* @param {Object} config2
	*
	* @returns {Object} New object resulting from merging config2 to config1
	*/
	function mergeConfig(config1, config2) {
		config2 = config2 || {};
		const config = Object.create(null);
		Object.defineProperty(config, "hasOwnProperty", {
			__proto__: null,
			value: Object.prototype.hasOwnProperty,
			enumerable: false,
			writable: true,
			configurable: true
		});
		function getMergedValue(target, source, prop, caseless) {
			if (utils_default.isPlainObject(target) && utils_default.isPlainObject(source)) return utils_default.merge.call({ caseless }, target, source);
			else if (utils_default.isPlainObject(source)) return utils_default.merge({}, source);
			else if (utils_default.isArray(source)) return source.slice();
			return source;
		}
		function mergeDeepProperties(a, b, prop, caseless) {
			if (!utils_default.isUndefined(b)) return getMergedValue(a, b, prop, caseless);
			else if (!utils_default.isUndefined(a)) return getMergedValue(void 0, a, prop, caseless);
		}
		function valueFromConfig2(a, b) {
			if (!utils_default.isUndefined(b)) return getMergedValue(void 0, b);
		}
		function defaultToConfig2(a, b) {
			if (!utils_default.isUndefined(b)) return getMergedValue(void 0, b);
			else if (!utils_default.isUndefined(a)) return getMergedValue(void 0, a);
		}
		function mergeDirectKeys(a, b, prop) {
			if (utils_default.hasOwnProp(config2, prop)) return getMergedValue(a, b);
			else if (utils_default.hasOwnProp(config1, prop)) return getMergedValue(void 0, a);
		}
		const mergeMap = {
			url: valueFromConfig2,
			method: valueFromConfig2,
			data: valueFromConfig2,
			baseURL: defaultToConfig2,
			transformRequest: defaultToConfig2,
			transformResponse: defaultToConfig2,
			paramsSerializer: defaultToConfig2,
			timeout: defaultToConfig2,
			timeoutMessage: defaultToConfig2,
			withCredentials: defaultToConfig2,
			withXSRFToken: defaultToConfig2,
			adapter: defaultToConfig2,
			responseType: defaultToConfig2,
			xsrfCookieName: defaultToConfig2,
			xsrfHeaderName: defaultToConfig2,
			onUploadProgress: defaultToConfig2,
			onDownloadProgress: defaultToConfig2,
			decompress: defaultToConfig2,
			maxContentLength: defaultToConfig2,
			maxBodyLength: defaultToConfig2,
			beforeRedirect: defaultToConfig2,
			transport: defaultToConfig2,
			httpAgent: defaultToConfig2,
			httpsAgent: defaultToConfig2,
			cancelToken: defaultToConfig2,
			socketPath: defaultToConfig2,
			allowedSocketPaths: defaultToConfig2,
			responseEncoding: defaultToConfig2,
			validateStatus: mergeDirectKeys,
			headers: (a, b, prop) => mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true)
		};
		utils_default.forEach(Object.keys({
			...config1,
			...config2
		}), function computeConfigValue(prop) {
			if (prop === "__proto__" || prop === "constructor" || prop === "prototype") return;
			const merge = utils_default.hasOwnProp(mergeMap, prop) ? mergeMap[prop] : mergeDeepProperties;
			const configValue = merge(utils_default.hasOwnProp(config1, prop) ? config1[prop] : void 0, utils_default.hasOwnProp(config2, prop) ? config2[prop] : void 0, prop);
			utils_default.isUndefined(configValue) && merge !== mergeDirectKeys || (config[prop] = configValue);
		});
		return config;
	}
	// node_modules/axios/lib/helpers/resolveConfig.js
	var FORM_DATA_CONTENT_HEADERS = ["content-type", "content-length"];
	function setFormDataHeaders(headers, formHeaders, policy) {
		if (policy !== "content-only") {
			headers.set(formHeaders);
			return;
		}
		Object.entries(formHeaders).forEach(([key, val]) => {
			if (FORM_DATA_CONTENT_HEADERS.includes(key.toLowerCase())) headers.set(key, val);
		});
	}
	/**
	* Encode a UTF-8 string to a Latin-1 byte string for use with btoa().
	* This is a modern replacement for the deprecated unescape(encodeURIComponent(str)) pattern.
	*
	* @param {string} str The string to encode
	*
	* @returns {string} UTF-8 bytes as a Latin-1 string
	*/
	var encodeUTF8 = (str) => encodeURIComponent(str).replace(/%([0-9A-F]{2})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
	var resolveConfig_default = (config) => {
		const newConfig = mergeConfig({}, config);
		const own = (key) => utils_default.hasOwnProp(newConfig, key) ? newConfig[key] : void 0;
		const data = own("data");
		let withXSRFToken = own("withXSRFToken");
		const xsrfHeaderName = own("xsrfHeaderName");
		const xsrfCookieName = own("xsrfCookieName");
		let headers = own("headers");
		const auth = own("auth");
		const baseURL = own("baseURL");
		const allowAbsoluteUrls = own("allowAbsoluteUrls");
		const url = own("url");
		newConfig.headers = headers = AxiosHeaders.from(headers);
		newConfig.url = buildURL(buildFullPath(baseURL, url, allowAbsoluteUrls), config.params, config.paramsSerializer);
		if (auth) headers.set("Authorization", "Basic " + btoa((auth.username || "") + ":" + (auth.password ? encodeUTF8(auth.password) : "")));
		if (utils_default.isFormData(data)) {
			if (platform_default.hasStandardBrowserEnv || platform_default.hasStandardBrowserWebWorkerEnv) headers.setContentType(void 0);
			else if (utils_default.isFunction(data.getHeaders)) setFormDataHeaders(headers, data.getHeaders(), own("formDataHeaderPolicy"));
		}
		if (platform_default.hasStandardBrowserEnv) {
			if (utils_default.isFunction(withXSRFToken)) withXSRFToken = withXSRFToken(newConfig);
			if (withXSRFToken === true || withXSRFToken == null && isURLSameOrigin_default(newConfig.url)) {
				const xsrfValue = xsrfHeaderName && xsrfCookieName && cookies_default.read(xsrfCookieName);
				if (xsrfValue) headers.set(xsrfHeaderName, xsrfValue);
			}
		}
		return newConfig;
	};
	var xhr_default = typeof XMLHttpRequest !== "undefined" && function(config) {
		return new Promise(function dispatchXhrRequest(resolve, reject) {
			const _config = resolveConfig_default(config);
			let requestData = _config.data;
			const requestHeaders = AxiosHeaders.from(_config.headers).normalize();
			let { responseType, onUploadProgress, onDownloadProgress } = _config;
			let onCanceled;
			let uploadThrottled, downloadThrottled;
			let flushUpload, flushDownload;
			function done() {
				flushUpload && flushUpload();
				flushDownload && flushDownload();
				_config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
				_config.signal && _config.signal.removeEventListener("abort", onCanceled);
			}
			let request = new XMLHttpRequest();
			request.open(_config.method.toUpperCase(), _config.url, true);
			request.timeout = _config.timeout;
			function onloadend() {
				if (!request) return;
				const responseHeaders = AxiosHeaders.from("getAllResponseHeaders" in request && request.getAllResponseHeaders());
				settle(function _resolve(value) {
					resolve(value);
					done();
				}, function _reject(err) {
					reject(err);
					done();
				}, {
					data: !responseType || responseType === "text" || responseType === "json" ? request.responseText : request.response,
					status: request.status,
					statusText: request.statusText,
					headers: responseHeaders,
					config,
					request
				});
				request = null;
			}
			if ("onloadend" in request) request.onloadend = onloadend;
			else request.onreadystatechange = function handleLoad() {
				if (!request || request.readyState !== 4) return;
				if (request.status === 0 && !(request.responseURL && request.responseURL.startsWith("file:"))) return;
				setTimeout(onloadend);
			};
			request.onabort = function handleAbort() {
				if (!request) return;
				reject(new AxiosError("Request aborted", AxiosError.ECONNABORTED, config, request));
				done();
				request = null;
			};
			request.onerror = function handleError(event) {
				const err = new AxiosError(event && event.message ? event.message : "Network Error", AxiosError.ERR_NETWORK, config, request);
				err.event = event || null;
				reject(err);
				done();
				request = null;
			};
			request.ontimeout = function handleTimeout() {
				let timeoutErrorMessage = _config.timeout ? "timeout of " + _config.timeout + "ms exceeded" : "timeout exceeded";
				const transitional = _config.transitional || transitional_default;
				if (_config.timeoutErrorMessage) timeoutErrorMessage = _config.timeoutErrorMessage;
				reject(new AxiosError(timeoutErrorMessage, transitional.clarifyTimeoutError ? AxiosError.ETIMEDOUT : AxiosError.ECONNABORTED, config, request));
				done();
				request = null;
			};
			requestData === void 0 && requestHeaders.setContentType(null);
			if ("setRequestHeader" in request) utils_default.forEach(requestHeaders.toJSON(), function setRequestHeader(val, key) {
				request.setRequestHeader(key, val);
			});
			if (!utils_default.isUndefined(_config.withCredentials)) request.withCredentials = !!_config.withCredentials;
			if (responseType && responseType !== "json") request.responseType = _config.responseType;
			if (onDownloadProgress) {
				[downloadThrottled, flushDownload] = progressEventReducer(onDownloadProgress, true);
				request.addEventListener("progress", downloadThrottled);
			}
			if (onUploadProgress && request.upload) {
				[uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
				request.upload.addEventListener("progress", uploadThrottled);
				request.upload.addEventListener("loadend", flushUpload);
			}
			if (_config.cancelToken || _config.signal) {
				onCanceled = (cancel) => {
					if (!request) return;
					reject(!cancel || cancel.type ? new CanceledError(null, config, request) : cancel);
					request.abort();
					done();
					request = null;
				};
				_config.cancelToken && _config.cancelToken.subscribe(onCanceled);
				if (_config.signal) _config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
			}
			const protocol = parseProtocol(_config.url);
			if (protocol && !platform_default.protocols.includes(protocol)) {
				reject(new AxiosError("Unsupported protocol " + protocol + ":", AxiosError.ERR_BAD_REQUEST, config));
				return;
			}
			request.send(requestData || null);
		});
	};
	// node_modules/axios/lib/helpers/composeSignals.js
	var composeSignals = (signals, timeout) => {
		const { length } = signals = signals ? signals.filter(Boolean) : [];
		if (timeout || length) {
			let controller = new AbortController();
			let aborted;
			const onabort = function(reason) {
				if (!aborted) {
					aborted = true;
					unsubscribe();
					const err = reason instanceof Error ? reason : this.reason;
					controller.abort(err instanceof AxiosError ? err : new CanceledError(err instanceof Error ? err.message : err));
				}
			};
			let timer = timeout && setTimeout(() => {
				timer = null;
				onabort(new AxiosError(`timeout of ${timeout}ms exceeded`, AxiosError.ETIMEDOUT));
			}, timeout);
			const unsubscribe = () => {
				if (signals) {
					timer && clearTimeout(timer);
					timer = null;
					signals.forEach((signal) => {
						signal.unsubscribe ? signal.unsubscribe(onabort) : signal.removeEventListener("abort", onabort);
					});
					signals = null;
				}
			};
			signals.forEach((signal) => signal.addEventListener("abort", onabort));
			const { signal } = controller;
			signal.unsubscribe = () => utils_default.asap(unsubscribe);
			return signal;
		}
	};
	// node_modules/axios/lib/helpers/trackStream.js
	var streamChunk = function* (chunk, chunkSize) {
		let len = chunk.byteLength;
		if (!chunkSize || len < chunkSize) {
			yield chunk;
			return;
		}
		let pos = 0;
		let end;
		while (pos < len) {
			end = pos + chunkSize;
			yield chunk.slice(pos, end);
			pos = end;
		}
	};
	var readBytes = async function* (iterable, chunkSize) {
		for await (const chunk of readStream(iterable)) yield* streamChunk(chunk, chunkSize);
	};
	var readStream = async function* (stream) {
		if (stream[Symbol.asyncIterator]) {
			yield* stream;
			return;
		}
		const reader = stream.getReader();
		try {
			for (;;) {
				const { done, value } = await reader.read();
				if (done) break;
				yield value;
			}
		} finally {
			await reader.cancel();
		}
	};
	var trackStream = (stream, chunkSize, onProgress, onFinish) => {
		const iterator = readBytes(stream, chunkSize);
		let bytes = 0;
		let done;
		let _onFinish = (e) => {
			if (!done) {
				done = true;
				onFinish && onFinish(e);
			}
		};
		return new ReadableStream({
			async pull(controller) {
				try {
					const { done, value } = await iterator.next();
					if (done) {
						_onFinish();
						controller.close();
						return;
					}
					let len = value.byteLength;
					if (onProgress) onProgress(bytes += len);
					controller.enqueue(new Uint8Array(value));
				} catch (err) {
					_onFinish(err);
					throw err;
				}
			},
			cancel(reason) {
				_onFinish(reason);
				return iterator.return();
			}
		}, { highWaterMark: 2 });
	};
	// node_modules/axios/lib/helpers/estimateDataURLDecodedBytes.js
	/**
	* Estimate decoded byte length of a data:// URL *without* allocating large buffers.
	* - For base64: compute exact decoded size using length and padding;
	*               handle %XX at the character-count level (no string allocation).
	* - For non-base64: use UTF-8 byteLength of the encoded body as a safe upper bound.
	*
	* @param {string} url
	* @returns {number}
	*/
	function estimateDataURLDecodedBytes(url) {
		if (!url || typeof url !== "string") return 0;
		if (!url.startsWith("data:")) return 0;
		const comma = url.indexOf(",");
		if (comma < 0) return 0;
		const meta = url.slice(5, comma);
		const body = url.slice(comma + 1);
		if (/;base64/i.test(meta)) {
			let effectiveLen = body.length;
			const len = body.length;
			for (let i = 0; i < len; i++) if (body.charCodeAt(i) === 37 && i + 2 < len) {
				const a = body.charCodeAt(i + 1);
				const b = body.charCodeAt(i + 2);
				if ((a >= 48 && a <= 57 || a >= 65 && a <= 70 || a >= 97 && a <= 102) && (b >= 48 && b <= 57 || b >= 65 && b <= 70 || b >= 97 && b <= 102)) {
					effectiveLen -= 2;
					i += 2;
				}
			}
			let pad = 0;
			let idx = len - 1;
			const tailIsPct3D = (j) => j >= 2 && body.charCodeAt(j - 2) === 37 && body.charCodeAt(j - 1) === 51 && (body.charCodeAt(j) === 68 || body.charCodeAt(j) === 100);
			if (idx >= 0) {
				if (body.charCodeAt(idx) === 61) {
					pad++;
					idx--;
				} else if (tailIsPct3D(idx)) {
					pad++;
					idx -= 3;
				}
			}
			if (pad === 1 && idx >= 0) {
				if (body.charCodeAt(idx) === 61) pad++;
				else if (tailIsPct3D(idx)) pad++;
			}
			const bytes = Math.floor(effectiveLen / 4) * 3 - (pad || 0);
			return bytes > 0 ? bytes : 0;
		}
		if (typeof Buffer !== "undefined" && typeof Buffer.byteLength === "function") return Buffer.byteLength(body, "utf8");
		let bytes = 0;
		for (let i = 0, len = body.length; i < len; i++) {
			const c = body.charCodeAt(i);
			if (c < 128) bytes += 1;
			else if (c < 2048) bytes += 2;
			else if (c >= 55296 && c <= 56319 && i + 1 < len) {
				const next = body.charCodeAt(i + 1);
				if (next >= 56320 && next <= 57343) {
					bytes += 4;
					i++;
				} else bytes += 3;
			} else bytes += 3;
		}
		return bytes;
	}
	// node_modules/axios/lib/env/data.js
	var VERSION = "1.16.0";
	// node_modules/axios/lib/adapters/fetch.js
	var DEFAULT_CHUNK_SIZE = 65536;
	var { isFunction } = utils_default;
	var test = (fn, ...args) => {
		try {
			return !!fn(...args);
		} catch (e) {
			return false;
		}
	};
	var factory = (env) => {
		const globalObject = utils_default.global ?? globalThis;
		const { ReadableStream, TextEncoder } = globalObject;
		env = utils_default.merge.call({ skipUndefined: true }, {
			Request: globalObject.Request,
			Response: globalObject.Response
		}, env);
		const { fetch: envFetch, Request, Response } = env;
		const isFetchSupported = envFetch ? isFunction(envFetch) : typeof fetch === "function";
		const isRequestSupported = isFunction(Request);
		const isResponseSupported = isFunction(Response);
		if (!isFetchSupported) return false;
		const isReadableStreamSupported = isFetchSupported && isFunction(ReadableStream);
		const encodeText = isFetchSupported && (typeof TextEncoder === "function" ? ((encoder) => (str) => encoder.encode(str))(new TextEncoder()) : async (str) => new Uint8Array(await new Request(str).arrayBuffer()));
		const supportsRequestStream = isRequestSupported && isReadableStreamSupported && test(() => {
			let duplexAccessed = false;
			const request = new Request(platform_default.origin, {
				body: new ReadableStream(),
				method: "POST",
				get duplex() {
					duplexAccessed = true;
					return "half";
				}
			});
			const hasContentType = request.headers.has("Content-Type");
			if (request.body != null) request.body.cancel();
			return duplexAccessed && !hasContentType;
		});
		const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(() => utils_default.isReadableStream(new Response("").body));
		const resolvers = { stream: supportsResponseStream && ((res) => res.body) };
		isFetchSupported && (() => {
			[
				"text",
				"arrayBuffer",
				"blob",
				"formData",
				"stream"
			].forEach((type) => {
				!resolvers[type] && (resolvers[type] = (res, config) => {
					let method = res && res[type];
					if (method) return method.call(res);
					throw new AxiosError(`Response type '${type}' is not supported`, AxiosError.ERR_NOT_SUPPORT, config);
				});
			});
		})();
		const getBodyLength = async (body) => {
			if (body == null) return 0;
			if (utils_default.isBlob(body)) return body.size;
			if (utils_default.isSpecCompliantForm(body)) return (await new Request(platform_default.origin, {
				method: "POST",
				body
			}).arrayBuffer()).byteLength;
			if (utils_default.isArrayBufferView(body) || utils_default.isArrayBuffer(body)) return body.byteLength;
			if (utils_default.isURLSearchParams(body)) body = body + "";
			if (utils_default.isString(body)) return (await encodeText(body)).byteLength;
		};
		const resolveBodyLength = async (headers, body) => {
			const length = utils_default.toFiniteNumber(headers.getContentLength());
			return length == null ? getBodyLength(body) : length;
		};
		return async (config) => {
			let { url, method, data, signal, cancelToken, timeout, onDownloadProgress, onUploadProgress, responseType, headers, withCredentials = "same-origin", fetchOptions, maxContentLength, maxBodyLength } = resolveConfig_default(config);
			const hasMaxContentLength = utils_default.isNumber(maxContentLength) && maxContentLength > -1;
			const hasMaxBodyLength = utils_default.isNumber(maxBodyLength) && maxBodyLength > -1;
			let _fetch = envFetch || fetch;
			responseType = responseType ? (responseType + "").toLowerCase() : "text";
			let composedSignal = composeSignals([signal, cancelToken && cancelToken.toAbortSignal()], timeout);
			let request = null;
			const unsubscribe = composedSignal && composedSignal.unsubscribe && (() => {
				composedSignal.unsubscribe();
			});
			let requestContentLength;
			try {
				if (hasMaxContentLength && typeof url === "string" && url.startsWith("data:")) {
					if (estimateDataURLDecodedBytes(url) > maxContentLength) throw new AxiosError("maxContentLength size of " + maxContentLength + " exceeded", AxiosError.ERR_BAD_RESPONSE, config, request);
				}
				if (hasMaxBodyLength && method !== "get" && method !== "head") {
					const outboundLength = await resolveBodyLength(headers, data);
					if (typeof outboundLength === "number" && isFinite(outboundLength) && outboundLength > maxBodyLength) throw new AxiosError("Request body larger than maxBodyLength limit", AxiosError.ERR_BAD_REQUEST, config, request);
				}
				if (onUploadProgress && supportsRequestStream && method !== "get" && method !== "head" && (requestContentLength = await resolveBodyLength(headers, data)) !== 0) {
					let _request = new Request(url, {
						method: "POST",
						body: data,
						duplex: "half"
					});
					let contentTypeHeader;
					if (utils_default.isFormData(data) && (contentTypeHeader = _request.headers.get("content-type"))) headers.setContentType(contentTypeHeader);
					if (_request.body) {
						const [onProgress, flush] = progressEventDecorator(requestContentLength, progressEventReducer(asyncDecorator(onUploadProgress)));
						data = trackStream(_request.body, DEFAULT_CHUNK_SIZE, onProgress, flush);
					}
				}
				if (!utils_default.isString(withCredentials)) withCredentials = withCredentials ? "include" : "omit";
				const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;
				if (utils_default.isFormData(data)) {
					const contentType = headers.getContentType();
					if (contentType && /^multipart\/form-data/i.test(contentType) && !/boundary=/i.test(contentType)) headers.delete("content-type");
				}
				headers.set("User-Agent", "axios/" + VERSION, false);
				const resolvedOptions = {
					...fetchOptions,
					signal: composedSignal,
					method: method.toUpperCase(),
					headers: headers.normalize().toJSON(),
					body: data,
					duplex: "half",
					credentials: isCredentialsSupported ? withCredentials : void 0
				};
				request = isRequestSupported && new Request(url, resolvedOptions);
				let response = await (isRequestSupported ? _fetch(request, fetchOptions) : _fetch(url, resolvedOptions));
				if (hasMaxContentLength) {
					const declaredLength = utils_default.toFiniteNumber(response.headers.get("content-length"));
					if (declaredLength != null && declaredLength > maxContentLength) throw new AxiosError("maxContentLength size of " + maxContentLength + " exceeded", AxiosError.ERR_BAD_RESPONSE, config, request);
				}
				const isStreamResponse = supportsResponseStream && (responseType === "stream" || responseType === "response");
				if (supportsResponseStream && response.body && (onDownloadProgress || hasMaxContentLength || isStreamResponse && unsubscribe)) {
					const options = {};
					[
						"status",
						"statusText",
						"headers"
					].forEach((prop) => {
						options[prop] = response[prop];
					});
					const responseContentLength = utils_default.toFiniteNumber(response.headers.get("content-length"));
					const [onProgress, flush] = onDownloadProgress && progressEventDecorator(responseContentLength, progressEventReducer(asyncDecorator(onDownloadProgress), true)) || [];
					let bytesRead = 0;
					const onChunkProgress = (loadedBytes) => {
						if (hasMaxContentLength) {
							bytesRead = loadedBytes;
							if (bytesRead > maxContentLength) throw new AxiosError("maxContentLength size of " + maxContentLength + " exceeded", AxiosError.ERR_BAD_RESPONSE, config, request);
						}
						onProgress && onProgress(loadedBytes);
					};
					response = new Response(trackStream(response.body, DEFAULT_CHUNK_SIZE, onChunkProgress, () => {
						flush && flush();
						unsubscribe && unsubscribe();
					}), options);
				}
				responseType = responseType || "text";
				let responseData = await resolvers[utils_default.findKey(resolvers, responseType) || "text"](response, config);
				if (hasMaxContentLength && !supportsResponseStream && !isStreamResponse) {
					let materializedSize;
					if (responseData != null) {
						if (typeof responseData.byteLength === "number") materializedSize = responseData.byteLength;
						else if (typeof responseData.size === "number") materializedSize = responseData.size;
						else if (typeof responseData === "string") materializedSize = typeof TextEncoder === "function" ? new TextEncoder().encode(responseData).byteLength : responseData.length;
					}
					if (typeof materializedSize === "number" && materializedSize > maxContentLength) throw new AxiosError("maxContentLength size of " + maxContentLength + " exceeded", AxiosError.ERR_BAD_RESPONSE, config, request);
				}
				!isStreamResponse && unsubscribe && unsubscribe();
				return await new Promise((resolve, reject) => {
					settle(resolve, reject, {
						data: responseData,
						headers: AxiosHeaders.from(response.headers),
						status: response.status,
						statusText: response.statusText,
						config,
						request
					});
				});
			} catch (err) {
				unsubscribe && unsubscribe();
				if (composedSignal && composedSignal.aborted && composedSignal.reason instanceof AxiosError) {
					const canceledError = composedSignal.reason;
					canceledError.config = config;
					request && (canceledError.request = request);
					err !== canceledError && (canceledError.cause = err);
					throw canceledError;
				}
				if (err && err.name === "TypeError" && /Load failed|fetch/i.test(err.message)) throw Object.assign(new AxiosError("Network Error", AxiosError.ERR_NETWORK, config, request, err && err.response), { cause: err.cause || err });
				throw AxiosError.from(err, err && err.code, config, request, err && err.response);
			}
		};
	};
	var seedCache = /* @__PURE__ */ new Map();
	var getFetch = (config) => {
		let env = config && config.env || {};
		const { fetch, Request, Response } = env;
		const seeds = [
			Request,
			Response,
			fetch
		];
		let i = seeds.length, seed, target, map = seedCache;
		while (i--) {
			seed = seeds[i];
			target = map.get(seed);
			target === void 0 && map.set(seed, target = i ? /* @__PURE__ */ new Map() : factory(env));
			map = target;
		}
		return target;
	};
	getFetch();
	// node_modules/axios/lib/adapters/adapters.js
	/**
	* Known adapters mapping.
	* Provides environment-specific adapters for Axios:
	* - `http` for Node.js
	* - `xhr` for browsers
	* - `fetch` for fetch API-based requests
	*
	* @type {Object<string, Function|Object>}
	*/
	var knownAdapters = {
		http: null,
		xhr: xhr_default,
		fetch: { get: getFetch }
	};
	utils_default.forEach(knownAdapters, (fn, value) => {
		if (fn) {
			try {
				Object.defineProperty(fn, "name", {
					__proto__: null,
					value
				});
			} catch (e) {}
			Object.defineProperty(fn, "adapterName", {
				__proto__: null,
				value
			});
		}
	});
	/**
	* Render a rejection reason string for unknown or unsupported adapters
	*
	* @param {string} reason
	* @returns {string}
	*/
	var renderReason = (reason) => `- ${reason}`;
	/**
	* Check if the adapter is resolved (function, null, or false)
	*
	* @param {Function|null|false} adapter
	* @returns {boolean}
	*/
	var isResolvedHandle = (adapter) => utils_default.isFunction(adapter) || adapter === null || adapter === false;
	/**
	* Get the first suitable adapter from the provided list.
	* Tries each adapter in order until a supported one is found.
	* Throws an AxiosError if no adapter is suitable.
	*
	* @param {Array<string|Function>|string|Function} adapters - Adapter(s) by name or function.
	* @param {Object} config - Axios request configuration
	* @throws {AxiosError} If no suitable adapter is available
	* @returns {Function} The resolved adapter function
	*/
	function getAdapter(adapters, config) {
		adapters = utils_default.isArray(adapters) ? adapters : [adapters];
		const { length } = adapters;
		let nameOrAdapter;
		let adapter;
		const rejectedReasons = {};
		for (let i = 0; i < length; i++) {
			nameOrAdapter = adapters[i];
			let id;
			adapter = nameOrAdapter;
			if (!isResolvedHandle(nameOrAdapter)) {
				adapter = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
				if (adapter === void 0) throw new AxiosError(`Unknown adapter '${id}'`);
			}
			if (adapter && (utils_default.isFunction(adapter) || (adapter = adapter.get(config)))) break;
			rejectedReasons[id || "#" + i] = adapter;
		}
		if (!adapter) {
			const reasons = Object.entries(rejectedReasons).map(([id, state]) => `adapter ${id} ` + (state === false ? "is not supported by the environment" : "is not available in the build"));
			throw new AxiosError(`There is no suitable adapter to dispatch the request ` + (length ? reasons.length > 1 ? "since :\n" + reasons.map(renderReason).join("\n") : " " + renderReason(reasons[0]) : "as no adapter specified"), "ERR_NOT_SUPPORT");
		}
		return adapter;
	}
	/**
	* Exports Axios adapters and utility to resolve an adapter
	*/
	var adapters_default = {
		/**
		* Resolve an adapter from a list of adapter names or functions.
		* @type {Function}
		*/
		getAdapter,
		/**
		* Exposes all known adapters
		* @type {Object<string, Function|Object>}
		*/
		adapters: knownAdapters
	};
	// node_modules/axios/lib/core/dispatchRequest.js
	/**
	* Throws a `CanceledError` if cancellation has been requested.
	*
	* @param {Object} config The config that is to be used for the request
	*
	* @returns {void}
	*/
	function throwIfCancellationRequested(config) {
		if (config.cancelToken) config.cancelToken.throwIfRequested();
		if (config.signal && config.signal.aborted) throw new CanceledError(null, config);
	}
	/**
	* Dispatch a request to the server using the configured adapter.
	*
	* @param {object} config The config that is to be used for the request
	*
	* @returns {Promise} The Promise to be fulfilled
	*/
	function dispatchRequest(config) {
		throwIfCancellationRequested(config);
		config.headers = AxiosHeaders.from(config.headers);
		config.data = transformData.call(config, config.transformRequest);
		if ([
			"post",
			"put",
			"patch"
		].indexOf(config.method) !== -1) config.headers.setContentType("application/x-www-form-urlencoded", false);
		return adapters_default.getAdapter(config.adapter || defaults.adapter, config)(config).then(function onAdapterResolution(response) {
			throwIfCancellationRequested(config);
			config.response = response;
			try {
				response.data = transformData.call(config, config.transformResponse, response);
			} finally {
				delete config.response;
			}
			response.headers = AxiosHeaders.from(response.headers);
			return response;
		}, function onAdapterRejection(reason) {
			if (!isCancel(reason)) {
				throwIfCancellationRequested(config);
				if (reason && reason.response) {
					config.response = reason.response;
					try {
						reason.response.data = transformData.call(config, config.transformResponse, reason.response);
					} finally {
						delete config.response;
					}
					reason.response.headers = AxiosHeaders.from(reason.response.headers);
				}
			}
			return Promise.reject(reason);
		});
	}
	// node_modules/axios/lib/helpers/validator.js
	var validators$1 = {};
	[
		"object",
		"boolean",
		"number",
		"function",
		"string",
		"symbol"
	].forEach((type, i) => {
		validators$1[type] = function validator(thing) {
			return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
		};
	});
	var deprecatedWarnings = {};
	/**
	* Transitional option validator
	*
	* @param {function|boolean?} validator - set to false if the transitional option has been removed
	* @param {string?} version - deprecated version / removed since version
	* @param {string?} message - some message with additional info
	*
	* @returns {function}
	*/
	validators$1.transitional = function transitional(validator, version, message) {
		function formatMessage(opt, desc) {
			return "[Axios v" + VERSION + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
		}
		return (value, opt, opts) => {
			if (validator === false) throw new AxiosError(formatMessage(opt, " has been removed" + (version ? " in " + version : "")), AxiosError.ERR_DEPRECATED);
			if (version && !deprecatedWarnings[opt]) {
				deprecatedWarnings[opt] = true;
				console.warn(formatMessage(opt, " has been deprecated since v" + version + " and will be removed in the near future"));
			}
			return validator ? validator(value, opt, opts) : true;
		};
	};
	validators$1.spelling = function spelling(correctSpelling) {
		return (value, opt) => {
			console.warn(`${opt} is likely a misspelling of ${correctSpelling}`);
			return true;
		};
	};
	/**
	* Assert object's properties type
	*
	* @param {object} options
	* @param {object} schema
	* @param {boolean?} allowUnknown
	*
	* @returns {object}
	*/
	function assertOptions(options, schema, allowUnknown) {
		if (typeof options !== "object") throw new AxiosError("options must be an object", AxiosError.ERR_BAD_OPTION_VALUE);
		const keys = Object.keys(options);
		let i = keys.length;
		while (i-- > 0) {
			const opt = keys[i];
			const validator = Object.prototype.hasOwnProperty.call(schema, opt) ? schema[opt] : void 0;
			if (validator) {
				const value = options[opt];
				const result = value === void 0 || validator(value, opt, options);
				if (result !== true) throw new AxiosError("option " + opt + " must be " + result, AxiosError.ERR_BAD_OPTION_VALUE);
				continue;
			}
			if (allowUnknown !== true) throw new AxiosError("Unknown option " + opt, AxiosError.ERR_BAD_OPTION);
		}
	}
	var validator_default = {
		assertOptions,
		validators: validators$1
	};
	// node_modules/axios/lib/core/Axios.js
	var validators = validator_default.validators;
	/**
	* Create a new instance of Axios
	*
	* @param {Object} instanceConfig The default config for the instance
	*
	* @return {Axios} A new instance of Axios
	*/
	var Axios = class {
		constructor(instanceConfig) {
			this.defaults = instanceConfig || {};
			this.interceptors = {
				request: new InterceptorManager(),
				response: new InterceptorManager()
			};
		}
		/**
		* Dispatch a request
		*
		* @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
		* @param {?Object} config
		*
		* @returns {Promise} The Promise to be fulfilled
		*/
		async request(configOrUrl, config) {
			try {
				return await this._request(configOrUrl, config);
			} catch (err) {
				if (err instanceof Error) {
					let dummy = {};
					Error.captureStackTrace ? Error.captureStackTrace(dummy) : dummy = /* @__PURE__ */ new Error();
					const stack = (() => {
						if (!dummy.stack) return "";
						const firstNewlineIndex = dummy.stack.indexOf("\n");
						return firstNewlineIndex === -1 ? "" : dummy.stack.slice(firstNewlineIndex + 1);
					})();
					try {
						if (!err.stack) err.stack = stack;
						else if (stack) {
							const firstNewlineIndex = stack.indexOf("\n");
							const secondNewlineIndex = firstNewlineIndex === -1 ? -1 : stack.indexOf("\n", firstNewlineIndex + 1);
							const stackWithoutTwoTopLines = secondNewlineIndex === -1 ? "" : stack.slice(secondNewlineIndex + 1);
							if (!String(err.stack).endsWith(stackWithoutTwoTopLines)) err.stack += "\n" + stack;
						}
					} catch (e) {}
				}
				throw err;
			}
		}
		_request(configOrUrl, config) {
			if (typeof configOrUrl === "string") {
				config = config || {};
				config.url = configOrUrl;
			} else config = configOrUrl || {};
			config = mergeConfig(this.defaults, config);
			const { transitional, paramsSerializer, headers } = config;
			if (transitional !== void 0) validator_default.assertOptions(transitional, {
				silentJSONParsing: validators.transitional(validators.boolean),
				forcedJSONParsing: validators.transitional(validators.boolean),
				clarifyTimeoutError: validators.transitional(validators.boolean),
				legacyInterceptorReqResOrdering: validators.transitional(validators.boolean)
			}, false);
			if (paramsSerializer != null) {
				if (utils_default.isFunction(paramsSerializer)) config.paramsSerializer = { serialize: paramsSerializer };
				else validator_default.assertOptions(paramsSerializer, {
					encode: validators.function,
					serialize: validators.function
				}, true);
			}
			if (config.allowAbsoluteUrls !== void 0) {} else if (this.defaults.allowAbsoluteUrls !== void 0) config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
			else config.allowAbsoluteUrls = true;
			validator_default.assertOptions(config, {
				baseUrl: validators.spelling("baseURL"),
				withXsrfToken: validators.spelling("withXSRFToken")
			}, true);
			config.method = (config.method || this.defaults.method || "get").toLowerCase();
			let contextHeaders = headers && utils_default.merge(headers.common, headers[config.method]);
			headers && utils_default.forEach([
				"delete",
				"get",
				"head",
				"post",
				"put",
				"patch",
				"query",
				"common"
			], (method) => {
				delete headers[method];
			});
			config.headers = AxiosHeaders.concat(contextHeaders, headers);
			const requestInterceptorChain = [];
			let synchronousRequestInterceptors = true;
			this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
				if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) return;
				synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
				const transitional = config.transitional || transitional_default;
				if (transitional && transitional.legacyInterceptorReqResOrdering) requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
				else requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
			});
			const responseInterceptorChain = [];
			this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
				responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
			});
			let promise;
			let i = 0;
			let len;
			if (!synchronousRequestInterceptors) {
				const chain = [dispatchRequest.bind(this), void 0];
				chain.unshift(...requestInterceptorChain);
				chain.push(...responseInterceptorChain);
				len = chain.length;
				promise = Promise.resolve(config);
				while (i < len) promise = promise.then(chain[i++], chain[i++]);
				return promise;
			}
			len = requestInterceptorChain.length;
			let newConfig = config;
			while (i < len) {
				const onFulfilled = requestInterceptorChain[i++];
				const onRejected = requestInterceptorChain[i++];
				try {
					newConfig = onFulfilled(newConfig);
				} catch (error) {
					onRejected.call(this, error);
					break;
				}
			}
			try {
				promise = dispatchRequest.call(this, newConfig);
			} catch (error) {
				return Promise.reject(error);
			}
			i = 0;
			len = responseInterceptorChain.length;
			while (i < len) promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
			return promise;
		}
		getUri(config) {
			config = mergeConfig(this.defaults, config);
			return buildURL(buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls), config.params, config.paramsSerializer);
		}
	};
	utils_default.forEach([
		"delete",
		"get",
		"head",
		"options"
	], function forEachMethodNoData(method) {
		Axios.prototype[method] = function(url, config) {
			return this.request(mergeConfig(config || {}, {
				method,
				url,
				data: (config || {}).data
			}));
		};
	});
	utils_default.forEach([
		"post",
		"put",
		"patch",
		"query"
	], function forEachMethodWithData(method) {
		function generateHTTPMethod(isForm) {
			return function httpMethod(url, data, config) {
				return this.request(mergeConfig(config || {}, {
					method,
					headers: isForm ? { "Content-Type": "multipart/form-data" } : {},
					url,
					data
				}));
			};
		}
		Axios.prototype[method] = generateHTTPMethod();
		if (method !== "query") Axios.prototype[method + "Form"] = generateHTTPMethod(true);
	});
	// node_modules/axios/lib/cancel/CancelToken.js
	/**
	* A `CancelToken` is an object that can be used to request cancellation of an operation.
	*
	* @param {Function} executor The executor function.
	*
	* @returns {CancelToken}
	*/
	var CancelToken = class CancelToken {
		constructor(executor) {
			if (typeof executor !== "function") throw new TypeError("executor must be a function.");
			let resolvePromise;
			this.promise = new Promise(function promiseExecutor(resolve) {
				resolvePromise = resolve;
			});
			const token = this;
			this.promise.then((cancel) => {
				if (!token._listeners) return;
				let i = token._listeners.length;
				while (i-- > 0) token._listeners[i](cancel);
				token._listeners = null;
			});
			this.promise.then = (onfulfilled) => {
				let _resolve;
				const promise = new Promise((resolve) => {
					token.subscribe(resolve);
					_resolve = resolve;
				}).then(onfulfilled);
				promise.cancel = function reject() {
					token.unsubscribe(_resolve);
				};
				return promise;
			};
			executor(function cancel(message, config, request) {
				if (token.reason) return;
				token.reason = new CanceledError(message, config, request);
				resolvePromise(token.reason);
			});
		}
		/**
		* Throws a `CanceledError` if cancellation has been requested.
		*/
		throwIfRequested() {
			if (this.reason) throw this.reason;
		}
		/**
		* Subscribe to the cancel signal
		*/
		subscribe(listener) {
			if (this.reason) {
				listener(this.reason);
				return;
			}
			if (this._listeners) this._listeners.push(listener);
			else this._listeners = [listener];
		}
		/**
		* Unsubscribe from the cancel signal
		*/
		unsubscribe(listener) {
			if (!this._listeners) return;
			const index = this._listeners.indexOf(listener);
			if (index !== -1) this._listeners.splice(index, 1);
		}
		toAbortSignal() {
			const controller = new AbortController();
			const abort = (err) => {
				controller.abort(err);
			};
			this.subscribe(abort);
			controller.signal.unsubscribe = () => this.unsubscribe(abort);
			return controller.signal;
		}
		/**
		* Returns an object that contains a new `CancelToken` and a function that, when called,
		* cancels the `CancelToken`.
		*/
		static source() {
			let cancel;
			return {
				token: new CancelToken(function executor(c) {
					cancel = c;
				}),
				cancel
			};
		}
	};
	// node_modules/axios/lib/helpers/spread.js
	/**
	* Syntactic sugar for invoking a function and expanding an array for arguments.
	*
	* Common use case would be to use `Function.prototype.apply`.
	*
	*  ```js
	*  function f(x, y, z) {}
	*  const args = [1, 2, 3];
	*  f.apply(null, args);
	*  ```
	*
	* With `spread` this example can be re-written.
	*
	*  ```js
	*  spread(function(x, y, z) {})([1, 2, 3]);
	*  ```
	*
	* @param {Function} callback
	*
	* @returns {Function}
	*/
	function spread(callback) {
		return function wrap(arr) {
			return callback.apply(null, arr);
		};
	}
	// node_modules/axios/lib/helpers/isAxiosError.js
	/**
	* Determines whether the payload is an error thrown by Axios
	*
	* @param {*} payload The value to test
	*
	* @returns {boolean} True if the payload is an error thrown by Axios, otherwise false
	*/
	function isAxiosError(payload) {
		return utils_default.isObject(payload) && payload.isAxiosError === true;
	}
	// node_modules/axios/lib/helpers/HttpStatusCode.js
	var HttpStatusCode = {
		Continue: 100,
		SwitchingProtocols: 101,
		Processing: 102,
		EarlyHints: 103,
		Ok: 200,
		Created: 201,
		Accepted: 202,
		NonAuthoritativeInformation: 203,
		NoContent: 204,
		ResetContent: 205,
		PartialContent: 206,
		MultiStatus: 207,
		AlreadyReported: 208,
		ImUsed: 226,
		MultipleChoices: 300,
		MovedPermanently: 301,
		Found: 302,
		SeeOther: 303,
		NotModified: 304,
		UseProxy: 305,
		Unused: 306,
		TemporaryRedirect: 307,
		PermanentRedirect: 308,
		BadRequest: 400,
		Unauthorized: 401,
		PaymentRequired: 402,
		Forbidden: 403,
		NotFound: 404,
		MethodNotAllowed: 405,
		NotAcceptable: 406,
		ProxyAuthenticationRequired: 407,
		RequestTimeout: 408,
		Conflict: 409,
		Gone: 410,
		LengthRequired: 411,
		PreconditionFailed: 412,
		PayloadTooLarge: 413,
		UriTooLong: 414,
		UnsupportedMediaType: 415,
		RangeNotSatisfiable: 416,
		ExpectationFailed: 417,
		ImATeapot: 418,
		MisdirectedRequest: 421,
		UnprocessableEntity: 422,
		Locked: 423,
		FailedDependency: 424,
		TooEarly: 425,
		UpgradeRequired: 426,
		PreconditionRequired: 428,
		TooManyRequests: 429,
		RequestHeaderFieldsTooLarge: 431,
		UnavailableForLegalReasons: 451,
		InternalServerError: 500,
		NotImplemented: 501,
		BadGateway: 502,
		ServiceUnavailable: 503,
		GatewayTimeout: 504,
		HttpVersionNotSupported: 505,
		VariantAlsoNegotiates: 506,
		InsufficientStorage: 507,
		LoopDetected: 508,
		NotExtended: 510,
		NetworkAuthenticationRequired: 511,
		WebServerIsDown: 521,
		ConnectionTimedOut: 522,
		OriginIsUnreachable: 523,
		TimeoutOccurred: 524,
		SslHandshakeFailed: 525,
		InvalidSslCertificate: 526
	};
	Object.entries(HttpStatusCode).forEach(([key, value]) => {
		HttpStatusCode[value] = key;
	});
	// node_modules/axios/lib/axios.js
	/**
	* Create an instance of Axios
	*
	* @param {Object} defaultConfig The default config for the instance
	*
	* @returns {Axios} A new instance of Axios
	*/
	function createInstance(defaultConfig) {
		const context = new Axios(defaultConfig);
		const instance = bind(Axios.prototype.request, context);
		utils_default.extend(instance, Axios.prototype, context, { allOwnKeys: true });
		utils_default.extend(instance, context, null, { allOwnKeys: true });
		instance.create = function create(instanceConfig) {
			return createInstance(mergeConfig(defaultConfig, instanceConfig));
		};
		return instance;
	}
	var axios = createInstance(defaults);
	axios.Axios = Axios;
	axios.CanceledError = CanceledError;
	axios.CancelToken = CancelToken;
	axios.isCancel = isCancel;
	axios.VERSION = VERSION;
	axios.toFormData = toFormData;
	axios.AxiosError = AxiosError;
	axios.Cancel = axios.CanceledError;
	axios.all = function all(promises) {
		return Promise.all(promises);
	};
	axios.spread = spread;
	axios.isAxiosError = isAxiosError;
	axios.mergeConfig = mergeConfig;
	axios.AxiosHeaders = AxiosHeaders;
	axios.formToJSON = (thing) => formDataToJSON(utils_default.isHTMLForm(thing) ? new FormData(thing) : thing);
	axios.getAdapter = adapters_default.getAdapter;
	axios.HttpStatusCode = HttpStatusCode;
	axios.default = axios;
	// src/vue/helpers/restClient.js
	/**
	* Shared axios client for the admin apps: WP nonce header, a timeout floor on every request and a readable
	* timeout message (modern-web-api Phase 2).
	*
	* Without a timeout a stalled server leaves a screen on "Saving..." - or an import run locked - forever.
	* Ported from the sports hub `src/admin-vue/admin/helpers/app-axios.js` (TIMEOUT_DEFAULT / LONG_PATHS) onto
	* axios, which SL's apps already use. Used by the import tool, Sport Setup, Settings and Roles.
	*/
	var TIMEOUT_DEFAULT = 8e3;
	var TIMEOUT_LONG = 12e4;
	var LONG_PATHS = ["sports-leagues/import/standings", "sports-leagues/v1/sport-setup/standing-recalc"];
	/**
	* Timeout for a request path.
	*
	* @param {string} url Request URL, relative to the REST root.
	* @return {number} Timeout in ms.
	*/
	var resolveTimeout = (url = "") => LONG_PATHS.some((prefix) => url.replace(/^\/+/, "").startsWith(prefix)) ? TIMEOUT_LONG : TIMEOUT_DEFAULT;
	/**
	* Message for a timed-out request. Core text domain; an app without `wp.i18n` (Roles) gets the English text.
	*
	* @param {number} ms Timeout in ms.
	* @return {string} Message.
	*/
	var timeoutMessage = (ms) => {
		const seconds = Math.round(ms / 1e3);
		const i18n = window.wp?.i18n;
		if (!i18n) return `The server did not answer in ${seconds} seconds. It may still finish the request, so check the result before you try again.`;
		/** translators: %d: seconds the request waited for the server */
		const message = i18n.__("The server did not answer in %d seconds. It may still finish the request, so check the result before you try again.", "sports-leagues");
		return i18n.sprintf(message, seconds);
	};
	/**
	* Create an admin REST client.
	*
	* A per-call `timeout` wins over the path tier. A timed-out request rejects with `timedOut: true` and the
	* readable message in `message` (no `response`, so `error.response?.data?.message || error.message` shows
	* it): the server may still be working the request, and a retry could run it twice.
	*
	* @param {Object} options       Client options.
	* @param {string} options.root  REST root URL (`rest_url()`).
	* @param {string} options.nonce `wp_rest` nonce.
	* @return {Object} Client.
	*/
	var createRestClient = ({ root, nonce }) => {
		const client = axios.create({
			baseURL: root,
			headers: { "X-WP-Nonce": nonce },
			transitional: { clarifyTimeoutError: true }
		});
		client.interceptors.request.use((config) => {
			if (!config.timeout) config.timeout = resolveTimeout(config.url);
			return config;
		});
		client.interceptors.response.use(null, (error) => {
			if ("ETIMEDOUT" === error?.code && !error.response) {
				error.message = timeoutMessage(error.config?.timeout || 8e3);
				error.timedOut = true;
			}
			return Promise.reject(error);
		});
		return client;
	};
	// ../../anwp-sheet/src/core/keymap.js
	/**
	* Key map: turn a keydown into a grid command, or null to leave the key to the browser.
	*
	* Pure module - no DOM, no Vue. It reads only plain fields of the event (`key`, `code`, `keyCode`,
	* `isComposing`, modifiers), so tests pass plain objects.
	*
	* Rules: PLAN.md "Keyboard map", A4 (IME / AltGr / e.code), A5 (Esc, Backspace), A9 (RTL arrows).
	*
	* - **null = not ours.** The component must not `preventDefault` and must let the event bubble: an
	*   unhandled Esc still closes a WP dialog, Ctrl+F still finds, the caret still moves in edit mode.
	* - **Copy / cut / paste are not commands.** Ctrl+C / X / V return null so the browser fires `copy` /
	*   `cut` / `paste` on the focus input and the grid reads `event.clipboardData` there (A3).
	* - Every command carries `prevent`: true for all but `typeEdit`, which must NOT `preventDefault` - the
	*   browser then inserts the key into the freshly opened editor, so IME, dead keys and AltGr work (A4).
	* - Shortcut letters match `e.code` (the physical key), so Ctrl+Z works on a Cyrillic layout.
	* - Ctrl+Alt is AltGr on Windows / Linux (Polish ą, ę, ł): never a shortcut, always typing.
	* - On macOS Cmd plays Ctrl's part ("mod"); Ctrl+Space / Shift+Space stay literal on every platform.
	*/
	/** Grid modes. `enter` = editing after typing (arrows commit), `edit` = F2 / double-click (arrows move the caret). */
	var MODE_NAVIGATE = "navigate";
	var MODE_ENTER = "enter";
	var MODE_EDIT = "edit";
	var ARROWS = {
		ArrowUp: [-1, 0],
		ArrowDown: [1, 0],
		ArrowLeft: [0, -1],
		ArrowRight: [0, 1]
	};
	/**
	* True while an IME composes: shortcuts (Enter included) belong to the IME (A4).
	*
	* @param {object} e Keydown event.
	* @returns {boolean}
	*/
	function isComposing(e) {
		return true === e.isComposing || 229 === e.keyCode;
	}
	/**
	* True when the key would type a character: one grapheme, a dead key, or the IME `Process` key, with no
	* Ctrl / Cmd held (Ctrl+Alt counts as AltGr outside macOS).
	*
	* @param {object}  e   Keydown event.
	* @param {boolean} mac
	* @returns {boolean}
	*/
	function isTypingKey(e, mac) {
		const key = e.key;
		if ("string" !== typeof key || "" === key) return false;
		if (e.metaKey || e.ctrlKey && (mac || !e.altKey)) return false;
		return "Dead" === key || "Process" === key || 1 === [...key].length;
	}
	/**
	* The help line under the grid (board "Keyboard shortcuts", frozen 2026-11-03), as data.
	*
	* Each entry is `{ id, mode?, items: [{ keys, command, args? }] }`: `id` names the label in the consumer's
	* `strings.help`, `mode` the grid mode the keys work in (navigate when absent), and each item one key combo
	* with the command `resolveKey` must return for it. `test/keymap.test.js` replays every item through
	* `resolveKey`, so the help line can't drift from the key map.
	*
	* `command: null` = the browser's: Ctrl+C / V fire `copy` / `paste` events, never a command.
	* `zoom: true` = a browser zoom key (Ctrl+- / Ctrl+Shift+=); the help line drops it where `preventDefault`
	* doesn't stop the zoom (see `helpItems`).
	* `pointer: true` = a mouse action (Right-click), not a key: replayed, it must resolve to nothing.
	* `reorder: true` = the entry exists only on a grid with `reorder` (G7 row move); `helpItems` drops it otherwise.
	* `sequence: true` = the items are pressed one after the other ("Esc, then Tab"), not alternatives; `state`
	* = the `resolveKey` state they are replayed in (`leave`: Tab after an idle Esc leaves the grid, WCAG 2.1.2).
	*
	* Key tokens: `Mod` (Ctrl, Cmd on macOS), `Shift`, `Alt`, `Arrows` (any arrow), `Type` (any printable
	* key), a letter, `=`, `-`, or a `KeyboardEvent.key` name.
	*/
	var HELP = [
		{
			id: "move",
			items: [{
				keys: ["Arrows"],
				command: "move",
				args: {
					extend: false,
					toEdge: false
				}
			}]
		},
		{
			id: "extend",
			items: [{
				keys: ["Shift", "Arrows"],
				command: "move",
				args: { extend: true }
			}]
		},
		{
			id: "edge",
			items: [{
				keys: ["Mod", "Arrows"],
				command: "move",
				args: { toEdge: true }
			}]
		},
		{
			id: "edit",
			items: [{
				keys: ["Enter"],
				command: "edit",
				args: { clear: false }
			}, {
				keys: ["F2"],
				command: "edit",
				args: { clear: false }
			}]
		},
		{
			id: "type",
			items: [{
				keys: ["Type"],
				command: "typeEdit"
			}]
		},
		{
			id: "tab",
			items: [{
				keys: ["Tab"],
				command: "tab",
				args: { back: false }
			}, {
				keys: ["Shift", "Tab"],
				command: "tab",
				args: { back: true }
			}]
		},
		{
			id: "cancel",
			mode: MODE_ENTER,
			items: [{
				keys: ["Escape"],
				command: "cancel"
			}]
		},
		{
			id: "leave",
			sequence: true,
			state: { released: true },
			items: [{
				keys: ["Escape"],
				command: null
			}, {
				keys: ["Tab"],
				command: null
			}]
		},
		{
			id: "clipboard",
			items: [{
				keys: ["Mod", "C"],
				command: null
			}, {
				keys: ["Mod", "V"],
				command: null
			}]
		},
		{
			id: "undo",
			items: [{
				keys: ["Mod", "Z"],
				command: "undo"
			}, {
				keys: ["Mod", "Y"],
				command: "redo"
			}]
		},
		{
			id: "fillDown",
			items: [{
				keys: ["Mod", "D"],
				command: "fillDown"
			}]
		},
		{
			id: "picker",
			items: [{
				keys: ["Alt", "ArrowDown"],
				command: "openPicker"
			}]
		},
		{
			id: "rows",
			items: [{
				keys: [
					"Mod",
					"Shift",
					"="
				],
				command: "insertRows",
				zoom: true
			}, {
				keys: ["Mod", "-"],
				command: "deleteRows",
				zoom: true
			}]
		},
		{
			id: "moveRows",
			reorder: true,
			state: { reorder: true },
			items: [{
				keys: [
					"Alt",
					"Shift",
					"ArrowUp"
				],
				command: "moveRows",
				args: { dir: -1 }
			}, {
				keys: [
					"Alt",
					"Shift",
					"ArrowDown"
				],
				command: "moveRows",
				args: { dir: 1 }
			}]
		},
		{
			id: "clear",
			items: [{
				keys: ["Delete"],
				command: "clear"
			}]
		},
		{
			id: "menu",
			items: [{
				keys: ["RightClick"],
				command: null,
				pointer: true
			}, {
				keys: ["Shift", "F10"],
				command: "openMenu"
			}]
		}
	];
	Object.keys(ARROWS);
	/**
	* The help entries for one browser and grid: zoom keys dropped when `zoomKeys` is false, the row-move keys unless
	* `reorder` is true.
	*
	* @param {{zoomKeys?: boolean, reorder?: boolean}} [opts] `zoomKeys` false where `preventDefault` can't stop the
	*        browser zoom; `reorder` = the grid's `reorder` prop.
	* @returns {object[]} Entries in `HELP` shape; an entry left with no item is dropped.
	*/
	function helpItems({ zoomKeys = true, reorder = false } = {}) {
		return HELP.filter((entry) => reorder || !entry.reorder).map((entry) => ({
			...entry,
			items: entry.items.filter((item) => zoomKeys || !item.zoom)
		})).filter((entry) => entry.items.length);
	}
	function command(type, args = {}, prevent = true) {
		return {
			type,
			prevent,
			...args
		};
	}
	/**
	* Resolve a keydown.
	*
	* Commands (navigate mode):
	* - `move` {dRow, dCol, extend, toEdge} - arrows, Shift / Ctrl modifiers (selection `moveBy`).
	* - `tab` {back} - Tab / Shift+Tab (selection `moveTab`).
	* - `home` {where: 'start'|'end', extend, toGrid} - Home / End, Ctrl+Home / Ctrl+End.
	* - `page` {dir: -1|1, extend} - PageUp / PageDown.
	* - `edit` {clear} - Enter / F2 keep the value (caret at end); Backspace outside macOS opens it cleared.
	* - `typeEdit` - a typing key / IME start opens the editor empty; `prevent` is false.
	* - `clear` - Delete, and Backspace on macOS: clear the range.
	* - `undo`, `redo`, `fillDown` (Ctrl+D), `fillRange` (Ctrl+Enter), `selectAll`, `selectRows`
	*   (Shift+Space), `selectColumns` (Ctrl+Space), `insertRows` (Ctrl+Shift+= / Ctrl+NumpadAdd),
	*   `deleteRows` (Ctrl+- / Ctrl+NumpadSubtract), `openPicker` (Alt+ArrowDown), `collapse` (Esc with a range),
	*   `openMenu` (Shift+F10, the ContextMenu key: the context menu at the active cell).
	* - `moveRows` {dir: -1|1} - Alt+Shift+ArrowUp / Down (Option on macOS): the range's rows move one row (G7). Only with
	*   `reorder`; without it the combo is not ours.
	*
	* Commands (edit modes):
	* - `commit` {then} - Enter / Shift+Enter / Tab / Shift+Tab, and arrows in `enter` mode; `then` is the
	*   navigate command to run after a successful commit (editor lock, A5: a failed commit stops there).
	*   Enter's `then` is `enter` {back} (selection `moveEnter`), Tab's is `tab`: both walk inside a range.
	* - `commit` {fill: true} - Ctrl+Enter: commit and fill the range with the value.
	* - `cancel` - Esc. `newline` - Alt+Enter (textarea; the component ignores it elsewhere).
	* - `toggleEditMode` - F2 switches `enter` <-> `edit` (Excel). `openPicker` - Alt+ArrowDown.
	*
	* @param {object} e Keydown event (or a plain object with its fields).
	* @param {{mode?: string, mac?: boolean, rtl?: boolean, collapsed?: boolean, released?: boolean, reorder?: boolean}} [state]
	*        `collapsed` = the range is one cell (an Esc then has nothing to do and bubbles).
	*        `released` = an idle Esc came last: Tab / Shift+Tab then leave the grid (WCAG 2.1.2).
	*        `reorder` = the grid moves rows (its `reorder` prop): Alt+Shift+ArrowUp / Down are `moveRows`.
	* @returns {null|{type: string, prevent: boolean}}
	*/
	function resolveKey(e, { mode = MODE_NAVIGATE, mac = false, rtl = false, collapsed = true, released = false, reorder = false } = {}) {
		if (isComposing(e)) return "navigate" === mode ? command("typeEdit", {}, false) : null;
		if ("navigate" === mode) return resolveNavigate(e, mac, rtl, collapsed, released, reorder);
		return resolveEdit(e, mode, mac, rtl);
	}
	function modifiers(e, mac) {
		return {
			mod: mac ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.altKey && !e.metaKey,
			shift: e.shiftKey,
			alt: e.altKey
		};
	}
	function arrow(e, rtl) {
		const delta = ARROWS[e.key];
		if (!delta) return null;
		return [delta[0], rtl && delta[1] ? -delta[1] : delta[1]];
	}
	function resolveNavigate(e, mac, rtl, collapsed, released, reorder) {
		const { mod, shift, alt } = modifiers(e, mac);
		const delta = arrow(e, rtl);
		if (delta) {
			if (alt && !mod && !shift && "ArrowDown" === e.key) return command("openPicker");
			if (reorder && alt && shift && !e.ctrlKey && !e.metaKey && 0 === delta[1]) return command("moveRows", { dir: delta[0] });
			if (alt || e.ctrlKey && mac) return null;
			return command("move", {
				dRow: delta[0],
				dCol: delta[1],
				extend: shift,
				toEdge: mod
			});
		}
		if (" " === e.key && e.ctrlKey && !e.altKey && !e.metaKey) return command("selectColumns");
		if (" " === e.key && shift && !e.ctrlKey && !e.metaKey) return command("selectRows");
		if (mod) return resolveModShortcut(e, shift);
		if (alt && !isTypingKey(e, mac)) return null;
		switch (e.key) {
			case "Tab": return released ? null : command("tab", { back: shift });
			case "Enter": return shift ? null : command("edit", { clear: false });
			case "F2": return command("edit", { clear: false });
			case "Home":
			case "End": return command("home", {
				where: "Home" === e.key ? "start" : "end",
				extend: shift,
				toGrid: false
			});
			case "PageUp":
			case "PageDown": return command("page", {
				dir: "PageUp" === e.key ? -1 : 1,
				extend: shift
			});
			case "Delete": return command("clear");
			case "Backspace": return mac ? command("clear") : command("edit", { clear: true });
			case "Escape": return collapsed ? null : command("collapse");
			case "ContextMenu": return command("openMenu");
			case "F10": return shift ? command("openMenu") : null;
		}
		if (isTypingKey(e, mac)) return command("typeEdit", {}, false);
		return null;
	}
	function resolveModShortcut(e, shift) {
		switch (e.code) {
			case "KeyZ": return command(shift ? "redo" : "undo");
			case "KeyY": return shift ? null : command("redo");
			case "KeyD": return shift ? null : command("fillDown");
			case "KeyA": return shift ? null : command("selectAll");
			case "Equal": return shift ? command("insertRows") : null;
			case "NumpadAdd": return command("insertRows");
			case "Minus":
			case "NumpadSubtract": return shift ? null : command("deleteRows");
		}
		switch (e.key) {
			case "Enter": return shift ? null : command("fillRange");
			case "Home":
			case "End": return command("home", {
				where: "Home" === e.key ? "start" : "end",
				extend: shift,
				toGrid: true
			});
		}
		return null;
	}
	function resolveEdit(e, mode, mac, rtl) {
		const { mod, shift, alt } = modifiers(e, mac);
		const delta = arrow(e, rtl);
		if (delta) {
			if (alt && !mod && !shift && "ArrowDown" === e.key) return command("openPicker");
			if ("enter" !== mode || alt || mod || e.ctrlKey && mac) return null;
			return command("commit", { then: command("move", {
				dRow: delta[0],
				dCol: delta[1],
				extend: shift,
				toEdge: false
			}) });
		}
		switch (e.key) {
			case "Enter":
				if (alt && !mod) return command("newline");
				if (mod) return shift ? null : command("commit", { fill: true });
				return command("commit", { then: command("enter", { back: shift }) });
			case "Tab": return mod || alt ? null : command("commit", { then: command("tab", { back: shift }) });
			case "Escape": return command("cancel");
			case "F2": return command("toggleEditMode");
		}
		return null;
	}
	// ../../anwp-sheet/src/core/selection.js
	/**
	* Selection: one active cell + one rectangular range, keyboard navigation, paste mapping.
	*
	* Pure module - no DOM, no Vue. Every function returns a new selection object; none mutates.
	*
	* Coordinates are **view** coordinates: `row` is the row's index in the displayed order, `col` the index
	* among the *visible* columns in display order. The component maps them to `_rid` and column names, so a
	* hidden column is never selected, navigated into or pasted into.
	*
	* A selection is `{ row, col, anchorRow, anchorCol, focusRow, focusCol }`:
	* - `row` / `col` - the active cell (Excel's white cell): where typing and Enter go. It stays put while
	*   Shift extends the range, and may sit inside the range rather than on a corner (Ctrl+A keeps it).
	* - `anchorRow` / `anchorCol` - the fixed corner of the range; the active cell itself after a click or a
	*   Shift+Arrow from a collapsed selection.
	* - `focusRow` / `focusCol` - the moving corner, the one Shift+Arrow / Shift+click moves.
	* The range is the rectangle between anchor and focus.
	*
	* The grid size comes in a `ctx` object: `{ rows, cols }`, both >= 1 (the grid always has min-rows), plus
	* the optional callbacks each function names.
	*
	* Rules: PLAN.md "Keyboard map", "Selection, clipboard, rows", A3 (paste), A11 (Ctrl+Arrow data edge).
	*/
	/**
	* A selection collapsed onto one cell.
	*
	* @param {number} [row=0]
	* @param {number} [col=0]
	* @returns {{row: number, col: number, anchorRow: number, anchorCol: number, focusRow: number, focusCol: number}}
	*/
	function createSelection(row = 0, col = 0) {
		return {
			row,
			col,
			anchorRow: row,
			anchorCol: col,
			focusRow: row,
			focusCol: col
		};
	}
	/**
	* The selected rectangle, inclusive.
	*
	* @param {object} sel Selection.
	* @returns {{top: number, left: number, bottom: number, right: number}}
	*/
	function getRange(sel) {
		return {
			top: Math.min(sel.anchorRow, sel.focusRow),
			left: Math.min(sel.anchorCol, sel.focusCol),
			bottom: Math.max(sel.anchorRow, sel.focusRow),
			right: Math.max(sel.anchorCol, sel.focusCol)
		};
	}
	/**
	* @param {object} sel Selection.
	* @returns {boolean} True when the range is the active cell alone.
	*/
	function isCollapsed(sel) {
		return sel.anchorRow === sel.focusRow && sel.anchorCol === sel.focusCol;
	}
	/**
	* @param {object} sel Selection.
	* @param {number} row
	* @param {number} col
	* @returns {boolean} True when the cell is inside the range.
	*/
	function inRange(sel, row, col) {
		const r = getRange(sel);
		return row >= r.top && row <= r.bottom && col >= r.left && col <= r.right;
	}
	function clamp$1(value, max) {
		return Math.max(0, Math.min(value, max));
	}
	/**
	* Keep a selection inside the grid after rows or columns went away (row delete, column hidden).
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @returns {object} Selection.
	*/
	function clampSelection(sel, ctx) {
		const maxRow = ctx.rows - 1;
		const maxCol = ctx.cols - 1;
		return {
			row: clamp$1(sel.row, maxRow),
			col: clamp$1(sel.col, maxCol),
			anchorRow: clamp$1(sel.anchorRow, maxRow),
			anchorCol: clamp$1(sel.anchorCol, maxCol),
			focusRow: clamp$1(sel.focusRow, maxRow),
			focusCol: clamp$1(sel.focusCol, maxCol)
		};
	}
	/**
	* Place the moving corner: with `extend` the active cell and the anchor stay and the focus corner moves;
	* without it the selection collapses onto the target.
	*
	* When extending would leave the active cell outside the range (Ctrl+A with the active cell mid-grid,
	* then Shift+Up past it), the anchor snaps back to the active cell, so the range always holds it.
	*/
	function place$1(sel, row, col, ctx, extend) {
		row = clamp$1(row, ctx.rows - 1);
		col = clamp$1(col, ctx.cols - 1);
		if (extend) {
			const next = {
				...sel,
				focusRow: row,
				focusCol: col
			};
			if (!inRange(next, sel.row, sel.col)) {
				next.anchorRow = sel.row;
				next.anchorCol = sel.col;
			}
			return next;
		}
		return createSelection(row, col);
	}
	/**
	* Ctrl+Arrow along one line of cells (A11 - Excel's "data edge"; none of the 7 grids we read has it).
	*
	* - The current cell and the next one both hold data: go to the last filled cell of that run.
	* - Otherwise (the current cell is empty, or the next one is): skip the empty cells to the next filled
	*   one; with none left, stop at the grid edge.
	*
	* @param {number}   start   Index the jump starts from.
	* @param {number}   step    -1 or 1.
	* @param {number}   last    Highest valid index.
	* @param {function} isEmpty `( index ) => boolean`.
	* @returns {number} Target index.
	*/
	function dataEdge(start, step, last, isEmpty) {
		const inside = (i) => i >= 0 && i <= last;
		let i = start + step;
		if (!inside(i)) return start;
		if (!isEmpty(start) && !isEmpty(i)) {
			while (inside(i + step) && !isEmpty(i + step)) i += step;
			return i;
		}
		while (inside(i) && isEmpty(i)) i += step;
		return inside(i) ? i : i - step;
	}
	/**
	* Arrow keys: move one cell, or to the data edge.
	*
	* Without `extend` the move starts from the active cell (Excel: an arrow with a range selected moves from
	* the active cell and collapses); with `extend` it starts from the focus corner.
	*
	* @param {object} sel  Selection.
	* @param {number} dRow -1, 0 or 1.
	* @param {number} dCol -1, 0 or 1. RTL swaps Left / Right in the key map, not here (A9).
	* @param {{rows: number, cols: number, isEmpty?: function}} ctx `isEmpty( row, col )` is needed for `toEdge`;
	*        without it every cell counts as empty, so the jump goes to the grid edge.
	* @param {{extend?: boolean, toEdge?: boolean}} [opts] `extend` = Shift, `toEdge` = Ctrl / Cmd.
	* @returns {object} Selection.
	*/
	function moveBy(sel, dRow, dCol, ctx, { extend = false, toEdge = false } = {}) {
		let row = extend ? sel.focusRow : sel.row;
		let col = extend ? sel.focusCol : sel.col;
		if (toEdge) {
			const isEmpty = ctx.isEmpty || (() => true);
			if (dRow) row = dataEdge(row, Math.sign(dRow), ctx.rows - 1, (r) => isEmpty(r, col));
			if (dCol) col = dataEdge(col, Math.sign(dCol), ctx.cols - 1, (c) => isEmpty(row, c));
		} else {
			row += dRow;
			col += dCol;
		}
		return place$1(sel, row, col, ctx, extend);
	}
	/**
	* Home / End: first / last column of the current row. With `toGrid` (Ctrl+Home / Ctrl+End): the first /
	* last cell of the grid.
	*
	* @param {object} sel Selection.
	* @param {'start'|'end'} where
	* @param {{rows: number, cols: number}} ctx
	* @param {{extend?: boolean, toGrid?: boolean}} [opts]
	* @returns {object} Selection.
	*/
	function moveHome(sel, where, ctx, { extend = false, toGrid = false } = {}) {
		const end = "end" === where;
		let row = extend ? sel.focusRow : sel.row;
		const col = end ? ctx.cols - 1 : 0;
		if (toGrid) row = end ? ctx.rows - 1 : 0;
		return place$1(sel, row, col, ctx, extend);
	}
	/**
	* PageUp / PageDown: move by one page of rows, same column, clamped to the grid.
	*
	* @param {object} sel Selection.
	* @param {-1|1}   dir -1 = PageUp, 1 = PageDown.
	* @param {{rows: number, cols: number, pageSize: number}} ctx `pageSize` = rows that fit in the viewport.
	* @param {{extend?: boolean}} [opts]
	* @returns {object} Selection.
	*/
	function movePage(sel, dir, ctx, { extend = false } = {}) {
		const step = Math.max(1, ctx.pageSize || 1);
		return place$1(sel, (extend ? sel.focusRow : sel.row) + dir * step, extend ? sel.focusCol : sel.col, ctx, extend);
	}
	/**
	* Move the active cell one step inside the range, keeping the range (Excel / Sheets / LibreOffice block
	* entry: select a block, type, Tab or Enter to the next cell of the block).
	*
	* Tab walks row by row (right, then the next row's first range column); Enter walks column by column
	* (down, then the next column's top). Past the last cell it wraps to the first, and `back` walks the
	* other way.
	*
	* @param {object}  sel      Selection with a range.
	* @param {boolean} rowMajor True for Tab, false for Enter.
	* @param {boolean} back     Shift.
	* @returns {object} Selection.
	*/
	function cycleInRange(sel, rowMajor, back) {
		const r = getRange(sel);
		const step = back ? -1 : 1;
		let row = sel.row;
		let col = sel.col;
		if (rowMajor) {
			col += step;
			if (col > r.right || col < r.left) {
				col = back ? r.right : r.left;
				row += step;
				if (row > r.bottom || row < r.top) row = back ? r.bottom : r.top;
			}
		} else {
			row += step;
			if (row > r.bottom || row < r.top) {
				row = back ? r.bottom : r.top;
				col += step;
				if (col > r.right || col < r.left) col = back ? r.right : r.left;
			}
		}
		return {
			...sel,
			row,
			col
		};
	}
	/**
	* Enter / Shift+Enter after a commit: down / up from the active cell, clamped (no new row - Excel).
	* Inside a range the active cell walks the range column by column and the range stays.
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @param {{back?: boolean}} [opts] `back` = Shift.
	* @returns {object} Selection.
	*/
	function moveEnter(sel, ctx, { back = false } = {}) {
		if (!isCollapsed(sel)) return cycleInRange(sel, false, back);
		return place$1(sel, sel.row + (back ? -1 : 1), sel.col, ctx, false);
	}
	/**
	* Tab / Shift+Tab: right / left from the active cell, wrapping to the next / previous row.
	*
	* Inside a range the active cell walks the range row by row and the range stays (never appends).
	*
	* With one cell selected, Tab on the last cell of the last row asks for a new row: `appendRow` is true
	* and the selection already points at the first cell of that row (`row === ctx.rows`), so the component
	* adds the row and then applies the selection. Shift+Tab on the first cell stays put.
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @param {{back?: boolean}} [opts] `back` = Shift.
	* @returns {{selection: object, appendRow: boolean}}
	*/
	function moveTab(sel, ctx, { back = false } = {}) {
		if (!isCollapsed(sel)) return {
			selection: cycleInRange(sel, true, back),
			appendRow: false
		};
		const lastCol = ctx.cols - 1;
		const lastRow = ctx.rows - 1;
		let row = sel.row;
		let col = sel.col + (back ? -1 : 1);
		if (col > lastCol) {
			col = 0;
			row++;
		} else if (col < 0) {
			col = lastCol;
			row--;
		}
		if (row < 0) return {
			selection: createSelection(0, 0),
			appendRow: false
		};
		if (row > lastRow) return {
			selection: createSelection(lastRow + 1, 0),
			appendRow: true
		};
		return {
			selection: createSelection(row, col),
			appendRow: false
		};
	}
	/**
	* Click / Shift+click: select one cell, or extend the range to it.
	*
	* @param {object} sel Selection.
	* @param {number} row
	* @param {number} col
	* @param {{rows: number, cols: number}} ctx
	* @param {{extend?: boolean}} [opts]
	* @returns {object} Selection.
	*/
	function selectCell(sel, row, col, ctx, { extend = false } = {}) {
		return place$1(sel, row, col, ctx, extend);
	}
	/**
	* Ctrl+A: the whole grid. The active cell stays where it was.
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @returns {object} Selection.
	*/
	function selectAll(sel, ctx) {
		return selectRect(sel, 0, 0, ctx.rows - 1, ctx.cols - 1);
	}
	/**
	* Shift+Space / a row-number click: the rows of the current range, every column.
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @returns {object} Selection.
	*/
	function selectRows(sel, ctx) {
		const r = getRange(sel);
		return selectRect(sel, r.top, 0, r.bottom, ctx.cols - 1);
	}
	/**
	* Ctrl+Space / a header click: the columns of the current range, every row.
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @returns {object} Selection.
	*/
	function selectColumns(sel, ctx) {
		const r = getRange(sel);
		return selectRect(sel, 0, r.left, ctx.rows - 1, r.right);
	}
	/**
	* A full rectangle that keeps the active cell where it is (pulled inside when it isn't). The anchor is
	* the corner nearest the active cell (ties go top / start), the focus the opposite one, so a following
	* Shift+Arrow moves the far edge.
	*/
	function selectRect(sel, top, left, bottom, right) {
		const row = clampBetween(sel.row, top, bottom);
		const col = clampBetween(sel.col, left, right);
		const anchorTop = row - top <= bottom - row;
		const anchorLeft = col - left <= right - col;
		return {
			row,
			col,
			anchorRow: anchorTop ? top : bottom,
			anchorCol: anchorLeft ? left : right,
			focusRow: anchorTop ? bottom : top,
			focusCol: anchorLeft ? right : left
		};
	}
	function clampBetween(value, min, max) {
		return Math.max(min, Math.min(value, max));
	}
	/**
	* Map a parsed clipboard matrix onto the grid (A3, "Selection, clipboard, rows").
	*
	* - Anchor = the range's top-left cell, which is the active cell when the range is collapsed.
	* - Columns are the visible ones in display order (view coordinates); a clipboard wider than the cells
	*   right of the anchor loses its extra columns, counted in `clippedCols`.
	* - Rows grow: `addRows` is how many rows the component must append before applying `writes`.
	* - Read-only cells are skipped but keep their position: the value meant for them is dropped, the next
	*   value still lands in the next column (no shift - the H2a bug). Counted in `skipped`.
	* - Tiling: along each axis the clipboard repeats when the selected range is an exact multiple of it
	*   (Excel / jspreadsheet `copyPaste.js:241-277`), otherwise it is pasted once. A 1x1 clipboard therefore
	*   fills any range. Handsontable's modulo rule (`copyPaste.ts:797-845`) also writes partial tiles, which
	*   cuts a pasted record in half without a warning - not taken.
	* - Values stay raw strings; the column `parse` hook runs on them later, same path as typing.
	*
	* @param {string[][]} matrix Output of `parseTSV` / the HTML paste parser.
	* @param {object}     sel    Selection.
	* @param {{rows: number, cols: number, isReadOnly?: function}} ctx `isReadOnly( row, col )` is asked for
	*        new rows too (`row >= ctx.rows`, no row data yet) - a column-level `readOnly: true` must still hold
	*        there; a `(row) => bool` lock answers false for a row that doesn't exist.
	* @returns {null|{writes: {row: number, col: number, value: string}[], addRows: number, skipped: number,
	*          clippedCols: number, selection: object}} null when there is nothing to paste. `selection`
	*          covers the pasted block.
	*/
	function mapPaste(matrix, sel, ctx) {
		if (!Array.isArray(matrix) || 0 === matrix.length || 0 === matrix[0].length) return null;
		const range = getRange(sel);
		const clipRows = matrix.length;
		const clipCols = matrix[0].length;
		const selRows = range.bottom - range.top + 1;
		const selCols = range.right - range.left + 1;
		const outRows = 0 === selRows % clipRows ? selRows : clipRows;
		let outCols = 0 === selCols % clipCols ? selCols : clipCols;
		const room = ctx.cols - range.left;
		const clippedCols = Math.max(0, outCols - room);
		outCols = Math.min(outCols, room);
		const isReadOnly = ctx.isReadOnly || (() => false);
		const writes = [];
		let skipped = 0;
		for (let r = 0; r < outRows; r++) {
			const row = range.top + r;
			const source = matrix[r % clipRows];
			for (let c = 0; c < outCols; c++) {
				const col = range.left + c;
				if (isReadOnly(row, col)) {
					skipped++;
					continue;
				}
				writes.push({
					row,
					col,
					value: source[c % clipCols] ?? ""
				});
			}
		}
		return {
			writes,
			addRows: Math.max(0, range.top + outRows - ctx.rows),
			skipped,
			clippedCols,
			selection: {
				row: range.top,
				col: range.left,
				anchorRow: range.top,
				anchorCol: range.left,
				focusRow: range.top + outRows - 1,
				focusCol: range.left + outCols - 1
			}
		};
	}
	// ../../anwp-sheet/src/core/dates.js
	/**
	* Dates, times and durations: typed / pasted text -> the stored ISO value, or the text kept with a flag.
	*
	* Pure module - no DOM, no Vue. Rules: PLAN.md "Column schema" (storage is ISO: `YYYY-MM-DD`, `HH:MM`,
	* `YYYY-MM-DD HH:MM`; `duration` = `MM:SS`, minutes may pass 59), D7 (pasted locale dates: day / month
	* order `auto` | `dmy` | `mdy`, Auto only when unambiguous), D13 (a date that isn't real is red: the server's
	* `DATE` column and `DateTime::createFromFormat` would store something else).
	*
	* Every parser returns `{ value, flag }`: a valid input comes back normalised with `flag: null`; an invalid
	* one comes back as typed with `{ level, code, vars? }` (A5 - keep + flag, never drop). Running a parser on
	* its own output changes nothing, so the store can re-check stored values with the same function.
	*/
	var YEAR_FIRST = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/;
	var YEAR_LAST = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/;
	var TIME = /^(\d{1,2}):(\d{2})(?::(00))?$/;
	var DURATION = /^(\d+)(?::(\d{2}))?$/;
	var pad = (n) => String(n).padStart(2, "0");
	/**
	* @param {number} year
	* @param {number} month 1-12.
	* @returns {number}
	*/
	function daysInMonth(year, month) {
		return new Date(Date.UTC(year, month, 0)).getUTCDate();
	}
	/** `YYYY-MM-DD` -> `[y, m, d]` (numbers), or null when it isn't a real ISO date. */
	function splitIso(iso) {
		const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso ?? ""));
		return m && isoDate(+m[1], +m[2], +m[3]) ? [
			+m[1],
			+m[2],
			+m[3]
		] : null;
	}
	function fromUtc(ms) {
		const d = new Date(ms);
		return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
	}
	/**
	* @param {string} iso `YYYY-MM-DD`.
	* @param {number} n   Days, negative = back.
	* @returns {string}
	*/
	function addDays(iso, n) {
		const [y, m, d] = splitIso(iso);
		return fromUtc(Date.UTC(y, m - 1, d + n));
	}
	/**
	* Same day of another month, clamped to its last day: Jan 31 + 1 -> Feb 28 (29 in a leap year).
	*
	* @param {string} iso `YYYY-MM-DD`.
	* @param {number} n   Months, negative = back.
	* @returns {string}
	*/
	function addMonths(iso, n) {
		const [y, m, d] = splitIso(iso);
		const total = y * 12 + (m - 1) + n;
		const year = Math.floor(total / 12);
		const month = total - year * 12 + 1;
		return isoDate(year, month, Math.min(d, daysInMonth(year, month)));
	}
	/**
	* Six weeks around a month (a fixed 42 days, so the calendar keeps its height as months change).
	*
	* @param {number} year
	* @param {number} month     1-12.
	* @param {number} weekStart 0 = Sunday ... 6 = Saturday (WP `start_of_week`).
	* @returns {{iso: string, day: number, out: boolean}[]} `out` = a day of the month before or after.
	*/
	function monthGrid(year, month, weekStart = 1) {
		const first = Date.UTC(year, month - 1, 1);
		const lead = (new Date(first).getUTCDay() - weekStart + 7) % 7;
		const days = [];
		for (let i = 0; i < 42; i++) {
			const d = new Date(first + (i - lead) * 864e5);
			days.push({
				iso: fromUtc(d.getTime()),
				day: d.getUTCDate(),
				out: d.getUTCMonth() !== month - 1
			});
		}
		return days;
	}
	/**
	* Weekday names from the week's first day on, in `locale` (`Intl.DateTimeFormat`).
	*
	* @param {string|undefined} locale
	* @param {number}           weekStart 0 = Sunday.
	* @param {'short'|'long'}   [width]
	* @returns {string[]} Seven names.
	*/
	function weekdayNames(locale, weekStart = 1, width = "short") {
		const fmt = new Intl.DateTimeFormat(locale, {
			weekday: width,
			timeZone: "UTC"
		});
		return Array.from({ length: 7 }, (_, i) => fmt.format(Date.UTC(2023, 0, 1 + (weekStart + i) % 7)));
	}
	function isoDate(year, month, day) {
		if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return "";
		return year + "-" + pad(month) + "-" + pad(day);
	}
	function bad(text, code, vars) {
		return {
			value: text,
			flag: vars ? {
				level: "error",
				code,
				vars
			} : {
				level: "error",
				code
			}
		};
	}
	/**
	* @param {*}                      raw
	* @param {'auto'|'dmy'|'mdy'} [order] Day / month order of year-last dates (D7).
	* @returns {{value: string, flag: object|null}} `ambiguousDate` (warn) carries `vars: {first, second}` -
	*          the two ISO readings, day-first first.
	*/
	function parseDate(raw, order = "auto") {
		const text = null === raw || void 0 === raw ? "" : String(raw).trim();
		if ("" === text) return {
			value: "",
			flag: null
		};
		let m = YEAR_FIRST.exec(text);
		if (m) {
			const iso = isoDate(+m[1], +m[2], +m[3]);
			return iso ? {
				value: iso,
				flag: null
			} : bad(text, "notDate");
		}
		m = YEAR_LAST.exec(text);
		if (!m) return bad(text, "notDate");
		const a = +m[1];
		const b = +m[2];
		const y = +m[3];
		const dmy = isoDate(y, b, a);
		const mdy = isoDate(y, a, b);
		if ("dmy" === order || "mdy" === order) {
			const iso = "dmy" === order ? dmy : mdy;
			return iso ? {
				value: iso,
				flag: null
			} : bad(text, "notDate");
		}
		if (dmy && mdy && dmy !== mdy) return {
			value: text,
			flag: {
				level: "warn",
				code: "ambiguousDate",
				vars: {
					first: dmy,
					second: mdy
				}
			}
		};
		return dmy || mdy ? {
			value: dmy || mdy,
			flag: null
		} : bad(text, "notDate");
	}
	/**
	* Clock time, 00:00-23:59. `7:05` -> `07:05`; `17:30:00` (Excel) -> `17:30`; other seconds are kept + flagged
	* (dropping them would store something other than what was typed).
	*
	* @param {*} raw
	* @returns {{value: string, flag: object|null}}
	*/
	function parseTime(raw) {
		const text = null === raw || void 0 === raw ? "" : String(raw).trim();
		if ("" === text) return {
			value: "",
			flag: null
		};
		const m = TIME.exec(text);
		if (!m || +m[1] > 23 || +m[2] > 59) return bad(text, "notTime");
		return {
			value: pad(+m[1]) + ":" + m[2],
			flag: null
		};
	}
	/**
	* Date + space or `T` + time. A date alone is kept as a date (the server appends `00:00`,
	* `class-anwpfl-data-port.php:1777`).
	*
	* @param {*}                      raw
	* @param {'auto'|'dmy'|'mdy'} [order]
	* @returns {{value: string, flag: object|null}}
	*/
	function parseDateTime(raw, order = "auto") {
		const text = null === raw || void 0 === raw ? "" : String(raw).trim();
		if ("" === text) return {
			value: "",
			flag: null
		};
		const parts = text.split(/\s*T\s*|\s+/);
		if (parts.length > 2) return bad(text, "notDate");
		const date = parseDate(parts[0], order);
		if (date.flag) return {
			value: text,
			flag: date.flag
		};
		if (1 === parts.length) return date;
		const time = parseTime(parts[1]);
		return time.flag ? {
			value: text,
			flag: time.flag
		} : {
			value: date.value + " " + time.value,
			flag: null
		};
	}
	/**
	* Minutes and seconds (S1 "Time Played"): minutes may pass 59 (`120:00`), seconds 00-59. A bare number is
	* minutes: `84` -> `84:00` (owner, 2026-11-04).
	*
	* @param {*} raw
	* @returns {{value: string, flag: object|null}}
	*/
	function parseDuration(raw) {
		const text = null === raw || void 0 === raw ? "" : String(raw).trim();
		if ("" === text) return {
			value: "",
			flag: null
		};
		const m = DURATION.exec(text);
		if (!m || m[2] && +m[2] > 59) return bad(text, "notDuration");
		return {
			value: String(+m[1]) + ":" + (m[2] || "00"),
			flag: null
		};
	}
	/** Column type -> the native input's `type` (T5 grid editor, T8 dialog field). */
	var NATIVE_TYPES = {
		date: "date",
		time: "time",
		datetime: "datetime-local"
	};
	var NATIVE_ISO = {
		date: /^\d{4}-\d{2}-\d{2}$/,
		time: /^\d{2}:\d{2}$/,
		datetime: /^(\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2}))?$/
	};
	/**
	* A stored value in the native input's form: `datetime` gets the `T` (a date-only one opens at `T00:00`);
	* a value the input can't show (flagged text, an ambiguous date) gives '' - the input opens empty.
	*
	* @param {'date'|'time'|'datetime'} type
	* @param {*}                        value
	* @returns {string}
	*/
	function nativeValue(type, value) {
		const m = NATIVE_ISO[type]?.exec(null === value || void 0 === value ? "" : String(value));
		if (!m) return "";
		return "datetime" === type ? m[1] + "T" + (m[2] || "00:00") : m[0];
	}
	// ../../anwp-sheet/src/core/options.js
	/**
	* Options of a `dropdown` column (P3): the cell stores the option's key and shows its label (D8: copy = label).
	*
	* Pure module - no DOM, no Vue. A `source` is `string[]` (key = label) or `[{id, name}]`. Its index is built
	* once per source array (WeakMap): a consumer that changes the options hands in a new array.
	*
	* Rule 1 (PLAN Phase 3): typed / pasted text is resolved by **label** only, trimmed and case-insensitive;
	* a stored value is checked as a key and never resolved again - a stored club key `12` is club 12, not the
	* club named "12". Typed text is never matched against keys either, so `7` can't silently become club id 7.
	*/
	var cache = /* @__PURE__ */ new WeakMap();
	/**
	* @param {*} text
	* @returns {string} Trimmed, lower case in the page's locale rules (labels are names: multibyte).
	*/
	function normLabel(text) {
		return String(text ?? "").trim().toLocaleLowerCase();
	}
	/**
	* The index of a source.
	*
	* @param {Array} source `string[]` or `[{id, name}]`.
	* @returns {{options: {key: *, label: string}[], byKey: Map<string, number>, byLabel: Map<string, number[]>}}
	*          `byKey` = String(key) -> option index; `byLabel` = normalised label -> option indexes.
	*/
	function optionIndex(source) {
		if (!Array.isArray(source)) return {
			options: [],
			byKey: /* @__PURE__ */ new Map(),
			byLabel: /* @__PURE__ */ new Map()
		};
		let index = cache.get(source);
		if (index) return index;
		const options = [];
		const byKey = /* @__PURE__ */ new Map();
		const byLabel = /* @__PURE__ */ new Map();
		for (const item of source) {
			const object = item && "object" === typeof item;
			const key = object ? item.id : item;
			if (void 0 === key || null === key || "" === key) continue;
			const label = String(object ? item.name ?? key : key);
			const at = options.length;
			const norm = normLabel(label);
			options.push({
				key,
				label
			});
			if (!byKey.has(String(key))) byKey.set(String(key), at);
			byLabel.set(norm, [...byLabel.get(norm) || [], at]);
		}
		index = {
			options,
			byKey,
			byLabel
		};
		cache.set(source, index);
		return index;
	}
	/**
	* Typed / pasted text -> an option.
	*
	* @param {Array} source
	* @param {*}     raw
	* @returns {{key: *}|{ambiguous: true}|null} null = no option has this label.
	*/
	function resolveOption(source, raw) {
		const { options, byLabel } = optionIndex(source);
		const hits = byLabel.get(normLabel(raw));
		if (!hits) return null;
		return 1 === hits.length ? { key: options[hits[0]].key } : { ambiguous: true };
	}
	/**
	* The text a dropdown cell shows and copies: the label of a stored key, else the value as it is (kept free
	* text, or a value the consumer loaded as a name).
	*
	* @param {Array} source
	* @param {*}     value
	* @returns {string}
	*/
	function labelOf(source, value) {
		if (void 0 === value || null === value || "" === value) return "";
		const { options, byKey } = optionIndex(source);
		const at = byKey.get(String(value));
		return void 0 === at ? String(value) : options[at].label;
	}
	/**
	* The flag of a stored dropdown value - checked, not resolved (rule 1). A known key is fine; so is text that
	* is exactly one option's label (rows loaded with names: the server resolves those, `data-port.php:2872`).
	*
	* @param {Array} source
	* @param {*}     value
	* @returns {null|{level: 'warn', code: 'notInList'|'ambiguousLabel'}}
	*/
	function checkOption(source, value) {
		if ("" === String(value ?? "").trim()) return null;
		const { byKey, byLabel } = optionIndex(source);
		if (byKey.has(String(value))) return null;
		const hits = byLabel.get(normLabel(value));
		if (!hits) return {
			level: "warn",
			code: "notInList"
		};
		return hits.length > 1 ? {
			level: "warn",
			code: "ambiguousLabel"
		} : null;
	}
	/**
	* The options matching what is typed: labels starting with it first, then labels containing it, each group
	* in source order. `parts` = the label split around the match, for the bold part (boards: Pickers dd).
	*
	* @param {Array} source
	* @param {*}     query Empty = every option.
	* @returns {{index: number, key: *, label: string, parts: [string, string, string]}[]}
	*/
	function filterOptions(source, query) {
		const { options } = optionIndex(source);
		const q = normLabel(query);
		const first = [];
		const then = [];
		options.forEach((option, index) => {
			if ("" === q) {
				first.push({
					index,
					...option,
					parts: [
						option.label,
						"",
						""
					]
				});
				return;
			}
			const lower = option.label.toLocaleLowerCase();
			const at = lower.indexOf(q);
			if (-1 === at) return;
			const parts = lower.length === option.label.length ? [
				option.label.slice(0, at),
				option.label.slice(at, at + q.length),
				option.label.slice(at + q.length)
			] : [
				option.label,
				"",
				""
			];
			(0 === at ? first : then).push({
				index,
				...option,
				parts
			});
		});
		return first.concat(then);
	}
	// ../../anwp-sheet/src/core/rows.js
	/**
	* Rows: stable row ids, blank rows, the cell / row state maps, range read-out, cell value parsing.
	*
	* Pure module - no DOM, no Vue. Rules: PLAN.md "Data API", "Row result", A3 (one parse path for paste and
	* typing), A6 (row ids generated once; state in a `rid:col` map that is replaced, never mutated).
	*
	* Rows are plain objects keyed by column name plus `_rid`. They are treated as immutable everywhere
	* (history.js shares row objects between the grid and its undo stack): a change makes a new row object.
	*/
	var lastRid = 0;
	/**
	* A new row id, unique on the page (every grid on the page shares this counter).
	*
	* @returns {string}
	*/
	function nextRid() {
		lastRid++;
		return "r" + lastRid.toString(36);
	}
	/**
	* A row with no values.
	*
	* @returns {{_rid: string}}
	*/
	function blankRow() {
		return { _rid: nextRid() };
	}
	/**
	* Give every row a `_rid` - once. A row that has one keeps it (results come back by id), a row without
	* one is copied with a new id; the input array and its rows are never changed.
	*
	* @param {object[]} rows
	* @returns {{rows: object[], changed: boolean}} `changed` = some row got an id (the caller hands the new
	*          array back to its owner, so the ids stick).
	*/
	function withRids(rows) {
		let changed = false;
		const seen = /* @__PURE__ */ new Set();
		return {
			rows: (rows || []).map((row) => {
				const rid = row && "string" === typeof row._rid && "" !== row._rid ? row._rid : "";
				if (rid && !seen.has(rid)) {
					seen.add(rid);
					return row;
				}
				changed = true;
				const copy = {
					...row || {},
					_rid: nextRid()
				};
				seen.add(copy._rid);
				return copy;
			}),
			changed
		};
	}
	/**
	* Pad to `min` rows with blank ones.
	*
	* @param {object[]} rows
	* @param {number}   min
	* @returns {object[]} The same array when long enough, else a new one.
	*/
	function padRows(rows, min) {
		if (rows.length >= min) return rows;
		const out = rows.slice();
		while (out.length < min) out.push(blankRow());
		return out;
	}
	/**
	* @param {*} value
	* @returns {boolean} True for '', null and undefined (a cell with no data).
	*/
	function isEmptyValue(value) {
		return void 0 === value || null === value || "" === value;
	}
	/**
	* @param {object}   row
	* @param {string[]} names Column names to look at (all columns, hidden ones too).
	* @returns {boolean} True when none of them holds a value.
	*/
	function isBlankRow(row, names) {
		return names.every((name) => isEmptyValue(row[name]));
	}
	/**
	* The text a cell shows and copies.
	*
	* @param {*} value
	* @returns {string}
	*/
	function cellText$2(value) {
		return isEmptyValue(value) ? "" : String(value);
	}
	/**
	* The text a cell of this column shows, copies and opens in the editor: a dropdown's label (D8), else the value.
	*
	* @param {object} column
	* @param {*}      value
	* @returns {string}
	*/
	function displayText(column, value) {
		return column && "dropdown" === column.type ? labelOf(column.source, value) : cellText$2(value);
	}
	/**
	* A checkbox cell's state (board States, checkbox): `true` on, `false` off or empty, `null` when the stored
	* value is no yes / no spelling (kept + red, shown as text). Copy still gives the stored value (`1` / `0`).
	*
	* @param {*} value
	* @returns {boolean|null}
	*/
	function checkState(value) {
		const text = cellText$2(value).trim();
		if (CHECK_ON.test(text)) return true;
		return "" === text || CHECK_OFF.test(text) ? false : null;
	}
	/**
	* A rectangle of cell texts, for copy.
	*
	* @param {object[]} rows  Rows in view order.
	* @param {string[]} names Column names in view order.
	* @param {{top: number, left: number, bottom: number, right: number}} range View coordinates, inclusive.
	* @param {function} [text] `( value, name ) => string` - the cell's text (`displayText` of its column).
	* @returns {string[][]}
	*/
	function rangeMatrix(rows, names, range, text = cellText$2) {
		const out = [];
		for (let r = range.top; r <= range.bottom; r++) {
			const row = rows[r] || {};
			const line = [];
			for (let c = range.left; c <= range.right; c++) line.push(text(row[names[c]], names[c]));
			out.push(line);
		}
		return out;
	}
	/**
	* Key of a cell in the state map. Row ids never hold `:`, so the first one splits it.
	*
	* @param {string} rid
	* @param {string} col Column name.
	* @returns {string}
	*/
	function cellKey(rid, col) {
		return rid + ":" + col;
	}
	/**
	* Set or remove cell states (flags) - returns a NEW map, so a `shallowRef` holding it triggers (A6, vxe's
	* replaced validator map).
	*
	* @param {Map<string, object>} map
	* @param {{rid: string, col: string, state: object|null}[]} changes `state: null` removes the cell's state.
	* @returns {Map<string, object>} The same map when nothing changed.
	*/
	function setCellStates(map, changes) {
		let out = null;
		for (const { rid, col, state } of changes) {
			const key = cellKey(rid, col);
			if (!state && !map.has(key)) continue;
			out = out || new Map(map);
			if (state) out.set(key, state);
			else out.delete(key);
		}
		return out || map;
	}
	/**
	* Drop the states of rows that are gone - from a cell map (`rid:col` keys) or a row map (`rid` keys).
	*
	* @param {Map<string, object>} map
	* @param {Set<string>}         alive Row ids still in the grid.
	* @returns {Map<string, object>} The same map when nothing was dropped.
	*/
	function pruneStates(map, alive) {
		let out = null;
		for (const key of map.keys()) {
			const rid = key.split(":")[0];
			if (!alive.has(rid)) {
				out = out || new Map(map);
				out.delete(key);
			}
		}
		return out || map;
	}
	/** Row result states (PLAN "Row result"). */
	var ROW_STATES = [
		"pending",
		"processing",
		"created",
		"updated",
		"skipped",
		"error",
		"stale"
	];
	/** States that report a finished import of the row: editing the row afterwards makes it `stale`. */
	var DONE_STATES = /* @__PURE__ */ new Set([
		"created",
		"updated",
		"skipped",
		"error"
	]);
	/**
	* Normalise a row result from the consumer: data only, links limited to http / https (the grid renders
	* them as `<a href>`; a `javascript:` URL must never reach the page).
	*
	* @param {object} result `{ state, message?, note?, links?: [{label, url}], details?: (string|{text, column})[], warn? }` -
	*        a detail naming a `column` gets a "Go to cell" button in the result popover (D10); `note` replaces
	*        `message` in the popover (the cell keeps the short `message`).
	* @returns {object|null} null for an unknown state; `details` come back as `{text, column}` (column '' = none).
	*/
	function normalizeRowState(result) {
		if (!result || !ROW_STATES.includes(result.state)) return null;
		const links = Array.isArray(result.links) ? result.links.filter((link) => link && isSafeUrl(link.url)).map((link) => ({
			label: cellText$2(link.label),
			url: String(link.url)
		})) : [];
		return {
			state: result.state,
			message: cellText$2(result.message),
			note: cellText$2(result.note),
			links,
			details: Array.isArray(result.details) ? result.details.map(normalizeDetail) : [],
			warn: true === result.warn
		};
	}
	function normalizeDetail(detail) {
		if (detail && "object" === typeof detail) return {
			text: cellText$2(detail.text),
			column: cellText$2(detail.column)
		};
		return {
			text: cellText$2(detail),
			column: ""
		};
	}
	/**
	* @param {*} url
	* @returns {boolean} True for an absolute http(s) URL.
	*/
	function isSafeUrl(url) {
		if ("string" !== typeof url) return false;
		try {
			const parsed = new URL(url);
			return "http:" === parsed.protocol || "https:" === parsed.protocol;
		} catch {
			return false;
		}
	}
	/**
	* Rows whose finished result goes stale because their data changed (the result no longer describes the
	* row: a re-import may create a duplicate).
	*
	* @param {Map<string, object>} rowStates
	* @param {Iterable<string>}    rids Rows whose cells changed.
	* @returns {Map<string, object>} New map, or the same one when no row went stale.
	*/
	function markStale(rowStates, rids) {
		let out = null;
		for (const rid of rids) {
			const current = rowStates.get(rid);
			if (current && DONE_STATES.has(current.state) && !current.blocked) {
				out = out || new Map(rowStates);
				out.set(rid, {
					...current,
					state: "stale"
				});
			}
		}
		return out || rowStates;
	}
	var NUMBER = /^[-+]?(\d+([.,]\d*)?|[.,]\d+)([eE][-+]?\d+)?$/;
	var CHECK_ON = /^(1|yes|y|true|on|x|✓|✔)$/i;
	var CHECK_OFF = /^(0|no|n|false|off)$/i;
	/** Type parsers: text -> `{ value, flag }`. Each is a no-op on its own output (the store re-checks stored values). */
	var TYPES = {
		number(text) {
			const trimmed = text.trim();
			if ("" === trimmed) return {
				value: "",
				flag: null
			};
			if (!NUMBER.test(trimmed)) return {
				value: text,
				flag: {
					level: "error",
					code: "notNumber"
				}
			};
			return {
				value: trimmed.replace(",", "."),
				flag: null
			};
		},
		checkbox(text) {
			const trimmed = text.trim();
			if ("" === trimmed) return {
				value: "",
				flag: null
			};
			if (CHECK_ON.test(trimmed) || CHECK_OFF.test(trimmed)) return {
				value: CHECK_ON.test(trimmed) ? "1" : "0",
				flag: null
			};
			return {
				value: text,
				flag: {
					level: "error",
					code: "notCheckbox"
				}
			};
		},
		date: (text, ctx) => parseDate(text, ctx.dateOrder),
		time: parseTime,
		datetime: (text, ctx) => parseDateTime(text, ctx.dateOrder),
		duration: parseDuration,
		dropdown(text, ctx, column) {
			const trimmed = text.trim();
			if ("" === trimmed) return {
				value: "",
				flag: null
			};
			const hit = resolveOption(column.source, trimmed);
			if (hit && !hit.ambiguous) return {
				value: hit.key,
				flag: null
			};
			return {
				value: text,
				flag: {
					level: "warn",
					code: hit ? "ambiguousLabel" : "notInList"
				}
			};
		}
	};
	function parseType(column, raw, row, ctx) {
		if ("function" === typeof column.parse) {
			const parsed = column.parse(raw, row);
			if (parsed && "object" === typeof parsed && "value" in parsed) return {
				value: parsed.value,
				flag: parsed.flag || null
			};
			return {
				value: parsed,
				flag: null
			};
		}
		const text = cellText$2(raw);
		const type = TYPES[column.type];
		if (!type) return {
			value: text,
			flag: null
		};
		const out = type(text, ctx, column);
		if (out.flag && "error" === out.flag.level && false === column.strict) return {
			value: out.value,
			flag: {
				...out.flag,
				level: "warn"
			}
		};
		return {
			value: out.value,
			flag: strictList(column, out.flag)
		};
	}
	/**
	* `strict: true` on a dropdown: text not in the list is red, not amber - the server can't store a name it
	* doesn't know (D13: red = the server would reject or change the value), so the row waits in the grid.
	*
	* @param {object}      column
	* @param {object|null} flag
	* @returns {object|null}
	*/
	function strictList(column, flag) {
		if (flag && "notInList" === flag.code && "dropdown" === column.type && true === column.strict) return {
			...flag,
			level: "error",
			code: "notInListStrict"
		};
		return flag ?? null;
	}
	/**
	* Typed or pasted text -> the stored value: the one input path for paste, typing and pickers (A3).
	*
	* Valid input comes back normalised (`1,5` -> `1.5` per D7, `13.04.2003` -> `2003-04-13`, `yes` -> `1`);
	* invalid input is **kept as typed** and flagged (A5). Flags shown in the grid come from `checkValue` on the
	* stored value, so the store never re-runs input-only resolution on a stored value.
	*
	* @param {object} column Column schema.
	* @param {*}      raw    Typed / pasted text.
	* @param {object} [row]  The row, for a `parse( raw, row )` hook.
	* @param {{dateOrder?: 'auto'|'dmy'|'mdy'}} [ctx]
	* @returns {{value: *, flag: null|{level: 'error'|'warn', code: string, vars?: object}}}
	*/
	function parseInput(column, raw, row, ctx = {}) {
		return parseType(column, raw, row, ctx);
	}
	/**
	* Does the column's flag depend on the rest of its row? Those are re-checked when any cell of the row changes.
	*
	* @param {object} column
	* @returns {boolean}
	*/
	function isRowRule(column) {
		return !!column.required || "function" === typeof column.validate;
	}
	/**
	* The flag of a stored value, in this order: type, `required`, `min` / `max` (amber), the column's
	* `validate( value, row )` hook (row-level: home = away). A blank row has no flags at all.
	*
	* @param {object}   column
	* @param {*}        value
	* @param {object}   [row]
	* @param {{dateOrder?: string, names?: string[]}} [ctx] `names` = every column name, for the blank-row test.
	* @returns {null|{level: 'error'|'warn', code: string, vars?: object, message?: string}}
	*/
	function checkValue(column, value, row, ctx = {}) {
		if (row && ctx.names && isBlankRow(row, ctx.names)) return null;
		const typed = "dropdown" === column.type && "function" !== typeof column.parse ? strictList(column, checkOption(column.source, value)) : parseType(column, value, row, ctx).flag;
		if (typed) return typed;
		const empty = "" === cellText$2(value).trim();
		if (empty && column.required) return {
			level: "error",
			code: "required"
		};
		if (!empty && "number" === column.type) {
			const n = Number(value);
			if (void 0 !== column.min && n < column.min) return {
				level: "warn",
				code: "belowMin",
				vars: { min: column.min }
			};
			if (void 0 !== column.max && n > column.max) return {
				level: "warn",
				code: "aboveMax",
				vars: { max: column.max }
			};
		}
		if ("function" === typeof column.validate) {
			const out = column.validate(value, row);
			if (out) {
				const object = "object" === typeof out;
				return {
					level: object && "warn" === out.level ? "warn" : "error",
					code: "custom",
					message: cellText$2(object ? out.message : out)
				};
			}
		}
		return null;
	}
	// ../../anwp-sheet/src/core/mask.js
	/**
	* Typing filters: masks (Tabulator syntax) and the duration filter.
	*
	* Pure module - no DOM, no Vue. Rules: PLAN.md "Phase 3 - Editors: build plan" P1 and rule 6 - a filter runs
	* on typed keys only; paste, drop and IME text skip it (pasted dates go through locale normalisation in
	* dates.js, so `02.11.2026` isn't mangled by `9999-99-99`).
	*
	* Mask syntax: `9` a digit, `A` a letter, `*` any character, anything else a literal. A filter takes the
	* editor's whole text and returns `{ text, ghost, caret }`: the text with disallowed characters dropped and
	* literals typed for the user, the rest of the mask as a hint (`_` per open slot, literals as they are), and
	* where the caret goes. Running a filter on its own output changes nothing.
	*/
	/** Built-in masks: typed dates and times are ISO only (boards: "Or type YYYY-MM-DD"). */
	var MASKS = {
		date: "9999-99-99",
		time: "99:99",
		datetime: "9999-99-99 99:99"
	};
	var SLOTS = "9A*";
	var isSlot = (m) => !!m && SLOTS.includes(m);
	function takes(m, ch) {
		if ("9" === m) return ch >= "0" && ch <= "9";
		return "*" === m || ch.toUpperCase() !== ch.toLowerCase();
	}
	/**
	* @param {string} mask
	* @param {string} text
	* @param {{autofill?: boolean, caret?: number}} [opts] `autofill` types the literals that follow the text
	*        (`2003` -> `2003-`); off while deleting, or Backspace could never remove them. `caret` = the caret in
	*        `text`, mapped into the result.
	* @returns {{text: string, ghost: string, caret: number}}
	*/
	function applyMask(mask, text, { autofill = true, caret } = {}) {
		let out = "";
		let at;
		for (let i = 0; i < text.length && out.length < mask.length; i++) {
			if (i === caret) at = out.length;
			const ch = text[i];
			const p = out.length;
			const m = mask[p];
			if (isSlot(m)) {
				if (takes(m, ch)) out += ch;
				else if ("9" === m && ch === mask[p + 1] && "9" === mask[p - 1] && !isSlot(mask[p - 2])) {
					out = out.slice(0, p - 1) + "0" + out[p - 1] + ch;
					at = void 0 !== at && at >= p - 1 ? at + 1 : at;
				}
				continue;
			}
			if (ch === m) {
				out += ch;
				continue;
			}
			let q = p;
			while (q < mask.length && !isSlot(mask[q])) q++;
			if (q < mask.length && takes(mask[q], ch)) out += mask.slice(p, q) + ch;
		}
		const end = void 0 === at;
		if (autofill && "" !== out) while (out.length < mask.length && !isSlot(mask[out.length])) out += mask[out.length];
		return {
			text: out,
			ghost: mask.slice(out.length).replace(/[9A*]/g, "_"),
			caret: end ? out.length : at
		};
	}
	/**
	* Duration typing (`MM:SS`, minutes may pass 59): `\d*:?\d{0,2}` - digits, one colon, at most two seconds
	* digits. Not a mask, because minutes have no fixed width; the ghost shows only after the colon (`84:1` + `_`).
	* `.` and `,` type the colon (D19: a phone's decimal keypad has none): `84.30` -> `84:30`, `84.5` -> `84:5`.
	*
	* @param {string} text
	* @param {{caret?: number}} [opts]
	* @returns {{text: string, ghost: string, caret: number}}
	*/
	function filterDuration(text, { caret } = {}) {
		let out = "";
		let colon = -1;
		let at;
		for (let i = 0; i < text.length; i++) {
			if (i === caret) at = out.length;
			const ch = text[i];
			if (ch >= "0" && ch <= "9") out += colon < 0 || out.length - colon < 3 ? ch : "";
			else if ((":" === ch || "." === ch || "," === ch) && colon < 0) {
				colon = out.length;
				out += ":";
			}
		}
		return {
			text: out,
			ghost: colon < 0 ? "" : "_".repeat(3 - out.length + colon),
			caret: void 0 === at ? out.length : at
		};
	}
	/**
	* The typing filter of a column: its `mask` (a string, or `false` for none), else the built-in one of its
	* type, else none.
	*
	* @param {object} column
	* @returns {null|function(string, object=): {text: string, ghost: string, caret: number}}
	*/
	function typingFilter(column) {
		if ("duration" === column.type) return filterDuration;
		const mask = void 0 === column.mask ? MASKS[column.type] : column.mask;
		return mask ? (text, opts) => applyMask(mask, text, opts) : null;
	}
	// ../../anwp-sheet/src/core/tsv.js
	/**
	* Clipboard text: parse pasted TSV, serialise a range for copy (TSV + Excel HTML).
	* The same parser reads a CSV file's text with `{ delimiter: ',' }` or `';'` (TL import, 2026-11-25).
	*
	* Pure module - no DOM, no Vue. The HTML *paste* path (DOMParser) lives in the DOM layer.
	* Rules: PLAN.md "Tips and gotchas" A1 (paste) and A2 (copy).
	*/
	/** Data attribute carrying the raw key of a cell whose label was copied (D8). */
	var RAW_ATTR = "data-anwp-sheet-raw";
	var COPY_NEEDS_QUOTE = /[\t\r\n]|^"/;
	var COPY_SPACERUN = /^[ \t]+|[ \t]+$|[ \t]*\t[ \t]*| {2,}/g;
	/**
	* Find the quote that closes a quoted field.
	*
	* A quote at field start opens a quoted field only when a structural closing quote follows: one that
	* is not doubled and sits before the delimiter, a line break or the end of the text. Anything else
	* (`"Best" player`, an unclosed `"abc`) is literal text - the `5'11"` trap jspreadsheet and Glide fall into.
	*
	* @param {string} text      Clipboard text.
	* @param {number} start     Index of the opening quote.
	* @param {string} delimiter Cell delimiter.
	* @returns {number} Index of the closing quote, or -1 when the field is not quoted.
	*/
	function findClosingQuote(text, start, delimiter) {
		let i = start + 1;
		while (true) {
			i = text.indexOf("\"", i);
			if (-1 === i) return -1;
			const next = text[i + 1];
			if ("\"" === next) {
				i += 2;
				continue;
			}
			if (void 0 === next || delimiter === next || "\n" === next || "\r" === next) return i;
			return -1;
		}
	}
	/**
	* Parse clipboard text (or a CSV file's text) into a rectangular matrix of strings.
	*
	* - Rows break on CRLF, LF or a lone CR; cells on the delimiter (tab by default).
	* - A leading byte order mark (U+FEFF, the UTF-8 BOM Excel writes in "CSV UTF-8") is dropped.
	* - Exactly one trailing line break is stripped (Excel always adds one; a second one is a real empty row).
	* - Excel-style quoted fields may hold the delimiter and line breaks; `""` inside them is a quote. Line
	*   breaks inside a cell are normalised to LF. A quote opens a field only at its very start, so
	*   `a, "b"` keeps ` "b"` as typed (Excel does the same).
	* - Ragged rows are padded with '' to the widest row (Tabulator cut them to the first row: FL-BUG-371).
	* - Values are not trimmed - column `parse` hooks decide.
	*
	* @param {string} text                Clipboard text (`text/plain`) or decoded file text.
	* @param {Object} [options]
	* @param {string} [options.delimiter] One character, not a quote or a line break; default tab.
	* @returns {string[][]} Rows of cells; [] for empty text.
	* @throws {TypeError} On a delimiter that isn't one usable character.
	*/
	function parseTSV(text, { delimiter = "	" } = {}) {
		if ("string" !== typeof delimiter || 1 !== delimiter.length || "\"" === delimiter || "\n" === delimiter || "\r" === delimiter) throw new TypeError("parseTSV: delimiter must be one character other than a quote or a line break");
		if ("string" !== typeof text) return [];
		if ("﻿" === text[0]) text = text.slice(1);
		if ("" === text) return [];
		const len = text.length;
		const rows = [];
		let row = [];
		let i = 0;
		while (true) {
			let value;
			if ("\"" === text[i]) {
				const close = findClosingQuote(text, i, delimiter);
				if (-1 !== close) {
					value = text.slice(i + 1, close).replace(/""/g, "\"").replace(/\r\n?/g, "\n");
					i = close + 1;
				}
			}
			if (void 0 === value) {
				let end = i;
				while (end < len && delimiter !== text[end] && "\n" !== text[end] && "\r" !== text[end]) end++;
				value = text.slice(i, end);
				i = end;
			}
			row.push(value);
			if (i >= len) {
				rows.push(row);
				break;
			}
			if (delimiter === text[i]) {
				i++;
				continue;
			}
			i += "\r" === text[i] && "\n" === text[i + 1] ? 2 : 1;
			rows.push(row);
			row = [];
			if (i >= len) break;
		}
		const width = rows.reduce((max, cells) => Math.max(max, cells.length), 0);
		for (const cells of rows) while (cells.length < width) cells.push("");
		return rows;
	}
	/**
	* Stringify a cell value; null and undefined become ''.
	*
	* @param {*} value Cell value.
	* @returns {string}
	*/
	function cellText$1(value) {
		return null === value || void 0 === value ? "" : String(value);
	}
	/**
	* Serialise a range as TSV for the clipboard.
	*
	* A cell is quoted when it holds a tab or line break, or starts with a quote (A2 - SheetClip quoted
	* on line breaks only). Rows join with CRLF, no trailing break - except when the last row is a single
	* empty cell, which needs one so `parseTSV` doesn't strip it.
	*
	* @param {Array<Array<*>>} rows Matrix of cell values (labels, not keys, for dropdowns - D8).
	* @returns {string}
	*/
	function toTSV(rows) {
		if (!rows.length) return "";
		const lines = rows.map((cells) => cells.map((value) => {
			const text = cellText$1(value);
			return COPY_NEEDS_QUOTE.test(text) ? "\"" + text.replace(/"/g, "\"\"") + "\"" : text;
		}).join("	"));
		let out = lines.join("\r\n");
		if ("" === lines[lines.length - 1]) out += "\r\n";
		return out;
	}
	/**
	* Escape text for HTML element content and attribute values.
	*
	* @param {string} text Raw text.
	* @returns {string}
	*/
	function escapeHtml(text) {
		return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
	}
	/**
	* Serialise a range as the `text/html` clipboard flavour (A2).
	*
	* - `br{mso-data-placement:same-cell}` keeps a line break inside one Excel cell.
	* - Whitespace a reader would collapse (2+ spaces, tabs, a space at a line edge) is wrapped in
	*   `mso-spacerun` spans - Excel keeps it, and so does our own HTML paste (src/dom/clipboard.js).
	* - When `raw` holds a key that differs from the shown label, it goes in `data-anwp-sheet-raw`, so a
	*   paste back into the grid restores keys while Excel shows labels (D8).
	*
	* @param {Array<Array<*>>} rows          Matrix of shown values (labels).
	* @param {Object}          [options]
	* @param {Array<Array<*>>} [options.raw] Matrix of raw values, same shape; omit when keys = labels.
	* @returns {string}
	*/
	function toHTML(rows, { raw } = {}) {
		return "<html><head><meta charset=\"utf-8\"><style>br{mso-data-placement:same-cell}</style></head><body><table><tbody>" + rows.map((cells, r) => {
			return "<tr>" + cells.map((value, c) => {
				const text = cellText$1(value);
				const rawCell = raw?.[r]?.[c];
				const content = text.split(/\r\n?|\n/).map((line) => escapeHtml(line).replace(COPY_SPACERUN, (run) => "<span style=\"mso-spacerun:yes\">" + run + "</span>")).join("<br>");
				return "<td" + (void 0 !== rawCell && null !== rawCell && String(rawCell) !== text ? " data-anwp-sheet-raw=\"" + escapeHtml(String(rawCell)) + "\"" : "") + ">" + content + "</td>";
			}).join("") + "</tr>";
		}).join("") + "</tbody></table></body></html>";
	}
	// ../../anwp-sheet/src/dom/clipboard.js
	/**
	* Read a paste: the `text/html` table first, `text/plain` TSV as the fallback (PLAN.md A1).
	*
	* Browser-only (DOMParser). Why HTML first - from captured LibreOffice 26.2 payloads
	* (test/fixtures/clipboard): its text/plain flattens in-cell line breaks and tabs to spaces, writes
	* `"quoted"` unquoted (reads as an Excel-quoted field) and drops a trailing empty row; the HTML keeps all three.
	*
	* Safety: the HTML is parsed with DOMParser into an inert document - scripts don't run and images
	* don't load - and nothing from it is ever inserted into the page. Only text is read out.
	*/
	var SKIP_TAGS = /* @__PURE__ */ new Set([
		"SCRIPT",
		"STYLE",
		"TEMPLATE",
		"NOSCRIPT",
		"TITLE",
		"HEAD",
		"COMMENT"
	]);
	var BLOCK_TAGS = /* @__PURE__ */ new Set([
		"P",
		"DIV",
		"LI",
		"H1",
		"H2",
		"H3",
		"H4",
		"H5",
		"H6",
		"BLOCKQUOTE",
		"PRE"
	]);
	var KEEP_SPACE = "";
	var KEEP_TAB = "";
	/**
	* Whether an element keeps its whitespace: `<pre>`, `white-space: pre / pre-wrap / break-spaces`, or
	* Excel's `mso-spacerun` span (how Excel writes runs of spaces).
	*
	* @param {Element} el  Element.
	* @param {string}  tag Upper-case tag name.
	* @returns {boolean}
	*/
	function keepsWhitespace(el, tag) {
		if ("PRE" === tag) return true;
		const style = (el.getAttribute("style") || "").toLowerCase();
		return /mso-spacerun\s*:\s*yes/.test(style) || /white-space\s*:\s*(pre|pre-wrap|break-spaces)\b/.test(style);
	}
	/**
	* Exact string from `data-sheets-value` (Google Sheets; LibreOffice writes it too): `{"1":2,"2":"text"}`.
	* Only for string cells (type 2) - numbers and dates keep the displayed text the user saw (a date's raw
	* value is a serial number, a percentage's raw value is a fraction).
	*
	* @param {HTMLTableCellElement} cell Table cell.
	* @returns {string|undefined}
	*/
	function sheetsString(cell) {
		const attr = cell.getAttribute("data-sheets-value");
		if (!attr) return;
		try {
			const value = JSON.parse(attr);
			return value && 2 === value["1"] && "string" === typeof value["2"] ? value["2"] : void 0;
		} catch {
			return;
		}
	}
	/**
	* Text of one cell as a browser renders it - the same rule for every source.
	*
	* - Source whitespace collapses to one space and is trimmed at line ends. This folds Excel's soft wrap
	*   (a source line break + indent inside long text), Numbers' `<br>` + newline, and the indentation a web
	*   page's table carries.
	* - Whitespace inside `<pre>`, `white-space: pre*` and Excel's `mso-spacerun` spans is kept exactly.
	* - `<br>` is a line break, but one that ends the cell adds no line (LibreOffice writes empty cells
	*   as `<td><br></td>`). Block children (`<p>`, `<div>`, ...) start new lines.
	* - No-break spaces become spaces.
	* String cells that carry `data-sheets-value` (Sheets, LibreOffice) don't come here - that value is exact.
	*
	* @param {HTMLTableCellElement} cell Table cell.
	* @returns {string}
	*/
	function cellText(cell) {
		let out = "";
		let endsWithBr = false;
		let pendingBreak = false;
		const atLineStart = () => "" === out || out.endsWith("\n");
		const lineBreak = () => {
			out = out.replace(/ +$/, "");
			if (!atLineStart()) out += "\n";
		};
		const walk = (node, keep) => {
			for (const child of node.childNodes) {
				if (3 === child.nodeType) {
					let text = child.data;
					if (keep) text = text.replace(/\r\n?/g, "\n").replace(/ /g, KEEP_SPACE).replace(/\t/g, KEEP_TAB);
					else {
						text = text.replace(/[\t\n\r\f ]+/g, " ");
						if (" " === text && (atLineStart() || out.endsWith(" ") || pendingBreak)) text = "";
						else if (atLineStart() || out.endsWith(" ")) text = text.replace(/^ /, "");
					}
					if (text) {
						if (pendingBreak) {
							lineBreak();
							pendingBreak = false;
							text = keep ? text : text.replace(/^ /, "");
						}
						out += text;
						endsWithBr = false;
					}
					continue;
				}
				if (1 !== child.nodeType) continue;
				const tag = child.tagName.toUpperCase();
				if (SKIP_TAGS.has(tag)) continue;
				if ("BR" === tag) {
					out = out.replace(/ +$/, "") + "\n";
					endsWithBr = true;
					pendingBreak = false;
					continue;
				}
				const keepChild = keep || keepsWhitespace(child, tag);
				if (BLOCK_TAGS.has(tag)) {
					lineBreak();
					pendingBreak = false;
					walk(child, keepChild);
					pendingBreak = true;
				} else walk(child, keepChild);
			}
		};
		walk(cell, keepsWhitespace(cell, cell.tagName.toUpperCase()));
		if (endsWithBr) out = out.slice(0, -1);
		return out.split("\n").map((line) => line.replace(/^ +| +$/g, "")).join("\n").replace(new RegExp(KEEP_SPACE, "g"), " ").replace(new RegExp(KEEP_TAB, "g"), "	").replace(/ /g, " ");
	}
	/**
	* Parse clipboard HTML into a matrix, or null when it holds no table (Word / web text) - the caller
	* then uses text/plain.
	*
	* Merged cells (colspan / rowspan, and Excel's `mso-ignore:colspan` overflow) put the value in the
	* top-left position and '' in the rest. Ragged rows are padded to the widest.
	*
	* @param {string}   html     Clipboard `text/html`.
	* @param {Function} [Parser] DOMParser constructor (injectable for tests).
	* @returns {{rows: string[][], raw: Array<Array<string|undefined>>|null}|null} `raw` holds our own
	*   copied keys (`data-anwp-sheet-raw`, D8) - untrusted input like any other paste.
	*/
	function parseClipboardHTML(html, Parser = globalThis.DOMParser) {
		if ("string" !== typeof html || !/<table[\s>]/i.test(html) || !Parser) return null;
		const table = new Parser().parseFromString(html, "text/html").querySelector("table");
		if (!table || !table.rows.length) return null;
		const trs = Array.from(table.rows);
		const rows = trs.map(() => []);
		const raw = trs.map(() => []);
		let hasRaw = false;
		trs.forEach((tr, r) => {
			let c = 0;
			for (const cell of tr.cells) {
				while (void 0 !== rows[r][c]) c++;
				const value = sheetsString(cell) ?? cellText(cell);
				const rawValue = cell.getAttribute(RAW_ATTR);
				const colSpan = Math.max(1, cell.colSpan || 1);
				const rowSpan = Math.min(Math.max(1, cell.rowSpan || 1), trs.length - r);
				for (let dr = 0; dr < rowSpan; dr++) for (let dc = 0; dc < colSpan; dc++) {
					const first = 0 === dr && 0 === dc;
					rows[r + dr][c + dc] = first ? value : "";
					raw[r + dr][c + dc] = first && null !== rawValue ? rawValue : void 0;
				}
				hasRaw = hasRaw || null !== rawValue;
				c += colSpan;
			}
		});
		const width = rows.reduce((max, cells) => Math.max(max, cells.length), 0);
		for (let r = 0; r < rows.length; r++) {
			for (let c = 0; c < width; c++) if (void 0 === rows[r][c]) rows[r][c] = "";
			raw[r].length = width;
		}
		return {
			rows,
			raw: hasRaw ? raw : null
		};
	}
	/**
	* Read a paste event's data: the HTML table when there is one, else the TSV text.
	* Use `event.clipboardData` inside the paste event - never the async clipboard API (permission prompts
	* in Safari / Firefox); that one is only for the mobile Paste button.
	*
	* @param {DataTransfer} data     `event.clipboardData` (anything with `getData( type )`).
	* @param {Function}     [Parser] DOMParser constructor.
	* @returns {{rows: string[][], raw: Array<Array<string|undefined>>|null, source: 'html'|'text'}}
	*/
	function readClipboard(data, Parser = globalThis.DOMParser) {
		const html = data?.getData("text/html") || "";
		const fromHtml = html ? parseClipboardHTML(html, Parser) : null;
		if (fromHtml) return {
			...fromHtml,
			source: "html"
		};
		return {
			rows: parseTSV(data?.getData("text/plain") || ""),
			raw: null,
			source: "text"
		};
	}
	/**
	* Read the system clipboard through the async API, HTML first like a paste event (A1) - for the menu's
	* Paste and the paste box's Paste button, never for a key press (that has a paste event).
	*
	* @param {Clipboard} [clipboard] `navigator.clipboard` (injectable for tests).
	* @param {Function}  [Parser]    DOMParser constructor.
	* @returns {Promise<{rows: string[][], raw: Array|null, source: 'html'|'text'}|null>} null when the browser
	*   refused it or has no async clipboard (an http:// admin).
	*/
	async function readSystemClipboard(clipboard = globalThis.navigator?.clipboard, Parser = globalThis.DOMParser) {
		const data = {};
		try {
			if (clipboard.read) {
				for (const item of await clipboard.read()) for (const type of ["text/html", "text/plain"]) if (!data[type] && item.types.includes(type)) data[type] = await (await item.getType(type)).text();
			} else data["text/plain"] = await clipboard.readText();
		} catch {
			return null;
		}
		return readClipboard({ getData: (type) => data[type] || "" }, Parser);
	}
	// ../../anwp-sheet/src/core/place.js
	/**
	* Where to put a popover (context menu, result details) next to its anchor, inside the viewport.
	*
	* Pure module - no DOM. The component measures the anchor and the popover and passes plain boxes; the
	* popover sits in the top layer with `position: fixed`, so viewport coordinates are all it needs.
	*/
	function clamp(value, min, max) {
		return Math.max(min, Math.min(value, max));
	}
	/**
	* @param {{top: number, bottom: number, left: number, right: number}} anchor Viewport box; a point (the
	*        right-click spot) has top === bottom and left === right.
	* @param {{width: number, height: number}} size The popover.
	* @param {{width: number, height: number}} view The viewport.
	* @param {{align?: 'start'|'end', rtl?: boolean, gap?: number, margin?: number, above?: boolean}} [opts]
	*        `align` = which inline edge of the anchor the popover lines up with (start = left in LTR).
	*        `above` = open above the anchor, below it only without room (the totals row's message: the row is
	*        pinned to the grid's bottom edge, so below it would cover whatever follows the grid).
	* @returns {{left: number, top: number}}
	*/
	function place(anchor, size, view, { align = "start", rtl = false, gap = 4, margin = 8, above = false } = {}) {
		const leftEdge = "start" === align !== rtl;
		let left = leftEdge ? anchor.left : anchor.right - size.width;
		if (leftEdge && left + size.width > view.width - margin) left = anchor.right - size.width;
		else if (!leftEdge && left < margin) left = anchor.left;
		const up = anchor.top - gap - size.height;
		const down = anchor.bottom + gap;
		let top = above ? up : down;
		if (above && up < margin && down + size.height <= view.height - margin) top = down;
		else if (!above && down + size.height > view.height - margin && up >= margin) top = up;
		return {
			left: clamp(left, margin, view.width - margin - size.width),
			top: clamp(top, margin, view.height - margin - size.height)
		};
	}
	/**
	* Touch = any pointer but a mouse or a pen: Android Voice Access sends `pointerType: ''` (A10).
	*
	* @param {string} pointerType
	* @returns {boolean}
	*/
	function isTouch(pointerType) {
		return "mouse" !== pointerType && "pen" !== pointerType;
	}
	/**
	* What a touch was, from its press and its release.
	*
	* @param {{x: number, y: number, t: number, scroll: string}|null} down Press point, time (ms) and the
	*        scroller's offsets then.
	* @param {{x: number, y: number, t: number, scroll: string, cancelled?: boolean}} up The same at the release;
	*        `cancelled` = a `pointercancel` (the browser took the touch for a pan or zoom).
	* @returns {'tap'|'long'|null} null = a pan, a scroll or a cancelled touch: it does nothing.
	*/
	function classify(down, up) {
		if (!down || up.cancelled || down.scroll !== up.scroll || Math.hypot(up.x - down.x, up.y - down.y) >= 10) return null;
		return up.t - down.t >= 500 ? "long" : "tap";
	}
	/**
	* What a tap or a long-press does (PLAN.md "Mobile": tap selects, tap on the selected cell edits,
	* long-press opens the context menu).
	*
	* @param {'tap'|'long'}                                  kind
	* @param {{kind: string, row?: number, col?: number}} hit  The grid's hit test of the press.
	* @param {object}  at
	* @param {{row: number, col: number}} at.active      The active cell before this touch.
	* @param {boolean} at.collapsed   The selection is one cell.
	* @param {boolean} at.inSelection The press was inside the selection.
	* @param {boolean} at.noEdit      The press can't edit: the cell button, a checkbox's box (their own release
	*                                 acts) or the result column.
	* @returns {'select'|'edit'|'menu'|'select-menu'} `menu` keeps the selection (like a right-click inside it).
	*/
	function tapAction(kind, hit, at) {
		if ("long" === kind) return at.inSelection ? "menu" : "select-menu";
		return "cell" === hit.kind && hit.row === at.active.row && hit.col === at.active.col && at.collapsed && !at.noEdit ? "edit" : "select";
	}
	/**
	* @param {number} scrollTop Scrolled distance, px.
	* @param {number} viewport  Visible height, px.
	* @param {number} pitch     One item's height, px.
	* @returns {{start: number, end: number}} Item indexes, `end` exclusive (may pass the list's length).
	*/
	function sliceWindow(scrollTop, viewport, pitch) {
		const first = Math.floor(scrollTop / pitch);
		const visible = Math.ceil(viewport / pitch);
		const start = Math.max(0, Math.floor((first - 10) / 10) * 10);
		return {
			start,
			end: start + visible + 30
		};
	}
	// ../../anwp-sheet/src/core/totals.js
	/**
	* The totals row (FL plan D26, step 7.3): one read-only line under a fixed-row grid, worked out from the rows.
	*
	* Pure module - no DOM. Per column `total: 'sum' | 'avg' | 'none'` (default `'sum'`) and `digits` (default 0).
	* Only `number` columns total: every other type is `'none'` (a summed duration means nothing). Empty cells are
	* left out of both kinds, so an average counts the rows with a value; a cell that isn't a number is left out
	* too and listed in `bad`, so the grid can say which one.
	*/
	var TOTAL_KINDS = [
		"sum",
		"avg",
		"none"
	];
	var CANONICAL = /^[-+]?(\d+(\.\d*)?|\.\d+)([eE][-+]?\d+)?$/;
	/**
	* @param {object} column
	* @returns {'sum'|'avg'|'none'}
	*/
	function totalKind(column) {
		if (!column || "number" !== column.type) return "none";
		return TOTAL_KINDS.includes(column.total) ? column.total : "sum";
	}
	/**
	* `x` rounded to `digits` places, as text (`toFixed` alone rounds 1.005 down and keeps float noise).
	*
	* @param {number} x
	* @param {number} digits
	* @returns {string}
	*/
	function formatTotal(x, digits) {
		const d = Math.max(0, Math.min(10, Math.floor(Number(digits) || 0)));
		const unit = Math.pow(10, d);
		const out = (Math.round(Number((x * unit).toPrecision(15))) / unit).toFixed(d);
		return Number(out) === 0 ? out.replace(/^-/, "") : out;
	}
	/**
	* @param {object[]} rows    Data rows (each with `_rid`).
	* @param {object[]} columns The view columns, in order.
	* @returns {{kind: 'sum'|'avg'|'none', value: string, count: number, bad: {rid: string, text: string}[]}[]}
	*          One entry per column: `value` '' when the column has no total or no number to total; `count` = the
	*          numbers it used.
	*/
	function computeTotals(rows, columns) {
		return columns.map((column) => {
			const kind = totalKind(column);
			const out = {
				kind,
				value: "",
				count: 0,
				bad: []
			};
			if ("none" === kind) return out;
			let sum = 0;
			for (const row of rows) {
				const raw = row?.[column.name];
				if ("" === cellText$2(raw).trim()) continue;
				const text = cellText$2(parseInput(column, raw, row).value).trim();
				if (!CANONICAL.test(text)) {
					out.bad.push({
						rid: row._rid,
						text: cellText$2(raw)
					});
					continue;
				}
				sum += Number(text);
				out.count++;
			}
			if (out.count) out.value = formatTotal("avg" === kind ? sum / out.count : sum, column.digits);
			return out;
		});
	}
	// ../../anwp-sheet/src/core/history.js
	/**
	* Undo / redo: one entry per user action, applied as patches - never a snapshot of the grid.
	*
	* Pure module - no DOM, no Vue. Rules: PLAN.md "Keyboard map" (paste, clear, fill = one step), A3 (whole
	* paste = one undo command), A5 (each edit is a command with an inverse - the Slick shape).
	*
	* An **entry** is one user action: `{ steps: Step[], selection?: {before, after} }`. A paste that adds rows
	* is one entry with an `insertRows` step followed by a `cells` step, so one Ctrl+Z removes both.
	*
	* A **step** is one of:
	* - `{ type: 'cells', changes: [{ rid, col, before, after }] }` - cell values by row id and column name.
	* - `{ type: 'insertRows', items: [{ index, row }] }` - rows (with their `_rid`) inserted at view
	*   indices, ascending; each index is the row's position once the earlier items are in.
	* - `{ type: 'deleteRows', items: [{ index, row }] }` - the same shape: the removed rows and the indices
	*   they had, ascending, so undo puts each one back where it was.
	* - `{ type: 'moveRows', rids, from, to }` - a block of adjacent rows (ids in order) whose first row moves from
	*   index `from` to index `to` (its index once the move is done); undo swaps the two (G7, `moveStep()`).
	*
	* Row results (`setRowState`) are not data and never enter the history (PLAN "Row result").
	*
	* Rows are treated as immutable: `applyEntry` copies a row before writing to it, and the row objects held
	* by `insertRows` / `deleteRows` steps are shared with the grid - the store must never mutate a row in place.
	*/
	/**
	* @param {{limit?: number}} [opts] `limit` = entries kept for undo (oldest dropped first).
	* @returns {{past: object[], future: object[], limit: number}}
	*/
	function createHistory({ limit = 100 } = {}) {
		return {
			past: [],
			future: [],
			limit
		};
	}
	/**
	* Drop cell changes that change nothing and steps left empty.
	*
	* @param {object} entry
	* @returns {object|null} The cleaned entry, or null when nothing is left to undo.
	*/
	function clean(entry) {
		const steps = [];
		for (const step of entry.steps || []) if ("cells" === step.type) {
			const changes = step.changes.filter((c) => !Object.is(c.before, c.after));
			if (changes.length) steps.push({
				type: "cells",
				changes
			});
		} else if ("moveRows" === step.type) {
			if (step.rids?.length && step.from !== step.to) steps.push(step);
		} else if (step.items && step.items.length) steps.push(step);
		return steps.length ? {
			...entry,
			steps
		} : null;
	}
	/**
	* Record a user action. A new action clears the redo stack.
	*
	* @param {object} history
	* @param {object} entry
	* @returns {object} New history (the same object when the entry changes nothing).
	*/
	function record(history, entry) {
		const cleaned = clean(entry);
		if (!cleaned) return history;
		const past = [...history.past, cleaned];
		if (past.length > history.limit) past.splice(0, past.length - history.limit);
		return {
			...history,
			past,
			future: []
		};
	}
	/**
	* The entry that reverses another: steps reversed and each one inverted, selections swapped.
	*
	* @param {object} entry
	* @returns {object}
	*/
	function invert(entry) {
		const inverted = { steps: entry.steps.slice().reverse().map((step) => {
			if ("cells" === step.type) return {
				type: "cells",
				changes: step.changes.slice().reverse().map((c) => ({
					rid: c.rid,
					col: c.col,
					before: c.after,
					after: c.before
				}))
			};
			if ("moveRows" === step.type) return {
				type: "moveRows",
				rids: step.rids,
				from: step.to,
				to: step.from
			};
			return {
				type: "insertRows" === step.type ? "deleteRows" : "insertRows",
				items: step.items
			};
		}) };
		if (entry.selection) inverted.selection = {
			before: entry.selection.after,
			after: entry.selection.before
		};
		return inverted;
	}
	/**
	* @param {object} history
	* @returns {boolean}
	*/
	function canUndo(history) {
		return history.past.length > 0;
	}
	/**
	* @param {object} history
	* @returns {boolean}
	*/
	function canRedo(history) {
		return history.future.length > 0;
	}
	/**
	* Step back. The caller applies `entry` (already inverted) and restores `entry.selection.after`.
	*
	* @param {object} history
	* @returns {null|{history: object, entry: object}}
	*/
	function undo(history) {
		if (!canUndo(history)) return null;
		const done = history.past[history.past.length - 1];
		return {
			history: {
				...history,
				past: history.past.slice(0, -1),
				future: [...history.future, done]
			},
			entry: invert(done)
		};
	}
	/**
	* Step forward again. The caller applies `entry` and restores `entry.selection.after`.
	*
	* @param {object} history
	* @returns {null|{history: object, entry: object}}
	*/
	function redo(history) {
		if (!canRedo(history)) return null;
		const done = history.future[history.future.length - 1];
		return {
			history: {
				...history,
				past: [...history.past, done],
				future: history.future.slice(0, -1)
			},
			entry: done
		};
	}
	/**
	* Apply an entry to a row array. Returns a new array; changed rows are new objects, untouched rows are
	* the same objects (cheap for a `shallowRef` store). Cell changes find their row by `_rid`, so they land
	* on the right row whatever moved since.
	*
	* @param {object[]} rows  Rows with a `_rid`.
	* @param {object}   entry
	* @returns {object[]}
	*/
	function applyEntry(rows, entry) {
		let out = rows.slice();
		for (const step of entry.steps) if ("cells" === step.type) out = applyCells(out, step.changes);
		else if ("insertRows" === step.type) for (const item of step.items) out.splice(item.index, 0, item.row);
		else if ("deleteRows" === step.type) {
			const gone = new Set(step.items.map((item) => item.row._rid));
			out = out.filter((row) => !gone.has(row._rid));
		} else if ("moveRows" === step.type) out = applyMove(out, step);
		return out;
	}
	/**
	* A `moveRows` step: the block's rows (found by id, kept in their order) come out and go back in at `to`.
	*
	* @param {object[]} rows
	* @param {object}   step
	* @returns {object[]}
	*/
	function applyMove(rows, step) {
		const ids = new Set(step.rids);
		const block = rows.filter((row) => ids.has(row._rid));
		const rest = rows.filter((row) => !ids.has(row._rid));
		rest.splice(Math.min(Math.max(0, step.to), rest.length), 0, ...block);
		return rest;
	}
	/**
	* The step that moves rows `top`..`bottom` so the first of them lands at index `to` (G7: Alt+Shift+arrows, the
	* menu, a row-number drag). `to` is clamped to the rows; null when nothing would move.
	*
	* @param {object[]} rows   Rows with a `_rid`.
	* @param {number}   top    First row of the block.
	* @param {number}   bottom Last row of the block (inclusive).
	* @param {number}   to     The block's first index after the move.
	* @returns {object|null} A `moveRows` step.
	*/
	function moveStep(rows, top, bottom, to) {
		const count = bottom - top + 1;
		if (top < 0 || count < 1 || bottom >= rows.length) return null;
		const at = Math.min(Math.max(0, to), rows.length - count);
		if (at === top) return null;
		return {
			type: "moveRows",
			rids: rows.slice(top, bottom + 1).map((row) => row._rid),
			from: top,
			to: at
		};
	}
	function applyCells(rows, changes) {
		const index = new Map(rows.map((row, i) => [row._rid, i]));
		const fresh = /* @__PURE__ */ new Set();
		for (const c of changes) {
			const i = index.get(c.rid);
			if (void 0 === i) continue;
			if (!fresh.has(i)) {
				rows[i] = { ...rows[i] };
				fresh.add(i);
			}
			rows[i][c.col] = c.after;
		}
		return rows;
	}
	/**
	* G10 (D45): the cell writes a consumer's `derive( changes, rows )` hook makes from an action, as one more `cells`
	* step for the same entry - so one Ctrl+Z undoes the edit and what it filled (SW: Club Home fills Venue).
	*
	* `derive` gets the action's real cell changes (`{ rid, col, before, after }`, no-ops left out) and the rows as
	* they will be once the action is applied (rows the action inserts included), and returns writes
	* `[ { rid, col, value } ]`. A value is stored as is, never parsed (like fill down). Writes are dropped when the row
	* is gone, the cell is one the action itself wrote (the user's value wins), `writable( row, col )` says no (read-only
	* or unknown columns), or nothing would change. Derived writes never reach `derive` again (no loops).
	*
	* @param {object[]} rows     Rows before the action.
	* @param {object[]} steps    The action's steps.
	* @param {function} derive   `( changes, rows ) => writes`.
	* @param {function} [writable] `( row, col ) => boolean`.
	* @returns {object|null} A `cells` step, or null when nothing is derived.
	*/
	function deriveStep(rows, steps, derive, writable = () => true) {
		const changes = steps.flatMap((step) => "cells" === step.type ? step.changes : []).filter((c) => !Object.is(c.before, c.after)).map((c) => ({
			rid: c.rid,
			col: c.col,
			before: c.before,
			after: c.after
		}));
		if (!changes.length) return null;
		const next = applyEntry(rows, { steps });
		const byRid = new Map(next.map((row) => [row._rid, row]));
		const taken = new Set(changes.map((c) => `${c.rid}\n${c.col}`));
		const out = [];
		for (const w of derive(changes, next) || []) {
			const row = w && byRid.get(w.rid);
			const key = row && `${w.rid}\n${w.col}`;
			const value = w?.value ?? "";
			if (!row || taken.has(key) || !writable(row, w.col) || Object.is(row[w.col] ?? "", value)) continue;
			taken.add(key);
			out.push({
				rid: w.rid,
				col: w.col,
				before: row[w.col],
				after: value
			});
		}
		return out.length ? {
			type: "cells",
			changes: out
		} : null;
	}
	// ../../anwp-sheet/src/vue/rowStore.js
	/**
	* The row store (A6): the full row array is plain and non-reactive; Vue sees only counters and maps.
	*
	* - `rows` - a plain array of plain row objects, never wrapped in a proxy (2,000 x 15 rows stay cheap).
	*   Every change swaps in a new array (history.js `applyEntry`) and bumps `version`; the component reads
	*   `version.value` wherever it reads rows, so it re-renders the visible slice only.
	* - `cellStates` - `rid:col` -> flag, and `rowStates` - `rid` -> row result: both `shallowRef`s holding a
	*   Map that is replaced, never mutated (vxe's validator map).
	* - Undo / redo go through history.js; flags are re-derived from the stored values after every change
	*   (`checkValue`), so undo brings a flag back with the value it belongs to. A change re-checks the changed
	*   cells plus the row's `required` / `validate` columns (they read the whole row); a flag set from outside
	*   (`setCellState`, server validation) stays until its own cell changes.
	*
	* Plain factory, not a component: `test/rowStore.test.js` drives it under `node --test`.
	*/
	/**
	* @param {{getColumns?: function, getContext?: function, historyLimit?: number}} [opts] `getColumns()`
	*        returns the column schemas (all columns, hidden ones too), for flags; `getContext()` the parse
	*        context (`{dateOrder}`).
	* @returns {object} The store.
	*/
	function createRowStore({ getColumns = () => [], getContext = () => ({}), historyLimit = 100 } = {}) {
		const getColumn = (name) => getColumns().find((column) => column.name === name) || null;
		const context = () => ({
			...getContext(),
			names: getColumns().map((column) => column.name)
		});
		let rows = [];
		let history = createHistory({ limit: historyLimit });
		let index = null;
		let filled = null;
		const version = /* @__PURE__ */ shallowRef(0);
		const cellStates = /* @__PURE__ */ shallowRef(/* @__PURE__ */ new Map());
		const rowStates = /* @__PURE__ */ shallowRef(/* @__PURE__ */ new Map());
		function bump() {
			index = null;
			version.value++;
		}
		/**
		* Row index by id, built on demand after each change.
		*
		* @param {string} rid
		* @returns {number} -1 when missing.
		*/
		function indexOf(rid) {
			if (!index) index = new Map(rows.map((row, i) => [row._rid, i]));
			return index.has(rid) ? index.get(rid) : -1;
		}
		/**
		* Replace the rows (the consumer handed in a new array). Proxies are stripped, ids added once, the
		* grid padded to `minRows`; history starts over, states of rows that are gone are dropped.
		*
		* @param {object[]} input
		* @param {number}   [minRows=1]
		* @returns {boolean} True when the stored array differs from the input (ids or padding added) - the
		*          component then hands it back through `update:rows`.
		*/
		function load(input, minRows = 1) {
			const raw = (/* @__PURE__ */ toRaw(input) || []).map((row) => /* @__PURE__ */ toRaw(row));
			const fixed = withRids(raw);
			rows = padRows(fixed.rows, Math.max(0, minRows));
			history = createHistory({ limit: history.limit });
			cellStates.value = deriveFlags(/* @__PURE__ */ new Map());
			rowStates.value = pruneStates(rowStates.value, new Set(rows.map((row) => row._rid)));
			bump();
			return fixed.changed || rows.length !== raw.length;
		}
		/**
		* Add rows after the last one (a server window: the next page of a long list). Unlike `load()` the history,
		* the other rows' flags (outside ones too) and the row results stay; only the new rows' flags are derived.
		* An id already in the grid is replaced (two rows with one id would share a result). Nothing enters the
		* history: undo never removes a loaded page, and the earlier entries' row indexes stay valid because the
		* rows go after every one of them.
		*
		* @param {object[]} input
		* @returns {number} Rows added.
		*/
		function append(input) {
			const raw = (/* @__PURE__ */ toRaw(input) || []).map((row) => /* @__PURE__ */ toRaw(row));
			if (!raw.length) return 0;
			const taken = new Set(rows.map((row) => row._rid));
			const added = withRids(raw).rows.map((row) => taken.has(row._rid) ? {
				...row,
				_rid: nextRid()
			} : row);
			const flags = new Map(cellStates.value);
			for (const [key, flag] of deriveFlags(/* @__PURE__ */ new Map(), added)) flags.set(key, flag);
			rows = rows.concat(added);
			cellStates.value = flags;
			bump();
			return added.length;
		}
		/**
		* Change values of rows already in the grid, by id (the consumer's own data arrived, e.g. AI suggestions for
		* the rows shown). Each input `{_rid, ...values}` is merged into its row; ids not in the grid are ignored.
		* Not a user action: nothing enters the history, the rows keep their places. The updated cells' own flags
		* are derived again; outside flags and row results stay.
		*
		* @param {object[]} input
		* @returns {number} Rows updated.
		*/
		function update(input) {
			const patches = /* @__PURE__ */ new Map();
			for (const row of /* @__PURE__ */ toRaw(input) || []) {
				const raw = /* @__PURE__ */ toRaw(row);
				if (raw && null != raw._rid) patches.set(raw._rid, raw);
			}
			const changed = [];
			rows = rows.map((row) => {
				const patch = patches.get(row._rid);
				if (!patch) return row;
				const next = {
					...row,
					...patch,
					_rid: row._rid
				};
				changed.push(next);
				return next;
			});
			if (!changed.length) return 0;
			const flags = new Map(cellStates.value);
			for (const row of changed) for (const column of getColumns()) {
				const key = cellKey(row._rid, column.name);
				if (!flags.get(key)?.outside) flags.delete(key);
			}
			for (const [key, flag] of deriveFlags(flags, changed)) flags.set(key, flag);
			cellStates.value = flags;
			bump();
			return changed.length;
		}
		/**
		* Every row's flags from its stored values (or only `list`'s); outside flags in `keep` stay.
		*
		* @param {Map<string, object>} keep
		* @param {object[]}            [list] The rows to check; default all.
		* @returns {Map<string, object>}
		*/
		function deriveFlags(keep, list = rows) {
			const columns = getColumns();
			const ctx = context();
			const flags = /* @__PURE__ */ new Map();
			for (const row of list) for (const column of columns) {
				const key = cellKey(row._rid, column.name);
				const flag = keep.get(key)?.outside ? keep.get(key) : checkValue(column, row[column.name], row, ctx);
				if (flag) flags.set(key, flag);
			}
			return flags;
		}
		function prune() {
			const alive = new Set(rows.map((row) => row._rid));
			cellStates.value = pruneStates(cellStates.value, alive);
			rowStates.value = pruneStates(rowStates.value, alive);
		}
		/**
		* Apply an entry (a new action, or an undo / redo one) to the rows and the state maps.
		*
		* @param {object} entry
		*/
		function apply(entry) {
			rows = applyEntry(rows, entry);
			index = null;
			const flags = [];
			const touched = /* @__PURE__ */ new Set();
			const changed = /* @__PURE__ */ new Set();
			const ctx = context();
			let rowsMoved = false;
			for (const step of entry.steps) {
				if ("cells" !== step.type) {
					rowsMoved = true;
					continue;
				}
				for (const change of step.changes) {
					const column = getColumn(change.col);
					touched.add(change.rid);
					changed.add(cellKey(change.rid, change.col));
					if (column) flags.push({
						rid: change.rid,
						col: change.col,
						state: checkValue(column, change.after, rows[indexOf(change.rid)], ctx)
					});
				}
			}
			const rules = getColumns().filter(isRowRule);
			for (const rid of touched) {
				const row = rows[indexOf(rid)];
				for (const column of rules) {
					const key = cellKey(rid, column.name);
					if (row && !changed.has(key) && !cellStates.value.get(key)?.outside) flags.push({
						rid,
						col: column.name,
						state: checkValue(column, row[column.name], row, ctx)
					});
				}
			}
			cellStates.value = setCellStates(cellStates.value, flags);
			rowStates.value = markStale(rowStates.value, touched);
			if (rowsMoved) prune();
			bump();
		}
		return {
			version,
			cellStates,
			rowStates,
			/** The current rows - plain objects. Read `version.value` first inside a render or computed. */
			get rows() {
				return rows;
			},
			indexOf,
			load,
			append,
			update,
			/**
			* The rows with data, for the row form's cards (T7): `{row, index}` in row order. Kept until the rows or
			* the column list change (hidden columns count, as in `isBlankRow` everywhere else).
			*
			* @returns {{row: object, index: number}[]}
			*/
			nonBlank() {
				const columns = getColumns();
				if (!filled || filled.rows !== rows || filled.columns !== columns) {
					const names = columns.map((column) => column.name);
					filled = {
						rows,
						columns,
						list: []
					};
					rows.forEach((row, i) => isBlankRow(row, names) || filled.list.push({
						row,
						index: i
					}));
				}
				return filled.list;
			},
			/**
			* A row's red cells (any column, outside flags too) - the card's "N problems", the count `importRows` blocks on.
			*
			* @param {string} rid
			* @returns {number}
			*/
			problems(rid) {
				return getColumns().filter((column) => "error" === cellStates.value.get(cellKey(rid, column.name))?.level).length;
			},
			/** Re-derive every flag from the stored values (the columns or the parse context changed); outside flags stay. */
			recheck() {
				cellStates.value = deriveFlags(cellStates.value);
			},
			/**
			* Record a user action and apply it.
			*
			* @param {object} entry History entry (`{ steps, selection? }`).
			* @returns {object|null} The entry as recorded (no-op changes dropped), or null when it changes nothing.
			*/
			commit(entry) {
				const next = record(history, entry);
				if (next === history) return null;
				history = next;
				const recorded = history.past[history.past.length - 1];
				apply(recorded);
				return recorded;
			},
			/** @returns {object|null} The applied (inverted) entry, or null with nothing to undo. */
			undo() {
				const out = undo(history);
				if (!out) return null;
				history = out.history;
				apply(out.entry);
				return out.entry;
			},
			/** @returns {object|null} The applied entry, or null with nothing to redo. */
			redo() {
				const out = redo(history);
				if (!out) return null;
				history = out.history;
				apply(out.entry);
				return out.entry;
			},
			canUndo: () => canUndo(history),
			canRedo: () => canRedo(history),
			/**
			* Row result (PLAN "Row result"): data only, by row id. Never enters the history.
			*
			* @param {string}      rid
			* @param {object|null} result `{state, message, links, details}`; null removes it.
			* @returns {boolean} False for an unknown row or state.
			*/
			setRowState(rid, result) {
				if (-1 === indexOf(rid)) return false;
				const state = null === result ? null : normalizeRowState(result);
				if (null !== result && !state) return false;
				const map = new Map(rowStates.value);
				if (state) map.set(rid, state);
				else map.delete(rid);
				rowStates.value = map;
				return true;
			},
			/**
			* Split the rows for an import (PLAN "Red / amber at import", D13): non-blank rows with no red cell are
			* sent; every other non-blank row is blocked and gets an `error` result that lists its red cells, each
			* with "Go to cell". Amber cells are sent - the server decides those. Outside flags count. A blocked
			* result from an earlier call goes when its row is sent (or blank) now; it never goes stale on an edit,
			* since nothing of the row was imported.
			*
			* @param {object}   [opts]
			* @param {function} [opts.message] `( count ) => string` - the result cell's text ("Fix 2 cells").
			* @param {string}   [opts.note]    The popover's line above the list.
			* @param {function} [opts.text]    `( row, column, flag ) => string` - one detail's words.
			* @returns {{send: object[], blocked: string[]}} Rows to send (plain objects with `_rid`), blocked row ids.
			*/
			importRows({ message = (count) => String(count), note = "", text = (row, column, flag) => flag.message || flag.code } = {}) {
				const columns = getColumns();
				const names = columns.map((column) => column.name);
				const map = new Map(rowStates.value);
				const send = [];
				const blocked = [];
				for (const row of rows) {
					const blank = isBlankRow(row, names);
					const red = blank ? [] : columns.filter((column) => "error" === cellStates.value.get(cellKey(row._rid, column.name))?.level);
					if (red.length) {
						blocked.push(row._rid);
						map.set(row._rid, {
							...normalizeRowState({
								state: "error",
								message: message(red.length),
								note,
								details: red.map((column) => ({
									text: text(row, column, cellStates.value.get(cellKey(row._rid, column.name))),
									column: column.name
								}))
							}),
							blocked: true
						});
						continue;
					}
					if (map.get(row._rid)?.blocked) map.delete(row._rid);
					if (!blank) send.push(row);
				}
				rowStates.value = map;
				return {
					send,
					blocked
				};
			},
			/**
			* A cell flag set from outside (server validation): `{level: 'error'|'warn', message}`. It stays until
			* the cell's own value changes; null removes it (the cell's own check takes over again).
			*
			* @param {string}      rid
			* @param {string}      col
			* @param {object|null} state
			*/
			setCellState(rid, col, state) {
				const row = rows[indexOf(rid)];
				const column = getColumn(col);
				const own = row && column ? checkValue(column, row[col], row, context()) : null;
				cellStates.value = setCellStates(cellStates.value, [{
					rid,
					col,
					state: state ? {
						...state,
						outside: true
					} : own
				}]);
			}
		};
	}
	// ../../anwp-sheet/src/vue/strings.js
	/**
	* English fallbacks for every string the grid shows or announces.
	*
	* Consumers pass their translated set through the `strings` prop (FL / SL translate in their own text
	* domains - nothing here is a `__()` call). Nested groups (`states`, `help`, `keys`, `flags`, `menu`) merge one
	* level deep, so a consumer may override a single entry.
	*
	* A value may be a function instead of a string, for plurals: `rowsDeleted: ( vars ) => _n( ... )`.
	* Strings use `{name}` placeholders.
	*/
	var DEFAULT_STRINGS = {
		gridLabel: "Spreadsheet",
		corner: "#",
		result: "Import result",
		notImported: "Not imported",
		queued: "Queued",
		states: {
			pending: "Not imported",
			processing: "Importing",
			created: "Created",
			updated: "Updated",
			skipped: "Skipped",
			error: "Error",
			stale: "Edited"
		},
		flags: {
			notNumber: "{column} must be a number.",
			notCheckbox: "{column} must be yes or no.",
			notDate: "{column} must be a real date: YYYY-MM-DD.",
			ambiguousDate: "{value} could be {first} or {second}. Choose the order in “Dates in my data”.",
			notTime: "{column} must be a time: HH:MM.",
			notDuration: "{column} must be minutes and seconds: MM:SS.",
			required: "{column} is required.",
			belowMin: "{column} must be {min} or more.",
			aboveMax: "{column} must be {max} or less.",
			notInList: "Not in the {column} list. Kept as typed.",
			notInListStrict: "Not in the {column} list. Pick one from the list.",
			ambiguousLabel: "More than one {column} is called “{value}”. Pick one from the list."
		},
		listCount: "{count} of {total}",
		listHint: "Enter picks · Esc cancels",
		keepHint: "Enter keeps it · Esc cancels",
		noMatch: "No {column} matches “{value}”.",
		keep: "Keep “{value}”",
		keepNote: "The cell stays flagged until it matches the list.",
		prevMonth: "Previous month",
		nextMonth: "Next month",
		clear: "Clear",
		typeDate: "Or type YYYY-MM-DD",
		typeDateTime: "Or type YYYY-MM-DD HH:MM",
		hour: "Hour",
		minute: "Min",
		readOnly: "Read-only cell",
		pasted: "Pasted {cells} cells",
		pasteSkipped: "{count} read-only cells skipped",
		pasteClipped: "{count} columns did not fit",
		pasteRowsCut: "{count} rows did not fit",
		totalLabel: "Total",
		totalAvgTag: "avg",
		totalSum: "Sum of the column. Shown here only, never saved.",
		totalAvg: ({ count }) => 1 === count ? "Average of the 1 row with a value. Empty cells are left out. Shown here only, never saved." : `Average of the ${count} rows with a value. Empty cells are left out. Shown here only, never saved.`,
		totalNone: "No total for this column.",
		totalBadSum: ({ row, value, more }) => more ? `${row}: “${value}” and ${more} more ${1 === more ? "cell" : "cells"} are not numbers, so they are left out of the sum.` : `${row}: “${value}” is not a number, so it is left out of the sum.`,
		totalBadAvg: ({ row, value, more }) => more ? `${row}: “${value}” and ${more} more ${1 === more ? "cell" : "cells"} are not numbers, so they are left out of the average.` : `${row}: “${value}” is not a number, so it is left out of the average.`,
		rowName: "Row {row}",
		rowsAdded: "{count} rows added",
		rowsInserted: "{count} rows inserted",
		rowsDeleted: "{count} rows deleted",
		rowsKept: ({ count, kept }) => `${count} ${1 === count ? "row" : "rows"} deleted, ${kept} kept`,
		deleteBlocked: ({ count }) => 1 === count ? "This row can’t be deleted." : "These rows can’t be deleted.",
		rowsMoved: ({ count, row, last }) => 1 === count ? `Row moved to ${row}` : `${count} rows moved to ${row}-${last}`,
		cleared: "Cleared {cells} cells",
		checked: "Checked",
		staged: "Not saved yet",
		unchecked: "Not checked",
		checkedCells: "Checked {cells} cells",
		uncheckedCells: "Unchecked {cells} cells",
		undone: "Undone",
		redone: "Redone",
		leaveHint: "Press Tab to leave the grid",
		pasteBlocked: "The browser blocked the clipboard. Press {keys} to paste.",
		menuLabel: "Row actions",
		menu: {
			cut: "Cut",
			copy: "Copy",
			paste: "Paste",
			insertAbove: ({ count }) => 1 === count ? "Insert row above" : `Insert ${count} rows above`,
			insertBelow: ({ count }) => 1 === count ? "Insert row below" : `Insert ${count} rows below`,
			deleteRows: ({ count }) => 1 === count ? "Delete row" : `Delete ${count} rows`,
			clearRows: ({ count }) => 1 === count ? "Clear row" : `Clear ${count} rows`,
			moveUp: ({ count }) => 1 === count ? "Move row up" : `Move ${count} rows up`,
			moveDown: ({ count }) => 1 === count ? "Move row down" : `Move ${count} rows down`,
			clearCells: "Clear cells"
		},
		resultTitle: "Row {row}",
		resultLabel: "Row {row} import result",
		close: "Close",
		goToCell: "Go to cell",
		fixCells: ({ count }) => 1 === count ? "Fix 1 cell" : `Fix ${count} cells`,
		blockedNote: "Not imported. Fix these cells and import again.",
		pasteRows: "Paste",
		addRow: "Add Row",
		cardsHint: ({ count }) => 0 === count ? "No rows yet" : 1 === count ? "1 row · tap it to edit it" : `${count} rows · tap a row to edit it`,
		cardsLabel: "Rows",
		problems: ({ count }) => 1 === count ? "1 problem" : `${count} problems`,
		formTitle: "Row {row} of {count}",
		previous: "Previous",
		next: "Next",
		done: "Done",
		pasteTitle: "Paste Rows",
		pasteIntro: "Paste rows copied from a spreadsheet. Columns in this order:",
		pasteBox: "Rows to paste",
		pasteRowCount: ({ count }) => 1 === count ? "1 row" : `${count} rows`,
		pasteSummary: "{rows}, {used} of {total} columns.",
		pasteAfter: ({ count, row }) => {
			if (0 === row) return 1 === count ? "It goes in row 1." : "They start at row 1.";
			return 1 === count ? `It goes after row ${row}.` : `They go after row ${row}.`;
		},
		pasteExtra: ({ count }) => 1 === count ? "1 extra column is left out." : `${count} extra columns are left out.`,
		pasteAdd: ({ count }) => 0 === count ? "Add Rows" : 1 === count ? "Add 1 Row" : `Add ${count} Rows`,
		cancel: "Cancel",
		notInListOption: "{value} (not in list)",
		help: {
			move: "Move",
			extend: "Select a range",
			edge: "Jump to the edge of the data",
			edit: "Edit the cell",
			type: "Replace the value",
			tab: "Next / previous cell",
			cancel: "Cancel editing",
			leave: "Leave the grid",
			clipboard: "Copy / paste",
			undo: "Undo / redo",
			fillDown: "Fill down",
			picker: "Open the list or calendar",
			rows: "Insert / delete rows",
			moveRows: "Move rows up / down",
			clear: "Clear the selection",
			menu: "Row actions"
		},
		keys: {
			Ctrl: "Ctrl",
			Cmd: "Cmd",
			Alt: "Alt",
			Option: "Option",
			Shift: "Shift",
			Arrows: "arrows",
			Type: "Type",
			Enter: "Enter",
			Tab: "Tab",
			Escape: "Esc",
			then: "then",
			Delete: "Delete",
			RightClick: "Right-click",
			ArrowUp: "↑",
			ArrowDown: "↓",
			ArrowLeft: "←",
			ArrowRight: "→"
		}
	};
	var GROUPS = [
		"states",
		"flags",
		"help",
		"keys",
		"menu"
	];
	/**
	* @param {object} [custom] The consumer's strings.
	* @returns {object} Defaults with the consumer's entries on top.
	*/
	function mergeStrings(custom) {
		const out = {
			...DEFAULT_STRINGS,
			...custom || {}
		};
		for (const group of GROUPS) out[group] = {
			...DEFAULT_STRINGS[group],
			...custom?.[group] || {}
		};
		return out;
	}
	/**
	* Fill a string's `{name}` placeholders, or call it when it is a function.
	*
	* @param {string|function} text
	* @param {object}          [vars]
	* @returns {string}
	*/
	function format(text, vars = {}) {
		if ("function" === typeof text) return String(text(vars));
		return String(text ?? "").replace(/\{(\w+)\}/g, (match, name) => name in vars ? String(vars[name]) : match);
	}
	/**
	* The label of one key token (see keymap.js `HELP`): Mod = Ctrl, or Cmd on macOS; Alt = Option on macOS.
	*
	* @param {string}  key  Token.
	* @param {object}  keys The merged `keys` strings.
	* @param {boolean} mac
	* @returns {string}
	*/
	function keyLabel(key, keys, mac) {
		if ("Mod" === key) return mac ? keys.Cmd : keys.Ctrl;
		if ("Alt" === key && mac) return keys.Option;
		return keys[key] ?? key;
	}
	// ../../anwp-sheet/src/vue/AnwpSheetMenu.vue
	var _hoisted_1$16 = ["aria-label"];
	var _hoisted_2$15 = {
		key: 0,
		class: "anwp-sheet__sep",
		role: "separator"
	};
	var _hoisted_3$14 = [
		"aria-disabled",
		"data-id",
		"onClick"
	];
	var _hoisted_4$14 = {
		key: 0,
		class: "anwp-sheet__kbd"
	};
	var _sfc_main$16 = {
		__name: "AnwpSheetMenu",
		props: {
			/** `{ id, label, shortcut?, disabled?, explain? }` or `{ sep: true }`; `explain` = disabled, but picking it still selects (the grid says why). */
			items: {
				type: Array,
				default: () => []
			},
			label: {
				type: String,
				default: ""
			},
			dir: {
				type: String,
				default: "ltr"
			}
		},
		emits: ["select", "closed"],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* The grid's context menu (board "Context menu"): a Popover API popover (`auto` = the browser closes it on
			* an outside click or Esc, no document listener needed) with WAI-ARIA menu semantics - roving focus over
			* the items, Up / Down / Home / End, Enter / Space through the native button, Esc and Tab close it.
			*
			* The grid owns what the items do (`select`) and where focus goes once it closes (`closed`).
			*/
			const props = __props;
			const emit = __emit;
			const el = /* @__PURE__ */ ref(null);
			/** Every item: a disabled one still takes focus, it just doesn't act (WAI-ARIA APG menu pattern). */
			function menuItems() {
				return [...el.value.querySelectorAll("[role=menuitem]")];
			}
			function isOpen() {
				return !!el.value?.matches(":popover-open");
			}
			/**
			* Show the menu at an anchor (a viewport box, or a point for a right-click).
			*
			* @param {{top: number, bottom: number, left: number, right: number}} anchor
			* @param {{focusFirst?: boolean}} [opts] Keyboard opening focuses the first item; a right-click the menu.
			*/
			function open(anchor, { focusFirst = false } = {}) {
				const pop = el.value;
				if (!isOpen()) pop.showPopover();
				const box = pop.getBoundingClientRect();
				const pos = place(anchor, {
					width: box.width,
					height: box.height
				}, {
					width: document.documentElement.clientWidth,
					height: document.documentElement.clientHeight
				}, {
					rtl: "rtl" === props.dir,
					gap: 0
				});
				pop.style.left = pos.left + "px";
				pop.style.top = pos.top + "px";
				(focusFirst ? menuItems()[0] || pop : pop).focus({ preventScroll: true });
			}
			function close() {
				if (isOpen()) el.value.hidePopover();
			}
			function pick(item) {
				if (item.disabled && !item.explain) return;
				close();
				emit("select", item.id);
			}
			function hover(e) {
				if ("true" !== e.currentTarget.getAttribute("aria-disabled") && document.activeElement !== e.currentTarget) e.currentTarget.focus({ preventScroll: true });
			}
			function onKeydown(e) {
				const list = menuItems();
				const at = list.indexOf(document.activeElement);
				let next = null;
				switch (e.key) {
					case "ArrowDown":
						next = list[(at + 1) % list.length];
						break;
					case "ArrowUp":
						next = list[at <= 0 ? list.length - 1 : at - 1];
						break;
					case "Home":
						next = list[0];
						break;
					case "End":
						next = list[list.length - 1];
						break;
					case "Enter":
					case " ": {
						e.preventDefault();
						const item = props.items.find((entry) => entry.id === document.activeElement?.dataset?.id);
						if (item) pick(item);
						return;
					}
					case "Escape":
					case "Tab":
						e.preventDefault();
						e.stopPropagation();
						close();
						return;
					default: return;
				}
				e.preventDefault();
				next?.focus({ preventScroll: true });
			}
			function onToggle(e) {
				if ("closed" === e.newState) emit("closed");
			}
			__expose({
				open,
				close,
				isOpen
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					ref_key: "el",
					ref: el,
					class: "anwp-sheet__pop anwp-sheet__menu",
					popover: "auto",
					role: "menu",
					tabindex: "-1",
					"aria-label": __props.label,
					onKeydown,
					onToggle,
					onContextmenu: _cache[0] || (_cache[0] = withModifiers(() => {}, ["prevent"]))
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item, i) => {
					return openBlock(), createElementBlock(Fragment, { key: item.id || "sep-" + i }, [item.sep ? (openBlock(), createElementBlock("div", _hoisted_2$15)) : (openBlock(), createElementBlock("button", {
						key: 1,
						type: "button",
						class: "anwp-sheet__mi",
						role: "menuitem",
						tabindex: "-1",
						"aria-disabled": item.disabled || void 0,
						"data-id": item.id,
						onClick: ($event) => pick(item),
						onPointermove: hover
					}, [createBaseVNode("span", null, toDisplayString(item.label), 1), item.shortcut ? (openBlock(), createElementBlock("span", _hoisted_4$14, toDisplayString(item.shortcut), 1)) : createCommentVNode("", true)], 40, _hoisted_3$14))], 64);
				}), 128))], 40, _hoisted_1$16);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetResult.vue
	var _hoisted_1$15 = ["aria-label"];
	var _hoisted_2$14 = { class: "anwp-sheet__rpop-head" };
	var _hoisted_3$13 = { class: "anwp-sheet__rpop-title" };
	var _hoisted_4$13 = ["aria-label"];
	var _hoisted_5$12 = {
		key: 0,
		class: "anwp-sheet__rpop-msg"
	};
	var _hoisted_6$11 = {
		key: 1,
		class: "anwp-sheet__rpop-list",
		role: "list"
	};
	var _hoisted_7$10 = { class: "anwp-sheet__rpop-text" };
	var _hoisted_8$10 = ["onClick"];
	var _sfc_main$15 = {
		__name: "AnwpSheetResult",
		props: {
			/** A normalised row result (rows.js `normalizeRowState`), or null. */
			result: {
				type: Object,
				default: null
			},
			/** "Row 4 · Jan Novák". */
			title: {
				type: String,
				default: ""
			},
			/** The dialog's accessible name: "Row 4 import result". */
			label: {
				type: String,
				default: ""
			},
			/** [chip modifier, dashicon] of the state. */
			chip: {
				type: Array,
				default: () => ["neutral", "minus"]
			},
			/** The grid's merged strings. */
			strings: {
				type: Object,
				required: true
			},
			dir: {
				type: String,
				default: "ltr"
			}
		},
		emits: ["goto", "closed"],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* Row result details (board "Result details", D10): the full message and every problem of one row, each
			* with a "Go to cell" button. A non-modal dialog in a Popover API popover, so rows keep their fixed height.
			* Esc or the close button closes it; so does focus leaving it and any click outside (`auto`).
			*/
			const props = __props;
			const emit = __emit;
			const el = /* @__PURE__ */ ref(null);
			function isOpen() {
				return !!el.value?.matches(":popover-open");
			}
			/**
			* Show it under the result cell, lined up with the cell's end edge (the result column is pinned there).
			*
			* @param {{top: number, bottom: number, left: number, right: number}} anchor The result cell's box.
			*/
			function open(anchor) {
				const pop = el.value;
				if (!isOpen()) pop.showPopover();
				const box = pop.getBoundingClientRect();
				const pos = place(anchor, {
					width: box.width,
					height: box.height
				}, {
					width: document.documentElement.clientWidth,
					height: document.documentElement.clientHeight
				}, {
					align: "end",
					rtl: "rtl" === props.dir
				});
				pop.style.left = pos.left + "px";
				pop.style.top = pos.top + "px";
				pop.focus({ preventScroll: true });
			}
			function close() {
				if (isOpen()) el.value.hidePopover();
			}
			function onKeydown(e) {
				if ("Escape" === e.key) {
					e.preventDefault();
					e.stopPropagation();
					close();
				}
			}
			/** Non-modal: Tab past its last button, or a click elsewhere on the page, closes it. */
			function onFocusOut(e) {
				if (!el.value.contains(e.relatedTarget)) close();
			}
			function onToggle(e) {
				if ("closed" === e.newState) emit("closed");
			}
			__expose({
				open,
				close,
				isOpen
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					ref_key: "el",
					ref: el,
					class: "anwp-sheet__pop anwp-sheet__rpop",
					popover: "auto",
					role: "dialog",
					tabindex: "-1",
					"aria-label": __props.label,
					onKeydown,
					onFocusout: onFocusOut,
					onToggle,
					onContextmenu: _cache[0] || (_cache[0] = withModifiers(() => {}, ["prevent"]))
				}, [__props.result ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					createBaseVNode("div", _hoisted_2$14, [
						createBaseVNode("span", { class: normalizeClass(["anwp-sheet__chip", "is-" + __props.chip[0]]) }, [createBaseVNode("span", {
							class: normalizeClass(["dashicons", "dashicons-" + __props.chip[1]]),
							"aria-hidden": "true"
						}, null, 2), createTextVNode(toDisplayString(__props.strings.states[__props.result.state]), 1)], 2),
						createBaseVNode("strong", _hoisted_3$13, toDisplayString(__props.title), 1),
						createBaseVNode("button", {
							type: "button",
							class: "anwp-sheet__rpop-close",
							"aria-label": __props.strings.close,
							onClick: close
						}, [..._cache[1] || (_cache[1] = [createBaseVNode("span", {
							class: "dashicons dashicons-no-alt",
							"aria-hidden": "true"
						}, null, -1)])], 8, _hoisted_4$13)
					]),
					__props.result.note || __props.result.message ? (openBlock(), createElementBlock("p", _hoisted_5$12, toDisplayString(__props.result.note || __props.result.message), 1)) : createCommentVNode("", true),
					__props.result.details.length ? (openBlock(), createElementBlock("div", _hoisted_6$11, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.result.details, (detail, i) => {
						return openBlock(), createElementBlock("div", {
							key: i,
							class: "anwp-sheet__rpop-item",
							role: "listitem"
						}, [
							createBaseVNode("span", {
								class: normalizeClass(["dashicons", "error" === __props.result.state ? "dashicons-warning is-bad" : "dashicons-info-outline"]),
								"aria-hidden": "true"
							}, null, 2),
							createBaseVNode("span", _hoisted_7$10, toDisplayString(detail.text), 1),
							detail.column ? (openBlock(), createElementBlock("button", {
								key: 0,
								type: "button",
								class: "anwp-sheet__linkbtn",
								onClick: ($event) => emit("goto", detail.column)
							}, toDisplayString(__props.strings.goToCell), 9, _hoisted_8$10)) : createCommentVNode("", true)
						]);
					}), 128))])) : createCommentVNode("", true)
				], 64)) : createCommentVNode("", true)], 40, _hoisted_1$15);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetList.vue
	var _hoisted_1$14 = {
		key: 0,
		class: "anwp-sheet__list-note"
	};
	var _hoisted_2$13 = ["id", "aria-label"];
	var _hoisted_3$12 = ["id", "aria-selected"];
	var _hoisted_4$12 = [
		"id",
		"aria-selected",
		"aria-setsize",
		"aria-posinset",
		"onClick",
		"onPointermove"
	];
	var _hoisted_5$11 = {
		class: "anwp-sheet__list-foot",
		"aria-hidden": "true"
	};
	var VIRTUAL = 200;
	var OVERSCAN = 6;
	/** Options in view before the list scrolls. */
	var VISIBLE = 8;
	var _sfc_main$14 = {
		__name: "AnwpSheetList",
		props: {
			/** Base id: the listbox's own, and the options' prefix (`aria-activedescendant`). */
			id: {
				type: String,
				required: true
			},
			/** The column title: the listbox name and the `{column}` of the strings. */
			label: {
				type: String,
				default: ""
			},
			/** `filterOptions()` output. */
			entries: {
				type: Array,
				default: () => []
			},
			/** Number of options in the source (the footer's "3 of 64"). */
			total: {
				type: Number,
				default: 0
			},
			/** The highlighted entry, -1 = none (0 = the keep option while `keep` is set). */
			active: {
				type: Number,
				default: -1
			},
			/** The cell's stored value: its option is drawn bold. */
			selected: {
				type: null,
				default: ""
			},
			/** The typed text when nothing matches (shows "Keep “X”"), else null. */
			keep: {
				type: String,
				default: null
			},
			strings: {
				type: Object,
				required: true
			},
			dir: {
				type: String,
				default: "ltr"
			}
		},
		emits: [
			"pick",
			"keep",
			"hover"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* The dropdown list (P5, boards Pickers dd / ddmiss): a `manual` popover inside the grid root that never takes
			* focus (rule 3). The grid's focus textarea keeps every key and the IME and points `aria-activedescendant` at
			* the highlighted option; this component only draws the options and reports clicks.
			*
			* Past VIRTUAL options only the scrolled window is in the DOM (fixed option height, `--anwp-sheet-opt-height`).
			* No match: one "Keep “X”" option (index 0) instead of the list.
			*/
			const props = __props;
			const emit = __emit;
			const el = /* @__PURE__ */ ref(null);
			const box = /* @__PURE__ */ ref(null);
			const optHeight = /* @__PURE__ */ ref(32);
			const scrollTop = /* @__PURE__ */ ref(0);
			let anchor = null;
			let width = 0;
			const virtual = computed(() => props.entries.length > VIRTUAL);
			/** The entries in the DOM, each with its position in the list. */
			const slice = computed(() => {
				const all = props.entries;
				if (!virtual.value) return all.map((entry, at) => ({
					entry,
					at
				}));
				const first = Math.max(0, Math.floor(scrollTop.value / optHeight.value) - OVERSCAN);
				const last = Math.min(all.length, first + VISIBLE + 12);
				const out = [];
				for (let at = first; at < last; at++) out.push({
					entry: all[at],
					at
				});
				if (props.active >= 0 && (props.active < first || props.active >= last) && all[props.active]) out.push({
					entry: all[props.active],
					at: props.active
				});
				return out;
			});
			function optionId(at) {
				return props.id + "-" + at;
			}
			function isSelected(entry) {
				return "" !== String(props.selected ?? "") && String(entry.key) === String(props.selected);
			}
			function isOpen() {
				return !!el.value?.matches(":popover-open");
			}
			/**
			* Show the list under its cell (or above it when the viewport has no room below).
			*
			* @param {{top: number, bottom: number, left: number, right: number}} cell Viewport box of the cell.
			*/
			function open(cell) {
				const pop = el.value;
				const h = parseFloat(getComputedStyle(pop).getPropertyValue("--anwp-sheet-opt-height"));
				anchor = cell;
				width = Math.max(260, cell.right - cell.left);
				if (h > 0) optHeight.value = h;
				if (!isOpen()) {
					pop.showPopover();
					box.value.scrollTop = 0;
					scrollTop.value = 0;
				}
				position();
				nextTick(reveal);
			}
			function close() {
				anchor = null;
				if (isOpen()) el.value.hidePopover();
			}
			function position() {
				const pop = el.value;
				if (!anchor || !isOpen()) return;
				pop.style.width = width + "px";
				const size = pop.getBoundingClientRect();
				const pos = place(anchor, {
					width: size.width,
					height: size.height
				}, {
					width: document.documentElement.clientWidth,
					height: document.documentElement.clientHeight
				}, { rtl: "rtl" === props.dir });
				pop.style.left = pos.left + "px";
				pop.style.top = pos.top + "px";
			}
			/** Scroll the highlighted option into the list's view. */
			function reveal() {
				const sc = box.value;
				if (!sc || props.active < 0 || null !== props.keep) return;
				const top = props.active * optHeight.value;
				if (top < sc.scrollTop) sc.scrollTop = top;
				else if (top + optHeight.value > sc.scrollTop + sc.clientHeight) sc.scrollTop = top + optHeight.value - sc.clientHeight;
				scrollTop.value = sc.scrollTop;
			}
			function onScroll() {
				scrollTop.value = box.value.scrollTop;
			}
			watch(() => props.active, () => nextTick(reveal));
			watch(() => props.entries, () => {
				if (box.value) {
					box.value.scrollTop = 0;
					scrollTop.value = 0;
					nextTick(reveal);
				}
			});
			onUpdated(position);
			__expose({
				open,
				close,
				isOpen
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					ref_key: "el",
					ref: el,
					class: "anwp-sheet__pop anwp-sheet__list",
					popover: "manual",
					onMousedown: _cache[1] || (_cache[1] = withModifiers(() => {}, ["prevent"])),
					onContextmenu: _cache[2] || (_cache[2] = withModifiers(() => {}, ["prevent"]))
				}, [
					null !== __props.keep ? (openBlock(), createElementBlock("p", _hoisted_1$14, toDisplayString(unref(format)(__props.strings.noMatch, {
						column: __props.label,
						value: __props.keep
					})), 1)) : createCommentVNode("", true),
					createBaseVNode("div", {
						id: __props.id,
						ref_key: "box",
						ref: box,
						class: "anwp-sheet__opts",
						role: "listbox",
						"aria-label": __props.label,
						onScroll
					}, [null !== __props.keep ? (openBlock(), createElementBlock("div", {
						key: 0,
						id: __props.id + "-keep",
						class: normalizeClass(["anwp-sheet__opt anwp-sheet__keep", { "is-hl": 0 === __props.active }]),
						role: "option",
						"aria-selected": 0 === __props.active,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("keep"))
					}, [_cache[3] || (_cache[3] = createBaseVNode("span", {
						class: "dashicons dashicons-flag",
						"aria-hidden": "true"
					}, null, -1)), createBaseVNode("span", null, [createTextVNode(toDisplayString(unref(format)(__props.strings.keep, { value: __props.keep })), 1), createBaseVNode("small", null, toDisplayString(__props.strings.keepNote), 1)])], 10, _hoisted_3$12)) : (openBlock(), createElementBlock("div", {
						key: 1,
						class: "anwp-sheet__opts-in",
						style: normalizeStyle({ height: __props.entries.length * optHeight.value + "px" })
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(slice.value, (item) => {
						return openBlock(), createElementBlock("div", {
							id: optionId(item.at),
							key: item.entry.index,
							class: normalizeClass(["anwp-sheet__opt", {
								"is-hl": item.at === __props.active,
								"is-sel": isSelected(item.entry)
							}]),
							role: "option",
							"aria-selected": item.at === __props.active,
							"aria-setsize": virtual.value ? __props.entries.length : void 0,
							"aria-posinset": virtual.value ? item.at + 1 : void 0,
							style: normalizeStyle({ top: item.at * optHeight.value + "px" }),
							onClick: ($event) => emit("pick", item.at),
							onPointermove: ($event) => item.at !== __props.active && emit("hover", item.at)
						}, [
							createBaseVNode("span", null, toDisplayString(item.entry.parts[0]), 1),
							createBaseVNode("strong", null, toDisplayString(item.entry.parts[1]), 1),
							createBaseVNode("span", null, toDisplayString(item.entry.parts[2]), 1)
						], 46, _hoisted_4$12);
					}), 128))], 4))], 40, _hoisted_2$13),
					createBaseVNode("div", _hoisted_5$11, [null === __props.keep ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(unref(format)(__props.strings.listCount, {
						count: __props.entries.length,
						total: __props.total
					})) + " · " + toDisplayString(__props.strings.listHint), 1)], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(__props.strings.keepHint), 1)], 64))])
				], 544);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetCalendar.vue
	var _hoisted_1$13 = {
		key: 0,
		class: "anwp-sheet__cal"
	};
	var _hoisted_2$12 = { class: "anwp-sheet__cal-head" };
	var _hoisted_3$11 = ["aria-label"];
	var _hoisted_4$11 = { class: "anwp-sheet__cal-title" };
	var _hoisted_5$10 = ["aria-label"];
	var _hoisted_6$10 = ["id", "aria-label"];
	var _hoisted_7$9 = {
		class: "anwp-sheet__cal-row",
		role: "row"
	};
	var _hoisted_8$9 = ["aria-label"];
	var _hoisted_9$9 = [
		"id",
		"aria-selected",
		"aria-label",
		"onClick"
	];
	var _hoisted_10$8 = { class: "anwp-sheet__cal-foot" };
	var _hoisted_11$8 = {
		key: 1,
		class: "anwp-sheet__time"
	};
	var _hoisted_12$7 = ["id"];
	var _hoisted_13$7 = ["id", "aria-labelledby"];
	var _hoisted_14$7 = [
		"id",
		"aria-selected",
		"onClick"
	];
	var TIME_PAGE = 6;
	var _sfc_main$13 = {
		__name: "AnwpSheetCalendar",
		props: {
			/** Base id: the parts' ids (`-cal`, `-hour`, `-min`) and the days' / items' prefix. */
			id: {
				type: String,
				required: true
			},
			kind: {
				type: String,
				default: "date"
			},
			/** First day of the week, 0 = Sunday (WP `start_of_week`). */
			weekStart: {
				type: Number,
				default: 1
			},
			/** Language of the month and weekday names (the page's `lang`). */
			locale: {
				type: String,
				default: void 0
			},
			strings: {
				type: Object,
				required: true
			},
			dir: {
				type: String,
				default: "ltr"
			}
		},
		emits: ["pick", "clear"],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* Date / datetime / time picker (P6, boards Pickers date / dt / time): a `manual` popover inside the grid root
			* that never takes focus (rule 3). The grid's focus textarea keeps the keys and passes them to `key()`; its
			* `aria-activedescendant` points at `activeId` (the cursor day, or the hour / minute in use).
			*
			* Arrows only move the cursor. A pick (Enter, Tab, a click) writes the cell text through `pick`: the grid
			* puts it in the editor, and commits it when `done` (rule 4: the one parse path). `datetime` has three parts,
			* calendar -> hour -> minute (Tab / Shift+Tab cycle them); `time` has the two lists.
			*/
			const TIME_PARTS = ["hour", "min"];
			const PARTS = {
				date: ["cal"],
				datetime: [
					"cal",
					"hour",
					"min"
				],
				time: ["hour", "min"]
			};
			const HOURS = Array.from({ length: 24 }, (_, i) => i);
			/** Minutes step by 5 (boards); a typed minute off the step is added to the list. */
			const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5);
			/** Items a time list shows (its CSS height) - PageUp / PageDown move this many. */
			const pad = (n) => String(n).padStart(2, "0");
			const props = __props;
			const emit = __emit;
			const el = /* @__PURE__ */ ref(null);
			const lists = {};
			/** The day the arrows are on (always a date). */
			const cursor = /* @__PURE__ */ ref(today());
			/** The picked day, hour and minute (null = none yet). */
			const day = /* @__PURE__ */ ref(null);
			const hour = /* @__PURE__ */ ref(null);
			const minute = /* @__PURE__ */ ref(null);
			/** A typed minute off the 5-minute step, kept in the list. */
			const extra = /* @__PURE__ */ ref(null);
			const part = /* @__PURE__ */ ref("cal");
			/** Contents are in the DOM only while open: a page may mount many grids. */
			const shown = /* @__PURE__ */ ref(false);
			let anchor = null;
			function today() {
				const d = /* @__PURE__ */ new Date();
				return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
			}
			const formats = computed(() => ({
				title: new Intl.DateTimeFormat(props.locale, {
					month: "long",
					year: "numeric",
					timeZone: "UTC"
				}),
				full: new Intl.DateTimeFormat(props.locale, {
					weekday: "long",
					day: "numeric",
					month: "long",
					year: "numeric",
					timeZone: "UTC"
				})
			}));
			const names = computed(() => ({
				short: weekdayNames(props.locale, props.weekStart),
				long: weekdayNames(props.locale, props.weekStart, "long")
			}));
			function utc(iso) {
				const [y, m, d] = splitIso(iso);
				return Date.UTC(y, m - 1, d);
			}
			const title = computed(() => formats.value.title.format(utc(cursor.value)));
			const weeks = computed(() => {
				const [y, m] = splitIso(cursor.value);
				const days = monthGrid(y, m, props.weekStart);
				return Array.from({ length: 6 }, (_, w) => days.slice(w * 7, w * 7 + 7));
			});
			function fullDate(iso) {
				return formats.value.full.format(utc(iso));
			}
			function items(p) {
				if ("hour" === p) return HOURS;
				return null === extra.value ? MINUTES : [...MINUTES, extra.value].sort((a, b) => a - b);
			}
			function value(p) {
				return "hour" === p ? hour.value : minute.value;
			}
			/** The element `aria-activedescendant` names: the cursor day, or the value of the list in use. */
			const activeId = computed(() => {
				if ("cal" === part.value) return props.id + "-" + cursor.value;
				const v = value(part.value);
				return null === v ? void 0 : props.id + "-" + part.value + "-" + v;
			});
			/** The part in use (`aria-controls`). */
			const partId = computed(() => props.id + "-" + part.value);
			/** The cell text for the picks so far. */
			function text() {
				const time = null === hour.value && null === minute.value ? "" : pad(hour.value ?? 0) + ":" + pad(minute.value ?? 0);
				if ("time" === props.kind) return time;
				const date = day.value ?? cursor.value;
				return "date" === props.kind || !time ? date : date + " " + time;
			}
			/**
			* Read the editor's text into the picker: its date moves the cursor, its time picks the hour and minute.
			* Text that isn't a value yet (half typed, flagged) leaves the picker as it is.
			*
			* @param {string}  raw
			* @param {boolean} [reset] Opening: forget earlier picks first.
			*/
			function sync(raw, reset = false) {
				const parse = {
					date: parseDate,
					datetime: parseDateTime,
					time: parseTime
				}[props.kind];
				const out = parse(raw);
				const val = out.flag ? "" : out.value;
				const date = "time" === props.kind ? "" : val.slice(0, 10);
				const time = "time" === props.kind ? val : val.slice(11);
				if (reset) {
					day.value = null;
					hour.value = null;
					minute.value = null;
					extra.value = null;
					cursor.value = today();
				}
				if (date) {
					day.value = date;
					cursor.value = date;
				}
				if (time) {
					hour.value = +time.slice(0, 2);
					minute.value = +time.slice(3, 5);
					extra.value = minute.value % 5 ? minute.value : null;
				}
			}
			function moveCursor(iso) {
				cursor.value = iso;
				part.value = PARTS[props.kind].includes("cal") ? "cal" : part.value;
			}
			/** A click on a day: the date picker commits; datetime goes on to the hour. */
			function pickDay(iso) {
				day.value = iso;
				cursor.value = iso;
				emit("pick", text(), "date" === props.kind);
				if ("datetime" === props.kind) enter("hour");
			}
			/** A click on an hour goes on to the minute; a click on a minute commits. */
			function pickTime(p, v) {
				if ("hour" === p) hour.value = v;
				else {
					minute.value = v;
					hour.value = hour.value ?? 0;
				}
				emit("pick", text(), "min" === p);
				if ("hour" === p) enter("min");
			}
			/** Use a part; a list with no value yet starts on its first item. */
			function enter(p) {
				part.value = p;
				if ("hour" === p && null === hour.value) hour.value = 0;
				else if ("min" === p && null === minute.value) minute.value = 0;
				nextTick(reveal);
			}
			/** Pick what the part in use points at and write the text (Enter, Tab). */
			function pickPart() {
				if ("cal" === part.value) day.value = cursor.value;
				emit("pick", text(), false);
			}
			function cycle(back) {
				const parts = PARTS[props.kind];
				pickPart();
				enter(parts[(parts.indexOf(part.value) + (back ? -1 : 1) + parts.length) % parts.length]);
			}
			function moveList(p, delta, edge) {
				const all = items(p);
				const at = all.indexOf(value(p));
				const to = edge ? delta < 0 ? 0 : all.length - 1 : Math.min(all.length - 1, Math.max(0, (at < 0 ? 0 : at) + delta));
				if ("hour" === p) hour.value = all[to];
				else minute.value = all[to];
				nextTick(reveal);
			}
			/**
			* A key from the grid's focus textarea while the picker is open.
			*
			* Enter (and Tab in the date picker) picks, then returns false: the grid's key map commits and moves as it
			* always does. Esc returns false too (the key map's cancel restores the old value, rule 4).
			*
			* @param {KeyboardEvent} e
			* @returns {boolean} True when the picker used the key (the grid stops it).
			*/
			function key(e) {
				const parts = PARTS[props.kind];
				const rtl = "rtl" === props.dir;
				const side = {
					ArrowLeft: rtl ? 1 : -1,
					ArrowRight: rtl ? -1 : 1
				}[e.key];
				if (e.altKey || e.ctrlKey || e.metaKey) return false;
				if ("Enter" === e.key) {
					pickPart();
					return false;
				}
				if ("Tab" === e.key) {
					if (1 === parts.length) {
						pickPart();
						return false;
					}
					cycle(e.shiftKey);
					return true;
				}
				if (e.shiftKey && !("cal" === part.value && /^Page/.test(e.key))) return false;
				if ("cal" === part.value) {
					const at = weeks.value.flat().findIndex((d) => d.iso === cursor.value) % 7;
					const to = {
						ArrowUp: () => addDays(cursor.value, -7),
						ArrowDown: () => addDays(cursor.value, 7),
						PageUp: () => addMonths(cursor.value, e.shiftKey ? -12 : -1),
						PageDown: () => addMonths(cursor.value, e.shiftKey ? 12 : 1),
						Home: () => addDays(cursor.value, -at),
						End: () => addDays(cursor.value, 6 - at)
					}[e.key];
					if (side) cursor.value = addDays(cursor.value, side);
					else if (to) cursor.value = to();
					else return false;
					return true;
				}
				const step = {
					ArrowUp: -1,
					ArrowDown: 1,
					PageUp: -6,
					PageDown: TIME_PAGE
				}[e.key];
				if (side) cycle(side < 0);
				else if (step) moveList(part.value, step, false);
				else if ("Home" === e.key || "End" === e.key) moveList(part.value, "Home" === e.key ? -1 : 1, true);
				else return false;
				return true;
			}
			/** Scroll the hour / minute in use into its list's view (the list's own scroll, never the page's). */
			function reveal() {
				for (const p of TIME_PARTS) {
					const box = lists[p];
					const at = items(p).indexOf(value(p));
					if (!box || at < 0) continue;
					const h = box.firstElementChild?.offsetHeight || 32;
					const top = at * h;
					if (top < box.scrollTop) box.scrollTop = top;
					else if (top + h > box.scrollTop + box.clientHeight) box.scrollTop = top + h - box.clientHeight;
				}
			}
			function isOpen() {
				return !!el.value?.matches(":popover-open");
			}
			/**
			* @param {{top: number, bottom: number, left: number, right: number}} cell Viewport box of the cell.
			* @param {string}                                                     raw  The editor's text.
			*/
			function open(cell, raw) {
				anchor = cell;
				sync(raw, true);
				part.value = PARTS[props.kind][0];
				if ("cal" !== part.value) enter(part.value);
				shown.value = true;
				if (!isOpen()) el.value.showPopover();
				position();
				nextTick(reveal);
			}
			function close() {
				anchor = null;
				shown.value = false;
				if (isOpen()) el.value.hidePopover();
			}
			function position() {
				const pop = el.value;
				if (!anchor || !isOpen()) return;
				const size = pop.getBoundingClientRect();
				const pos = place(anchor, {
					width: size.width,
					height: size.height
				}, {
					width: document.documentElement.clientWidth,
					height: document.documentElement.clientHeight
				}, { rtl: "rtl" === props.dir });
				pop.style.left = pos.left + "px";
				pop.style.top = pos.top + "px";
			}
			onUpdated(position);
			__expose({
				open,
				close,
				isOpen,
				key,
				sync,
				activeId,
				partId
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					ref_key: "el",
					ref: el,
					class: normalizeClass(["anwp-sheet__pop anwp-sheet__cal-pop", "is-" + __props.kind]),
					popover: "manual",
					onMousedown: _cache[3] || (_cache[3] = withModifiers(() => {}, ["prevent"])),
					onContextmenu: _cache[4] || (_cache[4] = withModifiers(() => {}, ["prevent"]))
				}, [shown.value && "time" !== __props.kind ? (openBlock(), createElementBlock("div", _hoisted_1$13, [
					createBaseVNode("div", _hoisted_2$12, [
						createBaseVNode("button", {
							type: "button",
							tabindex: "-1",
							class: "anwp-sheet__cal-nav",
							"aria-label": __props.strings.prevMonth,
							onClick: _cache[0] || (_cache[0] = ($event) => moveCursor(unref(addMonths)(cursor.value, -1)))
						}, [createBaseVNode("span", {
							class: normalizeClass(["dashicons", "rtl" === __props.dir ? "dashicons-arrow-right-alt2" : "dashicons-arrow-left-alt2"]),
							"aria-hidden": "true"
						}, null, 2)], 8, _hoisted_3$11),
						createBaseVNode("span", _hoisted_4$11, toDisplayString(title.value), 1),
						createBaseVNode("button", {
							type: "button",
							tabindex: "-1",
							class: "anwp-sheet__cal-nav",
							"aria-label": __props.strings.nextMonth,
							onClick: _cache[1] || (_cache[1] = ($event) => moveCursor(unref(addMonths)(cursor.value, 1)))
						}, [createBaseVNode("span", {
							class: normalizeClass(["dashicons", "rtl" === __props.dir ? "dashicons-arrow-left-alt2" : "dashicons-arrow-right-alt2"]),
							"aria-hidden": "true"
						}, null, 2)], 8, _hoisted_5$10)
					]),
					createBaseVNode("div", {
						id: __props.id + "-cal",
						class: "anwp-sheet__cal-grid",
						role: "grid",
						"aria-label": title.value
					}, [createBaseVNode("div", _hoisted_7$9, [(openBlock(true), createElementBlock(Fragment, null, renderList(names.value.short, (name, i) => {
						return openBlock(), createElementBlock("div", {
							key: i,
							class: "anwp-sheet__wd",
							role: "columnheader",
							"aria-label": names.value.long[i]
						}, toDisplayString(name), 9, _hoisted_8$9);
					}), 128))]), (openBlock(true), createElementBlock(Fragment, null, renderList(weeks.value, (week, w) => {
						return openBlock(), createElementBlock("div", {
							key: w,
							class: "anwp-sheet__cal-row",
							role: "row"
						}, [(openBlock(true), createElementBlock(Fragment, null, renderList(week, (d) => {
							return openBlock(), createElementBlock("div", {
								id: __props.id + "-" + d.iso,
								key: d.iso,
								class: normalizeClass(["anwp-sheet__day", {
									"is-out": d.out,
									"is-sel": d.iso === day.value,
									"is-focus": "cal" === part.value && d.iso === cursor.value
								}]),
								role: "gridcell",
								"aria-selected": d.iso === day.value,
								"aria-label": fullDate(d.iso),
								onClick: ($event) => pickDay(d.iso)
							}, toDisplayString(d.day), 11, _hoisted_9$9);
						}), 128))]);
					}), 128))], 8, _hoisted_6$10),
					createBaseVNode("div", _hoisted_10$8, [createBaseVNode("span", null, toDisplayString("date" === __props.kind ? __props.strings.typeDate : __props.strings.typeDateTime), 1), createBaseVNode("button", {
						type: "button",
						tabindex: "-1",
						class: "anwp-sheet__cal-clear",
						onClick: _cache[2] || (_cache[2] = ($event) => emit("clear"))
					}, toDisplayString(__props.strings.clear), 1)])
				])) : createCommentVNode("", true), shown.value && "date" !== __props.kind ? (openBlock(), createElementBlock("div", _hoisted_11$8, [(openBlock(), createElementBlock(Fragment, null, renderList(TIME_PARTS, (p) => {
					return createBaseVNode("div", {
						key: p,
						class: "anwp-sheet__time-col"
					}, [createBaseVNode("div", {
						id: __props.id + "-" + p + "-lab",
						class: "anwp-sheet__time-lab"
					}, toDisplayString("hour" === p ? __props.strings.hour : __props.strings.minute), 9, _hoisted_12$7), createBaseVNode("div", {
						id: __props.id + "-" + p,
						ref_for: true,
						ref: (box) => lists[p] = box,
						class: "anwp-sheet__time-list",
						role: "listbox",
						"aria-labelledby": __props.id + "-" + p + "-lab"
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(items(p), (v) => {
						return openBlock(), createElementBlock("div", {
							id: __props.id + "-" + p + "-" + v,
							key: v,
							class: normalizeClass(["anwp-sheet__time-it", {
								"is-sel": v === value(p),
								"is-focus": part.value === p && v === value(p)
							}]),
							role: "option",
							"aria-selected": v === value(p),
							onClick: ($event) => pickTime(p, v)
						}, toDisplayString(pad(v)), 11, _hoisted_14$7);
					}), 128))], 8, _hoisted_13$7)]);
				}), 64))])) : createCommentVNode("", true)], 34);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetCards.vue
	var _hoisted_1$12 = { class: "anwp-sheet__cards" };
	var _hoisted_2$11 = {
		key: 0,
		class: "anwp-sheet__cardbar"
	};
	var _hoisted_3$10 = { class: "anwp-sheet__hint" };
	var _hoisted_4$10 = ["aria-label"];
	var _hoisted_5$9 = ["aria-setsize", "aria-posinset"];
	var _hoisted_6$9 = ["data-card", "onClick"];
	var _hoisted_7$8 = { class: "anwp-sheet__cnum" };
	var _hoisted_8$8 = { class: "anwp-sheet__cmain" };
	var _hoisted_9$8 = {
		key: 1,
		class: "anwp-sheet__cpend"
	};
	var PITCH = 63;
	var _sfc_main$12 = {
		__name: "AnwpSheetCards",
		props: {
			/** The non-blank rows: `{row, index}` (rowStore `nonBlank()`). */
			items: {
				type: Array,
				required: true
			},
			/** `( row ) => {title, sub, bad, chip: [modifier, dashicon, label] | null, pending}`. */
			describe: {
				type: Function,
				required: true
			},
			/** The grid's active row index. */
			active: {
				type: Number,
				default: 0
			},
			height: {
				type: String,
				default: ""
			},
			/** The grid's merged strings. */
			strings: {
				type: Object,
				required: true
			},
			/** The grid's `fixedRows`: no Paste / Add Row bar (the rows are the consumer's). */
			fixed: {
				type: Boolean,
				default: false
			}
		},
		emits: [
			"open",
			"paste",
			"add"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* AnWP Sheet - the row form's card list (PLAN.md Phase 4 T7, board Phone `list`).
			*
			* Below the grid's `formBelow` width the grid shows this instead of its cells: one card per non-blank row.
			* It is a view of the grid's store (rule 6) - the grid hands in the rows and describes each card; a card
			* tap, Paste and Add Row go back to the grid as events. Cards are `<button>`s in a `role="list"`, a fixed
			* height each, virtualized with the grid's window (core/virtual.js); the active row's card always renders.
			*/
			const props = __props;
			const emit = __emit;
			/** A card is 64px with its borders; neighbours share one border, so they sit 63px apart (board `ph-card`, margin -1px). */
			const scroller = /* @__PURE__ */ ref(null);
			const viewportH = /* @__PURE__ */ ref(480);
			const win = /* @__PURE__ */ shallowRef({
				start: 0,
				end: 60
			});
			let resizeObs = null;
			const digits = computed(() => String((props.items[props.items.length - 1]?.index ?? 0) + 1).length);
			/** Position of a row in the list, -1 when it has no card (blank). */
			function posOf(index) {
				return props.items.findIndex((item) => item.index === index);
			}
			/** The cards in the DOM: all of them up to VIRTUAL_MIN, else the scroll window plus the active row's card. */
			const shown = computed(() => {
				const all = props.items;
				const out = [];
				const add = (pos) => out.push({
					...all[pos],
					pos,
					card: props.describe(all[pos].row)
				});
				const big = all.length > 100;
				const start = big ? win.value.start : 0;
				const end = big ? Math.min(win.value.end, all.length) : all.length;
				for (let pos = start; pos < end; pos++) add(pos);
				const active = big ? posOf(props.active) : -1;
				if (-1 !== active && (active < start || active >= end)) add(active);
				return out;
			});
			function updateWindow() {
				const { start, end } = sliceWindow(scroller.value.scrollTop, viewportH.value, PITCH);
				if (start !== win.value.start || end !== win.value.end) win.value = {
					start,
					end
				};
			}
			function onScroll() {
				updateWindow();
			}
			function measure() {
				viewportH.value = scroller.value.clientHeight;
				updateWindow();
			}
			/**
			* Scroll a row's card into view and focus it.
			*
			* @param {number}  index  Row index.
			* @param {boolean} [focus=true]
			* @returns {boolean} False when the row has no card.
			*/
			function reveal(index, focus = true) {
				const pos = posOf(index);
				const sc = scroller.value;
				if (-1 === pos || !sc) return false;
				const top = pos * PITCH;
				if (top < sc.scrollTop) sc.scrollTop = top;
				else if (top + PITCH + 1 > sc.scrollTop + sc.clientHeight) sc.scrollTop = top + PITCH + 1 - sc.clientHeight;
				updateWindow();
				if (focus) nextTick(() => sc.querySelector("[data-card=\"" + index + "\"]")?.focus({ preventScroll: true }));
				return true;
			}
			/**
			* Focus a bar button (no card to land on).
			*
			* @param {'paste'|'add'} [which='paste']
			*/
			function focusBar(which = "paste") {
				scroller.value?.parentNode.querySelector("[data-bar=\"" + which + "\"]")?.focus();
			}
			onMounted(() => {
				measure();
				if ("undefined" !== typeof ResizeObserver) {
					resizeObs = new ResizeObserver(measure);
					resizeObs.observe(scroller.value);
				}
			});
			onBeforeUnmount(() => resizeObs?.disconnect());
			__expose({
				reveal,
				focusBar
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$12, [
					!__props.fixed ? (openBlock(), createElementBlock("div", _hoisted_2$11, [createBaseVNode("button", {
						type: "button",
						class: "anwp-sheet__btn",
						"data-bar": "paste",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("paste"))
					}, [_cache[2] || (_cache[2] = createBaseVNode("span", {
						class: "dashicons dashicons-clipboard",
						"aria-hidden": "true"
					}, null, -1)), createTextVNode(toDisplayString(__props.strings.pasteRows), 1)]), createBaseVNode("button", {
						type: "button",
						class: "anwp-sheet__btn",
						"data-bar": "add",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("add"))
					}, [_cache[3] || (_cache[3] = createBaseVNode("span", {
						class: "dashicons dashicons-plus",
						"aria-hidden": "true"
					}, null, -1)), createTextVNode(toDisplayString(__props.strings.addRow), 1)])])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_3$10, toDisplayString(unref(format)(__props.strings.cardsHint, { count: __props.items.length })), 1),
					createBaseVNode("div", {
						ref_key: "scroller",
						ref: scroller,
						class: "anwp-sheet__cardscroll",
						style: normalizeStyle({ maxHeight: __props.height || void 0 }),
						onScroll
					}, [createBaseVNode("div", {
						class: "anwp-sheet__cardlist",
						role: "list",
						"aria-label": __props.strings.cardsLabel,
						style: normalizeStyle({
							height: (__props.items.length ? __props.items.length * PITCH + 1 : 0) + "px",
							"--anwp-sheet-num": digits.value + "ch"
						})
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(shown.value, (item) => {
						return openBlock(), createElementBlock("div", {
							key: item.row._rid,
							class: "anwp-sheet__item",
							role: "listitem",
							"aria-setsize": __props.items.length,
							"aria-posinset": item.pos + 1,
							style: normalizeStyle({ top: item.pos * PITCH + "px" })
						}, [createBaseVNode("button", {
							type: "button",
							class: normalizeClass(["anwp-sheet__card", {
								"is-bad": item.card.bad,
								"is-staged": item.card.staged
							}]),
							"data-card": item.index,
							onClick: ($event) => emit("open", item.index)
						}, [
							createBaseVNode("span", _hoisted_7$8, toDisplayString(item.index + 1), 1),
							createBaseVNode("span", _hoisted_8$8, [createBaseVNode("strong", null, toDisplayString(item.card.title), 1), createBaseVNode("span", null, toDisplayString(item.card.sub), 1)]),
							item.card.chip ? (openBlock(), createElementBlock("span", {
								key: 0,
								class: normalizeClass(["anwp-sheet__chip", "is-" + item.card.chip[0]])
							}, [createBaseVNode("span", {
								class: normalizeClass(["dashicons", "dashicons-" + item.card.chip[1]]),
								"aria-hidden": "true"
							}, null, 2), createTextVNode(toDisplayString(item.card.chip[2]), 1)], 2)) : item.card.pending ? (openBlock(), createElementBlock("span", _hoisted_9$8, toDisplayString(__props.strings.notImported), 1)) : createCommentVNode("", true),
							_cache[4] || (_cache[4] = createBaseVNode("span", {
								class: "anwp-sheet__chev dashicons dashicons-arrow-right-alt2",
								"aria-hidden": "true"
							}, null, -1))
						], 10, _hoisted_6$9)], 12, _hoisted_5$9);
					}), 128))], 12, _hoisted_4$10)], 36)
				]);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetForm.vue
	var _hoisted_1$11 = ["aria-labelledby"];
	var _hoisted_2$10 = { class: "anwp-sheet__fhead" };
	var _hoisted_3$9 = ["id"];
	var _hoisted_4$9 = ["aria-label"];
	var _hoisted_5$8 = { key: 0 };
	var _hoisted_6$8 = ["href"];
	var _hoisted_7$7 = { class: "anwp-sheet__fields" };
	var _hoisted_8$7 = {
		key: 0,
		class: "anwp-sheet__fcheck"
	};
	var _hoisted_9$7 = [
		"id",
		"checked",
		"data-f",
		"aria-invalid",
		"aria-describedby"
	];
	var _hoisted_10$7 = ["for"];
	var _hoisted_11$7 = {
		key: 0,
		class: "dashicons dashicons-lock",
		"aria-hidden": "true"
	};
	var _hoisted_12$6 = ["value"];
	var _hoisted_13$6 = {
		key: 0,
		value: "keep"
	};
	var _hoisted_14$6 = ["value"];
	var _hoisted_15$6 = ["value"];
	var _hoisted_16$6 = ["value"];
	var _hoisted_17$5 = ["id"];
	var _hoisted_18$5 = { class: "anwp-sheet__ffoot" };
	var _hoisted_19$5 = ["aria-disabled"];
	var _hoisted_20$5 = ["aria-disabled"];
	var _hoisted_21$5 = {
		class: "anwp-sheet__sr",
		"aria-live": "polite"
	};
	var _sfc_main$11 = {
		__name: "AnwpSheetForm",
		props: {
			/** The grid's id prefix: field ids are `<id>-f<col>`. */
			id: {
				type: String,
				required: true
			},
			/** The row shown, or null. */
			row: {
				type: Object,
				default: null
			},
			index: {
				type: Number,
				default: 0
			},
			/** "of M": the rows up to the last filled one. */
			count: {
				type: Number,
				default: 0
			},
			hasPrev: {
				type: Boolean,
				default: false
			},
			hasNext: {
				type: Boolean,
				default: false
			},
			/** The visible data columns. */
			columns: {
				type: Array,
				required: true
			},
			/** `( col ) => {level, text} | null` - the cell's flag. */
			flag: {
				type: Function,
				required: true
			},
			/** `( col ) => { label, title } | null` - the consumer's staged mark (`cellMark`): the field gets the tint. */
			mark: {
				type: Function,
				default: () => null
			},
			/** `( col ) => string` - an empty cell's grey text (the column's `placeholder`), as the field's placeholder. */
			placeholder: {
				type: Function,
				default: () => ""
			},
			/** `( col ) => boolean`. */
			readOnly: {
				type: Function,
				required: true
			},
			/** `( col ) => string` - why the cell is read-only. */
			readOnlyText: {
				type: Function,
				required: true
			},
			/** The row result (normalised), or null. */
			result: {
				type: Object,
				default: null
			},
			/** [chip modifier, dashicon] of the result's state. */
			chip: {
				type: Array,
				default: null
			},
			strings: {
				type: Object,
				required: true
			},
			coarse: {
				type: Boolean,
				default: false
			}
		},
		emits: [
			"commit",
			"move",
			"closed"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* AnWP Sheet - the row form's edit dialog (PLAN.md Phase 4 T8, board PhoneEdit).
			*
			* A modal `<dialog>` over one row: its result, then one labelled field per visible data column. A view of
			* the grid's store (rule 6): the grid hands in the row and its flags; every write goes back as a `commit`
			* event, which the grid runs through its one write path (rule 5: one field = one undo step, `parseInput`).
			* Text fields commit on `change` (blur / Enter), selects, checkboxes and native date / time inputs on their
			* own `change`; a field typed into and not yet committed is committed before Previous / Next, Done, the
			* close button and Esc, so closing never drops what was typed.
			*/
			const props = __props;
			const emit = __emit;
			/** Narrow fields share a line, two per line (board: Weight + Height). */
			const HALF = /* @__PURE__ */ new Set([
				"number",
				"duration",
				"time"
			]);
			const KEYPADS = {
				number: "decimal",
				duration: "decimal"
			};
			const el = /* @__PURE__ */ ref(null);
			const title = /* @__PURE__ */ ref(null);
			const body = /* @__PURE__ */ ref(null);
			const live = /* @__PURE__ */ ref("");
			/** Fields typed into and not committed yet. */
			const dirty = /* @__PURE__ */ new Set();
			/** A text field's value after its last input, for the typing filter (it acts only while the text fits). */
			const last = /* @__PURE__ */ new WeakMap();
			let viewport = null;
			/** Open, and `closed` not sent yet. */
			let shown = false;
			const fields = computed(() => {
				const row = props.row;
				if (!row) return [];
				return props.columns.map((col, c) => {
					const value = row[col.name];
					const id = props.id + "-f" + c;
					const ro = props.readOnly(col);
					const flag = props.flag(col);
					const roMsg = ro ? props.readOnlyText(col) : "";
					const note = flag || (roMsg ? {
						level: "info",
						text: roMsg
					} : null);
					const field = {
						col,
						c,
						id,
						title: String(col.title ?? col.name),
						half: HALF.has(col.type),
						note,
						invalid: "error" === flag?.level || void 0
					};
					const staged = !flag && !!props.mark(col);
					const attrs = {
						id,
						class: [
							"anwp-sheet__fin",
							flag && "is-" + ("error" === flag.level ? "bad" : "warn"),
							staged && "is-staged"
						],
						placeholder: props.placeholder(col) || void 0,
						"data-f": c,
						"aria-invalid": field.invalid,
						"aria-describedby": note ? id + "-e" : void 0
					};
					if (ro) {
						const on = "checkbox" === col.type ? checkState(value) : null;
						return {
							...field,
							kind: "ro",
							attrs: {
								...attrs,
								type: "text",
								readonly: true
							},
							text: null === on ? displayText(col, value) : props.strings[on ? "checked" : "unchecked"]
						};
					}
					if ("checkbox" === col.type) return {
						...field,
						kind: "check",
						on: true === checkState(value)
					};
					if ("dropdown" === col.type) return {
						...field,
						kind: "select",
						attrs,
						options: optionIndex(col.source).options,
						...pickOf(col, value)
					};
					if (NATIVE_TYPES[col.type]) return {
						...field,
						kind: "native",
						attrs: {
							...attrs,
							type: NATIVE_TYPES[col.type]
						},
						text: nativeValue(col.type, value)
					};
					if ("textarea" === col.type) return {
						...field,
						kind: "textarea",
						attrs,
						text: displayText(col, value)
					};
					return {
						...field,
						kind: "text",
						attrs: {
							...attrs,
							type: "text",
							inputmode: KEYPADS[col.type],
							autocomplete: "off"
						},
						text: displayText(col, value)
					};
				});
			});
			/**
			* The select's choice for a stored value (D18): a known key, or text that is exactly one option's label
			* (rows loaded with names); anything else is kept as a first "(not in list)" option.
			*/
			function pickOf(col, value) {
				const text = displayText(col, value);
				if ("" === text) return {
					at: "",
					keep: null
				};
				const { byKey } = optionIndex(col.source);
				const hit = byKey.has(String(value)) ? { key: value } : resolveOption(col.source, value);
				const at = hit && !hit.ambiguous ? byKey.get(String(hit.key)) : void 0;
				return void 0 === at ? {
					at: "keep",
					keep: text
				} : {
					at: String(at),
					keep: null
				};
			}
			function fieldOf(target) {
				return "f" in (target?.dataset || {}) ? fields.value[Number(target.dataset.f)] : null;
			}
			/** Send one field's value to the grid (one undo step); a new red flag is read out. */
			function commit(target) {
				const field = fieldOf(target);
				dirty.delete(target);
				if (!field || "ro" === field.kind) return;
				let write;
				if ("check" === field.kind) write = { value: target.checked ? "1" : "0" };
				else if ("select" === field.kind) {
					if ("keep" === target.value) return;
					write = { value: "" === target.value ? "" : field.options[Number(target.value)].key };
				} else if ("native" === field.kind) {
					if (target.validity.badInput || target.value === field.text) return;
					write = { raw: target.value };
				} else write = { raw: target.value };
				emit("commit", field.c, write);
				if ("text" === field.kind || "textarea" === field.kind) nextTick(() => {
					const now = fieldOf(target);
					if (now && !dirty.has(target) && target.value !== now.text) target.value = now.text;
				});
				const flag = props.flag(field.col);
				if ("error" === flag?.level) say(flag.text);
			}
			function say(text) {
				live.value = "";
				requestAnimationFrame(() => {
					live.value = text;
				});
			}
			/** The typing filter (P1: masks, D19 duration) on a typed key, as in the grid's editor. */
			function onInput(e) {
				const target = e.target;
				const field = fieldOf(target);
				if (!field) return;
				dirty.add(target);
				const filter = "text" === field.kind ? typingFilter(field.col) : null;
				if (!filter) return;
				const typed = !e.isComposing && /^(insertText|delete)/.test(e.inputType || "");
				const before = last.get(target) ?? "";
				if (typed && filter(before, { autofill: false }).text === before) {
					const out = filter(target.value, {
						autofill: !e.inputType.startsWith("delete"),
						caret: target.selectionStart
					});
					if (out.text !== target.value) {
						target.value = out.text;
						target.setSelectionRange(out.caret, out.caret);
					}
				}
				last.set(target, target.value);
			}
			function onChange(e) {
				if (fieldOf(e.target)) commit(e.target);
			}
			function onFocusIn(e) {
				if (fieldOf(e.target)) last.set(e.target, e.target.value);
			}
			/** Commit every field typed into and not committed yet (iOS "Done" on a native picker reports no `change`, A10). */
			function flush() {
				for (const target of [...dirty]) commit(target);
			}
			function move(delta) {
				if (!(delta < 0 ? props.hasPrev : props.hasNext)) return;
				flush();
				emit("move", delta);
				nextTick(() => {
					if (body.value) body.value.scrollTop = 0;
					say(title.value?.textContent || "");
				});
			}
			/** Keep the focused field above the on-screen keyboard (rule 7: only while open, on a coarse pointer). */
			function keepVisible() {
				const active = document.activeElement;
				if (fieldOf(active) && el.value.contains(active)) active.scrollIntoView({ block: "nearest" });
			}
			function watchViewport(on) {
				const vv = window.visualViewport;
				if (on && vv && !viewport) {
					viewport = vv;
					vv.addEventListener("resize", keepVisible);
				} else if (!on && viewport) {
					viewport.removeEventListener("resize", keepVisible);
					viewport = null;
				}
			}
			function isOpen() {
				return !!el.value?.open;
			}
			/** Show it modal; focus goes to the heading, so no keyboard pops up. */
			function open() {
				if (!isOpen()) el.value.showModal();
				shown = true;
				live.value = "";
				nextTick(() => {
					title.value?.focus();
					if (body.value) body.value.scrollTop = 0;
				});
				watchViewport(props.coarse);
			}
			/**
			* Done, the close button, Esc, or the grid (its view went wide): commit what is typed, then close. `closed`
			* goes out at once: `close()` has just put focus back on the card the dialog opened from, and the grid
			* moves it to the current row's card in the same task (the `close` event comes a task later).
			*/
			function close() {
				if (isOpen()) {
					flush();
					el.value.close();
					finish();
				}
			}
			/** Once per opening: also the `close` event's, for a close that didn't go through `close()`. */
			function finish() {
				if (!shown) return;
				shown = false;
				dirty.clear();
				watchViewport(false);
				emit("closed");
			}
			onBeforeUnmount(() => watchViewport(false));
			__expose({
				open,
				close,
				isOpen
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("dialog", {
					ref_key: "el",
					ref: el,
					class: "anwp-sheet__form",
					"aria-labelledby": __props.id + "-ft",
					onCancel: withModifiers(close, ["prevent"]),
					onClose: finish,
					onInput,
					onChange,
					onFocusin: onFocusIn
				}, [__props.row ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					createBaseVNode("div", _hoisted_2$10, [createBaseVNode("h2", {
						id: __props.id + "-ft",
						ref_key: "title",
						ref: title,
						tabindex: "-1"
					}, toDisplayString(unref(format)(__props.strings.formTitle, {
						row: __props.index + 1,
						count: __props.count
					})), 9, _hoisted_3$9), createBaseVNode("button", {
						type: "button",
						class: "anwp-sheet__fx",
						"aria-label": __props.strings.close,
						onClick: close
					}, [..._cache[2] || (_cache[2] = [createBaseVNode("span", {
						class: "dashicons dashicons-no-alt",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_4$9)]),
					createBaseVNode("div", {
						ref_key: "body",
						ref: body,
						class: "anwp-sheet__fbody"
					}, [__props.result ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(["anwp-sheet__fres", "is-" + __props.chip[0]])
					}, [
						createBaseVNode("span", { class: normalizeClass(["anwp-sheet__chip", "is-" + __props.chip[0]]) }, [createBaseVNode("span", {
							class: normalizeClass(["dashicons", "dashicons-" + __props.chip[1]]),
							"aria-hidden": "true"
						}, null, 2), createTextVNode(toDisplayString(__props.strings.states[__props.result.state]), 1)], 2),
						__props.result.note || __props.result.message ? (openBlock(), createElementBlock("span", _hoisted_5$8, toDisplayString(__props.result.note || __props.result.message), 1)) : createCommentVNode("", true),
						(openBlock(true), createElementBlock(Fragment, null, renderList(__props.result.links, (link) => {
							return openBlock(), createElementBlock("a", {
								key: link.url,
								href: link.url,
								target: "_blank",
								rel: "noopener noreferrer"
							}, toDisplayString(link.label), 9, _hoisted_6$8);
						}), 128))
					], 2)) : createCommentVNode("", true), createBaseVNode("div", _hoisted_7$7, [(openBlock(true), createElementBlock(Fragment, null, renderList(fields.value, (field) => {
						return openBlock(), createElementBlock("div", {
							key: field.col.name,
							class: normalizeClass(["anwp-sheet__f", { "is-half": field.half }])
						}, ["check" === field.kind ? (openBlock(), createElementBlock("label", _hoisted_8$7, [createBaseVNode("input", {
							id: field.id,
							type: "checkbox",
							checked: field.on,
							"data-f": field.c,
							"aria-invalid": field.invalid,
							"aria-describedby": field.note ? field.id + "-e" : void 0
						}, null, 8, _hoisted_9$7), createTextVNode(toDisplayString(field.title), 1)])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("label", {
							for: field.id,
							class: "anwp-sheet__flabel"
						}, ["ro" === field.kind ? (openBlock(), createElementBlock("span", _hoisted_11$7)) : createCommentVNode("", true), createTextVNode(toDisplayString(field.title), 1)], 8, _hoisted_10$7), "select" === field.kind ? (openBlock(), createElementBlock("select", mergeProps({
							key: 0,
							ref_for: true
						}, field.attrs, { value: field.at }), [
							_cache[3] || (_cache[3] = createBaseVNode("option", { value: "" }, null, -1)),
							null !== field.keep ? (openBlock(), createElementBlock("option", _hoisted_13$6, toDisplayString(unref(format)(__props.strings.notInListOption, { value: field.keep })), 1)) : createCommentVNode("", true),
							(openBlock(true), createElementBlock(Fragment, null, renderList(field.options, (option, i) => {
								return openBlock(), createElementBlock("option", {
									key: i,
									value: String(i)
								}, toDisplayString(option.label), 9, _hoisted_14$6);
							}), 128))
						], 16, _hoisted_12$6)) : "textarea" === field.kind ? (openBlock(), createElementBlock("textarea", mergeProps({
							key: 1,
							ref_for: true
						}, field.attrs, {
							rows: "3",
							value: field.text
						}), null, 16, _hoisted_15$6)) : (openBlock(), createElementBlock("input", mergeProps({
							key: 2,
							ref_for: true
						}, field.attrs, { value: field.text }), null, 16, _hoisted_16$6))], 64)), field.note ? (openBlock(), createElementBlock("div", {
							key: 2,
							id: field.id + "-e",
							class: normalizeClass(["anwp-sheet__ferr", "is-" + field.note.level])
						}, [createBaseVNode("span", {
							class: normalizeClass(["dashicons", "info" === field.note.level ? "dashicons-lock" : "dashicons-warning"]),
							"aria-hidden": "true"
						}, null, 2), createBaseVNode("span", null, toDisplayString(field.note.text), 1)], 10, _hoisted_17$5)) : createCommentVNode("", true)], 2);
					}), 128))])], 512),
					createBaseVNode("div", _hoisted_18$5, [
						createBaseVNode("button", {
							type: "button",
							class: "anwp-sheet__btn",
							"aria-disabled": !__props.hasPrev || void 0,
							onClick: _cache[0] || (_cache[0] = ($event) => move(-1))
						}, [_cache[4] || (_cache[4] = createBaseVNode("span", {
							class: "anwp-sheet__farrow dashicons dashicons-arrow-left-alt2",
							"aria-hidden": "true"
						}, null, -1)), createTextVNode(toDisplayString(__props.strings.previous), 1)], 8, _hoisted_19$5),
						createBaseVNode("button", {
							type: "button",
							class: "anwp-sheet__btn",
							"aria-disabled": !__props.hasNext || void 0,
							onClick: _cache[1] || (_cache[1] = ($event) => move(1))
						}, [createTextVNode(toDisplayString(__props.strings.next), 1), _cache[5] || (_cache[5] = createBaseVNode("span", {
							class: "anwp-sheet__farrow dashicons dashicons-arrow-right-alt2",
							"aria-hidden": "true"
						}, null, -1))], 8, _hoisted_20$5),
						createBaseVNode("button", {
							type: "button",
							class: "anwp-sheet__btn is-primary",
							onClick: close
						}, toDisplayString(__props.strings.done), 1)
					]),
					createBaseVNode("div", _hoisted_21$5, toDisplayString(live.value), 1)
				], 64)) : createCommentVNode("", true)], 40, _hoisted_1$11);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetPaste.vue
	var _hoisted_1$10 = ["aria-labelledby"];
	var _hoisted_2$9 = { class: "anwp-sheet__fhead" };
	var _hoisted_3$8 = ["id"];
	var _hoisted_4$8 = ["aria-label"];
	var _hoisted_5$7 = { class: "anwp-sheet__fbody" };
	var _hoisted_6$7 = ["id"];
	var _hoisted_7$6 = { class: "anwp-sheet__pcols" };
	var _hoisted_8$6 = [
		"aria-label",
		"value",
		"aria-describedby"
	];
	var _hoisted_9$6 = ["id"];
	var _hoisted_10$6 = { class: "anwp-sheet__ffoot" };
	var _hoisted_11$6 = ["aria-disabled"];
	var _sfc_main$10 = {
		__name: "AnwpSheetPaste",
		props: {
			/** The grid's id prefix. */
			id: {
				type: String,
				required: true
			},
			/** The visible data columns, in order. */
			columns: {
				type: Array,
				required: true
			},
			/** Row number of the last non-blank row (0 = none): the rows go after it. */
			after: {
				type: Number,
				default: 0
			},
			strings: {
				type: Object,
				required: true
			},
			coarse: {
				type: Boolean,
				default: false
			}
		},
		emits: ["add", "closed"],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* AnWP Sheet - the paste box (PLAN.md Phase 4 T9, board PhonePaste).
			*
			* A phone has no Ctrl+V and no cell range to paste onto, so the row form pastes through this modal box.
			* Paste (the bar button) tries the async clipboard - HTML first, like the menu's Paste - and fills the box;
			* refused or missing, the box stays empty for a long-press paste. The box's own `paste` event goes through
			* `dom/clipboard.js` as well, so Excel / Sheets quoting and in-cell line breaks survive: the box shows the
			* rows as TSV (quoted where needed) and is read back with `parseTSV`. "Add N Rows" hands the matrix to the
			* grid, which pastes it after the last non-blank row through its paste pipeline (rule 5: one undo step).
			*/
			const props = __props;
			const emit = __emit;
			const el = /* @__PURE__ */ ref(null);
			const title = /* @__PURE__ */ ref(null);
			const box = /* @__PURE__ */ ref(null);
			const text = /* @__PURE__ */ ref("");
			/** Its content renders only while open (no live region or buttons in a closed dialog, like AnwpSheetForm's `row`). */
			const on = /* @__PURE__ */ ref(false);
			/**
			* Our own copied keys (D8) of the last paste, while the box still holds exactly that paste: `{text, raw}`.
			* Typing in the box drops them (the rows are read as typed).
			*/
			let kept = null;
			/** Open, and `closed` not sent yet. */
			let shown = false;
			/** Bumped on every opening: a clipboard read that resolves after a close or a new opening is dropped. */
			let turn = 0;
			/** The box as rows: blank lines dropped (they would add nothing); `raw` while the box is one paste of ours. */
			const clip = computed(() => {
				const all = parseTSV(text.value);
				const keep = kept?.text === text.value ? kept.raw : null;
				const rows = [];
				const raw = keep ? [] : null;
				all.forEach((cells, r) => {
					if (cells.some((cell) => "" !== cell)) {
						rows.push(cells);
						raw?.push(keep[r] || []);
					}
				});
				return {
					rows,
					raw
				};
			});
			/** The summary around its bold row count: "<strong>4 rows</strong>, 5 of 8 columns. They go after row 6." */
			const summary = computed(() => {
				const count = clip.value.rows.length;
				const width = clip.value.rows[0]?.length ?? 0;
				const total = props.columns.length;
				let line = format(props.strings.pasteSummary, {
					used: Math.min(width, total),
					total
				}) + " " + format(props.strings.pasteAfter, {
					count,
					row: props.after
				});
				if (width > total) line += " " + format(props.strings.pasteExtra, { count: width - total });
				const at = line.indexOf("{rows}");
				return -1 === at ? ["", " " + line] : [line.slice(0, at), line.slice(at + 6)];
			});
			/**
			* Put parsed rows in the box at the caret: as TSV, on lines of their own. Into an empty box, our own keys
			* are kept with it.
			*/
			function insert(parsed) {
				const ta = box.value;
				if (!parsed?.rows.length || !ta) return;
				let out = toTSV(parsed.rows).replace(/\r\n/g, "\n");
				const empty = "" === ta.value;
				const start = ta.selectionStart;
				const end = ta.selectionEnd;
				if (start > 0 && "\n" !== ta.value[start - 1]) out = "\n" + out;
				if (end < ta.value.length && "\n" !== ta.value[end]) out += "\n";
				ta.setRangeText(out, start, end, "end");
				text.value = ta.value;
				kept = empty && parsed.raw ? {
					text: ta.value,
					raw: parsed.raw
				} : null;
			}
			/** The box's own paste (a long-press Paste, Ctrl+V): `clipboardData`, HTML first (A1). */
			function onPaste(e) {
				e.preventDefault();
				insert(readClipboard(e.clipboardData));
			}
			function add() {
				const rows = clip.value.rows;
				if (!rows.length) return;
				const out = {
					rows,
					raw: clip.value.raw
				};
				close();
				emit("add", out);
			}
			function isOpen() {
				return !!el.value?.open;
			}
			/**
			* Show it, empty. With `read`, the clipboard is read right away (call it inside the tap that asked for it:
			* the browser may ask for permission) and its rows fill the box unless something was typed meanwhile.
			* Focus: the heading on a coarse pointer (no keyboard pops up), the box otherwise (Ctrl+V works at once).
			*
			* @param {boolean} [read=true]
			*/
			function open(read = true) {
				if (!isOpen()) el.value.showModal();
				shown = true;
				on.value = true;
				text.value = "";
				kept = null;
				const mine = ++turn;
				nextTick(() => (props.coarse ? title.value : box.value)?.focus());
				if (read) readSystemClipboard().then(async (parsed) => {
					await nextTick();
					if (mine === turn && isOpen() && "" === box.value?.value) insert(parsed);
				});
			}
			/** Cancel, the close button, Esc, Add, or the grid: close without a write. `closed` goes out at once (as in AnwpSheetForm). */
			function close() {
				if (isOpen()) {
					el.value.close();
					finish();
				}
			}
			/** Once per opening: also the `close` event's, for a close that didn't go through `close()`. */
			function finish() {
				if (!shown) return;
				shown = false;
				on.value = false;
				turn++;
				emit("closed");
			}
			__expose({
				open,
				close,
				isOpen
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("dialog", {
					ref_key: "el",
					ref: el,
					class: "anwp-sheet__form anwp-sheet__paste",
					"aria-labelledby": __props.id + "-pt",
					onCancel: withModifiers(close, ["prevent"]),
					onClose: finish
				}, [on.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					createBaseVNode("div", _hoisted_2$9, [createBaseVNode("h2", {
						id: __props.id + "-pt",
						ref_key: "title",
						ref: title,
						tabindex: "-1"
					}, toDisplayString(__props.strings.pasteTitle), 9, _hoisted_3$8), createBaseVNode("button", {
						type: "button",
						class: "anwp-sheet__fx",
						"aria-label": __props.strings.close,
						onClick: close
					}, [..._cache[1] || (_cache[1] = [createBaseVNode("span", {
						class: "dashicons dashicons-no-alt",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_4$8)]),
					createBaseVNode("div", _hoisted_5$7, [
						createBaseVNode("p", {
							id: __props.id + "-pi",
							class: "anwp-sheet__pintro"
						}, toDisplayString(__props.strings.pasteIntro), 9, _hoisted_6$7),
						createBaseVNode("div", _hoisted_7$6, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (col) => {
							return openBlock(), createElementBlock("span", { key: col.name }, toDisplayString(col.title ?? col.name), 1);
						}), 128))]),
						createBaseVNode("textarea", {
							ref_key: "box",
							ref: box,
							class: "anwp-sheet__pbox",
							"aria-label": __props.strings.pasteBox,
							value: text.value,
							"aria-describedby": __props.id + "-pi " + __props.id + "-ps",
							spellcheck: "false",
							autocomplete: "off",
							autocapitalize: "off",
							wrap: "off",
							onInput: _cache[0] || (_cache[0] = ($event) => text.value = $event.target.value),
							onPaste
						}, null, 40, _hoisted_8$6),
						createBaseVNode("p", {
							id: __props.id + "-ps",
							class: "anwp-sheet__psum",
							"aria-live": "polite"
						}, [clip.value.rows.length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
							createTextVNode(toDisplayString(summary.value[0]), 1),
							createBaseVNode("strong", null, toDisplayString(unref(format)(__props.strings.pasteRowCount, { count: clip.value.rows.length })), 1),
							createTextVNode(toDisplayString(summary.value[1]), 1)
						], 64)) : createCommentVNode("", true)], 8, _hoisted_9$6)
					]),
					createBaseVNode("div", _hoisted_10$6, [createBaseVNode("button", {
						type: "button",
						class: "anwp-sheet__btn",
						onClick: close
					}, toDisplayString(__props.strings.cancel), 1), createBaseVNode("button", {
						type: "button",
						class: "anwp-sheet__btn is-primary",
						"aria-disabled": !clip.value.rows.length || void 0,
						onClick: add
					}, toDisplayString(unref(format)(__props.strings.pasteAdd, { count: clip.value.rows.length })), 9, _hoisted_11$6)])
				], 64)) : createCommentVNode("", true)], 40, _hoisted_1$10);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheet.vue
	var _hoisted_1$9 = ["dir"];
	var _hoisted_2$8 = [
		"aria-label",
		"aria-rowcount",
		"aria-colcount"
	];
	var _hoisted_3$7 = {
		class: "anwp-sheet__h anwp-sheet__corner",
		role: "columnheader",
		"aria-colindex": "1",
		"data-corner": ""
	};
	var _hoisted_4$7 = [
		"aria-colindex",
		"data-h",
		"title"
	];
	var _hoisted_5$6 = {
		key: 0,
		class: "dashicons dashicons-lock",
		"aria-hidden": "true"
	};
	var _hoisted_6$6 = { class: "anwp-sheet__ht" };
	var _hoisted_7$5 = ["aria-colindex"];
	var _hoisted_8$5 = ["aria-rowindex"];
	var _hoisted_9$5 = ["data-rn"];
	var _hoisted_10$5 = {
		key: 0,
		class: "anwp-sheet__grip dashicons dashicons-menu",
		"aria-hidden": "true"
	};
	var _hoisted_11$5 = { class: "anwp-sheet__badge" };
	var _hoisted_12$5 = { class: "anwp-sheet__rl" };
	var _hoisted_13$5 = [
		"id",
		"aria-colindex",
		"aria-selected",
		"aria-readonly",
		"aria-invalid",
		"title",
		"data-r",
		"data-c"
	];
	var _hoisted_14$5 = {
		key: 0,
		class: "anwp-sheet__lock dashicons dashicons-lock",
		"aria-hidden": "true"
	};
	var _hoisted_15$5 = { class: "anwp-sheet__sr" };
	var _hoisted_16$5 = {
		key: 2,
		class: "anwp-sheet__ph"
	};
	var _hoisted_17$4 = {
		key: 0,
		class: "anwp-sheet__mark",
		"aria-hidden": "true"
	};
	var _hoisted_18$4 = { class: "anwp-sheet__sr" };
	var _hoisted_19$4 = {
		key: 5,
		class: "anwp-sheet__cbtn",
		"data-cbtn": "",
		"aria-hidden": "true"
	};
	var _hoisted_20$4 = [
		"id",
		"aria-colindex",
		"aria-selected",
		"aria-haspopup",
		"data-r",
		"data-c"
	];
	var _hoisted_21$4 = {
		key: 0,
		class: "anwp-sheet__rlinks"
	};
	var _hoisted_22$4 = ["href"];
	var _hoisted_23$4 = {
		key: 1,
		class: "anwp-sheet__more dashicons dashicons-arrow-down-alt2",
		"aria-hidden": "true"
	};
	var _hoisted_24$4 = {
		key: 1,
		class: "anwp-sheet__rmsg is-pending"
	};
	var _hoisted_25$4 = ["data-handle"];
	var _hoisted_26$4 = ["data-handle"];
	var _hoisted_27$4 = ["aria-rowindex"];
	var _hoisted_28$4 = [
		"id",
		"aria-colindex",
		"aria-selected",
		"data-c"
	];
	var _hoisted_29$3 = {
		key: 0,
		class: "anwp-sheet__agg"
	};
	var _hoisted_30$3 = ["aria-colindex"];
	var _hoisted_31$3 = ["aria-rowindex"];
	var _hoisted_32$3 = ["data-f"];
	var _hoisted_33$3 = {
		key: 0,
		class: "anwp-sheet__agg"
	};
	var _hoisted_34$3 = [
		"id",
		"aria-colindex",
		"aria-selected",
		"data-f",
		"data-c"
	];
	var _hoisted_35$3 = {
		key: 0,
		class: "anwp-sheet__agg"
	};
	var _hoisted_36$3 = ["aria-colindex"];
	var _hoisted_37$3 = [
		"wrap",
		"inputmode",
		"enterkeyhint",
		"aria-label",
		"role",
		"aria-haspopup",
		"aria-autocomplete",
		"aria-expanded",
		"aria-controls",
		"aria-activedescendant"
	];
	var _hoisted_38$3 = ["hidden", "aria-label"];
	var _hoisted_39$3 = { class: "anwp-sheet__ghost-t" };
	var _hoisted_40$2 = { class: "anwp-sheet__drag-n" };
	var _hoisted_41$2 = { class: "anwp-sheet__drag-a" };
	var _hoisted_42$2 = { class: "anwp-sheet__drag-b" };
	var _hoisted_43$2 = {
		class: "anwp-sheet__sr",
		"aria-live": "polite"
	};
	var _hoisted_44$1 = {
		class: "anwp-sheet__sr",
		"aria-live": "assertive"
	};
	var instances = 0;
	function nextInstance() {
		return ++instances;
	}
	var _sfc_main$9 = {
		__name: "AnwpSheet",
		props: {
			rows: {
				type: Array,
				default: () => []
			},
			columns: {
				type: Array,
				required: true
			},
			minRows: {
				type: Number,
				default: 1
			},
			strings: {
				type: Object,
				default: () => ({})
			},
			dir: {
				type: String,
				default: "ltr"
			},
			height: {
				type: String,
				default: "480px"
			},
			result: {
				type: Boolean,
				default: false
			},
			/** Day / month order of pasted year-last dates (D7) - the consumer's "Dates in my data" select. */
			dateOrder: {
				type: String,
				default: "auto"
			},
			/** First day of the calendar week, 0 = Sunday (WP `start_of_week`; its default is Monday). */
			weekStart: {
				type: Number,
				default: 1
			},
			/** Touch sizing (44px rows, no keyboard until an edit): null = follow `(pointer: coarse)`. */
			coarse: {
				type: Boolean,
				default: null
			},
			/** Row form (T7): below this root width the grid shows one card per non-blank row instead of its cells; 0 = never. */
			formBelow: {
				type: Number,
				default: 600
			},
			/**
			* G1: the row header's content, `( row ) => { label, badge }` (a player: name + shirt number), in place of the
			* row number. It stays the `rowheader` (a screen reader names the row with each cell); copy never includes it.
			*/
			rowHeader: {
				type: Function,
				default: null
			},
			/** The row header's width with `rowHeader`, px (board 200). */
			rowHeaderWidth: {
				type: Number,
				default: 200
			},
			/** G2: header titles wrap to 2-3 lines in a taller header (narrow stat columns). */
			wrapHeaders: {
				type: Boolean,
				default: false
			},
			/**
			* G3: the rows are the consumer's (a lineup): the grid never adds, inserts or deletes one - no Tab-at-the-end
			* row, no insert / delete keys or menu items, no paste box, no `minRows` padding; a paste taller than the rows
			* is cut at the last row with a message. Delete / Backspace still clear cells.
			*/
			fixedRows: {
				type: Boolean,
				default: false
			},
			/**
			* D26: a read-only totals row pinned to the grid's bottom, with `fixedRows` and 2+ rows only. Per column
			* `total: 'sum' | 'avg' | 'none'` (default sum; only `number` columns total) and `digits`. Arrows, Ctrl+↓,
			* PageDown and clicks reach it; ranges, copy, paste, Tab and edits never do. Never in `rows` or `change`.
			*/
			totals: {
				type: Boolean,
				default: false
			},
			/**
			* G6: the consumer's read-only rows under the totals row, shown with it only (FL: the Team line = goalkeepers +
			* field players): `[ { label, tag, values: { [name]: value }, notes: { [name]: { level, message } } } ]`. `tag` =
			* a muted word after the label. Same keys and roles as the totals row; an `avg` column gets its tag. A note is
			* the cell's message while it's active; `warn` (anything but `info`) adds the amber corner. Never in `rows`,
			* `change`, a copy or the row form.
			*/
			footRows: {
				type: Array,
				default: () => []
			},
			/**
			* G6: `( column, total ) => { level, message } | null` per totals cell, `total` = its `computeTotals()` entry
			* (`kind`, `value`, `count`, `bad`). A note replaces the cell's own message; `warn` (anything but `info`) adds
			* the amber corner.
			*/
			totalNotes: {
				type: Function,
				default: null
			},
			/**
			* G7: the rows can be moved - Alt+Shift+↑ / ↓ (the range's rows, one row; Option on macOS), "Move N rows up / down"
			* in the context menu, and a drag on a selected row's number (whole rows selected; mouse only - touch has the
			* long-press menu). Each move is one undo step and the selection moves with the rows. Not in the row form.
			*/
			reorder: {
				type: Boolean,
				default: false
			},
			/**
			* G9: the first N view columns stay in view while the rest scroll sideways (beside the row numbers), with a frame
			* line at their edge and a shadow once scrolled - the result column's look. Keys, selection, ranges, copy / paste
			* and the row form are unchanged; a pinned cell never scrolls the grid sideways to come into view. The scroller's
			* `scroll-padding-inline-start` keeps the browser's own scroll-into-view (find in page) clear of them.
			*/
			pinStart: {
				type: Number,
				default: 0
			},
			/**
			* G10 (D45): `( changes, rows ) => [ { rid, col, value } ]` - cells one action fills from another (SW: Club Home
			* fills Venue). Called on every action that writes cells (typing, paste, the paste box, fill down, a pick, the
			* row form, Clear), with its changes `{ rid, col, before, after }` and the rows as they will be. The writes join
			* the action: one undo step, one `change`. Values are stored as is; read-only cells, cells the action wrote itself
			* and unknown columns are skipped, and derived writes don't call `derive` again. Never mutate `rows`.
			*/
			derive: {
				type: Function,
				default: null
			},
			/**
			* G11 (D46): `( row ) => boolean` - false keeps the row on Ctrl+- / "Delete rows" (SW: a finished match). The
			* rest of the range goes, and the live region says how many stayed; a range of kept rows only shows the
			* `deleteBlocked` message, and greys "Delete rows" in the menu (picking it still says why).
			*/
			canDeleteRow: {
				type: Function,
				default: null
			},
			/**
			* `( row, name ) => null | { kind: 'staged', label?, title? }` - a cell the consumer staged and hasn't saved (an AI
			* suggestion, an import): a lilac tint, and `label` ("AI") as a small mark at the cell's end; `title` = its
			* tooltip and screen-reader words (default `strings.staged`). A pure function of the row, so it survives a row
			* reload and undo (`setCellState()` flags don't). An error / warn flag wins over it. The row form's card and
			* field get the tint too.
			*/
			cellMark: {
				type: Function,
				default: null
			}
		},
		emits: [
			"update:rows",
			"change",
			"selection-change",
			"end-reached"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* AnWP Sheet - the grid component.
			*
			* PLAN.md "Data API", "Rendering, a11y, size", A3-A8. One textarea (the focus input) owns every key,
			* clipboard and IME event and turns into the editor in place; it sits on the active cell, invisible
			* until an edit starts, so an IME candidate window opens next to the cell. No document-level listeners:
			* everything goes through the textarea or the scroll container.
			*
			* Rows: hand them in as a new array (`v-model:rows`), never mutate one in place - hold them in a
			* `shallowRef` on the consumer side. Each change emits a new array whose rows carry a stable `_rid`.
			*/
			const props = __props;
			/**
			* `end-reached` ( `{ rows }` ): the last visible row is within OVERSCAN rows of the end (also when the rows don't fill
			* the view) - the consumer loads its next server window and hands it to `appendRows()`. Sent once per row count:
			* again only after the rows grew or a new array was loaded. Grid view only (not the row form).
			*/
			const emit = __emit;
			const RESULT_W = 250;
			const DEFAULT_W = 150;
			/** Fastest drag auto-scroll, px per frame. */
			const SCROLL_MAX = 40;
			/** The key commands that work on the totals row (D26): moves, Esc, undo / redo. */
			const TOTAL_COMMANDS = [
				"move",
				"home",
				"page",
				"collapse",
				"undo",
				"redo"
			];
			/** Row result state -> [chip modifier, dashicon]. */
			const CHIPS = {
				pending: ["neutral", "clock"],
				processing: ["info", "update"],
				created: ["ok", "yes"],
				updated: ["info", "update"],
				skipped: ["neutral", "minus"],
				error: ["bad", "warning"],
				stale: ["warn", "edit"]
			};
			const uid = "anwp-sheet-" + nextInstance();
			const mac = "undefined" !== typeof navigator && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || "");
			const root = /* @__PURE__ */ ref(null);
			const scroller = /* @__PURE__ */ ref(null);
			const head = /* @__PURE__ */ ref(null);
			const body = /* @__PURE__ */ ref(null);
			const input = /* @__PURE__ */ ref(null);
			const menu = /* @__PURE__ */ ref(null);
			const resultPop = /* @__PURE__ */ ref(null);
			const noteEl = /* @__PURE__ */ ref(null);
			const foot = /* @__PURE__ */ ref(null);
			const ghostEl = /* @__PURE__ */ ref(null);
			const listEl = /* @__PURE__ */ ref(null);
			const t = computed(() => mergeStrings(props.strings));
			const viewCols = computed(() => props.columns.filter((col) => false !== col.visible));
			const allNames = computed(() => props.columns.map((col) => col.name));
			/** The result column's view index (after the data columns), -1 without one. It is a real, read-only column. */
			const resultCol = computed(() => props.result ? viewCols.value.length : -1);
			const store = createRowStore({
				getColumns: () => props.columns,
				getContext: () => ({ dateOrder: props.dateOrder })
			});
			/** D26: the totals row - `totals` on a fixed-row grid with 2+ rows (one row would only repeat itself). */
			const showTotals = computed(() => {
				store.version.value;
				return props.totals && props.fixedRows && store.rows.length >= 2;
			});
			/**
			* The totals row's view index (after the data rows), -1 without one. Arrows reach it; ranges never do. Reads the
			* version itself: a lineup that grows from 6 to 7 rows leaves `showTotals` true, so it alone wouldn't recompute.
			*/
			const totalRow = computed(() => {
				store.version.value;
				return showTotals.value ? store.rows.length : -1;
			});
			/** Per view column `{ kind, value, count, bad }` (core/totals.js), following every commit, paste and undo. */
			const totalsData = computed(() => {
				store.version.value;
				return showTotals.value ? computeTotals(store.rows, viewCols.value) : [];
			});
			/** G6: the consumer's rows under the totals row, shown with it only. */
			const footList = computed(() => showTotals.value && Array.isArray(props.footRows) ? props.footRows.filter((f) => f && "object" === typeof f) : []);
			/** The rows pinned to the bottom edge: the totals row + the foot rows, 0 without totals. */
			const footCount = computed(() => showTotals.value ? 1 + footList.value.length : 0);
			/** G6: the consumer's note per totals cell (`totalNotes`), null where it has none. */
			const totalMarks = computed(() => props.totalNotes ? totalsData.value.map((total, c) => asNote(props.totalNotes(viewCols.value[c], total))) : []);
			const sel = /* @__PURE__ */ shallowRef(createSelection());
			const mode = /* @__PURE__ */ ref(MODE_NAVIGATE);
			const editing = computed(() => MODE_NAVIGATE !== mode.value);
			const focused = /* @__PURE__ */ ref(false);
			const menuItems = /* @__PURE__ */ shallowRef([]);
			const popRid = /* @__PURE__ */ ref(null);
			const note = /* @__PURE__ */ ref(null);
			const polite = /* @__PURE__ */ ref("");
			const assertive = /* @__PURE__ */ ref("");
			let released = false;
			const MODIFIER_KEYS = [
				"Shift",
				"Control",
				"Alt",
				"Meta",
				"AltGraph",
				"CapsLock"
			];
			const rowHeight = /* @__PURE__ */ ref(32);
			const viewportH = /* @__PURE__ */ ref(480);
			/** The scroller's inner width (no scrollbar), for `grow` columns. */
			const viewWidth = /* @__PURE__ */ ref(0);
			const win = /* @__PURE__ */ shallowRef({
				start: 0,
				end: 60
			});
			let scrollTop = 0;
			let editCell = null;
			let lastLoaded = null;
			/** The row count `end-reached` was last sent for (-1 = not sent for these rows yet). */
			let endSentAt = -1;
			let drag = null;
			/** G7 drag (board ManualStatsStates `mv-drag`): the dragged rows `{ top, bottom }` (greyed), null while none. */
			const moving = /* @__PURE__ */ shallowRef(null);
			/** The drop line's place - the gap above row N (N = rows: below the last) - or -1 where the rows wouldn't move. */
			const moveDrop = /* @__PURE__ */ ref(-1);
			/** The ghost at the pointer: its element, rows (`{ n, a, b }`) and viewport position. */
			const moveEl = /* @__PURE__ */ ref(null);
			const moveGhost = /* @__PURE__ */ shallowRef([]);
			const moveAt = /* @__PURE__ */ shallowRef({
				left: 0,
				top: 0
			});
			/** Pointer travel (px) before a press on a selected row number becomes a drag; less is a click. */
			const MOVE_SLOP = 4;
			/** Rows the ghost lists at most. */
			const GHOST_ROWS = 5;
			let frame = 0;
			let autoFrame = 0;
			let popScroll = "";
			let pageFrame = 0;
			/** The page-scroll listener is on (watchPage()). */
			let pageWatch = false;
			/** The editor's typing filter (mask / duration, P1) and its text after the last input: `{ filter, last }`. */
			let typing = null;
			/** The mask's hint after the editor's text: `{ text, rest }` (boards: edit-mask `2003-0` + `_-__`). */
			const ghost = /* @__PURE__ */ shallowRef(null);
			let resizeObs = null;
			/** The open dropdown list (P5): `{ entries, total, active, selected, keep }`, null while closed. */
			const list = /* @__PURE__ */ shallowRef(null);
			const listId = uid + "-list";
			/** Enter / Tab with the list open: the commit stores the highlighted option's key (rule 4). */
			let pickOnCommit = false;
			/** A press on the cell button: its release opens the list (rule 5). */
			let buttonDown = false;
			/** A press on a checkbox cell's box (`{row, col}`): its release on the same box toggles it. */
			let boxDown = null;
			/** Option moves for PageUp / PageDown in the list (its view height). */
			const LIST_PAGE = 8;
			/** The open date / time picker (P6): its kind follows the active column. */
			const calOpen = /* @__PURE__ */ ref(false);
			const calId = uid + "-cal";
			const calEl = /* @__PURE__ */ ref(null);
			/** Language of the picker's month and weekday names: the page's (read once mounted). */
			const lang = /* @__PURE__ */ ref(void 0);
			/** Column types with a picker, and the cell button's dashicon per type (board `sh-cbtn`). */
			const BUTTONS = {
				dropdown: "arrow-down-alt2",
				date: "calendar-alt",
				datetime: "calendar-alt",
				time: "clock"
			};
			/** `(pointer: coarse)`, followed live (its own `change` listener, not a document one). */
			const coarseAuto = /* @__PURE__ */ ref(false);
			const isCoarse = computed(() => props.coarse ?? coarseAuto.value);
			let coarseQuery = null;
			/** T7: the root's width (its ResizeObserver) and the row form below `formBelow` - a view of the same store (rule 6). */
			const rootWidth = /* @__PURE__ */ ref(0);
			const rowForm = computed(() => props.formBelow > 0 && rootWidth.value > 0 && rootWidth.value < props.formBelow);
			const cardsEl = /* @__PURE__ */ ref(null);
			/** T8: the edit dialog and the id of the row it shows (by id: an insert above doesn't move it to another row). */
			const formEl = /* @__PURE__ */ ref(null);
			const formRid = /* @__PURE__ */ ref(null);
			/** T9: the paste box, and who opened it ('bar' = the cards' Paste: focus goes back there). */
			const pasteEl = /* @__PURE__ */ ref(null);
			let pasteFrom = null;
			/** A touch press waiting for its release (T1): `{ id, x, y, t, scroll, hit, noEdit, menu }`. */
			let press = null;
			/** Cancel the next `touchend`: after a long-press (iOS clicks under the menu, A10) or a tap that opened the editor. */
			let swallowTouchEnd = false;
			/** The on-screen keyboard is up: the focus input's inputmode isn't `none` (rule 4). */
			let keyboardUp = false;
			/** The on-screen keyboard per column type while editing (T6, D19: durations type `.` as the colon). */
			const KEYPADS = {
				number: "decimal",
				duration: "decimal"
			};
			/** T5: the native date / time input is the editor (coarse pointer + a picker column). */
			const nativeEl = /* @__PURE__ */ ref(null);
			const native = /* @__PURE__ */ ref(false);
			/** Its value when it opened: closing it unchanged writes nothing (a value it can't show opens it empty). */
			let nativeStart = "";
			/** Blank rows the grid pads to: `minRows` (at least one), none with `fixedRows` - an empty lineup stays empty. */
			function padTo() {
				return props.fixedRows ? 0 : Math.max(1, props.minRows);
			}
			watch(() => props.rows, (rows) => {
				if (/* @__PURE__ */ toRaw(rows) === lastLoaded) return;
				if (store.load(rows, padTo())) {
					lastLoaded = store.rows;
					emit("update:rows", store.rows);
				} else lastLoaded = /* @__PURE__ */ toRaw(rows);
				endSentAt = -1;
				nextTick(checkEnd);
				editCell = null;
				mode.value = MODE_NAVIGATE;
				closeList();
				closeNative();
				sel.value = keepSel(sel.value);
			}, { immediate: true });
			watch([viewCols, () => props.result], () => {
				if (editCell && isReadOnly(store.indexOf(editCell.rid), editCell.c)) cancelEdit();
				sel.value = keepSel(sel.value);
			});
			watch(footCount, () => {
				sel.value = keepSel(sel.value);
			});
			watch(() => props.wrapHeaders, () => nextTick(measure));
			watch(() => props.columns, () => store.recheck());
			watch(() => props.dateOrder, () => {
				const changes = [];
				for (const [key, flag] of store.cellStates.value) {
					const at = key.indexOf(":");
					const rid = key.slice(0, at);
					const name = key.slice(at + 1);
					const row = store.rows[store.indexOf(rid)];
					const col = props.columns.find((column) => column.name === name);
					if ("ambiguousDate" === flag.code && row && col) changes.push({
						rid,
						col: name,
						before: row[name],
						after: parseInput(col, row[name], row, { dateOrder: props.dateOrder }).value
					});
				}
				if (!commitSteps([{
					type: "cells",
					changes
				}])) store.recheck();
			});
			const rowCount = computed(() => {
				store.version.value;
				return store.rows.length;
			});
			const leadWidth = computed(() => props.rowHeader ? props.rowHeaderWidth : Math.max(40, 20 + 8 * String(rowCount.value).length));
			/**
			* Column widths, px. A column with `grow: true` takes the frame's spare width (shared by the growing columns, the
			* last one gets the rounding) - in JS, not as a CSS `fr` track, so the editor, the range outline and the handles
			* (all placed from `colStarts`) stay on the cells.
			*/
			const colWidths = computed(() => {
				const base = viewCols.value.map((col) => Number(col.width) || DEFAULT_W);
				const grow = viewCols.value.flatMap((col, i) => true === col.grow ? [i] : []);
				const spare = viewWidth.value - leadWidth.value - base.reduce((sum, w) => sum + w, 0) - (props.result ? RESULT_W : 0);
				if (!grow.length || spare <= 0) return base;
				const each = Math.floor(spare / grow.length);
				grow.forEach((i, k) => {
					base[i] += k === grow.length - 1 ? spare - each * (grow.length - 1) : each;
				});
				return base;
			});
			const colStarts = computed(() => colWidths.value.reduce((out, w) => [...out, out[out.length - 1] + w], [leadWidth.value]));
			const totalWidth = computed(() => colStarts.value[colStarts.value.length - 1] + (props.result ? RESULT_W : 0));
			/** G9: pinned view columns (`pinStart`, at most every column), their width, and each one's sticky offset. */
			const pinCount = computed(() => Math.min(Math.max(0, Math.floor(Number(props.pinStart) || 0)), viewCols.value.length));
			const pinWidth = computed(() => colStarts.value[pinCount.value] - leadWidth.value);
			const pinStyles = computed(() => colStarts.value.slice(0, pinCount.value).map((start) => ({ insetInlineStart: start + "px" })));
			/** How far the view is scrolled sideways (px, RTL's negative scrollLeft as a distance); scrolled = the pinned edge shows its shadow. */
			const scrollX = /* @__PURE__ */ ref(0);
			const scrolledX = computed(() => 0 !== scrollX.value);
			/** G9: the pin classes of view column `c` (head, body and totals cells). */
			function pinClass(c) {
				return c < pinCount.value ? {
					"is-pin": true,
					"is-pin-end": c === pinCount.value - 1
				} : null;
			}
			const bodyHeight = computed(() => rowCount.value * rowHeight.value);
			/**
			* With a result column, an empty `minmax(0, 1fr)` track sits before it: when the data columns are narrower than
			* the frame, the spare width goes there and the result column ends at the frame's edge (board Main); otherwise
			* the track is 0 wide. The result cells are placed on the last track in CSS (`grid-column: -2`).
			*/
			const gridStyle = computed(() => ({ gridTemplateColumns: [leadWidth.value, ...colWidths.value].map((w) => w + "px").join(" ") + (props.result ? " minmax(0, 1fr) 250px" : "") }));
			/** The rows in the DOM: all of them up to VIRTUAL_MIN, else the scroll window plus the active row (A7). */
			const rendered = computed(() => {
				store.version.value;
				const all = store.rows;
				if (all.length <= 100) return all.map((row, index) => ({
					row,
					index
				}));
				const { start, end } = win.value;
				const out = [];
				for (let i = start; i < Math.min(end, all.length); i++) out.push({
					row: all[i],
					index: i
				});
				const active = sel.value.row;
				if (active < all.length && (active < start || active >= end)) out.push({
					row: all[active],
					index: active
				});
				return out;
			});
			function updateWindow() {
				const { start, end } = sliceWindow(scrollTop, viewportH.value, rowHeight.value);
				if (start !== win.value.start || end !== win.value.end) win.value = {
					start,
					end
				};
				checkEnd();
			}
			/** `end-reached`: the last visible row is within OVERSCAN rows of the end - once per row count, grid view only. */
			function checkEnd() {
				const count = store.rows.length;
				if (!count || count === endSentAt || rowForm.value || !scroller.value) return;
				if (Math.ceil((scrollTop + viewportH.value) / rowHeight.value) >= count - 10) {
					endSentAt = count;
					emit("end-reached", { rows: count });
				}
			}
			/**
			* @param {boolean} [withResult] Count the result column. Arrows, clicks and PageUp / PageDown reach it;
			*        Tab, Home / End, select-all, row selections and paste work on the data columns only.
			* @param {boolean} [withTotal]  Count the totals row (D26) and the foot rows (G6): plain arrows, Home / End along
			*        them and PageUp / PageDown reach them; every range, Tab, Enter and paste stops at the last data row.
			*/
			function gridSize(withResult = true, withTotal = false) {
				return {
					rows: Math.max(1, store.rows.length + (withTotal ? footCount.value : 0)),
					cols: Math.max(1, viewCols.value.length + (withResult && props.result ? 1 : 0))
				};
			}
			function ctx(withResult = true, withTotal = false) {
				const cols = viewCols.value;
				return {
					...gridSize(withResult, withTotal),
					isEmpty: (r, c) => -1 !== totalRow.value && r >= totalRow.value ? false : c === resultCol.value ? !store.rowStates.value.get(store.rows[r]?._rid) : isEmptyValue(store.rows[r]?.[cols[c]?.name]),
					isReadOnly,
					pageSize: Math.max(1, Math.floor(viewportH.value / rowHeight.value) - 1)
				};
			}
			/** Is the active cell (or `s`'s) on the totals row or a foot row (G6)? They share every rule: read-only, no range. */
			function onTotal(s = sel.value) {
				return -1 !== totalRow.value && s.row >= totalRow.value;
			}
			/** The pinned row the active cell (or `s`) is on: -1 = the totals row, 0.. = a foot row (G6). Only with `onTotal()`. */
			function footIndex(s = sel.value) {
				return s.row - totalRow.value - 1;
			}
			/** Is the active cell (or `s`'s) on pinned row `f` (-1 = the totals row, 0.. = a foot row)? */
			function onFoot(f, s = sel.value) {
				return onTotal(s) && footIndex(s) === f;
			}
			/** On the totals / foot rows: never the result column (they have no result). */
			function fitTotal(next) {
				return onTotal(next) && next.col >= viewCols.value.length ? createSelection(next.row, Math.max(0, viewCols.value.length - 1)) : next;
			}
			/**
			* A selection kept after the rows or columns changed: inside the grid, a single cell may stay on the totals row,
			* a range never reaches it.
			*/
			function keepSel(s) {
				return fitTotal(clampSelection(s, gridSize(true, isCollapsed(s))));
			}
			function totalId(c) {
				return uid + "-total-" + c;
			}
			function footId(f, c) {
				return uid + "-foot-" + f + "-" + c;
			}
			/** A consumer note (G6) as the grid's message `{ text, level }`: `info`, else `warn`; null without a message. */
			function asNote(note) {
				const text = "string" === typeof note?.message ? note.message : "";
				return text ? {
					text,
					level: "info" === note.level ? "info" : "warn"
				} : null;
			}
			/**
			* The active total cell's message: the consumer's note (G6), else what its value is, which cell it left out, or that
			* it has none.
			*/
			function totalNote(c) {
				const total = totalsData.value[c];
				if (!total) return null;
				if (totalMarks.value[c]) return totalMarks.value[c];
				if ("none" === total.kind) return {
					text: t.value.totalNone,
					level: "info"
				};
				if (total.bad.length) {
					const first = total.bad[0];
					const index = store.indexOf(first.rid);
					const name = headOf(store.rows[index] || {}).label || say("rowName", { row: index + 1 });
					return {
						text: say("avg" === total.kind ? "totalBadAvg" : "totalBadSum", {
							row: name,
							value: first.text,
							more: total.bad.length - 1
						}),
						level: "warn"
					};
				}
				return {
					text: "avg" === total.kind ? say("totalAvg", { count: total.count }) : t.value.totalSum,
					level: "info"
				};
			}
			function totalClass(c) {
				const total = totalsData.value[c];
				return {
					"is-num": isNumeric(viewCols.value[c]),
					"is-warn": "warn" === totalMarks.value[c]?.level || !!total && "none" !== total.kind && total.bad.length > 0,
					"is-active": onFoot(-1) && sel.value.col === c,
					...pinClass(c)
				};
			}
			/** Foot row `f`'s note on column `c` (G6), null without one. */
			function footNote(f, c) {
				return asNote(footList.value[f]?.notes?.[viewCols.value[c]?.name]);
			}
			/** Foot row `f`'s text on column `c`. */
			function footText(f, c) {
				return cellText$2(footList.value[f]?.values?.[viewCols.value[c]?.name] ?? "");
			}
			/** An `avg` column's tag on a foot row with a value, as on the totals row. */
			function footAvg(f, c) {
				return "avg" === totalKind(viewCols.value[c]) && "" !== footText(f, c).trim();
			}
			function footClass(f, c) {
				return {
					"is-num": isNumeric(viewCols.value[c]),
					"is-warn": "warn" === footNote(f, c)?.level,
					"is-active": onFoot(f) && sel.value.col === c,
					...pinClass(c)
				};
			}
			function isNumeric(col) {
				return !!col && ("number" === col.type || "duration" === col.type);
			}
			function isReadOnlyRow(col, row) {
				if ("function" === typeof col.readOnly) return !!row && !!col.readOnly(row);
				return true === col.readOnly;
			}
			/** G10: a `derive` write's target - any column of the schema (hidden ones too) that isn't read-only in that row. */
			function writableCell(row, name) {
				const col = props.columns.find((c) => c.name === name);
				return !!col && !isReadOnlyRow(col, row);
			}
			/** G11: `canDeleteRow` lets the row go (no prop = every row). */
			function deletable(row) {
				return !props.canDeleteRow || !!props.canDeleteRow(row);
			}
			/** View coordinates; a row that doesn't exist yet answers for its column only (selection.js mapPaste). */
			function isReadOnly(r, c) {
				if (c >= viewCols.value.length) return true;
				const col = viewCols.value[c];
				return !!col && isReadOnlyRow(col, store.rows[r]);
			}
			/** A row's header with `rowHeader`: `{ label, badge }` as text. */
			function headOf(row) {
				const head = props.rowHeader?.(row) || {};
				return {
					label: cellText$2(head.label),
					badge: cellText$2(head.badge)
				};
			}
			/** The row header as one line ("8 Leo Marsh"), '' without `rowHeader`: what names the row in a card or a title. */
			function headText(row) {
				if (!props.rowHeader || !row) return "";
				const head = headOf(row);
				return [head.badge, head.label].filter(Boolean).join(" ");
			}
			function cellId(rid, c) {
				return uid + "-" + rid + "-" + c;
			}
			function flagOf(row, col) {
				return store.cellStates.value.get(cellKey(row._rid, col.name)) || null;
			}
			/**
			* The consumer's staged mark on a cell (`cellMark`): `{ kind, label, title }`, or null - none, or a flag wins.
			*
			* @param {object} row
			* @param {object} col
			* @returns {object|null}
			*/
			function markOf(row, col) {
				if (!props.cellMark || !row || !col || flagOf(row, col)) return null;
				const mark = props.cellMark(row, col.name);
				if (!mark || "staged" !== mark.kind) return null;
				return {
					kind: "staged",
					label: cellText$2(mark.label ?? ""),
					title: cellText$2(mark.title ?? "") || t.value.staged
				};
			}
			/**
			* An empty cell's grey text: the column's `placeholder` (a string, or `( row ) => string` - what the row falls back
			* to). Shown only, never a value: copy, paste, fill and export read the stored value.
			*
			* @param {object} col
			* @param {object} row
			* @returns {string}
			*/
			function placeholderOf(col, row) {
				if (!col?.placeholder || !row || !isEmptyValue(row[col.name])) return "";
				return cellText$2("function" === typeof col.placeholder ? col.placeholder(row) : col.placeholder);
			}
			function colTitle(col) {
				return col ? String(col.title ?? col.name) : "";
			}
			function isDropdown(col) {
				return !!col && "dropdown" === col.type;
			}
			/** A checkbox cell's box: on / off, or `null` - not a checkbox column, or a value that isn't yes / no (shown as text). */
			function checkOf(col, row) {
				return "checkbox" === col?.type && row ? checkState(row[col.name]) : null;
			}
			/** A column with a date / time picker (P6). */
			function isPicker(col) {
				return !!col && "dropdown" !== col.type && !!BUTTONS[col.type];
			}
			/** The cell button (board `sh-cbtn`): the active dropdown / date / time cell of a focused grid, when it can be edited. */
			function hasButton(item, col, c) {
				return focused.value && !!BUTTONS[col.type] && sel.value.row === item.index && sel.value.col === c && !isReadOnlyRow(col, item.row);
			}
			/** The lock on the active read-only cell of a focused grid (Validation board field-lock, `sh-lockc`). */
			function hasLock(item, col, c) {
				return focused.value && sel.value.row === item.index && sel.value.col === c && isReadOnlyRow(col, item.row);
			}
			/** The editor is a combobox while it edits a cell with a picker (rule 3: the popover never takes focus). */
			const combo = computed(() => editing.value && !!BUTTONS[viewCols.value[sel.value.col]?.type]);
			const calKind = computed(() => {
				const type = viewCols.value[sel.value.col]?.type;
				return isPicker({ type }) ? type : "date";
			});
			/** The highlighted option, for the textarea's `aria-activedescendant` while the list is open. */
			const listActiveId = computed(() => {
				const l = list.value;
				if (!l || l.active < 0) return;
				return null !== l.keep ? listId + "-keep" : listId + "-" + l.active;
			});
			let dayMonthFormat = null;
			/** `2003-04-03` -> "3 April" in the page language (the ambiguous-date message). */
			function dayMonth(iso) {
				const [y, m, d] = String(iso).split("-").map(Number);
				dayMonthFormat = dayMonthFormat || new Intl.DateTimeFormat(root.value?.closest("[lang]")?.lang || void 0, {
					day: "numeric",
					month: "long",
					timeZone: "UTC"
				});
				return dayMonthFormat.format(Date.UTC(y, m - 1, d));
			}
			/** A cell flag's words: its own message (server, `validate`), else the consumer's string for its code. */
			function flagText(row, col) {
				const flag = flagOf(row, col);
				if (!flag) return "";
				if (flag.message) return flag.message;
				const vars = {
					column: colTitle(col),
					value: displayText(col, row[col.name]),
					...flag.vars
				};
				if ("ambiguousDate" === flag.code) {
					vars.first = dayMonth(vars.first);
					vars.second = dayMonth(vars.second);
				}
				return format(col.messages?.[flag.code] ?? t.value.flags[flag.code] ?? "", vars);
			}
			/** Why a cell is read-only (`readOnlyMessage`: a string, or `( row ) => string`), for the cell message. */
			function readOnlyText(col, row) {
				return cellText$2("function" === typeof col.readOnlyMessage ? col.readOnlyMessage(row) : col.readOnlyMessage);
			}
			/** A column's `hint` (a string, or `( row ) => string`) for an editable cell's message. */
			function hintText(col, row) {
				return cellText$2("function" === typeof col.hint ? col.hint(row) : col.hint);
			}
			/** The header's tooltip: a string `hint` only - a header has no row to ask a function. */
			function headHint(col) {
				return "string" === typeof col.hint && "" !== col.hint ? col.hint : void 0;
			}
			function resultOf(row) {
				return store.rowStates.value.get(row._rid) || null;
			}
			function inSelection(r, c) {
				return inRange(sel.value, r, c);
			}
			function rowSelected(r) {
				const range = getRange(sel.value);
				return r >= range.top && r <= range.bottom;
			}
			/** G7: whole rows are selected (every data column) - a press on one of their numbers may drag them. */
			const rowsWhole = computed(() => {
				const range = getRange(sel.value);
				return !onTotal() && 0 === range.left && range.right >= viewCols.value.length - 1;
			});
			/** G7: row `r`'s number takes a drag (grab cursor, the grip under the pointer). */
			function canGrab(r) {
				return props.reorder && !moving.value && rowsWhole.value && rowSelected(r);
			}
			function isMoving(r) {
				return !!moving.value && r >= moving.value.top && r <= moving.value.bottom;
			}
			function colSelected(c) {
				const range = getRange(sel.value);
				return c >= range.left && c <= range.right;
			}
			function resultClass(item) {
				const s = sel.value;
				const active = s.row === item.index && s.col === resultCol.value;
				return {
					"is-range": !active && !isCollapsed(s) && inRange(s, item.index, resultCol.value),
					"is-active": active
				};
			}
			function cellClass(item, col, c) {
				const s = sel.value;
				const active = s.row === item.index && s.col === c;
				const flag = flagOf(item.row, col);
				const mark = markOf(item.row, col);
				return {
					"is-num": isNumeric(col),
					"is-chk": null !== checkOf(col, item.row),
					"is-ro": isReadOnlyRow(col, item.row),
					"is-bad": "error" === flag?.level,
					"is-warn": "warn" === flag?.level,
					"is-staged": !!mark,
					"has-mark": !!mark?.label,
					"is-range": !active && !isCollapsed(s) && inRange(s, item.index, c),
					"is-active": active,
					"has-btn": active && hasButton(item, col, c),
					"has-lock": hasLock(item, col, c),
					"is-moving": isMoving(item.index),
					...pinClass(c)
				};
			}
			const activeId = computed(() => {
				store.version.value;
				if (onTotal()) return footIndex() < 0 ? totalId(sel.value.col) : footId(footIndex(), sel.value.col);
				const row = store.rows[sel.value.row];
				return row ? cellId(row._rid, sel.value.col) : void 0;
			});
			/** The active cell's element (a data, result or total cell), null while it isn't rendered. */
			function activeCellEl() {
				const id = activeId.value;
				return id ? root.value?.querySelector("#" + CSS.escape(id)) || null : null;
			}
			/** The range outline: one box over the cells, in logical offsets so RTL needs nothing extra. */
			const rangeBox = computed(() => {
				const s = sel.value;
				if (isCollapsed(s)) return null;
				const range = getRange(s);
				const starts = colStarts.value;
				const right = Math.min(range.right, viewCols.value.length - 1);
				if (range.left > right) return null;
				return {
					top: range.top * rowHeight.value + "px",
					height: (range.bottom - range.top + 1) * rowHeight.value + "px",
					insetInlineStart: starts[range.left] + "px",
					width: starts[right + 1] - starts[range.left] + "px"
				};
			});
			/**
			* Touch handles (T4, board Tablet `touch-range`): dots on the range's top-start and bottom-end corners, a single
			* cell included - a finger has no other way to start a range. Data columns only, like the outline; logical
			* offsets, so RTL puts them on its own start / end corners.
			*/
			const handles = computed(() => {
				if (!isCoarse.value || editing.value || !rowCount.value || onTotal()) return [];
				const range = getRange(sel.value);
				const starts = colStarts.value;
				const right = Math.min(range.right, viewCols.value.length - 1);
				if (range.left > right) return [];
				return [{
					which: "start",
					pin: range.left < pinCount.value,
					x: starts[range.left],
					style: {
						top: range.top * rowHeight.value + "px",
						insetInlineStart: starts[range.left] + "px"
					}
				}, {
					which: "end",
					pin: right < pinCount.value,
					x: starts[right + 1],
					style: {
						top: (range.bottom + 1) * rowHeight.value + "px",
						insetInlineStart: starts[right + 1] + "px"
					}
				}];
			});
			/**
			* G9: a handle on a pinned column rides in the sticky overlay (anwp-sheet__pins), the others in the body. A body
			* handle sits above the sticky row numbers (the board's dot on the first column's edge), so one whose corner is
			* scrolled under the row numbers / pinned columns, or under the result column, is left out - it would float over
			* them.
			*/
			const bodyHandles = computed(() => {
				const from = colStarts.value[pinCount.value];
				const to = rootWidth.value - (props.result ? RESULT_W : 0);
				return handles.value.filter((h) => !h.pin && h.x - scrollX.value >= from && (!rootWidth.value || h.x - scrollX.value <= to));
			});
			const pinHandles = computed(() => handles.value.filter((h) => h.pin));
			/**
			* G9: the pinned columns' share of the range outline, drawn in the sticky overlay so it moves with the pinned cells
			* (the body's outline slides under them). Open at its end while the range's scrolled share shows past the pins; closed
			* when that share is scrolled out of sight under them.
			*/
			const pinRange = computed(() => {
				const s = sel.value;
				if (!pinCount.value || isCollapsed(s)) return null;
				const range = getRange(s);
				const starts = colStarts.value;
				const right = Math.min(range.right, pinCount.value - 1);
				const last = Math.min(range.right, viewCols.value.length - 1);
				if (range.left > right) return null;
				return {
					open: last > right && starts[last + 1] - scrollX.value > starts[pinCount.value],
					style: {
						top: range.top * rowHeight.value + "px",
						height: (range.bottom - range.top + 1) * rowHeight.value + "px",
						insetInlineStart: starts[range.left] + "px",
						width: starts[right + 1] - starts[range.left] + "px"
					}
				};
			});
			function announce(text, urgent = false) {
				const region = urgent ? assertive : polite;
				region.value = "";
				requestAnimationFrame(() => {
					region.value = text;
				});
			}
			function say(key, vars) {
				return format(t.value[key], vars);
			}
			function setSel(next, { reveal = true, corner = false } = {}) {
				sel.value = next;
				const row = store.rows[next.row];
				emit("selection-change", {
					rid: row?._rid,
					column: viewCols.value[next.col]?.name,
					row: next.row,
					col: next.col,
					range: getRange(next)
				});
				nextTick(() => {
					if (reveal) revealCell(corner ? next.focusRow : next.row, corner ? next.focusCol : next.col);
					cellNote();
				});
			}
			/**
			* The active cell's message (Validation board): its flag, why it is read-only, or the column's `hint`. Polite -
			* the screen reader reads the cell itself first. One cell only: a range, editing or an unfocused grid shows none.
			*
			* @param {boolean} [urgent] Assertive: a commit that stays on the cell just made it invalid.
			*/
			function cellNote(urgent = false) {
				const s = sel.value;
				const row = store.rows[s.row];
				const col = viewCols.value[s.col];
				closeNote();
				if (onTotal(s) && col && !editing.value && focused.value && !rowForm.value) {
					const total = footIndex(s) < 0 ? totalNote(s.col) : footNote(footIndex(s), s.col);
					if (total) showNote(total.text, total.level, false);
					return;
				}
				if (!row || !col || editing.value || !focused.value || !isCollapsed(s) || rowForm.value) return;
				const flag = flagOf(row, col);
				let text = "";
				if (flag) text = flagText(row, col);
				else text = isReadOnlyRow(col, row) ? readOnlyText(col, row) : hintText(col, row);
				if (text) showNote(text, !flag ? "info" : "error" === flag.level ? "bad" : "warn", urgent);
			}
			/**
			* The area cells show through: the scroller minus the sticky header, row numbers and result column. `pins` = also
			* minus the pinned columns (G9) - where a scrolled column shows.
			*/
			function visibleRect({ pins = false } = {}) {
				const sc = scroller.value;
				const rect = sc.getBoundingClientRect();
				const left = rect.left + sc.clientLeft;
				const top = rect.top + sc.clientTop;
				const rtl = "rtl" === props.dir;
				const end = props.result ? RESULT_W : 0;
				const lead = leadWidth.value + (pins ? pinWidth.value : 0);
				return {
					top: top + head.value.offsetHeight,
					bottom: top + sc.clientHeight - footHeight(),
					left: left + (rtl ? end : lead),
					right: left + sc.clientWidth - (rtl ? lead : end)
				};
			}
			/** The pinned totals row's height, 0 without one. */
			function footHeight() {
				return foot.value?.offsetHeight || 0;
			}
			function revealCell(row, col) {
				const sc = scroller.value;
				if (!sc) return;
				const rh = rowHeight.value;
				const viewH = sc.clientHeight - head.value.offsetHeight - footHeight();
				const top = row * rh;
				if (-1 === totalRow.value || row < totalRow.value) {
					if (top < sc.scrollTop) sc.scrollTop = top;
					else if (top + rh > sc.scrollTop + viewH) sc.scrollTop = top + rh - viewH;
				}
				const header = col >= pinCount.value ? sc.querySelector("[data-h=\"" + col + "\"]") : null;
				if (header) {
					const box = header.getBoundingClientRect();
					const area = visibleRect({ pins: true });
					if (box.left < area.left) sc.scrollLeft -= area.left - box.left;
					else if (box.right > area.right) sc.scrollLeft += box.right - area.right;
				}
				scrollTop = sc.scrollTop;
				updateWindow();
			}
			/**
			* Keep the textarea on the active cell: invisible in navigate mode (A8 - one selected character, so
			* Safari enables copy), the editor in edit mode. Clipped to the visible area, so an editor scrolled
			* out of view is hidden, not closed (A7).
			*/
			function placeInput() {
				const el = input.value;
				const cell = activeCellEl();
				if (!el) return;
				if (!cell) {
					el.style.clipPath = "inset(50%)";
					placeGhost();
					placeNative();
					return;
				}
				const base = root.value.getBoundingClientRect();
				const box = cell.getBoundingClientRect();
				el.style.left = box.left - base.left - root.value.clientLeft + "px";
				el.style.top = box.top - base.top - root.value.clientTop + "px";
				el.style.height = box.height + "px";
				el.style.minWidth = box.width + "px";
				if (!editing.value) el.style.width = box.width + "px";
				const own = el.getBoundingClientRect();
				const area = visibleRect({ pins: sel.value.col >= pinCount.value });
				const clip = [
					Math.max(-12, area.top - own.top),
					Math.max(-12, own.right - area.right),
					Math.max(-12, own.bottom - area.bottom),
					Math.max(-12, area.left - own.left)
				];
				el.style.clipPath = clip[0] + clip[2] >= own.height || clip[1] + clip[3] >= own.width ? "inset(50%)" : "inset(" + clip.map((v) => v + "px").join(" ") + ")";
				placeGhost();
				placeNative();
			}
			/** The native input takes the editor's box: the cell, its frame, the same clip. */
			function placeNative() {
				const el = nativeEl.value;
				if (!native.value || !el) return;
				for (const prop of [
					"left",
					"top",
					"height",
					"clipPath"
				]) el.style[prop] = input.value.style[prop];
				el.style.width = input.value.style.minWidth;
			}
			/**
			* The ghost overlays the editor: same box, the editor's text invisible, then the hint. The editor's end
			* padding makes room for the hint, so its text sits where the overlay's copy does (right-aligned durations too).
			*/
			function placeGhost() {
				const el = input.value;
				const g = ghostEl.value;
				el.style.setProperty("--anwp-sheet-ghost", g ? g.lastChild.getBoundingClientRect().width + "px" : "0px");
				if (!g) return;
				growInput();
				for (const prop of [
					"left",
					"top",
					"height",
					"clipPath"
				]) g.style[prop] = el.style[prop];
				g.style.width = el.offsetWidth + "px";
			}
			/** Widen the editor to its text (it never wraps, except a textarea column's soft wrap). */
			function growInput() {
				const el = input.value;
				if (el.scrollWidth > el.clientWidth) el.style.width = el.scrollWidth + 2 + "px";
			}
			/** The ghost of the editor's text - only while the text fits the filter. */
			function syncGhost() {
				const text = input.value.value;
				const out = typing?.filter(text, { autofill: false });
				ghost.value = out && out.text === text && out.ghost ? {
					text,
					rest: out.ghost
				} : null;
			}
			/**
			* Run the typing filter on a typed key (P1). Paste, drop and IME text skip it (rule 6), and so does any key
			* while the text before it didn't fit: an old `02.11.2026` opened with F2 is edited as plain text.
			*/
			function maskInput(e) {
				const el = input.value;
				if (!typing) return;
				if (e && !e.isComposing && /^(insertText|delete)/.test(e.inputType || "") && typing.filter(typing.last, { autofill: false }).text === typing.last) {
					const out = typing.filter(el.value, {
						autofill: !e.inputType.startsWith("delete"),
						caret: el.selectionStart
					});
					if (out.text !== el.value) {
						el.value = out.text;
						el.setSelectionRange(out.caret, out.caret);
					}
				}
				typing.last = el.value;
				syncGhost();
			}
			function resetInput() {
				const el = input.value;
				typing = null;
				ghost.value = null;
				closeList();
				closeCalendar();
				closeNative();
				if (!el) return;
				el.value = " ";
				el.style.width = "";
				if (focused.value) el.select();
			}
			function focusInput() {
				const el = input.value;
				if (el && document.activeElement !== el) el.focus({ preventScroll: true });
				if (el && !editing.value) el.select();
			}
			function onInputFocus() {
				released = false;
				if (!editing.value) {
					input.value.value = " ";
					input.value.select();
				}
			}
			function onFocusIn() {
				focused.value = true;
			}
			function onFocusOut(e) {
				if (root.value.contains(e.relatedTarget)) return;
				if (native.value && !e.relatedTarget && !document.hasFocus()) return;
				focused.value = false;
				closeNote();
				if (editing.value) finishEdit();
			}
			/**
			* Open the editor on the active cell.
			*
			* @param {string}           next  MODE_ENTER (typed in: arrows commit) or MODE_EDIT (F2: arrows move the caret).
			* @param {string|undefined} value Start text; undefined = leave the textarea as the browser fills it
			*                                 (type-to-edit: the key lands in it after keydown, A4).
			* @returns {boolean}
			*/
			function startEdit(next, value) {
				const s = sel.value;
				const row = store.rows[s.row];
				const col = viewCols.value[s.col];
				if (onTotal(s)) {
					cellNote();
					return false;
				}
				if (!row || !col) return false;
				if (isReadOnly(s.row, s.col)) {
					announce(readOnlyText(col, row) || t.value.readOnly);
					return false;
				}
				closeNote();
				editCell = {
					rid: row._rid,
					c: s.col
				};
				mode.value = next;
				const el = input.value;
				if (void 0 !== value) {
					el.value = value;
					el.setSelectionRange(value.length, value.length);
				}
				const filter = typingFilter(col);
				typing = filter && {
					filter,
					last: void 0 === value ? "" : value
				};
				syncGhost();
				nextTick(placeInput);
				return true;
			}
			/** Write the editor's text (to the range with `fill`) and go back to navigate mode. */
			function finishEdit(fill = false) {
				if (!editing.value || !editCell) return;
				const nat = native.value ? nativeEl.value.validity.badInput ? nativeStart : nativeEl.value.value : null;
				const raw = nat ?? input.value.value;
				const cell = editCell;
				const pick = takePick();
				editCell = null;
				mode.value = MODE_NAVIGATE;
				resetInput();
				const index = store.indexOf(cell.rid);
				if (-1 === index || nat === nativeStart) return;
				const one = pick && !fill ? {
					row: index,
					col: cell.c,
					value: pick.key
				} : {
					row: index,
					col: cell.c,
					raw
				};
				const writes = fill ? rangeWrites(() => raw) : [one];
				const at = sel.value;
				let bad = "";
				if (commitCells(writes) && !fill) {
					const row = store.rows[index];
					const col = viewCols.value[cell.c];
					if ("error" === flagOf(row, col)?.level) bad = flagText(row, col);
				}
				nextTick(() => {
					if (sel.value === at && !editing.value) cellNote(!!bad);
					else if (bad) announce(bad, true);
				});
			}
			function cancelEdit() {
				editCell = null;
				mode.value = MODE_NAVIGATE;
				resetInput();
			}
			/** Writes for every editable cell of the range: `valueAt( r, c )` gives the raw text. */
			function rangeWrites(valueAt) {
				const range = getRange(sel.value);
				const writes = [];
				for (let r = range.top; r <= range.bottom; r++) for (let c = range.left; c <= range.right; c++) if (!isReadOnly(r, c)) writes.push({
					row: r,
					col: c,
					raw: valueAt(r, c)
				});
				return writes;
			}
			/**
			* Cell changes, through the one parse path (A3). `rows` may include rows a paste is about to add. A write
			* with `value` (fill down, a picked option) carries a stored value: it is written as is, never parsed again.
			*/
			function cellChanges(writes, rows = store.rows) {
				const cols = viewCols.value;
				const changes = [];
				for (const w of writes) {
					const row = rows[w.row];
					const col = cols[w.col];
					if (row && col) {
						const after = "value" in w ? w.value : parseInput(col, w.raw, row, { dateOrder: props.dateOrder }).value;
						changes.push({
							rid: row._rid,
							col: col.name,
							before: row[col.name],
							after
						});
					}
				}
				return changes;
			}
			/**
			* Record and apply one user action, then tell the consumer.
			*
			* @param {object[]} steps   History steps.
			* @param {object}   [after] Selection after the action.
			* @returns {object|null} The recorded entry.
			*/
			function commitSteps(steps, after) {
				const before = sel.value;
				const derived = props.derive && deriveStep(store.rows, steps, props.derive, writableCell);
				const entry = store.commit({
					steps: derived ? [...steps, derived] : steps,
					selection: {
						before,
						after: after || before
					}
				});
				if (!entry) return null;
				changed(entry);
				if (after) setSel(clampSelection(after, gridSize()));
				return entry;
			}
			function commitCells(writes) {
				return commitSteps([{
					type: "cells",
					changes: cellChanges(writes)
				}]);
			}
			function changed(entry) {
				lastLoaded = store.rows;
				emit("update:rows", store.rows);
				emit("change", entry);
			}
			function insertSteps(index, count) {
				const items = [];
				for (let i = 0; i < count; i++) items.push({
					index: index + i,
					row: blankRow()
				});
				return {
					type: "insertRows",
					items
				};
			}
			function clearRange() {
				const writes = rangeWrites(() => "");
				if (commitCells(writes)) announce(say("cleared", { cells: writes.length }));
			}
			/**
			* Space on a checkbox cell, or a click on its box (`range` = that one cell): every editable checkbox cell of the
			* range goes on - or off when all of them are on already. One undo step. False when there was nothing to toggle.
			*/
			function toggleChecks(range = getRange(sel.value)) {
				const cols = viewCols.value;
				const writes = [];
				let allOn = true;
				for (let r = range.top; r <= range.bottom; r++) for (let c = range.left; c <= Math.min(range.right, cols.length - 1); c++) if ("checkbox" === cols[c].type && !isReadOnly(r, c)) {
					writes.push({
						row: r,
						col: c
					});
					allOn = allOn && true === checkState(store.rows[r]?.[cols[c].name]);
				}
				if (!writes.length) return false;
				const value = allOn ? "0" : "1";
				if (commitCells(writes.map((w) => ({
					...w,
					value
				})))) announce(1 === writes.length ? t.value[allOn ? "unchecked" : "checked"] : say(allOn ? "uncheckedCells" : "checkedCells", { cells: writes.length }));
				return true;
			}
			/** Ctrl+D: the range's top row down the range; one cell copies the cell above (Excel). */
			function fillDown() {
				const range = getRange(sel.value);
				const cols = viewCols.value;
				const rows = store.rows;
				const from = range.top === range.bottom ? range.top - 1 : range.top;
				if (from < 0) return;
				const writes = [];
				for (let r = Math.max(range.top, from + 1); r <= range.bottom; r++) for (let c = range.left; c <= range.right; c++) if (!isReadOnly(r, c)) writes.push({
					row: r,
					col: c,
					value: rows[from][cols[c].name] ?? ""
				});
				commitCells(writes);
			}
			/** As many blank rows as the range has, above it (Ctrl+Shift+=) or below it (menu). */
			function insertRows(below = false) {
				const range = getRange(sel.value);
				const count = range.bottom - range.top + 1;
				if (commitSteps([insertSteps(below ? range.bottom + 1 : range.top, count)])) announce(say("rowsInserted", { count }));
			}
			function deleteRows() {
				const range = getRange(sel.value);
				const rows = store.rows;
				const items = [];
				for (let r = range.top; r <= range.bottom; r++) if (deletable(rows[r])) items.push({
					index: r,
					row: rows[r]
				});
				const kept = range.bottom - range.top + 1 - items.length;
				if (!items.length) {
					showNote(say("deleteBlocked", { count: kept }));
					return;
				}
				const left = rows.length - items.length;
				const steps = [{
					type: "deleteRows",
					items
				}];
				const min = Math.max(1, props.minRows);
				if (left < min) steps.push(insertSteps(left, min - left));
				if (commitSteps(steps, createSelection(Math.min(range.top, Math.max(left, min) - 1), sel.value.col))) nextTick(() => announce(kept ? say("rowsKept", {
					count: items.length,
					kept
				}) : say("rowsDeleted", { count: items.length })));
			}
			/** G7: the range's rows one row up (-1) or down (1): Alt+Shift+arrows and the menu. At the edge nothing moves. */
			function moveRows(dir) {
				const range = getRange(sel.value);
				return moveBlock(range.top, range.bottom, range.top + dir);
			}
			/**
			* Move rows `top`..`bottom` so the first lands at `to`: one undo step, the selection moves with the rows (undo puts
			* it back), the new place announced.
			*
			* @returns {boolean} False when nothing moved.
			*/
			function moveBlock(top, bottom, to) {
				const step = moveStep(store.rows, top, bottom, to);
				if (!step) return false;
				const d = step.to - step.from;
				const s = sel.value;
				const count = bottom - top + 1;
				if (!commitSteps([step], {
					...s,
					row: s.row + d,
					anchorRow: s.anchorRow + d,
					focusRow: s.focusRow + d
				})) return false;
				announce(say("rowsMoved", {
					count,
					row: step.to + 1,
					last: step.to + count
				}));
				return true;
			}
			function history(which) {
				const entry = "undo" === which ? store.undo() : store.redo();
				if (!entry) return;
				changed(entry);
				setSel(clampSelection(entry.selection?.after || sel.value, gridSize()));
				announce(t.value["undo" === which ? "undone" : "redone"]);
			}
			/** The active cell's text as it shows (a dropdown's label): what F2, Enter and a double click edit. */
			function activeText() {
				const col = viewCols.value[sel.value.col];
				return displayText(col, store.rows[sel.value.row]?.[col?.name]);
			}
			/**
			* Alt+↓ or the cell button: the full list, or the date / time picker. From navigate mode the cell opens for
			* editing with its text selected, so typing replaces it (and filters the list).
			*/
			function openPicker() {
				const col = viewCols.value[sel.value.col];
				if (!BUTTONS[col?.type] || calOpen.value) return;
				if (isCoarse.value && isPicker(col)) {
					openNative();
					return;
				}
				if (!editing.value) {
					if (!startEdit("enter", activeText())) return;
					input.value.select();
				}
				if (isDropdown(col)) {
					openList(true);
					return;
				}
				calOpen.value = true;
				nextTick(() => {
					if (calOpen.value) {
						calEl.value.open(activeCellBox(), input.value.value);
						pinPops();
					}
				});
			}
			function closeCalendar() {
				if (calOpen.value) {
					calOpen.value = false;
					calEl.value?.close();
				}
			}
			/**
			* T5: on a coarse pointer a date / time cell edits in the device's own picker - an `<input type="date|time|
			* datetime-local">` over the cell (board TabletDate `sh-native`) instead of the editor and the calendar. Shown,
			* focused and opened right here, inside the tap or key that asked (iOS opens a picker only from the gesture
			* itself, `showPicker()` needs its activation). It commits through `parseInput` like typed text (rule 5).
			*/
			function openNative() {
				const s = sel.value;
				const col = viewCols.value[s.col];
				const row = store.rows[s.row];
				const now = editing.value ? parseInput(col, input.value.value, row, { dateOrder: props.dateOrder }).value : row?.[col.name];
				if (!editing.value && !startEdit("edit")) return;
				const el = nativeEl.value;
				typing = null;
				ghost.value = null;
				nativeStart = nativeValue(col.type, row[col.name]);
				el.type = NATIVE_TYPES[col.type];
				el.value = nativeValue(col.type, now);
				el.hidden = false;
				native.value = true;
				placeInput();
				el.focus({ preventScroll: true });
				try {
					el.showPicker();
				} catch {}
			}
			/** Back to the textarea, keyboard down - when the native input still has the focus (not when the grid lost it). */
			function closeNative() {
				const el = nativeEl.value;
				if (!native.value) return;
				native.value = false;
				if (document.activeElement === el) {
					if (isCoarse.value) setKeyboard("none");
					else focusInput();
				}
				el.hidden = true;
			}
			/** The picker's Done / Set (iOS "Done" doesn't blur, A10): commit, back to navigating the cell. */
			function onNativeChange() {
				if (native.value) finishEdit();
			}
			/** A hardware keyboard on the native input: Enter / Tab commit and move, Esc cancels - the editor's own keys. */
			function onNativeKeydown(e) {
				if ("Enter" === e.key || "Tab" === e.key || "Escape" === e.key) onKeydown(e);
			}
			/**
			* A pick in the date / time picker: its text goes into the editor, as if typed (rule 4); `done` commits it
			* and stays on the cell (a click on a day or a minute, Clear).
			*/
			function onCalPick(text, done) {
				const el = input.value;
				el.value = text;
				el.setSelectionRange(text.length, text.length);
				if (typing) typing.last = text;
				if (done) {
					finishEdit();
					return;
				}
				syncGhost();
				growInput();
			}
			/**
			* Open or refilter the list of the cell being edited.
			*
			* @param {boolean} full Every option, the stored one highlighted (Alt+↓); else the options matching the
			*        editor's text, the exact label or the first match highlighted - none for an empty text, so Enter
			*        then stores the empty cell. No match: one "Keep “X”" option (board ddmiss).
			*/
			function openList(full) {
				const col = viewCols.value[sel.value.col];
				const row = store.rows[sel.value.row];
				if (!editing.value || !isDropdown(col) || !row) return;
				const query = full ? "" : input.value.value;
				const typed = normLabel(query);
				const entries = filterOptions(col.source, query);
				const keep = "" !== typed && !entries.length ? query.trim() : null;
				let active = -1;
				if (null !== keep) active = 0;
				else if (full) active = entries.findIndex((entry) => String(entry.key) === String(row[col.name] ?? ""));
				else if ("" !== typed) active = Math.max(0, entries.findIndex((entry) => normLabel(entry.label) === typed));
				const wasOpen = !!list.value;
				list.value = {
					entries,
					total: optionIndex(col.source).options.length,
					active,
					selected: row[col.name],
					keep
				};
				nextTick(() => {
					if (list.value) {
						listEl.value.open(activeCellBox());
						if (!wasOpen) pinPops();
					}
				});
			}
			function closeList() {
				pickOnCommit = false;
				if (list.value) {
					list.value = null;
					listEl.value?.close();
				}
			}
			function highlight(at) {
				if (list.value) list.value = {
					...list.value,
					active: at
				};
			}
			/**
			* Keys the open list takes before the key map: Up / Down / PageUp / PageDown move the highlight. Enter and
			* Tab (Shift too) go on to the key map's commit, marked to store the highlighted option; Esc is the key map's
			* cancel, which closes the list and restores the old value with one press (rule 4, board ddmiss).
			*
			* @param {KeyboardEvent} e
			* @returns {boolean} True when the list used the key.
			*/
			function listKey(e) {
				const l = list.value;
				const plain = !e.altKey && !e.ctrlKey && !e.metaKey;
				const last = (null !== l.keep ? 1 : l.entries.length) - 1;
				let next = null;
				if (!plain) return false;
				switch (e.key) {
					case "ArrowDown":
						next = e.shiftKey ? null : Math.min(last, l.active + 1);
						break;
					case "ArrowUp":
						next = e.shiftKey ? null : Math.max(0, l.active - 1);
						break;
					case "PageDown":
						next = Math.min(last, Math.max(0, l.active) + LIST_PAGE);
						break;
					case "PageUp":
						next = Math.max(0, l.active - LIST_PAGE);
						break;
					case "Enter":
					case "Tab":
						pickOnCommit = true;
						return false;
				}
				if (null === next) return false;
				e.preventDefault();
				e.stopPropagation();
				if (last >= 0) highlight(next);
				return true;
			}
			/** The option an Enter / Tab / click commits, once. */
			function takePick() {
				const l = list.value;
				const out = pickOnCommit && l && null === l.keep ? l.entries[l.active] || null : null;
				pickOnCommit = false;
				return out;
			}
			/** A click on an option: store it and stay on the cell. */
			function onListPick(at) {
				highlight(at);
				pickOnCommit = true;
				finishEdit();
			}
			function run(cmd) {
				const c = ctx();
				const s = sel.value;
				const extend = !!cmd.extend && !onTotal(s);
				const plain = {
					...cmd,
					extend
				};
				switch (cmd.type) {
					case "move": return setSel(fitTotal(moveBy(s, cmd.dRow, cmd.dCol, ctx(true, !extend), plain)), { corner: extend });
					case "home": return setSel(moveHome(s, cmd.where, ctx(false, !extend && !cmd.toGrid), plain), { corner: extend });
					case "page": return setSel(fitTotal(movePage(s, cmd.dir, ctx(true, !extend), plain)), { corner: extend });
					case "enter": return setSel(moveEnter(s, c, cmd));
					case "tab": {
						const out = moveTab(s, ctx(false), cmd);
						if (!out.appendRow) return setSel(out.selection);
						if (props.fixedRows) return;
						if (commitSteps([insertSteps(c.rows, 1)], out.selection)) announce(say("rowsAdded", { count: 1 }));
						return;
					}
					case "edit":
						if (s.col === resultCol.value) return openResult() || announce(t.value.readOnly);
						return startEdit(cmd.clear ? MODE_ENTER : MODE_EDIT, cmd.clear ? "" : activeText());
					case "typeEdit": return startEdit(MODE_ENTER, void 0);
					case "clear": return clearRange();
					case "undo":
					case "redo": return history(cmd.type);
					case "fillDown": return fillDown();
					case "fillRange": {
						if (s.col === resultCol.value) return;
						const from = viewCols.value[s.col];
						const value = store.rows[s.row]?.[from?.name] ?? "";
						const text = displayText(from, value);
						return commitCells(rangeWrites(() => text).map((w) => w.col === s.col ? {
							row: w.row,
							col: w.col,
							value
						} : w));
					}
					case "selectAll": return setSel(selectAll(s, ctx(false)), { reveal: false });
					case "selectRows": return setSel(selectRows(s, ctx(false)), { reveal: false });
					case "selectColumns": return setSel(selectColumns(s, c), { reveal: false });
					case "insertRows": return props.fixedRows ? void 0 : insertRows();
					case "deleteRows": return props.fixedRows ? void 0 : deleteRows();
					case "moveRows": return props.reorder ? moveRows(cmd.dir) : void 0;
					case "collapse": return setSel(createSelection(s.row, s.col));
					case "commit":
						finishEdit(!!cmd.fill);
						return cmd.then ? run(cmd.then) : void 0;
					case "cancel": return cancelEdit();
					case "newline": {
						const el = input.value;
						el.setRangeText("\n", el.selectionStart, el.selectionEnd, "end");
						return;
					}
					case "toggleEditMode":
						mode.value = "enter" === mode.value ? MODE_EDIT : MODE_ENTER;
						return;
					case "openPicker": return openPicker();
					case "openMenu": return openMenu();
				}
			}
			function onKeydown(e) {
				if ("move" === drag?.kind) {
					if (!MODIFIER_KEYS.includes(e.key)) {
						e.preventDefault();
						e.stopPropagation();
					}
					if ("Escape" === e.key) cancelMove();
					return;
				}
				const s = sel.value;
				const cmd = resolveKey(e, {
					mode: mode.value,
					mac,
					rtl: "rtl" === props.dir,
					collapsed: isCollapsed(s),
					released,
					reorder: props.reorder
				});
				closeNote();
				if (!MODIFIER_KEYS.includes(e.key)) {
					const arm = !cmd && "Escape" === e.key && !editing.value;
					if (arm && !released) announce(t.value.leaveHint);
					released = arm;
				}
				if (list.value && listKey(e)) return;
				if (calOpen.value && calEl.value.key(e)) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
				if (!cmd) return;
				if (onTotal(s) && !TOTAL_COMMANDS.includes(cmd.type)) {
					e.preventDefault();
					e.stopPropagation();
					cellNote();
					return;
				}
				if ("typeEdit" === cmd.type && " " === e.key && "checkbox" === viewCols.value[s.col]?.type && toggleChecks()) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
				if ("typeEdit" === cmd.type && isReadOnly(s.row, s.col)) {
					const col = viewCols.value[s.col];
					e.preventDefault();
					announce(col && readOnlyText(col, store.rows[s.row]) || t.value.readOnly);
					return;
				}
				if ("newline" === cmd.type && "textarea" !== viewCols.value[s.col]?.type) {
					e.preventDefault();
					return;
				}
				if (cmd.prevent) e.preventDefault();
				e.stopPropagation();
				run(cmd);
			}
			/** A character arrived without a keydown we resolved (Android keyboards send key 229 / Unidentified). */
			function onInput(e) {
				if (!editing.value && !startEdit("enter", void 0) && onTotal()) {
					resetInput();
					return;
				}
				maskInput(e);
				growInput();
				if (isDropdown(viewCols.value[sel.value.col])) openList(false);
				if (calOpen.value) calEl.value.sync(input.value.value);
			}
			function onCompositionStart() {
				if (!editing.value) startEdit(MODE_ENTER, void 0);
			}
			function onCopy(e) {
				if (editing.value) return;
				e.preventDefault();
				if (onTotal()) {
					cellNote();
					return;
				}
				const matrix = copyMatrix();
				e.clipboardData.setData("text/plain", toTSV(matrix));
				e.clipboardData.setData("text/html", toHTML(matrix));
			}
			/**
			* The range as text. The result column is left out (PLAN "Row result": never copied by default) unless the
			* range starts in it - then it copies as "state: message".
			*/
			function copyMatrix() {
				const range = getRange(sel.value);
				const data = Math.min(range.right, viewCols.value.length - 1);
				const names = viewCols.value.map((col) => col.name);
				const byName = new Map(viewCols.value.map((col) => [col.name, col]));
				const text = (value, name) => displayText(byName.get(name), value);
				const out = data >= range.left ? rangeMatrix(store.rows, names, {
					...range,
					right: data
				}, text) : [];
				if (sel.value.col !== resultCol.value || range.right < resultCol.value) return out;
				for (let r = range.top; r <= range.bottom; r++) {
					const res = resultOf(store.rows[r] || {});
					const text = res ? [t.value.states[res.state], res.message].filter(Boolean).join(": ") : "";
					const line = out[r - range.top];
					if (line) line.push(text);
					else out.push([text]);
				}
				return out;
			}
			function onCut(e) {
				if (editing.value) return;
				onCopy(e);
				if (!onTotal()) clearRange();
			}
			/** Paste (A1, A3): `event.clipboardData` only; HTML table first; one undo step for the whole paste. */
			function onPaste(e) {
				const clip = readClipboard(e.clipboardData);
				if (editing.value) {
					if (clip.rows.length <= 1 && (clip.rows[0]?.length ?? 0) <= 1) {
						e.preventDefault();
						const el = input.value;
						el.setRangeText(clip.raw?.[0]?.[0] ?? clip.rows[0]?.[0] ?? "", el.selectionStart, el.selectionEnd, "end");
						onInput();
						return;
					}
					cancelEdit();
				}
				e.preventDefault();
				pasteBlock(clip);
			}
			/**
			* A parsed clipboard block onto the selection (A3): one undo step, rows added as needed (cut instead with `fixedRows`).
			*
			* @param {object} clip     `{rows, raw}` (dom/clipboard.js).
			* @param {object} [target] Selection to paste onto (the paste box: the row after the last filled one).
			* @returns {boolean} Whether anything was written.
			*/
			function pasteBlock(clip, target = sel.value) {
				let matrix = clip.raw ? clip.rows.map((line, r) => line.map((text, c) => clip.raw[r]?.[c] ?? text)) : clip.rows;
				if (onTotal(target)) {
					cellNote();
					return false;
				}
				if (getRange(target).left >= viewCols.value.length) {
					announce(t.value.readOnly);
					return false;
				}
				const room = store.rows.length - getRange(target).top;
				const cut = props.fixedRows ? Math.max(0, matrix.length - room) : 0;
				if (cut) matrix = matrix.slice(0, Math.max(0, room));
				const mapped = mapPaste(matrix, target, ctx(false));
				const wrote = mapped && pasteWrite(mapped);
				if (cut) nextTick(() => showNote(say("pasteRowsCut", { count: cut })));
				return !!wrote;
			}
			/** A mapped paste as one undo step, rows added as needed, and what it did announced. */
			function pasteWrite(mapped) {
				const steps = [];
				let rows = store.rows;
				if (mapped.addRows) {
					const insert = insertSteps(rows.length, mapped.addRows);
					steps.push(insert);
					rows = rows.concat(insert.items.map((item) => item.row));
				}
				steps.push({
					type: "cells",
					changes: cellChanges(mapped.writes.map((w) => ({
						row: w.row,
						col: w.col,
						raw: w.value
					})), rows)
				});
				if (!commitSteps(steps, mapped.selection)) return false;
				const parts = [say("pasted", { cells: mapped.writes.length })];
				if (mapped.addRows) parts.push(say("rowsAdded", { count: mapped.addRows }));
				if (mapped.skipped) parts.push(say("pasteSkipped", { count: mapped.skipped }));
				if (mapped.clippedCols) parts.push(say("pasteClipped", { count: mapped.clippedCols }));
				announce(parts.join(". "));
				return true;
			}
			function hitTest(target) {
				const el = target?.closest?.("[data-c][data-r],[data-rn],[data-h],[data-corner],[data-t]");
				if (!el || !scroller.value.contains(el)) return null;
				if (void 0 !== el.dataset.corner) return { kind: "all" };
				if (void 0 !== el.dataset.t) return {
					kind: "total",
					foot: void 0 !== el.dataset.f ? Number(el.dataset.f) : -1,
					col: void 0 !== el.dataset.c ? Number(el.dataset.c) : null
				};
				if (void 0 !== el.dataset.rn) return {
					kind: "row",
					row: Number(el.dataset.rn)
				};
				if (void 0 !== el.dataset.h) return {
					kind: "col",
					col: Number(el.dataset.h)
				};
				return {
					kind: "cell",
					row: Number(el.dataset.r),
					col: Number(el.dataset.c)
				};
			}
			/** Row / column selections between a fixed start and the pointer (row-number and header drags). */
			function lineSelection(kind, from, to) {
				const s = sel.value;
				const c = ctx("col" === kind);
				if ("row" === kind) return selectRows({
					...createSelection(from, s.col),
					focusRow: to
				}, c);
				return selectColumns({
					...createSelection(s.row, from),
					focusCol: to
				}, c);
			}
			function inSelectionHit(hit) {
				const range = getRange(sel.value);
				switch (hit.kind) {
					case "cell": return inRange(sel.value, hit.row, hit.col);
					case "row": return hit.row >= range.top && hit.row <= range.bottom;
					case "col": return hit.col >= range.left && hit.col <= range.right;
				}
				return false;
			}
			function onMouseDown(e) {
				if (!e.target.closest("a")) e.preventDefault();
			}
			/**
			* Select what a press hit: the corner = all, a row number / header = the line, else the cell. Returns the
			* drag that may follow (null for the corner).
			*/
			function selectHit(hit, extend = false) {
				const s = sel.value;
				if ("all" === hit.kind) {
					setSel(selectAll(s, ctx(false)), { reveal: false });
					return null;
				}
				if ("total" === hit.kind) {
					setSel(fitTotal(createSelection(totalRow.value + 1 + hit.foot, hit.col ?? s.col)), { reveal: false });
					return null;
				}
				if ("row" === hit.kind) {
					const from = extend ? getRange(s).top : hit.row;
					setSel(lineSelection("row", extend && hit.row < from ? getRange(s).bottom : from, hit.row), { reveal: false });
					return {
						kind: "row",
						from: hit.row
					};
				}
				if ("col" === hit.kind) {
					const from = extend ? getRange(s).left : hit.col;
					setSel(lineSelection("col", extend && hit.col < from ? getRange(s).right : from, hit.col), { reveal: false });
					return {
						kind: "col",
						from: hit.col
					};
				}
				setSel(selectCell(s, hit.row, hit.col, ctx(), { extend }), { reveal: false });
				return { kind: "cell" };
			}
			/**
			* The element a press is for. The end handle's 44px target reaches over the active cell's button (both sit at the
			* cell's end): inside the button's box the visible button wins. The dot itself never covers it.
			*/
			function pressTarget(e) {
				const btn = e.target.closest?.("[data-handle]") && body.value.querySelector("[data-cbtn]");
				const b = btn?.getBoundingClientRect();
				return b && e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom ? btn : e.target;
			}
			function onPointerDown(e) {
				const target = pressTarget(e);
				const grip = target.closest?.("[data-handle]");
				if (grip) {
					handleDown(e, grip.dataset.handle);
					return;
				}
				if (isTouch(e.pointerType)) {
					touchDown(e, target);
					return;
				}
				const hit = hitTest(target);
				closeNote();
				if (!hit) return;
				released = false;
				buttonDown = 0 === e.button && !!target.closest("[data-cbtn]");
				boxDown = 0 === e.button && "cell" === hit.kind && !e.shiftKey && !e.ctrlKey && !e.metaKey && target.closest("[data-chk]") ? hit : null;
				if (editing.value) finishEdit();
				if (2 === e.button && inSelectionHit(hit)) {
					focusInput();
					return;
				}
				if ("mouse" === e.pointerType && 0 === e.button && "row" === hit.kind && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && canGrab(hit.row)) {
					const range = getRange(sel.value);
					drag = {
						kind: "move",
						from: hit.row,
						top: range.top,
						bottom: range.bottom,
						to: range.top,
						id: e.pointerId,
						x0: e.clientX,
						y0: e.clientY,
						x: e.clientX,
						y: e.clientY,
						moved: false
					};
					focusInput();
					scroller.value.setPointerCapture(e.pointerId);
					return;
				}
				drag = selectHit(hit, e.shiftKey);
				focusInput();
				if ("mouse" === e.pointerType && 0 === e.button && "all" !== hit.kind && "total" !== hit.kind && hit.col !== resultCol.value && !buttonDown && !boxDown) scroller.value.setPointerCapture(e.pointerId);
				else drag = null;
			}
			/**
			* The cell under a viewport point, the point clamped to the visible cell area. Worked out from the body's
			* box and the header cells (always rendered), not `elementFromPoint`: during an auto-scroll the rows that
			* just scrolled in may not be rendered yet (A7), and a point past the edge has no cell under it.
			*/
			function cellAt(x, y) {
				const area = visibleRect();
				const px = Math.min(Math.max(x, area.left), area.right - 1);
				const py = Math.min(Math.max(y, area.top), area.bottom - 1);
				const top = body.value.getBoundingClientRect().top;
				const row = Math.min(Math.max(0, Math.floor((py - top) / rowHeight.value)), Math.max(0, store.rows.length - 1));
				let col = sel.value.focusCol;
				for (const h of head.value.querySelectorAll("[data-h]")) {
					const box = h.getBoundingClientRect();
					if (px >= box.left && px < box.right) {
						col = Number(h.dataset.h);
						break;
					}
				}
				return {
					row,
					col
				};
			}
			/** Extend the drag's selection to the cell under the pointer (a handle drag: under the pointer plus its offset). */
			function dragTo(reveal) {
				if ("move" === drag.kind) {
					moveOver();
					return;
				}
				const { row, col } = cellAt(drag.x + (drag.ox ?? 0), drag.y + (drag.oy ?? 0));
				const s = sel.value;
				if ("cell" === drag.kind) {
					if (row !== s.focusRow || col !== s.focusCol) setSel(selectCell(s, row, col, ctx(), { extend: true }), reveal ? { corner: true } : { reveal: false });
				} else if ("row" === drag.kind) setSel(lineSelection("row", drag.from, row), { reveal: false });
				else setSel(lineSelection("col", drag.from, col), { reveal: false });
			}
			/** How far `v` lies outside [lo, hi]: negative before, positive after, 0 inside. */
			function overshoot(v, lo, hi) {
				if (v < lo) return v - lo;
				return v > hi ? v - hi : 0;
			}
			/**
			* One auto-scroll frame: while a drag is held past the visible area, scroll toward the pointer (faster the
			* further out, capped) and extend the selection. Stops by itself once the pointer is back inside.
			*/
			function autoScroll() {
				autoFrame = 0;
				if (!drag) return;
				const area = visibleRect();
				const side = visibleRect({ pins: sel.value.anchorCol >= pinCount.value });
				const dx = "row" === drag.kind || "move" === drag.kind ? 0 : overshoot(drag.x, side.left, side.right);
				const dy = "col" === drag.kind ? 0 : overshoot(drag.y, area.top, area.bottom);
				if (!dx && !dy) return;
				const sc = scroller.value;
				const step = (d) => d ? Math.sign(d) * Math.min(SCROLL_MAX, Math.ceil(Math.abs(d) / 2) + 2) : 0;
				sc.scrollLeft += step(dx);
				sc.scrollTop += step(dy);
				scrollTop = sc.scrollTop;
				updateWindow();
				dragTo(false);
				autoFrame = requestAnimationFrame(autoScroll);
			}
			function onPointerMove(e) {
				if (!drag || !(e.buttons & 1)) return;
				drag.x = e.clientX;
				drag.y = e.clientY;
				if ("move" === drag.kind && !drag.moved) {
					if (Math.hypot(drag.x - drag.x0, drag.y - drag.y0) < MOVE_SLOP) return;
					startMove();
				}
				dragTo(true);
				if (!autoFrame) autoFrame = requestAnimationFrame(autoScroll);
			}
			function stopAutoScroll() {
				cancelAnimationFrame(autoFrame);
				autoFrame = 0;
			}
			function onPointerUp(e) {
				if (press && e.pointerId === press.id) touchUp(e);
				if (drag?.handle) handleUp(e);
				if ("move" === drag?.kind) endMove("pointerup" === e.type);
				drag = null;
				stopAutoScroll();
				if (scroller.value.hasPointerCapture?.(e.pointerId)) scroller.value.releasePointerCapture(e.pointerId);
				if (buttonDown && "pointerup" === e.type && 0 === e.button && pressTarget(e).closest?.("[data-cbtn]")) {
					swallowTouchEnd = swallowTouchEnd || isTouch(e.pointerType);
					openPicker();
				}
				const up = boxDown && "pointerup" === e.type && 0 === e.button && e.target.closest?.("[data-chk]") && hitTest(e.target);
				if (up && up.row === boxDown.row && up.col === boxDown.col) toggleChecks({
					top: up.row,
					left: up.col,
					bottom: up.row,
					right: up.col
				});
				buttonDown = false;
				boxDown = null;
			}
			/** G7: the press on a selected row number travelled past MOVE_SLOP - the block greys out and the ghost follows. */
			function startMove() {
				const cols = viewCols.value;
				const text = (col, row) => col ? displayText(col, row[col.name]) : "";
				const first = drag.top;
				drag.moved = true;
				moving.value = {
					top: drag.top,
					bottom: drag.bottom
				};
				moveGhost.value = store.rows.slice(first, Math.min(drag.bottom + 1, first + GHOST_ROWS)).map((row, k) => ({
					n: first + k + 1,
					a: text(cols[0], row),
					b: text(cols[1], row)
				}));
				closeNote();
				moveEl.value?.showPopover?.();
			}
			/**
			* The drop place under the pointer (clamped to the visible rows, so a pointer past the edge aims at the edge row
			* while the auto-scroll runs): the nearest row border. A border inside the block or at its own edges moves nothing.
			*/
			function moveOver() {
				const area = visibleRect();
				const py = Math.min(Math.max(drag.y, area.top), area.bottom - 1);
				const top = body.value.getBoundingClientRect().top;
				const gap = Math.min(store.rows.length, Math.max(0, Math.round((py - top) / rowHeight.value)));
				const size = drag.bottom - drag.top + 1;
				if (gap <= drag.top) drag.to = gap;
				else drag.to = gap > drag.bottom ? gap - size : drag.top;
				moveDrop.value = drag.to === drag.top ? -1 : gap;
				moveAt.value = {
					left: Math.max(0, Math.min(drag.x + 12, window.innerWidth - (moveEl.value?.offsetWidth || 0) - 4)),
					top: drag.y + 12
				};
			}
			/** Clear the drag's look: greyed block, drop line, ghost. */
			function stopMove() {
				moving.value = null;
				moveDrop.value = -1;
				moveGhost.value = [];
				if (moveEl.value?.matches?.(":popover-open")) moveEl.value.hidePopover();
			}
			/**
			* The release of a row-number press (`commit` false = pointercancel). No travel: just that row is selected (Sheets -
			* else a click couldn't shrink a multi-row selection). A drag: the block moves to the drop place, one undo step.
			*/
			function endMove(commit) {
				const d = drag;
				stopMove();
				if (!commit) return;
				if (!d.moved) {
					setSel(lineSelection("row", d.from, d.from), { reveal: false });
					return;
				}
				moveBlock(d.top, d.bottom, d.to);
			}
			/** Esc while dragging: nothing moves, and the release that follows does nothing. */
			function cancelMove() {
				const id = drag.id;
				stopMove();
				stopAutoScroll();
				drag = null;
				if (scroller.value.hasPointerCapture?.(id)) scroller.value.releasePointerCapture(id);
			}
			/**
			* A touch press only records itself (rule 2): nothing is selected, focused or prevented, so the browser
			* can still turn it into a pan. The release decides (touchUp).
			*/
			function touchDown(e, target) {
				const hit = hitTest(target);
				closeNote();
				press = null;
				if (!hit || !e.isPrimary) return;
				const control = target.closest("[data-cbtn],[data-chk]");
				press = {
					id: e.pointerId,
					x: e.clientX,
					y: e.clientY,
					t: e.timeStamp,
					scroll: scrollPos(),
					hit,
					noEdit: !!control || hit.col === resultCol.value
				};
				released = false;
				buttonDown = !!target.closest("[data-cbtn]");
				boxDown = "cell" === hit.kind && target.closest("[data-chk]") ? hit : null;
			}
			/** The release of a touch press: a tap selects or edits, a long-press opens the menu, a pan does nothing. */
			function touchUp(e) {
				const down = press;
				let kind = classify(down, {
					x: e.clientX,
					y: e.clientY,
					t: e.timeStamp,
					scroll: scrollPos(),
					cancelled: "pointercancel" === e.type
				});
				press = null;
				if (!kind && down.menu && "pointercancel" === e.type) kind = "long";
				if ("tap" !== kind) {
					buttonDown = false;
					boxDown = null;
				}
				if (!kind) return;
				if (editing.value) finishEdit();
				const s = sel.value;
				const action = tapAction(kind, down.hit, {
					active: {
						row: s.row,
						col: s.col
					},
					collapsed: isCollapsed(s),
					inSelection: inSelectionHit(down.hit),
					noEdit: down.noEdit
				});
				if ("edit" === action) {
					swallowTouchEnd = true;
					touchEdit();
					return;
				}
				if ("menu" !== action) selectHit(down.hit);
				if (keyboardUp && isCoarse.value) setKeyboard("none");
				else focusInput();
				if ("tap" !== kind) {
					swallowTouchEnd = true;
					openMenu({
						top: down.y,
						bottom: down.y,
						left: down.x,
						right: down.x
					});
				}
			}
			/**
			* A press on a range handle (T4): the opposite corner becomes the anchor and the active cell, and this corner
			* follows the pointer through the mouse drag's own path (dragTo, autoScroll). The handle alone has
			* `touch-action: none`, so a press anywhere else still pans. The offset keeps the dragged corner cell under the
			* finger: a still press changes nothing, and the first pixel of movement doesn't jump to the next cell.
			*/
			function handleDown(e, which) {
				if (!e.isPrimary || 0 !== e.button) return;
				const range = getRange(sel.value);
				const last = viewCols.value.length - 1;
				const fixed = "end" === which ? [range.top, range.left] : [range.bottom, Math.min(range.right, last)];
				const moved = "end" === which ? [range.bottom, Math.min(range.right, last)] : [range.top, range.left];
				const h = head.value.querySelector(`[data-h="${moved[1]}"]`).getBoundingClientRect();
				const top = body.value.getBoundingClientRect().top;
				closeNote();
				press = null;
				setSel({
					...createSelection(fixed[0], fixed[1]),
					focusRow: moved[0],
					focusCol: moved[1]
				}, { reveal: false });
				drag = {
					kind: "cell",
					handle: true,
					x: e.clientX,
					y: e.clientY,
					ox: h.left + h.width / 2 - e.clientX,
					oy: top + (moved[0] + .5) * rowHeight.value - e.clientY
				};
				scroller.value.setPointerCapture(e.pointerId);
			}
			/** A handle's release: no compat mouse events (a still press would click the cell under it); keyboard down. */
			function handleUp(e) {
				if (isTouch(e.pointerType)) swallowTouchEnd = true;
				if (keyboardUp && isCoarse.value) setKeyboard("none");
				else focusInput();
			}
			/** A tap on the active cell: its picker (dropdown, date, time) or the text editor, with the keyboard up. */
			function touchEdit() {
				const s = sel.value;
				const col = viewCols.value[s.col];
				if (onTotal(s) || isReadOnly(s.row, s.col)) {
					focusInput();
					startEdit(MODE_EDIT);
					return;
				}
				if (!isCoarse.value) focusInput();
				else if (!isPicker(col)) setKeyboard(KEYPADS[col.type] || "text");
				if (BUTTONS[col.type]) openPicker();
				else startEdit(MODE_EDIT, activeText());
			}
			/**
			* Rule 4: the on-screen keyboard follows the focus input's inputmode, which the browser reads when the input
			* gains focus - so set it and focus again, inside the tap's own gesture (iOS raises a keyboard only there).
			*/
			function setKeyboard(inputMode) {
				const el = input.value;
				keyboardUp = "none" !== inputMode;
				el.setAttribute("inputmode", inputMode);
				el.blur();
				el.focus({ preventScroll: true });
			}
			/** After a long-press (no click under the menu on iOS, A10) or a tap that opened the editor: no compat mouse events. */
			function onTouchEnd(e) {
				if (swallowTouchEnd) {
					swallowTouchEnd = false;
					if (e.cancelable) e.preventDefault();
				}
			}
			/** A click on a result cell opens its details (no capture there, so the target is the real one). */
			function onClick(e) {
				if (0 !== e.button || e.shiftKey || e.target.closest("a")) return;
				const hit = hitTest(e.target);
				if (hit && "cell" === hit.kind && hit.col === resultCol.value && isCollapsed(sel.value)) openResult();
			}
			function onDblClick(e) {
				const at = document.elementFromPoint(e.clientX, e.clientY);
				const hit = hitTest(at);
				if (hit && !editing.value && "cell" === hit.kind && hit.col !== resultCol.value && !at.closest("[data-cbtn],[data-chk]")) startEdit(MODE_EDIT, activeText());
			}
			function onScroll() {
				if (frame) return;
				frame = requestAnimationFrame(() => {
					closeOnScroll();
					frame = 0;
					scrollTop = scroller.value?.scrollTop || 0;
					scrollX.value = Math.round(Math.abs(scroller.value?.scrollLeft || 0));
					updateWindow();
					placeInput();
				});
			}
			function shortcut(keys) {
				return keys.map((key) => keyLabel(key, t.value.keys, mac)).join("+");
			}
			/** The menu items for the current selection (board "Context menu"). */
			function buildMenu() {
				const range = getRange(sel.value);
				const count = range.bottom - range.top + 1;
				const m = t.value.menu;
				const wholeRows = 0 === range.left && range.right >= viewCols.value.length - 1;
				const clip = "undefined" !== typeof navigator ? navigator.clipboard : null;
				const lockedAll = !!props.canDeleteRow && store.rows.slice(range.top, range.bottom + 1).every((row) => !deletable(row));
				const rowItems = props.fixedRows ? [] : [
					{
						id: "insertAbove",
						label: format(m.insertAbove, { count }),
						shortcut: shortcut([
							"Mod",
							"Shift",
							"="
						])
					},
					{
						id: "insertBelow",
						label: format(m.insertBelow, { count })
					},
					{
						id: "deleteRows",
						label: format(m.deleteRows, { count }),
						shortcut: shortcut(["Mod", "-"]),
						disabled: lockedAll,
						explain: true
					},
					{ sep: true }
				];
				const moveItems = props.reorder ? [
					{
						id: "moveUp",
						label: format(m.moveUp, { count }),
						shortcut: shortcut([
							"Alt",
							"Shift",
							"ArrowUp"
						]),
						disabled: range.top <= 0
					},
					{
						id: "moveDown",
						label: format(m.moveDown, { count }),
						shortcut: shortcut([
							"Alt",
							"Shift",
							"ArrowDown"
						]),
						disabled: range.bottom >= store.rows.length - 1
					},
					{ sep: true }
				] : [];
				return [
					{
						id: "cut",
						label: m.cut,
						shortcut: shortcut(["Mod", "X"])
					},
					{
						id: "copy",
						label: m.copy,
						shortcut: shortcut(["Mod", "C"])
					},
					{
						id: "paste",
						label: m.paste,
						shortcut: shortcut(["Mod", "V"]),
						disabled: !clip?.read && !clip?.readText,
						explain: true
					},
					{ sep: true },
					...rowItems,
					...moveItems,
					{
						id: "clear",
						label: wholeRows ? format(m.clearRows, { count }) : m.clearCells,
						shortcut: shortcut(["Delete"])
					}
				];
			}
			function activeCellBox() {
				return (activeCellEl() || scroller.value).getBoundingClientRect();
			}
			/**
			* Open the context menu: at a point (right-click), or under the active cell with the first item focused
			* (Shift+F10, the ContextMenu key).
			*/
			function openMenu(point) {
				if (editing.value) finishEdit();
				if (onTotal()) {
					cellNote();
					return;
				}
				resultPop.value?.close();
				closeNote();
				menuItems.value = buildMenu();
				nextTick(() => {
					pinPops();
					menu.value.open(point || activeCellBox(), { focusFirst: !point });
				});
			}
			function scrollPos() {
				return scroller.value.scrollTop + "," + scroller.value.scrollLeft;
			}
			/** Where the cells sit on screen: the grid's scroll offsets and the scroller's box (a page or ancestor scroll moves that). */
			function popAt() {
				const box = scroller.value.getBoundingClientRect();
				return scrollPos() + "," + Math.round(box.left) + "," + Math.round(box.top);
			}
			/** A popover opened: remember where the cells were and watch the page's scrolls until they move. */
			function pinPops() {
				popScroll = popAt();
				watchPage(true);
			}
			/**
			* Popovers sit in the top layer, so they don't move with the grid: close them when it scrolls, or the page or an
			* ancestor does. Only on a real move - a scroll event already on its way when the popover opened carries the
			* offsets it opened at, and a scroll inside an open list or somewhere else on the page moves no cell.
			*/
			function closeOnScroll() {
				if (popAt() !== popScroll) {
					watchPage(false);
					menu.value?.close();
					resultPop.value?.close();
					closeNote();
					closeList();
					closeCalendar();
				}
			}
			/** A scroll outside the grid (the admin page, a scrolling ancestor): the same frame-deferred check as onScroll(). */
			function onPageScroll(e) {
				if (pageFrame || root.value?.contains(e.target)) return;
				pageFrame = requestAnimationFrame(() => {
					pageFrame = 0;
					closeOnScroll();
				});
			}
			/**
			* `scroll` doesn't bubble, so the page's and every ancestor's reach the grid only in the capture phase on
			* `window`. Passive, and only from a popover's opening to the next real move (or unmount), not for the grid's life:
			* the game edit screen mounts many grids.
			*/
			function watchPage(on) {
				if (on !== pageWatch) {
					pageWatch = on;
					window[on ? "addEventListener" : "removeEventListener"]("scroll", onPageScroll, {
						capture: true,
						passive: true
					});
				}
			}
			function onContextMenu(e) {
				if (e.target === input.value) {
					if (!editing.value) {
						e.preventDefault();
						openMenu();
					}
					return;
				}
				if (e.target.closest("[data-handle]")) {
					e.preventDefault();
					return;
				}
				if (e.target.closest("a") || !hitTest(e.target)) return;
				e.preventDefault();
				if (press || "touch" === e.pointerType) {
					if (press) press.menu = true;
					return;
				}
				const at = {
					top: e.clientY,
					bottom: e.clientY,
					left: e.clientX,
					right: e.clientX
				};
				if (e.buttons) {
					root.value.addEventListener("pointerup", (up) => 2 === up.button && openMenu(at), { once: true });
					return;
				}
				openMenu(at);
			}
			function onMenu(id) {
				focusInput();
				switch (id) {
					case "cut":
					case "copy":
						document.execCommand(id);
						return;
					case "paste": return pasteFromSystem();
					case "insertAbove":
					case "insertBelow": return insertRows("insertBelow" === id);
					case "deleteRows": return deleteRows();
					case "moveUp":
					case "moveDown": return moveRows("moveUp" === id ? -1 : 1);
					case "clear": return clearRange();
				}
			}
			/** Menu "Paste": the async clipboard, HTML first like a paste event (A1); a refusal says to press Ctrl+V. */
			async function pasteFromSystem() {
				const clip = await readSystemClipboard();
				if (!clip) {
					showNote(say("pasteBlocked", { keys: shortcut(["Mod", "V"]) }));
					return;
				}
				pasteBlock(clip);
			}
			/**
			* The Validation board's message under the active cell (board "Paste blocked"). A `manual` popover: it
			* never takes focus or closes the others; the next key, click, scroll or leaving the grid closes it.
			* aria-hidden - the assertive live region reads the same text.
			*
			* @param {string} text
			* @param {'info'|'warn'|'bad'} [level]
			* @param {boolean} [urgent] Assertive (an action failed) or polite (the active cell's message).
			*/
			function showNote(text, level = "info", urgent = true) {
				announce(text, urgent);
				note.value = {
					text,
					level
				};
				nextTick(() => {
					const pop = noteEl.value;
					if (!note.value) return;
					if (!pop.matches(":popover-open")) pop.showPopover();
					const pos = place(activeCellBox(), pop.getBoundingClientRect(), {
						width: document.documentElement.clientWidth,
						height: document.documentElement.clientHeight
					}, {
						rtl: "rtl" === props.dir,
						above: onTotal()
					});
					pop.style.left = pos.left + "px";
					pop.style.top = pos.top + "px";
					pinPops();
				});
			}
			function closeNote() {
				if (note.value) {
					note.value = null;
					noteEl.value?.hidePopover();
				}
			}
			/** The result popover's row: its result, title ("Row 4 · Jan Novák") and accessible name. */
			const popResult = computed(() => {
				store.version.value;
				const index = null === popRid.value ? -1 : store.indexOf(popRid.value);
				const row = store.rows[index];
				const res = row && resultOf(row);
				if (!res) return null;
				const name = headText(row) || displayText(viewCols.value[0], row[viewCols.value[0]?.name]);
				const head = say("resultTitle", { row: index + 1 });
				return {
					result: res,
					title: name ? head + " · " + name : head,
					label: say("resultLabel", { row: index + 1 })
				};
			});
			/** Open the active row's result details under its result cell (click, or Enter / F2 on the cell). */
			function openResult() {
				const row = store.rows[sel.value.row];
				if (!row || !resultOf(row)) return false;
				menu.value?.close();
				closeNote();
				popRid.value = row._rid;
				nextTick(() => {
					const cell = root.value.querySelector("#" + CSS.escape(cellId(row._rid, resultCol.value)));
					pinPops();
					resultPop.value.open((cell || scroller.value).getBoundingClientRect());
				});
				return true;
			}
			/** "Go to cell": select the cell the problem is about, in the popover's row. */
			function onGoto(column) {
				const index = store.indexOf(popRid.value);
				const col = viewCols.value.findIndex((c) => c.name === column);
				resultPop.value.close();
				focusInput();
				if (-1 !== index && -1 !== col) setSel(createSelection(index, col));
			}
			/** A popover closed: give focus back to the grid unless the user took it somewhere else. */
			function onPopClosed() {
				const el = document.activeElement;
				if (!el || el === document.body) focusInput();
			}
			function measure() {
				const style = getComputedStyle(root.value);
				const rh = parseFloat(style.getPropertyValue("--anwp-sheet-row-height"));
				if (rh > 0) rowHeight.value = rh;
				viewportH.value = Math.max(0, scroller.value.clientHeight - head.value.offsetHeight);
				viewWidth.value = scroller.value.clientWidth;
				updateWindow();
				placeInput();
			}
			function onCoarseChange(e) {
				coarseAuto.value = e.matches;
			}
			watch(isCoarse, () => {
				if (native.value) finishEdit();
				keyboardUp = false;
				nextTick(measure);
			});
			/**
			* T6: keep the editor above the on-screen keyboard. The visual viewport ends where the keyboard begins; when
			* the editor (or the native input) ends below it, scroll it into view.
			*/
			function keepEditorVisible() {
				const vv = window.visualViewport;
				const el = native.value ? nativeEl.value : input.value;
				if (el.getBoundingClientRect().bottom > vv.offsetTop + vv.height) el.scrollIntoView({ block: "nearest" });
			}
			/** Rule 7: the visualViewport listeners live only while an editor is open on a coarse pointer. */
			function watchViewport(on) {
				const vv = window.visualViewport;
				for (const type of ["resize", "scroll"]) vv?.[on ? "addEventListener" : "removeEventListener"](type, keepEditorVisible);
			}
			watch(() => editing.value && isCoarse.value, watchViewport);
			let widthFrame = 0;
			/**
			* The root's width decides the view; the scroller's own size (its `height`) the grid's window. The width
			* lands a frame later: switching views inside the observer's callback resizes the root it observes, and
			* WebKit logs "ResizeObserver loop completed with undelivered notifications".
			*/
			function onResize() {
				measure();
				cancelAnimationFrame(widthFrame);
				widthFrame = requestAnimationFrame(() => {
					rootWidth.value = root.value.clientWidth;
				});
			}
			/**
			* The rows the cards and the dialog walk: the non-blank ones - every row with `fixedRows` (a lineup row with no
			* stats yet is still a player to fill in).
			*/
			function formRows() {
				return props.fixedRows ? store.rows.map((row, index) => ({
					row,
					index
				})) : store.nonBlank();
			}
			/** The cards, while the row form is on. */
			const cardItems = computed(() => {
				store.version.value;
				return rowForm.value ? formRows() : [];
			});
			/**
			* One card's content (board Phone `list`): the row's first two visible values that aren't empty (checkbox
			* columns skipped - a bare "1" says nothing), "N problems" in place of the second when it has red cells.
			*/
			function describeCard(row) {
				const texts = props.rowHeader ? [headText(row)] : [];
				for (const col of viewCols.value) {
					const text = "checkbox" === col.type ? "" : displayText(col, row[col.name]);
					if (text && texts.push(text) >= 2) break;
				}
				const count = store.problems(row._rid);
				const res = props.result ? resultOf(row) : null;
				return {
					title: texts[0] ?? "",
					sub: count ? format(t.value.problems, { count }) : texts[1] ?? "",
					bad: count > 0,
					staged: !count && viewCols.value.some((col) => !!markOf(row, col)),
					chip: res && [...CHIPS[res.state], t.value.states[res.state]],
					pending: props.result && !res
				};
			}
			/** A card tap: its row becomes the active row (the column stays) and the edit dialog opens on it (T8). */
			function openForm(index) {
				const row = store.rows[index];
				if (!row) return;
				setSel(createSelection(index, Math.min(sel.value.col, Math.max(0, viewCols.value.length - 1))), { reveal: false });
				formRid.value = row._rid;
				nextTick(() => formEl.value?.open());
			}
			/** Add Row: the dialog on a new row after the last non-blank one - a blank row already there, else one appended (one undo step). */
			function addForm() {
				const list = store.nonBlank();
				const at = list.length ? list[list.length - 1].index + 1 : 0;
				if (at >= store.rows.length && !commitSteps([insertSteps(store.rows.length, 1)])) return;
				openForm(at);
			}
			/** The dialog's row: its index, "of M" (rows up to the last filled one), the filled rows around it, its result. */
			const form = computed(() => {
				store.version.value;
				const index = null === formRid.value ? -1 : store.indexOf(formRid.value);
				if (-1 === index) return null;
				const list = formRows();
				const row = store.rows[index];
				let prev = -1;
				let next = -1;
				for (const item of list) if (item.index < index) prev = item.index;
				else if (item.index > index && -1 === next) next = item.index;
				return {
					row,
					index,
					count: Math.max(list.length ? list[list.length - 1].index : 0, index) + 1,
					prev,
					next,
					result: props.result ? resultOf(row) : null
				};
			});
			/** A field's flag in the dialog: its level and words. */
			function formFlag(col) {
				const row = form.value?.row;
				const flag = row && flagOf(row, col);
				return flag ? {
					level: flag.level,
					text: flagText(row, col)
				} : null;
			}
			function formMark(col) {
				return markOf(form.value?.row, col);
			}
			function formPlaceholder(col) {
				return placeholderOf(col, form.value?.row);
			}
			function formReadOnly(col) {
				return isReadOnlyRow(col, form.value?.row);
			}
			function formReadOnlyText(col) {
				return readOnlyText(col, form.value?.row);
			}
			/** A dialog field's value: the grid's one write path (rule 5), one undo step that lands on the cell. */
			function onFormCommit(c, write) {
				const index = store.indexOf(formRid.value);
				if (-1 === index) return;
				setSel(createSelection(index, c), { reveal: false });
				commitCells([{
					row: index,
					col: c,
					...write
				}]);
			}
			/** Previous / Next: the filled row before / after (the active row and the card list follow). */
			function onFormMove(delta) {
				const to = delta < 0 ? form.value?.prev : form.value?.next;
				if (void 0 === to || -1 === to) return;
				formRid.value = store.rows[to]._rid;
				setSel(createSelection(to, sel.value.col), { reveal: false });
				cardsEl.value?.reveal(to, false);
			}
			/** Closed: focus goes back to the row's card (Add Row, when the row stayed blank). */
			function onFormClosed() {
				const index = store.indexOf(formRid.value);
				formRid.value = null;
				if (rowForm.value) nextTick(() => cardsEl.value?.reveal(index, true) || cardsEl.value?.focusBar("add"));
			}
			/** The paste box's rows go after the last non-blank row: its number (0 = none). */
			const pasteAfter = computed(() => {
				store.version.value;
				const list = store.nonBlank();
				return list.length ? list[list.length - 1].index + 1 : 0;
			});
			/**
			* The paste box (T9, D20): the cards' Paste, or `openPaste()` in either view. It reads the clipboard at once,
			* so this runs inside the tap. In the grid view an open edit is committed and popovers close first.
			*
			* @param {'bar'|'api'} from
			*/
			function openPaste(from) {
				if (props.fixedRows) return;
				if (!rowForm.value) {
					finishEdit();
					menu.value.close();
					resultPop.value.close();
					closeNote();
				}
				pasteFrom = from;
				pasteEl.value.open();
			}
			/** "Add N Rows": the paste pipeline onto the row after the last filled one (rule 5: one undo step, a blank row reused). */
			function onPasteAdd(clip) {
				const at = pasteAfter.value;
				if (!pasteBlock(clip, createSelection(at, 0))) return;
				if (rowForm.value) nextTick(() => cardsEl.value?.reveal(at, false));
				else focusInput();
			}
			/** Closed: from the cards' Paste, focus goes back there (WebKit never focused the tapped button, so the dialog can't restore it). */
			function onPasteClosed() {
				if ("bar" === pasteFrom && rowForm.value) cardsEl.value?.focusBar("paste");
				pasteFrom = null;
			}
			watch(form, (now) => {
				if (!now && formEl.value?.isOpen()) formEl.value.close();
			});
			watch(rowForm, (on) => {
				const had = focused.value;
				formEl.value?.close();
				formRid.value = null;
				if (on) {
					finishEdit();
					menu.value.close();
					resultPop.value.close();
					closeNote();
					nextTick(() => cardsEl.value.reveal(sel.value.row, had) || had && cardsEl.value.focusBar());
					return;
				}
				nextTick(() => {
					measure();
					revealCell(sel.value.row, sel.value.col);
					if (had) focusInput();
				});
			});
			onMounted(() => {
				lang.value = root.value.closest("[lang]")?.lang || void 0;
				if (window.matchMedia) {
					coarseQuery = window.matchMedia("(pointer: coarse)");
					coarseAuto.value = coarseQuery.matches;
					coarseQuery.addEventListener("change", onCoarseChange);
				}
				resetInput();
				rootWidth.value = root.value.clientWidth;
				measure();
				if ("undefined" !== typeof ResizeObserver) {
					resizeObs = new ResizeObserver(onResize);
					resizeObs.observe(root.value);
					resizeObs.observe(scroller.value);
				}
			});
			onUpdated(placeInput);
			onBeforeUnmount(() => {
				resizeObs?.disconnect();
				coarseQuery?.removeEventListener("change", onCoarseChange);
				watchViewport(false);
				watchPage(false);
				cancelAnimationFrame(pageFrame);
				cancelAnimationFrame(frame);
				cancelAnimationFrame(widthFrame);
				stopAutoScroll();
			});
			__expose({
				/** Append `n` blank rows (one undo step); none with `fixedRows`. */
				addRows(n = 1) {
					const count = props.fixedRows ? 0 : Math.max(0, Math.floor(n));
					if (count && commitSteps([insertSteps(store.rows.length, count)])) announce(say("rowsAdded", { count }));
				},
				/**
				* Add rows after the last one - the next server window of a long list (`end-reached`). History, selection,
				* flags and results stay; ids already in the grid are replaced. Not a user action: no undo step, no `change`;
				* `update:rows` carries the longer array.
				*
				* @param {object[]} rows
				* @returns {number} Rows added.
				*/
				appendRows(rows) {
					const count = store.append(rows);
					if (count) {
						lastLoaded = store.rows;
						emit("update:rows", store.rows);
						nextTick(checkEnd);
					}
					return count;
				},
				/**
				* Change values of rows already in the grid, by `_rid` (data that arrived for the rows shown, e.g. AI
				* suggestions). Not a user action: no undo step, no `change`; `update:rows` carries the new array.
				*
				* @param {object[]} rows `{_rid, ...values}` each.
				* @returns {number} Rows updated.
				*/
				updateRows(rows) {
					const count = store.update(rows);
					if (count) {
						lastLoaded = store.rows;
						emit("update:rows", store.rows);
					}
					return count;
				},
				/** The paste box (D20), for a Paste button of the consumer's own: call it inside the click. */
				openPaste: () => openPaste("api"),
				/** Start over: `minRows` blank rows (none with `fixedRows`), no history, no results. */
				clear() {
					store.load([], padTo());
					endSentAt = -1;
					lastLoaded = store.rows;
					cancelEdit();
					sel.value = createSelection();
					emit("update:rows", store.rows);
				},
				/** Rows with data (and passing `predicate`, when given). */
				nonEmptyRows(predicate) {
					return store.rows.filter((row) => !isBlankRow(row, allNames.value) && (!predicate || predicate(row)));
				},
				/**
				* Split the rows for an import (D13): `{send, blocked}` - non-blank rows with no red cell, and the ids of
				* the rest, each of which now shows an `error` result listing its red cells with "Go to cell". Amber
				* cells are sent. Answer the sent rows with `setRowState` by `_rid`.
				*/
				importRows: () => store.importRows({
					message: (count) => say("fixCells", { count }),
					note: say("blockedNote"),
					text: flagText
				}),
				/** Row result by id: `{state, message, note, links: [{label, url}], details}`; null removes it. */
				setRowState: (rid, state) => store.setRowState(rid, state),
				/** A cell flag by id (server validation): `{level: 'error'|'warn', message}`; null removes it. */
				setCellState: (rid, col, state) => store.setCellState(rid, col, state),
				/** Select a cell by row id and column name, and focus the grid. */
				focusCell(rid, column) {
					const row = store.indexOf(rid);
					const col = viewCols.value.findIndex((c) => c.name === column);
					if (-1 === row) return false;
					setSel(createSelection(row, Math.max(0, col)));
					focusInput();
					return true;
				},
				/** Scroll a row into view by id. */
				scrollToRow(rid) {
					const row = store.indexOf(rid);
					if (-1 !== row) revealCell(row, sel.value.col);
				},
				/** The current rows (plain objects with `_rid`). */
				getRows: () => store.rows
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					ref_key: "root",
					ref: root,
					class: normalizeClass(["anwp-sheet", {
						"is-focused": focused.value,
						"is-editing": editing.value,
						"is-moving-rows": !!moving.value,
						"is-scrolled-x": scrolledX.value,
						"is-coarse": isCoarse.value,
						"is-tall-head": __props.wrapHeaders
					}]),
					dir: __props.dir,
					onFocusin: onFocusIn,
					onFocusout: onFocusOut,
					onContextmenu: onContextMenu,
					onTouchend: onTouchEnd
				}, [
					rowForm.value ? (openBlock(), createBlock(_sfc_main$12, {
						key: 0,
						ref_key: "cardsEl",
						ref: cardsEl,
						items: cardItems.value,
						describe: describeCard,
						active: sel.value.row,
						height: __props.height,
						strings: t.value,
						fixed: __props.fixedRows,
						onOpen: openForm,
						onPaste: _cache[0] || (_cache[0] = ($event) => openPaste("bar")),
						onAdd: addForm
					}, null, 8, [
						"items",
						"active",
						"height",
						"strings",
						"fixed"
					])) : createCommentVNode("", true),
					rowForm.value ? (openBlock(), createBlock(_sfc_main$11, {
						key: 1,
						ref_key: "formEl",
						ref: formEl,
						id: uid,
						row: form.value?.row ?? null,
						index: form.value?.index ?? 0,
						count: form.value?.count ?? 0,
						"has-prev": -1 !== (form.value?.prev ?? -1),
						"has-next": -1 !== (form.value?.next ?? -1),
						columns: viewCols.value,
						flag: formFlag,
						mark: formMark,
						placeholder: formPlaceholder,
						"read-only": formReadOnly,
						"read-only-text": formReadOnlyText,
						result: form.value?.result ?? null,
						chip: form.value?.result ? CHIPS[form.value.result.state] : null,
						strings: t.value,
						coarse: isCoarse.value,
						onCommit: onFormCommit,
						onMove: onFormMove,
						onClosed: onFormClosed
					}, null, 8, [
						"row",
						"index",
						"count",
						"has-prev",
						"has-next",
						"columns",
						"result",
						"chip",
						"strings",
						"coarse"
					])) : createCommentVNode("", true),
					createVNode(_sfc_main$10, {
						ref_key: "pasteEl",
						ref: pasteEl,
						id: uid,
						columns: viewCols.value,
						after: pasteAfter.value,
						strings: t.value,
						coarse: isCoarse.value,
						onAdd: onPasteAdd,
						onClosed: onPasteClosed
					}, null, 8, [
						"columns",
						"after",
						"strings",
						"coarse"
					]),
					withDirectives(createBaseVNode("div", {
						id: uid,
						ref_key: "scroller",
						ref: scroller,
						class: normalizeClass(["anwp-sheet__scroll", { "has-totals": showTotals.value }]),
						role: "grid",
						tabindex: "-1",
						"aria-label": t.value.gridLabel,
						"aria-rowcount": rowCount.value + 1 + footCount.value,
						"aria-colcount": viewCols.value.length + (__props.result ? 2 : 1),
						"aria-multiselectable": "true",
						style: normalizeStyle({
							maxHeight: __props.height || void 0,
							"--anwp-sheet-foot-rows": footList.value.length || void 0,
							scrollPaddingInlineStart: pinCount.value ? colStarts.value[pinCount.value] + "px" : void 0
						}),
						onScroll,
						onMousedown: onMouseDown,
						onPointerdown: onPointerDown,
						onPointermove: onPointerMove,
						onPointerup: onPointerUp,
						onPointercancel: onPointerUp,
						onClick,
						onDblclick: onDblClick
					}, [
						createBaseVNode("div", {
							ref_key: "head",
							ref: head,
							class: "anwp-sheet__head",
							role: "rowgroup",
							style: normalizeStyle({
								width: totalWidth.value + "px",
								minWidth: "100%"
							})
						}, [createBaseVNode("div", {
							class: "anwp-sheet__row anwp-sheet__row--head",
							role: "row",
							"aria-rowindex": "1",
							style: normalizeStyle(gridStyle.value)
						}, [
							createBaseVNode("div", _hoisted_3$7, toDisplayString(t.value.corner), 1),
							(openBlock(true), createElementBlock(Fragment, null, renderList(viewCols.value, (col, c) => {
								return openBlock(), createElementBlock("div", {
									key: col.name,
									class: normalizeClass(["anwp-sheet__h", [{
										"is-num": isNumeric(col),
										"is-wrap": __props.wrapHeaders,
										"is-sel": colSelected(c),
										"is-ro": true === col.readOnly
									}, pinClass(c)]]),
									style: normalizeStyle(pinStyles.value[c]),
									role: "columnheader",
									"aria-colindex": c + 2,
									"data-h": c,
									title: headHint(col)
								}, [true === col.readOnly ? (openBlock(), createElementBlock("span", _hoisted_5$6)) : createCommentVNode("", true), createBaseVNode("span", _hoisted_6$6, toDisplayString(col.title ?? col.name), 1)], 14, _hoisted_4$7);
							}), 128)),
							__props.result ? (openBlock(), createElementBlock("div", {
								key: 0,
								class: normalizeClass(["anwp-sheet__h anwp-sheet__h--result", { "is-sel": colSelected(resultCol.value) }]),
								role: "columnheader",
								"aria-colindex": viewCols.value.length + 2
							}, toDisplayString(t.value.result), 11, _hoisted_7$5)) : createCommentVNode("", true)
						], 4)], 4),
						createBaseVNode("div", {
							ref_key: "body",
							ref: body,
							class: "anwp-sheet__body",
							role: "rowgroup",
							style: normalizeStyle({
								width: totalWidth.value + "px",
								minWidth: "100%",
								height: bodyHeight.value + "px"
							})
						}, [
							(openBlock(true), createElementBlock(Fragment, null, renderList(rendered.value, (item) => {
								return openBlock(), createElementBlock("div", {
									key: item.row._rid,
									class: "anwp-sheet__row",
									role: "row",
									"aria-rowindex": item.index + 2,
									style: normalizeStyle([gridStyle.value, { top: item.index * rowHeight.value + "px" }])
								}, [
									createBaseVNode("div", {
										class: normalizeClass(["anwp-sheet__rn", {
											"is-sel": rowSelected(item.index),
											"is-label": !!__props.rowHeader,
											"is-grab": canGrab(item.index),
											"is-moving": isMoving(item.index)
										}]),
										role: "rowheader",
										"aria-colindex": "1",
										"data-rn": item.index
									}, [canGrab(item.index) ? (openBlock(), createElementBlock("span", _hoisted_10$5)) : createCommentVNode("", true), __props.rowHeader ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("span", _hoisted_11$5, toDisplayString(headOf(item.row).badge), 1), createBaseVNode("span", _hoisted_12$5, toDisplayString(headOf(item.row).label), 1)], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [createTextVNode(toDisplayString(item.index + 1), 1)], 64))], 10, _hoisted_9$5),
									(openBlock(true), createElementBlock(Fragment, null, renderList(viewCols.value, (col, c) => {
										return openBlock(), createElementBlock("div", {
											id: cellId(item.row._rid, c),
											key: col.name,
											class: normalizeClass(["anwp-sheet__c", cellClass(item, col, c)]),
											style: normalizeStyle(pinStyles.value[c]),
											role: "gridcell",
											"aria-colindex": c + 2,
											"aria-selected": inSelection(item.index, c) || void 0,
											"aria-readonly": isReadOnlyRow(col, item.row) || void 0,
											"aria-invalid": "error" === flagOf(item.row, col)?.level || void 0,
											title: flagText(item.row, col) || markOf(item.row, col)?.title || void 0,
											"data-r": item.index,
											"data-c": c
										}, [
											hasLock(item, col, c) ? (openBlock(), createElementBlock("span", _hoisted_14$5)) : createCommentVNode("", true),
											null !== checkOf(col, item.row) ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("span", {
												class: normalizeClass(["anwp-sheet__chk", { "is-on": checkOf(col, item.row) }]),
												"data-chk": "",
												"aria-hidden": "true"
											}, [..._cache[3] || (_cache[3] = [createBaseVNode("span", { class: "dashicons dashicons-yes" }, null, -1)])], 2), createBaseVNode("span", _hoisted_15$5, toDisplayString(checkOf(col, item.row) ? t.value.checked : t.value.unchecked), 1)], 64)) : placeholderOf(col, item.row) ? (openBlock(), createElementBlock("span", _hoisted_16$5, toDisplayString(placeholderOf(col, item.row)), 1)) : (openBlock(), createElementBlock(Fragment, { key: 3 }, [createTextVNode(toDisplayString(unref(displayText)(col, item.row[col.name])), 1)], 64)),
											markOf(item.row, col) ? (openBlock(), createElementBlock(Fragment, { key: 4 }, [markOf(item.row, col).label ? (openBlock(), createElementBlock("span", _hoisted_17$4, toDisplayString(markOf(item.row, col).label), 1)) : createCommentVNode("", true), createBaseVNode("span", _hoisted_18$4, toDisplayString(markOf(item.row, col).title), 1)], 64)) : createCommentVNode("", true),
											hasButton(item, col, c) ? (openBlock(), createElementBlock("span", _hoisted_19$4, [createBaseVNode("span", { class: normalizeClass(["dashicons", "dashicons-" + BUTTONS[col.type]]) }, null, 2)])) : createCommentVNode("", true)
										], 14, _hoisted_13$5);
									}), 128)),
									__props.result ? (openBlock(), createElementBlock("div", {
										key: 0,
										id: cellId(item.row._rid, resultCol.value),
										class: normalizeClass(["anwp-sheet__r", resultClass(item)]),
										role: "gridcell",
										"aria-readonly": "true",
										"aria-colindex": viewCols.value.length + 2,
										"aria-selected": inSelection(item.index, resultCol.value) || void 0,
										"aria-haspopup": resultOf(item.row) ? "dialog" : void 0,
										"data-r": item.index,
										"data-c": resultCol.value
									}, [resultOf(item.row) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
										createBaseVNode("span", { class: normalizeClass(["anwp-sheet__chip", "is-" + CHIPS[resultOf(item.row).state][0]]) }, [createBaseVNode("span", {
											class: normalizeClass(["dashicons", "dashicons-" + CHIPS[resultOf(item.row).state][1]]),
											"aria-hidden": "true"
										}, null, 2), createTextVNode(toDisplayString(t.value.states[resultOf(item.row).state]), 1)], 2),
										createBaseVNode("span", { class: normalizeClass(["anwp-sheet__rmsg", { "is-warn": resultOf(item.row).warn }]) }, toDisplayString(resultOf(item.row).message), 3),
										resultOf(item.row).links.length ? (openBlock(), createElementBlock("span", _hoisted_21$4, [(openBlock(true), createElementBlock(Fragment, null, renderList(resultOf(item.row).links, (link) => {
											return openBlock(), createElementBlock("a", {
												key: link.url,
												href: link.url,
												target: "_blank",
												rel: "noopener noreferrer"
											}, toDisplayString(link.label), 9, _hoisted_22$4);
										}), 128))])) : createCommentVNode("", true),
										resultOf(item.row).details.length ? (openBlock(), createElementBlock("span", _hoisted_23$4)) : createCommentVNode("", true)
									], 64)) : !unref(isBlankRow)(item.row, allNames.value) ? (openBlock(), createElementBlock("span", _hoisted_24$4, toDisplayString(t.value.notImported), 1)) : createCommentVNode("", true)], 10, _hoisted_20$4)) : createCommentVNode("", true)
								], 12, _hoisted_8$5);
							}), 128)),
							rangeBox.value ? (openBlock(), createElementBlock("div", {
								key: 0,
								class: "anwp-sheet__range",
								"aria-hidden": "true",
								style: normalizeStyle(rangeBox.value)
							}, null, 4)) : createCommentVNode("", true),
							(openBlock(true), createElementBlock(Fragment, null, renderList(bodyHandles.value, (h) => {
								return openBlock(), createElementBlock("div", {
									key: h.which,
									class: "anwp-sheet__handle",
									"data-handle": h.which,
									"aria-hidden": "true",
									style: normalizeStyle(h.style)
								}, null, 12, _hoisted_25$4);
							}), 128)),
							-1 !== moveDrop.value ? (openBlock(), createElementBlock("div", {
								key: 1,
								class: "anwp-sheet__drop",
								"aria-hidden": "true",
								style: normalizeStyle({ top: moveDrop.value * rowHeight.value - 1 + "px" })
							}, null, 4)) : createCommentVNode("", true),
							pinCount.value ? (openBlock(), createElementBlock("div", {
								key: 2,
								class: "anwp-sheet__pins",
								"aria-hidden": "true",
								style: normalizeStyle({ width: colStarts.value[pinCount.value] + "px" })
							}, [pinRange.value ? (openBlock(), createElementBlock("div", {
								key: 0,
								class: normalizeClass(["anwp-sheet__range", { "is-open-end": pinRange.value.open }]),
								style: normalizeStyle(pinRange.value.style)
							}, null, 6)) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(pinHandles.value, (h) => {
								return openBlock(), createElementBlock("div", {
									key: h.which,
									class: "anwp-sheet__handle",
									"data-handle": h.which,
									style: normalizeStyle(h.style)
								}, null, 12, _hoisted_26$4);
							}), 128))], 4)) : createCommentVNode("", true)
						], 4),
						showTotals.value ? (openBlock(), createElementBlock("div", {
							key: 0,
							ref_key: "foot",
							ref: foot,
							class: "anwp-sheet__foot",
							role: "rowgroup",
							style: normalizeStyle({
								width: totalWidth.value + "px",
								minWidth: "100%"
							})
						}, [createBaseVNode("div", {
							class: "anwp-sheet__row anwp-sheet__row--total",
							role: "row",
							"aria-rowindex": rowCount.value + 2,
							style: normalizeStyle(gridStyle.value)
						}, [
							createBaseVNode("div", {
								class: normalizeClass(["anwp-sheet__rn is-total", { "is-sel": onFoot(-1) }]),
								role: "rowheader",
								"aria-colindex": "1",
								"data-t": ""
							}, toDisplayString(t.value.totalLabel), 3),
							(openBlock(true), createElementBlock(Fragment, null, renderList(viewCols.value, (col, c) => {
								return openBlock(), createElementBlock("div", {
									id: totalId(c),
									key: col.name,
									class: normalizeClass(["anwp-sheet__t", totalClass(c)]),
									style: normalizeStyle(pinStyles.value[c]),
									role: "gridcell",
									"aria-readonly": "true",
									"aria-colindex": c + 2,
									"aria-selected": onFoot(-1) && sel.value.col === c || void 0,
									"data-t": "",
									"data-c": c
								}, ["avg" === totalsData.value[c]?.kind && "" !== totalsData.value[c].value ? (openBlock(), createElementBlock("span", _hoisted_29$3, toDisplayString(t.value.totalAvgTag), 1)) : createCommentVNode("", true), createTextVNode(toDisplayString(totalsData.value[c]?.value), 1)], 14, _hoisted_28$4);
							}), 128)),
							__props.result ? (openBlock(), createElementBlock("div", {
								key: 0,
								class: "anwp-sheet__r anwp-sheet__r--total",
								role: "gridcell",
								"aria-readonly": "true",
								"aria-colindex": viewCols.value.length + 2
							}, null, 8, _hoisted_30$3)) : createCommentVNode("", true)
						], 12, _hoisted_27$4), (openBlock(true), createElementBlock(Fragment, null, renderList(footList.value, (f, i) => {
							return openBlock(), createElementBlock("div", {
								key: "foot-" + i,
								class: "anwp-sheet__row anwp-sheet__row--total anwp-sheet__row--foot",
								role: "row",
								"aria-rowindex": rowCount.value + 3 + i,
								style: normalizeStyle(gridStyle.value)
							}, [
								createBaseVNode("div", {
									class: normalizeClass(["anwp-sheet__rn is-total is-foot", { "is-sel": onFoot(i) }]),
									role: "rowheader",
									"aria-colindex": "1",
									"data-t": "",
									"data-f": i
								}, [createTextVNode(toDisplayString(f.label), 1), f.tag ? (openBlock(), createElementBlock("span", _hoisted_33$3, toDisplayString(f.tag), 1)) : createCommentVNode("", true)], 10, _hoisted_32$3),
								(openBlock(true), createElementBlock(Fragment, null, renderList(viewCols.value, (col, c) => {
									return openBlock(), createElementBlock("div", {
										id: footId(i, c),
										key: col.name,
										class: normalizeClass(["anwp-sheet__t is-foot", footClass(i, c)]),
										style: normalizeStyle(pinStyles.value[c]),
										role: "gridcell",
										"aria-readonly": "true",
										"aria-colindex": c + 2,
										"aria-selected": onFoot(i) && sel.value.col === c || void 0,
										"data-t": "",
										"data-f": i,
										"data-c": c
									}, [footAvg(i, c) ? (openBlock(), createElementBlock("span", _hoisted_35$3, toDisplayString(t.value.totalAvgTag), 1)) : createCommentVNode("", true), createTextVNode(toDisplayString(footText(i, c)), 1)], 14, _hoisted_34$3);
								}), 128)),
								__props.result ? (openBlock(), createElementBlock("div", {
									key: 0,
									class: "anwp-sheet__r anwp-sheet__r--total is-foot",
									role: "gridcell",
									"aria-readonly": "true",
									"aria-colindex": viewCols.value.length + 2
								}, null, 8, _hoisted_36$3)) : createCommentVNode("", true)
							], 12, _hoisted_31$3);
						}), 128))], 4)) : createCommentVNode("", true)
					], 46, _hoisted_2$8), [[vShow, !rowForm.value]]),
					withDirectives(createBaseVNode("textarea", {
						ref_key: "input",
						ref: input,
						class: normalizeClass(["anwp-sheet__input", {
							"is-edit": editing.value && !native.value,
							"is-num": editing.value && isNumeric(viewCols.value[sel.value.col])
						}]),
						rows: "1",
						wrap: editing.value && "textarea" === viewCols.value[sel.value.col]?.type ? "soft" : "off",
						autocomplete: "off",
						autocorrect: "off",
						autocapitalize: "off",
						spellcheck: "false",
						inputmode: isCoarse.value ? "none" : void 0,
						enterkeyhint: isCoarse.value ? "next" : void 0,
						"aria-label": t.value.gridLabel,
						role: combo.value ? "combobox" : void 0,
						"aria-haspopup": combo.value && !isDropdown(viewCols.value[sel.value.col]) ? "time" === viewCols.value[sel.value.col].type ? "listbox" : "grid" : void 0,
						"aria-autocomplete": combo.value && isDropdown(viewCols.value[sel.value.col]) ? "list" : void 0,
						"aria-expanded": combo.value ? !!list.value || calOpen.value : void 0,
						"aria-controls": list.value ? listId : calOpen.value ? calEl.value?.partId : uid,
						"aria-activedescendant": list.value ? listActiveId.value : calOpen.value ? calEl.value?.activeId : activeId.value,
						onKeydown,
						onInput,
						onCompositionstart: onCompositionStart,
						onPaste,
						onCopy,
						onCut,
						onFocus: onInputFocus
					}, null, 42, _hoisted_37$3), [[vShow, !rowForm.value]]),
					createBaseVNode("input", {
						ref_key: "nativeEl",
						ref: nativeEl,
						class: "anwp-sheet__native",
						hidden: !native.value,
						"aria-label": native.value ? colTitle(viewCols.value[sel.value.col]) : void 0,
						onChange: onNativeChange,
						onKeydown: onNativeKeydown
					}, null, 40, _hoisted_38$3),
					ghost.value ? (openBlock(), createElementBlock("div", {
						key: 2,
						ref_key: "ghostEl",
						ref: ghostEl,
						class: normalizeClass(["anwp-sheet__ghost", { "is-num": isNumeric(viewCols.value[sel.value.col]) }]),
						"aria-hidden": "true"
					}, [createBaseVNode("span", null, toDisplayString(ghost.value.text), 1), createBaseVNode("span", _hoisted_39$3, toDisplayString(ghost.value.rest), 1)], 2)) : createCommentVNode("", true),
					createVNode(_sfc_main$14, {
						ref_key: "listEl",
						ref: listEl,
						id: listId,
						label: list.value ? colTitle(viewCols.value[sel.value.col]) : "",
						entries: list.value?.entries,
						total: list.value?.total,
						active: list.value?.active,
						selected: list.value?.selected,
						keep: list.value?.keep ?? null,
						strings: t.value,
						dir: __props.dir,
						onPick: onListPick,
						onKeep: _cache[1] || (_cache[1] = ($event) => finishEdit()),
						onHover: highlight
					}, null, 8, [
						"label",
						"entries",
						"total",
						"active",
						"selected",
						"keep",
						"strings",
						"dir"
					]),
					createVNode(_sfc_main$13, {
						ref_key: "calEl",
						ref: calEl,
						id: calId,
						kind: calKind.value,
						"week-start": __props.weekStart,
						locale: lang.value,
						strings: t.value,
						dir: __props.dir,
						onPick: onCalPick,
						onClear: _cache[2] || (_cache[2] = ($event) => onCalPick("", true))
					}, null, 8, [
						"kind",
						"week-start",
						"locale",
						"strings",
						"dir"
					]),
					createVNode(_sfc_main$16, {
						ref_key: "menu",
						ref: menu,
						items: menuItems.value,
						label: t.value.menuLabel,
						dir: __props.dir,
						onSelect: onMenu,
						onClosed: onPopClosed
					}, null, 8, [
						"items",
						"label",
						"dir"
					]),
					createVNode(_sfc_main$15, {
						ref_key: "resultPop",
						ref: resultPop,
						result: popResult.value?.result,
						title: popResult.value?.title,
						label: popResult.value?.label,
						chip: CHIPS[popResult.value?.result.state],
						strings: t.value,
						dir: __props.dir,
						onGoto,
						onClosed: onPopClosed
					}, null, 8, [
						"result",
						"title",
						"label",
						"chip",
						"strings",
						"dir"
					]),
					createBaseVNode("div", {
						ref_key: "moveEl",
						ref: moveEl,
						class: "anwp-sheet__pop anwp-sheet__drag",
						popover: "manual",
						"aria-hidden": "true",
						style: normalizeStyle({
							left: moveAt.value.left + "px",
							top: moveAt.value.top + "px"
						})
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(moveGhost.value, (g) => {
						return openBlock(), createElementBlock("div", {
							key: g.n,
							class: "anwp-sheet__drag-row"
						}, [
							createBaseVNode("span", _hoisted_40$2, toDisplayString(g.n), 1),
							createBaseVNode("span", _hoisted_41$2, toDisplayString(g.a), 1),
							createBaseVNode("span", _hoisted_42$2, toDisplayString(g.b), 1)
						]);
					}), 128))], 4),
					createBaseVNode("div", {
						ref_key: "noteEl",
						ref: noteEl,
						class: normalizeClass(["anwp-sheet__pop anwp-sheet__msg", "is-" + (note.value?.level || "info")]),
						popover: "manual",
						"aria-hidden": "true"
					}, [createBaseVNode("span", { class: normalizeClass(["dashicons", "info" === note.value?.level ? "dashicons-info-outline" : "dashicons-warning"]) }, null, 2), createBaseVNode("span", null, toDisplayString(note.value?.text), 1)], 2),
					createBaseVNode("div", _hoisted_43$2, toDisplayString(polite.value), 1),
					createBaseVNode("div", _hoisted_44$1, toDisplayString(assertive.value), 1)
				], 42, _hoisted_1$9);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetHelp.vue
	var _hoisted_1$8 = { class: "anwp-sheet-help" };
	var _hoisted_2$7 = { key: 0 };
	var _hoisted_3$6 = {
		key: 1,
		"aria-hidden": "true"
	};
	var _hoisted_4$6 = {
		key: 0,
		"aria-hidden": "true"
	};
	var _hoisted_5$5 = { key: 4 };
	var _hoisted_6$5 = { class: "anwp-sheet-help__label" };
	var _sfc_main$8 = {
		__name: "AnwpSheetHelp",
		props: {
			strings: {
				type: Object,
				default: () => ({})
			},
			/** Show Cmd / Option labels; detected when not given. */
			mac: {
				type: Boolean,
				default: void 0
			},
			/** False where `preventDefault` can't stop the browser's zoom on Ctrl+- / Ctrl+Shift+= (see the demo check). */
			zoomKeys: {
				type: Boolean,
				default: true
			},
			/** G7: the grid has `reorder` - list Alt+Shift+↑ / ↓ (move rows). */
			reorder: {
				type: Boolean,
				default: false
			}
		},
		setup(__props) {
			/**
			* The keyboard help line under the grid (board "Keyboard shortcuts"), generated from `HELP` in
			* keymap.js - the same data the key map is tested against, so it can't drift.
			*/
			const props = __props;
			const ARROWS = [
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight"
			];
			const s = computed(() => mergeStrings(props.strings));
			const isMac = computed(() => props.mac ?? ("undefined" !== typeof navigator && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || "")));
			const entries = computed(() => helpItems({
				zoomKeys: props.zoomKeys,
				reorder: props.reorder
			}));
			function isArrowGroup(item) {
				return 1 === item.keys.length && "Arrows" === item.keys[0];
			}
			function label(key) {
				return keyLabel(key, s.value.keys, isMac.value);
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$8, [(openBlock(true), createElementBlock(Fragment, null, renderList(entries.value, (entry) => {
					return openBlock(), createElementBlock("div", {
						key: entry.id,
						class: "anwp-sheet-help__item"
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(entry.items, (item, i) => {
						return openBlock(), createElementBlock(Fragment, { key: i }, [i && entry.sequence ? (openBlock(), createElementBlock("span", _hoisted_2$7, toDisplayString(s.value.keys.then), 1)) : i ? (openBlock(), createElementBlock("span", _hoisted_3$6, "/")) : createCommentVNode("", true), isArrowGroup(item) ? (openBlock(), createElementBlock(Fragment, { key: 2 }, renderList(ARROWS, (arrow) => {
							return createBaseVNode("kbd", { key: arrow }, toDisplayString(label(arrow)), 1);
						}), 64)) : item.keys.includes("Arrows") ? (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(item.keys, (key, k) => {
							return openBlock(), createElementBlock(Fragment, { key }, [k ? (openBlock(), createElementBlock("span", _hoisted_4$6, "+")) : createCommentVNode("", true), createBaseVNode("kbd", null, toDisplayString(label(key)), 1)], 64);
						}), 128)) : (openBlock(), createElementBlock("kbd", _hoisted_5$5, toDisplayString(item.keys.map(label).join("+")), 1))], 64);
					}), 128)), createBaseVNode("span", _hoisted_6$5, toDisplayString(s.value.help[entry.id]), 1)]);
				}), 128))]);
			};
		}
	};
	// src/vue/admin-core/import-tool/importConstants.js
	var TOOL_COLUMNS = {
		NAME: "name",
		ID: "id",
		EXTERNAL_ID: "external_id"
	};
	var COLUMN_TYPES = {
		TEXT: "text",
		DROPDOWN: "dropdown",
		NUMERIC: "numeric",
		HTML: "html",
		TEXTAREA: "textarea"
	};
	var TYPE_ICONS = {
		team: "M12 3l7 2.5V11c0 4.5-3 8-7 10c-4-2-7-5.5-7-10V5.5zM12 3v18",
		player: "M8.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5",
		staff: "M9 4H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M9 3h6v3H9zM8.5 11h7M8.5 14.5h7M8.5 18h4",
		official: "M4 6h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM6.5 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5.5 16c.5-1.2 1.5-1.8 3-1.8s2.5.6 3 1.8M14 10h4.5M14 13h4.5",
		venue: "M12 21c-3.5-3.6-6.5-7-6.5-11a6.5 6.5 0 0 1 13 0c0 4-3 7.4-6.5 11zM9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
		game: "M5 5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 16v3M16 16v3M6.5 8.5h3.5v4H6.5zM14 8.5h3.5v4H14zM12 9.5h.01M12 11.5h.01"
	};
	// src/vue/admin-core/import-tool/sheetStrings.js
	/**
	* AnWP Sheet UI strings in SL's core text domain (0.15.0 Phase 9b.3, after FL D22).
	*
	* The grid ships English fallbacks only (`src/vendor/anwp-sheet/src/vue/strings.js`); this module is the
	* translated set SL passes through the grid's `strings` prop. Keys mirror that file one to one.
	*
	* Translation path: `wp.i18n` (script dependency `wp-i18n`) + `wp_set_script_translations()` on the
	* `sl-admin-core-app` handle. `wp i18n make-pot` reads the calls from the unminified `admin/js/admin-core.js`
	* (it skips `*.min.js`), and WordPress loads the JSON for `admin-core.min.js` under the unminified name.
	* So every call is `i18n.__()` / `i18n._n()` / `i18n._x()` with literal strings and domain.
	*
	* `{name}` placeholders are filled by the grid; plurals are functions of the grid's variables.
	*/
	/**
	* @returns {object} Strings for `<AnwpSheet :strings>` and `<AnwpSheetHelp :strings>`.
	*/
	function getSheetStrings() {
		const i18n = window.wp.i18n;
		const zeroOr = (plural, zero) => (vars) => 0 === vars.count ? zero : plural(vars);
		const pasteAfter = {
			/** translators: Said of pasted rows that start the grid: singular = one row, plural = several. */
			first: ({ count }) => i18n._n("It goes in row 1.", "They start at row 1.", count, "sports-leagues"),
			/** translators: %2$d = the row number the pasted rows go after (singular = one pasted row, plural = several). */
			after: ({ count, row }) => i18n.sprintf(i18n._n("It goes after row %2$d.", "They go after row %2$d.", count, "sports-leagues"), count, row)
		};
		const totalBad = {
			/** translators: %1$s = a player or row name, %2$s = the cell text. */
			sum: ({ row, value }) => i18n.sprintf(i18n.__("%1$s: “%2$s” is not a number, so it is left out of the sum.", "sports-leagues"), row, value),
			/** translators: %1$s = a player or row name, %2$s = the cell text, %3$d = how many other cells aren't numbers (at least 1). */
			sumMore: ({ row, value, more }) => i18n.sprintf(i18n._n("%1$s: “%2$s” and %3$d more cell are not numbers, so they are left out of the sum.", "%1$s: “%2$s” and %3$d more cells are not numbers, so they are left out of the sum.", more, "sports-leagues"), row, value, more),
			/** translators: %1$s = a player or row name, %2$s = the cell text. */
			avg: ({ row, value }) => i18n.sprintf(i18n.__("%1$s: “%2$s” is not a number, so it is left out of the average.", "sports-leagues"), row, value),
			/** translators: %1$s = a player or row name, %2$s = the cell text, %3$d = how many other cells aren't numbers (at least 1). */
			avgMore: ({ row, value, more }) => i18n.sprintf(i18n._n("%1$s: “%2$s” and %3$d more cell are not numbers, so they are left out of the average.", "%1$s: “%2$s” and %3$d more cells are not numbers, so they are left out of the average.", more, "sports-leagues"), row, value, more)
		};
		return {
			gridLabel: i18n.__("Spreadsheet", "sports-leagues"),
			corner: i18n._x("#", "row number column header", "sports-leagues"),
			result: i18n.__("Import result", "sports-leagues"),
			notImported: i18n.__("Not imported", "sports-leagues"),
			queued: i18n.__("Queued", "sports-leagues"),
			states: {
				pending: i18n.__("Not imported", "sports-leagues"),
				processing: i18n.__("Importing", "sports-leagues"),
				created: i18n.__("Created", "sports-leagues"),
				updated: i18n.__("Updated", "sports-leagues"),
				skipped: i18n.__("Skipped", "sports-leagues"),
				error: i18n.__("Error", "sports-leagues"),
				stale: i18n._x("Edited", "import row edited after its result", "sports-leagues")
			},
			flags: {
				/** translators: {column} = a column title. Keep {column} as it is. */
				notNumber: i18n.__("{column} must be a number.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} as it is. */
				notCheckbox: i18n.__("{column} must be yes or no.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} and YYYY-MM-DD as they are. */
				notDate: i18n.__("{column} must be a real date: YYYY-MM-DD.", "sports-leagues"),
				/** translators: {value} = a pasted date, {first} / {second} = the two dates it could be. Keep the {names}. "Dates in my data" is a setting on the same page. */
				ambiguousDate: i18n.__("{value} could be {first} or {second}. Choose the order in “Dates in my data”.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} and HH:MM as they are. */
				notTime: i18n.__("{column} must be a time: HH:MM.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} and MM:SS as they are. */
				notDuration: i18n.__("{column} must be minutes and seconds: MM:SS.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} as it is. */
				required: i18n.__("{column} is required.", "sports-leagues"),
				/** translators: {column} = a column title, {min} = a number. Keep the {names}. */
				belowMin: i18n.__("{column} must be {min} or more.", "sports-leagues"),
				/** translators: {column} = a column title, {max} = a number. Keep the {names}. */
				aboveMax: i18n.__("{column} must be {max} or less.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} as it is. */
				notInList: i18n.__("Not in the {column} list. Kept as typed.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} as it is. */
				notInListStrict: i18n.__("Not in the {column} list. Pick one from the list.", "sports-leagues"),
				/** translators: {column} = a column title, {value} = the typed text. Keep the {names}. */
				ambiguousLabel: i18n.__("More than one {column} is called “{value}”. Pick one from the list.", "sports-leagues")
			},
			/** translators: Dropdown list footer: {count} matching options of {total}. Keep the {names}. */
			listCount: i18n.__("{count} of {total}", "sports-leagues"),
			listHint: i18n.__("Enter picks · Esc cancels", "sports-leagues"),
			keepHint: i18n.__("Enter keeps it · Esc cancels", "sports-leagues"),
			/** translators: {column} = a column title, {value} = the typed text. Keep the {names}. */
			noMatch: i18n.__("No {column} matches “{value}”.", "sports-leagues"),
			/** translators: {value} = the typed text. Keep {value} as it is. */
			keep: i18n.__("Keep “{value}”", "sports-leagues"),
			keepNote: i18n.__("The cell stays flagged until it matches the list.", "sports-leagues"),
			prevMonth: i18n.__("Previous month", "sports-leagues"),
			nextMonth: i18n.__("Next month", "sports-leagues"),
			clear: i18n.__("Clear", "sports-leagues"),
			typeDate: i18n.__("Or type YYYY-MM-DD", "sports-leagues"),
			typeDateTime: i18n.__("Or type YYYY-MM-DD HH:MM", "sports-leagues"),
			hour: i18n.__("Hour", "sports-leagues"),
			minute: i18n._x("Min", "minute, short", "sports-leagues"),
			readOnly: i18n.__("Read-only cell", "sports-leagues"),
			/** translators: %d = number of cells. */
			pasted: ({ cells }) => i18n.sprintf(i18n._n("Pasted %d cell", "Pasted %d cells", cells, "sports-leagues"), cells),
			/** translators: %d = number of cells. */
			pasteSkipped: ({ count }) => i18n.sprintf(i18n._n("%d read-only cell skipped", "%d read-only cells skipped", count, "sports-leagues"), count),
			/** translators: %d = number of columns. */
			pasteClipped: ({ count }) => i18n.sprintf(i18n._n("%d column did not fit", "%d columns did not fit", count, "sports-leagues"), count),
			/** translators: %d = number of rows. */
			rowsAdded: ({ count }) => i18n.sprintf(i18n._n("%d row added", "%d rows added", count, "sports-leagues"), count),
			/** translators: %d = number of rows. */
			rowsInserted: ({ count }) => i18n.sprintf(i18n._n("%d row inserted", "%d rows inserted", count, "sports-leagues"), count),
			/** translators: %d = number of rows. */
			rowsDeleted: ({ count }) => i18n.sprintf(i18n._n("%d row deleted", "%d rows deleted", count, "sports-leagues"), count),
			/** translators: %d = number of cells. */
			cleared: ({ cells }) => i18n.sprintf(i18n._n("Cleared %d cell", "Cleared %d cells", cells, "sports-leagues"), cells),
			checked: i18n.__("Checked", "sports-leagues"),
			unchecked: i18n.__("Not checked", "sports-leagues"),
			/** translators: %d = number of cells. */
			checkedCells: ({ cells }) => i18n.sprintf(i18n._n("Checked %d cell", "Checked %d cells", cells, "sports-leagues"), cells),
			/** translators: %d = number of cells. */
			uncheckedCells: ({ cells }) => i18n.sprintf(i18n._n("Unchecked %d cell", "Unchecked %d cells", cells, "sports-leagues"), cells),
			undone: i18n.__("Undone", "sports-leagues"),
			redone: i18n.__("Redone", "sports-leagues"),
			leaveHint: i18n.__("Press Tab to leave the grid", "sports-leagues"),
			/** translators: The read-only row under a statistics sheet that sums its columns. */
			totalLabel: i18n._x("Total", "sheet totals row", "sports-leagues"),
			/** translators: Short tag before a total that is an average, not a sum. */
			totalAvgTag: i18n._x("avg", "average, short tag in the totals row", "sports-leagues"),
			totalSum: i18n.__("Sum of the column. Shown here only, never saved.", "sports-leagues"),
			/** translators: %d = number of rows with a value in the column. */
			totalAvg: ({ count }) => i18n.sprintf(i18n._n("Average of the %d row with a value. Empty cells are left out. Shown here only, never saved.", "Average of the %d rows with a value. Empty cells are left out. Shown here only, never saved.", count, "sports-leagues"), count),
			/** translators: %d = number of players with a value in the column (game player statistics). */
			totalAvgPlayers: ({ count }) => i18n.sprintf(i18n._n("Average of the %d player with a value. Empty cells are left out. Shown here only, never saved.", "Average of the %d players with a value. Empty cells are left out. Shown here only, never saved.", count, "sports-leagues"), count),
			totalNone: i18n.__("No total for this column.", "sports-leagues"),
			totalBadSum: (vars) => vars.more ? totalBad.sumMore(vars) : totalBad.sum(vars),
			totalBadAvg: (vars) => vars.more ? totalBad.avgMore(vars) : totalBad.avg(vars),
			/** translators: {keys} = a key combination such as Ctrl+V. Keep {keys} as it is. */
			pasteBlocked: i18n.__("The browser blocked the clipboard. Press {keys} to paste.", "sports-leagues"),
			menuLabel: i18n.__("Row actions", "sports-leagues"),
			menu: {
				cut: i18n.__("Cut", "sports-leagues"),
				copy: i18n.__("Copy", "sports-leagues"),
				paste: i18n.__("Paste", "sports-leagues"),
				/** translators: %d = number of rows. */
				insertAbove: ({ count }) => i18n.sprintf(i18n._n("Insert %d row above", "Insert %d rows above", count, "sports-leagues"), count),
				/** translators: %d = number of rows. */
				insertBelow: ({ count }) => i18n.sprintf(i18n._n("Insert %d row below", "Insert %d rows below", count, "sports-leagues"), count),
				/** translators: %d = number of rows. */
				deleteRows: ({ count }) => i18n.sprintf(i18n._n("Delete %d row", "Delete %d rows", count, "sports-leagues"), count),
				/** translators: %d = number of rows. */
				clearRows: ({ count }) => i18n.sprintf(i18n._n("Clear %d row", "Clear %d rows", count, "sports-leagues"), count),
				clearCells: i18n.__("Clear cells", "sports-leagues")
			},
			/** translators: {row} = a row number. Keep {row} as it is. */
			resultTitle: i18n.__("Row {row}", "sports-leagues"),
			/** translators: {row} = a row number. Keep {row} as it is. */
			resultLabel: i18n.__("Row {row} import result", "sports-leagues"),
			close: i18n.__("Close", "sports-leagues"),
			goToCell: i18n.__("Go to cell", "sports-leagues"),
			/** translators: %d = number of cells with an error. */
			fixCells: ({ count }) => i18n.sprintf(i18n._n("Fix %d cell", "Fix %d cells", count, "sports-leagues"), count),
			blockedNote: i18n.__("Not imported. Fix these cells and import again.", "sports-leagues"),
			pasteRows: i18n.__("Paste", "sports-leagues"),
			addRow: i18n.__("Add Row", "sports-leagues"),
			cardsHint: zeroOr(
				/** translators: %d = number of rows (phone view: one card per row). */
				({ count }) => i18n.sprintf(i18n._n("%d row · tap it to edit it", "%d rows · tap a row to edit it", count, "sports-leagues"), count),
				i18n.__("No rows yet", "sports-leagues")
			),
			cardsLabel: i18n.__("Rows", "sports-leagues"),
			/** translators: %d = number of problems in a row. */
			problems: ({ count }) => i18n.sprintf(i18n._n("%d problem", "%d problems", count, "sports-leagues"), count),
			/** translators: {row} = a row number, {count} = the number of the last filled row. Keep the {names}. */
			formTitle: i18n.__("Row {row} of {count}", "sports-leagues"),
			previous: i18n.__("Previous", "sports-leagues"),
			next: i18n.__("Next", "sports-leagues"),
			done: i18n.__("Done", "sports-leagues"),
			pasteTitle: i18n.__("Paste Rows", "sports-leagues"),
			pasteIntro: i18n.__("Paste rows copied from a spreadsheet. Columns in this order:", "sports-leagues"),
			pasteBox: i18n.__("Rows to paste", "sports-leagues"),
			/** translators: %d = number of rows. */
			pasteRowCount: ({ count }) => i18n.sprintf(i18n._n("%d row", "%d rows", count, "sports-leagues"), count),
			/** translators: {rows} = "3 rows", {used} / {total} = column counts. Keep the {names}. */
			pasteSummary: i18n.__("{rows}, {used} of {total} columns.", "sports-leagues"),
			pasteAfter: (vars) => 0 === vars.row ? pasteAfter.first(vars) : pasteAfter.after(vars),
			/** translators: %d = number of columns. */
			pasteExtra: ({ count }) => i18n.sprintf(i18n._n("%d extra column is left out.", "%d extra columns are left out.", count, "sports-leagues"), count),
			pasteAdd: zeroOr(
				/** translators: %d = number of rows (a button). */
				({ count }) => i18n.sprintf(i18n._n("Add %d Row", "Add %d Rows", count, "sports-leagues"), count),
				i18n.__("Add Rows", "sports-leagues")
			),
			cancel: i18n.__("Cancel", "sports-leagues"),
			/** translators: {value} = a stored value that isn't one of the options. Keep {value} as it is. */
			notInListOption: i18n.__("{value} (not in list)", "sports-leagues"),
			help: {
				move: i18n.__("Move", "sports-leagues"),
				extend: i18n.__("Select a range", "sports-leagues"),
				edge: i18n.__("Jump to the edge of the data", "sports-leagues"),
				edit: i18n.__("Edit the cell", "sports-leagues"),
				type: i18n.__("Replace the value", "sports-leagues"),
				tab: i18n.__("Next / previous cell", "sports-leagues"),
				cancel: i18n.__("Cancel editing", "sports-leagues"),
				leave: i18n.__("Leave the grid", "sports-leagues"),
				clipboard: i18n.__("Copy / paste", "sports-leagues"),
				undo: i18n.__("Undo / redo", "sports-leagues"),
				fillDown: i18n.__("Fill down", "sports-leagues"),
				picker: i18n.__("Open the list or calendar", "sports-leagues"),
				rows: i18n.__("Insert / delete rows", "sports-leagues"),
				clear: i18n.__("Clear the selection", "sports-leagues"),
				menu: i18n.__("Row actions", "sports-leagues")
			},
			keys: {
				Ctrl: i18n._x("Ctrl", "keyboard key", "sports-leagues"),
				Cmd: i18n._x("Cmd", "keyboard key", "sports-leagues"),
				Alt: i18n._x("Alt", "keyboard key", "sports-leagues"),
				Option: i18n._x("Option", "keyboard key", "sports-leagues"),
				Shift: i18n._x("Shift", "keyboard key", "sports-leagues"),
				Arrows: i18n._x("arrows", "keyboard arrow keys", "sports-leagues"),
				Type: i18n._x("Type", "keyboard help: type any text", "sports-leagues"),
				Enter: i18n._x("Enter", "keyboard key", "sports-leagues"),
				Tab: i18n._x("Tab", "keyboard key", "sports-leagues"),
				Escape: i18n._x("Esc", "keyboard key", "sports-leagues"),
				then: i18n._x("then", "keyboard help: press one key, then another", "sports-leagues"),
				Delete: i18n._x("Delete", "keyboard key", "sports-leagues"),
				RightClick: i18n.__("Right-click", "sports-leagues")
			}
		};
	}
	// src/vue/admin-core/import-tool/pageStrings.js
	/**
	* Import & Export page strings in SL's core text domain (0.15.0 Phase 9a.1, finding 5).
	*
	* Same path as sheetStrings.js: `wp.i18n` member calls with literal strings and domain, each at object-property
	* level with its translator comment above it, so `make-pot` finds them in the unminified `admin/js/admin-core.js`.
	*
	* Wording that names a data type ("Every row becomes a new team") comes from PHP with the page data
	* (`Sports_Leagues_Data_Port::get_pages()`), so it is translated as whole sentences.
	*/
	/**
	* @returns {object} The page's strings. Counts and values are functions of their variables.
	*/
	function getPageStrings() {
		const i18n = window.wp.i18n;
		return {
			pageTabs: i18n.__("Import and export", "sports-leagues"),
			tabImport: i18n.__("Import", "sports-leagues"),
			tabExport: i18n.__("Export", "sports-leagues"),
			typeTabs: i18n.__("What to import", "sports-leagues"),
			importMode: i18n.__("Import mode", "sports-leagues"),
			insert: i18n.__("Insert", "sports-leagues"),
			update: i18n.__("Update", "sports-leagues"),
			noIdColumn: i18n.__("No ID column yet", "sports-leagues"),
			datesInMyData: i18n.__("Dates in my data", "sports-leagues"),
			datesAuto: i18n.__("Auto (YYYY-MM-DD or unambiguous)", "sports-leagues"),
			datesDmy: i18n._x("DD.MM.YYYY", "date order option", "sports-leagues"),
			datesMdy: i18n._x("MM/DD/YYYY", "date order option", "sports-leagues"),
			addRows: i18n.__("Add rows:", "sports-leagues"),
			changeColumns: i18n.__("Change Import Columns", "sports-leagues"),
			columns: i18n.__("Columns", "sports-leagues"),
			columnsHelp: i18n.__("Unchecked columns are hidden. Order here is the order you paste in. Alt+↑ / Alt+↓ moves the focused column.", "sports-leagues"),
			resetColumns: i18n.__("Reset to Default", "sports-leagues"),
			cancel: i18n.__("Cancel", "sports-leagues"),
			apply: i18n.__("Apply", "sports-leagues"),
			typeNumber: i18n._x("Number", "import column type", "sports-leagues"),
			typeList: i18n._x("List", "import column type", "sports-leagues"),
			typeLongText: i18n._x("Long text", "import column type", "sports-leagues"),
			typeDate: i18n._x("Date", "import column type", "sports-leagues"),
			typeText: i18n._x("Text", "import column type", "sports-leagues"),
			importProgress: i18n.__("Import progress", "sports-leagues"),
			importFinished: i18n.__("Import finished", "sports-leagues"),
			/** translators: 1: the row being imported, 2: how many rows go */
			importingRow: (current, total) => i18n.sprintf(i18n.__("Importing row %1$d of %2$d", "sports-leagues"), current, total),
			/** translators: %d: number of rows created */
			created: (count) => i18n.sprintf(i18n._n("%d created", "%d created", count, "sports-leagues"), count),
			/** translators: %d: number of rows updated */
			updated: (count) => i18n.sprintf(i18n._n("%d updated", "%d updated", count, "sports-leagues"), count),
			/** translators: %d: number of rows skipped because the game is already there */
			skipped: (count) => i18n.sprintf(i18n._n("%d skipped", "%d skipped", count, "sports-leagues"), count),
			/** translators: %d: number of rows with an error */
			errors: (count) => i18n.sprintf(i18n._n("%d error", "%d errors", count, "sports-leagues"), count),
			/** translators: 1: rows imported, 2: rows with an error */
			importedToast: (imported, failed) => i18n.sprintf(i18n._n("Imported: %1$d row, Errors: %2$d", "Imported: %1$d rows, Errors: %2$d", imported, "sports-leagues"), imported, failed),
			/** translators: %d: number of grid rows with data */
			rowsFilled: (count) => i18n.sprintf(i18n._n("%d row filled", "%d rows filled", count, "sports-leagues"), count),
			/** translators: %d = number of rows. */
			rowsTotal: (count) => i18n.sprintf(i18n._n("%d row", "%d rows", count, "sports-leagues"), count),
			pasteHint: i18n.__("Paste from Excel, Google Sheets or LibreOffice: rows are added as needed.", "sports-leagues"),
			keyboardShortcuts: i18n.__("Keyboard shortcuts", "sports-leagues"),
			keyboardMac: i18n.__("(Cmd instead of Ctrl on macOS)", "sports-leagues"),
			importData: i18n.__("Import Data", "sports-leagues"),
			importing: i18n.__("Importing…", "sports-leagues"),
			retryErrors: i18n.__("Retry Errors", "sports-leagues"),
			clearImported: i18n.__("Clear Imported Rows", "sports-leagues"),
			clearAll: i18n.__("Clear All", "sports-leagues"),
			importFailed: i18n.__("Import failed", "sports-leagues"),
			sameTeam: i18n.__("Same team as Home Team.", "sports-leagues"),
			updatingStandings: i18n.__("Updating standings…", "sports-leagues"),
			standingsFailed: i18n.__("The games were saved, but the standings could not be updated. Saving any game of a group updates its standing.", "sports-leagues"),
			/** translators: %s: title of the required column, e.g. Player Name */
			columnRequired: (title) => i18n.sprintf(i18n.__("%s is required", "sports-leagues"), title),
			/** translators: 1: ID column title, 2: External ID column title */
			idRequired: (id, external) => i18n.sprintf(i18n.__("%1$s or %2$s is required for update", "sports-leagues"), id, external),
			downloadCsv: i18n.__("Download CSV", "sports-leagues"),
			nothingToExport: i18n.__("Nothing to export yet", "sports-leagues"),
			exportColumns: i18n.__("Columns", "sports-leagues"),
			exportSame: i18n.__("Same as Import", "sports-leagues"),
			exportAll: i18n.__("All columns", "sports-leagues"),
			exportSameNote: i18n.__("The columns and order you set on the Import tab, plus the ID, so the rows paste straight back.", "sports-leagues"),
			exportAllNote: i18n.__("Every column the importer knows, in the Import tab’s order.", "sports-leagues"),
			exportTournament: i18n.__("Tournament to export", "sports-leagues"),
			/** translators: %s: number of games */
			allTournaments: (count) => i18n.sprintf(i18n._n("All tournaments · %s game", "All tournaments · %s games", count, "sports-leagues"), count.toLocaleString()),
			/** translators: 1: tournament title, 2: number of games */
			tournamentGames: (title, count) => i18n.sprintf(i18n._n("%1$s · %2$s game", "%1$s · %2$s games", count, "sports-leagues"), title, count.toLocaleString()),
			exportHelp: i18n.__("The file opens in Excel, Google Sheets or LibreOffice and keeps every ID. Change what you need, copy the rows and paste them on the Import tab with Update: each row finds its item by the ID.", "sports-leagues")
		};
	}
	// src/vue/admin-core/import-tool/ImportTypeIcon.vue
	var _hoisted_1$7 = {
		width: "24",
		height: "24",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "1.5",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"aria-hidden": "true",
		focusable: "false"
	};
	var _hoisted_2$6 = ["d"];
	var _sfc_main$7 = {
		__name: "ImportTypeIcon",
		props: { icon: {
			type: String,
			required: true
		} },
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("svg", _hoisted_1$7, [createBaseVNode("path", { d: unref(TYPE_ICONS)[__props.icon] }, null, 8, _hoisted_2$6)]);
			};
		}
	};
	// src/vue/admin-core/import-tool/ImportExportPanel.vue
	var _hoisted_1$6 = { class: "sl-import-exbar" };
	var _hoisted_2$5 = {
		id: "sl-import-excols",
		class: "sl-import-exlabel"
	};
	var _hoisted_3$5 = {
		class: "sl-tgc",
		role: "radiogroup",
		"aria-labelledby": "sl-import-excols"
	};
	var _hoisted_4$5 = ["data-label"];
	var _hoisted_5$4 = ["data-label"];
	var _hoisted_6$4 = { class: "sl-import-exnote" };
	var _hoisted_7$4 = { class: "sl-import-ex" };
	var _hoisted_8$4 = { class: "sl-import-tile" };
	var _hoisted_9$4 = { class: "sl-import-tn" };
	var _hoisted_10$4 = { class: "sl-import-exf" };
	var _hoisted_11$4 = ["aria-label"];
	var _hoisted_12$4 = { value: 0 };
	var _hoisted_13$4 = ["value"];
	var _hoisted_14$4 = ["href"];
	var _hoisted_15$4 = {
		key: 1,
		class: "sl-import-exempty"
	};
	var _hoisted_16$4 = { class: "sl-import-exhelp" };
	var _sfc_main$6 = {
		__name: "ImportExportPanel",
		props: {
			pages: {
				type: Array,
				required: true
			},
			strings: {
				type: Object,
				required: true
			}
		},
		setup(__props) {
			const columnMode = /* @__PURE__ */ ref("same");
			const tournament = /* @__PURE__ */ ref(0);
			/**
			* The type's download link with the file's columns in the Import tab's order: "Same as Import" =
			* the visible columns + the ID where it sits, so the rows paste back once the ID column is on.
			* The panel mounts with the tab (v-if), so it reads the columns saved by the last Apply.
			*/
			const downloadUrl = (page) => {
				const url = new URL(page.export_url, window.location.href);
				readSavedColumns(page.columns, page.slug).filter((column) => "all" === columnMode.value || column.visible || TOOL_COLUMNS.ID === column.sl_tool).forEach((column) => url.searchParams.append("columns[]", column.name));
				if (page.tournaments && tournament.value) url.searchParams.set("tournament", String(tournament.value));
				return url.toString();
			};
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [
					createBaseVNode("div", _hoisted_1$6, [
						createBaseVNode("span", _hoisted_2$5, toDisplayString(__props.strings.exportColumns), 1),
						createBaseVNode("div", _hoisted_3$5, [createBaseVNode("label", {
							class: "sl-tgc__plain",
							"data-label": __props.strings.exportSame
						}, [withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => columnMode.value = $event),
							type: "radio",
							name: "sl-export-columns",
							value: "same"
						}, null, 512), [[vModelRadio, columnMode.value]]), createTextVNode(toDisplayString(__props.strings.exportSame), 1)], 8, _hoisted_4$5), createBaseVNode("label", {
							class: "sl-tgc__plain",
							"data-label": __props.strings.exportAll
						}, [withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => columnMode.value = $event),
							type: "radio",
							name: "sl-export-columns",
							value: "all"
						}, null, 512), [[vModelRadio, columnMode.value]]), createTextVNode(toDisplayString(__props.strings.exportAll), 1)], 8, _hoisted_5$4)]),
						createBaseVNode("span", _hoisted_6$4, toDisplayString("same" === columnMode.value ? __props.strings.exportSameNote : __props.strings.exportAllNote), 1)
					]),
					createBaseVNode("div", _hoisted_7$4, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.pages, (page) => {
						return openBlock(), createElementBlock("div", {
							key: page.slug,
							class: normalizeClass(["sl-import-exrow", { "is-empty": !page.count }])
						}, [
							createBaseVNode("span", _hoisted_8$4, [createVNode(_sfc_main$7, { icon: page.icon }, null, 8, ["icon"])]),
							createBaseVNode("span", _hoisted_9$4, [createBaseVNode("b", null, toDisplayString(page.title), 1), createBaseVNode("span", null, toDisplayString(page.count_label), 1)]),
							createBaseVNode("span", _hoisted_10$4, [page.tournaments && page.count ? withDirectives((openBlock(), createElementBlock("select", {
								key: 0,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => tournament.value = $event),
								"aria-label": __props.strings.exportTournament
							}, [createBaseVNode("option", _hoisted_12$4, toDisplayString(__props.strings.allTournaments(page.tournaments.total)), 1), (openBlock(true), createElementBlock(Fragment, null, renderList(page.tournaments.items, (item) => {
								return openBlock(), createElementBlock("option", {
									key: item.id,
									value: item.id
								}, toDisplayString(__props.strings.tournamentGames(item.title, item.count)), 9, _hoisted_13$4);
							}), 128))], 8, _hoisted_11$4)), [[
								vModelSelect,
								tournament.value,
								void 0,
								{ number: true }
							]]) : createCommentVNode("", true)]),
							page.count ? (openBlock(), createElementBlock("a", {
								key: 0,
								class: "button anwp-btn-icon",
								href: downloadUrl(page)
							}, [_cache[3] || (_cache[3] = createBaseVNode("span", {
								class: "dashicons dashicons-download",
								"aria-hidden": "true"
							}, null, -1)), createTextVNode(toDisplayString(__props.strings.downloadCsv), 1)], 8, _hoisted_14$4)) : (openBlock(), createElementBlock("span", _hoisted_15$4, toDisplayString(__props.strings.nothingToExport), 1))
						], 2);
					}), 128))]),
					createBaseVNode("p", _hoisted_16$4, toDisplayString(__props.strings.exportHelp), 1)
				], 64);
			};
		}
	};
	// src/vue/admin-core/import-tool/AppImportTool.vue
	var _hoisted_1$5 = ["aria-label"];
	var _hoisted_2$4 = [
		"aria-current",
		"href",
		"onClick"
	];
	var _hoisted_3$4 = { class: "anwp-vue-api-import-wrapper" };
	var _hoisted_4$4 = ["aria-label"];
	var _hoisted_5$3 = [
		"id",
		"aria-selected",
		"tabindex",
		"onClick"
	];
	var _hoisted_6$3 = { class: "sl-import-tile" };
	var _hoisted_7$3 = { class: "sl-import-tn" };
	var _hoisted_8$3 = ["aria-labelledby"];
	var _hoisted_9$3 = { class: "sl-import-box anwp-d-flex anwp-flex-wrap anwp-items-center anwp-gap-3 anwp-p-3 anwp-mb-3" };
	var _hoisted_10$3 = ["aria-label"];
	var _hoisted_11$3 = ["data-label"];
	var _hoisted_12$3 = ["disabled"];
	var _hoisted_13$3 = ["data-label"];
	var _hoisted_14$3 = ["disabled"];
	var _hoisted_15$3 = {
		key: 0,
		class: "anwp-d-flex anwp-items-center anwp-gap-2",
		for: "sl-import-dates"
	};
	var _hoisted_16$3 = { value: "auto" };
	var _hoisted_17$3 = { value: "dmy" };
	var _hoisted_18$3 = { value: "mdy" };
	var _hoisted_19$3 = ["aria-expanded"];
	var _hoisted_20$3 = { class: "anwp-d-flex anwp-items-center anwp-gap-1 anwp-ml-auto" };
	var _hoisted_21$3 = { class: "anwp-text-gray-700" };
	var _hoisted_22$3 = { class: "anwp-p-3 anwp-pb-2" };
	var _hoisted_23$3 = {
		id: "sl-import-columns-title",
		class: "anwp-text-base"
	};
	var _hoisted_24$3 = { class: "anwp-mt-1 anwp-mb-0 anwp-text-gray-700" };
	var _hoisted_25$3 = {
		key: 0,
		class: "anwp-mt-1 anwp-mb-0 anwp-text-gray-700"
	};
	var _hoisted_26$3 = [
		"id",
		"onUpdate:modelValue",
		"onKeydown"
	];
	var _hoisted_27$3 = { class: "sl-import-columns__type" };
	var _hoisted_28$3 = { class: "sl-import-columns__foot" };
	var _hoisted_29$2 = {
		key: 1,
		class: "notice notice-error inline anwp-mt-0 anwp-mx-0 anwp-mb-3",
		role: "alert"
	};
	var _hoisted_30$2 = {
		key: 0,
		class: "sl-import-box sl-import-summary anwp-mb-2",
		"aria-live": "polite"
	};
	var _hoisted_31$2 = { class: "anwp-font-semibold" };
	var _hoisted_32$2 = ["aria-valuenow", "aria-label"];
	var _hoisted_33$2 = { class: "anwp-d-flex anwp-flex-wrap anwp-items-center anwp-gap-1" };
	var _hoisted_34$2 = ["disabled"];
	var _hoisted_35$2 = { class: "anwp-mt-2 anwp-mb-3 anwp-text-gray-700" };
	var _hoisted_36$2 = ["open"];
	var _hoisted_37$2 = { class: "anwp-font-semibold anwp-cursor-pointer" };
	var _hoisted_38$2 = { class: "anwp-font-normal anwp-text-gray-700" };
	var _hoisted_39$2 = {
		key: 1,
		class: "anwp-d-flex anwp-flex-wrap anwp-items-center anwp-gap-2 anwp-mt-4"
	};
	var _hoisted_40$1 = ["disabled"];
	var _hoisted_41$1 = {
		key: 0,
		class: "anwp-d-flex anwp-gap-2 anwp-ml-auto"
	};
	var _hoisted_42$1 = ["disabled"];
	var _hoisted_43$1 = ["disabled"];
	var _sfc_main$5 = {
		__name: "AppImportTool",
		setup(__props) {
			/**
			* ============================================================================
			* APP IMPORT TOOL - Component Logic Documentation
			* ============================================================================
			*
			* PURPOSE:
			* The Import & Export page: batch import of players, teams, venues, staff, officials and games,
			* built on AnWP Sheet (our own spreadsheet grid, ~/dev/anwp-sheet, symlinked as src/vendor/anwp-sheet),
			* and the CSV export (ImportExportPanel.vue). Ported from FL's Data Import (FL commit c9e063c0).
			* Plan: .docs/plans/2026-11-release-0.15.0/PLAN.md (Phase 9).
			*
			* DATA SOURCE:
			* Column definitions, counts and per-type wording come from [SL::CORE::PHP]
			* Sports_Leagues_Data_Port::get_pages() via window._slImportTool.pages. toSheetColumn() only renames types
			* (numeric -> number, input -> text); every other key passes through.
			*
			* COLUMNS:
			* - `columns` = the draft edited in "Change Import Columns"; `appliedColumns`
			*   = what the grid shows. applyNewSettings() changes the grid's columns in
			*   place - typed rows and their results stay.
			*
			* VALIDATION:
			* - getInsertModeMessage() / getUpdateModeMessage(): required columns banner
			* - validateRowData(): required columns (insert) or ID / External ID (update) per row
			* - Cell values (numbers, dates, dropdown labels) are checked by the grid:
			*   a red cell blocks its row (importRows()), amber cells are sent and the
			*   server decides
			*
			* DATA IMPORT:
			* - saveData() / retryErrors(): importRows() split, then runImport() sends
			*   BATCH_SIZE rows at a time (Games one at a time, then one standings call)
			* - The server answers {state: created|updated|skipped|error, message, links, id};
			*   it lands on its row by row id (_rid) through setRowState(). The grid renders
			*   `message` as text (it is the post title or the reason).
			*
			* PASTE, KEYBOARD, TOUCH:
			* - All owned by the grid (TSV paste with Excel quoting, rows grow, Excel
			*   keyboard map, undo, row form on narrow screens); AnwpSheetHelp shows the keys
			*
			* ============================================================================
			*/
			if (!window._slImportTool) throw new Error("[Import Tool] Configuration missing: window._slImportTool is not defined. Please ensure the WordPress backend is properly initializing the import tool data.");
			if (!window._slImportTool.rest_root) throw new Error("[Import Tool] Configuration missing: window._slImportTool.rest_root is not defined. REST API base URL is required.");
			if (!window._slImportTool.rest_nonce) throw new Error("[Import Tool] Configuration missing: window._slImportTool.rest_nonce is not defined. REST API authentication nonce is required.");
			if (!window._slImportTool.pages) console.warn("[Import Tool] No pages configured. Import tool may not function correctly.");
			if (typeof Notyf === "undefined") throw new Error("[Import Tool] Notyf library is not loaded. Please ensure the notification library is included in the page.");
			const AppAxios = createRestClient({
				root: window._slImportTool.rest_root,
				nonce: window._slImportTool.rest_nonce
			});
			const notyf = new Notyf();
			const s = getPageStrings();
			const PAGE_TABS = [{
				slug: "import",
				label: s.tabImport
			}, {
				slug: "export",
				label: s.tabExport
			}];
			const activeTab = /* @__PURE__ */ ref("import");
			const activePage = /* @__PURE__ */ ref("");
			const activeRequest = /* @__PURE__ */ ref(false);
			const importQty = /* @__PURE__ */ ref(0);
			const isActiveChangeStructure = /* @__PURE__ */ ref(false);
			const isInsertMode = /* @__PURE__ */ ref(true);
			const isPostImportMode = /* @__PURE__ */ ref(false);
			const columns = /* @__PURE__ */ ref([]);
			const appPages = /* @__PURE__ */ ref(window._slImportTool.pages || []);
			const importProgress = /* @__PURE__ */ ref({
				current: 0,
				total: 0,
				percentage: 0
			});
			const recalculating = /* @__PURE__ */ ref(false);
			const standingsFailed = /* @__PURE__ */ ref(false);
			const sheet = /* @__PURE__ */ ref(null);
			const rows = /* @__PURE__ */ shallowRef([]);
			const appliedColumns = /* @__PURE__ */ ref([]);
			const dateOrder = /* @__PURE__ */ ref(window._slImportTool.date_order || "auto");
			const weekStart = Number(window._slImportTool.week_start ?? 1);
			const coarsePointer = window.matchMedia?.("(pointer: coarse)").matches ?? false;
			const rowResults = /* @__PURE__ */ ref({});
			const columnsButton = /* @__PURE__ */ ref(null);
			const columnsPanel = /* @__PURE__ */ ref(null);
			const columnsPanelStyle = /* @__PURE__ */ ref({});
			const DEFAULT_COLUMNS = Object.fromEntries(appPages.value.map((page) => [page.slug, (page.columns || []).map((column) => ({
				name: column.name,
				visible: !!column.visible
			}))]));
			/**
			* PHP column type -> AnWP Sheet column type. Types not listed here are the same
			* in both (text, dropdown, textarea, date).
			*/
			const SHEET_TYPES = {
				[COLUMN_TYPES.NUMERIC]: "number",
				input: COLUMN_TYPES.TEXT
			};
			/**
			* Convert a PHP column definition to an AnWP Sheet column. Everything except the
			* type passes through (sl_tool, source, width).
			* Dropdown keys become strings, as the Tabulator grid sent them ("12", not 12);
			* the empty option goes - an empty cell already means "none".
			*/
			const toSheetColumn = (phpCol) => {
				const col = {
					...phpCol,
					type: SHEET_TYPES[phpCol.type] || phpCol.type || COLUMN_TYPES.TEXT,
					minWidth: phpCol.minWidth || 100,
					visible: !!phpCol.visible
				};
				if (COLUMN_TYPES.DROPDOWN === phpCol.type) {
					const source = Array.isArray(phpCol.source) ? phpCol.source.filter((item) => "" !== item) : [];
					if (source.length) col.source = source.map((item) => item && "object" === typeof item ? {
						id: String(item.id),
						name: item.name
					} : item);
					else col.type = COLUMN_TYPES.TEXT;
				}
				if ("team_away" === phpCol.name) col.validate = (value, row) => value && String(value) === String(row.team_home ?? "") ? s.sameTeam : null;
				return col;
			};
			const sheetColumns = computed(() => appliedColumns.value.map(toSheetColumn));
			const SHEET_STRINGS = getSheetStrings();
			const activePageData = computed(() => appPages.value.find((page) => page.slug === activePage.value));
			const sheetStrings = computed(() => ({
				...SHEET_STRINGS,
				gridLabel: activePageData.value?.title || SHEET_STRINGS.gridLabel
			}));
			const cloneColumns = (list) => list.map((column) => ({ ...column }));
			/**
			* Row -> request data: visible columns only (a hidden column is not imported),
			* values as strings; a cleared cell is sent as ''.
			*/
			const rowPayload = (row) => {
				const payload = {};
				for (const column of appliedColumns.value) {
					if (!column.visible || !Object.prototype.hasOwnProperty.call(row, column.name)) continue;
					const value = row[column.name];
					if (null === value || void 0 === value) continue;
					payload[column.name] = String(value);
				}
				return payload;
			};
			/**
			* Row result by row id: processing / created / updated / skipped / error, the entity
			* title (or the reason) and its links. The grid renders it read-only after the row;
			* `rowResults` keeps the state for the buttons and the results line.
			*/
			const setResult = (rid, state, message = "", links = []) => {
				sheet.value?.setRowState(rid, {
					state,
					message,
					links
				});
				rowResults.value = {
					...rowResults.value,
					[rid]: state
				};
			};
			const isDone = (rid) => [
				"created",
				"updated",
				"skipped"
			].includes(rowResults.value[rid]);
			const markBlocked = (blocked) => {
				if (blocked.length) rowResults.value = {
					...rowResults.value,
					...Object.fromEntries(blocked.map((rid) => [rid, "error"]))
				};
			};
			const addRows = (count) => {
				sheet.value?.addRows(count);
			};
			const clearImported = () => {
				const kept = (sheet.value?.getRows() || []).filter((row) => !isDone(row._rid));
				rowResults.value = Object.fromEntries(kept.filter((row) => rowResults.value[row._rid]).map((row) => [row._rid, rowResults.value[row._rid]]));
				rows.value = kept;
				isPostImportMode.value = false;
			};
			const clearAll = () => {
				rowResults.value = {};
				sheet.value?.clear();
				isPostImportMode.value = false;
			};
			const resetSheet = () => {
				rowResults.value = {};
				rows.value = [];
				standingsFailed.value = false;
			};
			let applyingColumns = false;
			const applyNewSettings = () => {
				appliedColumns.value = cloneColumns(columns.value);
				const objectToSave = columns.value.map(({ name, visible }) => {
					return {
						name,
						visible
					};
				});
				localStorage.setItem(columnsStorageKey(activePage.value), JSON.stringify(objectToSave));
				applyingColumns = true;
				columnsPanel.value?.hidePopover();
				applyingColumns = false;
				isActiveChangeStructure.value = false;
			};
			const cancelColumnChanges = () => {
				isActiveChangeStructure.value = false;
				columns.value = cloneColumns(appliedColumns.value);
			};
			const closeColumns = () => {
				columnsPanel.value?.hidePopover();
			};
			const onColumnsToggle = (event) => {
				if ("open" === event.newState) {
					const rect = columnsButton.value.getBoundingClientRect();
					const width = Math.min(400, document.documentElement.clientWidth - 32);
					const top = rect.bottom + window.scrollY + 4;
					if ("rtl" === document.documentElement.dir) columnsPanelStyle.value = {
						top: `${top}px`,
						left: `${Math.max(16, rect.right - width) + window.scrollX}px`
					};
					else columnsPanelStyle.value = {
						top: `${top}px`,
						left: `${Math.max(16, Math.min(rect.left, document.documentElement.clientWidth - width - 16)) + window.scrollX}px`
					};
					isActiveChangeStructure.value = true;
				} else if (!applyingColumns) cancelColumnChanges();
			};
			const moveColumn = (index, step) => {
				const target = index + step;
				if (target < 0 || target >= columns.value.length) return;
				const list = [...columns.value];
				[list[index], list[target]] = [list[target], list[index]];
				columns.value = list;
				nextTick(() => document.getElementById("sl-import-col-" + list[target].name)?.focus());
			};
			const resetColumns = () => {
				const byName = new Map(columns.value.map((column) => [column.name, column]));
				columns.value = (DEFAULT_COLUMNS[activePage.value] || []).filter((column) => byName.has(column.name)).map((column) => ({
					...byName.get(column.name),
					visible: column.visible
				}));
			};
			const COLUMN_TYPE_LABELS = {
				[COLUMN_TYPES.NUMERIC]: s.typeNumber,
				[COLUMN_TYPES.DROPDOWN]: s.typeList,
				[COLUMN_TYPES.TEXTAREA]: s.typeLongText,
				date: s.typeDate,
				datetime: s.typeDate
			};
			const columnTypeLabel = (column) => column.hint || COLUMN_TYPE_LABELS[column.type] || s.typeText;
			const SUMMARY_CHIPS = [
				{
					state: "created",
					cls: "is-ok",
					icon: "dashicons-yes",
					label: s.created
				},
				{
					state: "updated",
					cls: "is-info",
					icon: "dashicons-update",
					label: s.updated
				},
				{
					state: "skipped",
					cls: "is-neutral",
					icon: "dashicons-minus",
					label: s.skipped
				},
				{
					state: "error",
					cls: "is-bad",
					icon: "dashicons-warning",
					label: s.errors
				}
			];
			const resultCounts = computed(() => {
				const counts = {};
				for (const row of rows.value) {
					const state = rowResults.value[row._rid];
					if (state) counts[state] = (counts[state] || 0) + 1;
				}
				return counts;
			});
			const summaryChips = computed(() => SUMMARY_CHIPS.filter((chip) => resultCounts.value[chip.state]).map((chip) => ({
				...chip,
				text: chip.label(resultCounts.value[chip.state])
			})));
			const showSummary = computed(() => activeRequest.value && importProgress.value.total > 0 || summaryChips.value.length > 0);
			const summaryTitle = computed(() => {
				if (recalculating.value) return s.updatingStandings;
				if (activeRequest.value && importProgress.value.total > 0) return s.importingRow(importProgress.value.current, importProgress.value.total);
				return s.importFinished;
			});
			const matchText = computed(() => {
				const messages = activePageData.value?.messages;
				if (!messages) return "";
				if (isInsertMode.value) return messages.insert;
				const idCol = columns.value.find((c) => c.sl_tool === TOOL_COLUMNS.ID && c.visible);
				const extCol = columns.value.find((c) => c.sl_tool === TOOL_COLUMNS.EXTERNAL_ID && c.visible);
				const by = idCol || extCol;
				return by ? messages.update.replace("%s", by.title) : s.noIdColumn;
			});
			const hasDateColumns = computed(() => sheetColumns.value.some((column) => column.visible && ["date", "datetime"].includes(column.type)));
			const rowsLine = computed(() => {
				const names = appliedColumns.value.map((column) => column.name);
				const filled = rows.value.filter((row) => names.some((name) => null !== row[name] && void 0 !== row[name] && "" !== row[name])).length;
				const total = rows.value.length;
				return `${s.rowsFilled(filled)} · ${s.rowsTotal(total)} · ${s.pasteHint}`;
			});
			const changeTab = (slug) => {
				const searchURL = new URL(window.location);
				searchURL.searchParams.set("tab", slug);
				window.history.pushState({}, "", searchURL);
				activeTab.value = slug;
			};
			const onTypeKey = (event) => {
				const tabs = [...event.currentTarget.parentElement.children];
				const from = tabs.indexOf(event.currentTarget);
				const last = tabs.length - 1;
				const to = {
					ArrowRight: from === last ? 0 : from + 1,
					ArrowLeft: 0 === from ? last : from - 1,
					Home: 0,
					End: last
				}[event.key];
				if (void 0 !== to) {
					event.preventDefault();
					tabs[to].focus();
				}
			};
			const changeUrl = (page) => {
				if (page.slug === activePage.value || activeRequest.value) return;
				const searchURL = new URL(window.location);
				searchURL.searchParams.set("tool", page.slug);
				window.history.pushState({}, "", searchURL);
				activePage.value = page.slug;
				isActiveChangeStructure.value = false;
				isPostImportMode.value = false;
				isInsertMode.value = true;
				initializeColumns();
			};
			const insertRequiredColumns = () => columns.value.filter((c) => c.sl_tool === TOOL_COLUMNS.NAME || c.insert_required);
			const validateRowData = (rowData) => {
				let errorMessage = "";
				if (isInsertMode.value) {
					const missingCol = insertRequiredColumns().find((c) => !rowData[c.name] || String(rowData[c.name]).trim() === "");
					if (missingCol) errorMessage = s.columnRequired(missingCol.title);
				} else {
					const idCol = columns.value.find((c) => c.sl_tool === TOOL_COLUMNS.ID);
					const extCol = columns.value.find((c) => c.sl_tool === TOOL_COLUMNS.EXTERNAL_ID);
					if (!rowData?.[idCol?.name] && !rowData?.[extCol?.name]) errorMessage = s.idRequired(idCol?.title, extCol?.title);
				}
				return errorMessage;
			};
			const processRow = async (row) => {
				const rowData = rowPayload(row);
				const validationError = validateRowData(rowData);
				if (validationError) {
					setResult(row._rid, "error", validationError);
					return { success: false };
				}
				setResult(row._rid, "processing");
				try {
					const result = (await AppAxios.post("sports-leagues/import/" + activePage.value, {
						row_data: rowData,
						mode: isInsertMode.value ? "insert" : "update"
					}))?.data;
					if ([
						"created",
						"updated",
						"skipped",
						"error"
					].includes(result?.state)) {
						setResult(row._rid, result.state, result.message || "", Array.isArray(result.links) ? result.links : []);
						return {
							success: ["created", "updated"].includes(result.state),
							skipped: "skipped" === result.state,
							id: result.id
						};
					}
					setResult(row._rid, "error", s.importFailed);
				} catch (error) {
					console.error(error);
					setResult(row._rid, "error", error.response?.data?.message || error.message || s.importFailed);
				}
				return { success: false };
			};
			const recalculateStandings = async (gameIds) => {
				recalculating.value = true;
				try {
					const response = await AppAxios.post("sports-leagues/import/standings", { game_ids: gameIds });
					standingsFailed.value = "error" === response?.data?.state;
				} catch (error) {
					console.error(error);
					standingsFailed.value = true;
				}
				recalculating.value = false;
			};
			const runImport = async (sendRows, blockedCount) => {
				const isGames = "games" === activePage.value;
				const batchSize = isGames ? 1 : 5;
				const savedIds = [];
				let skippedQty = 0;
				activeRequest.value = true;
				importQty.value = 0;
				standingsFailed.value = false;
				importProgress.value = {
					current: 0,
					total: sendRows.length,
					percentage: 0
				};
				for (let i = 0; i < sendRows.length; i += batchSize) {
					const batch = sendRows.slice(i, i + batchSize);
					const results = await Promise.all(batch.map((row) => processRow(row)));
					importQty.value += results.filter((r) => r.success).length;
					skippedQty += results.filter((r) => r.skipped).length;
					savedIds.push(...results.filter((r) => r.success && r.id).map((r) => r.id));
					importProgress.value.current = Math.min(i + batchSize, sendRows.length);
					importProgress.value.percentage = Math.round(importProgress.value.current / importProgress.value.total * 100);
				}
				importProgress.value = {
					current: 0,
					total: 0,
					percentage: 0
				};
				if (isGames && savedIds.length) await recalculateStandings(savedIds);
				activeRequest.value = false;
				isPostImportMode.value = true;
				const totalErrors = sendRows.length - importQty.value - skippedQty + blockedCount;
				notyf.success(s.importedToast(importQty.value, totalErrors));
			};
			const saveData = async () => {
				if (activeRequest.value || isPostImportMode.value) return;
				const { send, blocked } = sheet.value.importRows();
				markBlocked(blocked);
				await runImport(send, blocked.length);
			};
			const retryErrors = async () => {
				if (activeRequest.value) return;
				const failed = new Set(Object.keys(rowResults.value).filter((rid) => "error" === rowResults.value[rid]));
				const { send, blocked } = sheet.value.importRows();
				markBlocked(blocked);
				await runImport(send.filter((row) => failed.has(row._rid)), blocked.filter((rid) => failed.has(rid)).length);
			};
			const initializeColumns = () => {
				columns.value = readSavedColumns(appPages.value.find((page) => page.slug === activePage.value)?.columns, activePage.value);
				appliedColumns.value = cloneColumns(columns.value);
				resetSheet();
			};
			const getInsertModeMessage = () => {
				if (insertRequiredColumns().some((c) => !c.visible)) return {
					isError: true,
					msg: activePageData.value?.messages.no_name
				};
				if (columns.value.find((c) => c.sl_tool === TOOL_COLUMNS.ID)?.visible) return { msg: activePageData.value?.messages.id_ignored };
				return null;
			};
			const getUpdateModeMessage = () => {
				const idCol = columns.value.find((c) => c.sl_tool === TOOL_COLUMNS.ID);
				const extCol = columns.value.find((c) => c.sl_tool === TOOL_COLUMNS.EXTERNAL_ID);
				const hasIdVisible = idCol?.visible;
				const hasExtIdVisible = extCol?.visible;
				if (!hasIdVisible && !hasExtIdVisible) return {
					isError: true,
					msg: activePageData.value?.messages.no_id
				};
				return null;
			};
			const statusMessage = computed(() => {
				if (columns.value.length === 0) return null;
				return isInsertMode.value ? getInsertModeMessage() : getUpdateModeMessage();
			});
			onMounted(() => {
				const urlParams = new URLSearchParams(window.location.search);
				const requestedPage = urlParams.get("tool");
				activePage.value = appPages.value.some((page) => page.slug === requestedPage) ? requestedPage : appPages.value[0]?.slug || "";
				if ("export" === urlParams.get("tab")) activeTab.value = "export";
				initializeColumns();
			});
			return (_ctx, _cache) => {
				const _component_Draggable = resolveComponent("Draggable");
				return openBlock(), createElementBlock(Fragment, null, [
					createBaseVNode("nav", {
						class: "nav-tab-wrapper",
						"aria-label": unref(s).pageTabs
					}, [(openBlock(), createElementBlock(Fragment, null, renderList(PAGE_TABS, (tab) => {
						return createBaseVNode("a", {
							key: tab.slug,
							class: normalizeClass(["nav-tab", { "nav-tab-active": tab.slug === activeTab.value }]),
							"aria-current": tab.slug === activeTab.value ? "page" : void 0,
							href: `admin.php?page=sl-import-tool&tab=${tab.slug}`,
							onClick: withModifiers(($event) => changeTab(tab.slug), ["prevent"])
						}, toDisplayString(tab.label), 11, _hoisted_2$4);
					}), 64))], 8, _hoisted_1$5),
					"export" === activeTab.value ? (openBlock(), createBlock(_sfc_main$6, {
						key: 0,
						pages: appPages.value,
						strings: unref(s)
					}, null, 8, ["pages", "strings"])) : createCommentVNode("", true),
					withDirectives(createBaseVNode("div", _hoisted_3$4, [createBaseVNode("div", {
						class: "sl-import-types",
						role: "tablist",
						"aria-label": unref(s).typeTabs
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(appPages.value, (page) => {
						return openBlock(), createElementBlock("button", {
							key: page.slug,
							id: `sl-import-type-${page.slug}`,
							type: "button",
							role: "tab",
							class: normalizeClass(["sl-import-type", { "is-on": page.slug === activePage.value }]),
							"aria-controls": "sl-import-panel",
							"aria-selected": page.slug === activePage.value ? "true" : "false",
							tabindex: page.slug === activePage.value ? 0 : -1,
							onClick: ($event) => changeUrl(page),
							onKeydown: onTypeKey
						}, [createBaseVNode("span", _hoisted_6$3, [createVNode(_sfc_main$7, { icon: page.icon }, null, 8, ["icon"])]), createBaseVNode("span", _hoisted_7$3, [createBaseVNode("b", null, toDisplayString(page.title), 1), createBaseVNode("span", null, toDisplayString(page.count_label), 1)])], 42, _hoisted_5$3);
					}), 128))], 8, _hoisted_4$4), createBaseVNode("div", {
						id: "sl-import-panel",
						role: "tabpanel",
						"aria-labelledby": `sl-import-type-${activePage.value}`
					}, [
						createBaseVNode("div", _hoisted_9$3, [
							createBaseVNode("div", {
								class: "sl-tgc",
								role: "radiogroup",
								"aria-label": unref(s).importMode
							}, [createBaseVNode("label", {
								class: "sl-tgc__insert",
								"data-label": unref(s).insert
							}, [
								withDirectives(createBaseVNode("input", {
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isInsertMode.value = $event),
									type: "radio",
									name: "sl-import-mode",
									value: true,
									disabled: activeRequest.value
								}, null, 8, _hoisted_12$3), [[vModelRadio, isInsertMode.value]]),
								_cache[8] || (_cache[8] = createBaseVNode("span", {
									class: "dashicons dashicons-plus-alt2",
									"aria-hidden": "true"
								}, null, -1)),
								createTextVNode(toDisplayString(unref(s).insert), 1)
							], 8, _hoisted_11$3), createBaseVNode("label", {
								class: "sl-tgc__update",
								"data-label": unref(s).update
							}, [
								withDirectives(createBaseVNode("input", {
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isInsertMode.value = $event),
									type: "radio",
									name: "sl-import-mode",
									value: false,
									disabled: activeRequest.value
								}, null, 8, _hoisted_14$3), [[vModelRadio, isInsertMode.value]]),
								_cache[9] || (_cache[9] = createBaseVNode("span", {
									class: "dashicons dashicons-update",
									"aria-hidden": "true"
								}, null, -1)),
								createTextVNode(toDisplayString(unref(s).update), 1)
							], 8, _hoisted_13$3)], 8, _hoisted_10$3),
							createBaseVNode("span", { class: normalizeClass(["sl-import-match", isInsertMode.value ? "is-insert" : "is-update"]) }, [_cache[10] || (_cache[10] = createBaseVNode("span", {
								class: "dashicons dashicons-admin-links",
								"aria-hidden": "true"
							}, null, -1)), createTextVNode(toDisplayString(matchText.value), 1)], 2),
							hasDateColumns.value ? (openBlock(), createElementBlock("label", _hoisted_15$3, [createTextVNode(toDisplayString(unref(s).datesInMyData) + " ", 1), withDirectives(createBaseVNode("select", {
								id: "sl-import-dates",
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => dateOrder.value = $event)
							}, [
								createBaseVNode("option", _hoisted_16$3, toDisplayString(unref(s).datesAuto), 1),
								createBaseVNode("option", _hoisted_17$3, toDisplayString(unref(s).datesDmy), 1),
								createBaseVNode("option", _hoisted_18$3, toDisplayString(unref(s).datesMdy), 1)
							], 512), [[vModelSelect, dateOrder.value]])])) : createCommentVNode("", true),
							createBaseVNode("button", {
								ref_key: "columnsButton",
								ref: columnsButton,
								type: "button",
								class: "button anwp-btn-icon",
								popovertarget: "sl-import-columns",
								"aria-expanded": isActiveChangeStructure.value ? "true" : "false"
							}, [_cache[11] || (_cache[11] = createBaseVNode("span", {
								class: "dashicons dashicons-columns",
								"aria-hidden": "true"
							}, null, -1)), createTextVNode(toDisplayString(unref(s).changeColumns), 1)], 8, _hoisted_19$3),
							createBaseVNode("div", _hoisted_20$3, [
								createBaseVNode("span", _hoisted_21$3, toDisplayString(unref(s).addRows), 1),
								createBaseVNode("button", {
									type: "button",
									class: "button button-small",
									onClick: _cache[3] || (_cache[3] = withModifiers(($event) => addRows(10), ["prevent"]))
								}, "+10"),
								createBaseVNode("button", {
									type: "button",
									class: "button button-small",
									onClick: _cache[4] || (_cache[4] = withModifiers(($event) => addRows(50), ["prevent"]))
								}, "+50"),
								createBaseVNode("button", {
									type: "button",
									class: "button button-small",
									onClick: _cache[5] || (_cache[5] = withModifiers(($event) => addRows(100), ["prevent"]))
								}, "+100")
							])
						]),
						createBaseVNode("div", {
							id: "sl-import-columns",
							ref_key: "columnsPanel",
							ref: columnsPanel,
							popover: "auto",
							class: "sl-import-columns",
							role: "dialog",
							"aria-labelledby": "sl-import-columns-title",
							style: normalizeStyle(columnsPanelStyle.value),
							onBeforetoggle: onColumnsToggle
						}, [
							createBaseVNode("div", _hoisted_22$3, [
								createBaseVNode("strong", _hoisted_23$3, toDisplayString(unref(s).columns), 1),
								createBaseVNode("p", _hoisted_24$3, toDisplayString(unref(s).columnsHelp), 1),
								activePageData.value?.messages.columns_note ? (openBlock(), createElementBlock("p", _hoisted_25$3, toDisplayString(activePageData.value.messages.columns_note), 1)) : createCommentVNode("", true)
							]),
							createVNode(_component_Draggable, {
								modelValue: columns.value,
								"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => columns.value = $event),
								class: "sl-import-columns__list",
								handle: ".sl-import-columns__handle",
								"force-fallback": true,
								role: "list"
							}, {
								default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(columns.value, (column, index) => {
									return openBlock(), createElementBlock("div", {
										key: column.name,
										class: normalizeClass(["sl-import-columns__row", { "is-off": !column.visible }]),
										role: "listitem"
									}, [
										_cache[12] || (_cache[12] = createBaseVNode("span", {
											class: "dashicons dashicons-menu sl-import-columns__handle",
											"aria-hidden": "true"
										}, null, -1)),
										createBaseVNode("label", null, [withDirectives(createBaseVNode("input", {
											id: "sl-import-col-" + column.name,
											"onUpdate:modelValue": ($event) => column.visible = $event,
											type: "checkbox",
											onKeydown: [withKeys(withModifiers(($event) => moveColumn(index, -1), ["alt", "prevent"]), ["up"]), withKeys(withModifiers(($event) => moveColumn(index, 1), ["alt", "prevent"]), ["down"])]
										}, null, 40, _hoisted_26$3), [[vModelCheckbox, column.visible]]), createBaseVNode("span", null, toDisplayString(column.title), 1)]),
										createBaseVNode("span", _hoisted_27$3, toDisplayString(columnTypeLabel(column)), 1)
									], 2);
								}), 128))]),
								_: 1
							}, 8, ["modelValue"]),
							createBaseVNode("div", _hoisted_28$3, [
								createBaseVNode("a", {
									href: "#",
									onClick: withModifiers(resetColumns, ["prevent"])
								}, toDisplayString(unref(s).resetColumns), 1),
								_cache[13] || (_cache[13] = createBaseVNode("span", { class: "anwp-ml-auto" }, null, -1)),
								createBaseVNode("button", {
									type: "button",
									class: "button button-compact",
									onClick: withModifiers(closeColumns, ["prevent"])
								}, toDisplayString(unref(s).cancel), 1),
								createBaseVNode("button", {
									type: "button",
									class: "button button-primary button-compact",
									onClick: withModifiers(applyNewSettings, ["prevent"])
								}, toDisplayString(unref(s).apply), 1)
							])
						], 36),
						statusMessage.value ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(["notice inline anwp-mt-0 anwp-mx-0 anwp-mb-3", statusMessage.value.isError ? "notice-error" : "notice-info"]),
							id: "sl-tool--message"
						}, [createBaseVNode("p", null, toDisplayString(statusMessage.value.msg), 1)], 2)) : createCommentVNode("", true),
						standingsFailed.value ? (openBlock(), createElementBlock("div", _hoisted_29$2, [createBaseVNode("p", null, toDisplayString(unref(s).standingsFailed), 1)])) : createCommentVNode("", true),
						createBaseVNode("div", null, [
							showSummary.value ? (openBlock(), createElementBlock("div", _hoisted_30$2, [
								createBaseVNode("span", _hoisted_31$2, toDisplayString(summaryTitle.value), 1),
								activeRequest.value && importProgress.value.total > 0 ? (openBlock(), createElementBlock("span", {
									key: 0,
									class: "sl-import-summary__bar",
									role: "progressbar",
									"aria-valuenow": importProgress.value.percentage,
									"aria-valuemin": "0",
									"aria-valuemax": "100",
									"aria-label": unref(s).importProgress
								}, [createBaseVNode("span", { style: normalizeStyle({ width: importProgress.value.percentage + "%" }) }, null, 4)], 8, _hoisted_32$2)) : createCommentVNode("", true),
								createBaseVNode("span", _hoisted_33$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(summaryChips.value, (chip) => {
									return openBlock(), createElementBlock("span", {
										key: chip.state,
										class: normalizeClass(["anwp-sheet__chip", chip.cls])
									}, [createBaseVNode("span", {
										class: normalizeClass(["dashicons", chip.icon]),
										"aria-hidden": "true"
									}, null, 2), createTextVNode(toDisplayString(chip.text), 1)], 2);
								}), 128))]),
								isPostImportMode.value && resultCounts.value.error ? (openBlock(), createElementBlock("button", {
									key: 1,
									type: "button",
									class: "button button-compact anwp-ml-auto",
									disabled: activeRequest.value,
									onClick: withModifiers(retryErrors, ["prevent"])
								}, toDisplayString(unref(s).retryErrors), 9, _hoisted_34$2)) : createCommentVNode("", true)
							])) : createCommentVNode("", true),
							createVNode(unref(_sfc_main$9), {
								ref_key: "sheet",
								ref: sheet,
								rows: rows.value,
								"onUpdate:rows": _cache[7] || (_cache[7] = ($event) => rows.value = $event),
								columns: sheetColumns.value,
								"min-rows": 10,
								result: true,
								strings: sheetStrings.value,
								"date-order": dateOrder.value,
								"week-start": unref(weekStart),
								height: "min(70dvh, 720px)"
							}, null, 8, [
								"rows",
								"columns",
								"strings",
								"date-order",
								"week-start"
							]),
							createBaseVNode("p", _hoisted_35$2, toDisplayString(rowsLine.value), 1),
							createBaseVNode("details", {
								open: !unref(coarsePointer),
								class: "sl-import-box anwp-p-3 anwp-mb-4 anwp-w-max-1100"
							}, [createBaseVNode("summary", _hoisted_37$2, [createTextVNode(toDisplayString(unref(s).keyboardShortcuts) + " ", 1), createBaseVNode("span", _hoisted_38$2, toDisplayString(unref(s).keyboardMac), 1)]), createVNode(unref(_sfc_main$8), {
								class: "anwp-mt-2",
								strings: sheetStrings.value
							}, null, 8, ["strings"])], 8, _hoisted_36$2),
							!(statusMessage.value && statusMessage.value.isError) ? (openBlock(), createElementBlock("div", _hoisted_39$2, [createBaseVNode("button", {
								type: "button",
								class: "button button-primary",
								onClick: withModifiers(saveData, ["prevent"]),
								disabled: activeRequest.value || isPostImportMode.value
							}, toDisplayString(activeRequest.value ? unref(s).importing : unref(s).importData), 9, _hoisted_40$1), isPostImportMode.value ? (openBlock(), createElementBlock("span", _hoisted_41$1, [createBaseVNode("button", {
								type: "button",
								class: "button",
								disabled: activeRequest.value,
								onClick: withModifiers(clearImported, ["prevent"])
							}, toDisplayString(unref(s).clearImported), 9, _hoisted_42$1), createBaseVNode("button", {
								type: "button",
								class: "button",
								disabled: activeRequest.value,
								onClick: withModifiers(clearAll, ["prevent"])
							}, toDisplayString(unref(s).clearAll), 9, _hoisted_43$1)])) : createCommentVNode("", true)])) : createCommentVNode("", true)
						])
					], 8, _hoisted_8$3)], 512), [[vShow, "import" === activeTab.value]])
				], 64);
			};
		}
	};
	// src/vue/admin-core/toolbox/stores/app.js
	var notyf = new Notyf({ duration: 5e3 });
	var useAppStore = defineStore("app", () => {
		const activeRequest = /* @__PURE__ */ ref("");
		const activeProgress = /* @__PURE__ */ ref(0);
		const activeTask = /* @__PURE__ */ reactive({});
		const initialTasksLoaded = /* @__PURE__ */ ref(false);
		const appLogs = /* @__PURE__ */ ref([]);
		const appLogsLastIndex = /* @__PURE__ */ ref(0);
		const updaterTasks = /* @__PURE__ */ ref([]);
		const spinnerUrl = window._slToolbox.spinner_url || "";
		const showError = (error, addToLog = true) => {
			const errorHeader = error.message ? error.message : "";
			const errorText = error?.response?.data?.message ? error.response.data.message : "";
			const isWarning = "anwp_rest_warning" === error?.response?.data?.code;
			const toastMessage = errorHeader ? `<b>${errorHeader}</b><br>${errorText}` : errorText;
			if (isWarning) notyf.success(toastMessage);
			else notyf.error(toastMessage);
			if (addToLog) appLogs.value.unshift({
				index: appLogsLastIndex.value++,
				type: isWarning ? "warning" : "error",
				title: errorHeader,
				text: errorText,
				time: (/* @__PURE__ */ new Date()).toLocaleTimeString()
			});
		};
		const showSuccess = (successText = "", successHeader = "", addToLog = true) => {
			const toastMessage = successHeader ? `<b>${successHeader}</b><br>${successText}` : successText;
			notyf.success(toastMessage);
			if (addToLog) appLogs.value.unshift({
				index: appLogsLastIndex.value++,
				type: "success",
				title: successHeader,
				text: successText,
				time: (/* @__PURE__ */ new Date()).toLocaleTimeString()
			});
		};
		const addLog = (text, type = "success") => {
			appLogs.value.unshift({
				index: appLogsLastIndex.value++,
				type,
				title: "",
				text,
				time: (/* @__PURE__ */ new Date()).toLocaleTimeString()
			});
		};
		return {
			addLog,
			showSuccess,
			showError,
			initialTasksLoaded,
			activeProgress,
			activeRequest,
			activeTask,
			appLogs,
			spinnerUrl,
			appLogsLastIndex,
			updaterTasks
		};
	});
	// src/vue/admin-core/toolbox/components/ToolsNotice.vue
	var _hoisted_1$4 = { class: "screen-reader-text" };
	var _sfc_main$4 = {
		__name: "ToolsNotice",
		props: {
			text: {
				type: String,
				default: ""
			},
			type: {
				type: String,
				default: "success"
			},
			dismissLabel: {
				type: String,
				default: ""
			}
		},
		emits: ["dismiss"],
		setup(__props, { emit: __emit }) {
			/**
			* WordPress admin notice the Tools apps show after a fix, rebuild or cache clear (board 6).
			* WP's own dismiss script binds only notices present at page load, so the button is wired here.
			*/
			const emit = __emit;
			return (_ctx, _cache) => {
				return __props.text ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(["notice is-dismissible sl-tools-notice", "error" === __props.type ? "notice-error" : "notice-success"]),
					role: "status"
				}, [createBaseVNode("p", null, toDisplayString(__props.text), 1), createBaseVNode("button", {
					type: "button",
					class: "notice-dismiss",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("dismiss"))
				}, [createBaseVNode("span", _hoisted_1$4, toDisplayString(__props.dismissLabel), 1)])], 2)) : createCommentVNode("", true);
			};
		}
	};
	// src/vue/admin-core/toolbox/components/ToolsBadge.vue
	var _hoisted_1$3 = {
		key: 0,
		class: "dashicons dashicons-yes",
		"aria-hidden": "true"
	};
	var _hoisted_2$3 = {
		key: 1,
		class: "sl-tools-badge__dot",
		"aria-hidden": "true"
	};
	var _hoisted_3$3 = {
		key: 2,
		class: "dashicons dashicons-clock",
		"aria-hidden": "true"
	};
	var _hoisted_4$3 = {
		key: 3,
		class: "sl-tools-badge__ring",
		"aria-hidden": "true"
	};
	var _sfc_main$3 = {
		__name: "ToolsBadge",
		props: {
			tone: {
				type: String,
				default: ""
			},
			icon: {
				type: String,
				default: ""
			}
		},
		setup(__props) {
			/**
			* Status badge of the Tools screen (board 6). Tone: "ok", "warn", "bad" or "" (grey).
			* Icon: "ok" (check), "dot", "clock", "ring" or "" (text only).
			*/
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("span", { class: normalizeClass(["sl-tools-badge", __props.tone ? "sl-tools-badge--" + __props.tone : ""]) }, ["ok" === __props.icon ? (openBlock(), createElementBlock("span", _hoisted_1$3)) : "dot" === __props.icon ? (openBlock(), createElementBlock("span", _hoisted_2$3)) : "clock" === __props.icon ? (openBlock(), createElementBlock("span", _hoisted_3$3)) : "ring" === __props.icon ? (openBlock(), createElementBlock("span", _hoisted_4$3)) : createCommentVNode("", true), renderSlot(_ctx.$slots, "default")], 2);
			};
		}
	};
	// src/vue/admin-core/toolbox/toolsStrings.js
	/**
	* Tools screen strings (Health + Database tabs, board 6, 0.15.0 Phase 5.3b) in SL's core text domain.
	*
	* Same path as import-tool/pageStrings.js: `wp.i18n` member calls with literal strings and domain, each at
	* object-property level with its translator comment above it, so `make-pot` finds them in the unminified
	* `admin/js/admin-core.js`. Check titles, descriptions and results come translated from PHP.
	*/
	/**
	* @returns {object} The screen's strings. Counts are functions of their variables.
	*/
	function getToolsStrings() {
		const i18n = window.wp.i18n;
		const num = (n) => Number(n).toLocaleString();
		return {
			dismiss: i18n.__("Dismiss this notice.", "sports-leagues"),
			pluginHealth: i18n.__("Plugin health", "sports-leagues"),
			runChecks: i18n.__("Run checks", "sports-leagues"),
			runAgain: i18n.__("Run again", "sports-leagues"),
			checking: i18n.__("Checking", "sports-leagues"),
			fixing: i18n.__("Fixing", "sports-leagues"),
			badgeOk: i18n.__("OK", "sports-leagues"),
			badgeProblem: i18n.__("Needs a fix", "sports-leagues"),
			badgeWaiting: i18n.__("Waiting", "sports-leagues"),
			badgeNotRun: i18n.__("Not run", "sports-leagues"),
			badgeError: i18n.__("Failed", "sports-leagues"),
			notRunYet: i18n.__("Not run yet", "sports-leagues"),
			/** translators: 1: number of the check being run, 2: number of checks */
			checkingOf: (current, total) => i18n.sprintf(i18n.__("Checking %1$s of %2$s", "sports-leagues"), current, total),
			/** translators: %s: number of checks */
			allOk: (total) => i18n.sprintf(i18n.__("All %s OK", "sports-leagues"), total),
			/** translators: 1: number of checks with a problem, 2: number of checks */
			needFix: (problems, total) => i18n.sprintf(i18n._n("%1$s of %2$s needs a fix", "%1$s of %2$s need a fix", problems, "sports-leagues"), problems, total),
			/** translators: %s: time the checks ran, e.g. "15:54" */
			checkedAt: (time) => i18n.sprintf(i18n.__("checked %s", "sports-leagues"), time),
			healthFootIdle: i18n.__("Checks only read: nothing changes until you click a fix.", "sports-leagues"),
			healthFootProblems: i18n.__("A fix that names a list or a tab opens that screen. A fix that starts with \"Fix\" runs here and changes your data.", "sports-leagues"),
			templateOverrides: i18n.__("Template overrides", "sports-leagues"),
			templatesIntro: i18n.__("A theme can replace any Sports Leagues template with its own copy in {theme}/sports-leagues/. When an update changes a template, an older copy can miss new data. The versions come from the @version line at the top of each file.", "sports-leagues"),
			filterOverridden: i18n.__("Overridden", "sports-leagues"),
			filterAll: i18n.__("All", "sports-leagues"),
			templateFilter: i18n.__("Templates to show", "sports-leagues"),
			colTemplate: i18n.__("Template", "sports-leagues"),
			colPlugin: i18n.__("Plugin copy", "sports-leagues"),
			colYours: i18n.__("Your copy", "sports-leagues"),
			colWhere: i18n.__("Where", "sports-leagues"),
			colStatus: i18n.__("Status", "sports-leagues"),
			noVersionLine: i18n.__("No version line", "sports-leagues"),
			statusCurrent: i18n.__("Current", "sports-leagues"),
			statusOutdated: i18n.__("Outdated", "sports-leagues"),
			statusUnknown: i18n.__("Unknown", "sports-leagues"),
			statusPluginOnly: i18n.__("Not overridden", "sports-leagues"),
			templatesFoot: i18n.__("Outdated: the plugin's copy is newer than yours. Compare the two files and copy the changes into yours. Unknown: one of the two copies has no @version line.", "sports-leagues"),
			noOverridesLine: i18n.__("No template overrides: updates reach every template as they are.", "sports-leagues"),
			databaseIntro: i18n.__("Updates and repairs for the Sports Leagues tables.", "sports-leagues"),
			databaseUpdates: i18n.__("Database updates", "sports-leagues"),
			checkingUpdates: i18n.__("Checking for database updates", "sports-leagues"),
			upToDate: i18n.__("Up to date", "sports-leagues"),
			/** translators: %s: database version number */
			noUpdate: (version) => i18n.sprintf(i18n.__("No update needed. Database version %s.", "sports-leagues"), version),
			/** translators: 1: database version number, 2: Premium database version number */
			noUpdatePremium: (version, premium) => i18n.sprintf(i18n.__("No update needed. Database version %1$s, Premium %2$s.", "sports-leagues"), version, premium),
			/** translators: %s: number of database updates */
			waiting: (n) => i18n.sprintf(i18n._n("%s waiting", "%s waiting", n, "sports-leagues"), n),
			/** translators: 1: number of finished updates, 2: number of updates */
			doneOf: (done, total) => i18n.sprintf(i18n.__("%1$s of %2$s done", "sports-leagues"), done, total),
			backupFirst: i18n.__("Back up the database first. These updates run in the order shown, one batch per request. Keep this page open until they finish.", "sports-leagues"),
			run: i18n.__("Run", "sports-leagues"),
			running: i18n.__("Running", "sports-leagues"),
			done: i18n.__("Done", "sports-leagues"),
			runsAfter: i18n.__("Runs after the update above", "sports-leagues"),
			/** translators: %s: number of table columns */
			columns: (n) => i18n.sprintf(i18n._n("%s column", "%s columns", n, "sports-leagues"), num(n)),
			/** translators: %s: number of games */
			games: (n) => i18n.sprintf(i18n._n("%s game", "%s games", n, "sports-leagues"), num(n)),
			/** translators: %s: number of items */
			items: (n) => i18n.sprintf(i18n._n("%s item", "%s items", n, "sports-leagues"), num(n)),
			/** translators: 1: number of processed items, 2: number of items with its unit, e.g. "812 games" */
			progressOf: (current, totalWithUnit) => i18n.sprintf(i18n.__("%1$s of %2$s", "sports-leagues"), num(current), totalWithUnit),
			/** translators: %s: database update title */
			taskDone: (title) => i18n.sprintf(i18n.__("%s: done", "sports-leagues"), title),
			log: i18n.__("Log", "sports-leagues"),
			logSuccess: i18n.__("success", "sports-leagues"),
			logError: i18n.__("error", "sports-leagues"),
			logWarning: i18n.__("warning", "sports-leagues"),
			troubleshooting: i18n.__("Troubleshooting", "sports-leagues"),
			troubleshootingText: i18n.__("Only when an update stops or support asks you to.", "sports-leagues"),
			perRequest: i18n.__("Items per request", "sports-leagues"),
			perRequestHelp: i18n.__("Fewer items per request help on slow hosting.", "sports-leagues"),
			anyOrder: i18n.__("Run updates in any order", "sports-leagues"),
			showIds: i18n.__("Show the IDs each update will process", "sports-leagues"),
			hideIds: i18n.__("Hide the IDs", "sports-leagues"),
			skipBatch: i18n.__("Skip the current batch", "sports-leagues"),
			hideNotice: i18n.__("Hide the update notice", "sports-leagues"),
			gameIndex: i18n.__("Game index", "sports-leagues"),
			gameIndexIntro: i18n.__("The sl_games table holds a fast copy of every finished game. Standings, stats and game lists read it, so it has to match your games.", "sports-leagues"),
			finishedGames: i18n.__("finished games", "sports-leagues"),
			indexRows: i18n.__("rows in the index", "sports-leagues"),
			matches: i18n.__("Matches", "sports-leagues"),
			nothingToRebuild: i18n.__("Nothing to rebuild.", "sports-leagues"),
			/** translators: %s: number of games */
			gamesMissing: (n) => i18n.sprintf(i18n._n("%s game missing", "%s games missing", n, "sports-leagues"), num(n)),
			missingText: i18n.__("Standings and stats leave these games out.", "sports-leagues"),
			/** translators: %s: number of table rows */
			extraRows: (n) => i18n.sprintf(i18n._n("%s extra row", "%s extra rows", n, "sports-leagues"), num(n)),
			extraRowsText: i18n.__("Rows of games that are gone or not finished. Rebuild everything removes them.", "sports-leagues"),
			whatToRebuild: i18n.__("What to rebuild", "sports-leagues"),
			rebuildAll: i18n.__("Rebuild everything", "sports-leagues"),
			/** translators: %s: number of games */
			addMissing: (n) => i18n.sprintf(i18n.__("Add the next %s missing games", "sports-leagues"), n),
			rebuild: i18n.__("Rebuild", "sports-leagues"),
			rebuilding: i18n.__("Rebuilding", "sports-leagues"),
			/** translators: 1: number of finished games, 2: number of rows in the game index */
			rebuilt: (games, rows) => i18n.sprintf(i18n.__("Game index rebuilt: %1$s finished games, %2$s rows.", "sports-leagues"), num(games), num(rows)),
			pluginCache: i18n.__("Plugin cache", "sports-leagues"),
			clearCache: i18n.__("Clear the cache", "sports-leagues"),
			clearing: i18n.__("Clearing", "sports-leagues"),
			cacheCleared: i18n.__("Cache cleared.", "sports-leagues"),
			cacheIntro: i18n.__("Sports Leagues keeps game lists, statistics and shortcode output so pages don’t rebuild them on every visit, and clears them when you save a game, team, tournament or player. Clear the cache when a change still doesn’t show on your site.", "sports-leagues"),
			cacheSwitch: i18n.__("Use the plugin cache", "sports-leagues"),
			cacheSwitchHint: i18n.__("Off: every page runs its queries on each visit, which is slower on large sites. Turn it off only while you look for a problem.", "sports-leagues"),
			cacheSaved: i18n.__("Plugin cache setting saved.", "sports-leagues"),
			/** translators: %s: filter name (code). */
			cacheForcedOn: (filter) => i18n.sprintf(i18n.__("Code on this site (the %s filter) keeps the cache on, whatever this switch says.", "sports-leagues"), filter),
			/** translators: %s: filter name (code). */
			cacheForcedOff: (filter) => i18n.sprintf(i18n.__("Code on this site (the %s filter) keeps the cache off, whatever this switch says.", "sports-leagues"), filter),
			storedIn: i18n.__("Stored in", "sports-leagues"),
			storageObject: i18n.__("Object cache", "sports-leagues"),
			storageObjectHint: i18n.__("A persistent object cache (Redis, Memcached) holds the cache in memory: the fastest option.", "sports-leagues"),
			storageDatabase: i18n.__("Database", "sports-leagues"),
			storageDatabaseHint: i18n.__("Transients in the WordPress options table. Works everywhere; a persistent object cache from your host (Redis, Memcached) makes it faster.", "sports-leagues"),
			status: i18n.__("Status", "sports-leagues"),
			on: i18n.__("On", "sports-leagues"),
			off: i18n.__("Off", "sports-leagues"),
			cachedItems: i18n.__("What’s in the cache", "sports-leagues"),
			cachedEmpty: i18n.__("Nothing is cached right now. The cache fills again as visitors open your pages.", "sports-leagues"),
			colGroup: i18n.__("Cache group", "sports-leagues"),
			colItems: i18n.__("Items", "sports-leagues"),
			colKeptFor: i18n.__("Kept for", "sports-leagues"),
			colClearedOn: i18n.__("Cleared when you save", "sports-leagues"),
			clearedGame: i18n.__("a game, team or tournament", "sports-leagues"),
			clearedPlayer: i18n.__("a player", "sports-leagues"),
			clearedOfficial: i18n.__("an official", "sports-leagues"),
			clearedStaff: i18n.__("a staff member", "sports-leagues"),
			cachedFoot: i18n.__("Counts come from the plugin’s list of cached items, which is tidied up once a week, so a few may already have expired.", "sports-leagues"),
			/** translators: %s: number of hours */
			hours: (n) => i18n.sprintf(i18n._n("%s hour", "%s hours", n, "sports-leagues"), num(n)),
			/** translators: %s: number of days */
			days: (n) => i18n.sprintf(i18n._n("%s day", "%s days", n, "sports-leagues"), num(n)),
			/** translators: %s: number of weeks */
			weeks: (n) => i18n.sprintf(i18n._n("%s week", "%s weeks", n, "sports-leagues"), num(n)),
			requestFailed: i18n.__("The request failed.", "sports-leagues")
		};
	}
	// src/vue/admin-core/toolbox/AppToolbox.vue
	var _hoisted_1$2 = { class: "sl-tools" };
	var _hoisted_2$2 = { class: "sl-tools__intro" };
	var _hoisted_3$2 = { class: "postbox sl-tools-box" };
	var _hoisted_4$2 = { class: "postbox-header" };
	var _hoisted_5$2 = { class: "hndle" };
	var _hoisted_6$2 = { class: "sl-tools-count" };
	var _hoisted_7$2 = { class: "inside sl-tools-box__flush" };
	var _hoisted_8$2 = {
		key: 0,
		class: "sl-tools-dbstat"
	};
	var _hoisted_9$2 = {
		key: 1,
		class: "sl-tools-dbstat"
	};
	var _hoisted_10$2 = { class: "sl-tools-dbwarn" };
	var _hoisted_11$2 = { class: "sl-tools-task__body" };
	var _hoisted_12$2 = { class: "sl-tools-task__title" };
	var _hoisted_13$2 = { class: "sl-tools-task__size" };
	var _hoisted_14$2 = { class: "sl-tools-task__desc" };
	var _hoisted_15$2 = {
		key: 0,
		class: "sl-tools-task__ids"
	};
	var _hoisted_16$2 = ["aria-label", "aria-valuenow"];
	var _hoisted_17$2 = { class: "sl-tools-task__prog" };
	var _hoisted_18$2 = { class: "sl-tools-task__actions" };
	var _hoisted_19$2 = {
		type: "button",
		class: "button button-compact",
		disabled: ""
	};
	var _hoisted_20$2 = ["onClick"];
	var _hoisted_21$2 = { class: "sl-tools-task__wait" };
	var _hoisted_22$2 = {
		type: "button",
		class: "button button-compact",
		disabled: ""
	};
	var _hoisted_23$2 = {
		key: 0,
		class: "sl-tools-log"
	};
	var _hoisted_24$2 = { class: "sl-tools-log__head" };
	var _hoisted_25$2 = { class: "sl-tools-details" };
	var _hoisted_26$2 = { class: "sl-tools-details__body" };
	var _hoisted_27$2 = { class: "sl-tools-details__row" };
	var _hoisted_28$2 = { for: "sl-tools-batch" };
	var _hoisted_29$1 = ["value"];
	var _hoisted_30$1 = { class: "sl-tools-count" };
	var _hoisted_31$1 = { class: "sl-tools-details__links" };
	var _hoisted_32$1 = ["aria-pressed"];
	var _hoisted_33$1 = ["disabled"];
	var _hoisted_34$1 = { class: "postbox sl-tools-box" };
	var _hoisted_35$1 = { class: "postbox-header" };
	var _hoisted_36$1 = { class: "hndle" };
	var _hoisted_37$1 = { class: "inside" };
	var _hoisted_38$1 = { class: "sl-tools-box__desc" };
	var _hoisted_39$1 = { class: "sl-tools-nums" };
	var _hoisted_40 = { class: "sl-tools-nums__big" };
	var _hoisted_41 = { class: "sl-tools-nums__big" };
	var _hoisted_42 = {
		key: 0,
		class: "sl-tools-idx"
	};
	var _hoisted_43 = { class: "sl-tools-idx" };
	var _hoisted_44 = { class: "sl-tools-idx__row" };
	var _hoisted_45 = {
		class: "screen-reader-text",
		for: "sl-tools-rebuild"
	};
	var _hoisted_46 = { value: "" };
	var _hoisted_47 = { value: "-20" };
	var _hoisted_48 = { value: "-50" };
	var _hoisted_49 = ["disabled"];
	var _hoisted_50 = {
		key: 0,
		class: "spinner is-active sl-tools-spinner",
		"aria-hidden": "true"
	};
	var _sfc_main$2 = {
		__name: "AppToolbox",
		setup(__props) {
			const config = window._slToolbox || {};
			const s = getToolsStrings();
			const AppAxios = axios.create({
				baseURL: config.rest_root,
				headers: { "X-WP-Nonce": config.rest_nonce }
			});
			const appStore = useAppStore();
			const pageNumber = /* @__PURE__ */ ref(10);
			const changeOrder = /* @__PURE__ */ ref(false);
			const showIDs = /* @__PURE__ */ ref(false);
			const notice = /* @__PURE__ */ reactive({
				text: "",
				type: "success"
			});
			const doneTasks = /* @__PURE__ */ ref([]);
			const tasks = computed(() => [...doneTasks.value, ...appStore.updaterTasks]);
			const num = (n) => Number(n || 0).toLocaleString();
			const logTone = {
				success: "ok",
				error: "bad",
				warning: "warn"
			};
			const logLabel = {
				success: s.logSuccess,
				error: s.logError,
				warning: s.logWarning
			};
			onMounted(() => {
				updateTasksList();
			});
			const unitCount = (task, n) => {
				if ("columns" === task.unit) return s.columns(n);
				return "games" === task.unit ? s.games(n) : s.items(n);
			};
			const percent = (task) => task.total ? Math.min(100, Math.round(appStore.activeProgress / task.total * 100)) : 0;
			const tasksCount = computed(() => {
				if (!tasks.value.length) return "";
				const pending = tasks.value.filter((t) => "pending" === t.status).length;
				return doneTasks.value.length ? s.doneOf(doneTasks.value.length, tasks.value.length) : s.waiting(pending);
			});
			const popItems = () => {
				const items = [];
				for (let ii = 1; ii <= pageNumber.value; ii++) if (appStore.activeTask.subtasks.length) items.push(appStore.activeTask.subtasks.pop());
				return items;
			};
			const availableTaskToRun = computed(() => {
				if (appStore.activeRequest) return appStore.activeRequest;
				return appStore.updaterTasks.find((t) => "pending" === t.status)?.slug;
			});
			const canRun = (task) => "pending" === task.status && !appStore.activeRequest && (task.slug === availableTaskToRun.value || changeOrder.value);
			const startTask = (task) => {
				if (appStore.activeRequest) return false;
				appStore.activeRequest = task.slug;
				appStore.activeTask = task;
				const items = popItems();
				appStore.activeProgress = items.length;
				runSubTask(items);
			};
			const skipSubtask = () => {
				if (appStore.activeRequest || !availableTaskToRun.value) return false;
				appStore.updaterTasks = appStore.updaterTasks.map((t) => {
					if (t.slug === availableTaskToRun.value) t.subtasks = t.subtasks.slice(0, -1);
					return t;
				});
			};
			const runSubTask = (subtasks) => {
				AppAxios.post("sports-leagues/api-toolbox-updater/" + appStore.activeRequest, { subtasks }).then(() => {
					runNextSubTask();
				}).catch((error) => {
					appStore.showError(error);
					appStore.activeRequest = "";
				});
			};
			const runNextSubTask = () => {
				const task = appStore.activeTask;
				appStore.addLog(task.title + ": " + s.progressOf(appStore.activeProgress, unitCount(task, task.total)));
				if (task.subtasks.length) {
					const items = popItems();
					appStore.activeProgress = appStore.activeProgress + items.length;
					runSubTask(items);
				} else {
					appStore.activeRequest = "";
					appStore.showSuccess(s.taskDone(task.title));
					doneTasks.value.push({
						...task,
						status: "done",
						subtasks: []
					});
					appStore.activeTask = {};
					updateTasksList();
				}
			};
			const updateTasksList = () => {
				if (appStore.activeRequest) return false;
				appStore.activeRequest = "update_tasks_list";
				AppAxios.get("sports-leagues/api-toolbox-updater/get_toolbox_updater_tasks").then((response) => {
					if (response.data?.tasks) {
						appStore.updaterTasks = response.data.tasks;
						appStore.initialTasksLoaded = true;
					} else appStore.showError({ message: s.requestFailed });
					appStore.activeRequest = "";
				}).catch((error) => {
					appStore.showError(error);
					appStore.activeRequest = "";
				});
			};
			const hideMigrationNotice = () => {
				AppAxios.post("sports-leagues/api-toolbox-updater/hide").then(() => {
					location.reload();
				}).catch((error) => {
					appStore.showError(error);
				});
			};
			const index = /* @__PURE__ */ reactive(Object.assign({
				games: 0,
				index: 0,
				missing: 0
			}, config.game_index || {}));
			const indexOk = computed(() => index.games === index.index && !index.missing);
			const rebuildOption = /* @__PURE__ */ ref(index.missing ? "-20" : "");
			const busy = /* @__PURE__ */ ref("");
			const errorText = (error) => error?.response?.data?.message || error?.message || s.requestFailed;
			const rebuildIndex = async () => {
				if (busy.value) return;
				busy.value = "rebuild";
				notice.text = "";
				try {
					const response = await AppAxios.post("sports-leagues/helper/recalculate-index-tables", { option: rebuildOption.value });
					Object.assign(index, {
						games: Number(response.data?.games) || 0,
						index: Number(response.data?.index) || 0,
						missing: Number(response.data?.missing) || 0
					});
					if (!index.missing) rebuildOption.value = "";
					notice.type = "success";
					notice.text = s.rebuilt(index.games, index.index);
				} catch (error) {
					notice.type = "error";
					notice.text = errorText(error);
				}
				busy.value = "";
			};
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$2, [
					createVNode(_sfc_main$4, {
						text: notice.text,
						type: notice.type,
						"dismiss-label": unref(s).dismiss,
						onDismiss: _cache[0] || (_cache[0] = ($event) => notice.text = "")
					}, null, 8, [
						"text",
						"type",
						"dismiss-label"
					]),
					createBaseVNode("p", _hoisted_2$2, toDisplayString(unref(s).databaseIntro), 1),
					createBaseVNode("div", _hoisted_3$2, [createBaseVNode("div", _hoisted_4$2, [createBaseVNode("h2", _hoisted_5$2, [createTextVNode(toDisplayString(unref(s).databaseUpdates) + " ", 1), createBaseVNode("span", _hoisted_6$2, toDisplayString(tasksCount.value), 1)])]), createBaseVNode("div", _hoisted_7$2, [
						"update_tasks_list" === unref(appStore).activeRequest && !tasks.value.length ? (openBlock(), createElementBlock("div", _hoisted_8$2, [_cache[5] || (_cache[5] = createBaseVNode("span", {
							class: "spinner is-active sl-tools-spinner",
							"aria-hidden": "true"
						}, null, -1)), createBaseVNode("p", null, toDisplayString(unref(s).checkingUpdates), 1)])) : unref(appStore).initialTasksLoaded && !tasks.value.length ? (openBlock(), createElementBlock("div", _hoisted_9$2, [createVNode(_sfc_main$3, {
							tone: "ok",
							icon: "ok"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(s).upToDate), 1)]),
							_: 1
						}), createBaseVNode("p", null, toDisplayString(unref(config).premium_db_version ? unref(s).noUpdatePremium(unref(config).db_version, unref(config).premium_db_version) : unref(s).noUpdate(unref(config).db_version)), 1)])) : createCommentVNode("", true),
						tasks.value.length ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
							createBaseVNode("p", _hoisted_10$2, toDisplayString(unref(s).backupFirst), 1),
							(openBlock(true), createElementBlock(Fragment, null, renderList(tasks.value, (task) => {
								return openBlock(), createElementBlock("div", {
									key: task.slug,
									class: "sl-tools-task"
								}, [createBaseVNode("div", _hoisted_11$2, [
									createBaseVNode("span", _hoisted_12$2, [createTextVNode(toDisplayString(task.title) + " ", 1), createBaseVNode("span", _hoisted_13$2, "· " + toDisplayString(unitCount(task, task.total)), 1)]),
									createBaseVNode("span", _hoisted_14$2, toDisplayString(task.description), 1),
									showIDs.value && task.subtasks?.length ? (openBlock(), createElementBlock("span", _hoisted_15$2, toDisplayString(task.subtasks.join(", ")), 1)) : createCommentVNode("", true),
									unref(appStore).activeRequest === task.slug ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("div", {
										class: "sl-tools-prog",
										role: "progressbar",
										"aria-label": task.title,
										"aria-valuemin": "0",
										"aria-valuemax": "100",
										"aria-valuenow": percent(task)
									}, [createBaseVNode("i", { style: normalizeStyle({ width: percent(task) + "%" }) }, null, 4)], 8, _hoisted_16$2), createBaseVNode("span", _hoisted_17$2, toDisplayString(unref(s).progressOf(unref(appStore).activeProgress, unitCount(task, task.total))), 1)], 64)) : createCommentVNode("", true)
								]), createBaseVNode("div", _hoisted_18$2, ["done" === task.status ? (openBlock(), createBlock(_sfc_main$3, {
									key: 0,
									tone: "ok",
									icon: "ok"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(s).done), 1)]),
									_: 1
								})) : unref(appStore).activeRequest === task.slug ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[6] || (_cache[6] = createBaseVNode("span", {
									class: "spinner is-active sl-tools-spinner",
									"aria-hidden": "true"
								}, null, -1)), createBaseVNode("button", _hoisted_19$2, toDisplayString(unref(s).running), 1)], 64)) : canRun(task) ? (openBlock(), createElementBlock("button", {
									key: 2,
									type: "button",
									class: "button button-compact button-primary",
									onClick: ($event) => startTask(task)
								}, toDisplayString(unref(s).run), 9, _hoisted_20$2)) : (openBlock(), createElementBlock(Fragment, { key: 3 }, [createBaseVNode("span", _hoisted_21$2, toDisplayString(unref(s).runsAfter), 1), createBaseVNode("button", _hoisted_22$2, toDisplayString(unref(s).run), 1)], 64))])]);
							}), 128)),
							unref(appStore).appLogs.length ? (openBlock(), createElementBlock("div", _hoisted_23$2, [createBaseVNode("div", _hoisted_24$2, toDisplayString(unref(s).log), 1), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(appStore).appLogs, (log) => {
								return openBlock(), createElementBlock("div", {
									key: log.index,
									class: "sl-tools-log__row"
								}, [
									createBaseVNode("span", null, toDisplayString(log.time), 1),
									createVNode(_sfc_main$3, { tone: logTone[log.type] ?? "" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(logLabel[log.type] ?? log.type), 1)]),
										_: 2
									}, 1032, ["tone"]),
									createBaseVNode("span", null, toDisplayString([log.title, log.text].filter(Boolean).join(": ")), 1)
								]);
							}), 128))])) : createCommentVNode("", true)
						], 64)) : createCommentVNode("", true),
						createBaseVNode("details", _hoisted_25$2, [createBaseVNode("summary", null, toDisplayString(unref(s).troubleshooting), 1), createBaseVNode("div", _hoisted_26$2, [
							createBaseVNode("p", null, toDisplayString(unref(s).troubleshootingText), 1),
							createBaseVNode("div", _hoisted_27$2, [
								createBaseVNode("label", _hoisted_28$2, toDisplayString(unref(s).perRequest), 1),
								withDirectives(createBaseVNode("select", {
									id: "sl-tools-batch",
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => pageNumber.value = $event)
								}, [(openBlock(), createElementBlock(Fragment, null, renderList([
									1,
									5,
									10,
									20,
									50
								], (size) => {
									return createBaseVNode("option", {
										key: size,
										value: size
									}, toDisplayString(size), 9, _hoisted_29$1);
								}), 64))], 512), [[
									vModelSelect,
									pageNumber.value,
									void 0,
									{ number: true }
								]]),
								createBaseVNode("span", _hoisted_30$1, toDisplayString(unref(s).perRequestHelp), 1)
							]),
							createBaseVNode("div", _hoisted_31$1, [
								createBaseVNode("button", {
									type: "button",
									class: "button-link",
									"aria-pressed": changeOrder.value ? "true" : "false",
									onClick: _cache[2] || (_cache[2] = ($event) => changeOrder.value = !changeOrder.value)
								}, toDisplayString(unref(s).anyOrder), 9, _hoisted_32$1),
								createBaseVNode("button", {
									type: "button",
									class: "button-link",
									onClick: _cache[3] || (_cache[3] = ($event) => showIDs.value = !showIDs.value)
								}, toDisplayString(showIDs.value ? unref(s).hideIds : unref(s).showIds), 1),
								createBaseVNode("button", {
									type: "button",
									class: "button-link",
									disabled: !!unref(appStore).activeRequest || !availableTaskToRun.value,
									onClick: skipSubtask
								}, toDisplayString(unref(s).skipBatch), 9, _hoisted_33$1),
								createBaseVNode("button", {
									type: "button",
									class: "button-link",
									onClick: hideMigrationNotice
								}, toDisplayString(unref(s).hideNotice), 1)
							])
						])])
					])]),
					createBaseVNode("div", null, [createBaseVNode("div", _hoisted_34$1, [createBaseVNode("div", _hoisted_35$1, [createBaseVNode("h2", _hoisted_36$1, toDisplayString(unref(s).gameIndex), 1)]), createBaseVNode("div", _hoisted_37$1, [
						createBaseVNode("p", _hoisted_38$1, toDisplayString(unref(s).gameIndexIntro), 1),
						createBaseVNode("div", _hoisted_39$1, [createBaseVNode("div", null, [createBaseVNode("span", _hoisted_40, toDisplayString(num(index.games)), 1), createBaseVNode("span", null, toDisplayString(unref(s).finishedGames), 1)]), createBaseVNode("div", null, [createBaseVNode("span", _hoisted_41, toDisplayString(num(index.index)), 1), createBaseVNode("span", null, toDisplayString(unref(s).indexRows), 1)])]),
						indexOk.value ? (openBlock(), createElementBlock("p", _hoisted_42, [createVNode(_sfc_main$3, {
							tone: "ok",
							icon: "ok"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(s).matches), 1)]),
							_: 1
						}), createTextVNode(toDisplayString(unref(s).nothingToRebuild), 1)])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("p", _hoisted_43, [createVNode(_sfc_main$3, {
							tone: "warn",
							icon: "dot"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(index.missing ? unref(s).gamesMissing(index.missing) : unref(s).extraRows(index.index - index.games)), 1)]),
							_: 1
						}), createTextVNode(" " + toDisplayString(index.missing ? unref(s).missingText : unref(s).extraRowsText), 1)]), createBaseVNode("div", _hoisted_44, [
							createBaseVNode("label", _hoisted_45, toDisplayString(unref(s).whatToRebuild), 1),
							withDirectives(createBaseVNode("select", {
								id: "sl-tools-rebuild",
								"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => rebuildOption.value = $event)
							}, [createBaseVNode("option", _hoisted_46, toDisplayString(unref(s).rebuildAll), 1), index.missing ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("option", _hoisted_47, toDisplayString(unref(s).addMissing(20)), 1), createBaseVNode("option", _hoisted_48, toDisplayString(unref(s).addMissing(50)), 1)], 64)) : createCommentVNode("", true)], 512), [[vModelSelect, rebuildOption.value]]),
							createBaseVNode("button", {
								type: "button",
								class: "button button-compact button-primary",
								disabled: !!busy.value,
								onClick: rebuildIndex
							}, toDisplayString("rebuild" === busy.value ? unref(s).rebuilding : unref(s).rebuild), 9, _hoisted_49),
							"rebuild" === busy.value ? (openBlock(), createElementBlock("span", _hoisted_50)) : createCommentVNode("", true)
						])], 64))
					])])])
				]);
			};
		}
	};
	// src/vue/admin-core/tools-health/AppToolsHealth.vue
	var _hoisted_1$1 = { class: "sl-tools" };
	var _hoisted_2$1 = { class: "postbox sl-tools-box" };
	var _hoisted_3$1 = { class: "postbox-header" };
	var _hoisted_4$1 = { class: "hndle" };
	var _hoisted_5$1 = { class: "sl-tools-count" };
	var _hoisted_6$1 = { class: "sl-tools-box__actions" };
	var _hoisted_7$1 = {
		key: 0,
		type: "button",
		class: "button button-compact",
		disabled: ""
	};
	var _hoisted_8$1 = ["disabled"];
	var _hoisted_9$1 = { class: "inside sl-tools-box__flush" };
	var _hoisted_10$1 = { class: "sl-tools-check__text" };
	var _hoisted_11$1 = { class: "sl-tools-check__name" };
	var _hoisted_12$1 = { class: "sl-tools-check__result" };
	var _hoisted_13$1 = {
		key: 0,
		class: "sl-tools-check__fixes"
	};
	var _hoisted_14$1 = ["href"];
	var _hoisted_15$1 = ["disabled", "onClick"];
	var _hoisted_16$1 = { class: "sl-tools-box__foot" };
	var _hoisted_17$1 = { class: "postbox sl-tools-box" };
	var _hoisted_18$1 = { class: "postbox-header" };
	var _hoisted_19$1 = { class: "hndle" };
	var _hoisted_20$1 = {
		key: 0,
		class: "sl-tools-count"
	};
	var _hoisted_21$1 = { class: "inside" };
	var _hoisted_22$1 = { class: "sl-tools-box__desc" };
	var _hoisted_23$1 = ["aria-label"];
	var _hoisted_24$1 = { class: "subsubsub" };
	var _hoisted_25$1 = ["aria-current"];
	var _hoisted_26$1 = { class: "count" };
	var _hoisted_27$1 = ["aria-current"];
	var _hoisted_28$1 = { class: "count" };
	var _hoisted_29 = { class: "wp-list-table widefat fixed striped sl-tools-tpl" };
	var _hoisted_30 = {
		scope: "col",
		class: "sl-tools-tpl__name"
	};
	var _hoisted_31 = { scope: "col" };
	var _hoisted_32 = { scope: "col" };
	var _hoisted_33 = { scope: "col" };
	var _hoisted_34 = {
		scope: "col",
		class: "sl-tools-tpl__status"
	};
	var _hoisted_35 = { class: "sl-tools-tpl__cell" };
	var _hoisted_36 = { class: "sl-tools-id" };
	var _hoisted_37 = {
		key: 0,
		class: "sl-tools-tpl__path"
	};
	var _hoisted_38 = { class: "sl-tools-box__foot is-plain" };
	var _hoisted_39 = {
		key: 1,
		class: "sl-tools-empty"
	};
	var _sfc_main$1 = {
		__name: "AppToolsHealth",
		setup(__props) {
			const config = window._slToolbox || {};
			const s = getToolsStrings();
			const AppAxios = axios.create({
				baseURL: config.rest_root,
				headers: { "X-WP-Nonce": config.rest_nonce }
			});
			const rows = /* @__PURE__ */ ref((config.checks || []).map((check) => ({
				slug: check.slug,
				title: check.title,
				description: check.description,
				state: "not-run",
				text: check.description,
				fixes: []
			})));
			const running = /* @__PURE__ */ ref(false);
			const hasRun = /* @__PURE__ */ ref(false);
			const fixing = /* @__PURE__ */ ref("");
			const notice = /* @__PURE__ */ reactive({
				text: "",
				type: "success"
			});
			const problems = computed(() => rows.value.filter((row) => ["problems", "error"].includes(row.state)).length);
			const allOk = computed(() => hasRun.value && !running.value && !problems.value);
			const checkedAt = /* @__PURE__ */ ref("");
			const summary = computed(() => {
				const total = rows.value.length;
				if (running.value) return s.checkingOf(rows.value.findIndex((row) => "checking" === row.state) + 1, total);
				if (!hasRun.value) return s.notRunYet;
				const line = problems.value ? s.needFix(problems.value, total) : s.allOk(total);
				return checkedAt.value ? line + " · " + s.checkedAt(checkedAt.value) : line;
			});
			const errorText = (error) => error?.response?.data?.message || error?.message || s.requestFailed;
			const applyResult = (row, result) => {
				row.state = "ok" === result?.status ? "ok" : "problems";
				row.text = result?.text || row.description;
				row.fixes = Array.isArray(result?.fixes) ? result.fixes : [];
			};
			const runChecks = async () => {
				if (running.value || fixing.value) return;
				running.value = true;
				notice.text = "";
				rows.value.forEach((row) => {
					row.state = "waiting";
					row.text = row.description;
					row.fixes = [];
				});
				for (const row of rows.value) {
					row.state = "checking";
					try {
						const response = await AppAxios.get("sports-leagues/v1/health/test/" + row.slug);
						applyResult(row, response.data);
					} catch (error) {
						row.state = "error";
						row.text = errorText(error);
					}
				}
				checkedAt.value = (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit"
				});
				running.value = false;
				hasRun.value = true;
			};
			const runFix = async (row) => {
				if (running.value || fixing.value) return;
				fixing.value = row.slug;
				notice.text = "";
				let done = 0;
				try {
					let result = {};
					do {
						result = (await AppAxios.post("sports-leagues/v1/health/fix/" + row.slug, { done })).data || {};
						done += Number(result.fixed) || 0;
					} while (Number(result.fixed) > 0 && Number(result.remaining) > 0);
					if (result.check) applyResult(row, result.check);
					notice.type = "success";
					notice.text = result.text || "";
				} catch (error) {
					notice.type = "error";
					notice.text = errorText(error);
				}
				fixing.value = "";
			};
			const badge = (row) => {
				switch (row.state) {
					case "ok": return {
						tone: "ok",
						icon: "ok",
						label: s.badgeOk
					};
					case "problems": return {
						tone: "warn",
						icon: "dot",
						label: s.badgeProblem
					};
					case "error": return {
						tone: "bad",
						icon: "dot",
						label: s.badgeError
					};
					case "checking": return {
						tone: "",
						icon: "clock",
						label: s.checking
					};
					case "waiting": return {
						tone: "",
						icon: "clock",
						label: s.badgeWaiting
					};
					default: return {
						tone: "",
						icon: "ring",
						label: s.badgeNotRun
					};
				}
			};
			const templates = config.templates || [];
			const overrides = templates.filter((tpl) => tpl.status);
			const filter = /* @__PURE__ */ ref("overridden");
			const shownTemplates = computed(() => "all" === filter.value ? templates : overrides);
			const templateBadge = (tpl) => {
				switch (tpl.status) {
					case "current": return {
						tone: "ok",
						label: s.statusCurrent
					};
					case "outdated": return {
						tone: "bad",
						label: s.statusOutdated
					};
					case "unknown": return {
						tone: "",
						label: s.statusUnknown
					};
					default: return {
						tone: "",
						label: s.statusPluginOnly
					};
				}
			};
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$1, [
					createVNode(_sfc_main$4, {
						text: notice.text,
						type: notice.type,
						"dismiss-label": unref(s).dismiss,
						onDismiss: _cache[0] || (_cache[0] = ($event) => notice.text = "")
					}, null, 8, [
						"text",
						"type",
						"dismiss-label"
					]),
					createBaseVNode("div", _hoisted_2$1, [
						createBaseVNode("div", _hoisted_3$1, [createBaseVNode("h2", _hoisted_4$1, [createTextVNode(toDisplayString(unref(s).pluginHealth) + " ", 1), createBaseVNode("span", _hoisted_5$1, toDisplayString(summary.value), 1)]), createBaseVNode("div", _hoisted_6$1, [running.value ? (openBlock(), createElementBlock("button", _hoisted_7$1, toDisplayString(unref(s).checking), 1)) : !hasRun.value ? (openBlock(), createElementBlock("button", {
							key: 1,
							type: "button",
							class: "button button-compact button-primary",
							onClick: runChecks
						}, toDisplayString(unref(s).runChecks), 1)) : (openBlock(), createElementBlock("button", {
							key: 2,
							type: "button",
							class: "button button-compact",
							disabled: !!fixing.value,
							onClick: runChecks
						}, toDisplayString(unref(s).runAgain), 9, _hoisted_8$1))])]),
						createBaseVNode("div", _hoisted_9$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
							return openBlock(), createElementBlock("div", {
								key: row.slug,
								class: normalizeClass(["sl-tools-check", {
									"is-wait": [
										"waiting",
										"checking",
										"not-run"
									].includes(row.state),
									"is-compact": allOk.value
								}])
							}, [
								createVNode(_sfc_main$3, {
									class: "sl-tools-check__badge",
									tone: badge(row).tone,
									icon: badge(row).icon
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(badge(row).label), 1)]),
									_: 2
								}, 1032, ["tone", "icon"]),
								createBaseVNode("div", _hoisted_10$1, [createBaseVNode("span", _hoisted_11$1, toDisplayString(row.title), 1), createBaseVNode("span", _hoisted_12$1, toDisplayString(row.text), 1)]),
								"problems" === row.state && row.fixes.length ? (openBlock(), createElementBlock("div", _hoisted_13$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(row.fixes, (fix) => {
									return openBlock(), createElementBlock(Fragment, { key: fix.label }, [fix.url ? (openBlock(), createElementBlock("a", {
										key: 0,
										href: fix.url,
										class: "button button-compact"
									}, toDisplayString(fix.label), 9, _hoisted_14$1)) : fix.action ? (openBlock(), createElementBlock("button", {
										key: 1,
										type: "button",
										class: "button button-compact button-primary",
										disabled: !!fixing.value || running.value,
										onClick: ($event) => runFix(row)
									}, toDisplayString(fixing.value === row.slug ? unref(s).fixing : fix.label), 9, _hoisted_15$1)) : createCommentVNode("", true)], 64);
								}), 128))])) : createCommentVNode("", true)
							], 2);
						}), 128))]),
						createBaseVNode("p", _hoisted_16$1, toDisplayString(problems.value ? unref(s).healthFootProblems : unref(s).healthFootIdle), 1)
					]),
					createBaseVNode("div", _hoisted_17$1, [createBaseVNode("div", _hoisted_18$1, [createBaseVNode("h2", _hoisted_19$1, [createTextVNode(toDisplayString(unref(s).templateOverrides) + " ", 1), unref(overrides).length ? (openBlock(), createElementBlock("span", _hoisted_20$1, toDisplayString(unref(overrides).length), 1)) : createCommentVNode("", true)])]), createBaseVNode("div", _hoisted_21$1, [unref(overrides).length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
						createBaseVNode("p", _hoisted_22$1, toDisplayString(unref(s).templatesIntro), 1),
						createBaseVNode("nav", {
							class: "sl-tools-subs",
							"aria-label": unref(s).templateFilter
						}, [createBaseVNode("ul", _hoisted_24$1, [createBaseVNode("li", null, [createBaseVNode("a", {
							href: "#",
							class: normalizeClass({ current: "overridden" === filter.value }),
							"aria-current": "overridden" === filter.value ? "page" : null,
							onClick: _cache[1] || (_cache[1] = withModifiers(($event) => filter.value = "overridden", ["prevent"]))
						}, [createTextVNode(toDisplayString(unref(s).filterOverridden) + " ", 1), createBaseVNode("span", _hoisted_26$1, "(" + toDisplayString(unref(overrides).length) + ")", 1)], 10, _hoisted_25$1), _cache[3] || (_cache[3] = createTextVNode(" | ", -1))]), createBaseVNode("li", null, [createBaseVNode("a", {
							href: "#",
							class: normalizeClass({ current: "all" === filter.value }),
							"aria-current": "all" === filter.value ? "page" : null,
							onClick: _cache[2] || (_cache[2] = withModifiers(($event) => filter.value = "all", ["prevent"]))
						}, [createTextVNode(toDisplayString(unref(s).filterAll) + " ", 1), createBaseVNode("span", _hoisted_28$1, "(" + toDisplayString(unref(templates).length) + ")", 1)], 10, _hoisted_27$1)])])], 8, _hoisted_23$1),
						createBaseVNode("table", _hoisted_29, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
							createBaseVNode("th", _hoisted_30, toDisplayString(unref(s).colTemplate), 1),
							createBaseVNode("th", _hoisted_31, toDisplayString(unref(s).colPlugin), 1),
							createBaseVNode("th", _hoisted_32, toDisplayString(unref(s).colYours), 1),
							createBaseVNode("th", _hoisted_33, toDisplayString(unref(s).colWhere), 1),
							createBaseVNode("th", _hoisted_34, toDisplayString(unref(s).colStatus), 1)
						])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(shownTemplates.value, (tpl) => {
							return openBlock(), createElementBlock("tr", { key: tpl.path }, [
								createBaseVNode("td", null, [createBaseVNode("div", _hoisted_35, [createBaseVNode("code", _hoisted_36, toDisplayString(tpl.path), 1), tpl.file ? (openBlock(), createElementBlock("span", _hoisted_37, toDisplayString(tpl.file), 1)) : createCommentVNode("", true)])]),
								createBaseVNode("td", { class: normalizeClass({ "sl-tools-muted": !tpl.plugin }) }, toDisplayString(tpl.plugin || unref(s).noVersionLine), 3),
								createBaseVNode("td", { class: normalizeClass({ "sl-tools-muted": tpl.status && !tpl.yours }) }, toDisplayString(tpl.status ? tpl.yours || unref(s).noVersionLine : "—"), 3),
								createBaseVNode("td", null, toDisplayString(tpl.where || "—"), 1),
								createBaseVNode("td", null, [createVNode(_sfc_main$3, { tone: templateBadge(tpl).tone }, {
									default: withCtx(() => [createTextVNode(toDisplayString(templateBadge(tpl).label), 1)]),
									_: 2
								}, 1032, ["tone"])])
							]);
						}), 128))])]),
						createBaseVNode("p", _hoisted_38, toDisplayString(unref(s).templatesFoot), 1)
					], 64)) : (openBlock(), createElementBlock("p", _hoisted_39, [_cache[4] || (_cache[4] = createBaseVNode("span", {
						class: "dashicons dashicons-yes",
						"aria-hidden": "true"
					}, null, -1)), createTextVNode(toDisplayString(unref(s).noOverridesLine), 1)]))])])
				]);
			};
		}
	};
	// src/vue/admin-core/tools-cache/AppToolsCache.vue
	var _hoisted_1 = { class: "sl-tools" };
	var _hoisted_2 = { class: "sl-tools__intro" };
	var _hoisted_3 = { class: "postbox sl-tools-box" };
	var _hoisted_4 = { class: "postbox-header" };
	var _hoisted_5 = { class: "hndle" };
	var _hoisted_6 = { class: "sl-tools-box__actions" };
	var _hoisted_7 = {
		key: 0,
		class: "spinner is-active sl-tools-spinner",
		"aria-hidden": "true"
	};
	var _hoisted_8 = ["disabled"];
	var _hoisted_9 = { class: "inside" };
	var _hoisted_10 = { class: "sl-tools-cache__sw" };
	var _hoisted_11 = ["aria-checked", "disabled"];
	var _hoisted_12 = { class: "sl-tools-cache__hint" };
	var _hoisted_13 = {
		key: 0,
		class: "sl-tools-cache__hint is-warn"
	};
	var _hoisted_14 = { class: "sl-tools-cache__kv" };
	var _hoisted_15 = { class: "sl-tools-muted" };
	var _hoisted_16 = { class: "postbox sl-tools-box" };
	var _hoisted_17 = { class: "postbox-header" };
	var _hoisted_18 = { class: "hndle" };
	var _hoisted_19 = {
		key: 0,
		class: "sl-tools-count"
	};
	var _hoisted_20 = {
		key: 0,
		class: "sl-tools-box__desc"
	};
	var _hoisted_21 = {
		key: 1,
		class: "widefat striped sl-tools-cache__tbl"
	};
	var _hoisted_22 = {
		scope: "col",
		class: "sl-tools-cache__grp"
	};
	var _hoisted_23 = {
		scope: "col",
		class: "sl-tools-cache__n"
	};
	var _hoisted_24 = { scope: "col" };
	var _hoisted_25 = { scope: "col" };
	var _hoisted_26 = {
		key: 0,
		class: "sl-tools-cache__lbl"
	};
	var _hoisted_27 = { class: "sl-tools-cache__n" };
	var _hoisted_28 = {
		key: 0,
		class: "sl-tools-box__foot"
	};
	var FILTER = "sports-leagues/cache/active";
	var _sfc_main = {
		__name: "AppToolsCache",
		setup(__props) {
			/**
			* Tools › Cache (0.15.0 5c.1, owner: "like FL has"): the Plugin cache switch (moved from Settings ›
			* Advanced, saved on click through the Settings route), Clear, where the cache is stored, and what it
			* holds by cache key group (`Sports_Leagues_Cache::get_status()`).
			*/
			const config = window._slToolbox || {};
			const s = getToolsStrings();
			const CLEARED = {
				game: s.clearedGame,
				player: s.clearedPlayer,
				official: s.clearedOfficial,
				staff: s.clearedStaff
			};
			const AppAxios = axios.create({
				baseURL: config.rest_root,
				headers: { "X-WP-Nonce": config.rest_nonce }
			});
			const status = /* @__PURE__ */ reactive(Object.assign({
				active: true,
				setting: true,
				storage: "database",
				rows: []
			}, config.cache || {}));
			const setting = /* @__PURE__ */ ref(!!status.setting);
			const busy = /* @__PURE__ */ ref("");
			const notice = /* @__PURE__ */ reactive({
				text: "",
				type: "success"
			});
			const rows = computed(() => status.rows.filter((row) => row.items > 0));
			const total = computed(() => rows.value.reduce((sum, row) => sum + row.items, 0));
			/**
			* @param {number} seconds Expiration.
			* @return {string} "1 hour", "1 day", "1 week".
			*/
			function keptFor(seconds) {
				if (seconds >= 604800 && 0 === seconds % 604800) return s.weeks(seconds / 604800);
				if (seconds >= 86400 && 0 === seconds % 86400) return s.days(seconds / 86400);
				return s.hours(Math.max(1, Math.round(seconds / 3600)));
			}
			const errorText = (error) => error?.response?.data?.message || error?.message || s.requestFailed;
			async function toggle() {
				if (busy.value) return;
				const next = !setting.value;
				busy.value = "toggle";
				notice.text = "";
				try {
					const response = await AppAxios.post("sports-leagues/v1/settings", { values: { cache_active: next ? "yes" : "no" } });
					setting.value = "no" !== response.data?.values?.cache_active;
					if (status.setting === status.active) status.active = setting.value;
					status.setting = setting.value;
					notice.type = "success";
					notice.text = s.cacheSaved;
				} catch (error) {
					notice.type = "error";
					notice.text = errorText(error);
				}
				busy.value = "";
			}
			async function clearCache() {
				if (busy.value) return;
				busy.value = "clear";
				notice.text = "";
				try {
					await AppAxios.post("sports-leagues/helper/flush-plugin-cache");
					status.rows = status.rows.map((row) => Object.assign({}, row, { items: 0 }));
					notice.type = "success";
					notice.text = s.cacheCleared;
				} catch (error) {
					notice.type = "error";
					notice.text = errorText(error);
				}
				busy.value = "";
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1, [
					createVNode(_sfc_main$4, {
						text: notice.text,
						type: notice.type,
						"dismiss-label": unref(s).dismiss,
						onDismiss: _cache[0] || (_cache[0] = ($event) => notice.text = "")
					}, null, 8, [
						"text",
						"type",
						"dismiss-label"
					]),
					createBaseVNode("p", _hoisted_2, toDisplayString(unref(s).cacheIntro), 1),
					createBaseVNode("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [createBaseVNode("h2", _hoisted_5, toDisplayString(unref(s).pluginCache), 1), createBaseVNode("div", _hoisted_6, ["clear" === busy.value ? (openBlock(), createElementBlock("span", _hoisted_7)) : createCommentVNode("", true), createBaseVNode("button", {
						type: "button",
						class: "button button-compact button-primary",
						disabled: !!busy.value,
						onClick: clearCache
					}, toDisplayString("clear" === busy.value ? unref(s).clearing : unref(s).clearCache), 9, _hoisted_8)])]), createBaseVNode("div", _hoisted_9, [createBaseVNode("div", _hoisted_10, [
						createBaseVNode("button", {
							type: "button",
							class: "sl-te-toggle",
							role: "switch",
							"aria-checked": setting.value ? "true" : "false",
							disabled: !!busy.value,
							onClick: toggle
						}, [_cache[1] || (_cache[1] = createBaseVNode("i", { "aria-hidden": "true" }, null, -1)), createTextVNode(toDisplayString(unref(s).cacheSwitch), 1)], 8, _hoisted_11),
						createBaseVNode("p", _hoisted_12, toDisplayString(unref(s).cacheSwitchHint), 1),
						setting.value !== status.active ? (openBlock(), createElementBlock("p", _hoisted_13, toDisplayString(status.active ? unref(s).cacheForcedOn(FILTER) : unref(s).cacheForcedOff(FILTER)), 1)) : createCommentVNode("", true)
					]), createBaseVNode("dl", _hoisted_14, [
						createBaseVNode("dt", null, toDisplayString(unref(s).status), 1),
						createBaseVNode("dd", null, [createVNode(_sfc_main$3, {
							tone: status.active ? "ok" : "warn",
							icon: status.active ? "ok" : "dot"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(status.active ? unref(s).on : unref(s).off), 1)]),
							_: 1
						}, 8, ["tone", "icon"])]),
						createBaseVNode("dt", null, toDisplayString(unref(s).storedIn), 1),
						createBaseVNode("dd", null, [createBaseVNode("b", null, toDisplayString("object" === status.storage ? unref(s).storageObject : unref(s).storageDatabase), 1), createBaseVNode("span", _hoisted_15, toDisplayString("object" === status.storage ? unref(s).storageObjectHint : unref(s).storageDatabaseHint), 1)])
					])])]),
					createBaseVNode("div", _hoisted_16, [
						createBaseVNode("div", _hoisted_17, [createBaseVNode("h2", _hoisted_18, [createTextVNode(toDisplayString(unref(s).cachedItems) + " ", 1), total.value ? (openBlock(), createElementBlock("span", _hoisted_19, toDisplayString(total.value.toLocaleString()), 1)) : createCommentVNode("", true)])]),
						createBaseVNode("div", { class: normalizeClass(["inside", { "sl-tools-box__flush": rows.value.length }]) }, [!rows.value.length ? (openBlock(), createElementBlock("p", _hoisted_20, toDisplayString(unref(s).cachedEmpty), 1)) : (openBlock(), createElementBlock("table", _hoisted_21, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
							createBaseVNode("th", _hoisted_22, toDisplayString(unref(s).colGroup), 1),
							createBaseVNode("th", _hoisted_23, toDisplayString(unref(s).colItems), 1),
							createBaseVNode("th", _hoisted_24, toDisplayString(unref(s).colKeptFor), 1),
							createBaseVNode("th", _hoisted_25, toDisplayString(unref(s).colClearedOn), 1)
						])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
							return openBlock(), createElementBlock("tr", { key: row.group }, [
								createBaseVNode("td", null, [row.label ? (openBlock(), createElementBlock("span", _hoisted_26, toDisplayString(row.label), 1)) : createCommentVNode("", true), createBaseVNode("code", null, toDisplayString(row.group), 1)]),
								createBaseVNode("td", _hoisted_27, toDisplayString(row.items.toLocaleString()), 1),
								createBaseVNode("td", null, toDisplayString(keptFor(row.expires)), 1),
								createBaseVNode("td", null, toDisplayString(CLEARED[row.type]), 1)
							]);
						}), 128))])]))], 2),
						rows.value.length ? (openBlock(), createElementBlock("p", _hoisted_28, toDisplayString(unref(s).cachedFoot), 1)) : createCommentVNode("", true)
					])
				]);
			};
		}
	};
	// node_modules/vue-draggable-plus/dist/vue-draggable-plus.js
	var an = Object.defineProperty;
	var Pe = Object.getOwnPropertySymbols;
	var yt = Object.prototype.hasOwnProperty;
	var wt = Object.prototype.propertyIsEnumerable;
	var bt = (t, e, n) => e in t ? an(t, e, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : t[e] = n;
	var fe = (t, e) => {
		for (var n in e || (e = {})) yt.call(e, n) && bt(t, n, e[n]);
		if (Pe) for (var n of Pe(e)) wt.call(e, n) && bt(t, n, e[n]);
		return t;
	};
	var $e = (t, e) => {
		var n = {};
		for (var o in t) yt.call(t, o) && e.indexOf(o) < 0 && (n[o] = t[o]);
		if (t != null && Pe) for (var o of Pe(t)) e.indexOf(o) < 0 && wt.call(t, o) && (n[o] = t[o]);
		return n;
	};
	var Ht = "[vue-draggable-plus]: ";
	function mn(t) {
		console.warn(Ht + t);
	}
	function vn(t) {
		console.error(Ht + t);
	}
	function St(t, e, n) {
		return n >= 0 && n < t.length && t.splice(n, 0, t.splice(e, 1)[0]), t;
	}
	function bn(t) {
		return t.replace(/-(\w)/g, (e, n) => n ? n.toUpperCase() : "");
	}
	function yn(t) {
		return Object.keys(t).reduce((e, n) => (typeof t[n] != "undefined" && (e[bn(n)] = t[n]), e), {});
	}
	function Dt(t, e) {
		return Array.isArray(t) && t.splice(e, 1), t;
	}
	function _t(t, e, n) {
		return Array.isArray(t) && t.splice(e, 0, n), t;
	}
	function wn(t) {
		return typeof t == "undefined";
	}
	function En(t) {
		return typeof t == "string";
	}
	function Tt(t, e, n) {
		const o = t.children[n];
		t.insertBefore(e, o);
	}
	function Ke(t) {
		t.parentNode && t.parentNode.removeChild(t);
	}
	function Sn(t, e = document) {
		var o;
		let n = null;
		return typeof (e == null ? void 0 : e.querySelector) == "function" ? n = (o = e == null ? void 0 : e.querySelector) == null ? void 0 : o.call(e, t) : n = document.querySelector(t), n || mn(`Element not found: ${t}`), n;
	}
	function Dn(t, e, n = null) {
		return function(...o) {
			return t.apply(n, o), e.apply(n, o);
		};
	}
	function _n(t, e) {
		const n = fe({}, t);
		return Object.keys(e).forEach((o) => {
			n[o] ? n[o] = Dn(t[o], e[o]) : n[o] = e[o];
		}), n;
	}
	function Tn(t) {
		return t instanceof HTMLElement;
	}
	function Ct(t, e) {
		Object.keys(t).forEach((n) => {
			e(n, t[n]);
		});
	}
	function Cn(t) {
		return t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && (t.charCodeAt(2) > 122 || t.charCodeAt(2) < 97);
	}
	var On = Object.assign;
	/**!
	* Sortable 1.15.2
	* @author	RubaXa   <trash@rubaxa.org>
	* @author	owenm    <owen23355@gmail.com>
	* @license MIT
	*/
	function Ot(t, e) {
		var n = Object.keys(t);
		if (Object.getOwnPropertySymbols) {
			var o = Object.getOwnPropertySymbols(t);
			e && (o = o.filter(function(r) {
				return Object.getOwnPropertyDescriptor(t, r).enumerable;
			})), n.push.apply(n, o);
		}
		return n;
	}
	function ne(t) {
		for (var e = 1; e < arguments.length; e++) {
			var n = arguments[e] != null ? arguments[e] : {};
			e % 2 ? Ot(Object(n), !0).forEach(function(o) {
				In(t, o, n[o]);
			}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ot(Object(n)).forEach(function(o) {
				Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
			});
		}
		return t;
	}
	function Ye(t) {
		"@babel/helpers - typeof";
		return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Ye = function(e) {
			return typeof e;
		} : Ye = function(e) {
			return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
		}, Ye(t);
	}
	function In(t, e, n) {
		return e in t ? Object.defineProperty(t, e, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : t[e] = n, t;
	}
	function ie() {
		return ie = Object.assign || function(t) {
			for (var e = 1; e < arguments.length; e++) {
				var n = arguments[e];
				for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (t[o] = n[o]);
			}
			return t;
		}, ie.apply(this, arguments);
	}
	function An(t, e) {
		if (t == null) return {};
		var n = {}, o = Object.keys(t), r, i = 0;
		for (; i < o.length; i++) r = o[i], !(e.indexOf(r) >= 0) && (n[r] = t[r]);
		return n;
	}
	function xn(t, e) {
		if (t == null) return {};
		var n = An(t, e), o, r;
		if (Object.getOwnPropertySymbols) {
			var i = Object.getOwnPropertySymbols(t);
			for (r = 0; r < i.length; r++) o = i[r], !(e.indexOf(o) >= 0) && Object.prototype.propertyIsEnumerable.call(t, o) && (n[o] = t[o]);
		}
		return n;
	}
	var Nn = "1.15.2";
	function re(t) {
		if (typeof window != "undefined" && window.navigator) return !!/* @__PURE__ */ navigator.userAgent.match(t);
	}
	var ae = re(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i);
	var xe = re(/Edge/i);
	var It = re(/firefox/i);
	var Te = re(/safari/i) && !re(/chrome/i) && !re(/android/i);
	var Lt = re(/iP(ad|od|hone)/i);
	var Wt = re(/chrome/i) && re(/android/i);
	var Gt = {
		capture: !1,
		passive: !1
	};
	function S(t, e, n) {
		t.addEventListener(e, n, !ae && Gt);
	}
	function E(t, e, n) {
		t.removeEventListener(e, n, !ae && Gt);
	}
	function We(t, e) {
		if (e) {
			if (e[0] === ">" && (e = e.substring(1)), t) try {
				if (t.matches) return t.matches(e);
				if (t.msMatchesSelector) return t.msMatchesSelector(e);
				if (t.webkitMatchesSelector) return t.webkitMatchesSelector(e);
			} catch (n) {
				return !1;
			}
			return !1;
		}
	}
	function Pn(t) {
		return t.host && t !== document && t.host.nodeType ? t.host : t.parentNode;
	}
	function Q(t, e, n, o) {
		if (t) {
			n = n || document;
			do {
				if (e != null && (e[0] === ">" ? t.parentNode === n && We(t, e) : We(t, e)) || o && t === n) return t;
				if (t === n) break;
			} while (t = Pn(t));
		}
		return null;
	}
	var At = /\s+/g;
	function V(t, e, n) {
		if (t && e) if (t.classList) t.classList[n ? "add" : "remove"](e);
		else t.className = ((" " + t.className + " ").replace(At, " ").replace(" " + e + " ", " ") + (n ? " " + e : "")).replace(At, " ");
	}
	function h(t, e, n) {
		var o = t && t.style;
		if (o) {
			if (n === void 0) return document.defaultView && document.defaultView.getComputedStyle ? n = document.defaultView.getComputedStyle(t, "") : t.currentStyle && (n = t.currentStyle), e === void 0 ? n : n[e];
			!(e in o) && e.indexOf("webkit") === -1 && (e = "-webkit-" + e), o[e] = n + (typeof n == "string" ? "" : "px");
		}
	}
	function ye(t, e) {
		var n = "";
		if (typeof t == "string") n = t;
		else do {
			var o = h(t, "transform");
			o && o !== "none" && (n = o + " " + n);
		} while (!e && (t = t.parentNode));
		var r = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
		return r && new r(n);
	}
	function jt(t, e, n) {
		if (t) {
			var o = t.getElementsByTagName(e), r = 0, i = o.length;
			if (n) for (; r < i; r++) n(o[r], r);
			return o;
		}
		return [];
	}
	function te() {
		return document.scrollingElement || document.documentElement;
	}
	function P(t, e, n, o, r) {
		if (!(!t.getBoundingClientRect && t !== window)) {
			var i, a, l, s, u, d, f;
			if (t !== window && t.parentNode && t !== te() ? (i = t.getBoundingClientRect(), a = i.top, l = i.left, s = i.bottom, u = i.right, d = i.height, f = i.width) : (a = 0, l = 0, s = window.innerHeight, u = window.innerWidth, d = window.innerHeight, f = window.innerWidth), (e || n) && t !== window && (r = r || t.parentNode, !ae)) do
				if (r && r.getBoundingClientRect && (h(r, "transform") !== "none" || n && h(r, "position") !== "static")) {
					var m = r.getBoundingClientRect();
					a -= m.top + parseInt(h(r, "border-top-width")), l -= m.left + parseInt(h(r, "border-left-width")), s = a + i.height, u = l + i.width;
					break;
				}
			while (r = r.parentNode);
			if (o && t !== window) {
				var y = ye(r || t), b = y && y.a, w = y && y.d;
				y && (a /= w, l /= b, f /= b, d /= w, s = a + d, u = l + f);
			}
			return {
				top: a,
				left: l,
				bottom: s,
				right: u,
				width: f,
				height: d
			};
		}
	}
	function xt(t, e, n) {
		for (var o = ce(t, !0), r = P(t)[e]; o;) {
			var i = P(o)[n], a = void 0;
			if (a = r >= i, !a) return o;
			if (o === te()) break;
			o = ce(o, !1);
		}
		return !1;
	}
	function we(t, e, n, o) {
		for (var r = 0, i = 0, a = t.children; i < a.length;) {
			if (a[i].style.display !== "none" && a[i] !== p.ghost && (o || a[i] !== p.dragged) && Q(a[i], n.draggable, t, !1)) {
				if (r === e) return a[i];
				r++;
			}
			i++;
		}
		return null;
	}
	function ht(t, e) {
		for (var n = t.lastElementChild; n && (n === p.ghost || h(n, "display") === "none" || e && !We(n, e));) n = n.previousElementSibling;
		return n || null;
	}
	function J(t, e) {
		var n = 0;
		if (!t || !t.parentNode) return -1;
		for (; t = t.previousElementSibling;) t.nodeName.toUpperCase() !== "TEMPLATE" && t !== p.clone && (!e || We(t, e)) && n++;
		return n;
	}
	function Nt(t) {
		var e = 0, n = 0, o = te();
		if (t) do {
			var r = ye(t), i = r.a, a = r.d;
			e += t.scrollLeft * i, n += t.scrollTop * a;
		} while (t !== o && (t = t.parentNode));
		return [e, n];
	}
	function Mn(t, e) {
		for (var n in t) if (t.hasOwnProperty(n)) {
			for (var o in e) if (e.hasOwnProperty(o) && e[o] === t[n][o]) return Number(n);
		}
		return -1;
	}
	function ce(t, e) {
		if (!t || !t.getBoundingClientRect) return te();
		var n = t, o = !1;
		do
			if (n.clientWidth < n.scrollWidth || n.clientHeight < n.scrollHeight) {
				var r = h(n);
				if (n.clientWidth < n.scrollWidth && (r.overflowX == "auto" || r.overflowX == "scroll") || n.clientHeight < n.scrollHeight && (r.overflowY == "auto" || r.overflowY == "scroll")) {
					if (!n.getBoundingClientRect || n === document.body) return te();
					if (o || e) return n;
					o = !0;
				}
			}
		while (n = n.parentNode);
		return te();
	}
	function Fn(t, e) {
		if (t && e) for (var n in e) e.hasOwnProperty(n) && (t[n] = e[n]);
		return t;
	}
	function Je(t, e) {
		return Math.round(t.top) === Math.round(e.top) && Math.round(t.left) === Math.round(e.left) && Math.round(t.height) === Math.round(e.height) && Math.round(t.width) === Math.round(e.width);
	}
	var Ce;
	function zt(t, e) {
		return function() {
			if (!Ce) {
				var n = arguments, o = this;
				n.length === 1 ? t.call(o, n[0]) : t.apply(o, n), Ce = setTimeout(function() {
					Ce = void 0;
				}, e);
			}
		};
	}
	function Rn() {
		clearTimeout(Ce), Ce = void 0;
	}
	function Ut(t, e, n) {
		t.scrollLeft += e, t.scrollTop += n;
	}
	function Vt(t) {
		var e = window.Polymer, n = window.jQuery || window.Zepto;
		return e && e.dom ? e.dom(t).cloneNode(!0) : n ? n(t).clone(!0)[0] : t.cloneNode(!0);
	}
	function $t(t, e, n) {
		var o = {};
		return Array.from(t.children).forEach(function(r) {
			var i, a, l, s;
			if (!(!Q(r, e.draggable, t, !1) || r.animated || r === n)) {
				var u = P(r);
				o.left = Math.min((i = o.left) !== null && i !== void 0 ? i : 1 / 0, u.left), o.top = Math.min((a = o.top) !== null && a !== void 0 ? a : 1 / 0, u.top), o.right = Math.max((l = o.right) !== null && l !== void 0 ? l : -1 / 0, u.right), o.bottom = Math.max((s = o.bottom) !== null && s !== void 0 ? s : -1 / 0, u.bottom);
			}
		}), o.width = o.right - o.left, o.height = o.bottom - o.top, o.x = o.left, o.y = o.top, o;
	}
	var q = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
	function Xn() {
		var t = [], e;
		return {
			captureAnimationState: function() {
				if (t = [], !!this.options.animation) [].slice.call(this.el.children).forEach(function(r) {
					if (!(h(r, "display") === "none" || r === p.ghost)) {
						t.push({
							target: r,
							rect: P(r)
						});
						var i = ne({}, t[t.length - 1].rect);
						if (r.thisAnimationDuration) {
							var a = ye(r, !0);
							a && (i.top -= a.f, i.left -= a.e);
						}
						r.fromRect = i;
					}
				});
			},
			addAnimationState: function(o) {
				t.push(o);
			},
			removeAnimationState: function(o) {
				t.splice(Mn(t, { target: o }), 1);
			},
			animateAll: function(o) {
				var r = this;
				if (!this.options.animation) {
					clearTimeout(e), typeof o == "function" && o();
					return;
				}
				var i = !1, a = 0;
				t.forEach(function(l) {
					var s = 0, u = l.target, d = u.fromRect, f = P(u), m = u.prevFromRect, y = u.prevToRect, b = l.rect, w = ye(u, !0);
					w && (f.top -= w.f, f.left -= w.e), u.toRect = f, u.thisAnimationDuration && Je(m, f) && !Je(d, f) && (b.top - f.top) / (b.left - f.left) === (d.top - f.top) / (d.left - f.left) && (s = Bn(b, m, y, r.options)), Je(f, d) || (u.prevFromRect = d, u.prevToRect = f, s || (s = r.options.animation), r.animate(u, b, f, s)), s && (i = !0, a = Math.max(a, s), clearTimeout(u.animationResetTimer), u.animationResetTimer = setTimeout(function() {
						u.animationTime = 0, u.prevFromRect = null, u.fromRect = null, u.prevToRect = null, u.thisAnimationDuration = null;
					}, s), u.thisAnimationDuration = s);
				}), clearTimeout(e), i ? e = setTimeout(function() {
					typeof o == "function" && o();
				}, a) : typeof o == "function" && o(), t = [];
			},
			animate: function(o, r, i, a) {
				if (a) {
					h(o, "transition", ""), h(o, "transform", "");
					var l = ye(this.el), s = l && l.a, u = l && l.d, d = (r.left - i.left) / (s || 1), f = (r.top - i.top) / (u || 1);
					o.animatingX = !!d, o.animatingY = !!f, h(o, "transform", "translate3d(" + d + "px," + f + "px,0)"), this.forRepaintDummy = Yn(o), h(o, "transition", "transform " + a + "ms" + (this.options.easing ? " " + this.options.easing : "")), h(o, "transform", "translate3d(0,0,0)"), typeof o.animated == "number" && clearTimeout(o.animated), o.animated = setTimeout(function() {
						h(o, "transition", ""), h(o, "transform", ""), o.animated = !1, o.animatingX = !1, o.animatingY = !1;
					}, a);
				}
			}
		};
	}
	function Yn(t) {
		return t.offsetWidth;
	}
	function Bn(t, e, n, o) {
		return Math.sqrt(Math.pow(e.top - t.top, 2) + Math.pow(e.left - t.left, 2)) / Math.sqrt(Math.pow(e.top - n.top, 2) + Math.pow(e.left - n.left, 2)) * o.animation;
	}
	var ge = [];
	var Ze = { initializeByDefault: !0 };
	var Ne = {
		mount: function(e) {
			for (var n in Ze) Ze.hasOwnProperty(n) && !(n in e) && (e[n] = Ze[n]);
			ge.forEach(function(o) {
				if (o.pluginName === e.pluginName) throw "Sortable: Cannot mount plugin ".concat(e.pluginName, " more than once");
			}), ge.push(e);
		},
		pluginEvent: function(e, n, o) {
			var r = this;
			this.eventCanceled = !1, o.cancel = function() {
				r.eventCanceled = !0;
			};
			var i = e + "Global";
			ge.forEach(function(a) {
				n[a.pluginName] && (n[a.pluginName][i] && n[a.pluginName][i](ne({ sortable: n }, o)), n.options[a.pluginName] && n[a.pluginName][e] && n[a.pluginName][e](ne({ sortable: n }, o)));
			});
		},
		initializePlugins: function(e, n, o, r) {
			ge.forEach(function(l) {
				var s = l.pluginName;
				if (!(!e.options[s] && !l.initializeByDefault)) {
					var u = new l(e, n, e.options);
					u.sortable = e, u.options = e.options, e[s] = u, ie(o, u.defaults);
				}
			});
			for (var i in e.options) if (e.options.hasOwnProperty(i)) {
				var a = this.modifyOption(e, i, e.options[i]);
				typeof a != "undefined" && (e.options[i] = a);
			}
		},
		getEventProperties: function(e, n) {
			var o = {};
			return ge.forEach(function(r) {
				typeof r.eventProperties == "function" && ie(o, r.eventProperties.call(n[r.pluginName], e));
			}), o;
		},
		modifyOption: function(e, n, o) {
			var r;
			return ge.forEach(function(i) {
				e[i.pluginName] && i.optionListeners && typeof i.optionListeners[n] == "function" && (r = i.optionListeners[n].call(e[i.pluginName], o));
			}), r;
		}
	};
	function kn(t) {
		var e = t.sortable, n = t.rootEl, o = t.name, r = t.targetEl, i = t.cloneEl, a = t.toEl, l = t.fromEl, s = t.oldIndex, u = t.newIndex, d = t.oldDraggableIndex, f = t.newDraggableIndex, m = t.originalEvent, y = t.putSortable, b = t.extraEventProperties;
		if (e = e || n && n[q], !!e) {
			var w, L = e.options, G = "on" + o.charAt(0).toUpperCase() + o.substr(1);
			window.CustomEvent && !ae && !xe ? w = new CustomEvent(o, {
				bubbles: !0,
				cancelable: !0
			}) : (w = document.createEvent("Event"), w.initEvent(o, !0, !0)), w.to = a || n, w.from = l || n, w.item = r || n, w.clone = i, w.oldIndex = s, w.newIndex = u, w.oldDraggableIndex = d, w.newDraggableIndex = f, w.originalEvent = m, w.pullMode = y ? y.lastPutMode : void 0;
			var R = ne(ne({}, b), Ne.getEventProperties(o, e));
			for (var j in R) w[j] = R[j];
			n && n.dispatchEvent(w), L[G] && L[G].call(e, w);
		}
	}
	var Hn = ["evt"];
	var z = function(e, n) {
		var o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = o.evt, i = xn(o, Hn);
		Ne.pluginEvent.bind(p)(e, n, ne({
			dragEl: c,
			parentEl: O,
			ghostEl: g,
			rootEl: T,
			nextEl: pe,
			lastDownEl: Be,
			cloneEl: C,
			cloneHidden: ue,
			dragStarted: Se,
			putSortable: Y,
			activeSortable: p.active,
			originalEvent: r,
			oldIndex: be,
			oldDraggableIndex: Oe,
			newIndex: $,
			newDraggableIndex: se,
			hideGhostForTarget: Zt,
			unhideGhostForTarget: Qt,
			cloneNowHidden: function() {
				ue = !0;
			},
			cloneNowShown: function() {
				ue = !1;
			},
			dispatchSortableEvent: function(l) {
				W({
					sortable: n,
					name: l,
					originalEvent: r
				});
			}
		}, i));
	};
	function W(t) {
		kn(ne({
			putSortable: Y,
			cloneEl: C,
			targetEl: c,
			rootEl: T,
			oldIndex: be,
			oldDraggableIndex: Oe,
			newIndex: $,
			newDraggableIndex: se
		}, t));
	}
	var c;
	var O;
	var g;
	var T;
	var pe;
	var Be;
	var C;
	var ue;
	var be;
	var $;
	var Oe;
	var se;
	var Me;
	var Y;
	var ve = !1;
	var Ge = !1;
	var je = [];
	var de;
	var Z;
	var Qe;
	var et;
	var Pt;
	var Mt;
	var Se;
	var me;
	var Ie;
	var Ae = !1;
	var Fe = !1;
	var ke;
	var H;
	var tt = [];
	var lt = !1;
	var ze = [];
	var Ve = typeof document != "undefined";
	var Re = Lt;
	var Ft = xe || ae ? "cssFloat" : "float";
	var Ln = Ve && !Wt && !Lt && "draggable" in document.createElement("div");
	var qt = function() {
		if (Ve) {
			if (ae) return !1;
			var t = document.createElement("x");
			return t.style.cssText = "pointer-events:auto", t.style.pointerEvents === "auto";
		}
	}();
	var Kt = function(e, n) {
		var o = h(e), r = parseInt(o.width) - parseInt(o.paddingLeft) - parseInt(o.paddingRight) - parseInt(o.borderLeftWidth) - parseInt(o.borderRightWidth), i = we(e, 0, n), a = we(e, 1, n), l = i && h(i), s = a && h(a), u = l && parseInt(l.marginLeft) + parseInt(l.marginRight) + P(i).width, d = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + P(a).width;
		if (o.display === "flex") return o.flexDirection === "column" || o.flexDirection === "column-reverse" ? "vertical" : "horizontal";
		if (o.display === "grid") return o.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
		if (i && l.float && l.float !== "none") {
			var f = l.float === "left" ? "left" : "right";
			return a && (s.clear === "both" || s.clear === f) ? "vertical" : "horizontal";
		}
		return i && (l.display === "block" || l.display === "flex" || l.display === "table" || l.display === "grid" || u >= r && o[Ft] === "none" || a && o[Ft] === "none" && u + d > r) ? "vertical" : "horizontal";
	};
	var Wn = function(e, n, o) {
		var r = o ? e.left : e.top, i = o ? e.right : e.bottom, a = o ? e.width : e.height, l = o ? n.left : n.top, s = o ? n.right : n.bottom, u = o ? n.width : n.height;
		return r === l || i === s || r + a / 2 === l + u / 2;
	};
	var Gn = function(e, n) {
		var o;
		return je.some(function(r) {
			var i = r[q].options.emptyInsertThreshold;
			if (!(!i || ht(r))) {
				var a = P(r), l = e >= a.left - i && e <= a.right + i, s = n >= a.top - i && n <= a.bottom + i;
				if (l && s) return o = r;
			}
		}), o;
	};
	var Jt = function(e) {
		function n(i, a) {
			return function(l, s, u, d) {
				var f = l.options.group.name && s.options.group.name && l.options.group.name === s.options.group.name;
				if (i == null && (a || f)) return !0;
				if (i == null || i === !1) return !1;
				if (a && i === "clone") return i;
				if (typeof i == "function") return n(i(l, s, u, d), a)(l, s, u, d);
				var m = (a ? l : s).options.group.name;
				return i === !0 || typeof i == "string" && i === m || i.join && i.indexOf(m) > -1;
			};
		}
		var o = {}, r = e.group;
		(!r || Ye(r) != "object") && (r = { name: r }), o.name = r.name, o.checkPull = n(r.pull, !0), o.checkPut = n(r.put), o.revertClone = r.revertClone, e.group = o;
	};
	var Zt = function() {
		!qt && g && h(g, "display", "none");
	};
	var Qt = function() {
		!qt && g && h(g, "display", "");
	};
	Ve && !Wt && document.addEventListener("click", function(t) {
		if (Ge) return t.preventDefault(), t.stopPropagation && t.stopPropagation(), t.stopImmediatePropagation && t.stopImmediatePropagation(), Ge = !1, !1;
	}, !0);
	var he = function(e) {
		if (c) {
			e = e.touches ? e.touches[0] : e;
			var n = Gn(e.clientX, e.clientY);
			if (n) {
				var o = {};
				for (var r in e) e.hasOwnProperty(r) && (o[r] = e[r]);
				o.target = o.rootEl = n, o.preventDefault = void 0, o.stopPropagation = void 0, n[q]._onDragOver(o);
			}
		}
	};
	var jn = function(e) {
		c && c.parentNode[q]._isOutsideThisEl(e.target);
	};
	function p(t, e) {
		if (!(t && t.nodeType && t.nodeType === 1)) throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(t));
		this.el = t, this.options = e = ie({}, e), t[q] = this;
		var n = {
			group: null,
			sort: !0,
			disabled: !1,
			store: null,
			handle: null,
			draggable: /^[uo]l$/i.test(t.nodeName) ? ">li" : ">*",
			swapThreshold: 1,
			invertSwap: !1,
			invertedSwapThreshold: null,
			removeCloneOnHide: !0,
			direction: function() {
				return Kt(t, this.options);
			},
			ghostClass: "sortable-ghost",
			chosenClass: "sortable-chosen",
			dragClass: "sortable-drag",
			ignore: "a, img",
			filter: null,
			preventOnFilter: !0,
			animation: 0,
			easing: null,
			setData: function(a, l) {
				a.setData("Text", l.textContent);
			},
			dropBubble: !1,
			dragoverBubble: !1,
			dataIdAttr: "data-id",
			delay: 0,
			delayOnTouchOnly: !1,
			touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
			forceFallback: !1,
			fallbackClass: "sortable-fallback",
			fallbackOnBody: !1,
			fallbackTolerance: 0,
			fallbackOffset: {
				x: 0,
				y: 0
			},
			supportPointer: p.supportPointer !== !1 && "PointerEvent" in window && !Te,
			emptyInsertThreshold: 5
		};
		Ne.initializePlugins(this, t, n);
		for (var o in n) !(o in e) && (e[o] = n[o]);
		Jt(e);
		for (var r in this) r.charAt(0) === "_" && typeof this[r] == "function" && (this[r] = this[r].bind(this));
		this.nativeDraggable = e.forceFallback ? !1 : Ln, this.nativeDraggable && (this.options.touchStartThreshold = 1), e.supportPointer ? S(t, "pointerdown", this._onTapStart) : (S(t, "mousedown", this._onTapStart), S(t, "touchstart", this._onTapStart)), this.nativeDraggable && (S(t, "dragover", this), S(t, "dragenter", this)), je.push(this.el), e.store && e.store.get && this.sort(e.store.get(this) || []), ie(this, Xn());
	}
	p.prototype = {
		constructor: p,
		_isOutsideThisEl: function(e) {
			!this.el.contains(e) && e !== this.el && (me = null);
		},
		_getDirection: function(e, n) {
			return typeof this.options.direction == "function" ? this.options.direction.call(this, e, n, c) : this.options.direction;
		},
		_onTapStart: function(e) {
			if (e.cancelable) {
				var n = this, o = this.el, r = this.options, i = r.preventOnFilter, a = e.type, l = e.touches && e.touches[0] || e.pointerType && e.pointerType === "touch" && e, s = (l || e).target, u = e.target.shadowRoot && (e.path && e.path[0] || e.composedPath && e.composedPath()[0]) || s, d = r.filter;
				if (Zn(o), !c && !(/mousedown|pointerdown/.test(a) && e.button !== 0 || r.disabled) && !u.isContentEditable && !(!this.nativeDraggable && Te && s && s.tagName.toUpperCase() === "SELECT") && (s = Q(s, r.draggable, o, !1), !(s && s.animated) && Be !== s)) {
					if (be = J(s), Oe = J(s, r.draggable), typeof d == "function") {
						if (d.call(this, e, s, this)) {
							W({
								sortable: n,
								rootEl: u,
								name: "filter",
								targetEl: s,
								toEl: o,
								fromEl: o
							}), z("filter", n, { evt: e }), i && e.cancelable && e.preventDefault();
							return;
						}
					} else if (d && (d = d.split(",").some(function(f) {
						if (f = Q(u, f.trim(), o, !1), f) return W({
							sortable: n,
							rootEl: f,
							name: "filter",
							targetEl: s,
							fromEl: o,
							toEl: o
						}), z("filter", n, { evt: e }), !0;
					}), d)) {
						i && e.cancelable && e.preventDefault();
						return;
					}
					r.handle && !Q(u, r.handle, o, !1) || this._prepareDragStart(e, l, s);
				}
			}
		},
		_prepareDragStart: function(e, n, o) {
			var r = this, i = r.el, a = r.options, l = i.ownerDocument, s;
			if (o && !c && o.parentNode === i) {
				var u = P(o);
				if (T = i, c = o, O = c.parentNode, pe = c.nextSibling, Be = o, Me = a.group, p.dragged = c, de = {
					target: c,
					clientX: (n || e).clientX,
					clientY: (n || e).clientY
				}, Pt = de.clientX - u.left, Mt = de.clientY - u.top, this._lastX = (n || e).clientX, this._lastY = (n || e).clientY, c.style["will-change"] = "all", s = function() {
					if (z("delayEnded", r, { evt: e }), p.eventCanceled) {
						r._onDrop();
						return;
					}
					r._disableDelayedDragEvents(), !It && r.nativeDraggable && (c.draggable = !0), r._triggerDragStart(e, n), W({
						sortable: r,
						name: "choose",
						originalEvent: e
					}), V(c, a.chosenClass, !0);
				}, a.ignore.split(",").forEach(function(d) {
					jt(c, d.trim(), nt);
				}), S(l, "dragover", he), S(l, "mousemove", he), S(l, "touchmove", he), S(l, "mouseup", r._onDrop), S(l, "touchend", r._onDrop), S(l, "touchcancel", r._onDrop), It && this.nativeDraggable && (this.options.touchStartThreshold = 4, c.draggable = !0), z("delayStart", this, { evt: e }), a.delay && (!a.delayOnTouchOnly || n) && (!this.nativeDraggable || !(xe || ae))) {
					if (p.eventCanceled) {
						this._onDrop();
						return;
					}
					S(l, "mouseup", r._disableDelayedDrag), S(l, "touchend", r._disableDelayedDrag), S(l, "touchcancel", r._disableDelayedDrag), S(l, "mousemove", r._delayedDragTouchMoveHandler), S(l, "touchmove", r._delayedDragTouchMoveHandler), a.supportPointer && S(l, "pointermove", r._delayedDragTouchMoveHandler), r._dragStartTimer = setTimeout(s, a.delay);
				} else s();
			}
		},
		_delayedDragTouchMoveHandler: function(e) {
			var n = e.touches ? e.touches[0] : e;
			Math.max(Math.abs(n.clientX - this._lastX), Math.abs(n.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
		},
		_disableDelayedDrag: function() {
			c && nt(c), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
		},
		_disableDelayedDragEvents: function() {
			var e = this.el.ownerDocument;
			E(e, "mouseup", this._disableDelayedDrag), E(e, "touchend", this._disableDelayedDrag), E(e, "touchcancel", this._disableDelayedDrag), E(e, "mousemove", this._delayedDragTouchMoveHandler), E(e, "touchmove", this._delayedDragTouchMoveHandler), E(e, "pointermove", this._delayedDragTouchMoveHandler);
		},
		_triggerDragStart: function(e, n) {
			n = n || e.pointerType == "touch" && e, !this.nativeDraggable || n ? this.options.supportPointer ? S(document, "pointermove", this._onTouchMove) : n ? S(document, "touchmove", this._onTouchMove) : S(document, "mousemove", this._onTouchMove) : (S(c, "dragend", this), S(T, "dragstart", this._onDragStart));
			try {
				document.selection ? He(function() {
					document.selection.empty();
				}) : window.getSelection().removeAllRanges();
			} catch (o) {}
		},
		_dragStarted: function(e, n) {
			if (ve = !1, T && c) {
				z("dragStarted", this, { evt: n }), this.nativeDraggable && S(document, "dragover", jn);
				var o = this.options;
				!e && V(c, o.dragClass, !1), V(c, o.ghostClass, !0), p.active = this, e && this._appendGhost(), W({
					sortable: this,
					name: "start",
					originalEvent: n
				});
			} else this._nulling();
		},
		_emulateDragOver: function() {
			if (Z) {
				this._lastX = Z.clientX, this._lastY = Z.clientY, Zt();
				for (var e = document.elementFromPoint(Z.clientX, Z.clientY), n = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(Z.clientX, Z.clientY), e !== n);) n = e;
				if (c.parentNode[q]._isOutsideThisEl(e), n) do {
					if (n[q]) {
						var o = void 0;
						if (o = n[q]._onDragOver({
							clientX: Z.clientX,
							clientY: Z.clientY,
							target: e,
							rootEl: n
						}), o && !this.options.dragoverBubble) break;
					}
					e = n;
				} while (n = n.parentNode);
				Qt();
			}
		},
		_onTouchMove: function(e) {
			if (de) {
				var n = this.options, o = n.fallbackTolerance, r = n.fallbackOffset, i = e.touches ? e.touches[0] : e, a = g && ye(g, !0), l = g && a && a.a, s = g && a && a.d, u = Re && H && Nt(H), d = (i.clientX - de.clientX + r.x) / (l || 1) + (u ? u[0] - tt[0] : 0) / (l || 1), f = (i.clientY - de.clientY + r.y) / (s || 1) + (u ? u[1] - tt[1] : 0) / (s || 1);
				if (!p.active && !ve) {
					if (o && Math.max(Math.abs(i.clientX - this._lastX), Math.abs(i.clientY - this._lastY)) < o) return;
					this._onDragStart(e, !0);
				}
				if (g) {
					a ? (a.e += d - (Qe || 0), a.f += f - (et || 0)) : a = {
						a: 1,
						b: 0,
						c: 0,
						d: 1,
						e: d,
						f
					};
					var m = "matrix(".concat(a.a, ",").concat(a.b, ",").concat(a.c, ",").concat(a.d, ",").concat(a.e, ",").concat(a.f, ")");
					h(g, "webkitTransform", m), h(g, "mozTransform", m), h(g, "msTransform", m), h(g, "transform", m), Qe = d, et = f, Z = i;
				}
				e.cancelable && e.preventDefault();
			}
		},
		_appendGhost: function() {
			if (!g) {
				var e = this.options.fallbackOnBody ? document.body : T, n = P(c, !0, Re, !0, e), o = this.options;
				if (Re) {
					for (H = e; h(H, "position") === "static" && h(H, "transform") === "none" && H !== document;) H = H.parentNode;
					H !== document.body && H !== document.documentElement ? (H === document && (H = te()), n.top += H.scrollTop, n.left += H.scrollLeft) : H = te(), tt = Nt(H);
				}
				g = c.cloneNode(!0), V(g, o.ghostClass, !1), V(g, o.fallbackClass, !0), V(g, o.dragClass, !0), h(g, "transition", ""), h(g, "transform", ""), h(g, "box-sizing", "border-box"), h(g, "margin", 0), h(g, "top", n.top), h(g, "left", n.left), h(g, "width", n.width), h(g, "height", n.height), h(g, "opacity", "0.8"), h(g, "position", Re ? "absolute" : "fixed"), h(g, "zIndex", "100000"), h(g, "pointerEvents", "none"), p.ghost = g, e.appendChild(g), h(g, "transform-origin", Pt / parseInt(g.style.width) * 100 + "% " + Mt / parseInt(g.style.height) * 100 + "%");
			}
		},
		_onDragStart: function(e, n) {
			var o = this, r = e.dataTransfer, i = o.options;
			if (z("dragStart", this, { evt: e }), p.eventCanceled) {
				this._onDrop();
				return;
			}
			z("setupClone", this), p.eventCanceled || (C = Vt(c), C.removeAttribute("id"), C.draggable = !1, C.style["will-change"] = "", this._hideClone(), V(C, this.options.chosenClass, !1), p.clone = C), o.cloneId = He(function() {
				z("clone", o), !p.eventCanceled && (o.options.removeCloneOnHide || T.insertBefore(C, c), o._hideClone(), W({
					sortable: o,
					name: "clone"
				}));
			}), !n && V(c, i.dragClass, !0), n ? (Ge = !0, o._loopId = setInterval(o._emulateDragOver, 50)) : (E(document, "mouseup", o._onDrop), E(document, "touchend", o._onDrop), E(document, "touchcancel", o._onDrop), r && (r.effectAllowed = "move", i.setData && i.setData.call(o, r, c)), S(document, "drop", o), h(c, "transform", "translateZ(0)")), ve = !0, o._dragStartId = He(o._dragStarted.bind(o, n, e)), S(document, "selectstart", o), Se = !0, Te && h(document.body, "user-select", "none");
		},
		_onDragOver: function(e) {
			var n = this.el, o = e.target, r, i, a, l = this.options, s = l.group, u = p.active, d = Me === s, f = l.sort, m = Y || u, y, b = this, w = !1;
			if (lt) return;
			function L(ee, Ee) {
				z(ee, b, ne({
					evt: e,
					isOwner: d,
					axis: y ? "vertical" : "horizontal",
					revert: a,
					dragRect: r,
					targetRect: i,
					canSort: f,
					fromSortable: m,
					target: o,
					completed: R,
					onMove: function(vt, rn) {
						return Xe(T, n, c, r, vt, P(vt), e, rn);
					},
					changed: j
				}, Ee));
			}
			function G() {
				L("dragOverAnimationCapture"), b.captureAnimationState(), b !== m && m.captureAnimationState();
			}
			function R(ee) {
				return L("dragOverCompleted", { insertion: ee }), ee && (d ? u._hideClone() : u._showClone(b), b !== m && (V(c, Y ? Y.options.ghostClass : u.options.ghostClass, !1), V(c, l.ghostClass, !0)), Y !== b && b !== p.active ? Y = b : b === p.active && Y && (Y = null), m === b && (b._ignoreWhileAnimating = o), b.animateAll(function() {
					L("dragOverAnimationComplete"), b._ignoreWhileAnimating = null;
				}), b !== m && (m.animateAll(), m._ignoreWhileAnimating = null)), (o === c && !c.animated || o === n && !o.animated) && (me = null), !l.dragoverBubble && !e.rootEl && o !== document && (c.parentNode[q]._isOutsideThisEl(e.target), !ee && he(e)), !l.dragoverBubble && e.stopPropagation && e.stopPropagation(), w = !0;
			}
			function j() {
				$ = J(c), se = J(c, l.draggable), W({
					sortable: b,
					name: "change",
					toEl: n,
					newIndex: $,
					newDraggableIndex: se,
					originalEvent: e
				});
			}
			if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), o = Q(o, l.draggable, n, !0), L("dragOver"), p.eventCanceled) return w;
			if (c.contains(e.target) || o.animated && o.animatingX && o.animatingY || b._ignoreWhileAnimating === o) return R(!1);
			if (Ge = !1, u && !l.disabled && (d ? f || (a = O !== T) : Y === this || (this.lastPutMode = Me.checkPull(this, u, c, e)) && s.checkPut(this, u, c, e))) {
				if (y = this._getDirection(e, o) === "vertical", r = P(c), L("dragOverValid"), p.eventCanceled) return w;
				if (a) return O = T, G(), this._hideClone(), L("revert"), p.eventCanceled || (pe ? T.insertBefore(c, pe) : T.appendChild(c)), R(!0);
				var B = ht(n, l.draggable);
				if (!B || $n(e, y, this) && !B.animated) {
					if (B === c) return R(!1);
					if (B && n === e.target && (o = B), o && (i = P(o)), Xe(T, n, c, r, o, i, e, !!o) !== !1) return G(), B && B.nextSibling ? n.insertBefore(c, B.nextSibling) : n.appendChild(c), O = n, j(), R(!0);
				} else if (B && Vn(e, y, this)) {
					var X = we(n, 0, l, !0);
					if (X === c) return R(!1);
					if (o = X, i = P(o), Xe(T, n, c, r, o, i, e, !1) !== !1) return G(), n.insertBefore(c, X), O = n, j(), R(!0);
				} else if (o.parentNode === n) {
					i = P(o);
					var K = 0, oe, le = c.parentNode !== n, k = !Wn(c.animated && c.toRect || r, o.animated && o.toRect || i, y), v = y ? "top" : "left", D = xt(o, "top", "top") || xt(c, "top", "top"), A = D ? D.scrollTop : void 0;
					me !== o && (oe = i[v], Ae = !1, Fe = !k && l.invertSwap || le), K = qn(e, o, i, y, k ? 1 : l.swapThreshold, l.invertedSwapThreshold == null ? l.swapThreshold : l.invertedSwapThreshold, Fe, me === o);
					var I;
					if (K !== 0) {
						var _ = J(c);
						do
							_ -= K, I = O.children[_];
						while (I && (h(I, "display") === "none" || I === g));
					}
					if (K === 0 || I === o) return R(!1);
					me = o, Ie = K;
					var x = o.nextElementSibling, M = !1;
					M = K === 1;
					var F = Xe(T, n, c, r, o, i, e, M);
					if (F !== !1) return (F === 1 || F === -1) && (M = F === 1), lt = !0, setTimeout(Un, 30), G(), M && !x ? n.appendChild(c) : o.parentNode.insertBefore(c, M ? x : o), D && Ut(D, 0, A - D.scrollTop), O = c.parentNode, oe !== void 0 && !Fe && (ke = Math.abs(oe - P(o)[v])), j(), R(!0);
				}
				if (n.contains(c)) return R(!1);
			}
			return !1;
		},
		_ignoreWhileAnimating: null,
		_offMoveEvents: function() {
			E(document, "mousemove", this._onTouchMove), E(document, "touchmove", this._onTouchMove), E(document, "pointermove", this._onTouchMove), E(document, "dragover", he), E(document, "mousemove", he), E(document, "touchmove", he);
		},
		_offUpEvents: function() {
			var e = this.el.ownerDocument;
			E(e, "mouseup", this._onDrop), E(e, "touchend", this._onDrop), E(e, "pointerup", this._onDrop), E(e, "touchcancel", this._onDrop), E(document, "selectstart", this);
		},
		_onDrop: function(e) {
			var n = this.el, o = this.options;
			if ($ = J(c), se = J(c, o.draggable), z("drop", this, { evt: e }), O = c && c.parentNode, $ = J(c), se = J(c, o.draggable), p.eventCanceled) {
				this._nulling();
				return;
			}
			ve = !1, Fe = !1, Ae = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), st(this.cloneId), st(this._dragStartId), this.nativeDraggable && (E(document, "drop", this), E(n, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), Te && h(document.body, "user-select", ""), h(c, "transform", ""), e && (Se && (e.cancelable && e.preventDefault(), !o.dropBubble && e.stopPropagation()), g && g.parentNode && g.parentNode.removeChild(g), (T === O || Y && Y.lastPutMode !== "clone") && C && C.parentNode && C.parentNode.removeChild(C), c && (this.nativeDraggable && E(c, "dragend", this), nt(c), c.style["will-change"] = "", Se && !ve && V(c, Y ? Y.options.ghostClass : this.options.ghostClass, !1), V(c, this.options.chosenClass, !1), W({
				sortable: this,
				name: "unchoose",
				toEl: O,
				newIndex: null,
				newDraggableIndex: null,
				originalEvent: e
			}), T !== O ? ($ >= 0 && (W({
				rootEl: O,
				name: "add",
				toEl: O,
				fromEl: T,
				originalEvent: e
			}), W({
				sortable: this,
				name: "remove",
				toEl: O,
				originalEvent: e
			}), W({
				rootEl: O,
				name: "sort",
				toEl: O,
				fromEl: T,
				originalEvent: e
			}), W({
				sortable: this,
				name: "sort",
				toEl: O,
				originalEvent: e
			})), Y && Y.save()) : $ !== be && $ >= 0 && (W({
				sortable: this,
				name: "update",
				toEl: O,
				originalEvent: e
			}), W({
				sortable: this,
				name: "sort",
				toEl: O,
				originalEvent: e
			})), p.active && (($ == null || $ === -1) && ($ = be, se = Oe), W({
				sortable: this,
				name: "end",
				toEl: O,
				originalEvent: e
			}), this.save()))), this._nulling();
		},
		_nulling: function() {
			z("nulling", this), T = c = O = g = pe = C = Be = ue = de = Z = Se = $ = se = be = Oe = me = Ie = Y = Me = p.dragged = p.ghost = p.clone = p.active = null, ze.forEach(function(e) {
				e.checked = !0;
			}), ze.length = Qe = et = 0;
		},
		handleEvent: function(e) {
			switch (e.type) {
				case "drop":
				case "dragend":
					this._onDrop(e);
					break;
				case "dragenter":
				case "dragover":
					c && (this._onDragOver(e), zn(e));
					break;
				case "selectstart": e.preventDefault();
			}
		},
		/**
		* Serializes the item into an array of string.
		* @returns {String[]}
		*/
		toArray: function() {
			for (var e = [], n, o = this.el.children, r = 0, i = o.length, a = this.options; r < i; r++) n = o[r], Q(n, a.draggable, this.el, !1) && e.push(n.getAttribute(a.dataIdAttr) || Jn(n));
			return e;
		},
		/**
		* Sorts the elements according to the array.
		* @param  {String[]}  order  order of the items
		*/
		sort: function(e, n) {
			var o = {}, r = this.el;
			this.toArray().forEach(function(i, a) {
				var l = r.children[a];
				Q(l, this.options.draggable, r, !1) && (o[i] = l);
			}, this), n && this.captureAnimationState(), e.forEach(function(i) {
				o[i] && (r.removeChild(o[i]), r.appendChild(o[i]));
			}), n && this.animateAll();
		},
		/**
		* Save the current sorting
		*/
		save: function() {
			var e = this.options.store;
			e && e.set && e.set(this);
		},
		/**
		* For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
		* @param   {HTMLElement}  el
		* @param   {String}       [selector]  default: `options.draggable`
		* @returns {HTMLElement|null}
		*/
		closest: function(e, n) {
			return Q(e, n || this.options.draggable, this.el, !1);
		},
		/**
		* Set/get option
		* @param   {string} name
		* @param   {*}      [value]
		* @returns {*}
		*/
		option: function(e, n) {
			var o = this.options;
			if (n === void 0) return o[e];
			var r = Ne.modifyOption(this, e, n);
			typeof r != "undefined" ? o[e] = r : o[e] = n, e === "group" && Jt(o);
		},
		/**
		* Destroy
		*/
		destroy: function() {
			z("destroy", this);
			var e = this.el;
			e[q] = null, E(e, "mousedown", this._onTapStart), E(e, "touchstart", this._onTapStart), E(e, "pointerdown", this._onTapStart), this.nativeDraggable && (E(e, "dragover", this), E(e, "dragenter", this)), Array.prototype.forEach.call(e.querySelectorAll("[draggable]"), function(n) {
				n.removeAttribute("draggable");
			}), this._onDrop(), this._disableDelayedDragEvents(), je.splice(je.indexOf(this.el), 1), this.el = e = null;
		},
		_hideClone: function() {
			if (!ue) {
				if (z("hideClone", this), p.eventCanceled) return;
				h(C, "display", "none"), this.options.removeCloneOnHide && C.parentNode && C.parentNode.removeChild(C), ue = !0;
			}
		},
		_showClone: function(e) {
			if (e.lastPutMode !== "clone") {
				this._hideClone();
				return;
			}
			if (ue) {
				if (z("showClone", this), p.eventCanceled) return;
				c.parentNode == T && !this.options.group.revertClone ? T.insertBefore(C, c) : pe ? T.insertBefore(C, pe) : T.appendChild(C), this.options.group.revertClone && this.animate(c, C), h(C, "display", ""), ue = !1;
			}
		}
	};
	function zn(t) {
		t.dataTransfer && (t.dataTransfer.dropEffect = "move"), t.cancelable && t.preventDefault();
	}
	function Xe(t, e, n, o, r, i, a, l) {
		var s, u = t[q], d = u.options.onMove, f;
		return window.CustomEvent && !ae && !xe ? s = new CustomEvent("move", {
			bubbles: !0,
			cancelable: !0
		}) : (s = document.createEvent("Event"), s.initEvent("move", !0, !0)), s.to = e, s.from = t, s.dragged = n, s.draggedRect = o, s.related = r || e, s.relatedRect = i || P(e), s.willInsertAfter = l, s.originalEvent = a, t.dispatchEvent(s), d && (f = d.call(u, s, a)), f;
	}
	function nt(t) {
		t.draggable = !1;
	}
	function Un() {
		lt = !1;
	}
	function Vn(t, e, n) {
		var o = P(we(n.el, 0, n.options, !0)), r = $t(n.el, n.options, g), i = 10;
		return e ? t.clientX < r.left - i || t.clientY < o.top && t.clientX < o.right : t.clientY < r.top - i || t.clientY < o.bottom && t.clientX < o.left;
	}
	function $n(t, e, n) {
		var o = P(ht(n.el, n.options.draggable)), r = $t(n.el, n.options, g), i = 10;
		return e ? t.clientX > r.right + i || t.clientY > o.bottom && t.clientX > o.left : t.clientY > r.bottom + i || t.clientX > o.right && t.clientY > o.top;
	}
	function qn(t, e, n, o, r, i, a, l) {
		var s = o ? t.clientY : t.clientX, u = o ? n.height : n.width, d = o ? n.top : n.left, f = o ? n.bottom : n.right, m = !1;
		if (!a) {
			if (l && ke < u * r) {
				if (!Ae && (Ie === 1 ? s > d + u * i / 2 : s < f - u * i / 2) && (Ae = !0), Ae) m = !0;
				else if (Ie === 1 ? s < d + ke : s > f - ke) return -Ie;
			} else if (s > d + u * (1 - r) / 2 && s < f - u * (1 - r) / 2) return Kn(e);
		}
		return m = m || a, m && (s < d + u * i / 2 || s > f - u * i / 2) ? s > d + u / 2 ? 1 : -1 : 0;
	}
	function Kn(t) {
		return J(c) < J(t) ? 1 : -1;
	}
	function Jn(t) {
		for (var e = t.tagName + t.className + t.src + t.href + t.textContent, n = e.length, o = 0; n--;) o += e.charCodeAt(n);
		return o.toString(36);
	}
	function Zn(t) {
		ze.length = 0;
		for (var e = t.getElementsByTagName("input"), n = e.length; n--;) {
			var o = e[n];
			o.checked && ze.push(o);
		}
	}
	function He(t) {
		return setTimeout(t, 0);
	}
	function st(t) {
		return clearTimeout(t);
	}
	Ve && S(document, "touchmove", function(t) {
		(p.active || ve) && t.cancelable && t.preventDefault();
	});
	p.utils = {
		on: S,
		off: E,
		css: h,
		find: jt,
		is: function(e, n) {
			return !!Q(e, n, e, !1);
		},
		extend: Fn,
		throttle: zt,
		closest: Q,
		toggleClass: V,
		clone: Vt,
		index: J,
		nextTick: He,
		cancelNextTick: st,
		detectDirection: Kt,
		getChild: we
	};
	p.get = function(t) {
		return t[q];
	};
	p.mount = function() {
		for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++) e[n] = arguments[n];
		e[0].constructor === Array && (e = e[0]), e.forEach(function(o) {
			if (!o.prototype || !o.prototype.constructor) throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(o));
			o.utils && (p.utils = ne(ne({}, p.utils), o.utils)), Ne.mount(o);
		});
	};
	p.create = function(t, e) {
		return new p(t, e);
	};
	p.version = Nn;
	var N = [];
	var De;
	var ut;
	var ct = !1;
	var ot;
	var rt;
	var Ue;
	var _e;
	function Qn() {
		function t() {
			this.defaults = {
				scroll: !0,
				forceAutoScrollFallback: !1,
				scrollSensitivity: 30,
				scrollSpeed: 10,
				bubbleScroll: !0
			};
			for (var e in this) e.charAt(0) === "_" && typeof this[e] == "function" && (this[e] = this[e].bind(this));
		}
		return t.prototype = {
			dragStarted: function(n) {
				var o = n.originalEvent;
				this.sortable.nativeDraggable ? S(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? S(document, "pointermove", this._handleFallbackAutoScroll) : o.touches ? S(document, "touchmove", this._handleFallbackAutoScroll) : S(document, "mousemove", this._handleFallbackAutoScroll);
			},
			dragOverCompleted: function(n) {
				var o = n.originalEvent;
				!this.options.dragOverBubble && !o.rootEl && this._handleAutoScroll(o);
			},
			drop: function() {
				this.sortable.nativeDraggable ? E(document, "dragover", this._handleAutoScroll) : (E(document, "pointermove", this._handleFallbackAutoScroll), E(document, "touchmove", this._handleFallbackAutoScroll), E(document, "mousemove", this._handleFallbackAutoScroll)), Rt(), Le(), Rn();
			},
			nulling: function() {
				Ue = ut = De = ct = _e = ot = rt = null, N.length = 0;
			},
			_handleFallbackAutoScroll: function(n) {
				this._handleAutoScroll(n, !0);
			},
			_handleAutoScroll: function(n, o) {
				var r = this, i = (n.touches ? n.touches[0] : n).clientX, a = (n.touches ? n.touches[0] : n).clientY, l = document.elementFromPoint(i, a);
				if (Ue = n, o || this.options.forceAutoScrollFallback || xe || ae || Te) {
					it(n, this.options, l, o);
					var s = ce(l, !0);
					ct && (!_e || i !== ot || a !== rt) && (_e && Rt(), _e = setInterval(function() {
						var u = ce(document.elementFromPoint(i, a), !0);
						u !== s && (s = u, Le()), it(n, r.options, u, o);
					}, 10), ot = i, rt = a);
				} else {
					if (!this.options.bubbleScroll || ce(l, !0) === te()) {
						Le();
						return;
					}
					it(n, this.options, ce(l, !1), !1);
				}
			}
		}, ie(t, {
			pluginName: "scroll",
			initializeByDefault: !0
		});
	}
	function Le() {
		N.forEach(function(t) {
			clearInterval(t.pid);
		}), N = [];
	}
	function Rt() {
		clearInterval(_e);
	}
	var it = zt(function(t, e, n, o) {
		if (e.scroll) {
			var r = (t.touches ? t.touches[0] : t).clientX, i = (t.touches ? t.touches[0] : t).clientY, a = e.scrollSensitivity, l = e.scrollSpeed, s = te(), u = !1, d;
			ut !== n && (ut = n, Le(), De = e.scroll, d = e.scrollFn, De === !0 && (De = ce(n, !0)));
			var f = 0, m = De;
			do {
				var y = m, b = P(y), w = b.top, L = b.bottom, G = b.left, R = b.right, j = b.width, B = b.height, X = void 0, K = void 0, oe = y.scrollWidth, le = y.scrollHeight, k = h(y), v = y.scrollLeft, D = y.scrollTop;
				y === s ? (X = j < oe && (k.overflowX === "auto" || k.overflowX === "scroll" || k.overflowX === "visible"), K = B < le && (k.overflowY === "auto" || k.overflowY === "scroll" || k.overflowY === "visible")) : (X = j < oe && (k.overflowX === "auto" || k.overflowX === "scroll"), K = B < le && (k.overflowY === "auto" || k.overflowY === "scroll"));
				var A = X && (Math.abs(R - r) <= a && v + j < oe) - (Math.abs(G - r) <= a && !!v), I = K && (Math.abs(L - i) <= a && D + B < le) - (Math.abs(w - i) <= a && !!D);
				if (!N[f]) for (var _ = 0; _ <= f; _++) N[_] || (N[_] = {});
				(N[f].vx != A || N[f].vy != I || N[f].el !== y) && (N[f].el = y, N[f].vx = A, N[f].vy = I, clearInterval(N[f].pid), (A != 0 || I != 0) && (u = !0, N[f].pid = setInterval(function() {
					o && this.layer === 0 && p.active._onTouchMove(Ue);
					var x = N[this.layer].vy ? N[this.layer].vy * l : 0, M = N[this.layer].vx ? N[this.layer].vx * l : 0;
					typeof d == "function" && d.call(p.dragged.parentNode[q], M, x, t, Ue, N[this.layer].el) !== "continue" || Ut(N[this.layer].el, M, x);
				}.bind({ layer: f }), 24))), f++;
			} while (e.bubbleScroll && m !== s && (m = ce(m, !1)));
			ct = u;
		}
	}, 30);
	var en = function(e) {
		var n = e.originalEvent, o = e.putSortable, r = e.dragEl, i = e.activeSortable, a = e.dispatchSortableEvent, l = e.hideGhostForTarget, s = e.unhideGhostForTarget;
		if (n) {
			var u = o || i;
			l();
			var d = n.changedTouches && n.changedTouches.length ? n.changedTouches[0] : n, f = document.elementFromPoint(d.clientX, d.clientY);
			s(), u && !u.el.contains(f) && (a("spill"), this.onSpill({
				dragEl: r,
				putSortable: o
			}));
		}
	};
	function pt() {}
	pt.prototype = {
		startIndex: null,
		dragStart: function(e) {
			var n = e.oldDraggableIndex;
			this.startIndex = n;
		},
		onSpill: function(e) {
			var n = e.dragEl, o = e.putSortable;
			this.sortable.captureAnimationState(), o && o.captureAnimationState();
			var r = we(this.sortable.el, this.startIndex, this.options);
			r ? this.sortable.el.insertBefore(n, r) : this.sortable.el.appendChild(n), this.sortable.animateAll(), o && o.animateAll();
		},
		drop: en
	};
	ie(pt, { pluginName: "revertOnSpill" });
	function gt() {}
	gt.prototype = {
		onSpill: function(e) {
			var n = e.dragEl, r = e.putSortable || this.sortable;
			r.captureAnimationState(), n.parentNode && n.parentNode.removeChild(n), r.animateAll();
		},
		drop: en
	};
	ie(gt, { pluginName: "removeOnSpill" });
	p.mount(new Qn());
	p.mount(gt, pt);
	function eo(t) {
		return t == null ? t : JSON.parse(JSON.stringify(t));
	}
	function to(t) {
		getCurrentInstance() && onUnmounted(t);
	}
	function no(t) {
		getCurrentInstance() ? onMounted(t) : nextTick(t);
	}
	var tn = null;
	var nn = null;
	function Xt(t = null, e = null) {
		tn = t, nn = e;
	}
	function oo() {
		return {
			data: tn,
			clonedData: nn
		};
	}
	var Yt = Symbol("cloneElement");
	function on(...t) {
		var le, k;
		const e = (le = getCurrentInstance()) == null ? void 0 : le.proxy;
		let n = null;
		const o = t[0];
		let [, r, i] = t;
		Array.isArray(unref(r)) || (i = r, r = null);
		let a = null;
		const { immediate: l = !0, clone: s = eo, forceFallback: u, fallbackOnBody: d, customUpdate: f } = (k = unref(i)) != null ? k : {};
		function m(v) {
			var F;
			const { from: D, oldIndex: A, item: I } = v, _ = Array.from(D.childNodes);
			n = u && !d ? _.slice(0, -1) : _;
			const x = unref((F = unref(r)) == null ? void 0 : F[A]), M = s(x);
			Xt(x, M), I[Yt] = M;
		}
		function y(v) {
			const D = v.item[Yt];
			if (!wn(D)) {
				if (Ke(v.item), /* @__PURE__ */ isRef(r)) {
					const A = [...unref(r)];
					r.value = _t(A, v.newDraggableIndex, D);
					return;
				}
				_t(unref(r), v.newDraggableIndex, D);
			}
		}
		function b(v) {
			const { from: D, item: A, oldIndex: I, oldDraggableIndex: _, pullMode: x, clone: M } = v;
			if (Tt(D, A, I), x === "clone") {
				Ke(M);
				return;
			}
			if (/* @__PURE__ */ isRef(r)) {
				const F = [...unref(r)];
				r.value = Dt(F, _);
				return;
			}
			Dt(unref(r), _);
		}
		function w(v) {
			if (f) {
				f(v);
				return;
			}
			const { from: D, item: A, oldIndex: I, oldDraggableIndex: _, newDraggableIndex: x } = v;
			if (Ke(A), Tt(D, A, I), /* @__PURE__ */ isRef(r)) {
				const M = [...unref(r)];
				r.value = St(M, _, x);
				return;
			}
			St(unref(r), _, x);
		}
		function L(v) {
			const { newIndex: D, oldIndex: A, from: I, to: _ } = v;
			let x = null;
			const M = D === A && I === _;
			try {
				if (M) {
					let F = null;
					n?.some((ee, Ee) => {
						if (F && (n == null ? void 0 : n.length) !== _.childNodes.length) return I.insertBefore(F, ee.nextSibling), !0;
						const mt = _.childNodes[Ee];
						F = _ == null ? void 0 : _.replaceChild(ee, mt);
					});
				}
			} catch (F) {
				x = F;
			} finally {
				n = null;
			}
			nextTick(() => {
				if (Xt(), x) throw x;
			});
		}
		const G = {
			onUpdate: w,
			onStart: m,
			onAdd: y,
			onRemove: b,
			onEnd: L
		};
		function R(v) {
			const D = unref(o);
			return v || (v = En(D) ? Sn(D, e == null ? void 0 : e.$el) : D), v && !Tn(v) && (v = v.$el), v || vn("Root element not found"), v;
		}
		function j() {
			var I;
			const _ = (I = unref(i)) != null ? I : {}, { immediate: v, clone: D } = _, A = $e(_, ["immediate", "clone"]);
			return Ct(A, (x, M) => {
				Cn(x) && (A[x] = (F, ...ee) => {
					return On(F, oo()), M(F, ...ee);
				});
			}), _n(r === null ? {} : G, A);
		}
		const B = (v) => {
			v = R(v), a && X.destroy(), a = new p(v, j());
		};
		watch(() => i, () => {
			a && Ct(j(), (v, D) => {
				a?.option(v, D);
			});
		}, { deep: !0 });
		const X = {
			option: (v, D) => a == null ? void 0 : a.option(v, D),
			destroy: () => {
				a?.destroy(), a = null;
			},
			save: () => a == null ? void 0 : a.save(),
			toArray: () => a == null ? void 0 : a.toArray(),
			closest: (...v) => a == null ? void 0 : a.closest(...v)
		}, K = () => X == null ? void 0 : X.option("disabled", !0), oe = () => X == null ? void 0 : X.option("disabled", !1);
		return no(() => {
			l && B();
		}), to(X.destroy), fe({
			start: B,
			pause: K,
			resume: oe
		}, X);
	}
	var ft = [
		"update",
		"start",
		"add",
		"remove",
		"choose",
		"unchoose",
		"end",
		"sort",
		"filter",
		"clone",
		"move",
		"change"
	];
	var lo = /* @__PURE__ */ defineComponent({
		name: "VueDraggable",
		model: {
			prop: "modelValue",
			event: "update:modelValue"
		},
		props: [
			"clone",
			"animation",
			"ghostClass",
			"group",
			"sort",
			"disabled",
			"store",
			"handle",
			"draggable",
			"swapThreshold",
			"invertSwap",
			"invertedSwapThreshold",
			"removeCloneOnHide",
			"direction",
			"chosenClass",
			"dragClass",
			"ignore",
			"filter",
			"preventOnFilter",
			"easing",
			"setData",
			"dropBubble",
			"dragoverBubble",
			"dataIdAttr",
			"delay",
			"delayOnTouchOnly",
			"touchStartThreshold",
			"forceFallback",
			"fallbackClass",
			"fallbackOnBody",
			"fallbackTolerance",
			"fallbackOffset",
			"supportPointer",
			"emptyInsertThreshold",
			"scroll",
			"forceAutoScrollFallback",
			"scrollSensitivity",
			"scrollSpeed",
			"bubbleScroll",
			"modelValue",
			"tag",
			"target",
			"customUpdate",
			...ft.map((t) => `on${t.replace(/^\S/, (e) => e.toUpperCase())}`)
		],
		emits: ["update:modelValue", ...ft],
		setup(t, { slots: e, emit: n, expose: o, attrs: r }) {
			const i = ft.reduce((d, f) => {
				const m = `on${f.replace(/^\S/, (y) => y.toUpperCase())}`;
				return d[m] = (...y) => n(f, ...y), d;
			}, {}), a = computed(() => {
				const y = /* @__PURE__ */ toRefs(t), { modelValue: d } = y, f = $e(y, ["modelValue"]), m = Object.entries(f).reduce((b, [w, L]) => {
					const G = unref(L);
					return G !== void 0 && (b[w] = G), b;
				}, {});
				return fe(fe({}, i), yn(fe(fe({}, r), m)));
			}), l = computed({
				get: () => t.modelValue,
				set: (d) => n("update:modelValue", d)
			}), s = /* @__PURE__ */ ref(), u = /* @__PURE__ */ reactive(on(t.target || s, l, a));
			return o(u), () => {
				var d;
				return h$1(t.tag || "div", { ref: s }, (d = e == null ? void 0 : e.default) == null ? void 0 : d.call(e, u));
			};
		}
	});
	var Bt = {
		mounted: "mounted",
		unmounted: "unmounted"
	};
	Bt.mounted, Bt.unmounted;
	// src/vue/admin-core/main.js
	window.addEventListener("DOMContentLoaded", () => {
		if (document.getElementById("anwp-sl-batch-import-tool-app")) {
			const app = createApp(_sfc_main$5);
			app.component("Draggable", lo);
			app.mount("#anwp-sl-batch-import-tool-app");
		}
		if (document.getElementById("sl-app-toolbox--updater")) {
			const app = createApp(_sfc_main$2);
			const pinia = createPinia();
			app.use(pinia);
			app.mount("#sl-app-toolbox--updater");
		}
		if (document.getElementById("sl-app-tools-health")) createApp(_sfc_main$1).mount("#sl-app-tools-health");
		if (document.getElementById("sl-app-tools-cache")) createApp(_sfc_main).mount("#sl-app-tools-cache");
	});
});
})();
