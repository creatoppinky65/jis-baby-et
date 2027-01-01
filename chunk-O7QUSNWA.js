import{a as ct}from"./chunk-E5KSLN4J.js";import{a as pt}from"./chunk-5HA4FUX3.js";import"./chunk-LQLZGMXZ.js";import{b as Z}from"./chunk-6CUG2OOL.js";import"./chunk-W2M747CD.js";import{a as ot}from"./chunk-OHZNAW22.js";import{b as Ge}from"./chunk-UCKMCDJU.js";import{a as Xe}from"./chunk-AP66QQP6.js";import{b as We}from"./chunk-TJV6KBSR.js";import{c as at,d as rt}from"./chunk-4KXSSUI5.js";import"./chunk-QHEH4A56.js";import{a as et,c as X}from"./chunk-WDB4EZGN.js";import"./chunk-XFEQQ2FH.js";import"./chunk-BR3RHFZX.js";import{a as lt,b as N}from"./chunk-TD6CR3BP.js";import"./chunk-JTGDTLGH.js";import{a as dt}from"./chunk-ECKMEQZA.js";import{t as Ze}from"./chunk-2CSFJDE3.js";import"./chunk-B5X6BA2K.js";import{k as st}from"./chunk-N4WL4PZG.js";import{b as W}from"./chunk-Z6GJKFFQ.js";import"./chunk-NWZ2KX37.js";import"./chunk-XUOLYM4F.js";import"./chunk-ISNF75EZ.js";import{a as nt}from"./chunk-AU6S2O2C.js";import{a as Je}from"./chunk-CPR4Q4EX.js";import{k as qe,n as Qe,o as Ue}from"./chunk-YJDZO6FU.js";import{a as tt,j as it}from"./chunk-EGJUDGDQ.js";import{t as de}from"./chunk-F6HNJ6OZ.js";import"./chunk-65FBAPSK.js";import"./chunk-C2LUZGK3.js";import"./chunk-OPYOLK5N.js";import"./chunk-JTLLZ3D7.js";import{e as se}from"./chunk-TBFWAW7E.js";import{g as Ke,i as Ye}from"./chunk-P65H7ML2.js";import{$a as we,Ab as oe,Ba as ye,Cb as _,D as ue,Da as J,E as D,Eb as h,Fb as ae,Fd as Le,Ga as ee,Gb as P,Gc as Fe,Hb as De,Ib as Se,Id as U,Jb as j,K as ge,Kb as L,Ma as d,Oa as be,Pb as Ae,Qa as ve,Qb as $,Rb as Oe,Sb as m,Ta as Ce,Tb as y,Uc as He,Vd as $e,Wc as Be,X as he,Xa as S,Ya as R,Za as V,a as E,ab as Te,ac as q,b as Y,e as H,fa as B,fc as A,gc as O,ha as k,i as G,ja as l,jb as b,kb as Pe,kd as Re,lb as Me,mc as re,nd as Ve,o as me,oa as C,ob as te,oc as Ie,od as ze,pa as w,pb as ne,qa as fe,qb as f,rb as s,sb as p,ta as xe,tb as ke,ub as z,vb as ie,vc as Q,wa as T,wb as Ee,wd as je,xa as _e,xc as I,yc as Ne}from"./chunk-SAMLSRHT.js";var mt=new k("CdkAccordion");var gt=(()=>{class i{accordion=l(mt,{optional:!0,skipSelf:!0});_changeDetectorRef=l(Q);_expansionDispatcher=l(X);_openCloseAllSubscription=H.EMPTY;closed=new T;opened=new T;destroyed=new T;expandedChange=new T;id=l(U).getId("cdk-accordion-child-");get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let t=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,t)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=ye(!1);_removeUniqueSelectionListener=()=>{};constructor(){}ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,t)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===t&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static \u0275fac=function(t){return new(t||i)};static \u0275dir=V({type:i,selectors:[["cdk-accordion-item"],["","cdkAccordionItem",""]],inputs:{expanded:[2,"expanded","expanded",I],disabled:[2,"disabled","disabled",I]},outputs:{closed:"closed",opened:"opened",destroyed:"destroyed",expandedChange:"expandedChange"},exportAs:["cdkAccordionItem"],features:[q([{provide:mt,useValue:void 0}])]})}return i})(),ht=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=R({type:i});static \u0275inj=B({})}return i})();var Nt=["body"],Ft=["bodyWrapper"],Ht=[[["mat-expansion-panel-header"]],"*",[["mat-action-row"]]],Bt=["mat-expansion-panel-header","*","mat-action-row"];function Rt(i,o){}var Vt=[[["mat-panel-title"]],[["mat-panel-description"]],"*"],zt=["mat-panel-title","mat-panel-description","*"];function jt(i,o){i&1&&(z(0,"span",1),fe(),z(1,"svg",2),Ee(2,"path",3),ie()())}var ft=new k("MAT_ACCORDION"),xt=new k("MAT_EXPANSION_PANEL"),Lt=(()=>{class i{_template=l(be);_expansionPanel=l(xt,{optional:!0});constructor(){}static \u0275fac=function(t){return new(t||i)};static \u0275dir=V({type:i,selectors:[["ng-template","matExpansionPanelContent",""]]})}return i})(),_t=new k("MAT_EXPANSION_PANEL_DEFAULT_OPTIONS"),le=(()=>{class i extends gt{_viewContainerRef=l(Ce);_animationsDisabled=He();_document=l(xe);_ngZone=l(_e);_elementRef=l(ee);_renderer=l(ve);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new T;afterCollapse=new T;_inputChanges=new G;accordion=l(ft,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=l(U).getId("mat-expansion-panel-header-");constructor(){super();let e=l(_t,{optional:!0});this._expansionDispatcher=l(X),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?"expanded":"collapsed"}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(he(null),D(()=>this.expanded&&!this._portal),ge(1)).subscribe(()=>{this._portal=new qe(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,t=this._body.nativeElement;return e===t||t.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:t})=>{e===this._bodyWrapper?.nativeElement&&t==="grid-template-rows"&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,"transitionend",this._transitionEndListener),e.classList.add("mat-expansion-panel-animations-enabled")},200)})}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=S({type:i,selectors:[["mat-expansion-panel"]],contentQueries:function(t,n,a){if(t&1&&De(a,Lt,5),t&2){let r;j(r=L())&&(n._lazyContent=r.first)}},viewQuery:function(t,n){if(t&1&&Se(Nt,5)(Ft,5),t&2){let a;j(a=L())&&(n._body=a.first),j(a=L())&&(n._bodyWrapper=a.first)}},hostAttrs:[1,"mat-expansion-panel"],hostVars:4,hostBindings:function(t,n){t&2&&$("mat-expanded",n.expanded)("mat-expansion-panel-spacing",n._hasSpacing())},inputs:{hideToggle:[2,"hideToggle","hideToggle",I],togglePosition:"togglePosition"},outputs:{afterExpand:"afterExpand",afterCollapse:"afterCollapse"},exportAs:["matExpansionPanel"],features:[q([{provide:ft,useValue:void 0},{provide:xt,useExisting:i}]),we,J],ngContentSelectors:Bt,decls:9,vars:4,consts:[["bodyWrapper",""],["body",""],[1,"mat-expansion-panel-content-wrapper"],["role","region",1,"mat-expansion-panel-content",3,"id"],[1,"mat-expansion-panel-body"],[3,"cdkPortalOutlet"]],template:function(t,n){t&1&&(ae(Ht),P(0),s(1,"div",2,0)(3,"div",3,1)(5,"div",4),P(6,1),Te(7,Rt,0,0,"ng-template",5),p(),P(8,2),p()()),t&2&&(d(),b("inert",n.expanded?null:""),d(2),f("id",n.id),b("aria-labelledby",n._headerId),d(4),f("cdkPortalOutlet",n._portal))},dependencies:[Qe],styles:[`.mat-expansion-panel {
  box-sizing: content-box;
  display: block;
  margin: 0;
  overflow: hidden;
}
.mat-expansion-panel.mat-expansion-panel-animations-enabled {
  transition: margin 225ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel {
  position: relative;
  background: var(--mat-expansion-container-background-color, var(--mat-sys-surface));
  color: var(--mat-expansion-container-text-color, var(--mat-sys-on-surface));
  border-radius: var(--mat-expansion-container-shape, 12px);
}
.mat-expansion-panel:not([class*=mat-elevation-z]) {
  box-shadow: var(--mat-expansion-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}
.mat-accordion .mat-expansion-panel:not(.mat-expanded), .mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing) {
  border-radius: 0;
}
.mat-accordion .mat-expansion-panel:first-of-type {
  border-top-right-radius: var(--mat-expansion-container-shape, 12px);
  border-top-left-radius: var(--mat-expansion-container-shape, 12px);
}
.mat-accordion .mat-expansion-panel:last-of-type {
  border-bottom-right-radius: var(--mat-expansion-container-shape, 12px);
  border-bottom-left-radius: var(--mat-expansion-container-shape, 12px);
}
@media (forced-colors: active) {
  .mat-expansion-panel {
    outline: solid 1px;
  }
}

.mat-expansion-panel-content-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 100%;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper {
  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
  grid-template-rows: 1fr;
}
@supports not (grid-template-rows: 0fr) {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}
@media print {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}

.mat-expansion-panel-content {
  display: flex;
  flex-direction: column;
  overflow: visible;
  min-height: 0;
  visibility: hidden;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content {
  transition: visibility 190ms linear;
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper > .mat-expansion-panel-content {
  visibility: visible;
}
.mat-expansion-panel-content {
  font-family: var(--mat-expansion-container-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-expansion-container-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-expansion-container-text-weight, var(--mat-sys-body-large-weight));
  line-height: var(--mat-expansion-container-text-line-height, var(--mat-sys-body-large-line-height));
  letter-spacing: var(--mat-expansion-container-text-tracking, var(--mat-sys-body-large-tracking));
}

.mat-expansion-panel-body {
  padding: 0 24px 16px;
}

.mat-expansion-panel-spacing {
  margin: 16px 0;
}
.mat-accordion > .mat-expansion-panel-spacing:first-child, .mat-accordion > *:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-top: 0;
}
.mat-accordion > .mat-expansion-panel-spacing:last-child, .mat-accordion > *:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-bottom: 0;
}

.mat-action-row {
  border-top-style: solid;
  border-top-width: 1px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding: 16px 8px 16px 24px;
  border-top-color: var(--mat-expansion-actions-divider-color, var(--mat-sys-outline));
}
.mat-action-row .mat-button-base,
.mat-action-row .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-action-row .mat-button-base,
[dir=rtl] .mat-action-row .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}
`],encapsulation:2,changeDetection:0})}return i})();var yt=(()=>{class i{panel=l(le,{host:!0});_element=l(ee);_focusMonitor=l(je);_changeDetectorRef=l(Q);_parentChangeSubscription=H.EMPTY;constructor(){l(Re).load($e);let e=this.panel,t=l(_t,{optional:!0}),n=l(new Ie("tabindex"),{optional:!0}),a=e.accordion?e.accordion._stateChanges.pipe(D(r=>!!(r.hideToggle||r.togglePosition))):me;this.tabIndex=parseInt(n||"")||0,this._parentChangeSubscription=ue(e.opened,e.closed,a,e._inputChanges.pipe(D(r=>!!(r.hideToggle||r.disabled||r.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(D(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,"program")),t&&(this.expandedHeight=t.expandedHeight,this.collapsedHeight=t.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:Le(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,t){e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=S({type:i,selectors:[["mat-expansion-panel-header"]],hostAttrs:["role","button",1,"mat-expansion-panel-header","mat-focus-indicator"],hostVars:13,hostBindings:function(t,n){t&1&&_("click",function(){return n._toggle()})("keydown",function(r){return n._keydown(r)}),t&2&&(b("id",n.panel._headerId)("tabindex",n.disabled?-1:n.tabIndex)("aria-controls",n._getPanelId())("aria-expanded",n._isExpanded())("aria-disabled",n.panel.disabled),Ae("height",n._getHeaderHeight()),$("mat-expanded",n._isExpanded())("mat-expansion-toggle-indicator-after",n._getTogglePosition()==="after")("mat-expansion-toggle-indicator-before",n._getTogglePosition()==="before"))},inputs:{expandedHeight:"expandedHeight",collapsedHeight:"collapsedHeight",tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:Ne(e)]},ngContentSelectors:zt,decls:5,vars:3,consts:[[1,"mat-content"],[1,"mat-expansion-indicator"],["xmlns","http://www.w3.org/2000/svg","viewBox","0 -960 960 960","aria-hidden","true","focusable","false"],["d","M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"]],template:function(t,n){t&1&&(ae(Vt),z(0,"span",0),P(1),P(2,1),P(3,2),ie(),Pe(4,jt,3,0,"span",1)),t&2&&($("mat-content-hide-toggle",!n._showToggle()),d(4),Me(n._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 24px;
  border-radius: inherit;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-header {
  transition: height 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header::before {
  border-radius: inherit;
}
.mat-expansion-panel-header {
  height: var(--mat-expansion-header-collapsed-state-height, 48px);
  font-family: var(--mat-expansion-header-text-font, var(--mat-sys-title-medium-font));
  font-size: var(--mat-expansion-header-text-size, var(--mat-sys-title-medium-size));
  font-weight: var(--mat-expansion-header-text-weight, var(--mat-sys-title-medium-weight));
  line-height: var(--mat-expansion-header-text-line-height, var(--mat-sys-title-medium-line-height));
  letter-spacing: var(--mat-expansion-header-text-tracking, var(--mat-sys-title-medium-tracking));
}
.mat-expansion-panel-header.mat-expanded {
  height: var(--mat-expansion-header-expanded-state-height, 64px);
}
.mat-expansion-panel-header[aria-disabled=true] {
  color: var(--mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-expansion-panel-header:not([aria-disabled=true]) {
  cursor: pointer;
}
.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
  background: var(--mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
@media (hover: none) {
  .mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
    background: var(--mat-expansion-container-background-color, var(--mat-sys-surface));
  }
}
.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused, .mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused {
  background: var(--mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
.mat-expansion-panel-header._mat-animation-noopable {
  transition: none;
}
.mat-expansion-panel-header:focus, .mat-expansion-panel-header:hover {
  outline: none;
}
.mat-expansion-panel-header.mat-expanded:focus, .mat-expansion-panel-header.mat-expanded:hover {
  background: inherit;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before {
  flex-direction: row-reverse;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 16px 0 0;
}
[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 0 0 16px;
}

.mat-content {
  display: flex;
  flex: 1;
  flex-direction: row;
  overflow: hidden;
}
.mat-content.mat-content-hide-toggle {
  margin-right: 8px;
}
[dir=rtl] .mat-content.mat-content-hide-toggle {
  margin-right: 0;
  margin-left: 8px;
}
.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-left: 24px;
  margin-right: 0;
}
[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-right: 24px;
  margin-left: 0;
}

.mat-expansion-panel-header-title {
  color: var(--mat-expansion-header-text-color, var(--mat-sys-on-surface));
}

.mat-expansion-panel-header-title,
.mat-expansion-panel-header-description {
  display: flex;
  flex-grow: 1;
  flex-basis: 0;
  margin-right: 16px;
  align-items: center;
}
[dir=rtl] .mat-expansion-panel-header-title,
[dir=rtl] .mat-expansion-panel-header-description {
  margin-right: 0;
  margin-left: 16px;
}
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description {
  color: inherit;
}

.mat-expansion-panel-header-description {
  flex-grow: 2;
  color: var(--mat-expansion-header-description-color, var(--mat-sys-on-surface-variant));
}

.mat-expansion-panel-animations-enabled .mat-expansion-indicator {
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator {
  transform: rotate(180deg);
}
.mat-expansion-indicator::after {
  border-style: solid;
  border-width: 0 2px 2px 0;
  content: "";
  padding: 3px;
  transform: rotate(45deg);
  vertical-align: middle;
  color: var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));
  display: var(--mat-expansion-legacy-header-indicator-display, none);
}
.mat-expansion-indicator svg {
  width: 24px;
  height: 24px;
  margin: 0 -8px;
  vertical-align: middle;
  fill: var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));
  display: var(--mat-expansion-header-indicator-display, inline-block);
}

@media (forced-colors: active) {
  .mat-expansion-panel-content {
    border-top: 1px solid;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
}
`],encapsulation:2,changeDetection:0})}return i})();var bt=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=R({type:i});static \u0275inj=B({imports:[ht,Ue,Be]})}return i})();function M(i,o){return(i?.note??[]).filter(e=>!e.deleted&&e.person===o)}function vt(i,o,e){let t=M(i,o),n=[...new Set(t.map(a=>a.from))].map(a=>({from:a}));return Xe(n,e).map(({from:a,status:r})=>{let c=t.filter(v=>v.from===a),g=[...new Set(c.flatMap(v=>v.type??[]))].map(v=>{let F=c.filter(ce=>ce.type===v&&ce.item!==null),pe=lt(F);return{type:v,items:F,monthly:pe,yearly:N(pe)}}),x=g.reduce((v,F)=>v+F.monthly,0);return{from:a,status:r,types:g,monthly:x,yearly:N(x)}})}function K(i,o,e){return{person:i,from:o,type:e,item:null,amount:0,note:null}}function qt(i,o){return i.map(({person:e,type:t,item:n,amount:a,note:r})=>({person:e,from:o,type:t,item:n,amount:a,note:r}))}function Ct(i,o,e,t){let n=M(i,o).filter(a=>a.from===t);return{sheet:"note",add:n.length?qt(n,e):[K(o,e,null)]}}function wt(i,o,e,t){return{sheet:"note",edit:M(i,o).filter(n=>n.from===e).map(n=>({id:n.id,changes:{from:t}}))}}function Tt(i,o,e){return{sheet:"note",delete:M(i,o).filter(t=>t.from===e).map(t=>t.id)}}function Pt(i,o,e){return{sheet:"note",add:[K(i,o,e)]}}function Mt(i,o,e,t,n){return{sheet:"note",edit:M(i,o).filter(a=>a.from===e&&a.type===t).map(a=>({id:a.id,changes:{type:n}}))}}function kt(i,o,e,t){let n=M(i,o).filter(c=>c.from===e),a=n.filter(c=>c.type===t),r=n.length>a.length;return{sheet:"note",delete:a.map(c=>c.id),add:r?[]:[K(o,e,null)]}}function Et(i,o,e,t,n){if(!n)return{sheet:"note",add:[E({person:o,from:e},t)]};let a=i.note.find(c=>c.id===n),r=a&&a.type!==t.type&&Dt(i,o,a);return{sheet:"note",edit:[{id:n,changes:t}],add:r?[K(o,e,a.type)]:[]}}function Dt(i,o,e){return!M(i,o).some(t=>t.id!==e.id&&t.from===e.from&&t.type===e.type)}function St(i,o,e){let t=i.note.find(n=>n.id===e);return t&&Dt(i,o,t)?{sheet:"note",edit:[{id:e,changes:{item:null,amount:0,note:null}}]}:{sheet:"note",delete:[e]}}var Qt=(i,o)=>o.from,Ut=(i,o)=>o.type;function Wt(i,o){if(i&1){let e=oe();s(0,"section")(1,"div",11)(2,"h3"),m(3),p(),s(4,"div",12)(5,"button",7),_("click",function(){let n=C(e).$implicit,a=h().$implicit,r=h();return w(r.openItem("add",a.from,a.typeNames,n.type))}),s(6,"mat-icon"),m(7,"add"),p()(),s(8,"button",7),_("click",function(){let n=C(e).$implicit,a=h().$implicit,r=h();return w(r.openType(a.from,a.typeNames,n.type))}),s(9,"mat-icon"),m(10,"edit"),p()(),s(11,"button",9),_("click",function(){let n=C(e).$implicit,a=h().$implicit,r=h();return w(r.removeType(a.from,n.type))}),s(12,"mat-icon"),m(13,"delete"),p()()(),s(14,"dl",10)(15,"div")(16,"dt"),m(17),p(),s(18,"dd"),m(19),A(20,"number"),p()(),s(21,"div")(22,"dt"),m(23),p(),s(24,"dd"),m(25),A(26,"number"),p()()()(),s(27,"app-data-table",13),_("action",function(n){let a=C(e).$implicit,r=h().$implicit,c=h();return w(c.onAction(n.key,r.from,r.typeNames,a.type,n.row.id))}),p()()}if(i&2){let e=o.$implicit,t=h(2);d(3),y(e.type),d(2),f("matTooltip",t.t.formTitle(t.common.add,t.t.itemOf(e.type))),b("aria-label",t.t.formTitle(t.common.add,t.t.itemOf(e.type))),d(3),f("matTooltip",t.t.formTitle(t.common.edit,e.type)),b("aria-label",t.t.formTitle(t.common.edit,e.type)),d(3),f("matTooltip",t.t.formTitle(t.common.delete,e.type)),b("aria-label",t.t.formTitle(t.common.delete,e.type)),d(6),y(t.t.monthly),d(2),y(O(20,14,e.monthly)),d(4),y(t.t.yearly),d(2),y(O(26,16,e.yearly)),d(2),f("columns",t.columns)("rows",e.rows)("actions",t.actions)}}function Xt(i,o){if(i&1){let e=oe();s(0,"mat-expansion-panel",3)(1,"mat-expansion-panel-header")(2,"div",5)(3,"h2"),m(4),p(),s(5,"span"),m(6),p(),s(7,"div",6),_("click",function(n){return n.stopPropagation()})("keydown",function(n){return n.stopPropagation()}),s(8,"button",7),_("click",function(){let n=C(e).$implicit,a=h();return w(a.openType(n.from,n.typeNames))}),s(9,"mat-icon"),m(10,"add"),p()(),s(11,"button",7),_("click",function(){let n=C(e).$implicit,a=h();return w(a.openPeriod("edit",n.from))}),s(12,"mat-icon"),m(13,"edit"),p()(),s(14,"button",8),_("click",function(){let n=C(e).$implicit,a=h();return w(a.openPeriod("copy",n.from))}),s(15,"mat-icon"),m(16,"content_copy"),p()(),s(17,"button",9),_("click",function(){let n=C(e).$implicit,a=h();return w(a.removePeriod(n.from))}),s(18,"mat-icon"),m(19,"delete"),p()()(),s(20,"dl",10)(21,"div")(22,"dt"),m(23),p(),s(24,"dd"),m(25),A(26,"number"),p()(),s(27,"div")(28,"dt"),m(29),p(),s(30,"dd"),m(31),A(32,"number"),p()()()()(),te(33,Wt,28,18,"section",null,Ut),p()}if(i&2){let e=o.$implicit,t=o.$index,n=h();f("expanded",t===0),d(4),y(n.t.fromMonth(e.from)),d(),Oe("tag tag--"+e.tag.tone),d(),y(e.tag.text),d(2),f("matTooltip",n.t.formTitle(n.common.add,n.t.type)),b("aria-label",n.t.formTitle(n.common.add,n.t.type)),d(3),f("matTooltip",n.t.formTitle(n.common.edit,n.t.period)),b("aria-label",n.t.formTitle(n.common.edit,n.t.period)),d(3),f("matTooltip",n.t.formTitle(n.common.copy,n.t.period)),b("aria-label",n.t.formTitle(n.common.copy,n.t.period)),d(3),f("matTooltip",n.t.formTitle(n.common.delete,n.t.period)),b("aria-label",n.t.formTitle(n.common.delete,n.t.period)),d(6),y(n.t.monthly),d(2),y(O(26,17,e.monthly)),d(4),y(n.t.yearly),d(2),y(O(32,19,e.yearly)),d(2),ne(e.groups)}}function Zt(i,o){if(i&1&&(s(0,"p",4),m(1),p()),i&2){let e=h();d(),y(e.common.noData)}}var u=pt;function Kt(i){return i.items.map(o=>({id:o.id,cells:{item:o.item,amount:o.amount,yearly:N(o.amount),note:o.note}}))}var At=class i{t=u;common=de;title=tt.menuNote;actions=at;_dialog=l(We);_person=l(nt).person;columns=[{key:"item",label:u.columnItem,width:"28%",filter:"text"},{key:"amount",label:u.columnAmount,type:"money",width:"16%",filter:"text"},{key:"yearly",label:u.columnYearly,type:"money",width:"16%"},{key:"note",label:u.columnNote,type:"note",hideMobile:!0,filter:"text"}];_book=l(it);ready=re(()=>!!this._book.data());periods=re(()=>vt(this._book.data(),this._person(),W(se)).map(o=>Y(E({},o),{tag:ct[o.status],typeNames:o.types.map(e=>e.type),groups:o.types.map(e=>Y(E({},e),{rows:Kt(e)}))})));openPeriod(o,e){let t=this._book.data();if(!t)return;let n=this._person(),a=this.periods().map(g=>g.from),r=a.filter(g=>o!=="edit"||g!==e),c=a[0];Z(this._dialog,{title:u.formTitle(this.common[o],u.period),fields:[{key:"from",label:u.columnFrom,type:"month",value:e?new Date(`${e}/01`):se,required:!0,full:!0},...o==="add"&&c?[{key:"copy",label:u.copyLatest,type:"checkbox",value:!0}]:[]],check:g=>g.from instanceof Date&&r.includes(W(g.from))?{from:u.monthTaken}:{}}).subscribe(g=>{if(!g)return;let x=W(g.from);o==="edit"&&e?this._save(wt(t,n,e,x)):this._save(Ct(t,n,x,o==="copy"?e??null:g.copy===!0?c:null))})}openType(o,e,t){let n=this._book.data();if(!n)return;let a=this._person();Z(this._dialog,{title:u.formTitle(t?this.common.edit:this.common.add,u.type),fields:[{key:"name",label:u.columnName,type:"text",value:t,required:!0,full:!0}],check:r=>e.some(c=>c!==t&&c===String(r.name??"").trim())?{name:u.nameTaken}:{}}).subscribe(r=>{if(!r)return;let c=String(r.name).trim();this._save(t?Mt(n,a,o,t,c):Pt(a,o,c))})}openItem(o,e,t,n,a){let r=this._book.data();if(!r)return;let c=this._person(),g=r.note.find(x=>x.id===a);Z(this._dialog,{title:u.formTitle(this.common[o],u.itemOf(n)),fields:[{key:"type",label:u.columnType,type:"select",value:n,options:t,required:!0,full:!0},{key:"item",label:u.columnItem,type:"text",value:g?.item,required:!0},{key:"amount",label:u.columnAmount,type:"number",value:g?.amount,suffix:de.dollar,required:!0},{key:"note",label:u.columnNote,type:"text",value:g?.note,full:!0}]}).subscribe(x=>{if(!x)return;let v={type:String(x.type),item:String(x.item).trim(),amount:Number(x.amount),note:Ze(x.note)};this._save(Et(r,c,e,v,o==="edit"?a??null:null))})}onAction(o,e,t,n,a){o!=="delete"?this.openItem(o==="edit"?"edit":"copy",e,t,n,a):this._remove(r=>St(r,this._person(),a))}removePeriod(o){this._remove(e=>Tt(e,this._person(),o))}removeType(o,e){this._remove(t=>kt(t,this._person(),o,e))}_remove(o){let e=this._book.data();e&&Ge(this._dialog,()=>this._save(o(e)))}_save(o){this._book.save([o])}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=S({type:i,selectors:[["app-settings-note"]],decls:7,vars:4,consts:[[1,"page"],[3,"title"],[3,"add","label","disabled"],[3,"expanded"],[1,"no-result"],[1,"period"],[1,"tools",3,"click","keydown"],["matIconButton","","type","button",1,"edit-btn",3,"click","matTooltip"],["matIconButton","","type","button",3,"click","matTooltip"],["matIconButton","","type","button",1,"btn-danger",3,"click","matTooltip"],[1,"totals"],[1,"head"],[1,"tools"],[3,"action","columns","rows","actions"]],template:function(e,t){e&1&&(s(0,"div",0)(1,"app-page-header",1)(2,"app-add-button",2),_("add",function(){return t.openPeriod("add")}),p()(),ke(3,"app-load-state"),te(4,Xt,35,21,"mat-expansion-panel",3,Qt,!1,Zt,2,1,"p",4),p()),e&2&&(d(),f("title",t.title),d(),f("label",t.t.formTitle(t.common.add,t.t.period))("disabled",!t.ready()),d(2),ne(t.periods()))},dependencies:[Ye,Ke,bt,le,yt,ze,Ve,et,Je,ot,rt,dt,st,Fe],styles:["mat-expansion-panel[_ngcontent-%COMP%]{margin-bottom:var(--space-md);border-radius:var(--radius-md)!important}mat-expansion-panel-header[_ngcontent-%COMP%]{height:auto!important;padding:var(--space-md) var(--card-padding)}.period[_ngcontent-%COMP%], .head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-xs) var(--space-sm)}.period[_ngcontent-%COMP%]   :is(h2[_ngcontent-%COMP%], h3[_ngcontent-%COMP%]), .head[_ngcontent-%COMP%]   :is(h2[_ngcontent-%COMP%], h3[_ngcontent-%COMP%]){font-size:var(--font-section)}.period[_ngcontent-%COMP%]   .totals[_ngcontent-%COMP%], .head[_ngcontent-%COMP%]   .totals[_ngcontent-%COMP%]{margin-left:auto}.period[_ngcontent-%COMP%]{flex:1;margin-right:var(--space-md)}.tools[_ngcontent-%COMP%]{display:flex;align-items:center}section[_ngcontent-%COMP%] + section[_ngcontent-%COMP%]{margin-top:var(--space-lg)}.head[_ngcontent-%COMP%]{margin-bottom:var(--space-sm)}.totals[_ngcontent-%COMP%]{display:flex;gap:var(--space-lg)}.totals[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{display:flex;align-items:baseline;gap:var(--space-sm)}.totals[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-size:var(--font-hint);color:var(--text-secondary)}.totals[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{font-size:18px;font-weight:700;color:var(--text-primary);font-variant-numeric:tabular-nums}@media(max-width:1023px){mat-expansion-panel[_ngcontent-%COMP%]{--mat-expansion-container-text-size: var(--font-body)}mat-expansion-panel-header[_ngcontent-%COMP%]{padding:var(--space-md)}.totals[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--space-md)}.totals[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{flex-direction:column;gap:0}.period[_ngcontent-%COMP%]   .totals[_ngcontent-%COMP%], .head[_ngcontent-%COMP%]   .totals[_ngcontent-%COMP%]{order:1;width:100%;margin:0}}"]})};export{At as SettingsNoteComponent};
