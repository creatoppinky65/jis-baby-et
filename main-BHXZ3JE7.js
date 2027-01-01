import{a as yr,e as vr,f as ce,g as pe}from"./chunk-K62PX4R6.js";import{a as Q,b as X,c as kr,d as Cr}from"./chunk-IL63LZK4.js";import{a as lr,b as B,c as m,d as D,e as v,f as dr,g as ur,h as se,i as fr,j as gr}from"./chunk-JA5AV7E7.js";import{a as sr}from"./chunk-LFPMMNRP.js";import{b as br}from"./chunk-W2M747CD.js";import{g as q}from"./chunk-XFEQQ2FH.js";import"./chunk-NWZ2KX37.js";import"./chunk-XUOLYM4F.js";import"./chunk-ISNF75EZ.js";import{a as Er,b as wr,c as Mr}from"./chunk-65FBAPSK.js";import{b as tr,f as or,g as ir,h as Z,i as J}from"./chunk-C2LUZGK3.js";import"./chunk-OPYOLK5N.js";import{a as me,b as Sr,c as xr}from"./chunk-JTLLZ3D7.js";import{a,b as E,c as w,d as hr}from"./chunk-TBFWAW7E.js";import{$ as c,A,Aa as Ce,Ba as Ee,Bb as Ne,Ca as we,Cb as Ke,E as he,Eb as P,Fc as Xe,G as H,Ga as Me,H as ne,Hc as Ze,Ib as je,Ja as Ae,Jb as Fe,Jc as Je,Kb as We,La as Pe,Lc as er,Ma as f,Mb as Ue,Mc as rr,N as ye,Nb as ze,Ob as Le,Pb as O,Qb as He,Rb as $e,Sb as Ge,Tb as Ve,Tc as nr,U as ve,Wc as ar,Xa as k,Ya as Re,a as p,aa as be,ab as Ie,b as l,d as z,dd as u,ea as I,ed as cr,fa as Se,fb as Oe,fd as mr,gd as T,ha as xe,hc as Ye,hd as pr,id as s,ja as i,jb as g,jc as qe,jd as y,kb as F,lb as W,md as _r,p as L,pd as Y,q as _,qa as ae,qb as $,ra as ke,rb as d,rc as Qe,rd as N,sb as h,ta as x,tb as C,ub as Te,v as S,vb as Be,wb as De,yc as V,zb as G}from"./chunk-SAMLSRHT.js";var Ur=["determinateSpinner"];function zr(e,t){if(e&1&&(ae(),d(0,"svg",11),C(1,"circle",12),h()),e&2){let r=P();g("viewBox",r._viewBox()),f(),O("stroke-dasharray",r._strokeCircumference(),"px")("stroke-dashoffset",r._strokeCircumference()/2,"px")("stroke-width",r._circleStrokeWidth(),"%"),g("r",r._circleRadius())}}var Lr=new xe("mat-progress-spinner-default-options",{providedIn:"root",factory:()=>({diameter:Ar})}),Ar=100,Hr=10,Pr=(()=>{class e{_elementRef=i(Me);_noopAnimations;get color(){return this._color||this._defaultColor}set color(r){this._color=r}_color;_defaultColor="primary";_determinateCircle;constructor(){let r=i(Lr),o=nr(),n=this._elementRef.nativeElement;this._noopAnimations=o==="di-disabled"&&!!r&&!r._forceAnimations,this.mode=n.nodeName.toLowerCase()==="mat-spinner"?"indeterminate":"determinate",!this._noopAnimations&&o==="reduced-motion"&&n.classList.add("mat-progress-spinner-reduced-motion"),r&&(r.color&&(this.color=this._defaultColor=r.color),r.diameter&&(this.diameter=r.diameter),r.strokeWidth&&(this.strokeWidth=r.strokeWidth))}mode;get value(){return this.mode==="determinate"?this._value:0}set value(r){this._value=Math.max(0,Math.min(100,r||0))}_value=0;get diameter(){return this._diameter}set diameter(r){this._diameter=r||0}_diameter=Ar;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(r){this._strokeWidth=r||0}_strokeWidth;_circleRadius(){return(this.diameter-Hr)/2}_viewBox(){let r=this._circleRadius()*2+this.strokeWidth;return`0 0 ${r} ${r}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode==="determinate"?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static \u0275fac=function(o){return new(o||e)};static \u0275cmp=k({type:e,selectors:[["mat-progress-spinner"],["mat-spinner"]],viewQuery:function(o,n){if(o&1&&je(Ur,5),o&2){let b;Fe(b=We())&&(n._determinateCircle=b.first)}},hostAttrs:["role","progressbar","tabindex","-1",1,"mat-mdc-progress-spinner","mdc-circular-progress"],hostVars:18,hostBindings:function(o,n){o&2&&(g("aria-valuemin",0)("aria-valuemax",100)("aria-valuenow",n.mode==="determinate"?n.value:null)("mode",n.mode),$e("mat-"+n.color),O("width",n.diameter,"px")("height",n.diameter,"px")("--mat-progress-spinner-size",n.diameter+"px")("--mat-progress-spinner-active-indicator-width",n.diameter+"px"),He("_mat-animation-noopable",n._noopAnimations)("mdc-circular-progress--indeterminate",n.mode==="indeterminate"))},inputs:{color:"color",mode:"mode",value:[2,"value","value",V],diameter:[2,"diameter","diameter",V],strokeWidth:[2,"strokeWidth","strokeWidth",V]},exportAs:["matProgressSpinner"],decls:14,vars:11,consts:[["circle",""],["determinateSpinner",""],["aria-hidden","true",1,"mdc-circular-progress__determinate-container"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__determinate-circle-graphic"],["cx","50%","cy","50%",1,"mdc-circular-progress__determinate-circle"],["aria-hidden","true",1,"mdc-circular-progress__indeterminate-container"],[1,"mdc-circular-progress__spinner-layer"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-left"],[3,"ngTemplateOutlet"],[1,"mdc-circular-progress__gap-patch"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-right"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__indeterminate-circle-graphic"],["cx","50%","cy","50%"]],template:function(o,n){if(o&1&&(Ie(0,zr,2,8,"ng-template",null,0,Ye),d(2,"div",2,1),ae(),d(4,"svg",3),C(5,"circle",4),h()(),ke(),d(6,"div",5)(7,"div",6)(8,"div",7),G(9,8),h(),d(10,"div",9),G(11,8),h(),d(12,"div",10),G(13,8),h()()()),o&2){let b=Le(1);f(4),g("viewBox",n._viewBox()),f(),O("stroke-dasharray",n._strokeCircumference(),"px")("stroke-dashoffset",n._strokeDashOffset(),"px")("stroke-width",n._circleStrokeWidth(),"%"),g("r",n._circleRadius()),f(4),$("ngTemplateOutlet",b),f(2),$("ngTemplateOutlet",b),f(2),$("ngTemplateOutlet",b)}},dependencies:[Xe],styles:[`.mat-mdc-progress-spinner {
  --mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--mat-progress-spinner-active-indicator-color, var(--mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2,changeDetection:0})}return e})();var Rr=(()=>{class e{static \u0275fac=function(o){return new(o||e)};static \u0275mod=Re({type:e});static \u0275inj=Se({imports:[ar]})}return e})();var ee="busy",le={pending:0};var Gr=mr(ee),re=cr(Gr,e=>e.pending>0);var j=class e{busy=i(u).selectSignal(re);static \u0275fac=function(r){return new(r||e)};static \u0275prov=I({token:e,factory:e.\u0275fac,providedIn:"root"})};var Vr=["overlay"];function Yr(e,t){if(e&1&&(d(0,"div",1,0),C(2,"mat-spinner",2),d(3,"span"),Ge(4),h()()),e&2){let r=P();f(4),Ve(r.t.busy)}}var te=class e{t=sr;busy=i(j);_overlay=Qe("overlay");constructor(){we(()=>this._overlay()?.nativeElement.showPopover?.())}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=k({type:e,selectors:[["app-busy-overlay"]],viewQuery:function(r,o){r&1&&Ue(o._overlay,Vr,5),r&2&&ze()},decls:1,vars:1,consts:[["overlay",""],["popover","manual","role","status",1,"overlay"],["diameter","48","aria-hidden","true"]],template:function(r,o){r&1&&F(0,Yr,5,1,"div",1),r&2&&W(o.busy.busy()?0:-1)},dependencies:[Rr,Pr],styles:['@charset "UTF-8";.overlay[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:var(--z-busy-overlay);width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--space-md);font-weight:700;color:#fff;background:#000000a6;cursor:progress}mat-spinner[_ngcontent-%COMP%]{--mat-progress-spinner-active-indicator-color: #fff}']})};function qr(e,t){if(e&1&&De(0,"img",2),e&2){let r=t,o=P(2);Ne("src",r,Ae),g("srcset",r+" "+o.pixelRatio()+"x")}}function Qr(e,t){if(e&1&&(Te(0,"div",1),F(1,qr,1,2,"img",2),Be()),e&2){let r,o=P();O("background-color",o.fallbackColor),g("aria-label",o.t.title),f(),W((r=o.mask.imageUrl())?1:-1,r)}}var oe=class e{t=lr;mask=i(gr);fallbackColor=B.fallbackColor;_document=i(x);pixelRatio=Ee(this._ratio());constructor(){this._document.addEventListener("keydown",t=>{!t.ctrlKey||t.shiftKey||t.altKey||t.metaKey||t.repeat||t.code===B.toggleKeyCode&&(t.preventDefault(),this.mask.toggle())},!0)}updateRatio(){this.pixelRatio.set(this._ratio())}_ratio(){return this._document.defaultView?.devicePixelRatio||1}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=k({type:e,selectors:[["app-mask-overlay"]],hostBindings:function(r,o){r&1&&Ke("resize",function(){return o.updateRatio()},Pe)},decls:1,vars:1,consts:[["role","img",1,"overlay",3,"background-color"],["role","img",1,"overlay"],["alt","","draggable","false",3,"src"]],template:function(r,o){r&1&&F(0,Qr,2,4,"div",0),r&2&&W(o.mask.visible()?0:-1)},styles:['@charset "UTF-8";.overlay[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:var(--z-mask);overflow:hidden;visibility:visible;cursor:default;-webkit-user-select:none;user-select:none}img[_ngcontent-%COMP%]{position:absolute;top:0;left:0;display:block;max-width:none;min-width:100%;min-height:100%;image-rendering:pixelated}']})};var ie=class e{busy=i(j).busy;static \u0275fac=function(r){return new(r||e)};static \u0275cmp=k({type:e,selectors:[["app-root"]],decls:4,vars:1,consts:[[2,"display","contents"]],template:function(r,o){r&1&&(d(0,"div",0),C(1,"router-outlet"),h(),C(2,"app-busy-overlay")(3,"app-mask-overlay")),r&2&&g("inert",o.busy()?"":null)},dependencies:[tr,te,oe],encapsulation:2})};var Or=(e,t)=>{if(!yr.apiPrefixes.some(n=>e.url.startsWith(n)))return t(e);let r=i(vr).accessToken(),o=i(u);return t(r?e.clone({setHeaders:{Authorization:`Bearer ${r}`}}):e).pipe(c({error:n=>{n instanceof Je&&n.status===401&&o.dispatch(N.accessExpired())}}))};var de={};z(de,{lockWhileBusy$:()=>Xr});var Xr=a((e=i(u),t=i(x))=>e.select(re).pipe(ye(),c(r=>{r&&t.activeElement?.blur(),t.querySelector(".cdk-overlay-container")?.toggleAttribute("inert",r)})),{functional:!0,dispatch:!1});var Tr=y(le,s(ce.started,e=>l(p({},e),{pending:e.pending+1})),s(ce.finished,e=>l(p({},e),{pending:Math.max(0,e.pending-1)})),s(Y.signedOut,N.signedOutElsewhere,()=>le));var fe={};z(fe,{applyMask$:()=>rt,releaseImage$:()=>it,removeImage$:()=>ot,restoreImage$:()=>Jr,restoreVisible$:()=>Zr,saveVisible$:()=>et,uploadImage$:()=>tt});var M=class e{loadVisible(){try{return localStorage.getItem(m.visibleKey)==="1"}catch{return!1}}saveVisible(t){try{t?localStorage.setItem(m.visibleKey,"1"):localStorage.removeItem(m.visibleKey)}catch{}}async loadImage(){let t=await this._request("readonly",r=>r.get(m.imageKey));return t instanceof Blob?t:null}async saveImage(t){await this._request("readwrite",r=>r.put(t,m.imageKey))}async removeImage(){await this._request("readwrite",t=>t.delete(m.imageKey))}_open(){return new Promise((t,r)=>{let o=indexedDB.open(m.dbName,1);o.onupgradeneeded=()=>o.result.createObjectStore(m.store),o.onsuccess=()=>t(o.result),o.onerror=()=>r(o.error)})}async _request(t,r){let o=await this._open();try{return await new Promise((n,b)=>{let R=o.transaction(m.store,t),Wr=r(R.objectStore(m.store));R.oncomplete=()=>n(Wr.result),R.onerror=()=>b(R.error),R.onabort=()=>b(R.error)})}finally{o.close()}}static \u0275fac=function(r){return new(r||e)};static \u0275prov=I({token:e,factory:e.\u0275fac,providedIn:"root"})};function Br({type:e,size:t}){return B.allowedTypes.includes(e)&&t<=B.maxImageMb*1024*1024}var ue=e=>v.imageChanged({imageUrl:e?URL.createObjectURL(e):null}),Zr=a((e=i(M))=>A(()=>_(v.visibleRestored({visible:e.loadVisible()}))),{functional:!0}),Jr=a((e=i(M))=>A(()=>L(e.loadImage())).pipe(H(()=>_(null)),S(ue)),{functional:!0}),et=a((e=i(E),t=i(u),r=i(M))=>e.pipe(w(D.toggled),be(t.select(se)),c(([,o])=>r.saveVisible(o))),{functional:!0,dispatch:!1}),rt=a((e=i(u),t=i(x))=>e.select(se).pipe(c(r=>{t.documentElement.classList.toggle(m.onClass,r),r&&t.activeElement?.blur()})),{functional:!0,dispatch:!1}),tt=a((e=i(E),t=i(M))=>e.pipe(w(D.imagePicked),ne(({file:r})=>Br(r)?L(t.saveImage(r)).pipe(S(()=>ue(r)),H(()=>_(v.failed({error:"saveFailed"})))):_(v.failed({error:"invalidImage"})))),{functional:!0}),ot=a((e=i(E),t=i(M))=>e.pipe(w(D.removeRequested,Y.signedOut,N.signedOutElsewhere),ne(()=>L(t.removeImage()).pipe(S(()=>ue(null)),H(()=>_(v.failed({error:"removeFailed"})))))),{functional:!0}),it=a((e=i(u))=>e.select(fr).pipe(ve(),c(([t])=>{t&&URL.revokeObjectURL(t)})),{functional:!0,dispatch:!1});var Dr=y(ur,s(D.toggled,e=>l(p({},e),{visible:!e.visible})),s(v.visibleRestored,(e,{visible:t})=>l(p({},e),{visible:t})),s(v.imageChanged,(e,{imageUrl:t})=>l(p({},e),{imageUrl:t,error:null})),s(v.failed,(e,{error:t})=>l(p({},e),{error:t})));var Nr=y(xr,s(me.monthMoved,(e,{months:t})=>{let r=new Date(e.year,e.month+t,1);return{year:r.getFullYear(),month:r.getMonth()}}),s(me.monthChosen,(e,{year:t,month:r})=>({year:t,month:r})));var ge={};z(ge,{restoreExpand$:()=>nt,saveExpand$:()=>at});var U=class e{load(){try{return localStorage.getItem(q)==="1"}catch{return!1}}save(t){try{t?localStorage.setItem(q,"1"):localStorage.removeItem(q)}catch{}}static \u0275fac=function(r){return new(r||e)};static \u0275prov=I({token:e,factory:e.\u0275fac,providedIn:"root"})};var nt=a((e=i(U))=>A(()=>_(e.load())).pipe(S(t=>X.allRestored({all:t}))),{functional:!0}),at=a((e=i(E),t=i(U))=>e.pipe(w(Q.allToggled),c(({all:r})=>t.save(r))),{functional:!0,dispatch:!1});var Kr=y(Cr,s(Q.allToggled,X.allRestored,(e,{all:t})=>l(p({},e),{all:t})));var _e={};z(_e,{applyPersonTheme$:()=>mt,restorePerson$:()=>st,savePerson$:()=>ct});var st=a((e=i(pe))=>A(()=>_(e.load())).pipe(he(t=>t!==null),S(t=>J.personRestored({person:t}))),{functional:!0}),ct=a((e=i(E),t=i(pe))=>e.pipe(w(Z.personChosen),c(({person:r})=>t.save(r))),{functional:!0,dispatch:!1}),mt=a((e=i(u),t=i(x))=>e.select(Mr).pipe(c(r=>{t.documentElement.dataset.person=r})),{functional:!0,dispatch:!1});var jr=y(wr,s(Z.personChosen,J.personRestored,(e,{person:t})=>l(p({},e),{person:t})));var Fr={providers:[Ce(),qe(),or([{path:"",loadChildren:()=>import("./chunk-MH4YEPVS.js").then(e=>e.routes)}],ir()),br(),er(rr([Or])),pr(),T(Er,jr),T(kr,Kr),T(Sr,Nr),T(dr,Dr),T(ee,Tr),hr(_e,fe,de,ge),Oe(()=>{i(_r).setDefaultFontSetClass("material-symbols-outlined")})]};Ze(ie,Fr).catch(()=>console.error("App bootstrap failed"));
