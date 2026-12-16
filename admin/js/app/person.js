(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = "@keyframes spinning{0%{transform:rotate(0)}to{transform:rotate(2turn)}}fieldset[disabled] .multiselect{pointer-events:none}.multiselect__spinner{background:#fff;width:40px;height:38px;display:block;position:absolute;top:1px;right:1px}.multiselect__spinner:after,.multiselect__spinner:before{content:\"\";border:2px solid #0000;border-top-color:#41b883;border-radius:100%;width:16px;height:16px;margin:-8px 0 0 -8px;animation:2.4s cubic-bezier(.41,.26,.2,.62) infinite spinning;position:absolute;top:50%;left:50%;box-shadow:0 0 0 1px #0000}.multiselect__spinner:after{animation:2.4s cubic-bezier(.51,.09,.21,.8) spinning}.multiselect__loading-enter-active{opacity:1;transition:opacity .4s ease-in-out}.multiselect__loading-leave-active{transition:opacity .4s ease-in-out}.multiselect__loading-enter,.multiselect__loading-leave-active{opacity:0}.multiselect,.multiselect__input,.multiselect__single{touch-action:manipulation;font-family:inherit;font-size:16px}.multiselect{box-sizing:content-box;text-align:left;color:#35495e;width:100%;min-height:40px;display:block;position:relative}.multiselect *{box-sizing:border-box}.multiselect:focus{outline:0}.multiselect--disabled{pointer-events:none;opacity:.6;background:#ededed}.multiselect--active{z-index:50}.multiselect--active:not(.multiselect--above) .multiselect__current,.multiselect--active:not(.multiselect--above) .multiselect__input,.multiselect--active:not(.multiselect--above) .multiselect__tags{border-bottom-right-radius:0;border-bottom-left-radius:0}.multiselect--active .multiselect__select{transform:rotate(180deg)}.multiselect--above.multiselect--active .multiselect__current,.multiselect--above.multiselect--active .multiselect__input,.multiselect--above.multiselect--active .multiselect__tags{border-top-left-radius:0;border-top-right-radius:0}.multiselect__input{margin-bottom:8px;padding:0 0 0 5px}.multiselect__input,.multiselect__single{box-sizing:border-box;vertical-align:top;background:#fff;border:0;border-radius:5px;width:100%;min-height:20px;line-height:20px;transition:border .1s;display:inline-block;position:relative}.multiselect__input::placeholder{color:#35495e}.multiselect__tag~.multiselect__input,.multiselect__tag~.multiselect__single{width:auto}.multiselect__input:hover,.multiselect__single:hover{border-color:#cfcfcf}.multiselect__input:focus,.multiselect__single:focus{border-color:#a8a8a8;outline:0}.multiselect__single{margin-bottom:8px;padding:0 0 0 5px}.multiselect__tags-wrap{display:inline}.multiselect__tags{background:#fff;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 40px 0 8px;font-size:14px;display:block}.multiselect__tag{color:#fff;white-space:nowrap;text-overflow:ellipsis;background:#41b883;border-radius:5px;max-width:100%;margin-bottom:5px;margin-right:10px;padding:4px 26px 4px 10px;line-height:1;display:inline-block;position:relative;overflow:hidden}.multiselect__tag-icon{cursor:pointer;font-weight:700;font-style:initial;text-align:center;border-radius:5px;width:22px;margin-left:7px;line-height:22px;transition:all .2s;position:absolute;top:0;bottom:0;right:0}.multiselect__tag-icon:after{content:\"×\";color:#266d4d;font-size:14px}.multiselect__tag-icon:focus:after,.multiselect__tag-icon:hover:after{color:#fff}.multiselect__current,.multiselect__select{box-sizing:border-box;cursor:pointer;margin:0;line-height:16px;text-decoration:none;display:block}.multiselect__current{white-space:nowrap;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 30px 0 12px;overflow:hidden}.multiselect__select{text-align:center;width:40px;height:38px;padding:4px 8px;transition:transform .2s;position:absolute;top:1px;right:1px}.multiselect__select:before{color:#999;content:\"\";border:5px solid #0000;border-top-color:#999;border-bottom-width:0;margin-top:4px;position:relative;top:65%;right:0}.multiselect__placeholder{color:#adadad;margin-bottom:10px;padding-top:2px;display:inline-block}.multiselect--active .multiselect__placeholder{display:none}.multiselect__content-wrapper{z-index:50;-webkit-overflow-scrolling:touch;background:#fff;border:1px solid #e8e8e8;border-top:none;border-bottom-right-radius:5px;border-bottom-left-radius:5px;width:100%;max-height:240px;display:block;position:absolute;overflow:auto}.multiselect__content{vertical-align:top;min-width:100%;margin:0;padding:0;list-style:none;display:inline-block}.multiselect--above .multiselect__content-wrapper{border-top:1px solid #e8e8e8;border-bottom:none;border-radius:5px 5px 0 0;bottom:100%}.multiselect__content::-webkit-scrollbar{display:none}.multiselect__element{display:block}.multiselect__option{text-transform:none;vertical-align:middle;cursor:pointer;white-space:nowrap;min-height:40px;padding:12px;line-height:16px;text-decoration:none;display:block;position:relative}.multiselect__option:after{padding-left:20px;padding-right:12px;font-size:13px;line-height:40px;position:absolute;top:0;right:0}.multiselect__option--highlight{color:#fff;background:#41b883;outline:0}.multiselect__option--highlight:after{content:attr(data-select);color:#fff;background:#41b883}.multiselect__option--selected{color:#35495e;background:#f3f3f3;font-weight:700}.multiselect__option--selected:after{content:attr(data-selected);color:silver;background:inherit}.multiselect__option--selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect--disabled .multiselect__current,.multiselect--disabled .multiselect__select{color:#a6a6a6;background:#ededed}.multiselect__option--disabled{cursor:text;pointer-events:none;color:#a6a6a6!important;background:#ededed!important}.multiselect__option--group{color:#35495e;background:#ededed}.multiselect__option--group.multiselect__option--highlight{color:#fff;background:#35495e}.multiselect__option--group.multiselect__option--highlight:after{background:#35495e}.multiselect__option--disabled.multiselect__option--highlight{background:#dedede}.multiselect__option--group-selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--group-selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect-enter-active,.multiselect-leave-active{transition:all .15s}.multiselect-enter,.multiselect-leave-active{opacity:0}.multiselect__strong{vertical-align:top;margin-bottom:8px;line-height:20px;display:inline-block}[dir=rtl] .multiselect{text-align:right}[dir=rtl] .multiselect__select{left:1px;right:auto}[dir=rtl] .multiselect__tags{padding:8px 8px 0 40px}[dir=rtl] .multiselect__content{text-align:right}[dir=rtl] .multiselect__option:after{left:0;right:auto}[dir=rtl] .multiselect__clear{left:12px;right:auto}[dir=rtl] .multiselect__spinner{left:1px;right:auto}\n/*$vite$:1*/";
	document.head.appendChild(__vite_style__);
	// src/vue/helpers/sectionNav.js
	/**
	* Section nav of the editors (game + team, `sl-te-secs`): a click's smooth scroll without a blinking
	* highlight, and the pill strip's sideways scroll + arrows at 782px and below (0.15.0, after board 7e).
	*
	* The host keeps its own "current section" rule in its scroll handler and returns early while
	* `isNavPaused()` is true.
	*/
	/**
	* The header sticks above 782px (`_team-editor.scss`, `_game-editor.scss`). Below it the header sits
	* in the page flow, so a compact header would move the content up by the header's height.
	*/
	var stickyHeader = window.matchMedia("(min-width: 783px)");
	// src/vue/helpers/compactHeader.js
	/**
	* Compact sticky header of the rebuilt editors (game, team, person, venue, standing; 0.15.0).
	*
	* The switch points count from where the header starts to stick, not from the page top: a fixed
	* `scrollY > 200` collapsed it the moment it stuck below WP's title and notices, which hid the game's
	* score and date (FL-BUG-470, 2 FL customer reports; the same thresholds were in SL).
	* The gap between them grows with the height the header loses: Chrome / Firefox scroll anchoring moves
	* the page by that height on each switch, and a narrower gap flipped the header back and forth.
	* Only where the header sticks (783px+): below that it sits in the page flow.
	*/
	var COMPACT_AFTER = 300;
	var EXPAND_BELOW = 100;
	var ADMIN_BAR = 32;
	var MINI_HEIGHT = 56;
	/**
	* @param {Function} getHeader Returns the header element.
	* @returns {object} compact (ref), expand() - open the full header where you are, update() - call on scroll,
	*                   noteHeight( px ) - call from the header's ResizeObserver.
	*/
	function useCompactHeader(getHeader) {
		const compact = (0, vue.ref)(false);
		let expandedAt = null;
		let fullHeight = 0;
		let miniHeight = 0;
		function stickStart() {
			const header = getHeader();
			if (!header?.parentElement) return 0;
			const above = header.previousElementSibling;
			return (above ? above.getBoundingClientRect().bottom : header.parentElement.getBoundingClientRect().top) + window.scrollY - ADMIN_BAR;
		}
		function update() {
			const past = window.scrollY - stickStart();
			if (!stickyHeader.matches || past < EXPAND_BELOW) {
				compact.value = false;
				expandedAt = null;
				return;
			}
			if (compact.value) return;
			if (null !== expandedAt) expandedAt = Math.min(expandedAt, window.scrollY);
			const lost = Math.max(0, fullHeight - (miniHeight || MINI_HEIGHT));
			if (past > Math.max(COMPACT_AFTER, EXPAND_BELOW + lost + 100) && (null === expandedAt || window.scrollY > expandedAt + COMPACT_AFTER)) {
				compact.value = true;
				expandedAt = null;
			}
		}
		function expand() {
			compact.value = false;
			expandedAt = Infinity;
		}
		function noteHeight(height) {
			if (!height) return;
			if (compact.value) miniHeight = height;
			else fullHeight = height;
		}
		return {
			compact,
			expand,
			update,
			noteHeight
		};
	}
	// src/vue/components/AppFlag.vue
	var _hoisted_1$11 = ["width", "height"];
	var _hoisted_2$10 = ["href"];
	var _sfc_main$10 = {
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
			const flags = window.sl_admin_flags || {
				sprite_url: "",
				symbols: []
			};
			const getFlagSymbol = (code) => {
				if ([
					"__Africa",
					"__Asia",
					"__NC_America",
					"__Oceania",
					"__South_America"
				].includes(code)) return "--world";
				const symbol = code.replaceAll("_", "-").toLowerCase();
				return flags.symbols.includes(symbol) ? symbol : "xx";
			};
			const href = (0, vue.computed)(() => {
				if (!props.code || !flags.sprite_url) return "";
				return flags.sprite_url + "#sl-flag--" + getFlagSymbol(props.code);
			});
			return (_ctx, _cache) => {
				return href.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", {
					key: 0,
					class: "align-middle flex-shrink-0",
					width: __props.size,
					height: __props.size,
					"aria-hidden": "true"
				}, [(0, vue.createElementVNode)("use", { href: href.value }, null, 8, _hoisted_2$10)], 8, _hoisted_1$11)) : (0, vue.createCommentVNode)("", true);
			};
		}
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
	var _hoisted_1$10 = [
		"tabindex",
		"aria-expanded",
		"aria-owns",
		"aria-activedescendant"
	];
	var _hoisted_2$9 = {
		ref: "tags",
		class: "multiselect__tags"
	};
	var _hoisted_3$7 = { class: "multiselect__tags-wrap" };
	var _hoisted_4$7 = ["textContent"];
	var _hoisted_5$7 = ["onKeydown", "onMousedown"];
	var _hoisted_6$7 = ["textContent"];
	var _hoisted_7$7 = { class: "multiselect__spinner" };
	var _hoisted_8$7 = [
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
	var _hoisted_9$7 = ["id", "aria-multiselectable"];
	var _hoisted_10$7 = { key: 0 };
	var _hoisted_11$7 = { class: "multiselect__option" };
	var _hoisted_12$7 = [
		"aria-selected",
		"id",
		"role"
	];
	var _hoisted_13$7 = [
		"onClick",
		"onMouseenter",
		"data-select",
		"data-selected",
		"data-deselect"
	];
	var _hoisted_14$7 = [
		"data-select",
		"data-deselect",
		"onMouseenter",
		"onMousedown"
	];
	var _hoisted_15$5 = { class: "multiselect__option" };
	var _hoisted_16$5 = { class: "multiselect__option" };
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
			(0, vue.createElementVNode)("div", _hoisted_2$9, [
				(0, vue.renderSlot)(_ctx.$slots, "selection", {
					search: _ctx.search,
					remove: _ctx.removeElement,
					values: $options.visibleValues,
					isOpen: _ctx.isOpen
				}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_3$7, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)($options.visibleValues, (option, index) => {
					return (0, vue.renderSlot)(_ctx.$slots, "tag", {
						option,
						search: _ctx.search,
						remove: _ctx.removeElement
					}, () => [((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						class: "multiselect__tag",
						key: index,
						onMousedown: _cache[1] || (_cache[1] = (0, vue.withModifiers)(() => {}, ["prevent"]))
					}, [(0, vue.createElementVNode)("span", { textContent: (0, vue.toDisplayString)(_ctx.getOptionLabel(option)) }, null, 8, _hoisted_4$7), (0, vue.createElementVNode)("i", {
						tabindex: "1",
						onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]), ["enter"]),
						onMousedown: (0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]),
						class: "multiselect__tag-icon"
					}, null, 40, _hoisted_5$7)], 32))]);
				}), 256))], 512), [[vue.vShow, $options.visibleValues.length > 0]]), _ctx.internalValue && _ctx.internalValue.length > $props.limit ? (0, vue.renderSlot)(_ctx.$slots, "limit", { key: 0 }, () => [(0, vue.createElementVNode)("strong", {
					class: "multiselect__strong",
					textContent: (0, vue.toDisplayString)($props.limitText(_ctx.internalValue.length - $props.limit))
				}, null, 8, _hoisted_6$7)]) : (0, vue.createCommentVNode)("v-if", true)]),
				(0, vue.createVNode)(vue.Transition, { name: "multiselect__loading" }, {
					default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "loading", {}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_7$7, null, 512), [[vue.vShow, $props.loading]])])]),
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
				}, null, 44, _hoisted_8$7)) : (0, vue.createCommentVNode)("v-if", true),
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
					_ctx.multiple && _ctx.max === _ctx.internalValue.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("li", _hoisted_10$7, [(0, vue.createElementVNode)("span", _hoisted_11$7, [(0, vue.renderSlot)(_ctx.$slots, "maxElements", {}, () => [(0, vue.createTextVNode)("Maximum of " + (0, vue.toDisplayString)(_ctx.max) + " options selected. First remove a selected option to select another.", 1)])])])) : (0, vue.createCommentVNode)("v-if", true),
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
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_13$7)) : (0, vue.createCommentVNode)("v-if", true), option && (option.$isLabel || option.$isDisabled) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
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
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_14$7)) : (0, vue.createCommentVNode)("v-if", true)], 8, _hoisted_12$7);
					}), 128)) : (0, vue.createCommentVNode)("v-if", true),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_15$5, [(0, vue.renderSlot)(_ctx.$slots, "noResult", { search: _ctx.search }, () => [_cache[20] || (_cache[20] = (0, vue.createTextVNode)("No elements found. Consider changing the search query."))])])], 512), [[vue.vShow, $props.showNoResults && _ctx.filteredOptions.length === 0 && _ctx.search && !$props.loading]]),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_16$5, [(0, vue.renderSlot)(_ctx.$slots, "noOptions", {}, () => [_cache[21] || (_cache[21] = (0, vue.createTextVNode)("List is empty."))])])], 512), [[vue.vShow, $props.showNoOptions && _ctx.filteredOptions.length === 0 && !_ctx.search && !$props.loading]]),
					(0, vue.renderSlot)(_ctx.$slots, "afterList")
				], 12, _hoisted_9$7)], 38)) : (0, vue.createCommentVNode)("v-if", true)]),
				_: 3
			})], 8, ["to", "disabled"]))
		], 42, _hoisted_1$10);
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
	var _hoisted_1$9 = ["width", "height"];
	var _hoisted_2$8 = ["d"];
	var _sfc_main$9 = {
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
				}, [(0, vue.createElementVNode)("path", { d: path.value }, null, 8, _hoisted_2$8)], 8, _hoisted_1$9);
			};
		}
	};
	// src/vue/admin-person/store.js
	/**
	* Person editor state, shared by the cards (no Pinia: one screen, one object).
	*
	* `meta` holds every key Sports_Leagues_Person_Editor::get_meta_fields() writes for this kind.
	* Lists and maps post as one JSON string each. The gallery travels as a list of `{ id, url }`:
	* a JS object with numeric keys iterates in key order, so an id => url map would lose the image
	* order. Staff history rows carry a local `uid` for the drag list; it isn't posted.
	*/
	var payload = window._slPerson || {};
	var kind = payload.kind || "player";
	var HISTORY_KEY = "_sl_staff_history_metabox_group";
	var JSON_KEYS = [
		"_sl_nationality",
		"_sl_gallery",
		"_sl_custom_fields",
		HISTORY_KEY
	];
	var historyUid = 0;
	/**
	* A staff history row as the editor holds it: the 4 stored keys as strings + a local uid.
	*
	* @param {object} row
	* @returns {{uid: number, job: string, from: string, to: string, team: string}}
	*/
	function historyRow(row = {}) {
		const text = (value) => null === value || void 0 === value ? "" : String(value);
		return {
			uid: ++historyUid,
			job: text(row.job),
			from: text(row.from),
			to: text(row.to),
			team: text(row.team)
		};
	}
	var EDITOR_KEYS = ["_sl_bio", "_sl_bottom_content"];
	var EXTERNAL_ID_KEY = {
		player: "_sl_player_external_id",
		staff: "_sl_staff_external_id",
		official: "_sl_official_external_id"
	}[kind];
	/**
	* A PHP-stored value as the editor holds it: strings, a list, or a plain object.
	*
	* @param {string} key
	* @param {*}      value
	* @returns {*}
	*/
	function normalize(key, value) {
		if ("_sl_nationality" === key) return Array.isArray(value) ? value.map(String).filter(Boolean) : [];
		if ("_sl_gallery" === key) return Array.isArray(value) ? value.map((image) => ({
			id: Number(image?.id) || 0,
			url: String(image?.url ?? "")
		})) : [];
		if ("_sl_staff_history_metabox_group" === key) return Array.isArray(value) ? value.filter((row) => row && "object" === typeof row).map(historyRow) : [];
		if ("_sl_custom_fields" === key) return value && "object" === typeof value && !Array.isArray(value) ? { ...value } : {};
		return null === value || void 0 === value ? "" : String(value);
	}
	var meta = {};
	Object.entries(payload.meta || {}).forEach(([key, value]) => {
		meta[key] = normalize(key, value);
	});
	var pro = payload.pro && "object" === typeof payload.pro ? (0, vue.reactive)({ code: String(payload.pro.customCode ?? "") }) : null;
	var state = (0, vue.reactive)({
		title: payload.title || "",
		photo: {
			id: payload.photo?.id || 0,
			url: payload.photo?.url || ""
		},
		status: payload.post?.isNew ? "publish" : payload.post?.status || "publish",
		meta,
		dirty: false
	});
	/**
	* The value a key posts. An empty list or map posts '' (the writer deletes the meta).
	*
	* @param {string} key
	* @returns {string}
	*/
	function postedValue(key) {
		const value = state.meta[key];
		if ("_sl_staff_history_metabox_group" === key) return value.length ? JSON.stringify(value.map(({ job, from, to, team }) => ({
			job,
			from,
			to,
			team
		}))) : "";
		if (Array.isArray(value)) return value.length ? JSON.stringify(value) : "";
		if (JSON_KEYS.includes(key)) return Object.keys(value).length ? JSON.stringify(value) : "";
		return value;
	}
	/**
	* Whole years between a `Y-m-d` date and another one (today by default), or null.
	*
	* @param {string} from Y-m-d.
	* @param {string} to   Y-m-d, or '' for today.
	* @returns {number|null}
	*/
	function yearsBetween(from, to = "") {
		const re = /^(\d{4})-(\d{2})-(\d{2})$/;
		const a = re.exec(from || "");
		if (!a) return null;
		let b = re.exec(to || "");
		if (!b) {
			if (to) return null;
			const now = /* @__PURE__ */ new Date();
			b = [
				"",
				String(now.getFullYear()),
				String(now.getMonth() + 1),
				String(now.getDate())
			];
		}
		let years = Number(b[1]) - Number(a[1]);
		if (Number(b[2]) < Number(a[2]) || Number(b[2]) === Number(a[2]) && Number(b[3]) < Number(a[3])) years--;
		return years >= 0 ? years : null;
	}
	// src/vue/admin-person/components/PersonProfile.vue
	var _hoisted_1$8 = { class: "sl-te-card" };
	var _hoisted_2$7 = { class: "sl-te-ch" };
	var _hoisted_3$6 = { class: "sl-te-ci" };
	var _hoisted_4$6 = { class: "sl-te-split" };
	var _hoisted_5$6 = { class: "sl-te-split-l" };
	var _hoisted_6$6 = { class: "sl-te-st-t" };
	var _hoisted_7$6 = { class: "sl-te-st-d" };
	var _hoisted_8$6 = { class: "sl-te-fields" };
	var _hoisted_9$6 = { class: "sl-te-frow" };
	var _hoisted_10$6 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_11$6 = {
		class: "sl-te-lab",
		for: "sl-pe-full"
	};
	var _hoisted_12$6 = { class: "sl-te-f" };
	var _hoisted_13$6 = {
		class: "sl-te-lab",
		for: "sl-pe-short"
	};
	var _hoisted_14$6 = { class: "sl-te-hint" };
	var _hoisted_15$4 = {
		key: 0,
		class: "sl-te-split"
	};
	var _hoisted_16$4 = { class: "sl-te-split-l" };
	var _hoisted_17$4 = { class: "sl-te-st-t" };
	var _hoisted_18$4 = { class: "sl-te-fields" };
	var _hoisted_19$4 = { class: "sl-te-frow" };
	var _hoisted_20$4 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_21$3 = {
		class: "sl-te-lab",
		for: "sl-pe-pos"
	};
	var _hoisted_22$3 = { value: "" };
	var _hoisted_23$3 = ["value"];
	var _hoisted_24$3 = { class: "sl-te-hint" };
	var _hoisted_25$3 = {
		key: 1,
		class: "sl-te-f"
	};
	var _hoisted_26$3 = { class: "sl-te-lab" };
	var _hoisted_27$3 = { class: "sl-pe-ro sl-te-w320" };
	var _hoisted_28$3 = { class: "sl-te-hint" };
	var _hoisted_29$3 = ["href"];
	var _hoisted_30$2 = { class: "sl-te-f" };
	var _hoisted_31$2 = {
		class: "sl-te-lab",
		for: "sl-pe-h"
	};
	var _hoisted_32$2 = { class: "sl-te-f" };
	var _hoisted_33$2 = {
		class: "sl-te-lab",
		for: "sl-pe-w"
	};
	var _hoisted_34$1 = { class: "sl-te-hint" };
	var _hoisted_35 = {
		key: 1,
		class: "sl-te-split"
	};
	var _hoisted_36 = { class: "sl-te-split-l" };
	var _hoisted_37 = { class: "sl-te-st-t" };
	var _hoisted_38 = { class: "sl-te-fields" };
	var _hoisted_39 = { class: "sl-te-f" };
	var _hoisted_40 = {
		class: "sl-te-lab",
		for: "sl-pe-job"
	};
	var _hoisted_41 = { class: "sl-te-hint" };
	var _hoisted_42 = {
		key: 2,
		class: "sl-te-split"
	};
	var _hoisted_43 = { class: "sl-te-split-l" };
	var _hoisted_44 = { class: "sl-te-st-t" };
	var _hoisted_45 = { class: "sl-te-st-d" };
	var _hoisted_46 = { class: "sl-te-fields" };
	var _hoisted_47 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_48 = { class: "sl-te-lab" };
	var _hoisted_49 = { class: "sl-pe-ro sl-te-w260" };
	var _hoisted_50 = { class: "sl-te-hint" };
	var _hoisted_51 = ["href"];
	var _hoisted_52 = {
		key: 1,
		class: "sl-te-f"
	};
	var _hoisted_53 = {
		id: "sl-pe-group-l",
		class: "sl-te-lab"
	};
	var _hoisted_54 = {
		class: "sl-tgc sl-te-tgc",
		role: "radiogroup",
		"aria-labelledby": "sl-pe-group-l"
	};
	var _hoisted_55 = ["data-label"];
	var _hoisted_56 = [
		"value",
		"checked",
		"onChange"
	];
	var _hoisted_57 = {
		key: 2,
		class: "sl-te-f"
	};
	var _hoisted_58 = {
		class: "sl-te-lab",
		for: "sl-pe-group"
	};
	var _hoisted_59 = { value: "" };
	var _hoisted_60 = ["value"];
	var _hoisted_61 = { class: "sl-te-split" };
	var _hoisted_62 = { class: "sl-te-split-l" };
	var _hoisted_63 = { class: "sl-te-st-t" };
	var _hoisted_64 = { class: "sl-te-fields" };
	var _hoisted_65 = { class: "sl-te-frow" };
	var _hoisted_66 = { class: "sl-te-f" };
	var _hoisted_67 = {
		class: "sl-te-lab",
		for: "sl-pe-dob"
	};
	var _hoisted_68 = { class: "sl-pe-wd" };
	var _hoisted_69 = ["type"];
	var _hoisted_70 = { class: "sl-pe-age" };
	var _hoisted_71 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_72 = { class: "sl-te-f" };
	var _hoisted_73 = {
		class: "sl-te-lab",
		for: "sl-pe-pob"
	};
	var _hoisted_74 = {
		key: 0,
		class: "sl-te-f sl-te-w260"
	};
	var _hoisted_75 = {
		id: "sl-pe-cob-l",
		class: "sl-te-lab"
	};
	var _hoisted_76 = { class: "sl-te-opt" };
	var _hoisted_77 = { class: "sl-te-opt" };
	var _hoisted_78 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_79 = {
		class: "sl-te-lab",
		for: "sl-pe-dod"
	};
	var _hoisted_80 = { class: "sl-pe-wd" };
	var _hoisted_81 = ["type"];
	var _hoisted_82 = {
		key: 0,
		class: "sl-pe-age"
	};
	var _hoisted_83 = { class: "sl-te-hint" };
	var _hoisted_84 = { key: 1 };
	var _hoisted_85 = { class: "sl-te-split" };
	var _hoisted_86 = { class: "sl-te-split-l" };
	var _hoisted_87 = { class: "sl-te-st-t" };
	var _hoisted_88 = { class: "sl-te-st-d" };
	var _hoisted_89 = { class: "sl-te-fields" };
	var _hoisted_90 = { class: "sl-te-f sl-te-w420 sl-pe-nats" };
	var _hoisted_91 = { class: "sl-pe-nat" };
	var _hoisted_92 = ["aria-label", "onClick"];
	var _hoisted_93 = { class: "sl-te-opt" };
	var _hoisted_94 = {
		key: 3,
		class: "sl-te-split"
	};
	var _hoisted_95 = { class: "sl-te-split-l" };
	var _hoisted_96 = { class: "sl-te-st-t" };
	var _hoisted_97 = {
		key: 0,
		class: "sl-te-st-d"
	};
	var _hoisted_98 = { class: "sl-te-fields" };
	var _hoisted_99 = { class: "sl-te-frow" };
	var _hoisted_100 = { class: "sl-te-f sl-te-w320" };
	var _hoisted_101 = {
		id: "sl-pe-ct-l",
		class: "sl-te-lab"
	};
	var _hoisted_102 = { class: "sl-te-opt" };
	var _hoisted_103 = ["src"];
	var _hoisted_104 = { class: "sl-te-opt" };
	var _hoisted_105 = ["src"];
	var _hoisted_106 = { class: "sl-te-hint" };
	var _hoisted_107 = {
		key: 0,
		class: "sl-te-f sl-te-w320"
	};
	var _hoisted_108 = {
		id: "sl-pe-nt-l",
		class: "sl-te-lab"
	};
	var _hoisted_109 = { class: "sl-te-hint" };
	var _hoisted_110 = { class: "sl-te-split" };
	var _hoisted_111 = { class: "sl-te-split-l" };
	var _hoisted_112 = { class: "sl-te-st-t" };
	var _hoisted_113 = { class: "sl-te-st-d" };
	var _hoisted_114 = { class: "sl-te-fields" };
	var _hoisted_115 = {
		key: 0,
		class: "sl-te-frow"
	};
	var _hoisted_116 = ["for"];
	var _hoisted_117 = [
		"id",
		"value",
		"onInput"
	];
	var _hoisted_118 = {
		key: 1,
		class: "sl-te-empty-l"
	};
	var _hoisted_119 = ["href"];
	var _hoisted_120 = { class: "sl-te-split" };
	var _hoisted_121 = { class: "sl-te-split-l" };
	var _hoisted_122 = { class: "sl-te-st-t" };
	var _hoisted_123 = { class: "sl-te-fields" };
	var _hoisted_124 = ["open"];
	var _hoisted_125 = { class: "sl-te-f" };
	var _hoisted_126 = {
		class: "sl-te-lab",
		for: "sl-pe-ext"
	};
	var _hoisted_127 = { class: "sl-te-hint" };
	var _sfc_main$8 = {
		__name: "PersonProfile",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			const props = __props;
			const m = state.meta;
			const isPlayer = "player" === kind;
			const countries = payload.countries || [];
			const teams = payload.teams || [];
			const nationalTeams = payload.nationalTeams || [];
			const labels = payload.customFields || [];
			/**
			* Options from Sport Setup, plus the stored value when Sport Setup no longer has it: it stays
			* selected and saves back unchanged (the writer stores these as posted).
			*
			* @param {Array}  list   `{ id, name }` rows.
			* @param {string} stored The stored value.
			* @returns {Array} `{ id, label }` rows.
			*/
			function withStored(list, stored) {
				const rows = list.map((item) => ({
					id: item.id,
					label: item.name
				}));
				if (stored && !rows.some((row) => row.id === stored)) rows.push({
					id: stored,
					label: props.s.notInSetup(stored)
				});
				return rows;
			}
			const positions = (0, vue.computed)(() => payload.positions?.length ? withStored(payload.positions, m._sl_position) : []);
			const groups = (0, vue.computed)(() => payload.groups?.length ? withStored(payload.groups, m._sl_group) : []);
			const groupToggle = (0, vue.computed)(() => [{
				id: "",
				label: props.s.noGroup
			}, ...groups.value]);
			function dateType(value) {
				return !value || /^\d{4}-\d{2}-\d{2}$/.test(value) ? "date" : "text";
			}
			const ageText = (0, vue.computed)(() => {
				if (m._sl_date_of_death) {
					const years = yearsBetween(m._sl_date_of_birth, m._sl_date_of_death);
					return null === years ? "" : props.s.ageAtDeath(years);
				}
				const years = yearsBetween(m._sl_date_of_birth);
				return null === years ? m._sl_date_of_birth ? "" : props.s.ageShowsHere : props.s.age(years);
			});
			const deathAge = (0, vue.computed)(() => yearsBetween(m._sl_date_of_birth, m._sl_date_of_death));
			const deathOpen = (0, vue.ref)(false);
			const dodInput = (0, vue.ref)(null);
			const showDeath = (0, vue.computed)(() => !!m._sl_date_of_death || deathOpen.value);
			function addDeath() {
				deathOpen.value = true;
				(0, vue.nextTick)(() => dodInput.value?.focus());
			}
			function removeDeath() {
				m._sl_date_of_death = "";
				deathOpen.value = false;
			}
			const countryByCode = (code) => countries.find((option) => option.code === code) || (code ? {
				code,
				name: code
			} : null);
			const countryOfBirth = (0, vue.computed)({
				get: () => countryByCode(m._sl_country_of_birth),
				set: (option) => {
					m._sl_country_of_birth = option ? option.code : "";
				}
			});
			const nationality = (0, vue.computed)({
				get: () => m._sl_nationality.map(countryByCode).filter(Boolean),
				set: (options) => {
					m._sl_nationality = (options || []).map((option) => option.code);
				}
			});
			const currentTeam = (0, vue.computed)({
				get: () => teams.find((option) => option.id === m._sl_current_team) || null,
				set: (option) => {
					m._sl_current_team = option ? option.id : "";
				}
			});
			const nationalTeam = (0, vue.computed)({
				get: () => nationalTeams.find((option) => option.id === m._sl_national_team) || null,
				set: (option) => {
					m._sl_national_team = option ? option.id : "";
				}
			});
			function setCustomField(label, value) {
				const fields = {};
				labels.forEach((item) => {
					fields[item] = item === label ? value : m._sl_custom_fields[item] ?? "";
				});
				m._sl_custom_fields = fields;
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$8, [
					(0, vue.createElementVNode)("div", _hoisted_2$7, [(0, vue.createElementVNode)("span", _hoisted_3$6, [(0, vue.createVNode)(_sfc_main$9, {
						name: (0, vue.unref)(kind),
						size: 20
					}, null, 8, ["name"])]), (0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.profile), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_4$6, [(0, vue.createElementVNode)("div", _hoisted_5$6, [(0, vue.createElementVNode)("span", _hoisted_6$6, (0, vue.toDisplayString)(__props.s.nameTitle), 1), (0, vue.createElementVNode)("span", _hoisted_7$6, (0, vue.toDisplayString)(__props.s.nameInHeader), 1)]), (0, vue.createElementVNode)("div", _hoisted_8$6, [(0, vue.createElementVNode)("div", _hoisted_9$6, [isPlayer ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_10$6, [(0, vue.createElementVNode)("label", _hoisted_11$6, (0, vue.toDisplayString)(__props.s.fullName), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-pe-full",
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(m)._sl_full_name = $event),
						type: "text",
						class: "sl-te-w320"
					}, null, 512), [[vue.vModelText, (0, vue.unref)(m)._sl_full_name]])])) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("div", _hoisted_12$6, [
						(0, vue.createElementVNode)("label", _hoisted_13$6, (0, vue.toDisplayString)(__props.s.shortName), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-pe-short",
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(m)._sl_short_name = $event),
							type: "text",
							class: "sl-te-w260"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(m)._sl_short_name]]),
						(0, vue.createElementVNode)("span", _hoisted_14$6, (0, vue.toDisplayString)(__props.s.shortNameHint), 1)
					])])])]),
					isPlayer ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_15$4, [(0, vue.createElementVNode)("div", _hoisted_16$4, [(0, vue.createElementVNode)("span", _hoisted_17$4, (0, vue.toDisplayString)(__props.s.positionBody), 1)]), (0, vue.createElementVNode)("div", _hoisted_18$4, [(0, vue.createElementVNode)("div", _hoisted_19$4, [
						positions.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_20$4, [
							(0, vue.createElementVNode)("label", _hoisted_21$3, (0, vue.toDisplayString)(__props.s.position), 1),
							(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								id: "sl-pe-pos",
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(m)._sl_position = $event),
								class: "sl-te-w320"
							}, [(0, vue.createElementVNode)("option", _hoisted_22$3, (0, vue.toDisplayString)(__props.s.notSet), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(positions.value, (option) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: option.id,
									value: option.id
								}, (0, vue.toDisplayString)(option.label), 9, _hoisted_23$3);
							}), 128))], 512), [[vue.vModelSelect, (0, vue.unref)(m)._sl_position]]),
							(0, vue.createElementVNode)("span", _hoisted_24$3, (0, vue.toDisplayString)(__props.s.positionHint), 1)
						])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_25$3, [
							(0, vue.createElementVNode)("span", _hoisted_26$3, (0, vue.toDisplayString)(__props.s.position), 1),
							(0, vue.createElementVNode)("span", _hoisted_27$3, (0, vue.toDisplayString)((0, vue.unref)(m)._sl_position || __props.s.noPositions), 1),
							(0, vue.createElementVNode)("span", _hoisted_28$3, [(0, vue.createElementVNode)("a", { href: (0, vue.unref)(payload).urls.sportSetup }, (0, vue.toDisplayString)(__props.s.addPositions), 9, _hoisted_29$3)])
						])),
						(0, vue.createElementVNode)("div", _hoisted_30$2, [(0, vue.createElementVNode)("label", _hoisted_31$2, (0, vue.toDisplayString)(__props.s.height), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-pe-h",
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(m)._sl_height = $event),
							type: "text",
							class: "sl-te-w170"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(m)._sl_height]])]),
						(0, vue.createElementVNode)("div", _hoisted_32$2, [(0, vue.createElementVNode)("label", _hoisted_33$2, (0, vue.toDisplayString)(__props.s.weight), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-pe-w",
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(m)._sl_weight = $event),
							type: "text",
							class: "sl-te-w170"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(m)._sl_weight]])])
					]), (0, vue.createElementVNode)("span", _hoisted_34$1, (0, vue.toDisplayString)(__props.s.bodyHint), 1)])])) : (0, vue.createCommentVNode)("", true),
					"staff" === (0, vue.unref)(kind) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_35, [(0, vue.createElementVNode)("div", _hoisted_36, [(0, vue.createElementVNode)("span", _hoisted_37, (0, vue.toDisplayString)(__props.s.job), 1)]), (0, vue.createElementVNode)("div", _hoisted_38, [(0, vue.createElementVNode)("div", _hoisted_39, [
						(0, vue.createElementVNode)("label", _hoisted_40, (0, vue.toDisplayString)(__props.s.jobTitle), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-pe-job",
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => (0, vue.unref)(m)._sl_job_title = $event),
							type: "text",
							class: "sl-te-w260"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(m)._sl_job_title]]),
						(0, vue.createElementVNode)("span", _hoisted_41, (0, vue.toDisplayString)(__props.s.jobHint), 1)
					])])])) : (0, vue.createCommentVNode)("", true),
					"official" === (0, vue.unref)(kind) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_42, [(0, vue.createElementVNode)("div", _hoisted_43, [(0, vue.createElementVNode)("span", _hoisted_44, (0, vue.toDisplayString)(__props.s.group), 1), (0, vue.createElementVNode)("span", _hoisted_45, (0, vue.toDisplayString)(__props.s.groupDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_46, [!groups.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_47, [
						(0, vue.createElementVNode)("span", _hoisted_48, (0, vue.toDisplayString)(__props.s.group), 1),
						(0, vue.createElementVNode)("span", _hoisted_49, (0, vue.toDisplayString)((0, vue.unref)(m)._sl_group || __props.s.noGroups), 1),
						(0, vue.createElementVNode)("span", _hoisted_50, [(0, vue.createElementVNode)("a", { href: (0, vue.unref)(payload).urls.sportSetup }, (0, vue.toDisplayString)(__props.s.addGroups), 9, _hoisted_51)])
					])) : groups.value.length <= 3 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_52, [(0, vue.createElementVNode)("span", _hoisted_53, (0, vue.toDisplayString)(__props.s.group), 1), (0, vue.createElementVNode)("div", _hoisted_54, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(groupToggle.value, (option) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
							key: option.id,
							class: "sl-tgc__plain",
							"data-label": option.label
						}, [(0, vue.createElementVNode)("input", {
							type: "radio",
							name: "sl-pe-ui-group",
							value: option.id,
							checked: option.id === (0, vue.unref)(m)._sl_group,
							onChange: ($event) => (0, vue.unref)(m)._sl_group = option.id
						}, null, 40, _hoisted_56), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)], 8, _hoisted_55);
					}), 128))])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_57, [(0, vue.createElementVNode)("label", _hoisted_58, (0, vue.toDisplayString)(__props.s.group), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
						id: "sl-pe-group",
						"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => (0, vue.unref)(m)._sl_group = $event),
						class: "sl-te-w260"
					}, [(0, vue.createElementVNode)("option", _hoisted_59, (0, vue.toDisplayString)(__props.s.noGroup), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(groups.value, (option) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
							key: option.id,
							value: option.id
						}, (0, vue.toDisplayString)(option.label), 9, _hoisted_60);
					}), 128))], 512), [[vue.vModelSelect, (0, vue.unref)(m)._sl_group]])]))])])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_61, [(0, vue.createElementVNode)("div", _hoisted_62, [(0, vue.createElementVNode)("span", _hoisted_63, (0, vue.toDisplayString)(__props.s.birth), 1)]), (0, vue.createElementVNode)("div", _hoisted_64, [(0, vue.createElementVNode)("div", _hoisted_65, [
						(0, vue.createElementVNode)("div", _hoisted_66, [
							(0, vue.createElementVNode)("label", _hoisted_67, (0, vue.toDisplayString)(__props.s.dob), 1),
							(0, vue.createElementVNode)("div", _hoisted_68, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: "sl-pe-dob",
								"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => (0, vue.unref)(m)._sl_date_of_birth = $event),
								type: dateType((0, vue.unref)(m)._sl_date_of_birth),
								class: "sl-te-w170"
							}, null, 8, _hoisted_69), [[vue.vModelDynamic, (0, vue.unref)(m)._sl_date_of_birth]]), (0, vue.createElementVNode)("span", _hoisted_70, (0, vue.toDisplayString)(ageText.value), 1)]),
							"text" === dateType((0, vue.unref)(m)._sl_date_of_birth) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_71, (0, vue.toDisplayString)(__props.s.oddDate((0, vue.unref)(m)._sl_date_of_birth)), 1)) : (0, vue.createCommentVNode)("", true)
						]),
						(0, vue.createElementVNode)("div", _hoisted_72, [(0, vue.createElementVNode)("label", _hoisted_73, (0, vue.toDisplayString)(__props.s.pob), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-pe-pob",
							"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => (0, vue.unref)(m)._sl_place_of_birth = $event),
							type: "text",
							class: "sl-te-w260"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(m)._sl_place_of_birth]])]),
						isPlayer ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_74, [(0, vue.createElementVNode)("span", _hoisted_75, (0, vue.toDisplayString)(__props.s.cob), 1), (0, vue.createVNode)((0, vue.unref)(script), {
							modelValue: countryOfBirth.value,
							"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => countryOfBirth.value = $event),
							options: (0, vue.unref)(countries),
							"track-by": "code",
							label: "name",
							placeholder: __props.s.pickCountry,
							"show-labels": false,
							"aria-labelledby": "sl-pe-cob-l"
						}, {
							singleLabel: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_76, [(0, vue.createVNode)(_sfc_main$10, {
								code: option.code,
								size: 18
							}, null, 8, ["code"]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.name), 1)])]),
							option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_77, [(0, vue.createVNode)(_sfc_main$10, {
								code: option.code,
								size: 18
							}, null, 8, ["code"]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.name), 1)])]),
							noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noResult), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"placeholder"
						])])) : (0, vue.createCommentVNode)("", true)
					]), isPlayer ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [showDeath.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_78, [
						(0, vue.createElementVNode)("label", _hoisted_79, (0, vue.toDisplayString)(__props.s.dod), 1),
						(0, vue.createElementVNode)("div", _hoisted_80, [
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: "sl-pe-dod",
								ref_key: "dodInput",
								ref: dodInput,
								"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => (0, vue.unref)(m)._sl_date_of_death = $event),
								type: dateType((0, vue.unref)(m)._sl_date_of_death),
								class: "sl-te-w170"
							}, null, 8, _hoisted_81), [[vue.vModelDynamic, (0, vue.unref)(m)._sl_date_of_death]]),
							null !== deathAge.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_82, (0, vue.toDisplayString)(__props.s.ageAtDeath(deathAge.value)), 1)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button-link button-link-delete",
								onClick: removeDeath
							}, (0, vue.toDisplayString)(__props.s.remove), 1)
						]),
						(0, vue.createElementVNode)("span", _hoisted_83, (0, vue.toDisplayString)("text" === dateType((0, vue.unref)(m)._sl_date_of_death) ? __props.s.oddDate((0, vue.unref)(m)._sl_date_of_death) : __props.s.dodHint), 1)
					])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_84, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link sl-pe-addl",
						onClick: addDeath
					}, [_cache[15] || (_cache[15] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-plus-alt2",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addDod), 1)])]))], 64)) : (0, vue.createCommentVNode)("", true)])]),
					(0, vue.createElementVNode)("div", _hoisted_85, [(0, vue.createElementVNode)("div", _hoisted_86, [(0, vue.createElementVNode)("span", _hoisted_87, (0, vue.toDisplayString)(__props.s.nationality), 1), (0, vue.createElementVNode)("span", _hoisted_88, (0, vue.toDisplayString)(__props.s.nationalityDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_89, [(0, vue.createElementVNode)("div", _hoisted_90, [(0, vue.createVNode)((0, vue.unref)(script), {
						modelValue: nationality.value,
						"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => nationality.value = $event),
						options: (0, vue.unref)(countries),
						multiple: true,
						"close-on-select": false,
						"clear-on-select": true,
						"track-by": "code",
						label: "name",
						placeholder: (0, vue.unref)(m)._sl_nationality.length ? __props.s.addAnother : __props.s.addCountry,
						"show-labels": false,
						"aria-label": __props.s.nationality
					}, {
						tag: (0, vue.withCtx)(({ option, remove }) => [(0, vue.createElementVNode)("span", _hoisted_91, [
							(0, vue.createVNode)(_sfc_main$10, {
								code: option.code,
								size: 16
							}, null, 8, ["code"]),
							(0, vue.createTextVNode)((0, vue.toDisplayString)(option.name), 1),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-ib",
								"aria-label": __props.s.removeCountry(option.name),
								onClick: (0, vue.withModifiers)(($event) => remove(option), ["stop"])
							}, [..._cache[16] || (_cache[16] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-no-alt",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_92)
						])]),
						option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_93, [(0, vue.createVNode)(_sfc_main$10, {
							code: option.code,
							size: 18
						}, null, 8, ["code"]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.name), 1)])]),
						noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noResult), 1)]),
						_: 1
					}, 8, [
						"modelValue",
						"options",
						"placeholder",
						"aria-label"
					])])])]),
					"official" !== (0, vue.unref)(kind) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_94, [(0, vue.createElementVNode)("div", _hoisted_95, [(0, vue.createElementVNode)("span", _hoisted_96, (0, vue.toDisplayString)(__props.s.teamsTitle), 1), isPlayer ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_97, (0, vue.toDisplayString)(__props.s.teamsNote), 1)) : (0, vue.createCommentVNode)("", true)]), (0, vue.createElementVNode)("div", _hoisted_98, [(0, vue.createElementVNode)("div", _hoisted_99, [(0, vue.createElementVNode)("div", _hoisted_100, [
						(0, vue.createElementVNode)("span", _hoisted_101, (0, vue.toDisplayString)(__props.s.currentTeam), 1),
						(0, vue.createVNode)((0, vue.unref)(script), {
							modelValue: currentTeam.value,
							"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => currentTeam.value = $event),
							options: (0, vue.unref)(teams),
							"track-by": "id",
							label: "name",
							placeholder: __props.s.noTeam,
							"show-labels": false,
							"aria-labelledby": "sl-pe-ct-l"
						}, {
							singleLabel: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_102, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: option.logo,
								alt: "",
								class: "sl-pe-tlogo"
							}, null, 8, _hoisted_103)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.name), 1)])]),
							option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_104, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: option.logo,
								alt: "",
								class: "sl-pe-tlogo"
							}, null, 8, _hoisted_105)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.name), 1)])]),
							noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noResult), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"placeholder"
						]),
						(0, vue.createElementVNode)("span", _hoisted_106, (0, vue.toDisplayString)(__props.s.k.curTeamHint), 1)
					]), isPlayer ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_107, [
						(0, vue.createElementVNode)("span", _hoisted_108, (0, vue.toDisplayString)(__props.s.nationalTeam), 1),
						(0, vue.createVNode)((0, vue.unref)(script), {
							modelValue: nationalTeam.value,
							"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => nationalTeam.value = $event),
							options: (0, vue.unref)(nationalTeams),
							"track-by": "id",
							label: "name",
							placeholder: (0, vue.unref)(nationalTeams).length ? __props.s.noTeam : __props.s.noNationalTeams,
							disabled: !(0, vue.unref)(nationalTeams).length && !(0, vue.unref)(m)._sl_national_team,
							"show-labels": false,
							"aria-labelledby": "sl-pe-nt-l"
						}, {
							noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noResult), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"placeholder",
							"disabled"
						]),
						(0, vue.createElementVNode)("span", _hoisted_109, (0, vue.toDisplayString)(__props.s.nationalHint), 1)
					])) : (0, vue.createCommentVNode)("", true)])])])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_110, [(0, vue.createElementVNode)("div", _hoisted_111, [(0, vue.createElementVNode)("span", _hoisted_112, (0, vue.toDisplayString)(__props.s.customFields), 1), (0, vue.createElementVNode)("span", _hoisted_113, (0, vue.toDisplayString)(__props.s.customFieldsDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_114, [(0, vue.unref)(labels).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_115, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(labels), (label, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: label,
							class: "sl-te-f"
						}, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: "sl-pe-cf-" + index
						}, (0, vue.toDisplayString)(label), 9, _hoisted_116), (0, vue.createElementVNode)("input", {
							id: "sl-pe-cf-" + index,
							type: "text",
							class: "sl-te-w260",
							value: (0, vue.unref)(m)._sl_custom_fields[label] ?? "",
							onInput: ($event) => setCustomField(label, $event.target.value)
						}, null, 40, _hoisted_117)]);
					}), 128))])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_118, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noCustomFields) + " ", 1), (0, vue.createElementVNode)("a", { href: (0, vue.unref)(payload).urls.settings }, (0, vue.toDisplayString)(__props.s.addInSettings), 9, _hoisted_119)]))])]),
					(0, vue.createElementVNode)("div", _hoisted_120, [(0, vue.createElementVNode)("div", _hoisted_121, [(0, vue.createElementVNode)("span", _hoisted_122, (0, vue.toDisplayString)(__props.s.importTitle), 1)]), (0, vue.createElementVNode)("div", _hoisted_123, [(0, vue.createElementVNode)("details", {
						class: "sl-te-det",
						open: !!(0, vue.unref)(m)[(0, vue.unref)(EXTERNAL_ID_KEY)]
					}, [(0, vue.createElementVNode)("summary", null, (0, vue.toDisplayString)(__props.s.importId), 1), (0, vue.createElementVNode)("div", _hoisted_125, [
						(0, vue.createElementVNode)("label", _hoisted_126, (0, vue.toDisplayString)(__props.s.externalId), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-pe-ext",
							"onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => (0, vue.unref)(m)[(0, vue.unref)(EXTERNAL_ID_KEY)] = $event),
							type: "text",
							class: "sl-te-w170"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(m)[(0, vue.unref)(EXTERNAL_ID_KEY)]]]),
						(0, vue.createElementVNode)("span", _hoisted_127, (0, vue.toDisplayString)(__props.s.externalIdHint), 1)
					])], 8, _hoisted_124)])])
				]);
			};
		}
	};
	// src/vue/admin-person/components/PersonRosters.vue
	var _hoisted_1$7 = { class: "sl-te-card" };
	var _hoisted_2$6 = { class: "sl-te-ch" };
	var _hoisted_3$5 = { class: "sl-te-ci" };
	var _hoisted_4$5 = {
		key: 0,
		class: "sl-te-cc"
	};
	var _hoisted_5$5 = ["aria-label"];
	var _hoisted_6$5 = {
		class: "sl-pe-rth",
		role: "row"
	};
	var _hoisted_7$5 = { role: "columnheader" };
	var _hoisted_8$5 = { class: "screen-reader-text" };
	var _hoisted_9$5 = { role: "columnheader" };
	var _hoisted_10$5 = { role: "columnheader" };
	var _hoisted_11$5 = { role: "columnheader" };
	var _hoisted_12$5 = { role: "columnheader" };
	var _hoisted_13$5 = { role: "columnheader" };
	var _hoisted_14$5 = { role: "columnheader" };
	var _hoisted_15$3 = { class: "screen-reader-text" };
	var _hoisted_16$3 = { role: "cell" };
	var _hoisted_17$3 = ["src"];
	var _hoisted_18$3 = {
		role: "cell",
		class: "sl-pe-rtt"
	};
	var _hoisted_19$3 = { role: "cell" };
	var _hoisted_20$3 = {
		key: 0,
		class: "sl-te-badge sl-pe-rta"
	};
	var _hoisted_21$2 = {
		role: "cell",
		class: "sl-pe-rtn"
	};
	var _hoisted_22$2 = { role: "cell" };
	var _hoisted_23$2 = {
		role: "cell",
		class: "sl-pe-rts"
	};
	var _hoisted_24$2 = ["title"];
	var _hoisted_25$2 = {
		role: "cell",
		class: "sl-pe-rtl"
	};
	var _hoisted_26$2 = ["href"];
	var _hoisted_27$2 = {
		key: 1,
		class: "sl-te-cb"
	};
	var _hoisted_28$2 = { class: "sl-te-empty-l" };
	var _hoisted_29$2 = { class: "sl-te-cf" };
	var _sfc_main$7 = {
		__name: "PersonRosters",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			const rows = Array.isArray(payload.rosters) ? payload.rosters : [];
			const activeSeason = Number(payload.activeSeason) || 0;
			const teams = new Map((payload.teams || []).map((team) => [team.id, team]));
			const positions = new Map((payload.positions || []).map((position) => [position.id, position.name]));
			function logoOf(row) {
				return teams.get(row.teamId)?.logo || "";
			}
			function positionLabel(role) {
				if (!role) return "–";
				const name = positions.get(role);
				return name && name !== role ? role + " · " + name : role;
			}
			function isHiddenStatus(value) {
				return "-" === String(value || "").charAt(0);
			}
			function statusLabel(value) {
				if (!value) return "–";
				return isHiddenStatus(value) ? value.slice(1) : value;
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$7, [
					(0, vue.createElementVNode)("div", _hoisted_2$6, [
						(0, vue.createElementVNode)("span", _hoisted_3$5, [(0, vue.createVNode)(_sfc_main$9, {
							name: "team",
							size: 20
						})]),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.rosters), 1),
						(0, vue.unref)(rows).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4$5, (0, vue.toDisplayString)((0, vue.unref)(rows).length), 1)) : (0, vue.createCommentVNode)("", true)
					]),
					(0, vue.unref)(rows).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						class: "sl-pe-rt",
						role: "table",
						"aria-label": __props.s.rosters
					}, [(0, vue.createElementVNode)("div", _hoisted_6$5, [
						(0, vue.createElementVNode)("span", _hoisted_7$5, [(0, vue.createElementVNode)("span", _hoisted_8$5, (0, vue.toDisplayString)(__props.s.logo), 1)]),
						(0, vue.createElementVNode)("span", _hoisted_9$5, (0, vue.toDisplayString)(__props.s.team), 1),
						(0, vue.createElementVNode)("span", _hoisted_10$5, (0, vue.toDisplayString)(__props.s.season), 1),
						(0, vue.createElementVNode)("span", _hoisted_11$5, (0, vue.toDisplayString)(__props.s.number), 1),
						(0, vue.createElementVNode)("span", _hoisted_12$5, (0, vue.toDisplayString)(__props.s.position), 1),
						(0, vue.createElementVNode)("span", _hoisted_13$5, (0, vue.toDisplayString)(__props.s.rosterStatus), 1),
						(0, vue.createElementVNode)("span", _hoisted_14$5, [(0, vue.createElementVNode)("span", _hoisted_15$3, (0, vue.toDisplayString)(__props.s.link), 1)])
					]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(rows), (row, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: index,
							class: (0, vue.normalizeClass)(["sl-pe-rtr", { "is-act": row.seasonId === (0, vue.unref)(activeSeason) }]),
							role: "row"
						}, [
							(0, vue.createElementVNode)("span", _hoisted_16$3, [logoOf(row) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: logoOf(row),
								alt: ""
							}, null, 8, _hoisted_17$3)) : (0, vue.createCommentVNode)("", true)]),
							(0, vue.createElementVNode)("span", _hoisted_18$3, (0, vue.toDisplayString)(row.teamName), 1),
							(0, vue.createElementVNode)("span", _hoisted_19$3, [(0, vue.createTextVNode)((0, vue.toDisplayString)(row.seasonTitle || "–"), 1), row.seasonId === (0, vue.unref)(activeSeason) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_20$3, (0, vue.toDisplayString)(__props.s.active), 1)) : (0, vue.createCommentVNode)("", true)]),
							(0, vue.createElementVNode)("span", _hoisted_21$2, (0, vue.toDisplayString)(row.number || "–"), 1),
							(0, vue.createElementVNode)("span", _hoisted_22$2, (0, vue.toDisplayString)(positionLabel(row.role)), 1),
							(0, vue.createElementVNode)("span", _hoisted_23$2, [isHiddenStatus(row.status) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 0,
								class: "dashicons dashicons-hidden",
								title: __props.s.hiddenFromRoster,
								"aria-hidden": "true"
							}, null, 8, _hoisted_24$2)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(statusLabel(row.status)), 1)]),
							(0, vue.createElementVNode)("span", _hoisted_25$2, [(0, vue.createElementVNode)("a", { href: (0, vue.unref)(payload).urls.teamEdit + row.teamId + "&sl_season=" + row.seasonId }, (0, vue.toDisplayString)(__props.s.openRoster), 9, _hoisted_26$2)])
						], 2);
					}), 128))], 8, _hoisted_5$5)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_27$2, [(0, vue.createElementVNode)("div", _hoisted_28$2, (0, vue.toDisplayString)(__props.s.noRosters), 1)])),
					(0, vue.createElementVNode)("div", _hoisted_29$2, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.rostersNote), 1)])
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
	// src/vue/admin-person/components/PersonHistory.vue
	var _hoisted_1$6 = { class: "sl-te-card" };
	var _hoisted_2$5 = { class: "sl-te-ch" };
	var _hoisted_3$4 = { class: "sl-te-ci" };
	var _hoisted_4$4 = {
		key: 0,
		class: "sl-te-cc"
	};
	var _hoisted_5$4 = { class: "sl-te-ch-a" };
	var _hoisted_6$4 = {
		key: 0,
		class: "sl-te-cb"
	};
	var _hoisted_7$4 = { class: "sl-te-empty-l" };
	var _hoisted_8$4 = { class: "sl-pe-hr" };
	var _hoisted_9$4 = ["title"];
	var _hoisted_10$4 = ["src"];
	var _hoisted_11$4 = {
		key: 1,
		class: "sl-te-tile",
		"aria-hidden": "true"
	};
	var _hoisted_12$4 = { class: "sl-pe-ht" };
	var _hoisted_13$4 = ["title"];
	var _hoisted_14$4 = { class: "sl-te-pa" };
	var _hoisted_15$2 = [
		"aria-expanded",
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_16$2 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_17$2 = { class: "sl-te-frow" };
	var _hoisted_18$2 = { class: "sl-te-f sl-te-w320" };
	var _hoisted_19$2 = ["for"];
	var _hoisted_20$2 = ["id", "onUpdate:modelValue"];
	var _hoisted_21$1 = { class: "sl-te-f sl-te-w320" };
	var _hoisted_22$1 = ["id"];
	var _hoisted_23$1 = { class: "sl-te-opt" };
	var _hoisted_24$1 = ["src"];
	var _hoisted_25$1 = { class: "sl-te-opt" };
	var _hoisted_26$1 = ["src"];
	var _hoisted_27$1 = { class: "sl-te-hint" };
	var _hoisted_28$1 = { class: "sl-te-frow" };
	var _hoisted_29$1 = ["for"];
	var _hoisted_30$1 = [
		"id",
		"onUpdate:modelValue",
		"type"
	];
	var _hoisted_31$1 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_32$1 = {
		key: 1,
		class: "sl-te-hint"
	};
	var _hoisted_33$1 = { class: "sl-te-cf" };
	var _sfc_main$6 = {
		__name: "PersonHistory",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			const props = __props;
			const m = state.meta;
			const teams = payload.teams || [];
			const openUid = (0, vue.ref)(0);
			const rows = (0, vue.computed)(() => m["_sl_staff_history_metabox_group"] || []);
			const teamById = (id) => teams.find((team) => team.id === id) || null;
			function teamOf(row) {
				return row.team ? teamById(row.team) || {
					id: row.team,
					name: props.s.teamNum(row.team),
					logo: ""
				} : null;
			}
			function teamLabel(row) {
				return teamOf(row)?.name || props.s.noTeam;
			}
			function rowName(row) {
				return row.job || props.s.noJobTitle;
			}
			function dateType(value) {
				return !value || /^\d{4}-\d{2}-\d{2}$/.test(value) ? "date" : "text";
			}
			function yearOf(value) {
				const year = /^(\d{4})-\d{2}-\d{2}$/.exec(value || "");
				return year ? year[1] : value;
			}
			function isNow(row) {
				return rows.value[0]?.uid === row.uid && !!row.from && !row.to;
			}
			function datesLabel(row) {
				if (!row.from && !row.to) return "";
				if (!row.to) return isNow(row) ? yearOf(row.from) + " – " + props.s.now : yearOf(row.from);
				return (yearOf(row.from) || "?") + " – " + yearOf(row.to);
			}
			function datesTitle(row) {
				return [row.from, row.to].filter(Boolean).join(" – ");
			}
			function toggle(row) {
				openUid.value = openUid.value === row.uid ? 0 : row.uid;
			}
			function addRow() {
				const row = historyRow();
				m[HISTORY_KEY].push(row);
				openUid.value = row.uid;
				(0, vue.nextTick)(() => document.getElementById("sl-pe-hj-" + row.uid)?.focus());
			}
			function removeRow(row) {
				m[HISTORY_KEY] = m[HISTORY_KEY].filter((item) => item.uid !== row.uid);
				if (openUid.value === row.uid) openUid.value = 0;
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$6, [
					(0, vue.createElementVNode)("div", _hoisted_2$5, [
						(0, vue.createElementVNode)("span", _hoisted_3$4, [(0, vue.createVNode)(_sfc_main$9, {
							name: "clock",
							size: 20
						})]),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.history), 1),
						rows.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4$4, (0, vue.toDisplayString)(rows.value.length), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_5$4, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button sl-te-btn-icon",
							onClick: addRow
						}, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-plus-alt2",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addJob), 1)])])
					]),
					!rows.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_6$4, [(0, vue.createElementVNode)("div", _hoisted_7$4, (0, vue.toDisplayString)(__props.s.noHistory), 1)])) : ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(lo), {
						key: 1,
						modelValue: (0, vue.unref)(m)[(0, vue.unref)(HISTORY_KEY)],
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(m)[(0, vue.unref)("_sl_staff_history_metabox_group")] = $event),
						class: "sl-pe-hist",
						handle: ".sl-te-grip",
						animation: 150
					}, {
						default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (row) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: row.uid,
								class: (0, vue.normalizeClass)(["sl-pe-hi", {
									"is-now": isNow(row),
									"is-open": openUid.value === row.uid
								}])
							}, [(0, vue.createElementVNode)("div", _hoisted_8$4, [
								(0, vue.createElementVNode)("span", {
									class: "sl-te-grip",
									title: __props.s.dragToOrder,
									"aria-hidden": "true"
								}, [..._cache[4] || (_cache[4] = [(0, vue.createElementVNode)("svg", {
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
								], -1)])], 8, _hoisted_9$4),
								_cache[7] || (_cache[7] = (0, vue.createElementVNode)("span", {
									class: "sl-pe-hdot",
									"aria-hidden": "true"
								}, null, -1)),
								teamOf(row)?.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
									key: 0,
									src: teamOf(row).logo,
									alt: "",
									class: "sl-pe-hlogo"
								}, null, 8, _hoisted_10$4)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_11$4)),
								(0, vue.createElementVNode)("span", _hoisted_12$4, [(0, vue.createElementVNode)("b", { class: (0, vue.normalizeClass)({ "is-empty": !row.job }) }, (0, vue.toDisplayString)(row.job || __props.s.noJobTitle), 3), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(teamLabel(row)), 1)]),
								(0, vue.createElementVNode)("span", {
									class: "sl-pe-hd8",
									title: datesTitle(row)
								}, (0, vue.toDisplayString)(datesLabel(row)), 9, _hoisted_13$4),
								(0, vue.createElementVNode)("span", _hoisted_14$4, [(0, vue.createElementVNode)("button", {
									type: "button",
									class: "sl-te-ib",
									"aria-expanded": openUid.value === row.uid ? "true" : "false",
									"aria-label": __props.s.editJob(rowName(row)),
									title: __props.s.edit,
									onClick: ($event) => toggle(row)
								}, [..._cache[5] || (_cache[5] = [(0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-edit",
									"aria-hidden": "true"
								}, null, -1)])], 8, _hoisted_15$2), (0, vue.createElementVNode)("button", {
									type: "button",
									class: "sl-te-ib is-del",
									"aria-label": __props.s.removeJob(rowName(row)),
									title: __props.s.remove,
									onClick: ($event) => removeRow(row)
								}, [..._cache[6] || (_cache[6] = [(0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-no-alt",
									"aria-hidden": "true"
								}, null, -1)])], 8, _hoisted_16$2)])
							]), openUid.value === row.uid ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 0,
								class: "sl-pe-hform",
								onKeydown: _cache[1] || (_cache[1] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => openUid.value = 0, ["stop"]), ["esc"]))
							}, [
								(0, vue.createElementVNode)("div", _hoisted_17$2, [(0, vue.createElementVNode)("div", _hoisted_18$2, [(0, vue.createElementVNode)("label", {
									class: "sl-te-lab",
									for: "sl-pe-hj-" + row.uid
								}, (0, vue.toDisplayString)(__props.s.jobTitle), 9, _hoisted_19$2), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									id: "sl-pe-hj-" + row.uid,
									"onUpdate:modelValue": ($event) => row.job = $event,
									type: "text",
									class: "sl-te-wfull"
								}, null, 8, _hoisted_20$2), [[vue.vModelText, row.job]])]), (0, vue.createElementVNode)("div", _hoisted_21$1, [
									(0, vue.createElementVNode)("span", {
										id: "sl-pe-ht-l-" + row.uid,
										class: "sl-te-lab"
									}, (0, vue.toDisplayString)(__props.s.team), 9, _hoisted_22$1),
									(0, vue.createVNode)((0, vue.unref)(script), {
										"model-value": teamOf(row),
										options: (0, vue.unref)(teams),
										"track-by": "id",
										label: "name",
										placeholder: __props.s.noTeam,
										"show-labels": false,
										"aria-labelledby": "sl-pe-ht-l-" + row.uid,
										"onUpdate:modelValue": (option) => row.team = option ? option.id : ""
									}, {
										singleLabel: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_23$1, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
											key: 0,
											src: option.logo,
											alt: "",
											class: "sl-pe-tlogo"
										}, null, 8, _hoisted_24$1)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.name), 1)])]),
										option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_25$1, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
											key: 0,
											src: option.logo,
											alt: "",
											class: "sl-pe-tlogo"
										}, null, 8, _hoisted_26$1)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.name), 1)])]),
										noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noResult), 1)]),
										_: 1
									}, 8, [
										"model-value",
										"options",
										"placeholder",
										"aria-labelledby",
										"onUpdate:modelValue"
									]),
									(0, vue.createElementVNode)("span", _hoisted_27$1, (0, vue.toDisplayString)(__props.s.teamOptional), 1)
								])]),
								(0, vue.createElementVNode)("div", _hoisted_28$1, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(["from", "to"], (field) => {
									return (0, vue.createElementVNode)("div", {
										key: field,
										class: "sl-te-f"
									}, [
										(0, vue.createElementVNode)("label", {
											class: "sl-te-lab",
											for: "sl-pe-h" + field + "-" + row.uid
										}, (0, vue.toDisplayString)("from" === field ? __props.s.from : __props.s.to), 9, _hoisted_29$1),
										(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
											id: "sl-pe-h" + field + "-" + row.uid,
											"onUpdate:modelValue": ($event) => row[field] = $event,
											type: dateType(row[field]),
											class: "sl-te-w170"
										}, null, 8, _hoisted_30$1), [[vue.vModelDynamic, row[field]]]),
										"text" === dateType(row[field]) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_31$1, (0, vue.toDisplayString)(__props.s.oddDate(row[field])), 1)) : "to" === field ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_32$1, (0, vue.toDisplayString)(__props.s.toHint), 1)) : (0, vue.createCommentVNode)("", true)
									]);
								}), 64))]),
								(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button button-small",
									onClick: _cache[0] || (_cache[0] = ($event) => openUid.value = 0)
								}, (0, vue.toDisplayString)(__props.s.done), 1)])
							], 32)) : (0, vue.createCommentVNode)("", true)], 2);
						}), 128))]),
						_: 1
					}, 8, ["modelValue"])),
					(0, vue.createElementVNode)("div", _hoisted_33$1, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.historyFoot), 1)])
				]);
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
	// src/vue/components/SlGallery.vue
	var _hoisted_1$5 = ["src"];
	var _hoisted_2$4 = ["aria-label", "onClick"];
	var _sfc_main$5 = {
		__name: "SlGallery",
		props: /*@__PURE__*/ (0, vue.mergeModels)({
			s: {
				type: Object,
				required: true
			},
			forceFallback: {
				type: Boolean,
				default: false
			}
		}, {
			"modelValue": {
				type: Array,
				required: true
			},
			"modelModifiers": {}
		}),
		emits: ["update:modelValue"],
		setup(__props) {
			/**
			* Image gallery of an entity editor (team, person, game, venue): drag to reorder, ✕ to remove,
			* Add Images opens the media library. `v-model` = a list of `{ id, url }` in the saved order.
			*
			* `s` needs: removeImage( n ), addImages, galleryTitle, select.
			*/
			const props = __props;
			const images = (0, vue.useModel)(__props, "modelValue");
			const frame = {};
			function addImages() {
				openImagePicker({
					title: props.s.galleryTitle,
					button: props.s.select,
					multiple: true,
					cache: frame
				}, (picked) => {
					const ids = images.value.map((image) => image.id);
					picked.forEach((image) => {
						if (!ids.includes(image.id)) images.value.push({
							id: image.id,
							url: image.url
						});
					});
				});
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [(0, vue.createVNode)((0, vue.unref)(lo), {
					modelValue: images.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => images.value = $event),
					class: "sl-te-gal",
					animation: 150,
					handle: "img",
					"force-fallback": __props.forceFallback
				}, {
					default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(images.value, (image, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: image.id,
							class: "sl-te-gal-i"
						}, [(0, vue.createElementVNode)("img", {
							src: image.url,
							alt: ""
						}, null, 8, _hoisted_1$5), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-te-ib is-del sl-te-galx",
							"aria-label": __props.s.removeImage(index + 1),
							onClick: ($event) => images.value.splice(index, 1)
						}, [..._cache[1] || (_cache[1] = [(0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-no-alt",
							"aria-hidden": "true"
						}, null, -1)])], 8, _hoisted_2$4)]);
					}), 128))]),
					_: 1
				}, 8, ["modelValue", "force-fallback"]), (0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("button", {
					type: "button",
					class: "button sl-te-btn-icon",
					onClick: addImages
				}, [_cache[2] || (_cache[2] = (0, vue.createElementVNode)("span", {
					class: "dashicons dashicons-plus-alt2",
					"aria-hidden": "true"
				}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addImages), 1)])])], 64);
			};
		}
	};
	// src/vue/components/WpEditor.vue
	var _hoisted_1$4 = [
		"id",
		"name",
		"rows",
		"value"
	];
	var _sfc_main$4 = {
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
				}, null, 8, _hoisted_1$4);
			};
		}
	};
	// src/vue/admin-person/components/PersonMedia.vue
	var _hoisted_1$3 = { class: "sl-te-card" };
	var _hoisted_2$3 = { class: "sl-te-ch" };
	var _hoisted_3$3 = { class: "sl-te-ci" };
	var _hoisted_4$3 = { class: "sl-te-split" };
	var _hoisted_5$3 = { class: "sl-te-split-l" };
	var _hoisted_6$3 = { class: "sl-te-st-t" };
	var _hoisted_7$3 = { class: "sl-te-st-d" };
	var _hoisted_8$3 = { class: "sl-te-fields" };
	var _hoisted_9$3 = {
		key: 0,
		class: "sl-te-split"
	};
	var _hoisted_10$3 = { class: "sl-te-split-l" };
	var _hoisted_11$3 = { class: "sl-te-st-t" };
	var _hoisted_12$3 = {
		key: 0,
		class: "sl-te-cc"
	};
	var _hoisted_13$3 = { class: "sl-te-fields" };
	var _hoisted_14$3 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_15$1 = {
		class: "sl-te-lab",
		for: "sl-pe-galn"
	};
	var _hoisted_16$1 = { class: "sl-te-split" };
	var _hoisted_17$1 = { class: "sl-te-split-l" };
	var _hoisted_18$1 = { class: "sl-te-st-t" };
	var _hoisted_19$1 = { class: "sl-te-st-d" };
	var _hoisted_20$1 = { class: "sl-te-fields" };
	var _sfc_main$3 = {
		__name: "PersonMedia",
		props: { s: {
			type: Object,
			required: true
		} },
		emits: ["change"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			const m = state.meta;
			const hasGallery = Array.isArray(m._sl_gallery);
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$3, [
					(0, vue.createElementVNode)("div", _hoisted_2$3, [(0, vue.createElementVNode)("span", _hoisted_3$3, [(0, vue.createVNode)(_sfc_main$9, {
						name: "media",
						size: 20
					})]), (0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.textMedia), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_4$3, [(0, vue.createElementVNode)("div", _hoisted_5$3, [(0, vue.createElementVNode)("span", _hoisted_6$3, (0, vue.toDisplayString)(__props.s.bio), 1), (0, vue.createElementVNode)("span", _hoisted_7$3, (0, vue.toDisplayString)(__props.s.bioHint), 1)]), (0, vue.createElementVNode)("div", _hoisted_8$3, [(0, vue.createVNode)(_sfc_main$4, {
						id: "_sl_bio",
						name: "_sl_bio",
						initial: (0, vue.unref)(m)._sl_bio,
						rows: 8,
						onChange: _cache[0] || (_cache[0] = ($event) => emit("change"))
					}, null, 8, ["initial"])])]),
					(0, vue.unref)(hasGallery) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_9$3, [(0, vue.createElementVNode)("div", _hoisted_10$3, [(0, vue.createElementVNode)("span", _hoisted_11$3, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.gallery), 1), (0, vue.unref)(m)._sl_gallery.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_12$3, " · " + (0, vue.toDisplayString)((0, vue.unref)(m)._sl_gallery.length), 1)) : (0, vue.createCommentVNode)("", true)])]), (0, vue.createElementVNode)("div", _hoisted_13$3, [(0, vue.createVNode)(_sfc_main$5, {
						modelValue: (0, vue.unref)(m)._sl_gallery,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(m)._sl_gallery = $event),
						s: __props.s
					}, null, 8, ["modelValue", "s"]), (0, vue.unref)(m)._sl_gallery.length || (0, vue.unref)(m)._sl_gallery_notes ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_14$3, [(0, vue.createElementVNode)("label", _hoisted_15$1, (0, vue.toDisplayString)(__props.s.galleryNotes), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("textarea", {
						id: "sl-pe-galn",
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(m)._sl_gallery_notes = $event),
						rows: "2",
						class: "sl-te-wfull"
					}, null, 512), [[vue.vModelText, (0, vue.unref)(m)._sl_gallery_notes]])])) : (0, vue.createCommentVNode)("", true)])])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_16$1, [(0, vue.createElementVNode)("div", _hoisted_17$1, [(0, vue.createElementVNode)("span", _hoisted_18$1, (0, vue.toDisplayString)(__props.s.bottomContent), 1), (0, vue.createElementVNode)("span", _hoisted_19$1, (0, vue.toDisplayString)(__props.s.bottomHint), 1)]), (0, vue.createElementVNode)("div", _hoisted_20$1, [(0, vue.createVNode)(_sfc_main$4, {
						id: "_sl_bottom_content",
						name: "_sl_bottom_content",
						initial: (0, vue.unref)(m)._sl_bottom_content,
						rows: 5,
						onChange: _cache[3] || (_cache[3] = ($event) => emit("change"))
					}, null, 8, ["initial"])])])
				]);
			};
		}
	};
	// src/vue/admin-team/social.js
	/**
	* The 9 social link keys of a team, in the order Add Link lists them (board 10).
	* Brand names aren't translated.
	*/
	var SOCIAL = [
		{
			key: "_sl_instagram",
			label: "Instagram",
			icon: "dashicons-instagram"
		},
		{
			key: "_sl_twitter",
			label: "X (Twitter)",
			icon: "dashicons-twitter"
		},
		{
			key: "_sl_facebook",
			label: "Facebook",
			icon: "dashicons-facebook-alt"
		},
		{
			key: "_sl_youtube",
			label: "YouTube",
			icon: "dashicons-youtube"
		},
		{
			key: "_sl_linkedin",
			label: "LinkedIn",
			icon: "dashicons-linkedin"
		},
		{
			key: "_sl_tiktok",
			label: "TikTok",
			icon: "dashicons-admin-links"
		},
		{
			key: "_sl_vk",
			label: "VKontakte",
			icon: "dashicons-admin-links"
		},
		{
			key: "_sl_discord",
			label: "Discord",
			icon: "dashicons-admin-links"
		},
		{
			key: "_sl_twitch",
			label: "Twitch",
			icon: "dashicons-twitch"
		}
	];
	// src/vue/admin-person/components/PersonSocial.vue
	var _hoisted_1$2 = { class: "sl-te-card" };
	var _hoisted_2$2 = { class: "sl-te-ch" };
	var _hoisted_3$2 = { class: "sl-te-ci" };
	var _hoisted_4$2 = {
		key: 0,
		class: "sl-te-cc"
	};
	var _hoisted_5$2 = { class: "sl-te-cb" };
	var _hoisted_6$2 = { class: "sl-te-soc" };
	var _hoisted_7$2 = { class: "sl-te-soci" };
	var _hoisted_8$2 = ["for"];
	var _hoisted_9$2 = ["id", "onUpdate:modelValue"];
	var _hoisted_10$2 = ["aria-label", "onClick"];
	var _hoisted_11$2 = {
		key: 0,
		class: "sl-te-empty-l"
	};
	var _hoisted_12$2 = ["aria-expanded"];
	var _hoisted_13$2 = {
		key: 0,
		class: "sl-te-menu",
		role: "menu"
	};
	var _hoisted_14$2 = ["onClick"];
	var _sfc_main$2 = {
		__name: "PersonSocial",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			/**
			* Player social links: the team editor's card on the person store (same 9 keys).
			*/
			const m = state.meta;
			const added = (0, vue.ref)([]);
			const menuOpen = (0, vue.ref)(false);
			const menuWrap = (0, vue.ref)(null);
			const rows = (0, vue.computed)(() => SOCIAL.filter((item) => m[item.key] || added.value.includes(item.key)));
			const more = (0, vue.computed)(() => SOCIAL.filter((item) => !rows.value.includes(item)));
			function addRow(key) {
				added.value.push(key);
				menuOpen.value = false;
				(0, vue.nextTick)(() => document.getElementById("sl-pe-soc" + key)?.focus());
			}
			function removeRow(key) {
				m[key] = "";
				added.value = added.value.filter((item) => item !== key);
			}
			function onPointerDown(event) {
				if (menuOpen.value && menuWrap.value && !menuWrap.value.contains(event.target)) menuOpen.value = false;
			}
			(0, vue.onMounted)(() => document.addEventListener("pointerdown", onPointerDown));
			(0, vue.onBeforeUnmount)(() => document.removeEventListener("pointerdown", onPointerDown));
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$2, [(0, vue.createElementVNode)("div", _hoisted_2$2, [
					(0, vue.createElementVNode)("span", _hoisted_3$2, [(0, vue.createVNode)(_sfc_main$9, {
						name: "share",
						size: 20
					})]),
					(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.social), 1),
					rows.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4$2, (0, vue.toDisplayString)(rows.value.length), 1)) : (0, vue.createCommentVNode)("", true)
				]), (0, vue.createElementVNode)("div", _hoisted_5$2, [(0, vue.createElementVNode)("div", _hoisted_6$2, [
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (item) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: item.key,
							class: "sl-te-socr"
						}, [
							(0, vue.createElementVNode)("span", _hoisted_7$2, [(0, vue.createElementVNode)("span", {
								class: (0, vue.normalizeClass)(["dashicons", item.icon]),
								"aria-hidden": "true"
							}, null, 2)]),
							(0, vue.createElementVNode)("label", {
								class: "sl-te-socn",
								for: "sl-pe-soc" + item.key
							}, (0, vue.toDisplayString)(item.label), 9, _hoisted_8$2),
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: "sl-pe-soc" + item.key,
								"onUpdate:modelValue": ($event) => (0, vue.unref)(m)[item.key] = $event,
								type: "url",
								placeholder: "https://"
							}, null, 8, _hoisted_9$2), [[
								vue.vModelText,
								(0, vue.unref)(m)[item.key],
								void 0,
								{ trim: true }
							]]),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-ib is-del",
								"aria-label": __props.s.removeLink(item.label),
								onClick: ($event) => removeRow(item.key)
							}, [..._cache[1] || (_cache[1] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-no-alt",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_10$2)
						]);
					}), 128)),
					!rows.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_11$2, (0, vue.toDisplayString)(__props.s.k.noLinks), 1)) : (0, vue.createCommentVNode)("", true),
					more.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 1,
						ref_key: "menuWrap",
						ref: menuWrap,
						class: "sl-te-menu-w"
					}, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button sl-te-btn-icon",
						"aria-haspopup": "menu",
						"aria-expanded": menuOpen.value ? "true" : "false",
						onClick: _cache[0] || (_cache[0] = ($event) => menuOpen.value = !menuOpen.value)
					}, [
						_cache[2] || (_cache[2] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-plus-alt2",
							"aria-hidden": "true"
						}, null, -1)),
						(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.addLink), 1),
						_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-arrow-down-alt2",
							"aria-hidden": "true"
						}, null, -1))
					], 8, _hoisted_12$2), menuOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_13$2, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(more.value, (item) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: item.key,
							type: "button",
							role: "menuitem",
							onClick: ($event) => addRow(item.key)
						}, [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(["dashicons", item.icon]),
							"aria-hidden": "true"
						}, null, 2), (0, vue.createTextVNode)((0, vue.toDisplayString)(item.label), 1)], 8, _hoisted_14$2);
					}), 128))])) : (0, vue.createCommentVNode)("", true)], 512)) : (0, vue.createCommentVNode)("", true)
				])])]);
			};
		}
	};
	// src/vue/admin-person/components/PersonCode.vue
	var _hoisted_1$1 = { class: "sl-te-card" };
	var _hoisted_2$1 = { class: "sl-te-ch" };
	var _hoisted_3$1 = { class: "sl-te-ci" };
	var _hoisted_4$1 = { class: "sl-te-badge is-info" };
	var _hoisted_5$1 = { class: "sl-te-split" };
	var _hoisted_6$1 = { class: "sl-te-split-l" };
	var _hoisted_7$1 = { class: "sl-te-st-t" };
	var _hoisted_8$1 = { class: "sl-te-st-d" };
	var _hoisted_9$1 = ["aria-expanded"];
	var _hoisted_10$1 = { class: "sl-te-fold-s" };
	var _hoisted_11$1 = { class: "sl-te-fold-c" };
	var _hoisted_12$1 = {
		id: "sl-pe-ccode-b",
		class: "sl-te-fold-b"
	};
	var _hoisted_13$1 = {
		class: "screen-reader-text",
		for: "sl-pe-ccode"
	};
	var _hoisted_14$1 = { class: "sl-te-hint" };
	var _sfc_main$1 = {
		__name: "PersonCode",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			/**
			* Premium Custom Code card (player, staff; board 11, 0.15.0 5b.2b). Its textarea posts
			* `_sl_pro_custom_code`, saved by Premium on `sports-leagues/{kind}/on_save`.
			*/
			const open = (0, vue.ref)(false);
			const lines = (0, vue.computed)(() => pro.code.trim() ? pro.code.trim().split("\n").length : 0);
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$1, [(0, vue.createElementVNode)("div", _hoisted_2$1, [
					(0, vue.createElementVNode)("span", _hoisted_3$1, [(0, vue.createVNode)(_sfc_main$9, {
						name: "sliders",
						size: 20
					})]),
					(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.customCodeTitle), 1),
					(0, vue.createElementVNode)("span", _hoisted_4$1, (0, vue.toDisplayString)(__props.s.pro), 1)
				]), (0, vue.createElementVNode)("div", _hoisted_5$1, [(0, vue.createElementVNode)("div", _hoisted_6$1, [(0, vue.createElementVNode)("span", _hoisted_7$1, (0, vue.toDisplayString)(__props.s.customCode), 1), (0, vue.createElementVNode)("span", _hoisted_8$1, (0, vue.toDisplayString)(__props.s.k.customCodeDesc), 1)]), (0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-te-fold-w", { "is-open": open.value }]) }, [(0, vue.createElementVNode)("button", {
					type: "button",
					class: "sl-te-fold",
					"aria-expanded": open.value ? "true" : "false",
					"aria-controls": "sl-pe-ccode-b",
					onClick: _cache[0] || (_cache[0] = ($event) => open.value = !open.value)
				}, [
					(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.customCode), 1),
					(0, vue.createElementVNode)("span", _hoisted_10$1, (0, vue.toDisplayString)(lines.value ? __props.s.codeLines(lines.value) : __props.s.empty), 1),
					(0, vue.createElementVNode)("span", _hoisted_11$1, [(0, vue.createElementVNode)("span", {
						class: (0, vue.normalizeClass)(["dashicons", open.value ? "dashicons-arrow-up-alt2" : "dashicons-arrow-down-alt2"]),
						"aria-hidden": "true"
					}, null, 2)])
				], 8, _hoisted_9$1), (0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_12$1, [
					(0, vue.createElementVNode)("label", _hoisted_13$1, (0, vue.toDisplayString)(__props.s.customCode), 1),
					(0, vue.withDirectives)((0, vue.createElementVNode)("textarea", {
						id: "sl-pe-ccode",
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(pro).code = $event),
						name: "_sl_pro_custom_code",
						class: "sl-te-code",
						rows: "6",
						spellcheck: "false"
					}, null, 512), [[vue.vModelText, (0, vue.unref)(pro).code]]),
					(0, vue.createElementVNode)("p", _hoisted_14$1, (0, vue.toDisplayString)(__props.s.k.customCodeHint), 1)
				], 512), [[vue.vShow, open.value]])], 2)])]);
			};
		}
	};
	// src/vue/admin-person/personStrings.js
	/**
	* Person editor strings (boards 11 / 11b, 0.15.0 Phase 5b.2a) in SL's core text domain.
	*
	* `wp.i18n` member calls with literal strings and domain, so `make-pot` finds them in the
	* unminified `admin/js/app/person.js`. Per-kind words are whole strings, not pieces.
	*/
	/**
	* @param {string} kind player, staff or official.
	* @returns {object} The screen's strings. Strings with variables are functions.
	*/
	function getPersonStrings(kind) {
		const i18n = window.wp.i18n;
		return {
			k: {
				player: {
					name: i18n.__("Player name", "sports-leagues"),
					save: i18n.__("Save Player", "sports-leagues"),
					publish: i18n.__("Publish Player", "sports-leagues"),
					view: i18n.__("View Player", "sports-leagues"),
					setPhoto: i18n.__("Set the player photo", "sports-leagues"),
					changePhoto: i18n.__("Change the player photo", "sports-leagues"),
					rename: i18n.__("Rename the player", "sports-leagues"),
					curTeamHint: i18n.__("The team page lists the player; player lists filter by it.", "sports-leagues"),
					noLinks: i18n.__("No links yet. They show as icons in the player header.", "sports-leagues"),
					customCodeDesc: i18n.__("HTML, JS or shortcodes added at the end of the player page.", "sports-leagues"),
					customCodeHint: i18n.__("Printed after the player page content, for every visitor. Shortcodes run.", "sports-leagues")
				},
				staff: {
					name: i18n.__("Staff name", "sports-leagues"),
					save: i18n.__("Save Staff", "sports-leagues"),
					publish: i18n.__("Publish Staff", "sports-leagues"),
					view: i18n.__("View Staff", "sports-leagues"),
					setPhoto: i18n.__("Set the staff photo", "sports-leagues"),
					changePhoto: i18n.__("Change the staff photo", "sports-leagues"),
					rename: i18n.__("Rename the staff member", "sports-leagues"),
					curTeamHint: i18n.__("The team page lists them under Staff.", "sports-leagues"),
					noLinks: "",
					customCodeDesc: i18n.__("HTML, JS or shortcodes added at the end of the staff page.", "sports-leagues"),
					customCodeHint: i18n.__("Printed after the staff page content, for every visitor. Shortcodes run.", "sports-leagues")
				},
				official: {
					name: i18n.__("Official name", "sports-leagues"),
					save: i18n.__("Save Official", "sports-leagues"),
					publish: i18n.__("Publish Official", "sports-leagues"),
					view: i18n.__("View Official", "sports-leagues"),
					setPhoto: i18n.__("Set the official photo", "sports-leagues"),
					changePhoto: i18n.__("Change the official photo", "sports-leagues"),
					rename: i18n.__("Rename the official", "sports-leagues"),
					curTeamHint: "",
					noLinks: ""
				}
			}[kind] || {},
			photo: i18n.__("Photo", "sports-leagues"),
			setPhotoShort: i18n.__("Set Photo", "sports-leagues"),
			change: i18n.__("Change", "sports-leagues"),
			removePhoto: i18n.__("Remove photo", "sports-leagues"),
			done: i18n.__("Done", "sports-leagues"),
			newHint: i18n.__("Set the photo and the name first; the rest can wait.", "sports-leagues"),
			unsaved: i18n.__("Unsaved changes", "sports-leagues"),
			allSaved: i18n.__("All changes saved", "sports-leagues"),
			notSaved: i18n.__("Not saved yet", "sports-leagues"),
			saving: i18n.__("Saving…", "sports-leagues"),
			/** translators: %d: age in years. */
			age: (years) => i18n.sprintf(i18n.__("Age %d", "sports-leagues"), years),
			/** translators: %d: age in years when the person died. */
			ageAtDeath: (years) => i18n.sprintf(i18n.__("Age at death %d", "sports-leagues"), years),
			/** translators: 1: year of death, 2: age in years when the person died. */
			died: (year, years) => i18n.sprintf(i18n.__("Died %1$s, age %2$d", "sports-leagues"), year, years),
			ageShowsHere: i18n.__("Age shows here", "sports-leagues"),
			status: i18n.__("Status", "sports-leagues"),
			editStatus: i18n.__("Edit status", "sports-leagues"),
			published: i18n.__("Published", "sports-leagues"),
			publishedNote: i18n.__("Has a page on the site.", "sports-leagues"),
			hidden: i18n.__("Hidden", "sports-leagues"),
			hiddenNote: i18n.__("No page of its own. The name still shows in games and lists.", "sports-leagues"),
			draft: i18n.__("Draft", "sports-leagues"),
			draftNote: i18n.__("Not on the site yet.", "sports-leagues"),
			pending: i18n.__("Pending Review", "sports-leagues"),
			privateSt: i18n.__("Private", "sports-leagues"),
			scheduled: i18n.__("Scheduled", "sports-leagues"),
			preview: i18n.__("Preview", "sports-leagues"),
			moveToTrash: i18n.__("Move to Trash", "sports-leagues"),
			profile: i18n.__("Profile", "sports-leagues"),
			nameTitle: i18n.__("Name", "sports-leagues"),
			nameInHeader: i18n.__("The page title is in the header.", "sports-leagues"),
			fullName: i18n.__("Full name", "sports-leagues"),
			shortName: i18n.__("Short name", "sports-leagues"),
			shortNameHint: i18n.__("Lists and tables. Empty: the page title.", "sports-leagues"),
			positionBody: i18n.__("Position and body", "sports-leagues"),
			position: i18n.__("Position", "sports-leagues"),
			notSet: i18n.__("- not set -", "sports-leagues"),
			positionHint: i18n.__("A team roster can set another position for one season.", "sports-leagues"),
			noPositions: i18n.__("No positions yet", "sports-leagues"),
			addPositions: i18n.__("Add positions in Sport Setup", "sports-leagues"),
			/** translators: %s: a stored value (position or group ID) that Sport Setup no longer has. */
			notInSetup: (value) => i18n.sprintf(i18n.__("%s (not in Sport Setup)", "sports-leagues"), value),
			height: i18n.__("Height", "sports-leagues"),
			weight: i18n.__("Weight", "sports-leagues"),
			bodyHint: i18n.__("Height and weight are shown as you type them, units included.", "sports-leagues"),
			job: i18n.__("Job", "sports-leagues"),
			jobTitle: i18n.__("Job title", "sports-leagues"),
			jobHint: i18n.__("Fills the Job when you add them to a team's staff.", "sports-leagues"),
			group: i18n.__("Group", "sports-leagues"),
			groupDesc: i18n.__("Official groups come from Sport Setup.", "sports-leagues"),
			noGroup: i18n.__("No group", "sports-leagues"),
			noGroups: i18n.__("No groups yet", "sports-leagues"),
			addGroups: i18n.__("Add groups in Sport Setup", "sports-leagues"),
			birth: i18n.__("Birth", "sports-leagues"),
			dob: i18n.__("Date of birth", "sports-leagues"),
			pob: i18n.__("Place of birth", "sports-leagues"),
			cob: i18n.__("Country of birth", "sports-leagues"),
			pickCountry: i18n.__("Pick a country", "sports-leagues"),
			dod: i18n.__("Date of death", "sports-leagues"),
			dodHint: i18n.__("The player page shows \"age at death\" instead of the age.", "sports-leagues"),
			addDod: i18n.__("Add Date of Death", "sports-leagues"),
			remove: i18n.__("Remove", "sports-leagues"),
			/** translators: %s: the date as stored, e.g. "1999-1-2". */
			oddDate: (value) => i18n.sprintf(i18n.__("Stored as \"%s\", not a full date (YYYY-MM-DD). Kept as typed.", "sports-leagues"), value),
			nationality: i18n.__("Nationality", "sports-leagues"),
			nationalityDesc: i18n.__("One or more. The first two show as flags in lists.", "sports-leagues"),
			addCountry: i18n.__("Type a country", "sports-leagues"),
			addAnother: i18n.__("Add another", "sports-leagues"),
			/** translators: %s: country name. */
			removeCountry: (name) => i18n.sprintf(i18n.__("Remove %s", "sports-leagues"), name),
			teamsTitle: i18n.__("Teams", "sports-leagues"),
			teamsNote: i18n.__("Rosters, numbers and seasons are set on the team.", "sports-leagues"),
			currentTeam: i18n.__("Current team", "sports-leagues"),
			noTeam: i18n.__("No team", "sports-leagues"),
			nationalTeam: i18n.__("National team", "sports-leagues"),
			noNationalTeams: i18n.__("No national teams yet", "sports-leagues"),
			nationalHint: i18n.__("Lists teams set as a national team (team › Details).", "sports-leagues"),
			customFields: i18n.__("Custom fields", "sports-leagues"),
			customFieldsDesc: i18n.__("Your own fields, from Settings.", "sports-leagues"),
			noCustomFields: i18n.__("No fields yet.", "sports-leagues"),
			addInSettings: i18n.__("Add them in Settings", "sports-leagues"),
			importTitle: i18n.__("Import", "sports-leagues"),
			importId: i18n.__("Import ID", "sports-leagues"),
			externalId: i18n.__("External ID", "sports-leagues"),
			externalIdHint: i18n.__("Data Import matches people by it.", "sports-leagues"),
			noResult: i18n.__("Nothing found", "sports-leagues"),
			rosters: i18n.__("Rosters", "sports-leagues"),
			logo: i18n.__("Logo", "sports-leagues"),
			team: i18n.__("Team", "sports-leagues"),
			season: i18n.__("Season", "sports-leagues"),
			number: i18n.__("Number", "sports-leagues"),
			rosterStatus: i18n.__("Status", "sports-leagues"),
			link: i18n.__("Link", "sports-leagues"),
			active: i18n.__("Active", "sports-leagues"),
			hiddenFromRoster: i18n.__("Hidden from the public roster", "sports-leagues"),
			openRoster: i18n.__("Open the Roster", "sports-leagues"),
			noRosters: i18n.__("Not in any team roster yet. Rosters are set on the team page, per season.", "sports-leagues"),
			rostersNote: i18n.__("From the team rosters. Shirt numbers and positions per season are changed there.", "sports-leagues"),
			/** translators: %s: season name, e.g. "2023-2024". */
			inSeason: (season) => i18n.sprintf(i18n.__("in %s", "sports-leagues"), season),
			/** translators: 1: shirt number, 2: season name. */
			shirtInSeason: (number, season) => i18n.sprintf(i18n.__("Shirt number %1$s in %2$s", "sports-leagues"), number, season),
			history: i18n.__("History", "sports-leagues"),
			addJob: i18n.__("Add Job", "sports-leagues"),
			noHistory: i18n.__("No jobs yet. The staff page lists them in the order set here.", "sports-leagues"),
			historyFoot: i18n.__("Shown on the staff page in this order. Drag to change it. The team is optional.", "sports-leagues"),
			noJobTitle: i18n.__("No job title", "sports-leagues"),
			/** translators: %s: team post ID. */
			teamNum: (id) => i18n.sprintf(i18n.__("Team #%s", "sports-leagues"), id),
			edit: i18n.__("Edit", "sports-leagues"),
			/** translators: %s: job title. */
			editJob: (job) => i18n.sprintf(i18n.__("Edit the job: %s", "sports-leagues"), job),
			/** translators: %s: job title. */
			removeJob: (job) => i18n.sprintf(i18n.__("Remove the job: %s", "sports-leagues"), job),
			dragToOrder: i18n.__("Drag to change the order", "sports-leagues"),
			teamOptional: i18n.__("Optional. Leave it empty for a job outside your teams.", "sports-leagues"),
			from: i18n.__("From", "sports-leagues"),
			to: i18n.__("To", "sports-leagues"),
			toHint: i18n.__("Empty = the current job.", "sports-leagues"),
			now: i18n.__("now", "sports-leagues"),
			customCodeTitle: i18n.__("Custom Code", "sports-leagues"),
			pro: i18n.__("PRO", "sports-leagues"),
			customCode: i18n.__("Custom code", "sports-leagues"),
			empty: i18n.__("Empty", "sports-leagues"),
			/** translators: %d: number of lines. */
			codeLines: (n) => i18n.sprintf(i18n._n("%d line", "%d lines", n, "sports-leagues"), n),
			textMedia: i18n.__("Text and Media", "sports-leagues"),
			bio: i18n.__("Bio", "sports-leagues"),
			bioHint: i18n.__("Shown under the header on the page.", "sports-leagues"),
			bottomContent: i18n.__("Bottom Content", "sports-leagues"),
			bottomHint: i18n.__("Shown at the bottom of the page, after everything else. Shortcodes work.", "sports-leagues"),
			gallery: i18n.__("Gallery", "sports-leagues"),
			galleryTitle: i18n.__("Gallery images", "sports-leagues"),
			addImages: i18n.__("Add Images", "sports-leagues"),
			/** translators: %d: position of the image in the gallery. */
			removeImage: (index) => i18n.sprintf(i18n.__("Remove image %d", "sports-leagues"), index),
			galleryNotes: i18n.__("Text below the gallery", "sports-leagues"),
			select: i18n.__("Select", "sports-leagues"),
			social: i18n.__("Social", "sports-leagues"),
			addLink: i18n.__("Add Link", "sports-leagues"),
			/** translators: %s: social network name. */
			removeLink: (label) => i18n.sprintf(i18n.__("Remove the %s link", "sports-leagues"), label)
		};
	}
	// src/vue/admin-person/AppPerson.vue
	var _hoisted_1 = ["aria-label"];
	var _hoisted_2 = ["src"];
	var _hoisted_3 = { class: "sl-te-logo-a" };
	var _hoisted_4 = { class: "sl-te-hd-t" };
	var _hoisted_5 = { class: "sl-te-hd-n" };
	var _hoisted_6 = {
		class: "screen-reader-text",
		for: "sl-pe-name"
	};
	var _hoisted_7 = ["placeholder"];
	var _hoisted_8 = { class: "sl-te-hd-title" };
	var _hoisted_9 = ["aria-label", "title"];
	var _hoisted_10 = { class: "sl-te-hd-m" };
	var _hoisted_11 = ["title"];
	var _hoisted_12 = {
		key: 1,
		class: "sl-te-opt"
	};
	var _hoisted_13 = ["href"];
	var _hoisted_14 = ["src"];
	var _hoisted_15 = ["title"];
	var _hoisted_16 = {
		class: "sl-pe-jersey",
		"aria-hidden": "true"
	};
	var _hoisted_17 = { class: "sl-pe-jn" };
	var _hoisted_18 = { class: "screen-reader-text" };
	var _hoisted_19 = { "aria-hidden": "true" };
	var _hoisted_20 = { key: 4 };
	var _hoisted_21 = {
		key: 5,
		class: "sl-pe-mdot",
		"aria-hidden": "true"
	};
	var _hoisted_22 = { key: 1 };
	var _hoisted_23 = { class: "sl-te-bar-r" };
	var _hoisted_24 = ["href"];
	var _hoisted_25 = ["aria-expanded", "aria-label"];
	var _hoisted_26 = {
		key: 0,
		class: "sl-pe-st-m"
	};
	var _hoisted_27 = ["aria-label"];
	var _hoisted_28 = ["aria-checked", "onClick"];
	var _hoisted_29 = {
		key: 0,
		class: "sl-te-post-l"
	};
	var _hoisted_30 = ["href"];
	var _hoisted_31 = { class: "sl-te-saveg" };
	var _hoisted_32 = ["disabled"];
	var _hoisted_33 = { class: "sl-te-main" };
	var _hoisted_34 = ["name", "value"];
	var _sfc_main = {
		__name: "AppPerson",
		setup(__props) {
			const s = getPersonStrings(kind);
			const isNew = !!payload.post?.isNew;
			const renaming = (0, vue.ref)(false);
			const nameInput = (0, vue.ref)(null);
			const saving = (0, vue.ref)(false);
			const statusOpen = (0, vue.ref)(false);
			const statusWrap = (0, vue.ref)(null);
			const bottomSlot = (0, vue.ref)(null);
			const headerEl = (0, vue.ref)(null);
			const headerHeight = (0, vue.ref)(96);
			let headerObserver = null;
			const { compact, update: updateCompact, noteHeight } = useCompactHeader(() => headerEl.value);
			const hiddenKeys = Object.keys(state.meta).filter((key) => !EDITOR_KEYS.includes(key));
			const trashUrl = document.querySelector("#delete-action a.submitdelete")?.href || "";
			const headMeta = (0, vue.computed)(() => {
				const m = state.meta;
				const items = [];
				if ("player" === kind && m._sl_position) {
					const position = (payload.positions || []).find((item) => item.id === m._sl_position);
					const named = !!position && position.name !== position.id;
					items.push({
						type: "chip",
						text: m._sl_position,
						title: s.position,
						named
					});
					if (named) items.push({
						type: "text",
						text: position.name
					});
				}
				if ("staff" === kind && m._sl_job_title) items.push({
					type: "text",
					text: m._sl_job_title
				});
				if ("official" === kind && m._sl_group) {
					const group = (payload.groups || []).find((item) => item.id === m._sl_group);
					items.push({
						type: "chip",
						text: group ? group.name : m._sl_group,
						title: s.group
					});
				}
				const code = m._sl_nationality[0];
				if (code) {
					const country = (payload.countries || []).find((item) => item.code === code);
					items.push({
						type: "flag",
						code,
						text: country ? country.name : code
					});
				}
				if (m._sl_date_of_death) {
					const years = yearsBetween(m._sl_date_of_birth, m._sl_date_of_death);
					if (null !== years) items.push({
						type: "text",
						text: s.died(m._sl_date_of_death.slice(0, 4), years)
					});
				} else {
					const years = yearsBetween(m._sl_date_of_birth);
					if (null !== years) items.push({
						type: "text",
						text: s.age(years)
					});
				}
				if (m._sl_current_team) {
					const team = (payload.teams || []).find((item) => item.id === m._sl_current_team);
					if (team) items.push({
						type: "team",
						id: team.id,
						text: team.name,
						logo: team.logo
					});
					const rows = (payload.rosters || []).filter((row) => row.teamId === m._sl_current_team && row.number);
					const row = rows.find((item) => item.seasonId === Number(payload.activeSeason)) || rows[0];
					if (row) items.push({
						type: "num",
						number: row.number,
						text: s.inSeason(row.seasonTitle),
						title: s.shirtInSeason(row.number, row.seasonTitle)
					});
				}
				return items.map((item, index) => ({
					...item,
					sep: index < items.length - 1 && !item.named
				}));
			});
			const STATUS_DOTS = {
				publish: "#008a20",
				"sl-hidden": "#646970",
				draft: "#dba617"
			};
			const statusOptions = (0, vue.computed)(() => [
				{
					value: "publish",
					label: s.published,
					note: s.publishedNote,
					dot: STATUS_DOTS.publish
				},
				...payload.post?.hasHidden && !isNew ? [{
					value: "sl-hidden",
					label: s.hidden,
					note: s.hiddenNote,
					dot: STATUS_DOTS["sl-hidden"]
				}] : [],
				{
					value: "draft",
					label: s.draft,
					note: s.draftNote,
					dot: STATUS_DOTS.draft
				}
			]);
			function statusLabel(value) {
				return {
					publish: s.published,
					"sl-hidden": s.hidden,
					draft: s.draft,
					pending: s.pending,
					private: s.privateSt,
					future: s.scheduled
				}[value] || value;
			}
			function statusDot(value) {
				return STATUS_DOTS[value] || "#8c8f94";
			}
			function onPointerDown(event) {
				if (statusOpen.value && statusWrap.value && !statusWrap.value.contains(event.target)) statusOpen.value = false;
			}
			function onKeyDown(event) {
				if ("Escape" === event.key && statusOpen.value) statusOpen.value = false;
			}
			function startRename() {
				renaming.value = true;
				(0, vue.nextTick)(() => nameInput.value?.focus());
			}
			(0, vue.watch)(() => state.title, (title) => {
				const input = document.getElementById("title");
				if (input) input.value = title;
			});
			const photoFrame = {};
			function pickPhoto() {
				openImagePicker({
					title: s.photo,
					button: s.select,
					cache: photoFrame
				}, ([image]) => {
					state.photo = {
						id: image.id,
						url: imageSizeUrl(image, "medium")
					};
				});
			}
			(0, vue.watch)(() => state.photo.id, (id) => {
				const input = document.getElementById("_thumbnail_id");
				if (input) input.value = id ? String(id) : "-1";
			});
			let submitting = false;
			function save() {
				if (saving.value) return;
				const select = document.getElementById("post_status");
				if (select) {
					if (!select.querySelector(`option[value="${state.status}"]`)) select.add(new Option(statusLabel(state.status), state.status));
					select.value = state.status;
				}
				const button = "publish" === state.status ? document.getElementById("publish") : document.getElementById("save-post") || document.getElementById("publish");
				if (button) {
					saving.value = true;
					button.click();
				}
			}
			function preview() {
				document.getElementById("post-preview")?.click();
			}
			function markDirty() {
				state.dirty = true;
			}
			function warnUnsaved(event) {
				if (state.dirty && !submitting) {
					event.preventDefault();
					event.returnValue = "";
				}
			}
			function onSubmit() {
				submitting = true;
			}
			function onScroll() {
				updateCompact();
			}
			(0, vue.watch)(() => [
				state.meta,
				state.title,
				state.photo,
				state.status,
				pro?.code
			], markDirty, { deep: true });
			(0, vue.onMounted)(() => {
				document.body.classList.add("sl-te-active");
				const slots = document.getElementById("sl-person-slots");
				if (slots) {
					const bottom = slots.querySelector("[data-sl-person-slot=\"bottom\"]");
					if (bottom && bottomSlot.value && bottom.innerHTML.trim()) bottomSlot.value.appendChild(bottom);
					else bottom?.remove();
					if (!slots.children.length) slots.remove();
				}
				if (headerEl.value && window.ResizeObserver) {
					headerObserver = new ResizeObserver(() => {
						headerHeight.value = Math.round(headerEl.value.getBoundingClientRect().height);
						noteHeight(headerHeight.value);
					});
					headerObserver.observe(headerEl.value);
				}
				document.getElementById("post")?.addEventListener("submit", onSubmit);
				document.addEventListener("pointerdown", onPointerDown);
				document.addEventListener("keydown", onKeyDown);
				window.addEventListener("beforeunload", warnUnsaved);
				window.addEventListener("scroll", onScroll, { passive: true });
				(0, vue.nextTick)(() => {
					state.dirty = false;
				});
			});
			(0, vue.onBeforeUnmount)(() => {
				headerObserver?.disconnect();
				document.getElementById("post")?.removeEventListener("submit", onSubmit);
				document.removeEventListener("pointerdown", onPointerDown);
				document.removeEventListener("keydown", onKeyDown);
				window.removeEventListener("beforeunload", warnUnsaved);
				window.removeEventListener("scroll", onScroll);
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					class: "sl-te sl-pe",
					style: (0, vue.normalizeStyle)({ "--sl-te-hd-h": headerHeight.value + "px" })
				}, [
					(0, vue.createElementVNode)("div", {
						ref_key: "headerEl",
						ref: headerEl,
						class: (0, vue.normalizeClass)(["sl-te-hd", { "is-compact": (0, vue.unref)(compact) }])
					}, [
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: (0, vue.normalizeClass)(["sl-te-logo sl-pe-photo", { "is-default": !(0, vue.unref)(state).photo.url }]),
							"aria-label": (0, vue.unref)(state).photo.url ? (0, vue.unref)(s).k.changePhoto : (0, vue.unref)(s).k.setPhoto,
							onClick: pickPhoto
						}, [(0, vue.createElementVNode)("img", {
							src: (0, vue.unref)(state).photo.url || (0, vue.unref)(payload).defaultPhoto,
							alt: ""
						}, null, 8, _hoisted_2), (0, vue.createElementVNode)("span", _hoisted_3, (0, vue.toDisplayString)((0, vue.unref)(state).photo.url ? (0, vue.unref)(s).change : (0, vue.unref)(s).setPhotoShort), 1)], 10, _hoisted_1),
						(0, vue.createElementVNode)("div", _hoisted_4, [(0, vue.createElementVNode)("div", _hoisted_5, [renaming.value || isNew ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
							(0, vue.createElementVNode)("label", _hoisted_6, (0, vue.toDisplayString)((0, vue.unref)(s).k.name), 1),
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: "sl-pe-name",
								ref_key: "nameInput",
								ref: nameInput,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(state).title = $event),
								class: "sl-te-hd-in",
								type: "text",
								placeholder: (0, vue.unref)(s).k.name,
								onKeydown: _cache[1] || (_cache[1] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => renaming.value = false, ["prevent"]), ["enter"]))
							}, null, 40, _hoisted_7), [[vue.vModelText, (0, vue.unref)(state).title]]),
							!isNew ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 0,
								type: "button",
								class: "button button-small",
								onClick: _cache[2] || (_cache[2] = ($event) => renaming.value = false)
							}, (0, vue.toDisplayString)((0, vue.unref)(s).done), 1)) : (0, vue.createCommentVNode)("", true)
						], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("span", _hoisted_8, (0, vue.toDisplayString)((0, vue.unref)(state).title || (0, vue.unref)(s).k.name), 1), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-te-ib",
							"aria-label": (0, vue.unref)(s).k.rename,
							title: (0, vue.unref)(s).k.rename,
							onClick: startRename
						}, [..._cache[4] || (_cache[4] = [(0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-edit",
							"aria-hidden": "true"
						}, null, -1)])], 8, _hoisted_9)], 64))]), (0, vue.createElementVNode)("div", _hoisted_10, [headMeta.value.length ? ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, (0, vue.renderList)(headMeta.value, (item, index) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: index }, ["chip" === item.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 0,
								class: "sl-te-ab",
								title: item.title
							}, (0, vue.toDisplayString)(item.text), 9, _hoisted_11)) : "flag" === item.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_12, [(0, vue.createVNode)(_sfc_main$10, {
								code: item.code,
								size: 16
							}, null, 8, ["code"]), (0, vue.createTextVNode)((0, vue.toDisplayString)(item.text), 1)])) : "team" === item.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
								key: 2,
								href: (0, vue.unref)(payload).urls.teamEdit + item.id,
								class: "sl-te-opt"
							}, [item.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: item.logo,
								alt: "",
								class: "sl-pe-tlogo"
							}, null, 8, _hoisted_14)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(item.text), 1)], 8, _hoisted_13)) : "num" === item.type ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 3,
								class: "sl-pe-num",
								title: item.title
							}, [
								(0, vue.createElementVNode)("span", _hoisted_16, [_cache[5] || (_cache[5] = (0, vue.createElementVNode)("svg", {
									width: "27",
									height: "24",
									viewBox: "0 0 45 40",
									focusable: "false"
								}, [(0, vue.createElementVNode)("path", { d: "M1 5.136 7.374.889C18.61 5.817 25.22 5.776 37.55.889L44 5.136v10.617l-6.45-2.123V39.11H7.374V13.63L1 15.753z" })], -1)), (0, vue.createElementVNode)("span", _hoisted_17, (0, vue.toDisplayString)(item.number), 1)]),
								(0, vue.createElementVNode)("span", _hoisted_18, (0, vue.toDisplayString)(item.title), 1),
								(0, vue.createElementVNode)("span", _hoisted_19, (0, vue.toDisplayString)(item.text), 1)
							], 8, _hoisted_15)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_20, (0, vue.toDisplayString)(item.text), 1)), item.sep ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_21, "·")) : (0, vue.createCommentVNode)("", true)], 64);
						}), 128)) : isNew ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_22, (0, vue.toDisplayString)((0, vue.unref)(s).newHint), 1)) : (0, vue.createCommentVNode)("", true)])]),
						(0, vue.createElementVNode)("div", _hoisted_23, [
							(0, vue.unref)(payload).post.viewUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("a", {
								href: (0, vue.unref)(payload).post.viewUrl,
								target: "_blank"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).k.view), 9, _hoisted_24), _cache[6] || (_cache[6] = (0, vue.createElementVNode)("span", {
								class: "sl-te-vline",
								"aria-hidden": "true"
							}, null, -1))], 64)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("div", {
								ref_key: "statusWrap",
								ref: statusWrap,
								class: "sl-pe-st"
							}, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button-link sl-pe-st-b",
								"aria-expanded": statusOpen.value ? "true" : "false",
								"aria-label": (0, vue.unref)(s).editStatus,
								onClick: _cache[3] || (_cache[3] = ($event) => statusOpen.value = !statusOpen.value)
							}, [
								(0, vue.createElementVNode)("span", {
									class: "sl-te-dot",
									style: (0, vue.normalizeStyle)({ background: statusDot((0, vue.unref)(state).status) }),
									"aria-hidden": "true"
								}, null, 4),
								(0, vue.createTextVNode)((0, vue.toDisplayString)(statusLabel((0, vue.unref)(state).status)), 1),
								_cache[7] || (_cache[7] = (0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-arrow-down-alt2",
									"aria-hidden": "true"
								}, null, -1))
							], 8, _hoisted_25), statusOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_26, [(0, vue.createElementVNode)("div", {
								role: "radiogroup",
								"aria-label": (0, vue.unref)(s).status
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(statusOptions.value, (option) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									key: option.value,
									type: "button",
									class: "sl-te-post-o",
									role: "radio",
									"aria-checked": option.value === (0, vue.unref)(state).status ? "true" : "false",
									onClick: ($event) => {
										(0, vue.unref)(state).status = option.value;
										statusOpen.value = false;
									}
								}, [
									(0, vue.createElementVNode)("span", {
										class: "sl-te-dot",
										style: (0, vue.normalizeStyle)({ background: option.dot }),
										"aria-hidden": "true"
									}, null, 4),
									(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(option.label), 1),
									(0, vue.createElementVNode)("small", null, (0, vue.toDisplayString)(option.note), 1)
								], 8, _hoisted_28);
							}), 128))], 8, _hoisted_27), !isNew ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_29, [(0, vue.createElementVNode)("a", {
								href: "#",
								onClick: (0, vue.withModifiers)(preview, ["prevent"])
							}, (0, vue.toDisplayString)((0, vue.unref)(s).preview), 1), (0, vue.unref)(trashUrl) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
								key: 0,
								href: (0, vue.unref)(trashUrl),
								class: "sl-te-trash"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).moveToTrash), 9, _hoisted_30)) : (0, vue.createCommentVNode)("", true)])) : (0, vue.createCommentVNode)("", true)])) : (0, vue.createCommentVNode)("", true)], 512),
							(0, vue.createElementVNode)("div", _hoisted_31, [
								_cache[9] || (_cache[9] = (0, vue.createElementVNode)("span", {
									class: "sl-te-vline",
									"aria-hidden": "true"
								}, null, -1)),
								(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-te-save", { "is-saved": !(0, vue.unref)(state).dirty && !isNew }]) }, [_cache[8] || (_cache[8] = (0, vue.createElementVNode)("span", {
									class: "sl-te-dot",
									"aria-hidden": "true"
								}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(isNew ? (0, vue.unref)(s).notSaved : (0, vue.unref)(state).dirty ? (0, vue.unref)(s).unsaved : (0, vue.unref)(s).allSaved), 1)], 2),
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button button-primary",
									disabled: saving.value,
									onClick: save
								}, (0, vue.toDisplayString)(saving.value ? (0, vue.unref)(s).saving : isNew ? (0, vue.unref)(s).k.publish : (0, vue.unref)(s).k.save), 9, _hoisted_32)
							])
						])
					], 2),
					(0, vue.createElementVNode)("div", _hoisted_33, [
						(0, vue.createVNode)(_sfc_main$8, { s: (0, vue.unref)(s) }, null, 8, ["s"]),
						"player" === (0, vue.unref)(kind) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$7, {
							key: 0,
							s: (0, vue.unref)(s)
						}, null, 8, ["s"])) : (0, vue.createCommentVNode)("", true),
						"staff" === (0, vue.unref)(kind) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$6, {
							key: 1,
							s: (0, vue.unref)(s)
						}, null, 8, ["s"])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createVNode)(_sfc_main$3, {
							s: (0, vue.unref)(s),
							onChange: markDirty
						}, null, 8, ["s"]),
						"player" === (0, vue.unref)(kind) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$2, {
							key: 2,
							s: (0, vue.unref)(s)
						}, null, 8, ["s"])) : (0, vue.createCommentVNode)("", true),
						(0, vue.unref)(pro) && "official" !== (0, vue.unref)(kind) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$1, {
							key: 3,
							s: (0, vue.unref)(s)
						}, null, 8, ["s"])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", {
							ref_key: "bottomSlot",
							ref: bottomSlot,
							class: "sl-te-slot"
						}, null, 512)
					]),
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(hiddenKeys), (key) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
							key,
							type: "hidden",
							name: key,
							value: (0, vue.unref)(postedValue)(key)
						}, null, 8, _hoisted_34);
					}), 128))
				], 4);
			};
		}
	};
	// src/vue/admin-person/main.js
	window.addEventListener("DOMContentLoaded", () => {
		if (document.getElementById("sl-app-person") && window._slPerson) (0, vue.createApp)(_sfc_main).mount("#sl-app-person");
	});
});
})();
