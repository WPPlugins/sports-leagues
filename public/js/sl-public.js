(function(){"use strict";
(function(factory) {
	typeof define === "function" && define.amd ? define([], factory) : factory();
})(function() {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = ".tippy-box[data-animation=fade][data-state=hidden]{opacity:0}[data-tippy-root]{max-width:calc(100vw - 10px)}.tippy-box{position:relative;background-color:#333;color:#fff;border-radius:4px;font-size:14px;line-height:1.4;white-space:normal;outline:0;transition-property:transform,visibility,opacity}.tippy-box[data-placement^=top]>.tippy-arrow{bottom:0}.tippy-box[data-placement^=top]>.tippy-arrow:before{bottom:-7px;left:0;border-width:8px 8px 0;border-top-color:initial;transform-origin:center top}.tippy-box[data-placement^=bottom]>.tippy-arrow{top:0}.tippy-box[data-placement^=bottom]>.tippy-arrow:before{top:-7px;left:0;border-width:0 8px 8px;border-bottom-color:initial;transform-origin:center bottom}.tippy-box[data-placement^=left]>.tippy-arrow{right:0}.tippy-box[data-placement^=left]>.tippy-arrow:before{border-width:8px 0 8px 8px;border-left-color:initial;right:-7px;transform-origin:center left}.tippy-box[data-placement^=right]>.tippy-arrow{left:0}.tippy-box[data-placement^=right]>.tippy-arrow:before{left:-7px;border-width:8px 8px 8px 0;border-right-color:initial;transform-origin:center right}.tippy-box[data-inertia][data-state=visible]{transition-timing-function:cubic-bezier(.54,1.5,.38,1.11)}.tippy-arrow{width:16px;height:16px;color:#333}.tippy-arrow:before{content:\"\";position:absolute;border-color:transparent;border-style:solid}.tippy-content{position:relative;padding:5px 9px;z-index:1}.tippy-box[data-theme~=light-border]{background-color:#fff;background-clip:padding-box;border:1px solid rgba(0,8,16,.15);color:#333;box-shadow:0 4px 14px -2px rgba(0,8,16,.08)}.tippy-box[data-theme~=light-border]>.tippy-backdrop{background-color:#fff}.tippy-box[data-theme~=light-border]>.tippy-arrow:after,.tippy-box[data-theme~=light-border]>.tippy-svg-arrow:after{content:\"\";position:absolute;z-index:-1}.tippy-box[data-theme~=light-border]>.tippy-arrow:after{border-color:transparent;border-style:solid}.tippy-box[data-theme~=light-border][data-placement^=top]>.tippy-arrow:before{border-top-color:#fff}.tippy-box[data-theme~=light-border][data-placement^=top]>.tippy-arrow:after{border-top-color:rgba(0,8,16,.2);border-width:7px 7px 0;top:17px;left:1px}.tippy-box[data-theme~=light-border][data-placement^=top]>.tippy-svg-arrow>svg{top:16px}.tippy-box[data-theme~=light-border][data-placement^=top]>.tippy-svg-arrow:after{top:17px}.tippy-box[data-theme~=light-border][data-placement^=bottom]>.tippy-arrow:before{border-bottom-color:#fff;bottom:16px}.tippy-box[data-theme~=light-border][data-placement^=bottom]>.tippy-arrow:after{border-bottom-color:rgba(0,8,16,.2);border-width:0 7px 7px;bottom:17px;left:1px}.tippy-box[data-theme~=light-border][data-placement^=bottom]>.tippy-svg-arrow>svg{bottom:16px}.tippy-box[data-theme~=light-border][data-placement^=bottom]>.tippy-svg-arrow:after{bottom:17px}.tippy-box[data-theme~=light-border][data-placement^=left]>.tippy-arrow:before{border-left-color:#fff}.tippy-box[data-theme~=light-border][data-placement^=left]>.tippy-arrow:after{border-left-color:rgba(0,8,16,.2);border-width:7px 0 7px 7px;left:17px;top:1px}.tippy-box[data-theme~=light-border][data-placement^=left]>.tippy-svg-arrow>svg{left:11px}.tippy-box[data-theme~=light-border][data-placement^=left]>.tippy-svg-arrow:after{left:12px}.tippy-box[data-theme~=light-border][data-placement^=right]>.tippy-arrow:before{border-right-color:#fff;right:16px}.tippy-box[data-theme~=light-border][data-placement^=right]>.tippy-arrow:after{border-width:7px 7px 7px 0;right:17px;top:1px;border-right-color:rgba(0,8,16,.2)}.tippy-box[data-theme~=light-border][data-placement^=right]>.tippy-svg-arrow>svg{right:11px}.tippy-box[data-theme~=light-border][data-placement^=right]>.tippy-svg-arrow:after{right:12px}.tippy-box[data-theme~=light-border]>.tippy-svg-arrow{fill:#fff}.tippy-box[data-theme~=light-border]>.tippy-svg-arrow:after{background-image:url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMCA2czEuNzk2LS4wMTMgNC42Ny0zLjYxNUM1Ljg1MS45IDYuOTMuMDA2IDggMGMxLjA3LS4wMDYgMi4xNDguODg3IDMuMzQzIDIuMzg1QzE0LjIzMyA2LjAwNSAxNiA2IDE2IDZIMHoiIGZpbGw9InJnYmEoMCwgOCwgMTYsIDAuMikiLz48L3N2Zz4=);background-size:16px 6px;width:16px;height:6px}/*$vite$:1*/";
	document.head.appendChild(__vite_style__);
	// \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
			key = keys[i];
			if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: ((k) => from[k]).bind(null, key),
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	// node_modules/@wordpress/hooks/build-module/validateNamespace.js
	/**
	* Validate a namespace string.
	*
	* @param {string} namespace The namespace to validate - should take the form
	*                           `vendor/plugin/function`.
	*
	* @return {boolean} Whether the namespace is valid.
	*/
	function validateNamespace(namespace) {
		if ("string" !== typeof namespace || "" === namespace) {
			console.error("The namespace must be a non-empty string.");
			return false;
		}
		if (!/^[a-zA-Z][a-zA-Z0-9_.\-\/]*$/.test(namespace)) {
			console.error("The namespace can only contain numbers, letters, dashes, periods, underscores and slashes.");
			return false;
		}
		return true;
	}
	// node_modules/@wordpress/hooks/build-module/validateHookName.js
	/**
	* Validate a hookName string.
	*
	* @param {string} hookName The hook name to validate. Should be a non empty string containing
	*                          only numbers, letters, dashes, periods and underscores. Also,
	*                          the hook name cannot begin with `__`.
	*
	* @return {boolean} Whether the hook name is valid.
	*/
	function validateHookName(hookName) {
		if ("string" !== typeof hookName || "" === hookName) {
			console.error("The hook name must be a non-empty string.");
			return false;
		}
		if (/^__/.test(hookName)) {
			console.error("The hook name cannot begin with `__`.");
			return false;
		}
		if (!/^[a-zA-Z][a-zA-Z0-9_.-]*$/.test(hookName)) {
			console.error("The hook name can only contain numbers, letters, dashes, periods and underscores.");
			return false;
		}
		return true;
	}
	// node_modules/@wordpress/hooks/build-module/createAddHook.js
	/**
	* Internal dependencies
	*/
	/**
	* @callback AddHook
	*
	* Adds the hook to the appropriate hooks container.
	*
	* @param {string}               hookName      Name of hook to add
	* @param {string}               namespace     The unique namespace identifying the callback in the form `vendor/plugin/function`.
	* @param {import('.').Callback} callback      Function to call when the hook is run
	* @param {number}               [priority=10] Priority of this hook
	*/
	/**
	* Returns a function which, when invoked, will add a hook.
	*
	* @param {import('.').Hooks}    hooks    Hooks instance.
	* @param {import('.').StoreKey} storeKey
	*
	* @return {AddHook} Function that adds a new hook.
	*/
	function createAddHook(hooks, storeKey) {
		return function addHook(hookName, namespace, callback, priority = 10) {
			const hooksStore = hooks[storeKey];
			if (!validateHookName(hookName)) return;
			if (!validateNamespace(namespace)) return;
			if ("function" !== typeof callback) {
				console.error("The hook callback must be a function.");
				return;
			}
			if ("number" !== typeof priority) {
				console.error("If specified, the hook priority must be a number.");
				return;
			}
			const handler = {
				callback,
				priority,
				namespace
			};
			if (hooksStore[hookName]) {
				const handlers = hooksStore[hookName].handlers;
				/** @type {number} */
				let i;
				for (i = handlers.length; i > 0; i--) if (priority >= handlers[i - 1].priority) break;
				if (i === handlers.length) handlers[i] = handler;
				else handlers.splice(i, 0, handler);
				hooksStore.__current.forEach((hookInfo) => {
					if (hookInfo.name === hookName && hookInfo.currentIndex >= i) hookInfo.currentIndex++;
				});
			} else hooksStore[hookName] = {
				handlers: [handler],
				runs: 0
			};
			if (hookName !== "hookAdded") hooks.doAction("hookAdded", hookName, namespace, callback, priority);
		};
	}
	// node_modules/@wordpress/hooks/build-module/createRemoveHook.js
	/**
	* Internal dependencies
	*/
	/**
	* @callback RemoveHook
	* Removes the specified callback (or all callbacks) from the hook with a given hookName
	* and namespace.
	*
	* @param {string} hookName  The name of the hook to modify.
	* @param {string} namespace The unique namespace identifying the callback in the
	*                           form `vendor/plugin/function`.
	*
	* @return {number | undefined} The number of callbacks removed.
	*/
	/**
	* Returns a function which, when invoked, will remove a specified hook or all
	* hooks by the given name.
	*
	* @param {import('.').Hooks}    hooks             Hooks instance.
	* @param {import('.').StoreKey} storeKey
	* @param {boolean}              [removeAll=false] Whether to remove all callbacks for a hookName,
	*                                                 without regard to namespace. Used to create
	*                                                 `removeAll*` functions.
	*
	* @return {RemoveHook} Function that removes hooks.
	*/
	function createRemoveHook(hooks, storeKey, removeAll = false) {
		return function removeHook(hookName, namespace) {
			const hooksStore = hooks[storeKey];
			if (!validateHookName(hookName)) return;
			if (!removeAll && !validateNamespace(namespace)) return;
			if (!hooksStore[hookName]) return 0;
			let handlersRemoved = 0;
			if (removeAll) {
				handlersRemoved = hooksStore[hookName].handlers.length;
				hooksStore[hookName] = {
					runs: hooksStore[hookName].runs,
					handlers: []
				};
			} else {
				const handlers = hooksStore[hookName].handlers;
				for (let i = handlers.length - 1; i >= 0; i--) if (handlers[i].namespace === namespace) {
					handlers.splice(i, 1);
					handlersRemoved++;
					hooksStore.__current.forEach((hookInfo) => {
						if (hookInfo.name === hookName && hookInfo.currentIndex >= i) hookInfo.currentIndex--;
					});
				}
			}
			if (hookName !== "hookRemoved") hooks.doAction("hookRemoved", hookName, namespace);
			return handlersRemoved;
		};
	}
	// node_modules/@wordpress/hooks/build-module/createHasHook.js
	/**
	* @callback HasHook
	*
	* Returns whether any handlers are attached for the given hookName and optional namespace.
	*
	* @param {string} hookName    The name of the hook to check for.
	* @param {string} [namespace] Optional. The unique namespace identifying the callback
	*                             in the form `vendor/plugin/function`.
	*
	* @return {boolean} Whether there are handlers that are attached to the given hook.
	*/
	/**
	* Returns a function which, when invoked, will return whether any handlers are
	* attached to a particular hook.
	*
	* @param {import('.').Hooks}    hooks    Hooks instance.
	* @param {import('.').StoreKey} storeKey
	*
	* @return {HasHook} Function that returns whether any handlers are
	*                   attached to a particular hook and optional namespace.
	*/
	function createHasHook(hooks, storeKey) {
		return function hasHook(hookName, namespace) {
			const hooksStore = hooks[storeKey];
			if ("undefined" !== typeof namespace) return hookName in hooksStore && hooksStore[hookName].handlers.some((hook) => hook.namespace === namespace);
			return hookName in hooksStore;
		};
	}
	// node_modules/@wordpress/hooks/build-module/createRunHook.js
	/**
	* Returns a function which, when invoked, will execute all callbacks
	* registered to a hook of the specified type, optionally returning the final
	* value of the call chain.
	*
	* @param {import('.').Hooks}    hooks                  Hooks instance.
	* @param {import('.').StoreKey} storeKey
	* @param {boolean}              [returnFirstArg=false] Whether each hook callback is expected to
	*                                                      return its first argument.
	*
	* @return {(hookName:string, ...args: unknown[]) => undefined|unknown} Function that runs hook callbacks.
	*/
	function createRunHook(hooks, storeKey, returnFirstArg = false) {
		return function runHooks(hookName, ...args) {
			const hooksStore = hooks[storeKey];
			if (!hooksStore[hookName]) hooksStore[hookName] = {
				handlers: [],
				runs: 0
			};
			hooksStore[hookName].runs++;
			const handlers = hooksStore[hookName].handlers;
			if (!handlers || !handlers.length) return returnFirstArg ? args[0] : void 0;
			const hookInfo = {
				name: hookName,
				currentIndex: 0
			};
			hooksStore.__current.push(hookInfo);
			while (hookInfo.currentIndex < handlers.length) {
				const result = handlers[hookInfo.currentIndex].callback.apply(null, args);
				if (returnFirstArg) args[0] = result;
				hookInfo.currentIndex++;
			}
			hooksStore.__current.pop();
			if (returnFirstArg) return args[0];
		};
	}
	// node_modules/@wordpress/hooks/build-module/createCurrentHook.js
	/**
	* Returns a function which, when invoked, will return the name of the
	* currently running hook, or `null` if no hook of the given type is currently
	* running.
	*
	* @param {import('.').Hooks}    hooks    Hooks instance.
	* @param {import('.').StoreKey} storeKey
	*
	* @return {() => string | null} Function that returns the current hook name or null.
	*/
	function createCurrentHook(hooks, storeKey) {
		return function currentHook() {
			var _hooksStore$__current;
			const hooksStore = hooks[storeKey];
			return (_hooksStore$__current = hooksStore.__current[hooksStore.__current.length - 1]?.name) !== null && _hooksStore$__current !== void 0 ? _hooksStore$__current : null;
		};
	}
	// node_modules/@wordpress/hooks/build-module/createDoingHook.js
	/**
	* @callback DoingHook
	* Returns whether a hook is currently being executed.
	*
	* @param {string} [hookName] The name of the hook to check for.  If
	*                            omitted, will check for any hook being executed.
	*
	* @return {boolean} Whether the hook is being executed.
	*/
	/**
	* Returns a function which, when invoked, will return whether a hook is
	* currently being executed.
	*
	* @param {import('.').Hooks}    hooks    Hooks instance.
	* @param {import('.').StoreKey} storeKey
	*
	* @return {DoingHook} Function that returns whether a hook is currently
	*                     being executed.
	*/
	function createDoingHook(hooks, storeKey) {
		return function doingHook(hookName) {
			const hooksStore = hooks[storeKey];
			if ("undefined" === typeof hookName) return "undefined" !== typeof hooksStore.__current[0];
			return hooksStore.__current[0] ? hookName === hooksStore.__current[0].name : false;
		};
	}
	// node_modules/@wordpress/hooks/build-module/createDidHook.js
	/**
	* Internal dependencies
	*/
	/**
	* @callback DidHook
	*
	* Returns the number of times an action has been fired.
	*
	* @param {string} hookName The hook name to check.
	*
	* @return {number | undefined} The number of times the hook has run.
	*/
	/**
	* Returns a function which, when invoked, will return the number of times a
	* hook has been called.
	*
	* @param {import('.').Hooks}    hooks    Hooks instance.
	* @param {import('.').StoreKey} storeKey
	*
	* @return {DidHook} Function that returns a hook's call count.
	*/
	function createDidHook(hooks, storeKey) {
		return function didHook(hookName) {
			const hooksStore = hooks[storeKey];
			if (!validateHookName(hookName)) return;
			return hooksStore[hookName] && hooksStore[hookName].runs ? hooksStore[hookName].runs : 0;
		};
	}
	// node_modules/@wordpress/hooks/build-module/createHooks.js
	/**
	* Internal dependencies
	*/
	/**
	* Internal class for constructing hooks. Use `createHooks()` function
	*
	* Note, it is necessary to expose this class to make its type public.
	*
	* @private
	*/
	var _Hooks = class {
		constructor() {
			/** @type {import('.').Store} actions */
			this.actions = Object.create(null);
			this.actions.__current = [];
			/** @type {import('.').Store} filters */
			this.filters = Object.create(null);
			this.filters.__current = [];
			this.addAction = createAddHook(this, "actions");
			this.addFilter = createAddHook(this, "filters");
			this.removeAction = createRemoveHook(this, "actions");
			this.removeFilter = createRemoveHook(this, "filters");
			this.hasAction = createHasHook(this, "actions");
			this.hasFilter = createHasHook(this, "filters");
			this.removeAllActions = createRemoveHook(this, "actions", true);
			this.removeAllFilters = createRemoveHook(this, "filters", true);
			this.doAction = createRunHook(this, "actions");
			this.applyFilters = createRunHook(this, "filters", true);
			this.currentAction = createCurrentHook(this, "actions");
			this.currentFilter = createCurrentHook(this, "filters");
			this.doingAction = createDoingHook(this, "actions");
			this.doingFilter = createDoingHook(this, "filters");
			this.didAction = createDidHook(this, "actions");
			this.didFilter = createDidHook(this, "filters");
		}
	};
	/** @typedef {_Hooks} Hooks */
	/**
	* Returns an instance of the hooks object.
	*
	* @return {Hooks} A Hooks instance.
	*/
	function createHooks() {
		return new _Hooks();
	}
	var { addAction, addFilter, removeAction, removeFilter, hasAction, hasFilter, removeAllActions, removeAllFilters, doAction, applyFilters, currentAction, currentFilter, doingAction, doingFilter, didAction, didFilter, actions, filters } = createHooks();
	// src/public-js/modules-core/seasonDropdown.js
	var initSeasonDropdown = () => {
		const elsSelector = document.querySelectorAll(".anwp-season-dropdown");
		if (!elsSelector.length) return;
		elsSelector.forEach((el) => {
			el.addEventListener("change", () => {
				window.location = el.options[el.selectedIndex].dataset.href;
			});
		});
	};
	var bottom = "bottom";
	var right = "right";
	var left = "left";
	var auto = "auto";
	var basePlacements = [
		"top",
		bottom,
		right,
		left
	];
	var start = "start";
	var clippingParents = "clippingParents";
	var viewport = "viewport";
	var popper = "popper";
	var reference = "reference";
	var variationPlacements = /*#__PURE__*/ basePlacements.reduce(function(acc, placement) {
		return acc.concat([placement + "-" + start, placement + "-end"]);
	}, []);
	var placements = /*#__PURE__*/ [].concat(basePlacements, [auto]).reduce(function(acc, placement) {
		return acc.concat([
			placement,
			placement + "-" + start,
			placement + "-end"
		]);
	}, []);
	var modifierPhases = [
		"beforeRead",
		"read",
		"afterRead",
		"beforeMain",
		"main",
		"afterMain",
		"beforeWrite",
		"write",
		"afterWrite"
	];
	// node_modules/@popperjs/core/lib/dom-utils/getNodeName.js
	function getNodeName(element) {
		return element ? (element.nodeName || "").toLowerCase() : null;
	}
	// node_modules/@popperjs/core/lib/dom-utils/getWindow.js
	function getWindow(node) {
		if (node == null) return window;
		if (node.toString() !== "[object Window]") {
			var ownerDocument = node.ownerDocument;
			return ownerDocument ? ownerDocument.defaultView || window : window;
		}
		return node;
	}
	// node_modules/@popperjs/core/lib/dom-utils/instanceOf.js
	function isElement$1(node) {
		return node instanceof getWindow(node).Element || node instanceof Element;
	}
	function isHTMLElement(node) {
		return node instanceof getWindow(node).HTMLElement || node instanceof HTMLElement;
	}
	function isShadowRoot(node) {
		if (typeof ShadowRoot === "undefined") return false;
		return node instanceof getWindow(node).ShadowRoot || node instanceof ShadowRoot;
	}
	// node_modules/@popperjs/core/lib/modifiers/applyStyles.js
	function applyStyles(_ref) {
		var state = _ref.state;
		Object.keys(state.elements).forEach(function(name) {
			var style = state.styles[name] || {};
			var attributes = state.attributes[name] || {};
			var element = state.elements[name];
			if (!isHTMLElement(element) || !getNodeName(element)) return;
			Object.assign(element.style, style);
			Object.keys(attributes).forEach(function(name) {
				var value = attributes[name];
				if (value === false) element.removeAttribute(name);
				else element.setAttribute(name, value === true ? "" : value);
			});
		});
	}
	function effect$2(_ref2) {
		var state = _ref2.state;
		var initialStyles = {
			popper: {
				position: state.options.strategy,
				left: "0",
				top: "0",
				margin: "0"
			},
			arrow: { position: "absolute" },
			reference: {}
		};
		Object.assign(state.elements.popper.style, initialStyles.popper);
		state.styles = initialStyles;
		if (state.elements.arrow) Object.assign(state.elements.arrow.style, initialStyles.arrow);
		return function() {
			Object.keys(state.elements).forEach(function(name) {
				var element = state.elements[name];
				var attributes = state.attributes[name] || {};
				var style = Object.keys(state.styles.hasOwnProperty(name) ? state.styles[name] : initialStyles[name]).reduce(function(style, property) {
					style[property] = "";
					return style;
				}, {});
				if (!isHTMLElement(element) || !getNodeName(element)) return;
				Object.assign(element.style, style);
				Object.keys(attributes).forEach(function(attribute) {
					element.removeAttribute(attribute);
				});
			});
		};
	}
	var applyStyles_default = {
		name: "applyStyles",
		enabled: true,
		phase: "write",
		fn: applyStyles,
		effect: effect$2,
		requires: ["computeStyles"]
	};
	// node_modules/@popperjs/core/lib/utils/getBasePlacement.js
	function getBasePlacement$1(placement) {
		return placement.split("-")[0];
	}
	// node_modules/@popperjs/core/lib/utils/math.js
	var max = Math.max;
	var min = Math.min;
	var round = Math.round;
	// node_modules/@popperjs/core/lib/utils/userAgent.js
	function getUAString() {
		var uaData = navigator.userAgentData;
		if (uaData != null && uaData.brands && Array.isArray(uaData.brands)) return uaData.brands.map(function(item) {
			return item.brand + "/" + item.version;
		}).join(" ");
		return navigator.userAgent;
	}
	// node_modules/@popperjs/core/lib/dom-utils/isLayoutViewport.js
	function isLayoutViewport() {
		return !/^((?!chrome|android).)*safari/i.test(getUAString());
	}
	// node_modules/@popperjs/core/lib/dom-utils/getBoundingClientRect.js
	function getBoundingClientRect(element, includeScale, isFixedStrategy) {
		if (includeScale === void 0) includeScale = false;
		if (isFixedStrategy === void 0) isFixedStrategy = false;
		var clientRect = element.getBoundingClientRect();
		var scaleX = 1;
		var scaleY = 1;
		if (includeScale && isHTMLElement(element)) {
			scaleX = element.offsetWidth > 0 ? round(clientRect.width) / element.offsetWidth || 1 : 1;
			scaleY = element.offsetHeight > 0 ? round(clientRect.height) / element.offsetHeight || 1 : 1;
		}
		var visualViewport = (isElement$1(element) ? getWindow(element) : window).visualViewport;
		var addVisualOffsets = !isLayoutViewport() && isFixedStrategy;
		var x = (clientRect.left + (addVisualOffsets && visualViewport ? visualViewport.offsetLeft : 0)) / scaleX;
		var y = (clientRect.top + (addVisualOffsets && visualViewport ? visualViewport.offsetTop : 0)) / scaleY;
		var width = clientRect.width / scaleX;
		var height = clientRect.height / scaleY;
		return {
			width,
			height,
			top: y,
			right: x + width,
			bottom: y + height,
			left: x,
			x,
			y
		};
	}
	// node_modules/@popperjs/core/lib/dom-utils/getLayoutRect.js
	function getLayoutRect(element) {
		var clientRect = getBoundingClientRect(element);
		var width = element.offsetWidth;
		var height = element.offsetHeight;
		if (Math.abs(clientRect.width - width) <= 1) width = clientRect.width;
		if (Math.abs(clientRect.height - height) <= 1) height = clientRect.height;
		return {
			x: element.offsetLeft,
			y: element.offsetTop,
			width,
			height
		};
	}
	// node_modules/@popperjs/core/lib/dom-utils/contains.js
	function contains(parent, child) {
		var rootNode = child.getRootNode && child.getRootNode();
		if (parent.contains(child)) return true;
		else if (rootNode && isShadowRoot(rootNode)) {
			var next = child;
			do {
				if (next && parent.isSameNode(next)) return true;
				next = next.parentNode || next.host;
			} while (next);
		}
		return false;
	}
	// node_modules/@popperjs/core/lib/dom-utils/getComputedStyle.js
	function getComputedStyle$1(element) {
		return getWindow(element).getComputedStyle(element);
	}
	// node_modules/@popperjs/core/lib/dom-utils/isTableElement.js
	function isTableElement(element) {
		return [
			"table",
			"td",
			"th"
		].indexOf(getNodeName(element)) >= 0;
	}
	// node_modules/@popperjs/core/lib/dom-utils/getDocumentElement.js
	function getDocumentElement(element) {
		return ((isElement$1(element) ? element.ownerDocument : element.document) || window.document).documentElement;
	}
	// node_modules/@popperjs/core/lib/dom-utils/getParentNode.js
	function getParentNode(element) {
		if (getNodeName(element) === "html") return element;
		return element.assignedSlot || element.parentNode || (isShadowRoot(element) ? element.host : null) || getDocumentElement(element);
	}
	// node_modules/@popperjs/core/lib/dom-utils/getOffsetParent.js
	function getTrueOffsetParent(element) {
		if (!isHTMLElement(element) || getComputedStyle$1(element).position === "fixed") return null;
		return element.offsetParent;
	}
	function getContainingBlock(element) {
		var isFirefox = /firefox/i.test(getUAString());
		if (/Trident/i.test(getUAString()) && isHTMLElement(element)) {
			if (getComputedStyle$1(element).position === "fixed") return null;
		}
		var currentNode = getParentNode(element);
		if (isShadowRoot(currentNode)) currentNode = currentNode.host;
		while (isHTMLElement(currentNode) && ["html", "body"].indexOf(getNodeName(currentNode)) < 0) {
			var css = getComputedStyle$1(currentNode);
			if (css.transform !== "none" || css.perspective !== "none" || css.contain === "paint" || ["transform", "perspective"].indexOf(css.willChange) !== -1 || isFirefox && css.willChange === "filter" || isFirefox && css.filter && css.filter !== "none") return currentNode;
			else currentNode = currentNode.parentNode;
		}
		return null;
	}
	function getOffsetParent(element) {
		var window = getWindow(element);
		var offsetParent = getTrueOffsetParent(element);
		while (offsetParent && isTableElement(offsetParent) && getComputedStyle$1(offsetParent).position === "static") offsetParent = getTrueOffsetParent(offsetParent);
		if (offsetParent && (getNodeName(offsetParent) === "html" || getNodeName(offsetParent) === "body" && getComputedStyle$1(offsetParent).position === "static")) return window;
		return offsetParent || getContainingBlock(element) || window;
	}
	// node_modules/@popperjs/core/lib/utils/getMainAxisFromPlacement.js
	function getMainAxisFromPlacement(placement) {
		return ["top", "bottom"].indexOf(placement) >= 0 ? "x" : "y";
	}
	// node_modules/@popperjs/core/lib/utils/within.js
	function within(min$2, value, max$2) {
		return max(min$2, min(value, max$2));
	}
	function withinMaxClamp(min, value, max) {
		var v = within(min, value, max);
		return v > max ? max : v;
	}
	// node_modules/@popperjs/core/lib/utils/getFreshSideObject.js
	function getFreshSideObject() {
		return {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0
		};
	}
	// node_modules/@popperjs/core/lib/utils/mergePaddingObject.js
	function mergePaddingObject(paddingObject) {
		return Object.assign({}, getFreshSideObject(), paddingObject);
	}
	// node_modules/@popperjs/core/lib/utils/expandToHashMap.js
	function expandToHashMap(value, keys) {
		return keys.reduce(function(hashMap, key) {
			hashMap[key] = value;
			return hashMap;
		}, {});
	}
	// node_modules/@popperjs/core/lib/modifiers/arrow.js
	var toPaddingObject = function toPaddingObject(padding, state) {
		padding = typeof padding === "function" ? padding(Object.assign({}, state.rects, { placement: state.placement })) : padding;
		return mergePaddingObject(typeof padding !== "number" ? padding : expandToHashMap(padding, basePlacements));
	};
	function arrow(_ref) {
		var _state$modifiersData$;
		var state = _ref.state, name = _ref.name, options = _ref.options;
		var arrowElement = state.elements.arrow;
		var popperOffsets = state.modifiersData.popperOffsets;
		var basePlacement = getBasePlacement$1(state.placement);
		var axis = getMainAxisFromPlacement(basePlacement);
		var len = ["left", "right"].indexOf(basePlacement) >= 0 ? "height" : "width";
		if (!arrowElement || !popperOffsets) return;
		var paddingObject = toPaddingObject(options.padding, state);
		var arrowRect = getLayoutRect(arrowElement);
		var minProp = axis === "y" ? "top" : left;
		var maxProp = axis === "y" ? bottom : right;
		var endDiff = state.rects.reference[len] + state.rects.reference[axis] - popperOffsets[axis] - state.rects.popper[len];
		var startDiff = popperOffsets[axis] - state.rects.reference[axis];
		var arrowOffsetParent = getOffsetParent(arrowElement);
		var clientSize = arrowOffsetParent ? axis === "y" ? arrowOffsetParent.clientHeight || 0 : arrowOffsetParent.clientWidth || 0 : 0;
		var centerToReference = endDiff / 2 - startDiff / 2;
		var min = paddingObject[minProp];
		var max = clientSize - arrowRect[len] - paddingObject[maxProp];
		var center = clientSize / 2 - arrowRect[len] / 2 + centerToReference;
		var offset = within(min, center, max);
		var axisProp = axis;
		state.modifiersData[name] = (_state$modifiersData$ = {}, _state$modifiersData$[axisProp] = offset, _state$modifiersData$.centerOffset = offset - center, _state$modifiersData$);
	}
	function effect$1(_ref2) {
		var state = _ref2.state;
		var _options$element = _ref2.options.element, arrowElement = _options$element === void 0 ? "[data-popper-arrow]" : _options$element;
		if (arrowElement == null) return;
		if (typeof arrowElement === "string") {
			arrowElement = state.elements.popper.querySelector(arrowElement);
			if (!arrowElement) return;
		}
		if (!contains(state.elements.popper, arrowElement)) return;
		state.elements.arrow = arrowElement;
	}
	var arrow_default = {
		name: "arrow",
		enabled: true,
		phase: "main",
		fn: arrow,
		effect: effect$1,
		requires: ["popperOffsets"],
		requiresIfExists: ["preventOverflow"]
	};
	// node_modules/@popperjs/core/lib/utils/getVariation.js
	function getVariation(placement) {
		return placement.split("-")[1];
	}
	// node_modules/@popperjs/core/lib/modifiers/computeStyles.js
	var unsetSides = {
		top: "auto",
		right: "auto",
		bottom: "auto",
		left: "auto"
	};
	function roundOffsetsByDPR(_ref, win) {
		var x = _ref.x, y = _ref.y;
		var dpr = win.devicePixelRatio || 1;
		return {
			x: round(x * dpr) / dpr || 0,
			y: round(y * dpr) / dpr || 0
		};
	}
	function mapToStyles(_ref2) {
		var _Object$assign2;
		var popper = _ref2.popper, popperRect = _ref2.popperRect, placement = _ref2.placement, variation = _ref2.variation, offsets = _ref2.offsets, position = _ref2.position, gpuAcceleration = _ref2.gpuAcceleration, adaptive = _ref2.adaptive, roundOffsets = _ref2.roundOffsets, isFixed = _ref2.isFixed;
		var _offsets$x = offsets.x, x = _offsets$x === void 0 ? 0 : _offsets$x, _offsets$y = offsets.y, y = _offsets$y === void 0 ? 0 : _offsets$y;
		var _ref3 = typeof roundOffsets === "function" ? roundOffsets({
			x,
			y
		}) : {
			x,
			y
		};
		x = _ref3.x;
		y = _ref3.y;
		var hasX = offsets.hasOwnProperty("x");
		var hasY = offsets.hasOwnProperty("y");
		var sideX = left;
		var sideY = "top";
		var win = window;
		if (adaptive) {
			var offsetParent = getOffsetParent(popper);
			var heightProp = "clientHeight";
			var widthProp = "clientWidth";
			if (offsetParent === getWindow(popper)) {
				offsetParent = getDocumentElement(popper);
				if (getComputedStyle$1(offsetParent).position !== "static" && position === "absolute") {
					heightProp = "scrollHeight";
					widthProp = "scrollWidth";
				}
			}
			offsetParent = offsetParent;
			if (placement === "top" || (placement === "left" || placement === "right") && variation === "end") {
				sideY = bottom;
				var offsetY = isFixed && offsetParent === win && win.visualViewport ? win.visualViewport.height : offsetParent[heightProp];
				y -= offsetY - popperRect.height;
				y *= gpuAcceleration ? 1 : -1;
			}
			if (placement === "left" || (placement === "top" || placement === "bottom") && variation === "end") {
				sideX = right;
				var offsetX = isFixed && offsetParent === win && win.visualViewport ? win.visualViewport.width : offsetParent[widthProp];
				x -= offsetX - popperRect.width;
				x *= gpuAcceleration ? 1 : -1;
			}
		}
		var commonStyles = Object.assign({ position }, adaptive && unsetSides);
		var _ref4 = roundOffsets === true ? roundOffsetsByDPR({
			x,
			y
		}, getWindow(popper)) : {
			x,
			y
		};
		x = _ref4.x;
		y = _ref4.y;
		if (gpuAcceleration) {
			var _Object$assign;
			return Object.assign({}, commonStyles, (_Object$assign = {}, _Object$assign[sideY] = hasY ? "0" : "", _Object$assign[sideX] = hasX ? "0" : "", _Object$assign.transform = (win.devicePixelRatio || 1) <= 1 ? "translate(" + x + "px, " + y + "px)" : "translate3d(" + x + "px, " + y + "px, 0)", _Object$assign));
		}
		return Object.assign({}, commonStyles, (_Object$assign2 = {}, _Object$assign2[sideY] = hasY ? y + "px" : "", _Object$assign2[sideX] = hasX ? x + "px" : "", _Object$assign2.transform = "", _Object$assign2));
	}
	function computeStyles(_ref5) {
		var state = _ref5.state, options = _ref5.options;
		var _options$gpuAccelerat = options.gpuAcceleration, gpuAcceleration = _options$gpuAccelerat === void 0 ? true : _options$gpuAccelerat, _options$adaptive = options.adaptive, adaptive = _options$adaptive === void 0 ? true : _options$adaptive, _options$roundOffsets = options.roundOffsets, roundOffsets = _options$roundOffsets === void 0 ? true : _options$roundOffsets;
		var commonStyles = {
			placement: getBasePlacement$1(state.placement),
			variation: getVariation(state.placement),
			popper: state.elements.popper,
			popperRect: state.rects.popper,
			gpuAcceleration,
			isFixed: state.options.strategy === "fixed"
		};
		if (state.modifiersData.popperOffsets != null) state.styles.popper = Object.assign({}, state.styles.popper, mapToStyles(Object.assign({}, commonStyles, {
			offsets: state.modifiersData.popperOffsets,
			position: state.options.strategy,
			adaptive,
			roundOffsets
		})));
		if (state.modifiersData.arrow != null) state.styles.arrow = Object.assign({}, state.styles.arrow, mapToStyles(Object.assign({}, commonStyles, {
			offsets: state.modifiersData.arrow,
			position: "absolute",
			adaptive: false,
			roundOffsets
		})));
		state.attributes.popper = Object.assign({}, state.attributes.popper, { "data-popper-placement": state.placement });
	}
	var computeStyles_default = {
		name: "computeStyles",
		enabled: true,
		phase: "beforeWrite",
		fn: computeStyles,
		data: {}
	};
	// node_modules/@popperjs/core/lib/modifiers/eventListeners.js
	var passive = { passive: true };
	function effect(_ref) {
		var state = _ref.state, instance = _ref.instance, options = _ref.options;
		var _options$scroll = options.scroll, scroll = _options$scroll === void 0 ? true : _options$scroll, _options$resize = options.resize, resize = _options$resize === void 0 ? true : _options$resize;
		var window = getWindow(state.elements.popper);
		var scrollParents = [].concat(state.scrollParents.reference, state.scrollParents.popper);
		if (scroll) scrollParents.forEach(function(scrollParent) {
			scrollParent.addEventListener("scroll", instance.update, passive);
		});
		if (resize) window.addEventListener("resize", instance.update, passive);
		return function() {
			if (scroll) scrollParents.forEach(function(scrollParent) {
				scrollParent.removeEventListener("scroll", instance.update, passive);
			});
			if (resize) window.removeEventListener("resize", instance.update, passive);
		};
	}
	var eventListeners_default = {
		name: "eventListeners",
		enabled: true,
		phase: "write",
		fn: function fn() {},
		effect,
		data: {}
	};
	// node_modules/@popperjs/core/lib/utils/getOppositePlacement.js
	var hash$1 = {
		left: "right",
		right: "left",
		bottom: "top",
		top: "bottom"
	};
	function getOppositePlacement(placement) {
		return placement.replace(/left|right|bottom|top/g, function(matched) {
			return hash$1[matched];
		});
	}
	// node_modules/@popperjs/core/lib/utils/getOppositeVariationPlacement.js
	var hash = {
		start: "end",
		end: "start"
	};
	function getOppositeVariationPlacement(placement) {
		return placement.replace(/start|end/g, function(matched) {
			return hash[matched];
		});
	}
	// node_modules/@popperjs/core/lib/dom-utils/getWindowScroll.js
	function getWindowScroll(node) {
		var win = getWindow(node);
		return {
			scrollLeft: win.pageXOffset,
			scrollTop: win.pageYOffset
		};
	}
	// node_modules/@popperjs/core/lib/dom-utils/getWindowScrollBarX.js
	function getWindowScrollBarX(element) {
		return getBoundingClientRect(getDocumentElement(element)).left + getWindowScroll(element).scrollLeft;
	}
	// node_modules/@popperjs/core/lib/dom-utils/getViewportRect.js
	function getViewportRect(element, strategy) {
		var win = getWindow(element);
		var html = getDocumentElement(element);
		var visualViewport = win.visualViewport;
		var width = html.clientWidth;
		var height = html.clientHeight;
		var x = 0;
		var y = 0;
		if (visualViewport) {
			width = visualViewport.width;
			height = visualViewport.height;
			var layoutViewport = isLayoutViewport();
			if (layoutViewport || !layoutViewport && strategy === "fixed") {
				x = visualViewport.offsetLeft;
				y = visualViewport.offsetTop;
			}
		}
		return {
			width,
			height,
			x: x + getWindowScrollBarX(element),
			y
		};
	}
	// node_modules/@popperjs/core/lib/dom-utils/getDocumentRect.js
	function getDocumentRect(element) {
		var _element$ownerDocumen;
		var html = getDocumentElement(element);
		var winScroll = getWindowScroll(element);
		var body = (_element$ownerDocumen = element.ownerDocument) == null ? void 0 : _element$ownerDocumen.body;
		var width = max(html.scrollWidth, html.clientWidth, body ? body.scrollWidth : 0, body ? body.clientWidth : 0);
		var height = max(html.scrollHeight, html.clientHeight, body ? body.scrollHeight : 0, body ? body.clientHeight : 0);
		var x = -winScroll.scrollLeft + getWindowScrollBarX(element);
		var y = -winScroll.scrollTop;
		if (getComputedStyle$1(body || html).direction === "rtl") x += max(html.clientWidth, body ? body.clientWidth : 0) - width;
		return {
			width,
			height,
			x,
			y
		};
	}
	// node_modules/@popperjs/core/lib/dom-utils/isScrollParent.js
	function isScrollParent(element) {
		var _getComputedStyle = getComputedStyle$1(element), overflow = _getComputedStyle.overflow, overflowX = _getComputedStyle.overflowX, overflowY = _getComputedStyle.overflowY;
		return /auto|scroll|overlay|hidden/.test(overflow + overflowY + overflowX);
	}
	// node_modules/@popperjs/core/lib/dom-utils/getScrollParent.js
	function getScrollParent(node) {
		if ([
			"html",
			"body",
			"#document"
		].indexOf(getNodeName(node)) >= 0) return node.ownerDocument.body;
		if (isHTMLElement(node) && isScrollParent(node)) return node;
		return getScrollParent(getParentNode(node));
	}
	// node_modules/@popperjs/core/lib/dom-utils/listScrollParents.js
	function listScrollParents(element, list) {
		var _element$ownerDocumen;
		if (list === void 0) list = [];
		var scrollParent = getScrollParent(element);
		var isBody = scrollParent === ((_element$ownerDocumen = element.ownerDocument) == null ? void 0 : _element$ownerDocumen.body);
		var win = getWindow(scrollParent);
		var target = isBody ? [win].concat(win.visualViewport || [], isScrollParent(scrollParent) ? scrollParent : []) : scrollParent;
		var updatedList = list.concat(target);
		return isBody ? updatedList : updatedList.concat(listScrollParents(getParentNode(target)));
	}
	// node_modules/@popperjs/core/lib/utils/rectToClientRect.js
	function rectToClientRect(rect) {
		return Object.assign({}, rect, {
			left: rect.x,
			top: rect.y,
			right: rect.x + rect.width,
			bottom: rect.y + rect.height
		});
	}
	// node_modules/@popperjs/core/lib/dom-utils/getClippingRect.js
	function getInnerBoundingClientRect(element, strategy) {
		var rect = getBoundingClientRect(element, false, strategy === "fixed");
		rect.top = rect.top + element.clientTop;
		rect.left = rect.left + element.clientLeft;
		rect.bottom = rect.top + element.clientHeight;
		rect.right = rect.left + element.clientWidth;
		rect.width = element.clientWidth;
		rect.height = element.clientHeight;
		rect.x = rect.left;
		rect.y = rect.top;
		return rect;
	}
	function getClientRectFromMixedType(element, clippingParent, strategy) {
		return clippingParent === "viewport" ? rectToClientRect(getViewportRect(element, strategy)) : isElement$1(clippingParent) ? getInnerBoundingClientRect(clippingParent, strategy) : rectToClientRect(getDocumentRect(getDocumentElement(element)));
	}
	function getClippingParents(element) {
		var clippingParents = listScrollParents(getParentNode(element));
		var clipperElement = ["absolute", "fixed"].indexOf(getComputedStyle$1(element).position) >= 0 && isHTMLElement(element) ? getOffsetParent(element) : element;
		if (!isElement$1(clipperElement)) return [];
		return clippingParents.filter(function(clippingParent) {
			return isElement$1(clippingParent) && contains(clippingParent, clipperElement) && getNodeName(clippingParent) !== "body";
		});
	}
	function getClippingRect(element, boundary, rootBoundary, strategy) {
		var mainClippingParents = boundary === "clippingParents" ? getClippingParents(element) : [].concat(boundary);
		var clippingParents = [].concat(mainClippingParents, [rootBoundary]);
		var firstClippingParent = clippingParents[0];
		var clippingRect = clippingParents.reduce(function(accRect, clippingParent) {
			var rect = getClientRectFromMixedType(element, clippingParent, strategy);
			accRect.top = max(rect.top, accRect.top);
			accRect.right = min(rect.right, accRect.right);
			accRect.bottom = min(rect.bottom, accRect.bottom);
			accRect.left = max(rect.left, accRect.left);
			return accRect;
		}, getClientRectFromMixedType(element, firstClippingParent, strategy));
		clippingRect.width = clippingRect.right - clippingRect.left;
		clippingRect.height = clippingRect.bottom - clippingRect.top;
		clippingRect.x = clippingRect.left;
		clippingRect.y = clippingRect.top;
		return clippingRect;
	}
	// node_modules/@popperjs/core/lib/utils/computeOffsets.js
	function computeOffsets(_ref) {
		var reference = _ref.reference, element = _ref.element, placement = _ref.placement;
		var basePlacement = placement ? getBasePlacement$1(placement) : null;
		var variation = placement ? getVariation(placement) : null;
		var commonX = reference.x + reference.width / 2 - element.width / 2;
		var commonY = reference.y + reference.height / 2 - element.height / 2;
		var offsets;
		switch (basePlacement) {
			case "top":
				offsets = {
					x: commonX,
					y: reference.y - element.height
				};
				break;
			case bottom:
				offsets = {
					x: commonX,
					y: reference.y + reference.height
				};
				break;
			case right:
				offsets = {
					x: reference.x + reference.width,
					y: commonY
				};
				break;
			case left:
				offsets = {
					x: reference.x - element.width,
					y: commonY
				};
				break;
			default: offsets = {
				x: reference.x,
				y: reference.y
			};
		}
		var mainAxis = basePlacement ? getMainAxisFromPlacement(basePlacement) : null;
		if (mainAxis != null) {
			var len = mainAxis === "y" ? "height" : "width";
			switch (variation) {
				case start:
					offsets[mainAxis] = offsets[mainAxis] - (reference[len] / 2 - element[len] / 2);
					break;
				case "end": offsets[mainAxis] = offsets[mainAxis] + (reference[len] / 2 - element[len] / 2);
			}
		}
		return offsets;
	}
	// node_modules/@popperjs/core/lib/utils/detectOverflow.js
	function detectOverflow(state, options) {
		if (options === void 0) options = {};
		var _options = options, _options$placement = _options.placement, placement = _options$placement === void 0 ? state.placement : _options$placement, _options$strategy = _options.strategy, strategy = _options$strategy === void 0 ? state.strategy : _options$strategy, _options$boundary = _options.boundary, boundary = _options$boundary === void 0 ? clippingParents : _options$boundary, _options$rootBoundary = _options.rootBoundary, rootBoundary = _options$rootBoundary === void 0 ? viewport : _options$rootBoundary, _options$elementConte = _options.elementContext, elementContext = _options$elementConte === void 0 ? popper : _options$elementConte, _options$altBoundary = _options.altBoundary, altBoundary = _options$altBoundary === void 0 ? false : _options$altBoundary, _options$padding = _options.padding, padding = _options$padding === void 0 ? 0 : _options$padding;
		var paddingObject = mergePaddingObject(typeof padding !== "number" ? padding : expandToHashMap(padding, basePlacements));
		var altContext = elementContext === "popper" ? reference : popper;
		var popperRect = state.rects.popper;
		var element = state.elements[altBoundary ? altContext : elementContext];
		var clippingClientRect = getClippingRect(isElement$1(element) ? element : element.contextElement || getDocumentElement(state.elements.popper), boundary, rootBoundary, strategy);
		var referenceClientRect = getBoundingClientRect(state.elements.reference);
		var popperOffsets = computeOffsets({
			reference: referenceClientRect,
			element: popperRect,
			strategy: "absolute",
			placement
		});
		var popperClientRect = rectToClientRect(Object.assign({}, popperRect, popperOffsets));
		var elementClientRect = elementContext === "popper" ? popperClientRect : referenceClientRect;
		var overflowOffsets = {
			top: clippingClientRect.top - elementClientRect.top + paddingObject.top,
			bottom: elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom,
			left: clippingClientRect.left - elementClientRect.left + paddingObject.left,
			right: elementClientRect.right - clippingClientRect.right + paddingObject.right
		};
		var offsetData = state.modifiersData.offset;
		if (elementContext === "popper" && offsetData) {
			var offset = offsetData[placement];
			Object.keys(overflowOffsets).forEach(function(key) {
				var multiply = ["right", "bottom"].indexOf(key) >= 0 ? 1 : -1;
				var axis = ["top", "bottom"].indexOf(key) >= 0 ? "y" : "x";
				overflowOffsets[key] += offset[axis] * multiply;
			});
		}
		return overflowOffsets;
	}
	// node_modules/@popperjs/core/lib/utils/computeAutoPlacement.js
	function computeAutoPlacement(state, options) {
		if (options === void 0) options = {};
		var _options = options, placement = _options.placement, boundary = _options.boundary, rootBoundary = _options.rootBoundary, padding = _options.padding, flipVariations = _options.flipVariations, _options$allowedAutoP = _options.allowedAutoPlacements, allowedAutoPlacements = _options$allowedAutoP === void 0 ? placements : _options$allowedAutoP;
		var variation = getVariation(placement);
		var placements$1 = variation ? flipVariations ? variationPlacements : variationPlacements.filter(function(placement) {
			return getVariation(placement) === variation;
		}) : basePlacements;
		var allowedPlacements = placements$1.filter(function(placement) {
			return allowedAutoPlacements.indexOf(placement) >= 0;
		});
		if (allowedPlacements.length === 0) allowedPlacements = placements$1;
		var overflows = allowedPlacements.reduce(function(acc, placement) {
			acc[placement] = detectOverflow(state, {
				placement,
				boundary,
				rootBoundary,
				padding
			})[getBasePlacement$1(placement)];
			return acc;
		}, {});
		return Object.keys(overflows).sort(function(a, b) {
			return overflows[a] - overflows[b];
		});
	}
	// node_modules/@popperjs/core/lib/modifiers/flip.js
	function getExpandedFallbackPlacements(placement) {
		if (getBasePlacement$1(placement) === "auto") return [];
		var oppositePlacement = getOppositePlacement(placement);
		return [
			getOppositeVariationPlacement(placement),
			oppositePlacement,
			getOppositeVariationPlacement(oppositePlacement)
		];
	}
	function flip(_ref) {
		var state = _ref.state, options = _ref.options, name = _ref.name;
		if (state.modifiersData[name]._skip) return;
		var _options$mainAxis = options.mainAxis, checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis, _options$altAxis = options.altAxis, checkAltAxis = _options$altAxis === void 0 ? true : _options$altAxis, specifiedFallbackPlacements = options.fallbackPlacements, padding = options.padding, boundary = options.boundary, rootBoundary = options.rootBoundary, altBoundary = options.altBoundary, _options$flipVariatio = options.flipVariations, flipVariations = _options$flipVariatio === void 0 ? true : _options$flipVariatio, allowedAutoPlacements = options.allowedAutoPlacements;
		var preferredPlacement = state.options.placement;
		var isBasePlacement = getBasePlacement$1(preferredPlacement) === preferredPlacement;
		var fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipVariations ? [getOppositePlacement(preferredPlacement)] : getExpandedFallbackPlacements(preferredPlacement));
		var placements = [preferredPlacement].concat(fallbackPlacements).reduce(function(acc, placement) {
			return acc.concat(getBasePlacement$1(placement) === "auto" ? computeAutoPlacement(state, {
				placement,
				boundary,
				rootBoundary,
				padding,
				flipVariations,
				allowedAutoPlacements
			}) : placement);
		}, []);
		var referenceRect = state.rects.reference;
		var popperRect = state.rects.popper;
		var checksMap = /* @__PURE__ */ new Map();
		var makeFallbackChecks = true;
		var firstFittingPlacement = placements[0];
		for (var i = 0; i < placements.length; i++) {
			var placement = placements[i];
			var _basePlacement = getBasePlacement$1(placement);
			var isStartVariation = getVariation(placement) === start;
			var isVertical = ["top", bottom].indexOf(_basePlacement) >= 0;
			var len = isVertical ? "width" : "height";
			var overflow = detectOverflow(state, {
				placement,
				boundary,
				rootBoundary,
				altBoundary,
				padding
			});
			var mainVariationSide = isVertical ? isStartVariation ? right : left : isStartVariation ? bottom : "top";
			if (referenceRect[len] > popperRect[len]) mainVariationSide = getOppositePlacement(mainVariationSide);
			var altVariationSide = getOppositePlacement(mainVariationSide);
			var checks = [];
			if (checkMainAxis) checks.push(overflow[_basePlacement] <= 0);
			if (checkAltAxis) checks.push(overflow[mainVariationSide] <= 0, overflow[altVariationSide] <= 0);
			if (checks.every(function(check) {
				return check;
			})) {
				firstFittingPlacement = placement;
				makeFallbackChecks = false;
				break;
			}
			checksMap.set(placement, checks);
		}
		if (makeFallbackChecks) {
			var numberOfChecks = flipVariations ? 3 : 1;
			var _loop = function _loop(_i) {
				var fittingPlacement = placements.find(function(placement) {
					var checks = checksMap.get(placement);
					if (checks) return checks.slice(0, _i).every(function(check) {
						return check;
					});
				});
				if (fittingPlacement) {
					firstFittingPlacement = fittingPlacement;
					return "break";
				}
			};
			for (var _i = numberOfChecks; _i > 0; _i--) if (_loop(_i) === "break") break;
		}
		if (state.placement !== firstFittingPlacement) {
			state.modifiersData[name]._skip = true;
			state.placement = firstFittingPlacement;
			state.reset = true;
		}
	}
	var flip_default = {
		name: "flip",
		enabled: true,
		phase: "main",
		fn: flip,
		requiresIfExists: ["offset"],
		data: { _skip: false }
	};
	// node_modules/@popperjs/core/lib/modifiers/hide.js
	function getSideOffsets(overflow, rect, preventedOffsets) {
		if (preventedOffsets === void 0) preventedOffsets = {
			x: 0,
			y: 0
		};
		return {
			top: overflow.top - rect.height - preventedOffsets.y,
			right: overflow.right - rect.width + preventedOffsets.x,
			bottom: overflow.bottom - rect.height + preventedOffsets.y,
			left: overflow.left - rect.width - preventedOffsets.x
		};
	}
	function isAnySideFullyClipped(overflow) {
		return [
			"top",
			right,
			bottom,
			left
		].some(function(side) {
			return overflow[side] >= 0;
		});
	}
	function hide(_ref) {
		var state = _ref.state, name = _ref.name;
		var referenceRect = state.rects.reference;
		var popperRect = state.rects.popper;
		var preventedOffsets = state.modifiersData.preventOverflow;
		var referenceOverflow = detectOverflow(state, { elementContext: "reference" });
		var popperAltOverflow = detectOverflow(state, { altBoundary: true });
		var referenceClippingOffsets = getSideOffsets(referenceOverflow, referenceRect);
		var popperEscapeOffsets = getSideOffsets(popperAltOverflow, popperRect, preventedOffsets);
		var isReferenceHidden = isAnySideFullyClipped(referenceClippingOffsets);
		var hasPopperEscaped = isAnySideFullyClipped(popperEscapeOffsets);
		state.modifiersData[name] = {
			referenceClippingOffsets,
			popperEscapeOffsets,
			isReferenceHidden,
			hasPopperEscaped
		};
		state.attributes.popper = Object.assign({}, state.attributes.popper, {
			"data-popper-reference-hidden": isReferenceHidden,
			"data-popper-escaped": hasPopperEscaped
		});
	}
	var hide_default = {
		name: "hide",
		enabled: true,
		phase: "main",
		requiresIfExists: ["preventOverflow"],
		fn: hide
	};
	// node_modules/@popperjs/core/lib/modifiers/offset.js
	function distanceAndSkiddingToXY(placement, rects, offset) {
		var basePlacement = getBasePlacement$1(placement);
		var invertDistance = ["left", "top"].indexOf(basePlacement) >= 0 ? -1 : 1;
		var _ref = typeof offset === "function" ? offset(Object.assign({}, rects, { placement })) : offset, skidding = _ref[0], distance = _ref[1];
		skidding = skidding || 0;
		distance = (distance || 0) * invertDistance;
		return ["left", "right"].indexOf(basePlacement) >= 0 ? {
			x: distance,
			y: skidding
		} : {
			x: skidding,
			y: distance
		};
	}
	function offset(_ref2) {
		var state = _ref2.state, options = _ref2.options, name = _ref2.name;
		var _options$offset = options.offset, offset = _options$offset === void 0 ? [0, 0] : _options$offset;
		var data = placements.reduce(function(acc, placement) {
			acc[placement] = distanceAndSkiddingToXY(placement, state.rects, offset);
			return acc;
		}, {});
		var _data$state$placement = data[state.placement], x = _data$state$placement.x, y = _data$state$placement.y;
		if (state.modifiersData.popperOffsets != null) {
			state.modifiersData.popperOffsets.x += x;
			state.modifiersData.popperOffsets.y += y;
		}
		state.modifiersData[name] = data;
	}
	var offset_default = {
		name: "offset",
		enabled: true,
		phase: "main",
		requires: ["popperOffsets"],
		fn: offset
	};
	// node_modules/@popperjs/core/lib/modifiers/popperOffsets.js
	function popperOffsets(_ref) {
		var state = _ref.state, name = _ref.name;
		state.modifiersData[name] = computeOffsets({
			reference: state.rects.reference,
			element: state.rects.popper,
			strategy: "absolute",
			placement: state.placement
		});
	}
	var popperOffsets_default = {
		name: "popperOffsets",
		enabled: true,
		phase: "read",
		fn: popperOffsets,
		data: {}
	};
	// node_modules/@popperjs/core/lib/utils/getAltAxis.js
	function getAltAxis(axis) {
		return axis === "x" ? "y" : "x";
	}
	// node_modules/@popperjs/core/lib/modifiers/preventOverflow.js
	function preventOverflow(_ref) {
		var state = _ref.state, options = _ref.options, name = _ref.name;
		var _options$mainAxis = options.mainAxis, checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis, _options$altAxis = options.altAxis, checkAltAxis = _options$altAxis === void 0 ? false : _options$altAxis, boundary = options.boundary, rootBoundary = options.rootBoundary, altBoundary = options.altBoundary, padding = options.padding, _options$tether = options.tether, tether = _options$tether === void 0 ? true : _options$tether, _options$tetherOffset = options.tetherOffset, tetherOffset = _options$tetherOffset === void 0 ? 0 : _options$tetherOffset;
		var overflow = detectOverflow(state, {
			boundary,
			rootBoundary,
			padding,
			altBoundary
		});
		var basePlacement = getBasePlacement$1(state.placement);
		var variation = getVariation(state.placement);
		var isBasePlacement = !variation;
		var mainAxis = getMainAxisFromPlacement(basePlacement);
		var altAxis = getAltAxis(mainAxis);
		var popperOffsets = state.modifiersData.popperOffsets;
		var referenceRect = state.rects.reference;
		var popperRect = state.rects.popper;
		var tetherOffsetValue = typeof tetherOffset === "function" ? tetherOffset(Object.assign({}, state.rects, { placement: state.placement })) : tetherOffset;
		var normalizedTetherOffsetValue = typeof tetherOffsetValue === "number" ? {
			mainAxis: tetherOffsetValue,
			altAxis: tetherOffsetValue
		} : Object.assign({
			mainAxis: 0,
			altAxis: 0
		}, tetherOffsetValue);
		var offsetModifierState = state.modifiersData.offset ? state.modifiersData.offset[state.placement] : null;
		var data = {
			x: 0,
			y: 0
		};
		if (!popperOffsets) return;
		if (checkMainAxis) {
			var _offsetModifierState$;
			var mainSide = mainAxis === "y" ? "top" : left;
			var altSide = mainAxis === "y" ? bottom : right;
			var len = mainAxis === "y" ? "height" : "width";
			var offset = popperOffsets[mainAxis];
			var min$1 = offset + overflow[mainSide];
			var max$1 = offset - overflow[altSide];
			var additive = tether ? -popperRect[len] / 2 : 0;
			var minLen = variation === "start" ? referenceRect[len] : popperRect[len];
			var maxLen = variation === "start" ? -popperRect[len] : -referenceRect[len];
			var arrowElement = state.elements.arrow;
			var arrowRect = tether && arrowElement ? getLayoutRect(arrowElement) : {
				width: 0,
				height: 0
			};
			var arrowPaddingObject = state.modifiersData["arrow#persistent"] ? state.modifiersData["arrow#persistent"].padding : getFreshSideObject();
			var arrowPaddingMin = arrowPaddingObject[mainSide];
			var arrowPaddingMax = arrowPaddingObject[altSide];
			var arrowLen = within(0, referenceRect[len], arrowRect[len]);
			var minOffset = isBasePlacement ? referenceRect[len] / 2 - additive - arrowLen - arrowPaddingMin - normalizedTetherOffsetValue.mainAxis : minLen - arrowLen - arrowPaddingMin - normalizedTetherOffsetValue.mainAxis;
			var maxOffset = isBasePlacement ? -referenceRect[len] / 2 + additive + arrowLen + arrowPaddingMax + normalizedTetherOffsetValue.mainAxis : maxLen + arrowLen + arrowPaddingMax + normalizedTetherOffsetValue.mainAxis;
			var arrowOffsetParent = state.elements.arrow && getOffsetParent(state.elements.arrow);
			var clientOffset = arrowOffsetParent ? mainAxis === "y" ? arrowOffsetParent.clientTop || 0 : arrowOffsetParent.clientLeft || 0 : 0;
			var offsetModifierValue = (_offsetModifierState$ = offsetModifierState == null ? void 0 : offsetModifierState[mainAxis]) != null ? _offsetModifierState$ : 0;
			var tetherMin = offset + minOffset - offsetModifierValue - clientOffset;
			var tetherMax = offset + maxOffset - offsetModifierValue;
			var preventedOffset = within(tether ? min(min$1, tetherMin) : min$1, offset, tether ? max(max$1, tetherMax) : max$1);
			popperOffsets[mainAxis] = preventedOffset;
			data[mainAxis] = preventedOffset - offset;
		}
		if (checkAltAxis) {
			var _offsetModifierState$2;
			var _mainSide = mainAxis === "x" ? "top" : left;
			var _altSide = mainAxis === "x" ? bottom : right;
			var _offset = popperOffsets[altAxis];
			var _len = altAxis === "y" ? "height" : "width";
			var _min = _offset + overflow[_mainSide];
			var _max = _offset - overflow[_altSide];
			var isOriginSide = ["top", left].indexOf(basePlacement) !== -1;
			var _offsetModifierValue = (_offsetModifierState$2 = offsetModifierState == null ? void 0 : offsetModifierState[altAxis]) != null ? _offsetModifierState$2 : 0;
			var _tetherMin = isOriginSide ? _min : _offset - referenceRect[_len] - popperRect[_len] - _offsetModifierValue + normalizedTetherOffsetValue.altAxis;
			var _tetherMax = isOriginSide ? _offset + referenceRect[_len] + popperRect[_len] - _offsetModifierValue - normalizedTetherOffsetValue.altAxis : _max;
			var _preventedOffset = tether && isOriginSide ? withinMaxClamp(_tetherMin, _offset, _tetherMax) : within(tether ? _tetherMin : _min, _offset, tether ? _tetherMax : _max);
			popperOffsets[altAxis] = _preventedOffset;
			data[altAxis] = _preventedOffset - _offset;
		}
		state.modifiersData[name] = data;
	}
	var preventOverflow_default = {
		name: "preventOverflow",
		enabled: true,
		phase: "main",
		fn: preventOverflow,
		requiresIfExists: ["offset"]
	};
	// node_modules/@popperjs/core/lib/dom-utils/getHTMLElementScroll.js
	function getHTMLElementScroll(element) {
		return {
			scrollLeft: element.scrollLeft,
			scrollTop: element.scrollTop
		};
	}
	// node_modules/@popperjs/core/lib/dom-utils/getNodeScroll.js
	function getNodeScroll(node) {
		if (node === getWindow(node) || !isHTMLElement(node)) return getWindowScroll(node);
		else return getHTMLElementScroll(node);
	}
	// node_modules/@popperjs/core/lib/dom-utils/getCompositeRect.js
	function isElementScaled(element) {
		var rect = element.getBoundingClientRect();
		var scaleX = round(rect.width) / element.offsetWidth || 1;
		var scaleY = round(rect.height) / element.offsetHeight || 1;
		return scaleX !== 1 || scaleY !== 1;
	}
	function getCompositeRect(elementOrVirtualElement, offsetParent, isFixed) {
		if (isFixed === void 0) isFixed = false;
		var isOffsetParentAnElement = isHTMLElement(offsetParent);
		var offsetParentIsScaled = isHTMLElement(offsetParent) && isElementScaled(offsetParent);
		var documentElement = getDocumentElement(offsetParent);
		var rect = getBoundingClientRect(elementOrVirtualElement, offsetParentIsScaled, isFixed);
		var scroll = {
			scrollLeft: 0,
			scrollTop: 0
		};
		var offsets = {
			x: 0,
			y: 0
		};
		if (isOffsetParentAnElement || !isOffsetParentAnElement && !isFixed) {
			if (getNodeName(offsetParent) !== "body" || isScrollParent(documentElement)) scroll = getNodeScroll(offsetParent);
			if (isHTMLElement(offsetParent)) {
				offsets = getBoundingClientRect(offsetParent, true);
				offsets.x += offsetParent.clientLeft;
				offsets.y += offsetParent.clientTop;
			} else if (documentElement) offsets.x = getWindowScrollBarX(documentElement);
		}
		return {
			x: rect.left + scroll.scrollLeft - offsets.x,
			y: rect.top + scroll.scrollTop - offsets.y,
			width: rect.width,
			height: rect.height
		};
	}
	// node_modules/@popperjs/core/lib/utils/orderModifiers.js
	function order(modifiers) {
		var map = /* @__PURE__ */ new Map();
		var visited = /* @__PURE__ */ new Set();
		var result = [];
		modifiers.forEach(function(modifier) {
			map.set(modifier.name, modifier);
		});
		function sort(modifier) {
			visited.add(modifier.name);
			[].concat(modifier.requires || [], modifier.requiresIfExists || []).forEach(function(dep) {
				if (!visited.has(dep)) {
					var depModifier = map.get(dep);
					if (depModifier) sort(depModifier);
				}
			});
			result.push(modifier);
		}
		modifiers.forEach(function(modifier) {
			if (!visited.has(modifier.name)) sort(modifier);
		});
		return result;
	}
	function orderModifiers(modifiers) {
		var orderedModifiers = order(modifiers);
		return modifierPhases.reduce(function(acc, phase) {
			return acc.concat(orderedModifiers.filter(function(modifier) {
				return modifier.phase === phase;
			}));
		}, []);
	}
	// node_modules/@popperjs/core/lib/utils/debounce.js
	function debounce$1(fn) {
		var pending;
		return function() {
			if (!pending) pending = new Promise(function(resolve) {
				Promise.resolve().then(function() {
					pending = void 0;
					resolve(fn());
				});
			});
			return pending;
		};
	}
	// node_modules/@popperjs/core/lib/utils/mergeByName.js
	function mergeByName(modifiers) {
		var merged = modifiers.reduce(function(merged, current) {
			var existing = merged[current.name];
			merged[current.name] = existing ? Object.assign({}, existing, current, {
				options: Object.assign({}, existing.options, current.options),
				data: Object.assign({}, existing.data, current.data)
			}) : current;
			return merged;
		}, {});
		return Object.keys(merged).map(function(key) {
			return merged[key];
		});
	}
	// node_modules/@popperjs/core/lib/createPopper.js
	var DEFAULT_OPTIONS = {
		placement: "bottom",
		modifiers: [],
		strategy: "absolute"
	};
	function areValidElements() {
		for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
		return !args.some(function(element) {
			return !(element && typeof element.getBoundingClientRect === "function");
		});
	}
	function popperGenerator(generatorOptions) {
		if (generatorOptions === void 0) generatorOptions = {};
		var _generatorOptions = generatorOptions, _generatorOptions$def = _generatorOptions.defaultModifiers, defaultModifiers = _generatorOptions$def === void 0 ? [] : _generatorOptions$def, _generatorOptions$def2 = _generatorOptions.defaultOptions, defaultOptions = _generatorOptions$def2 === void 0 ? DEFAULT_OPTIONS : _generatorOptions$def2;
		return function createPopper(reference, popper, options) {
			if (options === void 0) options = defaultOptions;
			var state = {
				placement: "bottom",
				orderedModifiers: [],
				options: Object.assign({}, DEFAULT_OPTIONS, defaultOptions),
				modifiersData: {},
				elements: {
					reference,
					popper
				},
				attributes: {},
				styles: {}
			};
			var effectCleanupFns = [];
			var isDestroyed = false;
			var instance = {
				state,
				setOptions: function setOptions(setOptionsAction) {
					var options = typeof setOptionsAction === "function" ? setOptionsAction(state.options) : setOptionsAction;
					cleanupModifierEffects();
					state.options = Object.assign({}, defaultOptions, state.options, options);
					state.scrollParents = {
						reference: isElement$1(reference) ? listScrollParents(reference) : reference.contextElement ? listScrollParents(reference.contextElement) : [],
						popper: listScrollParents(popper)
					};
					var orderedModifiers = orderModifiers(mergeByName([].concat(defaultModifiers, state.options.modifiers)));
					state.orderedModifiers = orderedModifiers.filter(function(m) {
						return m.enabled;
					});
					runModifierEffects();
					return instance.update();
				},
				forceUpdate: function forceUpdate() {
					if (isDestroyed) return;
					var _state$elements = state.elements, reference = _state$elements.reference, popper = _state$elements.popper;
					if (!areValidElements(reference, popper)) return;
					state.rects = {
						reference: getCompositeRect(reference, getOffsetParent(popper), state.options.strategy === "fixed"),
						popper: getLayoutRect(popper)
					};
					state.reset = false;
					state.placement = state.options.placement;
					state.orderedModifiers.forEach(function(modifier) {
						return state.modifiersData[modifier.name] = Object.assign({}, modifier.data);
					});
					for (var index = 0; index < state.orderedModifiers.length; index++) {
						if (state.reset === true) {
							state.reset = false;
							index = -1;
							continue;
						}
						var _state$orderedModifie = state.orderedModifiers[index], fn = _state$orderedModifie.fn, _state$orderedModifie2 = _state$orderedModifie.options, _options = _state$orderedModifie2 === void 0 ? {} : _state$orderedModifie2, name = _state$orderedModifie.name;
						if (typeof fn === "function") state = fn({
							state,
							options: _options,
							name,
							instance
						}) || state;
					}
				},
				update: debounce$1(function() {
					return new Promise(function(resolve) {
						instance.forceUpdate();
						resolve(state);
					});
				}),
				destroy: function destroy() {
					cleanupModifierEffects();
					isDestroyed = true;
				}
			};
			if (!areValidElements(reference, popper)) return instance;
			instance.setOptions(options).then(function(state) {
				if (!isDestroyed && options.onFirstUpdate) options.onFirstUpdate(state);
			});
			function runModifierEffects() {
				state.orderedModifiers.forEach(function(_ref) {
					var name = _ref.name, _ref$options = _ref.options, options = _ref$options === void 0 ? {} : _ref$options, effect = _ref.effect;
					if (typeof effect === "function") {
						var cleanupFn = effect({
							state,
							name,
							instance,
							options
						});
						effectCleanupFns.push(cleanupFn || function noopFn() {});
					}
				});
			}
			function cleanupModifierEffects() {
				effectCleanupFns.forEach(function(fn) {
					return fn();
				});
				effectCleanupFns = [];
			}
			return instance;
		};
	}
	var createPopper = /*#__PURE__*/ popperGenerator({ defaultModifiers: [
		eventListeners_default,
		popperOffsets_default,
		computeStyles_default,
		applyStyles_default,
		offset_default,
		flip_default,
		preventOverflow_default,
		arrow_default,
		hide_default
	] });
	// node_modules/tippy.js/dist/tippy.esm.js
	/**!
	* tippy.js v6.3.7
	* (c) 2017-2021 atomiks
	* MIT License
	*/
	var BOX_CLASS = "tippy-box";
	var CONTENT_CLASS = "tippy-content";
	var BACKDROP_CLASS = "tippy-backdrop";
	var ARROW_CLASS = "tippy-arrow";
	var SVG_ARROW_CLASS = "tippy-svg-arrow";
	var TOUCH_OPTIONS = {
		passive: true,
		capture: true
	};
	var TIPPY_DEFAULT_APPEND_TO = function TIPPY_DEFAULT_APPEND_TO() {
		return document.body;
	};
	function getValueAtIndexOrReturn(value, index, defaultValue) {
		if (Array.isArray(value)) {
			var v = value[index];
			return v == null ? Array.isArray(defaultValue) ? defaultValue[index] : defaultValue : v;
		}
		return value;
	}
	function isType(value, type) {
		var str = {}.toString.call(value);
		return str.indexOf("[object") === 0 && str.indexOf(type + "]") > -1;
	}
	function invokeWithArgsOrReturn(value, args) {
		return typeof value === "function" ? value.apply(void 0, args) : value;
	}
	function debounce(fn, ms) {
		if (ms === 0) return fn;
		var timeout;
		return function(arg) {
			clearTimeout(timeout);
			timeout = setTimeout(function() {
				fn(arg);
			}, ms);
		};
	}
	function splitBySpaces(value) {
		return value.split(/\s+/).filter(Boolean);
	}
	function normalizeToArray(value) {
		return [].concat(value);
	}
	function pushIfUnique(arr, value) {
		if (arr.indexOf(value) === -1) arr.push(value);
	}
	function unique(arr) {
		return arr.filter(function(item, index) {
			return arr.indexOf(item) === index;
		});
	}
	function getBasePlacement(placement) {
		return placement.split("-")[0];
	}
	function arrayFrom(value) {
		return [].slice.call(value);
	}
	function removeUndefinedProps(obj) {
		return Object.keys(obj).reduce(function(acc, key) {
			if (obj[key] !== void 0) acc[key] = obj[key];
			return acc;
		}, {});
	}
	function div() {
		return document.createElement("div");
	}
	function isElement(value) {
		return ["Element", "Fragment"].some(function(type) {
			return isType(value, type);
		});
	}
	function isNodeList(value) {
		return isType(value, "NodeList");
	}
	function isMouseEvent(value) {
		return isType(value, "MouseEvent");
	}
	function isReferenceElement(value) {
		return !!(value && value._tippy && value._tippy.reference === value);
	}
	function getArrayOfElements(value) {
		if (isElement(value)) return [value];
		if (isNodeList(value)) return arrayFrom(value);
		if (Array.isArray(value)) return value;
		return arrayFrom(document.querySelectorAll(value));
	}
	function setTransitionDuration(els, value) {
		els.forEach(function(el) {
			if (el) el.style.transitionDuration = value + "ms";
		});
	}
	function setVisibilityState(els, state) {
		els.forEach(function(el) {
			if (el) el.setAttribute("data-state", state);
		});
	}
	function getOwnerDocument(elementOrElements) {
		var _element$ownerDocumen;
		var element = normalizeToArray(elementOrElements)[0];
		return element != null && (_element$ownerDocumen = element.ownerDocument) != null && _element$ownerDocumen.body ? element.ownerDocument : document;
	}
	function isCursorOutsideInteractiveBorder(popperTreeData, event) {
		var clientX = event.clientX, clientY = event.clientY;
		return popperTreeData.every(function(_ref) {
			var popperRect = _ref.popperRect, popperState = _ref.popperState;
			var interactiveBorder = _ref.props.interactiveBorder;
			var basePlacement = getBasePlacement(popperState.placement);
			var offsetData = popperState.modifiersData.offset;
			if (!offsetData) return true;
			var topDistance = basePlacement === "bottom" ? offsetData.top.y : 0;
			var bottomDistance = basePlacement === "top" ? offsetData.bottom.y : 0;
			var leftDistance = basePlacement === "right" ? offsetData.left.x : 0;
			var rightDistance = basePlacement === "left" ? offsetData.right.x : 0;
			var exceedsTop = popperRect.top - clientY + topDistance > interactiveBorder;
			var exceedsBottom = clientY - popperRect.bottom - bottomDistance > interactiveBorder;
			var exceedsLeft = popperRect.left - clientX + leftDistance > interactiveBorder;
			var exceedsRight = clientX - popperRect.right - rightDistance > interactiveBorder;
			return exceedsTop || exceedsBottom || exceedsLeft || exceedsRight;
		});
	}
	function updateTransitionEndListener(box, action, listener) {
		var method = action + "EventListener";
		["transitionend", "webkitTransitionEnd"].forEach(function(event) {
			box[method](event, listener);
		});
	}
	/**
	* Compared to xxx.contains, this function works for dom structures with shadow
	* dom
	*/
	function actualContains(parent, child) {
		var target = child;
		while (target) {
			var _target$getRootNode;
			if (parent.contains(target)) return true;
			target = target.getRootNode == null ? void 0 : (_target$getRootNode = target.getRootNode()) == null ? void 0 : _target$getRootNode.host;
		}
		return false;
	}
	var currentInput = { isTouch: false };
	var lastMouseMoveTime = 0;
	/**
	* When a `touchstart` event is fired, it's assumed the user is using touch
	* input. We'll bind a `mousemove` event listener to listen for mouse input in
	* the future. This way, the `isTouch` property is fully dynamic and will handle
	* hybrid devices that use a mix of touch + mouse input.
	*/
	function onDocumentTouchStart() {
		if (currentInput.isTouch) return;
		currentInput.isTouch = true;
		if (window.performance) document.addEventListener("mousemove", onDocumentMouseMove);
	}
	/**
	* When two `mousemove` event are fired consecutively within 20ms, it's assumed
	* the user is using mouse input again. `mousemove` can fire on touch devices as
	* well, but very rarely that quickly.
	*/
	function onDocumentMouseMove() {
		var now = performance.now();
		if (now - lastMouseMoveTime < 20) {
			currentInput.isTouch = false;
			document.removeEventListener("mousemove", onDocumentMouseMove);
		}
		lastMouseMoveTime = now;
	}
	/**
	* When an element is in focus and has a tippy, leaving the tab/window and
	* returning causes it to show again. For mouse users this is unexpected, but
	* for keyboard use it makes sense.
	* TODO: find a better technique to solve this problem
	*/
	function onWindowBlur() {
		var activeElement = document.activeElement;
		if (isReferenceElement(activeElement)) {
			var instance = activeElement._tippy;
			if (activeElement.blur && !instance.state.isVisible) activeElement.blur();
		}
	}
	function bindGlobalEventListeners() {
		document.addEventListener("touchstart", onDocumentTouchStart, TOUCH_OPTIONS);
		window.addEventListener("blur", onWindowBlur);
	}
	var isIE11 = typeof window !== "undefined" && typeof document !== "undefined" ? !!window.msCrypto : false;
	var defaultProps = Object.assign({
		appendTo: TIPPY_DEFAULT_APPEND_TO,
		aria: {
			content: "auto",
			expanded: "auto"
		},
		delay: 0,
		duration: [300, 250],
		getReferenceClientRect: null,
		hideOnClick: true,
		ignoreAttributes: false,
		interactive: false,
		interactiveBorder: 2,
		interactiveDebounce: 0,
		moveTransition: "",
		offset: [0, 10],
		onAfterUpdate: function onAfterUpdate() {},
		onBeforeUpdate: function onBeforeUpdate() {},
		onCreate: function onCreate() {},
		onDestroy: function onDestroy() {},
		onHidden: function onHidden() {},
		onHide: function onHide() {},
		onMount: function onMount() {},
		onShow: function onShow() {},
		onShown: function onShown() {},
		onTrigger: function onTrigger() {},
		onUntrigger: function onUntrigger() {},
		onClickOutside: function onClickOutside() {},
		placement: "top",
		plugins: [],
		popperOptions: {},
		render: null,
		showOnCreate: false,
		touch: true,
		trigger: "mouseenter focus",
		triggerTarget: null
	}, {
		animateFill: false,
		followCursor: false,
		inlinePositioning: false,
		sticky: false
	}, {
		allowHTML: false,
		animation: "fade",
		arrow: true,
		content: "",
		inertia: false,
		maxWidth: 350,
		role: "tooltip",
		theme: "",
		zIndex: 9999
	});
	var defaultKeys = Object.keys(defaultProps);
	var setDefaultProps = function setDefaultProps(partialProps) {
		Object.keys(partialProps).forEach(function(key) {
			defaultProps[key] = partialProps[key];
		});
	};
	function getExtendedPassedProps(passedProps) {
		var pluginProps = (passedProps.plugins || []).reduce(function(acc, plugin) {
			var name = plugin.name, defaultValue = plugin.defaultValue;
			if (name) {
				var _name;
				acc[name] = passedProps[name] !== void 0 ? passedProps[name] : (_name = defaultProps[name]) != null ? _name : defaultValue;
			}
			return acc;
		}, {});
		return Object.assign({}, passedProps, pluginProps);
	}
	function getDataAttributeProps(reference, plugins) {
		return (plugins ? Object.keys(getExtendedPassedProps(Object.assign({}, defaultProps, { plugins }))) : defaultKeys).reduce(function(acc, key) {
			var valueAsString = (reference.getAttribute("data-tippy-" + key) || "").trim();
			if (!valueAsString) return acc;
			if (key === "content") acc[key] = valueAsString;
			else try {
				acc[key] = JSON.parse(valueAsString);
			} catch (e) {
				acc[key] = valueAsString;
			}
			return acc;
		}, {});
	}
	function evaluateProps(reference, props) {
		var out = Object.assign({}, props, { content: invokeWithArgsOrReturn(props.content, [reference]) }, props.ignoreAttributes ? {} : getDataAttributeProps(reference, props.plugins));
		out.aria = Object.assign({}, defaultProps.aria, out.aria);
		out.aria = {
			expanded: out.aria.expanded === "auto" ? props.interactive : out.aria.expanded,
			content: out.aria.content === "auto" ? props.interactive ? null : "describedby" : out.aria.content
		};
		return out;
	}
	var innerHTML = function innerHTML() {
		return "innerHTML";
	};
	function dangerouslySetInnerHTML(element, html) {
		element[innerHTML()] = html;
	}
	function createArrowElement(value) {
		var arrow = div();
		if (value === true) arrow.className = ARROW_CLASS;
		else {
			arrow.className = SVG_ARROW_CLASS;
			if (isElement(value)) arrow.appendChild(value);
			else dangerouslySetInnerHTML(arrow, value);
		}
		return arrow;
	}
	function setContent(content, props) {
		if (isElement(props.content)) {
			dangerouslySetInnerHTML(content, "");
			content.appendChild(props.content);
		} else if (typeof props.content !== "function") {
			if (props.allowHTML) dangerouslySetInnerHTML(content, props.content);
			else content.textContent = props.content;
		}
	}
	function getChildren(popper) {
		var box = popper.firstElementChild;
		var boxChildren = arrayFrom(box.children);
		return {
			box,
			content: boxChildren.find(function(node) {
				return node.classList.contains(CONTENT_CLASS);
			}),
			arrow: boxChildren.find(function(node) {
				return node.classList.contains(ARROW_CLASS) || node.classList.contains(SVG_ARROW_CLASS);
			}),
			backdrop: boxChildren.find(function(node) {
				return node.classList.contains(BACKDROP_CLASS);
			})
		};
	}
	function render(instance) {
		var popper = div();
		var box = div();
		box.className = BOX_CLASS;
		box.setAttribute("data-state", "hidden");
		box.setAttribute("tabindex", "-1");
		var content = div();
		content.className = CONTENT_CLASS;
		content.setAttribute("data-state", "hidden");
		setContent(content, instance.props);
		popper.appendChild(box);
		box.appendChild(content);
		onUpdate(instance.props, instance.props);
		function onUpdate(prevProps, nextProps) {
			var _getChildren = getChildren(popper), box = _getChildren.box, content = _getChildren.content, arrow = _getChildren.arrow;
			if (nextProps.theme) box.setAttribute("data-theme", nextProps.theme);
			else box.removeAttribute("data-theme");
			if (typeof nextProps.animation === "string") box.setAttribute("data-animation", nextProps.animation);
			else box.removeAttribute("data-animation");
			if (nextProps.inertia) box.setAttribute("data-inertia", "");
			else box.removeAttribute("data-inertia");
			box.style.maxWidth = typeof nextProps.maxWidth === "number" ? nextProps.maxWidth + "px" : nextProps.maxWidth;
			if (nextProps.role) box.setAttribute("role", nextProps.role);
			else box.removeAttribute("role");
			if (prevProps.content !== nextProps.content || prevProps.allowHTML !== nextProps.allowHTML) setContent(content, instance.props);
			if (nextProps.arrow) {
				if (!arrow) box.appendChild(createArrowElement(nextProps.arrow));
				else if (prevProps.arrow !== nextProps.arrow) {
					box.removeChild(arrow);
					box.appendChild(createArrowElement(nextProps.arrow));
				}
			} else if (arrow) box.removeChild(arrow);
		}
		return {
			popper,
			onUpdate
		};
	}
	render.$$tippy = true;
	var idCounter = 1;
	var mouseMoveListeners = [];
	var mountedInstances = [];
	function createTippy(reference, passedProps) {
		var props = evaluateProps(reference, Object.assign({}, defaultProps, getExtendedPassedProps(removeUndefinedProps(passedProps))));
		var showTimeout;
		var hideTimeout;
		var scheduleHideAnimationFrame;
		var isVisibleFromClick = false;
		var didHideDueToDocumentMouseDown = false;
		var didTouchMove = false;
		var ignoreOnFirstUpdate = false;
		var lastTriggerEvent;
		var currentTransitionEndListener;
		var onFirstUpdate;
		var listeners = [];
		var debouncedOnMouseMove = debounce(onMouseMove, props.interactiveDebounce);
		var currentTarget;
		var id = idCounter++;
		var popperInstance = null;
		var plugins = unique(props.plugins);
		var instance = {
			id,
			reference,
			popper: div(),
			popperInstance,
			props,
			state: {
				isEnabled: true,
				isVisible: false,
				isDestroyed: false,
				isMounted: false,
				isShown: false
			},
			plugins,
			clearDelayTimeouts,
			setProps,
			setContent,
			show,
			hide,
			hideWithInteractivity,
			enable,
			disable,
			unmount,
			destroy
		};
		/* istanbul ignore if */
		if (!props.render) return instance;
		var _props$render = props.render(instance), popper = _props$render.popper, onUpdate = _props$render.onUpdate;
		popper.setAttribute("data-tippy-root", "");
		popper.id = "tippy-" + instance.id;
		instance.popper = popper;
		reference._tippy = instance;
		popper._tippy = instance;
		var pluginsHooks = plugins.map(function(plugin) {
			return plugin.fn(instance);
		});
		var hasAriaExpanded = reference.hasAttribute("aria-expanded");
		addListeners();
		handleAriaExpandedAttribute();
		handleStyles();
		invokeHook("onCreate", [instance]);
		if (props.showOnCreate) scheduleShow();
		popper.addEventListener("mouseenter", function() {
			if (instance.props.interactive && instance.state.isVisible) instance.clearDelayTimeouts();
		});
		popper.addEventListener("mouseleave", function() {
			if (instance.props.interactive && instance.props.trigger.indexOf("mouseenter") >= 0) getDocument().addEventListener("mousemove", debouncedOnMouseMove);
		});
		return instance;
		function getNormalizedTouchSettings() {
			var touch = instance.props.touch;
			return Array.isArray(touch) ? touch : [touch, 0];
		}
		function getIsCustomTouchBehavior() {
			return getNormalizedTouchSettings()[0] === "hold";
		}
		function getIsDefaultRenderFn() {
			var _instance$props$rende;
			return !!((_instance$props$rende = instance.props.render) != null && _instance$props$rende.$$tippy);
		}
		function getCurrentTarget() {
			return currentTarget || reference;
		}
		function getDocument() {
			var parent = getCurrentTarget().parentNode;
			return parent ? getOwnerDocument(parent) : document;
		}
		function getDefaultTemplateChildren() {
			return getChildren(popper);
		}
		function getDelay(isShow) {
			if (instance.state.isMounted && !instance.state.isVisible || currentInput.isTouch || lastTriggerEvent && lastTriggerEvent.type === "focus") return 0;
			return getValueAtIndexOrReturn(instance.props.delay, isShow ? 0 : 1, defaultProps.delay);
		}
		function handleStyles(fromHide) {
			if (fromHide === void 0) fromHide = false;
			popper.style.pointerEvents = instance.props.interactive && !fromHide ? "" : "none";
			popper.style.zIndex = "" + instance.props.zIndex;
		}
		function invokeHook(hook, args, shouldInvokePropsHook) {
			if (shouldInvokePropsHook === void 0) shouldInvokePropsHook = true;
			pluginsHooks.forEach(function(pluginHooks) {
				if (pluginHooks[hook]) pluginHooks[hook].apply(pluginHooks, args);
			});
			if (shouldInvokePropsHook) {
				var _instance$props;
				(_instance$props = instance.props)[hook].apply(_instance$props, args);
			}
		}
		function handleAriaContentAttribute() {
			var aria = instance.props.aria;
			if (!aria.content) return;
			var attr = "aria-" + aria.content;
			var id = popper.id;
			normalizeToArray(instance.props.triggerTarget || reference).forEach(function(node) {
				var currentValue = node.getAttribute(attr);
				if (instance.state.isVisible) node.setAttribute(attr, currentValue ? currentValue + " " + id : id);
				else {
					var nextValue = currentValue && currentValue.replace(id, "").trim();
					if (nextValue) node.setAttribute(attr, nextValue);
					else node.removeAttribute(attr);
				}
			});
		}
		function handleAriaExpandedAttribute() {
			if (hasAriaExpanded || !instance.props.aria.expanded) return;
			normalizeToArray(instance.props.triggerTarget || reference).forEach(function(node) {
				if (instance.props.interactive) node.setAttribute("aria-expanded", instance.state.isVisible && node === getCurrentTarget() ? "true" : "false");
				else node.removeAttribute("aria-expanded");
			});
		}
		function cleanupInteractiveMouseListeners() {
			getDocument().removeEventListener("mousemove", debouncedOnMouseMove);
			mouseMoveListeners = mouseMoveListeners.filter(function(listener) {
				return listener !== debouncedOnMouseMove;
			});
		}
		function onDocumentPress(event) {
			if (currentInput.isTouch) {
				if (didTouchMove || event.type === "mousedown") return;
			}
			var actualTarget = event.composedPath && event.composedPath()[0] || event.target;
			if (instance.props.interactive && actualContains(popper, actualTarget)) return;
			if (normalizeToArray(instance.props.triggerTarget || reference).some(function(el) {
				return actualContains(el, actualTarget);
			})) {
				if (currentInput.isTouch) return;
				if (instance.state.isVisible && instance.props.trigger.indexOf("click") >= 0) return;
			} else invokeHook("onClickOutside", [instance, event]);
			if (instance.props.hideOnClick === true) {
				instance.clearDelayTimeouts();
				instance.hide();
				didHideDueToDocumentMouseDown = true;
				setTimeout(function() {
					didHideDueToDocumentMouseDown = false;
				});
				if (!instance.state.isMounted) removeDocumentPress();
			}
		}
		function onTouchMove() {
			didTouchMove = true;
		}
		function onTouchStart() {
			didTouchMove = false;
		}
		function addDocumentPress() {
			var doc = getDocument();
			doc.addEventListener("mousedown", onDocumentPress, true);
			doc.addEventListener("touchend", onDocumentPress, TOUCH_OPTIONS);
			doc.addEventListener("touchstart", onTouchStart, TOUCH_OPTIONS);
			doc.addEventListener("touchmove", onTouchMove, TOUCH_OPTIONS);
		}
		function removeDocumentPress() {
			var doc = getDocument();
			doc.removeEventListener("mousedown", onDocumentPress, true);
			doc.removeEventListener("touchend", onDocumentPress, TOUCH_OPTIONS);
			doc.removeEventListener("touchstart", onTouchStart, TOUCH_OPTIONS);
			doc.removeEventListener("touchmove", onTouchMove, TOUCH_OPTIONS);
		}
		function onTransitionedOut(duration, callback) {
			onTransitionEnd(duration, function() {
				if (!instance.state.isVisible && popper.parentNode && popper.parentNode.contains(popper)) callback();
			});
		}
		function onTransitionedIn(duration, callback) {
			onTransitionEnd(duration, callback);
		}
		function onTransitionEnd(duration, callback) {
			var box = getDefaultTemplateChildren().box;
			function listener(event) {
				if (event.target === box) {
					updateTransitionEndListener(box, "remove", listener);
					callback();
				}
			}
			if (duration === 0) return callback();
			updateTransitionEndListener(box, "remove", currentTransitionEndListener);
			updateTransitionEndListener(box, "add", listener);
			currentTransitionEndListener = listener;
		}
		function on(eventType, handler, options) {
			if (options === void 0) options = false;
			normalizeToArray(instance.props.triggerTarget || reference).forEach(function(node) {
				node.addEventListener(eventType, handler, options);
				listeners.push({
					node,
					eventType,
					handler,
					options
				});
			});
		}
		function addListeners() {
			if (getIsCustomTouchBehavior()) {
				on("touchstart", onTrigger, { passive: true });
				on("touchend", onMouseLeave, { passive: true });
			}
			splitBySpaces(instance.props.trigger).forEach(function(eventType) {
				if (eventType === "manual") return;
				on(eventType, onTrigger);
				switch (eventType) {
					case "mouseenter":
						on("mouseleave", onMouseLeave);
						break;
					case "focus":
						on(isIE11 ? "focusout" : "blur", onBlurOrFocusOut);
						break;
					case "focusin": on("focusout", onBlurOrFocusOut);
				}
			});
		}
		function removeListeners() {
			listeners.forEach(function(_ref) {
				var node = _ref.node, eventType = _ref.eventType, handler = _ref.handler, options = _ref.options;
				node.removeEventListener(eventType, handler, options);
			});
			listeners = [];
		}
		function onTrigger(event) {
			var _lastTriggerEvent;
			var shouldScheduleClickHide = false;
			if (!instance.state.isEnabled || isEventListenerStopped(event) || didHideDueToDocumentMouseDown) return;
			var wasFocused = ((_lastTriggerEvent = lastTriggerEvent) == null ? void 0 : _lastTriggerEvent.type) === "focus";
			lastTriggerEvent = event;
			currentTarget = event.currentTarget;
			handleAriaExpandedAttribute();
			if (!instance.state.isVisible && isMouseEvent(event)) mouseMoveListeners.forEach(function(listener) {
				return listener(event);
			});
			if (event.type === "click" && (instance.props.trigger.indexOf("mouseenter") < 0 || isVisibleFromClick) && instance.props.hideOnClick !== false && instance.state.isVisible) shouldScheduleClickHide = true;
			else scheduleShow(event);
			if (event.type === "click") isVisibleFromClick = !shouldScheduleClickHide;
			if (shouldScheduleClickHide && !wasFocused) scheduleHide(event);
		}
		function onMouseMove(event) {
			var target = event.target;
			var isCursorOverReferenceOrPopper = getCurrentTarget().contains(target) || popper.contains(target);
			if (event.type === "mousemove" && isCursorOverReferenceOrPopper) return;
			if (isCursorOutsideInteractiveBorder(getNestedPopperTree().concat(popper).map(function(popper) {
				var _instance$popperInsta;
				var state = (_instance$popperInsta = popper._tippy.popperInstance) == null ? void 0 : _instance$popperInsta.state;
				if (state) return {
					popperRect: popper.getBoundingClientRect(),
					popperState: state,
					props
				};
				return null;
			}).filter(Boolean), event)) {
				cleanupInteractiveMouseListeners();
				scheduleHide(event);
			}
		}
		function onMouseLeave(event) {
			if (isEventListenerStopped(event) || instance.props.trigger.indexOf("click") >= 0 && isVisibleFromClick) return;
			if (instance.props.interactive) {
				instance.hideWithInteractivity(event);
				return;
			}
			scheduleHide(event);
		}
		function onBlurOrFocusOut(event) {
			if (instance.props.trigger.indexOf("focusin") < 0 && event.target !== getCurrentTarget()) return;
			if (instance.props.interactive && event.relatedTarget && popper.contains(event.relatedTarget)) return;
			scheduleHide(event);
		}
		function isEventListenerStopped(event) {
			return currentInput.isTouch ? getIsCustomTouchBehavior() !== event.type.indexOf("touch") >= 0 : false;
		}
		function createPopperInstance() {
			destroyPopperInstance();
			var _instance$props2 = instance.props, popperOptions = _instance$props2.popperOptions, placement = _instance$props2.placement, offset = _instance$props2.offset, getReferenceClientRect = _instance$props2.getReferenceClientRect, moveTransition = _instance$props2.moveTransition;
			var arrow = getIsDefaultRenderFn() ? getChildren(popper).arrow : null;
			var computedReference = getReferenceClientRect ? {
				getBoundingClientRect: getReferenceClientRect,
				contextElement: getReferenceClientRect.contextElement || getCurrentTarget()
			} : reference;
			var modifiers = [
				{
					name: "offset",
					options: { offset }
				},
				{
					name: "preventOverflow",
					options: { padding: {
						top: 2,
						bottom: 2,
						left: 5,
						right: 5
					} }
				},
				{
					name: "flip",
					options: { padding: 5 }
				},
				{
					name: "computeStyles",
					options: { adaptive: !moveTransition }
				},
				{
					name: "$$tippy",
					enabled: true,
					phase: "beforeWrite",
					requires: ["computeStyles"],
					fn: function fn(_ref2) {
						var state = _ref2.state;
						if (getIsDefaultRenderFn()) {
							var box = getDefaultTemplateChildren().box;
							[
								"placement",
								"reference-hidden",
								"escaped"
							].forEach(function(attr) {
								if (attr === "placement") box.setAttribute("data-placement", state.placement);
								else if (state.attributes.popper["data-popper-" + attr]) box.setAttribute("data-" + attr, "");
								else box.removeAttribute("data-" + attr);
							});
							state.attributes.popper = {};
						}
					}
				}
			];
			if (getIsDefaultRenderFn() && arrow) modifiers.push({
				name: "arrow",
				options: {
					element: arrow,
					padding: 3
				}
			});
			modifiers.push.apply(modifiers, (popperOptions == null ? void 0 : popperOptions.modifiers) || []);
			instance.popperInstance = createPopper(computedReference, popper, Object.assign({}, popperOptions, {
				placement,
				onFirstUpdate,
				modifiers
			}));
		}
		function destroyPopperInstance() {
			if (instance.popperInstance) {
				instance.popperInstance.destroy();
				instance.popperInstance = null;
			}
		}
		function mount() {
			var appendTo = instance.props.appendTo;
			var parentNode;
			var node = getCurrentTarget();
			if (instance.props.interactive && appendTo === TIPPY_DEFAULT_APPEND_TO || appendTo === "parent") parentNode = node.parentNode;
			else parentNode = invokeWithArgsOrReturn(appendTo, [node]);
			if (!parentNode.contains(popper)) parentNode.appendChild(popper);
			instance.state.isMounted = true;
			createPopperInstance();
		}
		function getNestedPopperTree() {
			return arrayFrom(popper.querySelectorAll("[data-tippy-root]"));
		}
		function scheduleShow(event) {
			instance.clearDelayTimeouts();
			if (event) invokeHook("onTrigger", [instance, event]);
			addDocumentPress();
			var delay = getDelay(true);
			var _getNormalizedTouchSe = getNormalizedTouchSettings(), touchValue = _getNormalizedTouchSe[0], touchDelay = _getNormalizedTouchSe[1];
			if (currentInput.isTouch && touchValue === "hold" && touchDelay) delay = touchDelay;
			if (delay) showTimeout = setTimeout(function() {
				instance.show();
			}, delay);
			else instance.show();
		}
		function scheduleHide(event) {
			instance.clearDelayTimeouts();
			invokeHook("onUntrigger", [instance, event]);
			if (!instance.state.isVisible) {
				removeDocumentPress();
				return;
			}
			if (instance.props.trigger.indexOf("mouseenter") >= 0 && instance.props.trigger.indexOf("click") >= 0 && ["mouseleave", "mousemove"].indexOf(event.type) >= 0 && isVisibleFromClick) return;
			var delay = getDelay(false);
			if (delay) hideTimeout = setTimeout(function() {
				if (instance.state.isVisible) instance.hide();
			}, delay);
			else scheduleHideAnimationFrame = requestAnimationFrame(function() {
				instance.hide();
			});
		}
		function enable() {
			instance.state.isEnabled = true;
		}
		function disable() {
			instance.hide();
			instance.state.isEnabled = false;
		}
		function clearDelayTimeouts() {
			clearTimeout(showTimeout);
			clearTimeout(hideTimeout);
			cancelAnimationFrame(scheduleHideAnimationFrame);
		}
		function setProps(partialProps) {
			if (instance.state.isDestroyed) return;
			invokeHook("onBeforeUpdate", [instance, partialProps]);
			removeListeners();
			var prevProps = instance.props;
			var nextProps = evaluateProps(reference, Object.assign({}, prevProps, removeUndefinedProps(partialProps), { ignoreAttributes: true }));
			instance.props = nextProps;
			addListeners();
			if (prevProps.interactiveDebounce !== nextProps.interactiveDebounce) {
				cleanupInteractiveMouseListeners();
				debouncedOnMouseMove = debounce(onMouseMove, nextProps.interactiveDebounce);
			}
			if (prevProps.triggerTarget && !nextProps.triggerTarget) normalizeToArray(prevProps.triggerTarget).forEach(function(node) {
				node.removeAttribute("aria-expanded");
			});
			else if (nextProps.triggerTarget) reference.removeAttribute("aria-expanded");
			handleAriaExpandedAttribute();
			handleStyles();
			if (onUpdate) onUpdate(prevProps, nextProps);
			if (instance.popperInstance) {
				createPopperInstance();
				getNestedPopperTree().forEach(function(nestedPopper) {
					requestAnimationFrame(nestedPopper._tippy.popperInstance.forceUpdate);
				});
			}
			invokeHook("onAfterUpdate", [instance, partialProps]);
		}
		function setContent(content) {
			instance.setProps({ content });
		}
		function show() {
			var isAlreadyVisible = instance.state.isVisible;
			var isDestroyed = instance.state.isDestroyed;
			var isDisabled = !instance.state.isEnabled;
			var isTouchAndTouchDisabled = currentInput.isTouch && !instance.props.touch;
			var duration = getValueAtIndexOrReturn(instance.props.duration, 0, defaultProps.duration);
			if (isAlreadyVisible || isDestroyed || isDisabled || isTouchAndTouchDisabled) return;
			if (getCurrentTarget().hasAttribute("disabled")) return;
			invokeHook("onShow", [instance], false);
			if (instance.props.onShow(instance) === false) return;
			instance.state.isVisible = true;
			if (getIsDefaultRenderFn()) popper.style.visibility = "visible";
			handleStyles();
			addDocumentPress();
			if (!instance.state.isMounted) popper.style.transition = "none";
			if (getIsDefaultRenderFn()) {
				var _getDefaultTemplateCh2 = getDefaultTemplateChildren(), box = _getDefaultTemplateCh2.box, content = _getDefaultTemplateCh2.content;
				setTransitionDuration([box, content], 0);
			}
			onFirstUpdate = function onFirstUpdate() {
				var _instance$popperInsta2;
				if (!instance.state.isVisible || ignoreOnFirstUpdate) return;
				ignoreOnFirstUpdate = true;
				popper.offsetHeight;
				popper.style.transition = instance.props.moveTransition;
				if (getIsDefaultRenderFn() && instance.props.animation) {
					var _getDefaultTemplateCh3 = getDefaultTemplateChildren(), _box = _getDefaultTemplateCh3.box, _content = _getDefaultTemplateCh3.content;
					setTransitionDuration([_box, _content], duration);
					setVisibilityState([_box, _content], "visible");
				}
				handleAriaContentAttribute();
				handleAriaExpandedAttribute();
				pushIfUnique(mountedInstances, instance);
				(_instance$popperInsta2 = instance.popperInstance) == null || _instance$popperInsta2.forceUpdate();
				invokeHook("onMount", [instance]);
				if (instance.props.animation && getIsDefaultRenderFn()) onTransitionedIn(duration, function() {
					instance.state.isShown = true;
					invokeHook("onShown", [instance]);
				});
			};
			mount();
		}
		function hide() {
			var isAlreadyHidden = !instance.state.isVisible;
			var isDestroyed = instance.state.isDestroyed;
			var isDisabled = !instance.state.isEnabled;
			var duration = getValueAtIndexOrReturn(instance.props.duration, 1, defaultProps.duration);
			if (isAlreadyHidden || isDestroyed || isDisabled) return;
			invokeHook("onHide", [instance], false);
			if (instance.props.onHide(instance) === false) return;
			instance.state.isVisible = false;
			instance.state.isShown = false;
			ignoreOnFirstUpdate = false;
			isVisibleFromClick = false;
			if (getIsDefaultRenderFn()) popper.style.visibility = "hidden";
			cleanupInteractiveMouseListeners();
			removeDocumentPress();
			handleStyles(true);
			if (getIsDefaultRenderFn()) {
				var _getDefaultTemplateCh4 = getDefaultTemplateChildren(), box = _getDefaultTemplateCh4.box, content = _getDefaultTemplateCh4.content;
				if (instance.props.animation) {
					setTransitionDuration([box, content], duration);
					setVisibilityState([box, content], "hidden");
				}
			}
			handleAriaContentAttribute();
			handleAriaExpandedAttribute();
			if (instance.props.animation) {
				if (getIsDefaultRenderFn()) onTransitionedOut(duration, instance.unmount);
			} else instance.unmount();
		}
		function hideWithInteractivity(event) {
			getDocument().addEventListener("mousemove", debouncedOnMouseMove);
			pushIfUnique(mouseMoveListeners, debouncedOnMouseMove);
			debouncedOnMouseMove(event);
		}
		function unmount() {
			if (instance.state.isVisible) instance.hide();
			if (!instance.state.isMounted) return;
			destroyPopperInstance();
			getNestedPopperTree().forEach(function(nestedPopper) {
				nestedPopper._tippy.unmount();
			});
			if (popper.parentNode) popper.parentNode.removeChild(popper);
			mountedInstances = mountedInstances.filter(function(i) {
				return i !== instance;
			});
			instance.state.isMounted = false;
			invokeHook("onHidden", [instance]);
		}
		function destroy() {
			if (instance.state.isDestroyed) return;
			instance.clearDelayTimeouts();
			instance.unmount();
			removeListeners();
			delete reference._tippy;
			instance.state.isDestroyed = true;
			invokeHook("onDestroy", [instance]);
		}
	}
	function tippy(targets, optionalProps) {
		if (optionalProps === void 0) optionalProps = {};
		var plugins = defaultProps.plugins.concat(optionalProps.plugins || []);
		bindGlobalEventListeners();
		var passedProps = Object.assign({}, optionalProps, { plugins });
		var instances = getArrayOfElements(targets).reduce(function(acc, reference) {
			var instance = reference && createTippy(reference, passedProps);
			if (instance) acc.push(instance);
			return acc;
		}, []);
		return isElement(targets) ? instances[0] : instances;
	}
	tippy.defaultProps = defaultProps;
	tippy.setDefaultProps = setDefaultProps;
	tippy.currentInput = currentInput;
	Object.assign({}, applyStyles_default, { effect: function effect(_ref) {
		var state = _ref.state;
		var initialStyles = {
			popper: {
				position: state.options.strategy,
				left: "0",
				top: "0",
				margin: "0"
			},
			arrow: { position: "absolute" },
			reference: {}
		};
		Object.assign(state.elements.popper.style, initialStyles.popper);
		state.styles = initialStyles;
		if (state.elements.arrow) Object.assign(state.elements.arrow.style, initialStyles.arrow);
	} });
	tippy.setDefaultProps({ render });
	// src/public-js/modules-core/tooltips.js
	var initTippy = () => {
		tippy("[data-toggle=\"anwp-sl-tooltip\"]", {
			arrow: true,
			zIndex: 100600,
			ignoreAttributes: true,
			content: (ref) => (ref.getAttribute("data-tippy-content") || "").trim()
		});
	};
	var initTooltips = function() {
		initTippy();
		window.anwpSLHooks.addAction("do.initTooltips", "anwp-sl", initTippy);
	};
	// src/public-js/modules-core/gameCards.js
	var l10n$2 = window.AnWPSL;
	var cachedGameCards = {};
	var controller = new AbortController();
	var signal = controller.signal;
	var activeRequest = false;
	var initGameCardTippy = function() {
		tippy("[data-anwp-sl-game-card-tooltip]", {
			theme: "light-border",
			interactive: true,
			allowHTML: true,
			ignoreAttributes: true,
			placement: "top",
			content: "<img class=\"m-3\" src=\"" + l10n$2.spinner_url + "\">",
			onShow(instance) {
				const gameId = instance.reference.dataset.gameId;
				if (cachedGameCards[gameId]) instance.setContent(cachedGameCards[gameId]);
				else {
					if (activeRequest) {
						controller.abort();
						controller = new AbortController();
						signal = controller.signal;
					}
					activeRequest = true;
					fetch(l10n$2.rest_root + "sports-leagues/public/game/get-game-tooltip-core/" + gameId + "/", { signal }).then((response) => response.ok ? response.json() : response.json().then((l) => {
						throw new Error(l.message);
					})).then((responseData) => {
						if (responseData && responseData.html) {
							cachedGameCards[gameId] = responseData.html;
							instance.setContent(cachedGameCards[gameId]);
						}
					}).catch((err) => "AbortError" === err.name || console.error(err)).finally(() => activeRequest = false);
				}
			}
		});
	};
	// src/public-js/modules-core/videoPlayers.js
	var initVideoPlayers = () => {
		if ("undefined" === typeof Plyr || !document.querySelectorAll(".anwp-sl-video-player").length) return;
		const local = window.AnWPSL && window.AnWPSL.plyr_url;
		Plyr.setup(".anwp-sl-video-player", {
			...local ? {
				iconUrl: local + "plyr.svg",
				blankVideo: local + "blank.mp4"
			} : {},
			youtube: {
				noCookie: true,
				rel: 0,
				showinfo: 0,
				iv_load_policy: 3,
				modestbranding: 1
			}
		});
	};
	// node_modules/js-cookie/dist/js.cookie.mjs
	/*! js-cookie v3.0.5 | MIT */
	function assign(target) {
		for (var i = 1; i < arguments.length; i++) {
			var source = arguments[i];
			for (var key in source) target[key] = source[key];
		}
		return target;
	}
	var defaultConverter = {
		read: function(value) {
			if (value[0] === "\"") value = value.slice(1, -1);
			return value.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
		},
		write: function(value) {
			return encodeURIComponent(value).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent);
		}
	};
	function init(converter, defaultAttributes) {
		function set(name, value, attributes) {
			if (typeof document === "undefined") return;
			attributes = assign({}, defaultAttributes, attributes);
			if (typeof attributes.expires === "number") attributes.expires = new Date(Date.now() + attributes.expires * 864e5);
			if (attributes.expires) attributes.expires = attributes.expires.toUTCString();
			name = encodeURIComponent(name).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
			var stringifiedAttributes = "";
			for (var attributeName in attributes) {
				if (!attributes[attributeName]) continue;
				stringifiedAttributes += "; " + attributeName;
				if (attributes[attributeName] === true) continue;
				stringifiedAttributes += "=" + attributes[attributeName].split(";")[0];
			}
			return document.cookie = name + "=" + converter.write(value, name) + stringifiedAttributes;
		}
		function get(name) {
			if (typeof document === "undefined" || arguments.length && !name) return;
			var cookies = document.cookie ? document.cookie.split("; ") : [];
			var jar = {};
			for (var i = 0; i < cookies.length; i++) {
				var parts = cookies[i].split("=");
				var value = parts.slice(1).join("=");
				try {
					var found = decodeURIComponent(parts[0]);
					jar[found] = converter.read(value, found);
					if (name === found) break;
				} catch (e) {}
			}
			return name ? jar[name] : jar;
		}
		return Object.create({
			set,
			get,
			remove: function(name, attributes) {
				set(name, "", assign({}, attributes, { expires: -1 }));
			},
			withAttributes: function(attributes) {
				return init(this.converter, assign({}, this.attributes, attributes));
			},
			withConverter: function(converter) {
				return init(assign({}, this.converter, converter), this.attributes);
			}
		}, {
			attributes: { value: Object.freeze(defaultAttributes) },
			converter: { value: Object.freeze(converter) }
		});
	}
	var api = init(defaultConverter, { path: "/" });
	// src/public-js/modules-core/stadiumMap.js
	/**
	* Venue page map: Leaflet + OpenStreetMap tiles (0.15.0 5d.2b).
	*
	* Tile URL, attribution and max zoom come from the template (Sports_Leagues_Venue_Map, which also
	* lists the OSMF tile rules this must keep: the attribution control stays visible, no prefetching,
	* no Referrer-Policy on the tile layer).
	*/
	var initStadiumMap = function() {
		const mapWrapper = document.querySelector("#map--venue");
		if (mapWrapper && window.L && !mapWrapper.dataset.slMapReady) {
			const position = [parseFloat(mapWrapper.dataset.lat), parseFloat(mapWrapper.dataset.longitude)];
			if (Number.isFinite(position[0]) && Number.isFinite(position[1])) {
				mapWrapper.dataset.slMapReady = "1";
				const map = window.L.map(mapWrapper, { scrollWheelZoom: false }).setView(position, 16);
				map.attributionControl.setPrefix("<a href=\"https://leafletjs.com\">Leaflet</a>");
				window.L.tileLayer(mapWrapper.dataset.tiles, {
					maxZoom: parseInt(mapWrapper.dataset.maxZoom, 10) || 19,
					attribution: mapWrapper.dataset.attribution
				}).addTo(map);
				window.L.marker(position, { keyboard: false }).addTo(map);
			}
		}
		if (document.querySelector("#anwp-sl-map-consent-allow")) document.querySelector("#anwp-sl-map-consent-allow").addEventListener("click", (event) => {
			api.set("__sl_map_consent_allow", "yes");
			event.preventDefault();
			location.reload();
			event.target.disabled = true;
		});
	};
	// src/public-js/modules-core/justifiedGallery.js
	var initJustifiedGallery = () => {
		if (document.querySelectorAll(".anwp-sl-justified-gallery").length && "undefined" !== typeof fjGallery) {
			fjGallery(document.querySelectorAll(".anwp-sl-justified-gallery"), {
				itemSelector: ".anwp-sl-justified-gallery-item",
				rowHeight: 220
			});
			baguetteBox.run(".anwp-sl-justified-gallery");
		}
	};
	// node_modules/easytimer.js/dist/easytimer.js
	var require_easytimer = /* @__PURE__ */ __commonJSMin(((exports, module, this$3) => {
		/**
		* easytimer.js
		* Generated: 2023-08-28
		* Version: 4.6.0
		*/
		(function(global, factory) {
			typeof exports === "object" && typeof module !== "undefined" ? factory(exports) : typeof define === "function" && define.amd ? define(["exports"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.easytimer = {}));
		})(this$3, (function(exports) {
			"use strict";
			function ownKeys(e, r) {
				var t = Object.keys(e);
				if (Object.getOwnPropertySymbols) {
					var o = Object.getOwnPropertySymbols(e);
					r && (o = o.filter(function(r) {
						return Object.getOwnPropertyDescriptor(e, r).enumerable;
					})), t.push.apply(t, o);
				}
				return t;
			}
			function _objectSpread2(e) {
				for (var r = 1; r < arguments.length; r++) {
					var t = null != arguments[r] ? arguments[r] : {};
					r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
						_defineProperty(e, r, t[r]);
					}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
						Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
					});
				}
				return e;
			}
			function _typeof(o) {
				"@babel/helpers - typeof";
				return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
					return typeof o;
				} : function(o) {
					return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
				}, _typeof(o);
			}
			function _defineProperty(obj, key, value) {
				key = _toPropertyKey(key);
				if (key in obj) Object.defineProperty(obj, key, {
					value,
					enumerable: true,
					configurable: true,
					writable: true
				});
				else obj[key] = value;
				return obj;
			}
			function _toPrimitive(input, hint) {
				if (typeof input !== "object" || input === null) return input;
				var prim = input[Symbol.toPrimitive];
				if (prim !== void 0) {
					var res = prim.call(input, hint || "default");
					if (typeof res !== "object") return res;
					throw new TypeError("@@toPrimitive must return a primitive value.");
				}
				return (hint === "string" ? String : Number)(input);
			}
			function _toPropertyKey(arg) {
				var key = _toPrimitive(arg, "string");
				return typeof key === "symbol" ? key : String(key);
			}
			function leftPadding(string, padLength, character) {
				var i;
				var characters = "";
				string = typeof string === "number" ? String(string) : string;
				if (string.length > padLength) return string;
				for (i = 0; i < padLength; i = i + 1) characters += String(character);
				return (characters + string).slice(-characters.length);
			}
			function TimeCounter() {
				this.reset();
			}
			/**
			* [toString convert the counted values on a string]
			* @param  {array} units           [array with the units to display]
			* @param  {string} separator       [separator of the units]
			* @param  {number} leftZeroPadding [number of zero padding]
			* @return {string}                 [result string]
			*/
			TimeCounter.prototype.toString = function() {
				var units = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [
					"hours",
					"minutes",
					"seconds"
				];
				var separator = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ":";
				var leftZeroPadding = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 2;
				units = units || [
					"hours",
					"minutes",
					"seconds"
				];
				separator = separator || ":";
				leftZeroPadding = leftZeroPadding || 2;
				var arrayTime = [];
				var i = 0;
				for (; i < units.length; i = i + 1) if (this[units[i]] !== void 0) {
					if (units[i] === "secondTenths") arrayTime.push(this[units[i]]);
					else arrayTime.push(leftPadding(this[units[i]], leftZeroPadding, "0"));
				}
				return arrayTime.join(separator);
			};
			/**
			* [reset reset counter]
			*/
			TimeCounter.prototype.reset = function() {
				this.secondTenths = 0;
				this.seconds = 0;
				this.minutes = 0;
				this.hours = 0;
				this.days = 0;
			};
			function EventEmitter() {
				this.events = {};
			}
			EventEmitter.prototype.on = function(event, listener) {
				var _this = this;
				if (!Array.isArray(this.events[event])) this.events[event] = [];
				this.events[event].push(listener);
				return function() {
					return _this.removeListener(event, listener);
				};
			};
			EventEmitter.prototype.removeListener = function(event, listener) {
				if (Array.isArray(this.events[event])) {
					var eventIndex = this.events[event].indexOf(listener);
					if (eventIndex > -1) this.events[event].splice(eventIndex, 1);
				}
			};
			EventEmitter.prototype.removeAllListeners = function(event) {
				if (!event) this.events = {};
				else if (Array.isArray(this.events[event])) this.events[event] = [];
			};
			EventEmitter.prototype.emit = function(event) {
				var _this2 = this;
				for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) args[_key - 1] = arguments[_key];
				if (Array.isArray(this.events[event])) this.events[event].forEach(function(listener) {
					return listener.apply(_this2, args);
				});
			};
			var SECOND_TENTHS_PER_SECOND = 10;
			var SECONDS_PER_MINUTE = 60;
			var MINUTES_PER_HOUR = 60;
			var HOURS_PER_DAY = 24;
			var SECOND_TENTHS_POSITION = 0;
			var SECONDS_POSITION = 1;
			var MINUTES_POSITION = 2;
			var HOURS_POSITION = 3;
			var DAYS_POSITION = 4;
			var SECOND_TENTHS = "secondTenths";
			var SECONDS = "seconds";
			var MINUTES = "minutes";
			var HOURS = "hours";
			var DAYS = "days";
			var VALID_INPUT_VALUES = [
				SECOND_TENTHS,
				SECONDS,
				MINUTES,
				HOURS,
				DAYS
			];
			var unitsInMilliseconds = {
				secondTenths: 100,
				seconds: 1e3,
				minutes: 6e4,
				hours: 36e5,
				days: 864e5
			};
			var groupedUnits = {
				secondTenths: SECOND_TENTHS_PER_SECOND,
				seconds: SECONDS_PER_MINUTE,
				minutes: MINUTES_PER_HOUR,
				hours: HOURS_PER_DAY
			};
			function mod(number, module) {
				return (number % module + module) % module;
			}
			/**
			* [Timer Timer/Chronometer/Countdown compatible with AMD and NodeJS.
			* Can update time values with different time intervals: tenth of seconds,
			* seconds, minutes and hours.]
			*/
			function Timer() {
				var defaultParams = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
				var counters = new TimeCounter();
				var totalCounters = new TimeCounter();
				var intervalId;
				var eventEmitter = new EventEmitter();
				var running = false;
				var paused = false;
				var precision;
				var timerTypeFactor;
				var customCallback;
				var timerConfig = {};
				var currentParams;
				var targetValues;
				var startValues;
				var countdown;
				var startingDate;
				var targetDate;
				var eventData = { detail: { timer: this } };
				setParams(defaultParams);
				function updateCounters(precision, roundedValue) {
					var unitsPerGroup = groupedUnits[precision];
					totalCounters[precision] = roundedValue;
					if (precision === DAYS) counters[precision] = Math.abs(roundedValue);
					else if (roundedValue >= 0) counters[precision] = mod(roundedValue, unitsPerGroup);
					else counters[precision] = mod(unitsPerGroup - mod(roundedValue, unitsPerGroup), unitsPerGroup);
				}
				function updateDays(value) {
					return updateUnitByPrecision(value, DAYS);
				}
				function updateHours(value) {
					return updateUnitByPrecision(value, HOURS);
				}
				function updateMinutes(value) {
					return updateUnitByPrecision(value, MINUTES);
				}
				function updateSeconds(value) {
					return updateUnitByPrecision(value, SECONDS);
				}
				function updateSecondTenths(value) {
					return updateUnitByPrecision(value, SECOND_TENTHS);
				}
				function updateUnitByPrecision(value, precision) {
					var previousValue = totalCounters[precision];
					updateCounters(precision, calculateIntegerUnitQuotient(value, unitsInMilliseconds[precision]));
					return totalCounters[precision] !== previousValue;
				}
				function stopTimerAndResetCounters() {
					stopTimer();
					resetCounters();
				}
				function stopTimer() {
					clearInterval(intervalId);
					intervalId = void 0;
					running = false;
					paused = false;
				}
				function setParamsAndStartTimer(params) {
					if (!isPaused()) setParams(params);
					else {
						startingDate = calculateStartingDate();
						targetValues = setTarget(currentParams.target);
					}
					startTimer();
				}
				function startTimer() {
					var interval = unitsInMilliseconds[precision];
					if (isTargetAchieved(roundTimestamp(Date.now()))) return;
					intervalId = setInterval(updateTimerAndDispatchEvents, interval);
					running = true;
					paused = false;
				}
				function calculateStartingDate() {
					return roundTimestamp(Date.now()) - totalCounters.secondTenths * unitsInMilliseconds[SECOND_TENTHS] * timerTypeFactor;
				}
				function updateTimerAndDispatchEvents() {
					var currentTime = roundTimestamp(Date.now());
					dispatchEvents(updateTimer());
					customCallback(eventData.detail.timer);
					if (isTargetAchieved(currentTime)) {
						stop();
						dispatchEvent("targetAchieved", eventData);
					}
				}
				function updateTimer() {
					var currentTime = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : roundTimestamp(Date.now());
					var elapsedTime = timerTypeFactor > 0 ? currentTime - startingDate : startingDate - currentTime;
					var valuesUpdated = {};
					valuesUpdated[SECOND_TENTHS] = updateSecondTenths(elapsedTime);
					valuesUpdated[SECONDS] = updateSeconds(elapsedTime);
					valuesUpdated[MINUTES] = updateMinutes(elapsedTime);
					valuesUpdated[HOURS] = updateHours(elapsedTime);
					valuesUpdated[DAYS] = updateDays(elapsedTime);
					return valuesUpdated;
				}
				function roundTimestamp(timestamp) {
					return Math.floor(timestamp / unitsInMilliseconds[precision]) * unitsInMilliseconds[precision];
				}
				function dispatchEvents(valuesUpdated) {
					if (valuesUpdated[SECOND_TENTHS]) dispatchEvent("secondTenthsUpdated", eventData);
					if (valuesUpdated[SECONDS]) dispatchEvent("secondsUpdated", eventData);
					if (valuesUpdated[MINUTES]) dispatchEvent("minutesUpdated", eventData);
					if (valuesUpdated[HOURS]) dispatchEvent("hoursUpdated", eventData);
					if (valuesUpdated[DAYS]) dispatchEvent("daysUpdated", eventData);
				}
				function isTargetAchieved(currentDate) {
					return targetValues instanceof Array && currentDate >= targetDate;
				}
				function resetCounters() {
					counters.reset();
					totalCounters.reset();
				}
				function setParams(params) {
					params = params || {};
					precision = checkPrecision(params.precision);
					customCallback = typeof params.callback === "function" ? params.callback : function() {};
					countdown = params.countdown === true;
					timerTypeFactor = countdown === true ? -1 : 1;
					if (_typeof(params.startValues) === "object") setStartValues(params.startValues);
					else startValues = null;
					startingDate = calculateStartingDate();
					updateTimer();
					if (_typeof(params.target) === "object") targetValues = setTarget(params.target);
					else if (countdown) {
						params.target = { seconds: 0 };
						targetValues = setTarget(params.target);
					} else targetValues = null;
					timerConfig = {
						precision,
						callback: customCallback,
						countdown: _typeof(params) === "object" && params.countdown === true,
						target: targetValues,
						startValues
					};
					currentParams = params;
				}
				function checkPrecision(precision) {
					precision = typeof precision === "string" ? precision : SECONDS;
					if (!isValidInputValue(precision)) throw new Error("Error in precision parameter: ".concat(precision, " is not a valid value"));
					return precision;
				}
				function isValidInputValue(value) {
					return VALID_INPUT_VALUES.indexOf(value) >= 0;
				}
				function configInputValues(inputValues) {
					var values;
					if (_typeof(inputValues) === "object") {
						if (inputValues instanceof Array) {
							if (inputValues.length !== 5) throw new Error("Array size not valid");
							values = inputValues;
						} else {
							for (var value in inputValues) if (VALID_INPUT_VALUES.indexOf(value) < 0) throw new Error("Error in startValues or target parameter: ".concat(value, " is not a valid input value"));
							values = [
								inputValues.secondTenths || 0,
								inputValues.seconds || 0,
								inputValues.minutes || 0,
								inputValues.hours || 0,
								inputValues.days || 0
							];
						}
					}
					values = values.map(function(value) {
						return parseInt(value, 10);
					});
					var secondTenths = values[SECOND_TENTHS_POSITION];
					var seconds = values[SECONDS_POSITION] + calculateIntegerUnitQuotient(secondTenths, SECOND_TENTHS_PER_SECOND);
					var minutes = values[MINUTES_POSITION] + calculateIntegerUnitQuotient(seconds, SECONDS_PER_MINUTE);
					var hours = values[HOURS_POSITION] + calculateIntegerUnitQuotient(minutes, MINUTES_PER_HOUR);
					var days = values[DAYS_POSITION] + calculateIntegerUnitQuotient(hours, HOURS_PER_DAY);
					values[SECOND_TENTHS_POSITION] = secondTenths % SECOND_TENTHS_PER_SECOND;
					values[SECONDS_POSITION] = seconds % SECONDS_PER_MINUTE;
					values[MINUTES_POSITION] = minutes % MINUTES_PER_HOUR;
					values[HOURS_POSITION] = hours % HOURS_PER_DAY;
					values[DAYS_POSITION] = days;
					return values;
				}
				function calculateIntegerUnitQuotient(unit, divisor) {
					var quotient = unit / divisor;
					return quotient < 0 ? Math.ceil(quotient) : Math.floor(quotient);
				}
				function setTarget(inputTarget) {
					if (!inputTarget) return;
					targetValues = configInputValues(inputTarget);
					var targetCounter = calculateTotalCounterFromValues(targetValues);
					targetDate = startingDate + targetCounter.secondTenths * unitsInMilliseconds[SECOND_TENTHS] * timerTypeFactor;
					return targetValues;
				}
				function setStartValues(inputStartValues) {
					startValues = configInputValues(inputStartValues);
					counters.secondTenths = startValues[SECOND_TENTHS_POSITION];
					counters.seconds = startValues[SECONDS_POSITION];
					counters.minutes = startValues[MINUTES_POSITION];
					counters.hours = startValues[HOURS_POSITION];
					counters.days = startValues[DAYS_POSITION];
					totalCounters = calculateTotalCounterFromValues(startValues, totalCounters);
				}
				function calculateTotalCounterFromValues(values, outputCounter) {
					var total = outputCounter || {};
					total.days = values[DAYS_POSITION];
					total.hours = total.days * HOURS_PER_DAY + values[HOURS_POSITION];
					total.minutes = total.hours * MINUTES_PER_HOUR + values[MINUTES_POSITION];
					total.seconds = total.minutes * SECONDS_PER_MINUTE + values[SECONDS_POSITION];
					total.secondTenths = total.seconds * SECOND_TENTHS_PER_SECOND + values[[SECOND_TENTHS_POSITION]];
					return total;
				}
				/**
				* [stop stops the timer and resets the counters. Dispatch stopped event]
				*/
				function stop() {
					stopTimerAndResetCounters();
					dispatchEvent("stopped", eventData);
				}
				/**
				* [stop stops and starts the timer. Dispatch stopped event]
				*/
				function reset() {
					stopTimerAndResetCounters();
					setParamsAndStartTimer(currentParams);
					dispatchEvent("reset", eventData);
				}
				/**
				* [start starts the timer configured by the params object. Dispatch started event]
				* @param  {object} params [Configuration parameters]
				*/
				function start() {
					var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
					params = _objectSpread2(_objectSpread2({}, defaultParams), params);
					if (isRunning()) return;
					setParamsAndStartTimer(params);
					dispatchEvent("started", eventData);
				}
				/**
				* [pause stops the timer without resetting the counters. The timer it can be restarted with start function.
				* Dispatch paused event]
				* @return {type} [description]
				*/
				function pause() {
					stopTimer();
					paused = true;
					dispatchEvent("paused", eventData);
				}
				/**
				* [addEventListener Adds event listener to the timer]
				* @param {string} eventType      [event to listen]
				* @param {function} listener   [the event listener function]
				*/
				function addEventListener(eventType, listener) {
					eventEmitter.on(eventType, listener);
				}
				/**
				* [removeEventListener Removes event listener to the timer]
				* @param  {string} eventType    [event to remove listener]
				* @param  {function} listener [listener to remove]
				*/
				function removeEventListener(eventType, listener) {
					eventEmitter.removeListener(eventType, listener);
				}
				/**
				* [removeAllEventListeners Removes all events listeners for the given type, no type to remove all types]
				* @param  {string} [eventType]  [event to remove listener]
				*/
				function removeAllEventListeners(eventType) {
					eventEmitter.removeAllListeners(eventType);
				}
				/**
				* [dispatchEvent dispatches an event]
				* @param  {string} eventType [event to dispatch]
				* @param data
				*/
				function dispatchEvent(eventType, data) {
					eventEmitter.emit(eventType, data);
				}
				/**
				* [isRunning return true if the timer is running]
				* @return {Boolean}
				*/
				function isRunning() {
					return running;
				}
				/**
				* [isPaused returns true if the timer is paused]
				* @return {Boolean}
				*/
				function isPaused() {
					return paused;
				}
				/**
				* [getTimeValues returns the counter with the current timer values]
				* @return {TimeCounter}
				*/
				function getTimeValues() {
					return counters;
				}
				/**
				* [getTotalTimeValues returns the counter with the current timer total values]
				* @return {TimeCounter}
				*/
				function getTotalTimeValues() {
					return totalCounters;
				}
				/**
				* [getConfig returns the configuration parameters]
				* @return {type}
				*/
				function getConfig() {
					return timerConfig;
				}
				/**
				* Public API
				* Definition of Timer instance public functions
				*/
				if (typeof this !== "undefined") {
					this.start = start;
					this.pause = pause;
					this.stop = stop;
					this.reset = reset;
					this.isRunning = isRunning;
					this.isPaused = isPaused;
					this.getTimeValues = getTimeValues;
					this.getTotalTimeValues = getTotalTimeValues;
					this.getConfig = getConfig;
					this.addEventListener = addEventListener;
					this.on = addEventListener;
					this.removeEventListener = removeEventListener;
					this.removeAllEventListeners = removeAllEventListeners;
					this.off = removeEventListener;
				}
			}
			exports.Timer = Timer;
			exports.default = Timer;
			Object.defineProperty(exports, "__esModule", { value: true });
		}));
	}));
	// node_modules/dayjs/dayjs.min.js
	var require_dayjs_min = /* @__PURE__ */ __commonJSMin(((exports, module, this$2) => {
		(function(t, e) {
			"object" == typeof exports && "undefined" != typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define(e) : (t = "undefined" != typeof globalThis ? globalThis : t || self).dayjs = e();
		})(this$2, (function() {
			"use strict";
			var t = 1e3, e = 6e4, n = 36e5, r = "millisecond", i = "second", s = "minute", u = "hour", a = "day", o = "week", c = "month", f = "quarter", h = "year", d = "date", l = "Invalid Date", $ = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, y = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, M = {
				name: "en",
				weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
				months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
				ordinal: function(t) {
					var e = [
						"th",
						"st",
						"nd",
						"rd"
					], n = t % 100;
					return "[" + t + (e[(n - 20) % 10] || e[n] || e[0]) + "]";
				}
			}, m = function(t, e, n) {
				var r = String(t);
				return !r || r.length >= e ? t : "" + Array(e + 1 - r.length).join(n) + t;
			}, v = {
				s: m,
				z: function(t) {
					var e = -t.utcOffset(), n = Math.abs(e), r = Math.floor(n / 60), i = n % 60;
					return (e <= 0 ? "+" : "-") + m(r, 2, "0") + ":" + m(i, 2, "0");
				},
				m: function t(e, n) {
					if (e.date() < n.date()) return -t(n, e);
					var r = 12 * (n.year() - e.year()) + (n.month() - e.month()), i = e.clone().add(r, c), s = n - i < 0, u = e.clone().add(r + (s ? -1 : 1), c);
					return +(-(r + (n - i) / (s ? i - u : u - i)) || 0);
				},
				a: function(t) {
					return t < 0 ? Math.ceil(t) || 0 : Math.floor(t);
				},
				p: function(t) {
					return {
						M: c,
						y: h,
						w: o,
						d: a,
						D: d,
						h: u,
						m: s,
						s: i,
						ms: r,
						Q: f
					}[t] || String(t || "").toLowerCase().replace(/s$/, "");
				},
				u: function(t) {
					return void 0 === t;
				}
			}, g = "en", D = {};
			D[g] = M;
			var p = "$isDayjsObject", S = function(t) {
				return t instanceof _ || !(!t || !t[p]);
			}, w = function t(e, n, r) {
				var i;
				if (!e) return g;
				if ("string" == typeof e) {
					var s = e.toLowerCase();
					D[s] && (i = s), n && (D[s] = n, i = s);
					var u = e.split("-");
					if (!i && u.length > 1) return t(u[0]);
				} else {
					var a = e.name;
					D[a] = e, i = a;
				}
				return !r && i && (g = i), i || !r && g;
			}, O = function(t, e) {
				if (S(t)) return t.clone();
				var n = "object" == typeof e ? e : {};
				return n.date = t, n.args = arguments, new _(n);
			}, b = v;
			b.l = w, b.i = S, b.w = function(t, e) {
				return O(t, {
					locale: e.$L,
					utc: e.$u,
					x: e.$x,
					$offset: e.$offset
				});
			};
			var _ = function() {
				function M(t) {
					this.$L = w(t.locale, null, !0), this.parse(t), this.$x = this.$x || t.x || {}, this[p] = !0;
				}
				var m = M.prototype;
				return m.parse = function(t) {
					this.$d = function(t) {
						var e = t.date, n = t.utc;
						if (null === e) return /* @__PURE__ */ new Date(NaN);
						if (b.u(e)) return /* @__PURE__ */ new Date();
						if (e instanceof Date) return new Date(e);
						if ("string" == typeof e && !/Z$/i.test(e)) {
							var r = e.match($);
							if (r) {
								var i = r[2] - 1 || 0, s = (r[7] || "0").substring(0, 3);
								return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, s)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, s);
							}
						}
						return new Date(e);
					}(t), this.init();
				}, m.init = function() {
					var t = this.$d;
					this.$y = t.getFullYear(), this.$M = t.getMonth(), this.$D = t.getDate(), this.$W = t.getDay(), this.$H = t.getHours(), this.$m = t.getMinutes(), this.$s = t.getSeconds(), this.$ms = t.getMilliseconds();
				}, m.$utils = function() {
					return b;
				}, m.isValid = function() {
					return !(this.$d.toString() === l);
				}, m.isSame = function(t, e) {
					var n = O(t);
					return this.startOf(e) <= n && n <= this.endOf(e);
				}, m.isAfter = function(t, e) {
					return O(t) < this.startOf(e);
				}, m.isBefore = function(t, e) {
					return this.endOf(e) < O(t);
				}, m.$g = function(t, e, n) {
					return b.u(t) ? this[e] : this.set(n, t);
				}, m.unix = function() {
					return Math.floor(this.valueOf() / 1e3);
				}, m.valueOf = function() {
					return this.$d.getTime();
				}, m.startOf = function(t, e) {
					var n = this, r = !!b.u(e) || e, f = b.p(t), l = function(t, e) {
						var i = b.w(n.$u ? Date.UTC(n.$y, e, t) : new Date(n.$y, e, t), n);
						return r ? i : i.endOf(a);
					}, $ = function(t, e) {
						return b.w(n.toDate()[t].apply(n.toDate("s"), (r ? [
							0,
							0,
							0,
							0
						] : [
							23,
							59,
							59,
							999
						]).slice(e)), n);
					}, y = this.$W, M = this.$M, m = this.$D, v = "set" + (this.$u ? "UTC" : "");
					switch (f) {
						case h: return r ? l(1, 0) : l(31, 11);
						case c: return r ? l(1, M) : l(0, M + 1);
						case o:
							var g = this.$locale().weekStart || 0, D = (y < g ? y + 7 : y) - g;
							return l(r ? m - D : m + (6 - D), M);
						case a:
						case d: return $(v + "Hours", 0);
						case u: return $(v + "Minutes", 1);
						case s: return $(v + "Seconds", 2);
						case i: return $(v + "Milliseconds", 3);
						default: return this.clone();
					}
				}, m.endOf = function(t) {
					return this.startOf(t, !1);
				}, m.$set = function(t, e) {
					var n, o = b.p(t), f = "set" + (this.$u ? "UTC" : ""), l = (n = {}, n[a] = f + "Date", n[d] = f + "Date", n[c] = f + "Month", n[h] = f + "FullYear", n[u] = f + "Hours", n[s] = f + "Minutes", n[i] = f + "Seconds", n[r] = f + "Milliseconds", n)[o], $ = o === a ? this.$D + (e - this.$W) : e;
					if (o === c || o === h) {
						var y = this.clone().set(d, 1);
						y.$d[l]($), y.init(), this.$d = y.set(d, Math.min(this.$D, y.daysInMonth())).$d;
					} else l && this.$d[l]($);
					return this.init(), this;
				}, m.set = function(t, e) {
					return this.clone().$set(t, e);
				}, m.get = function(t) {
					return this[b.p(t)]();
				}, m.add = function(r, f) {
					var d, l = this;
					r = Number(r);
					var $ = b.p(f), y = function(t) {
						var e = O(l);
						return b.w(e.date(e.date() + Math.round(t * r)), l);
					};
					if ($ === c) return this.set(c, this.$M + r);
					if ($ === h) return this.set(h, this.$y + r);
					if ($ === a) return y(1);
					if ($ === o) return y(7);
					var M = (d = {}, d[s] = e, d[u] = n, d[i] = t, d)[$] || 1, m = this.$d.getTime() + r * M;
					return b.w(m, this);
				}, m.subtract = function(t, e) {
					return this.add(-1 * t, e);
				}, m.format = function(t) {
					var e = this, n = this.$locale();
					if (!this.isValid()) return n.invalidDate || l;
					var r = t || "YYYY-MM-DDTHH:mm:ssZ", i = b.z(this), s = this.$H, u = this.$m, a = this.$M, o = n.weekdays, c = n.months, f = n.meridiem, h = function(t, n, i, s) {
						return t && (t[n] || t(e, r)) || i[n].slice(0, s);
					}, d = function(t) {
						return b.s(s % 12 || 12, t, "0");
					}, $ = f || function(t, e, n) {
						var r = t < 12 ? "AM" : "PM";
						return n ? r.toLowerCase() : r;
					};
					return r.replace(y, (function(t, r) {
						return r || function(t) {
							switch (t) {
								case "YY": return String(e.$y).slice(-2);
								case "YYYY": return b.s(e.$y, 4, "0");
								case "M": return a + 1;
								case "MM": return b.s(a + 1, 2, "0");
								case "MMM": return h(n.monthsShort, a, c, 3);
								case "MMMM": return h(c, a);
								case "D": return e.$D;
								case "DD": return b.s(e.$D, 2, "0");
								case "d": return String(e.$W);
								case "dd": return h(n.weekdaysMin, e.$W, o, 2);
								case "ddd": return h(n.weekdaysShort, e.$W, o, 3);
								case "dddd": return o[e.$W];
								case "H": return String(s);
								case "HH": return b.s(s, 2, "0");
								case "h": return d(1);
								case "hh": return d(2);
								case "a": return $(s, u, !0);
								case "A": return $(s, u, !1);
								case "m": return String(u);
								case "mm": return b.s(u, 2, "0");
								case "s": return String(e.$s);
								case "ss": return b.s(e.$s, 2, "0");
								case "SSS": return b.s(e.$ms, 3, "0");
								case "Z": return i;
							}
							return null;
						}(t) || i.replace(":", "");
					}));
				}, m.utcOffset = function() {
					return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
				}, m.diff = function(r, d, l) {
					var $, y = this, M = b.p(d), m = O(r), v = (m.utcOffset() - this.utcOffset()) * e, g = this - m, D = function() {
						return b.m(y, m);
					};
					switch (M) {
						case h:
							$ = D() / 12;
							break;
						case c:
							$ = D();
							break;
						case f:
							$ = D() / 3;
							break;
						case o:
							$ = (g - v) / 6048e5;
							break;
						case a:
							$ = (g - v) / 864e5;
							break;
						case u:
							$ = g / n;
							break;
						case s:
							$ = g / e;
							break;
						case i:
							$ = g / t;
							break;
						default: $ = g;
					}
					return l ? $ : b.a($);
				}, m.daysInMonth = function() {
					return this.endOf(c).$D;
				}, m.$locale = function() {
					return D[this.$L];
				}, m.locale = function(t, e) {
					if (!t) return this.$L;
					var n = this.clone(), r = w(t, e, !0);
					return r && (n.$L = r), n;
				}, m.clone = function() {
					return b.w(this.$d, this);
				}, m.toDate = function() {
					return new Date(this.valueOf());
				}, m.toJSON = function() {
					return this.isValid() ? this.toISOString() : null;
				}, m.toISOString = function() {
					return this.$d.toISOString();
				}, m.toString = function() {
					return this.$d.toUTCString();
				}, M;
			}(), k = _.prototype;
			return O.prototype = k, [
				["$ms", r],
				["$s", i],
				["$m", s],
				["$H", u],
				["$W", a],
				["$M", c],
				["$y", h],
				["$D", d]
			].forEach((function(t) {
				k[t[1]] = function(e) {
					return this.$g(e, t[0], t[1]);
				};
			})), O.extend = function(t, e) {
				return t.$i || (t(e, _, O), t.$i = !0), O;
			}, O.locale = w, O.isDayjs = S, O.unix = function(t) {
				return O(1e3 * t);
			}, O.en = D[g], O.Ls = D, O.p = {}, O;
		}));
	}));
	// node_modules/dayjs/plugin/utc.js
	var require_utc = /* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
		(function(t, i) {
			"object" == typeof exports && "undefined" != typeof module ? module.exports = i() : "function" == typeof define && define.amd ? define(i) : (t = "undefined" != typeof globalThis ? globalThis : t || self).dayjs_plugin_utc = i();
		})(this$1, (function() {
			"use strict";
			var t = "minute", i = /[+-]\d\d(?::?\d\d)?/g, e = /([+-]|\d\d)/g;
			return function(s, f, n) {
				var u = f.prototype;
				n.utc = function(t) {
					return new f({
						date: t,
						utc: !0,
						args: arguments
					});
				}, u.utc = function(i) {
					var e = n(this.toDate(), {
						locale: this.$L,
						utc: !0
					});
					return i ? e.add(this.utcOffset(), t) : e;
				}, u.local = function() {
					return n(this.toDate(), {
						locale: this.$L,
						utc: !1
					});
				};
				var r = u.parse;
				u.parse = function(t) {
					t.utc && (this.$u = !0), this.$utils().u(t.$offset) || (this.$offset = t.$offset), r.call(this, t);
				};
				var o = u.init;
				u.init = function() {
					if (this.$u) {
						var t = this.$d;
						this.$y = t.getUTCFullYear(), this.$M = t.getUTCMonth(), this.$D = t.getUTCDate(), this.$W = t.getUTCDay(), this.$H = t.getUTCHours(), this.$m = t.getUTCMinutes(), this.$s = t.getUTCSeconds(), this.$ms = t.getUTCMilliseconds();
					} else o.call(this);
				};
				var a = u.utcOffset;
				u.utcOffset = function(s, f) {
					var n = this.$utils().u;
					if (n(s)) return this.$u ? 0 : n(this.$offset) ? a.call(this) : this.$offset;
					if ("string" == typeof s && (s = function(t) {
						void 0 === t && (t = "");
						var s = t.match(i);
						if (!s) return null;
						var f = ("" + s[0]).match(e) || [
							"-",
							0,
							0
						], n = f[0], u = 60 * +f[1] + +f[2];
						return 0 === u ? 0 : "+" === n ? u : -u;
					}(s), null === s)) return this;
					var u = Math.abs(s) <= 16 ? 60 * s : s;
					if (0 === u) return this.utc(f);
					var r = this.clone();
					if (f) return r.$offset = u, r.$u = !1, r;
					var o = this.$u ? this.toDate().getTimezoneOffset() : -1 * this.utcOffset();
					return (r = this.local().add(u + o, t)).$offset = u, r.$x.$localOffset = o, r;
				};
				var h = u.format;
				u.format = function(t) {
					var i = t || (this.$u ? "YYYY-MM-DDTHH:mm:ss[Z]" : "");
					return h.call(this, i);
				}, u.valueOf = function() {
					var t = this.$utils().u(this.$offset) ? 0 : this.$offset + (this.$x.$localOffset || this.$d.getTimezoneOffset());
					return this.$d.valueOf() - 6e4 * t;
				}, u.isUTC = function() {
					return !!this.$u;
				}, u.toISOString = function() {
					return this.toDate().toISOString();
				}, u.toString = function() {
					return this.toDate().toUTCString();
				};
				var l = u.toDate;
				u.toDate = function(t) {
					return "s" === t && this.$offset ? n(this.format("YYYY-MM-DD HH:mm:ss:SSS")).toDate() : l.call(this);
				};
				var c = u.diff;
				u.diff = function(t, i, e) {
					if (t && this.$u === t.$u) return c.call(this, t, i, e);
					var s = this.local(), f = n(t).local();
					return c.call(s, f, i, e);
				};
			};
		}));
	}));
	// src/public-js/modules-core/countdown.js
	var import_easytimer = /* @__PURE__ */ __toESM(require_easytimer());
	var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min());
	var import_utc = /* @__PURE__ */ __toESM(require_utc());
	import_dayjs_min.default.extend(import_utc.default);
	var initCountdown = (currentDocument = document) => {
		if ("undefined" === typeof import_easytimer.default || !currentDocument.querySelectorAll(".anwp-sl-game-countdown:not( .anwp-sl-game-countdown__initialized )").length) return;
		currentDocument.querySelectorAll(".anwp-sl-game-countdown").forEach((el) => {
			const timer = new import_easytimer.default();
			const kickoffTime = (0, import_dayjs_min.default)(el.dataset.gameDatetime);
			if (!kickoffTime.isValid() || "yes" === el.dataset.slInitialized) return;
			el.dataset.slInitialized = "yes";
			let isHidden = true;
			const currentTime = (0, import_dayjs_min.default)();
			const secondsDiff = kickoffTime.diff(currentTime, "seconds");
			timer.addEventListener("secondsUpdated", () => {
				if (isHidden) {
					el.classList.remove("d-none");
					isHidden = false;
				}
				el.querySelector(".anwp-sl-game-countdown__value-days").innerHTML = timer.getTotalTimeValues().days.toString().padStart(2, "0");
				el.querySelector(".anwp-sl-game-countdown__value-hours").innerHTML = timer.getTimeValues().hours.toString().padStart(2, "0");
				el.querySelector(".anwp-sl-game-countdown__value-minutes").innerHTML = timer.getTimeValues().minutes.toString().padStart(2, "0");
				el.querySelector(".anwp-sl-game-countdown__value-seconds").innerHTML = timer.getTimeValues().seconds.toString().padStart(2, "0");
			});
			timer.addEventListener("targetAchieved", () => {
				el.classList.add("d-none");
			});
			timer.start({
				precision: "seconds",
				countdown: true,
				startValues: { seconds: secondsDiff }
			});
		});
	};
	// src/public-js/helpers/safeJsonParse.js
	function safeJsonParse(jsonString, returnValue = {}) {
		if (!jsonString || "" === jsonString || "[]" === jsonString || "{}" === jsonString) return returnValue;
		try {
			return JSON.parse(jsonString);
		} catch (e) {
			console.error("JSON Parse error - " + e + "; jsonString - " + jsonString);
			return returnValue;
		}
	}
	// src/public-js/modules-core/fetchSignal.js
	/**
	* Timeout floor for public one-off fetches ( 0.15.0 step 7.14; port of the sports hub's fetch-timeout.js ).
	*
	* A stalled response would otherwise leave a spinner or a loading state up for good. Live polls
	* have their own bound ( modules-pro/pollVisible.js, 12s, tied to the poll cadence ).
	*
	* AbortSignal.timeout() rejects with a TimeoutError, not an AbortError: the modules skip an
	* AbortError ( a superseded request ) and run their normal error path on a TimeoutError, which is
	* what clears the loading state.
	*/
	var FETCH_TIMEOUT = 8e3;
	/**
	* Signal that fires on the timeout, or on the supersede controller's abort as well.
	*
	* AbortSignal.timeout() is Baseline 2022 - used bare. AbortSignal.any() is Baseline 2024: without
	* it a module with a controller keeps the controller's signal, so an older response can never
	* overwrite a newer one; it loses only the timeout.
	*
	* @param {?AbortController} controller Supersede controller, or nothing for a one-shot fetch.
	* @return {AbortSignal} Signal for the fetch init.
	*/
	var fetchSignal = (controller = null) => {
		if (!controller) return AbortSignal.timeout(FETCH_TIMEOUT);
		return AbortSignal.any ? AbortSignal.any([controller.signal, AbortSignal.timeout(FETCH_TIMEOUT)]) : controller.signal;
	};
	// src/public-js/modules-core/loadMore.js
	var l10n$1 = window.AnWPSL;
	var initLoadMore = function() {
		const btnEls = document.querySelectorAll(".anwp-sl-btn__load-more");
		if (!btnEls.length) return false;
		btnEls.forEach((el) => {
			el.addEventListener("click", (e) => {
				e.preventDefault();
				if (el.classList.contains("anwp-sl-btn__load-more--active")) return;
				el.classList.add("anwp-sl-btn__load-more--active", "disabled");
				el.disabled = true;
				const urlParams = {
					loaded: el.dataset.slLoadedQty,
					qty: el.dataset.slGamesPerLoad,
					group: el.dataset.slGroup
				};
				fetch(l10n$1.rest_root + "sports-leagues/public/games/load_more_games?" + new URLSearchParams(Object.assign({}, safeJsonParse(el.dataset.slLoadMore), urlParams)), { signal: fetchSignal() }).then((response) => response.ok ? response.json() : response.json().then((err) => {
					throw new Error(err.message);
				})).then((responseData) => {
					if (responseData && responseData.data) {
						el.closest(".game-list").querySelector(".list-group").insertAdjacentHTML("beforeend", responseData.data.html);
						el.dataset.slLoadedQty = responseData.data.offset;
						el.dataset.slGroup = responseData.data.group;
						if (!responseData.data.next) el.closest(".anwp-sl-btn-wrapper").remove();
						window.anwpSLHooks.doAction("on.games.newLoaded");
					}
				}).catch((err) => console.error(err)).finally(() => {
					el.classList.remove("anwp-sl-btn__load-more--active", "disabled");
					el.disabled = false;
				});
			});
		});
	};
	// src/public-js/modules-core/squadSwitcher.js
	var initSquadSwitcher = function() {
		const btnEls = document.querySelectorAll(".team-subteams__roster");
		if (!btnEls.length) return false;
		btnEls.forEach((el) => {
			el.addEventListener("click", (e) => {
				e.preventDefault();
				if (el.classList.contains("team-subteams__item--active")) return;
				el.closest(".team-subteams").querySelectorAll(".team-subteams__item--active").forEach((i) => i.classList.remove("team-subteams__item--active", "anwp-cursor-default"));
				el.classList.add("team-subteams__item--active", "anwp-cursor-default");
				const currentValue = el.dataset.filterValue;
				el.closest(".roster").querySelectorAll("[data-filter]").forEach((player) => {
					if (player.dataset.filter === currentValue || !currentValue) player.classList.remove("team-subteams__roster-item--hidden");
					else player.classList.add("team-subteams__roster-item--hidden");
				});
			});
		});
	};
	// node_modules/micromodal/dist/micromodal.es.js
	function e(e, t) {
		for (var o = 0; o < t.length; o++) {
			var n = t[o];
			n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n);
		}
	}
	function t(e) {
		return function(e) {
			if (Array.isArray(e)) return o(e);
		}(e) || function(e) {
			if ("undefined" != typeof Symbol && Symbol.iterator in Object(e)) return Array.from(e);
		}(e) || function(e, t) {
			if (!e) return;
			if ("string" == typeof e) return o(e, t);
			var n = Object.prototype.toString.call(e).slice(8, -1);
			"Object" === n && e.constructor && (n = e.constructor.name);
			if ("Map" === n || "Set" === n) return Array.from(e);
			if ("Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return o(e, t);
		}(e) || function() {
			throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
		}();
	}
	function o(e, t) {
		(null == t || t > e.length) && (t = e.length);
		for (var o = 0, n = new Array(t); o < t; o++) n[o] = e[o];
		return n;
	}
	var n;
	var i;
	var a;
	var r;
	var s;
	var l = (n = [
		"a[href]",
		"area[href]",
		"input:not([disabled]):not([type=\"hidden\"]):not([aria-hidden])",
		"select:not([disabled]):not([aria-hidden])",
		"textarea:not([disabled]):not([aria-hidden])",
		"button:not([disabled]):not([aria-hidden])",
		"iframe",
		"object",
		"embed",
		"[contenteditable]",
		"[tabindex]:not([tabindex^=\"-\"])"
	], i = function() {
		function o(e) {
			var n = e.targetModal, i = e.triggers, a = void 0 === i ? [] : i, r = e.onShow, s = void 0 === r ? function() {} : r, l = e.onClose, c = void 0 === l ? function() {} : l, d = e.openTrigger, u = void 0 === d ? "data-micromodal-trigger" : d, f = e.closeTrigger, h = void 0 === f ? "data-micromodal-close" : f, v = e.openClass, g = void 0 === v ? "is-open" : v, m = e.disableScroll, b = void 0 !== m && m, y = e.disableFocus, p = void 0 !== y && y, w = e.awaitCloseAnimation, E = void 0 !== w && w, k = e.awaitOpenAnimation, M = void 0 !== k && k, A = e.debugMode, C = void 0 !== A && A;
			(function(e, t) {
				if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
			})(this, o), this.modal = "string" == typeof n ? document.getElementById(n) : n, this.config = {
				debugMode: C,
				disableScroll: b,
				openTrigger: u,
				closeTrigger: h,
				openClass: g,
				onShow: s,
				onClose: c,
				awaitCloseAnimation: E,
				awaitOpenAnimation: M,
				disableFocus: p
			}, a.length > 0 && this.registerTriggers.apply(this, t(a)), this.onClick = this.onClick.bind(this), this.onKeydown = this.onKeydown.bind(this);
		}
		var i = o, a, r;
		return (a = [
			{
				key: "registerTriggers",
				value: function() {
					for (var e = this, t = arguments.length, o = new Array(t), n = 0; n < t; n++) o[n] = arguments[n];
					o.filter(Boolean).forEach((function(t) {
						t.addEventListener("click", (function(t) {
							return e.showModal(t);
						}));
					}));
				}
			},
			{
				key: "showModal",
				value: function() {
					var e = this, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
					if (this.activeElement = document.activeElement, this.modal.setAttribute("aria-hidden", "false"), this.modal.classList.add(this.config.openClass), this.scrollBehaviour("disable"), this.addEventListeners(), this.config.awaitOpenAnimation) this.modal.addEventListener("animationend", function t() {
						e.modal.removeEventListener("animationend", t, !1), e.setFocusToFirstNode();
					}, !1);
					else this.setFocusToFirstNode();
					this.config.onShow(this.modal, this.activeElement, t);
				}
			},
			{
				key: "closeModal",
				value: function() {
					var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null, t = this.modal;
					if (this.modal.setAttribute("aria-hidden", "true"), this.removeEventListeners(), this.scrollBehaviour("enable"), this.activeElement && this.activeElement.focus && this.activeElement.focus(), this.config.onClose(this.modal, this.activeElement, e), this.config.awaitCloseAnimation) {
						var o = this.config.openClass;
						this.modal.addEventListener("animationend", (function e() {
							t.classList.remove(o), t.removeEventListener("animationend", e, !1);
						}), !1);
					} else t.classList.remove(this.config.openClass);
				}
			},
			{
				key: "closeModalByIdOrElement",
				value: function(e) {
					this.modal = "string" == typeof e ? document.getElementById(e) : e, this.modal && this.closeModal();
				}
			},
			{
				key: "scrollBehaviour",
				value: function(e) {
					if (this.config.disableScroll) {
						var t = document.querySelector("body");
						switch (e) {
							case "enable":
								Object.assign(t.style, { overflow: "" });
								break;
							case "disable": Object.assign(t.style, { overflow: "hidden" });
						}
					}
				}
			},
			{
				key: "addEventListeners",
				value: function() {
					this.modal.addEventListener("touchstart", this.onClick), this.modal.addEventListener("click", this.onClick), document.addEventListener("keydown", this.onKeydown);
				}
			},
			{
				key: "removeEventListeners",
				value: function() {
					this.modal.removeEventListener("touchstart", this.onClick), this.modal.removeEventListener("click", this.onClick), document.removeEventListener("keydown", this.onKeydown);
				}
			},
			{
				key: "onClick",
				value: function(e) {
					(e.target.hasAttribute(this.config.closeTrigger) || e.target.parentNode.hasAttribute(this.config.closeTrigger)) && (e.preventDefault(), e.stopPropagation(), this.closeModal(e));
				}
			},
			{
				key: "onKeydown",
				value: function(e) {
					27 === e.keyCode && this.closeModal(e), 9 === e.keyCode && this.retainFocus(e);
				}
			},
			{
				key: "getFocusableNodes",
				value: function() {
					var e = this.modal.querySelectorAll(n);
					return Array.apply(void 0, t(e));
				}
			},
			{
				key: "setFocusToFirstNode",
				value: function() {
					var e = this;
					if (!this.config.disableFocus) {
						var t = this.getFocusableNodes();
						if (0 !== t.length) {
							var o = t.filter((function(t) {
								return !t.hasAttribute(e.config.closeTrigger);
							}));
							o.length > 0 && o[0].focus(), 0 === o.length && t[0].focus();
						}
					}
				}
			},
			{
				key: "retainFocus",
				value: function(e) {
					var t = this.getFocusableNodes();
					if (0 !== t.length) if (t = t.filter((function(e) {
						return null !== e.offsetParent;
					})), this.modal.contains(document.activeElement)) {
						var o = t.indexOf(document.activeElement);
						e.shiftKey && 0 === o && (t[t.length - 1].focus(), e.preventDefault()), !e.shiftKey && t.length > 0 && o === t.length - 1 && (t[0].focus(), e.preventDefault());
					} else t[0].focus();
				}
			}
		]) && e(i.prototype, a), r && e(i, r), o;
	}(), a = null, r = function(e) {
		if ("string" == typeof id ? !document.getElementById(e) : !e) return console.warn("MicroModal: ❗Seems like you have missed %c'".concat(e, "'"), "background-color: #f8f9fa;color: #50596c;font-weight: bold;", "ID somewhere in your code. Refer example below to resolve it."), console.warn("%cExample:", "background-color: #f8f9fa;color: #50596c;font-weight: bold;", "<div class=\"modal\" id=\"".concat(e, "\"></div>")), !1;
	}, s = function(e, t) {
		if (function(e) {
			e.length <= 0 && (console.warn("MicroModal: ❗Please specify at least one %c'micromodal-trigger'", "background-color: #f8f9fa;color: #50596c;font-weight: bold;", "data attribute."), console.warn("%cExample:", "background-color: #f8f9fa;color: #50596c;font-weight: bold;", "<a href=\"#\" data-micromodal-trigger=\"my-modal\"></a>"));
		}(e), !t) return !0;
		for (var o in t) r(o);
		return !0;
	}, {
		init: function(e) {
			var o = Object.assign({}, { openTrigger: "data-micromodal-trigger" }, e), n = t(document.querySelectorAll("[".concat(o.openTrigger, "]"))), r = function(e, t) {
				var o = [];
				return e.forEach((function(e) {
					var n = e.attributes[t].value;
					void 0 === o[n] && (o[n] = []), o[n].push(e);
				})), o;
			}(n, o.openTrigger);
			if (!0 !== o.debugMode || !1 !== s(n, r)) for (var l in r) {
				var c = r[l];
				o.targetModal = l, o.triggers = t(c), a = new i(o);
			}
		},
		show: function(e, t) {
			var o = t || {};
			o.targetModal = e, !0 === o.debugMode && !1 === r(e) || (a && a.removeEventListeners(), (a = new i(o)).showModal());
		},
		close: function(e) {
			e ? a.closeModalByIdOrElement(e) : a.closeModal();
		}
	});
	"undefined" != typeof window && (window.MicroModal = l);
	// src/public-js/modules-core/statPlayersInModaal.js
	var l10n = window.AnWPSL;
	var initStatPlayersInModaal = (el = document) => {
		if (!el.querySelectorAll(".anwp-sl-modal-stat-players-list").length) return;
		const elWrapper = document.querySelector("#anwp-sl-modal-stat-players__players");
		const elSpinner = document.querySelector("#anwp-sl-modal-stat-players__loader");
		const elLoadMore = document.querySelector("#anwp-sl-modal-stat-players__load-more");
		const fetchStat = () => {
			fetch(l10n.rest_root + "sports-leagues/public/players/get_stat/?" + new URLSearchParams(Object.assign({}, safeJsonParse(elLoadMore.dataset.urlArgs), { loaded: elLoadMore.dataset.loaded })), { signal: fetchSignal() }).then((response) => response.ok ? response.json() : response.json().then((err) => {
				throw new Error(err.message);
			})).then((responseData) => {
				if (responseData && responseData.html) {
					elWrapper.insertAdjacentHTML("beforeend", responseData.html);
					elLoadMore.dataset.loaded = responseData.offset;
					responseData.next ? elLoadMore.classList.remove("d-none") : elLoadMore.classList.add("d-none");
					window.anwpSLHooks.doAction("do.initTooltips");
				}
			}).catch((err) => console.error(err)).finally(() => elSpinner.classList.add("d-none"));
		};
		const initListeners = () => {
			document.addEventListener("click", (event) => {
				if (!event.target.matches(".anwp-sl-modal-stat-players-list")) return;
				event.preventDefault();
				elLoadMore.dataset.loaded = "0";
				elLoadMore.dataset.urlArgs = event.target.dataset.anwpArgs;
				l.show("anwp-sl-modal--stat-players", {
					disableScroll: true,
					openClass: "anwp-sl-modal__is-open"
				});
				elWrapper.innerHTML = "";
				elLoadMore.classList.add("d-none");
				elSpinner.classList.remove("d-none");
				fetchStat();
			});
			elLoadMore.addEventListener("click", (event) => {
				event.preventDefault();
				if (elLoadMore.classList.contains("d-none")) return;
				elSpinner.classList.remove("d-none");
				elLoadMore.classList.add("d-none");
				fetchStat();
			});
		};
		initListeners();
	};
	// src/public-js/modules-core/standingAutoFit.js
	/**
	* Standing table column auto-fit ( vanilla ES2020, no deps ) - a port of FL's
	* src/public-js/modules-core/standingAutoFit.js ( 0.15.0 step 7.5, board 24 ).
	*
	* Drops unpinned stat columns until the table fits its box: first the columns with 0 or nothing in every row
	* ( `data-sl-empty` ), then the rest, each pass right to left. The mini drops its all-zero columns even when it
	* fits. Pinned columns always stay; when the pins alone
	* don't fit, the box scrolls sideways ( LB2's sticky # + Team ).
	*
	* Render contract ( standing/standing-grid.php ):
	*   anwp-sl-lb__st-c{N}   every stat cell, N = 1-based index in the column list
	*   is-nopin             unpinned stat cells ( the no-JS container tier's only selector )
	*   data-sl-pins="1,5"   table root: pinned indexes AND the feature-detect marker
	*   data-sl-empty="3,4"  table root: all-zero columns
	*   --anwp-sl-lb-st-cols / -cols-all / -cols-pin   table root: stat track counts
	*
	* The fit writes `--anwp-sl-lb-c{N}: none` plus a fresh `--anwp-sl-lb-st-cols` on the table root, in one batch
	* ( INVARIANT: cells per row - hidden per row === --anwp-sl-lb-st-cols + 2, or the flat grid shears ); the SCSS
	* resolves `display: var(--anwp-sl-lb-c#{$i}, block)` per index ( scss/core/public/lb2/_standing.scss ). It also
	* toggles `is-compact`: the form chips give way to 5 bars under the name when the team track can't hold the name
	* floor plus the chips.
	*
	* Differences from FL:
	* - It observes the scroll box ( `.anwp-sl-lb__st-wrap` ): the grid is `min-width: min-content`, so it never
	*   reports a width narrower than its content.
	* - It measures with `is-measuring` on ( the grid at max-content, the 1040px track rule off ), so stretched or
	*   squeezed tracks never enter the cached widths, and measures again when the box crosses 560px or 1040px
	*   ( the container queries change the track minimums and the team floor there ).
	* - The team floor ( `--anwp-sl-lb-st-team-min` ) is read at every run.
	*/
	var FIT_MAX = 24;
	var BREAKS = [560, 1040];
	var WRAP_SELECTOR = ".anwp-sl-lb__st-wrap";
	var TABLE_SELECTOR = ".anwp-sl-lb__st[data-sl-pins]";
	var measured = /* @__PURE__ */ new WeakMap();
	var applied = /* @__PURE__ */ new WeakMap();
	var observer = null;
	var bandOf = (width) => BREAKS.filter((edge) => width >= edge).length;
	var readIndexes = (el, attribute) => {
		const indexes = /* @__PURE__ */ new Set();
		(el.getAttribute(attribute) || "").split(",").forEach((raw) => {
			const index = parseInt(raw, 10);
			if (index > 0) indexes.add(index);
		});
		return indexes;
	};
	/**
	* Show every column again ( before a measurement ).
	*
	* @param {Element} el Table root.
	*/
	var clear = (el) => {
		const prev = applied.get(el);
		if (prev) prev.hide.forEach((index) => el.style.removeProperty(`--anwp-sl-lb-c${index}`));
		el.style.setProperty("--anwp-sl-lb-st-cols", el.style.getPropertyValue("--anwp-sl-lb-st-cols-all"));
		applied.delete(el);
	};
	/**
	* Read the natural track widths once per container band.
	*
	* @param {Element} el    Table root.
	* @param {number}  width Box width.
	* @return {Object|null} Measurement, or null when the element is not a laid-out grid.
	*/
	var measure = (el, width) => {
		const prev = measured.get(el);
		const compact = el.classList.contains("is-compact");
		clear(el);
		el.classList.remove("is-compact");
		el.classList.add("is-measuring");
		const tracks = getComputedStyle(el).gridTemplateColumns.split(" ").map((track) => parseFloat(track));
		const strip = el.querySelector(".anwp-sl-lb__st-form");
		let formW = prev ? prev.formW : 0;
		if (strip && strip.offsetWidth) formW = strip.scrollWidth + 8;
		el.classList.remove("is-measuring");
		el.classList.toggle("is-compact", compact);
		if (tracks.length < 3 || tracks.some(Number.isNaN)) return null;
		const stats = tracks.slice(2);
		return {
			rank: tracks[0],
			stats,
			sum: stats.reduce((acc, track) => acc + track, 0),
			formW,
			band: bandOf(width)
		};
	};
	/**
	* Decide which stat columns to hide at a given box width.
	*
	* @param {Element} el      Table root.
	* @param {Object}  m       Measurement.
	* @param {number}  width   Box width.
	* @param {number}  teamMin Team track floor.
	* @return {Object} { hide: number[], kept: number, sum: number }
	*/
	var fitColumns = (el, m, width, teamMin) => {
		const pins = readIndexes(el, "data-sl-pins");
		const empty = readIndexes(el, "data-sl-empty");
		const hide = [];
		let kept = m.stats.length;
		let sum = m.sum;
		if (el.classList.contains("anwp-sl-lb__st--mini")) {
			for (let i = m.stats.length - 1; i >= 0 && kept > 1; i--) if (empty.has(i + 1) && !pins.has(i + 1) && i + 1 <= FIT_MAX) {
				sum -= m.stats[i];
				kept--;
				hide.push(i + 1);
			}
		}
		for (const onlyEmpty of [true, false]) for (let i = m.stats.length - 1; i >= 0 && kept > 1; i--) {
			if (m.rank + teamMin + sum <= width) return {
				hide,
				kept,
				sum
			};
			if (pins.has(i + 1) || i + 1 > FIT_MAX || hide.includes(i + 1) || onlyEmpty && !empty.has(i + 1)) continue;
			sum -= m.stats[i];
			kept--;
			hide.push(i + 1);
		}
		return {
			hide,
			kept,
			sum
		};
	};
	/**
	* Write the decision to the table root, skipping unchanged state.
	*
	* @param {Element}  el   Table root.
	* @param {number[]} hide Column indexes to hide.
	* @param {number}   kept Remaining stat track count.
	*/
	var applyFit = (el, hide, kept) => {
		const key = kept + "|" + hide.join(",");
		const prev = applied.get(el);
		if (prev && prev.key === key) return;
		if (prev) prev.hide.forEach((index) => hide.includes(index) || el.style.removeProperty(`--anwp-sl-lb-c${index}`));
		hide.forEach((index) => el.style.setProperty(`--anwp-sl-lb-c${index}`, "none"));
		el.style.setProperty("--anwp-sl-lb-st-cols", String(kept));
		applied.set(el, {
			key,
			hide
		});
	};
	/**
	* One table, one box width.
	*
	* @param {Element} wrap  Scroll box.
	* @param {number}  width Box content width.
	*/
	var handle = (wrap, width) => {
		const el = wrap.querySelector(TABLE_SELECTOR);
		if (!el || width <= 0) return;
		let m = measured.get(el);
		if (!m || m.band !== bandOf(width)) {
			m = measure(el, width);
			if (!m) return;
			measured.set(el, m);
		}
		let teamMin = parseFloat(getComputedStyle(el).getPropertyValue("--anwp-sl-lb-st-team-min")) || 0;
		let fit = fitColumns(el, m, width, teamMin);
		el.classList.toggle("is-compact", width - m.rank - fit.sum < teamMin + m.formW);
		applyFit(el, fit.hide, fit.kept);
		const teamTrack = wrap.scrollWidth - wrap.clientWidth > .5 ? parseFloat(getComputedStyle(el).gridTemplateColumns.split(" ")[1]) : 0;
		if (teamTrack > teamMin) {
			teamMin = teamTrack;
			fit = fitColumns(el, m, width, teamMin);
			el.classList.toggle("is-compact", width - m.rank - fit.sum < teamMin + m.formW);
			applyFit(el, fit.hide, fit.kept);
		}
	};
	/**
	* Put every standing table in `root` under the observer ( `do.observeStandingTables` for injected markup ).
	*
	* @param {Element|Document} root Injected markup's parent ( or `document` at boot ).
	*/
	var observeStandingTables = (root) => {
		if (!observer || !root || "function" !== typeof root.querySelectorAll) return;
		root.querySelectorAll(TABLE_SELECTOR).forEach((el) => {
			const wrap = el.closest(WRAP_SELECTOR);
			if (!wrap) return;
			el.classList.add("is-autofit");
			observer.observe(wrap);
		});
	};
	/**
	* Boot. Core and Premium bundles both import it; only one runs ( Premium dequeues core's public script ).
	*/
	var initStandingAutoFit = () => {
		if (!("ResizeObserver" in window)) return;
		if (!observer) observer = new ResizeObserver((entries) => {
			for (let i = 0; i < entries.length; i++) handle(entries[i].target, entries[i].contentRect.width);
		});
		observeStandingTables(document);
		if (window.anwpSLHooks) window.anwpSLHooks.addAction("do.observeStandingTables", "anwp-sl", observeStandingTables);
	};
	// src/public-js/modules-core/fullScreenModal.js
	var MODAL_ID = "anwp-sl-modal-full";
	var MODAL_CONTAINER_SELECTOR = "#anwp-sl-modal-full__container";
	var MODAL_TRIGGER_CLASS = "anwp-sl-modal-full-open";
	var MODAL_OPEN_CLASS = "anwp-sl-modal__is-open";
	var getModalTrigger = (target) => {
		return target && "function" === typeof target.closest ? target.closest(`.${MODAL_TRIGGER_CLASS}`) : null;
	};
	/**
	* A standing ( standing/standing-grid.php ) opens as a fresh copy of its grid box: inside the LB2 standing root
	* ( its container + grid rules ), every column of every grid shown again ( conference / division tables keep their
	* headings ), then fitted to the dialog by the auto-fit.
	*
	* @param {Element} container     Dialog content box.
	* @param {Element} targetElement The standing's grid box ( `.anwp-sl-lb__st-body` ).
	*/
	var showStanding = (container, targetElement) => {
		const body = targetElement.cloneNode(true);
		body.removeAttribute("id");
		body.querySelectorAll(".anwp-sl-lb__st").forEach((table) => {
			[...table.style].filter((prop) => prop.startsWith("--anwp-sl-lb-c")).forEach((prop) => table.style.removeProperty(prop));
			table.style.setProperty("--anwp-sl-lb-st-cols", table.style.getPropertyValue("--anwp-sl-lb-st-cols-all"));
			table.classList.remove("is-autofit", "is-compact", "is-measuring");
		});
		const root = document.createElement("div");
		root.className = "anwp-sl-lb anwp-sl-lb--standing";
		root.appendChild(body);
		container.innerHTML = "";
		container.appendChild(root);
		observeStandingTables(root);
	};
	var updateModalContent = (container, triggerElement) => {
		const targetSelector = triggerElement.dataset.target;
		const targetElement = targetSelector ? document.querySelector(targetSelector) : null;
		if (targetElement && targetElement.matches(".anwp-sl-lb__st-body") && targetElement.querySelector(".anwp-sl-lb__st")) {
			showStanding(container, targetElement);
			return;
		}
		container.innerHTML = targetElement?.innerHTML || "";
	};
	var createModalConfig = (container, triggerElement) => {
		return {
			disableScroll: true,
			openClass: MODAL_OPEN_CLASS,
			onShow() {
				updateModalContent(container, triggerElement);
			},
			onClose() {
				container.innerHTML = "";
			}
		};
	};
	var initFullScreenModal = () => {
		if (!document.querySelector(`#${MODAL_ID}`)) return;
		const modalContainer = document.querySelector(MODAL_CONTAINER_SELECTOR);
		document.addEventListener("click", (event) => {
			const trigger = getModalTrigger(event?.target);
			if (!trigger) return;
			event.preventDefault();
			const modalConfig = createModalConfig(modalContainer, trigger);
			l.show(MODAL_ID, modalConfig);
		});
	};
	// src/public-js/modules-core/lbCountdown.js
	/**
	* Game header countdown, LB2 and the classic header ( vanilla ES2020, no deps; in core since 0.15.0 step 7.6a ).
	*
	* Markup contract ( Premium templates/lb2/game/header.php, core templates/game/game.php ):
	* `[data-sl-lb-countdown]` holds the kickoff as ISO 8601 and `data-sl-lb-countdown-done` the line that
	* replaces it at zero ("Waiting for the result", decision 14 - no manual live). Each unit is `[data-sl-lb-cd="days|hours|minutes|seconds"]`. The
	* server prints the values at render time; the first tick recomputes them, so a cached page shows
	* the right time at once. One shared interval drives every countdown on the page.
	*/
	var READY$1 = "slLbCdReady";
	var items = /* @__PURE__ */ new Set();
	var timer = null;
	function pad(n) {
		return String(n).padStart(2, "0");
	}
	function tick() {
		const now = Date.now();
		items.forEach((item) => {
			if (!item.el.isConnected) {
				items.delete(item);
				return;
			}
			const left = Math.floor((item.target - now) / 1e3);
			if (left <= 0) {
				const done = document.createElement("span");
				done.className = "anwp-sl-lb__gh-waiting";
				done.textContent = item.el.dataset.slLbCountdownDone || "";
				item.el.replaceWith(done);
				items.delete(item);
				return;
			}
			const values = {
				days: Math.floor(left / 86400),
				hours: Math.floor(left % 86400 / 3600),
				minutes: Math.floor(left % 3600 / 60),
				seconds: left % 60
			};
			Object.keys(values).forEach((unit) => {
				const node = item.units[unit];
				if (node) node.textContent = pad(values[unit]);
			});
		});
		if (!items.size && timer) {
			clearInterval(timer);
			timer = null;
		}
	}
	/**
	* Start the countdowns under root (idempotent).
	*
	* @param {Element|Document} root Search root.
	*/
	function initCountdowns(root = document) {
		root.querySelectorAll("[data-sl-lb-countdown]").forEach((el) => {
			if (el.dataset[READY$1]) return;
			const target = Date.parse(el.dataset.slLbCountdown);
			if (Number.isNaN(target)) return;
			el.dataset[READY$1] = "1";
			const units = {};
			el.querySelectorAll("[data-sl-lb-cd]").forEach((node) => {
				units[node.dataset.slLbCd] = node;
			});
			items.add({
				el,
				target,
				units
			});
		});
		if (items.size && !timer) {
			tick();
			timer = setInterval(tick, 1e3);
		}
	}
	// src/public-js/modules-core/lbGallery.js
	/**
	* Gallery lightbox for the Layout Builder look (vanilla ES2020): the classic game gallery and LB2 galleries.
	*
	* Markup contract (game/game-gallery.php, lb2/{game,team,player}/gallery.php): `[data-sl-lb-gallery]` holds one link per photo,
	* the ones past the grid hidden, so the lightbox steps through all of them. The lightbox is the
	* classic gallery's baguetteBox (core handle `anwp-sl-justified-gallery-modal`, enqueued by the
	* render); without it the links still open each photo.
	*
	* baguetteBox.run() binds by selector, so each gallery gets its own id and is bound once.
	*/
	var READY = "slLbGalleryReady";
	var counter = 0;
	/**
	* Bind the galleries under root (idempotent).
	*
	* @param {Element|Document} root Search root.
	*/
	function initGalleries(root = document) {
		if ("undefined" === typeof window.baguetteBox) return;
		root.querySelectorAll("[data-sl-lb-gallery]").forEach((el) => {
			if (el.dataset[READY]) return;
			el.dataset[READY] = "1";
			if (!el.id) {
				counter++;
				el.id = `sl-lb-gallery-${counter}`;
			}
			window.baguetteBox.run(`#${el.id}`);
		});
	}
	// src/public-js/modules-core/ytPlayer.js
	var appArgs = {
		preconnected: false,
		needsYTApiForAutoplay: false,
		YT_Player: null,
		ytApiPromise: null
	};
	var addPrefetch = (kind, url, as) => {
		const linkEl = document.createElement("link");
		linkEl.rel = kind;
		linkEl.href = url;
		if (as) linkEl.as = as;
		document.head.append(linkEl);
	};
	var warmConnections = () => {
		if (appArgs.preconnected) return;
		addPrefetch("preconnect", "https://www.youtube-nocookie.com");
		addPrefetch("preconnect", "https://www.google.com");
		addPrefetch("preconnect", "https://googleads.g.doubleclick.net");
		addPrefetch("preconnect", "https://static.doubleclick.net");
		appArgs.preconnected = true;
	};
	var addIframe = async function(el) {
		l.show("anwp-sl-v-modal", {
			disableScroll: true,
			disableFocus: false,
			openClass: "anwp-sl-v-is-open",
			onClose: () => {
				clearIframes();
				window.document.activeElement.blur();
			},
			onShow: () => {
				clearIframes();
				const params = new URLSearchParams(el.getAttribute("params") || []);
				params.append("autoplay", "1");
				params.append("playsinline", "1");
				if (appArgs.needsYTApiForAutoplay) return addYTPlayerIframe(params, el.dataset.url);
				const iframeEl = document.createElement("iframe");
				iframeEl.width = "100%";
				iframeEl.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
				iframeEl.allowFullscreen = true;
				iframeEl.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(el.dataset.url)}?${params.toString()}`;
				document.querySelector("#anwp-sl-v-modal__container").append(iframeEl);
				window.document.activeElement.blur();
				iframeEl.focus();
			}
		});
	};
	var addYTPlayerIframe = async function(params, videoId) {
		fetchYTPlayerApi();
		await appArgs.ytApiPromise;
		const videoPlaceholderEl = document.createElement("div");
		document.querySelector("#anwp-sl-v-modal__container").append(videoPlaceholderEl);
		const paramsObj = Object.fromEntries(params.entries());
		new YT.Player(videoPlaceholderEl, {
			width: "100%",
			videoId,
			playerVars: paramsObj,
			events: { onReady: (event) => {
				event.target.playVideo();
			} }
		});
	};
	var fetchYTPlayerApi = function() {
		if (window.YT || window.YT && window.YT.Player) return;
		appArgs.ytApiPromise = new Promise((res, rej) => {
			const el = document.createElement("script");
			el.src = "https://www.youtube.com/iframe_api";
			el.async = true;
			el.onload = () => YT.ready(res);
			el.onerror = rej;
			document.body.append(el);
		});
	};
	var clearIframes = () => {
		document.querySelectorAll("#anwp-sl-v-modal__container iframe").forEach((el) => el.remove());
	};
	var initYTPlayer = () => {
		if (!document.querySelector(".anwp-sl-v-video__item") || !document.querySelector("button.anwp-sl-v-modal__close")) return;
		document.querySelectorAll(".anwp-sl-v-video").forEach((el) => {
			el.addEventListener("pointerover", warmConnections, { once: true });
		});
		document.body.addEventListener("click", async (e) => {
			if (e.target && e.target.closest(".anwp-sl-v-video__item")) await addIframe(e.target.closest(".anwp-sl-v-video__item"));
		});
		appArgs.needsYTApiForAutoplay = navigator.vendor.includes("Apple") || navigator.userAgent.includes("Mobi");
	};
	// src/public-js/modules-core/showAll.js
	/**
	* "Show all" toggle for the Layout Builder look (vanilla ES2020): LB2 blocks and the classic team page.
	*
	* Markup contract (templates/team/team-people.php, lb2/team/season-stats.php): a `[data-sl-lb-show-all-scope]`
	* wrapper holds rows printed with `is-extra` (hidden by CSS until the wrapper gets `is-expanded`) and one
	* `button[data-sl-lb-show-all]` whose `data-sl-lb-label-less` is the collapse label. The expand label is the
	* button's own text, kept on first click.
	*
	* Delegated from document and bound once per page, so swapped blocks need no re-init. Core's and Premium's public
	* bundles and Premium's LB2 bundle carry this module: the bound flag lives on <html>, or a page loading two of
	* them would toggle twice per click (open, then shut). Premium's public bundle imports it since 7.7b2 - a
	* Premium site's classic team page loads no core bundle, so 7.7b1's roster "Show all" did nothing there.
	*/
	var BOUND$3 = "slLbShowAllBound";
	function initShowAll() {
		const root = document.documentElement;
		if (root.dataset[BOUND$3]) return;
		root.dataset[BOUND$3] = "1";
		document.addEventListener("click", (e) => {
			const btn = e.target.closest("[data-sl-lb-show-all]");
			if (!btn) return;
			const scope = btn.closest("[data-sl-lb-show-all-scope]");
			if (!scope) return;
			if (!btn.dataset.slLbLabelMore) btn.dataset.slLbLabelMore = btn.textContent;
			const expanded = scope.classList.toggle("is-expanded");
			btn.setAttribute("aria-expanded", expanded ? "true" : "false");
			btn.textContent = expanded ? btn.dataset.slLbLabelLess || btn.dataset.slLbLabelMore : btn.dataset.slLbLabelMore;
		});
	}
	// src/public-js/modules-core/lbPanes.js
	/**
	* Layout Builder look - client-side panes (vanilla ES2020, no deps).
	*
	* A pill row that shows one of several server-rendered panels - no request, no swap key. The team
	* Standings' conference row (West | East | League, decision 21c) is the first user. Modeled on FL's
	* splits-panes.js / month-nav.js.
	*
	* Markup contract (templates/lb2/team/standings.php):
	*   [data-sl-lb-panes]                      root
	*     button[data-sl-lb-pane="{key}"]       pill ( .anwp-sl-lb__pill--active + aria-pressed on the open one )
	*     [data-sl-lb-pane-panel="{key}"]       panel ( `hidden` unless open )
	*
	* Only the pills and panels of the clicked root are touched (closest root, so a nested root keeps its own
	* state). Delegated from document and bound once: a block swap re-renders the root, so a directly-bound
	* listener would be lost after the first swap.
	*
	* Core's and Premium's public bundles ( the classic team page's Player Stats, 0.15.0 step 7.7b2 ) and Premium's LB2 bundle carry
	* this module: the bound flag lives on <html>, or a page loading two of them would bind twice.
	*/
	var ROOT_ATTR = "data-sl-lb-panes";
	var PILL_ATTR = "data-sl-lb-pane";
	var PANEL_ATTR = "data-sl-lb-pane-panel";
	var ACTIVE_CLASS = "anwp-sl-lb__pill--active";
	/**
	* Show one panel of a root.
	*
	* @param {Element} root Panes root.
	* @param {string}  key  Pane key.
	*/
	function activate(root, key) {
		root.querySelectorAll(`[${PILL_ATTR}]`).forEach((pill) => {
			if (pill.closest(`[${ROOT_ATTR}]`) !== root) return;
			const isActive = pill.getAttribute(PILL_ATTR) === key;
			pill.classList.toggle(ACTIVE_CLASS, isActive);
			pill.setAttribute("aria-pressed", isActive ? "true" : "false");
		});
		root.querySelectorAll(`[${PANEL_ATTR}]`).forEach((panel) => {
			if (panel.closest(`[${ROOT_ATTR}]`) === root) panel.hidden = panel.getAttribute(PANEL_ATTR) !== key;
		});
	}
	var BOUND$2 = "slLbPanesBound";
	function initPanes() {
		if (document.documentElement.dataset[BOUND$2]) return;
		document.documentElement.dataset[BOUND$2] = "1";
		document.addEventListener("click", (e) => {
			if (!e.target.closest) return;
			const pill = e.target.closest(`button[${PILL_ATTR}]`);
			const root = pill && pill.closest(`[${ROOT_ATTR}]`);
			if (!root) return;
			e.preventDefault();
			activate(root, pill.getAttribute(PILL_ATTR));
		});
	}
	// src/public-js/modules-core/lbSeasonMenu.js
	/**
	* Tournament band season switch ( `<details class="anwp-sl-lb__tour-season">`, 0.15.0 step 7.9a ).
	*
	* The header block is a size container ( `container-type` ), so it's its own stacking context: the menu's
	* z-index can't lift it over what follows ( LB2's sticky tabs, z-index 10, painted over the open menu ). While a
	* menu is open its block gets `is-menu-open` ( CSS lifts the block ); a click outside or Escape closes it.
	* Delegated on the document, so a band printed later ( an LB2 swap ) works too.
	*/
	var MENU_SELECTOR = ".anwp-sl-lb__tour-season";
	var BLOCK_SELECTOR = ".anwp-sl-lb__block";
	var OPEN_CLASS = "is-menu-open";
	var closeMenus = (except) => {
		document.querySelectorAll(`${MENU_SELECTOR}[open]`).forEach((menu) => {
			if (menu !== except) menu.open = false;
		});
	};
	var initLbSeasonMenu = () => {
		if (!document.querySelector(MENU_SELECTOR)) return;
		document.addEventListener("toggle", (e) => {
			const menu = e.target;
			if (!(menu instanceof Element) || !menu.matches(MENU_SELECTOR)) return;
			const block = menu.closest(BLOCK_SELECTOR);
			if (block) block.classList.toggle(OPEN_CLASS, menu.open);
		}, true);
		document.addEventListener("click", (e) => {
			closeMenus(e.target instanceof Element ? e.target.closest(MENU_SELECTOR) : null);
		});
		document.addEventListener("keydown", (e) => {
			if ("Escape" !== e.key) return;
			const open = document.querySelector(`${MENU_SELECTOR}[open]`);
			if (open) {
				open.open = false;
				open.querySelector("summary")?.focus();
			}
		});
	};
	// src/public-js/modules-core/lbSortTable.js
	/**
	* Layout Builder look - sortable stat tables (vanilla ES2020, no deps).
	*
	* The team Player Stats table is the first user (templates/lb2/team/player-stats.php). A header click sorts
	* the rows client-side: a number column high to low first, the Player column A to Z; a second click on the
	* same column flips it. A missing value ( "-" ) always sorts last.
	*
	* Markup contract:
	*   [data-sl-lb-sort-table]                         table root ( role=table: the sticky header strip + the rows' grid,
	*                                                  rows are display: contents in it )
	*     data-sl-lb-shown / data-sl-lb-shown-sm         rows shown before "Show all" ( every width / phones )
	*     button[data-sl-lb-sort="name" | "{index}"]     header button; its parent cell gets `is-sort` ( + `is-sort-asc` )
	*                                                    and `aria-sort`; `data-sl-lb-sort-low` = fewer is better, the
	*                                                    first click sorts low to high ( tournament Team Stats )
	*     [data-sl-lb-sort-row]                          row ( data-sl-lb-sort-name = the player's name )
	*       [data-sl-lb-sort-value="{raw}"]              number cells, in column order ( '' = no value ); the sorted
	*                                                    column's cells get `is-sort-col`
	*       [data-sl-lb-sort-rank]                       optional place number, rewritten to the new order ( emptied
	*                                                    on a name sort )
	*
	* After a sort the rows past `shown` get `is-extra` and those past `shown-sm` `is-extra-sm` again, so "Show all"
	* keeps hiding the tail of the NEW order ( show-all.js ). Delegated from document and bound once: a block swap
	* re-renders the table.
	*
	* Core's and Premium's public bundles ( the classic team page's Player Stats, 0.15.0 step 7.7b2 ) and Premium's LB2 bundle carry
	* this module: the bound flag lives on <html>, or a page loading two of them would bind twice.
	*/
	var TABLE_ATTR = "data-sl-lb-sort-table";
	var BTN_ATTR = "data-sl-lb-sort";
	var ROW_ATTR = "data-sl-lb-sort-row";
	var VALUE_ATTR = "data-sl-lb-sort-value";
	/**
	* A row's sort key for a column: a number, a name, or null ( no value ).
	*
	* @param {Element} row Row.
	* @param {string}  col 'name' or a cell index.
	*
	* @return {number|string|null}
	*/
	function getKey(row, col) {
		if ("name" === col) return row.getAttribute("data-sl-lb-sort-name") || "";
		const cell = row.querySelectorAll(`[${VALUE_ATTR}]`)[Number(col)];
		const raw = cell ? cell.getAttribute(VALUE_ATTR) : "";
		return "" === raw || null === raw || Number.isNaN(Number(raw)) ? null : Number(raw);
	}
	/**
	* Sort a table by a column.
	*
	* @param {Element} table Table root.
	* @param {Element} btn   Clicked header button.
	*/
	function sortTable(table, btn) {
		const col = btn.getAttribute(BTN_ATTR);
		const head = btn.parentElement;
		const isName = "name" === col;
		let asc = isName || btn.hasAttribute("data-sl-lb-sort-low");
		if (head.classList.contains("is-sort")) asc = !head.classList.contains("is-sort-asc");
		const rows = Array.from(table.querySelectorAll(`[${ROW_ATTR}]`));
		const keyed = rows.map((row, index) => ({
			row,
			index,
			key: getKey(row, col)
		}));
		const locale = document.documentElement.lang || void 0;
		keyed.sort((a, b) => {
			if (null === a.key || null === b.key) return null === a.key && null === b.key ? a.index - b.index : null === a.key ? 1 : -1;
			let diff = isName ? String(a.key).localeCompare(String(b.key), locale) : a.key - b.key;
			if (!asc) diff = -diff;
			return diff || a.index - b.index;
		});
		const shown = parseInt(table.getAttribute("data-sl-lb-shown"), 10) || Infinity;
		const shownSm = parseInt(table.getAttribute("data-sl-lb-shown-sm"), 10) || Infinity;
		keyed.forEach((item, index) => {
			item.row.classList.toggle("is-extra", index >= shown);
			item.row.classList.toggle("is-extra-sm", index < shown && index >= shownSm);
			const rank = item.row.querySelector("[data-sl-lb-sort-rank]");
			if (rank) rank.textContent = isName ? "" : String(index + 1);
			item.row.parentNode.appendChild(item.row);
		});
		table.querySelectorAll(`button[${BTN_ATTR}]`).forEach((other) => {
			const cell = other.parentElement;
			const isActive = other === btn;
			cell.classList.toggle("is-sort", isActive);
			cell.classList.toggle("is-sort-asc", isActive && asc);
			cell.setAttribute("aria-sort", isActive ? asc ? "ascending" : "descending" : "none");
		});
		rows.forEach((row) => {
			row.querySelectorAll(`[${VALUE_ATTR}]`).forEach((cell, index) => {
				cell.classList.toggle("is-sort-col", !isName && index === Number(col));
			});
		});
	}
	var BOUND$1 = "slLbSortBound";
	function initSortTables() {
		if (document.documentElement.dataset[BOUND$1]) return;
		document.documentElement.dataset[BOUND$1] = "1";
		document.addEventListener("click", (e) => {
			if (!e.target.closest) return;
			const btn = e.target.closest(`button[${BTN_ATTR}]`);
			const table = btn && btn.closest(`[${TABLE_ATTR}]`);
			if (!table) return;
			e.preventDefault();
			sortTable(table, btn);
		});
	}
	// src/public-js/modules-core/lbStickyHead.js
	/**
	* Layout Builder look - sticky header strip of the stat tables (vanilla ES2020, no deps).
	*
	* The team and tournament Player Stats tables, tournament Team Stats and the Results Matrix ( its crest row )
	* print their header row as its own strip above the rows' scroll
	* box, so it can stick to the PAGE under the Section Nav: a sticky element inside the sideways-scrolling box
	* would stick to that box, which never scrolls vertically ( owner, session 181 ). This module:
	* - mirrors the body's sideways scroll into the header strip ( phones: 13 columns scroll, the header follows );
	* - sets `--anwp-sl-lb-head-top` on <html> = where the sticky Section Nav ends ( its sticky `top` + height ),
	*   so the header sits under it; without a sticky nav the CSS falls back to the admin bar height;
	* - toggles `is-stuck` on a strip while it is pinned, so its shadow shows only then ( owner, session 182 ) - the
	*   shared block-nav's watchStuck() rule: a sticky box sits on its computed `top` only while pinned.
	*
	* Markup contract:
	*   [data-sl-lb-sticky-head]   header strip ( overflow hidden, position sticky )
	*   [data-sl-lb-sticky-body]   its next sibling: the rows' scroll box ( overflow-x auto )
	*
	* Delegated ( a capture `scroll` listener - scroll doesn't bubble ) and bound once: a block swap re-renders the
	* table. The top is re-measured on every init ( a swap can add or drop a nav pill ) and on resize; the strips are
	* re-queried on every pinned check, so a swapped-in strip needs no registration.
	*
	* Core's and Premium's public bundles ( the classic team page's Player Stats, 0.15.0 step 7.7b2 ) and Premium's LB2 bundle carry
	* this module: the bound flag lives on <html>, or a page loading two of them would bind twice.
	*/
	var HEAD_ATTR = "data-sl-lb-sticky-head";
	var BODY_ATTR = "data-sl-lb-sticky-body";
	var NAV_SEL = ".anwp-sl-lb__block-nav--sticky";
	var TOP_VAR = "--anwp-sl-lb-head-top";
	var STUCK_CLASS = "is-stuck";
	var frame = 0;
	/**
	* Toggle STUCK_CLASS on every header strip: pinned = sitting on its sticky `top` after the page has scrolled.
	* Before the pin it sits below that line, and once its table scrolls away it rides up above it.
	*/
	function updateStuck() {
		frame = 0;
		const heads = document.querySelectorAll(`[${HEAD_ATTR}]`);
		if (!heads.length) return;
		const scrolled = window.scrollY > 0;
		heads.forEach((head) => {
			const pin = parseFloat(window.getComputedStyle(head).top) || 0;
			head.classList.toggle(STUCK_CLASS, scrolled && Math.abs(head.getBoundingClientRect().top - pin) < 1);
		});
	}
	/**
	* One pinned check per frame.
	*/
	function queueStuck() {
		if (!frame) frame = window.requestAnimationFrame(updateStuck);
	}
	/**
	* Bottom edge of the pinned Section Nav, or null when the page has none showing.
	*
	* @return {number|null}
	*/
	function navBottom() {
		const nav = document.querySelector(NAV_SEL);
		if (!nav || nav.hidden || !nav.offsetHeight) return null;
		const style = window.getComputedStyle(nav);
		if ("sticky" !== style.position && "fixed" !== style.position) return null;
		return (parseFloat(style.top) || 0) + nav.offsetHeight;
	}
	/**
	* Set ( or clear ) the header strips' sticky top.
	*/
	function updateTop() {
		const bottom = navBottom();
		if (null === bottom) {
			document.documentElement.style.removeProperty(TOP_VAR);
			return;
		}
		document.documentElement.style.setProperty(TOP_VAR, Math.round(bottom) + "px");
	}
	var BOUND = "slLbStickyHeadBound";
	function initStickyHeads() {
		updateTop();
		queueStuck();
		if (document.documentElement.dataset[BOUND]) return;
		document.documentElement.dataset[BOUND] = "1";
		window.addEventListener("scroll", queueStuck, { passive: true });
		document.addEventListener("scroll", (e) => {
			const body = e.target;
			if (!body || 1 !== body.nodeType || !body.hasAttribute(BODY_ATTR)) return;
			const head = body.previousElementSibling;
			if (head && head.hasAttribute(HEAD_ATTR) && head.scrollLeft !== body.scrollLeft) head.scrollLeft = body.scrollLeft;
		}, {
			capture: true,
			passive: true
		});
		let timer = null;
		window.addEventListener("resize", () => {
			clearTimeout(timer);
			timer = setTimeout(() => {
				updateTop();
				queueStuck();
			}, 150);
		}, { passive: true });
	}
	// src/public-js/app-core.js
	var anwpSLLoaded = () => {
		document.body.classList.add("sl-ready");
		window.anwpSLHooks = createHooks();
		initSeasonDropdown();
		initTooltips();
		initGameCardTippy();
		initVideoPlayers();
		initStadiumMap();
		initJustifiedGallery();
		initCountdown();
		initLoadMore();
		initLbSeasonMenu();
		initSquadSwitcher();
		initStatPlayersInModaal();
		initFullScreenModal();
		initStandingAutoFit();
		initCountdowns();
		initGalleries();
		initShowAll();
		initPanes();
		initSortTables();
		if (document.querySelector("[data-sl-lb-sticky-head]")) initStickyHeads();
		if ("yes" === window.AnWPSL.native_yt) initYTPlayer();
		window.anwpSLHooks.addAction("on.countdown.newLoaded", "anwp-sl", initCountdown);
	};
	var anwpSLBoot = () => {
		if (document.body) {
			anwpSLLoaded();
			return;
		}
		new MutationObserver((mutations, observer) => {
			if (document.body) {
				observer.disconnect();
				anwpSLLoaded();
			}
		}).observe(document.documentElement, { childList: true });
	};
	if ("loading" !== document.readyState) anwpSLBoot();
	else document.addEventListener("DOMContentLoaded", anwpSLBoot);
});
})();
