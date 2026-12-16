(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = "@keyframes spinning{0%{transform:rotate(0)}to{transform:rotate(2turn)}}fieldset[disabled] .multiselect{pointer-events:none}.multiselect__spinner{background:#fff;width:40px;height:38px;display:block;position:absolute;top:1px;right:1px}.multiselect__spinner:after,.multiselect__spinner:before{content:\"\";border:2px solid #0000;border-top-color:#41b883;border-radius:100%;width:16px;height:16px;margin:-8px 0 0 -8px;animation:2.4s cubic-bezier(.41,.26,.2,.62) infinite spinning;position:absolute;top:50%;left:50%;box-shadow:0 0 0 1px #0000}.multiselect__spinner:after{animation:2.4s cubic-bezier(.51,.09,.21,.8) spinning}.multiselect__loading-enter-active{opacity:1;transition:opacity .4s ease-in-out}.multiselect__loading-leave-active{transition:opacity .4s ease-in-out}.multiselect__loading-enter,.multiselect__loading-leave-active{opacity:0}.multiselect,.multiselect__input,.multiselect__single{touch-action:manipulation;font-family:inherit;font-size:16px}.multiselect{box-sizing:content-box;text-align:left;color:#35495e;width:100%;min-height:40px;display:block;position:relative}.multiselect *{box-sizing:border-box}.multiselect:focus{outline:0}.multiselect--disabled{pointer-events:none;opacity:.6;background:#ededed}.multiselect--active{z-index:50}.multiselect--active:not(.multiselect--above) .multiselect__current,.multiselect--active:not(.multiselect--above) .multiselect__input,.multiselect--active:not(.multiselect--above) .multiselect__tags{border-bottom-right-radius:0;border-bottom-left-radius:0}.multiselect--active .multiselect__select{transform:rotate(180deg)}.multiselect--above.multiselect--active .multiselect__current,.multiselect--above.multiselect--active .multiselect__input,.multiselect--above.multiselect--active .multiselect__tags{border-top-left-radius:0;border-top-right-radius:0}.multiselect__input{margin-bottom:8px;padding:0 0 0 5px}.multiselect__input,.multiselect__single{box-sizing:border-box;vertical-align:top;background:#fff;border:0;border-radius:5px;width:100%;min-height:20px;line-height:20px;transition:border .1s;display:inline-block;position:relative}.multiselect__input::placeholder{color:#35495e}.multiselect__tag~.multiselect__input,.multiselect__tag~.multiselect__single{width:auto}.multiselect__input:hover,.multiselect__single:hover{border-color:#cfcfcf}.multiselect__input:focus,.multiselect__single:focus{border-color:#a8a8a8;outline:0}.multiselect__single{margin-bottom:8px;padding:0 0 0 5px}.multiselect__tags-wrap{display:inline}.multiselect__tags{background:#fff;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 40px 0 8px;font-size:14px;display:block}.multiselect__tag{color:#fff;white-space:nowrap;text-overflow:ellipsis;background:#41b883;border-radius:5px;max-width:100%;margin-bottom:5px;margin-right:10px;padding:4px 26px 4px 10px;line-height:1;display:inline-block;position:relative;overflow:hidden}.multiselect__tag-icon{cursor:pointer;font-weight:700;font-style:initial;text-align:center;border-radius:5px;width:22px;margin-left:7px;line-height:22px;transition:all .2s;position:absolute;top:0;bottom:0;right:0}.multiselect__tag-icon:after{content:\"×\";color:#266d4d;font-size:14px}.multiselect__tag-icon:focus:after,.multiselect__tag-icon:hover:after{color:#fff}.multiselect__current,.multiselect__select{box-sizing:border-box;cursor:pointer;margin:0;line-height:16px;text-decoration:none;display:block}.multiselect__current{white-space:nowrap;border:1px solid #e8e8e8;border-radius:5px;min-height:40px;padding:8px 30px 0 12px;overflow:hidden}.multiselect__select{text-align:center;width:40px;height:38px;padding:4px 8px;transition:transform .2s;position:absolute;top:1px;right:1px}.multiselect__select:before{color:#999;content:\"\";border:5px solid #0000;border-top-color:#999;border-bottom-width:0;margin-top:4px;position:relative;top:65%;right:0}.multiselect__placeholder{color:#adadad;margin-bottom:10px;padding-top:2px;display:inline-block}.multiselect--active .multiselect__placeholder{display:none}.multiselect__content-wrapper{z-index:50;-webkit-overflow-scrolling:touch;background:#fff;border:1px solid #e8e8e8;border-top:none;border-bottom-right-radius:5px;border-bottom-left-radius:5px;width:100%;max-height:240px;display:block;position:absolute;overflow:auto}.multiselect__content{vertical-align:top;min-width:100%;margin:0;padding:0;list-style:none;display:inline-block}.multiselect--above .multiselect__content-wrapper{border-top:1px solid #e8e8e8;border-bottom:none;border-radius:5px 5px 0 0;bottom:100%}.multiselect__content::-webkit-scrollbar{display:none}.multiselect__element{display:block}.multiselect__option{text-transform:none;vertical-align:middle;cursor:pointer;white-space:nowrap;min-height:40px;padding:12px;line-height:16px;text-decoration:none;display:block;position:relative}.multiselect__option:after{padding-left:20px;padding-right:12px;font-size:13px;line-height:40px;position:absolute;top:0;right:0}.multiselect__option--highlight{color:#fff;background:#41b883;outline:0}.multiselect__option--highlight:after{content:attr(data-select);color:#fff;background:#41b883}.multiselect__option--selected{color:#35495e;background:#f3f3f3;font-weight:700}.multiselect__option--selected:after{content:attr(data-selected);color:silver;background:inherit}.multiselect__option--selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect--disabled .multiselect__current,.multiselect--disabled .multiselect__select{color:#a6a6a6;background:#ededed}.multiselect__option--disabled{cursor:text;pointer-events:none;color:#a6a6a6!important;background:#ededed!important}.multiselect__option--group{color:#35495e;background:#ededed}.multiselect__option--group.multiselect__option--highlight{color:#fff;background:#35495e}.multiselect__option--group.multiselect__option--highlight:after{background:#35495e}.multiselect__option--disabled.multiselect__option--highlight{background:#dedede}.multiselect__option--group-selected.multiselect__option--highlight{color:#fff;background:#ff6a6a}.multiselect__option--group-selected.multiselect__option--highlight:after{content:attr(data-deselect);color:#fff;background:#ff6a6a}.multiselect-enter-active,.multiselect-leave-active{transition:all .15s}.multiselect-enter,.multiselect-leave-active{opacity:0}.multiselect__strong{vertical-align:top;margin-bottom:8px;line-height:20px;display:inline-block}[dir=rtl] .multiselect{text-align:right}[dir=rtl] .multiselect__select{left:1px;right:auto}[dir=rtl] .multiselect__tags{padding:8px 8px 0 40px}[dir=rtl] .multiselect__content{text-align:right}[dir=rtl] .multiselect__option:after{left:0;right:auto}[dir=rtl] .multiselect__clear{left:12px;right:auto}[dir=rtl] .multiselect__spinner{left:1px;right:auto}.anwp-sheet{--anwp-sheet-row-height:32px;--anwp-sheet-head-height:32px;--anwp-sheet-accent:#3858e9;--anwp-sheet-accent-ink:#183ad6;--anwp-sheet-ink:#1e1e1e;--anwp-sheet-muted:#646970;--anwp-sheet-frame:#c3c4c7;--anwp-sheet-line:#dcdcde;--anwp-sheet-head:#f6f7f7;--anwp-sheet-locked:#f0f0f1;--anwp-sheet-range:#eef1fd;--anwp-sheet-sel:#e5eafc;--anwp-sheet-bg:#fff;--anwp-sheet-staged:#f4effc;color:var(--anwp-sheet-ink);text-align:start;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Oxygen-Sans,Ubuntu,Cantarell,Helvetica Neue,sans-serif;font-size:13px;line-height:1.4;position:relative}.anwp-sheet,.anwp-sheet *,.anwp-sheet :before,.anwp-sheet :after{box-sizing:border-box}.anwp-sheet__scroll{overscroll-behavior:contain auto;touch-action:pan-x pan-y;border:1px solid var(--anwp-sheet-frame);background:var(--anwp-sheet-bg);outline:none;position:relative;overflow:auto;box-shadow:0 1px 1px #0000000a}.anwp-sheet__head{z-index:3;position:sticky;top:0}.anwp-sheet__body{position:relative}.anwp-sheet__row{width:100%;height:var(--anwp-sheet-row-height);display:grid;position:absolute;inset-inline-start:0}.anwp-sheet__row--head{height:var(--anwp-sheet-head-height);position:relative}.anwp-sheet__h{background:var(--anwp-sheet-head);border-bottom:1px solid var(--anwp-sheet-frame);border-inline-end:1px solid var(--anwp-sheet-line);color:#2c3338;white-space:nowrap;-webkit-user-select:none;user-select:none;align-items:center;gap:4px;min-width:0;padding:0 8px;font-weight:600;display:flex;overflow:hidden}.anwp-sheet__ht{text-overflow:ellipsis;position:relative;overflow:hidden}.anwp-sheet__h.is-num{justify-content:flex-end}.anwp-sheet__h.is-num .anwp-sheet__ht{text-align:end}.anwp-sheet__h.is-ro{background:var(--anwp-sheet-locked);position:relative;box-shadow:inset 0 -2px #787c82}.anwp-sheet__h .dashicons{--anwp-sheet-mark:calc(var(--anwp-sheet-head-height) * .75);top:50%;width:var(--anwp-sheet-mark);height:var(--anwp-sheet-mark);margin-top:calc(var(--anwp-sheet-mark) / -2);font-size:var(--anwp-sheet-mark);color:var(--anwp-sheet-muted);opacity:.14;pointer-events:none;line-height:1;position:absolute;inset-inline-start:2px}.anwp-sheet__h:not(.is-num) .dashicons{inset-inline:auto 2px}.anwp-sheet__h.is-sel .dashicons{color:var(--anwp-sheet-accent-ink)}.anwp-sheet__h.is-sel{background:var(--anwp-sheet-sel);color:var(--anwp-sheet-accent-ink);box-shadow:inset 0 -2px 0 var(--anwp-sheet-accent)}.anwp-sheet__corner{z-index:1;color:var(--anwp-sheet-muted);border-inline-end-color:var(--anwp-sheet-frame);justify-content:center;font-weight:400;position:sticky;inset-inline-start:0}.anwp-sheet__h--result{z-index:1;background:var(--anwp-sheet-head);border-inline-start:1px solid var(--anwp-sheet-frame);border-inline-end:0;grid-column:-2;position:sticky;inset-inline-end:0}.anwp-sheet__rn{z-index:2;background:var(--anwp-sheet-head);border-bottom:1px solid var(--anwp-sheet-line);border-inline-end:1px solid var(--anwp-sheet-frame);color:var(--anwp-sheet-muted);font-variant-numeric:tabular-nums;-webkit-user-select:none;user-select:none;justify-content:flex-end;align-items:center;padding:0 8px;display:flex;position:sticky;inset-inline-start:0}.anwp-sheet__rn.is-sel{background:var(--anwp-sheet-sel);color:var(--anwp-sheet-accent-ink);box-shadow:inset -2px 0 0 var(--anwp-sheet-accent);font-weight:600}.anwp-sheet[dir=rtl] .anwp-sheet__rn.is-sel{box-shadow:inset 2px 0 0 var(--anwp-sheet-accent)}.anwp-sheet__rn.is-label{color:var(--anwp-sheet-ink);justify-content:flex-start;gap:8px}.anwp-sheet__badge{text-align:end;width:22px;color:var(--anwp-sheet-muted);flex:none}.anwp-sheet__rn.is-sel .anwp-sheet__badge{color:var(--anwp-sheet-accent-ink)}.anwp-sheet__rl{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.anwp-sheet__h.is-wrap{white-space:normal;align-items:flex-end;padding-bottom:6px;font-size:11px;line-height:1.25}.anwp-sheet__c{line-height:calc(var(--anwp-sheet-row-height) - 1px);background:var(--anwp-sheet-bg);border-bottom:1px solid var(--anwp-sheet-line);border-inline-end:1px solid var(--anwp-sheet-line);white-space:pre;text-overflow:ellipsis;cursor:cell;-webkit-user-select:none;user-select:none;min-width:0;padding:0 8px;display:block;position:relative;overflow:hidden}.anwp-sheet__c.is-num{text-align:end;font-variant-numeric:tabular-nums}.anwp-sheet__c.is-range{background:var(--anwp-sheet-range)}.anwp-sheet__c.is-ro{background:var(--anwp-sheet-locked);color:#50575e}.anwp-sheet__c.is-bad{background:#fcf0f1}.anwp-sheet__c.is-warn{background:#fcf9e8}.anwp-sheet__c.is-staged,.anwp-sheet .anwp-sheet__card.is-staged,.anwp-sheet .anwp-sheet__fin.is-staged{background-color:var(--anwp-sheet-staged)}.anwp-sheet__c.has-mark{padding-inline-end:34px}.anwp-sheet__mark{top:50%;letter-spacing:.04em;color:#5b3cc4;pointer-events:none;background:#e9e1fb;border-radius:2px;margin-top:-8px;padding:0 5px;font-size:10px;font-weight:700;line-height:16px;position:absolute;inset-inline-end:6px}.anwp-sheet__c.has-btn .anwp-sheet__mark{display:none}.anwp-sheet__ph{color:var(--anwp-sheet-muted);font-style:italic}.anwp-sheet__c.is-bad:before,.anwp-sheet__c.is-warn:before{content:\"\";top:0;border-top:0 solid #0000;border-bottom:9px solid #0000;border-left:0 solid #0000;border-right:9px solid #cc1818;position:absolute;inset-inline-end:0}.anwp-sheet__c.is-warn:before{border-color:#0000 #8a5a00 #0000 #0000}.anwp-sheet[dir=rtl] .anwp-sheet__c.is-bad:before,.anwp-sheet[dir=rtl] .anwp-sheet__c.is-warn:before{border-width:0 0 9px 9px;border-color:#0000 #0000 #0000 #cc1818}.anwp-sheet[dir=rtl] .anwp-sheet__c.is-warn:before{border-color:#0000 #0000 #0000 #8a5a00}.anwp-sheet.is-focused .anwp-sheet__c.is-active:after{content:\"\";border:2px solid var(--anwp-sheet-accent);pointer-events:none;position:absolute;inset:0}.anwp-sheet.is-editing .anwp-sheet__c.is-active:after{display:none}.anwp-sheet__range{z-index:1;border:1px solid var(--anwp-sheet-accent);pointer-events:none;position:absolute}.anwp-sheet__rn.is-grab{cursor:grab}.anwp-sheet__grip{color:var(--anwp-sheet-accent-ink);flex:none;display:none;width:14px!important;height:14px!important;font-size:14px!important}.anwp-sheet:not(.is-coarse) .anwp-sheet__rn.is-grab:hover{justify-content:space-between}.anwp-sheet:not(.is-coarse) .anwp-sheet__rn.is-grab.is-label:hover{justify-content:flex-start}.anwp-sheet:not(.is-coarse) .anwp-sheet__rn.is-grab:hover .anwp-sheet__grip{display:inline-block}.anwp-sheet__rn.is-sel.is-moving,.anwp-sheet__c.is-moving{background:var(--anwp-sheet-head);color:var(--anwp-sheet-muted)}.anwp-sheet.is-moving-rows .anwp-sheet__scroll{cursor:grabbing}.anwp-sheet__drop{z-index:2;background:var(--anwp-sheet-accent);pointer-events:none;height:2px;position:absolute;inset-inline:0}.anwp-sheet__drop:before{content:\"\";inset-inline-start:0;background:var(--anwp-sheet-accent);border-radius:50%;width:8px;height:8px;position:absolute;top:-3px}.anwp-sheet__drag{pointer-events:none;width:360px;padding:4px 0}.anwp-sheet__drag-row{white-space:nowrap;align-items:center;gap:8px;height:28px;padding:0 10px;display:flex;overflow:hidden}.anwp-sheet__drag-n{width:18px;color:var(--anwp-sheet-muted);font-variant-numeric:tabular-nums;text-align:end;flex:none}.anwp-sheet__drag-a{text-overflow:ellipsis;flex:none;width:76px;overflow:hidden}.anwp-sheet__drag-b{text-overflow:ellipsis;min-width:0;overflow:hidden}.anwp-sheet__r{z-index:2;background:var(--anwp-sheet-bg);border-bottom:1px solid var(--anwp-sheet-line);border-inline-start:1px solid var(--anwp-sheet-frame);white-space:nowrap;grid-column:-2;align-items:center;gap:6px;min-width:0;padding:0 8px;display:flex;position:sticky;inset-inline-end:0;overflow:hidden;box-shadow:-6px 0 6px -6px #0000002e}.anwp-sheet[dir=rtl] .anwp-sheet__r{box-shadow:6px 0 6px -6px #0000002e}.anwp-sheet__r[aria-haspopup]{cursor:pointer}.anwp-sheet__r.is-range{background:var(--anwp-sheet-range)}.anwp-sheet__h.is-pin{z-index:1;position:sticky}.anwp-sheet__c.is-pin,.anwp-sheet__t.is-pin{z-index:2;position:sticky}.anwp-sheet__h.is-pin-end,.anwp-sheet__c.is-pin-end,.anwp-sheet__t.is-pin-end{border-inline-end-color:var(--anwp-sheet-frame)}.anwp-sheet.is-scrolled-x .is-pin-end{box-shadow:6px 0 6px -6px #0000002e}.anwp-sheet[dir=rtl].is-scrolled-x .is-pin-end{box-shadow:-6px 0 6px -6px #0000002e}.anwp-sheet.is-scrolled-x .anwp-sheet__h.is-sel.is-pin-end{box-shadow:inset 0 -2px 0 var(--anwp-sheet-accent), 6px 0 6px -6px #0000002e}.anwp-sheet[dir=rtl].is-scrolled-x .anwp-sheet__h.is-sel.is-pin-end{box-shadow:inset 0 -2px 0 var(--anwp-sheet-accent), -6px 0 6px -6px #0000002e}.anwp-sheet__pins{z-index:2;pointer-events:none;height:0;position:sticky;inset-inline-start:0}.anwp-sheet__pins .anwp-sheet__handle{pointer-events:auto}.anwp-sheet__range.is-open-end{border-inline-end:0}.anwp-sheet.is-focused .anwp-sheet__r.is-active:after{content:\"\";border:2px solid var(--anwp-sheet-accent);pointer-events:none;position:absolute;inset:0}.anwp-sheet__foot{z-index:3;position:sticky;bottom:0}.anwp-sheet__scroll.has-totals{scroll-padding-bottom:calc(var(--anwp-sheet-row-height) + 2px + (var(--anwp-sheet-row-height) + 1px) * var(--anwp-sheet-foot-rows,0))}.anwp-sheet__row--total{height:calc(var(--anwp-sheet-row-height) + 2px);position:relative}.anwp-sheet__rn.is-total{color:var(--anwp-sheet-ink);background:#f0f0f1;border-top:2px solid #949494;border-bottom:0;justify-content:flex-start;font-weight:600}.anwp-sheet__rn.is-total.is-sel{background:var(--anwp-sheet-sel);color:var(--anwp-sheet-accent-ink)}.anwp-sheet__t{border-top:2px solid #949494;border-inline-end:1px solid var(--anwp-sheet-line);min-width:0;color:var(--anwp-sheet-ink);font-variant-numeric:tabular-nums;white-space:nowrap;cursor:default;-webkit-user-select:none;user-select:none;background:#f0f0f1;justify-content:flex-end;align-items:center;gap:4px;padding:0 8px;font-weight:600;display:flex;position:relative;overflow:hidden}.anwp-sheet__r--total{background:#f0f0f1;border-top:2px solid #949494;border-bottom:0}.anwp-sheet__agg{color:var(--anwp-sheet-muted);font-size:11px;font-weight:400}.anwp-sheet.is-focused .anwp-sheet__t.is-active:after{content:\"\";border:2px solid var(--anwp-sheet-accent);pointer-events:none;position:absolute;inset:0}.anwp-sheet__t.is-warn:before{content:\"\";top:0;border-top:0 solid #0000;border-bottom:9px solid #0000;border-left:0 solid #0000;border-right:9px solid #8a5a00;position:absolute;inset-inline-end:0}.anwp-sheet[dir=rtl] .anwp-sheet__t.is-warn:before{border-width:0 0 9px 9px;border-color:#0000 #0000 #0000 #8a5a00}.anwp-sheet__row--foot{height:calc(var(--anwp-sheet-row-height) + 1px)}.anwp-sheet__rn.is-foot{gap:6px}.anwp-sheet__rn.is-foot,.anwp-sheet__t.is-foot,.anwp-sheet__r--total.is-foot{border-top:1px solid var(--anwp-sheet-frame)}.anwp-sheet__more{width:16px;height:16px;color:var(--anwp-sheet-accent);flex:none;font-size:16px}.anwp-sheet__chip{border-radius:2px;flex:none;align-items:center;gap:2px;height:20px;padding-block:0;padding-inline:3px 6px;font-size:12px;font-weight:500;line-height:20px;display:inline-flex}.anwp-sheet__chip .dashicons{width:14px;height:14px;font-size:14px}.anwp-sheet__chip.is-ok{color:#00450c;background:#edfaef}.anwp-sheet__chip.is-info{color:#043959;background:#f0f6fc}.anwp-sheet__chip.is-neutral{color:#3c434a;background:#f0f0f1}.anwp-sheet__chip.is-bad{color:#8a2424;background:#fcf0f1}.anwp-sheet__chip.is-warn{color:#614200;background:#fcf9e8}.anwp-sheet__rmsg{text-overflow:ellipsis;color:#50575e;flex:auto;min-width:0;overflow:hidden}.anwp-sheet__rmsg.is-warn{color:#8a4b00}.anwp-sheet__rmsg.is-pending{color:var(--anwp-sheet-muted)}.anwp-sheet__rlinks{flex:none;gap:8px;margin-inline-start:auto;display:flex}.anwp-sheet__rlinks a{color:var(--anwp-sheet-accent);text-decoration:underline}.anwp-sheet__pop{background:var(--anwp-sheet-bg);border:1px solid var(--anwp-sheet-frame);color:var(--anwp-sheet-ink);white-space:normal;border-radius:2px;outline:none;margin:0;padding:0;font-size:13px;position:fixed;inset:auto;box-shadow:0 2px 6px #00000014,0 10px 24px #0000001f}.anwp-sheet__menu{width:260px;padding:4px 0}.anwp-sheet__mi{width:100%;height:32px;color:inherit;font:inherit;text-align:start;cursor:pointer;background:0 0;border:0;border-radius:0;align-items:center;gap:8px;padding:0 12px;display:flex}.anwp-sheet__mi:hover,.anwp-sheet__mi:focus{background:var(--anwp-sheet-range);outline:none}.anwp-sheet__mi:focus-visible{box-shadow:inset 0 0 0 2px var(--anwp-sheet-accent)}.anwp-sheet__mi[aria-disabled=true]{color:#8a8a8a;cursor:default;background:0 0}.anwp-sheet__kbd{color:var(--anwp-sheet-muted);margin-inline-start:auto;font-size:12px}.anwp-sheet__mi[aria-disabled=true] .anwp-sheet__kbd{color:inherit}.anwp-sheet__sep{background:#f0f0f1;height:1px;margin:4px 0}.anwp-sheet__msg:popover-open{pointer-events:none;border-color:#cc1818;align-items:flex-start;gap:6px;max-width:320px;padding:6px 10px;display:flex;box-shadow:0 2px 6px #00000014}.anwp-sheet__msg .dashicons{color:#cc1818;flex:none;width:16px;height:16px;margin-top:1px;font-size:16px}.anwp-sheet__msg.is-warn{border-color:#8a5a00}.anwp-sheet__msg.is-warn .dashicons{color:#8a5a00}.anwp-sheet__msg.is-info{border-color:#949494}.anwp-sheet__msg.is-info .dashicons{color:var(--anwp-sheet-muted)}.anwp-sheet__c.has-btn{padding-inline-end:30px}.anwp-sheet__cbtn{top:50%;width:22px;height:22px;color:var(--anwp-sheet-accent);cursor:pointer;border-radius:2px;justify-content:center;align-items:center;margin-top:-11px;display:inline-flex;position:absolute;inset-inline-end:4px}.anwp-sheet__cbtn:hover{background:var(--anwp-sheet-range)}.anwp-sheet__cbtn .dashicons{width:16px;height:16px;font-size:16px}.anwp-sheet__c.has-lock{padding-inline-start:24px}.anwp-sheet__lock.dashicons{top:50%;width:12px;height:12px;color:var(--anwp-sheet-muted);margin-top:-6px;font-size:12px;line-height:1;position:absolute;inset-inline-start:8px}.anwp-sheet__c.is-chk{text-align:center}.anwp-sheet__chk{vertical-align:middle;border:1px solid var(--anwp-sheet-ink);background:var(--anwp-sheet-bg);color:#fff;cursor:pointer;border-radius:2px;justify-content:center;align-items:center;width:16px;height:16px;display:inline-flex}.anwp-sheet__chk.is-on{background:var(--anwp-sheet-accent);border-color:var(--anwp-sheet-accent)}.anwp-sheet__chk .dashicons{width:16px;height:16px;font-size:16px}.anwp-sheet__chk:not(.is-on) .dashicons{visibility:hidden}.anwp-sheet__c.is-ro .anwp-sheet__chk{cursor:default}.anwp-sheet__list{--anwp-sheet-opt-height:32px}.anwp-sheet__list-note{color:#50575e;margin:0;padding:8px 12px 4px}.anwp-sheet__opts{max-height:calc(8 * var(--anwp-sheet-opt-height) + 8px);overscroll-behavior:contain;padding:4px 0;overflow-y:auto}.anwp-sheet__opts-in{position:relative}.anwp-sheet__opt{height:var(--anwp-sheet-opt-height);line-height:var(--anwp-sheet-opt-height);white-space:pre;text-overflow:ellipsis;cursor:pointer;padding:0 12px;position:absolute;inset-inline:0;overflow:hidden}.anwp-sheet__opt.is-hl{background:var(--anwp-sheet-range);box-shadow:inset 0 0 0 2px var(--anwp-sheet-accent)}.anwp-sheet__opt.is-sel{font-weight:600}.anwp-sheet__opt strong{font-weight:700}.anwp-sheet__keep{white-space:normal;align-items:center;gap:8px;height:auto;padding:8px 12px;line-height:1.4;display:flex;position:static}.anwp-sheet__keep .dashicons{color:#8a5a00;flex:none}.anwp-sheet__keep small{color:var(--anwp-sheet-muted);font-size:12px;display:block}.anwp-sheet__list-foot{color:var(--anwp-sheet-muted);border-top:1px solid #f0f0f1;padding:6px 12px;font-size:12px}.anwp-sheet__cal-pop.is-datetime:popover-open{display:flex}.anwp-sheet__cal{width:284px;padding:12px}.anwp-sheet__cal-head{justify-content:space-between;align-items:center;margin-bottom:8px;font-size:14px;font-weight:600;display:flex}.anwp-sheet__cal-nav,.anwp-sheet__cal-clear{color:var(--anwp-sheet-ink);font:inherit;cursor:pointer;background:0 0;border:0;padding:0}.anwp-sheet__cal-nav{border-radius:2px;justify-content:center;align-items:center;width:32px;height:32px;display:inline-flex}.anwp-sheet__cal-nav:hover,.anwp-sheet__day:hover,.anwp-sheet__time-it:hover{background:var(--anwp-sheet-range)}.anwp-sheet__cal-grid{grid-template-columns:repeat(7,minmax(0,1fr));gap:2px;display:grid}.anwp-sheet__cal-row{display:contents}.anwp-sheet__wd{text-align:center;color:var(--anwp-sheet-muted);padding:4px 0;font-size:11px;font-weight:600}.anwp-sheet__day{font-variant-numeric:tabular-nums;cursor:pointer;border-radius:2px;justify-content:center;align-items:center;height:32px;display:flex}.anwp-sheet__day.is-out{color:#757575}.anwp-sheet__day.is-sel,.anwp-sheet__time-it.is-sel{background:var(--anwp-sheet-accent);color:#fff;font-weight:600}.anwp-sheet__day.is-focus,.anwp-sheet__time-it.is-focus{box-shadow:inset 0 0 0 2px var(--anwp-sheet-accent)}.anwp-sheet__day.is-sel.is-focus,.anwp-sheet__time-it.is-sel.is-focus{box-shadow:inset 0 0 0 2px var(--anwp-sheet-accent), inset 0 0 0 4px #fff}.anwp-sheet__cal-foot{color:var(--anwp-sheet-muted);border-top:1px solid #f0f0f1;justify-content:space-between;align-items:center;margin-top:8px;padding-top:8px;font-size:12px;display:flex}.anwp-sheet__cal-clear{color:var(--anwp-sheet-accent);font-size:13px;text-decoration:underline}.anwp-sheet__time{gap:8px;padding:12px;display:flex}.is-datetime>.anwp-sheet__time{border-inline-start:1px solid #f0f0f1}.anwp-sheet__time-col{width:64px}.anwp-sheet__time-lab{text-align:center;color:var(--anwp-sheet-muted);padding-bottom:4px;font-size:11px;font-weight:600}.anwp-sheet__time-list{overscroll-behavior:contain;scrollbar-width:thin;border:1px solid #949494;border-radius:2px;height:194px;overflow-y:auto}.anwp-sheet__time-it{text-align:center;font-variant-numeric:tabular-nums;cursor:pointer;height:32px;line-height:32px}.anwp-sheet__rpop{width:340px;max-width:calc(100vw - 16px);padding:12px}.anwp-sheet__rpop-head{align-items:center;gap:8px;margin-bottom:8px;display:flex}.anwp-sheet__rpop-title{text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:14px;overflow:hidden}.anwp-sheet__rpop-close{width:24px;height:24px;color:var(--anwp-sheet-ink);cursor:pointer;background:0 0;border:0;border-radius:2px;flex:none;justify-content:center;align-items:center;margin-inline-start:auto;padding:0;display:inline-flex}.anwp-sheet__rpop-close:focus-visible{outline:2px solid var(--anwp-sheet-accent);outline-offset:1px}.anwp-sheet__linkbtn:focus-visible{outline:2px solid var(--anwp-sheet-accent);outline-offset:1px}.anwp-sheet__rpop-msg{color:#50575e;margin:0 0 8px}.anwp-sheet__rpop-list{flex-direction:column;gap:8px;display:flex}.anwp-sheet__rpop-item{align-items:flex-start;gap:8px;display:flex}.anwp-sheet__rpop-item .dashicons{width:16px;height:16px;color:var(--anwp-sheet-muted);flex:none;margin-top:1px;font-size:16px}.anwp-sheet__rpop-item .dashicons.is-bad{color:#cc1818}.anwp-sheet__rpop-text{overflow-wrap:anywhere;flex:auto}.anwp-sheet__linkbtn{color:var(--anwp-sheet-accent);font:inherit;white-space:nowrap;cursor:pointer;background:0 0;border:0;flex:none;padding:0;text-decoration:underline}.anwp-sheet__input{z-index:5;width:1px;height:var(--anwp-sheet-row-height);padding-block:0;padding-inline:8px calc(8px + var(--anwp-sheet-ghost,0px));resize:none;background:var(--anwp-sheet-bg);color:var(--anwp-sheet-ink);font:inherit;line-height:calc(var(--anwp-sheet-row-height) - 2px);white-space:pre;opacity:0;pointer-events:none;box-shadow:none;border:0;border-radius:0;outline:none;margin:0;position:absolute;top:0;left:0;overflow:hidden}.anwp-sheet__input.is-edit{opacity:1;pointer-events:auto;box-shadow:0 0 0 2px var(--anwp-sheet-accent), 0 3px 8px #00000029}.anwp-sheet__input.is-num{text-align:end}.anwp-sheet__input.is-edit:focus{box-shadow:0 0 0 2px var(--anwp-sheet-accent), 0 3px 8px #00000029;outline:none}.anwp-sheet__ghost{z-index:6;font:inherit;line-height:calc(var(--anwp-sheet-row-height) - 2px);white-space:pre;color:#0000;pointer-events:none;padding:0 8px;position:absolute;overflow:hidden}.anwp-sheet__ghost.is-num{text-align:end}.anwp-sheet__ghost>span{unicode-bidi:isolate}.anwp-sheet__ghost-t{color:#757575}.anwp-sheet__sr{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.anwp-sheet.is-coarse{--anwp-sheet-row-height:44px;--anwp-sheet-head-height:40px;font-size:14px}.anwp-sheet.is-tall-head{--anwp-sheet-head-height:48px}.anwp-sheet.is-coarse .anwp-sheet__scroll{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}.anwp-sheet.is-coarse .anwp-sheet__scroll,.anwp-sheet.is-coarse .anwp-sheet__cardscroll{overscroll-behavior:auto}.anwp-sheet.is-coarse .anwp-sheet__input,.anwp-sheet.is-coarse .anwp-sheet__ghost{font-size:16px}.anwp-sheet.is-coarse .anwp-sheet__list{--anwp-sheet-opt-height:44px}.anwp-sheet.is-coarse .anwp-sheet__mi{height:44px}.anwp-sheet.is-coarse .anwp-sheet__kbd{display:none}.anwp-sheet .anwp-sheet__native,.anwp-sheet .anwp-sheet__native:focus{z-index:5;box-sizing:border-box;background:var(--anwp-sheet-bg);min-height:0;color:var(--anwp-sheet-ink);font:inherit;box-shadow:0 0 0 2px var(--anwp-sheet-accent), 0 3px 8px #00000029;border:0;border-radius:0;outline:none;margin:0;padding:0 8px;font-size:16px;line-height:normal;position:absolute}.anwp-sheet .anwp-sheet__native[hidden]{display:none}.anwp-sheet.is-coarse .anwp-sheet__body{overflow:clip}.anwp-sheet__handle{z-index:2;border:2px solid var(--anwp-sheet-bg);background:var(--anwp-sheet-accent);width:16px;height:16px;box-shadow:0 0 0 1px var(--anwp-sheet-accent);touch-action:none;border-radius:50%;margin-block-start:-8px;margin-inline-start:-8px;position:absolute}.anwp-sheet__handle:before{content:\"\";position:absolute;inset:-16px}.anwp-sheet__cardbar{flex-wrap:wrap;gap:8px;margin-block-end:10px;display:flex}.anwp-sheet .anwp-sheet__btn{border:1px solid var(--anwp-sheet-accent);min-height:44px;color:var(--anwp-sheet-accent);font:inherit;white-space:nowrap;cursor:pointer;background:0 0;border-radius:2px;align-items:center;gap:4px;margin:0;padding:0 14px;font-size:14px;font-weight:500;display:inline-flex}.anwp-sheet .anwp-sheet__btn:hover{border-color:var(--anwp-sheet-accent-ink);color:var(--anwp-sheet-accent-ink);background:#3858e90a}.anwp-sheet .anwp-sheet__btn:active{background:#3858e914}.anwp-sheet .anwp-sheet__btn:focus-visible{box-shadow:0 0 0 1.5px var(--anwp-sheet-accent);outline:1px solid #0000}.anwp-sheet__hint{color:var(--anwp-sheet-muted);margin-block-end:6px;font-size:13px}.anwp-sheet__cardscroll{overscroll-behavior:contain;overflow:auto}.anwp-sheet__cardlist{position:relative}.anwp-sheet__item{height:64px;position:absolute;inset-inline:0}.anwp-sheet .anwp-sheet__card{border:1px solid var(--anwp-sheet-frame);background:var(--anwp-sheet-bg);color:#3c434a;width:100%;height:64px;font:inherit;text-align:start;cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:0;align-items:center;gap:10px;margin:0;padding:8px 12px;font-size:14px;display:flex}.anwp-sheet .anwp-sheet__card.is-bad{box-shadow:inset 0 0 0 1px #cc1818}.anwp-sheet .anwp-sheet__card:focus-visible{z-index:1;box-shadow:inset 0 0 0 2px var(--anwp-sheet-accent);outline:none;position:relative}.anwp-sheet__cnum{width:max(24px, var(--anwp-sheet-num,0px));color:var(--anwp-sheet-muted);font-variant-numeric:tabular-nums;text-align:end;flex:none}.anwp-sheet__cmain{flex:auto;min-width:0}.anwp-sheet__cmain>strong,.anwp-sheet__cmain>span{text-overflow:ellipsis;white-space:nowrap;display:block;overflow:hidden}.anwp-sheet__cmain>strong{color:var(--anwp-sheet-ink);font-size:15px}.anwp-sheet__cmain>span{color:var(--anwp-sheet-muted);font-size:13px}.anwp-sheet__cpend{color:var(--anwp-sheet-muted);flex:none;font-size:13px}.anwp-sheet__chev{color:var(--anwp-sheet-muted);flex:none}.anwp-sheet[dir=rtl] .anwp-sheet__chev,.anwp-sheet[dir=rtl] .anwp-sheet__farrow{transform:scaleX(-1)}.anwp-sheet .anwp-sheet__form{background:var(--anwp-sheet-bg);color:#3c434a;border:0;width:100%;max-width:100%;height:100%;max-height:100%;margin:0;padding:0;font-size:14px;inset:0}.anwp-sheet .anwp-sheet__form[open]{flex-direction:column;display:flex}.anwp-sheet__form::backdrop{background:#00000059}@media (min-width:640px){.anwp-sheet .anwp-sheet__form{border:1px solid var(--anwp-sheet-frame);width:600px;height:auto;max-height:calc(100% - 48px);margin:auto;box-shadow:0 3px 12px #00000026}}.anwp-sheet__fhead{border-block-end:1px solid var(--anwp-sheet-line);flex:none;align-items:center;gap:8px;height:56px;padding-inline:16px 4px;display:flex}.anwp-sheet__fhead h2{color:var(--anwp-sheet-ink);outline:none;margin:0;padding:0;font-size:18px;font-weight:600;line-height:1.3}.anwp-sheet .anwp-sheet__fx{width:44px;height:44px;color:var(--anwp-sheet-ink);cursor:pointer;background:0 0;border:0;border-radius:2px;justify-content:center;align-items:center;margin:0;margin-inline-start:auto;padding:0;display:inline-flex}.anwp-sheet .anwp-sheet__fx:focus-visible{box-shadow:inset 0 0 0 2px var(--anwp-sheet-accent);outline:none}.anwp-sheet__fbody{overscroll-behavior:contain;flex:auto;min-height:0;padding:12px 16px;overflow:auto}.anwp-sheet__fres{border:1px solid var(--anwp-sheet-frame);background:#f0f6fc;flex-wrap:wrap;align-items:center;gap:8px;margin-block-end:14px;padding:8px 10px;display:flex}.anwp-sheet__fres.is-bad{background:#fcf0f1}.anwp-sheet__fres.is-warn{background:#fcf9e8}.anwp-sheet__fres.is-ok{background:#edfaef}.anwp-sheet__fres.is-neutral{background:#f6f7f7}.anwp-sheet__fres a{color:var(--anwp-sheet-accent);text-decoration:underline}.anwp-sheet__fields{grid-template-columns:1fr 1fr;column-gap:12px;display:grid}.anwp-sheet__f{grid-column:1/-1;min-width:0;margin-block-end:14px}.anwp-sheet__f.is-half{grid-column:auto}.anwp-sheet__flabel{color:var(--anwp-sheet-ink);align-items:center;gap:4px;margin-block-end:4px;font-size:14px;font-weight:600;display:flex}.anwp-sheet__flabel .dashicons{width:16px;height:16px;color:var(--anwp-sheet-muted);font-size:16px}.anwp-sheet .anwp-sheet__fin{background-color:var(--anwp-sheet-bg);width:100%;max-width:none;height:44px;min-height:44px;color:var(--anwp-sheet-ink);box-shadow:none;border:1px solid #949494;border-radius:2px;margin:0;padding:0 12px;font-family:inherit;font-size:16px;line-height:42px;display:block}.anwp-sheet select.anwp-sheet__fin{padding-inline-end:32px}.anwp-sheet textarea.anwp-sheet__fin{resize:vertical;height:auto;min-height:88px;padding-block:10px;line-height:1.4}.anwp-sheet .anwp-sheet__fin:focus{border-color:var(--anwp-sheet-accent);box-shadow:0 0 0 1px var(--anwp-sheet-accent);outline:1px solid #0000}.anwp-sheet .anwp-sheet__fin.is-warn{background-color:#fcf9e8;border-color:#8a5a00}.anwp-sheet .anwp-sheet__fin.is-bad{background-color:#fcf0f1;border-color:#cc1818}.anwp-sheet .anwp-sheet__fin[readonly]{border-color:var(--anwp-sheet-line);background-color:var(--anwp-sheet-head);color:#50575e}.anwp-sheet__fcheck{min-height:44px;color:var(--anwp-sheet-ink);cursor:pointer;align-items:center;gap:10px;font-size:14px;font-weight:600;display:flex}.anwp-sheet .anwp-sheet__fcheck input{width:20px;height:20px;accent-color:var(--anwp-sheet-accent);margin:0}.anwp-sheet__ferr{color:#614200;gap:4px;margin-block-start:4px;font-size:13px;display:flex}.anwp-sheet__ferr.is-error{color:#8a2424}.anwp-sheet__ferr.is-info{color:var(--anwp-sheet-muted)}.anwp-sheet__ferr .dashicons{flex:none;width:16px;height:16px;font-size:16px}.anwp-sheet__ffoot{border-block-start:1px solid var(--anwp-sheet-line);background:var(--anwp-sheet-bg);flex:none;gap:8px;padding:10px 16px;display:flex}.anwp-sheet .anwp-sheet__btn.is-primary{border-color:var(--anwp-sheet-accent);background:var(--anwp-sheet-accent);color:#fff;margin-inline-start:auto}.anwp-sheet .anwp-sheet__btn.is-primary:hover{border-color:var(--anwp-sheet-accent-ink);background:var(--anwp-sheet-accent-ink);color:#fff}.anwp-sheet .anwp-sheet__btn[aria-disabled=true]{border-color:var(--anwp-sheet-line);background:var(--anwp-sheet-head);color:#a7aaad;cursor:default}.anwp-sheet__pintro,.anwp-sheet__psum{margin:0;font-size:14px}.anwp-sheet__psum{color:var(--anwp-sheet-ink);margin-block-start:10px}.anwp-sheet__pcols{flex-wrap:wrap;gap:4px;margin:6px 0 12px;display:flex}.anwp-sheet__pcols span{background:#f0f0f1;border-radius:2px;padding:2px 6px;font-size:12px}.anwp-sheet .anwp-sheet__pbox{background:var(--anwp-sheet-bg);width:100%;height:220px;color:var(--anwp-sheet-ink);white-space:pre;resize:none;box-shadow:none;border:1px solid #949494;border-radius:2px;margin:0;padding:10px 12px;font:14px/1.5 Consolas,Monaco,monospace;display:block;overflow:auto}.anwp-sheet.is-coarse .anwp-sheet__pbox{font-size:16px}.anwp-sheet .anwp-sheet__pbox:focus{border-color:var(--anwp-sheet-accent);box-shadow:0 0 0 1px var(--anwp-sheet-accent);outline:1px solid #0000}.anwp-sheet-help{color:#3c434a;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:6px 24px;font-size:13px;display:grid}.anwp-sheet-help__item{flex-wrap:wrap;align-items:center;gap:4px 6px;display:flex}.anwp-sheet-help kbd{color:#1e1e1e;text-align:center;background:#fff;border:1px solid #c3c4c7;border-bottom-width:2px;border-radius:2px;min-width:18px;padding:0 5px;font:12px/18px -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;display:inline-block}\n/*$vite$:1*/";
	document.head.appendChild(__vite_style__);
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
	var _hoisted_1$32 = ["width", "height"];
	var _hoisted_2$31 = ["d"];
	var _sfc_main$32 = {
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
				}, [(0, vue.createElementVNode)("path", { d: path.value }, null, 8, _hoisted_2$31)], 8, _hoisted_1$32);
			};
		}
	};
	// src/vue/admin-game/store.js
	/**
	* Game editor state (board 7, 0.15.0 Phase 5b.5b): the header, Details and Result.
	*
	* Starts from `window._slGameEditor` (Sports_Leagues_Game::get_editor_payload()) and posts the keys
	* get_posted_game_data() reads, under the names the old General + Outcome boxes used. Lineups,
	* events, stats and media stay in the old app (hosted in the editor's slot) until 5b.5c-e.
	*/
	var payload = window._slGameEditor || {};
	var details = payload.details || {};
	payload.config;
	/** Score keys every side carries, besides the period keys. */
	var BASE_SCORE_KEYS = [
		"final",
		"outcome",
		"pts",
		"bpts",
		"pen"
	];
	/**
	* A side's stored scores as strings, unknown keys kept (they post back untouched).
	*
	* @param {object} stored Decoded `_sl_scores_*` meta.
	* @returns {object}
	*/
	function readScores(stored) {
		const scores = {};
		Object.entries(stored || {}).forEach(([key, value]) => {
			scores[key] = null === value || void 0 === value ? "" : String(value);
		});
		BASE_SCORE_KEYS.forEach((key) => {
			if (void 0 === scores[key]) scores[key] = "";
		});
		(payload.periods || []).forEach((period) => {
			if ("period" === period.kind && void 0 === scores[period.key]) scores[period.key] = "";
		});
		return scores;
	}
	var [storedDate = "", storedTime = ""] = String(details.datetime || "").split(" ");
	var state = (0, vue.reactive)({
		status: "finished" === details.status ? "finished" : "upcoming",
		specialStatus: details.specialStatus || "",
		date: /^\d{4}-\d{2}-\d{2}$/.test(storedDate) ? storedDate : "",
		time: storedTime ? storedTime.slice(0, 5) : "",
		venueId: Number(details.venueId) || 0,
		attendance: details.attendance || "",
		gameday: details.gameday || "",
		gameNumber: details.gameNumber || "",
		gameType: "friendly" === details.gameType ? "friendly" : "official",
		aggtext: details.aggtext || "",
		commentsOpen: !!payload.post?.commentsOpen,
		postStatus: payload.post?.status || "publish",
		scores: {
			home: readScores(payload.result?.home),
			away: readScores(payload.result?.away)
		},
		overtimeCount: Number(payload.overtimeCount) || 0,
		dirty: false,
		triedSave: false
	});
	/**
	* A game being reported live: its status, scores and events are the Live Desk's (board L6-3). Shown read-only,
	* never posted - the server keeps them anyway (Sports_Leagues_Game::is_live_locked()).
	* { state: live|break, chip, reporter, deskUrl, stopUrl, nonce, scores: { home, away } } or null.
	*/
	var live = payload.live && "object" === typeof payload.live ? payload.live : null;
	/** The live score of a side and key ('final', 'p1', ...), '' when there is none. */
	function liveScore(side, key) {
		const value = live?.scores?.[side]?.[key];
		return void 0 === value || null === value ? "" : String(value);
	}
	/**
	* The score columns of the live game: every period, the overtimes and the shootout the desk has a score for.
	*
	* @returns {Array<{key: string, label: string, kind: string}>}
	*/
	function livePeriods() {
		return (payload.periods || []).filter((period) => "period" === period.kind || "" !== liveScore("home", period.key) || "" !== liveScore("away", period.key));
	}
	/** Overtimes the payload lists (the stored ones, at least 5): the most the editor can add. */
	var maxOvertimes = (payload.periods || []).filter((period) => "overtime" === period.kind).length;
	/**
	* The score columns shown: every period, the overtimes the game has, the shootout when it has a value
	* or the result is a shootout one.
	*
	* @returns {Array<{key: string, label: string, kind: string}>}
	*/
	function shownPeriods() {
		let overtimes = 0;
		return (payload.periods || []).filter((period) => {
			if ("overtime" === period.kind) {
				overtimes++;
				return overtimes <= state.overtimeCount;
			}
			if ("shootout" === period.kind) return hasShootout();
			return true;
		});
	}
	function hasShootout() {
		return "" !== state.scores.home.pen || "" !== state.scores.away.pen || /^pen_/.test(state.scores.home.outcome);
	}
	function addOvertime() {
		if (state.overtimeCount < maxOvertimes) state.overtimeCount++;
	}
	/** Remove the last overtime and its values (the old Outcome box's "remove"). */
	function removeOvertime() {
		if (!state.overtimeCount) return;
		const key = "ov" + state.overtimeCount;
		delete state.scores.home[key];
		delete state.scores.away[key];
		state.overtimeCount--;
	}
	var outcomes = payload.lookups?.outcomes || [];
	function outcomeOf(key) {
		return outcomes.find((outcome) => outcome.key === key) || null;
	}
	/**
	* Pick the result (the home outcome): the away outcome is its opposite, and both teams' standing points
	* come from Sport Setup, as the old Outcome box did. '' clears both.
	*
	* @param {string} key Home outcome key.
	*/
	function setResult(key) {
		const home = outcomeOf(key);
		const away = home ? outcomeOf(home.opp) : null;
		state.scores.home.outcome = home ? home.key : "";
		state.scores.away.outcome = away ? away.key : "";
		state.scores.home.pts = home ? String(home.points) : "";
		state.scores.away.pts = away ? String(away.points) : "";
	}
	var isNumber = (value) => "" !== String(value).trim() && !Number.isNaN(Number(value));
	/**
	* What blocks a save: a finished game needs both final scores as numbers and a result.
	*
	* @param {object} s Strings.
	* @returns {Array<{key: string, text: string}>}
	*/
	function problems(s) {
		if ("finished" !== state.status) return [];
		const list = [];
		["home", "away"].forEach((side) => {
			const value = String(state.scores[side].final).trim();
			const team = payload.teams?.[side]?.title || ("home" === side ? s.home : s.away);
			if ("" === value) list.push({
				key: side,
				text: s.finalMissing(team)
			});
			else if (!isNumber(value)) list.push({
				key: side,
				text: s.finalNotNumber(team)
			});
		});
		if (!outcomeOf(state.scores.home.outcome)) list.push({
			key: "result",
			text: s.resultMissing
		});
		return list;
	}
	/**
	* One side's scores to post: the stored keys, minus overtimes past the shown count.
	*
	* @param {string} side home|away
	* @returns {string} JSON
	*/
	function postedScores(side) {
		const scores = {};
		Object.entries(state.scores[side]).forEach(([key, value]) => {
			const overtime = /^ov(\d+)$/.exec(key);
			if (overtime && Number(overtime[1]) > state.overtimeCount) return;
			scores[key] = String(value).trim();
		});
		return JSON.stringify(scores);
	}
	function postedDatetime() {
		return state.date ? state.date + " " + (state.time || "00:00") + ":00" : "";
	}
	/**
	* @returns {object} name => value, the hidden inputs the editor posts.
	*/
	function postedFields() {
		const fields = {
			_sl_status: state.status,
			_sl_special_status: "finished" === state.status ? "" : state.specialStatus,
			_sl_datetime: postedDatetime(),
			_sl_venue_id: state.venueId ? String(state.venueId) : "",
			_sl_attendance: String(state.attendance).trim(),
			_sl_gameday: String(state.gameday).trim(),
			_sl_game_number: String(state.gameNumber).trim(),
			_sl_aggtext: state.aggtext,
			_sl_game_type: state.gameType,
			_sl_scores_home: postedScores("home"),
			_sl_scores_away: postedScores("away")
		};
		if (live) {
			delete fields._sl_status;
			delete fields._sl_scores_home;
			delete fields._sl_scores_away;
		}
		return fields;
	}
	// src/vue/admin-game/components/OutcomeBadge.vue
	var _hoisted_1$31 = ["aria-label", "aria-expanded"];
	var _hoisted_2$30 = ["aria-label", "onKeydown"];
	var _hoisted_3$28 = { class: "sl-te-pop-r" };
	var _hoisted_4$27 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_5$25 = ["for"];
	var _hoisted_6$24 = ["id"];
	var _hoisted_7$24 = {
		key: 1,
		class: "sl-te-f"
	};
	var _hoisted_8$24 = ["for"];
	var _hoisted_9$23 = ["id"];
	var _hoisted_10$22 = { class: "sl-te-hint" };
	var _hoisted_11$21 = { class: "sl-te-pop-a" };
	var _sfc_main$31 = {
		__name: "OutcomeBadge",
		props: {
			side: {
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
			const config = payload.config || {};
			const root = (0, vue.ref)(null);
			const firstInput = (0, vue.ref)(null);
			const open = (0, vue.ref)(false);
			const scores = state.scores[props.side];
			const teamTitle = payload.teams?.[props.side]?.title || "";
			const outcome = (0, vue.computed)(() => outcomeOf(scores.outcome));
			const editable = !config.pointsHidden || !config.bonusPointsHidden;
			const text = (0, vue.computed)(() => {
				const parts = [outcome.value?.title || ""];
				if (!config.pointsHidden && "" !== String(scores.pts).trim()) parts.push(props.s.pointsShort(String(scores.pts).trim()));
				if (!config.bonusPointsHidden && "" !== String(scores.bpts).trim() && "0" !== String(scores.bpts).trim()) parts.push("+" + String(scores.bpts).trim());
				return parts.join(" · ");
			});
			const badgeCls = (0, vue.computed)(() => ["sl-ge-badge", {
				"is-win": /_win$/.test(scores.outcome),
				"is-btn": editable
			}]);
			function close() {
				open.value = false;
			}
			function onDocClick(event) {
				if (root.value && !root.value.contains(event.target)) close();
			}
			(0, vue.watch)(open, (isOpen) => {
				if (isOpen) {
					document.addEventListener("mousedown", onDocClick);
					(0, vue.nextTick)(() => firstInput.value?.focus());
				} else document.removeEventListener("mousedown", onDocClick);
			});
			(0, vue.onBeforeUnmount)(() => document.removeEventListener("mousedown", onDocClick));
			return (_ctx, _cache) => {
				return outcome.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
					key: 0,
					ref_key: "root",
					ref: root,
					class: "sl-ge-tout"
				}, [(0, vue.unref)(editable) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
					key: 0,
					type: "button",
					class: (0, vue.normalizeClass)(badgeCls.value),
					"aria-label": __props.s.editPointsOf((0, vue.unref)(teamTitle)),
					"aria-expanded": open.value ? "true" : "false",
					onClick: _cache[0] || (_cache[0] = ($event) => open.value = !open.value)
				}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(text.value), 1), _cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
					class: "dashicons dashicons-edit",
					"aria-hidden": "true"
				}, null, -1))], 10, _hoisted_1$31)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
					key: 1,
					class: (0, vue.normalizeClass)(badgeCls.value)
				}, (0, vue.toDisplayString)(text.value), 3)), open.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					key: 2,
					class: "sl-te-pop sl-ge-pts",
					role: "dialog",
					"aria-label": __props.s.editPointsOf((0, vue.unref)(teamTitle)),
					onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(close, ["stop"]), ["esc"])
				}, [
					(0, vue.createElementVNode)("div", _hoisted_3$28, [!(0, vue.unref)(config).pointsHidden ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_4$27, [(0, vue.createElementVNode)("label", {
						class: "sl-te-lab",
						for: "sl-ge-pts-" + __props.side
					}, (0, vue.toDisplayString)(__props.s.standingPoints), 9, _hoisted_5$25), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-ge-pts-" + __props.side,
						ref_key: "firstInput",
						ref: firstInput,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(scores).pts = $event),
						type: "text",
						inputmode: "numeric",
						class: "sl-te-w80"
					}, null, 8, _hoisted_6$24), [[vue.vModelText, (0, vue.unref)(scores).pts]])])) : (0, vue.createCommentVNode)("", true), !(0, vue.unref)(config).bonusPointsHidden ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_7$24, [(0, vue.createElementVNode)("label", {
						class: "sl-te-lab",
						for: "sl-ge-bpts-" + __props.side
					}, (0, vue.toDisplayString)(__props.s.bonusPoints), 9, _hoisted_8$24), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-ge-bpts-" + __props.side,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(scores).bpts = $event),
						type: "text",
						inputmode: "numeric",
						class: "sl-te-w80"
					}, null, 8, _hoisted_9$23), [[vue.vModelText, (0, vue.unref)(scores).bpts]])])) : (0, vue.createCommentVNode)("", true)]),
					(0, vue.createElementVNode)("span", _hoisted_10$22, (0, vue.toDisplayString)(__props.s.pointsHint), 1),
					(0, vue.createElementVNode)("div", _hoisted_11$21, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-small button-primary",
						onClick: close
					}, (0, vue.toDisplayString)(__props.s.done), 1)])
				], 40, _hoisted_2$30)) : (0, vue.createCommentVNode)("", true)], 512)) : (0, vue.createCommentVNode)("", true);
			};
		}
	};
	// src/vue/admin-game/components/GameHeader.vue
	var _hoisted_1$30 = {
		key: 0,
		class: "sl-ge-mini"
	};
	var _hoisted_2$29 = ["title"];
	var _hoisted_3$27 = ["src"];
	var _hoisted_4$26 = { class: "sl-ge-mini-sc" };
	var _hoisted_5$24 = ["src"];
	var _hoisted_6$23 = { class: "screen-reader-text" };
	var _hoisted_7$23 = { class: "sl-ge-mini-sec" };
	var _hoisted_8$23 = { class: "sl-te-bar-r" };
	var _hoisted_9$22 = ["disabled"];
	var _hoisted_10$21 = { class: "sl-ge-bar" };
	var _hoisted_11$20 = { class: "sl-ge-path" };
	var _hoisted_12$19 = { class: "sl-te-itile" };
	var _hoisted_13$19 = { class: "sl-ge-path-t" };
	var _hoisted_14$19 = ["href"];
	var _hoisted_15$17 = { class: "sl-te-bar-r" };
	var _hoisted_16$17 = ["href"];
	var _hoisted_17$14 = ["href"];
	var _hoisted_18$14 = ["title"];
	var _hoisted_19$13 = ["aria-checked"];
	var _hoisted_20$13 = { class: "sl-te-saveg" };
	var _hoisted_21$13 = ["disabled"];
	var _hoisted_22$11 = {
		key: 0,
		class: "sl-ge-livenote",
		role: "status"
	};
	var _hoisted_23$11 = { class: "sl-ge-livenote__t" };
	var _hoisted_24$10 = { class: "sl-ge-livenote__a" };
	var _hoisted_25$10 = ["disabled"];
	var _hoisted_26$10 = ["disabled"];
	var _hoisted_27$10 = { class: "sl-ge-livenote__t" };
	var _hoisted_28$10 = { class: "sl-ge-livenote__a" };
	var _hoisted_29$9 = ["href"];
	var _hoisted_30$9 = {
		key: 2,
		class: "sl-ge-livenote__e",
		role: "alert"
	};
	var _hoisted_31$9 = { class: "sl-ge-main" };
	var _hoisted_32$8 = ["src"];
	var _hoisted_33$8 = {
		key: 1,
		class: "sl-ge-logo is-empty"
	};
	var _hoisted_34$8 = { class: "sl-ge-tn" };
	var _hoisted_35$8 = ["href"];
	var _hoisted_36$8 = { class: "sl-ge-tfull" };
	var _hoisted_37$8 = {
		key: 0,
		class: "sl-ge-mid"
	};
	var _hoisted_38$8 = { class: "sl-ge-final" };
	var _hoisted_39$8 = ["aria-label", "aria-invalid"];
	var _hoisted_40$7 = ["aria-label", "aria-invalid"];
	var _hoisted_41$7 = ["aria-label"];
	var _hoisted_42$7 = ["aria-label", "title"];
	var _hoisted_43$7 = { key: 1 };
	var _hoisted_44$7 = ["title"];
	var _hoisted_45$6 = ["onUpdate:modelValue", "aria-label"];
	var _hoisted_46$6 = ["aria-label", "title"];
	var _hoisted_47$6 = { key: 1 };
	var _hoisted_48$6 = { class: "sl-ge-out" };
	var _hoisted_49$6 = { for: "sl-ge-result" };
	var _hoisted_50$6 = ["value"];
	var _hoisted_51$6 = { value: "" };
	var _hoisted_52$6 = ["value"];
	var _hoisted_53$6 = {
		key: 1,
		class: "sl-ge-mid is-live"
	};
	var _hoisted_54$6 = { class: "sl-ge-final" };
	var _hoisted_55$6 = ["value", "aria-label"];
	var _hoisted_56$6 = ["value", "aria-label"];
	var _hoisted_57$5 = ["aria-label"];
	var _hoisted_58$2 = ["title"];
	var _hoisted_59$2 = ["value", "aria-label"];
	var _hoisted_60$2 = { class: "sl-ge-out" };
	var _hoisted_61$2 = { for: "sl-ge-result" };
	var _hoisted_62$1 = {
		id: "sl-ge-result",
		disabled: ""
	};
	var _hoisted_63$1 = { value: "" };
	var _hoisted_64$1 = {
		key: 2,
		class: "sl-ge-mid"
	};
	var _hoisted_65$1 = { class: "sl-ge-kick" };
	var _hoisted_66$1 = { class: "sl-ge-kick-d" };
	var _hoisted_67$1 = {
		key: 0,
		class: "sl-ge-kick-v"
	};
	var _hoisted_68$1 = { class: "sl-ge-spec" };
	var _hoisted_69$1 = { for: "sl-ge-spec" };
	var _hoisted_70$1 = { value: "" };
	var _hoisted_71$1 = ["value"];
	var _sfc_main$30 = {
		__name: "GameHeader",
		props: {
			s: {
				type: Object,
				required: true
			},
			compact: {
				type: Boolean,
				default: false
			},
			currentLabel: {
				type: String,
				default: ""
			},
			saving: {
				type: Boolean,
				default: false
			}
		},
		emits: ["save", "expand"],
		setup(__props, { expose: __expose, emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const teams = payload.teams || {
				home: {},
				away: {}
			};
			const structure = payload.structure || {};
			const lookups = payload.lookups || {};
			const finalHome = (0, vue.ref)(null);
			const finalAway = (0, vue.ref)(null);
			const resultSelect = (0, vue.ref)(null);
			const finished = (0, vue.computed)(() => "finished" === state.status);
			const editUrl = (id) => (payload.urls?.postEdit || "") + id;
			const changeStructureUrl = editUrl(payload.post?.id) + "&setup-game-structure=yes";
			const pathParts = (0, vue.computed)(() => {
				const parts = [];
				if (structure.stage?.title) parts.push({
					key: "stage",
					text: structure.stage.title
				});
				const stage = (lookups.tournaments || []).flatMap((tournament) => tournament.stages || []).find((item) => item.id === structure.stage?.id);
				[[
					"group",
					"groups",
					props.s.groupId
				], [
					"round",
					"rounds",
					props.s.roundId
				]].forEach(([key, listKey, idLabel]) => {
					const part = structure[key];
					if (!part?.id) return;
					if (part.missing) parts.push({
						key,
						text: props.s.deleted(idLabel(part.id)),
						bad: true
					});
					else if (part.title && (stage?.[listKey] || []).length !== 1) parts.push({
						key,
						text: part.title
					});
				});
				if (String(state.gameday).trim()) parts.push({
					key: "gameday",
					text: props.s.gameDay(String(state.gameday).trim())
				});
				return parts;
			});
			function fullLine(side) {
				const team = teams[side] || {};
				const where = "home" === side !== ("away" === payload.config?.teamListedFirst) ? props.s.home : props.s.away;
				return team.fullName && team.fullName !== team.title ? where + " · " + team.fullName : where;
			}
			function shortName(side) {
				const team = teams[side] || {};
				return team.abbr || String(team.title || "").slice(0, 3).toUpperCase();
			}
			function scoreText(side) {
				return String(state.scores[side].final).trim() || "-";
			}
			const miniScore = (0, vue.computed)(() => {
				if (live) return (liveScore("home", "final") || "0") + " : " + (liveScore("away", "final") || "0");
				return finished.value ? scoreText("home") + " : " + scoreText("away") : props.s.vs;
			});
			const reportUrl = live ? "" : String(payload.liveReportUrl || "");
			const livePeriodList = livePeriods();
			const liveGridColumns = `72px repeat(${livePeriodList.length}, 44px) 24px`;
			const stopAsk = (0, vue.ref)(false);
			const stopping = (0, vue.ref)(false);
			const stopError = (0, vue.ref)("");
			const stopYes = (0, vue.ref)(null);
			function askStop() {
				stopError.value = "";
				stopAsk.value = true;
				(0, vue.nextTick)(() => stopYes.value?.focus());
			}
			/** D3: drop the live claim, then load the editor again - unlocked, with the events the desk wrote. */
			async function stopLive() {
				stopping.value = true;
				stopError.value = "";
				try {
					const response = await fetch(live.stopUrl, {
						method: "DELETE",
						headers: { "X-WP-Nonce": live.nonce },
						credentials: "same-origin"
					});
					if (!response.ok) {
						const data = await response.json().catch(() => ({}));
						throw new Error(data?.message || String(response.status));
					}
					window.location.reload();
				} catch (error) {
					stopError.value = props.s.stopLiveFailed(error.message);
					stopAsk.value = false;
					stopping.value = false;
				}
			}
			function toggleFinished() {
				state.status = finished.value ? "upcoming" : "finished";
			}
			const touched = (0, vue.reactive)({
				home: false,
				away: false,
				result: false
			});
			const shownProblems = (0, vue.computed)(() => problems(props.s).filter((problem) => state.triedSave || touched[problem.key]));
			const shownProblem = (key) => shownProblems.value.some((problem) => problem.key === key);
			const saveText = (0, vue.computed)(() => {
				if (shownProblems.value.length) return props.s.problems(shownProblems.value.length);
				return state.dirty ? props.s.unsaved : props.s.allSaved;
			});
			const saveCls = (0, vue.computed)(() => ["sl-te-save", {
				"is-saved": !state.dirty && !shownProblems.value.length,
				"is-err": !!shownProblems.value.length
			}]);
			/** Focus the first field a problem names (Save calls it). */
			function focusProblem() {
				const first = problems(props.s)[0];
				({
					home: finalHome,
					away: finalAway,
					result: resultSelect
				})[first?.key]?.value?.focus();
			}
			__expose({ focusProblem });
			const periods = (0, vue.computed)(shownPeriods);
			const gridColumns = (0, vue.computed)(() => `72px repeat(${periods.value.length}, 44px) 24px`);
			const canAddOvertime = (0, vue.computed)(() => !payload.config?.overtimesHidden && state.overtimeCount < maxOvertimes);
			const lastOvertimeLabel = (0, vue.computed)(() => {
				const overtimes = periods.value.filter((period) => "overtime" === period.kind);
				return overtimes.length ? overtimes[overtimes.length - 1].label : "";
			});
			const resultOptions = (0, vue.computed)(() => {
				const home = teams.home.title || props.s.home;
				const away = teams.away.title || props.s.away;
				return (lookups.outcomes || []).map((outcome) => {
					let label = outcome.title;
					if (/_win$/.test(outcome.key)) label = home + " · " + outcome.title;
					else if (/_loss$/.test(outcome.key)) label = away + " · " + (outcomeOf(outcome.opp)?.title || outcome.title);
					return {
						value: outcome.key,
						label
					};
				});
			});
			function onResult(key) {
				setResult(key);
				touched.result = true;
			}
			const kickoffText = (0, vue.computed)(() => {
				if (!state.date) return props.s.noKickoff;
				const [year, month, day] = state.date.split("-").map(Number);
				let text;
				try {
					text = new Intl.DateTimeFormat(document.documentElement.lang || void 0, {
						weekday: "short",
						day: "numeric",
						month: "short",
						year: "numeric"
					}).format(new Date(year, month - 1, day));
				} catch (e) {
					text = state.date;
				}
				return state.time ? text + " · " + state.time : text;
			});
			const venueName = (0, vue.computed)(() => (lookups.venues || []).find((venue) => venue.id === state.venueId)?.title || "");
			const specialStatuses = lookups.specialStatuses || [];
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)(["sl-ge-sb", { "is-compact": __props.compact }]) }, [__props.compact ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$30, [
					(0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-ge-mini-s",
						title: __props.s.showDateScore,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("expand"))
					}, [
						(0, vue.unref)(teams).home.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: (0, vue.unref)(teams).home.logo,
							alt: ""
						}, null, 8, _hoisted_3$27)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(teams).home.title), 1),
						(0, vue.createElementVNode)("span", _hoisted_4$26, (0, vue.toDisplayString)(miniScore.value), 1),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(teams).away.title), 1),
						(0, vue.unref)(teams).away.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 1,
							src: (0, vue.unref)(teams).away.logo,
							alt: ""
						}, null, 8, _hoisted_5$24)) : (0, vue.createCommentVNode)("", true),
						_cache[12] || (_cache[12] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-arrow-down-alt2 sl-ge-mini-x",
							"aria-hidden": "true"
						}, null, -1)),
						(0, vue.createElementVNode)("span", _hoisted_6$23, (0, vue.toDisplayString)(__props.s.showDateScore), 1)
					], 8, _hoisted_2$29),
					__props.currentLabel ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [_cache[13] || (_cache[13] = (0, vue.createElementVNode)("span", {
						class: "sl-te-vline",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createElementVNode)("span", _hoisted_7$23, (0, vue.toDisplayString)(__props.currentLabel), 1)], 64)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_8$23, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(saveCls.value) }, [_cache[14] || (_cache[14] = (0, vue.createElementVNode)("span", {
						class: "sl-te-dot",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(saveText.value), 1)], 2), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-primary",
						disabled: __props.saving,
						onClick: _cache[1] || (_cache[1] = ($event) => emit("save"))
					}, (0, vue.toDisplayString)(__props.saving ? __props.s.saving : __props.s.saveGame), 9, _hoisted_9$22)])
				])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [
					(0, vue.createElementVNode)("div", _hoisted_10$21, [(0, vue.createElementVNode)("div", _hoisted_11$20, [(0, vue.createElementVNode)("span", _hoisted_12$19, [(0, vue.createVNode)(_sfc_main$32, {
						name: "tournament",
						size: 20
					})]), (0, vue.createElementVNode)("div", _hoisted_13$19, [
						(0, vue.unref)(structure).tournament?.id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
							key: 0,
							href: editUrl((0, vue.unref)(structure).tournament.id)
						}, (0, vue.toDisplayString)((0, vue.unref)(structure).tournament.title), 9, _hoisted_14$19)) : (0, vue.createCommentVNode)("", true),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(pathParts.value, (part) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: part.key }, [_cache[15] || (_cache[15] = (0, vue.createElementVNode)("span", {
								class: "sl-ge-sep",
								"aria-hidden": "true"
							}, "›", -1)), (0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)({ "sl-ge-bad": part.bad }) }, (0, vue.toDisplayString)(part.text), 3)], 64);
						}), 128)),
						(0, vue.createElementVNode)("a", {
							class: "sl-ge-cs",
							href: changeStructureUrl
						}, (0, vue.toDisplayString)(__props.s.changeStructure), 1)
					])]), (0, vue.createElementVNode)("div", _hoisted_15$17, [
						(0, vue.unref)(reportUrl) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
							key: 0,
							class: "button button-compact sl-ge-livebtn",
							href: (0, vue.unref)(reportUrl)
						}, (0, vue.toDisplayString)(__props.s.reportLive), 9, _hoisted_16$17)) : (0, vue.createCommentVNode)("", true),
						(0, vue.unref)(payload).post?.viewUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("a", {
							href: (0, vue.unref)(payload).post.viewUrl,
							target: "_blank"
						}, (0, vue.toDisplayString)(__props.s.viewGame), 9, _hoisted_17$14), _cache[16] || (_cache[16] = (0, vue.createElementVNode)("span", {
							class: "sl-te-vline",
							"aria-hidden": "true"
						}, null, -1))], 64)) : (0, vue.createCommentVNode)("", true),
						(0, vue.unref)(live) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 2,
							class: (0, vue.normalizeClass)(["sl-livec", { "is-break": "break" === (0, vue.unref)(live).state }]),
							title: (0, vue.unref)(live).reporter ? __props.s.reportedBy((0, vue.unref)(live).reporter) : void 0
						}, [_cache[17] || (_cache[17] = (0, vue.createElementVNode)("span", {
							class: "sl-livec__dot",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(live).chip || __props.s.liveChip), 1)], 10, _hoisted_18$14)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 3,
							type: "button",
							class: "sl-te-toggle sl-ge-fin",
							role: "switch",
							"aria-checked": finished.value ? "true" : "false",
							onClick: toggleFinished
						}, [_cache[18] || (_cache[18] = (0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.finished), 1)], 8, _hoisted_19$13)),
						(0, vue.createElementVNode)("div", _hoisted_20$13, [
							_cache[20] || (_cache[20] = (0, vue.createElementVNode)("span", {
								class: "sl-te-vline",
								"aria-hidden": "true"
							}, null, -1)),
							(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(saveCls.value) }, [_cache[19] || (_cache[19] = (0, vue.createElementVNode)("span", {
								class: "sl-te-dot",
								"aria-hidden": "true"
							}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(saveText.value), 1)], 2),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button button-primary",
								disabled: __props.saving,
								onClick: _cache[2] || (_cache[2] = ($event) => emit("save"))
							}, (0, vue.toDisplayString)(__props.saving ? __props.s.saving : __props.s.saveGame), 9, _hoisted_21$13)
						])
					])]),
					(0, vue.unref)(live) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_22$11, [stopAsk.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("span", _hoisted_23$11, (0, vue.toDisplayString)(__props.s.stopLiveAsk), 1), (0, vue.createElementVNode)("span", _hoisted_24$10, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link",
						disabled: stopping.value,
						onClick: _cache[3] || (_cache[3] = ($event) => stopAsk.value = false)
					}, (0, vue.toDisplayString)(__props.s.cancel), 9, _hoisted_25$10), (0, vue.createElementVNode)("button", {
						ref_key: "stopYes",
						ref: stopYes,
						type: "button",
						class: "button button-compact",
						disabled: stopping.value,
						onClick: stopLive
					}, (0, vue.toDisplayString)(__props.s.stopLiveYes), 9, _hoisted_26$10)])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("span", _hoisted_27$10, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(live).reporter ? __props.s.liveBy((0, vue.unref)(live).reporter) : __props.s.liveByNobody), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)(__props.s.liveLocked), 1)]), (0, vue.createElementVNode)("span", _hoisted_28$10, [(0, vue.unref)(live).stopUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 0,
						type: "button",
						class: "button-link",
						onClick: askStop
					}, (0, vue.toDisplayString)(__props.s.stopLive), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.unref)(live).deskUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
						key: 1,
						class: "button button-compact",
						href: (0, vue.unref)(live).deskUrl
					}, (0, vue.toDisplayString)(__props.s.openLiveDesk), 9, _hoisted_29$9)) : (0, vue.createCommentVNode)("", true)])], 64)), stopError.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_30$9, (0, vue.toDisplayString)(stopError.value), 1)) : (0, vue.createCommentVNode)("", true)])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_31$9, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(["home", "away"], (side) => {
						return (0, vue.createElementVNode)("div", {
							key: side,
							class: (0, vue.normalizeClass)(["sl-ge-team", "is-" + side])
						}, [(0, vue.unref)(teams)[side].logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							class: "sl-ge-logo",
							src: (0, vue.unref)(teams)[side].logo,
							alt: ""
						}, null, 8, _hoisted_32$8)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_33$8, [(0, vue.createVNode)(_sfc_main$32, {
							name: "team",
							size: 28
						})])), (0, vue.createElementVNode)("div", _hoisted_34$8, [
							(0, vue.createElementVNode)("a", {
								href: editUrl((0, vue.unref)(teams)[side].id),
								class: "sl-ge-tname",
								target: "_blank"
							}, (0, vue.toDisplayString)((0, vue.unref)(teams)[side].title), 9, _hoisted_35$8),
							(0, vue.createElementVNode)("span", _hoisted_36$8, (0, vue.toDisplayString)(fullLine(side)), 1),
							finished.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$31, {
								key: 0,
								side,
								s: __props.s
							}, null, 8, ["side", "s"])) : (0, vue.createCommentVNode)("", true)
						])], 2);
					}), 64)), finished.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_37$8, [
						(0, vue.createElementVNode)("div", _hoisted_38$8, [
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								ref_key: "finalHome",
								ref: finalHome,
								"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(state).scores.home.final = $event),
								type: "text",
								inputmode: "numeric",
								class: (0, vue.normalizeClass)({ "is-err": shownProblem("home") }),
								"aria-label": __props.s.finalScoreOf((0, vue.unref)(teams).home.title),
								"aria-invalid": shownProblem("home") ? "true" : void 0,
								onBlur: _cache[5] || (_cache[5] = ($event) => touched.home = true)
							}, null, 42, _hoisted_39$8), [[vue.vModelText, (0, vue.unref)(state).scores.home.final]]),
							_cache[21] || (_cache[21] = (0, vue.createElementVNode)("span", {
								class: "sl-ge-colon",
								"aria-hidden": "true"
							}, ":", -1)),
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								ref_key: "finalAway",
								ref: finalAway,
								"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => (0, vue.unref)(state).scores.away.final = $event),
								type: "text",
								inputmode: "numeric",
								class: (0, vue.normalizeClass)({ "is-err": shownProblem("away") }),
								"aria-label": __props.s.finalScoreOf((0, vue.unref)(teams).away.title),
								"aria-invalid": shownProblem("away") ? "true" : void 0,
								onBlur: _cache[7] || (_cache[7] = ($event) => touched.away = true)
							}, null, 42, _hoisted_40$7), [[vue.vModelText, (0, vue.unref)(state).scores.away.final]])
						]),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(shownProblems.value, (problem) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: problem.key,
								class: "sl-ge-err",
								role: "alert"
							}, [_cache[22] || (_cache[22] = (0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-warning",
								"aria-hidden": "true"
							}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(problem.text), 1)]);
						}), 128)),
						(0, vue.createElementVNode)("div", {
							class: "sl-ge-per",
							role: "group",
							"aria-label": __props.s.scoresByPeriod,
							style: (0, vue.normalizeStyle)({ gridTemplateColumns: gridColumns.value })
						}, [
							_cache[25] || (_cache[25] = (0, vue.createElementVNode)("span", null, null, -1)),
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(periods.value, (period) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: period.key,
									class: "sl-ge-per-h"
								}, (0, vue.toDisplayString)(period.label), 1);
							}), 128)),
							canAddOvertime.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 0,
								type: "button",
								class: "sl-te-ib sl-ge-per-b",
								"aria-label": __props.s.addOvertime,
								title: __props.s.addOvertime,
								onClick: _cache[8] || (_cache[8] = (...args) => (0, vue.unref)(addOvertime) && (0, vue.unref)(addOvertime)(...args))
							}, [..._cache[23] || (_cache[23] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-plus-alt2",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_42$7)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_43$7)),
							((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(["home", "away"], (side) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: side }, [
									(0, vue.createElementVNode)("span", {
										class: "sl-ge-per-t",
										title: (0, vue.unref)(teams)[side].title
									}, (0, vue.toDisplayString)(shortName(side)), 9, _hoisted_44$7),
									((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(periods.value, (period) => {
										return (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
											key: period.key,
											"onUpdate:modelValue": ($event) => (0, vue.unref)(state).scores[side][period.key] = $event,
											type: "text",
											inputmode: "numeric",
											"aria-label": (0, vue.unref)(teams)[side].title + " " + period.label
										}, null, 8, _hoisted_45$6)), [[vue.vModelText, (0, vue.unref)(state).scores[side][period.key]]]);
									}), 128)),
									"home" === side && (0, vue.unref)(state).overtimeCount ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
										key: 0,
										type: "button",
										class: "sl-te-ib sl-ge-per-b",
										"aria-label": __props.s.removeOvertime(lastOvertimeLabel.value),
										title: __props.s.removeOvertime(lastOvertimeLabel.value),
										onClick: _cache[9] || (_cache[9] = (...args) => (0, vue.unref)(removeOvertime) && (0, vue.unref)(removeOvertime)(...args))
									}, [..._cache[24] || (_cache[24] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-minus",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_46$6)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_47$6))
								], 64);
							}), 64))
						], 12, _hoisted_41$7),
						(0, vue.createElementVNode)("div", _hoisted_48$6, [(0, vue.createElementVNode)("label", _hoisted_49$6, (0, vue.toDisplayString)(__props.s.result), 1), (0, vue.createElementVNode)("select", {
							id: "sl-ge-result",
							ref_key: "resultSelect",
							ref: resultSelect,
							value: (0, vue.unref)(state).scores.home.outcome,
							class: (0, vue.normalizeClass)({ "is-err": shownProblem("result") }),
							onChange: _cache[10] || (_cache[10] = ($event) => onResult($event.target.value))
						}, [(0, vue.createElementVNode)("option", _hoisted_51$6, (0, vue.toDisplayString)(__props.s.pickResult), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(resultOptions.value, (option) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: option.value,
								value: option.value
							}, (0, vue.toDisplayString)(option.label), 9, _hoisted_52$6);
						}), 128))], 42, _hoisted_50$6)])
					])) : (0, vue.unref)(live) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_53$6, [
						(0, vue.createElementVNode)("div", _hoisted_54$6, [
							(0, vue.createElementVNode)("input", {
								type: "text",
								value: (0, vue.unref)(liveScore)("home", "final"),
								disabled: "",
								"aria-label": __props.s.finalScoreOf((0, vue.unref)(teams).home.title)
							}, null, 8, _hoisted_55$6),
							_cache[26] || (_cache[26] = (0, vue.createElementVNode)("span", {
								class: "sl-ge-colon",
								"aria-hidden": "true"
							}, ":", -1)),
							(0, vue.createElementVNode)("input", {
								type: "text",
								value: (0, vue.unref)(liveScore)("away", "final"),
								disabled: "",
								"aria-label": __props.s.finalScoreOf((0, vue.unref)(teams).away.title)
							}, null, 8, _hoisted_56$6)
						]),
						(0, vue.createElementVNode)("div", {
							class: "sl-ge-per",
							role: "group",
							"aria-label": __props.s.scoresByPeriod,
							style: (0, vue.normalizeStyle)({ gridTemplateColumns: liveGridColumns })
						}, [
							_cache[28] || (_cache[28] = (0, vue.createElementVNode)("span", null, null, -1)),
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(livePeriodList), (period) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: period.key,
									class: "sl-ge-per-h"
								}, (0, vue.toDisplayString)(period.label), 1);
							}), 128)),
							_cache[29] || (_cache[29] = (0, vue.createElementVNode)("span", null, null, -1)),
							((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(["home", "away"], (side) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: side }, [
									(0, vue.createElementVNode)("span", {
										class: "sl-ge-per-t",
										title: (0, vue.unref)(teams)[side].title
									}, (0, vue.toDisplayString)(shortName(side)), 9, _hoisted_58$2),
									((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(livePeriodList), (period) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
											key: period.key,
											type: "text",
											value: (0, vue.unref)(liveScore)(side, period.key),
											disabled: "",
											"aria-label": (0, vue.unref)(teams)[side].title + " " + period.label
										}, null, 8, _hoisted_59$2);
									}), 128)),
									_cache[27] || (_cache[27] = (0, vue.createElementVNode)("span", null, null, -1))
								], 64);
							}), 64))
						], 12, _hoisted_57$5),
						(0, vue.createElementVNode)("div", _hoisted_60$2, [(0, vue.createElementVNode)("label", _hoisted_61$2, (0, vue.toDisplayString)(__props.s.result), 1), (0, vue.createElementVNode)("select", _hoisted_62$1, [(0, vue.createElementVNode)("option", _hoisted_63$1, (0, vue.toDisplayString)(__props.s.liveResult), 1)])])
					])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_64$1, [(0, vue.createElementVNode)("div", _hoisted_65$1, [(0, vue.createElementVNode)("span", _hoisted_66$1, (0, vue.toDisplayString)(kickoffText.value), 1), venueName.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_67$1, (0, vue.toDisplayString)(venueName.value), 1)) : (0, vue.createCommentVNode)("", true)]), (0, vue.createElementVNode)("div", _hoisted_68$1, [(0, vue.createElementVNode)("label", _hoisted_69$1, (0, vue.toDisplayString)(__props.s.specialStatus), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
						id: "sl-ge-spec",
						"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => (0, vue.unref)(state).specialStatus = $event)
					}, [(0, vue.createElementVNode)("option", _hoisted_70$1, (0, vue.toDisplayString)(__props.s.none), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(specialStatuses), (option) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
							key: option.code,
							value: option.code
						}, (0, vue.toDisplayString)(option.label), 9, _hoisted_71$1);
					}), 128))], 512), [[vue.vModelSelect, (0, vue.unref)(state).specialStatus]])])]))])
				], 64))], 2);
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
	var _hoisted_1$29 = [
		"tabindex",
		"aria-expanded",
		"aria-owns",
		"aria-activedescendant"
	];
	var _hoisted_2$28 = {
		ref: "tags",
		class: "multiselect__tags"
	};
	var _hoisted_3$26 = { class: "multiselect__tags-wrap" };
	var _hoisted_4$25 = ["textContent"];
	var _hoisted_5$23 = ["onKeydown", "onMousedown"];
	var _hoisted_6$22 = ["textContent"];
	var _hoisted_7$22 = { class: "multiselect__spinner" };
	var _hoisted_8$22 = [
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
	var _hoisted_9$21 = ["id", "aria-multiselectable"];
	var _hoisted_10$20 = { key: 0 };
	var _hoisted_11$19 = { class: "multiselect__option" };
	var _hoisted_12$18 = [
		"aria-selected",
		"id",
		"role"
	];
	var _hoisted_13$18 = [
		"onClick",
		"onMouseenter",
		"data-select",
		"data-selected",
		"data-deselect"
	];
	var _hoisted_14$18 = [
		"data-select",
		"data-deselect",
		"onMouseenter",
		"onMousedown"
	];
	var _hoisted_15$16 = { class: "multiselect__option" };
	var _hoisted_16$16 = { class: "multiselect__option" };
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
			(0, vue.createElementVNode)("div", _hoisted_2$28, [
				(0, vue.renderSlot)(_ctx.$slots, "selection", {
					search: _ctx.search,
					remove: _ctx.removeElement,
					values: $options.visibleValues,
					isOpen: _ctx.isOpen
				}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_3$26, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)($options.visibleValues, (option, index) => {
					return (0, vue.renderSlot)(_ctx.$slots, "tag", {
						option,
						search: _ctx.search,
						remove: _ctx.removeElement
					}, () => [((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
						class: "multiselect__tag",
						key: index,
						onMousedown: _cache[1] || (_cache[1] = (0, vue.withModifiers)(() => {}, ["prevent"]))
					}, [(0, vue.createElementVNode)("span", { textContent: (0, vue.toDisplayString)(_ctx.getOptionLabel(option)) }, null, 8, _hoisted_4$25), (0, vue.createElementVNode)("i", {
						tabindex: "1",
						onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]), ["enter"]),
						onMousedown: (0, vue.withModifiers)(($event) => _ctx.removeElement(option), ["prevent"]),
						class: "multiselect__tag-icon"
					}, null, 40, _hoisted_5$23)], 32))]);
				}), 256))], 512), [[vue.vShow, $options.visibleValues.length > 0]]), _ctx.internalValue && _ctx.internalValue.length > $props.limit ? (0, vue.renderSlot)(_ctx.$slots, "limit", { key: 0 }, () => [(0, vue.createElementVNode)("strong", {
					class: "multiselect__strong",
					textContent: (0, vue.toDisplayString)($props.limitText(_ctx.internalValue.length - $props.limit))
				}, null, 8, _hoisted_6$22)]) : (0, vue.createCommentVNode)("v-if", true)]),
				(0, vue.createVNode)(vue.Transition, { name: "multiselect__loading" }, {
					default: (0, vue.withCtx)(() => [(0, vue.renderSlot)(_ctx.$slots, "loading", {}, () => [(0, vue.withDirectives)((0, vue.createElementVNode)("div", _hoisted_7$22, null, 512), [[vue.vShow, $props.loading]])])]),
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
				}, null, 44, _hoisted_8$22)) : (0, vue.createCommentVNode)("v-if", true),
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
					_ctx.multiple && _ctx.max === _ctx.internalValue.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("li", _hoisted_10$20, [(0, vue.createElementVNode)("span", _hoisted_11$19, [(0, vue.renderSlot)(_ctx.$slots, "maxElements", {}, () => [(0, vue.createTextVNode)("Maximum of " + (0, vue.toDisplayString)(_ctx.max) + " options selected. First remove a selected option to select another.", 1)])])])) : (0, vue.createCommentVNode)("v-if", true),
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
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_13$18)) : (0, vue.createCommentVNode)("v-if", true), option && (option.$isLabel || option.$isDisabled) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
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
						}, () => [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(_ctx.getOptionLabel(option)), 1)])], 42, _hoisted_14$18)) : (0, vue.createCommentVNode)("v-if", true)], 8, _hoisted_12$18);
					}), 128)) : (0, vue.createCommentVNode)("v-if", true),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_15$16, [(0, vue.renderSlot)(_ctx.$slots, "noResult", { search: _ctx.search }, () => [_cache[20] || (_cache[20] = (0, vue.createTextVNode)("No elements found. Consider changing the search query."))])])], 512), [[vue.vShow, $props.showNoResults && _ctx.filteredOptions.length === 0 && _ctx.search && !$props.loading]]),
					(0, vue.withDirectives)((0, vue.createElementVNode)("li", null, [(0, vue.createElementVNode)("span", _hoisted_16$16, [(0, vue.renderSlot)(_ctx.$slots, "noOptions", {}, () => [_cache[21] || (_cache[21] = (0, vue.createTextVNode)("List is empty."))])])], 512), [[vue.vShow, $props.showNoOptions && _ctx.filteredOptions.length === 0 && !_ctx.search && !$props.loading]]),
					(0, vue.renderSlot)(_ctx.$slots, "afterList")
				], 12, _hoisted_9$21)], 38)) : (0, vue.createCommentVNode)("v-if", true)]),
				_: 3
			})], 8, ["to", "disabled"]))
		], 42, _hoisted_1$29);
	}
	script.render = render;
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
	// src/vue/admin-game/people.js
	/**
	* Game editor people (board 7 Lineups + Officials, 0.15.0 Phase 5b.5c): lineups, shirt numbers for this
	* game, staff, officials, missing players and the temporary people of each list.
	*
	* Lists are held as stored: `_sl_players_home` is "12,15,_Lineups,17,_Substitutes,21". A `_<groupId>`
	* marker opens a Sport Setup group; ids before the first marker belong to no group (owner pick: a top
	* "No group" zone, shown only when it has someone). Each list is split into zones here and joined back
	* on post, every configured group's marker included (as the old boxes posted). Ids the editor can't show
	* (a deleted player) stay in their zone, so a save keeps them.
	*/
	var people = payload.people || {};
	var config = payload.config || {};
	var lookups$1 = payload.lookups || {};
	var SIDES = ["home", "away"];
	var byId = (list) => new Map((list || []).map((item) => [String(item.id), item]));
	var players = byId(lookups$1.players);
	var staff = byId(lookups$1.staff);
	var officials = byId(lookups$1.officials);
	var positions = new Map((lookups$1.positions || []).map((position) => [position.id, position]));
	var groups = {
		player: (config.playerGroups || []).filter((group) => group && "" !== String(group.id ?? "")),
		staff: (config.staffGroups || []).filter((group) => group && "" !== String(group.id ?? "")),
		official: (config.officialGroups || []).filter((group) => group && "" !== String(group.id ?? ""))
	};
	var rosters = {
		home: people.rosters?.home || {
			players: [],
			staff: []
		},
		away: people.rosters?.away || {
			players: [],
			staff: []
		}
	};
	var rosterNumbers = {};
	SIDES.forEach((side) => {
		rosterNumbers[side] = new Map((rosters[side].players || []).map((row) => [String(row.id), String(row.number ?? "")]));
	});
	/**
	* Split a stored list into zones: '' (no group) first, then one per configured group.
	* Ids after a marker of a group no longer in Sport Setup stay in the zone before it (the old box showed
	* them there too); that marker isn't posted again.
	*
	* @param {string} stored Comma list.
	* @param {Array}  list   Configured groups.
	* @returns {Array<{key: string, ids: string[]}>}
	*/
	function toZones(stored, list) {
		const zones = [{
			key: "",
			ids: []
		}, ...list.map((group) => ({
			key: String(group.id),
			ids: []
		}))];
		let current = zones[0];
		String(stored || "").split(",").map((id) => id.trim()).filter(Boolean).forEach((id) => {
			if ("_" === id[0]) {
				current = zones.find((zone) => zone.key && zone.key === id.slice(1)) || current;
				return;
			}
			if (!zones.some((zone) => zone.ids.includes(id))) current.ids.push(id);
		});
		return zones;
	}
	function fromZones(zones) {
		return zones.flatMap((zone) => zone.key ? ["_" + zone.key, ...zone.ids] : zone.ids).join(",");
	}
	var list = (value) => Array.isArray(value) ? value.filter((item) => item && "object" === typeof item) : [];
	var lineup = (0, vue.reactive)({
		players: {
			home: toZones(people.lineups?.home, groups.player),
			away: toZones(people.lineups?.away, groups.player)
		},
		staff: {
			home: toZones(people.staff?.home, groups.staff),
			away: toZones(people.staff?.away, groups.staff)
		},
		officials: toZones(people.officials, groups.official),
		customNumbers: { ...people.customNumbers || {} },
		temp: {
			players: list(people.temp?.players),
			staff: list(people.temp?.staff),
			officials: list(people.temp?.officials)
		},
		missing: list(people.missing).map((row) => ({
			player: Number(row.player) || 0,
			team: Number(row.team) || 0,
			reason: row.reason || "injured",
			comment: row.comment || ""
		}))
	});
	/** The zone lists of a kind: kind player|staff with a side, official without. */
	function zonesOf(kind, side) {
		if ("official" === kind) return lineup.officials;
		return "staff" === kind ? lineup.staff[side] : lineup.players[side];
	}
	function idsOf(kind, side) {
		return zonesOf(kind, side).flatMap((zone) => zone.ids);
	}
	/** The zones a kind shows: every configured group, and "No group" when it holds someone or no group exists. */
	function shownZones(kind, side) {
		return zonesOf(kind, side).filter((zone) => zone.key || zone.ids.length || !groups[kind].length);
	}
	function groupName(kind, key) {
		const group = groups[kind].find((item) => String(item.id) === key);
		return group ? group.name || group.id : "";
	}
	/** Where an add goes by default: the last group (owner pick), or the list when there are no groups. */
	function defaultZone(kind) {
		const list = groups[kind];
		return list.length ? String(list[list.length - 1].id) : "";
	}
	var TEMP = {
		player: "players",
		staff: "staff",
		official: "officials"
	};
	var isTemp = (id) => /^temp__/.test(String(id));
	/**
	* A list entry as the cards show it.
	*
	* @param {string} kind player|staff|official
	* @param {string} id   Stored id.
	* @returns {object|null} { id, name, photo, nat, pos, job, group, teamId, temp } - null for an id the site no longer has.
	*/
	function personOf(kind, id) {
		if (isTemp(id)) {
			const temp = lineup.temp[TEMP[kind]].find((item) => String(item.id) === String(id));
			return temp ? {
				id: String(id),
				name: temp.title || "",
				photo: "",
				nat: temp.country || "",
				pos: temp.position || "",
				job: temp.job || "",
				group: temp.group || "",
				teamId: Number(temp.team_id) || 0,
				temp: true
			} : null;
		}
		const source = {
			player: players,
			staff,
			official: officials
		}[kind].get(String(id));
		return source ? {
			id: String(id),
			name: source.name || "",
			photo: source.photo || "",
			nat: source.nat || "",
			pos: source.pos || "",
			job: source.job || "",
			group: source.group || "",
			teamId: Number(source.teamId) || 0,
			temp: false
		} : null;
	}
	function positionLabel(id) {
		const position = positions.get(id);
		return position ? position.abbr || position.name || position.id : id || "";
	}
	var positionOrder = (lookups$1.positions || []).map((position) => position.id);
	/**
	* A game player's position ID: the team's roster position, else the player's own ('' for none).
	*
	* @param {string} side home|away
	* @param {string} id   Player id.
	* @returns {string}
	*/
	function positionOf(side, id) {
		return (rosters[side]?.players || []).find((item) => String(item.id) === String(id))?.pos || personOf("player", String(id))?.pos || "";
	}
	/** translators: %s: position ID a player holds that Sport Setup doesn't list. */
	var notInSetup = (id) => window.wp.i18n.sprintf(window.wp.i18n.__("%s · not in Sport Setup", "sports-leagues"), id);
	/**
	* The position tile of a game player (Sport Setup colour, 0.15.0): the team's roster position, else the player's own.
	* A position Sport Setup doesn't list shows its raw value on the neutral tile.
	*
	* @param {string} side home|away
	* @param {string} id   Player id.
	* @returns {{label: string, cls: string, title: string, order: number}}
	*/
	function tileOf(side, id) {
		const value = positionOf(side, id);
		const pos = positions.get(value);
		if (!pos) return {
			label: value ? value.slice(0, 4) : "–",
			cls: "is-none",
			title: value ? notInSetup(value) : "",
			order: 999
		};
		const order = positionOrder.indexOf(value);
		return {
			label: positionShort(pos),
			cls: "is-" + positionColor(pos.color, order),
			title: pos.name || pos.id,
			order
		};
	}
	function rosterNumber(side, id) {
		return rosterNumbers[side]?.get(String(id)) || "";
	}
	function customNumber(id) {
		const value = lineup.customNumbers[id];
		return null === value || void 0 === value ? "" : String(value).trim();
	}
	/** The number worn in this game: the game's own one, else the roster's. */
	function numberOf(side, id) {
		return customNumber(id) || rosterNumber(side, id);
	}
	/** Blue shirt: this game's number differs from the roster's. */
	function isCustomNumber(side, id) {
		const custom = customNumber(id);
		return "" !== custom && custom !== rosterNumber(side, id);
	}
	function setNumber(id, value) {
		const number = String(value).trim();
		if ("" === number) delete lineup.customNumbers[id];
		else lineup.customNumbers[id] = number;
	}
	/**
	* Move an id into a zone (end of it, or at `index`), out of wherever it was in that list.
	*/
	function placeIn(kind, side, id, key, index = -1) {
		const zones = zonesOf(kind, side);
		const target = zones.find((zone) => zone.key === key) || zones[0];
		zones.forEach((zone) => {
			const at = zone.ids.indexOf(id);
			if (at > -1) zone.ids.splice(at, 1);
		});
		target.ids.splice(index < 0 ? target.ids.length : index, 0, id);
	}
	function removeFrom(kind, side, id) {
		zonesOf(kind, side).forEach((zone) => {
			const at = zone.ids.indexOf(id);
			if (at > -1) zone.ids.splice(at, 1);
		});
	}
	/**
	* Add players to a team's lineup. Like the old box, the roster number is copied into this game's numbers,
	* so the game keeps the number it was played with.
	*
	* @param {string}   side home|away
	* @param {string[]} ids  Player ids.
	* @param {string}   key  Zone.
	*/
	function addPlayers(side, ids, key) {
		ids.forEach((id) => {
			placeIn("player", side, String(id), key);
			const roster = rosterNumber(side, id);
			if (Number(roster) && !customNumber(id)) lineup.customNumbers[id] = roster;
			playerAddedHooks.forEach((hook) => hook(side, String(id)));
		});
	}
	/** Called with ( side, id ) for each player added to a lineup (Player Stats ticks Played, as the old box did). */
	var playerAddedHooks = [];
	/**
	* A person who isn't in the database: shows in this game only. Same rows as the old boxes stored.
	*
	* @param {string} kind   player|staff|official
	* @param {string} side   home|away ('' for an official)
	* @param {object} fields { title, position|job|group, country }
	* @param {string} key    Zone.
	* @returns {string} The new id.
	*/
	function addTemp(kind, side, fields, key) {
		const temps = lineup.temp[TEMP[kind]];
		const id = "temp__" + (temps.reduce((max, item) => Math.max(max, Number(String(item.id).replace("temp__", "")) || 0), 0) + 1);
		const teamId = Number(payload.teams?.[side]?.id) || 0;
		if ("player" === kind) temps.push({
			id,
			birthdate: "",
			photo: "",
			team_id: teamId,
			country: fields.country || "",
			position: fields.position || "",
			title: fields.title,
			context: side
		});
		else if ("staff" === kind) temps.push({
			id,
			team_id: teamId,
			country: fields.country || "",
			job: fields.job || "",
			title: fields.title,
			context: side
		});
		else temps.push({
			id,
			title: fields.title,
			group: fields.group || "",
			country: fields.country || ""
		});
		placeIn(kind, side, id, key);
		if ("player" === kind) playerAddedHooks.forEach((hook) => hook(side, id));
		return id;
	}
	var MISSING_REASONS = [
		"injured",
		"suspended",
		"other"
	];
	function missingOf(side) {
		const teamId = Number(payload.teams?.[side]?.id) || 0;
		return lineup.missing.filter((row) => row.team === teamId);
	}
	function saveMissing(side, row, original = null) {
		const teamId = Number(payload.teams?.[side]?.id) || 0;
		const value = {
			player: Number(row.player),
			team: teamId,
			reason: MISSING_REASONS.includes(row.reason) ? row.reason : "injured",
			comment: row.comment || ""
		};
		const at = original ? lineup.missing.indexOf(original) : -1;
		if (at > -1) lineup.missing.splice(at, 1, value);
		else lineup.missing.push(value);
	}
	function removeMissing(row) {
		const at = lineup.missing.indexOf(row);
		if (at > -1) lineup.missing.splice(at, 1);
	}
	function trayOf(side) {
		const inGame = new Set(idsOf("player", side));
		const missing = new Set(missingOf(side).map((row) => String(row.player)));
		return (rosters[side].players || []).map((row) => String(row.id)).filter((id) => !inGame.has(id) && !missing.has(id) && players.has(id));
	}
	function postedPeople() {
		return {
			_sl_players_home: fromZones(lineup.players.home),
			_sl_players_away: fromZones(lineup.players.away),
			_sl_custom_numbers: JSON.stringify(lineup.customNumbers),
			_sl_temp_players: JSON.stringify(lineup.temp.players),
			_sl_staff_home: fromZones(lineup.staff.home),
			_sl_staff_away: fromZones(lineup.staff.away),
			_sl_temp_staffs: JSON.stringify(lineup.temp.staff),
			_sl_officials: fromZones(lineup.officials),
			_sl_temp_officials: JSON.stringify(lineup.temp.officials),
			_sl_missing_players: JSON.stringify(lineup.missing)
		};
	}
	// src/vue/admin-game/pro.js
	/**
	* Game editor, Premium cards (board 7, 0.15.0 Phase 5b.5e-2): Formations, Game Buttons, Premium Options.
	*
	* Starts from the payload's `pro` (Sports_Leagues_Premium_Game::add_editor_payload()) and posts the keys
	* Premium saves: `_sl_game_formation` + jerseys and `_sl_advanced_buttons` on `game/after_save`
	* (save_premium_data()), the scoreboard image and custom code on `game/on_save`, priority through
	* core's game writer. The role lock is not posted: its switch saves at once over REST.
	*/
	var source$1 = payload.pro || null;
	var isPremium$1 = !!source$1;
	/** Lines per team: the "Columns for one Team" Premium setting. */
	var lineCount = Number(source$1?.formationColumns) || 6;
	var buttonOptions = Array.isArray(source$1?.buttonOptions) ? source$1.buttonOptions : [];
	var proUrls = source$1?.urls || {};
	var KITS = [
		"custom_color",
		"color",
		"home",
		"away"
	];
	var uidCounter = 0;
	var nextUid$1 = () => ++uidCounter;
	/** Stored ids as strings: numbers, `temp__N` and `_` (an empty spot). */
	var cleanIds = (list) => (Array.isArray(list) ? list : []).filter((id) => ["string", "number"].includes(typeof id) && "" !== String(id)).map((id) => String(id));
	/**
	* A side's lines as an array of id lists: every line up to the setting, more when the stored data has them.
	*
	* @param {object} stored `{ l1: [ ids ], ... }`.
	* @returns {string[][]}
	*/
	function readLines(stored) {
		const lines = stored && "object" === typeof stored ? stored : {};
		let last = lineCount;
		Object.keys(lines).forEach((key) => {
			const match = /^l(\d+)$/.exec(key);
			if (match) last = Math.max(last, Number(match[1]));
		});
		return Array.from({ length: last }, (unused, index) => cleanIds(lines["l" + (index + 1)]));
	}
	/**
	* The stored formations in order. One with no title and nobody in it is left out: the old app saved an
	* empty formation 1 on every game.
	*/
	function readFormations(stored) {
		if (!stored || "object" !== typeof stored) return [];
		return Object.keys(stored).sort((a, b) => Number(a) - Number(b)).map((key) => stored[key]).filter((item) => item && "object" === typeof item).map((item) => ({
			uid: nextUid$1(),
			title: "string" === typeof item.title ? item.title : "",
			home: readLines(item.home),
			away: readLines(item.away)
		})).filter((item) => item.title || [...item.home, ...item.away].some((line) => line.length));
	}
	function readJersey(stored) {
		return {
			kit: KITS.includes(stored?.kit) ? stored.kit : "",
			jersey: /^#[0-9a-f]{3,6}$/i.test(stored?.color?.jersey || "") ? stored.color.jersey : "",
			number: /^#[0-9a-f]{3,6}$/i.test(stored?.color?.number || "") ? stored.color.number : ""
		};
	}
	/** An empty formation with every line. */
	var emptyFormation = () => ({
		uid: nextUid$1(),
		title: "",
		home: Array.from({ length: lineCount }, () => []),
		away: Array.from({ length: lineCount }, () => [])
	});
	/** Formation 1 always shows (owner): an empty one when none is stored. Left empty, it isn't saved. */
	function withFirst(formations) {
		return formations.length ? formations : [emptyFormation()];
	}
	var pro = (0, vue.reactive)({
		priority: String(Number(source$1?.priority) || 0),
		scoreboard: {
			url: source$1?.scoreboardImage?.url || "",
			id: Number(source$1?.scoreboardImage?.id) || 0
		},
		customCode: source$1?.customCode || "",
		formations: withFirst(readFormations(source$1?.formation)),
		jerseys: {
			home: readJersey(source$1?.jerseys?.home),
			away: readJersey(source$1?.jerseys?.away)
		},
		buttons: (Array.isArray(source$1?.buttons) ? source$1.buttons : []).filter((button) => Number(button?.id)).map((button) => ({
			id: Number(button.id),
			url: "string" === typeof button.url ? button.url : ""
		}))
	});
	/** Not in `pro`: the switch saves over REST, so it never marks the page unsaved. */
	var roleLock = (0, vue.ref)(!!source$1?.roleLock);
	var hasRoleUsers = !!source$1?.roleUsers;
	var lockRest = source$1?.rest || {};
	function addFormation() {
		pro.formations.push(emptyFormation());
	}
	/** Formation 1 stays: only one past it can be removed. */
	function removeFormation(index) {
		if (pro.formations.length > 1) pro.formations.splice(index, 1);
	}
	/** Ids placed in a formation for one side (empty spots left out). */
	function placedIds(formation, side) {
		return formation[side].flat().filter((id) => "_" !== id);
	}
	/** Lineup players of a side not yet in this formation, in lineup order. */
	function unplaced(formation, side) {
		const placed = new Set(placedIds(formation, side));
		return idsOf("player", side).map(String).filter((id) => !placed.has(id) && personOf("player", id));
	}
	/** A placed player who is no longer in the side's Lineups (a deleted one included). */
	function notInLineup(side, id) {
		return "_" !== id && !idsOf("player", side).map(String).includes(String(id));
	}
	function filledFormations() {
		return pro.formations.filter((formation) => placedIds(formation, "home").length || placedIds(formation, "away").length).length;
	}
	/** `_sl_game_formation`: `{ "1": { title, home: { l1: [ ids ] }, away: { ... } } }`; `{}` deletes it. */
	function postedFormation() {
		const output = {};
		const toIds = (line) => line.map((id) => /^\d+$/.test(id) ? Number(id) : id);
		const toObj = (lines) => Object.fromEntries(lines.map((line, index) => ["l" + (index + 1), toIds(line)]));
		pro.formations.forEach((formation, index) => {
			output[index + 1] = {
				title: formation.title.trim(),
				home: toObj(formation.home),
				away: toObj(formation.away)
			};
		});
		return JSON.stringify(output);
	}
	var buttonById = (id) => buttonOptions.find((button) => Number(button.id) === Number(id)) || null;
	/** Only an `<a>` button takes a link per game. */
	var buttonTakesUrl = (id) => "a" === (buttonById(id)?.tag || "a");
	function availableButtons() {
		const used = new Set(pro.buttons.map((button) => Number(button.id)));
		return buttonOptions.filter((button) => !used.has(Number(button.id)));
	}
	/** The scoreboard image or custom code set ( Text and Media's Premium tabs ). */
	function proMediaFilled() {
		return isPremium$1 && (!!pro.scoreboard.url || !!pro.customCode.trim());
	}
	function postedPro() {
		if (!isPremium$1) return {};
		const posted = {
			_sl_game_priority: pro.priority,
			_sl_game_scoreboard_image: pro.scoreboard.url,
			_sl_game_scoreboard_image_id: pro.scoreboard.url && pro.scoreboard.id ? String(pro.scoreboard.id) : "",
			_sl_pro_custom_code: pro.customCode,
			_sl_game_formation: postedFormation(),
			_sl_advanced_buttons: pro.buttons.length ? JSON.stringify(pro.buttons) : ""
		};
		["home", "away"].forEach((side) => {
			const jersey = pro.jerseys[side];
			posted["_sl_" + side + "_team_jersey"] = jersey.kit;
			posted["_sl_" + side + "_jersey_color"] = "custom_color" === jersey.kit ? JSON.stringify({
				jersey: jersey.jersey,
				number: jersey.number
			}) : "";
		});
		return posted;
	}
	// src/vue/admin-game/components/GameDetails.vue
	var _hoisted_1$28 = { class: "sl-te-card" };
	var _hoisted_2$27 = { class: "sl-te-ch" };
	var _hoisted_3$25 = { class: "sl-te-ci" };
	var _hoisted_4$24 = { class: "sl-te-split" };
	var _hoisted_5$22 = { class: "sl-te-split-l" };
	var _hoisted_6$21 = { class: "sl-te-st-t" };
	var _hoisted_7$21 = { class: "sl-te-st-d" };
	var _hoisted_8$21 = { class: "sl-te-fields" };
	var _hoisted_9$20 = { class: "sl-te-frow" };
	var _hoisted_10$19 = { class: "sl-te-f" };
	var _hoisted_11$18 = {
		class: "sl-te-lab",
		for: "sl-ge-date"
	};
	var _hoisted_12$17 = { class: "sl-te-f" };
	var _hoisted_13$17 = {
		class: "sl-te-lab",
		for: "sl-ge-time"
	};
	var _hoisted_14$17 = { class: "sl-te-frow" };
	var _hoisted_15$15 = { class: "sl-te-f sl-te-w320" };
	var _hoisted_16$15 = {
		id: "sl-ge-venue-l",
		class: "sl-te-lab"
	};
	var _hoisted_17$13 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_18$13 = { class: "sl-te-f" };
	var _hoisted_19$12 = {
		class: "sl-te-lab",
		for: "sl-ge-att"
	};
	var _hoisted_20$12 = { class: "sl-te-split" };
	var _hoisted_21$12 = { class: "sl-te-split-l" };
	var _hoisted_22$10 = { class: "sl-te-st-t" };
	var _hoisted_23$10 = { class: "sl-te-st-d" };
	var _hoisted_24$9 = { class: "sl-te-fields" };
	var _hoisted_25$9 = { class: "sl-te-frow" };
	var _hoisted_26$9 = { class: "sl-te-f" };
	var _hoisted_27$9 = {
		class: "sl-te-lab",
		for: "sl-ge-gd"
	};
	var _hoisted_28$9 = { class: "sl-te-f" };
	var _hoisted_29$8 = {
		class: "sl-te-lab",
		for: "sl-ge-gn"
	};
	var _hoisted_30$8 = { class: "sl-te-f" };
	var _hoisted_31$8 = {
		class: "sl-te-lab",
		for: "sl-ge-agg"
	};
	var _hoisted_32$7 = { class: "sl-te-hint" };
	var _hoisted_33$7 = { class: "sl-te-split" };
	var _hoisted_34$7 = { class: "sl-te-split-l" };
	var _hoisted_35$7 = { class: "sl-te-st-t" };
	var _hoisted_36$7 = { class: "sl-te-st-d" };
	var _hoisted_37$7 = { class: "sl-te-fields" };
	var _hoisted_38$7 = ["aria-label"];
	var _hoisted_39$7 = ["data-label"];
	var _hoisted_40$6 = [
		"value",
		"checked",
		"onChange"
	];
	var _hoisted_41$6 = {
		key: 0,
		class: "sl-te-split"
	};
	var _hoisted_42$6 = { class: "sl-te-split-l" };
	var _hoisted_43$6 = { class: "sl-te-st-t" };
	var _hoisted_44$6 = { class: "sl-te-badge is-info" };
	var _hoisted_45$5 = { class: "sl-te-st-d" };
	var _hoisted_46$5 = { class: "sl-te-fields" };
	var _hoisted_47$5 = { class: "sl-te-f" };
	var _hoisted_48$5 = {
		class: "screen-reader-text",
		for: "sl-ge-priority"
	};
	var _hoisted_49$5 = { value: "0" };
	var _hoisted_50$5 = ["value"];
	var _hoisted_51$5 = { value: "5" };
	var _hoisted_52$5 = { class: "sl-te-split" };
	var _hoisted_53$5 = { class: "sl-te-split-l" };
	var _hoisted_54$5 = { class: "sl-te-st-t" };
	var _hoisted_55$5 = { class: "sl-te-st-d" };
	var _hoisted_56$5 = { class: "sl-te-fields" };
	var _hoisted_57$4 = { class: "sl-ge-check" };
	var _sfc_main$29 = {
		__name: "GameDetails",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			const props = __props;
			const details = payload.details || {};
			const venues = payload.lookups?.venues || [];
			const venue = (0, vue.computed)({
				get: () => venues.find((option) => option.id === state.venueId) || null,
				set: (option) => {
					state.venueId = option ? option.id : 0;
				}
			});
			const defaultVenue = venues.find((option) => option.id === Number(details.venueDefault)) || null;
			const typeOptions = [{
				value: "official",
				label: props.s.official
			}, {
				value: "friendly",
				label: props.s.friendly
			}];
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$28, [
					(0, vue.createElementVNode)("div", _hoisted_2$27, [(0, vue.createElementVNode)("span", _hoisted_3$25, [(0, vue.createVNode)(_sfc_main$32, {
						name: "game",
						size: 20
					})]), (0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.details), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_4$24, [(0, vue.createElementVNode)("div", _hoisted_5$22, [(0, vue.createElementVNode)("span", _hoisted_6$21, (0, vue.toDisplayString)(__props.s.dateAndPlace), 1), (0, vue.createElementVNode)("span", _hoisted_7$21, (0, vue.toDisplayString)(__props.s.kickoffZone((0, vue.unref)(details).timezone || "UTC")), 1)]), (0, vue.createElementVNode)("div", _hoisted_8$21, [(0, vue.createElementVNode)("div", _hoisted_9$20, [(0, vue.createElementVNode)("div", _hoisted_10$19, [(0, vue.createElementVNode)("label", _hoisted_11$18, (0, vue.toDisplayString)(__props.s.date), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-ge-date",
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(state).date = $event),
						type: "date",
						class: "sl-te-w170"
					}, null, 512), [[vue.vModelText, (0, vue.unref)(state).date]])]), (0, vue.createElementVNode)("div", _hoisted_12$17, [(0, vue.createElementVNode)("label", _hoisted_13$17, (0, vue.toDisplayString)(__props.s.time), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-ge-time",
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (0, vue.unref)(state).time = $event),
						type: "time",
						step: "60",
						class: "sl-te-w120"
					}, null, 512), [[vue.vModelText, (0, vue.unref)(state).time]])])]), (0, vue.createElementVNode)("div", _hoisted_14$17, [(0, vue.createElementVNode)("div", _hoisted_15$15, [
						(0, vue.createElementVNode)("span", _hoisted_16$15, (0, vue.toDisplayString)(__props.s.venue), 1),
						(0, vue.createVNode)((0, vue.unref)(script), {
							modelValue: venue.value,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => venue.value = $event),
							options: (0, vue.unref)(venues),
							"track-by": "id",
							label: "title",
							placeholder: __props.s.noVenue,
							"show-labels": false,
							"aria-labelledby": "sl-ge-venue-l"
						}, {
							noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noResult), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"placeholder"
						]),
						(0, vue.unref)(defaultVenue) && (0, vue.unref)(defaultVenue).id === (0, vue.unref)(state).venueId ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_17$13, (0, vue.toDisplayString)(__props.s.homeVenue), 1)) : (0, vue.unref)(defaultVenue) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 1,
							type: "button",
							class: "button-link sl-ge-hint-a",
							onClick: _cache[3] || (_cache[3] = ($event) => (0, vue.unref)(state).venueId = (0, vue.unref)(defaultVenue).id)
						}, (0, vue.toDisplayString)(__props.s.useHomeVenue((0, vue.unref)(defaultVenue).title)), 1)) : (0, vue.createCommentVNode)("", true)
					]), (0, vue.createElementVNode)("div", _hoisted_18$13, [(0, vue.createElementVNode)("label", _hoisted_19$12, (0, vue.toDisplayString)(__props.s.attendance), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-ge-att",
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(state).attendance = $event),
						type: "text",
						inputmode: "numeric",
						class: "sl-te-w120"
					}, null, 512), [[vue.vModelText, (0, vue.unref)(state).attendance]])])])])]),
					(0, vue.createElementVNode)("div", _hoisted_20$12, [(0, vue.createElementVNode)("div", _hoisted_21$12, [(0, vue.createElementVNode)("span", _hoisted_22$10, (0, vue.toDisplayString)(__props.s.numbers), 1), (0, vue.createElementVNode)("span", _hoisted_23$10, (0, vue.toDisplayString)(__props.s.numbersDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_24$9, [(0, vue.createElementVNode)("div", _hoisted_25$9, [(0, vue.createElementVNode)("div", _hoisted_26$9, [(0, vue.createElementVNode)("label", _hoisted_27$9, (0, vue.toDisplayString)(__props.s.gameDayLabel), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-ge-gd",
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => (0, vue.unref)(state).gameday = $event),
						type: "text",
						inputmode: "numeric",
						class: "sl-te-w80"
					}, null, 512), [[vue.vModelText, (0, vue.unref)(state).gameday]])]), (0, vue.createElementVNode)("div", _hoisted_28$9, [(0, vue.createElementVNode)("label", _hoisted_29$8, (0, vue.toDisplayString)(__props.s.gameNumber), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						id: "sl-ge-gn",
						"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => (0, vue.unref)(state).gameNumber = $event),
						type: "text",
						class: "sl-te-w120"
					}, null, 512), [[vue.vModelText, (0, vue.unref)(state).gameNumber]])])]), (0, vue.createElementVNode)("div", _hoisted_30$8, [
						(0, vue.createElementVNode)("label", _hoisted_31$8, (0, vue.toDisplayString)(__props.s.aggText), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-ge-agg",
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => (0, vue.unref)(state).aggtext = $event),
							type: "text",
							class: "sl-te-w320"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(state).aggtext]]),
						(0, vue.createElementVNode)("span", _hoisted_32$7, (0, vue.toDisplayString)(__props.s.aggTextHint), 1)
					])])]),
					(0, vue.createElementVNode)("div", _hoisted_33$7, [(0, vue.createElementVNode)("div", _hoisted_34$7, [(0, vue.createElementVNode)("span", _hoisted_35$7, (0, vue.toDisplayString)(__props.s.gameType), 1), (0, vue.createElementVNode)("span", _hoisted_36$7, (0, vue.toDisplayString)(__props.s.gameTypeDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_37$7, [(0, vue.createElementVNode)("div", {
						class: "sl-tgc sl-te-tgc",
						role: "radiogroup",
						"aria-label": __props.s.gameType
					}, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(typeOptions, (option) => {
						return (0, vue.createElementVNode)("label", {
							key: option.value,
							class: "sl-tgc__plain",
							"data-label": option.label
						}, [(0, vue.createElementVNode)("input", {
							type: "radio",
							name: "sl-ge-ui-type",
							value: option.value,
							checked: (0, vue.unref)(state).gameType === option.value,
							onChange: ($event) => (0, vue.unref)(state).gameType = option.value
						}, null, 40, _hoisted_40$6), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)], 8, _hoisted_39$7);
					}), 64))], 8, _hoisted_38$7)])]),
					(0, vue.unref)(isPremium$1) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_41$6, [(0, vue.createElementVNode)("div", _hoisted_42$6, [(0, vue.createElementVNode)("span", _hoisted_43$6, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.priority) + " ", 1), (0, vue.createElementVNode)("span", _hoisted_44$6, (0, vue.toDisplayString)(__props.s.pro), 1)]), (0, vue.createElementVNode)("span", _hoisted_45$5, (0, vue.toDisplayString)(__props.s.priorityDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_46$5, [(0, vue.createElementVNode)("div", _hoisted_47$5, [(0, vue.createElementVNode)("label", _hoisted_48$5, (0, vue.toDisplayString)(__props.s.priority), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
						id: "sl-ge-priority",
						"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => (0, vue.unref)(pro).priority = $event),
						class: "sl-ge-w160"
					}, [
						(0, vue.createElementVNode)("option", _hoisted_49$5, (0, vue.toDisplayString)(__props.s.priorityNone), 1),
						((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(4, (n) => {
							return (0, vue.createElementVNode)("option", {
								key: n,
								value: String(n)
							}, (0, vue.toDisplayString)(n), 9, _hoisted_50$5);
						}), 64)),
						(0, vue.createElementVNode)("option", _hoisted_51$5, (0, vue.toDisplayString)(__props.s.priorityHighest), 1)
					], 512), [[vue.vModelSelect, (0, vue.unref)(pro).priority]])])])])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_52$5, [(0, vue.createElementVNode)("div", _hoisted_53$5, [(0, vue.createElementVNode)("span", _hoisted_54$5, (0, vue.toDisplayString)(__props.s.gamePage), 1), (0, vue.createElementVNode)("span", _hoisted_55$5, (0, vue.toDisplayString)((0, vue.unref)(isPremium$1) ? __props.s.gamePageDescPro : __props.s.gamePageDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_56$5, [(0, vue.createElementVNode)("label", _hoisted_57$4, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
						"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => (0, vue.unref)(state).commentsOpen = $event),
						type: "checkbox",
						name: "comment_status",
						value: "open"
					}, null, 512), [[vue.vModelCheckbox, (0, vue.unref)(state).commentsOpen]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.allowComments), 1)])])])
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
	// src/vue/components/AppFlag.vue
	var _hoisted_1$27 = ["width", "height"];
	var _hoisted_2$26 = ["href"];
	var _sfc_main$28 = {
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
				}, [(0, vue.createElementVNode)("use", { href: href.value }, null, 8, _hoisted_2$26)], 8, _hoisted_1$27)) : (0, vue.createCommentVNode)("", true);
			};
		}
	};
	// src/vue/helpers/personAvatar.js
	/**
	* Person helpers shared by the team and game editors (0.15.0): initials, team-colour avatars, search folding.
	*/
	function initials(name) {
		return String(name || "").split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
	}
	/**
	* Avatar colours for a team's people: the team colour, with the text colour that reads on it.
	*
	* @param {string} hex Team colour (#rrggbb) or ''.
	* @returns {Object|null} Inline style, or null for the neutral avatar.
	*/
	function teamAvatarStyle(hex) {
		const match = /^#([0-9a-f]{6})$/i.exec(hex || "");
		if (!match) return null;
		const channel = (index) => {
			const value = parseInt(match[1].substr(index * 2, 2), 16) / 255;
			return value <= .04045 ? value / 12.92 : Math.pow((value + .055) / 1.055, 2.4);
		};
		const luminance = .2126 * channel(0) + .7152 * channel(1) + .0722 * channel(2);
		return {
			background: hex,
			color: 1.05 / (luminance + .05) >= (luminance + .05) / .063 ? "#ffffff" : "#1e1e1e"
		};
	}
	function fold(text) {
		return String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
	}
	// src/vue/admin-tournament/components/TrDialog.vue
	var _hoisted_1$26 = { class: "sl-tr-dlg-h" };
	var _hoisted_2$25 = ["aria-label"];
	var _hoisted_3$24 = { class: "sl-tr-dlg-b" };
	var _hoisted_4$23 = { class: "sl-tr-dlg-f" };
	var _sfc_main$27 = {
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
					(0, vue.createElementVNode)("div", _hoisted_1$26, [(0, vue.createElementVNode)("h2", { id: titleId }, (0, vue.toDisplayString)(__props.title), 1), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-te-ib",
						"aria-label": __props.closeLabel,
						onClick: close
					}, [..._cache[0] || (_cache[0] = [(0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-no-alt",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_2$25)]),
					(0, vue.createElementVNode)("div", _hoisted_3$24, [(0, vue.renderSlot)(_ctx.$slots, "default")]),
					(0, vue.createElementVNode)("div", _hoisted_4$23, [(0, vue.renderSlot)(_ctx.$slots, "foot", { close })])
				], 544);
			};
		}
	};
	// src/vue/admin-game/components/AddPeopleDialog.vue
	var _hoisted_1$25 = { class: "sl-ge-dlg-search" };
	var _hoisted_2$24 = ["for"];
	var _hoisted_3$23 = ["id", "placeholder"];
	var _hoisted_4$22 = ["aria-label"];
	var _hoisted_5$21 = ["data-label"];
	var _hoisted_6$20 = [
		"name",
		"value",
		"checked",
		"onChange"
	];
	var _hoisted_7$20 = {
		key: 1,
		class: "sl-ge-dlg-list"
	};
	var _hoisted_8$20 = [
		"checked",
		"disabled",
		"onChange"
	];
	var _hoisted_9$19 = { class: "sl-ge-dlg-n" };
	var _hoisted_10$18 = ["title"];
	var _hoisted_11$17 = {
		key: 1,
		class: "sl-te-av is-md"
	};
	var _hoisted_12$16 = ["src"];
	var _hoisted_13$16 = {
		key: 2,
		class: "sl-te-av is-md"
	};
	var _hoisted_14$16 = { class: "sl-te-pnm" };
	var _hoisted_15$14 = { class: "sl-ge-dlg-m" };
	var _hoisted_16$14 = {
		key: 2,
		class: "sl-ge-empty-l"
	};
	var _hoisted_17$12 = {
		key: 3,
		class: "sl-ge-empty-l"
	};
	var _hoisted_18$12 = ["open"];
	var _hoisted_19$11 = { class: "sl-ge-dlg-tf" };
	var _hoisted_20$11 = { class: "sl-te-f" };
	var _hoisted_21$11 = ["for"];
	var _hoisted_22$9 = ["id", "onKeydown"];
	var _hoisted_23$9 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_24$8 = ["for"];
	var _hoisted_25$8 = ["id"];
	var _hoisted_26$8 = ["value"];
	var _hoisted_27$8 = {
		key: 1,
		class: "sl-te-f"
	};
	var _hoisted_28$8 = ["for"];
	var _hoisted_29$7 = ["id", "onKeydown"];
	var _hoisted_30$7 = { class: "sl-te-f" };
	var _hoisted_31$7 = ["for"];
	var _hoisted_32$6 = ["id"];
	var _hoisted_33$6 = ["value"];
	var _hoisted_34$6 = { class: "sl-te-hint" };
	var _hoisted_35$6 = {
		key: 0,
		class: "sl-ge-dlg-zone"
	};
	var _hoisted_36$6 = ["for"];
	var _hoisted_37$6 = ["id"];
	var _hoisted_38$6 = ["value"];
	var _hoisted_39$6 = ["disabled"];
	var LIMIT = 60;
	var _sfc_main$26 = {
		__name: "AddPeopleDialog",
		props: {
			s: {
				type: Object,
				required: true
			},
			open: {
				type: Boolean,
				default: false
			},
			kind: {
				type: String,
				required: true
			},
			side: {
				type: String,
				default: ""
			}
		},
		emits: ["close", "added"],
		setup(__props, { emit: __emit }) {
			/**
			* Add people to the game (board 7b "Add Players"): search, a source toggle, a checklist (people already
			* in the game greyed), a temporary person who isn't in the database, and the group to add to.
			*/
			const props = __props;
			const emit = __emit;
			const s = props.s;
			const idBase = "sl-ge-add-" + props.kind + (props.side ? "-" + props.side : "");
			const positions = payload.lookups?.positions || [];
			const countries = payload.lookups?.countries || [];
			const teamId = Number(payload.teams?.[props.side]?.id) || 0;
			const teamName = payload.teams?.[props.side]?.title || "";
			const teams = new Map((payload.lookups?.teams || []).map((team) => [Number(team.id), team]));
			const query = (0, vue.ref)("");
			const source = (0, vue.ref)("");
			const zone = (0, vue.ref)("");
			const tempOpen = (0, vue.ref)(false);
			const picked = (0, vue.reactive)(/* @__PURE__ */ new Set());
			const temp = (0, vue.reactive)({
				title: "",
				position: "",
				job: "",
				country: ""
			});
			const searchInput = (0, vue.ref)(null);
			const pool = {
				player: players,
				staff,
				official: officials
			}[props.kind];
			const rosterIds = (0, vue.computed)(() => {
				if ("player" === props.kind) return (rosters[props.side]?.players || []).map((row) => String(row.id)).filter((id) => pool.has(id));
				return "staff" === props.kind ? (rosters[props.side]?.staff || []).map(String).filter((id) => pool.has(id)) : [];
			});
			const teamIds = (0, vue.computed)(() => "official" === props.kind ? [] : [...pool.values()].filter((item) => Number(item.teamId) === teamId).map((item) => String(item.id)));
			const sources = (0, vue.computed)(() => {
				if ("official" === props.kind) return [];
				const isPlayer = "player" === props.kind;
				return [
					{
						value: "roster",
						label: isPlayer ? s.seasonRoster(rosterIds.value.length) : s.seasonStaff(rosterIds.value.length)
					},
					{
						value: "team",
						label: isPlayer ? s.teamPlayers(teamIds.value.length) : s.teamStaff(teamIds.value.length)
					},
					{
						value: "all",
						label: isPlayer ? s.allPlayers : s.allStaff
					}
				];
			});
			const taken = (0, vue.computed)(() => {
				const ids = new Set(idsOf(props.kind, props.side));
				if ("player" === props.kind) missingOf(props.side).forEach((row) => ids.add(String(row.player)));
				return ids;
			});
			const missingIds = (0, vue.computed)(() => new Set("player" === props.kind ? missingOf(props.side).map((row) => String(row.player)) : []));
			const needsQuery = (0, vue.computed)(() => ("official" === props.kind || "all" === source.value) && pool.size > LIMIT && "" === query.value.trim());
			function metaOf(item) {
				if ("player" === props.kind) {
					const team = Number(item.teamId) !== teamId ? teams.get(Number(item.teamId)) : null;
					return team ? team.abbr || team.title : "";
				}
				if ("staff" === props.kind) return item.job || "";
				return groupName("official", item.group) || item.group || "";
			}
			const matches = (0, vue.computed)(() => {
				if (needsQuery.value) return [];
				const ids = "roster" === source.value ? rosterIds.value : "team" === source.value ? teamIds.value : [...pool.keys()];
				const needle = fold(query.value.trim());
				return ids.filter((id) => {
					if (!needle) return true;
					return fold(pool.get(id)?.name).includes(needle) || "player" === props.kind && rosterNumber(props.side, id) === query.value.trim();
				});
			});
			const rows = (0, vue.computed)(() => matches.value.slice(0, LIMIT).map((id) => {
				const item = pool.get(id);
				return {
					id,
					name: item.name,
					photo: item.photo || "",
					ini: initials(item.name),
					tile: "player" === props.kind ? tileOf(props.side, id) : null,
					number: "player" === props.kind ? rosterNumber(props.side, id) : "",
					meta: metaOf(item),
					taken: taken.value.has(id),
					takenText: missingIds.value.has(id) ? s.missing : s.inTheGame
				};
			}));
			const more = (0, vue.computed)(() => Math.max(0, matches.value.length - LIMIT));
			function toggle(id) {
				if (picked.has(id)) picked.delete(id);
				else picked.add(id);
			}
			const zoneOptions = (0, vue.computed)(() => [{
				key: "",
				label: s.noGroup
			}, ...groups[props.kind].map((group) => ({
				key: String(group.id),
				label: group.name || group.id
			}))].filter((option, index, list) => list.length > 1 || option.key));
			const tempTitle = (0, vue.computed)(() => temp.title.trim());
			const count = (0, vue.computed)(() => picked.size + (tempTitle.value ? 1 : 0));
			const title = (0, vue.computed)(() => {
				if ("official" === props.kind) return s.addOfficials;
				return "staff" === props.kind ? s.addStaffTo(teamName) : s.addPlayersTo(teamName);
			});
			const tempSummary = (0, vue.computed)(() => ({
				player: s.tempPlayerSummary,
				staff: s.tempStaffSummary,
				official: s.tempOfficialSummary
			})[props.kind]);
			const submitLabel = (0, vue.computed)(() => {
				const n = count.value;
				if ("player" === props.kind) return n ? s.addPlayersN(n, groups.player.length ? groupName("player", zone.value) || s.noGroup : "") : s.addPlayers;
				if ("staff" === props.kind) return n ? s.addStaffN(n) : s.addStaff;
				return n ? s.addOfficialsN(n) : s.addOfficials;
			});
			function submit() {
				if (!count.value) return;
				const ids = [...picked];
				if ("player" === props.kind) addPlayers(props.side, ids, zone.value);
				else ids.forEach((id) => placeIn(props.kind, props.side, id, zone.value));
				if (tempTitle.value) addTemp(props.kind, props.side, {
					title: tempTitle.value,
					position: temp.position,
					job: temp.job.trim(),
					group: temp.job.trim(),
					country: temp.country
				}, zone.value);
				emit("added", count.value);
				emit("close");
			}
			(0, vue.watch)(() => props.open, (isOpen) => {
				if (!isOpen) return;
				picked.clear();
				query.value = "";
				tempOpen.value = false;
				Object.assign(temp, {
					title: "",
					position: "",
					job: "",
					country: ""
				});
				zone.value = defaultZone(props.kind);
				source.value = rosterIds.value.length ? "roster" : teamIds.value.length ? "team" : "all";
				(0, vue.nextTick)(() => searchInput.value?.focus());
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$27, {
					class: "sl-ge-dlg",
					open: __props.open,
					title: title.value,
					"close-label": (0, vue.unref)(s).close,
					onClose: _cache[9] || (_cache[9] = ($event) => _ctx.$emit("close"))
				}, {
					foot: (0, vue.withCtx)(() => [
						zoneOptions.value.length > 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_35$6, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: idBase + "-z"
						}, (0, vue.toDisplayString)((0, vue.unref)(s).addTo), 9, _hoisted_36$6), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: idBase + "-z",
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => zone.value = $event)
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(zoneOptions.value, (option) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: option.key,
								value: option.key
							}, (0, vue.toDisplayString)(option.label), 9, _hoisted_38$6);
						}), 128))], 8, _hoisted_37$6), [[vue.vModelSelect, zone.value]])])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: _cache[8] || (_cache[8] = ($event) => _ctx.$emit("close"))
						}, (0, vue.toDisplayString)((0, vue.unref)(s).cancel), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							disabled: !count.value,
							onClick: submit
						}, (0, vue.toDisplayString)(submitLabel.value), 9, _hoisted_39$6)
					]),
					default: (0, vue.withCtx)(() => [
						(0, vue.createElementVNode)("div", _hoisted_1$25, [(0, vue.createElementVNode)("label", {
							class: "screen-reader-text",
							for: idBase + "-q"
						}, (0, vue.toDisplayString)("player" === __props.kind ? (0, vue.unref)(s).searchNameNumber : (0, vue.unref)(s).searchName), 9, _hoisted_2$24), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: idBase + "-q",
							ref_key: "searchInput",
							ref: searchInput,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => query.value = $event),
							type: "search",
							placeholder: "player" === __props.kind ? (0, vue.unref)(s).searchNameNumber : (0, vue.unref)(s).searchName,
							onKeydown: _cache[1] || (_cache[1] = (0, vue.withKeys)((0, vue.withModifiers)(() => {}, ["prevent"]), ["enter"]))
						}, null, 40, _hoisted_3$23), [[vue.vModelText, query.value]])]),
						sources.value.length > 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 0,
							class: "sl-tgc sl-ge-dlg-src",
							role: "radiogroup",
							"aria-label": (0, vue.unref)(s).show
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(sources.value, (option) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
								key: option.value,
								class: "sl-tgc__plain",
								"data-label": option.label
							}, [(0, vue.createElementVNode)("input", {
								type: "radio",
								name: idBase + "-src",
								value: option.value,
								checked: source.value === option.value,
								onChange: ($event) => source.value = option.value
							}, null, 40, _hoisted_6$20), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)], 8, _hoisted_5$21);
						}), 128))], 8, _hoisted_4$22)) : (0, vue.createCommentVNode)("", true),
						rows.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_7$20, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (row) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
								key: row.id,
								class: (0, vue.normalizeClass)(["sl-ge-dlg-r", {
									"is-on": picked.has(row.id),
									"is-in": row.taken
								}])
							}, [
								(0, vue.createElementVNode)("input", {
									type: "checkbox",
									checked: row.taken || picked.has(row.id),
									disabled: row.taken,
									onChange: ($event) => toggle(row.id)
								}, null, 40, _hoisted_8$20),
								(0, vue.createElementVNode)("span", _hoisted_9$19, (0, vue.toDisplayString)(row.number), 1),
								row.tile ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
									key: 0,
									class: (0, vue.normalizeClass)(["sl-pos-tile", row.tile.cls]),
									title: row.tile.title
								}, (0, vue.toDisplayString)(row.tile.label), 11, _hoisted_10$18)) : row.photo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_11$17, [(0, vue.createElementVNode)("img", {
									src: row.photo,
									alt: ""
								}, null, 8, _hoisted_12$16)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_13$16, (0, vue.toDisplayString)(row.ini), 1)),
								(0, vue.createElementVNode)("span", _hoisted_14$16, (0, vue.toDisplayString)(row.name), 1),
								(0, vue.createElementVNode)("span", _hoisted_15$14, (0, vue.toDisplayString)(row.taken ? row.takenText : row.meta), 1)
							], 2);
						}), 128))])) : (0, vue.createCommentVNode)("", true),
						!rows.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_16$14, (0, vue.toDisplayString)(needsQuery.value ? (0, vue.unref)(s).typeToSearch : (0, vue.unref)(s).noResult), 1)) : more.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_17$12, (0, vue.toDisplayString)((0, vue.unref)(s).moreMatches(more.value)), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("details", {
							class: "sl-te-det sl-ge-dlg-temp",
							open: tempOpen.value,
							onToggle: _cache[6] || (_cache[6] = ($event) => tempOpen.value = $event.target.open)
						}, [
							(0, vue.createElementVNode)("summary", null, (0, vue.toDisplayString)(tempSummary.value), 1),
							(0, vue.createElementVNode)("div", _hoisted_19$11, [
								(0, vue.createElementVNode)("div", _hoisted_20$11, [(0, vue.createElementVNode)("label", {
									class: "sl-te-lab",
									for: idBase + "-tn"
								}, (0, vue.toDisplayString)((0, vue.unref)(s).name), 9, _hoisted_21$11), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									id: idBase + "-tn",
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => temp.title = $event),
									type: "text",
									onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(submit, ["prevent"]), ["enter"])
								}, null, 40, _hoisted_22$9), [[vue.vModelText, temp.title]])]),
								"player" === __props.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_23$9, [(0, vue.createElementVNode)("label", {
									class: "sl-te-lab",
									for: idBase + "-tp"
								}, (0, vue.toDisplayString)((0, vue.unref)(s).position), 9, _hoisted_24$8), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
									id: idBase + "-tp",
									"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => temp.position = $event)
								}, [_cache[10] || (_cache[10] = (0, vue.createElementVNode)("option", { value: "" }, "—", -1)), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(positions), (position) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
										key: position.id,
										value: position.id
									}, (0, vue.toDisplayString)(position.name || position.id), 9, _hoisted_26$8);
								}), 128))], 8, _hoisted_25$8), [[vue.vModelSelect, temp.position]])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_27$8, [(0, vue.createElementVNode)("label", {
									class: "sl-te-lab",
									for: idBase + "-tj"
								}, (0, vue.toDisplayString)("staff" === __props.kind ? (0, vue.unref)(s).job : (0, vue.unref)(s).role), 9, _hoisted_28$8), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									id: idBase + "-tj",
									"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => temp.job = $event),
									type: "text",
									onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(submit, ["prevent"]), ["enter"])
								}, null, 40, _hoisted_29$7), [[vue.vModelText, temp.job]])])),
								(0, vue.createElementVNode)("div", _hoisted_30$7, [(0, vue.createElementVNode)("label", {
									class: "sl-te-lab",
									for: idBase + "-tc"
								}, (0, vue.toDisplayString)((0, vue.unref)(s).nationality), 9, _hoisted_31$7), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
									id: idBase + "-tc",
									"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => temp.country = $event)
								}, [_cache[11] || (_cache[11] = (0, vue.createElementVNode)("option", { value: "" }, "—", -1)), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(countries), (country) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
										key: country.code,
										value: country.code
									}, (0, vue.toDisplayString)(country.name), 9, _hoisted_33$6);
								}), 128))], 8, _hoisted_32$6), [[vue.vModelSelect, temp.country]])])
							]),
							(0, vue.createElementVNode)("p", _hoisted_34$6, (0, vue.toDisplayString)((0, vue.unref)(s).tempNote), 1)
						], 40, _hoisted_18$12)
					]),
					_: 1
				}, 8, [
					"open",
					"title",
					"close-label"
				]);
			};
		}
	};
	// src/vue/admin-game/components/MissingDialog.vue
	var _hoisted_1$24 = { class: "sl-te-fields" };
	var _hoisted_2$23 = { class: "sl-te-f" };
	var _hoisted_3$22 = ["id"];
	var _hoisted_4$21 = { class: "sl-ge-mo" };
	var _hoisted_5$20 = { class: "sl-ge-dlg-n" };
	var _hoisted_6$19 = ["title"];
	var _hoisted_7$19 = { class: "sl-ge-dlg-m" };
	var _hoisted_8$19 = { class: "sl-te-f" };
	var _hoisted_9$18 = ["id"];
	var _hoisted_10$17 = ["aria-labelledby"];
	var _hoisted_11$16 = ["data-label"];
	var _hoisted_12$15 = [
		"name",
		"value",
		"checked",
		"onChange"
	];
	var _hoisted_13$15 = { class: "sl-te-f" };
	var _hoisted_14$15 = ["for"];
	var _hoisted_15$13 = ["id", "onKeydown"];
	var _hoisted_16$13 = ["disabled"];
	var _sfc_main$25 = {
		__name: "MissingDialog",
		props: {
			s: {
				type: Object,
				required: true
			},
			open: {
				type: Boolean,
				default: false
			},
			side: {
				type: String,
				required: true
			},
			row: {
				type: Object,
				default: null
			}
		},
		emits: ["close"],
		setup(__props, { emit: __emit }) {
			/**
			* Add or edit a missing player (board 7b "Missing Player"): who, why, and a note.
			* Picks list the season roster first, then the team's other players, then everyone else.
			*/
			const props = __props;
			const emit = __emit;
			const s = props.s;
			const idBase = "sl-ge-miss-" + props.side;
			const teamId = Number(payload.teams?.[props.side]?.id) || 0;
			const teamName = payload.teams?.[props.side]?.title || "";
			const player = (0, vue.ref)(null);
			const form = (0, vue.reactive)({
				reason: "injured",
				comment: ""
			});
			const editing = (0, vue.computed)(() => !!props.row);
			const options = (0, vue.computed)(() => {
				const taken = new Set(missingOf(props.side).filter((row) => row !== props.row).map((row) => String(row.player)));
				const roster = (rosters[props.side]?.players || []).map((row) => String(row.id)).filter((id) => players.has(id));
				const inRost = new Set(roster);
				const team = [];
				const others = [];
				players.forEach((item, id) => {
					if (!inRost.has(id)) (Number(item.teamId) === teamId ? team : others).push(id);
				});
				return [
					...roster,
					...team,
					...others
				].map((id) => {
					return {
						id,
						name: players.get(id).name,
						number: rosterNumber(props.side, id),
						tile: tileOf(props.side, id),
						note: taken.has(id) ? s.missing : "",
						$isDisabled: taken.has(id)
					};
				});
			});
			function submit() {
				if (!player.value) return;
				saveMissing(props.side, {
					player: player.value.id,
					reason: form.reason,
					comment: form.comment.trim()
				}, props.row);
				emit("close");
			}
			(0, vue.watch)(() => props.open, (isOpen) => {
				if (!isOpen) return;
				player.value = props.row ? options.value.find((option) => option.id === String(props.row.player)) || null : null;
				form.reason = props.row ? props.row.reason : "injured";
				form.comment = props.row ? props.row.comment : "";
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$27, {
					class: "sl-ge-dlg",
					open: __props.open,
					title: (0, vue.unref)(s).missingTitle((0, vue.unref)(teamName)),
					"close-label": (0, vue.unref)(s).close,
					onClose: _cache[3] || (_cache[3] = ($event) => _ctx.$emit("close"))
				}, {
					foot: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button",
						onClick: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("close"))
					}, (0, vue.toDisplayString)((0, vue.unref)(s).cancel), 1), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-primary",
						disabled: !player.value,
						onClick: submit
					}, (0, vue.toDisplayString)(editing.value ? (0, vue.unref)(s).saveChanges : (0, vue.unref)(s).addMissing), 9, _hoisted_16$13)]),
					default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_1$24, [
						(0, vue.createElementVNode)("div", _hoisted_2$23, [(0, vue.createElementVNode)("span", {
							id: idBase + "-pl",
							class: "sl-te-lab"
						}, (0, vue.toDisplayString)((0, vue.unref)(s).player), 9, _hoisted_3$22), (0, vue.createVNode)((0, vue.unref)(script), {
							modelValue: player.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => player.value = $event),
							options: options.value,
							"track-by": "id",
							label: "name",
							placeholder: (0, vue.unref)(s).pickPlayer,
							"show-labels": false,
							"options-limit": 60,
							"custom-label": (option) => (option.number ? option.number + " " : "") + option.name,
							"aria-labelledby": idBase + "-pl"
						}, {
							option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_4$21, [
								(0, vue.createElementVNode)("span", _hoisted_5$20, (0, vue.toDisplayString)(option.number), 1),
								(0, vue.createElementVNode)("span", {
									class: (0, vue.normalizeClass)([
										"sl-pos-tile",
										"is-sm",
										option.tile.cls
									]),
									title: option.tile.title
								}, (0, vue.toDisplayString)(option.tile.label), 11, _hoisted_6$19),
								(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(option.name), 1),
								(0, vue.createElementVNode)("span", _hoisted_7$19, (0, vue.toDisplayString)(option.note), 1)
							])]),
							noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).noResult), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"placeholder",
							"custom-label",
							"aria-labelledby"
						])]),
						(0, vue.createElementVNode)("div", _hoisted_8$19, [(0, vue.createElementVNode)("span", {
							id: idBase + "-r",
							class: "sl-te-lab"
						}, (0, vue.toDisplayString)((0, vue.unref)(s).reason), 9, _hoisted_9$18), (0, vue.createElementVNode)("div", {
							class: "sl-tgc sl-te-tgc",
							role: "radiogroup",
							"aria-labelledby": idBase + "-r"
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(MISSING_REASONS), (reason) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
								key: reason,
								class: "sl-tgc__plain",
								"data-label": (0, vue.unref)(s).reasons[reason]
							}, [(0, vue.createElementVNode)("input", {
								type: "radio",
								name: idBase + "-reason",
								value: reason,
								checked: form.reason === reason,
								onChange: ($event) => form.reason = reason
							}, null, 40, _hoisted_12$15), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).reasons[reason]), 1)], 8, _hoisted_11$16);
						}), 128))], 8, _hoisted_10$17)]),
						(0, vue.createElementVNode)("div", _hoisted_13$15, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: idBase + "-c"
						}, (0, vue.toDisplayString)((0, vue.unref)(s).comment), 9, _hoisted_14$15), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: idBase + "-c",
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.comment = $event),
							type: "text",
							class: "sl-ge-w-full",
							onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(submit, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_15$13), [[vue.vModelText, form.comment]])])
					])]),
					_: 1
				}, 8, [
					"open",
					"title",
					"close-label"
				]);
			};
		}
	};
	// src/vue/admin-game/components/GameLineups.vue
	var _hoisted_1$23 = { class: "sl-te-card sl-ge-lu" };
	var _hoisted_2$22 = { class: "sl-te-ch" };
	var _hoisted_3$21 = { class: "sl-te-ci" };
	var _hoisted_4$20 = { class: "sl-te-cc" };
	var _hoisted_5$19 = { class: "sl-te-ch-a" };
	var _hoisted_6$18 = {
		class: "screen-reader-text",
		for: "sl-ge-lu-sort"
	};
	var _hoisted_7$18 = { value: "saved" };
	var _hoisted_8$18 = { value: "number" };
	var _hoisted_9$17 = { value: "name" };
	var _hoisted_10$16 = { value: "position" };
	var _hoisted_11$15 = { class: "sl-ge-teams" };
	var _hoisted_12$14 = { class: "sl-ge-tch" };
	var _hoisted_13$14 = ["src"];
	var _hoisted_14$14 = { class: "sl-ge-tch-n" };
	var _hoisted_15$12 = { class: "sl-ge-tch-c" };
	var _hoisted_16$12 = ["onClick"];
	var _hoisted_17$11 = { class: "sl-ge-zh" };
	var _hoisted_18$11 = ["data-card"];
	var _hoisted_19$10 = ["title"];
	var _hoisted_20$10 = [
		"aria-label",
		"aria-expanded",
		"title",
		"onClick"
	];
	var _hoisted_21$10 = { class: "sl-te-jn" };
	var _hoisted_22$8 = ["title"];
	var _hoisted_23$8 = { class: "sl-ge-pname" };
	var _hoisted_24$7 = { class: "sl-ge-pline" };
	var _hoisted_25$7 = { class: "sl-te-pnm" };
	var _hoisted_26$7 = ["src"];
	var _hoisted_27$7 = {
		key: 0,
		class: "sl-ge-ppos"
	};
	var _hoisted_28$7 = { class: "sl-te-pa" };
	var _hoisted_29$6 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_30$6 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_31$6 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_32$5 = ["aria-label"];
	var _hoisted_33$5 = ["for"];
	var _hoisted_34$5 = { class: "sl-te-pop-r" };
	var _hoisted_35$5 = [
		"id",
		"value",
		"placeholder",
		"onInput"
	];
	var _hoisted_36$5 = { class: "sl-te-hint" };
	var _hoisted_37$5 = { class: "sl-te-pop-a sl-ge-pop-a" };
	var _hoisted_38$5 = ["onClick"];
	var _hoisted_39$5 = { class: "sl-te-tray-h" };
	var _hoisted_40$5 = {
		key: 0,
		class: "sl-te-chips"
	};
	var _hoisted_41$5 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_42$5 = ["title"];
	var _hoisted_43$5 = {
		key: 0,
		class: "sl-te-chip-n"
	};
	var _hoisted_44$5 = ["onClick"];
	var _hoisted_45$4 = {
		key: 1,
		class: "sl-ge-empty-l"
	};
	var _hoisted_46$4 = { class: "sl-ge-sub-h" };
	var _hoisted_47$4 = ["onClick"];
	var _hoisted_48$4 = {
		key: 0,
		class: "sl-ge-gh"
	};
	var _hoisted_49$4 = {
		key: 0,
		class: "sl-te-av is-md"
	};
	var _hoisted_50$4 = ["src"];
	var _hoisted_51$4 = {
		key: 1,
		class: "sl-te-av is-md"
	};
	var _hoisted_52$4 = { class: "sl-ge-pline" };
	var _hoisted_53$4 = { class: "sl-te-pnm" };
	var _hoisted_54$4 = { class: "sl-ge-prole" };
	var _hoisted_55$4 = { class: "sl-te-pa" };
	var _hoisted_56$4 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_57$3 = {
		key: 0,
		class: "sl-ge-empty-l"
	};
	var _hoisted_58$1 = { class: "sl-ge-sub-h" };
	var _hoisted_59$1 = ["onClick"];
	var _hoisted_60$1 = ["title"];
	var _hoisted_61$1 = { class: "sl-ge-pname" };
	var _hoisted_62 = { class: "sl-ge-pline" };
	var _hoisted_63 = { class: "sl-te-pnm" };
	var _hoisted_64 = {
		key: 0,
		class: "sl-ge-ppos"
	};
	var _hoisted_65 = { class: "sl-te-badge is-warn" };
	var _hoisted_66 = { class: "sl-ge-pa-on" };
	var _hoisted_67 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_68 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_69 = {
		key: 0,
		class: "sl-ge-empty-l"
	};
	var _hoisted_70 = { class: "sl-te-cf" };
	var _hoisted_71 = { class: "sl-te-cf-r" };
	var _hoisted_72 = ["href"];
	var _sfc_main$24 = {
		__name: "GameLineups",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			const s = __props.s;
			const setupUrl = payload.urls?.sportSetup || "";
			const teams = {
				home: payload.teams?.home || {},
				away: payload.teams?.away || {}
			};
			const sortMode = (0, vue.ref)("saved");
			const pop = (0, vue.ref)("");
			const trayAll = (0, vue.reactive)({
				home: false,
				away: false
			});
			const counts = (0, vue.computed)(() => ({
				home: known("player", null, "home").length,
				away: known("player", null, "away").length
			}));
			const defaultKey = defaultZone("player");
			const defaultLabel = groupName("player", defaultKey) || s.players;
			function person(kind, id) {
				return personOf(kind, String(id));
			}
			function nameOf(id) {
				return person("player", id)?.name || "#" + id;
			}
			/**
			* Known ids of a zone, or of a whole side when `zone` is null.
			*/
			function known(kind, zone, side = "") {
				return (zone ? zone.ids : idsOf(kind, side)).filter((id) => person(kind, id));
			}
			function zoneLabel(kind, zone) {
				if (zone.key) return groupName(kind, zone.key);
				return groups[kind].length ? s.noGroup : "player" === kind ? s.players : "";
			}
			function roleOf(kind, id) {
				const info = person(kind, id);
				return info?.temp ? [info.job, s.notInDatabase].filter(Boolean).join(" · ") : info?.job || "";
			}
			const SORTS = {
				number: (side) => (a, b) => ("" === numberOf(side, a)) - ("" === numberOf(side, b)) || (parseInt(numberOf(side, a), 10) || 0) - (parseInt(numberOf(side, b), 10) || 0),
				name: () => (a, b) => nameOf(a).localeCompare(nameOf(b)),
				position: (side) => (a, b) => tileOf(side, a).order - tileOf(side, b).order || nameOf(a).localeCompare(nameOf(b))
			};
			function cards(side, zone) {
				const ids = known("player", zone);
				return SORTS[sortMode.value] ? [...ids].sort(SORTS[sortMode.value](side)) : ids;
			}
			function onDrop(kind, side, zone, next) {
				const hidden = zone.ids.filter((id) => !person(kind, id));
				zone.ids.splice(0, zone.ids.length, ...next, ...hidden);
			}
			function neighbour(side, index, step) {
				const zone = shownZones("player", side)[index + step];
				return zone ? zoneLabel("player", zone) : "";
			}
			function move(side, id, index, step) {
				const zone = shownZones("player", side)[index + step];
				if (zone) {
					placeIn("player", side, id, zone.key);
					(0, vue.nextTick)(() => document.querySelector(`[data-card="${side}:${id}"] .sl-te-jersey`)?.focus());
				}
			}
			function trayShown(side) {
				return trayAll[side] ? trayOf(side) : trayOf(side).slice(0, 12);
			}
			let popTrigger = null;
			function togglePop(side, id) {
				const key = side + ":" + id;
				popTrigger = document.activeElement;
				pop.value = pop.value === key ? "" : key;
				if (pop.value) setTimeout(() => document.getElementById("sl-ge-num-" + side + "-" + id)?.select());
			}
			function closePop(refocus) {
				pop.value = "";
				if (true === refocus && popTrigger?.isConnected) popTrigger.focus();
			}
			function onOutside(event) {
				if (pop.value && !event.target.closest("[data-sl-te-pop]")) closePop();
			}
			function onEscape(event) {
				if ("Escape" === event.key && pop.value) closePop(true);
			}
			(0, vue.onMounted)(() => {
				document.addEventListener("pointerdown", onOutside);
				document.addEventListener("keydown", onEscape);
			});
			(0, vue.onBeforeUnmount)(() => {
				document.removeEventListener("pointerdown", onOutside);
				document.removeEventListener("keydown", onEscape);
			});
			const addDialogs = SIDES.flatMap((side) => [{
				kind: "player",
				side
			}, {
				kind: "staff",
				side
			}]);
			const adding = (0, vue.ref)("");
			const missingFor = (0, vue.ref)("");
			const missingRow = (0, vue.ref)(null);
			function openAdd(kind, side) {
				closePop();
				adding.value = kind + ":" + side;
			}
			function openMissing(side, row) {
				closePop();
				missingRow.value = row;
				missingFor.value = side;
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$23, [
					(0, vue.createElementVNode)("div", _hoisted_2$22, [
						(0, vue.createElementVNode)("span", _hoisted_3$21, [(0, vue.createVNode)(_sfc_main$32, {
							name: "player",
							size: 20
						})]),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(s).lineups), 1),
						(0, vue.createElementVNode)("span", _hoisted_4$20, (0, vue.toDisplayString)(counts.value.home) + " · " + (0, vue.toDisplayString)(counts.value.away), 1),
						(0, vue.createElementVNode)("div", _hoisted_5$19, [(0, vue.createElementVNode)("label", _hoisted_6$18, (0, vue.toDisplayString)((0, vue.unref)(s).sortPlayers), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: "sl-ge-lu-sort",
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => sortMode.value = $event),
							class: "sl-te-chsel is-sort",
							onChange: closePop
						}, [
							(0, vue.createElementVNode)("option", _hoisted_7$18, (0, vue.toDisplayString)((0, vue.unref)(s).sortSaved), 1),
							(0, vue.createElementVNode)("option", _hoisted_8$18, (0, vue.toDisplayString)((0, vue.unref)(s).sortNumber), 1),
							(0, vue.createElementVNode)("option", _hoisted_9$17, (0, vue.toDisplayString)((0, vue.unref)(s).sortName), 1),
							(0, vue.createElementVNode)("option", _hoisted_10$16, (0, vue.toDisplayString)((0, vue.unref)(s).sortPosition), 1)
						], 544), [[vue.vModelSelect, sortMode.value]])])
					]),
					(0, vue.createElementVNode)("div", _hoisted_11$15, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(SIDES), (side) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: side,
							class: "sl-ge-tcol"
						}, [
							(0, vue.createElementVNode)("div", _hoisted_12$14, [
								teams[side].logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
									key: 0,
									src: teams[side].logo,
									alt: ""
								}, null, 8, _hoisted_13$14)) : (0, vue.createCommentVNode)("", true),
								(0, vue.createElementVNode)("span", _hoisted_14$14, (0, vue.toDisplayString)(teams[side].title), 1),
								(0, vue.createElementVNode)("span", _hoisted_15$12, (0, vue.toDisplayString)((0, vue.unref)(s).playersCount(counts.value[side])), 1),
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button button-compact anwp-btn-icon",
									onClick: ($event) => openAdd("player", side)
								}, [_cache[5] || (_cache[5] = (0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-plus-alt2",
									"aria-hidden": "true"
								}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).addPlayers), 1)], 8, _hoisted_16$12)
							]),
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(shownZones)("player", side), (zone, zoneIndex) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: zone.key,
									class: "sl-ge-zone"
								}, [(0, vue.createElementVNode)("div", _hoisted_17$11, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(zoneLabel("player", zone)), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(cards(side, zone).length), 1)]), (0, vue.createVNode)((0, vue.unref)(lo), {
									"model-value": cards(side, zone),
									class: (0, vue.normalizeClass)(["sl-ge-zl", { "is-empty": !cards(side, zone).length }]),
									"data-empty": (0, vue.unref)(s).emptyZone,
									group: "sl-ge-pl-" + side,
									handle: ".sl-te-grip",
									"force-fallback": true,
									disabled: "saved" !== sortMode.value,
									animation: 150,
									"onUpdate:modelValue": (next) => onDrop("player", side, zone, next)
								}, {
									default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(cards(side, zone), (id) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
											key: id,
											class: (0, vue.normalizeClass)(["sl-ge-pc", { "is-pop": pop.value === side + ":" + id }]),
											"data-card": side + ":" + id
										}, [
											(0, vue.createElementVNode)("span", {
												class: "sl-te-grip",
												title: "saved" === sortMode.value ? "" : (0, vue.unref)(s).footSorted,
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
											], -1)])], 8, _hoisted_19$10),
											(0, vue.createElementVNode)("button", {
												type: "button",
												"data-sl-te-pop": "",
												class: (0, vue.normalizeClass)(["sl-te-jersey", {
													"is-none": !(0, vue.unref)(numberOf)(side, id),
													"is-custom": (0, vue.unref)(isCustomNumber)(side, id),
													"is-open": pop.value === side + ":" + id
												}]),
												"aria-label": (0, vue.unref)(s).shirtFor(nameOf(id)),
												"aria-expanded": pop.value === side + ":" + id ? "true" : "false",
												title: (0, vue.unref)(isCustomNumber)(side, id) ? (0, vue.unref)(s).customNumberTitle((0, vue.unref)(rosterNumber)(side, id) || "–") : (0, vue.unref)(s).changeNumber,
												onClick: ($event) => togglePop(side, id)
											}, [_cache[7] || (_cache[7] = (0, vue.createElementVNode)("svg", {
												width: "34",
												height: "30",
												viewBox: "0 0 45 40",
												"aria-hidden": "true",
												focusable: "false"
											}, [(0, vue.createElementVNode)("path", { d: "M1 5.136 7.374.889C18.61 5.817 25.22 5.776 37.55.889L44 5.136v10.617l-6.45-2.123V39.11H7.374V13.63L1 15.753z" })], -1)), (0, vue.createElementVNode)("span", _hoisted_21$10, (0, vue.toDisplayString)((0, vue.unref)(numberOf)(side, id) || "–"), 1)], 10, _hoisted_20$10),
											(0, vue.createElementVNode)("span", {
												class: (0, vue.normalizeClass)(["sl-pos-tile", (0, vue.unref)(tileOf)(side, id).cls]),
												title: (0, vue.unref)(tileOf)(side, id).title
											}, (0, vue.toDisplayString)((0, vue.unref)(tileOf)(side, id).label), 11, _hoisted_22$8),
											(0, vue.createElementVNode)("span", _hoisted_23$8, [(0, vue.createElementVNode)("span", _hoisted_24$7, [
												(0, vue.createElementVNode)("span", _hoisted_25$7, (0, vue.toDisplayString)(nameOf(id)), 1),
												person("player", id).nat ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$28, {
													key: 0,
													code: person("player", id).nat,
													size: 18
												}, null, 8, ["code"])) : (0, vue.createCommentVNode)("", true),
												person("player", id).photo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
													key: 1,
													class: "sl-ge-ph",
													src: person("player", id).photo,
													alt: ""
												}, null, 8, _hoisted_26$7)) : (0, vue.createCommentVNode)("", true)
											]), person("player", id).temp ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_27$7, (0, vue.toDisplayString)((0, vue.unref)(s).notInDatabase), 1)) : (0, vue.createCommentVNode)("", true)]),
											(0, vue.createElementVNode)("span", _hoisted_28$7, [
												zoneIndex > 0 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
													key: 0,
													type: "button",
													class: "sl-te-ib",
													"aria-label": (0, vue.unref)(s).moveTo(neighbour(side, zoneIndex, -1)),
													title: (0, vue.unref)(s).moveTo(neighbour(side, zoneIndex, -1)),
													onClick: ($event) => move(side, id, zoneIndex, -1)
												}, [..._cache[8] || (_cache[8] = [(0, vue.createElementVNode)("span", {
													class: "dashicons dashicons-arrow-up-alt",
													"aria-hidden": "true"
												}, null, -1)])], 8, _hoisted_29$6)) : (0, vue.createCommentVNode)("", true),
												zoneIndex < (0, vue.unref)(shownZones)("player", side).length - 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
													key: 1,
													type: "button",
													class: "sl-te-ib",
													"aria-label": (0, vue.unref)(s).moveTo(neighbour(side, zoneIndex, 1)),
													title: (0, vue.unref)(s).moveTo(neighbour(side, zoneIndex, 1)),
													onClick: ($event) => move(side, id, zoneIndex, 1)
												}, [..._cache[9] || (_cache[9] = [(0, vue.createElementVNode)("span", {
													class: "dashicons dashicons-arrow-down-alt",
													"aria-hidden": "true"
												}, null, -1)])], 8, _hoisted_30$6)) : (0, vue.createCommentVNode)("", true),
												(0, vue.createElementVNode)("button", {
													type: "button",
													class: "sl-te-ib is-del",
													"aria-label": (0, vue.unref)(s).removeNamed(nameOf(id)),
													title: (0, vue.unref)(s).removeFromGame,
													onClick: ($event) => (0, vue.unref)(removeFrom)("player", side, id)
												}, [..._cache[10] || (_cache[10] = [(0, vue.createElementVNode)("span", {
													class: "dashicons dashicons-no-alt",
													"aria-hidden": "true"
												}, null, -1)])], 8, _hoisted_31$6)
											]),
											pop.value === side + ":" + id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
												key: 0,
												class: "sl-te-pop is-num",
												role: "dialog",
												"data-sl-te-pop": "",
												"aria-label": (0, vue.unref)(s).shirtFor(nameOf(id))
											}, [
												(0, vue.createElementVNode)("label", {
													class: "sl-te-lab",
													for: "sl-ge-num-" + side + "-" + id
												}, (0, vue.toDisplayString)((0, vue.unref)(s).numberInGame), 9, _hoisted_33$5),
												(0, vue.createElementVNode)("div", _hoisted_34$5, [(0, vue.createElementVNode)("input", {
													id: "sl-ge-num-" + side + "-" + id,
													type: "text",
													inputmode: "numeric",
													maxlength: "4",
													value: (0, vue.unref)(lineup).customNumbers[id] ?? "",
													placeholder: (0, vue.unref)(rosterNumber)(side, id),
													onInput: ($event) => (0, vue.unref)(setNumber)(id, $event.target.value),
													onKeydown: _cache[1] || (_cache[1] = (0, vue.withKeys)((0, vue.withModifiers)(($event) => closePop(true), ["prevent"]), ["enter"]))
												}, null, 40, _hoisted_35$5), (0, vue.createElementVNode)("span", _hoisted_36$5, (0, vue.toDisplayString)((0, vue.unref)(rosterNumber)(side, id) ? (0, vue.unref)(s).rosterNumberIs((0, vue.unref)(rosterNumber)(side, id)) : (0, vue.unref)(s).noRosterNumber), 1)]),
												(0, vue.createElementVNode)("div", _hoisted_37$5, [(0, vue.createElementVNode)("button", {
													type: "button",
													class: "button-link",
													onClick: ($event) => {
														(0, vue.unref)(setNumber)(id, "");
														closePop(true);
													}
												}, (0, vue.toDisplayString)((0, vue.unref)(s).useRosterNumber), 9, _hoisted_38$5), (0, vue.createElementVNode)("button", {
													type: "button",
													class: "button button-small button-primary",
													onClick: _cache[2] || (_cache[2] = ($event) => closePop(true))
												}, (0, vue.toDisplayString)((0, vue.unref)(s).done), 1)])
											], 8, _hoisted_32$5)) : (0, vue.createCommentVNode)("", true)
										], 10, _hoisted_18$11);
									}), 128))]),
									_: 2
								}, 1032, [
									"model-value",
									"class",
									"data-empty",
									"group",
									"disabled",
									"onUpdate:modelValue"
								])]);
							}), 128)),
							(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("div", _hoisted_39$5, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).trayTitle), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(trayOf)(side).length), 1)]), (0, vue.unref)(trayOf)(side).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_40$5, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(trayShown(side), (id) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									key: id,
									type: "button",
									class: "sl-te-chip",
									"aria-label": (0, vue.unref)(s).addToZone(nameOf(id), (0, vue.unref)(defaultLabel)),
									title: (0, vue.unref)(s).addToZoneTitle((0, vue.unref)(defaultLabel)),
									onClick: ($event) => (0, vue.unref)(addPlayers)(side, [id], (0, vue.unref)(defaultKey))
								}, [
									(0, vue.createElementVNode)("span", {
										class: (0, vue.normalizeClass)([
											"sl-pos-tile",
											"is-sm",
											(0, vue.unref)(tileOf)(side, id).cls
										]),
										title: (0, vue.unref)(tileOf)(side, id).title
									}, (0, vue.toDisplayString)((0, vue.unref)(tileOf)(side, id).label), 11, _hoisted_42$5),
									(0, vue.unref)(rosterNumber)(side, id) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_43$5, (0, vue.toDisplayString)((0, vue.unref)(rosterNumber)(side, id)), 1)) : (0, vue.createCommentVNode)("", true),
									(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(nameOf(id)), 1),
									_cache[11] || (_cache[11] = (0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-plus-alt2",
										"aria-hidden": "true"
									}, null, -1))
								], 8, _hoisted_41$5);
							}), 128)), (0, vue.unref)(trayOf)(side).length > trayShown(side).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 0,
								type: "button",
								class: "button-link",
								onClick: ($event) => trayAll[side] = true
							}, (0, vue.toDisplayString)((0, vue.unref)(s).showMore((0, vue.unref)(trayOf)(side).length - trayShown(side).length)), 9, _hoisted_44$5)) : (0, vue.createCommentVNode)("", true)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_45$4, (0, vue.toDisplayString)((0, vue.unref)(rosters)[side].players?.length ? (0, vue.unref)(s).trayEmpty : (0, vue.unref)(s).trayNoRoster), 1))]),
							(0, vue.createElementVNode)("div", null, [
								(0, vue.createElementVNode)("div", _hoisted_46$4, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).staff), 1), (0, vue.createElementVNode)("button", {
									type: "button",
									class: "button-link",
									onClick: ($event) => openAdd("staff", side)
								}, (0, vue.toDisplayString)((0, vue.unref)(s).addStaff), 9, _hoisted_47$4)]),
								((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(shownZones)("staff", side), (zone) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: zone.key }, [(0, vue.unref)(groups).staff.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_48$4, (0, vue.toDisplayString)(zoneLabel("staff", zone)), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createVNode)((0, vue.unref)(lo), {
										"model-value": known("staff", zone),
										class: (0, vue.normalizeClass)(["sl-ge-rows", { "is-empty": (0, vue.unref)(groups).staff.length && !known("staff", zone).length }]),
										group: "sl-ge-st-" + side,
										handle: ".sl-te-grip",
										"force-fallback": true,
										animation: 150,
										"onUpdate:modelValue": (next) => onDrop("staff", side, zone, next)
									}, {
										default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(known("staff", zone), (id) => {
											return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
												key: id,
												class: "sl-ge-prow"
											}, [
												_cache[13] || (_cache[13] = (0, vue.createElementVNode)("span", {
													class: "sl-te-grip",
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
												person("staff", id).photo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_49$4, [(0, vue.createElementVNode)("img", {
													src: person("staff", id).photo,
													alt: ""
												}, null, 8, _hoisted_50$4)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_51$4, (0, vue.toDisplayString)((0, vue.unref)(initials)(person("staff", id).name)), 1)),
												(0, vue.createElementVNode)("span", _hoisted_52$4, [(0, vue.createElementVNode)("span", _hoisted_53$4, (0, vue.toDisplayString)(person("staff", id).name), 1), person("staff", id).nat ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$28, {
													key: 0,
													code: person("staff", id).nat,
													size: 18
												}, null, 8, ["code"])) : (0, vue.createCommentVNode)("", true)]),
												(0, vue.createElementVNode)("span", _hoisted_54$4, (0, vue.toDisplayString)(roleOf("staff", id)), 1),
												(0, vue.createElementVNode)("span", _hoisted_55$4, [(0, vue.createElementVNode)("button", {
													type: "button",
													class: "sl-te-ib is-del",
													"aria-label": (0, vue.unref)(s).removeNamed(person("staff", id).name),
													title: (0, vue.unref)(s).removeFromGame,
													onClick: ($event) => (0, vue.unref)(removeFrom)("staff", side, id)
												}, [..._cache[12] || (_cache[12] = [(0, vue.createElementVNode)("span", {
													class: "dashicons dashicons-no-alt",
													"aria-hidden": "true"
												}, null, -1)])], 8, _hoisted_56$4)])
											]);
										}), 128))]),
										_: 2
									}, 1032, [
										"model-value",
										"class",
										"group",
										"onUpdate:modelValue"
									])], 64);
								}), 128)),
								!(0, vue.unref)(idsOf)("staff", side).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_57$3, (0, vue.toDisplayString)((0, vue.unref)(s).noStaff), 1)) : (0, vue.createCommentVNode)("", true)
							]),
							(0, vue.createElementVNode)("div", null, [
								(0, vue.createElementVNode)("div", _hoisted_58$1, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).missing), 1), (0, vue.createElementVNode)("button", {
									type: "button",
									class: "button-link",
									onClick: ($event) => openMissing(side, null)
								}, (0, vue.toDisplayString)((0, vue.unref)(s).addMissing), 9, _hoisted_59$1)]),
								((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(missingOf)(side), (row, index) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
										key: row.player + "-" + index,
										class: "sl-ge-prow is-miss"
									}, [
										(0, vue.createElementVNode)("span", {
											class: (0, vue.normalizeClass)(["sl-pos-tile", (0, vue.unref)(tileOf)(side, row.player).cls]),
											title: (0, vue.unref)(tileOf)(side, row.player).title
										}, (0, vue.toDisplayString)((0, vue.unref)(tileOf)(side, row.player).label), 11, _hoisted_60$1),
										(0, vue.createElementVNode)("span", _hoisted_61$1, [(0, vue.createElementVNode)("span", _hoisted_62, [(0, vue.createElementVNode)("span", _hoisted_63, (0, vue.toDisplayString)(nameOf(row.player)), 1), person("player", row.player)?.nat ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$28, {
											key: 0,
											code: person("player", row.player).nat,
											size: 18
										}, null, 8, ["code"])) : (0, vue.createCommentVNode)("", true)]), row.comment ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_64, (0, vue.toDisplayString)(row.comment), 1)) : (0, vue.createCommentVNode)("", true)]),
										(0, vue.createElementVNode)("span", _hoisted_65, (0, vue.toDisplayString)((0, vue.unref)(s).reasons[row.reason] || row.reason), 1),
										(0, vue.createElementVNode)("span", _hoisted_66, [(0, vue.createElementVNode)("button", {
											type: "button",
											class: "sl-te-ib",
											"aria-label": (0, vue.unref)(s).editNamed(nameOf(row.player)),
											title: (0, vue.unref)(s).edit,
											onClick: ($event) => openMissing(side, row)
										}, [..._cache[14] || (_cache[14] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-edit",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_67), (0, vue.createElementVNode)("button", {
											type: "button",
											class: "sl-te-ib is-del",
											"aria-label": (0, vue.unref)(s).removeNamed(nameOf(row.player)),
											title: (0, vue.unref)(s).removeNamed(nameOf(row.player)),
											onClick: ($event) => (0, vue.unref)(removeMissing)(row)
										}, [..._cache[15] || (_cache[15] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-no-alt",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_68)])
									]);
								}), 128)),
								!(0, vue.unref)(missingOf)(side).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_69, (0, vue.toDisplayString)((0, vue.unref)(s).noMissing), 1)) : (0, vue.createCommentVNode)("", true)
							])
						]);
					}), 128))]),
					(0, vue.createElementVNode)("div", _hoisted_70, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)("saved" === sortMode.value ? (0, vue.unref)(s).footLineups((0, vue.unref)(defaultLabel)) : (0, vue.unref)(s).footSorted), 1), (0, vue.createElementVNode)("span", _hoisted_71, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).setupGroups) + " ", 1), (0, vue.createElementVNode)("a", {
						href: (0, vue.unref)(setupUrl),
						target: "_blank"
					}, (0, vue.toDisplayString)((0, vue.unref)(s).sportSetup), 9, _hoisted_72)])]),
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(addDialogs), (dialog) => {
						return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$26, {
							key: dialog.kind + dialog.side,
							s: (0, vue.unref)(s),
							kind: dialog.kind,
							side: dialog.side,
							open: adding.value === dialog.kind + ":" + dialog.side,
							onClose: _cache[3] || (_cache[3] = ($event) => adding.value = "")
						}, null, 8, [
							"s",
							"kind",
							"side",
							"open"
						]);
					}), 128)),
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(SIDES), (side) => {
						return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$25, {
							key: "miss-" + side,
							s: (0, vue.unref)(s),
							side,
							row: missingRow.value,
							open: missingFor.value === side,
							onClose: _cache[4] || (_cache[4] = ($event) => missingFor.value = "")
						}, null, 8, [
							"s",
							"side",
							"row",
							"open"
						]);
					}), 128))
				]);
			};
		}
	};
	// src/vue/admin-game/components/GameOfficials.vue
	var _hoisted_1$22 = { class: "sl-te-card" };
	var _hoisted_2$21 = { class: "sl-te-ch" };
	var _hoisted_3$20 = { class: "sl-te-ci" };
	var _hoisted_4$19 = {
		key: 0,
		class: "sl-te-cc"
	};
	var _hoisted_5$18 = { class: "sl-te-ch-a" };
	var _hoisted_6$17 = { class: "sl-te-cb" };
	var _hoisted_7$17 = {
		key: 0,
		class: "sl-ge-gh"
	};
	var _hoisted_8$17 = { class: "sl-te-av is-md" };
	var _hoisted_9$16 = { class: "sl-ge-pname" };
	var _hoisted_10$15 = { class: "sl-ge-pline" };
	var _hoisted_11$14 = { class: "sl-te-pnm" };
	var _hoisted_12$13 = { class: "sl-ge-ppos" };
	var _hoisted_13$13 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_14$13 = {
		key: 0,
		class: "sl-ge-empty-l"
	};
	var _sfc_main$23 = {
		__name: "GameOfficials",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			const s = __props.s;
			const adding = (0, vue.ref)(false);
			const known = (zone) => zone.ids.filter((id) => personOf("official", id));
			const count = (0, vue.computed)(() => idsOf("official").filter((id) => personOf("official", id)).length);
			function roleOf(id) {
				const info = personOf("official", id);
				const role = groupName("official", info.group) || info.group;
				return info.temp ? [role, s.notInDatabase].filter(Boolean).join(" · ") : role;
			}
			function onDrop(zone, next) {
				const hidden = zone.ids.filter((id) => !personOf("official", id));
				zone.ids.splice(0, zone.ids.length, ...next, ...hidden);
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$22, [
					(0, vue.createElementVNode)("div", _hoisted_2$21, [
						(0, vue.createElementVNode)("span", _hoisted_3$20, [(0, vue.createVNode)(_sfc_main$32, {
							name: "official",
							size: 20
						})]),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(s).officials), 1),
						count.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4$19, (0, vue.toDisplayString)(count.value), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_5$18, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-compact anwp-btn-icon",
							onClick: _cache[0] || (_cache[0] = ($event) => adding.value = true)
						}, [_cache[2] || (_cache[2] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-plus-alt2",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).addOfficial), 1)])])
					]),
					(0, vue.createElementVNode)("div", _hoisted_6$17, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(shownZones)("official"), (zone) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: zone.key }, [(0, vue.unref)(groups).official.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_7$17, (0, vue.toDisplayString)(zone.key ? (0, vue.unref)(groupName)("official", zone.key) : (0, vue.unref)(s).noGroup), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createVNode)((0, vue.unref)(lo), {
							"model-value": known(zone),
							class: (0, vue.normalizeClass)(["sl-ge-officials", { "is-empty": (0, vue.unref)(groups).official.length && !known(zone).length }]),
							group: "sl-ge-off",
							handle: ".sl-te-grip",
							"force-fallback": true,
							animation: 150,
							"onUpdate:modelValue": (next) => onDrop(zone, next)
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(known(zone), (id) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: id,
									class: "sl-ge-off"
								}, [
									_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", {
										class: "sl-te-grip",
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
									(0, vue.createElementVNode)("span", _hoisted_8$17, (0, vue.toDisplayString)((0, vue.unref)(initials)((0, vue.unref)(personOf)("official", id).name)), 1),
									(0, vue.createElementVNode)("span", _hoisted_9$16, [(0, vue.createElementVNode)("span", _hoisted_10$15, [(0, vue.createElementVNode)("span", _hoisted_11$14, (0, vue.toDisplayString)((0, vue.unref)(personOf)("official", id).name), 1), (0, vue.unref)(personOf)("official", id).nat ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$28, {
										key: 0,
										code: (0, vue.unref)(personOf)("official", id).nat,
										size: 18
									}, null, 8, ["code"])) : (0, vue.createCommentVNode)("", true)]), (0, vue.createElementVNode)("span", _hoisted_12$13, (0, vue.toDisplayString)(roleOf(id)), 1)]),
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-te-ib is-del",
										"aria-label": (0, vue.unref)(s).removeNamed((0, vue.unref)(personOf)("official", id).name),
										title: (0, vue.unref)(s).removeFromGame,
										onClick: ($event) => (0, vue.unref)(removeFrom)("official", "", id)
									}, [..._cache[3] || (_cache[3] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-no-alt",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_13$13)
								]);
							}), 128))]),
							_: 2
						}, 1032, [
							"model-value",
							"class",
							"onUpdate:modelValue"
						])], 64);
					}), 128)), !count.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_14$13, (0, vue.toDisplayString)((0, vue.unref)(s).noOfficials), 1)) : (0, vue.createCommentVNode)("", true)]),
					(0, vue.createVNode)(_sfc_main$26, {
						s: (0, vue.unref)(s),
						kind: "official",
						open: adding.value,
						onClose: _cache[1] || (_cache[1] = ($event) => adding.value = false)
					}, null, 8, ["s", "open"])
				]);
			};
		}
	};
	// src/vue/admin-game/events.js
	/**
	* Game editor events (board 7 Game Events, 0.15.0 Phase 5b.5d-1): the list, its periods and what the
	* form posts.
	*
	* The list keeps the stored order, which is the order posted in `_sl_game_events` (the server saves the
	* index as `sorting`). An event with no team is a period row (owner pick): it ends the period above it
	* (on imported games these are the `period` rows - comment "Q1", running score). Events after the last
	* period row form an open period.
	*/
	var lookups = payload.lookups || {};
	var isPremium = !!payload.isPremium;
	var eventTypes = (lookups.eventTypes || []).filter((type) => type && type.name);
	var typesByName = new Map(eventTypes.map((type) => [type.name, type]));
	/**
	* A stored type as shown. Types match by exact name (5.4c); one Sport Setup no longer lists shows its
	* raw name with no icon.
	*
	* @param {string} name Stored type.
	* @returns {{name: string, label: string, icon: string, color: string, known: boolean, noTeam: boolean, isSub: boolean}}
	*/
	function typeOf(name) {
		const type = typesByName.get(name);
		return {
			name,
			label: type ? type.displayName || type.name : name,
			icon: type?.icon || "",
			color: type?.color || "",
			known: !!type,
			noTeam: !!type?.noTeam,
			isSub: "substitution" === type?.kind
		};
	}
	var teamIds = {
		home: Number(payload.teams?.home?.id) || 0,
		away: Number(payload.teams?.away?.id) || 0
	};
	function teamIdOf(side) {
		return teamIds[side] || 0;
	}
	/**
	* Where an event shows: home / away, 'period' (no team), or 'other' (a team no longer in the game -
	* Change Structure swapped it; it keeps its team and shows in the middle, flagged).
	*
	* @param {object} event Event.
	* @returns {string}
	*/
	function sideOf(event) {
		const team = Number(event.team) || 0;
		if (!team) return "period";
		if (team === teamIds.home) return "home";
		return team === teamIds.away ? "away" : "other";
	}
	var nextUid = 1;
	var text = (value) => null === value || void 0 === value ? "" : String(value);
	/**
	* An event as the editor holds it. `uid` is the editor's own key (never posted); `id` is the stored row
	* id, '' for a new event.
	*
	* @param {object} event Stored or new event.
	* @returns {object}
	*/
	function makeEvent(event) {
		const playerRef = (value) => /^\d+$/.test(text(value)) ? Number(value) || "" : text(value);
		return {
			uid: nextUid++,
			id: Number(event.id) || "",
			type: text(event.type),
			team: Number(event.team) || "",
			time: text(event.time),
			player: playerRef(event.player),
			player_out: playerRef(event.player_out),
			score: text(event.score),
			comment: text(event.comment)
		};
	}
	var timeline = (0, vue.reactive)({ events: (Array.isArray(payload.events) ? payload.events : []).filter((event) => event && "object" === typeof event).map(makeEvent) });
	/** Events that aren't period rows (the card and nav count). */
	function eventCount() {
		return timeline.events.filter((event) => "period" !== sideOf(event)).length;
	}
	var periodLabels = (payload.periods || []).filter((period) => "shootout" !== period.kind).map((period) => period.label);
	/**
	* The timeline split at its period rows.
	*
	* @param {Function} fallbackLabel n => label for a period with no name (1-based).
	* @param {Function} afterLabel    label => name of the open period after it.
	* @returns {Array<{key: string, label: string, events: object[], end: object|null}>} `end` = the period
	*          row that closes it, null for the open period after the last one. A list with no period rows
	*          is one section with no label.
	*/
	function sections(fallbackLabel, afterLabel) {
		const list = [];
		let current = [];
		let hasPeriod = false;
		timeline.events.forEach((event) => {
			if ("period" !== sideOf(event)) {
				current.push(event);
				return;
			}
			hasPeriod = true;
			const index = list.length;
			list.push({
				key: "p" + event.uid,
				label: event.comment.trim() || periodLabels[index] || fallbackLabel(index + 1),
				events: current,
				end: event
			});
			current = [];
		});
		if (current.length || !hasPeriod) list.push({
			key: "open",
			label: hasPeriod ? afterLabel(list[list.length - 1].label) : "",
			events: current,
			end: null
		});
		return list;
	}
	/**
	* A drop in one period's list. A move across periods emits twice (removed from one, added to the other):
	* each call rebuilds the whole list from the sections, with this section's events replaced.
	*
	* @param {Array}  list    sections() as rendered.
	* @param {string} key     The section dropped on.
	* @param {Array}  next    Its new events.
	*/
	function dropInSection(list, key, next) {
		const moved = new Set(next.map((event) => event.uid));
		const flat = [];
		list.forEach((section) => {
			if (section.key === key) flat.push(...next);
			else flat.push(...section.events.filter((event) => !moved.has(event.uid)));
			if (section.end) flat.push(section.end);
		});
		timeline.events.splice(0, timeline.events.length, ...flat);
	}
	/**
	* Add an event at the end (the old app did too; live entry adds in order, a missed one is dragged in).
	*
	* @param {object} fields { type, team, time, player, score, comment }
	* @returns {object} The new event.
	*/
	function addEvent(fields) {
		const event = makeEvent({
			...fields,
			id: ""
		});
		timeline.events.push(event);
		return event;
	}
	function updateEvent(uid, fields) {
		const event = timeline.events.find((item) => item.uid === uid);
		if (event) {
			const next = makeEvent({
				...fields,
				id: event.id
			});
			Object.assign(event, {
				...next,
				uid: event.uid
			});
		}
	}
	function removeEvent(uid) {
		const at = timeline.events.findIndex((item) => item.uid === uid);
		if (at > -1) timeline.events.splice(at, 1);
	}
	/**
	* The period an event is in: the key sections() gives it ('p' + uid of the next period row, 'open' after
	* the last one).
	*
	* @param {number} uid Event.
	* @returns {string}
	*/
	function sectionKeyOf(uid) {
		const at = timeline.events.findIndex((item) => item.uid === uid);
		const end = at > -1 ? timeline.events.slice(at + 1).find((item) => "period" === sideOf(item)) : null;
		return end ? "p" + end.uid : "open";
	}
	/**
	* Move an event to the end of a period (before the period row that closes it), or to the end of the list
	* for 'open'. Time is free text, so the editor can't sort by it: without this a forgotten event landed
	* after "FT".
	*
	* @param {number} uid Event.
	* @param {string} key sections() key.
	*/
	function placeInSection(uid, key) {
		const at = timeline.events.findIndex((item) => item.uid === uid);
		if (at < 0) return;
		const [event] = timeline.events.splice(at, 1);
		const end = "open" === key ? null : timeline.events.find((item) => "p" + item.uid === key);
		const position = end ? timeline.events.indexOf(end) : timeline.events.length;
		timeline.events.splice(position, 0, event);
	}
	/**
	* A team's substitutions placed before a spot in the list: who plays at that point (the event dialog's
	* Player On / Player Off order, 7.11c-2b). The list order is the game order (time is free text).
	*
	* @param {string} side home | away.
	* @param {number} uid  The event edited (left out and, in its own period, the spot), 0 = a new event.
	* @param {string} key  sections() key of the period the event goes to (a new one goes to its end).
	* @returns {object[]} Events in list order.
	*/
	function subsBefore(side, uid, key) {
		const list = timeline.events;
		let end = list.length;
		if (uid && sectionKeyOf(uid) === key) end = list.findIndex((item) => item.uid === uid);
		else if ("open" !== key) {
			const close = list.find((item) => "p" + item.uid === key);
			end = close ? list.indexOf(close) : list.length;
		}
		return list.slice(0, Math.max(0, end)).filter((item) => item.uid !== uid && sideOf(item) === side && typeOf(item.type).isSub);
	}
	/**
	* `_sl_game_events`: the list as the old box posted it. A new event posts id '' (the server gives it a
	* row); Premium reads `score`.
	*
	* @returns {object}
	*/
	function postedEvents() {
		return { _sl_game_events: JSON.stringify(timeline.events.map((event) => ({
			id: event.id,
			type: event.type,
			team: event.team,
			time: event.time.trim(),
			player: "period" === sideOf(event) ? "" : event.player,
			player_out: "period" === sideOf(event) ? "" : event.player_out,
			score: event.score.trim(),
			comment: event.comment.trim()
		}))) };
	}
	// src/vue/helpers/substitutions.js
	/**
	* Who is playing at a moment of a game (0.15.0 step 7.11c-2b): the picker order of a substitution's
	* Player On / Player Off in the game editor and the Live Desk. Pure functions - no Vue, no store.
	*
	* The line-up's first group plays from the start: players listed before the first group marker form an
	* unnamed first group, empty groups are dropped (the same rule as `Sports_Leagues_Game_Sections::get_lineups()`).
	* A substitution takes `player_out` off and puts `player` on. One without `player_out` changes nothing (an old
	* single-player substitution, or an own "Sub in" event).
	*
	* Used for picker order only - it never blocks a save.
	*/
	var id = (value) => value || 0 === value ? String(value) : "";
	/**
	* The players on from the start: the first non-empty zone of a stored line-up.
	*
	* @param {Array<{key: string, ids: Array}>} zones Line-up zones in stored order ( key '' = before the first group ).
	* @return {string[]|null} Ids; null when the line-up has fewer than two groups with players ( nothing tells
	*                         playing from not playing: the pickers show one flat list ).
	*/
	function startersOf(zones) {
		const filled = (Array.isArray(zones) ? zones : []).filter((zone) => Array.isArray(zone?.ids) && zone.ids.length);
		return filled.length > 1 ? filled[0].ids.map(id).filter(Boolean) : null;
	}
	/**
	* The players on after some substitutions.
	*
	* @param {string[]} starters startersOf() ids.
	* @param {Array<{player: *, player_out: *}>} subs Substitutions of the team, in game order.
	* @return {string[]} Ids, the starters' order kept and players coming on at the end.
	*/
	function playingAfter(starters, subs) {
		const on = (starters || []).map(id).filter(Boolean);
		(subs || []).forEach((sub) => {
			const out = id(sub?.player_out);
			if (!out) return;
			const at = on.indexOf(out);
			if (at > -1) on.splice(at, 1);
			const pin = id(sub?.player);
			if (pin && !on.includes(pin)) on.push(pin);
		});
		return on;
	}
	// src/vue/admin-game/components/EventDialog.vue
	var _hoisted_1$21 = { class: "sl-te-fields" };
	var _hoisted_2$20 = { class: "sl-te-frow" };
	var _hoisted_3$19 = { class: "sl-te-f" };
	var _hoisted_4$18 = ["for"];
	var _hoisted_5$17 = ["id"];
	var _hoisted_6$16 = ["value"];
	var _hoisted_7$16 = { class: "sl-te-f" };
	var _hoisted_8$16 = ["for"];
	var _hoisted_9$15 = ["id", "onKeydown"];
	var _hoisted_10$14 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_11$13 = ["for"];
	var _hoisted_12$12 = ["id", "onKeydown"];
	var _hoisted_13$12 = { class: "sl-te-f" };
	var _hoisted_14$12 = ["id"];
	var _hoisted_15$11 = ["aria-labelledby"];
	var _hoisted_16$11 = ["data-label"];
	var _hoisted_17$10 = [
		"name",
		"value",
		"checked",
		"onChange"
	];
	var _hoisted_18$10 = ["src"];
	var _hoisted_19$9 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_20$9 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_21$9 = ["for"];
	var _hoisted_22$7 = ["id"];
	var _hoisted_23$7 = ["value"];
	var _hoisted_24$6 = ["id"];
	var _hoisted_25$6 = {
		key: 0,
		class: "sl-ge-mo-h"
	};
	var _hoisted_26$6 = {
		key: 1,
		class: "sl-ge-mo"
	};
	var _hoisted_27$6 = { class: "sl-ge-dlg-n" };
	var _hoisted_28$6 = ["title"];
	var _hoisted_29$5 = { class: "sl-te-f" };
	var _hoisted_30$5 = ["for"];
	var _hoisted_31$5 = ["id", "onKeydown"];
	var idBase = "sl-ge-evd";
	var _sfc_main$22 = {
		__name: "EventDialog",
		props: {
			s: {
				type: Object,
				required: true
			},
			open: {
				type: Boolean,
				default: false
			},
			event: {
				type: Object,
				default: null
			},
			presetType: {
				type: String,
				default: ""
			},
			periods: {
				type: Array,
				default: () => []
			},
			defaultPeriod: {
				type: String,
				default: "open"
			}
		},
		emits: ["close", "saved"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const s = props.s;
			const teams = {
				home: payload.teams?.home || {},
				away: payload.teams?.away || {}
			};
			const form = (0, vue.reactive)({
				type: "",
				side: "home",
				player: null,
				playerOut: null,
				time: "",
				score: "",
				comment: "",
				period: "open"
			});
			const typeChoices = (0, vue.computed)(() => {
				const list = eventTypes.map((type) => typeOf(type.name));
				if (form.type && !list.some((type) => type.name === form.type)) list.push(typeOf(form.type));
				return list;
			});
			const teamChoices = (0, vue.computed)(() => [
				{
					value: "home",
					label: teams.home.title || s.home,
					logo: teams.home.logo || ""
				},
				{
					value: "away",
					label: teams.away.title || s.away,
					logo: teams.away.logo || ""
				},
				{
					value: "none",
					label: s.noTeam,
					logo: ""
				}
			]);
			function playerOption(side, id) {
				return {
					key: String(id),
					id: /^\d+$/.test(String(id)) ? Number(id) : String(id),
					name: personOf("player", String(id))?.name || "#" + id,
					number: numberOf(side, id),
					tile: tileOf(side, id)
				};
			}
			const isSub = (0, vue.computed)(() => typeOf(form.type).isSub);
			/**
			* One picker's groups. In the game first, then the rest of the season roster (the old modal's game / roster
			* filter). A substitution splits the game's players by who plays at the event's point (the line-up's first
			* group, changed by the team's substitutions above it): Player Off lists the players playing first, Player On
			* the others first, and neither lists the player picked in the other one. A line-up without two groups gives
			* no such split: the game's players stay one list.
			*
			* @param {string} field player | playerOut.
			* @returns {Array<{label: string, list: object[]}>}
			*/
			function groupsFor(field) {
				const side = form.side;
				if ("none" === side) return [];
				const other = isSub.value ? form["player" === field ? "playerOut" : "player"] : null;
				const keep = (ids) => ids.filter((id) => id !== other?.key).map((id) => playerOption(side, id));
				const inGame = idsOf("player", side).filter((id) => personOf("player", id));
				const shown = new Set(inGame);
				const groups = [];
				const starters = isSub.value ? startersOf(zonesOf("player", side)) : null;
				if (starters) {
					const playing = playingAfter(starters, subsBefore(side, props.event?.uid || 0, form.period)).filter((id) => personOf("player", id));
					const time = form.time.trim();
					const on = {
						label: time ? s.playingAt(time) : s.playing,
						list: keep(playing)
					};
					const off = {
						label: s.notPlaying,
						list: keep(inGame.filter((id) => !playing.includes(id)))
					};
					playing.forEach((id) => shown.add(id));
					groups.push(..."playerOut" === field ? [on, off] : [off, on]);
				} else groups.push({
					label: s.inTheGame,
					list: keep(inGame)
				});
				const roster = (rosters[side].players || []).map((row) => String(row.id)).filter((id) => !shown.has(id) && players.has(id));
				groups.push({
					label: s.seasonRoster(roster.length),
					list: keep(roster)
				});
				roster.forEach((id) => shown.add(id));
				const value = form[field];
				if (value && !shown.has(value.key)) groups.push({
					label: s.otherPlayer,
					list: [value]
				});
				return groups.filter((group) => group.list.length);
			}
			const pickers = (0, vue.computed)(() => {
				if ("none" === form.side) return [];
				if (!isSub.value) return [{
					field: "player",
					label: s.player,
					groups: groupsFor("player")
				}];
				return [{
					field: "player",
					label: s.playerOn,
					groups: groupsFor("player")
				}, {
					field: "playerOut",
					label: s.playerOff,
					groups: groupsFor("playerOut")
				}];
			});
			function setSide(side) {
				form.side = side;
				["player", "playerOut"].forEach((field) => {
					const key = form[field]?.key;
					if (!(key && "none" !== side && (idsOf("player", side).includes(key) || (rosters[side].players || []).some((row) => String(row.id) === key)))) form[field] = null;
				});
			}
			let lastSide = "home";
			let lastTime = "";
			function applyTypeTeam() {
				if (typeOf(form.type).noTeam) {
					form.side = "none";
					form.player = null;
					form.playerOut = null;
				} else if ("none" === form.side) form.side = lastSide;
			}
			function onTypePick() {
				if (!props.event) applyTypeTeam();
			}
			function periodKnown(key) {
				return props.periods.some((period) => period.key === key);
			}
			(0, vue.watch)(() => props.open, (isOpen) => {
				if (!isOpen) return;
				const event = props.event;
				if (event) {
					const side = sideOf(event);
					form.type = event.type;
					form.side = "home" === side || "away" === side ? side : "none";
					form.time = event.time;
					form.score = event.score;
					form.comment = event.comment;
					form.player = event.player && "none" !== form.side ? playerOption(form.side, event.player) : null;
					form.playerOut = event.player_out && "none" !== form.side ? playerOption(form.side, event.player_out) : null;
					form.period = sectionKeyOf(event.uid);
				} else {
					form.type = props.presetType || eventTypes[0]?.name || "";
					form.side = lastSide;
					form.time = lastTime;
					form.score = "";
					form.comment = "";
					form.player = null;
					form.playerOut = null;
					form.period = periodKnown(props.defaultPeriod) ? props.defaultPeriod : "open";
					applyTypeTeam();
				}
				(0, vue.nextTick)(() => document.getElementById(idBase + "-time")?.focus());
			});
			function submit() {
				if (!form.type) return;
				const fields = {
					type: form.type,
					team: "none" === form.side ? "" : teamIdOf(form.side),
					time: form.time,
					player: "none" === form.side || !form.player ? "" : form.player.id,
					player_out: isSub.value && "none" !== form.side && form.playerOut ? form.playerOut.id : "",
					score: form.score,
					comment: form.comment
				};
				let uid = props.event?.uid;
				const before = uid ? sectionKeyOf(uid) : "";
				const moves = "none" !== form.side && periodKnown(form.period) && form.period !== before;
				if (uid) updateEvent(uid, fields);
				else {
					uid = addEvent(fields).uid;
					lastTime = form.time;
					if ("none" !== form.side) lastSide = form.side;
				}
				if (moves) placeInSection(uid, form.period);
				emit("saved", uid, form.period);
				emit("close");
			}
			function onDelete() {
				removeEvent(props.event.uid);
				emit("close");
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$27, {
					class: "sl-ge-dlg sl-ge-evd",
					open: __props.open,
					title: __props.event ? (0, vue.unref)(s).editEvent : (0, vue.unref)(s).addEventTitle,
					"close-label": (0, vue.unref)(s).close,
					onClose: _cache[6] || (_cache[6] = ($event) => _ctx.$emit("close"))
				}, {
					foot: (0, vue.withCtx)(() => [
						__props.event ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							type: "button",
							class: "button button-link button-link-delete sl-ge-evd-del",
							onClick: onDelete
						}, (0, vue.toDisplayString)((0, vue.unref)(s).deleteEvent), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: _cache[5] || (_cache[5] = ($event) => _ctx.$emit("close"))
						}, (0, vue.toDisplayString)((0, vue.unref)(s).cancel), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							onClick: submit
						}, (0, vue.toDisplayString)(__props.event ? (0, vue.unref)(s).saveEvent : (0, vue.unref)(s).addEvent), 1)
					]),
					default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_1$21, [
						(0, vue.createElementVNode)("div", _hoisted_2$20, [
							(0, vue.createElementVNode)("div", _hoisted_3$19, [(0, vue.createElementVNode)("label", {
								class: "sl-te-lab",
								for: idBase + "-type"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).event), 9, _hoisted_4$18), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								id: idBase + "-type",
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.type = $event),
								class: "sl-te-w260",
								onChange: onTypePick
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(typeChoices.value, (type) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: type.name,
									value: type.name
								}, (0, vue.toDisplayString)(type.known ? type.label : (0, vue.unref)(s).typeNotInSetup(type.name)), 9, _hoisted_6$16);
							}), 128))], 40, _hoisted_5$17), [[vue.vModelSelect, form.type]])]),
							(0, vue.createElementVNode)("div", _hoisted_7$16, [(0, vue.createElementVNode)("label", {
								class: "sl-te-lab",
								for: idBase + "-time"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).time), 9, _hoisted_8$16), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: idBase + "-time",
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.time = $event),
								type: "text",
								class: "sl-te-w120",
								onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(submit, ["prevent"]), ["enter"])
							}, null, 40, _hoisted_9$15), [[vue.vModelText, form.time]])]),
							(0, vue.unref)(isPremium) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_10$14, [(0, vue.createElementVNode)("label", {
								class: "sl-te-lab",
								for: idBase + "-score"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).scoreAfter), 9, _hoisted_11$13), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: idBase + "-score",
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.score = $event),
								type: "text",
								class: "sl-te-w120",
								placeholder: "0:0",
								onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(submit, ["prevent"]), ["enter"])
							}, null, 40, _hoisted_12$12), [[vue.vModelText, form.score]])])) : (0, vue.createCommentVNode)("", true)
						]),
						(0, vue.createElementVNode)("div", _hoisted_13$12, [
							(0, vue.createElementVNode)("span", {
								id: idBase + "-team-l",
								class: "sl-te-lab"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).team), 9, _hoisted_14$12),
							(0, vue.createElementVNode)("div", {
								class: "sl-tgc sl-te-tgc sl-ge-qa-team",
								role: "radiogroup",
								"aria-labelledby": idBase + "-team-l"
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(teamChoices.value, (option) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
									key: option.value,
									class: "sl-tgc__plain",
									"data-label": option.label
								}, [
									(0, vue.createElementVNode)("input", {
										type: "radio",
										name: idBase + "-team",
										value: option.value,
										checked: form.side === option.value,
										onChange: ($event) => setSide(option.value)
									}, null, 40, _hoisted_17$10),
									option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
										key: 0,
										src: option.logo,
										alt: ""
									}, null, 8, _hoisted_18$10)) : (0, vue.createCommentVNode)("", true),
									(0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)
								], 8, _hoisted_16$11);
							}), 128))], 8, _hoisted_15$11),
							"none" === form.side ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_19$9, (0, vue.toDisplayString)((0, vue.unref)(s).noTeamHint), 1)) : (0, vue.createCommentVNode)("", true)
						]),
						"none" !== form.side && __props.periods.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_20$9, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: idBase + "-period"
						}, (0, vue.toDisplayString)((0, vue.unref)(s).inPeriod), 9, _hoisted_21$9), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: idBase + "-period",
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.period = $event),
							class: "sl-te-w260"
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.periods, (period) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: period.key,
								value: period.key
							}, (0, vue.toDisplayString)(period.label), 9, _hoisted_23$7);
						}), 128))], 8, _hoisted_22$7), [[vue.vModelSelect, form.period]])])) : (0, vue.createCommentVNode)("", true),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(pickers.value, (picker) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: picker.field,
								class: "sl-te-f"
							}, [(0, vue.createElementVNode)("span", {
								id: idBase + "-" + picker.field + "-l",
								class: "sl-te-lab"
							}, (0, vue.toDisplayString)(picker.label), 9, _hoisted_24$6), (0, vue.createVNode)((0, vue.unref)(script), {
								modelValue: form[picker.field],
								"onUpdate:modelValue": ($event) => form[picker.field] = $event,
								options: picker.groups,
								"group-values": "list",
								"group-label": "label",
								"group-select": false,
								"track-by": "key",
								label: "name",
								placeholder: (0, vue.unref)(s).noPlayerOption,
								"show-labels": false,
								"options-limit": 80,
								"custom-label": (option) => (option.number ? option.number + " " : "") + option.name,
								"aria-labelledby": idBase + "-" + picker.field + "-l"
							}, {
								option: (0, vue.withCtx)(({ option }) => [option.$isLabel ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_25$6, (0, vue.toDisplayString)(option.$groupLabel), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_26$6, [
									(0, vue.createElementVNode)("span", _hoisted_27$6, (0, vue.toDisplayString)(option.number), 1),
									(0, vue.createElementVNode)("span", {
										class: (0, vue.normalizeClass)([
											"sl-pos-tile",
											"is-sm",
											option.tile.cls
										]),
										title: option.tile.title
									}, (0, vue.toDisplayString)(option.tile.label), 11, _hoisted_28$6),
									(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(option.name), 1)
								]))]),
								noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).noResult), 1)]),
								_: 1
							}, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"options",
								"placeholder",
								"custom-label",
								"aria-labelledby"
							])]);
						}), 128)),
						(0, vue.createElementVNode)("div", _hoisted_29$5, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: idBase + "-comment"
						}, (0, vue.toDisplayString)((0, vue.unref)(s).comment), 9, _hoisted_30$5), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: idBase + "-comment",
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.comment = $event),
							type: "text",
							class: "sl-ge-w-full",
							onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(submit, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_31$5), [[vue.vModelText, form.comment]])])
					])]),
					_: 1
				}, 8, [
					"open",
					"title",
					"close-label"
				]);
			};
		}
	};
	// src/vue/admin-game/components/GameEvents.vue
	var _hoisted_1$20 = { class: "sl-te-ch" };
	var _hoisted_2$19 = { class: "sl-te-ci" };
	var _hoisted_3$18 = { class: "sl-te-cc" };
	var _hoisted_4$17 = {
		key: 0,
		class: "sl-ge-rostrip"
	};
	var _hoisted_5$16 = ["href"];
	var _hoisted_6$15 = {
		key: 1,
		class: "sl-ge-evbar"
	};
	var _hoisted_7$15 = { class: "sl-ge-evbar-l" };
	var _hoisted_8$15 = ["onClick"];
	var _hoisted_9$14 = ["src"];
	var _hoisted_10$13 = {
		key: 1,
		"aria-hidden": "true"
	};
	var _hoisted_11$12 = ["aria-expanded"];
	var _hoisted_12$11 = {
		key: 0,
		class: "sl-ge-evmore-m"
	};
	var _hoisted_13$11 = ["onClick"];
	var _hoisted_14$11 = ["src"];
	var _hoisted_15$10 = {
		key: 1,
		"aria-hidden": "true"
	};
	var _hoisted_16$10 = {
		key: 1,
		class: "sl-ge-qa-note"
	};
	var _hoisted_17$9 = ["href"];
	var _hoisted_18$9 = {
		key: 2,
		class: "sl-ge-tl"
	};
	var _hoisted_19$8 = { class: "sl-ge-tl-cols" };
	var _hoisted_20$8 = ["src"];
	var _hoisted_21$8 = ["src"];
	var _hoisted_22$6 = ["aria-expanded", "onClick"];
	var _hoisted_23$6 = { class: "sl-ge-perh-l" };
	var _hoisted_24$5 = { class: "sl-ge-perh-c" };
	var _hoisted_25$5 = { class: "sl-ge-perh-s" };
	var _hoisted_26$5 = ["data-ev"];
	var _hoisted_27$5 = ["onClick"];
	var _hoisted_28$5 = { class: "sl-ge-evt" };
	var _hoisted_29$4 = { class: "sl-ge-evn" };
	var _hoisted_30$4 = { class: "sl-ge-evp" };
	var _hoisted_31$4 = { class: "sl-ge-evy" };
	var _hoisted_32$4 = { class: "sl-te-badge is-warn" };
	var _hoisted_33$4 = { class: "sl-ge-eva" };
	var _hoisted_34$4 = ["aria-label", "onClick"];
	var _hoisted_35$4 = ["onClick"];
	var _hoisted_36$4 = ["title"];
	var _hoisted_37$4 = ["src"];
	var _hoisted_38$4 = {
		key: 1,
		"aria-hidden": "true"
	};
	var _hoisted_39$4 = ["src"];
	var _hoisted_40$4 = { class: "sl-ge-evn" };
	var _hoisted_41$4 = { class: "sl-ge-evp" };
	var _hoisted_42$4 = { class: "sl-ge-evy" };
	var _hoisted_43$4 = {
		key: 0,
		class: "sl-ge-evno"
	};
	var _hoisted_44$4 = { class: "sl-ge-eva" };
	var _hoisted_45$3 = ["aria-label", "onClick"];
	var _hoisted_46$3 = { class: "sl-ge-evc" };
	var _hoisted_47$3 = { class: "sl-ge-evt" };
	var _hoisted_48$3 = {
		key: 0,
		class: "sl-ge-evsc"
	};
	var _hoisted_49$3 = ["data-ev"];
	var _hoisted_50$3 = ["onClick"];
	var _hoisted_51$3 = { class: "sl-ge-eva" };
	var _hoisted_52$3 = ["aria-label", "onClick"];
	var _hoisted_53$3 = {
		key: 3,
		class: "sl-ge-evempty"
	};
	var _hoisted_54$3 = { class: "sl-ge-evempty-i" };
	var _hoisted_55$3 = { class: "sl-te-cf" };
	var _hoisted_56$3 = { class: "sl-te-cf-r" };
	var _hoisted_57$2 = ["href"];
	var QUICK = 6;
	var _sfc_main$21 = {
		__name: "GameEvents",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			const s = __props.s;
			const setupUrl = payload.urls?.sportSetup || "";
			const teams = {
				home: payload.teams?.home || {},
				away: payload.teams?.away || {}
			};
			const allTypes = eventTypes.map((type) => typeOf(type.name));
			const quickTypes = allTypes.slice(0, QUICK);
			const moreTypes = allTypes.slice(QUICK);
			const moreOpen = (0, vue.ref)(false);
			const moreWrap = (0, vue.ref)(null);
			function onDocClick(event) {
				if (moreOpen.value && moreWrap.value && !moreWrap.value.contains(event.target)) moreOpen.value = false;
			}
			function onDocKey(event) {
				if ("Escape" === event.key && moreOpen.value) moreOpen.value = false;
			}
			(0, vue.onMounted)(() => {
				document.addEventListener("click", onDocClick);
				document.addEventListener("keydown", onDocKey);
			});
			(0, vue.onBeforeUnmount)(() => {
				document.removeEventListener("click", onDocClick);
				document.removeEventListener("keydown", onDocKey);
			});
			const sectionList = (0, vue.computed)(() => sections(s.periodN, s.afterPeriod));
			const folded = (0, vue.reactive)(new Set(sectionList.value.slice(0, -1).map((section) => section.key)));
			function isOpen(section) {
				return !section.label || !folded.has(section.key);
			}
			function toggle(section) {
				if (folded.has(section.key)) folded.delete(section.key);
				else folded.add(section.key);
			}
			function onDrop(key, next) {
				dropInSection(sectionList.value, key, next);
			}
			function playerName(event) {
				if (!event.player) return "";
				return personOf("player", String(event.player))?.name || "#" + event.player;
			}
			function mainLine(event) {
				return playerName(event) || typeOf(event.type).label;
			}
			function subLine(event) {
				const type = typeOf(event.type);
				const out = type.isSub && event.player_out ? personOf("player", String(event.player_out))?.name || "#" + event.player_out : "";
				if (out) return type.label + " · " + (event.player ? s.forPlayer(out) : s.playerOffName(out));
				return event.player ? type.label : "";
			}
			function endText(section) {
				const score = isPremium ? section.end.score.trim() : "";
				return score ? s.endOf(section.label) + " · " + score : s.endOf(section.label);
			}
			function iconStyle(type) {
				return type.icon ? null : teamAvatarStyle(type.color);
			}
			function avatarStyle(side, event) {
				return personOf("player", String(event.player))?.photo ? null : teamAvatarStyle(teams[side].color);
			}
			const dialogOpen = (0, vue.ref)(false);
			const dialogEvent = (0, vue.ref)(null);
			const dialogType = (0, vue.ref)("");
			let returnFocus = null;
			function openNew(type) {
				moreOpen.value = false;
				returnFocus = document.activeElement;
				dialogEvent.value = null;
				dialogType.value = type;
				dialogOpen.value = true;
			}
			function openEdit(event) {
				if (live) return;
				returnFocus = document.activeElement;
				dialogEvent.value = event;
				dialogType.value = "";
				dialogOpen.value = true;
			}
			function onItemClick(domEvent, event) {
				if (!domEvent.target.closest(".sl-te-grip")) openEdit(event);
			}
			function onDialogClose() {
				dialogOpen.value = false;
				(0, vue.nextTick)(() => {
					if (returnFocus && document.body.contains(returnFocus)) returnFocus.focus();
				});
			}
			function reveal(uid) {
				const section = sectionList.value.find((item) => item.events.some((event) => event.uid === uid) || item.end?.uid === uid);
				if (section) folded.delete(section.key);
			}
			const periodOptions = (0, vue.computed)(() => {
				const list = sectionList.value;
				if (!list.some((section) => section.end)) return [];
				const options = list.map((section) => ({
					key: section.key,
					label: section.label
				}));
				if (!list.some((section) => "open" === section.key)) options.push({
					key: "open",
					label: s.afterPeriod(list[list.length - 1].label)
				});
				return options;
			});
			const lastPeriod = (0, vue.ref)("");
			const defaultPeriod = (0, vue.computed)(() => {
				const options = periodOptions.value;
				if (lastPeriod.value && options.some((option) => option.key === lastPeriod.value)) return lastPeriod.value;
				const closed = options.filter((option) => "open" !== option.key);
				return "finished" === state.status && closed.length ? closed[closed.length - 1].key : "open";
			});
			function onSaved(uid, period) {
				if (!dialogEvent.value && period) lastPeriod.value = period;
				reveal(uid);
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)([
					"sl-te-card",
					"sl-ge-ev",
					{ "sl-ge-ro": (0, vue.unref)(live) }
				]) }, [
					(0, vue.createElementVNode)("div", _hoisted_1$20, [
						(0, vue.createElementVNode)("span", _hoisted_2$19, [(0, vue.createVNode)(_sfc_main$32, {
							name: "events",
							size: 20
						})]),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)((0, vue.unref)(s).gameEvents), 1),
						(0, vue.createElementVNode)("span", _hoisted_3$18, (0, vue.toDisplayString)((0, vue.unref)(eventCount)()), 1)
					]),
					(0, vue.unref)(live) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_4$17, [
						(0, vue.createVNode)(_sfc_main$32, {
							name: "lock",
							size: 16
						}),
						(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).liveEventsLocked), 1),
						(0, vue.unref)(live).deskUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
							key: 0,
							href: (0, vue.unref)(live).deskUrl
						}, (0, vue.toDisplayString)((0, vue.unref)(s).openLiveDesk), 9, _hoisted_5$16)) : (0, vue.createCommentVNode)("", true)
					])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_6$15, [(0, vue.unref)(eventTypes).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
						(0, vue.createElementVNode)("span", _hoisted_7$15, (0, vue.toDisplayString)((0, vue.unref)(s).addLabel), 1),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(quickTypes), (type) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: type.name,
								type: "button",
								class: "button button-compact sl-ge-evadd",
								onClick: ($event) => openNew(type.name)
							}, [(0, vue.createElementVNode)("span", {
								class: "sl-ge-evic is-sm",
								style: (0, vue.normalizeStyle)(iconStyle(type))
							}, [type.icon ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: type.icon,
								alt: ""
							}, null, 8, _hoisted_9$14)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_10$13, (0, vue.toDisplayString)(type.label.slice(0, 1).toUpperCase()), 1))], 4), (0, vue.createTextVNode)((0, vue.toDisplayString)(type.label), 1)], 8, _hoisted_8$15);
						}), 128)),
						(0, vue.unref)(moreTypes).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
							key: 0,
							ref_key: "moreWrap",
							ref: moreWrap,
							class: "sl-ge-evmore"
						}, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-compact sl-ge-evadd",
							"aria-expanded": moreOpen.value ? "true" : "false",
							onClick: _cache[0] || (_cache[0] = ($event) => moreOpen.value = !moreOpen.value)
						}, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).more), 1), _cache[1] || (_cache[1] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-arrow-down-alt2",
							"aria-hidden": "true"
						}, null, -1))], 8, _hoisted_11$12), moreOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_12$11, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(moreTypes), (type) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: type.name,
								type: "button",
								class: "sl-ge-evmore-i",
								onClick: ($event) => openNew(type.name)
							}, [(0, vue.createElementVNode)("span", {
								class: "sl-ge-evic is-sm",
								style: (0, vue.normalizeStyle)(iconStyle(type))
							}, [type.icon ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: type.icon,
								alt: ""
							}, null, 8, _hoisted_14$11)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_15$10, (0, vue.toDisplayString)(type.label.slice(0, 1).toUpperCase()), 1))], 4), (0, vue.createTextVNode)((0, vue.toDisplayString)(type.label), 1)], 8, _hoisted_13$11);
						}), 128))])) : (0, vue.createCommentVNode)("", true)], 512)) : (0, vue.createCommentVNode)("", true)
					], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_16$10, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).noEventTypes) + " ", 1), (0, vue.createElementVNode)("a", {
						href: (0, vue.unref)(setupUrl),
						target: "_blank"
					}, (0, vue.toDisplayString)((0, vue.unref)(s).sportSetup), 9, _hoisted_17$9)]))])),
					(0, vue.unref)(timeline).events.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_18$9, [(0, vue.createElementVNode)("div", _hoisted_19$8, [
						(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(teams.home.title), 1), teams.home.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: teams.home.logo,
							alt: ""
						}, null, 8, _hoisted_20$8)) : (0, vue.createCommentVNode)("", true)]),
						_cache[2] || (_cache[2] = (0, vue.createElementVNode)("div", null, null, -1)),
						(0, vue.createElementVNode)("div", null, [teams.away.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: teams.away.logo,
							alt: ""
						}, null, 8, _hoisted_21$8)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(teams.away.title), 1)])
					]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(sectionList.value, (section) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: section.key }, [
							section.label ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 0,
								type: "button",
								class: "sl-ge-perh",
								"aria-expanded": isOpen(section) ? "true" : "false",
								onClick: ($event) => toggle(section)
							}, [
								(0, vue.createElementVNode)("span", _hoisted_23$6, [
									(0, vue.createElementVNode)("span", {
										class: (0, vue.normalizeClass)(["dashicons", isOpen(section) ? "dashicons-arrow-down-alt2" : "dashicons-arrow-right-alt2"]),
										"aria-hidden": "true"
									}, null, 2),
									(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(section.label), 1),
									(0, vue.createElementVNode)("span", _hoisted_24$5, (0, vue.toDisplayString)((0, vue.unref)(s).eventsN(section.events.length)), 1)
								]),
								(0, vue.createElementVNode)("span", _hoisted_25$5, (0, vue.toDisplayString)((0, vue.unref)(isPremium) && section.end ? section.end.score : ""), 1),
								_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", null, null, -1))
							], 8, _hoisted_22$6)) : (0, vue.createCommentVNode)("", true),
							(0, vue.withDirectives)((0, vue.createVNode)((0, vue.unref)(lo), {
								"model-value": section.events,
								class: "sl-ge-evl",
								group: "sl-ge-ev",
								handle: ".sl-te-grip",
								disabled: !!(0, vue.unref)(live),
								"force-fallback": true,
								animation: 150,
								"onUpdate:modelValue": (next) => onDrop(section.key, next)
							}, {
								default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(section.events, (event) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
										key: event.uid,
										class: (0, vue.normalizeClass)(["sl-ge-evr", "is-" + (0, vue.unref)(sideOf)(event)]),
										"data-ev": event.uid
									}, ["other" === (0, vue.unref)(sideOf)(event) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
										key: 0,
										class: "sl-ge-evi is-other is-click",
										onClick: ($event) => onItemClick($event, event)
									}, [
										_cache[5] || (_cache[5] = (0, vue.createElementVNode)("span", {
											class: "sl-te-grip",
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
										(0, vue.createElementVNode)("span", _hoisted_28$5, (0, vue.toDisplayString)(event.time), 1),
										(0, vue.createElementVNode)("span", _hoisted_29$4, [(0, vue.createElementVNode)("span", _hoisted_30$4, (0, vue.toDisplayString)(mainLine(event)), 1), (0, vue.createElementVNode)("span", _hoisted_31$4, (0, vue.toDisplayString)(subLine(event)), 1)]),
										(0, vue.createElementVNode)("span", _hoisted_32$4, (0, vue.toDisplayString)((0, vue.unref)(s).teamNotInGame), 1),
										(0, vue.createElementVNode)("span", _hoisted_33$4, [(0, vue.createElementVNode)("button", {
											type: "button",
											class: "sl-te-ib",
											"aria-label": (0, vue.unref)(s).editEventNamed(mainLine(event)),
											onClick: (0, vue.withModifiers)(($event) => openEdit(event), ["stop"])
										}, [..._cache[4] || (_cache[4] = [(0, vue.createElementVNode)("span", {
											class: "dashicons dashicons-edit",
											"aria-hidden": "true"
										}, null, -1)])], 8, _hoisted_34$4)])
									], 8, _hoisted_27$5)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(SIDES), (side) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
											key: side,
											class: (0, vue.normalizeClass)(["sl-ge-evs", "is-" + side])
										}, [side === (0, vue.unref)(sideOf)(event) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
											key: 0,
											class: "sl-ge-evi is-click",
											onClick: ($event) => onItemClick($event, event)
										}, [
											_cache[7] || (_cache[7] = (0, vue.createElementVNode)("span", {
												class: "sl-te-grip",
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
											(0, vue.createElementVNode)("span", {
												class: "sl-ge-evic",
												style: (0, vue.normalizeStyle)(iconStyle((0, vue.unref)(typeOf)(event.type))),
												title: (0, vue.unref)(typeOf)(event.type).label
											}, [(0, vue.unref)(typeOf)(event.type).icon ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
												key: 0,
												src: (0, vue.unref)(typeOf)(event.type).icon,
												alt: ""
											}, null, 8, _hoisted_37$4)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_38$4, (0, vue.toDisplayString)((0, vue.unref)(typeOf)(event.type).label.slice(0, 1).toUpperCase()), 1))], 12, _hoisted_36$4),
											event.player ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
												key: 0,
												class: "sl-te-av is-md",
												style: (0, vue.normalizeStyle)(avatarStyle(side, event))
											}, [(0, vue.unref)(personOf)("player", String(event.player))?.photo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
												key: 0,
												src: (0, vue.unref)(personOf)("player", String(event.player)).photo,
												alt: ""
											}, null, 8, _hoisted_39$4)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(initials)(playerName(event))), 1)], 64))], 4)) : (0, vue.createCommentVNode)("", true),
											(0, vue.createElementVNode)("span", _hoisted_40$4, [
												(0, vue.createElementVNode)("span", _hoisted_41$4, (0, vue.toDisplayString)(mainLine(event)), 1),
												(0, vue.createElementVNode)("span", _hoisted_42$4, (0, vue.toDisplayString)(subLine(event)), 1),
												event.comment ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_43$4, (0, vue.toDisplayString)(event.comment), 1)) : (0, vue.createCommentVNode)("", true)
											]),
											(0, vue.createElementVNode)("span", _hoisted_44$4, [(0, vue.createElementVNode)("button", {
												type: "button",
												class: "sl-te-ib",
												"aria-label": (0, vue.unref)(s).editEventNamed(mainLine(event)),
												onClick: (0, vue.withModifiers)(($event) => openEdit(event), ["stop"])
											}, [..._cache[6] || (_cache[6] = [(0, vue.createElementVNode)("span", {
												class: "dashicons dashicons-edit",
												"aria-hidden": "true"
											}, null, -1)])], 8, _hoisted_45$3)])
										], 8, _hoisted_35$4)) : (0, vue.createCommentVNode)("", true)], 2);
									}), 128)), (0, vue.createElementVNode)("div", _hoisted_46$3, [(0, vue.createElementVNode)("span", _hoisted_47$3, (0, vue.toDisplayString)(event.time), 1), (0, vue.unref)(isPremium) && event.score ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_48$3, (0, vue.toDisplayString)(event.score), 1)) : (0, vue.createCommentVNode)("", true)])], 64))], 10, _hoisted_26$5);
								}), 128))]),
								_: 2
							}, 1032, [
								"model-value",
								"disabled",
								"onUpdate:modelValue"
							]), [[vue.vShow, isOpen(section)]]),
							section.end ? (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 1,
								class: "sl-ge-evx",
								"data-ev": section.end.uid
							}, [(0, vue.createElementVNode)("span", {
								class: "sl-ge-evx-c is-click",
								onClick: ($event) => onItemClick($event, section.end)
							}, [
								(0, vue.createVNode)(_sfc_main$32, {
									name: "clock",
									size: 16
								}),
								(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(endText(section)), 1),
								(0, vue.createElementVNode)("span", _hoisted_51$3, [(0, vue.createElementVNode)("button", {
									type: "button",
									class: "sl-te-ib",
									"aria-label": (0, vue.unref)(s).editEventNamed(endText(section)),
									onClick: (0, vue.withModifiers)(($event) => openEdit(section.end), ["stop"])
								}, [..._cache[8] || (_cache[8] = [(0, vue.createElementVNode)("span", {
									class: "dashicons dashicons-edit",
									"aria-hidden": "true"
								}, null, -1)])], 8, _hoisted_52$3)])
							], 8, _hoisted_50$3)], 8, _hoisted_49$3)), [[vue.vShow, isOpen(section) || !section.label]]) : (0, vue.createCommentVNode)("", true)
						], 64);
					}), 128))])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_53$3, [(0, vue.createElementVNode)("span", _hoisted_54$3, [(0, vue.createVNode)(_sfc_main$32, {
						name: "events",
						size: 24
					})]), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(live) ? (0, vue.unref)(s).liveNoEvents : (0, vue.unref)(s).noEvents), 1)])),
					(0, vue.createElementVNode)("div", _hoisted_55$3, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(live) ? "" : (0, vue.unref)(s).footEvents), 1), (0, vue.createElementVNode)("span", _hoisted_56$3, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).setupEvents) + " ", 1), (0, vue.createElementVNode)("a", {
						href: (0, vue.unref)(setupUrl),
						target: "_blank"
					}, (0, vue.toDisplayString)((0, vue.unref)(s).sportSetup), 9, _hoisted_57$2)])]),
					(0, vue.createVNode)(_sfc_main$22, {
						s: (0, vue.unref)(s),
						open: dialogOpen.value,
						event: dialogEvent.value,
						"preset-type": dialogType.value,
						periods: periodOptions.value,
						"default-period": defaultPeriod.value,
						onSaved,
						onClose: onDialogClose
					}, null, 8, [
						"s",
						"open",
						"event",
						"preset-type",
						"periods",
						"default-period"
					])
				], 2);
			};
		}
	};
	// ../../anwp-sheet/src/core/keymap.js
	/**
	* Key map: turn a keydown into a grid command, or null to leave the key to the browser.
	*
	* Pure module - no DOM, no Vue. It reads only plain fields of the event (`key`, `code`, `keyCode`,
	* `isComposing`, modifiers), so tests pass plain objects.
	*
	* Rules: PLAN.md "Keyboard map", A4 (IME / AltGr / e.code), A5 (Esc, Backspace), A9 (RTL arrows).
	*
	* - **null = not ours.** The component must not `preventDefault` and must let the event bubble: an
	*   unhandled Esc still closes a WP dialog, Ctrl+F still finds, the caret still moves in edit mode.
	* - **Copy / cut / paste are not commands.** Ctrl+C / X / V return null so the browser fires `copy` /
	*   `cut` / `paste` on the focus input and the grid reads `event.clipboardData` there (A3).
	* - Every command carries `prevent`: true for all but `typeEdit`, which must NOT `preventDefault` - the
	*   browser then inserts the key into the freshly opened editor, so IME, dead keys and AltGr work (A4).
	* - Shortcut letters match `e.code` (the physical key), so Ctrl+Z works on a Cyrillic layout.
	* - Ctrl+Alt is AltGr on Windows / Linux (Polish ą, ę, ł): never a shortcut, always typing.
	* - On macOS Cmd plays Ctrl's part ("mod"); Ctrl+Space / Shift+Space stay literal on every platform.
	*/
	/** Grid modes. `enter` = editing after typing (arrows commit), `edit` = F2 / double-click (arrows move the caret). */
	var MODE_NAVIGATE = "navigate";
	var MODE_ENTER = "enter";
	var MODE_EDIT = "edit";
	var ARROWS = {
		ArrowUp: [-1, 0],
		ArrowDown: [1, 0],
		ArrowLeft: [0, -1],
		ArrowRight: [0, 1]
	};
	/**
	* True while an IME composes: shortcuts (Enter included) belong to the IME (A4).
	*
	* @param {object} e Keydown event.
	* @returns {boolean}
	*/
	function isComposing(e) {
		return true === e.isComposing || 229 === e.keyCode;
	}
	/**
	* True when the key would type a character: one grapheme, a dead key, or the IME `Process` key, with no
	* Ctrl / Cmd held (Ctrl+Alt counts as AltGr outside macOS).
	*
	* @param {object}  e   Keydown event.
	* @param {boolean} mac
	* @returns {boolean}
	*/
	function isTypingKey(e, mac) {
		const key = e.key;
		if ("string" !== typeof key || "" === key) return false;
		if (e.metaKey || e.ctrlKey && (mac || !e.altKey)) return false;
		return "Dead" === key || "Process" === key || 1 === [...key].length;
	}
	Object.keys(ARROWS);
	function command(type, args = {}, prevent = true) {
		return {
			type,
			prevent,
			...args
		};
	}
	/**
	* Resolve a keydown.
	*
	* Commands (navigate mode):
	* - `move` {dRow, dCol, extend, toEdge} - arrows, Shift / Ctrl modifiers (selection `moveBy`).
	* - `tab` {back} - Tab / Shift+Tab (selection `moveTab`).
	* - `home` {where: 'start'|'end', extend, toGrid} - Home / End, Ctrl+Home / Ctrl+End.
	* - `page` {dir: -1|1, extend} - PageUp / PageDown.
	* - `edit` {clear} - Enter / F2 keep the value (caret at end); Backspace outside macOS opens it cleared.
	* - `typeEdit` - a typing key / IME start opens the editor empty; `prevent` is false.
	* - `clear` - Delete, and Backspace on macOS: clear the range.
	* - `undo`, `redo`, `fillDown` (Ctrl+D), `fillRange` (Ctrl+Enter), `selectAll`, `selectRows`
	*   (Shift+Space), `selectColumns` (Ctrl+Space), `insertRows` (Ctrl+Shift+= / Ctrl+NumpadAdd),
	*   `deleteRows` (Ctrl+- / Ctrl+NumpadSubtract), `openPicker` (Alt+ArrowDown), `collapse` (Esc with a range),
	*   `openMenu` (Shift+F10, the ContextMenu key: the context menu at the active cell).
	* - `moveRows` {dir: -1|1} - Alt+Shift+ArrowUp / Down (Option on macOS): the range's rows move one row (G7). Only with
	*   `reorder`; without it the combo is not ours.
	*
	* Commands (edit modes):
	* - `commit` {then} - Enter / Shift+Enter / Tab / Shift+Tab, and arrows in `enter` mode; `then` is the
	*   navigate command to run after a successful commit (editor lock, A5: a failed commit stops there).
	*   Enter's `then` is `enter` {back} (selection `moveEnter`), Tab's is `tab`: both walk inside a range.
	* - `commit` {fill: true} - Ctrl+Enter: commit and fill the range with the value.
	* - `cancel` - Esc. `newline` - Alt+Enter (textarea; the component ignores it elsewhere).
	* - `toggleEditMode` - F2 switches `enter` <-> `edit` (Excel). `openPicker` - Alt+ArrowDown.
	*
	* @param {object} e Keydown event (or a plain object with its fields).
	* @param {{mode?: string, mac?: boolean, rtl?: boolean, collapsed?: boolean, released?: boolean, reorder?: boolean}} [state]
	*        `collapsed` = the range is one cell (an Esc then has nothing to do and bubbles).
	*        `released` = an idle Esc came last: Tab / Shift+Tab then leave the grid (WCAG 2.1.2).
	*        `reorder` = the grid moves rows (its `reorder` prop): Alt+Shift+ArrowUp / Down are `moveRows`.
	* @returns {null|{type: string, prevent: boolean}}
	*/
	function resolveKey(e, { mode = MODE_NAVIGATE, mac = false, rtl = false, collapsed = true, released = false, reorder = false } = {}) {
		if (isComposing(e)) return "navigate" === mode ? command("typeEdit", {}, false) : null;
		if ("navigate" === mode) return resolveNavigate(e, mac, rtl, collapsed, released, reorder);
		return resolveEdit(e, mode, mac, rtl);
	}
	function modifiers(e, mac) {
		return {
			mod: mac ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.altKey && !e.metaKey,
			shift: e.shiftKey,
			alt: e.altKey
		};
	}
	function arrow(e, rtl) {
		const delta = ARROWS[e.key];
		if (!delta) return null;
		return [delta[0], rtl && delta[1] ? -delta[1] : delta[1]];
	}
	function resolveNavigate(e, mac, rtl, collapsed, released, reorder) {
		const { mod, shift, alt } = modifiers(e, mac);
		const delta = arrow(e, rtl);
		if (delta) {
			if (alt && !mod && !shift && "ArrowDown" === e.key) return command("openPicker");
			if (reorder && alt && shift && !e.ctrlKey && !e.metaKey && 0 === delta[1]) return command("moveRows", { dir: delta[0] });
			if (alt || e.ctrlKey && mac) return null;
			return command("move", {
				dRow: delta[0],
				dCol: delta[1],
				extend: shift,
				toEdge: mod
			});
		}
		if (" " === e.key && e.ctrlKey && !e.altKey && !e.metaKey) return command("selectColumns");
		if (" " === e.key && shift && !e.ctrlKey && !e.metaKey) return command("selectRows");
		if (mod) return resolveModShortcut(e, shift);
		if (alt && !isTypingKey(e, mac)) return null;
		switch (e.key) {
			case "Tab": return released ? null : command("tab", { back: shift });
			case "Enter": return shift ? null : command("edit", { clear: false });
			case "F2": return command("edit", { clear: false });
			case "Home":
			case "End": return command("home", {
				where: "Home" === e.key ? "start" : "end",
				extend: shift,
				toGrid: false
			});
			case "PageUp":
			case "PageDown": return command("page", {
				dir: "PageUp" === e.key ? -1 : 1,
				extend: shift
			});
			case "Delete": return command("clear");
			case "Backspace": return mac ? command("clear") : command("edit", { clear: true });
			case "Escape": return collapsed ? null : command("collapse");
			case "ContextMenu": return command("openMenu");
			case "F10": return shift ? command("openMenu") : null;
		}
		if (isTypingKey(e, mac)) return command("typeEdit", {}, false);
		return null;
	}
	function resolveModShortcut(e, shift) {
		switch (e.code) {
			case "KeyZ": return command(shift ? "redo" : "undo");
			case "KeyY": return shift ? null : command("redo");
			case "KeyD": return shift ? null : command("fillDown");
			case "KeyA": return shift ? null : command("selectAll");
			case "Equal": return shift ? command("insertRows") : null;
			case "NumpadAdd": return command("insertRows");
			case "Minus":
			case "NumpadSubtract": return shift ? null : command("deleteRows");
		}
		switch (e.key) {
			case "Enter": return shift ? null : command("fillRange");
			case "Home":
			case "End": return command("home", {
				where: "Home" === e.key ? "start" : "end",
				extend: shift,
				toGrid: true
			});
		}
		return null;
	}
	function resolveEdit(e, mode, mac, rtl) {
		const { mod, shift, alt } = modifiers(e, mac);
		const delta = arrow(e, rtl);
		if (delta) {
			if (alt && !mod && !shift && "ArrowDown" === e.key) return command("openPicker");
			if ("enter" !== mode || alt || mod || e.ctrlKey && mac) return null;
			return command("commit", { then: command("move", {
				dRow: delta[0],
				dCol: delta[1],
				extend: shift,
				toEdge: false
			}) });
		}
		switch (e.key) {
			case "Enter":
				if (alt && !mod) return command("newline");
				if (mod) return shift ? null : command("commit", { fill: true });
				return command("commit", { then: command("enter", { back: shift }) });
			case "Tab": return mod || alt ? null : command("commit", { then: command("tab", { back: shift }) });
			case "Escape": return command("cancel");
			case "F2": return command("toggleEditMode");
		}
		return null;
	}
	// ../../anwp-sheet/src/core/selection.js
	/**
	* Selection: one active cell + one rectangular range, keyboard navigation, paste mapping.
	*
	* Pure module - no DOM, no Vue. Every function returns a new selection object; none mutates.
	*
	* Coordinates are **view** coordinates: `row` is the row's index in the displayed order, `col` the index
	* among the *visible* columns in display order. The component maps them to `_rid` and column names, so a
	* hidden column is never selected, navigated into or pasted into.
	*
	* A selection is `{ row, col, anchorRow, anchorCol, focusRow, focusCol }`:
	* - `row` / `col` - the active cell (Excel's white cell): where typing and Enter go. It stays put while
	*   Shift extends the range, and may sit inside the range rather than on a corner (Ctrl+A keeps it).
	* - `anchorRow` / `anchorCol` - the fixed corner of the range; the active cell itself after a click or a
	*   Shift+Arrow from a collapsed selection.
	* - `focusRow` / `focusCol` - the moving corner, the one Shift+Arrow / Shift+click moves.
	* The range is the rectangle between anchor and focus.
	*
	* The grid size comes in a `ctx` object: `{ rows, cols }`, both >= 1 (the grid always has min-rows), plus
	* the optional callbacks each function names.
	*
	* Rules: PLAN.md "Keyboard map", "Selection, clipboard, rows", A3 (paste), A11 (Ctrl+Arrow data edge).
	*/
	/**
	* A selection collapsed onto one cell.
	*
	* @param {number} [row=0]
	* @param {number} [col=0]
	* @returns {{row: number, col: number, anchorRow: number, anchorCol: number, focusRow: number, focusCol: number}}
	*/
	function createSelection(row = 0, col = 0) {
		return {
			row,
			col,
			anchorRow: row,
			anchorCol: col,
			focusRow: row,
			focusCol: col
		};
	}
	/**
	* The selected rectangle, inclusive.
	*
	* @param {object} sel Selection.
	* @returns {{top: number, left: number, bottom: number, right: number}}
	*/
	function getRange(sel) {
		return {
			top: Math.min(sel.anchorRow, sel.focusRow),
			left: Math.min(sel.anchorCol, sel.focusCol),
			bottom: Math.max(sel.anchorRow, sel.focusRow),
			right: Math.max(sel.anchorCol, sel.focusCol)
		};
	}
	/**
	* @param {object} sel Selection.
	* @returns {boolean} True when the range is the active cell alone.
	*/
	function isCollapsed(sel) {
		return sel.anchorRow === sel.focusRow && sel.anchorCol === sel.focusCol;
	}
	/**
	* @param {object} sel Selection.
	* @param {number} row
	* @param {number} col
	* @returns {boolean} True when the cell is inside the range.
	*/
	function inRange(sel, row, col) {
		const r = getRange(sel);
		return row >= r.top && row <= r.bottom && col >= r.left && col <= r.right;
	}
	function clamp$1(value, max) {
		return Math.max(0, Math.min(value, max));
	}
	/**
	* Keep a selection inside the grid after rows or columns went away (row delete, column hidden).
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @returns {object} Selection.
	*/
	function clampSelection(sel, ctx) {
		const maxRow = ctx.rows - 1;
		const maxCol = ctx.cols - 1;
		return {
			row: clamp$1(sel.row, maxRow),
			col: clamp$1(sel.col, maxCol),
			anchorRow: clamp$1(sel.anchorRow, maxRow),
			anchorCol: clamp$1(sel.anchorCol, maxCol),
			focusRow: clamp$1(sel.focusRow, maxRow),
			focusCol: clamp$1(sel.focusCol, maxCol)
		};
	}
	/**
	* Place the moving corner: with `extend` the active cell and the anchor stay and the focus corner moves;
	* without it the selection collapses onto the target.
	*
	* When extending would leave the active cell outside the range (Ctrl+A with the active cell mid-grid,
	* then Shift+Up past it), the anchor snaps back to the active cell, so the range always holds it.
	*/
	function place$1(sel, row, col, ctx, extend) {
		row = clamp$1(row, ctx.rows - 1);
		col = clamp$1(col, ctx.cols - 1);
		if (extend) {
			const next = {
				...sel,
				focusRow: row,
				focusCol: col
			};
			if (!inRange(next, sel.row, sel.col)) {
				next.anchorRow = sel.row;
				next.anchorCol = sel.col;
			}
			return next;
		}
		return createSelection(row, col);
	}
	/**
	* Ctrl+Arrow along one line of cells (A11 - Excel's "data edge"; none of the 7 grids we read has it).
	*
	* - The current cell and the next one both hold data: go to the last filled cell of that run.
	* - Otherwise (the current cell is empty, or the next one is): skip the empty cells to the next filled
	*   one; with none left, stop at the grid edge.
	*
	* @param {number}   start   Index the jump starts from.
	* @param {number}   step    -1 or 1.
	* @param {number}   last    Highest valid index.
	* @param {function} isEmpty `( index ) => boolean`.
	* @returns {number} Target index.
	*/
	function dataEdge(start, step, last, isEmpty) {
		const inside = (i) => i >= 0 && i <= last;
		let i = start + step;
		if (!inside(i)) return start;
		if (!isEmpty(start) && !isEmpty(i)) {
			while (inside(i + step) && !isEmpty(i + step)) i += step;
			return i;
		}
		while (inside(i) && isEmpty(i)) i += step;
		return inside(i) ? i : i - step;
	}
	/**
	* Arrow keys: move one cell, or to the data edge.
	*
	* Without `extend` the move starts from the active cell (Excel: an arrow with a range selected moves from
	* the active cell and collapses); with `extend` it starts from the focus corner.
	*
	* @param {object} sel  Selection.
	* @param {number} dRow -1, 0 or 1.
	* @param {number} dCol -1, 0 or 1. RTL swaps Left / Right in the key map, not here (A9).
	* @param {{rows: number, cols: number, isEmpty?: function}} ctx `isEmpty( row, col )` is needed for `toEdge`;
	*        without it every cell counts as empty, so the jump goes to the grid edge.
	* @param {{extend?: boolean, toEdge?: boolean}} [opts] `extend` = Shift, `toEdge` = Ctrl / Cmd.
	* @returns {object} Selection.
	*/
	function moveBy(sel, dRow, dCol, ctx, { extend = false, toEdge = false } = {}) {
		let row = extend ? sel.focusRow : sel.row;
		let col = extend ? sel.focusCol : sel.col;
		if (toEdge) {
			const isEmpty = ctx.isEmpty || (() => true);
			if (dRow) row = dataEdge(row, Math.sign(dRow), ctx.rows - 1, (r) => isEmpty(r, col));
			if (dCol) col = dataEdge(col, Math.sign(dCol), ctx.cols - 1, (c) => isEmpty(row, c));
		} else {
			row += dRow;
			col += dCol;
		}
		return place$1(sel, row, col, ctx, extend);
	}
	/**
	* Home / End: first / last column of the current row. With `toGrid` (Ctrl+Home / Ctrl+End): the first /
	* last cell of the grid.
	*
	* @param {object} sel Selection.
	* @param {'start'|'end'} where
	* @param {{rows: number, cols: number}} ctx
	* @param {{extend?: boolean, toGrid?: boolean}} [opts]
	* @returns {object} Selection.
	*/
	function moveHome(sel, where, ctx, { extend = false, toGrid = false } = {}) {
		const end = "end" === where;
		let row = extend ? sel.focusRow : sel.row;
		const col = end ? ctx.cols - 1 : 0;
		if (toGrid) row = end ? ctx.rows - 1 : 0;
		return place$1(sel, row, col, ctx, extend);
	}
	/**
	* PageUp / PageDown: move by one page of rows, same column, clamped to the grid.
	*
	* @param {object} sel Selection.
	* @param {-1|1}   dir -1 = PageUp, 1 = PageDown.
	* @param {{rows: number, cols: number, pageSize: number}} ctx `pageSize` = rows that fit in the viewport.
	* @param {{extend?: boolean}} [opts]
	* @returns {object} Selection.
	*/
	function movePage(sel, dir, ctx, { extend = false } = {}) {
		const step = Math.max(1, ctx.pageSize || 1);
		return place$1(sel, (extend ? sel.focusRow : sel.row) + dir * step, extend ? sel.focusCol : sel.col, ctx, extend);
	}
	/**
	* Move the active cell one step inside the range, keeping the range (Excel / Sheets / LibreOffice block
	* entry: select a block, type, Tab or Enter to the next cell of the block).
	*
	* Tab walks row by row (right, then the next row's first range column); Enter walks column by column
	* (down, then the next column's top). Past the last cell it wraps to the first, and `back` walks the
	* other way.
	*
	* @param {object}  sel      Selection with a range.
	* @param {boolean} rowMajor True for Tab, false for Enter.
	* @param {boolean} back     Shift.
	* @returns {object} Selection.
	*/
	function cycleInRange(sel, rowMajor, back) {
		const r = getRange(sel);
		const step = back ? -1 : 1;
		let row = sel.row;
		let col = sel.col;
		if (rowMajor) {
			col += step;
			if (col > r.right || col < r.left) {
				col = back ? r.right : r.left;
				row += step;
				if (row > r.bottom || row < r.top) row = back ? r.bottom : r.top;
			}
		} else {
			row += step;
			if (row > r.bottom || row < r.top) {
				row = back ? r.bottom : r.top;
				col += step;
				if (col > r.right || col < r.left) col = back ? r.right : r.left;
			}
		}
		return {
			...sel,
			row,
			col
		};
	}
	/**
	* Enter / Shift+Enter after a commit: down / up from the active cell, clamped (no new row - Excel).
	* Inside a range the active cell walks the range column by column and the range stays.
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @param {{back?: boolean}} [opts] `back` = Shift.
	* @returns {object} Selection.
	*/
	function moveEnter(sel, ctx, { back = false } = {}) {
		if (!isCollapsed(sel)) return cycleInRange(sel, false, back);
		return place$1(sel, sel.row + (back ? -1 : 1), sel.col, ctx, false);
	}
	/**
	* Tab / Shift+Tab: right / left from the active cell, wrapping to the next / previous row.
	*
	* Inside a range the active cell walks the range row by row and the range stays (never appends).
	*
	* With one cell selected, Tab on the last cell of the last row asks for a new row: `appendRow` is true
	* and the selection already points at the first cell of that row (`row === ctx.rows`), so the component
	* adds the row and then applies the selection. Shift+Tab on the first cell stays put.
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @param {{back?: boolean}} [opts] `back` = Shift.
	* @returns {{selection: object, appendRow: boolean}}
	*/
	function moveTab(sel, ctx, { back = false } = {}) {
		if (!isCollapsed(sel)) return {
			selection: cycleInRange(sel, true, back),
			appendRow: false
		};
		const lastCol = ctx.cols - 1;
		const lastRow = ctx.rows - 1;
		let row = sel.row;
		let col = sel.col + (back ? -1 : 1);
		if (col > lastCol) {
			col = 0;
			row++;
		} else if (col < 0) {
			col = lastCol;
			row--;
		}
		if (row < 0) return {
			selection: createSelection(0, 0),
			appendRow: false
		};
		if (row > lastRow) return {
			selection: createSelection(lastRow + 1, 0),
			appendRow: true
		};
		return {
			selection: createSelection(row, col),
			appendRow: false
		};
	}
	/**
	* Click / Shift+click: select one cell, or extend the range to it.
	*
	* @param {object} sel Selection.
	* @param {number} row
	* @param {number} col
	* @param {{rows: number, cols: number}} ctx
	* @param {{extend?: boolean}} [opts]
	* @returns {object} Selection.
	*/
	function selectCell(sel, row, col, ctx, { extend = false } = {}) {
		return place$1(sel, row, col, ctx, extend);
	}
	/**
	* Ctrl+A: the whole grid. The active cell stays where it was.
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @returns {object} Selection.
	*/
	function selectAll(sel, ctx) {
		return selectRect(sel, 0, 0, ctx.rows - 1, ctx.cols - 1);
	}
	/**
	* Shift+Space / a row-number click: the rows of the current range, every column.
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @returns {object} Selection.
	*/
	function selectRows(sel, ctx) {
		const r = getRange(sel);
		return selectRect(sel, r.top, 0, r.bottom, ctx.cols - 1);
	}
	/**
	* Ctrl+Space / a header click: the columns of the current range, every row.
	*
	* @param {object} sel Selection.
	* @param {{rows: number, cols: number}} ctx
	* @returns {object} Selection.
	*/
	function selectColumns(sel, ctx) {
		const r = getRange(sel);
		return selectRect(sel, 0, r.left, ctx.rows - 1, r.right);
	}
	/**
	* A full rectangle that keeps the active cell where it is (pulled inside when it isn't). The anchor is
	* the corner nearest the active cell (ties go top / start), the focus the opposite one, so a following
	* Shift+Arrow moves the far edge.
	*/
	function selectRect(sel, top, left, bottom, right) {
		const row = clampBetween(sel.row, top, bottom);
		const col = clampBetween(sel.col, left, right);
		const anchorTop = row - top <= bottom - row;
		const anchorLeft = col - left <= right - col;
		return {
			row,
			col,
			anchorRow: anchorTop ? top : bottom,
			anchorCol: anchorLeft ? left : right,
			focusRow: anchorTop ? bottom : top,
			focusCol: anchorLeft ? right : left
		};
	}
	function clampBetween(value, min, max) {
		return Math.max(min, Math.min(value, max));
	}
	/**
	* Map a parsed clipboard matrix onto the grid (A3, "Selection, clipboard, rows").
	*
	* - Anchor = the range's top-left cell, which is the active cell when the range is collapsed.
	* - Columns are the visible ones in display order (view coordinates); a clipboard wider than the cells
	*   right of the anchor loses its extra columns, counted in `clippedCols`.
	* - Rows grow: `addRows` is how many rows the component must append before applying `writes`.
	* - Read-only cells are skipped but keep their position: the value meant for them is dropped, the next
	*   value still lands in the next column (no shift - the H2a bug). Counted in `skipped`.
	* - Tiling: along each axis the clipboard repeats when the selected range is an exact multiple of it
	*   (Excel / jspreadsheet `copyPaste.js:241-277`), otherwise it is pasted once. A 1x1 clipboard therefore
	*   fills any range. Handsontable's modulo rule (`copyPaste.ts:797-845`) also writes partial tiles, which
	*   cuts a pasted record in half without a warning - not taken.
	* - Values stay raw strings; the column `parse` hook runs on them later, same path as typing.
	*
	* @param {string[][]} matrix Output of `parseTSV` / the HTML paste parser.
	* @param {object}     sel    Selection.
	* @param {{rows: number, cols: number, isReadOnly?: function}} ctx `isReadOnly( row, col )` is asked for
	*        new rows too (`row >= ctx.rows`, no row data yet) - a column-level `readOnly: true` must still hold
	*        there; a `(row) => bool` lock answers false for a row that doesn't exist.
	* @returns {null|{writes: {row: number, col: number, value: string}[], addRows: number, skipped: number,
	*          clippedCols: number, selection: object}} null when there is nothing to paste. `selection`
	*          covers the pasted block.
	*/
	function mapPaste(matrix, sel, ctx) {
		if (!Array.isArray(matrix) || 0 === matrix.length || 0 === matrix[0].length) return null;
		const range = getRange(sel);
		const clipRows = matrix.length;
		const clipCols = matrix[0].length;
		const selRows = range.bottom - range.top + 1;
		const selCols = range.right - range.left + 1;
		const outRows = 0 === selRows % clipRows ? selRows : clipRows;
		let outCols = 0 === selCols % clipCols ? selCols : clipCols;
		const room = ctx.cols - range.left;
		const clippedCols = Math.max(0, outCols - room);
		outCols = Math.min(outCols, room);
		const isReadOnly = ctx.isReadOnly || (() => false);
		const writes = [];
		let skipped = 0;
		for (let r = 0; r < outRows; r++) {
			const row = range.top + r;
			const source = matrix[r % clipRows];
			for (let c = 0; c < outCols; c++) {
				const col = range.left + c;
				if (isReadOnly(row, col)) {
					skipped++;
					continue;
				}
				writes.push({
					row,
					col,
					value: source[c % clipCols] ?? ""
				});
			}
		}
		return {
			writes,
			addRows: Math.max(0, range.top + outRows - ctx.rows),
			skipped,
			clippedCols,
			selection: {
				row: range.top,
				col: range.left,
				anchorRow: range.top,
				anchorCol: range.left,
				focusRow: range.top + outRows - 1,
				focusCol: range.left + outCols - 1
			}
		};
	}
	// ../../anwp-sheet/src/core/dates.js
	/**
	* Dates, times and durations: typed / pasted text -> the stored ISO value, or the text kept with a flag.
	*
	* Pure module - no DOM, no Vue. Rules: PLAN.md "Column schema" (storage is ISO: `YYYY-MM-DD`, `HH:MM`,
	* `YYYY-MM-DD HH:MM`; `duration` = `MM:SS`, minutes may pass 59), D7 (pasted locale dates: day / month
	* order `auto` | `dmy` | `mdy`, Auto only when unambiguous), D13 (a date that isn't real is red: the server's
	* `DATE` column and `DateTime::createFromFormat` would store something else).
	*
	* Every parser returns `{ value, flag }`: a valid input comes back normalised with `flag: null`; an invalid
	* one comes back as typed with `{ level, code, vars? }` (A5 - keep + flag, never drop). Running a parser on
	* its own output changes nothing, so the store can re-check stored values with the same function.
	*/
	var YEAR_FIRST = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/;
	var YEAR_LAST = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/;
	var TIME = /^(\d{1,2}):(\d{2})(?::(00))?$/;
	var DURATION = /^(\d+)(?::(\d{2}))?$/;
	var pad = (n) => String(n).padStart(2, "0");
	/**
	* @param {number} year
	* @param {number} month 1-12.
	* @returns {number}
	*/
	function daysInMonth(year, month) {
		return new Date(Date.UTC(year, month, 0)).getUTCDate();
	}
	/** `YYYY-MM-DD` -> `[y, m, d]` (numbers), or null when it isn't a real ISO date. */
	function splitIso(iso) {
		const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso ?? ""));
		return m && isoDate(+m[1], +m[2], +m[3]) ? [
			+m[1],
			+m[2],
			+m[3]
		] : null;
	}
	function fromUtc(ms) {
		const d = new Date(ms);
		return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
	}
	/**
	* @param {string} iso `YYYY-MM-DD`.
	* @param {number} n   Days, negative = back.
	* @returns {string}
	*/
	function addDays(iso, n) {
		const [y, m, d] = splitIso(iso);
		return fromUtc(Date.UTC(y, m - 1, d + n));
	}
	/**
	* Same day of another month, clamped to its last day: Jan 31 + 1 -> Feb 28 (29 in a leap year).
	*
	* @param {string} iso `YYYY-MM-DD`.
	* @param {number} n   Months, negative = back.
	* @returns {string}
	*/
	function addMonths(iso, n) {
		const [y, m, d] = splitIso(iso);
		const total = y * 12 + (m - 1) + n;
		const year = Math.floor(total / 12);
		const month = total - year * 12 + 1;
		return isoDate(year, month, Math.min(d, daysInMonth(year, month)));
	}
	/**
	* Six weeks around a month (a fixed 42 days, so the calendar keeps its height as months change).
	*
	* @param {number} year
	* @param {number} month     1-12.
	* @param {number} weekStart 0 = Sunday ... 6 = Saturday (WP `start_of_week`).
	* @returns {{iso: string, day: number, out: boolean}[]} `out` = a day of the month before or after.
	*/
	function monthGrid(year, month, weekStart = 1) {
		const first = Date.UTC(year, month - 1, 1);
		const lead = (new Date(first).getUTCDay() - weekStart + 7) % 7;
		const days = [];
		for (let i = 0; i < 42; i++) {
			const d = new Date(first + (i - lead) * 864e5);
			days.push({
				iso: fromUtc(d.getTime()),
				day: d.getUTCDate(),
				out: d.getUTCMonth() !== month - 1
			});
		}
		return days;
	}
	/**
	* Weekday names from the week's first day on, in `locale` (`Intl.DateTimeFormat`).
	*
	* @param {string|undefined} locale
	* @param {number}           weekStart 0 = Sunday.
	* @param {'short'|'long'}   [width]
	* @returns {string[]} Seven names.
	*/
	function weekdayNames(locale, weekStart = 1, width = "short") {
		const fmt = new Intl.DateTimeFormat(locale, {
			weekday: width,
			timeZone: "UTC"
		});
		return Array.from({ length: 7 }, (_, i) => fmt.format(Date.UTC(2023, 0, 1 + (weekStart + i) % 7)));
	}
	function isoDate(year, month, day) {
		if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return "";
		return year + "-" + pad(month) + "-" + pad(day);
	}
	function bad(text, code, vars) {
		return {
			value: text,
			flag: vars ? {
				level: "error",
				code,
				vars
			} : {
				level: "error",
				code
			}
		};
	}
	/**
	* @param {*}                      raw
	* @param {'auto'|'dmy'|'mdy'} [order] Day / month order of year-last dates (D7).
	* @returns {{value: string, flag: object|null}} `ambiguousDate` (warn) carries `vars: {first, second}` -
	*          the two ISO readings, day-first first.
	*/
	function parseDate(raw, order = "auto") {
		const text = null === raw || void 0 === raw ? "" : String(raw).trim();
		if ("" === text) return {
			value: "",
			flag: null
		};
		let m = YEAR_FIRST.exec(text);
		if (m) {
			const iso = isoDate(+m[1], +m[2], +m[3]);
			return iso ? {
				value: iso,
				flag: null
			} : bad(text, "notDate");
		}
		m = YEAR_LAST.exec(text);
		if (!m) return bad(text, "notDate");
		const a = +m[1];
		const b = +m[2];
		const y = +m[3];
		const dmy = isoDate(y, b, a);
		const mdy = isoDate(y, a, b);
		if ("dmy" === order || "mdy" === order) {
			const iso = "dmy" === order ? dmy : mdy;
			return iso ? {
				value: iso,
				flag: null
			} : bad(text, "notDate");
		}
		if (dmy && mdy && dmy !== mdy) return {
			value: text,
			flag: {
				level: "warn",
				code: "ambiguousDate",
				vars: {
					first: dmy,
					second: mdy
				}
			}
		};
		return dmy || mdy ? {
			value: dmy || mdy,
			flag: null
		} : bad(text, "notDate");
	}
	/**
	* Clock time, 00:00-23:59. `7:05` -> `07:05`; `17:30:00` (Excel) -> `17:30`; other seconds are kept + flagged
	* (dropping them would store something other than what was typed).
	*
	* @param {*} raw
	* @returns {{value: string, flag: object|null}}
	*/
	function parseTime(raw) {
		const text = null === raw || void 0 === raw ? "" : String(raw).trim();
		if ("" === text) return {
			value: "",
			flag: null
		};
		const m = TIME.exec(text);
		if (!m || +m[1] > 23 || +m[2] > 59) return bad(text, "notTime");
		return {
			value: pad(+m[1]) + ":" + m[2],
			flag: null
		};
	}
	/**
	* Date + space or `T` + time. A date alone is kept as a date (the server appends `00:00`,
	* `class-anwpfl-data-port.php:1777`).
	*
	* @param {*}                      raw
	* @param {'auto'|'dmy'|'mdy'} [order]
	* @returns {{value: string, flag: object|null}}
	*/
	function parseDateTime(raw, order = "auto") {
		const text = null === raw || void 0 === raw ? "" : String(raw).trim();
		if ("" === text) return {
			value: "",
			flag: null
		};
		const parts = text.split(/\s*T\s*|\s+/);
		if (parts.length > 2) return bad(text, "notDate");
		const date = parseDate(parts[0], order);
		if (date.flag) return {
			value: text,
			flag: date.flag
		};
		if (1 === parts.length) return date;
		const time = parseTime(parts[1]);
		return time.flag ? {
			value: text,
			flag: time.flag
		} : {
			value: date.value + " " + time.value,
			flag: null
		};
	}
	/**
	* Minutes and seconds (S1 "Time Played"): minutes may pass 59 (`120:00`), seconds 00-59. A bare number is
	* minutes: `84` -> `84:00` (owner, 2026-11-04).
	*
	* @param {*} raw
	* @returns {{value: string, flag: object|null}}
	*/
	function parseDuration(raw) {
		const text = null === raw || void 0 === raw ? "" : String(raw).trim();
		if ("" === text) return {
			value: "",
			flag: null
		};
		const m = DURATION.exec(text);
		if (!m || m[2] && +m[2] > 59) return bad(text, "notDuration");
		return {
			value: String(+m[1]) + ":" + (m[2] || "00"),
			flag: null
		};
	}
	/** Column type -> the native input's `type` (T5 grid editor, T8 dialog field). */
	var NATIVE_TYPES = {
		date: "date",
		time: "time",
		datetime: "datetime-local"
	};
	var NATIVE_ISO = {
		date: /^\d{4}-\d{2}-\d{2}$/,
		time: /^\d{2}:\d{2}$/,
		datetime: /^(\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2}))?$/
	};
	/**
	* A stored value in the native input's form: `datetime` gets the `T` (a date-only one opens at `T00:00`);
	* a value the input can't show (flagged text, an ambiguous date) gives '' - the input opens empty.
	*
	* @param {'date'|'time'|'datetime'} type
	* @param {*}                        value
	* @returns {string}
	*/
	function nativeValue(type, value) {
		const m = NATIVE_ISO[type]?.exec(null === value || void 0 === value ? "" : String(value));
		if (!m) return "";
		return "datetime" === type ? m[1] + "T" + (m[2] || "00:00") : m[0];
	}
	// ../../anwp-sheet/src/core/options.js
	/**
	* Options of a `dropdown` column (P3): the cell stores the option's key and shows its label (D8: copy = label).
	*
	* Pure module - no DOM, no Vue. A `source` is `string[]` (key = label) or `[{id, name}]`. Its index is built
	* once per source array (WeakMap): a consumer that changes the options hands in a new array.
	*
	* Rule 1 (PLAN Phase 3): typed / pasted text is resolved by **label** only, trimmed and case-insensitive;
	* a stored value is checked as a key and never resolved again - a stored club key `12` is club 12, not the
	* club named "12". Typed text is never matched against keys either, so `7` can't silently become club id 7.
	*/
	var cache = /* @__PURE__ */ new WeakMap();
	/**
	* @param {*} text
	* @returns {string} Trimmed, lower case in the page's locale rules (labels are names: multibyte).
	*/
	function normLabel(text) {
		return String(text ?? "").trim().toLocaleLowerCase();
	}
	/**
	* The index of a source.
	*
	* @param {Array} source `string[]` or `[{id, name}]`.
	* @returns {{options: {key: *, label: string}[], byKey: Map<string, number>, byLabel: Map<string, number[]>}}
	*          `byKey` = String(key) -> option index; `byLabel` = normalised label -> option indexes.
	*/
	function optionIndex(source) {
		if (!Array.isArray(source)) return {
			options: [],
			byKey: /* @__PURE__ */ new Map(),
			byLabel: /* @__PURE__ */ new Map()
		};
		let index = cache.get(source);
		if (index) return index;
		const options = [];
		const byKey = /* @__PURE__ */ new Map();
		const byLabel = /* @__PURE__ */ new Map();
		for (const item of source) {
			const object = item && "object" === typeof item;
			const key = object ? item.id : item;
			if (void 0 === key || null === key || "" === key) continue;
			const label = String(object ? item.name ?? key : key);
			const at = options.length;
			const norm = normLabel(label);
			options.push({
				key,
				label
			});
			if (!byKey.has(String(key))) byKey.set(String(key), at);
			byLabel.set(norm, [...byLabel.get(norm) || [], at]);
		}
		index = {
			options,
			byKey,
			byLabel
		};
		cache.set(source, index);
		return index;
	}
	/**
	* Typed / pasted text -> an option.
	*
	* @param {Array} source
	* @param {*}     raw
	* @returns {{key: *}|{ambiguous: true}|null} null = no option has this label.
	*/
	function resolveOption(source, raw) {
		const { options, byLabel } = optionIndex(source);
		const hits = byLabel.get(normLabel(raw));
		if (!hits) return null;
		return 1 === hits.length ? { key: options[hits[0]].key } : { ambiguous: true };
	}
	/**
	* The text a dropdown cell shows and copies: the label of a stored key, else the value as it is (kept free
	* text, or a value the consumer loaded as a name).
	*
	* @param {Array} source
	* @param {*}     value
	* @returns {string}
	*/
	function labelOf(source, value) {
		if (void 0 === value || null === value || "" === value) return "";
		const { options, byKey } = optionIndex(source);
		const at = byKey.get(String(value));
		return void 0 === at ? String(value) : options[at].label;
	}
	/**
	* The flag of a stored dropdown value - checked, not resolved (rule 1). A known key is fine; so is text that
	* is exactly one option's label (rows loaded with names: the server resolves those, `data-port.php:2872`).
	*
	* @param {Array} source
	* @param {*}     value
	* @returns {null|{level: 'warn', code: 'notInList'|'ambiguousLabel'}}
	*/
	function checkOption(source, value) {
		if ("" === String(value ?? "").trim()) return null;
		const { byKey, byLabel } = optionIndex(source);
		if (byKey.has(String(value))) return null;
		const hits = byLabel.get(normLabel(value));
		if (!hits) return {
			level: "warn",
			code: "notInList"
		};
		return hits.length > 1 ? {
			level: "warn",
			code: "ambiguousLabel"
		} : null;
	}
	/**
	* The options matching what is typed: labels starting with it first, then labels containing it, each group
	* in source order. `parts` = the label split around the match, for the bold part (boards: Pickers dd).
	*
	* @param {Array} source
	* @param {*}     query Empty = every option.
	* @returns {{index: number, key: *, label: string, parts: [string, string, string]}[]}
	*/
	function filterOptions(source, query) {
		const { options } = optionIndex(source);
		const q = normLabel(query);
		const first = [];
		const then = [];
		options.forEach((option, index) => {
			if ("" === q) {
				first.push({
					index,
					...option,
					parts: [
						option.label,
						"",
						""
					]
				});
				return;
			}
			const lower = option.label.toLocaleLowerCase();
			const at = lower.indexOf(q);
			if (-1 === at) return;
			const parts = lower.length === option.label.length ? [
				option.label.slice(0, at),
				option.label.slice(at, at + q.length),
				option.label.slice(at + q.length)
			] : [
				option.label,
				"",
				""
			];
			(0 === at ? first : then).push({
				index,
				...option,
				parts
			});
		});
		return first.concat(then);
	}
	// ../../anwp-sheet/src/core/rows.js
	/**
	* Rows: stable row ids, blank rows, the cell / row state maps, range read-out, cell value parsing.
	*
	* Pure module - no DOM, no Vue. Rules: PLAN.md "Data API", "Row result", A3 (one parse path for paste and
	* typing), A6 (row ids generated once; state in a `rid:col` map that is replaced, never mutated).
	*
	* Rows are plain objects keyed by column name plus `_rid`. They are treated as immutable everywhere
	* (history.js shares row objects between the grid and its undo stack): a change makes a new row object.
	*/
	var lastRid = 0;
	/**
	* A new row id, unique on the page (every grid on the page shares this counter).
	*
	* @returns {string}
	*/
	function nextRid() {
		lastRid++;
		return "r" + lastRid.toString(36);
	}
	/**
	* A row with no values.
	*
	* @returns {{_rid: string}}
	*/
	function blankRow() {
		return { _rid: nextRid() };
	}
	/**
	* Give every row a `_rid` - once. A row that has one keeps it (results come back by id), a row without
	* one is copied with a new id; the input array and its rows are never changed.
	*
	* @param {object[]} rows
	* @returns {{rows: object[], changed: boolean}} `changed` = some row got an id (the caller hands the new
	*          array back to its owner, so the ids stick).
	*/
	function withRids(rows) {
		let changed = false;
		const seen = /* @__PURE__ */ new Set();
		return {
			rows: (rows || []).map((row) => {
				const rid = row && "string" === typeof row._rid && "" !== row._rid ? row._rid : "";
				if (rid && !seen.has(rid)) {
					seen.add(rid);
					return row;
				}
				changed = true;
				const copy = {
					...row || {},
					_rid: nextRid()
				};
				seen.add(copy._rid);
				return copy;
			}),
			changed
		};
	}
	/**
	* Pad to `min` rows with blank ones.
	*
	* @param {object[]} rows
	* @param {number}   min
	* @returns {object[]} The same array when long enough, else a new one.
	*/
	function padRows(rows, min) {
		if (rows.length >= min) return rows;
		const out = rows.slice();
		while (out.length < min) out.push(blankRow());
		return out;
	}
	/**
	* @param {*} value
	* @returns {boolean} True for '', null and undefined (a cell with no data).
	*/
	function isEmptyValue(value) {
		return void 0 === value || null === value || "" === value;
	}
	/**
	* @param {object}   row
	* @param {string[]} names Column names to look at (all columns, hidden ones too).
	* @returns {boolean} True when none of them holds a value.
	*/
	function isBlankRow(row, names) {
		return names.every((name) => isEmptyValue(row[name]));
	}
	/**
	* The text a cell shows and copies.
	*
	* @param {*} value
	* @returns {string}
	*/
	function cellText$2(value) {
		return isEmptyValue(value) ? "" : String(value);
	}
	/**
	* The text a cell of this column shows, copies and opens in the editor: a dropdown's label (D8), else the value.
	*
	* @param {object} column
	* @param {*}      value
	* @returns {string}
	*/
	function displayText(column, value) {
		return column && "dropdown" === column.type ? labelOf(column.source, value) : cellText$2(value);
	}
	/**
	* A checkbox cell's state (board States, checkbox): `true` on, `false` off or empty, `null` when the stored
	* value is no yes / no spelling (kept + red, shown as text). Copy still gives the stored value (`1` / `0`).
	*
	* @param {*} value
	* @returns {boolean|null}
	*/
	function checkState(value) {
		const text = cellText$2(value).trim();
		if (CHECK_ON.test(text)) return true;
		return "" === text || CHECK_OFF.test(text) ? false : null;
	}
	/**
	* A rectangle of cell texts, for copy.
	*
	* @param {object[]} rows  Rows in view order.
	* @param {string[]} names Column names in view order.
	* @param {{top: number, left: number, bottom: number, right: number}} range View coordinates, inclusive.
	* @param {function} [text] `( value, name ) => string` - the cell's text (`displayText` of its column).
	* @returns {string[][]}
	*/
	function rangeMatrix(rows, names, range, text = cellText$2) {
		const out = [];
		for (let r = range.top; r <= range.bottom; r++) {
			const row = rows[r] || {};
			const line = [];
			for (let c = range.left; c <= range.right; c++) line.push(text(row[names[c]], names[c]));
			out.push(line);
		}
		return out;
	}
	/**
	* Key of a cell in the state map. Row ids never hold `:`, so the first one splits it.
	*
	* @param {string} rid
	* @param {string} col Column name.
	* @returns {string}
	*/
	function cellKey(rid, col) {
		return rid + ":" + col;
	}
	/**
	* Set or remove cell states (flags) - returns a NEW map, so a `shallowRef` holding it triggers (A6, vxe's
	* replaced validator map).
	*
	* @param {Map<string, object>} map
	* @param {{rid: string, col: string, state: object|null}[]} changes `state: null` removes the cell's state.
	* @returns {Map<string, object>} The same map when nothing changed.
	*/
	function setCellStates(map, changes) {
		let out = null;
		for (const { rid, col, state } of changes) {
			const key = cellKey(rid, col);
			if (!state && !map.has(key)) continue;
			out = out || new Map(map);
			if (state) out.set(key, state);
			else out.delete(key);
		}
		return out || map;
	}
	/**
	* Drop the states of rows that are gone - from a cell map (`rid:col` keys) or a row map (`rid` keys).
	*
	* @param {Map<string, object>} map
	* @param {Set<string>}         alive Row ids still in the grid.
	* @returns {Map<string, object>} The same map when nothing was dropped.
	*/
	function pruneStates(map, alive) {
		let out = null;
		for (const key of map.keys()) {
			const rid = key.split(":")[0];
			if (!alive.has(rid)) {
				out = out || new Map(map);
				out.delete(key);
			}
		}
		return out || map;
	}
	/** Row result states (PLAN "Row result"). */
	var ROW_STATES = [
		"pending",
		"processing",
		"created",
		"updated",
		"skipped",
		"error",
		"stale"
	];
	/** States that report a finished import of the row: editing the row afterwards makes it `stale`. */
	var DONE_STATES = /* @__PURE__ */ new Set([
		"created",
		"updated",
		"skipped",
		"error"
	]);
	/**
	* Normalise a row result from the consumer: data only, links limited to http / https (the grid renders
	* them as `<a href>`; a `javascript:` URL must never reach the page).
	*
	* @param {object} result `{ state, message?, note?, links?: [{label, url}], details?: (string|{text, column})[], warn? }` -
	*        a detail naming a `column` gets a "Go to cell" button in the result popover (D10); `note` replaces
	*        `message` in the popover (the cell keeps the short `message`).
	* @returns {object|null} null for an unknown state; `details` come back as `{text, column}` (column '' = none).
	*/
	function normalizeRowState(result) {
		if (!result || !ROW_STATES.includes(result.state)) return null;
		const links = Array.isArray(result.links) ? result.links.filter((link) => link && isSafeUrl(link.url)).map((link) => ({
			label: cellText$2(link.label),
			url: String(link.url)
		})) : [];
		return {
			state: result.state,
			message: cellText$2(result.message),
			note: cellText$2(result.note),
			links,
			details: Array.isArray(result.details) ? result.details.map(normalizeDetail) : [],
			warn: true === result.warn
		};
	}
	function normalizeDetail(detail) {
		if (detail && "object" === typeof detail) return {
			text: cellText$2(detail.text),
			column: cellText$2(detail.column)
		};
		return {
			text: cellText$2(detail),
			column: ""
		};
	}
	/**
	* @param {*} url
	* @returns {boolean} True for an absolute http(s) URL.
	*/
	function isSafeUrl(url) {
		if ("string" !== typeof url) return false;
		try {
			const parsed = new URL(url);
			return "http:" === parsed.protocol || "https:" === parsed.protocol;
		} catch {
			return false;
		}
	}
	/**
	* Rows whose finished result goes stale because their data changed (the result no longer describes the
	* row: a re-import may create a duplicate).
	*
	* @param {Map<string, object>} rowStates
	* @param {Iterable<string>}    rids Rows whose cells changed.
	* @returns {Map<string, object>} New map, or the same one when no row went stale.
	*/
	function markStale(rowStates, rids) {
		let out = null;
		for (const rid of rids) {
			const current = rowStates.get(rid);
			if (current && DONE_STATES.has(current.state) && !current.blocked) {
				out = out || new Map(rowStates);
				out.set(rid, {
					...current,
					state: "stale"
				});
			}
		}
		return out || rowStates;
	}
	var NUMBER = /^[-+]?(\d+([.,]\d*)?|[.,]\d+)([eE][-+]?\d+)?$/;
	var CHECK_ON = /^(1|yes|y|true|on|x|✓|✔)$/i;
	var CHECK_OFF = /^(0|no|n|false|off)$/i;
	/** Type parsers: text -> `{ value, flag }`. Each is a no-op on its own output (the store re-checks stored values). */
	var TYPES = {
		number(text) {
			const trimmed = text.trim();
			if ("" === trimmed) return {
				value: "",
				flag: null
			};
			if (!NUMBER.test(trimmed)) return {
				value: text,
				flag: {
					level: "error",
					code: "notNumber"
				}
			};
			return {
				value: trimmed.replace(",", "."),
				flag: null
			};
		},
		checkbox(text) {
			const trimmed = text.trim();
			if ("" === trimmed) return {
				value: "",
				flag: null
			};
			if (CHECK_ON.test(trimmed) || CHECK_OFF.test(trimmed)) return {
				value: CHECK_ON.test(trimmed) ? "1" : "0",
				flag: null
			};
			return {
				value: text,
				flag: {
					level: "error",
					code: "notCheckbox"
				}
			};
		},
		date: (text, ctx) => parseDate(text, ctx.dateOrder),
		time: parseTime,
		datetime: (text, ctx) => parseDateTime(text, ctx.dateOrder),
		duration: parseDuration,
		dropdown(text, ctx, column) {
			const trimmed = text.trim();
			if ("" === trimmed) return {
				value: "",
				flag: null
			};
			const hit = resolveOption(column.source, trimmed);
			if (hit && !hit.ambiguous) return {
				value: hit.key,
				flag: null
			};
			return {
				value: text,
				flag: {
					level: "warn",
					code: hit ? "ambiguousLabel" : "notInList"
				}
			};
		}
	};
	function parseType(column, raw, row, ctx) {
		if ("function" === typeof column.parse) {
			const parsed = column.parse(raw, row);
			if (parsed && "object" === typeof parsed && "value" in parsed) return {
				value: parsed.value,
				flag: parsed.flag || null
			};
			return {
				value: parsed,
				flag: null
			};
		}
		const text = cellText$2(raw);
		const type = TYPES[column.type];
		if (!type) return {
			value: text,
			flag: null
		};
		const out = type(text, ctx, column);
		if (out.flag && "error" === out.flag.level && false === column.strict) return {
			value: out.value,
			flag: {
				...out.flag,
				level: "warn"
			}
		};
		return {
			value: out.value,
			flag: strictList(column, out.flag)
		};
	}
	/**
	* `strict: true` on a dropdown: text not in the list is red, not amber - the server can't store a name it
	* doesn't know (D13: red = the server would reject or change the value), so the row waits in the grid.
	*
	* @param {object}      column
	* @param {object|null} flag
	* @returns {object|null}
	*/
	function strictList(column, flag) {
		if (flag && "notInList" === flag.code && "dropdown" === column.type && true === column.strict) return {
			...flag,
			level: "error",
			code: "notInListStrict"
		};
		return flag ?? null;
	}
	/**
	* Typed or pasted text -> the stored value: the one input path for paste, typing and pickers (A3).
	*
	* Valid input comes back normalised (`1,5` -> `1.5` per D7, `13.04.2003` -> `2003-04-13`, `yes` -> `1`);
	* invalid input is **kept as typed** and flagged (A5). Flags shown in the grid come from `checkValue` on the
	* stored value, so the store never re-runs input-only resolution on a stored value.
	*
	* @param {object} column Column schema.
	* @param {*}      raw    Typed / pasted text.
	* @param {object} [row]  The row, for a `parse( raw, row )` hook.
	* @param {{dateOrder?: 'auto'|'dmy'|'mdy'}} [ctx]
	* @returns {{value: *, flag: null|{level: 'error'|'warn', code: string, vars?: object}}}
	*/
	function parseInput(column, raw, row, ctx = {}) {
		return parseType(column, raw, row, ctx);
	}
	/**
	* Does the column's flag depend on the rest of its row? Those are re-checked when any cell of the row changes.
	*
	* @param {object} column
	* @returns {boolean}
	*/
	function isRowRule(column) {
		return !!column.required || "function" === typeof column.validate;
	}
	/**
	* The flag of a stored value, in this order: type, `required`, `min` / `max` (amber), the column's
	* `validate( value, row )` hook (row-level: home = away). A blank row has no flags at all.
	*
	* @param {object}   column
	* @param {*}        value
	* @param {object}   [row]
	* @param {{dateOrder?: string, names?: string[]}} [ctx] `names` = every column name, for the blank-row test.
	* @returns {null|{level: 'error'|'warn', code: string, vars?: object, message?: string}}
	*/
	function checkValue(column, value, row, ctx = {}) {
		if (row && ctx.names && isBlankRow(row, ctx.names)) return null;
		const typed = "dropdown" === column.type && "function" !== typeof column.parse ? strictList(column, checkOption(column.source, value)) : parseType(column, value, row, ctx).flag;
		if (typed) return typed;
		const empty = "" === cellText$2(value).trim();
		if (empty && column.required) return {
			level: "error",
			code: "required"
		};
		if (!empty && "number" === column.type) {
			const n = Number(value);
			if (void 0 !== column.min && n < column.min) return {
				level: "warn",
				code: "belowMin",
				vars: { min: column.min }
			};
			if (void 0 !== column.max && n > column.max) return {
				level: "warn",
				code: "aboveMax",
				vars: { max: column.max }
			};
		}
		if ("function" === typeof column.validate) {
			const out = column.validate(value, row);
			if (out) {
				const object = "object" === typeof out;
				return {
					level: object && "warn" === out.level ? "warn" : "error",
					code: "custom",
					message: cellText$2(object ? out.message : out)
				};
			}
		}
		return null;
	}
	// ../../anwp-sheet/src/core/mask.js
	/**
	* Typing filters: masks (Tabulator syntax) and the duration filter.
	*
	* Pure module - no DOM, no Vue. Rules: PLAN.md "Phase 3 - Editors: build plan" P1 and rule 6 - a filter runs
	* on typed keys only; paste, drop and IME text skip it (pasted dates go through locale normalisation in
	* dates.js, so `02.11.2026` isn't mangled by `9999-99-99`).
	*
	* Mask syntax: `9` a digit, `A` a letter, `*` any character, anything else a literal. A filter takes the
	* editor's whole text and returns `{ text, ghost, caret }`: the text with disallowed characters dropped and
	* literals typed for the user, the rest of the mask as a hint (`_` per open slot, literals as they are), and
	* where the caret goes. Running a filter on its own output changes nothing.
	*/
	/** Built-in masks: typed dates and times are ISO only (boards: "Or type YYYY-MM-DD"). */
	var MASKS = {
		date: "9999-99-99",
		time: "99:99",
		datetime: "9999-99-99 99:99"
	};
	var SLOTS = "9A*";
	var isSlot = (m) => !!m && SLOTS.includes(m);
	function takes(m, ch) {
		if ("9" === m) return ch >= "0" && ch <= "9";
		return "*" === m || ch.toUpperCase() !== ch.toLowerCase();
	}
	/**
	* @param {string} mask
	* @param {string} text
	* @param {{autofill?: boolean, caret?: number}} [opts] `autofill` types the literals that follow the text
	*        (`2003` -> `2003-`); off while deleting, or Backspace could never remove them. `caret` = the caret in
	*        `text`, mapped into the result.
	* @returns {{text: string, ghost: string, caret: number}}
	*/
	function applyMask(mask, text, { autofill = true, caret } = {}) {
		let out = "";
		let at;
		for (let i = 0; i < text.length && out.length < mask.length; i++) {
			if (i === caret) at = out.length;
			const ch = text[i];
			const p = out.length;
			const m = mask[p];
			if (isSlot(m)) {
				if (takes(m, ch)) out += ch;
				else if ("9" === m && ch === mask[p + 1] && "9" === mask[p - 1] && !isSlot(mask[p - 2])) {
					out = out.slice(0, p - 1) + "0" + out[p - 1] + ch;
					at = void 0 !== at && at >= p - 1 ? at + 1 : at;
				}
				continue;
			}
			if (ch === m) {
				out += ch;
				continue;
			}
			let q = p;
			while (q < mask.length && !isSlot(mask[q])) q++;
			if (q < mask.length && takes(mask[q], ch)) out += mask.slice(p, q) + ch;
		}
		const end = void 0 === at;
		if (autofill && "" !== out) while (out.length < mask.length && !isSlot(mask[out.length])) out += mask[out.length];
		return {
			text: out,
			ghost: mask.slice(out.length).replace(/[9A*]/g, "_"),
			caret: end ? out.length : at
		};
	}
	/**
	* Duration typing (`MM:SS`, minutes may pass 59): `\d*:?\d{0,2}` - digits, one colon, at most two seconds
	* digits. Not a mask, because minutes have no fixed width; the ghost shows only after the colon (`84:1` + `_`).
	* `.` and `,` type the colon (D19: a phone's decimal keypad has none): `84.30` -> `84:30`, `84.5` -> `84:5`.
	*
	* @param {string} text
	* @param {{caret?: number}} [opts]
	* @returns {{text: string, ghost: string, caret: number}}
	*/
	function filterDuration(text, { caret } = {}) {
		let out = "";
		let colon = -1;
		let at;
		for (let i = 0; i < text.length; i++) {
			if (i === caret) at = out.length;
			const ch = text[i];
			if (ch >= "0" && ch <= "9") out += colon < 0 || out.length - colon < 3 ? ch : "";
			else if ((":" === ch || "." === ch || "," === ch) && colon < 0) {
				colon = out.length;
				out += ":";
			}
		}
		return {
			text: out,
			ghost: colon < 0 ? "" : "_".repeat(3 - out.length + colon),
			caret: void 0 === at ? out.length : at
		};
	}
	/**
	* The typing filter of a column: its `mask` (a string, or `false` for none), else the built-in one of its
	* type, else none.
	*
	* @param {object} column
	* @returns {null|function(string, object=): {text: string, ghost: string, caret: number}}
	*/
	function typingFilter(column) {
		if ("duration" === column.type) return filterDuration;
		const mask = void 0 === column.mask ? MASKS[column.type] : column.mask;
		return mask ? (text, opts) => applyMask(mask, text, opts) : null;
	}
	// ../../anwp-sheet/src/core/tsv.js
	/**
	* Clipboard text: parse pasted TSV, serialise a range for copy (TSV + Excel HTML).
	* The same parser reads a CSV file's text with `{ delimiter: ',' }` or `';'` (TL import, 2026-11-25).
	*
	* Pure module - no DOM, no Vue. The HTML *paste* path (DOMParser) lives in the DOM layer.
	* Rules: PLAN.md "Tips and gotchas" A1 (paste) and A2 (copy).
	*/
	/** Data attribute carrying the raw key of a cell whose label was copied (D8). */
	var RAW_ATTR = "data-anwp-sheet-raw";
	var COPY_NEEDS_QUOTE = /[\t\r\n]|^"/;
	var COPY_SPACERUN = /^[ \t]+|[ \t]+$|[ \t]*\t[ \t]*| {2,}/g;
	/**
	* Find the quote that closes a quoted field.
	*
	* A quote at field start opens a quoted field only when a structural closing quote follows: one that
	* is not doubled and sits before the delimiter, a line break or the end of the text. Anything else
	* (`"Best" player`, an unclosed `"abc`) is literal text - the `5'11"` trap jspreadsheet and Glide fall into.
	*
	* @param {string} text      Clipboard text.
	* @param {number} start     Index of the opening quote.
	* @param {string} delimiter Cell delimiter.
	* @returns {number} Index of the closing quote, or -1 when the field is not quoted.
	*/
	function findClosingQuote(text, start, delimiter) {
		let i = start + 1;
		while (true) {
			i = text.indexOf("\"", i);
			if (-1 === i) return -1;
			const next = text[i + 1];
			if ("\"" === next) {
				i += 2;
				continue;
			}
			if (void 0 === next || delimiter === next || "\n" === next || "\r" === next) return i;
			return -1;
		}
	}
	/**
	* Parse clipboard text (or a CSV file's text) into a rectangular matrix of strings.
	*
	* - Rows break on CRLF, LF or a lone CR; cells on the delimiter (tab by default).
	* - A leading byte order mark (U+FEFF, the UTF-8 BOM Excel writes in "CSV UTF-8") is dropped.
	* - Exactly one trailing line break is stripped (Excel always adds one; a second one is a real empty row).
	* - Excel-style quoted fields may hold the delimiter and line breaks; `""` inside them is a quote. Line
	*   breaks inside a cell are normalised to LF. A quote opens a field only at its very start, so
	*   `a, "b"` keeps ` "b"` as typed (Excel does the same).
	* - Ragged rows are padded with '' to the widest row (Tabulator cut them to the first row: FL-BUG-371).
	* - Values are not trimmed - column `parse` hooks decide.
	*
	* @param {string} text                Clipboard text (`text/plain`) or decoded file text.
	* @param {Object} [options]
	* @param {string} [options.delimiter] One character, not a quote or a line break; default tab.
	* @returns {string[][]} Rows of cells; [] for empty text.
	* @throws {TypeError} On a delimiter that isn't one usable character.
	*/
	function parseTSV(text, { delimiter = "	" } = {}) {
		if ("string" !== typeof delimiter || 1 !== delimiter.length || "\"" === delimiter || "\n" === delimiter || "\r" === delimiter) throw new TypeError("parseTSV: delimiter must be one character other than a quote or a line break");
		if ("string" !== typeof text) return [];
		if ("﻿" === text[0]) text = text.slice(1);
		if ("" === text) return [];
		const len = text.length;
		const rows = [];
		let row = [];
		let i = 0;
		while (true) {
			let value;
			if ("\"" === text[i]) {
				const close = findClosingQuote(text, i, delimiter);
				if (-1 !== close) {
					value = text.slice(i + 1, close).replace(/""/g, "\"").replace(/\r\n?/g, "\n");
					i = close + 1;
				}
			}
			if (void 0 === value) {
				let end = i;
				while (end < len && delimiter !== text[end] && "\n" !== text[end] && "\r" !== text[end]) end++;
				value = text.slice(i, end);
				i = end;
			}
			row.push(value);
			if (i >= len) {
				rows.push(row);
				break;
			}
			if (delimiter === text[i]) {
				i++;
				continue;
			}
			i += "\r" === text[i] && "\n" === text[i + 1] ? 2 : 1;
			rows.push(row);
			row = [];
			if (i >= len) break;
		}
		const width = rows.reduce((max, cells) => Math.max(max, cells.length), 0);
		for (const cells of rows) while (cells.length < width) cells.push("");
		return rows;
	}
	/**
	* Stringify a cell value; null and undefined become ''.
	*
	* @param {*} value Cell value.
	* @returns {string}
	*/
	function cellText$1(value) {
		return null === value || void 0 === value ? "" : String(value);
	}
	/**
	* Serialise a range as TSV for the clipboard.
	*
	* A cell is quoted when it holds a tab or line break, or starts with a quote (A2 - SheetClip quoted
	* on line breaks only). Rows join with CRLF, no trailing break - except when the last row is a single
	* empty cell, which needs one so `parseTSV` doesn't strip it.
	*
	* @param {Array<Array<*>>} rows Matrix of cell values (labels, not keys, for dropdowns - D8).
	* @returns {string}
	*/
	function toTSV(rows) {
		if (!rows.length) return "";
		const lines = rows.map((cells) => cells.map((value) => {
			const text = cellText$1(value);
			return COPY_NEEDS_QUOTE.test(text) ? "\"" + text.replace(/"/g, "\"\"") + "\"" : text;
		}).join("	"));
		let out = lines.join("\r\n");
		if ("" === lines[lines.length - 1]) out += "\r\n";
		return out;
	}
	/**
	* Escape text for HTML element content and attribute values.
	*
	* @param {string} text Raw text.
	* @returns {string}
	*/
	function escapeHtml(text) {
		return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
	}
	/**
	* Serialise a range as the `text/html` clipboard flavour (A2).
	*
	* - `br{mso-data-placement:same-cell}` keeps a line break inside one Excel cell.
	* - Whitespace a reader would collapse (2+ spaces, tabs, a space at a line edge) is wrapped in
	*   `mso-spacerun` spans - Excel keeps it, and so does our own HTML paste (src/dom/clipboard.js).
	* - When `raw` holds a key that differs from the shown label, it goes in `data-anwp-sheet-raw`, so a
	*   paste back into the grid restores keys while Excel shows labels (D8).
	*
	* @param {Array<Array<*>>} rows          Matrix of shown values (labels).
	* @param {Object}          [options]
	* @param {Array<Array<*>>} [options.raw] Matrix of raw values, same shape; omit when keys = labels.
	* @returns {string}
	*/
	function toHTML(rows, { raw } = {}) {
		return "<html><head><meta charset=\"utf-8\"><style>br{mso-data-placement:same-cell}</style></head><body><table><tbody>" + rows.map((cells, r) => {
			return "<tr>" + cells.map((value, c) => {
				const text = cellText$1(value);
				const rawCell = raw?.[r]?.[c];
				const content = text.split(/\r\n?|\n/).map((line) => escapeHtml(line).replace(COPY_SPACERUN, (run) => "<span style=\"mso-spacerun:yes\">" + run + "</span>")).join("<br>");
				return "<td" + (void 0 !== rawCell && null !== rawCell && String(rawCell) !== text ? " data-anwp-sheet-raw=\"" + escapeHtml(String(rawCell)) + "\"" : "") + ">" + content + "</td>";
			}).join("") + "</tr>";
		}).join("") + "</tbody></table></body></html>";
	}
	// ../../anwp-sheet/src/dom/clipboard.js
	/**
	* Read a paste: the `text/html` table first, `text/plain` TSV as the fallback (PLAN.md A1).
	*
	* Browser-only (DOMParser). Why HTML first - from captured LibreOffice 26.2 payloads
	* (test/fixtures/clipboard): its text/plain flattens in-cell line breaks and tabs to spaces, writes
	* `"quoted"` unquoted (reads as an Excel-quoted field) and drops a trailing empty row; the HTML keeps all three.
	*
	* Safety: the HTML is parsed with DOMParser into an inert document - scripts don't run and images
	* don't load - and nothing from it is ever inserted into the page. Only text is read out.
	*/
	var SKIP_TAGS = /* @__PURE__ */ new Set([
		"SCRIPT",
		"STYLE",
		"TEMPLATE",
		"NOSCRIPT",
		"TITLE",
		"HEAD",
		"COMMENT"
	]);
	var BLOCK_TAGS = /* @__PURE__ */ new Set([
		"P",
		"DIV",
		"LI",
		"H1",
		"H2",
		"H3",
		"H4",
		"H5",
		"H6",
		"BLOCKQUOTE",
		"PRE"
	]);
	var KEEP_SPACE = "";
	var KEEP_TAB = "";
	/**
	* Whether an element keeps its whitespace: `<pre>`, `white-space: pre / pre-wrap / break-spaces`, or
	* Excel's `mso-spacerun` span (how Excel writes runs of spaces).
	*
	* @param {Element} el  Element.
	* @param {string}  tag Upper-case tag name.
	* @returns {boolean}
	*/
	function keepsWhitespace(el, tag) {
		if ("PRE" === tag) return true;
		const style = (el.getAttribute("style") || "").toLowerCase();
		return /mso-spacerun\s*:\s*yes/.test(style) || /white-space\s*:\s*(pre|pre-wrap|break-spaces)\b/.test(style);
	}
	/**
	* Exact string from `data-sheets-value` (Google Sheets; LibreOffice writes it too): `{"1":2,"2":"text"}`.
	* Only for string cells (type 2) - numbers and dates keep the displayed text the user saw (a date's raw
	* value is a serial number, a percentage's raw value is a fraction).
	*
	* @param {HTMLTableCellElement} cell Table cell.
	* @returns {string|undefined}
	*/
	function sheetsString(cell) {
		const attr = cell.getAttribute("data-sheets-value");
		if (!attr) return;
		try {
			const value = JSON.parse(attr);
			return value && 2 === value["1"] && "string" === typeof value["2"] ? value["2"] : void 0;
		} catch {
			return;
		}
	}
	/**
	* Text of one cell as a browser renders it - the same rule for every source.
	*
	* - Source whitespace collapses to one space and is trimmed at line ends. This folds Excel's soft wrap
	*   (a source line break + indent inside long text), Numbers' `<br>` + newline, and the indentation a web
	*   page's table carries.
	* - Whitespace inside `<pre>`, `white-space: pre*` and Excel's `mso-spacerun` spans is kept exactly.
	* - `<br>` is a line break, but one that ends the cell adds no line (LibreOffice writes empty cells
	*   as `<td><br></td>`). Block children (`<p>`, `<div>`, ...) start new lines.
	* - No-break spaces become spaces.
	* String cells that carry `data-sheets-value` (Sheets, LibreOffice) don't come here - that value is exact.
	*
	* @param {HTMLTableCellElement} cell Table cell.
	* @returns {string}
	*/
	function cellText(cell) {
		let out = "";
		let endsWithBr = false;
		let pendingBreak = false;
		const atLineStart = () => "" === out || out.endsWith("\n");
		const lineBreak = () => {
			out = out.replace(/ +$/, "");
			if (!atLineStart()) out += "\n";
		};
		const walk = (node, keep) => {
			for (const child of node.childNodes) {
				if (3 === child.nodeType) {
					let text = child.data;
					if (keep) text = text.replace(/\r\n?/g, "\n").replace(/ /g, KEEP_SPACE).replace(/\t/g, KEEP_TAB);
					else {
						text = text.replace(/[\t\n\r\f ]+/g, " ");
						if (" " === text && (atLineStart() || out.endsWith(" ") || pendingBreak)) text = "";
						else if (atLineStart() || out.endsWith(" ")) text = text.replace(/^ /, "");
					}
					if (text) {
						if (pendingBreak) {
							lineBreak();
							pendingBreak = false;
							text = keep ? text : text.replace(/^ /, "");
						}
						out += text;
						endsWithBr = false;
					}
					continue;
				}
				if (1 !== child.nodeType) continue;
				const tag = child.tagName.toUpperCase();
				if (SKIP_TAGS.has(tag)) continue;
				if ("BR" === tag) {
					out = out.replace(/ +$/, "") + "\n";
					endsWithBr = true;
					pendingBreak = false;
					continue;
				}
				const keepChild = keep || keepsWhitespace(child, tag);
				if (BLOCK_TAGS.has(tag)) {
					lineBreak();
					pendingBreak = false;
					walk(child, keepChild);
					pendingBreak = true;
				} else walk(child, keepChild);
			}
		};
		walk(cell, keepsWhitespace(cell, cell.tagName.toUpperCase()));
		if (endsWithBr) out = out.slice(0, -1);
		return out.split("\n").map((line) => line.replace(/^ +| +$/g, "")).join("\n").replace(new RegExp(KEEP_SPACE, "g"), " ").replace(new RegExp(KEEP_TAB, "g"), "	").replace(/ /g, " ");
	}
	/**
	* Parse clipboard HTML into a matrix, or null when it holds no table (Word / web text) - the caller
	* then uses text/plain.
	*
	* Merged cells (colspan / rowspan, and Excel's `mso-ignore:colspan` overflow) put the value in the
	* top-left position and '' in the rest. Ragged rows are padded to the widest.
	*
	* @param {string}   html     Clipboard `text/html`.
	* @param {Function} [Parser] DOMParser constructor (injectable for tests).
	* @returns {{rows: string[][], raw: Array<Array<string|undefined>>|null}|null} `raw` holds our own
	*   copied keys (`data-anwp-sheet-raw`, D8) - untrusted input like any other paste.
	*/
	function parseClipboardHTML(html, Parser = globalThis.DOMParser) {
		if ("string" !== typeof html || !/<table[\s>]/i.test(html) || !Parser) return null;
		const table = new Parser().parseFromString(html, "text/html").querySelector("table");
		if (!table || !table.rows.length) return null;
		const trs = Array.from(table.rows);
		const rows = trs.map(() => []);
		const raw = trs.map(() => []);
		let hasRaw = false;
		trs.forEach((tr, r) => {
			let c = 0;
			for (const cell of tr.cells) {
				while (void 0 !== rows[r][c]) c++;
				const value = sheetsString(cell) ?? cellText(cell);
				const rawValue = cell.getAttribute(RAW_ATTR);
				const colSpan = Math.max(1, cell.colSpan || 1);
				const rowSpan = Math.min(Math.max(1, cell.rowSpan || 1), trs.length - r);
				for (let dr = 0; dr < rowSpan; dr++) for (let dc = 0; dc < colSpan; dc++) {
					const first = 0 === dr && 0 === dc;
					rows[r + dr][c + dc] = first ? value : "";
					raw[r + dr][c + dc] = first && null !== rawValue ? rawValue : void 0;
				}
				hasRaw = hasRaw || null !== rawValue;
				c += colSpan;
			}
		});
		const width = rows.reduce((max, cells) => Math.max(max, cells.length), 0);
		for (let r = 0; r < rows.length; r++) {
			for (let c = 0; c < width; c++) if (void 0 === rows[r][c]) rows[r][c] = "";
			raw[r].length = width;
		}
		return {
			rows,
			raw: hasRaw ? raw : null
		};
	}
	/**
	* Read a paste event's data: the HTML table when there is one, else the TSV text.
	* Use `event.clipboardData` inside the paste event - never the async clipboard API (permission prompts
	* in Safari / Firefox); that one is only for the mobile Paste button.
	*
	* @param {DataTransfer} data     `event.clipboardData` (anything with `getData( type )`).
	* @param {Function}     [Parser] DOMParser constructor.
	* @returns {{rows: string[][], raw: Array<Array<string|undefined>>|null, source: 'html'|'text'}}
	*/
	function readClipboard(data, Parser = globalThis.DOMParser) {
		const html = data?.getData("text/html") || "";
		const fromHtml = html ? parseClipboardHTML(html, Parser) : null;
		if (fromHtml) return {
			...fromHtml,
			source: "html"
		};
		return {
			rows: parseTSV(data?.getData("text/plain") || ""),
			raw: null,
			source: "text"
		};
	}
	/**
	* Read the system clipboard through the async API, HTML first like a paste event (A1) - for the menu's
	* Paste and the paste box's Paste button, never for a key press (that has a paste event).
	*
	* @param {Clipboard} [clipboard] `navigator.clipboard` (injectable for tests).
	* @param {Function}  [Parser]    DOMParser constructor.
	* @returns {Promise<{rows: string[][], raw: Array|null, source: 'html'|'text'}|null>} null when the browser
	*   refused it or has no async clipboard (an http:// admin).
	*/
	async function readSystemClipboard(clipboard = globalThis.navigator?.clipboard, Parser = globalThis.DOMParser) {
		const data = {};
		try {
			if (clipboard.read) {
				for (const item of await clipboard.read()) for (const type of ["text/html", "text/plain"]) if (!data[type] && item.types.includes(type)) data[type] = await (await item.getType(type)).text();
			} else data["text/plain"] = await clipboard.readText();
		} catch {
			return null;
		}
		return readClipboard({ getData: (type) => data[type] || "" }, Parser);
	}
	// ../../anwp-sheet/src/core/place.js
	/**
	* Where to put a popover (context menu, result details) next to its anchor, inside the viewport.
	*
	* Pure module - no DOM. The component measures the anchor and the popover and passes plain boxes; the
	* popover sits in the top layer with `position: fixed`, so viewport coordinates are all it needs.
	*/
	function clamp(value, min, max) {
		return Math.max(min, Math.min(value, max));
	}
	/**
	* @param {{top: number, bottom: number, left: number, right: number}} anchor Viewport box; a point (the
	*        right-click spot) has top === bottom and left === right.
	* @param {{width: number, height: number}} size The popover.
	* @param {{width: number, height: number}} view The viewport.
	* @param {{align?: 'start'|'end', rtl?: boolean, gap?: number, margin?: number, above?: boolean}} [opts]
	*        `align` = which inline edge of the anchor the popover lines up with (start = left in LTR).
	*        `above` = open above the anchor, below it only without room (the totals row's message: the row is
	*        pinned to the grid's bottom edge, so below it would cover whatever follows the grid).
	* @returns {{left: number, top: number}}
	*/
	function place(anchor, size, view, { align = "start", rtl = false, gap = 4, margin = 8, above = false } = {}) {
		const leftEdge = "start" === align !== rtl;
		let left = leftEdge ? anchor.left : anchor.right - size.width;
		if (leftEdge && left + size.width > view.width - margin) left = anchor.right - size.width;
		else if (!leftEdge && left < margin) left = anchor.left;
		const up = anchor.top - gap - size.height;
		const down = anchor.bottom + gap;
		let top = above ? up : down;
		if (above && up < margin && down + size.height <= view.height - margin) top = down;
		else if (!above && down + size.height > view.height - margin && up >= margin) top = up;
		return {
			left: clamp(left, margin, view.width - margin - size.width),
			top: clamp(top, margin, view.height - margin - size.height)
		};
	}
	/**
	* Touch = any pointer but a mouse or a pen: Android Voice Access sends `pointerType: ''` (A10).
	*
	* @param {string} pointerType
	* @returns {boolean}
	*/
	function isTouch(pointerType) {
		return "mouse" !== pointerType && "pen" !== pointerType;
	}
	/**
	* What a touch was, from its press and its release.
	*
	* @param {{x: number, y: number, t: number, scroll: string}|null} down Press point, time (ms) and the
	*        scroller's offsets then.
	* @param {{x: number, y: number, t: number, scroll: string, cancelled?: boolean}} up The same at the release;
	*        `cancelled` = a `pointercancel` (the browser took the touch for a pan or zoom).
	* @returns {'tap'|'long'|null} null = a pan, a scroll or a cancelled touch: it does nothing.
	*/
	function classify(down, up) {
		if (!down || up.cancelled || down.scroll !== up.scroll || Math.hypot(up.x - down.x, up.y - down.y) >= 10) return null;
		return up.t - down.t >= 500 ? "long" : "tap";
	}
	/**
	* What a tap or a long-press does (PLAN.md "Mobile": tap selects, tap on the selected cell edits,
	* long-press opens the context menu).
	*
	* @param {'tap'|'long'}                                  kind
	* @param {{kind: string, row?: number, col?: number}} hit  The grid's hit test of the press.
	* @param {object}  at
	* @param {{row: number, col: number}} at.active      The active cell before this touch.
	* @param {boolean} at.collapsed   The selection is one cell.
	* @param {boolean} at.inSelection The press was inside the selection.
	* @param {boolean} at.noEdit      The press can't edit: the cell button, a checkbox's box (their own release
	*                                 acts) or the result column.
	* @returns {'select'|'edit'|'menu'|'select-menu'} `menu` keeps the selection (like a right-click inside it).
	*/
	function tapAction(kind, hit, at) {
		if ("long" === kind) return at.inSelection ? "menu" : "select-menu";
		return "cell" === hit.kind && hit.row === at.active.row && hit.col === at.active.col && at.collapsed && !at.noEdit ? "edit" : "select";
	}
	/**
	* @param {number} scrollTop Scrolled distance, px.
	* @param {number} viewport  Visible height, px.
	* @param {number} pitch     One item's height, px.
	* @returns {{start: number, end: number}} Item indexes, `end` exclusive (may pass the list's length).
	*/
	function sliceWindow(scrollTop, viewport, pitch) {
		const first = Math.floor(scrollTop / pitch);
		const visible = Math.ceil(viewport / pitch);
		const start = Math.max(0, Math.floor((first - 10) / 10) * 10);
		return {
			start,
			end: start + visible + 30
		};
	}
	// ../../anwp-sheet/src/core/totals.js
	/**
	* The totals row (FL plan D26, step 7.3): one read-only line under a fixed-row grid, worked out from the rows.
	*
	* Pure module - no DOM. Per column `total: 'sum' | 'avg' | 'none'` (default `'sum'`) and `digits` (default 0).
	* Only `number` columns total: every other type is `'none'` (a summed duration means nothing). Empty cells are
	* left out of both kinds, so an average counts the rows with a value; a cell that isn't a number is left out
	* too and listed in `bad`, so the grid can say which one.
	*/
	var TOTAL_KINDS = [
		"sum",
		"avg",
		"none"
	];
	var CANONICAL = /^[-+]?(\d+(\.\d*)?|\.\d+)([eE][-+]?\d+)?$/;
	/**
	* @param {object} column
	* @returns {'sum'|'avg'|'none'}
	*/
	function totalKind(column) {
		if (!column || "number" !== column.type) return "none";
		return TOTAL_KINDS.includes(column.total) ? column.total : "sum";
	}
	/**
	* `x` rounded to `digits` places, as text (`toFixed` alone rounds 1.005 down and keeps float noise).
	*
	* @param {number} x
	* @param {number} digits
	* @returns {string}
	*/
	function formatTotal(x, digits) {
		const d = Math.max(0, Math.min(10, Math.floor(Number(digits) || 0)));
		const unit = Math.pow(10, d);
		const out = (Math.round(Number((x * unit).toPrecision(15))) / unit).toFixed(d);
		return Number(out) === 0 ? out.replace(/^-/, "") : out;
	}
	/**
	* @param {object[]} rows    Data rows (each with `_rid`).
	* @param {object[]} columns The view columns, in order.
	* @returns {{kind: 'sum'|'avg'|'none', value: string, count: number, bad: {rid: string, text: string}[]}[]}
	*          One entry per column: `value` '' when the column has no total or no number to total; `count` = the
	*          numbers it used.
	*/
	function computeTotals(rows, columns) {
		return columns.map((column) => {
			const kind = totalKind(column);
			const out = {
				kind,
				value: "",
				count: 0,
				bad: []
			};
			if ("none" === kind) return out;
			let sum = 0;
			for (const row of rows) {
				const raw = row?.[column.name];
				if ("" === cellText$2(raw).trim()) continue;
				const text = cellText$2(parseInput(column, raw, row).value).trim();
				if (!CANONICAL.test(text)) {
					out.bad.push({
						rid: row._rid,
						text: cellText$2(raw)
					});
					continue;
				}
				sum += Number(text);
				out.count++;
			}
			if (out.count) out.value = formatTotal("avg" === kind ? sum / out.count : sum, column.digits);
			return out;
		});
	}
	// ../../anwp-sheet/src/core/history.js
	/**
	* Undo / redo: one entry per user action, applied as patches - never a snapshot of the grid.
	*
	* Pure module - no DOM, no Vue. Rules: PLAN.md "Keyboard map" (paste, clear, fill = one step), A3 (whole
	* paste = one undo command), A5 (each edit is a command with an inverse - the Slick shape).
	*
	* An **entry** is one user action: `{ steps: Step[], selection?: {before, after} }`. A paste that adds rows
	* is one entry with an `insertRows` step followed by a `cells` step, so one Ctrl+Z removes both.
	*
	* A **step** is one of:
	* - `{ type: 'cells', changes: [{ rid, col, before, after }] }` - cell values by row id and column name.
	* - `{ type: 'insertRows', items: [{ index, row }] }` - rows (with their `_rid`) inserted at view
	*   indices, ascending; each index is the row's position once the earlier items are in.
	* - `{ type: 'deleteRows', items: [{ index, row }] }` - the same shape: the removed rows and the indices
	*   they had, ascending, so undo puts each one back where it was.
	* - `{ type: 'moveRows', rids, from, to }` - a block of adjacent rows (ids in order) whose first row moves from
	*   index `from` to index `to` (its index once the move is done); undo swaps the two (G7, `moveStep()`).
	*
	* Row results (`setRowState`) are not data and never enter the history (PLAN "Row result").
	*
	* Rows are treated as immutable: `applyEntry` copies a row before writing to it, and the row objects held
	* by `insertRows` / `deleteRows` steps are shared with the grid - the store must never mutate a row in place.
	*/
	/**
	* @param {{limit?: number}} [opts] `limit` = entries kept for undo (oldest dropped first).
	* @returns {{past: object[], future: object[], limit: number}}
	*/
	function createHistory({ limit = 100 } = {}) {
		return {
			past: [],
			future: [],
			limit
		};
	}
	/**
	* Drop cell changes that change nothing and steps left empty.
	*
	* @param {object} entry
	* @returns {object|null} The cleaned entry, or null when nothing is left to undo.
	*/
	function clean(entry) {
		const steps = [];
		for (const step of entry.steps || []) if ("cells" === step.type) {
			const changes = step.changes.filter((c) => !Object.is(c.before, c.after));
			if (changes.length) steps.push({
				type: "cells",
				changes
			});
		} else if ("moveRows" === step.type) {
			if (step.rids?.length && step.from !== step.to) steps.push(step);
		} else if (step.items && step.items.length) steps.push(step);
		return steps.length ? {
			...entry,
			steps
		} : null;
	}
	/**
	* Record a user action. A new action clears the redo stack.
	*
	* @param {object} history
	* @param {object} entry
	* @returns {object} New history (the same object when the entry changes nothing).
	*/
	function record(history, entry) {
		const cleaned = clean(entry);
		if (!cleaned) return history;
		const past = [...history.past, cleaned];
		if (past.length > history.limit) past.splice(0, past.length - history.limit);
		return {
			...history,
			past,
			future: []
		};
	}
	/**
	* The entry that reverses another: steps reversed and each one inverted, selections swapped.
	*
	* @param {object} entry
	* @returns {object}
	*/
	function invert(entry) {
		const inverted = { steps: entry.steps.slice().reverse().map((step) => {
			if ("cells" === step.type) return {
				type: "cells",
				changes: step.changes.slice().reverse().map((c) => ({
					rid: c.rid,
					col: c.col,
					before: c.after,
					after: c.before
				}))
			};
			if ("moveRows" === step.type) return {
				type: "moveRows",
				rids: step.rids,
				from: step.to,
				to: step.from
			};
			return {
				type: "insertRows" === step.type ? "deleteRows" : "insertRows",
				items: step.items
			};
		}) };
		if (entry.selection) inverted.selection = {
			before: entry.selection.after,
			after: entry.selection.before
		};
		return inverted;
	}
	/**
	* @param {object} history
	* @returns {boolean}
	*/
	function canUndo(history) {
		return history.past.length > 0;
	}
	/**
	* @param {object} history
	* @returns {boolean}
	*/
	function canRedo(history) {
		return history.future.length > 0;
	}
	/**
	* Step back. The caller applies `entry` (already inverted) and restores `entry.selection.after`.
	*
	* @param {object} history
	* @returns {null|{history: object, entry: object}}
	*/
	function undo(history) {
		if (!canUndo(history)) return null;
		const done = history.past[history.past.length - 1];
		return {
			history: {
				...history,
				past: history.past.slice(0, -1),
				future: [...history.future, done]
			},
			entry: invert(done)
		};
	}
	/**
	* Step forward again. The caller applies `entry` and restores `entry.selection.after`.
	*
	* @param {object} history
	* @returns {null|{history: object, entry: object}}
	*/
	function redo(history) {
		if (!canRedo(history)) return null;
		const done = history.future[history.future.length - 1];
		return {
			history: {
				...history,
				past: [...history.past, done],
				future: history.future.slice(0, -1)
			},
			entry: done
		};
	}
	/**
	* Apply an entry to a row array. Returns a new array; changed rows are new objects, untouched rows are
	* the same objects (cheap for a `shallowRef` store). Cell changes find their row by `_rid`, so they land
	* on the right row whatever moved since.
	*
	* @param {object[]} rows  Rows with a `_rid`.
	* @param {object}   entry
	* @returns {object[]}
	*/
	function applyEntry(rows, entry) {
		let out = rows.slice();
		for (const step of entry.steps) if ("cells" === step.type) out = applyCells(out, step.changes);
		else if ("insertRows" === step.type) for (const item of step.items) out.splice(item.index, 0, item.row);
		else if ("deleteRows" === step.type) {
			const gone = new Set(step.items.map((item) => item.row._rid));
			out = out.filter((row) => !gone.has(row._rid));
		} else if ("moveRows" === step.type) out = applyMove(out, step);
		return out;
	}
	/**
	* A `moveRows` step: the block's rows (found by id, kept in their order) come out and go back in at `to`.
	*
	* @param {object[]} rows
	* @param {object}   step
	* @returns {object[]}
	*/
	function applyMove(rows, step) {
		const ids = new Set(step.rids);
		const block = rows.filter((row) => ids.has(row._rid));
		const rest = rows.filter((row) => !ids.has(row._rid));
		rest.splice(Math.min(Math.max(0, step.to), rest.length), 0, ...block);
		return rest;
	}
	/**
	* The step that moves rows `top`..`bottom` so the first of them lands at index `to` (G7: Alt+Shift+arrows, the
	* menu, a row-number drag). `to` is clamped to the rows; null when nothing would move.
	*
	* @param {object[]} rows   Rows with a `_rid`.
	* @param {number}   top    First row of the block.
	* @param {number}   bottom Last row of the block (inclusive).
	* @param {number}   to     The block's first index after the move.
	* @returns {object|null} A `moveRows` step.
	*/
	function moveStep(rows, top, bottom, to) {
		const count = bottom - top + 1;
		if (top < 0 || count < 1 || bottom >= rows.length) return null;
		const at = Math.min(Math.max(0, to), rows.length - count);
		if (at === top) return null;
		return {
			type: "moveRows",
			rids: rows.slice(top, bottom + 1).map((row) => row._rid),
			from: top,
			to: at
		};
	}
	function applyCells(rows, changes) {
		const index = new Map(rows.map((row, i) => [row._rid, i]));
		const fresh = /* @__PURE__ */ new Set();
		for (const c of changes) {
			const i = index.get(c.rid);
			if (void 0 === i) continue;
			if (!fresh.has(i)) {
				rows[i] = { ...rows[i] };
				fresh.add(i);
			}
			rows[i][c.col] = c.after;
		}
		return rows;
	}
	/**
	* G10 (D45): the cell writes a consumer's `derive( changes, rows )` hook makes from an action, as one more `cells`
	* step for the same entry - so one Ctrl+Z undoes the edit and what it filled (SW: Club Home fills Venue).
	*
	* `derive` gets the action's real cell changes (`{ rid, col, before, after }`, no-ops left out) and the rows as
	* they will be once the action is applied (rows the action inserts included), and returns writes
	* `[ { rid, col, value } ]`. A value is stored as is, never parsed (like fill down). Writes are dropped when the row
	* is gone, the cell is one the action itself wrote (the user's value wins), `writable( row, col )` says no (read-only
	* or unknown columns), or nothing would change. Derived writes never reach `derive` again (no loops).
	*
	* @param {object[]} rows     Rows before the action.
	* @param {object[]} steps    The action's steps.
	* @param {function} derive   `( changes, rows ) => writes`.
	* @param {function} [writable] `( row, col ) => boolean`.
	* @returns {object|null} A `cells` step, or null when nothing is derived.
	*/
	function deriveStep(rows, steps, derive, writable = () => true) {
		const changes = steps.flatMap((step) => "cells" === step.type ? step.changes : []).filter((c) => !Object.is(c.before, c.after)).map((c) => ({
			rid: c.rid,
			col: c.col,
			before: c.before,
			after: c.after
		}));
		if (!changes.length) return null;
		const next = applyEntry(rows, { steps });
		const byRid = new Map(next.map((row) => [row._rid, row]));
		const taken = new Set(changes.map((c) => `${c.rid}\n${c.col}`));
		const out = [];
		for (const w of derive(changes, next) || []) {
			const row = w && byRid.get(w.rid);
			const key = row && `${w.rid}\n${w.col}`;
			const value = w?.value ?? "";
			if (!row || taken.has(key) || !writable(row, w.col) || Object.is(row[w.col] ?? "", value)) continue;
			taken.add(key);
			out.push({
				rid: w.rid,
				col: w.col,
				before: row[w.col],
				after: value
			});
		}
		return out.length ? {
			type: "cells",
			changes: out
		} : null;
	}
	// ../../anwp-sheet/src/vue/rowStore.js
	/**
	* The row store (A6): the full row array is plain and non-reactive; Vue sees only counters and maps.
	*
	* - `rows` - a plain array of plain row objects, never wrapped in a proxy (2,000 x 15 rows stay cheap).
	*   Every change swaps in a new array (history.js `applyEntry`) and bumps `version`; the component reads
	*   `version.value` wherever it reads rows, so it re-renders the visible slice only.
	* - `cellStates` - `rid:col` -> flag, and `rowStates` - `rid` -> row result: both `shallowRef`s holding a
	*   Map that is replaced, never mutated (vxe's validator map).
	* - Undo / redo go through history.js; flags are re-derived from the stored values after every change
	*   (`checkValue`), so undo brings a flag back with the value it belongs to. A change re-checks the changed
	*   cells plus the row's `required` / `validate` columns (they read the whole row); a flag set from outside
	*   (`setCellState`, server validation) stays until its own cell changes.
	*
	* Plain factory, not a component: `test/rowStore.test.js` drives it under `node --test`.
	*/
	/**
	* @param {{getColumns?: function, getContext?: function, historyLimit?: number}} [opts] `getColumns()`
	*        returns the column schemas (all columns, hidden ones too), for flags; `getContext()` the parse
	*        context (`{dateOrder}`).
	* @returns {object} The store.
	*/
	function createRowStore({ getColumns = () => [], getContext = () => ({}), historyLimit = 100 } = {}) {
		const getColumn = (name) => getColumns().find((column) => column.name === name) || null;
		const context = () => ({
			...getContext(),
			names: getColumns().map((column) => column.name)
		});
		let rows = [];
		let history = createHistory({ limit: historyLimit });
		let index = null;
		let filled = null;
		const version = (0, vue.shallowRef)(0);
		const cellStates = (0, vue.shallowRef)(/* @__PURE__ */ new Map());
		const rowStates = (0, vue.shallowRef)(/* @__PURE__ */ new Map());
		function bump() {
			index = null;
			version.value++;
		}
		/**
		* Row index by id, built on demand after each change.
		*
		* @param {string} rid
		* @returns {number} -1 when missing.
		*/
		function indexOf(rid) {
			if (!index) index = new Map(rows.map((row, i) => [row._rid, i]));
			return index.has(rid) ? index.get(rid) : -1;
		}
		/**
		* Replace the rows (the consumer handed in a new array). Proxies are stripped, ids added once, the
		* grid padded to `minRows`; history starts over, states of rows that are gone are dropped.
		*
		* @param {object[]} input
		* @param {number}   [minRows=1]
		* @returns {boolean} True when the stored array differs from the input (ids or padding added) - the
		*          component then hands it back through `update:rows`.
		*/
		function load(input, minRows = 1) {
			const raw = ((0, vue.toRaw)(input) || []).map((row) => (0, vue.toRaw)(row));
			const fixed = withRids(raw);
			rows = padRows(fixed.rows, Math.max(0, minRows));
			history = createHistory({ limit: history.limit });
			cellStates.value = deriveFlags(/* @__PURE__ */ new Map());
			rowStates.value = pruneStates(rowStates.value, new Set(rows.map((row) => row._rid)));
			bump();
			return fixed.changed || rows.length !== raw.length;
		}
		/**
		* Add rows after the last one (a server window: the next page of a long list). Unlike `load()` the history,
		* the other rows' flags (outside ones too) and the row results stay; only the new rows' flags are derived.
		* An id already in the grid is replaced (two rows with one id would share a result). Nothing enters the
		* history: undo never removes a loaded page, and the earlier entries' row indexes stay valid because the
		* rows go after every one of them.
		*
		* @param {object[]} input
		* @returns {number} Rows added.
		*/
		function append(input) {
			const raw = ((0, vue.toRaw)(input) || []).map((row) => (0, vue.toRaw)(row));
			if (!raw.length) return 0;
			const taken = new Set(rows.map((row) => row._rid));
			const added = withRids(raw).rows.map((row) => taken.has(row._rid) ? {
				...row,
				_rid: nextRid()
			} : row);
			const flags = new Map(cellStates.value);
			for (const [key, flag] of deriveFlags(/* @__PURE__ */ new Map(), added)) flags.set(key, flag);
			rows = rows.concat(added);
			cellStates.value = flags;
			bump();
			return added.length;
		}
		/**
		* Change values of rows already in the grid, by id (the consumer's own data arrived, e.g. AI suggestions for
		* the rows shown). Each input `{_rid, ...values}` is merged into its row; ids not in the grid are ignored.
		* Not a user action: nothing enters the history, the rows keep their places. The updated cells' own flags
		* are derived again; outside flags and row results stay.
		*
		* @param {object[]} input
		* @returns {number} Rows updated.
		*/
		function update(input) {
			const patches = /* @__PURE__ */ new Map();
			for (const row of (0, vue.toRaw)(input) || []) {
				const raw = (0, vue.toRaw)(row);
				if (raw && null != raw._rid) patches.set(raw._rid, raw);
			}
			const changed = [];
			rows = rows.map((row) => {
				const patch = patches.get(row._rid);
				if (!patch) return row;
				const next = {
					...row,
					...patch,
					_rid: row._rid
				};
				changed.push(next);
				return next;
			});
			if (!changed.length) return 0;
			const flags = new Map(cellStates.value);
			for (const row of changed) for (const column of getColumns()) {
				const key = cellKey(row._rid, column.name);
				if (!flags.get(key)?.outside) flags.delete(key);
			}
			for (const [key, flag] of deriveFlags(flags, changed)) flags.set(key, flag);
			cellStates.value = flags;
			bump();
			return changed.length;
		}
		/**
		* Every row's flags from its stored values (or only `list`'s); outside flags in `keep` stay.
		*
		* @param {Map<string, object>} keep
		* @param {object[]}            [list] The rows to check; default all.
		* @returns {Map<string, object>}
		*/
		function deriveFlags(keep, list = rows) {
			const columns = getColumns();
			const ctx = context();
			const flags = /* @__PURE__ */ new Map();
			for (const row of list) for (const column of columns) {
				const key = cellKey(row._rid, column.name);
				const flag = keep.get(key)?.outside ? keep.get(key) : checkValue(column, row[column.name], row, ctx);
				if (flag) flags.set(key, flag);
			}
			return flags;
		}
		function prune() {
			const alive = new Set(rows.map((row) => row._rid));
			cellStates.value = pruneStates(cellStates.value, alive);
			rowStates.value = pruneStates(rowStates.value, alive);
		}
		/**
		* Apply an entry (a new action, or an undo / redo one) to the rows and the state maps.
		*
		* @param {object} entry
		*/
		function apply(entry) {
			rows = applyEntry(rows, entry);
			index = null;
			const flags = [];
			const touched = /* @__PURE__ */ new Set();
			const changed = /* @__PURE__ */ new Set();
			const ctx = context();
			let rowsMoved = false;
			for (const step of entry.steps) {
				if ("cells" !== step.type) {
					rowsMoved = true;
					continue;
				}
				for (const change of step.changes) {
					const column = getColumn(change.col);
					touched.add(change.rid);
					changed.add(cellKey(change.rid, change.col));
					if (column) flags.push({
						rid: change.rid,
						col: change.col,
						state: checkValue(column, change.after, rows[indexOf(change.rid)], ctx)
					});
				}
			}
			const rules = getColumns().filter(isRowRule);
			for (const rid of touched) {
				const row = rows[indexOf(rid)];
				for (const column of rules) {
					const key = cellKey(rid, column.name);
					if (row && !changed.has(key) && !cellStates.value.get(key)?.outside) flags.push({
						rid,
						col: column.name,
						state: checkValue(column, row[column.name], row, ctx)
					});
				}
			}
			cellStates.value = setCellStates(cellStates.value, flags);
			rowStates.value = markStale(rowStates.value, touched);
			if (rowsMoved) prune();
			bump();
		}
		return {
			version,
			cellStates,
			rowStates,
			/** The current rows - plain objects. Read `version.value` first inside a render or computed. */
			get rows() {
				return rows;
			},
			indexOf,
			load,
			append,
			update,
			/**
			* The rows with data, for the row form's cards (T7): `{row, index}` in row order. Kept until the rows or
			* the column list change (hidden columns count, as in `isBlankRow` everywhere else).
			*
			* @returns {{row: object, index: number}[]}
			*/
			nonBlank() {
				const columns = getColumns();
				if (!filled || filled.rows !== rows || filled.columns !== columns) {
					const names = columns.map((column) => column.name);
					filled = {
						rows,
						columns,
						list: []
					};
					rows.forEach((row, i) => isBlankRow(row, names) || filled.list.push({
						row,
						index: i
					}));
				}
				return filled.list;
			},
			/**
			* A row's red cells (any column, outside flags too) - the card's "N problems", the count `importRows` blocks on.
			*
			* @param {string} rid
			* @returns {number}
			*/
			problems(rid) {
				return getColumns().filter((column) => "error" === cellStates.value.get(cellKey(rid, column.name))?.level).length;
			},
			/** Re-derive every flag from the stored values (the columns or the parse context changed); outside flags stay. */
			recheck() {
				cellStates.value = deriveFlags(cellStates.value);
			},
			/**
			* Record a user action and apply it.
			*
			* @param {object} entry History entry (`{ steps, selection? }`).
			* @returns {object|null} The entry as recorded (no-op changes dropped), or null when it changes nothing.
			*/
			commit(entry) {
				const next = record(history, entry);
				if (next === history) return null;
				history = next;
				const recorded = history.past[history.past.length - 1];
				apply(recorded);
				return recorded;
			},
			/** @returns {object|null} The applied (inverted) entry, or null with nothing to undo. */
			undo() {
				const out = undo(history);
				if (!out) return null;
				history = out.history;
				apply(out.entry);
				return out.entry;
			},
			/** @returns {object|null} The applied entry, or null with nothing to redo. */
			redo() {
				const out = redo(history);
				if (!out) return null;
				history = out.history;
				apply(out.entry);
				return out.entry;
			},
			canUndo: () => canUndo(history),
			canRedo: () => canRedo(history),
			/**
			* Row result (PLAN "Row result"): data only, by row id. Never enters the history.
			*
			* @param {string}      rid
			* @param {object|null} result `{state, message, links, details}`; null removes it.
			* @returns {boolean} False for an unknown row or state.
			*/
			setRowState(rid, result) {
				if (-1 === indexOf(rid)) return false;
				const state = null === result ? null : normalizeRowState(result);
				if (null !== result && !state) return false;
				const map = new Map(rowStates.value);
				if (state) map.set(rid, state);
				else map.delete(rid);
				rowStates.value = map;
				return true;
			},
			/**
			* Split the rows for an import (PLAN "Red / amber at import", D13): non-blank rows with no red cell are
			* sent; every other non-blank row is blocked and gets an `error` result that lists its red cells, each
			* with "Go to cell". Amber cells are sent - the server decides those. Outside flags count. A blocked
			* result from an earlier call goes when its row is sent (or blank) now; it never goes stale on an edit,
			* since nothing of the row was imported.
			*
			* @param {object}   [opts]
			* @param {function} [opts.message] `( count ) => string` - the result cell's text ("Fix 2 cells").
			* @param {string}   [opts.note]    The popover's line above the list.
			* @param {function} [opts.text]    `( row, column, flag ) => string` - one detail's words.
			* @returns {{send: object[], blocked: string[]}} Rows to send (plain objects with `_rid`), blocked row ids.
			*/
			importRows({ message = (count) => String(count), note = "", text = (row, column, flag) => flag.message || flag.code } = {}) {
				const columns = getColumns();
				const names = columns.map((column) => column.name);
				const map = new Map(rowStates.value);
				const send = [];
				const blocked = [];
				for (const row of rows) {
					const blank = isBlankRow(row, names);
					const red = blank ? [] : columns.filter((column) => "error" === cellStates.value.get(cellKey(row._rid, column.name))?.level);
					if (red.length) {
						blocked.push(row._rid);
						map.set(row._rid, {
							...normalizeRowState({
								state: "error",
								message: message(red.length),
								note,
								details: red.map((column) => ({
									text: text(row, column, cellStates.value.get(cellKey(row._rid, column.name))),
									column: column.name
								}))
							}),
							blocked: true
						});
						continue;
					}
					if (map.get(row._rid)?.blocked) map.delete(row._rid);
					if (!blank) send.push(row);
				}
				rowStates.value = map;
				return {
					send,
					blocked
				};
			},
			/**
			* A cell flag set from outside (server validation): `{level: 'error'|'warn', message}`. It stays until
			* the cell's own value changes; null removes it (the cell's own check takes over again).
			*
			* @param {string}      rid
			* @param {string}      col
			* @param {object|null} state
			*/
			setCellState(rid, col, state) {
				const row = rows[indexOf(rid)];
				const column = getColumn(col);
				const own = row && column ? checkValue(column, row[col], row, context()) : null;
				cellStates.value = setCellStates(cellStates.value, [{
					rid,
					col,
					state: state ? {
						...state,
						outside: true
					} : own
				}]);
			}
		};
	}
	// ../../anwp-sheet/src/vue/strings.js
	/**
	* English fallbacks for every string the grid shows or announces.
	*
	* Consumers pass their translated set through the `strings` prop (FL / SL translate in their own text
	* domains - nothing here is a `__()` call). Nested groups (`states`, `help`, `keys`, `flags`, `menu`) merge one
	* level deep, so a consumer may override a single entry.
	*
	* A value may be a function instead of a string, for plurals: `rowsDeleted: ( vars ) => _n( ... )`.
	* Strings use `{name}` placeholders.
	*/
	var DEFAULT_STRINGS = {
		gridLabel: "Spreadsheet",
		corner: "#",
		result: "Import result",
		notImported: "Not imported",
		queued: "Queued",
		states: {
			pending: "Not imported",
			processing: "Importing",
			created: "Created",
			updated: "Updated",
			skipped: "Skipped",
			error: "Error",
			stale: "Edited"
		},
		flags: {
			notNumber: "{column} must be a number.",
			notCheckbox: "{column} must be yes or no.",
			notDate: "{column} must be a real date: YYYY-MM-DD.",
			ambiguousDate: "{value} could be {first} or {second}. Choose the order in “Dates in my data”.",
			notTime: "{column} must be a time: HH:MM.",
			notDuration: "{column} must be minutes and seconds: MM:SS.",
			required: "{column} is required.",
			belowMin: "{column} must be {min} or more.",
			aboveMax: "{column} must be {max} or less.",
			notInList: "Not in the {column} list. Kept as typed.",
			notInListStrict: "Not in the {column} list. Pick one from the list.",
			ambiguousLabel: "More than one {column} is called “{value}”. Pick one from the list."
		},
		listCount: "{count} of {total}",
		listHint: "Enter picks · Esc cancels",
		keepHint: "Enter keeps it · Esc cancels",
		noMatch: "No {column} matches “{value}”.",
		keep: "Keep “{value}”",
		keepNote: "The cell stays flagged until it matches the list.",
		prevMonth: "Previous month",
		nextMonth: "Next month",
		clear: "Clear",
		typeDate: "Or type YYYY-MM-DD",
		typeDateTime: "Or type YYYY-MM-DD HH:MM",
		hour: "Hour",
		minute: "Min",
		readOnly: "Read-only cell",
		pasted: "Pasted {cells} cells",
		pasteSkipped: "{count} read-only cells skipped",
		pasteClipped: "{count} columns did not fit",
		pasteRowsCut: "{count} rows did not fit",
		totalLabel: "Total",
		totalAvgTag: "avg",
		totalSum: "Sum of the column. Shown here only, never saved.",
		totalAvg: ({ count }) => 1 === count ? "Average of the 1 row with a value. Empty cells are left out. Shown here only, never saved." : `Average of the ${count} rows with a value. Empty cells are left out. Shown here only, never saved.`,
		totalNone: "No total for this column.",
		totalBadSum: ({ row, value, more }) => more ? `${row}: “${value}” and ${more} more ${1 === more ? "cell" : "cells"} are not numbers, so they are left out of the sum.` : `${row}: “${value}” is not a number, so it is left out of the sum.`,
		totalBadAvg: ({ row, value, more }) => more ? `${row}: “${value}” and ${more} more ${1 === more ? "cell" : "cells"} are not numbers, so they are left out of the average.` : `${row}: “${value}” is not a number, so it is left out of the average.`,
		rowName: "Row {row}",
		rowsAdded: "{count} rows added",
		rowsInserted: "{count} rows inserted",
		rowsDeleted: "{count} rows deleted",
		rowsKept: ({ count, kept }) => `${count} ${1 === count ? "row" : "rows"} deleted, ${kept} kept`,
		deleteBlocked: ({ count }) => 1 === count ? "This row can’t be deleted." : "These rows can’t be deleted.",
		rowsMoved: ({ count, row, last }) => 1 === count ? `Row moved to ${row}` : `${count} rows moved to ${row}-${last}`,
		cleared: "Cleared {cells} cells",
		checked: "Checked",
		staged: "Not saved yet",
		unchecked: "Not checked",
		checkedCells: "Checked {cells} cells",
		uncheckedCells: "Unchecked {cells} cells",
		undone: "Undone",
		redone: "Redone",
		leaveHint: "Press Tab to leave the grid",
		pasteBlocked: "The browser blocked the clipboard. Press {keys} to paste.",
		menuLabel: "Row actions",
		menu: {
			cut: "Cut",
			copy: "Copy",
			paste: "Paste",
			insertAbove: ({ count }) => 1 === count ? "Insert row above" : `Insert ${count} rows above`,
			insertBelow: ({ count }) => 1 === count ? "Insert row below" : `Insert ${count} rows below`,
			deleteRows: ({ count }) => 1 === count ? "Delete row" : `Delete ${count} rows`,
			clearRows: ({ count }) => 1 === count ? "Clear row" : `Clear ${count} rows`,
			moveUp: ({ count }) => 1 === count ? "Move row up" : `Move ${count} rows up`,
			moveDown: ({ count }) => 1 === count ? "Move row down" : `Move ${count} rows down`,
			clearCells: "Clear cells"
		},
		resultTitle: "Row {row}",
		resultLabel: "Row {row} import result",
		close: "Close",
		goToCell: "Go to cell",
		fixCells: ({ count }) => 1 === count ? "Fix 1 cell" : `Fix ${count} cells`,
		blockedNote: "Not imported. Fix these cells and import again.",
		pasteRows: "Paste",
		addRow: "Add Row",
		cardsHint: ({ count }) => 0 === count ? "No rows yet" : 1 === count ? "1 row · tap it to edit it" : `${count} rows · tap a row to edit it`,
		cardsLabel: "Rows",
		problems: ({ count }) => 1 === count ? "1 problem" : `${count} problems`,
		formTitle: "Row {row} of {count}",
		previous: "Previous",
		next: "Next",
		done: "Done",
		pasteTitle: "Paste Rows",
		pasteIntro: "Paste rows copied from a spreadsheet. Columns in this order:",
		pasteBox: "Rows to paste",
		pasteRowCount: ({ count }) => 1 === count ? "1 row" : `${count} rows`,
		pasteSummary: "{rows}, {used} of {total} columns.",
		pasteAfter: ({ count, row }) => {
			if (0 === row) return 1 === count ? "It goes in row 1." : "They start at row 1.";
			return 1 === count ? `It goes after row ${row}.` : `They go after row ${row}.`;
		},
		pasteExtra: ({ count }) => 1 === count ? "1 extra column is left out." : `${count} extra columns are left out.`,
		pasteAdd: ({ count }) => 0 === count ? "Add Rows" : 1 === count ? "Add 1 Row" : `Add ${count} Rows`,
		cancel: "Cancel",
		notInListOption: "{value} (not in list)",
		help: {
			move: "Move",
			extend: "Select a range",
			edge: "Jump to the edge of the data",
			edit: "Edit the cell",
			type: "Replace the value",
			tab: "Next / previous cell",
			cancel: "Cancel editing",
			leave: "Leave the grid",
			clipboard: "Copy / paste",
			undo: "Undo / redo",
			fillDown: "Fill down",
			picker: "Open the list or calendar",
			rows: "Insert / delete rows",
			moveRows: "Move rows up / down",
			clear: "Clear the selection",
			menu: "Row actions"
		},
		keys: {
			Ctrl: "Ctrl",
			Cmd: "Cmd",
			Alt: "Alt",
			Option: "Option",
			Shift: "Shift",
			Arrows: "arrows",
			Type: "Type",
			Enter: "Enter",
			Tab: "Tab",
			Escape: "Esc",
			then: "then",
			Delete: "Delete",
			RightClick: "Right-click",
			ArrowUp: "↑",
			ArrowDown: "↓",
			ArrowLeft: "←",
			ArrowRight: "→"
		}
	};
	var GROUPS = [
		"states",
		"flags",
		"help",
		"keys",
		"menu"
	];
	/**
	* @param {object} [custom] The consumer's strings.
	* @returns {object} Defaults with the consumer's entries on top.
	*/
	function mergeStrings(custom) {
		const out = {
			...DEFAULT_STRINGS,
			...custom || {}
		};
		for (const group of GROUPS) out[group] = {
			...DEFAULT_STRINGS[group],
			...custom?.[group] || {}
		};
		return out;
	}
	/**
	* Fill a string's `{name}` placeholders, or call it when it is a function.
	*
	* @param {string|function} text
	* @param {object}          [vars]
	* @returns {string}
	*/
	function format(text, vars = {}) {
		if ("function" === typeof text) return String(text(vars));
		return String(text ?? "").replace(/\{(\w+)\}/g, (match, name) => name in vars ? String(vars[name]) : match);
	}
	/**
	* The label of one key token (see keymap.js `HELP`): Mod = Ctrl, or Cmd on macOS; Alt = Option on macOS.
	*
	* @param {string}  key  Token.
	* @param {object}  keys The merged `keys` strings.
	* @param {boolean} mac
	* @returns {string}
	*/
	function keyLabel(key, keys, mac) {
		if ("Mod" === key) return mac ? keys.Cmd : keys.Ctrl;
		if ("Alt" === key && mac) return keys.Option;
		return keys[key] ?? key;
	}
	// ../../anwp-sheet/src/vue/AnwpSheetMenu.vue
	var _hoisted_1$19 = ["aria-label"];
	var _hoisted_2$18 = {
		key: 0,
		class: "anwp-sheet__sep",
		role: "separator"
	};
	var _hoisted_3$17 = [
		"aria-disabled",
		"data-id",
		"onClick"
	];
	var _hoisted_4$16 = {
		key: 0,
		class: "anwp-sheet__kbd"
	};
	var _sfc_main$20 = {
		__name: "AnwpSheetMenu",
		props: {
			/** `{ id, label, shortcut?, disabled?, explain? }` or `{ sep: true }`; `explain` = disabled, but picking it still selects (the grid says why). */
			items: {
				type: Array,
				default: () => []
			},
			label: {
				type: String,
				default: ""
			},
			dir: {
				type: String,
				default: "ltr"
			}
		},
		emits: ["select", "closed"],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* The grid's context menu (board "Context menu"): a Popover API popover (`auto` = the browser closes it on
			* an outside click or Esc, no document listener needed) with WAI-ARIA menu semantics - roving focus over
			* the items, Up / Down / Home / End, Enter / Space through the native button, Esc and Tab close it.
			*
			* The grid owns what the items do (`select`) and where focus goes once it closes (`closed`).
			*/
			const props = __props;
			const emit = __emit;
			const el = (0, vue.ref)(null);
			/** Every item: a disabled one still takes focus, it just doesn't act (WAI-ARIA APG menu pattern). */
			function menuItems() {
				return [...el.value.querySelectorAll("[role=menuitem]")];
			}
			function isOpen() {
				return !!el.value?.matches(":popover-open");
			}
			/**
			* Show the menu at an anchor (a viewport box, or a point for a right-click).
			*
			* @param {{top: number, bottom: number, left: number, right: number}} anchor
			* @param {{focusFirst?: boolean}} [opts] Keyboard opening focuses the first item; a right-click the menu.
			*/
			function open(anchor, { focusFirst = false } = {}) {
				const pop = el.value;
				if (!isOpen()) pop.showPopover();
				const box = pop.getBoundingClientRect();
				const pos = place(anchor, {
					width: box.width,
					height: box.height
				}, {
					width: document.documentElement.clientWidth,
					height: document.documentElement.clientHeight
				}, {
					rtl: "rtl" === props.dir,
					gap: 0
				});
				pop.style.left = pos.left + "px";
				pop.style.top = pos.top + "px";
				(focusFirst ? menuItems()[0] || pop : pop).focus({ preventScroll: true });
			}
			function close() {
				if (isOpen()) el.value.hidePopover();
			}
			function pick(item) {
				if (item.disabled && !item.explain) return;
				close();
				emit("select", item.id);
			}
			function hover(e) {
				if ("true" !== e.currentTarget.getAttribute("aria-disabled") && document.activeElement !== e.currentTarget) e.currentTarget.focus({ preventScroll: true });
			}
			function onKeydown(e) {
				const list = menuItems();
				const at = list.indexOf(document.activeElement);
				let next = null;
				switch (e.key) {
					case "ArrowDown":
						next = list[(at + 1) % list.length];
						break;
					case "ArrowUp":
						next = list[at <= 0 ? list.length - 1 : at - 1];
						break;
					case "Home":
						next = list[0];
						break;
					case "End":
						next = list[list.length - 1];
						break;
					case "Enter":
					case " ": {
						e.preventDefault();
						const item = props.items.find((entry) => entry.id === document.activeElement?.dataset?.id);
						if (item) pick(item);
						return;
					}
					case "Escape":
					case "Tab":
						e.preventDefault();
						e.stopPropagation();
						close();
						return;
					default: return;
				}
				e.preventDefault();
				next?.focus({ preventScroll: true });
			}
			function onToggle(e) {
				if ("closed" === e.newState) emit("closed");
			}
			__expose({
				open,
				close,
				isOpen
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					ref_key: "el",
					ref: el,
					class: "anwp-sheet__pop anwp-sheet__menu",
					popover: "auto",
					role: "menu",
					tabindex: "-1",
					"aria-label": __props.label,
					onKeydown,
					onToggle,
					onContextmenu: _cache[0] || (_cache[0] = (0, vue.withModifiers)(() => {}, ["prevent"]))
				}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.items, (item, i) => {
					return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: item.id || "sep-" + i }, [item.sep ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_2$18)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
						key: 1,
						type: "button",
						class: "anwp-sheet__mi",
						role: "menuitem",
						tabindex: "-1",
						"aria-disabled": item.disabled || void 0,
						"data-id": item.id,
						onClick: ($event) => pick(item),
						onPointermove: hover
					}, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(item.label), 1), item.shortcut ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_4$16, (0, vue.toDisplayString)(item.shortcut), 1)) : (0, vue.createCommentVNode)("", true)], 40, _hoisted_3$17))], 64);
				}), 128))], 40, _hoisted_1$19);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetResult.vue
	var _hoisted_1$18 = ["aria-label"];
	var _hoisted_2$17 = { class: "anwp-sheet__rpop-head" };
	var _hoisted_3$16 = { class: "anwp-sheet__rpop-title" };
	var _hoisted_4$15 = ["aria-label"];
	var _hoisted_5$15 = {
		key: 0,
		class: "anwp-sheet__rpop-msg"
	};
	var _hoisted_6$14 = {
		key: 1,
		class: "anwp-sheet__rpop-list",
		role: "list"
	};
	var _hoisted_7$14 = { class: "anwp-sheet__rpop-text" };
	var _hoisted_8$14 = ["onClick"];
	var _sfc_main$19 = {
		__name: "AnwpSheetResult",
		props: {
			/** A normalised row result (rows.js `normalizeRowState`), or null. */
			result: {
				type: Object,
				default: null
			},
			/** "Row 4 · Jan Novák". */
			title: {
				type: String,
				default: ""
			},
			/** The dialog's accessible name: "Row 4 import result". */
			label: {
				type: String,
				default: ""
			},
			/** [chip modifier, dashicon] of the state. */
			chip: {
				type: Array,
				default: () => ["neutral", "minus"]
			},
			/** The grid's merged strings. */
			strings: {
				type: Object,
				required: true
			},
			dir: {
				type: String,
				default: "ltr"
			}
		},
		emits: ["goto", "closed"],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* Row result details (board "Result details", D10): the full message and every problem of one row, each
			* with a "Go to cell" button. A non-modal dialog in a Popover API popover, so rows keep their fixed height.
			* Esc or the close button closes it; so does focus leaving it and any click outside (`auto`).
			*/
			const props = __props;
			const emit = __emit;
			const el = (0, vue.ref)(null);
			function isOpen() {
				return !!el.value?.matches(":popover-open");
			}
			/**
			* Show it under the result cell, lined up with the cell's end edge (the result column is pinned there).
			*
			* @param {{top: number, bottom: number, left: number, right: number}} anchor The result cell's box.
			*/
			function open(anchor) {
				const pop = el.value;
				if (!isOpen()) pop.showPopover();
				const box = pop.getBoundingClientRect();
				const pos = place(anchor, {
					width: box.width,
					height: box.height
				}, {
					width: document.documentElement.clientWidth,
					height: document.documentElement.clientHeight
				}, {
					align: "end",
					rtl: "rtl" === props.dir
				});
				pop.style.left = pos.left + "px";
				pop.style.top = pos.top + "px";
				pop.focus({ preventScroll: true });
			}
			function close() {
				if (isOpen()) el.value.hidePopover();
			}
			function onKeydown(e) {
				if ("Escape" === e.key) {
					e.preventDefault();
					e.stopPropagation();
					close();
				}
			}
			/** Non-modal: Tab past its last button, or a click elsewhere on the page, closes it. */
			function onFocusOut(e) {
				if (!el.value.contains(e.relatedTarget)) close();
			}
			function onToggle(e) {
				if ("closed" === e.newState) emit("closed");
			}
			__expose({
				open,
				close,
				isOpen
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					ref_key: "el",
					ref: el,
					class: "anwp-sheet__pop anwp-sheet__rpop",
					popover: "auto",
					role: "dialog",
					tabindex: "-1",
					"aria-label": __props.label,
					onKeydown,
					onFocusout: onFocusOut,
					onToggle,
					onContextmenu: _cache[0] || (_cache[0] = (0, vue.withModifiers)(() => {}, ["prevent"]))
				}, [__props.result ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
					(0, vue.createElementVNode)("div", _hoisted_2$17, [
						(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["anwp-sheet__chip", "is-" + __props.chip[0]]) }, [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(["dashicons", "dashicons-" + __props.chip[1]]),
							"aria-hidden": "true"
						}, null, 2), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.strings.states[__props.result.state]), 1)], 2),
						(0, vue.createElementVNode)("strong", _hoisted_3$16, (0, vue.toDisplayString)(__props.title), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "anwp-sheet__rpop-close",
							"aria-label": __props.strings.close,
							onClick: close
						}, [..._cache[1] || (_cache[1] = [(0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-no-alt",
							"aria-hidden": "true"
						}, null, -1)])], 8, _hoisted_4$15)
					]),
					__props.result.note || __props.result.message ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_5$15, (0, vue.toDisplayString)(__props.result.note || __props.result.message), 1)) : (0, vue.createCommentVNode)("", true),
					__props.result.details.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_6$14, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.result.details, (detail, i) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: i,
							class: "anwp-sheet__rpop-item",
							role: "listitem"
						}, [
							(0, vue.createElementVNode)("span", {
								class: (0, vue.normalizeClass)(["dashicons", "error" === __props.result.state ? "dashicons-warning is-bad" : "dashicons-info-outline"]),
								"aria-hidden": "true"
							}, null, 2),
							(0, vue.createElementVNode)("span", _hoisted_7$14, (0, vue.toDisplayString)(detail.text), 1),
							detail.column ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 0,
								type: "button",
								class: "anwp-sheet__linkbtn",
								onClick: ($event) => emit("goto", detail.column)
							}, (0, vue.toDisplayString)(__props.strings.goToCell), 9, _hoisted_8$14)) : (0, vue.createCommentVNode)("", true)
						]);
					}), 128))])) : (0, vue.createCommentVNode)("", true)
				], 64)) : (0, vue.createCommentVNode)("", true)], 40, _hoisted_1$18);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetList.vue
	var _hoisted_1$17 = {
		key: 0,
		class: "anwp-sheet__list-note"
	};
	var _hoisted_2$16 = ["id", "aria-label"];
	var _hoisted_3$15 = ["id", "aria-selected"];
	var _hoisted_4$14 = [
		"id",
		"aria-selected",
		"aria-setsize",
		"aria-posinset",
		"onClick",
		"onPointermove"
	];
	var _hoisted_5$14 = {
		class: "anwp-sheet__list-foot",
		"aria-hidden": "true"
	};
	var VIRTUAL = 200;
	var OVERSCAN = 6;
	/** Options in view before the list scrolls. */
	var VISIBLE = 8;
	var _sfc_main$18 = {
		__name: "AnwpSheetList",
		props: {
			/** Base id: the listbox's own, and the options' prefix (`aria-activedescendant`). */
			id: {
				type: String,
				required: true
			},
			/** The column title: the listbox name and the `{column}` of the strings. */
			label: {
				type: String,
				default: ""
			},
			/** `filterOptions()` output. */
			entries: {
				type: Array,
				default: () => []
			},
			/** Number of options in the source (the footer's "3 of 64"). */
			total: {
				type: Number,
				default: 0
			},
			/** The highlighted entry, -1 = none (0 = the keep option while `keep` is set). */
			active: {
				type: Number,
				default: -1
			},
			/** The cell's stored value: its option is drawn bold. */
			selected: {
				type: null,
				default: ""
			},
			/** The typed text when nothing matches (shows "Keep “X”"), else null. */
			keep: {
				type: String,
				default: null
			},
			strings: {
				type: Object,
				required: true
			},
			dir: {
				type: String,
				default: "ltr"
			}
		},
		emits: [
			"pick",
			"keep",
			"hover"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* The dropdown list (P5, boards Pickers dd / ddmiss): a `manual` popover inside the grid root that never takes
			* focus (rule 3). The grid's focus textarea keeps every key and the IME and points `aria-activedescendant` at
			* the highlighted option; this component only draws the options and reports clicks.
			*
			* Past VIRTUAL options only the scrolled window is in the DOM (fixed option height, `--anwp-sheet-opt-height`).
			* No match: one "Keep “X”" option (index 0) instead of the list.
			*/
			const props = __props;
			const emit = __emit;
			const el = (0, vue.ref)(null);
			const box = (0, vue.ref)(null);
			const optHeight = (0, vue.ref)(32);
			const scrollTop = (0, vue.ref)(0);
			let anchor = null;
			let width = 0;
			const virtual = (0, vue.computed)(() => props.entries.length > VIRTUAL);
			/** The entries in the DOM, each with its position in the list. */
			const slice = (0, vue.computed)(() => {
				const all = props.entries;
				if (!virtual.value) return all.map((entry, at) => ({
					entry,
					at
				}));
				const first = Math.max(0, Math.floor(scrollTop.value / optHeight.value) - OVERSCAN);
				const last = Math.min(all.length, first + VISIBLE + 12);
				const out = [];
				for (let at = first; at < last; at++) out.push({
					entry: all[at],
					at
				});
				if (props.active >= 0 && (props.active < first || props.active >= last) && all[props.active]) out.push({
					entry: all[props.active],
					at: props.active
				});
				return out;
			});
			function optionId(at) {
				return props.id + "-" + at;
			}
			function isSelected(entry) {
				return "" !== String(props.selected ?? "") && String(entry.key) === String(props.selected);
			}
			function isOpen() {
				return !!el.value?.matches(":popover-open");
			}
			/**
			* Show the list under its cell (or above it when the viewport has no room below).
			*
			* @param {{top: number, bottom: number, left: number, right: number}} cell Viewport box of the cell.
			*/
			function open(cell) {
				const pop = el.value;
				const h = parseFloat(getComputedStyle(pop).getPropertyValue("--anwp-sheet-opt-height"));
				anchor = cell;
				width = Math.max(260, cell.right - cell.left);
				if (h > 0) optHeight.value = h;
				if (!isOpen()) {
					pop.showPopover();
					box.value.scrollTop = 0;
					scrollTop.value = 0;
				}
				position();
				(0, vue.nextTick)(reveal);
			}
			function close() {
				anchor = null;
				if (isOpen()) el.value.hidePopover();
			}
			function position() {
				const pop = el.value;
				if (!anchor || !isOpen()) return;
				pop.style.width = width + "px";
				const size = pop.getBoundingClientRect();
				const pos = place(anchor, {
					width: size.width,
					height: size.height
				}, {
					width: document.documentElement.clientWidth,
					height: document.documentElement.clientHeight
				}, { rtl: "rtl" === props.dir });
				pop.style.left = pos.left + "px";
				pop.style.top = pos.top + "px";
			}
			/** Scroll the highlighted option into the list's view. */
			function reveal() {
				const sc = box.value;
				if (!sc || props.active < 0 || null !== props.keep) return;
				const top = props.active * optHeight.value;
				if (top < sc.scrollTop) sc.scrollTop = top;
				else if (top + optHeight.value > sc.scrollTop + sc.clientHeight) sc.scrollTop = top + optHeight.value - sc.clientHeight;
				scrollTop.value = sc.scrollTop;
			}
			function onScroll() {
				scrollTop.value = box.value.scrollTop;
			}
			(0, vue.watch)(() => props.active, () => (0, vue.nextTick)(reveal));
			(0, vue.watch)(() => props.entries, () => {
				if (box.value) {
					box.value.scrollTop = 0;
					scrollTop.value = 0;
					(0, vue.nextTick)(reveal);
				}
			});
			(0, vue.onUpdated)(position);
			__expose({
				open,
				close,
				isOpen
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					ref_key: "el",
					ref: el,
					class: "anwp-sheet__pop anwp-sheet__list",
					popover: "manual",
					onMousedown: _cache[1] || (_cache[1] = (0, vue.withModifiers)(() => {}, ["prevent"])),
					onContextmenu: _cache[2] || (_cache[2] = (0, vue.withModifiers)(() => {}, ["prevent"]))
				}, [
					null !== __props.keep ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_1$17, (0, vue.toDisplayString)((0, vue.unref)(format)(__props.strings.noMatch, {
						column: __props.label,
						value: __props.keep
					})), 1)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", {
						id: __props.id,
						ref_key: "box",
						ref: box,
						class: "anwp-sheet__opts",
						role: "listbox",
						"aria-label": __props.label,
						onScroll
					}, [null !== __props.keep ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						id: __props.id + "-keep",
						class: (0, vue.normalizeClass)(["anwp-sheet__opt anwp-sheet__keep", { "is-hl": 0 === __props.active }]),
						role: "option",
						"aria-selected": 0 === __props.active,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("keep"))
					}, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-flag",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createElementVNode)("span", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(format)(__props.strings.keep, { value: __props.keep })), 1), (0, vue.createElementVNode)("small", null, (0, vue.toDisplayString)(__props.strings.keepNote), 1)])], 10, _hoisted_3$15)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 1,
						class: "anwp-sheet__opts-in",
						style: (0, vue.normalizeStyle)({ height: __props.entries.length * optHeight.value + "px" })
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(slice.value, (item) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							id: optionId(item.at),
							key: item.entry.index,
							class: (0, vue.normalizeClass)(["anwp-sheet__opt", {
								"is-hl": item.at === __props.active,
								"is-sel": isSelected(item.entry)
							}]),
							role: "option",
							"aria-selected": item.at === __props.active,
							"aria-setsize": virtual.value ? __props.entries.length : void 0,
							"aria-posinset": virtual.value ? item.at + 1 : void 0,
							style: (0, vue.normalizeStyle)({ top: item.at * optHeight.value + "px" }),
							onClick: ($event) => emit("pick", item.at),
							onPointermove: ($event) => item.at !== __props.active && emit("hover", item.at)
						}, [
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(item.entry.parts[0]), 1),
							(0, vue.createElementVNode)("strong", null, (0, vue.toDisplayString)(item.entry.parts[1]), 1),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(item.entry.parts[2]), 1)
						], 46, _hoisted_4$14);
					}), 128))], 4))], 40, _hoisted_2$16),
					(0, vue.createElementVNode)("div", _hoisted_5$14, [null === __props.keep ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(format)(__props.strings.listCount, {
						count: __props.entries.length,
						total: __props.total
					})) + " · " + (0, vue.toDisplayString)(__props.strings.listHint), 1)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.strings.keepHint), 1)], 64))])
				], 544);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetCalendar.vue
	var _hoisted_1$16 = {
		key: 0,
		class: "anwp-sheet__cal"
	};
	var _hoisted_2$15 = { class: "anwp-sheet__cal-head" };
	var _hoisted_3$14 = ["aria-label"];
	var _hoisted_4$13 = { class: "anwp-sheet__cal-title" };
	var _hoisted_5$13 = ["aria-label"];
	var _hoisted_6$13 = ["id", "aria-label"];
	var _hoisted_7$13 = {
		class: "anwp-sheet__cal-row",
		role: "row"
	};
	var _hoisted_8$13 = ["aria-label"];
	var _hoisted_9$13 = [
		"id",
		"aria-selected",
		"aria-label",
		"onClick"
	];
	var _hoisted_10$12 = { class: "anwp-sheet__cal-foot" };
	var _hoisted_11$11 = {
		key: 1,
		class: "anwp-sheet__time"
	};
	var _hoisted_12$10 = ["id"];
	var _hoisted_13$10 = ["id", "aria-labelledby"];
	var _hoisted_14$10 = [
		"id",
		"aria-selected",
		"onClick"
	];
	var TIME_PAGE = 6;
	var _sfc_main$17 = {
		__name: "AnwpSheetCalendar",
		props: {
			/** Base id: the parts' ids (`-cal`, `-hour`, `-min`) and the days' / items' prefix. */
			id: {
				type: String,
				required: true
			},
			kind: {
				type: String,
				default: "date"
			},
			/** First day of the week, 0 = Sunday (WP `start_of_week`). */
			weekStart: {
				type: Number,
				default: 1
			},
			/** Language of the month and weekday names (the page's `lang`). */
			locale: {
				type: String,
				default: void 0
			},
			strings: {
				type: Object,
				required: true
			},
			dir: {
				type: String,
				default: "ltr"
			}
		},
		emits: ["pick", "clear"],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* Date / datetime / time picker (P6, boards Pickers date / dt / time): a `manual` popover inside the grid root
			* that never takes focus (rule 3). The grid's focus textarea keeps the keys and passes them to `key()`; its
			* `aria-activedescendant` points at `activeId` (the cursor day, or the hour / minute in use).
			*
			* Arrows only move the cursor. A pick (Enter, Tab, a click) writes the cell text through `pick`: the grid
			* puts it in the editor, and commits it when `done` (rule 4: the one parse path). `datetime` has three parts,
			* calendar -> hour -> minute (Tab / Shift+Tab cycle them); `time` has the two lists.
			*/
			const TIME_PARTS = ["hour", "min"];
			const PARTS = {
				date: ["cal"],
				datetime: [
					"cal",
					"hour",
					"min"
				],
				time: ["hour", "min"]
			};
			const HOURS = Array.from({ length: 24 }, (_, i) => i);
			/** Minutes step by 5 (boards); a typed minute off the step is added to the list. */
			const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5);
			/** Items a time list shows (its CSS height) - PageUp / PageDown move this many. */
			const pad = (n) => String(n).padStart(2, "0");
			const props = __props;
			const emit = __emit;
			const el = (0, vue.ref)(null);
			const lists = {};
			/** The day the arrows are on (always a date). */
			const cursor = (0, vue.ref)(today());
			/** The picked day, hour and minute (null = none yet). */
			const day = (0, vue.ref)(null);
			const hour = (0, vue.ref)(null);
			const minute = (0, vue.ref)(null);
			/** A typed minute off the 5-minute step, kept in the list. */
			const extra = (0, vue.ref)(null);
			const part = (0, vue.ref)("cal");
			/** Contents are in the DOM only while open: a page may mount many grids. */
			const shown = (0, vue.ref)(false);
			let anchor = null;
			function today() {
				const d = /* @__PURE__ */ new Date();
				return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
			}
			const formats = (0, vue.computed)(() => ({
				title: new Intl.DateTimeFormat(props.locale, {
					month: "long",
					year: "numeric",
					timeZone: "UTC"
				}),
				full: new Intl.DateTimeFormat(props.locale, {
					weekday: "long",
					day: "numeric",
					month: "long",
					year: "numeric",
					timeZone: "UTC"
				})
			}));
			const names = (0, vue.computed)(() => ({
				short: weekdayNames(props.locale, props.weekStart),
				long: weekdayNames(props.locale, props.weekStart, "long")
			}));
			function utc(iso) {
				const [y, m, d] = splitIso(iso);
				return Date.UTC(y, m - 1, d);
			}
			const title = (0, vue.computed)(() => formats.value.title.format(utc(cursor.value)));
			const weeks = (0, vue.computed)(() => {
				const [y, m] = splitIso(cursor.value);
				const days = monthGrid(y, m, props.weekStart);
				return Array.from({ length: 6 }, (_, w) => days.slice(w * 7, w * 7 + 7));
			});
			function fullDate(iso) {
				return formats.value.full.format(utc(iso));
			}
			function items(p) {
				if ("hour" === p) return HOURS;
				return null === extra.value ? MINUTES : [...MINUTES, extra.value].sort((a, b) => a - b);
			}
			function value(p) {
				return "hour" === p ? hour.value : minute.value;
			}
			/** The element `aria-activedescendant` names: the cursor day, or the value of the list in use. */
			const activeId = (0, vue.computed)(() => {
				if ("cal" === part.value) return props.id + "-" + cursor.value;
				const v = value(part.value);
				return null === v ? void 0 : props.id + "-" + part.value + "-" + v;
			});
			/** The part in use (`aria-controls`). */
			const partId = (0, vue.computed)(() => props.id + "-" + part.value);
			/** The cell text for the picks so far. */
			function text() {
				const time = null === hour.value && null === minute.value ? "" : pad(hour.value ?? 0) + ":" + pad(minute.value ?? 0);
				if ("time" === props.kind) return time;
				const date = day.value ?? cursor.value;
				return "date" === props.kind || !time ? date : date + " " + time;
			}
			/**
			* Read the editor's text into the picker: its date moves the cursor, its time picks the hour and minute.
			* Text that isn't a value yet (half typed, flagged) leaves the picker as it is.
			*
			* @param {string}  raw
			* @param {boolean} [reset] Opening: forget earlier picks first.
			*/
			function sync(raw, reset = false) {
				const parse = {
					date: parseDate,
					datetime: parseDateTime,
					time: parseTime
				}[props.kind];
				const out = parse(raw);
				const val = out.flag ? "" : out.value;
				const date = "time" === props.kind ? "" : val.slice(0, 10);
				const time = "time" === props.kind ? val : val.slice(11);
				if (reset) {
					day.value = null;
					hour.value = null;
					minute.value = null;
					extra.value = null;
					cursor.value = today();
				}
				if (date) {
					day.value = date;
					cursor.value = date;
				}
				if (time) {
					hour.value = +time.slice(0, 2);
					minute.value = +time.slice(3, 5);
					extra.value = minute.value % 5 ? minute.value : null;
				}
			}
			function moveCursor(iso) {
				cursor.value = iso;
				part.value = PARTS[props.kind].includes("cal") ? "cal" : part.value;
			}
			/** A click on a day: the date picker commits; datetime goes on to the hour. */
			function pickDay(iso) {
				day.value = iso;
				cursor.value = iso;
				emit("pick", text(), "date" === props.kind);
				if ("datetime" === props.kind) enter("hour");
			}
			/** A click on an hour goes on to the minute; a click on a minute commits. */
			function pickTime(p, v) {
				if ("hour" === p) hour.value = v;
				else {
					minute.value = v;
					hour.value = hour.value ?? 0;
				}
				emit("pick", text(), "min" === p);
				if ("hour" === p) enter("min");
			}
			/** Use a part; a list with no value yet starts on its first item. */
			function enter(p) {
				part.value = p;
				if ("hour" === p && null === hour.value) hour.value = 0;
				else if ("min" === p && null === minute.value) minute.value = 0;
				(0, vue.nextTick)(reveal);
			}
			/** Pick what the part in use points at and write the text (Enter, Tab). */
			function pickPart() {
				if ("cal" === part.value) day.value = cursor.value;
				emit("pick", text(), false);
			}
			function cycle(back) {
				const parts = PARTS[props.kind];
				pickPart();
				enter(parts[(parts.indexOf(part.value) + (back ? -1 : 1) + parts.length) % parts.length]);
			}
			function moveList(p, delta, edge) {
				const all = items(p);
				const at = all.indexOf(value(p));
				const to = edge ? delta < 0 ? 0 : all.length - 1 : Math.min(all.length - 1, Math.max(0, (at < 0 ? 0 : at) + delta));
				if ("hour" === p) hour.value = all[to];
				else minute.value = all[to];
				(0, vue.nextTick)(reveal);
			}
			/**
			* A key from the grid's focus textarea while the picker is open.
			*
			* Enter (and Tab in the date picker) picks, then returns false: the grid's key map commits and moves as it
			* always does. Esc returns false too (the key map's cancel restores the old value, rule 4).
			*
			* @param {KeyboardEvent} e
			* @returns {boolean} True when the picker used the key (the grid stops it).
			*/
			function key(e) {
				const parts = PARTS[props.kind];
				const rtl = "rtl" === props.dir;
				const side = {
					ArrowLeft: rtl ? 1 : -1,
					ArrowRight: rtl ? -1 : 1
				}[e.key];
				if (e.altKey || e.ctrlKey || e.metaKey) return false;
				if ("Enter" === e.key) {
					pickPart();
					return false;
				}
				if ("Tab" === e.key) {
					if (1 === parts.length) {
						pickPart();
						return false;
					}
					cycle(e.shiftKey);
					return true;
				}
				if (e.shiftKey && !("cal" === part.value && /^Page/.test(e.key))) return false;
				if ("cal" === part.value) {
					const at = weeks.value.flat().findIndex((d) => d.iso === cursor.value) % 7;
					const to = {
						ArrowUp: () => addDays(cursor.value, -7),
						ArrowDown: () => addDays(cursor.value, 7),
						PageUp: () => addMonths(cursor.value, e.shiftKey ? -12 : -1),
						PageDown: () => addMonths(cursor.value, e.shiftKey ? 12 : 1),
						Home: () => addDays(cursor.value, -at),
						End: () => addDays(cursor.value, 6 - at)
					}[e.key];
					if (side) cursor.value = addDays(cursor.value, side);
					else if (to) cursor.value = to();
					else return false;
					return true;
				}
				const step = {
					ArrowUp: -1,
					ArrowDown: 1,
					PageUp: -6,
					PageDown: TIME_PAGE
				}[e.key];
				if (side) cycle(side < 0);
				else if (step) moveList(part.value, step, false);
				else if ("Home" === e.key || "End" === e.key) moveList(part.value, "Home" === e.key ? -1 : 1, true);
				else return false;
				return true;
			}
			/** Scroll the hour / minute in use into its list's view (the list's own scroll, never the page's). */
			function reveal() {
				for (const p of TIME_PARTS) {
					const box = lists[p];
					const at = items(p).indexOf(value(p));
					if (!box || at < 0) continue;
					const h = box.firstElementChild?.offsetHeight || 32;
					const top = at * h;
					if (top < box.scrollTop) box.scrollTop = top;
					else if (top + h > box.scrollTop + box.clientHeight) box.scrollTop = top + h - box.clientHeight;
				}
			}
			function isOpen() {
				return !!el.value?.matches(":popover-open");
			}
			/**
			* @param {{top: number, bottom: number, left: number, right: number}} cell Viewport box of the cell.
			* @param {string}                                                     raw  The editor's text.
			*/
			function open(cell, raw) {
				anchor = cell;
				sync(raw, true);
				part.value = PARTS[props.kind][0];
				if ("cal" !== part.value) enter(part.value);
				shown.value = true;
				if (!isOpen()) el.value.showPopover();
				position();
				(0, vue.nextTick)(reveal);
			}
			function close() {
				anchor = null;
				shown.value = false;
				if (isOpen()) el.value.hidePopover();
			}
			function position() {
				const pop = el.value;
				if (!anchor || !isOpen()) return;
				const size = pop.getBoundingClientRect();
				const pos = place(anchor, {
					width: size.width,
					height: size.height
				}, {
					width: document.documentElement.clientWidth,
					height: document.documentElement.clientHeight
				}, { rtl: "rtl" === props.dir });
				pop.style.left = pos.left + "px";
				pop.style.top = pos.top + "px";
			}
			(0, vue.onUpdated)(position);
			__expose({
				open,
				close,
				isOpen,
				key,
				sync,
				activeId,
				partId
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					ref_key: "el",
					ref: el,
					class: (0, vue.normalizeClass)(["anwp-sheet__pop anwp-sheet__cal-pop", "is-" + __props.kind]),
					popover: "manual",
					onMousedown: _cache[3] || (_cache[3] = (0, vue.withModifiers)(() => {}, ["prevent"])),
					onContextmenu: _cache[4] || (_cache[4] = (0, vue.withModifiers)(() => {}, ["prevent"]))
				}, [shown.value && "time" !== __props.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$16, [
					(0, vue.createElementVNode)("div", _hoisted_2$15, [
						(0, vue.createElementVNode)("button", {
							type: "button",
							tabindex: "-1",
							class: "anwp-sheet__cal-nav",
							"aria-label": __props.strings.prevMonth,
							onClick: _cache[0] || (_cache[0] = ($event) => moveCursor((0, vue.unref)(addMonths)(cursor.value, -1)))
						}, [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(["dashicons", "rtl" === __props.dir ? "dashicons-arrow-right-alt2" : "dashicons-arrow-left-alt2"]),
							"aria-hidden": "true"
						}, null, 2)], 8, _hoisted_3$14),
						(0, vue.createElementVNode)("span", _hoisted_4$13, (0, vue.toDisplayString)(title.value), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							tabindex: "-1",
							class: "anwp-sheet__cal-nav",
							"aria-label": __props.strings.nextMonth,
							onClick: _cache[1] || (_cache[1] = ($event) => moveCursor((0, vue.unref)(addMonths)(cursor.value, 1)))
						}, [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(["dashicons", "rtl" === __props.dir ? "dashicons-arrow-left-alt2" : "dashicons-arrow-right-alt2"]),
							"aria-hidden": "true"
						}, null, 2)], 8, _hoisted_5$13)
					]),
					(0, vue.createElementVNode)("div", {
						id: __props.id + "-cal",
						class: "anwp-sheet__cal-grid",
						role: "grid",
						"aria-label": title.value
					}, [(0, vue.createElementVNode)("div", _hoisted_7$13, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(names.value.short, (name, i) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: i,
							class: "anwp-sheet__wd",
							role: "columnheader",
							"aria-label": names.value.long[i]
						}, (0, vue.toDisplayString)(name), 9, _hoisted_8$13);
					}), 128))]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(weeks.value, (week, w) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: w,
							class: "anwp-sheet__cal-row",
							role: "row"
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(week, (d) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								id: __props.id + "-" + d.iso,
								key: d.iso,
								class: (0, vue.normalizeClass)(["anwp-sheet__day", {
									"is-out": d.out,
									"is-sel": d.iso === day.value,
									"is-focus": "cal" === part.value && d.iso === cursor.value
								}]),
								role: "gridcell",
								"aria-selected": d.iso === day.value,
								"aria-label": fullDate(d.iso),
								onClick: ($event) => pickDay(d.iso)
							}, (0, vue.toDisplayString)(d.day), 11, _hoisted_9$13);
						}), 128))]);
					}), 128))], 8, _hoisted_6$13),
					(0, vue.createElementVNode)("div", _hoisted_10$12, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)("date" === __props.kind ? __props.strings.typeDate : __props.strings.typeDateTime), 1), (0, vue.createElementVNode)("button", {
						type: "button",
						tabindex: "-1",
						class: "anwp-sheet__cal-clear",
						onClick: _cache[2] || (_cache[2] = ($event) => emit("clear"))
					}, (0, vue.toDisplayString)(__props.strings.clear), 1)])
				])) : (0, vue.createCommentVNode)("", true), shown.value && "date" !== __props.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_11$11, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(TIME_PARTS, (p) => {
					return (0, vue.createElementVNode)("div", {
						key: p,
						class: "anwp-sheet__time-col"
					}, [(0, vue.createElementVNode)("div", {
						id: __props.id + "-" + p + "-lab",
						class: "anwp-sheet__time-lab"
					}, (0, vue.toDisplayString)("hour" === p ? __props.strings.hour : __props.strings.minute), 9, _hoisted_12$10), (0, vue.createElementVNode)("div", {
						id: __props.id + "-" + p,
						ref_for: true,
						ref: (box) => lists[p] = box,
						class: "anwp-sheet__time-list",
						role: "listbox",
						"aria-labelledby": __props.id + "-" + p + "-lab"
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(items(p), (v) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							id: __props.id + "-" + p + "-" + v,
							key: v,
							class: (0, vue.normalizeClass)(["anwp-sheet__time-it", {
								"is-sel": v === value(p),
								"is-focus": part.value === p && v === value(p)
							}]),
							role: "option",
							"aria-selected": v === value(p),
							onClick: ($event) => pickTime(p, v)
						}, (0, vue.toDisplayString)(pad(v)), 11, _hoisted_14$10);
					}), 128))], 8, _hoisted_13$10)]);
				}), 64))])) : (0, vue.createCommentVNode)("", true)], 34);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetCards.vue
	var _hoisted_1$15 = { class: "anwp-sheet__cards" };
	var _hoisted_2$14 = {
		key: 0,
		class: "anwp-sheet__cardbar"
	};
	var _hoisted_3$13 = { class: "anwp-sheet__hint" };
	var _hoisted_4$12 = ["aria-label"];
	var _hoisted_5$12 = ["aria-setsize", "aria-posinset"];
	var _hoisted_6$12 = ["data-card", "onClick"];
	var _hoisted_7$12 = { class: "anwp-sheet__cnum" };
	var _hoisted_8$12 = { class: "anwp-sheet__cmain" };
	var _hoisted_9$12 = {
		key: 1,
		class: "anwp-sheet__cpend"
	};
	var PITCH = 63;
	var _sfc_main$16 = {
		__name: "AnwpSheetCards",
		props: {
			/** The non-blank rows: `{row, index}` (rowStore `nonBlank()`). */
			items: {
				type: Array,
				required: true
			},
			/** `( row ) => {title, sub, bad, chip: [modifier, dashicon, label] | null, pending}`. */
			describe: {
				type: Function,
				required: true
			},
			/** The grid's active row index. */
			active: {
				type: Number,
				default: 0
			},
			height: {
				type: String,
				default: ""
			},
			/** The grid's merged strings. */
			strings: {
				type: Object,
				required: true
			},
			/** The grid's `fixedRows`: no Paste / Add Row bar (the rows are the consumer's). */
			fixed: {
				type: Boolean,
				default: false
			}
		},
		emits: [
			"open",
			"paste",
			"add"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* AnWP Sheet - the row form's card list (PLAN.md Phase 4 T7, board Phone `list`).
			*
			* Below the grid's `formBelow` width the grid shows this instead of its cells: one card per non-blank row.
			* It is a view of the grid's store (rule 6) - the grid hands in the rows and describes each card; a card
			* tap, Paste and Add Row go back to the grid as events. Cards are `<button>`s in a `role="list"`, a fixed
			* height each, virtualized with the grid's window (core/virtual.js); the active row's card always renders.
			*/
			const props = __props;
			const emit = __emit;
			/** A card is 64px with its borders; neighbours share one border, so they sit 63px apart (board `ph-card`, margin -1px). */
			const scroller = (0, vue.ref)(null);
			const viewportH = (0, vue.ref)(480);
			const win = (0, vue.shallowRef)({
				start: 0,
				end: 60
			});
			let resizeObs = null;
			const digits = (0, vue.computed)(() => String((props.items[props.items.length - 1]?.index ?? 0) + 1).length);
			/** Position of a row in the list, -1 when it has no card (blank). */
			function posOf(index) {
				return props.items.findIndex((item) => item.index === index);
			}
			/** The cards in the DOM: all of them up to VIRTUAL_MIN, else the scroll window plus the active row's card. */
			const shown = (0, vue.computed)(() => {
				const all = props.items;
				const out = [];
				const add = (pos) => out.push({
					...all[pos],
					pos,
					card: props.describe(all[pos].row)
				});
				const big = all.length > 100;
				const start = big ? win.value.start : 0;
				const end = big ? Math.min(win.value.end, all.length) : all.length;
				for (let pos = start; pos < end; pos++) add(pos);
				const active = big ? posOf(props.active) : -1;
				if (-1 !== active && (active < start || active >= end)) add(active);
				return out;
			});
			function updateWindow() {
				const { start, end } = sliceWindow(scroller.value.scrollTop, viewportH.value, PITCH);
				if (start !== win.value.start || end !== win.value.end) win.value = {
					start,
					end
				};
			}
			function onScroll() {
				updateWindow();
			}
			function measure() {
				viewportH.value = scroller.value.clientHeight;
				updateWindow();
			}
			/**
			* Scroll a row's card into view and focus it.
			*
			* @param {number}  index  Row index.
			* @param {boolean} [focus=true]
			* @returns {boolean} False when the row has no card.
			*/
			function reveal(index, focus = true) {
				const pos = posOf(index);
				const sc = scroller.value;
				if (-1 === pos || !sc) return false;
				const top = pos * PITCH;
				if (top < sc.scrollTop) sc.scrollTop = top;
				else if (top + PITCH + 1 > sc.scrollTop + sc.clientHeight) sc.scrollTop = top + PITCH + 1 - sc.clientHeight;
				updateWindow();
				if (focus) (0, vue.nextTick)(() => sc.querySelector("[data-card=\"" + index + "\"]")?.focus({ preventScroll: true }));
				return true;
			}
			/**
			* Focus a bar button (no card to land on).
			*
			* @param {'paste'|'add'} [which='paste']
			*/
			function focusBar(which = "paste") {
				scroller.value?.parentNode.querySelector("[data-bar=\"" + which + "\"]")?.focus();
			}
			(0, vue.onMounted)(() => {
				measure();
				if ("undefined" !== typeof ResizeObserver) {
					resizeObs = new ResizeObserver(measure);
					resizeObs.observe(scroller.value);
				}
			});
			(0, vue.onBeforeUnmount)(() => resizeObs?.disconnect());
			__expose({
				reveal,
				focusBar
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$15, [
					!__props.fixed ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_2$14, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "anwp-sheet__btn",
						"data-bar": "paste",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("paste"))
					}, [_cache[2] || (_cache[2] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-clipboard",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.strings.pasteRows), 1)]), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "anwp-sheet__btn",
						"data-bar": "add",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("add"))
					}, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-plus",
						"aria-hidden": "true"
					}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.strings.addRow), 1)])])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createElementVNode)("div", _hoisted_3$13, (0, vue.toDisplayString)((0, vue.unref)(format)(__props.strings.cardsHint, { count: __props.items.length })), 1),
					(0, vue.createElementVNode)("div", {
						ref_key: "scroller",
						ref: scroller,
						class: "anwp-sheet__cardscroll",
						style: (0, vue.normalizeStyle)({ maxHeight: __props.height || void 0 }),
						onScroll
					}, [(0, vue.createElementVNode)("div", {
						class: "anwp-sheet__cardlist",
						role: "list",
						"aria-label": __props.strings.cardsLabel,
						style: (0, vue.normalizeStyle)({
							height: (__props.items.length ? __props.items.length * PITCH + 1 : 0) + "px",
							"--anwp-sheet-num": digits.value + "ch"
						})
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(shown.value, (item) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: item.row._rid,
							class: "anwp-sheet__item",
							role: "listitem",
							"aria-setsize": __props.items.length,
							"aria-posinset": item.pos + 1,
							style: (0, vue.normalizeStyle)({ top: item.pos * PITCH + "px" })
						}, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: (0, vue.normalizeClass)(["anwp-sheet__card", {
								"is-bad": item.card.bad,
								"is-staged": item.card.staged
							}]),
							"data-card": item.index,
							onClick: ($event) => emit("open", item.index)
						}, [
							(0, vue.createElementVNode)("span", _hoisted_7$12, (0, vue.toDisplayString)(item.index + 1), 1),
							(0, vue.createElementVNode)("span", _hoisted_8$12, [(0, vue.createElementVNode)("strong", null, (0, vue.toDisplayString)(item.card.title), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(item.card.sub), 1)]),
							item.card.chip ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: 0,
								class: (0, vue.normalizeClass)(["anwp-sheet__chip", "is-" + item.card.chip[0]])
							}, [(0, vue.createElementVNode)("span", {
								class: (0, vue.normalizeClass)(["dashicons", "dashicons-" + item.card.chip[1]]),
								"aria-hidden": "true"
							}, null, 2), (0, vue.createTextVNode)((0, vue.toDisplayString)(item.card.chip[2]), 1)], 2)) : item.card.pending ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_9$12, (0, vue.toDisplayString)(__props.strings.notImported), 1)) : (0, vue.createCommentVNode)("", true),
							_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", {
								class: "anwp-sheet__chev dashicons dashicons-arrow-right-alt2",
								"aria-hidden": "true"
							}, null, -1))
						], 10, _hoisted_6$12)], 12, _hoisted_5$12);
					}), 128))], 12, _hoisted_4$12)], 36)
				]);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetForm.vue
	var _hoisted_1$14 = ["aria-labelledby"];
	var _hoisted_2$13 = { class: "anwp-sheet__fhead" };
	var _hoisted_3$12 = ["id"];
	var _hoisted_4$11 = ["aria-label"];
	var _hoisted_5$11 = { key: 0 };
	var _hoisted_6$11 = ["href"];
	var _hoisted_7$11 = { class: "anwp-sheet__fields" };
	var _hoisted_8$11 = {
		key: 0,
		class: "anwp-sheet__fcheck"
	};
	var _hoisted_9$11 = [
		"id",
		"checked",
		"data-f",
		"aria-invalid",
		"aria-describedby"
	];
	var _hoisted_10$11 = ["for"];
	var _hoisted_11$10 = {
		key: 0,
		class: "dashicons dashicons-lock",
		"aria-hidden": "true"
	};
	var _hoisted_12$9 = ["value"];
	var _hoisted_13$9 = {
		key: 0,
		value: "keep"
	};
	var _hoisted_14$9 = ["value"];
	var _hoisted_15$9 = ["value"];
	var _hoisted_16$9 = ["value"];
	var _hoisted_17$8 = ["id"];
	var _hoisted_18$8 = { class: "anwp-sheet__ffoot" };
	var _hoisted_19$7 = ["aria-disabled"];
	var _hoisted_20$7 = ["aria-disabled"];
	var _hoisted_21$7 = {
		class: "anwp-sheet__sr",
		"aria-live": "polite"
	};
	var _sfc_main$15 = {
		__name: "AnwpSheetForm",
		props: {
			/** The grid's id prefix: field ids are `<id>-f<col>`. */
			id: {
				type: String,
				required: true
			},
			/** The row shown, or null. */
			row: {
				type: Object,
				default: null
			},
			index: {
				type: Number,
				default: 0
			},
			/** "of M": the rows up to the last filled one. */
			count: {
				type: Number,
				default: 0
			},
			hasPrev: {
				type: Boolean,
				default: false
			},
			hasNext: {
				type: Boolean,
				default: false
			},
			/** The visible data columns. */
			columns: {
				type: Array,
				required: true
			},
			/** `( col ) => {level, text} | null` - the cell's flag. */
			flag: {
				type: Function,
				required: true
			},
			/** `( col ) => { label, title } | null` - the consumer's staged mark (`cellMark`): the field gets the tint. */
			mark: {
				type: Function,
				default: () => null
			},
			/** `( col ) => string` - an empty cell's grey text (the column's `placeholder`), as the field's placeholder. */
			placeholder: {
				type: Function,
				default: () => ""
			},
			/** `( col ) => boolean`. */
			readOnly: {
				type: Function,
				required: true
			},
			/** `( col ) => string` - why the cell is read-only. */
			readOnlyText: {
				type: Function,
				required: true
			},
			/** The row result (normalised), or null. */
			result: {
				type: Object,
				default: null
			},
			/** [chip modifier, dashicon] of the result's state. */
			chip: {
				type: Array,
				default: null
			},
			strings: {
				type: Object,
				required: true
			},
			coarse: {
				type: Boolean,
				default: false
			}
		},
		emits: [
			"commit",
			"move",
			"closed"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* AnWP Sheet - the row form's edit dialog (PLAN.md Phase 4 T8, board PhoneEdit).
			*
			* A modal `<dialog>` over one row: its result, then one labelled field per visible data column. A view of
			* the grid's store (rule 6): the grid hands in the row and its flags; every write goes back as a `commit`
			* event, which the grid runs through its one write path (rule 5: one field = one undo step, `parseInput`).
			* Text fields commit on `change` (blur / Enter), selects, checkboxes and native date / time inputs on their
			* own `change`; a field typed into and not yet committed is committed before Previous / Next, Done, the
			* close button and Esc, so closing never drops what was typed.
			*/
			const props = __props;
			const emit = __emit;
			/** Narrow fields share a line, two per line (board: Weight + Height). */
			const HALF = /* @__PURE__ */ new Set([
				"number",
				"duration",
				"time"
			]);
			const KEYPADS = {
				number: "decimal",
				duration: "decimal"
			};
			const el = (0, vue.ref)(null);
			const title = (0, vue.ref)(null);
			const body = (0, vue.ref)(null);
			const live = (0, vue.ref)("");
			/** Fields typed into and not committed yet. */
			const dirty = /* @__PURE__ */ new Set();
			/** A text field's value after its last input, for the typing filter (it acts only while the text fits). */
			const last = /* @__PURE__ */ new WeakMap();
			let viewport = null;
			/** Open, and `closed` not sent yet. */
			let shown = false;
			const fields = (0, vue.computed)(() => {
				const row = props.row;
				if (!row) return [];
				return props.columns.map((col, c) => {
					const value = row[col.name];
					const id = props.id + "-f" + c;
					const ro = props.readOnly(col);
					const flag = props.flag(col);
					const roMsg = ro ? props.readOnlyText(col) : "";
					const note = flag || (roMsg ? {
						level: "info",
						text: roMsg
					} : null);
					const field = {
						col,
						c,
						id,
						title: String(col.title ?? col.name),
						half: HALF.has(col.type),
						note,
						invalid: "error" === flag?.level || void 0
					};
					const staged = !flag && !!props.mark(col);
					const attrs = {
						id,
						class: [
							"anwp-sheet__fin",
							flag && "is-" + ("error" === flag.level ? "bad" : "warn"),
							staged && "is-staged"
						],
						placeholder: props.placeholder(col) || void 0,
						"data-f": c,
						"aria-invalid": field.invalid,
						"aria-describedby": note ? id + "-e" : void 0
					};
					if (ro) {
						const on = "checkbox" === col.type ? checkState(value) : null;
						return {
							...field,
							kind: "ro",
							attrs: {
								...attrs,
								type: "text",
								readonly: true
							},
							text: null === on ? displayText(col, value) : props.strings[on ? "checked" : "unchecked"]
						};
					}
					if ("checkbox" === col.type) return {
						...field,
						kind: "check",
						on: true === checkState(value)
					};
					if ("dropdown" === col.type) return {
						...field,
						kind: "select",
						attrs,
						options: optionIndex(col.source).options,
						...pickOf(col, value)
					};
					if (NATIVE_TYPES[col.type]) return {
						...field,
						kind: "native",
						attrs: {
							...attrs,
							type: NATIVE_TYPES[col.type]
						},
						text: nativeValue(col.type, value)
					};
					if ("textarea" === col.type) return {
						...field,
						kind: "textarea",
						attrs,
						text: displayText(col, value)
					};
					return {
						...field,
						kind: "text",
						attrs: {
							...attrs,
							type: "text",
							inputmode: KEYPADS[col.type],
							autocomplete: "off"
						},
						text: displayText(col, value)
					};
				});
			});
			/**
			* The select's choice for a stored value (D18): a known key, or text that is exactly one option's label
			* (rows loaded with names); anything else is kept as a first "(not in list)" option.
			*/
			function pickOf(col, value) {
				const text = displayText(col, value);
				if ("" === text) return {
					at: "",
					keep: null
				};
				const { byKey } = optionIndex(col.source);
				const hit = byKey.has(String(value)) ? { key: value } : resolveOption(col.source, value);
				const at = hit && !hit.ambiguous ? byKey.get(String(hit.key)) : void 0;
				return void 0 === at ? {
					at: "keep",
					keep: text
				} : {
					at: String(at),
					keep: null
				};
			}
			function fieldOf(target) {
				return "f" in (target?.dataset || {}) ? fields.value[Number(target.dataset.f)] : null;
			}
			/** Send one field's value to the grid (one undo step); a new red flag is read out. */
			function commit(target) {
				const field = fieldOf(target);
				dirty.delete(target);
				if (!field || "ro" === field.kind) return;
				let write;
				if ("check" === field.kind) write = { value: target.checked ? "1" : "0" };
				else if ("select" === field.kind) {
					if ("keep" === target.value) return;
					write = { value: "" === target.value ? "" : field.options[Number(target.value)].key };
				} else if ("native" === field.kind) {
					if (target.validity.badInput || target.value === field.text) return;
					write = { raw: target.value };
				} else write = { raw: target.value };
				emit("commit", field.c, write);
				if ("text" === field.kind || "textarea" === field.kind) (0, vue.nextTick)(() => {
					const now = fieldOf(target);
					if (now && !dirty.has(target) && target.value !== now.text) target.value = now.text;
				});
				const flag = props.flag(field.col);
				if ("error" === flag?.level) say(flag.text);
			}
			function say(text) {
				live.value = "";
				requestAnimationFrame(() => {
					live.value = text;
				});
			}
			/** The typing filter (P1: masks, D19 duration) on a typed key, as in the grid's editor. */
			function onInput(e) {
				const target = e.target;
				const field = fieldOf(target);
				if (!field) return;
				dirty.add(target);
				const filter = "text" === field.kind ? typingFilter(field.col) : null;
				if (!filter) return;
				const typed = !e.isComposing && /^(insertText|delete)/.test(e.inputType || "");
				const before = last.get(target) ?? "";
				if (typed && filter(before, { autofill: false }).text === before) {
					const out = filter(target.value, {
						autofill: !e.inputType.startsWith("delete"),
						caret: target.selectionStart
					});
					if (out.text !== target.value) {
						target.value = out.text;
						target.setSelectionRange(out.caret, out.caret);
					}
				}
				last.set(target, target.value);
			}
			function onChange(e) {
				if (fieldOf(e.target)) commit(e.target);
			}
			function onFocusIn(e) {
				if (fieldOf(e.target)) last.set(e.target, e.target.value);
			}
			/** Commit every field typed into and not committed yet (iOS "Done" on a native picker reports no `change`, A10). */
			function flush() {
				for (const target of [...dirty]) commit(target);
			}
			function move(delta) {
				if (!(delta < 0 ? props.hasPrev : props.hasNext)) return;
				flush();
				emit("move", delta);
				(0, vue.nextTick)(() => {
					if (body.value) body.value.scrollTop = 0;
					say(title.value?.textContent || "");
				});
			}
			/** Keep the focused field above the on-screen keyboard (rule 7: only while open, on a coarse pointer). */
			function keepVisible() {
				const active = document.activeElement;
				if (fieldOf(active) && el.value.contains(active)) active.scrollIntoView({ block: "nearest" });
			}
			function watchViewport(on) {
				const vv = window.visualViewport;
				if (on && vv && !viewport) {
					viewport = vv;
					vv.addEventListener("resize", keepVisible);
				} else if (!on && viewport) {
					viewport.removeEventListener("resize", keepVisible);
					viewport = null;
				}
			}
			function isOpen() {
				return !!el.value?.open;
			}
			/** Show it modal; focus goes to the heading, so no keyboard pops up. */
			function open() {
				if (!isOpen()) el.value.showModal();
				shown = true;
				live.value = "";
				(0, vue.nextTick)(() => {
					title.value?.focus();
					if (body.value) body.value.scrollTop = 0;
				});
				watchViewport(props.coarse);
			}
			/**
			* Done, the close button, Esc, or the grid (its view went wide): commit what is typed, then close. `closed`
			* goes out at once: `close()` has just put focus back on the card the dialog opened from, and the grid
			* moves it to the current row's card in the same task (the `close` event comes a task later).
			*/
			function close() {
				if (isOpen()) {
					flush();
					el.value.close();
					finish();
				}
			}
			/** Once per opening: also the `close` event's, for a close that didn't go through `close()`. */
			function finish() {
				if (!shown) return;
				shown = false;
				dirty.clear();
				watchViewport(false);
				emit("closed");
			}
			(0, vue.onBeforeUnmount)(() => watchViewport(false));
			__expose({
				open,
				close,
				isOpen
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("dialog", {
					ref_key: "el",
					ref: el,
					class: "anwp-sheet__form",
					"aria-labelledby": __props.id + "-ft",
					onCancel: (0, vue.withModifiers)(close, ["prevent"]),
					onClose: finish,
					onInput,
					onChange,
					onFocusin: onFocusIn
				}, [__props.row ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
					(0, vue.createElementVNode)("div", _hoisted_2$13, [(0, vue.createElementVNode)("h2", {
						id: __props.id + "-ft",
						ref_key: "title",
						ref: title,
						tabindex: "-1"
					}, (0, vue.toDisplayString)((0, vue.unref)(format)(__props.strings.formTitle, {
						row: __props.index + 1,
						count: __props.count
					})), 9, _hoisted_3$12), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "anwp-sheet__fx",
						"aria-label": __props.strings.close,
						onClick: close
					}, [..._cache[2] || (_cache[2] = [(0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-no-alt",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_4$11)]),
					(0, vue.createElementVNode)("div", {
						ref_key: "body",
						ref: body,
						class: "anwp-sheet__fbody"
					}, [__props.result ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 0,
						class: (0, vue.normalizeClass)(["anwp-sheet__fres", "is-" + __props.chip[0]])
					}, [
						(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["anwp-sheet__chip", "is-" + __props.chip[0]]) }, [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(["dashicons", "dashicons-" + __props.chip[1]]),
							"aria-hidden": "true"
						}, null, 2), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.strings.states[__props.result.state]), 1)], 2),
						__props.result.note || __props.result.message ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_5$11, (0, vue.toDisplayString)(__props.result.note || __props.result.message), 1)) : (0, vue.createCommentVNode)("", true),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.result.links, (link) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
								key: link.url,
								href: link.url,
								target: "_blank",
								rel: "noopener noreferrer"
							}, (0, vue.toDisplayString)(link.label), 9, _hoisted_6$11);
						}), 128))
					], 2)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("div", _hoisted_7$11, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(fields.value, (field) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: field.col.name,
							class: (0, vue.normalizeClass)(["anwp-sheet__f", { "is-half": field.half }])
						}, ["check" === field.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("label", _hoisted_8$11, [(0, vue.createElementVNode)("input", {
							id: field.id,
							type: "checkbox",
							checked: field.on,
							"data-f": field.c,
							"aria-invalid": field.invalid,
							"aria-describedby": field.note ? field.id + "-e" : void 0
						}, null, 8, _hoisted_9$11), (0, vue.createTextVNode)((0, vue.toDisplayString)(field.title), 1)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("label", {
							for: field.id,
							class: "anwp-sheet__flabel"
						}, ["ro" === field.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_11$10)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(field.title), 1)], 8, _hoisted_10$11), "select" === field.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("select", (0, vue.mergeProps)({
							key: 0,
							ref_for: true
						}, field.attrs, { value: field.at }), [
							_cache[3] || (_cache[3] = (0, vue.createElementVNode)("option", { value: "" }, null, -1)),
							null !== field.keep ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("option", _hoisted_13$9, (0, vue.toDisplayString)((0, vue.unref)(format)(__props.strings.notInListOption, { value: field.keep })), 1)) : (0, vue.createCommentVNode)("", true),
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(field.options, (option, i) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: i,
									value: String(i)
								}, (0, vue.toDisplayString)(option.label), 9, _hoisted_14$9);
							}), 128))
						], 16, _hoisted_12$9)) : "textarea" === field.kind ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("textarea", (0, vue.mergeProps)({
							key: 1,
							ref_for: true
						}, field.attrs, {
							rows: "3",
							value: field.text
						}), null, 16, _hoisted_15$9)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("input", (0, vue.mergeProps)({
							key: 2,
							ref_for: true
						}, field.attrs, { value: field.text }), null, 16, _hoisted_16$9))], 64)), field.note ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 2,
							id: field.id + "-e",
							class: (0, vue.normalizeClass)(["anwp-sheet__ferr", "is-" + field.note.level])
						}, [(0, vue.createElementVNode)("span", {
							class: (0, vue.normalizeClass)(["dashicons", "info" === field.note.level ? "dashicons-lock" : "dashicons-warning"]),
							"aria-hidden": "true"
						}, null, 2), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(field.note.text), 1)], 10, _hoisted_17$8)) : (0, vue.createCommentVNode)("", true)], 2);
					}), 128))])], 512),
					(0, vue.createElementVNode)("div", _hoisted_18$8, [
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "anwp-sheet__btn",
							"aria-disabled": !__props.hasPrev || void 0,
							onClick: _cache[0] || (_cache[0] = ($event) => move(-1))
						}, [_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", {
							class: "anwp-sheet__farrow dashicons dashicons-arrow-left-alt2",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.strings.previous), 1)], 8, _hoisted_19$7),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "anwp-sheet__btn",
							"aria-disabled": !__props.hasNext || void 0,
							onClick: _cache[1] || (_cache[1] = ($event) => move(1))
						}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.strings.next), 1), _cache[5] || (_cache[5] = (0, vue.createElementVNode)("span", {
							class: "anwp-sheet__farrow dashicons dashicons-arrow-right-alt2",
							"aria-hidden": "true"
						}, null, -1))], 8, _hoisted_20$7),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "anwp-sheet__btn is-primary",
							onClick: close
						}, (0, vue.toDisplayString)(__props.strings.done), 1)
					]),
					(0, vue.createElementVNode)("div", _hoisted_21$7, (0, vue.toDisplayString)(live.value), 1)
				], 64)) : (0, vue.createCommentVNode)("", true)], 40, _hoisted_1$14);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheetPaste.vue
	var _hoisted_1$13 = ["aria-labelledby"];
	var _hoisted_2$12 = { class: "anwp-sheet__fhead" };
	var _hoisted_3$11 = ["id"];
	var _hoisted_4$10 = ["aria-label"];
	var _hoisted_5$10 = { class: "anwp-sheet__fbody" };
	var _hoisted_6$10 = ["id"];
	var _hoisted_7$10 = { class: "anwp-sheet__pcols" };
	var _hoisted_8$10 = [
		"aria-label",
		"value",
		"aria-describedby"
	];
	var _hoisted_9$10 = ["id"];
	var _hoisted_10$10 = { class: "anwp-sheet__ffoot" };
	var _hoisted_11$9 = ["aria-disabled"];
	var _sfc_main$14 = {
		__name: "AnwpSheetPaste",
		props: {
			/** The grid's id prefix. */
			id: {
				type: String,
				required: true
			},
			/** The visible data columns, in order. */
			columns: {
				type: Array,
				required: true
			},
			/** Row number of the last non-blank row (0 = none): the rows go after it. */
			after: {
				type: Number,
				default: 0
			},
			strings: {
				type: Object,
				required: true
			},
			coarse: {
				type: Boolean,
				default: false
			}
		},
		emits: ["add", "closed"],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* AnWP Sheet - the paste box (PLAN.md Phase 4 T9, board PhonePaste).
			*
			* A phone has no Ctrl+V and no cell range to paste onto, so the row form pastes through this modal box.
			* Paste (the bar button) tries the async clipboard - HTML first, like the menu's Paste - and fills the box;
			* refused or missing, the box stays empty for a long-press paste. The box's own `paste` event goes through
			* `dom/clipboard.js` as well, so Excel / Sheets quoting and in-cell line breaks survive: the box shows the
			* rows as TSV (quoted where needed) and is read back with `parseTSV`. "Add N Rows" hands the matrix to the
			* grid, which pastes it after the last non-blank row through its paste pipeline (rule 5: one undo step).
			*/
			const props = __props;
			const emit = __emit;
			const el = (0, vue.ref)(null);
			const title = (0, vue.ref)(null);
			const box = (0, vue.ref)(null);
			const text = (0, vue.ref)("");
			/** Its content renders only while open (no live region or buttons in a closed dialog, like AnwpSheetForm's `row`). */
			const on = (0, vue.ref)(false);
			/**
			* Our own copied keys (D8) of the last paste, while the box still holds exactly that paste: `{text, raw}`.
			* Typing in the box drops them (the rows are read as typed).
			*/
			let kept = null;
			/** Open, and `closed` not sent yet. */
			let shown = false;
			/** Bumped on every opening: a clipboard read that resolves after a close or a new opening is dropped. */
			let turn = 0;
			/** The box as rows: blank lines dropped (they would add nothing); `raw` while the box is one paste of ours. */
			const clip = (0, vue.computed)(() => {
				const all = parseTSV(text.value);
				const keep = kept?.text === text.value ? kept.raw : null;
				const rows = [];
				const raw = keep ? [] : null;
				all.forEach((cells, r) => {
					if (cells.some((cell) => "" !== cell)) {
						rows.push(cells);
						raw?.push(keep[r] || []);
					}
				});
				return {
					rows,
					raw
				};
			});
			/** The summary around its bold row count: "<strong>4 rows</strong>, 5 of 8 columns. They go after row 6." */
			const summary = (0, vue.computed)(() => {
				const count = clip.value.rows.length;
				const width = clip.value.rows[0]?.length ?? 0;
				const total = props.columns.length;
				let line = format(props.strings.pasteSummary, {
					used: Math.min(width, total),
					total
				}) + " " + format(props.strings.pasteAfter, {
					count,
					row: props.after
				});
				if (width > total) line += " " + format(props.strings.pasteExtra, { count: width - total });
				const at = line.indexOf("{rows}");
				return -1 === at ? ["", " " + line] : [line.slice(0, at), line.slice(at + 6)];
			});
			/**
			* Put parsed rows in the box at the caret: as TSV, on lines of their own. Into an empty box, our own keys
			* are kept with it.
			*/
			function insert(parsed) {
				const ta = box.value;
				if (!parsed?.rows.length || !ta) return;
				let out = toTSV(parsed.rows).replace(/\r\n/g, "\n");
				const empty = "" === ta.value;
				const start = ta.selectionStart;
				const end = ta.selectionEnd;
				if (start > 0 && "\n" !== ta.value[start - 1]) out = "\n" + out;
				if (end < ta.value.length && "\n" !== ta.value[end]) out += "\n";
				ta.setRangeText(out, start, end, "end");
				text.value = ta.value;
				kept = empty && parsed.raw ? {
					text: ta.value,
					raw: parsed.raw
				} : null;
			}
			/** The box's own paste (a long-press Paste, Ctrl+V): `clipboardData`, HTML first (A1). */
			function onPaste(e) {
				e.preventDefault();
				insert(readClipboard(e.clipboardData));
			}
			function add() {
				const rows = clip.value.rows;
				if (!rows.length) return;
				const out = {
					rows,
					raw: clip.value.raw
				};
				close();
				emit("add", out);
			}
			function isOpen() {
				return !!el.value?.open;
			}
			/**
			* Show it, empty. With `read`, the clipboard is read right away (call it inside the tap that asked for it:
			* the browser may ask for permission) and its rows fill the box unless something was typed meanwhile.
			* Focus: the heading on a coarse pointer (no keyboard pops up), the box otherwise (Ctrl+V works at once).
			*
			* @param {boolean} [read=true]
			*/
			function open(read = true) {
				if (!isOpen()) el.value.showModal();
				shown = true;
				on.value = true;
				text.value = "";
				kept = null;
				const mine = ++turn;
				(0, vue.nextTick)(() => (props.coarse ? title.value : box.value)?.focus());
				if (read) readSystemClipboard().then(async (parsed) => {
					await (0, vue.nextTick)();
					if (mine === turn && isOpen() && "" === box.value?.value) insert(parsed);
				});
			}
			/** Cancel, the close button, Esc, Add, or the grid: close without a write. `closed` goes out at once (as in AnwpSheetForm). */
			function close() {
				if (isOpen()) {
					el.value.close();
					finish();
				}
			}
			/** Once per opening: also the `close` event's, for a close that didn't go through `close()`. */
			function finish() {
				if (!shown) return;
				shown = false;
				on.value = false;
				turn++;
				emit("closed");
			}
			__expose({
				open,
				close,
				isOpen
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("dialog", {
					ref_key: "el",
					ref: el,
					class: "anwp-sheet__form anwp-sheet__paste",
					"aria-labelledby": __props.id + "-pt",
					onCancel: (0, vue.withModifiers)(close, ["prevent"]),
					onClose: finish
				}, [on.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
					(0, vue.createElementVNode)("div", _hoisted_2$12, [(0, vue.createElementVNode)("h2", {
						id: __props.id + "-pt",
						ref_key: "title",
						ref: title,
						tabindex: "-1"
					}, (0, vue.toDisplayString)(__props.strings.pasteTitle), 9, _hoisted_3$11), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "anwp-sheet__fx",
						"aria-label": __props.strings.close,
						onClick: close
					}, [..._cache[1] || (_cache[1] = [(0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-no-alt",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_4$10)]),
					(0, vue.createElementVNode)("div", _hoisted_5$10, [
						(0, vue.createElementVNode)("p", {
							id: __props.id + "-pi",
							class: "anwp-sheet__pintro"
						}, (0, vue.toDisplayString)(__props.strings.pasteIntro), 9, _hoisted_6$10),
						(0, vue.createElementVNode)("div", _hoisted_7$10, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.columns, (col) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", { key: col.name }, (0, vue.toDisplayString)(col.title ?? col.name), 1);
						}), 128))]),
						(0, vue.createElementVNode)("textarea", {
							ref_key: "box",
							ref: box,
							class: "anwp-sheet__pbox",
							"aria-label": __props.strings.pasteBox,
							value: text.value,
							"aria-describedby": __props.id + "-pi " + __props.id + "-ps",
							spellcheck: "false",
							autocomplete: "off",
							autocapitalize: "off",
							wrap: "off",
							onInput: _cache[0] || (_cache[0] = ($event) => text.value = $event.target.value),
							onPaste
						}, null, 40, _hoisted_8$10),
						(0, vue.createElementVNode)("p", {
							id: __props.id + "-ps",
							class: "anwp-sheet__psum",
							"aria-live": "polite"
						}, [clip.value.rows.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
							(0, vue.createTextVNode)((0, vue.toDisplayString)(summary.value[0]), 1),
							(0, vue.createElementVNode)("strong", null, (0, vue.toDisplayString)((0, vue.unref)(format)(__props.strings.pasteRowCount, { count: clip.value.rows.length })), 1),
							(0, vue.createTextVNode)((0, vue.toDisplayString)(summary.value[1]), 1)
						], 64)) : (0, vue.createCommentVNode)("", true)], 8, _hoisted_9$10)
					]),
					(0, vue.createElementVNode)("div", _hoisted_10$10, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "anwp-sheet__btn",
						onClick: close
					}, (0, vue.toDisplayString)(__props.strings.cancel), 1), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "anwp-sheet__btn is-primary",
						"aria-disabled": !clip.value.rows.length || void 0,
						onClick: add
					}, (0, vue.toDisplayString)((0, vue.unref)(format)(__props.strings.pasteAdd, { count: clip.value.rows.length })), 9, _hoisted_11$9)])
				], 64)) : (0, vue.createCommentVNode)("", true)], 40, _hoisted_1$13);
			};
		}
	};
	// ../../anwp-sheet/src/vue/AnwpSheet.vue
	var _hoisted_1$12 = ["dir"];
	var _hoisted_2$11 = [
		"aria-label",
		"aria-rowcount",
		"aria-colcount"
	];
	var _hoisted_3$10 = {
		class: "anwp-sheet__h anwp-sheet__corner",
		role: "columnheader",
		"aria-colindex": "1",
		"data-corner": ""
	};
	var _hoisted_4$9 = [
		"aria-colindex",
		"data-h",
		"title"
	];
	var _hoisted_5$9 = {
		key: 0,
		class: "dashicons dashicons-lock",
		"aria-hidden": "true"
	};
	var _hoisted_6$9 = { class: "anwp-sheet__ht" };
	var _hoisted_7$9 = ["aria-colindex"];
	var _hoisted_8$9 = ["aria-rowindex"];
	var _hoisted_9$9 = ["data-rn"];
	var _hoisted_10$9 = {
		key: 0,
		class: "anwp-sheet__grip dashicons dashicons-menu",
		"aria-hidden": "true"
	};
	var _hoisted_11$8 = { class: "anwp-sheet__badge" };
	var _hoisted_12$8 = { class: "anwp-sheet__rl" };
	var _hoisted_13$8 = [
		"id",
		"aria-colindex",
		"aria-selected",
		"aria-readonly",
		"aria-invalid",
		"title",
		"data-r",
		"data-c"
	];
	var _hoisted_14$8 = {
		key: 0,
		class: "anwp-sheet__lock dashicons dashicons-lock",
		"aria-hidden": "true"
	};
	var _hoisted_15$8 = { class: "anwp-sheet__sr" };
	var _hoisted_16$8 = {
		key: 2,
		class: "anwp-sheet__ph"
	};
	var _hoisted_17$7 = {
		key: 0,
		class: "anwp-sheet__mark",
		"aria-hidden": "true"
	};
	var _hoisted_18$7 = { class: "anwp-sheet__sr" };
	var _hoisted_19$6 = {
		key: 5,
		class: "anwp-sheet__cbtn",
		"data-cbtn": "",
		"aria-hidden": "true"
	};
	var _hoisted_20$6 = [
		"id",
		"aria-colindex",
		"aria-selected",
		"aria-haspopup",
		"data-r",
		"data-c"
	];
	var _hoisted_21$6 = {
		key: 0,
		class: "anwp-sheet__rlinks"
	};
	var _hoisted_22$5 = ["href"];
	var _hoisted_23$5 = {
		key: 1,
		class: "anwp-sheet__more dashicons dashicons-arrow-down-alt2",
		"aria-hidden": "true"
	};
	var _hoisted_24$4 = {
		key: 1,
		class: "anwp-sheet__rmsg is-pending"
	};
	var _hoisted_25$4 = ["data-handle"];
	var _hoisted_26$4 = ["data-handle"];
	var _hoisted_27$4 = ["aria-rowindex"];
	var _hoisted_28$4 = [
		"id",
		"aria-colindex",
		"aria-selected",
		"data-c"
	];
	var _hoisted_29$3 = {
		key: 0,
		class: "anwp-sheet__agg"
	};
	var _hoisted_30$3 = ["aria-colindex"];
	var _hoisted_31$3 = ["aria-rowindex"];
	var _hoisted_32$3 = ["data-f"];
	var _hoisted_33$3 = {
		key: 0,
		class: "anwp-sheet__agg"
	};
	var _hoisted_34$3 = [
		"id",
		"aria-colindex",
		"aria-selected",
		"data-f",
		"data-c"
	];
	var _hoisted_35$3 = {
		key: 0,
		class: "anwp-sheet__agg"
	};
	var _hoisted_36$3 = ["aria-colindex"];
	var _hoisted_37$3 = [
		"wrap",
		"inputmode",
		"enterkeyhint",
		"aria-label",
		"role",
		"aria-haspopup",
		"aria-autocomplete",
		"aria-expanded",
		"aria-controls",
		"aria-activedescendant"
	];
	var _hoisted_38$3 = ["hidden", "aria-label"];
	var _hoisted_39$3 = { class: "anwp-sheet__ghost-t" };
	var _hoisted_40$3 = { class: "anwp-sheet__drag-n" };
	var _hoisted_41$3 = { class: "anwp-sheet__drag-a" };
	var _hoisted_42$3 = { class: "anwp-sheet__drag-b" };
	var _hoisted_43$3 = {
		class: "anwp-sheet__sr",
		"aria-live": "polite"
	};
	var _hoisted_44$3 = {
		class: "anwp-sheet__sr",
		"aria-live": "assertive"
	};
	var instances = 0;
	function nextInstance() {
		return ++instances;
	}
	var _sfc_main$13 = {
		__name: "AnwpSheet",
		props: {
			rows: {
				type: Array,
				default: () => []
			},
			columns: {
				type: Array,
				required: true
			},
			minRows: {
				type: Number,
				default: 1
			},
			strings: {
				type: Object,
				default: () => ({})
			},
			dir: {
				type: String,
				default: "ltr"
			},
			height: {
				type: String,
				default: "480px"
			},
			result: {
				type: Boolean,
				default: false
			},
			/** Day / month order of pasted year-last dates (D7) - the consumer's "Dates in my data" select. */
			dateOrder: {
				type: String,
				default: "auto"
			},
			/** First day of the calendar week, 0 = Sunday (WP `start_of_week`; its default is Monday). */
			weekStart: {
				type: Number,
				default: 1
			},
			/** Touch sizing (44px rows, no keyboard until an edit): null = follow `(pointer: coarse)`. */
			coarse: {
				type: Boolean,
				default: null
			},
			/** Row form (T7): below this root width the grid shows one card per non-blank row instead of its cells; 0 = never. */
			formBelow: {
				type: Number,
				default: 600
			},
			/**
			* G1: the row header's content, `( row ) => { label, badge }` (a player: name + shirt number), in place of the
			* row number. It stays the `rowheader` (a screen reader names the row with each cell); copy never includes it.
			*/
			rowHeader: {
				type: Function,
				default: null
			},
			/** The row header's width with `rowHeader`, px (board 200). */
			rowHeaderWidth: {
				type: Number,
				default: 200
			},
			/** G2: header titles wrap to 2-3 lines in a taller header (narrow stat columns). */
			wrapHeaders: {
				type: Boolean,
				default: false
			},
			/**
			* G3: the rows are the consumer's (a lineup): the grid never adds, inserts or deletes one - no Tab-at-the-end
			* row, no insert / delete keys or menu items, no paste box, no `minRows` padding; a paste taller than the rows
			* is cut at the last row with a message. Delete / Backspace still clear cells.
			*/
			fixedRows: {
				type: Boolean,
				default: false
			},
			/**
			* D26: a read-only totals row pinned to the grid's bottom, with `fixedRows` and 2+ rows only. Per column
			* `total: 'sum' | 'avg' | 'none'` (default sum; only `number` columns total) and `digits`. Arrows, Ctrl+↓,
			* PageDown and clicks reach it; ranges, copy, paste, Tab and edits never do. Never in `rows` or `change`.
			*/
			totals: {
				type: Boolean,
				default: false
			},
			/**
			* G6: the consumer's read-only rows under the totals row, shown with it only (FL: the Team line = goalkeepers +
			* field players): `[ { label, tag, values: { [name]: value }, notes: { [name]: { level, message } } } ]`. `tag` =
			* a muted word after the label. Same keys and roles as the totals row; an `avg` column gets its tag. A note is
			* the cell's message while it's active; `warn` (anything but `info`) adds the amber corner. Never in `rows`,
			* `change`, a copy or the row form.
			*/
			footRows: {
				type: Array,
				default: () => []
			},
			/**
			* G6: `( column, total ) => { level, message } | null` per totals cell, `total` = its `computeTotals()` entry
			* (`kind`, `value`, `count`, `bad`). A note replaces the cell's own message; `warn` (anything but `info`) adds
			* the amber corner.
			*/
			totalNotes: {
				type: Function,
				default: null
			},
			/**
			* G7: the rows can be moved - Alt+Shift+↑ / ↓ (the range's rows, one row; Option on macOS), "Move N rows up / down"
			* in the context menu, and a drag on a selected row's number (whole rows selected; mouse only - touch has the
			* long-press menu). Each move is one undo step and the selection moves with the rows. Not in the row form.
			*/
			reorder: {
				type: Boolean,
				default: false
			},
			/**
			* G9: the first N view columns stay in view while the rest scroll sideways (beside the row numbers), with a frame
			* line at their edge and a shadow once scrolled - the result column's look. Keys, selection, ranges, copy / paste
			* and the row form are unchanged; a pinned cell never scrolls the grid sideways to come into view. The scroller's
			* `scroll-padding-inline-start` keeps the browser's own scroll-into-view (find in page) clear of them.
			*/
			pinStart: {
				type: Number,
				default: 0
			},
			/**
			* G10 (D45): `( changes, rows ) => [ { rid, col, value } ]` - cells one action fills from another (SW: Club Home
			* fills Venue). Called on every action that writes cells (typing, paste, the paste box, fill down, a pick, the
			* row form, Clear), with its changes `{ rid, col, before, after }` and the rows as they will be. The writes join
			* the action: one undo step, one `change`. Values are stored as is; read-only cells, cells the action wrote itself
			* and unknown columns are skipped, and derived writes don't call `derive` again. Never mutate `rows`.
			*/
			derive: {
				type: Function,
				default: null
			},
			/**
			* G11 (D46): `( row ) => boolean` - false keeps the row on Ctrl+- / "Delete rows" (SW: a finished match). The
			* rest of the range goes, and the live region says how many stayed; a range of kept rows only shows the
			* `deleteBlocked` message, and greys "Delete rows" in the menu (picking it still says why).
			*/
			canDeleteRow: {
				type: Function,
				default: null
			},
			/**
			* `( row, name ) => null | { kind: 'staged', label?, title? }` - a cell the consumer staged and hasn't saved (an AI
			* suggestion, an import): a lilac tint, and `label` ("AI") as a small mark at the cell's end; `title` = its
			* tooltip and screen-reader words (default `strings.staged`). A pure function of the row, so it survives a row
			* reload and undo (`setCellState()` flags don't). An error / warn flag wins over it. The row form's card and
			* field get the tint too.
			*/
			cellMark: {
				type: Function,
				default: null
			}
		},
		emits: [
			"update:rows",
			"change",
			"selection-change",
			"end-reached"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			/**
			* AnWP Sheet - the grid component.
			*
			* PLAN.md "Data API", "Rendering, a11y, size", A3-A8. One textarea (the focus input) owns every key,
			* clipboard and IME event and turns into the editor in place; it sits on the active cell, invisible
			* until an edit starts, so an IME candidate window opens next to the cell. No document-level listeners:
			* everything goes through the textarea or the scroll container.
			*
			* Rows: hand them in as a new array (`v-model:rows`), never mutate one in place - hold them in a
			* `shallowRef` on the consumer side. Each change emits a new array whose rows carry a stable `_rid`.
			*/
			const props = __props;
			/**
			* `end-reached` ( `{ rows }` ): the last visible row is within OVERSCAN rows of the end (also when the rows don't fill
			* the view) - the consumer loads its next server window and hands it to `appendRows()`. Sent once per row count:
			* again only after the rows grew or a new array was loaded. Grid view only (not the row form).
			*/
			const emit = __emit;
			const RESULT_W = 250;
			const DEFAULT_W = 150;
			/** Fastest drag auto-scroll, px per frame. */
			const SCROLL_MAX = 40;
			/** The key commands that work on the totals row (D26): moves, Esc, undo / redo. */
			const TOTAL_COMMANDS = [
				"move",
				"home",
				"page",
				"collapse",
				"undo",
				"redo"
			];
			/** Row result state -> [chip modifier, dashicon]. */
			const CHIPS = {
				pending: ["neutral", "clock"],
				processing: ["info", "update"],
				created: ["ok", "yes"],
				updated: ["info", "update"],
				skipped: ["neutral", "minus"],
				error: ["bad", "warning"],
				stale: ["warn", "edit"]
			};
			const uid = "anwp-sheet-" + nextInstance();
			const mac = "undefined" !== typeof navigator && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || "");
			const root = (0, vue.ref)(null);
			const scroller = (0, vue.ref)(null);
			const head = (0, vue.ref)(null);
			const body = (0, vue.ref)(null);
			const input = (0, vue.ref)(null);
			const menu = (0, vue.ref)(null);
			const resultPop = (0, vue.ref)(null);
			const noteEl = (0, vue.ref)(null);
			const foot = (0, vue.ref)(null);
			const ghostEl = (0, vue.ref)(null);
			const listEl = (0, vue.ref)(null);
			const t = (0, vue.computed)(() => mergeStrings(props.strings));
			const viewCols = (0, vue.computed)(() => props.columns.filter((col) => false !== col.visible));
			const allNames = (0, vue.computed)(() => props.columns.map((col) => col.name));
			/** The result column's view index (after the data columns), -1 without one. It is a real, read-only column. */
			const resultCol = (0, vue.computed)(() => props.result ? viewCols.value.length : -1);
			const store = createRowStore({
				getColumns: () => props.columns,
				getContext: () => ({ dateOrder: props.dateOrder })
			});
			/** D26: the totals row - `totals` on a fixed-row grid with 2+ rows (one row would only repeat itself). */
			const showTotals = (0, vue.computed)(() => {
				store.version.value;
				return props.totals && props.fixedRows && store.rows.length >= 2;
			});
			/**
			* The totals row's view index (after the data rows), -1 without one. Arrows reach it; ranges never do. Reads the
			* version itself: a lineup that grows from 6 to 7 rows leaves `showTotals` true, so it alone wouldn't recompute.
			*/
			const totalRow = (0, vue.computed)(() => {
				store.version.value;
				return showTotals.value ? store.rows.length : -1;
			});
			/** Per view column `{ kind, value, count, bad }` (core/totals.js), following every commit, paste and undo. */
			const totalsData = (0, vue.computed)(() => {
				store.version.value;
				return showTotals.value ? computeTotals(store.rows, viewCols.value) : [];
			});
			/** G6: the consumer's rows under the totals row, shown with it only. */
			const footList = (0, vue.computed)(() => showTotals.value && Array.isArray(props.footRows) ? props.footRows.filter((f) => f && "object" === typeof f) : []);
			/** The rows pinned to the bottom edge: the totals row + the foot rows, 0 without totals. */
			const footCount = (0, vue.computed)(() => showTotals.value ? 1 + footList.value.length : 0);
			/** G6: the consumer's note per totals cell (`totalNotes`), null where it has none. */
			const totalMarks = (0, vue.computed)(() => props.totalNotes ? totalsData.value.map((total, c) => asNote(props.totalNotes(viewCols.value[c], total))) : []);
			const sel = (0, vue.shallowRef)(createSelection());
			const mode = (0, vue.ref)(MODE_NAVIGATE);
			const editing = (0, vue.computed)(() => MODE_NAVIGATE !== mode.value);
			const focused = (0, vue.ref)(false);
			const menuItems = (0, vue.shallowRef)([]);
			const popRid = (0, vue.ref)(null);
			const note = (0, vue.ref)(null);
			const polite = (0, vue.ref)("");
			const assertive = (0, vue.ref)("");
			let released = false;
			const MODIFIER_KEYS = [
				"Shift",
				"Control",
				"Alt",
				"Meta",
				"AltGraph",
				"CapsLock"
			];
			const rowHeight = (0, vue.ref)(32);
			const viewportH = (0, vue.ref)(480);
			/** The scroller's inner width (no scrollbar), for `grow` columns. */
			const viewWidth = (0, vue.ref)(0);
			const win = (0, vue.shallowRef)({
				start: 0,
				end: 60
			});
			let scrollTop = 0;
			let editCell = null;
			let lastLoaded = null;
			/** The row count `end-reached` was last sent for (-1 = not sent for these rows yet). */
			let endSentAt = -1;
			let drag = null;
			/** G7 drag (board ManualStatsStates `mv-drag`): the dragged rows `{ top, bottom }` (greyed), null while none. */
			const moving = (0, vue.shallowRef)(null);
			/** The drop line's place - the gap above row N (N = rows: below the last) - or -1 where the rows wouldn't move. */
			const moveDrop = (0, vue.ref)(-1);
			/** The ghost at the pointer: its element, rows (`{ n, a, b }`) and viewport position. */
			const moveEl = (0, vue.ref)(null);
			const moveGhost = (0, vue.shallowRef)([]);
			const moveAt = (0, vue.shallowRef)({
				left: 0,
				top: 0
			});
			/** Pointer travel (px) before a press on a selected row number becomes a drag; less is a click. */
			const MOVE_SLOP = 4;
			/** Rows the ghost lists at most. */
			const GHOST_ROWS = 5;
			let frame = 0;
			let autoFrame = 0;
			let popScroll = "";
			let pageFrame = 0;
			/** The page-scroll listener is on (watchPage()). */
			let pageWatch = false;
			/** The editor's typing filter (mask / duration, P1) and its text after the last input: `{ filter, last }`. */
			let typing = null;
			/** The mask's hint after the editor's text: `{ text, rest }` (boards: edit-mask `2003-0` + `_-__`). */
			const ghost = (0, vue.shallowRef)(null);
			let resizeObs = null;
			/** The open dropdown list (P5): `{ entries, total, active, selected, keep }`, null while closed. */
			const list = (0, vue.shallowRef)(null);
			const listId = uid + "-list";
			/** Enter / Tab with the list open: the commit stores the highlighted option's key (rule 4). */
			let pickOnCommit = false;
			/** A press on the cell button: its release opens the list (rule 5). */
			let buttonDown = false;
			/** A press on a checkbox cell's box (`{row, col}`): its release on the same box toggles it. */
			let boxDown = null;
			/** Option moves for PageUp / PageDown in the list (its view height). */
			const LIST_PAGE = 8;
			/** The open date / time picker (P6): its kind follows the active column. */
			const calOpen = (0, vue.ref)(false);
			const calId = uid + "-cal";
			const calEl = (0, vue.ref)(null);
			/** Language of the picker's month and weekday names: the page's (read once mounted). */
			const lang = (0, vue.ref)(void 0);
			/** Column types with a picker, and the cell button's dashicon per type (board `sh-cbtn`). */
			const BUTTONS = {
				dropdown: "arrow-down-alt2",
				date: "calendar-alt",
				datetime: "calendar-alt",
				time: "clock"
			};
			/** `(pointer: coarse)`, followed live (its own `change` listener, not a document one). */
			const coarseAuto = (0, vue.ref)(false);
			const isCoarse = (0, vue.computed)(() => props.coarse ?? coarseAuto.value);
			let coarseQuery = null;
			/** T7: the root's width (its ResizeObserver) and the row form below `formBelow` - a view of the same store (rule 6). */
			const rootWidth = (0, vue.ref)(0);
			const rowForm = (0, vue.computed)(() => props.formBelow > 0 && rootWidth.value > 0 && rootWidth.value < props.formBelow);
			const cardsEl = (0, vue.ref)(null);
			/** T8: the edit dialog and the id of the row it shows (by id: an insert above doesn't move it to another row). */
			const formEl = (0, vue.ref)(null);
			const formRid = (0, vue.ref)(null);
			/** T9: the paste box, and who opened it ('bar' = the cards' Paste: focus goes back there). */
			const pasteEl = (0, vue.ref)(null);
			let pasteFrom = null;
			/** A touch press waiting for its release (T1): `{ id, x, y, t, scroll, hit, noEdit, menu }`. */
			let press = null;
			/** Cancel the next `touchend`: after a long-press (iOS clicks under the menu, A10) or a tap that opened the editor. */
			let swallowTouchEnd = false;
			/** The on-screen keyboard is up: the focus input's inputmode isn't `none` (rule 4). */
			let keyboardUp = false;
			/** The on-screen keyboard per column type while editing (T6, D19: durations type `.` as the colon). */
			const KEYPADS = {
				number: "decimal",
				duration: "decimal"
			};
			/** T5: the native date / time input is the editor (coarse pointer + a picker column). */
			const nativeEl = (0, vue.ref)(null);
			const native = (0, vue.ref)(false);
			/** Its value when it opened: closing it unchanged writes nothing (a value it can't show opens it empty). */
			let nativeStart = "";
			/** Blank rows the grid pads to: `minRows` (at least one), none with `fixedRows` - an empty lineup stays empty. */
			function padTo() {
				return props.fixedRows ? 0 : Math.max(1, props.minRows);
			}
			(0, vue.watch)(() => props.rows, (rows) => {
				if ((0, vue.toRaw)(rows) === lastLoaded) return;
				if (store.load(rows, padTo())) {
					lastLoaded = store.rows;
					emit("update:rows", store.rows);
				} else lastLoaded = (0, vue.toRaw)(rows);
				endSentAt = -1;
				(0, vue.nextTick)(checkEnd);
				editCell = null;
				mode.value = MODE_NAVIGATE;
				closeList();
				closeNative();
				sel.value = keepSel(sel.value);
			}, { immediate: true });
			(0, vue.watch)([viewCols, () => props.result], () => {
				if (editCell && isReadOnly(store.indexOf(editCell.rid), editCell.c)) cancelEdit();
				sel.value = keepSel(sel.value);
			});
			(0, vue.watch)(footCount, () => {
				sel.value = keepSel(sel.value);
			});
			(0, vue.watch)(() => props.wrapHeaders, () => (0, vue.nextTick)(measure));
			(0, vue.watch)(() => props.columns, () => store.recheck());
			(0, vue.watch)(() => props.dateOrder, () => {
				const changes = [];
				for (const [key, flag] of store.cellStates.value) {
					const at = key.indexOf(":");
					const rid = key.slice(0, at);
					const name = key.slice(at + 1);
					const row = store.rows[store.indexOf(rid)];
					const col = props.columns.find((column) => column.name === name);
					if ("ambiguousDate" === flag.code && row && col) changes.push({
						rid,
						col: name,
						before: row[name],
						after: parseInput(col, row[name], row, { dateOrder: props.dateOrder }).value
					});
				}
				if (!commitSteps([{
					type: "cells",
					changes
				}])) store.recheck();
			});
			const rowCount = (0, vue.computed)(() => {
				store.version.value;
				return store.rows.length;
			});
			const leadWidth = (0, vue.computed)(() => props.rowHeader ? props.rowHeaderWidth : Math.max(40, 20 + 8 * String(rowCount.value).length));
			/**
			* Column widths, px. A column with `grow: true` takes the frame's spare width (shared by the growing columns, the
			* last one gets the rounding) - in JS, not as a CSS `fr` track, so the editor, the range outline and the handles
			* (all placed from `colStarts`) stay on the cells.
			*/
			const colWidths = (0, vue.computed)(() => {
				const base = viewCols.value.map((col) => Number(col.width) || DEFAULT_W);
				const grow = viewCols.value.flatMap((col, i) => true === col.grow ? [i] : []);
				const spare = viewWidth.value - leadWidth.value - base.reduce((sum, w) => sum + w, 0) - (props.result ? RESULT_W : 0);
				if (!grow.length || spare <= 0) return base;
				const each = Math.floor(spare / grow.length);
				grow.forEach((i, k) => {
					base[i] += k === grow.length - 1 ? spare - each * (grow.length - 1) : each;
				});
				return base;
			});
			const colStarts = (0, vue.computed)(() => colWidths.value.reduce((out, w) => [...out, out[out.length - 1] + w], [leadWidth.value]));
			const totalWidth = (0, vue.computed)(() => colStarts.value[colStarts.value.length - 1] + (props.result ? RESULT_W : 0));
			/** G9: pinned view columns (`pinStart`, at most every column), their width, and each one's sticky offset. */
			const pinCount = (0, vue.computed)(() => Math.min(Math.max(0, Math.floor(Number(props.pinStart) || 0)), viewCols.value.length));
			const pinWidth = (0, vue.computed)(() => colStarts.value[pinCount.value] - leadWidth.value);
			const pinStyles = (0, vue.computed)(() => colStarts.value.slice(0, pinCount.value).map((start) => ({ insetInlineStart: start + "px" })));
			/** How far the view is scrolled sideways (px, RTL's negative scrollLeft as a distance); scrolled = the pinned edge shows its shadow. */
			const scrollX = (0, vue.ref)(0);
			const scrolledX = (0, vue.computed)(() => 0 !== scrollX.value);
			/** G9: the pin classes of view column `c` (head, body and totals cells). */
			function pinClass(c) {
				return c < pinCount.value ? {
					"is-pin": true,
					"is-pin-end": c === pinCount.value - 1
				} : null;
			}
			const bodyHeight = (0, vue.computed)(() => rowCount.value * rowHeight.value);
			/**
			* With a result column, an empty `minmax(0, 1fr)` track sits before it: when the data columns are narrower than
			* the frame, the spare width goes there and the result column ends at the frame's edge (board Main); otherwise
			* the track is 0 wide. The result cells are placed on the last track in CSS (`grid-column: -2`).
			*/
			const gridStyle = (0, vue.computed)(() => ({ gridTemplateColumns: [leadWidth.value, ...colWidths.value].map((w) => w + "px").join(" ") + (props.result ? " minmax(0, 1fr) 250px" : "") }));
			/** The rows in the DOM: all of them up to VIRTUAL_MIN, else the scroll window plus the active row (A7). */
			const rendered = (0, vue.computed)(() => {
				store.version.value;
				const all = store.rows;
				if (all.length <= 100) return all.map((row, index) => ({
					row,
					index
				}));
				const { start, end } = win.value;
				const out = [];
				for (let i = start; i < Math.min(end, all.length); i++) out.push({
					row: all[i],
					index: i
				});
				const active = sel.value.row;
				if (active < all.length && (active < start || active >= end)) out.push({
					row: all[active],
					index: active
				});
				return out;
			});
			function updateWindow() {
				const { start, end } = sliceWindow(scrollTop, viewportH.value, rowHeight.value);
				if (start !== win.value.start || end !== win.value.end) win.value = {
					start,
					end
				};
				checkEnd();
			}
			/** `end-reached`: the last visible row is within OVERSCAN rows of the end - once per row count, grid view only. */
			function checkEnd() {
				const count = store.rows.length;
				if (!count || count === endSentAt || rowForm.value || !scroller.value) return;
				if (Math.ceil((scrollTop + viewportH.value) / rowHeight.value) >= count - 10) {
					endSentAt = count;
					emit("end-reached", { rows: count });
				}
			}
			/**
			* @param {boolean} [withResult] Count the result column. Arrows, clicks and PageUp / PageDown reach it;
			*        Tab, Home / End, select-all, row selections and paste work on the data columns only.
			* @param {boolean} [withTotal]  Count the totals row (D26) and the foot rows (G6): plain arrows, Home / End along
			*        them and PageUp / PageDown reach them; every range, Tab, Enter and paste stops at the last data row.
			*/
			function gridSize(withResult = true, withTotal = false) {
				return {
					rows: Math.max(1, store.rows.length + (withTotal ? footCount.value : 0)),
					cols: Math.max(1, viewCols.value.length + (withResult && props.result ? 1 : 0))
				};
			}
			function ctx(withResult = true, withTotal = false) {
				const cols = viewCols.value;
				return {
					...gridSize(withResult, withTotal),
					isEmpty: (r, c) => -1 !== totalRow.value && r >= totalRow.value ? false : c === resultCol.value ? !store.rowStates.value.get(store.rows[r]?._rid) : isEmptyValue(store.rows[r]?.[cols[c]?.name]),
					isReadOnly,
					pageSize: Math.max(1, Math.floor(viewportH.value / rowHeight.value) - 1)
				};
			}
			/** Is the active cell (or `s`'s) on the totals row or a foot row (G6)? They share every rule: read-only, no range. */
			function onTotal(s = sel.value) {
				return -1 !== totalRow.value && s.row >= totalRow.value;
			}
			/** The pinned row the active cell (or `s`) is on: -1 = the totals row, 0.. = a foot row (G6). Only with `onTotal()`. */
			function footIndex(s = sel.value) {
				return s.row - totalRow.value - 1;
			}
			/** Is the active cell (or `s`'s) on pinned row `f` (-1 = the totals row, 0.. = a foot row)? */
			function onFoot(f, s = sel.value) {
				return onTotal(s) && footIndex(s) === f;
			}
			/** On the totals / foot rows: never the result column (they have no result). */
			function fitTotal(next) {
				return onTotal(next) && next.col >= viewCols.value.length ? createSelection(next.row, Math.max(0, viewCols.value.length - 1)) : next;
			}
			/**
			* A selection kept after the rows or columns changed: inside the grid, a single cell may stay on the totals row,
			* a range never reaches it.
			*/
			function keepSel(s) {
				return fitTotal(clampSelection(s, gridSize(true, isCollapsed(s))));
			}
			function totalId(c) {
				return uid + "-total-" + c;
			}
			function footId(f, c) {
				return uid + "-foot-" + f + "-" + c;
			}
			/** A consumer note (G6) as the grid's message `{ text, level }`: `info`, else `warn`; null without a message. */
			function asNote(note) {
				const text = "string" === typeof note?.message ? note.message : "";
				return text ? {
					text,
					level: "info" === note.level ? "info" : "warn"
				} : null;
			}
			/**
			* The active total cell's message: the consumer's note (G6), else what its value is, which cell it left out, or that
			* it has none.
			*/
			function totalNote(c) {
				const total = totalsData.value[c];
				if (!total) return null;
				if (totalMarks.value[c]) return totalMarks.value[c];
				if ("none" === total.kind) return {
					text: t.value.totalNone,
					level: "info"
				};
				if (total.bad.length) {
					const first = total.bad[0];
					const index = store.indexOf(first.rid);
					const name = headOf(store.rows[index] || {}).label || say("rowName", { row: index + 1 });
					return {
						text: say("avg" === total.kind ? "totalBadAvg" : "totalBadSum", {
							row: name,
							value: first.text,
							more: total.bad.length - 1
						}),
						level: "warn"
					};
				}
				return {
					text: "avg" === total.kind ? say("totalAvg", { count: total.count }) : t.value.totalSum,
					level: "info"
				};
			}
			function totalClass(c) {
				const total = totalsData.value[c];
				return {
					"is-num": isNumeric(viewCols.value[c]),
					"is-warn": "warn" === totalMarks.value[c]?.level || !!total && "none" !== total.kind && total.bad.length > 0,
					"is-active": onFoot(-1) && sel.value.col === c,
					...pinClass(c)
				};
			}
			/** Foot row `f`'s note on column `c` (G6), null without one. */
			function footNote(f, c) {
				return asNote(footList.value[f]?.notes?.[viewCols.value[c]?.name]);
			}
			/** Foot row `f`'s text on column `c`. */
			function footText(f, c) {
				return cellText$2(footList.value[f]?.values?.[viewCols.value[c]?.name] ?? "");
			}
			/** An `avg` column's tag on a foot row with a value, as on the totals row. */
			function footAvg(f, c) {
				return "avg" === totalKind(viewCols.value[c]) && "" !== footText(f, c).trim();
			}
			function footClass(f, c) {
				return {
					"is-num": isNumeric(viewCols.value[c]),
					"is-warn": "warn" === footNote(f, c)?.level,
					"is-active": onFoot(f) && sel.value.col === c,
					...pinClass(c)
				};
			}
			function isNumeric(col) {
				return !!col && ("number" === col.type || "duration" === col.type);
			}
			function isReadOnlyRow(col, row) {
				if ("function" === typeof col.readOnly) return !!row && !!col.readOnly(row);
				return true === col.readOnly;
			}
			/** G10: a `derive` write's target - any column of the schema (hidden ones too) that isn't read-only in that row. */
			function writableCell(row, name) {
				const col = props.columns.find((c) => c.name === name);
				return !!col && !isReadOnlyRow(col, row);
			}
			/** G11: `canDeleteRow` lets the row go (no prop = every row). */
			function deletable(row) {
				return !props.canDeleteRow || !!props.canDeleteRow(row);
			}
			/** View coordinates; a row that doesn't exist yet answers for its column only (selection.js mapPaste). */
			function isReadOnly(r, c) {
				if (c >= viewCols.value.length) return true;
				const col = viewCols.value[c];
				return !!col && isReadOnlyRow(col, store.rows[r]);
			}
			/** A row's header with `rowHeader`: `{ label, badge }` as text. */
			function headOf(row) {
				const head = props.rowHeader?.(row) || {};
				return {
					label: cellText$2(head.label),
					badge: cellText$2(head.badge)
				};
			}
			/** The row header as one line ("8 Leo Marsh"), '' without `rowHeader`: what names the row in a card or a title. */
			function headText(row) {
				if (!props.rowHeader || !row) return "";
				const head = headOf(row);
				return [head.badge, head.label].filter(Boolean).join(" ");
			}
			function cellId(rid, c) {
				return uid + "-" + rid + "-" + c;
			}
			function flagOf(row, col) {
				return store.cellStates.value.get(cellKey(row._rid, col.name)) || null;
			}
			/**
			* The consumer's staged mark on a cell (`cellMark`): `{ kind, label, title }`, or null - none, or a flag wins.
			*
			* @param {object} row
			* @param {object} col
			* @returns {object|null}
			*/
			function markOf(row, col) {
				if (!props.cellMark || !row || !col || flagOf(row, col)) return null;
				const mark = props.cellMark(row, col.name);
				if (!mark || "staged" !== mark.kind) return null;
				return {
					kind: "staged",
					label: cellText$2(mark.label ?? ""),
					title: cellText$2(mark.title ?? "") || t.value.staged
				};
			}
			/**
			* An empty cell's grey text: the column's `placeholder` (a string, or `( row ) => string` - what the row falls back
			* to). Shown only, never a value: copy, paste, fill and export read the stored value.
			*
			* @param {object} col
			* @param {object} row
			* @returns {string}
			*/
			function placeholderOf(col, row) {
				if (!col?.placeholder || !row || !isEmptyValue(row[col.name])) return "";
				return cellText$2("function" === typeof col.placeholder ? col.placeholder(row) : col.placeholder);
			}
			function colTitle(col) {
				return col ? String(col.title ?? col.name) : "";
			}
			function isDropdown(col) {
				return !!col && "dropdown" === col.type;
			}
			/** A checkbox cell's box: on / off, or `null` - not a checkbox column, or a value that isn't yes / no (shown as text). */
			function checkOf(col, row) {
				return "checkbox" === col?.type && row ? checkState(row[col.name]) : null;
			}
			/** A column with a date / time picker (P6). */
			function isPicker(col) {
				return !!col && "dropdown" !== col.type && !!BUTTONS[col.type];
			}
			/** The cell button (board `sh-cbtn`): the active dropdown / date / time cell of a focused grid, when it can be edited. */
			function hasButton(item, col, c) {
				return focused.value && !!BUTTONS[col.type] && sel.value.row === item.index && sel.value.col === c && !isReadOnlyRow(col, item.row);
			}
			/** The lock on the active read-only cell of a focused grid (Validation board field-lock, `sh-lockc`). */
			function hasLock(item, col, c) {
				return focused.value && sel.value.row === item.index && sel.value.col === c && isReadOnlyRow(col, item.row);
			}
			/** The editor is a combobox while it edits a cell with a picker (rule 3: the popover never takes focus). */
			const combo = (0, vue.computed)(() => editing.value && !!BUTTONS[viewCols.value[sel.value.col]?.type]);
			const calKind = (0, vue.computed)(() => {
				const type = viewCols.value[sel.value.col]?.type;
				return isPicker({ type }) ? type : "date";
			});
			/** The highlighted option, for the textarea's `aria-activedescendant` while the list is open. */
			const listActiveId = (0, vue.computed)(() => {
				const l = list.value;
				if (!l || l.active < 0) return;
				return null !== l.keep ? listId + "-keep" : listId + "-" + l.active;
			});
			let dayMonthFormat = null;
			/** `2003-04-03` -> "3 April" in the page language (the ambiguous-date message). */
			function dayMonth(iso) {
				const [y, m, d] = String(iso).split("-").map(Number);
				dayMonthFormat = dayMonthFormat || new Intl.DateTimeFormat(root.value?.closest("[lang]")?.lang || void 0, {
					day: "numeric",
					month: "long",
					timeZone: "UTC"
				});
				return dayMonthFormat.format(Date.UTC(y, m - 1, d));
			}
			/** A cell flag's words: its own message (server, `validate`), else the consumer's string for its code. */
			function flagText(row, col) {
				const flag = flagOf(row, col);
				if (!flag) return "";
				if (flag.message) return flag.message;
				const vars = {
					column: colTitle(col),
					value: displayText(col, row[col.name]),
					...flag.vars
				};
				if ("ambiguousDate" === flag.code) {
					vars.first = dayMonth(vars.first);
					vars.second = dayMonth(vars.second);
				}
				return format(col.messages?.[flag.code] ?? t.value.flags[flag.code] ?? "", vars);
			}
			/** Why a cell is read-only (`readOnlyMessage`: a string, or `( row ) => string`), for the cell message. */
			function readOnlyText(col, row) {
				return cellText$2("function" === typeof col.readOnlyMessage ? col.readOnlyMessage(row) : col.readOnlyMessage);
			}
			/** A column's `hint` (a string, or `( row ) => string`) for an editable cell's message. */
			function hintText(col, row) {
				return cellText$2("function" === typeof col.hint ? col.hint(row) : col.hint);
			}
			/** The header's tooltip: a string `hint` only - a header has no row to ask a function. */
			function headHint(col) {
				return "string" === typeof col.hint && "" !== col.hint ? col.hint : void 0;
			}
			function resultOf(row) {
				return store.rowStates.value.get(row._rid) || null;
			}
			function inSelection(r, c) {
				return inRange(sel.value, r, c);
			}
			function rowSelected(r) {
				const range = getRange(sel.value);
				return r >= range.top && r <= range.bottom;
			}
			/** G7: whole rows are selected (every data column) - a press on one of their numbers may drag them. */
			const rowsWhole = (0, vue.computed)(() => {
				const range = getRange(sel.value);
				return !onTotal() && 0 === range.left && range.right >= viewCols.value.length - 1;
			});
			/** G7: row `r`'s number takes a drag (grab cursor, the grip under the pointer). */
			function canGrab(r) {
				return props.reorder && !moving.value && rowsWhole.value && rowSelected(r);
			}
			function isMoving(r) {
				return !!moving.value && r >= moving.value.top && r <= moving.value.bottom;
			}
			function colSelected(c) {
				const range = getRange(sel.value);
				return c >= range.left && c <= range.right;
			}
			function resultClass(item) {
				const s = sel.value;
				const active = s.row === item.index && s.col === resultCol.value;
				return {
					"is-range": !active && !isCollapsed(s) && inRange(s, item.index, resultCol.value),
					"is-active": active
				};
			}
			function cellClass(item, col, c) {
				const s = sel.value;
				const active = s.row === item.index && s.col === c;
				const flag = flagOf(item.row, col);
				const mark = markOf(item.row, col);
				return {
					"is-num": isNumeric(col),
					"is-chk": null !== checkOf(col, item.row),
					"is-ro": isReadOnlyRow(col, item.row),
					"is-bad": "error" === flag?.level,
					"is-warn": "warn" === flag?.level,
					"is-staged": !!mark,
					"has-mark": !!mark?.label,
					"is-range": !active && !isCollapsed(s) && inRange(s, item.index, c),
					"is-active": active,
					"has-btn": active && hasButton(item, col, c),
					"has-lock": hasLock(item, col, c),
					"is-moving": isMoving(item.index),
					...pinClass(c)
				};
			}
			const activeId = (0, vue.computed)(() => {
				store.version.value;
				if (onTotal()) return footIndex() < 0 ? totalId(sel.value.col) : footId(footIndex(), sel.value.col);
				const row = store.rows[sel.value.row];
				return row ? cellId(row._rid, sel.value.col) : void 0;
			});
			/** The active cell's element (a data, result or total cell), null while it isn't rendered. */
			function activeCellEl() {
				const id = activeId.value;
				return id ? root.value?.querySelector("#" + CSS.escape(id)) || null : null;
			}
			/** The range outline: one box over the cells, in logical offsets so RTL needs nothing extra. */
			const rangeBox = (0, vue.computed)(() => {
				const s = sel.value;
				if (isCollapsed(s)) return null;
				const range = getRange(s);
				const starts = colStarts.value;
				const right = Math.min(range.right, viewCols.value.length - 1);
				if (range.left > right) return null;
				return {
					top: range.top * rowHeight.value + "px",
					height: (range.bottom - range.top + 1) * rowHeight.value + "px",
					insetInlineStart: starts[range.left] + "px",
					width: starts[right + 1] - starts[range.left] + "px"
				};
			});
			/**
			* Touch handles (T4, board Tablet `touch-range`): dots on the range's top-start and bottom-end corners, a single
			* cell included - a finger has no other way to start a range. Data columns only, like the outline; logical
			* offsets, so RTL puts them on its own start / end corners.
			*/
			const handles = (0, vue.computed)(() => {
				if (!isCoarse.value || editing.value || !rowCount.value || onTotal()) return [];
				const range = getRange(sel.value);
				const starts = colStarts.value;
				const right = Math.min(range.right, viewCols.value.length - 1);
				if (range.left > right) return [];
				return [{
					which: "start",
					pin: range.left < pinCount.value,
					x: starts[range.left],
					style: {
						top: range.top * rowHeight.value + "px",
						insetInlineStart: starts[range.left] + "px"
					}
				}, {
					which: "end",
					pin: right < pinCount.value,
					x: starts[right + 1],
					style: {
						top: (range.bottom + 1) * rowHeight.value + "px",
						insetInlineStart: starts[right + 1] + "px"
					}
				}];
			});
			/**
			* G9: a handle on a pinned column rides in the sticky overlay (anwp-sheet__pins), the others in the body. A body
			* handle sits above the sticky row numbers (the board's dot on the first column's edge), so one whose corner is
			* scrolled under the row numbers / pinned columns, or under the result column, is left out - it would float over
			* them.
			*/
			const bodyHandles = (0, vue.computed)(() => {
				const from = colStarts.value[pinCount.value];
				const to = rootWidth.value - (props.result ? RESULT_W : 0);
				return handles.value.filter((h) => !h.pin && h.x - scrollX.value >= from && (!rootWidth.value || h.x - scrollX.value <= to));
			});
			const pinHandles = (0, vue.computed)(() => handles.value.filter((h) => h.pin));
			/**
			* G9: the pinned columns' share of the range outline, drawn in the sticky overlay so it moves with the pinned cells
			* (the body's outline slides under them). Open at its end while the range's scrolled share shows past the pins; closed
			* when that share is scrolled out of sight under them.
			*/
			const pinRange = (0, vue.computed)(() => {
				const s = sel.value;
				if (!pinCount.value || isCollapsed(s)) return null;
				const range = getRange(s);
				const starts = colStarts.value;
				const right = Math.min(range.right, pinCount.value - 1);
				const last = Math.min(range.right, viewCols.value.length - 1);
				if (range.left > right) return null;
				return {
					open: last > right && starts[last + 1] - scrollX.value > starts[pinCount.value],
					style: {
						top: range.top * rowHeight.value + "px",
						height: (range.bottom - range.top + 1) * rowHeight.value + "px",
						insetInlineStart: starts[range.left] + "px",
						width: starts[right + 1] - starts[range.left] + "px"
					}
				};
			});
			function announce(text, urgent = false) {
				const region = urgent ? assertive : polite;
				region.value = "";
				requestAnimationFrame(() => {
					region.value = text;
				});
			}
			function say(key, vars) {
				return format(t.value[key], vars);
			}
			function setSel(next, { reveal = true, corner = false } = {}) {
				sel.value = next;
				const row = store.rows[next.row];
				emit("selection-change", {
					rid: row?._rid,
					column: viewCols.value[next.col]?.name,
					row: next.row,
					col: next.col,
					range: getRange(next)
				});
				(0, vue.nextTick)(() => {
					if (reveal) revealCell(corner ? next.focusRow : next.row, corner ? next.focusCol : next.col);
					cellNote();
				});
			}
			/**
			* The active cell's message (Validation board): its flag, why it is read-only, or the column's `hint`. Polite -
			* the screen reader reads the cell itself first. One cell only: a range, editing or an unfocused grid shows none.
			*
			* @param {boolean} [urgent] Assertive: a commit that stays on the cell just made it invalid.
			*/
			function cellNote(urgent = false) {
				const s = sel.value;
				const row = store.rows[s.row];
				const col = viewCols.value[s.col];
				closeNote();
				if (onTotal(s) && col && !editing.value && focused.value && !rowForm.value) {
					const total = footIndex(s) < 0 ? totalNote(s.col) : footNote(footIndex(s), s.col);
					if (total) showNote(total.text, total.level, false);
					return;
				}
				if (!row || !col || editing.value || !focused.value || !isCollapsed(s) || rowForm.value) return;
				const flag = flagOf(row, col);
				let text = "";
				if (flag) text = flagText(row, col);
				else text = isReadOnlyRow(col, row) ? readOnlyText(col, row) : hintText(col, row);
				if (text) showNote(text, !flag ? "info" : "error" === flag.level ? "bad" : "warn", urgent);
			}
			/**
			* The area cells show through: the scroller minus the sticky header, row numbers and result column. `pins` = also
			* minus the pinned columns (G9) - where a scrolled column shows.
			*/
			function visibleRect({ pins = false } = {}) {
				const sc = scroller.value;
				const rect = sc.getBoundingClientRect();
				const left = rect.left + sc.clientLeft;
				const top = rect.top + sc.clientTop;
				const rtl = "rtl" === props.dir;
				const end = props.result ? RESULT_W : 0;
				const lead = leadWidth.value + (pins ? pinWidth.value : 0);
				return {
					top: top + head.value.offsetHeight,
					bottom: top + sc.clientHeight - footHeight(),
					left: left + (rtl ? end : lead),
					right: left + sc.clientWidth - (rtl ? lead : end)
				};
			}
			/** The pinned totals row's height, 0 without one. */
			function footHeight() {
				return foot.value?.offsetHeight || 0;
			}
			function revealCell(row, col) {
				const sc = scroller.value;
				if (!sc) return;
				const rh = rowHeight.value;
				const viewH = sc.clientHeight - head.value.offsetHeight - footHeight();
				const top = row * rh;
				if (-1 === totalRow.value || row < totalRow.value) {
					if (top < sc.scrollTop) sc.scrollTop = top;
					else if (top + rh > sc.scrollTop + viewH) sc.scrollTop = top + rh - viewH;
				}
				const header = col >= pinCount.value ? sc.querySelector("[data-h=\"" + col + "\"]") : null;
				if (header) {
					const box = header.getBoundingClientRect();
					const area = visibleRect({ pins: true });
					if (box.left < area.left) sc.scrollLeft -= area.left - box.left;
					else if (box.right > area.right) sc.scrollLeft += box.right - area.right;
				}
				scrollTop = sc.scrollTop;
				updateWindow();
			}
			/**
			* Keep the textarea on the active cell: invisible in navigate mode (A8 - one selected character, so
			* Safari enables copy), the editor in edit mode. Clipped to the visible area, so an editor scrolled
			* out of view is hidden, not closed (A7).
			*/
			function placeInput() {
				const el = input.value;
				const cell = activeCellEl();
				if (!el) return;
				if (!cell) {
					el.style.clipPath = "inset(50%)";
					placeGhost();
					placeNative();
					return;
				}
				const base = root.value.getBoundingClientRect();
				const box = cell.getBoundingClientRect();
				el.style.left = box.left - base.left - root.value.clientLeft + "px";
				el.style.top = box.top - base.top - root.value.clientTop + "px";
				el.style.height = box.height + "px";
				el.style.minWidth = box.width + "px";
				if (!editing.value) el.style.width = box.width + "px";
				const own = el.getBoundingClientRect();
				const area = visibleRect({ pins: sel.value.col >= pinCount.value });
				const clip = [
					Math.max(-12, area.top - own.top),
					Math.max(-12, own.right - area.right),
					Math.max(-12, own.bottom - area.bottom),
					Math.max(-12, area.left - own.left)
				];
				el.style.clipPath = clip[0] + clip[2] >= own.height || clip[1] + clip[3] >= own.width ? "inset(50%)" : "inset(" + clip.map((v) => v + "px").join(" ") + ")";
				placeGhost();
				placeNative();
			}
			/** The native input takes the editor's box: the cell, its frame, the same clip. */
			function placeNative() {
				const el = nativeEl.value;
				if (!native.value || !el) return;
				for (const prop of [
					"left",
					"top",
					"height",
					"clipPath"
				]) el.style[prop] = input.value.style[prop];
				el.style.width = input.value.style.minWidth;
			}
			/**
			* The ghost overlays the editor: same box, the editor's text invisible, then the hint. The editor's end
			* padding makes room for the hint, so its text sits where the overlay's copy does (right-aligned durations too).
			*/
			function placeGhost() {
				const el = input.value;
				const g = ghostEl.value;
				el.style.setProperty("--anwp-sheet-ghost", g ? g.lastChild.getBoundingClientRect().width + "px" : "0px");
				if (!g) return;
				growInput();
				for (const prop of [
					"left",
					"top",
					"height",
					"clipPath"
				]) g.style[prop] = el.style[prop];
				g.style.width = el.offsetWidth + "px";
			}
			/** Widen the editor to its text (it never wraps, except a textarea column's soft wrap). */
			function growInput() {
				const el = input.value;
				if (el.scrollWidth > el.clientWidth) el.style.width = el.scrollWidth + 2 + "px";
			}
			/** The ghost of the editor's text - only while the text fits the filter. */
			function syncGhost() {
				const text = input.value.value;
				const out = typing?.filter(text, { autofill: false });
				ghost.value = out && out.text === text && out.ghost ? {
					text,
					rest: out.ghost
				} : null;
			}
			/**
			* Run the typing filter on a typed key (P1). Paste, drop and IME text skip it (rule 6), and so does any key
			* while the text before it didn't fit: an old `02.11.2026` opened with F2 is edited as plain text.
			*/
			function maskInput(e) {
				const el = input.value;
				if (!typing) return;
				if (e && !e.isComposing && /^(insertText|delete)/.test(e.inputType || "") && typing.filter(typing.last, { autofill: false }).text === typing.last) {
					const out = typing.filter(el.value, {
						autofill: !e.inputType.startsWith("delete"),
						caret: el.selectionStart
					});
					if (out.text !== el.value) {
						el.value = out.text;
						el.setSelectionRange(out.caret, out.caret);
					}
				}
				typing.last = el.value;
				syncGhost();
			}
			function resetInput() {
				const el = input.value;
				typing = null;
				ghost.value = null;
				closeList();
				closeCalendar();
				closeNative();
				if (!el) return;
				el.value = " ";
				el.style.width = "";
				if (focused.value) el.select();
			}
			function focusInput() {
				const el = input.value;
				if (el && document.activeElement !== el) el.focus({ preventScroll: true });
				if (el && !editing.value) el.select();
			}
			function onInputFocus() {
				released = false;
				if (!editing.value) {
					input.value.value = " ";
					input.value.select();
				}
			}
			function onFocusIn() {
				focused.value = true;
			}
			function onFocusOut(e) {
				if (root.value.contains(e.relatedTarget)) return;
				if (native.value && !e.relatedTarget && !document.hasFocus()) return;
				focused.value = false;
				closeNote();
				if (editing.value) finishEdit();
			}
			/**
			* Open the editor on the active cell.
			*
			* @param {string}           next  MODE_ENTER (typed in: arrows commit) or MODE_EDIT (F2: arrows move the caret).
			* @param {string|undefined} value Start text; undefined = leave the textarea as the browser fills it
			*                                 (type-to-edit: the key lands in it after keydown, A4).
			* @returns {boolean}
			*/
			function startEdit(next, value) {
				const s = sel.value;
				const row = store.rows[s.row];
				const col = viewCols.value[s.col];
				if (onTotal(s)) {
					cellNote();
					return false;
				}
				if (!row || !col) return false;
				if (isReadOnly(s.row, s.col)) {
					announce(readOnlyText(col, row) || t.value.readOnly);
					return false;
				}
				closeNote();
				editCell = {
					rid: row._rid,
					c: s.col
				};
				mode.value = next;
				const el = input.value;
				if (void 0 !== value) {
					el.value = value;
					el.setSelectionRange(value.length, value.length);
				}
				const filter = typingFilter(col);
				typing = filter && {
					filter,
					last: void 0 === value ? "" : value
				};
				syncGhost();
				(0, vue.nextTick)(placeInput);
				return true;
			}
			/** Write the editor's text (to the range with `fill`) and go back to navigate mode. */
			function finishEdit(fill = false) {
				if (!editing.value || !editCell) return;
				const nat = native.value ? nativeEl.value.validity.badInput ? nativeStart : nativeEl.value.value : null;
				const raw = nat ?? input.value.value;
				const cell = editCell;
				const pick = takePick();
				editCell = null;
				mode.value = MODE_NAVIGATE;
				resetInput();
				const index = store.indexOf(cell.rid);
				if (-1 === index || nat === nativeStart) return;
				const one = pick && !fill ? {
					row: index,
					col: cell.c,
					value: pick.key
				} : {
					row: index,
					col: cell.c,
					raw
				};
				const writes = fill ? rangeWrites(() => raw) : [one];
				const at = sel.value;
				let bad = "";
				if (commitCells(writes) && !fill) {
					const row = store.rows[index];
					const col = viewCols.value[cell.c];
					if ("error" === flagOf(row, col)?.level) bad = flagText(row, col);
				}
				(0, vue.nextTick)(() => {
					if (sel.value === at && !editing.value) cellNote(!!bad);
					else if (bad) announce(bad, true);
				});
			}
			function cancelEdit() {
				editCell = null;
				mode.value = MODE_NAVIGATE;
				resetInput();
			}
			/** Writes for every editable cell of the range: `valueAt( r, c )` gives the raw text. */
			function rangeWrites(valueAt) {
				const range = getRange(sel.value);
				const writes = [];
				for (let r = range.top; r <= range.bottom; r++) for (let c = range.left; c <= range.right; c++) if (!isReadOnly(r, c)) writes.push({
					row: r,
					col: c,
					raw: valueAt(r, c)
				});
				return writes;
			}
			/**
			* Cell changes, through the one parse path (A3). `rows` may include rows a paste is about to add. A write
			* with `value` (fill down, a picked option) carries a stored value: it is written as is, never parsed again.
			*/
			function cellChanges(writes, rows = store.rows) {
				const cols = viewCols.value;
				const changes = [];
				for (const w of writes) {
					const row = rows[w.row];
					const col = cols[w.col];
					if (row && col) {
						const after = "value" in w ? w.value : parseInput(col, w.raw, row, { dateOrder: props.dateOrder }).value;
						changes.push({
							rid: row._rid,
							col: col.name,
							before: row[col.name],
							after
						});
					}
				}
				return changes;
			}
			/**
			* Record and apply one user action, then tell the consumer.
			*
			* @param {object[]} steps   History steps.
			* @param {object}   [after] Selection after the action.
			* @returns {object|null} The recorded entry.
			*/
			function commitSteps(steps, after) {
				const before = sel.value;
				const derived = props.derive && deriveStep(store.rows, steps, props.derive, writableCell);
				const entry = store.commit({
					steps: derived ? [...steps, derived] : steps,
					selection: {
						before,
						after: after || before
					}
				});
				if (!entry) return null;
				changed(entry);
				if (after) setSel(clampSelection(after, gridSize()));
				return entry;
			}
			function commitCells(writes) {
				return commitSteps([{
					type: "cells",
					changes: cellChanges(writes)
				}]);
			}
			function changed(entry) {
				lastLoaded = store.rows;
				emit("update:rows", store.rows);
				emit("change", entry);
			}
			function insertSteps(index, count) {
				const items = [];
				for (let i = 0; i < count; i++) items.push({
					index: index + i,
					row: blankRow()
				});
				return {
					type: "insertRows",
					items
				};
			}
			function clearRange() {
				const writes = rangeWrites(() => "");
				if (commitCells(writes)) announce(say("cleared", { cells: writes.length }));
			}
			/**
			* Space on a checkbox cell, or a click on its box (`range` = that one cell): every editable checkbox cell of the
			* range goes on - or off when all of them are on already. One undo step. False when there was nothing to toggle.
			*/
			function toggleChecks(range = getRange(sel.value)) {
				const cols = viewCols.value;
				const writes = [];
				let allOn = true;
				for (let r = range.top; r <= range.bottom; r++) for (let c = range.left; c <= Math.min(range.right, cols.length - 1); c++) if ("checkbox" === cols[c].type && !isReadOnly(r, c)) {
					writes.push({
						row: r,
						col: c
					});
					allOn = allOn && true === checkState(store.rows[r]?.[cols[c].name]);
				}
				if (!writes.length) return false;
				const value = allOn ? "0" : "1";
				if (commitCells(writes.map((w) => ({
					...w,
					value
				})))) announce(1 === writes.length ? t.value[allOn ? "unchecked" : "checked"] : say(allOn ? "uncheckedCells" : "checkedCells", { cells: writes.length }));
				return true;
			}
			/** Ctrl+D: the range's top row down the range; one cell copies the cell above (Excel). */
			function fillDown() {
				const range = getRange(sel.value);
				const cols = viewCols.value;
				const rows = store.rows;
				const from = range.top === range.bottom ? range.top - 1 : range.top;
				if (from < 0) return;
				const writes = [];
				for (let r = Math.max(range.top, from + 1); r <= range.bottom; r++) for (let c = range.left; c <= range.right; c++) if (!isReadOnly(r, c)) writes.push({
					row: r,
					col: c,
					value: rows[from][cols[c].name] ?? ""
				});
				commitCells(writes);
			}
			/** As many blank rows as the range has, above it (Ctrl+Shift+=) or below it (menu). */
			function insertRows(below = false) {
				const range = getRange(sel.value);
				const count = range.bottom - range.top + 1;
				if (commitSteps([insertSteps(below ? range.bottom + 1 : range.top, count)])) announce(say("rowsInserted", { count }));
			}
			function deleteRows() {
				const range = getRange(sel.value);
				const rows = store.rows;
				const items = [];
				for (let r = range.top; r <= range.bottom; r++) if (deletable(rows[r])) items.push({
					index: r,
					row: rows[r]
				});
				const kept = range.bottom - range.top + 1 - items.length;
				if (!items.length) {
					showNote(say("deleteBlocked", { count: kept }));
					return;
				}
				const left = rows.length - items.length;
				const steps = [{
					type: "deleteRows",
					items
				}];
				const min = Math.max(1, props.minRows);
				if (left < min) steps.push(insertSteps(left, min - left));
				if (commitSteps(steps, createSelection(Math.min(range.top, Math.max(left, min) - 1), sel.value.col))) (0, vue.nextTick)(() => announce(kept ? say("rowsKept", {
					count: items.length,
					kept
				}) : say("rowsDeleted", { count: items.length })));
			}
			/** G7: the range's rows one row up (-1) or down (1): Alt+Shift+arrows and the menu. At the edge nothing moves. */
			function moveRows(dir) {
				const range = getRange(sel.value);
				return moveBlock(range.top, range.bottom, range.top + dir);
			}
			/**
			* Move rows `top`..`bottom` so the first lands at `to`: one undo step, the selection moves with the rows (undo puts
			* it back), the new place announced.
			*
			* @returns {boolean} False when nothing moved.
			*/
			function moveBlock(top, bottom, to) {
				const step = moveStep(store.rows, top, bottom, to);
				if (!step) return false;
				const d = step.to - step.from;
				const s = sel.value;
				const count = bottom - top + 1;
				if (!commitSteps([step], {
					...s,
					row: s.row + d,
					anchorRow: s.anchorRow + d,
					focusRow: s.focusRow + d
				})) return false;
				announce(say("rowsMoved", {
					count,
					row: step.to + 1,
					last: step.to + count
				}));
				return true;
			}
			function history(which) {
				const entry = "undo" === which ? store.undo() : store.redo();
				if (!entry) return;
				changed(entry);
				setSel(clampSelection(entry.selection?.after || sel.value, gridSize()));
				announce(t.value["undo" === which ? "undone" : "redone"]);
			}
			/** The active cell's text as it shows (a dropdown's label): what F2, Enter and a double click edit. */
			function activeText() {
				const col = viewCols.value[sel.value.col];
				return displayText(col, store.rows[sel.value.row]?.[col?.name]);
			}
			/**
			* Alt+↓ or the cell button: the full list, or the date / time picker. From navigate mode the cell opens for
			* editing with its text selected, so typing replaces it (and filters the list).
			*/
			function openPicker() {
				const col = viewCols.value[sel.value.col];
				if (!BUTTONS[col?.type] || calOpen.value) return;
				if (isCoarse.value && isPicker(col)) {
					openNative();
					return;
				}
				if (!editing.value) {
					if (!startEdit("enter", activeText())) return;
					input.value.select();
				}
				if (isDropdown(col)) {
					openList(true);
					return;
				}
				calOpen.value = true;
				(0, vue.nextTick)(() => {
					if (calOpen.value) {
						calEl.value.open(activeCellBox(), input.value.value);
						pinPops();
					}
				});
			}
			function closeCalendar() {
				if (calOpen.value) {
					calOpen.value = false;
					calEl.value?.close();
				}
			}
			/**
			* T5: on a coarse pointer a date / time cell edits in the device's own picker - an `<input type="date|time|
			* datetime-local">` over the cell (board TabletDate `sh-native`) instead of the editor and the calendar. Shown,
			* focused and opened right here, inside the tap or key that asked (iOS opens a picker only from the gesture
			* itself, `showPicker()` needs its activation). It commits through `parseInput` like typed text (rule 5).
			*/
			function openNative() {
				const s = sel.value;
				const col = viewCols.value[s.col];
				const row = store.rows[s.row];
				const now = editing.value ? parseInput(col, input.value.value, row, { dateOrder: props.dateOrder }).value : row?.[col.name];
				if (!editing.value && !startEdit("edit")) return;
				const el = nativeEl.value;
				typing = null;
				ghost.value = null;
				nativeStart = nativeValue(col.type, row[col.name]);
				el.type = NATIVE_TYPES[col.type];
				el.value = nativeValue(col.type, now);
				el.hidden = false;
				native.value = true;
				placeInput();
				el.focus({ preventScroll: true });
				try {
					el.showPicker();
				} catch {}
			}
			/** Back to the textarea, keyboard down - when the native input still has the focus (not when the grid lost it). */
			function closeNative() {
				const el = nativeEl.value;
				if (!native.value) return;
				native.value = false;
				if (document.activeElement === el) {
					if (isCoarse.value) setKeyboard("none");
					else focusInput();
				}
				el.hidden = true;
			}
			/** The picker's Done / Set (iOS "Done" doesn't blur, A10): commit, back to navigating the cell. */
			function onNativeChange() {
				if (native.value) finishEdit();
			}
			/** A hardware keyboard on the native input: Enter / Tab commit and move, Esc cancels - the editor's own keys. */
			function onNativeKeydown(e) {
				if ("Enter" === e.key || "Tab" === e.key || "Escape" === e.key) onKeydown(e);
			}
			/**
			* A pick in the date / time picker: its text goes into the editor, as if typed (rule 4); `done` commits it
			* and stays on the cell (a click on a day or a minute, Clear).
			*/
			function onCalPick(text, done) {
				const el = input.value;
				el.value = text;
				el.setSelectionRange(text.length, text.length);
				if (typing) typing.last = text;
				if (done) {
					finishEdit();
					return;
				}
				syncGhost();
				growInput();
			}
			/**
			* Open or refilter the list of the cell being edited.
			*
			* @param {boolean} full Every option, the stored one highlighted (Alt+↓); else the options matching the
			*        editor's text, the exact label or the first match highlighted - none for an empty text, so Enter
			*        then stores the empty cell. No match: one "Keep “X”" option (board ddmiss).
			*/
			function openList(full) {
				const col = viewCols.value[sel.value.col];
				const row = store.rows[sel.value.row];
				if (!editing.value || !isDropdown(col) || !row) return;
				const query = full ? "" : input.value.value;
				const typed = normLabel(query);
				const entries = filterOptions(col.source, query);
				const keep = "" !== typed && !entries.length ? query.trim() : null;
				let active = -1;
				if (null !== keep) active = 0;
				else if (full) active = entries.findIndex((entry) => String(entry.key) === String(row[col.name] ?? ""));
				else if ("" !== typed) active = Math.max(0, entries.findIndex((entry) => normLabel(entry.label) === typed));
				const wasOpen = !!list.value;
				list.value = {
					entries,
					total: optionIndex(col.source).options.length,
					active,
					selected: row[col.name],
					keep
				};
				(0, vue.nextTick)(() => {
					if (list.value) {
						listEl.value.open(activeCellBox());
						if (!wasOpen) pinPops();
					}
				});
			}
			function closeList() {
				pickOnCommit = false;
				if (list.value) {
					list.value = null;
					listEl.value?.close();
				}
			}
			function highlight(at) {
				if (list.value) list.value = {
					...list.value,
					active: at
				};
			}
			/**
			* Keys the open list takes before the key map: Up / Down / PageUp / PageDown move the highlight. Enter and
			* Tab (Shift too) go on to the key map's commit, marked to store the highlighted option; Esc is the key map's
			* cancel, which closes the list and restores the old value with one press (rule 4, board ddmiss).
			*
			* @param {KeyboardEvent} e
			* @returns {boolean} True when the list used the key.
			*/
			function listKey(e) {
				const l = list.value;
				const plain = !e.altKey && !e.ctrlKey && !e.metaKey;
				const last = (null !== l.keep ? 1 : l.entries.length) - 1;
				let next = null;
				if (!plain) return false;
				switch (e.key) {
					case "ArrowDown":
						next = e.shiftKey ? null : Math.min(last, l.active + 1);
						break;
					case "ArrowUp":
						next = e.shiftKey ? null : Math.max(0, l.active - 1);
						break;
					case "PageDown":
						next = Math.min(last, Math.max(0, l.active) + LIST_PAGE);
						break;
					case "PageUp":
						next = Math.max(0, l.active - LIST_PAGE);
						break;
					case "Enter":
					case "Tab":
						pickOnCommit = true;
						return false;
				}
				if (null === next) return false;
				e.preventDefault();
				e.stopPropagation();
				if (last >= 0) highlight(next);
				return true;
			}
			/** The option an Enter / Tab / click commits, once. */
			function takePick() {
				const l = list.value;
				const out = pickOnCommit && l && null === l.keep ? l.entries[l.active] || null : null;
				pickOnCommit = false;
				return out;
			}
			/** A click on an option: store it and stay on the cell. */
			function onListPick(at) {
				highlight(at);
				pickOnCommit = true;
				finishEdit();
			}
			function run(cmd) {
				const c = ctx();
				const s = sel.value;
				const extend = !!cmd.extend && !onTotal(s);
				const plain = {
					...cmd,
					extend
				};
				switch (cmd.type) {
					case "move": return setSel(fitTotal(moveBy(s, cmd.dRow, cmd.dCol, ctx(true, !extend), plain)), { corner: extend });
					case "home": return setSel(moveHome(s, cmd.where, ctx(false, !extend && !cmd.toGrid), plain), { corner: extend });
					case "page": return setSel(fitTotal(movePage(s, cmd.dir, ctx(true, !extend), plain)), { corner: extend });
					case "enter": return setSel(moveEnter(s, c, cmd));
					case "tab": {
						const out = moveTab(s, ctx(false), cmd);
						if (!out.appendRow) return setSel(out.selection);
						if (props.fixedRows) return;
						if (commitSteps([insertSteps(c.rows, 1)], out.selection)) announce(say("rowsAdded", { count: 1 }));
						return;
					}
					case "edit":
						if (s.col === resultCol.value) return openResult() || announce(t.value.readOnly);
						return startEdit(cmd.clear ? MODE_ENTER : MODE_EDIT, cmd.clear ? "" : activeText());
					case "typeEdit": return startEdit(MODE_ENTER, void 0);
					case "clear": return clearRange();
					case "undo":
					case "redo": return history(cmd.type);
					case "fillDown": return fillDown();
					case "fillRange": {
						if (s.col === resultCol.value) return;
						const from = viewCols.value[s.col];
						const value = store.rows[s.row]?.[from?.name] ?? "";
						const text = displayText(from, value);
						return commitCells(rangeWrites(() => text).map((w) => w.col === s.col ? {
							row: w.row,
							col: w.col,
							value
						} : w));
					}
					case "selectAll": return setSel(selectAll(s, ctx(false)), { reveal: false });
					case "selectRows": return setSel(selectRows(s, ctx(false)), { reveal: false });
					case "selectColumns": return setSel(selectColumns(s, c), { reveal: false });
					case "insertRows": return props.fixedRows ? void 0 : insertRows();
					case "deleteRows": return props.fixedRows ? void 0 : deleteRows();
					case "moveRows": return props.reorder ? moveRows(cmd.dir) : void 0;
					case "collapse": return setSel(createSelection(s.row, s.col));
					case "commit":
						finishEdit(!!cmd.fill);
						return cmd.then ? run(cmd.then) : void 0;
					case "cancel": return cancelEdit();
					case "newline": {
						const el = input.value;
						el.setRangeText("\n", el.selectionStart, el.selectionEnd, "end");
						return;
					}
					case "toggleEditMode":
						mode.value = "enter" === mode.value ? MODE_EDIT : MODE_ENTER;
						return;
					case "openPicker": return openPicker();
					case "openMenu": return openMenu();
				}
			}
			function onKeydown(e) {
				if ("move" === drag?.kind) {
					if (!MODIFIER_KEYS.includes(e.key)) {
						e.preventDefault();
						e.stopPropagation();
					}
					if ("Escape" === e.key) cancelMove();
					return;
				}
				const s = sel.value;
				const cmd = resolveKey(e, {
					mode: mode.value,
					mac,
					rtl: "rtl" === props.dir,
					collapsed: isCollapsed(s),
					released,
					reorder: props.reorder
				});
				closeNote();
				if (!MODIFIER_KEYS.includes(e.key)) {
					const arm = !cmd && "Escape" === e.key && !editing.value;
					if (arm && !released) announce(t.value.leaveHint);
					released = arm;
				}
				if (list.value && listKey(e)) return;
				if (calOpen.value && calEl.value.key(e)) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
				if (!cmd) return;
				if (onTotal(s) && !TOTAL_COMMANDS.includes(cmd.type)) {
					e.preventDefault();
					e.stopPropagation();
					cellNote();
					return;
				}
				if ("typeEdit" === cmd.type && " " === e.key && "checkbox" === viewCols.value[s.col]?.type && toggleChecks()) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
				if ("typeEdit" === cmd.type && isReadOnly(s.row, s.col)) {
					const col = viewCols.value[s.col];
					e.preventDefault();
					announce(col && readOnlyText(col, store.rows[s.row]) || t.value.readOnly);
					return;
				}
				if ("newline" === cmd.type && "textarea" !== viewCols.value[s.col]?.type) {
					e.preventDefault();
					return;
				}
				if (cmd.prevent) e.preventDefault();
				e.stopPropagation();
				run(cmd);
			}
			/** A character arrived without a keydown we resolved (Android keyboards send key 229 / Unidentified). */
			function onInput(e) {
				if (!editing.value && !startEdit("enter", void 0) && onTotal()) {
					resetInput();
					return;
				}
				maskInput(e);
				growInput();
				if (isDropdown(viewCols.value[sel.value.col])) openList(false);
				if (calOpen.value) calEl.value.sync(input.value.value);
			}
			function onCompositionStart() {
				if (!editing.value) startEdit(MODE_ENTER, void 0);
			}
			function onCopy(e) {
				if (editing.value) return;
				e.preventDefault();
				if (onTotal()) {
					cellNote();
					return;
				}
				const matrix = copyMatrix();
				e.clipboardData.setData("text/plain", toTSV(matrix));
				e.clipboardData.setData("text/html", toHTML(matrix));
			}
			/**
			* The range as text. The result column is left out (PLAN "Row result": never copied by default) unless the
			* range starts in it - then it copies as "state: message".
			*/
			function copyMatrix() {
				const range = getRange(sel.value);
				const data = Math.min(range.right, viewCols.value.length - 1);
				const names = viewCols.value.map((col) => col.name);
				const byName = new Map(viewCols.value.map((col) => [col.name, col]));
				const text = (value, name) => displayText(byName.get(name), value);
				const out = data >= range.left ? rangeMatrix(store.rows, names, {
					...range,
					right: data
				}, text) : [];
				if (sel.value.col !== resultCol.value || range.right < resultCol.value) return out;
				for (let r = range.top; r <= range.bottom; r++) {
					const res = resultOf(store.rows[r] || {});
					const text = res ? [t.value.states[res.state], res.message].filter(Boolean).join(": ") : "";
					const line = out[r - range.top];
					if (line) line.push(text);
					else out.push([text]);
				}
				return out;
			}
			function onCut(e) {
				if (editing.value) return;
				onCopy(e);
				if (!onTotal()) clearRange();
			}
			/** Paste (A1, A3): `event.clipboardData` only; HTML table first; one undo step for the whole paste. */
			function onPaste(e) {
				const clip = readClipboard(e.clipboardData);
				if (editing.value) {
					if (clip.rows.length <= 1 && (clip.rows[0]?.length ?? 0) <= 1) {
						e.preventDefault();
						const el = input.value;
						el.setRangeText(clip.raw?.[0]?.[0] ?? clip.rows[0]?.[0] ?? "", el.selectionStart, el.selectionEnd, "end");
						onInput();
						return;
					}
					cancelEdit();
				}
				e.preventDefault();
				pasteBlock(clip);
			}
			/**
			* A parsed clipboard block onto the selection (A3): one undo step, rows added as needed (cut instead with `fixedRows`).
			*
			* @param {object} clip     `{rows, raw}` (dom/clipboard.js).
			* @param {object} [target] Selection to paste onto (the paste box: the row after the last filled one).
			* @returns {boolean} Whether anything was written.
			*/
			function pasteBlock(clip, target = sel.value) {
				let matrix = clip.raw ? clip.rows.map((line, r) => line.map((text, c) => clip.raw[r]?.[c] ?? text)) : clip.rows;
				if (onTotal(target)) {
					cellNote();
					return false;
				}
				if (getRange(target).left >= viewCols.value.length) {
					announce(t.value.readOnly);
					return false;
				}
				const room = store.rows.length - getRange(target).top;
				const cut = props.fixedRows ? Math.max(0, matrix.length - room) : 0;
				if (cut) matrix = matrix.slice(0, Math.max(0, room));
				const mapped = mapPaste(matrix, target, ctx(false));
				const wrote = mapped && pasteWrite(mapped);
				if (cut) (0, vue.nextTick)(() => showNote(say("pasteRowsCut", { count: cut })));
				return !!wrote;
			}
			/** A mapped paste as one undo step, rows added as needed, and what it did announced. */
			function pasteWrite(mapped) {
				const steps = [];
				let rows = store.rows;
				if (mapped.addRows) {
					const insert = insertSteps(rows.length, mapped.addRows);
					steps.push(insert);
					rows = rows.concat(insert.items.map((item) => item.row));
				}
				steps.push({
					type: "cells",
					changes: cellChanges(mapped.writes.map((w) => ({
						row: w.row,
						col: w.col,
						raw: w.value
					})), rows)
				});
				if (!commitSteps(steps, mapped.selection)) return false;
				const parts = [say("pasted", { cells: mapped.writes.length })];
				if (mapped.addRows) parts.push(say("rowsAdded", { count: mapped.addRows }));
				if (mapped.skipped) parts.push(say("pasteSkipped", { count: mapped.skipped }));
				if (mapped.clippedCols) parts.push(say("pasteClipped", { count: mapped.clippedCols }));
				announce(parts.join(". "));
				return true;
			}
			function hitTest(target) {
				const el = target?.closest?.("[data-c][data-r],[data-rn],[data-h],[data-corner],[data-t]");
				if (!el || !scroller.value.contains(el)) return null;
				if (void 0 !== el.dataset.corner) return { kind: "all" };
				if (void 0 !== el.dataset.t) return {
					kind: "total",
					foot: void 0 !== el.dataset.f ? Number(el.dataset.f) : -1,
					col: void 0 !== el.dataset.c ? Number(el.dataset.c) : null
				};
				if (void 0 !== el.dataset.rn) return {
					kind: "row",
					row: Number(el.dataset.rn)
				};
				if (void 0 !== el.dataset.h) return {
					kind: "col",
					col: Number(el.dataset.h)
				};
				return {
					kind: "cell",
					row: Number(el.dataset.r),
					col: Number(el.dataset.c)
				};
			}
			/** Row / column selections between a fixed start and the pointer (row-number and header drags). */
			function lineSelection(kind, from, to) {
				const s = sel.value;
				const c = ctx("col" === kind);
				if ("row" === kind) return selectRows({
					...createSelection(from, s.col),
					focusRow: to
				}, c);
				return selectColumns({
					...createSelection(s.row, from),
					focusCol: to
				}, c);
			}
			function inSelectionHit(hit) {
				const range = getRange(sel.value);
				switch (hit.kind) {
					case "cell": return inRange(sel.value, hit.row, hit.col);
					case "row": return hit.row >= range.top && hit.row <= range.bottom;
					case "col": return hit.col >= range.left && hit.col <= range.right;
				}
				return false;
			}
			function onMouseDown(e) {
				if (!e.target.closest("a")) e.preventDefault();
			}
			/**
			* Select what a press hit: the corner = all, a row number / header = the line, else the cell. Returns the
			* drag that may follow (null for the corner).
			*/
			function selectHit(hit, extend = false) {
				const s = sel.value;
				if ("all" === hit.kind) {
					setSel(selectAll(s, ctx(false)), { reveal: false });
					return null;
				}
				if ("total" === hit.kind) {
					setSel(fitTotal(createSelection(totalRow.value + 1 + hit.foot, hit.col ?? s.col)), { reveal: false });
					return null;
				}
				if ("row" === hit.kind) {
					const from = extend ? getRange(s).top : hit.row;
					setSel(lineSelection("row", extend && hit.row < from ? getRange(s).bottom : from, hit.row), { reveal: false });
					return {
						kind: "row",
						from: hit.row
					};
				}
				if ("col" === hit.kind) {
					const from = extend ? getRange(s).left : hit.col;
					setSel(lineSelection("col", extend && hit.col < from ? getRange(s).right : from, hit.col), { reveal: false });
					return {
						kind: "col",
						from: hit.col
					};
				}
				setSel(selectCell(s, hit.row, hit.col, ctx(), { extend }), { reveal: false });
				return { kind: "cell" };
			}
			/**
			* The element a press is for. The end handle's 44px target reaches over the active cell's button (both sit at the
			* cell's end): inside the button's box the visible button wins. The dot itself never covers it.
			*/
			function pressTarget(e) {
				const btn = e.target.closest?.("[data-handle]") && body.value.querySelector("[data-cbtn]");
				const b = btn?.getBoundingClientRect();
				return b && e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom ? btn : e.target;
			}
			function onPointerDown(e) {
				const target = pressTarget(e);
				const grip = target.closest?.("[data-handle]");
				if (grip) {
					handleDown(e, grip.dataset.handle);
					return;
				}
				if (isTouch(e.pointerType)) {
					touchDown(e, target);
					return;
				}
				const hit = hitTest(target);
				closeNote();
				if (!hit) return;
				released = false;
				buttonDown = 0 === e.button && !!target.closest("[data-cbtn]");
				boxDown = 0 === e.button && "cell" === hit.kind && !e.shiftKey && !e.ctrlKey && !e.metaKey && target.closest("[data-chk]") ? hit : null;
				if (editing.value) finishEdit();
				if (2 === e.button && inSelectionHit(hit)) {
					focusInput();
					return;
				}
				if ("mouse" === e.pointerType && 0 === e.button && "row" === hit.kind && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && canGrab(hit.row)) {
					const range = getRange(sel.value);
					drag = {
						kind: "move",
						from: hit.row,
						top: range.top,
						bottom: range.bottom,
						to: range.top,
						id: e.pointerId,
						x0: e.clientX,
						y0: e.clientY,
						x: e.clientX,
						y: e.clientY,
						moved: false
					};
					focusInput();
					scroller.value.setPointerCapture(e.pointerId);
					return;
				}
				drag = selectHit(hit, e.shiftKey);
				focusInput();
				if ("mouse" === e.pointerType && 0 === e.button && "all" !== hit.kind && "total" !== hit.kind && hit.col !== resultCol.value && !buttonDown && !boxDown) scroller.value.setPointerCapture(e.pointerId);
				else drag = null;
			}
			/**
			* The cell under a viewport point, the point clamped to the visible cell area. Worked out from the body's
			* box and the header cells (always rendered), not `elementFromPoint`: during an auto-scroll the rows that
			* just scrolled in may not be rendered yet (A7), and a point past the edge has no cell under it.
			*/
			function cellAt(x, y) {
				const area = visibleRect();
				const px = Math.min(Math.max(x, area.left), area.right - 1);
				const py = Math.min(Math.max(y, area.top), area.bottom - 1);
				const top = body.value.getBoundingClientRect().top;
				const row = Math.min(Math.max(0, Math.floor((py - top) / rowHeight.value)), Math.max(0, store.rows.length - 1));
				let col = sel.value.focusCol;
				for (const h of head.value.querySelectorAll("[data-h]")) {
					const box = h.getBoundingClientRect();
					if (px >= box.left && px < box.right) {
						col = Number(h.dataset.h);
						break;
					}
				}
				return {
					row,
					col
				};
			}
			/** Extend the drag's selection to the cell under the pointer (a handle drag: under the pointer plus its offset). */
			function dragTo(reveal) {
				if ("move" === drag.kind) {
					moveOver();
					return;
				}
				const { row, col } = cellAt(drag.x + (drag.ox ?? 0), drag.y + (drag.oy ?? 0));
				const s = sel.value;
				if ("cell" === drag.kind) {
					if (row !== s.focusRow || col !== s.focusCol) setSel(selectCell(s, row, col, ctx(), { extend: true }), reveal ? { corner: true } : { reveal: false });
				} else if ("row" === drag.kind) setSel(lineSelection("row", drag.from, row), { reveal: false });
				else setSel(lineSelection("col", drag.from, col), { reveal: false });
			}
			/** How far `v` lies outside [lo, hi]: negative before, positive after, 0 inside. */
			function overshoot(v, lo, hi) {
				if (v < lo) return v - lo;
				return v > hi ? v - hi : 0;
			}
			/**
			* One auto-scroll frame: while a drag is held past the visible area, scroll toward the pointer (faster the
			* further out, capped) and extend the selection. Stops by itself once the pointer is back inside.
			*/
			function autoScroll() {
				autoFrame = 0;
				if (!drag) return;
				const area = visibleRect();
				const side = visibleRect({ pins: sel.value.anchorCol >= pinCount.value });
				const dx = "row" === drag.kind || "move" === drag.kind ? 0 : overshoot(drag.x, side.left, side.right);
				const dy = "col" === drag.kind ? 0 : overshoot(drag.y, area.top, area.bottom);
				if (!dx && !dy) return;
				const sc = scroller.value;
				const step = (d) => d ? Math.sign(d) * Math.min(SCROLL_MAX, Math.ceil(Math.abs(d) / 2) + 2) : 0;
				sc.scrollLeft += step(dx);
				sc.scrollTop += step(dy);
				scrollTop = sc.scrollTop;
				updateWindow();
				dragTo(false);
				autoFrame = requestAnimationFrame(autoScroll);
			}
			function onPointerMove(e) {
				if (!drag || !(e.buttons & 1)) return;
				drag.x = e.clientX;
				drag.y = e.clientY;
				if ("move" === drag.kind && !drag.moved) {
					if (Math.hypot(drag.x - drag.x0, drag.y - drag.y0) < MOVE_SLOP) return;
					startMove();
				}
				dragTo(true);
				if (!autoFrame) autoFrame = requestAnimationFrame(autoScroll);
			}
			function stopAutoScroll() {
				cancelAnimationFrame(autoFrame);
				autoFrame = 0;
			}
			function onPointerUp(e) {
				if (press && e.pointerId === press.id) touchUp(e);
				if (drag?.handle) handleUp(e);
				if ("move" === drag?.kind) endMove("pointerup" === e.type);
				drag = null;
				stopAutoScroll();
				if (scroller.value.hasPointerCapture?.(e.pointerId)) scroller.value.releasePointerCapture(e.pointerId);
				if (buttonDown && "pointerup" === e.type && 0 === e.button && pressTarget(e).closest?.("[data-cbtn]")) {
					swallowTouchEnd = swallowTouchEnd || isTouch(e.pointerType);
					openPicker();
				}
				const up = boxDown && "pointerup" === e.type && 0 === e.button && e.target.closest?.("[data-chk]") && hitTest(e.target);
				if (up && up.row === boxDown.row && up.col === boxDown.col) toggleChecks({
					top: up.row,
					left: up.col,
					bottom: up.row,
					right: up.col
				});
				buttonDown = false;
				boxDown = null;
			}
			/** G7: the press on a selected row number travelled past MOVE_SLOP - the block greys out and the ghost follows. */
			function startMove() {
				const cols = viewCols.value;
				const text = (col, row) => col ? displayText(col, row[col.name]) : "";
				const first = drag.top;
				drag.moved = true;
				moving.value = {
					top: drag.top,
					bottom: drag.bottom
				};
				moveGhost.value = store.rows.slice(first, Math.min(drag.bottom + 1, first + GHOST_ROWS)).map((row, k) => ({
					n: first + k + 1,
					a: text(cols[0], row),
					b: text(cols[1], row)
				}));
				closeNote();
				moveEl.value?.showPopover?.();
			}
			/**
			* The drop place under the pointer (clamped to the visible rows, so a pointer past the edge aims at the edge row
			* while the auto-scroll runs): the nearest row border. A border inside the block or at its own edges moves nothing.
			*/
			function moveOver() {
				const area = visibleRect();
				const py = Math.min(Math.max(drag.y, area.top), area.bottom - 1);
				const top = body.value.getBoundingClientRect().top;
				const gap = Math.min(store.rows.length, Math.max(0, Math.round((py - top) / rowHeight.value)));
				const size = drag.bottom - drag.top + 1;
				if (gap <= drag.top) drag.to = gap;
				else drag.to = gap > drag.bottom ? gap - size : drag.top;
				moveDrop.value = drag.to === drag.top ? -1 : gap;
				moveAt.value = {
					left: Math.max(0, Math.min(drag.x + 12, window.innerWidth - (moveEl.value?.offsetWidth || 0) - 4)),
					top: drag.y + 12
				};
			}
			/** Clear the drag's look: greyed block, drop line, ghost. */
			function stopMove() {
				moving.value = null;
				moveDrop.value = -1;
				moveGhost.value = [];
				if (moveEl.value?.matches?.(":popover-open")) moveEl.value.hidePopover();
			}
			/**
			* The release of a row-number press (`commit` false = pointercancel). No travel: just that row is selected (Sheets -
			* else a click couldn't shrink a multi-row selection). A drag: the block moves to the drop place, one undo step.
			*/
			function endMove(commit) {
				const d = drag;
				stopMove();
				if (!commit) return;
				if (!d.moved) {
					setSel(lineSelection("row", d.from, d.from), { reveal: false });
					return;
				}
				moveBlock(d.top, d.bottom, d.to);
			}
			/** Esc while dragging: nothing moves, and the release that follows does nothing. */
			function cancelMove() {
				const id = drag.id;
				stopMove();
				stopAutoScroll();
				drag = null;
				if (scroller.value.hasPointerCapture?.(id)) scroller.value.releasePointerCapture(id);
			}
			/**
			* A touch press only records itself (rule 2): nothing is selected, focused or prevented, so the browser
			* can still turn it into a pan. The release decides (touchUp).
			*/
			function touchDown(e, target) {
				const hit = hitTest(target);
				closeNote();
				press = null;
				if (!hit || !e.isPrimary) return;
				const control = target.closest("[data-cbtn],[data-chk]");
				press = {
					id: e.pointerId,
					x: e.clientX,
					y: e.clientY,
					t: e.timeStamp,
					scroll: scrollPos(),
					hit,
					noEdit: !!control || hit.col === resultCol.value
				};
				released = false;
				buttonDown = !!target.closest("[data-cbtn]");
				boxDown = "cell" === hit.kind && target.closest("[data-chk]") ? hit : null;
			}
			/** The release of a touch press: a tap selects or edits, a long-press opens the menu, a pan does nothing. */
			function touchUp(e) {
				const down = press;
				let kind = classify(down, {
					x: e.clientX,
					y: e.clientY,
					t: e.timeStamp,
					scroll: scrollPos(),
					cancelled: "pointercancel" === e.type
				});
				press = null;
				if (!kind && down.menu && "pointercancel" === e.type) kind = "long";
				if ("tap" !== kind) {
					buttonDown = false;
					boxDown = null;
				}
				if (!kind) return;
				if (editing.value) finishEdit();
				const s = sel.value;
				const action = tapAction(kind, down.hit, {
					active: {
						row: s.row,
						col: s.col
					},
					collapsed: isCollapsed(s),
					inSelection: inSelectionHit(down.hit),
					noEdit: down.noEdit
				});
				if ("edit" === action) {
					swallowTouchEnd = true;
					touchEdit();
					return;
				}
				if ("menu" !== action) selectHit(down.hit);
				if (keyboardUp && isCoarse.value) setKeyboard("none");
				else focusInput();
				if ("tap" !== kind) {
					swallowTouchEnd = true;
					openMenu({
						top: down.y,
						bottom: down.y,
						left: down.x,
						right: down.x
					});
				}
			}
			/**
			* A press on a range handle (T4): the opposite corner becomes the anchor and the active cell, and this corner
			* follows the pointer through the mouse drag's own path (dragTo, autoScroll). The handle alone has
			* `touch-action: none`, so a press anywhere else still pans. The offset keeps the dragged corner cell under the
			* finger: a still press changes nothing, and the first pixel of movement doesn't jump to the next cell.
			*/
			function handleDown(e, which) {
				if (!e.isPrimary || 0 !== e.button) return;
				const range = getRange(sel.value);
				const last = viewCols.value.length - 1;
				const fixed = "end" === which ? [range.top, range.left] : [range.bottom, Math.min(range.right, last)];
				const moved = "end" === which ? [range.bottom, Math.min(range.right, last)] : [range.top, range.left];
				const h = head.value.querySelector(`[data-h="${moved[1]}"]`).getBoundingClientRect();
				const top = body.value.getBoundingClientRect().top;
				closeNote();
				press = null;
				setSel({
					...createSelection(fixed[0], fixed[1]),
					focusRow: moved[0],
					focusCol: moved[1]
				}, { reveal: false });
				drag = {
					kind: "cell",
					handle: true,
					x: e.clientX,
					y: e.clientY,
					ox: h.left + h.width / 2 - e.clientX,
					oy: top + (moved[0] + .5) * rowHeight.value - e.clientY
				};
				scroller.value.setPointerCapture(e.pointerId);
			}
			/** A handle's release: no compat mouse events (a still press would click the cell under it); keyboard down. */
			function handleUp(e) {
				if (isTouch(e.pointerType)) swallowTouchEnd = true;
				if (keyboardUp && isCoarse.value) setKeyboard("none");
				else focusInput();
			}
			/** A tap on the active cell: its picker (dropdown, date, time) or the text editor, with the keyboard up. */
			function touchEdit() {
				const s = sel.value;
				const col = viewCols.value[s.col];
				if (onTotal(s) || isReadOnly(s.row, s.col)) {
					focusInput();
					startEdit(MODE_EDIT);
					return;
				}
				if (!isCoarse.value) focusInput();
				else if (!isPicker(col)) setKeyboard(KEYPADS[col.type] || "text");
				if (BUTTONS[col.type]) openPicker();
				else startEdit(MODE_EDIT, activeText());
			}
			/**
			* Rule 4: the on-screen keyboard follows the focus input's inputmode, which the browser reads when the input
			* gains focus - so set it and focus again, inside the tap's own gesture (iOS raises a keyboard only there).
			*/
			function setKeyboard(inputMode) {
				const el = input.value;
				keyboardUp = "none" !== inputMode;
				el.setAttribute("inputmode", inputMode);
				el.blur();
				el.focus({ preventScroll: true });
			}
			/** After a long-press (no click under the menu on iOS, A10) or a tap that opened the editor: no compat mouse events. */
			function onTouchEnd(e) {
				if (swallowTouchEnd) {
					swallowTouchEnd = false;
					if (e.cancelable) e.preventDefault();
				}
			}
			/** A click on a result cell opens its details (no capture there, so the target is the real one). */
			function onClick(e) {
				if (0 !== e.button || e.shiftKey || e.target.closest("a")) return;
				const hit = hitTest(e.target);
				if (hit && "cell" === hit.kind && hit.col === resultCol.value && isCollapsed(sel.value)) openResult();
			}
			function onDblClick(e) {
				const at = document.elementFromPoint(e.clientX, e.clientY);
				const hit = hitTest(at);
				if (hit && !editing.value && "cell" === hit.kind && hit.col !== resultCol.value && !at.closest("[data-cbtn],[data-chk]")) startEdit(MODE_EDIT, activeText());
			}
			function onScroll() {
				if (frame) return;
				frame = requestAnimationFrame(() => {
					closeOnScroll();
					frame = 0;
					scrollTop = scroller.value?.scrollTop || 0;
					scrollX.value = Math.round(Math.abs(scroller.value?.scrollLeft || 0));
					updateWindow();
					placeInput();
				});
			}
			function shortcut(keys) {
				return keys.map((key) => keyLabel(key, t.value.keys, mac)).join("+");
			}
			/** The menu items for the current selection (board "Context menu"). */
			function buildMenu() {
				const range = getRange(sel.value);
				const count = range.bottom - range.top + 1;
				const m = t.value.menu;
				const wholeRows = 0 === range.left && range.right >= viewCols.value.length - 1;
				const clip = "undefined" !== typeof navigator ? navigator.clipboard : null;
				const lockedAll = !!props.canDeleteRow && store.rows.slice(range.top, range.bottom + 1).every((row) => !deletable(row));
				const rowItems = props.fixedRows ? [] : [
					{
						id: "insertAbove",
						label: format(m.insertAbove, { count }),
						shortcut: shortcut([
							"Mod",
							"Shift",
							"="
						])
					},
					{
						id: "insertBelow",
						label: format(m.insertBelow, { count })
					},
					{
						id: "deleteRows",
						label: format(m.deleteRows, { count }),
						shortcut: shortcut(["Mod", "-"]),
						disabled: lockedAll,
						explain: true
					},
					{ sep: true }
				];
				const moveItems = props.reorder ? [
					{
						id: "moveUp",
						label: format(m.moveUp, { count }),
						shortcut: shortcut([
							"Alt",
							"Shift",
							"ArrowUp"
						]),
						disabled: range.top <= 0
					},
					{
						id: "moveDown",
						label: format(m.moveDown, { count }),
						shortcut: shortcut([
							"Alt",
							"Shift",
							"ArrowDown"
						]),
						disabled: range.bottom >= store.rows.length - 1
					},
					{ sep: true }
				] : [];
				return [
					{
						id: "cut",
						label: m.cut,
						shortcut: shortcut(["Mod", "X"])
					},
					{
						id: "copy",
						label: m.copy,
						shortcut: shortcut(["Mod", "C"])
					},
					{
						id: "paste",
						label: m.paste,
						shortcut: shortcut(["Mod", "V"]),
						disabled: !clip?.read && !clip?.readText,
						explain: true
					},
					{ sep: true },
					...rowItems,
					...moveItems,
					{
						id: "clear",
						label: wholeRows ? format(m.clearRows, { count }) : m.clearCells,
						shortcut: shortcut(["Delete"])
					}
				];
			}
			function activeCellBox() {
				return (activeCellEl() || scroller.value).getBoundingClientRect();
			}
			/**
			* Open the context menu: at a point (right-click), or under the active cell with the first item focused
			* (Shift+F10, the ContextMenu key).
			*/
			function openMenu(point) {
				if (editing.value) finishEdit();
				if (onTotal()) {
					cellNote();
					return;
				}
				resultPop.value?.close();
				closeNote();
				menuItems.value = buildMenu();
				(0, vue.nextTick)(() => {
					pinPops();
					menu.value.open(point || activeCellBox(), { focusFirst: !point });
				});
			}
			function scrollPos() {
				return scroller.value.scrollTop + "," + scroller.value.scrollLeft;
			}
			/** Where the cells sit on screen: the grid's scroll offsets and the scroller's box (a page or ancestor scroll moves that). */
			function popAt() {
				const box = scroller.value.getBoundingClientRect();
				return scrollPos() + "," + Math.round(box.left) + "," + Math.round(box.top);
			}
			/** A popover opened: remember where the cells were and watch the page's scrolls until they move. */
			function pinPops() {
				popScroll = popAt();
				watchPage(true);
			}
			/**
			* Popovers sit in the top layer, so they don't move with the grid: close them when it scrolls, or the page or an
			* ancestor does. Only on a real move - a scroll event already on its way when the popover opened carries the
			* offsets it opened at, and a scroll inside an open list or somewhere else on the page moves no cell.
			*/
			function closeOnScroll() {
				if (popAt() !== popScroll) {
					watchPage(false);
					menu.value?.close();
					resultPop.value?.close();
					closeNote();
					closeList();
					closeCalendar();
				}
			}
			/** A scroll outside the grid (the admin page, a scrolling ancestor): the same frame-deferred check as onScroll(). */
			function onPageScroll(e) {
				if (pageFrame || root.value?.contains(e.target)) return;
				pageFrame = requestAnimationFrame(() => {
					pageFrame = 0;
					closeOnScroll();
				});
			}
			/**
			* `scroll` doesn't bubble, so the page's and every ancestor's reach the grid only in the capture phase on
			* `window`. Passive, and only from a popover's opening to the next real move (or unmount), not for the grid's life:
			* the game edit screen mounts many grids.
			*/
			function watchPage(on) {
				if (on !== pageWatch) {
					pageWatch = on;
					window[on ? "addEventListener" : "removeEventListener"]("scroll", onPageScroll, {
						capture: true,
						passive: true
					});
				}
			}
			function onContextMenu(e) {
				if (e.target === input.value) {
					if (!editing.value) {
						e.preventDefault();
						openMenu();
					}
					return;
				}
				if (e.target.closest("[data-handle]")) {
					e.preventDefault();
					return;
				}
				if (e.target.closest("a") || !hitTest(e.target)) return;
				e.preventDefault();
				if (press || "touch" === e.pointerType) {
					if (press) press.menu = true;
					return;
				}
				const at = {
					top: e.clientY,
					bottom: e.clientY,
					left: e.clientX,
					right: e.clientX
				};
				if (e.buttons) {
					root.value.addEventListener("pointerup", (up) => 2 === up.button && openMenu(at), { once: true });
					return;
				}
				openMenu(at);
			}
			function onMenu(id) {
				focusInput();
				switch (id) {
					case "cut":
					case "copy":
						document.execCommand(id);
						return;
					case "paste": return pasteFromSystem();
					case "insertAbove":
					case "insertBelow": return insertRows("insertBelow" === id);
					case "deleteRows": return deleteRows();
					case "moveUp":
					case "moveDown": return moveRows("moveUp" === id ? -1 : 1);
					case "clear": return clearRange();
				}
			}
			/** Menu "Paste": the async clipboard, HTML first like a paste event (A1); a refusal says to press Ctrl+V. */
			async function pasteFromSystem() {
				const clip = await readSystemClipboard();
				if (!clip) {
					showNote(say("pasteBlocked", { keys: shortcut(["Mod", "V"]) }));
					return;
				}
				pasteBlock(clip);
			}
			/**
			* The Validation board's message under the active cell (board "Paste blocked"). A `manual` popover: it
			* never takes focus or closes the others; the next key, click, scroll or leaving the grid closes it.
			* aria-hidden - the assertive live region reads the same text.
			*
			* @param {string} text
			* @param {'info'|'warn'|'bad'} [level]
			* @param {boolean} [urgent] Assertive (an action failed) or polite (the active cell's message).
			*/
			function showNote(text, level = "info", urgent = true) {
				announce(text, urgent);
				note.value = {
					text,
					level
				};
				(0, vue.nextTick)(() => {
					const pop = noteEl.value;
					if (!note.value) return;
					if (!pop.matches(":popover-open")) pop.showPopover();
					const pos = place(activeCellBox(), pop.getBoundingClientRect(), {
						width: document.documentElement.clientWidth,
						height: document.documentElement.clientHeight
					}, {
						rtl: "rtl" === props.dir,
						above: onTotal()
					});
					pop.style.left = pos.left + "px";
					pop.style.top = pos.top + "px";
					pinPops();
				});
			}
			function closeNote() {
				if (note.value) {
					note.value = null;
					noteEl.value?.hidePopover();
				}
			}
			/** The result popover's row: its result, title ("Row 4 · Jan Novák") and accessible name. */
			const popResult = (0, vue.computed)(() => {
				store.version.value;
				const index = null === popRid.value ? -1 : store.indexOf(popRid.value);
				const row = store.rows[index];
				const res = row && resultOf(row);
				if (!res) return null;
				const name = headText(row) || displayText(viewCols.value[0], row[viewCols.value[0]?.name]);
				const head = say("resultTitle", { row: index + 1 });
				return {
					result: res,
					title: name ? head + " · " + name : head,
					label: say("resultLabel", { row: index + 1 })
				};
			});
			/** Open the active row's result details under its result cell (click, or Enter / F2 on the cell). */
			function openResult() {
				const row = store.rows[sel.value.row];
				if (!row || !resultOf(row)) return false;
				menu.value?.close();
				closeNote();
				popRid.value = row._rid;
				(0, vue.nextTick)(() => {
					const cell = root.value.querySelector("#" + CSS.escape(cellId(row._rid, resultCol.value)));
					pinPops();
					resultPop.value.open((cell || scroller.value).getBoundingClientRect());
				});
				return true;
			}
			/** "Go to cell": select the cell the problem is about, in the popover's row. */
			function onGoto(column) {
				const index = store.indexOf(popRid.value);
				const col = viewCols.value.findIndex((c) => c.name === column);
				resultPop.value.close();
				focusInput();
				if (-1 !== index && -1 !== col) setSel(createSelection(index, col));
			}
			/** A popover closed: give focus back to the grid unless the user took it somewhere else. */
			function onPopClosed() {
				const el = document.activeElement;
				if (!el || el === document.body) focusInput();
			}
			function measure() {
				const style = getComputedStyle(root.value);
				const rh = parseFloat(style.getPropertyValue("--anwp-sheet-row-height"));
				if (rh > 0) rowHeight.value = rh;
				viewportH.value = Math.max(0, scroller.value.clientHeight - head.value.offsetHeight);
				viewWidth.value = scroller.value.clientWidth;
				updateWindow();
				placeInput();
			}
			function onCoarseChange(e) {
				coarseAuto.value = e.matches;
			}
			(0, vue.watch)(isCoarse, () => {
				if (native.value) finishEdit();
				keyboardUp = false;
				(0, vue.nextTick)(measure);
			});
			/**
			* T6: keep the editor above the on-screen keyboard. The visual viewport ends where the keyboard begins; when
			* the editor (or the native input) ends below it, scroll it into view.
			*/
			function keepEditorVisible() {
				const vv = window.visualViewport;
				const el = native.value ? nativeEl.value : input.value;
				if (el.getBoundingClientRect().bottom > vv.offsetTop + vv.height) el.scrollIntoView({ block: "nearest" });
			}
			/** Rule 7: the visualViewport listeners live only while an editor is open on a coarse pointer. */
			function watchViewport(on) {
				const vv = window.visualViewport;
				for (const type of ["resize", "scroll"]) vv?.[on ? "addEventListener" : "removeEventListener"](type, keepEditorVisible);
			}
			(0, vue.watch)(() => editing.value && isCoarse.value, watchViewport);
			let widthFrame = 0;
			/**
			* The root's width decides the view; the scroller's own size (its `height`) the grid's window. The width
			* lands a frame later: switching views inside the observer's callback resizes the root it observes, and
			* WebKit logs "ResizeObserver loop completed with undelivered notifications".
			*/
			function onResize() {
				measure();
				cancelAnimationFrame(widthFrame);
				widthFrame = requestAnimationFrame(() => {
					rootWidth.value = root.value.clientWidth;
				});
			}
			/**
			* The rows the cards and the dialog walk: the non-blank ones - every row with `fixedRows` (a lineup row with no
			* stats yet is still a player to fill in).
			*/
			function formRows() {
				return props.fixedRows ? store.rows.map((row, index) => ({
					row,
					index
				})) : store.nonBlank();
			}
			/** The cards, while the row form is on. */
			const cardItems = (0, vue.computed)(() => {
				store.version.value;
				return rowForm.value ? formRows() : [];
			});
			/**
			* One card's content (board Phone `list`): the row's first two visible values that aren't empty (checkbox
			* columns skipped - a bare "1" says nothing), "N problems" in place of the second when it has red cells.
			*/
			function describeCard(row) {
				const texts = props.rowHeader ? [headText(row)] : [];
				for (const col of viewCols.value) {
					const text = "checkbox" === col.type ? "" : displayText(col, row[col.name]);
					if (text && texts.push(text) >= 2) break;
				}
				const count = store.problems(row._rid);
				const res = props.result ? resultOf(row) : null;
				return {
					title: texts[0] ?? "",
					sub: count ? format(t.value.problems, { count }) : texts[1] ?? "",
					bad: count > 0,
					staged: !count && viewCols.value.some((col) => !!markOf(row, col)),
					chip: res && [...CHIPS[res.state], t.value.states[res.state]],
					pending: props.result && !res
				};
			}
			/** A card tap: its row becomes the active row (the column stays) and the edit dialog opens on it (T8). */
			function openForm(index) {
				const row = store.rows[index];
				if (!row) return;
				setSel(createSelection(index, Math.min(sel.value.col, Math.max(0, viewCols.value.length - 1))), { reveal: false });
				formRid.value = row._rid;
				(0, vue.nextTick)(() => formEl.value?.open());
			}
			/** Add Row: the dialog on a new row after the last non-blank one - a blank row already there, else one appended (one undo step). */
			function addForm() {
				const list = store.nonBlank();
				const at = list.length ? list[list.length - 1].index + 1 : 0;
				if (at >= store.rows.length && !commitSteps([insertSteps(store.rows.length, 1)])) return;
				openForm(at);
			}
			/** The dialog's row: its index, "of M" (rows up to the last filled one), the filled rows around it, its result. */
			const form = (0, vue.computed)(() => {
				store.version.value;
				const index = null === formRid.value ? -1 : store.indexOf(formRid.value);
				if (-1 === index) return null;
				const list = formRows();
				const row = store.rows[index];
				let prev = -1;
				let next = -1;
				for (const item of list) if (item.index < index) prev = item.index;
				else if (item.index > index && -1 === next) next = item.index;
				return {
					row,
					index,
					count: Math.max(list.length ? list[list.length - 1].index : 0, index) + 1,
					prev,
					next,
					result: props.result ? resultOf(row) : null
				};
			});
			/** A field's flag in the dialog: its level and words. */
			function formFlag(col) {
				const row = form.value?.row;
				const flag = row && flagOf(row, col);
				return flag ? {
					level: flag.level,
					text: flagText(row, col)
				} : null;
			}
			function formMark(col) {
				return markOf(form.value?.row, col);
			}
			function formPlaceholder(col) {
				return placeholderOf(col, form.value?.row);
			}
			function formReadOnly(col) {
				return isReadOnlyRow(col, form.value?.row);
			}
			function formReadOnlyText(col) {
				return readOnlyText(col, form.value?.row);
			}
			/** A dialog field's value: the grid's one write path (rule 5), one undo step that lands on the cell. */
			function onFormCommit(c, write) {
				const index = store.indexOf(formRid.value);
				if (-1 === index) return;
				setSel(createSelection(index, c), { reveal: false });
				commitCells([{
					row: index,
					col: c,
					...write
				}]);
			}
			/** Previous / Next: the filled row before / after (the active row and the card list follow). */
			function onFormMove(delta) {
				const to = delta < 0 ? form.value?.prev : form.value?.next;
				if (void 0 === to || -1 === to) return;
				formRid.value = store.rows[to]._rid;
				setSel(createSelection(to, sel.value.col), { reveal: false });
				cardsEl.value?.reveal(to, false);
			}
			/** Closed: focus goes back to the row's card (Add Row, when the row stayed blank). */
			function onFormClosed() {
				const index = store.indexOf(formRid.value);
				formRid.value = null;
				if (rowForm.value) (0, vue.nextTick)(() => cardsEl.value?.reveal(index, true) || cardsEl.value?.focusBar("add"));
			}
			/** The paste box's rows go after the last non-blank row: its number (0 = none). */
			const pasteAfter = (0, vue.computed)(() => {
				store.version.value;
				const list = store.nonBlank();
				return list.length ? list[list.length - 1].index + 1 : 0;
			});
			/**
			* The paste box (T9, D20): the cards' Paste, or `openPaste()` in either view. It reads the clipboard at once,
			* so this runs inside the tap. In the grid view an open edit is committed and popovers close first.
			*
			* @param {'bar'|'api'} from
			*/
			function openPaste(from) {
				if (props.fixedRows) return;
				if (!rowForm.value) {
					finishEdit();
					menu.value.close();
					resultPop.value.close();
					closeNote();
				}
				pasteFrom = from;
				pasteEl.value.open();
			}
			/** "Add N Rows": the paste pipeline onto the row after the last filled one (rule 5: one undo step, a blank row reused). */
			function onPasteAdd(clip) {
				const at = pasteAfter.value;
				if (!pasteBlock(clip, createSelection(at, 0))) return;
				if (rowForm.value) (0, vue.nextTick)(() => cardsEl.value?.reveal(at, false));
				else focusInput();
			}
			/** Closed: from the cards' Paste, focus goes back there (WebKit never focused the tapped button, so the dialog can't restore it). */
			function onPasteClosed() {
				if ("bar" === pasteFrom && rowForm.value) cardsEl.value?.focusBar("paste");
				pasteFrom = null;
			}
			(0, vue.watch)(form, (now) => {
				if (!now && formEl.value?.isOpen()) formEl.value.close();
			});
			(0, vue.watch)(rowForm, (on) => {
				const had = focused.value;
				formEl.value?.close();
				formRid.value = null;
				if (on) {
					finishEdit();
					menu.value.close();
					resultPop.value.close();
					closeNote();
					(0, vue.nextTick)(() => cardsEl.value.reveal(sel.value.row, had) || had && cardsEl.value.focusBar());
					return;
				}
				(0, vue.nextTick)(() => {
					measure();
					revealCell(sel.value.row, sel.value.col);
					if (had) focusInput();
				});
			});
			(0, vue.onMounted)(() => {
				lang.value = root.value.closest("[lang]")?.lang || void 0;
				if (window.matchMedia) {
					coarseQuery = window.matchMedia("(pointer: coarse)");
					coarseAuto.value = coarseQuery.matches;
					coarseQuery.addEventListener("change", onCoarseChange);
				}
				resetInput();
				rootWidth.value = root.value.clientWidth;
				measure();
				if ("undefined" !== typeof ResizeObserver) {
					resizeObs = new ResizeObserver(onResize);
					resizeObs.observe(root.value);
					resizeObs.observe(scroller.value);
				}
			});
			(0, vue.onUpdated)(placeInput);
			(0, vue.onBeforeUnmount)(() => {
				resizeObs?.disconnect();
				coarseQuery?.removeEventListener("change", onCoarseChange);
				watchViewport(false);
				watchPage(false);
				cancelAnimationFrame(pageFrame);
				cancelAnimationFrame(frame);
				cancelAnimationFrame(widthFrame);
				stopAutoScroll();
			});
			__expose({
				/** Append `n` blank rows (one undo step); none with `fixedRows`. */
				addRows(n = 1) {
					const count = props.fixedRows ? 0 : Math.max(0, Math.floor(n));
					if (count && commitSteps([insertSteps(store.rows.length, count)])) announce(say("rowsAdded", { count }));
				},
				/**
				* Add rows after the last one - the next server window of a long list (`end-reached`). History, selection,
				* flags and results stay; ids already in the grid are replaced. Not a user action: no undo step, no `change`;
				* `update:rows` carries the longer array.
				*
				* @param {object[]} rows
				* @returns {number} Rows added.
				*/
				appendRows(rows) {
					const count = store.append(rows);
					if (count) {
						lastLoaded = store.rows;
						emit("update:rows", store.rows);
						(0, vue.nextTick)(checkEnd);
					}
					return count;
				},
				/**
				* Change values of rows already in the grid, by `_rid` (data that arrived for the rows shown, e.g. AI
				* suggestions). Not a user action: no undo step, no `change`; `update:rows` carries the new array.
				*
				* @param {object[]} rows `{_rid, ...values}` each.
				* @returns {number} Rows updated.
				*/
				updateRows(rows) {
					const count = store.update(rows);
					if (count) {
						lastLoaded = store.rows;
						emit("update:rows", store.rows);
					}
					return count;
				},
				/** The paste box (D20), for a Paste button of the consumer's own: call it inside the click. */
				openPaste: () => openPaste("api"),
				/** Start over: `minRows` blank rows (none with `fixedRows`), no history, no results. */
				clear() {
					store.load([], padTo());
					endSentAt = -1;
					lastLoaded = store.rows;
					cancelEdit();
					sel.value = createSelection();
					emit("update:rows", store.rows);
				},
				/** Rows with data (and passing `predicate`, when given). */
				nonEmptyRows(predicate) {
					return store.rows.filter((row) => !isBlankRow(row, allNames.value) && (!predicate || predicate(row)));
				},
				/**
				* Split the rows for an import (D13): `{send, blocked}` - non-blank rows with no red cell, and the ids of
				* the rest, each of which now shows an `error` result listing its red cells with "Go to cell". Amber
				* cells are sent. Answer the sent rows with `setRowState` by `_rid`.
				*/
				importRows: () => store.importRows({
					message: (count) => say("fixCells", { count }),
					note: say("blockedNote"),
					text: flagText
				}),
				/** Row result by id: `{state, message, note, links: [{label, url}], details}`; null removes it. */
				setRowState: (rid, state) => store.setRowState(rid, state),
				/** A cell flag by id (server validation): `{level: 'error'|'warn', message}`; null removes it. */
				setCellState: (rid, col, state) => store.setCellState(rid, col, state),
				/** Select a cell by row id and column name, and focus the grid. */
				focusCell(rid, column) {
					const row = store.indexOf(rid);
					const col = viewCols.value.findIndex((c) => c.name === column);
					if (-1 === row) return false;
					setSel(createSelection(row, Math.max(0, col)));
					focusInput();
					return true;
				},
				/** Scroll a row into view by id. */
				scrollToRow(rid) {
					const row = store.indexOf(rid);
					if (-1 !== row) revealCell(row, sel.value.col);
				},
				/** The current rows (plain objects with `_rid`). */
				getRows: () => store.rows
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					ref_key: "root",
					ref: root,
					class: (0, vue.normalizeClass)(["anwp-sheet", {
						"is-focused": focused.value,
						"is-editing": editing.value,
						"is-moving-rows": !!moving.value,
						"is-scrolled-x": scrolledX.value,
						"is-coarse": isCoarse.value,
						"is-tall-head": __props.wrapHeaders
					}]),
					dir: __props.dir,
					onFocusin: onFocusIn,
					onFocusout: onFocusOut,
					onContextmenu: onContextMenu,
					onTouchend: onTouchEnd
				}, [
					rowForm.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$16, {
						key: 0,
						ref_key: "cardsEl",
						ref: cardsEl,
						items: cardItems.value,
						describe: describeCard,
						active: sel.value.row,
						height: __props.height,
						strings: t.value,
						fixed: __props.fixedRows,
						onOpen: openForm,
						onPaste: _cache[0] || (_cache[0] = ($event) => openPaste("bar")),
						onAdd: addForm
					}, null, 8, [
						"items",
						"active",
						"height",
						"strings",
						"fixed"
					])) : (0, vue.createCommentVNode)("", true),
					rowForm.value ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$15, {
						key: 1,
						ref_key: "formEl",
						ref: formEl,
						id: uid,
						row: form.value?.row ?? null,
						index: form.value?.index ?? 0,
						count: form.value?.count ?? 0,
						"has-prev": -1 !== (form.value?.prev ?? -1),
						"has-next": -1 !== (form.value?.next ?? -1),
						columns: viewCols.value,
						flag: formFlag,
						mark: formMark,
						placeholder: formPlaceholder,
						"read-only": formReadOnly,
						"read-only-text": formReadOnlyText,
						result: form.value?.result ?? null,
						chip: form.value?.result ? CHIPS[form.value.result.state] : null,
						strings: t.value,
						coarse: isCoarse.value,
						onCommit: onFormCommit,
						onMove: onFormMove,
						onClosed: onFormClosed
					}, null, 8, [
						"row",
						"index",
						"count",
						"has-prev",
						"has-next",
						"columns",
						"result",
						"chip",
						"strings",
						"coarse"
					])) : (0, vue.createCommentVNode)("", true),
					(0, vue.createVNode)(_sfc_main$14, {
						ref_key: "pasteEl",
						ref: pasteEl,
						id: uid,
						columns: viewCols.value,
						after: pasteAfter.value,
						strings: t.value,
						coarse: isCoarse.value,
						onAdd: onPasteAdd,
						onClosed: onPasteClosed
					}, null, 8, [
						"columns",
						"after",
						"strings",
						"coarse"
					]),
					(0, vue.withDirectives)((0, vue.createElementVNode)("div", {
						id: uid,
						ref_key: "scroller",
						ref: scroller,
						class: (0, vue.normalizeClass)(["anwp-sheet__scroll", { "has-totals": showTotals.value }]),
						role: "grid",
						tabindex: "-1",
						"aria-label": t.value.gridLabel,
						"aria-rowcount": rowCount.value + 1 + footCount.value,
						"aria-colcount": viewCols.value.length + (__props.result ? 2 : 1),
						"aria-multiselectable": "true",
						style: (0, vue.normalizeStyle)({
							maxHeight: __props.height || void 0,
							"--anwp-sheet-foot-rows": footList.value.length || void 0,
							scrollPaddingInlineStart: pinCount.value ? colStarts.value[pinCount.value] + "px" : void 0
						}),
						onScroll,
						onMousedown: onMouseDown,
						onPointerdown: onPointerDown,
						onPointermove: onPointerMove,
						onPointerup: onPointerUp,
						onPointercancel: onPointerUp,
						onClick,
						onDblclick: onDblClick
					}, [
						(0, vue.createElementVNode)("div", {
							ref_key: "head",
							ref: head,
							class: "anwp-sheet__head",
							role: "rowgroup",
							style: (0, vue.normalizeStyle)({
								width: totalWidth.value + "px",
								minWidth: "100%"
							})
						}, [(0, vue.createElementVNode)("div", {
							class: "anwp-sheet__row anwp-sheet__row--head",
							role: "row",
							"aria-rowindex": "1",
							style: (0, vue.normalizeStyle)(gridStyle.value)
						}, [
							(0, vue.createElementVNode)("div", _hoisted_3$10, (0, vue.toDisplayString)(t.value.corner), 1),
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(viewCols.value, (col, c) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: col.name,
									class: (0, vue.normalizeClass)(["anwp-sheet__h", [{
										"is-num": isNumeric(col),
										"is-wrap": __props.wrapHeaders,
										"is-sel": colSelected(c),
										"is-ro": true === col.readOnly
									}, pinClass(c)]]),
									style: (0, vue.normalizeStyle)(pinStyles.value[c]),
									role: "columnheader",
									"aria-colindex": c + 2,
									"data-h": c,
									title: headHint(col)
								}, [true === col.readOnly ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_5$9)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", _hoisted_6$9, (0, vue.toDisplayString)(col.title ?? col.name), 1)], 14, _hoisted_4$9);
							}), 128)),
							__props.result ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 0,
								class: (0, vue.normalizeClass)(["anwp-sheet__h anwp-sheet__h--result", { "is-sel": colSelected(resultCol.value) }]),
								role: "columnheader",
								"aria-colindex": viewCols.value.length + 2
							}, (0, vue.toDisplayString)(t.value.result), 11, _hoisted_7$9)) : (0, vue.createCommentVNode)("", true)
						], 4)], 4),
						(0, vue.createElementVNode)("div", {
							ref_key: "body",
							ref: body,
							class: "anwp-sheet__body",
							role: "rowgroup",
							style: (0, vue.normalizeStyle)({
								width: totalWidth.value + "px",
								minWidth: "100%",
								height: bodyHeight.value + "px"
							})
						}, [
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rendered.value, (item) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: item.row._rid,
									class: "anwp-sheet__row",
									role: "row",
									"aria-rowindex": item.index + 2,
									style: (0, vue.normalizeStyle)([gridStyle.value, { top: item.index * rowHeight.value + "px" }])
								}, [
									(0, vue.createElementVNode)("div", {
										class: (0, vue.normalizeClass)(["anwp-sheet__rn", {
											"is-sel": rowSelected(item.index),
											"is-label": !!__props.rowHeader,
											"is-grab": canGrab(item.index),
											"is-moving": isMoving(item.index)
										}]),
										role: "rowheader",
										"aria-colindex": "1",
										"data-rn": item.index
									}, [canGrab(item.index) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_10$9)) : (0, vue.createCommentVNode)("", true), __props.rowHeader ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("span", _hoisted_11$8, (0, vue.toDisplayString)(headOf(item.row).badge), 1), (0, vue.createElementVNode)("span", _hoisted_12$8, (0, vue.toDisplayString)(headOf(item.row).label), 1)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(item.index + 1), 1)], 64))], 10, _hoisted_9$9),
									((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(viewCols.value, (col, c) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
											id: cellId(item.row._rid, c),
											key: col.name,
											class: (0, vue.normalizeClass)(["anwp-sheet__c", cellClass(item, col, c)]),
											style: (0, vue.normalizeStyle)(pinStyles.value[c]),
											role: "gridcell",
											"aria-colindex": c + 2,
											"aria-selected": inSelection(item.index, c) || void 0,
											"aria-readonly": isReadOnlyRow(col, item.row) || void 0,
											"aria-invalid": "error" === flagOf(item.row, col)?.level || void 0,
											title: flagText(item.row, col) || markOf(item.row, col)?.title || void 0,
											"data-r": item.index,
											"data-c": c
										}, [
											hasLock(item, col, c) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_14$8)) : (0, vue.createCommentVNode)("", true),
											null !== checkOf(col, item.row) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("span", {
												class: (0, vue.normalizeClass)(["anwp-sheet__chk", { "is-on": checkOf(col, item.row) }]),
												"data-chk": "",
												"aria-hidden": "true"
											}, [..._cache[3] || (_cache[3] = [(0, vue.createElementVNode)("span", { class: "dashicons dashicons-yes" }, null, -1)])], 2), (0, vue.createElementVNode)("span", _hoisted_15$8, (0, vue.toDisplayString)(checkOf(col, item.row) ? t.value.checked : t.value.unchecked), 1)], 64)) : placeholderOf(col, item.row) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_16$8, (0, vue.toDisplayString)(placeholderOf(col, item.row)), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(displayText)(col, item.row[col.name])), 1)], 64)),
											markOf(item.row, col) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 4 }, [markOf(item.row, col).label ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_17$7, (0, vue.toDisplayString)(markOf(item.row, col).label), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", _hoisted_18$7, (0, vue.toDisplayString)(markOf(item.row, col).title), 1)], 64)) : (0, vue.createCommentVNode)("", true),
											hasButton(item, col, c) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_19$6, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["dashicons", "dashicons-" + BUTTONS[col.type]]) }, null, 2)])) : (0, vue.createCommentVNode)("", true)
										], 14, _hoisted_13$8);
									}), 128)),
									__props.result ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
										key: 0,
										id: cellId(item.row._rid, resultCol.value),
										class: (0, vue.normalizeClass)(["anwp-sheet__r", resultClass(item)]),
										role: "gridcell",
										"aria-readonly": "true",
										"aria-colindex": viewCols.value.length + 2,
										"aria-selected": inSelection(item.index, resultCol.value) || void 0,
										"aria-haspopup": resultOf(item.row) ? "dialog" : void 0,
										"data-r": item.index,
										"data-c": resultCol.value
									}, [resultOf(item.row) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
										(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["anwp-sheet__chip", "is-" + CHIPS[resultOf(item.row).state][0]]) }, [(0, vue.createElementVNode)("span", {
											class: (0, vue.normalizeClass)(["dashicons", "dashicons-" + CHIPS[resultOf(item.row).state][1]]),
											"aria-hidden": "true"
										}, null, 2), (0, vue.createTextVNode)((0, vue.toDisplayString)(t.value.states[resultOf(item.row).state]), 1)], 2),
										(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["anwp-sheet__rmsg", { "is-warn": resultOf(item.row).warn }]) }, (0, vue.toDisplayString)(resultOf(item.row).message), 3),
										resultOf(item.row).links.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_21$6, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(resultOf(item.row).links, (link) => {
											return (0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
												key: link.url,
												href: link.url,
												target: "_blank",
												rel: "noopener noreferrer"
											}, (0, vue.toDisplayString)(link.label), 9, _hoisted_22$5);
										}), 128))])) : (0, vue.createCommentVNode)("", true),
										resultOf(item.row).details.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_23$5)) : (0, vue.createCommentVNode)("", true)
									], 64)) : !(0, vue.unref)(isBlankRow)(item.row, allNames.value) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_24$4, (0, vue.toDisplayString)(t.value.notImported), 1)) : (0, vue.createCommentVNode)("", true)], 10, _hoisted_20$6)) : (0, vue.createCommentVNode)("", true)
								], 12, _hoisted_8$9);
							}), 128)),
							rangeBox.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 0,
								class: "anwp-sheet__range",
								"aria-hidden": "true",
								style: (0, vue.normalizeStyle)(rangeBox.value)
							}, null, 4)) : (0, vue.createCommentVNode)("", true),
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(bodyHandles.value, (h) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: h.which,
									class: "anwp-sheet__handle",
									"data-handle": h.which,
									"aria-hidden": "true",
									style: (0, vue.normalizeStyle)(h.style)
								}, null, 12, _hoisted_25$4);
							}), 128)),
							-1 !== moveDrop.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 1,
								class: "anwp-sheet__drop",
								"aria-hidden": "true",
								style: (0, vue.normalizeStyle)({ top: moveDrop.value * rowHeight.value - 1 + "px" })
							}, null, 4)) : (0, vue.createCommentVNode)("", true),
							pinCount.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 2,
								class: "anwp-sheet__pins",
								"aria-hidden": "true",
								style: (0, vue.normalizeStyle)({ width: colStarts.value[pinCount.value] + "px" })
							}, [pinRange.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 0,
								class: (0, vue.normalizeClass)(["anwp-sheet__range", { "is-open-end": pinRange.value.open }]),
								style: (0, vue.normalizeStyle)(pinRange.value.style)
							}, null, 6)) : (0, vue.createCommentVNode)("", true), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(pinHandles.value, (h) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: h.which,
									class: "anwp-sheet__handle",
									"data-handle": h.which,
									style: (0, vue.normalizeStyle)(h.style)
								}, null, 12, _hoisted_26$4);
							}), 128))], 4)) : (0, vue.createCommentVNode)("", true)
						], 4),
						showTotals.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 0,
							ref_key: "foot",
							ref: foot,
							class: "anwp-sheet__foot",
							role: "rowgroup",
							style: (0, vue.normalizeStyle)({
								width: totalWidth.value + "px",
								minWidth: "100%"
							})
						}, [(0, vue.createElementVNode)("div", {
							class: "anwp-sheet__row anwp-sheet__row--total",
							role: "row",
							"aria-rowindex": rowCount.value + 2,
							style: (0, vue.normalizeStyle)(gridStyle.value)
						}, [
							(0, vue.createElementVNode)("div", {
								class: (0, vue.normalizeClass)(["anwp-sheet__rn is-total", { "is-sel": onFoot(-1) }]),
								role: "rowheader",
								"aria-colindex": "1",
								"data-t": ""
							}, (0, vue.toDisplayString)(t.value.totalLabel), 3),
							((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(viewCols.value, (col, c) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									id: totalId(c),
									key: col.name,
									class: (0, vue.normalizeClass)(["anwp-sheet__t", totalClass(c)]),
									style: (0, vue.normalizeStyle)(pinStyles.value[c]),
									role: "gridcell",
									"aria-readonly": "true",
									"aria-colindex": c + 2,
									"aria-selected": onFoot(-1) && sel.value.col === c || void 0,
									"data-t": "",
									"data-c": c
								}, ["avg" === totalsData.value[c]?.kind && "" !== totalsData.value[c].value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_29$3, (0, vue.toDisplayString)(t.value.totalAvgTag), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(totalsData.value[c]?.value), 1)], 14, _hoisted_28$4);
							}), 128)),
							__props.result ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 0,
								class: "anwp-sheet__r anwp-sheet__r--total",
								role: "gridcell",
								"aria-readonly": "true",
								"aria-colindex": viewCols.value.length + 2
							}, null, 8, _hoisted_30$3)) : (0, vue.createCommentVNode)("", true)
						], 12, _hoisted_27$4), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(footList.value, (f, i) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: "foot-" + i,
								class: "anwp-sheet__row anwp-sheet__row--total anwp-sheet__row--foot",
								role: "row",
								"aria-rowindex": rowCount.value + 3 + i,
								style: (0, vue.normalizeStyle)(gridStyle.value)
							}, [
								(0, vue.createElementVNode)("div", {
									class: (0, vue.normalizeClass)(["anwp-sheet__rn is-total is-foot", { "is-sel": onFoot(i) }]),
									role: "rowheader",
									"aria-colindex": "1",
									"data-t": "",
									"data-f": i
								}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(f.label), 1), f.tag ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_33$3, (0, vue.toDisplayString)(f.tag), 1)) : (0, vue.createCommentVNode)("", true)], 10, _hoisted_32$3),
								((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(viewCols.value, (col, c) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
										id: footId(i, c),
										key: col.name,
										class: (0, vue.normalizeClass)(["anwp-sheet__t is-foot", footClass(i, c)]),
										style: (0, vue.normalizeStyle)(pinStyles.value[c]),
										role: "gridcell",
										"aria-readonly": "true",
										"aria-colindex": c + 2,
										"aria-selected": onFoot(i) && sel.value.col === c || void 0,
										"data-t": "",
										"data-f": i,
										"data-c": c
									}, [footAvg(i, c) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_35$3, (0, vue.toDisplayString)(t.value.totalAvgTag), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(footText(i, c)), 1)], 14, _hoisted_34$3);
								}), 128)),
								__props.result ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: 0,
									class: "anwp-sheet__r anwp-sheet__r--total is-foot",
									role: "gridcell",
									"aria-readonly": "true",
									"aria-colindex": viewCols.value.length + 2
								}, null, 8, _hoisted_36$3)) : (0, vue.createCommentVNode)("", true)
							], 12, _hoisted_31$3);
						}), 128))], 4)) : (0, vue.createCommentVNode)("", true)
					], 46, _hoisted_2$11), [[vue.vShow, !rowForm.value]]),
					(0, vue.withDirectives)((0, vue.createElementVNode)("textarea", {
						ref_key: "input",
						ref: input,
						class: (0, vue.normalizeClass)(["anwp-sheet__input", {
							"is-edit": editing.value && !native.value,
							"is-num": editing.value && isNumeric(viewCols.value[sel.value.col])
						}]),
						rows: "1",
						wrap: editing.value && "textarea" === viewCols.value[sel.value.col]?.type ? "soft" : "off",
						autocomplete: "off",
						autocorrect: "off",
						autocapitalize: "off",
						spellcheck: "false",
						inputmode: isCoarse.value ? "none" : void 0,
						enterkeyhint: isCoarse.value ? "next" : void 0,
						"aria-label": t.value.gridLabel,
						role: combo.value ? "combobox" : void 0,
						"aria-haspopup": combo.value && !isDropdown(viewCols.value[sel.value.col]) ? "time" === viewCols.value[sel.value.col].type ? "listbox" : "grid" : void 0,
						"aria-autocomplete": combo.value && isDropdown(viewCols.value[sel.value.col]) ? "list" : void 0,
						"aria-expanded": combo.value ? !!list.value || calOpen.value : void 0,
						"aria-controls": list.value ? listId : calOpen.value ? calEl.value?.partId : uid,
						"aria-activedescendant": list.value ? listActiveId.value : calOpen.value ? calEl.value?.activeId : activeId.value,
						onKeydown,
						onInput,
						onCompositionstart: onCompositionStart,
						onPaste,
						onCopy,
						onCut,
						onFocus: onInputFocus
					}, null, 42, _hoisted_37$3), [[vue.vShow, !rowForm.value]]),
					(0, vue.createElementVNode)("input", {
						ref_key: "nativeEl",
						ref: nativeEl,
						class: "anwp-sheet__native",
						hidden: !native.value,
						"aria-label": native.value ? colTitle(viewCols.value[sel.value.col]) : void 0,
						onChange: onNativeChange,
						onKeydown: onNativeKeydown
					}, null, 40, _hoisted_38$3),
					ghost.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						key: 2,
						ref_key: "ghostEl",
						ref: ghostEl,
						class: (0, vue.normalizeClass)(["anwp-sheet__ghost", { "is-num": isNumeric(viewCols.value[sel.value.col]) }]),
						"aria-hidden": "true"
					}, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(ghost.value.text), 1), (0, vue.createElementVNode)("span", _hoisted_39$3, (0, vue.toDisplayString)(ghost.value.rest), 1)], 2)) : (0, vue.createCommentVNode)("", true),
					(0, vue.createVNode)(_sfc_main$18, {
						ref_key: "listEl",
						ref: listEl,
						id: listId,
						label: list.value ? colTitle(viewCols.value[sel.value.col]) : "",
						entries: list.value?.entries,
						total: list.value?.total,
						active: list.value?.active,
						selected: list.value?.selected,
						keep: list.value?.keep ?? null,
						strings: t.value,
						dir: __props.dir,
						onPick: onListPick,
						onKeep: _cache[1] || (_cache[1] = ($event) => finishEdit()),
						onHover: highlight
					}, null, 8, [
						"label",
						"entries",
						"total",
						"active",
						"selected",
						"keep",
						"strings",
						"dir"
					]),
					(0, vue.createVNode)(_sfc_main$17, {
						ref_key: "calEl",
						ref: calEl,
						id: calId,
						kind: calKind.value,
						"week-start": __props.weekStart,
						locale: lang.value,
						strings: t.value,
						dir: __props.dir,
						onPick: onCalPick,
						onClear: _cache[2] || (_cache[2] = ($event) => onCalPick("", true))
					}, null, 8, [
						"kind",
						"week-start",
						"locale",
						"strings",
						"dir"
					]),
					(0, vue.createVNode)(_sfc_main$20, {
						ref_key: "menu",
						ref: menu,
						items: menuItems.value,
						label: t.value.menuLabel,
						dir: __props.dir,
						onSelect: onMenu,
						onClosed: onPopClosed
					}, null, 8, [
						"items",
						"label",
						"dir"
					]),
					(0, vue.createVNode)(_sfc_main$19, {
						ref_key: "resultPop",
						ref: resultPop,
						result: popResult.value?.result,
						title: popResult.value?.title,
						label: popResult.value?.label,
						chip: CHIPS[popResult.value?.result.state],
						strings: t.value,
						dir: __props.dir,
						onGoto,
						onClosed: onPopClosed
					}, null, 8, [
						"result",
						"title",
						"label",
						"chip",
						"strings",
						"dir"
					]),
					(0, vue.createElementVNode)("div", {
						ref_key: "moveEl",
						ref: moveEl,
						class: "anwp-sheet__pop anwp-sheet__drag",
						popover: "manual",
						"aria-hidden": "true",
						style: (0, vue.normalizeStyle)({
							left: moveAt.value.left + "px",
							top: moveAt.value.top + "px"
						})
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(moveGhost.value, (g) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: g.n,
							class: "anwp-sheet__drag-row"
						}, [
							(0, vue.createElementVNode)("span", _hoisted_40$3, (0, vue.toDisplayString)(g.n), 1),
							(0, vue.createElementVNode)("span", _hoisted_41$3, (0, vue.toDisplayString)(g.a), 1),
							(0, vue.createElementVNode)("span", _hoisted_42$3, (0, vue.toDisplayString)(g.b), 1)
						]);
					}), 128))], 4),
					(0, vue.createElementVNode)("div", {
						ref_key: "noteEl",
						ref: noteEl,
						class: (0, vue.normalizeClass)(["anwp-sheet__pop anwp-sheet__msg", "is-" + (note.value?.level || "info")]),
						popover: "manual",
						"aria-hidden": "true"
					}, [(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["dashicons", "info" === note.value?.level ? "dashicons-info-outline" : "dashicons-warning"]) }, null, 2), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(note.value?.text), 1)], 2),
					(0, vue.createElementVNode)("div", _hoisted_43$3, (0, vue.toDisplayString)(polite.value), 1),
					(0, vue.createElementVNode)("div", _hoisted_44$3, (0, vue.toDisplayString)(assertive.value), 1)
				], 42, _hoisted_1$12);
			};
		}
	};
	// src/vue/admin-game/stats.js
	/**
	* Game editor stats (board 7 Player Stats + Team Stats, 0.15.0 Phase 5b.5d-2).
	*
	* Player stats are held as stored: one flat object per side, `{ "playerId-statId": value }`, where stat 0 is
	* the Played flag. The Player Stats sheet is a view of it. On post only the players in the lineup are sent
	* (`replace_game_stats()` drops the rest), so a player removed from Lineups loses his row on Save.
	*
	* Team stats post as JSON `{ statId: value }` under the old names (owner pick, session 100): the server reads
	* JSON when the value is an object and the pipe list otherwise (the role editor), so a `|` in a value is kept.
	*/
	var source = payload.playerStats || null;
	/** False when a filter removed `playerStats` from the payload: the inputs aren't posted (stored stats untouched). */
	var hasPlayerStats = !!source;
	/** Game stats typed per game: simple + time (calculated / composed ones are worked out). */
	var statColumns = (source?.columns || []).filter((column) => column && ["simple", "time"].includes(column.type));
	var statGroups = (source?.groups || []).filter((group) => group && "" !== String(group.id ?? ""));
	var teamStatList = (payload.config?.teamStats || []).filter((stat) => stat && "" !== String(stat.id ?? ""));
	var flat = (value) => value && "object" === typeof value && !Array.isArray(value) ? { ...value } : {};
	var stats = (0, vue.reactive)({
		players: {
			home: flat(source?.home),
			away: flat(source?.away)
		},
		teams: {
			home: flat(payload.people?.teamStats?.home),
			away: flat(payload.people?.teamStats?.away)
		}
	});
	var statKey = (playerId, statId) => `${playerId}-${statId}`;
	/** The player of a stored key ("temp__3-12" -> "temp__3"). */
	var playerOfKey = (key) => String(key).slice(0, String(key).lastIndexOf("-"));
	/**
	* The rows of a side's sheet: the lineup players in lineup order (group markers and ids the site no longer
	* has left out), temporary players included.
	*
	* @param {string} side home|away
	* @returns {Array<{id: string, name: string, position: string}>}
	*/
	function statPlayers(side) {
		return idsOf("player", side).map((id) => ({
			id,
			person: personOf("player", id)
		})).filter((item) => item.person).map(({ id, person }) => ({
			id,
			name: person.name,
			position: person.temp ? person.pos || "" : positionOf(side, id)
		}));
	}
	var groupRoles = new Map(statGroups.map((group) => [String(group.id), group]));
	/**
	* Whether a stat applies to a position, by the stat's Sport Setup groups.
	*
	* Only a definite "no" locks the cell (owner pick: off-position cells read-only): a player without a position,
	* a stat with no groups, a stat with a roster-type group (its roles are roster groups, not positions) or with
	* no group left in Sport Setup is open. The old box only greyed these cells, so a lock must never hide a
	* stat the templates would show.
	*
	* @param {string} position Position ID ('' = none).
	* @param {object} column   Stat column.
	* @returns {boolean}
	*/
	function statAllowed(position, column) {
		if (!position) return true;
		const groups = (Array.isArray(column.groups) ? column.groups : []).map((id) => groupRoles.get(String(id))).filter(Boolean);
		if (!groups.length || groups.some((group) => "roster" === group.type)) return true;
		return groups.some((group) => Array.isArray(group.roles) && group.roles.includes(position));
	}
	/** The names of a stat's groups, for the read-only message. */
	function statGroupNames(column) {
		return (Array.isArray(column.groups) ? column.groups : []).map((id) => groupRoles.get(String(id))).filter(Boolean).map((group) => group.name || group.id);
	}
	playerAddedHooks.push((side, id) => {
		const key = statKey(id, 0);
		if (void 0 === stats.players[side][key]) stats.players[side][key] = 1;
	});
	/** Filled stat values of the lineup players (Played left out), for the nav. */
	function playerStatsCount() {
		return SIDES.reduce((total, side) => {
			const ids = new Set(idsOf("player", side));
			return total + Object.entries(stats.players[side]).filter(([key, value]) => {
				return ids.has(playerOfKey(key)) && !key.endsWith("-0") && "" !== String(value ?? "").trim();
			}).length;
		}, 0);
	}
	/** Stats with a value on either side. */
	function teamStatsCount() {
		return teamStatList.filter((stat) => ["home", "away"].some((side) => "" !== String(stats.teams[side][stat.id] ?? "").trim())).length;
	}
	function postedStats() {
		const posted = {};
		if (hasPlayerStats) SIDES.forEach((side) => {
			const ids = new Set(idsOf("player", side));
			const rows = Object.fromEntries(Object.entries(stats.players[side]).filter(([key]) => ids.has(playerOfKey(key))));
			posted["_sl_player_stats_" + side] = JSON.stringify(rows);
		});
		SIDES.forEach((side) => {
			posted["_sl_team_stats_" + side] = JSON.stringify(stats.teams[side]);
		});
		return posted;
	}
	// src/vue/admin-game/components/StatsSheet.vue
	var _sfc_main$12 = {
		__name: "StatsSheet",
		props: {
			/** Lineup players ( `{ id, name, position }` ), in lineup order. */
			players: {
				type: Array,
				required: true
			},
			/** Sheet columns; `statId` = the stored stat ID ( 0 = Played ). */
			columns: {
				type: Array,
				required: true
			},
			/** The side's flat stats object ( reactive, posted as JSON ). */
			data: {
				type: Object,
				required: true
			},
			/** Shirt number of a player id. */
			numberOf: {
				type: Function,
				required: true
			},
			/** Row form below this sheet width: 600 = AnWP Sheet's default, 0 = never, a huge number = always. */
			formBelow: {
				type: Number,
				default: 600
			},
			strings: {
				type: Object,
				default: () => ({})
			}
		},
		setup(__props) {
			/**
			* One team's Player Stats sheet in the game editor (0.15.0 5b.5d-2), on AnWP Sheet as FL's PRO game editor
			* (FL `admin-pro-match/components/PlayerStatsSheet.vue`).
			*
			* The flat stats object (`data`, `{ "playerId-statId": value }`) stays the source of truth - it is what the
			* hidden input posts. The sheet is a view of it: rows are rebuilt from the lineup only when the lineup
			* changes, and an edit (or its undo) writes back only the cells whose value differs.
			*/
			const props = __props;
			const rows = (0, vue.shallowRef)([]);
			const rowHeader = (row) => ({
				label: row.name,
				badge: props.numberOf(row._rid)
			});
			const cellValue = (value) => null === value || void 0 === value ? "" : String(value);
			/** Rows from the lineup + the stats object. On lineup changes only: a rebuild resets the sheet's undo. */
			function buildRows() {
				rows.value = props.players.map((player) => {
					const row = {
						_rid: String(player.id),
						_pos: player.position,
						name: player.name
					};
					props.columns.forEach((column) => {
						row[column.name] = cellValue(props.data[statKey(player.id, column.statId)]);
					});
					return row;
				});
			}
			(0, vue.watch)(() => props.players.map((player) => player.id + ":" + player.name + ":" + player.position).join(","), buildRows, { immediate: true });
			/**
			* A stat typed or pasted for a player whose Played box is off ticks it, in the same undo step (owner DAS,
			* session 101): season stats count games played from that flag, and a player with stats did play.
			* Unticking Played afterwards sticks until another stat is typed for him.
			*/
			function derivePlayed(changes, rowsAfter) {
				const played = props.columns.find((column) => 0 === column.statId)?.name;
				const writes = [];
				if (!played) return writes;
				changes.forEach((change) => {
					if (change.col === played || "" === cellValue(change.after).trim() || writes.some((write) => write.rid === change.rid)) return;
					const row = rowsAfter.find((item) => item._rid === change.rid);
					if (row && "1" !== cellValue(row[played]).trim()) writes.push({
						rid: change.rid,
						col: played,
						value: "1"
					});
				});
				return writes;
			}
			/** An edit, paste, clear or undo / redo: the changed cells back into the stats object. */
			function onChange(entry) {
				entry.steps.forEach((step) => {
					if ("cells" !== step.type) return;
					step.changes.forEach((change) => {
						const column = props.columns.find((col) => col.name === change.col);
						if (!column) return;
						const key = statKey(change.rid, column.statId);
						const after = cellValue(change.after);
						if (after !== cellValue(props.data[key])) props.data[key] = after;
					});
				});
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(_sfc_main$13), {
					rows: rows.value,
					"onUpdate:rows": _cache[0] || (_cache[0] = ($event) => rows.value = $event),
					columns: __props.columns,
					"row-header": rowHeader,
					"row-header-width": 220,
					"form-below": __props.formBelow,
					"wrap-headers": "",
					"fixed-rows": "",
					totals: "",
					height: "480px",
					strings: __props.strings,
					derive: derivePlayed,
					onChange
				}, null, 8, [
					"rows",
					"columns",
					"form-below",
					"strings"
				]);
			};
		}
	};
	// src/vue/admin-core/import-tool/sheetStrings.js
	/**
	* AnWP Sheet UI strings in SL's core text domain (0.15.0 Phase 9b.3, after FL D22).
	*
	* The grid ships English fallbacks only (`src/vendor/anwp-sheet/src/vue/strings.js`); this module is the
	* translated set SL passes through the grid's `strings` prop. Keys mirror that file one to one.
	*
	* Translation path: `wp.i18n` (script dependency `wp-i18n`) + `wp_set_script_translations()` on the
	* `sl-admin-core-app` handle. `wp i18n make-pot` reads the calls from the unminified `admin/js/admin-core.js`
	* (it skips `*.min.js`), and WordPress loads the JSON for `admin-core.min.js` under the unminified name.
	* So every call is `i18n.__()` / `i18n._n()` / `i18n._x()` with literal strings and domain.
	*
	* `{name}` placeholders are filled by the grid; plurals are functions of the grid's variables.
	*/
	/**
	* @returns {object} Strings for `<AnwpSheet :strings>` and `<AnwpSheetHelp :strings>`.
	*/
	function getSheetStrings() {
		const i18n = window.wp.i18n;
		const zeroOr = (plural, zero) => (vars) => 0 === vars.count ? zero : plural(vars);
		const pasteAfter = {
			/** translators: Said of pasted rows that start the grid: singular = one row, plural = several. */
			first: ({ count }) => i18n._n("It goes in row 1.", "They start at row 1.", count, "sports-leagues"),
			/** translators: %2$d = the row number the pasted rows go after (singular = one pasted row, plural = several). */
			after: ({ count, row }) => i18n.sprintf(i18n._n("It goes after row %2$d.", "They go after row %2$d.", count, "sports-leagues"), count, row)
		};
		const totalBad = {
			/** translators: %1$s = a player or row name, %2$s = the cell text. */
			sum: ({ row, value }) => i18n.sprintf(i18n.__("%1$s: “%2$s” is not a number, so it is left out of the sum.", "sports-leagues"), row, value),
			/** translators: %1$s = a player or row name, %2$s = the cell text, %3$d = how many other cells aren't numbers (at least 1). */
			sumMore: ({ row, value, more }) => i18n.sprintf(i18n._n("%1$s: “%2$s” and %3$d more cell are not numbers, so they are left out of the sum.", "%1$s: “%2$s” and %3$d more cells are not numbers, so they are left out of the sum.", more, "sports-leagues"), row, value, more),
			/** translators: %1$s = a player or row name, %2$s = the cell text. */
			avg: ({ row, value }) => i18n.sprintf(i18n.__("%1$s: “%2$s” is not a number, so it is left out of the average.", "sports-leagues"), row, value),
			/** translators: %1$s = a player or row name, %2$s = the cell text, %3$d = how many other cells aren't numbers (at least 1). */
			avgMore: ({ row, value, more }) => i18n.sprintf(i18n._n("%1$s: “%2$s” and %3$d more cell are not numbers, so they are left out of the average.", "%1$s: “%2$s” and %3$d more cells are not numbers, so they are left out of the average.", more, "sports-leagues"), row, value, more)
		};
		return {
			gridLabel: i18n.__("Spreadsheet", "sports-leagues"),
			corner: i18n._x("#", "row number column header", "sports-leagues"),
			result: i18n.__("Import result", "sports-leagues"),
			notImported: i18n.__("Not imported", "sports-leagues"),
			queued: i18n.__("Queued", "sports-leagues"),
			states: {
				pending: i18n.__("Not imported", "sports-leagues"),
				processing: i18n.__("Importing", "sports-leagues"),
				created: i18n.__("Created", "sports-leagues"),
				updated: i18n.__("Updated", "sports-leagues"),
				skipped: i18n.__("Skipped", "sports-leagues"),
				error: i18n.__("Error", "sports-leagues"),
				stale: i18n._x("Edited", "import row edited after its result", "sports-leagues")
			},
			flags: {
				/** translators: {column} = a column title. Keep {column} as it is. */
				notNumber: i18n.__("{column} must be a number.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} as it is. */
				notCheckbox: i18n.__("{column} must be yes or no.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} and YYYY-MM-DD as they are. */
				notDate: i18n.__("{column} must be a real date: YYYY-MM-DD.", "sports-leagues"),
				/** translators: {value} = a pasted date, {first} / {second} = the two dates it could be. Keep the {names}. "Dates in my data" is a setting on the same page. */
				ambiguousDate: i18n.__("{value} could be {first} or {second}. Choose the order in “Dates in my data”.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} and HH:MM as they are. */
				notTime: i18n.__("{column} must be a time: HH:MM.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} and MM:SS as they are. */
				notDuration: i18n.__("{column} must be minutes and seconds: MM:SS.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} as it is. */
				required: i18n.__("{column} is required.", "sports-leagues"),
				/** translators: {column} = a column title, {min} = a number. Keep the {names}. */
				belowMin: i18n.__("{column} must be {min} or more.", "sports-leagues"),
				/** translators: {column} = a column title, {max} = a number. Keep the {names}. */
				aboveMax: i18n.__("{column} must be {max} or less.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} as it is. */
				notInList: i18n.__("Not in the {column} list. Kept as typed.", "sports-leagues"),
				/** translators: {column} = a column title. Keep {column} as it is. */
				notInListStrict: i18n.__("Not in the {column} list. Pick one from the list.", "sports-leagues"),
				/** translators: {column} = a column title, {value} = the typed text. Keep the {names}. */
				ambiguousLabel: i18n.__("More than one {column} is called “{value}”. Pick one from the list.", "sports-leagues")
			},
			/** translators: Dropdown list footer: {count} matching options of {total}. Keep the {names}. */
			listCount: i18n.__("{count} of {total}", "sports-leagues"),
			listHint: i18n.__("Enter picks · Esc cancels", "sports-leagues"),
			keepHint: i18n.__("Enter keeps it · Esc cancels", "sports-leagues"),
			/** translators: {column} = a column title, {value} = the typed text. Keep the {names}. */
			noMatch: i18n.__("No {column} matches “{value}”.", "sports-leagues"),
			/** translators: {value} = the typed text. Keep {value} as it is. */
			keep: i18n.__("Keep “{value}”", "sports-leagues"),
			keepNote: i18n.__("The cell stays flagged until it matches the list.", "sports-leagues"),
			prevMonth: i18n.__("Previous month", "sports-leagues"),
			nextMonth: i18n.__("Next month", "sports-leagues"),
			clear: i18n.__("Clear", "sports-leagues"),
			typeDate: i18n.__("Or type YYYY-MM-DD", "sports-leagues"),
			typeDateTime: i18n.__("Or type YYYY-MM-DD HH:MM", "sports-leagues"),
			hour: i18n.__("Hour", "sports-leagues"),
			minute: i18n._x("Min", "minute, short", "sports-leagues"),
			readOnly: i18n.__("Read-only cell", "sports-leagues"),
			/** translators: %d = number of cells. */
			pasted: ({ cells }) => i18n.sprintf(i18n._n("Pasted %d cell", "Pasted %d cells", cells, "sports-leagues"), cells),
			/** translators: %d = number of cells. */
			pasteSkipped: ({ count }) => i18n.sprintf(i18n._n("%d read-only cell skipped", "%d read-only cells skipped", count, "sports-leagues"), count),
			/** translators: %d = number of columns. */
			pasteClipped: ({ count }) => i18n.sprintf(i18n._n("%d column did not fit", "%d columns did not fit", count, "sports-leagues"), count),
			/** translators: %d = number of rows. */
			rowsAdded: ({ count }) => i18n.sprintf(i18n._n("%d row added", "%d rows added", count, "sports-leagues"), count),
			/** translators: %d = number of rows. */
			rowsInserted: ({ count }) => i18n.sprintf(i18n._n("%d row inserted", "%d rows inserted", count, "sports-leagues"), count),
			/** translators: %d = number of rows. */
			rowsDeleted: ({ count }) => i18n.sprintf(i18n._n("%d row deleted", "%d rows deleted", count, "sports-leagues"), count),
			/** translators: %d = number of cells. */
			cleared: ({ cells }) => i18n.sprintf(i18n._n("Cleared %d cell", "Cleared %d cells", cells, "sports-leagues"), cells),
			checked: i18n.__("Checked", "sports-leagues"),
			unchecked: i18n.__("Not checked", "sports-leagues"),
			/** translators: %d = number of cells. */
			checkedCells: ({ cells }) => i18n.sprintf(i18n._n("Checked %d cell", "Checked %d cells", cells, "sports-leagues"), cells),
			/** translators: %d = number of cells. */
			uncheckedCells: ({ cells }) => i18n.sprintf(i18n._n("Unchecked %d cell", "Unchecked %d cells", cells, "sports-leagues"), cells),
			undone: i18n.__("Undone", "sports-leagues"),
			redone: i18n.__("Redone", "sports-leagues"),
			leaveHint: i18n.__("Press Tab to leave the grid", "sports-leagues"),
			/** translators: The read-only row under a statistics sheet that sums its columns. */
			totalLabel: i18n._x("Total", "sheet totals row", "sports-leagues"),
			/** translators: Short tag before a total that is an average, not a sum. */
			totalAvgTag: i18n._x("avg", "average, short tag in the totals row", "sports-leagues"),
			totalSum: i18n.__("Sum of the column. Shown here only, never saved.", "sports-leagues"),
			/** translators: %d = number of rows with a value in the column. */
			totalAvg: ({ count }) => i18n.sprintf(i18n._n("Average of the %d row with a value. Empty cells are left out. Shown here only, never saved.", "Average of the %d rows with a value. Empty cells are left out. Shown here only, never saved.", count, "sports-leagues"), count),
			/** translators: %d = number of players with a value in the column (game player statistics). */
			totalAvgPlayers: ({ count }) => i18n.sprintf(i18n._n("Average of the %d player with a value. Empty cells are left out. Shown here only, never saved.", "Average of the %d players with a value. Empty cells are left out. Shown here only, never saved.", count, "sports-leagues"), count),
			totalNone: i18n.__("No total for this column.", "sports-leagues"),
			totalBadSum: (vars) => vars.more ? totalBad.sumMore(vars) : totalBad.sum(vars),
			totalBadAvg: (vars) => vars.more ? totalBad.avgMore(vars) : totalBad.avg(vars),
			/** translators: {keys} = a key combination such as Ctrl+V. Keep {keys} as it is. */
			pasteBlocked: i18n.__("The browser blocked the clipboard. Press {keys} to paste.", "sports-leagues"),
			menuLabel: i18n.__("Row actions", "sports-leagues"),
			menu: {
				cut: i18n.__("Cut", "sports-leagues"),
				copy: i18n.__("Copy", "sports-leagues"),
				paste: i18n.__("Paste", "sports-leagues"),
				/** translators: %d = number of rows. */
				insertAbove: ({ count }) => i18n.sprintf(i18n._n("Insert %d row above", "Insert %d rows above", count, "sports-leagues"), count),
				/** translators: %d = number of rows. */
				insertBelow: ({ count }) => i18n.sprintf(i18n._n("Insert %d row below", "Insert %d rows below", count, "sports-leagues"), count),
				/** translators: %d = number of rows. */
				deleteRows: ({ count }) => i18n.sprintf(i18n._n("Delete %d row", "Delete %d rows", count, "sports-leagues"), count),
				/** translators: %d = number of rows. */
				clearRows: ({ count }) => i18n.sprintf(i18n._n("Clear %d row", "Clear %d rows", count, "sports-leagues"), count),
				clearCells: i18n.__("Clear cells", "sports-leagues")
			},
			/** translators: {row} = a row number. Keep {row} as it is. */
			resultTitle: i18n.__("Row {row}", "sports-leagues"),
			/** translators: {row} = a row number. Keep {row} as it is. */
			resultLabel: i18n.__("Row {row} import result", "sports-leagues"),
			close: i18n.__("Close", "sports-leagues"),
			goToCell: i18n.__("Go to cell", "sports-leagues"),
			/** translators: %d = number of cells with an error. */
			fixCells: ({ count }) => i18n.sprintf(i18n._n("Fix %d cell", "Fix %d cells", count, "sports-leagues"), count),
			blockedNote: i18n.__("Not imported. Fix these cells and import again.", "sports-leagues"),
			pasteRows: i18n.__("Paste", "sports-leagues"),
			addRow: i18n.__("Add Row", "sports-leagues"),
			cardsHint: zeroOr(
				/** translators: %d = number of rows (phone view: one card per row). */
				({ count }) => i18n.sprintf(i18n._n("%d row · tap it to edit it", "%d rows · tap a row to edit it", count, "sports-leagues"), count),
				i18n.__("No rows yet", "sports-leagues")
			),
			cardsLabel: i18n.__("Rows", "sports-leagues"),
			/** translators: %d = number of problems in a row. */
			problems: ({ count }) => i18n.sprintf(i18n._n("%d problem", "%d problems", count, "sports-leagues"), count),
			/** translators: {row} = a row number, {count} = the number of the last filled row. Keep the {names}. */
			formTitle: i18n.__("Row {row} of {count}", "sports-leagues"),
			previous: i18n.__("Previous", "sports-leagues"),
			next: i18n.__("Next", "sports-leagues"),
			done: i18n.__("Done", "sports-leagues"),
			pasteTitle: i18n.__("Paste Rows", "sports-leagues"),
			pasteIntro: i18n.__("Paste rows copied from a spreadsheet. Columns in this order:", "sports-leagues"),
			pasteBox: i18n.__("Rows to paste", "sports-leagues"),
			/** translators: %d = number of rows. */
			pasteRowCount: ({ count }) => i18n.sprintf(i18n._n("%d row", "%d rows", count, "sports-leagues"), count),
			/** translators: {rows} = "3 rows", {used} / {total} = column counts. Keep the {names}. */
			pasteSummary: i18n.__("{rows}, {used} of {total} columns.", "sports-leagues"),
			pasteAfter: (vars) => 0 === vars.row ? pasteAfter.first(vars) : pasteAfter.after(vars),
			/** translators: %d = number of columns. */
			pasteExtra: ({ count }) => i18n.sprintf(i18n._n("%d extra column is left out.", "%d extra columns are left out.", count, "sports-leagues"), count),
			pasteAdd: zeroOr(
				/** translators: %d = number of rows (a button). */
				({ count }) => i18n.sprintf(i18n._n("Add %d Row", "Add %d Rows", count, "sports-leagues"), count),
				i18n.__("Add Rows", "sports-leagues")
			),
			cancel: i18n.__("Cancel", "sports-leagues"),
			/** translators: {value} = a stored value that isn't one of the options. Keep {value} as it is. */
			notInListOption: i18n.__("{value} (not in list)", "sports-leagues"),
			help: {
				move: i18n.__("Move", "sports-leagues"),
				extend: i18n.__("Select a range", "sports-leagues"),
				edge: i18n.__("Jump to the edge of the data", "sports-leagues"),
				edit: i18n.__("Edit the cell", "sports-leagues"),
				type: i18n.__("Replace the value", "sports-leagues"),
				tab: i18n.__("Next / previous cell", "sports-leagues"),
				cancel: i18n.__("Cancel editing", "sports-leagues"),
				leave: i18n.__("Leave the grid", "sports-leagues"),
				clipboard: i18n.__("Copy / paste", "sports-leagues"),
				undo: i18n.__("Undo / redo", "sports-leagues"),
				fillDown: i18n.__("Fill down", "sports-leagues"),
				picker: i18n.__("Open the list or calendar", "sports-leagues"),
				rows: i18n.__("Insert / delete rows", "sports-leagues"),
				clear: i18n.__("Clear the selection", "sports-leagues"),
				menu: i18n.__("Row actions", "sports-leagues")
			},
			keys: {
				Ctrl: i18n._x("Ctrl", "keyboard key", "sports-leagues"),
				Cmd: i18n._x("Cmd", "keyboard key", "sports-leagues"),
				Alt: i18n._x("Alt", "keyboard key", "sports-leagues"),
				Option: i18n._x("Option", "keyboard key", "sports-leagues"),
				Shift: i18n._x("Shift", "keyboard key", "sports-leagues"),
				Arrows: i18n._x("arrows", "keyboard arrow keys", "sports-leagues"),
				Type: i18n._x("Type", "keyboard help: type any text", "sports-leagues"),
				Enter: i18n._x("Enter", "keyboard key", "sports-leagues"),
				Tab: i18n._x("Tab", "keyboard key", "sports-leagues"),
				Escape: i18n._x("Esc", "keyboard key", "sports-leagues"),
				then: i18n._x("then", "keyboard help: press one key, then another", "sports-leagues"),
				Delete: i18n._x("Delete", "keyboard key", "sports-leagues"),
				RightClick: i18n.__("Right-click", "sports-leagues")
			}
		};
	}
	// src/vue/admin-game/components/GamePlayerStats.vue
	var _hoisted_1$11 = { class: "sl-te-card sl-ge-ps" };
	var _hoisted_2$10 = { class: "sl-te-ch" };
	var _hoisted_3$9 = { class: "sl-te-ci" };
	var _hoisted_4$8 = { class: "sl-te-cc" };
	var _hoisted_5$8 = [
		"aria-label",
		"title",
		"aria-expanded"
	];
	var _hoisted_6$8 = {
		key: 0,
		class: "sl-ge-ps-dot",
		"aria-hidden": "true"
	};
	var _hoisted_7$8 = ["aria-label"];
	var _hoisted_8$8 = { class: "sl-te-f" };
	var _hoisted_9$8 = {
		class: "sl-te-lab",
		for: "sl-ge-ps-sort"
	};
	var _hoisted_10$8 = { value: "saved" };
	var _hoisted_11$7 = { value: "number" };
	var _hoisted_12$7 = { class: "sl-te-f" };
	var _hoisted_13$7 = {
		id: "sl-ge-ps-view-l",
		class: "sl-te-lab"
	};
	var _hoisted_14$7 = {
		class: "sl-tgc sl-te-tgc",
		role: "radiogroup",
		"aria-labelledby": "sl-ge-ps-view-l"
	};
	var _hoisted_15$7 = ["data-label"];
	var _hoisted_16$7 = ["value"];
	var _hoisted_17$6 = { class: "sl-te-hint" };
	var _hoisted_18$6 = {
		key: 0,
		class: "sl-te-cb"
	};
	var _hoisted_19$5 = { class: "sl-ge-qa-note" };
	var _hoisted_20$5 = ["href"];
	var _hoisted_21$5 = { class: "sl-ge-tch" };
	var _hoisted_22$4 = ["src"];
	var _hoisted_23$4 = { class: "sl-ge-tch-n" };
	var _hoisted_24$3 = { class: "sl-ge-tch-c" };
	var _hoisted_25$3 = {
		key: 0,
		class: "sl-ge-qa-note"
	};
	var _hoisted_26$3 = { class: "sl-te-cf" };
	var _hoisted_27$3 = { class: "sl-te-cf-r" };
	var _hoisted_28$3 = ["href"];
	var NO_FORM = "sl-ge-ps-noform";
	var VIEW_KEY = "sl-ge-ps-view";
	var _sfc_main$11 = {
		__name: "GamePlayerStats",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			const props = __props;
			const teams = {
				home: payload.teams?.home || { title: "" },
				away: payload.teams?.away || { title: "" }
			};
			const order = ["home", "away"];
			const setupUrl = payload.urls?.statsSetup || payload.urls?.sportSetup || "";
			const sortMode = (0, vue.ref)("saved");
			const toolsEl = (0, vue.ref)(null);
			const cogBtn = (0, vue.ref)(null);
			const teamEls = (0, vue.ref)([]);
			const toolsOpen = (0, vue.ref)(false);
			const teamW = (0, vue.ref)(0);
			const readView = () => {
				try {
					return window.localStorage.getItem(VIEW_KEY) || "";
				} catch (e) {
					return "";
				}
			};
			const picked = (0, vue.ref)(["sheet", "form"].includes(readView()) ? readView() : "");
			const viewOptions = [{
				value: "sheet",
				label: props.s.psViewSheet
			}, {
				value: "form",
				label: props.s.psViewForm
			}];
			const autoView = (0, vue.computed)(() => teamW.value && teamW.value < 600 ? "form" : "sheet");
			const view = (0, vue.computed)({
				get: () => picked.value || autoView.value,
				set: (value) => {
					picked.value = value;
					try {
						window.localStorage.setItem(VIEW_KEY, value);
					} catch (e) {}
				}
			});
			const formBelow = (0, vue.computed)(() => ({
				sheet: 0,
				form: 1e5
			})[picked.value] ?? 600);
			const changed = (0, vue.computed)(() => "number" === sortMode.value || "" !== picked.value && picked.value !== autoView.value);
			function onOutside(event) {
				if (toolsOpen.value && !toolsEl.value?.contains(event.target)) toolsOpen.value = false;
			}
			function onEscape(event) {
				if ("Escape" === event.key && toolsOpen.value) {
					toolsOpen.value = false;
					cogBtn.value?.focus();
				}
			}
			let teamObserver = null;
			(0, vue.onMounted)(() => {
				document.addEventListener("pointerdown", onOutside);
				document.addEventListener("keydown", onEscape);
				if (teamEls.value[0] && window.ResizeObserver) {
					teamObserver = new ResizeObserver(([entry]) => {
						teamW.value = Math.round(entry.contentRect.width);
					});
					teamObserver.observe(teamEls.value[0]);
				}
			});
			(0, vue.onBeforeUnmount)(() => {
				document.removeEventListener("pointerdown", onOutside);
				document.removeEventListener("keydown", onEscape);
				teamObserver?.disconnect();
			});
			function byNumber(side) {
				const num = (player) => String(numberOf(side, player.id)).trim();
				return (a, b) => ("" === num(a)) - ("" === num(b)) || (parseInt(num(a), 10) || 0) - (parseInt(num(b), 10) || 0);
			}
			const players = (0, vue.computed)(() => Object.fromEntries(SIDES.map((side) => {
				const list = statPlayers(side);
				return [side, "number" === sortMode.value ? [...list].sort(byNumber(side)) : list];
			})));
			/**
			* Played (stat 0, a checkbox) + the Sport Setup stats: `simple` -> number (`1,5` saved as `1.5`, text flagged
			* red), `time` -> duration (`84` -> `84:00`; the grid totals no duration). A stat outside the player's position
			* groups is read-only (owner pick, session 101) - see statAllowed() for when that is.
			*/
			const columns = (0, vue.computed)(() => [{
				name: "c0",
				statId: 0,
				title: props.s.played,
				type: "checkbox",
				width: 72
			}, ...statColumns.map((column) => {
				const duration = "time" === column.type;
				const name = column.name || column.abbr || String(column.id);
				const abbr = String(column.abbr || "").trim();
				const hint = [abbr ? name : "", duration ? props.s.timeHint("32:14") : ""].filter(Boolean).join(" - ");
				return {
					name: "c" + column.id,
					statId: column.id,
					title: (abbr || name).replace(/([a-z])([A-Z])/g, "$1​$2"),
					type: duration ? "duration" : "number",
					total: "sum",
					digits: Number(column.digits) || 0,
					width: duration ? 80 : 72,
					...hint ? { hint } : {},
					readOnly: (row) => !statAllowed(row._pos, column),
					readOnlyMessage: (row) => props.s.offPosition(positionLabel(row._pos), column.name || column.abbr || "", statGroupNames(column).join(", "))
				};
			})]);
			const baseSheetStrings = getSheetStrings();
			const sheetStrings = Object.fromEntries(SIDES.map((side) => [side, {
				...baseSheetStrings,
				corner: props.s.player,
				totalAvg: baseSheetStrings.totalAvgPlayers,
				gridLabel: props.s.statsGrid(teams[side].title, props.s.playerStats)
			}]));
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$11, [
					(0, vue.createElementVNode)("div", _hoisted_2$10, [
						(0, vue.createElementVNode)("span", _hoisted_3$9, [(0, vue.createVNode)(_sfc_main$32, {
							name: "stats",
							size: 20
						})]),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.playerStats), 1),
						(0, vue.createElementVNode)("span", _hoisted_4$8, (0, vue.toDisplayString)((0, vue.unref)(playerStatsCount)() || ""), 1),
						(0, vue.unref)(statColumns).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 0,
							ref_key: "toolsEl",
							ref: toolsEl,
							class: "sl-te-ch-a sl-ge-ps-tools"
						}, [(0, vue.createElementVNode)("button", {
							ref_key: "cogBtn",
							ref: cogBtn,
							type: "button",
							class: "sl-te-ib sl-ge-ps-cog",
							"aria-label": changed.value ? __props.s.psSettingsSet : __props.s.psSettings,
							title: changed.value ? __props.s.psSettingsSet : __props.s.psSettings,
							"aria-expanded": toolsOpen.value ? "true" : "false",
							"aria-controls": "sl-ge-ps-pop",
							onClick: _cache[0] || (_cache[0] = ($event) => toolsOpen.value = !toolsOpen.value)
						}, [_cache[3] || (_cache[3] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-admin-generic",
							"aria-hidden": "true"
						}, null, -1)), changed.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_6$8)) : (0, vue.createCommentVNode)("", true)], 8, _hoisted_5$8), toolsOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: 0,
							id: "sl-ge-ps-pop",
							class: "sl-te-pop is-ps",
							role: "dialog",
							"data-sl-te-pop": "",
							"aria-label": __props.s.psSettings
						}, [(0, vue.createElementVNode)("div", _hoisted_8$8, [(0, vue.createElementVNode)("label", _hoisted_9$8, (0, vue.toDisplayString)(__props.s.rowOrder), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
							id: "sl-ge-ps-sort",
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => sortMode.value = $event),
							form: NO_FORM
						}, [(0, vue.createElementVNode)("option", _hoisted_10$8, (0, vue.toDisplayString)(__props.s.sortSaved), 1), (0, vue.createElementVNode)("option", _hoisted_11$7, (0, vue.toDisplayString)(__props.s.sortNumber), 1)], 512), [[vue.vModelSelect, sortMode.value]])]), (0, vue.createElementVNode)("div", _hoisted_12$7, [
							(0, vue.createElementVNode)("span", _hoisted_13$7, (0, vue.toDisplayString)(__props.s.psView), 1),
							(0, vue.createElementVNode)("div", _hoisted_14$7, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(viewOptions, (option) => {
								return (0, vue.createElementVNode)("label", {
									key: option.value,
									class: "sl-tgc__plain",
									"data-label": option.label
								}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => view.value = $event),
									type: "radio",
									name: "sl-ge-ps-view",
									value: option.value,
									form: NO_FORM
								}, null, 8, _hoisted_16$7), [[vue.vModelRadio, view.value]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)], 8, _hoisted_15$7);
							}), 64))]),
							(0, vue.createElementVNode)("span", _hoisted_17$6, (0, vue.toDisplayString)(__props.s.psViewHint), 1)
						])], 8, _hoisted_7$8)) : (0, vue.createCommentVNode)("", true)], 512)) : (0, vue.createCommentVNode)("", true)
					]),
					!(0, vue.unref)(statColumns).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_18$6, [(0, vue.createElementVNode)("p", _hoisted_19$5, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noStatColumns) + " ", 1), (0, vue.createElementVNode)("a", {
						href: (0, vue.unref)(setupUrl),
						target: "_blank"
					}, (0, vue.toDisplayString)(__props.s.statsSetup), 9, _hoisted_20$5)])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, (0, vue.renderList)(order, (side) => {
						return (0, vue.createElementVNode)("div", {
							key: side,
							ref_for: true,
							ref_key: "teamEls",
							ref: teamEls,
							class: "sl-te-cb sl-ge-ps-team"
						}, [(0, vue.createElementVNode)("div", _hoisted_21$5, [
							teams[side].logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: teams[side].logo,
								alt: ""
							}, null, 8, _hoisted_22$4)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("span", _hoisted_23$4, (0, vue.toDisplayString)(teams[side].title), 1),
							(0, vue.createElementVNode)("span", _hoisted_24$3, (0, vue.toDisplayString)(__props.s.playersCount(players.value[side].length)), 1)
						]), !players.value[side].length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_25$3, (0, vue.toDisplayString)(__props.s.noStatPlayers(teams[side].title)), 1)) : ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$12, {
							key: 1,
							players: players.value[side],
							columns: columns.value,
							data: (0, vue.unref)(stats).players[side],
							"number-of": (id) => (0, vue.unref)(numberOf)(side, id),
							"form-below": formBelow.value,
							strings: (0, vue.unref)(sheetStrings)[side]
						}, null, 8, [
							"players",
							"columns",
							"data",
							"number-of",
							"form-below",
							"strings"
						]))]);
					}), 64)),
					(0, vue.createElementVNode)("div", _hoisted_26$3, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.footPlayerStats), 1), (0, vue.createElementVNode)("span", _hoisted_27$3, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.statsColumns) + " ", 1), (0, vue.createElementVNode)("a", {
						href: (0, vue.unref)(setupUrl),
						target: "_blank"
					}, (0, vue.toDisplayString)(__props.s.statsSetup), 9, _hoisted_28$3)])])
				]);
			};
		}
	};
	// src/vue/admin-game/components/GameTeamStats.vue
	var _hoisted_1$10 = { class: "sl-te-card sl-ge-ts" };
	var _hoisted_2$9 = { class: "sl-te-ch" };
	var _hoisted_3$8 = { class: "sl-te-ci" };
	var _hoisted_4$7 = { class: "sl-te-cc" };
	var _hoisted_5$7 = {
		key: 0,
		class: "sl-te-cb sl-ge-qa-note"
	};
	var _hoisted_6$7 = ["href"];
	var _hoisted_7$7 = {
		key: 1,
		class: "sl-ge-h2h-list"
	};
	var _hoisted_8$7 = { class: "sl-ge-h2h-head" };
	var _hoisted_9$7 = ["src"];
	var _hoisted_10$7 = ["src"];
	var _hoisted_11$6 = [
		"onUpdate:modelValue",
		"aria-label",
		"onKeydown"
	];
	var _hoisted_12$6 = { class: "sl-ge-h2h-n" };
	var _hoisted_13$6 = [
		"onUpdate:modelValue",
		"aria-label",
		"onKeydown"
	];
	var _hoisted_14$6 = {
		key: 0,
		class: "sl-ge-h2h-more"
	};
	var _hoisted_15$6 = ["aria-expanded"];
	var _hoisted_16$6 = { class: "sl-te-cf" };
	var _hoisted_17$5 = { class: "sl-te-cf-r" };
	var _hoisted_18$5 = ["href"];
	var EMPTY_SHOWN = 12;
	var _sfc_main$10 = {
		__name: "GameTeamStats",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			const teams = {
				home: payload.teams?.home || { title: "" },
				away: payload.teams?.away || { title: "" }
			};
			const setupUrl = payload.urls?.statsSetup || payload.urls?.sportSetup || "";
			/** Empty stats shown before "Show N More" (owner default, session 94). */
			const isFilled = (stat) => ["home", "away"].some((side) => "" !== String(stats.teams[side][stat.id] ?? "").trim());
			const shownIds = (() => {
				const ids = /* @__PURE__ */ new Set();
				let empty = 0;
				teamStatList.forEach((stat) => {
					if (isFilled(stat) || empty++ < EMPTY_SHOWN) ids.add(String(stat.id));
				});
				return ids;
			})();
			const expanded = (0, vue.ref)(false);
			const visible = (0, vue.computed)(() => expanded.value ? teamStatList : teamStatList.filter((stat) => shownIds.has(String(stat.id))));
			const hiddenCount = (0, vue.computed)(() => teamStatList.length - shownIds.size);
			const NUMBER = /^\s*-?\d+(?:[.,]\d+)?\s*%?\s*$/;
			/** The bar tracks show once either side holds a number (owner DAS, session 101: empty rows were all grey). */
			function hasNumber(stat) {
				return ["home", "away"].some((side) => NUMBER.test(String(stats.teams[side][stat.id] ?? "")));
			}
			/** A side's share of the two values, when both are numbers ("54%" and "1,5" count); else 0 (no bar). */
			function share(stat, side) {
				const home = String(stats.teams.home[stat.id] ?? "");
				const away = String(stats.teams.away[stat.id] ?? "");
				if (!NUMBER.test(home) || !NUMBER.test(away)) return 0;
				const toNumber = (value) => Math.max(0, parseFloat(value.replace(",", ".")) || 0);
				const total = toNumber(home) + toNumber(away);
				return total ? Math.round(toNumber("home" === side ? home : away) / total * 100) : 0;
			}
			/** The bar in the team's colour (Team › Main colour); the stylesheet's neutral fill without one. */
			function barColor(side) {
				const color = String(teams[side].color || "");
				return /^#[0-9a-f]{3,8}$/i.test(color) ? { "--sl-ge-h2h-bar": color } : {};
			}
			/** Enter moves to the next input (home, away, next row) and never submits the post form. */
			function nextInput(event) {
				const inputs = Array.from(event.target.closest(".sl-ge-h2h-list").querySelectorAll("input"));
				inputs[inputs.indexOf(event.target) + 1]?.focus();
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$10, [
					(0, vue.createElementVNode)("div", _hoisted_2$9, [
						(0, vue.createElementVNode)("span", _hoisted_3$8, [(0, vue.createVNode)(_sfc_main$32, {
							name: "team",
							size: 20
						})]),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.teamStats), 1),
						(0, vue.createElementVNode)("span", _hoisted_4$7, (0, vue.toDisplayString)((0, vue.unref)(teamStatsCount)() || ""), 1)
					]),
					!(0, vue.unref)(teamStatList).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_5$7, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noTeamStats) + " ", 1), (0, vue.createElementVNode)("a", {
						href: (0, vue.unref)(setupUrl),
						target: "_blank"
					}, (0, vue.toDisplayString)(__props.s.statsSetup), 9, _hoisted_6$7)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_7$7, [
						(0, vue.createElementVNode)("div", _hoisted_8$7, [(0, vue.createElementVNode)("div", null, [teams.home.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: teams.home.logo,
							alt: ""
						}, null, 8, _hoisted_9$7)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(teams.home.title), 1)]), (0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(teams.away.title), 1), teams.away.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: teams.away.logo,
							alt: ""
						}, null, 8, _hoisted_10$7)) : (0, vue.createCommentVNode)("", true)])]),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(visible.value, (stat) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: stat.id,
								class: "sl-ge-h2h"
							}, [
								(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									"onUpdate:modelValue": ($event) => (0, vue.unref)(stats).teams.home[stat.id] = $event,
									type: "text",
									"aria-label": __props.s.teamStatLabel(teams.home.title, stat.name),
									onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(nextInput, ["prevent"]), ["enter"])
								}, null, 40, _hoisted_11$6), [[vue.vModelText, (0, vue.unref)(stats).teams.home[stat.id]]]),
								(0, vue.createElementVNode)("div", {
									class: (0, vue.normalizeClass)([
										"sl-ge-h2h-bar",
										"is-home",
										{ "is-off": !hasNumber(stat) }
									]),
									style: (0, vue.normalizeStyle)(barColor("home")),
									"aria-hidden": "true"
								}, [(0, vue.createElementVNode)("i", { style: (0, vue.normalizeStyle)({ width: share(stat, "home") + "%" }) }, null, 4)], 6),
								(0, vue.createElementVNode)("div", _hoisted_12$6, (0, vue.toDisplayString)(stat.name), 1),
								(0, vue.createElementVNode)("div", {
									class: (0, vue.normalizeClass)([
										"sl-ge-h2h-bar",
										"is-away",
										{ "is-off": !hasNumber(stat) }
									]),
									style: (0, vue.normalizeStyle)(barColor("away")),
									"aria-hidden": "true"
								}, [(0, vue.createElementVNode)("i", { style: (0, vue.normalizeStyle)({ width: share(stat, "away") + "%" }) }, null, 4)], 6),
								(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									"onUpdate:modelValue": ($event) => (0, vue.unref)(stats).teams.away[stat.id] = $event,
									type: "text",
									"aria-label": __props.s.teamStatLabel(teams.away.title, stat.name),
									onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(nextInput, ["prevent"]), ["enter"])
								}, null, 40, _hoisted_13$6), [[vue.vModelText, (0, vue.unref)(stats).teams.away[stat.id]]])
							]);
						}), 128)),
						hiddenCount.value || expanded.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_14$6, [(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-compact",
							"aria-expanded": expanded.value ? "true" : "false",
							onClick: _cache[0] || (_cache[0] = ($event) => expanded.value = !expanded.value)
						}, (0, vue.toDisplayString)(expanded.value ? __props.s.showFewerStats : __props.s.showMoreStats(hiddenCount.value)), 9, _hoisted_15$6)])) : (0, vue.createCommentVNode)("", true)
					])),
					(0, vue.createElementVNode)("div", _hoisted_16$6, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.footTeamStats), 1), (0, vue.createElementVNode)("span", _hoisted_17$5, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.teamStatsSetup) + " ", 1), (0, vue.createElementVNode)("a", {
						href: (0, vue.unref)(setupUrl),
						target: "_blank"
					}, (0, vue.toDisplayString)(__props.s.statsSetup), 9, _hoisted_18$5)])])
				]);
			};
		}
	};
	// src/vue/components/WpEditor.vue
	var _hoisted_1$9 = [
		"id",
		"name",
		"rows",
		"value"
	];
	var _sfc_main$9 = {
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
				}, null, 8, _hoisted_1$9);
			};
		}
	};
	// src/vue/components/SlTabs.vue
	var _hoisted_1$8 = { class: "sl-tabs__bar" };
	var _hoisted_2$8 = {
		key: 0,
		class: "sl-tabs__head"
	};
	var _hoisted_3$7 = { class: "sl-tabs__scroll" };
	var _hoisted_4$6 = ["aria-label"];
	var _hoisted_5$6 = ["aria-label"];
	var _hoisted_6$6 = [
		"id",
		"aria-selected",
		"aria-controls",
		"tabindex",
		"onClick"
	];
	var _hoisted_7$6 = ["data-label"];
	var _hoisted_8$6 = {
		key: 0,
		class: "sl-tabs__count"
	};
	var _hoisted_9$6 = ["aria-label"];
	var _hoisted_10$6 = ["id", "aria-labelledby"];
	var _sfc_main$8 = {
		__name: "SlTabs",
		props: {
			modelValue: {
				type: String,
				required: true
			},
			tabs: {
				type: Array,
				required: true
			},
			label: {
				type: String,
				default: ""
			}
		},
		emits: ["update:modelValue"],
		setup(__props, { emit: __emit }) {
			/**
			* Section tabs: `v-model` = the open tab's key, `tabs` = [ { key, label, count } ] (count shows only when set),
			* one slot per key for its panel, optional `head` slot for the card title.
			*
			* Keyboard (WAI-ARIA tabs, opens on focus): one Tab stop for the row, ← → move, Home / End jump.
			*/
			const i18n = window.wp.i18n;
			const scrollLeftLabel = i18n.__("Scroll tabs left", "sports-leagues");
			const scrollRightLabel = i18n.__("Scroll tabs right", "sports-leagues");
			const props = __props;
			const emit = __emit;
			const idBase = "sl-tabs-" + (0, vue.useId)();
			const list = (0, vue.ref)(null);
			function pick(key) {
				emit("update:modelValue", key);
			}
			function onKey(event) {
				const keys = props.tabs.map((tab) => tab.key);
				const at = keys.indexOf(props.modelValue);
				const next = {
					ArrowRight: at + 1,
					ArrowLeft: at - 1,
					Home: 0,
					End: keys.length - 1
				}[event.key];
				if (void 0 === next || !keys.length) return;
				event.preventDefault();
				const key = keys[(next + keys.length) % keys.length];
				pick(key);
				(0, vue.nextTick)(() => document.getElementById(idBase + "-tab-" + key)?.focus());
			}
			(0, vue.watch)(() => props.modelValue, (key) => {
				(0, vue.nextTick)(() => {
					const tab = document.getElementById(idBase + "-tab-" + key);
					if (tab && list.value && list.value.scrollWidth > list.value.clientWidth) list.value.scrollTo({
						left: tab.offsetLeft - 40,
						behavior: "smooth"
					});
				});
			});
			const canLeft = (0, vue.ref)(false);
			const canRight = (0, vue.ref)(false);
			function updateArrows() {
				const el = list.value;
				if (!el) return;
				canLeft.value = el.scrollLeft > 1;
				canRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
			}
			function scrollRow(direction) {
				list.value?.scrollBy({
					left: direction * Math.round(list.value.clientWidth * .66),
					behavior: "smooth"
				});
			}
			let resizeObserver = null;
			(0, vue.onMounted)(() => {
				updateArrows();
				if (window.ResizeObserver && list.value) {
					resizeObserver = new ResizeObserver(updateArrows);
					resizeObserver.observe(list.value);
				}
			});
			(0, vue.onBeforeUnmount)(() => resizeObserver?.disconnect());
			(0, vue.watch)(() => props.tabs, () => (0, vue.nextTick)(updateArrows), { deep: true });
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", { class: (0, vue.normalizeClass)(["sl-tabs", { "sl-tabs--head": !!_ctx.$slots.head }]) }, [(0, vue.createElementVNode)("div", _hoisted_1$8, [_ctx.$slots.head ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_2$8, [(0, vue.renderSlot)(_ctx.$slots, "head")])) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("div", _hoisted_3$7, [
					(0, vue.withDirectives)((0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-tabs__arrow is-left",
						tabindex: "-1",
						"aria-label": (0, vue.unref)(scrollLeftLabel),
						onClick: _cache[0] || (_cache[0] = ($event) => scrollRow(-1))
					}, [..._cache[2] || (_cache[2] = [(0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-arrow-left-alt2",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_4$6), [[vue.vShow, canLeft.value]]),
					(0, vue.createElementVNode)("div", {
						ref_key: "list",
						ref: list,
						class: "sl-tabs__list",
						role: "tablist",
						"aria-label": __props.label,
						onScrollPassive: updateArrows
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.tabs, (tab) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							id: idBase + "-tab-" + tab.key,
							key: tab.key,
							type: "button",
							role: "tab",
							class: "sl-tabs__tab",
							"aria-selected": __props.modelValue === tab.key ? "true" : "false",
							"aria-controls": idBase + "-panel-" + tab.key,
							tabindex: __props.modelValue === tab.key ? 0 : -1,
							onClick: ($event) => pick(tab.key),
							onKeydown: onKey
						}, [(0, vue.createElementVNode)("span", {
							class: "sl-tabs__label",
							"data-label": tab.label
						}, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(tab.label), 1)], 8, _hoisted_7$6), tab.count ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_8$6, (0, vue.toDisplayString)(tab.count), 1)) : (0, vue.createCommentVNode)("", true)], 40, _hoisted_6$6);
					}), 128))], 40, _hoisted_5$6),
					(0, vue.withDirectives)((0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-tabs__arrow is-right",
						tabindex: "-1",
						"aria-label": (0, vue.unref)(scrollRightLabel),
						onClick: _cache[1] || (_cache[1] = ($event) => scrollRow(1))
					}, [..._cache[3] || (_cache[3] = [(0, vue.createElementVNode)("span", {
						class: "dashicons dashicons-arrow-right-alt2",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_9$6), [[vue.vShow, canRight.value]])
				])]), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.tabs, (tab) => {
					return (0, vue.withDirectives)(((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
						id: idBase + "-panel-" + tab.key,
						key: tab.key,
						class: "sl-tabs__panel",
						role: "tabpanel",
						"aria-labelledby": idBase + "-tab-" + tab.key,
						tabindex: "0"
					}, [(0, vue.renderSlot)(_ctx.$slots, tab.key)], 8, _hoisted_10$6)), [[vue.vShow, __props.modelValue === tab.key]]);
				}), 128))], 2);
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
	var _hoisted_1$7 = ["src"];
	var _hoisted_2$7 = ["aria-label", "onClick"];
	var _sfc_main$7 = {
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
						}, null, 8, _hoisted_1$7), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "sl-te-ib is-del sl-te-galx",
							"aria-label": __props.s.removeImage(index + 1),
							onClick: ($event) => images.value.splice(index, 1)
						}, [..._cache[1] || (_cache[1] = [(0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-no-alt",
							"aria-hidden": "true"
						}, null, -1)])], 8, _hoisted_2$7)]);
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
	// src/vue/admin-game/media.js
	/**
	* Game editor Text and Media (board 7, 0.15.0 Phase 5b.5e-1): the card that replaced the CMB2 box.
	*
	* Posts under the names the CMB2 box used, which get_posted_game_data() reads: `_sl_video_*`,
	* `_sl_gallery_notes`, `_sl_gallery[id] = url` and `_sl_additional_videos[i][key]` (an empty list posts
	* `''`, as it has no inputs). Summary + Extra Content post from their own WP editor textareas
	* (`_sl_summary`, `_sl_bottom_content`). Values are kept as stored, so an untouched Save posts what it read
	* (the writer skips unchanged text). The featured image is WP's own `_thumbnail_id` input.
	*/
	var stored = payload.media || {};
	var str = (value) => null === value || void 0 === value ? "" : String(value);
	var nextKey = 1;
	/**
	* A video row with a client-only `key` (drag, list) that is never posted.
	*
	* @param {object} row Stored row.
	* @returns {object}
	*/
	function videoRow(row = {}) {
		return {
			key: nextKey++,
			video_source: str(row.video_source),
			video_id: str(row.video_id),
			video_media_url: str(row.video_media_url),
			video_media_url_id: str(row.video_media_url_id),
			video_info: str(row.video_info)
		};
	}
	var featured = payload.post?.featuredImage || {};
	var media = (0, vue.reactive)({
		videoSource: str(stored.videoSource),
		videoId: str(stored.videoId),
		videoMediaUrl: str(stored.videoMediaUrl),
		videoMediaUrlId: stored.videoMediaUrlId ? String(stored.videoMediaUrlId) : "",
		videoInfo: str(stored.videoInfo),
		additionalVideos: (stored.additionalVideos || []).filter((row) => row && "object" === typeof row).map(videoRow),
		gallery: (stored.gallery || []).filter((image) => image?.id).map((image) => ({
			id: Number(image.id),
			url: str(image.url)
		})),
		galleryNotes: str(stored.galleryNotes),
		featured: {
			id: Number(featured.id) || 0,
			url: str(featured.url)
		},
		hasSummary: "" !== str(stored.summary).trim(),
		hasBottom: "" !== str(stored.bottomContent).trim()
	});
	/** Starting text of the two WP editors (their textareas post themselves). */
	var startText = {
		summary: str(stored.summary),
		bottomContent: str(stored.bottomContent)
	};
	/**
	* The file name of a URL (a Media Library video row's second line).
	*
	* @param {string} url Attachment URL.
	* @returns {string}
	*/
	function fileName(url) {
		return str(url).split(/[?#]/)[0].split("/").pop() || "";
	}
	/** Main video set: a source with an ID or a file. */
	function hasMainVideo() {
		return !!media.videoSource && !!("site" === media.videoSource ? media.videoMediaUrl : media.videoId);
	}
	/** Videos for the Video tab count: the main one + the rows. */
	function videoCount() {
		return (hasMainVideo() ? 1 : 0) + media.additionalVideos.length;
	}
	/** Text and Media holds something (nav "Filled in"). */
	function mediaFilled() {
		return media.hasSummary || media.hasBottom || videoCount() > 0 || media.gallery.length > 0 || !!media.featured.id;
	}
	/**
	* What the card posts besides the two editor textareas.
	*
	* @returns {object} Field name => value.
	*/
	function postedMedia() {
		const fields = {
			_sl_video_source: media.videoSource,
			_sl_video_id: media.videoId,
			_sl_video_media_url: media.videoMediaUrl,
			_sl_video_media_url_id: media.videoMediaUrlId,
			_sl_video_info: media.videoInfo,
			_sl_gallery_notes: media.galleryNotes
		};
		if (media.gallery.length) media.gallery.forEach((image) => {
			fields["_sl_gallery[" + image.id + "]"] = image.url;
		});
		else fields._sl_gallery = "";
		if (media.additionalVideos.length) media.additionalVideos.forEach((row, index) => {
			[
				"video_source",
				"video_id",
				"video_media_url",
				"video_media_url_id",
				"video_info"
			].forEach((key) => {
				fields["_sl_additional_videos[" + index + "][" + key + "]"] = row[key];
			});
		});
		else fields._sl_additional_videos = "";
		return fields;
	}
	(0, vue.watch)(() => media.featured.id, (id) => {
		const input = document.getElementById("_thumbnail_id");
		if (input) input.value = id ? String(id) : "-1";
	});
	// src/vue/admin-game/components/VideoDialog.vue
	var _hoisted_1$6 = { class: "sl-te-fields" };
	var _hoisted_2$6 = { class: "sl-te-f" };
	var _hoisted_3$6 = ["id"];
	var _hoisted_4$5 = ["aria-labelledby"];
	var _hoisted_5$5 = ["data-label"];
	var _hoisted_6$5 = ["name", "value"];
	var _hoisted_7$5 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_8$5 = { class: "sl-te-lab" };
	var _hoisted_9$5 = { class: "sl-ge-vfile" };
	var _hoisted_10$5 = {
		key: 0,
		class: "sl-ge-vfile-n"
	};
	var _hoisted_11$5 = {
		key: 1,
		class: "sl-te-f"
	};
	var _hoisted_12$5 = ["for"];
	var _hoisted_13$5 = ["id", "onKeydown"];
	var _hoisted_14$5 = { class: "sl-te-f" };
	var _hoisted_15$5 = ["for"];
	var _hoisted_16$5 = ["id", "onKeydown"];
	var _sfc_main$6 = {
		__name: "VideoDialog",
		props: {
			s: {
				type: Object,
				required: true
			},
			open: {
				type: Boolean,
				default: false
			},
			video: {
				type: Object,
				default: null
			},
			sources: {
				type: Array,
				required: true
			},
			idLabel: {
				type: Function,
				required: true
			}
		},
		emits: [
			"close",
			"save",
			"delete"
		],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const idBase = "sl-ge-vd-" + (0, vue.useId)();
			const blank = () => ({
				video_source: "youtube",
				video_id: "",
				video_media_url: "",
				video_media_url_id: "",
				video_info: ""
			});
			const form = (0, vue.reactive)(blank());
			(0, vue.watch)(() => props.open, (isOpen) => {
				if (isOpen) Object.assign(form, blank(), props.video ? { ...props.video } : {});
			});
			const fileFrame = {};
			function pickFile() {
				openImagePicker({
					title: props.s.chooseVideo,
					button: props.s.select,
					type: "video",
					cache: fileFrame
				}, ([file]) => {
					form.video_media_url = file.url;
					form.video_media_url_id = String(file.id);
				});
			}
			function submit() {
				emit("save", { ...form });
				emit("close");
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$27, {
					class: "sl-ge-dlg sl-ge-vdlg",
					open: __props.open,
					title: __props.video ? __props.s.editVideo : __props.s.addVideoTitle,
					"close-label": __props.s.close,
					onClose: _cache[6] || (_cache[6] = ($event) => _ctx.$emit("close"))
				}, {
					foot: (0, vue.withCtx)(() => [
						__props.video ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
							key: 0,
							type: "button",
							class: "button button-link button-link-delete sl-ge-evd-del",
							onClick: _cache[4] || (_cache[4] = ($event) => {
								_ctx.$emit("delete", __props.video);
								_ctx.$emit("close");
							})
						}, (0, vue.toDisplayString)(__props.s.removeVideo), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: _cache[5] || (_cache[5] = ($event) => _ctx.$emit("close"))
						}, (0, vue.toDisplayString)(__props.s.cancel), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							onClick: submit
						}, (0, vue.toDisplayString)(__props.video ? __props.s.saveVideo : __props.s.addVideo), 1)
					]),
					default: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_1$6, [
						(0, vue.createElementVNode)("div", _hoisted_2$6, [(0, vue.createElementVNode)("span", {
							id: idBase + "-src-l",
							class: "sl-te-lab"
						}, (0, vue.toDisplayString)(__props.s.videoSource), 9, _hoisted_3$6), (0, vue.createElementVNode)("div", {
							class: "sl-tgc sl-te-tgc",
							role: "radiogroup",
							"aria-labelledby": idBase + "-src-l"
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(__props.sources, (option) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
								key: option.value,
								class: "sl-tgc__plain",
								"data-label": option.label
							}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.video_source = $event),
								type: "radio",
								name: idBase + "-src",
								value: option.value
							}, null, 8, _hoisted_6$5), [[vue.vModelRadio, form.video_source]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)], 8, _hoisted_5$5);
						}), 128))], 8, _hoisted_4$5)]),
						"site" === form.video_source ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_7$5, [(0, vue.createElementVNode)("span", _hoisted_8$5, (0, vue.toDisplayString)(__props.s.videoFile), 1), (0, vue.createElementVNode)("div", _hoisted_9$5, [
							form.video_media_url ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_10$5, (0, vue.toDisplayString)((0, vue.unref)(fileName)(form.video_media_url)), 1)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button",
								onClick: pickFile
							}, (0, vue.toDisplayString)(form.video_media_url ? __props.s.replaceVideo : __props.s.chooseVideo), 1),
							form.video_media_url ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 1,
								type: "button",
								class: "button-link button-link-delete",
								onClick: _cache[1] || (_cache[1] = ($event) => {
									form.video_media_url = "";
									form.video_media_url_id = "";
								})
							}, (0, vue.toDisplayString)(__props.s.remove), 1)) : (0, vue.createCommentVNode)("", true)
						])])) : form.video_source ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_11$5, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: idBase + "-id"
						}, (0, vue.toDisplayString)(__props.idLabel(form.video_source)), 9, _hoisted_12$5), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: idBase + "-id",
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.video_id = $event),
							type: "text",
							class: "sl-te-w260",
							onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(submit, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_13$5), [[vue.vModelText, form.video_id]])])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_14$5, [(0, vue.createElementVNode)("label", {
							class: "sl-te-lab",
							for: idBase + "-cap"
						}, (0, vue.toDisplayString)(__props.s.caption), 9, _hoisted_15$5), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: idBase + "-cap",
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.video_info = $event),
							type: "text",
							class: "sl-ge-w-full",
							onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(submit, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_16$5), [[vue.vModelText, form.video_info]])])
					])]),
					_: 1
				}, 8, [
					"open",
					"title",
					"close-label"
				]);
			};
		}
	};
	// src/vue/admin-game/components/GameMedia.vue
	var _hoisted_1$5 = { class: "sl-te-card sl-ge-media" };
	var _hoisted_2$5 = { class: "sl-te-ci" };
	var _hoisted_3$5 = { class: "sl-te-hint sl-ge-tabh" };
	var _hoisted_4$4 = { class: "sl-te-hint sl-ge-tabh" };
	var _hoisted_5$4 = { class: "sl-te-fields" };
	var _hoisted_6$4 = { class: "sl-te-f" };
	var _hoisted_7$4 = {
		id: "sl-ge-mv-l",
		class: "sl-te-lab"
	};
	var _hoisted_8$4 = {
		class: "sl-tgc sl-te-tgc",
		role: "radiogroup",
		"aria-labelledby": "sl-ge-mv-l"
	};
	var _hoisted_9$4 = ["data-label"];
	var _hoisted_10$4 = ["value"];
	var _hoisted_11$4 = {
		key: 0,
		class: "sl-te-frow"
	};
	var _hoisted_12$4 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_13$4 = { class: "sl-te-lab" };
	var _hoisted_14$4 = { class: "sl-ge-vfile" };
	var _hoisted_15$4 = {
		key: 0,
		class: "sl-ge-vfile-n"
	};
	var _hoisted_16$4 = {
		key: 1,
		class: "sl-te-f"
	};
	var _hoisted_17$4 = {
		class: "sl-te-lab",
		for: "sl-ge-mv-id"
	};
	var _hoisted_18$4 = { class: "sl-te-f" };
	var _hoisted_19$4 = {
		class: "sl-te-lab",
		for: "sl-ge-mv-cap"
	};
	var _hoisted_20$4 = { class: "sl-ge-subh" };
	var _hoisted_21$4 = ["title"];
	var _hoisted_22$3 = ["onClick"];
	var _hoisted_23$3 = { class: "sl-ge-vid-a" };
	var _hoisted_24$2 = { class: "sl-ge-vid-b" };
	var _hoisted_25$2 = { class: "sl-ge-vid-x" };
	var _hoisted_26$2 = ["aria-label", "onClick"];
	var _hoisted_27$2 = ["aria-label", "onClick"];
	var _hoisted_28$2 = {
		key: 1,
		class: "sl-te-hint"
	};
	var _hoisted_29$2 = { class: "sl-te-fields" };
	var _hoisted_30$2 = { class: "sl-te-f" };
	var _hoisted_31$2 = {
		class: "sl-te-lab",
		for: "sl-ge-gnote"
	};
	var _hoisted_32$2 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_33$2 = {
		key: 0,
		class: "sl-ge-feat is-empty"
	};
	var _hoisted_34$2 = { class: "sl-te-hint" };
	var _hoisted_35$2 = {
		key: 1,
		class: "sl-ge-feat"
	};
	var _hoisted_36$2 = ["aria-label"];
	var _hoisted_37$2 = ["src"];
	var _hoisted_38$2 = { class: "sl-te-fields" };
	var _hoisted_39$2 = { class: "sl-ge-feat-b" };
	var _hoisted_40$2 = { class: "sl-te-hint" };
	var _hoisted_41$2 = { class: "sl-te-sb-wrap" };
	var _hoisted_42$2 = ["aria-label"];
	var _hoisted_43$2 = { class: "sl-te-sb-in" };
	var _hoisted_44$2 = { class: "sl-te-sb-row" };
	var _hoisted_45$2 = { class: "sl-te-sb-t" };
	var _hoisted_46$2 = ["src"];
	var _hoisted_47$2 = { class: "sl-te-sb-s" };
	var _hoisted_48$2 = { class: "sl-te-sb-t" };
	var _hoisted_49$2 = ["src"];
	var _hoisted_50$2 = { class: "sl-te-sb-a" };
	var _hoisted_51$2 = { class: "sl-te-hint" };
	var _hoisted_52$2 = { class: "sl-te-sb is-empty" };
	var _hoisted_53$2 = { class: "sl-te-sb-a" };
	var _hoisted_54$2 = { class: "sl-te-hint" };
	var _hoisted_55$2 = { class: "sl-te-f" };
	var _hoisted_56$2 = {
		class: "sl-te-lab",
		for: "sl-ge-ccode"
	};
	var _hoisted_57$1 = { class: "sl-te-hint" };
	var _sfc_main$5 = {
		__name: "GameMedia",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			const props = __props;
			const current = (0, vue.ref)("summary");
			const tabs = (0, vue.computed)(() => [
				{
					key: "summary",
					label: props.s.summary,
					count: ""
				},
				{
					key: "extra",
					label: props.s.extraContent,
					count: ""
				},
				{
					key: "video",
					label: props.s.video,
					count: videoCount() ? String(videoCount()) : ""
				},
				{
					key: "gallery",
					label: props.s.gallery,
					count: media.gallery.length ? String(media.gallery.length) : ""
				},
				{
					key: "featured",
					label: props.s.featuredImage,
					count: ""
				},
				...isPremium$1 ? [{
					key: "scoreboard",
					label: props.s.scoreboard,
					count: ""
				}, {
					key: "code",
					label: props.s.customCodeTab,
					count: pro.customCode.trim() ? "1" : ""
				}] : []
			]);
			const teams = payload.teams || {
				home: {},
				away: {}
			};
			const scoreText = (0, vue.computed)(() => {
				const home = state.scores.home.final;
				const away = state.scores.away.final;
				return "" !== home && "" !== away ? home + " : " + away : "– : –";
			});
			const sbFrame = {};
			function pickScoreboard() {
				openImagePicker({
					title: props.s.scoreboardImage,
					button: props.s.chooseImage,
					cache: sbFrame
				}, ([image]) => {
					pro.scoreboard.url = image.url;
					pro.scoreboard.id = image.id;
				});
			}
			function onText(flag, changed, id) {
				if (changed) state.dirty = true;
				const editor = window.tinymce?.get(id);
				media[flag] = "" !== (editor && !editor.isHidden() ? editor.getContent() : document.getElementById(id)?.value || "").replace(/<[^>]*>|&nbsp;|\s/g, "");
			}
			const rowSources = (0, vue.computed)(() => [
				{
					value: "youtube",
					label: props.s.youtube
				},
				{
					value: "vimeo",
					label: props.s.vimeo
				},
				{
					value: "site",
					label: props.s.mediaLibrary
				}
			]);
			const mainSources = (0, vue.computed)(() => [{
				value: "",
				label: props.s.none
			}, ...rowSources.value]);
			function idLabel(source) {
				return "vimeo" === source ? props.s.vimeoId : props.s.youtubeId;
			}
			function sourceLabel(source) {
				return rowSources.value.find((option) => option.value === source)?.label || "";
			}
			function videoLine(video) {
				const value = "site" === video.video_source ? fileName(video.video_media_url) : video.video_id;
				return [sourceLabel(video.video_source), value].filter(Boolean).join(" · ");
			}
			const mainFrame = {};
			function pickMainFile() {
				openImagePicker({
					title: props.s.chooseVideo,
					button: props.s.select,
					type: "video",
					cache: mainFrame
				}, ([file]) => {
					media.videoMediaUrl = file.url;
					media.videoMediaUrlId = String(file.id);
				});
			}
			const dialogOpen = (0, vue.ref)(false);
			const editing = (0, vue.ref)(null);
			function openVideo(video) {
				editing.value = video;
				dialogOpen.value = true;
			}
			function saveVideo(form) {
				if (editing.value) Object.assign(editing.value, form, { key: editing.value.key });
				else media.additionalVideos.push(videoRow(form));
			}
			function removeVideo(video) {
				const index = media.additionalVideos.indexOf(video);
				if (index > -1) media.additionalVideos.splice(index, 1);
			}
			const featuredFrame = {};
			function pickFeatured() {
				openImagePicker({
					title: props.s.featuredImage,
					button: props.s.select,
					cache: featuredFrame
				}, ([image]) => {
					media.featured.id = image.id;
					media.featured.url = imageSizeUrl(image, "medium");
				});
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$5, [(0, vue.createVNode)(_sfc_main$8, {
					modelValue: current.value,
					"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => current.value = $event),
					tabs: tabs.value,
					label: __props.s.textMedia
				}, (0, vue.createSlots)({
					head: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("span", _hoisted_2$5, [(0, vue.createVNode)(_sfc_main$32, {
						name: "media",
						size: 20
					})]), (0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.textMedia), 1)]),
					summary: (0, vue.withCtx)(() => [(0, vue.createVNode)(_sfc_main$9, {
						id: "_sl_summary",
						name: "_sl_summary",
						initial: (0, vue.unref)(startText).summary,
						rows: 8,
						active: "summary" === current.value,
						onChange: _cache[0] || (_cache[0] = ($event) => onText("hasSummary", $event, "_sl_summary"))
					}, null, 8, ["initial", "active"]), (0, vue.createElementVNode)("p", _hoisted_3$5, (0, vue.toDisplayString)(__props.s.summaryHint), 1)]),
					extra: (0, vue.withCtx)(() => [(0, vue.createVNode)(_sfc_main$9, {
						id: "_sl_bottom_content",
						name: "_sl_bottom_content",
						initial: (0, vue.unref)(startText).bottomContent,
						rows: 6,
						active: "extra" === current.value,
						onChange: _cache[1] || (_cache[1] = ($event) => onText("hasBottom", $event, "_sl_bottom_content"))
					}, null, 8, ["initial", "active"]), (0, vue.createElementVNode)("p", _hoisted_4$4, (0, vue.toDisplayString)(__props.s.extraHint), 1)]),
					video: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_5$4, [
						(0, vue.createElementVNode)("div", _hoisted_6$4, [(0, vue.createElementVNode)("span", _hoisted_7$4, (0, vue.toDisplayString)(__props.s.mainVideo), 1), (0, vue.createElementVNode)("div", _hoisted_8$4, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(mainSources.value, (option) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
								key: option.value,
								class: "sl-tgc__plain",
								"data-label": option.label
							}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(media).videoSource = $event),
								type: "radio",
								name: "sl-ge-mv-src",
								value: option.value
							}, null, 8, _hoisted_10$4), [[vue.vModelRadio, (0, vue.unref)(media).videoSource]]), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.label), 1)], 8, _hoisted_9$4);
						}), 128))])]),
						(0, vue.unref)(media).videoSource ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_11$4, ["site" === (0, vue.unref)(media).videoSource ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_12$4, [(0, vue.createElementVNode)("span", _hoisted_13$4, (0, vue.toDisplayString)(__props.s.videoFile), 1), (0, vue.createElementVNode)("div", _hoisted_14$4, [
							(0, vue.unref)(media).videoMediaUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_15$4, (0, vue.toDisplayString)((0, vue.unref)(fileName)((0, vue.unref)(media).videoMediaUrl)), 1)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button",
								onClick: pickMainFile
							}, (0, vue.toDisplayString)((0, vue.unref)(media).videoMediaUrl ? __props.s.replaceVideo : __props.s.chooseVideo), 1),
							(0, vue.unref)(media).videoMediaUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 1,
								type: "button",
								class: "button-link button-link-delete",
								onClick: _cache[3] || (_cache[3] = ($event) => {
									(0, vue.unref)(media).videoMediaUrl = "";
									(0, vue.unref)(media).videoMediaUrlId = "";
								})
							}, (0, vue.toDisplayString)(__props.s.remove), 1)) : (0, vue.createCommentVNode)("", true)
						])])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_16$4, [(0, vue.createElementVNode)("label", _hoisted_17$4, (0, vue.toDisplayString)(idLabel((0, vue.unref)(media).videoSource)), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-ge-mv-id",
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (0, vue.unref)(media).videoId = $event),
							type: "text",
							class: "sl-te-w170"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(media).videoId]])])), (0, vue.createElementVNode)("div", _hoisted_18$4, [(0, vue.createElementVNode)("label", _hoisted_19$4, (0, vue.toDisplayString)(__props.s.caption), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-ge-mv-cap",
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => (0, vue.unref)(media).videoInfo = $event),
							type: "text",
							class: "sl-te-w320"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(media).videoInfo]])])])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("div", _hoisted_20$4, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.moreVideos), 1), (0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link",
							onClick: _cache[6] || (_cache[6] = ($event) => openVideo(null))
						}, (0, vue.toDisplayString)(__props.s.addVideo), 1)]), (0, vue.unref)(media).additionalVideos.length ? ((0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(lo), {
							key: 0,
							modelValue: (0, vue.unref)(media).additionalVideos,
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => (0, vue.unref)(media).additionalVideos = $event),
							class: "sl-ge-vids",
							handle: ".sl-ge-vid-g",
							animation: 150,
							"force-fallback": true
						}, {
							default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(media).additionalVideos, (video, index) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: video.key,
									class: "sl-ge-vid"
								}, [
									(0, vue.createElementVNode)("span", {
										class: "sl-ge-vid-g",
										title: __props.s.dragToReorder,
										"aria-hidden": "true"
									}, [..._cache[15] || (_cache[15] = [(0, vue.createElementVNode)("span", { class: "dashicons dashicons-menu" }, null, -1)])], 8, _hoisted_21$4),
									_cache[18] || (_cache[18] = (0, vue.createElementVNode)("span", {
										class: "sl-ge-vid-t",
										"aria-hidden": "true"
									}, [(0, vue.createElementVNode)("span", { class: "dashicons dashicons-controls-play" })], -1)),
									(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-ge-vid-n",
										onClick: ($event) => openVideo(video)
									}, [(0, vue.createElementVNode)("span", _hoisted_23$3, (0, vue.toDisplayString)(video.video_info || __props.s.videoN(index + 1)), 1), (0, vue.createElementVNode)("span", _hoisted_24$2, (0, vue.toDisplayString)(videoLine(video)), 1)], 8, _hoisted_22$3),
									(0, vue.createElementVNode)("span", _hoisted_25$2, [(0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-te-ib",
										"aria-label": __props.s.editVideoN(index + 1),
										onClick: ($event) => openVideo(video)
									}, [..._cache[16] || (_cache[16] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-edit",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_26$2), (0, vue.createElementVNode)("button", {
										type: "button",
										class: "sl-te-ib is-del",
										"aria-label": __props.s.removeVideoN(index + 1),
										onClick: ($event) => removeVideo(video)
									}, [..._cache[17] || (_cache[17] = [(0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-no-alt",
										"aria-hidden": "true"
									}, null, -1)])], 8, _hoisted_27$2)])
								]);
							}), 128))]),
							_: 1
						}, 8, ["modelValue"])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_28$2, (0, vue.toDisplayString)(__props.s.noMoreVideos), 1))])
					])]),
					gallery: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_29$2, [(0, vue.createVNode)(_sfc_main$7, {
						modelValue: (0, vue.unref)(media).gallery,
						"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => (0, vue.unref)(media).gallery = $event),
						s: __props.s,
						"force-fallback": true
					}, null, 8, ["modelValue", "s"]), (0, vue.createElementVNode)("div", _hoisted_30$2, [
						(0, vue.createElementVNode)("label", _hoisted_31$2, (0, vue.toDisplayString)(__props.s.galleryNote), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("textarea", {
							id: "sl-ge-gnote",
							"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => (0, vue.unref)(media).galleryNotes = $event),
							rows: "2",
							class: "sl-ge-w-full"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(media).galleryNotes]]),
						(0, vue.unref)(media).gallery.length > 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_32$2, (0, vue.toDisplayString)(__props.s.dragImages), 1)) : (0, vue.createCommentVNode)("", true)
					])])]),
					featured: (0, vue.withCtx)(() => [!(0, vue.unref)(media).featured.id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_33$2, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-ge-feat-i",
						onClick: pickFeatured
					}, [(0, vue.createVNode)(_sfc_main$32, {
						name: "media",
						size: 28
					}), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.setFeatured), 1)]), (0, vue.createElementVNode)("span", _hoisted_34$2, (0, vue.toDisplayString)(__props.s.featuredHint), 1)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_35$2, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "sl-ge-feat-i is-set",
						"aria-label": __props.s.replaceImage,
						onClick: pickFeatured
					}, [(0, vue.unref)(media).featured.url ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
						key: 0,
						src: (0, vue.unref)(media).featured.url,
						alt: ""
					}, null, 8, _hoisted_37$2)) : (0, vue.createCommentVNode)("", true)], 8, _hoisted_36$2), (0, vue.createElementVNode)("div", _hoisted_38$2, [(0, vue.createElementVNode)("div", _hoisted_39$2, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button",
						onClick: pickFeatured
					}, (0, vue.toDisplayString)(__props.s.replaceImage), 1), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link button-link-delete",
						onClick: _cache[10] || (_cache[10] = ($event) => {
							(0, vue.unref)(media).featured.id = 0;
							(0, vue.unref)(media).featured.url = "";
						})
					}, (0, vue.toDisplayString)(__props.s.remove), 1)]), (0, vue.createElementVNode)("span", _hoisted_40$2, (0, vue.toDisplayString)(__props.s.featuredHint), 1)])]))]),
					_: 2
				}, [(0, vue.unref)(isPremium$1) ? {
					name: "scoreboard",
					fn: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_41$2, [(0, vue.unref)(pro).scoreboard.url ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("div", {
						class: "sl-te-sb",
						style: (0, vue.normalizeStyle)({ backgroundImage: "url(" + JSON.stringify((0, vue.unref)(pro).scoreboard.url) + ")" }),
						role: "img",
						"aria-label": __props.s.scoreboardPreview
					}, [(0, vue.createElementVNode)("div", _hoisted_43$2, [(0, vue.createElementVNode)("div", _hoisted_44$2, [
						(0, vue.createElementVNode)("div", _hoisted_45$2, [(0, vue.unref)(teams).home.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: (0, vue.unref)(teams).home.logo,
							alt: ""
						}, null, 8, _hoisted_46$2)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(teams).home.title), 1)]),
						(0, vue.createElementVNode)("div", _hoisted_47$2, (0, vue.toDisplayString)(scoreText.value), 1),
						(0, vue.createElementVNode)("div", _hoisted_48$2, [(0, vue.unref)(teams).away.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
							key: 0,
							src: (0, vue.unref)(teams).away.logo,
							alt: ""
						}, null, 8, _hoisted_49$2)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(teams).away.title), 1)])
					])])], 12, _hoisted_42$2), (0, vue.createElementVNode)("div", _hoisted_50$2, [
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-compact",
							onClick: pickScoreboard
						}, (0, vue.toDisplayString)(__props.s.replaceImage), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link sl-te-trash",
							onClick: _cache[11] || (_cache[11] = ($event) => {
								(0, vue.unref)(pro).scoreboard.url = "";
								(0, vue.unref)(pro).scoreboard.id = 0;
							})
						}, (0, vue.toDisplayString)(__props.s.remove), 1),
						(0, vue.createElementVNode)("span", _hoisted_51$2, (0, vue.toDisplayString)((0, vue.unref)(fileName)((0, vue.unref)(pro).scoreboard.url)), 1)
					])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("div", _hoisted_52$2, (0, vue.toDisplayString)(__props.s.noImage), 1), (0, vue.createElementVNode)("div", _hoisted_53$2, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-compact",
						onClick: pickScoreboard
					}, (0, vue.toDisplayString)(__props.s.chooseImage), 1)])], 64)), (0, vue.createElementVNode)("p", _hoisted_54$2, (0, vue.toDisplayString)((0, vue.unref)(pro).scoreboard.url ? __props.s.scoreboardDesc : __props.s.scoreboardDesc + " " + __props.s.scoreboardEmpty), 1)])]),
					key: "0"
				} : void 0, (0, vue.unref)(isPremium$1) ? {
					name: "code",
					fn: (0, vue.withCtx)(() => [(0, vue.createElementVNode)("div", _hoisted_55$2, [
						(0, vue.createElementVNode)("label", _hoisted_56$2, (0, vue.toDisplayString)(__props.s.customCode), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("textarea", {
							id: "sl-ge-ccode",
							"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => (0, vue.unref)(pro).customCode = $event),
							class: "sl-te-code",
							rows: "8",
							spellcheck: "false"
						}, null, 512), [[vue.vModelText, (0, vue.unref)(pro).customCode]]),
						(0, vue.createElementVNode)("p", _hoisted_57$1, (0, vue.toDisplayString)(__props.s.customCodeHint), 1)
					])]),
					key: "1"
				} : void 0]), 1032, [
					"modelValue",
					"tabs",
					"label"
				]), (0, vue.createVNode)(_sfc_main$6, {
					s: __props.s,
					open: dialogOpen.value,
					video: editing.value,
					sources: rowSources.value,
					"id-label": idLabel,
					onClose: _cache[14] || (_cache[14] = ($event) => dialogOpen.value = false),
					onSave: saveVideo,
					onDelete: removeVideo
				}, null, 8, [
					"s",
					"open",
					"video",
					"sources"
				])]);
			};
		}
	};
	// src/vue/admin-game/components/GameFormations.vue
	var _hoisted_1$4 = { class: "sl-te-card sl-ge-fm" };
	var _hoisted_2$4 = { class: "sl-te-ch" };
	var _hoisted_3$4 = { class: "sl-te-ci" };
	var _hoisted_4$3 = { class: "sl-te-cc" };
	var _hoisted_5$3 = { class: "sl-te-badge is-info" };
	var _hoisted_6$3 = { class: "sl-te-split" };
	var _hoisted_7$3 = { class: "sl-te-split-l" };
	var _hoisted_8$3 = { class: "sl-te-st-t" };
	var _hoisted_9$3 = { class: "sl-te-st-d" };
	var _hoisted_10$3 = { class: "sl-ge-fm-kits" };
	var _hoisted_11$3 = ["for"];
	var _hoisted_12$3 = [
		"id",
		"onUpdate:modelValue",
		"onChange"
	];
	var _hoisted_13$3 = { value: "" };
	var _hoisted_14$3 = { value: "color" };
	var _hoisted_15$3 = { value: "home" };
	var _hoisted_16$3 = { value: "away" };
	var _hoisted_17$3 = { value: "custom_color" };
	var _hoisted_18$3 = { class: "sl-ge-fm-kit" };
	var _hoisted_19$3 = {
		class: "sl-ge-fm-shirt",
		"aria-hidden": "true"
	};
	var _hoisted_20$3 = {
		width: "64",
		height: "57",
		viewBox: "0 0 45 40",
		focusable: "false"
	};
	var _hoisted_21$3 = ["fill"];
	var _hoisted_22$2 = { class: "sl-te-crows" };
	var _hoisted_23$2 = ["title"];
	var _hoisted_24$1 = [
		"value",
		"aria-label",
		"onInput"
	];
	var _hoisted_25$1 = [
		"value",
		"aria-label",
		"onKeydown",
		"onChange"
	];
	var _hoisted_26$1 = { class: "sl-te-hint" };
	var _hoisted_27$1 = { class: "sl-ge-fm-h" };
	var _hoisted_28$1 = ["for"];
	var _hoisted_29$1 = [
		"id",
		"onUpdate:modelValue",
		"placeholder"
	];
	var _hoisted_30$1 = ["onClick"];
	var _hoisted_31$1 = { class: "sl-ge-teams" };
	var _hoisted_32$1 = { class: "sl-ge-tch" };
	var _hoisted_33$1 = ["src"];
	var _hoisted_34$1 = { class: "sl-ge-tch-n" };
	var _hoisted_35$1 = {
		key: 1,
		class: "sl-ge-tch-c"
	};
	var _hoisted_36$1 = {
		key: 0,
		class: "sl-te-hint sl-ge-fm-none"
	};
	var _hoisted_37$1 = { href: "#sl-ge-lineups" };
	var _hoisted_38$1 = {
		key: 1,
		class: "sl-ge-fm-lines"
	};
	var _hoisted_39$1 = {
		key: 0,
		class: "sl-ge-fm-end"
	};
	var _hoisted_40$1 = { class: "sl-ge-fm-k" };
	var _hoisted_41$1 = ["title"];
	var _hoisted_42$1 = {
		key: 0,
		class: "sl-te-chip-n"
	};
	var _hoisted_43$1 = ["aria-label", "onClick"];
	var _hoisted_44$1 = {
		class: "sl-ge-fm-add",
		"data-sl-ge-fm-pop": ""
	};
	var _hoisted_45$1 = [
		"aria-label",
		"title",
		"aria-expanded",
		"onClick"
	];
	var _hoisted_46$1 = ["aria-label"];
	var _hoisted_47$1 = ["onClick"];
	var _hoisted_48$1 = ["onClick"];
	var _hoisted_49$1 = ["title"];
	var _hoisted_50$1 = {
		key: 0,
		class: "sl-te-chip-n"
	};
	var _hoisted_51$1 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_52$1 = {
		key: 1,
		class: "sl-ge-fm-end"
	};
	var _hoisted_53$1 = {
		key: 0,
		class: "sl-ge-fm-more"
	};
	var _hoisted_54$1 = ["aria-expanded", "onClick"];
	var _hoisted_55$1 = { class: "sl-te-cf" };
	var _hoisted_56$1 = { class: "sl-te-cf-r" };
	var SHIRT_PATH = "M1 5.136 7.374.889C18.61 5.817 25.22 5.776 37.55.889L44 5.136v10.617l-6.45-2.123V39.11H7.374V13.63L1 15.753z";
	/**
	* Custom colours picked with none set: start from the team's main colour, as get_team_color() falls back
	* (home #0085ba, away #dc3545), and a number colour readable on it.
	*/
	var _sfc_main$4 = {
		__name: "GameFormations",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			/**
			* Premium Formations card (board 7, 0.15.0 5b.5e-2; owner pick: a "+" on each line). Posts
			* `_sl_game_formation` + the 4 jersey keys through postedPro().
			*/
			const props = __props;
			const teams = payload.teams || {
				home: {},
				away: {}
			};
			const COLOUR_PARTS = ["jersey", "number"];
			const HEX = /^#?[0-9a-f]{3}([0-9a-f]{3})?$/i;
			const partLabel = (part) => "jersey" === part ? props.s.jerseyColour : props.s.numberColour;
			function onKit(side) {
				const jersey = pro.jerseys[side];
				if ("custom_color" !== jersey.kit || jersey.jersey || jersey.number) return;
				const main = /^#[0-9a-f]{6}$/i.test(teams[side]?.color || "") ? teams[side].color.toLowerCase() : "home" === side ? "#0085ba" : "#dc3545";
				jersey.jersey = main;
				jersey.number = "#ffffff" === teamAvatarStyle(main).color ? "#ffffff" : "#1e1e1e";
			}
			function setHex(side, part, input) {
				const value = input.value.trim();
				if ("" === value) pro.jerseys[side][part] = "";
				else if (HEX.test(value)) pro.jerseys[side][part] = (value.startsWith("#") ? value : "#" + value).toLowerCase();
				input.value = pro.jerseys[side][part];
			}
			const allShown = (0, vue.reactive)({});
			const lastUsed = (lines) => lines.reduce((last, line, index) => line.length ? index + 1 : last, 0);
			const totalLines = (formation) => Math.max(formation.home.length, formation.away.length);
			/** Lines up to the last one holding anyone ( either team ) + one empty line to add to. */
			const usedCount = (formation) => Math.min(totalLines(formation), Math.max(lastUsed(formation.home), lastUsed(formation.away)) + 1);
			const shownCount = (formation) => allShown[formation.uid] ? totalLines(formation) : usedCount(formation);
			const nameOf = (id) => personOf("player", id)?.name || "#" + id;
			const lineupCount = (side) => idsOf("player", side).filter((id) => personOf("player", id)).length;
			/** An empty lineup and nothing stored on the lines (a stored player or Empty spot keeps the lines, to remove it). */
			const noPlayers = (formation, side) => !lineupCount(side) && !formation[side].some((line) => line.length);
			const pop = (0, vue.ref)("");
			let popTrigger = null;
			const popKey = (formation, side, index) => formation.uid + ":" + side + ":" + index;
			function togglePop(formation, side, index, event) {
				const key = popKey(formation, side, index);
				popTrigger = event.currentTarget;
				pop.value = pop.value === key ? "" : key;
			}
			function closePop(refocus) {
				pop.value = "";
				if (refocus && popTrigger?.isConnected) popTrigger.focus();
			}
			function add(line, id) {
				line.push(id);
				closePop(true);
			}
			function onOutside(event) {
				if (pop.value && !event.target.closest("[data-sl-ge-fm-pop]")) closePop();
			}
			function onEscape(event) {
				if (pop.value && "Escape" === event.key) closePop(true);
			}
			(0, vue.onMounted)(() => {
				document.addEventListener("pointerdown", onOutside);
				document.addEventListener("keydown", onEscape);
			});
			(0, vue.onBeforeUnmount)(() => {
				document.removeEventListener("pointerdown", onOutside);
				document.removeEventListener("keydown", onEscape);
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$4, [
					(0, vue.createElementVNode)("div", _hoisted_2$4, [
						(0, vue.createElementVNode)("span", _hoisted_3$4, [(0, vue.createVNode)(_sfc_main$32, {
							name: "formation",
							size: 20
						})]),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.formations), 1),
						(0, vue.createElementVNode)("span", _hoisted_4$3, (0, vue.toDisplayString)((0, vue.unref)(filledFormations)()), 1),
						(0, vue.createElementVNode)("span", _hoisted_5$3, (0, vue.toDisplayString)(__props.s.pro), 1)
					]),
					(0, vue.createElementVNode)("div", _hoisted_6$3, [(0, vue.createElementVNode)("div", _hoisted_7$3, [(0, vue.createElementVNode)("span", _hoisted_8$3, (0, vue.toDisplayString)(__props.s.jerseys), 1), (0, vue.createElementVNode)("span", _hoisted_9$3, (0, vue.toDisplayString)(__props.s.jerseysDesc), 1)]), (0, vue.createElementVNode)("div", _hoisted_10$3, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(SIDES), (side) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: side,
							class: "sl-te-f"
						}, [
							(0, vue.createElementVNode)("label", {
								class: "sl-te-lab",
								for: "sl-ge-kit-" + side
							}, (0, vue.toDisplayString)(__props.s.jerseyOf((0, vue.unref)(teams)[side].title)), 9, _hoisted_11$3),
							(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								id: "sl-ge-kit-" + side,
								"onUpdate:modelValue": ($event) => (0, vue.unref)(pro).jerseys[side].kit = $event,
								onChange: ($event) => onKit(side)
							}, [
								(0, vue.createElementVNode)("option", _hoisted_13$3, (0, vue.toDisplayString)(__props.s.kitDefault), 1),
								(0, vue.createElementVNode)("option", _hoisted_14$3, (0, vue.toDisplayString)(__props.s.kitColor), 1),
								(0, vue.createElementVNode)("option", _hoisted_15$3, (0, vue.toDisplayString)(__props.s.kitHome), 1),
								(0, vue.createElementVNode)("option", _hoisted_16$3, (0, vue.toDisplayString)(__props.s.kitAway), 1),
								(0, vue.createElementVNode)("option", _hoisted_17$3, (0, vue.toDisplayString)(__props.s.kitCustom), 1)
							], 40, _hoisted_12$3), [[vue.vModelSelect, (0, vue.unref)(pro).jerseys[side].kit]]),
							"custom_color" === (0, vue.unref)(pro).jerseys[side].kit ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("div", _hoisted_18$3, [(0, vue.createElementVNode)("div", _hoisted_19$3, [((0, vue.openBlock)(), (0, vue.createElementBlock)("svg", _hoisted_20$3, [(0, vue.createElementVNode)("path", {
								d: SHIRT_PATH,
								fill: (0, vue.unref)(pro).jerseys[side].jersey || "#ffffff",
								stroke: "#8c8f94",
								"stroke-width": ".6"
							}, null, 8, _hoisted_21$3)])), (0, vue.createElementVNode)("span", { style: (0, vue.normalizeStyle)({ color: (0, vue.unref)(pro).jerseys[side].number || "#1e1e1e" }) }, "10", 4)]), (0, vue.createElementVNode)("div", _hoisted_22$2, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(COLOUR_PARTS, (part) => {
								return (0, vue.createElementVNode)("div", {
									key: part,
									class: "sl-te-crow"
								}, [
									(0, vue.createElementVNode)("label", {
										class: "sl-te-colb",
										style: (0, vue.normalizeStyle)({ background: (0, vue.unref)(pro).jerseys[side][part] || "#ffffff" }),
										title: __props.s.colourOf((0, vue.unref)(teams)[side].title, partLabel(part))
									}, [(0, vue.createElementVNode)("input", {
										type: "color",
										value: (0, vue.unref)(pro).jerseys[side][part] || "#ffffff",
										"aria-label": __props.s.colourOf((0, vue.unref)(teams)[side].title, partLabel(part)),
										onInput: ($event) => (0, vue.unref)(pro).jerseys[side][part] = $event.target.value
									}, null, 40, _hoisted_24$1)], 12, _hoisted_23$2),
									(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(partLabel(part)), 1),
									(0, vue.createElementVNode)("input", {
										type: "text",
										class: "sl-te-hex",
										value: (0, vue.unref)(pro).jerseys[side][part],
										placeholder: "#rrggbb",
										"aria-label": __props.s.hexOf((0, vue.unref)(teams)[side].title, partLabel(part)),
										spellcheck: "false",
										onKeydown: (0, vue.withKeys)((0, vue.withModifiers)(($event) => setHex(side, part, $event.target), ["prevent"]), ["enter"]),
										onChange: ($event) => setHex(side, part, $event.target)
									}, null, 40, _hoisted_25$1)
								]);
							}), 64))])]), (0, vue.createElementVNode)("p", _hoisted_26$1, (0, vue.toDisplayString)(__props.s.kitCustomHint), 1)], 64)) : (0, vue.createCommentVNode)("", true)
						]);
					}), 128))])]),
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(pro).formations, (formation, fIndex) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: formation.uid,
							class: "sl-ge-fm-b"
						}, [
							(0, vue.createElementVNode)("div", _hoisted_27$1, [
								(0, vue.createElementVNode)("label", {
									class: "screen-reader-text",
									for: "sl-ge-fm-t-" + formation.uid
								}, (0, vue.toDisplayString)(__props.s.formationTitle), 9, _hoisted_28$1),
								(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
									id: "sl-ge-fm-t-" + formation.uid,
									"onUpdate:modelValue": ($event) => formation.title = $event,
									type: "text",
									class: "sl-ge-fm-t",
									placeholder: __props.s.formationN(fIndex + 1)
								}, null, 8, _hoisted_29$1), [[vue.vModelText, formation.title]]),
								(0, vue.unref)(pro).formations.length > 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									key: 0,
									type: "button",
									class: "button-link sl-te-trash",
									onClick: ($event) => (0, vue.unref)(removeFormation)(fIndex)
								}, (0, vue.toDisplayString)(__props.s.removeFormation), 9, _hoisted_30$1)) : (0, vue.createCommentVNode)("", true)
							]),
							(0, vue.createElementVNode)("div", _hoisted_31$1, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(SIDES), (side) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
									key: side,
									class: "sl-ge-tcol"
								}, [(0, vue.createElementVNode)("div", _hoisted_32$1, [
									(0, vue.unref)(teams)[side].logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
										key: 0,
										src: (0, vue.unref)(teams)[side].logo,
										alt: ""
									}, null, 8, _hoisted_33$1)) : (0, vue.createCommentVNode)("", true),
									(0, vue.createElementVNode)("span", _hoisted_34$1, (0, vue.toDisplayString)((0, vue.unref)(teams)[side].title), 1),
									!noPlayers(formation, side) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_35$1, (0, vue.toDisplayString)(__props.s.placedOf((0, vue.unref)(placedIds)(formation, side).length, lineupCount(side))), 1)) : (0, vue.createCommentVNode)("", true)
								]), noPlayers(formation, side) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_36$1, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.noLineupYet) + " ", 1), (0, vue.createElementVNode)("a", _hoisted_37$1, (0, vue.toDisplayString)(__props.s.goToLineups), 1)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_38$1, [
									_cache[5] || (_cache[5] = (0, vue.createElementVNode)("div", {
										class: "sl-ge-fm-field",
										"aria-hidden": "true"
									}, null, -1)),
									shownCount(formation) > 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_39$1, [_cache[1] || (_cache[1] = (0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-arrow-up-alt",
										"aria-hidden": "true"
									}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.ownEnd), 1)])) : (0, vue.createCommentVNode)("", true),
									((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(formation[side].slice(0, shownCount(formation)), (line, lIndex) => {
										return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
											key: lIndex,
											class: (0, vue.normalizeClass)(["sl-ge-fm-l", { "is-open": pop.value === popKey(formation, side, lIndex) }])
										}, [
											(0, vue.createElementVNode)("span", _hoisted_40$1, (0, vue.toDisplayString)(__props.s.lineN(lIndex + 1)), 1),
											(0, vue.createVNode)((0, vue.unref)(lo), {
												modelValue: formation[side][lIndex],
												"onUpdate:modelValue": ($event) => formation[side][lIndex] = $event,
												class: (0, vue.normalizeClass)(["sl-ge-fm-chips", { "is-empty": !line.length }]),
												"data-empty": __props.s.dropHere,
												group: "sl-ge-fm-" + formation.uid + "-" + side,
												"force-fallback": true,
												animation: 150,
												filter: ".sl-te-ib",
												"prevent-on-filter": false
											}, {
												default: (0, vue.withCtx)(() => [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(line, (id, cIndex) => {
													return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
														key: id + "-" + cIndex,
														class: (0, vue.normalizeClass)(["sl-ge-fm-c", {
															"is-spot": (0, vue.unref)("_") === id,
															"is-out": (0, vue.unref)(notInLineup)(side, id)
														}]),
														title: (0, vue.unref)(notInLineup)(side, id) ? __props.s.notInLineups : ""
													}, [(0, vue.unref)("_") === id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.emptySpot), 1)], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.unref)(numberOf)(side, id) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_42$1, (0, vue.toDisplayString)((0, vue.unref)(numberOf)(side, id)), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(nameOf(id)), 1)], 64)), (0, vue.createElementVNode)("button", {
														type: "button",
														class: "sl-te-ib is-del",
														"aria-label": __props.s.removeFromLine((0, vue.unref)("_") === id ? __props.s.emptySpot : nameOf(id), lIndex + 1),
														onClick: ($event) => line.splice(cIndex, 1)
													}, [..._cache[2] || (_cache[2] = [(0, vue.createElementVNode)("span", {
														class: "dashicons dashicons-no-alt",
														"aria-hidden": "true"
													}, null, -1)])], 8, _hoisted_43$1)], 10, _hoisted_41$1);
												}), 128))]),
												_: 2
											}, 1032, [
												"modelValue",
												"onUpdate:modelValue",
												"class",
												"data-empty",
												"group"
											]),
											(0, vue.createElementVNode)("div", _hoisted_44$1, [(0, vue.createElementVNode)("button", {
												type: "button",
												class: "sl-te-ib",
												"aria-label": __props.s.addToLine(lIndex + 1),
												title: __props.s.addToLine(lIndex + 1),
												"aria-expanded": pop.value === popKey(formation, side, lIndex) ? "true" : "false",
												onClick: ($event) => togglePop(formation, side, lIndex, $event)
											}, [..._cache[3] || (_cache[3] = [(0, vue.createElementVNode)("span", {
												class: "dashicons dashicons-plus-alt2",
												"aria-hidden": "true"
											}, null, -1)])], 8, _hoisted_45$1), pop.value === popKey(formation, side, lIndex) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
												key: 0,
												class: "sl-te-pop sl-ge-fm-pop",
												role: "dialog",
												"aria-label": __props.s.addToLine(lIndex + 1)
											}, [
												(0, vue.createElementVNode)("button", {
													type: "button",
													class: "sl-ge-fm-o is-spot",
													onClick: ($event) => add(line, (0, vue.unref)("_"))
												}, [(0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.emptySpot), 1), (0, vue.createElementVNode)("small", null, (0, vue.toDisplayString)(__props.s.emptySpotHint), 1)], 8, _hoisted_47$1),
												((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(unplaced)(formation, side), (id) => {
													return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
														key: id,
														type: "button",
														class: "sl-ge-fm-o",
														onClick: ($event) => add(line, id)
													}, [
														(0, vue.createElementVNode)("span", {
															class: (0, vue.normalizeClass)([
																"sl-pos-tile",
																"is-sm",
																(0, vue.unref)(tileOf)(side, id).cls
															]),
															title: (0, vue.unref)(tileOf)(side, id).title
														}, (0, vue.toDisplayString)((0, vue.unref)(tileOf)(side, id).label), 11, _hoisted_49$1),
														(0, vue.unref)(numberOf)(side, id) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_50$1, (0, vue.toDisplayString)((0, vue.unref)(numberOf)(side, id)), 1)) : (0, vue.createCommentVNode)("", true),
														(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(nameOf(id)), 1)
													], 8, _hoisted_48$1);
												}), 128)),
												!(0, vue.unref)(unplaced)(formation, side).length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_51$1, (0, vue.toDisplayString)(lineupCount(side) ? __props.s.allPlaced : __props.s.noLineup), 1)) : (0, vue.createCommentVNode)("", true)
											], 8, _hoisted_46$1)) : (0, vue.createCommentVNode)("", true)])
										], 2);
									}), 128)),
									shownCount(formation) > 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_52$1, [_cache[4] || (_cache[4] = (0, vue.createElementVNode)("span", {
										class: "dashicons dashicons-arrow-down-alt",
										"aria-hidden": "true"
									}, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.centre), 1)])) : (0, vue.createCommentVNode)("", true)
								]))]);
							}), 128))]),
							totalLines(formation) > usedCount(formation) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_53$1, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button-link",
								"aria-expanded": allShown[formation.uid] ? "true" : "false",
								onClick: ($event) => allShown[formation.uid] = !allShown[formation.uid]
							}, (0, vue.toDisplayString)(allShown[formation.uid] ? __props.s.fewerLines : __props.s.allLines(totalLines(formation))), 9, _hoisted_54$1)])) : (0, vue.createCommentVNode)("", true)
						]);
					}), 128)),
					(0, vue.createElementVNode)("div", _hoisted_55$1, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-compact",
						onClick: _cache[0] || (_cache[0] = (...args) => (0, vue.unref)(addFormation) && (0, vue.unref)(addFormation)(...args))
					}, (0, vue.toDisplayString)(__props.s.addFormation), 1), (0, vue.createElementVNode)("span", _hoisted_56$1, (0, vue.toDisplayString)(__props.s.linesHint), 1)])
				]);
			};
		}
	};
	// src/vue/admin-game/components/GameButtons.vue
	var _hoisted_1$3 = { class: "sl-te-card sl-ge-btns" };
	var _hoisted_2$3 = { class: "sl-te-ch" };
	var _hoisted_3$3 = { class: "sl-te-ci" };
	var _hoisted_4$2 = { class: "sl-te-cc" };
	var _hoisted_5$2 = { class: "sl-te-badge is-info" };
	var _hoisted_6$2 = { class: "sl-te-ch-a" };
	var _hoisted_7$2 = {
		class: "screen-reader-text",
		for: "sl-ge-btn-add"
	};
	var _hoisted_8$2 = ["disabled"];
	var _hoisted_9$2 = { value: "" };
	var _hoisted_10$2 = ["value"];
	var _hoisted_11$2 = { class: "sl-te-cb" };
	var _hoisted_12$2 = { class: "sl-ge-btnrow-n" };
	var _hoisted_13$2 = {
		key: 0,
		class: "sl-te-hint is-warn"
	};
	var _hoisted_14$2 = ["for"];
	var _hoisted_15$2 = [
		"id",
		"onUpdate:modelValue",
		"placeholder"
	];
	var _hoisted_16$2 = {
		key: 2,
		class: "sl-te-hint"
	};
	var _hoisted_17$2 = [
		"aria-label",
		"title",
		"onClick"
	];
	var _hoisted_18$2 = {
		key: 0,
		class: "sl-ge-empty-l"
	};
	var _hoisted_19$2 = { class: "sl-te-cf" };
	var _hoisted_20$2 = { class: "sl-te-cf-r" };
	var _hoisted_21$2 = ["href"];
	var _sfc_main$3 = {
		__name: "GameButtons",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			/**
			* Premium Game Buttons card (board 7, 0.15.0 5b.5e-2): the Advanced Buttons shown on this game, with a
			* link per game for an `<a>` button. Posts `_sl_advanced_buttons` through postedPro().
			*/
			function addButton(select) {
				const id = Number(select.value);
				if (id) pro.buttons.push({
					id,
					url: ""
				});
				select.value = "";
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$3, [
					(0, vue.createElementVNode)("div", _hoisted_2$3, [
						(0, vue.createElementVNode)("span", _hoisted_3$3, [(0, vue.createVNode)(_sfc_main$32, {
							name: "link",
							size: 20
						})]),
						(0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(__props.s.gameButtons), 1),
						(0, vue.createElementVNode)("span", _hoisted_4$2, (0, vue.toDisplayString)((0, vue.unref)(pro).buttons.length), 1),
						(0, vue.createElementVNode)("span", _hoisted_5$2, (0, vue.toDisplayString)(__props.s.pro), 1),
						(0, vue.createElementVNode)("div", _hoisted_6$2, [(0, vue.createElementVNode)("label", _hoisted_7$2, (0, vue.toDisplayString)(__props.s.addButton), 1), (0, vue.createElementVNode)("select", {
							id: "sl-ge-btn-add",
							class: "sl-te-chsel",
							disabled: !(0, vue.unref)(availableButtons)().length,
							onChange: _cache[0] || (_cache[0] = ($event) => addButton($event.target))
						}, [(0, vue.createElementVNode)("option", _hoisted_9$2, (0, vue.toDisplayString)((0, vue.unref)(availableButtons)().length ? __props.s.addButton : __props.s.noMoreButtons), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(availableButtons)(), (button) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
								key: button.id,
								value: button.id
							}, (0, vue.toDisplayString)(button.title || __props.s.noTitle) + " · ID " + (0, vue.toDisplayString)(button.id), 9, _hoisted_10$2);
						}), 128))], 40, _hoisted_8$2)])
					]),
					(0, vue.createElementVNode)("div", _hoisted_11$2, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(pro).buttons, (button, index) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: button.id,
							class: "sl-ge-btnrow"
						}, [
							(0, vue.createElementVNode)("span", _hoisted_12$2, [
								(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(buttonById)(button.id)?.title || __props.s.noTitle), 1),
								_cache[1] || (_cache[1] = (0, vue.createTextVNode)()),
								(0, vue.createElementVNode)("code", null, "ID " + (0, vue.toDisplayString)(button.id), 1)
							]),
							!(0, vue.unref)(buttonById)(button.id) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_13$2, (0, vue.toDisplayString)(__props.s.buttonGone), 1)) : (0, vue.unref)(buttonTakesUrl)(button.id) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("label", {
								class: "screen-reader-text",
								for: "sl-ge-btn-" + button.id
							}, (0, vue.toDisplayString)(__props.s.buttonLink((0, vue.unref)(buttonById)(button.id).title)), 9, _hoisted_14$2), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: "sl-ge-btn-" + button.id,
								"onUpdate:modelValue": ($event) => button.url = $event,
								type: "url",
								placeholder: __props.s.buttonLinkPlaceholder
							}, null, 8, _hoisted_15$2), [[vue.vModelText, button.url]])], 64)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_16$2, (0, vue.toDisplayString)(__props.s.buttonNoLink), 1)),
							(0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-ib is-del",
								"aria-label": __props.s.removeNamed((0, vue.unref)(buttonById)(button.id)?.title || "ID " + button.id),
								title: __props.s.removeNamed((0, vue.unref)(buttonById)(button.id)?.title || "ID " + button.id),
								onClick: ($event) => (0, vue.unref)(pro).buttons.splice(index, 1)
							}, [..._cache[2] || (_cache[2] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-no-alt",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_17$2)
						]);
					}), 128)), !(0, vue.unref)(pro).buttons.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_18$2, (0, vue.toDisplayString)(__props.s.noButtons), 1)) : (0, vue.createCommentVNode)("", true)]),
					(0, vue.createElementVNode)("div", _hoisted_19$2, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(__props.s.buttonsFoot), 1), (0, vue.createElementVNode)("span", _hoisted_20$2, [(0, vue.createElementVNode)("a", {
						href: (0, vue.unref)(proUrls).buttons,
						target: "_blank"
					}, (0, vue.toDisplayString)(__props.s.advancedButtons), 9, _hoisted_21$2)])])
				]);
			};
		}
	};
	// src/vue/admin-game/components/RoleLock.vue
	var _hoisted_1$2 = { class: "sl-ge-lock" };
	var _hoisted_2$2 = ["aria-checked", "disabled"];
	var _hoisted_3$2 = {
		class: "sl-ge-lock-s",
		role: "status"
	};
	var _sfc_main$2 = {
		__name: "RoleLock",
		props: { s: {
			type: Object,
			required: true
		} },
		setup(__props) {
			/**
			* Premium: the per-game lock against User Roles editors, in the Published box (owner, 5b.5e-2 check; was the
			* Premium Options card). Saves at once over REST roles/admin_game_lock, whose `is_locked` is the current state
			* (the route flips it), so it never marks the page unsaved.
			*/
			const props = __props;
			const busy = (0, vue.ref)(false);
			const message = (0, vue.ref)("");
			async function toggle() {
				if (busy.value || !lockRest.lockUrl) return;
				busy.value = true;
				message.value = props.s.saving;
				try {
					const body = new URLSearchParams({
						game_id: String(payload.post?.id || 0),
						is_locked: roleLock.value ? "yes" : ""
					});
					const response = await fetch(lockRest.lockUrl, {
						method: "POST",
						headers: { "X-WP-Nonce": lockRest.nonce },
						credentials: "same-origin",
						body
					});
					const data = await response.json();
					if (!response.ok) throw new Error(data?.message || String(response.status));
					roleLock.value = "yes" === data.is_locked;
					message.value = "";
				} catch (error) {
					message.value = props.s.lockFailed(error.message);
				} finally {
					busy.value = false;
				}
			}
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1$2, [(0, vue.createElementVNode)("button", {
					type: "button",
					class: "sl-te-toggle",
					role: "switch",
					"aria-checked": (0, vue.unref)(roleLock) ? "true" : "false",
					disabled: busy.value,
					onClick: toggle
				}, [_cache[0] || (_cache[0] = (0, vue.createElementVNode)("i", { "aria-hidden": "true" }, null, -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)(__props.s.lockForRoles), 1)], 8, _hoisted_2$2), (0, vue.createElementVNode)("small", _hoisted_3$2, (0, vue.toDisplayString)(message.value || ((0, vue.unref)(roleLock) ? __props.s.lockedHint : __props.s.unlockedHint)), 1)]);
			};
		}
	};
	// src/vue/admin-game/gameStrings.js
	/**
	* Game editor strings (board 7, 0.15.0 Phase 5b.5b) in SL's core text domain.
	*
	* `wp.i18n` member calls with literal strings and domain, so `make-pot` finds them in the
	* unminified `admin/js/app/game.js`.
	*/
	/**
	* @returns {object} The screen's strings. Strings with variables are functions.
	*/
	function getGameStrings() {
		const i18n = window.wp.i18n;
		return {
			changeStructure: i18n.__("Change Structure", "sports-leagues"),
			/** translators: %s: game day number. */
			gameDay: (n) => i18n.sprintf(i18n.__("Game day %s", "sports-leagues"), n),
			/** translators: %d: group ID. */
			groupId: (id) => i18n.sprintf(i18n.__("Group #%d", "sports-leagues"), id),
			/** translators: %d: round ID. */
			roundId: (id) => i18n.sprintf(i18n.__("Round #%d", "sports-leagues"), id),
			/** translators: %s: group or round name, e.g. "Group #12". */
			deleted: (name) => i18n.sprintf(i18n.__("%s (deleted)", "sports-leagues"), name),
			viewGame: i18n.__("View Game", "sports-leagues"),
			finished: i18n.__("Finished", "sports-leagues"),
			unsaved: i18n.__("Unsaved changes", "sports-leagues"),
			allSaved: i18n.__("All changes saved", "sports-leagues"),
			/** translators: %d: number of problems that block saving. */
			problems: (n) => i18n.sprintf(i18n._n("%d problem", "%d problems", n, "sports-leagues"), n),
			saveGame: i18n.__("Save Game", "sports-leagues"),
			saving: i18n.__("Saving…", "sports-leagues"),
			showDateScore: i18n.__("Show date and score", "sports-leagues"),
			reportLive: i18n.__("Report Live", "sports-leagues"),
			liveChip: i18n._x("Live", "live chip without a period or clock", "sports-leagues"),
			/** translators: %s: name of the user reporting the game live. */
			liveBy: (name) => i18n.sprintf(i18n.__("%s is reporting this game live.", "sports-leagues"), name),
			liveByNobody: i18n.__("This game is being reported live.", "sports-leagues"),
			liveLocked: i18n.__("The score, result and Game Events are read-only until the game is finished on the Live Desk.", "sports-leagues"),
			/** translators: %s: name of the user reporting the game live. */
			reportedBy: (name) => i18n.sprintf(i18n.__("Reported by %s", "sports-leagues"), name),
			openLiveDesk: i18n.__("Open Live Desk", "sports-leagues"),
			stopLive: i18n.__("Stop Live Reporting", "sports-leagues"),
			stopLiveAsk: i18n.__("Stop live reporting? The events written so far stay, and the game keeps its saved status and result.", "sports-leagues"),
			stopLiveYes: i18n.__("Stop Reporting", "sports-leagues"),
			/** translators: %s: the reason, e.g. "The game is finished." */
			stopLiveFailed: (reason) => i18n.sprintf(i18n.__("Live reporting was not stopped: %s", "sports-leagues"), reason),
			liveResult: i18n.__("Set when the game is finished", "sports-leagues"),
			liveReadOnly: i18n.__("Read-only while the game is live", "sports-leagues"),
			liveNoEvents: i18n.__("No events yet.", "sports-leagues"),
			liveEventsLocked: i18n.__("Read-only while the game is live. Add and fix events in the Live Desk.", "sports-leagues"),
			/** translators: 1: group or round name, e.g. "Group #12", 2: stage name. */
			partMissing: (name, stage) => i18n.sprintf(i18n.__("This game points to %1$s, which no longer exists in %2$s. Move it with Change Structure, or the standing and stats skip it.", "sports-leagues"), name, stage),
			structureInvalid: i18n.__("This game's structure is invalid: it needs a published tournament, a season and a league.", "sports-leagues"),
			home: i18n.__("Home", "sports-leagues"),
			away: i18n.__("Away", "sports-leagues"),
			/** translators: %s: team name. */
			finalScoreOf: (team) => i18n.sprintf(i18n.__("%s final score", "sports-leagues"), team),
			scoresByPeriod: i18n.__("Scores by period", "sports-leagues"),
			addOvertime: i18n.__("Add another overtime", "sports-leagues"),
			/** translators: %s: overtime label, e.g. "Ov2". */
			removeOvertime: (label) => i18n.sprintf(i18n.__("Remove %s", "sports-leagues"), label),
			/** translators: %s: team name. */
			finalMissing: (team) => i18n.sprintf(i18n.__("The %s final score is empty.", "sports-leagues"), team),
			/** translators: %s: team name. */
			finalNotNumber: (team) => i18n.sprintf(i18n.__("The %s final score must be a number.", "sports-leagues"), team),
			resultMissing: i18n.__("Pick the result.", "sports-leagues"),
			result: i18n.__("Result", "sports-leagues"),
			pickResult: i18n.__("- Pick the result -", "sports-leagues"),
			/** translators: %s: standing points, e.g. "2". */
			pointsShort: (n) => i18n.sprintf(i18n.__("%s pts", "sports-leagues"), n),
			/** translators: %s: team name. */
			editPointsOf: (team) => i18n.sprintf(i18n.__("Standing points of %s", "sports-leagues"), team),
			standingPoints: i18n.__("Standing points", "sports-leagues"),
			bonusPoints: i18n.__("Bonus points", "sports-leagues"),
			pointsHint: i18n.__("The result fills these in. Change them for this game only.", "sports-leagues"),
			done: i18n.__("Done", "sports-leagues"),
			noKickoff: i18n.__("No date yet", "sports-leagues"),
			specialStatus: i18n.__("Special status", "sports-leagues"),
			none: i18n.__("None", "sports-leagues"),
			vs: i18n.__("vs", "sports-leagues"),
			sections: i18n.__("Game sections", "sports-leagues"),
			scrollLeft: i18n.__("Scroll tabs left", "sports-leagues"),
			scrollRight: i18n.__("Scroll tabs right", "sports-leagues"),
			details: i18n.__("Details", "sports-leagues"),
			lineups: i18n.__("Lineups", "sports-leagues"),
			homeEmpty: i18n.__("No home players", "sports-leagues"),
			awayEmpty: i18n.__("No away players", "sports-leagues"),
			officials: i18n.__("Officials", "sports-leagues"),
			gameEvents: i18n.__("Game Events", "sports-leagues"),
			playerStats: i18n.__("Player Stats", "sports-leagues"),
			teamStats: i18n.__("Team Stats", "sports-leagues"),
			textMedia: i18n.__("Text and Media", "sports-leagues"),
			formations: i18n.__("Formations", "sports-leagues"),
			gameButtons: i18n.__("Game Buttons", "sports-leagues"),
			filledIn: i18n.__("Filled in", "sports-leagues"),
			needsLook: i18n.__("Needs a look", "sports-leagues"),
			published: i18n.__("Published", "sports-leagues"),
			publishedNote: i18n.__("On the site", "sports-leagues"),
			draft: i18n.__("Draft", "sports-leagues"),
			draftNote: i18n.__("Not on the site, not in standings", "sports-leagues"),
			draftPublishes: i18n.__("A draft now. Save Game publishes it.", "sports-leagues"),
			pending: i18n.__("Pending Review", "sports-leagues"),
			privateSt: i18n.__("Private", "sports-leagues"),
			scheduled: i18n.__("Scheduled", "sports-leagues"),
			edit: i18n.__("Edit", "sports-leagues"),
			editStatus: i18n.__("Edit the game status", "sports-leagues"),
			gameStatus: i18n.__("Game status", "sports-leagues"),
			preview: i18n.__("Preview", "sports-leagues"),
			moveToTrash: i18n.__("Move to Trash", "sports-leagues"),
			proLine: i18n.__("Premium adds the score per event, formations, game buttons, priority, a scoreboard image and custom code.", "sports-leagues"),
			dateAndPlace: i18n.__("Date and place", "sports-leagues"),
			/** translators: %s: the site's time zone, e.g. "Europe/Warsaw". */
			kickoffZone: (zone) => i18n.sprintf(i18n.__("Kickoff is in site time (%s).", "sports-leagues"), zone),
			date: i18n.__("Date", "sports-leagues"),
			time: i18n.__("Time", "sports-leagues"),
			venue: i18n.__("Venue", "sports-leagues"),
			noVenue: i18n.__("No venue", "sports-leagues"),
			homeVenue: i18n.__("The home team's venue.", "sports-leagues"),
			/** translators: %s: venue name. */
			useHomeVenue: (venue) => i18n.sprintf(i18n.__("Use the home team's venue (%s)", "sports-leagues"), venue),
			attendance: i18n.__("Attendance", "sports-leagues"),
			numbers: i18n.__("Numbers", "sports-leagues"),
			numbersDesc: i18n.__("Shown in the game header and in game lists.", "sports-leagues"),
			gameDayLabel: i18n.__("Game day", "sports-leagues"),
			gameNumber: i18n.__("Game number", "sports-leagues"),
			aggText: i18n.__("Aggregate text", "sports-leagues"),
			aggTextHint: i18n.__("Shown under the score, e.g. \"Series 3-1\".", "sports-leagues"),
			gameType: i18n.__("Game type", "sports-leagues"),
			gameTypeDesc: i18n.__("Season player stats count official games only.", "sports-leagues"),
			official: i18n.__("Official", "sports-leagues"),
			friendly: i18n.__("Friendly", "sports-leagues"),
			gamePage: i18n.__("Game page", "sports-leagues"),
			gamePageDesc: i18n.__("The page's image is in Text and Media.", "sports-leagues"),
			gamePageDescPro: i18n.__("The page's image, scoreboard and custom code are in Text and Media.", "sports-leagues"),
			allowComments: i18n.__("Allow comments on the game page", "sports-leagues"),
			noResult: i18n.__("Nothing found", "sports-leagues"),
			noGroup: i18n.__("No group", "sports-leagues"),
			players: i18n.__("Players", "sports-leagues"),
			/** translators: %d: number of players. */
			playersCount: (n) => i18n.sprintf(i18n._n("%d player", "%d players", n, "sports-leagues"), n),
			addPlayers: i18n.__("Add Players", "sports-leagues"),
			sortPlayers: i18n.__("Sort players", "sports-leagues"),
			sortSaved: i18n.__("Saved order", "sports-leagues"),
			sortNumber: i18n.__("Sort by shirt number", "sports-leagues"),
			sortName: i18n.__("Sort by name", "sports-leagues"),
			sortPosition: i18n.__("Sort by position", "sports-leagues"),
			trayTitle: i18n.__("Not in the game yet", "sports-leagues"),
			trayEmpty: i18n.__("Everyone on the season roster is in the game.", "sports-leagues"),
			trayNoRoster: i18n.__("This team has no roster for the game's season. Use Add Players.", "sports-leagues"),
			/** translators: 1: player name, 2: lineup group, e.g. "Substitutes". */
			addToZone: (name, zone) => i18n.sprintf(i18n.__("Add %1$s to %2$s", "sports-leagues"), name, zone),
			/** translators: %s: lineup group, e.g. "Substitutes". */
			addToZoneTitle: (zone) => i18n.sprintf(i18n.__("Add to %s", "sports-leagues"), zone),
			/** translators: %s: show-more count. */
			showMore: (n) => i18n.sprintf(i18n.__("Show %d more", "sports-leagues"), n),
			emptyZone: i18n.__("Nobody here. Drag a player in.", "sports-leagues"),
			/** translators: %s: person name. */
			shirtFor: (name) => i18n.sprintf(i18n.__("Shirt number for %s", "sports-leagues"), name),
			numberInGame: i18n.__("Number in this game", "sports-leagues"),
			/** translators: %s: shirt number. */
			rosterNumberIs: (n) => i18n.sprintf(i18n.__("Roster number: %s", "sports-leagues"), n),
			noRosterNumber: i18n.__("No roster number", "sports-leagues"),
			useRosterNumber: i18n.__("Use Roster Number", "sports-leagues"),
			changeNumber: i18n.__("Change the number for this game", "sports-leagues"),
			/** translators: %s: shirt number on the season roster. */
			customNumberTitle: (n) => i18n.sprintf(i18n.__("Number in this game. Roster number: %s", "sports-leagues"), n),
			/** translators: %s: lineup group, e.g. "Substitutes". */
			moveTo: (zone) => i18n.sprintf(i18n.__("Move to %s", "sports-leagues"), zone),
			/** translators: %s: person name. */
			removeNamed: (name) => i18n.sprintf(i18n.__("Remove %s", "sports-leagues"), name),
			removeFromGame: i18n.__("Remove from the game", "sports-leagues"),
			/** translators: %s: person name. */
			editNamed: (name) => i18n.sprintf(i18n.__("Edit %s", "sports-leagues"), name),
			notInDatabase: i18n.__("not in the database", "sports-leagues"),
			staff: i18n.__("Staff", "sports-leagues"),
			addStaff: i18n.__("Add Staff", "sports-leagues"),
			noStaff: i18n.__("No staff in this game.", "sports-leagues"),
			missing: i18n.__("Missing", "sports-leagues"),
			addMissing: i18n.__("Add Missing Player", "sports-leagues"),
			noMissing: i18n.__("No one is out.", "sports-leagues"),
			reasons: {
				injured: i18n.__("Injured", "sports-leagues"),
				suspended: i18n.__("Suspended", "sports-leagues"),
				other: i18n.__("Other", "sports-leagues")
			},
			/** translators: %s: lineup group, e.g. "Substitutes". */
			footLineups: (zone) => i18n.sprintf(i18n.__("Click a shirt to change the number for this game (blue = changed). Drag cards between groups, or use the arrows. A click in the tray adds to %s.", "sports-leagues"), zone),
			footSorted: i18n.__("Sorted view: drag works in Saved order. The game page lists players in Saved order.", "sports-leagues"),
			setupGroups: i18n.__("Groups:", "sports-leagues"),
			sportSetup: i18n.__("Sport Setup", "sports-leagues"),
			addOfficial: i18n.__("Add Official", "sports-leagues"),
			noOfficials: i18n.__("No officials in this game.", "sports-leagues"),
			/** translators: %s: team name. */
			addPlayersTo: (team) => i18n.sprintf(i18n.__("Add Players · %s", "sports-leagues"), team),
			/** translators: %s: team name. */
			addStaffTo: (team) => i18n.sprintf(i18n.__("Add Staff · %s", "sports-leagues"), team),
			addOfficials: i18n.__("Add Officials", "sports-leagues"),
			searchName: i18n.__("Search by name", "sports-leagues"),
			searchNameNumber: i18n.__("Name or shirt number", "sports-leagues"),
			show: i18n.__("Show", "sports-leagues"),
			/** translators: %d: number of players on the season roster. */
			seasonRoster: (n) => i18n.sprintf(i18n.__("Season roster %d", "sports-leagues"), n),
			/** translators: %d: number of the team's players. */
			teamPlayers: (n) => i18n.sprintf(i18n.__("All team players %d", "sports-leagues"), n),
			allPlayers: i18n.__("All players", "sports-leagues"),
			/** translators: %d: number of staff on the season roster. */
			seasonStaff: (n) => i18n.sprintf(i18n.__("Season staff %d", "sports-leagues"), n),
			/** translators: %d: number of the team's staff. */
			teamStaff: (n) => i18n.sprintf(i18n.__("All team staff %d", "sports-leagues"), n),
			allStaff: i18n.__("All staff", "sports-leagues"),
			inTheGame: i18n.__("In the game", "sports-leagues"),
			typeToSearch: i18n.__("Type a name to search.", "sports-leagues"),
			/** translators: %d: number of matches not listed. */
			moreMatches: (n) => i18n.sprintf(i18n.__("%d more: type to narrow the list.", "sports-leagues"), n),
			tempPlayerSummary: i18n.__("Not in the database? Add a temporary player", "sports-leagues"),
			tempStaffSummary: i18n.__("Not in the database? Add a temporary staff member", "sports-leagues"),
			tempOfficialSummary: i18n.__("Not in the database? Add a temporary official", "sports-leagues"),
			name: i18n.__("Name", "sports-leagues"),
			position: i18n.__("Position", "sports-leagues"),
			nationality: i18n.__("Nationality", "sports-leagues"),
			job: i18n.__("Job", "sports-leagues"),
			role: i18n.__("Role", "sports-leagues"),
			tempNote: i18n.__("Shows in this game only. It has no page of its own.", "sports-leagues"),
			addTo: i18n.__("Add to", "sports-leagues"),
			/** translators: 1: number of people, 2: lineup group, e.g. "Substitutes". */
			addPlayersN: (n, zone) => zone ? i18n.sprintf(i18n._n("Add %1$d Player to %2$s", "Add %1$d Players to %2$s", n, "sports-leagues"), n, zone) : i18n.sprintf(i18n._n("Add %d Player", "Add %d Players", n, "sports-leagues"), n),
			/** translators: %d: number of staff members. */
			addStaffN: (n) => i18n.sprintf(i18n._n("Add %d Staff Member", "Add %d Staff Members", n, "sports-leagues"), n),
			/** translators: %d: number of officials. */
			addOfficialsN: (n) => i18n.sprintf(i18n._n("Add %d Official", "Add %d Officials", n, "sports-leagues"), n),
			cancel: i18n.__("Cancel", "sports-leagues"),
			close: i18n.__("Close", "sports-leagues"),
			/** translators: %s: team name. */
			missingTitle: (team) => i18n.sprintf(i18n.__("Missing Player · %s", "sports-leagues"), team),
			player: i18n.__("Player", "sports-leagues"),
			pickPlayer: i18n.__("Pick a player", "sports-leagues"),
			reason: i18n.__("Reason", "sports-leagues"),
			comment: i18n.__("Comment", "sports-leagues"),
			saveChanges: i18n.__("Save Changes", "sports-leagues"),
			event: i18n.__("Event", "sports-leagues"),
			team: i18n.__("Team", "sports-leagues"),
			noTeam: i18n.__("No team", "sports-leagues"),
			noTeamHint: i18n.__("An event with no team is a period row: it ends the period above it.", "sports-leagues"),
			inPeriod: i18n.__("In period", "sports-leagues"),
			scoreAfter: i18n.__("Score after", "sports-leagues"),
			addEvent: i18n.__("Add Event", "sports-leagues"),
			saveEvent: i18n.__("Save Event", "sports-leagues"),
			addEventTitle: i18n.__("Add Event", "sports-leagues"),
			editEvent: i18n.__("Edit Event", "sports-leagues"),
			deleteEvent: i18n.__("Delete Event", "sports-leagues"),
			/** translators: followed by one button per event type. */
			addLabel: i18n.__("Add:", "sports-leagues"),
			more: i18n.__("More", "sports-leagues"),
			noEventTypes: i18n.__("No event types yet. Add them in Sport Setup › Game Events.", "sports-leagues"),
			/** translators: %s: stored event type that Sport Setup no longer lists. */
			typeNotInSetup: (type) => i18n.sprintf(i18n.__("%s · not in Sport Setup", "sports-leagues"), type),
			noPlayerOption: i18n.__("No player", "sports-leagues"),
			otherPlayer: i18n.__("Other", "sports-leagues"),
			playerOn: i18n.__("Player On", "sports-leagues"),
			playerOff: i18n.__("Player Off", "sports-leagues"),
			/** translators: %s: event time as typed, e.g. "Q2 4:12". */
			playingAt: (time) => i18n.sprintf(i18n.__("Playing at %s", "sports-leagues"), time),
			playing: i18n.__("Playing", "sports-leagues"),
			notPlaying: i18n.__("Not playing", "sports-leagues"),
			/** translators: %s: name of the player going off in a substitution. */
			forPlayer: (name) => i18n.sprintf(i18n.__("for %s", "sports-leagues"), name),
			/** translators: %s: name of the player going off in a substitution (no player coming on). */
			playerOffName: (name) => i18n.sprintf(i18n.__("%s off", "sports-leagues"), name),
			/** translators: %d: period number. */
			periodN: (n) => i18n.sprintf(i18n.__("Period %d", "sports-leagues"), n),
			/** translators: %d: number of events. */
			eventsN: (n) => i18n.sprintf(i18n._n("%d event", "%d events", n, "sports-leagues"), n),
			/** translators: %s: period name, e.g. "Q1". */
			endOf: (label) => i18n.sprintf(i18n.__("End of %s", "sports-leagues"), label),
			/** translators: %s: period name, e.g. "Q1". */
			afterPeriod: (label) => i18n.sprintf(i18n.__("After %s", "sports-leagues"), label),
			teamNotInGame: i18n.__("Team not in this game", "sports-leagues"),
			/** translators: %s: event type or player name. */
			editEventNamed: (name) => i18n.sprintf(i18n.__("Edit %s", "sports-leagues"), name),
			noEvents: i18n.__("No events yet. Add them with the bar above, during or after the game.", "sports-leagues"),
			footEvents: i18n.__("Rows with no team are period rows. Drag events to reorder them, across periods too.", "sports-leagues"),
			setupEvents: i18n.__("Event types and icons:", "sports-leagues"),
			played: i18n.__("Played", "sports-leagues"),
			/** translators: 1: team name, 2: "Player Stats" - the spreadsheet's accessible name. */
			statsGrid: (team, section) => i18n.sprintf(i18n.__("%1$s - %2$s", "sports-leagues"), team, section),
			noStatColumns: i18n.__("No player stats yet. Add them in Sport Setup › Stats.", "sports-leagues"),
			/** translators: %s: team name. */
			noStatPlayers: (team) => i18n.sprintf(i18n.__("No %s players in Lineups yet. Rows are the players in Lineups.", "sports-leagues"), team),
			/** translators: 1: position name, 2: stat name, 3: stat group names, comma-separated. */
			offPosition: (position, stat, groups) => i18n.sprintf(i18n.__("%1$s players don't record %2$s (Sport Setup › Stats groups: %3$s).", "sports-leagues"), position, stat, groups),
			/** translators: %s: the time format, e.g. "32:14". */
			timeHint: (example) => i18n.sprintf(i18n.__("Minutes and seconds, e.g. %s. 84 is read as 84:00.", "sports-leagues"), example),
			footPlayerStats: i18n.__("Rows are the players in Lineups. Paste from Excel or Google Sheets works too.", "sports-leagues"),
			psSettings: i18n.__("Player Stats settings", "sports-leagues"),
			psSettingsSet: i18n.__("Player Stats settings (changed from the default)", "sports-leagues"),
			rowOrder: i18n.__("Row order", "sports-leagues"),
			psView: i18n.__("View", "sports-leagues"),
			psViewSheet: i18n._x("Sheet", "player stats view", "sports-leagues"),
			psViewForm: i18n._x("Form", "player stats view", "sports-leagues"),
			psViewHint: i18n.__("Until you pick one, a narrow card shows the form. Your pick is kept on this device for every game.", "sports-leagues"),
			statsColumns: i18n.__("Columns:", "sports-leagues"),
			statsSetup: i18n.__("Sport Setup › Stats", "sports-leagues"),
			noTeamStats: i18n.__("No team stats yet. Add them in Sport Setup › Stats.", "sports-leagues"),
			/** translators: %d: number of team stats hidden (all empty). */
			showMoreStats: (n) => i18n.sprintf(i18n._n("Show %d More Stat", "Show %d More Stats", n, "sports-leagues"), n),
			showFewerStats: i18n.__("Show Fewer Stats", "sports-leagues"),
			/** translators: 1: team name, 2: team stat name - an input's accessible name. */
			teamStatLabel: (team, stat) => i18n.sprintf(i18n.__("%1$s: %2$s", "sports-leagues"), team, stat),
			footTeamStats: i18n.__("Values are free text. A bar shows when both values are numbers.", "sports-leagues"),
			teamStatsSetup: i18n.__("Stats:", "sports-leagues"),
			summary: i18n.__("Summary", "sports-leagues"),
			extraContent: i18n.__("Extra Content", "sports-leagues"),
			video: i18n.__("Video", "sports-leagues"),
			gallery: i18n.__("Gallery", "sports-leagues"),
			featuredImage: i18n.__("Featured Image", "sports-leagues"),
			summaryHint: i18n.__("Shown under the game header.", "sports-leagues"),
			extraHint: i18n.__("Shown at the bottom of the game page, after everything else. Shortcodes work.", "sports-leagues"),
			mainVideo: i18n.__("Main video", "sports-leagues"),
			youtube: i18n.__("YouTube", "sports-leagues"),
			vimeo: i18n.__("Vimeo", "sports-leagues"),
			mediaLibrary: i18n.__("Media Library", "sports-leagues"),
			videoSource: i18n.__("Source", "sports-leagues"),
			youtubeId: i18n.__("YouTube video ID", "sports-leagues"),
			vimeoId: i18n.__("Vimeo video ID", "sports-leagues"),
			videoFile: i18n.__("Video file", "sports-leagues"),
			chooseVideo: i18n.__("Choose Video", "sports-leagues"),
			replaceVideo: i18n.__("Replace Video", "sports-leagues"),
			remove: i18n.__("Remove", "sports-leagues"),
			caption: i18n.__("Caption", "sports-leagues"),
			moreVideos: i18n.__("More videos", "sports-leagues"),
			noMoreVideos: i18n.__("No more videos. They show under the main video.", "sports-leagues"),
			addVideo: i18n.__("Add Video", "sports-leagues"),
			addVideoTitle: i18n.__("Add a Video", "sports-leagues"),
			editVideo: i18n.__("Edit Video", "sports-leagues"),
			saveVideo: i18n.__("Save Video", "sports-leagues"),
			removeVideo: i18n.__("Remove Video", "sports-leagues"),
			/** translators: %d: video number in the list, shown when the video has no caption. */
			videoN: (n) => i18n.sprintf(i18n.__("Video %d", "sports-leagues"), n),
			/** translators: %d: video number in the list. */
			editVideoN: (n) => i18n.sprintf(i18n.__("Edit video %d", "sports-leagues"), n),
			/** translators: %d: video number in the list. */
			removeVideoN: (n) => i18n.sprintf(i18n.__("Remove video %d", "sports-leagues"), n),
			dragToReorder: i18n.__("Drag to reorder", "sports-leagues"),
			addImages: i18n.__("Add Images", "sports-leagues"),
			/** translators: %d: image number in the gallery. */
			removeImage: (n) => i18n.sprintf(i18n.__("Remove image %d", "sports-leagues"), n),
			galleryNote: i18n.__("Text below the gallery", "sports-leagues"),
			dragImages: i18n.__("Drag images to reorder them.", "sports-leagues"),
			galleryTitle: i18n.__("Game gallery", "sports-leagues"),
			select: i18n.__("Select", "sports-leagues"),
			setFeatured: i18n.__("Set Featured Image", "sports-leagues"),
			replaceImage: i18n.__("Replace Image", "sports-leagues"),
			featuredHint: i18n.__("Used when the game is shared, and on the game page when the theme shows it.", "sports-leagues"),
			pro: i18n.__("PRO", "sports-leagues"),
			jerseys: i18n.__("Jerseys", "sports-leagues"),
			jerseysDesc: i18n.__("The shirt each team wears in its formations.", "sports-leagues"),
			/** translators: %s: team name. */
			jerseyOf: (team) => i18n.sprintf(i18n.__("%s jersey", "sports-leagues"), team),
			kitDefault: i18n.__("Default", "sports-leagues"),
			kitColor: i18n.__("Main team colour", "sports-leagues"),
			kitHome: i18n.__("Home kit (from the team)", "sports-leagues"),
			kitAway: i18n.__("Away kit (from the team)", "sports-leagues"),
			kitCustom: i18n.__("Custom colours", "sports-leagues"),
			jerseyColour: i18n.__("Jersey colour", "sports-leagues"),
			numberColour: i18n.__("Number colour", "sports-leagues"),
			kitCustomHint: i18n.__("Click a square to pick a colour, or type its code.", "sports-leagues"),
			/** translators: 1: team name, 2: colour name, e.g. "Number colour". */
			colourOf: (team, part) => i18n.sprintf(i18n.__("%1$s: %2$s", "sports-leagues"), team, part),
			/** translators: 1: team name, 2: colour name, e.g. "Number colour". */
			hexOf: (team, part) => i18n.sprintf(i18n.__("%1$s: %2$s code", "sports-leagues"), team, part),
			formationTitle: i18n.__("Formation title", "sports-leagues"),
			/** translators: %d: formation number, shown as the title field's placeholder. */
			formationN: (n) => i18n.sprintf(i18n.__("Formation %d", "sports-leagues"), n),
			removeFormation: i18n.__("Remove Formation", "sports-leagues"),
			addFormation: i18n.__("Add Formation", "sports-leagues"),
			/** translators: %d: line number in a formation. */
			lineN: (n) => i18n.sprintf(i18n.__("Line %d", "sports-leagues"), n),
			/** translators: 1: players placed in this formation, 2: players in the team's lineup. */
			placedOf: (placed, total) => i18n.sprintf(i18n.__("%1$d of %2$d placed", "sports-leagues"), placed, total),
			dropHere: i18n.__("Empty", "sports-leagues"),
			emptySpot: i18n.__("Empty spot", "sports-leagues"),
			emptySpotHint: i18n.__("Keeps a gap in the line", "sports-leagues"),
			/** translators: %d: line number in a formation. */
			addToLine: (n) => i18n.sprintf(i18n.__("Add to line %d", "sports-leagues"), n),
			/** translators: 1: player name or "Empty spot", 2: line number. */
			removeFromLine: (name, n) => i18n.sprintf(i18n.__("Remove %1$s from line %2$d", "sports-leagues"), name, n),
			notInLineups: i18n.__("Not in this team's Lineups", "sports-leagues"),
			allPlaced: i18n.__("Every player in Lineups is placed.", "sports-leagues"),
			noLineup: i18n.__("Add players in Lineups first.", "sports-leagues"),
			noLineupYet: i18n.__("No players in this team's Lineups yet.", "sports-leagues"),
			goToLineups: i18n.__("Go to Lineups", "sports-leagues"),
			linesHint: i18n.__("Line 1 is at the team's own end. Lines per team: Premium Settings › Formation.", "sports-leagues"),
			ownEnd: i18n.__("Own end", "sports-leagues"),
			centre: i18n.__("Centre", "sports-leagues"),
			/** translators: %d: number of lines per team in a formation. */
			allLines: (n) => i18n.sprintf(i18n.__("Show all %d lines", "sports-leagues"), n),
			fewerLines: i18n.__("Show only the lines in use", "sports-leagues"),
			addButton: i18n.__("Add a button", "sports-leagues"),
			noMoreButtons: i18n.__("All buttons added", "sports-leagues"),
			noTitle: i18n.__("(no title)", "sports-leagues"),
			buttonGone: i18n.__("This button no longer exists in Advanced Buttons.", "sports-leagues"),
			/** translators: %s: button title. */
			buttonLink: (title) => i18n.sprintf(i18n.__("%s link for this game", "sports-leagues"), title),
			buttonLinkPlaceholder: "https://",
			buttonNoLink: i18n.__("Set in Advanced Buttons", "sports-leagues"),
			noButtons: i18n.__("No buttons on this game.", "sports-leagues"),
			buttonsFoot: i18n.__("Buttons show on the game page and in game lists, as set in Advanced Buttons.", "sports-leagues"),
			advancedButtons: i18n.__("Advanced Buttons", "sports-leagues"),
			priority: i18n.__("Priority", "sports-leagues"),
			priorityDesc: i18n.__("Blocks and lists can filter and sort games by it.", "sports-leagues"),
			priorityNone: i18n.__("Not set", "sports-leagues"),
			priorityHighest: i18n.__("5 (highest)", "sports-leagues"),
			scoreboard: i18n.__("Scoreboard", "sports-leagues"),
			scoreboardDesc: i18n.__("Background of the scoreboard at the top of this game's page.", "sports-leagues"),
			scoreboardPreview: i18n.__("Scoreboard preview", "sports-leagues"),
			scoreboardImage: i18n.__("Scoreboard image", "sports-leagues"),
			scoreboardEmpty: i18n.__("Empty: the venue's image is used, then the home team's, then the default from Settings.", "sports-leagues"),
			noImage: i18n.__("No image", "sports-leagues"),
			chooseImage: i18n.__("Choose Image", "sports-leagues"),
			lockForRoles: i18n.__("Lock this game for User Roles editors", "sports-leagues"),
			lockedHint: i18n.__("Locked: only admins can edit this game. Saved at once.", "sports-leagues"),
			unlockedHint: i18n.__("Users with a User Role can edit this game. Saved at once.", "sports-leagues"),
			/** translators: %s: error message. */
			lockFailed: (message) => i18n.sprintf(i18n.__("Not saved: %s", "sports-leagues"), message),
			customCode: i18n.__("Custom code", "sports-leagues"),
			customCodeTab: i18n.__("Custom Code", "sports-leagues"),
			customCodeHint: i18n.__("Printed after the game page content, for every visitor. Shortcodes run.", "sports-leagues"),
			newGame: i18n.__("New Game", "sports-leagues"),
			now: i18n._x("Now", "the game's stored structure", "sports-leagues"),
			tournament: i18n.__("Tournament", "sports-leagues"),
			pickTournament: i18n.__("Pick a tournament", "sports-leagues"),
			stage: i18n.__("Stage", "sports-leagues"),
			pickStage: i18n.__("- select stage -", "sports-leagues"),
			stagePicked: i18n.__("Picked for you when there is one stage.", "sports-leagues"),
			round: i18n.__("Round", "sports-leagues"),
			pickRound: i18n.__("- select round -", "sports-leagues"),
			homeTeam: i18n.__("Home team", "sports-leagues"),
			awayTeam: i18n.__("Away team", "sports-leagues"),
			pickTeam: i18n.__("Type a team name", "sports-leagues"),
			/** translators: %s: group name. */
			awayFromGroup: (group) => i18n.sprintf(i18n.__("Away lists the teams of the home team's group (%s).", "sports-leagues"), group),
			awayFromGroups: i18n.__("Away lists the teams of the home team's group.", "sports-leagues"),
			/** translators: %s: group name. */
			homeFromGroup: (group) => i18n.sprintf(i18n.__("Home lists the teams of the away team's group (%s).", "sports-leagues"), group),
			homeFromGroups: i18n.__("Home lists the teams of the away team's group.", "sports-leagues"),
			showAllTeams: i18n.__("Show all teams", "sports-leagues"),
			showAllTeamsHint: i18n.__("Lists every team on the site, not only the teams of this stage's groups.", "sports-leagues"),
			noStageTeams: i18n.__("This stage has no teams in its groups yet. Add them in the tournament, or tick Show all teams.", "sports-leagues"),
			noCommonGroup: i18n.__("These teams aren't in one group of this stage: the game gets no group, so no standing counts it.", "sports-leagues"),
			sameTeam: i18n.__("Pick two different teams.", "sports-leagues"),
			afterMove: i18n.__("After the move", "sports-leagues"),
			moved: i18n.__("Moved", "sports-leagues"),
			notPicked: i18n.__("Not picked", "sports-leagues"),
			previewNoteNew: i18n.__("Date, venue, scores and players come on the next screen.", "sports-leagues"),
			previewNoteMove: i18n.__("Date, scores, players and events stay. Moving recalculates the standing of the old and the new group.", "sports-leagues"),
			footNew: i18n.__("You can change these later with Change Structure.", "sports-leagues"),
			footMove: i18n.__("The game keeps its date, scores, players and events.", "sports-leagues"),
			saveContinue: i18n.__("Save and Continue", "sports-leagues"),
			moveGame: i18n.__("Move Game", "sports-leagues")
		};
	}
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
	/**
	* @param {object}   options
	* @param {object}   options.nav     Computed list of { key, target, ... }.
	* @param {object}   options.current Ref holding the current section key.
	* @param {Function} options.refresh The host's scroll handler (recomputes the current section).
	* @returns {object} goTo, isNavPaused, secsEl, pillsLeft, pillsRight, updatePillArrows, scrollPills.
	*/
	function useSectionNav({ nav, current, refresh }) {
		let paused = false;
		let target = null;
		let pauseTimer = null;
		const scrollEndSupported = "onscrollend" in window;
		function onPageScrollEnd(event) {
			if (event.target !== document && event.target !== window) return;
			const stop = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
			const atStop = Math.abs(target.getBoundingClientRect().top - stop) < 4;
			const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			if (atStop || atBottom) release();
		}
		function release() {
			clearTimeout(pauseTimer);
			window.removeEventListener("scrollend", onPageScrollEnd);
			if (paused) {
				paused = false;
				refresh();
			}
		}
		function goTo(item) {
			const el = document.getElementById(item.target);
			current.value = item.key;
			clearTimeout(pauseTimer);
			paused = true;
			target = el;
			if (scrollEndSupported && el) {
				window.removeEventListener("scrollend", onPageScrollEnd);
				window.addEventListener("scrollend", onPageScrollEnd);
				pauseTimer = setTimeout(release, 2e3);
			} else pauseTimer = setTimeout(release, 900);
			el?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}
		const isNavPaused = () => paused;
		const secsEl = (0, vue.ref)(null);
		const pillsLeft = (0, vue.ref)(false);
		const pillsRight = (0, vue.ref)(false);
		function updatePillArrows() {
			const el = secsEl.value;
			if (!el || el.scrollWidth <= el.clientWidth) {
				pillsLeft.value = false;
				pillsRight.value = false;
				return;
			}
			pillsLeft.value = el.scrollLeft > 1;
			pillsRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
		}
		function scrollPills(direction) {
			secsEl.value?.scrollBy({
				left: direction * Math.round(secsEl.value.clientWidth * .66),
				behavior: "smooth"
			});
		}
		(0, vue.watch)(current, () => {
			(0, vue.nextTick)(() => {
				const strip = secsEl.value;
				const pill = strip?.querySelector(".is-current");
				if (pill && strip.scrollWidth > strip.clientWidth) strip.scrollTo({
					left: pill.offsetLeft - 40,
					behavior: "smooth"
				});
			});
		});
		(0, vue.watch)(nav, () => (0, vue.nextTick)(updatePillArrows), { deep: true });
		let resizeObserver = null;
		(0, vue.onMounted)(() => {
			updatePillArrows();
			if (secsEl.value && window.ResizeObserver) {
				resizeObserver = new ResizeObserver(updatePillArrows);
				resizeObserver.observe(secsEl.value);
			}
		});
		(0, vue.onBeforeUnmount)(() => {
			resizeObserver?.disconnect();
			paused = false;
			release();
		});
		return {
			goTo,
			isNavPaused,
			secsEl,
			pillsLeft,
			pillsRight,
			updatePillArrows,
			scrollPills
		};
	}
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
	// src/vue/admin-game/AppGame.vue
	var _hoisted_1$1 = { class: "sl-te-body" };
	var _hoisted_2$1 = { class: "sl-te-nav" };
	var _hoisted_3$1 = { class: "sl-te-secw" };
	var _hoisted_4$1 = ["aria-label"];
	var _hoisted_5$1 = ["aria-label"];
	var _hoisted_6$1 = [
		"href",
		"aria-current",
		"onClick"
	];
	var _hoisted_7$1 = { class: "sl-te-sec-i" };
	var _hoisted_8$1 = { class: "screen-reader-text" };
	var _hoisted_9$1 = {
		key: 2,
		class: "sl-te-dot",
		"aria-hidden": "true"
	};
	var _hoisted_10$1 = ["aria-label"];
	var _hoisted_11$1 = {
		key: 0,
		class: "sl-te-legend"
	};
	var _hoisted_12$1 = { class: "sl-te-st is-done" };
	var _hoisted_13$1 = { class: "sl-te-post" };
	var _hoisted_14$1 = { class: "sl-te-post-s" };
	var _hoisted_15$1 = ["aria-expanded", "aria-label"];
	var _hoisted_16$1 = {
		key: 0,
		class: "sl-ge-post-n"
	};
	var _hoisted_17$1 = ["aria-label"];
	var _hoisted_18$1 = ["aria-checked", "onClick"];
	var _hoisted_19$1 = { class: "sl-te-post-l" };
	var _hoisted_20$1 = ["href"];
	var _hoisted_21$1 = {
		key: 1,
		class: "sl-te-pro"
	};
	var _hoisted_22$1 = { class: "sl-te-main" };
	var _hoisted_23$1 = ["name", "value"];
	var _sfc_main$1 = {
		__name: "AppGame",
		setup(__props) {
			const s = getGameStrings();
			const saving = (0, vue.ref)(false);
			const statusOpen = (0, vue.ref)(false);
			const current = (0, vue.ref)("details");
			const headerComp = (0, vue.ref)(null);
			const { compact, expand, update: updateCompact, noteHeight } = useCompactHeader(() => headerComp.value?.$el);
			const headerHeight = (0, vue.ref)(220);
			let headerObserver = null;
			const trashUrl = document.querySelector("#delete-action a.submitdelete")?.href || payload.post?.trashUrl || "";
			const changeStructureUrl = (payload.urls?.postEdit || "") + payload.post?.id + "&setup-game-structure=yes";
			const posted = (0, vue.computed)(() => ({
				...postedFields(),
				...postedPeople(),
				...live ? {} : postedEvents(),
				...postedStats(),
				...postedMedia(),
				...postedPro()
			}));
			const showButtons = buttonOptions.length > 0 || pro.buttons.length > 0;
			const structureNotices = (0, vue.computed)(() => {
				const structure = payload.structure || {};
				const notices = [];
				[["group", s.groupId], ["round", s.roundId]].forEach(([part, idLabel]) => {
					if (structure[part]?.missing) notices.push(s.partMissing(idLabel(structure[part].id), structure.stage?.title || ""));
				});
				if (!structure.tournament?.title || !structure.leagueId || !structure.seasonId) notices.push(s.structureInvalid);
				return notices;
			});
			/** Premium sections (5b.5e-2), in page order. */
			function proNav() {
				if (!isPremium$1) return [];
				const formations = filledFormations();
				const items = [{
					key: "formations",
					target: "sl-ge-formations",
					label: s.formations,
					icon: "formation",
					state: formations ? "done" : "none",
					text: formations ? String(formations) : ""
				}];
				if (showButtons) items.push({
					key: "buttons",
					target: "sl-ge-buttons",
					label: s.gameButtons,
					icon: "link",
					state: pro.buttons.length ? "done" : "none",
					text: pro.buttons.length ? String(pro.buttons.length) : ""
				});
				return items;
			}
			function lineupState(home, away) {
				if (home && away) return {
					state: "done",
					text: String(home + away)
				};
				if (home || away) return {
					state: "warn",
					text: home ? s.awayEmpty : s.homeEmpty
				};
				return {
					state: "none",
					text: ""
				};
			}
			const nav = (0, vue.computed)(() => {
				const detailsDone = !!state.date;
				const shown = (kind, side) => idsOf(kind, side).filter((id) => personOf(kind, id)).length;
				const home = shown("player", "home");
				const away = shown("player", "away");
				const offs = shown("official");
				const events = eventCount();
				const pStats = playerStatsCount();
				const tStats = teamStatsCount();
				return [
					{
						key: "details",
						target: "sl-ge-details",
						label: s.details,
						icon: "game",
						state: detailsDone ? "done" : "none",
						text: ""
					},
					{
						key: "lineups",
						target: "sl-ge-lineups",
						label: s.lineups,
						icon: "player",
						...lineupState(home, away)
					},
					{
						key: "officials",
						target: "sl-ge-officials",
						label: s.officials,
						icon: "official",
						state: offs ? "done" : "none",
						text: offs ? String(offs) : ""
					},
					live ? {
						key: "events",
						target: "sl-ge-events",
						label: s.gameEvents,
						icon: "events",
						state: "lock",
						text: ""
					} : {
						key: "events",
						target: "sl-ge-events",
						label: s.gameEvents,
						icon: "events",
						state: events ? "done" : "none",
						text: events ? String(events) : ""
					},
					...hasPlayerStats ? [{
						key: "stats",
						target: "sl-ge-stats",
						label: s.playerStats,
						icon: "stats",
						state: pStats ? "done" : "none",
						text: ""
					}] : [],
					{
						key: "team",
						target: "sl-ge-team",
						label: s.teamStats,
						icon: "team",
						state: tStats ? "done" : "none",
						text: tStats ? String(tStats) : ""
					},
					{
						key: "media",
						target: "sl-ge-media",
						label: s.textMedia,
						icon: "media",
						state: mediaFilled() || proMediaFilled() ? "done" : "none",
						text: ""
					},
					...proNav()
				];
			});
			const currentLabel = (0, vue.computed)(() => nav.value.find((item) => item.key === current.value)?.label || "");
			const { goTo, isNavPaused, secsEl, pillsLeft, pillsRight, updatePillArrows, scrollPills } = useSectionNav({
				nav,
				current,
				refresh: () => onScroll()
			});
			function onScroll() {
				updateCompact();
				if (isNavPaused()) return;
				const line = stickyHeader.matches ? Math.max(32 + headerHeight.value + 40, window.innerHeight * .33) : window.innerHeight * .33;
				let found = nav.value[0]?.key;
				nav.value.forEach((item) => {
					const el = document.getElementById(item.target);
					if (el && el.getBoundingClientRect().top < line) found = item.key;
				});
				current.value = found;
			}
			const STATUS_DOTS = {
				publish: "#008a20",
				draft: "#dba617"
			};
			const storedStatus = payload.post?.status || "publish";
			const isDraft = "draft" === storedStatus || "auto-draft" === storedStatus;
			if (isDraft) state.postStatus = "publish";
			const statusOptions = (0, vue.computed)(() => {
				const options = [{
					value: "publish",
					label: s.published,
					note: s.publishedNote,
					dot: STATUS_DOTS.publish
				}, {
					value: "draft",
					label: s.draft,
					note: s.draftNote,
					dot: STATUS_DOTS.draft
				}];
				if (!options.some((option) => option.value === storedStatus) && "auto-draft" !== storedStatus) options.push({
					value: storedStatus,
					label: statusLabel(storedStatus),
					note: "",
					dot: statusDot(storedStatus)
				});
				return options;
			});
			function statusLabel(value) {
				return {
					publish: s.published,
					draft: s.draft,
					pending: s.pending,
					private: s.privateSt,
					future: s.scheduled
				}[value] || value;
			}
			function statusDot(value) {
				return STATUS_DOTS[value] || "#8c8f94";
			}
			let submitting = false;
			function save() {
				if (saving.value) return;
				if (problems(s).length) {
					state.triedSave = true;
					window.scrollTo({
						top: 0,
						behavior: "smooth"
					});
					expand();
					(0, vue.nextTick)(() => headerComp.value?.focusProblem());
					return;
				}
				const select = document.getElementById("post_status");
				if (select) {
					if (!select.querySelector(`option[value="${state.postStatus}"]`)) select.add(new Option(statusLabel(state.postStatus), state.postStatus));
					select.value = state.postStatus;
				}
				const button = "publish" === state.postStatus ? document.getElementById("publish") : document.getElementById("save-post") || document.getElementById("publish");
				if (button) {
					saving.value = true;
					button.click();
				}
			}
			function preview() {
				document.getElementById("post-preview")?.click();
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
			(0, vue.watch)(() => [
				state.status,
				state.specialStatus,
				state.date,
				state.time,
				state.venueId,
				state.attendance,
				state.gameday,
				state.gameNumber,
				state.gameType,
				state.aggtext,
				state.commentsOpen,
				state.postStatus,
				state.scores,
				state.overtimeCount
			], () => {
				state.dirty = true;
			}, { deep: true });
			(0, vue.watch)(() => timeline.events, () => {
				state.dirty = true;
			}, { deep: true });
			(0, vue.watch)(() => stats, () => {
				state.dirty = true;
			}, { deep: true });
			(0, vue.watch)(() => [
				media.videoSource,
				media.videoId,
				media.videoMediaUrl,
				media.videoInfo,
				media.additionalVideos,
				media.gallery,
				media.galleryNotes,
				media.featured.id
			], () => {
				state.dirty = true;
			}, { deep: true });
			(0, vue.watch)(lineup, () => {
				state.dirty = true;
			}, { deep: true });
			(0, vue.watch)(pro, () => {
				state.dirty = true;
			}, { deep: true });
			(0, vue.onMounted)(() => {
				document.body.classList.add("sl-te-active");
				const headerEl = headerComp.value?.$el;
				if (headerEl && window.ResizeObserver) {
					headerObserver = new ResizeObserver(() => {
						headerHeight.value = Math.round(headerEl.getBoundingClientRect().height);
						noteHeight(headerHeight.value);
					});
					headerObserver.observe(headerEl);
				}
				document.getElementById("post")?.addEventListener("submit", onSubmit);
				window.addEventListener("beforeunload", warnUnsaved);
				window.addEventListener("scroll", onScroll, { passive: true });
				(0, vue.nextTick)(() => {
					state.dirty = false;
				});
			});
			(0, vue.onBeforeUnmount)(() => {
				headerObserver?.disconnect();
				document.getElementById("post")?.removeEventListener("submit", onSubmit);
				window.removeEventListener("beforeunload", warnUnsaved);
				window.removeEventListener("scroll", onScroll);
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
					class: "sl-te sl-ge",
					style: (0, vue.normalizeStyle)({ "--sl-te-hd-h": headerHeight.value + "px" })
				}, [
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(structureNotices.value, (notice) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
							key: notice,
							class: "notice notice-error inline sl-ge-note"
						}, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)(notice), 1), (0, vue.createElementVNode)("p", null, [(0, vue.createElementVNode)("a", {
							href: changeStructureUrl,
							class: "button button-small"
						}, (0, vue.toDisplayString)((0, vue.unref)(s).changeStructure), 1)])]);
					}), 128)),
					(0, vue.createVNode)(_sfc_main$30, {
						ref_key: "headerComp",
						ref: headerComp,
						s: (0, vue.unref)(s),
						compact: (0, vue.unref)(compact),
						"current-label": currentLabel.value,
						saving: saving.value,
						onSave: save,
						onExpand: (0, vue.unref)(expand)
					}, null, 8, [
						"s",
						"compact",
						"current-label",
						"saving",
						"onExpand"
					]),
					(0, vue.createElementVNode)("div", _hoisted_1$1, [(0, vue.createElementVNode)("div", _hoisted_2$1, [
						(0, vue.createElementVNode)("div", _hoisted_3$1, [
							(0, vue.withDirectives)((0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-secarr is-left",
								tabindex: "-1",
								"aria-label": (0, vue.unref)(s).scrollLeft,
								onClick: _cache[0] || (_cache[0] = ($event) => (0, vue.unref)(scrollPills)(-1))
							}, [..._cache[4] || (_cache[4] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-arrow-left-alt2",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_4$1), [[vue.vShow, (0, vue.unref)(pillsLeft)]]),
							(0, vue.createElementVNode)("nav", {
								ref_key: "secsEl",
								ref: secsEl,
								class: "sl-te-secs",
								"aria-label": (0, vue.unref)(s).sections,
								onScrollPassive: _cache[1] || (_cache[1] = (...args) => (0, vue.unref)(updatePillArrows) && (0, vue.unref)(updatePillArrows)(...args))
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(nav.value, (item) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
									key: item.key,
									href: "#" + item.target,
									class: (0, vue.normalizeClass)(["sl-te-sec", { "is-current": current.value === item.key }]),
									"aria-current": current.value === item.key ? "true" : void 0,
									onClick: (0, vue.withModifiers)(($event) => (0, vue.unref)(goTo)(item), ["prevent"])
								}, [
									(0, vue.createElementVNode)("span", _hoisted_7$1, [(0, vue.createVNode)(_sfc_main$32, {
										name: item.icon,
										size: 20
									}, null, 8, ["name"])]),
									(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(item.label), 1),
									(0, vue.createElementVNode)("span", { class: (0, vue.normalizeClass)(["sl-te-st", {
										"is-done": "done" === item.state,
										"is-warn": "warn" === item.state,
										"is-lock": "lock" === item.state
									}]) }, [
										"done" === item.state ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$32, {
											key: 0,
											name: "check",
											size: 16
										})) : (0, vue.createCommentVNode)("", true),
										"lock" === item.state ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createVNode)(_sfc_main$32, {
											name: "lock",
											size: 16
										}), (0, vue.createElementVNode)("span", _hoisted_8$1, (0, vue.toDisplayString)((0, vue.unref)(s).liveReadOnly), 1)], 64)) : (0, vue.createCommentVNode)("", true),
										"warn" === item.state ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_9$1)) : (0, vue.createCommentVNode)("", true),
										(0, vue.createTextVNode)((0, vue.toDisplayString)(item.text), 1)
									], 2)
								], 10, _hoisted_6$1);
							}), 128))], 40, _hoisted_5$1),
							(0, vue.withDirectives)((0, vue.createElementVNode)("button", {
								type: "button",
								class: "sl-te-secarr is-right",
								tabindex: "-1",
								"aria-label": (0, vue.unref)(s).scrollRight,
								onClick: _cache[2] || (_cache[2] = ($event) => (0, vue.unref)(scrollPills)(1))
							}, [..._cache[5] || (_cache[5] = [(0, vue.createElementVNode)("span", {
								class: "dashicons dashicons-arrow-right-alt2",
								"aria-hidden": "true"
							}, null, -1)])], 8, _hoisted_10$1), [[vue.vShow, (0, vue.unref)(pillsRight)]])
						]),
						nav.value.some((item) => "warn" === item.state) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_11$1, [(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("span", _hoisted_12$1, [(0, vue.createVNode)(_sfc_main$32, {
							name: "check",
							size: 16
						})]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).filledIn), 1)]), (0, vue.createElementVNode)("div", null, [_cache[6] || (_cache[6] = (0, vue.createElementVNode)("span", { class: "sl-te-st is-warn" }, [(0, vue.createElementVNode)("span", {
							class: "sl-te-dot",
							"aria-hidden": "true"
						})], -1)), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).needsLook), 1)])])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_13$1, [
							(0, vue.createElementVNode)("div", _hoisted_14$1, [
								(0, vue.createElementVNode)("span", {
									class: "sl-te-dot",
									style: (0, vue.normalizeStyle)({ background: statusDot((0, vue.unref)(state).postStatus) }),
									"aria-hidden": "true"
								}, null, 4),
								(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(statusLabel((0, vue.unref)(state).postStatus)), 1),
								(0, vue.createElementVNode)("button", {
									type: "button",
									class: "button-link sl-te-post-e",
									"aria-expanded": statusOpen.value ? "true" : "false",
									"aria-label": (0, vue.unref)(s).editStatus,
									onClick: _cache[3] || (_cache[3] = ($event) => statusOpen.value = !statusOpen.value)
								}, (0, vue.toDisplayString)((0, vue.unref)(s).edit), 9, _hoisted_15$1)
							]),
							(0, vue.unref)(isDraft) && "publish" === (0, vue.unref)(state).postStatus ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("small", _hoisted_16$1, (0, vue.toDisplayString)((0, vue.unref)(s).draftPublishes), 1)) : (0, vue.createCommentVNode)("", true),
							statusOpen.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 1,
								class: "sl-te-post-m",
								role: "radiogroup",
								"aria-label": (0, vue.unref)(s).gameStatus
							}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(statusOptions.value, (option) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									key: option.value,
									type: "button",
									class: "sl-te-post-o",
									role: "radio",
									"aria-checked": option.value === (0, vue.unref)(state).postStatus ? "true" : "false",
									onClick: ($event) => {
										(0, vue.unref)(state).postStatus = option.value;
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
								], 8, _hoisted_18$1);
							}), 128))], 8, _hoisted_17$1)) : (0, vue.createCommentVNode)("", true),
							(0, vue.unref)(isPremium$1) && (0, vue.unref)(hasRoleUsers) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$2, {
								key: 2,
								s: (0, vue.unref)(s)
							}, null, 8, ["s"])) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("div", _hoisted_19$1, [(0, vue.createElementVNode)("a", {
								href: "#",
								onClick: (0, vue.withModifiers)(preview, ["prevent"])
							}, (0, vue.toDisplayString)((0, vue.unref)(s).preview), 1), (0, vue.unref)(trashUrl) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
								key: 0,
								href: (0, vue.unref)(trashUrl),
								class: "sl-te-trash"
							}, (0, vue.toDisplayString)((0, vue.unref)(s).moveToTrash), 9, _hoisted_20$1)) : (0, vue.createCommentVNode)("", true)])
						]),
						!(0, vue.unref)(payload).isPremium ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_21$1, [_cache[7] || (_cache[7] = (0, vue.createElementVNode)("span", { class: "sl-te-badge is-info" }, "PRO", -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(s).proLine), 1)])) : (0, vue.createCommentVNode)("", true)
					]), (0, vue.createElementVNode)("div", _hoisted_22$1, [
						(0, vue.createVNode)(_sfc_main$29, {
							id: "sl-ge-details",
							s: (0, vue.unref)(s)
						}, null, 8, ["s"]),
						(0, vue.createVNode)(_sfc_main$24, {
							id: "sl-ge-lineups",
							s: (0, vue.unref)(s)
						}, null, 8, ["s"]),
						(0, vue.createVNode)(_sfc_main$23, {
							id: "sl-ge-officials",
							s: (0, vue.unref)(s)
						}, null, 8, ["s"]),
						(0, vue.createVNode)(_sfc_main$21, {
							id: "sl-ge-events",
							s: (0, vue.unref)(s)
						}, null, 8, ["s"]),
						(0, vue.unref)(hasPlayerStats) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$11, {
							key: 0,
							id: "sl-ge-stats",
							s: (0, vue.unref)(s)
						}, null, 8, ["s"])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createVNode)(_sfc_main$10, {
							id: "sl-ge-team",
							s: (0, vue.unref)(s)
						}, null, 8, ["s"]),
						(0, vue.createVNode)(_sfc_main$5, {
							id: "sl-ge-media",
							s: (0, vue.unref)(s)
						}, null, 8, ["s"]),
						(0, vue.unref)(isPremium$1) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createVNode)(_sfc_main$4, {
							id: "sl-ge-formations",
							s: (0, vue.unref)(s)
						}, null, 8, ["s"]), (0, vue.unref)(showButtons) ? ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$3, {
							key: 0,
							id: "sl-ge-buttons",
							s: (0, vue.unref)(s)
						}, null, 8, ["s"])) : (0, vue.createCommentVNode)("", true)], 64)) : (0, vue.createCommentVNode)("", true)
					])]),
					((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(posted.value, (value, name) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("input", {
							key: name,
							type: "hidden",
							name,
							value
						}, null, 8, _hoisted_23$1);
					}), 128))
				], 4);
			};
		}
	};
	// src/vue/admin-game/AppGameSetup.vue
	var _hoisted_1 = { class: "sl-te-card sl-gs-card" };
	var _hoisted_2 = { class: "sl-te-ch" };
	var _hoisted_3 = { class: "sl-te-ci" };
	var _hoisted_4 = { class: "sl-gs" };
	var _hoisted_5 = { class: "sl-gs-fields" };
	var _hoisted_6 = {
		key: 0,
		class: "sl-gs-now"
	};
	var _hoisted_7 = { class: "sl-gs-now-l" };
	var _hoisted_8 = {
		key: 0,
		class: "sl-gs-sep",
		"aria-hidden": "true"
	};
	var _hoisted_9 = {
		key: 1,
		class: "sl-gs-bad"
	};
	var _hoisted_10 = { class: "sl-te-frow" };
	var _hoisted_11 = { class: "sl-te-f sl-gs-w320" };
	var _hoisted_12 = {
		id: "sl-gs-tr-l",
		class: "sl-te-lab"
	};
	var _hoisted_13 = { class: "sl-gs-opt" };
	var _hoisted_14 = ["src"];
	var _hoisted_15 = { class: "sl-gs-opt" };
	var _hoisted_16 = ["src"];
	var _hoisted_17 = {
		key: 0,
		class: "sl-te-f"
	};
	var _hoisted_18 = {
		class: "sl-te-lab",
		for: "sl-gs-stage"
	};
	var _hoisted_19 = {
		value: 0,
		disabled: ""
	};
	var _hoisted_20 = ["value"];
	var _hoisted_21 = {
		key: 0,
		class: "sl-te-hint"
	};
	var _hoisted_22 = {
		key: 1,
		class: "sl-te-f"
	};
	var _hoisted_23 = {
		class: "sl-te-lab",
		for: "sl-gs-round"
	};
	var _hoisted_24 = { value: 0 };
	var _hoisted_25 = ["value"];
	var _hoisted_26 = { class: "sl-te-frow sl-gs-teams" };
	var _hoisted_27 = ["id"];
	var _hoisted_28 = { class: "sl-gs-opt" };
	var _hoisted_29 = ["src"];
	var _hoisted_30 = { class: "sl-gs-opt" };
	var _hoisted_31 = ["src"];
	var _hoisted_32 = {
		key: 0,
		class: "sl-gs-x is-form",
		"aria-hidden": "true"
	};
	var _hoisted_33 = { class: "sl-te-f" };
	var _hoisted_34 = {
		key: 0,
		class: "sl-te-hint is-warn"
	};
	var _hoisted_35 = {
		key: 1,
		class: "sl-te-hint"
	};
	var _hoisted_36 = { class: "sl-ge-check" };
	var _hoisted_37 = { class: "sl-te-hint" };
	var _hoisted_38 = { class: "sl-gs-cap" };
	var _hoisted_39 = { class: "sl-gs-vs" };
	var _hoisted_40 = {
		key: 0,
		class: "sl-gs-x"
	};
	var _hoisted_41 = { class: "sl-gs-t" };
	var _hoisted_42 = ["src"];
	var _hoisted_43 = {
		key: 1,
		class: "sl-gs-nologo",
		"aria-hidden": "true"
	};
	var _hoisted_44 = { key: 2 };
	var _hoisted_45 = {
		key: 0,
		class: "sl-gs-path"
	};
	var _hoisted_46 = ["src"];
	var _hoisted_47 = {
		key: 1,
		class: "sl-te-badge is-info"
	};
	var _hoisted_48 = {
		key: 1,
		class: "sl-gs-note is-warn"
	};
	var _hoisted_49 = {
		key: 2,
		class: "sl-gs-note is-warn"
	};
	var _hoisted_50 = { class: "sl-gs-note" };
	var _hoisted_51 = { class: "sl-te-cf" };
	var _hoisted_52 = { class: "sl-te-cf-r" };
	var _hoisted_53 = ["href"];
	var _hoisted_54 = ["disabled"];
	var _hoisted_55 = ["value"];
	var _hoisted_56 = ["value"];
	var _hoisted_57 = ["value"];
	var _hoisted_58 = ["value"];
	var _hoisted_59 = ["value"];
	var _hoisted_60 = ["value"];
	var _hoisted_61 = ["value"];
	var _sfc_main = {
		__name: "AppGameSetup",
		setup(__props) {
			/**
			* Setup card: a new game and Change Structure (board 7b screens 12 + 14, 0.15.0 5b.5e-3). FL's
			* AppMatchSetup.vue model: fields on the left, a Home vs Away preview on the right, one Save.
			* Posts the old setup fields, so the save path (5b.5a step 4) is unchanged.
			*/
			const s = getGameStrings();
			const setup = window._slGameSetup || {};
			const structure = !!setup.post?.structure;
			const current = setup.current || {};
			const tournaments = setup.tournaments || [];
			const teams = setup.teams || [];
			const teamById = new Map(teams.map((team) => [team.id, team]));
			const awayFirst = !!setup.awayFirst;
			const slotLabel = {
				home: awayFirst ? {
					team: s.awayTeam,
					side: s.away
				} : {
					team: s.homeTeam,
					side: s.home
				},
				away: awayFirst ? {
					team: s.homeTeam,
					side: s.home
				} : {
					team: s.awayTeam,
					side: s.away
				}
			};
			const findTournamentOf = (stageId) => tournaments.find((item) => item.stages.some((stage) => stage.id === stageId)) || null;
			const tournamentId = (0, vue.ref)(findTournamentOf(current.stage?.id)?.id || tournaments.find((item) => item.id === current.tournament?.id)?.id || 0);
			const stageId = (0, vue.ref)(findTournamentOf(current.stage?.id) ? current.stage.id : 0);
			const roundId = (0, vue.ref)(current.round?.missing ? 0 : current.round?.id || 0);
			const homeId = (0, vue.ref)(teamById.has(current.home?.id) ? current.home.id : 0);
			const awayId = (0, vue.ref)(teamById.has(current.away?.id) ? current.away.id : 0);
			const allTeams = (0, vue.ref)(false);
			const submitted = (0, vue.ref)("");
			const tournament = (0, vue.computed)({
				get: () => tournaments.find((item) => item.id === tournamentId.value) || null,
				set: (option) => {
					tournamentId.value = option ? option.id : 0;
				}
			});
			const stages = (0, vue.computed)(() => tournament.value?.stages || []);
			const stage = (0, vue.computed)(() => stages.value.find((item) => item.id === stageId.value) || null);
			const rounds = (0, vue.computed)(() => "knockout" === stage.value?.type ? stage.value.rounds : []);
			const groups = (0, vue.computed)(() => {
				const list = stage.value?.groups || [];
				return rounds.value.length ? list.filter((group) => group.round === roundId.value) : list;
			});
			const stageTeamIds = (0, vue.computed)(() => [...new Set(groups.value.flatMap((group) => group.teams))]);
			const homeGroups = (0, vue.computed)(() => groups.value.filter((group) => group.teams.includes(homeId.value)));
			const toTeams = (ids) => ids.map((id) => teamById.get(id)).filter(Boolean);
			const homeOptions = (0, vue.computed)(() => allTeams.value ? teams : toTeams(stageTeamIds.value));
			const awayOptions = (0, vue.computed)(() => {
				if (allTeams.value) return teams.filter((team) => team.id !== homeId.value);
				return toTeams([...new Set(homeGroups.value.flatMap((group) => group.teams))].filter((id) => id !== homeId.value));
			});
			const group = (0, vue.computed)(() => groups.value.find((item) => item.teams.includes(homeId.value) && item.teams.includes(awayId.value)) || null);
			const groupId = (0, vue.computed)(() => group.value?.id || 0);
			const homeTeam = (0, vue.computed)(() => teamById.get(homeId.value) || null);
			const awayTeam = (0, vue.computed)(() => teamById.get(awayId.value) || null);
			const asOption = (idRef, options) => (0, vue.computed)({
				get: () => options.value.find((team) => team.id === idRef.value) || null,
				set: (option) => {
					idRef.value = option ? option.id : 0;
				}
			});
			const sides = [{
				key: "home",
				label: slotLabel.home.team,
				model: asOption(homeId, homeOptions),
				options: homeOptions
			}, {
				key: "away",
				label: slotLabel.away.team,
				model: asOption(awayId, awayOptions),
				options: awayOptions
			}];
			const noCommonGroup = (0, vue.computed)(() => !!(homeTeam.value && awayTeam.value && homeId.value !== awayId.value && groups.value.length && !group.value));
			const ready = (0, vue.computed)(() => !!(stage.value && homeTeam.value && awayTeam.value && homeId.value !== awayId.value));
			const moved = (0, vue.computed)(() => stageId.value !== (current.stage?.id || 0) || groupId.value !== (current.group?.id || 0) || roundId.value !== (current.round?.id || 0) || homeId.value !== (current.home?.id || 0) || awayId.value !== (current.away?.id || 0));
			const previewTeams = (0, vue.computed)(() => [{
				key: "home",
				side: slotLabel.home.side,
				team: homeTeam.value,
				empty: homeTeam.value ? "" : slotLabel.home.team
			}, {
				key: "away",
				side: slotLabel.away.side,
				team: awayTeam.value,
				empty: awayTeam.value ? "" : slotLabel.away.team
			}]);
			const previewPath = (0, vue.computed)(() => {
				const round = rounds.value.length > 1 ? rounds.value.find((item) => item.id === roundId.value) : null;
				const named = (stage.value?.groups || []).length > 1 ? group.value : null;
				return [
					tournament.value?.title,
					stage.value?.title,
					round?.title,
					named?.title
				].filter(Boolean).join(" › ");
			});
			const partText = (part, idText) => part.title || idText(part.id);
			const currentStage = findTournamentOf(current.stage?.id)?.stages.find((item) => item.id === current.stage.id) || null;
			const nowParts = (0, vue.computed)(() => {
				const parts = [{ text: current.tournament?.title }, { text: current.stage?.title }];
				const named = {
					round: "knockout" === currentStage?.type && (currentStage?.rounds.length || 0) > 1,
					group: (currentStage?.groups.length || 0) > 1
				};
				for (const [key, part, idText] of [[
					"round",
					current.round,
					s.roundId
				], [
					"group",
					current.group,
					s.groupId
				]]) if (part?.id && (part.missing || part.title && named[key])) parts.push({
					text: part.missing ? s.deleted(partText(part, idText)) : part.title,
					bad: part.missing
				});
				parts.push({ text: [current.home?.title, current.away?.title].filter(Boolean).join(" - ") });
				return parts.filter((part) => part.text);
			});
			(0, vue.watch)(tournamentId, () => {
				if (!stages.value.some((item) => item.id === stageId.value)) stageId.value = 1 === stages.value.length ? stages.value[0].id : 0;
			});
			(0, vue.watch)(stageId, () => {
				const stageRounds = stage.value?.rounds || [];
				if (!stageRounds.some((item) => item.id === roundId.value)) roundId.value = 1 === stageRounds.length ? stageRounds[0].id : 0;
			});
			(0, vue.watch)(homeOptions, () => {
				if (!homeOptions.value.some((team) => team.id === homeId.value)) homeId.value = 0;
			});
			(0, vue.watch)(awayOptions, () => {
				if (!awayOptions.value.some((team) => team.id === awayId.value)) awayId.value = 0;
			});
			if (homeId.value && !homeOptions.value.some((team) => team.id === homeId.value) || awayId.value && !awayOptions.value.some((team) => team.id === awayId.value)) allTeams.value = true;
			(0, vue.onMounted)(() => {
				document.body.classList.add("sl-te-active");
			});
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1, [
					(0, vue.createElementVNode)("div", _hoisted_2, [(0, vue.createElementVNode)("span", _hoisted_3, [(0, vue.createVNode)(_sfc_main$32, {
						name: "game",
						size: 20
					})]), (0, vue.createElementVNode)("h2", null, (0, vue.toDisplayString)(structure ? (0, vue.unref)(s).changeStructure : (0, vue.unref)(s).newGame), 1)]),
					(0, vue.createElementVNode)("div", _hoisted_4, [(0, vue.createElementVNode)("div", _hoisted_5, [
						structure ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_6, [(0, vue.createElementVNode)("span", _hoisted_7, (0, vue.toDisplayString)((0, vue.unref)(s).now), 1), (0, vue.createElementVNode)("span", null, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(nowParts.value, (part, index) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: index }, [index ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_8, "›")) : (0, vue.createCommentVNode)("", true), part.bad ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("b", _hoisted_9, (0, vue.toDisplayString)(part.text), 1)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(part.text), 1)], 64))], 64);
						}), 128))])])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_10, [
							(0, vue.createElementVNode)("div", _hoisted_11, [(0, vue.createElementVNode)("span", _hoisted_12, (0, vue.toDisplayString)((0, vue.unref)(s).tournament), 1), (0, vue.createVNode)((0, vue.unref)(script), {
								modelValue: tournament.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => tournament.value = $event),
								options: (0, vue.unref)(tournaments),
								"track-by": "id",
								label: "title",
								placeholder: (0, vue.unref)(s).pickTournament,
								"show-labels": false,
								"allow-empty": false,
								"aria-labelledby": "sl-gs-tr-l"
							}, {
								singleLabel: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_13, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
									key: 0,
									src: option.logo,
									alt: ""
								}, null, 8, _hoisted_14)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.title), 1)])]),
								option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_15, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
									key: 0,
									src: option.logo,
									alt: ""
								}, null, 8, _hoisted_16)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.title), 1)])]),
								noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).noResult), 1)]),
								_: 1
							}, 8, [
								"modelValue",
								"options",
								"placeholder"
							])]),
							tournament.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_17, [
								(0, vue.createElementVNode)("label", _hoisted_18, (0, vue.toDisplayString)((0, vue.unref)(s).stage), 1),
								(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
									id: "sl-gs-stage",
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => stageId.value = $event),
									class: "sl-gs-w260"
								}, [(0, vue.createElementVNode)("option", _hoisted_19, (0, vue.toDisplayString)((0, vue.unref)(s).pickStage), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(stages.value, (item) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
										key: item.id,
										value: item.id
									}, (0, vue.toDisplayString)(item.title), 9, _hoisted_20);
								}), 128))], 512), [[
									vue.vModelSelect,
									stageId.value,
									void 0,
									{ number: true }
								]]),
								1 === stages.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_21, (0, vue.toDisplayString)((0, vue.unref)(s).stagePicked), 1)) : (0, vue.createCommentVNode)("", true)
							])) : (0, vue.createCommentVNode)("", true),
							rounds.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_22, [(0, vue.createElementVNode)("label", _hoisted_23, (0, vue.toDisplayString)((0, vue.unref)(s).round), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("select", {
								id: "sl-gs-round",
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => roundId.value = $event),
								class: "sl-gs-w260"
							}, [(0, vue.createElementVNode)("option", _hoisted_24, (0, vue.toDisplayString)((0, vue.unref)(s).pickRound), 1), ((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rounds.value, (item) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("option", {
									key: item.id,
									value: item.id
								}, (0, vue.toDisplayString)(item.title || (0, vue.unref)(s).roundId(item.id)), 9, _hoisted_25);
							}), 128))], 512), [[
								vue.vModelSelect,
								roundId.value,
								void 0,
								{ number: true }
							]])])) : (0, vue.createCommentVNode)("", true)
						]),
						stage.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("div", _hoisted_26, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(sides, (side) => {
							return (0, vue.createElementVNode)("div", {
								key: side.key,
								class: "sl-te-f sl-gs-team"
							}, [
								(0, vue.createElementVNode)("span", {
									id: "sl-gs-" + side.key + "-l",
									class: "sl-te-lab"
								}, (0, vue.toDisplayString)(side.label), 9, _hoisted_27),
								(0, vue.createVNode)((0, vue.unref)(script), {
									modelValue: side.model.value,
									"onUpdate:modelValue": ($event) => side.model.value = $event,
									options: side.options.value,
									"track-by": "id",
									label: "title",
									placeholder: (0, vue.unref)(s).pickTeam,
									"show-labels": false,
									disabled: !side.options.value.length,
									"aria-labelledby": "sl-gs-" + side.key + "-l"
								}, {
									singleLabel: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_28, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
										key: 0,
										src: option.logo,
										alt: ""
									}, null, 8, _hoisted_29)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.title), 1)])]),
									option: (0, vue.withCtx)(({ option }) => [(0, vue.createElementVNode)("span", _hoisted_30, [option.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
										key: 0,
										src: option.logo,
										alt: ""
									}, null, 8, _hoisted_31)) : (0, vue.createCommentVNode)("", true), (0, vue.createTextVNode)((0, vue.toDisplayString)(option.title), 1)])]),
									noResult: (0, vue.withCtx)(() => [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).noResult), 1)]),
									_: 1
								}, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"options",
									"placeholder",
									"disabled",
									"aria-labelledby"
								]),
								"home" === side.key ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_32, (0, vue.toDisplayString)((0, vue.unref)(s).vs), 1)) : (0, vue.createCommentVNode)("", true)
							]);
						}), 64))]), (0, vue.createElementVNode)("div", _hoisted_33, [
							!allTeams.value && !stageTeamIds.value.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_34, (0, vue.toDisplayString)((0, vue.unref)(s).noStageTeams), 1)) : !allTeams.value && homeGroups.value.length && groups.value.length > 1 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_35, (0, vue.toDisplayString)(1 === homeGroups.value.length && homeGroups.value[0].title ? awayFirst ? (0, vue.unref)(s).homeFromGroup(homeGroups.value[0].title) : (0, vue.unref)(s).awayFromGroup(homeGroups.value[0].title) : awayFirst ? (0, vue.unref)(s).homeFromGroups : (0, vue.unref)(s).awayFromGroups), 1)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("label", _hoisted_36, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => allTeams.value = $event),
								type: "checkbox"
							}, null, 512), [[vue.vModelCheckbox, allTeams.value]]), (0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(s).showAllTeams), 1)]),
							(0, vue.createElementVNode)("span", _hoisted_37, (0, vue.toDisplayString)((0, vue.unref)(s).showAllTeamsHint), 1)
						])], 64)) : (0, vue.createCommentVNode)("", true)
					]), (0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-gs-prev", { "is-empty": !homeTeam.value && !awayTeam.value }]) }, [
						(0, vue.createElementVNode)("span", _hoisted_38, (0, vue.toDisplayString)(structure ? (0, vue.unref)(s).afterMove : (0, vue.unref)(s).preview), 1),
						(0, vue.createElementVNode)("div", _hoisted_39, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(previewTeams.value, (item, index) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: item.key }, [index ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_40, (0, vue.toDisplayString)((0, vue.unref)(s).vs), 1)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("div", _hoisted_41, [
								item.team?.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
									key: 0,
									src: item.team.logo,
									alt: ""
								}, null, 8, _hoisted_42)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_43, [(0, vue.createVNode)(_sfc_main$32, {
									name: "team",
									size: 28
								})])),
								(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(item.team?.title || item.empty), 1),
								item.team ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_44, (0, vue.toDisplayString)(item.side), 1)) : (0, vue.createCommentVNode)("", true)
							])], 64);
						}), 128))]),
						tournament.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_45, [
							tournament.value.logo ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("img", {
								key: 0,
								src: tournament.value.logo,
								alt: ""
							}, null, 8, _hoisted_46)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(previewPath.value), 1),
							structure && moved.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_47, (0, vue.toDisplayString)((0, vue.unref)(s).moved), 1)) : (0, vue.createCommentVNode)("", true)
						])) : (0, vue.createCommentVNode)("", true),
						homeTeam.value && awayTeam.value && homeTeam.value.id === awayTeam.value.id ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_48, (0, vue.toDisplayString)((0, vue.unref)(s).sameTeam), 1)) : noCommonGroup.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_49, (0, vue.toDisplayString)((0, vue.unref)(s).noCommonGroup), 1)) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("p", _hoisted_50, (0, vue.toDisplayString)(structure ? (0, vue.unref)(s).previewNoteMove : (0, vue.unref)(s).previewNoteNew), 1)
					], 2)]),
					(0, vue.createElementVNode)("div", _hoisted_51, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(structure ? (0, vue.unref)(s).footMove : (0, vue.unref)(s).footNew), 1), (0, vue.createElementVNode)("span", _hoisted_52, [structure ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
						key: 0,
						href: (0, vue.unref)(setup).post.editUrl,
						class: "button"
					}, (0, vue.toDisplayString)((0, vue.unref)(s).cancel), 9, _hoisted_53)) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("button", {
						type: "submit",
						class: "button button-primary",
						disabled: !ready.value,
						onClick: _cache[4] || (_cache[4] = ($event) => submitted.value = ready.value ? "yes" : "")
					}, (0, vue.toDisplayString)(structure ? (0, vue.unref)(s).moveGame : (0, vue.unref)(s).saveContinue), 9, _hoisted_54)])]),
					_cache[5] || (_cache[5] = (0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_game_setup",
						value: "yes"
					}, null, -1)),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_tournament_id",
						value: tournament.value ? tournament.value.id : ""
					}, null, 8, _hoisted_55),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_stage_id",
						value: stageId.value || ""
					}, null, 8, _hoisted_56),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_round_id",
						value: roundId.value || ""
					}, null, 8, _hoisted_57),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_group_id",
						value: groupId.value || ""
					}, null, 8, _hoisted_58),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_team_home_id",
						value: homeId.value || ""
					}, null, 8, _hoisted_59),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "_sl_team_away_id",
						value: awayId.value || ""
					}, null, 8, _hoisted_60),
					(0, vue.createElementVNode)("input", {
						type: "hidden",
						name: "anwp-game-setup-submit",
						value: submitted.value
					}, null, 8, _hoisted_61)
				]);
			};
		}
	};
	// src/vue/admin-game/main.js
	window.addEventListener("DOMContentLoaded", () => {
		if (!document.getElementById("sl-app-game")) return;
		if (window._slGameEditor) (0, vue.createApp)(_sfc_main$1).mount("#sl-app-game");
		else if (window._slGameSetup) (0, vue.createApp)(_sfc_main).mount("#sl-app-game");
	});
});
})();
