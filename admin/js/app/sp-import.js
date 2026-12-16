(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = ".sl-spi .sl-spi-lead{color:#3c434a;max-width:760px;margin:4px 0 16px;font-size:14px;line-height:1.5}.sl-spi-wrap,.sl-spi-stack{flex-direction:column;gap:16px;max-width:960px;display:flex}.sl-spi-wrap .notice.inline,.sl-spi-m0,.sl-spi-box{margin:0}.sl-spi-inside{margin:0!important;padding:20px!important}.sl-spi-loading{color:#3c434a;align-items:center;gap:8px;margin:0;font-size:13px;display:flex}.sl-spi-loading .spinner,.sl-spi-spin.spinner{float:none;margin:0}.sl-spi-steps{flex-wrap:wrap;gap:4px 0;margin:0;padding:0;list-style:none;display:flex}.sl-spi-steps li{color:#646970;align-items:center;gap:8px;margin:0;padding-right:14px;font-size:13px;display:flex}.sl-spi-steps li+li:before{content:\"\";background:#949494;width:16px;height:1px;margin-right:6px}.sl-spi-steps li.is-done{color:#3c434a}.sl-spi-steps li.is-cur{color:#1d2327;font-weight:600}.sl-spi-steps .sl-spi-dot{color:#3c434a;background:#fff;border:1px solid #949494;border-radius:50%;flex:none;justify-content:center;align-items:center;width:24px;height:24px;font-size:12px;font-weight:600;display:inline-flex}.sl-spi-steps .sl-spi-dot .dashicons{width:16px;height:16px;font-size:16px}.sl-spi-steps .is-done .sl-spi-dot{color:#fff;background:#3858e9;border-color:#3858e9}.sl-spi-steps .is-cur .sl-spi-dot{color:#3858e9;border:2px solid #3858e9}.sl-spi-body{flex-direction:column;gap:24px;display:flex}.sl-spi-body.sl-spi-gap-12{gap:12px}p.sl-spi-q{color:#1d2327;margin:0;font-size:18px;font-weight:600;line-height:28px}p.sl-spi-qhint{color:#3c434a;margin:4px 0 0;font-size:13px;line-height:1.5}p.sl-spi-note{color:#50575e;margin:0;font-size:13px;line-height:1.5}.sl-spi-sec{flex-direction:column;gap:10px;display:flex}.sl-spi-sec>h3{color:#1d2327;margin:0;font-size:14px;font-weight:600;line-height:20px}.sl-spi-tiles{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;display:grid}@media (max-width:1100px){.sl-spi-tiles{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width:600px){.sl-spi-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}}.sl-spi-tile{background:#fff;border:1px solid #dcdcde;border-radius:2px;align-items:center;gap:10px;min-width:0;padding:10px;display:flex}.sl-spi-tile>div{flex-direction:column;min-width:0;display:flex}.sl-spi-tile b{color:#1d2327;font-size:18px;font-weight:600;line-height:24px}.sl-spi-tile .sl-spi-tl{color:#3c434a;font-size:13px;line-height:18px}.sl-spi-tile .sl-spi-ts{color:#646970;font-size:12px;line-height:16px}.sl-spi-itile{color:#3c434a;background:#f6f7f7;border-radius:2px;flex:none;justify-content:center;align-items:center;width:40px;height:40px;display:inline-flex}.sl-spi-not{background:#fff;border:1px solid #dcdcde;flex-direction:column;display:flex}.sl-spi-not>div{grid-template-columns:260px minmax(0,1fr);gap:16px;padding:8px 12px;font-size:13px;line-height:20px;display:grid}.sl-spi-not>div+div{border-top:1px solid #f0f0f1}.sl-spi-not b{color:#1d2327;font-weight:600}.sl-spi-not span{color:#50575e}.sl-spi-more>summary{color:#50575e;cursor:pointer;padding:2px 0;font-size:13px;line-height:20px}.sl-spi-more[open]>summary{margin-bottom:8px}.sl-spi-grp{background:#fff;border:1px solid #dcdcde}.sl-spi-grp+.sl-spi-grp{margin-top:8px}.sl-spi-grp>summary{cursor:pointer;align-items:center;gap:10px;min-height:48px;padding:0 12px;list-style:none;display:flex}.sl-spi-grp>summary::-webkit-details-marker{display:none}.sl-spi-grp>summary:after{content:\"\";color:#50575e;margin-left:8px;font-family:dashicons;font-size:16px}.sl-spi-grp>summary .dashicons{color:#50575e;width:20px;height:20px;font-size:20px}.sl-spi-grp>summary b{color:#1d2327;font-size:14px;font-weight:600}.sl-spi-grp>summary .sl-spi-gh{color:#50575e;font-size:13px}.sl-spi-grp>summary .sl-spi-badge{margin-left:auto}.sl-spi-grp[open]>summary:after{content:\"\"}.sl-spi-badge{color:#3c434a;background:#f0f0f1;border-radius:2px;align-items:center;padding:0 8px;font-size:12px;font-weight:600;line-height:20px;display:inline-flex}.sl-spi-badge.is-warn{color:#614200;background:#fcf9e8}.sl-spi-frows{border-top:1px solid #f0f0f1}.sl-spi-frow{color:#1e1e1e;grid-template-columns:minmax(0,1fr) 64px 132px;align-items:center;gap:12px;padding:8px 12px 8px 42px;font-size:13px;line-height:20px;display:grid}.sl-spi-frow+.sl-spi-frow{border-top:1px solid #f0f0f1}.sl-spi-frow .sl-spi-fn{flex-direction:column;display:flex}.sl-spi-frow .sl-spi-fh{color:#646970;font-size:12px;line-height:16px}.sl-spi-frow .sl-spi-fc{text-align:right;color:#1d2327;font-weight:600}.sl-spi-frow .button-link{justify-self:end;font-size:13px}.sl-spi-ex{color:#3c434a;overflow-wrap:anywhere;background:#f6f7f7;margin:0 12px 8px 42px;padding:8px 12px;font-size:13px;line-height:20px}.sl-spi-ex+.sl-spi-frow{border-top:1px solid #f0f0f1}.sl-spi-ok{color:#1e1e1e;background:#fff;border:1px solid #dcdcde;align-items:center;gap:8px;padding:12px;font-size:13px;display:flex}.sl-spi-ok .dashicons{color:#50575e}.sl-spi-vt{background:#fff;border:1px solid #dcdcde}.sl-spi-vrow{color:#1e1e1e;grid-template-columns:minmax(0,1fr) 120px 150px 240px;align-items:center;gap:12px;padding:8px 12px;font-size:13px;line-height:20px;display:grid}.sl-spi-vrow+.sl-spi-vrow,.sl-spi-vrow+.sl-spi-vex{border-top:1px solid #f0f0f1}.sl-spi-vrow.is-head{color:#1d2327;background:#f6f7f7;font-weight:600}.sl-spi-vrow>.sl-spi-n{text-align:right;font-variant-numeric:tabular-nums}@media (max-width:782px){.sl-spi-vrow{grid-template-columns:minmax(0,1fr) 72px 72px}.sl-spi-vrow>.sl-spi-r{grid-column:1/-1}.sl-spi-vrow.is-head>:last-child{display:none}}.sl-spi-r{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.sl-spi-r .button-link,.sl-spi-r .sl-spi-vlink{font-size:13px}.sl-spi-vex{color:#3c434a;overflow-wrap:anywhere;background:#f6f7f7;margin:0 12px 8px;padding:8px 12px;font-size:13px;line-height:20px;display:block}.sl-spi-vex+.sl-spi-vrow{border-top:1px solid #f0f0f1}.sl-spi-vreason{display:block}.sl-spi-vreason b{color:#1d2327;font-weight:600}.sl-spi-checks{flex-direction:column;gap:8px;display:flex}.sl-spi-check{color:#1e1e1e;overflow-wrap:anywhere;background:#fff;border:1px solid #dcdcde;grid-template-columns:24px minmax(0,1fr);gap:8px;padding:10px 12px;font-size:13px;line-height:20px;display:grid}.sl-spi-check .dashicons{color:#50575e}.sl-spi-check b{color:#1d2327;font-weight:600}.sl-spi-check .sl-spi-cd{color:#50575e;display:block}.sl-spi-vst{border-top:1px solid #f0f0f1;margin-top:8px;padding-top:8px;display:block}.sl-spi-vst-h{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.sl-spi-vwhy{color:#50575e;padding-left:16px;display:block}.sl-spi-opts{background:#fff;border:1px solid #dcdcde;flex-direction:column;display:flex}.sl-spi-opt{grid-template-columns:40px minmax(0,1fr);align-items:start;gap:12px;padding:14px 12px;display:grid}.sl-spi-opt+.sl-spi-opt{border-top:1px solid #f0f0f1}.sl-spi-opt>div{flex-direction:column;gap:2px;font-size:13px;line-height:20px;display:flex}.sl-spi-opt b{color:#1d2327;font-size:14px;font-weight:600}.sl-spi-opt span{color:#50575e}.sl-spi-opt .sl-spi-why{color:#646970;font-size:12px;line-height:16px}.sl-spi-sum{grid-template-columns:140px minmax(0,1fr);gap:8px 16px;margin:0;padding:0;font-size:13px;display:grid}.sl-spi-sum dt{color:#646970}.sl-spi-sum dd{color:#1d2327;margin:0}.sl-spi-total{flex-direction:column;gap:6px;display:flex}.sl-spi-total span{color:#3c434a;font-size:13px}.sl-spi-prog{background:#f0f0f1;border-radius:2px;height:6px;overflow:hidden}.sl-spi-prog>i{background:#3858e9;height:100%;transition:width .3s;display:block}.sl-spi-irows{background:#fff;border:1px solid #dcdcde;flex-direction:column;display:flex}.sl-spi-irow{color:#1e1e1e;grid-template-columns:24px minmax(0,1fr) minmax(0,300px) 120px;align-items:center;gap:12px;padding:8px 12px;font-size:13px;line-height:20px;display:grid}.sl-spi-irow+.sl-spi-irow{border-top:1px solid #f0f0f1}.sl-spi-irow .sl-spi-ic{color:#50575e;width:20px;height:20px;font-size:20px}.sl-spi-irow .sl-spi-ic.is-done{color:#00694a}.sl-spi-irow .sl-spi-cnt{color:#50575e}.sl-spi-irow .sl-spi-st{justify-self:end;align-items:center;gap:8px;display:flex}.sl-spi-irow.is-cur{background:#f0f6fc}.sl-spi-irow.is-wait{color:#646970}.sl-spi-mbar{background:#dcdcde;border-radius:2px;width:64px;height:4px;overflow:hidden}.sl-spi-mbar>i{background:#3858e9;height:100%;display:block}.sl-spi-foot{border-top:1px solid #f0f0f1;flex-wrap:wrap;align-items:center;gap:12px;padding:12px;display:flex}.sl-spi-foot .sl-spi-push{margin-left:auto}.sl-spi-foot .sl-spi-meta{color:#646970;font-size:12px}.sl-spi-stack .notice.inline{margin:0}p.sl-spi-capnote{margin-top:8px}.sl-spi-actions{flex-wrap:wrap;align-items:center;gap:12px;display:flex}.sl-spi-frow.sl-spi-frow--2{grid-template-columns:minmax(0,1fr) 64px}.sl-spi-sport{background:#fff;border:1px solid #dcdcde;border-left-width:4px;align-items:flex-start;gap:12px;padding:12px;display:flex}.sl-spi-sport.is-warn{background:#fcf9e8;border-left-color:#dba617}.sl-spi-sport.is-stop{background:#fcf0f1;border-left-color:#d63638}.sl-spi-sport-t{color:#3c434a;flex-direction:column;gap:2px;font-size:13px;line-height:20px;display:flex}.sl-spi-sport-t b{color:#1d2327;font-size:14px;font-weight:600}.sl-spi-sport-t a{margin-top:4px}.sl-spi-setup{background:#fff;border:1px solid #dcdcde;flex-direction:column;display:flex}.sl-spi-srow{grid-template-columns:150px minmax(0,1fr) 96px;align-items:start;gap:16px;padding:10px 12px;font-size:13px;line-height:20px;display:grid}.sl-spi-srow+.sl-spi-srow,.sl-spi-sdet+.sl-spi-srow{border-top:1px solid #f0f0f1}@media (max-width:600px){.sl-spi-srow{grid-template-columns:minmax(0,1fr) auto}.sl-spi-srow .sl-spi-sv{grid-area:2/1/auto/-1}}.sl-spi-sk{color:#1d2327;font-weight:600}.sl-spi-sv{color:#1e1e1e;flex-direction:column;min-width:0;display:flex}.sl-spi-ss{color:#646970;font-size:12px;line-height:16px}.sl-spi-sb{justify-self:end;align-items:center;gap:8px;display:flex}.sl-spi-sb .button-link{font-size:13px}.sl-spi-sdet{color:#3c434a;overflow-wrap:anywhere;background:#f6f7f7;margin:0 12px 10px 178px;padding:8px 12px;font-size:13px;line-height:20px}@media (max-width:600px){.sl-spi-sdet{margin-left:12px}}.sl-spi-rt{background:#fff;border:1px solid #dcdcde}.sl-spi-rrow{color:#1e1e1e;grid-template-columns:minmax(0,1fr) repeat(3,minmax(64px,110px));align-items:center;gap:12px;padding:6px 12px;font-size:13px;line-height:20px;display:grid}.sl-spi-rrow+.sl-spi-rrow{border-top:1px solid #f0f0f1}.sl-spi-rrow.is-head{color:#1d2327;background:#f6f7f7;font-weight:600}.sl-spi-rrow>.sl-spi-n{text-align:right;font-variant-numeric:tabular-nums}.sl-spi-rt--5 .sl-spi-rrow{grid-template-columns:minmax(0,1fr) repeat(4,minmax(64px,110px))}.wp-core-ui .sl-spi-switch{cursor:pointer;background:0 0;border:0;align-items:center;margin-top:2px;padding:0;display:inline-flex}.wp-core-ui .sl-spi-switch>i{background:#fff;border:1px solid #949494;border-radius:8px;flex:none;width:32px;height:16px;position:relative}.wp-core-ui .sl-spi-switch>i:after{content:\"\";background:#1e1e1e;border-radius:50%;width:12px;height:12px;position:absolute;top:1px;left:2px;transform:scale(.85)}.wp-core-ui .sl-spi-switch.is-on>i{background:#3858e9;border-color:#3858e9}.wp-core-ui .sl-spi-switch.is-on>i:after{background:#fff;left:16px;transform:none}.wp-core-ui .sl-spi-switch:focus-visible{outline-offset:2px;border-radius:8px;outline:2px solid #3858e9}.sl-spi .postbox-header{min-height:48px}.sl-spi .postbox-header .hndle{color:#1d2327;cursor:default;justify-content:flex-start;gap:8px;margin:0;padding:10px 12px;font-size:14px;font-weight:600;line-height:1.4}\n/*$vite$:1*/";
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
	// src/vue/admin-sp-import/spImportStore.js
	/**
	* Import from SportsPress wizard state (plan 2026-11-sl-sportspress-import, 9c.6c). One module-level store, the shape
	* of FL's Pinia `spImportStore` (FL 0.19.1) without Pinia: this app is the only one on its page.
	*
	* Views: `loading` -> `check` (no run yet) | `import` (an unfinished run - paused, Resume) | `rerun` (a finished run),
	* then `options` / `report`. The import loop posts one writer batch at a time on the cursor the server returns; Pause
	* stops after the batch in flight. The cursor lives in the run log, so a closed tab resumes from it.
	*/
	var config = window._slSpImport || {};
	var api = axios.create({
		baseURL: config.rest_root,
		headers: { "X-WP-Nonce": config.rest_nonce },
		timeout: 3e5
	});
	var view = (0, vue.ref)("loading");
	var options = (0, vue.ref)({
		include_sample: false,
		official_birthdays: false,
		orphan_events: true
	});
	var reportData = (0, vue.ref)(null);
	var progress = (0, vue.ref)(null);
	var reportError = (0, vue.ref)(false);
	var reportLoading = (0, vue.ref)(false);
	var running = (0, vue.ref)(false);
	var pauseRequested = (0, vue.ref)(false);
	var stopError = (0, vue.ref)("");
	var elapsedMs = (0, vue.ref)(0);
	var verifyData = (0, vue.ref)(null);
	var verifyError = (0, vue.ref)("");
	var verifyLast = (0, vue.ref)(config.verify_last || null);
	var report = (0, vue.computed)(() => reportData.value?.report || null);
	var mapping = (0, vue.computed)(() => reportData.value?.mapping || null);
	var runReport = (0, vue.computed)(() => progress.value?.report || null);
	var runFinished = (0, vue.computed)(() => !!progress.value?.finished);
	var hasRun = (0, vue.computed)(() => !!progress.value?.run_id);
	/**
	* Created / updated / skipped over all writer steps.
	*/
	var totals = (0, vue.computed)(() => {
		const out = {
			created: 0,
			updated: 0,
			unchanged: 0,
			skipped: 0
		};
		Object.values(progress.value?.steps || {}).forEach((step) => {
			out.created += step.created || 0;
			out.updated += step.updated || 0;
			out.unchanged += step.unchanged || 0;
			out.skipped += step.skipped || 0;
		});
		return out;
	});
	/**
	* Why a request failed, in words: the server's message, a timeout or an unreachable server.
	*
	* @param {object} error Axios error.
	* @param {object} s     Strings.
	* @returns {string} Reason.
	*/
	function failReason(error, s) {
		if (error?.response?.data?.message) return error.response.data.message;
		if ("ECONNABORTED" === error?.code || 504 === error?.response?.status) return s.errTimeout;
		if (!error?.response) return s.errNetwork;
		return "HTTP " + error.response.status;
	}
	async function loadReport() {
		reportError.value = false;
		reportLoading.value = true;
		try {
			const { data } = await api.get("sports-leagues/sp-import/report");
			reportData.value = data;
		} catch (e) {
			reportError.value = true;
		}
		reportLoading.value = false;
	}
	async function loadProgress() {
		try {
			const { data } = await api.get("sports-leagues/sp-import/progress");
			progress.value = data;
			return true;
		} catch (e) {
			return false;
		}
	}
	/**
	* Page open: pick the view from the run log.
	*/
	async function init() {
		await loadProgress();
		if (hasRun.value && !runFinished.value) {
			options.value = Object.assign({}, options.value, progress.value.options || {});
			view.value = "import";
			loadReport();
		} else if (hasRun.value) view.value = "rerun";
		else {
			view.value = "check";
			loadReport();
		}
	}
	function goCheck() {
		view.value = "check";
		if (!reportData.value) loadReport();
	}
	function goOptions() {
		view.value = "options";
	}
	function goReport() {
		view.value = "report";
	}
	/**
	* Read SportsPress again and compare it with what Sports Leagues holds (writes nothing on the server).
	*
	* @param {object} s Strings (failure reasons).
	*/
	async function loadVerify(s) {
		verifyData.value = null;
		verifyError.value = "";
		try {
			const { data } = await api.get("sports-leagues/sp-import/verify");
			verifyData.value = data;
			if (data?.ran) verifyLast.value = {
				run_id: data.run_id,
				counts_match: data.counts_match,
				kinds_differ: Object.keys(data.counts || {}).filter((kind) => !data.counts[kind].match),
				games: data.games,
				players_data: data.players_data,
				standings: data.standings
			};
		} catch (e) {
			verifyError.value = failReason(e, s);
		}
	}
	/**
	* Run batches until the run finishes, Pause is pressed or a request fails.
	*
	* @param {object} s Strings (failure reasons).
	*/
	async function runLoop(s) {
		if (running.value) return;
		running.value = true;
		pauseRequested.value = false;
		stopError.value = "";
		while (!pauseRequested.value && progress.value && !progress.value.finished && progress.value.cursor?.step) {
			const started = Date.now();
			try {
				const { data } = await api.post("sports-leagues/sp-import/step", {
					step: progress.value.cursor.step,
					cursor: progress.value.cursor.next || 0
				});
				progress.value = Object.assign({}, progress.value, data.progress);
			} catch (e) {
				stopError.value = failReason(e, s);
				break;
			} finally {
				elapsedMs.value += Date.now() - started;
			}
		}
		running.value = false;
		pauseRequested.value = false;
		if (progress.value?.finished) {
			await loadProgress();
			goReport();
		}
	}
	/**
	* Start a new run with the options, then run it.
	*
	* @param {object} s Strings (failure reasons).
	*/
	async function startImport(s) {
		if (running.value) return;
		stopError.value = "";
		try {
			const { data } = await api.post("sports-leagues/sp-import/start", options.value);
			progress.value = data;
		} catch (e) {
			stopError.value = failReason(e, s);
			return;
		}
		elapsedMs.value = 0;
		verifyData.value = null;
		verifyLast.value = null;
		view.value = "import";
		await runLoop(s);
	}
	function pause() {
		if (running.value) pauseRequested.value = true;
	}
	var store = (0, vue.reactive)({
		config,
		view,
		options,
		reportData,
		report,
		mapping,
		progress,
		runReport,
		reportError,
		reportLoading,
		running,
		pauseRequested,
		stopError,
		elapsedMs,
		verifyData,
		verifyError,
		verifyLast,
		loadVerify,
		runFinished,
		hasRun,
		totals,
		init,
		loadReport,
		goCheck,
		goOptions,
		goReport,
		startImport,
		runLoop,
		pause
	});
	/**
	* @returns {object} The wizard store (one per page).
	*/
	function useSpImportStore() {
		return store;
	}
	// src/vue/admin-sp-import/spImportStrings.js
	/**
	* Import from SportsPress strings (plan 2026-11-sl-sportspress-import, 9c.6c - canvas "SL SportsPress Import") in SL's
	* core text domain.
	*
	* Same path as admin-sport-setup/sportSetupStrings.js: `wp.i18n` member calls with literal strings and domain, so
	* `make-pot` finds them in the unminified `admin/js/app/sp-import.js`. Sport names and standing column names come
	* translated from PHP (`window._slSpImport`). Strings with variables are functions.
	*/
	/**
	* @returns {object} Strings for the sp-import app.
	*/
	function getStrings() {
		const i18n = window.wp.i18n;
		const fmt = (n) => Number(n || 0).toLocaleString();
		return {
			lead: i18n.__("Moves your SportsPress teams, players, tournaments, games and box scores into Sports Leagues. SportsPress data isn't changed or deleted.", "sports-leagues"),
			/** translators: Wizard steps of Import from SportsPress. */
			stepCheck: i18n._x("Check", "import step", "sports-leagues"),
			stepOptions: i18n._x("Options", "import step", "sports-leagues"),
			stepImport: i18n._x("Import", "import step", "sports-leagues"),
			stepVerify: i18n._x("Verify", "import step", "sports-leagues"),
			importSteps: i18n.__("Import steps", "sports-leagues"),
			loading: i18n.__("Reading the SportsPress data…", "sports-leagues"),
			loadError: i18n.__("The SportsPress data could not be read.", "sports-leagues"),
			tryAgain: i18n.__("Try Again", "sports-leagues"),
			checkTitle: i18n.__("Here is what will move", "sports-leagues"),
			checkTitleStop: i18n.__("This site can't be imported here", "sports-leagues"),
			checkHint: i18n.__("This check only reads. Nothing is created until you start the import in step 3.", "sports-leagues"),
			whatMoves: i18n.__("What moves", "sports-leagues"),
			whatDoesntMove: i18n.__("What doesn't move", "sports-leagues"),
			whatCheckFound: i18n.__("What the check found", "sports-leagues"),
			nothingFlagged: i18n.__("Nothing needs a look. Every object moves as it is.", "sports-leagues"),
			examplesCap: i18n.__("Each flag lists up to 20 examples, here and in the JSON download.", "sports-leagues"),
			showExamples: i18n.__("Show examples", "sports-leagues"),
			hideExamples: i18n.__("Hide examples", "sports-leagues"),
			copyReport: i18n.__("Copy Report", "sports-leagues"),
			copied: i18n.__("Copied", "sports-leagues"),
			downloadJson: i18n.__("Download JSON", "sports-leagues"),
			continue: i18n.__("Continue", "sports-leagues"),
			/** translators: %1$s: number of events, %2$s: seconds. */
			checkedMeta: (events, seconds) => i18n.sprintf(i18n._n("Checked %1$s event in %2$s s", "Checked %1$s events in %2$s s", events, "sports-leagues"), fmt(events), seconds),
			nothingToImport: i18n.__("nothing to import", "sports-leagues"),
			/** translators: %1$s: sport in SportsPress, %2$s: sport in Sports Leagues. */
			sportBoth: (sp, sl) => i18n.sprintf(i18n.__("%1$s in SportsPress, %2$s in Sports Leagues", "sports-leagues"), sp, sl),
			sportNotSet: i18n.__("This site has no sport set yet, so the import sets it.", "sports-leagues"),
			/** translators: %s: sport name. */
			sportSame: (sport) => i18n.sprintf(i18n.__("This site is already set up for %s. The import keeps your Sport Setup and fills only what is empty.", "sports-leagues"), sport),
			/** translators: %s: sport name. */
			sportDiffers: (sport) => i18n.sprintf(i18n.__("This site is already set up for %s. The import keeps your Sport Setup and fills only what is empty, so look at the settings marked Kept.", "sports-leagues"), sport),
			/** translators: %s: SportsPress sport preset. */
			sportUnknown: (preset) => i18n.sprintf(i18n.__("SportsPress is set to %s, which has no Sports Leagues match. The import keeps this site's Sport Setup and fills only what is empty.", "sports-leagues"), preset),
			sportUnknownName: i18n.__("a sport of its own", "sports-leagues"),
			/** translators: %s: sport name. */
			sportInSp: (sport) => i18n.sprintf(i18n.__("%s in SportsPress", "sports-leagues"), sport),
			soccer: i18n.__("Football (soccer)", "sports-leagues"),
			soccerLine: i18n.__("Sports Leagues is for other team sports. Football Leagues, our free football plugin, has its own SportsPress importer: it moves clubs, players, competitions and games the same way.", "sports-leagues"),
			soccerLink: i18n.__("Football Leagues on WordPress.org", "sports-leagues"),
			/** translators: %s: sport name, e.g. Tennis. */
			individualMain: (sport) => i18n.sprintf(i18n.__("%s in SportsPress, a player vs player sport", "sports-leagues"), sport),
			individualLine: i18n.__("Sports Leagues imports team sports only: a game here needs two teams. Nothing can be imported from this site.", "sports-leagues"),
			tiles: {
				teams: i18n.__("Teams", "sports-leagues"),
				players: i18n.__("Players", "sports-leagues"),
				staff: i18n.__("Staff", "sports-leagues"),
				officials: i18n.__("Officials", "sports-leagues"),
				venues: i18n.__("Venues", "sports-leagues"),
				leagues: i18n.__("Leagues", "sports-leagues"),
				seasons: i18n.__("Seasons", "sports-leagues"),
				tournaments: i18n.__("Tournaments", "sports-leagues"),
				games: i18n.__("Games", "sports-leagues"),
				standings: i18n.__("Standings", "sports-leagues"),
				box: i18n.__("Box scores", "sports-leagues"),
				lineups: i18n.__("Lineups", "sports-leagues")
			},
			noneHere: i18n.__("None on this site", "sports-leagues"),
			subPairs: i18n.__("One per league and season", "sports-leagues"),
			/** translators: %s: number of played games. */
			subPlayed: (n) => i18n.sprintf(i18n.__("%s played", "sports-leagues"), n),
			/** translators: %s: number of games still to play. */
			subToCome: (n) => i18n.sprintf(i18n.__("%s to come", "sports-leagues"), n),
			/** translators: %s: number of games without a result. */
			subNoResult: (n) => i18n.sprintf(i18n.__("%s without a result", "sports-leagues"), n),
			subGamesAll: i18n.__("All played", "sports-leagues"),
			/** translators: %s: number of SportsPress league tables. */
			subTables: (n) => i18n.sprintf(i18n._n("From %s league table", "From %s league tables", n, "sports-leagues"), fmt(n)),
			/** translators: %s: number of player rows in box scores. */
			subPlayerRows: (n) => i18n.sprintf(i18n._n("%s player row", "%s player rows", n, "sports-leagues"), fmt(n)),
			subLineups: i18n.__("Lineup and substitutes", "sports-leagues"),
			sportSetup: i18n.__("Sport Setup", "sports-leagues"),
			setupNote: i18n.__("Only the settings this site hasn't set. Change any of them in Sport Setup afterwards.", "sports-leagues"),
			setupNoteKept: i18n.__("Settings you have made stay, marked Kept. Only empty ones are filled.", "sports-leagues"),
			setupReview: i18n.__("Look at these before you start: points and periods are the hard ones to change once the games are in. Want other values? Set them in Sport Setup first, then check again: the import keeps what you set.", "sports-leagues"),
			openSportSetup: i18n.__("Open Sport Setup", "sports-leagues"),
			newTab: i18n.__("(opens in a new tab)", "sports-leagues"),
			/** translators: %s: error code. */
			setupError: (code) => i18n.sprintf(i18n.__("Sport Setup refuses a value the import offers (%s), so the import leaves Sport Setup as it is.", "sports-leagues"), code),
			setupTable: i18n.__("Sport Setup after the import", "sports-leagues"),
			kept: i18n.__("Kept", "sports-leagues"),
			show: i18n.__("Show", "sports-leagues"),
			hide: i18n.__("Hide", "sports-leagues"),
			none: i18n.__("None", "sports-leagues"),
			/** translators: %s: number of further items. */
			moreCount: (n) => i18n.sprintf(i18n.__("%s more", "sports-leagues"), n),
			periods: i18n.__("Periods", "sports-leagues"),
			/** translators: %s: number of periods. */
			nPeriods: (n) => i18n.sprintf(i18n._n("%s period", "%s periods", n, "sports-leagues"), fmt(n)),
			withOvertime: i18n.__("overtime", "sports-leagues"),
			withShootout: i18n.__("shootout", "sports-leagues"),
			/** translators: %1$s: periods, %2$s: overtime and/or shootout. */
			periodsAnd: (periods, extra) => i18n.sprintf(i18n.__("%1$s, %2$s", "sports-leagues"), periods, extra),
			/** translators: Joins two items: "overtime and shootout". */
			and: (a, b) => i18n.sprintf(i18n.__("%1$s and %2$s", "sports-leagues"), a, b),
			periodsSrc: i18n.__("From the SportsPress result columns.", "sports-leagues"),
			periodsKept: i18n.__("Your setting stays. Period scores import into the periods this site has.", "sports-leagues"),
			points: i18n.__("Points", "sports-leagues"),
			pointsKeys: {
				points_ft_win: i18n.__("Win", "sports-leagues"),
				points_ov_win: i18n.__("OT win", "sports-leagues"),
				points_pen_win: i18n.__("SO win", "sports-leagues"),
				points_draw: i18n.__("Draw", "sports-leagues"),
				points_pen_loss: i18n.__("SO loss", "sports-leagues"),
				points_ov_loss: i18n.__("OT loss", "sports-leagues"),
				points_ft_loss: i18n.__("Loss", "sports-leagues")
			},
			pointsSite: i18n.__("Read from the SportsPress points column.", "sports-leagues"),
			/** translators: %s: sport name. */
			pointsPreset: (sport) => i18n.sprintf(i18n.__("Sports Leagues' %s points: the SportsPress rule can't be read.", "sports-leagues"), sport),
			pointsFilter: i18n.__("Set by a code snippet on this site.", "sports-leagues"),
			pointsNone: i18n.__("No points rule: standings rank by wins.", "sports-leagues"),
			/** translators: %s: number of games. */
			pointsMissing: (n) => i18n.sprintf(i18n._n("%s game gets no points: the rule has none for its result.", "%s games get no points: the rule has none for their result.", n, "sports-leagues"), fmt(n)),
			pointsKept: i18n.__("Your points stay: they differ from what the import offers.", "sports-leagues"),
			positions: i18n.__("Positions", "sports-leagues"),
			/** translators: %1$s: number of positions, %2$s: their names. */
			positionsNew: (n, names) => i18n.sprintf(i18n.__("%1$s new: %2$s", "sports-leagues"), n, names),
			positionsNewSrc: i18n.__("This site has no positions yet, so the SportsPress ones are created.", "sports-leagues"),
			/** translators: %s: position names. */
			positionsUnused: (names) => i18n.sprintf(i18n.__("Unused, so not created: %s.", "sports-leagues"), names),
			/** translators: %s: position names. */
			positionsNoMatch: (names) => i18n.sprintf(i18n.__("No match for %s", "sports-leagues"), names),
			/** translators: %s: number of players. */
			positionsNoneSrc: (n) => i18n.sprintf(i18n._n("%s player imports without a position.", "%s players import without a position.", n, "sports-leagues"), fmt(n)),
			positionsAllMatch: i18n.__("Every SportsPress position has a match in Sport Setup.", "sports-leagues"),
			positionsNoTerms: i18n.__("SportsPress has no positions here.", "sports-leagues"),
			positionNone: i18n.__("no position", "sports-leagues"),
			positionUnused: i18n.__("unused", "sports-leagues"),
			playerStats: i18n.__("Player stats", "sports-leagues"),
			/** translators: %1$s: number of game stats, %2$s: number of season stats. */
			statsCount: (game, season) => i18n.sprintf(i18n.__("Game stats: %1$s, season stats: %2$s", "sports-leagues"), game, season),
			/** translators: %s: group name(s). */
			statsGroupsNew: (n, names) => i18n.sprintf(i18n._n("In one new group, %2$s.", "In %1$s new groups, %2$s.", n, "sports-leagues"), fmt(n), names),
			statsNoneSrc: i18n.__("SportsPress has no player stats here.", "sports-leagues"),
			statsExistingSrc: i18n.__("Already in Sport Setup from an earlier import.", "sports-leagues"),
			/** translators: %1$s: stat abbreviation, %2$s: reason. */
			statSkipped: (abbr, reason) => i18n.sprintf(i18n.__("%1$s is skipped. %2$s.", "sports-leagues"), abbr, reason),
			gameStats: i18n.__("Game stats", "sports-leagues"),
			seasonStats: i18n.__("Season stats", "sports-leagues"),
			lineupGroups: i18n.__("Lineup groups", "sports-leagues"),
			lineupNew: i18n.__("This site has no game player groups yet.", "sports-leagues"),
			lineupKept: i18n.__("Players go into one list, not into your groups.", "sports-leagues"),
			standingOrder: i18n.__("Standing order", "sports-leagues"),
			rankingSportspress: i18n.__("The SportsPress sort order of the league tables.", "sports-leagues"),
			rankingDefault: i18n.__("Your Standing Rules order: the SportsPress tables have no sort order Sports Leagues can use.", "sports-leagues"),
			rankingFilter: i18n.__("Set by a code snippet on this site.", "sports-leagues"),
			/** translators: %s: comma list of what doesn't move. */
			notMovedLine: (list) => i18n.sprintf(i18n.__("Not moved: %s", "sports-leagues"), list),
			notColumns: i18n.__("Custom table columns", "sports-leagues"),
			/** translators: %1$s: number of columns, %2$s: their names, %3$s: number of league tables. */
			notColumnsDesc: (count, names, n) => i18n.sprintf(i18n._n("Custom columns: %1$s (%2$s), on %3$s league table. The standard columns move.", "Custom columns: %1$s (%2$s), on %3$s league tables. The standard columns move.", n, "sports-leagues"), count, names, fmt(n)),
			/** translators: %s: number of league tables. */
			notColumnsDescNoNames: (n) => i18n.sprintf(i18n._n("On %s league table. The standard columns move.", "On %s league tables. The standard columns move.", n, "sports-leagues"), fmt(n)),
			notLists: i18n.__("Player lists and calendars", "sports-leagues"),
			/** translators: %1$s: number of player lists, %2$s: number of calendars. */
			notListsDesc: (lists, calendars) => i18n.sprintf(i18n.__("Player lists: %1$s, calendars: %2$s. Rebuild them with Sports Leagues blocks and shortcodes.", "sports-leagues"), lists, calendars),
			notSponsors: i18n.__("Sponsors", "sports-leagues"),
			/** translators: %s: number of SportsPress sponsors. */
			notSponsorsDesc: (n) => i18n.sprintf(i18n._n("%s sponsor. Add it again in Sports Leagues.", "%s sponsors. Add them again in Sports Leagues.", n, "sports-leagues"), fmt(n)),
			notSettings: i18n.__("SportsPress settings", "sports-leagues"),
			notSettingsDesc: i18n.__("Colours, templates, permalinks. Set these up in Sports Leagues.", "sports-leagues"),
			groups: {
				fixed: i18n.__("Fixed for you", "sports-leagues"),
				check: i18n.__("Check after import", "sports-leagues"),
				skip: i18n.__("Not imported", "sports-leagues")
			},
			groupHints: {
				fixed: i18n.__("Handled during the import", "sports-leagues"),
				check: i18n.__("They import; look at them in Sports Leagues afterwards", "sports-leagues"),
				skip: i18n.__("Left out and listed in the report", "sports-leagues")
			},
			optionsTitle: i18n.__("Import options", "sports-leagues"),
			optionsHint: i18n.__("Only the options that apply to this site are shown. Everything else imports as the check described.", "sports-leagues"),
			noOptions: i18n.__("This site needs no options. Everything imports as the check described.", "sports-leagues"),
			optSample: i18n.__("Include SportsPress sample data", "sports-leagues"),
			optSampleDesc: i18n.__("The demo teams, players and games SportsPress installed. Usually you don't want them.", "sports-leagues"),
			/** translators: %s: number of sample objects. */
			optSampleWhy: (n) => i18n.sprintf(i18n._n("Shown because the check found %s sample object.", "Shown because the check found %s sample objects.", n, "sports-leagues"), fmt(n)),
			optBirthdays: i18n.__("Import official birth dates", "sports-leagues"),
			optBirthdaysDesc: i18n.__("Turn on if you entered birth dates for officials in SportsPress.", "sports-leagues"),
			optBirthdaysWhy: i18n.__("Shown because the site has officials. Player and staff birth dates follow the SportsPress Birthdays option.", "sports-leagues"),
			optOrphans: i18n.__("Import events without a league or season", "sports-leagues"),
			optOrphansDesc: i18n.__("They go into one \"Other games\" tournament per season. Off: they are skipped and listed in the report.", "sports-leagues"),
			/** translators: %s: number of events. */
			optOrphansWhy: (n) => i18n.sprintf(i18n._n("Shown because the check found %s event without a league or season.", "Shown because the check found %s events without a league or season.", n, "sports-leagues"), fmt(n)),
			willCreate: i18n.__("Will create", "sports-leagues"),
			/** translators: %1$s: number of objects, %2$s: a list like "4 teams, 8 players, 1 tournament". */
			willCreateText: (n, list) => i18n.sprintf(i18n._n("About %1$s object: %2$s and more", "About %1$s objects: %2$s and more", n, "sports-leagues"), fmt(n), list),
			willCreateKinds: {
				teams: (n) => i18n.sprintf(i18n._n("%s team", "%s teams", n, "sports-leagues"), fmt(n)),
				players: (n) => i18n.sprintf(i18n._n("%s player", "%s players", n, "sports-leagues"), fmt(n)),
				tournaments: (n) => i18n.sprintf(i18n._n("%s tournament", "%s tournaments", n, "sports-leagues"), fmt(n)),
				games: (n) => i18n.sprintf(i18n._n("%s game", "%s games", n, "sports-leagues"), fmt(n)),
				standings: (n) => i18n.sprintf(i18n._n("%s standing", "%s standings", n, "sports-leagues"), fmt(n))
			},
			/** translators: %s: number of box-score rows. */
			willCreateRows: (n) => i18n.sprintf(i18n._n(", plus %s box-score row", ", plus %s box-score rows", n, "sports-leagues"), fmt(n)),
			/** translators: %1$s: number of settings, %2$s: number of stats. */
			setupSummary: (settings, stats) => i18n.sprintf(i18n.__("Unset settings to fill: %1$s. Stats to add: %2$s. Settings you've made stay.", "sports-leagues"), settings, stats),
			activeSeason: i18n.__("Active season", "sports-leagues"),
			activeSeasonText: i18n.__("The season of the newest game. This site has no active season yet; change it later in Settings.", "sports-leagues"),
			time: i18n.__("Time", "sports-leagues"),
			/** translators: %s: estimated duration, e.g. "3 minutes". */
			timeText: (eta) => i18n.sprintf(i18n.__("About %s on a typical host. Keep the tab open; closing it pauses the import.", "sports-leagues"), eta),
			timeTextShort: i18n.__("Less than a minute on a typical host. Keep the tab open; closing it pauses the import.", "sports-leagues"),
			/** translators: %s: number of minutes. */
			minutes: (n) => i18n.sprintf(i18n._n("%s minute", "%s minutes", n, "sports-leagues"), fmt(n)),
			back: i18n.__("Back", "sports-leagues"),
			startImport: i18n.__("Start Import", "sports-leagues"),
			importing: i18n.__("Importing", "sports-leagues"),
			importingHint: i18n.__("Keep this tab open. If you close it, the import pauses; open this page again and Resume carries on, with no duplicates.", "sports-leagues"),
			importPaused: i18n.__("Import paused", "sports-leagues"),
			importPausedHint: i18n.__("Everything imported so far is saved. Resume carries on where it stopped, with no duplicates.", "sports-leagues"),
			importStoppedHint: i18n.__("Usually a server timeout. Nothing is lost.", "sports-leagues"),
			/** translators: %1$s: import step name, %2$s: why it stopped. */
			stoppedNotice: (step, why) => i18n.sprintf(i18n.__("The import stopped at %1$s: %2$s. Everything imported so far is saved. Resume carries on from there, with no duplicates.", "sports-leagues"), step, why),
			errTimeout: i18n.__("the server took too long to answer", "sports-leagues"),
			errNetwork: i18n.__("the server could not be reached", "sports-leagues"),
			importProgress: i18n.__("Import progress", "sports-leagues"),
			/** translators: %1$s: current step number, %2$s: number of steps, %3$s: step name. */
			stepOf: (n, total, name) => i18n.sprintf(i18n.__("Step %1$s of %2$s · %3$s", "sports-leagues"), n, total, name),
			/** translators: %1$s: games done, %2$s: all games. */
			nOf: (done, total) => i18n.sprintf(i18n.__("%1$s of %2$s", "sports-leagues"), done, total),
			pause: i18n.__("Pause", "sports-leagues"),
			pausing: i18n.__("Pausing after this batch…", "sports-leagues"),
			resume: i18n.__("Resume", "sports-leagues"),
			stateDone: i18n.__("Done", "sports-leagues"),
			stateWaiting: i18n.__("Waiting", "sports-leagues"),
			statePaused: i18n.__("Paused", "sports-leagues"),
			stateStopped: i18n.__("Stopped", "sports-leagues"),
			/** translators: %s: number of objects created. */
			nCreated: (n) => i18n.sprintf(i18n.__("%s created", "sports-leagues"), fmt(n)),
			/** translators: %s: number of objects updated. */
			nUpdated: (n) => i18n.sprintf(i18n.__("%s updated", "sports-leagues"), fmt(n)),
			/** translators: %s: number of objects found again and left as they are. */
			nUnchanged: (n) => i18n.sprintf(i18n.__("%s unchanged", "sports-leagues"), fmt(n)),
			/** translators: %1$s: number of Sport Setup settings, %2$s: number of stats. */
			configDone: (settings, stats) => i18n.sprintf(i18n.__("Settings filled: %1$s, stats added: %2$s", "sports-leagues"), settings, stats),
			/** translators: %s: number of objects still to import. */
			toGo: (n) => i18n.sprintf(i18n.__("%s to go", "sports-leagues"), n),
			/** translators: %s: number of teams still to import. */
			teamsToGo: (n) => i18n.sprintf(i18n._n("%s team to go", "%s teams to go", n, "sports-leagues"), fmt(n)),
			/** translators: %s: number of games still to import. */
			gamesToGo: (n) => i18n.sprintf(i18n._n("%s game to go", "%s games to go", n, "sports-leagues"), fmt(n)),
			writerSteps: {
				config: i18n.__("Sport Setup", "sports-leagues"),
				terms: i18n.__("Leagues and seasons", "sports-leagues"),
				venues: i18n.__("Venues", "sports-leagues"),
				teams: i18n.__("Teams", "sports-leagues"),
				subteams: i18n.__("Sub-teams", "sports-leagues"),
				players: i18n.__("Players", "sports-leagues"),
				staff: i18n.__("Staff", "sports-leagues"),
				officials: i18n.__("Officials", "sports-leagues"),
				tournaments: i18n.__("Tournaments", "sports-leagues"),
				games: i18n.__("Games", "sports-leagues"),
				rosters: i18n.__("Rosters", "sports-leagues"),
				players_data: i18n.__("Box scores and lineups", "sports-leagues"),
				standings: i18n.__("Standings", "sports-leagues"),
				finish: i18n.__("Finish", "sports-leagues")
			},
			/** translators: %1$s: duration, %2$s: objects created, %3$s: stats created, %4$s: objects skipped. */
			finishedIn: (time, objects, stats, skipped) => i18n.sprintf(i18n.__("Import finished in %1$s. Objects created: %2$s, stats created: %3$s, skipped: %4$s.", "sports-leagues"), time, objects, stats, skipped),
			/** translators: %1$s: objects created, %2$s: stats created, %3$s: objects skipped. */
			finished: (objects, stats, skipped) => i18n.sprintf(i18n.__("Import finished. Objects created: %1$s, stats created: %2$s, skipped: %3$s.", "sports-leagues"), objects, stats, skipped),
			importReport: i18n.__("Import Report", "sports-leagues"),
			reportTable: i18n.__("Import report by step", "sports-leagues"),
			colStep: i18n.__("Step", "sports-leagues"),
			colCreated: i18n.__("Created", "sports-leagues"),
			colUpdated: i18n.__("Updated", "sports-leagues"),
			colUnchanged: i18n.__("Unchanged", "sports-leagues"),
			colSkipped: i18n.__("Skipped", "sports-leagues"),
			reportRows: {
				teams: i18n.__("Teams and sub-teams", "sports-leagues"),
				people: i18n.__("Players, staff, officials", "sports-leagues")
			},
			skipped: i18n.__("Skipped", "sports-leagues"),
			skippedHint: i18n.__("Everything left out, counted by reason", "sports-leagues"),
			withNote: i18n.__("Imported with a note", "sports-leagues"),
			withNoteHint: i18n.__("Written, with something left empty or dropped", "sports-leagues"),
			nothingSkipped: i18n.__("Nothing was skipped and nothing was dropped.", "sports-leagues"),
			keptTitle: i18n.__("Kept as they are", "sports-leagues"),
			keptHint: i18n.__("Already in Sports Leagues, so the import left them alone", "sports-leagues"),
			/** translators: %s: number of objects already imported. */
			nothingNew: (n) => i18n.sprintf(i18n._n("Nothing new in SportsPress. %s object was already imported and stays as it is.", "Nothing new in SportsPress. %s objects were already imported and stay as they are.", n, "sports-leagues"), fmt(n)),
			/** translators: %s: number of objects already imported. */
			alsoUnchanged: (n) => i18n.sprintf(i18n._n("%s was already imported and stays as it is.", "%s were already imported and stay as they are.", n, "sports-leagues"), fmt(n)),
			unchangedRow: i18n.__("Unchanged", "sports-leagues"),
			rankingSkipped: i18n.__("Standing order", "sports-leagues"),
			verifyTitle: i18n.__("Verify", "sports-leagues"),
			verifyHint: i18n.__("SportsPress was read again and compared with what Sports Leagues now holds.", "sports-leagues"),
			verifying: i18n.__("Comparing SportsPress with Sports Leagues…", "sports-leagues"),
			/** translators: %s: why the request failed. */
			verifyFailed: (reason) => i18n.sprintf(i18n.__("The check could not run: %s", "sports-leagues"), reason),
			verifyTable: i18n.__("SportsPress and Sports Leagues counts", "sports-leagues"),
			colKind: i18n.__("Kind", "sports-leagues"),
			colSportsPress: i18n.__("SportsPress", "sports-leagues"),
			colSportsLeagues: i18n.__("Sports Leagues", "sports-leagues"),
			colResult: i18n.__("Result", "sports-leagues"),
			leagueTables: i18n.__("League tables", "sports-leagues"),
			/** translators: %s: number of objects. */
			nSkipped: (n) => i18n.sprintf(i18n.__("%s skipped", "sports-leagues"), fmt(n)),
			/** translators: %s: number of objects. */
			nMissing: (n) => i18n.sprintf(i18n.__("%s missing", "sports-leagues"), fmt(n)),
			/** translators: %s: number of standings. */
			nDiffer: (n) => i18n.sprintf(i18n._n("%s differs", "%s differ", n, "sports-leagues"), fmt(n)),
			why: i18n.__("Why", "sports-leagues"),
			hide: i18n.__("Hide", "sports-leagues"),
			seeBelow: i18n.__("See below", "sports-leagues"),
			/** translators: %s: number of further examples. */
			andMore: (n) => i18n.sprintf(i18n.__("and %s more", "sports-leagues"), fmt(n)),
			/** translators: %1$s: counts that match, %2$s: all counts. */
			countsMatch: (n, total) => i18n.sprintf(i18n.__("%1$s of %2$s counts match exactly", "sports-leagues"), fmt(n), fmt(total)),
			countsMatchRest: i18n.__("The table lists only the rest.", "sports-leagues"),
			countsMissing: i18n.__("Something SportsPress has is neither in Sports Leagues nor skipped - see Missing in the table.", "sports-leagues"),
			/** translators: %s: number of games. */
			gamesCompared: (n) => i18n.sprintf(i18n._n("%s game compared", "%s games compared", n, "sports-leagues"), fmt(n)),
			gamesNone: i18n.__("No games were imported, so there was nothing to compare.", "sports-leagues"),
			gamesAllMatch: i18n.__("Teams, score, outcome, date and status match on every game.", "sports-leagues"),
			/** translators: %s: number of games. */
			gamesDiffer: (n) => i18n.sprintf(i18n._n("%s game differs.", "%s games differ.", n, "sports-leagues"), fmt(n)),
			/** translators: %s: number of box scores. */
			boxAllMatch: (n) => i18n.sprintf(i18n._n("%s box score matches player by player.", "%s box scores match player by player.", n, "sports-leagues"), fmt(n)),
			/** translators: %1$s: box scores that differ, %2$s: box scores compared. */
			boxDiffer: (n, total) => i18n.sprintf(i18n._n("%1$s of %2$s box score differs.", "%1$s of %2$s box scores differ.", total, "sports-leagues"), fmt(n), fmt(total)),
			/** translators: %1$s: standings that match, %2$s: standings compared. */
			standingsMatch: (n, total) => i18n.sprintf(i18n._n("%1$s of %2$s standing matches SportsPress", "%1$s of %2$s standings match SportsPress", total, "sports-leagues"), fmt(n), fmt(total)),
			standingsAllMatch: i18n.__("Every row matches a count of the SportsPress results.", "sports-leagues"),
			/** translators: %s: number of standings. */
			standingsExplained: (n) => i18n.sprintf(i18n._n("The games below explain the difference.", "The games below explain all %s differences.", n, "sports-leagues"), fmt(n)),
			/** translators: %s: number of standings. */
			standingsUnexplained: (n) => i18n.sprintf(i18n._n("%s standing differs and no game explains it - open it and compare with SportsPress.", "%s standings differ and no game explains them - open them and compare with SportsPress.", n, "sports-leagues"), fmt(n)),
			/** translators: %1$s: column or field, %2$s: value in SportsPress, %3$s: value in Sports Leagues. */
			expectedActual: (field, expected, actual) => i18n.sprintf(i18n.__("%1$s: SportsPress %2$s, Sports Leagues %3$s", "sports-leagues"), field, expected, actual),
			noReason: i18n.__("No game explains it.", "sports-leagues"),
			openStanding: i18n.__("Open the standing", "sports-leagues"),
			openGame: i18n.__("Open the game", "sports-leagues"),
			/** translators: %s: Sports Leagues stat column ID. */
			statN: (id) => i18n.sprintf(i18n.__("Stat #%s", "sports-leagues"), id),
			gameFields: {
				teams: i18n.__("Teams", "sports-leagues"),
				score: i18n.__("Score", "sports-leagues"),
				outcome: i18n.__("Outcome", "sports-leagues"),
				date: i18n.__("Date", "sports-leagues"),
				status: i18n.__("Status", "sports-leagues"),
				player: i18n.__("Player", "sports-leagues"),
				played: i18n.__("Played", "sports-leagues")
			},
			everyCountMatches: i18n.__("Every count matches.", "sports-leagues"),
			/** translators: %s: kinds whose counts differ, e.g. "Players, Games". */
			countsDifferIn: (kinds) => i18n.sprintf(i18n.__("Counts differ in %s.", "sports-leagues"), kinds),
			notChecked: i18n.__("Not checked yet - Open Report runs the check.", "sports-leagues"),
			switchOff: i18n.__("Switch Off SportsPress", "sports-leagues"),
			switchOffText: i18n.__("SportsPress and Sports Leagues both use the /team/, /player/, /staff/, /official/ and /venue/ addresses, so those pages clash while both plugins are on. Old /event/ links go to the new game pages. SportsPress data stays in the database, so you can import again or switch SportsPress back on.", "sports-leagues"),
			switchOffDone: i18n.__("SportsPress is not active. Its data stays in the database, so you can import again.", "sports-leagues"),
			deactivate: i18n.__("Deactivate SportsPress", "sports-leagues"),
			goTournaments: i18n.__("Go to Tournaments", "sports-leagues"),
			lastImport: i18n.__("Last Import", "sports-leagues"),
			finishedAt: i18n.__("Finished", "sports-leagues"),
			created: i18n.__("Created", "sports-leagues"),
			/** translators: %1$s: objects created, %2$s: games created. */
			createdText: (n, games) => i18n.sprintf(i18n._n("%1$s object (games: %2$s)", "%1$s objects (games: %2$s)", n, "sports-leagues"), fmt(n), games),
			/** translators: %s: number of games that got a box score. */
			createdRows: (n) => i18n.sprintf(i18n._n(", and %s box score", ", and %s box scores", n, "sports-leagues"), fmt(n)),
			/** translators: %s: number of skipped objects. */
			skippedText: (n) => i18n.sprintf(i18n.__("%s, with the reason for each in the report", "sports-leagues"), n),
			openReport: i18n.__("Open Report", "sports-leagues"),
			checkAgain: i18n.__("Check Again", "sports-leagues"),
			rerunNotice: i18n.__("Running it again adds what's new in SportsPress and fills what is still empty in Sports Leagues: a game played since the last import gets its score and box score. A game that already has a box score or a lineup in Sports Leagues keeps it. Nothing is duplicated and your edits stay. To keep something out, move it to the trash.", "sports-leagues")
		};
	}
	// src/vue/admin-sp-import/spiUtils.js
	/**
	* Small helpers for the Import from SportsPress app (FL `sp-import/spiUtils.js` port).
	*/
	/**
	* Number with the site's thousands separators.
	*
	* @param {number} n Number.
	* @returns {string} Formatted number.
	*/
	function num(n) {
		return Number(n || 0).toLocaleString();
	}
	/**
	* Save data as a JSON file.
	*
	* @param {object} data     Data.
	* @param {string} filename File name.
	*/
	function downloadJson(data, filename) {
		const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = filename;
		document.body.appendChild(a);
		a.click();
		a.remove();
		URL.revokeObjectURL(url);
	}
	/**
	* Copy text to the clipboard. Falls back to a hidden textarea where the async API is missing (http admin).
	*
	* @param {string} text Text.
	* @returns {Promise<boolean>} Copied.
	*/
	async function copyText(text) {
		try {
			if (navigator.clipboard && window.isSecureContext) {
				await navigator.clipboard.writeText(text);
				return true;
			}
		} catch (e) {}
		const area = document.createElement("textarea");
		area.value = text;
		area.setAttribute("readonly", "");
		area.style.position = "fixed";
		area.style.opacity = "0";
		document.body.appendChild(area);
		area.select();
		let ok = false;
		try {
			ok = document.execCommand("copy");
		} catch (e) {
			ok = false;
		}
		area.remove();
		return ok;
	}
	/**
	* Duration as "3 min 10 s" / "40 s".
	*
	* @param {number} ms Milliseconds.
	* @returns {string} Duration.
	*/
	function duration(ms) {
		const s = Math.round(ms / 1e3);
		if (s < 60) return s + " s";
		return Math.floor(s / 60) + " min " + String(s % 60).padStart(2, "0") + " s";
	}
	/**
	* Names as "A, B, C and 3 more".
	*
	* @param {string[]} names Names.
	* @param {number}   max   Names shown.
	* @param {object}   s     Strings (`and`, `andMore`).
	* @returns {string} List.
	*/
	function nameList(names, max, s) {
		if (names.length <= max) return names.length > 1 ? s.and(names.slice(0, -1).join(", "), names[names.length - 1]) : names[0] || "";
		return s.and(names.slice(0, max).join(", "), s.moreCount(num(names.length - max)));
	}
	/**
	* SportsPress preset slug as a name ("ice-hockey" -> "Ice Hockey"), where Sports Leagues has no name for it.
	*
	* @param {string} preset Preset or sport slug.
	* @returns {string} Name.
	*/
	function presetName(preset) {
		return String(preset || "").split(/[-_]/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
	}
	/**
	* Label of a run-report note kind. The report counts kinds (the part before `:`), so a label written for one note
	* ("Players added to the roster: %s", "From SportsPress table #%s") arrives with its placeholder empty - drop what's
	* left of it.
	*
	* @param {string} label Label from `progress.labels.notes`.
	* @returns {string} Label.
	*/
	function kindLabel(label) {
		return String(label).replace(/\s*\([^()]*\)\s*$/, "").replace(/\s*(#|:)\s*$/, "");
	}
	// src/vue/admin-sp-import/spiReport.js
	/**
	* Run report helpers (writer get_report() via REST `progress`): counts for the re-run box and the finished notice, the
	* report table rows, the Skipped / "Imported with a note" lists and the copy text.
	*/
	var NOT_OBJECTS = ["config", "players_data"];
	var INFO_NOTES = [
		"written",
		"table",
		"season",
		"players_added",
		"staff_added",
		"teams_added",
		"stage_added"
	];
	var KEPT_NOTES = [
		"kept_sl_played",
		"kept_sl_players",
		"kept_frozen",
		"active_season_kept"
	];
	var REPORT_ROWS = [
		["config"],
		["terms"],
		["venues"],
		["teams", "subteams"],
		[
			"players",
			"staff",
			"officials"
		],
		["tournaments"],
		["games"],
		["rosters"],
		["players_data"],
		["standings"]
	];
	/**
	* Objects created by a run (everything but stats and box scores).
	*
	* @param {object} steps Step => counts.
	* @returns {number} Objects.
	*/
	function runObjects(steps) {
		return Object.keys(steps || {}).filter((step) => !NOT_OBJECTS.includes(step)).reduce((sum, step) => sum + (steps[step].created || 0), 0);
	}
	/**
	* Report table rows.
	*
	* @param {object} steps Step => counts.
	* @param {object} s     Strings.
	* @returns {object[]} {key, label, c, u, sk}
	*/
	function reportRows(steps, s) {
		return REPORT_ROWS.map((group) => {
			const sum = (field) => group.reduce((total, step) => total + (steps?.[step]?.[field] || 0), 0);
			let label = s.writerSteps[group[0]];
			if ("teams" === group[0]) label = s.reportRows.teams;
			else if ("players" === group[0]) label = s.reportRows.people;
			return {
				key: group[0],
				label,
				c: sum("created"),
				u: sum("updated"),
				un: sum("unchanged"),
				sk: sum("skipped")
			};
		});
	}
	/**
	* Skipped reasons and note kinds over all steps, each with its count, most first.
	*
	* @param {object} report Writer get_report().
	* @param {object} labels {skip_reasons, notes} from `progress`.
	* @returns {object} {skipped, notes, kept: [{key, label, n}]}
	*/
	function reportLists(report, labels) {
		const skipped = {};
		const notes = {};
		const kept = {};
		Object.values(report?.steps || {}).forEach((step) => {
			Object.entries(step.skip_reasons || {}).forEach(([key, n]) => {
				skipped[key] = (skipped[key] || 0) + n;
			});
			Object.entries(step.notes || {}).forEach(([key, n]) => {
				if (KEPT_NOTES.includes(key)) kept[key] = (kept[key] || 0) + n;
				else if (!INFO_NOTES.includes(key)) notes[key] = (notes[key] || 0) + n;
			});
		});
		Object.values(report?.ranking?.skipped || {}).forEach((key) => {
			skipped[key] = (skipped[key] || 0) + 1;
		});
		const rows = (map, labelMap, kinds) => Object.entries(map).map(([key, n]) => ({
			key,
			n,
			label: kinds ? kindLabel(labelMap?.[key] || key) : labelMap?.[key] || key
		})).sort((a, b) => b.n - a.n);
		return {
			skipped: rows(skipped, labels?.skip_reasons, false),
			notes: rows(notes, labels?.notes, true),
			kept: rows(kept, labels?.notes, true)
		};
	}
	/**
	* Plain-text report for Copy Report.
	*
	* @param {object} report Writer get_report().
	* @param {object} labels {skip_reasons, notes}.
	* @param {object} s      Strings.
	* @returns {string} Text.
	*/
	function reportText(report, labels, s) {
		const lines = [s.importReport, ""];
		reportRows(report?.steps, s).forEach((r) => {
			lines.push(r.label + ": " + [
				s.nCreated(r.c),
				s.nUpdated(r.u),
				s.nUnchanged(r.un),
				s.nSkipped(r.sk)
			].join(", "));
		});
		const lists = reportLists(report, labels);
		[
			[s.skipped, lists.skipped],
			[s.withNote, lists.notes],
			[s.keptTitle, lists.kept]
		].forEach(([title, list]) => {
			if (list.length) {
				lines.push("", title);
				list.forEach((row) => lines.push("- " + row.label + ": " + num(row.n)));
			}
		});
		return lines.join("\n");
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
	// src/vue/admin-sp-import/components/SpiIcon.vue
	var _hoisted_1$7 = ["width", "height"];
	var _hoisted_2$7 = ["d"];
	var ring = "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0";
	var _sfc_main$7 = {
		__name: "SpiIcon",
		props: {
			icon: {
				type: String,
				required: true
			},
			size: {
				type: Number,
				default: 24
			}
		},
		setup(__props) {
			/**
			* SL entity and sport line icons (24px grid, stroke) - the "SL SportsPress Import" canvas Icon set, the subset this
			* page uses. A name it doesn't draw falls back to the SL icon set (`admin/data/icons.json`: sport slugs, handball).
			*/
			const props = __props;
			const PATHS = {
				basketball: ring + "M12 3v18M3 12h18M5.64 5.64C8 8 8 16 5.64 18.36M18.36 5.64C16 8 16 16 18.36 18.36",
				rugby: "M6 3v18M18 3v18M6 14h12M8.54 9.5a4 2.4-30 1 0 6.92-4a4 2.4-30 1 0-6.92 4",
				"american-football": "M4.5 19.5A13 13 0 0 1 19.5 4.5A13 13 0 0 1 4.5 19.5M9.5 14.5l5-5M9.6 12.6l1.8 1.8M11.1 11.1l1.8 1.8M12.6 9.6l1.8 1.8",
				"ice-hockey": "M5 3l9.5 13.5H19M19 3L9.5 16.5H5M9 20a3 1.2 0 1 0 6 0a3 1.2 0 1 0-6 0M9 20v1.2a3 1.2 0 0 0 6 0V20",
				volleyball: ring + "M12 12Q15.86 7.4 12 3M12 12Q14.05 17.64 19.79 16.5M12 12Q6.09 10.96 4.21 16.5",
				cricket: "M6 7v14M10 7v14M14 7v14M6 5h3.5M10.5 5h3.5M16.5 18.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
				baseball: "M4.43 18.43L11.59 9.59L17.59 3.59A2 2 0 0 1 20.41 6.41L14.41 12.41L5.57 19.57ZM3.28 18.88L5.12 20.72M4 7.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
				swords: "M4 4h3l9 9-3 3-9-9zM11.5 17.5l6-6M15.5 15.5L19 19M18 20l2-2M20 4h-3l-9 9 3 3 9-9zM12.5 17.5l-6-6M8.5 15.5L5 19M6 20l-2-2",
				league: "M7 4h10v5a5 5 0 0 1-10 0V4zM7 5.5H4.5v1A3.5 3.5 0 0 0 7.6 10M17 5.5h2.5v1a3.5 3.5 0 0 1-3.1 3.5M12 14v6M8.5 20h7",
				season: "M6 6h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM4 10.5h16M8.5 4v4M15.5 4v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01",
				team: "M12 3l7 2.5V11c0 4.5-3 8-7 10c-4-2-7-5.5-7-10V5.5zM12 3v18",
				player: "M8.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5",
				staff: "M9 4H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M9 3h6v3H9zM8.5 11h7M8.5 14.5h7M8.5 18h4",
				official: "M4 6h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM6.5 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5.5 16c.5-1.2 1.5-1.8 3-1.8s2.5.6 3 1.8M14 10h4.5M14 13h4.5",
				venue: "M12 21c-3.5-3.6-6.5-7-6.5-11a6.5 6.5 0 0 1 13 0c0 4-3 7.4-6.5 11zM9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
				tournament: "M3 4h5v5H3M3 15h5v5H3M8 6.5h4M8 17.5h4M12 6.5v11M12 12h9",
				game: "M5 5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 16v3M16 16v3M6.5 8.5h3.5v4H6.5zM14 8.5h3.5v4H14zM12 9.5h.01M12 11.5h.01",
				standing: "M2 21h20M4 21v-7h5M9 21V9h6v12M15 21v-5h5v5M11.5 12.5l1-.8v4",
				stats: "M4 20h16M6 20v-6h3v6M10.5 20V6h3v14M15 20v-9h3v9",
				formation: "M4 3h16v18H4zM4 12h16M10.5 6.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M6.5 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M14.5 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M8.5 16a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M12.5 16a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0"
			};
			const d = (0, vue.computed)(() => PATHS[props.icon] || icons_default[props.icon] || PATHS.game);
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
				}, [(0, vue.createElementVNode)("path", { d: d.value }, null, 8, _hoisted_2$7)], 8, _hoisted_1$7);
			};
		}
	};
	// src/vue/admin-sp-import/components/SetupTable.vue
	var _hoisted_1$6 = { class: "sl-spi-sec" };
	var _hoisted_2$6 = { class: "sl-spi-note" };
	var _hoisted_3$6 = {
		key: 0,
		class: "notice notice-warning inline"
	};
	var _hoisted_4$6 = ["aria-label"];
	var _hoisted_5$6 = {
		class: "sl-spi-srow",
		role: "row"
	};
	var _hoisted_6$6 = {
		class: "sl-spi-sk",
		role: "rowheader"
	};
	var _hoisted_7$6 = {
		class: "sl-spi-sv",
		role: "cell"
	};
	var _hoisted_8$6 = {
		key: 0,
		class: "sl-spi-ss"
	};
	var _hoisted_9$6 = {
		class: "sl-spi-sb",
		role: "cell"
	};
	var _hoisted_10$6 = {
		key: 0,
		class: "sl-spi-badge"
	};
	var _hoisted_11$6 = ["aria-expanded", "onClick"];
	var _hoisted_12$6 = {
		key: 0,
		class: "sl-spi-sdet"
	};
	var _sfc_main$6 = {
		__name: "SetupTable",
		props: { note: {
			type: String,
			default: ""
		} },
		setup(__props) {
			/**
			* Sport Setup the import fills - read-only (owner pick 9c.3). Shown on Check, and again on Options above Start
			* (owner, 9c.6c walk: review it before the import - a value set in Sport Setup first is kept).
			*/
			const props = __props;
			const store = useSpImportStore();
			const s = getStrings();
			const open = (0, vue.reactive)({});
			const sports = store.config.sports || {};
			const columns = store.config.columns || {};
			const mapping = (0, vue.computed)(() => store.mapping);
			const setupCheck = (0, vue.computed)(() => mapping.value.setup || {});
			const isKept = (key) => (setupCheck.value.kept || []).includes(key);
			const periodsValue = (periods, otHide, soHide) => {
				const extra = [];
				if ("hide" !== otHide) extra.push(s.withOvertime);
				if ("hide" !== soHide) extra.push(s.withShootout);
				const base = s.nPeriods(Number(periods || 0));
				return extra.length ? s.periodsAnd(base, 2 === extra.length ? s.and(extra[0], extra[1]) : extra[0]) : base;
			};
			const pointsValue = (points) => Object.keys(s.pointsKeys).filter((key) => "" !== points?.[key] && void 0 !== points?.[key] && null !== points?.[key]).map((key) => s.pointsKeys[key] + " " + num(points[key])).join(" · ");
			const rows = (0, vue.computed)(() => {
				const m = mapping.value;
				const offered = setupCheck.value.offered || {};
				const site = setupCheck.value.site || {};
				const out = [];
				if (void 0 !== offered.num_of_periods || isKept("num_of_periods")) {
					const kept = isKept("num_of_periods") || isKept("overtimes_hide") || isKept("penalty_hide");
					const pick = (key) => isKept(key) ? site[key] : offered[key];
					out.push({
						key: "periods",
						label: s.periods,
						value: periodsValue(pick("num_of_periods"), pick("overtimes_hide"), pick("penalty_hide")),
						src: kept ? s.periodsKept : s.periodsSrc,
						kept,
						details: []
					});
				}
				const points = m.points || {};
				const value = pointsValue(points.effective);
				const src = [];
				if ("site" === points.source) src.push(s.pointsSite);
				else if ("preset" === points.source) src.push(s.pointsPreset(sports[points.sport] || presetName(points.sport)));
				else if ("filter" === points.source) src.push(s.pointsFilter);
				else if (!value) src.push(s.pointsNone);
				if ((points.kept || []).length) src.push(s.pointsKept);
				if (m.summary?.points_missing && value) src.push(s.pointsMissing(m.summary.points_missing));
				out.push({
					key: "points",
					label: s.points,
					value: value || s.none,
					src: src.join(" "),
					kept: !!(points.kept || []).length,
					details: []
				});
				const termMap = m.positions?.terms || {};
				const terms = Object.values(termMap);
				const used = terms.filter((t) => "unused" !== t.source);
				const create = m.positions?.create || [];
				const siteRows = Array.isArray(site.position) ? site.position : [];
				const slName = (id) => siteRows.find((p) => String(p.id) === String(id))?.name || create.find((p) => String(p.id) === String(id))?.name || id;
				const players = store.report.positions || {};
				const noneN = Object.keys(termMap).filter((id) => "unused" !== termMap[id].source && !termMap[id].sl).reduce((sum, id) => sum + Number(players[id]?.players || 0), 0);
				const details = terms.map((t) => "unused" === t.source ? t.name + " (" + s.positionUnused + ")" : t.name + " → " + (t.sl ? slName(t.sl) : s.positionNone));
				if (!terms.length) out.push({
					key: "positions",
					label: s.positions,
					value: s.none,
					src: s.positionsNoTerms,
					kept: false,
					details: []
				});
				else if (create.length) {
					const unused = terms.filter((t) => "unused" === t.source).map((t) => t.name);
					out.push({
						key: "positions",
						label: s.positions,
						value: s.positionsNew(num(create.length), nameList(create.map((p) => p.name), 4, s)),
						src: s.positionsNewSrc + (unused.length ? " " + s.positionsUnused(nameList(unused, 4, s)) : ""),
						kept: false,
						details
					});
				} else {
					const noMatch = used.filter((t) => !t.sl).map((t) => t.name);
					const mapped = used.filter((t) => t.sl).map((t) => t.name + " → " + slName(t.sl));
					out.push({
						key: "positions",
						label: s.positions,
						value: noMatch.length ? s.positionsNoMatch(nameList(noMatch, 3, s)) : nameList(mapped, 3, s),
						src: noMatch.length ? s.positionsNoneSrc(noneN) : s.positionsAllMatch,
						kept: siteRows.length > 0,
						details
					});
				}
				const stats = m.stats || {};
				const gameN = (stats.game || []).length;
				const seasonN = (stats.season || []).length;
				const newGroup = (stats.groups || []).filter((g) => "new" === g.status).map((g) => g.name);
				const statSrc = [];
				if (!gameN && !seasonN) statSrc.push(s.statsNoneSrc);
				else if (newGroup.length) statSrc.push(s.statsGroupsNew(newGroup.length, nameList(newGroup, 3, s)));
				else if ([...stats.game || [], ...stats.season || []].every((st) => "existing" === st.status)) statSrc.push(s.statsExistingSrc);
				(stats.skipped || []).forEach((st) => {
					statSrc.push(s.statSkipped(st.title, m.stat_skipped?.[st.reason] || st.reason));
				});
				const statLine = (st) => (st.stat?.abbr ? st.stat.abbr + " - " : "") + (st.stat?.name || st.source);
				out.push({
					key: "stats",
					label: s.playerStats,
					value: gameN || seasonN ? s.statsCount(num(gameN), num(seasonN)) : s.none,
					src: statSrc.join(" "),
					kept: false,
					details: [...gameN ? [s.gameStats + ": " + (stats.game || []).map(statLine).join(", ")] : [], ...seasonN ? [s.seasonStats + ": " + (stats.season || []).map(statLine).join(", ")] : []]
				});
				const siteGroups = Array.isArray(site.game_player_groups) ? site.game_player_groups : [];
				if (offered.game_player_groups) out.push({
					key: "lineups",
					label: s.lineupGroups,
					value: offered.game_player_groups.map((g) => g.name).join(", "),
					src: s.lineupNew,
					kept: false,
					details: []
				});
				else if (siteGroups.length && store.report.events.with_lineup) out.push({
					key: "lineups",
					label: s.lineupGroups,
					value: siteGroups.map((g) => g.name).join(", "),
					src: s.lineupKept,
					kept: true,
					details: []
				});
				const ranking = m.ranking || {};
				if ((ranking.rules || []).length) out.push({
					key: "ranking",
					label: s.standingOrder,
					value: ranking.rules.map((key) => columns[key] || key).join(", "),
					src: {
						sportspress: s.rankingSportspress,
						default: s.rankingDefault,
						filter: s.rankingFilter
					}[ranking.source] || "",
					kept: "default" === ranking.source,
					details: []
				});
				return out;
			});
			const note = (0, vue.computed)(() => {
				if (props.note) return props.note;
				return rows.value.some((r) => r.kept) ? s.setupNoteKept : s.setupNote;
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$6, [
					(0, vue.createElementVNode)("h3", null, (0, vue.toDisplayString)((0, vue.unref)(s).sportSetup), 1),
					(0, vue.createElementVNode)("p", _hoisted_2$6, (0, vue.toDisplayString)(note.value), 1),
					(0, vue.renderSlot)(_ctx.$slots, "default"),
					setupCheck.value.error ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_3$6, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(s).setupError(setupCheck.value.error)), 1)])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", {
						class: "sl-spi-setup",
						role: "table",
						"aria-label": (0, vue.unref)(s).setupTable
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (r) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: r.key }, [(0, vue.createElementVNode)("div", _hoisted_5$6, [
							(0, vue.createElementVNode)("span", _hoisted_6$6, (0, vue.toDisplayString)(r.label), 1),
							(0, vue.createElementVNode)("span", _hoisted_7$6, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(r.value), 1), r.src ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_8$6, (0, vue.toDisplayString)(r.src), 1)) : (0, vue.createCommentVNode)("", true)]),
							(0, vue.createElementVNode)("span", _hoisted_9$6, [r.kept ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_10$6, (0, vue.toDisplayString)((0, vue.unref)(s).kept), 1)) : (0, vue.createCommentVNode)("", true), r.details.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 1,
								type: "button",
								class: "button-link",
								"aria-expanded": open[r.key] ? "true" : "false",
								onClick: ($event) => open[r.key] = !open[r.key]
							}, (0, vue.toDisplayString)(open[r.key] ? (0, vue.unref)(s).hide : (0, vue.unref)(s).show), 9, _hoisted_11$6)) : (0, vue.createCommentVNode)("", true)])
						]), open[r.key] ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_12$6, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(r.details, (line) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { key: line }, (0, vue.toDisplayString)(line), 1);
						}), 128))])) : (0, vue.createCommentVNode)("", true)], 64);
					}), 128))], 8, _hoisted_4$6)
				]);
			};
		}
	};
	// src/vue/admin-sp-import/components/StepCheck.vue
	var _hoisted_1$5 = { class: "postbox sl-spi-box" };
	var _hoisted_2$5 = {
		key: 0,
		class: "inside sl-spi-inside"
	};
	var _hoisted_3$5 = {
		key: 0,
		class: "sl-spi-loading"
	};
	var _hoisted_4$5 = {
		key: 1,
		class: "sl-spi-loading"
	};
	var _hoisted_5$5 = { class: "inside sl-spi-inside" };
	var _hoisted_6$5 = { class: "sl-spi-body" };
	var _hoisted_7$5 = { class: "sl-spi-q" };
	var _hoisted_8$5 = { class: "sl-spi-qhint" };
	var _hoisted_9$5 = { class: "sl-spi-itile" };
	var _hoisted_10$5 = { class: "sl-spi-sport-t" };
	var _hoisted_11$5 = {
		key: 0,
		href: "https://wordpress.org/plugins/football-leagues-by-anwppro/",
		target: "_blank",
		rel: "noopener"
	};
	var _hoisted_12$5 = { class: "sl-spi-sec" };
	var _hoisted_13$5 = { class: "sl-spi-tiles" };
	var _hoisted_14$5 = { class: "sl-spi-itile" };
	var _hoisted_15$5 = { class: "sl-spi-tl" };
	var _hoisted_16$5 = {
		key: 0,
		class: "sl-spi-ts"
	};
	var _hoisted_17$4 = { class: "sl-spi-sec" };
	var _hoisted_18$3 = { class: "sl-spi-more" };
	var _hoisted_19$3 = { class: "sl-spi-not" };
	var _hoisted_20$3 = { class: "sl-spi-sec" };
	var _hoisted_21$3 = {
		key: 0,
		class: "sl-spi-ok"
	};
	var _hoisted_22$2 = { key: 1 };
	var _hoisted_23$2 = ["open"];
	var _hoisted_24$2 = { class: "sl-spi-gh" };
	var _hoisted_25$2 = { class: "sl-spi-badge" };
	var _hoisted_26$2 = { class: "sl-spi-frows" };
	var _hoisted_27$2 = { class: "sl-spi-frow" };
	var _hoisted_28$2 = { class: "sl-spi-fn" };
	var _hoisted_29$2 = {
		key: 0,
		class: "sl-spi-fh"
	};
	var _hoisted_30$2 = { class: "sl-spi-fc" };
	var _hoisted_31$2 = ["aria-expanded", "onClick"];
	var _hoisted_32$2 = { key: 1 };
	var _hoisted_33$2 = {
		key: 0,
		class: "sl-spi-ex"
	};
	var _hoisted_34$2 = {
		key: 0,
		class: "sl-spi-note sl-spi-capnote"
	};
	var _hoisted_35$2 = { class: "sl-spi-foot" };
	var _hoisted_36$2 = { class: "sl-spi-meta" };
	var _hoisted_37$2 = ["disabled"];
	var _sfc_main$5 = {
		__name: "StepCheck",
		setup(__props) {
			const store = useSpImportStore();
			const s = getStrings();
			const open = (0, vue.reactive)({});
			const copied = (0, vue.ref)(false);
			const data = (0, vue.computed)(() => store.reportData);
			const report = (0, vue.computed)(() => store.report);
			const mapping = (0, vue.computed)(() => store.mapping);
			const stop = (0, vue.computed)(() => mapping.value.stop || "");
			const sports = store.config.sports || {};
			const termCount = (tax) => Number(report.value.inventory.terms?.[tax]?.n || 0);
			const postCount = (type) => Object.values(report.value.inventory.counts?.[type] || {}).reduce((a, b) => a + b, 0);
			const flagCount = (key) => report.value.flags?.[key]?.count || 0;
			const toggle = (key) => {
				open[key] = !open[key];
			};
			const SPORT_ICONS = {
				basketball: "basketball",
				handball: "handball",
				rugby: "rugby",
				football: "american-football",
				ice_hockey: "ice-hockey",
				volleyball: "volleyball",
				cricket: "cricket",
				baseball: "baseball",
				aussie_rules: "aussie_rules",
				water_polo: "water_polo",
				netball: "netball",
				floorball: "floorball",
				lacrosse: "lacrosse",
				field_hockey: "field_hockey",
				cs: "cs",
				dota2: "dota2",
				lol: "lol"
			};
			const sport = (0, vue.computed)(() => {
				const sp = mapping.value.sport || {};
				if ("fl" === stop.value) return {
					cls: "is-stop",
					icon: "game",
					main: s.sportInSp(s.soccer),
					line: s.soccerLine
				};
				if ("individual" === stop.value) return {
					cls: "is-stop",
					icon: "swords",
					main: s.individualMain(presetName(sp.preset) || s.sportUnknownName),
					line: s.individualLine
				};
				const spName = sports[sp.sport] || presetName(sp.preset) || s.sportUnknownName;
				const siteName = sports[sp.site_sport] || "";
				const icon = SPORT_ICONS[sp.sport] || SPORT_ICONS[sp.site_sport] || "game";
				if (!siteName) return {
					cls: "",
					icon,
					main: s.sportBoth(spName, sports[sp.sport] || spName),
					line: sp.sport ? s.sportNotSet : s.sportUnknown(presetName(sp.preset))
				};
				if (!sp.sport) return {
					cls: "is-warn",
					icon,
					main: s.sportBoth(spName, siteName),
					line: s.sportUnknown(presetName(sp.preset))
				};
				return sp.matches || sp.sport === sp.site_sport ? {
					cls: "",
					icon,
					main: s.sportBoth(spName, siteName),
					line: s.sportSame(siteName)
				} : {
					cls: "is-warn",
					icon,
					main: s.sportBoth(spName, siteName),
					line: s.sportDiffers(siteName)
				};
			});
			const tiles = (0, vue.computed)(() => {
				const r = report.value;
				const plan = mapping.value.plan || {};
				const pd = r.players_data || {};
				const future = Number(r.events.by_status?.future || 0);
				const open_ = Math.max(0, r.events.total - r.events.played - future);
				const games = [];
				if (r.events.total && r.events.played === r.events.total) games.push(s.subGamesAll);
				else if (r.events.total) {
					games.push(s.subPlayed(num(r.events.played)));
					if (future) games.push(s.subToCome(num(future)));
					if (open_) games.push(s.subNoResult(num(open_)));
				}
				const none = (n) => n ? "" : s.noneHere;
				return [
					{
						key: "teams",
						icon: "team",
						n: num(r.people.teams),
						label: s.tiles.teams,
						sub: none(r.people.teams)
					},
					{
						key: "players",
						icon: "player",
						n: num(r.people.players),
						label: s.tiles.players,
						sub: none(r.people.players)
					},
					{
						key: "staff",
						icon: "staff",
						n: num(r.people.staff),
						label: s.tiles.staff,
						sub: none(r.people.staff)
					},
					{
						key: "officials",
						icon: "official",
						n: num(r.people.officials),
						label: s.tiles.officials,
						sub: none(r.people.officials)
					},
					{
						key: "venues",
						icon: "venue",
						n: num(r.people.venues),
						label: s.tiles.venues,
						sub: none(r.people.venues)
					},
					{
						key: "leagues",
						icon: "league",
						n: num(termCount("sp_league")),
						label: s.tiles.leagues,
						sub: ""
					},
					{
						key: "seasons",
						icon: "season",
						n: num(termCount("sp_season")),
						label: s.tiles.seasons,
						sub: ""
					},
					{
						key: "tournaments",
						icon: "tournament",
						n: num(plan.tournaments || 0),
						label: s.tiles.tournaments,
						sub: s.subPairs
					},
					{
						key: "games",
						icon: "game",
						n: num(r.events.total),
						label: s.tiles.games,
						sub: games.join(", ")
					},
					{
						key: "standings",
						icon: "standing",
						n: num(plan.standings || 0),
						label: s.tiles.standings,
						sub: r.tables.total ? s.subTables(r.tables.total) : s.noneHere
					},
					{
						key: "box",
						icon: "stats",
						n: num(pd.games || 0),
						label: s.tiles.box,
						sub: pd.appearances ? s.subPlayerRows(pd.appearances) : s.noneHere
					},
					{
						key: "lineups",
						icon: "formation",
						n: num(r.events.with_lineup || 0),
						label: s.tiles.lineups,
						sub: r.events.with_lineup ? s.subLineups : s.noneHere
					}
				];
			});
			const notMoved = (0, vue.computed)(() => {
				const out = [];
				const tables = flagCount("tables_custom_columns");
				const colNames = (report.value.flags?.columns_custom_equation?.examples || []).map((c) => String(c).toUpperCase());
				const colCount = flagCount("columns_custom_equation");
				const lists = postCount("sp_list");
				const cals = postCount("sp_calendar");
				const spons = postCount("sp_sponsor");
				if (tables) {
					const names = colCount > 4 && colNames.length ? s.and(colNames.slice(0, 4).join(", "), s.moreCount(num(colCount - 4))) : nameList(colNames, 4, s);
					out.push({
						label: s.notColumns,
						desc: names ? s.notColumnsDesc(num(colCount), names, tables) : s.notColumnsDescNoNames(tables)
					});
				}
				if (lists || cals) out.push({
					label: s.notLists,
					desc: s.notListsDesc(num(lists), num(cals))
				});
				if (spons) out.push({
					label: s.notSponsors,
					desc: s.notSponsorsDesc(spons)
				});
				out.push({
					label: s.notSettings,
					desc: s.notSettingsDesc,
					keepCase: true
				});
				return out;
			});
			const SHOWN_ABOVE = [
				"points_rule_unclear",
				"performances_stat_column",
				"players_unmapped_position",
				"site_sport_differs"
			];
			const MAPPING_TWINS = { level_score_decided: "events_level_score_decided" };
			const GROUP_ICONS = {
				fixed: "dashicons-yes-alt",
				check: "dashicons-visibility",
				skip: "dashicons-dismiss"
			};
			const groups = (0, vue.computed)(() => {
				const flags = report.value.flags || {};
				const mapped = mapping.value.summary?.flags || {};
				const big = report.value.events.total > 1e3;
				const rows = {
					fixed: [],
					check: [],
					skip: []
				};
				Object.keys(flags).forEach((flag) => {
					const group = data.value.groups[flag] || "check";
					if (SHOWN_ABOVE.includes(flag) || !rows[group]) return;
					rows[group].push({
						key: flag,
						label: data.value.labels[flag] || flag,
						hint: data.value.hints?.[flag] || "",
						n: flags[flag].count,
						examples: data.value.examples?.[flag] || []
					});
				});
				Object.keys(mapped).forEach((flag) => {
					if (MAPPING_TWINS[flag] && flags[MAPPING_TWINS[flag]]) return;
					rows.fixed.push({
						key: "map-" + flag,
						label: mapping.value.flag_labels?.[flag] || flag,
						hint: "",
						n: mapped[flag].count,
						examples: mapping.value.flag_examples?.[flag] || []
					});
				});
				return [
					"fixed",
					"check",
					"skip"
				].filter((key) => rows[key].length).map((key) => ({
					key,
					title: s.groups[key],
					hint: s.groupHints[key],
					icon: GROUP_ICONS[key],
					open: "check" === key && !big,
					total: rows[key].reduce((sum, r) => sum + r.n, 0),
					rows: rows[key].sort((a, b) => b.n - a.n)
				}));
			});
			const capped = (0, vue.computed)(() => Object.values(report.value.flags || {}).some((f) => f.count > 20));
			const meta = (0, vue.computed)(() => {
				const line = s.checkedMeta(report.value.events.total, (report.value.time_ms / 1e3).toFixed(1));
				return stop.value ? line + " · " + s.nothingToImport : line;
			});
			async function copy() {
				copied.value = await copyText(data.value.text);
				setTimeout(() => {
					copied.value = false;
				}, 2e3);
			}
			function download() {
				downloadJson({
					report: data.value.report,
					mapping: data.value.mapping
				}, "sportspress-check.json");
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$5, [!data.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_2$5, [(0, vue.unref)(store).reportError ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_3$5, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).loadError) + " ", 1), (0, vue.createElementVNode)("button", {
					type: "button",
					class: "button",
					onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(store).loadReport())
				}, (0, vue.toDisplayString)((0, vue.unref)(s).tryAgain), 1)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_4$5, [_cache[2] || (_cache[2] = (0, vue.createElementVNode)("span", { class: "spinner is-active" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).loading), 1)]))])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("div", _hoisted_5$5, [(0, vue.createElementVNode)("div", _hoisted_6$5, [
					(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("p", _hoisted_7$5, (0, vue.toDisplayString)(stop.value ? (0, vue.unref)(s).checkTitleStop : (0, vue.unref)(s).checkTitle), 1), (0, vue.createElementVNode)("p", _hoisted_8$5, (0, vue.toDisplayString)((0, vue.unref)(s).checkHint), 1)]),
					(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-spi-sport", sport.value.cls]) }, [(0, vue.createElementVNode)("span", _hoisted_9$5, [(0, vue.createVNode)(_sfc_main$7, { icon: sport.value.icon }, null, 8, ["icon"])]), (0, vue.createElementVNode)("div", _hoisted_10$5, [
						(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(sport.value.main), 1),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(sport.value.line), 1),
						"fl" === stop.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", _hoisted_11$5, (0, vue.toDisplayString)((0, vue.unref)(s).soccerLink), 1)) : (0, vue.createCommentVNode)("", true)
					])], 2),
					!stop.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
						(0, vue.createElementVNode)("div", _hoisted_12$5, [(0, vue.createElementVNode)("h3", null, (0, vue.toDisplayString)((0, vue.unref)(s).whatMoves), 1), (0, vue.createElementVNode)("div", _hoisted_13$5, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(tiles.value, (t) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: t.key,
								class: "sl-spi-tile"
							}, [(0, vue.createElementVNode)("span", _hoisted_14$5, [(0, vue.createVNode)(_sfc_main$7, { icon: t.icon }, null, 8, ["icon"])]), (0, vue.createElementVNode)("div", null, [
								(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(t.n), 1),
								(0, vue.createElementVNode)("span", _hoisted_15$5, (0, vue.toDisplayString)(t.label), 1),
								t.sub ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_16$5, (0, vue.toDisplayString)(t.sub), 1)) : (0, vue.createCommentVNode)("", true)
							])]);
						}), 128))])]),
						(0, vue.createVNode)(_sfc_main$6),
						(0, vue.createElementVNode)("div", _hoisted_17$4, [(0, vue.createElementVNode)("h3", null, (0, vue.toDisplayString)((0, vue.unref)(s).whatDoesntMove), 1), (0, vue.createElementVNode)("details", _hoisted_18$3, [(0, vue.createElementVNode)("summary", null, (0, vue.toDisplayString)((0, vue.unref)(s).notMovedLine(notMoved.value.map((m, i) => 0 === i || m.keepCase ? m.label : m.label.toLowerCase()).join(", "))), 1), (0, vue.createElementVNode)("div", _hoisted_19$3, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(notMoved.value, (m) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { key: m.label }, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(m.label), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(m.desc), 1)]);
						}), 128))])])]),
						(0, vue.createElementVNode)("div", _hoisted_20$3, [(0, vue.createElementVNode)("h3", null, (0, vue.toDisplayString)((0, vue.unref)(s).whatCheckFound), 1), !groups.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_21$3, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-yes-alt",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).nothingFlagged), 1)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_22$2, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(groups.value, (g) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("details", {
								key: g.key,
								class: "sl-spi-grp",
								open: g.open
							}, [(0, vue.createElementVNode)("summary", null, [
								(0, vue.createElementVNode)("span", {
									class: (0, vue.normalizeClass)(["dashicons", g.icon]),
									"aria-hidden": "true"
								}, null, 2),
								(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(g.title), 1),
								(0, vue.createElementVNode)("span", _hoisted_24$2, (0, vue.toDisplayString)(g.hint), 1),
								(0, vue.createElementVNode)("span", _hoisted_25$2, (0, vue.toDisplayString)((0, vue.unref)(num)(g.total)), 1)
							]), (0, vue.createElementVNode)("div", _hoisted_26$2, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(g.rows, (r) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: r.key }, [(0, vue.createElementVNode)("div", _hoisted_27$2, [
									(0, vue.createElementVNode)("span", _hoisted_28$2, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(r.label), 1), r.hint ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_29$2, (0, vue.toDisplayString)(r.hint), 1)) : (0, vue.createCommentVNode)("", true)]),
									(0, vue.createElementVNode)("span", _hoisted_30$2, (0, vue.toDisplayString)((0, vue.unref)(num)(r.n)), 1),
									r.examples.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
										key: 0,
										type: "button",
										class: "button-link",
										"aria-expanded": open[r.key] ? "true" : "false",
										onClick: ($event) => toggle(r.key)
									}, (0, vue.toDisplayString)(open[r.key] ? (0, vue.unref)(s).hideExamples : (0, vue.unref)(s).showExamples), 9, _hoisted_31$2)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_32$2))
								]), open[r.key] ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_33$2, (0, vue.toDisplayString)(r.examples.join(" · ")), 1)) : (0, vue.createCommentVNode)("", true)], 64);
							}), 128))])], 8, _hoisted_23$2);
						}), 128)), capped.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_34$2, (0, vue.toDisplayString)((0, vue.unref)(s).examplesCap), 1)) : (0, vue.createCommentVNode)("", true)]))])
					], 64)) : (0, vue.createCommentVNode)("", true)
				])]), (0, vue.createElementVNode)("div", _hoisted_35$2, [
					(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button",
						onClick: copy
					}, (0, vue.toDisplayString)(copied.value ? (0, vue.unref)(s).copied : (0, vue.unref)(s).copyReport), 1),
					(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button",
						onClick: download
					}, (0, vue.toDisplayString)((0, vue.unref)(s).downloadJson), 1),
					(0, vue.createElementVNode)("span", _hoisted_36$2, (0, vue.toDisplayString)(meta.value), 1),
					(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-primary sl-spi-push",
						disabled: !!stop.value,
						onClick: _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(store).goOptions())
					}, (0, vue.toDisplayString)((0, vue.unref)(s).continue), 9, _hoisted_37$2)
				])], 64))]);
			};
		}
	};
	// src/vue/admin-sp-import/components/StepOptions.vue
	var _hoisted_1$4 = { class: "sl-spi-stack" };
	var _hoisted_2$4 = {
		key: 0,
		class: "notice notice-warning inline"
	};
	var _hoisted_3$4 = { class: "postbox sl-spi-box" };
	var _hoisted_4$4 = { class: "inside sl-spi-inside" };
	var _hoisted_5$4 = { class: "sl-spi-body" };
	var _hoisted_6$4 = { class: "sl-spi-q" };
	var _hoisted_7$4 = { class: "sl-spi-qhint" };
	var _hoisted_8$4 = {
		key: 0,
		class: "sl-spi-opts"
	};
	var _hoisted_9$4 = [
		"aria-checked",
		"aria-labelledby",
		"onClick"
	];
	var _hoisted_10$4 = ["id"];
	var _hoisted_11$4 = { class: "sl-spi-why" };
	var _hoisted_12$4 = { class: "sl-spi-actions" };
	var _hoisted_13$4 = ["href"];
	var _hoisted_14$4 = { class: "screen-reader-text" };
	var _hoisted_15$4 = ["disabled"];
	var _hoisted_16$4 = {
		key: 0,
		class: "spinner is-active sl-spi-spin"
	};
	var _hoisted_17$3 = {
		key: 1,
		class: "sl-spi-meta"
	};
	var _hoisted_18$2 = { class: "sl-spi-sum" };
	var _hoisted_19$2 = { class: "sl-spi-foot" };
	var _hoisted_20$2 = ["disabled"];
	var _hoisted_21$2 = ["disabled"];
	var _sfc_main$4 = {
		__name: "StepOptions",
		setup(__props) {
			const store = useSpImportStore();
			const s = getStrings();
			const report = (0, vue.computed)(() => store.report);
			const mapping = (0, vue.computed)(() => store.mapping);
			const flagCount = (key) => report.value.flags?.[key]?.count || 0;
			const opts = (0, vue.computed)(() => {
				const out = [];
				const sample = flagCount("objects_sample_data");
				const orphan = Math.max(flagCount("events_no_league"), flagCount("events_no_season"));
				if (sample) out.push({
					key: "include_sample",
					title: s.optSample,
					desc: s.optSampleDesc,
					why: s.optSampleWhy(sample)
				});
				if (report.value.people.officials) out.push({
					key: "official_birthdays",
					title: s.optBirthdays,
					desc: s.optBirthdaysDesc,
					why: s.optBirthdaysWhy
				});
				if (orphan) out.push({
					key: "orphan_events",
					title: s.optOrphans,
					desc: s.optOrphansDesc,
					why: s.optOrphansWhy(orphan)
				});
				return out;
			});
			const plan = (0, vue.computed)(() => mapping.value.plan || {});
			const others = (0, vue.computed)(() => {
				const r = report.value;
				const terms = r.inventory.terms || {};
				return r.people.teams + r.people.players + r.people.staff + r.people.officials + r.people.venues + Number(terms.sp_league?.n || 0) + Number(terms.sp_season?.n || 0) + (plan.value.tournaments || 0) + (plan.value.standings || 0);
			});
			const willCreate = (0, vue.computed)(() => {
				const r = report.value;
				const rows = r.players_data?.appearances || 0;
				const k = s.willCreateKinds;
				const list = [
					k.teams(r.people.teams),
					k.players(r.people.players),
					k.tournaments(plan.value.tournaments || 0),
					k.games(r.events.total),
					k.standings(plan.value.standings || 0)
				].join(", ");
				return s.willCreateText(others.value + r.events.total, list) + (rows ? s.willCreateRows(rows) : "");
			});
			const setupNote = (0, vue.computed)(() => {
				const setup = mapping.value.setup || {};
				const stats = (mapping.value.stats?.game || []).concat(mapping.value.stats?.season || []).filter((st) => "new" === st.status).length;
				const write = (setup.write || []).length;
				return (write || stats ? s.setupSummary(num(write), num(stats)) + " " : "") + s.setupReview;
			});
			const timeLine = (0, vue.computed)(() => {
				const r = report.value;
				const seconds = 2 * (r.events.total * .024 + (r.players_data?.games || 0) * .005 + others.value * .005);
				return seconds < 60 ? s.timeTextShort : s.timeText(s.minutes(Math.ceil(seconds / 60)));
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$4, [(0, vue.unref)(store).stopError ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_2$4, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(store).stopError), 1)])) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("div", _hoisted_3$4, [(0, vue.createElementVNode)("div", _hoisted_4$4, [(0, vue.createElementVNode)("div", _hoisted_5$4, [
					(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("p", _hoisted_6$4, (0, vue.toDisplayString)((0, vue.unref)(s).optionsTitle), 1), (0, vue.createElementVNode)("p", _hoisted_7$4, (0, vue.toDisplayString)(opts.value.length ? (0, vue.unref)(s).optionsHint : (0, vue.unref)(s).noOptions), 1)]),
					opts.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_8$4, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(opts.value, (o) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: o.key,
							class: "sl-spi-opt"
						}, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: (0, vue.normalizeClass)(["sl-spi-switch", { "is-on": (0, vue.unref)(store).options[o.key] }]),
							role: "switch",
							"aria-checked": (0, vue.unref)(store).options[o.key] ? "true" : "false",
							"aria-labelledby": "sl-spi-opt-" + o.key,
							onClick: ($event) => (0, vue.unref)(store).options[o.key] = !(0, vue.unref)(store).options[o.key]
						}, [..._cache[3] || (_cache[3] = [(0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)])], 10, _hoisted_9$4), (0, vue.createElementVNode)("div", null, [
							(0, vue.createElementVNode)("b", { id: "sl-spi-opt-" + o.key }, (0, vue.toDisplayString)(o.title), 9, _hoisted_10$4),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(o.desc), 1),
							(0, vue.createElementVNode)("span", _hoisted_11$4, (0, vue.toDisplayString)(o.why), 1)
						])]);
					}), 128))])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createVNode)(_sfc_main$6, { note: setupNote.value }, {
						default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_12$4, [
							(0, vue.createElementVNode)("a", {
								href: (0, vue.unref)(store).config.sport_setup_url,
								class: "button",
								target: "_blank",
								rel: "noopener"
							}, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).openSportSetup), 1), (0, vue.createElementVNode)("span", _hoisted_14$4, (0, vue.toDisplayString)((0, vue.unref)(s).newTab), 1)], 8, _hoisted_13$4),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button",
								disabled: (0, vue.unref)(store).reportLoading || (0, vue.unref)(store).running,
								onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(store).loadReport())
							}, (0, vue.toDisplayString)((0, vue.unref)(s).checkAgain), 9, _hoisted_15$4),
							(0, vue.unref)(store).reportLoading ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_16$4)) : (0, vue.unref)(store).reportError ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_17$3, (0, vue.toDisplayString)((0, vue.unref)(s).loadError), 1)) : (0, vue.createCommentVNode)("", true)
						])]),
						_: 1
					}, 8, ["note"]),
					(0, vue.createElementVNode)("dl", _hoisted_18$2, [
						(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(s).willCreate), 1),
						(0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(willCreate.value), 1),
						(0, vue.unref)(store).config.active_season_unset ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(s).activeSeason), 1), (0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)((0, vue.unref)(s).activeSeasonText), 1)], 64)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(s).time), 1),
						(0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(timeLine.value), 1)
					])
				])]), (0, vue.createElementVNode)("div", _hoisted_19$2, [(0, vue.createElementVNode)("button", {
					type: "button",
					class: "button",
					disabled: (0, vue.unref)(store).running,
					onClick: _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(store).goCheck())
				}, (0, vue.toDisplayString)((0, vue.unref)(s).back), 9, _hoisted_20$2), (0, vue.createElementVNode)("button", {
					type: "button",
					class: "button button-primary sl-spi-push",
					disabled: (0, vue.unref)(store).running,
					onClick: _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(store).startImport((0, vue.unref)(s)))
				}, (0, vue.toDisplayString)((0, vue.unref)(s).startImport), 9, _hoisted_21$2)])])]);
			};
		}
	};
	// src/vue/admin-sp-import/components/StepImport.vue
	var _hoisted_1$3 = { class: "sl-spi-stack" };
	var _hoisted_2$3 = {
		key: 0,
		class: "notice notice-warning inline"
	};
	var _hoisted_3$3 = { class: "postbox sl-spi-box" };
	var _hoisted_4$3 = { class: "inside sl-spi-inside" };
	var _hoisted_5$3 = { class: "sl-spi-body" };
	var _hoisted_6$3 = { class: "sl-spi-q" };
	var _hoisted_7$3 = { class: "sl-spi-qhint" };
	var _hoisted_8$3 = { class: "sl-spi-total" };
	var _hoisted_9$3 = ["aria-label", "aria-valuenow"];
	var _hoisted_10$3 = { class: "sl-spi-irows" };
	var _hoisted_11$3 = { class: "sl-spi-cnt" };
	var _hoisted_12$3 = { class: "sl-spi-st" };
	var _hoisted_13$3 = { class: "sl-spi-mbar" };
	var _hoisted_14$3 = {
		key: 1,
		class: "spinner is-active sl-spi-spin"
	};
	var _hoisted_15$3 = { key: 2 };
	var _hoisted_16$3 = { class: "sl-spi-foot" };
	var _hoisted_17$2 = ["disabled"];
	var _sfc_main$3 = {
		__name: "StepImport",
		setup(__props) {
			const store = useSpImportStore();
			const s = getStrings();
			const steps = store.config.steps || [];
			const stepName = (step) => s.writerSteps[step] || step;
			const cursorStep = (0, vue.computed)(() => store.progress?.cursor?.step || "");
			const gamesTotal = (0, vue.computed)(() => store.report?.events?.total || 0);
			const boxTotal = (0, vue.computed)(() => store.report?.players_data?.games || 0);
			const hint = (0, vue.computed)(() => {
				if (store.running) return s.importingHint;
				return store.stopError ? s.importStoppedHint : s.importPausedHint;
			});
			const countsText = (c) => {
				const parts = [];
				if (c.created) parts.push(s.nCreated(c.created));
				if (c.updated) parts.push(s.nUpdated(c.updated));
				if (c.unchanged) parts.push(s.nUnchanged(c.unchanged));
				if (c.skipped) parts.push(s.nSkipped(c.skipped));
				return parts.join(", ");
			};
			const toGo = (step) => {
				const r = store.report;
				if (!r) return "";
				switch (step) {
					case "games": return r.events.total ? s.gamesToGo(r.events.total) : "";
					case "rosters": return r.people.teams ? s.teamsToGo(r.people.teams) : "";
					case "players_data": return boxTotal.value ? s.gamesToGo(boxTotal.value) : "";
					case "standings": return store.mapping?.plan?.standings ? s.toGo(num(store.mapping.plan.standings)) : "";
					case "finish": return s.activeSeason;
					default: return "";
				}
			};
			const rows = (0, vue.computed)(() => {
				const progressSteps = store.progress?.steps || {};
				return steps.map((step) => {
					const c = progressSteps[step] || {};
					const done = !!c.done;
					const cur = !done && step === cursorStep.value;
					const seen = (c.created || 0) + (c.updated || 0) + (c.unchanged || 0) + (c.skipped || 0);
					let counts = done || cur ? countsText(c) : toGo(step);
					if (done && "config" === step) counts = s.configDone(num((store.mapping?.setup?.write || []).length), num(c.created || 0));
					let fraction = null;
					const total = {
						games: gamesTotal.value,
						players_data: boxTotal.value
					}[step] || 0;
					if (total && cur) {
						fraction = Math.min(1, seen / total);
						counts = s.nOf(num(seen), num(total)) + (counts ? " · " + counts : "");
					}
					let state = s.stateWaiting;
					if (done) state = s.stateDone;
					else if (cur) state = store.stopError ? s.stateStopped : s.statePaused;
					return {
						step,
						label: stepName(step),
						counts,
						cur,
						wait: !done && !cur,
						fraction,
						state,
						icon: done ? "dashicons-yes-alt is-done" : cur ? "dashicons-update" : "dashicons-marker"
					};
				});
			});
			const stepIndex = (0, vue.computed)(() => Math.max(0, steps.indexOf(cursorStep.value)));
			const curRow = (0, vue.computed)(() => rows.value[stepIndex.value]);
			const gamesPart = (0, vue.computed)(() => {
				const total = {
					games: gamesTotal.value,
					players_data: boxTotal.value
				}[cursorStep.value] || 0;
				const c = store.progress?.steps?.[cursorStep.value] || {};
				return total ? s.nOf(num((c.created || 0) + (c.updated || 0) + (c.unchanged || 0) + (c.skipped || 0)), num(total)) : "";
			});
			const percent = (0, vue.computed)(() => {
				const part = curRow.value && null !== curRow.value.fraction ? curRow.value.fraction : 0;
				return Math.round((stepIndex.value + part) / (steps.length || 1) * 100);
			});
			const totalLine = (0, vue.computed)(() => {
				const parts = [s.stepOf(stepIndex.value + 1, steps.length, stepName(cursorStep.value) + (gamesPart.value ? " " + gamesPart.value : ""))];
				if (store.elapsedMs) parts.push(duration(store.elapsedMs));
				return parts.join(" · ");
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$3, [(0, vue.unref)(store).stopError ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_2$3, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(s).stoppedNotice(stepName(cursorStep.value) + (gamesPart.value ? ", " + gamesPart.value : ""), (0, vue.unref)(store).stopError)), 1)])) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("div", _hoisted_3$3, [(0, vue.createElementVNode)("div", _hoisted_4$3, [(0, vue.createElementVNode)("div", _hoisted_5$3, [
					(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("p", _hoisted_6$3, (0, vue.toDisplayString)((0, vue.unref)(store).running ? (0, vue.unref)(s).importing : (0, vue.unref)(s).importPaused), 1), (0, vue.createElementVNode)("p", _hoisted_7$3, (0, vue.toDisplayString)(hint.value), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_8$3, [(0, vue.createElementVNode)("div", {
						class: "sl-spi-prog",
						role: "progressbar",
						"aria-label": (0, vue.unref)(s).importProgress,
						"aria-valuemin": "0",
						"aria-valuemax": "100",
						"aria-valuenow": percent.value
					}, [(0, vue.createElementVNode)("i", { style: (0, vue.normalizeStyle)({ width: percent.value + "%" }) }, null, 4)], 8, _hoisted_9$3), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(totalLine.value), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_10$3, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (r) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: r.step,
							class: (0, vue.normalizeClass)(["sl-spi-irow", {
								"is-cur": r.cur,
								"is-wait": r.wait
							}])
						}, [
							(0, vue.createElementVNode)("span", {
								class: (0, vue.normalizeClass)(["dashicons sl-spi-ic", r.icon]),
								"aria-hidden": "true"
							}, null, 2),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(r.label), 1),
							(0, vue.createElementVNode)("span", _hoisted_11$3, (0, vue.toDisplayString)(r.counts), 1),
							(0, vue.createElementVNode)("span", _hoisted_12$3, [r.cur && r.fraction !== null && (0, vue.unref)(store).running ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("span", _hoisted_13$3, [(0, vue.createElementVNode)("i", { style: (0, vue.normalizeStyle)({ width: Math.round(r.fraction * 100) + "%" }) }, null, 4)]), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(Math.round(r.fraction * 100)) + "%", 1)], 64)) : r.cur && (0, vue.unref)(store).running ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_14$3)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_15$3, (0, vue.toDisplayString)(r.state), 1))])
						], 2);
					}), 128))])
				])]), (0, vue.createElementVNode)("div", _hoisted_16$3, [(0, vue.unref)(store).running ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
					key: 0,
					type: "button",
					class: "button",
					disabled: (0, vue.unref)(store).pauseRequested,
					onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(store).pause())
				}, (0, vue.toDisplayString)((0, vue.unref)(store).pauseRequested ? (0, vue.unref)(s).pausing : (0, vue.unref)(s).pause), 9, _hoisted_17$2)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
					key: 1,
					type: "button",
					class: "button button-primary sl-spi-push",
					onClick: _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(store).runLoop((0, vue.unref)(s)))
				}, (0, vue.toDisplayString)((0, vue.unref)(s).resume), 1))])])]);
			};
		}
	};
	// src/vue/admin-sp-import/components/VerifyBox.vue
	var _hoisted_1$2 = { class: "postbox sl-spi-box" };
	var _hoisted_2$2 = { class: "postbox-header" };
	var _hoisted_3$2 = { class: "hndle" };
	var _hoisted_4$2 = {
		key: 0,
		class: "inside sl-spi-inside"
	};
	var _hoisted_5$2 = { class: "sl-spi-body sl-spi-gap-12" };
	var _hoisted_6$2 = { class: "notice notice-error inline sl-spi-m0" };
	var _hoisted_7$2 = {
		key: 1,
		class: "inside sl-spi-inside"
	};
	var _hoisted_8$2 = { class: "sl-spi-loading" };
	var _hoisted_9$2 = {
		key: 2,
		class: "inside sl-spi-inside"
	};
	var _hoisted_10$2 = { class: "sl-spi-body" };
	var _hoisted_11$2 = { class: "sl-spi-note sl-spi-m0" };
	var _hoisted_12$2 = ["aria-label"];
	var _hoisted_13$2 = {
		class: "sl-spi-vrow is-head",
		role: "row"
	};
	var _hoisted_14$2 = { role: "columnheader" };
	var _hoisted_15$2 = {
		class: "sl-spi-n",
		role: "columnheader"
	};
	var _hoisted_16$2 = {
		class: "sl-spi-n",
		role: "columnheader"
	};
	var _hoisted_17$1 = { role: "columnheader" };
	var _hoisted_18$1 = {
		class: "sl-spi-vrow",
		role: "row"
	};
	var _hoisted_19$1 = { role: "cell" };
	var _hoisted_20$1 = {
		class: "sl-spi-n",
		role: "cell"
	};
	var _hoisted_21$1 = {
		class: "sl-spi-n",
		role: "cell"
	};
	var _hoisted_22$1 = {
		class: "sl-spi-r",
		role: "cell"
	};
	var _hoisted_23$1 = { class: "sl-spi-badge is-warn" };
	var _hoisted_24$1 = ["aria-expanded", "onClick"];
	var _hoisted_25$1 = { class: "sl-spi-badge" };
	var _hoisted_26$1 = ["aria-expanded", "onClick"];
	var _hoisted_27$1 = { class: "sl-spi-badge is-warn" };
	var _hoisted_28$1 = {
		class: "sl-spi-vlink",
		href: "#sl-spi-v-standings"
	};
	var _hoisted_29$1 = {
		key: 0,
		class: "sl-spi-vex",
		role: "row"
	};
	var _hoisted_30$1 = { role: "cell" };
	var _hoisted_31$1 = {
		key: 1,
		class: "sl-spi-vex",
		role: "row"
	};
	var _hoisted_32$1 = { role: "cell" };
	var _hoisted_33$1 = { class: "sl-spi-checks" };
	var _hoisted_34$1 = { class: "sl-spi-check" };
	var _hoisted_35$1 = { class: "sl-spi-cd" };
	var _hoisted_36$1 = {
		key: 0,
		class: "sl-spi-cd"
	};
	var _hoisted_37$1 = { class: "sl-spi-check" };
	var _hoisted_38 = {
		key: 0,
		class: "sl-spi-cd"
	};
	var _hoisted_39 = {
		key: 1,
		class: "sl-spi-cd"
	};
	var _hoisted_40 = { class: "sl-spi-cd" };
	var _hoisted_41 = ["href"];
	var _hoisted_42 = {
		key: 0,
		class: "sl-spi-cd"
	};
	var _hoisted_43 = { class: "sl-spi-cd" };
	var _hoisted_44 = ["href"];
	var _hoisted_45 = {
		key: 0,
		id: "sl-spi-v-standings",
		class: "sl-spi-check"
	};
	var _hoisted_46 = {
		key: 0,
		class: "sl-spi-cd"
	};
	var _hoisted_47 = { class: "sl-spi-cd" };
	var _hoisted_48 = { class: "sl-spi-vst-h" };
	var _hoisted_49 = {
		key: 0,
		class: "sl-spi-badge is-warn"
	};
	var _hoisted_50 = ["href"];
	var _hoisted_51 = ["href"];
	/**
	* Verify box (9c.7b, board 9c.6a "Report + Verify"): REST `verify` - counts per kind (only the kinds that aren't
	* exact go in the table), games + box scores compared, standings vs a count of the SportsPress results with the games
	* that explain each difference.
	*/
	var _sfc_main$2 = {
		__name: "VerifyBox",
		setup(__props) {
			const store = useSpImportStore();
			const s = getStrings();
			const open = (0, vue.reactive)({});
			const allStandings = (0, vue.ref)(false);
			const v = (0, vue.computed)(() => store.verifyData?.ran ? store.verifyData : null);
			const box = (0, vue.computed)(() => v.value?.players_data || {
				checked: 0,
				differ: 0,
				fields: {},
				examples: []
			});
			const names = (0, vue.computed)(() => v.value?.names || {
				sources: {},
				sl: {}
			});
			const source = (key) => names.value.sources?.[key] || key;
			const sl = (id) => names.value.sl?.[id] || "#" + id;
			const label = (key) => v.value?.labels?.[key] || key;
			function fieldLabel(field) {
				if (store.config.columns?.[field]) return store.config.columns[field];
				if (field.startsWith("stat:")) return s.statN(field.slice(5));
				return s.gameFields[field] || field;
			}
			const fieldCounts = (fields) => Object.entries(fields || {}).map(([f, n]) => fieldLabel(f) + " " + num(n)).join(", ");
			const isOpen = (key) => !!open[key];
			const toggle = (key) => {
				open[key] = !open[key];
			};
			const kinds = (0, vue.computed)(() => Object.entries(v.value?.counts || {}).map(([kind, c]) => {
				const reasons = Object.entries(c.reasons || {}).map(([reason, r]) => ({
					reason,
					label: label(reason),
					n: r.n,
					shown: r.examples.length,
					names: r.examples.map(source).join(" · ")
				})).sort((a, b) => b.n - a.n);
				return {
					kind,
					label: "tables" === kind ? s.leagueTables : s.tiles[kind] || kind,
					source: c.source,
					imported: c.imported,
					skipped: c.skipped,
					missing: c.missing,
					missingNames: (c.examples || []).map(source).join(" · ") + (c.missing > (c.examples || []).length ? " · " + s.andMore(c.missing - c.examples.length) : ""),
					reasons,
					differ: "standings" === kind ? v.value.standings.differ : 0,
					exact: c.source === c.imported
				};
			}));
			const exact = (0, vue.computed)(() => kinds.value.filter((k) => k.exact));
			const rest = (0, vue.computed)(() => kinds.value.filter((k) => !k.exact));
			const rows = (0, vue.computed)(() => kinds.value.filter((k) => !k.exact || k.differ));
			const anyMissing = (0, vue.computed)(() => kinds.value.some((k) => k.missing));
			const gamesIcon = (0, vue.computed)(() => {
				if (v.value.games.differ || box.value.differ) return "dashicons-warning";
				return v.value.games.checked ? "dashicons-yes-alt" : "dashicons-minus";
			});
			const unexplained = (0, vue.computed)(() => v.value.standings.differ - (v.value.standings.explained || 0));
			const standings = (0, vue.computed)(() => (v.value?.standings?.examples || []).map((st) => {
				const teams = {};
				const reasons = {};
				st.rows.forEach((r) => {
					(teams[r.team_id] || (teams[r.team_id] = {
						team_id: r.team_id,
						cells: []
					})).cells.push(s.expectedActual(fieldLabel(r.field), r.expected, r.actual));
					r.reasons.forEach((reason) => {
						reasons[reason.flag + "|" + reason.source] = reason;
					});
				});
				return Object.assign({}, st, {
					teams: Object.values(teams).map((t) => Object.assign(t, { cells: t.cells.join("; ") })),
					reasons: Object.values(reasons)
				});
			}));
			const standingsShown = (0, vue.computed)(() => allStandings.value ? standings.value : standings.value.slice(0, 3));
			(0, vue.onMounted)(() => {
				if (!store.verifyData && !store.verifyError) store.loadVerify(s);
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$2, [(0, vue.createElementVNode)("div", _hoisted_2$2, [(0, vue.createElementVNode)("h2", _hoisted_3$2, (0, vue.toDisplayString)((0, vue.unref)(s).verifyTitle), 1)]), (0, vue.unref)(store).verifyError ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_4$2, [(0, vue.createElementVNode)("div", _hoisted_5$2, [(0, vue.createElementVNode)("div", _hoisted_6$2, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(s).verifyFailed((0, vue.unref)(store).verifyError)), 1)]), (0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("button", {
					type: "button",
					class: "button",
					onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(store).loadVerify((0, vue.unref)(s)))
				}, (0, vue.toDisplayString)((0, vue.unref)(s).tryAgain), 1)])])])) : !v.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_7$2, [(0, vue.createElementVNode)("p", _hoisted_8$2, [_cache[2] || (_cache[2] = (0, vue.createElementVNode)("span", { class: "spinner is-active" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).verifying), 1)])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_9$2, [(0, vue.createElementVNode)("div", _hoisted_10$2, [
					(0, vue.createElementVNode)("p", _hoisted_11$2, (0, vue.toDisplayString)((0, vue.unref)(s).verifyHint), 1),
					rows.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						class: "sl-spi-vt",
						role: "table",
						"aria-label": (0, vue.unref)(s).verifyTable
					}, [(0, vue.createElementVNode)("div", _hoisted_13$2, [
						(0, vue.createElementVNode)("span", _hoisted_14$2, (0, vue.toDisplayString)((0, vue.unref)(s).colKind), 1),
						(0, vue.createElementVNode)("span", _hoisted_15$2, (0, vue.toDisplayString)((0, vue.unref)(s).colSportsPress), 1),
						(0, vue.createElementVNode)("span", _hoisted_16$2, (0, vue.toDisplayString)((0, vue.unref)(s).colSportsLeagues), 1),
						(0, vue.createElementVNode)("span", _hoisted_17$1, (0, vue.toDisplayString)((0, vue.unref)(s).colResult), 1)
					]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (k) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: k.kind }, [
							(0, vue.createElementVNode)("div", _hoisted_18$1, [
								(0, vue.createElementVNode)("span", _hoisted_19$1, (0, vue.toDisplayString)(k.label), 1),
								(0, vue.createElementVNode)("span", _hoisted_20$1, (0, vue.toDisplayString)((0, vue.unref)(num)(k.source)), 1),
								(0, vue.createElementVNode)("span", _hoisted_21$1, (0, vue.toDisplayString)((0, vue.unref)(num)(k.imported)), 1),
								(0, vue.createElementVNode)("span", _hoisted_22$1, [
									k.missing ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("span", _hoisted_23$1, (0, vue.toDisplayString)((0, vue.unref)(s).nMissing(k.missing)), 1), (0, vue.createElementVNode)("button", {
										type: "button",
										class: "button-link",
										"aria-expanded": isOpen(k.kind + ":missing"),
										onClick: ($event) => toggle(k.kind + ":missing")
									}, (0, vue.toDisplayString)(isOpen(k.kind + ":missing") ? (0, vue.unref)(s).hide : (0, vue.unref)(s).showExamples), 9, _hoisted_24$1)], 64)) : (0, vue.createCommentVNode)("", true),
									k.skipped ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("span", _hoisted_25$1, (0, vue.toDisplayString)((0, vue.unref)(s).nSkipped(k.skipped)), 1), k.reasons.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
										key: 0,
										type: "button",
										class: "button-link",
										"aria-expanded": isOpen(k.kind + ":why"),
										onClick: ($event) => toggle(k.kind + ":why")
									}, (0, vue.toDisplayString)(isOpen(k.kind + ":why") ? (0, vue.unref)(s).hide : (0, vue.unref)(s).why), 9, _hoisted_26$1)) : (0, vue.createCommentVNode)("", true)], 64)) : (0, vue.createCommentVNode)("", true),
									k.differ ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.createElementVNode)("span", _hoisted_27$1, (0, vue.toDisplayString)((0, vue.unref)(s).nDiffer(k.differ)), 1), (0, vue.createElementVNode)("a", _hoisted_28$1, (0, vue.toDisplayString)((0, vue.unref)(s).seeBelow), 1)], 64)) : (0, vue.createCommentVNode)("", true)
								])
							]),
							isOpen(k.kind + ":missing") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_29$1, [(0, vue.createElementVNode)("span", _hoisted_30$1, (0, vue.toDisplayString)(k.missingNames), 1)])) : (0, vue.createCommentVNode)("", true),
							isOpen(k.kind + ":why") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_31$1, [(0, vue.createElementVNode)("span", _hoisted_32$1, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(k.reasons, (r) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: r.reason,
									class: "sl-spi-vreason"
								}, [
									(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(r.label), 1),
									(0, vue.createTextVNode)(" (" + (0, vue.toDisplayString)((0, vue.unref)(num)(r.n)) + "): " + (0, vue.toDisplayString)(r.names), 1),
									r.n > r.shown ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)(" · " + (0, vue.toDisplayString)((0, vue.unref)(s).andMore(r.n - r.shown)), 1)], 64)) : (0, vue.createCommentVNode)("", true)
								]);
							}), 128))])])) : (0, vue.createCommentVNode)("", true)
						], 64);
					}), 128))], 8, _hoisted_12$2)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_33$1, [
						(0, vue.createElementVNode)("div", _hoisted_34$1, [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(["dashicons", anyMissing.value ? "dashicons-warning" : "dashicons-yes-alt"]),
							"aria-hidden": "true"
						}, null, 2), (0, vue.createElementVNode)("span", null, [
							(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(s).countsMatch(exact.value.length, kinds.value.length)), 1),
							(0, vue.createElementVNode)("span", _hoisted_35$1, (0, vue.toDisplayString)(exact.value.map((k) => k.label).join(", ") + "." + (rest.value.length ? " " + (0, vue.unref)(s).countsMatchRest : "")), 1),
							anyMissing.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_36$1, (0, vue.toDisplayString)((0, vue.unref)(s).countsMissing), 1)) : (0, vue.createCommentVNode)("", true)
						])]),
						(0, vue.createElementVNode)("div", _hoisted_37$1, [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(["dashicons", gamesIcon.value]),
							"aria-hidden": "true"
						}, null, 2), (0, vue.createElementVNode)("span", null, [
							(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(s).gamesCompared(v.value.games.checked)), 1),
							!v.value.games.checked ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_38, (0, vue.toDisplayString)((0, vue.unref)(s).gamesNone), 1)) : !v.value.games.differ ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_39, (0, vue.toDisplayString)((0, vue.unref)(s).gamesAllMatch + (box.value.checked && !box.value.differ ? " " + (0, vue.unref)(s).boxAllMatch(box.value.checked) : "")), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [
								(0, vue.createElementVNode)("span", _hoisted_40, (0, vue.toDisplayString)((0, vue.unref)(s).gamesDiffer(v.value.games.differ)) + " " + (0, vue.toDisplayString)(fieldCounts(v.value.games.fields)), 1),
								((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(v.value.games.examples, (e, i) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: "g" + i,
										class: "sl-spi-cd"
									}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(source(e.source)) + " - " + (0, vue.toDisplayString)((0, vue.unref)(s).expectedActual(fieldLabel(e.field), e.expected, e.actual)) + " ", 1), e.game_id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
										key: 0,
										href: (0, vue.unref)(store).config.edit_url + e.game_id
									}, (0, vue.toDisplayString)((0, vue.unref)(s).openGame), 9, _hoisted_41)) : (0, vue.createCommentVNode)("", true)]);
								}), 128)),
								box.value.checked && !box.value.differ ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_42, (0, vue.toDisplayString)((0, vue.unref)(s).boxAllMatch(box.value.checked)), 1)) : (0, vue.createCommentVNode)("", true)
							], 64)),
							box.value.differ ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, [(0, vue.createElementVNode)("span", _hoisted_43, (0, vue.toDisplayString)((0, vue.unref)(s).boxDiffer(box.value.differ, box.value.checked)) + " " + (0, vue.toDisplayString)(fieldCounts(box.value.fields)), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(box.value.examples, (e, i) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: "p" + i,
									class: "sl-spi-cd"
								}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(source(e.source)) + ", " + (0, vue.toDisplayString)(sl(e.player_id)) + " - " + (0, vue.toDisplayString)((0, vue.unref)(s).expectedActual(fieldLabel(e.field), e.expected, e.actual)) + " ", 1), (0, vue.createElementVNode)("a", { href: (0, vue.unref)(store).config.edit_url + e.game_id }, (0, vue.toDisplayString)((0, vue.unref)(s).openGame), 9, _hoisted_44)]);
							}), 128))], 64)) : (0, vue.createCommentVNode)("", true)
						])]),
						v.value.standings.checked ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_45, [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(["dashicons", v.value.standings.differ ? "dashicons-warning" : "dashicons-yes-alt"]),
							"aria-hidden": "true"
						}, null, 2), (0, vue.createElementVNode)("span", null, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(s).standingsMatch(v.value.standings.checked - v.value.standings.differ, v.value.standings.checked)), 1), !v.value.standings.differ ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_46, (0, vue.toDisplayString)((0, vue.unref)(s).standingsAllMatch), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [
							(0, vue.createElementVNode)("span", _hoisted_47, (0, vue.toDisplayString)(unexplained.value ? (0, vue.unref)(s).standingsUnexplained(unexplained.value) : (0, vue.unref)(s).standingsExplained(v.value.standings.differ)), 1),
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(standingsShown.value, (st) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: st.source,
									class: "sl-spi-vst"
								}, [
									(0, vue.createElementVNode)("span", _hoisted_48, [
										(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(source(st.source)), 1),
										!st.explained ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_49, (0, vue.toDisplayString)((0, vue.unref)(s).noReason), 1)) : (0, vue.createCommentVNode)("", true),
										st.standing_id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
											key: 1,
											href: (0, vue.unref)(store).config.edit_url + st.standing_id
										}, (0, vue.toDisplayString)((0, vue.unref)(s).openStanding), 9, _hoisted_50)) : (0, vue.createCommentVNode)("", true)
									]),
									((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(st.teams, (t) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
											key: t.team_id,
											class: "sl-spi-cd"
										}, (0, vue.toDisplayString)(sl(t.team_id)) + " - " + (0, vue.toDisplayString)(t.cells), 1);
									}), 128)),
									((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(st.reasons, (r) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
											key: r.flag + r.source,
											class: "sl-spi-vwhy"
										}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(label(r.flag)) + ": " + (0, vue.toDisplayString)(source(r.source)) + " ", 1), r.game_id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
											key: 0,
											href: (0, vue.unref)(store).config.edit_url + r.game_id
										}, (0, vue.toDisplayString)((0, vue.unref)(s).openGame), 9, _hoisted_51)) : (0, vue.createCommentVNode)("", true)]);
									}), 128)),
									((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(st.table_reasons, (tr) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
											key: tr,
											class: "sl-spi-vwhy"
										}, (0, vue.toDisplayString)(label(tr)), 1);
									}), 128))
								]);
							}), 128)),
							standings.value.length > standingsShown.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 0,
								type: "button",
								class: "button-link",
								onClick: _cache[1] || (_cache[1] = ($event) => allStandings.value = true)
							}, (0, vue.toDisplayString)((0, vue.unref)(s).andMore(standings.value.length - standingsShown.value.length)), 1)) : (0, vue.createCommentVNode)("", true)
						], 64))])])) : (0, vue.createCommentVNode)("", true)
					])
				])]))]);
			};
		}
	};
	// src/vue/admin-sp-import/components/StepReport.vue
	var _hoisted_1$1 = { class: "sl-spi-stack" };
	var _hoisted_2$1 = { class: "notice notice-success inline" };
	var _hoisted_3$1 = { class: "postbox sl-spi-box" };
	var _hoisted_4$1 = { class: "postbox-header" };
	var _hoisted_5$1 = { class: "hndle" };
	var _hoisted_6$1 = { class: "inside sl-spi-inside" };
	var _hoisted_7$1 = { class: "sl-spi-body" };
	var _hoisted_8$1 = ["aria-label"];
	var _hoisted_9$1 = {
		class: "sl-spi-rrow is-head",
		role: "row"
	};
	var _hoisted_10$1 = { role: "columnheader" };
	var _hoisted_11$1 = {
		class: "sl-spi-n",
		role: "columnheader"
	};
	var _hoisted_12$1 = {
		class: "sl-spi-n",
		role: "columnheader"
	};
	var _hoisted_13$1 = {
		key: 0,
		class: "sl-spi-n",
		role: "columnheader"
	};
	var _hoisted_14$1 = {
		class: "sl-spi-n",
		role: "columnheader"
	};
	var _hoisted_15$1 = { role: "cell" };
	var _hoisted_16$1 = {
		class: "sl-spi-n",
		role: "cell"
	};
	var _hoisted_17 = {
		class: "sl-spi-n",
		role: "cell"
	};
	var _hoisted_18 = {
		key: 0,
		class: "sl-spi-n",
		role: "cell"
	};
	var _hoisted_19 = {
		class: "sl-spi-n",
		role: "cell"
	};
	var _hoisted_20 = {
		key: 0,
		class: "sl-spi-ok"
	};
	var _hoisted_21 = { key: 1 };
	var _hoisted_22 = ["open"];
	var _hoisted_23 = { class: "sl-spi-gh" };
	var _hoisted_24 = { class: "sl-spi-badge" };
	var _hoisted_25 = { class: "sl-spi-frows" };
	var _hoisted_26 = { class: "sl-spi-fn" };
	var _hoisted_27 = { class: "sl-spi-fc" };
	var _hoisted_28 = { class: "sl-spi-foot" };
	var _hoisted_29 = { class: "postbox sl-spi-box" };
	var _hoisted_30 = { class: "postbox-header" };
	var _hoisted_31 = { class: "hndle" };
	var _hoisted_32 = { class: "inside sl-spi-inside" };
	var _hoisted_33 = { class: "sl-spi-body sl-spi-gap-12" };
	var _hoisted_34 = { class: "sl-spi-note" };
	var _hoisted_35 = { class: "sl-spi-actions" };
	var _hoisted_36 = ["href"];
	var _hoisted_37 = ["href"];
	var _sfc_main$1 = {
		__name: "StepReport",
		setup(__props) {
			const store = useSpImportStore();
			const s = getStrings();
			const copied = (0, vue.ref)(false);
			const steps = (0, vue.computed)(() => store.runReport?.steps || store.progress?.steps || {});
			const tableRows = (0, vue.computed)(() => reportRows(steps.value, s));
			const lists = (0, vue.computed)(() => reportLists(store.runReport, store.progress?.labels));
			const groups = (0, vue.computed)(() => [
				{
					key: "skipped",
					title: s.skipped,
					hint: s.skippedHint,
					icon: "dashicons-dismiss",
					open: false,
					rows: lists.value.skipped
				},
				{
					key: "notes",
					title: s.withNote,
					hint: s.withNoteHint,
					icon: "dashicons-visibility",
					open: true,
					rows: lists.value.notes
				},
				{
					key: "kept",
					title: s.keptTitle,
					hint: s.keptHint,
					icon: "dashicons-saved",
					open: false,
					rows: lists.value.kept
				}
			].filter((g) => g.rows.length).map((g) => Object.assign(g, { total: g.rows.reduce((sum, r) => sum + r.n, 0) })));
			const hasUnchanged = (0, vue.computed)(() => tableRows.value.some((r) => r.un));
			const finishedLine = (0, vue.computed)(() => {
				const totals = store.totals;
				const objects = num(runObjects(steps.value));
				const stats = num(steps.value.config?.created || 0);
				const skipped = num(totals.skipped);
				if (!totals.created && !totals.updated && totals.unchanged) return s.nothingNew(totals.unchanged);
				const line = store.elapsedMs ? s.finishedIn(duration(store.elapsedMs), objects, stats, skipped) : s.finished(objects, stats, skipped);
				return totals.unchanged ? line + " " + s.alsoUnchanged(totals.unchanged) : line;
			});
			async function copy() {
				copied.value = await copyText(reportText(store.runReport, store.progress?.labels, s));
				setTimeout(() => {
					copied.value = false;
				}, 2e3);
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$1, [
					(0, vue.createElementVNode)("div", _hoisted_2$1, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)(finishedLine.value), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_3$1, [
						(0, vue.createElementVNode)("div", _hoisted_4$1, [(0, vue.createElementVNode)("h2", _hoisted_5$1, (0, vue.toDisplayString)((0, vue.unref)(s).importReport), 1)]),
						(0, vue.createElementVNode)("div", _hoisted_6$1, [(0, vue.createElementVNode)("div", _hoisted_7$1, [(0, vue.createElementVNode)("div", {
							class: (0, vue.normalizeClass)(["sl-spi-rt", { "sl-spi-rt--5": hasUnchanged.value }]),
							role: "table",
							"aria-label": (0, vue.unref)(s).reportTable
						}, [(0, vue.createElementVNode)("div", _hoisted_9$1, [
							(0, vue.createElementVNode)("span", _hoisted_10$1, (0, vue.toDisplayString)((0, vue.unref)(s).colStep), 1),
							(0, vue.createElementVNode)("span", _hoisted_11$1, (0, vue.toDisplayString)((0, vue.unref)(s).colCreated), 1),
							(0, vue.createElementVNode)("span", _hoisted_12$1, (0, vue.toDisplayString)((0, vue.unref)(s).colUpdated), 1),
							hasUnchanged.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_13$1, (0, vue.toDisplayString)((0, vue.unref)(s).colUnchanged), 1)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("span", _hoisted_14$1, (0, vue.toDisplayString)((0, vue.unref)(s).colSkipped), 1)
						]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(tableRows.value, (r) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: r.key,
								class: "sl-spi-rrow",
								role: "row"
							}, [
								(0, vue.createElementVNode)("span", _hoisted_15$1, (0, vue.toDisplayString)(r.label), 1),
								(0, vue.createElementVNode)("span", _hoisted_16$1, (0, vue.toDisplayString)((0, vue.unref)(num)(r.c)), 1),
								(0, vue.createElementVNode)("span", _hoisted_17, (0, vue.toDisplayString)((0, vue.unref)(num)(r.u)), 1),
								hasUnchanged.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_18, (0, vue.toDisplayString)((0, vue.unref)(num)(r.un)), 1)) : (0, vue.createCommentVNode)("", true),
								(0, vue.createElementVNode)("span", _hoisted_19, (0, vue.toDisplayString)((0, vue.unref)(num)(r.sk)), 1)
							]);
						}), 128))], 10, _hoisted_8$1), !lists.value.skipped.length && !lists.value.notes.length && !lists.value.kept.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_20, [_cache[1] || (_cache[1] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-yes-alt",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).nothingSkipped), 1)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_21, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(groups.value, (g) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("details", {
								key: g.key,
								class: "sl-spi-grp",
								open: g.open
							}, [(0, vue.createElementVNode)("summary", null, [
								(0, vue.createElementVNode)("span", {
									class: (0, vue.normalizeClass)(["dashicons", g.icon]),
									"aria-hidden": "true"
								}, null, 2),
								(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(g.title), 1),
								(0, vue.createElementVNode)("span", _hoisted_23, (0, vue.toDisplayString)(g.hint), 1),
								(0, vue.createElementVNode)("span", _hoisted_24, (0, vue.toDisplayString)((0, vue.unref)(num)(g.total)), 1)
							]), (0, vue.createElementVNode)("div", _hoisted_25, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(g.rows, (r) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: r.key,
									class: "sl-spi-frow sl-spi-frow--2"
								}, [(0, vue.createElementVNode)("span", _hoisted_26, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(r.label), 1)]), (0, vue.createElementVNode)("span", _hoisted_27, (0, vue.toDisplayString)((0, vue.unref)(num)(r.n)), 1)]);
							}), 128))])], 8, _hoisted_22);
						}), 128))]))])]),
						(0, vue.createElementVNode)("div", _hoisted_28, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: copy
						}, (0, vue.toDisplayString)(copied.value ? (0, vue.unref)(s).copied : (0, vue.unref)(s).copyReport), 1), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(downloadJson)((0, vue.unref)(store).runReport, "sportspress-import-report.json"))
						}, (0, vue.toDisplayString)((0, vue.unref)(s).downloadJson), 1)])
					]),
					(0, vue.createVNode)(_sfc_main$2),
					(0, vue.createElementVNode)("div", _hoisted_29, [(0, vue.createElementVNode)("div", _hoisted_30, [(0, vue.createElementVNode)("h2", _hoisted_31, (0, vue.toDisplayString)((0, vue.unref)(s).switchOff), 1)]), (0, vue.createElementVNode)("div", _hoisted_32, [(0, vue.createElementVNode)("div", _hoisted_33, [(0, vue.createElementVNode)("p", _hoisted_34, (0, vue.toDisplayString)((0, vue.unref)(store).config.deactivate_url ? (0, vue.unref)(s).switchOffText : (0, vue.unref)(s).switchOffDone), 1), (0, vue.createElementVNode)("div", _hoisted_35, [(0, vue.unref)(store).config.deactivate_url ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
						key: 0,
						href: (0, vue.unref)(store).config.deactivate_url,
						class: "button button-primary"
					}, (0, vue.toDisplayString)((0, vue.unref)(s).deactivate), 9, _hoisted_36)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("a", { href: (0, vue.unref)(store).config.tournaments_url }, (0, vue.toDisplayString)((0, vue.unref)(s).goTournaments), 9, _hoisted_37)])])])])
				]);
			};
		}
	};
	// src/vue/admin-sp-import/AppSpImport.vue
	var _hoisted_1 = { class: "sl-spi" };
	var _hoisted_2 = { class: "sl-spi-lead" };
	var _hoisted_3 = { class: "sl-spi-wrap" };
	var _hoisted_4 = {
		key: 0,
		class: "sl-spi-loading"
	};
	var _hoisted_5 = ["aria-label"];
	var _hoisted_6 = ["aria-current"];
	var _hoisted_7 = { class: "sl-spi-dot" };
	var _hoisted_8 = {
		key: 0,
		class: "dashicons dashicons-yes",
		"aria-hidden": "true"
	};
	var _hoisted_9 = { class: "postbox sl-spi-box" };
	var _hoisted_10 = { class: "postbox-header" };
	var _hoisted_11 = { class: "hndle" };
	var _hoisted_12 = { class: "inside" };
	var _hoisted_13 = { class: "sl-spi-sum" };
	var _hoisted_14 = { class: "sl-spi-foot" };
	var _hoisted_15 = { class: "notice notice-info inline" };
	var _hoisted_16 = {
		key: 0,
		class: "notice notice-info inline"
	};
	var _sfc_main = {
		__name: "AppSpImport",
		setup(__props) {
			const store = useSpImportStore();
			const s = getStrings();
			const ORDER = [
				"check",
				"options",
				"import",
				"report"
			];
			const steps = (0, vue.computed)(() => {
				const pos = ORDER.indexOf(store.view);
				return [
					s.stepCheck,
					s.stepOptions,
					s.stepImport,
					s.stepVerify
				].map((label, i) => {
					const done = pos > i || "report" === store.view && 3 === i && store.runFinished;
					const cur = pos === i && !done;
					return {
						label,
						num: i + 1,
						done,
						cur,
						cls: done ? "is-done" : cur ? "is-cur" : ""
					};
				});
			});
			const createdLine = (0, vue.computed)(() => {
				const steps = store.progress?.steps || {};
				const rows = steps.players_data?.created || 0;
				return s.createdText(runObjects(steps), num(steps.games?.created || 0)) + (rows ? s.createdRows(rows) : "");
			});
			const verifyLine = (0, vue.computed)(() => {
				const last = store.verifyLast;
				if (!last || last.run_id !== store.progress?.run_id) return s.notChecked;
				const parts = [last.counts_match ? s.everyCountMatches : s.countsDifferIn((last.kinds_differ || []).map((kind) => "tables" === kind ? s.leagueTables : s.tiles[kind] || kind).join(", "))];
				if (last.games?.differ) parts.push(s.gamesDiffer(last.games.differ));
				if (last.players_data?.differ) parts.push(s.boxDiffer(last.players_data.differ, last.players_data.checked));
				if (last.standings?.checked) parts.push(s.standingsMatch(last.standings.checked - last.standings.differ, last.standings.checked) + ".");
				return parts.join(" ");
			});
			const finishedAt = (0, vue.computed)(() => {
				const raw = store.progress?.finished || "";
				const d = raw ? /* @__PURE__ */ new Date(raw.replace(" ", "T") + "Z") : null;
				return d && !isNaN(d) ? d.toLocaleString(void 0, {
					dateStyle: "medium",
					timeStyle: "short"
				}) : raw;
			});
			(0, vue.onMounted)(() => store.init());
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1, [(0, vue.createElementVNode)("p", _hoisted_2, (0, vue.toDisplayString)((0, vue.unref)(s).lead), 1), (0, vue.createElementVNode)("div", _hoisted_3, ["loading" === (0, vue.unref)(store).view ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_4, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", { class: "spinner is-active" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).loading), 1)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, ["rerun" !== (0, vue.unref)(store).view ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("ol", {
					key: 0,
					class: "sl-spi-steps",
					"aria-label": (0, vue.unref)(s).importSteps
				}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(steps.value, (st) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)("li", {
						key: st.num,
						class: (0, vue.normalizeClass)(st.cls),
						"aria-current": st.cur ? "step" : null
					}, [(0, vue.createElementVNode)("span", _hoisted_7, [st.done ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_8)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(st.num), 1)], 64))]), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(st.label), 1)], 10, _hoisted_6);
				}), 128))], 8, _hoisted_5)) : (0, vue.createCommentVNode)("", true), "rerun" === (0, vue.unref)(store).view ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("div", _hoisted_9, [
					(0, vue.createElementVNode)("div", _hoisted_10, [(0, vue.createElementVNode)("h2", _hoisted_11, (0, vue.toDisplayString)((0, vue.unref)(s).lastImport), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_12, [(0, vue.createElementVNode)("dl", _hoisted_13, [
						(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(s).finishedAt), 1),
						(0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(finishedAt.value), 1),
						(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(s).created), 1),
						(0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(createdLine.value), 1),
						(0, vue.unref)(store).totals.unchanged ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(s).unchangedRow), 1), (0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)((0, vue.unref)(s).alsoUnchanged((0, vue.unref)(store).totals.unchanged)), 1)], 64)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(s).skipped), 1),
						(0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)((0, vue.unref)(s).skippedText((0, vue.unref)(num)((0, vue.unref)(store).totals.skipped))), 1),
						(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(s).verifyTitle), 1),
						(0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(verifyLine.value), 1)
					])]),
					(0, vue.createElementVNode)("div", _hoisted_14, [
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(store).goReport())
						}, (0, vue.toDisplayString)((0, vue.unref)(s).openReport), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(downloadJson)((0, vue.unref)(store).runReport, "sportspress-import-report.json"))
						}, (0, vue.toDisplayString)((0, vue.unref)(s).downloadJson), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary sl-spi-push",
							onClick: _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(store).goCheck())
						}, (0, vue.toDisplayString)((0, vue.unref)(s).checkAgain), 1)
					])
				]), (0, vue.createElementVNode)("div", _hoisted_15, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(s).rerunNotice), 1)])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.unref)(store).hasRun && (0, vue.unref)(store).runFinished && "check" === (0, vue.unref)(store).view ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_16, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(s).rerunNotice), 1)])) : (0, vue.createCommentVNode)("", true), "check" === (0, vue.unref)(store).view ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$5, { key: 1 })) : "options" === (0, vue.unref)(store).view ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$4, { key: 2 })) : "import" === (0, vue.unref)(store).view ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$3, { key: 3 })) : "report" === (0, vue.unref)(store).view ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$1, { key: 4 })) : (0, vue.createCommentVNode)("", true)], 64))], 64))])]);
			};
		}
	};
	// src/vue/admin-sp-import/main.js
	window.addEventListener("DOMContentLoaded", () => {
		if (document.getElementById("sl-sp-import-app")) (0, vue.createApp)(_sfc_main).mount("#sl-sp-import-app");
	});
});
})();
