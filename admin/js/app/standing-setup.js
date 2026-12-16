(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = ":root{--vs-colors--lightest:#3c3c3c42;--vs-colors--light:#3c3c3c80;--vs-colors--dark:#333;--vs-colors--darkest:#00000026;--vs-search-input-color:inherit;--vs-search-input-placeholder-color:inherit;--vs-font-size:1rem;--vs-line-height:1.4;--vs-state-disabled-bg:#f8f8f8;--vs-state-disabled-color:var(--vs-colors--light);--vs-state-disabled-controls-color:var(--vs-colors--light);--vs-state-disabled-cursor:not-allowed;--vs-border-color:var(--vs-colors--lightest);--vs-border-width:1px;--vs-border-style:solid;--vs-border-radius:4px;--vs-actions-padding:4px 6px 0 3px;--vs-controls-color:var(--vs-colors--light);--vs-controls-size:1;--vs-controls--deselect-text-shadow:0 1px 0 #fff;--vs-selected-bg:#f0f0f0;--vs-selected-color:var(--vs-colors--dark);--vs-selected-border-color:var(--vs-border-color);--vs-selected-border-style:var(--vs-border-style);--vs-selected-border-width:var(--vs-border-width);--vs-dropdown-bg:#fff;--vs-dropdown-color:inherit;--vs-dropdown-z-index:1000;--vs-dropdown-min-width:160px;--vs-dropdown-max-height:350px;--vs-dropdown-box-shadow:0px 3px 6px 0px var(--vs-colors--darkest);--vs-dropdown-option-bg:#000;--vs-dropdown-option-color:var(--vs-dropdown-color);--vs-dropdown-option-padding:3px 20px;--vs-dropdown-option--active-bg:#5897fb;--vs-dropdown-option--active-color:#fff;--vs-dropdown-option--deselect-bg:#fb5858;--vs-dropdown-option--deselect-color:#fff;--vs-transition-timing-function:cubic-bezier(1, -.115, .975, .855);--vs-transition-duration:.15s}.v-select{font-family:inherit;position:relative}.v-select,.v-select *{box-sizing:border-box}:root{--vs-transition-timing-function:cubic-bezier(1, .5, .8, 1);--vs-transition-duration:.15s}@keyframes vSelectSpinner{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.vs__fade-enter-active,.vs__fade-leave-active{pointer-events:none;transition:opacity var(--vs-transition-duration) var(--vs-transition-timing-function)}.vs__fade-enter,.vs__fade-leave-to{opacity:0}:root{--vs-disabled-bg:var(--vs-state-disabled-bg);--vs-disabled-color:var(--vs-state-disabled-color);--vs-disabled-cursor:var(--vs-state-disabled-cursor)}.vs--disabled .vs__dropdown-toggle,.vs--disabled .vs__clear,.vs--disabled .vs__search,.vs--disabled .vs__selected,.vs--disabled .vs__open-indicator{cursor:var(--vs-disabled-cursor);background-color:var(--vs-disabled-bg)}.v-select[dir=rtl] .vs__actions{padding:0 3px 0 6px}.v-select[dir=rtl] .vs__clear{margin-left:6px;margin-right:0}.v-select[dir=rtl] .vs__deselect{margin-left:0;margin-right:2px}.v-select[dir=rtl] .vs__dropdown-menu{text-align:right}.vs__dropdown-toggle{-webkit-appearance:none;appearance:none;border:var(--vs-border-width) var(--vs-border-style) var(--vs-border-color);border-radius:var(--vs-border-radius);white-space:normal;background:0 0;padding:0 0 4px;display:flex}.vs__selected-options{flex-wrap:wrap;flex-grow:1;flex-basis:100%;padding:0 2px;display:flex;position:relative}.vs__actions{padding:var(--vs-actions-padding);align-items:center;display:flex}.vs--searchable .vs__dropdown-toggle{cursor:text}.vs--unsearchable .vs__dropdown-toggle{cursor:pointer}.vs--open .vs__dropdown-toggle{border-bottom-color:#0000;border-bottom-right-radius:0;border-bottom-left-radius:0}.vs__open-indicator{fill:var(--vs-controls-color);transform:scale(var(--vs-controls-size));transition:transform var(--vs-transition-duration) var(--vs-transition-timing-function);transition-timing-function:var(--vs-transition-timing-function)}.vs--open .vs__open-indicator{transform:rotate(180deg) scale(var(--vs-controls-size))}.vs--loading .vs__open-indicator{opacity:0}.vs__clear{fill:var(--vs-controls-color);cursor:pointer;background-color:#0000;border:0;margin-right:8px;padding:0}.vs__dropdown-menu{box-sizing:border-box;top:calc(100% - var(--vs-border-width));z-index:var(--vs-dropdown-z-index);width:100%;max-height:var(--vs-dropdown-max-height);min-width:var(--vs-dropdown-min-width);box-shadow:var(--vs-dropdown-box-shadow);border:var(--vs-border-width) var(--vs-border-style) var(--vs-border-color);border-radius:0 0 var(--vs-border-radius) var(--vs-border-radius);text-align:left;background:var(--vs-dropdown-bg);color:var(--vs-dropdown-color);border-top-style:none;margin:0;padding:5px 0;list-style:none;display:block;position:absolute;left:0;overflow-y:auto}.vs__no-options{text-align:center}.vs__dropdown-option{padding:var(--vs-dropdown-option-padding);clear:both;color:var(--vs-dropdown-option-color);white-space:nowrap;cursor:pointer;line-height:1.42857;display:block}.vs__dropdown-option--highlight{background:var(--vs-dropdown-option--active-bg);color:var(--vs-dropdown-option--active-color)}.vs__dropdown-option--deselect{background:var(--vs-dropdown-option--deselect-bg);color:var(--vs-dropdown-option--deselect-color)}.vs__dropdown-option--disabled{background:var(--vs-state-disabled-bg);color:var(--vs-state-disabled-color);cursor:var(--vs-state-disabled-cursor)}.vs__selected{background-color:var(--vs-selected-bg);border:var(--vs-selected-border-width) var(--vs-selected-border-style) var(--vs-selected-border-color);border-radius:var(--vs-border-radius);color:var(--vs-selected-color);line-height:var(--vs-line-height);z-index:0;align-items:center;margin:4px 2px 0;padding:0 .25em;display:flex}.vs__deselect{-webkit-appearance:none;appearance:none;cursor:pointer;fill:var(--vs-controls-color);text-shadow:var(--vs-controls--deselect-text-shadow);background:0 0;border:0;margin-left:4px;padding:0;display:inline-flex}.vs--single .vs__selected{background-color:#0000;border-color:#0000}.vs--single.vs--open .vs__selected,.vs--single.vs--loading .vs__selected{opacity:.4;position:absolute}.vs--single.vs--searching .vs__selected{display:none}.vs__search::-webkit-search-cancel-button{display:none}.vs__search::-webkit-search-decoration{display:none}.vs__search::-webkit-search-results-button{display:none}.vs__search::-webkit-search-results-decoration{display:none}.vs__search::-ms-clear{display:none}.vs__search,.vs__search:focus{color:var(--vs-search-input-color);-webkit-appearance:none;appearance:none;line-height:var(--vs-line-height);font-size:var(--vs-font-size);box-shadow:none;z-index:1;background:0 0;border:1px solid #0000;border-left:none;outline:none;flex-grow:1;width:0;max-width:100%;margin:4px 0 0;padding:0 7px}.vs__search::placeholder{color:var(--vs-search-input-placeholder-color)}.vs--unsearchable .vs__search{opacity:1}.vs--unsearchable:not(.vs--disabled) .vs__search{cursor:pointer}.vs--single.vs--searching:not(.vs--open):not(.vs--loading) .vs__search{opacity:.2}.vs__spinner{opacity:0;text-indent:-9999em;transform:translateZ(0) scale(var(--vs-controls--spinner-size,var(--vs-controls-size)));border:.9em solid #6464641a;border-left-color:#3c3c3c73;align-self:center;font-size:5px;transition:opacity .1s;animation:1.1s linear infinite vSelectSpinner;overflow:hidden}.vs__spinner,.vs__spinner:after{width:5em;height:5em;transform:scale(var(--vs-controls--spinner-size,var(--vs-controls-size)));border-radius:50%}.vs--loading .vs__spinner{opacity:1}\n/*$vite$:1*/";
	document.head.appendChild(__vite_style__);
	// \0plugin-vue:export-helper
	var _plugin_vue_export_helper_default = (sfc, props) => {
		const target = sfc.__vccOpts || sfc;
		for (const [key, val] of props) target[key] = val;
		return target;
	};
	// src/vue/components/AppBlockHeader.vue
	var _sfc_main$1 = {
		name: "app-block-header",
		props: {
			iconClass: {
				type: String,
				default: "anwp-fill-current"
			},
			icon: {
				type: String,
				default: ""
			}
		}
	};
	var _hoisted_1$1 = { class: "anwp-border-bottom anwp-border-gray-500 bg-white d-flex align-items-center px-3 py-2 anwp-text-gray-700 anwp-font-semibold" };
	var _hoisted_2$1 = ["xlink:href"];
	function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$1, [$props.icon ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
			key: 0,
			class: (0, vue.normalizeClass)(["anwp-icon anwp-icon--s16 mr-2", $props.iconClass])
		}, [(0, vue.createElementVNode)("use", { "xlink:href": $props.icon }, null, 8, _hoisted_2$1)], 2)) : (0, vue.createCommentVNode)("", true), (0, vue.renderSlot)(_ctx.$slots, "default")]);
	}
	var AppBlockHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render]]);
	// src/vue/admin-standing-setup/AppStandingSetup.vue
	var _hoisted_1 = { class: "anwp-vue-standing-setup-wrapper anwp-b-wrap" };
	var _hoisted_2 = { class: "anwp-border anwp-border-gray-500 bg-white" };
	var _hoisted_3 = { class: "px-4" };
	var _hoisted_4 = { class: "d-flex flex-column my-4" };
	var _hoisted_5 = { class: "w-100 d-flex align-items-center" };
	var _hoisted_6 = ["src"];
	var _hoisted_7 = { class: "anwp-opacity-70 anwp-text-xs anwp-leading-1-25" };
	var _hoisted_8 = { class: "w-100 d-flex align-items-center" };
	var _hoisted_9 = ["src"];
	var _hoisted_10 = { class: "anwp-opacity-70 anwp-text-xs anwp-leading-1-25" };
	var _hoisted_11 = { class: "d-flex flex-column my-4" };
	var _hoisted_12 = { class: "d-flex flex-column" };
	var _hoisted_13 = { class: "anwp-text-lg mb-2 mt-1" };
	var _hoisted_14 = ["src"];
	var _hoisted_15 = { class: "d-flex flex-column" };
	var _hoisted_16 = { class: "anwp-text-lg mb-2 mt-1" };
	var _hoisted_17 = ["src"];
	var _hoisted_18 = ["value"];
	var _hoisted_19 = ["disabled"];
	var _sfc_main = {
		__name: "AppStandingSetup",
		setup(__props) {
			const prefill = window._slStandingPrefill || {};
			const tournamentId = (0, vue.ref)(prefill.tournamentId || "");
			const tournamentGroup = (0, vue.ref)(prefill.group || "");
			const tournamentOptions = (0, vue.ref)(window._slGroupsAvailable || []);
			const groupOptions = (0, vue.computed)(() => {
				if (!tournamentId.value) return [];
				return tournamentOptions.value.find((c) => Number(c.id) === Number(tournamentId.value))?.groups || [];
			});
			return (_ctx, _cache) => {
				const _component_v_select = (0, vue.resolveComponent)("v-select");
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1, [(0, vue.createElementVNode)("div", _hoisted_2, [(0, vue.createVNode)(AppBlockHeader_default, { icon: "#icon-gear" }, {
					default: (0, vue.withCtx)(() => [..._cache[3] || (_cache[3] = [(0, vue.createTextVNode)(" Select Group to Setup ", -1)])]),
					_: 1
				}), (0, vue.createElementVNode)("div", _hoisted_3, [
					(0, vue.createElementVNode)("div", _hoisted_4, [_cache[6] || (_cache[6] = (0, vue.createElementVNode)("label", {
						class: "mb-1 anwp-text-gray-800 d-flex",
						for: "anwp-sl-input-tournament"
					}, " Tournament ", -1)), (0, vue.createVNode)(_component_v_select, {
						class: "anwp-w-400 anwp-max-width-100",
						id: "anwp-sl-input-tournament",
						modelValue: tournamentId.value,
						"onUpdate:modelValue": [_cache[0] || (_cache[0] = ($event) => tournamentId.value = $event), _cache[1] || (_cache[1] = ($event) => tournamentGroup.value = "")],
						options: tournamentOptions.value,
						clearable: true,
						filterable: true,
						searchable: true,
						reduce: (o) => o.id
					}, {
						option: (0, vue.withCtx)(({ title, logo, league, season }) => [(0, vue.createElementVNode)("div", _hoisted_5, [logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							class: "anwp-object-contain anwp-w-30 anwp-h-30 mr-2",
							src: logo,
							alt: "competition logo"
						}, null, 8, _hoisted_6)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("div", null, [
							(0, vue.createTextVNode)((0, vue.toDisplayString)(title), 1),
							_cache[4] || (_cache[4] = (0, vue.createElementVNode)("br", null, null, -1)),
							(0, vue.createElementVNode)("span", _hoisted_7, (0, vue.toDisplayString)(league) + " | " + (0, vue.toDisplayString)(season), 1)
						])])]),
						"selected-option": (0, vue.withCtx)(({ title, logo, league, season }) => [(0, vue.createElementVNode)("div", _hoisted_8, [logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							class: "anwp-object-contain anwp-w-30 anwp-h-30 mr-2",
							src: logo,
							alt: "competition logo"
						}, null, 8, _hoisted_9)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("div", null, [
							(0, vue.createTextVNode)((0, vue.toDisplayString)(title), 1),
							_cache[5] || (_cache[5] = (0, vue.createElementVNode)("br", null, null, -1)),
							(0, vue.createElementVNode)("span", _hoisted_10, (0, vue.toDisplayString)(league) + " | " + (0, vue.toDisplayString)(season), 1)
						])])]),
						_: 1
					}, 8, [
						"modelValue",
						"options",
						"reduce"
					])]),
					(0, vue.createElementVNode)("div", _hoisted_11, [_cache[7] || (_cache[7] = (0, vue.createElementVNode)("label", {
						class: "mb-1 anwp-text-gray-800 d-flex",
						for: "anwp-sl-input-tournament-group"
					}, " Tournament Stage & Group ", -1)), (0, vue.createVNode)(_component_v_select, {
						class: "anwp-w-400 anwp-max-width-100",
						id: "anwp-sl-input-tournament-group",
						modelValue: tournamentGroup.value,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => tournamentGroup.value = $event),
						options: groupOptions.value,
						clearable: true,
						filterable: true,
						searchable: true,
						reduce: (o) => o.id
					}, {
						option: (0, vue.withCtx)(({ id, stage_title, group_title, teams }) => [(0, vue.createElementVNode)("div", _hoisted_12, [(0, vue.createElementVNode)("div", _hoisted_13, (0, vue.toDisplayString)(stage_title) + " - " + (0, vue.toDisplayString)(group_title), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(teams, (team) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								class: "d-flex align-items-center mb-1",
								key: team.id
							}, [team.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: team.logo,
								alt: "club logo",
								class: "mr-2 anwp-object-contain anwp-w-20 anwp-h-20"
							}, null, 8, _hoisted_14)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)(team.title), 1)]);
						}), 128))])]),
						"selected-option": (0, vue.withCtx)(({ id, stage_title, group_title, teams }) => [(0, vue.createElementVNode)("div", _hoisted_15, [(0, vue.createElementVNode)("div", _hoisted_16, (0, vue.toDisplayString)(stage_title) + " - " + (0, vue.toDisplayString)(group_title), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(teams, (team) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								class: "d-flex align-items-center mb-1",
								key: team.id
							}, [team.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: team.logo,
								alt: "club logo",
								class: "mr-2 anwp-object-contain anwp-w-20 anwp-h-20"
							}, null, 8, _hoisted_17)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)(team.title), 1)]);
						}), 128))])]),
						_: 1
					}, 8, [
						"modelValue",
						"options",
						"reduce"
					])]),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "stage_group_id",
						value: tournamentGroup.value
					}, null, 8, _hoisted_18)
				])]), (0, vue.createElementVNode)("button", {
					class: "button button-primary button-large mt-4",
					name: "select-group",
					type: "submit",
					id: "sl-standing-step1-submit",
					value: "yes",
					disabled: !tournamentGroup.value
				}, " Select Group & Continue ", 8, _hoisted_19)]);
			};
		}
	};
	// node_modules/vue-select/dist/vue-select.es.js
	var E = Object.defineProperty;
	var M = Object.defineProperties;
	var x = Object.getOwnPropertyDescriptors;
	var V = Object.getOwnPropertySymbols;
	var I = Object.prototype.hasOwnProperty;
	var N = Object.prototype.propertyIsEnumerable;
	var C = (e, t, s) => t in e ? E(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: s
	}) : e[t] = s;
	var f = (e, t) => {
		for (var s in t || (t = {})) I.call(t, s) && C(e, s, t[s]);
		if (V) for (var s of V(t)) N.call(t, s) && C(e, s, t[s]);
		return e;
	};
	var m = (e, t) => M(e, x(t));
	var U = {
		props: { autoscroll: {
			type: Boolean,
			default: !0
		} },
		watch: {
			typeAheadPointer() {
				this.autoscroll && this.maybeAdjustScroll();
			},
			open(e) {
				this.autoscroll && e && this.$nextTick(() => this.maybeAdjustScroll());
			}
		},
		methods: {
			maybeAdjustScroll() {
				var t;
				const e = ((t = this.$refs.dropdownMenu) == null ? void 0 : t.children[this.typeAheadPointer]) || !1;
				if (e) {
					const s = this.getDropdownViewport(), { top: n, bottom: l, height: i } = e.getBoundingClientRect();
					if (n < s.top) return this.$refs.dropdownMenu.scrollTop = e.offsetTop;
					if (l > s.bottom) return this.$refs.dropdownMenu.scrollTop = e.offsetTop - (s.height - i);
				}
			},
			getDropdownViewport() {
				return this.$refs.dropdownMenu ? this.$refs.dropdownMenu.getBoundingClientRect() : {
					height: 0,
					top: 0,
					bottom: 0
				};
			}
		}
	};
	var q = {
		data() {
			return { typeAheadPointer: -1 };
		},
		watch: {
			filteredOptions() {
				for (let e = 0; e < this.filteredOptions.length; e++) if (this.selectable(this.filteredOptions[e])) {
					this.typeAheadPointer = e;
					break;
				}
			},
			open(e) {
				e && this.typeAheadToLastSelected();
			},
			selectedValue() {
				this.open && this.typeAheadToLastSelected();
			}
		},
		methods: {
			typeAheadUp() {
				for (let e = this.typeAheadPointer - 1; e >= 0; e--) if (this.selectable(this.filteredOptions[e])) {
					this.typeAheadPointer = e;
					break;
				}
			},
			typeAheadDown() {
				for (let e = this.typeAheadPointer + 1; e < this.filteredOptions.length; e++) if (this.selectable(this.filteredOptions[e])) {
					this.typeAheadPointer = e;
					break;
				}
			},
			typeAheadSelect() {
				const e = this.filteredOptions[this.typeAheadPointer];
				e && this.selectable(e) && this.select(e);
			},
			typeAheadToLastSelected() {
				this.typeAheadPointer = this.selectedValue.length !== 0 ? this.filteredOptions.indexOf(this.selectedValue[this.selectedValue.length - 1]) : -1;
			}
		}
	};
	var J = {
		props: { loading: {
			type: Boolean,
			default: !1
		} },
		data() {
			return { mutableLoading: !1 };
		},
		watch: {
			search() {
				this.$emit("search", this.search, this.toggleLoading);
			},
			loading(e) {
				this.mutableLoading = e;
			}
		},
		methods: { toggleLoading(e = null) {
			return e == null ? this.mutableLoading = !this.mutableLoading : this.mutableLoading = e;
		} }
	};
	var S = (e, t) => {
		const s = e.__vccOpts || e;
		for (const [n, l] of t) s[n] = l;
		return s;
	};
	var H = {};
	var X = {
		xmlns: "http://www.w3.org/2000/svg",
		width: "10",
		height: "10"
	};
	var Q = [/* @__PURE__ */ (0, vue.createElementVNode)("path", { d: "M6.895455 5l2.842897-2.842898c.348864-.348863.348864-.914488 0-1.263636L9.106534.261648c-.348864-.348864-.914489-.348864-1.263636 0L5 3.104545 2.157102.261648c-.348863-.348864-.914488-.348864-1.263636 0L.261648.893466c-.348864.348864-.348864.914489 0 1.263636L3.104545 5 .261648 7.842898c-.348864.348863-.348864.914488 0 1.263636l.631818.631818c.348864.348864.914773.348864 1.263636 0L5 6.895455l2.842898 2.842897c.348863.348864.914772.348864 1.263636 0l.631818-.631818c.348864-.348864.348864-.914489 0-1.263636L6.895455 5z" }, null, -1)];
	function G(e, t) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", X, Q);
	}
	var W = /* @__PURE__ */ S(H, [["render", G]]);
	var Z = {};
	var ee = {
		xmlns: "http://www.w3.org/2000/svg",
		width: "14",
		height: "10"
	};
	var se = [/* @__PURE__ */ (0, vue.createElementVNode)("path", { d: "M9.211364 7.59931l4.48338-4.867229c.407008-.441854.407008-1.158247 0-1.60046l-.73712-.80023c-.407008-.441854-1.066904-.441854-1.474243 0L7 5.198617 2.51662.33139c-.407008-.441853-1.066904-.441853-1.474243 0l-.737121.80023c-.407008.441854-.407008 1.158248 0 1.600461l4.48338 4.867228L7 10l2.211364-2.40069z" }, null, -1)];
	function ie(e, t) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", ee, se);
	}
	var T = {
		Deselect: W,
		OpenIndicator: /* @__PURE__ */ S(Z, [["render", ie]])
	};
	var ne = {
		mounted(e, { instance: t }) {
			if (t.appendToBody) {
				const { height: s, top: n, left: l, width: i } = t.$refs.toggle.getBoundingClientRect();
				let y = window.scrollX || window.pageXOffset, o = window.scrollY || window.pageYOffset;
				e.unbindPosition = t.calculatePosition(e, t, {
					width: i + "px",
					left: y + l + "px",
					top: o + n + s + "px"
				}), document.body.appendChild(e);
			}
		},
		unmounted(e, { instance: t }) {
			t.appendToBody && (e.unbindPosition && typeof e.unbindPosition == "function" && e.unbindPosition(), e.parentNode && e.parentNode.removeChild(e));
		}
	};
	function le(e) {
		const t = {};
		return Object.keys(e).sort().forEach((s) => {
			t[s] = e[s];
		}), JSON.stringify(t);
	}
	var ae = 0;
	function re() {
		return ++ae;
	}
	var de = {
		components: f({}, T),
		directives: { appendToBody: ne },
		mixins: [
			U,
			q,
			J
		],
		compatConfig: { MODE: 3 },
		emits: [
			"open",
			"close",
			"update:modelValue",
			"search",
			"search:compositionstart",
			"search:compositionend",
			"search:keydown",
			"search:blur",
			"search:focus",
			"search:input",
			"option:created",
			"option:selecting",
			"option:selected",
			"option:deselecting",
			"option:deselected"
		],
		props: {
			modelValue: {},
			components: {
				type: Object,
				default: () => ({})
			},
			options: {
				type: Array,
				default() {
					return [];
				}
			},
			disabled: {
				type: Boolean,
				default: !1
			},
			clearable: {
				type: Boolean,
				default: !0
			},
			deselectFromDropdown: {
				type: Boolean,
				default: !1
			},
			searchable: {
				type: Boolean,
				default: !0
			},
			multiple: {
				type: Boolean,
				default: !1
			},
			placeholder: {
				type: String,
				default: ""
			},
			transition: {
				type: String,
				default: "vs__fade"
			},
			clearSearchOnSelect: {
				type: Boolean,
				default: !0
			},
			closeOnSelect: {
				type: Boolean,
				default: !0
			},
			label: {
				type: String,
				default: "label"
			},
			autocomplete: {
				type: String,
				default: "off"
			},
			reduce: {
				type: Function,
				default: (e) => e
			},
			selectable: {
				type: Function,
				default: (e) => !0
			},
			getOptionLabel: {
				type: Function,
				default(e) {
					return typeof e == "object" ? e.hasOwnProperty(this.label) ? e[this.label] : console.warn(`[vue-select warn]: Label key "option.${this.label}" does not exist in options object ${JSON.stringify(e)}.
https://vue-select.org/api/props.html#getoptionlabel`) : e;
				}
			},
			getOptionKey: {
				type: Function,
				default(e) {
					if (typeof e != "object") return e;
					try {
						return e.hasOwnProperty("id") ? e.id : le(e);
					} catch (t) {
						return console.warn(`[vue-select warn]: Could not stringify this option to generate unique key. Please provide'getOptionKey' prop to return a unique key for each option.
https://vue-select.org/api/props.html#getoptionkey`, e, t);
					}
				}
			},
			onTab: {
				type: Function,
				default: function() {
					this.selectOnTab && !this.isComposing && this.typeAheadSelect();
				}
			},
			taggable: {
				type: Boolean,
				default: !1
			},
			tabindex: {
				type: Number,
				default: null
			},
			pushTags: {
				type: Boolean,
				default: !1
			},
			filterable: {
				type: Boolean,
				default: !0
			},
			filterBy: {
				type: Function,
				default(e, t, s) {
					return (t || "").toLocaleLowerCase().indexOf(s.toLocaleLowerCase()) > -1;
				}
			},
			filter: {
				type: Function,
				default(e, t) {
					return e.filter((s) => {
						let n = this.getOptionLabel(s);
						return typeof n == "number" && (n = n.toString()), this.filterBy(s, n, t);
					});
				}
			},
			createOption: {
				type: Function,
				default(e) {
					return typeof this.optionList[0] == "object" ? { [this.label]: e } : e;
				}
			},
			resetOnOptionsChange: {
				default: !1,
				validator: (e) => ["function", "boolean"].includes(typeof e)
			},
			clearSearchOnBlur: {
				type: Function,
				default: function({ clearSearchOnSelect: e, multiple: t }) {
					return e && !t;
				}
			},
			noDrop: {
				type: Boolean,
				default: !1
			},
			inputId: { type: String },
			dir: {
				type: String,
				default: "auto"
			},
			selectOnTab: {
				type: Boolean,
				default: !1
			},
			selectOnKeyCodes: {
				type: Array,
				default: () => [13]
			},
			searchInputQuerySelector: {
				type: String,
				default: "[type=search]"
			},
			mapKeydown: {
				type: Function,
				default: (e, t) => e
			},
			appendToBody: {
				type: Boolean,
				default: !1
			},
			calculatePosition: {
				type: Function,
				default(e, t, { width: s, top: n, left: l }) {
					e.style.top = n, e.style.left = l, e.style.width = s;
				}
			},
			dropdownShouldOpen: {
				type: Function,
				default({ noDrop: e, open: t, mutableLoading: s }) {
					return e ? !1 : t && !s;
				}
			},
			uid: {
				type: [String, Number],
				default: () => re()
			}
		},
		data() {
			return {
				search: "",
				open: !1,
				isComposing: !1,
				pushedTags: [],
				_value: [],
				deselectButtons: []
			};
		},
		computed: {
			isReducingValues() {
				return this.$props.reduce !== this.$options.props.reduce.default;
			},
			isTrackingValues() {
				return typeof this.modelValue == "undefined" || this.isReducingValues;
			},
			selectedValue() {
				let e = this.modelValue;
				return this.isTrackingValues && (e = this.$data._value), e != null && e !== "" ? [].concat(e) : [];
			},
			optionList() {
				return this.options.concat(this.pushTags ? this.pushedTags : []);
			},
			searchEl() {
				return this.$slots.search ? this.$refs.selectedOptions.querySelector(this.searchInputQuerySelector) : this.$refs.search;
			},
			scope() {
				const e = {
					search: this.search,
					loading: this.loading,
					searching: this.searching,
					filteredOptions: this.filteredOptions
				};
				return {
					search: {
						attributes: f({
							disabled: this.disabled,
							placeholder: this.searchPlaceholder,
							tabindex: this.tabindex,
							readonly: !this.searchable,
							id: this.inputId,
							"aria-autocomplete": "list",
							"aria-labelledby": `vs${this.uid}__combobox`,
							"aria-controls": `vs${this.uid}__listbox`,
							ref: "search",
							type: "search",
							autocomplete: this.autocomplete,
							value: this.search
						}, this.dropdownOpen && this.filteredOptions[this.typeAheadPointer] ? { "aria-activedescendant": `vs${this.uid}__option-${this.typeAheadPointer}` } : {}),
						events: {
							compositionstart: () => this.isComposing = !0,
							compositionend: () => this.isComposing = !1,
							keydown: this.onSearchKeyDown,
							blur: this.onSearchBlur,
							focus: this.onSearchFocus,
							input: (t) => this.search = t.target.value
						}
					},
					spinner: { loading: this.mutableLoading },
					noOptions: {
						search: this.search,
						loading: this.mutableLoading,
						searching: this.searching
					},
					openIndicator: { attributes: {
						ref: "openIndicator",
						role: "presentation",
						class: "vs__open-indicator"
					} },
					listHeader: e,
					listFooter: e,
					header: m(f({}, e), { deselect: this.deselect }),
					footer: m(f({}, e), { deselect: this.deselect })
				};
			},
			childComponents() {
				return f(f({}, T), this.components);
			},
			stateClasses() {
				return {
					"vs--open": this.dropdownOpen,
					"vs--single": !this.multiple,
					"vs--multiple": this.multiple,
					"vs--searching": this.searching && !this.noDrop,
					"vs--searchable": this.searchable && !this.noDrop,
					"vs--unsearchable": !this.searchable,
					"vs--loading": this.mutableLoading,
					"vs--disabled": this.disabled
				};
			},
			searching() {
				return !!this.search;
			},
			dropdownOpen() {
				return this.dropdownShouldOpen(this);
			},
			searchPlaceholder() {
				return this.isValueEmpty && this.placeholder ? this.placeholder : void 0;
			},
			filteredOptions() {
				const e = [].concat(this.optionList);
				if (!this.filterable && !this.taggable) return e;
				const t = this.search.length ? this.filter(e, this.search, this) : e;
				if (this.taggable && this.search.length) {
					const s = this.createOption(this.search);
					this.optionExists(s) || t.unshift(s);
				}
				return t;
			},
			isValueEmpty() {
				return this.selectedValue.length === 0;
			},
			showClearButton() {
				return !this.multiple && this.clearable && !this.open && !this.isValueEmpty;
			}
		},
		watch: {
			options(e, t) {
				const s = () => typeof this.resetOnOptionsChange == "function" ? this.resetOnOptionsChange(e, t, this.selectedValue) : this.resetOnOptionsChange;
				!this.taggable && s() && this.clearSelection(), this.modelValue && this.isTrackingValues && this.setInternalValueFromOptions(this.modelValue);
			},
			modelValue: {
				immediate: !0,
				handler(e) {
					this.isTrackingValues && this.setInternalValueFromOptions(e);
				}
			},
			multiple() {
				this.clearSelection();
			},
			open(e) {
				this.$emit(e ? "open" : "close");
			}
		},
		created() {
			this.mutableLoading = this.loading;
		},
		methods: {
			setInternalValueFromOptions(e) {
				Array.isArray(e) ? this.$data._value = e.map((t) => this.findOptionFromReducedValue(t)) : this.$data._value = this.findOptionFromReducedValue(e);
			},
			select(e) {
				this.$emit("option:selecting", e), this.isOptionSelected(e) ? this.deselectFromDropdown && (this.clearable || this.multiple && this.selectedValue.length > 1) && this.deselect(e) : (this.taggable && !this.optionExists(e) && (this.$emit("option:created", e), this.pushTag(e)), this.multiple && (e = this.selectedValue.concat(e)), this.updateValue(e), this.$emit("option:selected", e)), this.onAfterSelect(e);
			},
			deselect(e) {
				this.$emit("option:deselecting", e), this.updateValue(this.selectedValue.filter((t) => !this.optionComparator(t, e))), this.$emit("option:deselected", e);
			},
			clearSelection() {
				this.updateValue(this.multiple ? [] : null);
			},
			onAfterSelect(e) {
				this.closeOnSelect && (this.open = !this.open, this.searchEl.blur()), this.clearSearchOnSelect && (this.search = "");
			},
			updateValue(e) {
				typeof this.modelValue == "undefined" && (this.$data._value = e), e !== null && (Array.isArray(e) ? e = e.map((t) => this.reduce(t)) : e = this.reduce(e)), this.$emit("update:modelValue", e);
			},
			toggleDropdown(e) {
				const t = e.target !== this.searchEl;
				t && e.preventDefault();
				const s = [...this.deselectButtons || [], this.$refs.clearButton];
				if (this.searchEl === void 0 || s.filter(Boolean).some((n) => n.contains(e.target) || n === e.target)) {
					e.preventDefault();
					return;
				}
				this.open && t ? this.searchEl.blur() : this.disabled || (this.open = !0, this.searchEl.focus());
			},
			isOptionSelected(e) {
				return this.selectedValue.some((t) => this.optionComparator(t, e));
			},
			isOptionDeselectable(e) {
				return this.isOptionSelected(e) && this.deselectFromDropdown;
			},
			optionComparator(e, t) {
				return this.getOptionKey(e) === this.getOptionKey(t);
			},
			findOptionFromReducedValue(e) {
				const t = (n) => JSON.stringify(this.reduce(n)) === JSON.stringify(e), s = [...this.options, ...this.pushedTags].filter(t);
				return s.length === 1 ? s[0] : s.find((n) => this.optionComparator(n, this.$data._value)) || e;
			},
			closeSearchOptions() {
				this.open = !1, this.$emit("search:blur");
			},
			maybeDeleteValue() {
				if (!this.searchEl.value.length && this.selectedValue && this.selectedValue.length && this.clearable) {
					let e = null;
					this.multiple && (e = [...this.selectedValue.slice(0, this.selectedValue.length - 1)]), this.updateValue(e);
				}
			},
			optionExists(e) {
				return this.optionList.some((t) => this.optionComparator(t, e));
			},
			normalizeOptionForSlot(e) {
				return typeof e == "object" ? e : { [this.label]: e };
			},
			pushTag(e) {
				this.pushedTags.push(e);
			},
			onEscape() {
				this.search.length ? this.search = "" : this.searchEl.blur();
			},
			onSearchBlur() {
				if (this.mousedown && !this.searching) this.mousedown = !1;
				else {
					const { clearSearchOnSelect: e, multiple: t } = this;
					this.clearSearchOnBlur({
						clearSearchOnSelect: e,
						multiple: t
					}) && (this.search = ""), this.closeSearchOptions();
					return;
				}
				if (this.search.length === 0 && this.options.length === 0) {
					this.closeSearchOptions();
					return;
				}
			},
			onSearchFocus() {
				this.open = !0, this.$emit("search:focus");
			},
			onMousedown() {
				this.mousedown = !0;
			},
			onMouseUp() {
				this.mousedown = !1;
			},
			onSearchKeyDown(e) {
				const t = (l) => (l.preventDefault(), !this.isComposing && this.typeAheadSelect()), s = {
					8: (l) => this.maybeDeleteValue(),
					9: (l) => this.onTab(),
					27: (l) => this.onEscape(),
					38: (l) => (l.preventDefault(), this.typeAheadUp()),
					40: (l) => (l.preventDefault(), this.typeAheadDown())
				};
				this.selectOnKeyCodes.forEach((l) => s[l] = t);
				const n = this.mapKeydown(s, this);
				if (typeof n[e.keyCode] == "function") return n[e.keyCode](e);
			}
		}
	};
	var he = ["dir"];
	var ce = [
		"id",
		"aria-expanded",
		"aria-owns"
	];
	var ue = {
		ref: "selectedOptions",
		class: "vs__selected-options"
	};
	var pe = [
		"disabled",
		"title",
		"aria-label",
		"onClick"
	];
	var fe = {
		ref: "actions",
		class: "vs__actions"
	};
	var ge = ["disabled"];
	var ye = { class: "vs__spinner" };
	var me = ["id"];
	var be = [
		"id",
		"aria-selected",
		"onMouseover",
		"onClick"
	];
	var _e = {
		key: 0,
		class: "vs__no-options"
	};
	var Oe = /* @__PURE__ */ (0, vue.createTextVNode)(" Sorry, no matching options. ");
	var we = ["id"];
	function ve(e, t, s, n, l, i) {
		const y = (0, vue.resolveDirective)("append-to-body");
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
			dir: s.dir,
			class: (0, vue.normalizeClass)(["v-select", i.stateClasses])
		}, [
			(0, vue.renderSlot)(e.$slots, "header", (0, vue.normalizeProps)((0, vue.guardReactiveProps)(i.scope.header))),
			(0, vue.createElementVNode)("div", {
				id: `vs${s.uid}__combobox`,
				ref: "toggle",
				class: "vs__dropdown-toggle",
				role: "combobox",
				"aria-expanded": i.dropdownOpen.toString(),
				"aria-owns": `vs${s.uid}__listbox`,
				"aria-label": "Search for option",
				onMousedown: t[1] || (t[1] = (o) => i.toggleDropdown(o))
			}, [(0, vue.createElementVNode)("div", ue, [((0, vue.openBlock)(!0), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(i.selectedValue, (o, p) => (0, vue.renderSlot)(e.$slots, "selected-option-container", {
				option: i.normalizeOptionForSlot(o),
				deselect: i.deselect,
				multiple: s.multiple,
				disabled: s.disabled
			}, () => [((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
				key: s.getOptionKey(o),
				class: "vs__selected"
			}, [(0, vue.renderSlot)(e.$slots, "selected-option", (0, vue.normalizeProps)((0, vue.guardReactiveProps)(i.normalizeOptionForSlot(o))), () => [(0, vue.createTextVNode)((0, vue.toDisplayString)(s.getOptionLabel(o)), 1)]), s.multiple ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
				key: 0,
				ref_for: !0,
				ref: (g) => l.deselectButtons[p] = g,
				disabled: s.disabled,
				type: "button",
				class: "vs__deselect",
				title: `Deselect ${s.getOptionLabel(o)}`,
				"aria-label": `Deselect ${s.getOptionLabel(o)}`,
				onClick: (g) => i.deselect(o)
			}, [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(i.childComponents.Deselect)))], 8, pe)) : (0, vue.createCommentVNode)("", !0)]))])), 256)), (0, vue.renderSlot)(e.$slots, "search", (0, vue.normalizeProps)((0, vue.guardReactiveProps)(i.scope.search)), () => [(0, vue.createElementVNode)("input", (0, vue.mergeProps)({ class: "vs__search" }, i.scope.search.attributes, (0, vue.toHandlers)(i.scope.search.events)), null, 16)])], 512), (0, vue.createElementVNode)("div", fe, [
				(0, vue.withDirectives)((0, vue.createElementVNode)("button", {
					ref: "clearButton",
					disabled: s.disabled,
					type: "button",
					class: "vs__clear",
					title: "Clear Selected",
					"aria-label": "Clear Selected",
					onClick: t[0] || (t[0] = (...o) => i.clearSelection && i.clearSelection(...o))
				}, [((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(i.childComponents.Deselect)))], 8, ge), [[vue.vShow, i.showClearButton]]),
				(0, vue.renderSlot)(e.$slots, "open-indicator", (0, vue.normalizeProps)((0, vue.guardReactiveProps)(i.scope.openIndicator)), () => [s.noDrop ? (0, vue.createCommentVNode)("", !0) : ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.resolveDynamicComponent)(i.childComponents.OpenIndicator), (0, vue.normalizeProps)((0, vue.mergeProps)({ key: 0 }, i.scope.openIndicator.attributes)), null, 16))]),
				(0, vue.renderSlot)(e.$slots, "spinner", (0, vue.normalizeProps)((0, vue.guardReactiveProps)(i.scope.spinner)), () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", ye, "Loading...", 512), [[vue.vShow, e.mutableLoading]])])
			], 512)], 40, ce),
			(0, vue.createVNode)(vue.Transition, { name: s.transition }, {
				default: (0, vue.withCtx)(() => [i.dropdownOpen ? (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("ul", {
					id: `vs${s.uid}__listbox`,
					ref: "dropdownMenu",
					key: `vs${s.uid}__listbox`,
					class: "vs__dropdown-menu",
					role: "listbox",
					tabindex: "-1",
					onMousedown: t[2] || (t[2] = (0, vue.withModifiers)((...o) => i.onMousedown && i.onMousedown(...o), ["prevent"])),
					onMouseup: t[3] || (t[3] = (...o) => i.onMouseUp && i.onMouseUp(...o))
				}, [
					(0, vue.renderSlot)(e.$slots, "list-header", (0, vue.normalizeProps)((0, vue.guardReactiveProps)(i.scope.listHeader))),
					((0, vue.openBlock)(!0), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(i.filteredOptions, (o, p) => ((0, vue.openBlock)(), (0, vue.createElementBlock)("li", {
						id: `vs${s.uid}__option-${p}`,
						key: s.getOptionKey(o),
						role: "option",
						class: (0, vue.normalizeClass)(["vs__dropdown-option", {
							"vs__dropdown-option--deselect": i.isOptionDeselectable(o) && p === e.typeAheadPointer,
							"vs__dropdown-option--selected": i.isOptionSelected(o),
							"vs__dropdown-option--highlight": p === e.typeAheadPointer,
							"vs__dropdown-option--disabled": !s.selectable(o)
						}]),
						"aria-selected": p === e.typeAheadPointer ? !0 : null,
						onMouseover: (g) => s.selectable(o) ? e.typeAheadPointer = p : null,
						onClick: (0, vue.withModifiers)((g) => s.selectable(o) ? i.select(o) : null, ["prevent", "stop"])
					}, [(0, vue.renderSlot)(e.$slots, "option", (0, vue.normalizeProps)((0, vue.guardReactiveProps)(i.normalizeOptionForSlot(o))), () => [(0, vue.createTextVNode)((0, vue.toDisplayString)(s.getOptionLabel(o)), 1)])], 42, be))), 128)),
					i.filteredOptions.length === 0 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("li", _e, [(0, vue.renderSlot)(e.$slots, "no-options", (0, vue.normalizeProps)((0, vue.guardReactiveProps)(i.scope.noOptions)), () => [Oe])])) : (0, vue.createCommentVNode)("", !0),
					(0, vue.renderSlot)(e.$slots, "list-footer", (0, vue.normalizeProps)((0, vue.guardReactiveProps)(i.scope.listFooter)))
				], 40, me)), [[y]]) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("ul", {
					key: 1,
					id: `vs${s.uid}__listbox`,
					role: "listbox",
					style: {
						display: "none",
						visibility: "hidden"
					}
				}, null, 8, we))]),
				_: 3
			}, 8, ["name"]),
			(0, vue.renderSlot)(e.$slots, "footer", (0, vue.normalizeProps)((0, vue.guardReactiveProps)(i.scope.footer)))
		], 10, he);
	}
	var Ce = /* @__PURE__ */ S(de, [["render", ve]]);
	// src/vue/admin-standing-setup/main.js
	Ce.props.components.default = () => ({
		Deselect: { render: () => (0, vue.h)("span", "❌") },
		OpenIndicator: { render: () => (0, vue.h)("span", "⬇️") }
	});
	var app = (0, vue.createApp)(_sfc_main);
	app.component("vSelect", Ce);
	window.addEventListener("DOMContentLoaded", () => {
		if (document.getElementById("sl-app-standing-setup")) app.mount("#sl-app-standing-setup");
	});
});
})();
