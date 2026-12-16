(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = "@keyframes spinning{0%{transform:rotate(0)}to{transform:rotate(2turn)}}fieldset[disabled] .multiselect{pointer-events:none}.multiselect__spinner{background:#fff;width:40px;height:38px;display:block;position:absolute;top:1px;right:1px}.multiselect__spinner:after,.multiselect__spinner:before{content:\"\";border:2px solid #0000;border-top-color:#41b883;border-radius:100%;width:16px;height:16px;margin:-8px 0 0 -8px;animation:2.4s cubic-bezier(.41,.26,.2,.62) infinite spinning;position:absolute;top:50%;left:50%;box-shadow:0 0 0 1px #0000}.multiselect__spinner:after{animation:2.4s cubic-bezier(.51,.09,.21,.8) spinning}.multiselect__loading-enter-active{opacity:1;transition:opacity .4s ease-in-out}.multiselect__loading-leave-active{transition:opacity .4s ease-in-out}.multiselect__loading-enter,.multiselect__loading-leave-active{opacity:0}.multiselect,.multiselect__input,.multiselect__single{touch-action:manipulation;font-family:inherit;font-size:16px}.multiselect{box-sizing:content-box;text-align:left;color:#35495e;width:100%;min-height:40px;display:block;position:relative}.multiselect *{box-sizing:border-box}.multiselect:focus{outline:0}.multiselect--disabled{pointer-events:none;opacity:.6;background:#ededed}.multiselect--active{z-index:50}.multiselect--active:not(.multiselect--above) .multiselect__current,.multiselect--active:not(.multiselect--above) .multiselect__input,.multiselect--active:not(.multiselect--above) .multiselect__tags{border-bottom-right-radius:0;border-bottom-left-radius:0}.multiselect--active .multiselect__select{transform:rotate(180deg)}.multiselect--above.multiselect--active .multiselect__current,.multiselect--above.multiselect--active .multiselect__input,.multiselect--above.multiselect--active .multiselect__tags{border-top-left-radius:0;border-top-right-radius:0}.multiselect__input{margin-bottom:8px;padding:0 0 0 5px}.multiselect__input,.multiselect__single{box-sizing:border-box;vertical-align:top;background:#fff;border:0;border-radius:5px;width:100%;min-height:20px;line-height:20px;transition:border .1s;display:inline-block;position:relative}.multiselect__input::placeholder{color:#35495e}.multiselect__tag~.multiselect__input,.multiselect__tag~.multiselect__single{width:auto}.multiselect__input:hover,.multiselect__single:hover{border-color:#cfcfcf}.multiselect__input:focus,.multiselect__single:focus{border-color:#a8a8a8;outline:0}.multiselect__single{margin-bottom:8px;padding:0 0 0 5px}.multiselect__tags-wrap{display:inline}.multiselect__tags{background:#fff;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 40px 0 8px;font-size:14px;display:block}.multiselect__tag{color:#fff;white-space:nowrap;text-overflow:ellipsis;background:#41b883;border-radius:5px;max-width:100%;margin-bottom:5px;margin-right:10px;padding:4px 26px 4px 10px;line-height:1;display:inline-block;position:relative;overflow:hidden}.multiselect__tag-icon{cursor:pointer;font-weight:700;font-style:initial;text-align:center;border-radius:5px;width:22px;margin-left:7px;line-height:22px;transition:all .2s;position:absolute;top:0;bottom:0;right:0}.multiselect__tag-icon:after{content:\"×\";color:#266d4d;font-size:14px}.multiselect__tag-icon:focus:after,.multiselect__tag-icon:hover:after{color:#fff}.multiselect__current,.multiselect__select{box-sizing:border-box;cursor:pointer;margin:0;line-height:16px;text-decoration:none;display:block}.multiselect__current{white-space:nowrap;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 30px 0 12px;overflow:hidden}.multiselect__select{text-align:center;width:40px;height:38px;padding:4px 8px;transition:transform .2s;position:absolute;top:1px;right:1px}.multiselect__select:before{color:#999;content:\"\";border:5px solid #0000;border-top-color:#999;border-bottom-width:0;margin-top:4px;position:relative;top:65%;right:0}.multiselect__placeholder{color:#adadad;margin-bottom:10px;padding-top:2px;display:inline-block}.multiselect--active .multiselect__placeholder{display:none}.multiselect__content-wrapper{z-index:50;-webkit-overflow-scrolling:touch;background:#fff;border:1px solid #e8e8e8;border-top:none;border-bottom-right-radius:5px;border-bottom-left-radius:5px;width:100%;max-height:240px;display:block;position:absolute;overflow:auto}.multiselect__content{vertical-align:top;min-width:100%;margin:0;padding:0;list-style:none;display:inline-block}.multiselect--above .multiselect__content-wrapper{border-top:1px solid #e8e8e8;border-bottom:none;border-radius:5px 5px 0 0;bottom:100%}.multiselect__content::-webkit-scrollbar{display:none}.multiselect__element{display:block}.multiselect__option{text-transform:none;vertical-align:middle;cursor:pointer;white-space:nowrap;min-height:40px;padding:12px;line-height:16px;text-decoration:none;display:block;position:relative}.multiselect__option:after{padding-left:20px;padding-right:12px;font-size:13px;line-height:40px;position:absolute;top:0;right:0}.multiselect__option--highlight{color:#fff;background:#41b883;outline:0}.multiselect__option--highlight:after{content:attr(data-select);color:#fff;background:#41b883}.multiselect__option--selected{color:#35495e;background:#f3f3f3;font-weight:700}.multiselect__option--selected:after{content:attr(data-selected);color:silver;background:inherit}.multiselect__option--selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect--disabled .multiselect__current,.multiselect--disabled .multiselect__select{color:#a6a6a6;background:#ededed}.multiselect__option--disabled{cursor:text;pointer-events:none;color:#a6a6a6!important;background:#ededed!important}.multiselect__option--group{color:#35495e;background:#ededed}.multiselect__option--group.multiselect__option--highlight{color:#fff;background:#35495e}.multiselect__option--group.multiselect__option--highlight:after{background:#35495e}.multiselect__option--disabled.multiselect__option--highlight{background:#dedede}.multiselect__option--group-selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--group-selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect-enter-active,.multiselect-leave-active{transition:all .15s}.multiselect-enter,.multiselect-leave-active{opacity:0}.multiselect__strong{vertical-align:top;margin-bottom:8px;line-height:20px;display:inline-block}[dir=rtl] .multiselect{text-align:right}[dir=rtl] .multiselect__select{left:1px;right:auto}[dir=rtl] .multiselect__tags{padding:8px 8px 0 40px}[dir=rtl] .multiselect__content{text-align:right}[dir=rtl] .multiselect__option:after{left:0;right:auto}[dir=rtl] .multiselect__clear{left:12px;right:auto}[dir=rtl] .multiselect__spinner{left:1px;right:auto}\n/*$vite$:1*/";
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
	var _hoisted_1$2 = [
		"tabindex",
		"aria-expanded",
		"aria-owns",
		"aria-activedescendant"
	];
	var _hoisted_2$2 = {
		ref: "tags",
		class: "multiselect__tags"
	};
	var _hoisted_3$1 = { class: "multiselect__tags-wrap" };
	var _hoisted_4$1 = ["textContent"];
	var _hoisted_5$1 = ["onKeydown", "onMousedown"];
	var _hoisted_6$1 = ["textContent"];
	var _hoisted_7 = { class: "multiselect__spinner" };
	var _hoisted_8 = [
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
	var _hoisted_9 = ["id", "aria-multiselectable"];
	var _hoisted_10 = { key: 0 };
	var _hoisted_11 = { class: "multiselect__option" };
	var _hoisted_12 = [
		"aria-selected",
		"id",
		"role"
	];
	var _hoisted_13 = [
		"onClick",
		"onMouseenter",
		"data-select",
		"data-selected",
		"data-deselect"
	];
	var _hoisted_14 = [
		"data-select",
		"data-deselect",
		"onMouseenter",
		"onMousedown"
	];
	var _hoisted_15 = { class: "multiselect__option" };
	var _hoisted_16 = { class: "multiselect__option" };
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
			(0, vue.createElementVNode)("div", _hoisted_2$2, [
				(0, vue.renderSlot)(_ctx.$slots, "selection", {
					search: _ctx.search,
					remove: _ctx.removeElement,
					values: $options.visibleValues,
					isOpen: _ctx.isOpen
				}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_3$1, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)($options.visibleValues, (option, index) => {
					return (0, vue.renderSlot)(_ctx.$slots, "tag", {
						option,
						search: _ctx.search,
						remove: _ctx.removeElement
					}, () => [((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						class: "multiselect__tag",
						key: index,
						onMousedown: _cache[1] || (_cache[1] = (0, vue.withModifiers)(() => {}, ["prevent"]))
					}, [(0, vue.createElementVNode)("span", { textContent: (0, vue.toDisplayString)(_ctx.getOptionLabel(option)) }, null, 8, _hoisted_4$1), (0, vue.createElementVNode)("i", {
						tabindex: "1",
						onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]), ["enter"]),
						onMousedown: (0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]),
						class: "multiselect__tag-icon"
					}, null, 40, _hoisted_5$1)], 32))]);
				}), 256))], 512), [[vue.vShow, $options.visibleValues.length > 0]]), _ctx.internalValue && _ctx.internalValue.length > $props.limit ? (0, vue.renderSlot)(_ctx.$slots, "limit", { key: 0 }, () => [(0, vue.createElementVNode)("strong", {
					class: "multiselect__strong",
					textContent: (0, vue.toDisplayString)($props.limitText(_ctx.internalValue.length - $props.limit))
				}, null, 8, _hoisted_6$1)]) : (0, vue.createCommentVNode)("v-if", true)]),
				(0, vue.createVNode)(vue.Transition, { name: "multiselect__loading" }, {
					default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "loading", {}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_7, null, 512), [[vue.vShow, $props.loading]])])]),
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
				}, null, 44, _hoisted_8)) : (0, vue.createCommentVNode)("v-if", true),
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
					_ctx.multiple && _ctx.max === _ctx.internalValue.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("li", _hoisted_10, [(0, vue.createElementVNode)("span", _hoisted_11, [(0, vue.renderSlot)(_ctx.$slots, "maxElements", {}, () => [(0, vue.createTextVNode)("Maximum of " + (0, vue.toDisplayString)(_ctx.max) + " options selected. First remove a selected option to select another.", 1)])])])) : (0, vue.createCommentVNode)("v-if", true),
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
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_13)) : (0, vue.createCommentVNode)("v-if", true), option && (option.$isLabel || option.$isDisabled) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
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
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_14)) : (0, vue.createCommentVNode)("v-if", true)], 8, _hoisted_12);
					}), 128)) : (0, vue.createCommentVNode)("v-if", true),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_15, [(0, vue.renderSlot)(_ctx.$slots, "noResult", { search: _ctx.search }, () => [_cache[20] || (_cache[20] = (0, vue.createTextVNode)("No elements found. Consider changing the search query."))])])], 512), [[vue.vShow, $props.showNoResults && _ctx.filteredOptions.length === 0 && _ctx.search && !$props.loading]]),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_16, [(0, vue.renderSlot)(_ctx.$slots, "noOptions", {}, () => [_cache[21] || (_cache[21] = (0, vue.createTextVNode)("List is empty."))])])], 512), [[vue.vShow, $props.showNoOptions && _ctx.filteredOptions.length === 0 && !_ctx.search && !$props.loading]]),
					(0, vue.renderSlot)(_ctx.$slots, "afterList")
				], 12, _hoisted_9)], 38)) : (0, vue.createCommentVNode)("v-if", true)]),
				_: 3
			})], 8, ["to", "disabled"]))
		], 42, _hoisted_1$2);
	}
	script.render = render;
	// src/vue/components/AppFlag.vue
	var _hoisted_1$1 = ["width", "height"];
	var _hoisted_2$1 = ["href"];
	var _sfc_main$1 = {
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
				}, [(0, vue.createElementVNode)("use", { href: href.value }, null, 8, _hoisted_2$1)], 8, _hoisted_1$1)) : (0, vue.createCommentVNode)("", true);
			};
		}
	};
	// src/vue/admin-league/store.js
	/**
	* Country picked in the combobox. main.js writes it back into the hidden PHP select, which the form submits.
	*/
	var state = (0, vue.reactive)({ code: "" });
	// src/vue/admin-league/AppCountry.vue
	var _hoisted_1 = { class: "sl-te-f sl-league-country" };
	var _hoisted_2 = { class: "sl-te-opt" };
	var _hoisted_3 = {
		key: 0,
		class: "sl-league-grp"
	};
	var _hoisted_4 = {
		key: 1,
		class: "sl-te-opt sl-league-opt"
	};
	var _hoisted_5 = {
		key: 1,
		class: "sl-league-noflag",
		"aria-hidden": "true"
	};
	var _hoisted_6 = {
		key: 2,
		class: "sl-league-cc"
	};
	var labelId = "sl-league-country-label";
	var hintId = "sl-league-country-hint";
	var _sfc_main = {
		__name: "AppCountry",
		props: {
			select: {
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
			const toOption = (el) => ({
				code: el.value,
				name: el.textContent.trim()
			});
			const groups = [{
				label: "",
				items: Array.from(props.select.children).filter((el) => "OPTION" === el.tagName).map(toOption)
			}, ...Array.from(props.select.querySelectorAll("optgroup")).map((group) => ({
				label: group.label,
				items: Array.from(group.querySelectorAll("option")).map(toOption)
			}))];
			const allOptions = groups.flatMap((group) => group.items);
			const flagSymbols = window.sl_admin_flags?.symbols || [];
			const isIso = (code) => /^[a-z]{2}$/.test(code) && flagSymbols.includes(code);
			const picked = (0, vue.computed)({
				get: () => state.code ? allOptions.find((option) => option.code === state.code) || null : null,
				set: (option) => {
					state.code = option ? option.code : "";
				}
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1, [(0, vue.createVNode)((0, vue.unref)(script), {
					modelValue: picked.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => picked.value = $event),
					options: groups,
					"group-values": "items",
					"group-label": "label",
					"track-by": "code",
					label: "name",
					placeholder: __props.s.noCountry,
					"show-labels": false,
					"aria-labelledby": labelId,
					"aria-describedby": hintId
				}, {
					singleLabel: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_2, [(0, vue.createVNode)(_sfc_main$1, {
						code: option.code,
						size: 18
					}, null, 8, ["code"]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.name), 1)])]),
					option: (0, vue.withCtx)(({ option }) => [option.$isLabel ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [option.$groupLabel ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_3, (0, vue.toDisplayString)(option.$groupLabel), 1)) : (0, vue.createCommentVNode)("", true)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4, [
						option.code ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$1, {
							key: 0,
							code: option.code,
							size: 18
						}, null, 8, ["code"])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_5)),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(option.name), 1),
						isIso(option.code) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_6, (0, vue.toDisplayString)(option.code), 1)) : (0, vue.createCommentVNode)("", true)
					]))]),
					noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noResult), 1)]),
					_: 1
				}, 8, ["modelValue", "placeholder"])]);
			};
		}
	};
	// src/vue/admin-league/strings.js
	/**
	* League term strings (boards 16 / 16b, 0.15.0 Phase 5d.1) in SL's core text domain.
	*
	* `wp.i18n` member calls with literal strings and domain, so `make-pot` finds them in the
	* unminified `admin/js/app/league.js`.
	*
	* @returns {object} The screen's strings.
	*/
	function getStrings() {
		const i18n = window.wp.i18n;
		return {
			noCountry: i18n.__("No country", "sports-leagues"),
			noResult: i18n.__("Nothing found", "sports-leagues")
		};
	}
	// src/vue/admin-league/main.js
	window.addEventListener("DOMContentLoaded", () => {
		const select = document.getElementById("sl-league-country");
		if (!select) return;
		state.code = select.value;
		(0, vue.watch)(() => state.code, (code) => {
			select.value = code;
			select.dispatchEvent(new Event("change", { bubbles: true }));
		});
		const slot = document.createElement("div");
		select.after(slot);
		select.hidden = true;
		(0, vue.createApp)({ render: () => (0, vue.h)(_sfc_main, {
			select,
			s: getStrings()
		}) }).mount(slot);
		if (window.jQuery) window.jQuery(document).on("ajaxSuccess", (event, xhr, settings) => {
			const name = document.getElementById("tag-name");
			if (name && "" === name.value && String(settings?.data || "").includes("action=add-tag")) state.code = "";
		});
	});
});
})();
