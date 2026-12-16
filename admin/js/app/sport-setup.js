(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = "@keyframes spinning{0%{transform:rotate(0)}to{transform:rotate(2turn)}}fieldset[disabled] .multiselect{pointer-events:none}.multiselect__spinner{background:#fff;width:40px;height:38px;display:block;position:absolute;top:1px;right:1px}.multiselect__spinner:after,.multiselect__spinner:before{content:\"\";border:2px solid #0000;border-top-color:#41b883;border-radius:100%;width:16px;height:16px;margin:-8px 0 0 -8px;animation:2.4s cubic-bezier(.41,.26,.2,.62) infinite spinning;position:absolute;top:50%;left:50%;box-shadow:0 0 0 1px #0000}.multiselect__spinner:after{animation:2.4s cubic-bezier(.51,.09,.21,.8) spinning}.multiselect__loading-enter-active{opacity:1;transition:opacity .4s ease-in-out}.multiselect__loading-leave-active{transition:opacity .4s ease-in-out}.multiselect__loading-enter,.multiselect__loading-leave-active{opacity:0}.multiselect,.multiselect__input,.multiselect__single{touch-action:manipulation;font-family:inherit;font-size:16px}.multiselect{box-sizing:content-box;text-align:left;color:#35495e;width:100%;min-height:40px;display:block;position:relative}.multiselect *{box-sizing:border-box}.multiselect:focus{outline:0}.multiselect--disabled{pointer-events:none;opacity:.6;background:#ededed}.multiselect--active{z-index:50}.multiselect--active:not(.multiselect--above) .multiselect__current,.multiselect--active:not(.multiselect--above) .multiselect__input,.multiselect--active:not(.multiselect--above) .multiselect__tags{border-bottom-right-radius:0;border-bottom-left-radius:0}.multiselect--active .multiselect__select{transform:rotate(180deg)}.multiselect--above.multiselect--active .multiselect__current,.multiselect--above.multiselect--active .multiselect__input,.multiselect--above.multiselect--active .multiselect__tags{border-top-left-radius:0;border-top-right-radius:0}.multiselect__input{margin-bottom:8px;padding:0 0 0 5px}.multiselect__input,.multiselect__single{box-sizing:border-box;vertical-align:top;background:#fff;border:0;border-radius:5px;width:100%;min-height:20px;line-height:20px;transition:border .1s;display:inline-block;position:relative}.multiselect__input::placeholder{color:#35495e}.multiselect__tag~.multiselect__input,.multiselect__tag~.multiselect__single{width:auto}.multiselect__input:hover,.multiselect__single:hover{border-color:#cfcfcf}.multiselect__input:focus,.multiselect__single:focus{border-color:#a8a8a8;outline:0}.multiselect__single{margin-bottom:8px;padding:0 0 0 5px}.multiselect__tags-wrap{display:inline}.multiselect__tags{background:#fff;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 40px 0 8px;font-size:14px;display:block}.multiselect__tag{color:#fff;white-space:nowrap;text-overflow:ellipsis;background:#41b883;border-radius:5px;max-width:100%;margin-bottom:5px;margin-right:10px;padding:4px 26px 4px 10px;line-height:1;display:inline-block;position:relative;overflow:hidden}.multiselect__tag-icon{cursor:pointer;font-weight:700;font-style:initial;text-align:center;border-radius:5px;width:22px;margin-left:7px;line-height:22px;transition:all .2s;position:absolute;top:0;bottom:0;right:0}.multiselect__tag-icon:after{content:\"×\";color:#266d4d;font-size:14px}.multiselect__tag-icon:focus:after,.multiselect__tag-icon:hover:after{color:#fff}.multiselect__current,.multiselect__select{box-sizing:border-box;cursor:pointer;margin:0;line-height:16px;text-decoration:none;display:block}.multiselect__current{white-space:nowrap;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 30px 0 12px;overflow:hidden}.multiselect__select{text-align:center;width:40px;height:38px;padding:4px 8px;transition:transform .2s;position:absolute;top:1px;right:1px}.multiselect__select:before{color:#999;content:\"\";border:5px solid #0000;border-top-color:#999;border-bottom-width:0;margin-top:4px;position:relative;top:65%;right:0}.multiselect__placeholder{color:#adadad;margin-bottom:10px;padding-top:2px;display:inline-block}.multiselect--active .multiselect__placeholder{display:none}.multiselect__content-wrapper{z-index:50;-webkit-overflow-scrolling:touch;background:#fff;border:1px solid #e8e8e8;border-top:none;border-bottom-right-radius:5px;border-bottom-left-radius:5px;width:100%;max-height:240px;display:block;position:absolute;overflow:auto}.multiselect__content{vertical-align:top;min-width:100%;margin:0;padding:0;list-style:none;display:inline-block}.multiselect--above .multiselect__content-wrapper{border-top:1px solid #e8e8e8;border-bottom:none;border-radius:5px 5px 0 0;bottom:100%}.multiselect__content::-webkit-scrollbar{display:none}.multiselect__element{display:block}.multiselect__option{text-transform:none;vertical-align:middle;cursor:pointer;white-space:nowrap;min-height:40px;padding:12px;line-height:16px;text-decoration:none;display:block;position:relative}.multiselect__option:after{padding-left:20px;padding-right:12px;font-size:13px;line-height:40px;position:absolute;top:0;right:0}.multiselect__option--highlight{color:#fff;background:#41b883;outline:0}.multiselect__option--highlight:after{content:attr(data-select);color:#fff;background:#41b883}.multiselect__option--selected{color:#35495e;background:#f3f3f3;font-weight:700}.multiselect__option--selected:after{content:attr(data-selected);color:silver;background:inherit}.multiselect__option--selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect--disabled .multiselect__current,.multiselect--disabled .multiselect__select{color:#a6a6a6;background:#ededed}.multiselect__option--disabled{cursor:text;pointer-events:none;color:#a6a6a6!important;background:#ededed!important}.multiselect__option--group{color:#35495e;background:#ededed}.multiselect__option--group.multiselect__option--highlight{color:#fff;background:#35495e}.multiselect__option--group.multiselect__option--highlight:after{background:#35495e}.multiselect__option--disabled.multiselect__option--highlight{background:#dedede}.multiselect__option--group-selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--group-selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect-enter-active,.multiselect-leave-active{transition:all .15s}.multiselect-enter,.multiselect-leave-active{opacity:0}.multiselect__strong{vertical-align:top;margin-bottom:8px;line-height:20px;display:inline-block}[dir=rtl] .multiselect{text-align:right}[dir=rtl] .multiselect__select{left:1px;right:auto}[dir=rtl] .multiselect__tags{padding:8px 8px 0 40px}[dir=rtl] .multiselect__content{text-align:right}[dir=rtl] .multiselect__option:after{left:0;right:auto}[dir=rtl] .multiselect__clear{left:12px;right:auto}[dir=rtl] .multiselect__spinner{left:1px;right:auto}\n/*$vite$:1*/";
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
	var _hoisted_1$19 = [
		"tabindex",
		"aria-expanded",
		"aria-owns",
		"aria-activedescendant"
	];
	var _hoisted_2$19 = {
		ref: "tags",
		class: "multiselect__tags"
	};
	var _hoisted_3$17 = { class: "multiselect__tags-wrap" };
	var _hoisted_4$17 = ["textContent"];
	var _hoisted_5$16 = ["onKeydown", "onMousedown"];
	var _hoisted_6$16 = ["textContent"];
	var _hoisted_7$15 = { class: "multiselect__spinner" };
	var _hoisted_8$14 = [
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
	var _hoisted_9$14 = ["id", "aria-multiselectable"];
	var _hoisted_10$14 = { key: 0 };
	var _hoisted_11$14 = { class: "multiselect__option" };
	var _hoisted_12$14 = [
		"aria-selected",
		"id",
		"role"
	];
	var _hoisted_13$14 = [
		"onClick",
		"onMouseenter",
		"data-select",
		"data-selected",
		"data-deselect"
	];
	var _hoisted_14$14 = [
		"data-select",
		"data-deselect",
		"onMouseenter",
		"onMousedown"
	];
	var _hoisted_15$14 = { class: "multiselect__option" };
	var _hoisted_16$14 = { class: "multiselect__option" };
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
			(0, vue.createElementVNode)("div", _hoisted_2$19, [
				(0, vue.renderSlot)(_ctx.$slots, "selection", {
					search: _ctx.search,
					remove: _ctx.removeElement,
					values: $options.visibleValues,
					isOpen: _ctx.isOpen
				}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_3$17, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)($options.visibleValues, (option, index) => {
					return (0, vue.renderSlot)(_ctx.$slots, "tag", {
						option,
						search: _ctx.search,
						remove: _ctx.removeElement
					}, () => [((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						class: "multiselect__tag",
						key: index,
						onMousedown: _cache[1] || (_cache[1] = (0, vue.withModifiers)(() => {}, ["prevent"]))
					}, [(0, vue.createElementVNode)("span", { textContent: (0, vue.toDisplayString)(_ctx.getOptionLabel(option)) }, null, 8, _hoisted_4$17), (0, vue.createElementVNode)("i", {
						tabindex: "1",
						onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]), ["enter"]),
						onMousedown: (0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]),
						class: "multiselect__tag-icon"
					}, null, 40, _hoisted_5$16)], 32))]);
				}), 256))], 512), [[vue.vShow, $options.visibleValues.length > 0]]), _ctx.internalValue && _ctx.internalValue.length > $props.limit ? (0, vue.renderSlot)(_ctx.$slots, "limit", { key: 0 }, () => [(0, vue.createElementVNode)("strong", {
					class: "multiselect__strong",
					textContent: (0, vue.toDisplayString)($props.limitText(_ctx.internalValue.length - $props.limit))
				}, null, 8, _hoisted_6$16)]) : (0, vue.createCommentVNode)("v-if", true)]),
				(0, vue.createVNode)(vue.Transition, { name: "multiselect__loading" }, {
					default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "loading", {}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_7$15, null, 512), [[vue.vShow, $props.loading]])])]),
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
				}, null, 44, _hoisted_8$14)) : (0, vue.createCommentVNode)("v-if", true),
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
					_ctx.multiple && _ctx.max === _ctx.internalValue.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("li", _hoisted_10$14, [(0, vue.createElementVNode)("span", _hoisted_11$14, [(0, vue.renderSlot)(_ctx.$slots, "maxElements", {}, () => [(0, vue.createTextVNode)("Maximum of " + (0, vue.toDisplayString)(_ctx.max) + " options selected. First remove a selected option to select another.", 1)])])])) : (0, vue.createCommentVNode)("v-if", true),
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
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_13$14)) : (0, vue.createCommentVNode)("v-if", true), option && (option.$isLabel || option.$isDisabled) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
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
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_14$14)) : (0, vue.createCommentVNode)("v-if", true)], 8, _hoisted_12$14);
					}), 128)) : (0, vue.createCommentVNode)("v-if", true),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_15$14, [(0, vue.renderSlot)(_ctx.$slots, "noResult", { search: _ctx.search }, () => [_cache[20] || (_cache[20] = (0, vue.createTextVNode)("No elements found. Consider changing the search query."))])])], 512), [[vue.vShow, $props.showNoResults && _ctx.filteredOptions.length === 0 && _ctx.search && !$props.loading]]),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_16$14, [(0, vue.renderSlot)(_ctx.$slots, "noOptions", {}, () => [_cache[21] || (_cache[21] = (0, vue.createTextVNode)("List is empty."))])])], 512), [[vue.vShow, $props.showNoOptions && _ctx.filteredOptions.length === 0 && !_ctx.search && !$props.loading]]),
					(0, vue.renderSlot)(_ctx.$slots, "afterList")
				], 12, _hoisted_9$14)], 38)) : (0, vue.createCommentVNode)("v-if", true)]),
				_: 3
			})], 8, ["to", "disabled"]))
		], 42, _hoisted_1$19);
	}
	script.render = render;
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
	var _hoisted_1$18 = ["width", "height"];
	var _hoisted_2$18 = ["d"];
	var _sfc_main$18 = {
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
				}, [(0, vue.createElementVNode)("path", { d: path.value }, null, 8, _hoisted_2$18)], 8, _hoisted_1$18);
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
	function h$1(t, e, n) {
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
			var o = h$1(t, "transform");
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
				if (r && r.getBoundingClientRect && (h$1(r, "transform") !== "none" || n && h$1(r, "position") !== "static")) {
					var m = r.getBoundingClientRect();
					a -= m.top + parseInt(h$1(r, "border-top-width")), l -= m.left + parseInt(h$1(r, "border-left-width")), s = a + i.height, u = l + i.width;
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
		for (var n = t.lastElementChild; n && (n === p.ghost || h$1(n, "display") === "none" || e && !We(n, e));) n = n.previousElementSibling;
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
				var r = h$1(n);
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
					if (!(h$1(r, "display") === "none" || r === p.ghost)) {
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
					h$1(o, "transition", ""), h$1(o, "transform", "");
					var l = ye(this.el), s = l && l.a, u = l && l.d, d = (r.left - i.left) / (s || 1), f = (r.top - i.top) / (u || 1);
					o.animatingX = !!d, o.animatingY = !!f, h$1(o, "transform", "translate3d(" + d + "px," + f + "px,0)"), this.forRepaintDummy = Yn(o), h$1(o, "transition", "transform " + a + "ms" + (this.options.easing ? " " + this.options.easing : "")), h$1(o, "transform", "translate3d(0,0,0)"), typeof o.animated == "number" && clearTimeout(o.animated), o.animated = setTimeout(function() {
						h$1(o, "transition", ""), h$1(o, "transform", ""), o.animated = !1, o.animatingX = !1, o.animatingY = !1;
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
		var o = h$1(e), r = parseInt(o.width) - parseInt(o.paddingLeft) - parseInt(o.paddingRight) - parseInt(o.borderLeftWidth) - parseInt(o.borderRightWidth), i = we(e, 0, n), a = we(e, 1, n), l = i && h$1(i), s = a && h$1(a), u = l && parseInt(l.marginLeft) + parseInt(l.marginRight) + P(i).width, d = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + P(a).width;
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
		!qt && g && h$1(g, "display", "none");
	};
	var Qt = function() {
		!qt && g && h$1(g, "display", "");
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
					h$1(g, "webkitTransform", m), h$1(g, "mozTransform", m), h$1(g, "msTransform", m), h$1(g, "transform", m), Qe = d, et = f, Z = i;
				}
				e.cancelable && e.preventDefault();
			}
		},
		_appendGhost: function() {
			if (!g) {
				var e = this.options.fallbackOnBody ? document.body : T, n = P(c, !0, Re, !0, e), o = this.options;
				if (Re) {
					for (H = e; h$1(H, "position") === "static" && h$1(H, "transform") === "none" && H !== document;) H = H.parentNode;
					H !== document.body && H !== document.documentElement ? (H === document && (H = te()), n.top += H.scrollTop, n.left += H.scrollLeft) : H = te(), tt = Nt(H);
				}
				g = c.cloneNode(!0), V(g, o.ghostClass, !1), V(g, o.fallbackClass, !0), V(g, o.dragClass, !0), h$1(g, "transition", ""), h$1(g, "transform", ""), h$1(g, "box-sizing", "border-box"), h$1(g, "margin", 0), h$1(g, "top", n.top), h$1(g, "left", n.left), h$1(g, "width", n.width), h$1(g, "height", n.height), h$1(g, "opacity", "0.8"), h$1(g, "position", Re ? "absolute" : "fixed"), h$1(g, "zIndex", "100000"), h$1(g, "pointerEvents", "none"), p.ghost = g, e.appendChild(g), h$1(g, "transform-origin", Pt / parseInt(g.style.width) * 100 + "% " + Mt / parseInt(g.style.height) * 100 + "%");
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
			}), !n && V(c, i.dragClass, !0), n ? (Ge = !0, o._loopId = setInterval(o._emulateDragOver, 50)) : (E(document, "mouseup", o._onDrop), E(document, "touchend", o._onDrop), E(document, "touchcancel", o._onDrop), r && (r.effectAllowed = "move", i.setData && i.setData.call(o, r, c)), S(document, "drop", o), h$1(c, "transform", "translateZ(0)")), ve = !0, o._dragStartId = He(o._dragStarted.bind(o, n, e)), S(document, "selectstart", o), Se = !0, Te && h$1(document.body, "user-select", "none");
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
						while (I && (h$1(I, "display") === "none" || I === g));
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
			ve = !1, Fe = !1, Ae = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), st(this.cloneId), st(this._dragStartId), this.nativeDraggable && (E(document, "drop", this), E(n, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), Te && h$1(document.body, "user-select", ""), h$1(c, "transform", ""), e && (Se && (e.cancelable && e.preventDefault(), !o.dropBubble && e.stopPropagation()), g && g.parentNode && g.parentNode.removeChild(g), (T === O || Y && Y.lastPutMode !== "clone") && C && C.parentNode && C.parentNode.removeChild(C), c && (this.nativeDraggable && E(c, "dragend", this), nt(c), c.style["will-change"] = "", Se && !ve && V(c, Y ? Y.options.ghostClass : this.options.ghostClass, !1), V(c, this.options.chosenClass, !1), W({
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
				h$1(C, "display", "none"), this.options.removeCloneOnHide && C.parentNode && C.parentNode.removeChild(C), ue = !0;
			}
		},
		_showClone: function(e) {
			if (e.lastPutMode !== "clone") {
				this._hideClone();
				return;
			}
			if (ue) {
				if (z("showClone", this), p.eventCanceled) return;
				c.parentNode == T && !this.options.group.revertClone ? T.insertBefore(C, c) : pe ? T.insertBefore(C, pe) : T.appendChild(C), this.options.group.revertClone && this.animate(c, C), h$1(C, "display", ""), ue = !1;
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
		css: h$1,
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
				var y = m, b = P(y), w = b.top, L = b.bottom, G = b.left, R = b.right, j = b.width, B = b.height, X = void 0, K = void 0, oe = y.scrollWidth, le = y.scrollHeight, k = h$1(y), v = y.scrollLeft, D = y.scrollTop;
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
	// src/vue/admin-sport-setup/components/ConfirmDialog.vue
	var _hoisted_1$17 = { class: "sl-ss-dialog__text" };
	var _hoisted_2$17 = { class: "sl-ss-dialog__actions" };
	var _sfc_main$17 = {
		__name: "ConfirmDialog",
		props: {
			open: {
				type: Boolean,
				default: false
			},
			title: {
				type: String,
				default: ""
			},
			text: {
				type: String,
				default: ""
			},
			confirmLabel: {
				type: String,
				default: ""
			},
			cancelLabel: {
				type: String,
				default: ""
			}
		},
		emits: ["confirm", "cancel"],
		setup(__props, { emit: __emit }) {
			/**
			* Confirm step on the native <dialog> (Esc and the Cancel button both cancel).
			*/
			const props = __props;
			const emit = __emit;
			const dialog = (0, vue.ref)(null);
			const titleId = "sl-ss-dialog-" + (0, vue.useId)();
			let confirmed = false;
			(0, vue.watch)(() => props.open, (isOpen) => {
				if (isOpen && !dialog.value.open) {
					confirmed = false;
					dialog.value.showModal();
				} else if (!isOpen && dialog.value.open) dialog.value.close();
			});
			function confirm() {
				confirmed = true;
				dialog.value.close();
				emit("confirm");
			}
			function close() {
				dialog.value.close();
			}
			function onClose() {
				if (!confirmed) emit("cancel");
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("dialog", {
					ref_key: "dialog",
					ref: dialog,
					class: "sl-ss-dialog",
					"aria-labelledby": titleId,
					onClose
				}, [
					(0, vue.createElementVNode)("h2", {
						id: titleId,
						class: "sl-ss-dialog__title"
					}, (0, vue.toDisplayString)(__props.title), 1),
					(0, vue.createElementVNode)("p", _hoisted_1$17, (0, vue.toDisplayString)(__props.text), 1),
					(0, vue.renderSlot)(_ctx.$slots, "default"),
					(0, vue.createElementVNode)("div", _hoisted_2$17, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button",
						onClick: close
					}, (0, vue.toDisplayString)(__props.cancelLabel), 1), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-primary",
						onClick: confirm
					}, (0, vue.toDisplayString)(__props.confirmLabel), 1)])
				], 544);
			};
		}
	};
	// src/vue/admin-sport-setup/helpers/lists.js
	/**
	* Sport Setup list helpers (0.15.0 Phase 5.4a).
	*/
	/** Configurator lists on the Sport tab, in their fixed board-5e slots. */
	var PLAYER_COLUMNS = [["position"], [
		"roster_status",
		"roster_groups",
		"game_player_groups"
	]];
	var OTHER_LISTS = [
		"staff_roster_groups",
		"game_staff_groups",
		"official_groups",
		"tournament_types"
	];
	var ALL_LISTS = [...PLAYER_COLUMNS.flat(), ...OTHER_LISTS];
	/** Section icon of each list (SlIcon names). */
	var LIST_ICONS = {
		position: "shirt",
		roster_status: "player",
		roster_groups: "groups",
		game_player_groups: "game",
		staff_roster_groups: "staff",
		game_staff_groups: "staff",
		official_groups: "official",
		tournament_types: "tournament",
		game_team_stats: "team"
	};
	/**
	* ID for a new item: its name, or "name-2", "name-3" when taken - the rule the old Configurator
	* used and `Sports_Leagues_Config::sanitize_config_value()` repeats on save.
	*
	* @param {string} name  Item name.
	* @param {Array}  items Current `{ id }` items.
	* @returns {string} Free ID.
	*/
	function uniqueId(name, items) {
		const taken = new Set(items.map((item) => item.id));
		let id = name;
		let counter = 1;
		while (taken.has(id)) id = `${name}-${++counter}`;
		return id;
	}
	/**
	* Replace a list with a preset list but keep the IDs of items whose name matches, so saved
	* players and games keep pointing at them.
	*
	* @param {Array}   current  Current list.
	* @param {Array}   preset   Preset list.
	* @param {boolean} strings  True for a plain string list (roster statuses).
	* @returns {Array} New list.
	*/
	function mergePresetList(current, preset, strings) {
		if (strings) return preset.slice();
		const byName = new Map(current.map((item) => [item.name.toLowerCase(), item]));
		return preset.map((item) => {
			const match = byName.get(item.name.toLowerCase());
			return match ? {
				...item,
				id: match.id
			} : { ...item };
		});
	}
	/**
	* JSON copy of a value (payload and REST data are plain JSON).
	*
	* @param {*} value Value.
	* @returns {*} Copy.
	*/
	function clone(value) {
		return JSON.parse(JSON.stringify(value));
	}
	// src/vue/helpers/positionColors.js
	/**
	* Position tile colours (0.15.0): the keys Sport Setup stores on a position (`color`), as
	* Sports_Leagues_Config::POSITION_COLORS. The tints are `.sl-pos-tile.is-{key}` in the admin CSS
	* (dark text on a light tint, 6.3-11.9:1).
	*
	* A position with no colour gets its sport preset's one (PHP get_position_color(), and Sport Setup
	* from the preset list), else one by its order in Sport Setup.
	*/
	var POSITION_COLORS = [
		"blue",
		"green",
		"amber",
		"red",
		"purple",
		"teal",
		"pink",
		"gray"
	];
	/**
	* The colour a position shows.
	*
	* @param {string} color  Stored (or preset) colour key, '' for none.
	* @param {number} index  The position's place in Sport Setup.
	* @returns {string} A colour key.
	*/
	function positionColor(color, index) {
		return POSITION_COLORS.includes(color) ? color : POSITION_COLORS[Math.max(0, index) % POSITION_COLORS.length];
	}
	/**
	* Tile text: the abbreviation, else the name's initials (up to 3, "Fly-half" -> "FH").
	*
	* @param {object} position { name, abbr }
	* @returns {string}
	*/
	function positionShort(position) {
		if (position.abbr) return position.abbr;
		return String(position.name || "").split(/[\s-]+/).filter(Boolean).slice(0, 3).map((word) => word[0]).join("").toUpperCase();
	}
	// src/vue/admin-sport-setup/components/ListCard.vue
	var _hoisted_1$16 = ["data-list"];
	var _hoisted_2$16 = { class: "postbox-header" };
	var _hoisted_3$16 = { class: "hndle" };
	var _hoisted_4$16 = {
		key: 0,
		class: "sl-ss-count"
	};
	var _hoisted_5$15 = {
		key: 1,
		class: "sl-ss-none"
	};
	var _hoisted_6$15 = {
		key: 0,
		class: "sl-ss-hact"
	};
	var _hoisted_7$14 = ["aria-label", "title"];
	var _hoisted_8$13 = { class: "inside sl-ss-inside" };
	var _hoisted_9$13 = {
		key: 0,
		class: "sl-ss-desc"
	};
	var _hoisted_10$13 = ["aria-label"];
	var _hoisted_11$13 = {
		key: 0,
		class: "sl-ss-posw",
		"data-sl-ss-pop": ""
	};
	var _hoisted_12$13 = [
		"aria-label",
		"aria-expanded",
		"title",
		"onClick"
	];
	var _hoisted_13$13 = ["aria-label"];
	var _hoisted_14$13 = ["aria-label"];
	var _hoisted_15$13 = [
		"aria-checked",
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_16$13 = ["aria-pressed", "onClick"];
	var _hoisted_17$13 = { class: "sl-ss-nm" };
	var _hoisted_18$12 = { class: "sl-ss-nmt" };
	var _hoisted_19$12 = {
		key: 0,
		class: "sl-ss-idn"
	};
	var _hoisted_20$12 = { class: "sl-ss-id" };
	var _hoisted_21$12 = { class: "sl-ss-act" };
	var _hoisted_22$12 = {
		key: 0,
		class: "sl-ss-use"
	};
	var _hoisted_23$10 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_24$10 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_25$10 = { class: "sl-ss-ren" };
	var _hoisted_26$10 = ["for"];
	var _hoisted_27$9 = ["id", "onKeydown"];
	var _hoisted_28$9 = ["aria-label", "onKeydown"];
	var _hoisted_29$9 = { class: "sl-ss-act is-on" };
	var _hoisted_30$8 = {
		key: 0,
		class: "sl-ss-rencol"
	};
	var _hoisted_31$8 = ["id"];
	var _hoisted_32$7 = ["aria-labelledby"];
	var _hoisted_33$7 = [
		"aria-checked",
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_34$7 = ["aria-pressed"];
	var _hoisted_35$7 = {
		key: 2,
		class: "sl-ss-orph"
	};
	var _hoisted_36$6 = { class: "sl-ss-orph-l" };
	var _hoisted_37$6 = { class: "sl-ss-use" };
	var _hoisted_38$6 = ["aria-label", "onClick"];
	var _hoisted_39$6 = {
		key: 0,
		class: "sl-ss-sugs"
	};
	var _hoisted_40$6 = { class: "sl-ss-sugl" };
	var _hoisted_41$6 = ["aria-label", "onClick"];
	var _hoisted_42$6 = { class: "sl-ss-addrow" };
	var _hoisted_43$6 = ["for"];
	var _hoisted_44$6 = [
		"id",
		"placeholder",
		"onKeydown"
	];
	var _hoisted_45$6 = [
		"placeholder",
		"aria-label",
		"onKeydown"
	];
	var _hoisted_46$6 = {
		key: 1,
		class: "sl-ss-err",
		role: "alert"
	};
	var _sfc_main$16 = {
		__name: "ListCard",
		props: {
			listKey: {
				type: String,
				required: true
			},
			modelValue: {
				type: Array,
				required: true
			},
			labels: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			},
			presetList: {
				type: Array,
				default: () => []
			},
			suggestions: {
				type: Array,
				default: () => []
			},
			sportTitle: {
				type: String,
				default: ""
			}
		},
		emits: ["update:modelValue", "use-preset"],
		setup(__props, { emit: __emit }) {
			/**
			* One Configurator list on the Sport tab (board 5e): drag order, inline rename, remove, suggested items, add row.
			* An empty list keeps its card and slot ("Not used").
			*
			* `roster_status` is a list of plain strings; every other list holds `{ name, id }` items (positions add `abbr`).
			* An item's ID is set from its name on add, de-duplicated with "-2", and never changes (saved data maps by it).
			*/
			const props = __props;
			const emit = __emit;
			const isStrings = (0, vue.computed)(() => "roster_status" === props.listKey);
			const hasAbbr = (0, vue.computed)(() => "position" === props.listKey);
			const list = (0, vue.computed)({
				get: () => props.modelValue,
				set: (value) => emit("update:modelValue", value)
			});
			const rows = (0, vue.computed)(() => props.modelValue.map((item) => {
				if (isStrings.value) return {
					key: item,
					name: item,
					abbr: "",
					color: "",
					id: "",
					renamed: false
				};
				return {
					key: item.id,
					name: item.name,
					abbr: item.abbr || "",
					color: item.color || "",
					id: item.id,
					renamed: item.id !== item.name
				};
			}));
			const presetColor = (id) => props.presetList.find((item) => item && item.id === id)?.color || "";
			const colorOf = (row, index) => positionColor(row.color || presetColor(row.id), index);
			const colorFor = (0, vue.ref)(-1);
			function toggleColor(index) {
				colorFor.value = colorFor.value === index ? -1 : index;
			}
			function setColor(index, color) {
				const next = props.modelValue.slice();
				next[index] = {
					...next[index],
					color
				};
				colorFor.value = -1;
				emit("update:modelValue", next);
			}
			function onOutside(event) {
				if (colorFor.value > -1 && !event.target.closest("[data-sl-ss-pop]")) colorFor.value = -1;
			}
			function onEscape(event) {
				if ("Escape" === event.key && colorFor.value > -1) colorFor.value = -1;
			}
			(0, vue.onMounted)(() => {
				if (hasAbbr.value) {
					document.addEventListener("pointerdown", onOutside);
					document.addEventListener("keydown", onEscape);
				}
			});
			(0, vue.onBeforeUnmount)(() => {
				document.removeEventListener("pointerdown", onOutside);
				document.removeEventListener("keydown", onEscape);
			});
			const matchesPreset = (0, vue.computed)(() => {
				const key = (item) => "string" === typeof item ? item : `${item.name}|${item.abbr || ""}|${item.color || presetColor(item.id)}`;
				return props.modelValue.length === props.presetList.length && props.modelValue.every((item, i) => key(item) === key(props.presetList[i]));
			});
			const openSuggestions = (0, vue.computed)(() => {
				const have = new Set(rows.value.flatMap((row) => [row.name.toLowerCase(), row.id.toLowerCase()]));
				return props.suggestions.filter((item) => !have.has(item.name.toLowerCase()));
			});
			const inputId = (kind) => `sl-ss-${kind}-${props.listKey}`;
			const renIndex = (0, vue.ref)(-1);
			const renName = (0, vue.ref)("");
			const renAbbr = (0, vue.ref)("");
			const renColor = (0, vue.ref)("");
			const renInput = (0, vue.ref)(null);
			function startRename(index) {
				colorFor.value = -1;
				renIndex.value = index;
				renName.value = rows.value[index].name;
				renAbbr.value = rows.value[index].abbr;
				renColor.value = rows.value[index].color;
				(0, vue.nextTick)(() => renInput.value?.[0]?.focus());
			}
			function endRename() {
				const index = renIndex.value;
				const name = renName.value.trim();
				renIndex.value = -1;
				if (index < 0 || "" === name) return;
				const next = props.modelValue.slice();
				if (isStrings.value) {
					if (next.some((value, i) => i !== index && value.toLowerCase() === name.toLowerCase())) return;
					next[index] = name;
				} else {
					next[index] = {
						...next[index],
						name
					};
					if (hasAbbr.value) {
						next[index].abbr = renAbbr.value.trim();
						next[index].color = renColor.value;
					}
				}
				emit("update:modelValue", next);
			}
			function removeItem(index) {
				if (usage.value[rows.value[index]?.id]) {
					removing.value = index;
					return;
				}
				const next = props.modelValue.slice();
				next.splice(index, 1);
				emit("update:modelValue", next);
			}
			const usage = (0, vue.computed)(() => hasAbbr.value ? window._slSportSetup?.posUsage || {} : {});
			const removing = (0, vue.ref)(-1);
			function confirmRemove() {
				const index = removing.value;
				removing.value = -1;
				if (index > -1) {
					const next = props.modelValue.slice();
					next.splice(index, 1);
					emit("update:modelValue", next);
				}
			}
			const orphans = (0, vue.computed)(() => {
				const ids = new Set(rows.value.map((row) => row.id));
				return Object.entries(usage.value).filter(([id, players]) => players > 0 && !ids.has(id)).map(([id, players]) => ({
					id,
					players
				}));
			});
			const addName = (0, vue.ref)("");
			const addAbbr = (0, vue.ref)("");
			const addError = (0, vue.ref)("");
			/**
			* Append one item.
			*
			* @param {string} name Item name.
			* @param {string} abbr  Abbreviation (positions only).
			* @param {string} color Colour key (positions only; '' = the default).
			* @returns {boolean} Added.
			*/
			function addValue(name, abbr, color = "") {
				addError.value = "";
				if (rows.value.some((row) => row.name.toLowerCase() === name.toLowerCase())) {
					addError.value = props.s.duplicate;
					return false;
				}
				let item = name;
				if (!isStrings.value) {
					item = {
						name,
						id: uniqueId(name, props.modelValue)
					};
					if (hasAbbr.value) {
						item.abbr = abbr;
						item.color = color || "";
					}
				}
				emit("update:modelValue", [...props.modelValue, item]);
				return true;
			}
			function addItem() {
				const name = addName.value.trim();
				if ("" === name) return;
				if (addValue(name, addAbbr.value.trim())) {
					addName.value = "";
					addAbbr.value = "";
				}
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					class: (0, vue.normalizeClass)(["postbox sl-ss-card", { "is-empty": !__props.modelValue.length }]),
					"data-list": __props.listKey
				}, [
					(0, vue.createElementVNode)("div", _hoisted_2$16, [(0, vue.createElementVNode)("h2", _hoisted_3$16, [
						(0, vue.createVNode)(_sfc_main$18, {
							class: "sl-ss-hicon",
							name: (0, vue.unref)(LIST_ICONS)[__props.listKey],
							size: 20
						}, null, 8, ["name"]),
						(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.labels.title) + " ", 1),
						__props.modelValue.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4$16, (0, vue.toDisplayString)(__props.modelValue.length), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_5$15, (0, vue.toDisplayString)(__props.s.notUsed), 1))
					]), __props.modelValue.length && __props.presetList.length && !matchesPreset.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_6$15, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link sl-ss-uselink",
						"aria-label": __props.s.useList(__props.sportTitle),
						title: __props.s.useList(__props.sportTitle),
						onClick: _cache[0] || (_cache[0] = ($event) => emit("use-preset"))
					}, [_cache[10] || (_cache[10] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-update",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.usePreset), 1)], 8, _hoisted_7$14)])) : (0, vue.createCommentVNode)("", true)]),
					(0, vue.createElementVNode)("div", _hoisted_8$13, [
						__props.labels.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_9$13, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.labels.desc), 1), hasAbbr.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(" " + __props.s.colorHint), 1)], 64)) : (0, vue.createCommentVNode)("", true)])) : (0, vue.createCommentVNode)("", true),
						__props.modelValue.length ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(lo), {
							key: 1,
							modelValue: list.value,
							"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => list.value = $event),
							class: (0, vue.normalizeClass)(["sl-ss-rows", { "has-abbr": hasAbbr.value }]),
							animation: 150,
							handle: ".sl-ss-drag",
							"aria-label": __props.labels.title
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (row, index) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: row.key,
									class: (0, vue.normalizeClass)(["sl-ss-row", { "is-ren": renIndex.value === index }])
								}, [(0, vue.createElementVNode)("button", {
									type: "button",
									class: "sl-ss-drag",
									"aria-label": __props.s.move(row.name)
								}, [..._cache[11] || (_cache[11] = [(0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-menu",
									"aria-hidden": "true"
								}, null, -1)])], 8, _hoisted_10$13), renIndex.value !== index ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
									hasAbbr.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_11$13, [(0, vue.createElementVNode)("button", {
										type: "button",
										class: (0, vue.normalizeClass)([
											"sl-pos-tile",
											"sl-ss-postile",
											"is-" + colorOf(row, index)
										]),
										"aria-label": __props.s.positionColor(row.name),
										"aria-expanded": colorFor.value === index ? "true" : "false",
										title: __props.s.changeColor,
										onClick: ($event) => toggleColor(index)
									}, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(positionShort)(row)), 1), _cache[12] || (_cache[12] = (0, vue.createElementVNode)("span", {
										class: "sl-ss-tpen dashicons dashicons-edit",
										"aria-hidden": "true"
									}, null, -1))], 10, _hoisted_12$13), colorFor.value === index ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
										key: 0,
										class: "sl-ss-swatches",
										role: "dialog",
										"aria-label": __props.s.positionColor(row.name)
									}, [(0, vue.createElementVNode)("div", {
										class: "sl-ss-swl",
										role: "radiogroup",
										"aria-label": __props.s.positionColor(row.name)
									}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(POSITION_COLORS), (key) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
											key,
											type: "button",
											role: "radio",
											"aria-checked": key === row.color ? "true" : "false",
											class: (0, vue.normalizeClass)(["sl-pos-tile", "is-" + key]),
											"aria-label": __props.s.colorNames[key],
											title: __props.s.colorNames[key],
											onClick: ($event) => setColor(index, key)
										}, (0, vue.toDisplayString)((0, vue.unref)(positionShort)(row)), 11, _hoisted_15$13);
									}), 128))], 8, _hoisted_14$13), (0, vue.createElementVNode)("button", {
										type: "button",
										class: "button-link sl-ss-swdef",
										"aria-pressed": "" === row.color ? "true" : "false",
										onClick: ($event) => setColor(index, "")
									}, (0, vue.toDisplayString)(__props.s.colorDefault), 9, _hoisted_16$13)], 8, _hoisted_13$13)) : (0, vue.createCommentVNode)("", true)])) : (0, vue.createCommentVNode)("", true),
									(0, vue.createElementVNode)("span", _hoisted_17$13, [(0, vue.createElementVNode)("span", _hoisted_18$12, (0, vue.toDisplayString)(row.name), 1), row.renamed ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_19$12, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.id) + " ", 1), (0, vue.createElementVNode)("code", _hoisted_20$12, (0, vue.toDisplayString)(row.id), 1)])) : (0, vue.createCommentVNode)("", true)]),
									(0, vue.createElementVNode)("span", _hoisted_21$12, [
										usage.value[row.id] ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_22$12, (0, vue.toDisplayString)(__props.s.playersCount(usage.value[row.id])), 1)) : (0, vue.createCommentVNode)("", true),
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "sl-ss-ib",
											"aria-label": __props.s.rename(row.name),
											title: __props.s.renameShort,
											onClick: ($event) => startRename(index)
										}, [..._cache[13] || (_cache[13] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-edit",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_23$10),
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "sl-ss-ib is-del",
											"aria-label": __props.s.remove(row.name),
											title: __props.s.removeShort,
											onClick: ($event) => removeItem(index)
										}, [..._cache[14] || (_cache[14] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-no-alt",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_24$10)
									])
								], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [
									(0, vue.createElementVNode)("span", _hoisted_25$10, [
										(0, vue.createElementVNode)("label", {
											class: "screen-reader-text",
											for: inputId("ren")
										}, (0, vue.toDisplayString)(__props.labels.item), 9, _hoisted_26$10),
										(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
											id: inputId("ren"),
											ref_for: true,
											ref_key: "renInput",
											ref: renInput,
											"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => renName.value = $event),
											type: "text",
											onKeydown: [(0, vue.withKeys)((0, vue.withModifiers)(endRename, ["prevent"]), ["enter"]), _cache[2] || (_cache[2] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => renIndex.value = -1, ["prevent"]), ["esc"]))]
										}, null, 40, _hoisted_27$9), [[vue.vModelText, renName.value]]),
										hasAbbr.value ? (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
											key: 0,
											"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => renAbbr.value = $event),
											type: "text",
											class: "sl-ss-renab",
											"aria-label": __props.s.abbrLabel,
											onKeydown: [(0, vue.withKeys)((0, vue.withModifiers)(endRename, ["prevent"]), ["enter"]), _cache[4] || (_cache[4] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => renIndex.value = -1, ["prevent"]), ["esc"]))]
										}, null, 40, _hoisted_28$9)), [[vue.vModelText, renAbbr.value]]) : (0, vue.createCommentVNode)("", true)
									]),
									(0, vue.createElementVNode)("span", _hoisted_29$9, [(0, vue.createElementVNode)("button", {
										type: "button",
										class: "button button-small button-primary",
										onClick: endRename
									}, (0, vue.toDisplayString)(__props.s.done), 1)]),
									hasAbbr.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_30$8, [
										(0, vue.createElementVNode)("span", {
											id: inputId("col"),
											class: "sl-ss-rencol-l"
										}, (0, vue.toDisplayString)(__props.s.color), 9, _hoisted_31$8),
										(0, vue.createElementVNode)("div", {
											class: "sl-ss-rencol-s",
											role: "radiogroup",
											"aria-labelledby": inputId("col")
										}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(POSITION_COLORS), (key) => {
											return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
												key,
												type: "button",
												role: "radio",
												"aria-checked": key === colorOf({
													id: row.id,
													color: renColor.value
												}, index) ? "true" : "false",
												class: (0, vue.normalizeClass)(["sl-pos-tile", "is-" + key]),
												"aria-label": __props.s.colorNames[key],
												title: __props.s.colorNames[key],
												onClick: ($event) => renColor.value = key
											}, (0, vue.toDisplayString)((0, vue.unref)(positionShort)({
												name: renName.value,
												abbr: renAbbr.value.trim()
											})), 11, _hoisted_33$7);
										}), 128))], 8, _hoisted_32$7),
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "button-link sl-ss-swdef",
											"aria-pressed": "" === renColor.value ? "true" : "false",
											onClick: _cache[5] || (_cache[5] = ($event) => renColor.value = "")
										}, (0, vue.toDisplayString)(__props.s.colorDefault), 9, _hoisted_34$7)
									])) : (0, vue.createCommentVNode)("", true)
								], 64))], 2);
							}), 128))]),
							_: 1
						}, 8, [
							"modelValue",
							"class",
							"aria-label"
						])) : (0, vue.createCommentVNode)("", true),
						orphans.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_35$7, [(0, vue.createElementVNode)("span", _hoisted_36$6, (0, vue.toDisplayString)(__props.s.notInList), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(orphans.value, (orphan) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: orphan.id,
								class: "sl-ss-orph-i"
							}, [
								(0, vue.createElementVNode)("code", null, (0, vue.toDisplayString)(orphan.id), 1),
								(0, vue.createElementVNode)("span", _hoisted_37$6, (0, vue.toDisplayString)(__props.s.playersCount(orphan.players)), 1),
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button-link",
									"aria-label": __props.s.addBackLabel(orphan.id),
									onClick: ($event) => addValue(orphan.id, "")
								}, (0, vue.toDisplayString)(__props.s.addBack), 9, _hoisted_38$6)
							]);
						}), 128))])) : (0, vue.createCommentVNode)("", true)
					]),
					(0, vue.createVNode)(_sfc_main$17, {
						open: removing.value > -1,
						title: removing.value > -1 ? __props.s.removeUsedTitle(rows.value[removing.value]?.name || "") : "",
						text: removing.value > -1 ? __props.s.removeUsedText(usage.value[rows.value[removing.value]?.id] || 0, rows.value[removing.value]?.name || "", rows.value[removing.value]?.id || "") : "",
						"confirm-label": __props.s.removePosition,
						"cancel-label": __props.s.cancel,
						onConfirm: confirmRemove,
						onCancel: _cache[7] || (_cache[7] = ($event) => removing.value = -1)
					}, null, 8, [
						"open",
						"title",
						"text",
						"confirm-label",
						"cancel-label"
					]),
					openSuggestions.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_39$6, [(0, vue.createElementVNode)("span", _hoisted_40$6, (0, vue.toDisplayString)(__props.s.suggested), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(openSuggestions.value, (item) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: item.name,
							type: "button",
							class: "sl-ss-sug",
							"aria-label": __props.s.addItem(item.name),
							onClick: ($event) => addValue(item.name, item.abbr, item.color)
						}, [_cache[15] || (_cache[15] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-plus-alt2",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(item.name), 1)], 8, _hoisted_41$6);
					}), 128))])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_42$6, [
						(0, vue.createElementVNode)("label", {
							class: "screen-reader-text",
							for: inputId("add")
						}, (0, vue.toDisplayString)(__props.labels.placeholder), 9, _hoisted_43$6),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: inputId("add"),
							"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => addName.value = $event),
							type: "text",
							placeholder: __props.labels.placeholder,
							onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(addItem, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_44$6), [[vue.vModelText, addName.value]]),
						hasAbbr.value ? (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
							key: 0,
							"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => addAbbr.value = $event),
							type: "text",
							class: "sl-ss-abbr",
							placeholder: __props.s.abbr,
							"aria-label": __props.s.abbrLabel,
							onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(addItem, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_45$6)), [[vue.vModelText, addAbbr.value]]) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: addItem
						}, (0, vue.toDisplayString)(__props.s.add), 1)
					]),
					addError.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_46$6, (0, vue.toDisplayString)(addError.value), 1)) : (0, vue.createCommentVNode)("", true)
				], 10, _hoisted_1$16);
			};
		}
	};
	// src/vue/admin-sport-setup/components/ScoreButtonsRow.vue
	var _hoisted_1$15 = { class: "sl-ss-lr sl-ss-lr--stack" };
	var _hoisted_2$15 = { class: "sl-ss-lrl" };
	var _hoisted_3$15 = ["aria-expanded", "onClick"];
	var _hoisted_4$15 = { class: "sl-ss-sbpts" };
	var _hoisted_5$14 = ["aria-label", "title"];
	var _hoisted_6$14 = ["aria-expanded"];
	var _hoisted_7$13 = { class: "sl-ss-help" };
	var _hoisted_8$12 = ["aria-label", "onKeydown"];
	var _hoisted_9$12 = { class: "sl-ss-poph" };
	var _hoisted_10$12 = { class: "sl-ss-poprow" };
	var _hoisted_11$12 = {
		class: "sl-ss-popl",
		for: "sl-ss-sb-points"
	};
	var _hoisted_12$12 = {
		class: "sl-ss-popl",
		for: "sl-ss-sb-label"
	};
	var _hoisted_13$12 = ["placeholder"];
	var _hoisted_14$12 = {
		class: "sl-ss-popl",
		for: "sl-ss-sb-event"
	};
	var _hoisted_15$12 = { class: "sl-ss-evopt" };
	var _hoisted_16$12 = ["src"];
	var _hoisted_17$12 = ["src"];
	var _hoisted_18$11 = { key: 1 };
	var _hoisted_19$11 = {
		key: 0,
		class: "sl-ss-help"
	};
	var _hoisted_20$11 = { class: "sl-ss-popf" };
	var _hoisted_21$11 = { class: "sl-ss-popr" };
	var _hoisted_22$11 = ["disabled"];
	var MAX = 20;
	var _sfc_main$15 = {
		__name: "ScoreButtonsRow",
		props: {
			config: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			},
			format: {
				type: Object,
				default: () => ({})
			},
			eventTypes: {
				type: Array,
				default: () => []
			}
		},
		setup(__props) {
			/**
			* Score buttons (board L0-4, 0.15.0 Phase 6b): the format's `score_actions` as chips; a chip opens a popover
			* with points, label and the Sport Setup event the button writes ("No event" first). The event is stored as
			* sanitize_key() of its name. Nothing is written until a change: then `config.format` takes the format in
			* force with the new buttons, and the tab's one Save stores it (Sports_Leagues_Config::normalize_format()).
			*/
			const props = __props;
			const box = (0, vue.useTemplateRef)("box");
			const row = (0, vue.useTemplateRef)("row");
			const pointsInput = (0, vue.useTemplateRef)("pointsInput");
			const editing = (0, vue.ref)(null);
			const popStyle = (0, vue.ref)({});
			const draft = (0, vue.reactive)({
				points: 1,
				label: "",
				event: ""
			});
			const base = (0, vue.computed)(() => {
				const stored = props.config.format;
				return stored && "object" === typeof stored && Object.keys(stored).length ? stored : props.format;
			});
			const buttons = (0, vue.computed)(() => Array.isArray(base.value?.score_actions) ? base.value.score_actions : []);
			const plus = (points) => (Number(points) > 0 ? "+" : "") + Number(points);
			const eventOf = (key) => key ? props.eventTypes.find((e) => e.key === key) ?? null : null;
			const eventOptions = (0, vue.computed)(() => {
				const options = [{
					key: "",
					label: props.s.sbNoEvent,
					icon: "",
					taken: ""
				}];
				props.eventTypes.forEach((e) => {
					const other = buttons.value.find((b, index) => b.event === e.key && index !== editing.value);
					options.push({
						key: e.key,
						label: e.label,
						icon: e.icon,
						taken: other ? props.s.sbOtherButton(plus(other.points)) : ""
					});
				});
				if (draft.event && !eventOf(draft.event)) options.push({
					key: draft.event,
					label: props.s.sbNotInEvents(draft.event),
					icon: "",
					taken: ""
				});
				return options;
			});
			const draftEvent = (0, vue.computed)({
				get: () => eventOptions.value.find((o) => o.key === draft.event) ?? eventOptions.value[0],
				set: (option) => {
					draft.event = option?.key ?? "";
				}
			});
			const valid = (0, vue.computed)(() => {
				const points = Number(draft.points);
				return "" !== String(draft.label).trim() && Number.isInteger(points) && 0 !== points && Math.abs(points) <= 99;
			});
			const popTitle = (0, vue.computed)(() => "new" === editing.value ? props.s.sbAddTitle : props.s.sbEditTitle);
			const help = (0, vue.computed)(() => {
				if (buttons.value.some((b) => eventOf(b.event))) return props.s.sbHelpLinked;
				return props.eventTypes.length ? props.s.sbHelpLink : props.s.sbHelpNone;
			});
			const popHelp = (0, vue.computed)(() => {
				if (!props.eventTypes.length) return props.s.sbAddEventsFirst;
				return eventOf(draft.event) && valid.value ? props.s.sbPopLinked(Number(draft.points)) : "";
			});
			/**
			* Open the popover under the chip (or Add) that was clicked; below WP's 782px breakpoint it sits in the flow.
			*
			* @param {number|string} index Button index, or 'new'.
			* @param {Event}         event The click.
			*/
			async function open(index, event) {
				if (editing.value === index) {
					close();
					return;
				}
				const b = "new" === index ? {
					points: 1,
					label: "",
					event: ""
				} : buttons.value[index];
				draft.points = Number(b.points);
				draft.label = String(b.label ?? "");
				draft.event = String(b.event ?? "");
				editing.value = index;
				const width = box.value?.clientWidth ?? 0;
				const left = Math.max(0, Math.min(event.currentTarget.offsetLeft, width - 340));
				popStyle.value = {
					top: (row.value?.offsetHeight ?? 32) + 6 + "px",
					left: left + "px"
				};
				await (0, vue.nextTick)();
				pointsInput.value?.focus();
			}
			function close() {
				editing.value = null;
			}
			function setButtons(list) {
				props.config.format = {
					...JSON.parse(JSON.stringify(base.value)),
					score_actions: list
				};
			}
			function done() {
				if (!valid.value) return;
				const list = buttons.value.map((b) => ({ ...b }));
				const item = {
					id: "new" === editing.value ? "" : String(list[editing.value]?.id ?? ""),
					label: String(draft.label).trim(),
					points: Number(draft.points),
					event: draft.event
				};
				if ("new" === editing.value) list.push(item);
				else list[editing.value] = item;
				setButtons(list);
				close();
			}
			function removeButton() {
				setButtons(buttons.value.filter((b, index) => index !== editing.value));
				close();
			}
			const onDocDown = (event) => {
				if (null !== editing.value && !event.target.closest("[data-sl-ss-sbpop]")) close();
			};
			(0, vue.onMounted)(() => document.addEventListener("mousedown", onDocDown));
			(0, vue.onBeforeUnmount)(() => document.removeEventListener("mousedown", onDocDown));
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$15, [(0, vue.createElementVNode)("span", _hoisted_2$15, (0, vue.toDisplayString)(__props.s.sbTitle), 1), (0, vue.createElementVNode)("div", {
					ref_key: "box",
					ref: box,
					class: "sl-ss-lrc sl-ss-sb",
					"data-sl-ss-sbpop": ""
				}, [
					(0, vue.createElementVNode)("div", {
						ref_key: "row",
						ref: row,
						class: "sl-ss-sbchips"
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(buttons.value, (b, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: index,
							type: "button",
							class: (0, vue.normalizeClass)(["sl-ss-sbchip", { "is-edit": editing.value === index }]),
							"aria-expanded": editing.value === index ? "true" : "false",
							onClick: ($event) => open(index, $event)
						}, [
							(0, vue.createElementVNode)("span", _hoisted_4$15, (0, vue.toDisplayString)(plus(b.points)), 1),
							(0, vue.createTextVNode)((0, vue.toDisplayString)(b.label) + " ", 1),
							eventOf(b.event) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 0,
								class: "dashicons dashicons-admin-links sl-ss-sblink",
								role: "img",
								"aria-label": __props.s.sbWritesThe(eventOf(b.event).label),
								title: __props.s.sbWritesThe(eventOf(b.event).label)
							}, null, 8, _hoisted_5$14)) : (0, vue.createCommentVNode)("", true)
						], 10, _hoisted_3$15);
					}), 128)), buttons.value.length < MAX ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						type: "button",
						class: (0, vue.normalizeClass)(["button sl-ss-sbadd", { active: "new" === editing.value }]),
						"aria-expanded": "new" === editing.value ? "true" : "false",
						onClick: _cache[0] || (_cache[0] = ($event) => open("new", $event))
					}, (0, vue.toDisplayString)(__props.s.sbAdd), 11, _hoisted_6$14)) : (0, vue.createCommentVNode)("", true)], 512),
					(0, vue.createElementVNode)("p", _hoisted_7$13, (0, vue.toDisplayString)(help.value), 1),
					null !== editing.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						class: "sl-ss-sbpop",
						role: "dialog",
						"aria-label": popTitle.value,
						style: (0, vue.normalizeStyle)(popStyle.value),
						onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(close, ["stop"]), ["esc"])
					}, [
						(0, vue.createElementVNode)("div", _hoisted_9$12, (0, vue.toDisplayString)(popTitle.value), 1),
						(0, vue.createElementVNode)("div", _hoisted_10$12, [(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("label", _hoisted_11$12, (0, vue.toDisplayString)(__props.s.sbPoints), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-ss-sb-points",
							ref_key: "pointsInput",
							ref: pointsInput,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => draft.points = $event),
							type: "number",
							min: "-99",
							max: "99",
							class: "sl-ss-popin"
						}, null, 512), [[
							vue.vModelText,
							draft.points,
							void 0,
							{ number: true }
						]])]), (0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("label", _hoisted_12$12, (0, vue.toDisplayString)(__props.s.sbLabel), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-ss-sb-label",
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => draft.label = $event),
							type: "text",
							maxlength: "30",
							class: "sl-ss-popin",
							placeholder: __props.s.sbLabelExample
						}, null, 8, _hoisted_13$12), [[vue.vModelText, draft.label]])])]),
						(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("label", _hoisted_14$12, (0, vue.toDisplayString)(__props.s.sbWritesEvent), 1), (0, vue.createVNode)((0, vue.unref)(script), {
							id: "sl-ss-sb-event",
							modelValue: draftEvent.value,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => draftEvent.value = $event),
							options: eventOptions.value,
							"track-by": "key",
							label: "label",
							searchable: false,
							"allow-empty": false,
							"show-labels": false,
							disabled: !__props.eventTypes.length,
							"open-direction": "below",
							placeholder: __props.s.sbNoEventTypes
						}, {
							singleLabel: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_15$12, [option.icon ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: option.icon,
								alt: ""
							}, null, 8, _hoisted_16$12)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)])]),
							option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-ss-evopt", { "is-hint": !option.key }]) }, [
								option.icon ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
									key: 0,
									src: option.icon,
									alt: ""
								}, null, 8, _hoisted_17$12)) : (0, vue.createCommentVNode)("", true),
								(0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1),
								option.taken ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("em", _hoisted_18$11, (0, vue.toDisplayString)(option.taken), 1)) : (0, vue.createCommentVNode)("", true)
							], 2)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"disabled",
							"placeholder"
						])]),
						popHelp.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_19$11, (0, vue.toDisplayString)(popHelp.value), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_20$11, ["new" !== editing.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							type: "button",
							class: "button-link sl-ss-popdel",
							onClick: removeButton
						}, (0, vue.toDisplayString)(__props.s.removeShort), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", _hoisted_21$11, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: close
						}, (0, vue.toDisplayString)(__props.s.cancel), 1), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							disabled: !valid.value,
							onClick: done
						}, (0, vue.toDisplayString)(__props.s.done), 9, _hoisted_22$11)])])
					], 44, _hoisted_8$12)) : (0, vue.createCommentVNode)("", true)
				], 512)]);
			};
		}
	};
	// src/vue/admin-sport-setup/components/GameStructureCard.vue
	var _hoisted_1$14 = { class: "postbox sl-ss-card" };
	var _hoisted_2$14 = { class: "postbox-header" };
	var _hoisted_3$14 = { class: "hndle" };
	var _hoisted_4$14 = {
		key: 0,
		class: "sl-ss-hact"
	};
	var _hoisted_5$13 = ["aria-label", "title"];
	var _hoisted_6$13 = { class: "inside sl-ss-inside" };
	var _hoisted_7$12 = { class: "sl-ss-lr" };
	var _hoisted_8$11 = {
		class: "sl-ss-lrl",
		for: "sl-ss-periods"
	};
	var _hoisted_9$11 = { class: "sl-ss-lrc" };
	var _hoisted_10$11 = { class: "sl-ss-help" };
	var _hoisted_11$11 = { class: "sl-ss-lr" };
	var _hoisted_12$11 = {
		class: "sl-ss-lrl",
		for: "sl-ss-plen"
	};
	var _hoisted_13$11 = { class: "sl-ss-lrc" };
	var _hoisted_14$11 = { class: "sl-ss-unit" };
	var _hoisted_15$11 = { class: "sl-ss-help" };
	var _hoisted_16$11 = { class: "sl-ss-lr sl-ss-lr--stack" };
	var _hoisted_17$11 = {
		id: "sl-ss-clock",
		class: "sl-ss-lrl"
	};
	var _hoisted_18$10 = { class: "sl-ss-lrc" };
	var _hoisted_19$10 = {
		class: "sl-tgc sl-ss-tgc",
		role: "radiogroup",
		"aria-labelledby": "sl-ss-clock"
	};
	var _hoisted_20$10 = ["data-label"];
	var _hoisted_21$10 = ["value"];
	var _hoisted_22$10 = {
		key: 0,
		class: "sl-ss-help is-error",
		role: "alert"
	};
	var _hoisted_23$9 = {
		key: 1,
		class: "sl-ss-help"
	};
	var _hoisted_24$9 = { class: "sl-ss-lr" };
	var _hoisted_25$9 = { class: "sl-ss-lrl" };
	var _hoisted_26$9 = { class: "sl-ss-lrc" };
	var _hoisted_27$8 = ["aria-checked"];
	var _hoisted_28$8 = {
		key: 0,
		class: "sl-ss-otlen"
	};
	var _hoisted_29$8 = { for: "sl-ss-otlen" };
	var _hoisted_30$7 = { class: "sl-ss-unit" };
	var _hoisted_31$7 = { class: "sl-ss-help" };
	var _hoisted_32$6 = { class: "sl-ss-lr" };
	var _hoisted_33$6 = { class: "sl-ss-lrl" };
	var _hoisted_34$6 = { class: "sl-ss-lrc" };
	var _hoisted_35$6 = ["aria-checked"];
	var _sfc_main$14 = {
		__name: "GameStructureCard",
		props: {
			config: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			},
			preset: {
				type: Object,
				default: null
			},
			sportTitle: {
				type: String,
				default: ""
			},
			format: {
				type: Object,
				default: () => ({})
			},
			eventTypes: {
				type: Array,
				default: () => []
			}
		},
		setup(__props) {
			/**
			* Game structure (board 5): periods + the overtime and shootout switches; on a timed format also the period
			* length, the clock and the overtime length (0.15.0 L6f), which go into `config.format`.
			* Stored as `num_of_periods` (string) and the inverse flags `overtimes_hide` / `penalty_hide` ('' | 'hide').
			*/
			const props = __props;
			const periods = (0, vue.computed)({
				get: () => props.config.num_of_periods,
				set: (value) => {
					props.config.num_of_periods = String(value ?? "");
				}
			});
			const overtime = (0, vue.computed)({
				get: () => "hide" !== props.config.overtimes_hide,
				set: (on) => {
					props.config.overtimes_hide = on ? "" : "hide";
				}
			});
			const shootout = (0, vue.computed)({
				get: () => "hide" !== props.config.penalty_hide,
				set: (on) => {
					props.config.penalty_hide = on ? "" : "hide";
				}
			});
			const base = (0, vue.computed)(() => {
				const stored = props.config.format;
				return stored && "object" === typeof stored && Object.keys(stored).length ? stored : props.format;
			});
			const timed = (0, vue.computed)(() => "timed" === (base.value?.type || "timed"));
			function setFormat(part, key, value) {
				if (base.value?.[part]?.[key] === value) return;
				const format = JSON.parse(JSON.stringify(base.value || {}));
				format[part] = {
					...format[part] || {},
					[key]: value
				};
				props.config.format = format;
			}
			const toMinutes = (seconds) => Math.round((Number(seconds) || 0) / 6) / 10;
			const toSeconds = (minutes) => Math.min(7200, Math.max(0, Math.round((Number(minutes) || 0) * 60)));
			const periodLength = (0, vue.computed)({
				get: () => toMinutes(base.value?.periods?.length_sec),
				set: (value) => setFormat("periods", "length_sec", toSeconds(value))
			});
			const overtimeLength = (0, vue.computed)({
				get: () => toMinutes(base.value?.overtime?.length_sec),
				set: (value) => setFormat("overtime", "length_sec", toSeconds(value))
			});
			const clock = (0, vue.computed)({
				get: () => ["down", "up"].includes(base.value?.periods?.clock) ? base.value.periods.clock : "none",
				set: (value) => setFormat("periods", "clock", value)
			});
			const clockOptions = (0, vue.computed)(() => [
				{
					value: "down",
					label: props.s.clockDown
				},
				{
					value: "up",
					label: props.s.clockUp
				},
				{
					value: "none",
					label: props.s.clockNone
				}
			]);
			const clockError = (0, vue.computed)(() => "down" === clock.value && !base.value?.periods?.length_sec);
			function usePreset() {
				periods.value = props.preset.num_of_periods || props.config.num_of_periods;
				shootout.value = "hide" !== props.preset.penalty_hide;
				const format = props.preset.format;
				if (timed.value && "timed" === format?.type) {
					setFormat("periods", "length_sec", toSeconds((Number(format.periods?.length_sec) || 0) / 60));
					setFormat("periods", "clock", format.periods?.clock || "none");
					setFormat("overtime", "length_sec", toSeconds((Number(format.overtime?.length_sec) || 0) / 60));
				}
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$14, [(0, vue.createElementVNode)("div", _hoisted_2$14, [(0, vue.createElementVNode)("h2", _hoisted_3$14, [(0, vue.createVNode)(_sfc_main$18, {
					class: "sl-ss-hicon",
					name: "clock",
					size: 20
				}), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.gameStructure), 1)]), __props.preset ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_4$14, [(0, vue.createElementVNode)("button", {
					type: "button",
					class: "button-link sl-ss-uselink",
					"aria-label": __props.s.useValues(__props.sportTitle),
					title: __props.s.useValues(__props.sportTitle),
					onClick: usePreset
				}, [_cache[6] || (_cache[6] = (0, vue.createElementVNode)("span", {
					class: "dashicons dashicons-update",
					"aria-hidden": "true"
				}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.usePreset), 1)], 8, _hoisted_5$13)])) : (0, vue.createCommentVNode)("", true)]), (0, vue.createElementVNode)("div", _hoisted_6$13, [
					(0, vue.createElementVNode)("div", _hoisted_7$12, [(0, vue.createElementVNode)("label", _hoisted_8$11, (0, vue.toDisplayString)(__props.s.periods), 1), (0, vue.createElementVNode)("div", _hoisted_9$11, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-ss-periods",
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => periods.value = $event),
						type: "number",
						min: "1",
						max: "20",
						class: "sl-ss-num"
					}, null, 512), [[vue.vModelText, periods.value]]), (0, vue.createElementVNode)("p", _hoisted_10$11, (0, vue.toDisplayString)(__props.s.periodsHelp), 1)])]),
					timed.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("div", _hoisted_11$11, [(0, vue.createElementVNode)("label", _hoisted_12$11, (0, vue.toDisplayString)(__props.s.periodLength), 1), (0, vue.createElementVNode)("div", _hoisted_13$11, [(0, vue.createElementVNode)("span", _hoisted_14$11, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-ss-plen",
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => periodLength.value = $event),
						type: "number",
						min: "0",
						max: "120",
						class: "sl-ss-num"
					}, null, 512), [[
						vue.vModelText,
						periodLength.value,
						void 0,
						{ lazy: true }
					]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.minutes), 1)]), (0, vue.createElementVNode)("p", _hoisted_15$11, (0, vue.toDisplayString)(__props.s.periodLengthHelp), 1)])]), (0, vue.createElementVNode)("div", _hoisted_16$11, [(0, vue.createElementVNode)("span", _hoisted_17$11, (0, vue.toDisplayString)(__props.s.clock), 1), (0, vue.createElementVNode)("div", _hoisted_18$10, [(0, vue.createElementVNode)("div", _hoisted_19$10, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(clockOptions.value, (option) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: option.value,
							class: "sl-tgc__plain",
							"data-label": option.label
						}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => clock.value = $event),
							type: "radio",
							name: "sl-ss-clock",
							value: option.value
						}, null, 8, _hoisted_21$10), [[vue.vModelRadio, clock.value]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)], 8, _hoisted_20$10);
					}), 128))]), clockError.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_22$10, (0, vue.toDisplayString)(__props.s.clockNeedsLength), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_23$9, (0, vue.toDisplayString)(__props.s.clockHelp), 1))])])], 64)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_24$9, [(0, vue.createElementVNode)("span", _hoisted_25$9, (0, vue.toDisplayString)(__props.s.overtime), 1), (0, vue.createElementVNode)("div", _hoisted_26$9, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: (0, vue.normalizeClass)(["sl-ss-switch", { "is-on": overtime.value }]),
						role: "switch",
						"aria-checked": overtime.value ? "true" : "false",
						onClick: _cache[3] || (_cache[3] = ($event) => overtime.value = !overtime.value)
					}, [_cache[7] || (_cache[7] = (0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.overtimeSwitch), 1)], 10, _hoisted_27$8), timed.value && overtime.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_28$8, [
						(0, vue.createElementVNode)("label", _hoisted_29$8, (0, vue.toDisplayString)(__props.s.overtimeLength), 1),
						(0, vue.createElementVNode)("span", _hoisted_30$7, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-ss-otlen",
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => overtimeLength.value = $event),
							type: "number",
							min: "0",
							max: "120",
							class: "sl-ss-num"
						}, null, 512), [[
							vue.vModelText,
							overtimeLength.value,
							void 0,
							{ lazy: true }
						]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.minutes), 1)]),
						(0, vue.createElementVNode)("p", _hoisted_31$7, (0, vue.toDisplayString)(__props.s.overtimeLengthHelp), 1)
					])) : (0, vue.createCommentVNode)("", true)])]),
					(0, vue.createElementVNode)("div", _hoisted_32$6, [(0, vue.createElementVNode)("span", _hoisted_33$6, (0, vue.toDisplayString)(__props.s.shootout), 1), (0, vue.createElementVNode)("div", _hoisted_34$6, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: (0, vue.normalizeClass)(["sl-ss-switch", { "is-on": shootout.value }]),
						role: "switch",
						"aria-checked": shootout.value ? "true" : "false",
						onClick: _cache[5] || (_cache[5] = ($event) => shootout.value = !shootout.value)
					}, [_cache[8] || (_cache[8] = (0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.shootoutSwitch), 1)], 10, _hoisted_35$6)])]),
					(0, vue.createVNode)(_sfc_main$15, {
						config: __props.config,
						s: __props.s,
						format: __props.format,
						"event-types": __props.eventTypes
					}, null, 8, [
						"config",
						"s",
						"format",
						"event-types"
					])
				])]);
			};
		}
	};
	// src/vue/admin-sport-setup/components/SportTab.vue
	var _hoisted_1$13 = { class: "sl-ss-tabbody" };
	var _hoisted_2$13 = { class: "sl-ss-top" };
	var _hoisted_3$13 = {
		key: 0,
		class: "postbox sl-ss-card sl-ss-sportcard"
	};
	var _hoisted_4$13 = { class: "inside" };
	var _hoisted_5$12 = { class: "sl-ss-sportpick" };
	var _hoisted_6$12 = { class: "sl-ss-itile is-lg" };
	var _hoisted_7$11 = { class: "sl-ss-spn" };
	var _hoisted_8$10 = { class: "sl-ss-field" };
	var _hoisted_9$10 = {
		class: "sl-ss-lab",
		for: "sl-ss-sport"
	};
	var _hoisted_10$10 = {
		key: 0,
		class: "sl-ss-preset"
	};
	var _hoisted_11$10 = { class: "sl-ss-presetd" };
	var _hoisted_12$10 = {
		key: 1,
		class: "postbox sl-ss-card"
	};
	var _hoisted_13$10 = { class: "postbox-header" };
	var _hoisted_14$10 = { class: "hndle" };
	var _hoisted_15$10 = { class: "inside" };
	var _hoisted_16$10 = { class: "sl-ss-ldesc" };
	var _hoisted_17$10 = { class: "sl-ss-choices" };
	var _hoisted_18$9 = ["onClick"];
	var _hoisted_19$9 = { class: "sl-ss-itile" };
	var _hoisted_20$9 = { class: "sl-ss-ct" };
	var _hoisted_21$9 = { class: "sl-ss-cn" };
	var _hoisted_22$9 = { class: "sl-ss-cd" };
	var _hoisted_23$8 = { class: "sl-ss-h2" };
	var _hoisted_24$8 = { class: "sl-ss-h2d" };
	var _hoisted_25$8 = { class: "sl-ss-split" };
	var _hoisted_26$8 = { class: "sl-ss-h2" };
	var _hoisted_27$7 = { class: "sl-ss-h2d" };
	var _hoisted_28$7 = { class: "sl-ss-grid" };
	var _hoisted_29$7 = { class: "sl-ss-foot" };
	var _sfc_main$13 = {
		__name: "SportTab",
		props: {
			config: {
				type: Object,
				required: true
			},
			sports: {
				type: Array,
				required: true
			},
			presets: {
				type: Object,
				required: true
			},
			format: {
				type: Object,
				default: () => ({})
			},
			eventTypes: {
				type: Array,
				default: () => []
			},
			s: {
				type: Object,
				required: true
			}
		},
		emits: [
			"load-preset",
			"choose",
			"use-list"
		],
		setup(__props, { emit: __emit }) {
			/**
			* Sport Setup > Sport tab (board 5e): the sport and game structure on top, then every Configurator
			* list in a fixed slot - an empty list stays where it is, with suggested items and its add row.
			* `config` is the app's reactive Sport-tab state; cards edit it in place, the app saves it.
			*/
			const props = __props;
			const emit = __emit;
			const selectedSport = (0, vue.computed)({
				get: () => props.sports.find((sport) => sport.slug === props.config.sport) || null,
				set: (sport) => {
					props.config.sport = sport ? sport.slug : "";
				}
			});
			const sportTitle = (0, vue.computed)(() => selectedSport.value?.title || "");
			const preset = (0, vue.computed)(() => props.presets[props.config.sport] || null);
			const sportFacts = (0, vue.computed)(() => {
				const facts = [props.s.periodsFact(Number(props.config.num_of_periods) || 0)];
				if ("hide" !== props.config.overtimes_hide) facts.push(props.s.overtimeFact);
				if ("hide" !== props.config.penalty_hide) facts.push(props.s.shootoutFact);
				return facts.join(" · ");
			});
			const presetList = (listKey) => preset.value?.[listKey] || [];
			function suggestions(listKey) {
				const fromPreset = presetList(listKey);
				if (fromPreset.length) return fromPreset.map((item) => "string" === typeof item ? {
					name: item,
					abbr: ""
				} : {
					name: item.name,
					abbr: item.abbr || "",
					color: item.color || ""
				});
				return (props.s.examples[listKey] || []).map((name) => ({
					name,
					abbr: ""
				}));
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$13, [
					(0, vue.createElementVNode)("div", _hoisted_2$13, [__props.config.sport ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_3$13, [(0, vue.createElementVNode)("div", _hoisted_4$13, [(0, vue.createElementVNode)("div", _hoisted_5$12, [
						(0, vue.createElementVNode)("span", _hoisted_6$12, [(0, vue.createVNode)(_sfc_main$18, {
							name: __props.config.sport,
							size: 28
						}, null, 8, ["name"])]),
						(0, vue.createElementVNode)("div", _hoisted_7$11, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(sportTitle.value), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(sportFacts.value), 1)]),
						(0, vue.createElementVNode)("div", _hoisted_8$10, [(0, vue.createElementVNode)("label", _hoisted_9$10, (0, vue.toDisplayString)(__props.s.sport), 1), (0, vue.createVNode)((0, vue.unref)(script), {
							id: "sl-ss-sport",
							modelValue: selectedSport.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedSport.value = $event),
							options: __props.sports,
							"track-by": "slug",
							label: "title",
							searchable: false,
							"allow-empty": false,
							"show-labels": false
						}, null, 8, ["modelValue", "options"])])
					]), preset.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_10$10, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("load-preset", __props.config.sport))
					}, (0, vue.toDisplayString)(__props.s.loadPreset(sportTitle.value)), 1), (0, vue.createElementVNode)("p", _hoisted_11$10, (0, vue.toDisplayString)(__props.s.presetDesc), 1)])) : (0, vue.createCommentVNode)("", true)])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_12$10, [(0, vue.createElementVNode)("div", _hoisted_13$10, [(0, vue.createElementVNode)("h2", _hoisted_14$10, (0, vue.toDisplayString)(__props.s.chooseSport), 1)]), (0, vue.createElementVNode)("div", _hoisted_15$10, [(0, vue.createElementVNode)("p", _hoisted_16$10, (0, vue.toDisplayString)(__props.s.chooseSportDesc), 1), (0, vue.createElementVNode)("div", _hoisted_17$10, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.sports, (sport) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: sport.slug,
							type: "button",
							class: "sl-ss-choice",
							onClick: ($event) => emit("choose", sport.slug)
						}, [(0, vue.createElementVNode)("span", _hoisted_19$9, [(0, vue.createVNode)(_sfc_main$18, { name: sport.slug }, null, 8, ["name"])]), (0, vue.createElementVNode)("span", _hoisted_20$9, [(0, vue.createElementVNode)("span", _hoisted_21$9, (0, vue.toDisplayString)(sport.title), 1), (0, vue.createElementVNode)("span", _hoisted_22$9, (0, vue.toDisplayString)(__props.presets[sport.slug]?.num_of_periods ? __props.s.periodsFact(Number(__props.presets[sport.slug].num_of_periods)) : __props.s.ownSport), 1)])], 8, _hoisted_18$9);
					}), 128))])])])), (0, vue.createVNode)(_sfc_main$14, {
						config: __props.config,
						s: __props.s,
						preset: preset.value,
						"sport-title": sportTitle.value,
						format: __props.format,
						"event-types": __props.eventTypes
					}, null, 8, [
						"config",
						"s",
						"preset",
						"sport-title",
						"format",
						"event-types"
					])]),
					(0, vue.createElementVNode)("h2", _hoisted_23$8, (0, vue.toDisplayString)(__props.s.players), 1),
					(0, vue.createElementVNode)("p", _hoisted_24$8, (0, vue.toDisplayString)(__props.s.playersDesc), 1),
					(0, vue.createElementVNode)("div", _hoisted_25$8, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(PLAYER_COLUMNS), (column, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: index,
							class: "sl-ss-stack"
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(column, (listKey) => {
							return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$16, {
								key: listKey,
								modelValue: __props.config[listKey],
								"onUpdate:modelValue": ($event) => __props.config[listKey] = $event,
								"list-key": listKey,
								labels: __props.s.lists[listKey],
								s: __props.s,
								"preset-list": presetList(listKey),
								suggestions: suggestions(listKey),
								"sport-title": sportTitle.value,
								onUsePreset: ($event) => emit("use-list", listKey)
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"list-key",
								"labels",
								"s",
								"preset-list",
								"suggestions",
								"sport-title",
								"onUsePreset"
							]);
						}), 128))]);
					}), 128))]),
					(0, vue.createElementVNode)("h2", _hoisted_26$8, (0, vue.toDisplayString)(__props.s.people), 1),
					(0, vue.createElementVNode)("p", _hoisted_27$7, (0, vue.toDisplayString)(__props.s.peopleDesc), 1),
					(0, vue.createElementVNode)("div", _hoisted_28$7, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(OTHER_LISTS), (listKey) => {
						return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$16, {
							key: listKey,
							modelValue: __props.config[listKey],
							"onUpdate:modelValue": ($event) => __props.config[listKey] = $event,
							"list-key": listKey,
							labels: __props.s.lists[listKey],
							s: __props.s,
							"preset-list": presetList(listKey),
							suggestions: suggestions(listKey),
							"sport-title": sportTitle.value,
							onUsePreset: ($event) => emit("use-list", listKey)
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"list-key",
							"labels",
							"s",
							"preset-list",
							"suggestions",
							"sport-title",
							"onUsePreset"
						]);
					}), 128))]),
					(0, vue.createElementVNode)("p", _hoisted_29$7, (0, vue.toDisplayString)(__props.s.idFoot), 1)
				]);
			};
		}
	};
	// src/vue/admin-sport-setup/helpers/stats.js
	/**
	* Sport Setup > Stats tab helpers (boards 5f / 5g, 0.15.0 Phase 5.4b).
	*
	* Stored shapes (`Sports_Leagues_Player_Stats::get_stat_options()`):
	* - stat group: `{ id, name, type: 'custom' | 'roster', roles: [] }` - custom roles are position IDs + "--no--",
	*   roster roles are roster group IDs (older setups, kept as they are);
	* - game / season stat: `{ id, type, name, abbr, visibility: '' | 'hidden', groups: [ group IDs ], ... }`.
	*   A stat with no groups is in no group - as the old editor and the player templates read it
	*   (`player-stats.php`, `player-total-stats.php`, and the `--v2` game + team templates since SL-BUG-063).
	*
	* IDs are compared as strings: a stat added on this screen has a "new-N" ID until Save, when the server
	* gives it the next free number (`sanitize_stat_options()`); references to it carry "new-N" too.
	*/
	/** Position "ID" for players without a position. */
	var NO_POSITION = "--no--";
	/** Types that are entered for each game: their table column holds game data. */
	var ENTERED_TYPES = ["simple", "time"];
	/** Reference fields per list, and the list each one points into. */
	var REF_FIELDS = {
		columns_game: {
			field_1: "columns_game",
			field_2: "columns_game",
			field_3: "columns_game"
		},
		columns_season: {
			game_field_id: "columns_game",
			field_1: "columns_season",
			field_2: "columns_season",
			field_3: "columns_season"
		}
	};
	/** Add Stat type cards per list (board 5g). "fromGame" is stored as `simple`, or `time` for a time game stat. */
	var ADD_TYPES = {
		columns_game: [
			"simple",
			"time",
			"calculated",
			"composed"
		],
		columns_season: [
			"fromGame",
			"played",
			"calculated",
			"composed"
		]
	};
	/**
	* A stat ID or reference as a string key ('' for none).
	*
	* @param {*} id ID or reference.
	* @returns {string} Key.
	*/
	var idKey = (id) => null === id || void 0 === id || 0 === id || "0" === id ? "" : String(id);
	/**
	* Next "new-N" ID for a stat added on this screen (unique over both lists).
	*
	* @param {object} stats `{ columns_game, columns_season }`.
	* @returns {string} ID.
	*/
	function newStatId(stats) {
		const used = [...stats.columns_game || [], ...stats.columns_season || []].map((stat) => /^new-(\d+)$/.exec(String(stat.id))).filter(Boolean).map((match) => Number(match[1]));
		return `new-${used.length ? Math.max(...used) + 1 : 1}`;
	}
	/**
	* Fields of a new stat, as the old Player Stats screen created them.
	*
	* @param {string} listKey "columns_game" or "columns_season".
	* @param {string} type    Stored type.
	* @returns {object} Stat without ID, name or groups.
	*/
	function blankStat(listKey, type) {
		const base = {
			type,
			abbr: "",
			visibility: ""
		};
		switch (type) {
			case "calculated": return {
				...base,
				field_1: "",
				field_2: "",
				calc: "",
				digits: "",
				prefix: "",
				postfix: ""
			};
			case "composed": return {
				...base,
				field_1: "",
				field_2: "",
				field_3: "",
				separator: "/"
			};
			case "played": return base;
			case "time": return "columns_season" === listKey ? {
				...base,
				game_field_id: "",
				result: "sum"
			} : base;
			default: return "columns_season" === listKey ? {
				...base,
				game_field_id: "",
				result: "sum",
				prefix: "",
				postfix: "",
				digits: ""
			} : {
				...base,
				prefix: "",
				postfix: "",
				digits: ""
			};
		}
	}
	/**
	* Stats that read a stat: calculated / composed stats of the same list, and season stats counted from a game stat.
	*
	* @param {object} stats   `{ columns_game, columns_season }`.
	* @param {string} listKey List of the stat.
	* @param {*}      id      Stat ID.
	* @returns {Array<{ stat: object, listKey: string }>} Users.
	*/
	function statUsers(stats, listKey, id) {
		const key = idKey(id);
		const users = [];
		Object.entries(REF_FIELDS).forEach(([userList, fields]) => {
			(stats[userList] || []).forEach((other) => {
				if (Object.entries(fields).some(([field, target]) => target === listKey && idKey(other[field]) === key) && !(userList === listKey && idKey(other.id) === key)) users.push({
					stat: other,
					listKey: userList
				});
			});
		});
		return users;
	}
	/**
	* Is a stat in a group?
	*
	* @param {object} stat    Stat.
	* @param {string} groupId Group ID.
	* @returns {boolean} In the group.
	*/
	function inGroup(stat, groupId) {
		return (stat.groups || []).map(String).includes(String(groupId));
	}
	/**
	* Badge of a stat's type: CSS modifier + the key of its label / title in the strings.
	* A season stat summed from a game stat reads "From game".
	*
	* @param {object} stat    Stat.
	* @param {string} listKey "columns_game" or "columns_season".
	* @returns {{ mod: string, key: string }} Badge.
	*/
	function typeBadge(stat, listKey) {
		const seasonFromGame = "columns_season" === listKey && ENTERED_TYPES.includes(stat.type);
		return {
			mod: {
				simple: "s",
				time: "t",
				calculated: "c",
				composed: "m",
				played: "p"
			}[stat.type] || "s",
			key: seasonFromGame ? "fromGame" : stat.type
		};
	}
	/**
	* Move the rows of one group's list to their new order, leaving every other stat where it is: the
	* order is one order across all groups (board 5f footer).
	*
	* @param {Array} all     The whole list.
	* @param {Array} ordered The group's rows in their new order (same objects as in `all`).
	* @returns {Array} New whole list.
	*/
	function mergeOrder(all, ordered) {
		const moved = new Set(ordered);
		const slots = [];
		all.forEach((item, index) => {
			if (moved.has(item)) slots.push(index);
		});
		const next = all.slice();
		slots.forEach((slot, i) => {
			next[slot] = ordered[i];
		});
		return next;
	}
	var sampleSeed = (stat) => Number(String(stat.id).replace(/\D/g, "")) || 1;
	var toNumber = (value) => {
		const number = parseFloat(String(value).replace(":", "."));
		return Number.isFinite(number) ? number : 0;
	};
	/**
	* Number in a stat's format: digits, prefix and postfix.
	*
	* @param {number} value  Value.
	* @param {object} stat   Stat.
	* @param {number} digits Digits when the stat sets none.
	* @returns {string} Formatted value.
	*/
	function formatNumber(value, stat, digits) {
		const places = "" !== (stat.digits ?? "") ? Number(stat.digits) : digits;
		return `${stat.prefix || ""}${value.toFixed(places)}${stat.postfix || ""}`;
	}
	/**
	* Two stats combined by a calculated stat's rule.
	*
	* @param {object} stat Calculated stat.
	* @param {number} a    First value.
	* @param {number} b    Second value.
	* @returns {string} Value.
	*/
	function calculate$1(stat, a, b) {
		switch (stat.calc) {
			case "sum": return formatNumber(a + b, stat, 0);
			case "difference": return formatNumber(a - b, stat, 0);
			case "ratio_pr": return formatNumber(Math.max(a, b) ? 100 * Math.min(a, b) / Math.max(a, b) : 0, stat, 1);
			default: return formatNumber(b ? a / b : 0, stat, 1);
		}
	}
	/**
	* Sample game value of a stat for sample player 0 or 1 (calculated + composed stats follow their sources).
	*
	* @param {object} stat   Game stat.
	* @param {number} player 0 or 1.
	* @param {Map}    byId   Game stats by ID.
	* @param {number} depth  Recursion guard.
	* @returns {string} Value.
	*/
	function sampleGameValue(stat, player, byId, depth = 0) {
		if (!stat || depth > 4) return "0";
		const source = (key) => sampleGameValue(byId.get(idKey(stat[key])), player, byId, depth + 1);
		switch (stat.type) {
			case "time": return `${34 - player * 12}:${String(sampleSeed(stat) * 7 % 60).padStart(2, "0")}`;
			case "calculated": return calculate$1(stat, toNumber(source("field_1")), toNumber(source("field_2")));
			case "composed": return [
				"field_1",
				"field_2",
				"field_3"
			].filter((key) => idKey(stat[key])).map(source).join(stat.separator || "");
			default: {
				const id = sampleSeed(stat);
				return `${stat.prefix || ""}${(id * 37 + player * 11) % 15 + (player ? 1 : 3)}${stat.postfix || ""}`;
			}
		}
	}
	/**
	* Sample season value of sample player 0 (16 games).
	*
	* @param {object} stat       Season stat.
	* @param {Map}    seasonById Season stats by ID.
	* @param {Map}    gameById   Game stats by ID.
	* @param {number} depth      Recursion guard.
	* @returns {string} Value.
	*/
	function sampleSeasonValue(stat, seasonById, gameById, depth = 0) {
		if (!stat || depth > 4) return "0";
		const source = (key) => sampleSeasonValue(seasonById.get(idKey(stat[key])), seasonById, gameById, depth + 1);
		switch (stat.type) {
			case "played": return "16";
			case "calculated": return calculate$1(stat, toNumber(source("field_1")), toNumber(source("field_2")));
			case "composed": return [
				"field_1",
				"field_2",
				"field_3"
			].filter((key) => idKey(stat[key])).map(source).join(stat.separator || "");
		}
		const base = Math.round(toNumber(sampleGameValue(gameById.get(idKey(stat.game_field_id)), 0, gameById)));
		const value = {
			average: base,
			min: Math.max(0, base - 3),
			max: base + 12
		}[stat.result] ?? base * 14 + 3;
		return "time" === stat.type ? `${value}:00` : `${stat.prefix || ""}${value}${stat.postfix || ""}`;
	}
	/**
	* Sample home / away values for the team stats bar preview.
	*
	* @param {string} name  Team stat name.
	* @param {number} index Row index.
	* @returns {Array} [ home, away ] as strings.
	*/
	function sampleTeamValues(name, index) {
		if (name.includes("%")) return [(40 + index * 7 % 15 + .3).toFixed(1), (36 + index * 5 % 13 + .8).toFixed(1)];
		return [String(10 + index * 13 % 37), String(8 + index * 17 % 31)];
	}
	// src/vue/admin-sport-setup/components/StatList.vue
	var _hoisted_1$12 = { class: "sl-st-lh" };
	var _hoisted_2$12 = { class: "sl-st-cnt" };
	var _hoisted_3$12 = { class: "sl-st-lhd" };
	var _hoisted_4$12 = { class: "sl-st-help" };
	var _hoisted_5$11 = ["aria-label", "aria-describedby"];
	var _hoisted_6$11 = ["id"];
	var _hoisted_7$10 = ["title"];
	var _hoisted_8$9 = {
		key: 0,
		class: "sl-st-emptyb"
	};
	var _hoisted_9$9 = { class: "sl-st-empty-t" };
	var _hoisted_10$9 = { class: "sl-st-empty-d" };
	var _hoisted_11$9 = { class: "sl-st-empty-a" };
	var _hoisted_12$9 = ["aria-expanded"];
	var _hoisted_13$9 = [
		"checked",
		"aria-label",
		"onChange"
	];
	var _hoisted_14$9 = ["aria-label"];
	var _hoisted_15$9 = ["title"];
	var _hoisted_16$9 = {
		key: 0,
		class: "sl-ss-ab"
	};
	var _hoisted_17$9 = ["title"];
	var _hoisted_18$8 = { class: "sl-st-nm" };
	var _hoisted_19$8 = { class: "sl-st-nmt" };
	var _hoisted_20$8 = ["title"];
	var _hoisted_21$8 = ["title"];
	var _hoisted_22$8 = {
		key: 2,
		class: "sl-st-out"
	};
	var _hoisted_23$7 = {
		key: 3,
		class: "sl-st-f"
	};
	var _hoisted_24$7 = {
		key: 4,
		class: "sl-st-fo"
	};
	var _hoisted_25$7 = [
		"title",
		"aria-pressed",
		"onClick"
	];
	var _hoisted_26$7 = { class: "sl-st-fo" };
	var _hoisted_27$6 = { class: "sl-st-ra" };
	var _hoisted_28$6 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_29$6 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_30$6 = ["aria-expanded", "onClick"];
	var _hoisted_31$6 = [
		"aria-label",
		"title",
		"aria-expanded",
		"onClick"
	];
	var _hoisted_32$5 = {
		key: 0,
		class: "sl-st-popw is-line"
	};
	var _hoisted_33$5 = ["aria-label", "onKeydown"];
	var _hoisted_34$5 = { class: "sl-st-delq" };
	var _hoisted_35$5 = ["onClick"];
	var _hoisted_36$5 = {
		key: 1,
		class: "sl-st-popw"
	};
	var _hoisted_37$5 = ["aria-labelledby", "onKeydown"];
	var _hoisted_38$5 = ["id"];
	var _hoisted_39$5 = { class: "sl-st-pop-b" };
	var _hoisted_40$5 = { key: 0 };
	var _hoisted_41$5 = { class: "sl-st-pop-f" };
	var _hoisted_42$5 = ["onClick"];
	var _hoisted_43$5 = {
		key: 1,
		class: "sl-st-fold"
	};
	var _hoisted_44$5 = ["aria-expanded"];
	var _hoisted_45$5 = ["title"];
	var _hoisted_46$5 = {
		key: 0,
		class: "sl-ss-ab"
	};
	var _hoisted_47$5 = ["title"];
	var _hoisted_48$5 = { class: "sl-st-nm" };
	var _hoisted_49$5 = { class: "sl-st-nmt" };
	var _hoisted_50$5 = ["title"];
	var _hoisted_51$5 = {
		key: 0,
		class: "sl-st-used"
	};
	var _hoisted_52$5 = { class: "sl-st-ra" };
	var _hoisted_53$5 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_54$5 = {
		key: 2,
		class: "sl-st-ladd"
	};
	var _hoisted_55$5 = ["aria-expanded"];
	var _hoisted_56$5 = {
		key: 3,
		class: "sl-st-pickw"
	};
	var _hoisted_57$5 = ["aria-label"];
	var _hoisted_58$5 = { class: "sl-st-pick-h" };
	var _hoisted_59$5 = { class: "sl-st-pick-s" };
	var _hoisted_60$4 = ["for"];
	var _hoisted_61$4 = ["id", "placeholder"];
	var _hoisted_62$4 = { class: "sl-st-pick-l" };
	var _hoisted_63$4 = {
		key: 0,
		class: "sl-st-pick-none"
	};
	var _hoisted_64$4 = {
		key: 1,
		class: "sl-st-pick-none"
	};
	var _hoisted_65$4 = { class: "sl-st-pick-g" };
	var _hoisted_66$4 = ["value"];
	var _hoisted_67$4 = {
		key: 0,
		class: "sl-ss-ab"
	};
	var _hoisted_68$3 = {
		key: 1,
		class: "sl-st-noab"
	};
	var _hoisted_69$2 = { class: "sl-st-pick-f" };
	var _hoisted_70$2 = ["disabled"];
	var _sfc_main$12 = {
		__name: "StatList",
		props: {
			listKey: {
				type: String,
				required: true
			},
			stats: {
				type: Object,
				required: true
			},
			group: {
				type: Object,
				required: true
			},
			groupName: {
				type: String,
				required: true
			},
			groupNames: {
				type: Object,
				required: true
			},
			outIds: {
				type: Array,
				default: () => []
			},
			withData: {
				type: Set,
				required: true
			},
			highlight: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			}
		},
		emits: [
			"toggle",
			"source",
			"pick",
			"add",
			"edit",
			"delete"
		],
		setup(__props, { emit: __emit }) {
			/**
			* One player stat list of the open stat group (board 5f): game stats or season stats.
			*
			* Rows = the list's stats in the group, plus the ones unticked here since the tab opened (kept as
			* "not in this group" so a misclick is one click back). Drag changes the one order every group shares.
			* Hidden stats go into "Hidden in every group (N)": hide = every table, untick = this group only.
			*/
			const props = __props;
			const emit = __emit;
			const st = props.s.st;
			const labels = (0, vue.computed)(() => st.lists[props.listKey]);
			const isGame = (0, vue.computed)(() => "columns_game" === props.listKey);
			const list = (0, vue.computed)(() => props.stats[props.listKey] || []);
			const byId = (0, vue.computed)(() => new Map(list.value.map((stat) => [idKey(stat.id), stat])));
			const gameById = (0, vue.computed)(() => new Map((props.stats.columns_game || []).map((stat) => [idKey(stat.id), stat])));
			const isMember = (stat) => inGroup(stat, props.group.id);
			const groupRows = (0, vue.computed)(() => list.value.filter((stat) => isMember(stat) || props.outIds.includes(idKey(stat.id))));
			const shownRows = (0, vue.computed)(() => groupRows.value.filter((stat) => "hidden" !== stat.visibility));
			const hiddenRows = (0, vue.computed)(() => groupRows.value.filter((stat) => "hidden" === stat.visibility && isMember(stat)));
			const memberCount = (0, vue.computed)(() => groupRows.value.filter(isMember).length);
			const hasAbbr = (0, vue.computed)(() => groupRows.value.some((stat) => stat.abbr));
			const isEmpty = (0, vue.computed)(() => !shownRows.value.length && !hiddenRows.value.length);
			const isLocked = (stat) => isGame.value && ENTERED_TYPES.includes(stat.type) && props.withData.has(idKey(stat.id));
			const lockCount = (0, vue.computed)(() => groupRows.value.filter((stat) => isMember(stat) && isLocked(stat)).length);
			const orderedRows = (0, vue.computed)({
				get: () => shownRows.value,
				set: (ordered) => {
					props.stats[props.listKey] = mergeOrder(list.value, ordered);
				}
			});
			const OPS = {
				sum: "+",
				difference: "−",
				ratio: "÷",
				ratio_pr: "÷"
			};
			const abbrOf = (id) => {
				const stat = byId.value.get(idKey(id));
				return stat ? stat.abbr || stat.name : "?";
			};
			function formula(stat) {
				if ("calculated" === stat.type) {
					const parts = [
						{
							chip: true,
							v: abbrOf(stat.field_1)
						},
						{
							chip: false,
							v: OPS[stat.calc] || "÷"
						},
						{
							chip: true,
							v: abbrOf(stat.field_2)
						}
					];
					if ("ratio_pr" === stat.calc) parts.push({
						chip: false,
						v: "%"
					});
					return parts;
				}
				if ("composed" === stat.type) return [
					"field_1",
					"field_2",
					"field_3"
				].filter((key) => idKey(stat[key])).flatMap((key, i) => i ? [{
					chip: false,
					v: stat.separator || ""
				}, {
					chip: true,
					v: abbrOf(stat[key])
				}] : [{
					chip: true,
					v: abbrOf(stat[key])
				}]);
				return [];
			}
			function source(stat) {
				if (isGame.value || !ENTERED_TYPES.includes(stat.type)) return null;
				const game = gameById.value.get(idKey(stat.game_field_id));
				return {
					op: st.results[stat.result] || st.results.sum,
					abbr: game ? game.abbr || game.name : "?",
					name: game ? game.name : ""
				};
			}
			const rows = (0, vue.computed)(() => shownRows.value.map((stat) => {
				const key = idKey(stat.id);
				const member = isMember(stat);
				const linked = isGame.value ? props.highlight.game.includes(key) : props.highlight.season === key;
				return {
					stat,
					key,
					isNew: /^new-/.test(key),
					member,
					cls: ["sl-st-row", {
						"is-out": !member,
						"is-link": linked,
						"is-panel": panel.value.key === key
					}],
					badge: typeBadge(stat, props.listKey),
					formula: formula(stat),
					played: "played" === stat.type,
					source: source(stat),
					lock: isLocked(stat),
					users: statUsers(props.stats, props.listKey, stat.id)
				};
			}));
			const usedBy = (stat) => statUsers(props.stats, props.listKey, stat.id).map((user) => user.stat.abbr || user.stat.name).join(", ");
			const hiddenRowsView = (0, vue.computed)(() => hiddenRows.value.map((stat) => ({
				stat,
				badge: typeBadge(stat, props.listKey),
				usedBy: usedBy(stat)
			})));
			const foldOpen = (0, vue.ref)(false);
			function setHidden(stat, hidden) {
				stat.visibility = hidden ? "hidden" : "";
			}
			const panel = (0, vue.ref)({
				key: "",
				kind: ""
			});
			const panelEl = (0, vue.ref)(null);
			let panelTrigger = null;
			function openPanel(row) {
				if (panel.value.key === row.key) {
					closePanel();
					return;
				}
				panelTrigger = document.activeElement;
				let kind = "del";
				if (row.lock) kind = "lock";
				else if (row.users.length) kind = "used";
				panel.value = {
					key: row.key,
					kind
				};
				(0, vue.nextTick)(() => {
					(Array.isArray(panelEl.value) ? panelEl.value[0] : panelEl.value)?.focus();
				});
			}
			function closePanel() {
				panel.value = {
					key: "",
					kind: ""
				};
				panelTrigger?.focus?.();
				panelTrigger = null;
			}
			const statLabel = (stat) => stat.abbr ? `${stat.abbr} (${stat.name})` : stat.name;
			function userLabel(user) {
				const label = statLabel(user.stat);
				return "columns_game" === user.listKey ? st.aGameStat(label) : st.aSeasonStat(label);
			}
			function deleteText(row) {
				if (/^new-/.test(row.key)) return st.deleteNew;
				return isGame.value && ENTERED_TYPES.includes(row.stat.type) ? st.deleteEntered : st.deleteDerived;
			}
			function confirmDelete(stat) {
				panel.value = {
					key: "",
					kind: ""
				};
				panelTrigger = null;
				emit("delete", stat);
			}
			function hideFromPanel(stat) {
				setHidden(stat, true);
				panel.value = {
					key: "",
					kind: ""
				};
				panelTrigger = null;
			}
			const pickOpen = (0, vue.ref)(false);
			const search = (0, vue.ref)("");
			const picked = (0, vue.ref)([]);
			const searchInput = (0, vue.ref)(null);
			const candidates = (0, vue.computed)(() => list.value.filter((stat) => !isMember(stat)));
			const pickHasAbbr = (0, vue.computed)(() => candidates.value.some((stat) => stat.abbr));
			const pickSections = (0, vue.computed)(() => {
				const term = search.value.trim().toLowerCase();
				const seen = /* @__PURE__ */ new Set();
				const matches = (stat) => !term || `${stat.abbr} ${stat.name}`.toLowerCase().includes(term);
				const sections = (props.stats.stat_groups || []).filter((group) => String(group.id) !== String(props.group.id)).map((group) => {
					const stats = candidates.value.filter((stat) => {
						if (seen.has(stat) || !inGroup(stat, group.id)) return false;
						seen.add(stat);
						return matches(stat);
					});
					return {
						id: group.id,
						name: props.groupNames[group.id],
						stats
					};
				});
				sections.push({
					id: "--none--",
					name: st.inNoGroup,
					stats: candidates.value.filter((stat) => !seen.has(stat) && matches(stat))
				});
				return sections.filter((section) => section.stats.length);
			});
			function togglePick() {
				pickOpen.value = !pickOpen.value;
				search.value = "";
				picked.value = [];
				if (pickOpen.value) (0, vue.nextTick)(() => searchInput.value?.focus());
			}
			function applyPick() {
				emit("pick", picked.value.slice());
				pickOpen.value = false;
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)(["sl-st-list", { "is-noabbr": !hasAbbr.value }]) }, [
					(0, vue.createElementVNode)("div", _hoisted_1$12, [
						(0, vue.createElementVNode)("h3", null, (0, vue.toDisplayString)(labels.value.title), 1),
						(0, vue.createElementVNode)("span", _hoisted_2$12, (0, vue.toDisplayString)(memberCount.value), 1),
						(0, vue.createElementVNode)("span", _hoisted_3$12, (0, vue.toDisplayString)(labels.value.desc), 1),
						(0, vue.createElementVNode)("span", _hoisted_4$12, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-st-helpb",
							"aria-label": (0, vue.unref)(st).about(labels.value.title),
							"aria-describedby": "sl-st-help-" + __props.listKey
						}, [..._cache[8] || (_cache[8] = [(0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-editor-help",
							"aria-hidden": "true"
						}, null, -1)])], 8, _hoisted_5$11), (0, vue.createElementVNode)("span", {
							id: "sl-st-help-" + __props.listKey,
							class: "sl-st-tip",
							role: "tooltip"
						}, (0, vue.toDisplayString)(labels.value.help), 9, _hoisted_6$11)]),
						lockCount.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 0,
							class: "sl-st-lhl",
							title: (0, vue.unref)(st).withDataTitle
						}, [_cache[9] || (_cache[9] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-lock",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).withData(lockCount.value)), 1)], 8, _hoisted_7$10)) : (0, vue.createCommentVNode)("", true)
					]),
					isEmpty.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_8$9, [
						(0, vue.createElementVNode)("p", _hoisted_9$9, (0, vue.toDisplayString)(labels.value.emptyTitle), 1),
						(0, vue.createElementVNode)("p", _hoisted_10$9, (0, vue.toDisplayString)(labels.value.emptyText), 1),
						(0, vue.createElementVNode)("div", _hoisted_11$9, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: _cache[0] || (_cache[0] = ($event) => emit("add"))
						}, [_cache[10] || (_cache[10] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-plus-alt2",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).addStat), 1)]), candidates.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							type: "button",
							class: "button-link",
							"aria-expanded": pickOpen.value ? "true" : "false",
							onClick: togglePick
						}, [_cache[11] || (_cache[11] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-yes",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).addExisting), 1)], 8, _hoisted_12$9)) : (0, vue.createCommentVNode)("", true)])
					])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createVNode)((0, vue.unref)(lo), {
						modelValue: orderedRows.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => orderedRows.value = $event),
						animation: 150,
						handle: ".sl-st-drag",
						"aria-label": labels.value.title
					}, {
						default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (row) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: row.stat.id,
								class: "sl-st-item"
							}, [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(row.cls) }, [
								(0, vue.createElementVNode)("input", {
									type: "checkbox",
									class: "sl-st-tick",
									checked: row.member,
									"aria-label": row.member ? (0, vue.unref)(st).tickRemove(row.stat.name, __props.groupName) : (0, vue.unref)(st).tickAdd(row.stat.name, __props.groupName),
									onChange: ($event) => emit("toggle", row.stat)
								}, null, 40, _hoisted_13$9),
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "sl-st-drag",
									"aria-label": __props.s.move(row.stat.name)
								}, [..._cache[12] || (_cache[12] = [(0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-menu",
									"aria-hidden": "true"
								}, null, -1)])], 8, _hoisted_14$9),
								(0, vue.createElementVNode)("span", {
									class: (0, vue.normalizeClass)("sl-st-tb is-" + row.badge.mod),
									title: (0, vue.unref)(st).typeTitles[row.badge.key]
								}, (0, vue.toDisplayString)((0, vue.unref)(st).types[row.badge.key]), 11, _hoisted_15$9),
								hasAbbr.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [row.stat.abbr ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_16$9, (0, vue.toDisplayString)(row.stat.abbr), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: 1,
									class: "sl-st-noab",
									title: (0, vue.unref)(st).noShortName
								}, "–", 8, _hoisted_17$9))], 64)) : (0, vue.createCommentVNode)("", true),
								(0, vue.createElementVNode)("span", _hoisted_18$8, [
									(0, vue.createElementVNode)("span", _hoisted_19$8, (0, vue.toDisplayString)(row.stat.name), 1),
									row.isNew ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: 0,
										class: "sl-st-id",
										title: (0, vue.unref)(st).newTitle
									}, (0, vue.toDisplayString)((0, vue.unref)(st).newStat), 9, _hoisted_20$8)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: 1,
										class: "sl-st-id",
										title: (0, vue.unref)(st).idTitle
									}, (0, vue.toDisplayString)(__props.s.id) + " " + (0, vue.toDisplayString)(row.stat.id), 9, _hoisted_21$8)),
									!row.member ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_22$8, (0, vue.toDisplayString)((0, vue.unref)(st).notInGroup), 1)) : (0, vue.createCommentVNode)("", true),
									row.formula.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_23$7, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(row.formula, (part, i) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
											key: i,
											class: (0, vue.normalizeClass)(part.chip ? "sl-st-fc" : "sl-st-fo")
										}, (0, vue.toDisplayString)(part.v), 3);
									}), 128))])) : (0, vue.createCommentVNode)("", true),
									row.played ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_24$7, (0, vue.toDisplayString)((0, vue.unref)(st).playedNote), 1)) : (0, vue.createCommentVNode)("", true),
									row.source ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
										key: 5,
										type: "button",
										class: (0, vue.normalizeClass)(["sl-st-src", { "is-on": __props.highlight.season === row.key }]),
										title: (0, vue.unref)(st).sourceTitle(row.source.name),
										"aria-pressed": __props.highlight.season === row.key ? "true" : "false",
										onClick: ($event) => emit("source", row.key)
									}, [(0, vue.createElementVNode)("span", _hoisted_26$7, (0, vue.toDisplayString)(row.source.op), 1), (0, vue.createTextVNode)((0, vue.toDisplayString)(row.source.abbr), 1)], 10, _hoisted_25$7)) : (0, vue.createCommentVNode)("", true)
								]),
								(0, vue.createElementVNode)("span", _hoisted_27$6, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-st-hov", { "is-open": panel.value.key === row.key }]) }, [
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-ss-ib",
										"aria-label": (0, vue.unref)(st).edit(row.stat.name),
										title: (0, vue.unref)(st).editShort,
										onClick: ($event) => emit("edit", row.stat)
									}, [..._cache[13] || (_cache[13] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-edit",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_28$6),
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-ss-ib",
										"aria-label": (0, vue.unref)(st).hide(row.stat.name),
										title: (0, vue.unref)(st).hideShort,
										onClick: ($event) => setHidden(row.stat, true)
									}, [..._cache[14] || (_cache[14] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-hidden",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_29$6),
									row.lock ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
										key: 0,
										type: "button",
										class: "sl-st-lockt",
										"aria-expanded": panel.value.key === row.key ? "true" : "false",
										onClick: ($event) => openPanel(row)
									}, [_cache[15] || (_cache[15] = (0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-lock",
										"aria-hidden": "true"
									}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).hasGameData), 1)], 8, _hoisted_30$6)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
										key: 1,
										type: "button",
										class: "sl-ss-ib is-del",
										"aria-label": (0, vue.unref)(st).deleteStat(row.stat.name),
										title: (0, vue.unref)(st).delete,
										"aria-expanded": panel.value.key === row.key ? "true" : "false",
										onClick: ($event) => openPanel(row)
									}, [..._cache[16] || (_cache[16] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-trash",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_31$6))
								], 2)])
							], 2), panel.value.key === row.key && "del" === panel.value.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_32$5, [(0, vue.createElementVNode)("div", {
								ref_for: true,
								ref_key: "panelEl",
								ref: panelEl,
								class: "sl-st-delline",
								role: "group",
								tabindex: "-1",
								"aria-label": (0, vue.unref)(st).deleteTitle(statLabel(row.stat)),
								onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(closePanel, ["stop"]), ["esc"])
							}, [
								_cache[17] || (_cache[17] = (0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-trash",
									"aria-hidden": "true"
								}, null, -1)),
								(0, vue.createElementVNode)("span", _hoisted_34$5, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(st).deleteTitle(statLabel(row.stat))), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)(deleteText(row)), 1)]),
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button button-small",
									onClick: closePanel
								}, (0, vue.toDisplayString)(__props.s.cancel), 1),
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button button-small button-primary sl-st-delb",
									onClick: ($event) => confirmDelete(row.stat)
								}, (0, vue.toDisplayString)((0, vue.unref)(st).delete), 9, _hoisted_35$5)
							], 40, _hoisted_33$5)])) : panel.value.key === row.key ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_36$5, [(0, vue.createElementVNode)("div", {
								ref_for: true,
								ref_key: "panelEl",
								ref: panelEl,
								class: "sl-st-pop",
								role: "dialog",
								tabindex: "-1",
								"aria-labelledby": "sl-st-pop-" + __props.listKey,
								onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(closePanel, ["stop"]), ["esc"])
							}, [
								(0, vue.createElementVNode)("div", {
									id: "sl-st-pop-" + __props.listKey,
									class: "sl-st-pop-h"
								}, (0, vue.toDisplayString)((0, vue.unref)(st).cantDelete(row.stat.name)), 9, _hoisted_38$5),
								(0, vue.createElementVNode)("div", _hoisted_39$5, [
									(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)("lock" === panel.value.kind ? row.users.length ? (0, vue.unref)(st).hasDataUsed : (0, vue.unref)(st).hasData : (0, vue.unref)(st).usedByOthers), 1),
									row.users.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("ul", _hoisted_40$5, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(row.users, (user) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("li", { key: user.listKey + user.stat.id }, (0, vue.toDisplayString)(userLabel(user)), 1);
									}), 128))])) : (0, vue.createCommentVNode)("", true),
									(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)("lock" === panel.value.kind ? (0, vue.unref)(st).hideInstead : (0, vue.unref)(st).changeFirst), 1)
								]),
								(0, vue.createElementVNode)("div", _hoisted_41$5, [(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button",
									onClick: closePanel
								}, (0, vue.toDisplayString)((0, vue.unref)(st).close), 1), "lock" === panel.value.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									key: 0,
									type: "button",
									class: "button button-primary",
									onClick: ($event) => hideFromPanel(row.stat)
								}, (0, vue.toDisplayString)((0, vue.unref)(st).hideStat), 9, _hoisted_42$5)) : (0, vue.createCommentVNode)("", true)])
							], 40, _hoisted_37$5)])) : (0, vue.createCommentVNode)("", true)]);
						}), 128))]),
						_: 1
					}, 8, ["modelValue", "aria-label"]),
					hiddenRows.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_43$5, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-st-foldb",
						"aria-expanded": foldOpen.value ? "true" : "false",
						onClick: _cache[2] || (_cache[2] = ($event) => foldOpen.value = !foldOpen.value)
					}, [(0, vue.createElementVNode)("span", {
						class: (0, vue.normalizeClass)(foldOpen.value ? "dashicons dashicons-arrow-down-alt2" : "dashicons dashicons-arrow-right-alt2"),
						"aria-hidden": "true"
					}, null, 2), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).hiddenFold(hiddenRows.value.length)), 1)], 8, _hoisted_44$5), foldOpen.value ? ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, (0, vue.renderList)(hiddenRowsView.value, (row) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: row.stat.id,
							class: "sl-st-row is-hidden"
						}, [
							_cache[19] || (_cache[19] = (0, vue.createElementVNode)("span", null, null, -1)),
							_cache[20] || (_cache[20] = (0, vue.createElementVNode)("span", null, null, -1)),
							(0, vue.createElementVNode)("span", {
								class: (0, vue.normalizeClass)("sl-st-tb is-" + row.badge.mod),
								title: (0, vue.unref)(st).typeTitles[row.badge.key]
							}, (0, vue.toDisplayString)((0, vue.unref)(st).types[row.badge.key]), 11, _hoisted_45$5),
							hasAbbr.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [row.stat.abbr ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_46$5, (0, vue.toDisplayString)(row.stat.abbr), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 1,
								class: "sl-st-noab",
								title: (0, vue.unref)(st).noShortName
							}, "–", 8, _hoisted_47$5))], 64)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("span", _hoisted_48$5, [
								(0, vue.createElementVNode)("span", _hoisted_49$5, (0, vue.toDisplayString)(row.stat.name), 1),
								(0, vue.createElementVNode)("span", {
									class: "sl-st-id",
									title: (0, vue.unref)(st).idTitle
								}, (0, vue.toDisplayString)(__props.s.id) + " " + (0, vue.toDisplayString)(row.stat.id), 9, _hoisted_50$5),
								row.usedBy ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_51$5, (0, vue.toDisplayString)((0, vue.unref)(st).usedBy(row.usedBy)), 1)) : (0, vue.createCommentVNode)("", true)
							]),
							(0, vue.createElementVNode)("span", _hoisted_52$5, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-ss-ib",
								"aria-label": (0, vue.unref)(st).show(row.stat.name),
								title: (0, vue.unref)(st).showShort,
								onClick: ($event) => setHidden(row.stat, false)
							}, [..._cache[18] || (_cache[18] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-visibility",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_53$5)])
						]);
					}), 128)) : (0, vue.createCommentVNode)("", true)])) : (0, vue.createCommentVNode)("", true),
					!isEmpty.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_54$5, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link",
						onClick: _cache[3] || (_cache[3] = ($event) => emit("add"))
					}, [_cache[21] || (_cache[21] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-plus-alt2",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).addStat), 1)]), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link",
						"aria-expanded": pickOpen.value ? "true" : "false",
						onClick: togglePick
					}, [_cache[22] || (_cache[22] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-yes",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).addExisting), 1)], 8, _hoisted_55$5)])) : (0, vue.createCommentVNode)("", true),
					pickOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_56$5, [(0, vue.createElementVNode)("div", {
						class: (0, vue.normalizeClass)(["sl-st-pick", { "is-noabbr": !pickHasAbbr.value }]),
						role: "group",
						"aria-label": (0, vue.unref)(st).pickTitle(__props.groupName),
						onKeydown: _cache[7] || (_cache[7] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => pickOpen.value = false, ["stop"]), ["esc"]))
					}, [
						(0, vue.createElementVNode)("div", _hoisted_58$5, (0, vue.toDisplayString)((0, vue.unref)(st).pickTitle(__props.groupName)), 1),
						(0, vue.createElementVNode)("div", _hoisted_59$5, [(0, vue.createElementVNode)("label", {
							class: "screen-reader-text",
							for: "sl-st-pick-" + __props.listKey
						}, (0, vue.toDisplayString)(labels.value.search), 9, _hoisted_60$4), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-st-pick-" + __props.listKey,
							ref_key: "searchInput",
							ref: searchInput,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => search.value = $event),
							type: "search",
							placeholder: labels.value.search
						}, null, 8, _hoisted_61$4), [[vue.vModelText, search.value]])]),
						(0, vue.createElementVNode)("div", _hoisted_62$4, [!candidates.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_63$4, (0, vue.toDisplayString)((0, vue.unref)(st).pickNone), 1)) : !pickSections.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_64$4, (0, vue.toDisplayString)((0, vue.unref)(st).noMatch), 1)) : (0, vue.createCommentVNode)("", true), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(pickSections.value, (section) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: section.id }, [(0, vue.createElementVNode)("div", _hoisted_65$4, (0, vue.toDisplayString)(section.name), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(section.stats, (stat) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", { key: stat.id }, [
									(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
										"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => picked.value = $event),
										type: "checkbox",
										value: (0, vue.unref)(idKey)(stat.id)
									}, null, 8, _hoisted_66$4), [[vue.vModelCheckbox, picked.value]]),
									pickHasAbbr.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [stat.abbr ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_67$4, (0, vue.toDisplayString)(stat.abbr), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_68$3, "–"))], 64)) : (0, vue.createCommentVNode)("", true),
									(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(stat.name), 1)
								]);
							}), 128))], 64);
						}), 128))]),
						(0, vue.createElementVNode)("div", _hoisted_69$2, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: _cache[6] || (_cache[6] = ($event) => pickOpen.value = false)
						}, (0, vue.toDisplayString)(__props.s.cancel), 1), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							disabled: !picked.value.length,
							onClick: applyPick
						}, (0, vue.toDisplayString)((0, vue.unref)(st).addNStats(picked.value.length)), 9, _hoisted_70$2)])
					], 42, _hoisted_57$5)])) : (0, vue.createCommentVNode)("", true)
				], 2);
			};
		}
	};
	// src/vue/admin-sport-setup/components/StatDialog.vue
	var _hoisted_1$11 = {
		key: 0,
		class: "sl-st-dlg-fs"
	};
	var _hoisted_2$11 = { class: "screen-reader-text" };
	var _hoisted_3$11 = { class: "sl-st-types" };
	var _hoisted_4$11 = ["name", "value"];
	var _hoisted_5$10 = { class: "sl-st-td" };
	var _hoisted_6$10 = { class: "sl-st-tex" };
	var _hoisted_7$9 = {
		key: 1,
		class: "sl-st-dlg-type"
	};
	var _hoisted_8$8 = {
		key: 2,
		class: "sl-st-mrow3"
	};
	var _hoisted_9$8 = { class: "sl-st-mf" };
	var _hoisted_10$8 = ["for"];
	var _hoisted_11$8 = ["id", "value"];
	var _hoisted_12$8 = { value: "" };
	var _hoisted_13$8 = ["value"];
	var _hoisted_14$8 = { class: "sl-st-mf sl-st-mf-wide" };
	var _hoisted_15$8 = ["id"];
	var _hoisted_16$8 = ["aria-labelledby"];
	var _hoisted_17$8 = ["data-label"];
	var _hoisted_18$7 = [
		"onUpdate:modelValue",
		"name",
		"value"
	];
	var _hoisted_19$7 = {
		key: 3,
		class: "sl-st-mrow3"
	};
	var _hoisted_20$7 = { class: "sl-st-mf" };
	var _hoisted_21$7 = ["for"];
	var _hoisted_22$7 = ["id"];
	var _hoisted_23$6 = { value: "" };
	var _hoisted_24$6 = ["value"];
	var _hoisted_25$6 = { class: "sl-st-mf" };
	var _hoisted_26$6 = ["for"];
	var _hoisted_27$5 = ["id"];
	var _hoisted_28$5 = { value: "" };
	var _hoisted_29$5 = ["value"];
	var _hoisted_30$5 = { class: "sl-st-mf" };
	var _hoisted_31$5 = ["for"];
	var _hoisted_32$4 = ["id"];
	var _hoisted_33$4 = { value: "" };
	var _hoisted_34$4 = ["value"];
	var _hoisted_35$4 = { class: "sl-st-mrow3" };
	var _hoisted_36$4 = ["for"];
	var _hoisted_37$4 = [
		"id",
		"onUpdate:modelValue",
		"required"
	];
	var _hoisted_38$4 = { value: "" };
	var _hoisted_39$4 = ["value"];
	var _hoisted_40$4 = { class: "sl-st-mrow" };
	var _hoisted_41$4 = { class: "sl-st-mf" };
	var _hoisted_42$4 = ["for"];
	var _hoisted_43$4 = ["id"];
	var _hoisted_44$4 = { class: "sl-st-mrow" };
	var _hoisted_45$4 = { class: "sl-st-mf" };
	var _hoisted_46$4 = ["for"];
	var _hoisted_47$4 = ["id"];
	var _hoisted_48$4 = { class: "sl-st-mf" };
	var _hoisted_49$4 = ["for"];
	var _hoisted_50$4 = ["id"];
	var _hoisted_51$4 = {
		key: 5,
		class: "sl-st-mrow3 is-even"
	};
	var _hoisted_52$4 = { class: "sl-st-mf" };
	var _hoisted_53$4 = ["for"];
	var _hoisted_54$4 = ["id"];
	var _hoisted_55$4 = { class: "sl-st-mf" };
	var _hoisted_56$4 = ["for"];
	var _hoisted_57$4 = ["id"];
	var _hoisted_58$4 = {
		key: 1,
		class: "sl-st-mf"
	};
	var _hoisted_59$4 = ["for"];
	var _hoisted_60$3 = ["id"];
	var _hoisted_61$3 = ["value"];
	var _hoisted_62$3 = {
		key: 6,
		class: "sl-st-dlg-fs sl-st-dlg-groups"
	};
	var _hoisted_63$3 = { class: "sl-st-dlg-gl" };
	var _hoisted_64$3 = ["value"];
	var _hoisted_65$3 = { class: "sl-st-mhint" };
	var _hoisted_66$3 = { class: "sl-ss-dialog__actions" };
	var _hoisted_67$3 = ["disabled"];
	var _sfc_main$11 = {
		__name: "StatDialog",
		props: {
			open: {
				type: Boolean,
				default: false
			},
			listKey: {
				type: String,
				default: "columns_game"
			},
			stat: {
				type: Object,
				default: null
			},
			stats: {
				type: Object,
				required: true
			},
			groups: {
				type: Array,
				default: () => []
			},
			groupId: {
				type: [String, Number],
				default: ""
			},
			groupName: {
				type: String,
				default: ""
			},
			s: {
				type: Object,
				required: true
			}
		},
		emits: ["apply", "cancel"],
		setup(__props, { emit: __emit }) {
			/**
			* Add Stat / Edit Stat dialog (boards 5g + 5b, 0.15.0 Phase 5.4b-2) on the native <dialog>.
			*
			* Works on a copy: Apply hands the stat back to the Stats tab, which puts it in the list; nothing is
			* stored until the screen's Save. Add asks for the type first (it decides the other fields and is
			* fixed after); a season stat "From game" is stored as `time` when its game stat is a time stat.
			* Field rules per type follow the old Player Stats screen.
			*/
			const props = __props;
			const emit = __emit;
			const st = props.s.st;
			const titleId = "sl-st-dlg-" + (0, vue.useId)();
			const RESULTS = [
				"sum",
				"average",
				"min",
				"max"
			];
			const CALCS = [
				"sum",
				"difference",
				"ratio",
				"ratio_pr"
			];
			const COMPOSED_FIELDS = [
				"field_1",
				"field_2",
				"field_3"
			];
			const REF_KEYS = [
				"field_1",
				"field_2",
				"field_3",
				"game_field_id"
			];
			const dialog = (0, vue.ref)(null);
			const nameInput = (0, vue.ref)(null);
			const draft = (0, vue.ref)(null);
			const addType = (0, vue.ref)("");
			const adding = (0, vue.computed)(() => !props.stat);
			const isSeason = (0, vue.computed)(() => "columns_season" === props.listKey);
			const isFromGame = (0, vue.computed)(() => isSeason.value && ENTERED_TYPES.includes(draft.value?.type));
			const badge = (0, vue.computed)(() => typeBadge(draft.value || {}, props.listKey));
			const hasAffix = (0, vue.computed)(() => (isSeason.value ? ["simple"] : ["simple", "calculated"]).includes(draft.value?.type));
			const hasDigits = (0, vue.computed)(() => ["simple", "calculated"].includes(draft.value?.type));
			const showGroups = (0, vue.computed)(() => props.groups.length && !(adding.value && isSeason.value));
			const title = (0, vue.computed)(() => {
				if (adding.value) return isSeason.value ? st.addSeasonStat : st.addGameStat;
				return st.editStat(props.stat.name || st.noName);
			});
			const hint = (0, vue.computed)(() => {
				if (!adding.value) return st.editHint;
				return isSeason.value ? st.addSeasonHint(props.groupName) : st.addGameHint;
			});
			const badgeOf = (type) => "fromGame" === type ? {
				mod: "s",
				key: "fromGame"
			} : typeBadge({ type }, props.listKey);
			const option = (stat) => ({
				id: idKey(stat.id),
				label: stat.abbr ? `${stat.name} (${stat.abbr})` : stat.name || idKey(stat.id)
			});
			const notSelf = (stat) => !props.stat || props.stat !== stat;
			const ownList = (0, vue.computed)(() => props.stats[props.listKey] || []);
			const calcSources = (0, vue.computed)(() => ownList.value.filter((stat) => notSelf(stat) && (isSeason.value ? "simple" === stat.type : ENTERED_TYPES.includes(stat.type))).map(option));
			const composedSources = (0, vue.computed)(() => ownList.value.filter(notSelf).map(option));
			const gameSources = (0, vue.computed)(() => (props.stats.columns_game || []).filter((stat) => adding.value ? ENTERED_TYPES.includes(stat.type) : stat.type === draft.value.type).map(option));
			const gameById = (0, vue.computed)(() => new Map((props.stats.columns_game || []).map((stat) => [idKey(stat.id), stat])));
			let autoName = {
				name: "",
				abbr: ""
			};
			function storedType(type) {
				return "fromGame" === type ? "simple" : type;
			}
			function startDraft() {
				autoName = {
					name: "",
					abbr: ""
				};
				if (props.stat) {
					const copy = JSON.parse(JSON.stringify(props.stat));
					REF_KEYS.forEach((key) => {
						if (key in copy) copy[key] = idKey(copy[key]);
					});
					copy.groups = (copy.groups || []).map(String);
					if ("digits" in copy) copy.digits = idKey(copy.digits);
					draft.value = copy;
					addType.value = "";
					return;
				}
				addType.value = ADD_TYPES[props.listKey][0];
				draft.value = {
					...blankStat(props.listKey, storedType(addType.value)),
					name: "",
					groups: "" === idKey(props.groupId) ? [] : [String(props.groupId)]
				};
			}
			(0, vue.watch)(addType, (type, before) => {
				if (!adding.value || !before || !draft.value) return;
				const { name, abbr, groups } = draft.value;
				draft.value = {
					...blankStat(props.listKey, storedType(type)),
					name,
					abbr,
					groups
				};
			});
			function pickGameSource(value) {
				const game = gameById.value.get(value);
				const type = adding.value && game ? "time" === game.type ? "time" : "simple" : draft.value.type;
				if (type !== draft.value.type) {
					const { name, abbr, groups, result } = draft.value;
					draft.value = {
						...blankStat(props.listKey, type),
						name,
						abbr,
						groups,
						result
					};
				}
				draft.value.game_field_id = value;
				if (adding.value && game) {
					if (!draft.value.name.trim() || draft.value.name === autoName.name) draft.value.name = game.name || "";
					if (!draft.value.abbr.trim() || draft.value.abbr === autoName.abbr) draft.value.abbr = game.abbr || "";
					autoName = {
						name: draft.value.name,
						abbr: draft.value.abbr
					};
				}
			}
			const canApply = (0, vue.computed)(() => {
				const item = draft.value;
				if (!item || !String(item.name || "").trim()) return false;
				if (isFromGame.value) return !!item.game_field_id;
				if ("calculated" === item.type) return !!(item.field_1 && item.field_2 && item.calc);
				if ("composed" === item.type) return !!(item.field_1 && item.field_2);
				return true;
			});
			let applied = false;
			(0, vue.watch)(() => props.open, (isOpen) => {
				if (isOpen && !dialog.value.open) {
					applied = false;
					startDraft();
					dialog.value.showModal();
					if (props.stat) (0, vue.nextTick)(() => nameInput.value?.focus());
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
					class: "sl-ss-dialog sl-st-dlg",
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
					adding.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("fieldset", _hoisted_1$11, [(0, vue.createElementVNode)("legend", _hoisted_2$11, (0, vue.toDisplayString)((0, vue.unref)(st).typeLegend), 1), (0, vue.createElementVNode)("div", _hoisted_3$11, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(ADD_TYPES)[__props.listKey], (type) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: type,
							class: "sl-st-type"
						}, [
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => addType.value = $event),
								type: "radio",
								name: titleId + "-type",
								value: type
							}, null, 8, _hoisted_4$11), [[vue.vModelRadio, addType.value]]),
							(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)("sl-st-tb is-" + badgeOf(type).mod) }, (0, vue.toDisplayString)((0, vue.unref)(st).types[badgeOf(type).key]), 3),
							(0, vue.createElementVNode)("span", _hoisted_5$10, (0, vue.toDisplayString)((0, vue.unref)(st).addTypes[__props.listKey][type].desc), 1),
							(0, vue.createElementVNode)("span", _hoisted_6$10, (0, vue.toDisplayString)((0, vue.unref)(st).addTypes[__props.listKey][type].example), 1)
						]);
					}), 128))])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_7$9, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)("sl-st-tb is-" + badge.value.mod) }, (0, vue.toDisplayString)((0, vue.unref)(st).types[badge.value.key]), 3), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(st).typeLocked), 1)])),
					isFromGame.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_8$8, [(0, vue.createElementVNode)("div", _hoisted_9$8, [(0, vue.createElementVNode)("label", { for: titleId + "-src" }, (0, vue.toDisplayString)((0, vue.unref)(st).gameStat), 9, _hoisted_10$8), (0, vue.createElementVNode)("select", {
						id: titleId + "-src",
						value: draft.value.game_field_id,
						required: "",
						onChange: _cache[1] || (_cache[1] = ($event) => pickGameSource($event.target.value))
					}, [(0, vue.createElementVNode)("option", _hoisted_12$8, (0, vue.toDisplayString)((0, vue.unref)(st).choose), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(gameSources.value, (opt) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
							key: opt.id,
							value: opt.id
						}, (0, vue.toDisplayString)(opt.label), 9, _hoisted_13$8);
					}), 128))], 40, _hoisted_11$8)]), (0, vue.createElementVNode)("div", _hoisted_14$8, [(0, vue.createElementVNode)("span", {
						id: titleId + "-res",
						class: "sl-st-mlab"
					}, (0, vue.toDisplayString)((0, vue.unref)(st).countedAs), 9, _hoisted_15$8), (0, vue.createElementVNode)("div", {
						class: "sl-tgc sl-st-tgc",
						role: "radiogroup",
						"aria-labelledby": titleId + "-res"
					}, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(RESULTS, (result) => {
						return (0, vue.createElementVNode)("label", {
							key: result,
							class: "sl-tgc__plain",
							"data-label": (0, vue.unref)(st).resultLabels[result]
						}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": ($event) => draft.value.result = $event,
							type: "radio",
							name: titleId + "-result",
							value: result
						}, null, 8, _hoisted_18$7), [[vue.vModelRadio, draft.value.result]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).resultLabels[result]), 1)], 8, _hoisted_17$8);
					}), 64))], 8, _hoisted_16$8)])])) : (0, vue.createCommentVNode)("", true),
					"calculated" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_19$7, [
						(0, vue.createElementVNode)("div", _hoisted_20$7, [(0, vue.createElementVNode)("label", { for: titleId + "-f1" }, (0, vue.toDisplayString)((0, vue.unref)(st).firstStat), 9, _hoisted_21$7), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: titleId + "-f1",
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => draft.value.field_1 = $event),
							required: ""
						}, [(0, vue.createElementVNode)("option", _hoisted_23$6, (0, vue.toDisplayString)((0, vue.unref)(st).choose), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(calcSources.value, (opt) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: opt.id,
								value: opt.id
							}, (0, vue.toDisplayString)(opt.label), 9, _hoisted_24$6);
						}), 128))], 8, _hoisted_22$7), [[vue.vModelSelect, draft.value.field_1]])]),
						(0, vue.createElementVNode)("div", _hoisted_25$6, [(0, vue.createElementVNode)("label", { for: titleId + "-calc" }, (0, vue.toDisplayString)((0, vue.unref)(st).calculation), 9, _hoisted_26$6), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: titleId + "-calc",
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => draft.value.calc = $event),
							required: ""
						}, [(0, vue.createElementVNode)("option", _hoisted_28$5, (0, vue.toDisplayString)((0, vue.unref)(st).choose), 1), ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(CALCS, (calc) => {
							return (0, vue.createElementVNode)("option", {
								key: calc,
								value: calc
							}, (0, vue.toDisplayString)((0, vue.unref)(st).calcLabels[calc]), 9, _hoisted_29$5);
						}), 64))], 8, _hoisted_27$5), [[vue.vModelSelect, draft.value.calc]])]),
						(0, vue.createElementVNode)("div", _hoisted_30$5, [(0, vue.createElementVNode)("label", { for: titleId + "-f2" }, (0, vue.toDisplayString)((0, vue.unref)(st).secondStat), 9, _hoisted_31$5), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: titleId + "-f2",
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => draft.value.field_2 = $event),
							required: ""
						}, [(0, vue.createElementVNode)("option", _hoisted_33$4, (0, vue.toDisplayString)((0, vue.unref)(st).choose), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(calcSources.value, (opt) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: opt.id,
								value: opt.id
							}, (0, vue.toDisplayString)(opt.label), 9, _hoisted_34$4);
						}), 128))], 8, _hoisted_32$4), [[vue.vModelSelect, draft.value.field_2]])])
					])) : (0, vue.createCommentVNode)("", true),
					"composed" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 4 }, [(0, vue.createElementVNode)("div", _hoisted_35$4, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(COMPOSED_FIELDS, (field, k) => {
						return (0, vue.createElementVNode)("div", {
							key: field,
							class: "sl-st-mf"
						}, [(0, vue.createElementVNode)("label", { for: titleId + "-" + field }, (0, vue.toDisplayString)((0, vue.unref)(st).composedLabels[k]), 9, _hoisted_36$4), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: titleId + "-" + field,
							"onUpdate:modelValue": ($event) => draft.value[field] = $event,
							required: k < 2
						}, [(0, vue.createElementVNode)("option", _hoisted_38$4, (0, vue.toDisplayString)(k < 2 ? (0, vue.unref)(st).choose : (0, vue.unref)(st).none), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(composedSources.value, (opt) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: opt.id,
								value: opt.id
							}, (0, vue.toDisplayString)(opt.label), 9, _hoisted_39$4);
						}), 128))], 8, _hoisted_37$4), [[vue.vModelSelect, draft.value[field]]])]);
					}), 64))]), (0, vue.createElementVNode)("div", _hoisted_40$4, [(0, vue.createElementVNode)("div", _hoisted_41$4, [(0, vue.createElementVNode)("label", { for: titleId + "-sep" }, (0, vue.toDisplayString)((0, vue.unref)(st).separator), 9, _hoisted_42$4), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: titleId + "-sep",
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => draft.value.separator = $event),
						type: "text",
						maxlength: "20",
						class: "sl-st-short"
					}, null, 8, _hoisted_43$4), [[vue.vModelText, draft.value.separator]])])])], 64)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_44$4, [(0, vue.createElementVNode)("div", _hoisted_45$4, [(0, vue.createElementVNode)("label", { for: titleId + "-n" }, (0, vue.toDisplayString)((0, vue.unref)(st).name), 9, _hoisted_46$4), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: titleId + "-n",
						ref_key: "nameInput",
						ref: nameInput,
						"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => draft.value.name = $event),
						type: "text",
						required: ""
					}, null, 8, _hoisted_47$4), [[vue.vModelText, draft.value.name]])]), (0, vue.createElementVNode)("div", _hoisted_48$4, [(0, vue.createElementVNode)("label", { for: titleId + "-a" }, (0, vue.toDisplayString)((0, vue.unref)(st).shortName), 9, _hoisted_49$4), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: titleId + "-a",
						"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => draft.value.abbr = $event),
						type: "text"
					}, null, 8, _hoisted_50$4), [[vue.vModelText, draft.value.abbr]])])]),
					!adding.value && (hasAffix.value || hasDigits.value) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_51$4, [hasAffix.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("div", _hoisted_52$4, [(0, vue.createElementVNode)("label", { for: titleId + "-pre" }, (0, vue.toDisplayString)((0, vue.unref)(st).prefix), 9, _hoisted_53$4), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: titleId + "-pre",
						"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => draft.value.prefix = $event),
						type: "text",
						maxlength: "20"
					}, null, 8, _hoisted_54$4), [[vue.vModelText, draft.value.prefix]])]), (0, vue.createElementVNode)("div", _hoisted_55$4, [(0, vue.createElementVNode)("label", { for: titleId + "-post" }, (0, vue.toDisplayString)((0, vue.unref)(st).postfix), 9, _hoisted_56$4), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: titleId + "-post",
						"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => draft.value.postfix = $event),
						type: "text",
						maxlength: "20"
					}, null, 8, _hoisted_57$4), [[vue.vModelText, draft.value.postfix]])])], 64)) : (0, vue.createCommentVNode)("", true), hasDigits.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_58$4, [(0, vue.createElementVNode)("label", { for: titleId + "-dig" }, (0, vue.toDisplayString)((0, vue.unref)(st).decimals), 9, _hoisted_59$4), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
						id: titleId + "-dig",
						"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => draft.value.digits = $event)
					}, [_cache[12] || (_cache[12] = (0, vue.createElementVNode)("option", { value: "" }, "0", -1)), ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(4, (n) => {
						return (0, vue.createElementVNode)("option", {
							key: n,
							value: String(n)
						}, (0, vue.toDisplayString)(n), 9, _hoisted_61$3);
					}), 64))], 8, _hoisted_60$3), [[vue.vModelSelect, draft.value.digits]])])) : (0, vue.createCommentVNode)("", true)])) : (0, vue.createCommentVNode)("", true),
					showGroups.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("fieldset", _hoisted_62$3, [(0, vue.createElementVNode)("legend", null, (0, vue.toDisplayString)((0, vue.unref)(st).groupsLegend), 1), (0, vue.createElementVNode)("div", _hoisted_63$3, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.groups, (group) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", { key: group.id }, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => draft.value.groups = $event),
							type: "checkbox",
							value: String(group.id)
						}, null, 8, _hoisted_64$3), [[vue.vModelCheckbox, draft.value.groups]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(group.name), 1)]);
					}), 128))])])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("p", _hoisted_65$3, (0, vue.toDisplayString)(hint.value), 1),
					(0, vue.createElementVNode)("div", _hoisted_66$3, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button",
						onClick: close
					}, (0, vue.toDisplayString)(__props.s.cancel), 1), (0, vue.createElementVNode)("button", {
						type: "submit",
						class: "button button-primary",
						disabled: !canApply.value
					}, (0, vue.toDisplayString)(adding.value ? (0, vue.unref)(st).addStat : (0, vue.unref)(st).apply), 9, _hoisted_67$3)])
				], 32)) : (0, vue.createCommentVNode)("", true)], 544);
			};
		}
	};
	// src/vue/admin-sport-setup/components/StatsTab.vue
	var _hoisted_1$10 = { class: "sl-ss-tabbody sl-st" };
	var _hoisted_2$10 = { class: "sl-ss-h2" };
	var _hoisted_3$10 = { class: "sl-ss-h2d" };
	var _hoisted_4$10 = {
		key: 0,
		class: "sl-st-miss",
		role: "status"
	};
	var _hoisted_5$9 = ["aria-label", "onClick"];
	var _hoisted_6$9 = {
		key: 0,
		class: "sl-ss-ab"
	};
	var _hoisted_7$8 = {
		key: 0,
		class: "sl-ss-ab"
	};
	var _hoisted_8$7 = {
		key: 1,
		class: "postbox sl-ss-card"
	};
	var _hoisted_9$7 = { class: "postbox-header" };
	var _hoisted_10$7 = { class: "hndle" };
	var _hoisted_11$7 = { class: "inside" };
	var _hoisted_12$7 = { class: "sl-ss-ldesc" };
	var _hoisted_13$7 = ["aria-label"];
	var _hoisted_14$7 = {
		class: "screen-reader-text",
		for: "sl-st-gname"
	};
	var _hoisted_15$7 = ["onKeydown"];
	var _hoisted_16$7 = [
		"aria-selected",
		"title",
		"onClick"
	];
	var _hoisted_17$7 = { class: "sl-st-gn" };
	var _hoisted_18$6 = ["aria-label", "title"];
	var _hoisted_19$6 = ["aria-label"];
	var _hoisted_20$6 = { class: "sl-st-ghead" };
	var _hoisted_21$6 = {
		key: 0,
		class: "sl-st-pos"
	};
	var _hoisted_22$6 = { class: "sl-st-posl" };
	var _hoisted_23$5 = ["title"];
	var _hoisted_24$5 = {
		key: 0,
		class: "sl-ss-ab"
	};
	var _hoisted_25$5 = {
		key: 1,
		class: "sl-st-also"
	};
	var _hoisted_26$5 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_27$4 = ["aria-expanded"];
	var _hoisted_28$4 = {
		key: 0,
		class: "sl-st-ppop"
	};
	var _hoisted_29$4 = {
		key: 0,
		class: "sl-st-pick-none"
	};
	var _hoisted_30$4 = ["onClick"];
	var _hoisted_31$4 = {
		key: 0,
		class: "sl-ss-ab"
	};
	var _hoisted_32$3 = {
		key: 1,
		class: "sl-st-pos"
	};
	var _hoisted_33$3 = { class: "sl-st-posl" };
	var _hoisted_34$3 = { class: "sl-st-also" };
	var _hoisted_35$3 = { class: "sl-st-gact" };
	var _hoisted_36$3 = { class: "sl-st-prev" };
	var _hoisted_37$3 = { class: "sl-st-prevh" };
	var _hoisted_38$3 = {
		key: 0,
		class: "sl-st-prev-empty"
	};
	var _hoisted_39$3 = ["aria-label"];
	var _hoisted_40$3 = {
		class: "sl-st-br is-head",
		role: "row"
	};
	var _hoisted_41$3 = {
		class: "sl-st-bc is-name",
		role: "columnheader"
	};
	var _hoisted_42$3 = ["title"];
	var _hoisted_43$3 = {
		class: "sl-st-bc is-name",
		role: "cell"
	};
	var _hoisted_44$3 = ["aria-label"];
	var _hoisted_45$3 = {
		class: "sl-st-br is-head",
		role: "row"
	};
	var _hoisted_46$3 = {
		class: "sl-st-bc is-name",
		role: "columnheader"
	};
	var _hoisted_47$3 = ["title"];
	var _hoisted_48$3 = {
		class: "sl-st-br is-season",
		role: "row"
	};
	var _hoisted_49$3 = { class: "sl-st-lists" };
	var _hoisted_50$3 = { class: "sl-st-foot" };
	var _hoisted_51$3 = {
		key: 3,
		class: "sl-st-teaser"
	};
	var _hoisted_52$3 = { class: "sl-st-ti" };
	var _hoisted_53$3 = ["href"];
	var _hoisted_54$3 = { class: "sl-ss-h2" };
	var _hoisted_55$3 = { class: "sl-ss-h2d" };
	var _hoisted_56$3 = { class: "sl-st-team" };
	var _hoisted_57$3 = { class: "postbox sl-ss-card" };
	var _hoisted_58$3 = { class: "postbox-header" };
	var _hoisted_59$3 = { class: "hndle" };
	var _hoisted_60$2 = {
		key: 0,
		class: "sl-ss-count"
	};
	var _hoisted_61$2 = { class: "inside sl-st-bars" };
	var _hoisted_62$2 = {
		key: 0,
		class: "sl-ss-ldesc"
	};
	var _hoisted_63$2 = { class: "sl-st-bteams" };
	var _hoisted_64$2 = { class: "sl-st-vs" };
	var _hoisted_65$2 = { class: "sl-st-bl" };
	var _hoisted_66$2 = { class: "sl-st-bv" };
	var _hoisted_67$2 = {
		class: "sl-st-btrack",
		"aria-hidden": "true"
	};
	var _hoisted_68$2 = { class: "sl-st-bv" };
	var _sfc_main$10 = {
		__name: "StatsTab",
		props: {
			stats: {
				type: Object,
				required: true
			},
			config: {
				type: Object,
				required: true
			},
			meta: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			}
		},
		emits: ["use-list"],
		setup(__props, { emit: __emit }) {
			/**
			* Sport Setup > Stats tab (boards 5f / 5g, concept A, 0.15.0 Phase 5.4b-1).
			*
			* Player stats: group tabs lead (rename on the open tab, drag to reorder), the open group's positions
			* as chips, a live preview of its game table + season line, then its game | season lists. Team stats:
			* the 5e ListCard + a home / away bar preview. `stats` (stat groups + both lists) and `config`
			* (team stats) are the app's reactive state; this tab edits them in place, the app saves them.
			*
			* Add Stat / Edit open StatDialog (5.4b-2); Delete confirms on the row (StatList).
			*/
			const props = __props;
			const emit = __emit;
			const st = props.s.st;
			const LIST_KEYS = ["columns_game", "columns_season"];
			const groups = (0, vue.computed)(() => props.stats.stat_groups || []);
			const groupNames = (0, vue.computed)(() => Object.fromEntries(groups.value.map((group) => [group.id, group.name || st.noName])));
			const withData = (0, vue.computed)(() => new Set(props.meta.withData));
			const gameById = (0, vue.computed)(() => new Map((props.stats.columns_game || []).map((stat) => [idKey(stat.id), stat])));
			const seasonById = (0, vue.computed)(() => new Map((props.stats.columns_season || []).map((stat) => [idKey(stat.id), stat])));
			const openId = (0, vue.ref)(groups.value[0]?.id ?? "");
			const open = (0, vue.computed)(() => groups.value.find((group) => group.id === openId.value) || groups.value[0] || null);
			const openName = (0, vue.computed)(() => open.value ? groupNames.value[open.value.id] : "");
			const openIsCustom = (0, vue.computed)(() => !!open.value && "roster" !== open.value.type);
			const isOpen = (group) => !!open.value && group.id === open.value.id;
			const gameCount = (group) => (props.stats.columns_game || []).filter((stat) => inGroup(stat, group.id)).length;
			function tabTitle(group) {
				const seasonCount = (props.stats.columns_season || []).filter((stat) => inGroup(stat, group.id)).length;
				return `${st.gameStatsN(gameCount(group))}, ${st.seasonStatsN(seasonCount)}`;
			}
			function openGroup(group) {
				openId.value = group.id;
				highlight.season = "";
				posPickerOpen.value = false;
			}
			const renaming = (0, vue.ref)(false);
			const renameValue = (0, vue.ref)("");
			const renameInput = (0, vue.ref)(null);
			function startRename() {
				renameValue.value = open.value.name || "";
				renaming.value = true;
				(0, vue.nextTick)(() => {
					const input = Array.isArray(renameInput.value) ? renameInput.value[0] : renameInput.value;
					input?.focus();
					input?.select();
				});
			}
			function endRename() {
				if (!renaming.value) return;
				renaming.value = false;
				open.value.name = renameValue.value.trim();
			}
			function addGroup() {
				const group = {
					id: `${Date.now()}-${groups.value.length + 1}`,
					name: "",
					type: "custom",
					roles: []
				};
				props.stats.stat_groups = [...groups.value, group];
				openGroup(group);
				startRename();
			}
			const deleteAsk = (0, vue.ref)(false);
			function askDeleteGroup() {
				deleteAsk.value = true;
			}
			function deleteGroup() {
				const groupId = String(open.value.id);
				deleteAsk.value = false;
				LIST_KEYS.forEach((listKey) => {
					(props.stats[listKey] || []).forEach((stat) => {
						if ((stat.groups || []).map(String).includes(groupId)) stat.groups = stat.groups.filter((id) => String(id) !== groupId);
					});
				});
				props.stats.stat_groups = groups.value.filter((group) => String(group.id) !== groupId);
				openId.value = groups.value[0]?.id ?? "";
			}
			const positionById = (0, vue.computed)(() => new Map((props.meta.positions || []).map((pos) => [String(pos.id), pos])));
			function positionView(id) {
				if ("--no--" === id) return {
					id,
					abbr: "–",
					name: st.noPosition
				};
				const pos = positionById.value.get(String(id));
				return {
					id,
					abbr: pos?.abbr || "",
					name: pos?.name || String(id)
				};
			}
			const customGroups = (0, vue.computed)(() => groups.value.filter((group) => "roster" !== group.type));
			const openPositions = (0, vue.computed)(() => (open.value?.roles || []).map((id) => {
				const others = customGroups.value.filter((group) => !isOpen(group) && (group.roles || []).includes(id)).map((group) => groupNames.value[group.id]);
				const view = positionView(id);
				const shown = others.length > 2 ? `${others.slice(0, 2).join(", ")} +${others.length - 2}` : others.join(", ");
				return {
					...view,
					also: others.length ? st.alsoIn(shown) : "",
					title: others.length ? st.alsoInTitle(view.name, others.join(", ")) : view.name
				};
			}));
			const openRosterGroups = (0, vue.computed)(() => {
				const names = new Map((props.meta.rosterGroups || []).map((group) => [String(group.id), group.name]));
				return (open.value?.roles || []).map((id) => "--no--" === id ? st.noRosterGroup : names.get(String(id)) || String(id));
			});
			const freePositions = (0, vue.computed)(() => [...(props.meta.positions || []).map((pos) => String(pos.id)), NO_POSITION].filter((id) => !(open.value?.roles || []).includes(id)).map(positionView));
			const missing = (0, vue.computed)(() => {
				if (!customGroups.value.length) return [];
				const used = new Set(customGroups.value.flatMap((group) => group.roles || []));
				return (props.meta.positions || []).filter((pos) => !used.has(String(pos.id))).map((pos) => positionView(String(pos.id)));
			});
			const posPickerOpen = (0, vue.ref)(false);
			function addPosition(id) {
				if (!open.value.roles.includes(id)) open.value.roles.push(id);
				if (!freePositions.value.length) posPickerOpen.value = false;
			}
			function addAllPositions() {
				freePositions.value.forEach((pos) => open.value.roles.push(pos.id));
				posPickerOpen.value = false;
			}
			function removePosition(id) {
				open.value.roles = open.value.roles.filter((role) => role !== id);
			}
			function onPickerFocusOut(event) {
				if (!event.currentTarget.contains(event.relatedTarget)) posPickerOpen.value = false;
			}
			const outs = (0, vue.reactive)({});
			const outIds = (listKey) => outs[`${open.value.id}|${listKey}`] || [];
			function toggleStat(listKey, stat) {
				const groupId = String(open.value.id);
				const key = `${groupId}|${listKey}`;
				const id = idKey(stat.id);
				if (inGroup(stat, groupId)) {
					stat.groups = stat.groups.filter((groupKey) => String(groupKey) !== groupId);
					outs[key] = [...outs[key] || [], id];
				} else {
					stat.groups = [...stat.groups || [], groupId];
					outs[key] = (outs[key] || []).filter((outId) => outId !== id);
				}
			}
			function pickStats(listKey, ids) {
				const groupId = String(open.value.id);
				(props.stats[listKey] || []).forEach((stat) => {
					if (ids.includes(idKey(stat.id)) && !inGroup(stat, groupId)) stat.groups = [...stat.groups || [], groupId];
				});
			}
			const statDialog = (0, vue.reactive)({
				open: false,
				listKey: "columns_game",
				stat: null
			});
			function openAdd(listKey) {
				Object.assign(statDialog, {
					open: true,
					listKey,
					stat: null
				});
			}
			function openEdit(listKey, stat) {
				Object.assign(statDialog, {
					open: true,
					listKey,
					stat
				});
			}
			function applyStat(draft) {
				const { listKey, stat } = statDialog;
				statDialog.open = false;
				if (stat) {
					const wasHere = !!open.value && inGroup(stat, open.value.id);
					Object.assign(stat, draft, { id: stat.id });
					if (wasHere && !inGroup(stat, open.value.id)) {
						const outKey = `${open.value.id}|${listKey}`;
						outs[outKey] = [...outs[outKey] || [], idKey(stat.id)];
					}
					return;
				}
				props.stats[listKey] = [...props.stats[listKey] || [], {
					...draft,
					id: newStatId(props.stats)
				}];
			}
			function deleteStat(listKey, stat) {
				const key = idKey(stat.id);
				props.stats[listKey] = (props.stats[listKey] || []).filter((other) => other !== stat);
				Object.keys(outs).forEach((outKey) => {
					outs[outKey] = outs[outKey].filter((id) => id !== key);
				});
				if (highlight.season === key) highlight.season = "";
			}
			const highlight = (0, vue.reactive)({
				season: "",
				game: []
			});
			function toggleSource(seasonId) {
				highlight.season = highlight.season === seasonId ? "" : seasonId;
			}
			(0, vue.watch)(() => [highlight.season, props.stats.columns_season], () => {
				const stat = seasonById.value.get(highlight.season);
				const ids = [];
				if (idKey(stat?.game_field_id)) ids.push(idKey(stat.game_field_id));
				if ("calculated" === stat?.type) [stat.field_1, stat.field_2].forEach((id) => {
					const sourceStat = seasonById.value.get(idKey(id));
					if (sourceStat?.game_field_id) ids.push(idKey(sourceStat.game_field_id));
				});
				highlight.game = ids;
			}, { deep: true });
			const isGameHl = (stat) => highlight.game.includes(idKey(stat.id));
			const cellCls = (on) => ["sl-st-bc", { "is-hl": on }];
			const cols = (n) => `minmax(150px, 1fr) repeat(${n}, auto)`;
			const shownIn = (listKey) => (props.stats[listKey] || []).filter((stat) => "hidden" !== stat.visibility && open.value && inGroup(stat, open.value.id));
			const boxStats = (0, vue.computed)(() => shownIn("columns_game"));
			const seasonStats = (0, vue.computed)(() => shownIn("columns_season"));
			const SAMPLE_NAMES = ["J. Carter", "D. Mills"];
			const samplePlayers = (0, vue.computed)(() => {
				const abbrs = openIsCustom.value ? (open.value.roles || []).filter((id) => NO_POSITION !== id).map((id) => positionView(id).abbr).filter(Boolean) : [];
				return SAMPLE_NAMES.map((name, k) => {
					const abbr = abbrs[k] || abbrs[0];
					return abbr ? `${name} · ${abbr}` : name;
				});
			});
			const seasonPlayer = `${SAMPLE_NAMES[0]} · ${(/* @__PURE__ */ new Date()).getFullYear()}`;
			const teamPreset = (0, vue.computed)(() => props.meta.presets?.[props.config.sport]?.game_team_stats || []);
			const bars = (0, vue.computed)(() => (props.config.game_team_stats || []).slice(0, 6).map((item, index) => {
				const [home, away] = sampleTeamValues(item.name, index);
				const total = parseFloat(home) + parseFloat(away) || 1;
				return {
					key: item.id,
					name: item.name,
					home,
					away,
					homeWidth: (100 * parseFloat(home) / total).toFixed(1),
					awayWidth: (100 * parseFloat(away) / total).toFixed(1)
				};
			}));
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$10, [
					(0, vue.createElementVNode)("section", null, [
						(0, vue.createElementVNode)("h2", _hoisted_2$10, (0, vue.toDisplayString)((0, vue.unref)(st).playerStats), 1),
						(0, vue.createElementVNode)("p", _hoisted_3$10, (0, vue.toDisplayString)((0, vue.unref)(st).playerStatsDesc), 1),
						missing.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_4$10, [
							_cache[10] || (_cache[10] = (0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-warning",
								"aria-hidden": "true"
							}, null, -1)),
							(0, vue.createElementVNode)("span", null, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(st).missLead), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(st).missText), 1)]),
							openIsCustom.value ? ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, (0, vue.renderList)(missing.value, (pos) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									key: pos.id,
									type: "button",
									class: "sl-st-misschip",
									"aria-label": (0, vue.unref)(st).addPosTo(pos.name, openName.value),
									onClick: ($event) => addPosition(pos.id)
								}, [
									_cache[9] || (_cache[9] = (0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-plus-alt2",
										"aria-hidden": "true"
									}, null, -1)),
									pos.abbr ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_6$9, (0, vue.toDisplayString)(pos.abbr), 1)) : (0, vue.createCommentVNode)("", true),
									(0, vue.createTextVNode)((0, vue.toDisplayString)(pos.name), 1)
								], 8, _hoisted_5$9);
							}), 128)) : ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, (0, vue.renderList)(missing.value, (pos) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: pos.id,
									class: "sl-st-misschip is-text"
								}, [pos.abbr ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_7$8, (0, vue.toDisplayString)(pos.abbr), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(pos.name), 1)]);
							}), 128))
						])) : (0, vue.createCommentVNode)("", true),
						!groups.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_8$7, [(0, vue.createElementVNode)("div", _hoisted_9$7, [(0, vue.createElementVNode)("h2", _hoisted_10$7, (0, vue.toDisplayString)((0, vue.unref)(st).noGroups), 1)]), (0, vue.createElementVNode)("div", _hoisted_11$7, [(0, vue.createElementVNode)("p", _hoisted_12$7, (0, vue.toDisplayString)((0, vue.unref)(st).noGroupsText), 1), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: addGroup
						}, (0, vue.toDisplayString)((0, vue.unref)(st).addGroup), 1)])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.createElementVNode)("div", {
							class: "sl-st-gtabs",
							role: "tablist",
							"aria-label": (0, vue.unref)(st).groupTabs
						}, [(0, vue.createVNode)((0, vue.unref)(lo), {
							modelValue: __props.stats.stat_groups,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => __props.stats.stat_groups = $event),
							class: "sl-st-gtabsd",
							animation: 150,
							filter: "input",
							"prevent-on-filter": false
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(groups.value, (group) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: group.id,
									class: (0, vue.normalizeClass)(["sl-st-gtabw", {
										"is-on": isOpen(group),
										"is-unnamed": !group.name
									}]),
									role: "presentation"
								}, [isOpen(group) && renaming.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("label", _hoisted_14$7, (0, vue.toDisplayString)((0, vue.unref)(st).groupName), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									id: "sl-st-gname",
									ref_for: true,
									ref_key: "renameInput",
									ref: renameInput,
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => renameValue.value = $event),
									type: "text",
									class: "sl-st-gname",
									onKeydown: [(0, vue.withKeys)((0, vue.withModifiers)(endRename, ["prevent"]), ["enter"]), _cache[1] || (_cache[1] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => renaming.value = false, ["prevent"]), ["esc"]))],
									onBlur: endRename
								}, null, 40, _hoisted_15$7), [[vue.vModelText, renameValue.value]])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("button", {
									type: "button",
									role: "tab",
									class: "sl-st-gtab",
									"aria-selected": isOpen(group) ? "true" : "false",
									title: tabTitle(group),
									onClick: ($event) => openGroup(group)
								}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(groupNames.value[group.id]), 1), (0, vue.createElementVNode)("span", _hoisted_17$7, (0, vue.toDisplayString)(gameCount(group)), 1)], 8, _hoisted_16$7), isOpen(group) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									key: 0,
									type: "button",
									class: "sl-ss-ib",
									"aria-label": (0, vue.unref)(st).renameGroup(groupNames.value[group.id]),
									title: __props.s.renameShort,
									onClick: startRename
								}, [..._cache[11] || (_cache[11] = [(0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-edit",
									"aria-hidden": "true"
								}, null, -1)])], 8, _hoisted_18$6)) : (0, vue.createCommentVNode)("", true)], 64))], 2);
							}), 128))]),
							_: 1
						}, 8, ["modelValue"]), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link sl-st-addg",
							onClick: addGroup
						}, [_cache[12] || (_cache[12] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-plus-alt2",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).addGroup), 1)])], 8, _hoisted_13$7), open.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 0,
							class: "sl-st-panel",
							role: "tabpanel",
							"aria-label": openName.value
						}, [
							(0, vue.createElementVNode)("div", _hoisted_20$6, [openIsCustom.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_21$6, [
								(0, vue.createElementVNode)("span", _hoisted_22$6, (0, vue.toDisplayString)((0, vue.unref)(st).positions), 1),
								((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(openPositions.value, (pos) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: pos.id,
										class: "sl-st-pchip",
										title: pos.title
									}, [
										pos.abbr ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_24$5, (0, vue.toDisplayString)(pos.abbr), 1)) : (0, vue.createCommentVNode)("", true),
										(0, vue.createTextVNode)((0, vue.toDisplayString)(pos.name) + " ", 1),
										pos.also ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_25$5, "· " + (0, vue.toDisplayString)(pos.also), 1)) : (0, vue.createCommentVNode)("", true),
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "sl-ss-ib",
											"aria-label": (0, vue.unref)(st).removePos(pos.name, openName.value),
											title: __props.s.removeShort,
											onClick: ($event) => removePosition(pos.id)
										}, [..._cache[13] || (_cache[13] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-no-alt",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_26$5)
									], 8, _hoisted_23$5);
								}), 128)),
								(0, vue.createElementVNode)("div", {
									class: "sl-st-paddw",
									onFocusout: onPickerFocusOut,
									onKeydown: _cache[4] || (_cache[4] = (0, vue.withKeys)(($event) => posPickerOpen.value = false, ["esc"]))
								}, [(0, vue.createElementVNode)("button", {
									type: "button",
									class: "sl-st-padd",
									"aria-expanded": posPickerOpen.value ? "true" : "false",
									onClick: _cache[3] || (_cache[3] = ($event) => posPickerOpen.value = !posPickerOpen.value)
								}, [_cache[14] || (_cache[14] = (0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-plus-alt2",
									"aria-hidden": "true"
								}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).addPosition), 1)], 8, _hoisted_27$4), posPickerOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_28$4, [!freePositions.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_29$4, (0, vue.toDisplayString)((0, vue.unref)(st).allPositionsIn), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button-link sl-st-pall",
									onClick: addAllPositions
								}, (0, vue.toDisplayString)((0, vue.unref)(st).allPositions), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(freePositions.value, (pos) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
										key: pos.id,
										type: "button",
										class: "sl-st-popt",
										onClick: ($event) => addPosition(pos.id)
									}, [pos.abbr ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_31$4, (0, vue.toDisplayString)(pos.abbr), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(pos.name), 1)], 8, _hoisted_30$4);
								}), 128))], 64))])) : (0, vue.createCommentVNode)("", true)], 32)
							])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_32$3, [
								(0, vue.createElementVNode)("span", _hoisted_33$3, (0, vue.toDisplayString)((0, vue.unref)(st).rosterGroups), 1),
								((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(openRosterGroups.value, (name) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: name,
										class: "sl-st-pchip is-ro"
									}, (0, vue.toDisplayString)(name), 1);
								}), 128)),
								(0, vue.createElementVNode)("span", _hoisted_34$3, (0, vue.toDisplayString)((0, vue.unref)(st).rosterGroupsNote), 1)
							])), (0, vue.createElementVNode)("div", _hoisted_35$3, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button-link is-del",
								onClick: askDeleteGroup
							}, (0, vue.toDisplayString)((0, vue.unref)(st).deleteGroup), 1)])]),
							(0, vue.createElementVNode)("div", _hoisted_36$3, [(0, vue.createElementVNode)("div", _hoisted_37$3, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(st).preview), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(st).previewNote(openName.value)), 1)]), !boxStats.value.length && !seasonStats.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_38$3, (0, vue.toDisplayString)((0, vue.unref)(st).previewEmpty), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [boxStats.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 0,
								class: "sl-st-box",
								style: (0, vue.normalizeStyle)({ gridTemplateColumns: cols(boxStats.value.length) }),
								role: "table",
								"aria-label": (0, vue.unref)(st).gamePreview
							}, [(0, vue.createElementVNode)("div", _hoisted_40$3, [(0, vue.createElementVNode)("span", _hoisted_41$3, (0, vue.toDisplayString)(openName.value), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(boxStats.value, (stat) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: stat.id,
									class: (0, vue.normalizeClass)(cellCls(isGameHl(stat))),
									role: "columnheader",
									title: stat.name
								}, (0, vue.toDisplayString)(stat.abbr || stat.name), 11, _hoisted_42$3);
							}), 128))]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(samplePlayers.value, (player, k) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: k,
									class: "sl-st-br",
									role: "row"
								}, [(0, vue.createElementVNode)("span", _hoisted_43$3, (0, vue.toDisplayString)(player), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(boxStats.value, (stat) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: stat.id,
										class: (0, vue.normalizeClass)(cellCls(isGameHl(stat))),
										role: "cell"
									}, (0, vue.toDisplayString)((0, vue.unref)(sampleGameValue)(stat, k, gameById.value)), 3);
								}), 128))]);
							}), 128))], 12, _hoisted_39$3)) : (0, vue.createCommentVNode)("", true), seasonStats.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 1,
								class: "sl-st-box",
								style: (0, vue.normalizeStyle)({ gridTemplateColumns: cols(seasonStats.value.length) }),
								role: "table",
								"aria-label": (0, vue.unref)(st).seasonPreview
							}, [(0, vue.createElementVNode)("div", _hoisted_45$3, [(0, vue.createElementVNode)("span", _hoisted_46$3, (0, vue.toDisplayString)((0, vue.unref)(st).season), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(seasonStats.value, (stat) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: stat.id,
									class: (0, vue.normalizeClass)(cellCls(highlight.season === (0, vue.unref)(idKey)(stat.id))),
									role: "columnheader",
									title: stat.name
								}, (0, vue.toDisplayString)(stat.abbr || stat.name), 11, _hoisted_47$3);
							}), 128))]), (0, vue.createElementVNode)("div", _hoisted_48$3, [(0, vue.createElementVNode)("span", {
								class: "sl-st-bc is-name",
								role: "cell"
							}, (0, vue.toDisplayString)(seasonPlayer)), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(seasonStats.value, (stat) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: stat.id,
									class: (0, vue.normalizeClass)(cellCls(highlight.season === (0, vue.unref)(idKey)(stat.id))),
									role: "cell"
								}, (0, vue.toDisplayString)((0, vue.unref)(sampleSeasonValue)(stat, seasonById.value, gameById.value)), 3);
							}), 128))])], 12, _hoisted_44$3)) : (0, vue.createCommentVNode)("", true)], 64))]),
							(0, vue.createElementVNode)("div", _hoisted_49$3, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(LIST_KEYS, (listKey) => {
								return (0, vue.createVNode)(_sfc_main$12, {
									key: listKey + open.value.id,
									"list-key": listKey,
									stats: __props.stats,
									group: open.value,
									"group-name": openName.value,
									"group-names": groupNames.value,
									"out-ids": outIds(listKey),
									"with-data": withData.value,
									highlight,
									s: __props.s,
									onToggle: (stat) => toggleStat(listKey, stat),
									onSource: toggleSource,
									onPick: (ids) => pickStats(listKey, ids),
									onAdd: ($event) => openAdd(listKey),
									onEdit: (stat) => openEdit(listKey, stat),
									onDelete: (stat) => deleteStat(listKey, stat)
								}, null, 8, [
									"list-key",
									"stats",
									"group",
									"group-name",
									"group-names",
									"out-ids",
									"with-data",
									"highlight",
									"s",
									"onToggle",
									"onPick",
									"onAdd",
									"onEdit",
									"onDelete"
								]);
							}), 64))]),
							(0, vue.createElementVNode)("p", _hoisted_50$3, (0, vue.toDisplayString)((0, vue.unref)(st).foot), 1)
						], 8, _hoisted_19$6)) : (0, vue.createCommentVNode)("", true)], 64)),
						!__props.meta.premium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_51$3, [
							(0, vue.createElementVNode)("span", _hoisted_52$3, [(0, vue.createVNode)(_sfc_main$18, {
								name: "stats",
								size: 20
							})]),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(st).teaser), 1),
							(0, vue.createElementVNode)("a", {
								href: __props.meta.premiumUrl,
								target: "_blank",
								rel: "noopener"
							}, (0, vue.toDisplayString)((0, vue.unref)(st).seePremium), 9, _hoisted_53$3)
						])) : (0, vue.createCommentVNode)("", true)
					]),
					(0, vue.createElementVNode)("section", null, [
						(0, vue.createElementVNode)("h2", _hoisted_54$3, (0, vue.toDisplayString)((0, vue.unref)(st).teamStats), 1),
						(0, vue.createElementVNode)("p", _hoisted_55$3, (0, vue.toDisplayString)((0, vue.unref)(st).teamStatsDesc), 1),
						(0, vue.createElementVNode)("div", _hoisted_56$3, [(0, vue.createVNode)(_sfc_main$16, {
							modelValue: __props.config.game_team_stats,
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => __props.config.game_team_stats = $event),
							"list-key": "game_team_stats",
							labels: __props.s.lists.game_team_stats,
							s: __props.s,
							"preset-list": teamPreset.value,
							suggestions: teamPreset.value.map((item) => ({
								name: item.name,
								abbr: ""
							})),
							"sport-title": __props.meta.sportTitle,
							onUsePreset: _cache[6] || (_cache[6] = ($event) => emit("use-list", "game_team_stats"))
						}, null, 8, [
							"modelValue",
							"labels",
							"s",
							"preset-list",
							"suggestions",
							"sport-title"
						]), (0, vue.createElementVNode)("div", _hoisted_57$3, [(0, vue.createElementVNode)("div", _hoisted_58$3, [(0, vue.createElementVNode)("h2", _hoisted_59$3, [
							(0, vue.createVNode)(_sfc_main$18, {
								class: "sl-ss-hicon",
								name: "game",
								size: 20
							}),
							(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(st).preview) + " ", 1),
							bars.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_60$2, (0, vue.toDisplayString)((0, vue.unref)(st).barNote(bars.value.length)), 1)) : (0, vue.createCommentVNode)("", true)
						])]), (0, vue.createElementVNode)("div", _hoisted_61$2, [!bars.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_62$2, (0, vue.toDisplayString)((0, vue.unref)(st).barEmpty), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("div", _hoisted_63$2, [
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(st).homeTeam), 1),
							(0, vue.createElementVNode)("span", _hoisted_64$2, (0, vue.toDisplayString)((0, vue.unref)(st).sampleValues), 1),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(st).awayTeam), 1)
						]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(bars.value, (bar) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: bar.key,
								class: "sl-st-bar"
							}, [
								(0, vue.createElementVNode)("span", _hoisted_65$2, (0, vue.toDisplayString)(bar.name), 1),
								(0, vue.createElementVNode)("span", _hoisted_66$2, (0, vue.toDisplayString)(bar.home), 1),
								(0, vue.createElementVNode)("span", _hoisted_67$2, [(0, vue.createElementVNode)("i", { style: (0, vue.normalizeStyle)({ width: bar.homeWidth + "%" }) }, null, 4), (0, vue.createElementVNode)("i", { style: (0, vue.normalizeStyle)({ width: bar.awayWidth + "%" }) }, null, 4)]),
								(0, vue.createElementVNode)("span", _hoisted_68$2, (0, vue.toDisplayString)(bar.away), 1)
							]);
						}), 128))], 64))])])])
					]),
					(0, vue.createVNode)(_sfc_main$11, {
						open: statDialog.open,
						"list-key": statDialog.listKey,
						stat: statDialog.stat,
						stats: __props.stats,
						groups: groups.value.map((group) => ({
							id: group.id,
							name: groupNames.value[group.id]
						})),
						"group-id": open.value ? open.value.id : "",
						"group-name": openName.value,
						s: __props.s,
						onApply: applyStat,
						onCancel: _cache[7] || (_cache[7] = ($event) => statDialog.open = false)
					}, null, 8, [
						"open",
						"list-key",
						"stat",
						"stats",
						"groups",
						"group-id",
						"group-name",
						"s"
					]),
					(0, vue.createVNode)(_sfc_main$17, {
						open: deleteAsk.value,
						title: (0, vue.unref)(st).deleteGroupTitle(openName.value),
						text: (0, vue.unref)(st).deleteGroupText,
						"confirm-label": (0, vue.unref)(st).delete,
						"cancel-label": __props.s.cancel,
						onConfirm: deleteGroup,
						onCancel: _cache[8] || (_cache[8] = ($event) => deleteAsk.value = false)
					}, null, 8, [
						"open",
						"title",
						"text",
						"confirm-label",
						"cancel-label"
					])
				]);
			};
		}
	};
	// src/vue/admin-sport-setup/helpers/ownSvg.js
	/**
	* "Your own SVG" in the admin (0.15.0 Phase 5.4c-2b): the browser twin of
	* `Sports_Leagues_Event::sanitize_custom_svg()`, so a pasted icon shows as it will be saved.
	*
	* The result is plain data (tag + checked attributes), drawn with `h()` by OwnSvgShapes - never put into
	* the page as markup. The server checks the code again on Save and its answer replaces what was pasted.
	* Keep the rules in step with the PHP side.
	*/
	var SVG_NS = "http://www.w3.org/2000/svg";
	var NUMBER = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?(?:px|%)?$/;
	var PLAIN = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
	var GEOMETRY = {
		path: ["d"],
		circle: [
			"cx",
			"cy",
			"r"
		],
		ellipse: [
			"cx",
			"cy",
			"rx",
			"ry"
		],
		rect: [
			"x",
			"y",
			"width",
			"height",
			"rx",
			"ry"
		],
		line: [
			"x1",
			"y1",
			"x2",
			"y2"
		],
		polyline: ["points"],
		polygon: ["points"],
		g: []
	};
	var SHARED = {
		transform: /^(?:\s*(?:matrix|translate|scale|rotate|skewX|skewY)\s*\([0-9eE\s,.+-]*\)\s*,?)+$/,
		"stroke-width": NUMBER,
		"stroke-linecap": /^(?:butt|round|square)$/,
		"stroke-linejoin": /^(?:miter|round|bevel|arcs|miter-clip)$/,
		"fill-rule": /^(?:nonzero|evenodd)$/,
		"clip-rule": /^(?:nonzero|evenodd)$/
	};
	var SPECIAL = {
		d: /^[MmZzLlHhVvCcSsQqTtAa0-9eE\s,.+-]+$/,
		points: /^[0-9eE\s,.+-]+$/
	};
	var MAX_BYTES = 32768;
	var MAX_ELEMENTS = 500;
	var MAX_DEPTH = 10;
	var isSvgNs = (node) => !node.namespaceURI || SVG_NS === node.namespaceURI;
	function paintOf(element, inherited) {
		return ["fill", "stroke"].map((name, index) => {
			if (!element.hasAttribute(name)) return inherited[index];
			return ["none", "transparent"].includes(element.getAttribute(name).trim().toLowerCase()) ? "none" : "currentColor";
		});
	}
	function attributesOf(element, geometry) {
		const attrs = {};
		const rules = { ...SHARED };
		geometry.forEach((name) => {
			rules[name] = SPECIAL[name] || NUMBER;
		});
		Object.entries(rules).forEach(([name, pattern]) => {
			const value = element.hasAttributeNS(null, name) ? element.getAttributeNS(null, name).trim() : "";
			if (value && pattern.test(value)) attrs[name] = value;
		});
		return attrs;
	}
	function shapesOf(node, paint, depth, counter) {
		const nodes = [];
		for (const child of node.children) {
			const tag = child.localName;
			if (!Object.hasOwn(GEOMETRY, tag) || !isSvgNs(child)) continue;
			if (++counter.n > MAX_ELEMENTS) break;
			const childPaint = paintOf(child, paint);
			if ("g" === tag) {
				const children = depth < MAX_DEPTH ? shapesOf(child, childPaint, depth + 1, counter) : [];
				if (children.length) nodes.push({
					tag,
					attrs: attributesOf(child, []),
					children
				});
				continue;
			}
			nodes.push({
				tag,
				attrs: {
					...attributesOf(child, GEOMETRY[tag]),
					fill: childPaint[0],
					stroke: childPaint[1]
				},
				children: []
			});
		}
		return nodes;
	}
	var cache = /* @__PURE__ */ new Map();
	/**
	* Parse SVG code into drawable shapes.
	*
	* @param {string} code SVG code (pasted, or a saved `custom_svg`).
	* @returns {object} { ok: true, viewBox, attrs, nodes } or { ok: false, error: 'empty' | 'big' | 'entity' | 'invalid' | 'noShapes' }.
	*/
	function parseOwnSvg(code) {
		const text = String(code || "").trim();
		if (cache.has(text)) return cache.get(text);
		const result = parse(text);
		if (cache.size > 50) cache.clear();
		cache.set(text, result);
		return result;
	}
	function parse(text) {
		if (!text) return {
			ok: false,
			error: "empty"
		};
		if (new TextEncoder().encode(text).length > MAX_BYTES) return {
			ok: false,
			error: "big"
		};
		if (/<!ENTITY/i.test(text)) return {
			ok: false,
			error: "entity"
		};
		const doc = new window.DOMParser().parseFromString(text.replace(/<!DOCTYPE[^>[]*>/i, ""), "image/svg+xml");
		const root = doc.documentElement;
		if (!root || doc.getElementsByTagName("parsererror").length || "svg" !== root.localName || !isSvgNs(root)) return {
			ok: false,
			error: "invalid"
		};
		const nodes = shapesOf(root, paintOf(root, ["currentColor", "none"]), 0, { n: 0 });
		if (!nodes.length) return {
			ok: false,
			error: "noShapes"
		};
		let viewBox = (root.getAttribute("viewBox") || "").trim().split(/[\s,]+/);
		if (4 !== viewBox.length || viewBox.some((part) => !PLAIN.test(part))) {
			const width = (root.getAttribute("width") || "").trim().replace(/px$/, "");
			const height = (root.getAttribute("height") || "").trim().replace(/px$/, "");
			viewBox = PLAIN.test(width) && PLAIN.test(height) && parseFloat(width) > 0 && parseFloat(height) > 0 ? [
				"0",
				"0",
				width,
				height
			] : [
				"0",
				"0",
				"24",
				"24"
			];
		}
		return {
			ok: true,
			viewBox: viewBox.join(" "),
			attrs: attributesOf(root, []),
			nodes
		};
	}
	// src/vue/admin-sport-setup/helpers/events.js
	/**
	* Game Events tab helpers (0.15.0 Phase 5.4c).
	*
	* Rows are the `sports_leagues_event` option rows as `get_configurator_events()` returns them: `name` is the
	* slug (saved games store it in `sl_events.type`, exact case), `displayName` the name people see.
	*/
	var PLACES = {
		show_in_game_header: {
			off: "no",
			on: "player_icon",
			time: "player_icon_time"
		},
		show_in_players_block: {
			off: "no",
			on: "icon",
			time: "icon_time"
		},
		show_in_commentary_block: {
			off: "no",
			on: "yes",
			time: ""
		},
		show_in_timeline: {
			off: "no",
			on: "yes",
			time: ""
		}
	};
	var isOn = (row, place) => "no" !== (row[place] ?? "no");
	var hasTime = (row, place) => PLACES[place].time && PLACES[place].time === row[place];
	function setOn(row, place, on) {
		row[place] = on ? PLACES[place].on : PLACES[place].off;
	}
	function setTime(row, place, time) {
		row[place] = time ? PLACES[place].time : PLACES[place].on;
	}
	var eventName = (row) => (row.displayName || "").trim() || row.name || "";
	/**
	* Saved games hold this type, but none of its events has a player (an API import): the site's game header
	* and player lists can't show it (`get_usage_counts()` `no_player`).
	*
	* @param {object} usage { events, games, no_player }
	* @returns {boolean} No event of the type has a player.
	*/
	var withoutPlayer = (usage) => !!usage && usage.events > 0 && (usage.no_player || 0) >= usage.events;
	/**
	* The slug a new event gets from its name: lower case, letters / digits / "_" (the old screen's rule).
	* A name with no Latin letter or digit gets "event-N"; a slug already taken, also in another case, gets "_2", "_3" ...
	*
	* @param {string} name  Name as typed.
	* @param {Array}  rows  Event rows.
	* @returns {string} Slug (matches the server's `^[A-Za-z0-9_-]{1,100}$`).
	*/
	function slugFor(name, rows) {
		const taken = new Set(rows.map((row) => String(row.name).toLowerCase()));
		let base = String(name).toLowerCase().trim().replace(/[^a-z0-9\s_-]/g, "").replace(/[\s-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 90);
		if (!base) {
			let n = 1;
			while (taken.has("event-" + n)) n++;
			return "event-" + n;
		}
		let slug = base;
		let n = 2;
		while (taken.has(slug)) slug = base + "_" + n++;
		return slug;
	}
	/**
	* The event type that already carries this name (case-insensitive, name or slug), or null.
	*
	* @param {string} name Name as typed.
	* @param {Array}  rows Event rows.
	* @returns {object|null} Row.
	*/
	function nameOwner(name, rows) {
		const wanted = String(name).trim().toLowerCase();
		if (!wanted) return null;
		return rows.find((row) => eventName(row).toLowerCase() === wanted || String(row.name).toLowerCase() === wanted) || null;
	}
	/**
	* What a row's icon tile shows.
	*
	* Same order as the site (`get_event_icon_url()`): a listed icon, else the event's own SVG, else the upload.
	*
	* @param {object} row   Event row.
	* @param {Map}    icons Slug => admin icon (`get_admin_icons()`).
	* @returns {object} { kind: 'svg' | 'own' | 'img' | '', paths, svg, color, url, builtin }
	*/
	function iconOf(row, icons) {
		const icon = row.icon ? icons.get(row.icon) : null;
		if (icon && icon.paths.length) return {
			kind: "svg",
			paths: icon.paths,
			color: row.icon_color || icon.color || "",
			builtin: icon
		};
		if (icon && icon.url) return {
			kind: "img",
			url: icon.url
		};
		const own = !icon && row.custom_svg ? parseOwnSvg(row.custom_svg) : null;
		if (own?.ok) return {
			kind: "own",
			svg: own,
			color: row.icon_color || ""
		};
		if (!row.icon && row.custom_icon) return {
			kind: "img",
			url: row.custom_icon
		};
		return { kind: "" };
	}
	/**
	* A copy of the rows to post: the list index `id` is set on load and means nothing to the server.
	*
	* @param {Array} rows Event rows.
	* @returns {Array} Rows.
	*/
	var rowsToSave = (rows) => rows.map((row) => {
		const { id, ...rest } = row;
		return rest;
	});
	// src/vue/admin-sport-setup/components/OwnSvgShapes.js
	/**
	* The shapes of an event's own SVG (parseOwnSvg()), drawn as Vue nodes inside an <svg>: tags and
	* attributes come from a whitelist, so nothing pasted reaches the page as markup (no v-html).
	* Inside an <svg> parent Vue creates them in the SVG namespace.
	*/
	var draw = (nodes) => nodes.map((node, index) => (0, vue.h)(node.tag, {
		key: index,
		...node.attrs
	}, node.children.length ? draw(node.children) : void 0));
	var OwnSvgShapes = (props) => draw(props.nodes || []);
	OwnSvgShapes.props = { nodes: {
		type: Array,
		default: () => []
	} };
	// src/vue/admin-sport-setup/components/EventIcon.vue
	var _hoisted_1$9 = ["width", "height"];
	var _hoisted_2$9 = ["d"];
	var _hoisted_3$9 = [
		"width",
		"height",
		"viewBox"
	];
	var _hoisted_4$9 = [
		"src",
		"width",
		"height"
	];
	var _sfc_main$9 = {
		__name: "EventIcon",
		props: {
			row: {
				type: Object,
				default: null
			},
			icon: {
				type: Object,
				default: null
			},
			svg: {
				type: String,
				default: ""
			},
			color: {
				type: String,
				default: ""
			},
			icons: {
				type: Map,
				default: () => /* @__PURE__ */ new Map()
			},
			size: {
				type: Number,
				default: 24
			}
		},
		setup(__props) {
			/**
			* An event's icon as the site prints it (`Sports_Leagues_Event::get_event_icon_svg()`): a built-in icon is
			* drawn inline in the event's colour, else the icon's own default, else the text colour; an own SVG
			* ("Your own SVG") is drawn from its checked shapes in the event's colour, else the text colour; an uploaded
			* or filter-added icon is its image. Pass `row` for an event, `icon` (+ `color`) for a picker tile, or
			* `svg` (+ `color`) for a pasted SVG.
			*/
			const props = __props;
			const view = (0, vue.computed)(() => {
				if (props.row) return iconOf(props.row, props.icons);
				if (props.svg) {
					const own = parseOwnSvg(props.svg);
					return own.ok ? {
						kind: "own",
						svg: own,
						color: props.color
					} : { kind: "" };
				}
				if (props.icon?.paths?.length) return {
					kind: "svg",
					paths: props.icon.paths,
					color: props.color || props.icon.color || ""
				};
				return props.icon?.url ? {
					kind: "img",
					url: props.icon.url
				} : { kind: "" };
			});
			return (_ctx, _cache) => {
				return "svg" === view.value.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					key: 0,
					class: "sl-ev-svg",
					width: __props.size,
					height: __props.size,
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					style: (0, vue.normalizeStyle)(view.value.color ? { color: view.value.color } : null),
					"aria-hidden": "true",
					focusable: "false"
				}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(view.value.paths, (d, i) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("path", {
						key: i,
						d
					}, null, 8, _hoisted_2$9);
				}), 128))], 12, _hoisted_1$9)) : "own" === view.value.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", (0, vue.mergeProps)({
					key: 1,
					class: "sl-ev-svg is-own",
					width: __props.size,
					height: __props.size,
					viewBox: view.value.svg.viewBox
				}, view.value.svg.attrs, {
					style: view.value.color ? { color: view.value.color } : null,
					"aria-hidden": "true",
					focusable: "false"
				}), [(0, vue.createVNode)((0, vue.unref)(OwnSvgShapes), { nodes: view.value.svg.nodes }, null, 8, ["nodes"])], 16, _hoisted_3$9)) : "img" === view.value.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
					key: 2,
					class: "sl-ev-img",
					src: view.value.url,
					width: __props.size,
					height: __props.size,
					alt: ""
				}, null, 8, _hoisted_4$9)) : (0, vue.createCommentVNode)("", true);
			};
		}
	};
	// src/vue/admin-sport-setup/components/EventIconPicker.vue
	var _hoisted_1$8 = ["aria-label"];
	var _hoisted_2$8 = { class: "sl-ev-pop-g" };
	var _hoisted_3$8 = ["aria-label"];
	var _hoisted_4$8 = [
		"aria-pressed",
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_5$8 = { class: "sl-ev-pop-o" };
	var _hoisted_6$8 = ["aria-expanded"];
	var _hoisted_7$7 = { class: "sl-ev-own-r" };
	var _hoisted_8$6 = [
		"aria-label",
		"aria-describedby",
		"aria-invalid"
	];
	var _hoisted_9$6 = ["id"];
	var _hoisted_10$6 = {
		key: 1,
		class: "sl-ev-pop-c"
	};
	var _hoisted_11$6 = { class: "sl-ev-pop-g" };
	var _hoisted_12$6 = { class: "sl-ev-pop-cr" };
	var _hoisted_13$6 = ["value", "aria-label"];
	var _hoisted_14$6 = {
		key: 0,
		class: "sl-ev-cv"
	};
	var _hoisted_15$6 = {
		key: 1,
		class: "sl-ev-cv"
	};
	var _hoisted_16$6 = { class: "sl-ev-pop-n" };
	var _hoisted_17$6 = { class: "sl-ev-pop-f" };
	var _sfc_main$8 = {
		__name: "EventIconPicker",
		props: {
			row: {
				type: Object,
				required: true
			},
			name: {
				type: String,
				default: ""
			},
			label: {
				type: String,
				default: ""
			},
			icons: {
				type: Array,
				required: true
			},
			sport: {
				type: String,
				default: ""
			},
			sportTitles: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			}
		},
		emits: ["close"],
		setup(__props, { emit: __emit }) {
			/**
			* Icon picker on an event's icon tile (boards 5h + 5j section 7): this site's sport first, General under it,
			* the other sports folded behind one link. Tiles show each icon's default colour; the Colour row sets the
			* event's `icon_color` (empty = the icon's own colour). "Your own SVG" takes pasted code: only its shapes
			* are kept (helpers/ownSvg.js, again on the server at Save). Upload picks an image from the Media Library.
			* Works on the row it gets (an event row, or the add row's draft): nothing is stored until Save.
			*/
			const props = __props;
			const emit = __emit;
			const ev = props.s.ev;
			const root = (0, vue.ref)(null);
			const groups = (0, vue.computed)(() => {
				const bySport = /* @__PURE__ */ new Map();
				props.icons.forEach((icon) => {
					const key = icon.sport || "all";
					if (!bySport.has(key)) bySport.set(key, []);
					bySport.get(key).push(icon);
				});
				const order = [];
				if (props.sport && "all" !== props.sport && bySport.has(props.sport)) order.push(props.sport);
				if (bySport.has("all")) order.push("all");
				bySport.forEach((list, key) => {
					if (!order.includes(key)) order.push(key);
				});
				return order.map((key, index) => ({
					key,
					title: "all" === key ? ev.general : props.sportTitles[key] || key,
					icons: bySport.get(key),
					folded: index >= (order[0] === "all" ? 1 : 2)
				}));
			});
			const ownKey = groups.value.find((group) => group.folded && group.icons.some((icon) => icon.slug === props.row.icon))?.key || "";
			const moreOpen = (0, vue.ref)(false);
			const isShown = (group) => !group.folded || group.key === ownKey || moreOpen.value;
			const foldedGroups = (0, vue.computed)(() => groups.value.filter((group) => !isShown(group)));
			const foldedCount = (0, vue.computed)(() => foldedGroups.value.reduce((sum, group) => sum + group.icons.length, 0));
			const shownGroups = (0, vue.computed)(() => groups.value.filter(isShown));
			const iconMap = (0, vue.computed)(() => new Map(props.icons.map((icon) => [icon.slug, icon])));
			const current = (0, vue.computed)(() => iconOf(props.row, iconMap.value));
			const ownInUse = (0, vue.computed)(() => "own" === current.value.kind);
			const colorable = (0, vue.computed)(() => {
				if ("svg" === current.value.kind) return {
					color: current.value.builtin.color || "",
					own: false
				};
				return ownInUse.value ? {
					color: "",
					own: true
				} : null;
			});
			const ownId = "sl-ev-own-" + Math.random().toString(36).slice(2, 8);
			const ownOpen = (0, vue.ref)(!!props.row.custom_svg);
			const ownCode = (0, vue.ref)(props.row.custom_svg || "");
			const ownParsed = (0, vue.computed)(() => parseOwnSvg(ownCode.value));
			const ownError = (0, vue.computed)(() => ownParsed.value.ok || "empty" === ownParsed.value.error ? "" : ev.ownSvgErrors[ownParsed.value.error]);
			function useOwn() {
				props.row.icon = "";
				props.row.custom_icon = "";
				props.row.custom_icon_id = "";
				props.row.custom_svg = ownCode.value.trim();
			}
			function onOwnInput() {
				if (ownParsed.value.ok) useOwn();
				else if ("empty" === ownParsed.value.error && props.row.custom_svg) props.row.custom_svg = "";
			}
			function pick(slug) {
				props.row.icon = slug;
				props.row.custom_icon = "";
				props.row.custom_icon_id = "";
				props.row.custom_svg = "";
			}
			function removeIcon() {
				props.row.icon = "";
				props.row.custom_icon = "";
				props.row.custom_icon_id = "";
				props.row.custom_svg = "";
				ownCode.value = "";
			}
			let frame = null;
			function upload() {
				if (!window.wp?.media) return;
				if (!frame) {
					frame = window.wp.media({
						title: ev.selectIcon,
						library: { type: "image" },
						button: { text: ev.selectIcon },
						multiple: false
					});
					frame.on("select", () => {
						const attachment = frame.state().get("selection").first().toJSON();
						if (attachment?.url) {
							props.row.icon = "";
							props.row.custom_svg = "";
							props.row.custom_icon = attachment.url;
							props.row.custom_icon_id = String(attachment.id || "");
						}
					});
				}
				frame.open();
			}
			function onPointerDown(event) {
				if (root.value?.contains(event.target) || event.target.closest?.(".sl-ev-ico.is-open, .media-modal, .media-modal-backdrop")) return;
				emit("close", false);
			}
			(0, vue.onMounted)(() => {
				document.addEventListener("pointerdown", onPointerDown);
				(0, vue.nextTick)(() => (root.value?.querySelector(".sl-ev-pop-i .is-on") || root.value?.querySelector(".sl-ev-pop-i button"))?.focus());
			});
			(0, vue.onBeforeUnmount)(() => document.removeEventListener("pointerdown", onPointerDown));
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					ref_key: "root",
					ref: root,
					class: "sl-ev-pop",
					role: "dialog",
					"aria-label": __props.label,
					onKeydown: _cache[5] || (_cache[5] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => emit("close", true), ["stop", "prevent"]), ["esc"]))
				}, [
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(shownGroups.value, (group) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: group.key }, [(0, vue.createElementVNode)("div", _hoisted_2$8, (0, vue.toDisplayString)(group.title), 1), (0, vue.createElementVNode)("div", {
							class: "sl-ev-pop-i",
							role: "group",
							"aria-label": group.title
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(group.icons, (icon) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: icon.slug,
								type: "button",
								class: (0, vue.normalizeClass)({ "is-on": icon.slug === __props.row.icon }),
								"aria-pressed": icon.slug === __props.row.icon ? "true" : "false",
								"aria-label": icon.label,
								title: icon.label,
								onClick: ($event) => pick(icon.slug)
							}, [(0, vue.createVNode)(_sfc_main$9, {
								icon,
								size: 24
							}, null, 8, ["icon"])], 10, _hoisted_4$8);
						}), 128))], 8, _hoisted_3$8)], 64);
					}), 128)),
					foldedGroups.value.length && !moreOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						type: "button",
						class: "button-link sl-ev-more",
						"aria-expanded": "false",
						onClick: _cache[0] || (_cache[0] = ($event) => moreOpen.value = true)
					}, [_cache[6] || (_cache[6] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-arrow-down-alt2",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).otherSports(foldedGroups.value.map((group) => group.title).join(", "), foldedCount.value)), 1)])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_5$8, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link sl-ev-own-tg",
						"aria-expanded": ownOpen.value ? "true" : "false",
						"aria-controls": ownId,
						onClick: _cache[1] || (_cache[1] = ($event) => ownOpen.value = !ownOpen.value)
					}, [(0, vue.createElementVNode)("span", {
						class: (0, vue.normalizeClass)(["dashicons", ownOpen.value ? "dashicons-arrow-up-alt2" : "dashicons-arrow-down-alt2"]),
						"aria-hidden": "true"
					}, null, 2), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).ownSvg), 1)], 8, _hoisted_6$8), ownOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						id: ownId,
						class: "sl-ev-own"
					}, [
						(0, vue.createElementVNode)("div", _hoisted_7$7, [(0, vue.withDirectives)((0, vue.createElementVNode)("textarea", {
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => ownCode.value = $event),
							class: "sl-ev-own-t",
							rows: "4",
							spellcheck: "false",
							autocomplete: "off",
							"aria-label": (0, vue.unref)(ev).ownSvgOf(__props.name),
							"aria-describedby": ownId + "-n",
							"aria-invalid": ownError.value ? "true" : "false",
							placeholder: "<svg viewBox=\"0 0 24 24\">…</svg>",
							onInput: onOwnInput
						}, null, 40, _hoisted_8$6), [[vue.vModelText, ownCode.value]]), (0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(["sl-ev-own-p", { "is-on": ownInUse.value }]),
							"aria-hidden": "true"
						}, [ownParsed.value.ok ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$9, {
							key: 0,
							svg: ownCode.value,
							color: __props.row.icon_color,
							size: 32
						}, null, 8, ["svg", "color"])) : (0, vue.createCommentVNode)("", true)], 2)]),
						(0, vue.createElementVNode)("p", {
							id: ownId + "-n",
							class: (0, vue.normalizeClass)(["sl-ev-pop-n", { "is-error": ownError.value }]),
							role: "status"
						}, (0, vue.toDisplayString)(ownError.value || (ownInUse.value ? (0, vue.unref)(ev).ownSvgInUse : (0, vue.unref)(ev).ownSvgNote)), 11, _hoisted_9$6),
						ownParsed.value.ok && !ownInUse.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							type: "button",
							class: "button button-small sl-ev-own-u",
							onClick: useOwn
						}, (0, vue.toDisplayString)((0, vue.unref)(ev).useOwnSvg), 1)) : (0, vue.createCommentVNode)("", true)
					])) : (0, vue.createCommentVNode)("", true)]),
					colorable.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_10$6, [
						(0, vue.createElementVNode)("div", _hoisted_11$6, (0, vue.toDisplayString)((0, vue.unref)(ev).colour), 1),
						(0, vue.createElementVNode)("div", _hoisted_12$6, [
							(0, vue.createElementVNode)("input", {
								type: "color",
								value: __props.row.icon_color || colorable.value.color || "#1e1e1e",
								"aria-label": (0, vue.unref)(ev).iconColorOf(__props.name),
								onInput: _cache[3] || (_cache[3] = ($event) => __props.row.icon_color = $event.target.value)
							}, null, 40, _hoisted_13$6),
							__props.row.icon_color ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_14$6, (0, vue.toDisplayString)(__props.row.icon_color), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_15$6, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).defaultColor) + " ", 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(colorable.value.color || (0, vue.unref)(ev).textColor), 1)])),
							__props.row.icon_color ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 2,
								type: "button",
								class: "button-link",
								onClick: _cache[4] || (_cache[4] = ($event) => __props.row.icon_color = "")
							}, (0, vue.toDisplayString)((0, vue.unref)(ev).clear), 1)) : (0, vue.createCommentVNode)("", true)
						]),
						(0, vue.createElementVNode)("p", _hoisted_16$6, (0, vue.toDisplayString)(__props.row.icon_color ? (0, vue.unref)(ev).iconColorSetNote : colorable.value.own ? (0, vue.unref)(ev).ownColorNote : (0, vue.unref)(ev).iconColorNote), 1)
					])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_17$6, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-small",
						onClick: upload
					}, (0, vue.toDisplayString)((0, vue.unref)(ev).uploadIcon), 1), __props.row.icon || __props.row.custom_icon || __props.row.custom_svg ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						type: "button",
						class: "button-link button-link-delete",
						onClick: removeIcon
					}, (0, vue.toDisplayString)((0, vue.unref)(ev).removeIcon), 1)) : (0, vue.createCommentVNode)("", true)])
				], 40, _hoisted_1$8);
			};
		}
	};
	// src/vue/admin-sport-setup/components/EventsPreview.vue
	var _hoisted_1$7 = { class: "sl-ev-card sl-ev-prev" };
	var _hoisted_2$7 = { class: "sl-ev-ch" };
	var _hoisted_3$7 = { class: "sl-ev-cnt" };
	var _hoisted_4$7 = { class: "sl-ev-ps" };
	var _hoisted_5$7 = { class: "sl-ev-psh" };
	var _hoisted_6$7 = { class: "sl-ev-gh" };
	var _hoisted_7$6 = { class: "sl-ev-ghs" };
	var _hoisted_8$5 = { class: "sl-ev-ght" };
	var _hoisted_9$5 = { class: "sl-ev-ght" };
	var _hoisted_10$5 = {
		key: 0,
		class: "sl-ev-ghe"
	};
	var _hoisted_11$5 = {
		key: 0,
		class: "sl-ev-evt"
	};
	var _hoisted_12$5 = {
		key: 0,
		class: "sl-ev-pnone"
	};
	var _hoisted_13$5 = {
		key: 1,
		class: "sl-ev-legend"
	};
	var _hoisted_14$5 = { class: "sl-ev-ps" };
	var _hoisted_15$5 = { class: "sl-ev-psh" };
	var _hoisted_16$5 = { class: "sl-ev-plist" };
	var _hoisted_17$5 = { class: "sl-ev-prn" };
	var _hoisted_18$5 = { class: "sl-ev-prname" };
	var _hoisted_19$5 = {
		key: 0,
		class: "sl-ev-legend"
	};
	var _hoisted_20$5 = {
		key: 0,
		class: "sl-ev-ps"
	};
	var _hoisted_21$5 = { class: "sl-ev-psh" };
	var _hoisted_22$5 = {
		key: 0,
		class: "sl-ev-cmw"
	};
	var _hoisted_23$4 = { class: "sl-ev-cms" };
	var _hoisted_24$4 = { class: "sl-ev-cmm" };
	var _hoisted_25$4 = { class: "sl-ev-cms" };
	var _hoisted_26$4 = {
		key: 1,
		class: "sl-ev-pnone"
	};
	var _sfc_main$7 = {
		__name: "EventsPreview",
		props: {
			events: {
				type: Array,
				required: true
			},
			usage: {
				type: Object,
				required: true
			},
			icons: {
				type: Map,
				required: true
			},
			selected: {
				type: String,
				default: ""
			},
			premium: {
				type: Boolean,
				default: false
			},
			s: {
				type: Object,
				required: true
			}
		},
		setup(__props) {
			/**
			* Live preview of the Game Events tab (board 5h): one sample game where every event type happens once,
			* shown in the three places the site prints events - and only where the row's switches put it.
			* Neutral sample teams and players (owner pick, session 48); the selected event is highlighted.
			*/
			const props = __props;
			const ev = props.s.ev;
			const PEOPLE = [
				{
					num: "5",
					name: "Jordan Carter",
					short: "J. Carter",
					side: "home"
				},
				{
					num: "30",
					name: "Daniel Novak",
					short: "D. Novak",
					side: "away"
				},
				{
					num: "11",
					name: "Marco Lopez",
					short: "M. Lopez",
					side: "home"
				},
				{
					num: "8",
					name: "Sam Ito",
					short: "S. Ito",
					side: "away"
				}
			];
			const plays = (0, vue.computed)(() => props.events.slice(0, 12).map((row, index) => {
				const person = PEOPLE[index % PEOPLE.length];
				return {
					key: row.name + "-" + index,
					row,
					slug: row.name,
					side: person.side,
					player: person.short,
					ghost: withoutPlayer(props.usage[row.name]),
					minute: String(Math.max(1, 46 - index * 4)),
					hasIcon: !!iconOf(row, props.icons).kind
				};
			}));
			const header = (0, vue.computed)(() => {
				const shown = plays.value.filter((play) => play.hasIcon && isOn(play.row, "show_in_game_header")).map((play) => ({
					...play,
					time: hasTime(play.row, "show_in_game_header")
				}));
				return {
					home: shown.filter((play) => "home" === play.side),
					away: shown.filter((play) => "away" === play.side)
				};
			});
			const headerGhost = (0, vue.computed)(() => [...header.value.home, ...header.value.away].some((play) => play.ghost));
			const lineup = (0, vue.computed)(() => PEOPLE.map((person) => ({
				...person,
				plays: plays.value.filter((play) => play.player === person.short && play.hasIcon && isOn(play.row, "show_in_players_block")).map((play) => ({
					...play,
					time: hasTime(play.row, "show_in_players_block")
				}))
			})));
			const commentary = (0, vue.computed)(() => plays.value.filter((play) => isOn(play.row, "show_in_commentary_block")).slice(0, 6).map((play) => ({
				...play,
				text: play.ghost ? eventName(play.row) : play.player + ", " + eventName(play.row)
			})));
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$7, [
					(0, vue.createElementVNode)("div", _hoisted_2$7, [
						(0, vue.createVNode)(_sfc_main$18, {
							class: "sl-ev-chi",
							name: "game",
							size: 20
						}),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(ev).preview), 1),
						(0, vue.createElementVNode)("span", _hoisted_3$7, (0, vue.toDisplayString)((0, vue.unref)(ev).previewNote), 1)
					]),
					(0, vue.createElementVNode)("div", _hoisted_4$7, [
						(0, vue.createElementVNode)("div", _hoisted_5$7, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(ev).gameHeader), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(ev).headerNote), 1)]),
						(0, vue.createElementVNode)("div", _hoisted_6$7, [(0, vue.createElementVNode)("div", _hoisted_7$6, [
							(0, vue.createElementVNode)("span", _hoisted_8$5, [(0, vue.createVNode)(_sfc_main$18, {
								name: "team",
								size: 36
							}), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).home), 1)]),
							_cache[0] || (_cache[0] = (0, vue.createElementVNode)("span", { class: "sl-ev-ghsc" }, "84 : 79", -1)),
							(0, vue.createElementVNode)("span", _hoisted_9$5, [(0, vue.createVNode)(_sfc_main$18, {
								name: "team",
								size: 36
							}), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).away), 1)])
						]), header.value.home.length || header.value.away.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_10$5, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(["home", "away"], (side) => {
							return (0, vue.createElementVNode)("div", { key: side }, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(header.value[side], (play) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: play.key,
									class: (0, vue.normalizeClass)(["sl-ev-ev", {
										"is-hl": play.slug === __props.selected,
										"is-ghost": play.ghost
									}])
								}, [
									(0, vue.createVNode)(_sfc_main$9, {
										row: play.row,
										icons: __props.icons,
										size: 15
									}, null, 8, ["row", "icons"]),
									play.time ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_11$5, (0, vue.toDisplayString)("away" === side ? "- " + play.minute : play.minute + " -"), 1)) : (0, vue.createCommentVNode)("", true),
									(0, vue.createTextVNode)((0, vue.toDisplayString)(play.player), 1)
								], 2);
							}), 128))]);
						}), 64))])) : (0, vue.createCommentVNode)("", true)]),
						!header.value.home.length && !header.value.away.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_12$5, (0, vue.toDisplayString)((0, vue.unref)(ev).noHeader), 1)) : headerGhost.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_13$5, (0, vue.toDisplayString)((0, vue.unref)(ev).ghostLegend), 1)) : (0, vue.createCommentVNode)("", true)
					]),
					(0, vue.createElementVNode)("div", _hoisted_14$5, [
						(0, vue.createElementVNode)("div", _hoisted_15$5, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(ev).playerList), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(ev).playersNote), 1)]),
						(0, vue.createElementVNode)("div", _hoisted_16$5, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(lineup.value, (person) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: person.short,
								class: (0, vue.normalizeClass)(["sl-ev-pr", { "is-hl": person.plays.some((play) => play.slug === __props.selected) }])
							}, [
								(0, vue.createElementVNode)("span", _hoisted_17$5, (0, vue.toDisplayString)(person.num), 1),
								(0, vue.createElementVNode)("span", _hoisted_18$5, (0, vue.toDisplayString)(person.name), 1),
								((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(person.plays, (play) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: play.key,
										class: (0, vue.normalizeClass)(["sl-ev-pre", { "is-ghost": play.ghost }])
									}, [(0, vue.createVNode)(_sfc_main$9, {
										row: play.row,
										icons: __props.icons,
										size: 15
									}, null, 8, ["row", "icons"]), play.time ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(play.minute), 1)], 64)) : (0, vue.createCommentVNode)("", true)], 2);
								}), 128))
							], 2);
						}), 128))]),
						!headerGhost.value && lineup.value.some((person) => person.plays.some((play) => play.ghost)) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_19$5, (0, vue.toDisplayString)((0, vue.unref)(ev).ghostLegend), 1)) : (0, vue.createCommentVNode)("", true)
					]),
					__props.premium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_20$5, [(0, vue.createElementVNode)("div", _hoisted_21$5, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(ev).commentary), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(ev).commentaryNote), 1)]), commentary.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_22$5, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(commentary.value, (play) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: play.key,
							class: (0, vue.normalizeClass)(["sl-ev-cm", { "is-hl": play.slug === __props.selected }])
						}, [
							(0, vue.createElementVNode)("span", _hoisted_23$4, ["home" === play.side ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(play.text), 1), (0, vue.createVNode)(_sfc_main$9, {
								row: play.row,
								icons: __props.icons,
								size: 15
							}, null, 8, ["row", "icons"])], 64)) : (0, vue.createCommentVNode)("", true)]),
							(0, vue.createElementVNode)("span", _hoisted_24$4, (0, vue.toDisplayString)(play.minute), 1),
							(0, vue.createElementVNode)("span", _hoisted_25$4, ["away" === play.side ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createVNode)(_sfc_main$9, {
								row: play.row,
								icons: __props.icons,
								size: 15
							}, null, 8, ["row", "icons"]), (0, vue.createTextVNode)((0, vue.toDisplayString)(play.text), 1)], 64)) : (0, vue.createCommentVNode)("", true)])
						], 2);
					}), 128))])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_26$4, (0, vue.toDisplayString)((0, vue.unref)(ev).noCommentary), 1))])) : (0, vue.createCommentVNode)("", true)
				]);
			};
		}
	};
	// src/vue/admin-sport-setup/components/EventsTab.vue
	var _hoisted_1$6 = { class: "sl-ss-h2" };
	var _hoisted_2$6 = { class: "sl-ss-h2d" };
	var _hoisted_3$6 = { class: "sl-ev-wrap" };
	var _hoisted_4$6 = { class: "sl-ev-main" };
	var _hoisted_5$6 = { class: "sl-ev-card" };
	var _hoisted_6$6 = { class: "sl-ev-ch" };
	var _hoisted_7$5 = { class: "sl-ev-cnt" };
	var _hoisted_8$4 = {
		key: 0,
		class: "sl-ev-chn"
	};
	var _hoisted_9$4 = {
		key: 0,
		class: "sl-ev-row is-head",
		"aria-hidden": "true"
	};
	var _hoisted_10$4 = { key: 0 };
	var _hoisted_11$4 = { key: 1 };
	var _hoisted_12$4 = ["aria-label"];
	var _hoisted_13$4 = [
		"aria-label",
		"aria-expanded",
		"onClick"
	];
	var _hoisted_14$4 = {
		key: 1,
		class: "dashicons dashicons-plus-alt2",
		"aria-hidden": "true"
	};
	var _hoisted_15$4 = { class: "sl-ev-nm" };
	var _hoisted_16$4 = {
		key: 0,
		class: "sl-ev-ren"
	};
	var _hoisted_17$4 = ["for"];
	var _hoisted_18$4 = ["id", "onKeydown"];
	var _hoisted_19$4 = ["onClick"];
	var _hoisted_20$4 = {
		key: 1,
		class: "sl-ev-nml"
	};
	var _hoisted_21$4 = [
		"title",
		"aria-pressed",
		"onClick"
	];
	var _hoisted_22$4 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_23$3 = {
		key: 2,
		class: "sl-ev-kind"
	};
	var _hoisted_24$3 = { class: "sl-ev-meta" };
	var _hoisted_25$3 = { key: 0 };
	var _hoisted_26$3 = ["title"];
	var _hoisted_27$3 = {
		class: "sl-ev-pll",
		"aria-hidden": "true"
	};
	var _hoisted_28$3 = ["aria-checked", "onClick"];
	var _hoisted_29$3 = { class: "screen-reader-text" };
	var _hoisted_30$3 = [
		"aria-pressed",
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_31$3 = {
		key: 1,
		class: "sl-ev-warn"
	};
	var _hoisted_32$2 = ["title"];
	var _hoisted_33$2 = { class: "screen-reader-text" };
	var _hoisted_34$2 = { class: "sl-ev-ra" };
	var _hoisted_35$2 = [
		"aria-label",
		"title",
		"aria-expanded",
		"onClick"
	];
	var _hoisted_36$2 = ["aria-expanded", "onClick"];
	var _hoisted_37$2 = [
		"aria-label",
		"title",
		"aria-expanded",
		"onClick"
	];
	var _hoisted_38$2 = {
		key: 0,
		class: "sl-ev-popw"
	};
	var _hoisted_39$2 = {
		key: 1,
		class: "sl-ev-popw"
	};
	var _hoisted_40$2 = ["aria-label"];
	var _hoisted_41$2 = ["id"];
	var _hoisted_42$2 = ["aria-labelledby"];
	var _hoisted_43$2 = [
		"name",
		"value",
		"checked",
		"onChange"
	];
	var _hoisted_44$2 = {
		key: 0,
		viewBox: "0 0 24 24",
		"aria-hidden": "true"
	};
	var _hoisted_45$2 = { class: "sl-ev-pop-n" };
	var _hoisted_46$2 = ["aria-label", "onKeydown"];
	var _hoisted_47$2 = ["onClick"];
	var _hoisted_48$2 = ["onKeydown"];
	var _hoisted_49$2 = {
		key: 1,
		class: "sl-ev-empty"
	};
	var _hoisted_50$2 = { class: "sl-ev-add" };
	var _hoisted_51$2 = ["aria-label", "aria-expanded"];
	var _hoisted_52$2 = {
		key: 1,
		class: "dashicons dashicons-plus-alt2",
		"aria-hidden": "true"
	};
	var _hoisted_53$2 = {
		class: "screen-reader-text",
		for: "sl-ev-add"
	};
	var _hoisted_54$2 = [
		"placeholder",
		"aria-invalid",
		"onKeydown"
	];
	var _hoisted_55$2 = ["disabled"];
	var _hoisted_56$2 = {
		key: 2,
		class: "sl-ev-popw is-add"
	};
	var _hoisted_57$2 = { class: "sl-ev-foot" };
	var _hoisted_58$2 = {
		key: 0,
		class: "sl-ev-teaser"
	};
	var _hoisted_59$2 = ["href"];
	var NEW = "\0new";
	var _sfc_main$6 = {
		__name: "EventsTab",
		props: {
			events: {
				type: Array,
				required: true
			},
			usage: {
				type: Object,
				required: true
			},
			meta: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			}
		},
		setup(__props) {
			/**
			* Sport Setup > Game Events tab (boards 5h / 5i, icon picker from 5j; 0.15.0 Phase 5.4c-2).
			*
			* One card of event types: drag order, icon tile = picker, name = finds the event in the preview, rename in
			* place, the three places as switches (+ "Time" / commentary colour), delete on hover - or "In games" when
			* saved games use the type (the server refuses that delete too). Everything stays local until Save.
			*/
			const props = __props;
			const ev = props.s.ev;
			const { icons, sport, premium, premiumUrl } = props.meta;
			const iconMap = new Map(icons.map((icon) => [icon.slug, icon]));
			const sportTitles = {};
			props.meta.sports.forEach((item) => {
				sportTitles[item.slug] = item.title;
			});
			const numberFormat = new Intl.NumberFormat(document.documentElement.lang || void 0);
			const fmt = (n) => numberFormat.format(n || 0);
			const places = [
				{
					key: "show_in_game_header",
					label: ev.gameHeader,
					timed: true,
					switchLabel: ev.showInHeader,
					timeLabel: ev.timeInHeader
				},
				{
					key: "show_in_players_block",
					label: ev.playerList,
					timed: true,
					switchLabel: ev.showInPlayers,
					timeLabel: ev.timeInPlayers
				},
				...premium ? [{
					key: "show_in_commentary_block",
					label: ev.commentary,
					timed: false,
					switchLabel: ev.showInCommentary
				}, {
					key: "show_in_timeline",
					label: ev.timeline,
					timed: false,
					switchLabel: ev.showInTimeline
				}] : []
			];
			const usageOf = (slug) => props.usage[slug] || {
				events: 0,
				games: 0,
				no_player: 0
			};
			function noPlayerText(usage) {
				if (withoutPlayer(usage)) return ev.nonePlayer;
				return usage.no_player > 0 ? ev.noPlayerN(fmt(usage.no_player)) : "";
			}
			const rows = (0, vue.computed)(() => props.events.map((event) => {
				const usage = usageOf(event.name);
				const view = iconOf(event, iconMap);
				const name = eventName(event);
				return {
					key: event.name,
					event,
					name,
					showSlug: name !== event.name,
					hasIcon: !!view.kind,
					colorable: "svg" === view.kind || "own" === view.kind,
					usage,
					used: usage.events > 0,
					usageText: usage.events > 0 ? ev.usage(fmt(usage.events), fmt(usage.games)) : ev.notUsed,
					noPlayerText: noPlayerText(usage),
					noPlayer: withoutPlayer(usage),
					isSub: "substitution" === event.kind
				};
			}));
			const usedCount = (0, vue.computed)(() => rows.value.filter((row) => row.used).length);
			const ordered = (0, vue.computed)({
				get: () => props.events,
				set: (list) => props.events.splice(0, props.events.length, ...list)
			});
			const selected = (0, vue.ref)("");
			const popKind = (0, vue.ref)("");
			const popKey = (0, vue.ref)("");
			const kindPop = (0, vue.ref)(null);
			let popTrigger = null;
			function togglePop(kind, key, event) {
				if (popKind.value === kind && popKey.value === key) {
					closePop(false);
					return;
				}
				popTrigger = event?.currentTarget || null;
				popKind.value = kind;
				popKey.value = key;
				panelKey.value = "";
				if ("kind" === kind) (0, vue.nextTick)(() => {
					(Array.isArray(kindPop.value) ? kindPop.value[0] : kindPop.value)?.querySelector("input:checked")?.focus();
				});
			}
			const kinds = [{
				value: "",
				label: ev.kindNormal,
				desc: ev.kindNormalDesc
			}, {
				value: "substitution",
				label: ev.kindSub,
				desc: ev.kindSubDesc
			}];
			function setKind(event, value) {
				event.kind = value;
			}
			function closePop(returnFocus) {
				popKind.value = "";
				popKey.value = "";
				if (returnFocus) popTrigger?.focus?.();
			}
			const renameKey = (0, vue.ref)("");
			const renameValue = (0, vue.ref)("");
			const renameInput = (0, vue.ref)(null);
			function startRename(row) {
				renameKey.value = row.key;
				renameValue.value = row.name;
				(0, vue.nextTick)(() => {
					const el = Array.isArray(renameInput.value) ? renameInput.value[0] : renameInput.value;
					el?.focus();
					el?.select();
				});
			}
			function commitRename(event) {
				const value = renameValue.value.trim();
				if (value) event.displayName = value;
				renameKey.value = "";
			}
			const panelKey = (0, vue.ref)("");
			const panelEl = (0, vue.ref)(null);
			let panelTrigger = null;
			function togglePanel(key) {
				if (panelKey.value === key) {
					closePanel();
					return;
				}
				panelTrigger = document.activeElement;
				panelKey.value = key;
				closePop(false);
				(0, vue.nextTick)(() => {
					(Array.isArray(panelEl.value) ? panelEl.value[0] : panelEl.value)?.focus();
				});
			}
			function closePanel() {
				panelKey.value = "";
				panelTrigger?.focus?.();
			}
			function remove(key) {
				const index = props.events.findIndex((event) => event.name === key);
				if (index > -1 && !usageOf(key).events) props.events.splice(index, 1);
				if (selected.value === key) selected.value = "";
				panelKey.value = "";
			}
			const addName = (0, vue.ref)("");
			const draft = (0, vue.reactive)({
				icon: "",
				icon_color: "",
				custom_icon: "",
				custom_icon_id: "",
				custom_svg: ""
			});
			const draftHasIcon = (0, vue.computed)(() => !!iconOf(draft, iconMap).kind);
			const addOwner = (0, vue.computed)(() => nameOwner(addName.value, props.events));
			const addSlug = (0, vue.computed)(() => slugFor(addName.value, props.events));
			const canAdd = (0, vue.computed)(() => !!addName.value.trim() && !addOwner.value);
			function addEvent() {
				if (!canAdd.value) return;
				const row = {
					name: addSlug.value,
					displayName: addName.value.trim(),
					icon: draft.icon,
					icon_color: draft.icon_color,
					custom_icon: draft.custom_icon,
					custom_icon_id: draft.custom_icon_id,
					custom_svg: draft.custom_svg,
					show_in_game_header: "no",
					show_in_players_block: draftHasIcon.value ? "icon" : "no"
				};
				if (premium) {
					row.show_in_commentary_block = "yes";
					row.show_in_timeline = "yes";
				}
				props.events.push(row);
				selected.value = row.name;
				addName.value = "";
				Object.assign(draft, {
					icon: "",
					icon_color: "",
					custom_icon: "",
					custom_icon_id: "",
					custom_svg: ""
				});
				if (NEW === popKey.value) closePop(false);
			}
			(0, vue.watch)(() => props.events.map((event) => event.name).join("\n"), () => {
				const keys = new Set(props.events.map((event) => event.name));
				if (selected.value && !keys.has(selected.value)) selected.value = "";
				if (popKey.value && NEW !== popKey.value && !keys.has(popKey.value)) closePop(false);
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)(["sl-ss-tabbody sl-ev", { "is-free": !(0, vue.unref)(premium) }]) }, [
					(0, vue.createElementVNode)("h2", _hoisted_1$6, (0, vue.toDisplayString)((0, vue.unref)(ev).title), 1),
					(0, vue.createElementVNode)("p", _hoisted_2$6, (0, vue.toDisplayString)((0, vue.unref)(ev).desc), 1),
					(0, vue.createElementVNode)("div", _hoisted_3$6, [(0, vue.createElementVNode)("div", _hoisted_4$6, [(0, vue.createElementVNode)("div", _hoisted_5$6, [
						(0, vue.createElementVNode)("div", _hoisted_6$6, [
							(0, vue.createVNode)(_sfc_main$18, {
								class: "sl-ev-chi",
								name: "events",
								size: 20
							}),
							(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(ev).eventTypes), 1),
							(0, vue.createElementVNode)("span", _hoisted_7$5, (0, vue.toDisplayString)(__props.events.length), 1),
							usedCount.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_8$4, [_cache[6] || (_cache[6] = (0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-lock",
								"aria-hidden": "true"
							}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).usedNote(usedCount.value)), 1)])) : (0, vue.createCommentVNode)("", true)
						]),
						__props.events.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_9$4, [
							_cache[7] || (_cache[7] = (0, vue.createElementVNode)("span", null, null, -1)),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(ev).colIcon), 1),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(ev).colEvent), 1),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(ev).gameHeader), 1),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(ev).playerList), 1),
							(0, vue.unref)(premium) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_10$4, (0, vue.toDisplayString)((0, vue.unref)(ev).commentary), 1)) : (0, vue.createCommentVNode)("", true),
							(0, vue.unref)(premium) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_11$4, (0, vue.toDisplayString)((0, vue.unref)(ev).timeline), 1)) : (0, vue.createCommentVNode)("", true),
							_cache[8] || (_cache[8] = (0, vue.createElementVNode)("span", null, null, -1))
						])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createVNode)((0, vue.unref)(lo), {
							modelValue: ordered.value,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => ordered.value = $event),
							animation: 150,
							handle: ".sl-ev-drag",
							"aria-label": (0, vue.unref)(ev).eventTypes
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (row) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: row.key,
									class: "sl-ev-item"
								}, [
									(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-ev-row", {
										"is-sel": row.key === selected.value,
										"is-panel": row.key === panelKey.value
									}]) }, [
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "sl-ev-drag",
											"aria-label": __props.s.move(row.name)
										}, [..._cache[9] || (_cache[9] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-menu",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_12$4),
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: (0, vue.normalizeClass)(["sl-ev-ico", {
												"is-none": !row.hasIcon,
												"is-open": "icon" === popKind.value && row.key === popKey.value
											}]),
											"aria-label": row.hasIcon ? (0, vue.unref)(ev).changeIcon(row.name) : (0, vue.unref)(ev).pickIcon(row.name),
											"aria-expanded": "icon" === popKind.value && row.key === popKey.value ? "true" : "false",
											onClick: ($event) => togglePop("icon", row.key, $event)
										}, [row.hasIcon ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$9, {
											key: 0,
											row: row.event,
											icons: (0, vue.unref)(iconMap),
											size: 24
										}, null, 8, ["row", "icons"])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_14$4)), row.event.icon_color && row.colorable ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
											key: 2,
											class: "sl-ev-dot",
											style: (0, vue.normalizeStyle)({ backgroundColor: row.event.icon_color }),
											"aria-hidden": "true"
										}, null, 4)) : (0, vue.createCommentVNode)("", true)], 10, _hoisted_13$4),
										(0, vue.createElementVNode)("div", _hoisted_15$4, [
											renameKey.value === row.key ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_16$4, [
												(0, vue.createElementVNode)("label", {
													class: "screen-reader-text",
													for: "sl-ev-ren-" + row.key
												}, (0, vue.toDisplayString)((0, vue.unref)(ev).name), 9, _hoisted_17$4),
												(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
													id: "sl-ev-ren-" + row.key,
													ref_for: true,
													ref_key: "renameInput",
													ref: renameInput,
													"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => renameValue.value = $event),
													type: "text",
													class: "sl-ev-reni",
													onKeydown: [(0, vue.withKeys)((0, vue.withModifiers)(($event) => commitRename(row.event), ["prevent"]), ["enter"]), _cache[1] || (_cache[1] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => renameKey.value = "", ["stop", "prevent"]), ["esc"]))]
												}, null, 40, _hoisted_18$4), [[vue.vModelText, renameValue.value]]),
												(0, vue.createElementVNode)("button", {
													type: "button",
													class: "button button-small",
													onClick: ($event) => commitRename(row.event)
												}, (0, vue.toDisplayString)(__props.s.done), 9, _hoisted_19$4)
											])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_20$4, [(0, vue.createElementVNode)("button", {
												type: "button",
												class: "sl-ev-nmt",
												title: (0, vue.unref)(ev).findInPreview,
												"aria-pressed": row.key === selected.value ? "true" : "false",
												onClick: ($event) => selected.value = row.key === selected.value ? "" : row.key
											}, (0, vue.toDisplayString)(row.name), 9, _hoisted_21$4), (0, vue.createElementVNode)("button", {
												type: "button",
												class: "sl-ss-ib",
												"aria-label": __props.s.rename(row.name),
												title: __props.s.renameShort,
												onClick: ($event) => startRename(row)
											}, [..._cache[10] || (_cache[10] = [(0, vue.createElementVNode)("span", {
												class: "dashicons dashicons-edit",
												"aria-hidden": "true"
											}, null, -1)])], 8, _hoisted_22$4)])),
											row.isSub ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_23$3, [_cache[11] || (_cache[11] = (0, vue.createElementVNode)("svg", {
												viewBox: "0 0 24 24",
												"aria-hidden": "true"
											}, [(0, vue.createElementVNode)("path", { d: "M7 20V4M3 8l4-4 4 4M17 4v16M13 16l4 4 4-4" })], -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).kindSubBadge), 1)])) : (0, vue.createCommentVNode)("", true),
											(0, vue.createElementVNode)("div", _hoisted_24$3, [
												row.showSlug ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_25$3, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).slug) + " ", 1), (0, vue.createElementVNode)("code", null, (0, vue.toDisplayString)(row.key), 1)])) : (0, vue.createCommentVNode)("", true),
												(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(row.usageText), 1),
												row.noPlayerText ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
													key: 1,
													class: "sl-ev-noplayer",
													title: (0, vue.unref)(ev).noPlayerTitle
												}, (0, vue.toDisplayString)(row.noPlayerText), 9, _hoisted_26$3)) : (0, vue.createCommentVNode)("", true)
											])
										]),
										((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(places, (place) => {
											return (0, vue.createElementVNode)("div", {
												key: place.key,
												class: "sl-ev-pl"
											}, [
												(0, vue.createElementVNode)("span", _hoisted_27$3, (0, vue.toDisplayString)(place.label), 1),
												(0, vue.createElementVNode)("button", {
													type: "button",
													class: (0, vue.normalizeClass)(["sl-ss-switch", { "is-on": (0, vue.unref)(isOn)(row.event, place.key) }]),
													role: "switch",
													"aria-checked": (0, vue.unref)(isOn)(row.event, place.key) ? "true" : "false",
													onClick: ($event) => (0, vue.unref)(setOn)(row.event, place.key, !(0, vue.unref)(isOn)(row.event, place.key))
												}, [_cache[12] || (_cache[12] = (0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)), (0, vue.createElementVNode)("span", _hoisted_29$3, (0, vue.toDisplayString)(place.switchLabel(row.name)), 1)], 10, _hoisted_28$3),
												(0, vue.unref)(isOn)(row.event, place.key) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [place.timed ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [row.hasIcon ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
													key: 0,
													type: "button",
													class: (0, vue.normalizeClass)(["sl-ev-time", { "is-on": (0, vue.unref)(hasTime)(row.event, place.key) }]),
													"aria-pressed": (0, vue.unref)(hasTime)(row.event, place.key) ? "true" : "false",
													"aria-label": place.timeLabel(row.name),
													title: (0, vue.unref)(ev).showTime,
													onClick: ($event) => (0, vue.unref)(setTime)(row.event, place.key, !(0, vue.unref)(hasTime)(row.event, place.key))
												}, [_cache[13] || (_cache[13] = (0, vue.createElementVNode)("span", {
													class: "dashicons dashicons-clock",
													"aria-hidden": "true"
												}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).time), 1)], 10, _hoisted_30$3)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_31$3, [_cache[14] || (_cache[14] = (0, vue.createElementVNode)("span", {
													class: "dashicons dashicons-warning",
													"aria-hidden": "true"
												}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).needsIcon), 1)])), row.hasIcon && row.noPlayer ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
													key: 2,
													class: "sl-ev-warn is-line",
													title: (0, vue.unref)(ev).noPlayerWarn
												}, [
													_cache[15] || (_cache[15] = (0, vue.createElementVNode)("span", {
														class: "dashicons dashicons-warning",
														"aria-hidden": "true"
													}, null, -1)),
													(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).noPlayer), 1),
													(0, vue.createElementVNode)("span", _hoisted_33$2, ": " + (0, vue.toDisplayString)((0, vue.unref)(ev).noPlayerWarn), 1)
												], 8, _hoisted_32$2)) : (0, vue.createCommentVNode)("", true)], 64)) : (0, vue.createCommentVNode)("", true)], 64)) : (0, vue.createCommentVNode)("", true)
											]);
										}), 64)),
										(0, vue.createElementVNode)("div", _hoisted_34$2, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-ev-hov", { "is-open": row.key === panelKey.value || "kind" === popKind.value && row.key === popKey.value }]) }, [(0, vue.createElementVNode)("button", {
											type: "button",
											class: (0, vue.normalizeClass)(["sl-ss-ib sl-ev-kindb", { "is-open": "kind" === popKind.value && row.key === popKey.value }]),
											"aria-label": (0, vue.unref)(ev).kindOf(row.name, row.isSub ? (0, vue.unref)(ev).kindSub : (0, vue.unref)(ev).kindNormal),
											title: (0, vue.unref)(ev).kindOf(row.name, row.isSub ? (0, vue.unref)(ev).kindSub : (0, vue.unref)(ev).kindNormal),
											"aria-expanded": "kind" === popKind.value && row.key === popKey.value ? "true" : "false",
											onClick: ($event) => togglePop("kind", row.key, $event)
										}, [..._cache[16] || (_cache[16] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-sort",
											"aria-hidden": "true"
										}, null, -1)])], 10, _hoisted_35$2), row.used ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
											key: 0,
											type: "button",
											class: "sl-ev-used",
											"aria-expanded": row.key === panelKey.value ? "true" : "false",
											onClick: ($event) => togglePanel(row.key)
										}, [_cache[17] || (_cache[17] = (0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-lock",
											"aria-hidden": "true"
										}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).inGames), 1)], 8, _hoisted_36$2)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
											key: 1,
											type: "button",
											class: "sl-ss-ib is-del",
											"aria-label": (0, vue.unref)(ev).deleteEvent(row.name),
											title: (0, vue.unref)(ev).delete,
											"aria-expanded": row.key === panelKey.value ? "true" : "false",
											onClick: ($event) => togglePanel(row.key)
										}, [..._cache[18] || (_cache[18] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-no-alt",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_37$2))], 2)])
									], 2),
									"icon" === popKind.value && row.key === popKey.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_38$2, [(0, vue.createVNode)(_sfc_main$8, {
										row: row.event,
										name: row.name,
										label: row.hasIcon ? (0, vue.unref)(ev).changeIcon(row.name) : (0, vue.unref)(ev).pickIcon(row.name),
										icons: (0, vue.unref)(icons),
										sport: (0, vue.unref)(sport),
										"sport-titles": sportTitles,
										s: __props.s,
										onClose: closePop
									}, null, 8, [
										"row",
										"name",
										"label",
										"icons",
										"sport",
										"s"
									])])) : (0, vue.createCommentVNode)("", true),
									"kind" === popKind.value && row.key === popKey.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_39$2, [(0, vue.createElementVNode)("div", {
										ref_for: true,
										ref_key: "kindPop",
										ref: kindPop,
										class: "sl-ev-pop sl-ev-kindpop",
										role: "dialog",
										"aria-label": (0, vue.unref)(ev).kindOf(row.name, row.isSub ? (0, vue.unref)(ev).kindSub : (0, vue.unref)(ev).kindNormal),
										onKeydown: _cache[2] || (_cache[2] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => closePop(true), ["stop", "prevent"]), ["esc"]))
									}, [
										(0, vue.createElementVNode)("div", {
											id: "sl-ev-kind-" + row.key,
											class: "sl-ev-pop-g"
										}, (0, vue.toDisplayString)((0, vue.unref)(ev).kind), 9, _hoisted_41$2),
										(0, vue.createElementVNode)("div", {
											class: "sl-ev-kindo",
											role: "radiogroup",
											"aria-labelledby": "sl-ev-kind-" + row.key
										}, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(kinds, (option) => {
											return (0, vue.createElementVNode)("label", {
												key: option.value,
												class: (0, vue.normalizeClass)({ "is-on": option.value === (row.event.kind || "") })
											}, [
												(0, vue.createElementVNode)("input", {
													type: "radio",
													name: "sl-ev-kind-" + row.key,
													value: option.value,
													checked: option.value === (row.event.kind || ""),
													onChange: ($event) => setKind(row.event, option.value)
												}, null, 40, _hoisted_43$2),
												(0, vue.createElementVNode)("b", null, [option.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", _hoisted_44$2, [..._cache[19] || (_cache[19] = [(0, vue.createElementVNode)("path", { d: "M7 20V4M3 8l4-4 4 4M17 4v16M13 16l4 4 4-4" }, null, -1)])])) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)]),
												(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(option.desc), 1)
											], 2);
										}), 64))], 8, _hoisted_42$2),
										(0, vue.createElementVNode)("p", _hoisted_45$2, (0, vue.toDisplayString)((0, vue.unref)(premium) ? (0, vue.unref)(ev).kindNote : (0, vue.unref)(ev).kindNoteFree), 1)
									], 40, _hoisted_40$2)])) : (0, vue.createCommentVNode)("", true),
									row.key === panelKey.value && !row.used ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
										key: 2,
										ref_for: true,
										ref_key: "panelEl",
										ref: panelEl,
										class: "sl-ev-confirm",
										role: "group",
										tabindex: "-1",
										"aria-label": (0, vue.unref)(ev).deleteEvent(row.name),
										onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(closePanel, ["stop", "prevent"]), ["esc"])
									}, [
										(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(ev).deleteConfirm(row.name)), 1),
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "button-link is-del",
											onClick: ($event) => remove(row.key)
										}, (0, vue.toDisplayString)((0, vue.unref)(ev).delete), 9, _hoisted_47$2),
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "button-link",
											onClick: closePanel
										}, (0, vue.toDisplayString)(__props.s.cancel), 1)
									], 40, _hoisted_46$2)) : row.key === panelKey.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
										key: 3,
										ref_for: true,
										ref_key: "panelEl",
										ref: panelEl,
										class: "sl-ev-why",
										role: "note",
										tabindex: "-1",
										onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(closePanel, ["stop", "prevent"]), ["esc"])
									}, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(ev).cantDelete(row.name)), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(ev).cantDeleteWhy(fmt(row.usage.events), fmt(row.usage.games))), 1)], 40, _hoisted_48$2)) : (0, vue.createCommentVNode)("", true)
								]);
							}), 128))]),
							_: 1
						}, 8, ["modelValue", "aria-label"]),
						!__props.events.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_49$2, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(ev).empty), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(ev).emptyText), 1)])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_50$2, [
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: (0, vue.normalizeClass)(["sl-ev-ico", {
									"is-none": !draftHasIcon.value,
									"is-open": "icon" === popKind.value && NEW === popKey.value
								}]),
								"aria-label": (0, vue.unref)(ev).pickIconNew,
								"aria-expanded": "icon" === popKind.value && NEW === popKey.value ? "true" : "false",
								onClick: _cache[4] || (_cache[4] = ($event) => togglePop("icon", NEW, $event))
							}, [draftHasIcon.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$9, {
								key: 0,
								row: draft,
								icons: (0, vue.unref)(iconMap),
								size: 24
							}, null, 8, ["row", "icons"])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_52$2))], 10, _hoisted_51$2),
							(0, vue.createElementVNode)("span", null, [(0, vue.createElementVNode)("label", _hoisted_53$2, (0, vue.toDisplayString)((0, vue.unref)(ev).newEvent), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: "sl-ev-add",
								"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => addName.value = $event),
								type: "text",
								class: (0, vue.normalizeClass)({ "is-err": addOwner.value }),
								placeholder: (0, vue.unref)(ev).newEventPlaceholder,
								"aria-invalid": addOwner.value ? "true" : "false",
								"aria-describedby": "sl-ev-addm",
								onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(addEvent, ["prevent"]), ["enter"])
							}, null, 42, _hoisted_54$2), [[vue.vModelText, addName.value]])]),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button",
								disabled: !canAdd.value,
								onClick: addEvent
							}, (0, vue.toDisplayString)((0, vue.unref)(ev).addEvent), 9, _hoisted_55$2),
							(0, vue.createElementVNode)("span", {
								id: "sl-ev-addm",
								class: (0, vue.normalizeClass)(["sl-ev-addm", { "is-err": addOwner.value }]),
								"aria-live": "polite"
							}, [addOwner.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).nameTaken((0, vue.unref)(eventName)(addOwner.value))), 1)], 64)) : addName.value.trim() ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).addSlug(addSlug.value)), 1)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(ev).addHint), 1)], 64))], 2)
						]),
						"icon" === popKind.value && NEW === popKey.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_56$2, [(0, vue.createVNode)(_sfc_main$8, {
							row: draft,
							name: addName.value.trim() || (0, vue.unref)(ev).newEvent,
							label: (0, vue.unref)(ev).pickIconNew,
							icons: (0, vue.unref)(icons),
							sport: (0, vue.unref)(sport),
							"sport-titles": sportTitles,
							s: __props.s,
							onClose: closePop
						}, null, 8, [
							"row",
							"name",
							"label",
							"icons",
							"sport",
							"s"
						])])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("p", _hoisted_57$2, (0, vue.toDisplayString)((0, vue.unref)(ev).foot), 1)
					]), !(0, vue.unref)(premium) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_58$2, [
						_cache[20] || (_cache[20] = (0, vue.createElementVNode)("span", { class: "sl-ev-ti" }, [(0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-format-chat",
							"aria-hidden": "true"
						})], -1)),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(ev).teaser), 1),
						(0, vue.createElementVNode)("a", {
							href: (0, vue.unref)(premiumUrl),
							target: "_blank",
							rel: "noopener"
						}, (0, vue.toDisplayString)((0, vue.unref)(ev).seePremium), 9, _hoisted_59$2)
					])) : (0, vue.createCommentVNode)("", true)]), (0, vue.createVNode)(_sfc_main$7, {
						events: __props.events,
						usage: __props.usage,
						icons: (0, vue.unref)(iconMap),
						selected: selected.value,
						premium: (0, vue.unref)(premium),
						s: __props.s
					}, null, 8, [
						"events",
						"usage",
						"icons",
						"selected",
						"premium",
						"s"
					])])
				], 2);
			};
		}
	};
	// src/vue/admin-sport-setup/helpers/standing.js
	/**
	* Standing Rules tab helpers (boards 5l / 5m / 5n, 0.15.0 Phase 5.4d): sample values for the preview,
	* ranking order, the phone autofit and the built-in column lists.
	*/
	var BUILTIN_COLUMNS = [
		"played",
		"all_win",
		"ft_win",
		"ov_win",
		"pen_win",
		"draw",
		"all_loss",
		"ft_loss",
		"ov_loss",
		"pen_loss",
		"sf",
		"sa",
		"sd",
		"ratio",
		"bpts",
		"pts"
	];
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
	var LIST_KEYS = {
		main: "col_order",
		mini: "col_order_mini"
	};
	var POINT_KEYS = {
		win: {
			ft: "points_ft_win",
			ot: "points_ov_win",
			so: "points_pen_win"
		},
		loss: {
			ft: "points_ft_loss",
			ot: "points_ov_loss",
			so: "points_pen_loss"
		},
		draw: { ft: "points_draw" }
	};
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
	/**
	* How a built-in value prints in the table.
	*
	* @param {string} slug  Column slug.
	* @param {number} value Value.
	* @returns {string} Printed value.
	*/
	function formatValue(slug, value) {
		if ("ratio" === slug) return value.toFixed(3);
		if ("sd" === slug && value > 0) return "+" + value;
		return String(value);
	}
	/**
	* The sample teams, sorted by the ranking rules (each from the highest value down, ties go to the next rule).
	*
	* @param {string[]} ranking   Rule slugs.
	* @param {object}   config    Tab config.
	* @param {boolean}  withDraws The sport has draws.
	* @returns {Array<{name: string, values: object}>} Teams in table order.
	*/
	function sampleTable(ranking, config, withDraws) {
		return sampleTeams(withDraws).map((team) => ({
			name: team.name,
			values: recordValues(team.all, config)
		})).sort((a, b) => {
			for (const slug of ranking) {
				const diff = (b.values[slug] || 0) - (a.values[slug] || 0);
				if (diff) return diff;
			}
			return 0;
		});
	}
	/**
	* Phone autofit (FL standingAutoFit.js model): drop the rightmost unpinned column until the table fits.
	* Pinned columns always stay, even when they alone don't fit.
	*
	* @param {Array<{pin: boolean}>} columns Shown columns, in order.
	* @param {number}                fit     Columns that fit.
	* @returns {{kept: Array, dropped: Array}} What stays and what goes, both in table order.
	*/
	function autofit(columns, fit) {
		const kept = columns.slice();
		const dropped = [];
		for (let index = kept.length - 1; kept.length > fit && index >= 0; index--) if (!kept[index].pin) {
			dropped.unshift(kept[index]);
			kept.splice(index, 1);
		}
		return {
			kept,
			dropped
		};
	}
	// src/vue/admin-sport-setup/components/StandingPreview.vue
	var _hoisted_1$5 = { class: "sl-ev-card sl-sr-pvcard" };
	var _hoisted_2$5 = { class: "sl-ev-ch" };
	var _hoisted_3$5 = { class: "sl-ev-cnt" };
	var _hoisted_4$5 = { class: "sl-sr-chr" };
	var _hoisted_5$5 = ["aria-label"];
	var _hoisted_6$5 = ["data-label"];
	var _hoisted_7$4 = ["checked"];
	var _hoisted_8$3 = ["data-label"];
	var _hoisted_9$3 = ["checked"];
	var _hoisted_10$3 = {
		key: 1,
		class: "sl-sr-chn"
	};
	var _hoisted_11$3 = ["aria-label"];
	var _hoisted_12$3 = ["data-label"];
	var _hoisted_13$3 = ["data-label"];
	var _hoisted_14$3 = { class: "sl-sr-prev" };
	var _hoisted_15$3 = ["aria-label"];
	var _hoisted_16$3 = {
		class: "sl-sr-tr is-head",
		role: "row"
	};
	var _hoisted_17$3 = {
		class: "sl-sr-c is-rank",
		role: "columnheader"
	};
	var _hoisted_18$3 = {
		class: "sl-sr-c is-team",
		role: "columnheader"
	};
	var _hoisted_19$3 = ["title"];
	var _hoisted_20$3 = {
		class: "sl-sr-c is-rank",
		role: "cell"
	};
	var _hoisted_21$3 = {
		class: "sl-sr-c is-team",
		role: "cell"
	};
	var _hoisted_22$3 = { class: "sl-sr-pvn" };
	var _sfc_main$5 = {
		__name: "StandingPreview",
		props: {
			columns: {
				type: Array,
				required: true
			},
			teams: {
				type: Array,
				required: true
			},
			layout: {
				type: String,
				required: true
			},
			pickLayout: {
				type: Boolean,
				default: false
			},
			s: {
				type: Object,
				required: true
			}
		},
		emits: ["update:layout"],
		setup(__props, { emit: __emit }) {
			/**
			* Standing Rules > Preview (boards 5l / 5n): the sample teams in one table, sorted by the ranking rules.
			* The tab computes the columns and the teams (free: built-in values; Premium: helpers/standingPro.js).
			* Phone width drops unpinned columns from the right until the table fits (FL standingAutoFit.js).
			*/
			const props = __props;
			const emit = __emit;
			const sr = props.s.sr;
			const width = (0, vue.ref)("full");
			const isPhone = (0, vue.computed)(() => "phone" === width.value);
			const fitted = (0, vue.computed)(() => isPhone.value ? autofit(props.columns, 4) : {
				kept: props.columns,
				dropped: []
			});
			const shown = (0, vue.computed)(() => fitted.value.kept);
			const template = (0, vue.computed)(() => isPhone.value ? "28px minmax(96px, 1fr) repeat(" + shown.value.length + ", 48px)" : "40px minmax(150px, 1.4fr) repeat(" + shown.value.length + ", minmax(56px, 1fr))");
			const note = (0, vue.computed)(() => {
				const base = props.pickLayout ? sr.pvNotePro : sr.pvNote;
				if (!isPhone.value) return base;
				const { kept, dropped } = fitted.value;
				if (!dropped.length) return sr.phoneFits + " " + base;
				const headers = (list) => list.map((column) => column.header).join(", ");
				const pinned = kept.filter((column) => column.pin);
				return (pinned.length ? sr.phoneDropped(headers(dropped), headers(pinned)) : sr.phoneDroppedOnly(headers(dropped))) + " " + base;
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$5, [(0, vue.createElementVNode)("div", _hoisted_2$5, [
					(0, vue.createVNode)(_sfc_main$18, {
						class: "sl-ev-chi",
						name: "sample",
						size: 20
					}),
					(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(sr).preview), 1),
					(0, vue.createElementVNode)("span", _hoisted_3$5, (0, vue.toDisplayString)((0, vue.unref)(sr).previewNote), 1),
					(0, vue.createElementVNode)("span", _hoisted_4$5, [__props.pickLayout ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						key: 0,
						class: "sl-tgc sl-sr-tgc",
						role: "radiogroup",
						"aria-label": (0, vue.unref)(sr).table
					}, [(0, vue.createElementVNode)("label", {
						class: "sl-tgc__plain",
						"data-label": (0, vue.unref)(sr).mainTableTab
					}, [(0, vue.createElementVNode)("input", {
						checked: "main" === __props.layout,
						type: "radio",
						name: "sl-sr-pvt",
						value: "main",
						onChange: _cache[0] || (_cache[0] = ($event) => emit("update:layout", "main"))
					}, null, 40, _hoisted_7$4), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).mainTableTab), 1)], 8, _hoisted_6$5), (0, vue.createElementVNode)("label", {
						class: "sl-tgc__plain",
						"data-label": (0, vue.unref)(sr).miniTableTab
					}, [(0, vue.createElementVNode)("input", {
						checked: "mini" === __props.layout,
						type: "radio",
						name: "sl-sr-pvt",
						value: "mini",
						onChange: _cache[1] || (_cache[1] = ($event) => emit("update:layout", "mini"))
					}, null, 40, _hoisted_9$3), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).miniTableTab), 1)], 8, _hoisted_8$3)], 8, _hoisted_5$5)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_10$3, (0, vue.toDisplayString)((0, vue.unref)(sr).tablePicked("mini" === __props.layout ? (0, vue.unref)(sr).miniTable : (0, vue.unref)(sr).mainTable)), 1)), (0, vue.createElementVNode)("span", {
						class: "sl-tgc sl-sr-tgc",
						role: "radiogroup",
						"aria-label": (0, vue.unref)(sr).width
					}, [(0, vue.createElementVNode)("label", {
						class: "sl-tgc__plain",
						"data-label": (0, vue.unref)(sr).fullWidth
					}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => width.value = $event),
						type: "radio",
						name: "sl-sr-pvw",
						value: "full"
					}, null, 512), [[vue.vModelRadio, width.value]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).fullWidth), 1)], 8, _hoisted_12$3), (0, vue.createElementVNode)("label", {
						class: "sl-tgc__plain",
						"data-label": (0, vue.unref)(sr).phone
					}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => width.value = $event),
						type: "radio",
						name: "sl-sr-pvw",
						value: "phone"
					}, null, 512), [[vue.vModelRadio, width.value]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).phone), 1)], 8, _hoisted_13$3)], 8, _hoisted_11$3)])
				]), (0, vue.createElementVNode)("div", _hoisted_14$3, [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-sr-tbw", { "is-phone": isPhone.value }]) }, [(0, vue.createElementVNode)("div", {
					class: "sl-sr-tb",
					role: "table",
					"aria-label": (0, vue.unref)(sr).sampleStanding,
					style: (0, vue.normalizeStyle)({ gridTemplateColumns: template.value })
				}, [(0, vue.createElementVNode)("div", _hoisted_16$3, [
					(0, vue.createElementVNode)("span", _hoisted_17$3, (0, vue.toDisplayString)((0, vue.unref)(sr).rank), 1),
					(0, vue.createElementVNode)("span", _hoisted_18$3, (0, vue.toDisplayString)((0, vue.unref)(sr).team), 1),
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(shown.value, (column) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: column.key,
							class: "sl-sr-c",
							style: (0, vue.normalizeStyle)(column.style),
							title: column.name,
							role: "columnheader"
						}, (0, vue.toDisplayString)(column.header), 13, _hoisted_19$3);
					}), 128))
				]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.teams, (team, index) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: team.name,
						class: "sl-sr-tr",
						role: "row"
					}, [
						(0, vue.createElementVNode)("span", _hoisted_20$3, (0, vue.toDisplayString)(index + 1), 1),
						(0, vue.createElementVNode)("span", _hoisted_21$3, [(0, vue.createVNode)(_sfc_main$18, {
							class: "sl-sr-sh",
							name: "team",
							size: 18
						}), (0, vue.createTextVNode)((0, vue.toDisplayString)(team.name), 1)]),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(shown.value, (column) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: column.key,
								class: "sl-sr-c",
								style: (0, vue.normalizeStyle)(column.style),
								role: "cell"
							}, (0, vue.toDisplayString)(team.cells[column.key] ?? ""), 5);
						}), 128))
					]);
				}), 128))], 12, _hoisted_15$3)], 2), (0, vue.createElementVNode)("p", _hoisted_22$3, (0, vue.toDisplayString)(note.value), 1)])]);
			};
		}
	};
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
	/**
	* The sample teams with every column's value, sorted by the rules.
	*
	* @param {object[]} columns   Columns.
	* @param {object[]} ranking   Rules ({ id, order }).
	* @param {object}   config    Tab config.
	* @param {boolean}  withDraws The sport has draws.
	* @returns {Array<{name: string, cells: object}>} Teams in table order.
	*/
	function proTable(columns, ranking, config, withDraws) {
		return sampleTeams(withDraws).map((team) => ({
			name: team.name,
			cells: teamCells(columns, team, config)
		})).sort((a, b) => {
			for (const rule of ranking) {
				const id = String(rule.id);
				const diff = (b.cells[id]?.sort || 0) - (a.cells[id]?.sort || 0);
				if (diff) return "asc" === rule.order ? -diff : diff;
			}
			return 0;
		});
	}
	// src/vue/admin-sport-setup/components/StandingProColumns.vue
	var _hoisted_1$4 = { class: "sl-ev-card" };
	var _hoisted_2$4 = { class: "sl-ev-ch" };
	var _hoisted_3$4 = { class: "sl-ev-cnt" };
	var _hoisted_4$4 = { class: "sl-sr-pinnote" };
	var _hoisted_5$4 = {
		class: "sl-sr-pcol is-head",
		"aria-hidden": "true"
	};
	var _hoisted_6$4 = { class: "sl-sr-pshow" };
	var _hoisted_7$3 = ["aria-label"];
	var _hoisted_8$2 = ["title"];
	var _hoisted_9$2 = { class: "sl-sr-pnm" };
	var _hoisted_10$2 = ["aria-label", "onClick"];
	var _hoisted_11$2 = {
		key: 0,
		class: "sl-sr-pdet"
	};
	var _hoisted_12$2 = {
		key: 1,
		class: "sl-st-f"
	};
	var _hoisted_13$2 = ["aria-label", "title"];
	var _hoisted_14$2 = {
		key: 3,
		class: "sl-sr-rule is-inl"
	};
	var _hoisted_15$2 = { class: "sl-sr-pin-shown" };
	var _hoisted_16$2 = {
		key: 0,
		class: "sl-sr-rule"
	};
	var _hoisted_17$2 = { class: "sl-sr-pe" };
	var _hoisted_18$2 = { class: "sl-srr-mw" };
	var _hoisted_19$2 = [
		"id",
		"aria-expanded",
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_20$2 = ["aria-label"];
	var _hoisted_21$2 = ["onClick"];
	var _hoisted_22$2 = ["onClick"];
	var _hoisted_23$2 = { class: "sl-srr-mit" };
	var _hoisted_24$2 = ["onClick"];
	var _hoisted_25$2 = [
		"aria-label",
		"aria-pressed",
		"title",
		"onClick"
	];
	var _hoisted_26$2 = {
		key: 0,
		class: "sl-st-popw is-line"
	};
	var _hoisted_27$2 = ["aria-label", "onKeydown"];
	var _hoisted_28$2 = { class: "sl-st-delq" };
	var _hoisted_29$2 = ["onClick"];
	var _hoisted_30$2 = { class: "sl-st-ladd" };
	var _hoisted_31$2 = { class: "sl-ev-foot" };
	var _sfc_main$4 = {
		__name: "StandingProColumns",
		props: {
			pro: {
				type: Object,
				required: true
			},
			options: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			}
		},
		emits: ["edit", "add"],
		setup(__props, { emit: __emit }) {
			/**
			* Standing Rules > Columns, Premium (board 5l, 0.15.0 Phase 5.4d-2b): the default column structure of new
			* standings. Rows in the Stats-tab grammar: type badge, header, name
			* with its source or formula + a pinned marker, Shown in, the rule that ranks by it, then ⋯ (Edit, Pin / Unpin,
			* Delete) + eye - the standing editor's row model (0.15.0 5d.3r r.5). Hidden columns stay in place, greyed.
			* A column a rule or another column uses can't be deleted: its Delete is greyed with the reason (the server
			* refuses the same, sanitize_rules_settings()).
			*/
			const props = __props;
			const emit = __emit;
			const sr = props.s.sr;
			const list = (0, vue.computed)({
				get: () => props.pro.columns,
				set: (ordered) => props.pro.columns.splice(0, props.pro.columns.length, ...ordered)
			});
			const columns = (0, vue.computed)(() => props.pro.columns);
			const byId = (0, vue.computed)(() => new Map(columns.value.map((column) => [column.id, column])));
			const shownCount = (0, vue.computed)(() => columns.value.filter((column) => "hidden" !== column.visibility).length);
			const nameOf = (column) => column.name || column.id;
			const listFormat = (() => {
				try {
					return new Intl.ListFormat(document.documentElement.lang || void 0, { type: "conjunction" });
				} catch {
					return null;
				}
			})();
			const joinNames = (names) => listFormat ? listFormat.format(names) : names.join(", ");
			function lockReason(rule, users) {
				if (rule) return sr.lockRule;
				return users.length ? sr.lockUsed(joinNames(users.map((user) => user.name || user.id))) : "";
			}
			const abbrOf = (id) => {
				const column = byId.value.get(id);
				return column ? realAbbr(column) || column.name || id : sr.missingColumn(id);
			};
			const rows = (0, vue.computed)(() => columns.value.map((column) => {
				const rule = ruleNumber(props.pro.ranking, column.id);
				const users = columnUsers(columns.value, column.id);
				return {
					column,
					name: nameOf(column),
					hidden: "hidden" === column.visibility,
					shown: shownIn(column),
					detail: columnDetail(column, props.options, sr),
					formula: columnFormula(column, abbrOf),
					rule,
					lock: lockReason(rule, users)
				};
			}));
			const panel = (0, vue.ref)({ id: "" });
			const panelEl = (0, vue.ref)(null);
			let panelTrigger = null;
			function openPanel(column) {
				panelTrigger = document.activeElement;
				panel.value = { id: column.id };
				(0, vue.nextTick)(() => {
					(Array.isArray(panelEl.value) ? panelEl.value[0] : panelEl.value)?.focus();
				});
			}
			function closePanel() {
				panel.value = { id: "" };
				panelTrigger?.focus?.();
				panelTrigger = null;
			}
			const menuId = (0, vue.ref)("");
			const menuEl = (0, vue.ref)(null);
			const moreBtn = (id) => document.getElementById("sl-sr-more-" + id);
			const menuItems = () => {
				const el = Array.isArray(menuEl.value) ? menuEl.value[0] : menuEl.value;
				return el ? [...el.querySelectorAll("[role=\"menuitem\"]")] : [];
			};
			function closeMenu(refocus = true) {
				const id = menuId.value;
				menuId.value = "";
				if (refocus && id) moreBtn(id)?.focus();
			}
			function toggleMenu(column) {
				if (menuId.value === column.id) {
					closeMenu();
					return;
				}
				panel.value = { id: "" };
				panelTrigger = null;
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
				emit("edit", column);
			}
			function menuPin(column) {
				column.pin = !column.pin;
				closeMenu();
			}
			function menuDelete(column) {
				closeMenu();
				openPanel(column);
			}
			function onPointerDown(event) {
				if (menuId.value && !event.target.closest?.(".sl-srr-mw")) closeMenu(false);
			}
			(0, vue.onMounted)(() => document.addEventListener("pointerdown", onPointerDown));
			(0, vue.onBeforeUnmount)(() => document.removeEventListener("pointerdown", onPointerDown));
			function confirmDelete(column) {
				panel.value = { id: "" };
				panelTrigger = null;
				const index = props.pro.columns.indexOf(column);
				if (index > -1 && !ruleNumber(props.pro.ranking, column.id) && !columnUsers(props.pro.columns, column.id).length) props.pro.columns.splice(index, 1);
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$4, [
					(0, vue.createElementVNode)("div", _hoisted_2$4, [
						(0, vue.createVNode)(_sfc_main$18, {
							class: "sl-ev-chi",
							name: "groups",
							size: 20
						}),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(sr).columns), 1),
						(0, vue.createElementVNode)("span", _hoisted_3$4, (0, vue.toDisplayString)((0, vue.unref)(sr).proCount(shownCount.value, columns.value.length)), 1)
					]),
					(0, vue.createElementVNode)("p", _hoisted_4$4, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-admin-post",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).pinNotePro), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_5$4, [
						_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", null, null, -1)),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(sr).colType), 1),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(sr).colHeader), 1),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(sr).colColumn), 1),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(sr).colShownIn), 1),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(sr).colRanks), 1),
						(0, vue.createElementVNode)("span", _hoisted_6$4, (0, vue.toDisplayString)((0, vue.unref)(sr).showNote), 1)
					]),
					(0, vue.createVNode)((0, vue.unref)(lo), {
						modelValue: list.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => list.value = $event),
						animation: 150,
						handle: ".sl-sr-drag",
						"aria-label": (0, vue.unref)(sr).columns
					}, {
						default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (row) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: row.column.id,
								class: "sl-sr-pitem"
							}, [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-sr-pcol", {
								"is-off": row.hidden,
								"is-panel": panel.value.id === row.column.id || menuId.value === row.column.id
							}]) }, [
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "sl-sr-drag",
									"aria-label": __props.s.move(row.name)
								}, [..._cache[5] || (_cache[5] = [(0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-menu",
									"aria-hidden": "true"
								}, null, -1)])], 8, _hoisted_7$3),
								(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)("sl-st-tb is-" + (0, vue.unref)(TYPE_MODS)[row.column.type]) }, (0, vue.toDisplayString)((0, vue.unref)(sr).types[row.column.type]), 3),
								(0, vue.createElementVNode)("span", {
									class: (0, vue.normalizeClass)(["sl-sr-ab", { "is-key": !(0, vue.unref)(realAbbr)(row.column) }]),
									title: (0, vue.unref)(realAbbr)(row.column) ? (0, vue.unref)(sr).headerIs(row.column.abbr) : row.column.abbr ? (0, vue.unref)(sr).noShort(row.column.abbr) : (0, vue.unref)(sr).noShortPro
								}, (0, vue.toDisplayString)(row.column.abbr || row.name), 11, _hoisted_8$2),
								(0, vue.createElementVNode)("span", _hoisted_9$2, [
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-sr-pnmb",
										"aria-label": (0, vue.unref)(sr).editColumn(row.name),
										onClick: ($event) => emit("edit", row.column)
									}, (0, vue.toDisplayString)(row.name), 9, _hoisted_10$2),
									row.detail ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_11$2, (0, vue.toDisplayString)(row.detail), 1)) : (0, vue.createCommentVNode)("", true),
									row.formula.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_12$2, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(row.formula, (part, i) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
											key: i,
											class: (0, vue.normalizeClass)(part.chip ? "sl-st-fc" : "sl-st-fo")
										}, (0, vue.toDisplayString)(part.v), 3);
									}), 128))])) : (0, vue.createCommentVNode)("", true),
									row.column.pin ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: 2,
										class: "dashicons dashicons-admin-post sl-srr-pinm",
										role: "img",
										"aria-label": (0, vue.unref)(sr).pinned,
										title: (0, vue.unref)(sr).pinned
									}, null, 8, _hoisted_13$2)) : (0, vue.createCommentVNode)("", true),
									row.rule ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_14$2, (0, vue.toDisplayString)((0, vue.unref)(sr).ruleN(row.rule)), 1)) : (0, vue.createCommentVNode)("", true)
								]),
								(0, vue.createElementVNode)("span", _hoisted_15$2, (0, vue.toDisplayString)((0, vue.unref)(sr).shown[row.shown]), 1),
								(0, vue.createElementVNode)("span", null, [row.rule ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_16$2, (0, vue.toDisplayString)((0, vue.unref)(sr).ruleN(row.rule)), 1)) : (0, vue.createCommentVNode)("", true)]),
								(0, vue.createElementVNode)("span", _hoisted_17$2, [(0, vue.createElementVNode)("span", _hoisted_18$2, [(0, vue.createElementVNode)("button", {
									id: "sl-sr-more-" + row.column.id,
									type: "button",
									class: "sl-ss-ib sl-sr-more",
									"aria-haspopup": "menu",
									"aria-expanded": menuId.value === row.column.id ? "true" : "false",
									"aria-label": (0, vue.unref)(sr).moreActions(row.name),
									title: (0, vue.unref)(sr).actions,
									onClick: ($event) => toggleMenu(row.column)
								}, [..._cache[6] || (_cache[6] = [(0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-ellipsis",
									"aria-hidden": "true"
								}, null, -1)])], 8, _hoisted_19$2), menuId.value === row.column.id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: 0,
									ref_for: true,
									ref_key: "menuEl",
									ref: menuEl,
									class: "sl-te-menu sl-srr-menu",
									role: "menu",
									"aria-label": (0, vue.unref)(sr).moreActions(row.name),
									onKeydown: onMenuKey
								}, [
									(0, vue.createElementVNode)("button", {
										type: "button",
										role: "menuitem",
										onClick: ($event) => menuEdit(row.column)
									}, [_cache[7] || (_cache[7] = (0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-edit",
										"aria-hidden": "true"
									}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).editShort), 1)], 8, _hoisted_21$2),
									(0, vue.createElementVNode)("button", {
										type: "button",
										role: "menuitem",
										onClick: ($event) => menuPin(row.column)
									}, [_cache[8] || (_cache[8] = (0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-admin-post",
										"aria-hidden": "true"
									}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(row.column.pin ? (0, vue.unref)(sr).unpin : (0, vue.unref)(sr).pin), 1)], 8, _hoisted_22$2),
									row.lock ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
										key: 0,
										type: "button",
										role: "menuitem",
										"aria-disabled": "true",
										class: "is-dis",
										onClick: _cache[0] || (_cache[0] = (0, vue.withModifiers)(() => {}, ["prevent"]))
									}, [_cache[9] || (_cache[9] = (0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-lock",
										"aria-hidden": "true"
									}, null, -1)), (0, vue.createElementVNode)("span", _hoisted_23$2, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).deleteShort), 1), (0, vue.createElementVNode)("small", null, (0, vue.toDisplayString)(row.lock), 1)])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
										key: 1,
										type: "button",
										role: "menuitem",
										class: "is-del",
										onClick: ($event) => menuDelete(row.column)
									}, [_cache[10] || (_cache[10] = (0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-trash",
										"aria-hidden": "true"
									}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).deleteShort), 1)], 8, _hoisted_24$2))
								], 40, _hoisted_20$2)) : (0, vue.createCommentVNode)("", true)]), (0, vue.createElementVNode)("button", {
									type: "button",
									class: "sl-ss-ib",
									"aria-label": (0, vue.unref)(sr).showColumn(row.name),
									"aria-pressed": row.hidden ? "false" : "true",
									title: (0, vue.unref)(sr).showHide,
									onClick: ($event) => row.column.visibility = row.hidden ? "" : "hidden"
								}, [(0, vue.createElementVNode)("span", {
									class: (0, vue.normalizeClass)(["dashicons", row.hidden ? "dashicons-hidden" : "dashicons-visibility"]),
									"aria-hidden": "true"
								}, null, 2)], 8, _hoisted_25$2)])
							], 2), panel.value.id === row.column.id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_26$2, [(0, vue.createElementVNode)("div", {
								ref_for: true,
								ref_key: "panelEl",
								ref: panelEl,
								class: "sl-st-delline",
								role: "group",
								tabindex: "-1",
								"aria-label": (0, vue.unref)(sr).deleteTitle(row.name),
								onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(closePanel, ["stop"]), ["esc"])
							}, [
								_cache[11] || (_cache[11] = (0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-trash",
									"aria-hidden": "true"
								}, null, -1)),
								(0, vue.createElementVNode)("span", _hoisted_28$2, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(sr).deleteTitle(row.name)), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(sr).deleteText), 1)]),
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button button-small",
									onClick: closePanel
								}, (0, vue.toDisplayString)(__props.s.cancel), 1),
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button button-small button-primary sl-st-delb",
									onClick: ($event) => confirmDelete(row.column)
								}, (0, vue.toDisplayString)((0, vue.unref)(sr).deleteShort), 9, _hoisted_29$2)
							], 40, _hoisted_27$2)])) : (0, vue.createCommentVNode)("", true)]);
						}), 128))]),
						_: 1
					}, 8, ["modelValue", "aria-label"]),
					(0, vue.createElementVNode)("div", _hoisted_30$2, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link",
						onClick: _cache[2] || (_cache[2] = ($event) => emit("add"))
					}, [_cache[12] || (_cache[12] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-plus-alt2",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).addColumn), 1)])]),
					(0, vue.createElementVNode)("p", _hoisted_31$2, (0, vue.toDisplayString)((0, vue.unref)(sr).footPro), 1)
				]);
			};
		}
	};
	// src/vue/admin-sport-setup/components/ColumnDialog.vue
	var _hoisted_1$3 = {
		key: 0,
		class: "sl-st-dlg-fs"
	};
	var _hoisted_2$3 = { class: "screen-reader-text" };
	var _hoisted_3$3 = { class: "sl-st-types" };
	var _hoisted_4$3 = ["name", "value"];
	var _hoisted_5$3 = { class: "sl-st-td" };
	var _hoisted_6$3 = { class: "sl-st-tex" };
	var _hoisted_7$2 = {
		key: 1,
		class: "sl-st-dlg-type"
	};
	var _hoisted_8$1 = { key: 0 };
	var _hoisted_9$1 = { key: 1 };
	var _hoisted_10$1 = { key: 2 };
	var _hoisted_11$1 = {
		key: 2,
		class: "sl-sr-src"
	};
	var _hoisted_12$1 = ["for"];
	var _hoisted_13$1 = ["id", "placeholder"];
	var _hoisted_14$1 = ["aria-label"];
	var _hoisted_15$1 = { class: "sl-sr-srcg" };
	var _hoisted_16$1 = [
		"checked",
		"name",
		"value",
		"onChange"
	];
	var _hoisted_17$1 = {
		key: 0,
		class: "sl-sr-srcn"
	};
	var _hoisted_18$1 = {
		key: 0,
		class: "sl-sr-srcnone"
	};
	var _hoisted_19$1 = { class: "sl-sr-srcnote" };
	var _hoisted_20$1 = {
		key: 3,
		class: "sl-sr-src"
	};
	var _hoisted_21$1 = ["aria-label"];
	var _hoisted_22$1 = [
		"checked",
		"name",
		"value",
		"onChange"
	];
	var _hoisted_23$1 = {
		key: 0,
		class: "sl-sr-srcn"
	};
	var _hoisted_24$1 = {
		key: 0,
		class: "sl-sr-srcnone"
	};
	var _hoisted_25$1 = {
		key: 4,
		class: "sl-st-mrow sl-sr-one"
	};
	var _hoisted_26$1 = { class: "sl-st-mf" };
	var _hoisted_27$1 = ["id"];
	var _hoisted_28$1 = ["aria-labelledby"];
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
	var _sfc_main$3 = {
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
					adding.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("fieldset", _hoisted_1$3, [(0, vue.createElementVNode)("legend", _hoisted_2$3, (0, vue.toDisplayString)((0, vue.unref)(sr).typeLegend), 1), (0, vue.createElementVNode)("div", _hoisted_3$3, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(PRO_TYPES), (type) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: type,
							class: "sl-st-type"
						}, [
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => addType.value = $event),
								type: "radio",
								name: titleId + "-type",
								value: type
							}, null, 8, _hoisted_4$3), [[vue.vModelRadio, addType.value]]),
							(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)("sl-st-tb is-" + (0, vue.unref)(TYPE_MODS)[type]) }, (0, vue.toDisplayString)((0, vue.unref)(sr).types[type]), 3),
							(0, vue.createElementVNode)("span", _hoisted_5$3, (0, vue.toDisplayString)((0, vue.unref)(sr).typeDescs[type]), 1),
							(0, vue.createElementVNode)("span", _hoisted_6$3, (0, vue.toDisplayString)((0, vue.unref)(sr).typeExamples[type]), 1)
						]);
					}), 128))])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_7$2, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)("sl-st-tb is-" + (0, vue.unref)(TYPE_MODS)[draft.value.type]) }, (0, vue.toDisplayString)((0, vue.unref)(sr).types[draft.value.type]), 3), "general" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_8$1, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(coreName(draft.value.key)), 1), (0, vue.createTextVNode)(" · " + (0, vue.toDisplayString)((0, vue.unref)(sr).builtinNote), 1)])) : "stats" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_9$1, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(statName(draft.value.key)), 1), (0, vue.createTextVNode)(" · " + (0, vue.toDisplayString)((0, vue.unref)(sr).statNote), 1)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_10$1, (0, vue.toDisplayString)((0, vue.unref)(sr).typeDescs[draft.value.type]), 1))])),
					adding.value && "general" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_11$1, [
						(0, vue.createElementVNode)("label", {
							class: "screen-reader-text",
							for: titleId + "-find"
						}, (0, vue.toDisplayString)((0, vue.unref)(sr).findColumn), 9, _hoisted_12$1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: titleId + "-find",
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => search.value = $event),
							type: "search",
							placeholder: (0, vue.unref)(sr).findColumn
						}, null, 8, _hoisted_13$1), [[vue.vModelText, search.value]]),
						(0, vue.createElementVNode)("div", {
							class: "sl-sr-srcl",
							role: "radiogroup",
							"aria-label": (0, vue.unref)(sr).types.general
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(coreGroups.value, (group) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: group.key }, [(0, vue.createElementVNode)("div", _hoisted_15$1, (0, vue.toDisplayString)((0, vue.unref)(sr).coreGroups[group.key]), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(group.keys, (key) => {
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
									}, null, 40, _hoisted_16$1),
									(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(coreName(key)), 1),
									usage(key) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_17$1, (0, vue.toDisplayString)(usage(key)), 1)) : (0, vue.createCommentVNode)("", true)
								]);
							}), 128))], 64);
						}), 128)), !coreGroups.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_18$1, (0, vue.toDisplayString)((0, vue.unref)(sr).noMatch), 1)) : (0, vue.createCommentVNode)("", true)], 8, _hoisted_14$1),
						(0, vue.createElementVNode)("p", _hoisted_19$1, (0, vue.toDisplayString)((0, vue.unref)(sr).recordsNote), 1)
					])) : (0, vue.createCommentVNode)("", true),
					adding.value && "stats" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_20$1, [(0, vue.createElementVNode)("div", {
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
							}, null, 40, _hoisted_22$1),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(stat.origin), 1),
							usage(String(stat.key)) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_23$1, (0, vue.toDisplayString)(usage(String(stat.key))), 1)) : (0, vue.createCommentVNode)("", true)
						]);
					}), 128)), !__props.options.stats.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_24$1, (0, vue.toDisplayString)((0, vue.unref)(sr).noTeamStats), 1)) : (0, vue.createCommentVNode)("", true)], 8, _hoisted_21$1)])) : (0, vue.createCommentVNode)("", true),
					"stats" === draft.value.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_25$1, [(0, vue.createElementVNode)("div", _hoisted_26$1, [(0, vue.createElementVNode)("span", {
						id: titleId + "-side",
						class: "sl-st-mlab"
					}, (0, vue.toDisplayString)((0, vue.unref)(sr).whose), 9, _hoisted_27$1), (0, vue.createElementVNode)("div", {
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
					}, null, 8, _hoisted_32$1), [[vue.vModelRadio, draft.value.side]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).opponentsOf), 1)], 8, _hoisted_31$1)], 8, _hoisted_28$1)])])) : (0, vue.createCommentVNode)("", true),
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
	// src/vue/admin-sport-setup/components/StandingTab.vue
	var _hoisted_1$2 = { class: "sl-ss-h2" };
	var _hoisted_2$2 = { class: "sl-ss-h2d" };
	var _hoisted_3$2 = { class: "sl-sr-top" };
	var _hoisted_4$2 = { class: "sl-sr-stack" };
	var _hoisted_5$2 = { class: "sl-ev-card" };
	var _hoisted_6$2 = { class: "sl-ev-ch" };
	var _hoisted_7$1 = { class: "sl-sr-chr" };
	var _hoisted_8 = { class: "sl-sr-chn" };
	var _hoisted_9 = { class: "sl-sr-sw" };
	var _hoisted_10 = ["aria-checked"];
	var _hoisted_11 = {
		id: "sl-sr-pts-t",
		class: "sl-sr-swt"
	};
	var _hoisted_12 = { class: "sl-sr-swd" };
	var _hoisted_13 = {
		key: 0,
		class: "sl-sr-ptsw"
	};
	var _hoisted_14 = ["aria-label"];
	var _hoisted_15 = { class: "sl-sr-pr" };
	var _hoisted_16 = [
		"value",
		"aria-label",
		"onInput"
	];
	var _hoisted_17 = { key: 1 };
	var _hoisted_18 = { class: "sl-sr-pnote" };
	var _hoisted_19 = { class: "sl-sr-pnote" };
	var _hoisted_20 = { class: "sl-sr-sw" };
	var _hoisted_21 = ["aria-checked"];
	var _hoisted_22 = {
		id: "sl-sr-bonus-t",
		class: "sl-sr-swt"
	};
	var _hoisted_23 = { class: "sl-sr-swd" };
	var _hoisted_24 = { class: "sl-ev-card" };
	var _hoisted_25 = { class: "sl-ev-ch" };
	var _hoisted_26 = { class: "sl-sr-chr" };
	var _hoisted_27 = { class: "sl-sr-chn" };
	var _hoisted_28 = { class: "sl-sr-form" };
	var _hoisted_29 = ["onUpdate:modelValue", "placeholder"];
	var _hoisted_30 = ["aria-label"];
	var _hoisted_31 = {
		key: 0,
		class: "sl-ev-card"
	};
	var _hoisted_32 = { class: "sl-ev-ch" };
	var _hoisted_33 = { class: "sl-ev-cnt" };
	var _hoisted_34 = { class: "sl-sr-chr" };
	var _hoisted_35 = { class: "sl-sr-chn" };
	var _hoisted_36 = ["aria-label"];
	var _hoisted_37 = { class: "sl-sr-rkn" };
	var _hoisted_38 = { class: "sl-sr-rkt" };
	var _hoisted_39 = {
		key: 0,
		class: "sl-sr-ab"
	};
	var _hoisted_40 = {
		key: 1,
		class: "sl-sr-rkh"
	};
	var _hoisted_41 = ["aria-label"];
	var _hoisted_42 = ["data-label"];
	var _hoisted_43 = ["onUpdate:modelValue", "name"];
	var _hoisted_44 = ["data-label"];
	var _hoisted_45 = ["onUpdate:modelValue", "name"];
	var _hoisted_46 = { class: "sl-sr-hov" };
	var _hoisted_47 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_48 = {
		key: 0,
		class: "sl-sr-rkempty"
	};
	var _hoisted_49 = { class: "sl-sr-rkadd" };
	var _hoisted_50 = {
		class: "screen-reader-text",
		for: "sl-sr-rkadd"
	};
	var _hoisted_51 = { value: "" };
	var _hoisted_52 = ["label"];
	var _hoisted_53 = ["value"];
	var _hoisted_54 = ["label"];
	var _hoisted_55 = ["value"];
	var _hoisted_56 = ["disabled"];
	var _hoisted_57 = { class: "sl-ev-foot" };
	var _hoisted_58 = {
		key: 1,
		class: "sl-ev-card"
	};
	var _hoisted_59 = { class: "sl-ev-ch" };
	var _hoisted_60 = { class: "sl-ev-cnt" };
	var _hoisted_61 = { class: "sl-sr-chr" };
	var _hoisted_62 = { class: "sl-sr-chn" };
	var _hoisted_63 = ["aria-label"];
	var _hoisted_64 = { class: "sl-sr-rkn" };
	var _hoisted_65 = { class: "sl-sr-rkt" };
	var _hoisted_66 = {
		key: 0,
		class: "sl-sr-ab"
	};
	var _hoisted_67 = { class: "sl-sr-hov" };
	var _hoisted_68 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_69 = {
		key: 0,
		class: "sl-sr-rkempty"
	};
	var _hoisted_70 = { class: "sl-sr-rkadd" };
	var _hoisted_71 = {
		class: "screen-reader-text",
		for: "sl-sr-rkadd"
	};
	var _hoisted_72 = { value: "" };
	var _hoisted_73 = ["value"];
	var _hoisted_74 = ["disabled"];
	var _hoisted_75 = { class: "sl-ev-foot" };
	var _hoisted_76 = {
		key: 1,
		class: "sl-ev-card"
	};
	var _hoisted_77 = { class: "sl-ev-ch" };
	var _hoisted_78 = { class: "sl-ev-cnt" };
	var _hoisted_79 = { class: "sl-sr-chr" };
	var _hoisted_80 = ["aria-label"];
	var _hoisted_81 = ["data-label"];
	var _hoisted_82 = ["data-label"];
	var _hoisted_83 = { class: "sl-sr-pinnote" };
	var _hoisted_84 = {
		class: "sl-sr-fcol is-head",
		"aria-hidden": "true"
	};
	var _hoisted_85 = ["aria-label"];
	var _hoisted_86 = ["title"];
	var _hoisted_87 = {
		key: 0,
		class: "sl-sr-fren"
	};
	var _hoisted_88 = ["for"];
	var _hoisted_89 = [
		"id",
		"onUpdate:modelValue",
		"placeholder"
	];
	var _hoisted_90 = ["for"];
	var _hoisted_91 = [
		"id",
		"onUpdate:modelValue",
		"placeholder"
	];
	var _hoisted_92 = { class: "sl-sr-fnm" };
	var _hoisted_93 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_94 = { class: "sl-sr-orig" };
	var _hoisted_95 = { class: "sl-sr-pe" };
	var _hoisted_96 = [
		"aria-label",
		"aria-pressed",
		"title",
		"onClick"
	];
	var _hoisted_97 = [
		"aria-label",
		"aria-pressed",
		"title",
		"onClick"
	];
	var _hoisted_98 = { class: "sl-ev-foot" };
	var _hoisted_99 = {
		key: 2,
		class: "sl-ev-teaser"
	};
	var _hoisted_100 = ["href"];
	var _sfc_main$2 = {
		__name: "StandingTab",
		props: {
			config: {
				type: Object,
				required: true
			},
			standing: {
				type: Object,
				required: true
			},
			meta: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			}
		},
		setup(__props) {
			/**
			* Sport Setup > Standing Rules tab (boards 5l / 5m / 5n; 0.15.0 Phase 5.4d-2a free, 5.4d-2b Premium).
			*
			* Points per result (Overtime / Shootout follow the Sport tab's Game structure), form letters, ranking rules,
			* a live preview and the columns. Free: the 16 built-in columns per table (rename, pin, show, drag order);
			* names are config keys (`standing_str__*`), the lists `standing.col_order` / `col_order_mini`.
			* Premium (`standing.pro`, sent by the licensed Premium only): ranking over its columns with Highest / Lowest
			* first, and the column builder (StandingProColumns + ColumnDialog); the free lists stay stored, untouched.
			* Everything stays local until Save.
			*/
			const props = __props;
			const sr = props.s.sr;
			const { premium, premiumUrl } = props.meta;
			const builtinName = (slug) => props.meta.columns[slug] || slug;
			const names = (slug) => props.config["standing_str__" + slug];
			const savedName = (slug) => (names(slug)?.name || "").trim();
			const shortName = (slug) => (names(slug)?.abbr || "").trim();
			const columnName = (slug) => savedName(slug) || builtinName(slug);
			const pointsOn = (0, vue.computed)(() => "hide" !== props.config.standing_points_hide);
			const bonusOn = (0, vue.computed)(() => "hide" !== props.config.bonus_points_hide);
			const hasOt = "hide" !== props.meta.structure.overtimes_hide;
			const hasSo = "hide" !== props.meta.structure.penalty_hide;
			const pointCols = [
				{
					key: "ft",
					label: sr.fullTime
				},
				...hasOt ? [{
					key: "ot",
					label: sr.overtime
				}] : [],
				...hasSo ? [{
					key: "so",
					label: sr.shootout
				}] : []
			];
			const pointRows = [
				{
					key: "win",
					label: sr.win,
					keys: POINT_KEYS.win
				},
				{
					key: "loss",
					label: sr.loss,
					keys: POINT_KEYS.loss
				},
				{
					key: "draw",
					label: sr.draw,
					keys: POINT_KEYS.draw
				}
			];
			let structureNote = sr.structNone;
			if (hasOt && hasSo) structureNote = sr.structBoth;
			else if (hasOt) structureNote = sr.structOt;
			else if (hasSo) structureNote = sr.structSo;
			const formLetters = [
				{
					key: "team_series_w",
					label: sr.win,
					fallback: "w"
				},
				{
					key: "team_series_d",
					label: sr.draw,
					fallback: "d"
				},
				{
					key: "team_series_l",
					label: sr.loss,
					fallback: "l"
				}
			];
			const letterOf = (index) => String(props.config[formLetters[index].key] || "").trim() || formLetters[index].fallback;
			const formStrip = (0, vue.computed)(() => [
				0,
				0,
				2,
				0,
				1
			].map(letterOf));
			const rankingList = (0, vue.computed)({
				get: () => props.standing.ranking,
				set: (list) => props.standing.ranking.splice(0, props.standing.ranking.length, ...list)
			});
			const newRule = (0, vue.ref)("");
			const rulesAvailable = (0, vue.computed)(() => FREE_RULES.filter((slug) => !props.standing.ranking.includes(slug)));
			function addRule() {
				if (newRule.value && !props.standing.ranking.includes(newRule.value)) props.standing.ranking.push(newRule.value);
				newRule.value = "";
			}
			function removeRule(index) {
				props.standing.ranking.splice(index, 1);
			}
			const layout = (0, vue.ref)("main");
			const columnList = (0, vue.computed)({
				get: () => props.standing[LIST_KEYS[layout.value]],
				set: (list) => {
					const target = props.standing[LIST_KEYS[layout.value]];
					target.splice(0, target.length, ...list);
				}
			});
			const shownCount = (0, vue.computed)(() => columnList.value.filter((column) => column.display).length);
			const withDraws = (0, vue.computed)(() => hasDraws(props.meta.structure.sport || ""));
			const previewColumns = (0, vue.computed)(() => {
				if (pro.value) return pro.value.columns.filter((column) => inTable(column, layout.value)).map((column) => ({
					key: column.id,
					header: column.abbr || column.name || column.id,
					name: column.name,
					pin: column.pin
				}));
				return columnList.value.filter((column) => column.display).map((column) => ({
					key: column.slug,
					header: shortName(column.slug) || column.slug,
					name: columnName(column.slug),
					pin: column.pin
				}));
			});
			const previewTeams = (0, vue.computed)(() => {
				if (pro.value) return proTable(pro.value.columns, pro.value.ranking, props.config, withDraws.value).map((team) => {
					const cells = {};
					Object.keys(team.cells).forEach((id) => {
						cells[id] = team.cells[id].print;
					});
					return {
						name: team.name,
						cells
					};
				});
				return sampleTable(props.standing.ranking, props.config, withDraws.value).map((team) => {
					const cells = {};
					Object.keys(team.values).forEach((slug) => {
						cells[slug] = formatValue(slug, team.values[slug]);
					});
					return {
						name: team.name,
						cells
					};
				});
			});
			const pro = (0, vue.computed)(() => props.standing.pro || null);
			const proOptions = (0, vue.computed)(() => props.meta.proOptions || {
				core: {},
				stats: []
			});
			const proById = (0, vue.computed)(() => new Map((pro.value?.columns || []).map((column) => [column.id, column])));
			const proName = (id) => proById.value.get(String(id))?.name || sr.missingColumn(id);
			const proAbbr = (id) => proById.value.get(String(id))?.abbr || "";
			const proHidden = (id) => "hidden" === proById.value.get(String(id))?.visibility;
			const proLabel = (column) => column.abbr && column.abbr !== column.name ? `${column.name} (${column.abbr})` : column.name || column.id;
			const proRankingList = (0, vue.computed)({
				get: () => pro.value.ranking,
				set: (list) => pro.value.ranking.splice(0, pro.value.ranking.length, ...list)
			});
			const proRulesFree = (0, vue.computed)(() => (pro.value?.columns || []).filter((column) => canRank(column) && !pro.value.ranking.some((rule) => String(rule.id) === column.id)));
			const proRulesShown = (0, vue.computed)(() => proRulesFree.value.filter((column) => "hidden" !== column.visibility));
			const proRulesHidden = (0, vue.computed)(() => proRulesFree.value.filter((column) => "hidden" === column.visibility));
			function addProRule() {
				const column = proById.value.get(newRule.value);
				if (column && canRank(column) && !pro.value.ranking.some((rule) => String(rule.id) === column.id)) pro.value.ranking.push({
					id: column.id,
					text: column.name,
					order: ""
				});
				newRule.value = "";
			}
			const maxId = (0, vue.ref)(0);
			(0, vue.watch)(() => (pro.value?.columns || []).map((column) => column.id), (ids) => {
				maxId.value = Math.max(maxId.value, 0, ...ids.map((id) => parseInt(id, 10) || 0));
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
					Object.assign(dialogColumn.value, column);
					return;
				}
				maxId.value += 1;
				pro.value.columns.push({
					...column,
					id: String(maxId.value)
				});
			}
			const renaming = (0, vue.ref)("");
			const renameInput = (0, vue.ref)(null);
			function startRename(slug) {
				renaming.value = slug;
				(0, vue.nextTick)(() => {
					(Array.isArray(renameInput.value) ? renameInput.value[0] : renameInput.value)?.focus();
				});
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)(["sl-ss-tabbody sl-sr", { "is-free": !(0, vue.unref)(premium) }]) }, [
					(0, vue.createElementVNode)("h2", _hoisted_1$2, (0, vue.toDisplayString)((0, vue.unref)(sr).title), 1),
					(0, vue.createElementVNode)("p", _hoisted_2$2, (0, vue.toDisplayString)((0, vue.unref)(sr).desc), 1),
					(0, vue.createElementVNode)("div", _hoisted_3$2, [(0, vue.createElementVNode)("div", _hoisted_4$2, [(0, vue.createElementVNode)("div", _hoisted_5$2, [
						(0, vue.createElementVNode)("div", _hoisted_6$2, [
							(0, vue.createVNode)(_sfc_main$18, {
								class: "sl-ev-chi",
								name: "medal",
								size: 20
							}),
							(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(sr).points), 1),
							(0, vue.createElementVNode)("span", _hoisted_7$1, [(0, vue.createElementVNode)("span", _hoisted_8, (0, vue.toDisplayString)(pointsOn.value ? (0, vue.unref)(sr).pointsOnNote : (0, vue.unref)(sr).pointsOffNote), 1)])
						]),
						(0, vue.createElementVNode)("div", _hoisted_9, [
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: (0, vue.normalizeClass)(["sl-ss-switch", { "is-on": pointsOn.value }]),
								role: "switch",
								"aria-checked": pointsOn.value ? "true" : "false",
								"aria-labelledby": "sl-sr-pts-t",
								onClick: _cache[0] || (_cache[0] = ($event) => __props.config.standing_points_hide = pointsOn.value ? "hide" : "")
							}, [..._cache[17] || (_cache[17] = [(0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)])], 10, _hoisted_10),
							(0, vue.createElementVNode)("span", _hoisted_11, (0, vue.toDisplayString)((0, vue.unref)(sr).pointsSwitch), 1),
							(0, vue.createElementVNode)("p", _hoisted_12, (0, vue.toDisplayString)((0, vue.unref)(sr).pointsHelp), 1),
							pointsOn.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_13, [
								(0, vue.createElementVNode)("div", {
									class: "sl-sr-pts",
									role: "group",
									"aria-label": (0, vue.unref)(sr).pointsGroup,
									style: (0, vue.normalizeStyle)({ gridTemplateColumns: "minmax(40px, 56px) repeat(" + pointCols.length + ", minmax(0, 80px))" })
								}, [
									_cache[18] || (_cache[18] = (0, vue.createElementVNode)("span", null, null, -1)),
									((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(pointCols, (col) => {
										return (0, vue.createElementVNode)("span", {
											key: col.key,
											class: "sl-sr-ph"
										}, (0, vue.toDisplayString)(col.label), 1);
									}), 64)),
									((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(pointRows, (row) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: row.key }, [(0, vue.createElementVNode)("span", _hoisted_15, (0, vue.toDisplayString)(row.label), 1), ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(pointCols, (col) => {
											return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: row.key + col.key }, [row.keys[col.key] ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
												key: 0,
												value: __props.config[row.keys[col.key]],
												type: "number",
												min: "-99",
												max: "999",
												step: "1",
												"aria-label": (0, vue.unref)(sr).cellLabels[row.keys[col.key]],
												onInput: ($event) => __props.config[row.keys[col.key]] = $event.target.value
											}, null, 40, _hoisted_16)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_17))], 64);
										}), 64))], 64);
									}), 64))
								], 12, _hoisted_14),
								(0, vue.createElementVNode)("p", _hoisted_18, (0, vue.toDisplayString)((0, vue.unref)(structureNote)), 1),
								(0, vue.createElementVNode)("p", _hoisted_19, (0, vue.toDisplayString)((0, vue.unref)(sr).pointsGameNote), 1)
							])) : (0, vue.createCommentVNode)("", true)
						]),
						(0, vue.createElementVNode)("div", _hoisted_20, [
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: (0, vue.normalizeClass)(["sl-ss-switch", { "is-on": bonusOn.value }]),
								role: "switch",
								"aria-checked": bonusOn.value ? "true" : "false",
								"aria-labelledby": "sl-sr-bonus-t",
								onClick: _cache[1] || (_cache[1] = ($event) => __props.config.bonus_points_hide = bonusOn.value ? "hide" : "")
							}, [..._cache[19] || (_cache[19] = [(0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)])], 10, _hoisted_21),
							(0, vue.createElementVNode)("span", _hoisted_22, (0, vue.toDisplayString)((0, vue.unref)(sr).bonus), 1),
							(0, vue.createElementVNode)("p", _hoisted_23, (0, vue.toDisplayString)((0, vue.unref)(sr).bonusHelp), 1)
						])
					]), (0, vue.createElementVNode)("div", _hoisted_24, [(0, vue.createElementVNode)("div", _hoisted_25, [
						(0, vue.createVNode)(_sfc_main$18, {
							class: "sl-ev-chi",
							name: "text",
							size: 20
						}),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(sr).formLetters), 1),
						(0, vue.createElementVNode)("span", _hoisted_26, [(0, vue.createElementVNode)("span", _hoisted_27, (0, vue.toDisplayString)((0, vue.unref)(sr).formNote), 1)])
					]), (0, vue.createElementVNode)("div", _hoisted_28, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(formLetters, (letter) => {
						return (0, vue.createElementVNode)("label", {
							key: letter.key,
							class: "sl-sr-ff"
						}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(letter.label) + " ", 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": ($event) => __props.config[letter.key] = $event,
							type: "text",
							maxlength: "5",
							placeholder: letter.fallback
						}, null, 8, _hoisted_29), [[vue.vModelText, __props.config[letter.key]]])]);
					}), 64)), (0, vue.createElementVNode)("span", {
						class: "sl-sr-strip",
						role: "img",
						"aria-label": (0, vue.unref)(sr).formSample + ": " + formStrip.value.join(" ")
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(formStrip.value, (letter, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: index,
							"aria-hidden": "true"
						}, (0, vue.toDisplayString)(letter), 1);
					}), 128))], 8, _hoisted_30)])])]), pro.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_31, [
						(0, vue.createElementVNode)("div", _hoisted_32, [
							(0, vue.createVNode)(_sfc_main$18, {
								class: "sl-ev-chi",
								name: "standing",
								size: 20
							}),
							(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(sr).ranking), 1),
							(0, vue.createElementVNode)("span", _hoisted_33, (0, vue.toDisplayString)(pro.value.ranking.length), 1),
							(0, vue.createElementVNode)("span", _hoisted_34, [(0, vue.createElementVNode)("span", _hoisted_35, (0, vue.toDisplayString)((0, vue.unref)(sr).rankingNote), 1)])
						]),
						(0, vue.createVNode)((0, vue.unref)(lo), {
							modelValue: proRankingList.value,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => proRankingList.value = $event),
							animation: 150,
							handle: ".sl-sr-drag",
							"aria-label": (0, vue.unref)(sr).ranking
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(pro.value.ranking, (rule, index) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: rule.id,
									class: "sl-sr-rk is-pro"
								}, [
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-sr-drag",
										"aria-label": (0, vue.unref)(sr).moveRule(index + 1)
									}, [..._cache[20] || (_cache[20] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-menu",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_36),
									(0, vue.createElementVNode)("span", _hoisted_37, (0, vue.toDisplayString)(index + 1), 1),
									(0, vue.createElementVNode)("span", _hoisted_38, [
										(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(proName(rule.id)), 1),
										proAbbr(rule.id) && proAbbr(rule.id) !== proName(rule.id) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_39, (0, vue.toDisplayString)(proAbbr(rule.id)), 1)) : (0, vue.createCommentVNode)("", true),
										proHidden(rule.id) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_40, (0, vue.toDisplayString)((0, vue.unref)(sr).hiddenNote), 1)) : (0, vue.createCommentVNode)("", true)
									]),
									(0, vue.createElementVNode)("span", {
										class: "sl-tgc sl-sr-tgc sl-sr-ord",
										role: "radiogroup",
										"aria-label": (0, vue.unref)(sr).ruleOrder(proName(rule.id))
									}, [(0, vue.createElementVNode)("label", {
										class: "sl-tgc__plain",
										"data-label": (0, vue.unref)(sr).highest
									}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
										"onUpdate:modelValue": ($event) => rule.order = $event,
										type: "radio",
										name: "sl-sr-ord-" + rule.id,
										value: ""
									}, null, 8, _hoisted_43), [[vue.vModelRadio, rule.order]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).highest), 1)], 8, _hoisted_42), (0, vue.createElementVNode)("label", {
										class: "sl-tgc__plain",
										"data-label": (0, vue.unref)(sr).lowest
									}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
										"onUpdate:modelValue": ($event) => rule.order = $event,
										type: "radio",
										name: "sl-sr-ord-" + rule.id,
										value: "asc"
									}, null, 8, _hoisted_45), [[vue.vModelRadio, rule.order]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).lowest), 1)], 8, _hoisted_44)], 8, _hoisted_41),
									(0, vue.createElementVNode)("span", _hoisted_46, [(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-ss-ib is-del",
										"aria-label": (0, vue.unref)(sr).removeRule(proName(rule.id)),
										title: __props.s.removeShort,
										onClick: ($event) => pro.value.ranking.splice(index, 1)
									}, [..._cache[21] || (_cache[21] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-no-alt",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_47)])
								]);
							}), 128))]),
							_: 1
						}, 8, ["modelValue", "aria-label"]),
						!pro.value.ranking.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_48, (0, vue.toDisplayString)((0, vue.unref)(sr).ruleEmpty), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_49, [
							(0, vue.createElementVNode)("label", _hoisted_50, (0, vue.toDisplayString)((0, vue.unref)(sr).ruleToAdd), 1),
							(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								id: "sl-sr-rkadd",
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => newRule.value = $event)
							}, [
								(0, vue.createElementVNode)("option", _hoisted_51, (0, vue.toDisplayString)(proRulesShown.value.length || proRulesHidden.value.length ? (0, vue.unref)(sr).pickRule : (0, vue.unref)(sr).noRankable), 1),
								proRulesShown.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("optgroup", {
									key: 0,
									label: (0, vue.unref)(sr).shownGroup
								}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(proRulesShown.value, (column) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
										key: column.id,
										value: column.id
									}, (0, vue.toDisplayString)(proLabel(column)), 9, _hoisted_53);
								}), 128))], 8, _hoisted_52)) : (0, vue.createCommentVNode)("", true),
								proRulesHidden.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("optgroup", {
									key: 1,
									label: (0, vue.unref)(sr).hiddenGroup
								}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(proRulesHidden.value, (column) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
										key: column.id,
										value: column.id
									}, (0, vue.toDisplayString)(proLabel(column)), 9, _hoisted_55);
								}), 128))], 8, _hoisted_54)) : (0, vue.createCommentVNode)("", true)
							], 512), [[vue.vModelSelect, newRule.value]]),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button",
								disabled: !newRule.value,
								onClick: addProRule
							}, (0, vue.toDisplayString)((0, vue.unref)(sr).addRule), 9, _hoisted_56)
						]),
						(0, vue.createElementVNode)("p", _hoisted_57, (0, vue.toDisplayString)((0, vue.unref)(sr).rankFootPro), 1)
					])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_58, [
						(0, vue.createElementVNode)("div", _hoisted_59, [
							(0, vue.createVNode)(_sfc_main$18, {
								class: "sl-ev-chi",
								name: "standing",
								size: 20
							}),
							(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(sr).ranking), 1),
							(0, vue.createElementVNode)("span", _hoisted_60, (0, vue.toDisplayString)(__props.standing.ranking.length), 1),
							(0, vue.createElementVNode)("span", _hoisted_61, [(0, vue.createElementVNode)("span", _hoisted_62, (0, vue.toDisplayString)((0, vue.unref)(sr).rankingNote), 1)])
						]),
						(0, vue.createVNode)((0, vue.unref)(lo), {
							modelValue: rankingList.value,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => rankingList.value = $event),
							animation: 150,
							handle: ".sl-sr-drag",
							"aria-label": (0, vue.unref)(sr).ranking
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.standing.ranking, (slug, index) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: slug,
									class: "sl-sr-rk"
								}, [
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-sr-drag",
										"aria-label": (0, vue.unref)(sr).moveRule(index + 1)
									}, [..._cache[22] || (_cache[22] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-menu",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_63),
									(0, vue.createElementVNode)("span", _hoisted_64, (0, vue.toDisplayString)(index + 1), 1),
									(0, vue.createElementVNode)("span", _hoisted_65, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(columnName(slug)), 1), shortName(slug) && shortName(slug) !== columnName(slug) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_66, (0, vue.toDisplayString)(shortName(slug)), 1)) : (0, vue.createCommentVNode)("", true)]),
									(0, vue.createElementVNode)("span", _hoisted_67, [(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-ss-ib is-del",
										"aria-label": (0, vue.unref)(sr).removeRule(columnName(slug)),
										title: __props.s.removeShort,
										onClick: ($event) => removeRule(index)
									}, [..._cache[23] || (_cache[23] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-no-alt",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_68)])
								]);
							}), 128))]),
							_: 1
						}, 8, ["modelValue", "aria-label"]),
						!__props.standing.ranking.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_69, (0, vue.toDisplayString)((0, vue.unref)(sr).ruleEmpty), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_70, [
							(0, vue.createElementVNode)("label", _hoisted_71, (0, vue.toDisplayString)((0, vue.unref)(sr).ruleToAdd), 1),
							(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								id: "sl-sr-rkadd",
								"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => newRule.value = $event)
							}, [(0, vue.createElementVNode)("option", _hoisted_72, (0, vue.toDisplayString)((0, vue.unref)(sr).pickRule), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rulesAvailable.value, (slug) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: slug,
									value: slug
								}, (0, vue.toDisplayString)(columnName(slug)), 9, _hoisted_73);
							}), 128))], 512), [[vue.vModelSelect, newRule.value]]),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button",
								disabled: !newRule.value,
								onClick: addRule
							}, (0, vue.toDisplayString)((0, vue.unref)(sr).addRule), 9, _hoisted_74)
						]),
						(0, vue.createElementVNode)("p", _hoisted_75, (0, vue.toDisplayString)((0, vue.unref)(sr).rankFootFree), 1)
					]))]),
					(0, vue.createVNode)(_sfc_main$5, {
						layout: layout.value,
						"onUpdate:layout": _cache[6] || (_cache[6] = ($event) => layout.value = $event),
						columns: previewColumns.value,
						teams: previewTeams.value,
						"pick-layout": !!pro.value,
						s: __props.s
					}, null, 8, [
						"layout",
						"columns",
						"teams",
						"pick-layout",
						"s"
					]),
					pro.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createVNode)(_sfc_main$4, {
						pro: pro.value,
						options: proOptions.value,
						s: __props.s,
						onEdit: openColumn,
						onAdd: _cache[7] || (_cache[7] = ($event) => openColumn(null))
					}, null, 8, [
						"pro",
						"options",
						"s"
					]), (0, vue.createVNode)(_sfc_main$3, {
						open: dialogOpen.value,
						column: dialogColumn.value,
						columns: pro.value.columns,
						options: proOptions.value,
						config: __props.config,
						"with-draws": withDraws.value,
						s: __props.s,
						onApply: applyColumn,
						onCancel: _cache[8] || (_cache[8] = ($event) => dialogOpen.value = false)
					}, null, 8, [
						"open",
						"column",
						"columns",
						"options",
						"config",
						"with-draws",
						"s"
					])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_76, [
						(0, vue.createElementVNode)("div", _hoisted_77, [
							(0, vue.createVNode)(_sfc_main$18, {
								class: "sl-ev-chi",
								name: "groups",
								size: 20
							}),
							(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(sr).columns), 1),
							(0, vue.createElementVNode)("span", _hoisted_78, (0, vue.toDisplayString)((0, vue.unref)(sr).shownOf(shownCount.value, columnList.value.length)), 1),
							(0, vue.createElementVNode)("span", _hoisted_79, [(0, vue.createElementVNode)("span", {
								class: "sl-tgc sl-sr-tgc",
								role: "radiogroup",
								"aria-label": (0, vue.unref)(sr).table
							}, [(0, vue.createElementVNode)("label", {
								class: "sl-tgc__plain",
								"data-label": (0, vue.unref)(sr).mainTableTab
							}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => layout.value = $event),
								type: "radio",
								name: "sl-sr-layout",
								value: "main"
							}, null, 512), [[vue.vModelRadio, layout.value]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).mainTableTab), 1)], 8, _hoisted_81), (0, vue.createElementVNode)("label", {
								class: "sl-tgc__plain",
								"data-label": (0, vue.unref)(sr).miniTableTab
							}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => layout.value = $event),
								type: "radio",
								name: "sl-sr-layout",
								value: "mini"
							}, null, 512), [[vue.vModelRadio, layout.value]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).miniTableTab), 1)], 8, _hoisted_82)], 8, _hoisted_80)])
						]),
						(0, vue.createElementVNode)("p", _hoisted_83, [_cache[24] || (_cache[24] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-admin-post",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(sr).pinNote), 1)]),
						(0, vue.createElementVNode)("div", _hoisted_84, [
							_cache[25] || (_cache[25] = (0, vue.createElementVNode)("span", null, null, -1)),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(sr).colHeader), 1),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(sr).colColumn), 1),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(sr).colBuiltin), 1),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(sr).colPinShow), 1)
						]),
						(0, vue.createVNode)((0, vue.unref)(lo), {
							modelValue: columnList.value,
							"onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => columnList.value = $event),
							animation: 150,
							handle: ".sl-sr-drag",
							"aria-label": (0, vue.unref)(sr).columns
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(columnList.value, (column) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: column.slug,
									class: (0, vue.normalizeClass)(["sl-sr-fcol", { "is-off": !column.display }])
								}, [
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-sr-drag",
										"aria-label": __props.s.move(columnName(column.slug))
									}, [..._cache[26] || (_cache[26] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-menu",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_85),
									(0, vue.createElementVNode)("span", {
										class: (0, vue.normalizeClass)(["sl-sr-ab", { "is-key": !shortName(column.slug) }]),
										title: shortName(column.slug) ? (0, vue.unref)(sr).headerIs(shortName(column.slug)) : (0, vue.unref)(sr).noShort(column.slug)
									}, (0, vue.toDisplayString)(shortName(column.slug) || column.slug), 11, _hoisted_86),
									renaming.value === column.slug ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_87, [
										(0, vue.createElementVNode)("label", {
											class: "screen-reader-text",
											for: "sl-sr-fn-" + column.slug
										}, (0, vue.toDisplayString)((0, vue.unref)(sr).name), 9, _hoisted_88),
										(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
											id: "sl-sr-fn-" + column.slug,
											ref_for: true,
											ref_key: "renameInput",
											ref: renameInput,
											"onUpdate:modelValue": ($event) => names(column.slug).name = $event,
											class: "is-name",
											type: "text",
											placeholder: builtinName(column.slug),
											onKeydown: [_cache[11] || (_cache[11] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => renaming.value = "", ["prevent"]), ["enter"])), _cache[12] || (_cache[12] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => renaming.value = "", ["stop", "prevent"]), ["esc"]))]
										}, null, 40, _hoisted_89), [[vue.vModelText, names(column.slug).name]]),
										(0, vue.createElementVNode)("label", {
											class: "screen-reader-text",
											for: "sl-sr-fa-" + column.slug
										}, (0, vue.toDisplayString)((0, vue.unref)(sr).shortName), 9, _hoisted_90),
										(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
											id: "sl-sr-fa-" + column.slug,
											"onUpdate:modelValue": ($event) => names(column.slug).abbr = $event,
											class: "is-abbr",
											type: "text",
											maxlength: "20",
											placeholder: (0, vue.unref)(sr).short,
											onKeydown: [_cache[13] || (_cache[13] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => renaming.value = "", ["prevent"]), ["enter"])), _cache[14] || (_cache[14] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => renaming.value = "", ["stop", "prevent"]), ["esc"]))]
										}, null, 40, _hoisted_91), [[vue.vModelText, names(column.slug).abbr]]),
										(0, vue.createElementVNode)("button", {
											type: "button",
											class: "button button-small",
											onClick: _cache[15] || (_cache[15] = ($event) => renaming.value = "")
										}, (0, vue.toDisplayString)(__props.s.done), 1)
									])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("span", _hoisted_92, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-sr-fnmt", { "is-builtin": !savedName(column.slug) }]) }, (0, vue.toDisplayString)(columnName(column.slug)), 3), (0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-ss-ib",
										"aria-label": __props.s.rename(columnName(column.slug)),
										title: __props.s.renameShort,
										onClick: ($event) => startRename(column.slug)
									}, [..._cache[27] || (_cache[27] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-edit",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_93)]), (0, vue.createElementVNode)("span", _hoisted_94, (0, vue.toDisplayString)(savedName(column.slug) && savedName(column.slug) !== builtinName(column.slug) ? builtinName(column.slug) : ""), 1)], 64)),
									(0, vue.createElementVNode)("span", _hoisted_95, [(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-ss-ib sl-sr-pin",
										"aria-label": ("mini" === layout.value ? (0, vue.unref)(sr).pinMini : (0, vue.unref)(sr).pinMain)(columnName(column.slug)),
										"aria-pressed": column.pin ? "true" : "false",
										title: (0, vue.unref)(sr).pin,
										onClick: ($event) => column.pin = !column.pin
									}, [..._cache[28] || (_cache[28] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-admin-post",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_96), (0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-ss-ib",
										"aria-label": ("mini" === layout.value ? (0, vue.unref)(sr).showMini : (0, vue.unref)(sr).showMain)(columnName(column.slug)),
										"aria-pressed": column.display ? "true" : "false",
										title: (0, vue.unref)(sr).showHide,
										onClick: ($event) => column.display = !column.display
									}, [(0, vue.createElementVNode)("span", {
										class: (0, vue.normalizeClass)(["dashicons", column.display ? "dashicons-visibility" : "dashicons-hidden"]),
										"aria-hidden": "true"
									}, null, 2)], 8, _hoisted_97)])
								], 2);
							}), 128))]),
							_: 1
						}, 8, ["modelValue", "aria-label"]),
						(0, vue.createElementVNode)("p", _hoisted_98, (0, vue.toDisplayString)("mini" === layout.value ? (0, vue.unref)(sr).footMini : (0, vue.unref)(sr).footMain), 1)
					])),
					!(0, vue.unref)(premium) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_99, [
						_cache[29] || (_cache[29] = (0, vue.createElementVNode)("span", { class: "sl-ev-ti" }, [(0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-editor-table",
							"aria-hidden": "true"
						})], -1)),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(sr).teaser), 1),
						(0, vue.createElementVNode)("a", {
							href: (0, vue.unref)(premiumUrl),
							target: "_blank",
							rel: "noopener"
						}, (0, vue.toDisplayString)((0, vue.unref)(sr).seePremium), 9, _hoisted_100)
					])) : (0, vue.createCommentVNode)("", true)
				], 2);
			};
		}
	};
	// src/vue/admin-sport-setup/components/ProGapRow.vue
	var _hoisted_1$1 = { class: "sl-ss-itile" };
	var _hoisted_2$1 = { class: "sl-ss-gap__text" };
	var _hoisted_3$1 = { key: 0 };
	var _hoisted_4$1 = ["href"];
	var _hoisted_5$1 = { key: 1 };
	var _hoisted_6$1 = {
		key: 2,
		class: "sl-ss-gap__error",
		role: "alert"
	};
	var _hoisted_7 = ["disabled"];
	var _sfc_main$1 = {
		__name: "ProGapRow",
		props: {
			gap: {
				type: Object,
				required: true
			},
			rest: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			},
			standingUrl: {
				type: String,
				default: ""
			},
			unsaved: {
				type: Boolean,
				default: false
			}
		},
		emits: ["loaded"],
		setup(__props, { emit: __emit }) {
			/**
			* "Premium has extra setup for X" (0.15.0 6.5): the site's sport preset has a Premium part (standing columns +
			* ranking) that was never loaded - core loaded the sport first, Premium came later. Same flow as the Dashboard
			* Setup card row: POST `sport-setup/pro-part`; a site with its own Premium columns (409 `sl_pro_part_filled`) is
			* asked first, then `replace`. The core config is never touched.
			*/
			const props = __props;
			const emit = __emit;
			const busy = (0, vue.ref)(false);
			const done = (0, vue.ref)(false);
			const asking = (0, vue.ref)(false);
			const error = (0, vue.ref)("");
			async function load(replace) {
				if (props.unsaved) {
					error.value = props.s.gapUnsaved;
					return;
				}
				busy.value = true;
				error.value = "";
				try {
					await props.rest.post("sports-leagues/v1/sport-setup/pro-part", { replace });
					done.value = true;
					emit("loaded");
				} catch (failure) {
					if (409 === failure?.response?.status && !replace) asking.value = true;
					else error.value = props.s.gapError;
				} finally {
					busy.value = false;
				}
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)(["postbox sl-ss-gap", { "is-done": done.value }]) }, [
					(0, vue.createElementVNode)("span", _hoisted_1$1, [(0, vue.createVNode)(_sfc_main$18, { name: "gem" })]),
					(0, vue.createElementVNode)("div", _hoisted_2$1, [
						(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(done.value ? __props.s.gapTitleDone(__props.gap.label) : __props.s.gapTitle(__props.gap.label)), 1),
						done.value && __props.standingUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_3$1, [(0, vue.createElementVNode)("a", { href: __props.standingUrl }, (0, vue.toDisplayString)(__props.s.gapOpenStanding), 9, _hoisted_4$1)])) : !done.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_5$1, (0, vue.toDisplayString)(__props.gap.desc || __props.s.gapDesc), 1)) : (0, vue.createCommentVNode)("", true),
						error.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_6$1, (0, vue.toDisplayString)(error.value), 1)) : (0, vue.createCommentVNode)("", true)
					]),
					!done.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						type: "button",
						class: "button",
						disabled: busy.value,
						onClick: _cache[0] || (_cache[0] = ($event) => load(false))
					}, (0, vue.toDisplayString)(__props.s.gapLoad), 9, _hoisted_7)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createVNode)(_sfc_main$17, {
						open: asking.value,
						title: __props.s.gapAskTitle,
						text: __props.s.gapAskText,
						"confirm-label": __props.s.gapReplace,
						"cancel-label": __props.s.cancel,
						onConfirm: _cache[1] || (_cache[1] = ($event) => {
							asking.value = false;
							load(true);
						}),
						onCancel: _cache[2] || (_cache[2] = ($event) => asking.value = false)
					}, null, 8, [
						"open",
						"title",
						"text",
						"confirm-label",
						"cancel-label"
					])
				], 2);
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
	// src/vue/admin-sport-setup/statsTabStrings.js
	/**
	* Sport Setup > Stats tab strings (boards 5f / 5g, 0.15.0 Phase 5.4b) in SL's core text domain.
	*
	* Same path as sportSetupStrings.js: `wp.i18n` member calls with literal strings and domain, so
	* `make-pot` finds them in the unminified `admin/js/app/sport-setup.js`.
	*/
	/**
	* @returns {object} The tab's strings. Strings with variables are functions.
	*/
	function getStatsTabStrings() {
		const i18n = window.wp.i18n;
		return {
			playerStats: i18n.__("Player stats", "sports-leagues"),
			playerStatsDesc: i18n.__("Each stat group is one table on game and player pages, for the positions you put in it. Game stats are entered for every game; season stats are counted from them.", "sports-leagues"),
			foot: i18n.__("A stat can sit in several groups, and its order is the same everywhere: drag rows to change it, drag a tab to move a group. A stat keeps its ID (shortcodes use it) and its type for good. One with game data can be hidden, not deleted.", "sports-leagues"),
			missLead: i18n.__("Not in a group:", "sports-leagues"),
			missText: i18n.__("players at these positions get no stats.", "sports-leagues"),
			/** translators: 1: position name, 2: stat group name. */
			addPosTo: (position, group) => i18n.sprintf(i18n.__("Add %1$s to %2$s", "sports-leagues"), position, group),
			groupTabs: i18n.__("Stat groups", "sports-leagues"),
			noName: i18n.__("No name", "sports-leagues"),
			/** translators: %s: stat group name. */
			renameGroup: (group) => i18n.sprintf(i18n.__("Rename %s", "sports-leagues"), group),
			groupName: i18n.__("Group name", "sports-leagues"),
			addGroup: i18n.__("Add Group", "sports-leagues"),
			/** translators: %d: number of game stats. */
			gameStatsN: (n) => i18n.sprintf(i18n._n("%d game stat", "%d game stats", n, "sports-leagues"), n),
			/** translators: %d: number of season stats. */
			seasonStatsN: (n) => i18n.sprintf(i18n._n("%d season stat", "%d season stats", n, "sports-leagues"), n),
			noGroups: i18n.__("No stat groups yet", "sports-leagues"),
			noGroupsText: i18n.__("A group is one stats table on game and player pages. Add one, then choose its positions and stats.", "sports-leagues"),
			positions: i18n.__("Positions", "sports-leagues"),
			noPosition: i18n.__("No position", "sports-leagues"),
			/** translators: %s: comma-separated stat group names. */
			alsoIn: (groups) => i18n.sprintf(i18n.__("also in %s", "sports-leagues"), groups),
			/** translators: 1: position name, 2: comma-separated stat group names. */
			alsoInTitle: (position, groups) => i18n.sprintf(i18n.__("%1$s is also in %2$s", "sports-leagues"), position, groups),
			/** translators: 1: position name, 2: stat group name. */
			removePos: (position, group) => i18n.sprintf(i18n.__("Remove %1$s from %2$s", "sports-leagues"), position, group),
			addPosition: i18n.__("Add Position", "sports-leagues"),
			allPositions: i18n.__("All positions", "sports-leagues"),
			allPositionsIn: i18n.__("Every position is in this group.", "sports-leagues"),
			rosterGroups: i18n.__("Roster groups", "sports-leagues"),
			noRosterGroup: i18n.__("No roster group", "sports-leagues"),
			rosterGroupsNote: i18n.__("An older setup: players in these roster groups get this table.", "sports-leagues"),
			deleteGroup: i18n.__("Delete Group", "sports-leagues"),
			/** translators: %s: stat group name. */
			deleteGroupTitle: (group) => i18n.sprintf(i18n.__("Delete the %s group?", "sports-leagues"), group),
			deleteGroupText: i18n.__("Its table leaves game and player pages when you save. The stats stay: one that was only in this group is in no group then, and you can add it to another one with Add Existing Stats.", "sports-leagues"),
			delete: i18n.__("Delete", "sports-leagues"),
			preview: i18n.__("Preview", "sports-leagues"),
			/** translators: %s: stat group name. */
			previewNote: (group) => i18n.sprintf(i18n.__("live: the %s table on a game page and the season line on a player page (sample players)", "sports-leagues"), group),
			gamePreview: i18n.__("Game table preview", "sports-leagues"),
			seasonPreview: i18n.__("Season line preview", "sports-leagues"),
			season: i18n.__("Season", "sports-leagues"),
			player: i18n.__("Player", "sports-leagues"),
			previewEmpty: i18n.__("No stats show in this group yet: tick them below, or add them from other groups.", "sports-leagues"),
			lists: {
				columns_game: {
					title: i18n.__("Game stats", "sports-leagues"),
					desc: i18n.__("entered for each game", "sports-leagues"),
					search: i18n.__("Search game stats", "sports-leagues"),
					emptyTitle: i18n.__("No game stats in this group yet", "sports-leagues"),
					emptyText: i18n.__("Game stats are entered for each player in every game, like points or minutes played. Calculated ones are worked out from them, like field goal % = made ÷ attempted.", "sports-leagues"),
					help: i18n.__("Entered for each player in every game: in the game editor, by live updates or by an import. A calculated or composed game stat is worked out from them, so nobody enters it.", "sports-leagues")
				},
				columns_season: {
					title: i18n.__("Season stats", "sports-leagues"),
					desc: i18n.__("counted from the games", "sports-leagues"),
					search: i18n.__("Search season stats", "sports-leagues"),
					emptyTitle: i18n.__("No season stats in this group yet", "sports-leagues"),
					emptyText: i18n.__("Season stats are counted from game stats, never entered: for example points per game is the average of points, and games played is counted for you.", "sports-leagues"),
					help: i18n.__("Never entered: counted from a player's game stats for the season on player pages and in stats tables. Each one is the sum, average, lowest or highest of one game stat, the games played, or a calculation from other season stats.", "sports-leagues")
				}
			},
			/** translators: %s: list name, e.g. Game stats. */
			about: (list) => i18n.sprintf(i18n.__("About %s", "sports-leagues"), list),
			/** translators: %d: number of game stats. */
			withData: (n) => i18n.sprintf(i18n._n("%d with game data", "%d with game data", n, "sports-leagues"), n),
			withDataTitle: i18n.__("These can be hidden, not deleted: games have data for them.", "sports-leagues"),
			hasGameData: i18n.__("Has game data", "sports-leagues"),
			idTitle: i18n.__("Shortcodes use this ID", "sports-leagues"),
			notInGroup: i18n.__("not in this group", "sports-leagues"),
			noShortName: i18n.__("No short name: game and player pages show the full name as this column's header", "sports-leagues"),
			/** translators: 1: stat name, 2: stat group name. */
			tickRemove: (stat, group) => i18n.sprintf(i18n.__("Remove %1$s from %2$s", "sports-leagues"), stat, group),
			/** translators: 1: stat name, 2: stat group name. */
			tickAdd: (stat, group) => i18n.sprintf(i18n.__("Add %1$s to %2$s", "sports-leagues"), stat, group),
			/** translators: %s: stat name. */
			hide: (stat) => i18n.sprintf(i18n.__("Hide %s", "sports-leagues"), stat),
			/** translators: %s: stat name. */
			show: (stat) => i18n.sprintf(i18n.__("Show %s", "sports-leagues"), stat),
			hideShort: i18n.__("Hide", "sports-leagues"),
			showShort: i18n.__("Show", "sports-leagues"),
			/** translators: %d: number of hidden stats. */
			hiddenFold: (n) => i18n.sprintf(i18n.__("Hidden in every group (%d)", "sports-leagues"), n),
			/** translators: %s: comma-separated short names of stats. */
			usedBy: (stats) => i18n.sprintf(i18n.__("used by %s", "sports-leagues"), stats),
			types: {
				simple: i18n.__("Number", "sports-leagues"),
				time: i18n.__("Time", "sports-leagues"),
				calculated: i18n.__("Calculated", "sports-leagues"),
				composed: i18n.__("Composed", "sports-leagues"),
				played: i18n.__("Played", "sports-leagues"),
				fromGame: i18n.__("From game", "sports-leagues")
			},
			typeTitles: {
				simple: i18n.__("Entered for each game", "sports-leagues"),
				time: i18n.__("Entered as minutes and seconds", "sports-leagues"),
				calculated: i18n.__("Calculated from two stats", "sports-leagues"),
				composed: i18n.__("Two or three stats in one cell", "sports-leagues"),
				played: i18n.__("Counted from the games a player played", "sports-leagues"),
				fromGame: i18n.__("Sum, average, lowest or highest of one game stat", "sports-leagues")
			},
			playedNote: i18n.__("counted from the games a player played", "sports-leagues"),
			results: {
				sum: i18n.__("sum of", "sports-leagues"),
				average: i18n.__("average of", "sports-leagues"),
				min: i18n.__("lowest", "sports-leagues"),
				max: i18n.__("highest", "sports-leagues")
			},
			/** translators: %s: game stat name. */
			sourceTitle: (stat) => i18n.sprintf(i18n.__("From the game stat %s: click to show it on the left", "sports-leagues"), stat),
			/** translators: %s: stat name. */
			edit: (stat) => i18n.sprintf(i18n.__("Edit %s", "sports-leagues"), stat),
			editShort: i18n.__("Edit", "sports-leagues"),
			/** translators: %s: stat name. */
			deleteStat: (stat) => i18n.sprintf(i18n.__("Delete %s", "sports-leagues"), stat),
			/** translators: %s: stat short name and name, e.g. "Avg (Yards per attempt)". */
			deleteTitle: (stat) => i18n.sprintf(i18n.__("Delete %s?", "sports-leagues"), stat),
			deleteEntered: i18n.__("No game has data for it.", "sports-leagues"),
			deleteDerived: i18n.__("It holds no data of its own.", "sports-leagues"),
			deleteNew: i18n.__("It isn't saved yet.", "sports-leagues"),
			/** translators: %s: stat name. */
			cantDelete: (stat) => i18n.sprintf(i18n.__("%s can't be deleted", "sports-leagues"), stat),
			hasData: i18n.__("Games have data for it.", "sports-leagues"),
			hasDataUsed: i18n.__("Games have data for it, and other stats use it:", "sports-leagues"),
			usedByOthers: i18n.__("Other stats use it:", "sports-leagues"),
			hideInstead: i18n.__("Hide it instead: the data stays and it leaves the tables.", "sports-leagues"),
			changeFirst: i18n.__("Change or delete those first, or hide this one.", "sports-leagues"),
			/** translators: %s: stat short name and name. */
			aGameStat: (stat) => i18n.sprintf(i18n.__("%s, a game stat", "sports-leagues"), stat),
			/** translators: %s: stat short name and name. */
			aSeasonStat: (stat) => i18n.sprintf(i18n.__("%s, a season stat", "sports-leagues"), stat),
			close: i18n.__("Close", "sports-leagues"),
			hideStat: i18n.__("Hide Stat", "sports-leagues"),
			newStat: i18n.__("New", "sports-leagues"),
			newTitle: i18n.__("Gets its ID when you save", "sports-leagues"),
			addStat: i18n.__("Add Stat", "sports-leagues"),
			addGameStat: i18n.__("Add a game stat", "sports-leagues"),
			addSeasonStat: i18n.__("Add a season stat", "sports-leagues"),
			/** translators: %s: stat name. */
			editStat: (stat) => i18n.sprintf(i18n.__("Edit %s", "sports-leagues"), stat),
			apply: i18n.__("Apply", "sports-leagues"),
			typeLegend: i18n.__("Type", "sports-leagues"),
			typeLocked: i18n.__("The type can't change after a stat is added.", "sports-leagues"),
			addGameHint: i18n.__("The type can't change after the stat is added. Before / after the value and decimals are in Edit.", "sports-leagues"),
			/** translators: %s: stat group name. */
			addSeasonHint: (group) => i18n.sprintf(i18n.__("Name and short name come from the game stat; change them if you like. Groups: %s (the open group), changed in Edit.", "sports-leagues"), group),
			editHint: i18n.__("Changes apply to this screen. Nothing is stored until you save.", "sports-leagues"),
			addTypes: {
				columns_game: {
					simple: {
						desc: i18n.__("Entered for each game.", "sports-leagues"),
						example: i18n.__("Points, rebounds", "sports-leagues")
					},
					time: {
						desc: i18n.__("Entered as minutes and seconds.", "sports-leagues"),
						example: i18n.__("Minutes played", "sports-leagues")
					},
					calculated: {
						desc: i18n.__("Two stats: a sum, difference or ratio.", "sports-leagues"),
						example: i18n.__("FG% = FGM ÷ FGA", "sports-leagues")
					},
					composed: {
						desc: i18n.__("Two or three stats in one cell.", "sports-leagues"),
						example: i18n.__("FG = 7/12", "sports-leagues")
					}
				},
				columns_season: {
					fromGame: {
						desc: i18n.__("Sum, average, lowest or highest of one game stat.", "sports-leagues"),
						example: i18n.__("Pts = sum of Pts", "sports-leagues")
					},
					played: {
						desc: i18n.__("Counted from the games a player played.", "sports-leagues"),
						example: i18n.__("GP", "sports-leagues")
					},
					calculated: {
						desc: i18n.__("Two season stats: a sum, difference or ratio.", "sports-leagues"),
						example: i18n.__("FG% = FGM ÷ FGA", "sports-leagues")
					},
					composed: {
						desc: i18n.__("Two or three season stats in one cell.", "sports-leagues"),
						example: i18n.__("FG = 71/150", "sports-leagues")
					}
				}
			},
			gameStat: i18n.__("Game stat", "sports-leagues"),
			countedAs: i18n.__("Counted as", "sports-leagues"),
			resultLabels: {
				sum: i18n.__("Sum", "sports-leagues"),
				average: i18n.__("Average", "sports-leagues"),
				min: i18n.__("Lowest", "sports-leagues"),
				max: i18n.__("Highest", "sports-leagues")
			},
			firstStat: i18n.__("First stat", "sports-leagues"),
			secondStat: i18n.__("Second stat", "sports-leagues"),
			calculation: i18n.__("Calculation", "sports-leagues"),
			calcLabels: {
				sum: i18n.__("Sum", "sports-leagues"),
				difference: i18n.__("Difference", "sports-leagues"),
				ratio: i18n.__("Ratio", "sports-leagues"),
				ratio_pr: i18n.__("Ratio (%)", "sports-leagues")
			},
			composedLabels: [
				i18n.__("First stat", "sports-leagues"),
				i18n.__("Second stat", "sports-leagues"),
				i18n.__("Third stat", "sports-leagues")
			],
			separator: i18n.__("Between the values", "sports-leagues"),
			choose: i18n.__("Choose…", "sports-leagues"),
			none: i18n.__("None", "sports-leagues"),
			name: i18n.__("Name", "sports-leagues"),
			shortName: i18n.__("Short name", "sports-leagues"),
			prefix: i18n.__("Before the value", "sports-leagues"),
			postfix: i18n.__("After the value", "sports-leagues"),
			decimals: i18n.__("Decimals", "sports-leagues"),
			groupsLegend: i18n.__("Stat groups", "sports-leagues"),
			addExisting: i18n.__("Add Existing Stats", "sports-leagues"),
			/** translators: %s: stat group name. */
			pickTitle: (group) => i18n.sprintf(i18n.__("Tick stats to add them to %s", "sports-leagues"), group),
			/** translators: %d: number of stats. */
			addNStats: (n) => i18n.sprintf(i18n._n("Add %d Stat", "Add %d Stats", n, "sports-leagues"), n),
			pickNone: i18n.__("Every stat is in this group already.", "sports-leagues"),
			inNoGroup: i18n.__("In no group", "sports-leagues"),
			noMatch: i18n.__("No stat matches.", "sports-leagues"),
			teaser: i18n.__("Premium shows these stats in more places: a stats panel on player pages and sortable player stats tables.", "sports-leagues"),
			seePremium: i18n.__("See Premium", "sports-leagues"),
			teamStats: i18n.__("Team stats", "sports-leagues"),
			teamStatsDesc: i18n.__("Entered for each team in a game and shown side by side on the game page.", "sports-leagues"),
			/** translators: %d: number of team stats in the preview. */
			barNote: (n) => i18n.sprintf(i18n._n("the first one on a game page", "the first %d on a game page", n, "sports-leagues"), n),
			homeTeam: i18n.__("Home team", "sports-leagues"),
			awayTeam: i18n.__("Away team", "sports-leagues"),
			sampleValues: i18n.__("sample values", "sports-leagues"),
			barEmpty: i18n.__("Add team stats to see them here.", "sports-leagues")
		};
	}
	// src/vue/admin-sport-setup/eventsTabStrings.js
	/**
	* Sport Setup > Game Events tab strings (boards 5h / 5i / 5j, 0.15.0 Phase 5.4c) in SL's core text domain.
	*
	* Same path as sportSetupStrings.js: `wp.i18n` member calls with literal strings and domain, so
	* `make-pot` finds them in the unminified `admin/js/app/sport-setup.js`.
	*/
	/**
	* @returns {object} The tab's strings. Strings with variables are functions.
	*/
	function getEventsTabStrings() {
		const i18n = window.wp.i18n;
		return {
			title: i18n.__("Game events", "sports-leagues"),
			desc: i18n.__("What happens in a game: points, periods, substitutions. Each event type has an icon and its own places on the game page. Click an event name to find it in the preview.", "sports-leagues"),
			eventTypes: i18n.__("Event types", "sports-leagues"),
			/** translators: %d: number of event types that saved games use. */
			usedNote: (n) => i18n.sprintf(i18n._n("%d is in saved games", "%d are in saved games", n, "sports-leagues"), n),
			colIcon: i18n.__("Icon", "sports-leagues"),
			colEvent: i18n.__("Event", "sports-leagues"),
			gameHeader: i18n.__("Game header", "sports-leagues"),
			playerList: i18n.__("Player list", "sports-leagues"),
			commentary: i18n.__("Commentary", "sports-leagues"),
			timeline: i18n.__("Timeline", "sports-leagues"),
			slug: i18n.__("Slug", "sports-leagues"),
			/** translators: 1: number of game events, 2: number of games. */
			usage: (events, games) => i18n.sprintf(i18n._n("%1$s in %2$s game", "%1$s in %2$s games", games, "sports-leagues"), events, games),
			notUsed: i18n.__("Not in any game yet", "sports-leagues"),
			nonePlayer: i18n.__("none with a player", "sports-leagues"),
			/** translators: %s: number of game events without a player. */
			noPlayerN: (n) => i18n.sprintf(i18n.__("%s without a player", "sports-leagues"), n),
			noPlayerTitle: i18n.__("The game header and player lists only show events that have a player.", "sports-leagues"),
			findInPreview: i18n.__("Find it in the preview", "sports-leagues"),
			name: i18n.__("Name", "sports-leagues"),
			time: i18n.__("Time", "sports-leagues"),
			showTime: i18n.__("Show the time", "sports-leagues"),
			needsIcon: i18n.__("Needs an icon", "sports-leagues"),
			noPlayer: i18n.__("No player", "sports-leagues"),
			noPlayerWarn: i18n.__("Events without a player aren't shown here on the game page.", "sports-leagues"),
			/** translators: %s: event name. */
			showInHeader: (name) => i18n.sprintf(i18n.__("Show %s in the game header", "sports-leagues"), name),
			/** translators: %s: event name. */
			showInPlayers: (name) => i18n.sprintf(i18n.__("Show %s in player lists", "sports-leagues"), name),
			/** translators: %s: event name. */
			showInCommentary: (name) => i18n.sprintf(i18n.__("Show %s in Commentary", "sports-leagues"), name),
			/** translators: %s: event name. */
			showInTimeline: (name) => i18n.sprintf(i18n.__("Show %s in the Game Timeline", "sports-leagues"), name),
			/** translators: %s: event name. */
			timeInHeader: (name) => i18n.sprintf(i18n.__("Show the time of %s in the game header", "sports-leagues"), name),
			/** translators: %s: event name. */
			timeInPlayers: (name) => i18n.sprintf(i18n.__("Show the time of %s in player lists", "sports-leagues"), name),
			clear: i18n.__("Clear", "sports-leagues"),
			/** translators: %s: event name. */
			deleteEvent: (name) => i18n.sprintf(i18n.__("Delete %s", "sports-leagues"), name),
			delete: i18n.__("Delete", "sports-leagues"),
			/** translators: %s: event name. */
			deleteConfirm: (name) => i18n.sprintf(i18n.__("Delete %s? No saved game uses it.", "sports-leagues"), name),
			inGames: i18n.__("In games", "sports-leagues"),
			/** translators: %s: event name. */
			cantDelete: (name) => i18n.sprintf(i18n.__("%s can't be deleted.", "sports-leagues"), name),
			/** translators: 1: number of game events, 2: number of games. */
			cantDeleteWhy: (events, games) => i18n.sprintf(i18n._n("%1$s events in %2$s saved game use it, and game pages would stop showing them. To take it off the site, switch off the places it shows.", "%1$s events in %2$s saved games use it, and game pages would stop showing them. To take it off the site, switch off the places it shows.", games, "sports-leagues"), events, games),
			kind: i18n.__("Kind of event", "sports-leagues"),
			/** translators: 1: event name, 2: kind, e.g. "Normal" or "Substitution". */
			kindOf: (name, kind) => i18n.sprintf(i18n.__("Kind of %1$s: %2$s", "sports-leagues"), name, kind),
			kindNormal: i18n.__("Normal", "sports-leagues"),
			kindNormalDesc: i18n.__("One player (or none)", "sports-leagues"),
			kindSub: i18n.__("Substitution", "sports-leagues"),
			kindSubDesc: i18n.__("Player on + player off", "sports-leagues"),
			kindSubBadge: i18n.__("Substitution: player on + player off", "sports-leagues"),
			kindNote: i18n.__("The Live Desk and the game editor ask for both players. The formation puts the player coming on in the spot of the player going off.", "sports-leagues"),
			kindNoteFree: i18n.__("The game editor asks for both players, and the line-ups show who came on for whom.", "sports-leagues"),
			newEvent: i18n.__("New event", "sports-leagues"),
			newEventPlaceholder: i18n.__("New event, e.g. Foul", "sports-leagues"),
			addEvent: i18n.__("Add Event", "sports-leagues"),
			addHint: i18n.__("Gets the slug it is named with: Foul → foul", "sports-leagues"),
			/** translators: %s: event slug. */
			addSlug: (slug) => i18n.sprintf(i18n.__("Slug %s · press Enter to add", "sports-leagues"), slug),
			/** translators: %s: name of the event type that already has the name. */
			nameTaken: (name) => i18n.sprintf(i18n.__("%s already has this name. Use another one.", "sports-leagues"), name),
			pickIconNew: i18n.__("Pick an icon for the new event", "sports-leagues"),
			foot: i18n.__("A slug never changes after the event is added: saved games use it. It shows here only when the name differs.", "sports-leagues"),
			empty: i18n.__("No event types yet.", "sports-leagues"),
			emptyText: i18n.__("An event is something that happens in a game and gets a time and a player: a point, a goal, a foul, a substitution, the end of a period. Add the first one below.", "sports-leagues"),
			/** translators: %s: event name. */
			changeIcon: (name) => i18n.sprintf(i18n.__("Change the icon of %s", "sports-leagues"), name),
			/** translators: %s: event name. */
			pickIcon: (name) => i18n.sprintf(i18n.__("Pick an icon for %s", "sports-leagues"), name),
			general: i18n.__("General", "sports-leagues"),
			/** translators: 1: comma-separated sport names, 2: number of icons. */
			otherSports: (names, n) => i18n.sprintf(i18n.__("Other sports: %1$s (%2$d)", "sports-leagues"), names, n),
			colour: i18n.__("Colour", "sports-leagues"),
			/** translators: %s: event name. */
			iconColorOf: (name) => i18n.sprintf(i18n.__("Icon colour of %s", "sports-leagues"), name),
			defaultColor: i18n.__("Default", "sports-leagues"),
			textColor: i18n.__("text colour", "sports-leagues"),
			iconColorNote: i18n.__("Empty = this icon's own colour. An uploaded icon keeps its own colours.", "sports-leagues"),
			ownColorNote: i18n.__("Empty = the text colour around the icon. An uploaded icon keeps its own colours.", "sports-leagues"),
			iconColorSetNote: i18n.__("Clear goes back to the icon's own colour.", "sports-leagues"),
			ownSvg: i18n.__("Your own SVG", "sports-leagues"),
			/** translators: %s: event name. */
			ownSvgOf: (name) => i18n.sprintf(i18n.__("SVG code for the icon of %s", "sports-leagues"), name),
			ownSvgNote: i18n.__("Paste the code of a single-colour SVG icon. Only its shapes are kept (path, circle, rect, line, polyline, polygon, ellipse, g), drawn in the icon colour.", "sports-leagues"),
			ownSvgInUse: i18n.__("This event uses this SVG. Its shapes are drawn in the icon colour.", "sports-leagues"),
			useOwnSvg: i18n.__("Use this SVG", "sports-leagues"),
			ownSvgErrors: {
				big: i18n.__("The code is over 32 KB. Icons are usually under 5 KB.", "sports-leagues"),
				entity: i18n.__("The code declares XML entities, which aren't allowed.", "sports-leagues"),
				invalid: i18n.__("This isn't SVG code. Paste the whole <svg>…</svg> element.", "sports-leagues"),
				noShapes: i18n.__("No shape left to draw. Only path, circle, rect, line, polyline, polygon, ellipse and g are kept.", "sports-leagues")
			},
			uploadIcon: i18n.__("Upload Custom Icon", "sports-leagues"),
			removeIcon: i18n.__("Remove Icon", "sports-leagues"),
			uploadedIcon: i18n.__("Uploaded icon", "sports-leagues"),
			selectIcon: i18n.__("Select Icon Image", "sports-leagues"),
			preview: i18n.__("Preview", "sports-leagues"),
			previewNote: i18n.__("sample game, follows your switches", "sports-leagues"),
			headerNote: i18n.__("under the score, only events with a player", "sports-leagues"),
			noHeader: i18n.__("No event shows under the score: switch on Game header for one that has an icon.", "sports-leagues"),
			ghostLegend: i18n.__("Dashed: events without a player aren't shown here on the game page.", "sports-leagues"),
			playersNote: i18n.__("lineups on the game page", "sports-leagues"),
			commentaryNote: i18n.__("latest first", "sports-leagues"),
			noCommentary: i18n.__("No event is switched on for Commentary.", "sports-leagues"),
			home: i18n.__("Home", "sports-leagues"),
			away: i18n.__("Away", "sports-leagues"),
			teaser: i18n.__("Premium adds a live Commentary feed to the game page: every event in order, with its own colour.", "sports-leagues"),
			seePremium: i18n.__("See Premium", "sports-leagues")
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
	// src/vue/admin-sport-setup/AppSportSetup.vue
	var _hoisted_1 = { class: "sl-ss" };
	var _hoisted_2 = { class: "sl-ss-tabsave" };
	var _hoisted_3 = ["disabled"];
	var _hoisted_4 = { class: "screen-reader-text" };
	var _hoisted_5 = {
		key: 0,
		class: "description"
	};
	var _hoisted_6 = {
		key: 1,
		class: "description"
	};
	var _sfc_main = {
		__name: "AppSportSetup",
		setup(__props) {
			/**
			* Sport Setup screen (board 5, 0.15.0 Phase 5.4): one bundle per tab page - the Sport tab (5.4a), the
			* Stats tab (5.4b, `payload.tab = 'stats'`), the Game Events tab (5.4c, `payload.tab = 'events'`) and the
			* Standing Rules tab (5.4d, `payload.tab = 'standing'`).
			*
			* Saves go to `sports-leagues/v1/sport-setup/save` (merges only this tab's keys; the Stats tab also posts
			* the player stat options as `stats`, the Game Events tab the event list as `events`, the Standing Rules tab
			* the ranking + column lists as `standing`); a preset goes to `.../sport-setup/preset` and saves straight away.
			*/
			const payload = window._slSportSetup || {};
			const tab = [
				"stats",
				"events",
				"standing"
			].includes(payload.tab) ? payload.tab : "sport";
			const hasTabRow = !!document.querySelector(".sl-page-tabs");
			const s = {
				...getSportSetupStrings(),
				st: "stats" === tab ? getStatsTabStrings() : {},
				ev: "events" === tab ? getEventsTabStrings() : {},
				sr: "standing" === tab ? getStandingTabStrings() : {}
			};
			const sports = payload.sports || [];
			const presets = payload.presets || {};
			const formatInForce = (0, vue.ref)(payload.format || {});
			const eventTypes = payload.eventTypes || [];
			const presetLists = payload.presetLists || {};
			const siteLists = (0, vue.reactive)({
				stats: !!payload.siteLists?.stats,
				events: !!payload.siteLists?.events
			});
			const alsoLists = (0, vue.ref)(true);
			const gap = (0, vue.ref)(payload.presetGap?.sport ? payload.presetGap : null);
			function onGapLoaded() {
				if ("standing" === tab) window.location.reload();
			}
			const AppAxios = createRestClient({
				root: payload.rest_root,
				nonce: payload.rest_nonce
			});
			const pickStats = (source) => ({
				stat_groups: source?.stat_groups || [],
				columns_game: source?.columns_game || [],
				columns_season: source?.columns_season || []
			});
			const withColumnNames = (source) => {
				if ("standing" === tab) BUILTIN_COLUMNS.forEach((slug) => {
					const names = source["standing_str__" + slug];
					source["standing_str__" + slug] = {
						name: String(names?.name ?? ""),
						abbr: String(names?.abbr ?? "")
					};
				});
				return source;
			};
			const pickStanding = (source) => {
				const picked = {
					ranking: source?.ranking || [],
					col_order: source?.col_order || [],
					col_order_mini: source?.col_order_mini || []
				};
				if (source?.pro) picked.pro = {
					ranking: (source.pro.ranking || []).map((rule) => ({
						id: String(rule.id),
						text: rule.text || "",
						order: "asc" === rule.order ? "asc" : ""
					})),
					columns: (source.pro.columns || []).map(normalizeColumn)
				};
				return picked;
			};
			const config = (0, vue.reactive)(withColumnNames(clone(payload.config || {})));
			const stats = (0, vue.reactive)(clone(pickStats(payload.stats)));
			const events = (0, vue.reactive)(clone(payload.events || []));
			const standing = (0, vue.reactive)(clone(pickStanding(payload.standing)));
			const usage = (0, vue.ref)(payload.usage || {});
			const snapshot = () => {
				if ("events" === tab) return JSON.stringify(events);
				if ("standing" === tab) return JSON.stringify({
					config,
					standing
				});
				return JSON.stringify("stats" === tab ? {
					config,
					stats
				} : config);
			};
			const savedJson = (0, vue.ref)(snapshot());
			const saving = (0, vue.ref)(false);
			const notice = (0, vue.reactive)({
				text: "",
				type: "success"
			});
			const dirty = (0, vue.computed)(() => snapshot() !== savedJson.value);
			const dirtyBeyondSport = (0, vue.computed)(() => {
				const saved = JSON.parse(savedJson.value);
				return JSON.stringify({
					...config,
					sport: saved.sport
				}) !== savedJson.value;
			});
			const sportTitle = (slug) => sports.find((sport) => sport.slug === slug)?.title || "";
			const statsMeta = {
				positions: payload.positions || [],
				rosterGroups: payload.roster_groups || [],
				withData: (payload.with_data || []).map(String),
				presets,
				sportTitle: sportTitle(config.sport),
				premium: !!payload.premium,
				premiumUrl: payload.premium_url || ""
			};
			const eventsMeta = {
				icons: payload.icons || [],
				sport: payload.config?.sport || "",
				sports,
				premium: !!payload.premium,
				premiumUrl: payload.premium_url || ""
			};
			const standingMeta = {
				columns: payload.columns || {},
				structure: payload.structure || {},
				proOptions: {
					core: payload.standing?.pro?.options?.core || {},
					stats: (payload.standing?.pro?.options?.stats || []).map((stat) => ({
						...stat,
						key: String(stat.key)
					}))
				},
				premium: !!payload.premium,
				premiumUrl: payload.premium_url || ""
			};
			function applyServerConfig(serverConfig, serverStats, serverEvents, serverUsage, serverStanding) {
				Object.assign(config, withColumnNames(clone(serverConfig)));
				if (serverStanding) Object.assign(standing, clone(pickStanding(serverStanding)));
				if (serverStats) Object.assign(stats, clone(pickStats(serverStats)));
				if (serverEvents) {
					events.splice(0, events.length, ...clone(serverEvents));
					usage.value = serverUsage || {};
				}
				savedJson.value = snapshot();
			}
			function saveBody() {
				if ("events" === tab) return {
					tab,
					config: {},
					events: rowsToSave(events)
				};
				if ("standing" === tab) return {
					tab,
					config,
					standing
				};
				if ("stats" !== tab) return {
					tab,
					config
				};
				return {
					tab,
					config: { game_team_stats: config.game_team_stats || [] },
					stats
				};
			}
			function showError(error, fallback) {
				notice.type = "error";
				notice.text = error?.response?.data?.message || (error?.timedOut ? error.message : fallback);
			}
			async function save() {
				if (saving.value || !dirty.value) return;
				saving.value = true;
				notice.text = "";
				try {
					const response = await AppAxios.post("sports-leagues/v1/sport-setup/save", saveBody());
					applyServerConfig(response.data.config, response.data.stats, response.data.events, response.data.usage, response.data.standing);
					if (response.data.gap) gap.value = response.data.gap.sport ? response.data.gap : null;
					if (response.data.format) formatInForce.value = response.data.format;
					notice.type = "success";
					notice.text = s.saved;
					if (response.data.recalc?.total) {
						Object.assign(recalc, {
							lastId: 0,
							done: 0,
							total: response.data.recalc.total
						});
						saving.value = false;
						await runRecalc();
					}
				} catch (error) {
					showError(error, s.saveError);
				} finally {
					saving.value = false;
				}
			}
			const recalc = (0, vue.reactive)({
				running: false,
				failed: false,
				lastId: 0,
				done: 0,
				total: 0
			});
			async function runRecalc() {
				Object.assign(recalc, {
					running: true,
					failed: false
				});
				notice.type = "success";
				try {
					for (;;) {
						notice.text = s.sr.recalcRunning(recalc.done, recalc.total);
						const response = await AppAxios.post("sports-leagues/v1/sport-setup/standing-recalc", { after: recalc.lastId });
						const moved = response.data.last_id > recalc.lastId;
						Object.assign(recalc, {
							lastId: response.data.last_id,
							done: response.data.done,
							total: response.data.total
						});
						if (response.data.finished || !moved) break;
					}
					notice.text = s.sr.recalcDone(recalc.total);
				} catch (error) {
					recalc.failed = true;
					notice.type = "error";
					notice.text = s.sr.recalcFailed(recalc.done, recalc.total);
				} finally {
					recalc.running = false;
				}
			}
			async function loadPreset(slug, lists) {
				saving.value = true;
				notice.text = "";
				try {
					const response = await AppAxios.post("sports-leagues/v1/sport-setup/preset", {
						sport: slug,
						lists: !!lists
					});
					const result = response.data.lists || {};
					const parts = [s.presetLoaded(sportTitle(slug))];
					parts.push({
						loaded: s.statsLoaded,
						kept: s.statsKept
					}[result.stats] || "");
					parts.push({
						loaded: s.eventsLoaded,
						kept: s.eventsKept
					}[result.events] || "");
					if ("failed" === result.stats || "failed" === result.events) parts.push(s.listsFailed);
					siteLists.stats = siteLists.stats || "loaded" === result.stats;
					siteLists.events = siteLists.events || "loaded" === result.events;
					applyServerConfig(response.data.config);
					gap.value = response.data.gap?.sport ? response.data.gap : null;
					notice.type = "failed" === result.stats || "failed" === result.events ? "error" : "success";
					notice.text = parts.filter(Boolean).join(" ");
				} catch (error) {
					showError(error, s.saveError);
				} finally {
					saving.value = false;
				}
			}
			const dialog = (0, vue.reactive)({
				kind: "",
				title: "",
				text: "",
				confirmLabel: "",
				target: ""
			});
			function openDialog(kind, title, text, confirmLabel, target) {
				Object.assign(dialog, {
					kind,
					title,
					text,
					confirmLabel,
					target
				});
			}
			function askPreset(slug) {
				if (dirtyBeyondSport.value) {
					notice.type = "error";
					notice.text = s.presetUnsaved;
					return;
				}
				alsoLists.value = true;
				openDialog("preset", s.presetTitle(sportTitle(slug)), s.presetConfirm, s.presetLoad, slug);
			}
			function chooseSport(slug) {
				if (!presets[slug]) {
					config.sport = slug;
					save();
					return;
				}
				if (ALL_LISTS.some((listKey) => (config[listKey] || []).length)) {
					askPreset(slug);
					return;
				}
				loadPreset(slug, true);
			}
			function askUseList(listKey) {
				if (!(config[listKey] || []).length) {
					useList(listKey);
					return;
				}
				openDialog("list", s.useListTitle(s.lists[listKey].title, sportTitle(config.sport)), s.useListConfirm, s.replace, listKey);
			}
			function useList(listKey) {
				config[listKey] = mergePresetList(config[listKey] || [], presets[config.sport][listKey], "roster_status" === listKey);
			}
			function onConfirm() {
				const { kind, target } = dialog;
				dialog.kind = "";
				if ("preset" === kind) loadPreset(target, alsoLists.value && !!presetLists[target]?.stats);
				else if ("list" === kind) useList(target);
			}
			function warnUnsaved(event) {
				if (dirty.value) event.preventDefault();
			}
			(0, vue.onMounted)(() => window.addEventListener("beforeunload", warnUnsaved));
			(0, vue.onBeforeUnmount)(() => window.removeEventListener("beforeunload", warnUnsaved));
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1, [
					((0, vue.openBlock)(), (0, vue.createBlock)(vue.Teleport, {
						to: ".sl-page-tabs",
						disabled: !hasTabRow
					}, [(0, vue.createElementVNode)("div", _hoisted_2, [(0, vue.createElementVNode)("span", {
						class: (0, vue.normalizeClass)(["sl-ss-state", { "is-dirty": dirty.value }]),
						role: "status"
					}, [_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", {
						class: "sl-ss-dot",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(saving.value ? s.saving : dirty.value ? s.unsaved : s.allSaved), 1)], 2), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-primary",
						disabled: !dirty.value || saving.value || recalc.running,
						onClick: save
					}, (0, vue.toDisplayString)(s.saveChanges), 9, _hoisted_3)])], 8, ["disabled"])),
					notice.text ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						class: (0, vue.normalizeClass)(["notice is-dismissible sl-ss-notice", "error" === notice.type ? "notice-error" : "notice-success"])
					}, [(0, vue.createElementVNode)("p", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)(notice.text) + " ", 1), recalc.failed ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						type: "button",
						class: "button button-small anwp-ml-2",
						onClick: _cache[0] || (_cache[0] = ($event) => runRecalc())
					}, (0, vue.toDisplayString)(s.sr.recalcRetry), 1)) : (0, vue.createCommentVNode)("", true)]), !recalc.running ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						type: "button",
						class: "notice-dismiss",
						onClick: _cache[1] || (_cache[1] = ($event) => notice.text = "")
					}, [(0, vue.createElementVNode)("span", _hoisted_4, (0, vue.toDisplayString)(s.dismiss), 1)])) : (0, vue.createCommentVNode)("", true)], 2)) : (0, vue.createCommentVNode)("", true),
					gap.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$1, {
						key: gap.value.sport,
						gap: gap.value,
						rest: (0, vue.unref)(AppAxios),
						s,
						"standing-url": "standing" === (0, vue.unref)(tab) ? "" : (0, vue.unref)(payload).standingUrl || "",
						unsaved: "standing" === (0, vue.unref)(tab) && dirty.value,
						onLoaded: onGapLoaded
					}, null, 8, [
						"gap",
						"rest",
						"standing-url",
						"unsaved"
					])) : (0, vue.createCommentVNode)("", true),
					"standing" === (0, vue.unref)(tab) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$2, {
						key: 2,
						config,
						standing,
						meta: standingMeta,
						s
					}, null, 8, ["config", "standing"])) : "events" === (0, vue.unref)(tab) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$6, {
						key: 3,
						events,
						usage: usage.value,
						meta: eventsMeta,
						s
					}, null, 8, ["events", "usage"])) : "stats" === (0, vue.unref)(tab) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$10, {
						key: 4,
						stats,
						config,
						meta: statsMeta,
						s,
						onUseList: askUseList
					}, null, 8, ["stats", "config"])) : ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$13, {
						key: 5,
						config,
						sports: (0, vue.unref)(sports),
						presets: (0, vue.unref)(presets),
						format: formatInForce.value,
						"event-types": (0, vue.unref)(eventTypes),
						s,
						onLoadPreset: askPreset,
						onChoose: chooseSport,
						onUseList: askUseList
					}, null, 8, [
						"config",
						"sports",
						"presets",
						"format",
						"event-types"
					])),
					(0, vue.createVNode)(_sfc_main$17, {
						open: !!dialog.kind,
						title: dialog.title,
						text: dialog.text,
						"confirm-label": dialog.confirmLabel,
						"cancel-label": s.cancel,
						onConfirm,
						onCancel: _cache[3] || (_cache[3] = ($event) => dialog.kind = "")
					}, {
						default: (0, vue.withCtx)(() => ["preset" === dialog.kind && (0, vue.unref)(presetLists)[dialog.target]?.stats ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
							(0, vue.createElementVNode)("p", null, [(0, vue.createElementVNode)("label", null, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => alsoLists.value = $event),
								type: "checkbox"
							}, null, 512), [[vue.vModelCheckbox, alsoLists.value]]), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(presetLists)[dialog.target].events ? s.alsoLoadAll(sportTitle(dialog.target)) : s.alsoLoadStats(sportTitle(dialog.target))), 1)])]),
							!(0, vue.unref)(presetLists)[dialog.target].events ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_5, (0, vue.toDisplayString)(s.noPresetEvents(sportTitle(dialog.target))), 1)) : (0, vue.createCommentVNode)("", true),
							siteLists.stats || siteLists.events ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_6, (0, vue.toDisplayString)(s.listsOnlyEmpty), 1)) : (0, vue.createCommentVNode)("", true)
						], 64)) : (0, vue.createCommentVNode)("", true)]),
						_: 1
					}, 8, [
						"open",
						"title",
						"text",
						"confirm-label",
						"cancel-label"
					])
				]);
			};
		}
	};
	// src/vue/admin-sport-setup/main.js
	window.addEventListener("DOMContentLoaded", () => {
		if (document.getElementById("sl-app-sport-setup")) (0, vue.createApp)(_sfc_main).mount("#sl-app-sport-setup");
	});
});
})();
