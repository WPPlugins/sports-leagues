(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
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
	// src/vue/admin-settings/settingsStore.js
	/**
	* Settings page state (boards 12 / 12b, 0.15.0 Phase 5c). One module-level store: this app is the
	* only one on its page (as the SportsPress import).
	*
	* `values` holds every field's stored value (null = nothing stored, the field default shows).
	* Save posts only the keys that changed since load, so an untouched value keeps its stored shape.
	*/
	var config = window._slSettings || {};
	var api = createRestClient({
		root: config.rest?.root,
		nonce: config.rest?.nonce
	});
	var schema = config.schema || {};
	var groups$1 = config.groups || {};
	var license = config.license || {};
	/** Up to 4 of the site's teams for the colour preview ( { name, logo } ). */
	var previewTeams = config.preview || [];
	/** Archives and URLs: { prefix, trailing, plain, slugs: entity => a real slug }. */
	var archives = config.archives || {
		prefix: "/",
		trailing: true,
		plain: false,
		slugs: {}
	};
	/** The game the title rule example uses: { home, away, home_scores, away_scores, tournament }. */
	var sampleGame = config.sample || {};
	/** The sample kickoff in the saved formats: { date, time, kickoff }. */
	var initialDates = config.dates || {
		date: "",
		time: "",
		kickoff: ""
	};
	/** Show the one-time "Settings moved" notice. */
	var movedNotice = !!config.movedNotice;
	/**
	* How many posts of an entity hold a value under a custom field name.
	*
	* @param {string} entity player / team / venue / staff / official.
	* @param {string} name   Field name.
	* @return {Promise<number>} Count.
	*/
	async function fetchFieldUsage(entity, name) {
		const { data } = await api.get("sports-leagues/v1/settings/custom-field-usage", { params: {
			entity,
			name
		} });
		return Number(data?.count) || 0;
	}
	/**
	* The sample kickoff written with the given formats ( '' = each reader's default ).
	*
	* @param {string} dateFormat Game date format.
	* @param {string} timeFormat Game time format.
	* @return {Promise<Object>} { date, time, kickoff }.
	*/
	async function fetchDatePreview(dateFormat, timeFormat) {
		const { data } = await api.get("sports-leagues/v1/settings/date-preview", { params: {
			date_format: dateFormat,
			time_format: timeFormat
		} });
		return data || {};
	}
	/** Hide the "Settings moved" notice for good. */
	function dismissMovedNotice() {
		return api.delete("sports-leagues/v1/settings/moved-notice").catch(() => {});
	}
	/** Colour fields' defaults by model key ( their placeholder ), for the colour preview. */
	var colourDefaults = {};
	var clone = (value) => JSON.parse(JSON.stringify(value ?? null));
	var values = (0, vue.ref)(clone(config.values || {}));
	var initial = (0, vue.ref)(clone(config.values || {}));
	var saving = (0, vue.ref)(false);
	var error = (0, vue.ref)("");
	/** Key => reason, for the values the last save refused ( the field keeps the typed value, unsaved ). */
	var refused = (0, vue.ref)({});
	/** Fields by model key, for defaults and toggle values. */
	var fields$1 = {};
	Object.values(schema).forEach((panel) => {
		(panel.sections || []).forEach((section) => {
			(section.fields || []).forEach((field) => {
				if (field.key) fields$1[field.key] = field;
				if ("color" === field.type) colourDefaults[field.key] = field.placeholder || "";
			});
		});
	});
	var changedKeys = (0, vue.computed)(() => Object.keys(values.value).filter((key) => JSON.stringify(values.value[key]) !== JSON.stringify(initial.value[key])));
	var dirty = (0, vue.computed)(() => changedKeys.value.length > 0);
	/**
	* A field's value as the page shows it: the stored value, else the field default.
	*
	* @param {string} key Model key.
	* @return {*} Value.
	*/
	function get(key) {
		const stored = values.value[key];
		return null === stored || void 0 === stored ? clone(fields$1[key]?.default ?? "") : stored;
	}
	/**
	* The value a field held when the page loaded or last saved (null = nothing stored).
	*
	* @param {string} key Model key.
	* @return {*} Value.
	*/
	function saved(key) {
		return initial.value[key] ?? null;
	}
	/**
	* @param {string} key   Model key.
	* @param {*}      value New value.
	*/
	function set(key, value) {
		values.value[key] = value;
		error.value = "";
		if (refused.value[key]) {
			const rest = { ...refused.value };
			delete rest[key];
			refused.value = rest;
		}
	}
	/**
	* Whether a toggle shows On. Matches the PHP readers: with an empty off value only the on
	* value is On (`hide_not_used_seasons`); otherwise anything but the off value is On
	* (`'no' !== $value` - `gutenberg_blocks`, `cache_active`, the legacy CSS switches).
	*
	* @param {Object} field Toggle field.
	* @return {boolean} On.
	*/
	function isOn(field) {
		const raw = get(field.key);
		if ("boolean" === typeof raw) return raw;
		const value = String(raw ?? "");
		const off = String(field.off_value ?? "");
		return "" === off ? value === String(field.on_value ?? "yes") : value !== off;
	}
	/**
	* Whether a field shows: `show_if` = { key } shows it while that toggle is On,
	* { key, value } while that field holds the value ( or one of them, when `value` is a list ).
	* Hidden fields keep their stored value.
	*
	* @param {Object} field Field.
	* @return {boolean} Shown.
	*/
	function isShown(field) {
		const rule = field.show_if;
		if (!rule?.key || !fields$1[rule.key]) return true;
		if (void 0 === rule.value) return isOn(fields$1[rule.key]);
		const current = String(get(rule.key) ?? "");
		return Array.isArray(rule.value) ? rule.value.map(String).includes(current) : current === String(rule.value);
	}
	/**
	* @param {Object}  field Toggle field.
	* @param {boolean} on    New state.
	*/
	function setOn(field, on) {
		set(field.key, on ? field.on_value : field.off_value);
	}
	async function save() {
		if (saving.value || !dirty.value) return;
		const posted = {};
		changedKeys.value.forEach((key) => {
			posted[key] = values.value[key];
		});
		saving.value = true;
		error.value = "";
		try {
			const { data } = await api.post("sports-leagues/v1/settings", { values: posted });
			values.value = clone(data.values || {});
			initial.value = clone(data.values || {});
			refused.value = { ...data.refused || {} };
			Object.keys(refused.value).forEach((key) => {
				values.value[key] = posted[key];
			});
		} catch (e) {
			error.value = e?.response?.data?.message || (e?.timedOut ? e.message : "error");
		} finally {
			saving.value = false;
		}
	}
	/**
	* The sample kickoff in the formats typed now ( the date and title examples read it ). Asked from the
	* server, so it matches the site's date_i18n() to the letter; 300 ms after the last keystroke, and
	* only the newest answer lands.
	*/
	var datePreview = (0, vue.ref)({ ...initialDates });
	var datesTimer = null;
	var datesAsked = 0;
	(0, vue.watch)(() => [String(get("custom_game_date_format") ?? ""), String(get("custom_game_time_format") ?? "")], ([dateFormat, timeFormat], previous) => {
		if (previous && dateFormat === previous[0] && timeFormat === previous[1]) return;
		clearTimeout(datesTimer);
		datesTimer = setTimeout(async () => {
			const asked = ++datesAsked;
			try {
				const answer = await fetchDatePreview(dateFormat, timeFormat);
				if (asked === datesAsked) datePreview.value = answer;
			} catch (e) {}
		}, 300);
	});
	function useSettings() {
		return {
			values,
			dirty,
			saving,
			error,
			refused,
			get,
			saved,
			set,
			isOn,
			isShown,
			setOn,
			save
		};
	}
	/**
	* Lower case without accents, so "periodo" finds "período".
	*
	* @param {*} text Text.
	* @return {string} Folded text.
	*/
	var fold = (text) => String(text ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
	/**
	* A text as a literal RegExp pattern.
	*
	* @param {string} text Text.
	* @return {string} Escaped pattern.
	*/
	var escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	/**
	* The words of a query ( [] when it's too short to search ).
	*
	* @param {string} query Typed query.
	* @return {string[]} Words.
	*/
	function queryWords(query) {
		const trimmed = String(query ?? "").trim();
		return trimmed.length < 2 ? [] : trimmed.split(/\s+/);
	}
	var SKIP = [
		"link",
		"example",
		"color_preview"
	];
	/** Every searchable row: { panel, section, kind ( field / text / panel ), key, field, label, desc, text }. */
	var index = [];
	Object.keys(schema).forEach((panelKey) => {
		const panel = schema[panelKey];
		(panel.sections || []).forEach((section, sIndex) => {
			const base = {
				panel: panelKey,
				section: sIndex
			};
			if (["archives", "custom_fields"].includes(panel.layout)) {
				const label = section.label === panel.label ? panel.label : panel.label + " · " + section.label;
				index.push({
					...base,
					kind: "panel",
					key: panelKey + "-" + sIndex,
					label,
					desc: section.desc || panel.desc || "",
					text: fold([
						label,
						section.desc,
						panel.desc,
						...(section.fields || []).map((field) => field.label)
					].join(" "))
				});
				return;
			}
			(section.fields || []).forEach((field) => {
				if (!field.key || field.hidden || SKIP.includes(field.type)) return;
				if ("text" === panel.layout) {
					index.push({
						...base,
						kind: "text",
						key: field.key,
						field,
						text: fold([
							field.label,
							field.where,
							section.label
						].join(" "))
					});
					return;
				}
				const options = (field.options || []).flatMap((option) => [option.label, option.desc]);
				index.push({
					...base,
					kind: "field",
					key: field.key,
					field,
					text: fold([
						field.label,
						field.desc,
						field.row_desc,
						field.unit,
						section.label,
						...options
					].join(" "))
				});
			});
		});
	});
	/**
	* The matching rows by panel › section, in page order.
	*
	* @param {string[]} words   Query words.
	* @param {Function} isShown The store's isShown( field ).
	* @return {{ groups: Object[], count: number }} Groups { id, panel, panelLabel, icon, path, rows } and the row count.
	*/
	function searchSettings(words, isShown) {
		const patterns = words.map((word) => new RegExp("(^|[^\\p{L}\\p{N}])" + escapeRegExp(fold(word)), "u"));
		const groups = [];
		let count = 0;
		if (!patterns.length) return {
			groups,
			count
		};
		index.forEach((row) => {
			if (!patterns.every((pattern) => pattern.test(row.text))) return;
			if ("field" === row.kind && !isShown(row.field)) return;
			const id = row.panel + "-" + row.section;
			let group = groups.find((item) => item.id === id);
			if (!group) {
				const panel = schema[row.panel];
				const section = panel.sections[row.section];
				const path = [groups$1[panel.group], panel.label];
				if (section.label && section.label !== panel.label) path.push(section.label);
				group = {
					id,
					panel: row.panel,
					panelLabel: panel.label,
					icon: panel.icon,
					path: path.join(" › "),
					rows: []
				};
				groups.push(group);
			}
			group.rows.push(row);
			count++;
		});
		return {
			groups,
			count
		};
	}
	// src/vue/admin-settings/components/HitText.vue
	var _hoisted_1$9 = {
		key: 0,
		class: "sl-st-m"
	};
	var _sfc_main$9 = {
		__name: "HitText",
		props: { text: {
			type: String,
			default: ""
		} },
		setup(__props) {
			/**
			* A label with the words of the running settings search marked (board 12, search "date").
			* Outside a search it prints the text as is.
			*/
			const props = __props;
			const words = (0, vue.inject)("slSearchWords", (0, vue.ref)([]));
			const parts = (0, vue.computed)(() => {
				const text = String(props.text ?? "");
				if (!words.value.length || !text) return [{
					text,
					hit: false
				}];
				const pattern = new RegExp("(?<![\\p{L}\\p{N}])(" + words.value.map(escapeRegExp).join("|") + ")", "giu");
				const out = [];
				let from = 0;
				for (const match of text.matchAll(pattern)) {
					if (match.index > from) out.push({
						text: text.slice(from, match.index),
						hit: false
					});
					out.push({
						text: match[0],
						hit: true
					});
					from = match.index + match[0].length;
				}
				if (from < text.length) out.push({
					text: text.slice(from),
					hit: false
				});
				return out;
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(parts.value, (part, index) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: index }, [part.hit ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("mark", _hoisted_1$9, (0, vue.toDisplayString)(part.text), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(part.text), 1)], 64))], 64);
				}), 128);
			};
		}
	};
	// src/vue/admin-settings/settingsStrings.js
	/**
	* Settings page strings (boards 12 / 12b, 0.15.0 Phase 5c) in SL's core text domain.
	*
	* `wp.i18n` member calls with literal strings and domain, so `make-pot` finds them in the
	* unminified `admin/js/app/settings.js`. Field labels come translated from PHP (the schema).
	*/
	/**
	* @return {Object} The screen's strings. Strings with variables are functions.
	*/
	function getSettingsStrings() {
		const i18n = window.wp.i18n;
		return {
			panels: i18n.__("Settings panels", "sports-leagues"),
			unsaved: i18n.__("Unsaved changes", "sports-leagues"),
			allSaved: i18n.__("Saved", "sports-leagues"),
			save: i18n.__("Save Settings", "sports-leagues"),
			saving: i18n.__("Saving…", "sports-leagues"),
			saveError: i18n.__("The settings were not saved. Try again.", "sports-leagues"),
			leave: i18n.__("You have unsaved changes. Leave the page?", "sports-leagues"),
			documentation: i18n.__("Documentation", "sports-leagues"),
			/** translators: %s: section title. */
			docsFor: (title) => i18n.sprintf(i18n.__("Documentation: %s (opens in a new tab)", "sports-leagues"), title),
			insert: i18n.__("Insert", "sports-leagues"),
			/** translators: %s: placeholder description, e.g. "Kickoff date". */
			insertToken: (label) => i18n.sprintf(i18n.__("Insert: %s", "sports-leagues"), label),
			/** translators: %s: colour name, e.g. Light border. */
			pickColour: (name) => i18n.sprintf(i18n.__("Pick: %s", "sports-leagues"), name),
			defaultColour: i18n.__("Default", "sports-leagues"),
			useDefault: i18n.__("Use default", "sports-leagues"),
			badColour: i18n.__("Use a hex colour like #f8f9fa. Anything else saves as the default.", "sports-leagues"),
			preview: i18n.__("Preview", "sports-leagues"),
			team: i18n.__("Team", "sports-leagues"),
			/** translators: Wins, a standings column. */
			wins: i18n._x("W", "standings column: wins", "sports-leagues"),
			/** translators: Losses, a standings column. */
			losses: i18n._x("L", "standings column: losses", "sports-leagues"),
			/** translators: %d: row number. */
			sampleTeam: (n) => i18n.sprintf(i18n.__("Team %d", "sports-leagues"), n),
			previewNote: i18n.__("Header row = light background · position = secondary background · lines = light border · third row = hover", "sports-leagues"),
			chooseImage: i18n.__("Choose Image", "sports-leagues"),
			replaceImage: i18n.__("Replace", "sports-leagues"),
			useImage: i18n.__("Use this image", "sports-leagues"),
			removeImage: i18n.__("Remove", "sports-leagues"),
			seeIncluded: i18n.__("See what’s included", "sports-leagues"),
			/** translators: 1: section title, e.g. Commentary. 2: number of settings. */
			lockedTitle: (title, count) => i18n.sprintf(i18n._n("%1$s · %2$d setting", "%1$s · %2$d settings", count, "sports-leagues"), title, count),
			lockedText: i18n.__("Your Premium licence isn’t active, so these settings keep their saved values but can’t be changed.", "sports-leagues"),
			activate: i18n.__("Activate Licence", "sports-leagues"),
			notUsedYet: i18n.__("Not used yet", "sports-leagues"),
			notUsedHint: i18n.__("Add a field and it shows on that edit screen.", "sports-leagues"),
			addField: i18n.__("Add Field", "sports-leagues"),
			fieldName: i18n.__("Field name", "sports-leagues"),
			fieldPlaceholder: i18n.__("Field name, e.g. Draft year", "sports-leagues"),
			done: i18n.__("Done", "sports-leagues"),
			/** translators: %s: custom field name. */
			move: (name) => i18n.sprintf(i18n.__("Move %s", "sports-leagues"), name),
			/** translators: %s: custom field name. */
			rename: (name) => i18n.sprintf(i18n.__("Rename %s", "sports-leagues"), name),
			/** translators: %s: custom field name. */
			remove: (name) => i18n.sprintf(i18n.__("Remove %s", "sports-leagues"), name),
			renameShort: i18n.__("Rename", "sports-leagues"),
			removeShort: i18n.__("Remove", "sports-leagues"),
			/** translators: %s: custom field name. */
			duplicate: (name) => i18n.sprintf(i18n.__("“%s” is already in the list.", "sports-leagues"), name),
			/** translators: %s: entity name, e.g. Team. */
			addFieldTo: (entity) => i18n.sprintf(i18n.__("Add a field to %s", "sports-leagues"), entity),
			checking: i18n.__("Checking saved values…", "sports-leagues"),
			/** translators: 1: number of posts, 2: entity name in lower case, e.g. players, 3: field name. */
			renameUsed: (count, entity, name) => i18n.sprintf(i18n._n("%1$d of your %2$s has a value under “%3$s”.", "%1$d of your %2$s have a value under “%3$s”.", count, "sports-leagues"), count, entity, name),
			renameUnknown: i18n.__("Some of them may have a value under this name.", "sports-leagues"),
			/** translators: %s: field name. */
			renameWhy: (name) => i18n.sprintf(i18n.__("Values are saved by the field name. After the rename the edit screen shows the field empty, and the value is dropped the next time that page is saved. Until then the page still shows it as “%s”. Rename back before that and it comes back.", "sports-leagues"), name),
			renameAnyway: i18n.__("Rename Anyway", "sports-leagues"),
			/** translators: %s: field name. */
			keepName: (name) => i18n.sprintf(i18n.__("Keep “%s”", "sports-leagues"), name),
			example: i18n.__("Example", "sports-leagues"),
			problem: i18n.__("Problem", "sports-leagues"),
			/** translators: %s: placeholders, e.g. %home%. */
			unknownToken: (tokens) => i18n.sprintf(i18n.__("Unknown placeholder %s. Use one from the list above.", "sports-leagues"), tokens),
			item: i18n.__("Item", "sports-leagues"),
			urlBase: i18n.__("URL base", "sports-leagues"),
			addresses: i18n.__("Addresses", "sports-leagues"),
			archivePage: i18n.__("Archive page", "sports-leagues"),
			/** translators: %s: page type, e.g. Players. */
			urlBaseFor: (label) => i18n.sprintf(i18n.__("%s URL base", "sports-leagues"), label),
			/** translators: %s: page type in lower case, e.g. players. */
			archiveFor: (plural) => i18n.sprintf(i18n.__("%s archive page", "sports-leagues"), plural),
			page: i18n.__("Page", "sports-leagues"),
			archive: i18n.__("Archive", "sports-leagues"),
			/** translators: %s: page type in lower case, e.g. players. */
			listsAll: (plural) => i18n.sprintf(i18n.__("lists all %s", "sports-leagues"), plural),
			noArchive: i18n.__("No archive page", "sports-leagues"),
			on: i18n.__("On", "sports-leagues"),
			off: i18n.__("Off", "sports-leagues"),
			/** translators: %s: the other page type, e.g. Teams. */
			baseTaken: (other) => i18n.sprintf(i18n.__("%s already use this base. Two page types can’t share one: this base won’t save.", "sports-leagues"), other),
			archivesNote: i18n.__("Save updates the site’s permalinks: no trip to Settings › Permalinks. The URL bases are also on that screen, where WordPress lists them.", "sports-leagues"),
			archivesPlain: i18n.__("Your site uses plain links (Settings › Permalinks), so the URL bases have no effect until you pick another structure there.", "sports-leagues"),
			emptyBase: i18n.__("Empty: the default base.", "sports-leagues"),
			movedTitle: i18n.__("Settings now live on one page.", "sports-leagues"),
			movedText: i18n.__("The old Settings, Text Options and Sports Settings pages and the Sports Leagues panel in the Customizer moved here. Your values came along unchanged, and the old links open this page.", "sports-leagues"),
			movedTextMenu: i18n.__("The old Settings, Text Options, Sports Settings and Mega Menu settings pages and the Sports Leagues panel in the Customizer moved here. Your values came along unchanged, and the old links open this page.", "sports-leagues"),
			searchLabel: i18n.__("Search settings and text", "sports-leagues"),
			searchClear: i18n.__("Clear the search", "sports-leagues"),
			/** translators: 1: number of results, 2: the searched words. */
			searchCount: (count, query) => i18n.sprintf(i18n._n("%1$d result for “%2$s”", "%1$d results for “%2$s”", count, "sports-leagues"), count, query),
			searchTitle: i18n.__("Search results", "sports-leagues"),
			searchDesc: i18n.__("Change them right here. The link at the right of each group opens the whole panel.", "sports-leagues"),
			/** translators: %s: panel name, e.g. General. */
			openPanel: (label) => i18n.sprintf(i18n.__("Open %s", "sports-leagues"), label),
			searchNone: i18n.__("No setting or text matches. Try another word, or fewer words.", "sports-leagues"),
			searchFoot: i18n.__("Searches the names, the lines under them, their options and every text. Changes here save with Save Settings like any other.", "sports-leagues"),
			dismiss: i18n.__("Dismiss this notice.", "sports-leagues"),
			textGroups: i18n.__("Text groups", "sports-leagues"),
			textTable: i18n.__("Texts", "sports-leagues"),
			all: i18n.__("All", "sports-leagues"),
			onlyChanged: i18n.__("Only changed", "sports-leagues"),
			/** translators: 1: number of changed texts, 2: number of texts. */
			changedOf: (changed, total) => i18n.sprintf(i18n._n("%1$d changed of %2$d", "%1$d changed of %2$d", total, "sports-leagues"), changed, total),
			textDefault: i18n.__("Default", "sports-leagues"),
			textYours: i18n.__("Your text", "sports-leagues"),
			textWhere: i18n.__("Where it shows", "sports-leagues"),
			textReset: i18n.__("Reset", "sports-leagues"),
			/** translators: 1: default text, e.g. Game Day. 2: where it shows, e.g. Game header. */
			yourTextFor: (text, where) => i18n.sprintf(i18n.__("Your text for “%1$s” (%2$s)", "sports-leagues"), text, where),
			backToDefault: i18n.__("Back to the default", "sports-leagues"),
			/** translators: %s: default text, e.g. Game Day. */
			backToDefaultFor: (text) => i18n.sprintf(i18n.__("Back to the default: %s", "sports-leagues"), text),
			noChangedTexts: i18n.__("No text is changed yet.", "sports-leagues"),
			textFoot: i18n.__("Your text replaces the default in every language. Leave it empty to keep translations working.", "sports-leagues")
		};
	}
	// src/vue/admin-settings/components/SettingsField.vue
	var _hoisted_1$8 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_2$8 = ["aria-checked"];
	var _hoisted_3$7 = {
		key: 0,
		class: "sl-te-hint sl-st-swhint"
	};
	var _hoisted_4$6 = {
		key: 1,
		class: "sl-te-f"
	};
	var _hoisted_5$6 = ["id"];
	var _hoisted_6$6 = ["aria-labelledby"];
	var _hoisted_7$6 = ["data-label"];
	var _hoisted_8$6 = [
		"name",
		"value",
		"checked",
		"onChange"
	];
	var _hoisted_9$6 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_10$6 = {
		key: 2,
		class: "sl-te-f"
	};
	var _hoisted_11$6 = ["id"];
	var _hoisted_12$6 = ["aria-labelledby"];
	var _hoisted_13$6 = [
		"name",
		"value",
		"checked",
		"onChange"
	];
	var _hoisted_14$5 = ["src"];
	var _hoisted_15$5 = { class: "sl-st-pic-n" };
	var _hoisted_16$5 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_17$5 = {
		key: 3,
		class: "sl-te-f"
	};
	var _hoisted_18$5 = ["for"];
	var _hoisted_19$4 = ["id", "value"];
	var _hoisted_20$3 = ["value"];
	var _hoisted_21$3 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_22$3 = {
		key: 4,
		class: "sl-te-f"
	};
	var _hoisted_23$3 = ["for"];
	var _hoisted_24$2 = [
		"id",
		"value",
		"placeholder"
	];
	var _hoisted_25$2 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_26$1 = {
		key: 1,
		class: "sl-st-chips"
	};
	var _hoisted_27$1 = { class: "sl-st-chl" };
	var _hoisted_28$1 = [
		"title",
		"aria-label",
		"onClick"
	];
	var _hoisted_29$1 = { class: "sl-st-exl" };
	var _hoisted_30$1 = {
		key: 5,
		class: "sl-st-ex",
		"aria-live": "polite"
	};
	var _hoisted_31 = { class: "sl-st-exl" };
	var _hoisted_32 = {
		key: 6,
		class: "sl-te-f"
	};
	var _hoisted_33 = ["for"];
	var _hoisted_34 = { class: "sl-st-col" };
	var _hoisted_35 = ["value", "aria-label"];
	var _hoisted_36 = [
		"id",
		"value",
		"placeholder"
	];
	var _hoisted_37 = {
		key: 1,
		class: "sl-st-cdef"
	};
	var _hoisted_38 = {
		key: 0,
		class: "sl-te-hint sl-st-bad",
		role: "alert"
	};
	var _hoisted_39 = {
		key: 1,
		class: "sl-te-hint sl-st-bad",
		role: "alert"
	};
	var _hoisted_40 = {
		key: 2,
		class: "sl-te-hint"
	};
	var _hoisted_41 = { class: "sl-st-prevh" };
	var _hoisted_42 = {
		class: "sl-st-pt",
		role: "presentation"
	};
	var _hoisted_43 = { class: "is-h" };
	var _hoisted_44 = { class: "is-h is-n" };
	var _hoisted_45 = { class: "is-h is-n" };
	var _hoisted_46 = ["src"];
	var _hoisted_47 = { class: "sl-st-prevn" };
	var _hoisted_48 = {
		key: 8,
		class: "sl-te-f"
	};
	var _hoisted_49 = { class: "sl-te-lab" };
	var _hoisted_50 = { class: "sl-st-img" };
	var _hoisted_51 = ["src"];
	var _hoisted_52 = {
		key: 1,
		class: "dashicons dashicons-format-image",
		"aria-hidden": "true"
	};
	var _hoisted_53 = { class: "sl-st-imga" };
	var _hoisted_54 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_55 = {
		key: 9,
		class: "sl-te-f"
	};
	var _hoisted_56 = ["id"];
	var _hoisted_57 = ["aria-labelledby"];
	var _hoisted_58 = [
		"value",
		"checked",
		"onChange"
	];
	var _hoisted_59 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_60 = {
		key: 10,
		class: "sl-te-f"
	};
	var _hoisted_61 = ["for"];
	var _hoisted_62 = {
		key: 0,
		class: "sl-st-unitw"
	};
	var _hoisted_63 = [
		"id",
		"min",
		"value",
		"placeholder"
	];
	var _hoisted_64 = { class: "sl-st-unit" };
	var _hoisted_65 = [
		"id",
		"min",
		"value",
		"placeholder"
	];
	var _hoisted_66 = {
		key: 2,
		class: "sl-te-hint"
	};
	var _hoisted_67 = {
		key: 11,
		class: "sl-te-hint sl-st-link"
	};
	var _hoisted_68 = [
		"href",
		"target",
		"rel"
	];
	var _sfc_main$8 = {
		__name: "SettingsField",
		props: { field: {
			type: Object,
			required: true
		} },
		setup(__props) {
			/**
			* One settings field by schema type (board 12): switch, toggle group, select, text (+ placeholder
			* chips) or a link row. Reads and writes the store by the field's model key.
			*/
			const props = __props;
			const s = getSettingsStrings();
			const { get, set, isOn, setOn, refused } = useSettings();
			const hexProblem = (0, vue.computed)(() => "color" === props.field.type && "" !== String(value.value ?? "") && !/^#([0-9a-f]{3}){1,2}$/i.test(String(value.value)));
			const swatch = (0, vue.computed)(() => {
				const typed = String(value.value ?? "");
				if (/^#[0-9a-f]{6}$/i.test(typed)) return typed.toLowerCase();
				if (/^#[0-9a-f]{3}$/i.test(typed)) return "#" + typed.slice(1).split("").map((c) => c + c).join("").toLowerCase();
				return props.field.placeholder || "#ffffff";
			});
			/**
			* The colour a preview role shows: the typed value when it's a valid hex, else the default.
			*
			* @param {string} role bg / sec / border / hover.
			* @return {string} Hex colour.
			*/
			function previewColour(role) {
				const key = props.field.keys?.[role];
				const typed = String(get(key) ?? "");
				return /^#([0-9a-f]{3}){1,2}$/i.test(typed) ? typed : colourDefaults[key] || "";
			}
			const previewVars = (0, vue.computed)(() => ({
				"--sl-st-bg": previewColour("bg"),
				"--sl-st-sec": previewColour("sec"),
				"--sl-st-bl": previewColour("border"),
				"--sl-st-hv": previewColour("hover")
			}));
			const previewRows = (0, vue.computed)(() => [
				[57, 25],
				[56, 26],
				[47, 35],
				[46, 36]
			].map((record, index) => ({
				name: previewTeams[index]?.name || s.sampleTeam(index + 1),
				logo: previewTeams[index]?.logo || "",
				w: record[0],
				l: record[1]
			})));
			let mediaFrame = null;
			/** Pick an image from the media library; stores its URL, as the Customizer image control did. */
			function openMedia() {
				if (!window.wp?.media) return;
				if (!mediaFrame) {
					mediaFrame = window.wp.media({
						title: props.field.label,
						button: { text: s.useImage },
						multiple: false,
						library: { type: "image" }
					});
					mediaFrame.on("select", () => {
						const attachment = mediaFrame.state().get("selection").first().toJSON();
						set(props.field.key, attachment.url || "");
						if (props.field.id_key) set(props.field.id_key, attachment.id || "");
					});
				}
				mediaFrame.open();
			}
			/** Empty the image ( and its id companion ). */
			function clearImage() {
				set(props.field.key, "");
				if (props.field.id_key) set(props.field.id_key, "");
			}
			const checked = (0, vue.computed)(() => Array.isArray(value.value) ? value.value.map(String) : []);
			/**
			* Tick or untick one value; the stored list keeps the options' order.
			*
			* @param {string}  option Option value.
			* @param {boolean} on     Ticked.
			*/
			function check(option, on) {
				const next = new Set(checked.value);
				if (on) next.add(option);
				else next.delete(option);
				set(props.field.key, (props.field.options || []).map((item) => item.value).filter((item) => next.has(item)));
			}
			/**
			* The game title rule on the site's latest result, as Sports_Leagues_Game::get_game_title_generated()
			* builds it: placeholders replaced in any case, an empty rule = "Home - Away". A %word% that isn't one
			* of the field's placeholders stays in the saved title as typed - shown as a problem.
			*/
			const titleExample = (0, vue.computed)(() => {
				const rule = String(value.value ?? "").trim();
				if ("title" !== props.field.example) return {
					text: "",
					problem: false
				};
				const known = (props.field.placeholders || []).map((chip) => chip.token.toLowerCase());
				const unknown = [...new Set((rule.match(/%[a-z0-9_]+%/gi) || []).filter((token) => !known.includes(token.toLowerCase())))];
				if (unknown.length) return {
					text: s.unknownToken(unknown.join(", ")),
					problem: true
				};
				if (!rule) return {
					text: sampleGame.home + " - " + sampleGame.away,
					problem: false
				};
				const values = {
					"%team_a%": sampleGame.home,
					"%team_b%": sampleGame.away,
					"%scores_a%": sampleGame.home_scores,
					"%scores_b%": sampleGame.away_scores,
					"%tournament%": sampleGame.tournament,
					"%kickoff%": datePreview.value.kickoff
				};
				return {
					text: rule.replace(/%[a-z0-9_]+%/gi, (token) => values[token.toLowerCase()] ?? token),
					problem: false
				};
			});
			const inputEl = (0, vue.ref)(null);
			const id = (0, vue.computed)(() => "sl-st-" + (props.field.key || "link"));
			const value = (0, vue.computed)(() => get(props.field.key));
			const imageSwitched = (0, vue.computed)(() => !!props.field.image_switch?.key && String(get(props.field.image_switch.key) ?? "") === props.field.image_switch.value);
			const on = (0, vue.computed)(() => isOn(props.field));
			const selectValue = (0, vue.computed)(() => {
				const options = props.field.options || [];
				const current = String(value.value ?? "");
				return options.some((option) => option.value === current) ? current : options[0]?.value ?? "";
			});
			const picked = (0, vue.computed)(() => (props.field.options || []).find((option) => option.value === String(value.value ?? "")));
			const pickedSelect = (0, vue.computed)(() => (props.field.options || []).find((option) => option.value === selectValue.value));
			const widthStyle = (0, vue.computed)(() => props.field.width ? { width: props.field.width + "px" } : null);
			/**
			* Put a placeholder at the cursor (or the end) of the text field.
			*
			* @param {string} token Placeholder, e.g. %team_a%.
			*/
			async function insertToken(token) {
				const input = inputEl.value;
				const current = String(value.value ?? "");
				const start = input && document.activeElement === input ? input.selectionStart : current.length;
				const end = input && document.activeElement === input ? input.selectionEnd : current.length;
				set(props.field.key, current.slice(0, start) + token + current.slice(end));
				await (0, vue.nextTick)();
				if (input) {
					input.focus();
					input.setSelectionRange(start + token.length, start + token.length);
				}
			}
			return (_ctx, _cache) => {
				return "toggle" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$8, [(0, vue.createElementVNode)("button", {
					type: "button",
					class: "sl-te-toggle",
					role: "switch",
					"aria-checked": on.value ? "true" : "false",
					onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(setOn)(__props.field, !on.value))
				}, [_cache[9] || (_cache[9] = (0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)), (0, vue.createVNode)(_sfc_main$9, { text: __props.field.label }, null, 8, ["text"])], 8, _hoisted_2$8), __props.field.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_3$7, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.desc }, null, 8, ["text"])])) : (0, vue.createCommentVNode)("", true)])) : "choice" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_4$6, [
					(0, vue.createElementVNode)("span", {
						id: id.value + "-l",
						class: "sl-te-lab"
					}, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.label }, null, 8, ["text"])], 8, _hoisted_5$6),
					(0, vue.createElementVNode)("div", {
						class: "sl-tgc sl-te-tgc",
						role: "radiogroup",
						"aria-labelledby": id.value + "-l"
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.field.options, (option) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: option.value,
							class: "sl-tgc__plain",
							"data-label": option.label
						}, [(0, vue.createElementVNode)("input", {
							type: "radio",
							name: id.value,
							value: option.value,
							checked: option.value === String(value.value),
							onChange: ($event) => (0, vue.unref)(set)(__props.field.key, option.value)
						}, null, 40, _hoisted_8$6), (0, vue.createVNode)(_sfc_main$9, { text: option.label }, null, 8, ["text"])], 8, _hoisted_7$6);
					}), 128))], 8, _hoisted_6$6),
					__props.field.desc || picked.value?.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_9$6, [(0, vue.createVNode)(_sfc_main$9, { text: [__props.field.desc, picked.value?.desc].filter(Boolean).join(" ") }, null, 8, ["text"])])) : (0, vue.createCommentVNode)("", true)
				])) : "image_choice" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_10$6, [
					(0, vue.createElementVNode)("span", {
						id: id.value + "-l",
						class: "sl-te-lab"
					}, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.label }, null, 8, ["text"])], 8, _hoisted_11$6),
					(0, vue.createElementVNode)("div", {
						class: "sl-st-pics",
						role: "radiogroup",
						"aria-labelledby": id.value + "-l"
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.field.options, (option) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: option.value,
							class: "sl-st-pic"
						}, [
							(0, vue.createElementVNode)("input", {
								type: "radio",
								name: id.value,
								value: option.value,
								checked: option.value === String(value.value ?? ""),
								onChange: ($event) => (0, vue.unref)(set)(__props.field.key, option.value)
							}, null, 40, _hoisted_13$6),
							option.image ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: imageSwitched.value && option.image_alt || option.image,
								alt: "",
								loading: "lazy",
								width: "200",
								height: "80"
							}, null, 8, _hoisted_14$5)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("span", _hoisted_15$5, [(0, vue.createVNode)(_sfc_main$9, { text: option.label }, null, 8, ["text"])])
						]);
					}), 128))], 8, _hoisted_12$6),
					__props.field.desc || picked.value?.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_16$5, [(0, vue.createVNode)(_sfc_main$9, { text: [__props.field.desc, picked.value?.desc].filter(Boolean).join(" ") }, null, 8, ["text"])])) : (0, vue.createCommentVNode)("", true)
				])) : "select" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_17$5, [
					(0, vue.createElementVNode)("label", {
						class: "sl-te-lab",
						for: id.value
					}, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.label }, null, 8, ["text"])], 8, _hoisted_18$5),
					(0, vue.createElementVNode)("select", {
						id: id.value,
						value: selectValue.value,
						style: (0, vue.normalizeStyle)(widthStyle.value),
						onChange: _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(set)(__props.field.key, $event.target.value))
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.field.options, (option) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
							key: option.value,
							value: option.value
						}, (0, vue.toDisplayString)(option.label), 9, _hoisted_20$3);
					}), 128))], 44, _hoisted_19$4),
					__props.field.desc || pickedSelect.value?.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_21$3, [(0, vue.createVNode)(_sfc_main$9, { text: [__props.field.desc, pickedSelect.value?.desc].filter(Boolean).join(" ") }, null, 8, ["text"])])) : (0, vue.createCommentVNode)("", true)
				])) : "text" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_22$3, [
					(0, vue.createElementVNode)("label", {
						class: "sl-te-lab",
						for: id.value
					}, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.label }, null, 8, ["text"])], 8, _hoisted_23$3),
					(0, vue.createElementVNode)("input", {
						id: id.value,
						ref_key: "inputEl",
						ref: inputEl,
						type: "text",
						class: (0, vue.normalizeClass)({ "sl-st-mono": __props.field.mono }),
						value: value.value,
						placeholder: __props.field.placeholder || "",
						style: (0, vue.normalizeStyle)(widthStyle.value),
						onInput: _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(set)(__props.field.key, $event.target.value))
					}, null, 46, _hoisted_24$2),
					__props.field.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_25$2, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.desc }, null, 8, ["text"])])) : (0, vue.createCommentVNode)("", true),
					__props.field.placeholders?.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_26$1, [(0, vue.createElementVNode)("span", _hoisted_27$1, (0, vue.toDisplayString)((0, vue.unref)(s).insert), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.field.placeholders, (chip) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: chip.token,
							type: "button",
							class: "sl-st-chip",
							title: chip.label,
							"aria-label": (0, vue.unref)(s).insertToken(chip.label),
							onMousedown: _cache[3] || (_cache[3] = (0, vue.withModifiers)(() => {}, ["prevent"])),
							onClick: ($event) => insertToken(chip.token)
						}, (0, vue.toDisplayString)(chip.token), 41, _hoisted_28$1);
					}), 128))])) : (0, vue.createCommentVNode)("", true),
					"title" === __props.field.example ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 2,
						class: (0, vue.normalizeClass)(["sl-st-ex", { "is-err": titleExample.value.problem }]),
						"aria-live": "polite"
					}, [(0, vue.createElementVNode)("span", _hoisted_29$1, (0, vue.toDisplayString)(titleExample.value.problem ? (0, vue.unref)(s).problem : (0, vue.unref)(s).example), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(titleExample.value.text), 1)], 2)) : (0, vue.createCommentVNode)("", true)
				])) : "example" === __props.field.type && "dates" === __props.field.example ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_30$1, [(0, vue.createElementVNode)("span", _hoisted_31, (0, vue.toDisplayString)((0, vue.unref)(s).example), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)([(0, vue.unref)(datePreview).date, (0, vue.unref)(datePreview).time].filter(Boolean).join(" · ")), 1)])) : "color" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_32, [
					(0, vue.createElementVNode)("label", {
						class: "sl-te-lab",
						for: id.value
					}, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.label }, null, 8, ["text"])], 8, _hoisted_33),
					(0, vue.createElementVNode)("div", _hoisted_34, [
						(0, vue.createElementVNode)("input", {
							type: "color",
							class: "sl-st-swatch",
							value: swatch.value,
							"aria-label": (0, vue.unref)(s).pickColour(__props.field.label),
							onInput: _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(set)(__props.field.key, $event.target.value))
						}, null, 40, _hoisted_35),
						(0, vue.createElementVNode)("input", {
							id: id.value,
							type: "text",
							class: "sl-st-mono sl-st-hex",
							value: value.value,
							placeholder: __props.field.placeholder || "#rrggbb",
							maxlength: "7",
							onInput: _cache[5] || (_cache[5] = ($event) => (0, vue.unref)(set)(__props.field.key, $event.target.value.trim()))
						}, null, 40, _hoisted_36),
						value.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							type: "button",
							class: "button-link sl-st-cdef",
							onClick: _cache[6] || (_cache[6] = ($event) => (0, vue.unref)(set)(__props.field.key, ""))
						}, (0, vue.toDisplayString)((0, vue.unref)(s).useDefault), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_37, (0, vue.toDisplayString)((0, vue.unref)(s).defaultColour), 1))
					]),
					hexProblem.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_38, (0, vue.toDisplayString)((0, vue.unref)(s).badColour), 1)) : (0, vue.unref)(refused)[__props.field.key] ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_39, (0, vue.toDisplayString)((0, vue.unref)(refused)[__props.field.key]), 1)) : (0, vue.createCommentVNode)("", true),
					__props.field.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_40, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.desc }, null, 8, ["text"])])) : (0, vue.createCommentVNode)("", true)
				])) : "color_preview" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					key: 7,
					class: "sl-st-prev",
					style: (0, vue.normalizeStyle)(previewVars.value)
				}, [
					(0, vue.createElementVNode)("div", _hoisted_41, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).preview), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_42, [
						_cache[10] || (_cache[10] = (0, vue.createElementVNode)("span", { class: "is-h" }, null, -1)),
						(0, vue.createElementVNode)("span", _hoisted_43, (0, vue.toDisplayString)((0, vue.unref)(s).team), 1),
						(0, vue.createElementVNode)("span", _hoisted_44, (0, vue.toDisplayString)((0, vue.unref)(s).wins), 1),
						(0, vue.createElementVNode)("span", _hoisted_45, (0, vue.toDisplayString)((0, vue.unref)(s).losses), 1),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(previewRows.value, (row, index) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: index }, [
								(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-st-pos", { "is-hov": 2 === index }]) }, [(0, vue.createElementVNode)("i", null, (0, vue.toDisplayString)(index + 1), 1)], 2),
								(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)({ "is-hov": 2 === index }) }, [row.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
									key: 0,
									src: row.logo,
									alt: ""
								}, null, 8, _hoisted_46)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(row.name), 1)], 2),
								(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["is-n", { "is-hov": 2 === index }]) }, (0, vue.toDisplayString)(row.w), 3),
								(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["is-n", { "is-hov": 2 === index }]) }, (0, vue.toDisplayString)(row.l), 3)
							], 64);
						}), 128))
					]),
					(0, vue.createElementVNode)("p", _hoisted_47, (0, vue.toDisplayString)((0, vue.unref)(s).previewNote), 1)
				], 4)) : "image" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_48, [
					(0, vue.createElementVNode)("span", _hoisted_49, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.label }, null, 8, ["text"])]),
					(0, vue.createElementVNode)("div", _hoisted_50, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-st-thumb", { "is-sq": __props.field.square }]) }, [value.value || __props.field.fallback ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
						key: 0,
						src: value.value || __props.field.fallback,
						alt: ""
					}, null, 8, _hoisted_51)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_52))], 2), (0, vue.createElementVNode)("span", _hoisted_53, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button",
						onClick: openMedia
					}, (0, vue.toDisplayString)(value.value ? (0, vue.unref)(s).replaceImage : (0, vue.unref)(s).chooseImage), 1), value.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						type: "button",
						class: "button-link sl-st-imgr",
						onClick: clearImage
					}, (0, vue.toDisplayString)(__props.field.fallback ? (0, vue.unref)(s).useDefault : (0, vue.unref)(s).removeImage), 1)) : (0, vue.createCommentVNode)("", true)])]),
					__props.field.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_54, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.desc }, null, 8, ["text"])])) : (0, vue.createCommentVNode)("", true)
				])) : "multicheck" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_55, [
					(0, vue.createElementVNode)("span", {
						id: id.value + "-l",
						class: "sl-te-lab"
					}, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.label }, null, 8, ["text"])], 8, _hoisted_56),
					(0, vue.createElementVNode)("div", {
						class: "sl-st-pills",
						role: "group",
						"aria-labelledby": id.value + "-l"
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.field.options, (option) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: option.value,
							class: (0, vue.normalizeClass)(["sl-st-pill", { "is-on": checked.value.includes(option.value) }])
						}, [(0, vue.createElementVNode)("input", {
							type: "checkbox",
							value: option.value,
							checked: checked.value.includes(option.value),
							onChange: ($event) => check(option.value, $event.target.checked)
						}, null, 40, _hoisted_58), (0, vue.createVNode)(_sfc_main$9, { text: option.label }, null, 8, ["text"])], 2);
					}), 128))], 8, _hoisted_57),
					__props.field.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_59, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.desc }, null, 8, ["text"])])) : (0, vue.createCommentVNode)("", true)
				])) : "number" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_60, [
					(0, vue.createElementVNode)("label", {
						class: "sl-te-lab",
						for: id.value
					}, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.label }, null, 8, ["text"])], 8, _hoisted_61),
					__props.field.unit ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_62, [(0, vue.createElementVNode)("input", {
						id: id.value,
						type: "number",
						min: "min" in __props.field ? __props.field.min : 0,
						step: "1",
						value: value.value,
						placeholder: __props.field.placeholder || "",
						style: (0, vue.normalizeStyle)(widthStyle.value),
						onInput: _cache[7] || (_cache[7] = ($event) => (0, vue.unref)(set)(__props.field.key, $event.target.value))
					}, null, 44, _hoisted_63), (0, vue.createElementVNode)("span", _hoisted_64, (0, vue.toDisplayString)(__props.field.unit), 1)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
						key: 1,
						id: id.value,
						type: "number",
						min: "min" in __props.field ? __props.field.min : 0,
						step: "1",
						value: value.value,
						placeholder: __props.field.placeholder || "",
						style: (0, vue.normalizeStyle)(widthStyle.value),
						onInput: _cache[8] || (_cache[8] = ($event) => (0, vue.unref)(set)(__props.field.key, $event.target.value))
					}, null, 44, _hoisted_65)),
					__props.field.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_66, [(0, vue.createVNode)(_sfc_main$9, { text: __props.field.desc }, null, 8, ["text"])])) : (0, vue.createCommentVNode)("", true)
				])) : "link" === __props.field.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_67, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.field.text) + " ", 1), (0, vue.createElementVNode)("a", {
					href: __props.field.url,
					target: __props.field.external ? "_blank" : void 0,
					rel: __props.field.external ? "noopener" : void 0
				}, (0, vue.toDisplayString)(__props.field.link_text), 9, _hoisted_68)])) : (0, vue.createCommentVNode)("", true);
			};
		}
	};
	// src/vue/admin-settings/components/SettingsSection.vue
	var _hoisted_1$7 = { class: "sl-te-split" };
	var _hoisted_2$7 = { class: "sl-te-split-l" };
	var _hoisted_3$6 = { class: "sl-st-split-t" };
	var _hoisted_4$5 = { class: "sl-te-st-t" };
	var _hoisted_5$5 = [
		"href",
		"title",
		"aria-label"
	];
	var _hoisted_6$5 = {
		key: 1,
		class: "sl-te-badge is-info"
	};
	var _hoisted_7$5 = {
		key: 0,
		class: "sl-te-st-d"
	};
	var _hoisted_8$5 = { class: "sl-te-fields" };
	var _hoisted_9$5 = {
		key: 0,
		class: "sl-st-lic"
	};
	var _hoisted_10$5 = { class: "sl-st-lict" };
	var _hoisted_11$5 = ["href"];
	var _hoisted_12$5 = {
		key: 0,
		class: "sl-te-frow"
	};
	var _hoisted_13$5 = {
		key: 2,
		class: "sl-te-hint"
	};
	var _sfc_main$7 = {
		__name: "SettingsSection",
		props: { section: {
			type: Object,
			required: true
		} },
		setup(__props) {
			/**
			* A label-left section of a settings panel (board 12): title, "?" docs link, description, fields.
			* Fields marked `half` that follow each other share a row, two at a time (date + time formats, the colours).
			*/
			const props = __props;
			const s = getSettingsStrings();
			const { isShown } = useSettings();
			const rows = (0, vue.computed)(() => {
				const out = [];
				(props.section.fields || []).filter((field) => !field.hidden && isShown(field)).forEach((field) => {
					const last = out[out.length - 1];
					if (field.half && last && last[0].half && last.length < 2) last.push(field);
					else out.push([field]);
				});
				return out;
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$7, [(0, vue.createElementVNode)("div", _hoisted_2$7, [(0, vue.createElementVNode)("span", _hoisted_3$6, [
					(0, vue.createElementVNode)("span", _hoisted_4$5, (0, vue.toDisplayString)(__props.section.label), 1),
					__props.section.doc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
						key: 0,
						class: "sl-st-doc",
						href: __props.section.doc,
						target: "_blank",
						rel: "noopener",
						title: (0, vue.unref)(s).documentation,
						"aria-label": (0, vue.unref)(s).docsFor(__props.section.label)
					}, "?", 8, _hoisted_5$5)) : (0, vue.createCommentVNode)("", true),
					__props.section.locked ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_6$5, "PRO")) : (0, vue.createCommentVNode)("", true)
				]), __props.section.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_7$5, (0, vue.toDisplayString)(__props.section.desc), 1)) : (0, vue.createCommentVNode)("", true)]), (0, vue.createElementVNode)("div", _hoisted_8$5, [__props.section.locked ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_9$5, [(0, vue.createElementVNode)("span", _hoisted_10$5, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(s).lockedTitle(__props.section.label, __props.section.count)), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).lockedText), 1)]), (0, vue.unref)(license).activateUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
					key: 0,
					class: "button",
					href: (0, vue.unref)(license).activateUrl
				}, (0, vue.toDisplayString)((0, vue.unref)(s).activate), 9, _hoisted_11$5)) : (0, vue.createCommentVNode)("", true)])) : (0, vue.renderSlot)(_ctx.$slots, "default", { key: 1 }, () => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (row, index) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: index }, [row.length > 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_12$5, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(row, (field) => {
						return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$8, {
							key: field.key,
							field
						}, null, 8, ["field"]);
					}), 128))])) : ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$8, {
						key: 1,
						field: row[0]
					}, null, 8, ["field"])), row[0].row_desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_13$5, [(0, vue.createVNode)(_sfc_main$9, { text: row[0].row_desc }, null, 8, ["text"])])) : (0, vue.createCommentVNode)("", true)], 64);
				}), 128))])])]);
			};
		}
	};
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
	var _hoisted_1$6 = ["width", "height"];
	var _hoisted_2$6 = ["d"];
	var _sfc_main$6 = {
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
				}, [(0, vue.createElementVNode)("path", { d: path.value }, null, 8, _hoisted_2$6)], 8, _hoisted_1$6);
			};
		}
	};
	// src/vue/admin-settings/components/SearchResults.vue
	var _hoisted_1$5 = { class: "sl-te-card" };
	var _hoisted_2$5 = { class: "sl-te-ch" };
	var _hoisted_3$5 = { class: "sl-st-ph" };
	var _hoisted_4$4 = { class: "sl-st-pd" };
	var _hoisted_5$4 = { class: "sl-st-res" };
	var _hoisted_6$4 = { class: "sl-st-rg" };
	var _hoisted_7$4 = { class: "sl-st-rgi" };
	var _hoisted_8$4 = { class: "sl-st-rgp" };
	var _hoisted_9$4 = ["href", "onClick"];
	var _hoisted_10$4 = { class: "sl-st-rl" };
	var _hoisted_11$4 = { class: "sl-st-rv" };
	var _hoisted_12$4 = [
		"value",
		"aria-label",
		"onInput"
	];
	var _hoisted_13$4 = [
		"title",
		"aria-label",
		"onClick"
	];
	var _hoisted_14$4 = {
		key: 1,
		class: "sl-st-rr is-panel"
	};
	var _hoisted_15$4 = { class: "sl-st-rl" };
	var _hoisted_16$4 = {
		key: 2,
		class: "sl-st-rr"
	};
	var _hoisted_17$4 = {
		key: 0,
		class: "sl-st-rnone"
	};
	var _hoisted_18$4 = { class: "sl-st-rsum" };
	var _sfc_main$5 = {
		__name: "SearchResults",
		props: { groups: {
			type: Array,
			required: true
		} },
		emits: ["open"],
		setup(__props, { emit: __emit }) {
			/**
			* Search results (board 12, search "date"): the matching settings and texts by panel › section,
			* each editable right here and saved with the one Save like any other change. The matching
			* lives in settingsSearch.js.
			*/
			const emit = __emit;
			const s = getSettingsStrings();
			const { get, saved, set } = useSettings();
			const filled = (value) => "" !== String(value ?? "").trim();
			/**
			* As on Text and Labels: emptying a text that had nothing stored puts it back to "not stored".
			*
			* @param {Object} field Text field.
			* @param {string} value New text.
			*/
			function writeText(field, value) {
				set(field.key, "" === value && !filled(saved(field.key)) ? saved(field.key) : value);
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$5, [
					(0, vue.createElementVNode)("div", _hoisted_2$5, [_cache[0] || (_cache[0] = (0, vue.createElementVNode)("span", { class: "sl-te-ci" }, [(0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-search",
						"aria-hidden": "true"
					})], -1)), (0, vue.createElementVNode)("div", _hoisted_3$5, [(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(s).searchTitle), 1), (0, vue.createElementVNode)("p", _hoisted_4$4, (0, vue.toDisplayString)((0, vue.unref)(s).searchDesc), 1)])]),
					(0, vue.createElementVNode)("div", _hoisted_5$4, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.groups, (group) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: group.id,
							class: "sl-st-rgw"
						}, [(0, vue.createElementVNode)("div", _hoisted_6$4, [
							(0, vue.createElementVNode)("span", _hoisted_7$4, [(0, vue.createVNode)(_sfc_main$6, {
								name: group.icon,
								size: 16
							}, null, 8, ["name"])]),
							(0, vue.createElementVNode)("span", _hoisted_8$4, (0, vue.toDisplayString)(group.path), 1),
							(0, vue.createElementVNode)("a", {
								href: "#" + group.panel,
								onClick: (0, vue.withModifiers)(($event) => emit("open", group.panel), ["prevent"])
							}, (0, vue.toDisplayString)((0, vue.unref)(s).openPanel(group.panelLabel)), 9, _hoisted_9$4)
						]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(group.rows, (row) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: row.key }, ["text" === row.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 0,
								class: (0, vue.normalizeClass)(["sl-st-rr is-text", { "is-ch": filled((0, vue.unref)(get)(row.field.key)) }])
							}, [(0, vue.createElementVNode)("span", _hoisted_10$4, [(0, vue.createElementVNode)("b", null, [(0, vue.createVNode)(_sfc_main$9, { text: row.field.label }, null, 8, ["text"])]), (0, vue.createElementVNode)("span", null, [(0, vue.createVNode)(_sfc_main$9, { text: row.field.where }, null, 8, ["text"])])]), (0, vue.createElementVNode)("span", _hoisted_11$4, [(0, vue.createElementVNode)("input", {
								type: "text",
								value: (0, vue.unref)(get)(row.field.key),
								"aria-label": (0, vue.unref)(s).yourTextFor(row.field.label, row.field.where),
								onInput: ($event) => writeText(row.field, $event.target.value)
							}, null, 40, _hoisted_12$4), filled((0, vue.unref)(get)(row.field.key)) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 0,
								type: "button",
								class: "sl-st-reset",
								title: (0, vue.unref)(s).backToDefault,
								"aria-label": (0, vue.unref)(s).backToDefaultFor(row.field.label),
								onClick: ($event) => writeText(row.field, "")
							}, [..._cache[1] || (_cache[1] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-undo",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_13$4)) : (0, vue.createCommentVNode)("", true)])], 2)) : "panel" === row.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_14$4, [(0, vue.createElementVNode)("span", _hoisted_15$4, [(0, vue.createElementVNode)("b", null, [(0, vue.createVNode)(_sfc_main$9, { text: row.label }, null, 8, ["text"])]), (0, vue.createElementVNode)("span", null, [(0, vue.createVNode)(_sfc_main$9, { text: row.desc }, null, 8, ["text"])])])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_16$4, [(0, vue.createVNode)(_sfc_main$8, { field: row.field }, null, 8, ["field"])]))], 64);
						}), 128))]);
					}), 128)), !__props.groups.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_17$4, (0, vue.toDisplayString)((0, vue.unref)(s).searchNone), 1)) : (0, vue.createCommentVNode)("", true)]),
					(0, vue.createElementVNode)("p", _hoisted_18$4, (0, vue.toDisplayString)((0, vue.unref)(s).searchFoot), 1)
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
	// src/vue/admin-settings/components/CustomFieldList.vue
	var _hoisted_1$4 = { class: "sl-st-cfw" };
	var _hoisted_2$4 = ["aria-label"];
	var _hoisted_3$4 = { class: "sl-ss-nm" };
	var _hoisted_4$3 = { class: "sl-ss-nmt" };
	var _hoisted_5$3 = { class: "sl-ss-act" };
	var _hoisted_6$3 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_7$3 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_8$3 = { class: "sl-ss-ren" };
	var _hoisted_9$3 = ["for"];
	var _hoisted_10$3 = ["id", "onKeydown"];
	var _hoisted_11$3 = { class: "sl-ss-act is-on" };
	var _hoisted_12$3 = ["disabled"];
	var _hoisted_13$3 = {
		key: 1,
		class: "sl-te-hint sl-st-cfchk",
		"aria-live": "polite"
	};
	var _hoisted_14$3 = {
		key: 2,
		class: "sl-st-warn",
		role: "alert"
	};
	var _hoisted_15$3 = { class: "sl-st-wa" };
	var _hoisted_16$3 = { class: "sl-st-cfadd" };
	var _hoisted_17$3 = ["for"];
	var _hoisted_18$3 = [
		"id",
		"placeholder",
		"onKeydown"
	];
	var _hoisted_19$3 = {
		key: 3,
		class: "sl-st-err",
		role: "alert"
	};
	var _sfc_main$4 = {
		__name: "CustomFieldList",
		props: { field: {
			type: Object,
			required: true
		} },
		setup(__props, { expose: __expose }) {
			/**
			* One entity's custom fields (board 12b, Custom Fields): drag order, inline rename, remove, add.
			* The stored value is a list of field names - a player's value is saved under the name, so a rename
			* leaves the old values under the old one: renaming a saved name first counts them and warns.
			*/
			const props = __props;
			const s = getSettingsStrings();
			const { get, saved, set } = useSettings();
			const pending = (0, vue.ref)(null);
			let uid = 0;
			const items = (0, vue.ref)([]);
			const addName = (0, vue.ref)("");
			const addError = (0, vue.ref)("");
			const renIndex = (0, vue.ref)(-1);
			const renName = (0, vue.ref)("");
			const renInput = (0, vue.ref)(null);
			const addInput = (0, vue.ref)(null);
			const inputId = (0, vue.computed)(() => "sl-st-" + props.field.key);
			const stored = (0, vue.computed)(() => {
				const value = get(props.field.key);
				return Array.isArray(value) ? value.map(String) : [];
			});
			(0, vue.watch)(stored, (names) => {
				if (JSON.stringify(names) !== JSON.stringify(items.value.map((item) => item.name))) items.value = names.map((name) => ({
					uid: ++uid,
					name
				}));
			}, { immediate: true });
			function commit() {
				set(props.field.key, items.value.map((item) => item.name));
			}
			/**
			* @param {string} name  Field name.
			* @param {number} skip  Row index to leave out of the check (the one being renamed).
			* @returns {boolean} Another row has this name.
			*/
			function taken(name, skip = -1) {
				const lower = name.toLowerCase();
				return items.value.some((item, index) => index !== skip && item.name.toLowerCase() === lower);
			}
			function addItem() {
				const name = addName.value.trim();
				if (!name) return;
				if (taken(name)) {
					addError.value = s.duplicate(name);
					return;
				}
				items.value.push({
					uid: ++uid,
					name
				});
				addName.value = "";
				addError.value = "";
				commit();
			}
			function removeItem(index) {
				items.value.splice(index, 1);
				commit();
			}
			async function startRename(index) {
				renIndex.value = index;
				renName.value = items.value[index].name;
				await (0, vue.nextTick)();
				const input = Array.isArray(renInput.value) ? renInput.value[0] : renInput.value;
				input?.focus();
				input?.select();
			}
			async function endRename() {
				const name = renName.value.trim();
				const from = items.value[renIndex.value]?.name ?? "";
				if (name && taken(name, renIndex.value)) {
					addError.value = s.duplicate(name);
					return;
				}
				addError.value = "";
				if (!name || name === from) {
					renIndex.value = -1;
					return;
				}
				const savedNames = saved(props.field.key);
				if (!props.field.entity || !Array.isArray(savedNames) || !savedNames.map(String).includes(from)) {
					applyRename(name);
					return;
				}
				const index = renIndex.value;
				pending.value = {
					index,
					from,
					to: name,
					count: null,
					loading: true
				};
				let count = null;
				try {
					count = await fetchFieldUsage(props.field.entity, from);
				} catch (e) {
					count = null;
				}
				if (!pending.value || pending.value.index !== index) return;
				if (0 === count) {
					applyRename(name);
					return;
				}
				pending.value = {
					...pending.value,
					count,
					loading: false
				};
			}
			/**
			* Rename the row being edited ( after the warning, Rename Anyway ).
			*
			* @param {string} name New name; the pending one when not given.
			*/
			function applyRename(name) {
				const next = "string" === typeof name ? name : pending.value?.to;
				const index = pending.value ? pending.value.index : renIndex.value;
				if (next && items.value[index]) {
					items.value[index].name = next;
					commit();
				}
				pending.value = null;
				renIndex.value = -1;
			}
			function cancelRename() {
				addError.value = "";
				pending.value = null;
				renIndex.value = -1;
			}
			/** Focus the add input (the "Not used yet" card's Add Field opens a list here). */
			function focusAdd() {
				addInput.value?.focus();
			}
			__expose({ focusAdd });
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$4, [
					items.value.length ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(lo), {
						key: 0,
						modelValue: items.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => items.value = $event),
						class: "sl-ss-rows sl-st-cfrows",
						animation: 150,
						handle: ".sl-ss-drag",
						"aria-label": __props.field.label,
						onEnd: commit
					}, {
						default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(items.value, (item, index) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: item.uid,
								class: (0, vue.normalizeClass)(["sl-ss-row", { "is-ren": renIndex.value === index }])
							}, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-ss-drag",
								"aria-label": (0, vue.unref)(s).move(item.name)
							}, [..._cache[3] || (_cache[3] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-menu",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_2$4), renIndex.value !== index ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("span", _hoisted_3$4, [(0, vue.createElementVNode)("span", _hoisted_4$3, (0, vue.toDisplayString)(item.name), 1)]), (0, vue.createElementVNode)("span", _hoisted_5$3, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-ss-ib",
								"aria-label": (0, vue.unref)(s).rename(item.name),
								title: (0, vue.unref)(s).renameShort,
								onClick: ($event) => startRename(index)
							}, [..._cache[4] || (_cache[4] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-edit",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_6$3), (0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-ss-ib is-del",
								"aria-label": (0, vue.unref)(s).remove(item.name),
								title: (0, vue.unref)(s).removeShort,
								onClick: ($event) => removeItem(index)
							}, [..._cache[5] || (_cache[5] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-no-alt",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_7$3)])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("span", _hoisted_8$3, [(0, vue.createElementVNode)("label", {
								class: "screen-reader-text",
								for: inputId.value + "-ren"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).fieldName), 9, _hoisted_9$3), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: inputId.value + "-ren",
								ref_for: true,
								ref_key: "renInput",
								ref: renInput,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => renName.value = $event),
								type: "text",
								onKeydown: [(0, vue.withKeys)((0, vue.withModifiers)(endRename, ["prevent"]), ["enter"]), (0, vue.withKeys)((0, vue.withModifiers)(cancelRename, ["prevent"]), ["esc"])]
							}, null, 40, _hoisted_10$3), [[vue.vModelText, renName.value]])]), (0, vue.createElementVNode)("span", _hoisted_11$3, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button button-small button-primary",
								disabled: !!pending.value,
								onClick: endRename
							}, (0, vue.toDisplayString)((0, vue.unref)(s).done), 9, _hoisted_12$3)])], 64))], 2);
						}), 128))]),
						_: 1
					}, 8, ["modelValue", "aria-label"])) : (0, vue.createCommentVNode)("", true),
					pending.value && pending.value.loading ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_13$3, (0, vue.toDisplayString)((0, vue.unref)(s).checking), 1)) : pending.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_14$3, [_cache[6] || (_cache[6] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-warning",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createElementVNode)("div", null, [
						(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(null === pending.value.count ? (0, vue.unref)(s).renameUnknown : (0, vue.unref)(s).renameUsed(pending.value.count, __props.field.plural || __props.field.label, pending.value.from)), 1),
						(0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(s).renameWhy(pending.value.from)) + " ", 1),
						(0, vue.createElementVNode)("div", _hoisted_15$3, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-small",
							onClick: applyRename
						}, (0, vue.toDisplayString)((0, vue.unref)(s).renameAnyway), 1), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link",
							onClick: cancelRename
						}, (0, vue.toDisplayString)((0, vue.unref)(s).keepName(pending.value.from)), 1)])
					])])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_16$3, [
						(0, vue.createElementVNode)("label", {
							class: "screen-reader-text",
							for: inputId.value + "-add"
						}, (0, vue.toDisplayString)((0, vue.unref)(s).addFieldTo(__props.field.label)), 9, _hoisted_17$3),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: inputId.value + "-add",
							ref_key: "addInput",
							ref: addInput,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => addName.value = $event),
							type: "text",
							placeholder: (0, vue.unref)(s).fieldPlaceholder,
							onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(addItem, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_18$3), [[vue.vModelText, addName.value]]),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: addItem
						}, (0, vue.toDisplayString)((0, vue.unref)(s).addField), 1)
					]),
					addError.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_19$3, (0, vue.toDisplayString)(addError.value), 1)) : (0, vue.createCommentVNode)("", true)
				]);
			};
		}
	};
	// src/vue/admin-settings/components/CustomFieldsPanel.vue
	var _hoisted_1$3 = { class: "sl-st-nus" };
	var _hoisted_2$3 = { class: "sl-st-nul" };
	var _hoisted_3$3 = ["aria-label", "onClick"];
	var _sfc_main$3 = {
		__name: "CustomFieldsPanel",
		props: { panel: {
			type: Object,
			required: true
		} },
		setup(__props) {
			/**
			* Site › Custom Fields (board 12b): a section per entity that has fields, in the schema's order, and
			* one "Not used yet" card for the rest. Add Field there opens that entity's section and focuses its
			* add input; the section stays while the page is open, even emptied again.
			*/
			const props = __props;
			const s = getSettingsStrings();
			const { get } = useSettings();
			const opened = (0, vue.ref)([]);
			const listRefs = {};
			const sections = (0, vue.computed)(() => (props.panel.sections || []).filter((section) => section.fields?.[0]?.key));
			const isUsed = (section) => {
				const key = section.fields[0].key;
				const value = get(key);
				return opened.value.includes(key) || Array.isArray(value) && value.length > 0;
			};
			const usedSections = (0, vue.computed)(() => sections.value.filter(isUsed));
			const unusedSections = (0, vue.computed)(() => sections.value.filter((section) => !isUsed(section)));
			function setListRef(key, el) {
				listRefs[key] = el;
			}
			async function open(key) {
				opened.value.push(key);
				await (0, vue.nextTick)();
				listRefs[key]?.focusAdd();
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(usedSections.value, (section) => {
					return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$7, {
						key: section.fields[0].key,
						section
					}, {
						default: (0, vue.withCtx)(() => [(0, vue.createVNode)(_sfc_main$4, {
							ref_for: true,
							ref: (el) => setListRef(section.fields[0].key, el),
							field: section.fields[0]
						}, null, 8, ["field"])]),
						_: 2
					}, 1032, ["section"]);
				}), 128)), unusedSections.value.length ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$7, {
					key: 0,
					section: {
						label: (0, vue.unref)(s).notUsedYet,
						desc: (0, vue.unref)(s).notUsedHint
					}
				}, {
					default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_1$3, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(unusedSections.value, (section) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: section.fields[0].key,
							class: "sl-st-nu"
						}, [(0, vue.createElementVNode)("span", _hoisted_2$3, [(0, vue.createVNode)(_sfc_main$6, {
							name: section.icon,
							size: 20
						}, null, 8, ["name"]), (0, vue.createTextVNode)((0, vue.toDisplayString)(section.label), 1)]), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link sl-st-nua",
							"aria-label": (0, vue.unref)(s).addFieldTo(section.label),
							onClick: ($event) => open(section.fields[0].key)
						}, [_cache[0] || (_cache[0] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-plus-alt2",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).addField), 1)], 8, _hoisted_3$3)]);
					}), 128))])]),
					_: 1
				}, 8, ["section"])) : (0, vue.createCommentVNode)("", true)], 64);
			};
		}
	};
	// src/vue/admin-settings/components/TextPanel.vue
	var _hoisted_1$2 = { class: "sl-st-text" };
	var _hoisted_2$2 = { class: "sl-st-tbar" };
	var _hoisted_3$2 = ["aria-label"];
	var _hoisted_4$2 = ["aria-pressed", "onClick"];
	var _hoisted_5$2 = { class: "sl-st-tbar-r" };
	var _hoisted_6$2 = { class: "sl-st-cnt" };
	var _hoisted_7$2 = ["aria-checked"];
	var _hoisted_8$2 = ["aria-label"];
	var _hoisted_9$2 = {
		class: "sl-st-tr is-head",
		role: "row"
	};
	var _hoisted_10$2 = {
		class: "sl-st-th",
		role: "columnheader"
	};
	var _hoisted_11$2 = {
		class: "sl-st-th",
		role: "columnheader"
	};
	var _hoisted_12$2 = {
		class: "sl-st-th",
		role: "columnheader"
	};
	var _hoisted_13$2 = {
		class: "sl-st-th",
		role: "columnheader"
	};
	var _hoisted_14$2 = { class: "screen-reader-text" };
	var _hoisted_15$2 = {
		key: 0,
		class: "sl-st-tsub",
		role: "row"
	};
	var _hoisted_16$2 = { role: "cell" };
	var _hoisted_17$2 = {
		class: "sl-st-td is-d",
		role: "cell"
	};
	var _hoisted_18$2 = {
		key: 0,
		class: "sl-st-tdot",
		"aria-hidden": "true"
	};
	var _hoisted_19$2 = {
		class: "sl-st-td",
		role: "cell"
	};
	var _hoisted_20$2 = [
		"value",
		"aria-label",
		"onInput"
	];
	var _hoisted_21$2 = {
		class: "sl-st-td is-w",
		role: "cell"
	};
	var _hoisted_22$2 = {
		class: "sl-st-td is-r",
		role: "cell"
	};
	var _hoisted_23$2 = [
		"title",
		"aria-label",
		"onClick"
	];
	var _hoisted_24$1 = {
		key: 0,
		class: "sl-st-tnone"
	};
	var _hoisted_25$1 = { class: "sl-st-tfoot" };
	var _sfc_main$2 = {
		__name: "TextPanel",
		props: { panel: {
			type: Object,
			required: true
		} },
		setup(__props) {
			/**
			* Text › Text and Labels (board 12b): the public texts by group (chips with counts, "All"),
			* "Only changed" across every group, a changed mark + "back to the default" per row. The inputs
			* stay open - rewording is the job - and Tab moves down the column. An empty input saves as no
			* override, so the translated default shows again.
			*/
			const props = __props;
			const s = getSettingsStrings();
			const { get, saved, set } = useSettings();
			const sections = (0, vue.computed)(() => props.panel.sections || []);
			const total = (0, vue.computed)(() => sections.value.reduce((sum, section) => sum + section.fields.length, 0));
			const group = (0, vue.ref)(sections.value[0]?.id || "all");
			const only = (0, vue.ref)(false);
			const filled = (value) => "" !== String(value ?? "").trim();
			/** Changed = has your own text now (a reset row loses its mark at once). */
			const changed = (field) => filled(get(field.key));
			const changedCount = (0, vue.computed)(() => sections.value.reduce((sum, section) => sum + section.fields.filter(changed).length, 0));
			const chips = (0, vue.computed)(() => [{
				id: "all",
				label: s.all,
				count: total.value
			}].concat(sections.value.map((section) => ({
				id: section.id,
				label: section.label,
				count: section.fields.length
			}))));
			/**
			* Rows to draw, in blocks with a group heading where several groups show. "Only changed" keeps a
			* row that had a saved text until the next save, so a reset doesn't make it vanish mid-edit.
			*/
			const blocks = (0, vue.computed)(() => {
				if (only.value) return sections.value.map((section) => ({
					id: section.id,
					head: true,
					label: section.label,
					fields: section.fields.filter((field) => changed(field) || filled(saved(field.key)))
				})).filter((block) => block.fields.length);
				if ("all" === group.value) return sections.value.map((section) => ({
					id: section.id,
					head: true,
					label: section.label,
					fields: section.fields
				}));
				const section = sections.value.find((item) => item.id === group.value) || sections.value[0];
				return section ? [{
					id: section.id,
					head: false,
					label: section.label,
					fields: section.fields
				}] : [];
			});
			/**
			* Emptying a text that had nothing stored puts it back to "not stored", so the page isn't left
			* with an unsaved change that saves nothing.
			*
			* @param {Object} field Text field.
			* @param {string} value New text.
			*/
			function write(field, value) {
				set(field.key, "" === value && !filled(saved(field.key)) ? saved(field.key) : value);
			}
			function pick(id) {
				group.value = id;
				only.value = false;
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$2, [
					(0, vue.createElementVNode)("div", _hoisted_2$2, [(0, vue.createElementVNode)("div", {
						class: "sl-st-tgs",
						role: "group",
						"aria-label": (0, vue.unref)(s).textGroups
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(chips.value, (chip) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: chip.id,
							type: "button",
							class: (0, vue.normalizeClass)(["sl-st-tg", { "is-on": !only.value && group.value === chip.id }]),
							"aria-pressed": !only.value && group.value === chip.id ? "true" : "false",
							onClick: ($event) => pick(chip.id)
						}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(chip.label), 1), (0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(chip.count), 1)], 10, _hoisted_4$2);
					}), 128))], 8, _hoisted_3$2), (0, vue.createElementVNode)("div", _hoisted_5$2, [(0, vue.createElementVNode)("span", _hoisted_6$2, (0, vue.toDisplayString)((0, vue.unref)(s).changedOf(changedCount.value, total.value)), 1), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-te-toggle",
						role: "switch",
						"aria-checked": only.value ? "true" : "false",
						onClick: _cache[0] || (_cache[0] = ($event) => only.value = !only.value)
					}, [_cache[1] || (_cache[1] = (0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).onlyChanged), 1)], 8, _hoisted_7$2)])]),
					(0, vue.createElementVNode)("div", {
						class: "sl-st-tt",
						role: "table",
						"aria-label": (0, vue.unref)(s).textTable
					}, [
						(0, vue.createElementVNode)("div", _hoisted_9$2, [
							(0, vue.createElementVNode)("span", _hoisted_10$2, (0, vue.toDisplayString)((0, vue.unref)(s).textDefault), 1),
							(0, vue.createElementVNode)("span", _hoisted_11$2, (0, vue.toDisplayString)((0, vue.unref)(s).textYours), 1),
							(0, vue.createElementVNode)("span", _hoisted_12$2, (0, vue.toDisplayString)((0, vue.unref)(s).textWhere), 1),
							(0, vue.createElementVNode)("span", _hoisted_13$2, [(0, vue.createElementVNode)("span", _hoisted_14$2, (0, vue.toDisplayString)((0, vue.unref)(s).textReset), 1)])
						]),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(blocks.value, (block) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: block.id }, [block.head ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_15$2, [(0, vue.createElementVNode)("span", _hoisted_16$2, (0, vue.toDisplayString)(block.label), 1)])) : (0, vue.createCommentVNode)("", true), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(block.fields, (field) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: field.key,
									class: (0, vue.normalizeClass)(["sl-st-tr", { "is-ch": changed(field) }]),
									role: "row"
								}, [
									(0, vue.createElementVNode)("span", _hoisted_17$2, [changed(field) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_18$2)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(field.label), 1)]),
									(0, vue.createElementVNode)("span", _hoisted_19$2, [(0, vue.createElementVNode)("input", {
										type: "text",
										class: (0, vue.normalizeClass)({ "is-ch": changed(field) }),
										value: (0, vue.unref)(get)(field.key),
										"aria-label": (0, vue.unref)(s).yourTextFor(field.label, field.where),
										onInput: ($event) => write(field, $event.target.value)
									}, null, 42, _hoisted_20$2)]),
									(0, vue.createElementVNode)("span", _hoisted_21$2, (0, vue.toDisplayString)(field.where), 1),
									(0, vue.createElementVNode)("span", _hoisted_22$2, [changed(field) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
										key: 0,
										type: "button",
										class: "sl-st-reset",
										title: (0, vue.unref)(s).backToDefault,
										"aria-label": (0, vue.unref)(s).backToDefaultFor(field.label),
										onClick: ($event) => write(field, "")
									}, [..._cache[2] || (_cache[2] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-undo",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_23$2)) : (0, vue.createCommentVNode)("", true)])
								], 2);
							}), 128))], 64);
						}), 128)),
						!blocks.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_24$1, (0, vue.toDisplayString)((0, vue.unref)(s).noChangedTexts), 1)) : (0, vue.createCommentVNode)("", true)
					], 8, _hoisted_8$2),
					(0, vue.createElementVNode)("p", _hoisted_25$1, (0, vue.toDisplayString)((0, vue.unref)(s).textFoot), 1)
				]);
			};
		}
	};
	// src/vue/admin-settings/components/ArchivesPanel.vue
	var _hoisted_1$1 = { class: "sl-st-archw" };
	var _hoisted_2$1 = ["aria-label"];
	var _hoisted_3$1 = {
		class: "sl-st-arow is-h",
		role: "row"
	};
	var _hoisted_4$1 = {
		role: "columnheader",
		class: "sl-st-ac is-i"
	};
	var _hoisted_5$1 = { class: "screen-reader-text" };
	var _hoisted_6$1 = {
		role: "columnheader",
		class: "sl-st-ac is-n"
	};
	var _hoisted_7$1 = {
		role: "columnheader",
		class: "sl-st-ac"
	};
	var _hoisted_8$1 = {
		role: "columnheader",
		class: "sl-st-ac"
	};
	var _hoisted_9$1 = {
		role: "columnheader",
		class: "sl-st-ac"
	};
	var _hoisted_10$1 = {
		role: "cell",
		class: "sl-st-ac is-i"
	};
	var _hoisted_11$1 = {
		role: "cell",
		class: "sl-st-ac is-n"
	};
	var _hoisted_12$1 = {
		role: "cell",
		class: "sl-st-ac"
	};
	var _hoisted_13$1 = ["for"];
	var _hoisted_14$1 = [
		"id",
		"value",
		"placeholder",
		"aria-describedby",
		"aria-invalid",
		"onInput"
	];
	var _hoisted_15$1 = {
		role: "cell",
		class: "sl-st-ac"
	};
	var _hoisted_16$1 = { class: "sl-st-url" };
	var _hoisted_17$1 = {
		key: 0,
		class: "sl-st-urla"
	};
	var _hoisted_18$1 = {
		key: 1,
		class: "sl-st-urlo"
	};
	var _hoisted_19$1 = {
		role: "cell",
		class: "sl-st-ac"
	};
	var _hoisted_20$1 = [
		"aria-checked",
		"aria-label",
		"onClick"
	];
	var _hoisted_21$1 = ["id"];
	var _hoisted_22$1 = {
		key: 0,
		class: "sl-st-note is-warn"
	};
	var _hoisted_23$1 = { class: "sl-st-note" };
	var _sfc_main$1 = {
		__name: "ArchivesPanel",
		props: { panel: {
			type: Object,
			required: true
		} },
		setup(__props) {
			/**
			* Site › Archives and URLs (board 12b): per page type its URL base, the addresses it gives (a real
			* page of that type + the archive), and the archive switch. Save drops the rewrite rules, so the
			* new addresses work from the next request on (Sports_Leagues_REST_Settings::save_settings()).
			*
			* The schema hands one section with 2 fields per type: `permalink_{entity}` and
			* `post_type_archives__{entity}`, both carrying `entity`.
			*/
			const props = __props;
			const s = getSettingsStrings();
			const { get, saved, set, isOn, setOn } = useSettings();
			const fields = (0, vue.computed)(() => props.panel.sections?.[0]?.fields || []);
			/**
			* A path on this site: the folder + permalink front, then the parts, with the site's trailing slash.
			*
			* @param {...string} parts Path parts.
			* @return {string} Path.
			*/
			function path(...parts) {
				return archives.prefix + parts.filter(Boolean).join("/") + (archives.trailing ? "/" : "");
			}
			const rows = (0, vue.computed)(() => {
				const list = [];
				fields.value.filter((field) => "permalink" === field.type).forEach((baseField) => {
					const entity = baseField.entity;
					const archiveField = fields.value.find((field) => "toggle" === field.type && field.entity === entity);
					const typed = String(get(baseField.key) ?? "");
					list.push({
						entity,
						label: baseField.label,
						plural: archiveField?.plural || baseField.label,
						baseKey: baseField.key,
						archiveField,
						typed,
						changed: typed !== String(saved(baseField.key) ?? entity),
						base: (typed || entity).replace(/^\/+|\/+$/g, ""),
						on: archiveField ? isOn(archiveField) : false
					});
				});
				return list.map((row) => {
					const other = row.changed ? list.find((item) => item !== row && item.base.toLowerCase() === row.base.toLowerCase()) : null;
					return {
						...row,
						page: path(row.base, archives.slugs?.[row.entity] || "…"),
						archive: path(row.base),
						clash: other ? other.label : ""
					};
				});
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [
					(0, vue.createElementVNode)("div", _hoisted_1$1, [(0, vue.createElementVNode)("div", {
						class: "sl-st-arch",
						role: "table",
						"aria-label": __props.panel.label
					}, [(0, vue.createElementVNode)("div", _hoisted_3$1, [
						(0, vue.createElementVNode)("span", _hoisted_4$1, [(0, vue.createElementVNode)("span", _hoisted_5$1, (0, vue.toDisplayString)((0, vue.unref)(s).item), 1)]),
						(0, vue.createElementVNode)("span", _hoisted_6$1, (0, vue.toDisplayString)((0, vue.unref)(s).item), 1),
						(0, vue.createElementVNode)("span", _hoisted_7$1, (0, vue.toDisplayString)((0, vue.unref)(s).urlBase), 1),
						(0, vue.createElementVNode)("span", _hoisted_8$1, (0, vue.toDisplayString)((0, vue.unref)(s).addresses), 1),
						(0, vue.createElementVNode)("span", _hoisted_9$1, (0, vue.toDisplayString)((0, vue.unref)(s).archivePage), 1)
					]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (row) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: row.entity,
							class: "sl-st-arow",
							role: "row"
						}, [
							(0, vue.createElementVNode)("span", _hoisted_10$1, [(0, vue.createVNode)(_sfc_main$6, {
								name: row.entity,
								size: 20
							}, null, 8, ["name"])]),
							(0, vue.createElementVNode)("span", _hoisted_11$1, (0, vue.toDisplayString)(row.label), 1),
							(0, vue.createElementVNode)("span", _hoisted_12$1, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-st-urlb", { "is-err": row.clash }]) }, [
								_cache[0] || (_cache[0] = (0, vue.createElementVNode)("span", { "aria-hidden": "true" }, "/", -1)),
								(0, vue.createElementVNode)("label", {
									class: "screen-reader-text",
									for: "sl-st-base-" + row.entity
								}, (0, vue.toDisplayString)((0, vue.unref)(s).urlBaseFor(row.label)), 9, _hoisted_13$1),
								(0, vue.createElementVNode)("input", {
									id: "sl-st-base-" + row.entity,
									type: "text",
									value: row.typed,
									placeholder: row.entity,
									"aria-describedby": row.clash ? "sl-st-clash-" + row.entity : void 0,
									"aria-invalid": row.clash ? "true" : void 0,
									spellcheck: "false",
									autocomplete: "off",
									onInput: ($event) => (0, vue.unref)(set)(row.baseKey, $event.target.value.trim())
								}, null, 40, _hoisted_14$1)
							], 2)]),
							(0, vue.createElementVNode)("span", _hoisted_15$1, [(0, vue.createElementVNode)("span", _hoisted_16$1, [(0, vue.createElementVNode)("span", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).page) + " ", 1), (0, vue.createElementVNode)("code", null, (0, vue.toDisplayString)(row.page), 1)]), row.on ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_17$1, [
								(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).archive) + " ", 1),
								(0, vue.createElementVNode)("code", null, (0, vue.toDisplayString)(row.archive), 1),
								(0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(s).listsAll(row.plural)), 1)
							])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_18$1, (0, vue.toDisplayString)((0, vue.unref)(s).noArchive), 1))])]),
							(0, vue.createElementVNode)("span", _hoisted_19$1, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-toggle",
								role: "switch",
								"aria-checked": row.on ? "true" : "false",
								"aria-label": (0, vue.unref)(s).archiveFor(row.plural),
								onClick: ($event) => (0, vue.unref)(setOn)(row.archiveField, !row.on)
							}, [_cache[1] || (_cache[1] = (0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(row.on ? (0, vue.unref)(s).on : (0, vue.unref)(s).off), 1)], 8, _hoisted_20$1)]),
							row.clash ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", {
								key: 0,
								id: "sl-st-clash-" + row.entity,
								class: "sl-te-hint sl-st-bad sl-st-aerr",
								role: "alert"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).baseTaken(row.clash)), 9, _hoisted_21$1)) : (0, vue.createCommentVNode)("", true)
						]);
					}), 128))], 8, _hoisted_2$1)]),
					(0, vue.unref)(archives).plain ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_22$1, [_cache[2] || (_cache[2] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-warning",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).archivesPlain), 1)])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_23$1, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-info-outline",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).archivesNote) + " " + (0, vue.toDisplayString)((0, vue.unref)(s).emptyBase), 1)])
				], 64);
			};
		}
	};
	// src/vue/admin-settings/AppSettings.vue
	var _hoisted_1 = {
		class: "sl-te sl-st",
		style: { "--sl-te-hd-h": "48px" }
	};
	var _hoisted_2 = {
		key: 0,
		class: "notice notice-info inline sl-st-moved"
	};
	var _hoisted_3 = { class: "screen-reader-text" };
	var _hoisted_4 = { class: "sl-st-bar" };
	var _hoisted_5 = {
		class: "sl-st-srch",
		role: "search"
	};
	var _hoisted_6 = {
		class: "screen-reader-text",
		for: "sl-st-q"
	};
	var _hoisted_7 = ["placeholder", "onKeydown"];
	var _hoisted_8 = ["aria-label"];
	var _hoisted_9 = {
		class: "sl-st-where",
		"aria-live": "polite"
	};
	var _hoisted_10 = { class: "sl-te-bar-r" };
	var _hoisted_11 = { class: "sl-te-saveg" };
	var _hoisted_12 = {
		key: 0,
		class: "sl-st-saveerr",
		role: "alert"
	};
	var _hoisted_13 = ["disabled"];
	var _hoisted_14 = { class: "sl-te-body" };
	var _hoisted_15 = { class: "sl-te-nav sl-st-nav" };
	var _hoisted_16 = { class: "sl-te-secw" };
	var _hoisted_17 = ["aria-label"];
	var _hoisted_18 = {
		key: 0,
		class: "sl-st-ng"
	};
	var _hoisted_19 = [
		"href",
		"aria-current",
		"onClick"
	];
	var _hoisted_20 = { class: "sl-te-sec-i" };
	var _hoisted_21 = { class: "sl-te-st" };
	var _hoisted_22 = { class: "sl-te-main" };
	var _hoisted_23 = {
		key: 1,
		class: "sl-te-card"
	};
	var _hoisted_24 = { class: "sl-te-ch" };
	var _hoisted_25 = { class: "sl-te-ci" };
	var _hoisted_26 = { class: "sl-st-ph" };
	var _hoisted_27 = {
		key: 0,
		class: "sl-st-pd"
	};
	var _hoisted_28 = ["href"];
	var _hoisted_29 = {
		key: 4,
		class: "sl-st-teaser"
	};
	var _hoisted_30 = ["href"];
	var _sfc_main = {
		__name: "AppSettings",
		setup(__props) {
			/**
			* Sports Leagues › Settings (boards 12 / 12b, 0.15.0 Phase 5c): grouped left nav of panels, one
			* card per panel with label-left sections, a sticky bar with the save state and one Save.
			* The current panel lives in the URL hash (`#general`), so old links and reloads land on it.
			*/
			const s = getSettingsStrings();
			const { dirty, saving, error, save, get, isShown } = useSettings();
			const query = (0, vue.ref)("");
			const words = (0, vue.computed)(() => queryWords(query.value));
			const searching = (0, vue.computed)(() => words.value.length > 0);
			const results = (0, vue.computed)(() => searchSettings(words.value, isShown));
			(0, vue.provide)("slSearchWords", (0, vue.computed)(() => searching.value ? words.value : []));
			function clearSearch() {
				query.value = "";
			}
			const panelKeys = Object.keys(schema);
			const showMoved = (0, vue.ref)(movedNotice);
			function hideMoved() {
				showMoved.value = false;
				dismissMovedNotice();
			}
			/** Nav rows: a group heading, then its panels, in the groups' order. Empty groups are left out. */
			const nav = (0, vue.computed)(() => {
				const rows = [];
				Object.keys(groups$1).forEach((group) => {
					const items = panelKeys.filter((key) => schema[key].group === group);
					if (!items.length) return;
					rows.push({
						key: "g-" + group,
						head: true,
						label: groups$1[group]
					});
					items.forEach((key) => {
						rows.push({
							key,
							head: false,
							label: schema[key].label,
							icon: schema[key].icon,
							count: count(key)
						});
					});
				});
				return rows;
			});
			/**
			* The nav's right-hand number: how many custom fields the site has.
			*
			* @param {string} key Panel key.
			* @returns {string} Count or ''.
			*/
			function count(key) {
				if ("custom_fields" !== schema[key].layout) return "";
				const total = (schema[key].sections || []).reduce((sum, section) => {
					const value = get(section.fields?.[0]?.key);
					return sum + (Array.isArray(value) ? value.length : 0);
				}, 0);
				return total ? String(total) : "";
			}
			const fromHash = () => {
				const hash = window.location.hash.replace("#", "");
				return panelKeys.includes(hash) ? hash : panelKeys[0];
			};
			const current = (0, vue.ref)(fromHash());
			const panel = (0, vue.computed)(() => schema[current.value]);
			function pick(key) {
				query.value = "";
				current.value = key;
				window.history.replaceState(null, "", "#" + key);
			}
			function onHashChange() {
				query.value = "";
				current.value = fromHash();
			}
			function onBeforeUnload(event) {
				if (dirty.value) {
					event.preventDefault();
					event.returnValue = s.leave;
				}
			}
			(0, vue.onMounted)(() => {
				document.body.classList.add("sl-te-active");
				window.addEventListener("hashchange", onHashChange);
				window.addEventListener("beforeunload", onBeforeUnload);
			});
			(0, vue.onBeforeUnmount)(() => {
				window.removeEventListener("hashchange", onHashChange);
				window.removeEventListener("beforeunload", onBeforeUnload);
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1, [
					showMoved.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_2, [(0, vue.createElementVNode)("p", null, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(s).movedTitle), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(schema).megamenu ? (0, vue.unref)(s).movedTextMenu : (0, vue.unref)(s).movedText), 1)]), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "notice-dismiss",
						onClick: hideMoved
					}, [(0, vue.createElementVNode)("span", _hoisted_3, (0, vue.toDisplayString)((0, vue.unref)(s).dismiss), 1)])])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_4, [
						(0, vue.createElementVNode)("div", _hoisted_5, [
							_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-search",
								"aria-hidden": "true"
							}, null, -1)),
							(0, vue.createElementVNode)("label", _hoisted_6, (0, vue.toDisplayString)((0, vue.unref)(s).searchLabel), 1),
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: "sl-st-q",
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => query.value = $event),
								type: "search",
								placeholder: (0, vue.unref)(s).searchLabel,
								autocomplete: "off",
								spellcheck: "false",
								onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(clearSearch, ["prevent"]), ["esc"])
							}, null, 40, _hoisted_7), [[vue.vModelText, query.value]]),
							query.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 0,
								type: "button",
								class: "sl-st-srchx",
								"aria-label": (0, vue.unref)(s).searchClear,
								onClick: clearSearch
							}, [..._cache[2] || (_cache[2] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-no-alt",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_8)) : (0, vue.createCommentVNode)("", true)
						]),
						(0, vue.createElementVNode)("span", _hoisted_9, (0, vue.toDisplayString)(searching.value ? (0, vue.unref)(s).searchCount(results.value.count, query.value.trim()) : ""), 1),
						(0, vue.createElementVNode)("div", _hoisted_10, [(0, vue.createElementVNode)("div", _hoisted_11, [(0, vue.unref)(error) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_12, (0, vue.toDisplayString)("error" === (0, vue.unref)(error) ? (0, vue.unref)(s).saveError : (0, vue.unref)(error)), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 1,
							class: (0, vue.normalizeClass)(["sl-te-save", { "is-saved": !(0, vue.unref)(dirty) }])
						}, [_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", {
							class: "sl-te-dot",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(dirty) ? (0, vue.unref)(s).unsaved : (0, vue.unref)(s).allSaved), 1)], 2)), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							disabled: (0, vue.unref)(saving),
							onClick: _cache[1] || (_cache[1] = (...args) => (0, vue.unref)(save) && (0, vue.unref)(save)(...args))
						}, (0, vue.toDisplayString)((0, vue.unref)(saving) ? (0, vue.unref)(s).saving : (0, vue.unref)(s).save), 9, _hoisted_13)])])
					]),
					(0, vue.createElementVNode)("div", _hoisted_14, [(0, vue.createElementVNode)("div", _hoisted_15, [(0, vue.createElementVNode)("div", _hoisted_16, [(0, vue.createElementVNode)("nav", {
						class: "sl-te-secs",
						"aria-label": (0, vue.unref)(s).panels
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(nav.value, (item) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: item.key }, [item.head ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_18, (0, vue.toDisplayString)(item.label), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
							key: 1,
							href: "#" + item.key,
							class: (0, vue.normalizeClass)(["sl-te-sec", { "is-current": !searching.value && current.value === item.key }]),
							"aria-current": !searching.value && current.value === item.key ? "page" : void 0,
							onClick: (0, vue.withModifiers)(($event) => pick(item.key), ["prevent"])
						}, [
							(0, vue.createElementVNode)("span", _hoisted_20, [(0, vue.createVNode)(_sfc_main$6, {
								name: item.icon,
								size: 20
							}, null, 8, ["name"])]),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(item.label), 1),
							(0, vue.createElementVNode)("span", _hoisted_21, (0, vue.toDisplayString)(item.count), 1)
						], 10, _hoisted_19))], 64);
					}), 128))], 8, _hoisted_17)])]), (0, vue.createElementVNode)("div", _hoisted_22, [searching.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$5, {
						key: 0,
						groups: results.value.groups,
						onOpen: pick
					}, null, 8, ["groups"])) : panel.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_23, [
						(0, vue.createElementVNode)("div", _hoisted_24, [(0, vue.createElementVNode)("span", _hoisted_25, [(0, vue.createVNode)(_sfc_main$6, {
							name: panel.value.icon,
							size: 20
						}, null, 8, ["name"])]), (0, vue.createElementVNode)("div", _hoisted_26, [(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(panel.value.label), 1), panel.value.desc ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_27, [(0, vue.createTextVNode)((0, vue.toDisplayString)(panel.value.desc) + " ", 1), panel.value.desc_link ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(panel.value.desc_link.text) + " ", 1), (0, vue.createElementVNode)("a", { href: panel.value.desc_link.url }, (0, vue.toDisplayString)(panel.value.desc_link.link_text), 9, _hoisted_28)], 64)) : (0, vue.createCommentVNode)("", true)])) : (0, vue.createCommentVNode)("", true)])]),
						"custom_fields" === panel.value.layout ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$3, {
							key: 0,
							panel: panel.value
						}, null, 8, ["panel"])) : "archives" === panel.value.layout ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$1, {
							key: 1,
							panel: panel.value
						}, null, 8, ["panel"])) : "text" === panel.value.layout ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$2, {
							key: current.value,
							panel: panel.value
						}, null, 8, ["panel"])) : ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, (0, vue.renderList)(panel.value.sections, (section, index) => {
							return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$7, {
								key: current.value + index,
								section
							}, null, 8, ["section"]);
						}), 128)),
						panel.value.teaser ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_29, [
							_cache[5] || (_cache[5] = (0, vue.createElementVNode)("span", { class: "sl-te-badge is-info" }, "PRO", -1)),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(panel.value.teaser), 1),
							(0, vue.unref)(license).upgradeUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
								key: 0,
								href: (0, vue.unref)(license).upgradeUrl,
								target: "_blank",
								rel: "noopener"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).seeIncluded), 9, _hoisted_30)) : (0, vue.createCommentVNode)("", true)
						])) : (0, vue.createCommentVNode)("", true)
					])) : (0, vue.createCommentVNode)("", true)])])
				]);
			};
		}
	};
	// src/vue/admin-settings/main.js
	window.addEventListener("DOMContentLoaded", () => {
		if (document.getElementById("sl-settings-app")) (0, vue.createApp)(_sfc_main).mount("#sl-settings-app");
	});
});
})();
