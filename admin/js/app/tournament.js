(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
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
	var _hoisted_1$15 = ["width", "height"];
	var _hoisted_2$14 = ["d"];
	var _sfc_main$16 = {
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
				}, [(0, vue.createElementVNode)("path", { d: path.value }, null, 8, _hoisted_2$14)], 8, _hoisted_1$15);
			};
		}
	};
	// src/vue/admin-tournament/store.js
	/**
	* Tournament editor state (board 8, 0.15.0 5b.4b), shared by the cards (no Pinia: one screen, one object).
	*
	* `stages` are the payload's stage objects, posted back whole as `_sl_stages_data`: the writer
	* (Sports_Leagues_Tournament::save_stages()) picks what it saves and drops the read-only keys
	* (`gameCount`, `standingId`), and premium reads its own keys (`bracketData`, `currentGameDay`,
	* `bracketLayout`, `conferences`) from the same object. Keys this screen doesn't edit round-trip untouched.
	*/
	var payload = window._slTournament || {};
	var isNew = !!payload.isNew;
	var stages = Array.isArray(payload.stages) ? JSON.parse(JSON.stringify(payload.stages)) : [];
	stages.forEach((stage) => {
		(stage.rounds || []).forEach((round) => {
			(round.groups || []).forEach((group) => {
				group.teams = [...new Set((Array.isArray(group.teams) ? group.teams : []).map(Number).filter(Boolean))];
			});
		});
	});
	/**
	* A Conferences and Divisions list in the stored shape `[{name, division: [names]}]`, as a fresh copy.
	*
	* @param {Array} list
	* @returns {Array}
	*/
	function cloneConferences(list) {
		return (Array.isArray(list) ? list : []).map((conference) => ({
			name: String(conference?.name ?? ""),
			division: (Array.isArray(conference?.division) ? conference.division : []).map(String)
		}));
	}
	/**
	* The name each conference was loaded with: standings place their teams by that name, so a rename
	* leaves them pointing at the old one (`_sl_pro_partitions`).
	*/
	var loadedConfName = /* @__PURE__ */ new WeakMap();
	stages.forEach((stage) => {
		if (Array.isArray(stage.conferences)) {
			stage.conferences = cloneConferences(stage.conferences);
			stage.conferences.forEach((conference) => loadedConfName.set(conference, conference.name));
		}
	});
	var rootConferences = cloneConferences(payload.conferences);
	rootConferences.forEach((conference) => loadedConfName.set(conference, conference.name));
	/**
	* The stage to open first: `&sl_stage=` (payload `openStageId`), else the first one.
	*
	* @returns {number|string}
	*/
	function firstStageId() {
		const open = stages.find((stage) => stage.stageId === payload.openStageId);
		return open ? open.stageId : stages[0]?.stageId ?? "";
	}
	var state = (0, vue.reactive)({
		title: payload.tournamentTitle || "",
		subtitle: payload.subtitle || "",
		dateFrom: payload.dateFrom || "",
		dateTo: payload.dateTo || "",
		leagueId: Number(payload.leagueId) || 0,
		seasonId: Number(payload.seasonId) || 0,
		logo: {
			id: Number(payload.logoId) || 0,
			url: payload.logo || ""
		},
		logoSmall: {
			id: Number(payload.logoSmallId) || 0,
			url: payload.logoSmall || ""
		},
		stages,
		added: [],
		removed: [],
		activeId: firstStageId(),
		cardOrder: stages.map((stage) => stage.stageId),
		detailsOpen: false,
		returned: {},
		conferences: rootConferences,
		confOwn: Object.fromEntries(stages.filter((stage) => stage.conferences?.length).map((stage) => [stage.stageId, true])),
		confStash: {}
	});
	/**
	* A stage's Conferences switch. "Own list" starts from the list it had this session, else a copy of
	* the tournament's (one empty conference when that has none); "Same as the tournament" empties the
	* stage list, which the writer deletes and the readers then fall back from.
	*
	* @param {object}  stage
	* @param {boolean} own
	*/
	function setStageConfOwn(stage, own) {
		if (own === !!state.confOwn[stage.stageId]) return;
		if (own) {
			let list = state.confStash[stage.stageId];
			if (!list) {
				list = cloneConferences(state.conferences);
				list.forEach((conference, index) => {
					const from = (0, vue.toRaw)(state.conferences[index]);
					if (loadedConfName.has(from)) loadedConfName.set(conference, loadedConfName.get(from));
				});
			}
			stage.conferences = list.length ? list : [{
				name: "",
				division: []
			}];
			state.confOwn[stage.stageId] = true;
		} else {
			state.confStash[stage.stageId] = stage.conferences || [];
			stage.conferences = [];
			delete state.confOwn[stage.stageId];
		}
	}
	/**
	* Open the header's Details panel and scroll to it, or to a row inside it.
	*
	* @param {string} [targetId] Element id, default the panel.
	*/
	function openDetails(targetId = "sl-tr-details") {
		state.detailsOpen = true;
		(0, vue.nextTick)(() => document.getElementById(targetId)?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		}));
	}
	/**
	* The viewer's view state (not posted, not part of "unsaved"): the team pool fold is shared by
	* every stage and kept in the browser. `null` = never chosen: each stage then folds its pool
	* when no team waits on it at load (a league stage with every team placed).
	*/
	var ui = (0, vue.reactive)({ poolFolded: (() => {
		try {
			const stored = window.localStorage.getItem("slTrPoolFolded");
			return null === stored ? null : "1" === stored;
		} catch {
			return null;
		}
	})() });
	var leagues = Array.isArray(payload.leaguesList) ? payload.leaguesList : [];
	var seasons = Array.isArray(payload.seasonsList) ? payload.seasonsList : [];
	var teams = payload.teams && "object" === typeof payload.teams ? payload.teams : {};
	/**
	* @param {number} id League term ID.
	* @returns {string}
	*/
	function leagueName(id) {
		return leagues.find((league) => Number(league.id) === Number(id))?.name || "";
	}
	/**
	* @param {number} id Season term ID.
	* @returns {string}
	*/
	function seasonTitle(id) {
		return seasons.find((season) => Number(season.id) === Number(id))?.title || "";
	}
	/**
	* @param {number|string} id Stage ID (a post ID, or `temp-…` for a stage not saved yet).
	* @returns {object|undefined}
	*/
	function stageById(id) {
		return state.stages.find((stage) => stage.stageId === id);
	}
	/**
	* Whether a stage exists only in this form (its `temp-…` ID is replaced on save).
	*
	* @param {object} stage
	* @returns {boolean}
	*/
	function isTempStage(stage) {
		return String(stage.stageId).startsWith("temp-");
	}
	/**
	* All groups of a stage, round by round.
	*
	* @param {object} stage
	* @returns {Array}
	*/
	function stageGroups(stage) {
		return (stage.rounds || []).flatMap((round) => round.groups || []);
	}
	/**
	* Distinct teams placed in a stage.
	*
	* @param {object} stage
	* @returns {number}
	*/
	function stageTeamCount(stage) {
		return new Set(stageGroups(stage).flatMap((group) => group.teams || []).map(Number)).size;
	}
	/**
	* A team's `{ id, title, logo }`, undefined for a deleted team.
	*
	* @param {number} id
	* @returns {object|undefined}
	*/
	function teamById(id) {
		return teams[id];
	}
	/**
	* Team titles in the site language's order.
	*
	* @param {number} a
	* @param {number} b
	* @returns {number}
	*/
	function byTeamTitle(a, b) {
		return String(teams[a]?.title ?? "").localeCompare(String(teams[b]?.title ?? ""));
	}
	/**
	* The stage's "Not placed" teams (owner pick, session 84): teams of the tournament's other
	* stages and teams sent back this session, minus those in a group of this stage. By title.
	*
	* @param {object} stage
	* @returns {number[]}
	*/
	function notPlacedTeams(stage) {
		const placed = new Set(stageGroups(stage).flatMap((group) => group.teams));
		const ids = new Set(state.returned[stage.stageId] || []);
		state.stages.forEach((other) => {
			if (other !== stage) stageGroups(other).forEach((group) => group.teams.forEach((id) => ids.add(id)));
		});
		return [...ids].filter((id) => !placed.has(id) && teams[id]).sort(byTeamTitle);
	}
	/**
	* Take teams out of a group; they wait in the stage's pool.
	*
	* @param {object} stage
	* @param {object} group
	* @param {number[]} ids
	*/
	function sendBack(stage, group, ids) {
		group.teams = group.teams.filter((id) => !ids.includes(id));
		state.returned[stage.stageId] = [.../* @__PURE__ */ new Set([...state.returned[stage.stageId] || [], ...ids])];
	}
	/**
	* The next free ID of a stage list: above the stage counter and above every ID in use.
	*
	* @param {number} counter
	* @param {Array} list Objects with `id`.
	* @returns {number}
	*/
	function nextId(counter, list) {
		return Math.max(Number(counter) || 1, ...list.map((item) => (Number(item.id) || 0) + 1));
	}
	/**
	* Add a round at the end of the stage.
	*
	* @param {object} stage
	* @param {string} title Default title; '' = "Round #<id>" (the old editor's default).
	* @returns {object} The new round.
	*/
	function addRound(stage, title = "") {
		if (!Array.isArray(stage.rounds)) stage.rounds = [];
		const roundId = nextId(stage.nextIdRound, stage.rounds);
		const round = {
			id: roundId,
			title: title || "Round #" + roundId,
			groups: []
		};
		stage.rounds.push(round);
		stage.nextIdRound = roundId + 1;
		return round;
	}
	/**
	* Add a group (a matchup on a knockout stage) at the end of a round, by default the stage's last
	* round. A stage without rounds (a new tournament's stage arrives empty) gets round 1 first.
	*
	* @param {object} stage
	* @param {object} [target] The round to add to.
	* @returns {object} The new group.
	*/
	function addGroup(stage, target) {
		if (!Array.isArray(stage.rounds)) stage.rounds = [];
		if (!stage.rounds.length) addRound(stage);
		const round = target || stage.rounds[stage.rounds.length - 1];
		const groupId = nextId(stage.nextIdGroup, stageGroups(stage));
		const group = {
			id: groupId,
			title: "#" + groupId,
			round: round.id,
			teams: []
		};
		if (!Array.isArray(round.groups)) round.groups = [];
		round.groups.push(group);
		stage.nextIdGroup = groupId + 1;
		return group;
	}
	/**
	* Remove a group from the form; its teams go back to the pool. The writer refuses a group
	* with games and trashes its standing on Save.
	*
	* @param {object} stage
	* @param {object} group
	*/
	function removeGroup(stage, group) {
		sendBack(stage, group, [...group.teams]);
		(stage.rounds || []).forEach((round) => {
			round.groups = (round.groups || []).filter((item) => item !== group);
		});
		dropPlaceholders(stage, [group.id]);
	}
	/**
	* Remove a round and its matchups from the form. The writer refuses a round with games.
	*
	* @param {object} stage
	* @param {object} round
	*/
	function removeRound(stage, round) {
		dropPlaceholders(stage, (round.groups || []).map((group) => group.id));
		stage.rounds = (stage.rounds || []).filter((item) => item !== round);
	}
	/**
	* Forget the placeholders and wiring of deleted matchups (premium `bracketData`, keyed by group ID),
	* and the slots wired to them.
	*
	* @param {object} stage
	* @param {number[]} ids Group IDs.
	*/
	function dropPlaceholders(stage, ids) {
		if (!stage.bracketData || "object" !== typeof stage.bracketData) return;
		ids.forEach((id) => delete stage.bracketData[id]);
		Object.keys(stage.bracketData).forEach((id) => {
			const row = stage.bracketData[id];
			["srcA", "srcB"].forEach((key) => {
				if ("tie" === row?.[key]?.kind && ids.includes(Number(row[key].id))) delete row[key];
			});
			pruneBracketRow(stage, id);
		});
	}
	/**
	* Delete a matchup's `bracketData` row once it holds nothing: no placeholder text, no wiring, no 3rd-place flag.
	*
	* @param {object} stage
	* @param {number|string} id Group ID.
	*/
	function pruneBracketRow(stage, id) {
		const row = stage.bracketData?.[id];
		if (row && !row.teamA && !row.teamB && !row.srcA && !row.srcB && !row.third) delete stage.bracketData[id];
	}
	/**
	* A matchup's `bracketData` row, created when missing (premium).
	*
	* @param {object} stage
	* @param {object} group
	* @returns {object}
	*/
	function bracketRow(stage, group) {
		if (!stage.bracketData || "object" !== typeof stage.bracketData || Array.isArray(stage.bracketData)) stage.bracketData = {};
		if (!stage.bracketData[group.id]) stage.bracketData[group.id] = {
			teamA: "",
			teamB: ""
		};
		return stage.bracketData[group.id];
	}
	/**
	* A matchup's placeholder for a slot (premium): what the bracket shows until the team is known.
	*
	* @param {object} stage
	* @param {object} group
	* @param {number} slot 0 = first team (`teamA`), 1 = second (`teamB`).
	* @returns {string}
	*/
	function placeholderOf(stage, group, slot) {
		return String(stage.bracketData?.[group.id]?.[slot ? "teamB" : "teamA"] ?? "");
	}
	/**
	* Set a slot's placeholder (premium only: the free editor never adds `bracketData`, so the
	* premium writer, which saves only a posted key, isn't reached).
	*
	* @param {object} stage
	* @param {object} group
	* @param {number} slot
	* @param {string} text
	*/
	function setPlaceholder(stage, group, slot, text) {
		const row = bracketRow(stage, group);
		row[slot ? "teamB" : "teamA"] = text;
		pruneBracketRow(stage, group.id);
	}
	/**
	* Teams of a stage round's matchups.
	*
	* @param {object} round
	* @returns {number[]}
	*/
	function roundTeams(round) {
		return [...new Set((round?.groups || []).flatMap((group) => group.teams || []))];
	}
	/**
	* A team is picked up (Sortable `choose`, on mousedown): no text selection until it's dropped.
	* The browser starts selecting on mousedown whatever is grabbed, so the page turns it off.
	*/
	function teamGrabbed() {
		document.body.classList.add("sl-tr-dragging");
		window.getSelection()?.removeAllRanges();
	}
	/**
	* The team is dropped or let go (Sortable `unchoose`).
	*/
	function teamReleased() {
		document.body.classList.remove("sl-tr-dragging");
	}
	/**
	* A safe DOM id part for a stage.
	*
	* @param {object} stage
	* @returns {string}
	*/
	function stageKey(stage) {
		return String(stage.stageId).replace(/[^a-zA-Z0-9_-]/g, "");
	}
	/**
	* Add a stage at the end, as the old editor did: groups format, one round with one group.
	*
	* @param {string} title Default title.
	* @returns {object} The new stage.
	*/
	function addStage(title) {
		const stageId = `temp-${state.stages.length}-${Date.now()}`;
		const stage = {
			stageTitle: title,
			stageId,
			stageStatus: "official",
			stageSystem: "group",
			nextIdGroup: 2,
			nextIdRound: 2,
			rounds: [{
				id: 1,
				title: "Round #1",
				groups: [{
					id: 1,
					title: "#1",
					round: 1,
					teams: []
				}]
			}],
			pageText: "",
			gameCount: 0
		};
		state.stages.push(stage);
		state.cardOrder.push(stageId);
		state.added.push(stageId);
		state.activeId = stageId;
		return stage;
	}
	/**
	* Remove a stage from the form. A saved stage is deleted on Save (the server refuses one with games).
	*
	* @param {object} stage
	*/
	function removeStage(stage) {
		const index = state.stages.indexOf(stage);
		if (index < 0) return;
		if (isTempStage(stage)) state.added = state.added.filter((id) => id !== stage.stageId);
		else state.removed.push(stage.stageId);
		state.stages.splice(index, 1);
		state.cardOrder = state.cardOrder.filter((id) => id !== stage.stageId);
		state.activeId = state.stages[Math.min(index, state.stages.length - 1)]?.stageId ?? "";
	}
	/**
	* Today as `Y-m-d` in the browser's time zone.
	*
	* @returns {string}
	*/
	function today() {
		const now = /* @__PURE__ */ new Date();
		return [
			now.getFullYear(),
			String(now.getMonth() + 1).padStart(2, "0"),
			String(now.getDate()).padStart(2, "0")
		].join("-");
	}
	/**
	* The status the dates give: Upcoming before the start, Active between, Finished after the end.
	*
	* @returns {string} `upcoming`, `active`, `finished`, or '' without dates.
	*/
	function dateStatus() {
		const from = state.dateFrom;
		const to = state.dateTo;
		if (!from && !to) return "";
		const day = today();
		if (from && day < from) return "upcoming";
		if (to && day > to) return "finished";
		return "active";
	}
	/**
	* A `Y-m-d` date in the site language, e.g. "22 Oct 2024".
	*
	* @param {string} ymd
	* @returns {string}
	*/
	function formatDate(ymd) {
		const parts = String(ymd).split("-").map(Number);
		if (3 !== parts.length || parts.some((part) => !part)) return ymd;
		try {
			return new Intl.DateTimeFormat(document.documentElement.lang || void 0, {
				day: "numeric",
				month: "short",
				year: "numeric",
				timeZone: "UTC"
			}).format(new Date(Date.UTC(parts[0], parts[1] - 1, parts[2])));
		} catch {
			return ymd;
		}
	}
	// src/vue/admin-tournament/components/TournamentNew.vue
	var _hoisted_1$14 = { class: "sl-te-card" };
	var _hoisted_2$13 = { class: "sl-te-ch" };
	var _hoisted_3$12 = { class: "sl-te-ci" };
	var _hoisted_4$12 = { class: "sl-tr-new" };
	var _hoisted_5$11 = { class: "sl-te-fields" };
	var _hoisted_6$11 = { class: "sl-te-frow" };
	var _hoisted_7$11 = { class: "sl-te-f" };
	var _hoisted_8$11 = {
		class: "sl-te-lab",
		for: "sl-tr-n-league"
	};
	var _hoisted_9$11 = ["aria-invalid", "aria-describedby"];
	var _hoisted_10$11 = { value: 0 };
	var _hoisted_11$10 = ["value"];
	var _hoisted_12$10 = {
		key: 0,
		id: "sl-tr-n-league-e",
		class: "sl-tr-err"
	};
	var _hoisted_13$10 = ["href"];
	var _hoisted_14$10 = { class: "sl-te-f" };
	var _hoisted_15$10 = {
		class: "sl-te-lab",
		for: "sl-tr-n-season"
	};
	var _hoisted_16$9 = ["aria-invalid", "aria-describedby"];
	var _hoisted_17$8 = { value: 0 };
	var _hoisted_18$8 = ["value"];
	var _hoisted_19$8 = {
		key: 0,
		id: "sl-tr-n-season-e",
		class: "sl-tr-err"
	};
	var _hoisted_20$7 = ["href"];
	var _hoisted_21$6 = { class: "sl-te-f" };
	var _hoisted_22$6 = {
		class: "sl-te-lab",
		for: "sl-tr-n-title"
	};
	var _hoisted_23$6 = { class: "sl-te-hint" };
	var _hoisted_24$5 = ["aria-label"];
	var _hoisted_25$5 = { class: "sl-tr-prev-cap" };
	var _hoisted_26$5 = { class: "sl-tr-prev-t" };
	var _hoisted_27$5 = { class: "sl-tr-itile" };
	var _hoisted_28$5 = { class: "sl-tr-prev-n" };
	var _hoisted_29$5 = { class: "sl-tr-prev-r" };
	var _hoisted_30$5 = { class: "sl-tr-tab-i" };
	var _hoisted_31$5 = { class: "sl-tr-prev-r" };
	var _hoisted_32$5 = { class: "sl-tr-tab-i" };
	var _hoisted_33$5 = { class: "sl-tr-cf" };
	var _hoisted_34$5 = { class: "sl-tr-cf-r" };
	var _hoisted_35$5 = ["disabled"];
	var _hoisted_36$4 = ["value"];
	var _hoisted_37$4 = ["value"];
	var _sfc_main$15 = {
		__name: "TournamentNew",
		props: {
			s: {
				type: Object,
				required: true
			},
			submitting: {
				type: Boolean,
				default: false
			}
		},
		setup(__props) {
			/**
			* New tournament (board 8b "New tournament"): league, season, title + a live preview.
			*
			* Create posts the form with `add_new_stage=yes`: the save creates the "Regular Season" group stage
			* and publishes the tournament (Sports_Leagues_Tournament::save_metabox()).
			*/
			const props = __props;
			const touched = (0, vue.ref)(false);
			const titleEdited = (0, vue.ref)(false);
			const leagueErr = (0, vue.computed)(() => touched.value && !state.leagueId);
			const seasonErr = (0, vue.computed)(() => touched.value && !state.seasonId);
			const ready = (0, vue.computed)(() => !!(state.leagueId && state.seasonId && state.title.trim()));
			const oneStage = (0, vue.computed)(() => {
				const parts = props.s.oneStage.split("%s");
				return [parts[0] || "", parts[1] || ""];
			});
			(0, vue.watch)(() => [state.leagueId, state.seasonId], () => {
				if (titleEdited.value) return;
				state.title = [leagueName(state.leagueId), seasonTitle(state.seasonId)].filter(Boolean).join(" ");
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$14, [
					(0, vue.createElementVNode)("div", _hoisted_2$13, [(0, vue.createElementVNode)("span", _hoisted_3$12, [(0, vue.createVNode)(_sfc_main$16, {
						name: "tournament",
						size: 20
					})]), (0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.newTournament), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_4$12, [(0, vue.createElementVNode)("div", _hoisted_5$11, [(0, vue.createElementVNode)("div", _hoisted_6$11, [(0, vue.createElementVNode)("div", _hoisted_7$11, [
						(0, vue.createElementVNode)("label", _hoisted_8$11, (0, vue.toDisplayString)(__props.s.league), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: "sl-tr-n-league",
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(state).leagueId = $event),
							class: (0, vue.normalizeClass)(["sl-te-w260", { "sl-tr-sel-err": leagueErr.value }]),
							"aria-invalid": leagueErr.value ? "true" : void 0,
							"aria-describedby": leagueErr.value ? "sl-tr-n-league-e" : void 0,
							onChange: _cache[1] || (_cache[1] = ($event) => touched.value = true)
						}, [(0, vue.createElementVNode)("option", _hoisted_10$11, (0, vue.toDisplayString)(__props.s.selectLeague), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(leagues), (league) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: league.id,
								value: Number(league.id)
							}, (0, vue.toDisplayString)(league.name), 9, _hoisted_11$10);
						}), 128))], 42, _hoisted_9$11), [[
							vue.vModelSelect,
							(0, vue.unref)(state).leagueId,
							void 0,
							{ number: true }
						]]),
						leagueErr.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_12$10, (0, vue.toDisplayString)(__props.s.pickLeague), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("a", {
							href: (0, vue.unref)(payload).adminUrls?.leagues,
							class: "sl-te-hint",
							target: "_blank"
						}, (0, vue.toDisplayString)(__props.s.addLeague), 9, _hoisted_13$10)
					]), (0, vue.createElementVNode)("div", _hoisted_14$10, [
						(0, vue.createElementVNode)("label", _hoisted_15$10, (0, vue.toDisplayString)(__props.s.season), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: "sl-tr-n-season",
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(state).seasonId = $event),
							class: (0, vue.normalizeClass)(["sl-te-w170", { "sl-tr-sel-err": seasonErr.value }]),
							"aria-invalid": seasonErr.value ? "true" : void 0,
							"aria-describedby": seasonErr.value ? "sl-tr-n-season-e" : void 0,
							onChange: _cache[3] || (_cache[3] = ($event) => touched.value = true)
						}, [(0, vue.createElementVNode)("option", _hoisted_17$8, (0, vue.toDisplayString)(__props.s.selectSeason), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(seasons), (season) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: season.id,
								value: Number(season.id)
							}, (0, vue.toDisplayString)(season.title), 9, _hoisted_18$8);
						}), 128))], 42, _hoisted_16$9), [[
							vue.vModelSelect,
							(0, vue.unref)(state).seasonId,
							void 0,
							{ number: true }
						]]),
						seasonErr.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_19$8, (0, vue.toDisplayString)(__props.s.pickSeason), 1)) : !(0, vue.unref)(seasons).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
							key: 1,
							href: (0, vue.unref)(payload).adminUrls?.seasons,
							class: "sl-te-hint",
							target: "_blank"
						}, (0, vue.toDisplayString)(__props.s.addSeason), 9, _hoisted_20$7)) : (0, vue.createCommentVNode)("", true)
					])]), (0, vue.createElementVNode)("div", _hoisted_21$6, [
						(0, vue.createElementVNode)("label", _hoisted_22$6, (0, vue.toDisplayString)(__props.s.title), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-tr-n-title",
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(state).title = $event),
							type: "text",
							class: "sl-te-w420",
							onInput: _cache[5] || (_cache[5] = ($event) => titleEdited.value = true)
						}, null, 544), [[vue.vModelText, (0, vue.unref)(state).title]]),
						(0, vue.createElementVNode)("span", _hoisted_23$6, (0, vue.toDisplayString)(__props.s.titleHint), 1)
					])]), (0, vue.createElementVNode)("div", {
						class: "sl-tr-prev",
						"aria-label": __props.s.preview
					}, [
						(0, vue.createElementVNode)("span", _hoisted_25$5, (0, vue.toDisplayString)(__props.s.preview), 1),
						(0, vue.createElementVNode)("div", _hoisted_26$5, [(0, vue.createElementVNode)("span", _hoisted_27$5, [(0, vue.createVNode)(_sfc_main$16, {
							name: "league",
							size: 28
						})]), (0, vue.createElementVNode)("div", _hoisted_28$5, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(state).title || __props.s.newTournament), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(seasonTitle)((0, vue.unref)(state).seasonId) || __props.s.seasonNotPicked), 1)])]),
						(0, vue.createElementVNode)("div", _hoisted_29$5, [(0, vue.createElementVNode)("span", _hoisted_30$5, [(0, vue.createVNode)(_sfc_main$16, {
							name: "groups",
							size: 20
						})]), (0, vue.createElementVNode)("span", null, [
							(0, vue.createTextVNode)((0, vue.toDisplayString)(oneStage.value[0]), 1),
							(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(__props.s.regularSeason), 1),
							(0, vue.createTextVNode)((0, vue.toDisplayString)(oneStage.value[1]), 1)
						])]),
						(0, vue.createElementVNode)("div", _hoisted_31$5, [(0, vue.createElementVNode)("span", _hoisted_32$5, [(0, vue.createVNode)(_sfc_main$16, {
							name: "team",
							size: 20
						})]), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.nextScreen), 1)])
					], 8, _hoisted_24$5)]),
					(0, vue.createElementVNode)("div", _hoisted_33$5, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.nothingCreated), 1), (0, vue.createElementVNode)("span", _hoisted_34$5, [(0, vue.createElementVNode)("button", {
						type: "submit",
						class: "button button-primary",
						disabled: !ready.value || __props.submitting
					}, (0, vue.toDisplayString)(__props.submitting ? __props.s.creating : __props.s.createTournament), 9, _hoisted_35$5)])]),
					ready.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
						(0, vue.createElementVNode)("input", {
							type: "hidden",
							name: "_sl_league_id",
							value: (0, vue.unref)(state).leagueId
						}, null, 8, _hoisted_36$4),
						(0, vue.createElementVNode)("input", {
							type: "hidden",
							name: "_sl_season_id",
							value: (0, vue.unref)(state).seasonId
						}, null, 8, _hoisted_37$4),
						_cache[6] || (_cache[6] = (0, vue.createElementVNode)("input", {
							type: "hidden",
							name: "add_new_stage",
							value: "yes"
						}, null, -1))
					], 64)) : (0, vue.createCommentVNode)("", true)
				]);
			};
		}
	};
	// src/vue/admin-tournament/components/ConferenceList.vue
	var _hoisted_1$13 = { class: "sl-tr-confs" };
	var _hoisted_2$12 = {
		key: 0,
		class: "sl-tr-confs-empty"
	};
	var _hoisted_3$11 = ["title"];
	var _hoisted_4$11 = {
		key: 1,
		"aria-hidden": "true"
	};
	var _hoisted_5$10 = { class: "sl-tr-conf-n" };
	var _hoisted_6$10 = ["for"];
	var _hoisted_7$10 = [
		"id",
		"onUpdate:modelValue",
		"placeholder",
		"aria-invalid",
		"onBlur"
	];
	var _hoisted_8$10 = { class: "sl-tr-divs" };
	var _hoisted_9$10 = ["aria-label", "onClick"];
	var _hoisted_10$10 = ["for"];
	var _hoisted_11$9 = [
		"id",
		"placeholder",
		"onKeydown",
		"onBlur"
	];
	var _hoisted_12$9 = ["onClick"];
	var _hoisted_13$9 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_14$9 = {
		key: 2,
		class: "sl-tr-conf-msg is-err"
	};
	var _hoisted_15$9 = {
		key: 3,
		class: "sl-tr-conf-msg"
	};
	var _sfc_main$14 = {
		__name: "ConferenceList",
		props: {
			list: {
				type: Array,
				required: true
			},
			s: {
				type: Object,
				required: true
			},
			idBase: {
				type: String,
				required: true
			}
		},
		setup(__props, { expose: __expose }) {
			/**
			* A Conferences and Divisions list (board 8 `stt-confs`): the tournament's, or a stage's own list.
			* Edits the array in place; the stored shape is `[{name, division: [names]}]`.
			*/
			const props = __props;
			const adding = (0, vue.ref)(null);
			const draft = (0, vue.ref)("");
			const divisionInput = (0, vue.ref)(null);
			const nameRefs = /* @__PURE__ */ new WeakMap();
			const keys = /* @__PURE__ */ new WeakMap();
			let nextKey = 1;
			function keyOf(conference) {
				const raw = (0, vue.toRaw)(conference);
				if (!keys.has(raw)) keys.set(raw, nextKey++);
				return keys.get(raw);
			}
			function setNameRef(conference, el) {
				if (el) nameRefs.set((0, vue.toRaw)(conference), el);
			}
			function isDup(index) {
				const name = props.list[index].name.trim().toLowerCase();
				return "" !== name && props.list.some((other, i) => i !== index && other.name.trim().toLowerCase() === name);
			}
			function renamedFrom(conference) {
				const loaded = loadedConfName.get((0, vue.toRaw)(conference));
				return loaded && loaded !== conference.name.trim() ? loaded : "";
			}
			function openAdd(conference) {
				adding.value = conference;
				draft.value = "";
				(0, vue.nextTick)(() => [].concat(divisionInput.value || [])[0]?.focus());
			}
			function closeAdd() {
				adding.value = null;
				draft.value = "";
			}
			function addDivision(conference, keepOpen) {
				const name = draft.value.trim();
				if (adding.value !== conference) return;
				if (name && !conference.division.some((division) => division.toLowerCase() === name.toLowerCase())) conference.division.push(name);
				if (keepOpen) draft.value = "";
				else closeAdd();
			}
			function removeConference(index) {
				if (adding.value === props.list[index]) closeAdd();
				props.list.splice(index, 1);
			}
			/**
			* Add an empty conference at the end and focus its name.
			*/
			function addConference() {
				props.list.push({
					name: "",
					division: []
				});
				(0, vue.nextTick)(() => nameRefs.get((0, vue.toRaw)(props.list[props.list.length - 1]))?.focus());
			}
			__expose({ addConference });
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$13, [!__props.list.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_2$12, (0, vue.toDisplayString)(__props.s.noConferences), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createVNode)((0, vue.unref)(lo), {
					"model-value": __props.list,
					class: "sl-tr-confs-l",
					handle: ".sl-tr-conf-grip",
					animation: 150,
					"force-fallback": true,
					"ghost-class": "is-ghost",
					onChoose: (0, vue.unref)(teamGrabbed),
					onUnchoose: (0, vue.unref)(teamReleased),
					"onUpdate:modelValue": _cache[2] || (_cache[2] = (value) => __props.list.splice(0, __props.list.length, ...value))
				}, {
					default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.list, (conference, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: keyOf(conference),
							class: "sl-tr-conf"
						}, [
							__props.list.length > 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 0,
								class: "sl-tr-conf-grip",
								title: __props.s.dragConference,
								"aria-hidden": "true"
							}, [..._cache[3] || (_cache[3] = [(0, vue.createElementVNode)("svg", {
								width: "8",
								height: "14",
								viewBox: "0 0 8 14"
							}, [
								(0, vue.createElementVNode)("circle", {
									cx: "2",
									cy: "2",
									r: "1.3",
									fill: "currentColor"
								}),
								(0, vue.createElementVNode)("circle", {
									cx: "6",
									cy: "2",
									r: "1.3",
									fill: "currentColor"
								}),
								(0, vue.createElementVNode)("circle", {
									cx: "2",
									cy: "7",
									r: "1.3",
									fill: "currentColor"
								}),
								(0, vue.createElementVNode)("circle", {
									cx: "6",
									cy: "7",
									r: "1.3",
									fill: "currentColor"
								}),
								(0, vue.createElementVNode)("circle", {
									cx: "2",
									cy: "12",
									r: "1.3",
									fill: "currentColor"
								}),
								(0, vue.createElementVNode)("circle", {
									cx: "6",
									cy: "12",
									r: "1.3",
									fill: "currentColor"
								})
							], -1)])], 8, _hoisted_3$11)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4$11)),
							(0, vue.createElementVNode)("div", _hoisted_5$10, [(0, vue.createElementVNode)("label", {
								class: "screen-reader-text",
								for: __props.idBase + "-" + keyOf(conference)
							}, (0, vue.toDisplayString)(__props.s.conferenceName), 9, _hoisted_6$10), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: __props.idBase + "-" + keyOf(conference),
								ref_for: true,
								ref: (el) => setNameRef(conference, el),
								"onUpdate:modelValue": ($event) => conference.name = $event,
								type: "text",
								placeholder: __props.s.conferenceName,
								class: (0, vue.normalizeClass)({ "is-err": isDup(index) }),
								"aria-invalid": isDup(index) ? "true" : "false",
								onKeydown: _cache[0] || (_cache[0] = (0, vue.withKeys)((0, vue.withModifiers)(() => {}, ["prevent"]), ["enter"])),
								onBlur: ($event) => conference.name = conference.name.trim()
							}, null, 42, _hoisted_7$10), [[vue.vModelText, conference.name]])]),
							(0, vue.createElementVNode)("div", _hoisted_8$10, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(conference.division, (division, d) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: division + "-" + d,
									class: "sl-tr-div"
								}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(division), 1), (0, vue.createElementVNode)("button", {
									type: "button",
									"aria-label": __props.s.removeDivision(division),
									onClick: ($event) => conference.division.splice(d, 1)
								}, [..._cache[4] || (_cache[4] = [(0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-no-alt",
									"aria-hidden": "true"
								}, null, -1)])], 8, _hoisted_9$10)]);
							}), 128)), adding.value === conference ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("label", {
								class: "screen-reader-text",
								for: __props.idBase + "-div-" + keyOf(conference)
							}, (0, vue.toDisplayString)(__props.s.divisionName), 9, _hoisted_10$10), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: __props.idBase + "-div-" + keyOf(conference),
								ref_for: true,
								ref_key: "divisionInput",
								ref: divisionInput,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => draft.value = $event),
								type: "text",
								class: "sl-tr-div-in",
								placeholder: __props.s.divisionName,
								onKeydown: [(0, vue.withKeys)((0, vue.withModifiers)(($event) => addDivision(conference, true), ["prevent"]), ["enter"]), (0, vue.withKeys)((0, vue.withModifiers)(closeAdd, ["prevent"]), ["esc"])],
								onBlur: ($event) => addDivision(conference, false)
							}, null, 40, _hoisted_11$9), [[vue.vModelText, draft.value]])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 1,
								type: "button",
								class: "button-link sl-tr-div-add",
								onClick: ($event) => openAdd(conference)
							}, (0, vue.toDisplayString)(__props.s.addDivision), 9, _hoisted_12$9))]),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-ib is-del",
								"aria-label": __props.s.deleteConferenceL(conference.name || __props.s.conferenceN(index + 1)),
								title: __props.s.deleteConference,
								onClick: ($event) => removeConference(index)
							}, [..._cache[5] || (_cache[5] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-trash",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_13$9),
							isDup(index) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_14$9, (0, vue.toDisplayString)(__props.s.confDuplicate), 1)) : renamedFrom(conference) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_15$9, (0, vue.toDisplayString)(__props.s.confRenamed(renamedFrom(conference))), 1)) : (0, vue.createCommentVNode)("", true)
						]);
					}), 128))]),
					_: 1
				}, 8, [
					"model-value",
					"onChoose",
					"onUnchoose"
				])]);
			};
		}
	};
	// src/vue/helpers/mediaPicker.js
	/**
	* Open the WP Media Library for images (needs wp_enqueue_media() on the screen).
	*
	* One frame per call site: pass the same `cache` object each time and the frame is reused,
	* so the library keeps its scroll and upload state between opens.
	*
	* @param {object}   options
	* @param {string}   options.title    Frame title.
	* @param {string}   options.button   Select button text.
	* @param {boolean}  options.multiple Pick several images.
	* @param {object}   options.cache    `{}` kept by the caller; holds the frame.
	* @param {string}   options.type     Library type: 'image' (default), or e.g. 'video' for a video file.
	* @param {Function} onSelect         Gets a list of `{ id, url, sizes, filename }`.
	*/
	function openImagePicker({ title, button, multiple = false, cache = {}, type = "image" }, onSelect) {
		if (!window.wp?.media) return;
		if (!cache.frame) cache.frame = window.wp.media({
			title,
			library: { type },
			button: { text: button },
			multiple: multiple ? "add" : false
		});
		cache.frame.off("select");
		cache.frame.on("select", () => {
			const picked = cache.frame.state().get("selection").toJSON().filter((item) => item?.id && item?.url).map((item) => ({
				id: item.id,
				url: item.url,
				sizes: item.sizes || {},
				filename: item.filename || ""
			}));
			if (picked.length) onSelect(picked);
		});
		cache.frame.open();
	}
	/**
	* The URL of an attachment size, falling back to the full image.
	*
	* @param {object} image `{ url, sizes }` from openImagePicker().
	* @param {string} size  Size name.
	* @returns {string}
	*/
	function imageSizeUrl(image, size) {
		return image.sizes?.[size]?.url || image.url;
	}
	// src/vue/admin-tournament/components/TournamentDetails.vue
	var _hoisted_1$12 = {
		id: "sl-tr-details",
		class: "sl-te-card"
	};
	var _hoisted_2$11 = { class: "sl-te-ch" };
	var _hoisted_3$10 = { class: "sl-te-ci" };
	var _hoisted_4$10 = { class: "sl-te-split" };
	var _hoisted_5$9 = { class: "sl-te-split-l" };
	var _hoisted_6$9 = { class: "sl-te-st-t" };
	var _hoisted_7$9 = { class: "sl-te-st-d" };
	var _hoisted_8$9 = { class: "sl-te-fields" };
	var _hoisted_9$9 = { class: "sl-te-f" };
	var _hoisted_10$9 = {
		class: "sl-te-lab",
		for: "sl-tr-title"
	};
	var _hoisted_11$8 = ["aria-invalid", "aria-describedby"];
	var _hoisted_12$8 = {
		key: 0,
		id: "sl-tr-title-e",
		class: "sl-tr-err"
	};
	var _hoisted_13$8 = { class: "sl-te-f" };
	var _hoisted_14$8 = {
		class: "sl-te-lab",
		for: "sl-tr-subtitle"
	};
	var _hoisted_15$8 = { class: "sl-tr-opt" };
	var _hoisted_16$8 = { class: "sl-te-split" };
	var _hoisted_17$7 = { class: "sl-te-split-l" };
	var _hoisted_18$7 = { class: "sl-te-st-t" };
	var _hoisted_19$7 = { class: "sl-te-st-d" };
	var _hoisted_20$6 = { class: "sl-te-frow" };
	var _hoisted_21$5 = { class: "sl-te-f" };
	var _hoisted_22$5 = {
		class: "sl-te-lab",
		for: "sl-tr-league"
	};
	var _hoisted_23$5 = ["aria-invalid", "aria-describedby"];
	var _hoisted_24$4 = {
		key: 0,
		value: 0
	};
	var _hoisted_25$4 = ["value"];
	var _hoisted_26$4 = {
		key: 0,
		id: "sl-tr-league-e",
		class: "sl-tr-err"
	};
	var _hoisted_27$4 = { class: "sl-te-f" };
	var _hoisted_28$4 = {
		class: "sl-te-lab",
		for: "sl-tr-season"
	};
	var _hoisted_29$4 = ["aria-invalid", "aria-describedby"];
	var _hoisted_30$4 = {
		key: 0,
		value: 0
	};
	var _hoisted_31$4 = ["value"];
	var _hoisted_32$4 = {
		key: 0,
		id: "sl-tr-season-e",
		class: "sl-tr-err"
	};
	var _hoisted_33$4 = { class: "sl-te-split" };
	var _hoisted_34$4 = { class: "sl-te-split-l" };
	var _hoisted_35$4 = { class: "sl-te-st-t" };
	var _hoisted_36$3 = { class: "sl-te-st-d" };
	var _hoisted_37$3 = { class: "sl-te-fields" };
	var _hoisted_38$3 = { class: "sl-te-frow" };
	var _hoisted_39$3 = { class: "sl-te-f" };
	var _hoisted_40$3 = {
		class: "sl-te-lab",
		for: "sl-tr-from"
	};
	var _hoisted_41$2 = { class: "sl-te-f" };
	var _hoisted_42$1 = {
		class: "sl-te-lab",
		for: "sl-tr-to"
	};
	var _hoisted_43$1 = ["min"];
	var _hoisted_44$1 = {
		key: 0,
		class: "sl-tr-err"
	};
	var _hoisted_45$1 = {
		key: 1,
		class: "sl-te-hint"
	};
	var _hoisted_46$1 = { class: "sl-te-split" };
	var _hoisted_47$1 = { class: "sl-te-split-l" };
	var _hoisted_48$1 = { class: "sl-te-st-t" };
	var _hoisted_49$1 = { class: "sl-te-st-d" };
	var _hoisted_50$1 = { class: "sl-te-logos" };
	var _hoisted_51$1 = { class: "sl-te-lg" };
	var _hoisted_52$1 = ["src"];
	var _hoisted_53$1 = { class: "sl-te-lg-t" };
	var _hoisted_54$1 = { class: "sl-te-hint" };
	var _hoisted_55$1 = { class: "sl-te-lg-a" };
	var _hoisted_56$1 = { class: "sl-te-lg" };
	var _hoisted_57$1 = ["src"];
	var _hoisted_58 = { class: "sl-te-lg-t" };
	var _hoisted_59 = { class: "sl-te-hint" };
	var _hoisted_60 = { class: "sl-te-lg-a" };
	var _hoisted_61 = {
		key: 0,
		id: "sl-tr-dconf",
		class: "sl-te-split"
	};
	var _hoisted_62 = { class: "sl-te-split-l" };
	var _hoisted_63 = { class: "sl-te-st-t" };
	var _hoisted_64 = { class: "sl-te-st-d" };
	var _hoisted_65 = { class: "sl-te-fields" };
	var _hoisted_66 = { class: "sl-tr-dconf-l" };
	var _sfc_main$13 = {
		__name: "TournamentDetails",
		props: {
			s: {
				type: Object,
				required: true
			},
			errors: {
				type: Object,
				default: () => ({})
			}
		},
		setup(__props) {
			/**
			* Details (board 8, folded under the header): name, competition, dates, logos, and with Premium the
			* tournament's conferences (moved here from a card under the stages, owner 2026-11-16).
			*
			* The logo is the post thumbnail (WP's `_thumbnail_id` input carries it); the small logo is
			* `_sl_logo_small` (URL) + `_sl_logo_small_id`, stored as the full image URL, as CMB2 did.
			*/
			const confList = (0, vue.ref)(null);
			const props = __props;
			const frames = {
				logo: {},
				logoSmall: {}
			};
			function pick(key) {
				openImagePicker({
					title: "logo" === key ? props.s.tournamentLogo : props.s.smallLogo,
					button: props.s.select,
					cache: frames[key]
				}, ([image]) => {
					state[key] = {
						id: image.id,
						url: "logo" === key ? imageSizeUrl(image, "medium") : image.url
					};
				});
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$12, [
					(0, vue.createElementVNode)("div", _hoisted_2$11, [(0, vue.createElementVNode)("span", _hoisted_3$10, [(0, vue.createVNode)(_sfc_main$16, {
						name: "tournament",
						size: 20
					})]), (0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.details), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_4$10, [(0, vue.createElementVNode)("div", _hoisted_5$9, [(0, vue.createElementVNode)("span", _hoisted_6$9, (0, vue.toDisplayString)(__props.s.name), 1), (0, vue.createElementVNode)("span", _hoisted_7$9, (0, vue.toDisplayString)(__props.s.nameNote), 1)]), (0, vue.createElementVNode)("div", _hoisted_8$9, [(0, vue.createElementVNode)("div", _hoisted_9$9, [
						(0, vue.createElementVNode)("label", _hoisted_10$9, (0, vue.toDisplayString)(__props.s.title), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-tr-title",
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(state).title = $event),
							type: "text",
							class: (0, vue.normalizeClass)(["sl-te-w420", { "sl-tr-sel-err": __props.errors.title }]),
							"aria-invalid": __props.errors.title ? "true" : void 0,
							"aria-describedby": __props.errors.title ? "sl-tr-title-e" : void 0
						}, null, 10, _hoisted_11$8), [[vue.vModelText, (0, vue.unref)(state).title]]),
						__props.errors.title ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_12$8, (0, vue.toDisplayString)(__props.s.enterTitle), 1)) : (0, vue.createCommentVNode)("", true)
					]), (0, vue.createElementVNode)("div", _hoisted_13$8, [(0, vue.createElementVNode)("label", _hoisted_14$8, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.subtitle) + " ", 1), (0, vue.createElementVNode)("span", _hoisted_15$8, (0, vue.toDisplayString)(__props.s.optional), 1)]), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-tr-subtitle",
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(state).subtitle = $event),
						type: "text",
						class: "sl-te-w420"
					}, null, 512), [[vue.vModelText, (0, vue.unref)(state).subtitle]])])])]),
					(0, vue.createElementVNode)("div", _hoisted_16$8, [(0, vue.createElementVNode)("div", _hoisted_17$7, [(0, vue.createElementVNode)("span", _hoisted_18$7, (0, vue.toDisplayString)(__props.s.competition), 1), (0, vue.createElementVNode)("span", _hoisted_19$7, (0, vue.toDisplayString)(__props.s.competitionNote), 1)]), (0, vue.createElementVNode)("div", _hoisted_20$6, [(0, vue.createElementVNode)("div", _hoisted_21$5, [
						(0, vue.createElementVNode)("label", _hoisted_22$5, (0, vue.toDisplayString)(__props.s.league), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: "sl-tr-league",
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(state).leagueId = $event),
							class: (0, vue.normalizeClass)(["sl-te-w260", { "sl-tr-sel-err": __props.errors.league }]),
							"aria-invalid": __props.errors.league ? "true" : void 0,
							"aria-describedby": __props.errors.league ? "sl-tr-league-e" : void 0
						}, [!(0, vue.unref)(state).leagueId ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("option", _hoisted_24$4, (0, vue.toDisplayString)(__props.s.selectLeague), 1)) : (0, vue.createCommentVNode)("", true), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(leagues), (league) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: league.id,
								value: Number(league.id)
							}, (0, vue.toDisplayString)(league.name), 9, _hoisted_25$4);
						}), 128))], 10, _hoisted_23$5), [[
							vue.vModelSelect,
							(0, vue.unref)(state).leagueId,
							void 0,
							{ number: true }
						]]),
						__props.errors.league ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_26$4, (0, vue.toDisplayString)(__props.s.pickLeague), 1)) : (0, vue.createCommentVNode)("", true)
					]), (0, vue.createElementVNode)("div", _hoisted_27$4, [
						(0, vue.createElementVNode)("label", _hoisted_28$4, (0, vue.toDisplayString)(__props.s.season), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: "sl-tr-season",
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(state).seasonId = $event),
							class: (0, vue.normalizeClass)(["sl-te-w170", { "sl-tr-sel-err": __props.errors.season }]),
							"aria-invalid": __props.errors.season ? "true" : void 0,
							"aria-describedby": __props.errors.season ? "sl-tr-season-e" : void 0
						}, [!(0, vue.unref)(state).seasonId ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("option", _hoisted_30$4, (0, vue.toDisplayString)(__props.s.selectSeason), 1)) : (0, vue.createCommentVNode)("", true), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(seasons), (season) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: season.id,
								value: Number(season.id)
							}, (0, vue.toDisplayString)(season.title), 9, _hoisted_31$4);
						}), 128))], 10, _hoisted_29$4), [[
							vue.vModelSelect,
							(0, vue.unref)(state).seasonId,
							void 0,
							{ number: true }
						]]),
						__props.errors.season ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_32$4, (0, vue.toDisplayString)(__props.s.pickSeason), 1)) : (0, vue.createCommentVNode)("", true)
					])])]),
					(0, vue.createElementVNode)("div", _hoisted_33$4, [(0, vue.createElementVNode)("div", _hoisted_34$4, [(0, vue.createElementVNode)("span", _hoisted_35$4, (0, vue.toDisplayString)(__props.s.dates), 1), (0, vue.createElementVNode)("span", _hoisted_36$3, (0, vue.toDisplayString)(__props.s.datesNote), 1)]), (0, vue.createElementVNode)("div", _hoisted_37$3, [(0, vue.createElementVNode)("div", _hoisted_38$3, [(0, vue.createElementVNode)("div", _hoisted_39$3, [(0, vue.createElementVNode)("label", _hoisted_40$3, (0, vue.toDisplayString)(__props.s.starts), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-tr-from",
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(state).dateFrom = $event),
						type: "date",
						class: "sl-te-w170"
					}, null, 512), [[vue.vModelText, (0, vue.unref)(state).dateFrom]])]), (0, vue.createElementVNode)("div", _hoisted_41$2, [(0, vue.createElementVNode)("label", _hoisted_42$1, (0, vue.toDisplayString)(__props.s.ends), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-tr-to",
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => (0, vue.unref)(state).dateTo = $event),
						type: "date",
						class: "sl-te-w170",
						min: (0, vue.unref)(state).dateFrom || void 0
					}, null, 8, _hoisted_43$1), [[vue.vModelText, (0, vue.unref)(state).dateTo]])])]), (0, vue.unref)(state).dateFrom && (0, vue.unref)(state).dateTo && (0, vue.unref)(state).dateTo < (0, vue.unref)(state).dateFrom ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_44$1, (0, vue.toDisplayString)(__props.s.endsBeforeStart), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_45$1, (0, vue.toDisplayString)(__props.s.statusHint), 1))])]),
					(0, vue.createElementVNode)("div", _hoisted_46$1, [(0, vue.createElementVNode)("div", _hoisted_47$1, [(0, vue.createElementVNode)("span", _hoisted_48$1, (0, vue.toDisplayString)(__props.s.logos), 1), (0, vue.createElementVNode)("span", _hoisted_49$1, (0, vue.toDisplayString)(__props.s.logosNote), 1)]), (0, vue.createElementVNode)("div", _hoisted_50$1, [(0, vue.createElementVNode)("div", _hoisted_51$1, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-te-lg-b", { "is-empty": !(0, vue.unref)(state).logo.url }]) }, [(0, vue.unref)(state).logo.url ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
						key: 0,
						src: (0, vue.unref)(state).logo.url,
						alt: ""
					}, null, 8, _hoisted_52$1)) : (0, vue.createCommentVNode)("", true)], 2), (0, vue.createElementVNode)("div", _hoisted_53$1, [
						(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(__props.s.logo), 1),
						(0, vue.createElementVNode)("span", _hoisted_54$1, (0, vue.toDisplayString)(__props.s.logoHint), 1),
						(0, vue.createElementVNode)("div", _hoisted_55$1, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link",
							onClick: _cache[6] || (_cache[6] = ($event) => pick("logo"))
						}, (0, vue.toDisplayString)((0, vue.unref)(state).logo.url ? __props.s.replaceImage : __props.s.chooseImage), 1), (0, vue.unref)(state).logo.url ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							type: "button",
							class: "button-link button-link-delete",
							onClick: _cache[7] || (_cache[7] = ($event) => (0, vue.unref)(state).logo = {
								id: 0,
								url: ""
							})
						}, (0, vue.toDisplayString)(__props.s.remove), 1)) : (0, vue.createCommentVNode)("", true)])
					])]), (0, vue.createElementVNode)("div", _hoisted_56$1, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-te-lg-b is-sm", { "is-empty": !(0, vue.unref)(state).logoSmall.url }]) }, [(0, vue.unref)(state).logoSmall.url ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
						key: 0,
						src: (0, vue.unref)(state).logoSmall.url,
						alt: ""
					}, null, 8, _hoisted_57$1)) : (0, vue.createCommentVNode)("", true)], 2), (0, vue.createElementVNode)("div", _hoisted_58, [
						(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(__props.s.smallLogo), 1),
						(0, vue.createElementVNode)("span", _hoisted_59, (0, vue.toDisplayString)(__props.s.smallLogoHint), 1),
						(0, vue.createElementVNode)("div", _hoisted_60, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link",
							onClick: _cache[8] || (_cache[8] = ($event) => pick("logoSmall"))
						}, (0, vue.toDisplayString)((0, vue.unref)(state).logoSmall.url ? __props.s.replaceImage : __props.s.chooseImage), 1), (0, vue.unref)(state).logoSmall.url ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							type: "button",
							class: "button-link button-link-delete",
							onClick: _cache[9] || (_cache[9] = ($event) => (0, vue.unref)(state).logoSmall = {
								id: 0,
								url: ""
							})
						}, (0, vue.toDisplayString)(__props.s.remove), 1)) : (0, vue.createCommentVNode)("", true)])
					])])])]),
					(0, vue.unref)(payload).isPremium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_61, [(0, vue.createElementVNode)("div", _hoisted_62, [(0, vue.createElementVNode)("span", _hoisted_63, (0, vue.toDisplayString)(__props.s.conferencesTitle), 1), (0, vue.createElementVNode)("span", _hoisted_64, (0, vue.toDisplayString)(__props.s.confFoot) + " " + (0, vue.toDisplayString)(__props.s.confFootStage), 1)]), (0, vue.createElementVNode)("div", _hoisted_65, [(0, vue.createElementVNode)("div", _hoisted_66, [(0, vue.createVNode)(_sfc_main$14, {
						ref_key: "confList",
						ref: confList,
						list: (0, vue.unref)(state).conferences,
						s: __props.s,
						"id-base": "sl-tr-conf"
					}, null, 8, ["list", "s"])]), (0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button sl-tr-btn-i",
						onClick: _cache[10] || (_cache[10] = ($event) => confList.value?.addConference())
					}, [_cache[11] || (_cache[11] = (0, vue.createElementVNode)("svg", {
						width: "16",
						height: "16",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true",
						focusable: "false"
					}, [(0, vue.createElementVNode)("path", { d: "M12 5v14M5 12h14" })], -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addConference), 1)])])])])) : (0, vue.createCommentVNode)("", true)
				]);
			};
		}
	};
	// src/vue/components/WpEditor.vue
	var _hoisted_1$11 = [
		"id",
		"name",
		"rows",
		"value"
	];
	var _sfc_main$12 = {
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
				}, null, 8, _hoisted_1$11);
			};
		}
	};
	// src/vue/admin-tournament/components/TeamLogo.vue
	var _hoisted_1$10 = ["src"];
	var _hoisted_2$10 = {
		key: 1,
		class: "sl-tr-tlogo is-none",
		"aria-hidden": "true"
	};
	var _sfc_main$11 = {
		__name: "TeamLogo",
		props: { id: {
			type: Number,
			required: true
		} },
		setup(__props) {
			/**
			* A team's logo, or an empty dashed circle for a team without one.
			*/
			const props = __props;
			const logo = (0, vue.computed)(() => teamById(props.id)?.logo || "");
			return (_ctx, _cache) => {
				return logo.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
					key: 0,
					src: logo.value,
					alt: "",
					class: "sl-tr-tlogo",
					loading: "lazy"
				}, null, 8, _hoisted_1$10)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_2$10));
			};
		}
	};
	// src/vue/admin-tournament/bracketWiring.js
	/**
	* Advanced Bracket wiring in the tournament editor (premium, 0.15.0 step 7.9d-4).
	*
	* A knockout slot can follow a source instead of a hand-picked team: the winner or loser of an earlier matchup of
	* the stage, a group place of another stage, or a bye. Sources live in the matchup's `bracketData` row
	* (`srcA` / `srcB`, `third` on the 3rd-place matchup) and are checked again by the premium writer
	* (Sports_Leagues_Premium_Bracket_Wiring::save_options()); its sync fills the wired slots on save.
	*
	* `group.teams` has no holes, so the slot a lone team sits in comes from the wiring (rule d, `slotsOf()` mirrors
	* the PHP `split_slots()`).
	*/
	var SRC_KEY = ["srcA", "srcB"];
	/**
	* A slot's source, or null when the slot is picked by hand.
	*
	* @param {object} stage
	* @param {object} group
	* @param {number} slot 0 / 1.
	* @returns {object|null} `{kind: tie, id, take}` | `{kind: place, stage, group, place}` | `{kind: bye}`.
	*/
	function sourceOf(stage, group, slot) {
		if (!payload.isPremium) return null;
		const source = stage.bracketData?.[group.id]?.[SRC_KEY[slot]];
		return source && "object" === typeof source && [
			"tie",
			"place",
			"bye"
		].includes(source.kind) ? source : null;
	}
	/**
	* Set or remove a slot's source.
	*
	* @param {object}      stage
	* @param {object}      group
	* @param {number}      slot
	* @param {object|null} source
	*/
	function setSource(stage, group, slot, source) {
		const row = bracketRow(stage, group);
		if (source) row[SRC_KEY[slot]] = source;
		else delete row[SRC_KEY[slot]];
		pruneBracketRow(stage, group.id);
	}
	/**
	* The 3rd-place matchup flag.
	*
	* @param {object} stage
	* @param {object} group
	* @returns {boolean}
	*/
	function isThird(stage, group) {
		return payload.isPremium && true === stage.bracketData?.[group.id]?.third;
	}
	/**
	* The stage's 3rd-place matchup.
	*
	* @param {object} stage
	* @returns {object|undefined}
	*/
	function thirdGroup(stage) {
		return stageGroups(stage).find((group) => isThird(stage, group));
	}
	/**
	* A round's matchups in the tree (the 3rd-place matchup sits apart, under the final).
	*
	* @param {object} stage
	* @param {object} round
	* @returns {Array}
	*/
	function treeGroups(stage, round) {
		return (round?.groups || []).filter((group) => !isThird(stage, group));
	}
	/**
	* Keep the 3rd-place matchup last in its round: the bracket draws it outside the round's drag list, which maps
	* the list's items to its DOM children by position.
	*
	* @param {object} stage
	*/
	function keepThirdLast(stage) {
		(stage.rounds || []).forEach((round) => {
			const third = (round.groups || []).find((group) => isThird(stage, group));
			if (third && round.groups[round.groups.length - 1] !== third) round.groups = [...round.groups.filter((group) => group !== third), third];
		});
	}
	/**
	* A matchup of the stage by ID.
	*
	* @param {object} stage
	* @param {number} id
	* @returns {object|undefined}
	*/
	function tieById(stage, id) {
		return stageGroups(stage).find((group) => Number(group.id) === Number(id));
	}
	/**
	* The teams a place source's group holds now.
	*
	* @param {object} source
	* @returns {number[]}
	*/
	function placeTeams(source) {
		const other = state.stages.find((item) => Number(item.stageId) === Number(source.stage));
		return (other ? stageGroups(other) : []).find((group) => Number(group.id) === Number(source.group))?.teams || [];
	}
	/**
	* Can a source produce this team (the feeder's teams, the source group's teams)?
	*
	* @param {object} stage
	* @param {object} source
	* @param {number} teamId
	* @returns {boolean}
	*/
	function isSourceTeam(stage, source, teamId) {
		if ("tie" === source.kind) return (tieById(stage, source.id)?.teams || []).includes(teamId);
		return "place" === source.kind && placeTeams(source).includes(teamId);
	}
	/**
	* Rule d: the slots of a matchup's teams. Two teams sit in order; a lone team sits in the first slot, unless
	* exactly one slot has a source: then in that slot when the source can produce it, else in the other one.
	*
	* @param {object} stage
	* @param {object} group
	* @returns {number[]} [ a, b ], 0 = empty.
	*/
	function slotsOf(stage, group) {
		const teams = group.teams || [];
		if (1 !== teams.length) return [teams[0] || 0, teams[1] || 0];
		const sources = [sourceOf(stage, group, 0), sourceOf(stage, group, 1)];
		if (!sources[0] === !sources[1]) return [teams[0], 0];
		const wired = sources[0] ? 0 : 1;
		return 1 === wired === isSourceTeam(stage, sources[wired], teams[0]) ? [0, teams[0]] : [teams[0], 0];
	}
	/**
	* Put a team in a slot by hand. Rule b: a hand pick ends the slot's wiring.
	*
	* @param {object} stage
	* @param {object} group
	* @param {number} slot
	* @param {number} teamId
	*/
	function setSlot(stage, group, slot, teamId) {
		const slots = slotsOf(stage, group);
		slots[slot] = teamId;
		if (slots[1 - slot] === teamId) slots[1 - slot] = 0;
		group.teams = slots.filter(Boolean);
		if (sourceOf(stage, group, slot)) setSource(stage, group, slot, null);
	}
	/**
	* Empty a slot. Its source stays (Clear Slot in the popover removes both).
	*
	* @param {object} stage
	* @param {object} group
	* @param {number} slot
	*/
	function clearSlot(stage, group, slot) {
		const slots = slotsOf(stage, group);
		slots[slot] = 0;
		group.teams = slots.filter(Boolean);
	}
	/**
	* Wire a slot to a source. The team the slot held came from its old source or a hand pick, so it goes - unless the
	* matchup has games (rule a: the sync never rewrites it) or the new source can produce that team.
	*
	* @param {object} stage
	* @param {object} group
	* @param {number} slot
	* @param {object} source
	*/
	function wireSlot(stage, group, slot, source) {
		const team = slotsOf(stage, group)[slot];
		if (team && !Number(group.gameCount) && !isSourceTeam(stage, source, team)) clearSlot(stage, group, slot);
		setSource(stage, group, slot, source);
	}
	/**
	* A source's key: the writer keeps a source used twice in a stage only on its first slot.
	*
	* @param {object} source
	* @returns {string} '' for a bye (one per matchup, not per stage).
	*/
	function sourceKey(source) {
		if ("tie" === source?.kind) return "tie|" + source.id + "|" + source.take;
		if ("place" === source?.kind) return "place|" + source.stage + "|" + source.group + "|" + source.place;
		return "";
	}
	/**
	* Where each source of the stage is used.
	*
	* @param {object} stage
	* @returns {Map} key => { group, slot }.
	*/
	function usedSources(stage) {
		const used = /* @__PURE__ */ new Map();
		stageGroups(stage).forEach((group) => {
			[0, 1].forEach((slot) => {
				const key = sourceKey(sourceOf(stage, group, slot));
				if (key && !used.has(key)) used.set(key, {
					group,
					slot
				});
			});
		});
		return used;
	}
	/**
	* A team's short label: its code, else its name.
	*
	* @param {number} id
	* @returns {string}
	*/
	function teamCode(id) {
		const team = teamById(id);
		return String(team?.code || team?.title || "");
	}
	/**
	* The teams a source can bring, as codes ("DEN / BUF"): a feeder matchup's teams. '' when none is known.
	*
	* @param {object} stage
	* @param {object} source
	* @returns {string}
	*/
	function sourceHint(stage, source) {
		if ("tie" !== source?.kind) return "";
		return (tieById(stage, source.id)?.teams || []).slice(0, 2).map(teamCode).filter(Boolean).join(" / ");
	}
	/**
	* The other stages of the tournament with a standing, and their groups that have one.
	*
	* @param {object} stage
	* @returns {Array} [ { stage, groups } ].
	*/
	function placeStages(stage) {
		return state.stages.filter((other) => other !== stage && Number(other.stageId) > 0).map((other) => ({
			stage: other,
			groups: stageGroups(other).filter((group) => group.standingId)
		})).filter((item) => item.groups.length);
	}
	/**
	* A place source's stage and group names: "Regular Season", or "Regular Season · Group A" for a stage with 2+ groups.
	*
	* @param {object} source
	* @returns {string}
	*/
	function placeName(source) {
		const other = state.stages.find((item) => Number(item.stageId) === Number(source.stage));
		if (!other) return "";
		const groups = stageGroups(other);
		const group = groups.find((item) => Number(item.id) === Number(source.group));
		return groups.length > 1 && group ? other.stageTitle + " · " + group.title : other.stageTitle;
	}
	/**
	* Rule a: the team a wired slot's source names now, when it isn't the slot's team on a matchup with games (the
	* sync leaves such a matchup as it is). Read at load: a source changed in this session isn't checked.
	*
	* @param {object} stage
	* @param {object} group
	* @param {number} slot
	* @returns {number} Team ID, 0 = nothing to flag.
	*/
	function changedTeam(stage, group, slot) {
		const source = sourceOf(stage, group, slot);
		if (!source || "bye" === source.kind || !Number(group.gameCount)) return 0;
		const loaded = payload.stages?.find((item) => item.stageId === stage.stageId)?.bracketData?.[group.id]?.[SRC_KEY[slot]];
		if (sourceKey(loaded) !== sourceKey(source)) return 0;
		const resolved = Number(stage.bracketTies?.[group.id]?.resolved?.[slot]) || 0;
		return resolved && resolved !== slotsOf(stage, group)[slot] ? resolved : 0;
	}
	/**
	* Auto-build: every slot after the first round with no source, wired to the winner of the matchup at its position
	* in the round before (matchup i, slot k <- matchup 2i + k). A matchup with games, a slot holding a team its feeder
	* can't bring, and a feeder already used elsewhere are left alone. A stage with one round of 2+ matchups also gets
	* the rounds down to a final (`newRounds`: their matchup counts).
	*
	* @param {object} stage
	* @returns {object} { wires: [ { group, slot, feeder } ], perRound: [ { round, count } ], newRounds: number[], total }
	*/
	function planAutoBuild(stage) {
		const rounds = stage.rounds || [];
		const tree = rounds.map((round) => treeGroups(stage, round));
		const used = new Set(usedSources(stage).keys());
		const plan = {
			wires: [],
			perRound: [],
			newRounds: [],
			total: 0
		};
		if (1 === rounds.length && tree[0].length > 1) {
			let count = tree[0].length;
			while (count > 1) {
				plan.total += count;
				count = Math.ceil(count / 2);
				plan.newRounds.push(count);
			}
		}
		for (let r = 1; r < tree.length; r++) {
			let count = 0;
			tree[r].forEach((group, index) => {
				if (Number(group.gameCount)) return;
				const slots = slotsOf(stage, group);
				[0, 1].forEach((slot) => {
					const feeder = tree[r - 1][2 * index + slot];
					const key = feeder ? "tie|" + feeder.id + "|winner" : "";
					if (!feeder || sourceOf(stage, group, slot) || used.has(key) || slots[slot] && !feeder.teams.includes(slots[slot])) return;
					used.add(key);
					plan.wires.push({
						group,
						slot,
						feeder
					});
					++count;
				});
			});
			plan.perRound.push({
				round: rounds[r],
				count
			});
			plan.total += count;
		}
		return plan;
	}
	/**
	* Apply a plan's wires.
	*
	* @param {object} stage
	* @param {object} plan planAutoBuild() output.
	*/
	function applyWires(stage, plan) {
		plan.wires.forEach(({ group, slot, feeder }) => {
			wireSlot(stage, group, slot, {
				kind: "tie",
				id: Number(feeder.id),
				take: "winner"
			});
		});
	}
	// src/vue/admin-tournament/components/BracketMatchup.vue
	var _hoisted_1$9 = [
		"aria-label",
		"aria-expanded",
		"onClick"
	];
	var _hoisted_2$9 = ["title"];
	var _hoisted_3$9 = { class: "sl-tr-tn" };
	var _hoisted_4$9 = ["title"];
	var _hoisted_5$8 = ["title"];
	var _hoisted_6$8 = { class: "sl-tr-tn" };
	var _hoisted_7$8 = { class: "sl-tr-tn" };
	var _hoisted_8$8 = ["title"];
	var _hoisted_9$8 = ["title"];
	var _hoisted_10$8 = { class: "sl-tr-mu-f" };
	var _hoisted_11$7 = ["title"];
	var _hoisted_12$7 = { class: "sl-tr-id" };
	var _hoisted_13$7 = { key: 1 };
	var _hoisted_14$7 = ["title"];
	var _hoisted_15$7 = { class: "sl-tr-mu-a" };
	var _hoisted_16$7 = ["aria-label", "title"];
	var _sfc_main$10 = {
		__name: "BracketMatchup",
		props: {
			stage: {
				type: Object,
				required: true
			},
			round: {
				type: Object,
				required: true
			},
			group: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			},
			openSlot: {
				type: Number,
				default: -1
			},
			third: {
				type: Boolean,
				default: false
			}
		},
		emits: ["toggle", "delete"],
		setup(__props, { emit: __emit }) {
			/**
			* One bracket matchup card (board 8 + the 7.9d-1 Advanced Bracket boards): two slots and a footer. A slot shows its
			* team, else its source (premium: "Winner of #2 · DEN / BUF", a bye), else its placeholder, else "Add team". A team
			* its wiring wrote carries a grey chip naming the feeder; rule (a) turns it into an amber "! #6".
			*/
			const props = __props;
			const emit = __emit;
			function teamTitle(id) {
				return teamById(id)?.title ?? props.s.unknownTeam(id);
			}
			/**
			* A source's label: "Winner of #2", "Loser of #3", "Regular Season, place 3", "Bye".
			*
			* @param {object} source
			* @returns {string}
			*/
			function sourceLabel(source) {
				const s = props.s;
				if ("tie" === source.kind) return "loser" === source.take ? s.loserOf(source.id) : s.winnerOf(source.id);
				return "place" === source.kind ? s.placeOf(placeName(source), Number(source.place)) : s.bye;
			}
			const chipText = (source) => "tie" === source.kind ? props.s.tieN(source.id) : props.s.placeShort(Number(source.place));
			function changedTitle(source, team) {
				const s = props.s;
				if ("place" === source.kind) return s.changedPlace(sourceLabel(source), teamTitle(team));
				return "loser" === source.take ? s.changedLoser(source.id, teamTitle(team)) : s.changedWinner(source.id, teamTitle(team));
			}
			const isBye = (0, vue.computed)(() => [0, 1].some((k) => "bye" === sourceOf(props.stage, props.group, k)?.kind));
			const views = (0, vue.computed)(() => {
				const slots = slotsOf(props.stage, props.group);
				const s = props.s;
				return [0, 1].map((k) => {
					const team = slots[k];
					const source = sourceOf(props.stage, props.group, k);
					const changed = changedTeam(props.stage, props.group, k);
					const which = k ? s.secondTeam : s.firstTeam;
					const view = {
						kind: "empty",
						team,
						chip: "",
						chipTitle: "",
						warn: "",
						warnTitle: "",
						label: "",
						hint: ""
					};
					if (changed) {
						view.warn = "! " + chipText(source);
						view.warnTitle = changedTitle(source, changed);
					}
					if (team) {
						view.kind = "team";
						view.aria = s.slotChange(props.round.title, which, teamTitle(team));
						if (source && "bye" !== source.kind) {
							view.chip = chipText(source);
							view.chipTitle = sourceLabel(source);
						}
					} else if (source) {
						view.kind = "bye" === source.kind ? "bye" : "wired";
						view.label = sourceLabel(source);
						view.hint = sourceHint(props.stage, source);
						view.aria = s.slotSource(props.round.title, which, view.label + (view.hint ? " (" + view.hint + ")" : ""));
					} else if (payload.isPremium && placeholderOf(props.stage, props.group, k)) {
						view.kind = "ph";
						view.label = placeholderOf(props.stage, props.group, k);
						view.aria = s.slotPlaceholder(props.round.title, which, view.label);
					} else view.aria = s.slotPick(props.round.title, which);
					if (view.warn) view.aria += ". " + view.warnTitle;
					return view;
				});
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)(["sl-tr-mu", {
					"is-pop": __props.openSlot > -1,
					"is-bye": isBye.value,
					"is-third": __props.third
				}]) }, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)([0, 1], (k) => {
					return (0, vue.createElementVNode)("button", {
						key: k,
						type: "button",
						class: (0, vue.normalizeClass)([
							"sl-tr-slot",
							"is-" + views.value[k].kind,
							{ "is-open": __props.openSlot === k }
						]),
						"aria-label": views.value[k].aria,
						"aria-expanded": __props.openSlot === k ? "true" : "false",
						onClick: ($event) => emit("toggle", $event, k)
					}, ["team" === views.value[k].kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createVNode)(_sfc_main$11, { id: views.value[k].team }, null, 8, ["id"]), (0, vue.createElementVNode)("span", {
						class: "sl-tr-tn",
						title: teamTitle(views.value[k].team)
					}, (0, vue.toDisplayString)(teamTitle(views.value[k].team)), 9, _hoisted_2$9)], 64)) : "bye" === views.value[k].kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [_cache[1] || (_cache[1] = (0, vue.createElementVNode)("span", {
						class: "sl-tr-wi",
						"aria-hidden": "true"
					}, [(0, vue.createElementVNode)("svg", {
						width: "12",
						height: "12",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2.2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						focusable: "false"
					}, [(0, vue.createElementVNode)("path", { d: "M5 12h14M13 6l6 6-6 6" })])], -1)), (0, vue.createElementVNode)("span", _hoisted_3$9, (0, vue.toDisplayString)(__props.s.bye), 1)], 64)) : "wired" === views.value[k].kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [
						_cache[2] || (_cache[2] = (0, vue.createElementVNode)("span", {
							class: "sl-tr-wi",
							"aria-hidden": "true"
						}, [(0, vue.createElementVNode)("svg", {
							width: "12",
							height: "12",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2.2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							focusable: "false"
						}, [(0, vue.createElementVNode)("path", { d: "M5 4v7a3 3 0 0 0 3 3h11M15 10l4 4-4 4" })])], -1)),
						(0, vue.createElementVNode)("span", {
							class: "sl-tr-tn",
							title: views.value[k].label
						}, (0, vue.toDisplayString)(views.value[k].label), 9, _hoisted_4$9),
						views.value[k].hint && !views.value[k].warn ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 0,
							class: "sl-tr-wh",
							title: views.value[k].hint
						}, (0, vue.toDisplayString)(views.value[k].hint), 9, _hoisted_5$8)) : (0, vue.createCommentVNode)("", true)
					], 64)) : "ph" === views.value[k].kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
						class: "sl-tr-ph-i",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createElementVNode)("span", _hoisted_6$8, (0, vue.toDisplayString)(views.value[k].label), 1)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 4 }, [_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-plus-alt2",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createElementVNode)("span", _hoisted_7$8, (0, vue.toDisplayString)(__props.s.addTeam), 1)], 64)), views.value[k].warn ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						key: 5,
						class: "sl-tr-src is-warn",
						title: views.value[k].warnTitle
					}, (0, vue.toDisplayString)(views.value[k].warn), 9, _hoisted_8$8)) : views.value[k].chip ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						key: 6,
						class: "sl-tr-src",
						title: views.value[k].chipTitle
					}, [_cache[5] || (_cache[5] = (0, vue.createElementVNode)("svg", {
						width: "12",
						height: "12",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2.2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						"aria-hidden": "true",
						focusable: "false"
					}, [(0, vue.createElementVNode)("path", { d: "M5 4v7a3 3 0 0 0 3 3h11M15 10l4 4-4 4" })], -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(views.value[k].chip), 1)], 8, _hoisted_9$8)) : (0, vue.createCommentVNode)("", true)], 10, _hoisted_1$9);
				}), 64)), (0, vue.createElementVNode)("div", _hoisted_10$8, [
					!__props.third ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						key: 0,
						class: "sl-tr-mu-grip",
						title: __props.s.dragMatchup,
						"aria-hidden": "true"
					}, [..._cache[6] || (_cache[6] = [(0, vue.createStaticVNode)("<svg width=\"8\" height=\"14\" viewBox=\"0 0 8 14\"><circle cx=\"2\" cy=\"2\" r=\"1.3\" fill=\"currentColor\"></circle><circle cx=\"6\" cy=\"2\" r=\"1.3\" fill=\"currentColor\"></circle><circle cx=\"2\" cy=\"7\" r=\"1.3\" fill=\"currentColor\"></circle><circle cx=\"6\" cy=\"7\" r=\"1.3\" fill=\"currentColor\"></circle><circle cx=\"2\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"></circle><circle cx=\"6\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"></circle></svg>", 1)])], 8, _hoisted_11$7)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("code", _hoisted_12$7, (0, vue.toDisplayString)(__props.s.tieN(__props.group.id)), 1),
					__props.group.gameCount ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_13$7, (0, vue.toDisplayString)(__props.s.gamesN(__props.group.gameCount)), 1)) : (0, vue.createCommentVNode)("", true),
					__props.group.teams.length > 2 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						key: 2,
						class: "sl-tr-mu-more",
						title: __props.s.moreTeamsTitle + " " + __props.group.teams.slice(2).map(teamTitle).join(", ")
					}, (0, vue.toDisplayString)(__props.s.moreTeams(__props.group.teams.length - 2)), 9, _hoisted_14$7)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("span", _hoisted_15$7, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-te-ib is-del",
						"aria-label": __props.s.deleteMatchupL(__props.group.id),
						title: __props.s.deleteMatchup,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("delete"))
					}, [..._cache[7] || (_cache[7] = [(0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-trash",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_16$7)])
				])], 2);
			};
		}
	};
	// src/vue/admin-tournament/components/SlotPopover.vue
	var _hoisted_1$8 = ["aria-label"];
	var _hoisted_2$8 = { class: "sl-tr-slotpop-h" };
	var _hoisted_3$8 = {
		key: 0,
		class: "sl-tr-note is-warn"
	};
	var _hoisted_4$8 = ["aria-label"];
	var _hoisted_5$7 = ["data-label"];
	var _hoisted_6$7 = ["name", "value"];
	var _hoisted_7$7 = {
		key: 0,
		class: "sl-tr-note"
	};
	var _hoisted_8$7 = {
		key: 1,
		class: "sl-tr-slotpop-no"
	};
	var _hoisted_9$7 = { class: "sl-tr-addbox-s" };
	var _hoisted_10$7 = ["for"];
	var _hoisted_11$6 = [
		"id",
		"aria-controls",
		"aria-activedescendant",
		"placeholder"
	];
	var _hoisted_12$6 = ["id", "aria-label"];
	var _hoisted_13$6 = {
		class: "sl-tr-pop-g",
		role: "presentation"
	};
	var _hoisted_14$6 = [
		"id",
		"aria-selected",
		"onClick"
	];
	var _hoisted_15$6 = { class: "sl-tr-tn" };
	var _hoisted_16$6 = {
		key: 0,
		class: "sl-tr-pop-k"
	};
	var _hoisted_17$6 = {
		class: "sl-tr-pop-g",
		role: "presentation"
	};
	var _hoisted_18$6 = [
		"id",
		"aria-selected",
		"onClick"
	];
	var _hoisted_19$6 = { class: "sl-tr-tn" };
	var _hoisted_20$5 = {
		key: 0,
		class: "sl-tr-pop-k"
	};
	var _hoisted_21$4 = {
		key: 2,
		class: "sl-tr-pop-none"
	};
	var _hoisted_22$4 = {
		class: "sl-tr-pop-g",
		role: "presentation"
	};
	var _hoisted_23$4 = { class: "sl-tr-tn" };
	var _hoisted_24$3 = { class: "sl-tr-pop-k" };
	var _hoisted_25$3 = {
		key: 3,
		class: "sl-tr-slotpop-ph"
	};
	var _hoisted_26$3 = ["for"];
	var _hoisted_27$3 = ["id"];
	var _hoisted_28$3 = { class: "sl-te-hint" };
	var _hoisted_29$3 = {
		key: 4,
		class: "sl-tr-slotpop-pro"
	};
	var _hoisted_30$3 = {
		key: 0,
		class: "sl-tr-addbox-s"
	};
	var _hoisted_31$3 = ["for"];
	var _hoisted_32$3 = ["id", "placeholder"];
	var _hoisted_33$3 = ["aria-label"];
	var _hoisted_34$3 = { class: "sl-tr-pop-g" };
	var _hoisted_35$3 = [
		"aria-pressed",
		"disabled",
		"onClick"
	];
	var _hoisted_36$2 = { class: "sl-tr-id" };
	var _hoisted_37$2 = {
		key: 0,
		class: "sl-tr-pop-vs"
	};
	var _hoisted_38$2 = ["title"];
	var _hoisted_39$2 = ["title"];
	var _hoisted_40$2 = { class: "sl-tr-pop-k" };
	var _hoisted_41$1 = {
		key: 0,
		class: "sl-tr-pop-none"
	};
	var _hoisted_42 = {
		key: 1,
		class: "sl-tr-note"
	};
	var _hoisted_43 = { class: "sl-tr-place" };
	var _hoisted_44 = { class: "sl-tr-place-f" };
	var _hoisted_45 = ["for"];
	var _hoisted_46 = ["id"];
	var _hoisted_47 = ["value"];
	var _hoisted_48 = {
		key: 0,
		class: "sl-tr-place-f"
	};
	var _hoisted_49 = ["for"];
	var _hoisted_50 = ["id"];
	var _hoisted_51 = ["value"];
	var _hoisted_52 = { class: "sl-tr-place-f is-num" };
	var _hoisted_53 = ["for"];
	var _hoisted_54 = ["id", "onKeydown"];
	var _hoisted_55 = { class: "sl-tr-note" };
	var _hoisted_56 = {
		key: 4,
		class: "sl-tr-note"
	};
	var _hoisted_57 = { class: "sl-tr-slotpop-a" };
	var _sfc_main$9 = {
		__name: "SlotPopover",
		props: {
			stage: {
				type: Object,
				required: true
			},
			round: {
				type: Object,
				required: true
			},
			group: {
				type: Object,
				required: true
			},
			slotIndex: {
				type: Number,
				required: true
			},
			anchor: {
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
			* A knockout slot's popover (board 8): pick the team, the previous round's teams first (owner
			* decision 6; a first round lists the other stages' teams), every team while typing, teams of
			* this round greyed with their matchup. Premium adds the slot's placeholder and (0.15.0 7.9d-4,
			* Advanced Bracket) where the slot fills from: Team · Winner · Loser · Place · Bye. A Winner / Loser
			* row is set on click; Place and Bye on Done.
			*
			* On the Popover API (top layer, so the bracket's horizontal scroll can't clip it), placed
			* beside the slot it opened from. Esc and a click outside close it.
			*/
			const props = __props;
			const emit = __emit;
			const uid = "sl-tr-slot-" + (0, vue.useId)();
			const el = (0, vue.ref)(null);
			const input = (0, vue.ref)(null);
			const query = (0, vue.ref)("");
			const active = (0, vue.ref)(0);
			const pos = (0, vue.reactive)({
				left: 0,
				top: 0
			});
			const teamIds = Object.keys(teams).map(Number).sort(byTeamTitle);
			const which = (0, vue.computed)(() => props.slotIndex ? props.s.secondTeam : props.s.firstTeam);
			const slots = (0, vue.computed)(() => slotsOf(props.stage, props.group));
			const current = (0, vue.computed)(() => slots.value[props.slotIndex] || 0);
			const source = (0, vue.computed)(() => sourceOf(props.stage, props.group, props.slotIndex));
			const blocked = (0, vue.computed)(() => 1 === props.slotIndex && !slots.value[0] && !sourceOf(props.stage, props.group, 0));
			const placeholder = (0, vue.computed)({
				get: () => placeholderOf(props.stage, props.group, props.slotIndex),
				set: (text) => setPlaceholder(props.stage, props.group, props.slotIndex, text)
			});
			function teamTitle(id) {
				return teamById(id)?.title ?? props.s.unknownTeam(id);
			}
			const roundIndex = (0, vue.computed)(() => (props.stage.rounds || []).indexOf(props.round));
			const placeList = (0, vue.computed)(() => payload.isPremium ? placeStages(props.stage) : []);
			const tabs = (0, vue.computed)(() => {
				const s = props.s;
				const list = [{
					value: "team",
					label: s.srcTeam
				}];
				if (roundIndex.value > 0) list.push({
					value: "winner",
					label: s.srcWinner
				}, {
					value: "loser",
					label: s.srcLoser
				});
				if (placeList.value.length || "place" === source.value?.kind) list.push({
					value: "place",
					label: s.srcPlace
				});
				const rounds = props.stage.rounds || [];
				const isFinal = roundIndex.value === rounds.length - 1 && 1 === treeGroups(props.stage, props.round).length;
				if ("bye" !== sourceOf(props.stage, props.group, 1 - props.slotIndex)?.kind && !isThird(props.stage, props.group) && !(isFinal && "bye" !== source.value?.kind)) list.push({
					value: "bye",
					label: s.bye
				});
				return list;
			});
			function initialMode() {
				const kind = source.value?.kind;
				if ("tie" === kind) return "loser" === source.value.take ? "loser" : "winner";
				return kind || "team";
			}
			const mode = (0, vue.ref)(payload.isPremium ? initialMode() : "team");
			(0, vue.watch)(mode, () => {
				query.value = "";
				active.value = 0;
				(0, vue.nextTick)(() => {
					place();
					input.value?.focus();
				});
			});
			/**
			* A source's label ("Winner of #2"), '' for none.
			*
			* @param {object|null} item
			* @returns {string}
			*/
			function sourceLabel(item) {
				if ("tie" === item?.kind) return "loser" === item.take ? props.s.loserOf(item.id) : props.s.winnerOf(item.id);
				if ("place" === item?.kind) return props.s.placeOf(placeName(item), Number(item.place));
				return "bye" === item?.kind ? props.s.bye : "";
			}
			const wiredLabel = (0, vue.computed)(() => sourceLabel(source.value));
			const changed = (0, vue.computed)(() => changedTeam(props.stage, props.group, props.slotIndex));
			const changedText = (0, vue.computed)(() => {
				const item = source.value;
				if (!changed.value || !item) return "";
				if ("place" === item.kind) return props.s.changedPlace(sourceLabel(item), teamTitle(changed.value));
				return "loser" === item.take ? props.s.changedLoser(item.id, teamTitle(changed.value)) : props.s.changedWinner(item.id, teamTitle(changed.value));
			});
			const take = (0, vue.computed)(() => "loser" === mode.value ? "loser" : "winner");
			const feederCount = (0, vue.computed)(() => (props.stage.rounds || []).slice(0, Math.max(0, roundIndex.value)).reduce((sum, round) => sum + treeGroups(props.stage, round).length, 0));
			function tieMeta(group) {
				const info = props.stage.bracketTies?.[group.id];
				if (Number(info?.winner)) return props.s.wonBy(teamCode(Number(info.winner)));
				return info?.date ? formatDate(info.date) : props.s.noGamesYet;
			}
			const feeders = (0, vue.computed)(() => {
				const used = usedSources(props.stage);
				const needle = query.value.trim().toLowerCase();
				const blocks = [];
				const rounds = props.stage.rounds || [];
				for (let r = roundIndex.value - 1; r >= 0; r--) {
					const rows = treeGroups(props.stage, rounds[r]).filter((group) => !needle || props.s.tieN(group.id).includes(needle) || group.teams.some((id) => teamCode(id).toLowerCase().includes(needle) || teamTitle(id).toLowerCase().includes(needle))).map((group) => {
						const key = "tie|" + group.id + "|" + take.value;
						const user = used.get(key);
						const mine = user && user.group === props.group && user.slot === props.slotIndex;
						return {
							id: group.id,
							teams: group.teams.slice(0, 2),
							waiting: [0, 1].map((k) => sourceHint(props.stage, sourceOf(props.stage, group, k))).filter(Boolean).join(" v "),
							selected: !!mine,
							used: !!user && !mine,
							meta: user && !mine ? props.s.usedBy(user.group.id, user.slot ? props.s.secondTeam : props.s.firstTeam) : tieMeta(group)
						};
					});
					if (rows.length) blocks.push({
						key: rounds[r].id,
						title: rounds[r].title,
						rows
					});
				}
				return blocks;
			});
			function pickTie(id) {
				wireSlot(props.stage, props.group, props.slotIndex, {
					kind: "tie",
					id: Number(id),
					take: take.value
				});
			}
			const tieNote = (0, vue.computed)(() => {
				const item = source.value;
				const s = props.s;
				if (Number(props.group.gameCount) && "tie" === item?.kind && item.take === take.value) return "";
				if ("tie" !== item?.kind || item.take !== take.value) return "loser" === take.value ? s.pickLoserOf : s.pickWinnerOf;
				const feeder = tieById(props.stage, item.id);
				const winner = Number(props.stage.bracketTies?.[item.id]?.winner) || 0;
				if (winner && feeder?.teams.includes(winner)) {
					const team = "loser" === item.take ? feeder.teams.slice(0, 2).find((id) => id !== winner) : winner;
					if (team) return "loser" === item.take ? s.loserKnown(teamTitle(team), item.id) : s.winnerKnown(teamTitle(team), item.id);
				}
				const codes = sourceHint(props.stage, item);
				if (!codes) return s.tieNote(item.id);
				return "loser" === item.take ? s.loserNote(item.id, codes) : s.winnerNote(item.id, codes);
			});
			const placeSrc = (0, vue.reactive)({
				stage: Number("place" === source.value?.kind ? source.value.stage : placeList.value[0]?.stage.stageId) || 0,
				group: Number("place" === source.value?.kind ? source.value.group : placeList.value[0]?.groups[0]?.id) || 0,
				place: Number("place" === source.value?.kind ? source.value.place : 1) || 1
			});
			const placeGroups = (0, vue.computed)(() => placeList.value.find((item) => Number(item.stage.stageId) === placeSrc.stage)?.groups || []);
			function onPlaceStage() {
				placeSrc.group = Number(placeGroups.value[0]?.id) || 0;
			}
			const byeNote = (0, vue.computed)(() => {
				const other = slots.value[1 - props.slotIndex];
				const next = (props.stage.rounds || [])[roundIndex.value + 1];
				if (other && next) return props.s.byeNoteTeam(teamTitle(other), next.title);
				return next ? props.s.byeNoteNext(next.title) : props.s.byeNote;
			});
			const needle = (0, vue.computed)(() => query.value.trim().toLowerCase());
			function matches(id) {
				return !needle.value || String(teamById(id)?.title ?? "").toLowerCase().includes(needle.value);
			}
			const inRound = (0, vue.computed)(() => {
				const map = /* @__PURE__ */ new Map();
				(props.round.groups || []).forEach((group) => group.teams.forEach((id) => map.set(id, group)));
				map.delete(current.value);
				return map;
			});
			const firstLabel = (0, vue.computed)(() => roundIndex.value > 0 ? props.s.previousRound : props.s.otherStages);
			const firstPool = (0, vue.computed)(() => {
				if (roundIndex.value > 0) return roundTeams(props.stage.rounds[roundIndex.value - 1]);
				const ids = /* @__PURE__ */ new Set();
				state.stages.forEach((other) => {
					if (other !== props.stage) stageGroups(other).forEach((group) => group.teams.forEach((id) => ids.add(id)));
				});
				return [...ids];
			});
			const first = (0, vue.computed)(() => firstPool.value.filter((id) => teams[id] && id !== current.value && !inRound.value.has(id) && matches(id)).sort(byTeamTitle).slice(0, 50));
			const others = (0, vue.computed)(() => {
				if (!needle.value) return [];
				const listed = new Set(firstPool.value);
				return teamIds.filter((id) => !listed.has(id) && id !== current.value && !inRound.value.has(id) && matches(id)).slice(0, 20);
			});
			const taken = (0, vue.computed)(() => {
				return (needle.value ? teamIds : firstPool.value).filter((id) => inRound.value.has(id) && matches(id)).sort(byTeamTitle).slice(0, 10).map((id) => ({
					id,
					where: props.s.tieN(inRound.value.get(id).id)
				}));
			});
			const options = (0, vue.computed)(() => "team" === mode.value ? [...first.value, ...others.value] : []);
			(0, vue.watch)(needle, () => {
				active.value = 0;
			});
			function move(step) {
				const count = options.value.length;
				if (count) {
					active.value = (active.value + step + count) % count;
					(0, vue.nextTick)(() => document.getElementById(uid + "-o-" + active.value)?.scrollIntoView({ block: "nearest" }));
				}
			}
			function pick(id) {
				if (!id || blocked.value || inRound.value.has(id)) return;
				setSlot(props.stage, props.group, props.slotIndex, id);
				emit("close");
			}
			function onRemove() {
				clearSlot(props.stage, props.group, props.slotIndex);
				if (source.value) setSource(props.stage, props.group, props.slotIndex, null);
				emit("close");
			}
			function done() {
				if ("place" === mode.value && placeSrc.stage && placeSrc.group && placeSrc.place >= 1 && placeSrc.place <= 999) {
					const next = {
						kind: "place",
						stage: placeSrc.stage,
						group: placeSrc.group,
						place: Math.floor(placeSrc.place)
					};
					if (sourceKey(next) !== sourceKey(source.value)) wireSlot(props.stage, props.group, props.slotIndex, next);
				} else if ("bye" === mode.value && "bye" !== source.value?.kind) wireSlot(props.stage, props.group, props.slotIndex, { kind: "bye" });
				emit("close");
			}
			function place() {
				if (!el.value || !props.anchor?.isConnected) return;
				const rect = props.anchor.getBoundingClientRect();
				const width = el.value.offsetWidth;
				const height = el.value.offsetHeight;
				const vw = document.documentElement.clientWidth;
				const vh = window.innerHeight;
				let left = rect.right + 8;
				if (left + width > vw - 8) left = rect.left - width - 8;
				pos.left = Math.round(Math.max(8, Math.min(left, vw - width - 8)));
				pos.top = Math.round(Math.max(8, Math.min(rect.top - 12, vh - height - 8)));
			}
			function onOutside(event) {
				if (el.value && !el.value.contains(event.target) && !props.anchor.contains(event.target)) emit("close");
			}
			(0, vue.onMounted)(() => {
				el.value?.showPopover?.();
				place();
				(0, vue.nextTick)(() => (input.value || el.value?.querySelector("input:not([type=radio])") || el.value?.querySelector("input"))?.focus());
				document.addEventListener("pointerdown", onOutside, true);
				window.addEventListener("scroll", place, true);
				window.addEventListener("resize", place);
			});
			(0, vue.onBeforeUnmount)(() => {
				document.removeEventListener("pointerdown", onOutside, true);
				window.removeEventListener("scroll", place, true);
				window.removeEventListener("resize", place);
				if (props.anchor?.isConnected) props.anchor.focus();
			});
			(0, vue.watch)([
				options,
				blocked,
				feeders
			], () => (0, vue.nextTick)(place));
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					ref_key: "el",
					ref: el,
					popover: "manual",
					class: (0, vue.normalizeClass)(["sl-tr-slotpop", { "is-wide": (0, vue.unref)(payload).isPremium }]),
					role: "dialog",
					"aria-label": __props.round.title + ", " + which.value,
					style: (0, vue.normalizeStyle)({
						left: pos.left + "px",
						top: pos.top + "px"
					}),
					onKeydown: _cache[13] || (_cache[13] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => emit("close"), ["prevent", "stop"]), ["esc"]))
				}, [
					(0, vue.createElementVNode)("div", _hoisted_2$8, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(__props.round.title), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(which.value), 1)]),
					(0, vue.unref)(payload).isPremium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [changed.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_3$8, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(changedText.value), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)(__props.s.changedText(Number(__props.group.gameCount))), 1)])) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("div", {
						class: "sl-tgc sl-tr-srcs",
						role: "radiogroup",
						"aria-label": __props.s.fillFrom
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(tabs.value, (tab) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: tab.value,
							class: "sl-tgc__plain",
							"data-label": tab.label
						}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => mode.value = $event),
							type: "radio",
							name: uid + "-src",
							value: tab.value
						}, null, 8, _hoisted_6$7), [[vue.vModelRadio, mode.value]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(tab.label), 1)], 8, _hoisted_5$7);
					}), 128))], 8, _hoisted_4$8)], 64)) : (0, vue.createCommentVNode)("", true),
					"team" === mode.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [
						wiredLabel.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_7$7, (0, vue.toDisplayString)(__props.s.teamEndsWiring(wiredLabel.value)), 1)) : (0, vue.createCommentVNode)("", true),
						blocked.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_8$7, (0, vue.toDisplayString)(__props.s.pickFirstFirst), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.createElementVNode)("div", _hoisted_9$7, [
							_cache[14] || (_cache[14] = (0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-search",
								"aria-hidden": "true"
							}, null, -1)),
							(0, vue.createElementVNode)("label", {
								class: "screen-reader-text",
								for: uid + "-q"
							}, (0, vue.toDisplayString)(__props.s.searchTeams), 9, _hoisted_10$7),
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: uid + "-q",
								ref_key: "input",
								ref: input,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => query.value = $event),
								type: "search",
								role: "combobox",
								"aria-autocomplete": "list",
								"aria-expanded": "true",
								"aria-controls": uid + "-l",
								"aria-activedescendant": options.value.length ? uid + "-o-" + active.value : void 0,
								placeholder: __props.s.searchNTeams((0, vue.unref)(teamIds).length),
								autocomplete: "off",
								onKeydown: [
									_cache[2] || (_cache[2] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => move(1), ["prevent"]), ["down"])),
									_cache[3] || (_cache[3] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => move(-1), ["prevent"]), ["up"])),
									_cache[4] || (_cache[4] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => pick(options.value[active.value]), ["prevent"]), ["enter"]))
								]
							}, null, 40, _hoisted_11$6), [[vue.vModelText, query.value]])
						]), (0, vue.createElementVNode)("div", {
							id: uid + "-l",
							class: "sl-tr-pop-l",
							role: "listbox",
							"aria-label": __props.s.teamsPool
						}, [
							first.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("div", _hoisted_13$6, (0, vue.toDisplayString)(firstLabel.value), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(first.value, (id, index) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									id: uid + "-o-" + index,
									key: "f" + id,
									type: "button",
									role: "option",
									tabindex: "-1",
									"aria-selected": index === active.value ? "true" : "false",
									class: (0, vue.normalizeClass)(["sl-tr-pop-o", { "is-active": index === active.value }]),
									onMousedown: _cache[5] || (_cache[5] = (0, vue.withModifiers)(() => {}, ["prevent"])),
									onClick: ($event) => pick(id)
								}, [
									(0, vue.createVNode)(_sfc_main$11, { id }, null, 8, ["id"]),
									(0, vue.createElementVNode)("span", _hoisted_15$6, (0, vue.toDisplayString)(teamTitle(id)), 1),
									index === active.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_16$6, "Enter")) : (0, vue.createCommentVNode)("", true)
								], 42, _hoisted_14$6);
							}), 128))], 64)) : (0, vue.createCommentVNode)("", true),
							others.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("div", _hoisted_17$6, (0, vue.toDisplayString)(__props.s.allTeams), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(others.value, (id, index) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									id: uid + "-o-" + (first.value.length + index),
									key: "a" + id,
									type: "button",
									role: "option",
									tabindex: "-1",
									"aria-selected": first.value.length + index === active.value ? "true" : "false",
									class: (0, vue.normalizeClass)(["sl-tr-pop-o", { "is-active": first.value.length + index === active.value }]),
									onMousedown: _cache[6] || (_cache[6] = (0, vue.withModifiers)(() => {}, ["prevent"])),
									onClick: ($event) => pick(id)
								}, [
									(0, vue.createVNode)(_sfc_main$11, { id }, null, 8, ["id"]),
									(0, vue.createElementVNode)("span", _hoisted_19$6, (0, vue.toDisplayString)(teamTitle(id)), 1),
									first.value.length + index === active.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_20$5, "Enter")) : (0, vue.createCommentVNode)("", true)
								], 42, _hoisted_18$6);
							}), 128))], 64)) : (0, vue.createCommentVNode)("", true),
							!options.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_21$4, (0, vue.toDisplayString)(needle.value ? __props.s.noTeamFound : __props.s.typeToSearch((0, vue.unref)(teamIds).length)), 1)) : (0, vue.createCommentVNode)("", true),
							taken.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, [(0, vue.createElementVNode)("div", _hoisted_22$4, (0, vue.toDisplayString)(__props.s.inThisRound), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(taken.value, (item) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: "t" + item.id,
									role: "option",
									"aria-disabled": "true",
									"aria-selected": "false",
									class: "sl-tr-pop-o is-dis"
								}, [
									(0, vue.createVNode)(_sfc_main$11, { id: item.id }, null, 8, ["id"]),
									(0, vue.createElementVNode)("span", _hoisted_23$4, (0, vue.toDisplayString)(teamTitle(item.id)), 1),
									(0, vue.createElementVNode)("span", _hoisted_24$3, (0, vue.toDisplayString)(item.where), 1)
								]);
							}), 128))], 64)) : (0, vue.createCommentVNode)("", true)
						], 8, _hoisted_12$6)], 64)),
						(0, vue.unref)(payload).isPremium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_25$3, [
							(0, vue.createElementVNode)("label", {
								class: "sl-te-lab",
								for: uid + "-ph"
							}, (0, vue.toDisplayString)(__props.s.placeholderLabel), 9, _hoisted_26$3),
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: uid + "-ph",
								"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => placeholder.value = $event),
								type: "text",
								onKeydown: _cache[8] || (_cache[8] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => emit("close"), ["prevent"]), ["enter"]))
							}, null, 40, _hoisted_27$3), [[vue.vModelText, placeholder.value]]),
							(0, vue.createElementVNode)("span", _hoisted_28$3, (0, vue.toDisplayString)(__props.s.placeholderHint), 1)
						])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_29$3, [_cache[15] || (_cache[15] = (0, vue.createElementVNode)("span", { class: "sl-te-badge is-info" }, "PRO", -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.placeholderPro), 1)]))
					], 64)) : "winner" === mode.value || "loser" === mode.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [
						feederCount.value >= 16 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_30$3, [
							_cache[16] || (_cache[16] = (0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-search",
								"aria-hidden": "true"
							}, null, -1)),
							(0, vue.createElementVNode)("label", {
								class: "screen-reader-text",
								for: uid + "-mq"
							}, (0, vue.toDisplayString)(__props.s.searchMatchups), 9, _hoisted_31$3),
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: uid + "-mq",
								ref_key: "input",
								ref: input,
								"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => query.value = $event),
								type: "search",
								placeholder: __props.s.searchMatchups,
								autocomplete: "off"
							}, null, 8, _hoisted_32$3), [[vue.vModelText, query.value]])
						])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", {
							class: "sl-tr-pop-l",
							role: "group",
							"aria-label": __props.s.matchups
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(feeders.value, (block) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: block.key }, [(0, vue.createElementVNode)("div", _hoisted_34$3, (0, vue.toDisplayString)(block.title), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(block.rows, (row) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									key: row.id,
									type: "button",
									class: (0, vue.normalizeClass)([
										"sl-tr-pop-o",
										"sl-tr-pop-tie",
										{
											"is-sel": row.selected,
											"is-dis": row.used
										}
									]),
									"aria-pressed": row.selected ? "true" : "false",
									disabled: row.used,
									onClick: ($event) => pickTie(row.id)
								}, [
									(0, vue.createElementVNode)("code", _hoisted_36$2, (0, vue.toDisplayString)(__props.s.tieN(row.id)), 1),
									((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(row.teams, (team, t) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: t }, [
											t ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_37$2, "v")) : (0, vue.createCommentVNode)("", true),
											(0, vue.createVNode)(_sfc_main$11, { id: team }, null, 8, ["id"]),
											(0, vue.createElementVNode)("span", {
												class: "sl-tr-tn",
												title: teamTitle(team)
											}, (0, vue.toDisplayString)((0, vue.unref)(teamCode)(team)), 9, _hoisted_38$2)
										], 64);
									}), 128)),
									!row.teams.length && row.waiting ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: 0,
										class: "sl-tr-tn sl-tr-pop-wait",
										title: row.waiting
									}, (0, vue.toDisplayString)(row.waiting), 9, _hoisted_39$2)) : (0, vue.createCommentVNode)("", true),
									(0, vue.createElementVNode)("span", _hoisted_40$2, (0, vue.toDisplayString)(row.meta), 1)
								], 10, _hoisted_35$3);
							}), 128))], 64);
						}), 128)), !feeders.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_41$1, (0, vue.toDisplayString)(__props.s.noFeeders), 1)) : (0, vue.createCommentVNode)("", true)], 8, _hoisted_33$3),
						tieNote.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_42, (0, vue.toDisplayString)(tieNote.value), 1)) : (0, vue.createCommentVNode)("", true)
					], 64)) : "place" === mode.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, [(0, vue.createElementVNode)("div", _hoisted_43, [
						(0, vue.createElementVNode)("div", _hoisted_44, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: uid + "-ps"
						}, (0, vue.toDisplayString)(__props.s.stage), 9, _hoisted_45), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: uid + "-ps",
							"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => placeSrc.stage = $event),
							onChange: onPlaceStage
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(placeList.value, (item) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: item.stage.stageId,
								value: Number(item.stage.stageId)
							}, (0, vue.toDisplayString)(item.stage.stageTitle), 9, _hoisted_47);
						}), 128))], 40, _hoisted_46), [[vue.vModelSelect, placeSrc.stage]])]),
						placeGroups.value.length > 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_48, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: uid + "-pg"
						}, (0, vue.toDisplayString)(__props.s.group), 9, _hoisted_49), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: uid + "-pg",
							"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => placeSrc.group = $event)
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(placeGroups.value, (item) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: item.id,
								value: Number(item.id)
							}, (0, vue.toDisplayString)(item.title), 9, _hoisted_51);
						}), 128))], 8, _hoisted_50), [[vue.vModelSelect, placeSrc.group]])])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_52, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: uid + "-pn"
						}, (0, vue.toDisplayString)(__props.s.srcPlace), 9, _hoisted_53), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: uid + "-pn",
							"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => placeSrc.place = $event),
							type: "number",
							min: "1",
							max: "999",
							step: "1",
							onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(done, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_54), [[
							vue.vModelText,
							placeSrc.place,
							void 0,
							{ number: true }
						]])])
					]), (0, vue.createElementVNode)("p", _hoisted_55, (0, vue.toDisplayString)(__props.s.placeNote), 1)], 64)) : "bye" === mode.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_56, (0, vue.toDisplayString)(byeNote.value), 1)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_57, [((0, vue.unref)(payload).isPremium ? current.value || source.value : current.value) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						type: "button",
						class: "button-link button-link-delete",
						onClick: onRemove
					}, (0, vue.toDisplayString)((0, vue.unref)(payload).isPremium ? __props.s.clearSlot : __props.s.removeTeam), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-small button-primary",
						onClick: done
					}, (0, vue.toDisplayString)(__props.s.done), 1)])
				], 46, _hoisted_1$8);
			};
		}
	};
	// src/vue/admin-tournament/components/TrDialog.vue
	var _hoisted_1$7 = { class: "sl-tr-dlg-h" };
	var _hoisted_2$7 = ["aria-label"];
	var _hoisted_3$7 = { class: "sl-tr-dlg-b" };
	var _hoisted_4$7 = { class: "sl-tr-dlg-f" };
	var _sfc_main$8 = {
		__name: "TrDialog",
		props: {
			open: {
				type: Boolean,
				default: false
			},
			title: {
				type: String,
				default: ""
			},
			closeLabel: {
				type: String,
				default: ""
			}
		},
		emits: ["close"],
		setup(__props, { emit: __emit }) {
			/**
			* A dialog on the native <dialog> (board 8b's head / body / foot). Esc and ✕ close it.
			*/
			const props = __props;
			const emit = __emit;
			const dialog = (0, vue.ref)(null);
			const titleId = "sl-tr-dlg-" + (0, vue.useId)();
			(0, vue.watch)(() => props.open, (isOpen) => {
				if (isOpen && !dialog.value.open) dialog.value.showModal();
				else if (!isOpen && dialog.value.open) dialog.value.close();
			});
			function close() {
				dialog.value?.close();
				emit("close");
			}
			function onNativeClose() {
				if (!dialog.value?.open) emit("close");
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("dialog", {
					ref_key: "dialog",
					ref: dialog,
					class: "sl-tr-dlg",
					"aria-labelledby": titleId,
					onClose: onNativeClose
				}, [
					(0, vue.createElementVNode)("div", _hoisted_1$7, [(0, vue.createElementVNode)("h2", { id: titleId }, (0, vue.toDisplayString)(__props.title), 1), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-te-ib",
						"aria-label": __props.closeLabel,
						onClick: close
					}, [..._cache[0] || (_cache[0] = [(0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-no-alt",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_2$7)]),
					(0, vue.createElementVNode)("div", _hoisted_3$7, [(0, vue.renderSlot)(_ctx.$slots, "default")]),
					(0, vue.createElementVNode)("div", _hoisted_4$7, [(0, vue.renderSlot)(_ctx.$slots, "foot", { close })])
				], 544);
			};
		}
	};
	// src/vue/admin-tournament/components/StageBracket.vue
	var _hoisted_1$6 = { class: "sl-tr-sub" };
	var _hoisted_2$6 = { class: "sl-te-cc" };
	var _hoisted_3$6 = { class: "sl-tr-sub-a" };
	var _hoisted_4$6 = ["aria-checked"];
	var _hoisted_5$6 = {
		key: 0,
		class: "sl-tr-brk-wrap"
	};
	var _hoisted_6$6 = { class: "sl-tr-col" };
	var _hoisted_7$6 = { class: "sl-tr-rh" };
	var _hoisted_8$6 = { class: "sl-tr-rh-t" };
	var _hoisted_9$6 = ["for"];
	var _hoisted_10$6 = [
		"id",
		"onUpdate:modelValue",
		"onKeydown"
	];
	var _hoisted_11$5 = ["title"];
	var _hoisted_12$5 = { class: "sl-tr-rh-a" };
	var _hoisted_13$5 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_14$5 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_15$5 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_16$5 = { class: "sl-tr-rh-m" };
	var _hoisted_17$5 = { class: "sl-tr-id" };
	var _hoisted_18$5 = ["onClick"];
	var _hoisted_19$5 = {
		key: 0,
		class: "sl-tr-third"
	};
	var _hoisted_20$4 = { class: "sl-tr-third-h" };
	var _hoisted_21$3 = { key: 0 };
	var _hoisted_22$3 = {
		key: 0,
		class: "sl-tr-gap",
		"aria-hidden": "true"
	};
	var _hoisted_23$3 = ["height", "viewBox"];
	var _hoisted_24$2 = ["d"];
	var _hoisted_25$2 = {
		key: 1,
		class: "sl-tr-nogroups"
	};
	var _hoisted_26$2 = { class: "sl-te-empty-l" };
	var _hoisted_27$2 = { class: "sl-tr-cf" };
	var _hoisted_28$2 = { key: 0 };
	var _hoisted_29$2 = { key: 1 };
	var _hoisted_30$2 = ["href"];
	var _hoisted_31$2 = ["onClick"];
	var _hoisted_32$2 = ["onClick"];
	var _hoisted_33$2 = { key: 0 };
	var _hoisted_34$2 = { key: 0 };
	var _hoisted_35$2 = {
		key: 1,
		class: "sl-tr-build-l"
	};
	var _hoisted_36$1 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_37$1 = { key: 2 };
	var _hoisted_38$1 = {
		key: 3,
		class: "sl-tr-build-c"
	};
	var _hoisted_39$1 = ["onClick"];
	var _hoisted_40$1 = ["disabled"];
	var GAP = 56;
	var PITCH = 96;
	var THIRD_MIN = 364;
	var _sfc_main$7 = {
		__name: "StageBracket",
		props: {
			stage: {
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
			* A knockout stage's bracket (board 8): one column per round, connectors between them, slots
			* that open SlotPopover, round + matchup add / rename / delete, matchups dragged within a round.
			* Premium (0.15.0 7.9d-4, Advanced Bracket): wired slots, a 3rd-place matchup under the final, Auto-build Rounds.
			*
			* Every column body has the same height and spreads its matchups with `space-around`, so a round
			* with half the matchups centres each one between its pair - the connectors follow that maths.
			*/
			const props = __props;
			const uid = "sl-tr-brk-" + (0, vue.useId)();
			const renaming = (0, vue.ref)(null);
			const renameInput = (0, vue.ref)(null);
			const pop = (0, vue.ref)(null);
			const dlg = (0, vue.ref)(null);
			const build = (0, vue.ref)(null);
			const rounds = (0, vue.computed)(() => props.stage.rounds || []);
			const matchupCount = (0, vue.computed)(() => stageGroups(props.stage).length);
			const third = (0, vue.computed)(() => thirdGroup(props.stage));
			const height = (0, vue.computed)(() => Math.max(Math.max(1, ...rounds.value.map((round) => treeGroups(props.stage, round).length)) * PITCH, third.value ? THIRD_MIN : 0));
			const thirdIn = (round) => third.value && (round.groups || []).includes(third.value) ? third.value : null;
			const thirdSub = (0, vue.computed)(() => {
				const group = third.value;
				if (!group) return "";
				const sources = [0, 1].map((k) => sourceOf(props.stage, group, k));
				if (!sources.every((source) => "tie" === source?.kind && "loser" === source.take)) return "";
				const titles = new Set(sources.map((source) => rounds.value.find((round) => (round.groups || []).some((item) => Number(item.id) === Number(source.id)))?.title));
				return 1 === titles.size && [...titles][0] ? props.s.thirdLosersOf([...titles][0]) : "";
			});
			const centre = (i, n) => (i + .5) * height.value / n;
			/**
			* Lines from round `r` to round `r + 1`: half the matchups = pairs meet (i → i / 2), the same
			* count = straight across, anything else = no lines (the pairing isn't known). The 3rd-place
			* matchup is no part of the tree.
			*
			* @param {number} r
			* @returns {string} SVG path data.
			*/
			function lines(r) {
				const n = treeGroups(props.stage, rounds.value[r]).length;
				const m = treeGroups(props.stage, rounds.value[r + 1]).length;
				let to = null;
				if (n > 1 && m === Math.ceil(n / 2)) to = (i) => Math.floor(i / 2);
				else if (n && m === n) to = (i) => i;
				if (!to) return "";
				let d = "";
				for (let i = 0; i < n; i++) {
					const y1 = Math.round(centre(i, n)) + .5;
					const y2 = Math.round(centre(to(i), m)) + .5;
					d += "M0 " + y1 + "H28V" + y2 + "H56";
				}
				return d;
			}
			function openSlot(group) {
				return pop.value && pop.value.group === group ? pop.value.slot : -1;
			}
			function toggleSlot(event, round, group, k) {
				pop.value = openSlot(group) === k ? null : {
					round,
					group,
					slot: k,
					anchor: event.currentTarget
				};
			}
			/**
			* A knockout round's name from its matchups: 1 = Final, 2 = Semifinals, 4 = Quarterfinals,
			* 8+ (a power of 2) = Round of 2n. Other counts: '' (addRound() then names it "Round #<id>").
			*
			* @param {number} count Matchups.
			* @returns {string}
			*/
			function roundName(count) {
				const s = props.s;
				if (1 === count) return s.finalRound;
				if (2 === count) return s.semifinals;
				if (4 === count) return s.quarterfinals;
				return count >= 8 && 0 === (count & count - 1) ? s.roundOfN(count * 2) : "";
			}
			/**
			* Add a round of `count` matchups at the end.
			*
			* @param {string} title
			* @param {number} count
			* @returns {object} The round.
			*/
			function addRoundOf(title, count) {
				const round = addRound(props.stage, title);
				for (let i = 0; i < count; i++) addGroup(props.stage, round);
				return round;
			}
			function onAddRound() {
				const last = rounds.value[rounds.value.length - 1];
				const count = last ? Math.max(1, Math.ceil(treeGroups(props.stage, last).length / 2)) : 1;
				startRename(addRoundOf(last ? roundName(count) : "", count));
			}
			function onAddMatchup(round) {
				addGroup(props.stage, round);
				keepThirdLast(props.stage);
			}
			function startRename(round) {
				pop.value = null;
				renaming.value = round;
				(0, vue.nextTick)(() => {
					const input = Array.isArray(renameInput.value) ? renameInput.value[0] : renameInput.value;
					input?.focus();
					input?.select();
				});
			}
			function endRename() {
				const round = renaming.value;
				if (round) {
					round.title = String(round.title ?? "").trim() || "Round #" + round.id;
					renaming.value = null;
				}
			}
			function gamesUrl(item) {
				const url = payload.adminUrls.gamesList + "&_sl_stage_id=" + props.stage.stageId;
				return item.group ? url + "&_sl_group_id=" + item.group.id : url;
			}
			const hasContent = (group) => group.teams.length || group.standingId || placeholderOf(props.stage, group, 0) || placeholderOf(props.stage, group, 1);
			function askDeleteRound(round) {
				const games = Number(round.gameCount) || (round.groups || []).reduce((sum, group) => sum + (Number(group.gameCount) || 0), 0);
				if (!games && !(round.groups || []).some(hasContent)) {
					pop.value = null;
					removeRound(props.stage, round);
					return;
				}
				dlg.value = {
					round,
					group: null,
					games
				};
			}
			function askDeleteMatchup(round, group) {
				const games = Number(group.gameCount) || 0;
				if (!games && !hasContent(group)) {
					pop.value = null;
					removeGroup(props.stage, group);
					return;
				}
				dlg.value = {
					round,
					group,
					games
				};
			}
			const dlgTitle = (0, vue.computed)(() => {
				const item = dlg.value;
				if (!item) return "";
				if (item.group) return item.games ? props.s.matchupHasGames(item.group.id, item.games) : props.s.deleteMatchupQ(item.group.id);
				return item.games ? props.s.roundHasGames(item.round.title, item.games) : props.s.deleteRoundQ(item.round.title);
			});
			const dlgStandings = (0, vue.computed)(() => {
				const item = dlg.value;
				if (!item) return 0;
				return (item.group ? [item.group] : item.round.groups || []).filter((group) => group.standingId).length;
			});
			function confirmDelete() {
				const item = dlg.value;
				dlg.value = null;
				pop.value = null;
				if (!item || item.games) return;
				if (item.group) removeGroup(props.stage, item.group);
				else removeRound(props.stage, item.round);
			}
			/**
			* Add the 3rd-place matchup to the last round, its slots following the losers of the round before.
			*/
			function addThird() {
				const last = rounds.value[rounds.value.length - 1];
				const prev = treeGroups(props.stage, rounds.value[rounds.value.length - 2]);
				if (!last || thirdGroup(props.stage)) return;
				const group = addGroup(props.stage, last);
				const used = usedSources(props.stage);
				bracketRow(props.stage, group).third = true;
				[0, 1].forEach((k) => {
					if (prev[k] && !used.has("tie|" + prev[k].id + "|loser")) wireSlot(props.stage, group, k, {
						kind: "tie",
						id: Number(prev[k].id),
						take: "loser"
					});
				});
				keepThirdLast(props.stage);
			}
			function toggleThird() {
				const group = third.value;
				if (group) askDeleteMatchup(rounds.value.find((round) => (round.groups || []).includes(group)), group);
				else addThird();
			}
			function openAutoBuild() {
				pop.value = null;
				build.value = {
					plan: planAutoBuild(props.stage),
					third: false
				};
			}
			const buildRows = (0, vue.computed)(() => {
				const plan = build.value?.plan;
				if (!plan) return [];
				const rows = plan.perRound.map((item) => ({
					key: "r" + item.round.id,
					title: item.round.title,
					count: item.count,
					isNew: false
				}));
				let prev = treeGroups(props.stage, rounds.value[0]).length;
				let nextId = Math.max(Number(props.stage.nextIdRound) || 1, ...rounds.value.map((round) => Number(round.id) + 1));
				plan.newRounds.forEach((count, index) => {
					rows.push({
						key: "n" + index,
						title: roundName(count) || "Round #" + nextId,
						count: prev,
						isNew: true
					});
					prev = count;
					++nextId;
				});
				return rows;
			});
			const buildThirdRound = (0, vue.computed)(() => {
				const plan = build.value?.plan;
				if (!plan || third.value) return "";
				if (plan.newRounds.length) {
					const counts = [treeGroups(props.stage, rounds.value[0]).length, ...plan.newRounds];
					const n = counts.length;
					if (1 !== counts[n - 1] || 2 !== counts[n - 2]) return "";
					return n - 2 ? roundName(2) : rounds.value[0].title;
				}
				const n = rounds.value.length;
				return n >= 2 && 1 === treeGroups(props.stage, rounds.value[n - 1]).length && 2 === treeGroups(props.stage, rounds.value[n - 2]).length ? rounds.value[n - 2].title : "";
			});
			function applyAutoBuild() {
				const item = build.value;
				build.value = null;
				if (!item) return;
				item.plan.newRounds.forEach((count) => addRoundOf(roundName(count), count));
				applyWires(props.stage, item.plan.newRounds.length ? planAutoBuild(props.stage) : item.plan);
				if (item.third) addThird();
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [
					(0, vue.createElementVNode)("div", _hoisted_1$6, [
						(0, vue.createElementVNode)("h3", null, (0, vue.toDisplayString)(__props.s.bracket), 1),
						(0, vue.createElementVNode)("span", _hoisted_2$6, (0, vue.toDisplayString)(__props.s.roundsN(rounds.value.length)) + " · " + (0, vue.toDisplayString)(__props.s.matchupsN(matchupCount.value)), 1),
						(0, vue.createElementVNode)("div", _hoisted_3$6, [(0, vue.unref)(payload).isPremium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [rounds.value.length >= 2 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							type: "button",
							class: "sl-te-toggle sl-tr-third-sw",
							role: "switch",
							"aria-checked": third.value ? "true" : "false",
							onClick: toggleThird
						}, [_cache[5] || (_cache[5] = (0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.thirdPlaceGame), 1)], 8, _hoisted_4$6)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button sl-tr-btn-i",
							onClick: openAutoBuild
						}, [_cache[6] || (_cache[6] = (0, vue.createElementVNode)("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							"aria-hidden": "true",
							focusable: "false"
						}, [(0, vue.createElementVNode)("path", { d: "M3 5h5v4H3zM3 15h5v4H3zM8 7h3v10H8M11 12h4M15 10h5v4h-5z" })], -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.autoBuild), 1)])], 64)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button sl-tr-btn-i",
							onClick: onAddRound
						}, [_cache[7] || (_cache[7] = (0, vue.createElementVNode)("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"aria-hidden": "true",
							focusable: "false"
						}, [(0, vue.createElementVNode)("path", { d: "M12 5v14M5 12h14" })], -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addRound), 1)])])
					]),
					rounds.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_5$6, [(0, vue.createElementVNode)("div", {
						class: "sl-tr-brk",
						style: (0, vue.normalizeStyle)({ "--sl-tr-brk-h": height.value + "px" })
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rounds.value, (round, r) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: round.id }, [(0, vue.createElementVNode)("div", _hoisted_6$6, [(0, vue.createElementVNode)("div", _hoisted_7$6, [(0, vue.createElementVNode)("div", _hoisted_8$6, [renaming.value === round ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("label", {
							class: "screen-reader-text",
							for: uid + "-ren-" + round.id
						}, (0, vue.toDisplayString)(__props.s.roundName), 9, _hoisted_9$6), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: uid + "-ren-" + round.id,
							ref_for: true,
							ref_key: "renameInput",
							ref: renameInput,
							"onUpdate:modelValue": ($event) => round.title = $event,
							type: "text",
							class: "sl-tr-ren",
							onKeydown: [(0, vue.withKeys)((0, vue.withModifiers)(endRename, ["prevent"]), ["enter"]), (0, vue.withKeys)((0, vue.withModifiers)(endRename, ["prevent"]), ["esc"])],
							onBlur: endRename
						}, null, 40, _hoisted_10$6), [[vue.vModelText, round.title]])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("b", { title: round.title }, (0, vue.toDisplayString)(round.title), 9, _hoisted_11$5), (0, vue.createElementVNode)("span", _hoisted_12$5, [
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-ib",
								"aria-label": __props.s.renameRound(round.title),
								title: __props.s.rename,
								onClick: ($event) => startRename(round)
							}, [..._cache[8] || (_cache[8] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-edit",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_13$5),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-ib",
								"aria-label": __props.s.addMatchupTo(round.title),
								title: __props.s.addMatchup,
								onClick: ($event) => onAddMatchup(round)
							}, [..._cache[9] || (_cache[9] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-plus-alt2",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_14$5),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-ib is-del",
								"aria-label": __props.s.deleteRoundL(round.title),
								title: __props.s.deleteRound,
								onClick: ($event) => askDeleteRound(round)
							}, [..._cache[10] || (_cache[10] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-trash",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_15$5)
						])], 64))]), (0, vue.createElementVNode)("span", _hoisted_16$5, [(0, vue.createElementVNode)("code", _hoisted_17$5, (0, vue.toDisplayString)(__props.s.idN(round.id)), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.matchupsN((0, vue.unref)(treeGroups)(__props.stage, round).length)) + " · " + (0, vue.toDisplayString)(round.gameCount ? __props.s.gamesN(round.gameCount) : __props.s.noGamesYet), 1)])]), (0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-tr-col-b", { "has-third": thirdIn(round) }]) }, [(0, vue.createVNode)((0, vue.unref)(lo), {
							modelValue: round.groups,
							"onUpdate:modelValue": ($event) => round.groups = $event,
							class: "sl-tr-col-l",
							group: {
								name: uid + "-r" + round.id,
								pull: false,
								put: false
							},
							handle: ".sl-tr-mu-grip",
							draggable: ".sl-tr-mu",
							animation: 150,
							"force-fallback": true,
							"ghost-class": "is-ghost",
							"chosen-class": "is-chosen",
							onChoose: (0, vue.unref)(teamGrabbed),
							onUnchoose: (0, vue.unref)(teamReleased),
							onEnd: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(keepThirdLast)(__props.stage))
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(round.groups, (group) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: group.id }, [!(0, vue.unref)(isThird)(__props.stage, group) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$10, {
									key: 0,
									stage: __props.stage,
									round,
									group,
									s: __props.s,
									"open-slot": openSlot(group),
									onToggle: (event, k) => toggleSlot(event, round, group, k),
									onDelete: ($event) => askDeleteMatchup(round, group)
								}, null, 8, [
									"stage",
									"round",
									"group",
									"s",
									"open-slot",
									"onToggle",
									"onDelete"
								])) : (0, vue.createCommentVNode)("", true)], 64);
							}), 128)), !(0, vue.unref)(treeGroups)(__props.stage, round).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 0,
								type: "button",
								class: "sl-tr-mu-add",
								onClick: ($event) => onAddMatchup(round)
							}, [_cache[11] || (_cache[11] = (0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-plus-alt2",
								"aria-hidden": "true"
							}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addMatchup), 1)], 8, _hoisted_18$5)) : (0, vue.createCommentVNode)("", true)]),
							_: 2
						}, 1032, [
							"modelValue",
							"onUpdate:modelValue",
							"group",
							"onChoose",
							"onUnchoose"
						]), thirdIn(round) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_19$5, [(0, vue.createElementVNode)("div", _hoisted_20$4, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(__props.s.thirdPlace), 1), thirdSub.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_21$3, (0, vue.toDisplayString)(thirdSub.value), 1)) : (0, vue.createCommentVNode)("", true)]), (0, vue.createVNode)(_sfc_main$10, {
							stage: __props.stage,
							round,
							group: thirdIn(round),
							s: __props.s,
							"open-slot": openSlot(thirdIn(round)),
							third: "",
							onToggle: (event, k) => toggleSlot(event, round, thirdIn(round), k),
							onDelete: ($event) => askDeleteMatchup(round, thirdIn(round))
						}, null, 8, [
							"stage",
							"round",
							"group",
							"s",
							"open-slot",
							"onToggle",
							"onDelete"
						])])) : (0, vue.createCommentVNode)("", true)], 2)]), r < rounds.value.length - 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_22$3, [((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
							class: "sl-tr-lines",
							width: GAP,
							height: height.value,
							viewBox: "0 0 56 " + height.value,
							focusable: "false"
						}, [(0, vue.createElementVNode)("path", { d: lines(r) }, null, 8, _hoisted_24$2)], 8, _hoisted_23$3))])) : (0, vue.createCommentVNode)("", true)], 64);
					}), 128))], 4)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_25$2, [(0, vue.createElementVNode)("p", _hoisted_26$2, (0, vue.toDisplayString)(__props.s.noRounds), 1)])),
					(0, vue.createElementVNode)("div", _hoisted_27$2, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(payload).isPremium ? __props.s.bracketFootPro : __props.s.bracketFoot), 1)]),
					pop.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$9, {
						key: pop.value.group.id + "-" + pop.value.slot,
						stage: __props.stage,
						round: pop.value.round,
						group: pop.value.group,
						"slot-index": pop.value.slot,
						anchor: pop.value.anchor,
						s: __props.s,
						onClose: _cache[1] || (_cache[1] = ($event) => pop.value = null)
					}, null, 8, [
						"stage",
						"round",
						"group",
						"slot-index",
						"anchor",
						"s"
					])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createVNode)(_sfc_main$8, {
						open: !!dlg.value,
						title: dlgTitle.value,
						"close-label": __props.s.close,
						onClose: _cache[2] || (_cache[2] = ($event) => dlg.value = null)
					}, {
						foot: (0, vue.withCtx)(({ close }) => [dlg.value && dlg.value.games ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("a", {
							href: gamesUrl(dlg.value),
							class: "button"
						}, (0, vue.toDisplayString)(__props.s.showGames(dlg.value.games)), 9, _hoisted_30$2), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							onClick: close
						}, (0, vue.toDisplayString)(__props.s.ok), 9, _hoisted_31$2)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: close
						}, (0, vue.toDisplayString)(__props.s.cancel), 9, _hoisted_32$2), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary sl-tr-btn-del",
							onClick: confirmDelete
						}, (0, vue.toDisplayString)(dlg.value && dlg.value.group ? __props.s.deleteMatchup : __props.s.deleteRound), 1)], 64))]),
						default: (0, vue.withCtx)(() => [dlg.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [dlg.value.games ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_28$2, (0, vue.toDisplayString)(dlg.value.round && !dlg.value.group ? __props.s.roundHasGamesText(dlg.value.games) : __props.s.matchupHasGamesText(dlg.value.games)), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_29$2, [
							(0, vue.createTextVNode)((0, vue.toDisplayString)(dlg.value.group ? __props.s.matchupTeamsGo : __props.s.roundMatchupsGo(dlg.value.round.groups.length)) + " ", 1),
							dlgStandings.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.standingsToTrash(dlgStandings.value)), 1)], 64)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createTextVNode)(" " + (0, vue.toDisplayString)(__props.s.nothingUntilSave), 1)
						]))], 64)) : (0, vue.createCommentVNode)("", true)]),
						_: 1
					}, 8, [
						"open",
						"title",
						"close-label"
					]),
					(0, vue.createVNode)(_sfc_main$8, {
						open: !!build.value,
						title: __props.s.autoBuildQ,
						"close-label": __props.s.close,
						onClose: _cache[4] || (_cache[4] = ($event) => build.value = null)
					}, {
						foot: (0, vue.withCtx)(({ close }) => [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: close
						}, (0, vue.toDisplayString)(__props.s.cancel), 9, _hoisted_39$1), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							disabled: !build.value || !build.value.plan.total && !build.value.third,
							onClick: applyAutoBuild
						}, (0, vue.toDisplayString)(__props.s.wireN(build.value ? build.value.plan.total : 0)), 9, _hoisted_40$1)]),
						default: (0, vue.withCtx)(() => [build.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [!buildRows.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_33$2, (0, vue.toDisplayString)(__props.s.autoBuildOneRound), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [
							build.value.plan.total ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_34$2, (0, vue.toDisplayString)(__props.s.autoBuildIntro(rounds.value[0].title)), 1)) : (0, vue.createCommentVNode)("", true),
							build.value.plan.total ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_35$2, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(buildRows.value, (row) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: row.key,
									class: "sl-tr-build-r"
								}, [(0, vue.createElementVNode)("b", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)(row.title), 1), row.isNew ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_36$1, " (" + (0, vue.toDisplayString)(__props.s.newRound) + ")", 1)) : (0, vue.createCommentVNode)("", true)]), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.slotsWiredN(row.count)), 1)]);
							}), 128))])) : (0, vue.createCommentVNode)("", true),
							!build.value.plan.total ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_37$1, (0, vue.toDisplayString)(__props.s.autoBuildNone(rounds.value[0].title)), 1)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)(__props.s.autoBuildNote), 1),
							buildThirdRound.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("label", _hoisted_38$1, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => build.value.third = $event),
								type: "checkbox"
							}, null, 512), [[vue.vModelCheckbox, build.value.third]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addThirdToo(buildThirdRound.value)), 1)])) : (0, vue.createCommentVNode)("", true)
						], 64))], 64)) : (0, vue.createCommentVNode)("", true)]),
						_: 1
					}, 8, [
						"open",
						"title",
						"close-label"
					])
				], 64);
			};
		}
	};
	// src/vue/admin-tournament/components/AddTeamBox.vue
	var _hoisted_1$5 = ["aria-label"];
	var _hoisted_2$5 = { class: "sl-tr-addbox-s" };
	var _hoisted_3$5 = ["for"];
	var _hoisted_4$5 = [
		"id",
		"aria-controls",
		"aria-activedescendant",
		"placeholder"
	];
	var _hoisted_5$5 = ["id", "aria-label"];
	var _hoisted_6$5 = {
		class: "sl-tr-pop-g",
		role: "presentation"
	};
	var _hoisted_7$5 = [
		"id",
		"aria-selected",
		"onClick"
	];
	var _hoisted_8$5 = { class: "sl-tr-tn" };
	var _hoisted_9$5 = {
		key: 0,
		class: "sl-tr-pop-k"
	};
	var _hoisted_10$5 = {
		class: "sl-tr-pop-g",
		role: "presentation"
	};
	var _hoisted_11$4 = [
		"id",
		"aria-selected",
		"onClick"
	];
	var _hoisted_12$4 = { class: "sl-tr-tn" };
	var _hoisted_13$4 = {
		key: 0,
		class: "sl-tr-pop-k"
	};
	var _hoisted_14$4 = {
		key: 2,
		class: "sl-tr-pop-none"
	};
	var _hoisted_15$4 = {
		class: "sl-tr-pop-g",
		role: "presentation"
	};
	var _hoisted_16$4 = { class: "sl-tr-tn" };
	var _hoisted_17$4 = { class: "sl-tr-pop-k" };
	var _hoisted_18$4 = { class: "sl-tr-addbox-f" };
	var _hoisted_19$4 = { class: "sl-te-hint" };
	var _sfc_main$6 = {
		__name: "AddTeamBox",
		props: {
			stage: {
				type: Object,
				required: true
			},
			group: {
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
			* A group's Add team box (board 8): the stage's not-placed teams first, every other team while
			* typing, teams in another group greyed with its name. Enter adds and keeps the box open.
			*/
			const props = __props;
			const emit = __emit;
			const uid = "sl-tr-add-" + (0, vue.useId)();
			const input = (0, vue.ref)(null);
			const query = (0, vue.ref)("");
			const active = (0, vue.ref)(0);
			const teamIds = Object.keys(teams).map(Number).sort(byTeamTitle);
			function teamTitle(id) {
				return teamById(id)?.title ?? props.s.unknownTeam(id);
			}
			const needle = (0, vue.computed)(() => query.value.trim().toLowerCase());
			function matches(id) {
				return !needle.value || String(teamById(id)?.title ?? "").toLowerCase().includes(needle.value);
			}
			const placedIn = (0, vue.computed)(() => {
				const map = /* @__PURE__ */ new Map();
				stageGroups(props.stage).forEach((group) => group.teams.forEach((id) => map.set(id, group)));
				return map;
			});
			const pool = (0, vue.computed)(() => notPlacedTeams(props.stage));
			const waiting = (0, vue.computed)(() => pool.value.filter(matches).slice(0, 50));
			const others = (0, vue.computed)(() => {
				if (!needle.value) return [];
				const inPool = new Set(pool.value);
				return teamIds.filter((id) => !inPool.has(id) && !placedIn.value.has(id) && matches(id)).slice(0, 20);
			});
			const taken = (0, vue.computed)(() => {
				if (!needle.value) return [];
				return teamIds.filter((id) => placedIn.value.has(id) && placedIn.value.get(id) !== props.group && matches(id)).slice(0, 10).map((id) => ({
					id,
					where: placedIn.value.get(id).title
				}));
			});
			const options = (0, vue.computed)(() => [...waiting.value, ...others.value]);
			(0, vue.watch)(needle, () => {
				active.value = 0;
			});
			function move(step) {
				const count = options.value.length;
				if (count) {
					active.value = (active.value + step + count) % count;
					(0, vue.nextTick)(() => document.getElementById(uid + "-o-" + active.value)?.scrollIntoView({ block: "nearest" }));
				}
			}
			function pick(id) {
				if (!id || placedIn.value.has(id)) return;
				props.group.teams.push(id);
				query.value = "";
				active.value = 0;
				input.value?.focus();
			}
			(0, vue.onMounted)(() => input.value?.focus());
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					class: "sl-tr-addbox",
					role: "dialog",
					"aria-label": __props.s.addTeamTo(__props.group.title),
					onKeydown: _cache[7] || (_cache[7] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => emit("close"), ["prevent", "stop"]), ["esc"]))
				}, [
					(0, vue.createElementVNode)("div", _hoisted_2$5, [
						_cache[8] || (_cache[8] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-search",
							"aria-hidden": "true"
						}, null, -1)),
						(0, vue.createElementVNode)("label", {
							class: "screen-reader-text",
							for: uid + "-q"
						}, (0, vue.toDisplayString)(__props.s.searchTeams), 9, _hoisted_3$5),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: uid + "-q",
							ref_key: "input",
							ref: input,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => query.value = $event),
							type: "search",
							role: "combobox",
							"aria-autocomplete": "list",
							"aria-expanded": "true",
							"aria-controls": uid + "-l",
							"aria-activedescendant": options.value.length ? uid + "-o-" + active.value : void 0,
							placeholder: __props.s.typeTeam,
							autocomplete: "off",
							onKeydown: [
								_cache[1] || (_cache[1] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => move(1), ["prevent"]), ["down"])),
								_cache[2] || (_cache[2] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => move(-1), ["prevent"]), ["up"])),
								_cache[3] || (_cache[3] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => pick(options.value[active.value]), ["prevent"]), ["enter"]))
							]
						}, null, 40, _hoisted_4$5), [[vue.vModelText, query.value]])
					]),
					(0, vue.createElementVNode)("div", {
						id: uid + "-l",
						class: "sl-tr-pop-l",
						role: "listbox",
						"aria-label": __props.s.teamsPool
					}, [
						waiting.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("div", _hoisted_6$5, (0, vue.toDisplayString)(__props.s.notPlaced), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(waiting.value, (id, index) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								id: uid + "-o-" + index,
								key: "w" + id,
								type: "button",
								role: "option",
								tabindex: "-1",
								"aria-selected": index === active.value ? "true" : "false",
								class: (0, vue.normalizeClass)(["sl-tr-pop-o", { "is-active": index === active.value }]),
								onMousedown: _cache[4] || (_cache[4] = (0, vue.withModifiers)(() => {}, ["prevent"])),
								onClick: ($event) => pick(id)
							}, [
								(0, vue.createVNode)(_sfc_main$11, { id }, null, 8, ["id"]),
								(0, vue.createElementVNode)("span", _hoisted_8$5, (0, vue.toDisplayString)(teamTitle(id)), 1),
								index === active.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_9$5, "Enter")) : (0, vue.createCommentVNode)("", true)
							], 42, _hoisted_7$5);
						}), 128))], 64)) : (0, vue.createCommentVNode)("", true),
						others.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("div", _hoisted_10$5, (0, vue.toDisplayString)(__props.s.allTeams), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(others.value, (id, index) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								id: uid + "-o-" + (waiting.value.length + index),
								key: "a" + id,
								type: "button",
								role: "option",
								tabindex: "-1",
								"aria-selected": waiting.value.length + index === active.value ? "true" : "false",
								class: (0, vue.normalizeClass)(["sl-tr-pop-o", { "is-active": waiting.value.length + index === active.value }]),
								onMousedown: _cache[5] || (_cache[5] = (0, vue.withModifiers)(() => {}, ["prevent"])),
								onClick: ($event) => pick(id)
							}, [
								(0, vue.createVNode)(_sfc_main$11, { id }, null, 8, ["id"]),
								(0, vue.createElementVNode)("span", _hoisted_12$4, (0, vue.toDisplayString)(teamTitle(id)), 1),
								waiting.value.length + index === active.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_13$4, "Enter")) : (0, vue.createCommentVNode)("", true)
							], 42, _hoisted_11$4);
						}), 128))], 64)) : (0, vue.createCommentVNode)("", true),
						!options.value.length && !taken.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_14$4, (0, vue.toDisplayString)(query.value.trim() ? __props.s.noTeamFound : __props.s.noneWaiting((0, vue.unref)(teamIds).length)), 1)) : (0, vue.createCommentVNode)("", true),
						taken.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, [(0, vue.createElementVNode)("div", _hoisted_15$4, (0, vue.toDisplayString)(__props.s.inOtherGroup), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(taken.value, (item) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: "t" + item.id,
								role: "option",
								"aria-disabled": "true",
								"aria-selected": "false",
								class: "sl-tr-pop-o is-dis"
							}, [
								(0, vue.createVNode)(_sfc_main$11, { id: item.id }, null, 8, ["id"]),
								(0, vue.createElementVNode)("span", _hoisted_16$4, (0, vue.toDisplayString)(teamTitle(item.id)), 1),
								(0, vue.createElementVNode)("span", _hoisted_17$4, (0, vue.toDisplayString)(item.where), 1)
							]);
						}), 128))], 64)) : (0, vue.createCommentVNode)("", true)
					], 8, _hoisted_5$5),
					(0, vue.createElementVNode)("div", _hoisted_18$4, [(0, vue.createElementVNode)("span", _hoisted_19$4, [_cache[9] || (_cache[9] = (0, vue.createElementVNode)("kbd", null, "Enter", -1)), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)(__props.s.enterAdds), 1)]), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-small",
						onClick: _cache[6] || (_cache[6] = ($event) => emit("close"))
					}, (0, vue.toDisplayString)(__props.s.done), 1)])
				], 40, _hoisted_1$5);
			};
		}
	};
	// src/vue/admin-tournament/components/GroupCard.vue
	var _hoisted_1$4 = { class: "sl-tr-grp-h" };
	var _hoisted_2$4 = ["for"];
	var _hoisted_3$4 = ["id", "onKeydown"];
	var _hoisted_4$4 = ["title"];
	var _hoisted_5$4 = {
		key: 0,
		class: "sl-tr-id"
	};
	var _hoisted_6$4 = ["aria-label", "title"];
	var _hoisted_7$4 = { class: "sl-tr-grp-a" };
	var _hoisted_8$4 = ["aria-label", "title"];
	var _hoisted_9$4 = [
		"aria-expanded",
		"aria-label",
		"title"
	];
	var _hoisted_10$4 = { class: "sl-tr-grp-m" };
	var _hoisted_11$3 = ["title"];
	var _hoisted_12$3 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_13$3 = ["aria-expanded", "aria-label"];
	var _hoisted_14$3 = {
		key: 1,
		class: "sl-tr-grp-f"
	};
	var _hoisted_15$3 = { class: "sl-te-ci" };
	var _hoisted_16$3 = ["href", "title"];
	var _hoisted_17$3 = ["href"];
	var _hoisted_18$3 = {
		key: 1,
		class: "sl-tr-gstrip"
	};
	var _hoisted_19$3 = [
		"src",
		"alt",
		"title"
	];
	var _hoisted_20$3 = ["title"];
	var _sfc_main$5 = {
		__name: "GroupCard",
		props: {
			stage: {
				type: Object,
				required: true
			},
			group: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			},
			dragName: {
				type: String,
				required: true
			},
			compact: {
				type: Boolean,
				default: false
			},
			adding: {
				type: Boolean,
				default: false
			}
		},
		emits: [
			"delete",
			"send-back",
			"toggle-add"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* One group card (board 8): rename inline, delete, fold (compact cards), team tiles with ✕,
			* drag, the Add team box and the group's standing.
			*/
			const props = __props;
			const emit = __emit;
			const uid = "sl-tr-grp-" + (0, vue.useId)();
			const renaming = (0, vue.ref)(false);
			const renameInput = (0, vue.ref)(null);
			const folded = (0, vue.ref)(false);
			const temp = (0, vue.computed)(() => isTempStage(props.stage));
			const isFolded = (0, vue.computed)(() => props.compact && folded.value && !props.adding);
			const showId = (0, vue.computed)(() => String(props.group.title ?? "").trim() !== "#" + props.group.id);
			const meta = (0, vue.computed)(() => {
				const s = props.s;
				return s.teamsN(props.group.teams.length) + " · " + (props.group.gameCount ? s.gamesN(props.group.gameCount) : s.noGamesYet);
			});
			const standingUrl = (0, vue.computed)(() => payload.adminUrls.standingNew + "&sl_stage_group=" + props.stage.stageId + "_" + props.group.id);
			function teamTitle(id) {
				return teamById(id)?.title ?? props.s.unknownTeam(id);
			}
			function startRename() {
				folded.value = false;
				renaming.value = true;
				(0, vue.nextTick)(() => {
					renameInput.value?.focus();
					renameInput.value?.select();
				});
			}
			function endRename() {
				props.group.title = String(props.group.title ?? "").trim() || "#" + props.group.id;
				renaming.value = false;
			}
			__expose({ startRename });
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)(["sl-tr-grp", { "is-adding": __props.adding }]) }, [
					(0, vue.createElementVNode)("div", _hoisted_1$4, [renaming.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
						(0, vue.createElementVNode)("label", {
							class: "screen-reader-text",
							for: uid + "-ren"
						}, (0, vue.toDisplayString)(__props.s.groupName), 9, _hoisted_2$4),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: uid + "-ren",
							ref_key: "renameInput",
							ref: renameInput,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => __props.group.title = $event),
							type: "text",
							class: "sl-tr-ren",
							onKeydown: [(0, vue.withKeys)((0, vue.withModifiers)(endRename, ["prevent"]), ["enter"]), (0, vue.withKeys)((0, vue.withModifiers)(endRename, ["prevent"]), ["esc"])]
						}, null, 40, _hoisted_3$4), [[vue.vModelText, __props.group.title]]),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-small button-primary",
							onClick: endRename
						}, (0, vue.toDisplayString)(__props.s.done), 1)
					], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [
						(0, vue.createElementVNode)("b", {
							class: "sl-tr-grp-t",
							title: __props.group.title
						}, (0, vue.toDisplayString)(__props.group.title), 9, _hoisted_4$4),
						showId.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("code", _hoisted_5$4, (0, vue.toDisplayString)(__props.s.idN(__props.group.id)), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-te-ib sl-tr-gren-b",
							"aria-label": __props.s.renameGroup(__props.group.title),
							title: __props.s.rename,
							onClick: startRename
						}, [..._cache[6] || (_cache[6] = [(0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-edit",
							"aria-hidden": "true"
						}, null, -1)])], 8, _hoisted_6$4)
					], 64)), (0, vue.createElementVNode)("span", _hoisted_7$4, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-te-ib is-del",
						"aria-label": __props.s.deleteGroupL(__props.group.title),
						title: __props.s.deleteGroup,
						onClick: _cache[1] || (_cache[1] = ($event) => emit("delete", __props.group))
					}, [..._cache[7] || (_cache[7] = [(0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-trash",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_8$4), __props.compact ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						type: "button",
						class: "sl-te-ib",
						"aria-expanded": folded.value ? "false" : "true",
						"aria-label": folded.value ? __props.s.showGroup(__props.group.title) : __props.s.foldGroup(__props.group.title),
						title: folded.value ? __props.s.showGroup(__props.group.title) : __props.s.foldGroup(__props.group.title),
						onClick: _cache[2] || (_cache[2] = ($event) => folded.value = !folded.value)
					}, [(0, vue.createElementVNode)("span", {
						class: (0, vue.normalizeClass)(["dashicons", folded.value ? "dashicons-arrow-down-alt2" : "dashicons-arrow-up-alt2"]),
						"aria-hidden": "true"
					}, null, 2)], 8, _hoisted_9$4)) : (0, vue.createCommentVNode)("", true)])]),
					(0, vue.createElementVNode)("div", _hoisted_10$4, (0, vue.toDisplayString)(meta.value), 1),
					!isFolded.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
						(0, vue.createVNode)((0, vue.unref)(lo), {
							modelValue: __props.group.teams,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => __props.group.teams = $event),
							class: "sl-tr-tgrid",
							group: {
								name: __props.dragName,
								pull: true,
								put: true
							},
							draggable: ".sl-tr-tile",
							filter: ".sl-tr-x",
							"prevent-on-filter": false,
							animation: 150,
							"force-fallback": true,
							"ghost-class": "is-ghost",
							"chosen-class": "is-chosen",
							onChoose: (0, vue.unref)(teamGrabbed),
							onUnchoose: (0, vue.unref)(teamReleased)
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.group.teams, (teamId) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: teamId,
									class: "sl-tr-tile"
								}, [
									_cache[9] || (_cache[9] = (0, vue.createElementVNode)("span", {
										class: "sl-tr-grip",
										"aria-hidden": "true"
									}, [(0, vue.createElementVNode)("svg", {
										width: "8",
										height: "14",
										viewBox: "0 0 8 14"
									}, [
										(0, vue.createElementVNode)("circle", {
											cx: "2",
											cy: "2",
											r: "1.3",
											fill: "currentColor"
										}),
										(0, vue.createElementVNode)("circle", {
											cx: "6",
											cy: "2",
											r: "1.3",
											fill: "currentColor"
										}),
										(0, vue.createElementVNode)("circle", {
											cx: "2",
											cy: "7",
											r: "1.3",
											fill: "currentColor"
										}),
										(0, vue.createElementVNode)("circle", {
											cx: "6",
											cy: "7",
											r: "1.3",
											fill: "currentColor"
										}),
										(0, vue.createElementVNode)("circle", {
											cx: "2",
											cy: "12",
											r: "1.3",
											fill: "currentColor"
										}),
										(0, vue.createElementVNode)("circle", {
											cx: "6",
											cy: "12",
											r: "1.3",
											fill: "currentColor"
										})
									])], -1)),
									(0, vue.createVNode)(_sfc_main$11, { id: teamId }, null, 8, ["id"]),
									(0, vue.createElementVNode)("span", {
										class: "sl-tr-tn",
										title: teamTitle(teamId)
									}, (0, vue.toDisplayString)(teamTitle(teamId)), 9, _hoisted_11$3),
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-te-ib sl-tr-x",
										"aria-label": __props.s.backToPool(teamTitle(teamId)),
										title: __props.s.backToPool(teamTitle(teamId)),
										onClick: ($event) => emit("send-back", __props.group, teamId)
									}, [..._cache[8] || (_cache[8] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-no-alt",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_12$3)
								]);
							}), 128)), (0, vue.createElementVNode)("button", {
								type: "button",
								class: (0, vue.normalizeClass)(["sl-tr-addt", { "is-open": __props.adding }]),
								"aria-expanded": __props.adding ? "true" : "false",
								"aria-label": __props.s.addTeamTo(__props.group.title),
								onClick: _cache[3] || (_cache[3] = ($event) => emit("toggle-add", __props.group))
							}, [_cache[10] || (_cache[10] = (0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-plus-alt2",
								"aria-hidden": "true"
							}, null, -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.addTeam), 1)], 10, _hoisted_13$3)]),
							_: 1
						}, 8, [
							"modelValue",
							"group",
							"onChoose",
							"onUnchoose"
						]),
						__props.adding ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$6, {
							key: 0,
							stage: __props.stage,
							group: __props.group,
							s: __props.s,
							onClose: _cache[5] || (_cache[5] = ($event) => emit("toggle-add", null))
						}, null, 8, [
							"stage",
							"group",
							"s"
						])) : (0, vue.createCommentVNode)("", true),
						!temp.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_14$3, [__props.group.standingId ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("span", _hoisted_15$3, [(0, vue.createVNode)(_sfc_main$16, {
							name: "standing",
							size: 16
						})]), (0, vue.createElementVNode)("a", {
							href: (0, vue.unref)(payload).adminUrls.postEdit + __props.group.standingId,
							class: "sl-tr-grp-sl",
							title: __props.group.standingTitle || __props.s.standing
						}, (0, vue.toDisplayString)(__props.group.standingTitle || __props.s.standing), 9, _hoisted_16$3)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
							key: 1,
							href: standingUrl.value,
							class: "sl-tr-grp-add"
						}, [_cache[11] || (_cache[11] = (0, vue.createElementVNode)("svg", {
							width: "14",
							height: "14",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"aria-hidden": "true",
							focusable: "false"
						}, [(0, vue.createElementVNode)("path", { d: "M12 5v14M5 12h14" })], -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addStanding), 1)], 8, _hoisted_17$3))])) : (0, vue.createCommentVNode)("", true)
					], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_18$3, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.group.teams, (teamId) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: teamId }, [(0, vue.unref)(teamById)(teamId)?.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: (0, vue.unref)(teamById)(teamId).logo,
							alt: teamTitle(teamId),
							title: teamTitle(teamId)
						}, null, 8, _hoisted_19$3)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 1,
							class: "sl-tr-gstrip-n",
							title: teamTitle(teamId)
						}, (0, vue.toDisplayString)(teamTitle(teamId)), 9, _hoisted_20$3))], 64);
					}), 128))]))
				], 2);
			};
		}
	};
	// src/vue/admin-tournament/components/TeamPool.vue
	var _hoisted_1$3 = {
		key: 0,
		class: "sl-tr-pool is-min"
	};
	var _hoisted_2$3 = ["aria-label", "title"];
	var _hoisted_3$3 = { class: "sl-tr-pool-mc" };
	var _hoisted_4$3 = { class: "sl-tr-pool-ml" };
	var _hoisted_5$3 = ["title"];
	var _hoisted_6$3 = {
		key: 1,
		class: "sl-tr-pool"
	};
	var _hoisted_7$3 = { class: "sl-tr-pool-h" };
	var _hoisted_8$3 = { class: "sl-tr-pool-hc" };
	var _hoisted_9$3 = ["aria-label", "title"];
	var _hoisted_10$3 = ["aria-label"];
	var _hoisted_11$2 = ["data-label"];
	var _hoisted_12$2 = ["name", "value"];
	var _hoisted_13$2 = ["for"];
	var _hoisted_14$2 = ["id", "placeholder"];
	var _hoisted_15$2 = ["title"];
	var _hoisted_16$2 = {
		key: 0,
		class: "sl-tr-grip",
		"aria-hidden": "true"
	};
	var _hoisted_17$2 = { class: "sl-tr-tn" };
	var _hoisted_18$2 = ["title"];
	var _hoisted_19$2 = {
		key: 1,
		class: "sl-tr-pool-e"
	};
	var _hoisted_20$2 = { class: "sl-tr-pool-ok" };
	var _hoisted_21$2 = { key: 1 };
	var _hoisted_22$2 = {
		key: 2,
		class: "sl-tr-pool-f"
	};
	var _hoisted_23$2 = {
		key: 3,
		class: "sl-tr-pool-f"
	};
	var _sfc_main$4 = {
		__name: "TeamPool",
		props: {
			stage: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			},
			dragName: {
				type: String,
				required: true
			},
			folded: {
				type: Boolean,
				default: false
			}
		},
		emits: ["toggle"],
		setup(__props, { emit: __emit }) {
			/**
			* The stage's team pool (board 8): Not placed / All teams + search, drag a team onto a group.
			* Folds to a narrow strip (« / »); the fold is the viewer's (all stages share it).
			*/
			const props = __props;
			const emit = __emit;
			const uid = "sl-tr-pool-" + (0, vue.useId)();
			const view = (0, vue.ref)("out");
			const query = (0, vue.ref)("");
			const teamIds = Object.keys(teams).map(Number).sort(byTeamTitle);
			const views = (0, vue.computed)(() => [{
				value: "out",
				label: props.s.notPlaced
			}, {
				value: "all",
				label: props.s.allTeams
			}]);
			const needle = (0, vue.computed)(() => query.value.trim().toLowerCase());
			const placedIn = (0, vue.computed)(() => {
				const map = /* @__PURE__ */ new Map();
				stageGroups(props.stage).forEach((group) => group.teams.forEach((id) => map.set(id, group)));
				return map;
			});
			const placedCount = (0, vue.computed)(() => placedIn.value.size);
			const waiting = (0, vue.computed)(() => notPlacedTeams(props.stage));
			const stripIds = (0, vue.computed)(() => waiting.value.slice(0, 24));
			const found = (0, vue.computed)(() => {
				const list = "all" === view.value ? teamIds : waiting.value;
				return needle.value ? list.filter((id) => String(teamById(id)?.title ?? "").toLowerCase().includes(needle.value)) : list;
			});
			const shown = (0, vue.computed)(() => found.value.slice(0, "all" === view.value ? 20 : 60));
			function teamTitle(id) {
				return teamById(id)?.title ?? props.s.unknownTeam(id);
			}
			function cloneId(id) {
				return id;
			}
			return (_ctx, _cache) => {
				return __props.folded ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$3, [
					(0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-te-ib sl-tr-fold",
						"aria-expanded": "false",
						"aria-label": __props.s.poolShow,
						title: __props.s.poolShow,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("toggle"))
					}, [..._cache[4] || (_cache[4] = [(0, vue.createElementVNode)("svg", {
						width: "18",
						height: "18",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						"aria-hidden": "true",
						focusable: "false"
					}, [(0, vue.createElementVNode)("path", { d: "M6 17l5-5-5-5M13 17l5-5-5-5" })], -1)])], 8, _hoisted_2$3),
					(0, vue.createElementVNode)("span", _hoisted_3$3, (0, vue.toDisplayString)(waiting.value.length.toLocaleString()), 1),
					(0, vue.createElementVNode)("span", _hoisted_4$3, (0, vue.toDisplayString)(__props.s.notPlaced), 1),
					(0, vue.createVNode)((0, vue.unref)(lo), {
						"model-value": stripIds.value,
						class: "sl-tr-pool-ms",
						group: {
							name: __props.dragName,
							pull: "clone",
							put: false
						},
						sort: false,
						clone: cloneId,
						"force-fallback": true,
						draggable: ".sl-tr-pool-mi",
						onChoose: (0, vue.unref)(teamGrabbed),
						onUnchoose: (0, vue.unref)(teamReleased)
					}, {
						default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(stripIds.value, (id) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: id,
								class: "sl-tr-pool-mi",
								title: teamTitle(id)
							}, [(0, vue.createVNode)(_sfc_main$11, { id }, null, 8, ["id"])], 8, _hoisted_5$3);
						}), 128))]),
						_: 1
					}, 8, [
						"model-value",
						"group",
						"onChoose",
						"onUnchoose"
					])
				])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_6$3, [
					(0, vue.createElementVNode)("div", _hoisted_7$3, [
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.teamsPool), 1),
						(0, vue.createElementVNode)("span", _hoisted_8$3, (0, vue.toDisplayString)(__props.s.notPlacedN(waiting.value.length)), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-te-ib sl-tr-fold",
							"aria-expanded": "true",
							"aria-label": __props.s.poolFold,
							title: __props.s.poolFold,
							onClick: _cache[1] || (_cache[1] = ($event) => emit("toggle"))
						}, [..._cache[5] || (_cache[5] = [(0, vue.createElementVNode)("svg", {
							width: "18",
							height: "18",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							"aria-hidden": "true",
							focusable: "false"
						}, [(0, vue.createElementVNode)("path", { d: "M18 17l-5-5 5-5M11 17l-5-5 5-5" })], -1)])], 8, _hoisted_9$3)
					]),
					(0, vue.createElementVNode)("div", {
						class: "sl-tgc sl-tr-pool-t",
						role: "radiogroup",
						"aria-label": __props.s.showTeams
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(views.value, (option) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: option.value,
							class: "sl-tgc__plain",
							"data-label": option.label
						}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => view.value = $event),
							type: "radio",
							name: uid + "-view",
							value: option.value
						}, null, 8, _hoisted_12$2), [[vue.vModelRadio, view.value]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)], 8, _hoisted_11$2);
					}), 128))], 8, _hoisted_10$3),
					(0, vue.createElementVNode)("label", {
						class: "screen-reader-text",
						for: uid + "-q"
					}, (0, vue.toDisplayString)(__props.s.searchTeams), 9, _hoisted_13$2),
					(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: uid + "-q",
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => query.value = $event),
						type: "search",
						class: "sl-tr-pool-s",
						placeholder: "all" === view.value ? __props.s.searchNTeams((0, vue.unref)(teamIds).length) : __props.s.searchTeams,
						autocomplete: "off"
					}, null, 8, _hoisted_14$2), [[vue.vModelText, query.value]]),
					shown.value.length ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(lo), {
						key: 0,
						"model-value": shown.value,
						class: "sl-tr-pool-l",
						group: {
							name: __props.dragName,
							pull: "clone",
							put: false
						},
						sort: false,
						clone: cloneId,
						"force-fallback": true,
						filter: ".is-in",
						"prevent-on-filter": false,
						"chosen-class": "is-chosen",
						onChoose: (0, vue.unref)(teamGrabbed),
						onUnchoose: (0, vue.unref)(teamReleased)
					}, {
						default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(shown.value, (id) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: id,
								class: (0, vue.normalizeClass)(["sl-tr-pchip", { "is-in": placedIn.value.has(id) }]),
								title: placedIn.value.has(id) ? __props.s.inGroupDrag : teamTitle(id)
							}, [
								!placedIn.value.has(id) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_16$2, [..._cache[6] || (_cache[6] = [(0, vue.createElementVNode)("svg", {
									width: "8",
									height: "14",
									viewBox: "0 0 8 14"
								}, [
									(0, vue.createElementVNode)("circle", {
										cx: "2",
										cy: "2",
										r: "1.3",
										fill: "currentColor"
									}),
									(0, vue.createElementVNode)("circle", {
										cx: "6",
										cy: "2",
										r: "1.3",
										fill: "currentColor"
									}),
									(0, vue.createElementVNode)("circle", {
										cx: "2",
										cy: "7",
										r: "1.3",
										fill: "currentColor"
									}),
									(0, vue.createElementVNode)("circle", {
										cx: "6",
										cy: "7",
										r: "1.3",
										fill: "currentColor"
									}),
									(0, vue.createElementVNode)("circle", {
										cx: "2",
										cy: "12",
										r: "1.3",
										fill: "currentColor"
									}),
									(0, vue.createElementVNode)("circle", {
										cx: "6",
										cy: "12",
										r: "1.3",
										fill: "currentColor"
									})
								], -1)])])) : (0, vue.createCommentVNode)("", true),
								(0, vue.createVNode)(_sfc_main$11, { id }, null, 8, ["id"]),
								(0, vue.createElementVNode)("span", _hoisted_17$2, (0, vue.toDisplayString)(teamTitle(id)), 1),
								placedIn.value.has(id) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: 1,
									class: "sl-tr-pool-g",
									title: placedIn.value.get(id).title
								}, (0, vue.toDisplayString)(placedIn.value.get(id).title), 9, _hoisted_18$2)) : (0, vue.createCommentVNode)("", true)
							], 10, _hoisted_15$2);
						}), 128))]),
						_: 1
					}, 8, [
						"model-value",
						"group",
						"onChoose",
						"onUnchoose"
					])) : "out" === view.value && !needle.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_19$2, [placedCount.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("span", _hoisted_20$2, [(0, vue.createVNode)(_sfc_main$16, {
						name: "check",
						size: 20
					})]), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.allPlaced(placedCount.value)), 1)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_21$2, (0, vue.toDisplayString)(__props.s.poolEmpty), 1))])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_22$2, (0, vue.toDisplayString)(__props.s.noTeamFound), 1)),
					shown.value.length && shown.value.length < found.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_23$2, (0, vue.toDisplayString)(__props.s.showingOf(shown.value.length, found.value.length)), 1)) : (0, vue.createCommentVNode)("", true)
				]));
			};
		}
	};
	// src/vue/admin-tournament/components/StageGroups.vue
	var _hoisted_1$2 = { class: "sl-tr-sub" };
	var _hoisted_2$2 = { class: "sl-te-cc" };
	var _hoisted_3$2 = {
		key: 1,
		class: "sl-tr-nogroups"
	};
	var _hoisted_4$2 = { class: "sl-te-empty-l" };
	var _hoisted_5$2 = { class: "sl-tr-cf" };
	var _hoisted_6$2 = { key: 0 };
	var _hoisted_7$2 = { key: 1 };
	var _hoisted_8$2 = ["href"];
	var _hoisted_9$2 = ["onClick"];
	var _hoisted_10$2 = ["onClick"];
	var _sfc_main$3 = {
		__name: "StageGroups",
		props: {
			stage: {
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
			* A group stage's teams (board 8): the sticky team pool beside the group cards, Add Group,
			* group delete. Group order = array order (display); team order in a group = a new standing's
			* starting order and the Teams shortcode order.
			*/
			const props = __props;
			const groups = (0, vue.computed)(() => stageGroups(props.stage));
			const compact = (0, vue.computed)(() => groups.value.length > 4);
			const dragName = (0, vue.computed)(() => "sl-tr-teams-" + stageKey(props.stage));
			const addFor = (0, vue.ref)(null);
			const dlg = (0, vue.ref)(null);
			const cardRefs = /* @__PURE__ */ new Map();
			const cardKey = (group) => group.round + "-" + group.id;
			function setCardRef(group, el) {
				if (el) cardRefs.set(cardKey(group), el);
				else cardRefs.delete(cardKey(group));
			}
			const autoFold = 0 === notPlacedTeams(props.stage).length;
			const poolFolded = (0, vue.computed)(() => ui.poolFolded ?? autoFold);
			function togglePool() {
				ui.poolFolded = !poolFolded.value;
				try {
					window.localStorage.setItem("slTrPoolFolded", ui.poolFolded ? "1" : "0");
				} catch {}
			}
			function onAddGroup() {
				const group = addGroup(props.stage);
				(0, vue.nextTick)(() => cardRefs.get(cardKey(group))?.startRename());
			}
			function gamesUrl(group) {
				return payload.adminUrls.gamesList + "&_sl_stage_id=" + props.stage.stageId + "&_sl_group_id=" + group.id;
			}
			function askDelete(group) {
				if (!group.gameCount && !group.teams.length && !group.standingId) {
					removeGroup(props.stage, group);
					return;
				}
				dlg.value = { group };
			}
			const dlgTitle = (0, vue.computed)(() => {
				const group = dlg.value?.group;
				if (!group) return "";
				return group.gameCount ? props.s.groupHasGames(group.title, group.gameCount) : props.s.deleteGroupQ(group.title);
			});
			function confirmDelete() {
				const group = dlg.value?.group;
				dlg.value = null;
				if (group && !group.gameCount) {
					if (addFor.value === group) addFor.value = null;
					removeGroup(props.stage, group);
				}
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [
					(0, vue.createElementVNode)("div", _hoisted_1$2, [
						(0, vue.createElementVNode)("h3", null, (0, vue.toDisplayString)(__props.s.groups), 1),
						(0, vue.createElementVNode)("span", _hoisted_2$2, (0, vue.toDisplayString)(groups.value.length), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button sl-tr-btn-i",
							onClick: onAddGroup
						}, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"aria-hidden": "true",
							focusable: "false"
						}, [(0, vue.createElementVNode)("path", { d: "M12 5v14M5 12h14" })], -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addGroup), 1)])
					]),
					(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-tr-groups", { "is-min": poolFolded.value }]) }, [(0, vue.createVNode)(_sfc_main$4, {
						stage: __props.stage,
						s: __props.s,
						"drag-name": dragName.value,
						folded: poolFolded.value,
						onToggle: togglePool
					}, null, 8, [
						"stage",
						"s",
						"drag-name",
						"folded"
					]), groups.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						class: (0, vue.normalizeClass)(["sl-tr-gcards", {
							"is-single": 1 === groups.value.length,
							"is-compact": compact.value
						}])
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(groups.value, (group) => {
						return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$5, {
							ref_for: true,
							ref: (el) => setCardRef(group, el),
							key: group.round + "-" + group.id,
							stage: __props.stage,
							group,
							s: __props.s,
							"drag-name": dragName.value,
							compact: compact.value,
							adding: addFor.value === group,
							onToggleAdd: _cache[0] || (_cache[0] = (item) => addFor.value = item && addFor.value !== item ? item : null),
							onSendBack: _cache[1] || (_cache[1] = (item, teamId) => (0, vue.unref)(sendBack)(__props.stage, item, [teamId])),
							onDelete: askDelete
						}, null, 8, [
							"stage",
							"group",
							"s",
							"drag-name",
							"compact",
							"adding"
						]);
					}), 128))], 2)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_3$2, [(0, vue.createElementVNode)("p", _hoisted_4$2, (0, vue.toDisplayString)(__props.s.noGroups), 1)]))], 2),
					(0, vue.createElementVNode)("div", _hoisted_5$2, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.groupsFoot), 1)]),
					(0, vue.createVNode)(_sfc_main$8, {
						open: !!dlg.value,
						title: dlgTitle.value,
						"close-label": __props.s.close,
						onClose: _cache[2] || (_cache[2] = ($event) => dlg.value = null)
					}, {
						foot: (0, vue.withCtx)(({ close }) => [dlg.value && dlg.value.group.gameCount ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("a", {
							href: gamesUrl(dlg.value.group),
							class: "button"
						}, (0, vue.toDisplayString)(__props.s.showGames(dlg.value.group.gameCount)), 9, _hoisted_8$2), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							onClick: close
						}, (0, vue.toDisplayString)(__props.s.ok), 9, _hoisted_9$2)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: close
						}, (0, vue.toDisplayString)(__props.s.cancel), 9, _hoisted_10$2), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary sl-tr-btn-del",
							onClick: confirmDelete
						}, (0, vue.toDisplayString)(__props.s.deleteGroup), 1)], 64))]),
						default: (0, vue.withCtx)(() => [dlg.value && dlg.value.group.gameCount ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_6$2, (0, vue.toDisplayString)(__props.s.groupHasGamesText(dlg.value.group.gameCount)), 1)) : dlg.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_7$2, [
							dlg.value.group.teams.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.groupTeamsBack(dlg.value.group.teams.length)), 1)], 64)) : (0, vue.createCommentVNode)("", true),
							dlg.value.group.standingId ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.standingToTrash(dlg.value.group.standingTitle || __props.s.standing)), 1)], 64)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createTextVNode)(" " + (0, vue.toDisplayString)(__props.s.nothingUntilSave), 1)
						])) : (0, vue.createCommentVNode)("", true)]),
						_: 1
					}, 8, [
						"open",
						"title",
						"close-label"
					])
				], 64);
			};
		}
	};
	// src/vue/admin-tournament/components/StageStructure.vue
	var _sfc_main$2 = {
		__name: "StageStructure",
		props: {
			stage: {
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
			* A stage's groups (StageGroups: pool + group cards) or its bracket (StageBracket).
			*/
			return (_ctx, _cache) => {
				return "knockout" !== __props.stage.stageSystem ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$3, {
					key: 0,
					stage: __props.stage,
					s: __props.s
				}, null, 8, ["stage", "s"])) : ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$7, {
					key: 1,
					stage: __props.stage,
					s: __props.s
				}, null, 8, ["stage", "s"]));
			};
		}
	};
	// src/vue/admin-tournament/components/StageCard.vue
	var _hoisted_1$1 = ["id", "aria-labelledby"];
	var _hoisted_2$1 = { class: "sl-te-ch sl-tr-stage-h" };
	var _hoisted_3$1 = ["for"];
	var _hoisted_4$1 = ["id", "onKeydown"];
	var _hoisted_5$1 = ["aria-label"];
	var _hoisted_6$1 = { class: "sl-te-cc" };
	var _hoisted_7$1 = { class: "sl-tr-ch-a" };
	var _hoisted_8$1 = ["href"];
	var _hoisted_9$1 = { class: "sl-tr-set" };
	var _hoisted_10$1 = { class: "sl-tr-set-f" };
	var _hoisted_11$1 = ["id"];
	var _hoisted_12$1 = ["title"];
	var _hoisted_13$1 = { class: "sl-te-hint" };
	var _hoisted_14$1 = ["aria-labelledby"];
	var _hoisted_15$1 = ["data-label"];
	var _hoisted_16$1 = ["name", "value"];
	var _hoisted_17$1 = { class: "sl-tr-set-f sl-tr-set-type" };
	var _hoisted_18$1 = ["id"];
	var _hoisted_19$1 = ["aria-labelledby", "aria-describedby"];
	var _hoisted_20$1 = ["data-label"];
	var _hoisted_21$1 = ["name", "value"];
	var _hoisted_22$1 = ["id"];
	var _hoisted_23$1 = {
		key: 0,
		class: "sl-tr-set-f"
	};
	var _hoisted_24$1 = ["for"];
	var _hoisted_25$1 = ["id"];
	var _hoisted_26$1 = {
		key: 1,
		class: "sl-tr-set-f"
	};
	var _hoisted_27$1 = ["aria-checked"];
	var _hoisted_28$1 = {
		key: 2,
		class: "sl-tr-pro"
	};
	var _hoisted_29$1 = { class: "sl-tr-ptext-h" };
	var _hoisted_30$1 = { class: "sl-te-st-t" };
	var _hoisted_31$1 = { class: "sl-te-hint" };
	var _hoisted_32$1 = { class: "sl-te-hint" };
	var _hoisted_33$1 = {
		key: 0,
		class: "sl-tr-sconf-b"
	};
	var _hoisted_34$1 = { class: "sl-tr-dconf-l" };
	var _hoisted_35$1 = { class: "sl-tr-ptext-h" };
	var _hoisted_36 = { class: "sl-te-st-t" };
	var _hoisted_37 = {
		key: 0,
		class: "sl-tr-ptext-p"
	};
	var _hoisted_38 = {
		key: 1,
		class: "sl-te-hint"
	};
	var _hoisted_39 = {
		key: 1,
		class: "sl-te-hint"
	};
	var _hoisted_40 = {
		key: 0,
		class: "sl-tr-editor"
	};
	var _hoisted_41 = { class: "sl-tr-cf sl-tr-idnote" };
	var _sfc_main$1 = {
		__name: "StageCard",
		props: {
			stage: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			}
		},
		emits: ["delete", "text-change"],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* One stage (board 8 stage card): rename, Format, Type, its groups or bracket, conferences (premium), page text.
			*
			* Every stage of the tournament has a card (only the open one shows), so an opened page-text
			* editor keeps its textarea in the form across tab switches.
			*/
			const props = __props;
			const emit = __emit;
			const renaming = (0, vue.ref)(false);
			const renameInput = (0, vue.ref)(null);
			const textOpen = (0, vue.ref)(false);
			const key = (0, vue.computed)(() => stageKey(props.stage));
			const temp = (0, vue.computed)(() => isTempStage(props.stage));
			const isKnockout = (0, vue.computed)(() => "knockout" === props.stage.stageSystem);
			const title = (0, vue.computed)(() => props.stage.stageTitle || props.s.stageN(state.stages.indexOf(props.stage) + 1));
			const locked = (0, vue.computed)(() => props.stage.gameCount > 0);
			const viewUrl = (0, vue.computed)(() => (temp.value ? "" : payload.stageUrls?.[props.stage.stageId]) || "");
			const canDelete = (0, vue.computed)(() => state.stages.length > 1);
			const formats = (0, vue.computed)(() => [{
				value: "group",
				label: props.s.groups,
				icon: "groups"
			}, {
				value: "knockout",
				label: props.s.knockout,
				icon: "tournament"
			}]);
			const gameDay = (0, vue.computed)({
				get: () => String(props.stage.currentGameDay ?? ""),
				set: (value) => {
					props.stage.currentGameDay = value;
				}
			});
			const showBracket = (0, vue.computed)({
				get: () => "hide" !== props.stage.bracketLayout,
				set: (on) => {
					props.stage.bracketLayout = on ? "" : "hide";
				}
			});
			const confList = (0, vue.ref)(null);
			const confOwn = (0, vue.computed)(() => !!state.confOwn[props.stage.stageId]);
			const confUses = (0, vue.computed)(() => {
				const names = state.conferences.map((conference) => conference.name.trim()).filter(Boolean);
				return names.length ? props.s.confSameUses(names.join(", ")) : props.s.confSameNone;
			});
			const types = (0, vue.computed)(() => [{
				value: "official",
				label: props.s.official
			}, {
				value: "friendly",
				label: props.s.friendly
			}]);
			const meta = (0, vue.computed)(() => {
				const s = props.s;
				const groups = stageGroups(props.stage).length;
				if (isKnockout.value) return [s.roundsN((props.stage.rounds || []).length), s.matchupsN(groups)].join(" · ");
				return [s.groupsN(groups), s.teamsN(stageTeamCount(props.stage))].join(" · ");
			});
			const preview = (0, vue.computed)(() => {
				const html = props.stage.pageText || "";
				if (!html.trim()) return "";
				return (new DOMParser().parseFromString(html, "text/html").body.textContent || "").replace(/\s+/g, " ").trim() || html.trim();
			});
			function startRename() {
				renaming.value = true;
				(0, vue.nextTick)(() => renameInput.value?.focus());
			}
			function endRename() {
				props.stage.stageTitle = props.stage.stageTitle.trim();
				renaming.value = false;
			}
			__expose({ startRename });
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					id: "sl-tr-stage-" + key.value,
					class: "sl-te-card sl-tr-stage",
					role: "tabpanel",
					"aria-labelledby": "sl-tr-tab-" + key.value
				}, [
					(0, vue.createElementVNode)("div", _hoisted_2$1, [
						renaming.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
							(0, vue.createElementVNode)("label", {
								class: "screen-reader-text",
								for: "sl-tr-ren-" + key.value
							}, (0, vue.toDisplayString)(__props.s.stageTitle), 9, _hoisted_3$1),
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: "sl-tr-ren-" + key.value,
								ref_key: "renameInput",
								ref: renameInput,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => __props.stage.stageTitle = $event),
								type: "text",
								class: "sl-tr-ren",
								onKeydown: [(0, vue.withKeys)((0, vue.withModifiers)(endRename, ["prevent"]), ["enter"]), (0, vue.withKeys)((0, vue.withModifiers)(endRename, ["prevent"]), ["esc"])]
							}, null, 40, _hoisted_4$1), [[vue.vModelText, __props.stage.stageTitle]]),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button button-small button-primary",
								onClick: endRename
							}, (0, vue.toDisplayString)(__props.s.done), 1)
						], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 1,
							type: "button",
							class: "button-link sl-tr-ren-b",
							"aria-label": __props.s.renameStage(title.value),
							onClick: startRename
						}, [_cache[12] || (_cache[12] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-edit",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.rename), 1)], 8, _hoisted_5$1)),
						_cache[13] || (_cache[13] = (0, vue.createElementVNode)("span", {
							class: "sl-tr-vline",
							"aria-hidden": "true"
						}, null, -1)),
						(0, vue.createElementVNode)("span", _hoisted_6$1, (0, vue.toDisplayString)(meta.value), 1),
						(0, vue.createElementVNode)("div", _hoisted_7$1, [viewUrl.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
							key: 0,
							href: viewUrl.value,
							target: "_blank"
						}, (0, vue.toDisplayString)(__props.s.viewStage), 9, _hoisted_8$1)) : (0, vue.createCommentVNode)("", true), canDelete.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 1,
							type: "button",
							class: "button-link button-link-delete",
							onClick: _cache[1] || (_cache[1] = ($event) => emit("delete", __props.stage))
						}, (0, vue.toDisplayString)(__props.s.deleteStage), 1)) : (0, vue.createCommentVNode)("", true)])
					]),
					(0, vue.createElementVNode)("div", _hoisted_9$1, [
						(0, vue.createElementVNode)("div", _hoisted_10$1, [(0, vue.createElementVNode)("span", {
							id: "sl-tr-fmt-l-" + key.value,
							class: "sl-te-lab"
						}, (0, vue.toDisplayString)(__props.s.format), 9, _hoisted_11$1), locked.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 0,
							class: "sl-tr-fixed",
							title: __props.s.formatLockedTitle(__props.stage.gameCount)
						}, [
							(0, vue.createVNode)(_sfc_main$16, {
								name: isKnockout.value ? "tournament" : "groups",
								size: 18
							}, null, 8, ["name"]),
							(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(isKnockout.value ? __props.s.knockout : __props.s.groups), 1),
							(0, vue.createElementVNode)("span", _hoisted_13$1, (0, vue.toDisplayString)(__props.s.formatLocked(__props.stage.gameCount)), 1)
						], 8, _hoisted_12$1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 1,
							class: "sl-tgc",
							role: "radiogroup",
							"aria-labelledby": "sl-tr-fmt-l-" + key.value
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(formats.value, (option) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
								key: option.value,
								class: "sl-tgc__plain",
								"data-label": option.label
							}, [
								(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => __props.stage.stageSystem = $event),
									type: "radio",
									name: "sl-tr-ui-fmt-" + key.value,
									value: option.value
								}, null, 8, _hoisted_16$1), [[vue.vModelRadio, __props.stage.stageSystem]]),
								(0, vue.createVNode)(_sfc_main$16, {
									name: option.icon,
									size: 18
								}, null, 8, ["name"]),
								(0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)
							], 8, _hoisted_15$1);
						}), 128))], 8, _hoisted_14$1))]),
						(0, vue.createElementVNode)("div", _hoisted_17$1, [
							(0, vue.createElementVNode)("span", {
								id: "sl-tr-type-l-" + key.value,
								class: "sl-te-lab"
							}, (0, vue.toDisplayString)(__props.s.type), 9, _hoisted_18$1),
							(0, vue.createElementVNode)("div", {
								class: "sl-tgc",
								role: "radiogroup",
								"aria-labelledby": "sl-tr-type-l-" + key.value,
								"aria-describedby": "sl-tr-type-h-" + key.value
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(types.value, (option) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
									key: option.value,
									class: "sl-tgc__plain",
									"data-label": option.label
								}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => __props.stage.stageStatus = $event),
									type: "radio",
									name: "sl-tr-ui-type-" + key.value,
									value: option.value
								}, null, 8, _hoisted_21$1), [[vue.vModelRadio, __props.stage.stageStatus]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)], 8, _hoisted_20$1);
							}), 128))], 8, _hoisted_19$1),
							(0, vue.createElementVNode)("span", {
								id: "sl-tr-type-h-" + key.value,
								class: "sl-te-hint sl-tr-type-h"
							}, (0, vue.toDisplayString)("friendly" === __props.stage.stageStatus ? __props.s.typeFriendlyHint : __props.s.typeOfficialHint), 9, _hoisted_22$1)
						]),
						(0, vue.unref)(payload).isPremium && !isKnockout.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_23$1, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: "sl-tr-gd-" + key.value
						}, (0, vue.toDisplayString)(__props.s.currentGameDay), 9, _hoisted_24$1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-tr-gd-" + key.value,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => gameDay.value = $event),
							type: "text",
							inputmode: "numeric",
							class: "sl-tr-gd"
						}, null, 8, _hoisted_25$1), [[
							vue.vModelText,
							gameDay.value,
							void 0,
							{ trim: true }
						]])])) : (0, vue.createCommentVNode)("", true),
						(0, vue.unref)(payload).isPremium && isKnockout.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_26$1, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-te-toggle sl-tr-brk-sw",
							role: "switch",
							"aria-checked": showBracket.value ? "true" : "false",
							onClick: _cache[5] || (_cache[5] = ($event) => showBracket.value = !showBracket.value)
						}, [_cache[14] || (_cache[14] = (0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.bracketSwitch), 1)], 8, _hoisted_27$1)])) : (0, vue.createCommentVNode)("", true),
						!(0, vue.unref)(payload).isPremium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_28$1, [_cache[15] || (_cache[15] = (0, vue.createElementVNode)("span", { class: "sl-te-badge is-info" }, "PRO", -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.proLine), 1)])) : (0, vue.createCommentVNode)("", true)
					]),
					(0, vue.createVNode)(_sfc_main$2, {
						stage: __props.stage,
						s: __props.s
					}, null, 8, ["stage", "s"]),
					(0, vue.unref)(payload).isPremium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						class: (0, vue.normalizeClass)([
							"sl-tr-ptext",
							"sl-tr-sconf",
							{ "is-open": confOwn.value }
						])
					}, [(0, vue.createElementVNode)("div", _hoisted_29$1, [(0, vue.createElementVNode)("span", _hoisted_30$1, (0, vue.toDisplayString)(__props.s.conferences), 1), !confOwn.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("span", _hoisted_31$1, [(0, vue.createTextVNode)((0, vue.toDisplayString)(confUses.value) + " ", 1), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link sl-tr-conf-ed",
						onClick: _cache[6] || (_cache[6] = ($event) => (0, vue.unref)(openDetails)("sl-tr-dconf"))
					}, (0, vue.toDisplayString)(__props.s.editInDetails), 1)]), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link sl-tr-ptext-b",
						onClick: _cache[7] || (_cache[7] = ($event) => (0, vue.unref)(setStageConfOwn)(__props.stage, true))
					}, (0, vue.toDisplayString)(__props.s.confUseOwn), 1)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("span", _hoisted_32$1, (0, vue.toDisplayString)(__props.s.confOwnNote), 1), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link sl-tr-ptext-b",
						onClick: _cache[8] || (_cache[8] = ($event) => (0, vue.unref)(setStageConfOwn)(__props.stage, false))
					}, (0, vue.toDisplayString)(__props.s.confUseSame), 1)], 64))]), confOwn.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_33$1, [(0, vue.createElementVNode)("div", _hoisted_34$1, [(0, vue.createVNode)(_sfc_main$14, {
						ref_key: "confList",
						ref: confList,
						list: __props.stage.conferences,
						s: __props.s,
						"id-base": "sl-tr-sconf-" + key.value
					}, null, 8, [
						"list",
						"s",
						"id-base"
					])]), (0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button sl-tr-btn-i",
						onClick: _cache[9] || (_cache[9] = ($event) => confList.value?.addConference())
					}, [_cache[16] || (_cache[16] = (0, vue.createElementVNode)("svg", {
						width: "16",
						height: "16",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true",
						focusable: "false"
					}, [(0, vue.createElementVNode)("path", { d: "M12 5v14M5 12h14" })], -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addConference), 1)])])])) : (0, vue.createCommentVNode)("", true)], 2)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-tr-ptext", { "is-open": textOpen.value }]) }, [(0, vue.createElementVNode)("div", _hoisted_35$1, [(0, vue.createElementVNode)("span", _hoisted_36, (0, vue.toDisplayString)(__props.s.pageText), 1), !textOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [preview.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_37, (0, vue.toDisplayString)(preview.value), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_38, (0, vue.toDisplayString)(__props.s.pageTextNone) + " " + (0, vue.toDisplayString)(__props.s.pageTextNote), 1)), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link sl-tr-ptext-b",
						onClick: _cache[10] || (_cache[10] = ($event) => textOpen.value = true)
					}, (0, vue.toDisplayString)(preview.value ? __props.s.editText : __props.s.addText), 1)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_39, (0, vue.toDisplayString)(__props.s.pageTextNote), 1))]), textOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_40, [(0, vue.createVNode)(_sfc_main$12, {
						id: "sl-tr-text-" + key.value,
						name: "sl_tr_ui_page_text_" + key.value,
						initial: __props.stage.pageText || "",
						rows: 6,
						onChange: _cache[11] || (_cache[11] = (changed) => emit("text-change", __props.stage.stageId, changed))
					}, null, 8, [
						"id",
						"name",
						"initial"
					])])) : (0, vue.createCommentVNode)("", true)], 2),
					(0, vue.createElementVNode)("div", _hoisted_41, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(temp.value ? __props.s.newStage : __props.s.stageIdNote(__props.stage.stageId)), 1)])
				], 8, _hoisted_1$1);
			};
		}
	};
	// src/vue/admin-tournament/tournamentStrings.js
	/**
	* Tournament editor strings (board 8, 0.15.0 Phase 5b.4b) in SL's core text domain.
	*
	* `wp.i18n` member calls with literal strings and domain, so `make-pot` finds them in the
	* unminified `admin/js/app/tournament.js`.
	*/
	/**
	* @returns {object} The screen's strings. Strings with variables are functions.
	*/
	function getTournamentStrings() {
		const i18n = window.wp.i18n;
		return {
			tournament: i18n.__("Tournament", "sports-leagues"),
			editDetails: i18n.__("Edit Details", "sports-leagues"),
			hideDetails: i18n.__("Hide Details", "sports-leagues"),
			viewTournament: i18n.__("View Tournament", "sports-leagues"),
			unsaved: i18n.__("Unsaved changes", "sports-leagues"),
			allSaved: i18n.__("All changes saved", "sports-leagues"),
			saveTournament: i18n.__("Save Tournament", "sports-leagues"),
			saving: i18n.__("Saving…", "sports-leagues"),
			moveToTrash: i18n.__("Move to Trash", "sports-leagues"),
			upcoming: i18n.__("Upcoming", "sports-leagues"),
			active: i18n.__("Active", "sports-leagues"),
			finished: i18n.__("Finished", "sports-leagues"),
			/** translators: 1: start date, 2: end date. */
			dateRange: (from, to) => i18n.sprintf(i18n.__("%1$s to %2$s", "sports-leagues"), from, to),
			/** translators: %s: start date. */
			dateFrom: (from) => i18n.sprintf(i18n.__("from %s", "sports-leagues"), from),
			/** translators: %s: end date. */
			dateTo: (to) => i18n.sprintf(i18n.__("until %s", "sports-leagues"), to),
			/** translators: %s: number of conferences. */
			conferencesN: (n) => i18n.sprintf(i18n._n("%s conference", "%s conferences", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: number of stages. */
			stagesN: (n) => i18n.sprintf(i18n._n("%s stage", "%s stages", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: number of games. */
			gamesN: (n) => i18n.sprintf(i18n._n("%s game", "%s games", n, "sports-leagues"), n.toLocaleString()),
			noGamesYet: i18n.__("no games yet", "sports-leagues"),
			details: i18n.__("Details", "sports-leagues"),
			name: i18n.__("Name", "sports-leagues"),
			nameNote: i18n.__("Shown on the tournament page and in every game header.", "sports-leagues"),
			title: i18n.__("Title", "sports-leagues"),
			subtitle: i18n.__("Subtitle", "sports-leagues"),
			optional: i18n.__("(optional)", "sports-leagues"),
			competition: i18n.__("Competition", "sports-leagues"),
			competitionNote: i18n.__("Standings, stats and game lists filter by these.", "sports-leagues"),
			league: i18n.__("League", "sports-leagues"),
			season: i18n.__("Season", "sports-leagues"),
			selectLeague: i18n.__("Select a league", "sports-leagues"),
			selectSeason: i18n.__("Select a season", "sports-leagues"),
			addLeague: i18n.__("Add a league", "sports-leagues"),
			addSeason: i18n.__("Add a season", "sports-leagues"),
			pickLeague: i18n.__("Pick a league.", "sports-leagues"),
			pickSeason: i18n.__("Pick a season.", "sports-leagues"),
			enterTitle: i18n.__("Enter a title.", "sports-leagues"),
			dates: i18n.__("Dates", "sports-leagues"),
			datesNote: i18n.__("The status comes from them.", "sports-leagues"),
			starts: i18n.__("Starts", "sports-leagues"),
			ends: i18n.__("Ends", "sports-leagues"),
			statusHint: i18n.__("The header shows the status: Upcoming before the start, Active between, Finished after the end.", "sports-leagues"),
			endsBeforeStart: i18n.__("The end date is before the start date.", "sports-leagues"),
			logos: i18n.__("Logos", "sports-leagues"),
			logosNote: i18n.__("From the Media Library.", "sports-leagues"),
			logo: i18n.__("Logo", "sports-leagues"),
			logoHint: i18n.__("The tournament page header.", "sports-leagues"),
			smallLogo: i18n.__("Small logo", "sports-leagues"),
			smallLogoHint: i18n.__("Lists and small spaces.", "sports-leagues"),
			tournamentLogo: i18n.__("Tournament logo", "sports-leagues"),
			select: i18n.__("Select", "sports-leagues"),
			chooseImage: i18n.__("Choose Image", "sports-leagues"),
			replaceImage: i18n.__("Change", "sports-leagues"),
			remove: i18n.__("Remove", "sports-leagues"),
			newTournament: i18n.__("New Tournament", "sports-leagues"),
			titleHint: i18n.__("Filled in from the league and season. Change it if you like.", "sports-leagues"),
			preview: i18n.__("Preview", "sports-leagues"),
			seasonNotPicked: i18n.__("Season not picked yet", "sports-leagues"),
			/** translators: %s: stage title ("Regular Season"), wrapped in <b>. */
			oneStage: i18n.__("One stage, %s (Groups)", "sports-leagues"),
			regularSeason: i18n.__("Regular Season", "sports-leagues"),
			nextScreen: i18n.__("Teams, logos, dates and more stages come on the next screen", "sports-leagues"),
			nothingCreated: i18n.__("Nothing is created until you click Create Tournament.", "sports-leagues"),
			createTournament: i18n.__("Create Tournament", "sports-leagues"),
			creating: i18n.__("Creating…", "sports-leagues"),
			stages: i18n.__("Stages", "sports-leagues"),
			addStage: i18n.__("Add Stage", "sports-leagues"),
			noStages: i18n.__("This tournament has no stages yet.", "sports-leagues"),
			dragToReorder: i18n.__("Drag to reorder", "sports-leagues"),
			/** translators: %d: stage number. */
			stageN: (n) => i18n.sprintf(i18n.__("Stage %d", "sports-leagues"), n),
			/** translators: %s: stage ID. */
			stageIdNote: (id) => i18n.sprintf(i18n.__("Stage ID %s, for shortcodes and blocks. It never changes.", "sports-leagues"), id),
			newStage: i18n.__("New stage: it gets its ID when you save.", "sports-leagues"),
			/** translators: %s: stage title. */
			renameStage: (title) => i18n.sprintf(i18n.__("Rename %s", "sports-leagues"), title),
			rename: i18n.__("Rename", "sports-leagues"),
			stageTitle: i18n.__("Stage title", "sports-leagues"),
			done: i18n.__("Done", "sports-leagues"),
			viewStage: i18n.__("View Stage", "sports-leagues"),
			deleteStage: i18n.__("Delete Stage", "sports-leagues"),
			format: i18n.__("Format", "sports-leagues"),
			groups: i18n.__("Groups", "sports-leagues"),
			knockout: i18n.__("Knockout", "sports-leagues"),
			/** translators: %s: number of games. */
			formatLocked: (n) => i18n.sprintf(i18n._n("%s game, can't change", "%s games, can't change", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: number of games. */
			formatLockedTitle: (n) => i18n.sprintf(i18n._n("This stage has %s game. Its format can't change.", "This stage has %s games. Its format can't change.", n, "sports-leagues"), n.toLocaleString()),
			type: i18n.__("Type", "sports-leagues"),
			official: i18n.__("Official", "sports-leagues"),
			friendly: i18n.__("Friendly", "sports-leagues"),
			typeOfficialHint: i18n.__("Counts in standings and player stats.", "sports-leagues"),
			typeFriendlyHint: i18n.__("Left out of standings and player stats.", "sports-leagues"),
			proLine: i18n.__("Premium adds the current game day, a bracket on / off switch, bracket placeholders and conferences.", "sports-leagues"),
			pageText: i18n.__("Page text", "sports-leagues"),
			pageTextNote: i18n.__("Shown below the stage on its page.", "sports-leagues"),
			pageTextNone: i18n.__("None yet.", "sports-leagues"),
			addText: i18n.__("Add Text", "sports-leagues"),
			editText: i18n.__("Edit Text", "sports-leagues"),
			/** translators: %s: number of groups. */
			groupsN: (n) => i18n.sprintf(i18n._n("%s group", "%s groups", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: number of teams. */
			teamsN: (n) => i18n.sprintf(i18n._n("%s team", "%s teams", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: number of rounds. */
			roundsN: (n) => i18n.sprintf(i18n._n("%s round", "%s rounds", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: number of matchups. */
			matchupsN: (n) => i18n.sprintf(i18n._n("%s matchup", "%s matchups", n, "sports-leagues"), n.toLocaleString()),
			currentGameDay: i18n.__("Current game day", "sports-leagues"),
			bracketSwitch: i18n.__("Show the bracket on the stage page", "sports-leagues"),
			bracket: i18n.__("Bracket", "sports-leagues"),
			addRound: i18n.__("Add Round", "sports-leagues"),
			noRounds: i18n.__("This stage has no rounds yet. Add Round adds the first one.", "sports-leagues"),
			roundName: i18n.__("Round name", "sports-leagues"),
			finalRound: i18n.__("Final", "sports-leagues"),
			semifinals: i18n.__("Semifinals", "sports-leagues"),
			quarterfinals: i18n.__("Quarterfinals", "sports-leagues"),
			/** translators: %s: number of teams in the round (16, 32, 64...). */
			roundOfN: (n) => i18n.sprintf(i18n.__("Round of %s", "sports-leagues"), n.toLocaleString()),
			/** translators: %s: round title. */
			renameRound: (title) => i18n.sprintf(i18n.__("Rename %s", "sports-leagues"), title),
			addMatchup: i18n.__("Add matchup", "sports-leagues"),
			/** translators: %s: round title. */
			addMatchupTo: (title) => i18n.sprintf(i18n.__("Add a matchup to %s", "sports-leagues"), title),
			deleteRound: i18n.__("Delete Round", "sports-leagues"),
			/** translators: %s: round title. */
			deleteRoundL: (title) => i18n.sprintf(i18n.__("Delete %s", "sports-leagues"), title),
			deleteMatchup: i18n.__("Delete Matchup", "sports-leagues"),
			/** translators: %s: matchup ID. */
			deleteMatchupL: (id) => i18n.sprintf(i18n.__("Delete matchup %s", "sports-leagues"), id),
			dragMatchup: i18n.__("Drag to move the matchup within its round", "sports-leagues"),
			firstTeam: i18n.__("first team", "sports-leagues"),
			secondTeam: i18n.__("second team", "sports-leagues"),
			/** translators: 1: round title, 2: "first team" or "second team". */
			slotPick: (round, which) => i18n.sprintf(i18n.__("%1$s, %2$s: pick a team", "sports-leagues"), round, which),
			/** translators: 1: round title, 2: "first team" or "second team", 3: team name. */
			slotChange: (round, which, team) => i18n.sprintf(i18n.__("%1$s, %2$s: %3$s. Change the team", "sports-leagues"), round, which, team),
			/** translators: 1: round title, 2: "first team" or "second team", 3: placeholder text. */
			slotPlaceholder: (round, which, text) => i18n.sprintf(i18n.__("%1$s, %2$s: placeholder %3$s. Pick a team", "sports-leagues"), round, which, text),
			/** translators: %s: number of teams beyond the 2 slots. */
			moreTeams: (n) => i18n.sprintf(i18n.__("+%s more", "sports-leagues"), n.toLocaleString()),
			moreTeamsTitle: i18n.__("Teams of this matchup beyond its 2 slots (kept as they are):", "sports-leagues"),
			previousRound: i18n.__("Previous round", "sports-leagues"),
			otherStages: i18n.__("Other stages", "sports-leagues"),
			inThisRound: i18n.__("In this round", "sports-leagues"),
			pickFirstFirst: i18n.__("Pick the first team first.", "sports-leagues"),
			/** translators: %s: number of teams. */
			typeToSearch: (n) => i18n.sprintf(i18n.__("Type to search all %s teams.", "sports-leagues"), n.toLocaleString()),
			placeholderLabel: i18n.__("Until the team is known, show", "sports-leagues"),
			placeholderHint: i18n.__("Shown on the bracket in italics.", "sports-leagues"),
			placeholderPro: i18n.__("Premium shows a placeholder, like \"Winner of East Final\", until the team is known.", "sports-leagues"),
			removeTeam: i18n.__("Remove Team", "sports-leagues"),
			bracketFoot: i18n.__("Click a slot to pick its team. Drag a matchup by its grip to move it within its round: the bracket pairs matchups 2 by 2 in this order. A matchup or round with games can't be deleted.", "sports-leagues"),
			bracketFootPro: i18n.__("Click a slot to pick its team, have it follow an earlier matchup or a standing, or show a placeholder until it is known. Drag a matchup by its grip to move it within its round: the bracket pairs matchups 2 by 2 in this order. A matchup or round with games can't be deleted.", "sports-leagues"),
			/** translators: 1: round title, 2: number of games. */
			roundHasGames: (title, n) => i18n.sprintf(i18n._n("%1$s has %2$s game", "%1$s has %2$s games", n, "sports-leagues"), title, n.toLocaleString()),
			/** translators: %s: number of games. */
			roundHasGamesText: (n) => i18n.sprintf(i18n._n("A round with games can't be deleted. Move or delete its %s game first.", "A round with games can't be deleted. Move or delete its %s games first.", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: round title. */
			deleteRoundQ: (title) => i18n.sprintf(i18n.__("Delete %s?", "sports-leagues"), title),
			/** translators: %s: number of matchups. */
			roundMatchupsGo: (n) => i18n.sprintf(i18n._n("Its %s matchup and its teams are removed from the bracket.", "Its %s matchups and their teams are removed from the bracket.", n, "sports-leagues"), n.toLocaleString()),
			/** translators: 1: matchup ID, 2: number of games. */
			matchupHasGames: (id, n) => i18n.sprintf(i18n._n("Matchup %1$s has %2$s game", "Matchup %1$s has %2$s games", n, "sports-leagues"), id, n.toLocaleString()),
			/** translators: %s: number of games. */
			matchupHasGamesText: (n) => i18n.sprintf(i18n._n("A matchup with games can't be deleted. Move or delete its %s game first.", "A matchup with games can't be deleted. Move or delete its %s games first.", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: matchup ID. */
			deleteMatchupQ: (id) => i18n.sprintf(i18n.__("Delete matchup %s?", "sports-leagues"), id),
			matchupTeamsGo: i18n.__("Its teams and placeholders are removed from the bracket.", "sports-leagues"),
			/** translators: %s: matchup ID. */
			tieN: (id) => i18n.sprintf(i18n.__("#%s", "sports-leagues"), id),
			thirdPlaceGame: i18n.__("3rd Place Game", "sports-leagues"),
			thirdPlace: i18n.__("3rd Place", "sports-leagues"),
			/** translators: %s: round title. */
			thirdLosersOf: (round) => i18n.sprintf(i18n.__("the losers of %s", "sports-leagues"), round),
			autoBuild: i18n.__("Auto-build Rounds", "sports-leagues"),
			fillFrom: i18n.__("Fill this slot from", "sports-leagues"),
			srcTeam: i18n.__("Team", "sports-leagues"),
			srcWinner: i18n.__("Winner", "sports-leagues"),
			srcLoser: i18n.__("Loser", "sports-leagues"),
			srcPlace: i18n.__("Place", "sports-leagues"),
			bye: i18n.__("Bye", "sports-leagues"),
			/** translators: %s: matchup ID. */
			winnerOf: (id) => i18n.sprintf(i18n.__("Winner of #%s", "sports-leagues"), id),
			/** translators: %s: matchup ID. */
			loserOf: (id) => i18n.sprintf(i18n.__("Loser of #%s", "sports-leagues"), id),
			/** translators: 1: stage (and group) name, 2: place in its standing. */
			placeOf: (name, place) => i18n.sprintf(i18n.__("%1$s, place %2$s", "sports-leagues"), name, place.toLocaleString()),
			/** translators: %s: place in a standing. */
			placeShort: (place) => i18n.sprintf(i18n.__("Place %s", "sports-leagues"), place.toLocaleString()),
			/** translators: 1: round title, 2: "first team" or "second team", 3: the slot's source ("Winner of #2"). */
			slotSource: (round, which, source) => i18n.sprintf(i18n.__("%1$s, %2$s: %3$s. Change the source", "sports-leagues"), round, which, source),
			/** translators: 1: matchup ID, 2: team name. */
			changedWinner: (id, team) => i18n.sprintf(i18n.__("#%1$s now has another winner: %2$s.", "sports-leagues"), id, team),
			/** translators: 1: matchup ID, 2: team name. */
			changedLoser: (id, team) => i18n.sprintf(i18n.__("#%1$s now has another loser: %2$s.", "sports-leagues"), id, team),
			/** translators: 1: stage name and place ("Regular Season, place 3"), 2: team name. */
			changedPlace: (place, team) => i18n.sprintf(i18n.__("%1$s is now %2$s.", "sports-leagues"), place, team),
			/** translators: %s: number of games. */
			changedText: (n) => i18n.sprintf(i18n._n("This matchup already has %s game, so its teams stay as they are. Change the game's teams first, then pick the team here.", "This matchup already has %s games, so its teams stay as they are. Change the games' teams first, then pick the team here.", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: the slot's source ("Winner of #2"). */
			teamEndsWiring: (source) => i18n.sprintf(i18n.__("Picking a team replaces \"%s\": this slot stops following it.", "sports-leagues"), source),
			/** translators: 1: matchup ID, 2: its teams' codes ("DEN / BUF"). */
			winnerNote: (id, codes) => i18n.sprintf(i18n.__("The slot fills with the winner once #%1$s is decided. Until then the bracket shows %2$s.", "sports-leagues"), id, codes),
			/** translators: 1: matchup ID, 2: its teams' codes ("DEN / BUF"). */
			loserNote: (id, codes) => i18n.sprintf(i18n.__("The slot fills with the loser once #%1$s is decided. Until then the bracket shows %2$s.", "sports-leagues"), id, codes),
			/** translators: %s: matchup ID. */
			tieNote: (id) => i18n.sprintf(i18n.__("The slot fills once #%s is decided.", "sports-leagues"), id),
			/** translators: 1: team name, 2: matchup ID. */
			winnerKnown: (team, id) => i18n.sprintf(i18n.__("%1$s won #%2$s: the team fills this slot when you save.", "sports-leagues"), team, id),
			/** translators: 1: team name, 2: matchup ID. */
			loserKnown: (team, id) => i18n.sprintf(i18n.__("%1$s lost #%2$s: the team fills this slot when you save.", "sports-leagues"), team, id),
			pickWinnerOf: i18n.__("Pick the matchup whose winner fills this slot.", "sports-leagues"),
			pickLoserOf: i18n.__("Pick the matchup whose loser fills this slot.", "sports-leagues"),
			matchups: i18n.__("Matchups", "sports-leagues"),
			searchMatchups: i18n.__("Search matchups", "sports-leagues"),
			usedElsewhere: i18n.__("Used by another slot", "sports-leagues"),
			/** translators: 1: matchup ID, 2: "first team" or "second team". */
			usedBy: (id, which) => i18n.sprintf(i18n.__("#%1$s, %2$s", "sports-leagues"), id, which),
			/** translators: %s: team code or name. */
			wonBy: (team) => i18n.sprintf(i18n.__("%s won", "sports-leagues"), team),
			noFeeders: i18n.__("No matchup found.", "sports-leagues"),
			stage: i18n.__("Stage", "sports-leagues"),
			group: i18n.__("Group", "sports-leagues"),
			placeNote: i18n.__("The slot fills from the standing once every game of the group is finished.", "sports-leagues"),
			noPlaceStages: i18n.__("No other stage of this tournament has a standing yet.", "sports-leagues"),
			/** translators: 1: team name, 2: round title. */
			byeNoteTeam: (team, round) => i18n.sprintf(i18n.__("No game in this matchup: %1$s goes through to %2$s on its own.", "sports-leagues"), team, round),
			/** translators: %s: round title. */
			byeNoteNext: (round) => i18n.sprintf(i18n.__("No game in this matchup: the other team goes through to %s on its own.", "sports-leagues"), round),
			byeNote: i18n.__("No game in this matchup: the other team goes through on its own.", "sports-leagues"),
			clearSlot: i18n.__("Clear Slot", "sports-leagues"),
			autoBuildQ: i18n.__("Auto-build Rounds?", "sports-leagues"),
			/** translators: %s: round title. */
			autoBuildIntro: (round) => i18n.sprintf(i18n.__("Wires every slot after %s that has no source yet to the winner of a matchup in the round before, in the order the matchups are in now:", "sports-leagues"), round),
			/** translators: %s: number of slots. */
			slotsWiredN: (n) => i18n.sprintf(i18n._n("%s slot wired", "%s slots wired", n, "sports-leagues"), n.toLocaleString()),
			newRound: i18n.__("new round", "sports-leagues"),
			autoBuildNote: i18n.__("A slot keeps the team it holds; a slot holding a team from elsewhere is left as it is. A matchup with games is never changed. Nothing is stored until you save the tournament.", "sports-leagues"),
			/** translators: %s: round title. */
			autoBuildNone: (round) => i18n.sprintf(i18n.__("Every slot after %s already has a source, holds a team from elsewhere or is in a matchup with games.", "sports-leagues"), round),
			autoBuildOneRound: i18n.__("Add the first round's matchups first: the rounds after it follow from them.", "sports-leagues"),
			/** translators: %s: round title. */
			addThirdToo: (round) => i18n.sprintf(i18n.__("Add a 3rd place game (the losers of %s)", "sports-leagues"), round),
			/** translators: %s: number of slots. */
			wireN: (n) => i18n.sprintf(i18n._n("Wire %s Slot", "Wire %s Slots", n, "sports-leagues"), n.toLocaleString()),
			thirdNeedsSemis: i18n.__("A 3rd place game needs a round before the final.", "sports-leagues"),
			addGroup: i18n.__("Add Group", "sports-leagues"),
			noGroups: i18n.__("This stage has no groups yet. Add one, then add its teams.", "sports-leagues"),
			groupsFoot: i18n.__("Drag teams from the pool, between groups or within a group (the order is a new standing's starting order). ✕ sends a team back.", "sports-leagues"),
			groupName: i18n.__("Group name", "sports-leagues"),
			/** translators: %s: group title. */
			renameGroup: (title) => i18n.sprintf(i18n.__("Rename %s", "sports-leagues"), title),
			/** translators: %s: group title. */
			deleteGroupL: (title) => i18n.sprintf(i18n.__("Delete %s", "sports-leagues"), title),
			/** translators: %s: group title. */
			foldGroup: (title) => i18n.sprintf(i18n.__("Fold %s", "sports-leagues"), title),
			/** translators: %s: group title. */
			showGroup: (title) => i18n.sprintf(i18n.__("Show %s", "sports-leagues"), title),
			addTeam: i18n.__("Add team", "sports-leagues"),
			/** translators: %s: group title. */
			addTeamTo: (title) => i18n.sprintf(i18n.__("Add a team to %s", "sports-leagues"), title),
			/** translators: %s: team title. */
			backToPool: (title) => i18n.sprintf(i18n.__("Move %s back to the pool", "sports-leagues"), title),
			teamsPool: i18n.__("Teams", "sports-leagues"),
			showTeams: i18n.__("Show teams", "sports-leagues"),
			notPlaced: i18n.__("Not placed", "sports-leagues"),
			allTeams: i18n.__("All teams", "sports-leagues"),
			/** translators: %s: number of teams. */
			notPlacedN: (n) => i18n.sprintf(i18n._n("%s not placed", "%s not placed", n, "sports-leagues"), n.toLocaleString()),
			searchTeams: i18n.__("Search teams", "sports-leagues"),
			/** translators: %s: number of teams. */
			searchNTeams: (n) => i18n.sprintf(i18n._n("Search %s team", "Search %s teams", n, "sports-leagues"), n.toLocaleString()),
			poolFold: i18n.__("Fold the team pool", "sports-leagues"),
			poolShow: i18n.__("Show the team pool", "sports-leagues"),
			/** translators: %s: number of teams. */
			allPlaced: (n) => i18n.sprintf(i18n._n("The %s team is in a group. ✕ sends a team back here, or pick All teams to add another club.", "All %s teams are in a group. ✕ sends a team back here, or pick All teams to add another club.", n, "sports-leagues"), n.toLocaleString()),
			poolEmpty: i18n.__("Teams of the other stages and teams you send back with ✕ wait here. Pick All teams to find a club.", "sports-leagues"),
			/** translators: 1: number of teams shown, 2: number of teams found. */
			showingOf: (shown, total) => i18n.sprintf(i18n.__("Showing %1$s of %2$s teams. Search to find the rest.", "sports-leagues"), shown.toLocaleString(), total.toLocaleString()),
			noTeamFound: i18n.__("No team found.", "sports-leagues"),
			inGroupDrag: i18n.__("Already in a group of this stage", "sports-leagues"),
			typeTeam: i18n.__("Type a team name", "sports-leagues"),
			inOtherGroup: i18n.__("In another group", "sports-leagues"),
			/** translators: %s: number of teams. */
			noneWaiting: (n) => i18n.sprintf(i18n.__("Every team here is in a group. Type to search all %s teams.", "sports-leagues"), n.toLocaleString()),
			enterAdds: i18n.__("adds, the box stays open for the next team", "sports-leagues"),
			/** translators: 1: group title, 2: number of games. */
			groupHasGames: (title, n) => i18n.sprintf(i18n._n("%1$s has %2$s game", "%1$s has %2$s games", n, "sports-leagues"), title, n.toLocaleString()),
			/** translators: %s: number of games. */
			groupHasGamesText: (n) => i18n.sprintf(i18n._n("A group with games can't be deleted. Move or delete its %s game first.", "A group with games can't be deleted. Move or delete its %s games first.", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: group title. */
			deleteGroupQ: (title) => i18n.sprintf(i18n.__("Delete %s?", "sports-leagues"), title),
			/** translators: %s: number of teams. */
			groupTeamsBack: (n) => i18n.sprintf(i18n._n("Its %s team goes back to the pool.", "Its %s teams go back to the pool.", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: standing title. */
			standingToTrash: (title) => i18n.sprintf(i18n.__("Its standing \"%s\" goes to the trash.", "sports-leagues"), title),
			deleteGroup: i18n.__("Delete Group", "sports-leagues"),
			/** translators: %s: group or round ID. */
			idN: (id) => i18n.sprintf(i18n.__("ID %s", "sports-leagues"), id),
			noTeams: i18n.__("No teams yet", "sports-leagues"),
			/** translators: %s: team ID. */
			unknownTeam: (id) => i18n.sprintf(i18n.__("Team #%s", "sports-leagues"), id),
			addStanding: i18n.__("Add Standing", "sports-leagues"),
			standing: i18n.__("Standing", "sports-leagues"),
			close: i18n.__("Close", "sports-leagues"),
			ok: i18n.__("OK", "sports-leagues"),
			cancel: i18n.__("Cancel", "sports-leagues"),
			/** translators: 1: stage title, 2: number of games. */
			stageHasGames: (title, n) => i18n.sprintf(i18n._n("%1$s has %2$s game", "%1$s has %2$s games", n, "sports-leagues"), title, n.toLocaleString()),
			/** translators: %s: number of games. */
			stageHasGamesText: (n) => i18n.sprintf(i18n._n("A stage with games can't be deleted. Move or delete its %s game first.", "A stage with games can't be deleted. Move or delete its %s games first.", n, "sports-leagues"), n.toLocaleString()),
			lastStageText: i18n.__("The last stage of a tournament can't be deleted at all.", "sports-leagues"),
			/** translators: %s: number of games. */
			showGames: (n) => i18n.sprintf(i18n._n("Show the %s Game", "Show the %s Games", n, "sports-leagues"), n.toLocaleString()),
			/** translators: %s: stage title. */
			deleteStageQ: (title) => i18n.sprintf(i18n.__("Delete %s?", "sports-leagues"), title),
			deleteStageText: i18n.__("The stage, its groups and their teams are removed. It has no games.", "sports-leagues"),
			/** translators: %s: number of standings. */
			standingsToTrash: (n) => i18n.sprintf(i18n._n("Its %s standing goes to the trash.", "Its %s standings go to the trash.", n, "sports-leagues"), n.toLocaleString()),
			nothingUntilSave: i18n.__("Nothing is deleted until you click Save Tournament.", "sports-leagues"),
			conferencesTitle: i18n.__("Conferences and Divisions", "sports-leagues"),
			addConference: i18n.__("Add Conference", "sports-leagues"),
			noConferences: i18n.__("No conferences yet. A standing can split its table into conferences and divisions.", "sports-leagues"),
			conferenceName: i18n.__("Conference name", "sports-leagues"),
			/** translators: %s: conference number. */
			conferenceN: (n) => i18n.sprintf(i18n.__("Conference %s", "sports-leagues"), n),
			divisionName: i18n.__("Division name", "sports-leagues"),
			addDivision: i18n.__("Add Division", "sports-leagues"),
			/** translators: %s: division name. */
			removeDivision: (name) => i18n.sprintf(i18n.__("Remove %s", "sports-leagues"), name),
			deleteConference: i18n.__("Delete conference", "sports-leagues"),
			/** translators: %s: conference name. */
			deleteConferenceL: (name) => i18n.sprintf(i18n.__("Delete %s", "sports-leagues"), name),
			dragConference: i18n.__("Drag to reorder: standings show the conferences in this order.", "sports-leagues"),
			confDuplicate: i18n.__("Another conference has this name. Standings tell conferences apart by name.", "sports-leagues"),
			/** translators: %s: the conference's saved name. */
			confRenamed: (name) => i18n.sprintf(i18n.__("Standings placed their teams in \"%s\". After saving, place them again in each standing.", "sports-leagues"), name),
			confFoot: i18n.__("Each standing places its teams into these.", "sports-leagues"),
			confFootStage: i18n.__("A stage can keep its own list: Conferences at the bottom of the stage.", "sports-leagues"),
			conferences: i18n.__("Conferences", "sports-leagues"),
			/** translators: %s: comma-separated conference names. */
			confSameUses: (names) => i18n.sprintf(i18n.__("Same as the tournament: %s.", "sports-leagues"), names),
			confSameNone: i18n.__("Same as the tournament, which has none yet.", "sports-leagues"),
			editInDetails: i18n.__("Edit in Details", "sports-leagues"),
			confUseOwn: i18n.__("Use Own List", "sports-leagues"),
			confOwnNote: i18n.__("This stage's own list. Its standings use it instead of the tournament's.", "sports-leagues"),
			confUseSame: i18n.__("Use the Tournament's List", "sports-leagues")
		};
	}
	// src/vue/admin-tournament/AppTournament.vue
	var _hoisted_1 = ["src"];
	var _hoisted_2 = { class: "sl-te-hd-t" };
	var _hoisted_3 = { class: "sl-te-hd-n" };
	var _hoisted_4 = { class: "sl-te-hd-title" };
	var _hoisted_5 = { class: "sl-te-hd-m" };
	var _hoisted_6 = { class: "sl-te-bar-r" };
	var _hoisted_7 = ["aria-expanded"];
	var _hoisted_8 = ["href"];
	var _hoisted_9 = ["disabled"];
	var _hoisted_10 = { class: "sl-tr-stages" };
	var _hoisted_11 = ["aria-label"];
	var _hoisted_12 = [
		"id",
		"aria-selected",
		"aria-controls",
		"onClick"
	];
	var _hoisted_13 = ["title"];
	var _hoisted_14 = { class: "sl-tr-tab-i" };
	var _hoisted_15 = { class: "sl-tr-tab-t" };
	var _hoisted_16 = { class: "sl-tr-tab-c" };
	var _hoisted_17 = {
		key: 0,
		class: "sl-te-card"
	};
	var _hoisted_18 = { class: "sl-te-cb" };
	var _hoisted_19 = { class: "sl-te-empty-l" };
	var _hoisted_20 = {
		key: 0,
		class: "sl-tr-foot"
	};
	var _hoisted_21 = ["href"];
	var _hoisted_22 = { key: 1 };
	var _hoisted_23 = ["href"];
	var _hoisted_24 = ["onClick"];
	var _hoisted_25 = ["onClick"];
	var _hoisted_26 = ["value"];
	var _hoisted_27 = ["value"];
	var _hoisted_28 = ["value"];
	var _hoisted_29 = ["value"];
	var _hoisted_30 = ["value"];
	var _hoisted_31 = ["value"];
	var _hoisted_32 = ["value"];
	var _hoisted_33 = ["value"];
	var _hoisted_34 = ["value"];
	var _hoisted_35 = ["value"];
	var _sfc_main = {
		__name: "AppTournament",
		setup(__props) {
			const s = getTournamentStrings();
			state.stages.forEach(keepThirdLast);
			const saving = (0, vue.ref)(false);
			const stagesInput = (0, vue.ref)(null);
			const confInput = (0, vue.ref)(null);
			const dlg = (0, vue.ref)(null);
			const errors = (0, vue.reactive)({
				title: false,
				league: false,
				season: false
			});
			const cardRefs = {};
			const headerEl = (0, vue.ref)(null);
			const headerHeight = (0, vue.ref)(76);
			let headerObserver = null;
			const headerLogo = (0, vue.computed)(() => state.logo.url || state.logoSmall.url);
			const status = (0, vue.computed)(dateStatus);
			const summary = (0, vue.computed)(() => {
				const from = state.dateFrom ? formatDate(state.dateFrom) : "";
				const to = state.dateTo ? formatDate(state.dateTo) : "";
				const games = state.stages.reduce((sum, stage) => sum + (Number(stage.gameCount) || 0), 0);
				const confs = payload.isPremium ? state.conferences.filter((conference) => conference.name.trim()).length : 0;
				let dates = "";
				if (from && to) dates = s.dateRange(from, to);
				else if (from) dates = s.dateFrom(from);
				else if (to) dates = s.dateTo(to);
				return [
					leagueName(state.leagueId),
					seasonTitle(state.seasonId),
					dates,
					confs ? s.conferencesN(confs) : "",
					s.stagesN(state.stages.length),
					games ? s.gamesN(games) : s.noGamesYet
				].filter(Boolean).join(" · ");
			});
			const cardStages = (0, vue.computed)(() => state.cardOrder.map(stageById).filter(Boolean));
			function setCardRef(id, el) {
				if (el) cardRefs[id] = el;
				else delete cardRefs[id];
			}
			function onAddStage() {
				const stage = addStage(s.stageN(state.stages.length + 1));
				(0, vue.nextTick)(() => cardRefs[stage.stageId]?.startRename());
			}
			function askDelete(stage) {
				dlg.value = { stage };
			}
			const dlgTitle = (0, vue.computed)(() => {
				if (!dlg.value) return "";
				const stage = dlg.value.stage;
				const title = stage.stageTitle || s.stageN(state.stages.indexOf(stage) + 1);
				return stage.gameCount ? s.stageHasGames(title, stage.gameCount) : s.deleteStageQ(title);
			});
			const dlgStandings = (0, vue.computed)(() => dlg.value ? stageGroups(dlg.value.stage).filter((group) => group.standingId).length : 0);
			function confirmDelete() {
				const stage = dlg.value?.stage;
				dlg.value = null;
				if (stage && !stage.gameCount) removeStage(stage);
			}
			(0, vue.watch)(() => state.logo.id, (id) => {
				const input = document.getElementById("_thumbnail_id");
				if (input) input.value = id ? String(id) : "-1";
			});
			let submitting = false;
			const snapshot = () => JSON.stringify([
				state.title,
				state.subtitle,
				state.dateFrom,
				state.dateTo,
				state.leagueId,
				state.seasonId,
				state.logo.id,
				state.logoSmall.id,
				state.logoSmall.url,
				state.stages,
				state.removed,
				state.conferences
			], (key, value) => "nextIdGroup" === key || "nextIdRound" === key ? void 0 : value);
			const loaded = (0, vue.ref)("");
			const textDirty = (0, vue.reactive)({});
			const dirty = (0, vue.computed)(() => !!loaded.value && snapshot() !== loaded.value || Object.values(textDirty).some(Boolean));
			function onTextChange(stageId, changed) {
				textDirty[stageId] = changed;
			}
			function validate() {
				errors.title = !state.title.trim();
				errors.league = !state.leagueId;
				errors.season = !state.seasonId;
				return !(errors.title || errors.league || errors.season);
			}
			function collectPageText() {
				window.tinymce?.triggerSave();
				state.stages.forEach((stage) => {
					const textarea = document.getElementById("sl-tr-text-" + stageKey(stage));
					if (textarea) stage.pageText = textarea.value;
				});
			}
			function onSubmit(event) {
				if (isNew) {
					submitting = true;
					saving.value = true;
					return;
				}
				if (!validate()) {
					event.preventDefault();
					openDetails();
					return;
				}
				collectPageText();
				if (stagesInput.value) stagesInput.value.value = JSON.stringify(state.stages);
				if (confInput.value) confInput.value.value = JSON.stringify(state.conferences);
				submitting = true;
				saving.value = true;
			}
			function warnUnsaved(event) {
				if (dirty.value && !submitting) {
					event.preventDefault();
					event.returnValue = "";
				}
			}
			(0, vue.watch)(() => [
				state.title,
				state.leagueId,
				state.seasonId
			], () => {
				if (errors.title || errors.league || errors.season) validate();
			});
			(0, vue.onMounted)(() => {
				document.body.classList.add("sl-te-active");
				if (headerEl.value && window.ResizeObserver) {
					headerObserver = new ResizeObserver(() => {
						headerHeight.value = Math.round(headerEl.value.getBoundingClientRect().height);
					});
					headerObserver.observe(headerEl.value);
				}
				if (!isNew && (!state.leagueId || !state.seasonId || !state.title.trim())) state.detailsOpen = true;
				document.getElementById("post")?.addEventListener("submit", onSubmit);
				window.addEventListener("beforeunload", warnUnsaved);
				loaded.value = snapshot();
			});
			(0, vue.onBeforeUnmount)(() => {
				headerObserver?.disconnect();
				document.getElementById("post")?.removeEventListener("submit", onSubmit);
				window.removeEventListener("beforeunload", warnUnsaved);
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					class: "sl-te sl-tr",
					style: (0, vue.normalizeStyle)({ "--sl-te-hd-h": headerHeight.value + "px" })
				}, [(0, vue.unref)(isNew) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$15, {
					key: 0,
					s: (0, vue.unref)(s),
					submitting: saving.value
				}, null, 8, ["s", "submitting"])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [
					(0, vue.createElementVNode)("div", {
						ref_key: "headerEl",
						ref: headerEl,
						class: "sl-te-hd sl-tr-hd"
					}, [
						(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-tr-hd-logo", { "is-empty": !headerLogo.value }]) }, [headerLogo.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: headerLogo.value,
							alt: ""
						}, null, 8, _hoisted_1)) : ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$16, {
							key: 1,
							name: "tournament",
							size: 28
						}))], 2),
						(0, vue.createElementVNode)("div", _hoisted_2, [(0, vue.createElementVNode)("div", _hoisted_3, [(0, vue.createElementVNode)("span", _hoisted_4, (0, vue.toDisplayString)((0, vue.unref)(state).title || (0, vue.unref)(s).tournament), 1), status.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 0,
							class: (0, vue.normalizeClass)([
								"sl-te-badge",
								"sl-tr-badge",
								"is-" + status.value
							])
						}, (0, vue.toDisplayString)((0, vue.unref)(s)[status.value]), 3)) : (0, vue.createCommentVNode)("", true)]), (0, vue.createElementVNode)("div", _hoisted_5, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(summary.value), 1)])]),
						(0, vue.createElementVNode)("div", _hoisted_6, [
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: (0, vue.normalizeClass)([
									"button",
									"sl-tr-det-t",
									{ active: (0, vue.unref)(state).detailsOpen }
								]),
								"aria-controls": "sl-tr-details",
								"aria-expanded": (0, vue.unref)(state).detailsOpen ? "true" : "false",
								onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(state).detailsOpen = !(0, vue.unref)(state).detailsOpen)
							}, [(0, vue.createElementVNode)("span", {
								class: (0, vue.normalizeClass)(["dashicons", (0, vue.unref)(state).detailsOpen ? "dashicons-arrow-up-alt2" : "dashicons-edit"]),
								"aria-hidden": "true"
							}, null, 2), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(state).detailsOpen ? (0, vue.unref)(s).hideDetails : (0, vue.unref)(s).editDetails), 1)], 10, _hoisted_7),
							(0, vue.unref)(payload).viewUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
								class: "sl-te-vline",
								"aria-hidden": "true"
							}, null, -1)), (0, vue.createElementVNode)("a", {
								href: (0, vue.unref)(payload).viewUrl,
								target: "_blank"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).viewTournament), 9, _hoisted_8)], 64)) : (0, vue.createCommentVNode)("", true),
							_cache[5] || (_cache[5] = (0, vue.createElementVNode)("span", {
								class: "sl-te-vline",
								"aria-hidden": "true"
							}, null, -1)),
							(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-te-save", { "is-saved": !dirty.value }]) }, [_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", {
								class: "sl-te-dot",
								"aria-hidden": "true"
							}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(dirty.value ? (0, vue.unref)(s).unsaved : (0, vue.unref)(s).allSaved), 1)], 2),
							(0, vue.createElementVNode)("button", {
								type: "submit",
								class: "button button-primary",
								disabled: saving.value
							}, (0, vue.toDisplayString)(saving.value ? (0, vue.unref)(s).saving : (0, vue.unref)(s).saveTournament), 9, _hoisted_9)
						])
					], 512),
					(0, vue.withDirectives)((0, vue.createVNode)(_sfc_main$13, {
						s: (0, vue.unref)(s),
						errors
					}, null, 8, ["s", "errors"]), [[vue.vShow, (0, vue.unref)(state).detailsOpen]]),
					(0, vue.createElementVNode)("div", _hoisted_10, [
						(0, vue.createElementVNode)("div", {
							class: "sl-tr-tabs",
							role: "tablist",
							"aria-label": (0, vue.unref)(s).stages
						}, [(0, vue.createVNode)((0, vue.unref)(lo), {
							modelValue: (0, vue.unref)(state).stages,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(state).stages = $event),
							class: "sl-tr-tabs-l",
							role: "presentation",
							handle: ".sl-tr-grip",
							animation: 150,
							"force-fallback": true
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(state).stages, (stage) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									id: "sl-tr-tab-" + (0, vue.unref)(stageKey)(stage),
									key: stage.stageId,
									type: "button",
									role: "tab",
									class: (0, vue.normalizeClass)(["sl-tr-tab", { "is-on": stage.stageId === (0, vue.unref)(state).activeId }]),
									"aria-selected": stage.stageId === (0, vue.unref)(state).activeId ? "true" : "false",
									"aria-controls": "sl-tr-stage-" + (0, vue.unref)(stageKey)(stage),
									onClick: ($event) => (0, vue.unref)(state).activeId = stage.stageId
								}, [
									(0, vue.createElementVNode)("span", {
										class: "sl-tr-grip",
										title: (0, vue.unref)(s).dragToReorder,
										"aria-hidden": "true"
									}, [..._cache[6] || (_cache[6] = [(0, vue.createElementVNode)("svg", {
										width: "8",
										height: "14",
										viewBox: "0 0 8 14"
									}, [
										(0, vue.createElementVNode)("circle", {
											cx: "2",
											cy: "2",
											r: "1.3",
											fill: "currentColor"
										}),
										(0, vue.createElementVNode)("circle", {
											cx: "6",
											cy: "2",
											r: "1.3",
											fill: "currentColor"
										}),
										(0, vue.createElementVNode)("circle", {
											cx: "2",
											cy: "7",
											r: "1.3",
											fill: "currentColor"
										}),
										(0, vue.createElementVNode)("circle", {
											cx: "6",
											cy: "7",
											r: "1.3",
											fill: "currentColor"
										}),
										(0, vue.createElementVNode)("circle", {
											cx: "2",
											cy: "12",
											r: "1.3",
											fill: "currentColor"
										}),
										(0, vue.createElementVNode)("circle", {
											cx: "6",
											cy: "12",
											r: "1.3",
											fill: "currentColor"
										})
									], -1)])], 8, _hoisted_13),
									(0, vue.createElementVNode)("span", _hoisted_14, [(0, vue.createVNode)(_sfc_main$16, {
										name: "knockout" === stage.stageSystem ? "tournament" : "groups",
										size: 20
									}, null, 8, ["name"])]),
									(0, vue.createElementVNode)("span", _hoisted_15, (0, vue.toDisplayString)(stage.stageTitle || (0, vue.unref)(s).stageN((0, vue.unref)(state).stages.indexOf(stage) + 1)), 1),
									(0, vue.createElementVNode)("span", _hoisted_16, (0, vue.toDisplayString)(stage.gameCount ? (0, vue.unref)(s).gamesN(stage.gameCount) : (0, vue.unref)(s).noGamesYet), 1)
								], 10, _hoisted_12);
							}), 128))]),
							_: 1
						}, 8, ["modelValue"]), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-tr-tab sl-tr-tab-add",
							onClick: onAddStage
						}, [_cache[7] || (_cache[7] = (0, vue.createElementVNode)("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"aria-hidden": "true",
							focusable: "false"
						}, [(0, vue.createElementVNode)("path", { d: "M12 5v14M5 12h14" })], -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).addStage), 1)])], 8, _hoisted_11),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(cardStages.value, (stage) => {
							return (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$1, {
								ref_for: true,
								ref: (el) => setCardRef(stage.stageId, el),
								key: stage.stageId,
								stage,
								s: (0, vue.unref)(s),
								onDelete: askDelete,
								onTextChange
							}, null, 8, ["stage", "s"])), [[vue.vShow, stage.stageId === (0, vue.unref)(state).activeId]]);
						}), 128)),
						!(0, vue.unref)(state).stages.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_17, [(0, vue.createElementVNode)("div", _hoisted_18, [(0, vue.createElementVNode)("p", _hoisted_19, (0, vue.toDisplayString)((0, vue.unref)(s).noStages), 1)])])) : (0, vue.createCommentVNode)("", true)
					]),
					(0, vue.unref)(payload).trashUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_20, [(0, vue.createElementVNode)("a", {
						href: (0, vue.unref)(payload).trashUrl,
						class: "sl-tr-trash"
					}, (0, vue.toDisplayString)((0, vue.unref)(s).moveToTrash), 9, _hoisted_21)])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createVNode)(_sfc_main$8, {
						open: !!dlg.value,
						title: dlgTitle.value,
						"close-label": (0, vue.unref)(s).close,
						onClose: _cache[2] || (_cache[2] = ($event) => dlg.value = null)
					}, {
						foot: (0, vue.withCtx)(({ close }) => [dlg.value && dlg.value.stage.gameCount ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("a", {
							href: (0, vue.unref)(payload).adminUrls.gamesList + "&_sl_stage_id=" + dlg.value.stage.stageId,
							class: "button"
						}, (0, vue.toDisplayString)((0, vue.unref)(s).showGames(dlg.value.stage.gameCount)), 9, _hoisted_23), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							onClick: close
						}, (0, vue.toDisplayString)((0, vue.unref)(s).ok), 9, _hoisted_24)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: close
						}, (0, vue.toDisplayString)((0, vue.unref)(s).cancel), 9, _hoisted_25), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary sl-tr-btn-del",
							onClick: confirmDelete
						}, (0, vue.toDisplayString)((0, vue.unref)(s).deleteStage), 1)], 64))]),
						default: (0, vue.withCtx)(() => [dlg.value && dlg.value.stage.gameCount ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(s).stageHasGamesText(dlg.value.stage.gameCount)), 1), (0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(s).lastStageText), 1)], 64)) : dlg.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_22, [
							(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).deleteStageText) + " ", 1),
							dlgStandings.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).standingsToTrash(dlgStandings.value)), 1)], 64)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(s).nothingUntilSave), 1)
						])) : (0, vue.createCommentVNode)("", true)]),
						_: 1
					}, 8, [
						"open",
						"title",
						"close-label"
					]),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_subtitle",
						value: (0, vue.unref)(state).subtitle
					}, null, 8, _hoisted_26),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_date_from",
						value: (0, vue.unref)(state).dateFrom
					}, null, 8, _hoisted_27),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_date_to",
						value: (0, vue.unref)(state).dateTo
					}, null, 8, _hoisted_28),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_logo_small",
						value: (0, vue.unref)(state).logoSmall.url
					}, null, 8, _hoisted_29),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_logo_small_id",
						value: (0, vue.unref)(state).logoSmall.id || ""
					}, null, 8, _hoisted_30),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_league_id",
						value: (0, vue.unref)(state).leagueId || ""
					}, null, 8, _hoisted_31),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_season_id",
						value: (0, vue.unref)(state).seasonId || ""
					}, null, 8, _hoisted_32),
					(0, vue.createElementVNode)("input", {
						ref_key: "stagesInput",
						ref: stagesInput,
						type: "hidden",
						name: "_sl_stages_data",
						value: ""
					}, null, 512),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_stages_removed",
						value: (0, vue.unref)(state).removed.join("|")
					}, null, 8, _hoisted_33),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_stages_added",
						value: (0, vue.unref)(state).added.join("|")
					}, null, 8, _hoisted_34),
					(0, vue.unref)(payload).isPremium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
						key: 1,
						ref_key: "confInput",
						ref: confInput,
						type: "hidden",
						name: "_sl_pro_conf",
						value: ""
					}, null, 512)) : (0, vue.createCommentVNode)("", true)
				], 64)), (0, vue.createElementVNode)("input", {
					type: "hidden",
					name: "post_title",
					value: (0, vue.unref)(state).title
				}, null, 8, _hoisted_35)], 4);
			};
		}
	};
	// src/vue/admin-tournament/main.js
	window.addEventListener("DOMContentLoaded", () => {
		if (document.getElementById("sl-app-tournament") && window._slTournament) (0, vue.createApp)(_sfc_main).mount("#sl-app-tournament");
	});
});
})();
