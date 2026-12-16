(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = "@keyframes spinning{0%{transform:rotate(0)}to{transform:rotate(2turn)}}fieldset[disabled] .multiselect{pointer-events:none}.multiselect__spinner{background:#fff;width:40px;height:38px;display:block;position:absolute;top:1px;right:1px}.multiselect__spinner:after,.multiselect__spinner:before{content:\"\";border:2px solid #0000;border-top-color:#41b883;border-radius:100%;width:16px;height:16px;margin:-8px 0 0 -8px;animation:2.4s cubic-bezier(.41,.26,.2,.62) infinite spinning;position:absolute;top:50%;left:50%;box-shadow:0 0 0 1px #0000}.multiselect__spinner:after{animation:2.4s cubic-bezier(.51,.09,.21,.8) spinning}.multiselect__loading-enter-active{opacity:1;transition:opacity .4s ease-in-out}.multiselect__loading-leave-active{transition:opacity .4s ease-in-out}.multiselect__loading-enter,.multiselect__loading-leave-active{opacity:0}.multiselect,.multiselect__input,.multiselect__single{touch-action:manipulation;font-family:inherit;font-size:16px}.multiselect{box-sizing:content-box;text-align:left;color:#35495e;width:100%;min-height:40px;display:block;position:relative}.multiselect *{box-sizing:border-box}.multiselect:focus{outline:0}.multiselect--disabled{pointer-events:none;opacity:.6;background:#ededed}.multiselect--active{z-index:50}.multiselect--active:not(.multiselect--above) .multiselect__current,.multiselect--active:not(.multiselect--above) .multiselect__input,.multiselect--active:not(.multiselect--above) .multiselect__tags{border-bottom-right-radius:0;border-bottom-left-radius:0}.multiselect--active .multiselect__select{transform:rotate(180deg)}.multiselect--above.multiselect--active .multiselect__current,.multiselect--above.multiselect--active .multiselect__input,.multiselect--above.multiselect--active .multiselect__tags{border-top-left-radius:0;border-top-right-radius:0}.multiselect__input{margin-bottom:8px;padding:0 0 0 5px}.multiselect__input,.multiselect__single{box-sizing:border-box;vertical-align:top;background:#fff;border:0;border-radius:5px;width:100%;min-height:20px;line-height:20px;transition:border .1s;display:inline-block;position:relative}.multiselect__input::placeholder{color:#35495e}.multiselect__tag~.multiselect__input,.multiselect__tag~.multiselect__single{width:auto}.multiselect__input:hover,.multiselect__single:hover{border-color:#cfcfcf}.multiselect__input:focus,.multiselect__single:focus{border-color:#a8a8a8;outline:0}.multiselect__single{margin-bottom:8px;padding:0 0 0 5px}.multiselect__tags-wrap{display:inline}.multiselect__tags{background:#fff;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 40px 0 8px;font-size:14px;display:block}.multiselect__tag{color:#fff;white-space:nowrap;text-overflow:ellipsis;background:#41b883;border-radius:5px;max-width:100%;margin-bottom:5px;margin-right:10px;padding:4px 26px 4px 10px;line-height:1;display:inline-block;position:relative;overflow:hidden}.multiselect__tag-icon{cursor:pointer;font-weight:700;font-style:initial;text-align:center;border-radius:5px;width:22px;margin-left:7px;line-height:22px;transition:all .2s;position:absolute;top:0;bottom:0;right:0}.multiselect__tag-icon:after{content:\"×\";color:#266d4d;font-size:14px}.multiselect__tag-icon:focus:after,.multiselect__tag-icon:hover:after{color:#fff}.multiselect__current,.multiselect__select{box-sizing:border-box;cursor:pointer;margin:0;line-height:16px;text-decoration:none;display:block}.multiselect__current{white-space:nowrap;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 30px 0 12px;overflow:hidden}.multiselect__select{text-align:center;width:40px;height:38px;padding:4px 8px;transition:transform .2s;position:absolute;top:1px;right:1px}.multiselect__select:before{color:#999;content:\"\";border:5px solid #0000;border-top-color:#999;border-bottom-width:0;margin-top:4px;position:relative;top:65%;right:0}.multiselect__placeholder{color:#adadad;margin-bottom:10px;padding-top:2px;display:inline-block}.multiselect--active .multiselect__placeholder{display:none}.multiselect__content-wrapper{z-index:50;-webkit-overflow-scrolling:touch;background:#fff;border:1px solid #e8e8e8;border-top:none;border-bottom-right-radius:5px;border-bottom-left-radius:5px;width:100%;max-height:240px;display:block;position:absolute;overflow:auto}.multiselect__content{vertical-align:top;min-width:100%;margin:0;padding:0;list-style:none;display:inline-block}.multiselect--above .multiselect__content-wrapper{border-top:1px solid #e8e8e8;border-bottom:none;border-radius:5px 5px 0 0;bottom:100%}.multiselect__content::-webkit-scrollbar{display:none}.multiselect__element{display:block}.multiselect__option{text-transform:none;vertical-align:middle;cursor:pointer;white-space:nowrap;min-height:40px;padding:12px;line-height:16px;text-decoration:none;display:block;position:relative}.multiselect__option:after{padding-left:20px;padding-right:12px;font-size:13px;line-height:40px;position:absolute;top:0;right:0}.multiselect__option--highlight{color:#fff;background:#41b883;outline:0}.multiselect__option--highlight:after{content:attr(data-select);color:#fff;background:#41b883}.multiselect__option--selected{color:#35495e;background:#f3f3f3;font-weight:700}.multiselect__option--selected:after{content:attr(data-selected);color:silver;background:inherit}.multiselect__option--selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect--disabled .multiselect__current,.multiselect--disabled .multiselect__select{color:#a6a6a6;background:#ededed}.multiselect__option--disabled{cursor:text;pointer-events:none;color:#a6a6a6!important;background:#ededed!important}.multiselect__option--group{color:#35495e;background:#ededed}.multiselect__option--group.multiselect__option--highlight{color:#fff;background:#35495e}.multiselect__option--group.multiselect__option--highlight:after{background:#35495e}.multiselect__option--disabled.multiselect__option--highlight{background:#dedede}.multiselect__option--group-selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--group-selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect-enter-active,.multiselect-leave-active{transition:all .15s}.multiselect-enter,.multiselect-leave-active{opacity:0}.multiselect__strong{vertical-align:top;margin-bottom:8px;line-height:20px;display:inline-block}[dir=rtl] .multiselect{text-align:right}[dir=rtl] .multiselect__select{left:1px;right:auto}[dir=rtl] .multiselect__tags{padding:8px 8px 0 40px}[dir=rtl] .multiselect__content{text-align:right}[dir=rtl] .multiselect__option:after{left:0;right:auto}[dir=rtl] .multiselect__clear{left:12px;right:auto}[dir=rtl] .multiselect__spinner{left:1px;right:auto}\n/*$vite$:1*/";
	document.head.appendChild(__vite_style__);
	// src/vue/helpers/sectionNav.js
	/**
	* Section nav of the editors (game + team, `sl-te-secs`): a click's smooth scroll without a blinking
	* highlight, and the pill strip's sideways scroll + arrows at 782px and below (0.15.0, after board 7e).
	*
	* The host keeps its own "current section" rule in its scroll handler and returns early while
	* `isNavPaused()` is true.
	*/
	/**
	* The header sticks above 782px (`_team-editor.scss`, `_game-editor.scss`). Below it the header sits
	* in the page flow, so a compact header would move the content up by the header's height.
	*/
	var stickyHeader = window.matchMedia("(min-width: 783px)");
	// src/vue/helpers/compactHeader.js
	/**
	* Compact sticky header of the rebuilt editors (game, team, person, venue, standing; 0.15.0).
	*
	* The switch points count from where the header starts to stick, not from the page top: a fixed
	* `scrollY > 200` collapsed it the moment it stuck below WP's title and notices, which hid the game's
	* score and date (FL-BUG-470, 2 FL customer reports; the same thresholds were in SL).
	* The gap between them grows with the height the header loses: Chrome / Firefox scroll anchoring moves
	* the page by that height on each switch, and a narrower gap flipped the header back and forth.
	* Only where the header sticks (783px+): below that it sits in the page flow.
	*/
	var COMPACT_AFTER = 300;
	var EXPAND_BELOW = 100;
	var ADMIN_BAR = 32;
	var MINI_HEIGHT = 56;
	/**
	* @param {Function} getHeader Returns the header element.
	* @returns {object} compact (ref), expand() - open the full header where you are, update() - call on scroll,
	*                   noteHeight( px ) - call from the header's ResizeObserver.
	*/
	function useCompactHeader(getHeader) {
		const compact = (0, vue.ref)(false);
		let expandedAt = null;
		let fullHeight = 0;
		let miniHeight = 0;
		function stickStart() {
			const header = getHeader();
			if (!header?.parentElement) return 0;
			const above = header.previousElementSibling;
			return (above ? above.getBoundingClientRect().bottom : header.parentElement.getBoundingClientRect().top) + window.scrollY - ADMIN_BAR;
		}
		function update() {
			const past = window.scrollY - stickStart();
			if (!stickyHeader.matches || past < EXPAND_BELOW) {
				compact.value = false;
				expandedAt = null;
				return;
			}
			if (compact.value) return;
			if (null !== expandedAt) expandedAt = Math.min(expandedAt, window.scrollY);
			const lost = Math.max(0, fullHeight - (miniHeight || MINI_HEIGHT));
			if (past > Math.max(COMPACT_AFTER, EXPAND_BELOW + lost + 100) && (null === expandedAt || window.scrollY > expandedAt + COMPACT_AFTER)) {
				compact.value = true;
				expandedAt = null;
			}
		}
		function expand() {
			compact.value = false;
			expandedAt = Infinity;
		}
		function noteHeight(height) {
			if (!height) return;
			if (compact.value) miniHeight = height;
			else fullHeight = height;
		}
		return {
			compact,
			expand,
			update,
			noteHeight
		};
	}
	var icons_default = {
		basketball: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 3v18M3 12h18M5.64 5.64C8 8 8 16 5.64 18.36M18.36 5.64C16 8 16 16 18.36 18.36",
		handball: "M2.3 5.3h1.4v1.4h-1.4zM20.3 5.3h1.4v1.4h-1.4zM7.5 5.3h3v1.4h-3zM13.5 5.3h3v1.4h-3zM2.3 9.5h1.4v3h-1.4zM20.3 9.5h1.4v3h-1.4zM2.3 15.5h1.4v2.2h-1.4zM20.3 15.5h1.4v2.2h-1.4zM14.3 10.6a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0",
		rugby: "M6 3v18M18 3v18M6 14h12M8.54 9.5a4 2.4-30 1 0 6.92-4a4 2.4-30 1 0-6.92 4",
		football: "M4.5 19.5A13 13 0 0 1 19.5 4.5A13 13 0 0 1 4.5 19.5M9.5 14.5l5-5M9.6 12.6l1.8 1.8M11.1 11.1l1.8 1.8M12.6 9.6l1.8 1.8",
		ice_hockey: "M5 3l9.5 13.5H19M19 3L9.5 16.5H5M9 20a3 1.2 0 1 0 6 0a3 1.2 0 1 0-6 0M9 20v1.2a3 1.2 0 0 0 6 0V20",
		volleyball: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 12Q15.86 7.4 12 3M12 12Q14.05 17.64 19.79 16.5M12 12Q6.09 10.96 4.21 16.5",
		cricket: "M6 7v14M10 7v14M14 7v14M6 5h3.5M10.5 5h3.5M16.5 18.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
		baseball: "M4.43 18.43L11.59 9.59L17.59 3.59A2 2 0 0 1 20.41 6.41L14.41 12.41L5.57 19.57ZM3.28 18.88L5.12 20.72M4 7.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
		other: "M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
		crosshair: "M5 12a7 7 0 1 0 14 0a7 7 0 1 0-14 0M12 2v5M12 17v5M2 12h5M17 12h5M12 12h.01",
		swords: "M4 4h3l9 9-3 3-9-9zM11.5 17.5l6-6M15.5 15.5L19 19M18 20l2-2M20 4h-3l-9 9 3 3 9-9zM12.5 17.5l-6-6M8.5 15.5L5 19M6 20l-2-2",
		gem: "M6 4h12l3 5-9 11L3 9zM3 9h18M9 4L7.5 9L12 20M15 4l1.5 5L12 20",
		sliders: "M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
		league: "M7 4h10v5a5 5 0 0 1-10 0V4zM7 5.5H4.5v1A3.5 3.5 0 0 0 7.6 10M17 5.5h2.5v1a3.5 3.5 0 0 1-3.1 3.5M12 14v6M8.5 20h7",
		season: "M6 6h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM4 10.5h16M8.5 4v4M15.5 4v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01",
		team: "M12 3l7 2.5V11c0 4.5-3 8-7 10c-4-2-7-5.5-7-10V5.5zM12 3v18",
		player: "M8.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5",
		staff: "M9 4H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M9 3h6v3H9zM8.5 11h7M8.5 14.5h7M8.5 18h4",
		official: "M4 6h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM6.5 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5.5 16c.5-1.2 1.5-1.8 3-1.8s2.5.6 3 1.8M14 10h4.5M14 13h4.5",
		venue: "M12 21c-3.5-3.6-6.5-7-6.5-11a6.5 6.5 0 0 1 13 0c0 4-3 7.4-6.5 11zM9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
		tournament: "M3 4h5v5H3M3 15h5v5H3M8 6.5h4M8 17.5h4M12 6.5v11M12 12h9",
		groups: "M5 4h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM14 4h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM5 13h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM14 13h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z",
		game: "M5 5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 16v3M16 16v3M6.5 8.5h3.5v4H6.5zM14 8.5h3.5v4H14zM12 9.5h.01M12 11.5h.01",
		standing: "M2 21h20M4 21v-7h5M9 21V9h6v12M15 21v-5h5v5M11.5 12.5l1-.8v4",
		stats: "M4 20h16M6 20v-6h3v6M10.5 20V6h3v14M15 20v-9h3v9",
		events: "M9 9H20v4h-6.1A5 5 0 1 1 9 9zM7.5 14a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
		sample: "M9 3h6M10 3v6l-5.4 9.4A1.7 1.7 0 0 0 6.1 21h11.8a1.7 1.7 0 0 0 1.5-2.6L14 9V3M7.2 15h9.6",
		"import": "M12 3v12M7 10l5 5l5-5M4 17v3h16v-3",
		clock: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3.5 2",
		media: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3 16.5l5-5l4.5 4.5l2.5-2.5l6 6M14.5 9.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
		map: "M3 6.5l6-2.5l6 2.5l6-2.5v13.5l-6 2.5l-6-2.5l-6 2.5zM9 4v13.5M15 6.5V20",
		formation: "M4 3h16v18H4zM4 12h16M10.5 6.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M6.5 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M14.5 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M8.5 16a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M12.5 16a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
		link: "M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1",
		shirt: "M9 3h6a3 3 0 0 1-6 0zM9 3L4 5.5l1.6 4L8 8.6V21h8V8.6l2.4.9l1.6-4L15 3",
		medal: "M8 3h8M8 3l2.6 7.3M16 3l-2.6 7.3M7 15a5 5 0 1 0 10 0a5 5 0 1 0-10 0M11 14.2l1.2-1v4",
		share: "M15 6a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M4 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M15 18a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M8.7 10.8l6.6-3.6M8.7 13.2l6.6 3.6",
		palette: "M12 3a9 9 0 1 0 0 18c1 0 1.7-.8 1.7-1.7c0-.4-.2-.8-.4-1.1c-.3-.3-.4-.7-.4-1.1c0-.9.8-1.7 1.7-1.7H17a4 4 0 0 0 4-4c0-4.6-4-8.4-9-8.4zM7 11.5a1 1 0 1 0 2 0a1 1 0 1 0-2 0M10 7.5a1 1 0 1 0 2 0a1 1 0 1 0-2 0M14.5 8a1 1 0 1 0 2 0a1 1 0 1 0-2 0",
		text: "M4 7V5h12v2M10 5v14M7.5 19h5M15.5 13H20M15.5 17H20",
		code: "M8 8l-4 4l4 4M16 8l4 4l-4 4M13.5 5.5l-3 13",
		megamenu: "M3 5h18v4H3zM6 9v10h12V9M9 12.5h6M9 15.5h4",
		fields: "M4 6h11M4 11h11M4 16h6M18 13v6M15 16h6",
		check: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M8 12.5l2.7 2.7L16.5 9.5",
		todo: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0",
		sidebar: "M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM15 4v16M17.5 8h1M17.5 11h1M17.5 14h1",
		hook: "M15 4.5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 6.5V13a6 6 0 0 1-12 0V8.5l4 3.5",
		blocks: "M5 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM15 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM5 14h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM17 14v6M14 17h6",
		aussie_rules: "M4 21V10M9.5 21V4M14.5 21V4M20 21V10M10.4 15.5a1.6 2.4 0 1 0 3.2 0a1.6 2.4 0 1 0-3.2 0",
		water_polo: "M7.5 8a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0M7.7 6.8c2.4.7 6.2.7 8.6 0M12 3.5c-1.6 1.8-1.6 7.2 0 9M3 17c1.5 0 1.5-1 3-1s1.5 1 3 1s1.5-1 3-1s1.5 1 3 1s1.5-1 3-1s1.5 1 3 1M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1s1.5-1 3-1s1.5 1 3 1s1.5-1 3-1s1.5 1 3 1",
		netball: "M19 4v17M17 21h4M17 5h2M5 5a6 1.8 0 1 0 12 0a6 1.8 0 1 0-12 0M5.5 5.8L8 12h6l2.5-6.2M9.5 6.8L10.5 12M12.5 6.8L12 12",
		floorball: "M18.5 3L11 13.5M11 13.5L9.6 17.2a1.2 1.2 0 0 1-1.1.8H4.2a1 1 0 0 1-.9-1.4l1.1-2.2a1.2 1.2 0 0 1 1.1-.7H11M14.3 18a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0M16.4 16.9h.01M18.6 16.9h.01M16.4 19.1h.01M18.6 19.1h.01",
		lacrosse: "M4 20l9-9M13 11c-1-3 0-6.5 2.5-8c2-1.2 5 .5 5.5 3c.5 2.8-2 5-5 5.5c-1 .2-2.2 0-3-.5zM15 5.5l3 3M14.6 8.4l2.6-2.6M4.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
		field_hockey: "M15 3L8.5 17.5c-.5 1.2-1.6 2-2.9 2H5a2 2 0 0 1 0-4h1M15.5 18.5a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
		cs: "M5 12a7 7 0 1 0 14 0a7 7 0 1 0-14 0M12 2v5M12 17v5M2 12h5M17 12h5M12 12h.01",
		dota2: "M4 4h3l9 9-3 3-9-9zM11.5 17.5l6-6M15.5 15.5L19 19M18 20l2-2M20 4h-3l-9 9 3 3 9-9zM12.5 17.5l-6-6M8.5 15.5L5 19M6 20l-2-2",
		lol: "M6 4h12l3 5-9 11L3 9zM3 9h18M9 4L7.5 9L12 20M15 4l1.5 5L12 20",
		lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
		live: "M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"
	};
	// src/vue/admin-sport-setup/components/SlIcon.vue
	var _hoisted_1$8 = ["width", "height"];
	var _hoisted_2$7 = ["d"];
	var _sfc_main$7 = {
		__name: "SlIcon",
		props: {
			name: {
				type: String,
				default: ""
			},
			size: {
				type: Number,
				default: 24
			}
		},
		setup(__props) {
			/**
			* Glyph from the SL icon set (board 1b: 24px grid, 1.5px line, no fill, currentColor).
			* `name` is an icon name or a stored sport slug (`Sports_Leagues_Config::get_sports_available()`).
			* The paths live in `sports-leagues/admin/data/icons.json`, shared with `Sports_Leagues_Admin_UI::icon()`.
			*/
			const props = __props;
			const path = (0, vue.computed)(() => icons_default[props.name] || icons_default.todo);
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					width: __props.size,
					height: __props.size,
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "1.5",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true",
					focusable: "false"
				}, [(0, vue.createElementVNode)("path", { d: path.value }, null, 8, _hoisted_2$7)], 8, _hoisted_1$8);
			};
		}
	};
	// src/vue/admin-standing/columnsOrder.js
	var columnsOrder = [
		{
			slug: "played",
			display: true
		},
		{
			slug: "all_win",
			display: true
		},
		{
			slug: "ft_win",
			display: true
		},
		{
			slug: "ov_win",
			display: true
		},
		{
			slug: "pen_win",
			display: true
		},
		{
			slug: "draw",
			display: true
		},
		{
			slug: "all_loss",
			display: true
		},
		{
			slug: "ft_loss",
			display: true
		},
		{
			slug: "ov_loss",
			display: true
		},
		{
			slug: "pen_loss",
			display: true
		},
		{
			slug: "sf",
			display: true
		},
		{
			slug: "sa",
			display: true
		},
		{
			slug: "sd",
			display: true
		},
		{
			slug: "ratio",
			display: true
		},
		{
			slug: "bpts",
			display: true
		},
		{
			slug: "pts",
			display: true
		}
	];
	// src/vue/admin-standing/columnsMiniOrder.js
	var columnsMiniOrder = [
		{
			slug: "played",
			display: true
		},
		{
			slug: "all_win",
			display: true
		},
		{
			slug: "ft_win",
			display: false
		},
		{
			slug: "ov_win",
			display: false
		},
		{
			slug: "pen_win",
			display: false
		},
		{
			slug: "draw",
			display: true
		},
		{
			slug: "all_loss",
			display: true
		},
		{
			slug: "ft_loss",
			display: false
		},
		{
			slug: "ov_loss",
			display: false
		},
		{
			slug: "pen_loss",
			display: false
		},
		{
			slug: "sf",
			display: false
		},
		{
			slug: "sa",
			display: false
		},
		{
			slug: "sd",
			display: true
		},
		{
			slug: "ratio",
			display: true
		},
		{
			slug: "bpts",
			display: false
		},
		{
			slug: "pts",
			display: true
		}
	];
	// src/vue/admin-sport-setup/helpers/standing.js
	var FREE_RULES = [
		"all_win",
		"ft_win",
		"ov_win",
		"pen_win",
		"draw",
		"sf",
		"sd",
		"ratio",
		"pts"
	];
	var TEAMS = [
		[
			"Riverside",
			64,
			0,
			18,
			4,
			2,
			10006,
			9269
		],
		[
			"Northgate",
			61,
			0,
			21,
			3,
			3,
			9532,
			8887
		],
		[
			"Harbor City",
			51,
			0,
			31,
			5,
			2,
			9393,
			9180
		],
		[
			"Westfield",
			50,
			0,
			32,
			2,
			4,
			9578,
			9420
		],
		[
			"Lakeside",
			48,
			0,
			34,
			1,
			3,
			9396,
			9207
		]
	];
	var TEAMS_WITH_DRAWS = [
		[
			"Riverside",
			15,
			3,
			4,
			0,
			0,
			612,
			401
		],
		[
			"Northgate",
			15,
			2,
			5,
			0,
			0,
			588,
			433
		],
		[
			"Harbor City",
			13,
			4,
			5,
			0,
			0,
			547,
			462
		],
		[
			"Westfield",
			13,
			1,
			8,
			0,
			0,
			571,
			498
		],
		[
			"Lakeside",
			10,
			5,
			7,
			0,
			0,
			503,
			489
		]
	];
	var SPORTS_WITH_DRAWS = [
		"",
		"handball",
		"rugby",
		"cricket",
		"aussie_rules",
		"netball",
		"other"
	];
	var FORMS = [
		"WWWLWWLWLWWLWWWLWLWW",
		"LWWLWLWWWLWWLWWLWLWW",
		"WWLLWLWWLLWLWWLWLLWW",
		"WWWWWLWLWWLWWLWWWLWL",
		"LLWLWLWWLLWLWLLWWLWL"
	];
	var FORMS_WITH_DRAWS = [
		"WWDWLWWDWWLWWDWWLWWW",
		"LWWDWWLWWWDWLWWLWDWW",
		"WDWWLDWLWWDWWLWWDLWW",
		"WWLWWLDWLWWLWWLDWWLW",
		"DLWDWWLDWLDWWLDWLWDW"
	];
	/**
	* @param {string} sport Stored sport slug.
	* @returns {boolean} The sample teams should have draws.
	*/
	var hasDraws = (sport) => SPORTS_WITH_DRAWS.includes(sport || "");
	/**
	* The sample teams with their home / away splits (Premium's Home / Away columns).
	*
	* @param {boolean} withDraws The sport has draws.
	* @returns {Array<{name: string, all: object, home: object, away: object, form: string}>} Records: w, d, l, otw, otl, sf, sa.
	*/
	function sampleTeams(withDraws) {
		return (withDraws ? TEAMS_WITH_DRAWS : TEAMS).map((team, index) => {
			const [name, w, d, l, otw, otl, sf, sa] = team;
			const all = {
				w,
				d,
				l,
				otw,
				otl,
				sf,
				sa
			};
			const home = {
				w: Math.round(w * .53),
				d: Math.round(d / 2),
				l: Math.round(l * .4),
				otw: Math.round(otw / 2),
				otl: Math.round(otl / 2),
				sf: Math.round(sf / 2),
				sa: Math.round(sa / 2) - 40
			};
			const away = {};
			Object.keys(all).forEach((key) => {
				away[key] = all[key] - home[key];
			});
			return {
				name,
				index,
				all,
				home,
				away,
				form: (withDraws ? FORMS_WITH_DRAWS : FORMS)[index]
			};
		});
	}
	/**
	* Built-in counts of one record (a sample team's all / home / away games).
	*
	* @param {object} record { w, d, l, otw, otl, sf, sa }.
	* @param {object} config Tab config (points_* keys).
	* @returns {object} Column slug => number, the 16 built-in columns.
	*/
	function recordValues(record, config) {
		const { w, d, l, otw, otl, sf, sa } = record;
		const played = w + d + l;
		return {
			played,
			all_win: w,
			ft_win: w - otw,
			ov_win: otw,
			pen_win: 0,
			draw: d,
			all_loss: l,
			ft_loss: l - otl,
			ov_loss: otl,
			pen_loss: 0,
			sf,
			sa,
			sd: sf - sa,
			ratio: played ? w / played : 0,
			bpts: 0,
			pts: (w - otw) * num(config.points_ft_win) + otw * num(config.points_ov_win) + d * num(config.points_draw) + (l - otl) * num(config.points_ft_loss) + otl * num(config.points_ov_loss)
		};
	}
	function num(value) {
		const n = parseInt(value, 10);
		return Number.isNaN(n) ? 0 : n;
	}
	// src/vue/admin-sport-setup/helpers/standingPro.js
	/**
	* Standing Rules tab, Premium column builder (boards 5l / 5m, 0.15.0 Phase 5.4d-2b).
	*
	* The preview follows Sports_Leagues_Premium_Standing::populate_table_data() step by step: built-in and
	* team stat columns first, then calculated columns, then composed ones (in list order: a composed column
	* that reads a later composed one gets 0, as on the server). Rules sort by number, highest first unless
	* a rule says `asc`; records and head-to-head sort by their win share, as the server's `sort_vals`.
	* The delete guards match sanitize_rules_settings(): a column a rule or another column uses stays.
	*/
	var PRO_TYPES = [
		"general",
		"stats",
		"composed",
		"calculated"
	];
	var TYPE_MODS = {
		general: "p",
		stats: "s",
		composed: "m",
		calculated: "c"
	};
	var CORE_GROUPS = {
		results: [
			"played",
			"all_win",
			"ft_win",
			"ov_win",
			"pen_win",
			"draw",
			"all_loss",
			"ft_loss",
			"ov_loss",
			"pen_loss"
		],
		scores: [
			"sf",
			"sa",
			"sd",
			"ratio",
			"bpts",
			"pts"
		],
		form: [
			"last_10_w_l",
			"last_5_w_l",
			"last_10_w_d_l",
			"last_5_w_d_l",
			"streak"
		],
		records: [
			"div_record",
			"conf_record",
			"h2h_pct",
			"h2h_diff"
		]
	};
	var CALCS = [
		"sum",
		"difference",
		"ratio",
		"ratio_pr"
	];
	var CALC_OPS = {
		sum: "+",
		difference: "−",
		ratio: "÷",
		ratio_pr: "÷"
	};
	var FIELDS = [
		"field_1",
		"field_2",
		"field_3"
	];
	var STRING_KEYS = [
		"origin",
		"key",
		"abbr",
		"name",
		"visibility",
		"type",
		"layout",
		"games",
		"side",
		"field_1",
		"field_2",
		"field_3",
		"calc",
		"digits"
	];
	/**
	* One stored column with every field the tab edits, as strings (IDs too), `pin` a boolean.
	* Unknown keys stay: the server keeps them.
	*
	* @param {object} column Stored column.
	* @returns {object} Column.
	*/
	function normalizeColumn(column) {
		const out = { ...column };
		STRING_KEYS.forEach((key) => {
			out[key] = null === out[key] || void 0 === out[key] ? "" : String(out[key]);
		});
		out.id = String(column.id);
		out.pin = true === column.pin || "true" === column.pin || "1" === column.pin || 1 === column.pin;
		return out;
	}
	/**
	* A new column of a type: the fields the server reads for it, blank.
	*
	* @param {string} type Column type.
	* @param {string} id   New column ID.
	* @returns {object} Column.
	*/
	function blankColumn(type, id) {
		return normalizeColumn({
			id,
			type,
			pin: false,
			calc: "calculated" === type ? "ratio" : ""
		});
	}
	/**
	* @param {object[]} columns Columns.
	* @param {string}   id      Column ID.
	* @returns {object[]} Columns whose fields read this one.
	*/
	function columnUsers(columns, id) {
		return columns.filter((column) => ["composed", "calculated"].includes(column.type) && column.id !== id && FIELDS.some((field) => column[field] === id));
	}
	/**
	* @param {object[]} ranking Rules ({ id, order }).
	* @param {string}   id      Column ID.
	* @returns {number} Rule number (1-based), 0 when no rule uses it.
	*/
	var ruleNumber = (ranking, id) => ranking.findIndex((rule) => String(rule.id) === id) + 1;
	/**
	* Columns a ranking rule can use: built-in, team stat and calculated (composed cells hold text).
	*
	* @param {object} column Column.
	* @returns {boolean} It can rank.
	*/
	var canRank = (column) => "composed" !== column.type;
	/**
	* Columns a calculated column can count: built-in and team stat only.
	*
	* @param {object} column Column.
	* @returns {boolean} It can be counted.
	*/
	var canCount = (column) => ["general", "stats"].includes(column.type);
	/**
	* @param {object} column Column.
	* @returns {string} both | main | mini | hidden.
	*/
	function shownIn(column) {
		if ("hidden" === column.visibility) return "hidden";
		return {
			full: "main",
			mini: "mini"
		}[column.layout] || "both";
	}
	/**
	* Set Shown in: Hidden keeps the table choice for when it's shown again.
	*
	* @param {object} column Column (changed).
	* @param {string} value  both | main | mini | hidden.
	*/
	function setShownIn(column, value) {
		if ("hidden" === value) {
			column.visibility = "hidden";
			return;
		}
		column.visibility = "";
		column.layout = {
			main: "full",
			mini: "mini"
		}[value] || "";
	}
	/**
	* @param {object} column Column.
	* @param {string} table  main | mini.
	* @returns {boolean} The column prints in that table.
	*/
	var inTable = (column, table) => "hidden" !== column.visibility && ("" === column.layout || ("main" === table ? "full" : "mini") === column.layout);
	/**
	* A built-in whose short name is its key (the NBA setup's helpers store `all_win`) reads as no short name.
	* Team stats are left alone: their key is the stat ID, often the stat's name.
	*
	* @param {object} column Column.
	* @returns {string} Its real short name or ''.
	*/
	var realAbbr = (column) => column.abbr && !("general" === column.type && column.abbr === column.key) ? column.abbr : "";
	/**
	* Built-in / team stat: its source, the games and whose, when they differ from the name.
	*
	* @param {object} column  Column.
	* @param {object} options Add Column options ({ core, stats }).
	* @param {object} sr      Standing Rules tab strings.
	* @returns {string} Detail line or ''.
	*/
	function columnDetail(column, options, sr) {
		const parts = [];
		if ("general" === column.type) {
			const origin = options.core[column.key]?.origin || column.key;
			if (origin !== column.name) parts.push(origin);
		} else if ("stats" === column.type) {
			const stat = options.stats.find((item) => String(item.key) === column.key);
			parts.push("a" === column.side ? sr.opponents + ": " + (stat?.origin || column.key) : stat?.origin || column.key);
		}
		if (column.games && ["general", "stats"].includes(column.type)) parts.push(sr.games[column.games]);
		return parts.filter((part, index) => part && (index || part !== column.name)).join(" · ");
	}
	/**
	* Calculated / composed: the formula as chips (column headers) and operators.
	*
	* @param {object}   column Column.
	* @param {Function} abbrOf Column ID => its header.
	* @returns {object[]} [ { chip, v } ].
	*/
	function columnFormula(column, abbrOf) {
		if ("calculated" === column.type) {
			const parts = [
				{
					chip: true,
					v: abbrOf(column.field_1)
				},
				{
					chip: false,
					v: CALC_OPS[column.calc] || "÷"
				},
				{
					chip: true,
					v: abbrOf(column.field_2)
				}
			];
			if ("ratio_pr" === column.calc) parts.push({
				chip: false,
				v: "%"
			});
			return parts;
		}
		if ("composed" === column.type) return FIELDS.filter((field) => column[field]).flatMap((field, i) => i ? [{
			chip: false,
			v: "-"
		}, {
			chip: true,
			v: abbrOf(column[field])
		}] : [{
			chip: true,
			v: abbrOf(column[field])
		}]);
		return [];
	}
	function hash(text) {
		let h = 7;
		for (const char of String(text)) h = (h * 31 + char.charCodeAt(0)) % 100003;
		return h;
	}
	var numberFormat = (value, digits) => value.toLocaleString("en-US", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	});
	var share = (w, l) => w + l ? w / (w + l) : 0;
	/**
	* Results of the sample team's recent games, newest first, for all / home / away games.
	*
	* @param {object} team  Sample team.
	* @param {string} games '' | home | away.
	* @returns {string[]} W / D / L.
	*/
	function formOf(team, games) {
		const all = team.form.split("");
		if ("home" === games || "away" === games) return all.filter((result, index) => "home" === games === (0 === index % 2));
		return all;
	}
	/**
	* One built-in value for a sample team.
	*
	* @param {string} key    Built-in key.
	* @param {object} team   Sample team.
	* @param {string} games  '' | home | away.
	* @param {object} config Tab config (points).
	* @returns {{print: string, num: number, sort: number}} Printed value, the number a calculated column reads, the rank value.
	*/
	function builtinValue(key, team, games, config) {
		const record = team[games || "all"] || team.all;
		const counts = recordValues(record, config);
		if (key in counts) {
			const value = counts[key];
			return {
				print: "ratio" === key ? value.toFixed(3) : String(value),
				num: "ratio" === key ? Number(value.toFixed(3)) : value,
				sort: value
			};
		}
		const { w, l } = record;
		const text = (a, b, sort) => ({
			print: a + "-" + b,
			num: a,
			sort
		});
		if (key.startsWith("last_")) {
			const recent = formOf(team, games).slice(0, key.startsWith("last_5") ? 5 : 10);
			const count = (result) => recent.filter((item) => item === result).length;
			const wins = count("W");
			return {
				print: key.endsWith("w_d_l") ? [
					wins,
					count("D"),
					count("L")
				].join("-") : wins + "-" + count("L"),
				num: wins,
				sort: wins
			};
		}
		if ("streak" === key) {
			const recent = formOf(team, games);
			let run = 0;
			while (run < recent.length && recent[run] === recent[0]) run++;
			return {
				print: recent[0] + run,
				num: 0,
				sort: "W" === recent[0] ? run : -run
			};
		}
		const part = {
			div_record: .2,
			conf_record: .62,
			h2h_pct: .1
		}[key];
		if (part) {
			const pw = Math.round(w * part);
			const pl = Math.round(l * part);
			return text(pw, pl, share(pw, pl));
		}
		if ("h2h_diff" === key) {
			const diff = Math.round((record.sf - record.sa) * .08);
			return {
				print: (diff > 0 ? "+" : "") + diff,
				num: diff,
				sort: diff
			};
		}
		return {
			print: "0",
			num: 0,
			sort: 0
		};
	}
	/**
	* One team stat value for a sample team: a fixed number per game, summed over the games (as the server sums).
	*
	* @param {object} column Team stat column.
	* @param {object} team   Sample team.
	* @returns {{print: string, num: number, sort: number}} Value.
	*/
	function statValue(column, team) {
		const record = team[column.games || "all"] || team.all;
		const games = record.w + record.d + record.l;
		const perGame = 3 + hash(column.key) % 42;
		const strength = ("a" === column.side ? -1 : 1) * (2 - team.index) * .03;
		const value = Math.round(perGame * (1 + strength) * games);
		return {
			print: String(value),
			num: value,
			sort: value
		};
	}
	/**
	* A calculated value from two numbers.
	*
	* @param {object} column Calculated column.
	* @param {number} a      Field 1.
	* @param {number} b      Field 2.
	* @returns {number} Value.
	*/
	function calculate(column, a, b) {
		switch (column.calc) {
			case "sum": return a + b;
			case "difference": return a - b;
			case "ratio": return Math.trunc(b) ? a / b : 0;
			case "ratio_pr": return Math.trunc(b) ? a / b * 100 : 0;
			default: return 0;
		}
	}
	/**
	* Every column's value for one sample team, in the server's order.
	*
	* @param {object[]} columns Columns.
	* @param {object}   team    Sample team.
	* @param {object}   config  Tab config (points).
	* @returns {object} Column ID => { print, num, sort }.
	*/
	function teamCells(columns, team, config) {
		const cells = {};
		columns.forEach((column) => {
			if ("general" === column.type) cells[column.id] = builtinValue(column.key, team, column.games, config);
			else if ("stats" === column.type) cells[column.id] = statValue(column, team);
		});
		columns.forEach((column) => {
			if ("calculated" !== column.type || !CALCS.includes(column.calc) || !column.field_1 || !column.field_2) return;
			const value = calculate(column, cells[column.field_1]?.num || 0, cells[column.field_2]?.num || 0);
			const digits = parseInt(column.digits, 10) || 0;
			cells[column.id] = {
				print: numberFormat(value, digits),
				num: value,
				sort: value
			};
		});
		columns.forEach((column) => {
			if ("composed" !== column.type) return;
			const parts = FIELDS.filter((field) => parseInt(column[field], 10)).map((field) => cells[column[field]] && "0" !== cells[column[field]].print ? cells[column[field]].print : "0");
			cells[column.id] = {
				print: parts.join("-"),
				num: 0,
				sort: 0
			};
		});
		return cells;
	}
	// src/vue/admin-standing/store.js
	/**
	* Standing editor state (0.15.0 5d.3r, boards 15 / 15b / 15c): one app for free + Premium, no Pinia.
	*
	* Storage is unchanged: the form posts the same keys in the same shapes the two old apps did.
	* Free posts the core table, ranking + columns; Premium posts its `_sl_pro_*` keys instead.
	* Both post the colours and manual ordering (core's save reads them on every Save).
	* Freeze (`_sl_frozen`) sits in the Standing Table strip. The Starting Values + Notes cards post their own inputs.
	*
	* Use Global (5d.3r r.3, `_sl_use_global`): while set, the ranking + column lists are the Standing Rules tab's
	* (`payload.rules` = get_rules_settings()), so the Standing Table shows what the site shows. Custom starts from
	* that copy; Back to global drops the edits (the server drops the stored copies too).
	*/
	var payload = window._slStandingEditor || {};
	var isPremium = !!payload.isPremium && !!payload.pro && "object" === typeof payload.pro;
	var rules = payload.rules && "object" === typeof payload.rules ? payload.rules : {};
	var rulesPro = rules.pro && Array.isArray(rules.pro.columns) ? rules.pro : null;
	var clone = (value) => JSON.parse(JSON.stringify(value));
	var plainObject = (value) => value && "object" === typeof value && !Array.isArray(value) ? clone(value) : {};
	/**
	* A free column list as the old app posted it: `{ slug, display, name }`, the name from the sport's standing config.
	*
	* @param {Array|null} stored   Stored list (or the Standing Rules default), null when neither exists.
	* @param {Array}      fallback Built-in list.
	* @returns {Array}
	*/
	function freeColumns(stored, fallback) {
		const config = payload.free?.standingConfig || {};
		return clone(Array.isArray(stored) && stored.length ? stored : fallback).map((column) => ({
			...column,
			name: config[column.slug] ? config[column.slug].name : ""
		}));
	}
	/**
	* The free ranking + column lists of the Standing Rules tab, as fresh copies.
	*
	* @returns {object}
	*/
	function globalFree() {
		return {
			rankingRules: Array.isArray(rules.ranking) ? [...rules.ranking] : [],
			columnsOrder: freeColumns(rules.col_order, columnsOrder),
			columnsMiniOrder: freeColumns(rules.col_order_mini, columnsMiniOrder)
		};
	}
	/**
	* Premium's ranking + columns of the Standing Rules tab, as fresh copies (null without them).
	*
	* @returns {object|null}
	*/
	function globalPro() {
		if (!rulesPro) return null;
		return {
			rankingRules: (rulesPro.ranking || []).map((rule) => ({
				id: String(rule.id),
				text: rule.text || "",
				order: "asc" === rule.order ? "asc" : ""
			})),
			columns: rulesPro.columns.map(normalizeColumn)
		};
	}
	function freeState() {
		const free = payload.free || {};
		return {
			tableMain: Array.isArray(free.tableMain) ? clone(free.tableMain) : [],
			rankingRules: Array.isArray(free.rankingRules) ? [...free.rankingRules] : ["pts", "ratio"],
			columnsOrder: freeColumns(free.columnsOrder, columnsOrder),
			columnsMiniOrder: freeColumns(free.columnsMiniOrder, columnsMiniOrder),
			...payload.useGlobal ? globalFree() : {}
		};
	}
	function proState() {
		const pro = payload.pro;
		return {
			manualFilling: !!pro.manualFilling,
			tableMain: Array.isArray(pro.tableMain) ? clone(pro.tableMain) : [],
			rankingRules: Array.isArray(pro.rankingRules) ? clone(pro.rankingRules) : [],
			columns: Array.isArray(pro.columns) ? pro.columns.map(normalizeColumn) : [],
			partitions: plainObject(pro.partitions),
			partitionsActive: !!pro.partitionsActive,
			...payload.useGlobal ? globalPro() || {} : {}
		};
	}
	var state = (0, vue.reactive)({
		manualOrdering: !!payload.manualOrdering,
		tableColors: plainObject(payload.tableColors),
		frozen: !!payload.frozen,
		useGlobal: !!payload.useGlobal,
		free: isPremium ? null : freeState(),
		pro: isPremium ? proState() : null,
		dirty: false
	});
	/**
	* Custom: the standing keeps its own ranking + columns, starting from what it shows now.
	*/
	function makeCustom() {
		state.useGlobal = false;
	}
	/**
	* Back to global: the lists become the Standing Rules tab's again (edits dropped; Save drops the stored copies).
	*/
	function makeGlobal() {
		state.useGlobal = true;
		if (state.pro) Object.assign(state.pro, globalPro() || {});
		else if (state.free) Object.assign(state.free, globalFree());
	}
	/**
	* What the app posts besides the cards' own inputs: name => value.
	*
	* @returns {object}
	*/
	function posted() {
		const out = {
			_sl_table_colors: JSON.stringify(state.tableColors),
			_sl_manual_ordering: state.manualOrdering ? "true" : "false",
			_sl_frozen: state.frozen ? "yes" : "",
			_sl_use_global: state.useGlobal ? "yes" : ""
		};
		if (state.pro) return {
			...out,
			_sl_manual_filling: state.pro.manualFilling ? "true" : "false",
			_sl_pro_table_main: JSON.stringify(state.pro.tableMain),
			_sl_pro_ranking_rules: JSON.stringify(state.pro.rankingRules),
			_sl_pro_columns: JSON.stringify(state.pro.columns),
			_sl_pro_partitions: JSON.stringify(state.pro.partitions),
			_sl_pro_partitions_active: state.pro.partitionsActive ? "true" : "false"
		};
		return {
			...out,
			_sl_table_main: JSON.stringify(state.free.tableMain),
			_sl_ranking_rules_current: state.free.rankingRules.join(","),
			_sl_columns_order: JSON.stringify(state.free.columnsOrder),
			_sl_columns_mini_order: JSON.stringify(state.free.columnsMiniOrder)
		};
	}
	// src/vue/admin-standing/components/StandingTable.vue
	var _hoisted_1$7 = {
		id: "sl-std-table",
		class: "sl-te-card sl-stt"
	};
	var _hoisted_2$6 = { class: "sl-te-ch" };
	var _hoisted_3$6 = { class: "sl-te-ci" };
	var _hoisted_4$6 = { class: "sl-stt-strip" };
	var _hoisted_5$6 = { key: 0 };
	var _hoisted_6$6 = ["aria-checked"];
	var _hoisted_7$6 = {
		key: 1,
		class: "is-dis"
	};
	var _hoisted_8$6 = {
		type: "button",
		class: "sl-te-toggle",
		role: "switch",
		"aria-checked": "false",
		disabled: ""
	};
	var _hoisted_9$6 = ["aria-checked"];
	var _hoisted_10$6 = ["aria-checked"];
	var _hoisted_11$6 = { class: "sl-stt-frz" };
	var _hoisted_12$6 = ["aria-checked", "aria-label"];
	var _hoisted_13$6 = { "aria-hidden": "true" };
	var _hoisted_14$6 = {
		key: 0,
		class: "sl-stt-confs"
	};
	var _hoisted_15$5 = { class: "sl-stt-cnote" };
	var _hoisted_16$5 = ["href"];
	var _hoisted_17$4 = {
		key: 1,
		class: "sl-stt-confs is-unset"
	};
	var _hoisted_18$4 = ["href"];
	var _hoisted_19$4 = {
		key: 2,
		class: "sl-stt-none"
	};
	var _hoisted_20$4 = ["aria-label"];
	var _hoisted_21$4 = {
		class: "sl-stt-r is-h",
		role: "row"
	};
	var _hoisted_22$4 = {
		class: "sl-stt-lead",
		role: "columnheader"
	};
	var _hoisted_23$4 = ["title"];
	var _hoisted_24$4 = {
		class: "sl-stt-cd",
		role: "columnheader"
	};
	var _hoisted_25$3 = {
		class: "sl-stt-cd",
		role: "columnheader"
	};
	var _hoisted_26$3 = {
		key: 1,
		role: "columnheader"
	};
	var _hoisted_27$3 = { class: "screen-reader-text" };
	var _hoisted_28$3 = {
		class: "sl-stt-lead",
		role: "cell"
	};
	var _hoisted_29$2 = [
		"aria-label",
		"title",
		"aria-expanded",
		"onClick"
	];
	var _hoisted_30$2 = { class: "sl-stt-pl" };
	var _hoisted_31$2 = ["src"];
	var _hoisted_32$2 = { class: "sl-stt-tn" };
	var _hoisted_33$2 = ["onUpdate:modelValue", "aria-label"];
	var _hoisted_34$2 = {
		class: "sl-stt-cd",
		role: "cell"
	};
	var _hoisted_35$2 = [
		"onUpdate:modelValue",
		"aria-label",
		"onChange"
	];
	var _hoisted_36$2 = { value: "" };
	var _hoisted_37$2 = ["value"];
	var _hoisted_38$2 = {
		class: "sl-stt-cd",
		role: "cell"
	};
	var _hoisted_39$2 = ["onUpdate:modelValue", "aria-label"];
	var _hoisted_40$2 = { value: "" };
	var _hoisted_41$2 = ["value"];
	var _hoisted_42$2 = {
		key: 1,
		class: "sl-stt-mv",
		role: "cell"
	};
	var _hoisted_43$2 = [
		"disabled",
		"aria-label",
		"onClick"
	];
	var _hoisted_44$2 = [
		"disabled",
		"aria-label",
		"onClick"
	];
	var _hoisted_45$2 = { class: "sl-stt-sum" };
	var _hoisted_46$2 = { class: "sl-stt-sumn" };
	var _hoisted_47$2 = {
		key: 1,
		class: "sl-stt-sumn is-empty"
	};
	var _hoisted_48$2 = ["aria-label"];
	var _hoisted_49$2 = { class: "sl-stt-pop-h" };
	var _hoisted_50$2 = ["aria-label"];
	var _hoisted_51$2 = ["data-label"];
	var _hoisted_52$2 = ["data-label"];
	var _hoisted_53$2 = { class: "sl-stt-sws" };
	var _hoisted_54$2 = [
		"aria-label",
		"title",
		"aria-pressed",
		"onClick"
	];
	var _hoisted_55$2 = ["value", "aria-label"];
	var _hoisted_56$2 = { class: "sl-stt-pop-n" };
	var _hoisted_57$2 = { class: "sl-stt-pop-a" };
	var _hoisted_58$2 = ["disabled"];
	var POP_WIDTH = 312;
	var _sfc_main$6 = {
		__name: "StandingTable",
		setup(__props) {
			/**
			* The calculated table as the site shows it, with every column (none dropped to fit: Manual Filling
			* must reach every value), the team cell pinned and the rest scrolling sideways (owner, board 15).
			*
			* Writes the shared store only: `manualOrdering`, `tableColors`, `frozen`, Premium `manualFilling`,
			* `tableMain` (typed values, places), `partitions` + `partitionsActive`. Storage shapes unchanged:
			* free rows `{ team_id, place, <slug>: value }`, Premium rows `{ team_id, place, cols: { <column id>: value } }`.
			*/
			const COLOURS = [
				"primary",
				"secondary",
				"success",
				"warning",
				"danger",
				"info"
			];
			const s = payload.strings || {};
			const urls = payload.urls || {};
			const teams = payload.teams || [];
			const pro = state.pro;
			const stageName = payload.header?.stage || "";
			const byId = Object.fromEntries(teams.map((t) => [String(t.id), t]));
			function team(id) {
				return byId[String(id)] || {
					id,
					name: "#" + id,
					logo: ""
				};
			}
			/**
			* Fills `%s` / `%d` / `%1$s` placeholders in order.
			*
			* @param {string} text
			* @param {...*}   args
			* @returns {string}
			*/
			function fmt(text, ...args) {
				let next = 0;
				return String(text || "").replace(/%(?:(\d)\$)?[sd]/g, (match, position) => String(args[position ? position - 1 : next++] ?? ""));
			}
			const filling = (0, vue.computed)(() => !!pro?.manualFilling);
			const autoPosition = (0, vue.computed)(() => !filling.value && !state.manualOrdering);
			const arrows = (0, vue.computed)(() => !autoPosition.value && !state.frozen);
			const hint = (0, vue.computed)(() => {
				if (state.frozen) return {
					cls: "is-frz",
					icon: "dashicons-lock",
					text: payload.header?.sportspress ? s.hintFrozen + " " + s.hintFrozenSp : s.hintFrozen
				};
				if (filling.value) return {
					cls: "is-man",
					icon: "dashicons-edit",
					text: s.hintFilling
				};
				if (!autoPosition.value) return {
					cls: "is-man",
					icon: "dashicons-sort",
					text: s.hintOrdering
				};
				return {
					cls: "",
					icon: "dashicons-info-outline",
					text: s.hintAuto
				};
			});
			const rows = (0, vue.computed)(() => pro ? pro.tableMain : state.free.tableMain);
			const columns = (0, vue.computed)(() => {
				if (pro) {
					const rank = String(pro.rankingRules[0]?.id ?? "");
					return pro.columns.filter((c) => "hidden" !== c.visibility).map((c) => ({
						key: String(c.id),
						abbr: c.abbr || c.name,
						name: c.name || c.abbr,
						rank: String(c.id) === rank
					}));
				}
				const config = payload.free?.standingConfig || {};
				const rank = state.free.rankingRules[0] || "";
				return state.free.columnsOrder.filter((c) => c.display).map((c) => ({
					key: c.slug,
					abbr: config[c.slug]?.abbr || c.slug,
					name: config[c.slug]?.name || c.name || c.slug,
					rank: c.slug === rank
				}));
			});
			function value(row, column) {
				return (pro ? row.cols?.[column.key] : row[column.key]) ?? "";
			}
			(0, vue.watch)(filling, (on) => {
				if (on) rows.value.forEach((row) => {
					if (!row.cols || "object" !== typeof row.cols || Array.isArray(row.cols)) row.cols = {};
				});
			}, { immediate: true });
			const template = (0, vue.computed)(() => [
				"var(--sl-stt-lead)",
				columns.value.length ? "repeat(" + columns.value.length + ", var(--sl-stt-vw))" : "",
				partitionsOn.value ? "var(--sl-stt-cdw) var(--sl-stt-cdw)" : "",
				arrows.value ? "64px" : "",
				"var(--sl-stt-end)"
			].filter(Boolean).join(" "));
			function move(index, step) {
				const list = rows.value;
				const target = index + step;
				if (target < 0 || target >= list.length) return;
				const [row] = list.splice(index, 1);
				list.splice(target, 0, row);
				list.forEach((item, i) => {
					item.place = i + 1;
				});
			}
			const scrollEl = (0, vue.ref)(null);
			const hasMore = (0, vue.ref)(false);
			let resizeObserver = null;
			(0, vue.watch)(scrollEl, (el, old) => {
				if (!resizeObserver && window.ResizeObserver) resizeObserver = new ResizeObserver(measure);
				old && resizeObserver?.unobserve(old);
				el && resizeObserver?.observe(el);
			});
			function measure() {
				const el = scrollEl.value;
				hasMore.value = !!el && el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
			}
			(0, vue.watch)([
				() => rows.value.length,
				columns,
				() => pro?.partitionsActive,
				arrows
			], () => (0, vue.nextTick)(measure));
			const options = payload.pro?.partitionOptions || {};
			const conferenceNames = Object.keys(options);
			const partitionsOn = (0, vue.computed)(() => !!pro?.partitionsActive && conferenceNames.length > 0);
			const partitionsUnset = (0, vue.computed)(() => !!pro?.partitionsActive && !conferenceNames.length);
			if (pro) teams.forEach((t) => {
				if (!pro.partitions[t.id]) pro.partitions[t.id] = {
					c: "",
					d: ""
				};
			});
			function partition(teamId) {
				if (!pro.partitions[teamId]) pro.partitions[teamId] = {
					c: "",
					d: ""
				};
				return pro.partitions[teamId];
			}
			function divisions(teamId) {
				const list = options[partition(teamId).c];
				return Array.isArray(list) ? list : [];
			}
			function onConference(teamId) {
				const entry = partition(teamId);
				if (entry.d && !divisions(teamId).includes(entry.d)) entry.d = "";
			}
			function togglePartitions() {
				pro.partitionsActive = !pro.partitionsActive;
				if (pro.partitionsActive) {
					const fromTeams = payload.pro?.teamsPartitions || {};
					teams.forEach((t) => {
						const entry = partition(t.id);
						if (!entry.c && !entry.d && fromTeams[t.id]) {
							entry.c = fromTeams[t.id].c || "";
							entry.d = fromTeams[t.id].d || "";
						}
					});
				}
			}
			const conferences = (0, vue.computed)(() => conferenceNames.map((name) => ({
				name,
				count: rows.value.filter((row) => pro.partitions[row.team_id]?.c === name).length
			})));
			const isHex = (colour) => "string" === typeof colour && "#" === colour.charAt(0);
			function colourOf(row) {
				const byTeam = state.tableColors["t" + row.team_id];
				return byTeam ? {
					value: byTeam,
					team: true
				} : {
					value: state.tableColors["p" + row.place] || "",
					team: false
				};
			}
			function rowClass(row) {
				const { value: colour } = colourOf(row);
				return colour && !isHex(colour) ? "is-" + colour : "";
			}
			function rowStyle(row) {
				const { value: colour } = colourOf(row);
				return isHex(colour) ? { backgroundColor: colour } : null;
			}
			function swatchClass(item) {
				return [
					"sl-stt-sw",
					item.value ? isHex(item.value) ? "" : "is-" + item.value : "is-none",
					{ "is-team": item.value && item.team }
				];
			}
			function swatchStyle(colour) {
				return isHex(colour) ? { backgroundColor: colour } : null;
			}
			function colourName(colour) {
				return isHex(colour) ? fmt(s.customHex, colour) : s.colours?.[colour] || colour;
			}
			function chipLabel(row) {
				const { value: colour, team: byTeam } = colourOf(row);
				const name = team(row.team_id).name;
				return colour ? fmt(s.chipColour, name, colourName(colour), byTeam ? s.byTeam : s.byPlace) : fmt(s.chipNone, name);
			}
			function chipTitle(row) {
				const { value: colour, team: byTeam } = colourOf(row);
				if (!colour) return s.chipAdd;
				return byTeam ? s.chipTeam : fmt(s.chipPlace, row.place);
			}
			const summary = (0, vue.computed)(() => {
				const colours = state.tableColors;
				const out = [];
				const places = Object.keys(colours).filter((k) => "p" === k.charAt(0) && colours[k]).map((k) => Number(k.slice(1))).sort((a, b) => a - b);
				const runs = [];
				places.forEach((n) => {
					const last = runs[runs.length - 1];
					if (last && last.to === n - 1 && last.value === colours["p" + n]) last.to = n;
					else runs.push({
						from: n,
						to: n,
						value: colours["p" + n]
					});
				});
				runs.forEach((run) => out.push({
					key: "p" + run.from,
					value: run.value,
					team: false,
					label: (run.from === run.to ? fmt(s.placeN, run.from) : fmt(s.placesRange, run.from, run.to)) + " " + colourName(run.value)
				}));
				Object.keys(colours).filter((k) => "t" === k.charAt(0) && colours[k]).forEach((k) => out.push({
					key: k,
					value: colours[k],
					team: true,
					label: team(k.slice(1)).name + " " + colourName(colours[k])
				}));
				return out;
			});
			const pop = (0, vue.reactive)({
				open: false,
				teamId: null,
				by: "place",
				top: 0,
				left: 0
			});
			const popEl = (0, vue.ref)(null);
			const chips = {};
			function setChip(teamId, el) {
				if (el) chips[teamId] = el;
				else delete chips[teamId];
			}
			const popRow = (0, vue.computed)(() => rows.value.find((row) => row.team_id === pop.teamId) || null);
			const popKey = (0, vue.computed)(() => popRow.value ? "team" === pop.by ? "t" + popRow.value.team_id : "p" + popRow.value.place : "");
			const popValue = (0, vue.computed)(() => popKey.value ? state.tableColors[popKey.value] || "" : "");
			function place() {
				const chip = chips[pop.teamId];
				if (!chip) return;
				const rect = chip.getBoundingClientRect();
				const maxLeft = document.documentElement.clientWidth - POP_WIDTH - 8;
				pop.top = Math.round(rect.bottom + window.scrollY + 4);
				pop.left = Math.round(Math.max(8, Math.min(rect.left, maxLeft)) + window.scrollX);
			}
			function togglePop(row) {
				if (pop.open && pop.teamId === row.team_id) {
					closePop(true);
					return;
				}
				pop.teamId = row.team_id;
				pop.by = colourOf(row).team ? "team" : "place";
				pop.open = true;
				place();
				(0, vue.nextTick)(() => popEl.value?.querySelector("input:checked")?.focus());
			}
			function closePop(focusChip = false) {
				const chip = chips[pop.teamId];
				pop.open = false;
				if (focusChip && chip) chip.focus();
			}
			function setColour(colour) {
				if (!popKey.value) return;
				if (colour) state.tableColors[popKey.value] = colour;
				else delete state.tableColors[popKey.value];
			}
			function onOutside(event) {
				if (!pop.open) return;
				const chip = chips[pop.teamId];
				if (popEl.value?.contains(event.target) || chip?.contains(event.target)) return;
				closePop();
			}
			function onResize() {
				measure();
				if (pop.open) place();
			}
			(0, vue.watch)(() => popRow.value?.place, () => pop.open && (0, vue.nextTick)(place));
			(0, vue.onMounted)(() => {
				document.addEventListener("mousedown", onOutside);
				window.addEventListener("resize", onResize);
				(0, vue.nextTick)(measure);
			});
			(0, vue.onBeforeUnmount)(() => {
				document.removeEventListener("mousedown", onOutside);
				window.removeEventListener("resize", onResize);
				resizeObserver?.disconnect();
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$7, [
					(0, vue.createElementVNode)("div", _hoisted_2$6, [(0, vue.createElementVNode)("span", _hoisted_3$6, [(0, vue.createVNode)(_sfc_main$7, {
						name: "standing",
						size: 20
					})]), (0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(s).standingTable), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_4$6, [
						!filling.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_5$6, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-te-toggle",
							role: "switch",
							"aria-checked": autoPosition.value ? "true" : "false",
							onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(state).manualOrdering = !(0, vue.unref)(state).manualOrdering)
						}, [_cache[9] || (_cache[9] = (0, vue.createElementVNode)("i", null, null, -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).autoPosition), 1)], 8, _hoisted_6$6)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_7$6, [(0, vue.createElementVNode)("button", _hoisted_8$6, [_cache[10] || (_cache[10] = (0, vue.createElementVNode)("i", null, null, -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).autoPosition), 1)])])),
						(0, vue.unref)(pro) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.createElementVNode)("span", null, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-te-toggle",
							role: "switch",
							"aria-checked": filling.value ? "false" : "true",
							onClick: _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(pro).manualFilling = !(0, vue.unref)(pro).manualFilling)
						}, [_cache[11] || (_cache[11] = (0, vue.createElementVNode)("i", null, null, -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).autoFilling), 1)], 8, _hoisted_9$6)]), (0, vue.createElementVNode)("span", null, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-te-toggle",
							role: "switch",
							"aria-checked": (0, vue.unref)(pro).partitionsActive ? "true" : "false",
							onClick: togglePartitions
						}, [_cache[12] || (_cache[12] = (0, vue.createElementVNode)("i", null, null, -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).partitions), 1)], 8, _hoisted_10$6)])], 64)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("span", _hoisted_11$6, [
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-toggle",
								role: "switch",
								"aria-checked": (0, vue.unref)(state).frozen ? "true" : "false",
								"aria-label": (0, vue.unref)(s).freezeLabel,
								onClick: _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(state).frozen = !(0, vue.unref)(state).frozen)
							}, [..._cache[13] || (_cache[13] = [(0, vue.createElementVNode)("i", null, null, -1)])], 8, _hoisted_12$6),
							_cache[14] || (_cache[14] = (0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-lock",
								"aria-hidden": "true"
							}, null, -1)),
							(0, vue.createElementVNode)("span", _hoisted_13$6, (0, vue.toDisplayString)((0, vue.unref)(s).freeze), 1)
						])
					]),
					(0, vue.createElementVNode)("p", { class: (0, vue.normalizeClass)(["sl-stt-hint", hint.value.cls]) }, [(0, vue.createElementVNode)("span", {
						class: (0, vue.normalizeClass)("dashicons " + hint.value.icon),
						"aria-hidden": "true"
					}, null, 2), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(hint.value.text), 1)], 2),
					partitionsOn.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_14$6, [
						(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(s).conferences), 1),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(conferences.value, (conf) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: conf.name,
								class: "sl-stt-cchip"
							}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(conf.name) + " ", 1), (0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(conf.count), 1)]);
						}), 128)),
						(0, vue.createElementVNode)("span", _hoisted_15$5, [(0, vue.createTextVNode)((0, vue.toDisplayString)(fmt((0, vue.unref)(s).conferencesFrom, (0, vue.unref)(stageName))), 1), (0, vue.unref)(urls).stage ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
							key: 0,
							href: (0, vue.unref)(urls).stage
						}, (0, vue.toDisplayString)((0, vue.unref)(s).editStage), 9, _hoisted_16$5)) : (0, vue.createCommentVNode)("", true)])
					])) : partitionsUnset.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_17$4, [
						_cache[15] || (_cache[15] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-info",
							"aria-hidden": "true"
						}, null, -1)),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(fmt((0, vue.unref)(s).conferencesUnset, (0, vue.unref)(stageName))), 1),
						(0, vue.unref)(urls).stage ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
							key: 0,
							href: (0, vue.unref)(urls).stage
						}, (0, vue.toDisplayString)((0, vue.unref)(s).editStage), 9, _hoisted_18$4)) : (0, vue.createCommentVNode)("", true)
					])) : (0, vue.createCommentVNode)("", true),
					!rows.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_19$4, [
						_cache[16] || (_cache[16] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-editor-table",
							"aria-hidden": "true"
						}, null, -1)),
						(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(s).notCalculatedTitle), 1),
						(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)(fmt((0, vue.unref)(s).notCalculatedText, (0, vue.unref)(teams).length)), 1)
					])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-stt-twr", { "has-more": hasMore.value }]) }, [(0, vue.createElementVNode)("div", {
						ref_key: "scrollEl",
						ref: scrollEl,
						class: "sl-stt-tw",
						onScrollPassive: measure
					}, [(0, vue.createElementVNode)("div", {
						class: (0, vue.normalizeClass)(["sl-stt-t", { "is-pro": (0, vue.unref)(pro) }]),
						role: "table",
						"aria-label": (0, vue.unref)(s).standingTable,
						style: (0, vue.normalizeStyle)({ "--sl-stt-tpl": template.value })
					}, [(0, vue.createElementVNode)("div", _hoisted_21$4, [
						(0, vue.createElementVNode)("span", _hoisted_22$4, [_cache[17] || (_cache[17] = (0, vue.createElementVNode)("span", { class: "sl-stt-pl" }, "#", -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).team), 1)]),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(columns.value, (column) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: column.key,
								class: (0, vue.normalizeClass)(["sl-stt-v", { "is-rank": column.rank }]),
								role: "columnheader",
								title: column.name
							}, (0, vue.toDisplayString)(column.abbr), 11, _hoisted_23$4);
						}), 128)),
						partitionsOn.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("span", _hoisted_24$4, (0, vue.toDisplayString)((0, vue.unref)(s).conference), 1), (0, vue.createElementVNode)("span", _hoisted_25$3, (0, vue.toDisplayString)((0, vue.unref)(s).division), 1)], 64)) : (0, vue.createCommentVNode)("", true),
						arrows.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_26$3, [(0, vue.createElementVNode)("span", _hoisted_27$3, (0, vue.toDisplayString)((0, vue.unref)(s).move), 1)])) : (0, vue.createCommentVNode)("", true)
					]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (row, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: row.team_id,
							class: (0, vue.normalizeClass)([
								"sl-stt-r",
								rowClass(row),
								{ "is-open": pop.open && pop.teamId === row.team_id }
							]),
							style: (0, vue.normalizeStyle)(rowStyle(row)),
							role: "row"
						}, [
							(0, vue.createElementVNode)("span", _hoisted_28$3, [
								(0, vue.createElementVNode)("button", {
									ref_for: true,
									ref: (el) => setChip(row.team_id, el),
									type: "button",
									class: (0, vue.normalizeClass)(["sl-stt-chip", { "is-open": pop.open && pop.teamId === row.team_id }]),
									"aria-label": chipLabel(row),
									title: chipTitle(row),
									"aria-haspopup": "dialog",
									"aria-expanded": pop.open && pop.teamId === row.team_id ? "true" : "false",
									onClick: ($event) => togglePop(row)
								}, [(0, vue.createElementVNode)("span", {
									class: (0, vue.normalizeClass)(swatchClass(colourOf(row))),
									style: (0, vue.normalizeStyle)(swatchStyle(colourOf(row).value))
								}, null, 6), (0, vue.createElementVNode)("span", _hoisted_30$2, (0, vue.toDisplayString)(row.place), 1)], 10, _hoisted_29$2),
								team(row.team_id).logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
									key: 0,
									src: team(row.team_id).logo,
									alt: ""
								}, null, 8, _hoisted_31$2)) : (0, vue.createCommentVNode)("", true),
								(0, vue.createElementVNode)("span", _hoisted_32$2, (0, vue.toDisplayString)(team(row.team_id).name), 1)
							]),
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(columns.value, (column) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: column.key,
									class: (0, vue.normalizeClass)(["sl-stt-v", { "is-rank": column.rank }]),
									role: "cell"
								}, [filling.value ? (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
									key: 0,
									"onUpdate:modelValue": ($event) => row.cols[column.key] = $event,
									type: "text",
									class: (0, vue.normalizeClass)(["sl-stt-i", { "is-wide": String(row.cols[column.key] ?? "").length > 4 }]),
									"aria-label": column.name + ", " + team(row.team_id).name
								}, null, 10, _hoisted_33$2)), [[vue.vModelText, row.cols[column.key]]]) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(value(row, column)), 1)], 64))], 2);
							}), 128)),
							partitionsOn.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("span", _hoisted_34$2, [(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								"onUpdate:modelValue": ($event) => partition(row.team_id).c = $event,
								class: "sl-stt-sel",
								"aria-label": fmt((0, vue.unref)(s).conferenceOf, team(row.team_id).name),
								onChange: ($event) => onConference(row.team_id)
							}, [(0, vue.createElementVNode)("option", _hoisted_36$2, (0, vue.toDisplayString)((0, vue.unref)(s).none), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(conferenceNames), (conf) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: conf,
									value: conf
								}, (0, vue.toDisplayString)(conf), 9, _hoisted_37$2);
							}), 128))], 40, _hoisted_35$2), [[vue.vModelSelect, partition(row.team_id).c]])]), (0, vue.createElementVNode)("span", _hoisted_38$2, [(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								"onUpdate:modelValue": ($event) => partition(row.team_id).d = $event,
								class: "sl-stt-sel",
								"aria-label": fmt((0, vue.unref)(s).divisionOf, team(row.team_id).name)
							}, [(0, vue.createElementVNode)("option", _hoisted_40$2, (0, vue.toDisplayString)((0, vue.unref)(s).none), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(divisions(row.team_id), (division) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: division,
									value: division
								}, (0, vue.toDisplayString)(division), 9, _hoisted_41$2);
							}), 128))], 8, _hoisted_39$2), [[vue.vModelSelect, partition(row.team_id).d]])])], 64)) : (0, vue.createCommentVNode)("", true),
							arrows.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_42$2, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-ib",
								disabled: 0 === index,
								"aria-label": fmt((0, vue.unref)(s).moveUp, team(row.team_id).name),
								onClick: ($event) => move(index, -1)
							}, [..._cache[18] || (_cache[18] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-arrow-up-alt2",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_43$2), (0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-ib",
								disabled: rows.value.length - 1 === index,
								"aria-label": fmt((0, vue.unref)(s).moveDown, team(row.team_id).name),
								onClick: ($event) => move(index, 1)
							}, [..._cache[19] || (_cache[19] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-arrow-down-alt2",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_44$2)])) : (0, vue.createCommentVNode)("", true)
						], 6);
					}), 128))], 14, _hoisted_20$4)], 544)], 2), (0, vue.createElementVNode)("div", _hoisted_45$2, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(s).rowColours), 1), summary.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(summary.value, (item) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", { key: item.key }, [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(swatchClass(item)),
							style: (0, vue.normalizeStyle)(swatchStyle(item.value)),
							"aria-hidden": "true"
						}, null, 6), (0, vue.createTextVNode)((0, vue.toDisplayString)(item.label), 1)]);
					}), 128)), (0, vue.createElementVNode)("span", _hoisted_46$2, (0, vue.toDisplayString)((0, vue.unref)(s).rowColoursNote), 1)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_47$2, (0, vue.toDisplayString)((0, vue.unref)(s).noRowColours), 1))])], 64)),
					((0, vue.openBlock)(), (0, vue.createBlock)(vue.Teleport, { to: "body" }, [pop.open && popRow.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						ref_key: "popEl",
						ref: popEl,
						class: "sl-stt-pop",
						role: "dialog",
						"aria-label": fmt((0, vue.unref)(s).rowColourOf, team(popRow.value.team_id).name),
						style: (0, vue.normalizeStyle)({
							top: pop.top + "px",
							left: pop.left + "px"
						}),
						onKeydown: _cache[8] || (_cache[8] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => closePop(true), ["stop"]), ["esc"]))
					}, [
						(0, vue.createElementVNode)("p", _hoisted_49$2, (0, vue.toDisplayString)((0, vue.unref)(s).rowColour), 1),
						(0, vue.createElementVNode)("div", {
							class: "sl-tgc sl-te-tgc sl-stt-by",
							role: "radiogroup",
							"aria-label": (0, vue.unref)(s).colourBy
						}, [(0, vue.createElementVNode)("label", {
							class: "sl-tgc__plain",
							"data-label": fmt((0, vue.unref)(s).placeN, popRow.value.place)
						}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => pop.by = $event),
							type: "radio",
							name: "sl-stt-by",
							value: "place"
						}, null, 512), [[vue.vModelRadio, pop.by]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(fmt((0, vue.unref)(s).placeN, popRow.value.place)), 1)], 8, _hoisted_51$2), (0, vue.createElementVNode)("label", {
							class: "sl-tgc__plain",
							"data-label": team(popRow.value.team_id).name
						}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => pop.by = $event),
							type: "radio",
							name: "sl-stt-by",
							value: "team"
						}, null, 512), [[vue.vModelRadio, pop.by]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(team(popRow.value.team_id).name), 1)], 8, _hoisted_52$2)], 8, _hoisted_50$2),
						(0, vue.createElementVNode)("div", _hoisted_53$2, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(COLOURS, (name) => {
							return (0, vue.createElementVNode)("button", {
								key: name,
								type: "button",
								class: (0, vue.normalizeClass)("sl-stt-swb is-" + name),
								"aria-label": (0, vue.unref)(s).colours[name],
								title: (0, vue.unref)(s).colours[name],
								"aria-pressed": popValue.value === name ? "true" : "false",
								onClick: ($event) => setColour(name)
							}, null, 10, _hoisted_54$2);
						}), 64)), (0, vue.createElementVNode)("input", {
							type: "color",
							value: isHex(popValue.value) ? popValue.value : "#eeffe8",
							"aria-label": (0, vue.unref)(s).customColour,
							onInput: _cache[5] || (_cache[5] = ($event) => setColour($event.target.value))
						}, null, 40, _hoisted_55$2)]),
						(0, vue.createElementVNode)("p", _hoisted_56$2, (0, vue.toDisplayString)("team" === pop.by ? fmt((0, vue.unref)(s).noteTeam, team(popRow.value.team_id).name) : fmt((0, vue.unref)(s).notePlace, popRow.value.place)), 1),
						(0, vue.createElementVNode)("div", _hoisted_57$2, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link button-link-delete",
							disabled: !popValue.value,
							onClick: _cache[6] || (_cache[6] = ($event) => setColour(""))
						}, (0, vue.toDisplayString)((0, vue.unref)(s).clear), 9, _hoisted_58$2), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-small button-primary",
							onClick: _cache[7] || (_cache[7] = ($event) => closePop(true))
						}, (0, vue.toDisplayString)((0, vue.unref)(s).apply), 1)])
					], 44, _hoisted_48$2)) : (0, vue.createCommentVNode)("", true)]))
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
		(0, vue.getCurrentInstance)() && (0, vue.onUnmounted)(t);
	}
	function no(t) {
		(0, vue.getCurrentInstance)() ? (0, vue.onMounted)(t) : (0, vue.nextTick)(t);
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
		const e = (le = (0, vue.getCurrentInstance)()) == null ? void 0 : le.proxy;
		let n = null;
		const o = t[0];
		let [, r, i] = t;
		Array.isArray((0, vue.unref)(r)) || (i = r, r = null);
		let a = null;
		const { immediate: l = !0, clone: s = eo, forceFallback: u, fallbackOnBody: d, customUpdate: f } = (k = (0, vue.unref)(i)) != null ? k : {};
		function m(v) {
			var F;
			const { from: D, oldIndex: A, item: I } = v, _ = Array.from(D.childNodes);
			n = u && !d ? _.slice(0, -1) : _;
			const x = (0, vue.unref)((F = (0, vue.unref)(r)) == null ? void 0 : F[A]), M = s(x);
			Xt(x, M), I[Yt] = M;
		}
		function y(v) {
			const D = v.item[Yt];
			if (!wn(D)) {
				if (Ke(v.item), (0, vue.isRef)(r)) {
					const A = [...(0, vue.unref)(r)];
					r.value = _t(A, v.newDraggableIndex, D);
					return;
				}
				_t((0, vue.unref)(r), v.newDraggableIndex, D);
			}
		}
		function b(v) {
			const { from: D, item: A, oldIndex: I, oldDraggableIndex: _, pullMode: x, clone: M } = v;
			if (Tt(D, A, I), x === "clone") {
				Ke(M);
				return;
			}
			if ((0, vue.isRef)(r)) {
				const F = [...(0, vue.unref)(r)];
				r.value = Dt(F, _);
				return;
			}
			Dt((0, vue.unref)(r), _);
		}
		function w(v) {
			if (f) {
				f(v);
				return;
			}
			const { from: D, item: A, oldIndex: I, oldDraggableIndex: _, newDraggableIndex: x } = v;
			if (Ke(A), Tt(D, A, I), (0, vue.isRef)(r)) {
				const M = [...(0, vue.unref)(r)];
				r.value = St(M, _, x);
				return;
			}
			St((0, vue.unref)(r), _, x);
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
			(0, vue.nextTick)(() => {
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
			const D = (0, vue.unref)(o);
			return v || (v = En(D) ? Sn(D, e == null ? void 0 : e.$el) : D), v && !Tn(v) && (v = v.$el), v || vn("Root element not found"), v;
		}
		function j() {
			var I;
			const _ = (I = (0, vue.unref)(i)) != null ? I : {}, { immediate: v, clone: D } = _, A = $e(_, ["immediate", "clone"]);
			return Ct(A, (x, M) => {
				Cn(x) && (A[x] = (F, ...ee) => {
					return On(F, oo()), M(F, ...ee);
				});
			}), _n(r === null ? {} : G, A);
		}
		const B = (v) => {
			v = R(v), a && X.destroy(), a = new p(v, j());
		};
		(0, vue.watch)(() => i, () => {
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
	var ro = [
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
	];
	var lo = (0, vue.defineComponent)({
		name: "VueDraggable",
		model: {
			prop: "modelValue",
			event: "update:modelValue"
		},
		props: ro,
		emits: ["update:modelValue", ...ft],
		setup(t, { slots: e, emit: n, expose: o, attrs: r }) {
			const i = ft.reduce((d, f) => {
				const m = `on${f.replace(/^\S/, (y) => y.toUpperCase())}`;
				return d[m] = (...y) => n(f, ...y), d;
			}, {}), a = (0, vue.computed)(() => {
				const y = (0, vue.toRefs)(t), { modelValue: d } = y, f = $e(y, ["modelValue"]), m = Object.entries(f).reduce((b, [w, L]) => {
					const G = (0, vue.unref)(L);
					return G !== void 0 && (b[w] = G), b;
				}, {});
				return fe(fe({}, i), yn(fe(fe({}, r), m)));
			}), l = (0, vue.computed)({
				get: () => t.modelValue,
				set: (d) => n("update:modelValue", d)
			}), s = (0, vue.ref)(), u = (0, vue.reactive)(on(t.target || s, l, a));
			return o(u), () => {
				var d;
				return (0, vue.h)(t.tag || "div", { ref: s }, (d = e == null ? void 0 : e.default) == null ? void 0 : d.call(e, u));
			};
		}
	});
	var Bt = {
		mounted: "mounted",
		unmounted: "unmounted"
	};
	Bt.mounted, Bt.unmounted;
	// src/vue/admin-sport-setup/components/ColumnDialog.vue
	var _hoisted_1$6 = {
		key: 0,
		class: "sl-st-dlg-fs"
	};
	var _hoisted_2$5 = { class: "screen-reader-text" };
	var _hoisted_3$5 = { class: "sl-st-types" };
	var _hoisted_4$5 = ["name", "value"];
	var _hoisted_5$5 = { class: "sl-st-td" };
	var _hoisted_6$5 = { class: "sl-st-tex" };
	var _hoisted_7$5 = {
		key: 1,
		class: "sl-st-dlg-type"
	};
	var _hoisted_8$5 = { key: 0 };
	var _hoisted_9$5 = { key: 1 };
	var _hoisted_10$5 = { key: 2 };
	var _hoisted_11$5 = {
		key: 2,
		class: "sl-sr-src"
	};
	var _hoisted_12$5 = ["for"];
	var _hoisted_13$5 = ["id", "placeholder"];
	var _hoisted_14$5 = ["aria-label"];
	var _hoisted_15$4 = { class: "sl-sr-srcg" };
	var _hoisted_16$4 = [
		"checked",
		"name",
		"value",
		"onChange"
	];
	var _hoisted_17$3 = {
		key: 0,
		class: "sl-sr-srcn"
	};
	var _hoisted_18$3 = {
		key: 0,
		class: "sl-sr-srcnone"
	};
	var _hoisted_19$3 = { class: "sl-sr-srcnote" };
	var _hoisted_20$3 = {
		key: 3,
		class: "sl-sr-src"
	};
	var _hoisted_21$3 = ["aria-label"];
	var _hoisted_22$3 = [
		"checked",
		"name",
		"value",
		"onChange"
	];
	var _hoisted_23$3 = {
		key: 0,
		class: "sl-sr-srcn"
	};
	var _hoisted_24$3 = {
		key: 0,
		class: "sl-sr-srcnone"
	};
	var _hoisted_25$2 = {
		key: 4,
		class: "sl-st-mrow sl-sr-one"
	};
	var _hoisted_26$2 = { class: "sl-st-mf" };
	var _hoisted_27$2 = ["id"];
	var _hoisted_28$2 = ["aria-labelledby"];
	var _hoisted_29$1 = ["data-label"];
	var _hoisted_30$1 = ["name"];
	var _hoisted_31$1 = ["data-label"];
	var _hoisted_32$1 = ["name"];
	var _hoisted_33$1 = {
		key: 5,
		class: "sl-st-mrow sl-sr-one"
	};
	var _hoisted_34$1 = { class: "sl-st-mf" };
	var _hoisted_35$1 = ["id"];
	var _hoisted_36$1 = ["aria-labelledby"];
	var _hoisted_37$1 = ["data-label"];
	var _hoisted_38$1 = ["name"];
	var _hoisted_39$1 = ["data-label"];
	var _hoisted_40$1 = ["name"];
	var _hoisted_41$1 = ["data-label"];
	var _hoisted_42$1 = ["name"];
	var _hoisted_43$1 = {
		key: 6,
		class: "sl-st-mrow3 is-even"
	};
	var _hoisted_44$1 = ["for"];
	var _hoisted_45$1 = [
		"id",
		"onUpdate:modelValue",
		"required"
	];
	var _hoisted_46$1 = { value: "" };
	var _hoisted_47$1 = ["value"];
	var _hoisted_48$1 = { class: "sl-st-mrow3" };
	var _hoisted_49$1 = { class: "sl-st-mf" };
	var _hoisted_50$1 = ["for"];
	var _hoisted_51$1 = ["id"];
	var _hoisted_52$1 = { value: "" };
	var _hoisted_53$1 = ["value"];
	var _hoisted_54$1 = { class: "sl-st-mf" };
	var _hoisted_55$1 = ["for"];
	var _hoisted_56$1 = ["id"];
	var _hoisted_57$1 = ["value"];
	var _hoisted_58$1 = { class: "sl-st-mf" };
	var _hoisted_59$1 = ["for"];
	var _hoisted_60$1 = ["id"];
	var _hoisted_61$1 = { value: "" };
	var _hoisted_62$1 = ["value"];
	var _hoisted_63$1 = { class: "sl-st-mrow sl-sr-one" };
	var _hoisted_64$1 = { class: "sl-st-mf" };
	var _hoisted_65$1 = ["id"];
	var _hoisted_66$1 = ["aria-labelledby"];
	var _hoisted_67$1 = ["data-label"];
	var _hoisted_68$1 = [
		"onUpdate:modelValue",
		"name",
		"value"
	];
	var _hoisted_69$1 = { class: "sl-sr-dnote" };
	var _hoisted_70$1 = { class: "sl-st-mrow" };
	var _hoisted_71$1 = { class: "sl-st-mf" };
	var _hoisted_72$1 = ["for"];
	var _hoisted_73$1 = ["id"];
	var _hoisted_74$1 = { class: "sl-st-mf" };
	var _hoisted_75$1 = ["for"];
	var _hoisted_76$1 = ["id"];
	var _hoisted_77$1 = {
		key: 8,
		class: "sl-sr-dres",
		role: "status"
	};
	var _hoisted_78$1 = { class: "sl-sr-ab" };
	var _hoisted_79$1 = {
		key: 9,
		class: "sl-st-dlg-fs sl-sr-disp"
	};
	var _hoisted_80$1 = { class: "sl-st-mrow sl-sr-one" };
	var _hoisted_81$1 = { class: "sl-st-mf" };
	var _hoisted_82$1 = ["id"];
	var _hoisted_83$1 = ["aria-labelledby"];
	var _hoisted_84$1 = ["data-label"];
	var _hoisted_85$1 = [
		"checked",
		"name",
		"value",
		"onChange"
	];
	var _hoisted_86$1 = {
		key: 0,
		class: "sl-sr-dnote"
	};
	var _hoisted_87$1 = { class: "sl-st-mhint" };
	var _hoisted_88$1 = { class: "sl-ss-dialog__actions" };
	var _hoisted_89$1 = ["disabled"];
	var _sfc_main$5 = {
		__name: "ColumnDialog",
		props: {
			open: {
				type: Boolean,
				default: false
			},
			column: {
				type: Object,
				default: null
			},
			columns: {
				type: Array,
				required: true
			},
			options: {
				type: Object,
				required: true
			},
			config: {
				type: Object,
				required: true
			},
			withDraws: {
				type: Boolean,
				default: false
			},
			s: {
				type: Object,
				required: true
			}
		},
		emits: ["apply", "cancel"],
		setup(__props, { emit: __emit }) {
			/**
			* Edit Column / Add Column dialog (board 5m, 0.15.0 Phase 5.4d-2b) on the native <dialog>.
			*
			* One dialog per type: built-in (games), team stat (whose, games), composed (2-3 columns), calculated
			* (field, calculation, field, decimals); Edit adds Display (shown in both tables, the full or the mini one, or
			* hidden). The type and the built-in / stat key are fixed once added, as on the server. Works on a copy: Done
			* hands the column back to the tab; nothing is stored until Save Changes. The result line computes the first
			* sample team's value the way the preview does.
			*/
			const props = __props;
			const emit = __emit;
			const sr = props.s.sr;
			const titleId = "sl-sr-dlg-" + (0, vue.useId)();
			const DIGITS = [
				"",
				"1",
				"2",
				"3",
				"4"
			];
			const dialog = (0, vue.ref)(null);
			const nameInput = (0, vue.ref)(null);
			const draft = (0, vue.ref)(null);
			const addType = (0, vue.ref)("general");
			const search = (0, vue.ref)("");
			const named = (0, vue.reactive)({
				name: false,
				abbr: false
			});
			const adding = (0, vue.computed)(() => !props.column);
			const title = (0, vue.computed)(() => adding.value ? sr.addTitle : sr.editTitle(props.column.name || props.column.id));
			const coreName = (key) => props.options.core[key]?.origin || key;
			const statName = (key) => props.options.stats.find((stat) => String(stat.key) === String(key))?.origin || key;
			const coreGroups = (0, vue.computed)(() => {
				const term = search.value.trim().toLowerCase();
				return Object.keys(CORE_GROUPS).map((key) => ({
					key,
					keys: CORE_GROUPS[key].filter((slug) => props.options.core[slug] && (!term || `${coreName(slug)} ${slug}`.toLowerCase().includes(term)))
				})).filter((group) => group.keys.length);
			});
			function usage(key) {
				const type = draft.value.type;
				const same = props.columns.filter((column) => column.type === type && column.key === key);
				const shown = same.filter((column) => "hidden" !== column.visibility);
				if (!same.length) return "";
				if (!shown.length) return sr.inTableHidden;
				return 1 === same.length ? sr.inTable : sr.inTableN(same.length);
			}
			const label = (column) => {
				const name = column.name || column.id;
				return column.abbr && column.abbr !== name && !("general" === column.type && column.abbr === column.key) ? `${name} (${column.abbr})` : name;
			};
			const others = (0, vue.computed)(() => props.columns.filter((column) => !props.column || column.id !== props.column.id));
			const composedSources = (0, vue.computed)(() => others.value.map((column) => ({
				id: column.id,
				label: label(column)
			})));
			const countSources = (0, vue.computed)(() => others.value.filter(canCount).map((column) => ({
				id: column.id,
				label: label(column)
			})));
			function pickSource(key) {
				const option = "general" === draft.value.type ? props.options.core[key] : props.options.stats.find((stat) => String(stat.key) === key);
				draft.value.key = key;
				if (!option) return;
				if (!named.name || !draft.value.name.trim()) {
					draft.value.name = "general" === draft.value.type ? option.name : option.origin;
					named.name = false;
				}
				if (!named.abbr || !draft.value.abbr.trim()) {
					draft.value.abbr = "general" === draft.value.type ? option.abbr : option.origin;
					named.abbr = false;
				}
			}
			function startDraft() {
				named.name = false;
				named.abbr = false;
				search.value = "";
				if (props.column) {
					draft.value = JSON.parse(JSON.stringify(props.column));
					return;
				}
				addType.value = "general";
				draft.value = blankColumn("general", "");
			}
			(0, vue.watch)(addType, (type) => {
				if (!adding.value || !draft.value || type === draft.value.type) return;
				const { name, abbr } = draft.value;
				draft.value = blankColumn(type, "");
				draft.value.name = named.name ? name : "";
				draft.value.abbr = named.abbr ? abbr : "";
			});
			const shownValue = (0, vue.computed)(() => shownIn(draft.value));
			const sample = (0, vue.computed)(() => {
				const item = draft.value;
				if (!item || ["general", "stats"].includes(item.type) && !item.key) return "";
				const probe = {
					...item,
					id: item.id || "__new"
				};
				const list = adding.value ? [...props.columns, probe] : props.columns.map((column) => column.id === item.id ? probe : column);
				const team = sampleTeams(props.withDraws)[0];
				const cell = teamCells(list, team, props.config)[probe.id];
				return cell && "" !== cell.print ? sr.sampleGets(team.name, cell.print) : "";
			});
			const canApply = (0, vue.computed)(() => {
				const item = draft.value;
				if (!item || !String(item.name || "").trim()) return false;
				if ("general" === item.type || "stats" === item.type) return !!item.key;
				if ("calculated" === item.type) return !!(item.field_1 && item.field_2 && item.calc);
				return !!(item.field_1 && item.field_2);
			});
			let applied = false;
			(0, vue.watch)(() => props.open, (isOpen) => {
				if (isOpen && !dialog.value.open) {
					applied = false;
					startDraft();
					dialog.value.showModal();
					if (props.column) (0, vue.nextTick)(() => nameInput.value?.focus());
				} else if (!isOpen && dialog.value.open) dialog.value.close();
			});
			function apply() {
				if (!canApply.value) return;
				applied = true;
				dialog.value.close();
				emit("apply", {
					...draft.value,
					name: draft.value.name.trim(),
					abbr: (draft.value.abbr || "").trim()
				});
			}
			function close() {
				dialog.value.close();
			}
			function onClose() {
				if (!applied) emit("cancel");
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("dialog", {
					ref_key: "dialog",
					ref: dialog,
					class: "sl-ss-dialog sl-st-dlg sl-sr-dlg",
					"aria-labelledby": titleId,
					onClose
				}, [draft.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("form", {
					key: 0,
					onSubmit: (0, vue.withModifiers)(apply, ["prevent"])
				}, [
					(0, vue.createElementVNode)("h2", {
						id: titleId,
						class: "sl-ss-dialog__title"
					}, (0, vue.toDisplayString)(title.value), 1),
					adding.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("fieldset", _hoisted_1$6, [(0, vue.createElementVNode)("legend", _hoisted_2$5, (0, vue.toDisplayString)((0, vue.unref)(sr).typeLegend), 1), (0, vue.createElementVNode)("div", _hoisted_3$5, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(PRO_TYPES), (type) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: type,
							class: "sl-st-type"
						}, [
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => addType.value = $event),
								type: "radio",
								name: titleId + "-type",
								value: type
							}, null, 8, _hoisted_4$5), [[vue.vModelRadio, addType.value]]),
							(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)("sl-st-tb is-" + (0, vue.unref)(TYPE_MODS)[type]) }, (0, vue.toDisplayString)((0, vue.unref)(sr).types[type]), 3),
							(0, vue.createElementVNode)("span", _hoisted_5$5, (0, vue.toDisplayString)((0, vue.unref)(sr).typeDescs[type]), 1),
							(0, vue.createElementVNode)("span", _hoisted_6$5, (0, vue.toDisplayString)((0, vue.unref)(sr).typeExamples[type]), 1)
						]);
					}), 128))])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_7$5, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)("sl-st-tb is-" + (0, vue.unref)(TYPE_MODS)[draft.value.type]) }, (0, vue.toDisplayString)((0, vue.unref)(sr).types[draft.value.type]), 3), "general" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_8$5, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(coreName(draft.value.key)), 1), (0, vue.createTextVNode)(" · " + (0, vue.toDisplayString)((0, vue.unref)(sr).builtinNote), 1)])) : "stats" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_9$5, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(statName(draft.value.key)), 1), (0, vue.createTextVNode)(" · " + (0, vue.toDisplayString)((0, vue.unref)(sr).statNote), 1)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_10$5, (0, vue.toDisplayString)((0, vue.unref)(sr).typeDescs[draft.value.type]), 1))])),
					adding.value && "general" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_11$5, [
						(0, vue.createElementVNode)("label", {
							class: "screen-reader-text",
							for: titleId + "-find"
						}, (0, vue.toDisplayString)((0, vue.unref)(sr).findColumn), 9, _hoisted_12$5),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: titleId + "-find",
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => search.value = $event),
							type: "search",
							placeholder: (0, vue.unref)(sr).findColumn
						}, null, 8, _hoisted_13$5), [[vue.vModelText, search.value]]),
						(0, vue.createElementVNode)("div", {
							class: "sl-sr-srcl",
							role: "radiogroup",
							"aria-label": (0, vue.unref)(sr).types.general
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(coreGroups.value, (group) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: group.key }, [(0, vue.createElementVNode)("div", _hoisted_15$4, (0, vue.toDisplayString)((0, vue.unref)(sr).coreGroups[group.key]), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(group.keys, (key) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
									key,
									class: "sl-sr-srci"
								}, [
									(0, vue.createElementVNode)("input", {
										checked: draft.value.key === key,
										type: "radio",
										name: titleId + "-key",
										value: key,
										onChange: ($event) => pickSource(key)
									}, null, 40, _hoisted_16$4),
									(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(coreName(key)), 1),
									usage(key) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_17$3, (0, vue.toDisplayString)(usage(key)), 1)) : (0, vue.createCommentVNode)("", true)
								]);
							}), 128))], 64);
						}), 128)), !coreGroups.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_18$3, (0, vue.toDisplayString)((0, vue.unref)(sr).noMatch), 1)) : (0, vue.createCommentVNode)("", true)], 8, _hoisted_14$5),
						(0, vue.createElementVNode)("p", _hoisted_19$3, (0, vue.toDisplayString)((0, vue.unref)(sr).recordsNote), 1)
					])) : (0, vue.createCommentVNode)("", true),
					adding.value && "stats" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_20$3, [(0, vue.createElementVNode)("div", {
						class: "sl-sr-srcl",
						role: "radiogroup",
						"aria-label": (0, vue.unref)(sr).types.stats
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.options.stats, (stat) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: stat.key,
							class: "sl-sr-srci"
						}, [
							(0, vue.createElementVNode)("input", {
								checked: draft.value.key === String(stat.key),
								type: "radio",
								name: titleId + "-stat",
								value: String(stat.key),
								onChange: ($event) => pickSource(String(stat.key))
							}, null, 40, _hoisted_22$3),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(stat.origin), 1),
							usage(String(stat.key)) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_23$3, (0, vue.toDisplayString)(usage(String(stat.key))), 1)) : (0, vue.createCommentVNode)("", true)
						]);
					}), 128)), !__props.options.stats.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_24$3, (0, vue.toDisplayString)((0, vue.unref)(sr).noTeamStats), 1)) : (0, vue.createCommentVNode)("", true)], 8, _hoisted_21$3)])) : (0, vue.createCommentVNode)("", true),
					"stats" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_25$2, [(0, vue.createElementVNode)("div", _hoisted_26$2, [(0, vue.createElementVNode)("span", {
						id: titleId + "-side",
						class: "sl-st-mlab"
					}, (0, vue.toDisplayString)((0, vue.unref)(sr).whose), 9, _hoisted_27$2), (0, vue.createElementVNode)("div", {
						class: "sl-tgc sl-st-tgc",
						role: "radiogroup",
						"aria-labelledby": titleId + "-side"
					}, [(0, vue.createElementVNode)("label", {
						class: "sl-tgc__plain",
						"data-label": (0, vue.unref)(sr).teams
					}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => draft.value.side = $event),
						type: "radio",
						name: titleId + "-side",
						value: ""
					}, null, 8, _hoisted_30$1), [[vue.vModelRadio, draft.value.side]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).teams), 1)], 8, _hoisted_29$1), (0, vue.createElementVNode)("label", {
						class: "sl-tgc__plain",
						"data-label": (0, vue.unref)(sr).opponentsOf
					}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => draft.value.side = $event),
						type: "radio",
						name: titleId + "-side",
						value: "a"
					}, null, 8, _hoisted_32$1), [[vue.vModelRadio, draft.value.side]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).opponentsOf), 1)], 8, _hoisted_31$1)], 8, _hoisted_28$2)])])) : (0, vue.createCommentVNode)("", true),
					"general" === draft.value.type || "stats" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_33$1, [(0, vue.createElementVNode)("div", _hoisted_34$1, [(0, vue.createElementVNode)("span", {
						id: titleId + "-games",
						class: "sl-st-mlab"
					}, (0, vue.toDisplayString)((0, vue.unref)(sr).gamesLabel), 9, _hoisted_35$1), (0, vue.createElementVNode)("div", {
						class: "sl-tgc sl-st-tgc",
						role: "radiogroup",
						"aria-labelledby": titleId + "-games"
					}, [
						(0, vue.createElementVNode)("label", {
							class: "sl-tgc__plain",
							"data-label": (0, vue.unref)(sr).gamesAll
						}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => draft.value.games = $event),
							type: "radio",
							name: titleId + "-games",
							value: ""
						}, null, 8, _hoisted_38$1), [[vue.vModelRadio, draft.value.games]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).gamesAll), 1)], 8, _hoisted_37$1),
						(0, vue.createElementVNode)("label", {
							class: "sl-tgc__plain",
							"data-label": (0, vue.unref)(sr).games.home
						}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => draft.value.games = $event),
							type: "radio",
							name: titleId + "-games",
							value: "home"
						}, null, 8, _hoisted_40$1), [[vue.vModelRadio, draft.value.games]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).games.home), 1)], 8, _hoisted_39$1),
						(0, vue.createElementVNode)("label", {
							class: "sl-tgc__plain",
							"data-label": (0, vue.unref)(sr).games.away
						}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => draft.value.games = $event),
							type: "radio",
							name: titleId + "-games",
							value: "away"
						}, null, 8, _hoisted_42$1), [[vue.vModelRadio, draft.value.games]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).games.away), 1)], 8, _hoisted_41$1)
					], 8, _hoisted_36$1)])])) : (0, vue.createCommentVNode)("", true),
					"composed" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_43$1, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(FIELDS), (field, k) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: field,
							class: "sl-st-mf"
						}, [(0, vue.createElementVNode)("label", { for: titleId + "-" + field }, (0, vue.toDisplayString)((0, vue.unref)(sr).columnN(k + 1)), 9, _hoisted_44$1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: titleId + "-" + field,
							"onUpdate:modelValue": ($event) => draft.value[field] = $event,
							required: k < 2
						}, [(0, vue.createElementVNode)("option", _hoisted_46$1, (0, vue.toDisplayString)(k < 2 ? (0, vue.unref)(sr).choose : (0, vue.unref)(sr).none), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(composedSources.value, (opt) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: opt.id,
								value: opt.id
							}, (0, vue.toDisplayString)(opt.label), 9, _hoisted_47$1);
						}), 128))], 8, _hoisted_45$1), [[vue.vModelSelect, draft.value[field]]])]);
					}), 128))])) : (0, vue.createCommentVNode)("", true),
					"calculated" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 7 }, [
						(0, vue.createElementVNode)("div", _hoisted_48$1, [
							(0, vue.createElementVNode)("div", _hoisted_49$1, [(0, vue.createElementVNode)("label", { for: titleId + "-f1" }, (0, vue.toDisplayString)((0, vue.unref)(sr).fieldN(1)), 9, _hoisted_50$1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								id: titleId + "-f1",
								"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => draft.value.field_1 = $event),
								required: ""
							}, [(0, vue.createElementVNode)("option", _hoisted_52$1, (0, vue.toDisplayString)((0, vue.unref)(sr).choose), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(countSources.value, (opt) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: opt.id,
									value: opt.id
								}, (0, vue.toDisplayString)(opt.label), 9, _hoisted_53$1);
							}), 128))], 8, _hoisted_51$1), [[vue.vModelSelect, draft.value.field_1]])]),
							(0, vue.createElementVNode)("div", _hoisted_54$1, [(0, vue.createElementVNode)("label", { for: titleId + "-calc" }, (0, vue.toDisplayString)((0, vue.unref)(sr).calculation), 9, _hoisted_55$1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								id: titleId + "-calc",
								"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => draft.value.calc = $event),
								required: ""
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(CALCS), (calc) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: calc,
									value: calc
								}, (0, vue.toDisplayString)((0, vue.unref)(sr).calcLabels[calc]), 9, _hoisted_57$1);
							}), 128))], 8, _hoisted_56$1), [[vue.vModelSelect, draft.value.calc]])]),
							(0, vue.createElementVNode)("div", _hoisted_58$1, [(0, vue.createElementVNode)("label", { for: titleId + "-f2" }, (0, vue.toDisplayString)((0, vue.unref)(sr).fieldN(2)), 9, _hoisted_59$1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								id: titleId + "-f2",
								"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => draft.value.field_2 = $event),
								required: ""
							}, [(0, vue.createElementVNode)("option", _hoisted_61$1, (0, vue.toDisplayString)((0, vue.unref)(sr).choose), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(countSources.value, (opt) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: opt.id,
									value: opt.id
								}, (0, vue.toDisplayString)(opt.label), 9, _hoisted_62$1);
							}), 128))], 8, _hoisted_60$1), [[vue.vModelSelect, draft.value.field_2]])])
						]),
						(0, vue.createElementVNode)("div", _hoisted_63$1, [(0, vue.createElementVNode)("div", _hoisted_64$1, [(0, vue.createElementVNode)("span", {
							id: titleId + "-dig",
							class: "sl-st-mlab"
						}, (0, vue.toDisplayString)((0, vue.unref)(sr).decimals), 9, _hoisted_65$1), (0, vue.createElementVNode)("div", {
							class: "sl-tgc sl-st-tgc",
							role: "radiogroup",
							"aria-labelledby": titleId + "-dig"
						}, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(DIGITS, (digits) => {
							return (0, vue.createElementVNode)("label", {
								key: digits,
								class: "sl-tgc__plain",
								"data-label": digits || "0"
							}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": ($event) => draft.value.digits = $event,
								type: "radio",
								name: titleId + "-digits",
								value: digits
							}, null, 8, _hoisted_68$1), [[vue.vModelRadio, draft.value.digits]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(digits || "0"), 1)], 8, _hoisted_67$1);
						}), 64))], 8, _hoisted_66$1)])]),
						(0, vue.createElementVNode)("p", _hoisted_69$1, (0, vue.toDisplayString)((0, vue.unref)(sr).countNote), 1)
					], 64)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_70$1, [(0, vue.createElementVNode)("div", _hoisted_71$1, [(0, vue.createElementVNode)("label", { for: titleId + "-n" }, (0, vue.toDisplayString)((0, vue.unref)(sr).name), 9, _hoisted_72$1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: titleId + "-n",
						ref_key: "nameInput",
						ref: nameInput,
						"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => draft.value.name = $event),
						type: "text",
						required: "",
						onInput: _cache[11] || (_cache[11] = ($event) => named.name = true)
					}, null, 40, _hoisted_73$1), [[vue.vModelText, draft.value.name]])]), (0, vue.createElementVNode)("div", _hoisted_74$1, [(0, vue.createElementVNode)("label", { for: titleId + "-a" }, (0, vue.toDisplayString)((0, vue.unref)(sr).shortName), 9, _hoisted_75$1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: titleId + "-a",
						"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => draft.value.abbr = $event),
						type: "text",
						class: "sl-st-short",
						onInput: _cache[13] || (_cache[13] = ($event) => named.abbr = true)
					}, null, 40, _hoisted_76$1), [[vue.vModelText, draft.value.abbr]])])]),
					sample.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_77$1, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(sample.value), 1), (0, vue.createElementVNode)("span", _hoisted_78$1, (0, vue.toDisplayString)(draft.value.abbr || draft.value.name), 1)])) : (0, vue.createCommentVNode)("", true),
					!adding.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("fieldset", _hoisted_79$1, [
						(0, vue.createElementVNode)("legend", null, (0, vue.toDisplayString)((0, vue.unref)(sr).display), 1),
						(0, vue.createElementVNode)("div", _hoisted_80$1, [(0, vue.createElementVNode)("div", _hoisted_81$1, [(0, vue.createElementVNode)("span", {
							id: titleId + "-shown",
							class: "sl-st-mlab"
						}, (0, vue.toDisplayString)((0, vue.unref)(sr).colShownIn), 9, _hoisted_82$1), (0, vue.createElementVNode)("div", {
							class: "sl-tgc sl-st-tgc",
							role: "radiogroup",
							"aria-labelledby": titleId + "-shown"
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(sr).shown, (label, value) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
								key: value,
								class: "sl-tgc__plain",
								"data-label": label
							}, [(0, vue.createElementVNode)("input", {
								checked: shownValue.value === value,
								type: "radio",
								name: titleId + "-shown",
								value,
								onChange: ($event) => (0, vue.unref)(setShownIn)(draft.value, value)
							}, null, 40, _hoisted_85$1), (0, vue.createTextVNode)((0, vue.toDisplayString)(label), 1)], 8, _hoisted_84$1);
						}), 128))], 8, _hoisted_83$1)])]),
						"hidden" === shownValue.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_86$1, (0, vue.toDisplayString)((0, vue.unref)(sr).hiddenHint), 1)) : (0, vue.createCommentVNode)("", true)
					])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("p", _hoisted_87$1, (0, vue.toDisplayString)(adding.value ? (0, vue.unref)(sr).addHint : (0, vue.unref)(sr).editHint), 1),
					(0, vue.createElementVNode)("div", _hoisted_88$1, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button",
						onClick: close
					}, (0, vue.toDisplayString)(__props.s.cancel), 1), (0, vue.createElementVNode)("button", {
						type: "submit",
						class: "button button-primary",
						disabled: !canApply.value
					}, (0, vue.toDisplayString)(adding.value ? (0, vue.unref)(sr).addColumn : (0, vue.unref)(sr).apply), 9, _hoisted_89$1)])
				], 32)) : (0, vue.createCommentVNode)("", true)], 544);
			};
		}
	};
	// src/vue/admin-sport-setup/sportSetupStrings.js
	/**
	* Sport Setup strings (board 5, 0.15.0 Phase 5.4a) in SL's core text domain.
	*
	* Same path as admin-core/toolbox/toolsStrings.js: `wp.i18n` member calls with literal strings and domain,
	* so `make-pot` finds them in the unminified `admin/js/app/sport-setup.js`. Sport names come translated from PHP.
	*/
	/**
	* @returns {object} The screen's strings. Strings with variables are functions.
	*/
	function getSportSetupStrings() {
		const i18n = window.wp.i18n;
		return {
			dismiss: i18n.__("Dismiss this notice.", "sports-leagues"),
			saveChanges: i18n.__("Save Changes", "sports-leagues"),
			saving: i18n.__("Saving…", "sports-leagues"),
			unsaved: i18n.__("Unsaved changes", "sports-leagues"),
			allSaved: i18n.__("All changes saved", "sports-leagues"),
			saved: i18n.__("Changes saved.", "sports-leagues"),
			saveError: i18n.__("The changes could not be saved.", "sports-leagues"),
			sport: i18n.__("Sport", "sports-leagues"),
			/** translators: %s: sport name, e.g. Basketball. */
			loadPreset: (sport) => i18n.sprintf(i18n.__("Load the %s preset", "sports-leagues"), sport),
			presetDesc: i18n.__("Replaces these lists and the game structure, the team stats on Stats and the standing points and column names on Standing Rules.", "sports-leagues"),
			/** translators: %s: sport name, e.g. Basketball. */
			presetTitle: (sport) => i18n.sprintf(i18n.__("Load the %s preset?", "sports-leagues"), sport),
			presetConfirm: i18n.__("The preset replaces your positions, roster statuses, roster and game groups, the periods, the team stats, the standing points and the standing column names. Lists the preset doesn't have stay as they are. Saved games keep their data.", "sports-leagues"),
			presetLoad: i18n.__("Load the preset", "sports-leagues"),
			/** translators: %s: sport name, e.g. Basketball. */
			presetLoaded: (sport) => i18n.sprintf(i18n.__("The %s preset is loaded.", "sports-leagues"), sport),
			presetUnsaved: i18n.__("Save or undo your changes first: the preset saves straight away.", "sports-leagues"),
			/** translators: %s: sport name, e.g. Basketball. */
			alsoLoadAll: (sport) => i18n.sprintf(i18n.__("Also load player stats and game events for %s", "sports-leagues"), sport),
			/** translators: %s: sport name, e.g. Basketball. */
			alsoLoadStats: (sport) => i18n.sprintf(i18n.__("Also load player stats for %s", "sports-leagues"), sport),
			/** translators: %s: sport name, e.g. Volleyball. */
			noPresetEvents: (sport) => i18n.sprintf(i18n.__("There are no ready-made game events for %s: add your own on Game Events.", "sports-leagues"), sport),
			listsOnlyEmpty: i18n.__("Only empty lists are filled: player stats and game events you already have stay as they are.", "sports-leagues"),
			statsLoaded: i18n.__("Player stats added.", "sports-leagues"),
			statsKept: i18n.__("Your player stats stay as they are.", "sports-leagues"),
			eventsLoaded: i18n.__("Game events added.", "sports-leagues"),
			eventsKept: i18n.__("Your game events stay as they are.", "sports-leagues"),
			listsFailed: i18n.__("The preset's player stats or game events could not be added.", "sports-leagues"),
			chooseSport: i18n.__("Choose your sport", "sports-leagues"),
			chooseSportDesc: i18n.__("A preset fills the positions, periods, team stats, standing points and column names. You can change all of it afterwards.", "sports-leagues"),
			ownSport: i18n.__("Set periods and points yourself", "sports-leagues"),
			/** translators: %d: number of game periods. */
			periodsFact: (n) => i18n.sprintf(i18n._n("%d period", "%d periods", n, "sports-leagues"), n),
			cancel: i18n.__("Cancel", "sports-leagues"),
			/** translators: %s: sport name */
			gapTitle: (sport) => i18n.sprintf(i18n.__("Premium has extra setup for %s", "sports-leagues"), sport),
			gapDesc: i18n.__("Standing columns and ranking rules made for this sport.", "sports-leagues"),
			gapLoad: i18n.__("Load it", "sports-leagues"),
			/** translators: %s: sport name */
			gapTitleDone: (sport) => i18n.sprintf(i18n.__("Premium setup for %s is loaded", "sports-leagues"), sport),
			gapOpenStanding: i18n.__("See them in Standing Rules", "sports-leagues"),
			gapError: i18n.__("Couldn't load the Premium setup. Reload the page and try again.", "sports-leagues"),
			gapUnsaved: i18n.__("Save or undo your changes first: the Premium setup saves straight away.", "sports-leagues"),
			gapAskTitle: i18n.__("Replace your standing columns?", "sports-leagues"),
			gapAskText: i18n.__("The site already has its own Premium standing columns or ranking. Loading the Premium setup replaces both. Your sport, stats and games stay as they are.", "sports-leagues"),
			gapReplace: i18n.__("Replace them", "sports-leagues"),
			players: i18n.__("Players", "sports-leagues"),
			playersDesc: i18n.__("Positions and how players are grouped on rosters and in game lineups.", "sports-leagues"),
			people: i18n.__("Staff, officials and tournaments", "sports-leagues"),
			peopleDesc: i18n.__("How staff and officials are grouped, and the tournament types to choose from.", "sports-leagues"),
			idFoot: i18n.__("Each item keeps the ID it got when it was added: saved players and games use it, so a rename never breaks them. A renamed item shows its ID. An empty list is skipped wherever it would show.", "sports-leagues"),
			/** translators: %s: sport name, e.g. Basketball. */
			useList: (sport) => i18n.sprintf(i18n.__("Use the %s list", "sports-leagues"), sport),
			/** translators: 1: list name, e.g. Positions. 2: sport name. */
			useListTitle: (list, sport) => i18n.sprintf(i18n.__("Replace %1$s with the %2$s list?", "sports-leagues"), list, sport),
			usePreset: i18n.__("Use preset", "sports-leagues"),
			useListConfirm: i18n.__("Items that aren't in the preset list are removed when you save. Players and games that use them keep the saved ID.", "sports-leagues"),
			replace: i18n.__("Replace", "sports-leagues"),
			/** translators: %s: item name. */
			move: (name) => i18n.sprintf(i18n.__("Move %s", "sports-leagues"), name),
			/** translators: %s: item name. */
			rename: (name) => i18n.sprintf(i18n.__("Rename %s", "sports-leagues"), name),
			/** translators: %s: item name. */
			remove: (name) => i18n.sprintf(i18n.__("Remove %s", "sports-leagues"), name),
			renameShort: i18n.__("Rename", "sports-leagues"),
			removeShort: i18n.__("Remove", "sports-leagues"),
			done: i18n.__("Done", "sports-leagues"),
			add: i18n.__("Add", "sports-leagues"),
			id: i18n.__("ID", "sports-leagues"),
			abbr: i18n.__("Abbr.", "sports-leagues"),
			abbrLabel: i18n.__("Abbreviation", "sports-leagues"),
			/** translators: %s: position name. */
			positionColor: (name) => i18n.sprintf(i18n.__("Colour of %s", "sports-leagues"), name),
			changeColor: i18n.__("Change the colour (lineups show it)", "sports-leagues"),
			color: i18n.__("Colour", "sports-leagues"),
			/** translators: %d: number of players. */
			playersCount: (n) => i18n.sprintf(i18n._n("%d player", "%d players", n, "sports-leagues"), n),
			/** translators: %s: position name. */
			removeUsedTitle: (name) => i18n.sprintf(i18n.__("Remove %s?", "sports-leagues"), name),
			/** translators: 1: number of players, 2: position name, 3: position ID. */
			removeUsedText: (n, name, id) => i18n.sprintf(i18n._n("%1$d player has %2$s. They keep it and show it again when a position with the ID \"%3$s\" is added back (the \"Not in the list\" line under the list does that).", "%1$d players have %2$s. They keep it and show it again when a position with the ID \"%3$s\" is added back (the \"Not in the list\" line under the list does that).", n, "sports-leagues"), n, name, id),
			removePosition: i18n.__("Remove Position", "sports-leagues"),
			notInList: i18n.__("Not in the list, but players have it:", "sports-leagues"),
			addBack: i18n.__("Add back", "sports-leagues"),
			/** translators: %s: position ID. */
			addBackLabel: (id) => i18n.sprintf(i18n.__("Add the position %s back", "sports-leagues"), id),
			colorHint: i18n.__("The coloured tile shows in game lineups: click it, or the pencil, to change its colour.", "sports-leagues"),
			colorDefault: i18n.__("Use the default colour", "sports-leagues"),
			colorNames: {
				blue: i18n.__("Blue", "sports-leagues"),
				green: i18n.__("Green", "sports-leagues"),
				amber: i18n.__("Amber", "sports-leagues"),
				red: i18n.__("Red", "sports-leagues"),
				purple: i18n.__("Purple", "sports-leagues"),
				teal: i18n.__("Teal", "sports-leagues"),
				pink: i18n.__("Pink", "sports-leagues"),
				gray: i18n.__("Grey", "sports-leagues")
			},
			duplicate: i18n.__("That name is already in the list.", "sports-leagues"),
			gameStructure: i18n.__("Game structure", "sports-leagues"),
			/** translators: %s: sport name, e.g. Basketball. */
			useValues: (sport) => i18n.sprintf(i18n.__("Use the %s values", "sports-leagues"), sport),
			periods: i18n.__("Periods", "sports-leagues"),
			periodsHelp: i18n.__("One score row each in the game editor.", "sports-leagues"),
			periodLength: i18n.__("Period length", "sports-leagues"),
			/** translators: short unit after a number of minutes. */
			minutes: i18n._x("min", "unit: minutes", "sports-leagues"),
			periodLengthHelp: i18n.__("Live Desk clock and the Game Timeline. 0 = no set length.", "sports-leagues"),
			clock: i18n.__("Clock", "sports-leagues"),
			clockDown: i18n.__("Counts down", "sports-leagues"),
			clockUp: i18n.__("Counts up", "sports-leagues"),
			clockNone: i18n.__("No clock", "sports-leagues"),
			clockHelp: i18n.__("How the Live Desk clock runs. Counts up carries on from period to period (30:00 at the start of the second half).", "sports-leagues"),
			clockNeedsLength: i18n.__("A clock that counts down needs a period length.", "sports-leagues"),
			overtime: i18n.__("Overtime", "sports-leagues"),
			overtimeSwitch: i18n.__("Games can go to overtime", "sports-leagues"),
			overtimeLength: i18n.__("Overtime length", "sports-leagues"),
			overtimeLengthHelp: i18n.__("0 = as long as a period.", "sports-leagues"),
			shootout: i18n.__("Shootout", "sports-leagues"),
			shootoutSwitch: i18n.__("Games can end in a penalty shootout", "sports-leagues"),
			overtimeFact: i18n.__("overtime", "sports-leagues"),
			shootoutFact: i18n.__("shootout", "sports-leagues"),
			sbTitle: i18n.__("Score buttons", "sports-leagues"),
			sbAdd: i18n.__("Add", "sports-leagues"),
			sbAddTitle: i18n.__("Add Score Button", "sports-leagues"),
			sbEditTitle: i18n.__("Edit Score Button", "sports-leagues"),
			sbPoints: i18n.__("Points", "sports-leagues"),
			sbLabel: i18n.__("Label", "sports-leagues"),
			sbLabelExample: i18n.__("e.g. Free throw", "sports-leagues"),
			sbWritesEvent: i18n.__("Writes event", "sports-leagues"),
			sbNoEvent: i18n.__("No event - score only", "sports-leagues"),
			sbNoEventTypes: i18n.__("No event types yet", "sports-leagues"),
			/** translators: %s: a score button's points, e.g. "+2". */
			sbOtherButton: (points) => i18n.sprintf(i18n.__("%s button", "sports-leagues"), points),
			/** translators: %s: stored event key that the Events tab doesn't have, e.g. "free_throw". */
			sbNotInEvents: (key) => i18n.sprintf(i18n.__("%s (not in the Game Events tab)", "sports-leagues"), key),
			/** translators: %s: event name, e.g. "Free throw". */
			sbWritesThe: (name) => i18n.sprintf(i18n.__("Writes the %s event", "sports-leagues"), name),
			sbHelpLinked: i18n.__("A link icon = the button also writes an event: the Live Desk then asks who scored and the timeline shows it.", "sports-leagues"),
			sbHelpLink: i18n.__("No button writes an event yet. Link one to an event and the Live Desk asks who scored, with the score on the timeline.", "sports-leagues"),
			sbHelpNone: i18n.__("One click adds the points to a team in the game editor's score row and on the Live Desk.", "sports-leagues"),
			sbAddEventsFirst: i18n.__("Add event types in the Game Events tab first, then link them here.", "sports-leagues"),
			/** translators: %d: points the button scores. */
			sbPopLinked: (points) => i18n.sprintf(i18n.__("Live Desk: a tap scores %d and adds this event; the reporter can name the player.", "sports-leagues"), points),
			notUsed: i18n.__("Not used", "sports-leagues"),
			suggested: i18n.__("Suggested", "sports-leagues"),
			/** translators: %s: item name, e.g. Coaches. */
			addItem: (name) => i18n.sprintf(i18n.__("Add %s", "sports-leagues"), name),
			examples: {
				roster_groups: [
					i18n.__("Goalies", "sports-leagues"),
					i18n.__("Defense", "sports-leagues"),
					i18n.__("Forwards", "sports-leagues")
				],
				staff_roster_groups: [i18n.__("Coaches", "sports-leagues"), i18n.__("Medical Staff", "sports-leagues")],
				game_staff_groups: [i18n.__("Coaching Staff", "sports-leagues")],
				official_groups: [i18n.__("Referees", "sports-leagues"), i18n.__("Table officials", "sports-leagues")],
				tournament_types: [i18n.__("League", "sports-leagues"), i18n.__("Cup", "sports-leagues")]
			},
			lists: {
				position: {
					title: i18n.__("Positions", "sports-leagues"),
					item: i18n.__("Position", "sports-leagues"),
					desc: i18n.__("Player profiles, team rosters, game lineups and player stats.", "sports-leagues"),
					placeholder: i18n.__("New position", "sports-leagues")
				},
				roster_status: {
					title: i18n.__("Roster statuses", "sports-leagues"),
					item: i18n.__("Status", "sports-leagues"),
					desc: i18n.__("Labels on team rosters.", "sports-leagues"),
					placeholder: i18n.__("New status, e.g. injured", "sports-leagues")
				},
				roster_groups: {
					title: i18n.__("Roster groups", "sports-leagues"),
					item: i18n.__("Group", "sports-leagues"),
					desc: i18n.__("Sections of a team roster, e.g. Goalies, Defense, Forwards.", "sports-leagues"),
					placeholder: i18n.__("New group", "sports-leagues")
				},
				game_player_groups: {
					title: i18n.__("Game groups", "sports-leagues"),
					item: i18n.__("Group", "sports-leagues"),
					desc: i18n.__("Sections of a game lineup, shown with a separator row.", "sports-leagues"),
					placeholder: i18n.__("New group", "sports-leagues")
				},
				staff_roster_groups: {
					title: i18n.__("Staff roster groups", "sports-leagues"),
					item: i18n.__("Group", "sports-leagues"),
					desc: i18n.__("Sections of a team's staff list, e.g. Coaches, Medical Staff.", "sports-leagues"),
					placeholder: i18n.__("New group", "sports-leagues")
				},
				game_staff_groups: {
					title: i18n.__("Staff game groups", "sports-leagues"),
					item: i18n.__("Group", "sports-leagues"),
					desc: i18n.__("Staff in a game record, e.g. Coaching Staff.", "sports-leagues"),
					placeholder: i18n.__("New group", "sports-leagues")
				},
				official_groups: {
					title: i18n.__("Official groups", "sports-leagues"),
					item: i18n.__("Group", "sports-leagues"),
					desc: i18n.__("Game officials, e.g. Referees, Table officials.", "sports-leagues"),
					placeholder: i18n.__("New group", "sports-leagues")
				},
				tournament_types: {
					title: i18n.__("Tournament types", "sports-leagues"),
					item: i18n.__("Type", "sports-leagues"),
					desc: i18n.__("A choice on the tournament screen, e.g. League, Cup.", "sports-leagues"),
					placeholder: i18n.__("New type", "sports-leagues")
				},
				game_team_stats: {
					title: i18n.__("Team stats", "sports-leagues"),
					item: i18n.__("Team stat", "sports-leagues"),
					desc: "",
					placeholder: i18n.__("New team stat", "sports-leagues")
				}
			}
		};
	}
	// src/vue/admin-sport-setup/standingTabStrings.js
	/**
	* Sport Setup > Standing Rules tab strings (boards 5l / 5m / 5n, 0.15.0 Phase 5.4d) in SL's core text domain.
	*
	* Same path as sportSetupStrings.js: `wp.i18n` member calls with literal strings and domain, so
	* `make-pot` finds them in the unminified `admin/js/app/sport-setup.js`.
	*/
	/**
	* @returns {object} The tab's strings. Strings with variables are functions.
	*/
	function getStandingTabStrings() {
		const i18n = window.wp.i18n;
		return {
			title: i18n.__("Standing rules", "sports-leagues"),
			desc: i18n.__("Points for each result, how teams are ranked, and the table columns. Points go into each game when its result is set, so games already saved keep theirs. Standings set to Use Global follow the ranking and columns here; Custom ones keep their own.", "sports-leagues"),
			points: i18n.__("Points", "sports-leagues"),
			pointsOnNote: i18n.__("given for each result", "sports-leagues"),
			pointsOffNote: i18n.__("off: ranked by wins", "sports-leagues"),
			pointsSwitch: i18n.__("Points for results", "sports-leagues"),
			pointsHelp: i18n.__("Off for sports ranked by wins, such as basketball: the game and standing editors then skip points.", "sports-leagues"),
			pointsGroup: i18n.__("Points per result", "sports-leagues"),
			fullTime: i18n.__("Full time", "sports-leagues"),
			overtime: i18n.__("Overtime", "sports-leagues"),
			shootout: i18n.__("Shootout", "sports-leagues"),
			win: i18n.__("Win", "sports-leagues"),
			loss: i18n.__("Loss", "sports-leagues"),
			draw: i18n.__("Draw", "sports-leagues"),
			cellLabels: {
				points_ft_win: i18n.__("Full-time win", "sports-leagues"),
				points_ov_win: i18n.__("Overtime win", "sports-leagues"),
				points_pen_win: i18n.__("Shootout win", "sports-leagues"),
				points_ft_loss: i18n.__("Full-time loss", "sports-leagues"),
				points_ov_loss: i18n.__("Overtime loss", "sports-leagues"),
				points_pen_loss: i18n.__("Shootout loss", "sports-leagues"),
				points_draw: i18n.__("Draw", "sports-leagues")
			},
			structNone: i18n.__("Overtime and Shootout follow Game structure on the Sport tab: this sport has neither, so their points are not asked.", "sports-leagues"),
			structOt: i18n.__("Shootout is off in Game structure on the Sport tab, so its points are not asked. Leave a field empty when a result gives no points.", "sports-leagues"),
			structSo: i18n.__("Overtime is off in Game structure on the Sport tab, so its points are not asked. Leave a field empty when a result gives no points.", "sports-leagues"),
			structBoth: i18n.__("Overtime and Shootout follow Game structure on the Sport tab. Leave a field empty when a result gives no points.", "sports-leagues"),
			pointsGameNote: i18n.__("The game editor puts these points into a game when its result is set, and a single game can still get other points there. Changing them here doesn't touch games already saved.", "sports-leagues"),
			bonus: i18n.__("Bonus points", "sports-leagues"),
			bonusHelp: i18n.__("Entered per game, as in rugby: the game editor gets a Bonus Points field for each team.", "sports-leagues"),
			formLetters: i18n.__("Form letters", "sports-leagues"),
			formNote: i18n.__("team form in the game header", "sports-leagues"),
			formSample: i18n.__("Sample form", "sports-leagues"),
			ranking: i18n.__("Ranking", "sports-leagues"),
			rankingNote: i18n.__("ties broken top to bottom", "sports-leagues"),
			/** translators: %d: ranking rule number. */
			moveRule: (n) => i18n.sprintf(i18n.__("Move rule %d", "sports-leagues"), n),
			/** translators: %s: ranking rule (column name). */
			removeRule: (name) => i18n.sprintf(i18n.__("Remove rule %s", "sports-leagues"), name),
			ruleEmpty: i18n.__("No rule yet: teams keep the order they were added in. Add one below.", "sports-leagues"),
			ruleToAdd: i18n.__("Rule to add", "sports-leagues"),
			pickRule: i18n.__("Pick a rule…", "sports-leagues"),
			addRule: i18n.__("Add Rule", "sports-leagues"),
			rankFootFree: i18n.__("Each rule ranks by one built-in value, from the highest down. Premium adds Lowest first and ranks by any column.", "sports-leagues"),
			preview: i18n.__("Preview", "sports-leagues"),
			previewNote: i18n.__("sample teams, follows your columns and rules", "sports-leagues"),
			/** translators: %s: "Main table" or "Mini table". */
			tablePicked: (table) => i18n.sprintf(i18n.__("%s, picked in Columns", "sports-leagues"), table),
			mainTable: i18n.__("Main table", "sports-leagues"),
			miniTable: i18n.__("Mini table", "sports-leagues"),
			mainTableTab: i18n.__("Main Table", "sports-leagues"),
			miniTableTab: i18n.__("Mini Table", "sports-leagues"),
			table: i18n.__("Table", "sports-leagues"),
			width: i18n.__("Width", "sports-leagues"),
			fullWidth: i18n.__("Full Width", "sports-leagues"),
			phone: i18n.__("Phone", "sports-leagues"),
			rank: i18n.__("#", "sports-leagues"),
			team: i18n.__("Team", "sports-leagues"),
			sampleStanding: i18n.__("Sample standing", "sports-leagues"),
			pvNote: i18n.__("Sample teams and results, sorted by your ranking rules. A header with no short name prints its key (ft_win), as the site does today.", "sports-leagues"),
			/** translators: 1: short names of the columns dropped, 2: short names of the pinned columns. */
			phoneDropped: (dropped, pinned) => i18n.sprintf(i18n.__("Phone width: %1$s dropped from the right; the pinned %2$s stay.", "sports-leagues"), dropped, pinned),
			/** translators: %s: short names of the columns dropped. */
			phoneDroppedOnly: (dropped) => i18n.sprintf(i18n.__("Phone width: %s dropped from the right.", "sports-leagues"), dropped),
			phoneFits: i18n.__("Phone width: everything fits.", "sports-leagues"),
			columns: i18n.__("Columns", "sports-leagues"),
			/** translators: 1: number of columns shown, 2: number of columns. */
			shownOf: (shown, all) => i18n.sprintf(i18n.__("%1$d of %2$d shown", "sports-leagues"), shown, all),
			pinNote: i18n.__("Pinned columns are always shown. The rest are dropped from the right, one at a time, until the table fits the space it has.", "sports-leagues"),
			colHeader: i18n.__("Header", "sports-leagues"),
			colColumn: i18n.__("Column", "sports-leagues"),
			colBuiltin: i18n.__("Built-in", "sports-leagues"),
			colPinShow: i18n.__("Pin · Show", "sports-leagues"),
			pin: i18n.__("Pin", "sports-leagues"),
			showHide: i18n.__("Show or hide", "sports-leagues"),
			/** translators: %s: column name. */
			pinMain: (name) => i18n.sprintf(i18n.__("Pin %s in the main table", "sports-leagues"), name),
			/** translators: %s: column name. */
			pinMini: (name) => i18n.sprintf(i18n.__("Pin %s in the mini table", "sports-leagues"), name),
			/** translators: %s: column name. */
			showMain: (name) => i18n.sprintf(i18n.__("Show %s in the main table", "sports-leagues"), name),
			/** translators: %s: column name. */
			showMini: (name) => i18n.sprintf(i18n.__("Show %s in the mini table", "sports-leagues"), name),
			/** translators: %s: column short name. */
			headerIs: (abbr) => i18n.sprintf(i18n.__("Header: %s", "sports-leagues"), abbr),
			/** translators: %s: column key, e.g. ft_win. */
			noShort: (key) => i18n.sprintf(i18n.__("No short name: the table header prints %s", "sports-leagues"), key),
			name: i18n.__("Name", "sports-leagues"),
			shortName: i18n.__("Short name", "sports-leagues"),
			short: i18n.__("Short", "sports-leagues"),
			footMain: i18n.__("Main table: the standing page and the full shortcode. A rename here shows in both tables of every standing at once. Order and Shown apply to the standings set to Use Global.", "sports-leagues"),
			footMini: i18n.__("Mini table: widgets and the compact shortcode. A rename here shows in both tables of every standing at once. Order and Shown apply to the standings set to Use Global.", "sports-leagues"),
			teaser: i18n.__("Premium builds the table column by column: home and away records, last 10, streak, head-to-head, team stats and your own calculated columns.", "sports-leagues"),
			seePremium: i18n.__("See Premium", "sports-leagues"),
			pvNotePro: i18n.__("Sample teams and results; team stats are sample numbers. Sorted by your ranking rules, worked out the way a standing is.", "sports-leagues"),
			highest: i18n.__("Highest first", "sports-leagues"),
			lowest: i18n.__("Lowest first", "sports-leagues"),
			/** translators: %s: ranking rule (column name). */
			ruleOrder: (name) => i18n.sprintf(i18n.__("Order of rule %s", "sports-leagues"), name),
			shownGroup: i18n.__("Shown columns", "sports-leagues"),
			hiddenGroup: i18n.__("Hidden columns", "sports-leagues"),
			rankFootPro: i18n.__("A rule ranks by one column: built-in, team stat or calculated. A hidden column still ranks. Composed columns hold text (34-7), so they never rank.", "sports-leagues"),
			noRankable: i18n.__("Every column that can rank is used.", "sports-leagues"),
			types: {
				general: i18n.__("Built-in", "sports-leagues"),
				stats: i18n.__("Team stat", "sports-leagues"),
				composed: i18n.__("Composed", "sports-leagues"),
				calculated: i18n.__("Calculated", "sports-leagues")
			},
			typeDescs: {
				general: i18n.__("A value counted from results.", "sports-leagues"),
				stats: i18n.__("A team stat, the team's or its opponents'.", "sports-leagues"),
				composed: i18n.__("Two or three columns in one cell.", "sports-leagues"),
				calculated: i18n.__("Two columns: a sum, difference or ratio.", "sports-leagues")
			},
			typeExamples: {
				general: i18n.__("GP, W, Last 10, Streak", "sports-leagues"),
				stats: i18n.__("Rebounds", "sports-leagues"),
				composed: i18n.__("Home = 34-7", "sports-leagues"),
				calculated: i18n.__("Win% = W ÷ GP", "sports-leagues")
			},
			colType: i18n.__("Type", "sports-leagues"),
			colShownIn: i18n.__("Shown in", "sports-leagues"),
			colRanks: i18n.__("Ranks", "sports-leagues"),
			shown: {
				both: i18n.__("Both Tables", "sports-leagues"),
				main: i18n.__("Main Table", "sports-leagues"),
				mini: i18n.__("Mini Table", "sports-leagues"),
				hidden: i18n.__("Hidden", "sports-leagues")
			},
			/** translators: %d: ranking rule number. */
			ruleN: (n) => i18n.sprintf(i18n.__("Rule %d", "sports-leagues"), n),
			/** translators: 1: number of columns shown, 2: number of columns. */
			proCount: (shown, all) => i18n.sprintf(i18n.__("%1$d shown of %2$d", "sports-leagues"), shown, all),
			pinNotePro: i18n.__("Pinned columns are always shown. The rest are dropped from the right, one at a time, until the table fits the space it has (try Phone in the preview).", "sports-leagues"),
			pinned: i18n.__("Pinned", "sports-leagues"),
			unpin: i18n.__("Unpin", "sports-leagues"),
			showNote: i18n.__("Show", "sports-leagues"),
			actions: i18n.__("Actions", "sports-leagues"),
			/** translators: %s: column name. */
			moreActions: (name) => i18n.sprintf(i18n.__("Actions for %s", "sports-leagues"), name),
			/** translators: %s: column name. */
			showColumn: (name) => i18n.sprintf(i18n.__("Show %s", "sports-leagues"), name),
			/** translators: %s: column name. */
			editColumn: (name) => i18n.sprintf(i18n.__("Edit %s", "sports-leagues"), name),
			editShort: i18n.__("Edit", "sports-leagues"),
			deleteShort: i18n.__("Delete", "sports-leagues"),
			/** translators: %s: column name. */
			deleteTitle: (name) => i18n.sprintf(i18n.__("Delete %s?", "sports-leagues"), name),
			deleteText: i18n.__("Standings set to Use Global drop it and are recalculated. Custom ones keep their own copy.", "sports-leagues"),
			lockRule: i18n.__("Ranks teams: remove the rule first", "sports-leagues"),
			/** translators: %s: column names. */
			lockUsed: (names) => i18n.sprintf(i18n.__("Used by %s: change that column first", "sports-leagues"), names),
			addColumn: i18n.__("Add Column", "sports-leagues"),
			footPro: i18n.__("Standings set to Use Global follow these columns; Custom ones keep their own. The header is the short name. A hidden column stays in its place, greyed: it shows in no table but still feeds other columns and rules.", "sports-leagues"),
			noShortPro: i18n.__("No short name: the header prints the name", "sports-leagues"),
			hiddenNote: i18n.__("hidden", "sports-leagues"),
			games: {
				"": "",
				home: i18n.__("Home", "sports-leagues"),
				away: i18n.__("Away", "sports-leagues")
			},
			opponents: i18n.__("Opponents", "sports-leagues"),
			/** translators: %s: column ID. */
			missingColumn: (id) => i18n.sprintf(i18n.__("column %s?", "sports-leagues"), id),
			/** translators: %s: column name. */
			editTitle: (name) => i18n.sprintf(i18n.__("Edit Column: %s", "sports-leagues"), name),
			addTitle: i18n.__("Add a column", "sports-leagues"),
			typeLegend: i18n.__("Type", "sports-leagues"),
			typeFixed: i18n.__("The type can't change once a column is added.", "sports-leagues"),
			builtinNote: i18n.__("counted from results", "sports-leagues"),
			statNote: i18n.__("a team stat from the Stats tab", "sports-leagues"),
			findColumn: i18n.__("Find a column", "sports-leagues"),
			coreGroups: {
				results: i18n.__("Results", "sports-leagues"),
				scores: i18n.__("Scores and points", "sports-leagues"),
				form: i18n.__("Form", "sports-leagues"),
				records: i18n.__("Records", "sports-leagues")
			},
			inTable: i18n.__("in the table", "sports-leagues"),
			/** translators: %d: how many times the column is in the table. */
			inTableN: (n) => i18n.sprintf(i18n.__("in the table %d×", "sports-leagues"), n),
			inTableHidden: i18n.__("in the table, hidden", "sports-leagues"),
			recordsNote: i18n.__("Division and Conference Record need conferences on the tournament.", "sports-leagues"),
			noMatch: i18n.__("No column matches.", "sports-leagues"),
			noTeamStats: i18n.__("No team stats yet: add them on the Stats tab.", "sports-leagues"),
			gamesLabel: i18n.__("Games", "sports-leagues"),
			gamesAll: i18n.__("All", "sports-leagues"),
			whose: i18n.__("Whose", "sports-leagues"),
			teams: i18n.__("The team's", "sports-leagues"),
			opponentsOf: i18n.__("Opponents'", "sports-leagues"),
			columnsLabel: i18n.__("Columns", "sports-leagues"),
			/** translators: %d: field number (1, 2 or 3). */
			columnN: (n) => i18n.sprintf(i18n.__("Column %d", "sports-leagues"), n),
			choose: i18n.__("Choose…", "sports-leagues"),
			none: i18n.__("None", "sports-leagues"),
			count: i18n.__("Count", "sports-leagues"),
			/** translators: %d: field number (1 or 2). */
			fieldN: (n) => i18n.sprintf(i18n.__("Field %d", "sports-leagues"), n),
			calculation: i18n.__("Calculation", "sports-leagues"),
			calcLabels: {
				sum: i18n.__("+ sum", "sports-leagues"),
				difference: i18n.__("− difference", "sports-leagues"),
				ratio: i18n.__("÷ ratio", "sports-leagues"),
				ratio_pr: i18n.__("÷ as %", "sports-leagues")
			},
			decimals: i18n.__("Decimals", "sports-leagues"),
			countNote: i18n.__("Only Built-in and Team stat columns can be counted: a composed cell holds text, and a calculated one is worked out after them.", "sports-leagues"),
			display: i18n.__("Display", "sports-leagues"),
			hiddenHint: i18n.__("Hidden: in no table. It still feeds other columns, and a ranking rule can use it.", "sports-leagues"),
			/** translators: 1: sample team name, 2: the value it gets. */
			sampleGets: (team, value) => i18n.sprintf(i18n.__("%1$s gets %2$s", "sports-leagues"), team, value),
			addHint: i18n.__("The new column goes at the end, in both tables. Edit it later to show it in one table only. Nothing is stored until Save Changes.", "sports-leagues"),
			editHint: i18n.__("Nothing is stored until Save Changes. Standings set to Use Global follow it; Custom ones keep their own columns.", "sports-leagues"),
			apply: i18n.__("Done", "sports-leagues"),
			/** translators: 1: standings done, 2: standings set to Use Global. */
			recalcRunning: (done, total) => i18n.sprintf(i18n._n("Changes saved. Recalculating the standings set to Use Global: %1$d of %2$d.", "Changes saved. Recalculating the standings set to Use Global: %1$d of %2$d.", total, "sports-leagues"), done, total),
			/** translators: %d: standings set to Use Global. */
			recalcDone: (total) => i18n.sprintf(i18n._n("Changes saved. %d standing set to Use Global is up to date (frozen ones keep their values).", "Changes saved. %d standings set to Use Global are up to date (frozen ones keep their values).", total, "sports-leagues"), total),
			/** translators: 1: standings done, 2: standings set to Use Global. */
			recalcFailed: (done, total) => i18n.sprintf(i18n.__("Changes saved, but recalculating stopped at %1$d of %2$d standings set to Use Global.", "sports-leagues"), done, total),
			recalcRetry: i18n.__("Try again", "sports-leagues")
		};
	}
	// src/vue/admin-standing/components/StandingRules.vue
	var _hoisted_1$5 = { class: "sl-te-ch" };
	var _hoisted_2$4 = { class: "sl-te-ci" };
	var _hoisted_3$4 = { class: "sl-stt-strip sl-srr-strip" };
	var _hoisted_4$4 = { class: "sl-srr-srcw" };
	var _hoisted_5$4 = ["aria-checked", "aria-expanded"];
	var _hoisted_6$4 = ["onKeydown"];
	var _hoisted_7$4 = { id: "sl-srr-pop-t" };
	var _hoisted_8$4 = { class: "sl-srr-pop-a" };
	var _hoisted_9$4 = { class: "sl-stt-hint" };
	var _hoisted_10$4 = ["href"];
	var _hoisted_11$4 = {
		key: 0,
		class: "sl-srr-idle"
	};
	var _hoisted_12$4 = { class: "sl-te-split" };
	var _hoisted_13$4 = { class: "sl-te-split-l" };
	var _hoisted_14$4 = { class: "sl-te-st-t" };
	var _hoisted_15$3 = { class: "sl-te-st-d" };
	var _hoisted_16$3 = { class: "sl-srr-body sl-srr-rkro" };
	var _hoisted_17$2 = {
		key: 0,
		class: "sl-srr-empty"
	};
	var _hoisted_18$2 = { class: "sl-te-badge is-warn" };
	var _hoisted_19$2 = { class: "sl-te-split" };
	var _hoisted_20$2 = { class: "sl-te-split-l" };
	var _hoisted_21$2 = { class: "sl-te-st-t" };
	var _hoisted_22$2 = { class: "sl-te-st-d" };
	var _hoisted_23$2 = { class: "sl-srr-body" };
	var _hoisted_24$2 = { class: "sl-srr-sub" };
	var _hoisted_25$1 = { class: "sl-srr-ccl" };
	var _hoisted_26$1 = ["title"];
	var _hoisted_27$1 = ["aria-label"];
	var _hoisted_28$1 = { class: "sl-te-split" };
	var _hoisted_29 = { class: "sl-te-split-l" };
	var _hoisted_30 = { class: "sl-te-st-t" };
	var _hoisted_31 = { class: "sl-te-st-d" };
	var _hoisted_32 = { class: "sl-srr-body" };
	var _hoisted_33 = { class: "sl-srr-rk" };
	var _hoisted_34 = ["aria-label"];
	var _hoisted_35 = { class: "sl-srr-n" };
	var _hoisted_36 = { class: "sl-srr-nm" };
	var _hoisted_37 = {
		key: 0,
		class: "sl-sr-ab"
	};
	var _hoisted_38 = {
		key: 1,
		class: "sl-sr-rkh"
	};
	var _hoisted_39 = ["aria-label"];
	var _hoisted_40 = ["data-label"];
	var _hoisted_41 = ["onUpdate:modelValue", "name"];
	var _hoisted_42 = ["data-label"];
	var _hoisted_43 = ["onUpdate:modelValue", "name"];
	var _hoisted_44 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_45 = {
		key: 1,
		class: "sl-srr-empty"
	};
	var _hoisted_46 = { class: "sl-te-badge is-warn" };
	var _hoisted_47 = {
		key: 0,
		class: "sl-srr-add"
	};
	var _hoisted_48 = {
		class: "screen-reader-text",
		for: "sl-srr-rkadd"
	};
	var _hoisted_49 = ["onKeydown"];
	var _hoisted_50 = { value: "" };
	var _hoisted_51 = ["label"];
	var _hoisted_52 = ["value"];
	var _hoisted_53 = ["label"];
	var _hoisted_54 = ["value"];
	var _hoisted_55 = ["value"];
	var _hoisted_56 = ["disabled"];
	var _hoisted_57 = { class: "sl-srr-foot" };
	var _hoisted_58 = {
		key: 0,
		class: "sl-te-split"
	};
	var _hoisted_59 = { class: "sl-te-split-l" };
	var _hoisted_60 = { class: "sl-te-st-t" };
	var _hoisted_61 = { class: "sl-te-st-d" };
	var _hoisted_62 = { class: "sl-srr-body" };
	var _hoisted_63 = { class: "sl-srr-cl" };
	var _hoisted_64 = {
		key: 0,
		class: "sl-srr-gh"
	};
	var _hoisted_65 = { class: "sl-te-cc" };
	var _hoisted_66 = { class: "sl-srr-ghn" };
	var _hoisted_67 = ["aria-expanded"];
	var _hoisted_68 = { class: "sl-te-cc" };
	var _hoisted_69 = { class: "sl-srr-ghn" };
	var _hoisted_70 = ["aria-label"];
	var _hoisted_71 = ["title"];
	var _hoisted_72 = { class: "sl-srr-nm" };
	var _hoisted_73 = ["aria-label", "onClick"];
	var _hoisted_74 = {
		key: 0,
		class: "sl-sr-pdet"
	};
	var _hoisted_75 = {
		key: 1,
		class: "sl-st-f"
	};
	var _hoisted_76 = ["aria-label", "title"];
	var _hoisted_77 = {
		key: 3,
		class: "sl-srr-tag is-rule"
	};
	var _hoisted_78 = {
		key: 4,
		class: "sl-srr-tag is-where"
	};
	var _hoisted_79 = { class: "sl-srr-pe" };
	var _hoisted_80 = { class: "sl-srr-mw" };
	var _hoisted_81 = [
		"id",
		"aria-expanded",
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_82 = ["aria-label"];
	var _hoisted_83 = ["onClick"];
	var _hoisted_84 = ["onClick"];
	var _hoisted_85 = { class: "sl-srr-mit" };
	var _hoisted_86 = ["onClick"];
	var _hoisted_87 = [
		"aria-label",
		"aria-pressed",
		"title",
		"onClick"
	];
	var _hoisted_88 = {
		key: 0,
		class: "sl-st-popw is-line sl-srr-delw"
	};
	var _hoisted_89 = ["aria-label", "onKeydown"];
	var _hoisted_90 = { class: "sl-st-delq" };
	var _hoisted_91 = ["onClick"];
	var _hoisted_92 = {
		key: 3,
		class: "sl-srr-cadd"
	};
	var _hoisted_93 = { class: "sl-srr-foot" };
	var _hoisted_94 = {
		key: 1,
		class: "sl-te-split"
	};
	var _hoisted_95 = { class: "sl-te-split-l" };
	var _hoisted_96 = { class: "sl-te-st-t" };
	var _hoisted_97 = { class: "sl-te-st-d" };
	var _hoisted_98 = { class: "sl-srr-body" };
	var _hoisted_99 = { class: "sl-srr-two" };
	var _hoisted_100 = { class: "sl-srr-gh" };
	var _hoisted_101 = { class: "sl-te-cc" };
	var _hoisted_102 = { class: "sl-srr-ghn" };
	var _hoisted_103 = ["aria-label"];
	var _hoisted_104 = ["title"];
	var _hoisted_105 = { class: "sl-srr-nm" };
	var _hoisted_106 = { class: "sl-srr-pe" };
	var _hoisted_107 = [
		"aria-label",
		"aria-pressed",
		"title",
		"onClick"
	];
	var _hoisted_108 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_109 = { class: "sl-srr-div" };
	var _hoisted_110 = ["title"];
	var _hoisted_111 = { class: "sl-srr-nm" };
	var _hoisted_112 = { class: "sl-srr-pe" };
	var _hoisted_113 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_114 = { class: "sl-srr-foot" };
	var _sfc_main$4 = {
		__name: "StandingRules",
		setup(__props) {
			/**
			* Ranking and Columns card of the standing editor (boards 15d / 15e, 0.15.0 5d.3r r.3).
			*
			* Use Global Settings shows the Standing Rules tab's ranking and main / mini columns, read only.
			* Custom edits this standing's copy in label-left sections:
			* - Ranking: rule rows (Premium adds Highest / Lowest first), Add Rule = a link, then a short select.
			* - Columns, Premium: "In the tables" + a folded "Hidden" group (helpers that feed other columns); the
			*   rule / Main only / Mini only tags only when they apply; Edit + Delete (or the lock) on hover; the name
			*   opens Edit (the Standing Rules tab's ColumnDialog).
			* - Columns, free: the main and mini lists side by side, shown first in order, the rest under Not shown.
			*   Names stay Sport Setup's (shared by every standing), so there's no Rename.
			* A column shown again goes to the end of its list. Going back to global asks first: the copy is dropped
			* (store `makeGlobal()`, server `set_use_global()`).
			*
			* Writes the shared store only; `posted()` sends `_sl_use_global` and the lists.
			*/
			const s = payload.strings || {};
			const urls = payload.urls || {};
			const structure = payload.structure || {};
			const ss = getSportSetupStrings();
			const sr = getStandingTabStrings();
			const childStrings = {
				...ss,
				sr
			};
			/**
			* Fills `%s` / `%d` / `%1$s` placeholders in order.
			*
			* @param {string} text
			* @param {...*}   args
			* @returns {string}
			*/
			function fmt(text, ...args) {
				let next = 0;
				return String(text || "").replace(/%(?:(\d)\$)?[sd]/g, (match, position) => String(args[position ? position - 1 : next++] ?? ""));
			}
			const listFormat = (() => {
				try {
					return new Intl.ListFormat(document.documentElement.lang || void 0, { type: "conjunction" });
				} catch (e) {
					return null;
				}
			})();
			const joinNames = (names) => listFormat ? listFormat.format(names) : names.join(", ");
			const pro = (0, vue.computed)(() => state.pro);
			const free = (0, vue.computed)(() => state.free);
			const confirmOpen = (0, vue.ref)(false);
			const confirmBtn = (0, vue.ref)(null);
			const switchBtn = (0, vue.ref)(null);
			function toggleSource() {
				if (state.useGlobal) {
					makeCustom();
					return;
				}
				confirmOpen.value = !confirmOpen.value;
				if (confirmOpen.value) (0, vue.nextTick)(() => confirmBtn.value?.focus());
			}
			function confirmGlobal() {
				confirmOpen.value = false;
				addOpen.value = false;
				delId.value = "";
				makeGlobal();
				(0, vue.nextTick)(() => switchBtn.value?.focus());
			}
			function cancelGlobal() {
				confirmOpen.value = false;
				switchBtn.value?.focus();
			}
			const rankIdle = (0, vue.computed)(() => {
				if (state.frozen) return s.rankIdleFrozen;
				return state.manualOrdering || pro.value?.manualFilling ? s.rankIdleOrdering : "";
			});
			const freeConfig = payload.free?.standingConfig || {};
			const freeName = (slug) => freeConfig[slug]?.name || freeConfig[slug]?.origin || slug;
			const freeAbbr = (slug) => freeConfig[slug]?.abbr && freeConfig[slug].abbr !== slug ? freeConfig[slug].abbr : "";
			const freeAbbrTitle = (slug) => freeAbbr(slug) ? sr.headerIs(freeAbbr(slug)) : sr.noShort(slug);
			const proHeader = (column) => realAbbr(column) || column.name || column.id;
			const globalLists = pro.value ? globalPro() : globalFree();
			const globalRanking = (0, vue.computed)(() => {
				if (!globalLists) return [];
				if (pro.value) {
					const byId = new Map(globalLists.columns.map((column) => [column.id, column]));
					return globalLists.rankingRules.map((rule) => ({
						key: rule.id,
						name: byId.get(rule.id)?.name || rule.text || rule.id,
						dir: "asc" === rule.order ? s.lowestFirst : s.highestFirst
					}));
				}
				return globalLists.rankingRules.map((slug) => ({
					key: slug,
					name: freeName(slug),
					dir: s.highestFirst
				}));
			});
			const globalTables = (0, vue.computed)(() => {
				if (!globalLists) return [];
				return [{
					key: "main",
					title: s.mainTable
				}, {
					key: "mini",
					title: s.miniTable
				}].map((table) => {
					let columns;
					if (pro.value) columns = globalLists.columns.filter((column) => inTable(column, table.key)).map((column) => ({
						key: column.id,
						name: proHeader(column),
						title: column.name,
						pin: column.pin
					}));
					else columns = ("mini" === table.key ? globalLists.columnsMiniOrder : globalLists.columnsOrder).filter((column) => column.display).map((column) => ({
						key: column.slug,
						name: freeName(column.slug),
						title: freeAbbr(column.slug),
						pin: !!column.pin
					}));
					return {
						...table,
						columns
					};
				});
			});
			const points = payload.points || {};
			const withDraws = hasDraws(structure.sport || "");
			const pointsConfig = {
				points_ft_win: points.ft_win,
				points_ov_win: points.ov_win,
				points_pen_win: points.pen_win,
				points_draw: points.draw,
				points_ft_loss: points.ft_loss,
				points_ov_loss: points.ov_loss,
				points_pen_loss: points.pen_loss
			};
			const rankList = (0, vue.computed)({
				get: () => pro.value ? pro.value.rankingRules : free.value.rankingRules,
				set: (list) => {
					const target = pro.value ? pro.value.rankingRules : free.value.rankingRules;
					target.splice(0, target.length, ...list);
				}
			});
			const proById = (0, vue.computed)(() => new Map((pro.value?.columns || []).map((column) => [String(column.id), column])));
			const proName = (id) => proById.value.get(String(id))?.name || sr.missingColumn(id);
			const proHidden = (id) => "hidden" === proById.value.get(String(id))?.visibility;
			const proLabel = (column) => column.abbr && column.abbr !== column.name ? `${column.name} (${column.abbr})` : column.name || column.id;
			const ruleKey = (rule) => pro.value ? rule.id : rule;
			const ruleName = (rule) => pro.value ? proName(rule.id) : freeName(rule);
			const ruleAbbr = (rule) => {
				if (pro.value) {
					const abbr = proById.value.get(String(rule.id))?.abbr || "";
					return abbr !== proName(rule.id) ? abbr : "";
				}
				return freeAbbr(rule);
			};
			const freeRulesLeft = (0, vue.computed)(() => (payload.free?.rulesAvailable || FREE_RULES).filter((slug) => !free.value?.rankingRules.includes(slug)));
			const proRulesLeft = (0, vue.computed)(() => (pro.value?.columns || []).filter((column) => canRank(column) && !pro.value.rankingRules.some((rule) => String(rule.id) === String(column.id))));
			const proRulesShown = (0, vue.computed)(() => proRulesLeft.value.filter((column) => "hidden" !== column.visibility));
			const proRulesHidden = (0, vue.computed)(() => proRulesLeft.value.filter((column) => "hidden" === column.visibility));
			const rulesLeft = (0, vue.computed)(() => (pro.value ? proRulesLeft.value.length : freeRulesLeft.value.length) > 0);
			const newRule = (0, vue.ref)("");
			const addOpen = (0, vue.ref)(false);
			const addLink = (0, vue.ref)(null);
			const addSelect = (0, vue.ref)(null);
			function openAdd() {
				addOpen.value = true;
				(0, vue.nextTick)(() => addSelect.value?.focus());
			}
			function closeAdd() {
				addOpen.value = false;
				newRule.value = "";
				(0, vue.nextTick)(() => addLink.value?.focus());
			}
			function addRule() {
				if (pro.value) {
					const column = proById.value.get(newRule.value);
					if (column && canRank(column) && !pro.value.rankingRules.some((rule) => String(rule.id) === String(column.id))) pro.value.rankingRules.push({
						id: String(column.id),
						text: column.name,
						order: ""
					});
				} else if (newRule.value && !free.value.rankingRules.includes(newRule.value)) free.value.rankingRules.push(newRule.value);
				closeAdd();
			}
			function freeTable(key) {
				const list = "mini" === key ? free.value.columnsMiniOrder : free.value.columnsOrder;
				const on = list.filter((column) => column.display);
				const off = list.filter((column) => !column.display);
				return {
					key,
					list,
					on,
					off,
					title: "mini" === key ? s.miniTable : s.mainTable,
					where: "mini" === key ? s.miniTableWhere : s.mainTableWhere,
					pinLabel: "mini" === key ? sr.pinMini : sr.pinMain,
					showLabel: "mini" === key ? sr.showMini : sr.showMain,
					setOn: (ordered) => list.splice(0, list.length, ...ordered, ...off)
				};
			}
			const freeTables = (0, vue.computed)(() => free.value ? [freeTable("main"), freeTable("mini")] : []);
			function setFreeShown(list, column, show) {
				column.display = show;
				const rest = list.filter((item) => item !== column);
				const on = rest.filter((item) => item.display);
				const off = rest.filter((item) => !item.display);
				list.splice(0, list.length, ...show ? [
					...on,
					column,
					...off
				] : [
					...on,
					...off,
					column
				]);
			}
			const hiddenOpen = (0, vue.ref)(false);
			const proShown = (0, vue.computed)(() => (pro.value?.columns || []).filter((column) => "hidden" !== column.visibility));
			const proHiddenList = (0, vue.computed)(() => (pro.value?.columns || []).filter((column) => "hidden" === column.visibility));
			const proGroups = (0, vue.computed)(() => {
				const groups = [{
					key: "shown",
					list: proShown.value,
					set: (ordered) => pro.value.columns.splice(0, pro.value.columns.length, ...ordered, ...proHiddenList.value)
				}];
				if (proHiddenList.value.length) groups.push({
					key: "hidden",
					list: proHiddenList.value,
					set: (ordered) => pro.value.columns.splice(0, pro.value.columns.length, ...proShown.value, ...ordered)
				});
				return groups;
			});
			function setProHidden(column, hide) {
				column.visibility = hide ? "hidden" : "";
				const rest = pro.value.columns.filter((item) => item !== column);
				const shown = rest.filter((item) => "hidden" !== item.visibility);
				const hidden = rest.filter((item) => "hidden" === item.visibility);
				pro.value.columns.splice(0, pro.value.columns.length, ...hide ? [
					...shown,
					...hidden,
					column
				] : [
					...shown,
					column,
					...hidden
				]);
			}
			const abbrOf = (id) => {
				const column = proById.value.get(String(id));
				return column ? realAbbr(column) || column.name || id : sr.missingColumn(id);
			};
			const proOptions = {
				core: rulesPro?.options?.core || {},
				stats: (rulesPro?.options?.stats || []).map((stat) => ({
					...stat,
					key: String(stat.key)
				}))
			};
			const proRows = (0, vue.computed)(() => {
				const columns = pro.value?.columns || [];
				const ranking = pro.value?.rankingRules || [];
				return new Map(columns.map((column) => {
					const name = column.name || column.id;
					const rule = ruleNumber(ranking, String(column.id));
					const users = columnUsers(columns, column.id);
					let lock = "";
					if (rule) lock = s.lockRule;
					else if (users.length) lock = fmt(s.lockUsed, joinNames(users.map((user) => user.name || user.id)));
					let abbrTitle = sr.noShortPro;
					if (realAbbr(column)) abbrTitle = sr.headerIs(column.abbr);
					else if (column.abbr) abbrTitle = sr.noShort(column.abbr);
					return [column.id, {
						name,
						detail: columnDetail(column, proOptions, sr),
						formula: columnFormula(column, abbrOf),
						abbrTitle,
						rule,
						users,
						lock,
						where: {
							full: s.mainOnly,
							mini: s.miniOnly
						}[column.layout] || ""
					}];
				}));
			});
			const proRow = (column) => proRows.value.get(column.id) || {
				name: column.id,
				formula: [],
				style: {}
			};
			const hiddenNote = (0, vue.computed)(() => {
				const columns = pro.value?.columns || [];
				const names = [];
				proHiddenList.value.forEach((column) => {
					columnUsers(columns, column.id).forEach((user) => {
						const name = proHeader(user);
						if (!names.includes(name)) names.push(name);
					});
				});
				return names.length ? fmt(s.hiddenFeeds, joinNames(names)) : s.hiddenNone;
			});
			const delId = (0, vue.ref)("");
			const delLine = (0, vue.ref)(null);
			let delTrigger = null;
			function toggleDelete(column) {
				if (delId.value === column.id) {
					closeDelete();
					return;
				}
				delTrigger = document.activeElement;
				delId.value = column.id;
				(0, vue.nextTick)(() => {
					(Array.isArray(delLine.value) ? delLine.value[0] : delLine.value)?.focus();
				});
			}
			function closeDelete() {
				delId.value = "";
				delTrigger?.focus?.();
				delTrigger = null;
			}
			const menuId = (0, vue.ref)("");
			const menuEl = (0, vue.ref)(null);
			const moreBtn = (column) => document.getElementById("sl-srr-more-" + column.id);
			const menuItems = () => {
				const el = Array.isArray(menuEl.value) ? menuEl.value[0] : menuEl.value;
				return el ? [...el.querySelectorAll("[role=\"menuitem\"]")] : [];
			};
			function closeMenu(refocus = true) {
				const column = pro.value?.columns.find((item) => item.id === menuId.value);
				menuId.value = "";
				if (refocus && column) moreBtn(column)?.focus();
			}
			function toggleMenu(column) {
				if (menuId.value === column.id) {
					closeMenu();
					return;
				}
				delId.value = "";
				menuId.value = column.id;
				(0, vue.nextTick)(() => menuItems()[0]?.focus());
			}
			function onMenuKey(event) {
				const items = menuItems();
				const index = items.indexOf(document.activeElement);
				const next = {
					ArrowDown: index + 1,
					ArrowUp: index - 1,
					Home: 0,
					End: items.length - 1
				}[event.key];
				if ("Escape" === event.key) {
					event.preventDefault();
					event.stopPropagation();
					closeMenu();
				} else if ("Tab" === event.key) closeMenu(false);
				else if (void 0 !== next && items.length) {
					event.preventDefault();
					items[(next + items.length) % items.length].focus();
				}
			}
			function menuEdit(column) {
				closeMenu();
				openColumn(column);
			}
			function menuPin(column) {
				column.pin = !column.pin;
				closeMenu();
			}
			function menuDelete(column) {
				closeMenu();
				toggleDelete(column);
			}
			function onPointerDown(event) {
				if (menuId.value && !event.target.closest?.(".sl-srr-mw")) closeMenu(false);
			}
			(0, vue.onMounted)(() => document.addEventListener("pointerdown", onPointerDown));
			(0, vue.onBeforeUnmount)(() => document.removeEventListener("pointerdown", onPointerDown));
			function deleteColumn(column) {
				delId.value = "";
				delTrigger = null;
				const index = pro.value.columns.indexOf(column);
				if (index > -1 && !ruleNumber(pro.value.rankingRules, String(column.id)) && !columnUsers(pro.value.columns, column.id).length) pro.value.columns.splice(index, 1);
			}
			const maxId = (0, vue.ref)(0);
			(0, vue.watch)(() => (pro.value?.columns || []).map((column) => column.id), (ids) => {
				maxId.value = Math.max(maxId.value, 0, ...ids.map((id) => parseInt(id, 10) || 0), ...(rulesPro?.columns || []).map((column) => parseInt(column.id, 10) || 0));
			}, { immediate: true });
			const dialogOpen = (0, vue.ref)(false);
			const dialogColumn = (0, vue.ref)(null);
			function openColumn(column) {
				dialogColumn.value = column;
				dialogOpen.value = true;
			}
			function applyColumn(column) {
				dialogOpen.value = false;
				if (dialogColumn.value) {
					const wasHidden = "hidden" === dialogColumn.value.visibility;
					Object.assign(dialogColumn.value, column);
					if (wasHidden !== ("hidden" === dialogColumn.value.visibility)) setProHidden(dialogColumn.value, !wasHidden);
					return;
				}
				maxId.value += 1;
				const added = {
					...column,
					id: String(maxId.value)
				};
				pro.value.columns.push(added);
				if ("hidden" !== added.visibility) setProHidden(added, false);
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					id: "sl-std-rules",
					class: (0, vue.normalizeClass)(["sl-te-card sl-srr", { "has-pop": confirmOpen.value || menuId.value }])
				}, [
					(0, vue.createElementVNode)("div", _hoisted_1$5, [(0, vue.createElementVNode)("span", _hoisted_2$4, [(0, vue.createVNode)(_sfc_main$7, {
						name: "sliders",
						size: 20
					})]), (0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(s).rulesTitle), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_3$4, [(0, vue.createElementVNode)("span", _hoisted_4$4, [(0, vue.createElementVNode)("button", {
						ref_key: "switchBtn",
						ref: switchBtn,
						type: "button",
						class: "sl-te-toggle",
						role: "switch",
						"aria-checked": (0, vue.unref)(state).useGlobal ? "true" : "false",
						"aria-expanded": confirmOpen.value ? "true" : void 0,
						onClick: toggleSource
					}, [_cache[6] || (_cache[6] = (0, vue.createElementVNode)("i", null, null, -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).useGlobal), 1)], 8, _hoisted_5$4), confirmOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						key: 0,
						class: "sl-srr-pop",
						role: "dialog",
						"aria-labelledby": "sl-srr-pop-t",
						onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(cancelGlobal, ["stop", "prevent"]), ["esc"])
					}, [
						(0, vue.createElementVNode)("b", _hoisted_7$4, (0, vue.toDisplayString)((0, vue.unref)(s).confirmGlobal), 1),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).confirmGlobalText), 1),
						(0, vue.createElementVNode)("span", _hoisted_8$4, [(0, vue.createElementVNode)("button", {
							ref_key: "confirmBtn",
							ref: confirmBtn,
							type: "button",
							class: "button button-primary",
							onClick: confirmGlobal
						}, (0, vue.toDisplayString)((0, vue.unref)(s).useGlobal), 513), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: cancelGlobal
						}, (0, vue.toDisplayString)((0, vue.unref)(s).cancel), 1)])
					], 40, _hoisted_6$4)) : (0, vue.createCommentVNode)("", true)])]),
					(0, vue.createElementVNode)("p", _hoisted_9$4, [_cache[8] || (_cache[8] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-info-outline",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createElementVNode)("span", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(state).useGlobal ? (0, vue.unref)(s).hintRulesGlobal : (0, vue.unref)(s).hintRulesCustom) + " ", 1), (0, vue.unref)(urls).rules ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
						key: 0,
						href: (0, vue.unref)(urls).rules,
						target: "_blank",
						rel: "noopener"
					}, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).editRules), 1), _cache[7] || (_cache[7] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-external sl-srr-ext",
						"aria-hidden": "true"
					}, null, -1))], 8, _hoisted_10$4)) : (0, vue.createCommentVNode)("", true)])]),
					rankIdle.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_11$4, [_cache[9] || (_cache[9] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-info-outline",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(rankIdle.value), 1)])) : (0, vue.createCommentVNode)("", true),
					(0, vue.unref)(state).useGlobal ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("div", _hoisted_12$4, [(0, vue.createElementVNode)("div", _hoisted_13$4, [(0, vue.createElementVNode)("span", _hoisted_14$4, (0, vue.toDisplayString)((0, vue.unref)(s).ranking), 1), (0, vue.createElementVNode)("span", _hoisted_15$3, (0, vue.toDisplayString)((0, vue.unref)(s).rankingDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_16$3, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(globalRanking.value, (rule, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", { key: rule.key }, [
							(0, vue.createElementVNode)("i", null, (0, vue.toDisplayString)(index + 1), 1),
							(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(rule.name), 1),
							(0, vue.createElementVNode)("em", null, (0, vue.toDisplayString)(rule.dir), 1)
						]);
					}), 128)), !globalRanking.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_17$2, [(0, vue.createElementVNode)("span", _hoisted_18$2, (0, vue.toDisplayString)((0, vue.unref)(s).noRule), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(s).noRuleHint), 1)])) : (0, vue.createCommentVNode)("", true)])]), (0, vue.createElementVNode)("div", _hoisted_19$2, [(0, vue.createElementVNode)("div", _hoisted_20$2, [(0, vue.createElementVNode)("span", _hoisted_21$2, (0, vue.toDisplayString)((0, vue.unref)(s).columns), 1), (0, vue.createElementVNode)("span", _hoisted_22$2, (0, vue.toDisplayString)((0, vue.unref)(s).columnsDescGlobal), 1)]), (0, vue.createElementVNode)("div", _hoisted_23$2, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(globalTables.value, (table) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: table.key }, [(0, vue.createElementVNode)("span", _hoisted_24$2, (0, vue.toDisplayString)(table.title), 1), (0, vue.createElementVNode)("div", _hoisted_25$1, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(table.columns, (column) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: column.key,
								class: "sl-srr-col",
								title: column.title
							}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(column.name), 1), column.pin ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 0,
								class: "dashicons dashicons-admin-post",
								role: "img",
								"aria-label": (0, vue.unref)(s).pinned
							}, null, 8, _hoisted_27$1)) : (0, vue.createCommentVNode)("", true)], 8, _hoisted_26$1);
						}), 128))])], 64);
					}), 128))])])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.createElementVNode)("div", _hoisted_28$1, [(0, vue.createElementVNode)("div", _hoisted_29, [(0, vue.createElementVNode)("span", _hoisted_30, (0, vue.toDisplayString)((0, vue.unref)(s).ranking), 1), (0, vue.createElementVNode)("span", _hoisted_31, (0, vue.toDisplayString)((0, vue.unref)(s).rankingDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_32, [
						(0, vue.createElementVNode)("div", _hoisted_33, [rankList.value.length ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(lo), {
							key: 0,
							modelValue: rankList.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => rankList.value = $event),
							animation: 150,
							handle: ".sl-sr-drag",
							"aria-label": (0, vue.unref)(s).ranking
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rankList.value, (rule, index) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: ruleKey(rule),
									class: (0, vue.normalizeClass)(["sl-srr-rkr", { "is-free": !pro.value }])
								}, [
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-sr-drag",
										"aria-label": (0, vue.unref)(sr).moveRule(index + 1)
									}, [..._cache[10] || (_cache[10] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-menu",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_34),
									(0, vue.createElementVNode)("span", _hoisted_35, (0, vue.toDisplayString)(index + 1), 1),
									(0, vue.createElementVNode)("span", _hoisted_36, [
										(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(ruleName(rule)), 1),
										ruleAbbr(rule) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_37, (0, vue.toDisplayString)(ruleAbbr(rule)), 1)) : (0, vue.createCommentVNode)("", true),
										pro.value && proHidden(rule.id) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_38, (0, vue.toDisplayString)((0, vue.unref)(sr).hiddenNote), 1)) : (0, vue.createCommentVNode)("", true)
									]),
									pro.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: 0,
										class: "sl-tgc sl-sr-tgc sl-sr-ord",
										role: "radiogroup",
										"aria-label": (0, vue.unref)(sr).ruleOrder(ruleName(rule))
									}, [(0, vue.createElementVNode)("label", {
										class: "sl-tgc__plain",
										"data-label": (0, vue.unref)(sr).highest
									}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
										"onUpdate:modelValue": ($event) => rule.order = $event,
										type: "radio",
										name: "sl-srr-ord-" + rule.id,
										value: ""
									}, null, 8, _hoisted_41), [[vue.vModelRadio, rule.order]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).highest), 1)], 8, _hoisted_40), (0, vue.createElementVNode)("label", {
										class: "sl-tgc__plain",
										"data-label": (0, vue.unref)(sr).lowest
									}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
										"onUpdate:modelValue": ($event) => rule.order = $event,
										type: "radio",
										name: "sl-srr-ord-" + rule.id,
										value: "asc"
									}, null, 8, _hoisted_43), [[vue.vModelRadio, rule.order]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).lowest), 1)], 8, _hoisted_42)], 8, _hoisted_39)) : (0, vue.createCommentVNode)("", true),
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-ss-ib is-del",
										"aria-label": (0, vue.unref)(sr).removeRule(ruleName(rule)),
										title: (0, vue.unref)(ss).removeShort,
										onClick: ($event) => rankList.value = rankList.value.filter((item) => item !== rule)
									}, [..._cache[11] || (_cache[11] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-no-alt",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_44)
								], 2);
							}), 128))]),
							_: 1
						}, 8, ["modelValue", "aria-label"])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_45, [(0, vue.createElementVNode)("span", _hoisted_46, (0, vue.toDisplayString)((0, vue.unref)(s).noRule), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(s).noRuleHint), 1)]))]),
						addOpen.value || rulesLeft.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_47, [!addOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							ref_key: "addLink",
							ref: addLink,
							type: "button",
							class: "button-link sl-srr-addl",
							onClick: openAdd
						}, [_cache[12] || (_cache[12] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-plus-alt2",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).addRule), 1)], 512)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [
							(0, vue.createElementVNode)("label", _hoisted_48, (0, vue.toDisplayString)((0, vue.unref)(sr).ruleToAdd), 1),
							(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								id: "sl-srr-rkadd",
								ref_key: "addSelect",
								ref: addSelect,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => newRule.value = $event),
								onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(closeAdd, ["stop", "prevent"]), ["esc"])
							}, [(0, vue.createElementVNode)("option", _hoisted_50, (0, vue.toDisplayString)((0, vue.unref)(sr).pickRule), 1), pro.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [proRulesShown.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("optgroup", {
								key: 0,
								label: (0, vue.unref)(sr).shownGroup
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(proRulesShown.value, (column) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: column.id,
									value: column.id
								}, (0, vue.toDisplayString)(proLabel(column)), 9, _hoisted_52);
							}), 128))], 8, _hoisted_51)) : (0, vue.createCommentVNode)("", true), proRulesHidden.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("optgroup", {
								key: 1,
								label: (0, vue.unref)(sr).hiddenGroup
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(proRulesHidden.value, (column) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: column.id,
									value: column.id
								}, (0, vue.toDisplayString)(proLabel(column)), 9, _hoisted_54);
							}), 128))], 8, _hoisted_53)) : (0, vue.createCommentVNode)("", true)], 64)) : ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, (0, vue.renderList)(freeRulesLeft.value, (slug) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: slug,
									value: slug
								}, (0, vue.toDisplayString)(freeName(slug)), 9, _hoisted_55);
							}), 128))], 40, _hoisted_49), [[vue.vModelSelect, newRule.value]]),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button",
								disabled: !newRule.value,
								onClick: addRule
							}, (0, vue.toDisplayString)((0, vue.unref)(s).add), 9, _hoisted_56),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button-link",
								onClick: closeAdd
							}, (0, vue.toDisplayString)((0, vue.unref)(s).cancel), 1)
						], 64))])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("p", _hoisted_57, (0, vue.toDisplayString)(pro.value ? (0, vue.unref)(s).proRankFoot : (0, vue.unref)(s).rankFootFree), 1)
					])]), pro.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_58, [
						(0, vue.createElementVNode)("div", _hoisted_59, [(0, vue.createElementVNode)("span", _hoisted_60, (0, vue.toDisplayString)((0, vue.unref)(s).columns), 1), (0, vue.createElementVNode)("span", _hoisted_61, (0, vue.toDisplayString)((0, vue.unref)(s).columnsDescPro), 1)]),
						(0, vue.createElementVNode)("div", _hoisted_62, [(0, vue.createElementVNode)("div", _hoisted_63, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(proGroups.value, (group) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: group.key }, [
								"shown" === group.key ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_64, [
									(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).inTables) + " ", 1),
									(0, vue.createElementVNode)("span", _hoisted_65, (0, vue.toDisplayString)(group.list.length), 1),
									(0, vue.createElementVNode)("span", _hoisted_66, (0, vue.toDisplayString)((0, vue.unref)(s).showNote), 1)
								])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									key: 1,
									type: "button",
									class: "sl-srr-fold",
									"aria-expanded": hiddenOpen.value ? "true" : "false",
									"aria-controls": "sl-srr-hid",
									onClick: _cache[2] || (_cache[2] = ($event) => hiddenOpen.value = !hiddenOpen.value)
								}, [
									(0, vue.createElementVNode)("span", {
										class: (0, vue.normalizeClass)(["dashicons", hiddenOpen.value ? "dashicons-arrow-down-alt2" : "dashicons-arrow-right-alt2"]),
										"aria-hidden": "true"
									}, null, 2),
									(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).hiddenFold) + " ", 1),
									(0, vue.createElementVNode)("span", _hoisted_68, (0, vue.toDisplayString)(group.list.length), 1),
									(0, vue.createElementVNode)("span", _hoisted_69, (0, vue.toDisplayString)(hiddenNote.value), 1)
								], 8, _hoisted_67)),
								"shown" === group.key || hiddenOpen.value ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(lo), {
									key: 2,
									id: "hidden" === group.key ? "sl-srr-hid" : void 0,
									"model-value": group.list,
									animation: 150,
									handle: ".sl-sr-drag",
									"aria-label": "shown" === group.key ? (0, vue.unref)(s).inTables : (0, vue.unref)(s).hiddenFold,
									"onUpdate:modelValue": group.set
								}, {
									default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(group.list, (column) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
											key: column.id,
											class: "sl-srr-citem"
										}, [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-srr-cr", {
											"is-off": "hidden" === group.key,
											"is-panel": delId.value === column.id
										}]) }, [
											(0, vue.createElementVNode)("button", {
												type: "button",
												class: "sl-sr-drag",
												"aria-label": (0, vue.unref)(ss).move(proRow(column).name)
											}, [..._cache[13] || (_cache[13] = [(0, vue.createElementVNode)("span", {
												class: "dashicons dashicons-menu",
												"aria-hidden": "true"
											}, null, -1)])], 8, _hoisted_70),
											(0, vue.createElementVNode)("span", {
												class: (0, vue.normalizeClass)(["sl-sr-ab sl-srr-ab", { "is-key": !(0, vue.unref)(realAbbr)(column) }]),
												title: proRow(column).abbrTitle
											}, (0, vue.toDisplayString)(column.abbr || proRow(column).name), 11, _hoisted_71),
											(0, vue.createElementVNode)("span", _hoisted_72, [
												(0, vue.createElementVNode)("button", {
													type: "button",
													class: "sl-sr-pnmb",
													"aria-label": (0, vue.unref)(sr).editColumn(proRow(column).name),
													onClick: ($event) => openColumn(column)
												}, (0, vue.toDisplayString)(proRow(column).name), 9, _hoisted_73),
												proRow(column).detail ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_74, (0, vue.toDisplayString)(proRow(column).detail), 1)) : (0, vue.createCommentVNode)("", true),
												proRow(column).formula.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_75, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(proRow(column).formula, (part, i) => {
													return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
														key: i,
														class: (0, vue.normalizeClass)(part.chip ? "sl-st-fc" : "sl-st-fo")
													}, (0, vue.toDisplayString)(part.v), 3);
												}), 128))])) : (0, vue.createCommentVNode)("", true),
												column.pin ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
													key: 2,
													class: "dashicons dashicons-admin-post sl-srr-pinm",
													role: "img",
													"aria-label": (0, vue.unref)(s).pinned,
													title: (0, vue.unref)(s).pinned
												}, null, 8, _hoisted_76)) : (0, vue.createCommentVNode)("", true),
												proRow(column).rule ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_77, (0, vue.toDisplayString)((0, vue.unref)(sr).ruleN(proRow(column).rule)), 1)) : (0, vue.createCommentVNode)("", true),
												"shown" === group.key && proRow(column).where ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_78, (0, vue.toDisplayString)(proRow(column).where), 1)) : (0, vue.createCommentVNode)("", true)
											]),
											(0, vue.createElementVNode)("span", _hoisted_79, [(0, vue.createElementVNode)("span", _hoisted_80, [(0, vue.createElementVNode)("button", {
												id: "sl-srr-more-" + column.id,
												type: "button",
												class: "sl-ss-ib sl-srr-more",
												"aria-haspopup": "menu",
												"aria-expanded": menuId.value === column.id ? "true" : "false",
												"aria-label": fmt((0, vue.unref)(s).moreActions, proRow(column).name),
												title: (0, vue.unref)(s).actions,
												onClick: ($event) => toggleMenu(column)
											}, [..._cache[14] || (_cache[14] = [(0, vue.createElementVNode)("span", {
												class: "dashicons dashicons-ellipsis",
												"aria-hidden": "true"
											}, null, -1)])], 8, _hoisted_81), menuId.value === column.id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
												key: 0,
												ref_for: true,
												ref_key: "menuEl",
												ref: menuEl,
												class: "sl-te-menu sl-srr-menu",
												role: "menu",
												"aria-label": fmt((0, vue.unref)(s).moreActions, proRow(column).name),
												onKeydown: onMenuKey
											}, [
												(0, vue.createElementVNode)("button", {
													type: "button",
													role: "menuitem",
													onClick: ($event) => menuEdit(column)
												}, [_cache[15] || (_cache[15] = (0, vue.createElementVNode)("span", {
													class: "dashicons dashicons-edit",
													"aria-hidden": "true"
												}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).editShort), 1)], 8, _hoisted_83),
												(0, vue.createElementVNode)("button", {
													type: "button",
													role: "menuitem",
													onClick: ($event) => menuPin(column)
												}, [_cache[16] || (_cache[16] = (0, vue.createElementVNode)("span", {
													class: "dashicons dashicons-admin-post",
													"aria-hidden": "true"
												}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(column.pin ? (0, vue.unref)(s).unpin : (0, vue.unref)(sr).pin), 1)], 8, _hoisted_84),
												proRow(column).lock ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
													key: 0,
													type: "button",
													role: "menuitem",
													"aria-disabled": "true",
													class: "is-dis",
													onClick: _cache[3] || (_cache[3] = (0, vue.withModifiers)(() => {}, ["prevent"]))
												}, [_cache[17] || (_cache[17] = (0, vue.createElementVNode)("span", {
													class: "dashicons dashicons-lock",
													"aria-hidden": "true"
												}, null, -1)), (0, vue.createElementVNode)("span", _hoisted_85, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).deleteShort), 1), (0, vue.createElementVNode)("small", null, (0, vue.toDisplayString)(proRow(column).lock), 1)])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
													key: 1,
													type: "button",
													role: "menuitem",
													class: "is-del",
													onClick: ($event) => menuDelete(column)
												}, [_cache[18] || (_cache[18] = (0, vue.createElementVNode)("span", {
													class: "dashicons dashicons-trash",
													"aria-hidden": "true"
												}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).deleteShort), 1)], 8, _hoisted_86))
											], 40, _hoisted_82)) : (0, vue.createCommentVNode)("", true)]), (0, vue.createElementVNode)("button", {
												type: "button",
												class: "sl-ss-ib",
												"aria-label": (0, vue.unref)(sr).showColumn(proRow(column).name),
												"aria-pressed": "hidden" === group.key ? "false" : "true",
												title: (0, vue.unref)(sr).showHide,
												onClick: ($event) => setProHidden(column, "hidden" !== group.key)
											}, [(0, vue.createElementVNode)("span", {
												class: (0, vue.normalizeClass)(["dashicons", "hidden" === group.key ? "dashicons-hidden" : "dashicons-visibility"]),
												"aria-hidden": "true"
											}, null, 2)], 8, _hoisted_87)])
										], 2), delId.value === column.id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_88, [(0, vue.createElementVNode)("div", {
											ref_for: true,
											ref_key: "delLine",
											ref: delLine,
											class: "sl-st-delline",
											role: "group",
											tabindex: "-1",
											"aria-label": (0, vue.unref)(sr).deleteTitle(proRow(column).name),
											onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(closeDelete, ["stop"]), ["esc"])
										}, [
											_cache[19] || (_cache[19] = (0, vue.createElementVNode)("span", {
												class: "dashicons dashicons-trash",
												"aria-hidden": "true"
											}, null, -1)),
											(0, vue.createElementVNode)("span", _hoisted_90, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(sr).deleteTitle(proRow(column).name)), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(s).deleteColumnText), 1)]),
											(0, vue.createElementVNode)("button", {
												type: "button",
												class: "button button-small",
												onClick: closeDelete
											}, (0, vue.toDisplayString)((0, vue.unref)(s).cancel), 1),
											(0, vue.createElementVNode)("button", {
												type: "button",
												class: "button button-small button-primary sl-st-delb",
												onClick: ($event) => deleteColumn(column)
											}, (0, vue.toDisplayString)((0, vue.unref)(sr).deleteShort), 9, _hoisted_91)
										], 40, _hoisted_89)])) : (0, vue.createCommentVNode)("", true)]);
									}), 128))]),
									_: 2
								}, 1032, [
									"id",
									"model-value",
									"aria-label",
									"onUpdate:modelValue"
								])) : (0, vue.createCommentVNode)("", true),
								"shown" === group.key ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_92, [(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button-link",
									onClick: _cache[4] || (_cache[4] = ($event) => openColumn(null))
								}, [_cache[20] || (_cache[20] = (0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-plus-alt2",
									"aria-hidden": "true"
								}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).addColumn), 1)])])) : (0, vue.createCommentVNode)("", true)
							], 64);
						}), 128))]), (0, vue.createElementVNode)("p", _hoisted_93, (0, vue.toDisplayString)((0, vue.unref)(s).proColumnsFoot), 1)]),
						(0, vue.createVNode)(_sfc_main$5, {
							open: dialogOpen.value,
							column: dialogColumn.value,
							columns: pro.value.columns,
							options: proOptions,
							config: pointsConfig,
							"with-draws": (0, vue.unref)(withDraws),
							s: childStrings,
							onApply: applyColumn,
							onCancel: _cache[5] || (_cache[5] = ($event) => dialogOpen.value = false)
						}, null, 8, [
							"open",
							"column",
							"columns",
							"with-draws"
						])
					])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_94, [(0, vue.createElementVNode)("div", _hoisted_95, [(0, vue.createElementVNode)("span", _hoisted_96, (0, vue.toDisplayString)((0, vue.unref)(s).columns), 1), (0, vue.createElementVNode)("span", _hoisted_97, (0, vue.toDisplayString)((0, vue.unref)(s).columnsDescFree), 1)]), (0, vue.createElementVNode)("div", _hoisted_98, [(0, vue.createElementVNode)("div", _hoisted_99, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(freeTables.value, (table) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: table.key,
							class: "sl-srr-cl"
						}, [
							(0, vue.createElementVNode)("div", _hoisted_100, [
								(0, vue.createTextVNode)((0, vue.toDisplayString)(table.title) + " ", 1),
								(0, vue.createElementVNode)("span", _hoisted_101, (0, vue.toDisplayString)(fmt((0, vue.unref)(s).shownCount, table.on.length, table.list.length)), 1),
								(0, vue.createElementVNode)("span", _hoisted_102, (0, vue.toDisplayString)(table.where), 1)
							]),
							(0, vue.createVNode)((0, vue.unref)(lo), {
								"model-value": table.on,
								animation: 150,
								handle: ".sl-sr-drag",
								"aria-label": table.title,
								"onUpdate:modelValue": table.setOn
							}, {
								default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(table.on, (column) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
										key: column.slug,
										class: "sl-srr-fr"
									}, [
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "sl-sr-drag",
											"aria-label": (0, vue.unref)(ss).move(freeName(column.slug))
										}, [..._cache[21] || (_cache[21] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-menu",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_103),
										(0, vue.createElementVNode)("span", {
											class: (0, vue.normalizeClass)(["sl-sr-ab sl-srr-ab", { "is-key": !freeAbbr(column.slug) }]),
											title: freeAbbrTitle(column.slug)
										}, (0, vue.toDisplayString)(freeAbbr(column.slug) || column.slug), 11, _hoisted_104),
										(0, vue.createElementVNode)("span", _hoisted_105, (0, vue.toDisplayString)(freeName(column.slug)), 1),
										(0, vue.createElementVNode)("span", _hoisted_106, [(0, vue.createElementVNode)("button", {
											type: "button",
											class: "sl-ss-ib sl-sr-pin",
											"aria-label": table.pinLabel(freeName(column.slug)),
											"aria-pressed": column.pin ? "true" : "false",
											title: (0, vue.unref)(sr).pin,
											onClick: ($event) => column.pin = !column.pin
										}, [..._cache[22] || (_cache[22] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-admin-post",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_107), (0, vue.createElementVNode)("button", {
											type: "button",
											class: "sl-ss-ib",
											"aria-label": table.showLabel(freeName(column.slug)),
											"aria-pressed": "true",
											title: (0, vue.unref)(sr).showHide,
											onClick: ($event) => setFreeShown(table.list, column, false)
										}, [..._cache[23] || (_cache[23] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-visibility",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_108)])
									]);
								}), 128))]),
								_: 2
							}, 1032, [
								"model-value",
								"aria-label",
								"onUpdate:modelValue"
							]),
							table.off.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("div", _hoisted_109, (0, vue.toDisplayString)((0, vue.unref)(s).notShown), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(table.off, (column) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: column.slug,
									class: "sl-srr-fr is-off"
								}, [
									_cache[25] || (_cache[25] = (0, vue.createElementVNode)("span", null, null, -1)),
									(0, vue.createElementVNode)("span", {
										class: (0, vue.normalizeClass)(["sl-sr-ab sl-srr-ab", { "is-key": !freeAbbr(column.slug) }]),
										title: freeAbbrTitle(column.slug)
									}, (0, vue.toDisplayString)(freeAbbr(column.slug) || column.slug), 11, _hoisted_110),
									(0, vue.createElementVNode)("span", _hoisted_111, (0, vue.toDisplayString)(freeName(column.slug)), 1),
									(0, vue.createElementVNode)("span", _hoisted_112, [(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-ss-ib",
										"aria-label": table.showLabel(freeName(column.slug)),
										"aria-pressed": "false",
										title: (0, vue.unref)(sr).showHide,
										onClick: ($event) => setFreeShown(table.list, column, true)
									}, [..._cache[24] || (_cache[24] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-hidden",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_113)])
								]);
							}), 128))], 64)) : (0, vue.createCommentVNode)("", true)
						]);
					}), 128))]), (0, vue.createElementVNode)("p", _hoisted_114, (0, vue.toDisplayString)((0, vue.unref)(s).freeColumnsFoot), 1)])]))], 64))
				], 2);
			};
		}
	};
	// node_modules/vue-multiselect/dist/vue-multiselect.esm.js
	function isEmpty(opt) {
		if (opt === 0) return false;
		if (Array.isArray(opt) && opt.length === 0) return true;
		return !opt;
	}
	function not(fun) {
		return (...params) => !fun(...params);
	}
	function includes(str, query) {
		/* istanbul ignore else */
		if (str === void 0) str = "undefined";
		if (str === null) str = "null";
		if (str === false) str = "false";
		return str.toString().toLowerCase().indexOf(query.trim()) !== -1;
	}
	function stripGroups(options) {
		return options.filter((option) => !option.$isLabel);
	}
	function flattenOptions(values, label) {
		return (options) => options.reduce((prev, curr) => {
			/* istanbul ignore else */
			if (curr[values] && curr[values].length) {
				prev.push({
					$groupLabel: curr[label],
					$isLabel: true
				});
				return prev.concat(curr[values]);
			}
			return prev;
		}, []);
	}
	var flow = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
	var script = {
		name: "vue-multiselect",
		mixins: [{
			data() {
				return {
					search: "",
					isOpen: false,
					preferredOpenDirection: "below",
					optimizedHeight: this.maxHeight
				};
			},
			props: {
				/**
				* Decide whether to filter the results based on search query.
				* Useful for async filtering, where we search through more complex data.
				* @type {Boolean}
				*/
				internalSearch: {
					type: Boolean,
					default: true
				},
				/**
				* Array of available options: Objects, Strings or Integers.
				* If array of objects, visible label will default to option.label.
				* If `labal` prop is passed, label will equal option['label']
				* @type {Array}
				*/
				options: {
					type: Array,
					required: true
				},
				/**
				* Equivalent to the `multiple` attribute on a `<select>` input.
				* @default false
				* @type {Boolean}
				*/
				multiple: {
					type: Boolean,
					default: false
				},
				/**
				* Key to compare objects
				* @default 'id'
				* @type {String}
				*/
				trackBy: { type: String },
				/**
				* Label to look for in option Object
				* @default 'label'
				* @type {String}
				*/
				label: { type: String },
				/**
				* Enable/disable search in options
				* @default true
				* @type {Boolean}
				*/
				searchable: {
					type: Boolean,
					default: true
				},
				/**
				* Clear the search input after `)
				* @default true
				* @type {Boolean}
				*/
				clearOnSelect: {
					type: Boolean,
					default: true
				},
				/**
				* Hide already selected options
				* @default false
				* @type {Boolean}
				*/
				hideSelected: {
					type: Boolean,
					default: false
				},
				/**
				* Equivalent to the `placeholder` attribute on a `<select>` input.
				* @default 'Select option'
				* @type {String}
				*/
				placeholder: {
					type: String,
					default: "Select option"
				},
				/**
				* Allow to remove all selected values
				* @default true
				* @type {Boolean}
				*/
				allowEmpty: {
					type: Boolean,
					default: true
				},
				/**
				* Reset this.internalValue, this.search after this.internalValue changes.
				* Useful if want to create a stateless dropdown.
				* @default false
				* @type {Boolean}
				*/
				resetAfter: {
					type: Boolean,
					default: false
				},
				/**
				* Enable/disable closing after selecting an option
				* @default true
				* @type {Boolean}
				*/
				closeOnSelect: {
					type: Boolean,
					default: true
				},
				/**
				* Function to interpolate the custom label
				* @default false
				* @type {Function}
				*/
				customLabel: {
					type: Function,
					default(option, label) {
						if (isEmpty(option)) return "";
						return label ? option[label] : option;
					}
				},
				/**
				* Disable / Enable tagging
				* @default false
				* @type {Boolean}
				*/
				taggable: {
					type: Boolean,
					default: false
				},
				/**
				* String to show when highlighting a potential tag
				* @default 'Press enter to create a tag'
				* @type {String}
				*/
				tagPlaceholder: {
					type: String,
					default: "Press enter to create a tag"
				},
				/**
				* By default new tags will appear above the search results.
				* Changing to 'bottom' will revert this behaviour
				* and will proritize the search results
				* @default 'top'
				* @type {String}
				*/
				tagPosition: {
					type: String,
					default: "top"
				},
				/**
				* Number of allowed selected options. No limit if 0.
				* @default 0
				* @type {Number}
				*/
				max: {
					type: [Number, Boolean],
					default: false
				},
				/**
				* Will be passed with all events as second param.
				* Useful for identifying events origin.
				* @default null
				* @type {String|Integer}
				*/
				id: { default: null },
				/**
				* Limits the options displayed in the dropdown
				* to the first X options.
				* @default 1000
				* @type {Integer}
				*/
				optionsLimit: {
					type: Number,
					default: 1e3
				},
				/**
				* Name of the property containing
				* the group values
				* @default 1000
				* @type {String}
				*/
				groupValues: { type: String },
				/**
				* Name of the property containing
				* the group label
				* @default 1000
				* @type {String}
				*/
				groupLabel: { type: String },
				/**
				* Allow to select all group values
				* by selecting the group label
				* @default false
				* @type {Boolean}
				*/
				groupSelect: {
					type: Boolean,
					default: false
				},
				/**
				* Array of keyboard keys to block
				* when selecting
				* @default 1000
				* @type {String}
				*/
				blockKeys: {
					type: Array,
					default() {
						return [];
					}
				},
				/**
				* Prevent from wiping up the search value
				* @default false
				* @type {Boolean}
				*/
				preserveSearch: {
					type: Boolean,
					default: false
				},
				/**
				* Select 1st options if value is empty
				* @default false
				* @type {Boolean}
				*/
				preselectFirst: {
					type: Boolean,
					default: false
				},
				/**
				* Prevent autofocus
				* @default false
				* @type {Boolean}
				*/
				preventAutofocus: {
					type: Boolean,
					default: false
				},
				/**
				* Allows a custom function for sorting search/filtered results.
				* @default null
				* @type {Function}
				*/
				filteringSortFunc: {
					type: Function,
					default: null
				}
			},
			mounted() {
				/* istanbul ignore else */
				if (!this.multiple && this.max) console.warn("[Vue-Multiselect warn]: Max prop should not be used when prop Multiple equals false.");
				if (this.preselectFirst && !this.internalValue.length && this.options.length) this.select(this.filteredOptions[0]);
			},
			computed: {
				internalValue() {
					return this.modelValue || this.modelValue === 0 ? Array.isArray(this.modelValue) ? this.modelValue : [this.modelValue] : [];
				},
				filteredOptions() {
					const search = this.search || "";
					const normalizedSearch = search.toLowerCase().trim();
					let options = this.options.concat();
					/* istanbul ignore else */
					if (this.internalSearch) options = this.groupValues ? this.filterAndFlat(options, normalizedSearch, this.label) : this.filterOptions(options, normalizedSearch, this.label, this.customLabel);
					else options = this.groupValues ? flattenOptions(this.groupValues, this.groupLabel)(options) : options;
					options = this.hideSelected ? options.filter(not(this.isSelected)) : options;
					/* istanbul ignore else */
					if (this.taggable && normalizedSearch.length && !this.isExistingOption(normalizedSearch)) {
						if (this.tagPosition === "bottom") options.push({
							isTag: true,
							label: search
						});
						else options.unshift({
							isTag: true,
							label: search
						});
					}
					return options.slice(0, this.optionsLimit);
				},
				valueKeys() {
					if (this.trackBy) return this.internalValue.map((element) => element[this.trackBy]);
					else return this.internalValue;
				},
				optionKeys() {
					return (this.groupValues ? this.flatAndStrip(this.options) : this.options).map((element) => this.customLabel(element, this.label).toString().toLowerCase());
				},
				currentOptionLabel() {
					return this.multiple ? this.searchable ? "" : this.placeholder : this.internalValue.length ? this.getOptionLabel(this.internalValue[0]) : this.searchable ? "" : this.placeholder;
				}
			},
			watch: {
				internalValue: {
					handler() {
						/* istanbul ignore else */
						if (this.resetAfter && this.internalValue.length) {
							this.search = "";
							this.$emit("update:modelValue", this.multiple ? [] : null);
						}
					},
					deep: true
				},
				search() {
					this.$emit("search-change", this.search);
				}
			},
			emits: [
				"open",
				"search-change",
				"close",
				"select",
				"update:modelValue",
				"remove",
				"tag"
			],
			methods: {
				/**
				* Returns the internalValue in a way it can be emited to the parent
				* @returns {Object||Array||String||Integer}
				*/
				getValue() {
					return this.multiple ? this.internalValue : this.internalValue.length === 0 ? null : this.internalValue[0];
				},
				/**
				* Filters and then flattens the options list
				* @param  {Array}
				* @return {Array} returns a filtered and flat options list
				*/
				filterAndFlat(options, search, label) {
					return flow(this.filterGroups(search, label, this.groupValues, this.groupLabel, this.customLabel), flattenOptions(this.groupValues, this.groupLabel))(options);
				},
				/**
				* Flattens and then strips the group labels from the options list
				* @param  {Array}
				* @return {Array} returns a flat options list without group labels
				*/
				flatAndStrip(options) {
					return flow(flattenOptions(this.groupValues, this.groupLabel), stripGroups)(options);
				},
				/**
				* Updates the search value
				* @param  {String}
				*/
				updateSearch(query) {
					this.search = query;
				},
				/**
				* Finds out if the given query is already present
				* in the available options
				* @param  {String}
				* @return {Boolean} returns true if element is available
				*/
				isExistingOption(query) {
					return !this.options ? false : this.optionKeys.indexOf(query) > -1;
				},
				/**
				* Finds out if the given element is already present
				* in the result value
				* @param  {Object||String||Integer} option passed element to check
				* @returns {Boolean} returns true if element is selected
				*/
				isSelected(option) {
					const opt = this.trackBy ? option[this.trackBy] : option;
					return this.valueKeys.indexOf(opt) > -1;
				},
				/**
				* Finds out if the given option is disabled
				* @param  {Object||String||Integer} option passed element to check
				* @returns {Boolean} returns true if element is disabled
				*/
				isOptionDisabled(option) {
					return !!option.$isDisabled;
				},
				/**
				* Returns empty string when options is null/undefined
				* Returns tag query if option is tag.
				* Returns the customLabel() results and casts it to string.
				*
				* @param  {Object||String||Integer} Passed option
				* @returns {Object||String}
				*/
				getOptionLabel(option) {
					if (isEmpty(option)) return "";
					/* istanbul ignore else */
					if (option.isTag) return option.label;
					/* istanbul ignore else */
					if (option.$isLabel) return option.$groupLabel;
					const label = this.customLabel(option, this.label);
					/* istanbul ignore else */
					if (isEmpty(label)) return "";
					return label;
				},
				/**
				* Add the given option to the list of selected options
				* or sets the option as the selected option.
				* If option is already selected -> remove it from the results.
				*
				* @param  {Object||String||Integer} option to select/deselect
				* @param  {Boolean} block removing
				*/
				select(option, key) {
					/* istanbul ignore else */
					if (option.$isLabel && this.groupSelect) {
						this.selectGroup(option);
						return;
					}
					if (this.blockKeys.indexOf(key) !== -1 || this.disabled || option.$isDisabled || option.$isLabel) return;
					/* istanbul ignore else */
					if (this.max && this.multiple && this.internalValue.length === this.max) return;
					/* istanbul ignore else */
					if (key === "Tab" && !this.pointerDirty) return;
					if (option.isTag) {
						this.$emit("tag", option.label, this.id);
						this.search = "";
						if (this.closeOnSelect && !this.multiple) this.deactivate();
					} else {
						if (this.isSelected(option)) {
							if (key !== "Tab") this.removeElement(option);
							return;
						}
						if (this.multiple) this.$emit("update:modelValue", this.internalValue.concat([option]));
						else this.$emit("update:modelValue", option);
						this.$emit("select", option, this.id);
						/* istanbul ignore else */
						if (this.clearOnSelect) this.search = "";
					}
					/* istanbul ignore else */
					if (this.closeOnSelect) this.deactivate();
				},
				/**
				* Add the given group options to the list of selected options
				* If all group optiona are already selected -> remove it from the results.
				*
				* @param  {Object||String||Integer} group to select/deselect
				*/
				selectGroup(selectedGroup) {
					const group = this.options.find((option) => {
						return option[this.groupLabel] === selectedGroup.$groupLabel;
					});
					if (!group) return;
					if (this.wholeGroupSelected(group)) {
						this.$emit("remove", group[this.groupValues], this.id);
						const groupValues = this.trackBy ? group[this.groupValues].map((val) => val[this.trackBy]) : group[this.groupValues];
						const newValue = this.internalValue.filter((option) => groupValues.indexOf(this.trackBy ? option[this.trackBy] : option) === -1);
						this.$emit("update:modelValue", newValue);
					} else {
						const optionsToAdd = group[this.groupValues].filter((option) => !(this.isOptionDisabled(option) || this.isSelected(option)));
						if (this.max) optionsToAdd.splice(this.max - this.internalValue.length);
						this.$emit("select", optionsToAdd, this.id);
						this.$emit("update:modelValue", this.internalValue.concat(optionsToAdd));
					}
					if (this.closeOnSelect) this.deactivate();
				},
				/**
				* Helper to identify if all values in a group are selected
				*
				* @param {Object} group to validated selected values against
				*/
				wholeGroupSelected(group) {
					return group[this.groupValues].every((option) => this.isSelected(option) || this.isOptionDisabled(option));
				},
				/**
				* Helper to identify if all values in a group are disabled
				*
				* @param {Object} group to check for disabled values
				*/
				wholeGroupDisabled(group) {
					return group[this.groupValues].every(this.isOptionDisabled);
				},
				/**
				* Removes the given option from the selected options.
				* Additionally checks this.allowEmpty prop if option can be removed when
				* it is the last selected option.
				*
				* @param  {type} option description
				* @return {type}        description
				*/
				removeElement(option, shouldClose = true) {
					/* istanbul ignore else */
					if (this.disabled) return;
					/* istanbul ignore else */
					if (option.$isDisabled) return;
					/* istanbul ignore else */
					if (!this.allowEmpty && this.internalValue.length <= 1) {
						this.deactivate();
						return;
					}
					const index = typeof option === "object" ? this.valueKeys.indexOf(option[this.trackBy]) : this.valueKeys.indexOf(option);
					if (this.multiple) {
						const newValue = this.internalValue.slice(0, index).concat(this.internalValue.slice(index + 1));
						this.$emit("update:modelValue", newValue);
					} else this.$emit("update:modelValue", null);
					this.$emit("remove", option, this.id);
					/* istanbul ignore else */
					if (this.closeOnSelect && shouldClose) this.deactivate();
				},
				/**
				* Calls this.removeElement() with the last element
				* from this.internalValue (selected element Array)
				*
				* @fires this#removeElement
				*/
				removeLastElement() {
					/* istanbul ignore else */
					if (this.blockKeys.indexOf("Delete") !== -1) return;
					/* istanbul ignore else */
					if (this.search.length === 0 && Array.isArray(this.internalValue) && this.internalValue.length) this.removeElement(this.internalValue[this.internalValue.length - 1], false);
				},
				/**
				* Opens the multiselect’s dropdown.
				* Sets this.isOpen to TRUE
				*/
				activate() {
					/* istanbul ignore else */
					if (this.isOpen || this.disabled) return;
					this.adjustPosition();
					/* istanbul ignore else  */
					if (this.groupValues && this.pointer === 0 && this.filteredOptions.length) this.pointer = 1;
					this.isOpen = true;
					/* istanbul ignore else  */
					if (this.searchable) {
						if (!this.preserveSearch) this.search = "";
						if (!this.preventAutofocus) this.$nextTick(() => this.$refs.search && this.$refs.search.focus());
					} else if (!this.preventAutofocus) {
						if (typeof this.$el !== "undefined") this.$el.focus();
					}
					this.$emit("open", this.id);
				},
				/**
				* Closes the multiselect’s dropdown.
				* Sets this.isOpen to FALSE
				*/
				deactivate() {
					/* istanbul ignore else */
					if (!this.isOpen) return;
					this.isOpen = false;
					/* istanbul ignore else  */
					if (this.searchable) {
						if (this.$refs.search !== null && typeof this.$refs.search !== "undefined") this.$refs.search.blur();
					} else if (typeof this.$el !== "undefined") this.$el.blur();
					if (!this.preserveSearch) this.search = "";
					this.$emit("close", this.getValue(), this.id);
				},
				/**
				* Call this.activate() or this.deactivate()
				* depending on this.isOpen value.
				*
				* @fires this#activate || this#deactivate
				* @property {Boolean} isOpen indicates if dropdown is open
				*/
				toggle() {
					this.isOpen ? this.deactivate() : this.activate();
				},
				/**
				* Updates the hasEnoughSpace variable used for
				* detecting where to expand the dropdown
				*/
				adjustPosition() {
					if (typeof window === "undefined") return;
					const spaceAbove = this.$el.getBoundingClientRect().top;
					const spaceBelow = window.innerHeight - this.$el.getBoundingClientRect().bottom;
					if (spaceBelow > this.maxHeight || spaceBelow > spaceAbove || this.openDirection === "below" || this.openDirection === "bottom") {
						this.preferredOpenDirection = "below";
						this.optimizedHeight = Math.min(spaceBelow - 40, this.maxHeight);
					} else {
						this.preferredOpenDirection = "above";
						this.optimizedHeight = Math.min(spaceAbove - 40, this.maxHeight);
					}
				},
				/**
				* Filters and sorts the options ready for selection
				* @param {Array} options
				* @param {String} search
				* @param {String} label
				* @param {Function} customLabel
				* @returns {Array}
				*/
				filterOptions(options, search, label, customLabel) {
					return search ? options.filter((option) => includes(customLabel(option, label), search)).sort((a, b) => {
						if (typeof this.filteringSortFunc === "function") return this.filteringSortFunc(a, b);
						return customLabel(a, label).length - customLabel(b, label).length;
					}) : options;
				},
				/**
				*
				* @param {String} search
				* @param {String} label
				* @param {String} values
				* @param {String} groupLabel
				* @param {function} customLabel
				* @returns {function(*): *}
				*/
				filterGroups(search, label, values, groupLabel, customLabel) {
					return (groups) => groups.map((group) => {
						/* istanbul ignore else */
						if (!group[values]) {
							console.warn("Options passed to vue-multiselect do not contain groups, despite the config.");
							return [];
						}
						const groupOptions = this.filterOptions(group[values], search, label, customLabel);
						return groupOptions.length ? {
							[groupLabel]: group[groupLabel],
							[values]: groupOptions
						} : [];
					});
				}
			}
		}, {
			data() {
				return {
					pointer: 0,
					pointerDirty: false
				};
			},
			props: {
				/**
				* Enable/disable highlighting of the pointed value.
				* @type {Boolean}
				* @default true
				*/
				showPointer: {
					type: Boolean,
					default: true
				},
				optionHeight: {
					type: Number,
					default: 40
				}
			},
			computed: {
				pointerPosition() {
					return this.pointer * this.optionHeight;
				},
				visibleElements() {
					return this.optimizedHeight / this.optionHeight;
				}
			},
			watch: {
				filteredOptions() {
					this.pointerAdjust();
				},
				isOpen() {
					this.pointerDirty = false;
				},
				pointer() {
					this.$refs.search && this.$refs.search.setAttribute("aria-activedescendant", this.id + "-" + this.pointer.toString());
				}
			},
			methods: {
				optionHighlight(index, option) {
					return {
						"multiselect__option--highlight": index === this.pointer && this.showPointer,
						"multiselect__option--selected": this.isSelected(option)
					};
				},
				groupHighlight(index, selectedGroup) {
					if (!this.groupSelect) return ["multiselect__option--disabled", { "multiselect__option--group": selectedGroup.$isLabel }];
					const group = this.options.find((option) => {
						return option[this.groupLabel] === selectedGroup.$groupLabel;
					});
					return group && !this.wholeGroupDisabled(group) ? [
						"multiselect__option--group",
						{ "multiselect__option--highlight": index === this.pointer && this.showPointer },
						{ "multiselect__option--group-selected": this.wholeGroupSelected(group) }
					] : "multiselect__option--disabled";
				},
				addPointerElement({ key } = "Enter") {
					/* istanbul ignore else */
					if (this.filteredOptions.length > 0) this.select(this.filteredOptions[this.pointer], key);
					this.pointerReset();
				},
				pointerForward() {
					/* istanbul ignore else */
					if (this.pointer < this.filteredOptions.length - 1) {
						this.pointer++;
						/* istanbul ignore next */
						if (this.$refs.list?.scrollTop <= this.pointerPosition - (this.visibleElements - 1) * this.optionHeight) this.$refs.list.scrollTop = this.pointerPosition - (this.visibleElements - 1) * this.optionHeight;
						/* istanbul ignore else */
						if (this.filteredOptions[this.pointer] && this.filteredOptions[this.pointer].$isLabel && !this.groupSelect) this.pointerForward();
					}
					this.pointerDirty = true;
				},
				pointerBackward() {
					if (this.pointer > 0) {
						this.pointer--;
						/* istanbul ignore else */
						if (this.$refs.list?.scrollTop >= this.pointerPosition) this.$refs.list.scrollTop = this.pointerPosition;
						/* istanbul ignore else */
						if (this.filteredOptions[this.pointer] && this.filteredOptions[this.pointer].$isLabel && !this.groupSelect) this.pointerBackward();
					} else if (this.filteredOptions[this.pointer] && this.filteredOptions[0].$isLabel && !this.groupSelect) this.pointerForward();
					this.pointerDirty = true;
				},
				pointerReset() {
					/* istanbul ignore else */
					if (!this.closeOnSelect) return;
					this.pointer = 0;
					/* istanbul ignore else */
					if (this.$refs.list) this.$refs.list.scrollTop = 0;
				},
				pointerAdjust() {
					/* istanbul ignore else */
					if (this.pointer >= this.filteredOptions.length - 1) this.pointer = this.filteredOptions.length ? this.filteredOptions.length - 1 : 0;
					if (this.filteredOptions.length > 0 && this.filteredOptions[this.pointer] && this.filteredOptions[this.pointer].$isLabel && !this.groupSelect) this.pointerForward();
				},
				pointerSet(index) {
					this.pointer = index;
					this.pointerDirty = true;
				}
			}
		}],
		compatConfig: {
			MODE: 3,
			ATTR_ENUMERATED_COERCION: false
		},
		props: {
			/**
			* name attribute to match optional label element
			* @default ''
			* @type {String}
			*/
			name: {
				type: String,
				default: ""
			},
			/**
			* Presets the selected options value.
			* @type {Object||Array||String||Integer}
			*/
			modelValue: {
				type: null,
				default() {
					return [];
				}
			},
			/**
			* String to show when pointing to an option
			* @default 'Press enter to select'
			* @type {String}
			*/
			selectLabel: {
				type: String,
				default: "Press enter to select"
			},
			/**
			* String to show when pointing to an option
			* @default 'Press enter to select'
			* @type {String}
			*/
			selectGroupLabel: {
				type: String,
				default: "Press enter to select group"
			},
			/**
			* String to show next to selected option
			* @default 'Selected'
			* @type {String}
			*/
			selectedLabel: {
				type: String,
				default: "Selected"
			},
			/**
			* String to show when pointing to an already selected option
			* @default 'Press enter to remove'
			* @type {String}
			*/
			deselectLabel: {
				type: String,
				default: "Press enter to remove"
			},
			/**
			* String to show when pointing to an already selected option
			* @default 'Press enter to remove'
			* @type {String}
			*/
			deselectGroupLabel: {
				type: String,
				default: "Press enter to deselect group"
			},
			/**
			* Decide whether to show pointer labels
			* @default true
			* @type {Boolean}
			*/
			showLabels: {
				type: Boolean,
				default: true
			},
			/**
			* Limit the display of selected options. The rest will be hidden within the limitText string.
			* @default 99999
			* @type {Integer}
			*/
			limit: {
				type: Number,
				default: 99999
			},
			/**
			* Sets maxHeight style value of the dropdown
			* @default 300
			* @type {Integer}
			*/
			maxHeight: {
				type: Number,
				default: 300
			},
			/**
			* Function that process the message shown when selected
			* elements pass the defined limit.
			* @default 'and * more'
			* @param {Int} count Number of elements more than limit
			* @type {Function}
			*/
			limitText: {
				type: Function,
				default: (count) => `and ${count} more`
			},
			/**
			* Set true to trigger the loading spinner.
			* @default False
			* @type {Boolean}
			*/
			loading: {
				type: Boolean,
				default: false
			},
			/**
			* Disables the multiselect if true.
			* @default false
			* @type {Boolean}
			*/
			disabled: {
				type: Boolean,
				default: false
			},
			/**
			* Enables search input's spellcheck if true.
			* @default false
			* @type {Boolean}
			*/
			spellcheck: {
				type: Boolean,
				default: false
			},
			/**
			* Fixed opening direction
			* @default ''
			* @type {String}
			*/
			openDirection: {
				type: String,
				default: ""
			},
			/**
			* Shows slot with message about empty options
			* @default true
			* @type {Boolean}
			*/
			showNoOptions: {
				type: Boolean,
				default: true
			},
			showNoResults: {
				type: Boolean,
				default: true
			},
			tabindex: {
				type: Number,
				default: 0
			},
			/**
			* Adds Required attribute to the input element when there is no value selected
			* @default false
			* @type {Boolean}
			*/
			required: {
				type: Boolean,
				default: false
			},
			/**
			* Uses Vue Teleport's feature. Teleports the open dropdown to the bottom of the teleportTarget element
			* @default false
			* @type {Boolean}
			*/
			useTeleport: {
				type: Boolean,
				default: false
			},
			/**
			* Target selector for teleporting the dropdown element
			* @default 'body'
			* @type {String|Object}
			*/
			teleportTarget: {
				type: [String, Object],
				default: "body"
			},
			/**
			* Classes to apply to the `multiselect__content-wrapper` element. This element is a teleport element (when enabled), so can be used to specifically target
			* the teleported element
			*/
			contentWrapperClass: {
				type: [
					String,
					Array,
					Object
				],
				default: ""
			}
		},
		data() {
			return {
				dropdownStyles: {},
				ready: false
			};
		},
		computed: {
			hasOptionGroup() {
				return this.groupValues && this.groupLabel && this.groupSelect;
			},
			isSingleLabelVisible() {
				return (this.singleValue || this.singleValue === 0) && (!this.isOpen || !this.searchable) && !this.visibleValues.length;
			},
			isPlaceholderVisible() {
				return !this.internalValue.length && (!this.searchable || !this.isOpen);
			},
			visibleValues() {
				return this.multiple ? this.internalValue.slice(0, this.limit) : [];
			},
			singleValue() {
				return this.internalValue[0];
			},
			deselectLabelText() {
				return this.showLabels ? this.deselectLabel : "";
			},
			deselectGroupLabelText() {
				return this.showLabels ? this.deselectGroupLabel : "";
			},
			selectLabelText() {
				return this.showLabels ? this.selectLabel : "";
			},
			selectGroupLabelText() {
				return this.showLabels ? this.selectGroupLabel : "";
			},
			selectedLabelText() {
				return this.showLabels ? this.selectedLabel : "";
			},
			inputStyle() {
				if (this.searchable || this.multiple && this.modelValue && this.modelValue.length) return this.isOpen ? { width: "100%" } : {
					width: "0",
					position: "absolute",
					padding: "0"
				};
				return "";
			},
			contentStyle() {
				return this.options.length ? { display: "inline-block" } : { display: "block" };
			},
			isAbove() {
				if (this.openDirection === "above" || this.openDirection === "top") return true;
				else if (this.openDirection === "below" || this.openDirection === "bottom") return false;
				else return this.preferredOpenDirection === "above";
			},
			showSearchInput() {
				return this.searchable && (this.hasSingleSelectedSlot && (this.visibleSingleValue || this.visibleSingleValue === 0) ? this.isOpen : true);
			},
			isRequired() {
				if (this.required === false) return false;
				return this.internalValue.length <= 0;
			}
		},
		watch: { isOpen(val) {
			if (val) {
				if (this.useTeleport) {
					this.ready = false;
					this.$nextTick(() => {
						const rect = this.$el.getBoundingClientRect();
						this.dropdownStyles = {
							position: "absolute",
							top: `${rect.bottom + window.scrollY}px`,
							left: `${rect.left + window.scrollX}px`,
							width: `${rect.width}px`,
							zIndex: 9999
						};
						this.ready = true;
					});
				} else this.ready = true;
			}
		} }
	};
	var _hoisted_1$4 = [
		"tabindex",
		"aria-expanded",
		"aria-owns",
		"aria-activedescendant"
	];
	var _hoisted_2$3 = {
		ref: "tags",
		class: "multiselect__tags"
	};
	var _hoisted_3$3 = { class: "multiselect__tags-wrap" };
	var _hoisted_4$3 = ["textContent"];
	var _hoisted_5$3 = ["onKeydown", "onMousedown"];
	var _hoisted_6$3 = ["textContent"];
	var _hoisted_7$3 = { class: "multiselect__spinner" };
	var _hoisted_8$3 = [
		"name",
		"id",
		"spellcheck",
		"placeholder",
		"required",
		"value",
		"disabled",
		"tabindex",
		"aria-label",
		"aria-controls"
	];
	var _hoisted_9$3 = ["id", "aria-multiselectable"];
	var _hoisted_10$3 = { key: 0 };
	var _hoisted_11$3 = { class: "multiselect__option" };
	var _hoisted_12$3 = [
		"aria-selected",
		"id",
		"role"
	];
	var _hoisted_13$3 = [
		"onClick",
		"onMouseenter",
		"data-select",
		"data-selected",
		"data-deselect"
	];
	var _hoisted_14$3 = [
		"data-select",
		"data-deselect",
		"onMouseenter",
		"onMousedown"
	];
	var _hoisted_15$2 = { class: "multiselect__option" };
	var _hoisted_16$2 = { class: "multiselect__option" };
	function render(_ctx, _cache, $props, $setup, $data, $options) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
			tabindex: _ctx.searchable ? -1 : $props.tabindex,
			class: (0, vue.normalizeClass)([{
				"multiselect--active": _ctx.isOpen,
				"multiselect--disabled": $props.disabled,
				"multiselect--above": $options.isAbove,
				"multiselect--has-options-group": $options.hasOptionGroup
			}, "multiselect"]),
			onFocus: _cache[14] || (_cache[14] = ($event) => _ctx.activate()),
			onBlur: _cache[15] || (_cache[15] = ($event) => _ctx.searchable ? false : _ctx.deactivate()),
			onKeydown: [
				_cache[16] || (_cache[16] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.pointerForward(), ["self", "prevent"]), ["down"])),
				_cache[17] || (_cache[17] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.pointerBackward(), ["self", "prevent"]), ["up"])),
				_cache[18] || (_cache[18] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.addPointerElement($event), ["stop", "self"]), ["enter", "tab"]))
			],
			onKeyup: _cache[19] || (_cache[19] = (0, vue.withKeys)(($event) => _ctx.deactivate(), ["esc"])),
			role: "combobox",
			"aria-expanded": _ctx.isOpen,
			"aria-owns": "listbox-" + _ctx.id,
			"aria-activedescendant": _ctx.isOpen && _ctx.pointer !== null ? _ctx.id + "-" + _ctx.pointer : null
		}, [
			(0, vue.renderSlot)(_ctx.$slots, "caret", { toggle: _ctx.toggle }, () => [(0, vue.createElementVNode)("div", {
				onMousedown: _cache[0] || (_cache[0] = (0, vue.withModifiers)(($event) => _ctx.toggle(), ["prevent", "stop"])),
				class: "multiselect__select"
			}, null, 32)]),
			(0, vue.renderSlot)(_ctx.$slots, "clear", { search: _ctx.search }),
			(0, vue.createElementVNode)("div", _hoisted_2$3, [
				(0, vue.renderSlot)(_ctx.$slots, "selection", {
					search: _ctx.search,
					remove: _ctx.removeElement,
					values: $options.visibleValues,
					isOpen: _ctx.isOpen
				}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_3$3, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)($options.visibleValues, (option, index) => {
					return (0, vue.renderSlot)(_ctx.$slots, "tag", {
						option,
						search: _ctx.search,
						remove: _ctx.removeElement
					}, () => [((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						class: "multiselect__tag",
						key: index,
						onMousedown: _cache[1] || (_cache[1] = (0, vue.withModifiers)(() => {}, ["prevent"]))
					}, [(0, vue.createElementVNode)("span", { textContent: (0, vue.toDisplayString)(_ctx.getOptionLabel(option)) }, null, 8, _hoisted_4$3), (0, vue.createElementVNode)("i", {
						tabindex: "1",
						onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]), ["enter"]),
						onMousedown: (0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]),
						class: "multiselect__tag-icon"
					}, null, 40, _hoisted_5$3)], 32))]);
				}), 256))], 512), [[vue.vShow, $options.visibleValues.length > 0]]), _ctx.internalValue && _ctx.internalValue.length > $props.limit ? (0, vue.renderSlot)(_ctx.$slots, "limit", { key: 0 }, () => [(0, vue.createElementVNode)("strong", {
					class: "multiselect__strong",
					textContent: (0, vue.toDisplayString)($props.limitText(_ctx.internalValue.length - $props.limit))
				}, null, 8, _hoisted_6$3)]) : (0, vue.createCommentVNode)("v-if", true)]),
				(0, vue.createVNode)(vue.Transition, { name: "multiselect__loading" }, {
					default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "loading", {}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_7$3, null, 512), [[vue.vShow, $props.loading]])])]),
					_: 3
				}),
				_ctx.searchable ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
					key: 0,
					ref: "search",
					name: $props.name,
					id: _ctx.id,
					type: "text",
					autocomplete: "off",
					spellcheck: $props.spellcheck,
					placeholder: _ctx.placeholder,
					required: $options.isRequired,
					style: (0, vue.normalizeStyle)($options.inputStyle),
					value: _ctx.search,
					disabled: $props.disabled,
					tabindex: $props.tabindex,
					"aria-label": $props.name + "-searchbox",
					onInput: _cache[2] || (_cache[2] = ($event) => _ctx.updateSearch($event.target.value)),
					onFocus: _cache[3] || (_cache[3] = (0, vue.withModifiers)(($event) => _ctx.activate(), ["prevent"])),
					onBlur: _cache[4] || (_cache[4] = (0, vue.withModifiers)(($event) => _ctx.deactivate(), ["prevent"])),
					onKeyup: _cache[5] || (_cache[5] = (0, vue.withKeys)(($event) => _ctx.deactivate(), ["esc"])),
					onKeydown: [
						_cache[6] || (_cache[6] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.pointerForward(), ["prevent"]), ["down"])),
						_cache[7] || (_cache[7] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.pointerBackward(), ["prevent"]), ["up"])),
						_cache[8] || (_cache[8] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.addPointerElement($event), [
							"prevent",
							"stop",
							"self"
						]), ["enter"])),
						_cache[9] || (_cache[9] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.removeLastElement(), ["stop"]), ["delete"]))
					],
					class: "multiselect__input",
					"aria-controls": "listbox-" + _ctx.id
				}, null, 44, _hoisted_8$3)) : (0, vue.createCommentVNode)("v-if", true),
				$options.isSingleLabelVisible ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
					key: 1,
					class: "multiselect__single",
					onMousedown: _cache[10] || (_cache[10] = (0, vue.withModifiers)((...args) => _ctx.toggle && _ctx.toggle(...args), ["prevent"]))
				}, [(0, vue.renderSlot)(_ctx.$slots, "singleLabel", { option: $options.singleValue }, () => [(0, vue.createTextVNode)((0, vue.toDisplayString)(_ctx.currentOptionLabel), 1)])], 32)) : (0, vue.createCommentVNode)("v-if", true),
				$options.isPlaceholderVisible ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
					key: 2,
					class: "multiselect__placeholder",
					onMousedown: _cache[11] || (_cache[11] = (0, vue.withModifiers)((...args) => _ctx.toggle && _ctx.toggle(...args), ["prevent"]))
				}, [(0, vue.renderSlot)(_ctx.$slots, "placeholder", {}, () => [(0, vue.createTextVNode)((0, vue.toDisplayString)(_ctx.placeholder), 1)])], 32)) : (0, vue.createCommentVNode)("v-if", true)
			], 512),
			((0, vue.openBlock)(), (0, vue.createBlock)(vue.Teleport, {
				to: $props.teleportTarget,
				disabled: !$props.useTeleport
			}, [(0, vue.createVNode)(vue.Transition, { name: "multiselect" }, {
				default: (0, vue.withCtx)(() => [_ctx.isOpen && $data.ready ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					key: 0,
					class: (0, vue.normalizeClass)(["multiselect__content-wrapper", $props.contentWrapperClass]),
					onFocus: _cache[12] || (_cache[12] = (...args) => _ctx.activate && _ctx.activate(...args)),
					tabindex: "-1",
					onMousedown: _cache[13] || (_cache[13] = (0, vue.withModifiers)(() => {}, ["prevent"])),
					style: (0, vue.normalizeStyle)([$data.dropdownStyles, { maxHeight: _ctx.optimizedHeight + "px" }]),
					ref: "list"
				}, [(0, vue.createElementVNode)("ul", {
					class: "multiselect__content",
					style: (0, vue.normalizeStyle)($options.contentStyle),
					role: "listbox",
					id: "listbox-" + _ctx.id,
					"aria-multiselectable": _ctx.multiple
				}, [
					(0, vue.renderSlot)(_ctx.$slots, "beforeList"),
					_ctx.multiple && _ctx.max === _ctx.internalValue.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("li", _hoisted_10$3, [(0, vue.createElementVNode)("span", _hoisted_11$3, [(0, vue.renderSlot)(_ctx.$slots, "maxElements", {}, () => [(0, vue.createTextVNode)("Maximum of " + (0, vue.toDisplayString)(_ctx.max) + " options selected. First remove a selected option to select another.", 1)])])])) : (0, vue.createCommentVNode)("v-if", true),
					!_ctx.max || _ctx.internalValue.length < _ctx.max ? ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, (0, vue.renderList)(_ctx.filteredOptions, (option, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("li", {
							class: "multiselect__element",
							key: index,
							"aria-selected": _ctx.isSelected(option),
							id: _ctx.id + "-" + index,
							role: !(option && (option.$isLabel || option.$isDisabled)) ? "option" : null
						}, [!(option && (option.$isLabel || option.$isDisabled)) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 0,
							class: (0, vue.normalizeClass)([_ctx.optionHighlight(index, option), "multiselect__option"]),
							onClick: (0, vue.withModifiers)(($event) => _ctx.select(option), ["stop"]),
							onMouseenter: (0, vue.withModifiers)(($event) => _ctx.pointerSet(index), ["self"]),
							"data-select": option && option.isTag ? _ctx.tagPlaceholder : $options.selectLabelText,
							"data-selected": $options.selectedLabelText,
							"data-deselect": $options.deselectLabelText
						}, [(0, vue.renderSlot)(_ctx.$slots, "option", {
							option,
							search: _ctx.search,
							index
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_13$3)) : (0, vue.createCommentVNode)("v-if", true), option && (option.$isLabel || option.$isDisabled) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 1,
							"data-select": _ctx.groupSelect && $options.selectGroupLabelText,
							"data-deselect": _ctx.groupSelect && $options.deselectGroupLabelText,
							class: (0, vue.normalizeClass)([_ctx.groupHighlight(index, option), "multiselect__option"]),
							onMouseenter: (0, vue.withModifiers)(($event) => _ctx.groupSelect && _ctx.pointerSet(index), ["self"]),
							onMousedown: (0, vue.withModifiers)(($event) => _ctx.selectGroup(option), ["prevent"])
						}, [(0, vue.renderSlot)(_ctx.$slots, "option", {
							option,
							search: _ctx.search,
							index
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_14$3)) : (0, vue.createCommentVNode)("v-if", true)], 8, _hoisted_12$3);
					}), 128)) : (0, vue.createCommentVNode)("v-if", true),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_15$2, [(0, vue.renderSlot)(_ctx.$slots, "noResult", { search: _ctx.search }, () => [_cache[20] || (_cache[20] = (0, vue.createTextVNode)("No elements found. Consider changing the search query."))])])], 512), [[vue.vShow, $props.showNoResults && _ctx.filteredOptions.length === 0 && _ctx.search && !$props.loading]]),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_16$2, [(0, vue.renderSlot)(_ctx.$slots, "noOptions", {}, () => [_cache[21] || (_cache[21] = (0, vue.createTextVNode)("List is empty."))])])], 512), [[vue.vShow, $props.showNoOptions && _ctx.filteredOptions.length === 0 && !_ctx.search && !$props.loading]]),
					(0, vue.renderSlot)(_ctx.$slots, "afterList")
				], 12, _hoisted_9$3)], 38)) : (0, vue.createCommentVNode)("v-if", true)]),
				_: 3
			})], 8, ["to", "disabled"]))
		], 42, _hoisted_1$4);
	}
	script.render = render;
	// src/vue/admin-standing/components/StandingTableData.vue
	var _hoisted_1$3 = {
		id: "sl-std-data",
		class: "sl-te-card sl-std-data"
	};
	var _hoisted_2$2 = { class: "sl-te-ch" };
	var _hoisted_3$2 = { class: "sl-te-ci" };
	var _hoisted_4$2 = {
		key: 0,
		class: "sl-te-cc"
	};
	var _hoisted_5$2 = { class: "sl-te-split" };
	var _hoisted_6$2 = { class: "sl-te-split-l" };
	var _hoisted_7$2 = { class: "sl-te-st-t" };
	var _hoisted_8$2 = { class: "sl-te-st-d" };
	var _hoisted_9$2 = { class: "sl-te-fields" };
	var _hoisted_10$2 = {
		key: 0,
		class: "sl-std-dts"
	};
	var _hoisted_11$2 = ["aria-label"];
	var _hoisted_12$2 = {
		class: "sl-std-dr",
		role: "row"
	};
	var _hoisted_13$2 = {
		class: "is-h is-t",
		role: "columnheader"
	};
	var _hoisted_14$2 = ["title"];
	var _hoisted_15$1 = {
		class: "is-h is-x",
		role: "columnheader"
	};
	var _hoisted_16$1 = { class: "screen-reader-text" };
	var _hoisted_17$1 = {
		class: "is-t",
		role: "cell"
	};
	var _hoisted_18$1 = ["src"];
	var _hoisted_19$1 = {
		key: 1,
		class: "sl-std-nologo",
		"aria-hidden": "true"
	};
	var _hoisted_20$1 = [
		"onUpdate:modelValue",
		"aria-label",
		"onBlur"
	];
	var _hoisted_21$1 = {
		class: "is-x",
		role: "cell"
	};
	var _hoisted_22$1 = ["aria-label", "onClick"];
	var _hoisted_23$1 = {
		key: 1,
		class: "sl-te-empty-l"
	};
	var _hoisted_24$1 = {
		key: 2,
		class: "sl-te-f sl-std-add"
	};
	var _hoisted_25 = { class: "sl-te-opt" };
	var _hoisted_26 = ["src"];
	var _hoisted_27 = {
		key: 3,
		class: "sl-te-hint"
	};
	var _hoisted_28 = ["value"];
	var _sfc_main$3 = {
		__name: "StandingTableData",
		props: { editor: {
			type: Object,
			required: true
		} },
		emits: ["change"],
		setup(__props, { emit: __emit }) {
			/**
			* Starting values: one row per team that has any, blank cells count as 0 (owner DAS, board 15 v121).
			* They stay editable while frozen and apply after unfreeze. The `note` of `_sl_table_initial` has no
			* field here: the save keeps the stored one (`Sports_Leagues_Standing::save_metabox()`).
			*/
			const props = __props;
			const emit = __emit;
			const teams = props.editor.teams || [];
			const columns = props.editor.columns || [];
			const s = {
				...props.editor.strings,
				removeTeam: (name) => String(props.editor.strings.removeTeam || "%s").replace("%s", name)
			};
			const byId = Object.fromEntries(teams.map((t) => [String(t.id), t]));
			function team(id) {
				return byId[id] || {
					id,
					name: "#" + id,
					logo: ""
				};
			}
			function blankValues(stored = {}) {
				return Object.fromEntries(columns.map((c) => [c.field, stored[c.field] ? String(stored[c.field]) : ""]));
			}
			const rows = (0, vue.reactive)(Object.entries(props.editor.initial || {}).map(([id, stored]) => ({
				id: String(id),
				values: blankValues(stored)
			})));
			(0, vue.watch)(rows, () => emit("change"), { deep: true });
			const teamsLeft = (0, vue.computed)(() => teams.filter((t) => !rows.some((row) => row.id === String(t.id))));
			function addRow(option) {
				if (option && !rows.some((row) => row.id === String(option.id))) rows.push({
					id: String(option.id),
					values: blankValues()
				});
			}
			function removeRow(id) {
				const index = rows.findIndex((row) => row.id === id);
				if (index > -1) rows.splice(index, 1);
			}
			function toInt(raw) {
				const value = String(raw ?? "").trim().replace(/^\+/, "");
				return /^-?\d+$/.test(value) ? parseInt(value, 10) : 0;
			}
			function tidy(row, field) {
				const value = toInt(row.values[field]);
				row.values[field] = value ? String(value) : "";
			}
			const posted = (0, vue.computed)(() => {
				const out = {};
				rows.forEach((row) => {
					const values = {};
					columns.forEach((c) => {
						const value = toInt(row.values[c.field]);
						if (value) values[c.field] = value;
					});
					if (Object.keys(values).length) out[row.id] = values;
				});
				return JSON.stringify(out);
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$3, [
					(0, vue.createElementVNode)("div", _hoisted_2$2, [
						(0, vue.createElementVNode)("span", _hoisted_3$2, [(0, vue.createVNode)(_sfc_main$7, {
							name: "stats",
							size: 20
						})]),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(s.valuesTitle), 1),
						rows.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4$2, (0, vue.toDisplayString)(rows.length), 1)) : (0, vue.createCommentVNode)("", true)
					]),
					(0, vue.createElementVNode)("div", _hoisted_5$2, [(0, vue.createElementVNode)("div", _hoisted_6$2, [(0, vue.createElementVNode)("span", _hoisted_7$2, (0, vue.toDisplayString)(s.addedToGames), 1), (0, vue.createElementVNode)("span", _hoisted_8$2, (0, vue.toDisplayString)(s.startingValuesDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_9$2, [rows.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_10$2, [(0, vue.createElementVNode)("div", {
						class: "sl-std-dt",
						role: "table",
						"aria-label": s.startingValues,
						style: (0, vue.normalizeStyle)({ "--sl-std-cols": (0, vue.unref)(columns).length })
					}, [(0, vue.createElementVNode)("div", _hoisted_12$2, [
						(0, vue.createElementVNode)("span", _hoisted_13$2, (0, vue.toDisplayString)(s.team), 1),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(columns), (column) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: column.field,
								class: "is-h is-n",
								role: "columnheader",
								title: column.name
							}, (0, vue.toDisplayString)(column.abbr), 9, _hoisted_14$2);
						}), 128)),
						(0, vue.createElementVNode)("span", _hoisted_15$1, [(0, vue.createElementVNode)("span", _hoisted_16$1, (0, vue.toDisplayString)(s.removeTeam("").trim()), 1)])
					]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows, (row) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: row.id,
							class: "sl-std-dr",
							role: "row"
						}, [
							(0, vue.createElementVNode)("span", _hoisted_17$1, [team(row.id).logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: team(row.id).logo,
								alt: ""
							}, null, 8, _hoisted_18$1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_19$1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(team(row.id).name), 1)]),
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(columns), (column) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: column.field,
									class: "is-n",
									role: "cell"
								}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									"onUpdate:modelValue": ($event) => row.values[column.field] = $event,
									type: "text",
									inputmode: "numeric",
									class: "sl-std-dti",
									"aria-label": team(row.id).name + ", " + column.name,
									onBlur: ($event) => tidy(row, column.field)
								}, null, 40, _hoisted_20$1), [[vue.vModelText, row.values[column.field]]])]);
							}), 128)),
							(0, vue.createElementVNode)("span", _hoisted_21$1, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-ib is-del sl-std-dtx",
								"aria-label": s.removeTeam(team(row.id).name),
								onClick: ($event) => removeRow(row.id)
							}, [..._cache[0] || (_cache[0] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-no-alt",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_22$1)])
						]);
					}), 128))], 12, _hoisted_11$2)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_23$1, (0, vue.toDisplayString)(s.noStartingValues), 1)), teamsLeft.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_24$1, [(0, vue.createVNode)((0, vue.unref)(script), {
						"model-value": null,
						options: teamsLeft.value,
						"track-by": "id",
						label: "name",
						placeholder: s.addTeam,
						"show-labels": false,
						"aria-label": s.addTeam,
						onSelect: addRow
					}, {
						option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_25, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: option.logo,
							alt: "",
							class: "sl-pe-tlogo"
						}, null, 8, _hoisted_26)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.name), 1)])]),
						noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(s.noResult), 1)]),
						_: 1
					}, 8, [
						"options",
						"placeholder",
						"aria-label"
					])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_27, (0, vue.toDisplayString)((0, vue.unref)(teams).length ? s.allTeamsListed : s.noTeams), 1))])]),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_table_initial",
						value: posted.value
					}, null, 8, _hoisted_28)
				]);
			};
		}
	};
	// src/vue/components/WpEditor.vue
	var _hoisted_1$2 = [
		"id",
		"name",
		"rows",
		"value"
	];
	var _sfc_main$2 = {
		__name: "WpEditor",
		props: {
			id: {
				type: String,
				required: true
			},
			name: {
				type: String,
				required: true
			},
			initial: {
				type: String,
				default: ""
			},
			rows: {
				type: Number,
				default: 8
			},
			active: {
				type: Boolean,
				default: true
			}
		},
		emits: ["change"],
		setup(__props, { emit: __emit }) {
			/**
			* The classic WP editor (TinyMCE + Text tab) on a textarea that posts with the form.
			*
			* Needs wp_enqueue_editor() on the screen. The editor starts on the first `active`, so a
			* hidden tab doesn't build a zero-height TinyMCE. Until then the plain textarea still posts
			* its value. TinyMCE writes back to the textarea when the form submits.
			*
			* `change` carries whether the text now differs from the starting text (a keypress that
			* changes nothing, or an edit undone, reports false).
			*/
			const props = __props;
			const emit = __emit;
			let started = false;
			function start() {
				if (started || !window.wp?.editor?.initialize) return;
				started = true;
				window.wp.editor.initialize(props.id, {
					tinymce: {
						wpautop: true,
						plugins: "charmap colorpicker hr lists media paste tabfocus textcolor fullscreen wordpress wpautoresize wpeditimage wpemoji wpgallery wplink wptextpattern",
						toolbar1: "formatselect bold italic bullist numlist blockquote alignleft aligncenter alignright link wp_more fullscreen wp_adv",
						toolbar2: "strikethrough hr forecolor pastetext removeformat charmap outdent indent undo redo wp_help",
						setup: (editor) => {
							let startContent = null;
							editor.on("init", () => {
								startContent = editor.getContent();
							});
							editor.on("change keyup", () => emit("change", null !== startContent && editor.getContent() !== startContent));
						}
					},
					quicktags: true,
					mediaButtons: true
				});
				const textarea = document.getElementById(props.id);
				textarea?.addEventListener("input", () => emit("change", textarea.value !== props.initial));
			}
			(0, vue.onMounted)(() => props.active && start());
			(0, vue.watch)(() => props.active, (active) => active && start());
			(0, vue.onBeforeUnmount)(() => {
				if (started && window.wp?.editor?.remove) window.wp.editor.remove(props.id);
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("textarea", {
					id: __props.id,
					name: __props.name,
					class: "wp-editor-area",
					rows: __props.rows,
					value: __props.initial
				}, null, 8, _hoisted_1$2);
			};
		}
	};
	// src/vue/admin-standing/components/StandingNotes.vue
	var _hoisted_1$1 = { class: "sl-te-card sl-std-notes" };
	var _hoisted_2$1 = { class: "sl-te-ch" };
	var _hoisted_3$1 = { class: "sl-te-ci" };
	var _hoisted_4$1 = { class: "sl-te-split" };
	var _hoisted_5$1 = { class: "sl-te-split-l" };
	var _hoisted_6$1 = { class: "sl-te-st-t" };
	var _hoisted_7$1 = { class: "sl-te-st-d" };
	var _hoisted_8$1 = { class: "sl-te-fields" };
	var _hoisted_9$1 = { class: "sl-std-chips" };
	var _hoisted_10$1 = { class: "sl-std-chl" };
	var _hoisted_11$1 = ["aria-label", "onClick"];
	var _hoisted_12$1 = { class: "sl-std-ed" };
	var _hoisted_13$1 = { class: "sl-te-hint" };
	var _hoisted_14$1 = {
		key: 0,
		class: "sl-te-hint sl-std-used"
	};
	var _hoisted_15 = {
		key: 0,
		class: "sl-te-split"
	};
	var _hoisted_16 = { class: "sl-te-split-l" };
	var _hoisted_17 = {
		id: "sl-std-fmt-l",
		class: "sl-te-st-t"
	};
	var _hoisted_18 = { class: "sl-te-st-d" };
	var _hoisted_19 = { class: "sl-te-fields" };
	var _hoisted_20 = { class: "sl-te-f" };
	var _hoisted_21 = {
		class: "sl-tgc sl-te-tgc",
		role: "radiogroup",
		"aria-labelledby": "sl-std-fmt-l"
	};
	var _hoisted_22 = ["data-label"];
	var _hoisted_23 = ["value"];
	var _hoisted_24 = { class: "sl-te-hint" };
	var EDITOR_ID = "_sl_table_notes";
	var _sfc_main$1 = {
		__name: "StandingNotes",
		props: {
			editor: {
				type: Object,
				required: true
			},
			tableColors: {
				type: Object,
				default: () => ({})
			},
			premium: {
				type: Boolean,
				default: false
			}
		},
		emits: ["change"],
		setup(__props, { emit: __emit }) {
			/**
			* The colour chips insert a placeholder at the caret, in the Visual or the Code tab.
			* `tableColors` is the parent app's live Table Colors ({p3: 'success', t12: '#ff0000'}).
			*/
			const props = __props;
			const emit = __emit;
			const COLOURS = [
				"primary",
				"secondary",
				"success",
				"warning",
				"danger",
				"info"
			];
			const s = props.editor.strings || {};
			const format = (0, vue.ref)(props.editor.formatRobin || "custom");
			const formats = [
				{
					value: "single",
					label: s.formatSingle
				},
				{
					value: "double",
					label: s.formatDouble
				},
				{
					value: "custom",
					label: s.formatCustom
				}
			];
			function token(key) {
				return "%" + key + "%";
			}
			function insert(text) {
				const tinymce = window.tinymce?.get(EDITOR_ID);
				if (tinymce && !tinymce.isHidden()) {
					tinymce.focus();
					tinymce.insertContent(text + " ");
					tinymce.fire("change");
					return;
				}
				const textarea = document.getElementById(EDITOR_ID);
				if (!textarea) return;
				const start = textarea.selectionStart ?? textarea.value.length;
				const end = textarea.selectionEnd ?? start;
				textarea.setRangeText(text + " ", start, end, "end");
				textarea.focus();
				textarea.dispatchEvent(new Event("input"));
			}
			const teamNames = Object.fromEntries((props.editor.teams || []).map((t) => [String(t.id), t.name]));
			const used = (0, vue.computed)(() => {
				const tokens = {};
				const custom = [];
				Object.entries(props.tableColors || {}).forEach(([target, colour]) => {
					const id = String(target).substring(1);
					const label = "p" === String(target)[0] ? String(s.place || "%s").replace("%s", id) : teamNames[id] || "#" + id;
					if (COLOURS.includes(colour)) (tokens[colour] || (tokens[colour] = [])).push(label);
					else if (colour) custom.push(label);
				});
				return {
					tokens: COLOURS.filter((key) => tokens[key]).map((key) => ({
						key,
						targets: tokens[key]
					})),
					custom
				};
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$1, [
					(0, vue.createElementVNode)("div", _hoisted_2$1, [(0, vue.createElementVNode)("span", _hoisted_3$1, [(0, vue.createVNode)(_sfc_main$7, {
						name: "standing",
						size: 20
					})]), (0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(s).notes), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_4$1, [(0, vue.createElementVNode)("div", _hoisted_5$1, [(0, vue.createElementVNode)("span", _hoisted_6$1, (0, vue.toDisplayString)((0, vue.unref)(s).tableNotes), 1), (0, vue.createElementVNode)("span", _hoisted_7$1, (0, vue.toDisplayString)((0, vue.unref)(s).tableNotesDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_8$1, [
						(0, vue.createElementVNode)("div", _hoisted_9$1, [(0, vue.createElementVNode)("span", _hoisted_10$1, (0, vue.toDisplayString)((0, vue.unref)(s).insertColour), 1), ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(COLOURS, (key) => {
							return (0, vue.createElementVNode)("button", {
								key,
								type: "button",
								class: "sl-std-chip",
								"aria-label": (0, vue.unref)(s).insertToken.replace("%s", token(key)),
								onClick: ($event) => insert(token(key))
							}, [(0, vue.createElementVNode)("span", {
								class: (0, vue.normalizeClass)(["sl-std-sw", "table-" + key]),
								"aria-hidden": "true"
							}, null, 2), (0, vue.createTextVNode)((0, vue.toDisplayString)(token(key)), 1)], 8, _hoisted_11$1);
						}), 64))]),
						(0, vue.createElementVNode)("div", _hoisted_12$1, [(0, vue.createVNode)(_sfc_main$2, {
							id: EDITOR_ID,
							name: "_sl_table_notes",
							initial: __props.editor.tableNotes || "",
							rows: 6,
							onChange: _cache[0] || (_cache[0] = ($event) => emit("change"))
						}, null, 8, ["initial"])]),
						(0, vue.createElementVNode)("span", _hoisted_13$1, (0, vue.toDisplayString)((0, vue.unref)(s).notesExample), 1),
						used.value.tokens.length || used.value.custom.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_14$1, [used.value.tokens.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).coloursUsed) + " ", 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(used.value.tokens, (item, index) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: item.key }, [(0, vue.createElementVNode)("span", {
								class: (0, vue.normalizeClass)(["sl-std-sw", "table-" + item.key]),
								"aria-hidden": "true"
							}, null, 2), (0, vue.createTextVNode)((0, vue.toDisplayString)(token(item.key)) + " (" + (0, vue.toDisplayString)(item.targets.join(", ")) + ")" + (0, vue.toDisplayString)(index < used.value.tokens.length - 1 ? ", " : "."), 1)], 64);
						}), 128))], 64)) : (0, vue.createCommentVNode)("", true), used.value.custom.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(used.value.tokens.length ? " " : "") + (0, vue.toDisplayString)((0, vue.unref)(s).customNoToken) + " " + (0, vue.toDisplayString)(used.value.custom.join(", ")) + ". ", 1)], 64)) : (0, vue.createCommentVNode)("", true)])) : (0, vue.createCommentVNode)("", true)
					])]),
					__props.premium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_15, [(0, vue.createElementVNode)("div", _hoisted_16, [(0, vue.createElementVNode)("span", _hoisted_17, (0, vue.toDisplayString)((0, vue.unref)(s).formatTitle), 1), (0, vue.createElementVNode)("span", _hoisted_18, (0, vue.toDisplayString)((0, vue.unref)(s).formatDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_19, [(0, vue.createElementVNode)("div", _hoisted_20, [(0, vue.createElementVNode)("div", _hoisted_21, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(formats, (option) => {
						return (0, vue.createElementVNode)("label", {
							key: option.value,
							class: "sl-tgc__plain",
							"data-label": option.label
						}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => format.value = $event),
							type: "radio",
							name: "_sl_format_robin",
							value: option.value,
							onChange: _cache[2] || (_cache[2] = ($event) => emit("change"))
						}, null, 40, _hoisted_23), [[vue.vModelRadio, format.value]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)], 8, _hoisted_22);
					}), 64))]), (0, vue.createElementVNode)("span", _hoisted_24, (0, vue.toDisplayString)((0, vue.unref)(s).formatHint), 1)])])])) : (0, vue.createCommentVNode)("", true)
				]);
			};
		}
	};
	// src/vue/admin-standing/AppStanding.vue
	var _hoisted_1 = {
		class: "sl-se-logo",
		"aria-hidden": "true"
	};
	var _hoisted_2 = ["src"];
	var _hoisted_3 = { class: "sl-te-hd-t" };
	var _hoisted_4 = { class: "sl-se-ttl" };
	var _hoisted_5 = { class: "sl-te-hd-m" };
	var _hoisted_6 = ["title"];
	var _hoisted_7 = {
		key: 2,
		class: "sl-te-badge sl-std-frzb"
	};
	var _hoisted_8 = { class: "sl-te-bar-r" };
	var _hoisted_9 = ["href", "title"];
	var _hoisted_10 = ["href"];
	var _hoisted_11 = { class: "sl-te-saveg" };
	var _hoisted_12 = ["disabled"];
	var _hoisted_13 = { class: "sl-te-main" };
	var _hoisted_14 = ["name", "value"];
	var _sfc_main = {
		__name: "AppStanding",
		setup(__props) {
			const s = payload.strings || {};
			const header = payload.header || {};
			const saving = (0, vue.ref)(false);
			const headerEl = (0, vue.ref)(null);
			const headerHeight = (0, vue.ref)(96);
			let headerObserver = null;
			const { compact, update: updateCompact, noteHeight } = useCompactHeader(() => headerEl.value);
			const trashUrl = document.querySelector("#delete-action a.submitdelete")?.href || "";
			const metaLine = (0, vue.computed)(() => {
				const count = (payload.teams || []).length;
				return [
					header.league,
					header.season,
					header.round,
					header.group,
					String(s.teamsCount || "%d").replace("%d", count)
				].filter(Boolean).join(" · ");
			});
			const hasRows = (0, vue.computed)(() => (state.pro ? state.pro.tableMain : state.free.tableMain).length > 0);
			const recalcText = (0, vue.computed)(() => header.recalc || (hasRows.value ? "" : s.notCalculated));
			let submitting = false;
			function save() {
				if (saving.value) return;
				const button = document.getElementById("publish") || document.getElementById("save-post");
				if (button) {
					saving.value = true;
					button.click();
				}
			}
			function markDirty() {
				state.dirty = true;
			}
			function warnUnsaved(event) {
				if (state.dirty && !submitting) {
					event.preventDefault();
					event.returnValue = "";
				}
			}
			function onSubmit() {
				submitting = true;
			}
			function onScroll() {
				updateCompact();
			}
			(0, vue.watch)(() => [
				state.manualOrdering,
				state.tableColors,
				state.frozen,
				state.useGlobal,
				state.free,
				state.pro
			], markDirty, { deep: true });
			(0, vue.onMounted)(() => {
				document.body.classList.add("sl-te-active");
				if (headerEl.value && window.ResizeObserver) {
					headerObserver = new ResizeObserver(() => {
						headerHeight.value = Math.round(headerEl.value.getBoundingClientRect().height);
						noteHeight(headerHeight.value);
					});
					headerObserver.observe(headerEl.value);
				}
				document.getElementById("post")?.addEventListener("submit", onSubmit);
				window.addEventListener("beforeunload", warnUnsaved);
				window.addEventListener("scroll", onScroll, { passive: true });
				(0, vue.nextTick)(() => {
					state.dirty = false;
				});
			});
			(0, vue.onBeforeUnmount)(() => {
				headerObserver?.disconnect();
				document.getElementById("post")?.removeEventListener("submit", onSubmit);
				window.removeEventListener("beforeunload", warnUnsaved);
				window.removeEventListener("scroll", onScroll);
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					class: "sl-te sl-se",
					style: (0, vue.normalizeStyle)({ "--sl-te-hd-h": headerHeight.value + "px" })
				}, [
					(0, vue.createElementVNode)("div", {
						ref_key: "headerEl",
						ref: headerEl,
						class: (0, vue.normalizeClass)(["sl-te-hd sl-se-hd", { "is-compact": (0, vue.unref)(compact) }])
					}, [
						(0, vue.createElementVNode)("span", _hoisted_1, [(0, vue.unref)(header).logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: (0, vue.unref)(header).logo,
							alt: ""
						}, null, 8, _hoisted_2)) : ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$7, {
							key: 1,
							name: "tournament",
							size: 28
						}))]),
						(0, vue.createElementVNode)("div", _hoisted_3, [(0, vue.createElementVNode)("p", _hoisted_4, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(header).tournament), 1), (0, vue.unref)(header).stage ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [_cache[0] || (_cache[0] = (0, vue.createElementVNode)("span", {
							class: "sl-se-tsep",
							"aria-hidden": "true"
						}, "›", -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(header).stage), 1)], 64)) : (0, vue.createCommentVNode)("", true)]), (0, vue.createElementVNode)("div", _hoisted_5, [
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(metaLine.value), 1),
							recalcText.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [_cache[1] || (_cache[1] = (0, vue.createElementVNode)("span", {
								class: "sl-se-dsep",
								"aria-hidden": "true"
							}, "·", -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(recalcText.value), 1)], 64)) : (0, vue.createCommentVNode)("", true),
							(0, vue.unref)(header).needsRecalc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 1,
								class: "sl-te-badge is-warn",
								title: (0, vue.unref)(s).needsRecalcHint
							}, (0, vue.toDisplayString)((0, vue.unref)(s).needsRecalc), 9, _hoisted_6)) : (0, vue.createCommentVNode)("", true),
							(0, vue.unref)(state).frozen ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_7, [_cache[2] || (_cache[2] = (0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-lock",
								"aria-hidden": "true"
							}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).frozen), 1)])) : (0, vue.createCommentVNode)("", true)
						])]),
						(0, vue.createElementVNode)("div", _hoisted_8, [
							(0, vue.unref)(payload).urls?.tournament ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
								key: 0,
								href: (0, vue.unref)(payload).urls.tournament,
								title: (0, vue.unref)(s).editTournamentHint
							}, (0, vue.toDisplayString)((0, vue.unref)(s).editTournament), 9, _hoisted_9)) : (0, vue.createCommentVNode)("", true),
							(0, vue.unref)(trashUrl) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
								key: 1,
								href: (0, vue.unref)(trashUrl),
								class: "sl-te-trash"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).moveToTrash), 9, _hoisted_10)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("div", _hoisted_11, [
								_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", {
									class: "sl-te-vline",
									"aria-hidden": "true"
								}, null, -1)),
								(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-te-save", { "is-saved": !(0, vue.unref)(state).dirty }]) }, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
									class: "sl-te-dot",
									"aria-hidden": "true"
								}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(state).dirty ? (0, vue.unref)(s).unsaved : (0, vue.unref)(s).allSaved), 1)], 2),
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button button-primary",
									disabled: saving.value,
									onClick: save
								}, (0, vue.toDisplayString)(saving.value ? (0, vue.unref)(s).saving : (0, vue.unref)(s).saveStanding), 9, _hoisted_12)
							])
						])
					], 2),
					(0, vue.createElementVNode)("div", _hoisted_13, [
						(0, vue.createVNode)(_sfc_main$6),
						(0, vue.createVNode)(_sfc_main$4),
						(0, vue.createVNode)(_sfc_main$3, {
							editor: (0, vue.unref)(payload),
							onChange: markDirty
						}, null, 8, ["editor"]),
						(0, vue.createVNode)(_sfc_main$1, {
							editor: (0, vue.unref)(payload),
							"table-colors": (0, vue.unref)(state).tableColors,
							premium: (0, vue.unref)(isPremium),
							onChange: markDirty
						}, null, 8, [
							"editor",
							"table-colors",
							"premium"
						])
					]),
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(posted)(), (value, key) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
							key,
							type: "hidden",
							name: key,
							value
						}, null, 8, _hoisted_14);
					}), 128))
				], 4);
			};
		}
	};
	// src/vue/admin-standing/main.js
	window.addEventListener("DOMContentLoaded", () => {
		if (document.getElementById("sl-app-standing") && window._slStandingEditor) (0, vue.createApp)(_sfc_main).mount("#sl-app-standing");
	});
});
})();
