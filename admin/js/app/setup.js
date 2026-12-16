(function(){"use strict";
(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? factory(require("vue")) : typeof define === "function" && define.amd ? define(["vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Vue));
})(this, function(vue) {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = ".mx-icon-left:before,.mx-icon-right:before,.mx-icon-double-left:before,.mx-icon-double-right:before,.mx-icon-double-left:after,.mx-icon-double-right:after{content:\"\";vertical-align:middle;box-sizing:border-box;transform-origin:50%;border:0 solid;border-width:2px 0 0 2px;border-radius:1px;width:10px;height:10px;display:inline-block;position:relative;top:-1px;transform:rotate(-45deg)scale(.7)}.mx-icon-double-left:after{left:-4px}.mx-icon-double-right:before{left:4px}.mx-icon-right:before,.mx-icon-double-right:before,.mx-icon-double-right:after{transform:rotate(135deg)scale(.7)}.mx-btn{box-sizing:border-box;cursor:pointer;color:#73879c;white-space:nowrap;background-color:#0000;border:1px solid #0000001a;border-radius:4px;outline:none;margin:0;padding:7px 15px;font-size:14px;font-weight:500;line-height:1}.mx-btn:hover{color:#1284e7;border-color:#1284e7}.mx-btn-text{text-align:left;line-height:inherit;border:0;padding:0 4px}.mx-scrollbar{height:100%}.mx-scrollbar:hover .mx-scrollbar-track{opacity:1}.mx-scrollbar-wrap{height:100%;overflow:hidden auto}.mx-scrollbar-track{z-index:1;opacity:0;border-radius:4px;width:6px;transition:opacity .24s ease-out;position:absolute;top:2px;bottom:2px;right:2px}.mx-scrollbar-track .mx-scrollbar-thumb{cursor:pointer;border-radius:inherit;background-color:#9093994d;width:100%;height:0;transition:background-color .3s;position:absolute}.mx-zoom-in-down-enter-active,.mx-zoom-in-down-leave-active{opacity:1;transform-origin:top;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1);transform:scaleY(1)}.mx-zoom-in-down-enter,.mx-zoom-in-down-enter-from,.mx-zoom-in-down-leave-to{opacity:0;transform:scaleY(0)}.mx-datepicker{width:210px;display:inline-block;position:relative}.mx-datepicker svg{vertical-align:-.15em;fill:currentColor;width:1em;height:1em;overflow:hidden}.mx-datepicker-range{width:320px}.mx-datepicker-inline{width:auto}.mx-input-wrapper{position:relative}.mx-input-wrapper .mx-icon-clear{display:none}.mx-input-wrapper:hover .mx-icon-clear{display:block}.mx-input-wrapper:hover .mx-icon-clear+.mx-icon-calendar{display:none}.mx-input{box-sizing:border-box;color:#555;background-color:#fff;border:1px solid #ccc;border-radius:4px;width:100%;height:34px;padding:6px 30px 6px 10px;font-size:14px;line-height:1.4;display:inline-block;box-shadow:inset 0 1px 1px #00000013}.mx-input:hover,.mx-input:focus{border-color:#409aff}.mx-input:disabled,.mx-input.disabled{color:#ccc;cursor:not-allowed;background-color:#f3f3f3;border-color:#ccc}.mx-input:focus{outline:none}.mx-input::-ms-clear{display:none}.mx-icon-calendar,.mx-icon-clear{color:#00000080;vertical-align:middle;font-size:16px;line-height:1;position:absolute;top:50%;right:8px;transform:translateY(-50%)}.mx-icon-clear{cursor:pointer}.mx-icon-clear:hover{color:#000c}.mx-datepicker-main{color:#73879c;background-color:#fff;border:1px solid #e8e8e8;font:14px/1.5 Helvetica Neue,Helvetica,Arial,Microsoft Yahei,sans-serif}.mx-datepicker-popup{z-index:2001;margin-top:1px;margin-bottom:1px;position:absolute;box-shadow:0 6px 12px #0000002d}.mx-datepicker-sidebar{float:left;box-sizing:border-box;width:100px;padding:6px;overflow:auto}.mx-datepicker-sidebar+.mx-datepicker-content{border-left:1px solid #e8e8e8;margin-left:100px}.mx-datepicker-body{-webkit-user-select:none;user-select:none;position:relative}.mx-btn-shortcut{padding:0 6px;line-height:24px;display:block}.mx-datepicker-header{border-bottom:1px solid #e8e8e8;padding:6px 8px}.mx-datepicker-footer{text-align:right;border-top:1px solid #e8e8e8;padding:6px 8px}.mx-calendar-range,.mx-time-range{display:flex}@media (max-width:750px){.mx-calendar-range,.mx-time-range{flex-direction:column}}.mx-calendar{box-sizing:border-box;width:248px;padding:6px 12px}.mx-calendar+.mx-calendar{border-left:1px solid #e8e8e8}.mx-calendar-header,.mx-time-header{box-sizing:border-box;text-align:center;height:34px;line-height:34px;overflow:hidden}.mx-btn-icon-left,.mx-btn-icon-double-left{float:left}.mx-btn-icon-right,.mx-btn-icon-double-right{float:right}.mx-calendar-header-label{font-size:14px}.mx-calendar-decade-separator{margin:0 2px}.mx-calendar-decade-separator:after{content:\"~\"}.mx-calendar-content{box-sizing:border-box;height:224px;position:relative}.mx-calendar-content .cell{cursor:pointer}.mx-calendar-content .cell:hover{color:#73879c;background-color:#f3f9fe}.mx-calendar-content .cell.active{color:#fff;background-color:#1284e7}.mx-calendar-content .cell.in-range,.mx-calendar-content .cell.hover-in-range{color:#73879c;background-color:#dbedfb}.mx-calendar-content .cell.disabled{cursor:not-allowed;color:#ccc;background-color:#f3f3f3}.mx-calendar-week-mode .mx-date-row{cursor:pointer}.mx-calendar-week-mode .mx-date-row:hover{background-color:#f3f9fe}.mx-calendar-week-mode .mx-date-row.mx-active-week{background-color:#dbedfb}.mx-calendar-week-mode .mx-date-row .cell:hover,.mx-calendar-week-mode .mx-date-row .cell.active{color:inherit;background-color:#0000}.mx-week-number{opacity:.5}.mx-table{table-layout:fixed;border-collapse:separate;border-spacing:0;box-sizing:border-box;text-align:center;width:100%;height:100%}.mx-table th{vertical-align:middle;padding:0;font-weight:500}.mx-table td{vertical-align:middle;padding:0}.mx-table-date td,.mx-table-date th{height:32px;font-size:12px}.mx-table-date .today{color:#2a90e9}.mx-table-date .cell.not-current-month{color:#ccc;background:0 0}.mx-time{background:#fff;flex:1;width:224px}.mx-time+.mx-time{border-left:1px solid #e8e8e8}.mx-date-time{width:248px;height:270px;position:relative}.mx-date-time .mx-time{width:100%;height:100%;position:absolute;top:0;left:0}.mx-date-time-range{width:496px;height:270px;position:relative}.mx-date-time-range .mx-time-range{width:100%;height:100%;position:absolute;top:0;left:0}.mx-time-header{border-bottom:1px solid #e8e8e8}.mx-time-content{box-sizing:border-box;height:224px;overflow:hidden}.mx-time-columns{width:100%;height:100%;display:flex;overflow:hidden}.mx-time-column{text-align:center;border-left:1px solid #e8e8e8;flex:1;position:relative}.mx-time-column:first-child{border-left:0}.mx-time-column .mx-time-list{margin:0;padding:0;list-style:none}.mx-time-column .mx-time-list:after{content:\"\";height:192px;display:block}.mx-time-column .mx-time-item{cursor:pointer;height:32px;font-size:12px;line-height:32px}.mx-time-column .mx-time-item:hover{color:#73879c;background-color:#f3f9fe}.mx-time-column .mx-time-item.active{color:#1284e7;background-color:#0000;font-weight:700}.mx-time-column .mx-time-item.disabled{cursor:not-allowed;color:#ccc;background-color:#f3f3f3}.mx-time-option{cursor:pointer;padding:8px 10px;font-size:14px;line-height:20px}.mx-time-option:hover{color:#73879c;background-color:#f3f9fe}.mx-time-option.active{color:#1284e7;background-color:#0000;font-weight:700}.mx-time-option.disabled{cursor:not-allowed;color:#ccc;background-color:#f3f3f3}.sl-su{flex-direction:column;gap:16px;max-width:760px;margin-top:14px;display:flex}.wp-core-ui .sl-su .notice.inline,.sl-su .sl-su-m0,.sl-su .postbox.sl-su-box{margin:0}.sl-su .postbox .inside.sl-su-inside{margin:0;padding:20px}.sl-su-steps{flex-wrap:wrap;gap:4px 0;margin:0;padding:0;list-style:none;display:flex}.sl-su-steps li{color:#646970;align-items:center;gap:8px;margin:0;padding-right:14px;font-size:13px;display:flex}.sl-su-steps li+li:before{content:\"\";background:#949494;width:16px;height:1px;margin-right:6px}.sl-su-steps li.is-done{color:#3c434a}.sl-su-steps li.is-cur{color:#1d2327;font-weight:600}.sl-su-steps li.is-bad{color:#c53030;font-weight:600}.sl-su-dot{color:#3c434a;background:#fff;border:1px solid #949494;border-radius:50%;flex:none;justify-content:center;align-items:center;width:24px;height:24px;font-size:12px;font-weight:600;display:inline-flex}.sl-su-dot .dashicons{width:16px;height:16px;font-size:16px}.sl-su-steps .is-done .sl-su-dot{color:#fff;background:#3858e9;border-color:#3858e9}.sl-su-steps .is-cur .sl-su-dot{color:#3858e9;border:2px solid #3858e9}.sl-su-steps .is-bad .sl-su-dot{color:#cc1818;border:2px solid #cc1818}.sl-su-body{flex-direction:column;gap:20px;padding:4px 4px 8px;display:flex}.sl-su h2.sl-su-q{color:#1d2327;margin:0;padding:0;font-size:18px;font-weight:600;line-height:28px}.sl-su h2.sl-su-q:focus{outline:none}.sl-su h2.sl-su-q:focus-visible{outline-offset:2px;outline:2px solid #3858e9}.sl-su .postbox-header h2.hndle{margin:0;padding:8px 12px;font-size:14px;line-height:1.4}.sl-su .postbox-header h2.hndle:focus{outline:none}.sl-su p.sl-su-qhint{color:#3c434a;margin:4px 0 0;font-size:13px;line-height:1.5}.sl-su-foot{border-top:1px solid #f0f0f1;flex-wrap:wrap;align-items:center;gap:12px;padding:12px;display:flex}.wp-core-ui .sl-su-foot .sl-su-skip{margin-left:auto}.sl-su-field{min-width:0}.sl-su-field label.sl-su-lab{color:#4a5568;margin-bottom:5px;font-size:14px;line-height:20px;display:block}.sl-su-field input[type=text],.sl-su-field input[type=search],.sl-su-field input[type=number],.sl-su-field textarea,.sl-su-field select{width:100%;max-width:none}.sl-su-field input[type=text],.sl-su-field input[type=search],.sl-su-field input[type=number],.sl-su-field select{min-height:40px}.sl-su-field textarea{min-height:196px;padding:9px 12px;font-size:14px;line-height:20px}.sl-su-field p.sl-su-hint{color:#4a5568;margin:5px 0 0;font-size:12px;line-height:16px}.sl-su-field.has-error input,.sl-su-field.has-error textarea,.sl-su-field.has-error select{border-color:#cc1818;box-shadow:0 0 0 1px #cc1818}.sl-su p.sl-su-err{color:#c53030;margin:5px 0 0;font-size:12px;line-height:16px}.sl-su-row2{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;display:grid}.sl-su .sl-su-check{color:#3c434a;align-items:center;gap:8px;font-size:13px;display:flex}.sl-su .sl-su-check input{margin:0}.sl-su dl.sl-su-sum{grid-template-columns:140px minmax(0,1fr);gap:8px 16px;margin:0;padding:0;font-size:13px;display:grid}.sl-su dl.sl-su-sum dt{color:#646970;margin:0}.sl-su dl.sl-su-sum dd{color:#1d2327;overflow-wrap:anywhere;margin:0}.sl-su-gets{grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;display:grid}.sl-su-gets>div{background:#fff;border:1px solid #c3c4c7;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;padding:14px;display:flex}.sl-su-gets b{color:#1d2327;margin-top:4px;font-size:14px;font-weight:600}.sl-su-gs{color:#3c434a;font-size:13px;line-height:1.4}.sl-su-itile{color:#3858e9;background:#f0f6fc;border-radius:2px;flex:none;justify-content:center;align-items:center;width:40px;height:40px;display:inline-flex}.sl-su-two{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start;gap:24px;display:grid}.sl-su-list{box-sizing:border-box;background:#f6f7f7;border:1px solid #dcdcde;min-height:196px;padding:12px}.sl-su p.sl-su-h{color:#1d2327;margin:0 0 10px;font-size:13px;font-weight:600}.sl-su-chips{flex-wrap:wrap;gap:6px;display:flex}.sl-su-chip{box-sizing:border-box;color:#1d2327;background:#fff;border:1px solid #c3c4c7;border-radius:15px;align-items:center;gap:6px;max-width:100%;height:30px;padding:0 10px 0 3px;font-size:13px;display:inline-flex}.sl-su-chip>span:not(.sl-su-av){white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.sl-su-chip.is-dup{background:#fcf9e8;border-color:#dba617}.sl-su-chip.is-picked{padding:0 3px 0 12px}.sl-su-av{color:#fff;border-radius:50%;flex:none;justify-content:center;align-items:center;width:24px;height:24px;font-size:10px;font-weight:700;display:inline-flex}.sl-su .sl-su-dupt{color:#8a6100;flex:none;font-size:11px;font-weight:600}.sl-su p.sl-su-warn{color:#8a6100;align-items:flex-start;gap:6px;margin:10px 0 0;font-size:12px;line-height:17px;display:flex}.sl-su p.sl-su-warn .dashicons{flex:none;width:16px;height:16px;font-size:16px}.sl-su p.sl-su-note{color:#646970;margin:10px 0 0;font-size:12px}.sl-su-fs{border:0;min-width:0;margin:0;padding:0}.sl-su legend.sl-su-group{letter-spacing:.05em;text-transform:uppercase;color:#646970;margin:0 0 8px;padding:0;font-size:12px;font-weight:600}.sl-su-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;display:grid}.sl-su-sc{box-sizing:border-box;cursor:pointer;background:#fff;border:1px solid #c3c4c7;border-radius:2px;grid-template-columns:40px minmax(0,1fr) 16px;align-items:center;gap:10px;min-height:58px;padding:8px 12px 8px 8px;display:grid;position:relative}.sl-su-sc:hover{border-color:#949494}.sl-su-sc .sl-su-ct{gap:1px;min-width:0}.sl-su-sc .sl-su-cn{color:#1d2327;font-size:14px;font-weight:600;line-height:20px}.sl-su-sc .sl-su-cd{color:#50575e;font-size:12px;line-height:16px}.sl-su-sc .sl-su-rd{box-sizing:border-box;background:#fff;border:1px solid #949494;border-radius:50%;width:16px;height:16px}.sl-su-sc.is-on{background:#f0f6fc;border-color:#3858e9;box-shadow:0 0 0 1px #3858e9}.sl-su-sc.is-on .sl-su-itile{background:#fff}.sl-su-sc.is-on .sl-su-rd{border:5px solid #3858e9}.sl-su-sc:has(input:focus-visible){outline-offset:2px;outline:2px solid #3858e9}.wp-core-ui .sl-su-sc input[type=radio]{opacity:0;cursor:pointer;width:100%;height:100%;margin:0;position:absolute;top:0;bottom:0;left:0;right:0}.sl-su .sl-su-load{cursor:pointer;background:#f6f7f7;border:1px solid #dcdcde;border-radius:2px;align-items:flex-start;gap:10px;padding:12px 14px;display:flex}.sl-su .sl-su-load input[type=checkbox]{flex:none;margin:2px 0 0}.sl-su-lt{color:#1d2327;flex-direction:column;gap:2px;font-size:14px;line-height:20px;display:flex}.sl-su-ld{color:#50575e;font-size:12px;line-height:16px}.sl-su p.sl-su-loadn{color:#3c434a;background:#f6f7f7;border:1px solid #dcdcde;border-radius:2px;align-items:flex-start;gap:8px;margin:0;padding:12px 14px;font-size:13px;line-height:20px;display:flex}.sl-su p.sl-su-loadn .dashicons{color:#50575e;flex:none}.sl-su-grow{align-items:flex-start;gap:20px;display:flex}.sl-su-grow .sl-su-field.is-legs{width:300px}.sl-su-grow .sl-su-field.is-time{width:140px}.sl-su p.sl-su-tz{color:#3c434a;margin:-8px 0 0;font-size:13px;line-height:20px}.wp-core-ui .sl-su .notice.inline.sl-su-tzw{margin:-8px 0 0}.wp-core-ui .sl-su .notice.inline.sl-su-tzw p{margin:.5em 0}.sl-su-sched{background:#f6f7f7;border:1px solid #dcdcde;border-radius:2px;grid-template-columns:24px minmax(0,1fr);gap:10px;padding:12px 14px;display:grid}.sl-su-sched .sl-su-si{color:#50575e;display:inline-flex}.sl-su-sched.is-tight{background:#fcf9e8;border-color:#dba617;border-left-width:4px}.sl-su-sched.is-tight .sl-su-si{color:#8a6100}.sl-su-st{color:#3c434a;flex-direction:column;gap:4px;min-width:0;font-size:13px;line-height:20px;display:flex}.sl-su-st>b{color:#1d2327;font-size:14px;font-weight:600}.wp-core-ui .sl-su-st .button-link{align-self:flex-start}.sl-su-rounds{flex-wrap:wrap;gap:4px;margin-top:2px;display:flex}.sl-su-rounds>span{color:#1d2327;font-variant-numeric:tabular-nums;background:#fff;border:1px solid #dcdcde;border-radius:2px;align-items:center;gap:4px;height:24px;padding:0 8px;font-size:12px;display:inline-flex}.sl-su-rounds>span.is-late{color:#6e4b00;background:#fff8e1;border-color:#dba617}.sl-su-rounds i{color:#646970;font-style:normal}.sl-su-choices{grid-template-columns:minmax(0,1fr);gap:10px;display:grid}.sl-su-choice{box-sizing:border-box;color:#1e1e1e;cursor:pointer;background:#fff;border:1px solid #949494;border-radius:2px;align-items:flex-start;gap:10px;min-height:48px;padding:13px 14px;font-size:14px;line-height:20px;display:flex;position:relative}.sl-su-choice input{flex:none;margin:2px 0 0}.sl-su-choice.is-on{background:#f0f6fc;border-color:#3858e9;box-shadow:0 0 0 1px #3858e9}.sl-su-ct{flex-direction:column;gap:2px;display:flex}.sl-su-cd{color:#3c434a;font-size:13px}.sl-su .mx-datepicker.sl-su-picker{width:100%}.sl-su .mx-datepicker.sl-su-picker .mx-input{height:40px;min-height:40px;box-shadow:none;color:#1e1e1e;cursor:pointer;background:#fff;border:1px solid #8c8f94;border-radius:4px;padding:0 30px 0 12px;font-size:14px}.sl-su .mx-datepicker.sl-su-picker .mx-input:focus{border-color:#3858e9;box-shadow:0 0 0 1px #3858e9}.sl-su .mx-datepicker.sl-su-picker.is-bad .mx-input{border-color:#cc1818;box-shadow:0 0 0 1px #cc1818}.sl-su .mx-datepicker.sl-su-picker .mx-datepicker-main{z-index:30}.sl-su-prog{background:#f0f0f1;border-radius:2px;height:4px;margin-bottom:4px;overflow:hidden}.sl-su-prog>i{background:#3858e9;height:100%;transition:width .3s;display:block}.sl-su-chk{flex-direction:column;display:flex}.sl-su-chk>div{align-items:center;gap:12px;padding:12px 0;display:flex}.sl-su-chk>div+div{border-top:1px solid #f0f0f1}.sl-su-chk .sl-su-ci{color:#757575;flex:none;display:inline-flex}.sl-su-chk .is-done .sl-su-ci{color:#008a20}.sl-su-chk .sl-su-cl{color:#1d2327;font-size:14px;font-weight:600}.sl-su-next{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.wp-core-ui .sl-su-card{background:#fff;border:1px solid #c3c4c7;grid-template-columns:40px minmax(0,1fr);align-items:start;gap:12px;padding:12px 14px;text-decoration:none;display:grid}.wp-core-ui .sl-su-card:-webkit-any(a,button){cursor:pointer}.wp-core-ui .sl-su-card:is(a,button){cursor:pointer}.wp-core-ui .sl-su-card:-webkit-any(a,button):hover{border-color:#3858e9}.wp-core-ui .sl-su-card:is(a,button):hover{border-color:#3858e9}.wp-core-ui .sl-su-card:-webkit-any(a,button):focus{outline:none;box-shadow:0 0 0 2px #3858e9}.wp-core-ui .sl-su-card:is(a,button):focus{outline:none;box-shadow:0 0 0 2px #3858e9}.wp-core-ui button.sl-su-card{width:100%;font:inherit;text-align:left;border-radius:0;margin:0}.sl-su-nt{flex-direction:column;align-items:flex-start;gap:2px;min-width:0;display:flex}.sl-su-nt>b{color:#3858e9;font-size:13px;font-weight:600}.sl-su-nt>span{color:#3c434a;font-size:13px}.sl-su-dialog{box-sizing:border-box;border:0;border-radius:4px;width:min(480px,100vw - 32px);padding:24px;box-shadow:0 8px 32px #0003}.sl-su-dialog::backdrop{background:#00000059}.sl-su-dialog h2.sl-su-dialog__title{margin:0 0 12px;font-size:17px;font-weight:600;line-height:1.4}.sl-su-dialog p.sl-su-dialog__text{color:#3c434a;margin:0;font-size:13px;line-height:1.5}.sl-su-dialog p.sl-su-dialog__text+p.sl-su-dialog__text{margin-top:8px}.sl-su-dialog__actions{justify-content:flex-end;gap:8px;margin-top:20px;display:flex}@media (max-width:960px){.sl-su-gets{grid-template-columns:repeat(3,minmax(0,1fr))}.sl-su-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:782px){.sl-su-steps li{padding-right:8px}.sl-su-steps li+li:before{width:12px;margin-right:4px}.sl-su-gets{grid-template-columns:repeat(2,minmax(0,1fr))}.sl-su-row2,.sl-su-two,.sl-su-next,.sl-su-grid{grid-template-columns:minmax(0,1fr)}.sl-su-grow{flex-wrap:wrap}.sl-su-grow .sl-su-field.is-legs,.sl-su-grow .sl-su-field.is-time{width:100%}.sl-su dl.sl-su-sum{grid-template-columns:110px minmax(0,1fr)}}@media (max-width:480px){.sl-su-steps li>span:not(.sl-su-dot){display:none}.sl-su-steps .is-cur>span:not(.sl-su-dot){display:inline}}.sl-su-next>.sl-su-card:last-child:nth-child(odd){grid-column:1/-1}.sl-su dd:has(>.sl-su-open){flex-wrap:wrap;column-gap:8px;display:flex}\n/*$vite$:1*/";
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
	var _hoisted_1$4 = ["width", "height"];
	var _hoisted_2$1 = ["d"];
	var _sfc_main$2 = {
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
				}, [(0, vue.createElementVNode)("path", { d: path.value }, null, 8, _hoisted_2$1)], 8, _hoisted_1$4);
			};
		}
	};
	// node_modules/date-format-parse/es/util.js
	function isDate$1(value) {
		return value instanceof Date || Object.prototype.toString.call(value) === "[object Date]";
	}
	function toDate(value) {
		if (isDate$1(value)) return new Date(value.getTime());
		if (value == null) return /* @__PURE__ */ new Date(NaN);
		return new Date(value);
	}
	function isValidDate$1(value) {
		return isDate$1(value) && !isNaN(value.getTime());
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
	var locale$2 = {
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
	function pad$1(val) {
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
		return sign + pad$1(hours, 2) + delimeter + pad$1(minutes, 2);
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
			return pad$1(date.getFullYear(), 4).substr(2);
		},
		YYYY: function YYYY(date) {
			return pad$1(date.getFullYear(), 4);
		},
		M: function M(date) {
			return date.getMonth() + 1;
		},
		MM: function MM(date) {
			return pad$1(date.getMonth() + 1, 2);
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
			return pad$1(date.getDate(), 2);
		},
		H: function H(date) {
			return date.getHours();
		},
		HH: function HH(date) {
			return pad$1(date.getHours(), 2);
		},
		h: function h(date) {
			var hours = date.getHours();
			if (hours === 0) return 12;
			if (hours > 12) return hours % 12;
			return hours;
		},
		hh: function hh() {
			return pad$1(formatFlags.h.apply(formatFlags, arguments), 2);
		},
		m: function m(date) {
			return date.getMinutes();
		},
		mm: function mm(date) {
			return pad$1(date.getMinutes(), 2);
		},
		s: function s(date) {
			return date.getSeconds();
		},
		ss: function ss(date) {
			return pad$1(date.getSeconds(), 2);
		},
		S: function S(date) {
			return Math.floor(date.getMilliseconds() / 100);
		},
		SS: function SS(date) {
			return pad$1(Math.floor(date.getMilliseconds() / 10), 2);
		},
		SSS: function SSS(date) {
			return pad$1(date.getMilliseconds(), 3);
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
			return pad$1(formatFlags.w(date, locale), 2);
		}
	};
	function format(val, str) {
		var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
		var formatStr = str ? String(str) : "YYYY-MM-DDTHH:mm:ss.SSSZ";
		var date = toDate(val);
		if (!isValidDate$1(date)) return "Invalid Date";
		var locale = options.locale || locale$2;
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
			var _options$locale = options.locale, _locale = _options$locale === void 0 ? locale$2 : _options$locale, _options$backupDate = options.backupDate, backupDate = _options$backupDate === void 0 ? /* @__PURE__ */ new Date() : _options$backupDate;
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
		formatLocale: locale$2,
		yearFormat: "YYYY",
		monthFormat: "MMM",
		monthBeforeYear: true
	};
	var defaultLocale = "en";
	var locales = {};
	locales[defaultLocale] = lang;
	function locale$1(name, object, isLocal = false) {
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
		return locale$1(name, void 0, true);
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
	var _hoisted_1$2 = {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 1024 1024",
		width: "1em",
		height: "1em"
	};
	var _hoisted_3$2 = [/* @__PURE__ */ (0, vue.createElementVNode)("path", { d: "M940.218 107.055H730.764v-60.51H665.6v60.51H363.055v-60.51H297.89v60.51H83.78c-18.617 0-32.581 13.963-32.581 32.581v805.237c0 18.618 13.964 32.582 32.582 32.582h861.09c18.619 0 32.583-13.964 32.583-32.582V139.636c-4.655-18.618-18.619-32.581-37.237-32.581zm-642.327 65.163v60.51h65.164v-60.51h307.2v60.51h65.163v-60.51h176.873v204.8H116.364v-204.8H297.89zM116.364 912.291V442.18H912.29v470.11H116.364z" }, null, -1)];
	function render$2(_ctx, _cache) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", _hoisted_1$2, _hoisted_3$2);
	}
	var _hoisted_1$1 = {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 1024 1024",
		width: "1em",
		height: "1em"
	};
	var _hoisted_3$1 = [/* @__PURE__ */ (0, vue.createElementVNode)("path", { d: "M810.005 274.005 572.011 512l237.994 237.995-60.01 60.01L512 572.011 274.005 810.005l-60.01-60.01L451.989 512 213.995 274.005l60.01-60.01L512 451.989l237.995-237.994z" }, null, -1)];
	function render$1(_ctx, _cache) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", _hoisted_1$1, _hoisted_3$1);
	}
	var _hoisted_1$3 = {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		width: "1em",
		height: "1em"
	};
	var _hoisted_5$1 = [
		/* @__PURE__ */ (0, vue.createElementVNode)("path", {
			d: "M0 0h24v24H0z",
			fill: "none"
		}, null, -1),
		/* @__PURE__ */ (0, vue.createElementVNode)("path", { d: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" }, null, -1),
		/* @__PURE__ */ (0, vue.createElementVNode)("path", { d: "M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" }, null, -1)
	];
	function render(_ctx, _cache) {
		return (0, vue.openBlock)(), (0, vue.createElementBlock)("svg", _hoisted_1$3, _hoisted_5$1);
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
		locale: locale$1,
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
	// src/vue/helpers/wpDateFormat.js
	/**
	* Dates and times in the site's Settings > General > Date Format / Time Format (owner 2026-11-23).
	*
	* Native <input type="date|time"> follow the BROWSER locale (en-US = 11/23/2026, 6:30 PM) whatever WordPress
	* says, so admin pickers use vue-datepicker-next with a display format built from the PHP format here. Values
	* stay `YYYY-MM-DD` / `HH:mm` - only what the user sees changes.
	*
	* Pure module (no Vue, no window): `names` = the PHP `get_vue_datepicker_locale()` formatLocale + `meridiem`.
	*/
	var PICKER_TOKENS = {
		d: "DD",
		D: "ddd",
		j: "D",
		l: "dddd",
		N: "",
		S: "",
		w: "d",
		z: "",
		W: "",
		F: "MMMM",
		m: "MM",
		M: "MMM",
		n: "M",
		t: "",
		L: "",
		o: "YYYY",
		Y: "YYYY",
		y: "YY",
		a: "a",
		A: "A",
		B: "",
		g: "h",
		G: "H",
		h: "hh",
		H: "HH",
		i: "mm",
		s: "ss",
		u: "",
		v: "",
		e: "",
		I: "",
		O: "",
		P: "",
		p: "",
		T: "",
		Z: "",
		c: "YYYY-MM-DD[T]HH:mm:ss",
		r: "",
		U: ""
	};
	/**
	* PHP date format -> picker display format ("F j, Y" -> "MMMM D, YYYY", "H:i" -> "HH:mm").
	*
	* @param {string} php
	* @returns {string}
	*/
	function toPickerFormat(php) {
		let out = "";
		for (let i = 0; i < php.length; i++) {
			const char = php[i];
			if ("\\" === char) {
				i++;
				out += void 0 === php[i] ? "" : "[" + php[i] + "]";
			} else if (Object.prototype.hasOwnProperty.call(PICKER_TOKENS, char)) out += PICKER_TOKENS[char];
			else if (/[A-Za-z]/.test(char)) out += "[" + char + "]";
			else out += char;
		}
		return out.replace(/\s{2,}/g, " ").trim() || "YYYY-MM-DD";
	}
	var pad = (value) => String(value).padStart(2, "0");
	/**
	* Format a wall-clock date / time with a PHP format, as WordPress would print it.
	*
	* @param {string} ymd   'YYYY-MM-DD' ('' when formatting a time only)
	* @param {string} hm    'HH:mm' ('' = 00:00)
	* @param {string} php   PHP date format
	* @param {Object} names { months, monthsShort, weekdays, weekdaysShort, meridiem: { am, pm, AM, PM } }
	* @returns {string}
	*/
	function formatWp(ymd, hm, php, names = {}) {
		const [y, mo, d] = String(ymd || "2000-01-01").split("-").map(Number);
		const [h, mi] = String(hm || "00:00").split(":").map(Number);
		const weekday = new Date(Date.UTC(y, (mo || 1) - 1, d || 1)).getUTCDay();
		const meridiem = names.meridiem || {};
		const h12 = h % 12 || 12;
		const values = {
			d: pad(d),
			D: names.weekdaysShort?.[weekday] ?? "",
			j: String(d),
			l: names.weekdays?.[weekday] ?? "",
			N: String(weekday || 7),
			S: [
				1,
				21,
				31
			].includes(d) ? "st" : [2, 22].includes(d) ? "nd" : [3, 23].includes(d) ? "rd" : "th",
			w: String(weekday),
			F: names.months?.[mo - 1] ?? "",
			m: pad(mo),
			M: names.monthsShort?.[mo - 1] ?? "",
			n: String(mo),
			o: String(y),
			Y: String(y),
			y: pad(y % 100),
			a: h < 12 ? meridiem.am || "am" : meridiem.pm || "pm",
			A: h < 12 ? meridiem.AM || "AM" : meridiem.PM || "PM",
			g: String(h12),
			G: String(h),
			h: pad(h12),
			H: pad(h),
			i: pad(mi),
			s: "00"
		};
		let out = "";
		for (let i = 0; i < php.length; i++) {
			const char = php[i];
			if ("\\" === char) {
				i++;
				out += php[i] ?? "";
			} else out += Object.prototype.hasOwnProperty.call(values, char) ? values[char] : char;
		}
		return out;
	}
	/**
	* vue-datepicker-next `lang` from the PHP locale payload: WP month / weekday names + the site's am / pm.
	*
	* @param {Object} formatLocale get_vue_datepicker_locale()['formatLocale']
	* @param {Object} meridiem     { am, pm, AM, PM }
	* @returns {Object}
	*/
	function pickerLang(formatLocale = {}, meridiem = {}) {
		return { formatLocale: {
			...formatLocale,
			meridiem: (hours, minutes, isLowercase) => {
				const key = hours < 12 ? "am" : "pm";
				return isLowercase ? meridiem[key] || key : meridiem[key.toUpperCase()] || key.toUpperCase();
			}
		} };
	}
	// src/vue/admin-setup/setupData.js
	/**
	* Setup wizard payload (`window._slSetup`, Sports_Leagues_Setup::get_page_data()), REST, dates and the schedule.
	*/
	var P = window._slSetup || {};
	var locale = (document.documentElement.lang || "en").replace("_", "-");
	var numberFormat = new Intl.NumberFormat(locale);
	var num = (n) => numberFormat.format(Number(n) || 0);
	var intlName = (options, date) => {
		try {
			return new Intl.DateTimeFormat(locale, {
				...options,
				timeZone: "UTC"
			}).format(date);
		} catch (e) {
			return "";
		}
	};
	var months = [];
	var monthsShort = [];
	var weekdays = [];
	var weekdaysShort = [];
	for (let i = 0; i < 12; i++) {
		months.push(intlName({ month: "long" }, new Date(Date.UTC(2024, i, 1))));
		monthsShort.push(intlName({ month: "short" }, new Date(Date.UTC(2024, i, 1))));
	}
	for (let i = 0; i < 7; i++) {
		weekdays.push(intlName({ weekday: "long" }, new Date(Date.UTC(2024, 0, 7 + i))));
		weekdaysShort.push(intlName({ weekday: "short" }, new Date(Date.UTC(2024, 0, 7 + i))));
	}
	var formatLocale = {
		months,
		monthsShort,
		weekdays,
		weekdaysShort,
		weekdaysMin: weekdaysShort,
		firstDayOfWeek: Number(P.startOfWeek ?? 1)
	};
	var names = {
		...formatLocale,
		meridiem: P.meridiem || {}
	};
	var dateFormat = String(P.dateFormat || "F j, Y");
	var timeFormat = String(P.timeFormat || "H:i");
	var datePickerFormat = toPickerFormat(dateFormat);
	var timePickerFormat = toPickerFormat(timeFormat);
	var pickerLanguage = pickerLang(formatLocale, P.meridiem || {});
	var formatDate = (ymd) => ymd ? formatWp(ymd, "", dateFormat, names) : "";
	var formatTime = (hm) => hm ? formatWp("", hm, timeFormat, names) : "";
	var formatShort = (ymd) => ymd ? intlName({
		day: "numeric",
		month: "short"
	}, /* @__PURE__ */ new Date(`${ymd}T00:00:00Z`)) : "";
	var weekdayName = (ymd) => ymd ? weekdays[(/* @__PURE__ */ new Date(`${ymd}T00:00:00Z`)).getUTCDay()] : "";
	var isDate = (ymd) => /^\d{4}-\d{2}-\d{2}$/.test(ymd || "");
	/**
	* A date plus some days.
	*
	* @param {string} ymd  YYYY-MM-DD.
	* @param {number} days Days to add.
	* @return {string} YYYY-MM-DD.
	*/
	function addDays(ymd, days) {
		const date = /* @__PURE__ */ new Date(`${ymd}T00:00:00Z`);
		date.setUTCDate(date.getUTCDate() + days);
		return date.toISOString().slice(0, 10);
	}
	/**
	* The next Saturday after a date (the default first round).
	*
	* @param {string} ymd Today, YYYY-MM-DD.
	* @return {string} YYYY-MM-DD.
	*/
	function nextSaturday(ymd) {
		const date = isDate(ymd) ? /* @__PURE__ */ new Date(`${ymd}T00:00:00Z`) : /* @__PURE__ */ new Date();
		date.setUTCDate(date.getUTCDate() + ((6 - date.getUTCDay() + 7) % 7 || 7));
		return date.toISOString().slice(0, 10);
	}
	/**
	* Days between rounds (board 3b, frozen 6.0): (Ends - Starts) / (rounds - 1), floored; 7 or more is rounded down
	* to whole weeks; at least 1. No Ends = a week.
	*
	* @param {string} starts YYYY-MM-DD.
	* @param {string} ends   YYYY-MM-DD or ''.
	* @param {number} rounds Rounds.
	* @return {number} Days.
	*/
	function roundInterval(starts, ends, rounds) {
		if (!isDate(ends)) return 7;
		if (rounds < 2) return 1;
		const days = Math.round((Date.parse(`${ends}T00:00:00Z`) - Date.parse(`${starts}T00:00:00Z`)) / 864e5);
		let interval = Math.floor(Math.max(0, days) / (rounds - 1));
		if (interval >= 7) interval -= interval % 7;
		return Math.max(1, interval);
	}
	/**
	* The schedule a round robin of N teams makes between two dates.
	*
	* @param {number} teams  Teams.
	* @param {number} legs   1 or 2.
	* @param {string} starts YYYY-MM-DD.
	* @param {string} ends   YYYY-MM-DD or ''.
	* @return {{games: number, rounds: number, interval: number, dates: string[], late: number}|null} Null without dates or 2 teams.
	*/
	function schedule(teams, legs, starts, ends) {
		if (teams < 2 || !isDate(starts)) return null;
		const rounds = (teams % 2 ? teams : teams - 1) * legs;
		const interval = roundInterval(starts, ends, rounds);
		const dates = [];
		for (let round = 0; round < rounds; round++) dates.push(addDays(starts, round * interval));
		return {
			games: teams * (teams - 1) / 2 * legs,
			rounds,
			interval,
			dates,
			late: isDate(ends) ? dates.filter((date) => date > ends).length : 0
		};
	}
	/**
	* REST call on `sports-leagues/v1/`.
	*
	* @param {string} method HTTP method.
	* @param {string} path   Route under `sports-leagues/v1/`.
	* @param {Object} [body] JSON body.
	* @return {Promise<{ok: boolean, status: number, data: *}>} Response.
	*/
	async function api(method, path, body) {
		try {
			const response = await fetch(`${P.rest_root}sports-leagues/v1/${path}`, {
				method,
				credentials: "same-origin",
				headers: {
					"X-WP-Nonce": P.rest_nonce,
					"Content-Type": "application/json"
				},
				body: body ? JSON.stringify(body) : void 0
			});
			let data = null;
			try {
				data = await response.json();
			} catch (e) {
				data = null;
			}
			return {
				ok: response.ok,
				status: response.status,
				data
			};
		} catch (e) {
			return {
				ok: false,
				status: 0,
				data: null
			};
		}
	}
	// src/vue/admin-setup/SetupPicker.vue
	var _sfc_main$1 = {
		__name: "SetupPicker",
		props: {
			modelValue: {
				type: String,
				default: ""
			},
			type: {
				type: String,
				default: "date"
			},
			inputId: {
				type: String,
				default: void 0
			},
			invalid: {
				type: Boolean,
				default: false
			},
			describedBy: {
				type: String,
				default: ""
			},
			clearable: {
				type: Boolean,
				default: false
			}
		},
		emits: ["update:modelValue"],
		setup(__props, { emit: __emit }) {
			/**
			* Date / time field of the wizard (vue-datepicker-next, wp-admin-design pitfall 16). Values stay YYYY-MM-DD / HH:mm.
			*/
			const emit = __emit;
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createBlock)((0, vue.unref)(index), {
					value: __props.modelValue || null,
					type: __props.type,
					"value-type": "time" === __props.type ? "HH:mm" : "YYYY-MM-DD",
					format: "time" === __props.type ? (0, vue.unref)(timePickerFormat) : (0, vue.unref)(datePickerFormat),
					"minute-step": 5,
					"show-second": false,
					clearable: __props.clearable,
					editable: false,
					lang: (0, vue.unref)(pickerLanguage),
					"append-to-body": false,
					"input-attr": {
						id: __props.inputId,
						"aria-invalid": __props.invalid ? "true" : void 0,
						"aria-describedby": __props.describedBy || void 0
					},
					class: (0, vue.normalizeClass)(["sl-su-picker", { "is-bad": __props.invalid }]),
					"onUpdate:value": _cache[0] || (_cache[0] = ($event) => emit("update:modelValue", $event || ""))
				}, null, 8, [
					"value",
					"type",
					"value-type",
					"format",
					"clearable",
					"lang",
					"input-attr",
					"class"
				]);
			};
		}
	};
	// src/vue/admin-setup/setupStrings.js
	/**
	* Setup wizard strings (boards 3 / 3b, 0.15.0 step 6.5) in SL's core text domain.
	*
	* `wp.i18n` member calls with literal strings and domain, so `make-pot` finds them in the unminified
	* `admin/js/app/setup.js`. Strings with variables are functions. Sport names come translated from PHP.
	*
	* @returns {object} The wizard's strings.
	*/
	function getStrings() {
		const i18n = window.wp.i18n;
		return {
			steps: [
				i18n.__("Sport", "sports-leagues"),
				i18n.__("League", "sports-leagues"),
				i18n.__("Teams", "sports-leagues"),
				i18n.__("Tournament", "sports-leagues"),
				i18n.__("Games", "sports-leagues")
			],
			stepsLabel: i18n.__("Setup steps", "sports-leagues"),
			start: i18n.__("Start Setup", "sports-leagues"),
			skip: i18n.__("Skip setup", "sports-leagues"),
			back: i18n.__("Back", "sports-leagues"),
			continue: i18n.__("Continue", "sports-leagues"),
			create: i18n.__("Create Everything", "sports-leagues"),
			nothingYet: i18n.__("Nothing has been created yet.", "sports-leagues"),
			error: i18n.__("Something went wrong. Try again.", "sports-leagues"),
			welcomeQ: i18n.__("Set up your first league in about 5 minutes", "sports-leagues"),
			welcomeHint: i18n.__("Pick a sport, name a league and season, add teams and create a tournament. Every step can be changed later, and you can skip this now and come back from the Dashboard.", "sports-leagues"),
			getsLabel: i18n.__("What setup creates", "sports-leagues"),
			gets: [
				[
					"league",
					i18n.__("League", "sports-leagues"),
					i18n.__("One to start, more later", "sports-leagues")
				],
				[
					"season",
					i18n.__("Season", "sports-leagues"),
					i18n.__("Set as the active season", "sports-leagues")
				],
				[
					"team",
					i18n.__("Teams", "sports-leagues"),
					i18n.__("From a pasted list of names", "sports-leagues")
				],
				[
					"tournament",
					i18n.__("Tournament", "sports-leagues"),
					i18n.__("One round-robin group", "sports-leagues")
				],
				[
					"game",
					i18n.__("Games", "sports-leagues"),
					i18n.__("A schedule, sample results if you want them", "sports-leagues")
				]
			],
			youNeed: i18n.__("You need", "sports-leagues"),
			youNeedText: i18n.__("Team names. Logos, players and venues come later.", "sports-leagues"),
			plainLinks: i18n.__("Permalinks are set to Plain, so team and game pages get long query URLs. Setup works either way.", "sports-leagues"),
			plainLinksFix: i18n.__("Switch to Post name", "sports-leagues"),
			sportQ: i18n.__("Which sport is it?", "sports-leagues"),
			sportHint: i18n.__("This loads positions, the game format, standing columns and points for that sport. You can change all of it later in Sport Setup.", "sports-leagues"),
			teamSports: i18n.__("Team sports", "sports-leagues"),
			otherSports: i18n.__("Esports and other", "sports-leagues"),
			/** translators: %s: number of quarters. */
			quarters: (n) => i18n.sprintf(i18n._n("%s quarter", "%s quarters", n, "sports-leagues"), n),
			/** translators: %s: number of halves. */
			halves: (n) => i18n.sprintf(i18n._n("%s half", "%s halves", n, "sports-leagues"), n),
			/** translators: %s: number of periods. */
			periods: (n) => i18n.sprintf(i18n._n("%s period", "%s periods", n, "sports-leagues"), n),
			/** translators: %s: number of innings. */
			innings: (n) => i18n.sprintf(i18n._n("%s inning", "%s innings", n, "sports-leagues"), n),
			/** translators: %s: number of sets, e.g. "Best of 5 sets". */
			bestSets: (n) => i18n.sprintf(i18n._n("Best of %s set", "Best of %s sets", n, "sports-leagues"), n),
			/** translators: %s: number of maps, e.g. "Best of 3 maps". */
			bestMaps: (n) => i18n.sprintf(i18n._n("Best of %s map", "Best of %s maps", n, "sports-leagues"), n),
			/** translators: %s: number of games, e.g. "Best of 3 games". */
			bestGames: (n) => i18n.sprintf(i18n._n("Best of %s game", "Best of %s games", n, "sports-leagues"), n),
			finalOnly: i18n.__("Final score only", "sports-leagues"),
			setItUp: i18n.__("Set it up yourself", "sports-leagues"),
			/** translators: %s: sport name, e.g. Basketball. */
			alsoAll: (sport) => i18n.sprintf(i18n.__("Also load player stats and game events for %s", "sports-leagues"), sport),
			/** translators: %s: sport name, e.g. Netball. */
			alsoStats: (sport) => i18n.sprintf(i18n.__("Also load player stats for %s", "sports-leagues"), sport),
			alsoAllDesc: i18n.__("Adds them to Sport Setup › Stats and Game Events, where you can change or remove any of them.", "sports-leagues"),
			/** translators: %s: sport name, e.g. Netball. */
			alsoStatsDesc: (sport) => i18n.sprintf(i18n.__("Adds them to Sport Setup › Stats, where you can change or remove any of them. There are no ready-made game events for %s: add your own on Game Events.", "sports-leagues"), sport),
			/** translators: %s: sport name, e.g. Field hockey. */
			noLists: (sport) => i18n.sprintf(i18n.__("There are no ready-made player stats for %s yet. Add your own later in Sport Setup › Stats.", "sports-leagues"), sport),
			noListsOther: i18n.__("Nothing is loaded for Other: set the game format, positions, stats and standing points yourself in Sport Setup after setup.", "sports-leagues"),
			eSport: i18n.__("Pick a sport.", "sports-leagues"),
			leagueQ: i18n.__("Name the league and season", "sports-leagues"),
			leagueHint: i18n.__("A tournament belongs to one league and one season. You can add more of both later.", "sports-leagues"),
			league: i18n.__("League", "sports-leagues"),
			season: i18n.__("Season", "sports-leagues"),
			leagueEx: i18n.__("For example: Premier Division, U16 Cup", "sports-leagues"),
			seasonEx: i18n.__("For example: 2026, 2026-27, Spring 2027", "sports-leagues"),
			defaultLeague: i18n.__("My League", "sports-leagues"),
			/** translators: %s: team number, 1-6. */
			defaultTeam: (n) => i18n.sprintf(i18n.__("Team %s", "sports-leagues"), n),
			/** translators: %s: league name. */
			leagueReuse: (name) => i18n.sprintf(i18n.__("Uses your existing league %s.", "sports-leagues"), name),
			/** translators: %s: season name. */
			seasonReuse: (name) => i18n.sprintf(i18n.__("Uses your existing season %s.", "sports-leagues"), name),
			/** translators: %s: season name. */
			makeActive: (name) => i18n.sprintf(i18n.__("Make %s the active season (new tournaments and standings use it)", "sports-leagues"), name),
			makeActiveX: i18n.__("Make it the active season (new tournaments and standings use it)", "sports-leagues"),
			eLeague: i18n.__("Enter a league name.", "sports-leagues"),
			eSeason: i18n.__("Enter a season name.", "sports-leagues"),
			teamsQ: i18n.__("Add the teams", "sports-leagues"),
			teamsHint: i18n.__("Type or paste the names. Logos, colours and rosters go on each team's page later.", "sports-leagues"),
			teamsLabel: i18n.__("Teams, one per line", "sports-leagues"),
			/** translators: %s: number of teams. */
			nTeams: (n, shown) => i18n.sprintf(i18n._n("%s team", "%s teams", n, "sports-leagues"), shown),
			twice: i18n.__("twice", "sports-leagues"),
			/** translators: %s: team names, comma-separated. */
			dupLine: (n, names) => i18n.sprintf(i18n._n("%s is on the list twice. Only one team is created.", "%s are on the list twice. Only one team of each is created.", n, "sports-leagues"), names),
			avatarsNote: i18n.__("Avatars are only for this preview. Add each team's logo on its page.", "sports-leagues"),
			eTeams: i18n.__("Add at least two teams. Every game needs two.", "sports-leagues"),
			/** translators: %d: most teams. */
			eTeamsMax: (max) => i18n.sprintf(i18n.__("Setup takes up to %d teams. Add more in the tournament editor later.", "sports-leagues"), max),
			tourQ: i18n.__("Create the tournament", "sports-leagues"),
			tourHint: i18n.__("It starts with one group where every team plays every other team. Add stages, groups and playoffs later in the tournament editor.", "sports-leagues"),
			tourName: i18n.__("Tournament name", "sports-leagues"),
			starts: i18n.__("Starts", "sports-leagues"),
			ends: i18n.__("Ends", "sports-leagues"),
			endsHint: i18n.__("Optional. Without it, one round a week.", "sports-leagues"),
			group: i18n.__("Group", "sports-leagues"),
			/** translators: %s: number of teams. */
			groupLine: (n, shown) => i18n.sprintf(i18n._n("%s team, round robin", "%s teams, round robin", n, "sports-leagues"), shown),
			eStarts: i18n.__("Pick the start date: the first round is played on it.", "sports-leagues"),
			eEnds: i18n.__("The tournament can't end before it starts.", "sports-leagues"),
			gamesQ: i18n.__("Add games now?", "sports-leagues"),
			gamesHint: i18n.__("Sample results fill the game, team and standing pages, so you can see how they look before the season starts.", "sports-leagues"),
			games: i18n.__("Games", "sports-leagues"),
			modes: {
				none: [i18n.__("No games yet", "sports-leagues"), i18n.__("Create the tournament only. Add games later.", "sports-leagues")],
				schedule: [i18n.__("Schedule only", "sports-leagues"), i18n.__("Round-robin games with dates, ready for real results.", "sports-leagues")],
				results: [i18n.__("Schedule with sample results", "sports-leagues"), i18n.__("Games get made-up scores and the standing is calculated, so you can preview every page. They are public like real games: the Dashboard shows a notice until you remove them.", "sports-leagues")]
			},
			legs: i18n.__("Each pair of teams plays", "sports-leagues"),
			/** translators: %s: number of games. */
			once: (n, shown) => i18n.sprintf(i18n._n("Once (%s game)", "Once (%s games)", n, "sports-leagues"), shown),
			/** translators: %s: number of games. */
			twiceLegs: (n, shown) => i18n.sprintf(i18n._n("Twice, home and away (%s game)", "Twice, home and away (%s games)", n, "sports-leagues"), shown),
			kickoff: i18n.__("Kickoff time", "sports-leagues"),
			/** translators: %s: site timezone, e.g. "UTC+1 (Europe/Berlin)". */
			tzLine: (tz) => i18n.sprintf(i18n.__("Kickoff times use the site timezone: %s.", "sports-leagues"), tz),
			tzChange: i18n.__("Change", "sports-leagues"),
			tzUtc0: i18n.__("The site timezone is still UTC+0. If your league plays in another timezone, change it first, or every kickoff is off by the difference.", "sports-leagues"),
			tzUtc0Fix: i18n.__("Change the timezone", "sports-leagues"),
			/** translators: 1: "5 rounds", 2: "15 games", 3: first date, 4: last date. */
			schedTitle: (rounds, games, first, last) => i18n.sprintf(i18n.__("%1$s, %2$s, from %3$s to %4$s", "sports-leagues"), rounds, games, first, last),
			/** translators: %s: number of rounds. */
			nRounds: (n, shown) => i18n.sprintf(i18n._n("%s round", "%s rounds", n, "sports-leagues"), shown),
			/** translators: %s: number of games. */
			nGames: (n, shown) => i18n.sprintf(i18n._n("%s game", "%s games", n, "sports-leagues"), shown),
			/** translators: %s: kickoff time, e.g. 19:00. */
			everyDay: (time) => i18n.sprintf(i18n.__("One round a day at %s.", "sports-leagues"), time),
			/** translators: 1: number of days, 2: kickoff time. */
			everyDays: (n, time) => i18n.sprintf(i18n._n("One round every %1$s day at %2$s.", "One round every %1$s days at %2$s.", n, "sports-leagues"), n, time),
			/** translators: 1: weekday name, e.g. Saturday, 2: kickoff time. */
			everyWeek: (weekday, time) => i18n.sprintf(i18n.__("One round a week, on a %1$s, at %2$s.", "sports-leagues"), weekday, time),
			/** translators: 1: number of weeks, 2: weekday name, e.g. Saturday, 3: kickoff time. */
			everyWeeks: (n, weekday, time) => i18n.sprintf(i18n._n("One round every %1$s week, on a %2$s, at %3$s.", "One round every %1$s weeks, on a %2$s, at %3$s.", n, "sports-leagues"), n, weekday, time),
			/** translators: 1: tournament start date, 2: tournament end date. */
			spreadNote: (first, last) => i18n.sprintf(i18n.__("The rounds are spread evenly between the tournament's Starts and Ends dates (%1$s - %2$s). You can move any game afterwards.", "sports-leagues"), first, last),
			noEndNote: i18n.__("Give the tournament an end date to spread the rounds out. You can move any game afterwards.", "sports-leagues"),
			/** translators: 1: "19 rounds", 2: tournament start date, 3: tournament end date. */
			tightTitle: (rounds, first, last) => i18n.sprintf(i18n.__("%1$s don't fit between %2$s and %3$s", "sports-leagues"), rounds, first, last),
			/** translators: 1: number of rounds after the end date, 2: date of the last round. */
			tightText: (n, last) => i18n.sprintf(i18n._n("Even at one round a day, the last round falls after the tournament ends, on %2$s. Create Everything still works; move Ends on the Tournament step if it should fit.", "Even at one round a day, the last %1$s rounds fall after the tournament ends, up to %2$s. Create Everything still works; move Ends on the Tournament step if they should all fit.", n, "sports-leagues"), n, last),
			changeDates: i18n.__("Change the tournament dates", "sports-leagues"),
			roundsLabel: i18n.__("Round dates", "sports-leagues"),
			/** translators: %s: round number. */
			roundShort: (n) => i18n.sprintf(i18n._x("R%s", "round number, short", "sports-leagues"), n),
			eTime: i18n.__("Enter a kickoff time, for example 19:00.", "sports-leagues"),
			/** translators: %s: most games. */
			eLegs: (max) => i18n.sprintf(i18n.__("That is more than %s games. Choose Once or fewer teams.", "sports-leagues"), max),
			creating: i18n.__("Creating your league", "sports-leagues"),
			creatingHint: i18n.__("Keep this tab open until it finishes.", "sports-leagues"),
			stopped: i18n.__("Setup stopped", "sports-leagues"),
			stoppedHint: i18n.__("Usually a server timeout on a large schedule.", "sports-leagues"),
			/** translators: 1: games created, 2: all games. */
			stoppedAt: (done, total) => i18n.sprintf(i18n.__("Setup stopped at game %1$s of %2$s. Everything created so far is saved, and Try Again carries on from there without making duplicates.", "sports-leagues"), done, total),
			progress: i18n.__("Setup progress", "sports-leagues"),
			rowSport: i18n.__("Sport", "sports-leagues"),
			rowTerms: i18n.__("League and season", "sports-leagues"),
			rowTour: i18n.__("Tournament and standing", "sports-leagues"),
			/** translators: 1: games created, 2: all games. */
			rowGames: (done, total) => i18n.sprintf(i18n.__("Games: %1$s of %2$s", "sports-leagues"), done, total),
			/** translators: 1: games created, 2: all games. */
			rowResults: (done, total) => i18n.sprintf(i18n.__("Games with sample results: %1$s of %2$s", "sports-leagues"), done, total),
			tryAgain: i18n.__("Try Again", "sports-leagues"),
			toDashboard: i18n.__("Go to the Dashboard", "sports-leagues"),
			doneNotice: i18n.__("Setup complete. Your league is ready.", "sports-leagues"),
			created: i18n.__("What was created", "sports-leagues"),
			sport: i18n.__("Sport", "sports-leagues"),
			teams: i18n.__("Teams", "sports-leagues"),
			tournament: i18n.__("Tournament", "sports-leagues"),
			standing: i18n.__("Standing", "sports-leagues"),
			/** translators: %s: sport name. */
			sportAll: (sport) => i18n.sprintf(i18n.__("%s, with player stats and game events", "sports-leagues"), sport),
			/** translators: %s: sport name. */
			sportStats: (sport) => i18n.sprintf(i18n.__("%s, with player stats", "sports-leagues"), sport),
			/** translators: %s: season name. */
			seasonActive: (name) => i18n.sprintf(i18n.__("%s (active)", "sports-leagues"), name),
			noneYet: i18n.__("None yet", "sports-leagues"),
			/** translators: 1: number of games, 2: "5 rounds", 3: kickoff time. */
			gamesResults: (n, shown, rounds, time) => i18n.sprintf(i18n._n("%1$s in %2$s at %3$s, with sample results", "%1$s in %2$s at %3$s, with sample results", n, "sports-leagues"), shown, rounds, time),
			/** translators: 1: number of games, 2: "5 rounds", 3: kickoff time. */
			gamesScheduled: (n, shown, rounds, time) => i18n.sprintf(i18n._n("%1$s in %2$s at %3$s, no results yet", "%1$s in %2$s at %3$s, no results yet", n, "sports-leagues"), shown, rounds, time),
			standingCalc: i18n.__("Calculated from the sample results", "sports-leagues"),
			standingEmpty: i18n.__("Empty until the first result", "sports-leagues"),
			open: i18n.__("Open", "sports-leagues"),
			next: {
				view: [i18n.__("See the tournament page", "sports-leagues"), i18n.__("The public page with games and the standing.", "sports-leagues")],
				blocks: [i18n.__("Add a block to a page", "sports-leagues"), i18n.__("Standings, games and teams are blocks in the editor.", "sports-leagues")],
				sport: [i18n.__("Fine-tune the sport", "sports-leagues"), i18n.__("Sport Setup: positions, stats, events, standing rules.", "sports-leagues")],
				samples: [i18n.__("Remove the sample results", "sports-leagues"), i18n.__("Removes the sample games. Your teams, league, season, tournament and standing stay.", "sports-leagues")],
				results: [i18n.__("Enter the first results", "sports-leagues"), i18n.__("Open the games list and add scores as they are played.", "sports-leagues")]
			},
			removeQ: i18n.__("Remove the sample results?", "sports-leagues"),
			/** translators: %s: "15 games". */
			removeText: (games) => i18n.sprintf(i18n.__("This deletes the %s. The standing stays and is empty until you enter real results. Your teams, league, season and tournament stay too.", "sports-leagues"), games),
			/** translators: %s: number of sample games. */
			nSampleGames: (n, shown) => i18n.sprintf(i18n._n("%s sample game", "%s sample games", n, "sports-leagues"), shown),
			removeMore: i18n.__("Games you added yourself are kept. A sample game you edited is still a sample game and is removed too.", "sports-leagues"),
			removeYes: i18n.__("Remove sample results", "sports-leagues"),
			cancel: i18n.__("Cancel", "sports-leagues"),
			/** translators: %s: number of games removed. */
			removed: (n, shown) => i18n.sprintf(i18n._n("Sample results removed: %s game.", "Sample results removed: %s games.", n, "sports-leagues"), shown),
			newTab: i18n.__("(opens in a new tab)", "sports-leagues")
		};
	}
	// src/vue/admin-setup/App.vue
	var _hoisted_1 = { class: "sl-su" };
	var _hoisted_2 = ["aria-label"];
	var _hoisted_3 = ["aria-current"];
	var _hoisted_4 = {
		class: "sl-su-dot",
		"aria-hidden": "true"
	};
	var _hoisted_5 = {
		key: 0,
		class: "dashicons dashicons-yes"
	};
	var _hoisted_6 = {
		key: 1,
		class: "notice notice-error inline sl-su-m0",
		role: "alert"
	};
	var _hoisted_7 = {
		key: 2,
		class: "notice notice-error inline sl-su-m0",
		role: "alert"
	};
	var _hoisted_8 = {
		key: 3,
		class: "postbox sl-su-box"
	};
	var _hoisted_9 = { class: "inside sl-su-inside" };
	var _hoisted_10 = { class: "sl-su-body" };
	var _hoisted_11 = { class: "sl-su-qhint" };
	var _hoisted_12 = ["aria-label"];
	var _hoisted_13 = { class: "sl-su-itile" };
	var _hoisted_14 = { class: "sl-su-gs" };
	var _hoisted_15 = { class: "sl-su-sum" };
	var _hoisted_16 = {
		key: 0,
		class: "notice notice-warning inline sl-su-m0"
	};
	var _hoisted_17 = ["href"];
	var _hoisted_18 = { class: "sl-su-foot" };
	var _hoisted_19 = ["disabled"];
	var _hoisted_20 = {
		key: 4,
		class: "postbox sl-su-box"
	};
	var _hoisted_21 = { class: "inside sl-su-inside" };
	var _hoisted_22 = { class: "sl-su-body" };
	var _hoisted_23 = { class: "sl-su-qhint" };
	var _hoisted_24 = { class: "sl-su-group" };
	var _hoisted_25 = { class: "sl-su-grid" };
	var _hoisted_26 = ["value", "aria-describedby"];
	var _hoisted_27 = { class: "sl-su-itile" };
	var _hoisted_28 = { class: "sl-su-ct" };
	var _hoisted_29 = { class: "sl-su-cn" };
	var _hoisted_30 = { class: "sl-su-cd" };
	var _hoisted_31 = {
		key: 0,
		id: "sl-su-sport-err",
		class: "sl-su-err",
		role: "alert"
	};
	var _hoisted_32 = {
		key: 1,
		class: "sl-su-load"
	};
	var _hoisted_33 = { class: "sl-su-lt" };
	var _hoisted_34 = { class: "sl-su-ld" };
	var _hoisted_35 = {
		key: 2,
		class: "sl-su-loadn"
	};
	var _hoisted_36 = { class: "sl-su-foot" };
	var _hoisted_37 = ["disabled"];
	var _hoisted_38 = ["disabled"];
	var _hoisted_39 = {
		key: 5,
		class: "postbox sl-su-box"
	};
	var _hoisted_40 = { class: "inside sl-su-inside" };
	var _hoisted_41 = { class: "sl-su-body" };
	var _hoisted_42 = { class: "sl-su-qhint" };
	var _hoisted_43 = { class: "sl-su-row2" };
	var _hoisted_44 = {
		class: "sl-su-lab",
		for: "sl-su-league"
	};
	var _hoisted_45 = ["aria-invalid"];
	var _hoisted_46 = {
		id: "sl-su-league-hint",
		class: "sl-su-hint"
	};
	var _hoisted_47 = {
		key: 0,
		id: "sl-su-league-err",
		class: "sl-su-err",
		role: "alert"
	};
	var _hoisted_48 = {
		class: "sl-su-lab",
		for: "sl-su-season"
	};
	var _hoisted_49 = ["aria-invalid"];
	var _hoisted_50 = {
		id: "sl-su-season-hint",
		class: "sl-su-hint"
	};
	var _hoisted_51 = {
		key: 0,
		id: "sl-su-season-err",
		class: "sl-su-err",
		role: "alert"
	};
	var _hoisted_52 = { class: "sl-su-check" };
	var _hoisted_53 = { class: "sl-su-foot" };
	var _hoisted_54 = ["disabled"];
	var _hoisted_55 = ["disabled"];
	var _hoisted_56 = {
		key: 6,
		class: "postbox sl-su-box"
	};
	var _hoisted_57 = { class: "inside sl-su-inside" };
	var _hoisted_58 = { class: "sl-su-body" };
	var _hoisted_59 = { class: "sl-su-qhint" };
	var _hoisted_60 = { class: "sl-su-two" };
	var _hoisted_61 = {
		class: "sl-su-lab",
		for: "sl-su-teams"
	};
	var _hoisted_62 = ["rows", "aria-invalid"];
	var _hoisted_63 = {
		key: 0,
		id: "sl-su-teams-err",
		class: "sl-su-err",
		role: "alert"
	};
	var _hoisted_64 = {
		key: 0,
		class: "sl-su-list",
		"aria-live": "polite"
	};
	var _hoisted_65 = { class: "sl-su-h" };
	var _hoisted_66 = { class: "sl-su-chips" };
	var _hoisted_67 = {
		key: 0,
		class: "sl-su-dupt"
	};
	var _hoisted_68 = {
		key: 0,
		class: "sl-su-warn"
	};
	var _hoisted_69 = { class: "sl-su-note" };
	var _hoisted_70 = { class: "sl-su-foot" };
	var _hoisted_71 = ["disabled"];
	var _hoisted_72 = ["disabled"];
	var _hoisted_73 = {
		key: 7,
		class: "postbox sl-su-box"
	};
	var _hoisted_74 = { class: "inside sl-su-inside" };
	var _hoisted_75 = { class: "sl-su-body" };
	var _hoisted_76 = { class: "sl-su-qhint" };
	var _hoisted_77 = { class: "sl-su-field" };
	var _hoisted_78 = {
		class: "sl-su-lab",
		for: "sl-su-tour"
	};
	var _hoisted_79 = { class: "sl-su-row2" };
	var _hoisted_80 = {
		class: "sl-su-lab",
		for: "sl-su-starts"
	};
	var _hoisted_81 = {
		key: 0,
		id: "sl-su-starts-err",
		class: "sl-su-err",
		role: "alert"
	};
	var _hoisted_82 = {
		class: "sl-su-lab",
		for: "sl-su-ends"
	};
	var _hoisted_83 = {
		key: 0,
		id: "sl-su-ends-hint",
		class: "sl-su-hint"
	};
	var _hoisted_84 = {
		key: 1,
		id: "sl-su-ends-err",
		class: "sl-su-err",
		role: "alert"
	};
	var _hoisted_85 = { class: "sl-su-sum" };
	var _hoisted_86 = { class: "sl-su-foot" };
	var _hoisted_87 = ["disabled"];
	var _hoisted_88 = ["disabled"];
	var _hoisted_89 = {
		key: 8,
		class: "postbox sl-su-box"
	};
	var _hoisted_90 = { class: "inside sl-su-inside" };
	var _hoisted_91 = { class: "sl-su-body" };
	var _hoisted_92 = { class: "sl-su-qhint" };
	var _hoisted_93 = ["aria-label"];
	var _hoisted_94 = ["value"];
	var _hoisted_95 = { class: "sl-su-ct" };
	var _hoisted_96 = { class: "sl-su-cd" };
	var _hoisted_97 = { class: "sl-su-grow" };
	var _hoisted_98 = {
		class: "sl-su-lab",
		for: "sl-su-legs"
	};
	var _hoisted_99 = ["aria-invalid"];
	var _hoisted_100 = { value: 1 };
	var _hoisted_101 = { value: 2 };
	var _hoisted_102 = {
		key: 0,
		id: "sl-su-legs-err",
		class: "sl-su-err",
		role: "alert"
	};
	var _hoisted_103 = {
		class: "sl-su-lab",
		for: "sl-su-time"
	};
	var _hoisted_104 = {
		key: 0,
		id: "sl-su-time-err",
		class: "sl-su-err",
		role: "alert"
	};
	var _hoisted_105 = {
		key: 0,
		class: "sl-su-tz"
	};
	var _hoisted_106 = ["href"];
	var _hoisted_107 = {
		key: 1,
		class: "notice notice-warning inline sl-su-tzw"
	};
	var _hoisted_108 = ["href"];
	var _hoisted_109 = {
		key: 2,
		class: "sl-su-err",
		role: "alert"
	};
	var _hoisted_110 = { class: "sl-su-si" };
	var _hoisted_111 = {
		key: 0,
		class: "dashicons dashicons-warning",
		"aria-hidden": "true"
	};
	var _hoisted_112 = { class: "sl-su-st" };
	var _hoisted_113 = ["aria-label"];
	var _hoisted_114 = { class: "sl-su-foot" };
	var _hoisted_115 = ["disabled"];
	var _hoisted_116 = ["disabled"];
	var _hoisted_117 = {
		key: 0,
		class: "notice notice-error inline sl-su-m0",
		role: "alert"
	};
	var _hoisted_118 = { class: "postbox sl-su-box" };
	var _hoisted_119 = { class: "inside sl-su-inside" };
	var _hoisted_120 = { class: "sl-su-body" };
	var _hoisted_121 = { class: "sl-su-qhint" };
	var _hoisted_122 = ["aria-label", "aria-valuenow"];
	var _hoisted_123 = { class: "sl-su-chk" };
	var _hoisted_124 = { class: "sl-su-ci" };
	var _hoisted_125 = { class: "sl-su-cl" };
	var _hoisted_126 = {
		key: 0,
		class: "sl-su-foot"
	};
	var _hoisted_127 = ["disabled"];
	var _hoisted_128 = ["href"];
	var _hoisted_129 = { class: "notice notice-success inline sl-su-m0" };
	var _hoisted_130 = {
		key: 0,
		class: "notice notice-success inline sl-su-m0",
		role: "status"
	};
	var _hoisted_131 = { class: "postbox sl-su-box" };
	var _hoisted_132 = { class: "postbox-header" };
	var _hoisted_133 = { class: "inside" };
	var _hoisted_134 = { class: "sl-su-sum" };
	var _hoisted_135 = ["href"];
	var _hoisted_136 = ["href"];
	var _hoisted_137 = { class: "screen-reader-text" };
	var _hoisted_138 = { class: "sl-su-next" };
	var _hoisted_139 = ["href"];
	var _hoisted_140 = { class: "sl-su-itile" };
	var _hoisted_141 = { class: "sl-su-nt" };
	var _hoisted_142 = { class: "screen-reader-text" };
	var _hoisted_143 = ["href"];
	var _hoisted_144 = { class: "sl-su-itile" };
	var _hoisted_145 = { class: "sl-su-nt" };
	var _hoisted_146 = { class: "screen-reader-text" };
	var _hoisted_147 = ["href"];
	var _hoisted_148 = { class: "sl-su-itile" };
	var _hoisted_149 = { class: "sl-su-nt" };
	var _hoisted_150 = { class: "sl-su-itile" };
	var _hoisted_151 = { class: "sl-su-nt" };
	var _hoisted_152 = ["href"];
	var _hoisted_153 = { class: "sl-su-itile" };
	var _hoisted_154 = { class: "sl-su-nt" };
	var _hoisted_155 = ["href"];
	var _hoisted_156 = {
		id: "sl-su-rm-t",
		class: "sl-su-dialog__title"
	};
	var _hoisted_157 = { class: "sl-su-dialog__text" };
	var _hoisted_158 = { class: "sl-su-dialog__text" };
	var _hoisted_159 = { class: "sl-su-dialog__actions" };
	var _hoisted_160 = ["disabled"];
	var _hoisted_161 = ["disabled"];
	var WELCOME = 0;
	var SPORT = 1;
	var LEAGUE = 2;
	var TEAMS = 3;
	var TOUR = 4;
	var GAMES = 5;
	var CREATING = 6;
	var DONE = 7;
	var DRAFT_KEY = "sl-setup-draft";
	var _sfc_main = {
		__name: "App",
		setup(__props) {
			/**
			* Setup wizard (boards 3 / 3b, canvas "SL Admin 0.15", frozen 2026-11-28 in 6.0; 0.15.0 step 6.5).
			*
			* Welcome -> Sport -> League -> Teams -> Tournament -> Games -> Creating -> Done. Answers stay in this browser
			* (localStorage) until Create Everything posts them all to `POST sports-leagues/v1/setup/run`
			* (Sports_Leagues_Setup::run(): validate everything, then the sport preset, league, season, teams, tournament and
			* standing - or nothing). Continue checks the open step here with the server's own words; a server refusal opens the
			* earliest step holding one, a "!" on each. The games then go in batches (`POST setup/games`) until the state is
			* `done`; a failed batch shows the stopped frame and Try Again carries on after the last saved game (no duplicates).
			*
			* Copied from FL's admin-setup App.vue (admin redesign 2.2b), itself from Tennis Leagues' SetupWizard: focus moves
			* to the step heading on every step change, so keyboard and screen reader users land on the new content.
			*/
			const S = getStrings();
			const ESPORTS = [
				"cs",
				"dota2",
				"lol"
			];
			const urls = P.urls || {};
			const teamsMax = Number(P.teamsMax) || 40;
			const gamesMax = Number(P.gamesMax) || 1e3;
			const sports = Array.isArray(P.sports) ? P.sports : [];
			/**
			* The season the wizard starts with: "2026-27" from July on, "2025-26" before.
			*
			* @param {string} ymd Today, YYYY-MM-DD.
			* @return {string} Season name.
			*/
			function defaultSeason(ymd) {
				const today = isDate(ymd) ? ymd : (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
				const year = parseInt(today.slice(0, 4), 10);
				const first = parseInt(today.slice(5, 7), 10) >= 7 ? year : year - 1;
				return `${first}-${String((first + 1) % 100).padStart(2, "0")}`;
			}
			const step = (0, vue.ref)(WELCOME);
			const heading = (0, vue.ref)(null);
			const firstRound = nextSaturday(P.today);
			const sport = (0, vue.ref)(sports.some((item) => item.slug === P.siteSport) ? P.siteSport : "");
			const lists = (0, vue.ref)(true);
			const league = (0, vue.ref)(S.defaultLeague);
			const season = (0, vue.ref)(defaultSeason(P.today));
			const makeActive = (0, vue.ref)(true);
			const teamsText = (0, vue.ref)([
				1,
				2,
				3,
				4,
				5,
				6
			].map((n) => S.defaultTeam(num(n))).join("\n"));
			const tournament = (0, vue.ref)("");
			const tourTouched = (0, vue.ref)(false);
			const starts = (0, vue.ref)(firstRound);
			const ends = (0, vue.ref)("");
			const mode = (0, vue.ref)("schedule");
			const legs = (0, vue.ref)(1);
			const time = (0, vue.ref)("19:00");
			const ANSWERS = {
				sport,
				lists,
				league,
				season,
				makeActive,
				teamsText,
				tournament,
				tourTouched,
				starts,
				ends,
				mode,
				legs,
				time
			};
			function readDraft() {
				try {
					const draft = JSON.parse(window.localStorage.getItem(DRAFT_KEY) || "null");
					return draft && "object" === typeof draft && draft.answers && "object" === typeof draft.answers ? draft : null;
				} catch (e) {
					return null;
				}
			}
			function saveDraft() {
				try {
					window.localStorage.setItem(DRAFT_KEY, JSON.stringify({
						step: Math.min(step.value, GAMES),
						answers: Object.fromEntries(Object.entries(ANSWERS).map(([key, value]) => [key, value.value]))
					}));
				} catch (e) {}
			}
			function clearDraft() {
				try {
					window.localStorage.removeItem(DRAFT_KEY);
				} catch (e) {}
			}
			const draft = readDraft();
			if (draft) {
				const saved = draft.answers;
				const text = (value, fallback) => "string" === typeof value ? value : fallback;
				sport.value = sports.some((item) => item.slug === saved.sport) ? saved.sport : sport.value;
				lists.value = false !== saved.lists;
				league.value = text(saved.league, league.value);
				season.value = text(saved.season, season.value);
				makeActive.value = false !== saved.makeActive;
				teamsText.value = text(saved.teamsText, teamsText.value);
				tournament.value = text(saved.tournament, "");
				tourTouched.value = !!saved.tourTouched;
				starts.value = isDate(saved.starts) ? saved.starts : starts.value;
				ends.value = isDate(saved.ends) || "" === saved.ends ? saved.ends : ends.value;
				mode.value = [
					"none",
					"schedule",
					"results"
				].includes(saved.mode) ? saved.mode : "schedule";
				legs.value = 2 === Number(saved.legs) ? 2 : 1;
				time.value = /^\d{2}:\d{2}$/.test(saved.time || "") ? saved.time : time.value;
			}
			const PLURAL = {
				quarter: S.quarters,
				half: S.halves,
				period: S.periods,
				inning: S.innings
			};
			const BEST_OF = {
				set: S.bestSets,
				map: S.bestMaps,
				game: S.bestGames
			};
			/**
			* A card's one fact, built from the preset's format (never a per-card string).
			*
			* @param {Object|null} format { type, count, word }.
			* @return {string} Fact.
			*/
			function fact(format) {
				if (!format) return S.setItUp;
				if ("simple" === format.type) return S.finalOnly;
				if ("sets" === format.type) return (BEST_OF[format.word] || S.bestSets)(format.count);
				return (PLURAL[format.word] || S.periods)(format.count);
			}
			const cards = sports.map((item) => ({
				...item,
				fact: fact(item.format)
			}));
			const teamCards = cards.filter((item) => !ESPORTS.includes(item.slug) && "other" !== item.slug).sort((a, b) => a.title.localeCompare(b.title));
			const otherCards = [...ESPORTS, "other"].map((slug) => cards.find((item) => item.slug === slug)).filter(Boolean);
			const current = (0, vue.computed)(() => cards.find((item) => item.slug === sport.value) || null);
			const sportTitle = (0, vue.computed)(() => current.value?.title || "");
			const AVATAR_COLORS = [
				"#3858e9",
				"#7a1f2b",
				"#00694a",
				"#8a4b00",
				"#5b3fa8",
				"#0e5e6f"
			];
			const typed = (0, vue.computed)(() => {
				const seen = /* @__PURE__ */ new Map();
				const list = [];
				const twice = [];
				teamsText.value.split(/\r\n|\r|\n/).forEach((raw) => {
					const name = raw.replace(/\s+/g, " ").trim();
					if ("" === name) return;
					const key = name.toLowerCase();
					if (seen.has(key)) {
						const chip = seen.get(key);
						if (!chip.dup) {
							chip.dup = true;
							twice.push(chip.name);
						}
						return;
					}
					const chip = {
						name,
						dup: false,
						initials: name.split(" ").map((word) => word.charAt(0)).join("").slice(0, 2).toUpperCase(),
						color: AVATAR_COLORS[list.length % AVATAR_COLORS.length]
					};
					seen.set(key, chip);
					list.push(chip);
				});
				return {
					list,
					twice
				};
			});
			const teamCount = (0, vue.computed)(() => typed.value.list.length);
			const teamsRows = (0, vue.computed)(() => Math.max(8, teamsText.value.split(/\r\n|\r|\n/).length + 1));
			const sameName = (list, value) => {
				const key = value.replace(/\s+/g, " ").trim().toLowerCase();
				return key ? (list || []).find((name) => String(name).toLowerCase() === key) || "" : "";
			};
			const leagueReuse = (0, vue.computed)(() => sameName(P.leagues, league.value));
			const seasonReuse = (0, vue.computed)(() => sameName(P.seasons, season.value));
			(0, vue.watch)([league, season], () => {
				if (!tourTouched.value) tournament.value = `${league.value.trim()} ${season.value.trim()}`.trim();
			}, { immediate: !tourTouched.value });
			const pairs = (0, vue.computed)(() => teamCount.value * (teamCount.value - 1) / 2);
			const total = (0, vue.computed)(() => "none" === mode.value ? 0 : pairs.value * legs.value);
			const plan = (0, vue.computed)(() => schedule(teamCount.value, legs.value, starts.value, ends.value));
			const modes = [
				"none",
				"schedule",
				"results"
			];
			const roundChips = (0, vue.computed)(() => {
				const p = plan.value;
				if (!p) return [];
				const chip = (index) => ({
					key: index,
					label: S.roundShort(num(index + 1)),
					date: formatShort(p.dates[index]),
					late: isDate(ends.value) && p.dates[index] > ends.value
				});
				const gap = (key, late) => ({
					key,
					label: "…",
					date: "",
					late,
					gap: true
				});
				if (p.rounds <= 8) return p.dates.map((date, index) => chip(index));
				if (!p.late) return [
					chip(0),
					chip(1),
					chip(2),
					gap("g", false),
					chip(p.rounds - 1)
				];
				const lastIn = p.rounds - p.late - 1;
				const out = [
					chip(0),
					chip(1),
					gap("g1", false),
					chip(lastIn),
					chip(lastIn + 1)
				];
				if (p.late > 1) out.push(gap("g2", true), chip(p.rounds - 1));
				return out;
			});
			const timeShown = (0, vue.computed)(() => formatTime(time.value));
			const schedTitle = (0, vue.computed)(() => {
				const p = plan.value;
				if (!p) return "";
				if (p.late) return S.tightTitle(S.nRounds(p.rounds, num(p.rounds)), formatDate(starts.value), formatDate(ends.value));
				return S.schedTitle(S.nRounds(p.rounds, num(p.rounds)), S.nGames(p.games * 1, num(p.games)), formatDate(p.dates[0]), formatDate(p.dates[p.rounds - 1]));
			});
			const schedText = (0, vue.computed)(() => {
				const p = plan.value;
				if (!p) return "";
				if (p.late) return S.tightText(p.late, formatDate(p.dates[p.rounds - 1]));
				const weekday = weekdayName(starts.value);
				let every = S.everyDay(timeShown.value);
				if (7 === p.interval) every = S.everyWeek(weekday, timeShown.value);
				else if (p.interval > 7 && 0 === p.interval % 7) every = S.everyWeeks(p.interval / 7, weekday, timeShown.value);
				else if (p.interval > 1) every = S.everyDays(p.interval, timeShown.value);
				return `${every} ${isDate(ends.value) ? S.spreadNote(formatDate(starts.value), formatDate(ends.value)) : S.noEndNote}`;
			});
			const errors = (0, vue.ref)({});
			const notice = (0, vue.ref)("");
			const failure = (0, vue.ref)("");
			const busy = (0, vue.ref)(false);
			const STEP_OF = {
				sport: SPORT,
				league: LEAGUE,
				season: LEAGUE,
				teams: TEAMS,
				tournament: TOUR,
				starts: TOUR,
				ends: TOUR,
				games: GAMES,
				legs: GAMES,
				time: GAMES
			};
			const stepOf = (field) => STEP_OF[field] ?? GAMES;
			const err = (field) => errors.value[field] || "";
			const badSteps = (0, vue.computed)(() => new Set(Object.keys(errors.value).map(stepOf)));
			function dropError(...fields) {
				const next = { ...errors.value };
				let changed = false;
				fields.forEach((field) => {
					if (next[field]) {
						delete next[field];
						changed = true;
					}
				});
				if (changed) errors.value = next;
			}
			(0, vue.watch)(sport, () => dropError("sport"));
			(0, vue.watch)(league, () => dropError("league"));
			(0, vue.watch)(season, () => dropError("season"));
			(0, vue.watch)(teamsText, () => dropError("teams"));
			(0, vue.watch)([starts, ends], () => dropError("starts", "ends"));
			(0, vue.watch)(time, () => dropError("time"));
			(0, vue.watch)([legs, mode], () => dropError("legs", "starts"));
			function checkStep(number) {
				const found = {};
				if (SPORT === number && !current.value) found.sport = S.eSport;
				if (LEAGUE === number) {
					if ("" === league.value.trim()) found.league = S.eLeague;
					if ("" === season.value.trim()) found.season = S.eSeason;
				}
				if (TEAMS === number) {
					if (teamCount.value < 2) found.teams = S.eTeams;
					else if (teamCount.value > teamsMax) found.teams = S.eTeamsMax(teamsMax);
				}
				if (TOUR === number) {
					if (!isDate(starts.value)) found.starts = S.eStarts;
					else if (isDate(ends.value) && ends.value < starts.value) found.ends = S.eEnds;
				}
				if (GAMES === number && "none" !== mode.value) {
					if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time.value)) found.time = S.eTime;
					if (total.value > gamesMax) found.legs = S.eLegs(num(gamesMax));
				}
				return found;
			}
			function clearStep(number) {
				errors.value = Object.fromEntries(Object.entries(errors.value).filter(([field]) => stepOf(field) !== number));
			}
			const steps = (0, vue.computed)(() => S.steps.map((label, index) => {
				const n = index + 1;
				const bad = badSteps.value.has(n) && step.value <= GAMES;
				const isCurrent = !bad && n === step.value;
				return {
					n,
					label,
					bad,
					current: isCurrent,
					done: !bad && !isCurrent && step.value > n
				};
			}));
			const createsNow = (0, vue.computed)(() => GAMES === step.value || "" !== notice.value && ![...badSteps.value].some((n) => n !== step.value));
			async function goTo(next) {
				step.value = next;
				failure.value = "";
				await (0, vue.nextTick)();
				heading.value?.focus();
			}
			function next() {
				if (WELCOME === step.value) {
					goTo(SPORT);
					return;
				}
				const found = checkStep(step.value);
				clearStep(step.value);
				if (Object.keys(found).length) {
					errors.value = {
						...errors.value,
						...found
					};
					return;
				}
				if (createsNow.value) {
					create();
					return;
				}
				const pending = [...badSteps.value].filter((n) => n > step.value);
				goTo("" !== notice.value && pending.length ? Math.min(...pending) : step.value + 1);
			}
			function back() {
				goTo(Math.max(WELCOME, step.value - 1));
			}
			(0, vue.watch)([...Object.values(ANSWERS), step], saveDraft, { deep: true });
			const progress = (0, vue.ref)(P.progress && "object" === typeof P.progress ? P.progress : {});
			const summary = (0, vue.ref)(P.summary && "object" === typeof P.summary && !Array.isArray(P.summary) ? P.summary : {});
			const created = (0, vue.ref)(false);
			const stopped = (0, vue.ref)(false);
			const stopMessage = (0, vue.ref)("");
			function payload() {
				return {
					sport: sport.value,
					lists: !!lists.value && !!(current.value?.stats || current.value?.events),
					league: league.value,
					season: season.value,
					make_active: !!makeActive.value,
					teams: typed.value.list.map((team) => team.name),
					tournament: tournament.value,
					starts: starts.value,
					ends: isDate(ends.value) ? ends.value : "",
					games: mode.value,
					legs: 2 === Number(legs.value) ? 2 : 1,
					time: "none" === mode.value ? "" : time.value
				};
			}
			async function create() {
				busy.value = true;
				notice.value = "";
				stopped.value = false;
				summary.value = {
					sportTitle: sportTitle.value,
					teams: teamCount.value,
					games: mode.value,
					schedule: plan.value && "none" !== mode.value ? { games: total.value } : null
				};
				await goTo(CREATING);
				const { ok, data } = await api("POST", "setup/run", payload());
				if (ok && data) {
					created.value = true;
					summary.value = data.summary || summary.value;
					progress.value = data.progress || progress.value;
					errors.value = {};
					await runGames();
					return;
				}
				busy.value = false;
				if ("sl_setup_invalid" === data?.code && data.data?.params) {
					errors.value = { ...data.data.params };
					notice.value = data.data.notice || data.message || S.error;
					goTo(Number(data.data.step) || SPORT);
					return;
				}
				const state = await api("GET", "setup");
				if (state.ok && ["running", "done"].includes(state.data?.state)) {
					progress.value = state.data;
					created.value = true;
					await runGames();
					return;
				}
				await goTo(GAMES);
				failure.value = data?.message || S.error;
			}
			async function runGames() {
				busy.value = true;
				stopped.value = false;
				stopMessage.value = "";
				let mark = -1;
				let stalls = 0;
				while ("running" === progress.value.state) {
					const { ok, data } = await api("POST", "setup/games");
					if (ok && data && "object" === typeof data) {
						progress.value = data;
						const now = Number(data.done) || 0;
						stalls = now === mark ? stalls + 1 : 0;
						mark = now;
						if (stalls < 3) continue;
					} else if (data?.data?.progress) progress.value = data.data.progress;
					else {
						const state = await api("GET", "setup");
						if (state.ok && state.data) progress.value = state.data;
					}
					if ("running" !== progress.value.state) break;
					stopped.value = true;
					stopMessage.value = ok ? "" : String(data?.message || "");
					busy.value = false;
					return;
				}
				busy.value = false;
				if ("done" === progress.value.state) {
					clearDraft();
					await goTo(DONE);
				}
			}
			const runTotal = (0, vue.computed)(() => Number(progress.value.total) || 0);
			const runDone = (0, vue.computed)(() => "done" === progress.value.state ? runTotal.value : Number(progress.value.done) || 0);
			const isFinished = (0, vue.computed)(() => "done" === progress.value.state);
			const withResults = (0, vue.computed)(() => "results" === summary.value.games);
			const rows = (0, vue.computed)(() => {
				const list = [
					{
						key: "sport",
						label: summary.value.sportTitle ? `${S.rowSport}: ${summary.value.sportTitle}` : S.rowSport,
						done: created.value
					},
					{
						key: "terms",
						label: S.rowTerms,
						done: created.value
					},
					{
						key: "teams",
						label: S.nTeams(summary.value.teams || 0, num(summary.value.teams || 0)),
						done: created.value
					},
					{
						key: "tour",
						label: S.rowTour,
						done: created.value
					}
				];
				const all = runTotal.value || Number(summary.value.schedule?.games) || 0;
				if (all) list.push({
					key: "games",
					label: (withResults.value ? S.rowResults : S.rowGames)(num(runDone.value), num(all)),
					done: isFinished.value
				});
				return list;
			});
			const progressMax = (0, vue.computed)(() => runTotal.value + 1);
			const progressPct = (0, vue.computed)(() => {
				if (!created.value) return 0;
				return isFinished.value ? 100 : Math.round((runDone.value + 1) / progressMax.value * 100);
			});
			async function skipSetup() {
				busy.value = true;
				await api("POST", "setup/skip");
				clearDraft();
				window.location.href = urls.dashboard;
			}
			const tournamentId = (0, vue.computed)(() => Number(progress.value.tournament_id) || 0);
			const removeDialog = (0, vue.ref)(null);
			const removing = (0, vue.ref)(false);
			const removed = (0, vue.ref)(null);
			const samplesGone = (0, vue.computed)(() => null !== removed.value || true === summary.value.samplesGone);
			const standingId = (0, vue.computed)(() => Number(summary.value.standingId || progress.value.standing_id) || 0);
			const showSamples = (0, vue.computed)(() => withResults.value && null === removed.value && false !== progress.value.samples);
			const sportLine = (0, vue.computed)(() => {
				const title = summary.value.sportTitle || "";
				if (summary.value.stats && summary.value.events) return S.sportAll(title);
				return summary.value.stats ? S.sportStats(title) : title;
			});
			const gamesLine = (0, vue.computed)(() => {
				const plan2 = summary.value.schedule;
				if (!plan2 || samplesGone.value) return S.noneYet;
				const games = Number(plan2.games) || runTotal.value;
				const rounds = S.nRounds(plan2.rounds, num(plan2.rounds));
				return (withResults.value ? S.gamesResults : S.gamesScheduled)(games, num(games), rounds, formatTime(plan2.time));
			});
			function openRemove() {
				removeDialog.value?.showModal();
			}
			async function removeSamples() {
				removing.value = true;
				const { ok, data } = await api("DELETE", "setup/samples");
				removing.value = false;
				removeDialog.value?.close();
				if (ok) removed.value = Number(data?.games) || 0;
				else failure.value = data?.message || S.error;
			}
			const startState = progress.value.state;
			if ("running" === startState) {
				created.value = true;
				step.value = CREATING;
				if ("1" === new URLSearchParams(window.location.search).get("resume")) runGames();
				else stopped.value = true;
			} else if ("done" === startState) {
				created.value = true;
				step.value = DONE;
			} else if (draft) step.value = Math.min(GAMES, Math.max(WELCOME, parseInt(draft.step, 10) || WELCOME));
			return (_ctx, _cache) => {
				return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_1, [
					step.value >= SPORT && step.value < DONE ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("ol", {
						key: 0,
						class: "sl-su-steps",
						"aria-label": (0, vue.unref)(S).stepsLabel
					}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(steps.value, (item) => {
						return (0, vue.openBlock)(), (0, vue.createElementBlock)("li", {
							key: item.n,
							class: (0, vue.normalizeClass)({
								"is-done": item.done,
								"is-cur": item.current,
								"is-bad": item.bad
							}),
							"aria-current": item.current ? "step" : void 0
						}, [(0, vue.createElementVNode)("span", _hoisted_4, [item.done ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_5)) : ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createTextVNode)((0, vue.toDisplayString)(item.bad ? "!" : item.n), 1)], 64))]), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(item.label), 1)], 10, _hoisted_3);
					}), 128))], 8, _hoisted_2)) : (0, vue.createCommentVNode)("", true),
					notice.value && step.value <= GAMES ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_6, [(0, vue.createElementVNode)("p", null, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(notice.value), 1), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(S).nothingYet), 1)])])) : (0, vue.createCommentVNode)("", true),
					failure.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_7, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)(failure.value), 1)])) : (0, vue.createCommentVNode)("", true),
					WELCOME === step.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_8, [(0, vue.createElementVNode)("div", _hoisted_9, [(0, vue.createElementVNode)("div", _hoisted_10, [
						(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("h2", {
							ref_key: "heading",
							ref: heading,
							class: "sl-su-q",
							tabindex: "-1"
						}, (0, vue.toDisplayString)((0, vue.unref)(S).welcomeQ), 513), (0, vue.createElementVNode)("p", _hoisted_11, (0, vue.toDisplayString)((0, vue.unref)(S).welcomeHint), 1)]),
						(0, vue.createElementVNode)("div", {
							class: "sl-su-gets",
							role: "list",
							"aria-label": (0, vue.unref)(S).getsLabel
						}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)((0, vue.unref)(S).gets, (item) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: item[0],
								role: "listitem"
							}, [
								(0, vue.createElementVNode)("span", _hoisted_13, [(0, vue.createVNode)(_sfc_main$2, { name: item[0] }, null, 8, ["name"])]),
								(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(item[1]), 1),
								(0, vue.createElementVNode)("span", _hoisted_14, (0, vue.toDisplayString)(item[2]), 1)
							]);
						}), 128))], 8, _hoisted_12),
						(0, vue.createElementVNode)("dl", _hoisted_15, [(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).youNeed), 1), (0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)((0, vue.unref)(S).youNeedText), 1)]),
						(0, vue.unref)(P).plainLinks ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_16, [(0, vue.createElementVNode)("p", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(S).plainLinks) + " ", 1), (0, vue.createElementVNode)("a", { href: (0, vue.unref)(urls).permalinks }, (0, vue.toDisplayString)((0, vue.unref)(S).plainLinksFix), 9, _hoisted_17)])])) : (0, vue.createCommentVNode)("", true)
					])]), (0, vue.createElementVNode)("div", _hoisted_18, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-primary",
						onClick: next
					}, (0, vue.toDisplayString)((0, vue.unref)(S).start), 1), (0, vue.createElementVNode)("button", {
						type: "button",
						class: "button-link sl-su-skip",
						disabled: busy.value,
						onClick: skipSetup
					}, (0, vue.toDisplayString)((0, vue.unref)(S).skip), 9, _hoisted_19)])])) : (0, vue.createCommentVNode)("", true),
					SPORT === step.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_20, [(0, vue.createElementVNode)("div", _hoisted_21, [(0, vue.createElementVNode)("div", _hoisted_22, [
						(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("h2", {
							ref_key: "heading",
							ref: heading,
							class: "sl-su-q",
							tabindex: "-1"
						}, (0, vue.toDisplayString)((0, vue.unref)(S).sportQ), 513), (0, vue.createElementVNode)("p", _hoisted_23, (0, vue.toDisplayString)((0, vue.unref)(S).sportHint), 1)]),
						((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)([[(0, vue.unref)(S).teamSports, (0, vue.unref)(teamCards)], [(0, vue.unref)(S).otherSports, (0, vue.unref)(otherCards)]], (group) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("fieldset", {
								key: group[0],
								class: "sl-su-fs"
							}, [(0, vue.createElementVNode)("legend", _hoisted_24, (0, vue.toDisplayString)(group[0]), 1), (0, vue.createElementVNode)("div", _hoisted_25, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(group[1], (item) => {
								return (0, vue.openBlock)(), (0, vue.createElementBlock)("label", {
									key: item.slug,
									class: (0, vue.normalizeClass)(["sl-su-sc", { "is-on": sport.value === item.slug }])
								}, [
									(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
										"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => sport.value = $event),
										type: "radio",
										name: "sl-su-sport",
										value: item.slug,
										"aria-describedby": err("sport") ? "sl-su-sport-err" : void 0
									}, null, 8, _hoisted_26), [[vue.vModelRadio, sport.value]]),
									(0, vue.createElementVNode)("span", _hoisted_27, [(0, vue.createVNode)(_sfc_main$2, { name: item.slug }, null, 8, ["name"])]),
									(0, vue.createElementVNode)("span", _hoisted_28, [(0, vue.createElementVNode)("span", _hoisted_29, (0, vue.toDisplayString)(item.title), 1), (0, vue.createElementVNode)("span", _hoisted_30, (0, vue.toDisplayString)(item.fact), 1)]),
									_cache[15] || (_cache[15] = (0, vue.createElementVNode)("span", {
										class: "sl-su-rd",
										"aria-hidden": "true"
									}, null, -1))
								], 2);
							}), 128))])]);
						}), 128)),
						err("sport") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_31, (0, vue.toDisplayString)(err("sport")), 1)) : (0, vue.createCommentVNode)("", true),
						current.value && current.value.stats ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("label", _hoisted_32, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => lists.value = $event),
							type: "checkbox"
						}, null, 512), [[vue.vModelCheckbox, lists.value]]), (0, vue.createElementVNode)("span", _hoisted_33, [(0, vue.createTextVNode)((0, vue.toDisplayString)(current.value.events ? (0, vue.unref)(S).alsoAll(current.value.title) : (0, vue.unref)(S).alsoStats(current.value.title)) + " ", 1), (0, vue.createElementVNode)("span", _hoisted_34, (0, vue.toDisplayString)(current.value.events ? (0, vue.unref)(S).alsoAllDesc : (0, vue.unref)(S).alsoStatsDesc(current.value.title)), 1)])])) : current.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_35, [_cache[16] || (_cache[16] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-info-outline",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(current.value.format ? (0, vue.unref)(S).noLists(current.value.title) : (0, vue.unref)(S).noListsOther), 1)])) : (0, vue.createCommentVNode)("", true)
					])]), (0, vue.createElementVNode)("div", _hoisted_36, [
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: back
						}, (0, vue.toDisplayString)((0, vue.unref)(S).back), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							disabled: busy.value,
							onClick: next
						}, (0, vue.toDisplayString)(createsNow.value ? (0, vue.unref)(S).create : (0, vue.unref)(S).continue), 9, _hoisted_37),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link sl-su-skip",
							disabled: busy.value,
							onClick: skipSetup
						}, (0, vue.toDisplayString)((0, vue.unref)(S).skip), 9, _hoisted_38)
					])])) : (0, vue.createCommentVNode)("", true),
					LEAGUE === step.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_39, [(0, vue.createElementVNode)("div", _hoisted_40, [(0, vue.createElementVNode)("div", _hoisted_41, [
						(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("h2", {
							ref_key: "heading",
							ref: heading,
							class: "sl-su-q",
							tabindex: "-1"
						}, (0, vue.toDisplayString)((0, vue.unref)(S).leagueQ), 513), (0, vue.createElementVNode)("p", _hoisted_42, (0, vue.toDisplayString)((0, vue.unref)(S).leagueHint), 1)]),
						(0, vue.createElementVNode)("div", _hoisted_43, [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-su-field", { "has-error": err("league") }]) }, [
							(0, vue.createElementVNode)("label", _hoisted_44, (0, vue.toDisplayString)((0, vue.unref)(S).league), 1),
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: "sl-su-league",
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => league.value = $event),
								type: "text",
								maxlength: "200",
								"aria-invalid": err("league") ? "true" : void 0,
								"aria-describedby": "sl-su-league-hint sl-su-league-err"
							}, null, 8, _hoisted_45), [[vue.vModelText, league.value]]),
							(0, vue.createElementVNode)("p", _hoisted_46, (0, vue.toDisplayString)(leagueReuse.value ? (0, vue.unref)(S).leagueReuse(leagueReuse.value) : (0, vue.unref)(S).leagueEx), 1),
							err("league") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_47, (0, vue.toDisplayString)(err("league")), 1)) : (0, vue.createCommentVNode)("", true)
						], 2), (0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-su-field", { "has-error": err("season") }]) }, [
							(0, vue.createElementVNode)("label", _hoisted_48, (0, vue.toDisplayString)((0, vue.unref)(S).season), 1),
							(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								id: "sl-su-season",
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => season.value = $event),
								type: "text",
								maxlength: "200",
								"aria-invalid": err("season") ? "true" : void 0,
								"aria-describedby": "sl-su-season-hint sl-su-season-err"
							}, null, 8, _hoisted_49), [[vue.vModelText, season.value]]),
							(0, vue.createElementVNode)("p", _hoisted_50, (0, vue.toDisplayString)(seasonReuse.value ? (0, vue.unref)(S).seasonReuse(seasonReuse.value) : (0, vue.unref)(S).seasonEx), 1),
							err("season") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_51, (0, vue.toDisplayString)(err("season")), 1)) : (0, vue.createCommentVNode)("", true)
						], 2)]),
						(0, vue.createElementVNode)("label", _hoisted_52, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => makeActive.value = $event),
							type: "checkbox"
						}, null, 512), [[vue.vModelCheckbox, makeActive.value]]), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)(season.value.trim() ? (0, vue.unref)(S).makeActive(season.value.trim()) : (0, vue.unref)(S).makeActiveX), 1)])
					])]), (0, vue.createElementVNode)("div", _hoisted_53, [
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: back
						}, (0, vue.toDisplayString)((0, vue.unref)(S).back), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							disabled: busy.value,
							onClick: next
						}, (0, vue.toDisplayString)(createsNow.value ? (0, vue.unref)(S).create : (0, vue.unref)(S).continue), 9, _hoisted_54),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link sl-su-skip",
							disabled: busy.value,
							onClick: skipSetup
						}, (0, vue.toDisplayString)((0, vue.unref)(S).skip), 9, _hoisted_55)
					])])) : (0, vue.createCommentVNode)("", true),
					TEAMS === step.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_56, [(0, vue.createElementVNode)("div", _hoisted_57, [(0, vue.createElementVNode)("div", _hoisted_58, [(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("h2", {
						ref_key: "heading",
						ref: heading,
						class: "sl-su-q",
						tabindex: "-1"
					}, (0, vue.toDisplayString)((0, vue.unref)(S).teamsQ), 513), (0, vue.createElementVNode)("p", _hoisted_59, (0, vue.toDisplayString)((0, vue.unref)(S).teamsHint), 1)]), (0, vue.createElementVNode)("div", _hoisted_60, [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-su-field", { "has-error": err("teams") }]) }, [
						(0, vue.createElementVNode)("label", _hoisted_61, (0, vue.toDisplayString)((0, vue.unref)(S).teamsLabel), 1),
						(0, vue.withDirectives)((0, vue.createElementVNode)("textarea", {
							id: "sl-su-teams",
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => teamsText.value = $event),
							rows: teamsRows.value,
							class: "sl-su-ta",
							"aria-invalid": err("teams") ? "true" : void 0,
							"aria-describedby": "sl-su-teams-err"
						}, null, 8, _hoisted_62), [[vue.vModelText, teamsText.value]]),
						err("teams") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_63, (0, vue.toDisplayString)(err("teams")), 1)) : (0, vue.createCommentVNode)("", true)
					], 2), typed.value.list.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_64, [
						(0, vue.createElementVNode)("p", _hoisted_65, (0, vue.toDisplayString)((0, vue.unref)(S).nTeams(typed.value.list.length, (0, vue.unref)(num)(typed.value.list.length))), 1),
						(0, vue.createElementVNode)("div", _hoisted_66, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(typed.value.list, (chip) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
								key: chip.name,
								class: (0, vue.normalizeClass)(["sl-su-chip", { "is-dup": chip.dup }])
							}, [
								(0, vue.createElementVNode)("span", {
									class: "sl-su-av",
									style: (0, vue.normalizeStyle)({ background: chip.color }),
									"aria-hidden": "true"
								}, (0, vue.toDisplayString)(chip.initials), 5),
								(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(chip.name), 1),
								chip.dup ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_67, (0, vue.toDisplayString)((0, vue.unref)(S).twice), 1)) : (0, vue.createCommentVNode)("", true)
							], 2);
						}), 128))]),
						typed.value.twice.length ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_68, [_cache[17] || (_cache[17] = (0, vue.createElementVNode)("span", {
							class: "dashicons dashicons-warning",
							"aria-hidden": "true"
						}, null, -1)), (0, vue.createTextVNode)(" " + (0, vue.toDisplayString)((0, vue.unref)(S).dupLine(typed.value.twice.length, typed.value.twice.join(", "))), 1)])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("p", _hoisted_69, (0, vue.toDisplayString)((0, vue.unref)(S).avatarsNote), 1)
					])) : (0, vue.createCommentVNode)("", true)])])]), (0, vue.createElementVNode)("div", _hoisted_70, [
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: back
						}, (0, vue.toDisplayString)((0, vue.unref)(S).back), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							disabled: busy.value,
							onClick: next
						}, (0, vue.toDisplayString)(createsNow.value ? (0, vue.unref)(S).create : (0, vue.unref)(S).continue), 9, _hoisted_71),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link sl-su-skip",
							disabled: busy.value,
							onClick: skipSetup
						}, (0, vue.toDisplayString)((0, vue.unref)(S).skip), 9, _hoisted_72)
					])])) : (0, vue.createCommentVNode)("", true),
					TOUR === step.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_73, [(0, vue.createElementVNode)("div", _hoisted_74, [(0, vue.createElementVNode)("div", _hoisted_75, [
						(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("h2", {
							ref_key: "heading",
							ref: heading,
							class: "sl-su-q",
							tabindex: "-1"
						}, (0, vue.toDisplayString)((0, vue.unref)(S).tourQ), 513), (0, vue.createElementVNode)("p", _hoisted_76, (0, vue.toDisplayString)((0, vue.unref)(S).tourHint), 1)]),
						(0, vue.createElementVNode)("div", _hoisted_77, [(0, vue.createElementVNode)("label", _hoisted_78, (0, vue.toDisplayString)((0, vue.unref)(S).tourName), 1), (0, vue.withDirectives)((0, vue.createElementVNode)("input", {
							id: "sl-su-tour",
							"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => tournament.value = $event),
							type: "text",
							maxlength: "200",
							onInput: _cache[7] || (_cache[7] = ($event) => tourTouched.value = true)
						}, null, 544), [[vue.vModelText, tournament.value]])]),
						(0, vue.createElementVNode)("div", _hoisted_79, [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-su-field", { "has-error": err("starts") }]) }, [
							(0, vue.createElementVNode)("label", _hoisted_80, (0, vue.toDisplayString)((0, vue.unref)(S).starts), 1),
							(0, vue.createVNode)(_sfc_main$1, {
								modelValue: starts.value,
								"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => starts.value = $event),
								"input-id": "sl-su-starts",
								invalid: !!err("starts"),
								"described-by": "sl-su-starts-err"
							}, null, 8, ["modelValue", "invalid"]),
							err("starts") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_81, (0, vue.toDisplayString)(err("starts")), 1)) : (0, vue.createCommentVNode)("", true)
						], 2), (0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-su-field", { "has-error": err("ends") }]) }, [
							(0, vue.createElementVNode)("label", _hoisted_82, (0, vue.toDisplayString)((0, vue.unref)(S).ends), 1),
							(0, vue.createVNode)(_sfc_main$1, {
								modelValue: ends.value,
								"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => ends.value = $event),
								"input-id": "sl-su-ends",
								clearable: "",
								invalid: !!err("ends"),
								"described-by": "sl-su-ends-hint sl-su-ends-err"
							}, null, 8, ["modelValue", "invalid"]),
							!(0, vue.unref)(isDate)(ends.value) ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_83, (0, vue.toDisplayString)((0, vue.unref)(S).endsHint), 1)) : (0, vue.createCommentVNode)("", true),
							err("ends") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_84, (0, vue.toDisplayString)(err("ends")), 1)) : (0, vue.createCommentVNode)("", true)
						], 2)]),
						(0, vue.createElementVNode)("dl", _hoisted_85, [
							(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).league), 1),
							(0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(league.value.trim()), 1),
							(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).season), 1),
							(0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(season.value.trim()), 1),
							(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).group), 1),
							(0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)((0, vue.unref)(S).groupLine(teamCount.value, (0, vue.unref)(num)(teamCount.value))), 1)
						])
					])]), (0, vue.createElementVNode)("div", _hoisted_86, [
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: back
						}, (0, vue.toDisplayString)((0, vue.unref)(S).back), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							disabled: busy.value,
							onClick: next
						}, (0, vue.toDisplayString)(createsNow.value ? (0, vue.unref)(S).create : (0, vue.unref)(S).continue), 9, _hoisted_87),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link sl-su-skip",
							disabled: busy.value,
							onClick: skipSetup
						}, (0, vue.toDisplayString)((0, vue.unref)(S).skip), 9, _hoisted_88)
					])])) : (0, vue.createCommentVNode)("", true),
					GAMES === step.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_89, [(0, vue.createElementVNode)("div", _hoisted_90, [(0, vue.createElementVNode)("div", _hoisted_91, [
						(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("h2", {
							ref_key: "heading",
							ref: heading,
							class: "sl-su-q",
							tabindex: "-1"
						}, (0, vue.toDisplayString)((0, vue.unref)(S).gamesQ), 513), (0, vue.createElementVNode)("p", _hoisted_92, (0, vue.toDisplayString)((0, vue.unref)(S).gamesHint), 1)]),
						(0, vue.createElementVNode)("div", {
							class: "sl-su-choices",
							role: "radiogroup",
							"aria-label": (0, vue.unref)(S).games
						}, [((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(modes, (key) => {
							return (0, vue.createElementVNode)("label", {
								key,
								class: (0, vue.normalizeClass)(["sl-su-choice", { "is-on": mode.value === key }])
							}, [(0, vue.withDirectives)((0, vue.createElementVNode)("input", {
								"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => mode.value = $event),
								type: "radio",
								name: "sl-su-mode",
								value: key
							}, null, 8, _hoisted_94), [[vue.vModelRadio, mode.value]]), (0, vue.createElementVNode)("span", _hoisted_95, [(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(S).modes[key][0]), 1), (0, vue.createElementVNode)("span", _hoisted_96, (0, vue.toDisplayString)((0, vue.unref)(S).modes[key][1]), 1)])], 2);
						}), 64))], 8, _hoisted_93),
						"none" !== mode.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [
							(0, vue.createElementVNode)("div", _hoisted_97, [(0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-su-field is-legs", { "has-error": err("legs") }]) }, [
								(0, vue.createElementVNode)("label", _hoisted_98, (0, vue.toDisplayString)((0, vue.unref)(S).legs), 1),
								(0, vue.withDirectives)((0, vue.createElementVNode)("select", {
									id: "sl-su-legs",
									"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => legs.value = $event),
									"aria-invalid": err("legs") ? "true" : void 0,
									"aria-describedby": "sl-su-legs-err"
								}, [(0, vue.createElementVNode)("option", _hoisted_100, (0, vue.toDisplayString)((0, vue.unref)(S).once(pairs.value, (0, vue.unref)(num)(pairs.value))), 1), (0, vue.createElementVNode)("option", _hoisted_101, (0, vue.toDisplayString)((0, vue.unref)(S).twiceLegs(pairs.value * 2, (0, vue.unref)(num)(pairs.value * 2))), 1)], 8, _hoisted_99), [[
									vue.vModelSelect,
									legs.value,
									void 0,
									{ number: true }
								]]),
								err("legs") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_102, (0, vue.toDisplayString)(err("legs")), 1)) : (0, vue.createCommentVNode)("", true)
							], 2), (0, vue.createElementVNode)("div", { class: (0, vue.normalizeClass)(["sl-su-field is-time", { "has-error": err("time") }]) }, [
								(0, vue.createElementVNode)("label", _hoisted_103, (0, vue.toDisplayString)((0, vue.unref)(S).kickoff), 1),
								(0, vue.createVNode)(_sfc_main$1, {
									modelValue: time.value,
									"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => time.value = $event),
									type: "time",
									"input-id": "sl-su-time",
									invalid: !!err("time"),
									"described-by": "sl-su-time-err"
								}, null, 8, ["modelValue", "invalid"]),
								err("time") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_104, (0, vue.toDisplayString)(err("time")), 1)) : (0, vue.createCommentVNode)("", true)
							], 2)]),
							!(0, vue.unref)(P).timezoneUtc0 ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_105, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(S).tzLine((0, vue.unref)(P).timezone)) + " ", 1), (0, vue.createElementVNode)("a", { href: (0, vue.unref)(urls).timezone }, (0, vue.toDisplayString)((0, vue.unref)(S).tzChange), 9, _hoisted_106)])) : ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_107, [(0, vue.createElementVNode)("p", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(S).tzUtc0) + " ", 1), (0, vue.createElementVNode)("a", { href: (0, vue.unref)(urls).timezone }, (0, vue.toDisplayString)((0, vue.unref)(S).tzUtc0Fix), 9, _hoisted_108)])])),
							err("starts") ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("p", _hoisted_109, (0, vue.toDisplayString)(err("starts")), 1)) : (0, vue.createCommentVNode)("", true),
							plan.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: 3,
								class: (0, vue.normalizeClass)(["sl-su-sched", { "is-tight": plan.value.late }])
							}, [(0, vue.createElementVNode)("span", _hoisted_110, [plan.value.late ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("span", _hoisted_111)) : ((0, vue.openBlock)(), (0, vue.createBlock)(_sfc_main$2, {
								key: 1,
								name: "season"
							}))]), (0, vue.createElementVNode)("div", _hoisted_112, [
								(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)(schedTitle.value), 1),
								(0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)(schedText.value), 1),
								(0, vue.createElementVNode)("div", {
									class: "sl-su-rounds",
									role: "list",
									"aria-label": (0, vue.unref)(S).roundsLabel
								}, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(roundChips.value, (chip) => {
									return (0, vue.openBlock)(), (0, vue.createElementBlock)("span", {
										key: chip.key,
										role: "listitem",
										class: (0, vue.normalizeClass)({ "is-late": chip.late })
									}, [(0, vue.createElementVNode)("i", null, (0, vue.toDisplayString)(chip.label), 1), (0, vue.createTextVNode)((0, vue.toDisplayString)(chip.date), 1)], 2);
								}), 128))], 8, _hoisted_113),
								plan.value.late ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
									key: 0,
									type: "button",
									class: "button-link",
									onClick: _cache[13] || (_cache[13] = ($event) => goTo(TOUR))
								}, (0, vue.toDisplayString)((0, vue.unref)(S).changeDates), 1)) : (0, vue.createCommentVNode)("", true)
							])], 2)) : (0, vue.createCommentVNode)("", true)
						], 64)) : (0, vue.createCommentVNode)("", true)
					])]), (0, vue.createElementVNode)("div", _hoisted_114, [
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button",
							onClick: back
						}, (0, vue.toDisplayString)((0, vue.unref)(S).back), 1),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button button-primary",
							disabled: busy.value,
							onClick: next
						}, (0, vue.toDisplayString)((0, vue.unref)(S).create), 9, _hoisted_115),
						(0, vue.createElementVNode)("button", {
							type: "button",
							class: "button-link sl-su-skip",
							disabled: busy.value,
							onClick: skipSetup
						}, (0, vue.toDisplayString)((0, vue.unref)(S).skip), 9, _hoisted_116)
					])])) : (0, vue.createCommentVNode)("", true),
					CREATING === step.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 9 }, [stopped.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_117, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(S).stoppedAt((0, vue.unref)(num)(runDone.value), (0, vue.unref)(num)(runTotal.value))), 1)])) : (0, vue.createCommentVNode)("", true), (0, vue.createElementVNode)("div", _hoisted_118, [(0, vue.createElementVNode)("div", _hoisted_119, [(0, vue.createElementVNode)("div", _hoisted_120, [
						(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("h2", {
							ref_key: "heading",
							ref: heading,
							class: "sl-su-q",
							tabindex: "-1"
						}, (0, vue.toDisplayString)(stopped.value ? (0, vue.unref)(S).stopped : (0, vue.unref)(S).creating), 513), (0, vue.createElementVNode)("p", _hoisted_121, (0, vue.toDisplayString)(stopped.value ? stopMessage.value || (0, vue.unref)(S).stoppedHint : (0, vue.unref)(S).creatingHint), 1)]),
						(0, vue.createElementVNode)("div", {
							class: "sl-su-prog",
							role: "progressbar",
							"aria-label": (0, vue.unref)(S).progress,
							"aria-valuemin": "0",
							"aria-valuemax": "100",
							"aria-valuenow": progressPct.value
						}, [(0, vue.createElementVNode)("i", { style: (0, vue.normalizeStyle)({ width: `${progressPct.value}%` }) }, null, 4)], 8, _hoisted_122),
						(0, vue.createElementVNode)("div", _hoisted_123, [((0, vue.openBlock)(true), (0, vue.createElementBlock)(vue.Fragment, null, (0, vue.renderList)(rows.value, (row) => {
							return (0, vue.openBlock)(), (0, vue.createElementBlock)("div", {
								key: row.key,
								class: (0, vue.normalizeClass)({ "is-done": row.done })
							}, [(0, vue.createElementVNode)("span", _hoisted_124, [(0, vue.createVNode)(_sfc_main$2, { name: row.done ? "check" : "todo" }, null, 8, ["name"])]), (0, vue.createElementVNode)("span", _hoisted_125, (0, vue.toDisplayString)(row.label), 1)], 2);
						}), 128))])
					])]), stopped.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_126, [(0, vue.createElementVNode)("button", {
						type: "button",
						class: "button button-primary",
						disabled: busy.value,
						onClick: runGames
					}, (0, vue.toDisplayString)((0, vue.unref)(S).tryAgain), 9, _hoisted_127), (0, vue.createElementVNode)("a", {
						class: "sl-su-skip",
						href: (0, vue.unref)(urls).dashboard
					}, (0, vue.toDisplayString)((0, vue.unref)(S).toDashboard), 9, _hoisted_128)])) : (0, vue.createCommentVNode)("", true)])], 64)) : (0, vue.createCommentVNode)("", true),
					DONE === step.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 10 }, [
						(0, vue.createElementVNode)("div", _hoisted_129, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(S).doneNotice), 1)]),
						null !== removed.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("div", _hoisted_130, [(0, vue.createElementVNode)("p", null, (0, vue.toDisplayString)((0, vue.unref)(S).removed(removed.value, (0, vue.unref)(num)(removed.value))), 1)])) : (0, vue.createCommentVNode)("", true),
						(0, vue.createElementVNode)("div", _hoisted_131, [(0, vue.createElementVNode)("div", _hoisted_132, [(0, vue.createElementVNode)("h2", {
							ref_key: "heading",
							ref: heading,
							class: "hndle",
							tabindex: "-1"
						}, (0, vue.toDisplayString)((0, vue.unref)(S).created), 513)]), (0, vue.createElementVNode)("div", _hoisted_133, [(0, vue.createElementVNode)("dl", _hoisted_134, [
							sportLine.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 0 }, [(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).sport), 1), (0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(sportLine.value), 1)], 64)) : (0, vue.createCommentVNode)("", true),
							summary.value.league ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 1 }, [(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).league), 1), (0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(summary.value.league), 1)], 64)) : (0, vue.createCommentVNode)("", true),
							summary.value.season ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 2 }, [(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).season), 1), (0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(summary.value.seasonActive ? (0, vue.unref)(S).seasonActive(summary.value.season) : summary.value.season), 1)], 64)) : (0, vue.createCommentVNode)("", true),
							summary.value.teams ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 3 }, [(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).teams), 1), (0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)((0, vue.unref)(num)(summary.value.teams)), 1)], 64)) : (0, vue.createCommentVNode)("", true),
							tournamentId.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 4 }, [(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).tournament), 1), (0, vue.createElementVNode)("dd", null, [(0, vue.createElementVNode)("a", { href: (0, vue.unref)(urls).edit + tournamentId.value }, (0, vue.toDisplayString)(summary.value.tournament || `#${tournamentId.value}`), 9, _hoisted_135)])], 64)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).games), 1),
							(0, vue.createElementVNode)("dd", null, (0, vue.toDisplayString)(gamesLine.value), 1),
							standingId.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)(vue.Fragment, { key: 5 }, [(0, vue.createElementVNode)("dt", null, (0, vue.toDisplayString)((0, vue.unref)(S).standing), 1), (0, vue.createElementVNode)("dd", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)(showSamples.value ? (0, vue.unref)(S).standingCalc : (0, vue.unref)(S).standingEmpty) + " ", 1), (0, vue.createElementVNode)("a", {
								class: "sl-su-open",
								href: (0, vue.unref)(urls).edit + standingId.value
							}, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(S).open), 1), (0, vue.createElementVNode)("span", _hoisted_137, ": " + (0, vue.toDisplayString)((0, vue.unref)(S).standing), 1)], 8, _hoisted_136)])], 64)) : (0, vue.createCommentVNode)("", true)
						])])]),
						(0, vue.createElementVNode)("div", _hoisted_138, [
							summary.value.tournamentUrl ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
								key: 0,
								class: "sl-su-card",
								href: summary.value.tournamentUrl,
								target: "_blank",
								rel: "noopener"
							}, [(0, vue.createElementVNode)("span", _hoisted_140, [(0, vue.createVNode)(_sfc_main$2, { name: "tournament" })]), (0, vue.createElementVNode)("span", _hoisted_141, [(0, vue.createElementVNode)("b", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(S).next.view[0]), 1), (0, vue.createElementVNode)("span", _hoisted_142, (0, vue.toDisplayString)((0, vue.unref)(S).newTab), 1)]), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(S).next.view[1]), 1)])], 8, _hoisted_139)) : (0, vue.createCommentVNode)("", true),
							(0, vue.createElementVNode)("a", {
								class: "sl-su-card",
								href: (0, vue.unref)(urls).docs,
								target: "_blank",
								rel: "noopener"
							}, [(0, vue.createElementVNode)("span", _hoisted_144, [(0, vue.createVNode)(_sfc_main$2, { name: "groups" })]), (0, vue.createElementVNode)("span", _hoisted_145, [(0, vue.createElementVNode)("b", null, [(0, vue.createTextVNode)((0, vue.toDisplayString)((0, vue.unref)(S).next.blocks[0]), 1), (0, vue.createElementVNode)("span", _hoisted_146, (0, vue.toDisplayString)((0, vue.unref)(S).newTab), 1)]), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(S).next.blocks[1]), 1)])], 8, _hoisted_143),
							(0, vue.createElementVNode)("a", {
								class: "sl-su-card",
								href: (0, vue.unref)(urls).sportSetup
							}, [(0, vue.createElementVNode)("span", _hoisted_148, [(0, vue.createVNode)(_sfc_main$2, { name: "sliders" })]), (0, vue.createElementVNode)("span", _hoisted_149, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(S).next.sport[0]), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(S).next.sport[1]), 1)])], 8, _hoisted_147),
							showSamples.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("button", {
								key: 1,
								type: "button",
								class: "sl-su-card",
								onClick: openRemove
							}, [(0, vue.createElementVNode)("span", _hoisted_150, [(0, vue.createVNode)(_sfc_main$2, { name: "sample" })]), (0, vue.createElementVNode)("span", _hoisted_151, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(S).next.samples[0]), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(S).next.samples[1]), 1)])])) : tournamentId.value && runTotal.value && !samplesGone.value ? ((0, vue.openBlock)(), (0, vue.createElementBlock)("a", {
								key: 2,
								class: "sl-su-card",
								href: (0, vue.unref)(urls).games + tournamentId.value
							}, [(0, vue.createElementVNode)("span", _hoisted_153, [(0, vue.createVNode)(_sfc_main$2, { name: "game" })]), (0, vue.createElementVNode)("span", _hoisted_154, [(0, vue.createElementVNode)("b", null, (0, vue.toDisplayString)((0, vue.unref)(S).next.results[0]), 1), (0, vue.createElementVNode)("span", null, (0, vue.toDisplayString)((0, vue.unref)(S).next.results[1]), 1)])], 8, _hoisted_152)) : (0, vue.createCommentVNode)("", true)
						]),
						(0, vue.createElementVNode)("div", null, [(0, vue.createElementVNode)("a", {
							class: "button button-primary",
							href: (0, vue.unref)(urls).dashboard
						}, (0, vue.toDisplayString)((0, vue.unref)(S).toDashboard), 9, _hoisted_155)]),
						(0, vue.createElementVNode)("dialog", {
							ref_key: "removeDialog",
							ref: removeDialog,
							class: "sl-su-dialog",
							"aria-labelledby": "sl-su-rm-t"
						}, [
							(0, vue.createElementVNode)("h2", _hoisted_156, (0, vue.toDisplayString)((0, vue.unref)(S).removeQ), 1),
							(0, vue.createElementVNode)("p", _hoisted_157, (0, vue.toDisplayString)((0, vue.unref)(S).removeText((0, vue.unref)(S).nSampleGames(runTotal.value, (0, vue.unref)(num)(runTotal.value)))), 1),
							(0, vue.createElementVNode)("p", _hoisted_158, (0, vue.toDisplayString)((0, vue.unref)(S).removeMore), 1),
							(0, vue.createElementVNode)("div", _hoisted_159, [(0, vue.createElementVNode)("button", {
								type: "button",
								class: "button",
								disabled: removing.value,
								onClick: _cache[14] || (_cache[14] = ($event) => removeDialog.value.close())
							}, (0, vue.toDisplayString)((0, vue.unref)(S).cancel), 9, _hoisted_160), (0, vue.createElementVNode)("button", {
								type: "button",
								class: "button button-primary",
								disabled: removing.value,
								onClick: removeSamples
							}, (0, vue.toDisplayString)((0, vue.unref)(S).removeYes), 9, _hoisted_161)])
						], 512)
					], 64)) : (0, vue.createCommentVNode)("", true)
				]);
			};
		}
	};
	// src/vue/admin-setup/main.js
	window.addEventListener("DOMContentLoaded", () => {
		if (!document.getElementById("sl-setup-app") || !window._slSetup) return;
		(0, vue.createApp)(_sfc_main).mount("#sl-setup-app");
	});
});
})();
