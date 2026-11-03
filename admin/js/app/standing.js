(function(){(function(global, factory) {
  typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, (function(vue) {
  "use strict";
  var __vite_style__ = document.createElement("style");
  __vite_style__.textContent = ".vfm--fixed{position:fixed}.vfm--absolute{position:absolute}.vfm--inset{inset:0}.vfm--overlay{z-index:-1;background-color:#00000080}.vfm--prevent-none{pointer-events:none}.vfm--prevent-auto{pointer-events:auto}.vfm--outline-none:focus{outline:none}@keyframes fade-in{0%{opacity:0}to{opacity:1}}@keyframes fade-out{0%{opacity:1}to{opacity:0}}.vfm-fade-enter-active{animation:fade-in .3s ease}.vfm-fade-leave-active{animation:fade-out .3s ease}.vfm-bounce-back{transition-property:transform;transition-duration:.3s}.vfm-slide-up-enter-active,.vfm-slide-up-leave-active,.vfm-slide-down-enter-active,.vfm-slide-down-leave-active{transition:transform .3s ease}.vfm-slide-down-enter-from,.vfm-slide-down-leave-to{transform:translateY(100vh)!important}.vfm-slide-up-enter-from,.vfm-slide-up-leave-to{transform:translateY(-100vh)!important}.vfm-slide-right-enter-active,.vfm-slide-right-leave-active,.vfm-slide-left-enter-active,.vfm-slide-left-leave-active{transition:transform .3s ease}.vfm-slide-right-enter-from,.vfm-slide-right-leave-to{transform:translate(100vw)!important}.vfm-slide-left-enter-from,.vfm-slide-left-leave-to{transform:translate(-100vw)!important}.vfm-swipe-banner-back,.vfm-swipe-banner-forward{position:fixed;top:0;bottom:0;width:27px;z-index:10}.vfm-swipe-banner-back{left:0}.vfm-swipe-banner-forward{right:0}.toggle-container{display:inline-block}.toggle-container:focus{box-shadow:0 0 0 var(--toggle-ring-width,3px) var(--toggle-ring-color,rgba(16,185,129,.188));outline:none}.toggle{align-items:center;border:var(--toggle-border,.125rem) solid;border-radius:999px;box-sizing:content-box;cursor:pointer;display:flex;font-size:var(--toggle-font-size,.75rem);height:var(--toggle-height,1.25rem);line-height:1;position:relative;transition:all .3s;width:var(--toggle-width,3rem)}.toggle-on{background:var(--toggle-bg-on,#10b981);border-color:var(--toggle-border-on,#10b981);color:var(--toggle-text-on,#fff);justify-content:flex-start}.toggle-off{background:var(--toggle-bg-off,#e5e7eb);border-color:var(--toggle-border-off,#e5e7eb);color:var(--toggle-text-off,#374151);justify-content:flex-end}.toggle-on-disabled{background:var(--toggle-bg-on-disabled,#d1d5db);border-color:var(--toggle-border-on-disabled,#d1d5db);color:var(--toggle-text-on-disabled,#9ca3af);cursor:not-allowed;justify-content:flex-start}.toggle-off-disabled{background:var(--toggle-bg-off-disabled,#e5e7eb);border-color:var(--toggle-border-off-disabled,#e5e7eb);color:var(--toggle-text-off-disabled,#9ca3af);cursor:not-allowed;justify-content:flex-end}.toggle-handle{background:var(--toggle-handle-enabled,#fff);border-radius:50%;display:inline-block;height:var(--toggle-height,1.25rem);position:absolute;top:0;transition-duration:var(--toggle-duration,.15s);transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);width:var(--toggle-height,1.25rem)}.toggle-handle-on{left:100%;transform:translate(-100%)}.toggle-handle-off{left:0}.toggle-handle-on-disabled{background:var(--toggle-handle-disabled,#f3f4f6);left:100%;transform:translate(-100%)}.toggle-handle-off-disabled{background:var(--toggle-handle-disabled,#f3f4f6);left:0}.toggle-label{box-sizing:border-box;text-align:center;-webkit-user-select:none;-moz-user-select:none;user-select:none;white-space:nowrap;width:calc(var(--toggle-width, 3.25rem) - var(--toggle-height, 1.25rem))}\n/*$vite$:1*/";
  document.head.appendChild(__vite_style__);
  function safeJsonParse(jsonString, returnValue = {}) {
    if (!jsonString || "" === jsonString || "[]" === jsonString || "{}" === jsonString) {
      return returnValue;
    }
    try {
      return JSON.parse(jsonString);
    } catch (e) {
      console.error("JSON Parse error - " + e + "; jsonString - " + jsonString);
      return returnValue;
    }
  }
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$2 = {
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
  const _hoisted_1$2 = { class: "anwp-border-bottom anwp-border-gray-500 bg-white d-flex align-items-center px-3 py-2 anwp-text-gray-700 anwp-font-semibold" };
  const _hoisted_2$1 = ["xlink:href"];
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$2, [
      $props.icon ? (vue.openBlock(), vue.createElementBlock("svg", {
        key: 0,
        class: vue.normalizeClass(["anwp-icon anwp-icon--s16 mr-2", $props.iconClass])
      }, [
        vue.createElementVNode("use", { "xlink:href": $props.icon }, null, 8, _hoisted_2$1)
      ], 2)) : vue.createCommentVNode("", true),
      vue.renderSlot(_ctx.$slots, "default")
    ]);
  }
  const AppBlockHeader = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2]]);
  const columnsOrder = [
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
  const columnsMiniOrder = [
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
  const isObject = (val) => toString.call(val) === "[object Object]";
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
        const optionsClone = isObject(options2) ? { ...options2 } : options2;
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
  function _arrayWithoutHoles(r) {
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
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: true,
      configurable: true,
      writable: true
    }) : e[r] = t, e;
  }
  function _iterableToArray(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
  }
  function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function ownKeys(e, r) {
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
      r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
        _defineProperty(e, r2, t[r2]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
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
  function _toConsumableArray(r) {
    return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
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
        optionValue = optionValue.apply(void 0, _toConsumableArray(params));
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
  }, q$1 = () => {
  };
  function oe(e, o, l) {
    return e > l ? l : e < o ? o : e;
  }
  function fe$1(e, o) {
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
  function Oe$1(e = false) {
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
    const { modelValueLocal: l, onEntering: s, onEnter: u, onLeaving: c2, onLeave: a } = o, n = vue.ref(l.value), [t, r, m] = Oe$1(n.value), [f2, M, S2] = Oe$1(n.value), V2 = vue.computed(() => typeof e.contentTransition == "string" ? { name: e.contentTransition, appear: true } : { appear: true, ...e.contentTransition }), O2 = vue.computed(() => typeof e.overlayTransition == "string" ? { name: e.overlayTransition, appear: true } : { appear: true, ...e.overlayTransition }), E2 = vue.computed(
      () => (e.hideOverlay || M.value === 2) && r.value === 2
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
      contentListeners: m,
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
    function m() {
      var f2;
      n.value === s.value && (e.clickToClose ? a.value = false : ((f2 = u.value) == null || f2.focus(), o("clickOutside")));
    }
    return {
      onEsc: t,
      onMouseupRoot: m,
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
  let be$1 = false;
  if (typeof window < "u") {
    const e = {
      get passive() {
        be$1 = true;
      }
    };
    window.addEventListener("testPassive", null, e), window.removeEventListener("testPassive", null, e);
  }
  const He$1 = typeof window < "u" && window.navigator && window.navigator.platform && (/iP(ad|hone|od)/.test(window.navigator.platform) || window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
  let j = [], le = false, ne$1 = 0, je$1 = -1, W$1, X;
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
  }, Ne$1 = (e) => j.some(() => bo(e, -ne$1)), se$1 = (e) => {
    const o = e || window.event;
    return Ne$1(o.target) || o.touches.length > 1 ? true : (o.preventDefault && o.preventDefault(), false);
  }, To = (e) => {
    if (X === void 0) {
      const o = !!e && e.reserveScrollBarGap === true, l = window.innerWidth - document.documentElement.clientWidth;
      if (o && l > 0) {
        const s = parseInt(getComputedStyle(document.body).getPropertyValue("padding-right"), 10);
        X = document.body.style.paddingRight, document.body.style.paddingRight = `${s + l}px`;
      }
    }
    W$1 === void 0 && (W$1 = document.body.style.overflow, document.body.style.overflow = "hidden");
  }, So = () => {
    X !== void 0 && (document.body.style.paddingRight = X, X = void 0), W$1 !== void 0 && (document.body.style.overflow = W$1, W$1 = void 0);
  }, Mo = (e) => e ? e.scrollHeight - e.scrollTop <= e.clientHeight : false, go = (e, o) => (ne$1 = e.targetTouches[0].clientY - je$1, Ne$1(e.target) ? false : o && o.scrollTop === 0 && ne$1 > 0 || Mo(o) && ne$1 < 0 ? se$1(e) : (e.stopPropagation(), true)), Co = (e, o) => {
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
    }, le || (document.addEventListener("touchmove", se$1, be$1 ? { passive: false } : void 0), le = true)) : To(o);
  }, ko = (e) => {
    if (!e) {
      console.error(
        "enableBodyScroll unsuccessful - targetElement must be provided when calling enableBodyScroll on IOS devices."
      );
      return;
    }
    j = j.filter((o) => o.targetElement !== e), He$1 ? (e.ontouchstart = null, e.ontouchmove = null, le && j.length === 0 && (document.removeEventListener("touchmove", se$1, be$1 ? { passive: false } : void 0), le = false)) : j.length || So();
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
  const ve$1 = {
    beforeMount(e, { value: o }, { transition: l }) {
      e._vov = e.style.visibility === "hidden" ? "" : e.style.visibility, l && o ? l.beforeEnter(e) : G(e, o);
    },
    mounted(e, { value: o }, { transition: l }) {
      l && o && l.enter(e);
    },
    updated(e, { value: o, oldValue: l }, { transition: s }) {
      !o != !l && (s ? o ? (s.beforeEnter(e), G(e, true), s.enter(e)) : s.leave(e, () => {
        G(e, false);
      }) : G(e, o));
    },
    beforeUnmount(e, { value: o }) {
      G(e, o);
    }
  };
  function G(e, o) {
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
    return e.addEventListener("x", q$1, l), e.removeEventListener("x", q$1), o;
  }
  function Oo(e, {
    threshold: o = 0,
    onSwipeStart: l,
    onSwipe: s,
    onSwipeEnd: u,
    passive: c2 = true
  }) {
    const a = vue.reactive({ x: 0, y: 0 }), n = vue.reactive({ x: 0, y: 0 }), t = vue.computed(() => a.x - n.x), r = vue.computed(() => a.y - n.y), { max: m, abs: f2 } = Math, M = vue.computed(
      () => m(f2(t.value), f2(r.value)) >= o
    ), S2 = vue.ref(false), V2 = vue.computed(() => M.value ? f2(t.value) > f2(r.value) ? t.value > 0 ? "left" : "right" : r.value > 0 ? "up" : "down" : "none"), O2 = (p2, h2) => {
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
      E2(h2, R), !S2.value && M.value && (S2.value = true), S2.value && (s == null || s(p2));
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
    let m = q$1, f2 = true, M, S2 = false;
    const { lengthX: V2, lengthY: O2, direction: E2, isSwiping: w } = Oo(n, {
      threshold: e.threshold,
      onSwipeStart(i) {
        m = useEventListener(document, "selectionchange", () => {
          var b2;
          r.value = (b2 = window.getSelection()) == null ? void 0 : b2.isCollapsed;
        }), M = (/* @__PURE__ */ new Date()).getTime(), S2 = P2(i == null ? void 0 : i.target);
      },
      onSwipe() {
        var i, b2, L, p2;
        if (S2 && r.value && E2.value === e.swipeToClose) {
          if (E2.value === "up") {
            const h2 = oe(Math.abs(O2.value || 0), 0, ((i = n.value) == null ? void 0 : i.offsetHeight) || 0) - (e.threshold || 0);
            t.value = h2;
          } else if (E2.value === "down") {
            const h2 = oe(Math.abs(O2.value || 0), 0, ((b2 = n.value) == null ? void 0 : b2.offsetHeight) || 0) - (e.threshold || 0);
            t.value = -h2;
          } else if (E2.value === "right") {
            const h2 = oe(Math.abs(V2.value || 0), 0, ((L = n.value) == null ? void 0 : L.offsetWidth) || 0) - (e.threshold || 0);
            t.value = -h2;
          } else if (E2.value === "left") {
            const h2 = oe(Math.abs(V2.value || 0), 0, ((p2 = n.value) == null ? void 0 : p2.offsetWidth) || 0) - (e.threshold || 0);
            t.value = h2;
          }
        }
      },
      onSwipeEnd(i, b2) {
        if (m(), !r.value) {
          r.value = true;
          return;
        }
        const L = (/* @__PURE__ */ new Date()).getTime(), p2 = b2 === e.swipeToClose, h2 = (() => {
          var J2, Q2;
          if (b2 === "up" || b2 === "down")
            return Math.abs((O2 == null ? void 0 : O2.value) || 0) > u * (((J2 = n.value) == null ? void 0 : J2.offsetHeight) || 0);
          if (b2 === "left" || b2 === "right")
            return Math.abs((V2 == null ? void 0 : V2.value) || 0) > u * (((Q2 = n.value) == null ? void 0 : Q2.offsetWidth) || 0);
        })(), R = L - M <= c2;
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
  let H$1;
  const Lo = (e) => H$1 = e, Po = {
    install: q$1,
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
  }, Ao = () => vue.getCurrentInstance() && vue.inject(Ye$1, Po) || H$1;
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
          return ((r = (t = Z$1(n)) == null ? void 0 : t.value.modalId) == null ? void 0 : r.value) === a;
        });
      },
      toggle(a, n) {
        var r;
        const t = c2.get(a);
        return (r = Z$1(t)) == null ? void 0 : r.value.toggle(n);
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
            const t = Z$1(n), r = t == null ? void 0 : t.value.toggle(false);
            return r && a.push(r), a;
          }, [])
        );
      }
    });
    return Lo(c2), c2;
  }
  function Z$1(e) {
    var o;
    return (o = e == null ? void 0 : e.exposed) == null ? void 0 : o.modalExposed;
  }
  const Io = vue.defineComponent({ inheritAttrs: false }), Ro = /* @__PURE__ */ vue.defineComponent({
    ...Io,
    __name: "VueFinalModal",
    props: co,
    emits: ["update:modelValue", "beforeOpen", "opened", "beforeClose", "closed", "clickOutside"],
    setup(e, { expose: o, emit: l }) {
      const s = e, u = l, c2 = vue.useAttrs(), a = vue.getCurrentInstance(), { modals: n, openedModals: t, openedModalOverlays: r } = K(), m = vue.ref(), f2 = vue.ref(), { focus: M, blur: S2 } = yo(s, { focusEl: m }), { zIndex: V2, refreshZIndex: O2, resetZIndex: E2 } = Eo(s), { modelValueLocal: w } = po(s, u, { open: We2, close: Xe2 }), { enableBodyScroll: D, disableBodyScroll: k } = Vo(s, {
        lockScrollEl: m,
        modelValueLocal: w
      });
      let P2 = q$1;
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
            k(), M();
          });
        },
        onEnter() {
          u("opened"), P2("opened");
        },
        onLeave() {
          $$1(t, a), E2(), D(), u("closed"), P2("closed");
        }
      }), { onEsc: ze2, onMouseupRoot: Ge2, onMousedown: Te2 } = vo(s, u, { vfmRootEl: m, vfmContentEl: f2, visible: i, modelValueLocal: w }), {
        swipeBannerEl: $e2,
        bindSwipe: Ue2,
        onTouchStartSwipeBanner: Se2
      } = Do(s, { vfmContentEl: f2, modelValueLocal: w }), Me2 = vue.computed(() => a ? t.indexOf(a) : -1);
      vue.watch([() => s.zIndexFn, Me2], () => {
        i.value && O2(Me2.value);
      }), vue.onMounted(() => {
        fe$1(n, a);
      }), s.modelValue && (w.value = true);
      function We2() {
        let d = false;
        return u("beforeOpen", { stop: () => d = true }), d ? false : (fe$1(t, a), fe$1(r, a), ie2(), Q2(), true);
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
          const T2 = Z$1(y);
          return (T2 == null ? void 0 : T2.value.overlayBehavior.value) === "auto" && !((A = T2 == null ? void 0 : T2.value.hideOverlay) != null && A.value);
        });
        d.forEach((y, T2) => {
          const A = Z$1(y);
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
          ref: m,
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
                [vue.unref(ve$1), d.displayDirective !== "visible" || vue.unref(h2)]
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
                [vue.unref(ve$1), d.displayDirective !== "visible" || vue.unref(b2)]
              ]) : vue.createCommentVNode("", true)
            ]),
            _: 3
          }, 16)
        ], 16)), [
          [vue.vShow, d.displayDirective !== "show" || vue.unref(i)],
          [vue.unref(ve$1), d.displayDirective !== "visible" || vue.unref(i)]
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
  const _sfc_main$1 = {
    name: "app-color-picker",
    props: {
      value: {
        type: String
      }
    },
    emits: ["input"],
    data() {
      return {};
    },
    mounted: function() {
      window.jQuery(this.$el).wpColorPicker({
        change: (event, ui) => {
          this.$emit("input", ui.color.toString());
        }
      });
    },
    watch: {
      value: function(value) {
        window.jQuery(this.$el).wpColorPicker("color", value);
      }
    },
    destroyed: function() {
      jQuery(this.$el).off().wpColorPicker("destroy");
    }
  };
  const _hoisted_1$1 = ["value"];
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("input", {
      type: "text",
      value: $props.value
    }, null, 8, _hoisted_1$1);
  }
  const AppColorPicker = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1]]);
  const notyf = new Notyf();
  const _sfc_main = {
    name: "AppStanding",
    components: {
      AppColorPicker,
      AppBlockHeader,
      VueFinalModal: Ro
    },
    data() {
      return {
        columnsOrder: safeJsonParse(window.slStanding.columnsOrder, window._slStandingDefaultColumnsOrder || columnsOrder),
        columnsMiniOrder: safeJsonParse(window.slStanding.columnsMiniOrder, window._slStandingDefaultColumnsOrderMini || columnsMiniOrder),
        modalPredefinedColors: true,
        teams: window._slStandingTeams || {},
        tableColors: safeJsonParse(window.slStanding.tableColors, {}),
        pointsInitial: safeJsonParse(window.slStanding.pointsInitial, {}),
        manualOrdering: window.slStanding.manualOrdering === "yes",
        hidePoints: window.slStanding.hidePoints === "hide",
        rankingRulesCurrent: window.slStanding.rankingRulesCurrent ? window.slStanding.rankingRulesCurrent.split(",") : window._slStandingDefaultRules || ["pts", "ratio"],
        rankingRulesAvailable: window._slStandingRulesAvailable || [],
        tableMain: safeJsonParse(window.slStanding.tableMain, []),
        modalColorData: {
          color: "",
          team: "",
          place: "",
          type: "place"
        },
        modalPointsInitialData: {
          team: "",
          number: 0
        },
        configST: {
          points: window._slConfigPoints || {},
          standingColumns: window.slStanding.standingConfig || {}
        },
        l10n: Object.assign({}, window.sl_admin_l10n),
        modals: {
          color: false,
          initialPoints: false
        }
      };
    },
    created() {
      this.columnsOrder = this.columnsOrder.map((col) => {
        col.name = this.configST.standingColumns[col.slug] ? this.configST.standingColumns[col.slug].name : "";
        return col;
      });
      this.columnsMiniOrder = this.columnsMiniOrder.map((col) => {
        col.name = this.configST.standingColumns[col.slug] ? this.configST.standingColumns[col.slug].name : "";
        return col;
      });
      this.rankingRulesAvailable = this.rankingRulesAvailable.filter((r) => !this.rankingRulesCurrent.includes(r));
    },
    methods: {
      openColorSelector() {
        this.modalColorData = {
          color: "",
          team: "",
          place: "",
          type: "place"
        };
        this.modals.color = true;
      },
      addNewColor() {
        if (this.modalColorData.type === "team" && !this.modalColorData.team) {
          notyf.error("Team is not set");
          return;
        }
        if (this.modalColorData.type === "place" && !this.modalColorData.place) {
          notyf.error("Place is not set");
          return;
        }
        let colorValue = "";
        this.tableColors = this.tableColors || {};
        if (this.modalColorData.type === "team") {
          colorValue = "t" + this.modalColorData.team;
        } else if (this.modalColorData.type === "place") {
          colorValue = "p" + this.modalColorData.place;
        }
        if (this.modalColorData.color && colorValue) {
          this.tableColors[colorValue] = this.modalColorData.color;
        }
        this.modals.color = false;
      },
      colorRemove(cValue) {
        delete this.tableColors[cValue];
      },
      openInitialPointsSelector() {
        this.modalPointsInitialData = {
          team: "",
          number: 0
        };
        this.modals.initialPoints = true;
      },
      addInitialPoints() {
        this.pointsInitial = this.pointsInitial || {};
        if (this.modalPointsInitialData.team && this.modalPointsInitialData.number) {
          this.pointsInitial[this.modalPointsInitialData.team] = this.modalPointsInitialData.number;
        }
        this.modals.initialPoints = false;
      },
      pointsInitialRemove(teamId) {
        delete this.pointsInitial[teamId];
      },
      changeTableOrder(index, direction) {
        if (index === 0 && direction === "up" || this.tableMain.length - 1 === index && direction === "down") {
          return;
        }
        let tempData = this.tableMain[index];
        if (direction === "up") {
          this.tableMain.splice(index, 1, this.tableMain[index - 1]);
          this.tableMain.splice(index - 1, 1, tempData);
          this.tableMain[index].place = index + 1;
          this.tableMain[index - 1].place = index;
        }
        if (direction === "down") {
          this.tableMain.splice(index, 1, this.tableMain[index + 1]);
          this.tableMain.splice(index + 1, 1, tempData);
          this.tableMain[index].place = index + 1;
          this.tableMain[index + 1].place = index + 2;
        }
        return false;
      }
    }
  };
  const _hoisted_1 = { class: "anwp-vue-standing-wrapper anwp-b-wrap" };
  const _hoisted_2 = { class: "anwp-border anwp-border-gray-500 my-4" };
  const _hoisted_3 = { class: "p-4 bg-white" };
  const _hoisted_4 = { class: "d-flex align-items-center" };
  const _hoisted_5 = {
    key: 0,
    class: "mb-2 mt-0 font-italic"
  };
  const _hoisted_6 = { class: "table-responsive mt-4" };
  const _hoisted_7 = {
    key: 0,
    class: "table table-bordered anwp-width-auto text-center"
  };
  const _hoisted_8 = { scope: "col" };
  const _hoisted_9 = {
    key: 0,
    scope: "col"
  };
  const _hoisted_10 = {
    key: 1,
    scope: "col"
  };
  const _hoisted_11 = { class: "text-left" };
  const _hoisted_12 = { key: 0 };
  const _hoisted_13 = ["onClick"];
  const _hoisted_14 = { key: 1 };
  const _hoisted_15 = ["onClick"];
  const _hoisted_16 = { class: "anwp-border anwp-border-gray-500 my-4" };
  const _hoisted_17 = { class: "anwp-sl-admin-metabox__footer" };
  const _hoisted_18 = { class: "my-1" };
  const _hoisted_19 = { class: "bg-white p-3" };
  const _hoisted_20 = { class: "d-flex" };
  const _hoisted_21 = { class: "anwp-flex-md-1" };
  const _hoisted_22 = { class: "d-block mb-2 font-weight-bold" };
  const _hoisted_23 = { class: "bg-light py-2" };
  const _hoisted_24 = { class: "anwp-flex-md-1" };
  const _hoisted_25 = { class: "d-block mb-2 font-weight-bold" };
  const _hoisted_26 = { class: "anwp-border anwp-border-gray-500 mb-4" };
  const _hoisted_27 = { class: "bg-white p-3" };
  const _hoisted_28 = { class: "table-bordered" };
  const _hoisted_29 = { key: 0 };
  const _hoisted_30 = { key: 1 };
  const _hoisted_31 = {
    class: "p-0",
    style: { "width": "30px" }
  };
  const _hoisted_32 = ["onClick"];
  const _hoisted_33 = { class: "anwp-sl-admin-metabox__footer" };
  const _hoisted_34 = { class: "anwp-border anwp-border-gray-500 my-4" };
  const _hoisted_35 = { class: "bg-white p-3" };
  const _hoisted_36 = { class: "table table-bordered anwp-width-auto anwp-td-px2" };
  const _hoisted_37 = { class: "text-center" };
  const _hoisted_38 = { class: "text-center" };
  const _hoisted_39 = { class: "text-center" };
  const _hoisted_40 = { class: "text-center" };
  const _hoisted_41 = { class: "text-center" };
  const _hoisted_42 = { class: "text-center" };
  const _hoisted_43 = { class: "text-center" };
  const _hoisted_44 = { class: "anwp-sl-admin-metabox__footer py-2 px-3 d-flex align-items-center" };
  const _hoisted_45 = { class: "anwp-border anwp-border-gray-500" };
  const _hoisted_46 = { class: "bg-white p-3" };
  const _hoisted_47 = {
    key: 0,
    class: "d-flex flex-column"
  };
  const _hoisted_48 = {
    class: "mr-2 bg-secondary text-white d-inline-block",
    style: { "width": "40px", "text-align": "center", "padding-top": "10px", "padding-bottom": "10px" }
  };
  const _hoisted_49 = { class: "d-inline-block" };
  const _hoisted_50 = ["onClick"];
  const _hoisted_51 = { key: 1 };
  const _hoisted_52 = { class: "anwp-sl-admin-metabox__footer" };
  const _hoisted_53 = { class: "anwp-border anwp-border-gray-500 my-4" };
  const _hoisted_54 = { class: "bg-white p-3" };
  const _hoisted_55 = ["onClick"];
  const _hoisted_56 = { class: "cmb-row mt-2 mb-4" };
  const _hoisted_57 = ["onClick"];
  const _hoisted_58 = ["value"];
  const _hoisted_59 = ["value"];
  const _hoisted_60 = ["value"];
  const _hoisted_61 = ["value"];
  const _hoisted_62 = ["value"];
  const _hoisted_63 = ["value"];
  const _hoisted_64 = ["value"];
  const _hoisted_65 = { class: "anwp-vfm-admin-modal__title" };
  const _hoisted_66 = { class: "my-0" };
  const _hoisted_67 = { class: "anwp-vfm-admin-modal__content" };
  const _hoisted_68 = { class: "my-3" };
  const _hoisted_69 = {
    for: "anwpfl-input-color-type",
    class: "d-block mb-1"
  };
  const _hoisted_70 = { value: "place" };
  const _hoisted_71 = { value: "team" };
  const _hoisted_72 = {
    key: 0,
    class: "my-3"
  };
  const _hoisted_73 = {
    for: "anwpfl-input-color-place",
    class: "d-block mb-1"
  };
  const _hoisted_74 = {
    key: 1,
    class: "my-3"
  };
  const _hoisted_75 = {
    for: "anwpfl-input-color-team",
    class: "d-block mb-1"
  };
  const _hoisted_76 = ["value"];
  const _hoisted_77 = { class: "mb-3 mt-1" };
  const _hoisted_78 = { value: "primary" };
  const _hoisted_79 = { value: "secondary" };
  const _hoisted_80 = { value: "success" };
  const _hoisted_81 = { value: "danger" };
  const _hoisted_82 = { value: "warning" };
  const _hoisted_83 = { value: "info" };
  const _hoisted_84 = { class: "table my-2 border-0" };
  const _hoisted_85 = {
    key: 1,
    class: "alert alert-warning",
    role: "alert"
  };
  const _hoisted_86 = { class: "anwp-vfm-admin-modal__actions" };
  const _hoisted_87 = { class: "d-flex flex-row-reverse" };
  const _hoisted_88 = { class: "anwp-vfm-admin-modal__title" };
  const _hoisted_89 = { class: "my-0" };
  const _hoisted_90 = { class: "anwp-vfm-admin-modal__content" };
  const _hoisted_91 = { class: "mb-3" };
  const _hoisted_92 = {
    for: "anwpfl-input-initial-points-team",
    class: "d-block mb-1"
  };
  const _hoisted_93 = ["value"];
  const _hoisted_94 = { class: "my-3" };
  const _hoisted_95 = {
    for: "anwpfl-input-initial-points",
    class: "d-block mb-1"
  };
  const _hoisted_96 = {
    key: 1,
    class: "alert alert-warning",
    role: "alert"
  };
  const _hoisted_97 = { class: "anwp-vfm-admin-modal__actions" };
  const _hoisted_98 = { class: "d-flex flex-row-reverse" };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_app_block_header = vue.resolveComponent("app-block-header");
    const _component_toggle = vue.resolveComponent("toggle");
    const _component_draggable = vue.resolveComponent("draggable");
    const _component_app_color_picker = vue.resolveComponent("app-color-picker");
    const _component_vue_final_modal = vue.resolveComponent("vue-final-modal");
    return vue.openBlock(), vue.createElementBlock("div", _hoisted_1, [
      vue.createElementVNode("div", _hoisted_2, [
        vue.createVNode(_component_app_block_header, { icon: "#icon-list-unordered" }, {
          default: vue.withCtx(() => [
            vue.createTextVNode(vue.toDisplayString($data.l10n.standing_table), 1)
          ]),
          _: 1
        }),
        vue.createElementVNode("div", _hoisted_3, [
          vue.createElementVNode("div", _hoisted_4, [
            vue.createElementVNode("b", null, vue.toDisplayString($data.l10n.automatic_position_calculation), 1),
            vue.createVNode(_component_toggle, {
              modelValue: $data.manualOrdering,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.manualOrdering = $event),
              "false-value": true,
              "true-value": false,
              "on-label": "Yes",
              "off-label": "No",
              class: "anwp-toggle-w-60 sl-toggle-green-blue ml-2"
            }, null, 8, ["modelValue"])
          ]),
          !$data.manualOrdering ? (vue.openBlock(), vue.createElementBlock("p", _hoisted_5, " based on ranking rules defined below ")) : vue.createCommentVNode("", true),
          vue.createElementVNode("div", _hoisted_6, [
            $data.tableMain.length ? (vue.openBlock(), vue.createElementBlock("table", _hoisted_7, [
              vue.createElementVNode("thead", null, [
                vue.createElementVNode("tr", null, [
                  _cache[24] || (_cache[24] = vue.createElementVNode("th", { scope: "col" }, " #", -1)),
                  vue.createElementVNode("th", _hoisted_8, vue.toDisplayString($data.l10n.team), 1),
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.columnsOrder, (column) => {
                    return vue.openBlock(), vue.createElementBlock("th", {
                      class: vue.normalizeClass(["anwp-sl-td-vertical", { "d-none": !column.display }]),
                      key: column.slug
                    }, vue.toDisplayString($data.configST.standingColumns[column.slug] ? $data.configST.standingColumns[column.slug].name : column.name), 3);
                  }), 128)),
                  $data.manualOrdering ? (vue.openBlock(), vue.createElementBlock("th", _hoisted_9)) : vue.createCommentVNode("", true),
                  $data.manualOrdering ? (vue.openBlock(), vue.createElementBlock("th", _hoisted_10)) : vue.createCommentVNode("", true)
                ])
              ]),
              vue.createVNode(vue.TransitionGroup, {
                name: "anwp-standing-rules",
                tag: "tbody"
              }, {
                default: vue.withCtx(() => [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.tableMain, (row, index) => {
                    return vue.openBlock(), vue.createElementBlock("tr", {
                      key: row.team_id
                    }, [
                      vue.createElementVNode("td", null, vue.toDisplayString(row.place), 1),
                      vue.createElementVNode("td", _hoisted_11, vue.toDisplayString($data.teams[row.team_id]), 1),
                      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.columnsOrder, (column) => {
                        return vue.openBlock(), vue.createElementBlock("td", {
                          key: column.slug,
                          class: vue.normalizeClass({ "d-none": !column.display })
                        }, vue.toDisplayString(row[column.slug]), 3);
                      }), 128)),
                      $data.manualOrdering ? (vue.openBlock(), vue.createElementBlock("td", _hoisted_12, [
                        vue.createElementVNode("button", {
                          class: "button button-secondary d-flex align-items-center",
                          type: "button",
                          onClick: vue.withModifiers(($event) => $options.changeTableOrder(index, "up"), ["prevent"])
                        }, [
                          (vue.openBlock(), vue.createElementBlock("svg", {
                            class: vue.normalizeClass(["anwp-icon", { "text-secondary": index === 0 }])
                          }, [..._cache[25] || (_cache[25] = [
                            vue.createElementVNode("use", { "xlink:href": "#icon-arrow-up" }, null, -1)
                          ])], 2))
                        ], 8, _hoisted_13)
                      ])) : vue.createCommentVNode("", true),
                      $data.manualOrdering ? (vue.openBlock(), vue.createElementBlock("td", _hoisted_14, [
                        vue.createElementVNode("button", {
                          class: "button button-secondary d-flex align-items-center",
                          type: "button",
                          onClick: vue.withModifiers(($event) => $options.changeTableOrder(index, "down"), ["prevent"])
                        }, [
                          (vue.openBlock(), vue.createElementBlock("svg", {
                            class: vue.normalizeClass(["anwp-icon", { "text-secondary": index === $data.tableMain.length - 1 }])
                          }, [..._cache[26] || (_cache[26] = [
                            vue.createElementVNode("use", { "xlink:href": "#icon-arrow-down" }, null, -1)
                          ])], 2))
                        ], 8, _hoisted_15)
                      ])) : vue.createCommentVNode("", true)
                    ]);
                  }), 128))
                ]),
                _: 1
              })
            ])) : vue.createCommentVNode("", true)
          ])
        ])
      ]),
      vue.withDirectives(vue.createElementVNode("div", _hoisted_16, [
        vue.createVNode(_component_app_block_header, { icon: "#icon-law" }, {
          default: vue.withCtx(() => [
            vue.createTextVNode(vue.toDisplayString($data.l10n.ranking_criteria), 1)
          ]),
          _: 1
        }),
        vue.createElementVNode("div", _hoisted_17, [
          vue.createElementVNode("p", _hoisted_18, vue.toDisplayString($data.l10n.ranking_criteria_hint_1), 1)
        ]),
        vue.createElementVNode("div", _hoisted_19, [
          vue.createElementVNode("div", _hoisted_20, [
            vue.createElementVNode("div", _hoisted_21, [
              vue.createElementVNode("label", _hoisted_22, vue.toDisplayString($data.l10n.current_ranking_criteria), 1),
              vue.createElementVNode("div", _hoisted_23, [
                vue.createVNode(_component_draggable, {
                  modelValue: $data.rankingRulesCurrent,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.rankingRulesCurrent = $event),
                  class: "pb-4",
                  handle: ".anwp-drag-handler",
                  group: "ranking-rules",
                  "item-key": ((ruleSlug) => ruleSlug)
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.rankingRulesCurrent, (ruleSlug) => {
                      return vue.openBlock(), vue.createElementBlock("div", {
                        key: ruleSlug,
                        class: "mx-2 mb-2 p-2 border anwp-d-flex-not-important bg-white text-capitalize"
                      }, [
                        _cache[27] || (_cache[27] = vue.createElementVNode("span", { class: "d-inline-block anwp-drag-handler mr-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s16 mb-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.createElementVNode("span", null, vue.toDisplayString($data.configST.standingColumns[ruleSlug] ? $data.configST.standingColumns[ruleSlug].name : ruleSlug), 1)
                      ]);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "item-key"])
              ])
            ]),
            vue.createElementVNode("div", _hoisted_24, [
              vue.createElementVNode("label", _hoisted_25, vue.toDisplayString($data.l10n.available_criteria), 1),
              vue.createVNode(_component_draggable, {
                modelValue: $data.rankingRulesAvailable,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $data.rankingRulesAvailable = $event),
                style: { "min-height": "30px" },
                class: "d-flex flex-wrap bg-light p-2",
                group: "ranking-rules",
                handle: ".anwp-drag-handler",
                sort: false,
                "item-key": ((ruleSlug) => ruleSlug)
              }, {
                default: vue.withCtx(() => [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.rankingRulesAvailable, (ruleSlug) => {
                    return vue.openBlock(), vue.createElementBlock("div", {
                      key: ruleSlug,
                      class: "mx-2 mb-2 p-2 border anwp-d-flex-not-important bg-white text-capitalize"
                    }, [
                      _cache[28] || (_cache[28] = vue.createElementVNode("span", { class: "d-inline-block anwp-drag-handler mr-2" }, [
                        vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s16 mb-0" }, [
                          vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                        ])
                      ], -1)),
                      vue.createElementVNode("span", null, vue.toDisplayString($data.configST.standingColumns[ruleSlug] ? $data.configST.standingColumns[ruleSlug].name : ruleSlug), 1)
                    ]);
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue", "item-key"])
            ])
          ])
        ])
      ], 512), [
        [vue.vShow, !$data.manualOrdering]
      ]),
      vue.createElementVNode("div", _hoisted_26, [
        vue.createVNode(_component_app_block_header, { icon: "#icon-paintcan" }, {
          default: vue.withCtx(() => [
            vue.createTextVNode(vue.toDisplayString($data.l10n.standing_table_colors), 1)
          ]),
          _: 1
        }),
        vue.createElementVNode("div", _hoisted_27, [
          _cache[30] || (_cache[30] = vue.createElementVNode("p", { class: "mb-2 mt-0 font-italic" }, " You can use colors to highlight the leaders or a specific team. ", -1)),
          vue.createElementVNode("table", _hoisted_28, [
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.tableColors, (colorClass, cValue) => {
              return vue.openBlock(), vue.createElementBlock("tr", { key: cValue }, [
                vue.createElementVNode("td", {
                  class: vue.normalizeClass(["px-4 py-1 align-middle anwp-w-250", [colorClass.startsWith("#") ? "" : "table-" + colorClass]]),
                  style: vue.normalizeStyle({ backgroundColor: colorClass.startsWith("#") ? colorClass : "" })
                }, [
                  "p" === cValue[0] ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_29, "place: #" + vue.toDisplayString(cValue.substring(1)), 1)) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_30, "team: " + vue.toDisplayString($data.teams[cValue.substring(1)]), 1))
                ], 6),
                vue.createElementVNode("td", _hoisted_31, [
                  vue.createElementVNode("button", {
                    class: "button d-flex align-items-center",
                    type: "button",
                    onClick: vue.withModifiers(($event) => $options.colorRemove(cValue), ["prevent"])
                  }, [..._cache[29] || (_cache[29] = [
                    vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s14 pr-0" }, [
                      vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                    ], -1)
                  ])], 8, _hoisted_32)
                ])
              ]);
            }), 128))
          ])
        ]),
        vue.createElementVNode("div", _hoisted_33, [
          vue.createElementVNode("a", {
            href: "#",
            class: "button button-secondary",
            onClick: _cache[3] || (_cache[3] = vue.withModifiers((...args) => $options.openColorSelector && $options.openColorSelector(...args), ["prevent"]))
          }, vue.toDisplayString($data.l10n.add_color), 1)
        ])
      ]),
      vue.withDirectives(vue.createElementVNode("div", _hoisted_34, [
        vue.createVNode(_component_app_block_header, { icon: "#icon-law" }, {
          default: vue.withCtx(() => [
            vue.createTextVNode(vue.toDisplayString($data.l10n.points_awarded), 1)
          ]),
          _: 1
        }),
        vue.createElementVNode("div", _hoisted_35, [
          vue.createElementVNode("table", _hoisted_36, [
            vue.createElementVNode("tr", null, [
              vue.createElementVNode("td", null, vue.toDisplayString($data.l10n.full_time_win), 1),
              vue.createElementVNode("td", null, vue.toDisplayString($data.l10n.overtime_win), 1),
              vue.createElementVNode("td", null, vue.toDisplayString($data.l10n.penalty_win), 1),
              vue.createElementVNode("td", null, vue.toDisplayString($data.l10n.draw), 1),
              vue.createElementVNode("td", null, vue.toDisplayString($data.l10n.penalty_loss), 1),
              vue.createElementVNode("td", null, vue.toDisplayString($data.l10n.overtime_loss), 1),
              vue.createElementVNode("td", null, vue.toDisplayString($data.l10n.full_time_loss), 1)
            ]),
            vue.createElementVNode("tr", null, [
              vue.createElementVNode("td", _hoisted_37, vue.toDisplayString($data.configST.points.ft_win), 1),
              vue.createElementVNode("td", _hoisted_38, vue.toDisplayString($data.configST.points.ov_win), 1),
              vue.createElementVNode("td", _hoisted_39, vue.toDisplayString($data.configST.points.pen_win), 1),
              vue.createElementVNode("td", _hoisted_40, vue.toDisplayString($data.configST.points.draw), 1),
              vue.createElementVNode("td", _hoisted_41, vue.toDisplayString($data.configST.points.pen_loss), 1),
              vue.createElementVNode("td", _hoisted_42, vue.toDisplayString($data.configST.points.ov_loss), 1),
              vue.createElementVNode("td", _hoisted_43, vue.toDisplayString($data.configST.points.ft_loss), 1)
            ])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_44, [
          _cache[31] || (_cache[31] = vue.createElementVNode("svg", { class: "anwp-icon mr-1" }, [
            vue.createElementVNode("use", { "xlink:href": "#icon-info" })
          ], -1)),
          vue.createElementVNode("span", null, vue.toDisplayString($data.l10n.points_awarded_hint), 1)
        ])
      ], 512), [
        [vue.vShow, !$data.hidePoints]
      ]),
      vue.withDirectives(vue.createElementVNode("div", _hoisted_45, [
        vue.createVNode(_component_app_block_header, { icon: "#icon-unfold" }, {
          default: vue.withCtx(() => [
            vue.createTextVNode(vue.toDisplayString($data.l10n.points_initial), 1)
          ]),
          _: 1
        }),
        vue.createElementVNode("div", _hoisted_46, [
          Object.keys($data.pointsInitial).length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_47, [
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.pointsInitial, (points, teamId) => {
              return vue.openBlock(), vue.createElementBlock("div", {
                key: teamId,
                class: "pr-2 bg-light text-dark d-flex align-items-center justify-content-between",
                style: { "width": "300px" }
              }, [
                vue.createElementVNode("div", null, [
                  vue.createElementVNode("span", _hoisted_48, vue.toDisplayString(points), 1),
                  vue.createElementVNode("span", _hoisted_49, vue.toDisplayString($data.teams[teamId] ? $data.teams[teamId] : ""), 1)
                ]),
                vue.createElementVNode("a", {
                  class: "button d-flex align-items-center",
                  href: "#",
                  onClick: vue.withModifiers(($event) => $options.pointsInitialRemove(teamId), ["prevent"])
                }, [..._cache[32] || (_cache[32] = [
                  vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s14" }, [
                    vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                  ], -1)
                ])], 8, _hoisted_50)
              ]);
            }), 128))
          ])) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_51, "- not specified - "))
        ]),
        vue.createElementVNode("div", _hoisted_52, [
          vue.createElementVNode("a", {
            href: "#",
            class: "button button-secondary",
            onClick: _cache[4] || (_cache[4] = vue.withModifiers((...args) => $options.openInitialPointsSelector && $options.openInitialPointsSelector(...args), ["prevent"]))
          }, vue.toDisplayString($data.l10n.add_points), 1)
        ])
      ], 512), [
        [vue.vShow, !$data.hidePoints]
      ]),
      vue.createElementVNode("div", _hoisted_53, [
        vue.createVNode(_component_app_block_header, { icon: "#icon-eye" }, {
          default: vue.withCtx(() => [..._cache[33] || (_cache[33] = [
            vue.createTextVNode(" Table Columns - order and visibility ", -1)
          ])]),
          _: 1
        }),
        vue.createElementVNode("div", _hoisted_54, [
          _cache[39] || (_cache[39] = vue.createElementVNode("h3", { class: "my-2 pl-2" }, " Main Layout ", -1)),
          vue.createVNode(_component_draggable, {
            modelValue: $data.columnsOrder,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $data.columnsOrder = $event),
            handle: ".anwp-drag-handler",
            class: "anwp-d-flex-not-important",
            style: { "overflow-x": "auto" },
            "item-key": "slug"
          }, {
            default: vue.withCtx(() => [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.columnsOrder, (column) => {
                return vue.openBlock(), vue.createElementBlock("div", {
                  key: column.slug,
                  class: vue.normalizeClass([{ "anwp-semi-opacity": !column.display }, "mr-2 px-2 py-1 border anwp-d-flex-not-important m-2 flex-column"])
                }, [
                  _cache[35] || (_cache[35] = vue.createElementVNode("div", { class: "d-inline-block anwp-drag-handler" }, [
                    vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mb-2" }, [
                      vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                    ])
                  ], -1)),
                  vue.createElementVNode("div", {
                    class: vue.normalizeClass([{ "anwp-text-line-through": !column.display }, "mb-2"]),
                    style: { "writing-mode": "vertical-rl" }
                  }, vue.toDisplayString(column.name), 3),
                  vue.createElementVNode("a", {
                    href: "#",
                    class: "mt-auto",
                    onClick: vue.withModifiers(($event) => column.display = !column.display, ["prevent"])
                  }, [..._cache[34] || (_cache[34] = [
                    vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24" }, [
                      vue.createElementVNode("use", { "xlink:href": "#icon-eye" })
                    ], -1)
                  ])], 8, _hoisted_55)
                ], 2);
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          _cache[40] || (_cache[40] = vue.createElementVNode("hr", { class: "my-3" }, null, -1)),
          vue.createElementVNode("div", _hoisted_56, [
            _cache[38] || (_cache[38] = vue.createElementVNode("h3", { class: "my-2 pl-2" }, " Mini Layout (widget, shortcode) ", -1)),
            vue.createVNode(_component_draggable, {
              modelValue: $data.columnsMiniOrder,
              "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $data.columnsMiniOrder = $event),
              handle: ".anwp-drag-handler",
              class: "anwp-d-flex-not-important",
              style: { "overflow-x": "auto" },
              "item-key": "slug"
            }, {
              default: vue.withCtx(() => [
                (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.columnsMiniOrder, (column) => {
                  return vue.openBlock(), vue.createElementBlock("div", {
                    key: column.slug,
                    class: vue.normalizeClass([{ "anwp-semi-opacity": !column.display }, "mr-2 px-2 py-1 border anwp-d-flex-not-important m-2 flex-column"])
                  }, [
                    _cache[37] || (_cache[37] = vue.createElementVNode("div", { class: "d-inline-block anwp-drag-handler" }, [
                      vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mb-2" }, [
                        vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                      ])
                    ], -1)),
                    vue.createElementVNode("div", {
                      class: vue.normalizeClass([{ "anwp-text-line-through": !column.display }, "mb-2"]),
                      style: { "writing-mode": "vertical-rl" }
                    }, vue.toDisplayString(column.name), 3),
                    vue.createElementVNode("a", {
                      href: "#",
                      class: "mt-auto",
                      onClick: vue.withModifiers(($event) => column.display = !column.display, ["prevent"])
                    }, [..._cache[36] || (_cache[36] = [
                      vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24" }, [
                        vue.createElementVNode("use", { "xlink:href": "#icon-eye" })
                      ], -1)
                    ])], 8, _hoisted_57)
                  ], 2);
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])
        ])
      ]),
      vue.createElementVNode("input", {
        type: "hidden",
        name: "_sl_table_colors",
        value: JSON.stringify($data.tableColors)
      }, null, 8, _hoisted_58),
      vue.createElementVNode("input", {
        type: "hidden",
        name: "_sl_points_initial",
        value: JSON.stringify($data.pointsInitial)
      }, null, 8, _hoisted_59),
      vue.createElementVNode("input", {
        type: "hidden",
        name: "_sl_ranking_rules_current",
        value: $data.rankingRulesCurrent.join(",")
      }, null, 8, _hoisted_60),
      vue.createElementVNode("input", {
        type: "hidden",
        name: "_sl_manual_ordering",
        value: $data.manualOrdering
      }, null, 8, _hoisted_61),
      vue.createElementVNode("input", {
        type: "hidden",
        name: "_sl_table_main",
        value: JSON.stringify($data.tableMain)
      }, null, 8, _hoisted_62),
      vue.createElementVNode("input", {
        type: "hidden",
        name: "_sl_columns_order",
        value: JSON.stringify($data.columnsOrder)
      }, null, 8, _hoisted_63),
      vue.createElementVNode("input", {
        type: "hidden",
        name: "_sl_columns_mini_order",
        value: JSON.stringify($data.columnsMiniOrder)
      }, null, 8, _hoisted_64),
      vue.createVNode(_component_vue_final_modal, {
        modelValue: $data.modals.color,
        "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => $data.modals.color = $event),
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
            type: "button",
            onClick: _cache[7] || (_cache[7] = ($event) => $data.modals.color = false)
          }, [..._cache[41] || (_cache[41] = [
            vue.createElementVNode("svg", { class: "anwp-icon d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-gray-600" }, [
              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
            ], -1)
          ])]),
          vue.createElementVNode("div", _hoisted_65, [
            vue.createElementVNode("h4", _hoisted_66, vue.toDisplayString($data.l10n.add_table_color), 1)
          ]),
          vue.createElementVNode("div", _hoisted_67, [
            Object.keys($data.teams).length ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
              vue.createElementVNode("div", _hoisted_68, [
                vue.createElementVNode("label", _hoisted_69, vue.toDisplayString($data.l10n.color_by), 1),
                vue.withDirectives(vue.createElementVNode("select", {
                  id: "anwpfl-input-color-type",
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $data.modalColorData.type = $event),
                  class: "w-100"
                }, [
                  vue.createElementVNode("option", _hoisted_70, vue.toDisplayString($data.l10n.place), 1),
                  vue.createElementVNode("option", _hoisted_71, vue.toDisplayString($data.l10n.team), 1)
                ], 512), [
                  [vue.vModelSelect, $data.modalColorData.type]
                ])
              ]),
              "place" === $data.modalColorData.type ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_72, [
                vue.createElementVNode("label", _hoisted_73, "# " + vue.toDisplayString($data.l10n.place), 1),
                vue.withDirectives(vue.createElementVNode("input", {
                  id: "anwpfl-input-color-place",
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $data.modalColorData.place = $event),
                  class: "w-100",
                  type: "number",
                  min: "1",
                  step: "1"
                }, null, 512), [
                  [
                    vue.vModelText,
                    $data.modalColorData.place,
                    void 0,
                    { number: true }
                  ]
                ])
              ])) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_74, [
                vue.createElementVNode("label", _hoisted_75, vue.toDisplayString($data.l10n.select_team), 1),
                vue.withDirectives(vue.createElementVNode("select", {
                  id: "anwpfl-input-color-team",
                  "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $data.modalColorData.team = $event),
                  class: "w-100"
                }, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.teams, (team, teamId) => {
                    return vue.openBlock(), vue.createElementBlock("option", {
                      key: teamId,
                      value: teamId
                    }, vue.toDisplayString(team), 9, _hoisted_76);
                  }), 128))
                ], 512), [
                  [vue.vModelSelect, $data.modalColorData.team]
                ])
              ])),
              vue.createElementVNode("div", _hoisted_77, [
                _cache[42] || (_cache[42] = vue.createElementVNode("label", {
                  for: "anwpfl-input-color-app",
                  class: "d-block mb-2"
                }, "Predefined or Custom Color", -1)),
                vue.createVNode(_component_toggle, {
                  modelValue: $data.modalPredefinedColors,
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => $data.modalPredefinedColors = $event),
                  onChange: _cache[12] || (_cache[12] = ($event) => $data.modalColorData.color = ""),
                  "on-label": "predefined",
                  "off-label": "custom",
                  class: "anwp-toggle-w-100 sl-toggle-green-blue"
                }, null, 8, ["modelValue"])
              ]),
              vue.withDirectives(vue.createElementVNode("div", null, [
                vue.withDirectives(vue.createElementVNode("select", {
                  id: "anwpfl-input-color",
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => $data.modalColorData.color = $event),
                  class: "w-100"
                }, [
                  _cache[43] || (_cache[43] = vue.createElementVNode("option", {
                    value: "",
                    disabled: ""
                  }, "- select color -", -1)),
                  vue.createElementVNode("option", _hoisted_78, vue.toDisplayString($data.l10n.primary), 1),
                  vue.createElementVNode("option", _hoisted_79, vue.toDisplayString($data.l10n.secondary), 1),
                  vue.createElementVNode("option", _hoisted_80, vue.toDisplayString($data.l10n.success), 1),
                  vue.createElementVNode("option", _hoisted_81, vue.toDisplayString($data.l10n.danger), 1),
                  vue.createElementVNode("option", _hoisted_82, vue.toDisplayString($data.l10n.warning), 1),
                  vue.createElementVNode("option", _hoisted_83, vue.toDisplayString($data.l10n.info), 1)
                ], 512), [
                  [vue.vModelSelect, $data.modalColorData.color]
                ])
              ], 512), [
                [vue.vShow, $data.modalPredefinedColors]
              ]),
              vue.withDirectives(vue.createElementVNode("div", null, [
                vue.createVNode(_component_app_color_picker, {
                  value: $data.modalColorData.color,
                  onInput: _cache[14] || (_cache[14] = ($event) => $data.modalColorData.color = $event)
                }, null, 8, ["value"])
              ], 512), [
                [vue.vShow, !$data.modalPredefinedColors]
              ]),
              vue.createElementVNode("table", _hoisted_84, [
                vue.createElementVNode("tr", {
                  class: vue.normalizeClass(["w-100", [$data.modalColorData.color.startsWith("#") ? "" : "table-" + $data.modalColorData.color]]),
                  style: vue.normalizeStyle({ backgroundColor: $data.modalColorData.color.startsWith("#") ? $data.modalColorData.color : "" })
                }, [..._cache[44] || (_cache[44] = [
                  vue.createElementVNode("td", { class: "py-2 border-0" }, null, -1)
                ])], 6)
              ])
            ], 64)) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_85, vue.toDisplayString($data.l10n.attach_teams_current_table), 1))
          ]),
          vue.createElementVNode("div", _hoisted_86, [
            vue.createElementVNode("div", _hoisted_87, [
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-secondary text-capitalize",
                onClick: _cache[15] || (_cache[15] = ($event) => $data.modals.color = false)
              }, vue.toDisplayString($data.l10n.close), 1),
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-primary mx-2",
                onClick: _cache[16] || (_cache[16] = vue.withModifiers(($event) => $options.addNewColor(), ["prevent"]))
              }, vue.toDisplayString($data.l10n.save_changes), 1)
            ])
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      vue.createVNode(_component_vue_final_modal, {
        modelValue: $data.modals.initialPoints,
        "onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => $data.modals.initialPoints = $event),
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
            type: "button",
            onClick: _cache[18] || (_cache[18] = ($event) => $data.modals.initialPoints = false)
          }, [..._cache[45] || (_cache[45] = [
            vue.createElementVNode("svg", { class: "anwp-icon d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-gray-600" }, [
              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
            ], -1)
          ])]),
          vue.createElementVNode("div", _hoisted_88, [
            vue.createElementVNode("h4", _hoisted_89, vue.toDisplayString($data.l10n.add_initial_points), 1)
          ]),
          vue.createElementVNode("div", _hoisted_90, [
            Object.keys($data.teams).length ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
              vue.createElementVNode("div", _hoisted_91, [
                vue.createElementVNode("label", _hoisted_92, vue.toDisplayString($data.l10n.select_team), 1),
                vue.withDirectives(vue.createElementVNode("select", {
                  id: "anwpfl-input-initial-points-team",
                  "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => $data.modalPointsInitialData.team = $event),
                  class: "w-100"
                }, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.teams, (team, teamId) => {
                    return vue.openBlock(), vue.createElementBlock("option", {
                      key: teamId,
                      value: teamId
                    }, vue.toDisplayString($data.teams[teamId] ? $data.teams[teamId] : ""), 9, _hoisted_93);
                  }), 128))
                ], 512), [
                  [vue.vModelSelect, $data.modalPointsInitialData.team]
                ])
              ]),
              vue.createElementVNode("div", _hoisted_94, [
                vue.createElementVNode("label", _hoisted_95, vue.toDisplayString($data.l10n.team_initial_points), 1),
                vue.withDirectives(vue.createElementVNode("input", {
                  id: "anwpfl-input-initial-points",
                  "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => $data.modalPointsInitialData.number = $event),
                  class: "w-100",
                  type: "number",
                  step: "1"
                }, null, 512), [
                  [vue.vModelText, $data.modalPointsInitialData.number]
                ])
              ])
            ], 64)) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_96, vue.toDisplayString($data.l10n.attach_teams_current_table), 1))
          ]),
          vue.createElementVNode("div", _hoisted_97, [
            vue.createElementVNode("div", _hoisted_98, [
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-secondary text-capitalize",
                onClick: _cache[21] || (_cache[21] = ($event) => $data.modals.initialPoints = false)
              }, vue.toDisplayString($data.l10n.close), 1),
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-primary mx-2",
                onClick: _cache[22] || (_cache[22] = vue.withModifiers(($event) => $options.addInitialPoints(), ["prevent"]))
              }, vue.toDisplayString($data.l10n.save_changes), 1)
            ])
          ])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]);
  }
  const AppStanding = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);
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
  function h$1(t, e, n) {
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
        var o = h$1(t, "transform");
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
          if (r && r.getBoundingClientRect && (h$1(r, "transform") !== "none" || n && h$1(r, "position") !== "static")) {
            var m = r.getBoundingClientRect();
            a -= m.top + parseInt(h$1(r, "border-top-width")), l -= m.left + parseInt(h$1(r, "border-left-width")), s = a + i.height, u = l + i.width;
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
      if (a[i].style.display !== "none" && a[i] !== p$1.ghost && (o || a[i] !== p$1.dragged) && Q(a[i], n.draggable, t, false)) {
        if (r === e)
          return a[i];
        r++;
      }
      i++;
    }
    return null;
  }
  function ht(t, e) {
    for (var n = t.lastElementChild; n && (n === p$1.ghost || h$1(n, "display") === "none" || e && !We(n, e)); )
      n = n.previousElementSibling;
    return n || null;
  }
  function J(t, e) {
    var n = 0;
    if (!t || !t.parentNode)
      return -1;
    for (; t = t.previousElementSibling; )
      t.nodeName.toUpperCase() !== "TEMPLATE" && t !== p$1.clone && (!e || We(t, e)) && n++;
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
        var r = h$1(n);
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
            if (!(h$1(r, "display") === "none" || r === p$1.ghost)) {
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
          var s = 0, u = l.target, d = u.fromRect, f2 = P(u), m = u.prevFromRect, y = u.prevToRect, b2 = l.rect, w = ye(u, true);
          w && (f2.top -= w.f, f2.left -= w.e), u.toRect = f2, u.thisAnimationDuration && Je(m, f2) && !Je(d, f2) && // Make sure animatingRect is on line between toRect & fromRect
          (b2.top - f2.top) / (b2.left - f2.left) === (d.top - f2.top) / (d.left - f2.left) && (s = Bn(b2, m, y, r.options)), Je(f2, d) || (u.prevFromRect = d, u.prevToRect = f2, s || (s = r.options.animation), r.animate(u, b2, f2, s)), s && (i = true, a = Math.max(a, s), clearTimeout(u.animationResetTimer), u.animationResetTimer = setTimeout(function() {
            u.animationTime = 0, u.prevFromRect = null, u.fromRect = null, u.prevToRect = null, u.thisAnimationDuration = null;
          }, s), u.thisAnimationDuration = s);
        }), clearTimeout(e), i ? e = setTimeout(function() {
          typeof o == "function" && o();
        }, a) : typeof o == "function" && o(), t = [];
      },
      animate: function(o, r, i, a) {
        if (a) {
          h$1(o, "transition", ""), h$1(o, "transform", "");
          var l = ye(this.el), s = l && l.a, u = l && l.d, d = (r.left - i.left) / (s || 1), f2 = (r.top - i.top) / (u || 1);
          o.animatingX = !!d, o.animatingY = !!f2, h$1(o, "transform", "translate3d(" + d + "px," + f2 + "px,0)"), this.forRepaintDummy = Yn(o), h$1(o, "transition", "transform " + a + "ms" + (this.options.easing ? " " + this.options.easing : "")), h$1(o, "transform", "translate3d(0,0,0)"), typeof o.animated == "number" && clearTimeout(o.animated), o.animated = setTimeout(function() {
            h$1(o, "transition", ""), h$1(o, "transform", ""), o.animated = false, o.animatingX = false, o.animatingY = false;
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
    var e = t.sortable, n = t.rootEl, o = t.name, r = t.targetEl, i = t.cloneEl, a = t.toEl, l = t.fromEl, s = t.oldIndex, u = t.newIndex, d = t.oldDraggableIndex, f2 = t.newDraggableIndex, m = t.originalEvent, y = t.putSortable, b2 = t.extraEventProperties;
    if (e = e || n && n[q], !!e) {
      var w, L = e.options, G2 = "on" + o.charAt(0).toUpperCase() + o.substr(1);
      window.CustomEvent && !ae && !xe ? w = new CustomEvent(o, {
        bubbles: true,
        cancelable: true
      }) : (w = document.createEvent("Event"), w.initEvent(o, true, true)), w.to = a || n, w.from = l || n, w.item = r || n, w.clone = i, w.oldIndex = s, w.newIndex = u, w.oldDraggableIndex = d, w.newDraggableIndex = f2, w.originalEvent = m, w.pullMode = y ? y.lastPutMode : void 0;
      var R = ne(ne({}, b2), Ne.getEventProperties(o, e));
      for (var j2 in R)
        w[j2] = R[j2];
      n && n.dispatchEvent(w), L[G2] && L[G2].call(e, w);
    }
  }
  var Hn = ["evt"], z = function(e, n) {
    var o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = o.evt, i = xn(o, Hn);
    Ne.pluginEvent.bind(p$1)(e, n, ne({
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
      activeSortable: p$1.active,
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
    var o = h$1(e), r = parseInt(o.width) - parseInt(o.paddingLeft) - parseInt(o.paddingRight) - parseInt(o.borderLeftWidth) - parseInt(o.borderRightWidth), i = we(e, 0, n), a = we(e, 1, n), l = i && h$1(i), s = a && h$1(a), u = l && parseInt(l.marginLeft) + parseInt(l.marginRight) + P(i).width, d = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + P(a).width;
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
        var m = (a ? l : s).options.group.name;
        return i === true || typeof i == "string" && i === m || i.join && i.indexOf(m) > -1;
      };
    }
    var o = {}, r = e.group;
    (!r || Ye(r) != "object") && (r = {
      name: r
    }), o.name = r.name, o.checkPull = n(r.pull, true), o.checkPut = n(r.put), o.revertClone = r.revertClone, e.group = o;
  }, Zt = function() {
    !qt && g && h$1(g, "display", "none");
  }, Qt = function() {
    !qt && g && h$1(g, "display", "");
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
  function p$1(t, e) {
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
      supportPointer: p$1.supportPointer !== false && "PointerEvent" in window && !Te,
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
  p$1.prototype = /** @lends Sortable.prototype */
  {
    constructor: p$1,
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
        if (T = i, c = o, O = c.parentNode, pe = c.nextSibling, Be = o, Me = a.group, p$1.dragged = c, de = {
          target: c,
          clientX: (n || e).clientX,
          clientY: (n || e).clientY
        }, Pt = de.clientX - u.left, Mt = de.clientY - u.top, this._lastX = (n || e).clientX, this._lastY = (n || e).clientY, c.style["will-change"] = "all", s = function() {
          if (z("delayEnded", r, {
            evt: e
          }), p$1.eventCanceled) {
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
          if (p$1.eventCanceled) {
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
        !e && V(c, o.dragClass, false), V(c, o.ghostClass, true), p$1.active = this, e && this._appendGhost(), W({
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
        if (!p$1.active && !ve) {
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
          var m = "matrix(".concat(a.a, ",").concat(a.b, ",").concat(a.c, ",").concat(a.d, ",").concat(a.e, ",").concat(a.f, ")");
          h$1(g, "webkitTransform", m), h$1(g, "mozTransform", m), h$1(g, "msTransform", m), h$1(g, "transform", m), Qe = d, et = f2, Z = i;
        }
        e.cancelable && e.preventDefault();
      }
    },
    _appendGhost: function() {
      if (!g) {
        var e = this.options.fallbackOnBody ? document.body : T, n = P(c, true, Re, true, e), o = this.options;
        if (Re) {
          for (H = e; h$1(H, "position") === "static" && h$1(H, "transform") === "none" && H !== document; )
            H = H.parentNode;
          H !== document.body && H !== document.documentElement ? (H === document && (H = te()), n.top += H.scrollTop, n.left += H.scrollLeft) : H = te(), tt = Nt(H);
        }
        g = c.cloneNode(true), V(g, o.ghostClass, false), V(g, o.fallbackClass, true), V(g, o.dragClass, true), h$1(g, "transition", ""), h$1(g, "transform", ""), h$1(g, "box-sizing", "border-box"), h$1(g, "margin", 0), h$1(g, "top", n.top), h$1(g, "left", n.left), h$1(g, "width", n.width), h$1(g, "height", n.height), h$1(g, "opacity", "0.8"), h$1(g, "position", Re ? "absolute" : "fixed"), h$1(g, "zIndex", "100000"), h$1(g, "pointerEvents", "none"), p$1.ghost = g, e.appendChild(g), h$1(g, "transform-origin", Pt / parseInt(g.style.width) * 100 + "% " + Mt / parseInt(g.style.height) * 100 + "%");
      }
    },
    _onDragStart: function(e, n) {
      var o = this, r = e.dataTransfer, i = o.options;
      if (z("dragStart", this, {
        evt: e
      }), p$1.eventCanceled) {
        this._onDrop();
        return;
      }
      z("setupClone", this), p$1.eventCanceled || (C = Vt(c), C.removeAttribute("id"), C.draggable = false, C.style["will-change"] = "", this._hideClone(), V(C, this.options.chosenClass, false), p$1.clone = C), o.cloneId = He(function() {
        z("clone", o), !p$1.eventCanceled && (o.options.removeCloneOnHide || T.insertBefore(C, c), o._hideClone(), W({
          sortable: o,
          name: "clone"
        }));
      }), !n && V(c, i.dragClass, true), n ? (Ge = true, o._loopId = setInterval(o._emulateDragOver, 50)) : (E(document, "mouseup", o._onDrop), E(document, "touchend", o._onDrop), E(document, "touchcancel", o._onDrop), r && (r.effectAllowed = "move", i.setData && i.setData.call(o, r, c)), S(document, "drop", o), h$1(c, "transform", "translateZ(0)")), ve = true, o._dragStartId = He(o._dragStarted.bind(o, n, e)), S(document, "selectstart", o), Se = true, Te && h$1(document.body, "user-select", "none");
    },
    // Returns true - if no further action is needed (either inserted or another condition)
    _onDragOver: function(e) {
      var n = this.el, o = e.target, r, i, a, l = this.options, s = l.group, u = p$1.active, d = Me === s, f2 = l.sort, m = Y || u, y, b2 = this, w = false;
      if (lt)
        return;
      function L(ee, Ee) {
        z(ee, b2, ne({
          evt: e,
          isOwner: d,
          axis: y ? "vertical" : "horizontal",
          revert: a,
          dragRect: r,
          targetRect: i,
          canSort: f2,
          fromSortable: m,
          target: o,
          completed: R,
          onMove: function(vt, rn) {
            return Xe(T, n, c, r, vt, P(vt), e, rn);
          },
          changed: j2
        }, Ee));
      }
      function G2() {
        L("dragOverAnimationCapture"), b2.captureAnimationState(), b2 !== m && m.captureAnimationState();
      }
      function R(ee) {
        return L("dragOverCompleted", {
          insertion: ee
        }), ee && (d ? u._hideClone() : u._showClone(b2), b2 !== m && (V(c, Y ? Y.options.ghostClass : u.options.ghostClass, false), V(c, l.ghostClass, true)), Y !== b2 && b2 !== p$1.active ? Y = b2 : b2 === p$1.active && Y && (Y = null), m === b2 && (b2._ignoreWhileAnimating = o), b2.animateAll(function() {
          L("dragOverAnimationComplete"), b2._ignoreWhileAnimating = null;
        }), b2 !== m && (m.animateAll(), m._ignoreWhileAnimating = null)), (o === c && !c.animated || o === n && !o.animated) && (me = null), !l.dragoverBubble && !e.rootEl && o !== document && (c.parentNode[q]._isOutsideThisEl(e.target), !ee && he(e)), !l.dragoverBubble && e.stopPropagation && e.stopPropagation(), w = true;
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
      if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), o = Q(o, l.draggable, n, true), L("dragOver"), p$1.eventCanceled)
        return w;
      if (c.contains(e.target) || o.animated && o.animatingX && o.animatingY || b2._ignoreWhileAnimating === o)
        return R(false);
      if (Ge = false, u && !l.disabled && (d ? f2 || (a = O !== T) : Y === this || (this.lastPutMode = Me.checkPull(this, u, c, e)) && s.checkPut(this, u, c, e))) {
        if (y = this._getDirection(e, o) === "vertical", r = P(c), L("dragOverValid"), p$1.eventCanceled)
          return w;
        if (a)
          return O = T, G2(), this._hideClone(), L("revert"), p$1.eventCanceled || (pe ? T.insertBefore(c, pe) : T.appendChild(c)), R(true);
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
          var I;
          if (K2 !== 0) {
            var _ = J(c);
            do
              _ -= K2, I = O.children[_];
            while (I && (h$1(I, "display") === "none" || I === g));
          }
          if (K2 === 0 || I === o)
            return R(false);
          me = o, Ie = K2;
          var x = o.nextElementSibling, M = false;
          M = K2 === 1;
          var F = Xe(T, n, c, r, o, i, e, M);
          if (F !== false)
            return (F === 1 || F === -1) && (M = F === 1), lt = true, setTimeout(Un, 30), G2(), M && !x ? n.appendChild(c) : o.parentNode.insertBefore(c, M ? x : o), D && Ut(D, 0, A - D.scrollTop), O = c.parentNode, oe2 !== void 0 && !Fe && (ke = Math.abs(oe2 - P(o)[v2])), j2(), R(true);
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
      }), O = c && c.parentNode, $ = J(c), se = J(c, o.draggable), p$1.eventCanceled) {
        this._nulling();
        return;
      }
      ve = false, Fe = false, Ae = false, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), st(this.cloneId), st(this._dragStartId), this.nativeDraggable && (E(document, "drop", this), E(n, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), Te && h$1(document.body, "user-select", ""), h$1(c, "transform", ""), e && (Se && (e.cancelable && e.preventDefault(), !o.dropBubble && e.stopPropagation()), g && g.parentNode && g.parentNode.removeChild(g), (T === O || Y && Y.lastPutMode !== "clone") && C && C.parentNode && C.parentNode.removeChild(C), c && (this.nativeDraggable && E(c, "dragend", this), nt(c), c.style["will-change"] = "", Se && !ve && V(c, Y ? Y.options.ghostClass : this.options.ghostClass, false), V(c, this.options.chosenClass, false), W({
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
      })), p$1.active && (($ == null || $ === -1) && ($ = be, se = Oe), W({
        sortable: this,
        name: "end",
        toEl: O,
        originalEvent: e
      }), this.save()))), this._nulling();
    },
    _nulling: function() {
      z("nulling", this), T = c = O = g = pe = C = Be = ue = de = Z = Se = $ = se = be = Oe = me = Ie = Y = Me = p$1.dragged = p$1.ghost = p$1.clone = p$1.active = null, ze.forEach(function(e) {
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
        if (z("hideClone", this), p$1.eventCanceled)
          return;
        h$1(C, "display", "none"), this.options.removeCloneOnHide && C.parentNode && C.parentNode.removeChild(C), ue = true;
      }
    },
    _showClone: function(e) {
      if (e.lastPutMode !== "clone") {
        this._hideClone();
        return;
      }
      if (ue) {
        if (z("showClone", this), p$1.eventCanceled)
          return;
        c.parentNode == T && !this.options.group.revertClone ? T.insertBefore(C, c) : pe ? T.insertBefore(C, pe) : T.appendChild(C), this.options.group.revertClone && this.animate(c, C), h$1(C, "display", ""), ue = false;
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
    var s = o ? t.clientY : t.clientX, u = o ? n.height : n.width, d = o ? n.top : n.left, f2 = o ? n.bottom : n.right, m = false;
    if (!a) {
      if (l && ke < u * r) {
        if (!Ae && (Ie === 1 ? s > d + u * i / 2 : s < f2 - u * i / 2) && (Ae = true), Ae)
          m = true;
        else if (Ie === 1 ? s < d + ke : s > f2 - ke)
          return -Ie;
      } else if (s > d + u * (1 - r) / 2 && s < f2 - u * (1 - r) / 2)
        return Kn(e);
    }
    return m = m || a, m && (s < d + u * i / 2 || s > f2 - u * i / 2) ? s > d + u / 2 ? 1 : -1 : 0;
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
    (p$1.active || ve) && t.cancelable && t.preventDefault();
  });
  p$1.utils = {
    on: S,
    off: E,
    css: h$1,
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
  p$1.get = function(t) {
    return t[q];
  };
  p$1.mount = function() {
    for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++)
      e[n] = arguments[n];
    e[0].constructor === Array && (e = e[0]), e.forEach(function(o) {
      if (!o.prototype || !o.prototype.constructor)
        throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(o));
      o.utils && (p$1.utils = ne(ne({}, p$1.utils), o.utils)), Ne.mount(o);
    });
  };
  p$1.create = function(t, e) {
    return new p$1(t, e);
  };
  p$1.version = Nn;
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
      var f2 = 0, m = De;
      do {
        var y = m, b2 = P(y), w = b2.top, L = b2.bottom, G2 = b2.left, R = b2.right, j2 = b2.width, B = b2.height, X2 = void 0, K2 = void 0, oe2 = y.scrollWidth, le2 = y.scrollHeight, k = h$1(y), v2 = y.scrollLeft, D = y.scrollTop;
        y === s ? (X2 = j2 < oe2 && (k.overflowX === "auto" || k.overflowX === "scroll" || k.overflowX === "visible"), K2 = B < le2 && (k.overflowY === "auto" || k.overflowY === "scroll" || k.overflowY === "visible")) : (X2 = j2 < oe2 && (k.overflowX === "auto" || k.overflowX === "scroll"), K2 = B < le2 && (k.overflowY === "auto" || k.overflowY === "scroll"));
        var A = X2 && (Math.abs(R - r) <= a && v2 + j2 < oe2) - (Math.abs(G2 - r) <= a && !!v2), I = K2 && (Math.abs(L - i) <= a && D + B < le2) - (Math.abs(w - i) <= a && !!D);
        if (!N[f2])
          for (var _ = 0; _ <= f2; _++)
            N[_] || (N[_] = {});
        (N[f2].vx != A || N[f2].vy != I || N[f2].el !== y) && (N[f2].el = y, N[f2].vx = A, N[f2].vy = I, clearInterval(N[f2].pid), (A != 0 || I != 0) && (u = true, N[f2].pid = setInterval(function() {
          o && this.layer === 0 && p$1.active._onTouchMove(Ue);
          var x = N[this.layer].vy ? N[this.layer].vy * l : 0, M = N[this.layer].vx ? N[this.layer].vx * l : 0;
          typeof d == "function" && d.call(p$1.dragged.parentNode[q], M, x, t, Ue, N[this.layer].el) !== "continue" || Ut(N[this.layer].el, M, x);
        }.bind({
          layer: f2
        }), 24))), f2++;
      } while (e.bubbleScroll && m !== s && (m = ce(m, false)));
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
  p$1.mount(new Qn());
  p$1.mount(gt, pt);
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
    function m(v2) {
      var F;
      const { from: D, oldIndex: A, item: I } = v2, _ = Array.from(D.childNodes);
      n = u && !d ? _.slice(0, -1) : _;
      const x = vue.unref((F = vue.unref(r)) == null ? void 0 : F[A]), M = s(x);
      Xt(x, M), I[Yt] = M;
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
      const { from: D, item: A, oldIndex: I, oldDraggableIndex: _, pullMode: x, clone: M } = v2;
      if (Tt(D, A, I), x === "clone") {
        Ke(M);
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
      const { from: D, item: A, oldIndex: I, oldDraggableIndex: _, newDraggableIndex: x } = v2;
      if (Ke(A), Tt(D, A, I), vue.isRef(r)) {
        const M = [...vue.unref(r)];
        r.value = St(
          M,
          _,
          x
        );
        return;
      }
      St(vue.unref(r), _, x);
    }
    function L(v2) {
      const { newIndex: D, oldIndex: A, from: I, to: _ } = v2;
      let x = null;
      const M = D === A && I === _;
      try {
        if (M) {
          let F = null;
          n == null || n.some((ee, Ee) => {
            if (F && (n == null ? void 0 : n.length) !== _.childNodes.length)
              return I.insertBefore(F, ee.nextSibling), true;
            const mt = _.childNodes[Ee];
            F = _ == null ? void 0 : _.replaceChild(ee, mt);
          });
        }
      } catch (F) {
        x = F;
      } finally {
        n = null;
      }
      vue.nextTick(() => {
        if (Xt(), x)
          throw x;
      });
    }
    const G2 = {
      onUpdate: w,
      onStart: m,
      onAdd: y,
      onRemove: b2,
      onEnd: L
    };
    function R(v2) {
      const D = vue.unref(o);
      return v2 || (v2 = En(D) ? Sn(D, e == null ? void 0 : e.$el) : D), v2 && !Tn(v2) && (v2 = v2.$el), v2 || vn("Root element not found"), v2;
    }
    function j2() {
      var I;
      const _ = (I = vue.unref(i)) != null ? I : {}, { immediate: v2, clone: D } = _, A = $e(_, ["immediate", "clone"]);
      return Ct(A, (x, M) => {
        Cn(x) && (A[x] = (F, ...ee) => {
          const Ee = oo();
          return On(F, Ee), M(F, ...ee);
        });
      }), _n(
        r === null ? {} : G2,
        A
      );
    }
    const B = (v2) => {
      v2 = R(v2), a && X2.destroy(), a = new p$1(v2, j2());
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
        const m = `on${f2.replace(/^\S/, (y) => y.toUpperCase())}`;
        return d[m] = (...y) => n(f2, ...y), d;
      }, {}), a = vue.computed(() => {
        const y = vue.toRefs(t), { modelValue: d } = y, f2 = $e(y, ["modelValue"]), m = Object.entries(f2).reduce((b2, [w, L]) => {
          const G2 = vue.unref(L);
          return G2 !== void 0 && (b2[w] = G2), b2;
        }, {});
        return fe(fe({}, i), yn(fe(fe({}, r), m)));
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
  const f = ["tabindex", "aria-checked", "aria-describedby", "aria-labelledby"], h = ["id", "name", "value", "checked", "disabled"], v = ["innerHTML"], p = ["checked"];
  b.render = function(e, l, b2, k, y, O2) {
    return vue.openBlock(), vue.createElementBlock("div", vue.mergeProps({ class: e.classList.container, tabindex: b2.disabled ? void 0 : 0, "aria-checked": e.checked, "aria-describedby": b2.describedby, "aria-labelledby": b2.labelledby, role: "switch" }, b2.aria, { onKeypress: l[1] || (l[1] = vue.withKeys(vue.withModifiers(((...l2) => e.handleSpace && e.handleSpace(...l2)), ["prevent"]), ["space"])) }), [vue.withDirectives(vue.createElementVNode("input", { type: "checkbox", id: b2.id, name: b2.name, value: b2.trueValue, checked: e.checked, disabled: b2.disabled }, null, 8, h), [[vue.vShow, false]]), vue.createElementVNode("div", { class: vue.normalizeClass(e.classList.toggle), onClick: l[0] || (l[0] = (...l2) => e.handleClick && e.handleClick(...l2)) }, [vue.createElementVNode("span", { class: vue.normalizeClass(e.classList.handle) }, null, 2), vue.renderSlot(e.$slots, "label", { checked: e.checked, classList: e.classList }, (() => [vue.createElementVNode("span", { class: vue.normalizeClass(e.classList.label), innerHTML: e.label }, null, 10, v)])), b2.required ? (vue.openBlock(), vue.createElementBlock("input", { key: 0, type: "checkbox", style: { appearance: "none", height: "1px", margin: "0", padding: "0", fontSize: "0", background: "transparent", position: "absolute", width: "100%", bottom: "0", outline: "none" }, checked: e.checked, "aria-hidden": "true", tabindex: "-1", required: "" }, null, 8, p)) : vue.createCommentVNode("v-if", true)], 2)], 16, f);
  }, b.__file = "src/Toggle.vue";
  const app = vue.createApp(AppStanding);
  const vfm = zo();
  app.component("Draggable", lo);
  app.use(vfm);
  app.component("Toggle", b);
  window.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("sl-app-standing")) {
      app.mount("#sl-app-standing");
    }
  });
}));
})();
