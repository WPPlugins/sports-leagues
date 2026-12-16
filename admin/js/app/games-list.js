(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = "@keyframes spinning{0%{transform:rotate(0)}to{transform:rotate(2turn)}}fieldset[disabled] .multiselect{pointer-events:none}.multiselect__spinner{background:#fff;width:40px;height:38px;display:block;position:absolute;top:1px;right:1px}.multiselect__spinner:after,.multiselect__spinner:before{content:\"\";border:2px solid #0000;border-top-color:#41b883;border-radius:100%;width:16px;height:16px;margin:-8px 0 0 -8px;animation:2.4s cubic-bezier(.41,.26,.2,.62) infinite spinning;position:absolute;top:50%;left:50%;box-shadow:0 0 0 1px #0000}.multiselect__spinner:after{animation:2.4s cubic-bezier(.51,.09,.21,.8) spinning}.multiselect__loading-enter-active{opacity:1;transition:opacity .4s ease-in-out}.multiselect__loading-leave-active{transition:opacity .4s ease-in-out}.multiselect__loading-enter,.multiselect__loading-leave-active{opacity:0}.multiselect,.multiselect__input,.multiselect__single{touch-action:manipulation;font-family:inherit;font-size:16px}.multiselect{box-sizing:content-box;text-align:left;color:#35495e;width:100%;min-height:40px;display:block;position:relative}.multiselect *{box-sizing:border-box}.multiselect:focus{outline:0}.multiselect--disabled{pointer-events:none;opacity:.6;background:#ededed}.multiselect--active{z-index:50}.multiselect--active:not(.multiselect--above) .multiselect__current,.multiselect--active:not(.multiselect--above) .multiselect__input,.multiselect--active:not(.multiselect--above) .multiselect__tags{border-bottom-right-radius:0;border-bottom-left-radius:0}.multiselect--active .multiselect__select{transform:rotate(180deg)}.multiselect--above.multiselect--active .multiselect__current,.multiselect--above.multiselect--active .multiselect__input,.multiselect--above.multiselect--active .multiselect__tags{border-top-left-radius:0;border-top-right-radius:0}.multiselect__input{margin-bottom:8px;padding:0 0 0 5px}.multiselect__input,.multiselect__single{box-sizing:border-box;vertical-align:top;background:#fff;border:0;border-radius:5px;width:100%;min-height:20px;line-height:20px;transition:border .1s;display:inline-block;position:relative}.multiselect__input::placeholder{color:#35495e}.multiselect__tag~.multiselect__input,.multiselect__tag~.multiselect__single{width:auto}.multiselect__input:hover,.multiselect__single:hover{border-color:#cfcfcf}.multiselect__input:focus,.multiselect__single:focus{border-color:#a8a8a8;outline:0}.multiselect__single{margin-bottom:8px;padding:0 0 0 5px}.multiselect__tags-wrap{display:inline}.multiselect__tags{background:#fff;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 40px 0 8px;font-size:14px;display:block}.multiselect__tag{color:#fff;white-space:nowrap;text-overflow:ellipsis;background:#41b883;border-radius:5px;max-width:100%;margin-bottom:5px;margin-right:10px;padding:4px 26px 4px 10px;line-height:1;display:inline-block;position:relative;overflow:hidden}.multiselect__tag-icon{cursor:pointer;font-weight:700;font-style:initial;text-align:center;border-radius:5px;width:22px;margin-left:7px;line-height:22px;transition:all .2s;position:absolute;top:0;bottom:0;right:0}.multiselect__tag-icon:after{content:\"×\";color:#266d4d;font-size:14px}.multiselect__tag-icon:focus:after,.multiselect__tag-icon:hover:after{color:#fff}.multiselect__current,.multiselect__select{box-sizing:border-box;cursor:pointer;margin:0;line-height:16px;text-decoration:none;display:block}.multiselect__current{white-space:nowrap;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 30px 0 12px;overflow:hidden}.multiselect__select{text-align:center;width:40px;height:38px;padding:4px 8px;transition:transform .2s;position:absolute;top:1px;right:1px}.multiselect__select:before{color:#999;content:\"\";border:5px solid #0000;border-top-color:#999;border-bottom-width:0;margin-top:4px;position:relative;top:65%;right:0}.multiselect__placeholder{color:#adadad;margin-bottom:10px;padding-top:2px;display:inline-block}.multiselect--active .multiselect__placeholder{display:none}.multiselect__content-wrapper{z-index:50;-webkit-overflow-scrolling:touch;background:#fff;border:1px solid #e8e8e8;border-top:none;border-bottom-right-radius:5px;border-bottom-left-radius:5px;width:100%;max-height:240px;display:block;position:absolute;overflow:auto}.multiselect__content{vertical-align:top;min-width:100%;margin:0;padding:0;list-style:none;display:inline-block}.multiselect--above .multiselect__content-wrapper{border-top:1px solid #e8e8e8;border-bottom:none;border-radius:5px 5px 0 0;bottom:100%}.multiselect__content::-webkit-scrollbar{display:none}.multiselect__element{display:block}.multiselect__option{text-transform:none;vertical-align:middle;cursor:pointer;white-space:nowrap;min-height:40px;padding:12px;line-height:16px;text-decoration:none;display:block;position:relative}.multiselect__option:after{padding-left:20px;padding-right:12px;font-size:13px;line-height:40px;position:absolute;top:0;right:0}.multiselect__option--highlight{color:#fff;background:#41b883;outline:0}.multiselect__option--highlight:after{content:attr(data-select);color:#fff;background:#41b883}.multiselect__option--selected{color:#35495e;background:#f3f3f3;font-weight:700}.multiselect__option--selected:after{content:attr(data-selected);color:silver;background:inherit}.multiselect__option--selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect--disabled .multiselect__current,.multiselect--disabled .multiselect__select{color:#a6a6a6;background:#ededed}.multiselect__option--disabled{cursor:text;pointer-events:none;color:#a6a6a6!important;background:#ededed!important}.multiselect__option--group{color:#35495e;background:#ededed}.multiselect__option--group.multiselect__option--highlight{color:#fff;background:#35495e}.multiselect__option--group.multiselect__option--highlight:after{background:#35495e}.multiselect__option--disabled.multiselect__option--highlight{background:#dedede}.multiselect__option--group-selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--group-selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect-enter-active,.multiselect-leave-active{transition:all .15s}.multiselect-enter,.multiselect-leave-active{opacity:0}.multiselect__strong{vertical-align:top;margin-bottom:8px;line-height:20px;display:inline-block}[dir=rtl] .multiselect{text-align:right}[dir=rtl] .multiselect__select{left:1px;right:auto}[dir=rtl] .multiselect__tags{padding:8px 8px 0 40px}[dir=rtl] .multiselect__content{text-align:right}[dir=rtl] .multiselect__option:after{left:0;right:auto}[dir=rtl] .multiselect__clear{left:12px;right:auto}[dir=rtl] .multiselect__spinner{left:1px;right:auto}.mx-icon-left:before,.mx-icon-right:before,.mx-icon-double-left:before,.mx-icon-double-right:before,.mx-icon-double-left:after,.mx-icon-double-right:after{content:\"\";vertical-align:middle;box-sizing:border-box;transform-origin:50%;border:0 solid;border-width:2px 0 0 2px;border-radius:1px;width:10px;height:10px;display:inline-block;position:relative;top:-1px;transform:rotate(-45deg)scale(.7)}.mx-icon-double-left:after{left:-4px}.mx-icon-double-right:before{left:4px}.mx-icon-right:before,.mx-icon-double-right:before,.mx-icon-double-right:after{transform:rotate(135deg)scale(.7)}.mx-btn{box-sizing:border-box;cursor:pointer;color:#73879c;white-space:nowrap;background-color:#0000;border:1px solid #0000001a;border-radius:4px;outline:none;margin:0;padding:7px 15px;font-size:14px;font-weight:500;line-height:1}.mx-btn:hover{color:#1284e7;border-color:#1284e7}.mx-btn-text{text-align:left;line-height:inherit;border:0;padding:0 4px}.mx-scrollbar{height:100%}.mx-scrollbar:hover .mx-scrollbar-track{opacity:1}.mx-scrollbar-wrap{height:100%;overflow:hidden auto}.mx-scrollbar-track{z-index:1;opacity:0;border-radius:4px;width:6px;transition:opacity .24s ease-out;position:absolute;top:2px;bottom:2px;right:2px}.mx-scrollbar-track .mx-scrollbar-thumb{cursor:pointer;border-radius:inherit;background-color:#9093994d;width:100%;height:0;transition:background-color .3s;position:absolute}.mx-zoom-in-down-enter-active,.mx-zoom-in-down-leave-active{opacity:1;transform-origin:top;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1);transform:scaleY(1)}.mx-zoom-in-down-enter,.mx-zoom-in-down-enter-from,.mx-zoom-in-down-leave-to{opacity:0;transform:scaleY(0)}.mx-datepicker{width:210px;display:inline-block;position:relative}.mx-datepicker svg{vertical-align:-.15em;fill:currentColor;width:1em;height:1em;overflow:hidden}.mx-datepicker-range{width:320px}.mx-datepicker-inline{width:auto}.mx-input-wrapper{position:relative}.mx-input-wrapper .mx-icon-clear{display:none}.mx-input-wrapper:hover .mx-icon-clear{display:block}.mx-input-wrapper:hover .mx-icon-clear+.mx-icon-calendar{display:none}.mx-input{box-sizing:border-box;color:#555;background-color:#fff;border:1px solid #ccc;border-radius:4px;width:100%;height:34px;padding:6px 30px 6px 10px;font-size:14px;line-height:1.4;display:inline-block;box-shadow:inset 0 1px 1px #00000013}.mx-input:hover,.mx-input:focus{border-color:#409aff}.mx-input:disabled,.mx-input.disabled{color:#ccc;cursor:not-allowed;background-color:#f3f3f3;border-color:#ccc}.mx-input:focus{outline:none}.mx-input::-ms-clear{display:none}.mx-icon-calendar,.mx-icon-clear{color:#00000080;vertical-align:middle;font-size:16px;line-height:1;position:absolute;top:50%;right:8px;transform:translateY(-50%)}.mx-icon-clear{cursor:pointer}.mx-icon-clear:hover{color:#000c}.mx-datepicker-main{color:#73879c;background-color:#fff;border:1px solid #e8e8e8;font:14px/1.5 Helvetica Neue,Helvetica,Arial,Microsoft Yahei,sans-serif}.mx-datepicker-popup{z-index:2001;margin-top:1px;margin-bottom:1px;position:absolute;box-shadow:0 6px 12px #0000002d}.mx-datepicker-sidebar{float:left;box-sizing:border-box;width:100px;padding:6px;overflow:auto}.mx-datepicker-sidebar+.mx-datepicker-content{border-left:1px solid #e8e8e8;margin-left:100px}.mx-datepicker-body{-webkit-user-select:none;user-select:none;position:relative}.mx-btn-shortcut{padding:0 6px;line-height:24px;display:block}.mx-datepicker-header{border-bottom:1px solid #e8e8e8;padding:6px 8px}.mx-datepicker-footer{text-align:right;border-top:1px solid #e8e8e8;padding:6px 8px}.mx-calendar-range,.mx-time-range{display:flex}@media (max-width:750px){.mx-calendar-range,.mx-time-range{flex-direction:column}}.mx-calendar{box-sizing:border-box;width:248px;padding:6px 12px}.mx-calendar+.mx-calendar{border-left:1px solid #e8e8e8}.mx-calendar-header,.mx-time-header{box-sizing:border-box;text-align:center;height:34px;line-height:34px;overflow:hidden}.mx-btn-icon-left,.mx-btn-icon-double-left{float:left}.mx-btn-icon-right,.mx-btn-icon-double-right{float:right}.mx-calendar-header-label{font-size:14px}.mx-calendar-decade-separator{margin:0 2px}.mx-calendar-decade-separator:after{content:\"~\"}.mx-calendar-content{box-sizing:border-box;height:224px;position:relative}.mx-calendar-content .cell{cursor:pointer}.mx-calendar-content .cell:hover{color:#73879c;background-color:#f3f9fe}.mx-calendar-content .cell.active{color:#fff;background-color:#1284e7}.mx-calendar-content .cell.in-range,.mx-calendar-content .cell.hover-in-range{color:#73879c;background-color:#dbedfb}.mx-calendar-content .cell.disabled{cursor:not-allowed;color:#ccc;background-color:#f3f3f3}.mx-calendar-week-mode .mx-date-row{cursor:pointer}.mx-calendar-week-mode .mx-date-row:hover{background-color:#f3f9fe}.mx-calendar-week-mode .mx-date-row.mx-active-week{background-color:#dbedfb}.mx-calendar-week-mode .mx-date-row .cell:hover,.mx-calendar-week-mode .mx-date-row .cell.active{color:inherit;background-color:#0000}.mx-week-number{opacity:.5}.mx-table{table-layout:fixed;border-collapse:separate;border-spacing:0;box-sizing:border-box;text-align:center;width:100%;height:100%}.mx-table th{vertical-align:middle;padding:0;font-weight:500}.mx-table td{vertical-align:middle;padding:0}.mx-table-date td,.mx-table-date th{height:32px;font-size:12px}.mx-table-date .today{color:#2a90e9}.mx-table-date .cell.not-current-month{color:#ccc;background:0 0}.mx-time{background:#fff;flex:1;width:224px}.mx-time+.mx-time{border-left:1px solid #e8e8e8}.mx-date-time{width:248px;height:270px;position:relative}.mx-date-time .mx-time{width:100%;height:100%;position:absolute;top:0;left:0}.mx-date-time-range{width:496px;height:270px;position:relative}.mx-date-time-range .mx-time-range{width:100%;height:100%;position:absolute;top:0;left:0}.mx-time-header{border-bottom:1px solid #e8e8e8}.mx-time-content{box-sizing:border-box;height:224px;overflow:hidden}.mx-time-columns{width:100%;height:100%;display:flex;overflow:hidden}.mx-time-column{text-align:center;border-left:1px solid #e8e8e8;flex:1;position:relative}.mx-time-column:first-child{border-left:0}.mx-time-column .mx-time-list{margin:0;padding:0;list-style:none}.mx-time-column .mx-time-list:after{content:\"\";height:192px;display:block}.mx-time-column .mx-time-item{cursor:pointer;height:32px;font-size:12px;line-height:32px}.mx-time-column .mx-time-item:hover{color:#73879c;background-color:#f3f9fe}.mx-time-column .mx-time-item.active{color:#1284e7;background-color:#0000;font-weight:700}.mx-time-column .mx-time-item.disabled{cursor:not-allowed;color:#ccc;background-color:#f3f3f3}.mx-time-option{cursor:pointer;padding:8px 10px;font-size:14px;line-height:20px}.mx-time-option:hover{color:#73879c;background-color:#f3f9fe}.mx-time-option.active{color:#1284e7;background-color:#0000;font-weight:700}.mx-time-option.disabled{cursor:not-allowed;color:#ccc;background-color:#f3f3f3}\n/*$vite$:1*/";
	document.head.appendChild(__vite_style__);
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
	var _hoisted_1$5 = [
		"tabindex",
		"aria-expanded",
		"aria-owns",
		"aria-activedescendant"
	];
	var _hoisted_2$4 = {
		ref: "tags",
		class: "multiselect__tags"
	};
	var _hoisted_3$3 = { class: "multiselect__tags-wrap" };
	var _hoisted_4$3 = ["textContent"];
	var _hoisted_5$4 = ["onKeydown", "onMousedown"];
	var _hoisted_6$3 = ["textContent"];
	var _hoisted_7$2 = { class: "multiselect__spinner" };
	var _hoisted_8$2 = [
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
	var _hoisted_9$2 = ["id", "aria-multiselectable"];
	var _hoisted_10$2 = { key: 0 };
	var _hoisted_11$2 = { class: "multiselect__option" };
	var _hoisted_12$2 = [
		"aria-selected",
		"id",
		"role"
	];
	var _hoisted_13$2 = [
		"onClick",
		"onMouseenter",
		"data-select",
		"data-selected",
		"data-deselect"
	];
	var _hoisted_14$2 = [
		"data-select",
		"data-deselect",
		"onMouseenter",
		"onMousedown"
	];
	var _hoisted_15$2 = { class: "multiselect__option" };
	var _hoisted_16$2 = { class: "multiselect__option" };
	function render$3(_ctx, _cache, $props, $setup, $data, $options) {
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
			(0, vue.createElementVNode)("div", _hoisted_2$4, [
				(0, vue.renderSlot)(_ctx.$slots, "selection", {
					search: _ctx.search,
					remove: _ctx.removeElement,
					values: $options.visibleValues,
					isOpen: _ctx.isOpen
				}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_3$3, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)($options.visibleValues, (option, index) => {
					return (0, vue.renderSlot)(_ctx.$slots, "tag", {
						option,
						search: _ctx.search,
						remove: _ctx.removeElement
					}, () => [((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						class: "multiselect__tag",
						key: index,
						onMousedown: _cache[1] || (_cache[1] = (0, vue.withModifiers)(() => {}, ["prevent"]))
					}, [(0, vue.createElementVNode)("span", { textContent: (0, vue.toDisplayString)(_ctx.getOptionLabel(option)) }, null, 8, _hoisted_4$3), (0, vue.createElementVNode)("i", {
						tabindex: "1",
						onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]), ["enter"]),
						onMousedown: (0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]),
						class: "multiselect__tag-icon"
					}, null, 40, _hoisted_5$4)], 32))]);
				}), 256))], 512), [[vue.vShow, $options.visibleValues.length > 0]]), _ctx.internalValue && _ctx.internalValue.length > $props.limit ? (0, vue.renderSlot)(_ctx.$slots, "limit", { key: 0 }, () => [(0, vue.createElementVNode)("strong", {
					class: "multiselect__strong",
					textContent: (0, vue.toDisplayString)($props.limitText(_ctx.internalValue.length - $props.limit))
				}, null, 8, _hoisted_6$3)]) : (0, vue.createCommentVNode)("v-if", true)]),
				(0, vue.createVNode)(vue.Transition, { name: "multiselect__loading" }, {
					default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "loading", {}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_7$2, null, 512), [[vue.vShow, $props.loading]])])]),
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
				}, null, 44, _hoisted_8$2)) : (0, vue.createCommentVNode)("v-if", true),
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
					_ctx.multiple && _ctx.max === _ctx.internalValue.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("li", _hoisted_10$2, [(0, vue.createElementVNode)("span", _hoisted_11$2, [(0, vue.renderSlot)(_ctx.$slots, "maxElements", {}, () => [(0, vue.createTextVNode)("Maximum of " + (0, vue.toDisplayString)(_ctx.max) + " options selected. First remove a selected option to select another.", 1)])])])) : (0, vue.createCommentVNode)("v-if", true),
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
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_13$2)) : (0, vue.createCommentVNode)("v-if", true), option && (option.$isLabel || option.$isDisabled) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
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
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_14$2)) : (0, vue.createCommentVNode)("v-if", true)], 8, _hoisted_12$2);
					}), 128)) : (0, vue.createCommentVNode)("v-if", true),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_15$2, [(0, vue.renderSlot)(_ctx.$slots, "noResult", { search: _ctx.search }, () => [_cache[20] || (_cache[20] = (0, vue.createTextVNode)("No elements found. Consider changing the search query."))])])], 512), [[vue.vShow, $props.showNoResults && _ctx.filteredOptions.length === 0 && _ctx.search && !$props.loading]]),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_16$2, [(0, vue.renderSlot)(_ctx.$slots, "noOptions", {}, () => [_cache[21] || (_cache[21] = (0, vue.createTextVNode)("List is empty."))])])], 512), [[vue.vShow, $props.showNoOptions && _ctx.filteredOptions.length === 0 && !_ctx.search && !$props.loading]]),
					(0, vue.renderSlot)(_ctx.$slots, "afterList")
				], 12, _hoisted_9$2)], 38)) : (0, vue.createCommentVNode)("v-if", true)]),
				_: 3
			})], 8, ["to", "disabled"]))
		], 42, _hoisted_1$5);
	}
	script.render = render$3;
	// node_modules/date-format-parse/es/util.js
	function isDate(value) {
		return value instanceof Date || Object.prototype.toString.call(value) === "[object Date]";
	}
	function toDate(value) {
		if (isDate(value)) return new Date(value.getTime());
		if (value == null) return /* @__PURE__ */ new Date(NaN);
		return new Date(value);
	}
	function isValidDate$1(value) {
		return isDate(value) && !isNaN(value.getTime());
	}
	function startOfWeek(value) {
		var firstDayOfWeek = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
		if (!(firstDayOfWeek >= 0 && firstDayOfWeek <= 6)) throw new RangeError("weekStartsOn must be between 0 and 6");
		var date = toDate(value);
		var diff = (date.getDay() + 7 - firstDayOfWeek) % 7;
		date.setDate(date.getDate() - diff);
		date.setHours(0, 0, 0, 0);
		return date;
	}
	function startOfWeekYear(value) {
		var _ref = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, _ref$firstDayOfWeek = _ref.firstDayOfWeek, firstDayOfWeek = _ref$firstDayOfWeek === void 0 ? 0 : _ref$firstDayOfWeek, _ref$firstWeekContain = _ref.firstWeekContainsDate, firstWeekContainsDate = _ref$firstWeekContain === void 0 ? 1 : _ref$firstWeekContain;
		if (!(firstWeekContainsDate >= 1 && firstWeekContainsDate <= 7)) throw new RangeError("firstWeekContainsDate must be between 1 and 7");
		var date = toDate(value);
		var year = date.getFullYear();
		var firstDateOfFirstWeek = /* @__PURE__ */ new Date(0);
		for (var i = year + 1; i >= year - 1; i--) {
			firstDateOfFirstWeek.setFullYear(i, 0, firstWeekContainsDate);
			firstDateOfFirstWeek.setHours(0, 0, 0, 0);
			firstDateOfFirstWeek = startOfWeek(firstDateOfFirstWeek, firstDayOfWeek);
			if (date.getTime() >= firstDateOfFirstWeek.getTime()) break;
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
		return Math.round(diff / 6048e5) + 1;
	}
	// node_modules/date-format-parse/es/locale/en.js
	var locale$1 = {
		months: [
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December"
		],
		monthsShort: [
			"Jan",
			"Feb",
			"Mar",
			"Apr",
			"May",
			"Jun",
			"Jul",
			"Aug",
			"Sep",
			"Oct",
			"Nov",
			"Dec"
		],
		weekdays: [
			"Sunday",
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday"
		],
		weekdaysShort: [
			"Sun",
			"Mon",
			"Tue",
			"Wed",
			"Thu",
			"Fri",
			"Sat"
		],
		weekdaysMin: [
			"Su",
			"Mo",
			"Tu",
			"We",
			"Th",
			"Fr",
			"Sa"
		],
		firstDayOfWeek: 0,
		firstWeekContainsDate: 1
	};
	// node_modules/date-format-parse/es/format.js
	var REGEX_FORMAT = /\[([^\]]+)]|YYYY|YY?|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|m{1,2}|s{1,2}|Z{1,2}|S{1,3}|w{1,2}|x|X|a|A/g;
	function pad(val) {
		var len = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 2;
		var output = "".concat(Math.abs(val));
		var sign = val < 0 ? "-" : "";
		while (output.length < len) output = "0".concat(output);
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
	var meridiem = function meridiem(h, _, isLowercase) {
		var word = h < 12 ? "AM" : "PM";
		return isLowercase ? word.toLocaleLowerCase() : word;
	};
	var formatFlags = {
		Y: function Y(date) {
			var y = date.getFullYear();
			return y <= 9999 ? "".concat(y) : "+".concat(y);
		},
		YY: function YY(date) {
			return pad(date.getFullYear(), 4).substr(2);
		},
		YYYY: function YYYY(date) {
			return pad(date.getFullYear(), 4);
		},
		M: function M(date) {
			return date.getMonth() + 1;
		},
		MM: function MM(date) {
			return pad(date.getMonth() + 1, 2);
		},
		MMM: function MMM(date, locale) {
			return locale.monthsShort[date.getMonth()];
		},
		MMMM: function MMMM(date, locale) {
			return locale.months[date.getMonth()];
		},
		D: function D(date) {
			return date.getDate();
		},
		DD: function DD(date) {
			return pad(date.getDate(), 2);
		},
		H: function H(date) {
			return date.getHours();
		},
		HH: function HH(date) {
			return pad(date.getHours(), 2);
		},
		h: function h(date) {
			var hours = date.getHours();
			if (hours === 0) return 12;
			if (hours > 12) return hours % 12;
			return hours;
		},
		hh: function hh() {
			return pad(formatFlags.h.apply(formatFlags, arguments), 2);
		},
		m: function m(date) {
			return date.getMinutes();
		},
		mm: function mm(date) {
			return pad(date.getMinutes(), 2);
		},
		s: function s(date) {
			return date.getSeconds();
		},
		ss: function ss(date) {
			return pad(date.getSeconds(), 2);
		},
		S: function S(date) {
			return Math.floor(date.getMilliseconds() / 100);
		},
		SS: function SS(date) {
			return pad(Math.floor(date.getMilliseconds() / 10), 2);
		},
		SSS: function SSS(date) {
			return pad(date.getMilliseconds(), 3);
		},
		d: function d(date) {
			return date.getDay();
		},
		dd: function dd(date, locale) {
			return locale.weekdaysMin[date.getDay()];
		},
		ddd: function ddd(date, locale) {
			return locale.weekdaysShort[date.getDay()];
		},
		dddd: function dddd(date, locale) {
			return locale.weekdays[date.getDay()];
		},
		A: function A(date, locale) {
			return (locale.meridiem || meridiem)(date.getHours(), date.getMinutes(), false);
		},
		a: function a(date, locale) {
			return (locale.meridiem || meridiem)(date.getHours(), date.getMinutes(), true);
		},
		Z: function Z(date) {
			return formatTimezone(getOffset(date), ":");
		},
		ZZ: function ZZ(date) {
			return formatTimezone(getOffset(date));
		},
		X: function X(date) {
			return Math.floor(date.getTime() / 1e3);
		},
		x: function x(date) {
			return date.getTime();
		},
		w: function w(date, locale) {
			return getWeek(date, {
				firstDayOfWeek: locale.firstDayOfWeek,
				firstWeekContainsDate: locale.firstWeekContainsDate
			});
		},
		ww: function ww(date, locale) {
			return pad(formatFlags.w(date, locale), 2);
		}
	};
	function format(val, str) {
		var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
		var formatStr = str ? String(str) : "YYYY-MM-DDTHH:mm:ss.SSSZ";
		var date = toDate(val);
		if (!isValidDate$1(date)) return "Invalid Date";
		var locale = options.locale || locale$1;
		return formatStr.replace(REGEX_FORMAT, function(match, p1) {
			if (p1) return p1;
			if (typeof formatFlags[match] === "function") return "".concat(formatFlags[match](date, locale));
			return match;
		});
	}
	// node_modules/date-format-parse/es/parse.js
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
			for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) arr2[i] = arr[i];
			return arr2;
		}
	}
	function ownKeys(object, enumerableOnly) {
		var keys = Object.keys(object);
		if (Object.getOwnPropertySymbols) {
			var symbols = Object.getOwnPropertySymbols(object);
			if (enumerableOnly) symbols = symbols.filter(function(sym) {
				return Object.getOwnPropertyDescriptor(object, sym).enumerable;
			});
			keys.push.apply(keys, symbols);
		}
		return keys;
	}
	function _objectSpread(target) {
		for (var i = 1; i < arguments.length; i++) {
			var source = arguments[i] != null ? arguments[i] : {};
			if (i % 2) ownKeys(source, true).forEach(function(key) {
				_defineProperty(target, key, source[key]);
			});
			else if (Object.getOwnPropertyDescriptors) Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
			else ownKeys(source).forEach(function(key) {
				Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
			});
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
		if (!(Symbol.iterator in Object(arr) || Object.prototype.toString.call(arr) === "[object Arguments]")) return;
		var _arr = [];
		var _n = true;
		var _d = false;
		var _e = void 0;
		try {
			for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) {
				_arr.push(_s.value);
				if (i && _arr.length === i) break;
			}
		} catch (err) {
			_d = true;
			_e = err;
		} finally {
			try {
				if (!_n && _i["return"] != null) _i["return"]();
			} finally {
				if (_d) throw _e;
			}
		}
		return _arr;
	}
	function _arrayWithHoles(arr) {
		if (Array.isArray(arr)) return arr;
	}
	function _defineProperty(obj, key, value) {
		if (key in obj) Object.defineProperty(obj, key, {
			value,
			enumerable: true,
			configurable: true,
			writable: true
		});
		else obj[key] = value;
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
	var addParseFlag = function addParseFlag(token, regex, callback) {
		var tokens = Array.isArray(token) ? token : [token];
		var func;
		if (typeof callback === "string") func = function func(input) {
			return _defineProperty({}, callback, parseInt(input, 10));
		};
		else func = callback;
		tokens.forEach(function(key) {
			parseFlags[key] = [regex, func];
		});
	};
	var escapeStringRegExp = function escapeStringRegExp(str) {
		return str.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&");
	};
	var matchWordRegExp = function matchWordRegExp(localeKey) {
		return function(locale) {
			var array = locale[localeKey];
			if (!Array.isArray(array)) throw new Error("Locale[".concat(localeKey, "] need an array"));
			return new RegExp(array.map(escapeStringRegExp).join("|"));
		};
	};
	var matchWordCallback = function matchWordCallback(localeKey, key) {
		return function(input, locale) {
			var array = locale[localeKey];
			if (!Array.isArray(array)) throw new Error("Locale[".concat(localeKey, "] need an array"));
			var index = array.indexOf(input);
			if (index < 0) throw new Error("Invalid Word");
			return _defineProperty({}, key, index);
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
	function matchMeridiem(locale) {
		return locale.meridiemParse || /[ap]\.?m?\.?/i;
	}
	function defaultIsPM(input) {
		return "".concat(input).toLowerCase().charAt(0) === "p";
	}
	addParseFlag(["A", "a"], matchMeridiem, function(input, locale) {
		return { isPM: typeof locale.isPM === "function" ? locale.isPM(input) : defaultIsPM(input) };
	});
	function offsetFromString(str) {
		var _ref9 = _slicedToArray(str.match(/([+-]|\d\d)/g) || [
			"-",
			"0",
			"0"
		], 3), symbol = _ref9[0], hour = _ref9[1], minute = _ref9[2];
		var minutes = parseInt(hour, 10) * 60 + parseInt(minute, 10);
		if (minutes === 0) return 0;
		return symbol === "+" ? -minutes : +minutes;
	}
	addParseFlag(["Z", "ZZ"], matchShortOffset, function(input) {
		return { offset: offsetFromString(input) };
	});
	addParseFlag("x", matchSigned, function(input) {
		return { date: new Date(parseInt(input, 10)) };
	});
	addParseFlag("X", matchTimestamp, function(input) {
		return { date: /* @__PURE__ */ new Date(parseFloat(input) * 1e3) };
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
				if (hour < 12) return hour + 12;
			} else if (hour === 12) return 0;
		}
		return hour;
	}
	function getFullInputArray(input) {
		var backupDate = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : /* @__PURE__ */ new Date();
		var result = [
			0,
			0,
			1,
			0,
			0,
			0,
			0
		];
		var backupArr = [
			backupDate.getFullYear(),
			backupDate.getMonth(),
			backupDate.getDate(),
			backupDate.getHours(),
			backupDate.getMinutes(),
			backupDate.getSeconds(),
			backupDate.getMilliseconds()
		];
		var useBackup = true;
		for (var i = 0; i < 7; i++) if (input[i] === void 0) result[i] = useBackup ? backupArr[i] : result[i];
		else {
			result[i] = input[i];
			useBackup = false;
		}
		return result;
	}
	function createDate$1(y, m, d, h, M, s, ms) {
		var date;
		if (y < 100 && y >= 0) {
			date = new Date(y + 400, m, d, h, M, s, ms);
			if (isFinite(date.getFullYear())) date.setFullYear(y);
		} else date = new Date(y, m, d, h, M, s, ms);
		return date;
	}
	function createUTCDate() {
		var date;
		for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
		var y = args[0];
		if (y < 100 && y >= 0) {
			args[0] += 400;
			date = new Date(Date.UTC.apply(Date, args));
			if (isFinite(date.getUTCFullYear())) date.setUTCFullYear(y);
		} else date = new Date(Date.UTC.apply(Date, args));
		return date;
	}
	function makeParser(dateString, format, locale) {
		var tokens = format.match(formattingTokens);
		if (!tokens) throw new Error();
		var length = tokens.length;
		var mark = {};
		for (var i = 0; i < length; i += 1) {
			var token = tokens[i];
			var parseTo = parseFlags[token];
			if (!parseTo) {
				var word = token.replace(/^\[|\]$/g, "");
				if (dateString.indexOf(word) === 0) dateString = dateString.substr(word.length);
				else throw new Error("not match");
			} else {
				var regex = typeof parseTo[0] === "function" ? parseTo[0](locale) : parseTo[0];
				var parser = parseTo[1];
				var value = (regex.exec(dateString) || [])[0];
				var obj = parser(value, locale);
				mark = _objectSpread({}, mark, {}, obj);
				dateString = dateString.replace(value, "");
			}
		}
		return mark;
	}
	function parse(str, format) {
		var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
		try {
			var _options$locale = options.locale, _locale = _options$locale === void 0 ? locale$1 : _options$locale, _options$backupDate = options.backupDate, backupDate = _options$backupDate === void 0 ? /* @__PURE__ */ new Date() : _options$backupDate;
			var parseResult = makeParser(str, format, _locale);
			var year = parseResult.year, month = parseResult.month, day = parseResult.day, hour = parseResult.hour, minute = parseResult.minute, second = parseResult.second, millisecond = parseResult.millisecond, isPM = parseResult.isPM, date = parseResult.date, offset = parseResult.offset, weekday = parseResult.weekday, week = parseResult.week;
			if (date) return date;
			var inputArray = [
				year,
				month,
				day,
				hour,
				minute,
				second,
				millisecond
			];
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
			} else parsedDate = createDate$1.apply(void 0, _toConsumableArray(result));
			if (weekday !== void 0 && parsedDate.getDay() !== weekday) return /* @__PURE__ */ new Date(NaN);
			return parsedDate;
		} catch (e) {
			return /* @__PURE__ */ new Date(NaN);
		}
	}
	// node_modules/vue-datepicker-next/index.es.js
	var __defProp = Object.defineProperty;
	var __defProps = Object.defineProperties;
	var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
	var __getOwnPropSymbols = Object.getOwnPropertySymbols;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __propIsEnum = Object.prototype.propertyIsEnumerable;
	var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, {
		enumerable: true,
		configurable: true,
		writable: true,
		value
	}) : obj[key] = value;
	var __spreadValues = (a, b) => {
		for (var prop in b || (b = {})) if (__hasOwnProp.call(b, prop)) __defNormalProp(a, prop, b[prop]);
		if (__getOwnPropSymbols) {
			for (var prop of __getOwnPropSymbols(b)) if (__propIsEnum.call(b, prop)) __defNormalProp(a, prop, b[prop]);
		}
		return a;
	};
	var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
	var __objRest = (source, exclude) => {
		var target = {};
		for (var prop in source) if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0) target[prop] = source[prop];
		if (source != null && __getOwnPropSymbols) {
			for (var prop of __getOwnPropSymbols(source)) if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop)) target[prop] = source[prop];
		}
		return target;
	};
	var lang = {
		formatLocale: locale$1,
		yearFormat: "YYYY",
		monthFormat: "MMM",
		monthBeforeYear: true
	};
	var defaultLocale = "en";
	var locales = {};
	locales[defaultLocale] = lang;
	function locale(name, object, isLocal = false) {
		if (typeof name !== "string") return locales[defaultLocale];
		let l = defaultLocale;
		if (locales[name]) l = name;
		if (object) {
			locales[name] = object;
			l = name;
		}
		if (!isLocal) defaultLocale = l;
		return locales[name] || locales[defaultLocale];
	}
	function getLocale(name) {
		return locale(name, void 0, true);
	}
	function chunk(arr, size) {
		if (!Array.isArray(arr)) return [];
		const result = [];
		const len = arr.length;
		let i = 0;
		size = size || len;
		while (i < len) result.push(arr.slice(i, i += size));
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
		if (!isPlainObject(obj)) return res;
		if (!Array.isArray(props)) props = [props];
		props.forEach((prop) => {
			if (Object.prototype.hasOwnProperty.call(obj, prop)) res[prop] = obj[prop];
		});
		return res;
	}
	function mergeDeep(target, source) {
		if (!isPlainObject(target)) return {};
		let result = target;
		if (isPlainObject(source)) Object.keys(source).forEach((key) => {
			let value = source[key];
			const targetValue = target[key];
			if (isPlainObject(value) && isPlainObject(targetValue)) value = mergeDeep(targetValue, value);
			result = __spreadProps(__spreadValues({}, result), { [key]: value });
		});
		return result;
	}
	function padNumber(value) {
		const num = parseInt(String(value), 10);
		return num < 10 ? `0${num}` : `${num}`;
	}
	function camelcase(str) {
		return str.replace(/-(\w)/g, (_, c) => c ? c.toUpperCase() : "");
	}
	var localeContextKey = "datepicker_locale";
	var prefixClassKey = "datepicker_prefixClass";
	var getWeekKey = "datepicker_getWeek";
	function useLocale() {
		return (0, vue.inject)(localeContextKey, (0, vue.shallowRef)(getLocale()));
	}
	function provideLocale(lang2) {
		const locale2 = (0, vue.computed)(() => {
			if (isPlainObject(lang2.value)) return mergeDeep(getLocale(), lang2.value);
			return getLocale(lang2.value);
		});
		(0, vue.provide)(localeContextKey, locale2);
		return locale2;
	}
	function providePrefixClass(value) {
		(0, vue.provide)(prefixClassKey, value);
	}
	function usePrefixClass() {
		return (0, vue.inject)(prefixClassKey, "mx");
	}
	function provideGetWeek(value) {
		(0, vue.provide)(getWeekKey, value);
	}
	function useGetWeek() {
		return (0, vue.inject)(getWeekKey, getWeek);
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
		return {
			width,
			height
		};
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
		if (dw - relativeRect.left < targetWidth && relativeRect.right < targetWidth) left = offsetX - relativeRect.left + 1;
		else if (relativeRect.left + relativeRect.width / 2 <= dw / 2) left = offsetX;
		else left = offsetX + relativeRect.width - targetWidth;
		if (relativeRect.top <= targetHeight && dh - relativeRect.bottom <= targetHeight) top = offsetY + dh - relativeRect.top - targetHeight;
		else if (relativeRect.top + relativeRect.height / 2 <= dh / 2) top = offsetY + relativeRect.height;
		else top = offsetY - targetHeight;
		return {
			left: `${left}px`,
			top: `${top}px`
		};
	}
	function getScrollParent(node, until = document.body) {
		if (!node || node === until) return null;
		const style = (value, prop) => getComputedStyle(value, null).getPropertyValue(prop);
		return /(auto|scroll)/.test(style(node, "overflow") + style(node, "overflow-y") + style(node, "overflow-x")) ? node : getScrollParent(node.parentElement, until);
	}
	var scrollBarWidth;
	function getScrollbarWidth() {
		if (typeof window === "undefined") return 0;
		if (scrollBarWidth !== void 0) return scrollBarWidth;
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
	var mousedownEvent = "ontouchend" in document ? "touchstart" : "mousedown";
	function rafThrottle(fn) {
		let isRunning = false;
		return function fnBinfRaf(...args) {
			if (isRunning) return;
			isRunning = true;
			requestAnimationFrame(() => {
				isRunning = false;
				fn.apply(this, args);
			});
		};
	}
	function defineVueComponent(setup, props) {
		return {
			setup,
			name: setup.name,
			props
		};
	}
	function withDefault(props, defaultProps) {
		return new Proxy(props, { get(target, key) {
			const value = target[key];
			if (value !== void 0) return value;
			return defaultProps[key];
		} });
	}
	var keys = () => (props) => props;
	var resolveProps = (obj, booleanKeys2) => {
		const props = {};
		for (const key in obj) if (Object.prototype.hasOwnProperty.call(obj, key)) {
			const camelizeKey = camelcase(key);
			let value = obj[key];
			if (booleanKeys2.indexOf(camelizeKey) !== -1 && value === "") value = true;
			props[camelizeKey] = value;
		}
		return props;
	};
	function Popup(originalProps, { slots }) {
		const props = withDefault(originalProps, { appendToBody: true });
		const prefixClass = usePrefixClass();
		const popup = (0, vue.ref)(null);
		const position = (0, vue.ref)({
			left: "",
			top: ""
		});
		const displayPopup = () => {
			if (!props.visible || !popup.value) return;
			const relativeElement = props.getRelativeElement();
			if (!relativeElement) return;
			const { width, height } = getPopupElementSize(popup.value);
			position.value = getRelativePosition(relativeElement, width, height, props.appendToBody);
		};
		(0, vue.watchEffect)(displayPopup, { flush: "post" });
		(0, vue.watchEffect)((onInvalidate) => {
			const relativeElement = props.getRelativeElement();
			if (!relativeElement) return;
			const scrollElement = getScrollParent(relativeElement) || window;
			const handleMove = rafThrottle(displayPopup);
			scrollElement.addEventListener("scroll", handleMove);
			window.addEventListener("resize", handleMove);
			onInvalidate(() => {
				scrollElement.removeEventListener("scroll", handleMove);
				window.removeEventListener("resize", handleMove);
			});
		}, { flush: "post" });
		const handleClickOutside = (evt) => {
			if (!props.visible) return;
			const target = evt.target;
			const el = popup.value;
			const relativeElement = props.getRelativeElement();
			if (el && !el.contains(target) && relativeElement && !relativeElement.contains(target)) props.onClickOutside(evt);
		};
		(0, vue.watchEffect)((onInvalidate) => {
			document.addEventListener(mousedownEvent, handleClickOutside);
			onInvalidate(() => {
				document.removeEventListener(mousedownEvent, handleClickOutside);
			});
		});
		return () => {
			return (0, vue.createVNode)(vue.Teleport, {
				"to": "body",
				"disabled": !props.appendToBody
			}, { default: () => [(0, vue.createVNode)(vue.Transition, { "name": `${prefixClass}-zoom-in-down` }, { default: () => {
				var _a;
				return [props.visible && (0, vue.createVNode)("div", {
					"ref": popup,
					"class": `${prefixClass}-datepicker-main ${prefixClass}-datepicker-popup ${props.className}`,
					"style": [__spreadValues({ position: "absolute" }, position.value), props.style || {}]
				}, [(_a = slots.default) == null ? void 0 : _a.call(slots)])];
			} })] });
		};
	}
	var Popup$1 = defineVueComponent(Popup, keys()([
		"style",
		"className",
		"visible",
		"appendToBody",
		"onClickOutside",
		"getRelativeElement"
	]));
	var _hoisted_1$2$1 = {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 1024 1024",
		width: "1em",
		height: "1em"
	};
	var _hoisted_3$2$1 = [/* @__PURE__ */ (0, vue.createElementVNode)("path", { d: "M940.218 107.055H730.764v-60.51H665.6v60.51H363.055v-60.51H297.89v60.51H83.78c-18.617 0-32.581 13.963-32.581 32.581v805.237c0 18.618 13.964 32.582 32.582 32.582h861.09c18.619 0 32.583-13.964 32.583-32.582V139.636c-4.655-18.618-18.619-32.581-37.237-32.581zm-642.327 65.163v60.51h65.164v-60.51h307.2v60.51h65.163v-60.51h176.873v204.8H116.364v-204.8H297.89zM116.364 912.291V442.18H912.29v470.11H116.364z" }, null, -1)];
	function render$2(_ctx, _cache) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", _hoisted_1$2$1, _hoisted_3$2$1);
	}
	var _hoisted_1$1$1 = {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 1024 1024",
		width: "1em",
		height: "1em"
	};
	var _hoisted_3$1$1 = [/* @__PURE__ */ (0, vue.createElementVNode)("path", { d: "M810.005 274.005 572.011 512l237.994 237.995-60.01 60.01L512 572.011 274.005 810.005l-60.01-60.01L451.989 512 213.995 274.005l60.01-60.01L512 451.989l237.995-237.994z" }, null, -1)];
	function render$1(_ctx, _cache) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", _hoisted_1$1$1, _hoisted_3$1$1);
	}
	var _hoisted_1$4 = {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		width: "1em",
		height: "1em"
	};
	var _hoisted_5$3 = [
		/* @__PURE__ */ (0, vue.createElementVNode)("path", {
			d: "M0 0h24v24H0z",
			fill: "none"
		}, null, -1),
		/* @__PURE__ */ (0, vue.createElementVNode)("path", { d: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" }, null, -1),
		/* @__PURE__ */ (0, vue.createElementVNode)("path", { d: "M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" }, null, -1)
	];
	function render(_ctx, _cache) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", _hoisted_1$4, _hoisted_5$3);
	}
	function createDate(y, M = 0, d = 1, h2 = 0, m = 0, s = 0, ms = 0) {
		const date = new Date(y, M, d, h2, m, s, ms);
		if (y < 100 && y >= 0) date.setFullYear(y);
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
			if (isValidDate(date)) return date;
		}
		const rest = values.slice(1);
		if (rest.length) return getValidDate(...rest);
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
	function getCalendar({ firstDayOfWeek, year, month }) {
		const arr = [];
		const calendar = createDate(year, month, 0);
		const lastDayInLastMonth = calendar.getDate();
		const firstDayInLastMonth = lastDayInLastMonth - (calendar.getDay() + 7 - firstDayOfWeek) % 7;
		for (let i = firstDayInLastMonth; i <= lastDayInLastMonth; i++) arr.push(createDate(year, month, i - lastDayInLastMonth));
		calendar.setMonth(month + 1, 0);
		const lastDayInCurrentMonth = calendar.getDate();
		for (let i = 1; i <= lastDayInCurrentMonth; i++) arr.push(createDate(year, month, i));
		const nextMonthLength = 42 - (lastDayInLastMonth - firstDayInLastMonth + 1) - lastDayInCurrentMonth;
		for (let i = 1; i <= nextMonthLength; i++) arr.push(createDate(year, month, lastDayInCurrentMonth + i));
		return arr;
	}
	function setMonth(dirtyDate, dirtyMonth) {
		const date = new Date(dirtyDate);
		const month = typeof dirtyMonth === "function" ? dirtyMonth(date.getMonth()) : Number(dirtyMonth);
		const daysInMonth = createDate(date.getFullYear(), month + 1, 0).getDate();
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
	function PickerInput(originalProps, { slots }) {
		const props = withDefault(originalProps, {
			editable: true,
			disabled: false,
			clearable: true,
			range: false,
			multiple: false
		});
		const prefixClass = usePrefixClass();
		const userInput = (0, vue.ref)(null);
		const innerSeparator = (0, vue.computed)(() => {
			return props.separator || (props.range ? " ~ " : ",");
		});
		const isValidValue = (value) => {
			if (props.range) return isValidRangeDate(value);
			if (props.multiple) return isValidDates(value);
			return isValidDate(value);
		};
		const isDisabledValue = (value) => {
			if (Array.isArray(value)) return value.some((v) => props.disabledDate(v));
			return props.disabledDate(value);
		};
		const text = (0, vue.computed)(() => {
			if (userInput.value !== null) return userInput.value;
			if (typeof props.renderInputText === "function") return props.renderInputText(props.value);
			if (!isValidValue(props.value)) return "";
			if (Array.isArray(props.value)) return props.value.map((v) => props.formatDate(v)).join(innerSeparator.value);
			return props.formatDate(props.value);
		});
		const handleClear = (evt) => {
			var _a;
			if (evt) evt.stopPropagation();
			props.onChange(props.range ? [null, null] : null);
			(_a = props.onClear) == null || _a.call(props);
		};
		const handleChange = () => {
			var _a;
			if (!props.editable || userInput.value === null) return;
			const text2 = userInput.value.trim();
			userInput.value = null;
			if (text2 === "") {
				handleClear();
				return;
			}
			let date;
			if (props.range) {
				let arr = text2.split(innerSeparator.value);
				if (arr.length !== 2) arr = text2.split(innerSeparator.value.trim());
				date = arr.map((v) => props.parseDate(v.trim()));
			} else if (props.multiple) date = text2.split(innerSeparator.value).map((v) => props.parseDate(v.trim()));
			else date = props.parseDate(text2);
			if (isValidValue(date) && !isDisabledValue(date)) props.onChange(date);
			else (_a = props.onInputError) == null || _a.call(props, text2);
		};
		const handleInput = (evt) => {
			userInput.value = typeof evt === "string" ? evt : evt.target.value;
		};
		const handleKeydown = (evt) => {
			const { keyCode } = evt;
			if (keyCode === 9) props.onBlur();
			else if (keyCode === 13) handleChange();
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
			return (0, vue.createVNode)("div", {
				"class": `${prefixClass}-input-wrapper`,
				"onClick": props.onClick
			}, [
				((_a = slots.input) == null ? void 0 : _a.call(slots, inputProps)) || (0, vue.createVNode)("input", inputProps, null),
				showClearIcon ? (0, vue.createVNode)("i", {
					"class": `${prefixClass}-icon-clear`,
					"onClick": handleClear
				}, [((_b = slots["icon-clear"]) == null ? void 0 : _b.call(slots)) || (0, vue.createVNode)(render$1, null, null)]) : null,
				(0, vue.createVNode)("i", { "class": `${prefixClass}-icon-calendar` }, [((_c = slots["icon-calendar"]) == null ? void 0 : _c.call(slots)) || (0, vue.createVNode)(render$2, null, null)])
			]);
		};
	}
	var pickerInputBaseProps = keys()([
		"placeholder",
		"editable",
		"disabled",
		"clearable",
		"inputClass",
		"inputAttr",
		"range",
		"multiple",
		"separator",
		"renderInputText",
		"onInputError",
		"onClear"
	]);
	var PickerInput$1 = defineVueComponent(PickerInput, keys()([
		"value",
		"formatDate",
		"parseDate",
		"disabledDate",
		"onChange",
		"onFocus",
		"onBlur",
		"onClick",
		...pickerInputBaseProps
	]));
	function Picker(originalProps, { slots }) {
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
		const locale2 = provideLocale((0, vue.toRef)(originalProps, "lang"));
		const container = (0, vue.ref)();
		const getContainer = () => container.value;
		const defaultOpen = (0, vue.ref)(false);
		const popupVisible = (0, vue.computed)(() => {
			return !props.disabled && (typeof props.open === "boolean" ? props.open : defaultOpen.value);
		});
		const openPopup = () => {
			var _a2, _b;
			if (props.disabled || popupVisible.value) return;
			defaultOpen.value = true;
			(_a2 = props["onUpdate:open"]) == null || _a2.call(props, true);
			(_b = props.onOpen) == null || _b.call(props);
		};
		const closePopup = () => {
			var _a2, _b;
			if (!popupVisible.value) return;
			defaultOpen.value = false;
			(_a2 = props["onUpdate:open"]) == null || _a2.call(props, false);
			(_b = props.onClose) == null || _b.call(props);
		};
		const formatDate = (date, fmt) => {
			fmt = fmt || props.format;
			if (isPlainObject(props.formatter) && typeof props.formatter.stringify === "function") return props.formatter.stringify(date, fmt);
			return format(date, fmt, { locale: locale2.value.formatLocale });
		};
		const parseDate = (value, fmt) => {
			fmt = fmt || props.format;
			if (isPlainObject(props.formatter) && typeof props.formatter.parse === "function") return props.formatter.parse(value, fmt);
			const backupDate = /* @__PURE__ */ new Date();
			return parse(value, fmt, {
				locale: locale2.value.formatLocale,
				backupDate
			});
		};
		const value2date = (value) => {
			switch (props.valueType) {
				case "date": return value instanceof Date ? new Date(value.getTime()) : /* @__PURE__ */ new Date(NaN);
				case "timestamp": return typeof value === "number" ? new Date(value) : /* @__PURE__ */ new Date(NaN);
				case "format": return typeof value === "string" ? parseDate(value) : /* @__PURE__ */ new Date(NaN);
				default: return typeof value === "string" ? parseDate(value, props.valueType) : /* @__PURE__ */ new Date(NaN);
			}
		};
		const date2value = (date) => {
			if (!isValidDate(date)) return null;
			switch (props.valueType) {
				case "date": return date;
				case "timestamp": return date.getTime();
				case "format": return formatDate(date);
				default: return formatDate(date, props.valueType);
			}
		};
		const innerValue = (0, vue.computed)(() => {
			const value = props.value;
			if (props.range) return (Array.isArray(value) ? value.slice(0, 2) : [null, null]).map(value2date);
			if (props.multiple) return (Array.isArray(value) ? value : []).map(value2date);
			return value2date(value);
		});
		const emitValue = (date, type, close = true) => {
			var _a2, _b;
			const value = Array.isArray(date) ? date.map(date2value) : date2value(date);
			(_a2 = props["onUpdate:value"]) == null || _a2.call(props, value);
			(_b = props.onChange) == null || _b.call(props, value, type);
			if (close) closePopup();
			return value;
		};
		const currentValue = (0, vue.ref)(/* @__PURE__ */ new Date());
		(0, vue.watchEffect)(() => {
			if (popupVisible.value) currentValue.value = innerValue.value;
		});
		const handleSelect = (val, type) => {
			if (props.confirm) currentValue.value = val;
			else emitValue(val, type, !props.multiple && (type === props.type || type === "time"));
		};
		const handleConfirm = () => {
			var _a2;
			const value = emitValue(currentValue.value);
			(_a2 = props.onConfirm) == null || _a2.call(props, value);
		};
		const disabledDateTime = (v) => {
			return props.disabledDate(v) || props.disabledTime(v);
		};
		const renderSidebar = (slotProps) => {
			var _a2;
			const { prefixClass } = props;
			return (0, vue.createVNode)("div", { "class": `${prefixClass}-datepicker-sidebar` }, [(_a2 = slots.sidebar) == null ? void 0 : _a2.call(slots, slotProps), (props.shortcuts || []).map((v, i) => (0, vue.createVNode)("button", {
				"key": i,
				"data-index": i,
				"type": "button",
				"class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-btn-shortcut`,
				"onClick": () => {
					var _a3;
					const date = (_a3 = v.onClick) == null ? void 0 : _a3.call(v);
					if (date) emitValue(date);
				}
			}, [v.text]))]);
		};
		return () => {
			var _a2, _b;
			const { prefixClass, disabled, confirm, range, popupClass, popupStyle, appendToBody } = props;
			const slotProps = {
				value: currentValue.value,
				["onUpdate:value"]: handleSelect,
				emit: emitValue
			};
			const header = slots.header && (0, vue.createVNode)("div", { "class": `${prefixClass}-datepicker-header` }, [slots.header(slotProps)]);
			const footer = (slots.footer || confirm) && (0, vue.createVNode)("div", { "class": `${prefixClass}-datepicker-footer` }, [(_a2 = slots.footer) == null ? void 0 : _a2.call(slots, slotProps), confirm && (0, vue.createVNode)("button", {
				"type": "button",
				"class": `${prefixClass}-btn ${prefixClass}-datepicker-btn-confirm`,
				"onClick": handleConfirm
			}, [props.confirmText])]);
			const content = (_b = slots.content) == null ? void 0 : _b.call(slots, slotProps);
			const sidedar = (slots.sidebar || props.shortcuts) && renderSidebar(slotProps);
			return (0, vue.createVNode)("div", {
				"ref": container,
				"class": {
					[`${prefixClass}-datepicker`]: true,
					[`${prefixClass}-datepicker-range`]: range,
					disabled
				}
			}, [(0, vue.createVNode)(PickerInput$1, __spreadProps(__spreadValues({}, pick(props, pickerInputBaseProps)), {
				"value": innerValue.value,
				"formatDate": formatDate,
				"parseDate": parseDate,
				"disabledDate": disabledDateTime,
				"onChange": emitValue,
				"onClick": openPopup,
				"onFocus": openPopup,
				"onBlur": closePopup
			}), pick(slots, [
				"icon-calendar",
				"icon-clear",
				"input"
			])), (0, vue.createVNode)(Popup$1, {
				"className": popupClass,
				"style": popupStyle,
				"visible": popupVisible.value,
				"appendToBody": appendToBody,
				"getRelativeElement": getContainer,
				"onClickOutside": closePopup
			}, { default: () => [sidedar, (0, vue.createVNode)("div", { "class": `${prefixClass}-datepicker-content` }, [
				header,
				content,
				footer
			])] })]);
		};
	}
	var Picker$1 = defineVueComponent(Picker, [...keys()([
		"value",
		"valueType",
		"type",
		"format",
		"formatter",
		"lang",
		"prefixClass",
		"appendToBody",
		"open",
		"popupClass",
		"popupStyle",
		"confirm",
		"confirmText",
		"shortcuts",
		"disabledDate",
		"disabledTime",
		"onOpen",
		"onClose",
		"onConfirm",
		"onChange",
		"onUpdate:open",
		"onUpdate:value"
	]), ...pickerInputBaseProps]);
	function ButtonIcon(_a) {
		var _b = _a, { value } = _b, rest = __objRest(_b, ["value"]);
		const prefixClass = usePrefixClass();
		return (0, vue.createVNode)("button", __spreadProps(__spreadValues({}, rest), {
			"type": "button",
			"class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-btn-icon-${value}`
		}), [(0, vue.createVNode)("i", { "class": `${prefixClass}-icon-${value}` }, null)]);
	}
	function TableHeader({ type, calendar, onUpdateCalendar }, { slots }) {
		var _a;
		const prefixClass = usePrefixClass();
		const lastMonth = () => {
			onUpdateCalendar(setMonth(calendar, (v) => v - 1));
		};
		const nextMonth = () => {
			onUpdateCalendar(setMonth(calendar, (v) => v + 1));
		};
		const lastYear = () => {
			onUpdateCalendar(setYear(calendar, (v) => v - 1));
		};
		const nextYear = () => {
			onUpdateCalendar(setYear(calendar, (v) => v + 1));
		};
		const lastDecade = () => {
			onUpdateCalendar(setYear(calendar, (v) => v - 10));
		};
		const nextDecade = () => {
			onUpdateCalendar(setYear(calendar, (v) => v + 10));
		};
		return (0, vue.createVNode)("div", { "class": `${prefixClass}-calendar-header` }, [
			(0, vue.createVNode)(ButtonIcon, {
				"value": "double-left",
				"onClick": type === "year" ? lastDecade : lastYear
			}, null),
			type === "date" && (0, vue.createVNode)(ButtonIcon, {
				"value": "left",
				"onClick": lastMonth
			}, null),
			(0, vue.createVNode)(ButtonIcon, {
				"value": "double-right",
				"onClick": type === "year" ? nextDecade : nextYear
			}, null),
			type === "date" && (0, vue.createVNode)(ButtonIcon, {
				"value": "right",
				"onClick": nextMonth
			}, null),
			(0, vue.createVNode)("span", { "class": `${prefixClass}-calendar-header-label` }, [(_a = slots.default) == null ? void 0 : _a.call(slots)])
		]);
	}
	function TableDate({ calendar, isWeekMode, showWeekNumber, titleFormat, getWeekActive, getCellClasses, onSelect, onUpdatePanel, onUpdateCalendar, onDateMouseEnter, onDateMouseLeave }) {
		const prefixClass = usePrefixClass();
		const getWeekNumber = useGetWeek();
		const locale2 = useLocale().value;
		const { yearFormat, monthBeforeYear, monthFormat = "MMM", formatLocale } = locale2;
		const firstDayOfWeek = formatLocale.firstDayOfWeek || 0;
		let days = locale2.days || formatLocale.weekdaysMin;
		days = days.concat(days).slice(firstDayOfWeek, firstDayOfWeek + 7);
		const dates = chunk(getCalendar({
			firstDayOfWeek,
			year: calendar.getFullYear(),
			month: calendar.getMonth()
		}), 7);
		const formatDate = (date, fmt) => {
			return format(date, fmt, { locale: locale2.formatLocale });
		};
		const handlePanelChange = (panel) => {
			onUpdatePanel(panel);
		};
		const getCellDate = (el) => {
			const [row, col] = el.getAttribute("data-index").split(",").map((v) => parseInt(v, 10));
			const value = dates[row][col];
			return new Date(value);
		};
		const handleCellClick = (evt) => {
			onSelect(getCellDate(evt.currentTarget));
		};
		const handleMouseEnter = (evt) => {
			if (onDateMouseEnter) onDateMouseEnter(getCellDate(evt.currentTarget));
		};
		const handleMouseLeave = (evt) => {
			if (onDateMouseLeave) onDateMouseLeave(getCellDate(evt.currentTarget));
		};
		const yearLabel = (0, vue.createVNode)("button", {
			"type": "button",
			"class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-btn-current-year`,
			"onClick": () => handlePanelChange("year")
		}, [formatDate(calendar, yearFormat)]);
		const monthLabel = (0, vue.createVNode)("button", {
			"type": "button",
			"class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-btn-current-month`,
			"onClick": () => handlePanelChange("month")
		}, [formatDate(calendar, monthFormat)]);
		showWeekNumber = typeof showWeekNumber === "boolean" ? showWeekNumber : isWeekMode;
		return (0, vue.createVNode)("div", { "class": [`${prefixClass}-calendar ${prefixClass}-calendar-panel-date`, { [`${prefixClass}-calendar-week-mode`]: isWeekMode }] }, [(0, vue.createVNode)(TableHeader, {
			"type": "date",
			"calendar": calendar,
			"onUpdateCalendar": onUpdateCalendar
		}, { default: () => [monthBeforeYear ? [monthLabel, yearLabel] : [yearLabel, monthLabel]] }), (0, vue.createVNode)("div", { "class": `${prefixClass}-calendar-content` }, [(0, vue.createVNode)("table", { "class": `${prefixClass}-table ${prefixClass}-table-date` }, [(0, vue.createVNode)("thead", null, [(0, vue.createVNode)("tr", null, [showWeekNumber && (0, vue.createVNode)("th", { "class": `${prefixClass}-week-number-header` }, null), days.map((day) => (0, vue.createVNode)("th", { "key": day }, [day]))])]), (0, vue.createVNode)("tbody", null, [dates.map((row, i) => (0, vue.createVNode)("tr", {
			"key": i,
			"class": [`${prefixClass}-date-row`, { [`${prefixClass}-active-week`]: getWeekActive(row) }]
		}, [showWeekNumber && (0, vue.createVNode)("td", {
			"class": `${prefixClass}-week-number`,
			"data-index": `${i},0`,
			"onClick": handleCellClick
		}, [(0, vue.createVNode)("div", null, [getWeekNumber(row[0])])]), row.map((cell, j) => (0, vue.createVNode)("td", {
			"key": j,
			"class": ["cell", getCellClasses(cell)],
			"title": formatDate(cell, titleFormat),
			"data-index": `${i},${j}`,
			"onClick": handleCellClick,
			"onMouseenter": handleMouseEnter,
			"onMouseleave": handleMouseLeave
		}, [(0, vue.createVNode)("div", null, [cell.getDate()])]))]))])])])]);
	}
	function TableMonth({ calendar, getCellClasses, onSelect, onUpdateCalendar, onUpdatePanel }) {
		const prefixClass = usePrefixClass();
		const locale2 = useLocale().value;
		const months = locale2.months || locale2.formatLocale.monthsShort;
		const getDate = (month) => {
			return createDate(calendar.getFullYear(), month);
		};
		const handleClick = (evt) => {
			const month = evt.currentTarget.getAttribute("data-month");
			onSelect(getDate(parseInt(month, 10)));
		};
		return (0, vue.createVNode)("div", { "class": `${prefixClass}-calendar ${prefixClass}-calendar-panel-month` }, [(0, vue.createVNode)(TableHeader, {
			"type": "month",
			"calendar": calendar,
			"onUpdateCalendar": onUpdateCalendar
		}, { default: () => [(0, vue.createVNode)("button", {
			"type": "button",
			"class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-btn-current-year`,
			"onClick": () => onUpdatePanel("year")
		}, [calendar.getFullYear()])] }), (0, vue.createVNode)("div", { "class": `${prefixClass}-calendar-content` }, [(0, vue.createVNode)("table", { "class": `${prefixClass}-table ${prefixClass}-table-month` }, [chunk(months, 3).map((row, i) => (0, vue.createVNode)("tr", { "key": i }, [row.map((cell, j) => {
			const month = i * 3 + j;
			return (0, vue.createVNode)("td", {
				"key": j,
				"class": ["cell", getCellClasses(getDate(month))],
				"data-month": month,
				"onClick": handleClick
			}, [(0, vue.createVNode)("div", null, [cell])]);
		})]))])])]);
	}
	var getDefaultYears = (calendar) => {
		const firstYear = Math.floor(calendar.getFullYear() / 10) * 10;
		const years = [];
		for (let i = 0; i < 10; i++) years.push(firstYear + i);
		return chunk(years, 2);
	};
	function TableYear({ calendar, getCellClasses = () => [], getYearPanel = getDefaultYears, onSelect, onUpdateCalendar }) {
		const prefixClass = usePrefixClass();
		const getDate = (year) => {
			return createDate(year, 0);
		};
		const handleClick = (evt) => {
			const year = evt.currentTarget.getAttribute("data-year");
			onSelect(getDate(parseInt(year, 10)));
		};
		const years = getYearPanel(new Date(calendar));
		const firstYear = years[0][0];
		const lastYear = last(last(years));
		return (0, vue.createVNode)("div", { "class": `${prefixClass}-calendar ${prefixClass}-calendar-panel-year` }, [(0, vue.createVNode)(TableHeader, {
			"type": "year",
			"calendar": calendar,
			"onUpdateCalendar": onUpdateCalendar
		}, { default: () => [
			(0, vue.createVNode)("span", null, [firstYear]),
			(0, vue.createVNode)("span", { "class": `${prefixClass}-calendar-decade-separator` }, null),
			(0, vue.createVNode)("span", null, [lastYear])
		] }), (0, vue.createVNode)("div", { "class": `${prefixClass}-calendar-content` }, [(0, vue.createVNode)("table", { "class": `${prefixClass}-table ${prefixClass}-table-year` }, [years.map((row, i) => (0, vue.createVNode)("tr", { "key": i }, [row.map((cell, j) => (0, vue.createVNode)("td", {
			"key": j,
			"class": ["cell", getCellClasses(getDate(cell))],
			"data-year": cell,
			"onClick": handleClick
		}, [(0, vue.createVNode)("div", null, [cell])]))]))])])]);
	}
	function Calendar(originalProps) {
		const props = withDefault(originalProps, {
			defaultValue: startOfDay(/* @__PURE__ */ new Date()),
			type: "date",
			disabledDate: () => false,
			getClasses: () => [],
			titleFormat: "YYYY-MM-DD"
		});
		const innerValue = (0, vue.computed)(() => {
			return (Array.isArray(props.value) ? props.value : [props.value]).filter(isValidDate).map((v) => {
				if (props.type === "year") return startOfYear(v);
				if (props.type === "month") return startOfMonth(v);
				return startOfDay(v);
			});
		});
		const innerCalendar = (0, vue.ref)(/* @__PURE__ */ new Date());
		(0, vue.watchEffect)(() => {
			let calendarDate = props.calendar;
			if (!isValidDate(calendarDate)) {
				const { length } = innerValue.value;
				calendarDate = getValidDate(length > 0 ? innerValue.value[length - 1] : props.defaultValue);
			}
			innerCalendar.value = startOfMonth(calendarDate);
		});
		const handleCalendarChange = (calendar) => {
			var _a;
			innerCalendar.value = calendar;
			(_a = props.onCalendarChange) == null || _a.call(props, calendar);
		};
		const panel = (0, vue.ref)("date");
		(0, vue.watchEffect)(() => {
			const panels = [
				"date",
				"month",
				"year"
			];
			const index2 = Math.max(panels.indexOf(props.type), panels.indexOf(props.defaultPanel));
			panel.value = index2 !== -1 ? panels[index2] : "date";
		});
		const handelPanelChange = (value) => {
			var _a;
			const oldPanel = panel.value;
			panel.value = value;
			(_a = props.onPanelChange) == null || _a.call(props, value, oldPanel);
		};
		const isDisabled = (date) => {
			return props.disabledDate(new Date(date), innerValue.value);
		};
		const emitDate = (date, type) => {
			var _a, _b, _c;
			if (!isDisabled(date)) {
				(_a = props.onPick) == null || _a.call(props, date);
				if (props.multiple === true) {
					const nextDates = innerValue.value.filter((v) => v.getTime() !== date.getTime());
					if (nextDates.length === innerValue.value.length) nextDates.push(date);
					(_b = props["onUpdate:value"]) == null || _b.call(props, nextDates, type);
				} else (_c = props["onUpdate:value"]) == null || _c.call(props, date, type);
			}
		};
		const handleSelectDate = (date) => {
			emitDate(date, props.type === "week" ? "week" : "date");
		};
		const handleSelectYear = (date) => {
			if (props.type === "year") emitDate(date, "year");
			else {
				handleCalendarChange(date);
				handelPanelChange("month");
				if (props.partialUpdate && innerValue.value.length === 1) {
					const value = setYear(innerValue.value[0], date.getFullYear());
					emitDate(value, "year");
				}
			}
		};
		const handleSelectMonth = (date) => {
			if (props.type === "month") emitDate(date, "month");
			else {
				handleCalendarChange(date);
				handelPanelChange("date");
				if (props.partialUpdate && innerValue.value.length === 1) {
					const value = setMonth(setYear(innerValue.value[0], date.getFullYear()), date.getMonth());
					emitDate(value, "month");
				}
			}
		};
		const getCellClasses = (cellDate, classes = []) => {
			if (isDisabled(cellDate)) classes.push("disabled");
			else if (innerValue.value.some((v) => v.getTime() === cellDate.getTime())) classes.push("active");
			return classes.concat(props.getClasses(cellDate, innerValue.value, classes.join(" ")));
		};
		const getDateClasses = (cellDate) => {
			const notCurrentMonth = cellDate.getMonth() !== innerCalendar.value.getMonth();
			const classes = [];
			if (cellDate.getTime() === (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0)) classes.push("today");
			if (notCurrentMonth) classes.push("not-current-month");
			return getCellClasses(cellDate, classes);
		};
		const getMonthClasses = (cellDate) => {
			if (props.type !== "month") return innerCalendar.value.getMonth() === cellDate.getMonth() ? "active" : "";
			return getCellClasses(cellDate);
		};
		const getYearClasses = (cellDate) => {
			if (props.type !== "year") return innerCalendar.value.getFullYear() === cellDate.getFullYear() ? "active" : "";
			return getCellClasses(cellDate);
		};
		const getWeekActive = (row) => {
			if (props.type !== "week") return false;
			const start = row[0].getTime();
			const end = row[6].getTime();
			return innerValue.value.some((v) => {
				const time = v.getTime();
				return time >= start && time <= end;
			});
		};
		return () => {
			if (panel.value === "year") return (0, vue.createVNode)(TableYear, {
				"calendar": innerCalendar.value,
				"getCellClasses": getYearClasses,
				"getYearPanel": props.getYearPanel,
				"onSelect": handleSelectYear,
				"onUpdateCalendar": handleCalendarChange
			}, null);
			if (panel.value === "month") return (0, vue.createVNode)(TableMonth, {
				"calendar": innerCalendar.value,
				"getCellClasses": getMonthClasses,
				"onSelect": handleSelectMonth,
				"onUpdatePanel": handelPanelChange,
				"onUpdateCalendar": handleCalendarChange
			}, null);
			return (0, vue.createVNode)(TableDate, {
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
	var calendarProps = keys()([
		"type",
		"value",
		"defaultValue",
		"defaultPanel",
		"disabledDate",
		"getClasses",
		"calendar",
		"multiple",
		"partialUpdate",
		"showWeekNumber",
		"titleFormat",
		"getYearPanel",
		"onDateMouseEnter",
		"onDateMouseLeave",
		"onCalendarChange",
		"onPanelChange",
		"onUpdate:value",
		"onPick"
	]);
	var Calendar$1 = defineVueComponent(Calendar, calendarProps);
	var inRange = (date, range) => {
		const value = date.getTime();
		let [min, max] = range.map((v) => v.getTime());
		if (min > max) [min, max] = [max, min];
		return value > min && value < max;
	};
	function CalendarRange(originalProps) {
		const props = withDefault(originalProps, {
			defaultValue: /* @__PURE__ */ new Date(),
			type: "date"
		});
		const prefixClass = usePrefixClass();
		const defaultValues = (0, vue.computed)(() => {
			let values = Array.isArray(props.defaultValue) ? props.defaultValue : [props.defaultValue, props.defaultValue];
			values = values.map((v) => startOfDay(v));
			if (isValidRangeDate(values)) return values;
			return [/* @__PURE__ */ new Date(), /* @__PURE__ */ new Date()].map((v) => startOfDay(v));
		});
		const innerValue = (0, vue.ref)([/* @__PURE__ */ new Date(NaN), /* @__PURE__ */ new Date(NaN)]);
		(0, vue.watchEffect)(() => {
			if (isValidRangeDate(props.value)) innerValue.value = props.value;
		});
		const handlePick = (date, type) => {
			var _a;
			const [startValue, endValue] = innerValue.value;
			if (isValidDate(startValue) && !isValidDate(endValue)) {
				if (startValue.getTime() > date.getTime()) innerValue.value = [date, startValue];
				else innerValue.value = [startValue, date];
				(_a = props["onUpdate:value"]) == null || _a.call(props, innerValue.value, type);
			} else innerValue.value = [date, /* @__PURE__ */ new Date(NaN)];
		};
		const defaultCalendars = (0, vue.ref)([/* @__PURE__ */ new Date(), /* @__PURE__ */ new Date()]);
		const calendars = (0, vue.computed)(() => {
			return isValidRangeDate(props.calendar) ? props.calendar : defaultCalendars.value;
		});
		const calendarMinDiff = (0, vue.computed)(() => {
			if (props.type === "year") return 120;
			if (props.type === "month") return 12;
			return 1;
		});
		const updateCalendars = (dates, index2) => {
			var _a;
			const diff = diffCalendarMonths(dates[0], dates[1]);
			const gap = calendarMinDiff.value - diff;
			if (gap > 0) {
				const anotherIndex = index2 === 1 ? 0 : 1;
				dates[anotherIndex] = setMonth(dates[anotherIndex], (v) => v + (anotherIndex === 0 ? -gap : gap));
			}
			defaultCalendars.value = dates;
			(_a = props.onCalendarChange) == null || _a.call(props, dates, index2);
		};
		const updateCalendarStart = (date) => {
			updateCalendars([date, calendars.value[1]], 0);
		};
		const updateCalendarEnd = (date) => {
			updateCalendars([calendars.value[0], date], 1);
		};
		(0, vue.watchEffect)(() => {
			const dates = isValidRangeDate(props.value) ? props.value : defaultValues.value;
			updateCalendars(dates.slice(0, 2));
		});
		const hoveredValue = (0, vue.ref)(null);
		const handleMouseEnter = (v) => hoveredValue.value = v;
		const handleMouseLeave = () => hoveredValue.value = null;
		const getRangeClasses = (cellDate, currentDates, classnames) => {
			const outerClasses = props.getClasses ? props.getClasses(cellDate, currentDates, classnames) : [];
			const classes = Array.isArray(outerClasses) ? outerClasses : [outerClasses];
			if (/disabled|active/.test(classnames)) return classes;
			if (currentDates.length === 2 && inRange(cellDate, currentDates)) classes.push("in-range");
			if (currentDates.length === 1 && hoveredValue.value && inRange(cellDate, [currentDates[0], hoveredValue.value])) return classes.concat("hover-in-range");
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
				return (0, vue.createVNode)(Calendar$1, calendarProps2, null);
			});
			return (0, vue.createVNode)("div", { "class": `${prefixClass}-calendar-range` }, [calendarRange]);
		};
	}
	var calendarRangeProps = calendarProps;
	var CalendarRange$1 = defineVueComponent(CalendarRange, calendarRangeProps);
	var ScrollbarVertical = (0, vue.defineComponent)({ setup(props, { slots }) {
		const prefixClass = usePrefixClass();
		const wrapper = (0, vue.ref)();
		const thumbHeight = (0, vue.ref)("");
		const thumbTop = (0, vue.ref)("");
		const getThumbHeight = () => {
			if (!wrapper.value) return;
			const el = wrapper.value;
			const heightPercentage = el.clientHeight * 100 / el.scrollHeight;
			thumbHeight.value = heightPercentage < 100 ? `${heightPercentage}%` : "";
		};
		(0, vue.onMounted)(getThumbHeight);
		const scrollbarWidth = getScrollbarWidth();
		const handleScroll = (evt) => {
			const { scrollHeight, scrollTop } = evt.currentTarget;
			thumbTop.value = `${scrollTop * 100 / scrollHeight}%`;
		};
		let draggable = false;
		let prevY = 0;
		const handleDragstart = (evt) => {
			evt.stopImmediatePropagation();
			const { offsetTop } = evt.currentTarget;
			draggable = true;
			prevY = evt.clientY - offsetTop;
		};
		const handleDraging = (evt) => {
			if (!draggable || !wrapper.value) return;
			const { clientY } = evt;
			const { scrollHeight, clientHeight } = wrapper.value;
			const top = (clientY - prevY) * scrollHeight / clientHeight;
			wrapper.value.scrollTop = top;
		};
		const handleDragend = () => {
			draggable = false;
		};
		(0, vue.onMounted)(() => {
			document.addEventListener("mousemove", handleDraging);
			document.addEventListener("mouseup", handleDragend);
		});
		(0, vue.onUnmounted)(() => {
			document.addEventListener("mousemove", handleDraging);
			document.addEventListener("mouseup", handleDragend);
		});
		return () => {
			var _a;
			return (0, vue.createVNode)("div", {
				"class": `${prefixClass}-scrollbar`,
				"style": {
					position: "relative",
					overflow: "hidden"
				}
			}, [(0, vue.createVNode)("div", {
				"ref": wrapper,
				"class": `${prefixClass}-scrollbar-wrap`,
				"style": { marginRight: `-${scrollbarWidth}px` },
				"onScroll": handleScroll
			}, [(_a = slots.default) == null ? void 0 : _a.call(slots)]), (0, vue.createVNode)("div", { "class": `${prefixClass}-scrollbar-track` }, [(0, vue.createVNode)("div", {
				"class": `${prefixClass}-scrollbar-thumb`,
				"style": {
					height: thumbHeight.value,
					top: thumbTop.value
				},
				"onMousedown": handleDragstart
			}, null)])]);
		};
	} });
	function Columns({ options, getClasses, onSelect }) {
		const prefixClass = usePrefixClass();
		const handleSelect = (evt) => {
			const target = evt.target;
			const currentTarget = evt.currentTarget;
			if (target.tagName.toUpperCase() !== "LI") return;
			const type = currentTarget.getAttribute("data-type");
			const col = parseInt(currentTarget.getAttribute("data-index"), 10);
			const index2 = parseInt(target.getAttribute("data-index"), 10);
			const value = options[col].list[index2].value;
			onSelect(value, type);
		};
		return (0, vue.createVNode)("div", { "class": `${prefixClass}-time-columns` }, [options.map((col, i) => (0, vue.createVNode)(ScrollbarVertical, {
			"key": col.type,
			"class": `${prefixClass}-time-column`
		}, { default: () => [(0, vue.createVNode)("ul", {
			"class": `${prefixClass}-time-list`,
			"data-index": i,
			"data-type": col.type,
			"onClick": handleSelect
		}, [col.list.map((item, j) => (0, vue.createVNode)("li", {
			"key": item.text,
			"data-index": j,
			"class": [`${prefixClass}-time-item`, getClasses(item.value, col.type)]
		}, [item.text]))])] }))]);
	}
	function _isSlot(s) {
		return typeof s === "function" || Object.prototype.toString.call(s) === "[object Object]" && !(0, vue.isVNode)(s);
	}
	function FixedList(props) {
		let _slot;
		const prefixClass = usePrefixClass();
		return (0, vue.createVNode)(ScrollbarVertical, null, _isSlot(_slot = props.options.map((item) => (0, vue.createVNode)("div", {
			"key": item.text,
			"class": [`${prefixClass}-time-option`, props.getClasses(item.value, "time")],
			"onClick": () => props.onSelect(item.value, "time")
		}, [item.text]))) ? _slot : { default: () => [_slot] });
	}
	function generateList({ length, step = 1, options }) {
		if (Array.isArray(options)) return options.filter((v) => v >= 0 && v < length);
		if (step <= 0) step = 1;
		const arr = [];
		for (let i = 0; i < length; i += step) arr.push(i);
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
		if (showHour) columns.push({
			type: "hour",
			list: generateList({
				length: use12h ? 12 : 24,
				step: options.hourStep,
				options: options.hourOptions
			}).map((num) => {
				const text = num === 0 && use12h ? "12" : padNumber(num);
				const value = new Date(date);
				value.setHours(isPM ? num + 12 : num);
				return {
					value,
					text
				};
			})
		});
		if (showMinute) columns.push({
			type: "minute",
			list: generateList({
				length: 60,
				step: options.minuteStep,
				options: options.minuteOptions
			}).map((num) => {
				const value = new Date(date);
				value.setMinutes(num);
				return {
					value,
					text: padNumber(num)
				};
			})
		});
		if (showSecond) columns.push({
			type: "second",
			list: generateList({
				length: 60,
				step: options.secondStep,
				options: options.secondOptions
			}).map((num) => {
				const value = new Date(date);
				value.setSeconds(num);
				return {
					value,
					text: padNumber(num)
				};
			})
		});
		if (use12h) columns.push({
			type: "ampm",
			list: ["AM", "PM"].map((text, i) => {
				const value = new Date(date);
				value.setHours(value.getHours() % 12 + i * 12);
				return {
					text,
					value
				};
			})
		});
		return columns;
	}
	function parseOption(time = "") {
		const values = time.split(":");
		if (values.length >= 2) return {
			hours: parseInt(values[0], 10),
			minutes: parseInt(values[1], 10)
		};
		return null;
	}
	function getFixedOptions({ date, option, format: format2, formatDate }) {
		const result = [];
		if (typeof option === "function") return option() || [];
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
	var scrollTo = (element, to, duration = 0) => {
		if (duration <= 0) {
			requestAnimationFrame(() => {
				element.scrollTop = to;
			});
			return;
		}
		const tick = (to - element.scrollTop) / duration * 10;
		requestAnimationFrame(() => {
			const scrollTop = element.scrollTop + tick;
			if (scrollTop >= to) {
				element.scrollTop = to;
				return;
			}
			element.scrollTop = scrollTop;
			scrollTo(element, to, duration - 10);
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
			return format(date, fmt, { locale: locale2.value.formatLocale });
		};
		const innerValue = (0, vue.ref)(/* @__PURE__ */ new Date());
		(0, vue.watchEffect)(() => {
			innerValue.value = getValidDate(props.value, props.defaultValue);
		});
		const isDisabledTimes = (value) => {
			if (Array.isArray(value)) return value.every((v) => props.disabledTime(new Date(v)));
			return props.disabledTime(new Date(value));
		};
		const isDisabledHour = (date) => {
			const value = new Date(date);
			return isDisabledTimes([
				value.getTime(),
				value.setMinutes(0, 0, 0),
				value.setMinutes(59, 59, 999)
			]);
		};
		const isDisabledMinute = (date) => {
			const value = new Date(date);
			return isDisabledTimes([
				value.getTime(),
				value.setSeconds(0, 0),
				value.setSeconds(59, 999)
			]);
		};
		const isDisabledAMPM = (date) => {
			const value = new Date(date);
			const minHour = value.getHours() < 12 ? 0 : 12;
			const maxHour = minHour + 11;
			return isDisabledTimes([
				value.getTime(),
				value.setHours(minHour, 0, 0, 0),
				value.setHours(maxHour, 59, 59, 999)
			]);
		};
		const isDisabled = (date, type) => {
			if (type === "hour") return isDisabledHour(date);
			if (type === "minute") return isDisabledMinute(date);
			if (type === "ampm") return isDisabledAMPM(date);
			return isDisabledTimes(date);
		};
		const handleSelect = (value, type) => {
			var _a;
			if (!isDisabled(value, type)) {
				const date = new Date(value);
				innerValue.value = date;
				if (!isDisabledTimes(date)) (_a = props["onUpdate:value"]) == null || _a.call(props, date, type);
			}
		};
		const getClasses = (cellDate, type) => {
			if (isDisabled(cellDate, type)) return "disabled";
			if (cellDate.getTime() === innerValue.value.getTime()) return "active";
			return "";
		};
		const container = (0, vue.ref)();
		const scrollToSelected = (duration) => {
			if (!container.value) return;
			const elements = container.value.querySelectorAll(".active");
			for (let i = 0; i < elements.length; i++) {
				const element = elements[i];
				const scrollElement = getScrollParent(element, container.value);
				if (scrollElement) {
					const to = element.offsetTop;
					scrollTo(scrollElement, to, duration);
				}
			}
		};
		(0, vue.onMounted)(() => scrollToSelected(0));
		(0, vue.watch)(innerValue, () => scrollToSelected(props.scrollDuration), { flush: "post" });
		return () => {
			let content;
			if (props.timePickerOptions) content = (0, vue.createVNode)(FixedList, {
				"onSelect": handleSelect,
				"getClasses": getClasses,
				"options": getFixedOptions({
					date: innerValue.value,
					format: props.format,
					option: props.timePickerOptions,
					formatDate
				})
			}, null);
			else content = (0, vue.createVNode)(Columns, {
				"options": getColumnOptions(innerValue.value, props),
				"onSelect": handleSelect,
				"getClasses": getClasses
			}, null);
			return (0, vue.createVNode)("div", {
				"class": `${prefixClass}-time`,
				"ref": container
			}, [props.showTimeHeader && (0, vue.createVNode)("div", { "class": `${prefixClass}-time-header` }, [(0, vue.createVNode)("button", {
				"type": "button",
				"class": `${prefixClass}-btn ${prefixClass}-btn-text ${prefixClass}-time-header-title`,
				"onClick": props.onClickTitle
			}, [formatDate(innerValue.value, props.timeTitleFormat)])]), (0, vue.createVNode)("div", { "class": `${prefixClass}-time-content` }, [content])]);
		};
	}
	var timePanelProps = keys()([
		"value",
		"defaultValue",
		"format",
		"timeTitleFormat",
		"showTimeHeader",
		"disabledTime",
		"timePickerOptions",
		"hourOptions",
		"minuteOptions",
		"secondOptions",
		"hourStep",
		"minuteStep",
		"secondStep",
		"showHour",
		"showMinute",
		"showSecond",
		"use12h",
		"scrollDuration",
		"onClickTitle",
		"onUpdate:value"
	]);
	var TimePanel$1 = defineVueComponent(TimePanel, timePanelProps);
	function TimeRange(originalProps) {
		const props = withDefault(originalProps, {
			defaultValue: startOfDay(/* @__PURE__ */ new Date()),
			disabledTime: () => false
		});
		const prefixClass = usePrefixClass();
		const innerValue = (0, vue.ref)([/* @__PURE__ */ new Date(NaN), /* @__PURE__ */ new Date(NaN)]);
		(0, vue.watchEffect)(() => {
			if (isValidRangeDate(props.value)) innerValue.value = props.value;
			else innerValue.value = [/* @__PURE__ */ new Date(NaN), /* @__PURE__ */ new Date(NaN)];
		});
		const emitChange = (type, index2) => {
			var _a;
			(_a = props["onUpdate:value"]) == null || _a.call(props, innerValue.value, type === "time" ? "time-range" : type, index2);
		};
		const handleSelectStart = (date, type) => {
			innerValue.value[0] = date;
			if (!(innerValue.value[1].getTime() >= date.getTime())) innerValue.value[1] = date;
			emitChange(type, 0);
		};
		const handleSelectEnd = (date, type) => {
			innerValue.value[1] = date;
			if (!(innerValue.value[0].getTime() <= date.getTime())) innerValue.value[0] = date;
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
			return (0, vue.createVNode)("div", { "class": `${prefixClass}-time-range` }, [(0, vue.createVNode)(TimePanel$1, __spreadProps(__spreadValues({}, props), {
				["onUpdate:value"]: handleSelectStart,
				"value": innerValue.value[0],
				"defaultValue": defaultValues[0],
				"disabledTime": disabledStartTime
			}), null), (0, vue.createVNode)(TimePanel$1, __spreadProps(__spreadValues({}, props), {
				["onUpdate:value"]: handleSelectEnd,
				"value": innerValue.value[1],
				"defaultValue": defaultValues[1],
				"disabledTime": disabledEndTime
			}), null)]);
		};
	}
	var timeRangeProps = timePanelProps;
	var TimeRange$1 = defineVueComponent(TimeRange, timeRangeProps);
	function useTimePanelVisible(props) {
		const defaultTimeVisible = (0, vue.ref)(false);
		const closeTimePanel = () => {
			var _a;
			defaultTimeVisible.value = false;
			(_a = props.onShowTimePanelChange) == null || _a.call(props, false);
		};
		const openTimePanel = () => {
			var _a;
			defaultTimeVisible.value = true;
			(_a = props.onShowTimePanelChange) == null || _a.call(props, true);
		};
		return {
			timeVisible: (0, vue.computed)(() => {
				return typeof props.showTimePanel === "boolean" ? props.showTimePanel : defaultTimeVisible.value;
			}),
			openTimePanel,
			closeTimePanel
		};
	}
	function DateTime(originalProps) {
		const props = withDefault(originalProps, {
			disabledTime: () => false,
			defaultValue: startOfDay(/* @__PURE__ */ new Date())
		});
		const currentValue = (0, vue.ref)(props.value);
		(0, vue.watchEffect)(() => {
			currentValue.value = props.value;
		});
		const { openTimePanel, closeTimePanel, timeVisible } = useTimePanelVisible(props);
		const handleSelect = (date, type) => {
			var _a;
			if (type === "date") openTimePanel();
			let datetime = assignTime(date, getValidDate(props.value, props.defaultValue));
			if (props.disabledTime(new Date(datetime))) {
				datetime = assignTime(date, props.defaultValue);
				if (props.disabledTime(new Date(datetime))) {
					currentValue.value = datetime;
					return;
				}
			}
			(_a = props["onUpdate:value"]) == null || _a.call(props, datetime, type);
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
			return (0, vue.createVNode)("div", { "class": `${prefixClass}-date-time` }, [(0, vue.createVNode)(Calendar$1, calendarProp, null), timeVisible.value && (0, vue.createVNode)(TimePanel$1, timeProps, null)]);
		};
	}
	var datetimeBaseProps = keys()(["showTimePanel", "onShowTimePanelChange"]);
	var DateTime$1 = defineVueComponent(DateTime, [
		...datetimeBaseProps,
		...calendarProps,
		...timePanelProps
	]);
	function DateTimeRange(originalProps) {
		const props = withDefault(originalProps, {
			defaultValue: startOfDay(/* @__PURE__ */ new Date()),
			disabledTime: () => false
		});
		const currentValue = (0, vue.ref)(props.value);
		(0, vue.watchEffect)(() => {
			currentValue.value = props.value;
		});
		const { openTimePanel, closeTimePanel, timeVisible } = useTimePanelVisible(props);
		const handleSelect = (dates, type) => {
			var _a;
			if (type === "date") openTimePanel();
			const defaultValues = Array.isArray(props.defaultValue) ? props.defaultValue : [props.defaultValue, props.defaultValue];
			let datetimes = dates.map((date, i) => {
				return assignTime(date, isValidRangeDate(props.value) ? props.value[i] : defaultValues[i]);
			});
			if (datetimes[1].getTime() < datetimes[0].getTime()) datetimes = [datetimes[0], datetimes[0]];
			if (datetimes.some(props.disabledTime)) {
				datetimes = dates.map((date, i) => assignTime(date, defaultValues[i]));
				if (datetimes.some(props.disabledTime)) {
					currentValue.value = datetimes;
					return;
				}
			}
			(_a = props["onUpdate:value"]) == null || _a.call(props, datetimes, type);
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
			return (0, vue.createVNode)("div", { "class": `${prefixClass}-date-time-range` }, [(0, vue.createVNode)(CalendarRange$1, calendarProp, null), timeVisible.value && (0, vue.createVNode)(TimeRange$1, timeProps, null)]);
		};
	}
	var DateTimeRange$1 = defineVueComponent(DateTimeRange, [
		...datetimeBaseProps,
		...timeRangeProps,
		...calendarRangeProps
	]);
	var booleanKeys = keys()([
		"range",
		"open",
		"appendToBody",
		"clearable",
		"confirm",
		"disabled",
		"editable",
		"multiple",
		"partialUpdate",
		"showHour",
		"showMinute",
		"showSecond",
		"showTimeHeader",
		"showTimePanel",
		"showWeekNumber",
		"use12h"
	]);
	var formatMap = {
		date: "YYYY-MM-DD",
		datetime: "YYYY-MM-DD HH:mm:ss",
		year: "YYYY",
		month: "YYYY-MM",
		time: "HH:mm:ss",
		week: "w"
	};
	function DatePicker(originalProps, { slots }) {
		const type = originalProps.type || "date";
		const format2 = originalProps.format || formatMap[type] || formatMap.date;
		const props = __spreadProps(__spreadValues({}, resolveProps(originalProps, booleanKeys)), {
			type,
			format: format2
		});
		return (0, vue.createVNode)(Picker$1, pick(props, Picker$1.props), __spreadValues({
			content: (slotProps) => {
				if (props.range) {
					const Content = type === "time" ? TimeRange$1 : type === "datetime" ? DateTimeRange$1 : CalendarRange$1;
					return (0, vue.h)(Content, pick(__spreadValues(__spreadValues({}, props), slotProps), Content.props));
				} else {
					const Content = type === "time" ? TimePanel$1 : type === "datetime" ? DateTime$1 : Calendar$1;
					return (0, vue.h)(Content, pick(__spreadValues(__spreadValues({}, props), slotProps), Content.props));
				}
			},
			["icon-calendar"]: () => type === "time" ? (0, vue.createVNode)(render, null, null) : (0, vue.createVNode)(render$2, null, null)
		}, slots));
	}
	var index = Object.assign(DatePicker, {
		locale,
		install: (app) => {
			app.component("DatePicker", DatePicker);
		}
	}, {
		Calendar: Calendar$1,
		CalendarRange: CalendarRange$1,
		TimePanel: TimePanel$1,
		TimeRange: TimeRange$1,
		DateTime: DateTime$1,
		DateTimeRange: DateTimeRange$1
	});
	// src/vue/admin-games-list/store.js
	/**
	* Games list state shared by the islands (one filter bar, one Add result per waiting row, one notice).
	*/
	var payload = window._slGamesList || {};
	var state = (0, vue.reactive)({ notice: "" });
	/**
	* View counts after a save: WordPress prints the views (`li.sl-waiting`, `li.sl-finished`), we update the numbers.
	*
	* @param {object} counts { waiting, finished } from the result route.
	*/
	function updateViewCounts(counts) {
		["waiting", "finished"].forEach((key) => {
			const el = document.querySelector(".subsubsub li.sl-" + key + " .count");
			if (el && void 0 !== counts?.[key]) el.textContent = "(" + Number(counts[key]).toLocaleString() + ")";
		});
	}
	/**
	* The REST root + nonce `sl_admin` localizes as `window.anwp`.
	*
	* @param {string} route Route without the leading slash.
	* @returns {string} URL.
	*/
	function restUrl(route) {
		return (window.anwp?.rest_root || "/wp-json/") + route;
	}
	// src/vue/admin-games-list/AppFilters.vue
	var _hoisted_1$3 = ["name", "value"];
	var _hoisted_2$3 = {
		for: "sl-gl-status",
		class: "screen-reader-text"
	};
	var _hoisted_3$2 = { value: "" };
	var _hoisted_4$2 = ["value"];
	var _hoisted_5$2 = {
		for: "sl-gl-league",
		class: "screen-reader-text"
	};
	var _hoisted_6$2 = { value: "" };
	var _hoisted_7$1 = ["value"];
	var _hoisted_8$1 = {
		for: "sl-gl-season",
		class: "screen-reader-text"
	};
	var _hoisted_9$1 = { value: "" };
	var _hoisted_10$1 = ["value"];
	var _hoisted_11$1 = { class: "sl-gl-f is-tour" };
	var _hoisted_12$1 = { class: "sl-gl-opt" };
	var _hoisted_13$1 = ["src"];
	var _hoisted_14$1 = ["innerHTML"];
	var _hoisted_15$1 = { class: "sl-gl-opt" };
	var _hoisted_16$1 = ["src"];
	var _hoisted_17 = ["innerHTML"];
	var _hoisted_18 = {
		key: 2,
		class: "sl-gl-on"
	};
	var _hoisted_19 = {
		for: "sl-gl-stage",
		class: "screen-reader-text"
	};
	var _hoisted_20 = { value: "" };
	var _hoisted_21 = ["value"];
	var _hoisted_22 = {
		for: "sl-gl-day",
		class: "screen-reader-text"
	};
	var _hoisted_23 = ["placeholder"];
	var _hoisted_24 = { class: "sl-gl-f is-team" };
	var _hoisted_25 = { class: "sl-gl-opt" };
	var _hoisted_26 = ["src"];
	var _hoisted_27 = { class: "sl-gl-opt" };
	var _hoisted_28 = ["src"];
	var _hoisted_29 = ["aria-expanded"];
	var _hoisted_30 = ["aria-label", "onKeydown"];
	var _hoisted_31 = ["aria-label"];
	var _hoisted_32 = ["aria-pressed", "onClick"];
	var _hoisted_33 = { class: "sl-gl-dfields" };
	var _hoisted_34 = ["max", "onKeydown"];
	var _hoisted_35 = ["min", "onKeydown"];
	var _hoisted_36 = { class: "sl-gl-dpop-a" };
	var _sfc_main$3 = {
		__name: "AppFilters",
		props: {
			s: {
				type: Object,
				required: true
			},
			tourIcon: {
				type: String,
				default: ""
			}
		},
		setup(__props) {
			const CalendarRange = index.CalendarRange;
			const s = __props.s;
			const f = payload.filters || {};
			const statusOptions = payload.statuses || [];
			const status = (0, vue.ref)(statusOptions.some((o) => o.key === f.status) ? f.status : "");
			function idOptions(list, current, missing) {
				const out = (list || []).map((o) => ({
					id: String(o.id),
					name: o.name
				}));
				if (current && !out.some((o) => o.id === current)) out.push({
					id: current,
					name: missing(current)
				});
				return out;
			}
			const leagueOptions = idOptions(payload.leagues, f.league, s.missingLeague);
			const seasonOptions = idOptions(payload.seasons, f.season, s.missingSeason);
			const league = (0, vue.ref)(f.league || "");
			const season = (0, vue.ref)(f.season || "");
			const allTournaments = (payload.tournaments || []).map((t) => ({
				key: String(t.id),
				title: t.title,
				logo: t.logo,
				games: t.games,
				stages: t.stages,
				league: String(t.league || ""),
				season: String(t.season || "")
			}));
			const extraTournaments = [];
			if ("none" === f.tournament) extraTournaments.push({
				key: "none",
				title: s.noTournament,
				logo: "",
				games: null,
				stages: []
			});
			else if (f.tournament && !allTournaments.some((o) => o.key === f.tournament)) extraTournaments.push({
				key: f.tournament,
				title: s.missingTournament(f.tournament),
				logo: "",
				games: null,
				stages: []
			});
			function inLeagueSeason(t) {
				return (!league.value || t.league === league.value) && (!season.value || t.season === season.value);
			}
			const tournamentOptions = (0, vue.computed)(() => {
				const shown = allTournaments.filter(inLeagueSeason);
				return [
					{
						key: "",
						title: s.allTournaments,
						logo: "",
						games: shown.reduce((sum, t) => sum + (t.games || 0), 0),
						stages: []
					},
					...shown,
					...extraTournaments
				];
			});
			const tournament = (0, vue.ref)([...allTournaments, ...extraTournaments].find((o) => o.key === (f.tournament || "")) || tournamentOptions.value[0]);
			const stage = (0, vue.ref)(f.stage || "");
			const gameday = (0, vue.ref)(f.gameday || "");
			const tournamentPicked = (0, vue.computed)(() => /^\d+$/.test(tournament.value.key));
			const stages = (0, vue.computed)(() => tournamentPicked.value ? tournament.value.stages : []);
			function onTournament() {
				stage.value = "";
				gameday.value = "";
				if (tournamentPicked.value) {
					league.value = tournament.value.league && "0" !== tournament.value.league ? tournament.value.league : "";
					season.value = tournament.value.season && "0" !== tournament.value.season ? tournament.value.season : "";
				}
			}
			(0, vue.watch)([league, season], () => {
				if (tournamentPicked.value && !inLeagueSeason(tournament.value)) {
					tournament.value = tournamentOptions.value[0];
					stage.value = "";
					gameday.value = "";
				}
			});
			const teamOptions = [{
				key: "",
				name: s.allTeams,
				logo: ""
			}, ...(payload.teams || []).map((t) => ({
				key: String(t.id),
				name: t.name,
				logo: t.logo
			}))];
			if (f.team && !teamOptions.some((o) => o.key === f.team)) teamOptions.push({
				key: f.team,
				name: s.missingTeam(f.team),
				logo: ""
			});
			const team = (0, vue.ref)(teamOptions.find((o) => o.key === (f.team || "")) || teamOptions[0]);
			const dateFrom = (0, vue.ref)(f.dateFrom || "");
			const dateTo = (0, vue.ref)(f.dateTo || "");
			const dateOpen = (0, vue.ref)(false);
			const popRight = (0, vue.ref)(false);
			const dateEl = (0, vue.ref)(null);
			const popEl = (0, vue.ref)(null);
			const locale = (document.documentElement.lang || "en").replace("_", "-");
			const startOfWeek = Number(payload.startOfWeek ?? 1);
			(function setCalendarLocale() {
				const base = index.locale();
				try {
					const name = (options, date) => new Intl.DateTimeFormat(locale, options).format(date);
					const months = [];
					const monthsShort = [];
					const weekdays = [];
					const daysShort = [];
					for (let i = 0; i < 12; i++) {
						months.push(name({ month: "long" }, new Date(2024, i, 1)));
						monthsShort.push(name({ month: "short" }, new Date(2024, i, 1)));
					}
					for (let i = 0; i < 7; i++) {
						weekdays.push(name({ weekday: "long" }, new Date(2024, 0, 7 + i)));
						daysShort.push(name({ weekday: "short" }, new Date(2024, 0, 7 + i)));
					}
					index.locale("sl-games-list", {
						...base,
						formatLocale: {
							...base.formatLocale,
							months,
							monthsShort,
							weekdays,
							weekdaysShort: daysShort,
							weekdaysMin: daysShort,
							firstDayOfWeek: startOfWeek
						}
					});
				} catch (e) {
					index.locale("sl-games-list", {
						...base,
						formatLocale: {
							...base.formatLocale,
							firstDayOfWeek: startOfWeek
						}
					});
				}
			})();
			function pad(n) {
				return String(n).padStart(2, "0");
			}
			function ymd(date) {
				return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
			}
			function toDate(value) {
				const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
				return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
			}
			function day(offset = 0) {
				const d = /* @__PURE__ */ new Date();
				d.setHours(0, 0, 0, 0);
				d.setDate(d.getDate() + offset);
				return d;
			}
			const presets = [
				{
					key: "today",
					text: s.today,
					range: () => [day(), day()]
				},
				{
					key: "yesterday",
					text: s.yesterday,
					range: () => [day(-1), day(-1)]
				},
				{
					key: "last7",
					text: s.last7,
					range: () => [day(-6), day()]
				},
				{
					key: "week",
					text: s.thisWeek,
					range: () => {
						const back = ((/* @__PURE__ */ new Date()).getDay() - startOfWeek + 7) % 7;
						return [day(-back), day(6 - back)];
					}
				},
				{
					key: "month",
					text: s.thisMonth,
					range: () => {
						const t = day();
						return [new Date(t.getFullYear(), t.getMonth(), 1), new Date(t.getFullYear(), t.getMonth() + 1, 0)];
					}
				},
				{
					key: "last30",
					text: s.last30,
					range: () => [day(-29), day()]
				},
				{
					key: "next7",
					text: s.next7,
					range: () => [day(), day(6)]
				},
				{
					key: "next30",
					text: s.next30,
					range: () => [day(), day(29)]
				}
			];
			function presetOn(preset) {
				const [from, to] = preset.range();
				return dateFrom.value === ymd(from) && dateTo.value === ymd(to);
			}
			function applyPreset(preset) {
				const [from, to] = preset.range();
				dateFrom.value = ymd(from);
				dateTo.value = ymd(to);
				closeDates();
			}
			const calendarValue = (0, vue.computed)(() => {
				const from = toDate(dateFrom.value);
				const to = toDate(dateTo.value);
				return from && to ? [from, to] : [];
			});
			const calendarKey = (0, vue.computed)(() => calendarValue.value.length ? "range" : "open:" + dateFrom.value + "|" + dateTo.value);
			function onCalendar(dates) {
				if (Array.isArray(dates) && 2 === dates.length) {
					dateFrom.value = ymd(dates[0]);
					dateTo.value = ymd(dates[1]);
				}
			}
			function niceDate(value) {
				const date = toDate(value);
				if (!date) return value;
				try {
					return date.toLocaleDateString(locale, {
						day: "numeric",
						month: "short",
						year: "numeric"
					});
				} catch (e) {
					return value;
				}
			}
			const dateText = (0, vue.computed)(() => {
				if (dateFrom.value && dateTo.value) return s.dateRange(niceDate(dateFrom.value), niceDate(dateTo.value));
				if (dateFrom.value) return s.dateFrom(niceDate(dateFrom.value));
				return dateTo.value ? s.dateTo(niceDate(dateTo.value)) : s.anyDate;
			});
			function onDocDown(event) {
				if (dateEl.value && !dateEl.value.contains(event.target)) {
					dateOpen.value = false;
					document.removeEventListener("mousedown", onDocDown);
				}
			}
			async function toggleDates() {
				if (dateOpen.value) {
					closeDates();
					return;
				}
				popRight.value = false;
				dateOpen.value = true;
				document.addEventListener("mousedown", onDocDown);
				await (0, vue.nextTick)();
				const rect = popEl.value?.getBoundingClientRect();
				if (rect && rect.right > document.documentElement.clientWidth - 8) popRight.value = true;
				popEl.value?.querySelector(".sl-gl-preset")?.focus();
			}
			function closeDates() {
				dateOpen.value = false;
				document.removeEventListener("mousedown", onDocDown);
				(0, vue.nextTick)(() => dateEl.value?.querySelector(".sl-gl-date")?.focus());
			}
			(0, vue.onBeforeUnmount)(() => document.removeEventListener("mousedown", onDocDown));
			const params = (0, vue.computed)(() => {
				const untouched = tournament.value.key === (f.tournament || "");
				const out = {
					_sl_current_status: status.value,
					_sl_current_league: league.value,
					_sl_current_season: season.value,
					_sl_tournament_id: tournament.value.key,
					_sl_stage_id: tournamentPicked.value ? stage.value : untouched ? f.stage || "" : "",
					_sl_gameday: tournamentPicked.value ? gameday.value : untouched ? f.gameday || "" : "",
					_sl_current_team: team.value.key,
					_sl_date_from: dateFrom.value,
					_sl_date_to: dateTo.value
				};
				return Object.fromEntries(Object.entries(out).filter(([, value]) => "" !== value));
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(params.value, (value, name) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
							key: name,
							type: "hidden",
							name,
							value
						}, null, 8, _hoisted_1$3);
					}), 128)),
					(0, vue.createElementVNode)("label", _hoisted_2$3, (0, vue.toDisplayString)((0, vue.unref)(s).filterStatus), 1),
					(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
						id: "sl-gl-status",
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => status.value = $event)
					}, [(0, vue.createElementVNode)("option", _hoisted_3$2, (0, vue.toDisplayString)((0, vue.unref)(s).allStatuses), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(statusOptions), (st) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
							key: st.key,
							value: st.key
						}, (0, vue.toDisplayString)(st.label), 9, _hoisted_4$2);
					}), 128))], 512), [[vue.vModelSelect, status.value]]),
					(0, vue.createElementVNode)("label", _hoisted_5$2, (0, vue.toDisplayString)((0, vue.unref)(s).filterLeague), 1),
					(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
						id: "sl-gl-league",
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => league.value = $event),
						class: "sl-gl-tax"
					}, [(0, vue.createElementVNode)("option", _hoisted_6$2, (0, vue.toDisplayString)((0, vue.unref)(s).allLeagues), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(leagueOptions), (l) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
							key: l.id,
							value: l.id
						}, (0, vue.toDisplayString)(l.name), 9, _hoisted_7$1);
					}), 128))], 512), [[vue.vModelSelect, league.value]]),
					(0, vue.createElementVNode)("label", _hoisted_8$1, (0, vue.toDisplayString)((0, vue.unref)(s).filterSeason), 1),
					(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
						id: "sl-gl-season",
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => season.value = $event),
						class: "sl-gl-tax"
					}, [(0, vue.createElementVNode)("option", _hoisted_9$1, (0, vue.toDisplayString)((0, vue.unref)(s).allSeasons), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(seasonOptions), (se) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
							key: se.id,
							value: se.id
						}, (0, vue.toDisplayString)(se.name), 9, _hoisted_10$1);
					}), 128))], 512), [[vue.vModelSelect, season.value]]),
					(0, vue.createElementVNode)("div", _hoisted_11$1, [(0, vue.createVNode)((0, vue.unref)(script), {
						modelValue: tournament.value,
						"onUpdate:modelValue": [_cache[3] || (_cache[3] = ($event) => tournament.value = $event), onTournament],
						options: tournamentOptions.value,
						"track-by": "key",
						label: "title",
						placeholder: (0, vue.unref)(s).allTournaments,
						"allow-empty": false,
						"show-labels": false,
						"aria-label": (0, vue.unref)(s).filterTournament
					}, {
						singleLabel: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_12$1, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: option.logo,
							alt: ""
						}, null, 8, _hoisted_13$1)) : option.key ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 1,
							class: "sl-gl-tile is-sm",
							innerHTML: __props.tourIcon
						}, null, 8, _hoisted_14$1)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(option.title), 1)])]),
						option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_15$1, [
							option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: option.logo,
								alt: ""
							}, null, 8, _hoisted_16$1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 1,
								class: "sl-gl-tile is-sm",
								innerHTML: __props.tourIcon
							}, null, 8, _hoisted_17)),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(option.title), 1),
							null !== option.games ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_18, (0, vue.toDisplayString)((0, vue.unref)(s).games(option.games)), 1)) : (0, vue.createCommentVNode)("", true)
						])]),
						noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).noResult), 1)]),
						_: 1
					}, 8, [
						"modelValue",
						"options",
						"placeholder",
						"aria-label"
					])]),
					stages.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("label", _hoisted_19, (0, vue.toDisplayString)((0, vue.unref)(s).filterStage), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
						id: "sl-gl-stage",
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => stage.value = $event)
					}, [(0, vue.createElementVNode)("option", _hoisted_20, (0, vue.toDisplayString)((0, vue.unref)(s).allStages), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(stages.value, (st) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
							key: st.id,
							value: String(st.id)
						}, (0, vue.toDisplayString)(st.title), 9, _hoisted_21);
					}), 128))], 512), [[vue.vModelSelect, stage.value]])], 64)) : (0, vue.createCommentVNode)("", true),
					tournamentPicked.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("label", _hoisted_22, (0, vue.toDisplayString)((0, vue.unref)(s).gameDay), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-gl-day",
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => gameday.value = $event),
						type: "text",
						class: "sl-gl-day",
						inputmode: "numeric",
						placeholder: (0, vue.unref)(s).gameDay
					}, null, 8, _hoisted_23), [[
						vue.vModelText,
						gameday.value,
						void 0,
						{ trim: true }
					]])], 64)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_24, [(0, vue.createVNode)((0, vue.unref)(script), {
						modelValue: team.value,
						"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => team.value = $event),
						options: teamOptions,
						"track-by": "key",
						label: "name",
						placeholder: (0, vue.unref)(s).allTeams,
						"allow-empty": false,
						"show-labels": false,
						"aria-label": (0, vue.unref)(s).filterTeam
					}, {
						singleLabel: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_25, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: option.logo,
							alt: ""
						}, null, 8, _hoisted_26)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(option.name), 1)])]),
						option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_27, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: option.logo,
							alt: ""
						}, null, 8, _hoisted_28)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(option.name), 1)])]),
						noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).noResult), 1)]),
						_: 1
					}, 8, [
						"modelValue",
						"placeholder",
						"aria-label"
					])]),
					(0, vue.createElementVNode)("div", {
						ref_key: "dateEl",
						ref: dateEl,
						class: "sl-gl-f"
					}, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button sl-gl-date",
						"aria-haspopup": "dialog",
						"aria-expanded": dateOpen.value ? "true" : "false",
						onClick: toggleDates
					}, [_cache[10] || (_cache[10] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-calendar-alt",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(dateText.value), 1)], 8, _hoisted_29), dateOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						ref_key: "popEl",
						ref: popEl,
						class: (0, vue.normalizeClass)(["sl-gl-dpop", { "is-right": popRight.value }]),
						role: "dialog",
						"aria-label": (0, vue.unref)(s).dates,
						onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(closeDates, ["stop", "prevent"]), ["esc"])
					}, [
						(0, vue.createElementVNode)("div", {
							class: "sl-gl-presets",
							role: "group",
							"aria-label": (0, vue.unref)(s).quickRanges
						}, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(presets, (p) => {
							return (0, vue.createElementVNode)("button", {
								key: p.key,
								type: "button",
								class: "sl-gl-preset",
								"aria-pressed": presetOn(p) ? "true" : "false",
								onClick: ($event) => applyPreset(p)
							}, (0, vue.toDisplayString)(p.text), 9, _hoisted_32);
						}), 64))], 8, _hoisted_31),
						((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(CalendarRange), {
							key: calendarKey.value,
							class: "sl-gl-cal",
							value: calendarValue.value,
							"default-value": toDate(dateFrom.value) || /* @__PURE__ */ new Date(),
							"onUpdate:value": onCalendar
						}, null, 8, ["value", "default-value"])),
						(0, vue.createElementVNode)("div", _hoisted_33, [(0, vue.createElementVNode)("label", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).from), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => dateFrom.value = $event),
							type: "date",
							max: dateTo.value || void 0,
							onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(closeDates, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_34), [[vue.vModelText, dateFrom.value]])]), (0, vue.createElementVNode)("label", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).to), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => dateTo.value = $event),
							type: "date",
							min: dateFrom.value || void 0,
							onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(closeDates, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_35), [[vue.vModelText, dateTo.value]])])]),
						(0, vue.createElementVNode)("div", _hoisted_36, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link",
							onClick: _cache[9] || (_cache[9] = ($event) => {
								dateFrom.value = "";
								dateTo.value = "";
							})
						}, (0, vue.toDisplayString)((0, vue.unref)(s).clear), 1), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-small",
							onClick: closeDates
						}, (0, vue.toDisplayString)((0, vue.unref)(s).done), 1)])
					], 42, _hoisted_30)) : (0, vue.createCommentVNode)("", true)], 512)
				], 64);
			};
		}
	};
	// src/vue/admin-games-list/AppAddResult.vue
	var _hoisted_1$2 = {
		key: 1,
		class: "sl-gl-dot",
		"aria-hidden": "true"
	};
	var _hoisted_2$2 = ["aria-label", "aria-expanded"];
	var _hoisted_3$1 = ["aria-label"];
	var _hoisted_4$1 = { class: "sl-gl-pop-h" };
	var _hoisted_5$1 = ["src"];
	var _hoisted_6$1 = {
		key: 1,
		class: "sl-gl-nologo"
	};
	var _hoisted_7 = ["for"];
	var _hoisted_8 = [
		"id",
		"onUpdate:modelValue",
		"aria-label",
		"onKeydown"
	];
	var _hoisted_9 = { class: "sl-gl-pop-o" };
	var _hoisted_10 = ["for"];
	var _hoisted_11 = ["id"];
	var _hoisted_12 = ["value"];
	var _hoisted_13 = {
		key: 0,
		class: "sl-gl-pop-e",
		role: "alert"
	};
	var _hoisted_14 = { class: "sl-gl-pop-n" };
	var _hoisted_15 = { class: "sl-gl-pop-a" };
	var _hoisted_16 = ["disabled"];
	var _sfc_main$2 = {
		__name: "AppAddResult",
		props: {
			game: {
				type: Object,
				required: true
			},
			el: {
				type: Object,
				required: true
			},
			s: {
				type: Object,
				required: true
			}
		},
		setup(__props) {
			const props = __props;
			const s = props.s;
			const uid = "sl-gl-" + props.game.id + "-";
			const open = (0, vue.ref)(false);
			const up = (0, vue.ref)(false);
			const saving = (0, vue.ref)(false);
			const saved = (0, vue.ref)(false);
			const error = (0, vue.ref)("");
			const resultTouched = (0, vue.ref)(false);
			const scores = (0, vue.reactive)({
				home: "",
				away: ""
			});
			const result = (0, vue.ref)("ft_win");
			const btnEl = (0, vue.ref)(null);
			const popEl = (0, vue.ref)(null);
			let firstEl = null;
			const editUrl = (payload.urls?.edit || "") + props.game.id;
			const label = (0, vue.computed)(() => {
				if (saved.value) return {
					text: s.saved,
					cls: "is-ok",
					icon: "dashicons-yes"
				};
				if ("noscore" === props.game.label) return {
					text: s.noScore,
					cls: "is-bad",
					icon: "dashicons-warning"
				};
				return null;
			});
			const ALL = (0, vue.computed)(() => {
				const home = props.game.home.name;
				const away = props.game.away.name;
				return [
					{
						key: "ft_win",
						label: s.winRegular(home)
					},
					{
						key: "ov_win",
						label: s.winOvertime(home)
					},
					{
						key: "pen_win",
						label: s.winPenalties(home)
					},
					{
						key: "draw",
						label: s.draw
					},
					{
						key: "pen_loss",
						label: s.winPenalties(away)
					},
					{
						key: "ov_loss",
						label: s.winOvertime(away)
					},
					{
						key: "ft_loss",
						label: s.winRegular(away)
					}
				];
			});
			const isScore = (v) => /^\d{1,4}$/.test(v);
			const pointed = (0, vue.computed)(() => {
				if (!isScore(scores.home) || !isScore(scores.away)) return "ft_win";
				const h = Number(scores.home);
				const a = Number(scores.away);
				return h > a ? "ft_win" : a > h ? "ft_loss" : "draw";
			});
			const options = (0, vue.computed)(() => {
				return [ALL.value.find((o) => o.key === pointed.value)].concat(ALL.value.filter((o) => o.key !== pointed.value));
			});
			(0, vue.watch)(pointed, (key) => {
				if (!resultTouched.value) result.value = key;
			});
			function onDocDown(event) {
				if (!props.el.contains(event.target)) close(false);
			}
			async function toggle() {
				if (open.value) {
					close(true);
					return;
				}
				error.value = "";
				open.value = true;
				const rect = props.el.getBoundingClientRect();
				up.value = window.innerHeight - rect.bottom < 330 && rect.top > 330;
				document.addEventListener("mousedown", onDocDown);
				await (0, vue.nextTick)();
				firstEl?.focus();
			}
			function close(focusButton) {
				open.value = false;
				document.removeEventListener("mousedown", onDocDown);
				if (focusButton) (0, vue.nextTick)(() => btnEl.value?.focus());
			}
			(0, vue.onBeforeUnmount)(() => document.removeEventListener("mousedown", onDocDown));
			function paintRow(game) {
				const cell = props.el.closest(".sl-gl-game");
				if (!cell) return;
				const outcome = game.home_outcome || "";
				const homeWon = [
					"ft_win",
					"ov_win",
					"pen_win"
				].includes(outcome);
				const awayWon = [
					"ft_loss",
					"ov_loss",
					"pen_loss"
				].includes(outcome);
				let tag = "";
				let tagTitle = "";
				if (outcome.startsWith("ov_")) {
					tag = s.otShort;
					tagTitle = s.overtime;
				} else if (outcome.startsWith("pen_")) {
					tag = s.penShort;
					tagTitle = s.penalties;
				}
				[[
					"home",
					game.home_score,
					homeWon
				], [
					"away",
					game.away_score,
					awayWon
				]].forEach(([side, score, won]) => {
					const row = cell.querySelector(".sl-gl-t--" + side);
					if (!row) return;
					row.classList.remove("is-win", "is-lose");
					row.classList.add(won ? "is-win" : "is-lose");
					const square = row.querySelector(".sl-gl-s");
					if (square) {
						square.className = "sl-gl-s is-score";
						square.textContent = score;
					}
					const tagEl = row.querySelector(".sl-gl-tag");
					if (tagEl) {
						tagEl.textContent = won ? tag : "";
						if (won && tagTitle) tagEl.title = tagTitle;
						else tagEl.removeAttribute("title");
					}
				});
			}
			async function save() {
				if (saving.value) return;
				if (!isScore(scores.home) || !isScore(scores.away)) {
					error.value = s.scoresNeeded;
					return;
				}
				error.value = "";
				saving.value = true;
				try {
					const response = await fetch(restUrl("sports-leagues/v1/games/" + props.game.id + "/result"), {
						method: "POST",
						credentials: "same-origin",
						headers: {
							"Content-Type": "application/json",
							"X-WP-Nonce": window.anwp?.rest_nonce || ""
						},
						body: JSON.stringify({
							home_score: Number(scores.home),
							away_score: Number(scores.away),
							result: result.value
						})
					});
					const data = await response.json().catch(() => ({}));
					if (!response.ok || !data.game) {
						error.value = data.message || s.saveFailed;
						return;
					}
					paintRow(data.game);
					updateViewCounts(data.counts);
					state.notice = s.savedLine(props.game.home.name, data.game.home_score, data.game.away_score, props.game.away.name);
					saved.value = true;
					close(false);
				} catch (e) {
					error.value = s.saveFailed;
				} finally {
					saving.value = false;
				}
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, [
					label.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						key: 0,
						class: (0, vue.normalizeClass)(["sl-gl-lab", label.value.cls])
					}, [label.value.icon ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						key: 0,
						class: (0, vue.normalizeClass)(["dashicons", label.value.icon]),
						"aria-hidden": "true"
					}, null, 2)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_1$2)), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)(label.value.text), 1)], 2)) : (0, vue.createCommentVNode)("", true),
					!saved.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 1,
						ref_key: "btnEl",
						ref: btnEl,
						type: "button",
						class: "button button-small anwp-btn-icon sl-gl-add",
						"aria-haspopup": "dialog",
						"aria-label": (0, vue.unref)(s).popLabel(__props.game.home.name, __props.game.away.name),
						"aria-expanded": open.value ? "true" : "false",
						onClick: toggle
					}, [_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-plus-alt2",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).addResult), 1)], 8, _hoisted_2$2)) : (0, vue.createCommentVNode)("", true),
					open.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 2,
						ref_key: "popEl",
						ref: popEl,
						class: (0, vue.normalizeClass)(["sl-gl-pop", { "is-up": up.value }]),
						role: "dialog",
						"aria-label": (0, vue.unref)(s).popLabel(__props.game.home.name, __props.game.away.name),
						onKeydown: _cache[3] || (_cache[3] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => close(true), ["stop", "prevent"]), ["esc"]))
					}, [
						(0, vue.createElementVNode)("div", _hoisted_4$1, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(s).addResultTitle), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.game.sub), 1)]),
						((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(["home", "away"], (side) => {
							return (0, vue.createElementVNode)("div", {
								key: side,
								class: "sl-gl-pop-r"
							}, [
								__props.game[side].logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
									key: 0,
									src: __props.game[side].logo,
									alt: ""
								}, null, 8, _hoisted_5$1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_6$1)),
								(0, vue.createElementVNode)("label", { for: uid + side }, (0, vue.toDisplayString)(__props.game[side].name), 9, _hoisted_7),
								(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									id: uid + side,
									ref_for: true,
									ref: (el) => {
										if ("home" === side) (0, vue.isRef)(firstEl) ? firstEl.value = el : firstEl = el;
									},
									"onUpdate:modelValue": ($event) => scores[side] = $event,
									type: "text",
									inputmode: "numeric",
									autocomplete: "off",
									class: "sl-gl-score",
									"aria-label": (0, vue.unref)(s).finalScore(__props.game[side].name),
									onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(save, ["prevent"]), ["enter"])
								}, null, 40, _hoisted_8), [[
									vue.vModelText,
									scores[side],
									void 0,
									{ trim: true }
								]])
							]);
						}), 64)),
						(0, vue.createElementVNode)("div", _hoisted_9, [(0, vue.createElementVNode)("label", { for: uid + "res" }, (0, vue.toDisplayString)((0, vue.unref)(s).result), 9, _hoisted_10), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: uid + "res",
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => result.value = $event),
							onChange: _cache[1] || (_cache[1] = ($event) => resultTouched.value = true)
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(options.value, (o) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: o.key,
								value: o.key
							}, (0, vue.toDisplayString)(o.label), 9, _hoisted_12);
						}), 128))], 40, _hoisted_11), [[vue.vModelSelect, result.value]])]),
						error.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_13, (0, vue.toDisplayString)(error.value), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("p", _hoisted_14, [
							(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).moreInGame) + " ", 1),
							(0, vue.createElementVNode)("a", { href: editUrl }, (0, vue.toDisplayString)((0, vue.unref)(s).openGame), 1),
							_cache[5] || (_cache[5] = (0, vue.createTextVNode)(".", -1))
						]),
						(0, vue.createElementVNode)("div", _hoisted_15, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link",
							onClick: _cache[2] || (_cache[2] = ($event) => close(true))
						}, (0, vue.toDisplayString)((0, vue.unref)(s).cancel), 1), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-small button-primary",
							disabled: saving.value,
							onClick: save
						}, (0, vue.toDisplayString)(saving.value ? (0, vue.unref)(s).saving : (0, vue.unref)(s).saveResult), 9, _hoisted_16)])
					], 42, _hoisted_3$1)) : (0, vue.createCommentVNode)("", true)
				], 64);
			};
		}
	};
	// src/vue/admin-games-list/AppNotice.vue
	var _hoisted_1$1 = {
		key: 0,
		class: "notice notice-success is-dismissible",
		role: "status"
	};
	var _hoisted_2$1 = { class: "screen-reader-text" };
	var _sfc_main$1 = {
		__name: "AppNotice",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			return (_ctx, _cache) => {
				return (0, vue.unref)(state).notice ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$1, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(state).notice), 1), (0, vue.createElementVNode)("button", {
					type: "button",
					class: "notice-dismiss",
					onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(state).notice = "")
				}, [(0, vue.createElementVNode)("span", _hoisted_2$1, (0, vue.toDisplayString)(__props.s.dismiss), 1)])])) : (0, vue.createCommentVNode)("", true);
			};
		}
	};
	// src/vue/admin-games-list/AppEmpty.vue
	var _hoisted_1 = { class: "sl-gl-empty" };
	var _hoisted_2 = ["innerHTML"];
	var _hoisted_3 = { class: "sl-gl-empty-t" };
	var _hoisted_4 = { class: "sl-gl-empty-p" };
	var _hoisted_5 = ["href"];
	var _hoisted_6 = ["href"];
	var _sfc_main = {
		__name: "AppEmpty",
		props: {
			kind: {
				type: String,
				required: true
			},
			s: {
				type: Object,
				required: true
			}
		},
		setup(__props) {
			const props = __props;
			const urls = payload.urls || {};
			const noTournament = !(payload.tournaments || []).length;
			const icon = (0, vue.computed)(() => ("site" === props.kind && noTournament ? payload.icons?.tournament_lg : payload.icons?.game) || "");
			const title = (0, vue.computed)(() => "site" === props.kind ? props.s.noGamesTitle : props.s.noMatchTitle);
			const text = (0, vue.computed)(() => {
				if ("site" !== props.kind) return props.s.noMatchText;
				return noTournament ? props.s.noGamesNoTournament : props.s.noGamesText;
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1, [
					(0, vue.createElementVNode)("span", {
						class: "sl-gl-tile",
						innerHTML: icon.value
					}, null, 8, _hoisted_2),
					(0, vue.createElementVNode)("span", _hoisted_3, (0, vue.toDisplayString)(title.value), 1),
					(0, vue.createElementVNode)("p", _hoisted_4, (0, vue.toDisplayString)(text.value), 1),
					"site" === __props.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
						key: 0,
						class: "button button-primary",
						href: noTournament ? (0, vue.unref)(urls).addTournament : (0, vue.unref)(urls).addGame
					}, (0, vue.toDisplayString)(noTournament ? __props.s.addTournament : __props.s.addGame), 9, _hoisted_5)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
						key: 1,
						class: "button",
						href: (0, vue.unref)(urls).clear
					}, (0, vue.toDisplayString)(__props.s.clearFilters), 9, _hoisted_6))
				]);
			};
		}
	};
	// src/vue/admin-games-list/strings.js
	/**
	* Games list strings (boards 9 / 9b, 0.15.0 Phase 5b.3b) in SL's core text domain.
	*
	* `wp.i18n` member calls with literal strings and domain, so `make-pot` finds them in the
	* unminified `admin/js/app/games-list.js`. Strings with variables are functions.
	*
	* @returns {object} The screen's strings.
	*/
	function getStrings() {
		const i18n = window.wp.i18n;
		return {
			filterTournament: i18n.__("Filter by tournament", "sports-leagues"),
			filterTeam: i18n.__("Filter by team", "sports-leagues"),
			filterStage: i18n.__("Filter by stage", "sports-leagues"),
			filterStatus: i18n.__("Filter by status", "sports-leagues"),
			filterLeague: i18n.__("Filter by league", "sports-leagues"),
			filterSeason: i18n.__("Filter by season", "sports-leagues"),
			allStatuses: i18n.__("All statuses", "sports-leagues"),
			allLeagues: i18n.__("All leagues", "sports-leagues"),
			allSeasons: i18n.__("All seasons", "sports-leagues"),
			/** translators: %s: ID of a league that no longer exists */
			missingLeague: (id) => i18n.sprintf(i18n.__("Missing league #%s", "sports-leagues"), id),
			/** translators: %s: ID of a season that no longer exists */
			missingSeason: (id) => i18n.sprintf(i18n.__("Missing season #%s", "sports-leagues"), id),
			allTournaments: i18n.__("All tournaments", "sports-leagues"),
			allTeams: i18n.__("All teams", "sports-leagues"),
			allStages: i18n.__("All stages", "sports-leagues"),
			gameDay: i18n.__("Game day", "sports-leagues"),
			noTournament: i18n.__("Games without a tournament", "sports-leagues"),
			/** translators: %d: ID of a tournament that no longer exists */
			missingTournament: (id) => i18n.sprintf(i18n.__("Missing tournament #%d", "sports-leagues"), id),
			/** translators: %d: ID of a team that no longer exists */
			missingTeam: (id) => i18n.sprintf(i18n.__("Missing team #%d", "sports-leagues"), id),
			/** translators: %s: number of games */
			games: (n) => i18n.sprintf(i18n._n("%s game", "%s games", n, "sports-leagues"), n.toLocaleString()),
			noResult: i18n.__("Nothing found", "sports-leagues"),
			anyDate: i18n.__("Any date", "sports-leagues"),
			/** translators: 1: first date, 2: last date of a date range */
			dateRange: (from, to) => i18n.sprintf(i18n.__("%1$s - %2$s", "sports-leagues"), from, to),
			/** translators: %s: a date */
			dateFrom: (date) => i18n.sprintf(i18n.__("From %s", "sports-leagues"), date),
			/** translators: %s: a date */
			dateTo: (date) => i18n.sprintf(i18n.__("Until %s", "sports-leagues"), date),
			dates: i18n.__("Kickoff dates", "sports-leagues"),
			quickRanges: i18n.__("Quick ranges", "sports-leagues"),
			today: i18n.__("Today", "sports-leagues"),
			yesterday: i18n.__("Yesterday", "sports-leagues"),
			last7: i18n.__("Last 7 days", "sports-leagues"),
			thisWeek: i18n.__("This week", "sports-leagues"),
			thisMonth: i18n.__("This month", "sports-leagues"),
			last30: i18n.__("Last 30 days", "sports-leagues"),
			next7: i18n.__("Next 7 days", "sports-leagues"),
			next30: i18n.__("Next 30 days", "sports-leagues"),
			from: i18n.__("From", "sports-leagues"),
			to: i18n.__("To", "sports-leagues"),
			clear: i18n.__("Clear", "sports-leagues"),
			done: i18n.__("Done", "sports-leagues"),
			addResult: i18n.__("Add result", "sports-leagues"),
			addResultTitle: i18n.__("Add Result", "sports-leagues"),
			/** translators: 1: home team, 2: away team */
			popLabel: (home, away) => i18n.sprintf(i18n.__("Add result: %1$s v %2$s", "sports-leagues"), home, away),
			/** translators: %s: team name */
			finalScore: (team) => i18n.sprintf(i18n.__("%s final score", "sports-leagues"), team),
			result: i18n.__("Result", "sports-leagues"),
			/** translators: %s: team name */
			winRegular: (team) => i18n.sprintf(i18n.__("%s win in regular time", "sports-leagues"), team),
			/** translators: %s: team name */
			winOvertime: (team) => i18n.sprintf(i18n.__("%s win in overtime", "sports-leagues"), team),
			/** translators: %s: team name */
			winPenalties: (team) => i18n.sprintf(i18n.__("%s win on penalties", "sports-leagues"), team),
			draw: i18n.__("Draw", "sports-leagues"),
			moreInGame: i18n.__("Period scores, player stats and events:", "sports-leagues"),
			openGame: i18n.__("open the game", "sports-leagues"),
			cancel: i18n.__("Cancel", "sports-leagues"),
			saveResult: i18n.__("Save Result", "sports-leagues"),
			saving: i18n.__("Saving...", "sports-leagues"),
			scoresNeeded: i18n.__("Enter both scores (whole numbers).", "sports-leagues"),
			saveFailed: i18n.__("The result was not saved. Reload the page and try again.", "sports-leagues"),
			saved: i18n.__("Saved", "sports-leagues"),
			noScore: i18n.__("No score", "sports-leagues"),
			otShort: i18n._x("OT", "overtime, short tag next to a score", "sports-leagues"),
			penShort: i18n._x("PEN", "penalty shootout, short tag next to a score", "sports-leagues"),
			overtime: i18n.__("Overtime", "sports-leagues"),
			penalties: i18n.__("Penalties", "sports-leagues"),
			/** translators: 1: home team, 2: home score, 3: away score, 4: away team */
			savedLine: (home, hs, as, away) => i18n.sprintf(i18n.__("Result saved: %1$s %2$s - %3$s %4$s.", "sports-leagues"), home, hs, as, away),
			dismiss: i18n.__("Dismiss this notice.", "sports-leagues"),
			noGamesTitle: i18n.__("No games yet", "sports-leagues"),
			noGamesNoTournament: i18n.__("A game belongs to a tournament stage. Add a tournament first, then add games to it - or run the setup wizard from the Dashboard.", "sports-leagues"),
			noGamesText: i18n.__("A game belongs to a tournament stage. Add the first one, or import games from Tools.", "sports-leagues"),
			addTournament: i18n.__("Add Tournament", "sports-leagues"),
			addGame: i18n.__("Add New Game", "sports-leagues"),
			noMatchTitle: i18n.__("No games match these filters", "sports-leagues"),
			noMatchText: i18n.__("Change the status, tournament, team or dates, or clear the filters.", "sports-leagues"),
			clearFilters: i18n.__("Clear Filters", "sports-leagues")
		};
	}
	// src/vue/admin-games-list/main.js
	window.addEventListener("DOMContentLoaded", () => {
		if (!window._slGamesList) return;
		const s = getStrings();
		const filters = document.getElementById("sl-gl-filters");
		if (filters) (0, vue.createApp)({ render: () => (0, vue.h)(_sfc_main$3, {
			s,
			tourIcon: payload.icons?.tournament || ""
		}) }).mount(filters);
		document.querySelectorAll(".sl-gl-st[data-sl-gl-add]").forEach((el) => {
			let game = null;
			try {
				game = JSON.parse(el.dataset.slGlAdd);
			} catch (e) {
				return;
			}
			(0, vue.createApp)({ render: () => (0, vue.h)(_sfc_main$2, {
				game,
				el,
				s
			}) }).mount(el);
		});
		const headerEnd = document.querySelector(".wrap .wp-header-end");
		if (headerEnd) {
			const slot = document.createElement("div");
			headerEnd.after(slot);
			(0, vue.createApp)({ render: () => (0, vue.h)(_sfc_main$1, { s }) }).mount(slot);
		}
		const noItems = document.querySelector(".wp-list-table tr.no-items td");
		const kind = !payload.hasGames ? "site" : payload.filtered ? "filters" : "";
		if (noItems && kind) (0, vue.createApp)({ render: () => (0, vue.h)(_sfc_main, {
			kind,
			s
		}) }).mount(noItems);
	});
});
})();
