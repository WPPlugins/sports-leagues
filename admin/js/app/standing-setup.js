(function(){(function(global, factory) {
  typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, (function(vue) {
  "use strict";
  var __vite_style__ = document.createElement("style");
  __vite_style__.textContent = ":root{--vs-colors--lightest: rgba(60, 60, 60, .26);--vs-colors--light: rgba(60, 60, 60, .5);--vs-colors--dark: #333;--vs-colors--darkest: rgba(0, 0, 0, .15);--vs-search-input-color: inherit;--vs-search-input-placeholder-color: inherit;--vs-font-size: 1rem;--vs-line-height: 1.4;--vs-state-disabled-bg: rgb(248, 248, 248);--vs-state-disabled-color: var(--vs-colors--light);--vs-state-disabled-controls-color: var(--vs-colors--light);--vs-state-disabled-cursor: not-allowed;--vs-border-color: var(--vs-colors--lightest);--vs-border-width: 1px;--vs-border-style: solid;--vs-border-radius: 4px;--vs-actions-padding: 4px 6px 0 3px;--vs-controls-color: var(--vs-colors--light);--vs-controls-size: 1;--vs-controls--deselect-text-shadow: 0 1px 0 #fff;--vs-selected-bg: #f0f0f0;--vs-selected-color: var(--vs-colors--dark);--vs-selected-border-color: var(--vs-border-color);--vs-selected-border-style: var(--vs-border-style);--vs-selected-border-width: var(--vs-border-width);--vs-dropdown-bg: #fff;--vs-dropdown-color: inherit;--vs-dropdown-z-index: 1000;--vs-dropdown-min-width: 160px;--vs-dropdown-max-height: 350px;--vs-dropdown-box-shadow: 0px 3px 6px 0px var(--vs-colors--darkest);--vs-dropdown-option-bg: #000;--vs-dropdown-option-color: var(--vs-dropdown-color);--vs-dropdown-option-padding: 3px 20px;--vs-dropdown-option--active-bg: #5897fb;--vs-dropdown-option--active-color: #fff;--vs-dropdown-option--deselect-bg: #fb5858;--vs-dropdown-option--deselect-color: #fff;--vs-transition-timing-function: cubic-bezier(1, -.115, .975, .855);--vs-transition-duration: .15s}.v-select{position:relative;font-family:inherit}.v-select,.v-select *{box-sizing:border-box}:root{--vs-transition-timing-function: cubic-bezier(1, .5, .8, 1);--vs-transition-duration: .15s}@-webkit-keyframes vSelectSpinner{0%{transform:rotate(0)}to{transform:rotate(360deg)}}@keyframes vSelectSpinner{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.vs__fade-enter-active,.vs__fade-leave-active{pointer-events:none;transition:opacity var(--vs-transition-duration) var(--vs-transition-timing-function)}.vs__fade-enter,.vs__fade-leave-to{opacity:0}:root{--vs-disabled-bg: var(--vs-state-disabled-bg);--vs-disabled-color: var(--vs-state-disabled-color);--vs-disabled-cursor: var(--vs-state-disabled-cursor)}.vs--disabled .vs__dropdown-toggle,.vs--disabled .vs__clear,.vs--disabled .vs__search,.vs--disabled .vs__selected,.vs--disabled .vs__open-indicator{cursor:var(--vs-disabled-cursor);background-color:var(--vs-disabled-bg)}.v-select[dir=rtl] .vs__actions{padding:0 3px 0 6px}.v-select[dir=rtl] .vs__clear{margin-left:6px;margin-right:0}.v-select[dir=rtl] .vs__deselect{margin-left:0;margin-right:2px}.v-select[dir=rtl] .vs__dropdown-menu{text-align:right}.vs__dropdown-toggle{-webkit-appearance:none;-moz-appearance:none;appearance:none;display:flex;padding:0 0 4px;background:none;border:var(--vs-border-width) var(--vs-border-style) var(--vs-border-color);border-radius:var(--vs-border-radius);white-space:normal}.vs__selected-options{display:flex;flex-basis:100%;flex-grow:1;flex-wrap:wrap;padding:0 2px;position:relative}.vs__actions{display:flex;align-items:center;padding:var(--vs-actions-padding)}.vs--searchable .vs__dropdown-toggle{cursor:text}.vs--unsearchable .vs__dropdown-toggle{cursor:pointer}.vs--open .vs__dropdown-toggle{border-bottom-color:transparent;border-bottom-left-radius:0;border-bottom-right-radius:0}.vs__open-indicator{fill:var(--vs-controls-color);transform:scale(var(--vs-controls-size));transition:transform var(--vs-transition-duration) var(--vs-transition-timing-function);transition-timing-function:var(--vs-transition-timing-function)}.vs--open .vs__open-indicator{transform:rotate(180deg) scale(var(--vs-controls-size))}.vs--loading .vs__open-indicator{opacity:0}.vs__clear{fill:var(--vs-controls-color);padding:0;border:0;background-color:transparent;cursor:pointer;margin-right:8px}.vs__dropdown-menu{display:block;box-sizing:border-box;position:absolute;top:calc(100% - var(--vs-border-width));left:0;z-index:var(--vs-dropdown-z-index);padding:5px 0;margin:0;width:100%;max-height:var(--vs-dropdown-max-height);min-width:var(--vs-dropdown-min-width);overflow-y:auto;box-shadow:var(--vs-dropdown-box-shadow);border:var(--vs-border-width) var(--vs-border-style) var(--vs-border-color);border-top-style:none;border-radius:0 0 var(--vs-border-radius) var(--vs-border-radius);text-align:left;list-style:none;background:var(--vs-dropdown-bg);color:var(--vs-dropdown-color)}.vs__no-options{text-align:center}.vs__dropdown-option{line-height:1.42857143;display:block;padding:var(--vs-dropdown-option-padding);clear:both;color:var(--vs-dropdown-option-color);white-space:nowrap;cursor:pointer}.vs__dropdown-option--highlight{background:var(--vs-dropdown-option--active-bg);color:var(--vs-dropdown-option--active-color)}.vs__dropdown-option--deselect{background:var(--vs-dropdown-option--deselect-bg);color:var(--vs-dropdown-option--deselect-color)}.vs__dropdown-option--disabled{background:var(--vs-state-disabled-bg);color:var(--vs-state-disabled-color);cursor:var(--vs-state-disabled-cursor)}.vs__selected{display:flex;align-items:center;background-color:var(--vs-selected-bg);border:var(--vs-selected-border-width) var(--vs-selected-border-style) var(--vs-selected-border-color);border-radius:var(--vs-border-radius);color:var(--vs-selected-color);line-height:var(--vs-line-height);margin:4px 2px 0;padding:0 .25em;z-index:0}.vs__deselect{display:inline-flex;-webkit-appearance:none;-moz-appearance:none;appearance:none;margin-left:4px;padding:0;border:0;cursor:pointer;background:none;fill:var(--vs-controls-color);text-shadow:var(--vs-controls--deselect-text-shadow)}.vs--single .vs__selected{background-color:transparent;border-color:transparent}.vs--single.vs--open .vs__selected,.vs--single.vs--loading .vs__selected{position:absolute;opacity:.4}.vs--single.vs--searching .vs__selected{display:none}.vs__search::-webkit-search-cancel-button{display:none}.vs__search::-webkit-search-decoration,.vs__search::-webkit-search-results-button,.vs__search::-webkit-search-results-decoration,.vs__search::-ms-clear{display:none}.vs__search,.vs__search:focus{color:var(--vs-search-input-color);-webkit-appearance:none;-moz-appearance:none;appearance:none;line-height:var(--vs-line-height);font-size:var(--vs-font-size);border:1px solid transparent;border-left:none;outline:none;margin:4px 0 0;padding:0 7px;background:none;box-shadow:none;width:0;max-width:100%;flex-grow:1;z-index:1}.vs__search::-moz-placeholder{color:var(--vs-search-input-placeholder-color)}.vs__search::placeholder{color:var(--vs-search-input-placeholder-color)}.vs--unsearchable .vs__search{opacity:1}.vs--unsearchable:not(.vs--disabled) .vs__search{cursor:pointer}.vs--single.vs--searching:not(.vs--open):not(.vs--loading) .vs__search{opacity:.2}.vs__spinner{align-self:center;opacity:0;font-size:5px;text-indent:-9999em;overflow:hidden;border-top:.9em solid rgba(100,100,100,.1);border-right:.9em solid rgba(100,100,100,.1);border-bottom:.9em solid rgba(100,100,100,.1);border-left:.9em solid rgba(60,60,60,.45);transform:translateZ(0) scale(var(--vs-controls--spinner-size, var(--vs-controls-size)));-webkit-animation:vSelectSpinner 1.1s infinite linear;animation:vSelectSpinner 1.1s infinite linear;transition:opacity .1s}.vs__spinner,.vs__spinner:after{border-radius:50%;width:5em;height:5em;transform:scale(var(--vs-controls--spinner-size, var(--vs-controls-size)))}.vs--loading .vs__spinner{opacity:1}\n/*$vite$:1*/";
  document.head.appendChild(__vite_style__);
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$1 = {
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
  const _hoisted_1$1 = { class: "anwp-border-bottom anwp-border-gray-500 bg-white d-flex align-items-center px-3 py-2 anwp-text-gray-700 anwp-font-semibold" };
  const _hoisted_2$1 = ["xlink:href"];
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$1, [
      $props.icon ? (vue.openBlock(), vue.createElementBlock("svg", {
        key: 0,
        class: vue.normalizeClass(["anwp-icon anwp-icon--s16 mr-2", $props.iconClass])
      }, [
        vue.createElementVNode("use", { "xlink:href": $props.icon }, null, 8, _hoisted_2$1)
      ], 2)) : vue.createCommentVNode("", true),
      vue.renderSlot(_ctx.$slots, "default")
    ]);
  }
  const AppBlockHeader = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render]]);
  const _hoisted_1 = { class: "anwp-vue-standing-setup-wrapper anwp-b-wrap" };
  const _hoisted_2 = { class: "anwp-border anwp-border-gray-500 bg-white" };
  const _hoisted_3 = { class: "px-4" };
  const _hoisted_4 = { class: "d-flex flex-column my-4" };
  const _hoisted_5 = { class: "w-100 d-flex align-items-center" };
  const _hoisted_6 = ["src"];
  const _hoisted_7 = { class: "anwp-opacity-70 anwp-text-xs anwp-leading-1-25" };
  const _hoisted_8 = { class: "w-100 d-flex align-items-center" };
  const _hoisted_9 = ["src"];
  const _hoisted_10 = { class: "anwp-opacity-70 anwp-text-xs anwp-leading-1-25" };
  const _hoisted_11 = { class: "d-flex flex-column my-4" };
  const _hoisted_12 = { class: "d-flex flex-column" };
  const _hoisted_13 = { class: "anwp-text-lg mb-2 mt-1" };
  const _hoisted_14 = ["src"];
  const _hoisted_15 = { class: "d-flex flex-column" };
  const _hoisted_16 = { class: "anwp-text-lg mb-2 mt-1" };
  const _hoisted_17 = ["src"];
  const _hoisted_18 = ["value"];
  const _hoisted_19 = ["disabled"];
  const _sfc_main = {
    __name: "AppStandingSetup",
    setup(__props) {
      const tournamentId = vue.ref("");
      const tournamentGroup = vue.ref("");
      const tournamentOptions = vue.ref(window._slGroupsAvailable || []);
      const groupOptions = vue.computed(() => {
        if (!tournamentId.value) {
          return [];
        }
        return tournamentOptions.value.find((c) => Number(c.id) === Number(tournamentId.value))?.groups || [];
      });
      return (_ctx, _cache) => {
        const _component_v_select = vue.resolveComponent("v-select");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1, [
          vue.createElementVNode("div", _hoisted_2, [
            vue.createVNode(AppBlockHeader, { icon: "#icon-gear" }, {
              default: vue.withCtx(() => [..._cache[3] || (_cache[3] = [
                vue.createTextVNode(" Select Group to Setup ", -1)
              ])]),
              _: 1
            }),
            vue.createElementVNode("div", _hoisted_3, [
              vue.createElementVNode("div", _hoisted_4, [
                _cache[6] || (_cache[6] = vue.createElementVNode("label", {
                  class: "mb-1 anwp-text-gray-800 d-flex",
                  for: "anwp-sl-input-tournament"
                }, " Tournament ", -1)),
                vue.createVNode(_component_v_select, {
                  class: "anwp-w-400 anwp-max-width-100",
                  id: "anwp-sl-input-tournament",
                  modelValue: tournamentId.value,
                  "onUpdate:modelValue": [
                    _cache[0] || (_cache[0] = ($event) => tournamentId.value = $event),
                    _cache[1] || (_cache[1] = ($event) => tournamentGroup.value = "")
                  ],
                  options: tournamentOptions.value,
                  clearable: true,
                  filterable: true,
                  searchable: true,
                  reduce: (o) => o.id
                }, {
                  option: vue.withCtx(({ title, logo, league, season }) => [
                    vue.createElementVNode("div", _hoisted_5, [
                      logo ? (vue.openBlock(), vue.createElementBlock("img", {
                        key: 0,
                        class: "anwp-object-contain anwp-w-30 anwp-h-30 mr-2",
                        src: logo,
                        alt: "competition logo"
                      }, null, 8, _hoisted_6)) : vue.createCommentVNode("", true),
                      vue.createElementVNode("div", null, [
                        vue.createTextVNode(vue.toDisplayString(title), 1),
                        _cache[4] || (_cache[4] = vue.createElementVNode("br", null, null, -1)),
                        vue.createElementVNode("span", _hoisted_7, vue.toDisplayString(league) + " | " + vue.toDisplayString(season), 1)
                      ])
                    ])
                  ]),
                  "selected-option": vue.withCtx(({ title, logo, league, season }) => [
                    vue.createElementVNode("div", _hoisted_8, [
                      logo ? (vue.openBlock(), vue.createElementBlock("img", {
                        key: 0,
                        class: "anwp-object-contain anwp-w-30 anwp-h-30 mr-2",
                        src: logo,
                        alt: "competition logo"
                      }, null, 8, _hoisted_9)) : vue.createCommentVNode("", true),
                      vue.createElementVNode("div", null, [
                        vue.createTextVNode(vue.toDisplayString(title), 1),
                        _cache[5] || (_cache[5] = vue.createElementVNode("br", null, null, -1)),
                        vue.createElementVNode("span", _hoisted_10, vue.toDisplayString(league) + " | " + vue.toDisplayString(season), 1)
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["modelValue", "options", "reduce"])
              ]),
              vue.createElementVNode("div", _hoisted_11, [
                _cache[7] || (_cache[7] = vue.createElementVNode("label", {
                  class: "mb-1 anwp-text-gray-800 d-flex",
                  for: "anwp-sl-input-tournament-group"
                }, " Tournament Stage & Group ", -1)),
                vue.createVNode(_component_v_select, {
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
                  option: vue.withCtx(({ id, stage_title, group_title, teams }) => [
                    vue.createElementVNode("div", _hoisted_12, [
                      vue.createElementVNode("div", _hoisted_13, vue.toDisplayString(stage_title) + " - " + vue.toDisplayString(group_title), 1),
                      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(teams, (team) => {
                        return vue.openBlock(), vue.createElementBlock("div", {
                          class: "d-flex align-items-center mb-1",
                          key: team.id
                        }, [
                          team.logo ? (vue.openBlock(), vue.createElementBlock("img", {
                            key: 0,
                            src: team.logo,
                            alt: "club logo",
                            class: "mr-2 anwp-object-contain anwp-w-20 anwp-h-20"
                          }, null, 8, _hoisted_14)) : vue.createCommentVNode("", true),
                          vue.createTextVNode(" " + vue.toDisplayString(team.title), 1)
                        ]);
                      }), 128))
                    ])
                  ]),
                  "selected-option": vue.withCtx(({ id, stage_title, group_title, teams }) => [
                    vue.createElementVNode("div", _hoisted_15, [
                      vue.createElementVNode("div", _hoisted_16, vue.toDisplayString(stage_title) + " - " + vue.toDisplayString(group_title), 1),
                      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(teams, (team) => {
                        return vue.openBlock(), vue.createElementBlock("div", {
                          class: "d-flex align-items-center mb-1",
                          key: team.id
                        }, [
                          team.logo ? (vue.openBlock(), vue.createElementBlock("img", {
                            key: 0,
                            src: team.logo,
                            alt: "club logo",
                            class: "mr-2 anwp-object-contain anwp-w-20 anwp-h-20"
                          }, null, 8, _hoisted_17)) : vue.createCommentVNode("", true),
                          vue.createTextVNode(" " + vue.toDisplayString(team.title), 1)
                        ]);
                      }), 128))
                    ])
                  ]),
                  _: 1
                }, 8, ["modelValue", "options", "reduce"])
              ]),
              vue.createElementVNode("input", {
                type: "hidden",
                name: "stage_group_id",
                value: tournamentGroup.value
              }, null, 8, _hoisted_18)
            ])
          ]),
          vue.createElementVNode("button", {
            class: "button button-primary button-large mt-4",
            name: "select-group",
            type: "submit",
            id: "sl-standing-step1-submit",
            value: "yes",
            disabled: !tournamentGroup.value
          }, " Select Group & Continue ", 8, _hoisted_19)
        ]);
      };
    }
  };
  var E = Object.defineProperty, M = Object.defineProperties;
  var x = Object.getOwnPropertyDescriptors;
  var V = Object.getOwnPropertySymbols;
  var I = Object.prototype.hasOwnProperty, N = Object.prototype.propertyIsEnumerable;
  var C = (e, t, s) => t in e ? E(e, t, { enumerable: true, configurable: true, writable: true, value: s }) : e[t] = s, f = (e, t) => {
    for (var s in t || (t = {}))
      I.call(t, s) && C(e, s, t[s]);
    if (V)
      for (var s of V(t))
        N.call(t, s) && C(e, s, t[s]);
    return e;
  }, m = (e, t) => M(e, x(t));
  const U = {
    props: {
      autoscroll: {
        type: Boolean,
        default: true
      }
    },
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
        const e = ((t = this.$refs.dropdownMenu) == null ? void 0 : t.children[this.typeAheadPointer]) || false;
        if (e) {
          const s = this.getDropdownViewport(), { top: n, bottom: l, height: i } = e.getBoundingClientRect();
          if (n < s.top)
            return this.$refs.dropdownMenu.scrollTop = e.offsetTop;
          if (l > s.bottom)
            return this.$refs.dropdownMenu.scrollTop = e.offsetTop - (s.height - i);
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
  }, q = {
    data() {
      return {
        typeAheadPointer: -1
      };
    },
    watch: {
      filteredOptions() {
        for (let e = 0; e < this.filteredOptions.length; e++)
          if (this.selectable(this.filteredOptions[e])) {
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
        for (let e = this.typeAheadPointer - 1; e >= 0; e--)
          if (this.selectable(this.filteredOptions[e])) {
            this.typeAheadPointer = e;
            break;
          }
      },
      typeAheadDown() {
        for (let e = this.typeAheadPointer + 1; e < this.filteredOptions.length; e++)
          if (this.selectable(this.filteredOptions[e])) {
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
  }, J = {
    props: {
      loading: {
        type: Boolean,
        default: false
      }
    },
    data() {
      return {
        mutableLoading: false
      };
    },
    watch: {
      search() {
        this.$emit("search", this.search, this.toggleLoading);
      },
      loading(e) {
        this.mutableLoading = e;
      }
    },
    methods: {
      toggleLoading(e = null) {
        return e == null ? this.mutableLoading = !this.mutableLoading : this.mutableLoading = e;
      }
    }
  }, S = (e, t) => {
    const s = e.__vccOpts || e;
    for (const [n, l] of t)
      s[n] = l;
    return s;
  }, H = {}, X = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "10",
    height: "10"
  }, Y = /* @__PURE__ */ vue.createElementVNode("path", { d: "M6.895455 5l2.842897-2.842898c.348864-.348863.348864-.914488 0-1.263636L9.106534.261648c-.348864-.348864-.914489-.348864-1.263636 0L5 3.104545 2.157102.261648c-.348863-.348864-.914488-.348864-1.263636 0L.261648.893466c-.348864.348864-.348864.914489 0 1.263636L3.104545 5 .261648 7.842898c-.348864.348863-.348864.914488 0 1.263636l.631818.631818c.348864.348864.914773.348864 1.263636 0L5 6.895455l2.842898 2.842897c.348863.348864.914772.348864 1.263636 0l.631818-.631818c.348864-.348864.348864-.914489 0-1.263636L6.895455 5z" }, null, -1), Q = [
    Y
  ];
  function G(e, t) {
    return vue.openBlock(), vue.createElementBlock("svg", X, Q);
  }
  const W = /* @__PURE__ */ S(H, [["render", G]]), Z = {}, ee = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "14",
    height: "10"
  }, te = /* @__PURE__ */ vue.createElementVNode("path", { d: "M9.211364 7.59931l4.48338-4.867229c.407008-.441854.407008-1.158247 0-1.60046l-.73712-.80023c-.407008-.441854-1.066904-.441854-1.474243 0L7 5.198617 2.51662.33139c-.407008-.441853-1.066904-.441853-1.474243 0l-.737121.80023c-.407008.441854-.407008 1.158248 0 1.600461l4.48338 4.867228L7 10l2.211364-2.40069z" }, null, -1), se = [
    te
  ];
  function ie(e, t) {
    return vue.openBlock(), vue.createElementBlock("svg", ee, se);
  }
  const oe = /* @__PURE__ */ S(Z, [["render", ie]]), T = {
    Deselect: W,
    OpenIndicator: oe
  }, ne = {
    mounted(e, { instance: t }) {
      if (t.appendToBody) {
        const {
          height: s,
          top: n,
          left: l,
          width: i
        } = t.$refs.toggle.getBoundingClientRect();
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
  let ae = 0;
  function re() {
    return ++ae;
  }
  const de = {
    components: f({}, T),
    directives: { appendToBody: ne },
    mixins: [U, q, J],
    compatConfig: {
      MODE: 3
    },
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
        default: false
      },
      clearable: {
        type: Boolean,
        default: true
      },
      deselectFromDropdown: {
        type: Boolean,
        default: false
      },
      searchable: {
        type: Boolean,
        default: true
      },
      multiple: {
        type: Boolean,
        default: false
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
        default: true
      },
      closeOnSelect: {
        type: Boolean,
        default: true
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
        default: (e) => true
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
          if (typeof e != "object")
            return e;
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
        default: false
      },
      tabindex: {
        type: Number,
        default: null
      },
      pushTags: {
        type: Boolean,
        default: false
      },
      filterable: {
        type: Boolean,
        default: true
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
        default: false,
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
        default: false
      },
      inputId: {
        type: String
      },
      dir: {
        type: String,
        default: "auto"
      },
      selectOnTab: {
        type: Boolean,
        default: false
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
        default: false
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
          return e ? false : t && !s;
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
        open: false,
        isComposing: false,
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
            }, this.dropdownOpen && this.filteredOptions[this.typeAheadPointer] ? {
              "aria-activedescendant": `vs${this.uid}__option-${this.typeAheadPointer}`
            } : {}),
            events: {
              compositionstart: () => this.isComposing = true,
              compositionend: () => this.isComposing = false,
              keydown: this.onSearchKeyDown,
              blur: this.onSearchBlur,
              focus: this.onSearchFocus,
              input: (t) => this.search = t.target.value
            }
          },
          spinner: {
            loading: this.mutableLoading
          },
          noOptions: {
            search: this.search,
            loading: this.mutableLoading,
            searching: this.searching
          },
          openIndicator: {
            attributes: {
              ref: "openIndicator",
              role: "presentation",
              class: "vs__open-indicator"
            }
          },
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
        if (!this.filterable && !this.taggable)
          return e;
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
        immediate: true,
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
        const s = [
          ...this.deselectButtons || [],
          this.$refs.clearButton
        ];
        if (this.searchEl === void 0 || s.filter(Boolean).some((n) => n.contains(e.target) || n === e.target)) {
          e.preventDefault();
          return;
        }
        this.open && t ? this.searchEl.blur() : this.disabled || (this.open = true, this.searchEl.focus());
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
        this.open = false, this.$emit("search:blur");
      },
      maybeDeleteValue() {
        if (!this.searchEl.value.length && this.selectedValue && this.selectedValue.length && this.clearable) {
          let e = null;
          this.multiple && (e = [
            ...this.selectedValue.slice(0, this.selectedValue.length - 1)
          ]), this.updateValue(e);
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
        if (this.mousedown && !this.searching)
          this.mousedown = false;
        else {
          const { clearSearchOnSelect: e, multiple: t } = this;
          this.clearSearchOnBlur({ clearSearchOnSelect: e, multiple: t }) && (this.search = ""), this.closeSearchOptions();
          return;
        }
        if (this.search.length === 0 && this.options.length === 0) {
          this.closeSearchOptions();
          return;
        }
      },
      onSearchFocus() {
        this.open = true, this.$emit("search:focus");
      },
      onMousedown() {
        this.mousedown = true;
      },
      onMouseUp() {
        this.mousedown = false;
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
        if (typeof n[e.keyCode] == "function")
          return n[e.keyCode](e);
      }
    }
  }, he = ["dir"], ce = ["id", "aria-expanded", "aria-owns"], ue = {
    ref: "selectedOptions",
    class: "vs__selected-options"
  }, pe = ["disabled", "title", "aria-label", "onClick"], fe = {
    ref: "actions",
    class: "vs__actions"
  }, ge = ["disabled"], ye = { class: "vs__spinner" }, me = ["id"], be = ["id", "aria-selected", "onMouseover", "onClick"], _e = {
    key: 0,
    class: "vs__no-options"
  }, Oe = /* @__PURE__ */ vue.createTextVNode(" Sorry, no matching options. "), we = ["id"];
  function ve(e, t, s, n, l, i) {
    const y = vue.resolveDirective("append-to-body");
    return vue.openBlock(), vue.createElementBlock("div", {
      dir: s.dir,
      class: vue.normalizeClass(["v-select", i.stateClasses])
    }, [
      vue.renderSlot(e.$slots, "header", vue.normalizeProps(vue.guardReactiveProps(i.scope.header))),
      vue.createElementVNode("div", {
        id: `vs${s.uid}__combobox`,
        ref: "toggle",
        class: "vs__dropdown-toggle",
        role: "combobox",
        "aria-expanded": i.dropdownOpen.toString(),
        "aria-owns": `vs${s.uid}__listbox`,
        "aria-label": "Search for option",
        onMousedown: t[1] || (t[1] = (o) => i.toggleDropdown(o))
      }, [
        vue.createElementVNode("div", ue, [
          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(i.selectedValue, (o, p) => vue.renderSlot(e.$slots, "selected-option-container", {
            option: i.normalizeOptionForSlot(o),
            deselect: i.deselect,
            multiple: s.multiple,
            disabled: s.disabled
          }, () => [
            (vue.openBlock(), vue.createElementBlock("span", {
              key: s.getOptionKey(o),
              class: "vs__selected"
            }, [
              vue.renderSlot(e.$slots, "selected-option", vue.normalizeProps(vue.guardReactiveProps(i.normalizeOptionForSlot(o))), () => [
                vue.createTextVNode(vue.toDisplayString(s.getOptionLabel(o)), 1)
              ]),
              s.multiple ? (vue.openBlock(), vue.createElementBlock("button", {
                key: 0,
                ref_for: true,
                ref: (g) => l.deselectButtons[p] = g,
                disabled: s.disabled,
                type: "button",
                class: "vs__deselect",
                title: `Deselect ${s.getOptionLabel(o)}`,
                "aria-label": `Deselect ${s.getOptionLabel(o)}`,
                onClick: (g) => i.deselect(o)
              }, [
                (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(i.childComponents.Deselect)))
              ], 8, pe)) : vue.createCommentVNode("", true)
            ]))
          ])), 256)),
          vue.renderSlot(e.$slots, "search", vue.normalizeProps(vue.guardReactiveProps(i.scope.search)), () => [
            vue.createElementVNode("input", vue.mergeProps({ class: "vs__search" }, i.scope.search.attributes, vue.toHandlers(i.scope.search.events)), null, 16)
          ])
        ], 512),
        vue.createElementVNode("div", fe, [
          vue.withDirectives(vue.createElementVNode("button", {
            ref: "clearButton",
            disabled: s.disabled,
            type: "button",
            class: "vs__clear",
            title: "Clear Selected",
            "aria-label": "Clear Selected",
            onClick: t[0] || (t[0] = (...o) => i.clearSelection && i.clearSelection(...o))
          }, [
            (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(i.childComponents.Deselect)))
          ], 8, ge), [
            [vue.vShow, i.showClearButton]
          ]),
          vue.renderSlot(e.$slots, "open-indicator", vue.normalizeProps(vue.guardReactiveProps(i.scope.openIndicator)), () => [
            s.noDrop ? vue.createCommentVNode("", true) : (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(i.childComponents.OpenIndicator), vue.normalizeProps(vue.mergeProps({ key: 0 }, i.scope.openIndicator.attributes)), null, 16))
          ]),
          vue.renderSlot(e.$slots, "spinner", vue.normalizeProps(vue.guardReactiveProps(i.scope.spinner)), () => [
            vue.withDirectives(vue.createElementVNode("div", ye, "Loading...", 512), [
              [vue.vShow, e.mutableLoading]
            ])
          ])
        ], 512)
      ], 40, ce),
      vue.createVNode(vue.Transition, { name: s.transition }, {
        default: vue.withCtx(() => [
          i.dropdownOpen ? vue.withDirectives((vue.openBlock(), vue.createElementBlock("ul", {
            id: `vs${s.uid}__listbox`,
            ref: "dropdownMenu",
            key: `vs${s.uid}__listbox`,
            class: "vs__dropdown-menu",
            role: "listbox",
            tabindex: "-1",
            onMousedown: t[2] || (t[2] = vue.withModifiers((...o) => i.onMousedown && i.onMousedown(...o), ["prevent"])),
            onMouseup: t[3] || (t[3] = (...o) => i.onMouseUp && i.onMouseUp(...o))
          }, [
            vue.renderSlot(e.$slots, "list-header", vue.normalizeProps(vue.guardReactiveProps(i.scope.listHeader))),
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(i.filteredOptions, (o, p) => (vue.openBlock(), vue.createElementBlock("li", {
              id: `vs${s.uid}__option-${p}`,
              key: s.getOptionKey(o),
              role: "option",
              class: vue.normalizeClass(["vs__dropdown-option", {
                "vs__dropdown-option--deselect": i.isOptionDeselectable(o) && p === e.typeAheadPointer,
                "vs__dropdown-option--selected": i.isOptionSelected(o),
                "vs__dropdown-option--highlight": p === e.typeAheadPointer,
                "vs__dropdown-option--disabled": !s.selectable(o)
              }]),
              "aria-selected": p === e.typeAheadPointer ? true : null,
              onMouseover: (g) => s.selectable(o) ? e.typeAheadPointer = p : null,
              onClick: vue.withModifiers((g) => s.selectable(o) ? i.select(o) : null, ["prevent", "stop"])
            }, [
              vue.renderSlot(e.$slots, "option", vue.normalizeProps(vue.guardReactiveProps(i.normalizeOptionForSlot(o))), () => [
                vue.createTextVNode(vue.toDisplayString(s.getOptionLabel(o)), 1)
              ])
            ], 42, be))), 128)),
            i.filteredOptions.length === 0 ? (vue.openBlock(), vue.createElementBlock("li", _e, [
              vue.renderSlot(e.$slots, "no-options", vue.normalizeProps(vue.guardReactiveProps(i.scope.noOptions)), () => [
                Oe
              ])
            ])) : vue.createCommentVNode("", true),
            vue.renderSlot(e.$slots, "list-footer", vue.normalizeProps(vue.guardReactiveProps(i.scope.listFooter)))
          ], 40, me)), [
            [y]
          ]) : (vue.openBlock(), vue.createElementBlock("ul", {
            key: 1,
            id: `vs${s.uid}__listbox`,
            role: "listbox",
            style: { display: "none", visibility: "hidden" }
          }, null, 8, we))
        ]),
        _: 3
      }, 8, ["name"]),
      vue.renderSlot(e.$slots, "footer", vue.normalizeProps(vue.guardReactiveProps(i.scope.footer)))
    ], 10, he);
  }
  const Ce = /* @__PURE__ */ S(de, [["render", ve]]);
  Ce.props.components.default = () => ({
    Deselect: {
      render: () => vue.h("span", "❌")
    },
    OpenIndicator: {
      render: () => vue.h("span", "⬇️")
    }
  });
  const app = vue.createApp(_sfc_main);
  app.component("vSelect", Ce);
  window.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("sl-app-standing-setup")) {
      app.mount("#sl-app-standing-setup");
    }
  });
}));
})();
