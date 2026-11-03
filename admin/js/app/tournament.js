(function(){(function(global2, factory) {
  typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global2 = typeof globalThis !== "undefined" ? globalThis : global2 || self, factory(global2.Vue));
})(this, (function(vue) {
  "use strict";
  var __vite_style__ = document.createElement("style");
  __vite_style__.textContent = '.mx-icon-left:before,.mx-icon-right:before,.mx-icon-double-left:before,.mx-icon-double-right:before,.mx-icon-double-left:after,.mx-icon-double-right:after{content:"";position:relative;top:-1px;display:inline-block;width:10px;height:10px;vertical-align:middle;border-style:solid;border-color:currentColor;border-width:2px 0 0 2px;border-radius:1px;box-sizing:border-box;transform-origin:center;transform:rotate(-45deg) scale(.7)}.mx-icon-double-left:after{left:-4px}.mx-icon-double-right:before{left:4px}.mx-icon-right:before,.mx-icon-double-right:before,.mx-icon-double-right:after{transform:rotate(135deg) scale(.7)}.mx-btn{box-sizing:border-box;line-height:1;font-size:14px;font-weight:500;padding:7px 15px;margin:0;cursor:pointer;background-color:transparent;outline:none;border:1px solid rgba(0,0,0,.1);border-radius:4px;color:#73879c;white-space:nowrap}.mx-btn:hover{border-color:#1284e7;color:#1284e7}.mx-btn-text{border:0;padding:0 4px;text-align:left;line-height:inherit}.mx-scrollbar{height:100%}.mx-scrollbar:hover .mx-scrollbar-track{opacity:1}.mx-scrollbar-wrap{height:100%;overflow-x:hidden;overflow-y:auto}.mx-scrollbar-track{position:absolute;top:2px;right:2px;bottom:2px;width:6px;z-index:1;border-radius:4px;opacity:0;transition:opacity .24s ease-out}.mx-scrollbar-track .mx-scrollbar-thumb{position:absolute;width:100%;height:0;cursor:pointer;border-radius:inherit;background-color:#9093994d;transition:background-color .3s}.mx-zoom-in-down-enter-active,.mx-zoom-in-down-leave-active{opacity:1;transform:scaleY(1);transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1);transform-origin:center top}.mx-zoom-in-down-enter,.mx-zoom-in-down-enter-from,.mx-zoom-in-down-leave-to{opacity:0;transform:scaleY(0)}.mx-datepicker{position:relative;display:inline-block;width:210px}.mx-datepicker svg{width:1em;height:1em;vertical-align:-.15em;fill:currentColor;overflow:hidden}.mx-datepicker-range{width:320px}.mx-datepicker-inline{width:auto}.mx-input-wrapper{position:relative}.mx-input-wrapper .mx-icon-clear{display:none}.mx-input-wrapper:hover .mx-icon-clear{display:block}.mx-input-wrapper:hover .mx-icon-clear+.mx-icon-calendar{display:none}.mx-input{display:inline-block;box-sizing:border-box;width:100%;height:34px;padding:6px 30px 6px 10px;font-size:14px;line-height:1.4;color:#555;background-color:#fff;border:1px solid #ccc;border-radius:4px;box-shadow:inset 0 1px 1px #00000013}.mx-input:hover,.mx-input:focus{border-color:#409aff}.mx-input:disabled,.mx-input.disabled{color:#ccc;background-color:#f3f3f3;border-color:#ccc;cursor:not-allowed}.mx-input:focus{outline:none}.mx-input::-ms-clear{display:none}.mx-icon-calendar,.mx-icon-clear{position:absolute;top:50%;right:8px;transform:translateY(-50%);font-size:16px;line-height:1;color:#00000080;vertical-align:middle}.mx-icon-clear{cursor:pointer}.mx-icon-clear:hover{color:#000c}.mx-datepicker-main{font:14px/1.5 Helvetica Neue,Helvetica,Arial,Microsoft Yahei,sans-serif;color:#73879c;background-color:#fff;border:1px solid #e8e8e8}.mx-datepicker-popup{position:absolute;margin-top:1px;margin-bottom:1px;box-shadow:0 6px 12px #0000002d;z-index:2001}.mx-datepicker-sidebar{float:left;box-sizing:border-box;width:100px;padding:6px;overflow:auto}.mx-datepicker-sidebar+.mx-datepicker-content{margin-left:100px;border-left:1px solid #e8e8e8}.mx-datepicker-body{position:relative;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}.mx-btn-shortcut{display:block;padding:0 6px;line-height:24px}.mx-datepicker-header{padding:6px 8px;border-bottom:1px solid #e8e8e8}.mx-datepicker-footer{padding:6px 8px;text-align:right;border-top:1px solid #e8e8e8}.mx-calendar-range,.mx-time-range{display:flex}@media(max-width:750px){.mx-calendar-range,.mx-time-range{flex-direction:column}}.mx-calendar{box-sizing:border-box;width:248px;padding:6px 12px}.mx-calendar+.mx-calendar{border-left:1px solid #e8e8e8}.mx-calendar-header,.mx-time-header{box-sizing:border-box;height:34px;line-height:34px;text-align:center;overflow:hidden}.mx-btn-icon-left,.mx-btn-icon-double-left{float:left}.mx-btn-icon-right,.mx-btn-icon-double-right{float:right}.mx-calendar-header-label{font-size:14px}.mx-calendar-decade-separator{margin:0 2px}.mx-calendar-decade-separator:after{content:"~"}.mx-calendar-content{position:relative;height:224px;box-sizing:border-box}.mx-calendar-content .cell{cursor:pointer}.mx-calendar-content .cell:hover{color:#73879c;background-color:#f3f9fe}.mx-calendar-content .cell.active{color:#fff;background-color:#1284e7}.mx-calendar-content .cell.in-range,.mx-calendar-content .cell.hover-in-range{color:#73879c;background-color:#dbedfb}.mx-calendar-content .cell.disabled{cursor:not-allowed;color:#ccc;background-color:#f3f3f3}.mx-calendar-week-mode .mx-date-row{cursor:pointer}.mx-calendar-week-mode .mx-date-row:hover{background-color:#f3f9fe}.mx-calendar-week-mode .mx-date-row.mx-active-week{background-color:#dbedfb}.mx-calendar-week-mode .mx-date-row .cell:hover,.mx-calendar-week-mode .mx-date-row .cell.active{color:inherit;background-color:transparent}.mx-week-number{opacity:.5}.mx-table{table-layout:fixed;border-collapse:separate;border-spacing:0;width:100%;height:100%;box-sizing:border-box;text-align:center}.mx-table th{padding:0;font-weight:500;vertical-align:middle}.mx-table td{padding:0;vertical-align:middle}.mx-table-date td,.mx-table-date th{height:32px;font-size:12px}.mx-table-date .today{color:#2a90e9}.mx-table-date .cell.not-current-month{color:#ccc;background:none}.mx-time{flex:1;width:224px;background:#fff}.mx-time+.mx-time{border-left:1px solid #e8e8e8}.mx-date-time{position:relative;width:248px;height:270px}.mx-date-time .mx-time{position:absolute;top:0;left:0;width:100%;height:100%}.mx-date-time-range{position:relative;width:496px;height:270px}.mx-date-time-range .mx-time-range{position:absolute;top:0;left:0;width:100%;height:100%}.mx-time-header{border-bottom:1px solid #e8e8e8}.mx-time-content{height:224px;box-sizing:border-box;overflow:hidden}.mx-time-columns{display:flex;width:100%;height:100%;overflow:hidden}.mx-time-column{flex:1;position:relative;border-left:1px solid #e8e8e8;text-align:center}.mx-time-column:first-child{border-left:0}.mx-time-column .mx-time-list{margin:0;padding:0;list-style:none}.mx-time-column .mx-time-list:after{content:"";display:block;height:192px}.mx-time-column .mx-time-item{cursor:pointer;font-size:12px;height:32px;line-height:32px}.mx-time-column .mx-time-item:hover{color:#73879c;background-color:#f3f9fe}.mx-time-column .mx-time-item.active{color:#1284e7;background-color:transparent;font-weight:700}.mx-time-column .mx-time-item.disabled{cursor:not-allowed;color:#ccc;background-color:#f3f3f3}.mx-time-option{cursor:pointer;padding:8px 10px;font-size:14px;line-height:20px}.mx-time-option:hover{color:#73879c;background-color:#f3f9fe}.mx-time-option.active{color:#1284e7;background-color:transparent;font-weight:700}.mx-time-option.disabled{cursor:not-allowed;color:#ccc;background-color:#f3f3f3}.toggle-container{display:inline-block}.toggle-container:focus{box-shadow:0 0 0 var(--toggle-ring-width,3px) var(--toggle-ring-color,rgba(16,185,129,.188));outline:none}.toggle{align-items:center;border:var(--toggle-border,.125rem) solid;border-radius:999px;box-sizing:content-box;cursor:pointer;display:flex;font-size:var(--toggle-font-size,.75rem);height:var(--toggle-height,1.25rem);line-height:1;position:relative;transition:all .3s;width:var(--toggle-width,3rem)}.toggle-on{background:var(--toggle-bg-on,#10b981);border-color:var(--toggle-border-on,#10b981);color:var(--toggle-text-on,#fff);justify-content:flex-start}.toggle-off{background:var(--toggle-bg-off,#e5e7eb);border-color:var(--toggle-border-off,#e5e7eb);color:var(--toggle-text-off,#374151);justify-content:flex-end}.toggle-on-disabled{background:var(--toggle-bg-on-disabled,#d1d5db);border-color:var(--toggle-border-on-disabled,#d1d5db);color:var(--toggle-text-on-disabled,#9ca3af);cursor:not-allowed;justify-content:flex-start}.toggle-off-disabled{background:var(--toggle-bg-off-disabled,#e5e7eb);border-color:var(--toggle-border-off-disabled,#e5e7eb);color:var(--toggle-text-off-disabled,#9ca3af);cursor:not-allowed;justify-content:flex-end}.toggle-handle{background:var(--toggle-handle-enabled,#fff);border-radius:50%;display:inline-block;height:var(--toggle-height,1.25rem);position:absolute;top:0;transition-duration:var(--toggle-duration,.15s);transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);width:var(--toggle-height,1.25rem)}.toggle-handle-on{left:100%;transform:translate(-100%)}.toggle-handle-off{left:0}.toggle-handle-on-disabled{background:var(--toggle-handle-disabled,#f3f4f6);left:100%;transform:translate(-100%)}.toggle-handle-off-disabled{background:var(--toggle-handle-disabled,#f3f4f6);left:0}.toggle-label{box-sizing:border-box;text-align:center;-webkit-user-select:none;-moz-user-select:none;user-select:none;white-space:nowrap;width:calc(var(--toggle-width, 3.25rem) - var(--toggle-height, 1.25rem))}:root{--vs-colors--lightest: rgba(60, 60, 60, .26);--vs-colors--light: rgba(60, 60, 60, .5);--vs-colors--dark: #333;--vs-colors--darkest: rgba(0, 0, 0, .15);--vs-search-input-color: inherit;--vs-search-input-placeholder-color: inherit;--vs-font-size: 1rem;--vs-line-height: 1.4;--vs-state-disabled-bg: rgb(248, 248, 248);--vs-state-disabled-color: var(--vs-colors--light);--vs-state-disabled-controls-color: var(--vs-colors--light);--vs-state-disabled-cursor: not-allowed;--vs-border-color: var(--vs-colors--lightest);--vs-border-width: 1px;--vs-border-style: solid;--vs-border-radius: 4px;--vs-actions-padding: 4px 6px 0 3px;--vs-controls-color: var(--vs-colors--light);--vs-controls-size: 1;--vs-controls--deselect-text-shadow: 0 1px 0 #fff;--vs-selected-bg: #f0f0f0;--vs-selected-color: var(--vs-colors--dark);--vs-selected-border-color: var(--vs-border-color);--vs-selected-border-style: var(--vs-border-style);--vs-selected-border-width: var(--vs-border-width);--vs-dropdown-bg: #fff;--vs-dropdown-color: inherit;--vs-dropdown-z-index: 1000;--vs-dropdown-min-width: 160px;--vs-dropdown-max-height: 350px;--vs-dropdown-box-shadow: 0px 3px 6px 0px var(--vs-colors--darkest);--vs-dropdown-option-bg: #000;--vs-dropdown-option-color: var(--vs-dropdown-color);--vs-dropdown-option-padding: 3px 20px;--vs-dropdown-option--active-bg: #5897fb;--vs-dropdown-option--active-color: #fff;--vs-dropdown-option--deselect-bg: #fb5858;--vs-dropdown-option--deselect-color: #fff;--vs-transition-timing-function: cubic-bezier(1, -.115, .975, .855);--vs-transition-duration: .15s}.v-select{position:relative;font-family:inherit}.v-select,.v-select *{box-sizing:border-box}:root{--vs-transition-timing-function: cubic-bezier(1, .5, .8, 1);--vs-transition-duration: .15s}@-webkit-keyframes vSelectSpinner{0%{transform:rotate(0)}to{transform:rotate(360deg)}}@keyframes vSelectSpinner{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.vs__fade-enter-active,.vs__fade-leave-active{pointer-events:none;transition:opacity var(--vs-transition-duration) var(--vs-transition-timing-function)}.vs__fade-enter,.vs__fade-leave-to{opacity:0}:root{--vs-disabled-bg: var(--vs-state-disabled-bg);--vs-disabled-color: var(--vs-state-disabled-color);--vs-disabled-cursor: var(--vs-state-disabled-cursor)}.vs--disabled .vs__dropdown-toggle,.vs--disabled .vs__clear,.vs--disabled .vs__search,.vs--disabled .vs__selected,.vs--disabled .vs__open-indicator{cursor:var(--vs-disabled-cursor);background-color:var(--vs-disabled-bg)}.v-select[dir=rtl] .vs__actions{padding:0 3px 0 6px}.v-select[dir=rtl] .vs__clear{margin-left:6px;margin-right:0}.v-select[dir=rtl] .vs__deselect{margin-left:0;margin-right:2px}.v-select[dir=rtl] .vs__dropdown-menu{text-align:right}.vs__dropdown-toggle{-webkit-appearance:none;-moz-appearance:none;appearance:none;display:flex;padding:0 0 4px;background:none;border:var(--vs-border-width) var(--vs-border-style) var(--vs-border-color);border-radius:var(--vs-border-radius);white-space:normal}.vs__selected-options{display:flex;flex-basis:100%;flex-grow:1;flex-wrap:wrap;padding:0 2px;position:relative}.vs__actions{display:flex;align-items:center;padding:var(--vs-actions-padding)}.vs--searchable .vs__dropdown-toggle{cursor:text}.vs--unsearchable .vs__dropdown-toggle{cursor:pointer}.vs--open .vs__dropdown-toggle{border-bottom-color:transparent;border-bottom-left-radius:0;border-bottom-right-radius:0}.vs__open-indicator{fill:var(--vs-controls-color);transform:scale(var(--vs-controls-size));transition:transform var(--vs-transition-duration) var(--vs-transition-timing-function);transition-timing-function:var(--vs-transition-timing-function)}.vs--open .vs__open-indicator{transform:rotate(180deg) scale(var(--vs-controls-size))}.vs--loading .vs__open-indicator{opacity:0}.vs__clear{fill:var(--vs-controls-color);padding:0;border:0;background-color:transparent;cursor:pointer;margin-right:8px}.vs__dropdown-menu{display:block;box-sizing:border-box;position:absolute;top:calc(100% - var(--vs-border-width));left:0;z-index:var(--vs-dropdown-z-index);padding:5px 0;margin:0;width:100%;max-height:var(--vs-dropdown-max-height);min-width:var(--vs-dropdown-min-width);overflow-y:auto;box-shadow:var(--vs-dropdown-box-shadow);border:var(--vs-border-width) var(--vs-border-style) var(--vs-border-color);border-top-style:none;border-radius:0 0 var(--vs-border-radius) var(--vs-border-radius);text-align:left;list-style:none;background:var(--vs-dropdown-bg);color:var(--vs-dropdown-color)}.vs__no-options{text-align:center}.vs__dropdown-option{line-height:1.42857143;display:block;padding:var(--vs-dropdown-option-padding);clear:both;color:var(--vs-dropdown-option-color);white-space:nowrap;cursor:pointer}.vs__dropdown-option--highlight{background:var(--vs-dropdown-option--active-bg);color:var(--vs-dropdown-option--active-color)}.vs__dropdown-option--deselect{background:var(--vs-dropdown-option--deselect-bg);color:var(--vs-dropdown-option--deselect-color)}.vs__dropdown-option--disabled{background:var(--vs-state-disabled-bg);color:var(--vs-state-disabled-color);cursor:var(--vs-state-disabled-cursor)}.vs__selected{display:flex;align-items:center;background-color:var(--vs-selected-bg);border:var(--vs-selected-border-width) var(--vs-selected-border-style) var(--vs-selected-border-color);border-radius:var(--vs-border-radius);color:var(--vs-selected-color);line-height:var(--vs-line-height);margin:4px 2px 0;padding:0 .25em;z-index:0}.vs__deselect{display:inline-flex;-webkit-appearance:none;-moz-appearance:none;appearance:none;margin-left:4px;padding:0;border:0;cursor:pointer;background:none;fill:var(--vs-controls-color);text-shadow:var(--vs-controls--deselect-text-shadow)}.vs--single .vs__selected{background-color:transparent;border-color:transparent}.vs--single.vs--open .vs__selected,.vs--single.vs--loading .vs__selected{position:absolute;opacity:.4}.vs--single.vs--searching .vs__selected{display:none}.vs__search::-webkit-search-cancel-button{display:none}.vs__search::-webkit-search-decoration,.vs__search::-webkit-search-results-button,.vs__search::-webkit-search-results-decoration,.vs__search::-ms-clear{display:none}.vs__search,.vs__search:focus{color:var(--vs-search-input-color);-webkit-appearance:none;-moz-appearance:none;appearance:none;line-height:var(--vs-line-height);font-size:var(--vs-font-size);border:1px solid transparent;border-left:none;outline:none;margin:4px 0 0;padding:0 7px;background:none;box-shadow:none;width:0;max-width:100%;flex-grow:1;z-index:1}.vs__search::-moz-placeholder{color:var(--vs-search-input-placeholder-color)}.vs__search::placeholder{color:var(--vs-search-input-placeholder-color)}.vs--unsearchable .vs__search{opacity:1}.vs--unsearchable:not(.vs--disabled) .vs__search{cursor:pointer}.vs--single.vs--searching:not(.vs--open):not(.vs--loading) .vs__search{opacity:.2}.vs__spinner{align-self:center;opacity:0;font-size:5px;text-indent:-9999em;overflow:hidden;border-top:.9em solid rgba(100,100,100,.1);border-right:.9em solid rgba(100,100,100,.1);border-bottom:.9em solid rgba(100,100,100,.1);border-left:.9em solid rgba(60,60,60,.45);transform:translateZ(0) scale(var(--vs-controls--spinner-size, var(--vs-controls-size)));-webkit-animation:vSelectSpinner 1.1s infinite linear;animation:vSelectSpinner 1.1s infinite linear;transition:opacity .1s}.vs__spinner,.vs__spinner:after{border-radius:50%;width:5em;height:5em;transform:scale(var(--vs-controls--spinner-size, var(--vs-controls-size)))}.vs--loading .vs__spinner{opacity:1}.vfm--fixed{position:fixed}.vfm--absolute{position:absolute}.vfm--inset{inset:0}.vfm--overlay{z-index:-1;background-color:#00000080}.vfm--prevent-none{pointer-events:none}.vfm--prevent-auto{pointer-events:auto}.vfm--outline-none:focus{outline:none}@keyframes fade-in{0%{opacity:0}to{opacity:1}}@keyframes fade-out{0%{opacity:1}to{opacity:0}}.vfm-fade-enter-active{animation:fade-in .3s ease}.vfm-fade-leave-active{animation:fade-out .3s ease}.vfm-bounce-back{transition-property:transform;transition-duration:.3s}.vfm-slide-up-enter-active,.vfm-slide-up-leave-active,.vfm-slide-down-enter-active,.vfm-slide-down-leave-active{transition:transform .3s ease}.vfm-slide-down-enter-from,.vfm-slide-down-leave-to{transform:translateY(100vh)!important}.vfm-slide-up-enter-from,.vfm-slide-up-leave-to{transform:translateY(-100vh)!important}.vfm-slide-right-enter-active,.vfm-slide-right-leave-active,.vfm-slide-left-enter-active,.vfm-slide-left-leave-active{transition:transform .3s ease}.vfm-slide-right-enter-from,.vfm-slide-right-leave-to{transform:translate(100vw)!important}.vfm-slide-left-enter-from,.vfm-slide-left-leave-to{transform:translate(-100vw)!important}.vfm-swipe-banner-back,.vfm-swipe-banner-forward{position:fixed;top:0;bottom:0;width:27px;z-index:10}.vfm-swipe-banner-back{left:0}.vfm-swipe-banner-forward{right:0}\n/*$vite$:1*/';
  document.head.appendChild(__vite_style__);
  let activePinia;
  const setActivePinia = (pinia2) => activePinia = pinia2;
  const piniaSymbol = (
    /* istanbul ignore next */
    /* @__PURE__ */ Symbol()
  );
  function isPlainObject$1(o) {
    return o && typeof o === "object" && Object.prototype.toString.call(o) === "[object Object]" && typeof o.toJSON !== "function";
  }
  var MutationType;
  (function(MutationType2) {
    MutationType2["direct"] = "direct";
    MutationType2["patchObject"] = "patch object";
    MutationType2["patchFunction"] = "patch function";
  })(MutationType || (MutationType = {}));
  function createPinia() {
    const scope = vue.effectScope(true);
    const state = scope.run(() => vue.ref({}));
    let _p = [];
    let toBeInstalled = [];
    const pinia2 = vue.markRaw({
      install(app2) {
        setActivePinia(pinia2);
        pinia2._a = app2;
        app2.provide(piniaSymbol, pinia2);
        app2.config.globalProperties.$pinia = pinia2;
        toBeInstalled.forEach((plugin) => _p.push(plugin));
        toBeInstalled = [];
      },
      use(plugin) {
        if (!this._a) {
          toBeInstalled.push(plugin);
        } else {
          _p.push(plugin);
        }
        return this;
      },
      _p,
      // it's actually undefined here
      // @ts-expect-error
      _a: null,
      _e: scope,
      _s: /* @__PURE__ */ new Map(),
      state
    });
    return pinia2;
  }
  const noop$1 = () => {
  };
  function addSubscription(subscriptions, callback, detached, onCleanup = noop$1) {
    subscriptions.add(callback);
    const removeSubscription = () => {
      const isDel = subscriptions.delete(callback);
      isDel && onCleanup();
    };
    if (!detached && vue.getCurrentScope()) {
      vue.onScopeDispose(removeSubscription);
    }
    return removeSubscription;
  }
  function triggerSubscriptions(subscriptions, ...args) {
    subscriptions.forEach((callback) => {
      callback(...args);
    });
  }
  const fallbackRunWithContext = (fn) => fn();
  const ACTION_MARKER = /* @__PURE__ */ Symbol();
  const ACTION_NAME = /* @__PURE__ */ Symbol();
  function mergeReactiveObjects(target, patchToApply) {
    if (target instanceof Map && patchToApply instanceof Map) {
      patchToApply.forEach((value, key) => target.set(key, value));
    } else if (target instanceof Set && patchToApply instanceof Set) {
      patchToApply.forEach(target.add, target);
    }
    for (const key in patchToApply) {
      if (!patchToApply.hasOwnProperty(key))
        continue;
      const subPatch = patchToApply[key];
      const targetValue = target[key];
      if (isPlainObject$1(targetValue) && isPlainObject$1(subPatch) && target.hasOwnProperty(key) && !vue.isRef(subPatch) && !vue.isReactive(subPatch)) {
        target[key] = mergeReactiveObjects(targetValue, subPatch);
      } else {
        target[key] = subPatch;
      }
    }
    return target;
  }
  const skipHydrateSymbol = (
    /* istanbul ignore next */
    /* @__PURE__ */ Symbol()
  );
  function shouldHydrate(obj) {
    return !isPlainObject$1(obj) || !Object.prototype.hasOwnProperty.call(obj, skipHydrateSymbol);
  }
  const { assign } = Object;
  function isComputed(o) {
    return !!(vue.isRef(o) && o.effect);
  }
  function createOptionsStore(id, options, pinia2, hot) {
    const { state, actions, getters } = options;
    const initialState = pinia2.state.value[id];
    let store;
    function setup() {
      if (!initialState && true) {
        pinia2.state.value[id] = state ? state() : {};
      }
      const localState = vue.toRefs(pinia2.state.value[id]);
      return assign(localState, actions, Object.keys(getters || {}).reduce((computedGetters, name) => {
        computedGetters[name] = vue.markRaw(vue.computed(() => {
          setActivePinia(pinia2);
          const store2 = pinia2._s.get(id);
          return getters[name].call(store2, store2);
        }));
        return computedGetters;
      }, {}));
    }
    store = createSetupStore(id, setup, options, pinia2, hot, true);
    return store;
  }
  function createSetupStore($id, setup, options = {}, pinia2, hot, isOptionsStore) {
    let scope;
    const optionsForPlugin = assign({ actions: {} }, options);
    const $subscribeOptions = { deep: true };
    let isListening;
    let isSyncListening;
    let subscriptions = /* @__PURE__ */ new Set();
    let actionSubscriptions = /* @__PURE__ */ new Set();
    let debuggerEvents;
    const initialState = pinia2.state.value[$id];
    if (!isOptionsStore && !initialState && true) {
      pinia2.state.value[$id] = {};
    }
    vue.ref({});
    let activeListener;
    function $patch(partialStateOrMutator) {
      let subscriptionMutation;
      isListening = isSyncListening = false;
      if (typeof partialStateOrMutator === "function") {
        partialStateOrMutator(pinia2.state.value[$id]);
        subscriptionMutation = {
          type: MutationType.patchFunction,
          storeId: $id,
          events: debuggerEvents
        };
      } else {
        mergeReactiveObjects(pinia2.state.value[$id], partialStateOrMutator);
        subscriptionMutation = {
          type: MutationType.patchObject,
          payload: partialStateOrMutator,
          storeId: $id,
          events: debuggerEvents
        };
      }
      const myListenerId = activeListener = /* @__PURE__ */ Symbol();
      vue.nextTick().then(() => {
        if (activeListener === myListenerId) {
          isListening = true;
        }
      });
      isSyncListening = true;
      triggerSubscriptions(subscriptions, subscriptionMutation, pinia2.state.value[$id]);
    }
    const $reset = isOptionsStore ? function $reset2() {
      const { state } = options;
      const newState = state ? state() : {};
      this.$patch(($state) => {
        assign($state, newState);
      });
    } : (
      /* istanbul ignore next */
      noop$1
    );
    function $dispose() {
      scope.stop();
      subscriptions.clear();
      actionSubscriptions.clear();
      pinia2._s.delete($id);
    }
    const action = (fn, name = "") => {
      if (ACTION_MARKER in fn) {
        fn[ACTION_NAME] = name;
        return fn;
      }
      const wrappedAction = function() {
        setActivePinia(pinia2);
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
        if (ret instanceof Promise) {
          return ret.then((value) => {
            triggerSubscriptions(afterCallbackSet, value);
            return value;
          }).catch((error) => {
            triggerSubscriptions(onErrorCallbackSet, error);
            return Promise.reject(error);
          });
        }
        triggerSubscriptions(afterCallbackSet, ret);
        return ret;
      };
      wrappedAction[ACTION_MARKER] = true;
      wrappedAction[ACTION_NAME] = name;
      return wrappedAction;
    };
    const partialStore = {
      _p: pinia2,
      // _s: scope,
      $id,
      $onAction: addSubscription.bind(null, actionSubscriptions),
      $patch,
      $reset,
      $subscribe(callback, options2 = {}) {
        const removeSubscription = addSubscription(subscriptions, callback, options2.detached, () => stopWatcher());
        const stopWatcher = scope.run(() => vue.watch(() => pinia2.state.value[$id], (state) => {
          if (options2.flush === "sync" ? isSyncListening : isListening) {
            callback({
              storeId: $id,
              type: MutationType.direct,
              events: debuggerEvents
            }, state);
          }
        }, assign({}, $subscribeOptions, options2)));
        return removeSubscription;
      },
      $dispose
    };
    const store = vue.reactive(partialStore);
    pinia2._s.set($id, store);
    const runWithContext = pinia2._a && pinia2._a.runWithContext || fallbackRunWithContext;
    const setupStore = runWithContext(() => pinia2._e.run(() => (scope = vue.effectScope()).run(() => setup({ action }))));
    for (const key in setupStore) {
      const prop = setupStore[key];
      if (vue.isRef(prop) && !isComputed(prop) || vue.isReactive(prop)) {
        if (!isOptionsStore) {
          if (initialState && shouldHydrate(prop)) {
            if (vue.isRef(prop)) {
              prop.value = initialState[key];
            } else {
              mergeReactiveObjects(prop, initialState[key]);
            }
          }
          pinia2.state.value[$id][key] = prop;
        }
      } else if (typeof prop === "function") {
        const actionValue = action(prop, key);
        setupStore[key] = actionValue;
        optionsForPlugin.actions[key] = prop;
      } else ;
    }
    assign(store, setupStore);
    assign(vue.toRaw(store), setupStore);
    Object.defineProperty(store, "$state", {
      get: () => pinia2.state.value[$id],
      set: (state) => {
        $patch(($state) => {
          assign($state, state);
        });
      }
    });
    pinia2._p.forEach((extender) => {
      {
        assign(store, scope.run(() => extender({
          store,
          app: pinia2._a,
          pinia: pinia2,
          options: optionsForPlugin
        })));
      }
    });
    if (initialState && isOptionsStore && options.hydrate) {
      options.hydrate(store.$state, initialState);
    }
    isListening = true;
    isSyncListening = true;
    return store;
  }
  // @__NO_SIDE_EFFECTS__
  function defineStore(id, setup, setupOptions) {
    let options;
    const isSetupStore = typeof setup === "function";
    options = isSetupStore ? setupOptions : setup;
    function useStore(pinia2, hot) {
      const hasContext = vue.hasInjectionContext();
      pinia2 = // in test mode, ignore the argument provided as we can always retrieve a
      // pinia instance with getActivePinia()
      pinia2 || (hasContext ? vue.inject(piniaSymbol, null) : null);
      if (pinia2)
        setActivePinia(pinia2);
      pinia2 = activePinia;
      if (!pinia2._s.has(id)) {
        if (isSetupStore) {
          createSetupStore(id, setup, options, pinia2);
        } else {
          createOptionsStore(id, options, pinia2);
        }
      }
      const store = pinia2._s.get(id);
      return store;
    }
    useStore.$id = id;
    return useStore;
  }
  let mapStoreSuffix = "Store";
  function mapStores(...stores) {
    return stores.reduce((reduced, useStore) => {
      reduced[useStore.$id + mapStoreSuffix] = function() {
        return useStore(this.$pinia);
      };
      return reduced;
    }, {});
  }
  const useTrStore = /* @__PURE__ */ defineStore("tr", {
    state: () => ({
      /*
      |--------------------------------------------------------------------
      | Basic Tournament data
      |--------------------------------------------------------------------
      */
      tournamentTitle: window._slTournament.tournamentTitle || "",
      leagueId: window._slTournament.leagueId || "",
      seasonId: window._slTournament.seasonId || "",
      stages: window._slTournament.stages || [],
      activeStageId: "",
      teamsAll: window._slTournament.teams || {},
      removedStages: [],
      addedStages: [],
      /*
      |--------------------------------------------------------------------
      | Modals
      |--------------------------------------------------------------------
      */
      modals: {
        deleteRound: false,
        groupManage: false,
        deleteGroup: false,
        deleteStage: false
      },
      modalData: {
        deleteGroupIndex: "",
        deleteRoundIndex: "",
        deleteRoundId: "",
        teamsRound: {},
        teamsGroup: {}
      }
    }),
    getters: {
      activeStage() {
        return this.stages.find((s) => s.stageId === this.activeStageId);
      },
      activeStageIndex() {
        return this.stages.findIndex((s) => s.stageId === this.activeStageId);
      }
    },
    actions: {
      setActiveStage(id = "") {
        if (id) {
          this.activeStageId = id;
        } else if (this.stages.length) {
          this.activeStageId = this.stages[this.stages.length - 1].stageId;
        } else {
          this.activeStageId = "";
        }
        if (this.activeStageId) {
          const aIndex = this.stages.findIndex((s) => s.stageId === this.activeStageId);
          const aStage = this.stages[aIndex];
          if (!aStage.rounds.length) {
            setTimeout(() => this.addInitialRound(), 0);
          } else {
            let nextIdRound = Math.max(...aStage.rounds.map((r) => Number(r.id))) + 1;
            if (nextIdRound > Number(aStage.nextIdRound)) {
              this.stages[aIndex].nextIdRound = nextIdRound;
            }
            let groupIds = [];
            aStage.rounds.forEach((r) => {
              if (r.groups?.length) {
                r.groups.forEach((g2) => {
                  groupIds.push(Number(g2.id));
                });
              }
            });
            let nextIdGroup = Math.max(...groupIds) + 1;
            if (nextIdGroup > Number(aStage.nextIdGroup)) {
              this.stages[aIndex].nextIdGroup = nextIdGroup;
            }
          }
        }
      },
      addInitialRound() {
        const groupData = {
          id: Number(this.activeStage.nextIdGroup),
          round: Number(this.activeStage.nextIdRound),
          teams: [],
          title: "#" + this.activeStage.nextIdGroup
        };
        this.stages[this.activeStageIndex].rounds = [
          {
            "id": Number(this.activeStage.nextIdRound),
            "title": "Round #" + this.activeStage.nextIdRound,
            "groups": [groupData]
          }
        ];
        this.incrementGroupId();
        this.incrementRoundId();
      },
      incrementGroupId() {
        this.stages[this.activeStageIndex].nextIdGroup++;
      },
      incrementRoundId() {
        this.stages[this.activeStageIndex].nextIdRound++;
      }
    }
  });
  function tryOnScopeDispose(fn) {
    if (vue.getCurrentScope()) {
      vue.onScopeDispose(fn);
      return true;
    }
    return false;
  }
  function toValue(r) {
    return typeof r === "function" ? r() : vue.unref(r);
  }
  const isClient = typeof window !== "undefined" && typeof document !== "undefined";
  typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
  const toString = Object.prototype.toString;
  const isObject$1 = (val) => toString.call(val) === "[object Object]";
  const noop = () => {
  };
  function unrefElement(elRef) {
    var _a;
    const plain = toValue(elRef);
    return (_a = plain == null ? void 0 : plain.$el) != null ? _a : plain;
  }
  const defaultWindow = isClient ? window : void 0;
  function useEventListener(...args) {
    let target;
    let events2;
    let listeners;
    let options;
    if (typeof args[0] === "string" || Array.isArray(args[0])) {
      [events2, listeners, options] = args;
      target = defaultWindow;
    } else {
      [target, events2, listeners, options] = args;
    }
    if (!target)
      return noop;
    if (!Array.isArray(events2))
      events2 = [events2];
    if (!Array.isArray(listeners))
      listeners = [listeners];
    const cleanups = [];
    const cleanup = () => {
      cleanups.forEach((fn) => fn());
      cleanups.length = 0;
    };
    const register = (el, event, listener, options2) => {
      el.addEventListener(event, listener, options2);
      return () => el.removeEventListener(event, listener, options2);
    };
    const stopWatch = vue.watch(
      () => [unrefElement(target), toValue(options)],
      ([el, options2]) => {
        cleanup();
        if (!el)
          return;
        const optionsClone = isObject$1(options2) ? { ...options2 } : options2;
        cleanups.push(
          ...events2.flatMap((event) => {
            return listeners.map((listener) => register(el, event, listener, optionsClone));
          })
        );
      },
      { immediate: true, flush: "post" }
    );
    const stop = () => {
      stopWatch();
      cleanup();
    };
    tryOnScopeDispose(stop);
    return stop;
  }
  var candidateSelectors = ["input:not([inert]):not([inert] *)", "select:not([inert]):not([inert] *)", "textarea:not([inert]):not([inert] *)", "a[href]:not([inert]):not([inert] *)", "button:not([inert]):not([inert] *)", "[tabindex]:not(slot):not([inert]):not([inert] *)", "audio[controls]:not([inert]):not([inert] *)", "video[controls]:not([inert]):not([inert] *)", '[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)', "details>summary:first-of-type:not([inert]):not([inert] *)", "details:not([inert]):not([inert] *)"];
  var candidateSelector = /* @__PURE__ */ candidateSelectors.join(",");
  var NoElement = typeof Element === "undefined";
  var matches = NoElement ? function() {
  } : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector;
  var getRootNode = !NoElement && Element.prototype.getRootNode ? function(element) {
    var _element$getRootNode;
    return element === null || element === void 0 ? void 0 : (_element$getRootNode = element.getRootNode) === null || _element$getRootNode === void 0 ? void 0 : _element$getRootNode.call(element);
  } : function(element) {
    return element === null || element === void 0 ? void 0 : element.ownerDocument;
  };
  var _isInert = function isInert(node, lookUp) {
    var _node$getAttribute;
    if (lookUp === void 0) {
      lookUp = true;
    }
    var inertAtt = node === null || node === void 0 ? void 0 : (_node$getAttribute = node.getAttribute) === null || _node$getAttribute === void 0 ? void 0 : _node$getAttribute.call(node, "inert");
    var inert = inertAtt === "" || inertAtt === "true";
    var result = inert || lookUp && node && // closest does not exist on shadow roots, so we fall back to a manual
    // lookup upward, in case it is not defined.
    (typeof node.closest === "function" ? node.closest("[inert]") : _isInert(node.parentNode));
    return result;
  };
  var isContentEditable = function isContentEditable2(node) {
    var _node$getAttribute2;
    var attValue = node === null || node === void 0 ? void 0 : (_node$getAttribute2 = node.getAttribute) === null || _node$getAttribute2 === void 0 ? void 0 : _node$getAttribute2.call(node, "contenteditable");
    return attValue === "" || attValue === "true";
  };
  var getCandidates = function getCandidates2(el, includeContainer, filter) {
    if (_isInert(el)) {
      return [];
    }
    var candidates = Array.prototype.slice.apply(el.querySelectorAll(candidateSelector));
    if (includeContainer && matches.call(el, candidateSelector)) {
      candidates.unshift(el);
    }
    candidates = candidates.filter(filter);
    return candidates;
  };
  var _getCandidatesIteratively = function getCandidatesIteratively(elements, includeContainer, options) {
    var candidates = [];
    var elementsToCheck = Array.from(elements);
    while (elementsToCheck.length) {
      var element = elementsToCheck.shift();
      if (_isInert(element, false)) {
        continue;
      }
      if (element.tagName === "SLOT") {
        var assigned = element.assignedElements();
        var content = assigned.length ? assigned : element.children;
        var nestedCandidates = _getCandidatesIteratively(content, true, options);
        if (options.flatten) {
          candidates.push.apply(candidates, nestedCandidates);
        } else {
          candidates.push({
            scopeParent: element,
            candidates: nestedCandidates
          });
        }
      } else {
        var validCandidate = matches.call(element, candidateSelector);
        if (validCandidate && options.filter(element) && (includeContainer || !elements.includes(element))) {
          candidates.push(element);
        }
        var shadowRoot = element.shadowRoot || // check for an undisclosed shadow
        typeof options.getShadowRoot === "function" && options.getShadowRoot(element);
        var validShadowRoot = !_isInert(shadowRoot, false) && (!options.shadowRootFilter || options.shadowRootFilter(element));
        if (shadowRoot && validShadowRoot) {
          var _nestedCandidates = _getCandidatesIteratively(shadowRoot === true ? element.children : shadowRoot.children, true, options);
          if (options.flatten) {
            candidates.push.apply(candidates, _nestedCandidates);
          } else {
            candidates.push({
              scopeParent: element,
              candidates: _nestedCandidates
            });
          }
        } else {
          elementsToCheck.unshift.apply(elementsToCheck, element.children);
        }
      }
    }
    return candidates;
  };
  var hasTabIndex = function hasTabIndex2(node) {
    return !isNaN(parseInt(node.getAttribute("tabindex"), 10));
  };
  var getTabIndex = function getTabIndex2(node) {
    if (!node) {
      throw new Error("No node provided");
    }
    if (node.tabIndex < 0) {
      if ((/^(AUDIO|VIDEO|DETAILS)$/.test(node.tagName) || isContentEditable(node)) && !hasTabIndex(node)) {
        return 0;
      }
    }
    return node.tabIndex;
  };
  var getSortOrderTabIndex = function getSortOrderTabIndex2(node, isScope) {
    var tabIndex = getTabIndex(node);
    if (tabIndex < 0 && isScope && !hasTabIndex(node)) {
      return 0;
    }
    return tabIndex;
  };
  var sortOrderedTabbables = function sortOrderedTabbables2(a, b2) {
    return a.tabIndex === b2.tabIndex ? a.documentOrder - b2.documentOrder : a.tabIndex - b2.tabIndex;
  };
  var isInput = function isInput2(node) {
    return node.tagName === "INPUT";
  };
  var isHiddenInput = function isHiddenInput2(node) {
    return isInput(node) && node.type === "hidden";
  };
  var isDetailsWithSummary = function isDetailsWithSummary2(node) {
    var r = node.tagName === "DETAILS" && Array.prototype.slice.apply(node.children).some(function(child) {
      return child.tagName === "SUMMARY";
    });
    return r;
  };
  var getCheckedRadio = function getCheckedRadio2(nodes, form) {
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].checked && nodes[i].form === form) {
        return nodes[i];
      }
    }
  };
  var isTabbableRadio = function isTabbableRadio2(node) {
    if (!node.name) {
      return true;
    }
    var radioScope = node.form || getRootNode(node);
    var queryRadios = function queryRadios2(name) {
      return radioScope.querySelectorAll('input[type="radio"][name="' + name + '"]');
    };
    var radioSet;
    if (typeof window !== "undefined" && typeof window.CSS !== "undefined" && typeof window.CSS.escape === "function") {
      radioSet = queryRadios(window.CSS.escape(node.name));
    } else {
      try {
        radioSet = queryRadios(node.name);
      } catch (err) {
        console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s", err.message);
        return false;
      }
    }
    var checked = getCheckedRadio(radioSet, node.form);
    return !checked || checked === node;
  };
  var isRadio = function isRadio2(node) {
    return isInput(node) && node.type === "radio";
  };
  var isNonTabbableRadio = function isNonTabbableRadio2(node) {
    return isRadio(node) && !isTabbableRadio(node);
  };
  var isNodeAttached = function isNodeAttached2(node) {
    var _nodeRoot;
    var nodeRoot = node && getRootNode(node);
    var nodeRootHost = (_nodeRoot = nodeRoot) === null || _nodeRoot === void 0 ? void 0 : _nodeRoot.host;
    var attached = false;
    if (nodeRoot && nodeRoot !== node) {
      var _nodeRootHost, _nodeRootHost$ownerDo, _node$ownerDocument;
      attached = !!((_nodeRootHost = nodeRootHost) !== null && _nodeRootHost !== void 0 && (_nodeRootHost$ownerDo = _nodeRootHost.ownerDocument) !== null && _nodeRootHost$ownerDo !== void 0 && _nodeRootHost$ownerDo.contains(nodeRootHost) || node !== null && node !== void 0 && (_node$ownerDocument = node.ownerDocument) !== null && _node$ownerDocument !== void 0 && _node$ownerDocument.contains(node));
      while (!attached && nodeRootHost) {
        var _nodeRoot2, _nodeRootHost2, _nodeRootHost2$ownerD;
        nodeRoot = getRootNode(nodeRootHost);
        nodeRootHost = (_nodeRoot2 = nodeRoot) === null || _nodeRoot2 === void 0 ? void 0 : _nodeRoot2.host;
        attached = !!((_nodeRootHost2 = nodeRootHost) !== null && _nodeRootHost2 !== void 0 && (_nodeRootHost2$ownerD = _nodeRootHost2.ownerDocument) !== null && _nodeRootHost2$ownerD !== void 0 && _nodeRootHost2$ownerD.contains(nodeRootHost));
      }
    }
    return attached;
  };
  var isZeroArea = function isZeroArea2(node) {
    var _node$getBoundingClie = node.getBoundingClientRect(), width = _node$getBoundingClie.width, height = _node$getBoundingClie.height;
    return width === 0 && height === 0;
  };
  var isHidden = function isHidden2(node, _ref) {
    var displayCheck = _ref.displayCheck, getShadowRoot = _ref.getShadowRoot;
    if (displayCheck === "full-native") {
      if ("checkVisibility" in node) {
        var visible = node.checkVisibility({
          // Checking opacity might be desirable for some use cases, but natively,
          // opacity zero elements _are_ focusable and tabbable.
          checkOpacity: false,
          opacityProperty: false,
          contentVisibilityAuto: true,
          visibilityProperty: true,
          // This is an alias for `visibilityProperty`. Contemporary browsers
          // support both. However, this alias has wider browser support (Chrome
          // >= 105 and Firefox >= 106, vs. Chrome >= 121 and Firefox >= 122), so
          // we include it anyway.
          checkVisibilityCSS: true
        });
        return !visible;
      }
    }
    if (getComputedStyle(node).visibility === "hidden") {
      return true;
    }
    var isDirectSummary = matches.call(node, "details>summary:first-of-type");
    var nodeUnderDetails = isDirectSummary ? node.parentElement : node;
    if (matches.call(nodeUnderDetails, "details:not([open]) *")) {
      return true;
    }
    if (!displayCheck || displayCheck === "full" || // full-native can run this branch when it falls through in case
    // Element#checkVisibility is unsupported
    displayCheck === "full-native" || displayCheck === "legacy-full") {
      if (typeof getShadowRoot === "function") {
        var originalNode = node;
        while (node) {
          var parentElement = node.parentElement;
          var rootNode = getRootNode(node);
          if (parentElement && !parentElement.shadowRoot && getShadowRoot(parentElement) === true) {
            return isZeroArea(node);
          } else if (node.assignedSlot) {
            node = node.assignedSlot;
          } else if (!parentElement && rootNode !== node.ownerDocument) {
            node = rootNode.host;
          } else {
            node = parentElement;
          }
        }
        node = originalNode;
      }
      if (isNodeAttached(node)) {
        return !node.getClientRects().length;
      }
      if (displayCheck !== "legacy-full") {
        return true;
      }
    } else if (displayCheck === "non-zero-area") {
      return isZeroArea(node);
    }
    return false;
  };
  var isDisabledFromFieldset = function isDisabledFromFieldset2(node) {
    if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(node.tagName)) {
      var parentNode = node.parentElement;
      while (parentNode) {
        if (parentNode.tagName === "FIELDSET" && parentNode.disabled) {
          for (var i = 0; i < parentNode.children.length; i++) {
            var child = parentNode.children.item(i);
            if (child.tagName === "LEGEND") {
              return matches.call(parentNode, "fieldset[disabled] *") ? true : !child.contains(node);
            }
          }
          return true;
        }
        parentNode = parentNode.parentElement;
      }
    }
    return false;
  };
  var isNodeMatchingSelectorFocusable = function isNodeMatchingSelectorFocusable2(options, node) {
    if (node.disabled || isHiddenInput(node) || isHidden(node, options) || // For a details element with a summary, the summary element gets the focus
    isDetailsWithSummary(node) || isDisabledFromFieldset(node)) {
      return false;
    }
    return true;
  };
  var isNodeMatchingSelectorTabbable = function isNodeMatchingSelectorTabbable2(options, node) {
    if (isNonTabbableRadio(node) || getTabIndex(node) < 0 || !isNodeMatchingSelectorFocusable(options, node)) {
      return false;
    }
    return true;
  };
  var isShadowRootTabbable = function isShadowRootTabbable2(shadowHostNode) {
    var tabIndex = parseInt(shadowHostNode.getAttribute("tabindex"), 10);
    if (isNaN(tabIndex) || tabIndex >= 0) {
      return true;
    }
    return false;
  };
  var _sortByOrder = function sortByOrder(candidates) {
    var regularTabbables = [];
    var orderedTabbables = [];
    candidates.forEach(function(item, i) {
      var isScope = !!item.scopeParent;
      var element = isScope ? item.scopeParent : item;
      var candidateTabindex = getSortOrderTabIndex(element, isScope);
      var elements = isScope ? _sortByOrder(item.candidates) : element;
      if (candidateTabindex === 0) {
        isScope ? regularTabbables.push.apply(regularTabbables, elements) : regularTabbables.push(element);
      } else {
        orderedTabbables.push({
          documentOrder: i,
          tabIndex: candidateTabindex,
          item,
          isScope,
          content: elements
        });
      }
    });
    return orderedTabbables.sort(sortOrderedTabbables).reduce(function(acc, sortable) {
      sortable.isScope ? acc.push.apply(acc, sortable.content) : acc.push(sortable.content);
      return acc;
    }, []).concat(regularTabbables);
  };
  var tabbable = function tabbable2(container, options) {
    options = options || {};
    var candidates;
    if (options.getShadowRoot) {
      candidates = _getCandidatesIteratively([container], options.includeContainer, {
        filter: isNodeMatchingSelectorTabbable.bind(null, options),
        flatten: false,
        getShadowRoot: options.getShadowRoot,
        shadowRootFilter: isShadowRootTabbable
      });
    } else {
      candidates = getCandidates(container, options.includeContainer, isNodeMatchingSelectorTabbable.bind(null, options));
    }
    return _sortByOrder(candidates);
  };
  var focusable = function focusable2(container, options) {
    options = options || {};
    var candidates;
    if (options.getShadowRoot) {
      candidates = _getCandidatesIteratively([container], options.includeContainer, {
        filter: isNodeMatchingSelectorFocusable.bind(null, options),
        flatten: true,
        getShadowRoot: options.getShadowRoot
      });
    } else {
      candidates = getCandidates(container, options.includeContainer, isNodeMatchingSelectorFocusable.bind(null, options));
    }
    return candidates;
  };
  var isTabbable = function isTabbable2(node, options) {
    options = options || {};
    if (!node) {
      throw new Error("No node provided");
    }
    if (matches.call(node, candidateSelector) === false) {
      return false;
    }
    return isNodeMatchingSelectorTabbable(options, node);
  };
  var focusableCandidateSelector = /* @__PURE__ */ candidateSelectors.concat("iframe:not([inert]):not([inert] *)").join(",");
  var isFocusable = function isFocusable2(node, options) {
    options = options || {};
    if (!node) {
      throw new Error("No node provided");
    }
    if (matches.call(node, focusableCandidateSelector) === false) {
      return false;
    }
    return isNodeMatchingSelectorFocusable(options, node);
  };
  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _arrayWithoutHoles$1(r) {
    if (Array.isArray(r)) return _arrayLikeToArray(r);
  }
  function asyncGeneratorStep(n, t, e, r, o, a, c2) {
    try {
      var i = n[a](c2), u = i.value;
    } catch (n2) {
      return void e(n2);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
  }
  function _asyncToGenerator(n) {
    return function() {
      var t = this, e = arguments;
      return new Promise(function(r, o) {
        var a = n.apply(t, e);
        function _next(n2) {
          asyncGeneratorStep(a, r, o, _next, _throw, "next", n2);
        }
        function _throw(n2) {
          asyncGeneratorStep(a, r, o, _next, _throw, "throw", n2);
        }
        _next(void 0);
      });
    };
  }
  function _createForOfIteratorHelper(r, e) {
    var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (!t) {
      if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e) {
        t && (r = t);
        var n = 0, F = function() {
        };
        return {
          s: F,
          n: function() {
            return n >= r.length ? {
              done: true
            } : {
              done: false,
              value: r[n++]
            };
          },
          e: function(r2) {
            throw r2;
          },
          f: F
        };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var o, a = true, u = false;
    return {
      s: function() {
        t = t.call(r);
      },
      n: function() {
        var r2 = t.next();
        return a = r2.done, r2;
      },
      e: function(r2) {
        u = true, o = r2;
      },
      f: function() {
        try {
          a || null == t.return || t.return();
        } finally {
          if (u) throw o;
        }
      }
    };
  }
  function _defineProperty$1(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: true,
      configurable: true,
      writable: true
    }) : e[r] = t, e;
  }
  function _iterableToArray$1(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
  }
  function _nonIterableSpread$1() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function ownKeys$1(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function(r2) {
        return Object.getOwnPropertyDescriptor(e, r2).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys$1(Object(t), true).forEach(function(r2) {
        _defineProperty$1(e, r2, t[r2]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$1(Object(t)).forEach(function(r2) {
        Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
      });
    }
    return e;
  }
  function _regenerator() {
    var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag";
    function i(r2, n2, o2, i2) {
      var c3 = n2 && n2.prototype instanceof Generator ? n2 : Generator, u2 = Object.create(c3.prototype);
      return _regeneratorDefine(u2, "_invoke", (function(r3, n3, o3) {
        var i3, c4, u3, f3 = 0, p2 = o3 || [], y = false, G2 = {
          p: 0,
          n: 0,
          v: e,
          a: d,
          f: d.bind(e, 4),
          d: function(t2, r4) {
            return i3 = t2, c4 = 0, u3 = e, G2.n = r4, a;
          }
        };
        function d(r4, n4) {
          for (c4 = r4, u3 = n4, t = 0; !y && f3 && !o4 && t < p2.length; t++) {
            var o4, i4 = p2[t], d2 = G2.p, l = i4[2];
            r4 > 3 ? (o4 = l === n4) && (u3 = i4[(c4 = i4[4]) ? 5 : (c4 = 3, 3)], i4[4] = i4[5] = e) : i4[0] <= d2 && ((o4 = r4 < 2 && d2 < i4[1]) ? (c4 = 0, G2.v = n4, G2.n = i4[1]) : d2 < l && (o4 = r4 < 3 || i4[0] > n4 || n4 > l) && (i4[4] = r4, i4[5] = n4, G2.n = l, c4 = 0));
          }
          if (o4 || r4 > 1) return a;
          throw y = true, n4;
        }
        return function(o4, p3, l) {
          if (f3 > 1) throw TypeError("Generator is already running");
          for (y && 1 === p3 && d(p3, l), c4 = p3, u3 = l; (t = c4 < 2 ? e : u3) || !y; ) {
            i3 || (c4 ? c4 < 3 ? (c4 > 1 && (G2.n = -1), d(c4, u3)) : G2.n = u3 : G2.v = u3);
            try {
              if (f3 = 2, i3) {
                if (c4 || (o4 = "next"), t = i3[o4]) {
                  if (!(t = t.call(i3, u3))) throw TypeError("iterator result is not an object");
                  if (!t.done) return t;
                  u3 = t.value, c4 < 2 && (c4 = 0);
                } else 1 === c4 && (t = i3.return) && t.call(i3), c4 < 2 && (u3 = TypeError("The iterator does not provide a '" + o4 + "' method"), c4 = 1);
                i3 = e;
              } else if ((t = (y = G2.n < 0) ? u3 : r3.call(n3, G2)) !== a) break;
            } catch (t2) {
              i3 = e, c4 = 1, u3 = t2;
            } finally {
              f3 = 1;
            }
          }
          return {
            value: t,
            done: y
          };
        };
      })(r2, o2, i2), true), u2;
    }
    var a = {};
    function Generator() {
    }
    function GeneratorFunction() {
    }
    function GeneratorFunctionPrototype() {
    }
    t = Object.getPrototypeOf;
    var c2 = [][n] ? t(t([][n]())) : (_regeneratorDefine(t = {}, n, function() {
      return this;
    }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c2);
    function f2(e2) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(e2, GeneratorFunctionPrototype) : (e2.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(e2, o, "GeneratorFunction")), e2.prototype = Object.create(u), e2;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine(u), _regeneratorDefine(u, o, "Generator"), _regeneratorDefine(u, n, function() {
      return this;
    }), _regeneratorDefine(u, "toString", function() {
      return "[object Generator]";
    }), (_regenerator = function() {
      return {
        w: i,
        m: f2
      };
    })();
  }
  function _regeneratorDefine(e, r, n, t) {
    var i = Object.defineProperty;
    try {
      i({}, "", {});
    } catch (e2) {
      i = 0;
    }
    _regeneratorDefine = function(e2, r2, n2, t2) {
      function o(r3, n3) {
        _regeneratorDefine(e2, r3, function(e3) {
          return this._invoke(r3, n3, e3);
        });
      }
      r2 ? i ? i(e2, r2, {
        value: n2,
        enumerable: !t2,
        configurable: !t2,
        writable: !t2
      }) : e2[r2] = n2 : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine(e, r, n, t);
  }
  function _toConsumableArray$1(r) {
    return _arrayWithoutHoles$1(r) || _iterableToArray$1(r) || _unsupportedIterableToArray(r) || _nonIterableSpread$1();
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r);
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }
  var activeFocusTraps = {
    // Returns the trap from the top of the stack.
    getActiveTrap: function getActiveTrap(trapStack) {
      if ((trapStack === null || trapStack === void 0 ? void 0 : trapStack.length) > 0) {
        return trapStack[trapStack.length - 1];
      }
      return null;
    },
    // Pauses the currently active trap, then adds a new trap to the stack.
    activateTrap: function activateTrap(trapStack, trap) {
      var activeTrap = activeFocusTraps.getActiveTrap(trapStack);
      if (trap !== activeTrap) {
        activeFocusTraps.pauseTrap(trapStack);
      }
      var trapIndex = trapStack.indexOf(trap);
      if (trapIndex === -1) {
        trapStack.push(trap);
      } else {
        trapStack.splice(trapIndex, 1);
        trapStack.push(trap);
      }
    },
    // Removes the trap from the top of the stack, then unpauses the next trap down.
    deactivateTrap: function deactivateTrap(trapStack, trap) {
      var trapIndex = trapStack.indexOf(trap);
      if (trapIndex !== -1) {
        trapStack.splice(trapIndex, 1);
      }
      activeFocusTraps.unpauseTrap(trapStack);
    },
    // Pauses the trap at the top of the stack.
    pauseTrap: function pauseTrap(trapStack) {
      var activeTrap = activeFocusTraps.getActiveTrap(trapStack);
      activeTrap === null || activeTrap === void 0 || activeTrap._setPausedState(true);
    },
    // Unpauses the trap at the top of the stack.
    unpauseTrap: function unpauseTrap(trapStack) {
      var activeTrap = activeFocusTraps.getActiveTrap(trapStack);
      if (activeTrap && !activeTrap._isManuallyPaused()) {
        activeTrap._setPausedState(false);
      }
    }
  };
  var isSelectableInput = function isSelectableInput2(node) {
    return node.tagName && node.tagName.toLowerCase() === "input" && typeof node.select === "function";
  };
  var isEscapeEvent = function isEscapeEvent2(e) {
    return (e === null || e === void 0 ? void 0 : e.key) === "Escape" || (e === null || e === void 0 ? void 0 : e.key) === "Esc" || (e === null || e === void 0 ? void 0 : e.keyCode) === 27;
  };
  var isTabEvent = function isTabEvent2(e) {
    return (e === null || e === void 0 ? void 0 : e.key) === "Tab" || (e === null || e === void 0 ? void 0 : e.keyCode) === 9;
  };
  var isKeyForward = function isKeyForward2(e) {
    return isTabEvent(e) && !e.shiftKey;
  };
  var isKeyBackward = function isKeyBackward2(e) {
    return isTabEvent(e) && e.shiftKey;
  };
  var delay = function delay2(fn) {
    return setTimeout(fn, 0);
  };
  var valueOrHandler = function valueOrHandler2(value) {
    for (var _len = arguments.length, params = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      params[_key - 1] = arguments[_key];
    }
    return typeof value === "function" ? value.apply(void 0, params) : value;
  };
  var getActualTarget = function getActualTarget2(event) {
    return event.target.shadowRoot && typeof event.composedPath === "function" ? event.composedPath()[0] : event.target;
  };
  var internalTrapStack = [];
  var createFocusTrap = function createFocusTrap2(elements, userOptions) {
    var doc = (userOptions === null || userOptions === void 0 ? void 0 : userOptions.document) || document;
    var trapStack = (userOptions === null || userOptions === void 0 ? void 0 : userOptions.trapStack) || internalTrapStack;
    var config = _objectSpread2({
      returnFocusOnDeactivate: true,
      escapeDeactivates: true,
      delayInitialFocus: true,
      delayReturnFocus: true,
      isolateSubtrees: false,
      isKeyForward,
      isKeyBackward
    }, userOptions);
    var state = {
      // containers given to createFocusTrap()
      /** @type {Array<HTMLElement>} */
      containers: [],
      // list of objects identifying tabbable nodes in `containers` in the trap
      // NOTE: it's possible that a group has no tabbable nodes if nodes get removed while the trap
      //  is active, but the trap should never get to a state where there isn't at least one group
      //  with at least one tabbable node in it (that would lead to an error condition that would
      //  result in an error being thrown)
      /** @type {Array<{
       *    container: HTMLElement,
       *    tabbableNodes: Array<HTMLElement>, // empty if none
       *    focusableNodes: Array<HTMLElement>, // empty if none
       *    posTabIndexesFound: boolean,
       *    firstTabbableNode: HTMLElement|undefined,
       *    lastTabbableNode: HTMLElement|undefined,
       *    firstDomTabbableNode: HTMLElement|undefined,
       *    lastDomTabbableNode: HTMLElement|undefined,
       *    nextTabbableNode: (node: HTMLElement, forward: boolean) => HTMLElement|undefined
       *  }>}
       */
      containerGroups: [],
      // same order/length as `containers` list
      // references to objects in `containerGroups`, but only those that actually have
      //  tabbable nodes in them
      // NOTE: same order as `containers` and `containerGroups`, but __not necessarily__
      //  the same length
      tabbableGroups: [],
      // references to nodes that are siblings to the ancestors of this trap's containers.
      /** @type {Set<HTMLElement>} */
      adjacentElements: /* @__PURE__ */ new Set(),
      // references to nodes that were inert or aria-hidden before the trap was activated.
      /** @type {Set<HTMLElement>} */
      alreadySilent: /* @__PURE__ */ new Set(),
      nodeFocusedBeforeActivation: null,
      mostRecentlyFocusedNode: null,
      active: false,
      paused: false,
      manuallyPaused: false,
      // timer ID for when delayInitialFocus is true and initial focus in this trap
      //  has been delayed during activation
      delayInitialFocusTimer: void 0,
      // the most recent KeyboardEvent for the configured nav key (typically [SHIFT+]TAB), if any
      recentNavEvent: void 0
    };
    var trap;
    var getOption = function getOption2(configOverrideOptions, optionName, configOptionName) {
      return configOverrideOptions && configOverrideOptions[optionName] !== void 0 ? configOverrideOptions[optionName] : config[configOptionName || optionName];
    };
    var findContainerIndex = function findContainerIndex2(element, event) {
      var composedPath = typeof (event === null || event === void 0 ? void 0 : event.composedPath) === "function" ? event.composedPath() : void 0;
      return state.containerGroups.findIndex(function(_ref) {
        var container = _ref.container, tabbableNodes = _ref.tabbableNodes;
        return container.contains(element) || // fall back to explicit tabbable search which will take into consideration any
        //  web components if the `tabbableOptions.getShadowRoot` option was used for
        //  the trap, enabling shadow DOM support in tabbable (`Node.contains()` doesn't
        //  look inside web components even if open)
        (composedPath === null || composedPath === void 0 ? void 0 : composedPath.includes(container)) || tabbableNodes.find(function(node) {
          return node === element;
        });
      });
    };
    var getNodeForOption = function getNodeForOption2(optionName) {
      var _ref2 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, _ref2$hasFallback = _ref2.hasFallback, hasFallback = _ref2$hasFallback === void 0 ? false : _ref2$hasFallback, _ref2$params = _ref2.params, params = _ref2$params === void 0 ? [] : _ref2$params;
      var optionValue = config[optionName];
      if (typeof optionValue === "function") {
        optionValue = optionValue.apply(void 0, _toConsumableArray$1(params));
      }
      if (optionValue === true) {
        optionValue = void 0;
      }
      if (!optionValue) {
        if (optionValue === void 0 || optionValue === false) {
          return optionValue;
        }
        throw new Error("`".concat(optionName, "` was specified but was not a node, or did not return a node"));
      }
      var node = optionValue;
      if (typeof optionValue === "string") {
        try {
          node = doc.querySelector(optionValue);
        } catch (err) {
          throw new Error("`".concat(optionName, '` appears to be an invalid selector; error="').concat(err.message, '"'));
        }
        if (!node) {
          if (!hasFallback) {
            throw new Error("`".concat(optionName, "` as selector refers to no known node"));
          }
        }
      }
      return node;
    };
    var getInitialFocusNode = function getInitialFocusNode2() {
      var node = getNodeForOption("initialFocus", {
        hasFallback: true
      });
      if (node === false) {
        return false;
      }
      if (node === void 0 || node && !isFocusable(node, config.tabbableOptions)) {
        if (findContainerIndex(doc.activeElement) >= 0) {
          node = doc.activeElement;
        } else {
          var firstTabbableGroup = state.tabbableGroups[0];
          var firstTabbableNode = firstTabbableGroup && firstTabbableGroup.firstTabbableNode;
          node = firstTabbableNode || getNodeForOption("fallbackFocus");
        }
      } else if (node === null) {
        node = getNodeForOption("fallbackFocus");
      }
      if (!node) {
        throw new Error("Your focus-trap needs to have at least one focusable element");
      }
      return node;
    };
    var updateTabbableNodes = function updateTabbableNodes2() {
      state.containerGroups = state.containers.map(function(container) {
        var tabbableNodes = tabbable(container, config.tabbableOptions);
        var focusableNodes = focusable(container, config.tabbableOptions);
        var firstTabbableNode = tabbableNodes.length > 0 ? tabbableNodes[0] : void 0;
        var lastTabbableNode = tabbableNodes.length > 0 ? tabbableNodes[tabbableNodes.length - 1] : void 0;
        var firstDomTabbableNode = focusableNodes.find(function(node) {
          return isTabbable(node);
        });
        var lastDomTabbableNode = focusableNodes.slice().reverse().find(function(node) {
          return isTabbable(node);
        });
        var posTabIndexesFound = !!tabbableNodes.find(function(node) {
          return getTabIndex(node) > 0;
        });
        return {
          container,
          tabbableNodes,
          focusableNodes,
          /** True if at least one node with positive `tabindex` was found in this container. */
          posTabIndexesFound,
          /** First tabbable node in container, __tabindex__ order; `undefined` if none. */
          firstTabbableNode,
          /** Last tabbable node in container, __tabindex__ order; `undefined` if none. */
          lastTabbableNode,
          // NOTE: DOM order is NOT NECESSARILY "document position" order, but figuring that out
          //  would require more than just https://developer.mozilla.org/en-US/docs/Web/API/Node/compareDocumentPosition
          //  because that API doesn't work with Shadow DOM as well as it should (@see
          //  https://github.com/whatwg/dom/issues/320) and since this first/last is only needed, so far,
          //  to address an edge case related to positive tabindex support, this seems like a much easier,
          //  "close enough most of the time" alternative for positive tabindexes which should generally
          //  be avoided anyway...
          /** First tabbable node in container, __DOM__ order; `undefined` if none. */
          firstDomTabbableNode,
          /** Last tabbable node in container, __DOM__ order; `undefined` if none. */
          lastDomTabbableNode,
          /**
           * Finds the __tabbable__ node that follows the given node in the specified direction,
           *  in this container, if any.
           * @param {HTMLElement} node
           * @param {boolean} [forward] True if going in forward tab order; false if going
           *  in reverse.
           * @returns {HTMLElement|undefined} The next tabbable node, if any.
           */
          nextTabbableNode: function nextTabbableNode(node) {
            var forward = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : true;
            var nodeIdx = tabbableNodes.indexOf(node);
            if (nodeIdx < 0) {
              if (forward) {
                return focusableNodes.slice(focusableNodes.indexOf(node) + 1).find(function(el) {
                  return isTabbable(el);
                });
              }
              return focusableNodes.slice(0, focusableNodes.indexOf(node)).reverse().find(function(el) {
                return isTabbable(el);
              });
            }
            return tabbableNodes[nodeIdx + (forward ? 1 : -1)];
          }
        };
      });
      state.tabbableGroups = state.containerGroups.filter(function(group) {
        return group.tabbableNodes.length > 0;
      });
      if (state.tabbableGroups.length <= 0 && !getNodeForOption("fallbackFocus")) {
        throw new Error("Your focus-trap must have at least one container with at least one tabbable node in it at all times");
      }
      if (state.containerGroups.find(function(g2) {
        return g2.posTabIndexesFound;
      }) && state.containerGroups.length > 1) {
        throw new Error("At least one node with a positive tabindex was found in one of your focus-trap's multiple containers. Positive tabindexes are only supported in single-container focus-traps.");
      }
    };
    var _getActiveElement = function getActiveElement(el) {
      var activeElement = el.activeElement;
      if (!activeElement) {
        return;
      }
      if (activeElement.shadowRoot && activeElement.shadowRoot.activeElement !== null) {
        return _getActiveElement(activeElement.shadowRoot);
      }
      return activeElement;
    };
    var _tryFocus = function tryFocus(node) {
      if (node === false) {
        return;
      }
      if (node === _getActiveElement(document)) {
        return;
      }
      if (!node || !node.focus) {
        _tryFocus(getInitialFocusNode());
        return;
      }
      node.focus({
        preventScroll: !!config.preventScroll
      });
      state.mostRecentlyFocusedNode = node;
      if (isSelectableInput(node)) {
        node.select();
      }
    };
    var getReturnFocusNode = function getReturnFocusNode2(previousActiveElement) {
      var node = getNodeForOption("setReturnFocus", {
        params: [previousActiveElement]
      });
      return node ? node : node === false ? false : previousActiveElement;
    };
    var findNextNavNode = function findNextNavNode2(_ref3) {
      var target = _ref3.target, event = _ref3.event, _ref3$isBackward = _ref3.isBackward, isBackward = _ref3$isBackward === void 0 ? false : _ref3$isBackward;
      target = target || getActualTarget(event);
      updateTabbableNodes();
      var destinationNode = null;
      if (state.tabbableGroups.length > 0) {
        var containerIndex = findContainerIndex(target, event);
        var containerGroup = containerIndex >= 0 ? state.containerGroups[containerIndex] : void 0;
        if (containerIndex < 0) {
          if (isBackward) {
            destinationNode = state.tabbableGroups[state.tabbableGroups.length - 1].lastTabbableNode;
          } else {
            destinationNode = state.tabbableGroups[0].firstTabbableNode;
          }
        } else if (isBackward) {
          var startOfGroupIndex = state.tabbableGroups.findIndex(function(_ref4) {
            var firstTabbableNode = _ref4.firstTabbableNode;
            return target === firstTabbableNode;
          });
          if (startOfGroupIndex < 0 && (containerGroup.container === target || isFocusable(target, config.tabbableOptions) && !isTabbable(target, config.tabbableOptions) && !containerGroup.nextTabbableNode(target, false))) {
            startOfGroupIndex = containerIndex;
          }
          if (startOfGroupIndex >= 0) {
            var destinationGroupIndex = startOfGroupIndex === 0 ? state.tabbableGroups.length - 1 : startOfGroupIndex - 1;
            var destinationGroup = state.tabbableGroups[destinationGroupIndex];
            destinationNode = getTabIndex(target) >= 0 ? destinationGroup.lastTabbableNode : destinationGroup.lastDomTabbableNode;
          } else if (!isTabEvent(event)) {
            destinationNode = containerGroup.nextTabbableNode(target, false);
          }
        } else {
          var lastOfGroupIndex = state.tabbableGroups.findIndex(function(_ref5) {
            var lastTabbableNode = _ref5.lastTabbableNode;
            return target === lastTabbableNode;
          });
          if (lastOfGroupIndex < 0 && (containerGroup.container === target || isFocusable(target, config.tabbableOptions) && !isTabbable(target, config.tabbableOptions) && !containerGroup.nextTabbableNode(target))) {
            lastOfGroupIndex = containerIndex;
          }
          if (lastOfGroupIndex >= 0) {
            var _destinationGroupIndex = lastOfGroupIndex === state.tabbableGroups.length - 1 ? 0 : lastOfGroupIndex + 1;
            var _destinationGroup = state.tabbableGroups[_destinationGroupIndex];
            destinationNode = getTabIndex(target) >= 0 ? _destinationGroup.firstTabbableNode : _destinationGroup.firstDomTabbableNode;
          } else if (!isTabEvent(event)) {
            destinationNode = containerGroup.nextTabbableNode(target);
          }
        }
      } else {
        destinationNode = getNodeForOption("fallbackFocus");
      }
      return destinationNode;
    };
    var checkPointerDown = function checkPointerDown2(e) {
      var target = getActualTarget(e);
      if (findContainerIndex(target, e) >= 0) {
        return;
      }
      if (valueOrHandler(config.clickOutsideDeactivates, e)) {
        trap.deactivate({
          // NOTE: by setting `returnFocus: false`, deactivate() will do nothing,
          //  which will result in the outside click setting focus to the node
          //  that was clicked (and if not focusable, to "nothing"); by setting
          //  `returnFocus: true`, we'll attempt to re-focus the node originally-focused
          //  on activation (or the configured `setReturnFocus` node), whether the
          //  outside click was on a focusable node or not
          returnFocus: config.returnFocusOnDeactivate
        });
        return;
      }
      if (valueOrHandler(config.allowOutsideClick, e)) {
        return;
      }
      e.preventDefault();
    };
    var checkFocusIn = function checkFocusIn2(event) {
      var target = getActualTarget(event);
      var targetContained = findContainerIndex(target, event) >= 0;
      if (targetContained || target instanceof Document) {
        if (targetContained) {
          state.mostRecentlyFocusedNode = target;
        }
      } else {
        event.stopImmediatePropagation();
        var nextNode;
        var navAcrossContainers = true;
        if (state.mostRecentlyFocusedNode) {
          if (getTabIndex(state.mostRecentlyFocusedNode) > 0) {
            var mruContainerIdx = findContainerIndex(state.mostRecentlyFocusedNode);
            var tabbableNodes = state.containerGroups[mruContainerIdx].tabbableNodes;
            if (tabbableNodes.length > 0) {
              var mruTabIdx = tabbableNodes.findIndex(function(node) {
                return node === state.mostRecentlyFocusedNode;
              });
              if (mruTabIdx >= 0) {
                if (config.isKeyForward(state.recentNavEvent)) {
                  if (mruTabIdx + 1 < tabbableNodes.length) {
                    nextNode = tabbableNodes[mruTabIdx + 1];
                    navAcrossContainers = false;
                  }
                } else {
                  if (mruTabIdx - 1 >= 0) {
                    nextNode = tabbableNodes[mruTabIdx - 1];
                    navAcrossContainers = false;
                  }
                }
              }
            }
          } else {
            if (!state.containerGroups.some(function(g2) {
              return g2.tabbableNodes.some(function(n) {
                return getTabIndex(n) > 0;
              });
            })) {
              navAcrossContainers = false;
            }
          }
        } else {
          navAcrossContainers = false;
        }
        if (navAcrossContainers) {
          nextNode = findNextNavNode({
            // move FROM the MRU node, not event-related node (which will be the node that is
            //  outside the trap causing the focus escape we're trying to fix)
            target: state.mostRecentlyFocusedNode,
            isBackward: config.isKeyBackward(state.recentNavEvent)
          });
        }
        if (nextNode) {
          _tryFocus(nextNode);
        } else {
          _tryFocus(state.mostRecentlyFocusedNode || getInitialFocusNode());
        }
      }
      state.recentNavEvent = void 0;
    };
    var checkKeyNav = function checkKeyNav2(event) {
      var isBackward = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
      state.recentNavEvent = event;
      var destinationNode = findNextNavNode({
        event,
        isBackward
      });
      if (destinationNode) {
        if (isTabEvent(event)) {
          event.preventDefault();
        }
        _tryFocus(destinationNode);
      }
    };
    var checkTabKey = function checkTabKey2(event) {
      if (config.isKeyForward(event) || config.isKeyBackward(event)) {
        checkKeyNav(event, config.isKeyBackward(event));
      }
    };
    var checkEscapeKey = function checkEscapeKey2(event) {
      if (isEscapeEvent(event) && valueOrHandler(config.escapeDeactivates, event) !== false) {
        event.preventDefault();
        trap.deactivate();
      }
    };
    var checkClick = function checkClick2(e) {
      var target = getActualTarget(e);
      if (findContainerIndex(target, e) >= 0) {
        return;
      }
      if (valueOrHandler(config.clickOutsideDeactivates, e)) {
        return;
      }
      if (valueOrHandler(config.allowOutsideClick, e)) {
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    var addListeners = function addListeners2() {
      if (!state.active) {
        return Promise.resolve();
      }
      activeFocusTraps.activateTrap(trapStack, trap);
      var promise;
      if (config.delayInitialFocus) {
        promise = new Promise(function(resolve) {
          state.delayInitialFocusTimer = delay(function() {
            _tryFocus(getInitialFocusNode());
            resolve();
          });
        });
      } else {
        promise = Promise.resolve();
        _tryFocus(getInitialFocusNode());
      }
      doc.addEventListener("focusin", checkFocusIn, true);
      doc.addEventListener("mousedown", checkPointerDown, {
        capture: true,
        passive: false
      });
      doc.addEventListener("touchstart", checkPointerDown, {
        capture: true,
        passive: false
      });
      doc.addEventListener("click", checkClick, {
        capture: true,
        passive: false
      });
      doc.addEventListener("keydown", checkTabKey, {
        capture: true,
        passive: false
      });
      doc.addEventListener("keydown", checkEscapeKey);
      return promise;
    };
    var collectAdjacentElements = function collectAdjacentElements2(containers) {
      if (state.active && !state.paused) {
        trap._setSubtreeIsolation(false);
      }
      state.adjacentElements.clear();
      state.alreadySilent.clear();
      var containerAncestors = /* @__PURE__ */ new Set();
      var adjacentElements = /* @__PURE__ */ new Set();
      var _iterator = _createForOfIteratorHelper(containers), _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done; ) {
          var container = _step.value;
          containerAncestors.add(container);
          var insideShadowRoot = typeof ShadowRoot !== "undefined" && container.getRootNode() instanceof ShadowRoot;
          var current = container;
          while (current) {
            containerAncestors.add(current);
            var parent = current.parentElement;
            var siblings = [];
            if (parent) {
              siblings = parent.children;
            } else if (!parent && insideShadowRoot) {
              siblings = current.getRootNode().children;
              parent = current.getRootNode().host;
              insideShadowRoot = typeof ShadowRoot !== "undefined" && parent.getRootNode() instanceof ShadowRoot;
            }
            var _iterator2 = _createForOfIteratorHelper(siblings), _step2;
            try {
              for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
                var child = _step2.value;
                adjacentElements.add(child);
              }
            } catch (err) {
              _iterator2.e(err);
            } finally {
              _iterator2.f();
            }
            current = parent;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      containerAncestors.forEach(function(el) {
        adjacentElements["delete"](el);
      });
      state.adjacentElements = adjacentElements;
    };
    var removeListeners = function removeListeners2() {
      if (!state.active) {
        return;
      }
      doc.removeEventListener("focusin", checkFocusIn, true);
      doc.removeEventListener("mousedown", checkPointerDown, true);
      doc.removeEventListener("touchstart", checkPointerDown, true);
      doc.removeEventListener("click", checkClick, true);
      doc.removeEventListener("keydown", checkTabKey, true);
      doc.removeEventListener("keydown", checkEscapeKey);
      return trap;
    };
    var checkDomRemoval = function checkDomRemoval2(mutations) {
      var focusedNode = state.mostRecentlyFocusedNode;
      if (!focusedNode) {
        return;
      }
      var isFocusedNodeRemoved = mutations.some(function(mutation) {
        var removedNodes = Array.from(mutation.removedNodes);
        return removedNodes.some(function(node) {
          return node === focusedNode || typeof node.contains === "function" && node.contains(focusedNode);
        });
      });
      if (isFocusedNodeRemoved && state.containers.some(function(container) {
        return container === null || container === void 0 ? void 0 : container.isConnected;
      })) {
        updateTabbableNodes();
        var initialFocusNode = getInitialFocusNode();
        _tryFocus(initialFocusNode);
      }
    };
    var mutationObserver = typeof window !== "undefined" && "MutationObserver" in window ? new MutationObserver(checkDomRemoval) : void 0;
    var updateObservedNodes = function updateObservedNodes2() {
      if (!mutationObserver) {
        return;
      }
      mutationObserver.disconnect();
      if (state.active && !state.paused) {
        state.containers.map(function(container) {
          mutationObserver.observe(container, {
            subtree: true,
            childList: true
          });
        });
      }
    };
    trap = {
      get active() {
        return state.active;
      },
      get paused() {
        return state.paused;
      },
      activate: function activate(activateOptions) {
        if (state.active) {
          return this;
        }
        var onActivate = getOption(activateOptions, "onActivate");
        var onPostActivate = getOption(activateOptions, "onPostActivate");
        var checkCanFocusTrap = getOption(activateOptions, "checkCanFocusTrap");
        var preexistingTrap = activeFocusTraps.getActiveTrap(trapStack);
        var revertState = false;
        if (preexistingTrap && !preexistingTrap.paused) {
          var _preexistingTrap$_set;
          (_preexistingTrap$_set = preexistingTrap._setSubtreeIsolation) === null || _preexistingTrap$_set === void 0 || _preexistingTrap$_set.call(preexistingTrap, false);
          revertState = true;
        }
        try {
          if (!checkCanFocusTrap) {
            updateTabbableNodes();
          }
          state.active = true;
          state.paused = false;
          state.nodeFocusedBeforeActivation = _getActiveElement(doc);
          onActivate === null || onActivate === void 0 || onActivate({
            trap
          });
          var finishActivation = /* @__PURE__ */ (function() {
            var _ref6 = _asyncToGenerator(/* @__PURE__ */ _regenerator().m(function _callee() {
              return _regenerator().w(function(_context) {
                while (1) switch (_context.n) {
                  case 0:
                    if (checkCanFocusTrap) {
                      updateTabbableNodes();
                    }
                    _context.n = 1;
                    return addListeners();
                  case 1:
                    trap._setSubtreeIsolation(true);
                    updateObservedNodes();
                    onPostActivate === null || onPostActivate === void 0 || onPostActivate({
                      trap
                    });
                  case 2:
                    return _context.a(2);
                }
              }, _callee);
            }));
            return function finishActivation2() {
              return _ref6.apply(this, arguments);
            };
          })();
          if (checkCanFocusTrap) {
            checkCanFocusTrap(state.containers.concat()).then(finishActivation, finishActivation);
            return this;
          }
          finishActivation();
        } catch (error) {
          if (preexistingTrap === activeFocusTraps.getActiveTrap(trapStack) && revertState) {
            var _preexistingTrap$_set2;
            (_preexistingTrap$_set2 = preexistingTrap._setSubtreeIsolation) === null || _preexistingTrap$_set2 === void 0 || _preexistingTrap$_set2.call(preexistingTrap, true);
          }
          throw error;
        }
        return this;
      },
      deactivate: function deactivate(deactivateOptions) {
        if (!state.active) {
          return this;
        }
        var options = _objectSpread2({
          onDeactivate: config.onDeactivate,
          onPostDeactivate: config.onPostDeactivate,
          checkCanReturnFocus: config.checkCanReturnFocus
        }, deactivateOptions);
        clearTimeout(state.delayInitialFocusTimer);
        state.delayInitialFocusTimer = void 0;
        if (!state.paused) {
          trap._setSubtreeIsolation(false);
        }
        state.alreadySilent.clear();
        removeListeners();
        state.active = false;
        state.paused = false;
        updateObservedNodes();
        activeFocusTraps.deactivateTrap(trapStack, trap);
        var onDeactivate = getOption(options, "onDeactivate");
        var onPostDeactivate = getOption(options, "onPostDeactivate");
        var checkCanReturnFocus = getOption(options, "checkCanReturnFocus");
        var delayReturnFocus = getOption(options, "delayReturnFocus");
        var returnFocus = getOption(options, "returnFocus", "returnFocusOnDeactivate");
        onDeactivate === null || onDeactivate === void 0 || onDeactivate({
          trap
        });
        var completeDeactivation = function completeDeactivation2() {
          if (returnFocus) {
            _tryFocus(getReturnFocusNode(state.nodeFocusedBeforeActivation));
          }
          onPostDeactivate === null || onPostDeactivate === void 0 || onPostDeactivate({
            trap
          });
        };
        var finishDeactivation = function finishDeactivation2() {
          if (delayReturnFocus && returnFocus) {
            delay(completeDeactivation);
          } else {
            completeDeactivation();
          }
        };
        if (returnFocus && checkCanReturnFocus) {
          checkCanReturnFocus(getReturnFocusNode(state.nodeFocusedBeforeActivation)).then(finishDeactivation, finishDeactivation);
          return this;
        }
        finishDeactivation();
        return this;
      },
      pause: function pause(pauseOptions) {
        if (!state.active) {
          return this;
        }
        state.manuallyPaused = true;
        return this._setPausedState(true, pauseOptions);
      },
      unpause: function unpause(unpauseOptions) {
        if (!state.active) {
          return this;
        }
        state.manuallyPaused = false;
        if (trapStack[trapStack.length - 1] !== this) {
          return this;
        }
        return this._setPausedState(false, unpauseOptions);
      },
      updateContainerElements: function updateContainerElements(containerElements) {
        var elementsAsArray = [].concat(containerElements).filter(Boolean);
        state.containers = elementsAsArray.map(function(element) {
          return typeof element === "string" ? doc.querySelector(element) : element;
        });
        if (config.isolateSubtrees) {
          collectAdjacentElements(state.containers);
        }
        if (state.active) {
          updateTabbableNodes();
          if (!state.paused) {
            trap._setSubtreeIsolation(true);
          }
        }
        updateObservedNodes();
        return this;
      }
    };
    Object.defineProperties(trap, {
      _isManuallyPaused: {
        value: function value() {
          return state.manuallyPaused;
        }
      },
      _setPausedState: {
        value: function value(paused, options) {
          if (state.paused === paused) {
            return this;
          }
          state.paused = paused;
          if (paused) {
            var onPause = getOption(options, "onPause");
            var onPostPause = getOption(options, "onPostPause");
            onPause === null || onPause === void 0 || onPause({
              trap
            });
            removeListeners();
            trap._setSubtreeIsolation(false);
            updateObservedNodes();
            onPostPause === null || onPostPause === void 0 || onPostPause({
              trap
            });
          } else {
            var onUnpause = getOption(options, "onUnpause");
            var onPostUnpause = getOption(options, "onPostUnpause");
            onUnpause === null || onUnpause === void 0 || onUnpause({
              trap
            });
            var finishUnpause = /* @__PURE__ */ (function() {
              var _ref7 = _asyncToGenerator(/* @__PURE__ */ _regenerator().m(function _callee2() {
                return _regenerator().w(function(_context2) {
                  while (1) switch (_context2.n) {
                    case 0:
                      updateTabbableNodes();
                      _context2.n = 1;
                      return addListeners();
                    case 1:
                      trap._setSubtreeIsolation(true);
                      updateObservedNodes();
                      onPostUnpause === null || onPostUnpause === void 0 || onPostUnpause({
                        trap
                      });
                    case 2:
                      return _context2.a(2);
                  }
                }, _callee2);
              }));
              return function finishUnpause2() {
                return _ref7.apply(this, arguments);
              };
            })();
            finishUnpause();
          }
          return this;
        }
      },
      _setSubtreeIsolation: {
        value: function value(isEnabled) {
          if (config.isolateSubtrees) {
            state.adjacentElements.forEach(function(el) {
              var _el$getAttribute;
              if (isEnabled) {
                switch (config.isolateSubtrees) {
                  case "aria-hidden":
                    if (el.ariaHidden === "true" || ((_el$getAttribute = el.getAttribute("aria-hidden")) === null || _el$getAttribute === void 0 ? void 0 : _el$getAttribute.toLowerCase()) === "true") {
                      state.alreadySilent.add(el);
                    }
                    el.setAttribute("aria-hidden", "true");
                    break;
                  default:
                    if (el.inert || el.hasAttribute("inert")) {
                      state.alreadySilent.add(el);
                    }
                    el.setAttribute("inert", true);
                    break;
                }
              } else {
                if (state.alreadySilent.has(el)) ;
                else {
                  switch (config.isolateSubtrees) {
                    case "aria-hidden":
                      el.removeAttribute("aria-hidden");
                      break;
                    default:
                      el.removeAttribute("inert");
                      break;
                  }
                }
              }
            });
          }
        }
      }
    });
    trap.updateContainerElements(elements);
    return trap;
  };
  function useFocusTrap(target, options = {}) {
    let trap;
    const { immediate, ...focusTrapOptions } = options;
    const hasFocus = vue.ref(false);
    const isPaused = vue.ref(false);
    const activate = (opts) => trap && trap.activate(opts);
    const deactivate = (opts) => trap && trap.deactivate(opts);
    const pause = () => {
      if (trap) {
        trap.pause();
        isPaused.value = true;
      }
    };
    const unpause = () => {
      if (trap) {
        trap.unpause();
        isPaused.value = false;
      }
    };
    vue.watch(
      () => unrefElement(target),
      (el) => {
        if (!el)
          return;
        trap = createFocusTrap(el, {
          ...focusTrapOptions,
          onActivate() {
            hasFocus.value = true;
            if (options.onActivate)
              options.onActivate();
          },
          onDeactivate() {
            hasFocus.value = false;
            if (options.onDeactivate)
              options.onDeactivate();
          }
        });
        if (immediate)
          activate();
      },
      { flush: "post" }
    );
    tryOnScopeDispose(() => deactivate());
    return {
      hasFocus,
      isPaused,
      activate,
      deactivate,
      pause,
      unpause
    };
  }
  const uo = (e) => (...o) => {
    e && (e == null || e(...o), e = null);
  }, q$2 = () => {
  };
  function oe$1(e, o, l) {
    return e > l ? l : e < o ? o : e;
  }
  const we$2 = (e) => typeof e == "string";
  function fe$2(e, o) {
    var s;
    const l = ((s = $$1(e, o)) == null ? void 0 : s[0]) || o;
    e.push(l);
  }
  function $$1(e, o) {
    const l = e.indexOf(o);
    if (l !== -1)
      return e.splice(l, 1);
  }
  const co = {
    /**
     * @description Set `null | false` to disable teleport.
     * @default `'body'`
     * @example
     * ```js
     * teleportTo: '#modals'
     * ```
     */
    teleportTo: {
      type: [String, null, Boolean, Object],
      default: "body"
    },
    /**
     * @description An uniq name for the open/close a modal via vfm.open/vfm.close APIs.
     * @default `undefined`
     * @example Symbol: `Symbol('MyModal')`
     * @example String: `'AUniqString'`
     * @example Number: `300`
     */
    modalId: {
      type: [String, Number, Symbol],
      default: void 0
    },
    /**
     * @description Display the modal or not.
     * @default `undefined`
     * @example
     * ```js
     * const showModal = ref(false)
     * v-model="showModal"
     * ```
     */
    modelValue: {
      type: Boolean,
      default: void 0
    },
    /**
     * @description Render the modal via `if` or `show`.
     * @default `'if'`
     * @example
     * ```js
     * displayDirective: 'if'
     * ```
     * @example
     * ```js
     * displayDirective: 'show'
     * ```
     */
    displayDirective: {
      type: String,
      default: "if",
      validator: (e) => ["if", "show", "visible"].includes(e)
    },
    /**
     * @description Hide the overlay or not.
     * @default `undefined`
     * @example
     * ```js
     * hideOverlay="true"
     * ```
     */
    hideOverlay: {
      type: Boolean,
      default: void 0
    },
    /**
     * @description Customize the overlay behavior.
     */
    overlayBehavior: {
      type: String,
      default: "auto",
      validator: (e) => ["auto", "persist"].includes(e)
    },
    /**
     * @description Customize the overlay transition.
     * @default `undefined`
     */
    overlayTransition: {
      type: [String, Object],
      default: void 0
    },
    /**
     * @description Customize the content transition.
     * @default `undefined`
     */
    contentTransition: {
      type: [String, Object],
      default: void 0
    },
    /**
     * @description Bind class to vfm__overlay.
     * @default `undefined`
     */
    overlayClass: {
      type: void 0,
      default: void 0
    },
    /**
     * @description Bind class to vfm__content.
     * @default `undefined`
     */
    contentClass: {
      type: void 0,
      default: void 0
    },
    /**
     * @description Bind style to vfm__overlay.
     * @default `undefined`
     */
    overlayStyle: {
      type: [String, Object, Array],
      default: void 0
    },
    /**
     * @description Bind style to vfm__content.
     * @default `undefined`
     */
    contentStyle: {
      type: [String, Object, Array],
      default: void 0
    },
    /**
     * @description Is it allow to close the modal by clicking the overlay.
     * @default `true`
     */
    clickToClose: {
      type: Boolean,
      default: true
    },
    /**
     * @description Is it allow to close the modal by keypress `esc`.
     * @default `true`
     */
    escToClose: {
      type: Boolean,
      default: true
    },
    /**
     * @description Is it allow to click outside of the vfm__content when the modal is opened
     * @default `'non-interactive'`
     */
    background: {
      type: String,
      default: "non-interactive",
      validator: (e) => ["interactive", "non-interactive"].includes(e)
    },
    /**
     * @description
     * * Use `{ disabled: true }` to disable the focusTrap.
     * * Checkout the createOptions type here https://github.com/focus-trap/focus-trap for more.
     * @default `{ allowOutsideClick: true }`
     */
    focusTrap: {
      type: [Boolean, Object],
      default: () => ({
        allowOutsideClick: true
      })
    },
    /**
     * @description Lock body scroll or not when the modal is opened.
     * @default `true`
     */
    lockScroll: {
      type: Boolean,
      default: true
    },
    /**
     * @description Creates a padding-right when scroll is locked to prevent the page from jumping
     * @default `true`
     */
    reserveScrollBarGap: {
      type: Boolean,
      default: true
    },
    /**
     * @description Define how to increase the zIndex when there are nested modals
     * @default `({ index }) => 1000 + 2 * index`
     */
    zIndexFn: {
      type: Function,
      default: ({ index: e }) => 1e3 + 2 * e
    },
    /**
     * @description The direction of swiping to close the modal
     * @default `none`
     * @example
     * Set swipeToClose="none" to disable swiping to close
     * ```js
     * swipeToClose="none"
     * ```
     */
    swipeToClose: {
      type: String,
      default: "none",
      validator: (e) => ["none", "up", "right", "down", "left"].includes(e)
    },
    /**
     * @description Threshold for swipe to close
     * @default `0`
     */
    threshold: {
      type: Number,
      default: 0
    },
    /**
     * @description If set `:showSwipeBanner="true"`, only allow clicking `swipe-banner` slot to swipe to close
     * @default `undefined`
     * @example
     * ```js
     * swipeToClose="right"
     * :showSwipeBanner="true"
     * ```
     * ```html
     * <VueFinalModal
     *   ...
     *   swipeToClose="right"
     *   :showSwipeBanner="true"
     * >
     *   <template #swipe-banner>
     *     <div style="position: absolute; height: 100%; top: 0; left: 0; width: 10px;" />
     *   </template>
     *   ...modal content
     * </VueFinalModal>
     * ```
     */
    showSwipeBanner: {
      type: Boolean,
      default: void 0
    },
    /**
     * @description When set `:preventNavigationGestures="true"`, there will be two invisible bars for prevent navigation gestures including swiping back/forward on mobile webkit. For example: Safari mobile.
     * @default `undefined`
     * @example
     * Set preventNavigationGestures="true" to prevent Safari navigation gestures including swiping back/forward.
     * ```js
     * :preventNavigationGestures="true"
     * ```
     */
    preventNavigationGestures: {
      type: Boolean,
      default: void 0
    }
  };
  function Oe$2(e = false) {
    const o = vue.ref(e), l = vue.ref(o.value ? 0 : void 0);
    return [o, l, {
      beforeEnter() {
        l.value = 1;
      },
      afterEnter() {
        l.value = 0;
      },
      beforeLeave() {
        l.value = 3;
      },
      afterLeave() {
        l.value = 2;
      }
    }];
  }
  function fo(e, o) {
    const { modelValueLocal: l, onEntering: s, onEnter: u, onLeaving: c2, onLeave: a } = o, n = vue.ref(l.value), [t, r, m2] = Oe$2(n.value), [f2, M2, S2] = Oe$2(n.value), V2 = vue.computed(() => typeof e.contentTransition == "string" ? { name: e.contentTransition, appear: true } : { appear: true, ...e.contentTransition }), O2 = vue.computed(() => typeof e.overlayTransition == "string" ? { name: e.overlayTransition, appear: true } : { appear: true, ...e.overlayTransition }), E2 = vue.computed(
      () => (e.hideOverlay || M2.value === 2) && r.value === 2
      /* Leave */
    );
    vue.watch(
      E2,
      (k) => {
        k && (n.value = false);
      }
    ), vue.watch(r, (k) => {
      if (k === 1) {
        if (!n.value)
          return;
        s == null || s();
      } else if (k === 0) {
        if (!n.value)
          return;
        u == null || u();
      } else
        k === 3 ? c2 == null || c2() : k === 2 && (a == null || a());
    });
    async function w() {
      n.value = true, await vue.nextTick(), t.value = true, f2.value = true;
    }
    function D() {
      t.value = false, f2.value = false;
    }
    return {
      visible: n,
      contentVisible: t,
      contentListeners: m2,
      contentTransition: V2,
      overlayVisible: f2,
      overlayListeners: S2,
      overlayTransition: O2,
      enterTransition: w,
      leaveTransition: D
    };
  }
  function vo(e, o, l) {
    const { vfmRootEl: s, vfmContentEl: u, visible: c2, modelValueLocal: a } = l, n = vue.ref();
    function t() {
      c2.value && e.escToClose && (a.value = false);
    }
    function r(f2) {
      n.value = f2 == null ? void 0 : f2.target;
    }
    function m2() {
      var f2;
      n.value === s.value && (e.clickToClose ? a.value = false : ((f2 = u.value) == null || f2.focus(), o("clickOutside")));
    }
    return {
      onEsc: t,
      onMouseupRoot: m2,
      onMousedown: r
    };
  }
  function po(e, o, l) {
    let s = false;
    const { open: u, close: c2 } = l, a = vue.ref(false), n = {
      get value() {
        return a.value;
      },
      set value(r) {
        t(r);
      }
    };
    function t(r) {
      (r ? u() : c2()) ? (a.value = r, r !== e.modelValue && o("update:modelValue", r)) : (s = true, o("update:modelValue", !r), vue.nextTick(() => {
        s = false;
      }));
    }
    return vue.watch(() => e.modelValue, (r) => {
      s || (n.value = !!r);
    }), {
      modelValueLocal: n
    };
  }
  function yo(e, o) {
    if (e.focusTrap === false)
      return {
        focus() {
        },
        blur() {
        }
      };
    const { focusEl: l } = o, { hasFocus: s, activate: u, deactivate: c2 } = useFocusTrap(l, e.focusTrap);
    function a() {
      requestAnimationFrame(() => {
        u();
      });
    }
    function n() {
      s.value && c2();
    }
    return { focus: a, blur: n };
  }
  let be$2 = false;
  if (typeof window < "u") {
    const e = {
      get passive() {
        be$2 = true;
      }
    };
    window.addEventListener("testPassive", null, e), window.removeEventListener("testPassive", null, e);
  }
  const He$1 = typeof window < "u" && window.navigator && window.navigator.platform && (/iP(ad|hone|od)/.test(window.navigator.platform) || window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
  let j = [], le$1 = false, ne$2 = 0, je$1 = -1, W$2, X$1;
  const ho = (e) => {
    if (!e || e.nodeType !== Node.ELEMENT_NODE)
      return false;
    const o = window.getComputedStyle(e);
    return ["auto", "scroll"].includes(o.overflowY) && e.scrollHeight > e.clientHeight;
  }, mo = (e, o) => !(e.scrollTop === 0 && o < 0 || e.scrollTop + e.clientHeight + o >= e.scrollHeight && o > 0), wo = (e) => {
    const o = [];
    for (; e; ) {
      if (o.push(e), e.classList.contains("vfm"))
        return o;
      e = e.parentElement;
    }
    return o;
  }, bo = (e, o) => {
    let l = false;
    return wo(e).forEach((u) => {
      ho(u) && mo(u, o) && (l = true);
    }), l;
  }, Ne$1 = (e) => j.some(() => bo(e, -ne$2)), se$2 = (e) => {
    const o = e || window.event;
    return Ne$1(o.target) || o.touches.length > 1 ? true : (o.preventDefault && o.preventDefault(), false);
  }, To = (e) => {
    if (X$1 === void 0) {
      const o = !!e && e.reserveScrollBarGap === true, l = window.innerWidth - document.documentElement.clientWidth;
      if (o && l > 0) {
        const s = parseInt(getComputedStyle(document.body).getPropertyValue("padding-right"), 10);
        X$1 = document.body.style.paddingRight, document.body.style.paddingRight = `${s + l}px`;
      }
    }
    W$2 === void 0 && (W$2 = document.body.style.overflow, document.body.style.overflow = "hidden");
  }, So = () => {
    X$1 !== void 0 && (document.body.style.paddingRight = X$1, X$1 = void 0), W$2 !== void 0 && (document.body.style.overflow = W$2, W$2 = void 0);
  }, Mo = (e) => e ? e.scrollHeight - e.scrollTop <= e.clientHeight : false, go = (e, o) => (ne$2 = e.targetTouches[0].clientY - je$1, Ne$1(e.target) ? false : o && o.scrollTop === 0 && ne$2 > 0 || Mo(o) && ne$2 < 0 ? se$2(e) : (e.stopPropagation(), true)), Co = (e, o) => {
    if (!e) {
      console.error(
        "disableBodyScroll unsuccessful - targetElement must be provided when calling disableBodyScroll on IOS devices."
      );
      return;
    }
    if (j.some((s) => s.targetElement === e))
      return;
    const l = {
      targetElement: e,
      options: o || {}
    };
    j = [...j, l], He$1 ? (e.ontouchstart = (s) => {
      s.targetTouches.length === 1 && (je$1 = s.targetTouches[0].clientY);
    }, e.ontouchmove = (s) => {
      s.targetTouches.length === 1 && go(s, e);
    }, le$1 || (document.addEventListener("touchmove", se$2, be$2 ? { passive: false } : void 0), le$1 = true)) : To(o);
  }, ko = (e) => {
    if (!e) {
      console.error(
        "enableBodyScroll unsuccessful - targetElement must be provided when calling enableBodyScroll on IOS devices."
      );
      return;
    }
    j = j.filter((o) => o.targetElement !== e), He$1 ? (e.ontouchstart = null, e.ontouchmove = null, le$1 && j.length === 0 && (document.removeEventListener("touchmove", se$2, be$2 ? { passive: false } : void 0), le$1 = false)) : j.length || So();
  };
  function Vo(e, o) {
    const { lockScrollEl: l, modelValueLocal: s } = o;
    let u;
    vue.watch(l, (n) => {
      n && (u = n);
    }, { immediate: true }), vue.watch(() => e.lockScroll, (n) => {
      n ? a() : c2();
    }), vue.onBeforeUnmount(() => {
      c2();
    });
    function c2() {
      u && ko(u);
    }
    function a() {
      s.value && e.lockScroll && u && Co(u, {
        reserveScrollBarGap: e.reserveScrollBarGap,
        allowTouchMove: (n) => {
          for (; n && n !== document.body; ) {
            if (n.getAttribute("vfm-scroll-lock-ignore") !== null)
              return true;
            n = n.parentElement;
          }
          return false;
        }
      });
    }
    return {
      enableBodyScroll: c2,
      disableBodyScroll: a
    };
  }
  function Eo(e) {
    const o = vue.ref();
    function l(u) {
      var c2;
      o.value = (c2 = e.zIndexFn) == null ? void 0 : c2.call(e, { index: u <= -1 ? 0 : u });
    }
    function s() {
      o.value = void 0;
    }
    return {
      zIndex: o,
      refreshZIndex: l,
      resetZIndex: s
    };
  }
  const ve$2 = {
    beforeMount(e, { value: o }, { transition: l }) {
      e._vov = e.style.visibility === "hidden" ? "" : e.style.visibility, l && o ? l.beforeEnter(e) : G$1(e, o);
    },
    mounted(e, { value: o }, { transition: l }) {
      l && o && l.enter(e);
    },
    updated(e, { value: o, oldValue: l }, { transition: s }) {
      !o != !l && (s ? o ? (s.beforeEnter(e), G$1(e, true), s.enter(e)) : s.leave(e, () => {
        G$1(e, false);
      }) : G$1(e, o));
    },
    beforeUnmount(e, { value: o }) {
      G$1(e, o);
    }
  };
  function G$1(e, o) {
    e.style.visibility = o ? e._vov : "hidden";
  }
  const De$1 = (e) => {
    if (e instanceof MouseEvent) {
      const { clientX: o, clientY: l } = e;
      return { x: o, y: l };
    } else {
      const { clientX: o, clientY: l } = e.targetTouches[0];
      return { x: o, y: l };
    }
  };
  function Bo(e) {
    if (!e)
      return false;
    let o = false;
    const l = {
      get passive() {
        return o = true, false;
      }
    };
    return e.addEventListener("x", q$2, l), e.removeEventListener("x", q$2), o;
  }
  function Oo(e, {
    threshold: o = 0,
    onSwipeStart: l,
    onSwipe: s,
    onSwipeEnd: u,
    passive: c2 = true
  }) {
    const a = vue.reactive({ x: 0, y: 0 }), n = vue.reactive({ x: 0, y: 0 }), t = vue.computed(() => a.x - n.x), r = vue.computed(() => a.y - n.y), { max: m2, abs: f2 } = Math, M2 = vue.computed(
      () => m2(f2(t.value), f2(r.value)) >= o
    ), S2 = vue.ref(false), V2 = vue.computed(() => M2.value ? f2(t.value) > f2(r.value) ? t.value > 0 ? "left" : "right" : r.value > 0 ? "up" : "down" : "none"), O2 = (p2, h2) => {
      a.x = p2, a.y = h2;
    }, E2 = (p2, h2) => {
      n.x = p2, n.y = h2;
    };
    let w, D;
    function k(p2) {
      w.capture && !w.passive && p2.preventDefault();
      const { x: h2, y: R } = De$1(p2);
      O2(h2, R), E2(h2, R), l == null || l(p2), D = [
        useEventListener(e, "mousemove", P2, w),
        useEventListener(e, "touchmove", P2, w),
        useEventListener(e, "mouseup", i, w),
        useEventListener(e, "touchend", i, w),
        useEventListener(e, "touchcancel", i, w)
      ];
    }
    function P2(p2) {
      const { x: h2, y: R } = De$1(p2);
      E2(h2, R), !S2.value && M2.value && (S2.value = true), S2.value && (s == null || s(p2));
    }
    function i(p2) {
      S2.value && (u == null || u(p2, V2.value)), S2.value = false, D.forEach((h2) => h2());
    }
    let b2 = [];
    return vue.onMounted(() => {
      const p2 = Bo(window == null ? void 0 : window.document);
      c2 ? w = p2 ? { passive: true } : { capture: false } : w = p2 ? { passive: false, capture: true } : { capture: true }, b2 = [
        useEventListener(e, "mousedown", k, w),
        useEventListener(e, "touchstart", k, w)
      ];
    }), {
      isSwiping: S2,
      direction: V2,
      coordsStart: a,
      coordsEnd: n,
      lengthX: t,
      lengthY: r,
      stop: () => {
        b2.forEach((p2) => p2()), D.forEach((p2) => p2());
      }
    };
  }
  function Do(e, o) {
    const { vfmContentEl: l, modelValueLocal: s } = o, u = 0.1, c2 = 300, a = vue.ref(), n = vue.computed(() => {
      if (!(e.swipeToClose === void 0 || e.swipeToClose === "none"))
        return e.showSwipeBanner ? a.value : l.value;
    }), t = vue.ref(0), r = vue.ref(true);
    let m2 = q$2, f2 = true, M2, S2 = false;
    const { lengthX: V2, lengthY: O2, direction: E2, isSwiping: w } = Oo(n, {
      threshold: e.threshold,
      onSwipeStart(i) {
        m2 = useEventListener(document, "selectionchange", () => {
          var b2;
          r.value = (b2 = window.getSelection()) == null ? void 0 : b2.isCollapsed;
        }), M2 = (/* @__PURE__ */ new Date()).getTime(), S2 = P2(i == null ? void 0 : i.target);
      },
      onSwipe() {
        var i, b2, L, p2;
        if (S2 && r.value && E2.value === e.swipeToClose) {
          if (E2.value === "up") {
            const h2 = oe$1(Math.abs(O2.value || 0), 0, ((i = n.value) == null ? void 0 : i.offsetHeight) || 0) - (e.threshold || 0);
            t.value = h2;
          } else if (E2.value === "down") {
            const h2 = oe$1(Math.abs(O2.value || 0), 0, ((b2 = n.value) == null ? void 0 : b2.offsetHeight) || 0) - (e.threshold || 0);
            t.value = -h2;
          } else if (E2.value === "right") {
            const h2 = oe$1(Math.abs(V2.value || 0), 0, ((L = n.value) == null ? void 0 : L.offsetWidth) || 0) - (e.threshold || 0);
            t.value = -h2;
          } else if (E2.value === "left") {
            const h2 = oe$1(Math.abs(V2.value || 0), 0, ((p2 = n.value) == null ? void 0 : p2.offsetWidth) || 0) - (e.threshold || 0);
            t.value = h2;
          }
        }
      },
      onSwipeEnd(i, b2) {
        if (m2(), !r.value) {
          r.value = true;
          return;
        }
        const L = (/* @__PURE__ */ new Date()).getTime(), p2 = b2 === e.swipeToClose, h2 = (() => {
          var J2, Q2;
          if (b2 === "up" || b2 === "down")
            return Math.abs((O2 == null ? void 0 : O2.value) || 0) > u * (((J2 = n.value) == null ? void 0 : J2.offsetHeight) || 0);
          if (b2 === "left" || b2 === "right")
            return Math.abs((V2 == null ? void 0 : V2.value) || 0) > u * (((Q2 = n.value) == null ? void 0 : Q2.offsetWidth) || 0);
        })(), R = L - M2 <= c2;
        if (f2 && S2 && p2 && (h2 || R)) {
          s.value = false;
          return;
        }
        t.value = 0;
      }
    }), D = vue.computed(() => {
      if (e.swipeToClose === "none")
        return;
      const i = (() => {
        switch (e.swipeToClose) {
          case "up":
          case "down":
            return "translateY";
          case "left":
          case "right":
            return "translateX";
        }
      })();
      return {
        class: { "vfm-bounce-back": !w.value },
        style: { transform: `${i}(${-t.value}px)` }
      };
    });
    vue.watch(
      () => r.value,
      (i) => {
        i || (t.value = 0);
      }
    ), vue.watch(
      () => s.value,
      (i) => {
        i && (t.value = 0);
      }
    ), vue.watch(
      () => t.value,
      (i, b2) => {
        switch (e.swipeToClose) {
          case "down":
          case "right":
            f2 = i < b2;
            break;
          case "up":
          case "left":
            f2 = i > b2;
            break;
        }
      }
    );
    function k(i) {
      e.preventNavigationGestures && i.preventDefault();
    }
    function P2(i) {
      const b2 = i == null ? void 0 : i.tagName;
      if (!b2 || ["INPUT", "TEXTAREA"].includes(b2))
        return false;
      const L = (() => {
        switch (e.swipeToClose) {
          case "up":
            return (i == null ? void 0 : i.scrollTop) + (i == null ? void 0 : i.clientHeight) === (i == null ? void 0 : i.scrollHeight);
          case "left":
            return (i == null ? void 0 : i.scrollLeft) + (i == null ? void 0 : i.clientWidth) === (i == null ? void 0 : i.scrollWidth);
          case "down":
            return (i == null ? void 0 : i.scrollTop) === 0;
          case "right":
            return (i == null ? void 0 : i.scrollLeft) === 0;
          default:
            return false;
        }
      })();
      return i === n.value ? L : L && P2(i == null ? void 0 : i.parentElement);
    }
    return {
      vfmContentEl: l,
      swipeBannerEl: a,
      bindSwipe: D,
      onTouchStartSwipeBanner: k
    };
  }
  const Ye$1 = /* @__PURE__ */ Symbol("vfm");
  let H$2;
  const Lo = (e) => H$2 = e, Po = {
    install: q$2,
    modals: [],
    openedModals: [],
    openedModalOverlays: [],
    dynamicModals: [],
    modalsContainers: vue.ref([]),
    get: () => {
    },
    toggle: () => {
    },
    open: () => {
    },
    close: () => {
    },
    closeAll: () => Promise.allSettled([])
  }, Ao = () => vue.getCurrentInstance() && vue.inject(Ye$1, Po) || H$2;
  function zo() {
    const e = vue.shallowReactive([]), o = vue.shallowReactive([]), l = vue.shallowReactive([]), s = vue.shallowReactive([]), u = vue.ref([]), c2 = vue.markRaw({
      install(a) {
        a.provide(Ye$1, c2), a.config.globalProperties.$vfm = c2;
      },
      modals: e,
      openedModals: o,
      openedModalOverlays: l,
      dynamicModals: s,
      modalsContainers: u,
      get(a) {
        return e.find((n) => {
          var t, r;
          return ((r = (t = Z$2(n)) == null ? void 0 : t.value.modalId) == null ? void 0 : r.value) === a;
        });
      },
      toggle(a, n) {
        var r;
        const t = c2.get(a);
        return (r = Z$2(t)) == null ? void 0 : r.value.toggle(n);
      },
      open(a) {
        return c2.toggle(a, true);
      },
      close(a) {
        return c2.toggle(a, false);
      },
      closeAll() {
        return Promise.allSettled(
          o.reduce((a, n) => {
            const t = Z$2(n), r = t == null ? void 0 : t.value.toggle(false);
            return r && a.push(r), a;
          }, [])
        );
      }
    });
    return Lo(c2), c2;
  }
  function Z$2(e) {
    var o;
    return (o = e == null ? void 0 : e.exposed) == null ? void 0 : o.modalExposed;
  }
  const Io = vue.defineComponent({ inheritAttrs: false }), Ro = /* @__PURE__ */ vue.defineComponent({
    ...Io,
    __name: "VueFinalModal",
    props: co,
    emits: ["update:modelValue", "beforeOpen", "opened", "beforeClose", "closed", "clickOutside"],
    setup(e, { expose: o, emit: l }) {
      const s = e, u = l, c2 = vue.useAttrs(), a = vue.getCurrentInstance(), { modals: n, openedModals: t, openedModalOverlays: r } = K(), m2 = vue.ref(), f2 = vue.ref(), { focus: M2, blur: S2 } = yo(s, { focusEl: m2 }), { zIndex: V2, refreshZIndex: O2, resetZIndex: E2 } = Eo(s), { modelValueLocal: w } = po(s, u, { open: We2, close: Xe2 }), { enableBodyScroll: D, disableBodyScroll: k } = Vo(s, {
        lockScrollEl: m2,
        modelValueLocal: w
      });
      let P2 = q$2;
      const {
        visible: i,
        contentVisible: b2,
        contentListeners: L,
        contentTransition: p2,
        overlayVisible: h2,
        overlayListeners: R,
        overlayTransition: J2,
        enterTransition: Q2,
        leaveTransition: xe2
      } = fo(s, {
        modelValueLocal: w,
        onEntering() {
          vue.nextTick(() => {
            k(), M2();
          });
        },
        onEnter() {
          u("opened"), P2("opened");
        },
        onLeave() {
          $$1(t, a), E2(), D(), u("closed"), P2("closed");
        }
      }), { onEsc: ze2, onMouseupRoot: Ge2, onMousedown: Te2 } = vo(s, u, { vfmRootEl: m2, vfmContentEl: f2, visible: i, modelValueLocal: w }), {
        swipeBannerEl: $e2,
        bindSwipe: Ue2,
        onTouchStartSwipeBanner: Se2
      } = Do(s, { vfmContentEl: f2, modelValueLocal: w }), Me2 = vue.computed(() => a ? t.indexOf(a) : -1);
      vue.watch([() => s.zIndexFn, Me2], () => {
        i.value && O2(Me2.value);
      }), vue.onMounted(() => {
        fe$2(n, a);
      }), s.modelValue && (w.value = true);
      function We2() {
        let d = false;
        return u("beforeOpen", { stop: () => d = true }), d ? false : (fe$2(t, a), fe$2(r, a), ie2(), Q2(), true);
      }
      function Xe2() {
        let d = false;
        return u("beforeClose", { stop: () => d = true }), d ? false : ($$1(r, a), ie2(), S2(), xe2(), true);
      }
      function Ze2() {
        w.value = false;
      }
      vue.onBeforeUnmount(() => {
        D(), $$1(n, a), $$1(t, a), S2(), ie2();
      });
      async function ie2() {
        await vue.nextTick();
        const d = r.filter((y) => {
          var A;
          const T2 = Z$2(y);
          return (T2 == null ? void 0 : T2.value.overlayBehavior.value) === "auto" && !((A = T2 == null ? void 0 : T2.value.hideOverlay) != null && A.value);
        });
        d.forEach((y, T2) => {
          const A = Z$2(y);
          A != null && A.value && (A.value.overlayVisible.value = T2 === d.length - 1);
        });
      }
      const Ke2 = vue.toRef(() => s.modalId), ge2 = vue.toRef(() => s.hideOverlay), qe = vue.toRef(() => s.overlayBehavior), Je2 = vue.computed(() => ({
        modalId: Ke2,
        hideOverlay: ge2,
        overlayBehavior: qe,
        overlayVisible: h2,
        toggle(d) {
          return new Promise((y) => {
            P2 = uo((A) => y(A));
            const T2 = typeof d == "boolean" ? d : !w.value;
            w.value = T2;
          });
        }
      }));
      return o({
        modalExposed: Je2
      }), (d, y) => (vue.openBlock(), vue.createBlock(vue.Teleport, {
        to: d.teleportTo ? d.teleportTo : void 0,
        disabled: !d.teleportTo
      }, [
        d.displayDirective !== "if" || vue.unref(i) ? vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", vue.mergeProps({ key: 0 }, vue.unref(c2), {
          ref_key: "vfmRootEl",
          ref: m2,
          class: ["vfm vfm--fixed vfm--inset", { "vfm--prevent-none": d.background === "interactive" }],
          style: { zIndex: vue.unref(V2) },
          role: "dialog",
          "aria-modal": "true",
          onKeydown: y[7] || (y[7] = vue.withKeys(() => vue.unref(ze2)(), ["esc"])),
          onMouseup: y[8] || (y[8] = vue.withModifiers(() => vue.unref(Ge2)(), ["self"])),
          onMousedown: y[9] || (y[9] = vue.withModifiers((T2) => vue.unref(Te2)(T2), ["self"]))
        }), [
          ge2.value ? vue.createCommentVNode("", true) : (vue.openBlock(), vue.createBlock(vue.Transition, vue.mergeProps({ key: 0 }, vue.unref(J2), vue.toHandlers(vue.unref(R))), {
            default: vue.withCtx(() => [
              d.displayDirective !== "if" || vue.unref(h2) ? vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", {
                key: 0,
                class: vue.normalizeClass(["vfm__overlay vfm--overlay vfm--absolute vfm--inset vfm--prevent-none", d.overlayClass]),
                style: vue.normalizeStyle(d.overlayStyle),
                "aria-hidden": "true"
              }, null, 6)), [
                [vue.vShow, d.displayDirective !== "show" || vue.unref(h2)],
                [vue.unref(ve$2), d.displayDirective !== "visible" || vue.unref(h2)]
              ]) : vue.createCommentVNode("", true)
            ]),
            _: 1
          }, 16)),
          vue.createVNode(vue.Transition, vue.mergeProps(vue.unref(p2), vue.toHandlers(vue.unref(L))), {
            default: vue.withCtx(() => [
              d.displayDirective !== "if" || vue.unref(b2) ? vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", vue.mergeProps({
                key: 0,
                ref_key: "vfmContentEl",
                ref: f2,
                class: ["vfm__content vfm--outline-none", [d.contentClass, { "vfm--prevent-auto": d.background === "interactive" }]],
                style: d.contentStyle,
                tabindex: "0"
              }, vue.unref(Ue2), {
                onMousedown: y[6] || (y[6] = () => vue.unref(Te2)())
              }), [
                vue.renderSlot(d.$slots, "default", vue.normalizeProps(vue.guardReactiveProps({ close: Ze2 }))),
                d.showSwipeBanner ? (vue.openBlock(), vue.createElementBlock("div", {
                  key: 0,
                  ref_key: "swipeBannerEl",
                  ref: $e2,
                  class: "vfm-swipe-banner-container",
                  onTouchstart: y[2] || (y[2] = (T2) => vue.unref(Se2)(T2))
                }, [
                  vue.renderSlot(d.$slots, "swipe-banner", {}, () => [
                    vue.createElementVNode("div", {
                      class: "vfm-swipe-banner-back",
                      onTouchstart: y[0] || (y[0] = (T2) => d.swipeToClose === "left" && T2.preventDefault())
                    }, null, 32),
                    vue.createElementVNode("div", {
                      class: "vfm-swipe-banner-forward",
                      onTouchstart: y[1] || (y[1] = (T2) => d.swipeToClose === "right" && T2.preventDefault())
                    }, null, 32)
                  ])
                ], 544)) : !d.showSwipeBanner && d.preventNavigationGestures ? (vue.openBlock(), vue.createElementBlock("div", {
                  key: 1,
                  class: "vfm-swipe-banner-container",
                  onTouchstart: y[5] || (y[5] = (T2) => vue.unref(Se2)(T2))
                }, [
                  vue.createElementVNode("div", {
                    class: "vfm-swipe-banner-back",
                    onTouchstart: y[3] || (y[3] = (T2) => d.swipeToClose === "left" && T2.preventDefault())
                  }, null, 32),
                  vue.createElementVNode("div", {
                    class: "vfm-swipe-banner-forward",
                    onTouchstart: y[4] || (y[4] = (T2) => d.swipeToClose === "right" && T2.preventDefault())
                  }, null, 32)
                ], 32)) : vue.createCommentVNode("", true)
              ], 16)), [
                [vue.vShow, d.displayDirective !== "show" || vue.unref(b2)],
                [vue.unref(ve$2), d.displayDirective !== "visible" || vue.unref(b2)]
              ]) : vue.createCommentVNode("", true)
            ]),
            _: 3
          }, 16)
        ], 16)), [
          [vue.vShow, d.displayDirective !== "show" || vue.unref(i)],
          [vue.unref(ve$2), d.displayDirective !== "visible" || vue.unref(i)]
        ]) : vue.createCommentVNode("", true)
      ], 8, ["to", "disabled"]));
    }
  });
  function K() {
    const e = Ao();
    if (!e)
      throw new Error(
        `[Vue Final Modal]: getActiveVfm was called with no active Vfm. Did you forget to install vfm?
	const vfm = createVfm()
	app.use(vfm)
This will fail in production.`
      );
    return e;
  }
  function re$2(e) {
    return typeof e == "object" && e !== null ? "component" in e : false;
  }
  const jo = ["innerHTML"], Wo = /* @__PURE__ */ vue.defineComponent({
    __name: "ModalsContainer",
    setup(e) {
      const { modalsContainers: o, dynamicModals: l } = K(), s = /* @__PURE__ */ Symbol("ModalsContainer"), u = vue.computed(() => {
        var n;
        return s === ((n = o.value) == null ? void 0 : n[0]);
      });
      o.value.push(s), vue.onBeforeUnmount(() => {
        o.value = o.value.filter((n) => n !== s);
      });
      function c2(n) {
        var t, r, m2;
        (r = (t = l[n]) == null ? void 0 : t.resolveClosed) == null || r.call(t), (m2 = l[n]) != null && m2.keepAlive || l.splice(n, 1);
      }
      function a(n) {
        var t, r;
        (r = (t = l[n]) == null ? void 0 : t.resolveOpened) == null || r.call(t);
      }
      return (n, t) => u.value ? (vue.openBlock(true), vue.createElementBlock(vue.Fragment, { key: 0 }, vue.renderList(vue.unref(l), (r, m2) => (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(r.component), vue.mergeProps({
        key: r.id
      }, {
        displayDirective: r != null && r.keepAlive ? "show" : void 0,
        ...typeof r.attrs == "object" ? r.attrs : {}
      }, {
        modelValue: r.modelValue,
        "onUpdate:modelValue": (f2) => r.modelValue = f2,
        onClosed: () => c2(m2),
        onOpened: () => a(m2)
      }), vue.createSlots({ _: 2 }, [
        vue.renderList(r.slots, (f2, M2) => ({
          name: M2,
          fn: vue.withCtx(() => [
            vue.unref(we$2)(f2) ? (vue.openBlock(), vue.createElementBlock("div", {
              key: 0,
              innerHTML: f2
            }, null, 8, jo)) : vue.unref(re$2)(f2) ? (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(f2.component), vue.normalizeProps(vue.mergeProps({ key: 1 }, f2.attrs)), null, 16)) : (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(f2), { key: 2 }))
          ])
        }))
      ]), 1040, ["modelValue", "onUpdate:modelValue", "onClosed", "onOpened"]))), 128)) : vue.createCommentVNode("", true);
    }
  });
  const _export_sfc$1 = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$9 = {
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
  const _hoisted_1$a = { class: "anwp-border-bottom anwp-border-gray-500 bg-white d-flex align-items-center px-3 py-2 anwp-text-gray-700 anwp-font-semibold" };
  const _hoisted_2$a = ["xlink:href"];
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$a, [
      $props.icon ? (vue.openBlock(), vue.createElementBlock("svg", {
        key: 0,
        class: vue.normalizeClass(["anwp-icon anwp-icon--s16 mr-2", $props.iconClass])
      }, [
        vue.createElementVNode("use", { "xlink:href": $props.icon }, null, 8, _hoisted_2$a)
      ], 2)) : vue.createCommentVNode("", true),
      vue.renderSlot(_ctx.$slots, "default")
    ]);
  }
  const AppBlockHeader = /* @__PURE__ */ _export_sfc$1(_sfc_main$9, [["render", _sfc_render$8]]);
  const _sfc_main$8 = {
    name: "AppModalRoundDelete",
    components: {
      VueFinalModal: Ro
    },
    data() {
      return {
        l10n: Object.assign({}, window.sl_admin_l10n)
      };
    },
    computed: {
      ...mapStores(useTrStore)
    },
    methods: {
      deleteRound() {
        if (0 < this.trStore.modalData.deleteRoundIndex) {
          this.trStore.stages[this.trStore.activeStageIndex].rounds = this.trStore.stages[this.trStore.activeStageIndex].rounds.filter((r) => Number(r.id) !== this.trStore.modalData.deleteRoundId);
        }
        this.trStore.modals.deleteRound = false;
      }
    }
  };
  const _hoisted_1$9 = { class: "anwp-vfm-admin-modal__title" };
  const _hoisted_2$9 = { class: "my-0" };
  const _hoisted_3$9 = { class: "anwp-vfm-admin-modal__content" };
  const _hoisted_4$7 = { class: "anwp-text-center" };
  const _hoisted_5$7 = { class: "anwp-text-lg anwp-font-bold" };
  const _hoisted_6$6 = {
    key: 1,
    class: "anwp-bg-orange-100 anwp-border anwp-border-orange-800 p-3 anwp-text-sm anwp-text-orange-900 my-3"
  };
  const _hoisted_7$6 = { class: "anwp-vfm-admin-modal__actions" };
  const _hoisted_8$5 = { class: "d-flex flex-row-reverse" };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_vue_final_modal = vue.resolveComponent("vue-final-modal");
    return vue.openBlock(), vue.createBlock(_component_vue_final_modal, {
      modelValue: _ctx.trStore.modals.deleteRound,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => _ctx.trStore.modals.deleteRound = $event),
      "z-index-fn": () => 100060,
      "focus-trap": false,
      "teleport-to": false,
      "lock-scroll": false,
      onClosed: _cache[4] || (_cache[4] = ($event) => _ctx.trStore.modalData.deleteRoundIndex = ""),
      class: "anwp-vfm-admin-modal",
      "content-class": "anwp-vfm-admin-modal__wrapper anwp-vfm-admin-modal__wrapper--mini"
    }, {
      default: vue.withCtx(() => [
        vue.createElementVNode("button", {
          class: "anwp-vfm-admin-modal__close button d-flex align-items-center justify-content-center anwp-cursor-pointer border-0",
          onClick: _cache[0] || (_cache[0] = ($event) => _ctx.trStore.modals.deleteRound = false),
          type: "button"
        }, [..._cache[5] || (_cache[5] = [
          vue.createElementVNode("svg", { class: "anwp-icon d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-gray-600" }, [
            vue.createElementVNode("use", { "xlink:href": "#icon-x" })
          ], -1)
        ])]),
        vue.createElementVNode("div", _hoisted_1$9, [
          vue.createElementVNode("h4", _hoisted_2$9, vue.toDisplayString($data.l10n.confirm_delete), 1)
        ]),
        vue.createElementVNode("div", _hoisted_3$9, [
          vue.createElementVNode("div", _hoisted_4$7, [
            _ctx.trStore.modalData.deleteRoundIndex ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
              vue.createElementVNode("div", _hoisted_5$7, vue.toDisplayString($data.l10n.are_you_sure), 1),
              vue.createElementVNode("p", null, vue.toDisplayString($data.l10n.want_to_delete_round), 1)
            ], 64)) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_6$6, [..._cache[6] || (_cache[6] = [
              vue.createTextVNode(" Only empty rounds can be removed! ", -1),
              vue.createElementVNode("br", null, null, -1),
              vue.createTextVNode(" Please remove all connected groups and matchups first. ", -1)
            ])]))
          ])
        ]),
        vue.createElementVNode("div", _hoisted_7$6, [
          vue.createElementVNode("div", _hoisted_8$5, [
            vue.createElementVNode("button", {
              type: "button",
              class: "button button-secondary text-capitalize",
              onClick: _cache[1] || (_cache[1] = ($event) => _ctx.trStore.modals.deleteRound = false)
            }, "Close"),
            _ctx.trStore.modalData.deleteRoundIndex ? (vue.openBlock(), vue.createElementBlock("button", {
              key: 0,
              onClick: _cache[2] || (_cache[2] = vue.withModifiers(($event) => $options.deleteRound(), ["prevent"])),
              type: "button",
              class: "button button-secondary mx-2 text-capitalize anwp-border-red-600 anwp-text-red-600"
            }, " Delete Round ")) : vue.createCommentVNode("", true)
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]);
  }
  const AppModalRoundDelete = /* @__PURE__ */ _export_sfc$1(_sfc_main$8, [["render", _sfc_render$7]]);
  var _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$7 = {
    data() {
      return {
        innerValue: 1
      };
    },
    props: {
      modelValue: {
        type: Number
      },
      pageCount: {
        type: Number,
        required: true
      },
      initialPage: {
        type: Number,
        default: 1
      },
      forcePage: {
        type: Number
      },
      clickHandler: {
        type: Function,
        default: () => {
        }
      },
      pageRange: {
        type: Number,
        default: 3
      },
      marginPages: {
        type: Number,
        default: 1
      },
      prevText: {
        type: String,
        default: "Prev"
      },
      nextText: {
        type: String,
        default: "Next"
      },
      breakViewText: {
        type: String,
        default: "…"
      },
      containerClass: {
        type: String,
        default: "pagination"
      },
      pageClass: {
        type: String,
        default: "page-item"
      },
      pageLinkClass: {
        type: String,
        default: "page-link"
      },
      prevClass: {
        type: String,
        default: "page-item"
      },
      prevLinkClass: {
        type: String,
        default: "page-link"
      },
      nextClass: {
        type: String,
        default: "page-item"
      },
      nextLinkClass: {
        type: String,
        default: "page-link"
      },
      breakViewClass: {
        type: String
      },
      breakViewLinkClass: {
        type: String
      },
      activeClass: {
        type: String,
        default: "active"
      },
      disabledClass: {
        type: String,
        default: "disabled"
      },
      noLiSurround: {
        type: Boolean,
        default: false
      },
      firstLastButton: {
        type: Boolean,
        default: false
      },
      firstButtonText: {
        type: String,
        default: "First"
      },
      lastButtonText: {
        type: String,
        default: "Last"
      },
      hidePrevNext: {
        type: Boolean,
        default: false
      }
    },
    computed: {
      selected: {
        get: function() {
          return this.modelValue || this.innerValue;
        },
        set: function(newValue) {
          this.innerValue = newValue;
        }
      },
      pages: function() {
        let items = {};
        if (this.pageCount <= this.pageRange) {
          for (let index2 = 0; index2 < this.pageCount; index2++) {
            let page = {
              index: index2,
              content: index2 + 1,
              selected: index2 === this.selected - 1
            };
            items[index2] = page;
          }
        } else {
          const halfPageRange = Math.floor(this.pageRange / 2);
          let setPageItem = (index2) => {
            let page = {
              index: index2,
              content: index2 + 1,
              selected: index2 === this.selected - 1
            };
            items[index2] = page;
          };
          let setBreakView = (index2) => {
            let breakView = {
              disabled: true,
              breakView: true
            };
            items[index2] = breakView;
          };
          for (let i = 0; i < this.marginPages; i++) {
            setPageItem(i);
          }
          let selectedRangeLow = 0;
          if (this.selected - halfPageRange > 0) {
            selectedRangeLow = this.selected - 1 - halfPageRange;
          }
          let selectedRangeHigh = selectedRangeLow + this.pageRange - 1;
          if (selectedRangeHigh >= this.pageCount) {
            selectedRangeHigh = this.pageCount - 1;
            selectedRangeLow = selectedRangeHigh - this.pageRange + 1;
          }
          for (let i = selectedRangeLow; i <= selectedRangeHigh && i <= this.pageCount - 1; i++) {
            setPageItem(i);
          }
          if (selectedRangeLow > this.marginPages) {
            setBreakView(selectedRangeLow - 1);
          }
          if (selectedRangeHigh + 1 < this.pageCount - this.marginPages) {
            setBreakView(selectedRangeHigh + 1);
          }
          for (let i = this.pageCount - 1; i >= this.pageCount - this.marginPages; i--) {
            setPageItem(i);
          }
        }
        return items;
      }
    },
    methods: {
      handlePageSelected(selected) {
        if (this.selected === selected)
          return;
        this.innerValue = selected;
        this.$emit("update:modelValue", selected);
        this.clickHandler(selected);
      },
      prevPage() {
        if (this.selected <= 1)
          return;
        this.handlePageSelected(this.selected - 1);
      },
      nextPage() {
        if (this.selected >= this.pageCount)
          return;
        this.handlePageSelected(this.selected + 1);
      },
      firstPageSelected() {
        return this.selected === 1;
      },
      lastPageSelected() {
        return this.selected === this.pageCount || this.pageCount === 0;
      },
      selectFirstPage() {
        if (this.selected <= 1)
          return;
        this.handlePageSelected(1);
      },
      selectLastPage() {
        if (this.selected >= this.pageCount)
          return;
        this.handlePageSelected(this.pageCount);
      }
    },
    beforeMount() {
      this.innerValue = this.initialPage;
    },
    beforeUpdate() {
      if (this.forcePage === void 0)
        return;
      if (this.forcePage !== this.selected) {
        this.selected = this.forcePage;
      }
    }
  };
  const _hoisted_1$8 = ["tabindex", "innerHTML"];
  const _hoisted_2$8 = ["tabindex", "innerHTML"];
  const _hoisted_3$8 = ["onClick", "onKeyup"];
  const _hoisted_4$6 = ["tabindex", "innerHTML"];
  const _hoisted_5$6 = ["tabindex", "innerHTML"];
  const _hoisted_6$5 = ["innerHTML"];
  const _hoisted_7$5 = ["innerHTML"];
  const _hoisted_8$4 = ["onClick", "onKeyup"];
  const _hoisted_9$4 = ["innerHTML"];
  const _hoisted_10$4 = ["innerHTML"];
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    return !$props.noLiSurround ? (vue.openBlock(), vue.createElementBlock("ul", {
      key: 0,
      class: vue.normalizeClass($props.containerClass)
    }, [
      $props.firstLastButton ? (vue.openBlock(), vue.createElementBlock("li", {
        key: 0,
        class: vue.normalizeClass([$props.pageClass, $options.firstPageSelected() ? $props.disabledClass : ""])
      }, [
        vue.createElementVNode("a", {
          onClick: _cache[0] || (_cache[0] = ($event) => $options.selectFirstPage()),
          onKeyup: _cache[1] || (_cache[1] = vue.withKeys(($event) => $options.selectFirstPage(), ["enter"])),
          class: vue.normalizeClass($props.pageLinkClass),
          tabindex: $options.firstPageSelected() ? -1 : 0,
          innerHTML: $props.firstButtonText
        }, null, 42, _hoisted_1$8)
      ], 2)) : vue.createCommentVNode("", true),
      !($options.firstPageSelected() && $props.hidePrevNext) ? (vue.openBlock(), vue.createElementBlock("li", {
        key: 1,
        class: vue.normalizeClass([$props.prevClass, $options.firstPageSelected() ? $props.disabledClass : ""])
      }, [
        vue.createElementVNode("a", {
          onClick: _cache[2] || (_cache[2] = ($event) => $options.prevPage()),
          onKeyup: _cache[3] || (_cache[3] = vue.withKeys(($event) => $options.prevPage(), ["enter"])),
          class: vue.normalizeClass($props.prevLinkClass),
          tabindex: $options.firstPageSelected() ? -1 : 0,
          innerHTML: $props.prevText
        }, null, 42, _hoisted_2$8)
      ], 2)) : vue.createCommentVNode("", true),
      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.pages, (page) => {
        return vue.openBlock(), vue.createElementBlock("li", {
          key: page.index,
          class: vue.normalizeClass([$props.pageClass, page.selected ? $props.activeClass : "", page.disabled ? $props.disabledClass : "", page.breakView ? $props.breakViewClass : ""])
        }, [
          page.breakView ? (vue.openBlock(), vue.createElementBlock("a", {
            key: 0,
            class: vue.normalizeClass([$props.pageLinkClass, $props.breakViewLinkClass]),
            tabindex: "0"
          }, [
            vue.renderSlot(_ctx.$slots, "breakViewContent", {}, () => [
              vue.createTextVNode(vue.toDisplayString($props.breakViewText), 1)
            ])
          ], 2)) : page.disabled ? (vue.openBlock(), vue.createElementBlock("a", {
            key: 1,
            class: vue.normalizeClass($props.pageLinkClass),
            tabindex: "0"
          }, vue.toDisplayString(page.content), 3)) : (vue.openBlock(), vue.createElementBlock("a", {
            key: 2,
            onClick: ($event) => $options.handlePageSelected(page.index + 1),
            onKeyup: vue.withKeys(($event) => $options.handlePageSelected(page.index + 1), ["enter"]),
            class: vue.normalizeClass($props.pageLinkClass),
            tabindex: "0"
          }, vue.toDisplayString(page.content), 43, _hoisted_3$8))
        ], 2);
      }), 128)),
      !($options.lastPageSelected() && $props.hidePrevNext) ? (vue.openBlock(), vue.createElementBlock("li", {
        key: 2,
        class: vue.normalizeClass([$props.nextClass, $options.lastPageSelected() ? $props.disabledClass : ""])
      }, [
        vue.createElementVNode("a", {
          onClick: _cache[4] || (_cache[4] = ($event) => $options.nextPage()),
          onKeyup: _cache[5] || (_cache[5] = vue.withKeys(($event) => $options.nextPage(), ["enter"])),
          class: vue.normalizeClass($props.nextLinkClass),
          tabindex: $options.lastPageSelected() ? -1 : 0,
          innerHTML: $props.nextText
        }, null, 42, _hoisted_4$6)
      ], 2)) : vue.createCommentVNode("", true),
      $props.firstLastButton ? (vue.openBlock(), vue.createElementBlock("li", {
        key: 3,
        class: vue.normalizeClass([$props.pageClass, $options.lastPageSelected() ? $props.disabledClass : ""])
      }, [
        vue.createElementVNode("a", {
          onClick: _cache[6] || (_cache[6] = ($event) => $options.selectLastPage()),
          onKeyup: _cache[7] || (_cache[7] = vue.withKeys(($event) => $options.selectLastPage(), ["enter"])),
          class: vue.normalizeClass($props.pageLinkClass),
          tabindex: $options.lastPageSelected() ? -1 : 0,
          innerHTML: $props.lastButtonText
        }, null, 42, _hoisted_5$6)
      ], 2)) : vue.createCommentVNode("", true)
    ], 2)) : (vue.openBlock(), vue.createElementBlock("div", {
      key: 1,
      class: vue.normalizeClass($props.containerClass)
    }, [
      $props.firstLastButton ? (vue.openBlock(), vue.createElementBlock("a", {
        key: 0,
        onClick: _cache[8] || (_cache[8] = ($event) => $options.selectFirstPage()),
        onKeyup: _cache[9] || (_cache[9] = vue.withKeys(($event) => $options.selectFirstPage(), ["enter"])),
        class: vue.normalizeClass([$props.pageLinkClass, $options.firstPageSelected() ? $props.disabledClass : ""]),
        tabindex: "0",
        innerHTML: $props.firstButtonText
      }, null, 42, _hoisted_6$5)) : vue.createCommentVNode("", true),
      !($options.firstPageSelected() && $props.hidePrevNext) ? (vue.openBlock(), vue.createElementBlock("a", {
        key: 1,
        onClick: _cache[10] || (_cache[10] = ($event) => $options.prevPage()),
        onKeyup: _cache[11] || (_cache[11] = vue.withKeys(($event) => $options.prevPage(), ["enter"])),
        class: vue.normalizeClass([$props.prevLinkClass, $options.firstPageSelected() ? $props.disabledClass : ""]),
        tabindex: "0",
        innerHTML: $props.prevText
      }, null, 42, _hoisted_7$5)) : vue.createCommentVNode("", true),
      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.pages, (page) => {
        return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [
          page.breakView ? (vue.openBlock(), vue.createElementBlock("a", {
            key: page.index,
            class: vue.normalizeClass([$props.pageLinkClass, $props.breakViewLinkClass, page.disabled ? $props.disabledClass : ""]),
            tabindex: "0"
          }, [
            vue.renderSlot(_ctx.$slots, "breakViewContent", {}, () => [
              vue.createTextVNode(vue.toDisplayString($props.breakViewText), 1)
            ])
          ], 2)) : page.disabled ? (vue.openBlock(), vue.createElementBlock("a", {
            key: page.index,
            class: vue.normalizeClass([$props.pageLinkClass, page.selected ? $props.activeClass : "", $props.disabledClass]),
            tabindex: "0"
          }, vue.toDisplayString(page.content), 3)) : (vue.openBlock(), vue.createElementBlock("a", {
            key: page.index,
            onClick: ($event) => $options.handlePageSelected(page.index + 1),
            onKeyup: vue.withKeys(($event) => $options.handlePageSelected(page.index + 1), ["enter"]),
            class: vue.normalizeClass([$props.pageLinkClass, page.selected ? $props.activeClass : ""]),
            tabindex: "0"
          }, vue.toDisplayString(page.content), 43, _hoisted_8$4))
        ], 64);
      }), 256)),
      !($options.lastPageSelected() && $props.hidePrevNext) ? (vue.openBlock(), vue.createElementBlock("a", {
        key: 2,
        onClick: _cache[12] || (_cache[12] = ($event) => $options.nextPage()),
        onKeyup: _cache[13] || (_cache[13] = vue.withKeys(($event) => $options.nextPage(), ["enter"])),
        class: vue.normalizeClass([$props.nextLinkClass, $options.lastPageSelected() ? $props.disabledClass : ""]),
        tabindex: "0",
        innerHTML: $props.nextText
      }, null, 42, _hoisted_9$4)) : vue.createCommentVNode("", true),
      $props.firstLastButton ? (vue.openBlock(), vue.createElementBlock("a", {
        key: 3,
        onClick: _cache[14] || (_cache[14] = ($event) => $options.selectLastPage()),
        onKeyup: _cache[15] || (_cache[15] = vue.withKeys(($event) => $options.selectLastPage(), ["enter"])),
        class: vue.normalizeClass([$props.pageLinkClass, $options.lastPageSelected() ? $props.disabledClass : ""]),
        tabindex: "0",
        innerHTML: $props.lastButtonText
      }, null, 42, _hoisted_10$4)) : vue.createCommentVNode("", true)
    ], 2));
  }
  var Paginate = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6]]);
  const _sfc_main$6 = {
    name: "AppModalGroupManage",
    components: {
      VueFinalModal: Ro,
      paginate: Paginate
    },
    data() {
      return {
        l10n: Object.assign({}, window.sl_admin_l10n),
        pageNumber: 1,
        activeFilterAction: "",
        activeSearch: ""
      };
    },
    computed: {
      ...mapStores(useTrStore),
      teamsInModal() {
        let teams = Object.keys(this.trStore.teamsAll).filter((t) => !this.trStore.modalData.teamsGroup.teams.includes(Number(t))).map((t) => this.trStore.teamsAll[t]).sort((a, b2) => a.title.localeCompare(b2.title));
        if ("search_by_title" === this.activeFilterAction && "" !== this.activeSearch.trim()) {
          return teams.filter((p2) => p2.title.toLowerCase().includes(this.activeSearch.toLowerCase().trim()));
        } else if ("prev_round" === this.activeFilterAction) {
          const prevRoundIndex = this.trStore.activeStage.rounds.findIndex((r) => Number(r.id) === Number(this.trStore.modalData.teamsRound.id)) - 1;
          const prevRoundTeams = this.trStore.activeStage.rounds[prevRoundIndex].groups.flatMap(({ teams: teams2 }) => teams2);
          const currRoundTeams = this.trStore.activeStage.rounds[prevRoundIndex + 1].groups.flatMap(({ teams: teams2 }) => teams2);
          const availableTeams = prevRoundTeams.filter((t) => !currRoundTeams.includes(t));
          return teams.filter((t) => availableTeams.includes(Number(t.id)));
        } else if ("prev_stage" === this.activeFilterAction) {
          let prevStageTeams = [];
          this.trStore.stages[this.trStore.activeStageIndex - 1].rounds.forEach(({ groups }) => {
            prevStageTeams = [...prevStageTeams, ...groups.flatMap(({ teams: teams2 }) => teams2)];
          });
          const currRoundIndex = this.trStore.activeStage.rounds.findIndex((r) => Number(r.id) === Number(this.trStore.modalData.teamsRound.id));
          const currRoundTeams = this.trStore.activeStage.rounds[currRoundIndex].groups.flatMap(({ teams: teams2 }) => teams2);
          const availableTeams = prevStageTeams.filter((t) => !currRoundTeams.includes(t));
          return teams.filter((t) => availableTeams.includes(Number(t.id)));
        }
        return teams;
      },
      teamsInModalPages() {
        return this.teamsInModal.length ? Math.ceil(this.teamsInModal.length / 10) : 0;
      },
      teamsInModalPaginated() {
        if (!this.teamsInModal.length) {
          return [];
        }
        return this.teamsInModal.slice((this.pageNumber - 1) * 10, this.pageNumber * 10);
      },
      filterActions() {
        const actions = [
          { name: "All Teams", value: "" },
          { name: "Search By Title", value: "search_by_title" }
        ];
        if (this.trStore.activeStage.rounds.findIndex((r) => Number(r.id) === Number(this.trStore.modalData.teamsRound.id))) {
          actions.push({ name: "Previous Round", value: "prev_round" });
        }
        if (this.trStore.stages.findIndex((s) => s.stageId === this.trStore.activeStage.stageId)) {
          actions.push({ name: "Previous Stage", value: "prev_stage" });
        }
        return actions;
      }
    },
    methods: {
      resetActiveFilters() {
        this.pageNumber = 1;
        this.activeFilterAction = "";
        this.activeSearch = "";
      },
      deleteTeamFromGroup(teamId) {
        this.trStore.modalData.teamsGroup.teams = this.trStore.modalData.teamsGroup.teams.filter((tId) => Number(tId) !== Number(teamId));
      },
      addTeamToGroup(teamId) {
        this.trStore.modalData.teamsGroup.teams.push(teamId);
      },
      modalOpenGroupDeleteConfirm() {
        this.trStore.modals.deleteGroup = true;
      },
      deleteGroup() {
        this.trStore.modalData.teamsRound.groups = this.trStore.modalData.teamsRound.groups.filter((g2) => Number(g2.id) !== Number(this.trStore.modalData.teamsGroup.id));
        this.trStore.modals.deleteGroup = false;
        this.trStore.modals.groupManage = false;
      },
      onSelectedModalActions(selected) {
        this.pageNumber = 1;
        if ("search_by_title" === selected.value) {
          setTimeout(() => {
            this.$refs.modalSearch.focus();
          }, 0);
        }
      }
    }
  };
  const _hoisted_1$7 = { class: "anwp-vfm-admin-modal__title" };
  const _hoisted_2$7 = { class: "d-flex flex-column" };
  const _hoisted_3$7 = { class: "anwp-text-xs anwp-font-normal anwp-opacity-60 anwp-text-nowrap" };
  const _hoisted_4$5 = { class: "anwp-text-base anwp-leading-1" };
  const _hoisted_5$5 = { class: "anwp-vfm-admin-modal__content" };
  const _hoisted_6$4 = { class: "d-md-flex" };
  const _hoisted_7$4 = { class: "col-md-6 bg-light py-3" };
  const _hoisted_8$3 = { class: "my-2" };
  const _hoisted_9$3 = ["onClick"];
  const _hoisted_10$3 = ["src"];
  const _hoisted_11$3 = { class: "mr-2 anwp-leading-1" };
  const _hoisted_12$3 = { class: "col-md-6 py-0 anwp-h-min-300" };
  const _hoisted_13$3 = {
    key: 0,
    class: "anwp-bg-orange-100 anwp-border anwp-border-orange-800 p-3 anwp-text-orange-800 anwp-text-sm"
  };
  const _hoisted_14$3 = { class: "d-flex flex-column" };
  const _hoisted_15$3 = ["onClick"];
  const _hoisted_16$2 = ["src"];
  const _hoisted_17$2 = { class: "mr-2 anwp-leading-1" };
  const _hoisted_18$2 = { class: "anwp-vfm-admin-modal__actions" };
  const _hoisted_19$2 = { class: "d-flex" };
  const _hoisted_20$2 = { class: "anwp-vfm-admin-modal__title" };
  const _hoisted_21$2 = { class: "my-0" };
  const _hoisted_22$2 = { class: "anwp-vfm-admin-modal__content" };
  const _hoisted_23$2 = { class: "anwp-text-center" };
  const _hoisted_24$2 = { class: "anwp-text-lg anwp-font-bold" };
  const _hoisted_25$2 = { class: "anwp-vfm-admin-modal__actions" };
  const _hoisted_26$2 = { class: "d-flex flex-row-reverse" };
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_v_select = vue.resolveComponent("v-select");
    const _component_paginate = vue.resolveComponent("paginate");
    const _component_vue_final_modal = vue.resolveComponent("vue-final-modal");
    return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [
      vue.createVNode(_component_vue_final_modal, {
        modelValue: _ctx.trStore.modals.groupManage,
        "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => _ctx.trStore.modals.groupManage = $event),
        "z-index-fn": () => 100060,
        "focus-trap": false,
        "teleport-to": false,
        "lock-scroll": false,
        onBeforeOpen: _cache[9] || (_cache[9] = ($event) => $options.resetActiveFilters()),
        class: "anwp-vfm-admin-modal",
        "content-class": "anwp-vfm-admin-modal__wrapper anwp-vfm-admin-modal__wrapper--top"
      }, {
        default: vue.withCtx(() => [
          vue.createElementVNode("button", {
            class: "anwp-vfm-admin-modal__close button d-flex align-items-center justify-content-center anwp-cursor-pointer border-0",
            onClick: _cache[0] || (_cache[0] = ($event) => _ctx.trStore.modals.groupManage = false),
            type: "button"
          }, [..._cache[14] || (_cache[14] = [
            vue.createElementVNode("svg", { class: "anwp-icon d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-gray-600" }, [
              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
            ], -1)
          ])]),
          vue.createElementVNode("div", _hoisted_1$7, [
            vue.createElementVNode("div", _hoisted_2$7, [
              vue.createElementVNode("span", _hoisted_3$7, vue.toDisplayString("knockout" === _ctx.trStore.activeStage.stageSystem ? "Matchup" : "Group"), 1),
              vue.createElementVNode("span", _hoisted_4$5, vue.toDisplayString(_ctx.trStore.modalData.teamsGroup.title), 1)
            ])
          ]),
          vue.createElementVNode("div", _hoisted_5$5, [
            vue.createElementVNode("div", _hoisted_6$4, [
              vue.createElementVNode("div", _hoisted_7$4, [
                vue.createElementVNode("h4", _hoisted_8$3, " Teams in " + vue.toDisplayString("knockout" === _ctx.trStore.activeStage.stageSystem ? "Matchup" : "Group") + " (" + vue.toDisplayString(_ctx.trStore.modalData.teamsGroup.teams.length) + ") ", 1),
                (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.trStore.modalData.teamsGroup.teams, (teamId) => {
                  return vue.openBlock(), vue.createElementBlock("div", {
                    key: teamId,
                    class: "py-2 my-1 anwp-bg-gray-100 text-dark d-flex align-items-center anwp-h-min-40 anwp-border anwp-border-gray-400"
                  }, [
                    vue.createElementVNode("div", {
                      class: "anwp-cursor-pointer anwp-w-30 anwp-h-30 anwp-rounded mx-3 d-flex align-items-center justify-content-center anwp-border anwp-border-gray-500",
                      "aria-label": "reject team from group",
                      "data-microtip-position": "top-right",
                      role: "tooltip",
                      onClick: vue.withModifiers(($event) => $options.deleteTeamFromGroup(teamId), ["prevent"])
                    }, [..._cache[15] || (_cache[15] = [
                      vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s18 anwp-icon--octi anwp-text-red-800 anwp-fill-current" }, [
                        vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                      ], -1)
                    ])], 8, _hoisted_9$3),
                    _ctx.trStore.teamsAll[teamId]?.logo ? (vue.openBlock(), vue.createElementBlock("img", {
                      key: 0,
                      src: _ctx.trStore.teamsAll[teamId].logo,
                      alt: "team logo",
                      class: "mr-2 anwp-h-30 anwp-w-30 anwp-object-contain p-1 bg-white border rounded"
                    }, null, 8, _hoisted_10$3)) : vue.createCommentVNode("", true),
                    vue.createElementVNode("span", _hoisted_11$3, vue.toDisplayString(_ctx.trStore.teamsAll[teamId]?.title ? _ctx.trStore.teamsAll[teamId].title : teamId), 1)
                  ]);
                }), 128))
              ]),
              vue.createElementVNode("div", _hoisted_12$3, [
                "knockout" === _ctx.trStore.activeStage.stageSystem && _ctx.trStore.modalData.teamsGroup.teams.length > 1 ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_13$3, [..._cache[16] || (_cache[16] = [
                  vue.createTextVNode(" The maximum number of teams has been reached!", -1),
                  vue.createElementVNode("br", null, null, -1),
                  vue.createElementVNode("br", null, null, -1),
                  vue.createTextVNode(" The knockout tournament system allows only two teams per matchup. If you need more teams, switch to the group tournament system. ", -1)
                ])])) : (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 1 }, [
                  _cache[19] || (_cache[19] = vue.createElementVNode("h4", { class: "mb-1" }, "Filter Options", -1)),
                  vue.createVNode(_component_v_select, {
                    class: "anwp-w-min-200",
                    id: "anwp-sl-input-filter-options",
                    label: "name",
                    modelValue: $data.activeFilterAction,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.activeFilterAction = $event),
                    clearable: false,
                    filterable: false,
                    searchable: false,
                    "onOption:selected": _cache[2] || (_cache[2] = ($event) => $options.onSelectedModalActions($event)),
                    options: $options.filterActions,
                    reduce: (o) => o.value
                  }, null, 8, ["modelValue", "options", "reduce"]),
                  vue.withDirectives(vue.createElementVNode("div", null, [
                    _cache[17] || (_cache[17] = vue.createElementVNode("hr", null, null, -1)),
                    vue.createElementVNode("div", _hoisted_14$3, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        type: "text",
                        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $data.activeSearch = $event),
                        onInput: _cache[4] || (_cache[4] = ($event) => $data.pageNumber = 1),
                        class: "w-100",
                        ref: "modalSearch"
                      }, null, 544), [
                        [vue.vModelText, $data.activeSearch]
                      ])
                    ])
                  ], 512), [
                    [vue.vShow, "search_by_title" === $data.activeFilterAction]
                  ]),
                  _cache[20] || (_cache[20] = vue.createElementVNode("hr", null, null, -1)),
                  $options.teamsInModal.length ? (vue.openBlock(), vue.createBlock(_component_paginate, {
                    key: 0,
                    class: "anwp-user-select-none mb-2 mb-0",
                    modelValue: $data.pageNumber,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $data.pageNumber = $event),
                    "page-count": $options.teamsInModalPages,
                    "prev-text": "prev",
                    "next-text": "next",
                    "container-class": "anwp-pagination",
                    "page-class": "anwp-page-item",
                    "prev-class": "anwp-page-item",
                    "next-class": "anwp-page-item",
                    "next-link-class": "anwp-page-link",
                    "prev-link-class": "anwp-page-link",
                    "page-link-class": "anwp-page-link"
                  }, null, 8, ["modelValue", "page-count"])) : vue.createCommentVNode("", true),
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.teamsInModalPaginated, (team) => {
                    return vue.openBlock(), vue.createElementBlock("div", {
                      key: team.id,
                      class: "py-2 my-1 anwp-bg-gray-100 text-dark d-flex align-items-center anwp-h-min-40 anwp-border anwp-border-gray-400"
                    }, [
                      vue.createElementVNode("div", {
                        class: "anwp-cursor-pointer anwp-w-30 anwp-h-30 anwp-rounded mx-3 d-flex align-items-center justify-content-center anwp-border anwp-border-gray-500",
                        "aria-label": "add team to group",
                        "data-microtip-position": "top",
                        role: "tooltip",
                        onClick: vue.withModifiers(($event) => $options.addTeamToGroup(team.id), ["prevent"])
                      }, [..._cache[18] || (_cache[18] = [
                        vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s18 anwp-icon--octi anwp-fill-current anwp-text-blue-700" }, [
                          vue.createElementVNode("use", { "xlink:href": "#icon-plus" })
                        ], -1)
                      ])], 8, _hoisted_15$3),
                      team.logo ? (vue.openBlock(), vue.createElementBlock("img", {
                        key: 0,
                        src: team.logo,
                        alt: "team logo",
                        class: "mr-2 anwp-h-30 anwp-w-30 anwp-object-contain p-1 bg-white border rounded"
                      }, null, 8, _hoisted_16$2)) : vue.createCommentVNode("", true),
                      vue.createElementVNode("span", _hoisted_17$2, vue.toDisplayString(team.title), 1)
                    ]);
                  }), 128))
                ], 64))
              ])
            ])
          ]),
          vue.createElementVNode("div", _hoisted_18$2, [
            vue.createElementVNode("div", _hoisted_19$2, [
              _ctx.trStore.modalData.teamsRound.groups.length > 1 ? (vue.openBlock(), vue.createElementBlock("a", {
                key: 0,
                class: "text-decoration-none anwp-text-red-700",
                href: "#",
                onClick: _cache[6] || (_cache[6] = vue.withModifiers(($event) => $options.modalOpenGroupDeleteConfirm(), ["prevent"]))
              }, " Delete Group ")) : vue.createCommentVNode("", true),
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-secondary text-capitalize ml-auto",
                onClick: _cache[7] || (_cache[7] = ($event) => _ctx.trStore.modals.groupManage = false)
              }, "Close")
            ])
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      vue.createVNode(_component_vue_final_modal, {
        modelValue: _ctx.trStore.modals.deleteGroup,
        "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => _ctx.trStore.modals.deleteGroup = $event),
        "z-index-fn": () => 100080,
        "focus-trap": false,
        "teleport-to": false,
        "lock-scroll": false,
        class: "anwp-vfm-admin-modal",
        "content-class": "anwp-vfm-admin-modal__wrapper anwp-vfm-admin-modal__wrapper--mini"
      }, {
        default: vue.withCtx(() => [
          vue.createElementVNode("button", {
            class: "anwp-vfm-admin-modal__close button d-flex align-items-center justify-content-center anwp-cursor-pointer border-0",
            onClick: _cache[10] || (_cache[10] = ($event) => _ctx.trStore.modals.deleteGroup = false),
            type: "button"
          }, [..._cache[21] || (_cache[21] = [
            vue.createElementVNode("svg", { class: "anwp-icon d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-gray-600" }, [
              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
            ], -1)
          ])]),
          vue.createElementVNode("div", _hoisted_20$2, [
            vue.createElementVNode("h4", _hoisted_21$2, vue.toDisplayString($data.l10n.confirm_delete), 1)
          ]),
          vue.createElementVNode("div", _hoisted_22$2, [
            vue.createElementVNode("div", _hoisted_23$2, [
              vue.createElementVNode("div", _hoisted_24$2, vue.toDisplayString($data.l10n.are_you_sure), 1),
              vue.createElementVNode("p", null, " Do you really want to delete this " + vue.toDisplayString("knockout" === _ctx.trStore.activeStage.stageSystem ? "Matchup" : "Group") + "? It can break statistics if you have any games connected to it. ", 1)
            ])
          ]),
          vue.createElementVNode("div", _hoisted_25$2, [
            vue.createElementVNode("div", _hoisted_26$2, [
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-secondary text-capitalize",
                onClick: _cache[11] || (_cache[11] = ($event) => _ctx.trStore.modals.deleteGroup = false)
              }, "Close"),
              vue.createElementVNode("button", {
                onClick: _cache[12] || (_cache[12] = vue.withModifiers(($event) => $options.deleteGroup(), ["prevent"])),
                type: "button",
                class: "button button-secondary mx-2 text-capitalize anwp-border-red-600 anwp-text-red-600"
              }, " Delete Group ")
            ])
          ])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ], 64);
  }
  const AppModalGroupManage = /* @__PURE__ */ _export_sfc$1(_sfc_main$6, [["render", _sfc_render$5]]);
  const _sfc_main$5 = {
    name: "AppModalStageDelete",
    components: {
      VueFinalModal: Ro
    },
    data() {
      return {
        l10n: Object.assign({}, window.sl_admin_l10n)
      };
    },
    computed: {
      ...mapStores(useTrStore)
    },
    methods: {
      deleteStage() {
        if (!String(this.trStore.activeStageId).includes("temp")) {
          this.trStore.removedStages.push(this.trStore.activeStageId);
        }
        this.trStore.stages = this.trStore.stages.filter((s) => s.stageId !== this.trStore.activeStageId);
        this.trStore.modals.deleteStage = false;
        this.trStore.setActiveStage();
      }
    }
  };
  const _hoisted_1$6 = { class: "anwp-vfm-admin-modal__title" };
  const _hoisted_2$6 = { class: "my-0" };
  const _hoisted_3$6 = { class: "anwp-vfm-admin-modal__content" };
  const _hoisted_4$4 = { class: "anwp-text-center" };
  const _hoisted_5$4 = { class: "anwp-text-lg anwp-font-bold" };
  const _hoisted_6$3 = { class: "anwp-vfm-admin-modal__actions" };
  const _hoisted_7$3 = { class: "d-flex flex-row-reverse" };
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_vue_final_modal = vue.resolveComponent("vue-final-modal");
    return vue.openBlock(), vue.createBlock(_component_vue_final_modal, {
      modelValue: _ctx.trStore.modals.deleteStage,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => _ctx.trStore.modals.deleteStage = $event),
      "z-index-fn": () => 100060,
      "focus-trap": false,
      "teleport-to": false,
      "lock-scroll": false,
      class: "anwp-vfm-admin-modal",
      "content-class": "anwp-vfm-admin-modal__wrapper anwp-vfm-admin-modal__wrapper--mini"
    }, {
      default: vue.withCtx(() => [
        vue.createElementVNode("button", {
          class: "anwp-vfm-admin-modal__close button d-flex align-items-center justify-content-center anwp-cursor-pointer border-0",
          onClick: _cache[0] || (_cache[0] = ($event) => _ctx.trStore.modals.deleteStage = false),
          type: "button"
        }, [..._cache[4] || (_cache[4] = [
          vue.createElementVNode("svg", { class: "anwp-icon d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-gray-600" }, [
            vue.createElementVNode("use", { "xlink:href": "#icon-x" })
          ], -1)
        ])]),
        vue.createElementVNode("div", _hoisted_1$6, [
          vue.createElementVNode("h4", _hoisted_2$6, vue.toDisplayString($data.l10n.confirm_delete), 1)
        ]),
        vue.createElementVNode("div", _hoisted_3$6, [
          vue.createElementVNode("div", _hoisted_4$4, [
            vue.createElementVNode("div", _hoisted_5$4, vue.toDisplayString($data.l10n.are_you_sure), 1),
            _cache[5] || (_cache[5] = vue.createElementVNode("p", null, "Do you really want to delete the Tournament Stage with all its rounds and groups/matchups?", -1))
          ])
        ]),
        vue.createElementVNode("div", _hoisted_6$3, [
          vue.createElementVNode("div", _hoisted_7$3, [
            vue.createElementVNode("button", {
              type: "button",
              class: "button button-secondary text-capitalize",
              onClick: _cache[1] || (_cache[1] = ($event) => _ctx.trStore.modals.deleteStage = false)
            }, "Close"),
            vue.createElementVNode("button", {
              onClick: _cache[2] || (_cache[2] = vue.withModifiers(($event) => $options.deleteStage(), ["prevent"])),
              type: "button",
              class: "button button-secondary mx-2 text-capitalize anwp-border-red-600 anwp-text-red-600"
            }, " Delete Stage ")
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]);
  }
  const AppModalStageDelete = /* @__PURE__ */ _export_sfc$1(_sfc_main$5, [["render", _sfc_render$4]]);
  const _sfc_main$4 = {
    name: "AppStage",
    components: {
      AppBlockHeader,
      VueFinalModal: Ro,
      AppModalRoundDelete,
      AppModalGroupManage,
      AppModalStageDelete
    },
    data() {
      return {
        l10n: Object.assign({}, window.sl_admin_l10n)
      };
    },
    computed: {
      ...mapStores(useTrStore),
      stage() {
        return this.trStore.activeStage;
      }
    },
    methods: {
      addNewGroup(roundId) {
        let roundIndex = this.stage.rounds.findIndex((r) => Number(r.id) === Number(roundId));
        const newGroup = {
          id: Number(this.stage.nextIdGroup),
          title: "#" + this.stage.nextIdGroup,
          round: Number(roundId),
          teams: []
        };
        this.trStore.stages[this.trStore.activeStageIndex].rounds[roundIndex].groups.push(newGroup);
        this.trStore.incrementGroupId();
      },
      addNewRound() {
        const newRound = {
          id: Number(this.stage.nextIdRound),
          title: "Round #" + Number(this.stage.nextIdRound),
          groups: []
        };
        this.trStore.stages[this.trStore.activeStageIndex].rounds.push(newRound);
        this.addNewGroup(this.stage.nextIdRound);
        this.trStore.incrementRoundId();
      },
      modalOpenRoundDeleteConfirm(roundIndex, roundId) {
        this.trStore.modalData.deleteRoundIndex = roundIndex;
        this.trStore.modalData.deleteRoundId = roundId;
        this.trStore.modals.deleteRound = true;
      },
      openGroupManageModal(round, group) {
        this.trStore.modalData.teamsRound = round;
        this.trStore.modalData.teamsGroup = group;
        this.trStore.modals.groupManage = true;
      }
    }
  };
  const _hoisted_1$5 = {
    key: 0,
    class: "anwp-border anwp-border-gray-500 bg-white p-3 pb-4 d-sm-flex flex-wrap align-items-start anwp-sl-stage-tab__content"
  };
  const _hoisted_2$5 = { class: "d-flex flex-column mb-4 m-sm-2 px-2" };
  const _hoisted_3$5 = {
    class: "mb-1 anwp-text-gray-800",
    for: "stage-title"
  };
  const _hoisted_4$3 = { class: "ml-auto mt-n2" };
  const _hoisted_5$3 = { class: "d-flex flex-column mb-4 m-sm-2 px-2" };
  const _hoisted_6$2 = {
    class: "mb-1 anwp-text-gray-800",
    for: "stage-tournament-system"
  };
  const _hoisted_7$2 = { value: "group" };
  const _hoisted_8$2 = { value: "knockout" };
  const _hoisted_9$2 = { class: "d-flex flex-column mb-4 m-sm-2 px-2" };
  const _hoisted_10$2 = {
    class: "mb-1 anwp-text-gray-800",
    for: "stage-stage-status"
  };
  const _hoisted_11$2 = { value: "official" };
  const _hoisted_12$2 = { value: "friendly" };
  const _hoisted_13$2 = {
    key: 0,
    class: "anwp-font-semibold w-100 py-1 px-2 anwp-bg-gray-200 d-flex"
  };
  const _hoisted_14$2 = ["onUpdate:modelValue"];
  const _hoisted_15$2 = ["onClick"];
  const _hoisted_16$1 = { class: "p-3 d-flex flex-row flex-wrap" };
  const _hoisted_17$1 = { class: "d-flex align-items-center py-1 mx-n2 anwp-border-bottom anwp-border-gray-400 anwp-bg-gray-200 anwp-text-gray-800" };
  const _hoisted_18$1 = ["onUpdate:modelValue"];
  const _hoisted_19$1 = {
    class: "ml-4 anwp-bg-gray-400 rounded-circle px-2 mr-2",
    "aria-label": "number of teams",
    "data-microtip-position": "top",
    role: "tooltip"
  };
  const _hoisted_20$1 = ["onClick"];
  const _hoisted_21$1 = ["src"];
  const _hoisted_22$1 = { class: "mr-2 anwp-leading-1" };
  const _hoisted_23$1 = { class: "d-flex w-100 mt-auto" };
  const _hoisted_24$1 = { class: "ml-auto" };
  const _hoisted_25$1 = { class: "anwp-border anwp-border-gray-400 m-2 p-2 anwp-w-250 d-flex align-items-center justify-content-center anwp-h-min-140" };
  const _hoisted_26$1 = ["onClick"];
  const _hoisted_27 = { class: "d-flex w-100" };
  const _hoisted_28 = { class: "ml-auto pr-1" };
  const _hoisted_29 = { class: "d-flex flex-wrap w-100 align-items-end" };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_draggable = vue.resolveComponent("draggable");
    const _component_app_modal_round_delete = vue.resolveComponent("app-modal-round-delete");
    const _component_app_modal_group_manage = vue.resolveComponent("app-modal-group-manage");
    const _component_app_modal_stage_delete = vue.resolveComponent("app-modal-stage-delete");
    return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [
      $options.stage ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_1$5, [
        vue.createElementVNode("div", _hoisted_2$5, [
          vue.createElementVNode("label", _hoisted_3$5, vue.toDisplayString($data.l10n.stage_title), 1),
          vue.withDirectives(vue.createElementVNode("input", {
            type: "text",
            id: "stage-title",
            class: "anwp-w-300",
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.trStore.stages[_ctx.trStore.activeStageIndex].stageTitle = $event)
          }, null, 512), [
            [vue.vModelText, _ctx.trStore.stages[_ctx.trStore.activeStageIndex].stageTitle]
          ])
        ]),
        vue.createElementVNode("div", _hoisted_4$3, "Stage ID: " + vue.toDisplayString($options.stage.stageId), 1),
        _cache[12] || (_cache[12] = vue.createElementVNode("div", { class: "w-100" }, null, -1)),
        vue.createElementVNode("div", _hoisted_5$3, [
          vue.createElementVNode("label", _hoisted_6$2, vue.toDisplayString($data.l10n.tournament_system), 1),
          vue.withDirectives(vue.createElementVNode("select", {
            id: "stage-tournament-system",
            class: "anwp-w-min-150",
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.trStore.stages[_ctx.trStore.activeStageIndex].stageSystem = $event)
          }, [
            vue.createElementVNode("option", _hoisted_7$2, vue.toDisplayString($data.l10n.group), 1),
            vue.createElementVNode("option", _hoisted_8$2, vue.toDisplayString($data.l10n.knockout), 1)
          ], 512), [
            [vue.vModelSelect, _ctx.trStore.stages[_ctx.trStore.activeStageIndex].stageSystem]
          ])
        ]),
        vue.createElementVNode("div", _hoisted_9$2, [
          vue.createElementVNode("label", _hoisted_10$2, vue.toDisplayString($data.l10n.stage_status), 1),
          vue.withDirectives(vue.createElementVNode("select", {
            id: "stage-stage-status",
            class: "anwp-w-min-150",
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => _ctx.trStore.stages[_ctx.trStore.activeStageIndex].stageStatus = $event)
          }, [
            vue.createElementVNode("option", _hoisted_11$2, vue.toDisplayString($data.l10n.official), 1),
            vue.createElementVNode("option", _hoisted_12$2, vue.toDisplayString($data.l10n.friendly), 1)
          ], 512), [
            [vue.vModelSelect, _ctx.trStore.stages[_ctx.trStore.activeStageIndex].stageStatus]
          ])
        ]),
        _cache[13] || (_cache[13] = vue.createElementVNode("div", { class: "w-100 my-3" }, null, -1)),
        _cache[14] || (_cache[14] = vue.createElementVNode("div", { class: "anwp-font-semibold anwp-text-sm w-100 py-2 px-3 anwp-bg-gray-400 mx-sm-3" }, "Stage Rounds", -1)),
        (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.trStore.stages[_ctx.trStore.activeStageIndex].rounds, (round, roundIndex) => {
          return vue.openBlock(), vue.createElementBlock("div", {
            key: round.id,
            class: "anwp-bg-gray-100 anwp-border anwp-border-gray-300 w-100 mt-3 mx-3"
          }, [
            "knockout" === $options.stage.stageSystem ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_13$2, [
              _cache[6] || (_cache[6] = vue.createElementVNode("svg", { class: "anwp-icon mr-2" }, [
                vue.createElementVNode("use", { "xlink:href": "#icon-git-compare" })
              ], -1)),
              vue.withDirectives(vue.createElementVNode("input", {
                type: "text",
                "onUpdate:modelValue": ($event) => _ctx.trStore.stages[_ctx.trStore.activeStageIndex].rounds[roundIndex].title = $event
              }, null, 8, _hoisted_14$2), [
                [vue.vModelText, _ctx.trStore.stages[_ctx.trStore.activeStageIndex].rounds[roundIndex].title]
              ]),
              _ctx.trStore.activeStage.rounds.length > 1 && roundIndex >= 1 ? (vue.openBlock(), vue.createElementBlock("button", {
                key: 0,
                onClick: vue.withModifiers(($event) => $options.modalOpenRoundDeleteConfirm(roundIndex, round.id), ["prevent"]),
                "aria-label": "remove round",
                "data-microtip-position": "top",
                role: "tooltip",
                type: "button",
                class: "px-2 d-flex align-items-center ml-auto anwp-cursor-pointer"
              }, [..._cache[5] || (_cache[5] = [
                vue.createElementVNode("svg", { class: "anwp-icon anwp-fill-current anwp-text-red-800" }, [
                  vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                ], -1)
              ])], 8, _hoisted_15$2)) : vue.createCommentVNode("", true)
            ])) : vue.createCommentVNode("", true),
            vue.createElementVNode("div", _hoisted_16$1, [
              vue.createVNode(_component_draggable, {
                modelValue: round.groups,
                "onUpdate:modelValue": ($event) => round.groups = $event,
                class: "d-flex flex-row flex-wrap",
                handle: ".anwp-drag-handler",
                "force-fallback": true,
                "item-key": "id"
              }, {
                default: vue.withCtx(() => [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(round.groups, (group) => {
                    return vue.openBlock(), vue.createElementBlock("div", {
                      key: group.id,
                      class: "anwp-border anwp-border-gray-400 m-2 py-0 px-2 d-flex flex-column bg-white anwp-w-300"
                    }, [
                      vue.createElementVNode("div", _hoisted_17$1, [
                        _cache[8] || (_cache[8] = vue.createElementVNode("div", { class: "anwp-drag-handler anwp-w-30 anwp-text-center pt-1 px-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 anwp-icon--octi mr-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.withDirectives(vue.createElementVNode("input", {
                          class: "ml-3 anwp-w-110 mr-auto",
                          type: "text",
                          "onUpdate:modelValue": ($event) => group.title = $event
                        }, null, 8, _hoisted_18$1), [
                          [vue.vModelText, group.title]
                        ]),
                        vue.createElementVNode("div", _hoisted_19$1, vue.toDisplayString(group.teams.length), 1),
                        vue.createElementVNode("a", {
                          href: "#",
                          onClick: vue.withModifiers(($event) => $options.openGroupManageModal(round, group), ["prevent"]),
                          "aria-label": "add/remove teams",
                          "data-microtip-position": "top",
                          role: "tooltip",
                          class: "anwp-border-left anwp-border-gray-400 py-1 px-2 d-flex align-items-center flex-shrink-1"
                        }, [..._cache[7] || (_cache[7] = [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi anwp-icon--s18 mx-1" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-gear" })
                          ], -1)
                        ])], 8, _hoisted_20$1)
                      ]),
                      vue.createVNode(_component_draggable, {
                        modelValue: group.teams,
                        "onUpdate:modelValue": ($event) => group.teams = $event,
                        class: "p-2",
                        group: `group-${group.id}`,
                        handle: ".anwp-drag-handler2",
                        "force-fallback": true,
                        "item-key": ((item) => group.teams.indexOf(item))
                      }, {
                        default: vue.withCtx(() => [
                          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(group.teams, (teamId, teamIdx) => {
                            return vue.openBlock(), vue.createElementBlock("div", {
                              key: teamId + "-" + teamIdx,
                              class: "py-2 my-1 anwp-bg-gray-100 text-dark d-flex align-items-center anwp-h-min-40 anwp-border anwp-border-gray-400"
                            }, [
                              _cache[9] || (_cache[9] = vue.createElementVNode("div", { class: "anwp-drag-handler2 anwp-w-30 anwp-text-center pt-1 px-2 mr-3 anwp-cursor-move" }, [
                                vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 anwp-icon--octi mr-0" }, [
                                  vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                                ])
                              ], -1)),
                              _ctx.trStore.teamsAll[teamId]?.logo ? (vue.openBlock(), vue.createElementBlock("img", {
                                key: 0,
                                src: _ctx.trStore.teamsAll[teamId].logo,
                                alt: "team logo",
                                class: "mr-2 anwp-h-30 anwp-w-30 anwp-object-contain p-1 bg-white border rounded"
                              }, null, 8, _hoisted_21$1)) : vue.createCommentVNode("", true),
                              vue.createElementVNode("span", _hoisted_22$1, vue.toDisplayString(_ctx.trStore.teamsAll[teamId]?.title ? _ctx.trStore.teamsAll[teamId].title : teamId), 1)
                            ]);
                          }), 128))
                        ]),
                        _: 2
                      }, 1032, ["modelValue", "onUpdate:modelValue", "group", "item-key"]),
                      vue.createElementVNode("div", _hoisted_23$1, [
                        vue.createElementVNode("span", _hoisted_24$1, "Group ID: " + vue.toDisplayString(group.id), 1)
                      ])
                    ]);
                  }), 128))
                ]),
                _: 2
              }, 1032, ["modelValue", "onUpdate:modelValue"]),
              vue.createElementVNode("div", _hoisted_25$1, [
                vue.createElementVNode("button", {
                  type: "button",
                  class: "button button-secondary d-flex align-items-center",
                  onClick: vue.withModifiers(($event) => $options.addNewGroup(round.id), ["prevent"])
                }, [
                  _cache[10] || (_cache[10] = vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s18 anwp-icon--octi mr-2" }, [
                    vue.createElementVNode("use", { "xlink:href": "#icon-plus" })
                  ], -1)),
                  vue.createTextVNode(" Add New " + vue.toDisplayString("knockout" === $options.stage.stageSystem ? "Matchup" : "Group"), 1)
                ], 8, _hoisted_26$1)
              ])
            ]),
            vue.createElementVNode("div", _hoisted_27, [
              vue.createElementVNode("span", _hoisted_28, "Round ID: " + vue.toDisplayString(round.id), 1)
            ])
          ]);
        }), 128)),
        _cache[15] || (_cache[15] = vue.createElementVNode("div", { class: "w-100 my-2" }, null, -1)),
        vue.createElementVNode("div", _hoisted_29, [
          "knockout" === $options.stage.stageSystem ? (vue.openBlock(), vue.createElementBlock("button", {
            key: 0,
            type: "button",
            class: "button mx-3 my-2 d-flex align-items-center",
            onClick: _cache[3] || (_cache[3] = vue.withModifiers(($event) => $options.addNewRound(), ["prevent"]))
          }, [..._cache[11] || (_cache[11] = [
            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s16 mr-2" }, [
              vue.createElementVNode("use", { "xlink:href": "#icon-git-compare" })
            ], -1),
            vue.createTextVNode(" Add New Round ", -1)
          ])])) : vue.createCommentVNode("", true),
          _ctx.trStore.stages.length > 1 ? (vue.openBlock(), vue.createElementBlock("a", {
            key: 1,
            class: "ml-auto anwp-text-red-700 mr-3",
            href: "#",
            onClick: _cache[4] || (_cache[4] = vue.withModifiers(($event) => {
              _ctx.trStore.modals.deleteStage = true;
            }, ["prevent"]))
          }, " Delete Stage ")) : vue.createCommentVNode("", true)
        ])
      ])) : vue.createCommentVNode("", true),
      vue.createVNode(_component_app_modal_round_delete),
      vue.createVNode(_component_app_modal_group_manage),
      vue.createVNode(_component_app_modal_stage_delete)
    ], 64);
  }
  const AppStage = /* @__PURE__ */ _export_sfc$1(_sfc_main$4, [["render", _sfc_render$3]]);
  const _sfc_main$3 = {
    name: "AppStages",
    components: {
      AppStage
    },
    data() {
      return {
        isSubmitting: false
      };
    },
    created() {
      this.trStore.setActiveStage();
    },
    computed: {
      ...mapStores(useTrStore),
      stages: {
        get() {
          return this.trStore.stages;
        },
        set(newOrder) {
          this.trStore.stages = newOrder;
        }
      },
      readyToSaveStages() {
        return !!(this.trStore.tournamentTitle && this.trStore.seasonId && this.trStore.leagueId);
      }
    },
    methods: {
      addNewStage() {
        const stageId = `temp-${this.trStore.stages.length}-${(/* @__PURE__ */ new Date()).valueOf()}`;
        const newStage = {
          stageTitle: "",
          stageId,
          stageStatus: "official",
          stageSystem: "group",
          nextIdGroup: 2,
          nextIdRound: 2,
          rounds: [{
            id: 1,
            title: "Round #1",
            groups: [
              {
                id: 1,
                title: "#1",
                round: 1,
                teams: []
              }
            ]
          }]
        };
        this.trStore.stages.push(newStage);
        this.trStore.addedStages.push(stageId);
        this.trStore.setActiveStage();
      },
      submitStagesForm() {
        setTimeout(() => {
          this.isSubmitting = true;
        }, 0);
        return true;
      }
    }
  };
  const _hoisted_1$4 = {
    class: "anwp-overflow-auto mt-2",
    style: { marginBottom: "-1px" }
  };
  const _hoisted_2$4 = { class: "d-flex mt-4" };
  const _hoisted_3$4 = ["onClick"];
  const _hoisted_4$2 = { class: "d-flex flex-column" };
  const _hoisted_5$2 = { class: "anwp-text-base anwp-leading-1" };
  const _hoisted_6$1 = ["value"];
  const _hoisted_7$1 = ["value"];
  const _hoisted_8$1 = ["value"];
  const _hoisted_9$1 = { class: "w-100 my-4" };
  const _hoisted_10$1 = ["disabled"];
  const _hoisted_11$1 = {
    key: 0,
    class: "spinner is-active float-none mt-2"
  };
  const _hoisted_12$1 = {
    key: 1,
    class: "mt-1 anwp-text-xs anwp-text-red-700 anwp-font-normal"
  };
  const _hoisted_13$1 = { key: 0 };
  const _hoisted_14$1 = { key: 1 };
  const _hoisted_15$1 = { key: 2 };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_draggable = vue.resolveComponent("draggable");
    const _component_app_stage = vue.resolveComponent("app-stage");
    return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [
      vue.createElementVNode("div", _hoisted_1$4, [
        vue.createElementVNode("div", _hoisted_2$4, [
          vue.createVNode(_component_draggable, {
            class: "d-flex",
            modelValue: $options.stages,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $options.stages = $event),
            handle: ".anwp-drag-handler",
            "force-fallback": true,
            "item-key": "stageId"
          }, {
            default: vue.withCtx(() => [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.stages, (element) => {
                return vue.openBlock(), vue.createElementBlock("div", {
                  key: element.stageId,
                  class: vue.normalizeClass(["anwp-border anwp-border-gray-500 pt-2 pb-3 pl-2 pr-3 mr-2 d-flex align-items-center", _ctx.trStore.activeStageId === element.stageId ? "anwp-sl-stage-tab__active" : "anwp-cursor-pointer"]),
                  onClick: ($event) => _ctx.trStore.activeStageId === element.stageId || _ctx.trStore.setActiveStage(element.stageId)
                }, [
                  _cache[4] || (_cache[4] = vue.createElementVNode("svg", { class: "anwp-drag-handler anwp-icon anwp-icon--s24 anwp-icon--octi mr-2" }, [
                    vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                  ], -1)),
                  vue.createElementVNode("div", _hoisted_4$2, [
                    _cache[3] || (_cache[3] = vue.createElementVNode("span", { class: "anwp-text-xs anwp-font-normal anwp-opacity-60 anwp-text-nowrap" }, "Tournament Stage", -1)),
                    vue.createElementVNode("span", _hoisted_5$2, vue.toDisplayString(element.stageTitle), 1)
                  ])
                ], 10, _hoisted_3$4);
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          vue.createElementVNode("div", {
            onClick: _cache[1] || (_cache[1] = vue.withModifiers(($event) => $options.addNewStage(), ["prevent"])),
            class: "anwp-border anwp-border-gray-500 pt-3 pb-3 pl-2 pr-3 ml-auto d-flex align-items-center anwp-cursor-pointer"
          }, [..._cache[5] || (_cache[5] = [
            vue.createElementVNode("svg", { class: "anwp-drag-handler anwp-icon anwp-icon--s18 anwp-icon--octi mr-2" }, [
              vue.createElementVNode("use", { "xlink:href": "#icon-plus" })
            ], -1),
            vue.createElementVNode("span", { class: "anwp-text-sm anwp-leading-1 anwp-opacity-80" }, "Add New Stage", -1)
          ])])
        ])
      ]),
      vue.createVNode(_component_app_stage),
      vue.createElementVNode("input", {
        type: "hidden",
        name: "_sl_stages_data",
        value: JSON.stringify(_ctx.trStore.stages)
      }, null, 8, _hoisted_6$1),
      vue.createElementVNode("input", {
        type: "hidden",
        name: "_sl_stages_removed",
        value: _ctx.trStore.removedStages.join("|")
      }, null, 8, _hoisted_7$1),
      vue.createElementVNode("input", {
        type: "hidden",
        name: "_sl_stages_added",
        value: _ctx.trStore.addedStages.join("|")
      }, null, 8, _hoisted_8$1),
      vue.createElementVNode("div", _hoisted_9$1, [
        vue.createElementVNode("button", {
          class: "button button-large px-5 button-primary",
          disabled: !$options.readyToSaveStages || $data.isSubmitting,
          type: "submit",
          name: "anwp-tournament-stages-submit",
          onClick: _cache[2] || (_cache[2] = ($event) => $options.submitStagesForm()),
          value: "yes"
        }, " Save ", 8, _hoisted_10$1),
        $data.isSubmitting ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_11$1)) : vue.createCommentVNode("", true),
        !$options.readyToSaveStages ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_12$1, [
          !_ctx.trStore.tournamentTitle ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_13$1, [..._cache[6] || (_cache[6] = [
            vue.createElementVNode("b", null, "Tournament Title", -1),
            vue.createTextVNode(" is not set. ", -1)
          ])])) : vue.createCommentVNode("", true),
          !_ctx.trStore.leagueId ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_14$1, [..._cache[7] || (_cache[7] = [
            vue.createElementVNode("b", null, "Leagues", -1),
            vue.createTextVNode(" is not assigned. ", -1)
          ])])) : vue.createCommentVNode("", true),
          !_ctx.trStore.seasonId ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_15$1, [..._cache[8] || (_cache[8] = [
            vue.createElementVNode("b", null, "Season", -1),
            vue.createTextVNode(" is not assigned. ", -1)
          ])])) : vue.createCommentVNode("", true)
        ])) : vue.createCommentVNode("", true)
      ])
    ], 64);
  }
  const AppStages = /* @__PURE__ */ _export_sfc$1(_sfc_main$3, [["render", _sfc_render$2]]);
  var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
  var freeSelf = typeof self == "object" && self && self.Object === Object && self;
  var root = freeGlobal || freeSelf || Function("return this")();
  var Symbol$1 = root.Symbol;
  var objectProto$b = Object.prototype;
  var hasOwnProperty$8 = objectProto$b.hasOwnProperty;
  var nativeObjectToString$1 = objectProto$b.toString;
  var symToStringTag$1 = Symbol$1 ? Symbol$1.toStringTag : void 0;
  function getRawTag(value) {
    var isOwn = hasOwnProperty$8.call(value, symToStringTag$1), tag = value[symToStringTag$1];
    try {
      value[symToStringTag$1] = void 0;
      var unmasked = true;
    } catch (e) {
    }
    var result = nativeObjectToString$1.call(value);
    if (unmasked) {
      if (isOwn) {
        value[symToStringTag$1] = tag;
      } else {
        delete value[symToStringTag$1];
      }
    }
    return result;
  }
  var objectProto$a = Object.prototype;
  var nativeObjectToString = objectProto$a.toString;
  function objectToString(value) {
    return nativeObjectToString.call(value);
  }
  var nullTag = "[object Null]", undefinedTag = "[object Undefined]";
  var symToStringTag = Symbol$1 ? Symbol$1.toStringTag : void 0;
  function baseGetTag(value) {
    if (value == null) {
      return value === void 0 ? undefinedTag : nullTag;
    }
    return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
  }
  function isObjectLike(value) {
    return value != null && typeof value == "object";
  }
  var isArray = Array.isArray;
  function isObject(value) {
    var type = typeof value;
    return value != null && (type == "object" || type == "function");
  }
  var asyncTag = "[object AsyncFunction]", funcTag$2 = "[object Function]", genTag$1 = "[object GeneratorFunction]", proxyTag = "[object Proxy]";
  function isFunction(value) {
    if (!isObject(value)) {
      return false;
    }
    var tag = baseGetTag(value);
    return tag == funcTag$2 || tag == genTag$1 || tag == asyncTag || tag == proxyTag;
  }
  var coreJsData = root["__core-js_shared__"];
  var maskSrcKey = (function() {
    var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || "");
    return uid ? "Symbol(src)_1." + uid : "";
  })();
  function isMasked(func) {
    return !!maskSrcKey && maskSrcKey in func;
  }
  var funcProto$1 = Function.prototype;
  var funcToString$1 = funcProto$1.toString;
  function toSource(func) {
    if (func != null) {
      try {
        return funcToString$1.call(func);
      } catch (e) {
      }
      try {
        return func + "";
      } catch (e) {
      }
    }
    return "";
  }
  var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;
  var reIsHostCtor = /^\[object .+?Constructor\]$/;
  var funcProto = Function.prototype, objectProto$9 = Object.prototype;
  var funcToString = funcProto.toString;
  var hasOwnProperty$7 = objectProto$9.hasOwnProperty;
  var reIsNative = RegExp(
    "^" + funcToString.call(hasOwnProperty$7).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function baseIsNative(value) {
    if (!isObject(value) || isMasked(value)) {
      return false;
    }
    var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
    return pattern.test(toSource(value));
  }
  function getValue(object, key) {
    return object == null ? void 0 : object[key];
  }
  function getNative(object, key) {
    var value = getValue(object, key);
    return baseIsNative(value) ? value : void 0;
  }
  var WeakMap = getNative(root, "WeakMap");
  var objectCreate = Object.create;
  var baseCreate = /* @__PURE__ */ (function() {
    function object() {
    }
    return function(proto) {
      if (!isObject(proto)) {
        return {};
      }
      if (objectCreate) {
        return objectCreate(proto);
      }
      object.prototype = proto;
      var result = new object();
      object.prototype = void 0;
      return result;
    };
  })();
  var defineProperty = (function() {
    try {
      var func = getNative(Object, "defineProperty");
      func({}, "", {});
      return func;
    } catch (e) {
    }
  })();
  function arrayEach(array, iteratee) {
    var index2 = -1, length = array == null ? 0 : array.length;
    while (++index2 < length) {
      if (iteratee(array[index2], index2, array) === false) {
        break;
      }
    }
    return array;
  }
  var MAX_SAFE_INTEGER$1 = 9007199254740991;
  var reIsUint = /^(?:0|[1-9]\d*)$/;
  function isIndex(value, length) {
    var type = typeof value;
    length = length == null ? MAX_SAFE_INTEGER$1 : length;
    return !!length && (type == "number" || type != "symbol" && reIsUint.test(value)) && (value > -1 && value % 1 == 0 && value < length);
  }
  function baseAssignValue(object, key, value) {
    if (key == "__proto__" && defineProperty) {
      defineProperty(object, key, {
        "configurable": true,
        "enumerable": true,
        "value": value,
        "writable": true
      });
    } else {
      object[key] = value;
    }
  }
  function eq(value, other) {
    return value === other || value !== value && other !== other;
  }
  var objectProto$8 = Object.prototype;
  var hasOwnProperty$6 = objectProto$8.hasOwnProperty;
  function assignValue(object, key, value) {
    var objValue = object[key];
    if (!(hasOwnProperty$6.call(object, key) && eq(objValue, value)) || value === void 0 && !(key in object)) {
      baseAssignValue(object, key, value);
    }
  }
  var MAX_SAFE_INTEGER = 9007199254740991;
  function isLength(value) {
    return typeof value == "number" && value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER;
  }
  function isArrayLike(value) {
    return value != null && isLength(value.length) && !isFunction(value);
  }
  var objectProto$7 = Object.prototype;
  function isPrototype(value) {
    var Ctor = value && value.constructor, proto = typeof Ctor == "function" && Ctor.prototype || objectProto$7;
    return value === proto;
  }
  function baseTimes(n, iteratee) {
    var index2 = -1, result = Array(n);
    while (++index2 < n) {
      result[index2] = iteratee(index2);
    }
    return result;
  }
  var argsTag$2 = "[object Arguments]";
  function baseIsArguments(value) {
    return isObjectLike(value) && baseGetTag(value) == argsTag$2;
  }
  var objectProto$6 = Object.prototype;
  var hasOwnProperty$5 = objectProto$6.hasOwnProperty;
  var propertyIsEnumerable$1 = objectProto$6.propertyIsEnumerable;
  var isArguments = baseIsArguments(/* @__PURE__ */ (function() {
    return arguments;
  })()) ? baseIsArguments : function(value) {
    return isObjectLike(value) && hasOwnProperty$5.call(value, "callee") && !propertyIsEnumerable$1.call(value, "callee");
  };
  function stubFalse() {
    return false;
  }
  var freeExports$2 = typeof exports == "object" && exports && !exports.nodeType && exports;
  var freeModule$2 = freeExports$2 && typeof module == "object" && module && !module.nodeType && module;
  var moduleExports$2 = freeModule$2 && freeModule$2.exports === freeExports$2;
  var Buffer$1 = moduleExports$2 ? root.Buffer : void 0;
  var nativeIsBuffer = Buffer$1 ? Buffer$1.isBuffer : void 0;
  var isBuffer = nativeIsBuffer || stubFalse;
  var argsTag$1 = "[object Arguments]", arrayTag$1 = "[object Array]", boolTag$2 = "[object Boolean]", dateTag$2 = "[object Date]", errorTag$1 = "[object Error]", funcTag$1 = "[object Function]", mapTag$4 = "[object Map]", numberTag$2 = "[object Number]", objectTag$2 = "[object Object]", regexpTag$2 = "[object RegExp]", setTag$4 = "[object Set]", stringTag$2 = "[object String]", weakMapTag$2 = "[object WeakMap]";
  var arrayBufferTag$2 = "[object ArrayBuffer]", dataViewTag$3 = "[object DataView]", float32Tag$2 = "[object Float32Array]", float64Tag$2 = "[object Float64Array]", int8Tag$2 = "[object Int8Array]", int16Tag$2 = "[object Int16Array]", int32Tag$2 = "[object Int32Array]", uint8Tag$2 = "[object Uint8Array]", uint8ClampedTag$2 = "[object Uint8ClampedArray]", uint16Tag$2 = "[object Uint16Array]", uint32Tag$2 = "[object Uint32Array]";
  var typedArrayTags = {};
  typedArrayTags[float32Tag$2] = typedArrayTags[float64Tag$2] = typedArrayTags[int8Tag$2] = typedArrayTags[int16Tag$2] = typedArrayTags[int32Tag$2] = typedArrayTags[uint8Tag$2] = typedArrayTags[uint8ClampedTag$2] = typedArrayTags[uint16Tag$2] = typedArrayTags[uint32Tag$2] = true;
  typedArrayTags[argsTag$1] = typedArrayTags[arrayTag$1] = typedArrayTags[arrayBufferTag$2] = typedArrayTags[boolTag$2] = typedArrayTags[dataViewTag$3] = typedArrayTags[dateTag$2] = typedArrayTags[errorTag$1] = typedArrayTags[funcTag$1] = typedArrayTags[mapTag$4] = typedArrayTags[numberTag$2] = typedArrayTags[objectTag$2] = typedArrayTags[regexpTag$2] = typedArrayTags[setTag$4] = typedArrayTags[stringTag$2] = typedArrayTags[weakMapTag$2] = false;
  function baseIsTypedArray(value) {
    return isObjectLike(value) && isLength(value.length) && !!typedArrayTags[baseGetTag(value)];
  }
  function baseUnary(func) {
    return function(value) {
      return func(value);
    };
  }
  var freeExports$1 = typeof exports == "object" && exports && !exports.nodeType && exports;
  var freeModule$1 = freeExports$1 && typeof module == "object" && module && !module.nodeType && module;
  var moduleExports$1 = freeModule$1 && freeModule$1.exports === freeExports$1;
  var freeProcess = moduleExports$1 && freeGlobal.process;
  var nodeUtil = (function() {
    try {
      var types = freeModule$1 && freeModule$1.require && freeModule$1.require("util").types;
      if (types) {
        return types;
      }
      return freeProcess && freeProcess.binding && freeProcess.binding("util");
    } catch (e) {
    }
  })();
  var nodeIsTypedArray = nodeUtil && nodeUtil.isTypedArray;
  var isTypedArray = nodeIsTypedArray ? baseUnary(nodeIsTypedArray) : baseIsTypedArray;
  var objectProto$5 = Object.prototype;
  var hasOwnProperty$4 = objectProto$5.hasOwnProperty;
  function arrayLikeKeys(value, inherited) {
    var isArr = isArray(value), isArg = !isArr && isArguments(value), isBuff = !isArr && !isArg && isBuffer(value), isType = !isArr && !isArg && !isBuff && isTypedArray(value), skipIndexes = isArr || isArg || isBuff || isType, result = skipIndexes ? baseTimes(value.length, String) : [], length = result.length;
    for (var key in value) {
      if (hasOwnProperty$4.call(value, key) && !(skipIndexes && // Safari 9 has enumerable `arguments.length` in strict mode.
      (key == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      isBuff && (key == "offset" || key == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      isType && (key == "buffer" || key == "byteLength" || key == "byteOffset") || // Skip index properties.
      isIndex(key, length)))) {
        result.push(key);
      }
    }
    return result;
  }
  function overArg(func, transform) {
    return function(arg) {
      return func(transform(arg));
    };
  }
  var nativeKeys = overArg(Object.keys, Object);
  var objectProto$4 = Object.prototype;
  var hasOwnProperty$3 = objectProto$4.hasOwnProperty;
  function baseKeys(object) {
    if (!isPrototype(object)) {
      return nativeKeys(object);
    }
    var result = [];
    for (var key in Object(object)) {
      if (hasOwnProperty$3.call(object, key) && key != "constructor") {
        result.push(key);
      }
    }
    return result;
  }
  function keys$1(object) {
    return isArrayLike(object) ? arrayLikeKeys(object) : baseKeys(object);
  }
  var nativeCreate = getNative(Object, "create");
  function hashClear() {
    this.__data__ = nativeCreate ? nativeCreate(null) : {};
    this.size = 0;
  }
  function hashDelete(key) {
    var result = this.has(key) && delete this.__data__[key];
    this.size -= result ? 1 : 0;
    return result;
  }
  var HASH_UNDEFINED$1 = "__lodash_hash_undefined__";
  var objectProto$3 = Object.prototype;
  var hasOwnProperty$2 = objectProto$3.hasOwnProperty;
  function hashGet(key) {
    var data = this.__data__;
    if (nativeCreate) {
      var result = data[key];
      return result === HASH_UNDEFINED$1 ? void 0 : result;
    }
    return hasOwnProperty$2.call(data, key) ? data[key] : void 0;
  }
  var objectProto$2 = Object.prototype;
  var hasOwnProperty$1 = objectProto$2.hasOwnProperty;
  function hashHas(key) {
    var data = this.__data__;
    return nativeCreate ? data[key] !== void 0 : hasOwnProperty$1.call(data, key);
  }
  var HASH_UNDEFINED = "__lodash_hash_undefined__";
  function hashSet(key, value) {
    var data = this.__data__;
    this.size += this.has(key) ? 0 : 1;
    data[key] = nativeCreate && value === void 0 ? HASH_UNDEFINED : value;
    return this;
  }
  function Hash(entries) {
    var index2 = -1, length = entries == null ? 0 : entries.length;
    this.clear();
    while (++index2 < length) {
      var entry = entries[index2];
      this.set(entry[0], entry[1]);
    }
  }
  Hash.prototype.clear = hashClear;
  Hash.prototype["delete"] = hashDelete;
  Hash.prototype.get = hashGet;
  Hash.prototype.has = hashHas;
  Hash.prototype.set = hashSet;
  function listCacheClear() {
    this.__data__ = [];
    this.size = 0;
  }
  function assocIndexOf(array, key) {
    var length = array.length;
    while (length--) {
      if (eq(array[length][0], key)) {
        return length;
      }
    }
    return -1;
  }
  var arrayProto = Array.prototype;
  var splice = arrayProto.splice;
  function listCacheDelete(key) {
    var data = this.__data__, index2 = assocIndexOf(data, key);
    if (index2 < 0) {
      return false;
    }
    var lastIndex = data.length - 1;
    if (index2 == lastIndex) {
      data.pop();
    } else {
      splice.call(data, index2, 1);
    }
    --this.size;
    return true;
  }
  function listCacheGet(key) {
    var data = this.__data__, index2 = assocIndexOf(data, key);
    return index2 < 0 ? void 0 : data[index2][1];
  }
  function listCacheHas(key) {
    return assocIndexOf(this.__data__, key) > -1;
  }
  function listCacheSet(key, value) {
    var data = this.__data__, index2 = assocIndexOf(data, key);
    if (index2 < 0) {
      ++this.size;
      data.push([key, value]);
    } else {
      data[index2][1] = value;
    }
    return this;
  }
  function ListCache(entries) {
    var index2 = -1, length = entries == null ? 0 : entries.length;
    this.clear();
    while (++index2 < length) {
      var entry = entries[index2];
      this.set(entry[0], entry[1]);
    }
  }
  ListCache.prototype.clear = listCacheClear;
  ListCache.prototype["delete"] = listCacheDelete;
  ListCache.prototype.get = listCacheGet;
  ListCache.prototype.has = listCacheHas;
  ListCache.prototype.set = listCacheSet;
  var Map$1 = getNative(root, "Map");
  function mapCacheClear() {
    this.size = 0;
    this.__data__ = {
      "hash": new Hash(),
      "map": new (Map$1 || ListCache)(),
      "string": new Hash()
    };
  }
  function isKeyable(value) {
    var type = typeof value;
    return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
  }
  function getMapData(map, key) {
    var data = map.__data__;
    return isKeyable(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
  }
  function mapCacheDelete(key) {
    var result = getMapData(this, key)["delete"](key);
    this.size -= result ? 1 : 0;
    return result;
  }
  function mapCacheGet(key) {
    return getMapData(this, key).get(key);
  }
  function mapCacheHas(key) {
    return getMapData(this, key).has(key);
  }
  function mapCacheSet(key, value) {
    var data = getMapData(this, key), size = data.size;
    data.set(key, value);
    this.size += data.size == size ? 0 : 1;
    return this;
  }
  function MapCache(entries) {
    var index2 = -1, length = entries == null ? 0 : entries.length;
    this.clear();
    while (++index2 < length) {
      var entry = entries[index2];
      this.set(entry[0], entry[1]);
    }
  }
  MapCache.prototype.clear = mapCacheClear;
  MapCache.prototype["delete"] = mapCacheDelete;
  MapCache.prototype.get = mapCacheGet;
  MapCache.prototype.has = mapCacheHas;
  MapCache.prototype.set = mapCacheSet;
  function arrayPush(array, values) {
    var index2 = -1, length = values.length, offset = array.length;
    while (++index2 < length) {
      array[offset + index2] = values[index2];
    }
    return array;
  }
  var getPrototype = overArg(Object.getPrototypeOf, Object);
  function stackClear() {
    this.__data__ = new ListCache();
    this.size = 0;
  }
  function stackDelete(key) {
    var data = this.__data__, result = data["delete"](key);
    this.size = data.size;
    return result;
  }
  function stackGet(key) {
    return this.__data__.get(key);
  }
  function stackHas(key) {
    return this.__data__.has(key);
  }
  var LARGE_ARRAY_SIZE = 200;
  function stackSet(key, value) {
    var data = this.__data__;
    if (data instanceof ListCache) {
      var pairs = data.__data__;
      if (!Map$1 || pairs.length < LARGE_ARRAY_SIZE - 1) {
        pairs.push([key, value]);
        this.size = ++data.size;
        return this;
      }
      data = this.__data__ = new MapCache(pairs);
    }
    data.set(key, value);
    this.size = data.size;
    return this;
  }
  function Stack(entries) {
    var data = this.__data__ = new ListCache(entries);
    this.size = data.size;
  }
  Stack.prototype.clear = stackClear;
  Stack.prototype["delete"] = stackDelete;
  Stack.prototype.get = stackGet;
  Stack.prototype.has = stackHas;
  Stack.prototype.set = stackSet;
  var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
  var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
  var moduleExports = freeModule && freeModule.exports === freeExports;
  var Buffer = moduleExports ? root.Buffer : void 0;
  Buffer ? Buffer.allocUnsafe : void 0;
  function cloneBuffer(buffer, isDeep) {
    {
      return buffer.slice();
    }
  }
  function arrayFilter(array, predicate) {
    var index2 = -1, length = array == null ? 0 : array.length, resIndex = 0, result = [];
    while (++index2 < length) {
      var value = array[index2];
      if (predicate(value, index2, array)) {
        result[resIndex++] = value;
      }
    }
    return result;
  }
  function stubArray() {
    return [];
  }
  var objectProto$1 = Object.prototype;
  var propertyIsEnumerable = objectProto$1.propertyIsEnumerable;
  var nativeGetSymbols = Object.getOwnPropertySymbols;
  var getSymbols = !nativeGetSymbols ? stubArray : function(object) {
    if (object == null) {
      return [];
    }
    object = Object(object);
    return arrayFilter(nativeGetSymbols(object), function(symbol) {
      return propertyIsEnumerable.call(object, symbol);
    });
  };
  function baseGetAllKeys(object, keysFunc, symbolsFunc) {
    var result = keysFunc(object);
    return isArray(object) ? result : arrayPush(result, symbolsFunc(object));
  }
  function getAllKeys(object) {
    return baseGetAllKeys(object, keys$1, getSymbols);
  }
  var DataView = getNative(root, "DataView");
  var Promise$1 = getNative(root, "Promise");
  var Set$1 = getNative(root, "Set");
  var mapTag$3 = "[object Map]", objectTag$1 = "[object Object]", promiseTag = "[object Promise]", setTag$3 = "[object Set]", weakMapTag$1 = "[object WeakMap]";
  var dataViewTag$2 = "[object DataView]";
  var dataViewCtorString = toSource(DataView), mapCtorString = toSource(Map$1), promiseCtorString = toSource(Promise$1), setCtorString = toSource(Set$1), weakMapCtorString = toSource(WeakMap);
  var getTag = baseGetTag;
  if (DataView && getTag(new DataView(new ArrayBuffer(1))) != dataViewTag$2 || Map$1 && getTag(new Map$1()) != mapTag$3 || Promise$1 && getTag(Promise$1.resolve()) != promiseTag || Set$1 && getTag(new Set$1()) != setTag$3 || WeakMap && getTag(new WeakMap()) != weakMapTag$1) {
    getTag = function(value) {
      var result = baseGetTag(value), Ctor = result == objectTag$1 ? value.constructor : void 0, ctorString = Ctor ? toSource(Ctor) : "";
      if (ctorString) {
        switch (ctorString) {
          case dataViewCtorString:
            return dataViewTag$2;
          case mapCtorString:
            return mapTag$3;
          case promiseCtorString:
            return promiseTag;
          case setCtorString:
            return setTag$3;
          case weakMapCtorString:
            return weakMapTag$1;
        }
      }
      return result;
    };
  }
  var objectProto = Object.prototype;
  var hasOwnProperty = objectProto.hasOwnProperty;
  function initCloneArray(array) {
    var length = array.length, result = new array.constructor(length);
    if (length && typeof array[0] == "string" && hasOwnProperty.call(array, "index")) {
      result.index = array.index;
      result.input = array.input;
    }
    return result;
  }
  var Uint8Array = root.Uint8Array;
  function cloneArrayBuffer(arrayBuffer) {
    var result = new arrayBuffer.constructor(arrayBuffer.byteLength);
    new Uint8Array(result).set(new Uint8Array(arrayBuffer));
    return result;
  }
  function cloneDataView(dataView, isDeep) {
    var buffer = cloneArrayBuffer(dataView.buffer);
    return new dataView.constructor(buffer, dataView.byteOffset, dataView.byteLength);
  }
  var reFlags = /\w*$/;
  function cloneRegExp(regexp) {
    var result = new regexp.constructor(regexp.source, reFlags.exec(regexp));
    result.lastIndex = regexp.lastIndex;
    return result;
  }
  var symbolProto = Symbol$1 ? Symbol$1.prototype : void 0, symbolValueOf = symbolProto ? symbolProto.valueOf : void 0;
  function cloneSymbol(symbol) {
    return symbolValueOf ? Object(symbolValueOf.call(symbol)) : {};
  }
  function cloneTypedArray(typedArray, isDeep) {
    var buffer = cloneArrayBuffer(typedArray.buffer);
    return new typedArray.constructor(buffer, typedArray.byteOffset, typedArray.length);
  }
  var boolTag$1 = "[object Boolean]", dateTag$1 = "[object Date]", mapTag$2 = "[object Map]", numberTag$1 = "[object Number]", regexpTag$1 = "[object RegExp]", setTag$2 = "[object Set]", stringTag$1 = "[object String]", symbolTag$1 = "[object Symbol]";
  var arrayBufferTag$1 = "[object ArrayBuffer]", dataViewTag$1 = "[object DataView]", float32Tag$1 = "[object Float32Array]", float64Tag$1 = "[object Float64Array]", int8Tag$1 = "[object Int8Array]", int16Tag$1 = "[object Int16Array]", int32Tag$1 = "[object Int32Array]", uint8Tag$1 = "[object Uint8Array]", uint8ClampedTag$1 = "[object Uint8ClampedArray]", uint16Tag$1 = "[object Uint16Array]", uint32Tag$1 = "[object Uint32Array]";
  function initCloneByTag(object, tag, isDeep) {
    var Ctor = object.constructor;
    switch (tag) {
      case arrayBufferTag$1:
        return cloneArrayBuffer(object);
      case boolTag$1:
      case dateTag$1:
        return new Ctor(+object);
      case dataViewTag$1:
        return cloneDataView(object);
      case float32Tag$1:
      case float64Tag$1:
      case int8Tag$1:
      case int16Tag$1:
      case int32Tag$1:
      case uint8Tag$1:
      case uint8ClampedTag$1:
      case uint16Tag$1:
      case uint32Tag$1:
        return cloneTypedArray(object);
      case mapTag$2:
        return new Ctor();
      case numberTag$1:
      case stringTag$1:
        return new Ctor(object);
      case regexpTag$1:
        return cloneRegExp(object);
      case setTag$2:
        return new Ctor();
      case symbolTag$1:
        return cloneSymbol(object);
    }
  }
  function initCloneObject(object) {
    return typeof object.constructor == "function" && !isPrototype(object) ? baseCreate(getPrototype(object)) : {};
  }
  var mapTag$1 = "[object Map]";
  function baseIsMap(value) {
    return isObjectLike(value) && getTag(value) == mapTag$1;
  }
  var nodeIsMap = nodeUtil && nodeUtil.isMap;
  var isMap = nodeIsMap ? baseUnary(nodeIsMap) : baseIsMap;
  var setTag$1 = "[object Set]";
  function baseIsSet(value) {
    return isObjectLike(value) && getTag(value) == setTag$1;
  }
  var nodeIsSet = nodeUtil && nodeUtil.isSet;
  var isSet = nodeIsSet ? baseUnary(nodeIsSet) : baseIsSet;
  var argsTag = "[object Arguments]", arrayTag = "[object Array]", boolTag = "[object Boolean]", dateTag = "[object Date]", errorTag = "[object Error]", funcTag = "[object Function]", genTag = "[object GeneratorFunction]", mapTag = "[object Map]", numberTag = "[object Number]", objectTag = "[object Object]", regexpTag = "[object RegExp]", setTag = "[object Set]", stringTag = "[object String]", symbolTag = "[object Symbol]", weakMapTag = "[object WeakMap]";
  var arrayBufferTag = "[object ArrayBuffer]", dataViewTag = "[object DataView]", float32Tag = "[object Float32Array]", float64Tag = "[object Float64Array]", int8Tag = "[object Int8Array]", int16Tag = "[object Int16Array]", int32Tag = "[object Int32Array]", uint8Tag = "[object Uint8Array]", uint8ClampedTag = "[object Uint8ClampedArray]", uint16Tag = "[object Uint16Array]", uint32Tag = "[object Uint32Array]";
  var cloneableTags = {};
  cloneableTags[argsTag] = cloneableTags[arrayTag] = cloneableTags[arrayBufferTag] = cloneableTags[dataViewTag] = cloneableTags[boolTag] = cloneableTags[dateTag] = cloneableTags[float32Tag] = cloneableTags[float64Tag] = cloneableTags[int8Tag] = cloneableTags[int16Tag] = cloneableTags[int32Tag] = cloneableTags[mapTag] = cloneableTags[numberTag] = cloneableTags[objectTag] = cloneableTags[regexpTag] = cloneableTags[setTag] = cloneableTags[stringTag] = cloneableTags[symbolTag] = cloneableTags[uint8Tag] = cloneableTags[uint8ClampedTag] = cloneableTags[uint16Tag] = cloneableTags[uint32Tag] = true;
  cloneableTags[errorTag] = cloneableTags[funcTag] = cloneableTags[weakMapTag] = false;
  function baseClone(value, bitmask, customizer, key, object, stack) {
    var result;
    if (result !== void 0) {
      return result;
    }
    if (!isObject(value)) {
      return value;
    }
    var isArr = isArray(value);
    if (isArr) {
      result = initCloneArray(value);
    } else {
      var tag = getTag(value), isFunc = tag == funcTag || tag == genTag;
      if (isBuffer(value)) {
        return cloneBuffer(value);
      }
      if (tag == objectTag || tag == argsTag || isFunc && !object) {
        result = isFunc ? {} : initCloneObject(value);
      } else {
        if (!cloneableTags[tag]) {
          return object ? value : {};
        }
        result = initCloneByTag(value, tag);
      }
    }
    stack || (stack = new Stack());
    var stacked = stack.get(value);
    if (stacked) {
      return stacked;
    }
    stack.set(value, result);
    if (isSet(value)) {
      value.forEach(function(subValue) {
        result.add(baseClone(subValue, bitmask, customizer, subValue, value, stack));
      });
    } else if (isMap(value)) {
      value.forEach(function(subValue, key2) {
        result.set(key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
      });
    }
    var keysFunc = getAllKeys;
    var props = isArr ? void 0 : keysFunc(value);
    arrayEach(props || value, function(subValue, key2) {
      if (props) {
        key2 = subValue;
        subValue = value[key2];
      }
      assignValue(result, key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
    });
    return result;
  }
  var CLONE_DEEP_FLAG = 1, CLONE_SYMBOLS_FLAG = 4;
  function cloneDeep(value) {
    return baseClone(value, CLONE_DEEP_FLAG | CLONE_SYMBOLS_FLAG);
  }
  function isDate(value) {
    return value instanceof Date || Object.prototype.toString.call(value) === "[object Date]";
  }
  function toDate(value) {
    if (isDate(value)) {
      return new Date(value.getTime());
    }
    if (value == null) {
      return /* @__PURE__ */ new Date(NaN);
    }
    return new Date(value);
  }
  function isValidDate$1(value) {
    return isDate(value) && !isNaN(value.getTime());
  }
  function startOfWeek(value) {
    var firstDayOfWeek = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
    if (!(firstDayOfWeek >= 0 && firstDayOfWeek <= 6)) {
      throw new RangeError("weekStartsOn must be between 0 and 6");
    }
    var date = toDate(value);
    var day = date.getDay();
    var diff = (day + 7 - firstDayOfWeek) % 7;
    date.setDate(date.getDate() - diff);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  function startOfWeekYear(value) {
    var _ref = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, _ref$firstDayOfWeek = _ref.firstDayOfWeek, firstDayOfWeek = _ref$firstDayOfWeek === void 0 ? 0 : _ref$firstDayOfWeek, _ref$firstWeekContain = _ref.firstWeekContainsDate, firstWeekContainsDate = _ref$firstWeekContain === void 0 ? 1 : _ref$firstWeekContain;
    if (!(firstWeekContainsDate >= 1 && firstWeekContainsDate <= 7)) {
      throw new RangeError("firstWeekContainsDate must be between 1 and 7");
    }
    var date = toDate(value);
    var year = date.getFullYear();
    var firstDateOfFirstWeek = /* @__PURE__ */ new Date(0);
    for (var i = year + 1; i >= year - 1; i--) {
      firstDateOfFirstWeek.setFullYear(i, 0, firstWeekContainsDate);
      firstDateOfFirstWeek.setHours(0, 0, 0, 0);
      firstDateOfFirstWeek = startOfWeek(firstDateOfFirstWeek, firstDayOfWeek);
      if (date.getTime() >= firstDateOfFirstWeek.getTime()) {
        break;
      }
    }
    return firstDateOfFirstWeek;
  }
  function getWeek(value) {
    var _ref2 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, _ref2$firstDayOfWeek = _ref2.firstDayOfWeek, firstDayOfWeek = _ref2$firstDayOfWeek === void 0 ? 0 : _ref2$firstDayOfWeek, _ref2$firstWeekContai = _ref2.firstWeekContainsDate, firstWeekContainsDate = _ref2$firstWeekContai === void 0 ? 1 : _ref2$firstWeekContai;
    var date = toDate(value);
    var firstDateOfThisWeek = startOfWeek(date, firstDayOfWeek);
    var firstDateOfFirstWeek = startOfWeekYear(date, {
      firstDayOfWeek,
      firstWeekContainsDate
    });
    var diff = firstDateOfThisWeek.getTime() - firstDateOfFirstWeek.getTime();
    return Math.round(diff / (7 * 24 * 3600 * 1e3)) + 1;
  }
  var locale$1 = {
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    weekdaysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    weekdaysMin: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    firstDayOfWeek: 0,
    firstWeekContainsDate: 1
  };
  var REGEX_FORMAT = /\[([^\]]+)]|YYYY|YY?|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|m{1,2}|s{1,2}|Z{1,2}|S{1,3}|w{1,2}|x|X|a|A/g;
  function pad(val) {
    var len = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 2;
    var output = "".concat(Math.abs(val));
    var sign = val < 0 ? "-" : "";
    while (output.length < len) {
      output = "0".concat(output);
    }
    return sign + output;
  }
  function getOffset(date) {
    return Math.round(date.getTimezoneOffset() / 15) * 15;
  }
  function formatTimezone(offset) {
    var delimeter = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
    var sign = offset > 0 ? "-" : "+";
    var absOffset = Math.abs(offset);
    var hours = Math.floor(absOffset / 60);
    var minutes = absOffset % 60;
    return sign + pad(hours, 2) + delimeter + pad(minutes, 2);
  }
  var meridiem = function meridiem2(h2, _, isLowercase) {
    var word = h2 < 12 ? "AM" : "PM";
    return isLowercase ? word.toLocaleLowerCase() : word;
  };
  var formatFlags = {
    Y: function Y2(date) {
      var y = date.getFullYear();
      return y <= 9999 ? "".concat(y) : "+".concat(y);
    },
    // Year: 00, 01, ..., 99
    YY: function YY(date) {
      return pad(date.getFullYear(), 4).substr(2);
    },
    // Year: 1900, 1901, ..., 2099
    YYYY: function YYYY(date) {
      return pad(date.getFullYear(), 4);
    },
    // Month: 1, 2, ..., 12
    M: function M2(date) {
      return date.getMonth() + 1;
    },
    // Month: 01, 02, ..., 12
    MM: function MM(date) {
      return pad(date.getMonth() + 1, 2);
    },
    MMM: function MMM(date, locale2) {
      return locale2.monthsShort[date.getMonth()];
    },
    MMMM: function MMMM(date, locale2) {
      return locale2.months[date.getMonth()];
    },
    // Day of month: 1, 2, ..., 31
    D: function D(date) {
      return date.getDate();
    },
    // Day of month: 01, 02, ..., 31
    DD: function DD(date) {
      return pad(date.getDate(), 2);
    },
    // Hour: 0, 1, ... 23
    H: function H2(date) {
      return date.getHours();
    },
    // Hour: 00, 01, ..., 23
    HH: function HH(date) {
      return pad(date.getHours(), 2);
    },
    // Hour: 1, 2, ..., 12
    h: function h2(date) {
      var hours = date.getHours();
      if (hours === 0) {
        return 12;
      }
      if (hours > 12) {
        return hours % 12;
      }
      return hours;
    },
    // Hour: 01, 02, ..., 12
    hh: function hh() {
      var hours = formatFlags.h.apply(formatFlags, arguments);
      return pad(hours, 2);
    },
    // Minute: 0, 1, ..., 59
    m: function m2(date) {
      return date.getMinutes();
    },
    // Minute: 00, 01, ..., 59
    mm: function mm(date) {
      return pad(date.getMinutes(), 2);
    },
    // Second: 0, 1, ..., 59
    s: function s(date) {
      return date.getSeconds();
    },
    // Second: 00, 01, ..., 59
    ss: function ss(date) {
      return pad(date.getSeconds(), 2);
    },
    // 1/10 of second: 0, 1, ..., 9
    S: function S2(date) {
      return Math.floor(date.getMilliseconds() / 100);
    },
    // 1/100 of second: 00, 01, ..., 99
    SS: function SS(date) {
      return pad(Math.floor(date.getMilliseconds() / 10), 2);
    },
    // Millisecond: 000, 001, ..., 999
    SSS: function SSS(date) {
      return pad(date.getMilliseconds(), 3);
    },
    // Day of week: 0, 1, ..., 6
    d: function d(date) {
      return date.getDay();
    },
    // Day of week: 'Su', 'Mo', ..., 'Sa'
    dd: function dd(date, locale2) {
      return locale2.weekdaysMin[date.getDay()];
    },
    // Day of week: 'Sun', 'Mon',..., 'Sat'
    ddd: function ddd(date, locale2) {
      return locale2.weekdaysShort[date.getDay()];
    },
    // Day of week: 'Sunday', 'Monday', ...,'Saturday'
    dddd: function dddd(date, locale2) {
      return locale2.weekdays[date.getDay()];
    },
    // AM, PM
    A: function A(date, locale2) {
      var meridiemFunc = locale2.meridiem || meridiem;
      return meridiemFunc(date.getHours(), date.getMinutes(), false);
    },
    // am, pm
    a: function a(date, locale2) {
      var meridiemFunc = locale2.meridiem || meridiem;
      return meridiemFunc(date.getHours(), date.getMinutes(), true);
    },
    // Timezone: -01:00, +00:00, ... +12:00
    Z: function Z2(date) {
      return formatTimezone(getOffset(date), ":");
    },
    // Timezone: -0100, +0000, ... +1200
    ZZ: function ZZ(date) {
      return formatTimezone(getOffset(date));
    },
    // Seconds timestamp: 512969520
    X: function X2(date) {
      return Math.floor(date.getTime() / 1e3);
    },
    // Milliseconds timestamp: 512969520900
    x: function x2(date) {
      return date.getTime();
    },
    w: function w(date, locale2) {
      return getWeek(date, {
        firstDayOfWeek: locale2.firstDayOfWeek,
        firstWeekContainsDate: locale2.firstWeekContainsDate
      });
    },
    ww: function ww(date, locale2) {
      return pad(formatFlags.w(date, locale2), 2);
    }
  };
  function format(val, str) {
    var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    var formatStr = str ? String(str) : "YYYY-MM-DDTHH:mm:ss.SSSZ";
    var date = toDate(val);
    if (!isValidDate$1(date)) {
      return "Invalid Date";
    }
    var locale2 = options.locale || locale$1;
    return formatStr.replace(REGEX_FORMAT, function(match, p1) {
      if (p1) {
        return p1;
      }
      if (typeof formatFlags[match] === "function") {
        return "".concat(formatFlags[match](date, locale2));
      }
      return match;
    });
  }
  function _toConsumableArray(arr) {
    return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread();
  }
  function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance");
  }
  function _iterableToArray(iter) {
    if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter);
  }
  function _arrayWithoutHoles(arr) {
    if (Array.isArray(arr)) {
      for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) {
        arr2[i] = arr[i];
      }
      return arr2;
    }
  }
  function ownKeys(object, enumerableOnly) {
    var keys2 = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
      var symbols = Object.getOwnPropertySymbols(object);
      if (enumerableOnly) symbols = symbols.filter(function(sym) {
        return Object.getOwnPropertyDescriptor(object, sym).enumerable;
      });
      keys2.push.apply(keys2, symbols);
    }
    return keys2;
  }
  function _objectSpread(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? arguments[i] : {};
      if (i % 2) {
        ownKeys(source, true).forEach(function(key) {
          _defineProperty(target, key, source[key]);
        });
      } else if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
      } else {
        ownKeys(source).forEach(function(key) {
          Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
      }
    }
    return target;
  }
  function _slicedToArray(arr, i) {
    return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _nonIterableRest();
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance");
  }
  function _iterableToArrayLimit(arr, i) {
    if (!(Symbol.iterator in Object(arr) || Object.prototype.toString.call(arr) === "[object Arguments]")) {
      return;
    }
    var _arr = [];
    var _n2 = true;
    var _d = false;
    var _e2 = void 0;
    try {
      for (var _i = arr[Symbol.iterator](), _s; !(_n2 = (_s = _i.next()).done); _n2 = true) {
        _arr.push(_s.value);
        if (i && _arr.length === i) break;
      }
    } catch (err) {
      _d = true;
      _e2 = err;
    } finally {
      try {
        if (!_n2 && _i["return"] != null) _i["return"]();
      } finally {
        if (_d) throw _e2;
      }
    }
    return _arr;
  }
  function _arrayWithHoles(arr) {
    if (Array.isArray(arr)) return arr;
  }
  function _defineProperty(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var formattingTokens = /(\[[^\[]*\])|(MM?M?M?|Do|DD?|ddd?d?|w[o|w]?|YYYY|YY|a|A|hh?|HH?|mm?|ss?|S{1,3}|x|X|ZZ?|.)/g;
  var match1 = /\d/;
  var match2 = /\d\d/;
  var match3 = /\d{3}/;
  var match4 = /\d{4}/;
  var match1to2 = /\d\d?/;
  var matchShortOffset = /[+-]\d\d:?\d\d/;
  var matchSigned = /[+-]?\d+/;
  var matchTimestamp = /[+-]?\d+(\.\d{1,3})?/;
  var YEAR = "year";
  var MONTH = "month";
  var DAY = "day";
  var HOUR = "hour";
  var MINUTE = "minute";
  var SECOND = "second";
  var MILLISECOND = "millisecond";
  var parseFlags = {};
  var addParseFlag = function addParseFlag2(token, regex, callback) {
    var tokens = Array.isArray(token) ? token : [token];
    var func;
    if (typeof callback === "string") {
      func = function func2(input) {
        var value = parseInt(input, 10);
        return _defineProperty({}, callback, value);
      };
    } else {
      func = callback;
    }
    tokens.forEach(function(key) {
      parseFlags[key] = [regex, func];
    });
  };
  var escapeStringRegExp = function escapeStringRegExp2(str) {
    return str.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&");
  };
  var matchWordRegExp = function matchWordRegExp2(localeKey) {
    return function(locale2) {
      var array = locale2[localeKey];
      if (!Array.isArray(array)) {
        throw new Error("Locale[".concat(localeKey, "] need an array"));
      }
      return new RegExp(array.map(escapeStringRegExp).join("|"));
    };
  };
  var matchWordCallback = function matchWordCallback2(localeKey, key) {
    return function(input, locale2) {
      var array = locale2[localeKey];
      if (!Array.isArray(array)) {
        throw new Error("Locale[".concat(localeKey, "] need an array"));
      }
      var index2 = array.indexOf(input);
      if (index2 < 0) {
        throw new Error("Invalid Word");
      }
      return _defineProperty({}, key, index2);
    };
  };
  addParseFlag("Y", matchSigned, YEAR);
  addParseFlag("YY", match2, function(input) {
    var year = (/* @__PURE__ */ new Date()).getFullYear();
    var cent = Math.floor(year / 100);
    var value = parseInt(input, 10);
    value = (value > 68 ? cent - 1 : cent) * 100 + value;
    return _defineProperty({}, YEAR, value);
  });
  addParseFlag("YYYY", match4, YEAR);
  addParseFlag("M", match1to2, function(input) {
    return _defineProperty({}, MONTH, parseInt(input, 10) - 1);
  });
  addParseFlag("MM", match2, function(input) {
    return _defineProperty({}, MONTH, parseInt(input, 10) - 1);
  });
  addParseFlag("MMM", matchWordRegExp("monthsShort"), matchWordCallback("monthsShort", MONTH));
  addParseFlag("MMMM", matchWordRegExp("months"), matchWordCallback("months", MONTH));
  addParseFlag("D", match1to2, DAY);
  addParseFlag("DD", match2, DAY);
  addParseFlag(["H", "h"], match1to2, HOUR);
  addParseFlag(["HH", "hh"], match2, HOUR);
  addParseFlag("m", match1to2, MINUTE);
  addParseFlag("mm", match2, MINUTE);
  addParseFlag("s", match1to2, SECOND);
  addParseFlag("ss", match2, SECOND);
  addParseFlag("S", match1, function(input) {
    return _defineProperty({}, MILLISECOND, parseInt(input, 10) * 100);
  });
  addParseFlag("SS", match2, function(input) {
    return _defineProperty({}, MILLISECOND, parseInt(input, 10) * 10);
  });
  addParseFlag("SSS", match3, MILLISECOND);
  function matchMeridiem(locale2) {
    return locale2.meridiemParse || /[ap]\.?m?\.?/i;
  }
  function defaultIsPM(input) {
    return "".concat(input).toLowerCase().charAt(0) === "p";
  }
  addParseFlag(["A", "a"], matchMeridiem, function(input, locale2) {
    var isPM = typeof locale2.isPM === "function" ? locale2.isPM(input) : defaultIsPM(input);
    return {
      isPM
    };
  });
  function offsetFromString(str) {
    var _ref8 = str.match(/([+-]|\d\d)/g) || ["-", "0", "0"], _ref9 = _slicedToArray(_ref8, 3), symbol = _ref9[0], hour = _ref9[1], minute = _ref9[2];
    var minutes = parseInt(hour, 10) * 60 + parseInt(minute, 10);
    if (minutes === 0) {
      return 0;
    }
    return symbol === "+" ? -minutes : +minutes;
  }
  addParseFlag(["Z", "ZZ"], matchShortOffset, function(input) {
    return {
      offset: offsetFromString(input)
    };
  });
  addParseFlag("x", matchSigned, function(input) {
    return {
      date: new Date(parseInt(input, 10))
    };
  });
  addParseFlag("X", matchTimestamp, function(input) {
    return {
      date: new Date(parseFloat(input) * 1e3)
    };
  });
  addParseFlag("d", match1, "weekday");
  addParseFlag("dd", matchWordRegExp("weekdaysMin"), matchWordCallback("weekdaysMin", "weekday"));
  addParseFlag("ddd", matchWordRegExp("weekdaysShort"), matchWordCallback("weekdaysShort", "weekday"));
  addParseFlag("dddd", matchWordRegExp("weekdays"), matchWordCallback("weekdays", "weekday"));
  addParseFlag("w", match1to2, "week");
  addParseFlag("ww", match2, "week");
  function to24hour(hour, isPM) {
    if (hour !== void 0 && isPM !== void 0) {
      if (isPM) {
        if (hour < 12) {
          return hour + 12;
        }
      } else if (hour === 12) {
        return 0;
      }
    }
    return hour;
  }
  function getFullInputArray(input) {
    var backupDate = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : /* @__PURE__ */ new Date();
    var result = [0, 0, 1, 0, 0, 0, 0];
    var backupArr = [backupDate.getFullYear(), backupDate.getMonth(), backupDate.getDate(), backupDate.getHours(), backupDate.getMinutes(), backupDate.getSeconds(), backupDate.getMilliseconds()];
    var useBackup = true;
    for (var i = 0; i < 7; i++) {
      if (input[i] === void 0) {
        result[i] = useBackup ? backupArr[i] : result[i];
      } else {
        result[i] = input[i];
        useBackup = false;
      }
    }
    return result;
  }
  function createDate$1(y, m2, d, h2, M2, s, ms) {
    var date;
    if (y < 100 && y >= 0) {
      date = new Date(y + 400, m2, d, h2, M2, s, ms);
      if (isFinite(date.getFullYear())) {
        date.setFullYear(y);
      }
    } else {
      date = new Date(y, m2, d, h2, M2, s, ms);
    }
    return date;
  }
  function createUTCDate() {
    var date;
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    var y = args[0];
    if (y < 100 && y >= 0) {
      args[0] += 400;
      date = new Date(Date.UTC.apply(Date, args));
      if (isFinite(date.getUTCFullYear())) {
        date.setUTCFullYear(y);
      }
    } else {
      date = new Date(Date.UTC.apply(Date, args));
    }
    return date;
  }
  function makeParser(dateString, format2, locale2) {
    var tokens = format2.match(formattingTokens);
    if (!tokens) {
      throw new Error();
    }
    var length = tokens.length;
    var mark = {};
    for (var i = 0; i < length; i += 1) {
      var token = tokens[i];
      var parseTo = parseFlags[token];
      if (!parseTo) {
        var word = token.replace(/^\[|\]$/g, "");
        if (dateString.indexOf(word) === 0) {
          dateString = dateString.substr(word.length);
        } else {
          throw new Error("not match");
        }
      } else {
        var regex = typeof parseTo[0] === "function" ? parseTo[0](locale2) : parseTo[0];
        var parser = parseTo[1];
        var value = (regex.exec(dateString) || [])[0];
        var obj = parser(value, locale2);
        mark = _objectSpread({}, mark, {}, obj);
        dateString = dateString.replace(value, "");
      }
    }
    return mark;
  }
  function parse(str, format2) {
    var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    try {
      var _options$locale = options.locale, _locale = _options$locale === void 0 ? locale$1 : _options$locale, _options$backupDate = options.backupDate, backupDate = _options$backupDate === void 0 ? /* @__PURE__ */ new Date() : _options$backupDate;
      var parseResult = makeParser(str, format2, _locale);
      var year = parseResult.year, month = parseResult.month, day = parseResult.day, hour = parseResult.hour, minute = parseResult.minute, second = parseResult.second, millisecond = parseResult.millisecond, isPM = parseResult.isPM, date = parseResult.date, offset = parseResult.offset, weekday = parseResult.weekday, week = parseResult.week;
      if (date) {
        return date;
      }
      var inputArray = [year, month, day, hour, minute, second, millisecond];
      inputArray[3] = to24hour(inputArray[3], isPM);
      if (week !== void 0 && month === void 0 && day === void 0) {
        var firstDate = startOfWeekYear(year === void 0 ? backupDate : new Date(year, 3), {
          firstDayOfWeek: _locale.firstDayOfWeek,
          firstWeekContainsDate: _locale.firstWeekContainsDate
        });
        return new Date(firstDate.getTime() + (week - 1) * 7 * 24 * 3600 * 1e3);
      }
      var parsedDate;
      var result = getFullInputArray(inputArray, backupDate);
      if (offset !== void 0) {
        result[6] += offset * 60 * 1e3;
        parsedDate = createUTCDate.apply(void 0, _toConsumableArray(result));
      } else {
        parsedDate = createDate$1.apply(void 0, _toConsumableArray(result));
      }
      if (weekday !== void 0 && parsedDate.getDay() !== weekday) {
        return /* @__PURE__ */ new Date(NaN);
      }
      return parsedDate;
    } catch (e) {
      return /* @__PURE__ */ new Date(NaN);
    }
  }
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b2) => {
    for (var prop in b2 || (b2 = {}))
      if (__hasOwnProp.call(b2, prop))
        __defNormalProp(a, prop, b2[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b2)) {
        if (__propIsEnum.call(b2, prop))
          __defNormalProp(a, prop, b2[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b2) => __defProps(a, __getOwnPropDescs(b2));
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  const lang = {
    formatLocale: locale$1,
    yearFormat: "YYYY",
    monthFormat: "MMM",
    monthBeforeYear: true
  };
  let defaultLocale = "en";
  const locales = {};
  locales[defaultLocale] = lang;
  function locale(name, object, isLocal = false) {
    if (typeof name !== "string")
      return locales[defaultLocale];
    let l = defaultLocale;
    if (locales[name]) {
      l = name;
    }
    if (object) {
      locales[name] = object;
      l = name;
    }
    if (!isLocal) {
      defaultLocale = l;
    }
    return locales[name] || locales[defaultLocale];
  }
  function getLocale(name) {
    return locale(name, void 0, true);
  }
  function chunk(arr, size) {
    if (!Array.isArray(arr)) {
      return [];
    }
    const result = [];
    const len = arr.length;
    let i = 0;
    size = size || len;
    while (i < len) {
      result.push(arr.slice(i, i += size));
    }
    return result;
  }
  function last(array) {
    return Array.isArray(array) ? array[array.length - 1] : void 0;
  }
  function isPlainObject(obj) {
    return Object.prototype.toString.call(obj) === "[object Object]";
  }
  function pick(obj, props) {
    const res = {};
    if (!isPlainObject(obj))
      return res;
    if (!Array.isArray(props)) {
      props = [props];
    }
    props.forEach((prop) => {
      if (Object.prototype.hasOwnProperty.call(obj, prop)) {
        res[prop] = obj[prop];
      }
    });
    return res;
  }
  function mergeDeep(target, source) {
    if (!isPlainObject(target)) {
      return {};
    }
    let result = target;
    if (isPlainObject(source)) {
      Object.keys(source).forEach((key) => {
        let value = source[key];
        const targetValue = target[key];
        if (isPlainObject(value) && isPlainObject(targetValue)) {
          value = mergeDeep(targetValue, value);
        }
        result = __spreadProps(__spreadValues({}, result), { [key]: value });
      });
    }
    return result;
  }
  function padNumber(value) {
    const num = parseInt(String(value), 10);
    return num < 10 ? `0${num}` : `${num}`;
  }
  function camelcase(str) {
    const camelizeRE = /-(\w)/g;
    return str.replace(camelizeRE, (_, c2) => c2 ? c2.toUpperCase() : "");
  }
  const localeContextKey = "datepicker_locale";
  const prefixClassKey = "datepicker_prefixClass";
  const getWeekKey = "datepicker_getWeek";
  function useLocale() {
    return vue.inject(localeContextKey, vue.shallowRef(getLocale()));
  }
  function provideLocale(lang2) {
    const locale2 = vue.computed(() => {
      if (isPlainObject(lang2.value)) {
        return mergeDeep(getLocale(), lang2.value);
      }
      return getLocale(lang2.value);
    });
    vue.provide(localeContextKey, locale2);
    return locale2;
  }
  function providePrefixClass(value) {
    vue.provide(prefixClassKey, value);
  }
  function usePrefixClass() {
    return vue.inject(prefixClassKey, "mx");
  }
  function provideGetWeek(value) {
    vue.provide(getWeekKey, value);
  }
  function useGetWeek() {
    return vue.inject(getWeekKey, getWeek);
  }
  function getPopupElementSize(element) {
    const originalDisplay = element.style.display;
    const originalVisibility = element.style.visibility;
    element.style.display = "block";
    element.style.visibility = "hidden";
    const styles = window.getComputedStyle(element);
    const width = element.offsetWidth + parseInt(styles.marginLeft, 10) + parseInt(styles.marginRight, 10);
    const height = element.offsetHeight + parseInt(styles.marginTop, 10) + parseInt(styles.marginBottom, 10);
    element.style.display = originalDisplay;
    element.style.visibility = originalVisibility;
    return { width, height };
  }
  function getRelativePosition(el, targetWidth, targetHeight, fixed) {
    let left = 0;
    let top = 0;
    let offsetX = 0;
    let offsetY = 0;
    const relativeRect = el.getBoundingClientRect();
    const dw = document.documentElement.clientWidth;
    const dh = document.documentElement.clientHeight;
    if (fixed) {
      offsetX = window.pageXOffset + relativeRect.left;
      offsetY = window.pageYOffset + relativeRect.top;
    }
    if (dw - relativeRect.left < targetWidth && relativeRect.right < targetWidth) {
      left = offsetX - relativeRect.left + 1;
    } else if (relativeRect.left + relativeRect.width / 2 <= dw / 2) {
      left = offsetX;
    } else {
      left = offsetX + relativeRect.width - targetWidth;
    }
    if (relativeRect.top <= targetHeight && dh - relativeRect.bottom <= targetHeight) {
      top = offsetY + dh - relativeRect.top - targetHeight;
    } else if (relativeRect.top + relativeRect.height / 2 <= dh / 2) {
      top = offsetY + relativeRect.height;
    } else {
      top = offsetY - targetHeight;
    }
    return { left: `${left}px`, top: `${top}px` };
  }
  function getScrollParent(node, until = document.body) {
    if (!node || node === until) {
      return null;
    }
    const style = (value, prop) => getComputedStyle(value, null).getPropertyValue(prop);
    const regex = /(auto|scroll)/;
    const scroll = regex.test(style(node, "overflow") + style(node, "overflow-y") + style(node, "overflow-x"));
    return scroll ? node : getScrollParent(node.parentElement, until);
  }
  let scrollBarWidth;
  function getScrollbarWidth() {
    if (typeof window === "undefined")
      return 0;
    if (scrollBarWidth !== void 0)
      return scrollBarWidth;
    const outer = document.createElement("div");
    outer.style.visibility = "hidden";
    outer.style.overflow = "scroll";
    outer.style.width = "100px";
    outer.style.position = "absolute";
    outer.style.top = "-9999px";
    document.body.appendChild(outer);
    const inner = document.createElement("div");
    inner.style.width = "100%";
    outer.appendChild(inner);
    scrollBarWidth = outer.offsetWidth - inner.offsetWidth;
    outer.parentNode.removeChild(outer);
    return scrollBarWidth;
  }
  const mousedownEvent = "ontouchend" in document ? "touchstart" : "mousedown";
  function rafThrottle(fn) {
    let isRunning = false;
    return function fnBinfRaf(...args) {
      if (isRunning)
        return;
      isRunning = true;
      requestAnimationFrame(() => {
        isRunning = false;
        fn.apply(this, args);
      });
    };
  }
  function defineVueComponent(setup, props) {
    return { setup, name: setup.name, props };
  }
  function withDefault(props, defaultProps) {
    const result = new Proxy(props, {
      get(target, key) {
        const value = target[key];
        if (value !== void 0) {
          return value;
        }
        return defaultProps[key];
      }
    });
    return result;
  }
  const keys = () => (props) => props;
  const resolveProps = (obj, booleanKeys2) => {
    const props = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const camelizeKey = camelcase(key);
        let value = obj[key];
        if (booleanKeys2.indexOf(camelizeKey) !== -1 && value === "") {
          value = true;
        }
        props[camelizeKey] = value;
      }
    }
    return props;
  };
  function Popup(originalProps, {
    slots
  }) {
    const props = withDefault(originalProps, {
      appendToBody: true
    });
    const prefixClass = usePrefixClass();
    const popup = vue.ref(null);
    const position = vue.ref({
      left: "",
      top: ""
    });
    const displayPopup = () => {
      if (!props.visible || !popup.value)
        return;
      const relativeElement = props.getRelativeElement();
      if (!relativeElement)
        return;
      const {
        width,
        height
      } = getPopupElementSize(popup.value);
      position.value = getRelativePosition(relativeElement, width, height, props.appendToBody);
    };
    vue.watchEffect(displayPopup, {
      flush: "post"
    });
    vue.watchEffect((onInvalidate) => {
      const relativeElement = props.getRelativeElement();
      if (!relativeElement)
        return;
      const scrollElement = getScrollParent(relativeElement) || window;
      const handleMove = rafThrottle(displayPopup);
      scrollElement.addEventListener("scroll", handleMove);
      window.addEventListener("resize", handleMove);
      onInvalidate(() => {
        scrollElement.removeEventListener("scroll", handleMove);
        window.removeEventListener("resize", handleMove);
      });
    }, {
      flush: "post"
    });
    const handleClickOutside = (evt) => {
      if (!props.visible)
        return;
      const target = evt.target;
      const el = popup.value;
      const relativeElement = props.getRelativeElement();
      if (el && !el.contains(target) && relativeElement && !relativeElement.contains(target)) {
        props.onClickOutside(evt);
      }
    };
    vue.watchEffect((onInvalidate) => {
      document.addEventListener(mousedownEvent, handleClickOutside);
      onInvalidate(() => {
        document.removeEventListener(mousedownEvent, handleClickOutside);
      });
    });
    return () => {
      return vue.createVNode(vue.Teleport, {
        "to": "body",
        "disabled": !props.appendToBody
      }, {
        default: () => [vue.createVNode(vue.Transition, {
          "name": `${prefixClass}-zoom-in-down`
        }, {
          default: () => {
            var _a;
            return [props.visible && vue.createVNode("div", {
              "ref": popup,
              "class": `${prefixClass}-datepicker-main ${prefixClass}-datepicker-popup ${props.className}`,
              "style": [__spreadValues({
                position: "absolute"
              }, position.value), props.style || {}]
            }, [(_a = slots.default) == null ? void 0 : _a.call(slots)])];
          }
        })]
      });
    };
  }
  const popupProps = keys()(["style", "className", "visible", "appendToBody", "onClickOutside", "getRelativeElement"]);
  var Popup$1 = defineVueComponent(Popup, popupProps);
  const _hoisted_1$2$1 = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 1024 1024",
    width: "1em",
    height: "1em"
  };
  const _hoisted_2$2 = /* @__PURE__ */ vue.createElementVNode("path", { d: "M940.218 107.055H730.764v-60.51H665.6v60.51H363.055v-60.51H297.89v60.51H83.78c-18.617 0-32.581 13.963-32.581 32.581v805.237c0 18.618 13.964 32.582 32.582 32.582h861.09c18.619 0 32.583-13.964 32.583-32.582V139.636c-4.655-18.618-18.619-32.581-37.237-32.581zm-642.327 65.163v60.51h65.164v-60.51h307.2v60.51h65.163v-60.51h176.873v204.8H116.364v-204.8H297.89zM116.364 912.291V442.18H912.29v470.11H116.364z" }, null, -1);
  const _hoisted_3$2 = [
    _hoisted_2$2
  ];
  function render$2(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("svg", _hoisted_1$2$1, _hoisted_3$2);
  }
  const _hoisted_1$1$1 = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 1024 1024",
    width: "1em",
    height: "1em"
  };
  const _hoisted_2$1$1 = /* @__PURE__ */ vue.createElementVNode("path", { d: "M810.005 274.005 572.011 512l237.994 237.995-60.01 60.01L512 572.011 274.005 810.005l-60.01-60.01L451.989 512 213.995 274.005l60.01-60.01L512 451.989l237.995-237.994z" }, null, -1);
  const _hoisted_3$1 = [
    _hoisted_2$1$1
  ];
  function render$1(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("svg", _hoisted_1$1$1, _hoisted_3$1);
  }
  const _hoisted_1$3 = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: "1em",
    height: "1em"
  };
  const _hoisted_2$3 = /* @__PURE__ */ vue.createElementVNode("path", {
    d: "M0 0h24v24H0z",
    fill: "none"
  }, null, -1);
  const _hoisted_3$3 = /* @__PURE__ */ vue.createElementVNode("path", { d: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" }, null, -1);
  const _hoisted_4$1 = /* @__PURE__ */ vue.createElementVNode("path", { d: "M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" }, null, -1);
  const _hoisted_5$1 = [
    _hoisted_2$3,
    _hoisted_3$3,
    _hoisted_4$1
  ];
  function render(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("svg", _hoisted_1$3, _hoisted_5$1);
  }
  function createDate(y, M2 = 0, d = 1, h2 = 0, m2 = 0, s = 0, ms = 0) {
    const date = new Date(y, M2, d, h2, m2, s, ms);
    if (y < 100 && y >= 0) {
      date.setFullYear(y);
    }
    return date;
  }
  function isValidDate(date) {
    return date instanceof Date && !isNaN(date.getTime());
  }
  function isValidRangeDate(dates) {
    return Array.isArray(dates) && dates.length === 2 && dates.every(isValidDate) && dates[0] <= dates[1];
  }
  function isValidDates(dates) {
    return Array.isArray(dates) && dates.every(isValidDate);
  }
  function getValidDate(...values) {
    if (values[0] !== void 0 && values[0] !== null) {
      const date = new Date(values[0]);
      if (isValidDate(date)) {
        return date;
      }
    }
    const rest = values.slice(1);
    if (rest.length) {
      return getValidDate(...rest);
    }
    return /* @__PURE__ */ new Date();
  }
  function startOfYear(value) {
    const date = new Date(value);
    date.setMonth(0, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  function startOfMonth(value) {
    const date = new Date(value);
    date.setDate(1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  function startOfDay(value) {
    const date = new Date(value);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  function getCalendar({
    firstDayOfWeek,
    year,
    month
  }) {
    const arr = [];
    const calendar = createDate(year, month, 0);
    const lastDayInLastMonth = calendar.getDate();
    const firstDayInLastMonth = lastDayInLastMonth - (calendar.getDay() + 7 - firstDayOfWeek) % 7;
    for (let i = firstDayInLastMonth; i <= lastDayInLastMonth; i++) {
      arr.push(createDate(year, month, i - lastDayInLastMonth));
    }
    calendar.setMonth(month + 1, 0);
    const lastDayInCurrentMonth = calendar.getDate();
    for (let i = 1; i <= lastDayInCurrentMonth; i++) {
      arr.push(createDate(year, month, i));
    }
    const lastMonthLength = lastDayInLastMonth - firstDayInLastMonth + 1;
    const nextMonthLength = 6 * 7 - lastMonthLength - lastDayInCurrentMonth;
    for (let i = 1; i <= nextMonthLength; i++) {
      arr.push(createDate(year, month, lastDayInCurrentMonth + i));
    }
    return arr;
  }
  function setMonth(dirtyDate, dirtyMonth) {
    const date = new Date(dirtyDate);
    const month = typeof dirtyMonth === "function" ? dirtyMonth(date.getMonth()) : Number(dirtyMonth);
    const year = date.getFullYear();
    const daysInMonth = createDate(year, month + 1, 0).getDate();
    const day = date.getDate();
    date.setMonth(month, Math.min(day, daysInMonth));
    return date;
  }
  function setYear(dirtyDate, dirtyYear) {
    const date = new Date(dirtyDate);
    const year = typeof dirtyYear === "function" ? dirtyYear(date.getFullYear()) : dirtyYear;
    date.setFullYear(year);
    return date;
  }
  function diffCalendarMonths(dirtyDateLeft, dirtyDateRight) {
    const dateRight = new Date(dirtyDateRight);
    const dateLeft = new Date(dirtyDateLeft);
    const yearDiff = dateRight.getFullYear() - dateLeft.getFullYear();
    const monthDiff = dateRight.getMonth() - dateLeft.getMonth();
    return yearDiff * 12 + monthDiff;
  }
  function assignTime(target, source) {
    const date = new Date(target);
    const time = new Date(source);
    date.setHours(time.getHours(), time.getMinutes(), time.getSeconds());
    return date;
  }
  function PickerInput(originalProps, {
    slots
  }) {
    const props = withDefault(originalProps, {
      editable: true,
      disabled: false,
      clearable: true,
      range: false,
      multiple: false
    });
    const prefixClass = usePrefixClass();
    const userInput = vue.ref(null);
    const innerSeparator = vue.computed(() => {
      return props.separator || (props.range ? " ~ " : ",");
    });
    const isValidValue = (value) => {
      if (props.range) {
        return isValidRangeDate(value);
      }
      if (props.multiple) {
        return isValidDates(value);
      }
      return isValidDate(value);
    };
    const isDisabledValue = (value) => {
      if (Array.isArray(value)) {
        return value.some((v2) => props.disabledDate(v2));
      }
      return props.disabledDate(value);
    };
    const text = vue.computed(() => {
      if (userInput.value !== null) {
        return userInput.value;
      }
      if (typeof props.renderInputText === "function") {
        return props.renderInputText(props.value);
      }
      if (!isValidValue(props.value)) {
        return "";
      }
      if (Array.isArray(props.value)) {
        return props.value.map((v2) => props.formatDate(v2)).join(innerSeparator.value);
      }
      return props.formatDate(props.value);
    });
    const handleClear = (evt) => {
      var _a;
      if (evt) {
        evt.stopPropagation();
      }
      props.onChange(props.range ? [null, null] : null);
      (_a = props.onClear) == null ? void 0 : _a.call(props);
    };
    const handleChange = () => {
      var _a;
      if (!props.editable || userInput.value === null)
        return;
      const text2 = userInput.value.trim();
      userInput.value = null;
      if (text2 === "") {
        handleClear();
        return;
      }
      let date;
      if (props.range) {
        let arr = text2.split(innerSeparator.value);
        if (arr.length !== 2) {
          arr = text2.split(innerSeparator.value.trim());
        }
        date = arr.map((v2) => props.parseDate(v2.trim()));
      } else if (props.multiple) {
        date = text2.split(innerSeparator.value).map((v2) => props.parseDate(v2.trim()));
      } else {
        date = props.parseDate(text2);
      }
      if (isValidValue(date) && !isDisabledValue(date)) {
        props.onChange(date);
      } else {
        (_a = props.onInputError) == null ? void 0 : _a.call(props, text2);
      }
    };
    const handleInput = (evt) => {
      userInput.value = typeof evt === "string" ? evt : evt.target.value;
    };
    const handleKeydown = (evt) => {
      const {
        keyCode
      } = evt;
      if (keyCode === 9) {
        props.onBlur();
      } else if (keyCode === 13) {
        handleChange();
      }
    };
    return () => {
      var _a, _b, _c;
      const showClearIcon = !props.disabled && props.clearable && text.value;
      const inputProps = __spreadProps(__spreadValues({
        name: "date",
        type: "text",
        autocomplete: "off",
        value: text.value,
        class: props.inputClass || `${prefixClass}-input`,
        readonly: !props.editable,
        disabled: props.disabled,
        placeholder: props.placeholder
      }, props.inputAttr), {
        onFocus: props.onFocus,
        onKeydown: handleKeydown,
        onInput: handleInput,
        onChange: handleChange
      });
      return vue.createVNode("div", {
        "class": `${prefixClass}-input-wrapper`,
        "onClick": props.onClick
      }, [((_a = slots.input) == null ? void 0 : _a.call(slots, inputProps)) || vue.createVNode("input", inputProps, null), showClearIcon ? vue.createVNode("i", {
        "class": `${prefixClass}-icon-clear`,
        "onClick": handleClear
      }, [((_b = slots["icon-clear"]) == null ? void 0 : _b.call(slots)) || vue.createVNode(render$1, null, null)]) : null, vue.createVNode("i", {
        "class": `${prefixClass}-icon-calendar`
      }, [((_c = slots["icon-calendar"]) == null ? void 0 : _c.call(slots)) || vue.createVNode(render$2, null, null)])]);
    };
  }
  const pickerInputBaseProps = keys()(["placeholder", "editable", "disabled", "clearable", "inputClass", "inputAttr", "range", "multiple", "separator", "renderInputText", "onInputError", "onClear"]);
  const pickerInputProps = keys()(["value", "formatDate", "parseDate", "disabledDate", "onChange", "onFocus", "onBlur", "onClick", ...pickerInputBaseProps]);
  var PickerInput$1 = defineVueComponent(PickerInput, pickerInputProps);
  function Picker(originalProps, {
    slots
  }) {
    var _a;
    const props = withDefault(originalProps, {
      prefixClass: "mx",
      valueType: "date",
      format: "YYYY-MM-DD",
      type: "date",
      disabledDate: () => false,
      disabledTime: () => false,
      confirmText: "OK"
    });
    providePrefixClass(props.prefixClass);
    provideGetWeek(((_a = props.formatter) == null ? void 0 : _a.getWeek) || getWeek);
    const locale2 = provideLocale(vue.toRef(originalProps, "lang"));
    const container = vue.ref();
    const getContainer = () => container.value;
    const defaultOpen = vue.ref(false);
    const popupVisible = vue.computed(() => {
      return !props.disabled && (typeof props.open === "boolean" ? props.open : defaultOpen.value);
    });
    const openPopup = () => {
      var _a2, _b;
      if (props.disabled || popupVisible.value)
        return;
      defaultOpen.value = true;
      (_a2 = props["onUpdate:open"]) == null ? void 0 : _a2.call(props, true);
      (_b = props.onOpen) == null ? void 0 : _b.call(props);
    };
    const closePopup = () => {
      var _a2, _b;
      if (!popupVisible.value)
        return;
      defaultOpen.value = false;
      (_a2 = props["onUpdate:open"]) == null ? void 0 : _a2.call(props, false);
      (_b = props.onClose) == null ? void 0 : _b.call(props);
    };
    const formatDate = (date, fmt) => {
      fmt = fmt || props.format;
      if (isPlainObject(props.formatter) && typeof props.formatter.stringify === "function") {
        return props.formatter.stringify(date, fmt);
      }
      return format(date, fmt, {
        locale: locale2.value.formatLocale
      });
    };
    const parseDate = (value, fmt) => {
      fmt = fmt || props.format;
      if (isPlainObject(props.formatter) && typeof props.formatter.parse === "function") {
        return props.formatter.parse(value, fmt);
      }
      const backupDate = /* @__PURE__ */ new Date();
      return parse(value, fmt, {
        locale: locale2.value.formatLocale,
        backupDate
      });
    };
    const value2date = (value) => {
      switch (props.valueType) {
        case "date":
          return value instanceof Date ? new Date(value.getTime()) : /* @__PURE__ */ new Date(NaN);
        case "timestamp":
          return typeof value === "number" ? new Date(value) : /* @__PURE__ */ new Date(NaN);
        case "format":
          return typeof value === "string" ? parseDate(value) : /* @__PURE__ */ new Date(NaN);
        default:
          return typeof value === "string" ? parseDate(value, props.valueType) : /* @__PURE__ */ new Date(NaN);
      }
    };
    const date2value = (date) => {
      if (!isValidDate(date))
        return null;
      switch (props.valueType) {
        case "date":
          return date;
        case "timestamp":
          return date.getTime();
        case "format":
          return formatDate(date);
        default:
          return formatDate(date, props.valueType);
      }
    };
    const innerValue = vue.computed(() => {
      const value = props.value;
      if (props.range) {
        return (Array.isArray(value) ? value.slice(0, 2) : [null, null]).map(value2date);
      }
      if (props.multiple) {
        return (Array.isArray(value) ? value : []).map(value2date);
      }
      return value2date(value);
    });
    const emitValue = (date, type, close = true) => {
      var _a2, _b;
      const value = Array.isArray(date) ? date.map(date2value) : date2value(date);
      (_a2 = props["onUpdate:value"]) == null ? void 0 : _a2.call(props, value);
      (_b = props.onChange) == null ? void 0 : _b.call(props, value, type);
      if (close) {
        closePopup();
      }
      return value;
    };
    const currentValue = vue.ref(/* @__PURE__ */ new Date());
    vue.watchEffect(() => {
      if (popupVisible.value) {
        currentValue.value = innerValue.value;
      }
    });
    const handleSelect = (val, type) => {
      if (props.confirm) {
        currentValue.value = val;
      } else {
        emitValue(val, type, !props.multiple && (type === props.type || type === "time"));
      }
    };
    const handleConfirm = () => {
      var _a2;
      const value = emitValue(currentValue.value);
      (_a2 = props.onConfirm) == null ? void 0 : _a2.call(props, value);
    };
    const disabledDateTime = (v2) => {
      return props.disabledDate(v2) || props.disabledTime(v2);
    };
    const renderSidebar = (slotProps) => {
      var _a2;
      const {
        prefixClass
      } = props;
      return vue.createVNode("div", {
        "class": `${prefixClass}-datepicker-sidebar`
      }, [(_a2 = slots.sidebar) == null ? void 0 : _a2.call(slots, slotProps), (props.shortcuts || []).map((v2, i) => vue.createVNode("button", {
        "key": i,
        "data-index": i,
        "type": "button",
        "class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-btn-shortcut`,
        "onClick": () => {
          var _a3;
          const date = (_a3 = v2.onClick) == null ? void 0 : _a3.call(v2);
          if (date) {
            emitValue(date);
          }
        }
      }, [v2.text]))]);
    };
    return () => {
      var _a2, _b;
      const {
        prefixClass,
        disabled,
        confirm,
        range,
        popupClass,
        popupStyle,
        appendToBody
      } = props;
      const slotProps = {
        value: currentValue.value,
        ["onUpdate:value"]: handleSelect,
        emit: emitValue
      };
      const header = slots.header && vue.createVNode("div", {
        "class": `${prefixClass}-datepicker-header`
      }, [slots.header(slotProps)]);
      const footer = (slots.footer || confirm) && vue.createVNode("div", {
        "class": `${prefixClass}-datepicker-footer`
      }, [(_a2 = slots.footer) == null ? void 0 : _a2.call(slots, slotProps), confirm && vue.createVNode("button", {
        "type": "button",
        "class": `${prefixClass}-btn ${prefixClass}-datepicker-btn-confirm`,
        "onClick": handleConfirm
      }, [props.confirmText])]);
      const content = (_b = slots.content) == null ? void 0 : _b.call(slots, slotProps);
      const sidedar = (slots.sidebar || props.shortcuts) && renderSidebar(slotProps);
      return vue.createVNode("div", {
        "ref": container,
        "class": {
          [`${prefixClass}-datepicker`]: true,
          [`${prefixClass}-datepicker-range`]: range,
          disabled
        }
      }, [vue.createVNode(PickerInput$1, __spreadProps(__spreadValues({}, pick(props, pickerInputBaseProps)), {
        "value": innerValue.value,
        "formatDate": formatDate,
        "parseDate": parseDate,
        "disabledDate": disabledDateTime,
        "onChange": emitValue,
        "onClick": openPopup,
        "onFocus": openPopup,
        "onBlur": closePopup
      }), pick(slots, ["icon-calendar", "icon-clear", "input"])), vue.createVNode(Popup$1, {
        "className": popupClass,
        "style": popupStyle,
        "visible": popupVisible.value,
        "appendToBody": appendToBody,
        "getRelativeElement": getContainer,
        "onClickOutside": closePopup
      }, {
        default: () => [sidedar, vue.createVNode("div", {
          "class": `${prefixClass}-datepicker-content`
        }, [header, content, footer])]
      })]);
    };
  }
  const pickerbaseProps = keys()(["value", "valueType", "type", "format", "formatter", "lang", "prefixClass", "appendToBody", "open", "popupClass", "popupStyle", "confirm", "confirmText", "shortcuts", "disabledDate", "disabledTime", "onOpen", "onClose", "onConfirm", "onChange", "onUpdate:open", "onUpdate:value"]);
  const pickerProps = [...pickerbaseProps, ...pickerInputBaseProps];
  var Picker$1 = defineVueComponent(Picker, pickerProps);
  function ButtonIcon(_a) {
    var _b = _a, {
      value
    } = _b, rest = __objRest(_b, [
      "value"
    ]);
    const prefixClass = usePrefixClass();
    return vue.createVNode("button", __spreadProps(__spreadValues({}, rest), {
      "type": "button",
      "class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-btn-icon-${value}`
    }), [vue.createVNode("i", {
      "class": `${prefixClass}-icon-${value}`
    }, null)]);
  }
  function TableHeader({
    type,
    calendar,
    onUpdateCalendar
  }, {
    slots
  }) {
    var _a;
    const prefixClass = usePrefixClass();
    const lastMonth = () => {
      onUpdateCalendar(setMonth(calendar, (v2) => v2 - 1));
    };
    const nextMonth = () => {
      onUpdateCalendar(setMonth(calendar, (v2) => v2 + 1));
    };
    const lastYear = () => {
      onUpdateCalendar(setYear(calendar, (v2) => v2 - 1));
    };
    const nextYear = () => {
      onUpdateCalendar(setYear(calendar, (v2) => v2 + 1));
    };
    const lastDecade = () => {
      onUpdateCalendar(setYear(calendar, (v2) => v2 - 10));
    };
    const nextDecade = () => {
      onUpdateCalendar(setYear(calendar, (v2) => v2 + 10));
    };
    return vue.createVNode("div", {
      "class": `${prefixClass}-calendar-header`
    }, [vue.createVNode(ButtonIcon, {
      "value": "double-left",
      "onClick": type === "year" ? lastDecade : lastYear
    }, null), type === "date" && vue.createVNode(ButtonIcon, {
      "value": "left",
      "onClick": lastMonth
    }, null), vue.createVNode(ButtonIcon, {
      "value": "double-right",
      "onClick": type === "year" ? nextDecade : nextYear
    }, null), type === "date" && vue.createVNode(ButtonIcon, {
      "value": "right",
      "onClick": nextMonth
    }, null), vue.createVNode("span", {
      "class": `${prefixClass}-calendar-header-label`
    }, [(_a = slots.default) == null ? void 0 : _a.call(slots)])]);
  }
  function TableDate({
    calendar,
    isWeekMode,
    showWeekNumber,
    titleFormat,
    getWeekActive,
    getCellClasses,
    onSelect,
    onUpdatePanel,
    onUpdateCalendar,
    onDateMouseEnter,
    onDateMouseLeave
  }) {
    const prefixClass = usePrefixClass();
    const getWeekNumber = useGetWeek();
    const locale2 = useLocale().value;
    const {
      yearFormat,
      monthBeforeYear,
      monthFormat = "MMM",
      formatLocale
    } = locale2;
    const firstDayOfWeek = formatLocale.firstDayOfWeek || 0;
    let days = locale2.days || formatLocale.weekdaysMin;
    days = days.concat(days).slice(firstDayOfWeek, firstDayOfWeek + 7);
    const year = calendar.getFullYear();
    const month = calendar.getMonth();
    const dates = chunk(getCalendar({
      firstDayOfWeek,
      year,
      month
    }), 7);
    const formatDate = (date, fmt) => {
      return format(date, fmt, {
        locale: locale2.formatLocale
      });
    };
    const handlePanelChange = (panel) => {
      onUpdatePanel(panel);
    };
    const getCellDate = (el) => {
      const index2 = el.getAttribute("data-index");
      const [row, col] = index2.split(",").map((v2) => parseInt(v2, 10));
      const value = dates[row][col];
      return new Date(value);
    };
    const handleCellClick = (evt) => {
      onSelect(getCellDate(evt.currentTarget));
    };
    const handleMouseEnter = (evt) => {
      if (onDateMouseEnter) {
        onDateMouseEnter(getCellDate(evt.currentTarget));
      }
    };
    const handleMouseLeave = (evt) => {
      if (onDateMouseLeave) {
        onDateMouseLeave(getCellDate(evt.currentTarget));
      }
    };
    const yearLabel = vue.createVNode("button", {
      "type": "button",
      "class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-btn-current-year`,
      "onClick": () => handlePanelChange("year")
    }, [formatDate(calendar, yearFormat)]);
    const monthLabel = vue.createVNode("button", {
      "type": "button",
      "class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-btn-current-month`,
      "onClick": () => handlePanelChange("month")
    }, [formatDate(calendar, monthFormat)]);
    showWeekNumber = typeof showWeekNumber === "boolean" ? showWeekNumber : isWeekMode;
    return vue.createVNode("div", {
      "class": [`${prefixClass}-calendar ${prefixClass}-calendar-panel-date`, {
        [`${prefixClass}-calendar-week-mode`]: isWeekMode
      }]
    }, [vue.createVNode(TableHeader, {
      "type": "date",
      "calendar": calendar,
      "onUpdateCalendar": onUpdateCalendar
    }, {
      default: () => [monthBeforeYear ? [monthLabel, yearLabel] : [yearLabel, monthLabel]]
    }), vue.createVNode("div", {
      "class": `${prefixClass}-calendar-content`
    }, [vue.createVNode("table", {
      "class": `${prefixClass}-table ${prefixClass}-table-date`
    }, [vue.createVNode("thead", null, [vue.createVNode("tr", null, [showWeekNumber && vue.createVNode("th", {
      "class": `${prefixClass}-week-number-header`
    }, null), days.map((day) => vue.createVNode("th", {
      "key": day
    }, [day]))])]), vue.createVNode("tbody", null, [dates.map((row, i) => vue.createVNode("tr", {
      "key": i,
      "class": [`${prefixClass}-date-row`, {
        [`${prefixClass}-active-week`]: getWeekActive(row)
      }]
    }, [showWeekNumber && vue.createVNode("td", {
      "class": `${prefixClass}-week-number`,
      "data-index": `${i},0`,
      "onClick": handleCellClick
    }, [vue.createVNode("div", null, [getWeekNumber(row[0])])]), row.map((cell, j2) => vue.createVNode("td", {
      "key": j2,
      "class": ["cell", getCellClasses(cell)],
      "title": formatDate(cell, titleFormat),
      "data-index": `${i},${j2}`,
      "onClick": handleCellClick,
      "onMouseenter": handleMouseEnter,
      "onMouseleave": handleMouseLeave
    }, [vue.createVNode("div", null, [cell.getDate()])]))]))])])])]);
  }
  function TableMonth({
    calendar,
    getCellClasses,
    onSelect,
    onUpdateCalendar,
    onUpdatePanel
  }) {
    const prefixClass = usePrefixClass();
    const locale2 = useLocale().value;
    const months = locale2.months || locale2.formatLocale.monthsShort;
    const getDate = (month) => {
      return createDate(calendar.getFullYear(), month);
    };
    const handleClick = (evt) => {
      const target = evt.currentTarget;
      const month = target.getAttribute("data-month");
      onSelect(getDate(parseInt(month, 10)));
    };
    return vue.createVNode("div", {
      "class": `${prefixClass}-calendar ${prefixClass}-calendar-panel-month`
    }, [vue.createVNode(TableHeader, {
      "type": "month",
      "calendar": calendar,
      "onUpdateCalendar": onUpdateCalendar
    }, {
      default: () => [vue.createVNode("button", {
        "type": "button",
        "class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-btn-current-year`,
        "onClick": () => onUpdatePanel("year")
      }, [calendar.getFullYear()])]
    }), vue.createVNode("div", {
      "class": `${prefixClass}-calendar-content`
    }, [vue.createVNode("table", {
      "class": `${prefixClass}-table ${prefixClass}-table-month`
    }, [chunk(months, 3).map((row, i) => vue.createVNode("tr", {
      "key": i
    }, [row.map((cell, j2) => {
      const month = i * 3 + j2;
      return vue.createVNode("td", {
        "key": j2,
        "class": ["cell", getCellClasses(getDate(month))],
        "data-month": month,
        "onClick": handleClick
      }, [vue.createVNode("div", null, [cell])]);
    })]))])])]);
  }
  const getDefaultYears = (calendar) => {
    const firstYear = Math.floor(calendar.getFullYear() / 10) * 10;
    const years = [];
    for (let i = 0; i < 10; i++) {
      years.push(firstYear + i);
    }
    return chunk(years, 2);
  };
  function TableYear({
    calendar,
    getCellClasses = () => [],
    getYearPanel = getDefaultYears,
    onSelect,
    onUpdateCalendar
  }) {
    const prefixClass = usePrefixClass();
    const getDate = (year) => {
      return createDate(year, 0);
    };
    const handleClick = (evt) => {
      const target = evt.currentTarget;
      const year = target.getAttribute("data-year");
      onSelect(getDate(parseInt(year, 10)));
    };
    const years = getYearPanel(new Date(calendar));
    const firstYear = years[0][0];
    const lastYear = last(last(years));
    return vue.createVNode("div", {
      "class": `${prefixClass}-calendar ${prefixClass}-calendar-panel-year`
    }, [vue.createVNode(TableHeader, {
      "type": "year",
      "calendar": calendar,
      "onUpdateCalendar": onUpdateCalendar
    }, {
      default: () => [vue.createVNode("span", null, [firstYear]), vue.createVNode("span", {
        "class": `${prefixClass}-calendar-decade-separator`
      }, null), vue.createVNode("span", null, [lastYear])]
    }), vue.createVNode("div", {
      "class": `${prefixClass}-calendar-content`
    }, [vue.createVNode("table", {
      "class": `${prefixClass}-table ${prefixClass}-table-year`
    }, [years.map((row, i) => vue.createVNode("tr", {
      "key": i
    }, [row.map((cell, j2) => vue.createVNode("td", {
      "key": j2,
      "class": ["cell", getCellClasses(getDate(cell))],
      "data-year": cell,
      "onClick": handleClick
    }, [vue.createVNode("div", null, [cell])]))]))])])]);
  }
  function Calendar(originalProps) {
    const props = withDefault(originalProps, {
      defaultValue: startOfDay(/* @__PURE__ */ new Date()),
      type: "date",
      disabledDate: () => false,
      getClasses: () => [],
      titleFormat: "YYYY-MM-DD"
    });
    const innerValue = vue.computed(() => {
      const value = Array.isArray(props.value) ? props.value : [props.value];
      return value.filter(isValidDate).map((v2) => {
        if (props.type === "year")
          return startOfYear(v2);
        if (props.type === "month")
          return startOfMonth(v2);
        return startOfDay(v2);
      });
    });
    const innerCalendar = vue.ref(/* @__PURE__ */ new Date());
    vue.watchEffect(() => {
      let calendarDate = props.calendar;
      if (!isValidDate(calendarDate)) {
        const {
          length
        } = innerValue.value;
        calendarDate = getValidDate(length > 0 ? innerValue.value[length - 1] : props.defaultValue);
      }
      innerCalendar.value = startOfMonth(calendarDate);
    });
    const handleCalendarChange = (calendar) => {
      var _a;
      innerCalendar.value = calendar;
      (_a = props.onCalendarChange) == null ? void 0 : _a.call(props, calendar);
    };
    const panel = vue.ref("date");
    vue.watchEffect(() => {
      const panels = ["date", "month", "year"];
      const index2 = Math.max(panels.indexOf(props.type), panels.indexOf(props.defaultPanel));
      panel.value = index2 !== -1 ? panels[index2] : "date";
    });
    const handelPanelChange = (value) => {
      var _a;
      const oldPanel = panel.value;
      panel.value = value;
      (_a = props.onPanelChange) == null ? void 0 : _a.call(props, value, oldPanel);
    };
    const isDisabled = (date) => {
      return props.disabledDate(new Date(date), innerValue.value);
    };
    const emitDate = (date, type) => {
      var _a, _b, _c;
      if (!isDisabled(date)) {
        (_a = props.onPick) == null ? void 0 : _a.call(props, date);
        if (props.multiple === true) {
          const nextDates = innerValue.value.filter((v2) => v2.getTime() !== date.getTime());
          if (nextDates.length === innerValue.value.length) {
            nextDates.push(date);
          }
          (_b = props["onUpdate:value"]) == null ? void 0 : _b.call(props, nextDates, type);
        } else {
          (_c = props["onUpdate:value"]) == null ? void 0 : _c.call(props, date, type);
        }
      }
    };
    const handleSelectDate = (date) => {
      emitDate(date, props.type === "week" ? "week" : "date");
    };
    const handleSelectYear = (date) => {
      if (props.type === "year") {
        emitDate(date, "year");
      } else {
        handleCalendarChange(date);
        handelPanelChange("month");
        if (props.partialUpdate && innerValue.value.length === 1) {
          const value = setYear(innerValue.value[0], date.getFullYear());
          emitDate(value, "year");
        }
      }
    };
    const handleSelectMonth = (date) => {
      if (props.type === "month") {
        emitDate(date, "month");
      } else {
        handleCalendarChange(date);
        handelPanelChange("date");
        if (props.partialUpdate && innerValue.value.length === 1) {
          const value = setMonth(setYear(innerValue.value[0], date.getFullYear()), date.getMonth());
          emitDate(value, "month");
        }
      }
    };
    const getCellClasses = (cellDate, classes = []) => {
      if (isDisabled(cellDate)) {
        classes.push("disabled");
      } else if (innerValue.value.some((v2) => v2.getTime() === cellDate.getTime())) {
        classes.push("active");
      }
      return classes.concat(props.getClasses(cellDate, innerValue.value, classes.join(" ")));
    };
    const getDateClasses = (cellDate) => {
      const notCurrentMonth = cellDate.getMonth() !== innerCalendar.value.getMonth();
      const classes = [];
      if (cellDate.getTime() === (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0)) {
        classes.push("today");
      }
      if (notCurrentMonth) {
        classes.push("not-current-month");
      }
      return getCellClasses(cellDate, classes);
    };
    const getMonthClasses = (cellDate) => {
      if (props.type !== "month") {
        return innerCalendar.value.getMonth() === cellDate.getMonth() ? "active" : "";
      }
      return getCellClasses(cellDate);
    };
    const getYearClasses = (cellDate) => {
      if (props.type !== "year") {
        return innerCalendar.value.getFullYear() === cellDate.getFullYear() ? "active" : "";
      }
      return getCellClasses(cellDate);
    };
    const getWeekActive = (row) => {
      if (props.type !== "week")
        return false;
      const start = row[0].getTime();
      const end = row[6].getTime();
      return innerValue.value.some((v2) => {
        const time = v2.getTime();
        return time >= start && time <= end;
      });
    };
    return () => {
      if (panel.value === "year") {
        return vue.createVNode(TableYear, {
          "calendar": innerCalendar.value,
          "getCellClasses": getYearClasses,
          "getYearPanel": props.getYearPanel,
          "onSelect": handleSelectYear,
          "onUpdateCalendar": handleCalendarChange
        }, null);
      }
      if (panel.value === "month") {
        return vue.createVNode(TableMonth, {
          "calendar": innerCalendar.value,
          "getCellClasses": getMonthClasses,
          "onSelect": handleSelectMonth,
          "onUpdatePanel": handelPanelChange,
          "onUpdateCalendar": handleCalendarChange
        }, null);
      }
      return vue.createVNode(TableDate, {
        "isWeekMode": props.type === "week",
        "showWeekNumber": props.showWeekNumber,
        "titleFormat": props.titleFormat,
        "calendar": innerCalendar.value,
        "getCellClasses": getDateClasses,
        "getWeekActive": getWeekActive,
        "onSelect": handleSelectDate,
        "onUpdatePanel": handelPanelChange,
        "onUpdateCalendar": handleCalendarChange,
        "onDateMouseEnter": props.onDateMouseEnter,
        "onDateMouseLeave": props.onDateMouseLeave
      }, null);
    };
  }
  const calendarProps = keys()(["type", "value", "defaultValue", "defaultPanel", "disabledDate", "getClasses", "calendar", "multiple", "partialUpdate", "showWeekNumber", "titleFormat", "getYearPanel", "onDateMouseEnter", "onDateMouseLeave", "onCalendarChange", "onPanelChange", "onUpdate:value", "onPick"]);
  var Calendar$1 = defineVueComponent(Calendar, calendarProps);
  const inRange = (date, range) => {
    const value = date.getTime();
    let [min, max] = range.map((v2) => v2.getTime());
    if (min > max) {
      [min, max] = [max, min];
    }
    return value > min && value < max;
  };
  function CalendarRange(originalProps) {
    const props = withDefault(originalProps, {
      defaultValue: /* @__PURE__ */ new Date(),
      type: "date"
    });
    const prefixClass = usePrefixClass();
    const defaultValues = vue.computed(() => {
      let values = Array.isArray(props.defaultValue) ? props.defaultValue : [props.defaultValue, props.defaultValue];
      values = values.map((v2) => startOfDay(v2));
      if (isValidRangeDate(values)) {
        return values;
      }
      return [/* @__PURE__ */ new Date(), /* @__PURE__ */ new Date()].map((v2) => startOfDay(v2));
    });
    const innerValue = vue.ref([/* @__PURE__ */ new Date(NaN), /* @__PURE__ */ new Date(NaN)]);
    vue.watchEffect(() => {
      if (isValidRangeDate(props.value)) {
        innerValue.value = props.value;
      }
    });
    const handlePick = (date, type) => {
      var _a;
      const [startValue, endValue] = innerValue.value;
      if (isValidDate(startValue) && !isValidDate(endValue)) {
        if (startValue.getTime() > date.getTime()) {
          innerValue.value = [date, startValue];
        } else {
          innerValue.value = [startValue, date];
        }
        (_a = props["onUpdate:value"]) == null ? void 0 : _a.call(props, innerValue.value, type);
      } else {
        innerValue.value = [date, /* @__PURE__ */ new Date(NaN)];
      }
    };
    const defaultCalendars = vue.ref([/* @__PURE__ */ new Date(), /* @__PURE__ */ new Date()]);
    const calendars = vue.computed(() => {
      return isValidRangeDate(props.calendar) ? props.calendar : defaultCalendars.value;
    });
    const calendarMinDiff = vue.computed(() => {
      if (props.type === "year")
        return 10 * 12;
      if (props.type === "month")
        return 1 * 12;
      return 1;
    });
    const updateCalendars = (dates, index2) => {
      var _a;
      const diff = diffCalendarMonths(dates[0], dates[1]);
      const gap = calendarMinDiff.value - diff;
      if (gap > 0) {
        const anotherIndex = index2 === 1 ? 0 : 1;
        dates[anotherIndex] = setMonth(dates[anotherIndex], (v2) => v2 + (anotherIndex === 0 ? -gap : gap));
      }
      defaultCalendars.value = dates;
      (_a = props.onCalendarChange) == null ? void 0 : _a.call(props, dates, index2);
    };
    const updateCalendarStart = (date) => {
      updateCalendars([date, calendars.value[1]], 0);
    };
    const updateCalendarEnd = (date) => {
      updateCalendars([calendars.value[0], date], 1);
    };
    vue.watchEffect(() => {
      const dates = isValidRangeDate(props.value) ? props.value : defaultValues.value;
      updateCalendars(dates.slice(0, 2));
    });
    const hoveredValue = vue.ref(null);
    const handleMouseEnter = (v2) => hoveredValue.value = v2;
    const handleMouseLeave = () => hoveredValue.value = null;
    const getRangeClasses = (cellDate, currentDates, classnames) => {
      const outerClasses = props.getClasses ? props.getClasses(cellDate, currentDates, classnames) : [];
      const classes = Array.isArray(outerClasses) ? outerClasses : [outerClasses];
      if (/disabled|active/.test(classnames))
        return classes;
      if (currentDates.length === 2 && inRange(cellDate, currentDates)) {
        classes.push("in-range");
      }
      if (currentDates.length === 1 && hoveredValue.value && inRange(cellDate, [currentDates[0], hoveredValue.value])) {
        return classes.concat("hover-in-range");
      }
      return classes;
    };
    return () => {
      const calendarRange = calendars.value.map((calendar, index2) => {
        const calendarProps2 = __spreadProps(__spreadValues({}, props), {
          calendar,
          value: innerValue.value,
          defaultValue: defaultValues.value[index2],
          getClasses: getRangeClasses,
          partialUpdate: false,
          multiple: false,
          ["onUpdate:value"]: handlePick,
          onCalendarChange: index2 === 0 ? updateCalendarStart : updateCalendarEnd,
          onDateMouseLeave: handleMouseLeave,
          onDateMouseEnter: handleMouseEnter
        });
        return vue.createVNode(Calendar$1, calendarProps2, null);
      });
      return vue.createVNode("div", {
        "class": `${prefixClass}-calendar-range`
      }, [calendarRange]);
    };
  }
  const calendarRangeProps = calendarProps;
  var CalendarRange$1 = defineVueComponent(CalendarRange, calendarRangeProps);
  const ScrollbarVertical = vue.defineComponent({
    setup(props, {
      slots
    }) {
      const prefixClass = usePrefixClass();
      const wrapper = vue.ref();
      const thumbHeight = vue.ref("");
      const thumbTop = vue.ref("");
      const getThumbHeight = () => {
        if (!wrapper.value)
          return;
        const el = wrapper.value;
        const heightPercentage = el.clientHeight * 100 / el.scrollHeight;
        thumbHeight.value = heightPercentage < 100 ? `${heightPercentage}%` : "";
      };
      vue.onMounted(getThumbHeight);
      const scrollbarWidth = getScrollbarWidth();
      const handleScroll = (evt) => {
        const el = evt.currentTarget;
        const {
          scrollHeight,
          scrollTop
        } = el;
        thumbTop.value = `${scrollTop * 100 / scrollHeight}%`;
      };
      let draggable = false;
      let prevY = 0;
      const handleDragstart = (evt) => {
        evt.stopImmediatePropagation();
        const el = evt.currentTarget;
        const {
          offsetTop
        } = el;
        draggable = true;
        prevY = evt.clientY - offsetTop;
      };
      const handleDraging = (evt) => {
        if (!draggable || !wrapper.value)
          return;
        const {
          clientY
        } = evt;
        const {
          scrollHeight,
          clientHeight
        } = wrapper.value;
        const offsetY = clientY - prevY;
        const top = offsetY * scrollHeight / clientHeight;
        wrapper.value.scrollTop = top;
      };
      const handleDragend = () => {
        draggable = false;
      };
      vue.onMounted(() => {
        document.addEventListener("mousemove", handleDraging);
        document.addEventListener("mouseup", handleDragend);
      });
      vue.onUnmounted(() => {
        document.addEventListener("mousemove", handleDraging);
        document.addEventListener("mouseup", handleDragend);
      });
      return () => {
        var _a;
        return vue.createVNode("div", {
          "class": `${prefixClass}-scrollbar`,
          "style": {
            position: "relative",
            overflow: "hidden"
          }
        }, [vue.createVNode("div", {
          "ref": wrapper,
          "class": `${prefixClass}-scrollbar-wrap`,
          "style": {
            marginRight: `-${scrollbarWidth}px`
          },
          "onScroll": handleScroll
        }, [(_a = slots.default) == null ? void 0 : _a.call(slots)]), vue.createVNode("div", {
          "class": `${prefixClass}-scrollbar-track`
        }, [vue.createVNode("div", {
          "class": `${prefixClass}-scrollbar-thumb`,
          "style": {
            height: thumbHeight.value,
            top: thumbTop.value
          },
          "onMousedown": handleDragstart
        }, null)])]);
      };
    }
  });
  function Columns({
    options,
    getClasses,
    onSelect
  }) {
    const prefixClass = usePrefixClass();
    const handleSelect = (evt) => {
      const target = evt.target;
      const currentTarget = evt.currentTarget;
      if (target.tagName.toUpperCase() !== "LI")
        return;
      const type = currentTarget.getAttribute("data-type");
      const col = parseInt(currentTarget.getAttribute("data-index"), 10);
      const index2 = parseInt(target.getAttribute("data-index"), 10);
      const value = options[col].list[index2].value;
      onSelect(value, type);
    };
    return vue.createVNode("div", {
      "class": `${prefixClass}-time-columns`
    }, [options.map((col, i) => vue.createVNode(ScrollbarVertical, {
      "key": col.type,
      "class": `${prefixClass}-time-column`
    }, {
      default: () => [vue.createVNode("ul", {
        "class": `${prefixClass}-time-list`,
        "data-index": i,
        "data-type": col.type,
        "onClick": handleSelect
      }, [col.list.map((item, j2) => vue.createVNode("li", {
        "key": item.text,
        "data-index": j2,
        "class": [`${prefixClass}-time-item`, getClasses(item.value, col.type)]
      }, [item.text]))])]
    }))]);
  }
  function _isSlot(s) {
    return typeof s === "function" || Object.prototype.toString.call(s) === "[object Object]" && !vue.isVNode(s);
  }
  function FixedList(props) {
    let _slot;
    const prefixClass = usePrefixClass();
    return vue.createVNode(ScrollbarVertical, null, _isSlot(_slot = props.options.map((item) => vue.createVNode("div", {
      "key": item.text,
      "class": [`${prefixClass}-time-option`, props.getClasses(item.value, "time")],
      "onClick": () => props.onSelect(item.value, "time")
    }, [item.text]))) ? _slot : {
      default: () => [_slot]
    });
  }
  function generateList({
    length,
    step = 1,
    options
  }) {
    if (Array.isArray(options)) {
      return options.filter((v2) => v2 >= 0 && v2 < length);
    }
    if (step <= 0) {
      step = 1;
    }
    const arr = [];
    for (let i = 0; i < length; i += step) {
      arr.push(i);
    }
    return arr;
  }
  function getColumnOptions(date, options) {
    let { showHour, showMinute, showSecond, use12h } = options;
    const format2 = options.format || "HH:mm:ss";
    showHour = typeof showHour === "boolean" ? showHour : /[HhKk]/.test(format2);
    showMinute = typeof showMinute === "boolean" ? showMinute : /m/.test(format2);
    showSecond = typeof showSecond === "boolean" ? showSecond : /s/.test(format2);
    use12h = typeof use12h === "boolean" ? use12h : /a/i.test(format2);
    const columns = [];
    const isPM = use12h && date.getHours() >= 12;
    if (showHour) {
      columns.push({
        type: "hour",
        list: generateList({
          length: use12h ? 12 : 24,
          step: options.hourStep,
          options: options.hourOptions
        }).map((num) => {
          const text = num === 0 && use12h ? "12" : padNumber(num);
          const value = new Date(date);
          value.setHours(isPM ? num + 12 : num);
          return { value, text };
        })
      });
    }
    if (showMinute) {
      columns.push({
        type: "minute",
        list: generateList({
          length: 60,
          step: options.minuteStep,
          options: options.minuteOptions
        }).map((num) => {
          const value = new Date(date);
          value.setMinutes(num);
          return { value, text: padNumber(num) };
        })
      });
    }
    if (showSecond) {
      columns.push({
        type: "second",
        list: generateList({
          length: 60,
          step: options.secondStep,
          options: options.secondOptions
        }).map((num) => {
          const value = new Date(date);
          value.setSeconds(num);
          return { value, text: padNumber(num) };
        })
      });
    }
    if (use12h) {
      columns.push({
        type: "ampm",
        list: ["AM", "PM"].map((text, i) => {
          const value = new Date(date);
          value.setHours(value.getHours() % 12 + i * 12);
          return { text, value };
        })
      });
    }
    return columns;
  }
  function parseOption(time = "") {
    const values = time.split(":");
    if (values.length >= 2) {
      const hours = parseInt(values[0], 10);
      const minutes = parseInt(values[1], 10);
      return {
        hours,
        minutes
      };
    }
    return null;
  }
  function getFixedOptions({
    date,
    option,
    format: format2,
    formatDate
  }) {
    const result = [];
    if (typeof option === "function") {
      return option() || [];
    }
    const start = parseOption(option.start);
    const end = parseOption(option.end);
    const step = parseOption(option.step);
    const fmt = option.format || format2;
    if (start && end && step) {
      const startMinutes = start.minutes + start.hours * 60;
      const endMinutes = end.minutes + end.hours * 60;
      const stepMinutes = step.minutes + step.hours * 60;
      const len = Math.floor((endMinutes - startMinutes) / stepMinutes);
      for (let i = 0; i <= len; i++) {
        const timeMinutes = startMinutes + i * stepMinutes;
        const hours = Math.floor(timeMinutes / 60);
        const minutes = timeMinutes % 60;
        const value = new Date(date);
        value.setHours(hours, minutes, 0);
        result.push({
          value,
          text: formatDate(value, fmt)
        });
      }
    }
    return result;
  }
  const scrollTo = (element, to2, duration = 0) => {
    if (duration <= 0) {
      requestAnimationFrame(() => {
        element.scrollTop = to2;
      });
      return;
    }
    const difference = to2 - element.scrollTop;
    const tick = difference / duration * 10;
    requestAnimationFrame(() => {
      const scrollTop = element.scrollTop + tick;
      if (scrollTop >= to2) {
        element.scrollTop = to2;
        return;
      }
      element.scrollTop = scrollTop;
      scrollTo(element, to2, duration - 10);
    });
  };
  function TimePanel(originalProps) {
    const props = withDefault(originalProps, {
      defaultValue: startOfDay(/* @__PURE__ */ new Date()),
      format: "HH:mm:ss",
      timeTitleFormat: "YYYY-MM-DD",
      disabledTime: () => false,
      scrollDuration: 100
    });
    const prefixClass = usePrefixClass();
    const locale2 = useLocale();
    const formatDate = (date, fmt) => {
      return format(date, fmt, {
        locale: locale2.value.formatLocale
      });
    };
    const innerValue = vue.ref(/* @__PURE__ */ new Date());
    vue.watchEffect(() => {
      innerValue.value = getValidDate(props.value, props.defaultValue);
    });
    const isDisabledTimes = (value) => {
      if (Array.isArray(value)) {
        return value.every((v2) => props.disabledTime(new Date(v2)));
      }
      return props.disabledTime(new Date(value));
    };
    const isDisabledHour = (date) => {
      const value = new Date(date);
      return isDisabledTimes([value.getTime(), value.setMinutes(0, 0, 0), value.setMinutes(59, 59, 999)]);
    };
    const isDisabledMinute = (date) => {
      const value = new Date(date);
      return isDisabledTimes([value.getTime(), value.setSeconds(0, 0), value.setSeconds(59, 999)]);
    };
    const isDisabledAMPM = (date) => {
      const value = new Date(date);
      const minHour = value.getHours() < 12 ? 0 : 12;
      const maxHour = minHour + 11;
      return isDisabledTimes([value.getTime(), value.setHours(minHour, 0, 0, 0), value.setHours(maxHour, 59, 59, 999)]);
    };
    const isDisabled = (date, type) => {
      if (type === "hour") {
        return isDisabledHour(date);
      }
      if (type === "minute") {
        return isDisabledMinute(date);
      }
      if (type === "ampm") {
        return isDisabledAMPM(date);
      }
      return isDisabledTimes(date);
    };
    const handleSelect = (value, type) => {
      var _a;
      if (!isDisabled(value, type)) {
        const date = new Date(value);
        innerValue.value = date;
        if (!isDisabledTimes(date)) {
          (_a = props["onUpdate:value"]) == null ? void 0 : _a.call(props, date, type);
        }
      }
    };
    const getClasses = (cellDate, type) => {
      if (isDisabled(cellDate, type)) {
        return "disabled";
      }
      if (cellDate.getTime() === innerValue.value.getTime()) {
        return "active";
      }
      return "";
    };
    const container = vue.ref();
    const scrollToSelected = (duration) => {
      if (!container.value)
        return;
      const elements = container.value.querySelectorAll(".active");
      for (let i = 0; i < elements.length; i++) {
        const element = elements[i];
        const scrollElement = getScrollParent(element, container.value);
        if (scrollElement) {
          const to2 = element.offsetTop;
          scrollTo(scrollElement, to2, duration);
        }
      }
    };
    vue.onMounted(() => scrollToSelected(0));
    vue.watch(innerValue, () => scrollToSelected(props.scrollDuration), {
      flush: "post"
    });
    return () => {
      let content;
      if (props.timePickerOptions) {
        content = vue.createVNode(FixedList, {
          "onSelect": handleSelect,
          "getClasses": getClasses,
          "options": getFixedOptions({
            date: innerValue.value,
            format: props.format,
            option: props.timePickerOptions,
            formatDate
          })
        }, null);
      } else {
        content = vue.createVNode(Columns, {
          "options": getColumnOptions(innerValue.value, props),
          "onSelect": handleSelect,
          "getClasses": getClasses
        }, null);
      }
      return vue.createVNode("div", {
        "class": `${prefixClass}-time`,
        "ref": container
      }, [props.showTimeHeader && vue.createVNode("div", {
        "class": `${prefixClass}-time-header`
      }, [vue.createVNode("button", {
        "type": "button",
        "class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-time-header-title`,
        "onClick": props.onClickTitle
      }, [formatDate(innerValue.value, props.timeTitleFormat)])]), vue.createVNode("div", {
        "class": `${prefixClass}-time-content`
      }, [content])]);
    };
  }
  const timePanelProps = keys()(["value", "defaultValue", "format", "timeTitleFormat", "showTimeHeader", "disabledTime", "timePickerOptions", "hourOptions", "minuteOptions", "secondOptions", "hourStep", "minuteStep", "secondStep", "showHour", "showMinute", "showSecond", "use12h", "scrollDuration", "onClickTitle", "onUpdate:value"]);
  var TimePanel$1 = defineVueComponent(TimePanel, timePanelProps);
  function TimeRange(originalProps) {
    const props = withDefault(originalProps, {
      defaultValue: startOfDay(/* @__PURE__ */ new Date()),
      disabledTime: () => false
    });
    const prefixClass = usePrefixClass();
    const innerValue = vue.ref([/* @__PURE__ */ new Date(NaN), /* @__PURE__ */ new Date(NaN)]);
    vue.watchEffect(() => {
      if (isValidRangeDate(props.value)) {
        innerValue.value = props.value;
      } else {
        innerValue.value = [/* @__PURE__ */ new Date(NaN), /* @__PURE__ */ new Date(NaN)];
      }
    });
    const emitChange = (type, index2) => {
      var _a;
      (_a = props["onUpdate:value"]) == null ? void 0 : _a.call(props, innerValue.value, type === "time" ? "time-range" : type, index2);
    };
    const handleSelectStart = (date, type) => {
      innerValue.value[0] = date;
      if (!(innerValue.value[1].getTime() >= date.getTime())) {
        innerValue.value[1] = date;
      }
      emitChange(type, 0);
    };
    const handleSelectEnd = (date, type) => {
      innerValue.value[1] = date;
      if (!(innerValue.value[0].getTime() <= date.getTime())) {
        innerValue.value[0] = date;
      }
      emitChange(type, 1);
    };
    const disabledStartTime = (date) => {
      return props.disabledTime(date, 0);
    };
    const disabledEndTime = (date) => {
      return date.getTime() < innerValue.value[0].getTime() || props.disabledTime(date, 1);
    };
    return () => {
      const defaultValues = Array.isArray(props.defaultValue) ? props.defaultValue : [props.defaultValue, props.defaultValue];
      return vue.createVNode("div", {
        "class": `${prefixClass}-time-range`
      }, [vue.createVNode(TimePanel$1, __spreadProps(__spreadValues({}, props), {
        ["onUpdate:value"]: handleSelectStart,
        "value": innerValue.value[0],
        "defaultValue": defaultValues[0],
        "disabledTime": disabledStartTime
      }), null), vue.createVNode(TimePanel$1, __spreadProps(__spreadValues({}, props), {
        ["onUpdate:value"]: handleSelectEnd,
        "value": innerValue.value[1],
        "defaultValue": defaultValues[1],
        "disabledTime": disabledEndTime
      }), null)]);
    };
  }
  const timeRangeProps = timePanelProps;
  var TimeRange$1 = defineVueComponent(TimeRange, timeRangeProps);
  function useTimePanelVisible(props) {
    const defaultTimeVisible = vue.ref(false);
    const closeTimePanel = () => {
      var _a;
      defaultTimeVisible.value = false;
      (_a = props.onShowTimePanelChange) == null ? void 0 : _a.call(props, false);
    };
    const openTimePanel = () => {
      var _a;
      defaultTimeVisible.value = true;
      (_a = props.onShowTimePanelChange) == null ? void 0 : _a.call(props, true);
    };
    const timeVisible = vue.computed(() => {
      return typeof props.showTimePanel === "boolean" ? props.showTimePanel : defaultTimeVisible.value;
    });
    return { timeVisible, openTimePanel, closeTimePanel };
  }
  function DateTime(originalProps) {
    const props = withDefault(originalProps, {
      disabledTime: () => false,
      defaultValue: startOfDay(/* @__PURE__ */ new Date())
    });
    const currentValue = vue.ref(props.value);
    vue.watchEffect(() => {
      currentValue.value = props.value;
    });
    const {
      openTimePanel,
      closeTimePanel,
      timeVisible
    } = useTimePanelVisible(props);
    const handleSelect = (date, type) => {
      var _a;
      if (type === "date") {
        openTimePanel();
      }
      let datetime = assignTime(date, getValidDate(props.value, props.defaultValue));
      if (props.disabledTime(new Date(datetime))) {
        datetime = assignTime(date, props.defaultValue);
        if (props.disabledTime(new Date(datetime))) {
          currentValue.value = datetime;
          return;
        }
      }
      (_a = props["onUpdate:value"]) == null ? void 0 : _a.call(props, datetime, type);
    };
    return () => {
      const prefixClass = usePrefixClass();
      const calendarProp = __spreadProps(__spreadValues({}, pick(props, calendarProps)), {
        multiple: false,
        type: "date",
        value: currentValue.value,
        ["onUpdate:value"]: handleSelect
      });
      const timeProps = __spreadProps(__spreadValues({}, pick(props, timePanelProps)), {
        showTimeHeader: true,
        value: currentValue.value,
        ["onUpdate:value"]: props["onUpdate:value"],
        onClickTitle: closeTimePanel
      });
      return vue.createVNode("div", {
        "class": `${prefixClass}-date-time`
      }, [vue.createVNode(Calendar$1, calendarProp, null), timeVisible.value && vue.createVNode(TimePanel$1, timeProps, null)]);
    };
  }
  const datetimeBaseProps = keys()(["showTimePanel", "onShowTimePanelChange"]);
  const datetimeProps = [...datetimeBaseProps, ...calendarProps, ...timePanelProps];
  var DateTime$1 = defineVueComponent(DateTime, datetimeProps);
  function DateTimeRange(originalProps) {
    const props = withDefault(originalProps, {
      defaultValue: startOfDay(/* @__PURE__ */ new Date()),
      disabledTime: () => false
    });
    const currentValue = vue.ref(props.value);
    vue.watchEffect(() => {
      currentValue.value = props.value;
    });
    const {
      openTimePanel,
      closeTimePanel,
      timeVisible
    } = useTimePanelVisible(props);
    const handleSelect = (dates, type) => {
      var _a;
      if (type === "date") {
        openTimePanel();
      }
      const defaultValues = Array.isArray(props.defaultValue) ? props.defaultValue : [props.defaultValue, props.defaultValue];
      let datetimes = dates.map((date, i) => {
        const time = isValidRangeDate(props.value) ? props.value[i] : defaultValues[i];
        return assignTime(date, time);
      });
      if (datetimes[1].getTime() < datetimes[0].getTime()) {
        datetimes = [datetimes[0], datetimes[0]];
      }
      if (datetimes.some(props.disabledTime)) {
        datetimes = dates.map((date, i) => assignTime(date, defaultValues[i]));
        if (datetimes.some(props.disabledTime)) {
          currentValue.value = datetimes;
          return;
        }
      }
      (_a = props["onUpdate:value"]) == null ? void 0 : _a.call(props, datetimes, type);
    };
    return () => {
      const prefixClass = usePrefixClass();
      const calendarProp = __spreadProps(__spreadValues({}, pick(props, calendarRangeProps)), {
        type: "date",
        value: currentValue.value,
        ["onUpdate:value"]: handleSelect
      });
      const timeProps = __spreadProps(__spreadValues({}, pick(props, timeRangeProps)), {
        showTimeHeader: true,
        value: currentValue.value,
        ["onUpdate:value"]: props["onUpdate:value"],
        onClickTitle: closeTimePanel
      });
      return vue.createVNode("div", {
        "class": `${prefixClass}-date-time-range`
      }, [vue.createVNode(CalendarRange$1, calendarProp, null), timeVisible.value && vue.createVNode(TimeRange$1, timeProps, null)]);
    };
  }
  const datetimeRangeProps = [...datetimeBaseProps, ...timeRangeProps, ...calendarRangeProps];
  var DateTimeRange$1 = defineVueComponent(DateTimeRange, datetimeRangeProps);
  const booleanKeys = keys()(["range", "open", "appendToBody", "clearable", "confirm", "disabled", "editable", "multiple", "partialUpdate", "showHour", "showMinute", "showSecond", "showTimeHeader", "showTimePanel", "showWeekNumber", "use12h"]);
  const formatMap = {
    date: "YYYY-MM-DD",
    datetime: "YYYY-MM-DD HH:mm:ss",
    year: "YYYY",
    month: "YYYY-MM",
    time: "HH:mm:ss",
    week: "w"
  };
  function DatePicker(originalProps, {
    slots
  }) {
    const type = originalProps.type || "date";
    const format2 = originalProps.format || formatMap[type] || formatMap.date;
    const props = __spreadProps(__spreadValues({}, resolveProps(originalProps, booleanKeys)), {
      type,
      format: format2
    });
    return vue.createVNode(Picker$1, pick(props, Picker$1.props), __spreadValues({
      content: (slotProps) => {
        if (props.range) {
          const Content = type === "time" ? TimeRange$1 : type === "datetime" ? DateTimeRange$1 : CalendarRange$1;
          return vue.h(Content, pick(__spreadValues(__spreadValues({}, props), slotProps), Content.props));
        } else {
          const Content = type === "time" ? TimePanel$1 : type === "datetime" ? DateTime$1 : Calendar$1;
          return vue.h(Content, pick(__spreadValues(__spreadValues({}, props), slotProps), Content.props));
        }
      },
      ["icon-calendar"]: () => type === "time" ? vue.createVNode(render, null, null) : vue.createVNode(render$2, null, null)
    }, slots));
  }
  const api = {
    locale,
    install: (app2) => {
      app2.component("DatePicker", DatePicker);
    }
  };
  var index = Object.assign(DatePicker, api, {
    Calendar: Calendar$1,
    CalendarRange: CalendarRange$1,
    TimePanel: TimePanel$1,
    TimeRange: TimeRange$1,
    DateTime: DateTime$1,
    DateTimeRange: DateTimeRange$1
  });
  const _hoisted_1$2 = ["width", "height"];
  const _hoisted_2$1 = ["href"];
  const _sfc_main$2 = {
    __name: "AppFlag",
    props: {
      code: {
        type: String,
        default: ""
      },
      size: {
        type: Number,
        default: 16
      }
    },
    setup(__props) {
      const props = __props;
      const flags = window.sl_admin_flags || { sprite_url: "", symbols: [] };
      const getFlagSymbol = (code) => {
        if (["__Africa", "__Asia", "__NC_America", "__Oceania", "__South_America"].includes(code)) {
          return "--world";
        }
        const symbol = code.replaceAll("_", "-").toLowerCase();
        return flags.symbols.includes(symbol) ? symbol : "xx";
      };
      const href = vue.computed(() => {
        if (!props.code || !flags.sprite_url) {
          return "";
        }
        return flags.sprite_url + "#sl-flag--" + getFlagSymbol(props.code);
      });
      return (_ctx, _cache) => {
        return href.value ? (vue.openBlock(), vue.createElementBlock("svg", {
          key: 0,
          class: "align-middle flex-shrink-0",
          width: __props.size,
          height: __props.size,
          "aria-hidden": "true"
        }, [
          vue.createElementVNode("use", { href: href.value }, null, 8, _hoisted_2$1)
        ], 8, _hoisted_1$2)) : vue.createCommentVNode("", true);
      };
    }
  };
  const _sfc_main$1 = {
    name: "AppTournamentSetup",
    components: {
      AppFlag: _sfc_main$2,
      AppBlockHeader,
      DatePicker: index
    },
    data() {
      return {
        l10n: Object.assign({}, window.sl_admin_l10n),
        l10n_datepicker: cloneDeep(window._slTournament.l10n_datepicker),
        tournamentTypes: window._slTournament.tournamentTypes || [],
        subtitle: window._slTournament.subtitle || "",
        dateFrom: window._slTournament.dateFrom || "",
        dateTo: window._slTournament.dateTo || "",
        setupOptions: {
          leagues: window._slTournament.leaguesList || [],
          seasons: window._slTournament.seasonsList || []
        },
        submitting: false
      };
    },
    computed: {
      ...mapStores(useTrStore),
      readyToSave() {
        return !!(this.trStore.tournamentTitle && this.trStore.seasonId && this.trStore.leagueId);
      },
      isSetupMode() {
        return !this.trStore.stages.length;
      }
    },
    methods: {
      onSelectorChanged() {
        if (!this.trStore.tournamentTitle && this.trStore.leagueId && this.trStore.seasonId) {
          let seasonName = this.setupOptions.seasons.find((s) => Number(s.id) === Number(this.trStore.seasonId))?.title || "";
          let leagueName = this.setupOptions.leagues.find((l) => Number(l.id) === Number(this.trStore.leagueId))?.name || "";
          this.trStore.tournamentTitle = leagueName + " " + seasonName;
        }
      },
      submitForm() {
        setTimeout(() => {
          this.submitting = true;
        }, 0);
        return true;
      }
    }
  };
  const _hoisted_1$1 = { class: "anwp-border anwp-border-gray-500" };
  const _hoisted_2 = { class: "bg-white p-3 pb-4 d-sm-flex flex-wrap align-items-start" };
  const _hoisted_3 = { class: "d-flex flex-column mb-4 m-sm-2 px-2" };
  const _hoisted_4 = {
    class: "mb-1 anwp-text-gray-800",
    for: "tournament-edit__title"
  };
  const _hoisted_5 = { class: "text-muted" };
  const _hoisted_6 = { class: "d-flex flex-column mb-4 m-sm-2 px-2" };
  const _hoisted_7 = { class: "d-flex flex-column mb-4 m-sm-2 px-2" };
  const _hoisted_8 = { class: "d-flex flex-column mb-4 m-sm-2 px-2" };
  const _hoisted_9 = { class: "d-flex flex-column mb-4 m-sm-2 px-2" };
  const _hoisted_10 = {
    class: "mb-1 anwp-text-gray-800 d-flex",
    for: "anwp-sl-input-league"
  };
  const _hoisted_11 = { class: "d-flex" };
  const _hoisted_12 = { class: "ml-2" };
  const _hoisted_13 = { class: "d-flex" };
  const _hoisted_14 = { class: "ml-2" };
  const _hoisted_15 = { class: "d-flex flex-column mb-4 m-sm-2 px-2" };
  const _hoisted_16 = {
    class: "mb-1 anwp-text-gray-800 d-flex",
    for: "anwp-sl-input-season"
  };
  const _hoisted_17 = { class: "m-sm-2 px-2 w-100" };
  const _hoisted_18 = ["disabled"];
  const _hoisted_19 = {
    key: 0,
    class: "spinner is-active float-none mt-2"
  };
  const _hoisted_20 = {
    key: 1,
    class: "mt-1 anwp-text-xs anwp-text-red-700 anwp-font-normal"
  };
  const _hoisted_21 = { key: 0 };
  const _hoisted_22 = { key: 1 };
  const _hoisted_23 = { key: 2 };
  const _hoisted_24 = ["value"];
  const _hoisted_25 = ["value"];
  const _hoisted_26 = ["value"];
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_app_block_header = vue.resolveComponent("app-block-header");
    const _component_date_picker = vue.resolveComponent("date-picker");
    const _component_AppFlag = vue.resolveComponent("AppFlag");
    const _component_v_select = vue.resolveComponent("v-select");
    return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$1, [
      vue.createVNode(_component_app_block_header, { icon: "#icon-gear" }, {
        default: vue.withCtx(() => [
          vue.createTextVNode(vue.toDisplayString($data.l10n.tournament_settings), 1)
        ]),
        _: 1
      }),
      vue.createElementVNode("div", _hoisted_2, [
        vue.createElementVNode("div", _hoisted_3, [
          vue.createElementVNode("label", _hoisted_4, vue.toDisplayString($data.l10n.tournament_title), 1),
          vue.withDirectives(vue.createElementVNode("input", {
            type: "text",
            id: "tournament-edit__title",
            name: "post_title",
            class: "anwp-w-300",
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.trStore.tournamentTitle = $event)
          }, null, 512), [
            [vue.vModelText, _ctx.trStore.tournamentTitle]
          ]),
          vue.createElementVNode("small", _hoisted_5, vue.toDisplayString($data.l10n.recommended_title_tournament), 1)
        ]),
        vue.createElementVNode("div", _hoisted_6, [
          _cache[9] || (_cache[9] = vue.createElementVNode("label", {
            class: "mb-1 anwp-text-gray-800",
            for: "tournament-edit__subtitle"
          }, " Tournament Subtitle ", -1)),
          vue.withDirectives(vue.createElementVNode("input", {
            type: "text",
            id: "tournament-edit__subtitle",
            name: "_sl_subtitle",
            class: "anwp-w-200",
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.subtitle = $event)
          }, null, 512), [
            [vue.vModelText, $data.subtitle]
          ])
        ]),
        vue.createElementVNode("div", _hoisted_7, [
          _cache[10] || (_cache[10] = vue.createElementVNode("label", {
            class: "mb-1 anwp-text-gray-800",
            for: "anwp-sl-input-date_from"
          }, " Date From ", -1)),
          vue.createVNode(_component_date_picker, {
            id: "anwp-sl-input-date_from",
            class: "anwp-w-min-100",
            type: "date",
            format: "YYYY-MM-DD",
            "value-type": "YYYY-MM-DD",
            lang: $data.l10n_datepicker,
            "input-attr": { name: "_sl_date_from" },
            value: $data.dateFrom,
            "onUpdate:value": _cache[2] || (_cache[2] = ($event) => $data.dateFrom = $event)
          }, null, 8, ["lang", "value"])
        ]),
        vue.createElementVNode("div", _hoisted_8, [
          _cache[11] || (_cache[11] = vue.createElementVNode("label", {
            class: "mb-1 anwp-text-gray-800",
            for: "anwp-sl-input-date_to"
          }, " Date To ", -1)),
          vue.createVNode(_component_date_picker, {
            id: "anwp-sl-input-date_to",
            class: "anwp-w-min-100",
            type: "date",
            format: "YYYY-MM-DD",
            "value-type": "YYYY-MM-DD",
            lang: $data.l10n_datepicker,
            "show-second": false,
            "minute-step": 5,
            "input-attr": { name: "_sl_date_to" },
            value: $data.dateTo,
            "onUpdate:value": _cache[3] || (_cache[3] = ($event) => $data.dateTo = $event)
          }, null, 8, ["lang", "value"])
        ]),
        _cache[16] || (_cache[16] = vue.createElementVNode("div", { class: "w-100 my-2" }, null, -1)),
        vue.createElementVNode("div", _hoisted_9, [
          vue.createElementVNode("label", _hoisted_10, vue.toDisplayString($data.l10n.league), 1),
          vue.createVNode(_component_v_select, {
            class: "anwp-w-min-300",
            id: "anwp-sl-input-league",
            label: "name",
            modelValue: _ctx.trStore.leagueId,
            "onUpdate:modelValue": [
              _cache[4] || (_cache[4] = ($event) => _ctx.trStore.leagueId = $event),
              _cache[5] || (_cache[5] = ($event) => $options.onSelectorChanged())
            ],
            options: $data.setupOptions.leagues,
            clearable: true,
            filterable: true,
            searchable: true,
            reduce: (o) => Number(o.id)
          }, {
            option: vue.withCtx(({ country_code, name }) => [
              vue.createElementVNode("div", _hoisted_11, [
                vue.createVNode(_component_AppFlag, {
                  code: country_code,
                  size: 22
                }, null, 8, ["code"]),
                vue.createElementVNode("span", _hoisted_12, vue.toDisplayString(name), 1)
              ])
            ]),
            "selected-option": vue.withCtx(({ country_code, name }) => [
              vue.createElementVNode("div", _hoisted_13, [
                vue.createVNode(_component_AppFlag, {
                  code: country_code,
                  size: 22
                }, null, 8, ["code"]),
                vue.createElementVNode("span", _hoisted_14, vue.toDisplayString(name), 1)
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "options", "reduce"])
        ]),
        vue.createElementVNode("div", _hoisted_15, [
          vue.createElementVNode("label", _hoisted_16, vue.toDisplayString($data.l10n.season), 1),
          vue.createVNode(_component_v_select, {
            class: "anwp-w-min-200",
            id: "anwp-sl-input-season",
            label: "title",
            modelValue: _ctx.trStore.seasonId,
            "onUpdate:modelValue": [
              _cache[6] || (_cache[6] = ($event) => _ctx.trStore.seasonId = $event),
              _cache[7] || (_cache[7] = ($event) => $options.onSelectorChanged())
            ],
            options: $data.setupOptions.seasons,
            clearable: true,
            filterable: true,
            searchable: true,
            reduce: (o) => Number(o.id)
          }, null, 8, ["modelValue", "options", "reduce"])
        ]),
        $options.isSetupMode ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
          _cache[15] || (_cache[15] = vue.createElementVNode("div", { class: "w-100 my-2" }, null, -1)),
          vue.createElementVNode("div", _hoisted_17, [
            vue.createElementVNode("button", {
              class: vue.normalizeClass(["button button-large px-4", { "button-primary": $options.readyToSave }]),
              disabled: !$options.readyToSave || $data.submitting,
              type: "submit",
              name: "anwp-tournament-setup-submit",
              onClick: _cache[8] || (_cache[8] = ($event) => $options.submitForm()),
              value: "yes"
            }, vue.toDisplayString(_ctx.trStore.stages.length ? $data.l10n.save : $data.l10n.save_and_continue), 11, _hoisted_18),
            $data.submitting ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_19)) : vue.createCommentVNode("", true),
            !$options.readyToSave ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_20, [
              !_ctx.trStore.tournamentTitle ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_21, [..._cache[12] || (_cache[12] = [
                vue.createElementVNode("b", null, "Tournament Title", -1),
                vue.createTextVNode(" is not set. ", -1)
              ])])) : vue.createCommentVNode("", true),
              !_ctx.trStore.leagueId ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_22, [..._cache[13] || (_cache[13] = [
                vue.createElementVNode("b", null, "Leagues", -1),
                vue.createTextVNode(" is not assigned. ", -1)
              ])])) : vue.createCommentVNode("", true),
              !_ctx.trStore.seasonId ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_23, [..._cache[14] || (_cache[14] = [
                vue.createElementVNode("b", null, "Season", -1),
                vue.createTextVNode(" is not assigned. ", -1)
              ])])) : vue.createCommentVNode("", true)
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("input", {
            type: "hidden",
            name: "add_new_stage",
            value: $options.readyToSave ? "yes" : ""
          }, null, 8, _hoisted_24)
        ], 64)) : vue.createCommentVNode("", true),
        vue.createElementVNode("input", {
          type: "hidden",
          name: "_sl_season_id",
          value: _ctx.trStore.seasonId
        }, null, 8, _hoisted_25),
        vue.createElementVNode("input", {
          type: "hidden",
          name: "_sl_league_id",
          value: _ctx.trStore.leagueId
        }, null, 8, _hoisted_26)
      ])
    ]);
  }
  const AppTournamentSetup = /* @__PURE__ */ _export_sfc$1(_sfc_main$1, [["render", _sfc_render$1]]);
  const _sfc_main = {
    name: "AppTournament",
    components: {
      AppTournamentSetup,
      AppStages,
      ModalsContainer: Wo
    },
    computed: {
      ...mapStores(useTrStore)
    }
  };
  const _hoisted_1 = { class: "anwp-vue-game-wrapper anwp-b-wrap anwp-vue-wrapper-ready" };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_app_tournament_setup = vue.resolveComponent("app-tournament-setup");
    const _component_app_stages = vue.resolveComponent("app-stages");
    const _component_modals_container = vue.resolveComponent("modals-container");
    return vue.openBlock(), vue.createElementBlock("div", _hoisted_1, [
      vue.createVNode(_component_app_tournament_setup),
      _ctx.trStore.stages.length ? (vue.openBlock(), vue.createBlock(_component_app_stages, { key: 0 })) : vue.createCommentVNode("", true),
      vue.createVNode(_component_modals_container)
    ]);
  }
  const AppTournament = /* @__PURE__ */ _export_sfc$1(_sfc_main, [["render", _sfc_render]]);
  var b = { name: "Toggle", emits: ["input", "update:modelValue", "change"], props: { ...{ value: { validator: function(e) {
    return (e2) => -1 !== ["number", "string", "boolean"].indexOf(typeof e2) || null == e2;
  }, required: false }, modelValue: { validator: function(e) {
    return (e2) => -1 !== ["number", "string", "boolean"].indexOf(typeof e2) || null == e2;
  }, required: false } }, id: { type: [String, Number], required: false, default: "toggle" }, name: { type: [String, Number], required: false, default: "toggle" }, disabled: { type: Boolean, required: false, default: false }, required: { type: Boolean, required: false, default: false }, falseValue: { type: [String, Number, Boolean], required: false, default: false }, trueValue: { type: [String, Number, Boolean], required: false, default: true }, onLabel: { type: [String, Object], required: false, default: "" }, offLabel: { type: [String, Object], required: false, default: "" }, classes: { type: Object, required: false, default: () => ({}) }, labelledby: { type: String, required: false }, describedby: { type: String, required: false }, aria: { required: false, type: Object, default: () => ({}) } }, setup(a, d) {
    const n = (function(a2, d2, n2) {
      const { value: t2, modelValue: u2, falseValue: i2, trueValue: c2, disabled: r } = vue.toRefs(a2), o = u2 && void 0 !== u2.value ? u2 : t2, s = vue.computed((() => o.value === c2.value)), g2 = (e) => {
        d2.emit("input", e), d2.emit("update:modelValue", e), d2.emit("change", e);
      }, b2 = () => {
        g2(c2.value);
      }, f2 = () => {
        g2(i2.value);
      };
      return -1 !== [null, void 0, false, 0, "0", "off"].indexOf(o.value) && -1 === [i2.value, c2.value].indexOf(o.value) && f2(), -1 !== [true, 1, "1", "on"].indexOf(o.value) && -1 === [i2.value, c2.value].indexOf(o.value) && b2(), { externalValue: o, checked: s, update: g2, check: b2, uncheck: f2, handleInput: (e) => {
        g2(e.target.checked ? c2.value : i2.value);
      }, handleClick: () => {
        r.value || (s.value ? f2() : b2());
      } };
    })(a, d), t = (function(a2, d2, n2) {
      const { trueValue: t2, falseValue: u2, onLabel: i2, offLabel: c2 } = vue.toRefs(a2), r = n2.checked, o = n2.update;
      return { label: vue.computed((() => {
        let e = r.value ? i2.value : c2.value;
        return e || (e = "&nbsp;"), e;
      })), toggle: () => {
        o(r.value ? u2.value : t2.value);
      }, on: () => {
        o(t2.value);
      }, off: () => {
        o(u2.value);
      } };
    })(a, 0, { checked: n.checked, update: n.update }), u = (function(a2, d2, n2) {
      const t2 = vue.toRefs(a2), u2 = t2.disabled, i2 = n2.checked, c2 = vue.computed((() => ({ container: "toggle-container", toggle: "toggle", toggleOn: "toggle-on", toggleOff: "toggle-off", toggleOnDisabled: "toggle-on-disabled", toggleOffDisabled: "toggle-off-disabled", handle: "toggle-handle", handleOn: "toggle-handle-on", handleOff: "toggle-handle-off", handleOnDisabled: "toggle-handle-on-disabled", handleOffDisabled: "toggle-handle-off-disabled", label: "toggle-label", ...t2.classes.value })));
      return { classList: vue.computed((() => ({ container: c2.value.container, toggle: [c2.value.toggle, u2.value ? i2.value ? c2.value.toggleOnDisabled : c2.value.toggleOffDisabled : i2.value ? c2.value.toggleOn : c2.value.toggleOff], handle: [c2.value.handle, u2.value ? i2.value ? c2.value.handleOnDisabled : c2.value.handleOffDisabled : i2.value ? c2.value.handleOn : c2.value.handleOff], label: c2.value.label }))) };
    })(a, 0, { checked: n.checked }), i = (function(l, a2, d2) {
      const { disabled: n2 } = vue.toRefs(l), t2 = d2.check, u2 = d2.uncheck, i2 = d2.checked;
      return { handleSpace: () => {
        n2.value || (i2.value ? u2() : t2());
      } };
    })(a, 0, { check: n.check, uncheck: n.uncheck, checked: n.checked });
    return { ...n, ...u, ...t, ...i };
  } };
  const f$1 = ["tabindex", "aria-checked", "aria-describedby", "aria-labelledby"], h$1 = ["id", "name", "value", "checked", "disabled"], v = ["innerHTML"], p$1 = ["checked"];
  b.render = function(e, l, b2, k, y, O2) {
    return vue.openBlock(), vue.createElementBlock("div", vue.mergeProps({ class: e.classList.container, tabindex: b2.disabled ? void 0 : 0, "aria-checked": e.checked, "aria-describedby": b2.describedby, "aria-labelledby": b2.labelledby, role: "switch" }, b2.aria, { onKeypress: l[1] || (l[1] = vue.withKeys(vue.withModifiers(((...l2) => e.handleSpace && e.handleSpace(...l2)), ["prevent"]), ["space"])) }), [vue.withDirectives(vue.createElementVNode("input", { type: "checkbox", id: b2.id, name: b2.name, value: b2.trueValue, checked: e.checked, disabled: b2.disabled }, null, 8, h$1), [[vue.vShow, false]]), vue.createElementVNode("div", { class: vue.normalizeClass(e.classList.toggle), onClick: l[0] || (l[0] = (...l2) => e.handleClick && e.handleClick(...l2)) }, [vue.createElementVNode("span", { class: vue.normalizeClass(e.classList.handle) }, null, 2), vue.renderSlot(e.$slots, "label", { checked: e.checked, classList: e.classList }, (() => [vue.createElementVNode("span", { class: vue.normalizeClass(e.classList.label), innerHTML: e.label }, null, 10, v)])), b2.required ? (vue.openBlock(), vue.createElementBlock("input", { key: 0, type: "checkbox", style: { appearance: "none", height: "1px", margin: "0", padding: "0", fontSize: "0", background: "transparent", position: "absolute", width: "100%", bottom: "0", outline: "none" }, checked: e.checked, "aria-hidden": "true", tabindex: "-1", required: "" }, null, 8, p$1)) : vue.createCommentVNode("v-if", true)], 2)], 16, f$1);
  }, b.__file = "src/Toggle.vue";
  var E$1 = Object.defineProperty, M = Object.defineProperties;
  var x = Object.getOwnPropertyDescriptors;
  var V$1 = Object.getOwnPropertySymbols;
  var I = Object.prototype.hasOwnProperty, N$1 = Object.prototype.propertyIsEnumerable;
  var C$1 = (e, t, s) => t in e ? E$1(e, t, { enumerable: true, configurable: true, writable: true, value: s }) : e[t] = s, f = (e, t) => {
    for (var s in t || (t = {}))
      I.call(t, s) && C$1(e, s, t[s]);
    if (V$1)
      for (var s of V$1(t))
        N$1.call(t, s) && C$1(e, s, t[s]);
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
  }, q$1 = {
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
  }, J$1 = {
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
  }, S$1 = (e, t) => {
    const s = e.__vccOpts || e;
    for (const [n, l] of t)
      s[n] = l;
    return s;
  }, H$1 = {}, X = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "10",
    height: "10"
  }, Y$1 = /* @__PURE__ */ vue.createElementVNode("path", { d: "M6.895455 5l2.842897-2.842898c.348864-.348863.348864-.914488 0-1.263636L9.106534.261648c-.348864-.348864-.914489-.348864-1.263636 0L5 3.104545 2.157102.261648c-.348863-.348864-.914488-.348864-1.263636 0L.261648.893466c-.348864.348864-.348864.914489 0 1.263636L3.104545 5 .261648 7.842898c-.348864.348863-.348864.914488 0 1.263636l.631818.631818c.348864.348864.914773.348864 1.263636 0L5 6.895455l2.842898 2.842897c.348863.348864.914772.348864 1.263636 0l.631818-.631818c.348864-.348864.348864-.914489 0-1.263636L6.895455 5z" }, null, -1), Q$1 = [
    Y$1
  ];
  function G(e, t) {
    return vue.openBlock(), vue.createElementBlock("svg", X, Q$1);
  }
  const W$1 = /* @__PURE__ */ S$1(H$1, [["render", G]]), Z$1 = {}, ee = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "14",
    height: "10"
  }, te$1 = /* @__PURE__ */ vue.createElementVNode("path", { d: "M9.211364 7.59931l4.48338-4.867229c.407008-.441854.407008-1.158247 0-1.60046l-.73712-.80023c-.407008-.441854-1.066904-.441854-1.474243 0L7 5.198617 2.51662.33139c-.407008-.441853-1.066904-.441853-1.474243 0l-.737121.80023c-.407008.441854-.407008 1.158248 0 1.600461l4.48338 4.867228L7 10l2.211364-2.40069z" }, null, -1), se$1 = [
    te$1
  ];
  function ie$1(e, t) {
    return vue.openBlock(), vue.createElementBlock("svg", ee, se$1);
  }
  const oe = /* @__PURE__ */ S$1(Z$1, [["render", ie$1]]), T$1 = {
    Deselect: W$1,
    OpenIndicator: oe
  }, ne$1 = {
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
  let ae$1 = 0;
  function re$1() {
    return ++ae$1;
  }
  const de$1 = {
    components: f({}, T$1),
    directives: { appendToBody: ne$1 },
    mixins: [U, q$1, J$1],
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
        default: () => re$1()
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
        return f(f({}, T$1), this.components);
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
  }, he$1 = ["dir"], ce$1 = ["id", "aria-expanded", "aria-owns"], ue$1 = {
    ref: "selectedOptions",
    class: "vs__selected-options"
  }, pe$1 = ["disabled", "title", "aria-label", "onClick"], fe$1 = {
    ref: "actions",
    class: "vs__actions"
  }, ge$1 = ["disabled"], ye$1 = { class: "vs__spinner" }, me$1 = ["id"], be$1 = ["id", "aria-selected", "onMouseover", "onClick"], _e$1 = {
    key: 0,
    class: "vs__no-options"
  }, Oe$1 = /* @__PURE__ */ vue.createTextVNode(" Sorry, no matching options. "), we$1 = ["id"];
  function ve$1(e, t, s, n, l, i) {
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
        vue.createElementVNode("div", ue$1, [
          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(i.selectedValue, (o, p2) => vue.renderSlot(e.$slots, "selected-option-container", {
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
                ref: (g2) => l.deselectButtons[p2] = g2,
                disabled: s.disabled,
                type: "button",
                class: "vs__deselect",
                title: `Deselect ${s.getOptionLabel(o)}`,
                "aria-label": `Deselect ${s.getOptionLabel(o)}`,
                onClick: (g2) => i.deselect(o)
              }, [
                (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(i.childComponents.Deselect)))
              ], 8, pe$1)) : vue.createCommentVNode("", true)
            ]))
          ])), 256)),
          vue.renderSlot(e.$slots, "search", vue.normalizeProps(vue.guardReactiveProps(i.scope.search)), () => [
            vue.createElementVNode("input", vue.mergeProps({ class: "vs__search" }, i.scope.search.attributes, vue.toHandlers(i.scope.search.events)), null, 16)
          ])
        ], 512),
        vue.createElementVNode("div", fe$1, [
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
          ], 8, ge$1), [
            [vue.vShow, i.showClearButton]
          ]),
          vue.renderSlot(e.$slots, "open-indicator", vue.normalizeProps(vue.guardReactiveProps(i.scope.openIndicator)), () => [
            s.noDrop ? vue.createCommentVNode("", true) : (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(i.childComponents.OpenIndicator), vue.normalizeProps(vue.mergeProps({ key: 0 }, i.scope.openIndicator.attributes)), null, 16))
          ]),
          vue.renderSlot(e.$slots, "spinner", vue.normalizeProps(vue.guardReactiveProps(i.scope.spinner)), () => [
            vue.withDirectives(vue.createElementVNode("div", ye$1, "Loading...", 512), [
              [vue.vShow, e.mutableLoading]
            ])
          ])
        ], 512)
      ], 40, ce$1),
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
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(i.filteredOptions, (o, p2) => (vue.openBlock(), vue.createElementBlock("li", {
              id: `vs${s.uid}__option-${p2}`,
              key: s.getOptionKey(o),
              role: "option",
              class: vue.normalizeClass(["vs__dropdown-option", {
                "vs__dropdown-option--deselect": i.isOptionDeselectable(o) && p2 === e.typeAheadPointer,
                "vs__dropdown-option--selected": i.isOptionSelected(o),
                "vs__dropdown-option--highlight": p2 === e.typeAheadPointer,
                "vs__dropdown-option--disabled": !s.selectable(o)
              }]),
              "aria-selected": p2 === e.typeAheadPointer ? true : null,
              onMouseover: (g2) => s.selectable(o) ? e.typeAheadPointer = p2 : null,
              onClick: vue.withModifiers((g2) => s.selectable(o) ? i.select(o) : null, ["prevent", "stop"])
            }, [
              vue.renderSlot(e.$slots, "option", vue.normalizeProps(vue.guardReactiveProps(i.normalizeOptionForSlot(o))), () => [
                vue.createTextVNode(vue.toDisplayString(s.getOptionLabel(o)), 1)
              ])
            ], 42, be$1))), 128)),
            i.filteredOptions.length === 0 ? (vue.openBlock(), vue.createElementBlock("li", _e$1, [
              vue.renderSlot(e.$slots, "no-options", vue.normalizeProps(vue.guardReactiveProps(i.scope.noOptions)), () => [
                Oe$1
              ])
            ])) : vue.createCommentVNode("", true),
            vue.renderSlot(e.$slots, "list-footer", vue.normalizeProps(vue.guardReactiveProps(i.scope.listFooter)))
          ], 40, me$1)), [
            [y]
          ]) : (vue.openBlock(), vue.createElementBlock("ul", {
            key: 1,
            id: `vs${s.uid}__listbox`,
            role: "listbox",
            style: { display: "none", visibility: "hidden" }
          }, null, 8, we$1))
        ]),
        _: 3
      }, 8, ["name"]),
      vue.renderSlot(e.$slots, "footer", vue.normalizeProps(vue.guardReactiveProps(i.scope.footer)))
    ], 10, he$1);
  }
  const Ce$1 = /* @__PURE__ */ S$1(de$1, [["render", ve$1]]);
  var an = Object.defineProperty;
  var Pe = Object.getOwnPropertySymbols;
  var yt = Object.prototype.hasOwnProperty, wt = Object.prototype.propertyIsEnumerable;
  var bt = (t, e, n) => e in t ? an(t, e, { enumerable: true, configurable: true, writable: true, value: n }) : t[e] = n, fe = (t, e) => {
    for (var n in e || (e = {}))
      yt.call(e, n) && bt(t, n, e[n]);
    if (Pe)
      for (var n of Pe(e))
        wt.call(e, n) && bt(t, n, e[n]);
    return t;
  };
  var $e = (t, e) => {
    var n = {};
    for (var o in t)
      yt.call(t, o) && e.indexOf(o) < 0 && (n[o] = t[o]);
    if (t != null && Pe)
      for (var o of Pe(t))
        e.indexOf(o) < 0 && wt.call(t, o) && (n[o] = t[o]);
    return n;
  };
  const Ht = "[vue-draggable-plus]: ";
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
  const On = Object.assign;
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
      e % 2 ? Ot(Object(n), true).forEach(function(o) {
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
      enumerable: true,
      configurable: true,
      writable: true
    }) : t[e] = n, t;
  }
  function ie() {
    return ie = Object.assign || function(t) {
      for (var e = 1; e < arguments.length; e++) {
        var n = arguments[e];
        for (var o in n)
          Object.prototype.hasOwnProperty.call(n, o) && (t[o] = n[o]);
      }
      return t;
    }, ie.apply(this, arguments);
  }
  function An(t, e) {
    if (t == null)
      return {};
    var n = {}, o = Object.keys(t), r, i;
    for (i = 0; i < o.length; i++)
      r = o[i], !(e.indexOf(r) >= 0) && (n[r] = t[r]);
    return n;
  }
  function xn(t, e) {
    if (t == null)
      return {};
    var n = An(t, e), o, r;
    if (Object.getOwnPropertySymbols) {
      var i = Object.getOwnPropertySymbols(t);
      for (r = 0; r < i.length; r++)
        o = i[r], !(e.indexOf(o) >= 0) && Object.prototype.propertyIsEnumerable.call(t, o) && (n[o] = t[o]);
    }
    return n;
  }
  var Nn = "1.15.2";
  function re(t) {
    if (typeof window != "undefined" && window.navigator)
      return !!/* @__PURE__ */ navigator.userAgent.match(t);
  }
  var ae = re(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), xe = re(/Edge/i), It = re(/firefox/i), Te = re(/safari/i) && !re(/chrome/i) && !re(/android/i), Lt = re(/iP(ad|od|hone)/i), Wt = re(/chrome/i) && re(/android/i), Gt = {
    capture: false,
    passive: false
  };
  function S(t, e, n) {
    t.addEventListener(e, n, !ae && Gt);
  }
  function E(t, e, n) {
    t.removeEventListener(e, n, !ae && Gt);
  }
  function We(t, e) {
    if (e) {
      if (e[0] === ">" && (e = e.substring(1)), t)
        try {
          if (t.matches)
            return t.matches(e);
          if (t.msMatchesSelector)
            return t.msMatchesSelector(e);
          if (t.webkitMatchesSelector)
            return t.webkitMatchesSelector(e);
        } catch (n) {
          return false;
        }
      return false;
    }
  }
  function Pn(t) {
    return t.host && t !== document && t.host.nodeType ? t.host : t.parentNode;
  }
  function Q(t, e, n, o) {
    if (t) {
      n = n || document;
      do {
        if (e != null && (e[0] === ">" ? t.parentNode === n && We(t, e) : We(t, e)) || o && t === n)
          return t;
        if (t === n)
          break;
      } while (t = Pn(t));
    }
    return null;
  }
  var At = /\s+/g;
  function V(t, e, n) {
    if (t && e)
      if (t.classList)
        t.classList[n ? "add" : "remove"](e);
      else {
        var o = (" " + t.className + " ").replace(At, " ").replace(" " + e + " ", " ");
        t.className = (o + (n ? " " + e : "")).replace(At, " ");
      }
  }
  function h(t, e, n) {
    var o = t && t.style;
    if (o) {
      if (n === void 0)
        return document.defaultView && document.defaultView.getComputedStyle ? n = document.defaultView.getComputedStyle(t, "") : t.currentStyle && (n = t.currentStyle), e === void 0 ? n : n[e];
      !(e in o) && e.indexOf("webkit") === -1 && (e = "-webkit-" + e), o[e] = n + (typeof n == "string" ? "" : "px");
    }
  }
  function ye(t, e) {
    var n = "";
    if (typeof t == "string")
      n = t;
    else
      do {
        var o = h(t, "transform");
        o && o !== "none" && (n = o + " " + n);
      } while (!e && (t = t.parentNode));
    var r = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
    return r && new r(n);
  }
  function jt(t, e, n) {
    if (t) {
      var o = t.getElementsByTagName(e), r = 0, i = o.length;
      if (n)
        for (; r < i; r++)
          n(o[r], r);
      return o;
    }
    return [];
  }
  function te() {
    var t = document.scrollingElement;
    return t || document.documentElement;
  }
  function P(t, e, n, o, r) {
    if (!(!t.getBoundingClientRect && t !== window)) {
      var i, a, l, s, u, d, f2;
      if (t !== window && t.parentNode && t !== te() ? (i = t.getBoundingClientRect(), a = i.top, l = i.left, s = i.bottom, u = i.right, d = i.height, f2 = i.width) : (a = 0, l = 0, s = window.innerHeight, u = window.innerWidth, d = window.innerHeight, f2 = window.innerWidth), (e || n) && t !== window && (r = r || t.parentNode, !ae))
        do
          if (r && r.getBoundingClientRect && (h(r, "transform") !== "none" || n && h(r, "position") !== "static")) {
            var m2 = r.getBoundingClientRect();
            a -= m2.top + parseInt(h(r, "border-top-width")), l -= m2.left + parseInt(h(r, "border-left-width")), s = a + i.height, u = l + i.width;
            break;
          }
        while (r = r.parentNode);
      if (o && t !== window) {
        var y = ye(r || t), b2 = y && y.a, w = y && y.d;
        y && (a /= w, l /= b2, f2 /= b2, d /= w, s = a + d, u = l + f2);
      }
      return {
        top: a,
        left: l,
        bottom: s,
        right: u,
        width: f2,
        height: d
      };
    }
  }
  function xt(t, e, n) {
    for (var o = ce(t, true), r = P(t)[e]; o; ) {
      var i = P(o)[n], a = void 0;
      if (a = r >= i, !a)
        return o;
      if (o === te())
        break;
      o = ce(o, false);
    }
    return false;
  }
  function we(t, e, n, o) {
    for (var r = 0, i = 0, a = t.children; i < a.length; ) {
      if (a[i].style.display !== "none" && a[i] !== p.ghost && (o || a[i] !== p.dragged) && Q(a[i], n.draggable, t, false)) {
        if (r === e)
          return a[i];
        r++;
      }
      i++;
    }
    return null;
  }
  function ht(t, e) {
    for (var n = t.lastElementChild; n && (n === p.ghost || h(n, "display") === "none" || e && !We(n, e)); )
      n = n.previousElementSibling;
    return n || null;
  }
  function J(t, e) {
    var n = 0;
    if (!t || !t.parentNode)
      return -1;
    for (; t = t.previousElementSibling; )
      t.nodeName.toUpperCase() !== "TEMPLATE" && t !== p.clone && (!e || We(t, e)) && n++;
    return n;
  }
  function Nt(t) {
    var e = 0, n = 0, o = te();
    if (t)
      do {
        var r = ye(t), i = r.a, a = r.d;
        e += t.scrollLeft * i, n += t.scrollTop * a;
      } while (t !== o && (t = t.parentNode));
    return [e, n];
  }
  function Mn(t, e) {
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        for (var o in e)
          if (e.hasOwnProperty(o) && e[o] === t[n][o])
            return Number(n);
      }
    return -1;
  }
  function ce(t, e) {
    if (!t || !t.getBoundingClientRect)
      return te();
    var n = t, o = false;
    do
      if (n.clientWidth < n.scrollWidth || n.clientHeight < n.scrollHeight) {
        var r = h(n);
        if (n.clientWidth < n.scrollWidth && (r.overflowX == "auto" || r.overflowX == "scroll") || n.clientHeight < n.scrollHeight && (r.overflowY == "auto" || r.overflowY == "scroll")) {
          if (!n.getBoundingClientRect || n === document.body)
            return te();
          if (o || e)
            return n;
          o = true;
        }
      }
    while (n = n.parentNode);
    return te();
  }
  function Fn(t, e) {
    if (t && e)
      for (var n in e)
        e.hasOwnProperty(n) && (t[n] = e[n]);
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
    return e && e.dom ? e.dom(t).cloneNode(true) : n ? n(t).clone(true)[0] : t.cloneNode(true);
  }
  function $t(t, e, n) {
    var o = {};
    return Array.from(t.children).forEach(function(r) {
      var i, a, l, s;
      if (!(!Q(r, e.draggable, t, false) || r.animated || r === n)) {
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
        if (t = [], !!this.options.animation) {
          var o = [].slice.call(this.el.children);
          o.forEach(function(r) {
            if (!(h(r, "display") === "none" || r === p.ghost)) {
              t.push({
                target: r,
                rect: P(r)
              });
              var i = ne({}, t[t.length - 1].rect);
              if (r.thisAnimationDuration) {
                var a = ye(r, true);
                a && (i.top -= a.f, i.left -= a.e);
              }
              r.fromRect = i;
            }
          });
        }
      },
      addAnimationState: function(o) {
        t.push(o);
      },
      removeAnimationState: function(o) {
        t.splice(Mn(t, {
          target: o
        }), 1);
      },
      animateAll: function(o) {
        var r = this;
        if (!this.options.animation) {
          clearTimeout(e), typeof o == "function" && o();
          return;
        }
        var i = false, a = 0;
        t.forEach(function(l) {
          var s = 0, u = l.target, d = u.fromRect, f2 = P(u), m2 = u.prevFromRect, y = u.prevToRect, b2 = l.rect, w = ye(u, true);
          w && (f2.top -= w.f, f2.left -= w.e), u.toRect = f2, u.thisAnimationDuration && Je(m2, f2) && !Je(d, f2) && // Make sure animatingRect is on line between toRect & fromRect
          (b2.top - f2.top) / (b2.left - f2.left) === (d.top - f2.top) / (d.left - f2.left) && (s = Bn(b2, m2, y, r.options)), Je(f2, d) || (u.prevFromRect = d, u.prevToRect = f2, s || (s = r.options.animation), r.animate(u, b2, f2, s)), s && (i = true, a = Math.max(a, s), clearTimeout(u.animationResetTimer), u.animationResetTimer = setTimeout(function() {
            u.animationTime = 0, u.prevFromRect = null, u.fromRect = null, u.prevToRect = null, u.thisAnimationDuration = null;
          }, s), u.thisAnimationDuration = s);
        }), clearTimeout(e), i ? e = setTimeout(function() {
          typeof o == "function" && o();
        }, a) : typeof o == "function" && o(), t = [];
      },
      animate: function(o, r, i, a) {
        if (a) {
          h(o, "transition", ""), h(o, "transform", "");
          var l = ye(this.el), s = l && l.a, u = l && l.d, d = (r.left - i.left) / (s || 1), f2 = (r.top - i.top) / (u || 1);
          o.animatingX = !!d, o.animatingY = !!f2, h(o, "transform", "translate3d(" + d + "px," + f2 + "px,0)"), this.forRepaintDummy = Yn(o), h(o, "transition", "transform " + a + "ms" + (this.options.easing ? " " + this.options.easing : "")), h(o, "transform", "translate3d(0,0,0)"), typeof o.animated == "number" && clearTimeout(o.animated), o.animated = setTimeout(function() {
            h(o, "transition", ""), h(o, "transform", ""), o.animated = false, o.animatingX = false, o.animatingY = false;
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
  var ge = [], Ze = {
    initializeByDefault: true
  }, Ne = {
    mount: function(e) {
      for (var n in Ze)
        Ze.hasOwnProperty(n) && !(n in e) && (e[n] = Ze[n]);
      ge.forEach(function(o) {
        if (o.pluginName === e.pluginName)
          throw "Sortable: Cannot mount plugin ".concat(e.pluginName, " more than once");
      }), ge.push(e);
    },
    pluginEvent: function(e, n, o) {
      var r = this;
      this.eventCanceled = false, o.cancel = function() {
        r.eventCanceled = true;
      };
      var i = e + "Global";
      ge.forEach(function(a) {
        n[a.pluginName] && (n[a.pluginName][i] && n[a.pluginName][i](ne({
          sortable: n
        }, o)), n.options[a.pluginName] && n[a.pluginName][e] && n[a.pluginName][e](ne({
          sortable: n
        }, o)));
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
      for (var i in e.options)
        if (e.options.hasOwnProperty(i)) {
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
    var e = t.sortable, n = t.rootEl, o = t.name, r = t.targetEl, i = t.cloneEl, a = t.toEl, l = t.fromEl, s = t.oldIndex, u = t.newIndex, d = t.oldDraggableIndex, f2 = t.newDraggableIndex, m2 = t.originalEvent, y = t.putSortable, b2 = t.extraEventProperties;
    if (e = e || n && n[q], !!e) {
      var w, L = e.options, G2 = "on" + o.charAt(0).toUpperCase() + o.substr(1);
      window.CustomEvent && !ae && !xe ? w = new CustomEvent(o, {
        bubbles: true,
        cancelable: true
      }) : (w = document.createEvent("Event"), w.initEvent(o, true, true)), w.to = a || n, w.from = l || n, w.item = r || n, w.clone = i, w.oldIndex = s, w.newIndex = u, w.oldDraggableIndex = d, w.newDraggableIndex = f2, w.originalEvent = m2, w.pullMode = y ? y.lastPutMode : void 0;
      var R = ne(ne({}, b2), Ne.getEventProperties(o, e));
      for (var j2 in R)
        w[j2] = R[j2];
      n && n.dispatchEvent(w), L[G2] && L[G2].call(e, w);
    }
  }
  var Hn = ["evt"], z = function(e, n) {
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
        ue = true;
      },
      cloneNowShown: function() {
        ue = false;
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
  var c, O, g, T, pe, Be, C, ue, be, $, Oe, se, Me, Y, ve = false, Ge = false, je = [], de, Z, Qe, et, Pt, Mt, Se, me, Ie, Ae = false, Fe = false, ke, H, tt = [], lt = false, ze = [], Ve = typeof document != "undefined", Re = Lt, Ft = xe || ae ? "cssFloat" : "float", Ln = Ve && !Wt && !Lt && "draggable" in document.createElement("div"), qt = (function() {
    if (Ve) {
      if (ae)
        return false;
      var t = document.createElement("x");
      return t.style.cssText = "pointer-events:auto", t.style.pointerEvents === "auto";
    }
  })(), Kt = function(e, n) {
    var o = h(e), r = parseInt(o.width) - parseInt(o.paddingLeft) - parseInt(o.paddingRight) - parseInt(o.borderLeftWidth) - parseInt(o.borderRightWidth), i = we(e, 0, n), a = we(e, 1, n), l = i && h(i), s = a && h(a), u = l && parseInt(l.marginLeft) + parseInt(l.marginRight) + P(i).width, d = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + P(a).width;
    if (o.display === "flex")
      return o.flexDirection === "column" || o.flexDirection === "column-reverse" ? "vertical" : "horizontal";
    if (o.display === "grid")
      return o.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
    if (i && l.float && l.float !== "none") {
      var f2 = l.float === "left" ? "left" : "right";
      return a && (s.clear === "both" || s.clear === f2) ? "vertical" : "horizontal";
    }
    return i && (l.display === "block" || l.display === "flex" || l.display === "table" || l.display === "grid" || u >= r && o[Ft] === "none" || a && o[Ft] === "none" && u + d > r) ? "vertical" : "horizontal";
  }, Wn = function(e, n, o) {
    var r = o ? e.left : e.top, i = o ? e.right : e.bottom, a = o ? e.width : e.height, l = o ? n.left : n.top, s = o ? n.right : n.bottom, u = o ? n.width : n.height;
    return r === l || i === s || r + a / 2 === l + u / 2;
  }, Gn = function(e, n) {
    var o;
    return je.some(function(r) {
      var i = r[q].options.emptyInsertThreshold;
      if (!(!i || ht(r))) {
        var a = P(r), l = e >= a.left - i && e <= a.right + i, s = n >= a.top - i && n <= a.bottom + i;
        if (l && s)
          return o = r;
      }
    }), o;
  }, Jt = function(e) {
    function n(i, a) {
      return function(l, s, u, d) {
        var f2 = l.options.group.name && s.options.group.name && l.options.group.name === s.options.group.name;
        if (i == null && (a || f2))
          return true;
        if (i == null || i === false)
          return false;
        if (a && i === "clone")
          return i;
        if (typeof i == "function")
          return n(i(l, s, u, d), a)(l, s, u, d);
        var m2 = (a ? l : s).options.group.name;
        return i === true || typeof i == "string" && i === m2 || i.join && i.indexOf(m2) > -1;
      };
    }
    var o = {}, r = e.group;
    (!r || Ye(r) != "object") && (r = {
      name: r
    }), o.name = r.name, o.checkPull = n(r.pull, true), o.checkPut = n(r.put), o.revertClone = r.revertClone, e.group = o;
  }, Zt = function() {
    !qt && g && h(g, "display", "none");
  }, Qt = function() {
    !qt && g && h(g, "display", "");
  };
  Ve && !Wt && document.addEventListener("click", function(t) {
    if (Ge)
      return t.preventDefault(), t.stopPropagation && t.stopPropagation(), t.stopImmediatePropagation && t.stopImmediatePropagation(), Ge = false, false;
  }, true);
  var he = function(e) {
    if (c) {
      e = e.touches ? e.touches[0] : e;
      var n = Gn(e.clientX, e.clientY);
      if (n) {
        var o = {};
        for (var r in e)
          e.hasOwnProperty(r) && (o[r] = e[r]);
        o.target = o.rootEl = n, o.preventDefault = void 0, o.stopPropagation = void 0, n[q]._onDragOver(o);
      }
    }
  }, jn = function(e) {
    c && c.parentNode[q]._isOutsideThisEl(e.target);
  };
  function p(t, e) {
    if (!(t && t.nodeType && t.nodeType === 1))
      throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(t));
    this.el = t, this.options = e = ie({}, e), t[q] = this;
    var n = {
      group: null,
      sort: true,
      disabled: false,
      store: null,
      handle: null,
      draggable: /^[uo]l$/i.test(t.nodeName) ? ">li" : ">*",
      swapThreshold: 1,
      // percentage; 0 <= x <= 1
      invertSwap: false,
      // invert always
      invertedSwapThreshold: null,
      // will be set to same as swapThreshold if default
      removeCloneOnHide: true,
      direction: function() {
        return Kt(t, this.options);
      },
      ghostClass: "sortable-ghost",
      chosenClass: "sortable-chosen",
      dragClass: "sortable-drag",
      ignore: "a, img",
      filter: null,
      preventOnFilter: true,
      animation: 0,
      easing: null,
      setData: function(a, l) {
        a.setData("Text", l.textContent);
      },
      dropBubble: false,
      dragoverBubble: false,
      dataIdAttr: "data-id",
      delay: 0,
      delayOnTouchOnly: false,
      touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
      forceFallback: false,
      fallbackClass: "sortable-fallback",
      fallbackOnBody: false,
      fallbackTolerance: 0,
      fallbackOffset: {
        x: 0,
        y: 0
      },
      supportPointer: p.supportPointer !== false && "PointerEvent" in window && !Te,
      emptyInsertThreshold: 5
    };
    Ne.initializePlugins(this, t, n);
    for (var o in n)
      !(o in e) && (e[o] = n[o]);
    Jt(e);
    for (var r in this)
      r.charAt(0) === "_" && typeof this[r] == "function" && (this[r] = this[r].bind(this));
    this.nativeDraggable = e.forceFallback ? false : Ln, this.nativeDraggable && (this.options.touchStartThreshold = 1), e.supportPointer ? S(t, "pointerdown", this._onTapStart) : (S(t, "mousedown", this._onTapStart), S(t, "touchstart", this._onTapStart)), this.nativeDraggable && (S(t, "dragover", this), S(t, "dragenter", this)), je.push(this.el), e.store && e.store.get && this.sort(e.store.get(this) || []), ie(this, Xn());
  }
  p.prototype = /** @lends Sortable.prototype */
  {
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
        if (Zn(o), !c && !(/mousedown|pointerdown/.test(a) && e.button !== 0 || r.disabled) && !u.isContentEditable && !(!this.nativeDraggable && Te && s && s.tagName.toUpperCase() === "SELECT") && (s = Q(s, r.draggable, o, false), !(s && s.animated) && Be !== s)) {
          if (be = J(s), Oe = J(s, r.draggable), typeof d == "function") {
            if (d.call(this, e, s, this)) {
              W({
                sortable: n,
                rootEl: u,
                name: "filter",
                targetEl: s,
                toEl: o,
                fromEl: o
              }), z("filter", n, {
                evt: e
              }), i && e.cancelable && e.preventDefault();
              return;
            }
          } else if (d && (d = d.split(",").some(function(f2) {
            if (f2 = Q(u, f2.trim(), o, false), f2)
              return W({
                sortable: n,
                rootEl: f2,
                name: "filter",
                targetEl: s,
                fromEl: o,
                toEl: o
              }), z("filter", n, {
                evt: e
              }), true;
          }), d)) {
            i && e.cancelable && e.preventDefault();
            return;
          }
          r.handle && !Q(u, r.handle, o, false) || this._prepareDragStart(e, l, s);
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
          if (z("delayEnded", r, {
            evt: e
          }), p.eventCanceled) {
            r._onDrop();
            return;
          }
          r._disableDelayedDragEvents(), !It && r.nativeDraggable && (c.draggable = true), r._triggerDragStart(e, n), W({
            sortable: r,
            name: "choose",
            originalEvent: e
          }), V(c, a.chosenClass, true);
        }, a.ignore.split(",").forEach(function(d) {
          jt(c, d.trim(), nt);
        }), S(l, "dragover", he), S(l, "mousemove", he), S(l, "touchmove", he), S(l, "mouseup", r._onDrop), S(l, "touchend", r._onDrop), S(l, "touchcancel", r._onDrop), It && this.nativeDraggable && (this.options.touchStartThreshold = 4, c.draggable = true), z("delayStart", this, {
          evt: e
        }), a.delay && (!a.delayOnTouchOnly || n) && (!this.nativeDraggable || !(xe || ae))) {
          if (p.eventCanceled) {
            this._onDrop();
            return;
          }
          S(l, "mouseup", r._disableDelayedDrag), S(l, "touchend", r._disableDelayedDrag), S(l, "touchcancel", r._disableDelayedDrag), S(l, "mousemove", r._delayedDragTouchMoveHandler), S(l, "touchmove", r._delayedDragTouchMoveHandler), a.supportPointer && S(l, "pointermove", r._delayedDragTouchMoveHandler), r._dragStartTimer = setTimeout(s, a.delay);
        } else
          s();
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
      } catch (o) {
      }
    },
    _dragStarted: function(e, n) {
      if (ve = false, T && c) {
        z("dragStarted", this, {
          evt: n
        }), this.nativeDraggable && S(document, "dragover", jn);
        var o = this.options;
        !e && V(c, o.dragClass, false), V(c, o.ghostClass, true), p.active = this, e && this._appendGhost(), W({
          sortable: this,
          name: "start",
          originalEvent: n
        });
      } else
        this._nulling();
    },
    _emulateDragOver: function() {
      if (Z) {
        this._lastX = Z.clientX, this._lastY = Z.clientY, Zt();
        for (var e = document.elementFromPoint(Z.clientX, Z.clientY), n = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(Z.clientX, Z.clientY), e !== n); )
          n = e;
        if (c.parentNode[q]._isOutsideThisEl(e), n)
          do {
            if (n[q]) {
              var o = void 0;
              if (o = n[q]._onDragOver({
                clientX: Z.clientX,
                clientY: Z.clientY,
                target: e,
                rootEl: n
              }), o && !this.options.dragoverBubble)
                break;
            }
            e = n;
          } while (n = n.parentNode);
        Qt();
      }
    },
    _onTouchMove: function(e) {
      if (de) {
        var n = this.options, o = n.fallbackTolerance, r = n.fallbackOffset, i = e.touches ? e.touches[0] : e, a = g && ye(g, true), l = g && a && a.a, s = g && a && a.d, u = Re && H && Nt(H), d = (i.clientX - de.clientX + r.x) / (l || 1) + (u ? u[0] - tt[0] : 0) / (l || 1), f2 = (i.clientY - de.clientY + r.y) / (s || 1) + (u ? u[1] - tt[1] : 0) / (s || 1);
        if (!p.active && !ve) {
          if (o && Math.max(Math.abs(i.clientX - this._lastX), Math.abs(i.clientY - this._lastY)) < o)
            return;
          this._onDragStart(e, true);
        }
        if (g) {
          a ? (a.e += d - (Qe || 0), a.f += f2 - (et || 0)) : a = {
            a: 1,
            b: 0,
            c: 0,
            d: 1,
            e: d,
            f: f2
          };
          var m2 = "matrix(".concat(a.a, ",").concat(a.b, ",").concat(a.c, ",").concat(a.d, ",").concat(a.e, ",").concat(a.f, ")");
          h(g, "webkitTransform", m2), h(g, "mozTransform", m2), h(g, "msTransform", m2), h(g, "transform", m2), Qe = d, et = f2, Z = i;
        }
        e.cancelable && e.preventDefault();
      }
    },
    _appendGhost: function() {
      if (!g) {
        var e = this.options.fallbackOnBody ? document.body : T, n = P(c, true, Re, true, e), o = this.options;
        if (Re) {
          for (H = e; h(H, "position") === "static" && h(H, "transform") === "none" && H !== document; )
            H = H.parentNode;
          H !== document.body && H !== document.documentElement ? (H === document && (H = te()), n.top += H.scrollTop, n.left += H.scrollLeft) : H = te(), tt = Nt(H);
        }
        g = c.cloneNode(true), V(g, o.ghostClass, false), V(g, o.fallbackClass, true), V(g, o.dragClass, true), h(g, "transition", ""), h(g, "transform", ""), h(g, "box-sizing", "border-box"), h(g, "margin", 0), h(g, "top", n.top), h(g, "left", n.left), h(g, "width", n.width), h(g, "height", n.height), h(g, "opacity", "0.8"), h(g, "position", Re ? "absolute" : "fixed"), h(g, "zIndex", "100000"), h(g, "pointerEvents", "none"), p.ghost = g, e.appendChild(g), h(g, "transform-origin", Pt / parseInt(g.style.width) * 100 + "% " + Mt / parseInt(g.style.height) * 100 + "%");
      }
    },
    _onDragStart: function(e, n) {
      var o = this, r = e.dataTransfer, i = o.options;
      if (z("dragStart", this, {
        evt: e
      }), p.eventCanceled) {
        this._onDrop();
        return;
      }
      z("setupClone", this), p.eventCanceled || (C = Vt(c), C.removeAttribute("id"), C.draggable = false, C.style["will-change"] = "", this._hideClone(), V(C, this.options.chosenClass, false), p.clone = C), o.cloneId = He(function() {
        z("clone", o), !p.eventCanceled && (o.options.removeCloneOnHide || T.insertBefore(C, c), o._hideClone(), W({
          sortable: o,
          name: "clone"
        }));
      }), !n && V(c, i.dragClass, true), n ? (Ge = true, o._loopId = setInterval(o._emulateDragOver, 50)) : (E(document, "mouseup", o._onDrop), E(document, "touchend", o._onDrop), E(document, "touchcancel", o._onDrop), r && (r.effectAllowed = "move", i.setData && i.setData.call(o, r, c)), S(document, "drop", o), h(c, "transform", "translateZ(0)")), ve = true, o._dragStartId = He(o._dragStarted.bind(o, n, e)), S(document, "selectstart", o), Se = true, Te && h(document.body, "user-select", "none");
    },
    // Returns true - if no further action is needed (either inserted or another condition)
    _onDragOver: function(e) {
      var n = this.el, o = e.target, r, i, a, l = this.options, s = l.group, u = p.active, d = Me === s, f2 = l.sort, m2 = Y || u, y, b2 = this, w = false;
      if (lt)
        return;
      function L(ee2, Ee) {
        z(ee2, b2, ne({
          evt: e,
          isOwner: d,
          axis: y ? "vertical" : "horizontal",
          revert: a,
          dragRect: r,
          targetRect: i,
          canSort: f2,
          fromSortable: m2,
          target: o,
          completed: R,
          onMove: function(vt, rn) {
            return Xe(T, n, c, r, vt, P(vt), e, rn);
          },
          changed: j2
        }, Ee));
      }
      function G2() {
        L("dragOverAnimationCapture"), b2.captureAnimationState(), b2 !== m2 && m2.captureAnimationState();
      }
      function R(ee2) {
        return L("dragOverCompleted", {
          insertion: ee2
        }), ee2 && (d ? u._hideClone() : u._showClone(b2), b2 !== m2 && (V(c, Y ? Y.options.ghostClass : u.options.ghostClass, false), V(c, l.ghostClass, true)), Y !== b2 && b2 !== p.active ? Y = b2 : b2 === p.active && Y && (Y = null), m2 === b2 && (b2._ignoreWhileAnimating = o), b2.animateAll(function() {
          L("dragOverAnimationComplete"), b2._ignoreWhileAnimating = null;
        }), b2 !== m2 && (m2.animateAll(), m2._ignoreWhileAnimating = null)), (o === c && !c.animated || o === n && !o.animated) && (me = null), !l.dragoverBubble && !e.rootEl && o !== document && (c.parentNode[q]._isOutsideThisEl(e.target), !ee2 && he(e)), !l.dragoverBubble && e.stopPropagation && e.stopPropagation(), w = true;
      }
      function j2() {
        $ = J(c), se = J(c, l.draggable), W({
          sortable: b2,
          name: "change",
          toEl: n,
          newIndex: $,
          newDraggableIndex: se,
          originalEvent: e
        });
      }
      if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), o = Q(o, l.draggable, n, true), L("dragOver"), p.eventCanceled)
        return w;
      if (c.contains(e.target) || o.animated && o.animatingX && o.animatingY || b2._ignoreWhileAnimating === o)
        return R(false);
      if (Ge = false, u && !l.disabled && (d ? f2 || (a = O !== T) : Y === this || (this.lastPutMode = Me.checkPull(this, u, c, e)) && s.checkPut(this, u, c, e))) {
        if (y = this._getDirection(e, o) === "vertical", r = P(c), L("dragOverValid"), p.eventCanceled)
          return w;
        if (a)
          return O = T, G2(), this._hideClone(), L("revert"), p.eventCanceled || (pe ? T.insertBefore(c, pe) : T.appendChild(c)), R(true);
        var B = ht(n, l.draggable);
        if (!B || $n(e, y, this) && !B.animated) {
          if (B === c)
            return R(false);
          if (B && n === e.target && (o = B), o && (i = P(o)), Xe(T, n, c, r, o, i, e, !!o) !== false)
            return G2(), B && B.nextSibling ? n.insertBefore(c, B.nextSibling) : n.appendChild(c), O = n, j2(), R(true);
        } else if (B && Vn(e, y, this)) {
          var X2 = we(n, 0, l, true);
          if (X2 === c)
            return R(false);
          if (o = X2, i = P(o), Xe(T, n, c, r, o, i, e, false) !== false)
            return G2(), n.insertBefore(c, X2), O = n, j2(), R(true);
        } else if (o.parentNode === n) {
          i = P(o);
          var K2 = 0, oe2, le2 = c.parentNode !== n, k = !Wn(c.animated && c.toRect || r, o.animated && o.toRect || i, y), v2 = y ? "top" : "left", D = xt(o, "top", "top") || xt(c, "top", "top"), A = D ? D.scrollTop : void 0;
          me !== o && (oe2 = i[v2], Ae = false, Fe = !k && l.invertSwap || le2), K2 = qn(e, o, i, y, k ? 1 : l.swapThreshold, l.invertedSwapThreshold == null ? l.swapThreshold : l.invertedSwapThreshold, Fe, me === o);
          var I2;
          if (K2 !== 0) {
            var _ = J(c);
            do
              _ -= K2, I2 = O.children[_];
            while (I2 && (h(I2, "display") === "none" || I2 === g));
          }
          if (K2 === 0 || I2 === o)
            return R(false);
          me = o, Ie = K2;
          var x2 = o.nextElementSibling, M2 = false;
          M2 = K2 === 1;
          var F = Xe(T, n, c, r, o, i, e, M2);
          if (F !== false)
            return (F === 1 || F === -1) && (M2 = F === 1), lt = true, setTimeout(Un, 30), G2(), M2 && !x2 ? n.appendChild(c) : o.parentNode.insertBefore(c, M2 ? x2 : o), D && Ut(D, 0, A - D.scrollTop), O = c.parentNode, oe2 !== void 0 && !Fe && (ke = Math.abs(oe2 - P(o)[v2])), j2(), R(true);
        }
        if (n.contains(c))
          return R(false);
      }
      return false;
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
      if ($ = J(c), se = J(c, o.draggable), z("drop", this, {
        evt: e
      }), O = c && c.parentNode, $ = J(c), se = J(c, o.draggable), p.eventCanceled) {
        this._nulling();
        return;
      }
      ve = false, Fe = false, Ae = false, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), st(this.cloneId), st(this._dragStartId), this.nativeDraggable && (E(document, "drop", this), E(n, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), Te && h(document.body, "user-select", ""), h(c, "transform", ""), e && (Se && (e.cancelable && e.preventDefault(), !o.dropBubble && e.stopPropagation()), g && g.parentNode && g.parentNode.removeChild(g), (T === O || Y && Y.lastPutMode !== "clone") && C && C.parentNode && C.parentNode.removeChild(C), c && (this.nativeDraggable && E(c, "dragend", this), nt(c), c.style["will-change"] = "", Se && !ve && V(c, Y ? Y.options.ghostClass : this.options.ghostClass, false), V(c, this.options.chosenClass, false), W({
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
        e.checked = true;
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
        case "selectstart":
          e.preventDefault();
          break;
      }
    },
    /**
     * Serializes the item into an array of string.
     * @returns {String[]}
     */
    toArray: function() {
      for (var e = [], n, o = this.el.children, r = 0, i = o.length, a = this.options; r < i; r++)
        n = o[r], Q(n, a.draggable, this.el, false) && e.push(n.getAttribute(a.dataIdAttr) || Jn(n));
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
        Q(l, this.options.draggable, r, false) && (o[i] = l);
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
      return Q(e, n || this.options.draggable, this.el, false);
    },
    /**
     * Set/get option
     * @param   {string} name
     * @param   {*}      [value]
     * @returns {*}
     */
    option: function(e, n) {
      var o = this.options;
      if (n === void 0)
        return o[e];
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
        if (z("hideClone", this), p.eventCanceled)
          return;
        h(C, "display", "none"), this.options.removeCloneOnHide && C.parentNode && C.parentNode.removeChild(C), ue = true;
      }
    },
    _showClone: function(e) {
      if (e.lastPutMode !== "clone") {
        this._hideClone();
        return;
      }
      if (ue) {
        if (z("showClone", this), p.eventCanceled)
          return;
        c.parentNode == T && !this.options.group.revertClone ? T.insertBefore(C, c) : pe ? T.insertBefore(C, pe) : T.appendChild(C), this.options.group.revertClone && this.animate(c, C), h(C, "display", ""), ue = false;
      }
    }
  };
  function zn(t) {
    t.dataTransfer && (t.dataTransfer.dropEffect = "move"), t.cancelable && t.preventDefault();
  }
  function Xe(t, e, n, o, r, i, a, l) {
    var s, u = t[q], d = u.options.onMove, f2;
    return window.CustomEvent && !ae && !xe ? s = new CustomEvent("move", {
      bubbles: true,
      cancelable: true
    }) : (s = document.createEvent("Event"), s.initEvent("move", true, true)), s.to = e, s.from = t, s.dragged = n, s.draggedRect = o, s.related = r || e, s.relatedRect = i || P(e), s.willInsertAfter = l, s.originalEvent = a, t.dispatchEvent(s), d && (f2 = d.call(u, s, a)), f2;
  }
  function nt(t) {
    t.draggable = false;
  }
  function Un() {
    lt = false;
  }
  function Vn(t, e, n) {
    var o = P(we(n.el, 0, n.options, true)), r = $t(n.el, n.options, g), i = 10;
    return e ? t.clientX < r.left - i || t.clientY < o.top && t.clientX < o.right : t.clientY < r.top - i || t.clientY < o.bottom && t.clientX < o.left;
  }
  function $n(t, e, n) {
    var o = P(ht(n.el, n.options.draggable)), r = $t(n.el, n.options, g), i = 10;
    return e ? t.clientX > r.right + i || t.clientY > o.bottom && t.clientX > o.left : t.clientY > r.bottom + i || t.clientX > o.right && t.clientY > o.top;
  }
  function qn(t, e, n, o, r, i, a, l) {
    var s = o ? t.clientY : t.clientX, u = o ? n.height : n.width, d = o ? n.top : n.left, f2 = o ? n.bottom : n.right, m2 = false;
    if (!a) {
      if (l && ke < u * r) {
        if (!Ae && (Ie === 1 ? s > d + u * i / 2 : s < f2 - u * i / 2) && (Ae = true), Ae)
          m2 = true;
        else if (Ie === 1 ? s < d + ke : s > f2 - ke)
          return -Ie;
      } else if (s > d + u * (1 - r) / 2 && s < f2 - u * (1 - r) / 2)
        return Kn(e);
    }
    return m2 = m2 || a, m2 && (s < d + u * i / 2 || s > f2 - u * i / 2) ? s > d + u / 2 ? 1 : -1 : 0;
  }
  function Kn(t) {
    return J(c) < J(t) ? 1 : -1;
  }
  function Jn(t) {
    for (var e = t.tagName + t.className + t.src + t.href + t.textContent, n = e.length, o = 0; n--; )
      o += e.charCodeAt(n);
    return o.toString(36);
  }
  function Zn(t) {
    ze.length = 0;
    for (var e = t.getElementsByTagName("input"), n = e.length; n--; ) {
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
      return !!Q(e, n, e, false);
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
    for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++)
      e[n] = arguments[n];
    e[0].constructor === Array && (e = e[0]), e.forEach(function(o) {
      if (!o.prototype || !o.prototype.constructor)
        throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(o));
      o.utils && (p.utils = ne(ne({}, p.utils), o.utils)), Ne.mount(o);
    });
  };
  p.create = function(t, e) {
    return new p(t, e);
  };
  p.version = Nn;
  var N = [], De, ut, ct = false, ot, rt, Ue, _e;
  function Qn() {
    function t() {
      this.defaults = {
        scroll: true,
        forceAutoScrollFallback: false,
        scrollSensitivity: 30,
        scrollSpeed: 10,
        bubbleScroll: true
      };
      for (var e in this)
        e.charAt(0) === "_" && typeof this[e] == "function" && (this[e] = this[e].bind(this));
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
        this._handleAutoScroll(n, true);
      },
      _handleAutoScroll: function(n, o) {
        var r = this, i = (n.touches ? n.touches[0] : n).clientX, a = (n.touches ? n.touches[0] : n).clientY, l = document.elementFromPoint(i, a);
        if (Ue = n, o || this.options.forceAutoScrollFallback || xe || ae || Te) {
          it(n, this.options, l, o);
          var s = ce(l, true);
          ct && (!_e || i !== ot || a !== rt) && (_e && Rt(), _e = setInterval(function() {
            var u = ce(document.elementFromPoint(i, a), true);
            u !== s && (s = u, Le()), it(n, r.options, u, o);
          }, 10), ot = i, rt = a);
        } else {
          if (!this.options.bubbleScroll || ce(l, true) === te()) {
            Le();
            return;
          }
          it(n, this.options, ce(l, false), false);
        }
      }
    }, ie(t, {
      pluginName: "scroll",
      initializeByDefault: true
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
      var r = (t.touches ? t.touches[0] : t).clientX, i = (t.touches ? t.touches[0] : t).clientY, a = e.scrollSensitivity, l = e.scrollSpeed, s = te(), u = false, d;
      ut !== n && (ut = n, Le(), De = e.scroll, d = e.scrollFn, De === true && (De = ce(n, true)));
      var f2 = 0, m2 = De;
      do {
        var y = m2, b2 = P(y), w = b2.top, L = b2.bottom, G2 = b2.left, R = b2.right, j2 = b2.width, B = b2.height, X2 = void 0, K2 = void 0, oe2 = y.scrollWidth, le2 = y.scrollHeight, k = h(y), v2 = y.scrollLeft, D = y.scrollTop;
        y === s ? (X2 = j2 < oe2 && (k.overflowX === "auto" || k.overflowX === "scroll" || k.overflowX === "visible"), K2 = B < le2 && (k.overflowY === "auto" || k.overflowY === "scroll" || k.overflowY === "visible")) : (X2 = j2 < oe2 && (k.overflowX === "auto" || k.overflowX === "scroll"), K2 = B < le2 && (k.overflowY === "auto" || k.overflowY === "scroll"));
        var A = X2 && (Math.abs(R - r) <= a && v2 + j2 < oe2) - (Math.abs(G2 - r) <= a && !!v2), I2 = K2 && (Math.abs(L - i) <= a && D + B < le2) - (Math.abs(w - i) <= a && !!D);
        if (!N[f2])
          for (var _ = 0; _ <= f2; _++)
            N[_] || (N[_] = {});
        (N[f2].vx != A || N[f2].vy != I2 || N[f2].el !== y) && (N[f2].el = y, N[f2].vx = A, N[f2].vy = I2, clearInterval(N[f2].pid), (A != 0 || I2 != 0) && (u = true, N[f2].pid = setInterval(function() {
          o && this.layer === 0 && p.active._onTouchMove(Ue);
          var x2 = N[this.layer].vy ? N[this.layer].vy * l : 0, M2 = N[this.layer].vx ? N[this.layer].vx * l : 0;
          typeof d == "function" && d.call(p.dragged.parentNode[q], M2, x2, t, Ue, N[this.layer].el) !== "continue" || Ut(N[this.layer].el, M2, x2);
        }.bind({
          layer: f2
        }), 24))), f2++;
      } while (e.bubbleScroll && m2 !== s && (m2 = ce(m2, false)));
      ct = u;
    }
  }, 30), en = function(e) {
    var n = e.originalEvent, o = e.putSortable, r = e.dragEl, i = e.activeSortable, a = e.dispatchSortableEvent, l = e.hideGhostForTarget, s = e.unhideGhostForTarget;
    if (n) {
      var u = o || i;
      l();
      var d = n.changedTouches && n.changedTouches.length ? n.changedTouches[0] : n, f2 = document.elementFromPoint(d.clientX, d.clientY);
      s(), u && !u.el.contains(f2) && (a("spill"), this.onSpill({
        dragEl: r,
        putSortable: o
      }));
    }
  };
  function pt() {
  }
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
  ie(pt, {
    pluginName: "revertOnSpill"
  });
  function gt() {
  }
  gt.prototype = {
    onSpill: function(e) {
      var n = e.dragEl, o = e.putSortable, r = o || this.sortable;
      r.captureAnimationState(), n.parentNode && n.parentNode.removeChild(n), r.animateAll();
    },
    drop: en
  };
  ie(gt, {
    pluginName: "removeOnSpill"
  });
  p.mount(new Qn());
  p.mount(gt, pt);
  function eo(t) {
    return t == null ? t : JSON.parse(JSON.stringify(t));
  }
  function to(t) {
    vue.getCurrentInstance() && vue.onUnmounted(t);
  }
  function no(t) {
    vue.getCurrentInstance() ? vue.onMounted(t) : vue.nextTick(t);
  }
  let tn = null, nn = null;
  function Xt(t = null, e = null) {
    tn = t, nn = e;
  }
  function oo() {
    return {
      data: tn,
      clonedData: nn
    };
  }
  const Yt = /* @__PURE__ */ Symbol("cloneElement");
  function on(...t) {
    var le2, k;
    const e = (le2 = vue.getCurrentInstance()) == null ? void 0 : le2.proxy;
    let n = null;
    const o = t[0];
    let [, r, i] = t;
    Array.isArray(vue.unref(r)) || (i = r, r = null);
    let a = null;
    const {
      immediate: l = true,
      clone: s = eo,
      forceFallback: u,
      fallbackOnBody: d,
      customUpdate: f2
    } = (k = vue.unref(i)) != null ? k : {};
    function m2(v2) {
      var F;
      const { from: D, oldIndex: A, item: I2 } = v2, _ = Array.from(D.childNodes);
      n = u && !d ? _.slice(0, -1) : _;
      const x2 = vue.unref((F = vue.unref(r)) == null ? void 0 : F[A]), M2 = s(x2);
      Xt(x2, M2), I2[Yt] = M2;
    }
    function y(v2) {
      const D = v2.item[Yt];
      if (!wn(D)) {
        if (Ke(v2.item), vue.isRef(r)) {
          const A = [...vue.unref(r)];
          r.value = _t(A, v2.newDraggableIndex, D);
          return;
        }
        _t(vue.unref(r), v2.newDraggableIndex, D);
      }
    }
    function b2(v2) {
      const { from: D, item: A, oldIndex: I2, oldDraggableIndex: _, pullMode: x2, clone: M2 } = v2;
      if (Tt(D, A, I2), x2 === "clone") {
        Ke(M2);
        return;
      }
      if (vue.isRef(r)) {
        const F = [...vue.unref(r)];
        r.value = Dt(F, _);
        return;
      }
      Dt(vue.unref(r), _);
    }
    function w(v2) {
      if (f2) {
        f2(v2);
        return;
      }
      const { from: D, item: A, oldIndex: I2, oldDraggableIndex: _, newDraggableIndex: x2 } = v2;
      if (Ke(A), Tt(D, A, I2), vue.isRef(r)) {
        const M2 = [...vue.unref(r)];
        r.value = St(
          M2,
          _,
          x2
        );
        return;
      }
      St(vue.unref(r), _, x2);
    }
    function L(v2) {
      const { newIndex: D, oldIndex: A, from: I2, to: _ } = v2;
      let x2 = null;
      const M2 = D === A && I2 === _;
      try {
        if (M2) {
          let F = null;
          n == null || n.some((ee2, Ee) => {
            if (F && (n == null ? void 0 : n.length) !== _.childNodes.length)
              return I2.insertBefore(F, ee2.nextSibling), true;
            const mt = _.childNodes[Ee];
            F = _ == null ? void 0 : _.replaceChild(ee2, mt);
          });
        }
      } catch (F) {
        x2 = F;
      } finally {
        n = null;
      }
      vue.nextTick(() => {
        if (Xt(), x2)
          throw x2;
      });
    }
    const G2 = {
      onUpdate: w,
      onStart: m2,
      onAdd: y,
      onRemove: b2,
      onEnd: L
    };
    function R(v2) {
      const D = vue.unref(o);
      return v2 || (v2 = En(D) ? Sn(D, e == null ? void 0 : e.$el) : D), v2 && !Tn(v2) && (v2 = v2.$el), v2 || vn("Root element not found"), v2;
    }
    function j2() {
      var I2;
      const _ = (I2 = vue.unref(i)) != null ? I2 : {}, { immediate: v2, clone: D } = _, A = $e(_, ["immediate", "clone"]);
      return Ct(A, (x2, M2) => {
        Cn(x2) && (A[x2] = (F, ...ee2) => {
          const Ee = oo();
          return On(F, Ee), M2(F, ...ee2);
        });
      }), _n(
        r === null ? {} : G2,
        A
      );
    }
    const B = (v2) => {
      v2 = R(v2), a && X2.destroy(), a = new p(v2, j2());
    };
    vue.watch(
      () => i,
      () => {
        a && Ct(j2(), (v2, D) => {
          a == null || a.option(v2, D);
        });
      },
      { deep: true }
    );
    const X2 = {
      option: (v2, D) => a == null ? void 0 : a.option(v2, D),
      destroy: () => {
        a == null || a.destroy(), a = null;
      },
      save: () => a == null ? void 0 : a.save(),
      toArray: () => a == null ? void 0 : a.toArray(),
      closest: (...v2) => a == null ? void 0 : a.closest(...v2)
    }, K2 = () => X2 == null ? void 0 : X2.option("disabled", true), oe2 = () => X2 == null ? void 0 : X2.option("disabled", false);
    return no(() => {
      l && B();
    }), to(X2.destroy), fe({ start: B, pause: K2, resume: oe2 }, X2);
  }
  const ft = [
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
  ], ro = [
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
  ], lo = vue.defineComponent({
    name: "VueDraggable",
    model: {
      prop: "modelValue",
      event: "update:modelValue"
    },
    props: ro,
    emits: ["update:modelValue", ...ft],
    setup(t, { slots: e, emit: n, expose: o, attrs: r }) {
      const i = ft.reduce((d, f2) => {
        const m2 = `on${f2.replace(/^\S/, (y) => y.toUpperCase())}`;
        return d[m2] = (...y) => n(f2, ...y), d;
      }, {}), a = vue.computed(() => {
        const y = vue.toRefs(t), { modelValue: d } = y, f2 = $e(y, ["modelValue"]), m2 = Object.entries(f2).reduce((b2, [w, L]) => {
          const G2 = vue.unref(L);
          return G2 !== void 0 && (b2[w] = G2), b2;
        }, {});
        return fe(fe({}, i), yn(fe(fe({}, r), m2)));
      }), l = vue.computed({
        get: () => t.modelValue,
        set: (d) => n("update:modelValue", d)
      }), s = vue.ref(), u = vue.reactive(
        on(t.target || s, l, a)
      );
      return o(u), () => {
        var d;
        return vue.h(t.tag || "div", { ref: s }, (d = e == null ? void 0 : e.default) == null ? void 0 : d.call(e, u));
      };
    }
  });
  Ce$1.props.components.default = () => ({
    Deselect: {
      render: () => vue.h("span", "❌")
    },
    OpenIndicator: {
      render: () => vue.h("span", "⬇️")
    }
  });
  const app = vue.createApp(AppTournament);
  const pinia = createPinia();
  const vfm = zo();
  app.component("draggable", lo);
  app.component("Toggle", b);
  app.component("vSelect", Ce$1);
  app.use(vfm);
  window.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("sl-app-tournament")) {
      app.use(pinia);
      app.mount("#sl-app-tournament");
    }
  });
}));
})();
