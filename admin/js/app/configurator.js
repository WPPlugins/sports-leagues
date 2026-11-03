(function(){(function(global2, factory) {
  typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global2 = typeof globalThis !== "undefined" ? globalThis : global2 || self, factory(global2.Vue));
})(this, (function(vue) {
  "use strict";
  var __vite_style__ = document.createElement("style");
  __vite_style__.textContent = ":root{--vs-colors--lightest: rgba(60, 60, 60, .26);--vs-colors--light: rgba(60, 60, 60, .5);--vs-colors--dark: #333;--vs-colors--darkest: rgba(0, 0, 0, .15);--vs-search-input-color: inherit;--vs-search-input-placeholder-color: inherit;--vs-font-size: 1rem;--vs-line-height: 1.4;--vs-state-disabled-bg: rgb(248, 248, 248);--vs-state-disabled-color: var(--vs-colors--light);--vs-state-disabled-controls-color: var(--vs-colors--light);--vs-state-disabled-cursor: not-allowed;--vs-border-color: var(--vs-colors--lightest);--vs-border-width: 1px;--vs-border-style: solid;--vs-border-radius: 4px;--vs-actions-padding: 4px 6px 0 3px;--vs-controls-color: var(--vs-colors--light);--vs-controls-size: 1;--vs-controls--deselect-text-shadow: 0 1px 0 #fff;--vs-selected-bg: #f0f0f0;--vs-selected-color: var(--vs-colors--dark);--vs-selected-border-color: var(--vs-border-color);--vs-selected-border-style: var(--vs-border-style);--vs-selected-border-width: var(--vs-border-width);--vs-dropdown-bg: #fff;--vs-dropdown-color: inherit;--vs-dropdown-z-index: 1000;--vs-dropdown-min-width: 160px;--vs-dropdown-max-height: 350px;--vs-dropdown-box-shadow: 0px 3px 6px 0px var(--vs-colors--darkest);--vs-dropdown-option-bg: #000;--vs-dropdown-option-color: var(--vs-dropdown-color);--vs-dropdown-option-padding: 3px 20px;--vs-dropdown-option--active-bg: #5897fb;--vs-dropdown-option--active-color: #fff;--vs-dropdown-option--deselect-bg: #fb5858;--vs-dropdown-option--deselect-color: #fff;--vs-transition-timing-function: cubic-bezier(1, -.115, .975, .855);--vs-transition-duration: .15s}.v-select{position:relative;font-family:inherit}.v-select,.v-select *{box-sizing:border-box}:root{--vs-transition-timing-function: cubic-bezier(1, .5, .8, 1);--vs-transition-duration: .15s}@-webkit-keyframes vSelectSpinner{0%{transform:rotate(0)}to{transform:rotate(360deg)}}@keyframes vSelectSpinner{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.vs__fade-enter-active,.vs__fade-leave-active{pointer-events:none;transition:opacity var(--vs-transition-duration) var(--vs-transition-timing-function)}.vs__fade-enter,.vs__fade-leave-to{opacity:0}:root{--vs-disabled-bg: var(--vs-state-disabled-bg);--vs-disabled-color: var(--vs-state-disabled-color);--vs-disabled-cursor: var(--vs-state-disabled-cursor)}.vs--disabled .vs__dropdown-toggle,.vs--disabled .vs__clear,.vs--disabled .vs__search,.vs--disabled .vs__selected,.vs--disabled .vs__open-indicator{cursor:var(--vs-disabled-cursor);background-color:var(--vs-disabled-bg)}.v-select[dir=rtl] .vs__actions{padding:0 3px 0 6px}.v-select[dir=rtl] .vs__clear{margin-left:6px;margin-right:0}.v-select[dir=rtl] .vs__deselect{margin-left:0;margin-right:2px}.v-select[dir=rtl] .vs__dropdown-menu{text-align:right}.vs__dropdown-toggle{-webkit-appearance:none;-moz-appearance:none;appearance:none;display:flex;padding:0 0 4px;background:none;border:var(--vs-border-width) var(--vs-border-style) var(--vs-border-color);border-radius:var(--vs-border-radius);white-space:normal}.vs__selected-options{display:flex;flex-basis:100%;flex-grow:1;flex-wrap:wrap;padding:0 2px;position:relative}.vs__actions{display:flex;align-items:center;padding:var(--vs-actions-padding)}.vs--searchable .vs__dropdown-toggle{cursor:text}.vs--unsearchable .vs__dropdown-toggle{cursor:pointer}.vs--open .vs__dropdown-toggle{border-bottom-color:transparent;border-bottom-left-radius:0;border-bottom-right-radius:0}.vs__open-indicator{fill:var(--vs-controls-color);transform:scale(var(--vs-controls-size));transition:transform var(--vs-transition-duration) var(--vs-transition-timing-function);transition-timing-function:var(--vs-transition-timing-function)}.vs--open .vs__open-indicator{transform:rotate(180deg) scale(var(--vs-controls-size))}.vs--loading .vs__open-indicator{opacity:0}.vs__clear{fill:var(--vs-controls-color);padding:0;border:0;background-color:transparent;cursor:pointer;margin-right:8px}.vs__dropdown-menu{display:block;box-sizing:border-box;position:absolute;top:calc(100% - var(--vs-border-width));left:0;z-index:var(--vs-dropdown-z-index);padding:5px 0;margin:0;width:100%;max-height:var(--vs-dropdown-max-height);min-width:var(--vs-dropdown-min-width);overflow-y:auto;box-shadow:var(--vs-dropdown-box-shadow);border:var(--vs-border-width) var(--vs-border-style) var(--vs-border-color);border-top-style:none;border-radius:0 0 var(--vs-border-radius) var(--vs-border-radius);text-align:left;list-style:none;background:var(--vs-dropdown-bg);color:var(--vs-dropdown-color)}.vs__no-options{text-align:center}.vs__dropdown-option{line-height:1.42857143;display:block;padding:var(--vs-dropdown-option-padding);clear:both;color:var(--vs-dropdown-option-color);white-space:nowrap;cursor:pointer}.vs__dropdown-option--highlight{background:var(--vs-dropdown-option--active-bg);color:var(--vs-dropdown-option--active-color)}.vs__dropdown-option--deselect{background:var(--vs-dropdown-option--deselect-bg);color:var(--vs-dropdown-option--deselect-color)}.vs__dropdown-option--disabled{background:var(--vs-state-disabled-bg);color:var(--vs-state-disabled-color);cursor:var(--vs-state-disabled-cursor)}.vs__selected{display:flex;align-items:center;background-color:var(--vs-selected-bg);border:var(--vs-selected-border-width) var(--vs-selected-border-style) var(--vs-selected-border-color);border-radius:var(--vs-border-radius);color:var(--vs-selected-color);line-height:var(--vs-line-height);margin:4px 2px 0;padding:0 .25em;z-index:0}.vs__deselect{display:inline-flex;-webkit-appearance:none;-moz-appearance:none;appearance:none;margin-left:4px;padding:0;border:0;cursor:pointer;background:none;fill:var(--vs-controls-color);text-shadow:var(--vs-controls--deselect-text-shadow)}.vs--single .vs__selected{background-color:transparent;border-color:transparent}.vs--single.vs--open .vs__selected,.vs--single.vs--loading .vs__selected{position:absolute;opacity:.4}.vs--single.vs--searching .vs__selected{display:none}.vs__search::-webkit-search-cancel-button{display:none}.vs__search::-webkit-search-decoration,.vs__search::-webkit-search-results-button,.vs__search::-webkit-search-results-decoration,.vs__search::-ms-clear{display:none}.vs__search,.vs__search:focus{color:var(--vs-search-input-color);-webkit-appearance:none;-moz-appearance:none;appearance:none;line-height:var(--vs-line-height);font-size:var(--vs-font-size);border:1px solid transparent;border-left:none;outline:none;margin:4px 0 0;padding:0 7px;background:none;box-shadow:none;width:0;max-width:100%;flex-grow:1;z-index:1}.vs__search::-moz-placeholder{color:var(--vs-search-input-placeholder-color)}.vs__search::placeholder{color:var(--vs-search-input-placeholder-color)}.vs--unsearchable .vs__search{opacity:1}.vs--unsearchable:not(.vs--disabled) .vs__search{cursor:pointer}.vs--single.vs--searching:not(.vs--open):not(.vs--loading) .vs__search{opacity:.2}.vs__spinner{align-self:center;opacity:0;font-size:5px;text-indent:-9999em;overflow:hidden;border-top:.9em solid rgba(100,100,100,.1);border-right:.9em solid rgba(100,100,100,.1);border-bottom:.9em solid rgba(100,100,100,.1);border-left:.9em solid rgba(60,60,60,.45);transform:translateZ(0) scale(var(--vs-controls--spinner-size, var(--vs-controls-size)));-webkit-animation:vSelectSpinner 1.1s infinite linear;animation:vSelectSpinner 1.1s infinite linear;transition:opacity .1s}.vs__spinner,.vs__spinner:after{border-radius:50%;width:5em;height:5em;transform:scale(var(--vs-controls--spinner-size, var(--vs-controls-size)))}.vs--loading .vs__spinner{opacity:1}.toggle-container{display:inline-block}.toggle-container:focus{box-shadow:0 0 0 var(--toggle-ring-width,3px) var(--toggle-ring-color,rgba(16,185,129,.188));outline:none}.toggle{align-items:center;border:var(--toggle-border,.125rem) solid;border-radius:999px;box-sizing:content-box;cursor:pointer;display:flex;font-size:var(--toggle-font-size,.75rem);height:var(--toggle-height,1.25rem);line-height:1;position:relative;transition:all .3s;width:var(--toggle-width,3rem)}.toggle-on{background:var(--toggle-bg-on,#10b981);border-color:var(--toggle-border-on,#10b981);color:var(--toggle-text-on,#fff);justify-content:flex-start}.toggle-off{background:var(--toggle-bg-off,#e5e7eb);border-color:var(--toggle-border-off,#e5e7eb);color:var(--toggle-text-off,#374151);justify-content:flex-end}.toggle-on-disabled{background:var(--toggle-bg-on-disabled,#d1d5db);border-color:var(--toggle-border-on-disabled,#d1d5db);color:var(--toggle-text-on-disabled,#9ca3af);cursor:not-allowed;justify-content:flex-start}.toggle-off-disabled{background:var(--toggle-bg-off-disabled,#e5e7eb);border-color:var(--toggle-border-off-disabled,#e5e7eb);color:var(--toggle-text-off-disabled,#9ca3af);cursor:not-allowed;justify-content:flex-end}.toggle-handle{background:var(--toggle-handle-enabled,#fff);border-radius:50%;display:inline-block;height:var(--toggle-height,1.25rem);position:absolute;top:0;transition-duration:var(--toggle-duration,.15s);transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);width:var(--toggle-height,1.25rem)}.toggle-handle-on{left:100%;transform:translate(-100%)}.toggle-handle-off{left:0}.toggle-handle-on-disabled{background:var(--toggle-handle-disabled,#f3f4f6);left:100%;transform:translate(-100%)}.toggle-handle-off-disabled{background:var(--toggle-handle-disabled,#f3f4f6);left:0}.toggle-label{box-sizing:border-box;text-align:center;-webkit-user-select:none;-moz-user-select:none;user-select:none;white-space:nowrap;width:calc(var(--toggle-width, 3.25rem) - var(--toggle-height, 1.25rem))}.vfm--fixed{position:fixed}.vfm--absolute{position:absolute}.vfm--inset{inset:0}.vfm--overlay{z-index:-1;background-color:#00000080}.vfm--prevent-none{pointer-events:none}.vfm--prevent-auto{pointer-events:auto}.vfm--outline-none:focus{outline:none}@keyframes fade-in{0%{opacity:0}to{opacity:1}}@keyframes fade-out{0%{opacity:1}to{opacity:0}}.vfm-fade-enter-active{animation:fade-in .3s ease}.vfm-fade-leave-active{animation:fade-out .3s ease}.vfm-bounce-back{transition-property:transform;transition-duration:.3s}.vfm-slide-up-enter-active,.vfm-slide-up-leave-active,.vfm-slide-down-enter-active,.vfm-slide-down-leave-active{transition:transform .3s ease}.vfm-slide-down-enter-from,.vfm-slide-down-leave-to{transform:translateY(100vh)!important}.vfm-slide-up-enter-from,.vfm-slide-up-leave-to{transform:translateY(-100vh)!important}.vfm-slide-right-enter-active,.vfm-slide-right-leave-active,.vfm-slide-left-enter-active,.vfm-slide-left-leave-active{transition:transform .3s ease}.vfm-slide-right-enter-from,.vfm-slide-right-leave-to{transform:translate(100vw)!important}.vfm-slide-left-enter-from,.vfm-slide-left-leave-to{transform:translate(-100vw)!important}.vfm-swipe-banner-back,.vfm-swipe-banner-forward{position:fixed;top:0;bottom:0;width:27px;z-index:10}.vfm-swipe-banner-back{left:0}.vfm-swipe-banner-forward{right:0}\n/*$vite$:1*/";
  document.head.appendChild(__vite_style__);
  function bind(fn, thisArg) {
    return function wrap() {
      return fn.apply(thisArg, arguments);
    };
  }
  const { toString: toString$1 } = Object.prototype;
  const { getPrototypeOf } = Object;
  const { iterator, toStringTag } = Symbol;
  const kindOf = /* @__PURE__ */ ((cache) => (thing) => {
    const str = toString$1.call(thing);
    return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
  })(/* @__PURE__ */ Object.create(null));
  const kindOfTest = (type) => {
    type = type.toLowerCase();
    return (thing) => kindOf(thing) === type;
  };
  const typeOfTest = (type) => (thing) => typeof thing === type;
  const { isArray: isArray$1 } = Array;
  const isUndefined = typeOfTest("undefined");
  function isBuffer$1(val) {
    return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && isFunction$2(val.constructor.isBuffer) && val.constructor.isBuffer(val);
  }
  const isArrayBuffer = kindOfTest("ArrayBuffer");
  function isArrayBufferView(val) {
    let result;
    if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
      result = ArrayBuffer.isView(val);
    } else {
      result = val && val.buffer && isArrayBuffer(val.buffer);
    }
    return result;
  }
  const isString = typeOfTest("string");
  const isFunction$2 = typeOfTest("function");
  const isNumber = typeOfTest("number");
  const isObject$2 = (thing) => thing !== null && typeof thing === "object";
  const isBoolean = (thing) => thing === true || thing === false;
  const isPlainObject = (val) => {
    if (kindOf(val) !== "object") {
      return false;
    }
    const prototype2 = getPrototypeOf(val);
    return (prototype2 === null || prototype2 === Object.prototype || Object.getPrototypeOf(prototype2) === null) && !(toStringTag in val) && !(iterator in val);
  };
  const isEmptyObject = (val) => {
    if (!isObject$2(val) || isBuffer$1(val)) {
      return false;
    }
    try {
      return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
    } catch (e) {
      return false;
    }
  };
  const isDate = kindOfTest("Date");
  const isFile = kindOfTest("File");
  const isReactNativeBlob = (value) => {
    return !!(value && typeof value.uri !== "undefined");
  };
  const isReactNative = (formData) => formData && typeof formData.getParts !== "undefined";
  const isBlob = kindOfTest("Blob");
  const isFileList = kindOfTest("FileList");
  const isStream = (val) => isObject$2(val) && isFunction$2(val.pipe);
  function getGlobal() {
    if (typeof globalThis !== "undefined") return globalThis;
    if (typeof self !== "undefined") return self;
    if (typeof window !== "undefined") return window;
    if (typeof global !== "undefined") return global;
    return {};
  }
  const G$2 = getGlobal();
  const FormDataCtor = typeof G$2.FormData !== "undefined" ? G$2.FormData : void 0;
  const isFormData = (thing) => {
    if (!thing) return false;
    if (FormDataCtor && thing instanceof FormDataCtor) return true;
    const proto = getPrototypeOf(thing);
    if (!proto || proto === Object.prototype) return false;
    if (!isFunction$2(thing.append)) return false;
    const kind = kindOf(thing);
    return kind === "formdata" || // detect form-data instance
    kind === "object" && isFunction$2(thing.toString) && thing.toString() === "[object FormData]";
  };
  const isURLSearchParams = kindOfTest("URLSearchParams");
  const [isReadableStream, isRequest, isResponse, isHeaders] = [
    "ReadableStream",
    "Request",
    "Response",
    "Headers"
  ].map(kindOfTest);
  const trim = (str) => {
    return str.trim ? str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
  };
  function forEach(obj, fn, { allOwnKeys = false } = {}) {
    if (obj === null || typeof obj === "undefined") {
      return;
    }
    let i;
    let l;
    if (typeof obj !== "object") {
      obj = [obj];
    }
    if (isArray$1(obj)) {
      for (i = 0, l = obj.length; i < l; i++) {
        fn.call(null, obj[i], i, obj);
      }
    } else {
      if (isBuffer$1(obj)) {
        return;
      }
      const keys2 = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
      const len = keys2.length;
      let key;
      for (i = 0; i < len; i++) {
        key = keys2[i];
        fn.call(null, obj[key], key, obj);
      }
    }
  }
  function findKey(obj, key) {
    if (isBuffer$1(obj)) {
      return null;
    }
    key = key.toLowerCase();
    const keys2 = Object.keys(obj);
    let i = keys2.length;
    let _key;
    while (i-- > 0) {
      _key = keys2[i];
      if (key === _key.toLowerCase()) {
        return _key;
      }
    }
    return null;
  }
  const _global = (() => {
    if (typeof globalThis !== "undefined") return globalThis;
    return typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
  })();
  const isContextDefined = (context) => !isUndefined(context) && context !== _global;
  function merge(...objs) {
    const { caseless, skipUndefined } = isContextDefined(this) && this || {};
    const result = {};
    const assignValue2 = (val, key) => {
      if (key === "__proto__" || key === "constructor" || key === "prototype") {
        return;
      }
      const targetKey = caseless && findKey(result, key) || key;
      const existing = hasOwnProperty$9(result, targetKey) ? result[targetKey] : void 0;
      if (isPlainObject(existing) && isPlainObject(val)) {
        result[targetKey] = merge(existing, val);
      } else if (isPlainObject(val)) {
        result[targetKey] = merge({}, val);
      } else if (isArray$1(val)) {
        result[targetKey] = val.slice();
      } else if (!skipUndefined || !isUndefined(val)) {
        result[targetKey] = val;
      }
    };
    for (let i = 0, l = objs.length; i < l; i++) {
      objs[i] && forEach(objs[i], assignValue2);
    }
    return result;
  }
  const extend = (a, b2, thisArg, { allOwnKeys } = {}) => {
    forEach(
      b2,
      (val, key) => {
        if (thisArg && isFunction$2(val)) {
          Object.defineProperty(a, key, {
            // Null-proto descriptor so a polluted Object.prototype.get cannot
            // hijack defineProperty's accessor-vs-data resolution.
            __proto__: null,
            value: bind(val, thisArg),
            writable: true,
            enumerable: true,
            configurable: true
          });
        } else {
          Object.defineProperty(a, key, {
            __proto__: null,
            value: val,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      },
      { allOwnKeys }
    );
    return a;
  };
  const stripBOM = (content) => {
    if (content.charCodeAt(0) === 65279) {
      content = content.slice(1);
    }
    return content;
  };
  const inherits = (constructor, superConstructor, props, descriptors) => {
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
  const toFlatObject = (sourceObj, destObj, filter, propFilter) => {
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
  const endsWith = (str, searchString, position) => {
    str = String(str);
    if (position === void 0 || position > str.length) {
      position = str.length;
    }
    position -= searchString.length;
    const lastIndex = str.indexOf(searchString, position);
    return lastIndex !== -1 && lastIndex === position;
  };
  const toArray = (thing) => {
    if (!thing) return null;
    if (isArray$1(thing)) return thing;
    let i = thing.length;
    if (!isNumber(i)) return null;
    const arr = new Array(i);
    while (i-- > 0) {
      arr[i] = thing[i];
    }
    return arr;
  };
  const isTypedArray$1 = /* @__PURE__ */ ((TypedArray) => {
    return (thing) => {
      return TypedArray && thing instanceof TypedArray;
    };
  })(typeof Uint8Array !== "undefined" && getPrototypeOf(Uint8Array));
  const forEachEntry = (obj, fn) => {
    const generator = obj && obj[iterator];
    const _iterator = generator.call(obj);
    let result;
    while ((result = _iterator.next()) && !result.done) {
      const pair = result.value;
      fn.call(obj, pair[0], pair[1]);
    }
  };
  const matchAll = (regExp, str) => {
    let matches2;
    const arr = [];
    while ((matches2 = regExp.exec(str)) !== null) {
      arr.push(matches2);
    }
    return arr;
  };
  const isHTMLForm = kindOfTest("HTMLFormElement");
  const toCamelCase = (str) => {
    return str.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function replacer(m2, p1, p2) {
      return p1.toUpperCase() + p2;
    });
  };
  const hasOwnProperty$9 = (({ hasOwnProperty: hasOwnProperty2 }) => (obj, prop) => hasOwnProperty2.call(obj, prop))(Object.prototype);
  const isRegExp = kindOfTest("RegExp");
  const reduceDescriptors = (obj, reducer) => {
    const descriptors = Object.getOwnPropertyDescriptors(obj);
    const reducedDescriptors = {};
    forEach(descriptors, (descriptor, name) => {
      let ret;
      if ((ret = reducer(descriptor, name, obj)) !== false) {
        reducedDescriptors[name] = ret || descriptor;
      }
    });
    Object.defineProperties(obj, reducedDescriptors);
  };
  const freezeMethods = (obj) => {
    reduceDescriptors(obj, (descriptor, name) => {
      if (isFunction$2(obj) && ["arguments", "caller", "callee"].includes(name)) {
        return false;
      }
      const value = obj[name];
      if (!isFunction$2(value)) return;
      descriptor.enumerable = false;
      if ("writable" in descriptor) {
        descriptor.writable = false;
        return;
      }
      if (!descriptor.set) {
        descriptor.set = () => {
          throw Error("Can not rewrite read-only method '" + name + "'");
        };
      }
    });
  };
  const toObjectSet = (arrayOrString, delimiter) => {
    const obj = {};
    const define2 = (arr) => {
      arr.forEach((value) => {
        obj[value] = true;
      });
    };
    isArray$1(arrayOrString) ? define2(arrayOrString) : define2(String(arrayOrString).split(delimiter));
    return obj;
  };
  const noop$1 = () => {
  };
  const toFiniteNumber = (value, defaultValue) => {
    return value != null && Number.isFinite(value = +value) ? value : defaultValue;
  };
  function isSpecCompliantForm(thing) {
    return !!(thing && isFunction$2(thing.append) && thing[toStringTag] === "FormData" && thing[iterator]);
  }
  const toJSONObject = (obj) => {
    const stack = new Array(10);
    const visit = (source, i) => {
      if (isObject$2(source)) {
        if (stack.indexOf(source) >= 0) {
          return;
        }
        if (isBuffer$1(source)) {
          return source;
        }
        if (!("toJSON" in source)) {
          stack[i] = source;
          const target = isArray$1(source) ? [] : {};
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
  const isAsyncFn = kindOfTest("AsyncFunction");
  const isThenable = (thing) => thing && (isObject$2(thing) || isFunction$2(thing)) && isFunction$2(thing.then) && isFunction$2(thing.catch);
  const _setImmediate = ((setImmediateSupported, postMessageSupported) => {
    if (setImmediateSupported) {
      return setImmediate;
    }
    return postMessageSupported ? ((token, callbacks) => {
      _global.addEventListener(
        "message",
        ({ source, data }) => {
          if (source === _global && data === token) {
            callbacks.length && callbacks.shift()();
          }
        },
        false
      );
      return (cb) => {
        callbacks.push(cb);
        _global.postMessage(token, "*");
      };
    })(`axios@${Math.random()}`, []) : (cb) => setTimeout(cb);
  })(typeof setImmediate === "function", isFunction$2(_global.postMessage));
  const asap = typeof queueMicrotask !== "undefined" ? queueMicrotask.bind(_global) : typeof process !== "undefined" && process.nextTick || _setImmediate;
  const isIterable = (thing) => thing != null && isFunction$2(thing[iterator]);
  const utils$1 = {
    isArray: isArray$1,
    isArrayBuffer,
    isBuffer: isBuffer$1,
    isFormData,
    isArrayBufferView,
    isString,
    isNumber,
    isBoolean,
    isObject: isObject$2,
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
    isFunction: isFunction$2,
    isStream,
    isURLSearchParams,
    isTypedArray: isTypedArray$1,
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
    hasOwnProperty: hasOwnProperty$9,
    hasOwnProp: hasOwnProperty$9,
    // an alias to avoid ESLint no-prototype-builtins detection
    reduceDescriptors,
    freezeMethods,
    toObjectSet,
    toCamelCase,
    noop: noop$1,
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
  const ignoreDuplicateOf = utils$1.toObjectSet([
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
  const parseHeaders = (rawHeaders) => {
    const parsed = {};
    let key;
    let val;
    let i;
    rawHeaders && rawHeaders.split("\n").forEach(function parser(line) {
      i = line.indexOf(":");
      key = line.substring(0, i).trim().toLowerCase();
      val = line.substring(i + 1).trim();
      if (!key || parsed[key] && ignoreDuplicateOf[key]) {
        return;
      }
      if (key === "set-cookie") {
        if (parsed[key]) {
          parsed[key].push(val);
        } else {
          parsed[key] = [val];
        }
      } else {
        parsed[key] = parsed[key] ? parsed[key] + ", " + val : val;
      }
    });
    return parsed;
  };
  const $internals = /* @__PURE__ */ Symbol("internals");
  const INVALID_HEADER_VALUE_CHARS_RE = /[^\x09\x20-\x7E\x80-\xFF]/g;
  function trimSPorHTAB(str) {
    let start = 0;
    let end = str.length;
    while (start < end) {
      const code = str.charCodeAt(start);
      if (code !== 9 && code !== 32) {
        break;
      }
      start += 1;
    }
    while (end > start) {
      const code = str.charCodeAt(end - 1);
      if (code !== 9 && code !== 32) {
        break;
      }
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
    if (value === false || value == null) {
      return value;
    }
    return utils$1.isArray(value) ? value.map(normalizeValue) : sanitizeHeaderValue(String(value));
  }
  function parseTokens(str) {
    const tokens = /* @__PURE__ */ Object.create(null);
    const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let match;
    while (match = tokensRE.exec(str)) {
      tokens[match[1]] = match[2];
    }
    return tokens;
  }
  const isValidHeaderName = (str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());
  function matchHeaderValue(context, value, header, filter, isHeaderNameFilter) {
    if (utils$1.isFunction(filter)) {
      return filter.call(this, value, header);
    }
    if (isHeaderNameFilter) {
      value = header;
    }
    if (!utils$1.isString(value)) return;
    if (utils$1.isString(filter)) {
      return value.indexOf(filter) !== -1;
    }
    if (utils$1.isRegExp(filter)) {
      return filter.test(value);
    }
  }
  function formatHeader(header) {
    return header.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str) => {
      return char.toUpperCase() + str;
    });
  }
  function buildAccessors(obj, header) {
    const accessorName = utils$1.toCamelCase(" " + header);
    ["get", "set", "has"].forEach((methodName) => {
      Object.defineProperty(obj, methodName + accessorName, {
        // Null-proto descriptor so a polluted Object.prototype.get cannot turn
        // this data descriptor into an accessor descriptor on the way in.
        __proto__: null,
        value: function(arg1, arg2, arg3) {
          return this[methodName].call(this, header, arg1, arg2, arg3);
        },
        configurable: true
      });
    });
  }
  let AxiosHeaders$1 = class AxiosHeaders {
    constructor(headers) {
      headers && this.set(headers);
    }
    set(header, valueOrRewrite, rewrite) {
      const self2 = this;
      function setHeader(_value, _header, _rewrite) {
        const lHeader = normalizeHeader(_header);
        if (!lHeader) {
          throw new Error("header name must be a non-empty string");
        }
        const key = utils$1.findKey(self2, lHeader);
        if (!key || self2[key] === void 0 || _rewrite === true || _rewrite === void 0 && self2[key] !== false) {
          self2[key || _header] = normalizeValue(_value);
        }
      }
      const setHeaders = (headers, _rewrite) => utils$1.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));
      if (utils$1.isPlainObject(header) || header instanceof this.constructor) {
        setHeaders(header, valueOrRewrite);
      } else if (utils$1.isString(header) && (header = header.trim()) && !isValidHeaderName(header)) {
        setHeaders(parseHeaders(header), valueOrRewrite);
      } else if (utils$1.isObject(header) && utils$1.isIterable(header)) {
        let obj = {}, dest, key;
        for (const entry of header) {
          if (!utils$1.isArray(entry)) {
            throw TypeError("Object iterator must return a key-value pair");
          }
          obj[key = entry[0]] = (dest = obj[key]) ? utils$1.isArray(dest) ? [...dest, entry[1]] : [dest, entry[1]] : entry[1];
        }
        setHeaders(obj, valueOrRewrite);
      } else {
        header != null && setHeader(valueOrRewrite, header, rewrite);
      }
      return this;
    }
    get(header, parser) {
      header = normalizeHeader(header);
      if (header) {
        const key = utils$1.findKey(this, header);
        if (key) {
          const value = this[key];
          if (!parser) {
            return value;
          }
          if (parser === true) {
            return parseTokens(value);
          }
          if (utils$1.isFunction(parser)) {
            return parser.call(this, value, key);
          }
          if (utils$1.isRegExp(parser)) {
            return parser.exec(value);
          }
          throw new TypeError("parser must be boolean|regexp|function");
        }
      }
    }
    has(header, matcher) {
      header = normalizeHeader(header);
      if (header) {
        const key = utils$1.findKey(this, header);
        return !!(key && this[key] !== void 0 && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
      }
      return false;
    }
    delete(header, matcher) {
      const self2 = this;
      let deleted = false;
      function deleteHeader(_header) {
        _header = normalizeHeader(_header);
        if (_header) {
          const key = utils$1.findKey(self2, _header);
          if (key && (!matcher || matchHeaderValue(self2, self2[key], key, matcher))) {
            delete self2[key];
            deleted = true;
          }
        }
      }
      if (utils$1.isArray(header)) {
        header.forEach(deleteHeader);
      } else {
        deleteHeader(header);
      }
      return deleted;
    }
    clear(matcher) {
      const keys2 = Object.keys(this);
      let i = keys2.length;
      let deleted = false;
      while (i--) {
        const key = keys2[i];
        if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
          delete this[key];
          deleted = true;
        }
      }
      return deleted;
    }
    normalize(format) {
      const self2 = this;
      const headers = {};
      utils$1.forEach(this, (value, header) => {
        const key = utils$1.findKey(headers, header);
        if (key) {
          self2[key] = normalizeValue(value);
          delete self2[header];
          return;
        }
        const normalized = format ? formatHeader(header) : String(header).trim();
        if (normalized !== header) {
          delete self2[header];
        }
        self2[normalized] = normalizeValue(value);
        headers[normalized] = true;
      });
      return this;
    }
    concat(...targets) {
      return this.constructor.concat(this, ...targets);
    }
    toJSON(asStrings) {
      const obj = /* @__PURE__ */ Object.create(null);
      utils$1.forEach(this, (value, header) => {
        value != null && value !== false && (obj[header] = asStrings && utils$1.isArray(value) ? value.join(", ") : value);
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
      const internals = this[$internals] = this[$internals] = {
        accessors: {}
      };
      const accessors = internals.accessors;
      const prototype2 = this.prototype;
      function defineAccessor(_header) {
        const lHeader = normalizeHeader(_header);
        if (!accessors[lHeader]) {
          buildAccessors(prototype2, _header);
          accessors[lHeader] = true;
        }
      }
      utils$1.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
      return this;
    }
  };
  AxiosHeaders$1.accessor([
    "Content-Type",
    "Content-Length",
    "Accept",
    "Accept-Encoding",
    "User-Agent",
    "Authorization"
  ]);
  utils$1.reduceDescriptors(AxiosHeaders$1.prototype, ({ value }, key) => {
    let mapped = key[0].toUpperCase() + key.slice(1);
    return {
      get: () => value,
      set(headerValue) {
        this[mapped] = headerValue;
      }
    };
  });
  utils$1.freezeMethods(AxiosHeaders$1);
  const REDACTED = "[REDACTED ****]";
  function hasOwnOrPrototypeToJSON(source) {
    if (utils$1.hasOwnProp(source, "toJSON")) {
      return true;
    }
    let prototype2 = Object.getPrototypeOf(source);
    while (prototype2 && prototype2 !== Object.prototype) {
      if (utils$1.hasOwnProp(prototype2, "toJSON")) {
        return true;
      }
      prototype2 = Object.getPrototypeOf(prototype2);
    }
    return false;
  }
  function redactConfig(config, redactKeys) {
    const lowerKeys = new Set(redactKeys.map((k) => String(k).toLowerCase()));
    const seen = [];
    const visit = (source) => {
      if (source === null || typeof source !== "object") return source;
      if (utils$1.isBuffer(source)) return source;
      if (seen.indexOf(source) !== -1) return void 0;
      if (source instanceof AxiosHeaders$1) {
        source = source.toJSON();
      }
      seen.push(source);
      let result;
      if (utils$1.isArray(source)) {
        result = [];
        source.forEach((v2, i) => {
          const reducedValue = visit(v2);
          if (!utils$1.isUndefined(reducedValue)) {
            result[i] = reducedValue;
          }
        });
      } else {
        if (!utils$1.isPlainObject(source) && hasOwnOrPrototypeToJSON(source)) {
          seen.pop();
          return source;
        }
        result = /* @__PURE__ */ Object.create(null);
        for (const [key, value] of Object.entries(source)) {
          const reducedValue = lowerKeys.has(key.toLowerCase()) ? REDACTED : visit(value);
          if (!utils$1.isUndefined(reducedValue)) {
            result[key] = reducedValue;
          }
        }
      }
      seen.pop();
      return result;
    };
    return visit(config);
  }
  let AxiosError$1 = class AxiosError2 extends Error {
    static from(error, code, config, request, response, customProps) {
      const axiosError = new AxiosError2(error.message, code || error.code, config, request, response);
      axiosError.cause = error;
      axiosError.name = error.name;
      if (error.status != null && axiosError.status == null) {
        axiosError.status = error.status;
      }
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
        // Null-proto descriptor so a polluted Object.prototype.get cannot turn
        // this data descriptor into an accessor descriptor on the way in.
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
      const redactKeys = config && utils$1.hasOwnProp(config, "redact") ? config.redact : void 0;
      const serializedConfig = utils$1.isArray(redactKeys) && redactKeys.length > 0 ? redactConfig(config, redactKeys) : utils$1.toJSONObject(config);
      return {
        // Standard
        message: this.message,
        name: this.name,
        // Microsoft
        description: this.description,
        number: this.number,
        // Mozilla
        fileName: this.fileName,
        lineNumber: this.lineNumber,
        columnNumber: this.columnNumber,
        stack: this.stack,
        // Axios
        config: serializedConfig,
        code: this.code,
        status: this.status
      };
    }
  };
  AxiosError$1.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
  AxiosError$1.ERR_BAD_OPTION = "ERR_BAD_OPTION";
  AxiosError$1.ECONNABORTED = "ECONNABORTED";
  AxiosError$1.ETIMEDOUT = "ETIMEDOUT";
  AxiosError$1.ECONNREFUSED = "ECONNREFUSED";
  AxiosError$1.ERR_NETWORK = "ERR_NETWORK";
  AxiosError$1.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
  AxiosError$1.ERR_DEPRECATED = "ERR_DEPRECATED";
  AxiosError$1.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
  AxiosError$1.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
  AxiosError$1.ERR_CANCELED = "ERR_CANCELED";
  AxiosError$1.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
  AxiosError$1.ERR_INVALID_URL = "ERR_INVALID_URL";
  AxiosError$1.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
  const httpAdapter = null;
  function isVisitable(thing) {
    return utils$1.isPlainObject(thing) || utils$1.isArray(thing);
  }
  function removeBrackets(key) {
    return utils$1.endsWith(key, "[]") ? key.slice(0, -2) : key;
  }
  function renderKey(path, key, dots) {
    if (!path) return key;
    return path.concat(key).map(function each(token, i) {
      token = removeBrackets(token);
      return !dots && i ? "[" + token + "]" : token;
    }).join(dots ? "." : "");
  }
  function isFlatArray(arr) {
    return utils$1.isArray(arr) && !arr.some(isVisitable);
  }
  const predicates = utils$1.toFlatObject(utils$1, {}, null, function filter(prop) {
    return /^is[A-Z]/.test(prop);
  });
  function toFormData$1(obj, formData, options) {
    if (!utils$1.isObject(obj)) {
      throw new TypeError("target must be an object");
    }
    formData = formData || new FormData();
    options = utils$1.toFlatObject(
      options,
      {
        metaTokens: true,
        dots: false,
        indexes: false
      },
      false,
      function defined(option, source) {
        return !utils$1.isUndefined(source[option]);
      }
    );
    const metaTokens = options.metaTokens;
    const visitor = options.visitor || defaultVisitor;
    const dots = options.dots;
    const indexes = options.indexes;
    const _Blob = options.Blob || typeof Blob !== "undefined" && Blob;
    const maxDepth = options.maxDepth === void 0 ? 100 : options.maxDepth;
    const useBlob = _Blob && utils$1.isSpecCompliantForm(formData);
    if (!utils$1.isFunction(visitor)) {
      throw new TypeError("visitor must be a function");
    }
    function convertValue(value) {
      if (value === null) return "";
      if (utils$1.isDate(value)) {
        return value.toISOString();
      }
      if (utils$1.isBoolean(value)) {
        return value.toString();
      }
      if (!useBlob && utils$1.isBlob(value)) {
        throw new AxiosError$1("Blob is not supported. Use a Buffer instead.");
      }
      if (utils$1.isArrayBuffer(value) || utils$1.isTypedArray(value)) {
        return useBlob && typeof Blob === "function" ? new Blob([value]) : Buffer.from(value);
      }
      return value;
    }
    function defaultVisitor(value, key, path) {
      let arr = value;
      if (utils$1.isReactNative(formData) && utils$1.isReactNativeBlob(value)) {
        formData.append(renderKey(path, key, dots), convertValue(value));
        return false;
      }
      if (value && !path && typeof value === "object") {
        if (utils$1.endsWith(key, "{}")) {
          key = metaTokens ? key : key.slice(0, -2);
          value = JSON.stringify(value);
        } else if (utils$1.isArray(value) && isFlatArray(value) || (utils$1.isFileList(value) || utils$1.endsWith(key, "[]")) && (arr = utils$1.toArray(value))) {
          key = removeBrackets(key);
          arr.forEach(function each(el, index) {
            !(utils$1.isUndefined(el) || el === null) && formData.append(
              // eslint-disable-next-line no-nested-ternary
              indexes === true ? renderKey([key], index, dots) : indexes === null ? key : key + "[]",
              convertValue(el)
            );
          });
          return false;
        }
      }
      if (isVisitable(value)) {
        return true;
      }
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
      if (utils$1.isUndefined(value)) return;
      if (depth > maxDepth) {
        throw new AxiosError$1(
          "Object is too deeply nested (" + depth + " levels). Max depth: " + maxDepth,
          AxiosError$1.ERR_FORM_DATA_DEPTH_EXCEEDED
        );
      }
      if (stack.indexOf(value) !== -1) {
        throw Error("Circular reference detected in " + path.join("."));
      }
      stack.push(value);
      utils$1.forEach(value, function each(el, key) {
        const result = !(utils$1.isUndefined(el) || el === null) && visitor.call(formData, el, utils$1.isString(key) ? key.trim() : key, path, exposedHelpers);
        if (result === true) {
          build(el, path ? path.concat(key) : [key], depth + 1);
        }
      });
      stack.pop();
    }
    if (!utils$1.isObject(obj)) {
      throw new TypeError("data must be an object");
    }
    build(obj);
    return formData;
  }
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
  function AxiosURLSearchParams(params, options) {
    this._pairs = [];
    params && toFormData$1(params, this, options);
  }
  const prototype = AxiosURLSearchParams.prototype;
  prototype.append = function append(name, value) {
    this._pairs.push([name, value]);
  };
  prototype.toString = function toString2(encoder) {
    const _encode = encoder ? function(value) {
      return encoder.call(this, value, encode$1);
    } : encode$1;
    return this._pairs.map(function each(pair) {
      return _encode(pair[0]) + "=" + _encode(pair[1]);
    }, "").join("&");
  };
  function encode(val) {
    return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
  }
  function buildURL(url, params, options) {
    if (!params) {
      return url;
    }
    const _encode = options && options.encode || encode;
    const _options = utils$1.isFunction(options) ? {
      serialize: options
    } : options;
    const serializeFn = _options && _options.serialize;
    let serializedParams;
    if (serializeFn) {
      serializedParams = serializeFn(params, _options);
    } else {
      serializedParams = utils$1.isURLSearchParams(params) ? params.toString() : new AxiosURLSearchParams(params, _options).toString(_encode);
    }
    if (serializedParams) {
      const hashmarkIndex = url.indexOf("#");
      if (hashmarkIndex !== -1) {
        url = url.slice(0, hashmarkIndex);
      }
      url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
    }
    return url;
  }
  class InterceptorManager {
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
      if (this.handlers[id]) {
        this.handlers[id] = null;
      }
    }
    /**
     * Clear all interceptors from the stack
     *
     * @returns {void}
     */
    clear() {
      if (this.handlers) {
        this.handlers = [];
      }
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
      utils$1.forEach(this.handlers, function forEachHandler(h2) {
        if (h2 !== null) {
          fn(h2);
        }
      });
    }
  }
  const transitionalDefaults = {
    silentJSONParsing: true,
    forcedJSONParsing: true,
    clarifyTimeoutError: false,
    legacyInterceptorReqResOrdering: true
  };
  const URLSearchParams$1 = typeof URLSearchParams !== "undefined" ? URLSearchParams : AxiosURLSearchParams;
  const FormData$1 = typeof FormData !== "undefined" ? FormData : null;
  const Blob$1 = typeof Blob !== "undefined" ? Blob : null;
  const platform$1 = {
    isBrowser: true,
    classes: {
      URLSearchParams: URLSearchParams$1,
      FormData: FormData$1,
      Blob: Blob$1
    },
    protocols: ["http", "https", "file", "blob", "url", "data"]
  };
  const hasBrowserEnv = typeof window !== "undefined" && typeof document !== "undefined";
  const _navigator = typeof navigator === "object" && navigator || void 0;
  const hasStandardBrowserEnv = hasBrowserEnv && (!_navigator || ["ReactNative", "NativeScript", "NS"].indexOf(_navigator.product) < 0);
  const hasStandardBrowserWebWorkerEnv = (() => {
    return typeof WorkerGlobalScope !== "undefined" && // eslint-disable-next-line no-undef
    self instanceof WorkerGlobalScope && typeof self.importScripts === "function";
  })();
  const origin = hasBrowserEnv && window.location.href || "http://localhost";
  const utils = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    hasBrowserEnv,
    hasStandardBrowserEnv,
    hasStandardBrowserWebWorkerEnv,
    navigator: _navigator,
    origin
  }, Symbol.toStringTag, { value: "Module" }));
  const platform = {
    ...utils,
    ...platform$1
  };
  function toURLEncodedForm(data, options) {
    return toFormData$1(data, new platform.classes.URLSearchParams(), {
      visitor: function(value, key, path, helpers) {
        if (platform.isNode && utils$1.isBuffer(value)) {
          this.append(key, value.toString("base64"));
          return false;
        }
        return helpers.defaultVisitor.apply(this, arguments);
      },
      ...options
    });
  }
  function parsePropPath(name) {
    return utils$1.matchAll(/\w+|\[(\w*)]/g, name).map((match) => {
      return match[0] === "[]" ? "" : match[1] || match[0];
    });
  }
  function arrayToObject(arr) {
    const obj = {};
    const keys2 = Object.keys(arr);
    let i;
    const len = keys2.length;
    let key;
    for (i = 0; i < len; i++) {
      key = keys2[i];
      obj[key] = arr[key];
    }
    return obj;
  }
  function formDataToJSON(formData) {
    function buildPath(path, value, target, index) {
      let name = path[index++];
      if (name === "__proto__") return true;
      const isNumericKey = Number.isFinite(+name);
      const isLast = index >= path.length;
      name = !name && utils$1.isArray(target) ? target.length : name;
      if (isLast) {
        if (utils$1.hasOwnProp(target, name)) {
          target[name] = utils$1.isArray(target[name]) ? target[name].concat(value) : [target[name], value];
        } else {
          target[name] = value;
        }
        return !isNumericKey;
      }
      if (!target[name] || !utils$1.isObject(target[name])) {
        target[name] = [];
      }
      const result = buildPath(path, value, target[name], index);
      if (result && utils$1.isArray(target[name])) {
        target[name] = arrayToObject(target[name]);
      }
      return !isNumericKey;
    }
    if (utils$1.isFormData(formData) && utils$1.isFunction(formData.entries)) {
      const obj = {};
      utils$1.forEachEntry(formData, (name, value) => {
        buildPath(parsePropPath(name), value, obj, 0);
      });
      return obj;
    }
    return null;
  }
  const own = (obj, key) => obj != null && utils$1.hasOwnProp(obj, key) ? obj[key] : void 0;
  function stringifySafely(rawValue, parser, encoder) {
    if (utils$1.isString(rawValue)) {
      try {
        (parser || JSON.parse)(rawValue);
        return utils$1.trim(rawValue);
      } catch (e) {
        if (e.name !== "SyntaxError") {
          throw e;
        }
      }
    }
    return (encoder || JSON.stringify)(rawValue);
  }
  const defaults = {
    transitional: transitionalDefaults,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [
      function transformRequest(data, headers) {
        const contentType = headers.getContentType() || "";
        const hasJSONContentType = contentType.indexOf("application/json") > -1;
        const isObjectPayload = utils$1.isObject(data);
        if (isObjectPayload && utils$1.isHTMLForm(data)) {
          data = new FormData(data);
        }
        const isFormData2 = utils$1.isFormData(data);
        if (isFormData2) {
          return hasJSONContentType ? JSON.stringify(formDataToJSON(data)) : data;
        }
        if (utils$1.isArrayBuffer(data) || utils$1.isBuffer(data) || utils$1.isStream(data) || utils$1.isFile(data) || utils$1.isBlob(data) || utils$1.isReadableStream(data)) {
          return data;
        }
        if (utils$1.isArrayBufferView(data)) {
          return data.buffer;
        }
        if (utils$1.isURLSearchParams(data)) {
          headers.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
          return data.toString();
        }
        let isFileList2;
        if (isObjectPayload) {
          const formSerializer = own(this, "formSerializer");
          if (contentType.indexOf("application/x-www-form-urlencoded") > -1) {
            return toURLEncodedForm(data, formSerializer).toString();
          }
          if ((isFileList2 = utils$1.isFileList(data)) || contentType.indexOf("multipart/form-data") > -1) {
            const env = own(this, "env");
            const _FormData = env && env.FormData;
            return toFormData$1(
              isFileList2 ? { "files[]": data } : data,
              _FormData && new _FormData(),
              formSerializer
            );
          }
        }
        if (isObjectPayload || hasJSONContentType) {
          headers.setContentType("application/json", false);
          return stringifySafely(data);
        }
        return data;
      }
    ],
    transformResponse: [
      function transformResponse(data) {
        const transitional = own(this, "transitional") || defaults.transitional;
        const forcedJSONParsing = transitional && transitional.forcedJSONParsing;
        const responseType = own(this, "responseType");
        const JSONRequested = responseType === "json";
        if (utils$1.isResponse(data) || utils$1.isReadableStream(data)) {
          return data;
        }
        if (data && utils$1.isString(data) && (forcedJSONParsing && !responseType || JSONRequested)) {
          const silentJSONParsing = transitional && transitional.silentJSONParsing;
          const strictJSONParsing = !silentJSONParsing && JSONRequested;
          try {
            return JSON.parse(data, own(this, "parseReviver"));
          } catch (e) {
            if (strictJSONParsing) {
              if (e.name === "SyntaxError") {
                throw AxiosError$1.from(e, AxiosError$1.ERR_BAD_RESPONSE, this, null, own(this, "response"));
              }
              throw e;
            }
          }
        }
        return data;
      }
    ],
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
      FormData: platform.classes.FormData,
      Blob: platform.classes.Blob
    },
    validateStatus: function validateStatus(status) {
      return status >= 200 && status < 300;
    },
    headers: {
      common: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": void 0
      }
    }
  };
  utils$1.forEach(["delete", "get", "head", "post", "put", "patch", "query"], (method) => {
    defaults.headers[method] = {};
  });
  function transformData(fns, response) {
    const config = this || defaults;
    const context = response || config;
    const headers = AxiosHeaders$1.from(context.headers);
    let data = context.data;
    utils$1.forEach(fns, function transform(fn) {
      data = fn.call(config, data, headers.normalize(), response ? response.status : void 0);
    });
    headers.normalize();
    return data;
  }
  function isCancel$1(value) {
    return !!(value && value.__CANCEL__);
  }
  let CanceledError$1 = class CanceledError extends AxiosError$1 {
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
      super(message == null ? "canceled" : message, AxiosError$1.ERR_CANCELED, config, request);
      this.name = "CanceledError";
      this.__CANCEL__ = true;
    }
  };
  function settle(resolve, reject, response) {
    const validateStatus = response.config.validateStatus;
    if (!response.status || !validateStatus || validateStatus(response.status)) {
      resolve(response);
    } else {
      reject(new AxiosError$1(
        "Request failed with status code " + response.status,
        response.status >= 400 && response.status < 500 ? AxiosError$1.ERR_BAD_REQUEST : AxiosError$1.ERR_BAD_RESPONSE,
        response.config,
        response.request,
        response
      ));
    }
  }
  function parseProtocol(url) {
    const match = /^([-+\w]{1,25}):(?:\/\/)?/.exec(url);
    return match && match[1] || "";
  }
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
      if (!firstSampleTS) {
        firstSampleTS = now;
      }
      bytes[head] = chunkLength;
      timestamps[head] = now;
      let i = tail;
      let bytesCount = 0;
      while (i !== head) {
        bytesCount += bytes[i++];
        i = i % samplesCount;
      }
      head = (head + 1) % samplesCount;
      if (head === tail) {
        tail = (tail + 1) % samplesCount;
      }
      if (now - firstSampleTS < min) {
        return;
      }
      const passed = startedAt && now - startedAt;
      return passed ? Math.round(bytesCount * 1e3 / passed) : void 0;
    };
  }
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
      if (passed >= threshold) {
        invoke(args, now);
      } else {
        lastArgs = args;
        if (!timer) {
          timer = setTimeout(() => {
            timer = null;
            invoke(lastArgs);
          }, threshold - passed);
        }
      }
    };
    const flush = () => lastArgs && invoke(lastArgs);
    return [throttled, flush];
  }
  const progressEventReducer = (listener, isDownloadStream, freq = 3) => {
    let bytesNotified = 0;
    const _speedometer = speedometer(50, 250);
    return throttle((e) => {
      const rawLoaded = e.loaded;
      const total = e.lengthComputable ? e.total : void 0;
      const loaded = total != null ? Math.min(rawLoaded, total) : rawLoaded;
      const progressBytes = Math.max(0, loaded - bytesNotified);
      const rate = _speedometer(progressBytes);
      bytesNotified = Math.max(bytesNotified, loaded);
      const data = {
        loaded,
        total,
        progress: total ? loaded / total : void 0,
        bytes: progressBytes,
        rate: rate ? rate : void 0,
        estimated: rate && total ? (total - loaded) / rate : void 0,
        event: e,
        lengthComputable: total != null,
        [isDownloadStream ? "download" : "upload"]: true
      };
      listener(data);
    }, freq);
  };
  const progressEventDecorator = (total, throttled) => {
    const lengthComputable = total != null;
    return [
      (loaded) => throttled[0]({
        lengthComputable,
        total,
        loaded
      }),
      throttled[1]
    ];
  };
  const asyncDecorator = (fn) => (...args) => utils$1.asap(() => fn(...args));
  const isURLSameOrigin = platform.hasStandardBrowserEnv ? /* @__PURE__ */ ((origin2, isMSIE) => (url) => {
    url = new URL(url, platform.origin);
    return origin2.protocol === url.protocol && origin2.host === url.host && (isMSIE || origin2.port === url.port);
  })(
    new URL(platform.origin),
    platform.navigator && /(msie|trident)/i.test(platform.navigator.userAgent)
  ) : () => true;
  const cookies = platform.hasStandardBrowserEnv ? (
    // Standard browser envs support document.cookie
    {
      write(name, value, expires, path, domain, secure, sameSite) {
        if (typeof document === "undefined") return;
        const cookie = [`${name}=${encodeURIComponent(value)}`];
        if (utils$1.isNumber(expires)) {
          cookie.push(`expires=${new Date(expires).toUTCString()}`);
        }
        if (utils$1.isString(path)) {
          cookie.push(`path=${path}`);
        }
        if (utils$1.isString(domain)) {
          cookie.push(`domain=${domain}`);
        }
        if (secure === true) {
          cookie.push("secure");
        }
        if (utils$1.isString(sameSite)) {
          cookie.push(`SameSite=${sameSite}`);
        }
        document.cookie = cookie.join("; ");
      },
      read(name) {
        if (typeof document === "undefined") return null;
        const cookies2 = document.cookie.split(";");
        for (let i = 0; i < cookies2.length; i++) {
          const cookie = cookies2[i].replace(/^\s+/, "");
          const eq2 = cookie.indexOf("=");
          if (eq2 !== -1 && cookie.slice(0, eq2) === name) {
            return decodeURIComponent(cookie.slice(eq2 + 1));
          }
        }
        return null;
      },
      remove(name) {
        this.write(name, "", Date.now() - 864e5, "/");
      }
    }
  ) : (
    // Non-standard browser env (web workers, react-native) lack needed support.
    {
      write() {
      },
      read() {
        return null;
      },
      remove() {
      }
    }
  );
  function isAbsoluteURL(url) {
    if (typeof url !== "string") {
      return false;
    }
    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
  }
  function combineURLs(baseURL, relativeURL) {
    return relativeURL ? baseURL.replace(/\/?\/$/, "") + "/" + relativeURL.replace(/^\/+/, "") : baseURL;
  }
  function buildFullPath(baseURL, requestedURL, allowAbsoluteUrls) {
    let isRelativeUrl = !isAbsoluteURL(requestedURL);
    if (baseURL && (isRelativeUrl || allowAbsoluteUrls === false)) {
      return combineURLs(baseURL, requestedURL);
    }
    return requestedURL;
  }
  const headersToObject = (thing) => thing instanceof AxiosHeaders$1 ? { ...thing } : thing;
  function mergeConfig$1(config1, config2) {
    config2 = config2 || {};
    const config = /* @__PURE__ */ Object.create(null);
    Object.defineProperty(config, "hasOwnProperty", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: Object.prototype.hasOwnProperty,
      enumerable: false,
      writable: true,
      configurable: true
    });
    function getMergedValue(target, source, prop, caseless) {
      if (utils$1.isPlainObject(target) && utils$1.isPlainObject(source)) {
        return utils$1.merge.call({ caseless }, target, source);
      } else if (utils$1.isPlainObject(source)) {
        return utils$1.merge({}, source);
      } else if (utils$1.isArray(source)) {
        return source.slice();
      }
      return source;
    }
    function mergeDeepProperties(a, b2, prop, caseless) {
      if (!utils$1.isUndefined(b2)) {
        return getMergedValue(a, b2, prop, caseless);
      } else if (!utils$1.isUndefined(a)) {
        return getMergedValue(void 0, a, prop, caseless);
      }
    }
    function valueFromConfig2(a, b2) {
      if (!utils$1.isUndefined(b2)) {
        return getMergedValue(void 0, b2);
      }
    }
    function defaultToConfig2(a, b2) {
      if (!utils$1.isUndefined(b2)) {
        return getMergedValue(void 0, b2);
      } else if (!utils$1.isUndefined(a)) {
        return getMergedValue(void 0, a);
      }
    }
    function mergeDirectKeys(a, b2, prop) {
      if (utils$1.hasOwnProp(config2, prop)) {
        return getMergedValue(a, b2);
      } else if (utils$1.hasOwnProp(config1, prop)) {
        return getMergedValue(void 0, a);
      }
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
      headers: (a, b2, prop) => mergeDeepProperties(headersToObject(a), headersToObject(b2), prop, true)
    };
    utils$1.forEach(Object.keys({ ...config1, ...config2 }), function computeConfigValue(prop) {
      if (prop === "__proto__" || prop === "constructor" || prop === "prototype") return;
      const merge2 = utils$1.hasOwnProp(mergeMap, prop) ? mergeMap[prop] : mergeDeepProperties;
      const a = utils$1.hasOwnProp(config1, prop) ? config1[prop] : void 0;
      const b2 = utils$1.hasOwnProp(config2, prop) ? config2[prop] : void 0;
      const configValue = merge2(a, b2, prop);
      utils$1.isUndefined(configValue) && merge2 !== mergeDirectKeys || (config[prop] = configValue);
    });
    return config;
  }
  const FORM_DATA_CONTENT_HEADERS = ["content-type", "content-length"];
  function setFormDataHeaders(headers, formHeaders, policy) {
    if (policy !== "content-only") {
      headers.set(formHeaders);
      return;
    }
    Object.entries(formHeaders).forEach(([key, val]) => {
      if (FORM_DATA_CONTENT_HEADERS.includes(key.toLowerCase())) {
        headers.set(key, val);
      }
    });
  }
  const encodeUTF8 = (str) => encodeURIComponent(str).replace(
    /%([0-9A-F]{2})/gi,
    (_, hex) => String.fromCharCode(parseInt(hex, 16))
  );
  const resolveConfig = (config) => {
    const newConfig = mergeConfig$1({}, config);
    const own2 = (key) => utils$1.hasOwnProp(newConfig, key) ? newConfig[key] : void 0;
    const data = own2("data");
    let withXSRFToken = own2("withXSRFToken");
    const xsrfHeaderName = own2("xsrfHeaderName");
    const xsrfCookieName = own2("xsrfCookieName");
    let headers = own2("headers");
    const auth = own2("auth");
    const baseURL = own2("baseURL");
    const allowAbsoluteUrls = own2("allowAbsoluteUrls");
    const url = own2("url");
    newConfig.headers = headers = AxiosHeaders$1.from(headers);
    newConfig.url = buildURL(
      buildFullPath(baseURL, url, allowAbsoluteUrls),
      config.params,
      config.paramsSerializer
    );
    if (auth) {
      headers.set(
        "Authorization",
        "Basic " + btoa((auth.username || "") + ":" + (auth.password ? encodeUTF8(auth.password) : ""))
      );
    }
    if (utils$1.isFormData(data)) {
      if (platform.hasStandardBrowserEnv || platform.hasStandardBrowserWebWorkerEnv) {
        headers.setContentType(void 0);
      } else if (utils$1.isFunction(data.getHeaders)) {
        setFormDataHeaders(headers, data.getHeaders(), own2("formDataHeaderPolicy"));
      }
    }
    if (platform.hasStandardBrowserEnv) {
      if (utils$1.isFunction(withXSRFToken)) {
        withXSRFToken = withXSRFToken(newConfig);
      }
      const shouldSendXSRF = withXSRFToken === true || withXSRFToken == null && isURLSameOrigin(newConfig.url);
      if (shouldSendXSRF) {
        const xsrfValue = xsrfHeaderName && xsrfCookieName && cookies.read(xsrfCookieName);
        if (xsrfValue) {
          headers.set(xsrfHeaderName, xsrfValue);
        }
      }
    }
    return newConfig;
  };
  const isXHRAdapterSupported = typeof XMLHttpRequest !== "undefined";
  const xhrAdapter = isXHRAdapterSupported && function(config) {
    return new Promise(function dispatchXhrRequest(resolve, reject) {
      const _config = resolveConfig(config);
      let requestData = _config.data;
      const requestHeaders = AxiosHeaders$1.from(_config.headers).normalize();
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
        if (!request) {
          return;
        }
        const responseHeaders = AxiosHeaders$1.from(
          "getAllResponseHeaders" in request && request.getAllResponseHeaders()
        );
        const responseData = !responseType || responseType === "text" || responseType === "json" ? request.responseText : request.response;
        const response = {
          data: responseData,
          status: request.status,
          statusText: request.statusText,
          headers: responseHeaders,
          config,
          request
        };
        settle(
          function _resolve(value) {
            resolve(value);
            done();
          },
          function _reject(err) {
            reject(err);
            done();
          },
          response
        );
        request = null;
      }
      if ("onloadend" in request) {
        request.onloadend = onloadend;
      } else {
        request.onreadystatechange = function handleLoad() {
          if (!request || request.readyState !== 4) {
            return;
          }
          if (request.status === 0 && !(request.responseURL && request.responseURL.startsWith("file:"))) {
            return;
          }
          setTimeout(onloadend);
        };
      }
      request.onabort = function handleAbort() {
        if (!request) {
          return;
        }
        reject(new AxiosError$1("Request aborted", AxiosError$1.ECONNABORTED, config, request));
        done();
        request = null;
      };
      request.onerror = function handleError(event) {
        const msg = event && event.message ? event.message : "Network Error";
        const err = new AxiosError$1(msg, AxiosError$1.ERR_NETWORK, config, request);
        err.event = event || null;
        reject(err);
        done();
        request = null;
      };
      request.ontimeout = function handleTimeout() {
        let timeoutErrorMessage = _config.timeout ? "timeout of " + _config.timeout + "ms exceeded" : "timeout exceeded";
        const transitional = _config.transitional || transitionalDefaults;
        if (_config.timeoutErrorMessage) {
          timeoutErrorMessage = _config.timeoutErrorMessage;
        }
        reject(
          new AxiosError$1(
            timeoutErrorMessage,
            transitional.clarifyTimeoutError ? AxiosError$1.ETIMEDOUT : AxiosError$1.ECONNABORTED,
            config,
            request
          )
        );
        done();
        request = null;
      };
      requestData === void 0 && requestHeaders.setContentType(null);
      if ("setRequestHeader" in request) {
        utils$1.forEach(requestHeaders.toJSON(), function setRequestHeader(val, key) {
          request.setRequestHeader(key, val);
        });
      }
      if (!utils$1.isUndefined(_config.withCredentials)) {
        request.withCredentials = !!_config.withCredentials;
      }
      if (responseType && responseType !== "json") {
        request.responseType = _config.responseType;
      }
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
          if (!request) {
            return;
          }
          reject(!cancel || cancel.type ? new CanceledError$1(null, config, request) : cancel);
          request.abort();
          done();
          request = null;
        };
        _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
        if (_config.signal) {
          _config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
        }
      }
      const protocol = parseProtocol(_config.url);
      if (protocol && !platform.protocols.includes(protocol)) {
        reject(
          new AxiosError$1(
            "Unsupported protocol " + protocol + ":",
            AxiosError$1.ERR_BAD_REQUEST,
            config
          )
        );
        return;
      }
      request.send(requestData || null);
    });
  };
  const composeSignals = (signals, timeout) => {
    const { length } = signals = signals ? signals.filter(Boolean) : [];
    if (timeout || length) {
      let controller = new AbortController();
      let aborted;
      const onabort = function(reason) {
        if (!aborted) {
          aborted = true;
          unsubscribe();
          const err = reason instanceof Error ? reason : this.reason;
          controller.abort(
            err instanceof AxiosError$1 ? err : new CanceledError$1(err instanceof Error ? err.message : err)
          );
        }
      };
      let timer = timeout && setTimeout(() => {
        timer = null;
        onabort(new AxiosError$1(`timeout of ${timeout}ms exceeded`, AxiosError$1.ETIMEDOUT));
      }, timeout);
      const unsubscribe = () => {
        if (signals) {
          timer && clearTimeout(timer);
          timer = null;
          signals.forEach((signal2) => {
            signal2.unsubscribe ? signal2.unsubscribe(onabort) : signal2.removeEventListener("abort", onabort);
          });
          signals = null;
        }
      };
      signals.forEach((signal2) => signal2.addEventListener("abort", onabort));
      const { signal } = controller;
      signal.unsubscribe = () => utils$1.asap(unsubscribe);
      return signal;
    }
  };
  const streamChunk = function* (chunk, chunkSize) {
    let len = chunk.byteLength;
    if (len < chunkSize) {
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
  const readBytes = async function* (iterable, chunkSize) {
    for await (const chunk of readStream(iterable)) {
      yield* streamChunk(chunk, chunkSize);
    }
  };
  const readStream = async function* (stream) {
    if (stream[Symbol.asyncIterator]) {
      yield* stream;
      return;
    }
    const reader = stream.getReader();
    try {
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        yield value;
      }
    } finally {
      await reader.cancel();
    }
  };
  const trackStream = (stream, chunkSize, onProgress, onFinish) => {
    const iterator2 = readBytes(stream, chunkSize);
    let bytes = 0;
    let done;
    let _onFinish = (e) => {
      if (!done) {
        done = true;
        onFinish && onFinish(e);
      }
    };
    return new ReadableStream(
      {
        async pull(controller) {
          try {
            const { done: done2, value } = await iterator2.next();
            if (done2) {
              _onFinish();
              controller.close();
              return;
            }
            let len = value.byteLength;
            if (onProgress) {
              let loadedBytes = bytes += len;
              onProgress(loadedBytes);
            }
            controller.enqueue(new Uint8Array(value));
          } catch (err) {
            _onFinish(err);
            throw err;
          }
        },
        cancel(reason) {
          _onFinish(reason);
          return iterator2.return();
        }
      },
      {
        highWaterMark: 2
      }
    );
  };
  function estimateDataURLDecodedBytes(url) {
    if (!url || typeof url !== "string") return 0;
    if (!url.startsWith("data:")) return 0;
    const comma = url.indexOf(",");
    if (comma < 0) return 0;
    const meta = url.slice(5, comma);
    const body = url.slice(comma + 1);
    const isBase64 = /;base64/i.test(meta);
    if (isBase64) {
      let effectiveLen = body.length;
      const len = body.length;
      for (let i = 0; i < len; i++) {
        if (body.charCodeAt(i) === 37 && i + 2 < len) {
          const a = body.charCodeAt(i + 1);
          const b2 = body.charCodeAt(i + 2);
          const isHex = (a >= 48 && a <= 57 || a >= 65 && a <= 70 || a >= 97 && a <= 102) && (b2 >= 48 && b2 <= 57 || b2 >= 65 && b2 <= 70 || b2 >= 97 && b2 <= 102);
          if (isHex) {
            effectiveLen -= 2;
            i += 2;
          }
        }
      }
      let pad = 0;
      let idx = len - 1;
      const tailIsPct3D = (j2) => j2 >= 2 && body.charCodeAt(j2 - 2) === 37 && // '%'
      body.charCodeAt(j2 - 1) === 51 && // '3'
      (body.charCodeAt(j2) === 68 || body.charCodeAt(j2) === 100);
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
        if (body.charCodeAt(idx) === 61) {
          pad++;
        } else if (tailIsPct3D(idx)) {
          pad++;
        }
      }
      const groups = Math.floor(effectiveLen / 4);
      const bytes2 = groups * 3 - (pad || 0);
      return bytes2 > 0 ? bytes2 : 0;
    }
    if (typeof Buffer !== "undefined" && typeof Buffer.byteLength === "function") {
      return Buffer.byteLength(body, "utf8");
    }
    let bytes = 0;
    for (let i = 0, len = body.length; i < len; i++) {
      const c2 = body.charCodeAt(i);
      if (c2 < 128) {
        bytes += 1;
      } else if (c2 < 2048) {
        bytes += 2;
      } else if (c2 >= 55296 && c2 <= 56319 && i + 1 < len) {
        const next = body.charCodeAt(i + 1);
        if (next >= 56320 && next <= 57343) {
          bytes += 4;
          i++;
        } else {
          bytes += 3;
        }
      } else {
        bytes += 3;
      }
    }
    return bytes;
  }
  const VERSION$1 = "1.16.0";
  const DEFAULT_CHUNK_SIZE = 64 * 1024;
  const { isFunction: isFunction$1 } = utils$1;
  const test = (fn, ...args) => {
    try {
      return !!fn(...args);
    } catch (e) {
      return false;
    }
  };
  const factory = (env) => {
    const globalObject = utils$1.global ?? globalThis;
    const { ReadableStream: ReadableStream2, TextEncoder } = globalObject;
    env = utils$1.merge.call(
      {
        skipUndefined: true
      },
      {
        Request: globalObject.Request,
        Response: globalObject.Response
      },
      env
    );
    const { fetch: envFetch, Request, Response } = env;
    const isFetchSupported = envFetch ? isFunction$1(envFetch) : typeof fetch === "function";
    const isRequestSupported = isFunction$1(Request);
    const isResponseSupported = isFunction$1(Response);
    if (!isFetchSupported) {
      return false;
    }
    const isReadableStreamSupported = isFetchSupported && isFunction$1(ReadableStream2);
    const encodeText = isFetchSupported && (typeof TextEncoder === "function" ? /* @__PURE__ */ ((encoder) => (str) => encoder.encode(str))(new TextEncoder()) : async (str) => new Uint8Array(await new Request(str).arrayBuffer()));
    const supportsRequestStream = isRequestSupported && isReadableStreamSupported && test(() => {
      let duplexAccessed = false;
      const request = new Request(platform.origin, {
        body: new ReadableStream2(),
        method: "POST",
        get duplex() {
          duplexAccessed = true;
          return "half";
        }
      });
      const hasContentType = request.headers.has("Content-Type");
      if (request.body != null) {
        request.body.cancel();
      }
      return duplexAccessed && !hasContentType;
    });
    const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(() => utils$1.isReadableStream(new Response("").body));
    const resolvers = {
      stream: supportsResponseStream && ((res) => res.body)
    };
    isFetchSupported && (() => {
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((type) => {
        !resolvers[type] && (resolvers[type] = (res, config) => {
          let method = res && res[type];
          if (method) {
            return method.call(res);
          }
          throw new AxiosError$1(
            `Response type '${type}' is not supported`,
            AxiosError$1.ERR_NOT_SUPPORT,
            config
          );
        });
      });
    })();
    const getBodyLength = async (body) => {
      if (body == null) {
        return 0;
      }
      if (utils$1.isBlob(body)) {
        return body.size;
      }
      if (utils$1.isSpecCompliantForm(body)) {
        const _request = new Request(platform.origin, {
          method: "POST",
          body
        });
        return (await _request.arrayBuffer()).byteLength;
      }
      if (utils$1.isArrayBufferView(body) || utils$1.isArrayBuffer(body)) {
        return body.byteLength;
      }
      if (utils$1.isURLSearchParams(body)) {
        body = body + "";
      }
      if (utils$1.isString(body)) {
        return (await encodeText(body)).byteLength;
      }
    };
    const resolveBodyLength = async (headers, body) => {
      const length = utils$1.toFiniteNumber(headers.getContentLength());
      return length == null ? getBodyLength(body) : length;
    };
    return async (config) => {
      let {
        url,
        method,
        data,
        signal,
        cancelToken,
        timeout,
        onDownloadProgress,
        onUploadProgress,
        responseType,
        headers,
        withCredentials = "same-origin",
        fetchOptions,
        maxContentLength,
        maxBodyLength
      } = resolveConfig(config);
      const hasMaxContentLength = utils$1.isNumber(maxContentLength) && maxContentLength > -1;
      const hasMaxBodyLength = utils$1.isNumber(maxBodyLength) && maxBodyLength > -1;
      let _fetch = envFetch || fetch;
      responseType = responseType ? (responseType + "").toLowerCase() : "text";
      let composedSignal = composeSignals(
        [signal, cancelToken && cancelToken.toAbortSignal()],
        timeout
      );
      let request = null;
      const unsubscribe = composedSignal && composedSignal.unsubscribe && (() => {
        composedSignal.unsubscribe();
      });
      let requestContentLength;
      try {
        if (hasMaxContentLength && typeof url === "string" && url.startsWith("data:")) {
          const estimated = estimateDataURLDecodedBytes(url);
          if (estimated > maxContentLength) {
            throw new AxiosError$1(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError$1.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        if (hasMaxBodyLength && method !== "get" && method !== "head") {
          const outboundLength = await resolveBodyLength(headers, data);
          if (typeof outboundLength === "number" && isFinite(outboundLength) && outboundLength > maxBodyLength) {
            throw new AxiosError$1(
              "Request body larger than maxBodyLength limit",
              AxiosError$1.ERR_BAD_REQUEST,
              config,
              request
            );
          }
        }
        if (onUploadProgress && supportsRequestStream && method !== "get" && method !== "head" && (requestContentLength = await resolveBodyLength(headers, data)) !== 0) {
          let _request = new Request(url, {
            method: "POST",
            body: data,
            duplex: "half"
          });
          let contentTypeHeader;
          if (utils$1.isFormData(data) && (contentTypeHeader = _request.headers.get("content-type"))) {
            headers.setContentType(contentTypeHeader);
          }
          if (_request.body) {
            const [onProgress, flush] = progressEventDecorator(
              requestContentLength,
              progressEventReducer(asyncDecorator(onUploadProgress))
            );
            data = trackStream(_request.body, DEFAULT_CHUNK_SIZE, onProgress, flush);
          }
        }
        if (!utils$1.isString(withCredentials)) {
          withCredentials = withCredentials ? "include" : "omit";
        }
        const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;
        if (utils$1.isFormData(data)) {
          const contentType = headers.getContentType();
          if (contentType && /^multipart\/form-data/i.test(contentType) && !/boundary=/i.test(contentType)) {
            headers.delete("content-type");
          }
        }
        headers.set("User-Agent", "axios/" + VERSION$1, false);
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
          const declaredLength = utils$1.toFiniteNumber(response.headers.get("content-length"));
          if (declaredLength != null && declaredLength > maxContentLength) {
            throw new AxiosError$1(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError$1.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        const isStreamResponse = supportsResponseStream && (responseType === "stream" || responseType === "response");
        if (supportsResponseStream && response.body && (onDownloadProgress || hasMaxContentLength || isStreamResponse && unsubscribe)) {
          const options = {};
          ["status", "statusText", "headers"].forEach((prop) => {
            options[prop] = response[prop];
          });
          const responseContentLength = utils$1.toFiniteNumber(response.headers.get("content-length"));
          const [onProgress, flush] = onDownloadProgress && progressEventDecorator(
            responseContentLength,
            progressEventReducer(asyncDecorator(onDownloadProgress), true)
          ) || [];
          let bytesRead = 0;
          const onChunkProgress = (loadedBytes) => {
            if (hasMaxContentLength) {
              bytesRead = loadedBytes;
              if (bytesRead > maxContentLength) {
                throw new AxiosError$1(
                  "maxContentLength size of " + maxContentLength + " exceeded",
                  AxiosError$1.ERR_BAD_RESPONSE,
                  config,
                  request
                );
              }
            }
            onProgress && onProgress(loadedBytes);
          };
          response = new Response(
            trackStream(response.body, DEFAULT_CHUNK_SIZE, onChunkProgress, () => {
              flush && flush();
              unsubscribe && unsubscribe();
            }),
            options
          );
        }
        responseType = responseType || "text";
        let responseData = await resolvers[utils$1.findKey(resolvers, responseType) || "text"](
          response,
          config
        );
        if (hasMaxContentLength && !supportsResponseStream && !isStreamResponse) {
          let materializedSize;
          if (responseData != null) {
            if (typeof responseData.byteLength === "number") {
              materializedSize = responseData.byteLength;
            } else if (typeof responseData.size === "number") {
              materializedSize = responseData.size;
            } else if (typeof responseData === "string") {
              materializedSize = typeof TextEncoder === "function" ? new TextEncoder().encode(responseData).byteLength : responseData.length;
            }
          }
          if (typeof materializedSize === "number" && materializedSize > maxContentLength) {
            throw new AxiosError$1(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError$1.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        !isStreamResponse && unsubscribe && unsubscribe();
        return await new Promise((resolve, reject) => {
          settle(resolve, reject, {
            data: responseData,
            headers: AxiosHeaders$1.from(response.headers),
            status: response.status,
            statusText: response.statusText,
            config,
            request
          });
        });
      } catch (err) {
        unsubscribe && unsubscribe();
        if (composedSignal && composedSignal.aborted && composedSignal.reason instanceof AxiosError$1) {
          const canceledError = composedSignal.reason;
          canceledError.config = config;
          request && (canceledError.request = request);
          err !== canceledError && (canceledError.cause = err);
          throw canceledError;
        }
        if (err && err.name === "TypeError" && /Load failed|fetch/i.test(err.message)) {
          throw Object.assign(
            new AxiosError$1(
              "Network Error",
              AxiosError$1.ERR_NETWORK,
              config,
              request,
              err && err.response
            ),
            {
              cause: err.cause || err
            }
          );
        }
        throw AxiosError$1.from(err, err && err.code, config, request, err && err.response);
      }
    };
  };
  const seedCache = /* @__PURE__ */ new Map();
  const getFetch = (config) => {
    let env = config && config.env || {};
    const { fetch: fetch2, Request, Response } = env;
    const seeds = [Request, Response, fetch2];
    let len = seeds.length, i = len, seed, target, map = seedCache;
    while (i--) {
      seed = seeds[i];
      target = map.get(seed);
      target === void 0 && map.set(seed, target = i ? /* @__PURE__ */ new Map() : factory(env));
      map = target;
    }
    return target;
  };
  getFetch();
  const knownAdapters = {
    http: httpAdapter,
    xhr: xhrAdapter,
    fetch: {
      get: getFetch
    }
  };
  utils$1.forEach(knownAdapters, (fn, value) => {
    if (fn) {
      try {
        Object.defineProperty(fn, "name", { __proto__: null, value });
      } catch (e) {
      }
      Object.defineProperty(fn, "adapterName", { __proto__: null, value });
    }
  });
  const renderReason = (reason) => `- ${reason}`;
  const isResolvedHandle = (adapter) => utils$1.isFunction(adapter) || adapter === null || adapter === false;
  function getAdapter$1(adapters2, config) {
    adapters2 = utils$1.isArray(adapters2) ? adapters2 : [adapters2];
    const { length } = adapters2;
    let nameOrAdapter;
    let adapter;
    const rejectedReasons = {};
    for (let i = 0; i < length; i++) {
      nameOrAdapter = adapters2[i];
      let id;
      adapter = nameOrAdapter;
      if (!isResolvedHandle(nameOrAdapter)) {
        adapter = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
        if (adapter === void 0) {
          throw new AxiosError$1(`Unknown adapter '${id}'`);
        }
      }
      if (adapter && (utils$1.isFunction(adapter) || (adapter = adapter.get(config)))) {
        break;
      }
      rejectedReasons[id || "#" + i] = adapter;
    }
    if (!adapter) {
      const reasons = Object.entries(rejectedReasons).map(
        ([id, state]) => `adapter ${id} ` + (state === false ? "is not supported by the environment" : "is not available in the build")
      );
      let s = length ? reasons.length > 1 ? "since :\n" + reasons.map(renderReason).join("\n") : " " + renderReason(reasons[0]) : "as no adapter specified";
      throw new AxiosError$1(
        `There is no suitable adapter to dispatch the request ` + s,
        "ERR_NOT_SUPPORT"
      );
    }
    return adapter;
  }
  const adapters = {
    /**
     * Resolve an adapter from a list of adapter names or functions.
     * @type {Function}
     */
    getAdapter: getAdapter$1,
    /**
     * Exposes all known adapters
     * @type {Object<string, Function|Object>}
     */
    adapters: knownAdapters
  };
  function throwIfCancellationRequested(config) {
    if (config.cancelToken) {
      config.cancelToken.throwIfRequested();
    }
    if (config.signal && config.signal.aborted) {
      throw new CanceledError$1(null, config);
    }
  }
  function dispatchRequest(config) {
    throwIfCancellationRequested(config);
    config.headers = AxiosHeaders$1.from(config.headers);
    config.data = transformData.call(config, config.transformRequest);
    if (["post", "put", "patch"].indexOf(config.method) !== -1) {
      config.headers.setContentType("application/x-www-form-urlencoded", false);
    }
    const adapter = adapters.getAdapter(config.adapter || defaults.adapter, config);
    return adapter(config).then(
      function onAdapterResolution(response) {
        throwIfCancellationRequested(config);
        config.response = response;
        try {
          response.data = transformData.call(config, config.transformResponse, response);
        } finally {
          delete config.response;
        }
        response.headers = AxiosHeaders$1.from(response.headers);
        return response;
      },
      function onAdapterRejection(reason) {
        if (!isCancel$1(reason)) {
          throwIfCancellationRequested(config);
          if (reason && reason.response) {
            config.response = reason.response;
            try {
              reason.response.data = transformData.call(
                config,
                config.transformResponse,
                reason.response
              );
            } finally {
              delete config.response;
            }
            reason.response.headers = AxiosHeaders$1.from(reason.response.headers);
          }
        }
        return Promise.reject(reason);
      }
    );
  }
  const validators$1 = {};
  ["object", "boolean", "number", "function", "string", "symbol"].forEach((type, i) => {
    validators$1[type] = function validator2(thing) {
      return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
    };
  });
  const deprecatedWarnings = {};
  validators$1.transitional = function transitional(validator2, version, message) {
    function formatMessage(opt, desc) {
      return "[Axios v" + VERSION$1 + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
    }
    return (value, opt, opts) => {
      if (validator2 === false) {
        throw new AxiosError$1(
          formatMessage(opt, " has been removed" + (version ? " in " + version : "")),
          AxiosError$1.ERR_DEPRECATED
        );
      }
      if (version && !deprecatedWarnings[opt]) {
        deprecatedWarnings[opt] = true;
        console.warn(
          formatMessage(
            opt,
            " has been deprecated since v" + version + " and will be removed in the near future"
          )
        );
      }
      return validator2 ? validator2(value, opt, opts) : true;
    };
  };
  validators$1.spelling = function spelling(correctSpelling) {
    return (value, opt) => {
      console.warn(`${opt} is likely a misspelling of ${correctSpelling}`);
      return true;
    };
  };
  function assertOptions(options, schema, allowUnknown) {
    if (typeof options !== "object") {
      throw new AxiosError$1("options must be an object", AxiosError$1.ERR_BAD_OPTION_VALUE);
    }
    const keys2 = Object.keys(options);
    let i = keys2.length;
    while (i-- > 0) {
      const opt = keys2[i];
      const validator2 = Object.prototype.hasOwnProperty.call(schema, opt) ? schema[opt] : void 0;
      if (validator2) {
        const value = options[opt];
        const result = value === void 0 || validator2(value, opt, options);
        if (result !== true) {
          throw new AxiosError$1(
            "option " + opt + " must be " + result,
            AxiosError$1.ERR_BAD_OPTION_VALUE
          );
        }
        continue;
      }
      if (allowUnknown !== true) {
        throw new AxiosError$1("Unknown option " + opt, AxiosError$1.ERR_BAD_OPTION);
      }
    }
  }
  const validator = {
    assertOptions,
    validators: validators$1
  };
  const validators = validator.validators;
  let Axios$1 = class Axios {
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
          Error.captureStackTrace ? Error.captureStackTrace(dummy) : dummy = new Error();
          const stack = (() => {
            if (!dummy.stack) {
              return "";
            }
            const firstNewlineIndex = dummy.stack.indexOf("\n");
            return firstNewlineIndex === -1 ? "" : dummy.stack.slice(firstNewlineIndex + 1);
          })();
          try {
            if (!err.stack) {
              err.stack = stack;
            } else if (stack) {
              const firstNewlineIndex = stack.indexOf("\n");
              const secondNewlineIndex = firstNewlineIndex === -1 ? -1 : stack.indexOf("\n", firstNewlineIndex + 1);
              const stackWithoutTwoTopLines = secondNewlineIndex === -1 ? "" : stack.slice(secondNewlineIndex + 1);
              if (!String(err.stack).endsWith(stackWithoutTwoTopLines)) {
                err.stack += "\n" + stack;
              }
            }
          } catch (e) {
          }
        }
        throw err;
      }
    }
    _request(configOrUrl, config) {
      if (typeof configOrUrl === "string") {
        config = config || {};
        config.url = configOrUrl;
      } else {
        config = configOrUrl || {};
      }
      config = mergeConfig$1(this.defaults, config);
      const { transitional, paramsSerializer, headers } = config;
      if (transitional !== void 0) {
        validator.assertOptions(
          transitional,
          {
            silentJSONParsing: validators.transitional(validators.boolean),
            forcedJSONParsing: validators.transitional(validators.boolean),
            clarifyTimeoutError: validators.transitional(validators.boolean),
            legacyInterceptorReqResOrdering: validators.transitional(validators.boolean)
          },
          false
        );
      }
      if (paramsSerializer != null) {
        if (utils$1.isFunction(paramsSerializer)) {
          config.paramsSerializer = {
            serialize: paramsSerializer
          };
        } else {
          validator.assertOptions(
            paramsSerializer,
            {
              encode: validators.function,
              serialize: validators.function
            },
            true
          );
        }
      }
      if (config.allowAbsoluteUrls !== void 0) ;
      else if (this.defaults.allowAbsoluteUrls !== void 0) {
        config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
      } else {
        config.allowAbsoluteUrls = true;
      }
      validator.assertOptions(
        config,
        {
          baseUrl: validators.spelling("baseURL"),
          withXsrfToken: validators.spelling("withXSRFToken")
        },
        true
      );
      config.method = (config.method || this.defaults.method || "get").toLowerCase();
      let contextHeaders = headers && utils$1.merge(headers.common, headers[config.method]);
      headers && utils$1.forEach(["delete", "get", "head", "post", "put", "patch", "query", "common"], (method) => {
        delete headers[method];
      });
      config.headers = AxiosHeaders$1.concat(contextHeaders, headers);
      const requestInterceptorChain = [];
      let synchronousRequestInterceptors = true;
      this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
        if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
          return;
        }
        synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
        const transitional2 = config.transitional || transitionalDefaults;
        const legacyInterceptorReqResOrdering = transitional2 && transitional2.legacyInterceptorReqResOrdering;
        if (legacyInterceptorReqResOrdering) {
          requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
        } else {
          requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
        }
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
        while (i < len) {
          promise = promise.then(chain[i++], chain[i++]);
        }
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
      while (i < len) {
        promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
      }
      return promise;
    }
    getUri(config) {
      config = mergeConfig$1(this.defaults, config);
      const fullPath = buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls);
      return buildURL(fullPath, config.params, config.paramsSerializer);
    }
  };
  utils$1.forEach(["delete", "get", "head", "options"], function forEachMethodNoData(method) {
    Axios$1.prototype[method] = function(url, config) {
      return this.request(
        mergeConfig$1(config || {}, {
          method,
          url,
          data: (config || {}).data
        })
      );
    };
  });
  utils$1.forEach(["post", "put", "patch", "query"], function forEachMethodWithData(method) {
    function generateHTTPMethod(isForm) {
      return function httpMethod(url, data, config) {
        return this.request(
          mergeConfig$1(config || {}, {
            method,
            headers: isForm ? {
              "Content-Type": "multipart/form-data"
            } : {},
            url,
            data
          })
        );
      };
    }
    Axios$1.prototype[method] = generateHTTPMethod();
    if (method !== "query") {
      Axios$1.prototype[method + "Form"] = generateHTTPMethod(true);
    }
  });
  let CancelToken$1 = class CancelToken2 {
    constructor(executor) {
      if (typeof executor !== "function") {
        throw new TypeError("executor must be a function.");
      }
      let resolvePromise;
      this.promise = new Promise(function promiseExecutor(resolve) {
        resolvePromise = resolve;
      });
      const token = this;
      this.promise.then((cancel) => {
        if (!token._listeners) return;
        let i = token._listeners.length;
        while (i-- > 0) {
          token._listeners[i](cancel);
        }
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
        if (token.reason) {
          return;
        }
        token.reason = new CanceledError$1(message, config, request);
        resolvePromise(token.reason);
      });
    }
    /**
     * Throws a `CanceledError` if cancellation has been requested.
     */
    throwIfRequested() {
      if (this.reason) {
        throw this.reason;
      }
    }
    /**
     * Subscribe to the cancel signal
     */
    subscribe(listener) {
      if (this.reason) {
        listener(this.reason);
        return;
      }
      if (this._listeners) {
        this._listeners.push(listener);
      } else {
        this._listeners = [listener];
      }
    }
    /**
     * Unsubscribe from the cancel signal
     */
    unsubscribe(listener) {
      if (!this._listeners) {
        return;
      }
      const index = this._listeners.indexOf(listener);
      if (index !== -1) {
        this._listeners.splice(index, 1);
      }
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
      const token = new CancelToken2(function executor(c2) {
        cancel = c2;
      });
      return {
        token,
        cancel
      };
    }
  };
  function spread$1(callback) {
    return function wrap(arr) {
      return callback.apply(null, arr);
    };
  }
  function isAxiosError$1(payload) {
    return utils$1.isObject(payload) && payload.isAxiosError === true;
  }
  const HttpStatusCode$1 = {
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
  Object.entries(HttpStatusCode$1).forEach(([key, value]) => {
    HttpStatusCode$1[value] = key;
  });
  function createInstance(defaultConfig) {
    const context = new Axios$1(defaultConfig);
    const instance = bind(Axios$1.prototype.request, context);
    utils$1.extend(instance, Axios$1.prototype, context, { allOwnKeys: true });
    utils$1.extend(instance, context, null, { allOwnKeys: true });
    instance.create = function create2(instanceConfig) {
      return createInstance(mergeConfig$1(defaultConfig, instanceConfig));
    };
    return instance;
  }
  const axios = createInstance(defaults);
  axios.Axios = Axios$1;
  axios.CanceledError = CanceledError$1;
  axios.CancelToken = CancelToken$1;
  axios.isCancel = isCancel$1;
  axios.VERSION = VERSION$1;
  axios.toFormData = toFormData$1;
  axios.AxiosError = AxiosError$1;
  axios.Cancel = axios.CanceledError;
  axios.all = function all2(promises) {
    return Promise.all(promises);
  };
  axios.spread = spread$1;
  axios.isAxiosError = isAxiosError$1;
  axios.mergeConfig = mergeConfig$1;
  axios.AxiosHeaders = AxiosHeaders$1;
  axios.formToJSON = (thing) => formDataToJSON(utils$1.isHTMLForm(thing) ? new FormData(thing) : thing);
  axios.getAdapter = adapters.getAdapter;
  axios.HttpStatusCode = HttpStatusCode$1;
  axios.default = axios;
  const {
    Axios,
    AxiosError,
    CanceledError,
    isCancel,
    CancelToken,
    VERSION,
    all,
    Cancel,
    isAxiosError,
    spread,
    toFormData,
    AxiosHeaders,
    HttpStatusCode,
    formToJSON,
    getAdapter,
    mergeConfig,
    create
  } = axios;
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
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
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
  const AppBlockHeader = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1]]);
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
  }, q$2 = () => {
  };
  function oe$1(e, o, l) {
    return e > l ? l : e < o ? o : e;
  }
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
    var index = -1, length = array == null ? 0 : array.length;
    while (++index < length) {
      if (iteratee(array[index], index, array) === false) {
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
    var index = -1, result = Array(n);
    while (++index < n) {
      result[index] = iteratee(index);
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
  var Buffer$2 = moduleExports$2 ? root.Buffer : void 0;
  var nativeIsBuffer = Buffer$2 ? Buffer$2.isBuffer : void 0;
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
  function keys(object) {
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
    var index = -1, length = entries == null ? 0 : entries.length;
    this.clear();
    while (++index < length) {
      var entry = entries[index];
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
    var data = this.__data__, index = assocIndexOf(data, key);
    if (index < 0) {
      return false;
    }
    var lastIndex = data.length - 1;
    if (index == lastIndex) {
      data.pop();
    } else {
      splice.call(data, index, 1);
    }
    --this.size;
    return true;
  }
  function listCacheGet(key) {
    var data = this.__data__, index = assocIndexOf(data, key);
    return index < 0 ? void 0 : data[index][1];
  }
  function listCacheHas(key) {
    return assocIndexOf(this.__data__, key) > -1;
  }
  function listCacheSet(key, value) {
    var data = this.__data__, index = assocIndexOf(data, key);
    if (index < 0) {
      ++this.size;
      data.push([key, value]);
    } else {
      data[index][1] = value;
    }
    return this;
  }
  function ListCache(entries) {
    var index = -1, length = entries == null ? 0 : entries.length;
    this.clear();
    while (++index < length) {
      var entry = entries[index];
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
    var index = -1, length = entries == null ? 0 : entries.length;
    this.clear();
    while (++index < length) {
      var entry = entries[index];
      this.set(entry[0], entry[1]);
    }
  }
  MapCache.prototype.clear = mapCacheClear;
  MapCache.prototype["delete"] = mapCacheDelete;
  MapCache.prototype.get = mapCacheGet;
  MapCache.prototype.has = mapCacheHas;
  MapCache.prototype.set = mapCacheSet;
  function arrayPush(array, values) {
    var index = -1, length = values.length, offset = array.length;
    while (++index < length) {
      array[offset + index] = values[index];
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
  var Buffer$1 = moduleExports ? root.Buffer : void 0;
  Buffer$1 ? Buffer$1.allocUnsafe : void 0;
  function cloneBuffer(buffer, isDeep) {
    {
      return buffer.slice();
    }
  }
  function arrayFilter(array, predicate) {
    var index = -1, length = array == null ? 0 : array.length, resIndex = 0, result = [];
    while (++index < length) {
      var value = array[index];
      if (predicate(value, index, array)) {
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
    return baseGetAllKeys(object, keys, getSymbols);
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
  var Uint8Array$1 = root.Uint8Array;
  function cloneArrayBuffer(arrayBuffer) {
    var result = new arrayBuffer.constructor(arrayBuffer.byteLength);
    new Uint8Array$1(result).set(new Uint8Array$1(arrayBuffer));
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
  const AppAxios = axios.create({
    baseURL: anwp.rest_root,
    headers: {
      "X-WP-Nonce": anwp.rest_nonce
    }
  });
  const _sfc_main = {
    name: "AppConfigurator",
    components: {
      AppBlockHeader,
      VueFinalModal: Ro
    },
    data() {
      return {
        // Section descriptions for user guidance
        sectionDescriptions: {
          general: {
            title: "General Info",
            description: "Select your sport type to load recommended settings. This determines default positions, statistics, and point systems.",
            usedIn: ["Initial setup"],
            isSimple: true,
            group: "getting-started"
          },
          position: {
            title: "Player Positions",
            description: "Define positions players can be assigned to (e.g., Point Guard, Center for basketball).",
            usedIn: ["Player profiles", "Team rosters", "Game lineups", "Player stats shortcodes"],
            isSimple: true,
            group: "players"
          },
          roster_status: {
            title: "Player Roster Status",
            description: 'Status labels for players on team rosters (e.g., "in team", "on loan", "on trial").',
            usedIn: ["Team roster management"],
            isSimple: false,
            group: "players"
          },
          roster_groups: {
            title: "Player Roster Groups",
            description: 'Group players in team rosters by category (e.g., "Goalies", "Defense", "Forwards" for hockey).',
            usedIn: ["Roster shortcodes", "Team roster display"],
            isSimple: false,
            group: "players"
          },
          game_player_groups: {
            title: "Player Game Groups",
            description: 'Group players in game lineups (e.g., "Starters", "Bench"). Displayed with separator rows.',
            usedIn: ["Game player listings", "Game lineups"],
            isSimple: false,
            group: "players"
          },
          staff_roster_groups: {
            title: "Staff Roster Groups",
            description: 'Group staff members on team rosters (e.g., "Coaches", "Medical Staff").',
            usedIn: ["Staff roster shortcodes"],
            isSimple: false,
            group: "staff-officials"
          },
          game_staff_groups: {
            title: "Staff Game Groups",
            description: 'Group staff in game records (e.g., "Coaching Staff", "Support Staff").',
            usedIn: ["Game staff display"],
            isSimple: false,
            group: "staff-officials"
          },
          official_groups: {
            title: "Official Groups",
            description: 'Categorize game officials (e.g., "Referees", "Linesmen", "Fourth Official").',
            usedIn: ["Game official listings"],
            isSimple: false,
            group: "staff-officials"
          },
          game_team_stats: {
            title: "Game Team Statistics",
            description: "Statistics tracked per team in each game (e.g., Rebounds, Assists, Turnovers).",
            usedIn: ["Game pages", "Team stats shortcodes", "AI game analysis (PRO)", "API imports (PRO)"],
            isSimple: true,
            group: "game-structure"
          },
          points_awarded: {
            title: "Standing Points",
            description: "Points awarded for different game outcomes. Configure win, draw, loss, and overtime values.",
            usedIn: ["League standings calculations"],
            isSimple: true,
            group: "game-structure"
          },
          num_of_periods: {
            title: "Number of Periods",
            description: "How many periods/quarters/halves in a game (e.g., 4 for basketball, 2 for handball).",
            usedIn: ["Game score displays", "Period-by-period scores"],
            isSimple: true,
            group: "game-structure"
          },
          standing_columns: {
            title: "Standing Column Names",
            description: "Customize column headers in standings tables. Set full names and abbreviations for each stat.",
            usedIn: ["Standing tables", "Standing shortcodes"],
            isSimple: false,
            group: "game-structure"
          },
          team_series: {
            title: "Team Series (letter)",
            description: "Characters shown in team form/series display (default: W/D/L for Win/Draw/Loss).",
            usedIn: ["Team form indicators"],
            isSimple: false,
            group: "game-structure"
          },
          tournament_types: {
            title: "Tournament Types",
            description: 'Categories for organizing tournaments (e.g., "League", "Cup", "Group Round").',
            usedIn: ["Tournament admin dropdown"],
            isSimple: false,
            group: "tournaments"
          }
        },
        // Section group definitions
        sectionGroups: {
          "getting-started": {
            icon: "gear",
            title: "Getting Started",
            description: "Basic sport configuration",
            collapsible: false
          },
          "game-structure": {
            icon: "law",
            title: "Game Structure",
            description: "Periods, points, and statistics",
            collapsible: true
          },
          "players": {
            icon: "jersey",
            title: "Players",
            description: "Positions, roster organization, and lineup groups",
            collapsible: true
          },
          "staff-officials": {
            icon: "organization",
            title: "Staff & Officials",
            description: "Staff and official organization",
            collapsible: true,
            advancedOnly: true
          },
          "tournaments": {
            icon: "repo-forked",
            title: "Tournaments",
            description: "Tournament type categories",
            collapsible: true,
            advancedOnly: true
          }
        },
        sportConfig: {
          sport: "",
          position: [],
          roster_status: [],
          roster_groups: [],
          game_player_groups: [],
          staff_roster_groups: [],
          game_staff_groups: [],
          official_groups: [],
          game_team_stats: [],
          points_ft_win: "2",
          points_ov_win: "",
          points_pen_win: "",
          points_draw: "1",
          points_pen_loss: "",
          points_ov_loss: "",
          points_ft_loss: "0",
          num_of_periods: "3",
          bonus_points_hide: "",
          standing_points_hide: "",
          penalty_hide: "",
          overtimes_hide: "",
          team_series_w: "w",
          team_series_d: "d",
          team_series_l: "l",
          tournament_types: [],
          standing_str__played: {
            name: "",
            abbr: ""
          },
          standing_str__all_win: {
            name: "",
            abbr: ""
          },
          standing_str__ft_win: {
            name: "",
            abbr: ""
          },
          standing_str__ov_win: {
            name: "",
            abbr: ""
          },
          standing_str__pen_win: {
            name: "",
            abbr: ""
          },
          standing_str__draw: {
            name: "",
            abbr: ""
          },
          standing_str__all_loss: {
            name: "",
            abbr: ""
          },
          standing_str__ft_loss: {
            name: "",
            abbr: ""
          },
          standing_str__ov_loss: {
            name: "",
            abbr: ""
          },
          standing_str__pen_loss: {
            name: "",
            abbr: ""
          },
          standing_str__sf: {
            name: "",
            abbr: ""
          },
          standing_str__sa: {
            name: "",
            abbr: ""
          },
          standing_str__sd: {
            name: "",
            abbr: ""
          },
          standing_str__ratio: {
            name: "",
            abbr: ""
          },
          standing_str__bpts: {
            name: "",
            abbr: ""
          },
          standing_str__pts: {
            name: "",
            abbr: ""
          }
        },
        l10n: Object.assign({}, sl_admin_l10n),
        dataOptions: cloneDeep(_slConfiguratorDataOptions),
        appOptions: cloneDeep(_slConfiguratorOptions),
        dataRecommended: cloneDeep(_slConfiguratorRecommended),
        modals: {
          deleteConfirm: false,
          insertData: false,
          insertRecommended: false
        },
        standingColumns: [
          "standing_str__played",
          "standing_str__all_win",
          "standing_str__ft_win",
          "standing_str__ov_win",
          "standing_str__pen_win",
          "standing_str__draw",
          "standing_str__all_loss",
          "standing_str__ft_loss",
          "standing_str__ov_loss",
          "standing_str__pen_loss",
          "standing_str__sf",
          "standing_str__sa",
          "standing_str__sd",
          "standing_str__ratio",
          "standing_str__bpts",
          "standing_str__pts"
        ],
        modalData: {
          insertData: {
            context: "",
            name: "",
            name_error: "",
            abbr: ""
          },
          deleteConfirm: {
            context: "",
            index: ""
          },
          insertRecommended: {
            context: "",
            sport: ""
          }
        },
        activeRequest: false
      };
    },
    computed: {
      dataSportRecommended() {
        if ("other" === this.sportConfig.sport || !this.sportConfig.sport) {
          return this.dataRecommended;
        } else if (this.dataRecommended[this.sportConfig.sport]) {
          return { [this.sportConfig.sport]: this.dataRecommended[this.sportConfig.sport] };
        } else {
          return [];
        }
      }
    },
    created() {
      this.sportConfig = Object.assign({}, this.sportConfig, _slConfigurator);
      this.standingColumns.filter((c2) => "undefined" === typeof this.sportConfig[c2].name && "undefined" === typeof this.sportConfig[c2].abbr).forEach((c2) => {
        this.sportConfig[c2] = { "name": "", "abbr": "" };
      });
    },
    methods: {
      modalOpenDeleteConfirm(context, index) {
        this.modalData.deleteConfirm.context = context;
        this.modalData.deleteConfirm.index = index;
        this.modals.deleteConfirm = true;
      },
      deleteConfirmedData() {
        switch (this.modalData.deleteConfirm.context) {
          case "position":
            this.sportConfig.position.splice(this.modalData.deleteConfirm.index, 1);
            break;
          case "roster_status":
            this.sportConfig.roster_status.splice(this.modalData.deleteConfirm.index, 1);
            break;
          case "roster_groups":
            this.sportConfig.roster_groups.splice(this.modalData.deleteConfirm.index, 1);
            break;
          case "staff_roster_groups":
            this.sportConfig.staff_roster_groups.splice(this.modalData.deleteConfirm.index, 1);
            break;
          case "game_staff_groups":
            this.sportConfig.game_staff_groups.splice(this.modalData.deleteConfirm.index, 1);
            break;
          case "game_player_groups":
            this.sportConfig.game_player_groups.splice(this.modalData.deleteConfirm.index, 1);
            break;
          case "official_groups":
            this.sportConfig.official_groups.splice(this.modalData.deleteConfirm.index, 1);
            break;
          case "game_team_stats":
            this.sportConfig.game_team_stats.splice(this.modalData.deleteConfirm.index, 1);
            break;
          case "tournament_types":
            this.sportConfig.tournament_types.splice(this.modalData.deleteConfirm.index, 1);
            break;
        }
        this.modals.deleteConfirm = false;
      },
      openInsertModal(context) {
        this.modalData.insertData.context = context;
        this.modalData.insertData.name = "";
        this.modalData.insertData.abbr = "";
        this.modalData.insertData.name_error = "";
        this.modals.insertData = true;
      },
      saveInsertData() {
        if (this.dataOptions[this.modalData.insertData.context].name_min && this.modalData.insertData.name.trim().length < this.dataOptions[this.modalData.insertData.context].name_min) {
          this.modalData.insertData.name_error = `Must be at least ${this.dataOptions[this.modalData.insertData.context].name_min} characters long`;
          toastr.error(this.modalData.insertData.name_error);
          return false;
        }
        const insertObj = {
          name: this.modalData.insertData.name
        };
        if (this.dataOptions[this.modalData.insertData.context].id) {
          let slug = this.modalData.insertData.name;
          let counter = 1;
          while (this.sportConfig[this.modalData.insertData.context].map((p2) => p2.id).includes(slug)) {
            slug = `${this.modalData.insertData.name}-${++counter}`;
          }
          insertObj.id = slug;
        }
        if (this.dataOptions[this.modalData.insertData.context].abbr) {
          insertObj.abbr = this.modalData.insertData.abbr;
        }
        switch (this.modalData.insertData.context) {
          case "position":
            this.sportConfig.position.push(insertObj);
            break;
          case "roster_status":
            this.sportConfig.roster_status.push(insertObj.name);
            break;
          case "roster_groups":
            this.sportConfig.roster_groups.push(insertObj);
            break;
          case "staff_roster_groups":
            this.sportConfig.staff_roster_groups.push(insertObj);
            break;
          case "game_player_groups":
            this.sportConfig.game_player_groups.push(insertObj);
            break;
          case "game_staff_groups":
            this.sportConfig.game_staff_groups.push(insertObj);
            break;
          case "official_groups":
            this.sportConfig.official_groups.push(insertObj);
            break;
          case "game_team_stats":
            this.sportConfig.game_team_stats.push(insertObj);
            break;
          case "tournament_types":
            this.sportConfig.tournament_types.push(insertObj);
            break;
        }
        this.modals.insertData = false;
      },
      maybeInsertRecommendedData(context, sport) {
        this.modalData.insertRecommended.context = context;
        this.modalData.insertRecommended.sport = sport;
        if ("_full_" === context || this.sportConfig[context].length) {
          this.modals.insertRecommended = true;
        } else {
          this.insertRecommendedData();
        }
      },
      insertRecommendedData() {
        if ("_full_" === this.modalData.insertRecommended.context) {
          ["position", "roster_status", "roster_groups", "game_player_groups", "staff_roster_groups", "game_staff_groups", "official_groups", "game_team_stats"].forEach((c2) => {
            if ("undefined" !== typeof this.dataRecommended[this.modalData.insertRecommended.sport][c2]) {
              this.sportConfig[c2] = cloneDeep(this.dataRecommended[this.modalData.insertRecommended.sport][c2]);
            }
          });
          ["num_of_periods", "standing", "points", "bonus_points_hide", "standing_points_hide", "penalty_hide"].forEach((c2) => {
            this.insertRecommendedSimpleData(c2, this.modalData.insertRecommended.sport);
          });
        } else {
          this.sportConfig[this.modalData.insertRecommended.context] = cloneDeep(this.dataRecommended[this.modalData.insertRecommended.sport][this.modalData.insertRecommended.context]);
        }
        this.modals.insertRecommended = false;
      },
      insertRecommendedSimpleData(context, sport_slug) {
        switch (context) {
          case "points":
            ["points_ft_win", "points_ov_win", "points_pen_win", "points_draw", "points_pen_loss", "points_ov_loss", "points_ft_loss"].forEach(
              (p2) => {
                this.sportConfig[p2] = "undefined" === typeof this.dataRecommended[sport_slug][p2] ? "" : this.dataRecommended[sport_slug][p2];
              }
            );
            break;
          case "standing":
            this.standingColumns.forEach(
              (p2) => {
                this.sportConfig[p2] = "undefined" === typeof this.dataRecommended[sport_slug][p2] ? { "name": "", "abbr": "" } : this.dataRecommended[sport_slug][p2];
              }
            );
            break;
          case "num_of_periods":
          case "penalty_hide":
          case "standing_points_hide":
          case "bonus_points_hide":
            this.sportConfig[context] = "undefined" === typeof this.dataRecommended[sport_slug][context] ? "" : this.dataRecommended[sport_slug][context];
            break;
        }
      },
      saveConfiguration() {
        if (this.activeRequest) {
          return false;
        }
        this.activeRequest = true;
        AppAxios.post(
          `sports-leagues/v1/settings/save_sport_config`,
          { sport_config: this.sportConfig }
        ).then((response) => {
          toastr.success(response?.data?.result ? response.data.result : "Saved Successfully");
          this.resetSaveButton();
        }).catch((error) => {
          toastr.error(error?.response?.data?.message ? error.response.data.message : "Error on Save");
        }).finally(() => {
          this.activeRequest = "";
          this.resetSaveButton();
        });
      },
      resetSaveButton() {
        let btnClickNew = document.getElementById("anwp-sl-publish-click-proxy");
        btnClickNew.removeAttribute("disabled");
        btnClickNew.querySelector(".spinner").classList.remove("is-active");
      }
    }
  };
  const _hoisted_1 = {
    class: "anwp-vue-game-wrapper anwp-b-wrap anwp-vue-wrapper-ready",
    style: { "max-width": "900px" }
  };
  const _hoisted_2 = { class: "sl-config-group sl-config-group--getting-started mb-4" };
  const _hoisted_3 = { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-100 px-3 py-2 mb-3 d-flex align-items-center" };
  const _hoisted_4 = { class: "anwp-font-semibold anwp-text-gray-800" };
  const _hoisted_5 = { class: "ml-2 anwp-text-sm anwp-text-gray-600" };
  const _hoisted_6 = {
    id: "anwp-sl-general-metabox",
    class: "anwp-border anwp-border-gray-500"
  };
  const _hoisted_7 = { class: "bg-white p-4 d-sm-flex flex-wrap align-items-end" };
  const _hoisted_8 = { class: "d-flex flex-column mr-4" };
  const _hoisted_9 = { class: "anwp-bg-gray-100 px-4 py-2 anwp-border-top anwp-border-gray-300" };
  const _hoisted_10 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_11 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_12 = { class: "sl-config-group sl-config-group--players mb-4" };
  const _hoisted_13 = { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-100 px-3 py-2 mb-3 d-flex align-items-center" };
  const _hoisted_14 = { class: "anwp-font-semibold anwp-text-gray-800" };
  const _hoisted_15 = { class: "ml-2 anwp-text-sm anwp-text-gray-600" };
  const _hoisted_16 = {
    id: "anwp-sl-player-position-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_17 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_18 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_19 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_20 = { class: "p-4 bg-white" };
  const _hoisted_21 = {
    key: 0,
    class: "table-responsive"
  };
  const _hoisted_22 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_23 = { class: "p-2 anwp-w-10" };
  const _hoisted_24 = ["onUpdate:modelValue"];
  const _hoisted_25 = { class: "p-2 anwp-w-10" };
  const _hoisted_26 = ["onUpdate:modelValue"];
  const _hoisted_27 = { class: "p-2 anwp-w-10 align-middle" };
  const _hoisted_28 = { class: "anwp-text-sm pl-1 anwp-w-100 anwp-text-gray-600 anwp-bg-gray-100 px-3" };
  const _hoisted_29 = { class: "p-2 anwp-w-10 anwp-text-center align-top" };
  const _hoisted_30 = ["onClick"];
  const _hoisted_31 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_32 = { class: "table-responsive" };
  const _hoisted_33 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_34 = { class: "px-3 align-middle" };
  const _hoisted_35 = { class: "px-3 align-middle" };
  const _hoisted_36 = { class: "px-3 py-2" };
  const _hoisted_37 = ["onClick"];
  const _hoisted_38 = {
    id: "anwp-sl-player-roster-status-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_39 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_40 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_41 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_42 = { class: "p-4 bg-white" };
  const _hoisted_43 = {
    key: 0,
    class: "table-responsive"
  };
  const _hoisted_44 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_45 = { class: "p-2 anwp-w-10" };
  const _hoisted_46 = ["onUpdate:modelValue"];
  const _hoisted_47 = { class: "p-2 anwp-w-10 anwp-text-center align-top" };
  const _hoisted_48 = ["onClick"];
  const _hoisted_49 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_50 = { class: "table-responsive" };
  const _hoisted_51 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_52 = { class: "px-3 align-middle" };
  const _hoisted_53 = { class: "px-3 align-middle" };
  const _hoisted_54 = { class: "px-3 py-2 align-middle" };
  const _hoisted_55 = ["onClick"];
  const _hoisted_56 = {
    id: "anwp-sl-player-roster-groups-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_57 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_58 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_59 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_60 = { class: "p-4 bg-white" };
  const _hoisted_61 = {
    key: 0,
    class: "table-responsive"
  };
  const _hoisted_62 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_63 = { class: "p-2 anwp-w-10" };
  const _hoisted_64 = ["onUpdate:modelValue"];
  const _hoisted_65 = { class: "p-2 anwp-w-10 align-middle" };
  const _hoisted_66 = { class: "anwp-text-sm pl-1 anwp-w-100 anwp-text-gray-600 anwp-bg-gray-100 px-3" };
  const _hoisted_67 = { class: "p-2 anwp-w-10 anwp-text-center align-top" };
  const _hoisted_68 = ["onClick"];
  const _hoisted_69 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_70 = { class: "table-responsive" };
  const _hoisted_71 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_72 = { class: "px-3 align-middle" };
  const _hoisted_73 = { class: "px-3 align-middle" };
  const _hoisted_74 = { class: "px-3 py-2 align-middle" };
  const _hoisted_75 = ["onClick"];
  const _hoisted_76 = {
    id: "anwp-sl-player-game-groups-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_77 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_78 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_79 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_80 = { class: "p-4 bg-white" };
  const _hoisted_81 = {
    key: 0,
    class: "table-responsive"
  };
  const _hoisted_82 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_83 = { class: "p-2 anwp-w-10" };
  const _hoisted_84 = ["onUpdate:modelValue"];
  const _hoisted_85 = { class: "p-2 anwp-w-10 align-middle" };
  const _hoisted_86 = { class: "anwp-text-sm pl-1 anwp-w-100 anwp-text-gray-600 anwp-bg-gray-100 px-3" };
  const _hoisted_87 = { class: "p-2 anwp-w-10 anwp-text-center align-top" };
  const _hoisted_88 = ["onClick"];
  const _hoisted_89 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_90 = { class: "table-responsive" };
  const _hoisted_91 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_92 = { class: "px-3 align-middle" };
  const _hoisted_93 = { class: "px-3 align-middle" };
  const _hoisted_94 = { class: "px-3 py-2 align-middle" };
  const _hoisted_95 = ["onClick"];
  const _hoisted_96 = { class: "sl-config-group sl-config-group--staff-officials mb-4" };
  const _hoisted_97 = { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-100 px-3 py-2 mb-3 d-flex align-items-center" };
  const _hoisted_98 = { class: "anwp-font-semibold anwp-text-gray-800" };
  const _hoisted_99 = { class: "ml-2 anwp-text-sm anwp-text-gray-600" };
  const _hoisted_100 = {
    id: "anwp-sl-staff-roster-groups-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_101 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_102 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_103 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_104 = { class: "p-4 bg-white" };
  const _hoisted_105 = {
    key: 0,
    class: "table-responsive"
  };
  const _hoisted_106 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_107 = { class: "p-2 anwp-w-10" };
  const _hoisted_108 = ["onUpdate:modelValue"];
  const _hoisted_109 = { class: "p-2 anwp-w-10 align-middle" };
  const _hoisted_110 = { class: "anwp-text-sm pl-1 anwp-w-100 anwp-text-gray-600 anwp-bg-gray-100 px-3" };
  const _hoisted_111 = { class: "p-2 anwp-w-10 anwp-text-center align-top" };
  const _hoisted_112 = ["onClick"];
  const _hoisted_113 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_114 = { class: "table-responsive" };
  const _hoisted_115 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_116 = { class: "px-3 align-middle" };
  const _hoisted_117 = { class: "px-3" };
  const _hoisted_118 = ["rowspan"];
  const _hoisted_119 = ["onClick"];
  const _hoisted_120 = {
    id: "anwp-sl-staff-game-groups-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_121 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_122 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_123 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_124 = { class: "p-4 bg-white" };
  const _hoisted_125 = {
    key: 0,
    class: "table-responsive"
  };
  const _hoisted_126 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_127 = { class: "p-2 anwp-w-10" };
  const _hoisted_128 = ["onUpdate:modelValue"];
  const _hoisted_129 = { class: "p-2 anwp-w-10 align-middle" };
  const _hoisted_130 = { class: "anwp-text-sm pl-1 anwp-w-100 anwp-text-gray-600 anwp-bg-gray-100 px-3" };
  const _hoisted_131 = { class: "p-2 anwp-w-10 anwp-text-center align-top" };
  const _hoisted_132 = ["onClick"];
  const _hoisted_133 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_134 = { class: "table-responsive" };
  const _hoisted_135 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_136 = { class: "px-3 align-middle" };
  const _hoisted_137 = { class: "px-3" };
  const _hoisted_138 = ["rowspan"];
  const _hoisted_139 = ["onClick"];
  const _hoisted_140 = {
    id: "anwp-sl-official-groups-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_141 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_142 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_143 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_144 = { class: "p-4 bg-white" };
  const _hoisted_145 = {
    key: 0,
    class: "table-responsive"
  };
  const _hoisted_146 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_147 = { class: "p-2 anwp-w-10" };
  const _hoisted_148 = ["onUpdate:modelValue"];
  const _hoisted_149 = { class: "p-2 anwp-w-10 align-middle" };
  const _hoisted_150 = { class: "anwp-text-sm pl-1 anwp-w-100 anwp-text-gray-600 anwp-bg-gray-100 px-3" };
  const _hoisted_151 = { class: "p-2 anwp-w-10 anwp-text-center align-top" };
  const _hoisted_152 = ["onClick"];
  const _hoisted_153 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_154 = { class: "table-responsive" };
  const _hoisted_155 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_156 = { class: "px-3 align-middle" };
  const _hoisted_157 = { class: "px-3" };
  const _hoisted_158 = ["rowspan"];
  const _hoisted_159 = ["onClick"];
  const _hoisted_160 = { class: "sl-config-group sl-config-group--game-structure mb-4" };
  const _hoisted_161 = { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-100 px-3 py-2 mb-3 d-flex align-items-center" };
  const _hoisted_162 = { class: "anwp-font-semibold anwp-text-gray-800" };
  const _hoisted_163 = { class: "ml-2 anwp-text-sm anwp-text-gray-600" };
  const _hoisted_164 = {
    id: "anwp-sl-game-team-stats-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_165 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_166 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_167 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_168 = { class: "p-4 bg-white" };
  const _hoisted_169 = {
    key: 0,
    class: "table-responsive"
  };
  const _hoisted_170 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_171 = { class: "p-2 anwp-w-10" };
  const _hoisted_172 = ["onUpdate:modelValue"];
  const _hoisted_173 = { class: "p-2 anwp-w-10 align-middle" };
  const _hoisted_174 = { class: "anwp-text-sm pl-1 anwp-w-100 anwp-text-gray-600 anwp-bg-gray-100 px-3" };
  const _hoisted_175 = { class: "p-2 anwp-w-10 anwp-text-center align-top" };
  const _hoisted_176 = ["onClick"];
  const _hoisted_177 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_178 = { class: "table-responsive" };
  const _hoisted_179 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_180 = { class: "px-3 align-middle" };
  const _hoisted_181 = { class: "px-3 align-middle" };
  const _hoisted_182 = { class: "px-3 py-2 align-middle" };
  const _hoisted_183 = ["onClick"];
  const _hoisted_184 = {
    id: "anwp-sl-points-awarded-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_185 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_186 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_187 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_188 = { class: "p-4 bg-white" };
  const _hoisted_189 = { class: "d-flex align-items-center mb-3" };
  const _hoisted_190 = { class: "table-responsive" };
  const _hoisted_191 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_192 = { class: "anwp-border anwp-border-gray-400" };
  const _hoisted_193 = { class: "p-0 anwp-w-10" };
  const _hoisted_194 = { class: "p-0 anwp-w-10" };
  const _hoisted_195 = { class: "p-0 anwp-w-10" };
  const _hoisted_196 = { class: "p-0 anwp-w-10" };
  const _hoisted_197 = { class: "p-0 anwp-w-10" };
  const _hoisted_198 = { class: "p-0 anwp-w-10" };
  const _hoisted_199 = { class: "p-0 anwp-w-10" };
  const _hoisted_200 = { class: "d-flex align-items-center" };
  const _hoisted_201 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_202 = { class: "table-responsive" };
  const _hoisted_203 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_204 = { class: "px-3 align-middle" };
  const _hoisted_205 = { class: "align-middle anwp-border anwp-border-gray-300 anwp-text-lg anwp-text-center px-3" };
  const _hoisted_206 = { class: "align-middle anwp-border anwp-border-gray-300 anwp-text-lg anwp-text-center px-3" };
  const _hoisted_207 = { class: "align-middle anwp-border anwp-border-gray-300 anwp-text-lg anwp-text-center px-3" };
  const _hoisted_208 = { class: "align-middle anwp-border anwp-border-gray-300 anwp-text-lg anwp-text-center px-3" };
  const _hoisted_209 = { class: "align-middle anwp-border anwp-border-gray-300 anwp-text-lg anwp-text-center px-3" };
  const _hoisted_210 = { class: "align-middle anwp-border anwp-border-gray-300 anwp-text-lg anwp-text-center px-3" };
  const _hoisted_211 = { class: "align-middle anwp-border anwp-border-gray-300 anwp-text-lg anwp-text-center px-3" };
  const _hoisted_212 = { class: "px-3 py-2" };
  const _hoisted_213 = ["onClick"];
  const _hoisted_214 = {
    id: "anwp-sl-number-of-periods-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_215 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_216 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_217 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_218 = { class: "p-4 bg-white" };
  const _hoisted_219 = { class: "table-responsive" };
  const _hoisted_220 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_221 = { class: "anwp-border anwp-border-gray-400" };
  const _hoisted_222 = { class: "p-0 anwp-w-10" };
  const _hoisted_223 = { class: "d-flex align-items-center" };
  const _hoisted_224 = { class: "d-flex align-items-center" };
  const _hoisted_225 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_226 = { class: "table-responsive" };
  const _hoisted_227 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_228 = { class: "px-3 align-middle" };
  const _hoisted_229 = { class: "align-middle anwp-border anwp-border-gray-300 anwp-text-lg anwp-text-center px-3" };
  const _hoisted_230 = { class: "px-3 py-2" };
  const _hoisted_231 = ["onClick"];
  const _hoisted_232 = {
    id: "anwp-sl-standing-columns-text-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_233 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_234 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_235 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_236 = { class: "p-4 bg-white" };
  const _hoisted_237 = { class: "table-responsive" };
  const _hoisted_238 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_239 = { class: "anwp-border anwp-border-gray-400" };
  const _hoisted_240 = { class: "anwp-w-10" };
  const _hoisted_241 = { class: "anwp-w-10" };
  const _hoisted_242 = { class: "anwp-w-10" };
  const _hoisted_243 = { class: "anwp-w-10" };
  const _hoisted_244 = { class: "anwp-w-10" };
  const _hoisted_245 = { class: "anwp-w-10" };
  const _hoisted_246 = { class: "anwp-w-10" };
  const _hoisted_247 = { class: "anwp-w-10" };
  const _hoisted_248 = { class: "anwp-w-10" };
  const _hoisted_249 = { class: "anwp-w-10" };
  const _hoisted_250 = { class: "anwp-w-10" };
  const _hoisted_251 = { class: "anwp-w-10" };
  const _hoisted_252 = { class: "anwp-w-10" };
  const _hoisted_253 = { class: "anwp-w-10" };
  const _hoisted_254 = { class: "anwp-w-10" };
  const _hoisted_255 = { class: "anwp-w-10" };
  const _hoisted_256 = { class: "anwp-border anwp-border-gray-400" };
  const _hoisted_257 = { class: "anwp-w-10" };
  const _hoisted_258 = { class: "anwp-w-10" };
  const _hoisted_259 = { class: "anwp-w-10" };
  const _hoisted_260 = { class: "anwp-w-10" };
  const _hoisted_261 = { class: "anwp-w-10" };
  const _hoisted_262 = { class: "anwp-w-10" };
  const _hoisted_263 = { class: "anwp-w-10" };
  const _hoisted_264 = { class: "anwp-w-10" };
  const _hoisted_265 = { class: "anwp-w-10" };
  const _hoisted_266 = { class: "anwp-w-10" };
  const _hoisted_267 = { class: "anwp-w-10" };
  const _hoisted_268 = { class: "anwp-w-10" };
  const _hoisted_269 = { class: "anwp-w-10" };
  const _hoisted_270 = { class: "anwp-w-10" };
  const _hoisted_271 = { class: "anwp-w-10" };
  const _hoisted_272 = { class: "anwp-w-10" };
  const _hoisted_273 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_274 = { class: "table-responsive" };
  const _hoisted_275 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400 text-nowrap" };
  const _hoisted_276 = {
    class: "px-3 anwp-border anwp-border-gray-300 anwp-text-base align-middle",
    rowspan: "2"
  };
  const _hoisted_277 = {
    class: "px-3 py-2 anwp-border anwp-border-gray-300",
    rowspan: "2"
  };
  const _hoisted_278 = ["onClick"];
  const _hoisted_279 = {
    id: "anwp-sl-team-series-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_280 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_281 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_282 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_283 = { class: "p-4 bg-white" };
  const _hoisted_284 = { class: "table-responsive" };
  const _hoisted_285 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_286 = { class: "anwp-border anwp-border-gray-400" };
  const _hoisted_287 = { class: "p-0 anwp-w-10" };
  const _hoisted_288 = { class: "p-0 anwp-w-10" };
  const _hoisted_289 = { class: "p-0 anwp-w-10" };
  const _hoisted_290 = { class: "sl-config-group sl-config-group--tournaments mb-4" };
  const _hoisted_291 = { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-100 px-3 py-2 mb-3 d-flex align-items-center" };
  const _hoisted_292 = { class: "anwp-font-semibold anwp-text-gray-800" };
  const _hoisted_293 = { class: "ml-2 anwp-text-sm anwp-text-gray-600" };
  const _hoisted_294 = {
    id: "anwp-sl-tournament-type-metabox",
    class: "anwp-border anwp-border-gray-500 mb-4"
  };
  const _hoisted_295 = { class: "anwp-bg-blue-50 px-4 py-2 anwp-border-bottom anwp-border-gray-300" };
  const _hoisted_296 = { class: "anwp-text-sm anwp-text-gray-700" };
  const _hoisted_297 = { class: "mt-1 d-flex flex-wrap anwp-gap-1" };
  const _hoisted_298 = { class: "p-4 bg-white" };
  const _hoisted_299 = {
    key: 0,
    class: "table-responsive"
  };
  const _hoisted_300 = { class: "table table-sm anwp-border-collapse anwp-overflow-scroll anwp-leading-1 w-auto text-nowrap" };
  const _hoisted_301 = { class: "p-2 anwp-w-10" };
  const _hoisted_302 = ["onUpdate:modelValue"];
  const _hoisted_303 = { class: "p-2 anwp-w-10 align-middle" };
  const _hoisted_304 = { class: "anwp-text-sm pl-1 anwp-w-100 anwp-text-gray-600 anwp-bg-gray-100 px-3" };
  const _hoisted_305 = { class: "p-2 anwp-w-10 anwp-text-center align-top" };
  const _hoisted_306 = ["onClick"];
  const _hoisted_307 = { class: "p-3 anwp-bg-gray-200" };
  const _hoisted_308 = { class: "table-responsive" };
  const _hoisted_309 = { class: "table table-sm anwp-border-collapse w-auto anwp-overflow-scroll anwp-leading-1 anwp-border anwp-border-gray-400" };
  const _hoisted_310 = { class: "px-3 align-middle" };
  const _hoisted_311 = { class: "px-3 align-middle" };
  const _hoisted_312 = { class: "px-3 py-2 align-middle" };
  const _hoisted_313 = ["onClick"];
  const _hoisted_314 = { class: "anwp-vfm-admin-modal__title" };
  const _hoisted_315 = { class: "my-0" };
  const _hoisted_316 = { class: "anwp-vfm-admin-modal__content my-3" };
  const _hoisted_317 = { class: "mb-1" };
  const _hoisted_318 = {
    key: 0,
    class: "anwp-text-xs anwp-text-red-600 d-block"
  };
  const _hoisted_319 = ["value"];
  const _hoisted_320 = { class: "anwp-vfm-admin-modal__actions" };
  const _hoisted_321 = { class: "d-flex flex-row-reverse" };
  const _hoisted_322 = { class: "anwp-vfm-admin-modal__actions" };
  const _hoisted_323 = { class: "d-flex flex-row-reverse" };
  const _hoisted_324 = { class: "anwp-vfm-admin-modal__actions" };
  const _hoisted_325 = { class: "d-flex flex-row-reverse" };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_app_block_header = vue.resolveComponent("app-block-header");
    const _component_v_select = vue.resolveComponent("v-select");
    const _component_draggable = vue.resolveComponent("draggable");
    const _component_toggle = vue.resolveComponent("toggle");
    const _component_vue_final_modal = vue.resolveComponent("vue-final-modal");
    return vue.openBlock(), vue.createElementBlock("div", _hoisted_1, [
      vue.createElementVNode("div", _hoisted_2, [
        vue.createElementVNode("div", _hoisted_3, [
          _cache[81] || (_cache[81] = vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s18 mr-2 anwp-fill-current anwp-text-gray-700" }, [
            vue.createElementVNode("use", { "xlink:href": "#icon-gear" })
          ], -1)),
          vue.createElementVNode("span", _hoisted_4, vue.toDisplayString($data.sectionGroups["getting-started"].title), 1),
          vue.createElementVNode("span", _hoisted_5, "- " + vue.toDisplayString($data.sectionGroups["getting-started"].description), 1)
        ]),
        vue.createElementVNode("div", _hoisted_6, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-gear" }, {
            default: vue.withCtx(() => [..._cache[82] || (_cache[82] = [
              vue.createTextVNode(" General Info ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_7, [
            vue.createElementVNode("div", _hoisted_8, [
              _cache[83] || (_cache[83] = vue.createElementVNode("label", {
                class: "mb-1 anwp-text-gray-800 d-flex",
                for: "anwp-sl-input-sport"
              }, " Select your sport ", -1)),
              vue.createVNode(_component_v_select, {
                id: "anwp-sl-input-sport",
                modelValue: $data.sportConfig.sport,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.sportConfig.sport = $event),
                class: "anwp-w-min-300",
                label: "title",
                options: $data.appOptions.sports_available,
                clearable: true,
                filterable: true,
                searchable: true,
                reduce: (o) => o.slug
              }, null, 8, ["modelValue", "options", "reduce"])
            ]),
            $data.sportConfig.sport && "other" !== $data.sportConfig.sport ? (vue.openBlock(), vue.createElementBlock("button", {
              key: 0,
              class: "button anwp-border anwp-border-orange-700 anwp-text-orange-700 anwp-bg-orange-100 ml-auto",
              onClick: _cache[1] || (_cache[1] = vue.withModifiers(($event) => $options.maybeInsertRecommendedData("_full_", $data.sportConfig.sport), ["prevent"]))
            }, [
              _cache[84] || (_cache[84] = vue.createTextVNode(" Load ", -1)),
              vue.createElementVNode("b", null, '"' + vue.toDisplayString($data.appOptions.sports_available.find((s) => s.slug === $data.sportConfig.sport).title) + '"', 1),
              _cache[85] || (_cache[85] = vue.createTextVNode(" Recommended Configuration ", -1))
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_9, [
            vue.createElementVNode("div", _hoisted_10, vue.toDisplayString($data.sectionDescriptions.general.description), 1),
            vue.createElementVNode("div", _hoisted_11, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.general.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-gray-100 anwp-text-gray-700 anwp-border anwp-border-gray-400 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ])
        ])
      ]),
      vue.createElementVNode("div", _hoisted_12, [
        vue.createElementVNode("div", _hoisted_13, [
          _cache[86] || (_cache[86] = vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s18 mr-2 anwp-fill-current anwp-text-gray-700" }, [
            vue.createElementVNode("use", { "xlink:href": "#icon-jersey" })
          ], -1)),
          vue.createElementVNode("span", _hoisted_14, vue.toDisplayString($data.sectionGroups["players"].title), 1),
          vue.createElementVNode("span", _hoisted_15, "- " + vue.toDisplayString($data.sectionGroups["players"].description), 1)
        ]),
        vue.createElementVNode("div", _hoisted_16, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-organization" }, {
            default: vue.withCtx(() => [..._cache[87] || (_cache[87] = [
              vue.createTextVNode(" Player Position ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_17, [
            vue.createElementVNode("div", _hoisted_18, vue.toDisplayString($data.sectionDescriptions.position.description), 1),
            vue.createElementVNode("div", _hoisted_19, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.position.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_20, [
            vue.createElementVNode("div", {
              class: vue.normalizeClass({ "mb-3": $data.sportConfig.position.length })
            }, [
              vue.createElementVNode("button", {
                class: "button button-secondary",
                onClick: _cache[2] || (_cache[2] = vue.withModifiers(($event) => $options.openInsertModal("position"), ["prevent"]))
              }, " Add Position ")
            ], 2),
            $data.sportConfig.position.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_21, [
              vue.createElementVNode("table", _hoisted_22, [
                _cache[90] || (_cache[90] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }),
                    vue.createElementVNode("td", { class: "px-3" }, " Position "),
                    vue.createElementVNode("td", { class: "px-3" }, " Abbreviation "),
                    vue.createElementVNode("td", { class: "px-3" }, " ID "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createVNode(_component_draggable, {
                  modelValue: $data.sportConfig.position,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $data.sportConfig.position = $event),
                  handle: ".anwp-drag-handler",
                  tag: "tbody",
                  "item-key": "id",
                  "force-fallback": true
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sportConfig.position, (position, index) => {
                      return vue.openBlock(), vue.createElementBlock("tr", {
                        key: position.id,
                        class: "anwp-border anwp-border-gray-400"
                      }, [
                        _cache[89] || (_cache[89] = vue.createElementVNode("td", { class: "anwp-drag-handler anwp-w-30 anwp-text-center pt-1 px-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mr-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.createElementVNode("td", _hoisted_23, [
                          vue.withDirectives(vue.createElementVNode("input", {
                            "onUpdate:modelValue": ($event) => position.name = $event,
                            class: "my-1 anwp-border-gray-300 anwp-w-200",
                            type: "text"
                          }, null, 8, _hoisted_24), [
                            [vue.vModelText, position.name]
                          ])
                        ]),
                        vue.createElementVNode("td", _hoisted_25, [
                          vue.withDirectives(vue.createElementVNode("input", {
                            "onUpdate:modelValue": ($event) => position.abbr = $event,
                            class: "my-1 anwp-border-gray-300 anwp-w-80",
                            type: "text"
                          }, null, 8, _hoisted_26), [
                            [vue.vModelText, position.abbr]
                          ])
                        ]),
                        vue.createElementVNode("td", _hoisted_27, [
                          vue.createElementVNode("span", _hoisted_28, vue.toDisplayString(position.id), 1)
                        ]),
                        vue.createElementVNode("td", _hoisted_29, [
                          vue.createElementVNode("button", {
                            type: "button",
                            class: "anwp-cursor-pointer d-flex align-items-center justify-content-center my-1 button anwp-border-red-600 anwp-hide-sortable-drag",
                            onClick: vue.withModifiers(($event) => $options.modalOpenDeleteConfirm("position", index), ["prevent"])
                          }, [..._cache[88] || (_cache[88] = [
                            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-red-600" }, [
                              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                            ], -1)
                          ])], 8, _hoisted_30)
                        ])
                      ]);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ])
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_31, [
            _cache[92] || (_cache[92] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_32, [
              vue.createElementVNode("table", _hoisted_33, [
                _cache[91] || (_cache[91] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-3" }, " Position Name, Position Abbreviation "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: sport_slug }, [
                      sportData.position && sportData.position.length ? (vue.openBlock(), vue.createElementBlock("tr", {
                        key: 0,
                        class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                      }, [
                        vue.createElementVNode("td", _hoisted_34, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                        vue.createElementVNode("td", _hoisted_35, [
                          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(sportData.position, (recommendData) => {
                            return vue.openBlock(), vue.createElementBlock("span", {
                              key: recommendData.id,
                              class: "mr-2"
                            }, vue.toDisplayString(recommendData.name) + vue.toDisplayString(recommendData.abbr ? `/${recommendData.abbr}` : "") + ";", 1);
                          }), 128))
                        ]),
                        vue.createElementVNode("td", _hoisted_36, [
                          vue.createElementVNode("button", {
                            class: "button button-secondary anwp-sl-button-sm",
                            onClick: vue.withModifiers(($event) => $options.maybeInsertRecommendedData("position", sport_slug), ["prevent"])
                          }, " Insert Data ", 8, _hoisted_37)
                        ])
                      ], 2)) : vue.createCommentVNode("", true)
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_38, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-organization" }, {
            default: vue.withCtx(() => [..._cache[93] || (_cache[93] = [
              vue.createTextVNode(" Player Roster Status ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_39, [
            vue.createElementVNode("div", _hoisted_40, vue.toDisplayString($data.sectionDescriptions.roster_status.description), 1),
            vue.createElementVNode("div", _hoisted_41, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.roster_status.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_42, [
            vue.createElementVNode("div", {
              class: vue.normalizeClass({ "mb-3": $data.sportConfig.roster_status.length })
            }, [
              vue.createElementVNode("button", {
                class: "button button-secondary",
                onClick: _cache[4] || (_cache[4] = vue.withModifiers(($event) => $options.openInsertModal("roster_status"), ["prevent"]))
              }, " Add Roster Status ")
            ], 2),
            $data.sportConfig.roster_status.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_43, [
              vue.createElementVNode("table", _hoisted_44, [
                _cache[96] || (_cache[96] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }),
                    vue.createElementVNode("td", { class: "px-3" }, " Status "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createVNode(_component_draggable, {
                  modelValue: $data.sportConfig.roster_status,
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $data.sportConfig.roster_status = $event),
                  "item-key": ((status) => status),
                  handle: ".anwp-drag-handler",
                  tag: "tbody",
                  "force-fallback": true
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sportConfig.roster_status, (element, index) => {
                      return vue.openBlock(), vue.createElementBlock("tr", {
                        key: index,
                        class: "anwp-border anwp-border-gray-400"
                      }, [
                        _cache[95] || (_cache[95] = vue.createElementVNode("td", { class: "anwp-drag-handler anwp-w-30 anwp-text-center pt-1 px-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mr-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.createElementVNode("td", _hoisted_45, [
                          vue.withDirectives(vue.createElementVNode("input", {
                            "onUpdate:modelValue": ($event) => $data.sportConfig.roster_status[index] = $event,
                            class: "my-1 anwp-border-gray-300 anwp-w-200",
                            type: "text"
                          }, null, 8, _hoisted_46), [
                            [vue.vModelText, $data.sportConfig.roster_status[index]]
                          ])
                        ]),
                        vue.createElementVNode("td", _hoisted_47, [
                          vue.createElementVNode("button", {
                            type: "button",
                            class: "anwp-cursor-pointer d-flex align-items-center justify-content-center my-1 button anwp-border-red-600 anwp-hide-sortable-drag",
                            onClick: vue.withModifiers(($event) => $options.modalOpenDeleteConfirm("roster_status", index), ["prevent"])
                          }, [..._cache[94] || (_cache[94] = [
                            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-red-600" }, [
                              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                            ], -1)
                          ])], 8, _hoisted_48)
                        ])
                      ]);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "item-key"])
              ])
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_49, [
            _cache[98] || (_cache[98] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_50, [
              vue.createElementVNode("table", _hoisted_51, [
                _cache[97] || (_cache[97] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-3" }, " Status "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: sport_slug }, [
                      sportData.roster_status && sportData.roster_status.length ? (vue.openBlock(), vue.createElementBlock("tr", {
                        key: 0,
                        class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                      }, [
                        vue.createElementVNode("td", _hoisted_52, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                        vue.createElementVNode("td", _hoisted_53, [
                          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(sportData.roster_status, (recommendData) => {
                            return vue.openBlock(), vue.createElementBlock("span", {
                              key: recommendData,
                              class: "mr-2"
                            }, vue.toDisplayString(recommendData) + ";", 1);
                          }), 128))
                        ]),
                        vue.createElementVNode("td", _hoisted_54, [
                          vue.createElementVNode("button", {
                            class: "button button-secondary anwp-sl-button-sm",
                            onClick: vue.withModifiers(($event) => $options.maybeInsertRecommendedData("roster_status", sport_slug), ["prevent"])
                          }, " Insert Data ", 8, _hoisted_55)
                        ])
                      ], 2)) : vue.createCommentVNode("", true)
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_56, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-organization" }, {
            default: vue.withCtx(() => [..._cache[99] || (_cache[99] = [
              vue.createTextVNode(" Player Roster Groups ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_57, [
            vue.createElementVNode("div", _hoisted_58, vue.toDisplayString($data.sectionDescriptions.roster_groups.description), 1),
            vue.createElementVNode("div", _hoisted_59, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.roster_groups.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_60, [
            vue.createElementVNode("div", {
              class: vue.normalizeClass({ "mb-3": $data.sportConfig.roster_groups.length })
            }, [
              vue.createElementVNode("button", {
                class: "button button-secondary",
                onClick: _cache[6] || (_cache[6] = vue.withModifiers(($event) => $options.openInsertModal("roster_groups"), ["prevent"]))
              }, " Add Roster Group ")
            ], 2),
            $data.sportConfig.roster_groups.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_61, [
              vue.createElementVNode("table", _hoisted_62, [
                _cache[102] || (_cache[102] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }),
                    vue.createElementVNode("td", { class: "px-3" }, " Group "),
                    vue.createElementVNode("td", { class: "px-3" }, " ID "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createVNode(_component_draggable, {
                  modelValue: $data.sportConfig.roster_groups,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $data.sportConfig.roster_groups = $event),
                  "item-key": "id",
                  handle: ".anwp-drag-handler",
                  tag: "tbody",
                  "force-fallback": true
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sportConfig.roster_groups, (group, index) => {
                      return vue.openBlock(), vue.createElementBlock("tr", {
                        key: group.id,
                        class: "anwp-border anwp-border-gray-400"
                      }, [
                        _cache[101] || (_cache[101] = vue.createElementVNode("td", { class: "anwp-drag-handler anwp-w-30 anwp-text-center pt-1 px-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mr-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.createElementVNode("td", _hoisted_63, [
                          vue.withDirectives(vue.createElementVNode("input", {
                            "onUpdate:modelValue": ($event) => group.name = $event,
                            class: "my-1 anwp-border-gray-300 anwp-w-200",
                            type: "text"
                          }, null, 8, _hoisted_64), [
                            [vue.vModelText, group.name]
                          ])
                        ]),
                        vue.createElementVNode("td", _hoisted_65, [
                          vue.createElementVNode("span", _hoisted_66, vue.toDisplayString(group.id), 1)
                        ]),
                        vue.createElementVNode("td", _hoisted_67, [
                          vue.createElementVNode("button", {
                            type: "button",
                            class: "anwp-cursor-pointer d-flex align-items-center justify-content-center my-1 button anwp-border-red-600 anwp-hide-sortable-drag",
                            onClick: vue.withModifiers(($event) => $options.modalOpenDeleteConfirm("roster_groups", index), ["prevent"])
                          }, [..._cache[100] || (_cache[100] = [
                            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-red-600" }, [
                              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                            ], -1)
                          ])], 8, _hoisted_68)
                        ])
                      ]);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ])
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_69, [
            _cache[104] || (_cache[104] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_70, [
              vue.createElementVNode("table", _hoisted_71, [
                _cache[103] || (_cache[103] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-3" }, " Group Name "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: sport_slug }, [
                      sportData.roster_groups && sportData.roster_groups.length ? (vue.openBlock(), vue.createElementBlock("tr", {
                        key: 0,
                        class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                      }, [
                        vue.createElementVNode("td", _hoisted_72, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                        vue.createElementVNode("td", _hoisted_73, [
                          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(sportData.roster_groups, (recommendData) => {
                            return vue.openBlock(), vue.createElementBlock("span", {
                              key: recommendData.id,
                              class: "mr-2"
                            }, vue.toDisplayString(recommendData.name) + ";", 1);
                          }), 128))
                        ]),
                        vue.createElementVNode("td", _hoisted_74, [
                          vue.createElementVNode("button", {
                            class: "button button-secondary anwp-sl-button-sm",
                            onClick: vue.withModifiers(($event) => $options.maybeInsertRecommendedData("roster_groups", sport_slug), ["prevent"])
                          }, " Insert Data ", 8, _hoisted_75)
                        ])
                      ], 2)) : vue.createCommentVNode("", true)
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_76, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-organization" }, {
            default: vue.withCtx(() => [..._cache[105] || (_cache[105] = [
              vue.createTextVNode(" Player Game Groups ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_77, [
            vue.createElementVNode("div", _hoisted_78, vue.toDisplayString($data.sectionDescriptions.game_player_groups.description), 1),
            vue.createElementVNode("div", _hoisted_79, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.game_player_groups.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_80, [
            vue.createElementVNode("div", {
              class: vue.normalizeClass({ "mb-3": $data.sportConfig.game_player_groups.length })
            }, [
              vue.createElementVNode("button", {
                class: "button button-secondary",
                onClick: _cache[8] || (_cache[8] = vue.withModifiers(($event) => $options.openInsertModal("game_player_groups"), ["prevent"]))
              }, " Add Game Group ")
            ], 2),
            $data.sportConfig.game_player_groups.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_81, [
              vue.createElementVNode("table", _hoisted_82, [
                _cache[108] || (_cache[108] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }),
                    vue.createElementVNode("td", { class: "px-3" }, " Group "),
                    vue.createElementVNode("td", { class: "px-3" }, " ID "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createVNode(_component_draggable, {
                  modelValue: $data.sportConfig.game_player_groups,
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $data.sportConfig.game_player_groups = $event),
                  "item-key": "id",
                  handle: ".anwp-drag-handler",
                  tag: "tbody",
                  "force-fallback": true
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sportConfig.game_player_groups, (group, index) => {
                      return vue.openBlock(), vue.createElementBlock("tr", {
                        key: group.id,
                        class: "anwp-border anwp-border-gray-400"
                      }, [
                        _cache[107] || (_cache[107] = vue.createElementVNode("td", { class: "anwp-drag-handler anwp-w-30 anwp-text-center pt-1 px-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mr-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.createElementVNode("td", _hoisted_83, [
                          vue.withDirectives(vue.createElementVNode("input", {
                            "onUpdate:modelValue": ($event) => group.name = $event,
                            class: "my-1 anwp-border-gray-300 anwp-w-200",
                            type: "text"
                          }, null, 8, _hoisted_84), [
                            [vue.vModelText, group.name]
                          ])
                        ]),
                        vue.createElementVNode("td", _hoisted_85, [
                          vue.createElementVNode("span", _hoisted_86, vue.toDisplayString(group.id), 1)
                        ]),
                        vue.createElementVNode("td", _hoisted_87, [
                          vue.createElementVNode("button", {
                            type: "button",
                            class: "anwp-cursor-pointer d-flex align-items-center justify-content-center my-1 button anwp-border-red-600 anwp-hide-sortable-drag",
                            onClick: vue.withModifiers(($event) => $options.modalOpenDeleteConfirm("game_player_groups", index), ["prevent"])
                          }, [..._cache[106] || (_cache[106] = [
                            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-red-600" }, [
                              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                            ], -1)
                          ])], 8, _hoisted_88)
                        ])
                      ]);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ])
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_89, [
            _cache[110] || (_cache[110] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_90, [
              vue.createElementVNode("table", _hoisted_91, [
                _cache[109] || (_cache[109] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-3" }, " Group Name "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: sport_slug }, [
                      sportData.game_player_groups && sportData.game_player_groups.length ? (vue.openBlock(), vue.createElementBlock("tr", {
                        key: 0,
                        class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                      }, [
                        vue.createElementVNode("td", _hoisted_92, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                        vue.createElementVNode("td", _hoisted_93, [
                          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(sportData.game_player_groups, (recommendData) => {
                            return vue.openBlock(), vue.createElementBlock("span", {
                              key: recommendData.id,
                              class: "mr-2"
                            }, vue.toDisplayString(recommendData.name) + ";", 1);
                          }), 128))
                        ]),
                        vue.createElementVNode("td", _hoisted_94, [
                          vue.createElementVNode("button", {
                            class: "button button-secondary anwp-sl-button-sm",
                            onClick: vue.withModifiers(($event) => $options.maybeInsertRecommendedData("game_player_groups", sport_slug), ["prevent"])
                          }, " Insert Data ", 8, _hoisted_95)
                        ])
                      ], 2)) : vue.createCommentVNode("", true)
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ])
        ])
      ]),
      vue.createElementVNode("div", _hoisted_96, [
        vue.createElementVNode("div", _hoisted_97, [
          _cache[111] || (_cache[111] = vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s18 mr-2 anwp-fill-current anwp-text-gray-700" }, [
            vue.createElementVNode("use", { "xlink:href": "#icon-organization" })
          ], -1)),
          vue.createElementVNode("span", _hoisted_98, vue.toDisplayString($data.sectionGroups["staff-officials"].title), 1),
          vue.createElementVNode("span", _hoisted_99, "- " + vue.toDisplayString($data.sectionGroups["staff-officials"].description), 1)
        ]),
        vue.createElementVNode("div", _hoisted_100, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-organization" }, {
            default: vue.withCtx(() => [..._cache[112] || (_cache[112] = [
              vue.createTextVNode(" Staff Roster Groups ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_101, [
            vue.createElementVNode("div", _hoisted_102, vue.toDisplayString($data.sectionDescriptions.staff_roster_groups.description), 1),
            vue.createElementVNode("div", _hoisted_103, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.staff_roster_groups.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_104, [
            vue.createElementVNode("div", {
              class: vue.normalizeClass({ "mb-3": $data.sportConfig.staff_roster_groups.length })
            }, [
              vue.createElementVNode("button", {
                class: "button button-secondary",
                onClick: _cache[10] || (_cache[10] = vue.withModifiers(($event) => $options.openInsertModal("staff_roster_groups"), ["prevent"]))
              }, " Add Roster Group ")
            ], 2),
            $data.sportConfig.staff_roster_groups.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_105, [
              vue.createElementVNode("table", _hoisted_106, [
                _cache[115] || (_cache[115] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }),
                    vue.createElementVNode("td", { class: "px-3" }, " Group "),
                    vue.createElementVNode("td", { class: "px-3" }, " ID "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createVNode(_component_draggable, {
                  modelValue: $data.sportConfig.staff_roster_groups,
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => $data.sportConfig.staff_roster_groups = $event),
                  "item-key": "id",
                  handle: ".anwp-drag-handler",
                  tag: "tbody",
                  "force-fallback": true
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sportConfig.staff_roster_groups, (group, index) => {
                      return vue.openBlock(), vue.createElementBlock("tr", {
                        key: group.id,
                        class: "anwp-border anwp-border-gray-400"
                      }, [
                        _cache[114] || (_cache[114] = vue.createElementVNode("td", { class: "anwp-drag-handler anwp-w-30 anwp-text-center pt-1 px-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mr-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.createElementVNode("td", _hoisted_107, [
                          vue.withDirectives(vue.createElementVNode("input", {
                            "onUpdate:modelValue": ($event) => group.name = $event,
                            class: "my-1 anwp-border-gray-300 anwp-w-200",
                            type: "text"
                          }, null, 8, _hoisted_108), [
                            [vue.vModelText, group.name]
                          ])
                        ]),
                        vue.createElementVNode("td", _hoisted_109, [
                          vue.createElementVNode("span", _hoisted_110, vue.toDisplayString(group.id), 1)
                        ]),
                        vue.createElementVNode("td", _hoisted_111, [
                          vue.createElementVNode("button", {
                            type: "button",
                            class: "anwp-cursor-pointer d-flex align-items-center justify-content-center my-1 button anwp-border-red-600 anwp-hide-sortable-drag",
                            onClick: vue.withModifiers(($event) => $options.modalOpenDeleteConfirm("staff_roster_groups", index), ["prevent"])
                          }, [..._cache[113] || (_cache[113] = [
                            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-red-600" }, [
                              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                            ], -1)
                          ])], 8, _hoisted_112)
                        ])
                      ]);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ])
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_113, [
            _cache[117] || (_cache[117] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_114, [
              vue.createElementVNode("table", _hoisted_115, [
                _cache[116] || (_cache[116] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-3" }, " Group Name "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: sport_slug }, [
                      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(sportData.staff_roster_groups, (recommendData, index) => {
                        return vue.openBlock(), vue.createElementBlock("tr", {
                          key: recommendData.id,
                          class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                        }, [
                          vue.createElementVNode("td", _hoisted_116, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                          vue.createElementVNode("td", _hoisted_117, vue.toDisplayString(recommendData.name), 1),
                          !index ? (vue.openBlock(), vue.createElementBlock("td", {
                            key: 0,
                            class: "p-3",
                            rowspan: sportData.staff_roster_groups.length
                          }, [
                            vue.createElementVNode("button", {
                              class: "button button-secondary anwp-sl-button-sm",
                              onClick: vue.withModifiers(($event) => $options.maybeInsertRecommendedData("staff_roster_groups", sport_slug), ["prevent"])
                            }, " Insert Data ", 8, _hoisted_119)
                          ], 8, _hoisted_118)) : vue.createCommentVNode("", true)
                        ], 2);
                      }), 128))
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_120, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-organization" }, {
            default: vue.withCtx(() => [..._cache[118] || (_cache[118] = [
              vue.createTextVNode(" Staff Game Groups ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_121, [
            vue.createElementVNode("div", _hoisted_122, vue.toDisplayString($data.sectionDescriptions.game_staff_groups.description), 1),
            vue.createElementVNode("div", _hoisted_123, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.game_staff_groups.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_124, [
            vue.createElementVNode("div", {
              class: vue.normalizeClass({ "mb-3": $data.sportConfig.game_staff_groups.length })
            }, [
              vue.createElementVNode("button", {
                class: "button button-secondary",
                onClick: _cache[12] || (_cache[12] = vue.withModifiers(($event) => $options.openInsertModal("game_staff_groups"), ["prevent"]))
              }, " Add Game Group ")
            ], 2),
            $data.sportConfig.game_staff_groups.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_125, [
              vue.createElementVNode("table", _hoisted_126, [
                _cache[121] || (_cache[121] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }),
                    vue.createElementVNode("td", { class: "px-3" }, " Group "),
                    vue.createElementVNode("td", { class: "px-3" }, " ID "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createVNode(_component_draggable, {
                  modelValue: $data.sportConfig.game_staff_groups,
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => $data.sportConfig.game_staff_groups = $event),
                  "item-key": "id",
                  handle: ".anwp-drag-handler",
                  tag: "tbody",
                  "force-fallback": true
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sportConfig.game_staff_groups, (group, index) => {
                      return vue.openBlock(), vue.createElementBlock("tr", {
                        key: group.id,
                        class: "anwp-border anwp-border-gray-400"
                      }, [
                        _cache[120] || (_cache[120] = vue.createElementVNode("td", { class: "anwp-drag-handler anwp-w-30 anwp-text-center pt-1 px-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mr-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.createElementVNode("td", _hoisted_127, [
                          vue.withDirectives(vue.createElementVNode("input", {
                            "onUpdate:modelValue": ($event) => group.name = $event,
                            class: "my-1 anwp-border-gray-300 anwp-w-200",
                            type: "text"
                          }, null, 8, _hoisted_128), [
                            [vue.vModelText, group.name]
                          ])
                        ]),
                        vue.createElementVNode("td", _hoisted_129, [
                          vue.createElementVNode("span", _hoisted_130, vue.toDisplayString(group.id), 1)
                        ]),
                        vue.createElementVNode("td", _hoisted_131, [
                          vue.createElementVNode("button", {
                            type: "button",
                            class: "anwp-cursor-pointer d-flex align-items-center justify-content-center my-1 button anwp-border-red-600 anwp-hide-sortable-drag",
                            onClick: vue.withModifiers(($event) => $options.modalOpenDeleteConfirm("game_staff_groups", index), ["prevent"])
                          }, [..._cache[119] || (_cache[119] = [
                            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-red-600" }, [
                              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                            ], -1)
                          ])], 8, _hoisted_132)
                        ])
                      ]);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ])
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_133, [
            _cache[123] || (_cache[123] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_134, [
              vue.createElementVNode("table", _hoisted_135, [
                _cache[122] || (_cache[122] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-3" }, " Group Name "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: sport_slug }, [
                      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(sportData.game_staff_groups, (recommendData, index) => {
                        return vue.openBlock(), vue.createElementBlock("tr", {
                          key: recommendData.id,
                          class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                        }, [
                          vue.createElementVNode("td", _hoisted_136, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                          vue.createElementVNode("td", _hoisted_137, vue.toDisplayString(recommendData.name), 1),
                          !index ? (vue.openBlock(), vue.createElementBlock("td", {
                            key: 0,
                            class: "p-3",
                            rowspan: sportData.game_staff_groups.length
                          }, [
                            vue.createElementVNode("button", {
                              class: "button button-secondary anwp-sl-button-sm",
                              onClick: vue.withModifiers(($event) => $options.maybeInsertRecommendedData("game_staff_groups", sport_slug), ["prevent"])
                            }, " Insert Data ", 8, _hoisted_139)
                          ], 8, _hoisted_138)) : vue.createCommentVNode("", true)
                        ], 2);
                      }), 128))
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_140, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-organization" }, {
            default: vue.withCtx(() => [..._cache[124] || (_cache[124] = [
              vue.createTextVNode(" Official Groups ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_141, [
            vue.createElementVNode("div", _hoisted_142, vue.toDisplayString($data.sectionDescriptions.official_groups.description), 1),
            vue.createElementVNode("div", _hoisted_143, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.official_groups.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_144, [
            vue.createElementVNode("div", {
              class: vue.normalizeClass({ "mb-3": $data.sportConfig.official_groups.length })
            }, [
              vue.createElementVNode("button", {
                class: "button button-secondary",
                onClick: _cache[14] || (_cache[14] = vue.withModifiers(($event) => $options.openInsertModal("official_groups"), ["prevent"]))
              }, " Add Official Group ")
            ], 2),
            $data.sportConfig.official_groups.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_145, [
              vue.createElementVNode("table", _hoisted_146, [
                _cache[127] || (_cache[127] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }),
                    vue.createElementVNode("td", { class: "px-3" }, " Group "),
                    vue.createElementVNode("td", { class: "px-3" }, " ID "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createVNode(_component_draggable, {
                  modelValue: $data.sportConfig.official_groups,
                  "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => $data.sportConfig.official_groups = $event),
                  "item-key": "id",
                  handle: ".anwp-drag-handler",
                  tag: "tbody",
                  "force-fallback": true
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sportConfig.official_groups, (group, index) => {
                      return vue.openBlock(), vue.createElementBlock("tr", {
                        key: group.id,
                        class: "anwp-border anwp-border-gray-400"
                      }, [
                        _cache[126] || (_cache[126] = vue.createElementVNode("td", { class: "anwp-drag-handler anwp-w-30 anwp-text-center pt-1 px-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mr-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.createElementVNode("td", _hoisted_147, [
                          vue.withDirectives(vue.createElementVNode("input", {
                            "onUpdate:modelValue": ($event) => group.name = $event,
                            class: "my-1 anwp-border-gray-300 anwp-w-200",
                            type: "text"
                          }, null, 8, _hoisted_148), [
                            [vue.vModelText, group.name]
                          ])
                        ]),
                        vue.createElementVNode("td", _hoisted_149, [
                          vue.createElementVNode("span", _hoisted_150, vue.toDisplayString(group.id), 1)
                        ]),
                        vue.createElementVNode("td", _hoisted_151, [
                          vue.createElementVNode("button", {
                            type: "button",
                            class: "anwp-cursor-pointer d-flex align-items-center justify-content-center my-1 button anwp-border-red-600 anwp-hide-sortable-drag",
                            onClick: vue.withModifiers(($event) => $options.modalOpenDeleteConfirm("official_groups", index), ["prevent"])
                          }, [..._cache[125] || (_cache[125] = [
                            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-red-600" }, [
                              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                            ], -1)
                          ])], 8, _hoisted_152)
                        ])
                      ]);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ])
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_153, [
            _cache[129] || (_cache[129] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_154, [
              vue.createElementVNode("table", _hoisted_155, [
                _cache[128] || (_cache[128] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-3" }, " Group Name "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: sport_slug }, [
                      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(sportData.official_groups, (recommendData, index) => {
                        return vue.openBlock(), vue.createElementBlock("tr", {
                          key: recommendData.id,
                          class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                        }, [
                          vue.createElementVNode("td", _hoisted_156, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                          vue.createElementVNode("td", _hoisted_157, vue.toDisplayString(recommendData.name), 1),
                          !index ? (vue.openBlock(), vue.createElementBlock("td", {
                            key: 0,
                            class: "p-3",
                            rowspan: sportData.official_groups.length
                          }, [
                            vue.createElementVNode("button", {
                              class: "button button-secondary anwp-sl-button-sm",
                              onClick: vue.withModifiers(($event) => $options.maybeInsertRecommendedData("official_groups", sport_slug), ["prevent"])
                            }, " Insert Data ", 8, _hoisted_159)
                          ], 8, _hoisted_158)) : vue.createCommentVNode("", true)
                        ], 2);
                      }), 128))
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ])
        ])
      ]),
      vue.createElementVNode("div", _hoisted_160, [
        vue.createElementVNode("div", _hoisted_161, [
          _cache[130] || (_cache[130] = vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s18 mr-2 anwp-fill-current anwp-text-gray-700" }, [
            vue.createElementVNode("use", { "xlink:href": "#icon-law" })
          ], -1)),
          vue.createElementVNode("span", _hoisted_162, vue.toDisplayString($data.sectionGroups["game-structure"].title), 1),
          vue.createElementVNode("span", _hoisted_163, "- " + vue.toDisplayString($data.sectionGroups["game-structure"].description), 1)
        ]),
        vue.createElementVNode("div", _hoisted_164, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-organization" }, {
            default: vue.withCtx(() => [..._cache[131] || (_cache[131] = [
              vue.createTextVNode(" Game Team Statistics ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_165, [
            vue.createElementVNode("div", _hoisted_166, vue.toDisplayString($data.sectionDescriptions.game_team_stats.description), 1),
            vue.createElementVNode("div", _hoisted_167, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.game_team_stats.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_168, [
            vue.createElementVNode("div", {
              class: vue.normalizeClass({ "mb-3": $data.sportConfig.game_team_stats.length })
            }, [
              vue.createElementVNode("button", {
                class: "button button-secondary",
                onClick: _cache[16] || (_cache[16] = vue.withModifiers(($event) => $options.openInsertModal("game_team_stats"), ["prevent"]))
              }, " Add Game Team Statistic ")
            ], 2),
            $data.sportConfig.game_team_stats.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_169, [
              vue.createElementVNode("table", _hoisted_170, [
                _cache[134] || (_cache[134] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }),
                    vue.createElementVNode("td", { class: "px-3" }, " Stat "),
                    vue.createElementVNode("td", { class: "px-3" }, " ID "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createVNode(_component_draggable, {
                  modelValue: $data.sportConfig.game_team_stats,
                  "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => $data.sportConfig.game_team_stats = $event),
                  "item-key": "id",
                  handle: ".anwp-drag-handler",
                  tag: "tbody",
                  "force-fallback": true
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sportConfig.game_team_stats, (group, index) => {
                      return vue.openBlock(), vue.createElementBlock("tr", {
                        key: group.id,
                        class: "anwp-border anwp-border-gray-400"
                      }, [
                        _cache[133] || (_cache[133] = vue.createElementVNode("td", { class: "anwp-drag-handler anwp-w-30 anwp-text-center pt-1 px-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mr-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.createElementVNode("td", _hoisted_171, [
                          vue.withDirectives(vue.createElementVNode("input", {
                            "onUpdate:modelValue": ($event) => group.name = $event,
                            class: "my-1 anwp-border-gray-300 anwp-w-200",
                            type: "text"
                          }, null, 8, _hoisted_172), [
                            [vue.vModelText, group.name]
                          ])
                        ]),
                        vue.createElementVNode("td", _hoisted_173, [
                          vue.createElementVNode("span", _hoisted_174, vue.toDisplayString(group.id), 1)
                        ]),
                        vue.createElementVNode("td", _hoisted_175, [
                          vue.createElementVNode("button", {
                            type: "button",
                            class: "anwp-cursor-pointer d-flex align-items-center justify-content-center my-1 button anwp-border-red-600 anwp-hide-sortable-drag",
                            onClick: vue.withModifiers(($event) => $options.modalOpenDeleteConfirm("game_team_stats", index), ["prevent"])
                          }, [..._cache[132] || (_cache[132] = [
                            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-red-600" }, [
                              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                            ], -1)
                          ])], 8, _hoisted_176)
                        ])
                      ]);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ])
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_177, [
            _cache[136] || (_cache[136] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_178, [
              vue.createElementVNode("table", _hoisted_179, [
                _cache[135] || (_cache[135] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-3" }, " Stat Name "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: sport_slug }, [
                      sportData.game_team_stats && sportData.game_team_stats.length ? (vue.openBlock(), vue.createElementBlock("tr", {
                        key: 0,
                        class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                      }, [
                        vue.createElementVNode("td", _hoisted_180, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                        vue.createElementVNode("td", _hoisted_181, [
                          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(sportData.game_team_stats, (recommendData) => {
                            return vue.openBlock(), vue.createElementBlock("span", {
                              key: recommendData.name,
                              class: "mr-2"
                            }, vue.toDisplayString(recommendData.name) + ";", 1);
                          }), 128))
                        ]),
                        vue.createElementVNode("td", _hoisted_182, [
                          vue.createElementVNode("button", {
                            class: "button button-secondary anwp-sl-button-sm",
                            onClick: vue.withModifiers(($event) => $options.maybeInsertRecommendedData("game_team_stats", sport_slug), ["prevent"])
                          }, " Insert Data ", 8, _hoisted_183)
                        ])
                      ], 2)) : vue.createCommentVNode("", true)
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_184, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-law" }, {
            default: vue.withCtx(() => [..._cache[137] || (_cache[137] = [
              vue.createTextVNode(" Standing Points ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_185, [
            vue.createElementVNode("div", _hoisted_186, vue.toDisplayString($data.sectionDescriptions.points_awarded.description), 1),
            vue.createElementVNode("div", _hoisted_187, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.points_awarded.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_188, [
            vue.createElementVNode("div", _hoisted_189, [
              _cache[138] || (_cache[138] = vue.createElementVNode("b", null, "Standing Points", -1)),
              vue.createVNode(_component_toggle, {
                modelValue: $data.sportConfig.standing_points_hide,
                "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => $data.sportConfig.standing_points_hide = $event),
                "false-value": "hide",
                "true-value": "",
                "on-label": "Show",
                "off-label": "Hide",
                class: "anwp-toggle-w-60 sl-toggle-green-blue ml-2"
              }, null, 8, ["modelValue"])
            ]),
            vue.withDirectives(vue.createElementVNode("div", _hoisted_190, [
              vue.createElementVNode("table", _hoisted_191, [
                _cache[139] || (_cache[139] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Full-time win "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Overtime win "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Penalty shootout win "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Draw "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Penalty shootout loss "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Overtime loss "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Full-time loss ")
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  vue.createElementVNode("tr", _hoisted_192, [
                    vue.createElementVNode("td", _hoisted_193, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => $data.sportConfig.points_ft_win = $event),
                        class: "anwp-border-gray-300 anwp-w-50 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.points_ft_win]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_194, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => $data.sportConfig.points_ov_win = $event),
                        class: "anwp-border-gray-300 anwp-w-50 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.points_ov_win]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_195, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => $data.sportConfig.points_pen_win = $event),
                        class: "anwp-border-gray-300 anwp-w-50 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.points_pen_win]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_196, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => $data.sportConfig.points_draw = $event),
                        class: "anwp-border-gray-300 anwp-w-50 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.points_draw]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_197, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => $data.sportConfig.points_pen_loss = $event),
                        class: "anwp-border-gray-300 anwp-w-50 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.points_pen_loss]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_198, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => $data.sportConfig.points_ov_loss = $event),
                        class: "anwp-border-gray-300 anwp-w-50 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.points_ov_loss]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_199, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => $data.sportConfig.points_ft_loss = $event),
                        class: "anwp-border-gray-300 anwp-w-50 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.points_ft_loss]
                      ])
                    ])
                  ])
                ])
              ])
            ], 512), [
              [vue.vShow, !$data.sportConfig.standing_points_hide]
            ]),
            _cache[141] || (_cache[141] = vue.createElementVNode("p", {
              class: "mb-3 mt-4 font-italic",
              style: { "max-width": "600px" }
            }, "In certain sports, bonus points may be awarded to teams based on specific achievements during a game. These bonus points are added to the regular win-loss points.", -1)),
            vue.createElementVNode("div", _hoisted_200, [
              _cache[140] || (_cache[140] = vue.createElementVNode("b", null, "Bonus Points", -1)),
              vue.createVNode(_component_toggle, {
                modelValue: $data.sportConfig.bonus_points_hide,
                "onUpdate:modelValue": _cache[26] || (_cache[26] = ($event) => $data.sportConfig.bonus_points_hide = $event),
                "false-value": "hide",
                "true-value": "",
                "on-label": "Show",
                "off-label": "Hide",
                class: "anwp-toggle-w-60 sl-toggle-green-blue ml-2"
              }, null, 8, ["modelValue"])
            ])
          ]),
          vue.createElementVNode("div", _hoisted_201, [
            _cache[143] || (_cache[143] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_202, [
              vue.createElementVNode("table", _hoisted_203, [
                _cache[142] || (_cache[142] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3 align-middle" }, " Sport "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Full-time win "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Overtime win "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Penalty shootout win "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Draw "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Penalty shootout loss "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Overtime loss "),
                    vue.createElementVNode("td", { class: "anwp-sl-td-vertical" }, " Full-time loss "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock("tr", {
                      key: sport_slug,
                      class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                    }, [
                      vue.createElementVNode("td", _hoisted_204, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                      vue.createElementVNode("td", _hoisted_205, vue.toDisplayString(sportData.points_ft_win ? sportData.points_ft_win : ""), 1),
                      vue.createElementVNode("td", _hoisted_206, vue.toDisplayString(sportData.points_ov_win ? sportData.points_ov_win : ""), 1),
                      vue.createElementVNode("td", _hoisted_207, vue.toDisplayString(sportData.points_pen_win ? sportData.points_pen_win : ""), 1),
                      vue.createElementVNode("td", _hoisted_208, vue.toDisplayString(sportData.points_draw ? sportData.points_draw : ""), 1),
                      vue.createElementVNode("td", _hoisted_209, vue.toDisplayString(sportData.points_pen_loss ? sportData.points_pen_loss : ""), 1),
                      vue.createElementVNode("td", _hoisted_210, vue.toDisplayString(sportData.points_ov_loss ? sportData.points_ov_loss : ""), 1),
                      vue.createElementVNode("td", _hoisted_211, vue.toDisplayString(sportData.points_ft_loss ? sportData.points_ft_loss : ""), 1),
                      vue.createElementVNode("td", _hoisted_212, [
                        vue.createElementVNode("button", {
                          class: "button button-secondary anwp-sl-button-sm",
                          onClick: vue.withModifiers(($event) => $options.insertRecommendedSimpleData("points", sport_slug), ["prevent"])
                        }, " Insert Data ", 8, _hoisted_213)
                      ])
                    ], 2);
                  }), 128))
                ])
              ])
            ])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_214, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-law" }, {
            default: vue.withCtx(() => [..._cache[144] || (_cache[144] = [
              vue.createTextVNode(" Game Structure ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_215, [
            vue.createElementVNode("div", _hoisted_216, vue.toDisplayString($data.sectionDescriptions.num_of_periods.description), 1),
            vue.createElementVNode("div", _hoisted_217, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.num_of_periods.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_218, [
            vue.createElementVNode("div", _hoisted_219, [
              vue.createElementVNode("table", _hoisted_220, [
                _cache[145] || (_cache[145] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Number of Periods ")
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  vue.createElementVNode("tr", _hoisted_221, [
                    vue.createElementVNode("td", _hoisted_222, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[27] || (_cache[27] = ($event) => $data.sportConfig.num_of_periods = $event),
                        class: "anwp-border-gray-300 anwp-w-120 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.num_of_periods]
                      ])
                    ])
                  ])
                ])
              ])
            ]),
            _cache[148] || (_cache[148] = vue.createElementVNode("p", {
              class: "mb-2 mt-4 font-italic",
              style: { "max-width": "600px" }
            }, "Overtime, also known as extra time, is a period of extended play added to a team sport when the regular playing time ends with a tie or draw. Its purpose is determining a winner when a game or match cannot be settled within the allotted time.", -1)),
            vue.createElementVNode("div", _hoisted_223, [
              _cache[146] || (_cache[146] = vue.createElementVNode("b", null, "Overtime", -1)),
              vue.createVNode(_component_toggle, {
                modelValue: $data.sportConfig.overtimes_hide,
                "onUpdate:modelValue": _cache[28] || (_cache[28] = ($event) => $data.sportConfig.overtimes_hide = $event),
                "false-value": "hide",
                "true-value": "",
                "on-label": "Show",
                "off-label": "Hide",
                class: "anwp-toggle-w-60 sl-toggle-green-blue ml-2"
              }, null, 8, ["modelValue"])
            ]),
            _cache[149] || (_cache[149] = vue.createElementVNode("p", { class: "mb-2 mt-5 font-italic" }, "A penalty shootout is a method used in team sports to determine a winner when a game ends in a tie or draw.", -1)),
            vue.createElementVNode("div", _hoisted_224, [
              _cache[147] || (_cache[147] = vue.createElementVNode("b", null, "Penalty shootout", -1)),
              vue.createVNode(_component_toggle, {
                modelValue: $data.sportConfig.penalty_hide,
                "onUpdate:modelValue": _cache[29] || (_cache[29] = ($event) => $data.sportConfig.penalty_hide = $event),
                "false-value": "hide",
                "true-value": "",
                "on-label": "Show",
                "off-label": "Hide",
                class: "anwp-toggle-w-60 sl-toggle-green-blue ml-2"
              }, null, 8, ["modelValue"])
            ])
          ]),
          vue.createElementVNode("div", _hoisted_225, [
            _cache[151] || (_cache[151] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_226, [
              vue.createElementVNode("table", _hoisted_227, [
                _cache[150] || (_cache[150] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-3" }, " Number of Periods "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.dataRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock("tr", {
                      key: sport_slug,
                      class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                    }, [
                      vue.createElementVNode("td", _hoisted_228, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                      vue.createElementVNode("td", _hoisted_229, vue.toDisplayString(sportData.num_of_periods ? sportData.num_of_periods : ""), 1),
                      vue.createElementVNode("td", _hoisted_230, [
                        vue.createElementVNode("button", {
                          class: "button button-secondary anwp-sl-button-sm",
                          onClick: vue.withModifiers(($event) => $options.insertRecommendedSimpleData("num_of_periods", sport_slug), ["prevent"])
                        }, " Insert Data ", 8, _hoisted_231)
                      ])
                    ], 2);
                  }), 128))
                ])
              ])
            ])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_232, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-note" }, {
            default: vue.withCtx(() => [..._cache[152] || (_cache[152] = [
              vue.createTextVNode(" Standing Column Names ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_233, [
            vue.createElementVNode("div", _hoisted_234, vue.toDisplayString($data.sectionDescriptions.standing_columns.description), 1),
            vue.createElementVNode("div", _hoisted_235, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.standing_columns.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_236, [
            vue.createElementVNode("div", _hoisted_237, [
              vue.createElementVNode("table", _hoisted_238, [
                _cache[155] || (_cache[155] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }),
                    vue.createElementVNode("td", { class: "px-2" }, " Played "),
                    vue.createElementVNode("td", { class: "px-2" }, " Win - all "),
                    vue.createElementVNode("td", { class: "px-2" }, " Win - full time "),
                    vue.createElementVNode("td", { class: "px-2" }, " Win - overtime "),
                    vue.createElementVNode("td", { class: "px-2" }, " Win - penalty "),
                    vue.createElementVNode("td", { class: "px-2" }, " Draw "),
                    vue.createElementVNode("td", { class: "px-2" }, " Loss - all "),
                    vue.createElementVNode("td", { class: "px-2" }, " Loss - full time "),
                    vue.createElementVNode("td", { class: "px-2" }, " Loss - overtime "),
                    vue.createElementVNode("td", { class: "px-2" }, " Loss - penalty "),
                    vue.createElementVNode("td", { class: "px-2" }, " Scores - for "),
                    vue.createElementVNode("td", { class: "px-2" }, " Scores - against "),
                    vue.createElementVNode("td", { class: "px-2" }, " Scores - difference "),
                    vue.createElementVNode("td", { class: "px-2" }, " Ratio (win/played) "),
                    vue.createElementVNode("td", { class: "px-2" }, " Bonus Points "),
                    vue.createElementVNode("td", { class: "px-2" }, " Points ")
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  vue.createElementVNode("tr", _hoisted_239, [
                    _cache[153] || (_cache[153] = vue.createElementVNode("td", { class: "align-middle" }, " Full Name ", -1)),
                    vue.createElementVNode("td", _hoisted_240, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[30] || (_cache[30] = ($event) => $data.sportConfig.standing_str__played.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__played.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_241, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[31] || (_cache[31] = ($event) => $data.sportConfig.standing_str__all_win.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__all_win.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_242, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[32] || (_cache[32] = ($event) => $data.sportConfig.standing_str__ft_win.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__ft_win.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_243, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[33] || (_cache[33] = ($event) => $data.sportConfig.standing_str__ov_win.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__ov_win.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_244, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[34] || (_cache[34] = ($event) => $data.sportConfig.standing_str__pen_win.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__pen_win.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_245, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[35] || (_cache[35] = ($event) => $data.sportConfig.standing_str__draw.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__draw.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_246, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[36] || (_cache[36] = ($event) => $data.sportConfig.standing_str__all_loss.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__all_loss.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_247, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[37] || (_cache[37] = ($event) => $data.sportConfig.standing_str__ft_loss.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__ft_loss.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_248, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[38] || (_cache[38] = ($event) => $data.sportConfig.standing_str__ov_loss.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__ov_loss.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_249, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[39] || (_cache[39] = ($event) => $data.sportConfig.standing_str__pen_loss.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__pen_loss.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_250, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[40] || (_cache[40] = ($event) => $data.sportConfig.standing_str__sf.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__sf.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_251, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[41] || (_cache[41] = ($event) => $data.sportConfig.standing_str__sa.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__sa.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_252, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[42] || (_cache[42] = ($event) => $data.sportConfig.standing_str__sd.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__sd.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_253, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[43] || (_cache[43] = ($event) => $data.sportConfig.standing_str__ratio.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__ratio.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_254, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[44] || (_cache[44] = ($event) => $data.sportConfig.standing_str__bpts.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__bpts.name]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_255, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[45] || (_cache[45] = ($event) => $data.sportConfig.standing_str__pts.name = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__pts.name]
                      ])
                    ])
                  ]),
                  vue.createElementVNode("tr", _hoisted_256, [
                    _cache[154] || (_cache[154] = vue.createElementVNode("td", { class: "align-middle" }, " Short Name ", -1)),
                    vue.createElementVNode("td", _hoisted_257, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[46] || (_cache[46] = ($event) => $data.sportConfig.standing_str__played.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__played.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_258, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[47] || (_cache[47] = ($event) => $data.sportConfig.standing_str__all_win.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__all_win.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_259, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[48] || (_cache[48] = ($event) => $data.sportConfig.standing_str__ft_win.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__ft_win.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_260, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[49] || (_cache[49] = ($event) => $data.sportConfig.standing_str__ov_win.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__ov_win.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_261, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[50] || (_cache[50] = ($event) => $data.sportConfig.standing_str__pen_win.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__pen_win.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_262, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[51] || (_cache[51] = ($event) => $data.sportConfig.standing_str__draw.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__draw.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_263, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[52] || (_cache[52] = ($event) => $data.sportConfig.standing_str__all_loss.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__all_loss.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_264, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[53] || (_cache[53] = ($event) => $data.sportConfig.standing_str__ft_loss.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__ft_loss.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_265, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[54] || (_cache[54] = ($event) => $data.sportConfig.standing_str__ov_loss.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__ov_loss.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_266, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[55] || (_cache[55] = ($event) => $data.sportConfig.standing_str__pen_loss.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__pen_loss.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_267, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[56] || (_cache[56] = ($event) => $data.sportConfig.standing_str__sf.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__sf.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_268, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[57] || (_cache[57] = ($event) => $data.sportConfig.standing_str__sa.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__sa.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_269, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[58] || (_cache[58] = ($event) => $data.sportConfig.standing_str__sd.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__sd.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_270, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[59] || (_cache[59] = ($event) => $data.sportConfig.standing_str__ratio.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__ratio.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_271, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[60] || (_cache[60] = ($event) => $data.sportConfig.standing_str__bpts.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__bpts.abbr]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_272, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[61] || (_cache[61] = ($event) => $data.sportConfig.standing_str__pts.abbr = $event),
                        class: "anwp-border-gray-300 anwp-w-100",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.standing_str__pts.abbr]
                      ])
                    ])
                  ])
                ])
              ])
            ])
          ]),
          vue.createElementVNode("div", _hoisted_273, [
            _cache[157] || (_cache[157] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_274, [
              vue.createElementVNode("table", _hoisted_275, [
                _cache[156] || (_cache[156] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-2" }, " Played "),
                    vue.createElementVNode("td", { class: "px-2" }, " Win - all "),
                    vue.createElementVNode("td", { class: "px-2" }, " Win - full time "),
                    vue.createElementVNode("td", { class: "px-2" }, " Win - overtime "),
                    vue.createElementVNode("td", { class: "px-2" }, " Win - penalty "),
                    vue.createElementVNode("td", { class: "px-2" }, " Draw "),
                    vue.createElementVNode("td", { class: "px-2" }, " Loss - all "),
                    vue.createElementVNode("td", { class: "px-2" }, " Loss - full time "),
                    vue.createElementVNode("td", { class: "px-2" }, " Loss - overtime "),
                    vue.createElementVNode("td", { class: "px-2" }, " Loss - penalty "),
                    vue.createElementVNode("td", { class: "px-2" }, " Scores - for "),
                    vue.createElementVNode("td", { class: "px-2" }, " Scores - against "),
                    vue.createElementVNode("td", { class: "px-2" }, " Scores - difference "),
                    vue.createElementVNode("td", { class: "px-2" }, " Ratio (win/played) "),
                    vue.createElementVNode("td", { class: "px-2" }, " Bonus Points "),
                    vue.createElementVNode("td", { class: "px-2" }, " Points "),
                    vue.createElementVNode("td", { class: "px-2" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: sport_slug }, [
                      vue.createElementVNode("tr", {
                        class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                      }, [
                        vue.createElementVNode("td", _hoisted_276, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                        (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.standingColumns, (column) => {
                          return vue.openBlock(), vue.createElementBlock("td", {
                            key: column,
                            class: "anwp-w-10 anwp-border anwp-border-gray-300"
                          }, vue.toDisplayString(sportData[column]?.name || ""), 1);
                        }), 128)),
                        vue.createElementVNode("td", _hoisted_277, [
                          vue.createElementVNode("button", {
                            class: "button button-secondary anwp-sl-button-sm",
                            onClick: vue.withModifiers(($event) => $options.insertRecommendedSimpleData("standing", sport_slug), ["prevent"])
                          }, " Insert Data ", 8, _hoisted_278)
                        ])
                      ], 2),
                      vue.createElementVNode("tr", {
                        class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                      }, [
                        (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.standingColumns, (column) => {
                          return vue.openBlock(), vue.createElementBlock("td", {
                            key: column,
                            class: "anwp-w-10 anwp-border anwp-border-gray-300"
                          }, vue.toDisplayString(sportData[column]?.abbr || ""), 1);
                        }), 128))
                      ], 2)
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_279, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-note" }, {
            default: vue.withCtx(() => [..._cache[158] || (_cache[158] = [
              vue.createTextVNode(" Team Series (letter) ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_280, [
            vue.createElementVNode("div", _hoisted_281, vue.toDisplayString($data.sectionDescriptions.team_series.description), 1),
            vue.createElementVNode("div", _hoisted_282, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.team_series.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_283, [
            vue.createElementVNode("div", _hoisted_284, [
              vue.createElementVNode("table", _hoisted_285, [
                _cache[159] || (_cache[159] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Win "),
                    vue.createElementVNode("td", { class: "px-3" }, " Draw "),
                    vue.createElementVNode("td", { class: "px-3" }, " Loss ")
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  vue.createElementVNode("tr", _hoisted_286, [
                    vue.createElementVNode("td", _hoisted_287, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[62] || (_cache[62] = ($event) => $data.sportConfig.team_series_w = $event),
                        class: "anwp-border-gray-300 anwp-w-80 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.team_series_w]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_288, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[63] || (_cache[63] = ($event) => $data.sportConfig.team_series_d = $event),
                        class: "anwp-border-gray-300 anwp-w-80 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.team_series_d]
                      ])
                    ]),
                    vue.createElementVNode("td", _hoisted_289, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        "onUpdate:modelValue": _cache[64] || (_cache[64] = ($event) => $data.sportConfig.team_series_l = $event),
                        class: "anwp-border-gray-300 anwp-w-80 m-1",
                        type: "text"
                      }, null, 512), [
                        [vue.vModelText, $data.sportConfig.team_series_l]
                      ])
                    ])
                  ])
                ])
              ])
            ])
          ])
        ])
      ]),
      vue.createElementVNode("div", _hoisted_290, [
        vue.createElementVNode("div", _hoisted_291, [
          _cache[160] || (_cache[160] = vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s18 mr-2 anwp-fill-current anwp-text-gray-700" }, [
            vue.createElementVNode("use", { "xlink:href": "#icon-repo-forked" })
          ], -1)),
          vue.createElementVNode("span", _hoisted_292, vue.toDisplayString($data.sectionGroups["tournaments"].title), 1),
          vue.createElementVNode("span", _hoisted_293, "- " + vue.toDisplayString($data.sectionGroups["tournaments"].description), 1)
        ]),
        vue.createElementVNode("div", _hoisted_294, [
          vue.createVNode(_component_app_block_header, { icon: "#icon-repo-forked" }, {
            default: vue.withCtx(() => [..._cache[161] || (_cache[161] = [
              vue.createTextVNode(" Tournament Types ", -1)
            ])]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_295, [
            vue.createElementVNode("div", _hoisted_296, vue.toDisplayString($data.sectionDescriptions.tournament_types.description), 1),
            vue.createElementVNode("div", _hoisted_297, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sectionDescriptions.tournament_types.usedIn, (usage) => {
                return vue.openBlock(), vue.createElementBlock("span", {
                  key: usage,
                  class: "anwp-text-xs anwp-bg-blue-50 anwp-text-blue-700 anwp-border anwp-border-blue-300 px-2 py-1 anwp-rounded"
                }, vue.toDisplayString(usage), 1);
              }), 128))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_298, [
            vue.createElementVNode("div", {
              class: vue.normalizeClass({ "mb-3": $data.sportConfig.tournament_types.length })
            }, [
              vue.createElementVNode("button", {
                class: "button button-secondary",
                onClick: _cache[65] || (_cache[65] = vue.withModifiers(($event) => $options.openInsertModal("tournament_types"), ["prevent"]))
              }, " Add Tournament Type ")
            ], 2),
            $data.sportConfig.tournament_types.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_299, [
              vue.createElementVNode("table", _hoisted_300, [
                _cache[164] || (_cache[164] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-bg-gray-300 anwp-text-gray-900" }, [
                    vue.createElementVNode("td", { class: "px-3" }),
                    vue.createElementVNode("td", { class: "px-3" }, " Group "),
                    vue.createElementVNode("td", { class: "px-3" }, " ID "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createVNode(_component_draggable, {
                  modelValue: $data.sportConfig.tournament_types,
                  "onUpdate:modelValue": _cache[66] || (_cache[66] = ($event) => $data.sportConfig.tournament_types = $event),
                  "item-key": "id",
                  handle: ".anwp-drag-handler",
                  tag: "tbody",
                  "force-fallback": true
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($data.sportConfig.tournament_types, (group, index) => {
                      return vue.openBlock(), vue.createElementBlock("tr", {
                        key: group.id,
                        class: "anwp-border anwp-border-gray-400"
                      }, [
                        _cache[163] || (_cache[163] = vue.createElementVNode("td", { class: "anwp-drag-handler anwp-w-30 anwp-text-center pt-1 px-2" }, [
                          vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--s24 mr-0" }, [
                            vue.createElementVNode("use", { "xlink:href": "#icon-grabber" })
                          ])
                        ], -1)),
                        vue.createElementVNode("td", _hoisted_301, [
                          vue.withDirectives(vue.createElementVNode("input", {
                            "onUpdate:modelValue": ($event) => group.name = $event,
                            class: "my-1 anwp-border-gray-300 anwp-w-200",
                            type: "text"
                          }, null, 8, _hoisted_302), [
                            [vue.vModelText, group.name]
                          ])
                        ]),
                        vue.createElementVNode("td", _hoisted_303, [
                          vue.createElementVNode("span", _hoisted_304, vue.toDisplayString(group.id), 1)
                        ]),
                        vue.createElementVNode("td", _hoisted_305, [
                          vue.createElementVNode("button", {
                            type: "button",
                            class: "anwp-cursor-pointer d-flex align-items-center justify-content-center my-1 button anwp-border-red-600 anwp-hide-sortable-drag",
                            onClick: vue.withModifiers(($event) => $options.modalOpenDeleteConfirm("tournament_types", index), ["prevent"])
                          }, [..._cache[162] || (_cache[162] = [
                            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-red-600" }, [
                              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
                            ], -1)
                          ])], 8, _hoisted_306)
                        ])
                      ]);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ])
            ])) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_307, [
            _cache[166] || (_cache[166] = vue.createElementVNode("div", { class: "mb-2" }, " Recommended data ", -1)),
            vue.createElementVNode("div", _hoisted_308, [
              vue.createElementVNode("table", _hoisted_309, [
                _cache[165] || (_cache[165] = vue.createElementVNode("thead", null, [
                  vue.createElementVNode("tr", { class: "anwp-border anwp-border-gray-400 anwp-text-gray-900 anwp-bg-gray-300" }, [
                    vue.createElementVNode("td", { class: "px-3" }, " Sport "),
                    vue.createElementVNode("td", { class: "px-3" }, " Group Name "),
                    vue.createElementVNode("td", { class: "px-3" })
                  ])
                ], -1)),
                vue.createElementVNode("tbody", null, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($options.dataSportRecommended, (sportData, sport_slug, rowIndex) => {
                    return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: sport_slug }, [
                      sportData.tournament_types && sportData.tournament_types.length ? (vue.openBlock(), vue.createElementBlock("tr", {
                        key: 0,
                        class: vue.normalizeClass(["anwp-border anwp-border-gray-400 anwp-text-gray-900", rowIndex % 2 ? "" : "anwp-bg-gray-100"])
                      }, [
                        vue.createElementVNode("td", _hoisted_310, vue.toDisplayString(sportData.icon) + " " + vue.toDisplayString(sportData.title), 1),
                        vue.createElementVNode("td", _hoisted_311, [
                          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(sportData.tournament_types, (recommendData) => {
                            return vue.openBlock(), vue.createElementBlock("span", {
                              key: recommendData.id,
                              class: "mr-2"
                            }, vue.toDisplayString(recommendData.name) + ";", 1);
                          }), 128))
                        ]),
                        vue.createElementVNode("td", _hoisted_312, [
                          vue.createElementVNode("button", {
                            class: "button button-secondary anwp-sl-button-sm",
                            onClick: vue.withModifiers(($event) => $options.maybeInsertRecommendedData("tournament_types", sport_slug), ["prevent"])
                          }, " Insert Data ", 8, _hoisted_313)
                        ])
                      ], 2)) : vue.createCommentVNode("", true)
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ])
        ])
      ]),
      vue.createVNode(_component_vue_final_modal, {
        modelValue: $data.modals.insertData,
        "onUpdate:modelValue": _cache[71] || (_cache[71] = ($event) => $data.modals.insertData = $event),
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
            onClick: _cache[67] || (_cache[67] = ($event) => $data.modals.insertData = false)
          }, [..._cache[167] || (_cache[167] = [
            vue.createElementVNode("svg", { class: "anwp-icon d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-gray-600" }, [
              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
            ], -1)
          ])]),
          vue.createElementVNode("div", _hoisted_314, [
            vue.createElementVNode("h4", _hoisted_315, " Add new " + vue.toDisplayString($data.modalData.insertData.context ? $data.dataOptions[$data.modalData.insertData.context].title : ""), 1)
          ]),
          vue.createElementVNode("div", _hoisted_316, [
            vue.createElementVNode("div", _hoisted_317, vue.toDisplayString($data.modalData.insertData.context ? $data.dataOptions[$data.modalData.insertData.context].title : ""), 1),
            vue.withDirectives(vue.createElementVNode("input", {
              "onUpdate:modelValue": _cache[68] || (_cache[68] = ($event) => $data.modalData.insertData.name = $event),
              type: "text",
              class: vue.normalizeClass(["anwp-text-lg", { "anwp-border anwp-border-red-600": $data.modalData.insertData.name_error }])
            }, null, 2), [
              [vue.vModelText, $data.modalData.insertData.name]
            ]),
            $data.modalData.insertData.name_error ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_318, vue.toDisplayString($data.modalData.insertData.name_error), 1)) : vue.createCommentVNode("", true),
            $data.modalData.insertData.context && $data.dataOptions[$data.modalData.insertData.context].abbr ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 1 }, [
              _cache[168] || (_cache[168] = vue.createElementVNode("div", { class: "mb-1 mt-3" }, " Abbreviation ", -1)),
              vue.createElementVNode("input", {
                type: "text",
                class: "anwp-w-120 anwp-text-lg",
                value: $data.modalData.insertData.abbr
              }, null, 8, _hoisted_319)
            ], 64)) : vue.createCommentVNode("", true)
          ]),
          vue.createElementVNode("div", _hoisted_320, [
            vue.createElementVNode("div", _hoisted_321, [
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-secondary text-capitalize",
                onClick: _cache[69] || (_cache[69] = vue.withModifiers(($event) => $data.modals.insertData = false, ["prevent"]))
              }, " Close "),
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-primary text-capitalize mx-2",
                onClick: _cache[70] || (_cache[70] = vue.withModifiers(($event) => $options.saveInsertData(), ["prevent"]))
              }, " Save ")
            ])
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      vue.createVNode(_component_vue_final_modal, {
        modelValue: $data.modals.deleteConfirm,
        "onUpdate:modelValue": _cache[75] || (_cache[75] = ($event) => $data.modals.deleteConfirm = $event),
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
            onClick: _cache[72] || (_cache[72] = ($event) => $data.modals.deleteConfirm = false)
          }, [..._cache[169] || (_cache[169] = [
            vue.createElementVNode("svg", { class: "anwp-icon d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-gray-600" }, [
              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
            ], -1)
          ])]),
          _cache[170] || (_cache[170] = vue.createElementVNode("div", { class: "anwp-vfm-admin-modal__title" }, [
            vue.createElementVNode("h4", { class: "my-0" }, " Confirm Delete ")
          ], -1)),
          _cache[171] || (_cache[171] = vue.createElementVNode("div", { class: "anwp-vfm-admin-modal__content" }, [
            vue.createElementVNode("div", { class: "anwp-text-center" }, [
              vue.createElementVNode("div", { class: "anwp-text-lg anwp-font-bold" }, " Are you sure? "),
              vue.createElementVNode("p", null, "Do you really want to delete?")
            ])
          ], -1)),
          vue.createElementVNode("div", _hoisted_322, [
            vue.createElementVNode("div", _hoisted_323, [
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-secondary text-capitalize",
                onClick: _cache[73] || (_cache[73] = ($event) => $data.modals.deleteConfirm = false)
              }, " Close "),
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-secondary mx-2 text-capitalize anwp-border-red-600 anwp-text-red-600",
                onClick: _cache[74] || (_cache[74] = vue.withModifiers(($event) => $options.deleteConfirmedData(), ["prevent"]))
              }, " Delete ")
            ])
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      vue.createVNode(_component_vue_final_modal, {
        modelValue: $data.modals.insertRecommended,
        "onUpdate:modelValue": _cache[79] || (_cache[79] = ($event) => $data.modals.insertRecommended = $event),
        "z-index-fn": () => 100060,
        "focus-trap": false,
        "teleport-to": false,
        "lock-scroll": false,
        class: "anwp-vfm-admin-modal",
        "content-class": "anwp-vfm-admin-modal__wrapper  anwp-vfm-admin-modal__wrapper--mini"
      }, {
        default: vue.withCtx(() => [
          vue.createElementVNode("button", {
            class: "anwp-vfm-admin-modal__close button d-flex align-items-center justify-content-center anwp-cursor-pointer border-0 modal__close",
            type: "button",
            onClick: _cache[76] || (_cache[76] = ($event) => $data.modals.insertRecommended = false)
          }, [..._cache[172] || (_cache[172] = [
            vue.createElementVNode("svg", { class: "anwp-icon anwp-icon--octi d-inline-block anwp-icon--s18 anwp-fill-current anwp-text-gray-600" }, [
              vue.createElementVNode("use", { "xlink:href": "#icon-x" })
            ], -1)
          ])]),
          _cache[173] || (_cache[173] = vue.createElementVNode("div", { class: "anwp-vfm-admin-modal__title" }, [
            vue.createElementVNode("h4", { class: "my-0" }, " Confirm Insert Recommended Data ")
          ], -1)),
          _cache[174] || (_cache[174] = vue.createElementVNode("div", { class: "anwp-vfm-admin-modal__content" }, [
            vue.createElementVNode("div", { class: "anwp-text-center" }, [
              vue.createElementVNode("div", { class: "anwp-text-lg anwp-font-bold" }, " Are you sure? "),
              vue.createElementVNode("p", null, "These settings will overwrite your current configuration. Do you really want to do that?"),
              vue.createElementVNode("p")
            ])
          ], -1)),
          vue.createElementVNode("div", _hoisted_324, [
            vue.createElementVNode("div", _hoisted_325, [
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-secondary text-capitalize",
                onClick: _cache[77] || (_cache[77] = ($event) => $data.modals.insertRecommended = false)
              }, " Close "),
              vue.createElementVNode("button", {
                type: "button",
                class: "button button-secondary mx-2 text-capitalize anwp-border-red-600 anwp-text-red-600",
                onClick: _cache[78] || (_cache[78] = vue.withModifiers(($event) => $options.insertRecommendedData(), ["prevent"]))
              }, " Insert ")
            ])
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      vue.createElementVNode("input", {
        id: "publish",
        class: "d-none anwp-opacity-0",
        type: "button",
        onClick: _cache[80] || (_cache[80] = vue.withModifiers(($event) => $options.saveConfiguration(), ["prevent"]))
      })
    ]);
  }
  const AppConfigurator = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);
  var E$1 = Object.defineProperty, M = Object.defineProperties;
  var x = Object.getOwnPropertyDescriptors;
  var V$1 = Object.getOwnPropertySymbols;
  var I = Object.prototype.hasOwnProperty, N$1 = Object.prototype.propertyIsEnumerable;
  var C$1 = (e, t, s) => t in e ? E$1(e, t, { enumerable: true, configurable: true, writable: true, value: s }) : e[t] = s, f$1 = (e, t) => {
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
    components: f$1({}, T$1),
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
            attributes: f$1({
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
          header: m(f$1({}, e), { deselect: this.deselect }),
          footer: m(f$1({}, e), { deselect: this.deselect })
        };
      },
      childComponents() {
        return f$1(f$1({}, T$1), this.components);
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
  const f = ["tabindex", "aria-checked", "aria-describedby", "aria-labelledby"], h$1 = ["id", "name", "value", "checked", "disabled"], v = ["innerHTML"], p$1 = ["checked"];
  b.render = function(e, l, b2, k, y, O2) {
    return vue.openBlock(), vue.createElementBlock("div", vue.mergeProps({ class: e.classList.container, tabindex: b2.disabled ? void 0 : 0, "aria-checked": e.checked, "aria-describedby": b2.describedby, "aria-labelledby": b2.labelledby, role: "switch" }, b2.aria, { onKeypress: l[1] || (l[1] = vue.withKeys(vue.withModifiers(((...l2) => e.handleSpace && e.handleSpace(...l2)), ["prevent"]), ["space"])) }), [vue.withDirectives(vue.createElementVNode("input", { type: "checkbox", id: b2.id, name: b2.name, value: b2.trueValue, checked: e.checked, disabled: b2.disabled }, null, 8, h$1), [[vue.vShow, false]]), vue.createElementVNode("div", { class: vue.normalizeClass(e.classList.toggle), onClick: l[0] || (l[0] = (...l2) => e.handleClick && e.handleClick(...l2)) }, [vue.createElementVNode("span", { class: vue.normalizeClass(e.classList.handle) }, null, 2), vue.renderSlot(e.$slots, "label", { checked: e.checked, classList: e.classList }, (() => [vue.createElementVNode("span", { class: vue.normalizeClass(e.classList.label), innerHTML: e.label }, null, 10, v)])), b2.required ? (vue.openBlock(), vue.createElementBlock("input", { key: 0, type: "checkbox", style: { appearance: "none", height: "1px", margin: "0", padding: "0", fontSize: "0", background: "transparent", position: "absolute", width: "100%", bottom: "0", outline: "none" }, checked: e.checked, "aria-hidden": "true", tabindex: "-1", required: "" }, null, 8, p$1)) : vue.createCommentVNode("v-if", true)], 2)], 16, f);
  }, b.__file = "src/Toggle.vue";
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
  const app = vue.createApp(AppConfigurator);
  const vfm = zo();
  app.component("Draggable", lo);
  app.component("VSelect", Ce$1);
  app.component("Toggle", b);
  app.use(vfm);
  window.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("sl-app-sport-configurator")) {
      app.mount("#sl-app-sport-configurator");
    }
  });
}));
})();
