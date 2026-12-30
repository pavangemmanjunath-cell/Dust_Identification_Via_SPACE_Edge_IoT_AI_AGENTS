const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./leaflet-CIGW-MKW.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var rh={exports:{}},Vo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var N_;function ky(){if(N_)return Vo;N_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:f,ref:l!==void 0?l:null,props:c}}return Vo.Fragment=t,Vo.jsx=i,Vo.jsxs=i,Vo}var L_;function Xy(){return L_||(L_=1,rh.exports=ky()),rh.exports}var m=Xy(),oh={exports:{}},jo={},lh={exports:{}},ch={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var O_;function Wy(){return O_||(O_=1,(function(r){function t(I,et){var Z=I.length;I.push(et);t:for(;0<Z;){var Mt=Z-1>>>1,L=I[Mt];if(0<l(L,et))I[Mt]=et,I[Z]=L,Z=Mt;else break t}}function i(I){return I.length===0?null:I[0]}function s(I){if(I.length===0)return null;var et=I[0],Z=I.pop();if(Z!==et){I[0]=Z;t:for(var Mt=0,L=I.length,k=L>>>1;Mt<k;){var yt=2*(Mt+1)-1,bt=I[yt],Ut=yt+1,Ft=I[Ut];if(0>l(bt,Z))Ut<L&&0>l(Ft,bt)?(I[Mt]=Ft,I[Ut]=Z,Mt=Ut):(I[Mt]=bt,I[yt]=Z,Mt=yt);else if(Ut<L&&0>l(Ft,Z))I[Mt]=Ft,I[Ut]=Z,Mt=Ut;else break t}}return et}function l(I,et){var Z=I.sortIndex-et.sortIndex;return Z!==0?Z:I.id-et.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var f=Date,d=f.now();r.unstable_now=function(){return f.now()-d}}var g=[],p=[],v=1,_=null,y=3,S=!1,E=!1,A=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(I){for(var et=i(p);et!==null;){if(et.callback===null)s(p);else if(et.startTime<=I)s(p),et.sortIndex=et.expirationTime,t(g,et);else break;et=i(p)}}function z(I){if(A=!1,D(I),!E)if(i(g)!==null)E=!0,B||(B=!0,Y());else{var et=i(p);et!==null&&ot(z,et.startTime-I)}}var B=!1,G=-1,j=5,U=-1;function C(){return M?!0:!(r.unstable_now()-U<j)}function V(){if(M=!1,B){var I=r.unstable_now();U=I;var et=!0;try{t:{E=!1,A&&(A=!1,O(G),G=-1),S=!0;var Z=y;try{e:{for(D(I),_=i(g);_!==null&&!(_.expirationTime>I&&C());){var Mt=_.callback;if(typeof Mt=="function"){_.callback=null,y=_.priorityLevel;var L=Mt(_.expirationTime<=I);if(I=r.unstable_now(),typeof L=="function"){_.callback=L,D(I),et=!0;break e}_===i(g)&&s(g),D(I)}else s(g);_=i(g)}if(_!==null)et=!0;else{var k=i(p);k!==null&&ot(z,k.startTime-I),et=!1}}break t}finally{_=null,y=Z,S=!1}et=void 0}}finally{et?Y():B=!1}}}var Y;if(typeof N=="function")Y=function(){N(V)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,ft=lt.port2;lt.port1.onmessage=V,Y=function(){ft.postMessage(null)}}else Y=function(){x(V,0)};function ot(I,et){G=x(function(){I(r.unstable_now())},et)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(I){I.callback=null},r.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<I?Math.floor(1e3/I):5},r.unstable_getCurrentPriorityLevel=function(){return y},r.unstable_next=function(I){switch(y){case 1:case 2:case 3:var et=3;break;default:et=y}var Z=y;y=et;try{return I()}finally{y=Z}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(I,et){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var Z=y;y=I;try{return et()}finally{y=Z}},r.unstable_scheduleCallback=function(I,et,Z){var Mt=r.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?Mt+Z:Mt):Z=Mt,I){case 1:var L=-1;break;case 2:L=250;break;case 5:L=1073741823;break;case 4:L=1e4;break;default:L=5e3}return L=Z+L,I={id:v++,callback:et,priorityLevel:I,startTime:Z,expirationTime:L,sortIndex:-1},Z>Mt?(I.sortIndex=Z,t(p,I),i(g)===null&&I===i(p)&&(A?(O(G),G=-1):A=!0,ot(z,Z-Mt))):(I.sortIndex=L,t(g,I),E||S||(E=!0,B||(B=!0,Y()))),I},r.unstable_shouldYield=C,r.unstable_wrapCallback=function(I){var et=y;return function(){var Z=y;y=et;try{return I.apply(this,arguments)}finally{y=Z}}}})(ch)),ch}var P_;function qy(){return P_||(P_=1,lh.exports=Wy()),lh.exports}var uh={exports:{}},Se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_;function Yy(){if(I_)return Se;I_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.iterator;function y(L){return L===null||typeof L!="object"?null:(L=_&&L[_]||L["@@iterator"],typeof L=="function"?L:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,A={};function M(L,k,yt){this.props=L,this.context=k,this.refs=A,this.updater=yt||S}M.prototype.isReactComponent={},M.prototype.setState=function(L,k){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,k,"setState")},M.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function x(){}x.prototype=M.prototype;function O(L,k,yt){this.props=L,this.context=k,this.refs=A,this.updater=yt||S}var N=O.prototype=new x;N.constructor=O,E(N,M.prototype),N.isPureReactComponent=!0;var D=Array.isArray,z={H:null,A:null,T:null,S:null,V:null},B=Object.prototype.hasOwnProperty;function G(L,k,yt,bt,Ut,Ft){return yt=Ft.ref,{$$typeof:r,type:L,key:k,ref:yt!==void 0?yt:null,props:Ft}}function j(L,k){return G(L.type,k,void 0,void 0,void 0,L.props)}function U(L){return typeof L=="object"&&L!==null&&L.$$typeof===r}function C(L){var k={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(yt){return k[yt]})}var V=/\/+/g;function Y(L,k){return typeof L=="object"&&L!==null&&L.key!=null?C(""+L.key):k.toString(36)}function lt(){}function ft(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(lt,lt):(L.status="pending",L.then(function(k){L.status==="pending"&&(L.status="fulfilled",L.value=k)},function(k){L.status==="pending"&&(L.status="rejected",L.reason=k)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function ot(L,k,yt,bt,Ut){var Ft=typeof L;(Ft==="undefined"||Ft==="boolean")&&(L=null);var $=!1;if(L===null)$=!0;else switch(Ft){case"bigint":case"string":case"number":$=!0;break;case"object":switch(L.$$typeof){case r:case t:$=!0;break;case v:return $=L._init,ot($(L._payload),k,yt,bt,Ut)}}if($)return Ut=Ut(L),$=bt===""?"."+Y(L,0):bt,D(Ut)?(yt="",$!=null&&(yt=$.replace(V,"$&/")+"/"),ot(Ut,k,yt,"",function(Qt){return Qt})):Ut!=null&&(U(Ut)&&(Ut=j(Ut,yt+(Ut.key==null||L&&L.key===Ut.key?"":(""+Ut.key).replace(V,"$&/")+"/")+$)),k.push(Ut)),1;$=0;var St=bt===""?".":bt+":";if(D(L))for(var wt=0;wt<L.length;wt++)bt=L[wt],Ft=St+Y(bt,wt),$+=ot(bt,k,yt,Ft,Ut);else if(wt=y(L),typeof wt=="function")for(L=wt.call(L),wt=0;!(bt=L.next()).done;)bt=bt.value,Ft=St+Y(bt,wt++),$+=ot(bt,k,yt,Ft,Ut);else if(Ft==="object"){if(typeof L.then=="function")return ot(ft(L),k,yt,bt,Ut);throw k=String(L),Error("Objects are not valid as a React child (found: "+(k==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":k)+"). If you meant to render a collection of children, use an array instead.")}return $}function I(L,k,yt){if(L==null)return L;var bt=[],Ut=0;return ot(L,bt,"","",function(Ft){return k.call(yt,Ft,Ut++)}),bt}function et(L){if(L._status===-1){var k=L._result;k=k(),k.then(function(yt){(L._status===0||L._status===-1)&&(L._status=1,L._result=yt)},function(yt){(L._status===0||L._status===-1)&&(L._status=2,L._result=yt)}),L._status===-1&&(L._status=0,L._result=k)}if(L._status===1)return L._result.default;throw L._result}var Z=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var k=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(k))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function Mt(){}return Se.Children={map:I,forEach:function(L,k,yt){I(L,function(){k.apply(this,arguments)},yt)},count:function(L){var k=0;return I(L,function(){k++}),k},toArray:function(L){return I(L,function(k){return k})||[]},only:function(L){if(!U(L))throw Error("React.Children.only expected to receive a single React element child.");return L}},Se.Component=M,Se.Fragment=i,Se.Profiler=l,Se.PureComponent=O,Se.StrictMode=s,Se.Suspense=g,Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,Se.__COMPILER_RUNTIME={__proto__:null,c:function(L){return z.H.useMemoCache(L)}},Se.cache=function(L){return function(){return L.apply(null,arguments)}},Se.cloneElement=function(L,k,yt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var bt=E({},L.props),Ut=L.key,Ft=void 0;if(k!=null)for($ in k.ref!==void 0&&(Ft=void 0),k.key!==void 0&&(Ut=""+k.key),k)!B.call(k,$)||$==="key"||$==="__self"||$==="__source"||$==="ref"&&k.ref===void 0||(bt[$]=k[$]);var $=arguments.length-2;if($===1)bt.children=yt;else if(1<$){for(var St=Array($),wt=0;wt<$;wt++)St[wt]=arguments[wt+2];bt.children=St}return G(L.type,Ut,void 0,void 0,Ft,bt)},Se.createContext=function(L){return L={$$typeof:f,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:c,_context:L},L},Se.createElement=function(L,k,yt){var bt,Ut={},Ft=null;if(k!=null)for(bt in k.key!==void 0&&(Ft=""+k.key),k)B.call(k,bt)&&bt!=="key"&&bt!=="__self"&&bt!=="__source"&&(Ut[bt]=k[bt]);var $=arguments.length-2;if($===1)Ut.children=yt;else if(1<$){for(var St=Array($),wt=0;wt<$;wt++)St[wt]=arguments[wt+2];Ut.children=St}if(L&&L.defaultProps)for(bt in $=L.defaultProps,$)Ut[bt]===void 0&&(Ut[bt]=$[bt]);return G(L,Ft,void 0,void 0,null,Ut)},Se.createRef=function(){return{current:null}},Se.forwardRef=function(L){return{$$typeof:d,render:L}},Se.isValidElement=U,Se.lazy=function(L){return{$$typeof:v,_payload:{_status:-1,_result:L},_init:et}},Se.memo=function(L,k){return{$$typeof:p,type:L,compare:k===void 0?null:k}},Se.startTransition=function(L){var k=z.T,yt={};z.T=yt;try{var bt=L(),Ut=z.S;Ut!==null&&Ut(yt,bt),typeof bt=="object"&&bt!==null&&typeof bt.then=="function"&&bt.then(Mt,Z)}catch(Ft){Z(Ft)}finally{z.T=k}},Se.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},Se.use=function(L){return z.H.use(L)},Se.useActionState=function(L,k,yt){return z.H.useActionState(L,k,yt)},Se.useCallback=function(L,k){return z.H.useCallback(L,k)},Se.useContext=function(L){return z.H.useContext(L)},Se.useDebugValue=function(){},Se.useDeferredValue=function(L,k){return z.H.useDeferredValue(L,k)},Se.useEffect=function(L,k,yt){var bt=z.H;if(typeof yt=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return bt.useEffect(L,k)},Se.useId=function(){return z.H.useId()},Se.useImperativeHandle=function(L,k,yt){return z.H.useImperativeHandle(L,k,yt)},Se.useInsertionEffect=function(L,k){return z.H.useInsertionEffect(L,k)},Se.useLayoutEffect=function(L,k){return z.H.useLayoutEffect(L,k)},Se.useMemo=function(L,k){return z.H.useMemo(L,k)},Se.useOptimistic=function(L,k){return z.H.useOptimistic(L,k)},Se.useReducer=function(L,k,yt){return z.H.useReducer(L,k,yt)},Se.useRef=function(L){return z.H.useRef(L)},Se.useState=function(L){return z.H.useState(L)},Se.useSyncExternalStore=function(L,k,yt){return z.H.useSyncExternalStore(L,k,yt)},Se.useTransition=function(){return z.H.useTransition()},Se.version="19.1.1",Se}var z_;function Vd(){return z_||(z_=1,uh.exports=Yy()),uh.exports}var fh={exports:{}},Wn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B_;function Zy(){if(B_)return Wn;B_=1;var r=Vd();function t(g){var p="https://react.dev/errors/"+g;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+g+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(g,p,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:g,containerInfo:p,implementation:v}}var f=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(g,p){if(g==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Wn.createPortal=function(g,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(g,p,null,v)},Wn.flushSync=function(g){var p=f.T,v=s.p;try{if(f.T=null,s.p=2,g)return g()}finally{f.T=p,s.p=v,s.d.f()}},Wn.preconnect=function(g,p){typeof g=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(g,p))},Wn.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},Wn.preinit=function(g,p){if(typeof g=="string"&&p&&typeof p.as=="string"){var v=p.as,_=d(v,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,S=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(g,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:y,fetchPriority:S}):v==="script"&&s.d.X(g,{crossOrigin:_,integrity:y,fetchPriority:S,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Wn.preinitModule=function(g,p){if(typeof g=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=d(p.as,p.crossOrigin);s.d.M(g,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(g)},Wn.preload=function(g,p){if(typeof g=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,_=d(v,p.crossOrigin);s.d.L(g,v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Wn.preloadModule=function(g,p){if(typeof g=="string")if(p){var v=d(p.as,p.crossOrigin);s.d.m(g,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(g)},Wn.requestFormReset=function(g){s.d.r(g)},Wn.unstable_batchedUpdates=function(g,p){return g(p)},Wn.useFormState=function(g,p,v){return f.H.useFormState(g,p,v)},Wn.useFormStatus=function(){return f.H.useHostTransitionStatus()},Wn.version="19.1.1",Wn}var F_;function Ky(){if(F_)return fh.exports;F_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),fh.exports=Zy(),fh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var H_;function Qy(){if(H_)return jo;H_=1;var r=qy(),t=Vd(),i=Ky();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(c(e)!==e)throw Error(s(188))}function g(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var h=u.alternate;if(h===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===h.child){for(h=u.child;h;){if(h===a)return d(u),e;if(h===o)return d(u),n;h=h.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=h;else{for(var b=!1,R=u.child;R;){if(R===a){b=!0,a=u,o=h;break}if(R===o){b=!0,o=u,a=h;break}R=R.sibling}if(!b){for(R=h.child;R;){if(R===a){b=!0,a=h,o=u;break}if(R===o){b=!0,o=h,a=u;break}R=R.sibling}if(!b)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function p(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=p(e),n!==null)return n;e=e.sibling}return null}var v=Object.assign,_=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),S=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),x=Symbol.for("react.provider"),O=Symbol.for("react.consumer"),N=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),B=Symbol.for("react.suspense_list"),G=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),U=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),V=Symbol.iterator;function Y(e){return e===null||typeof e!="object"?null:(e=V&&e[V]||e["@@iterator"],typeof e=="function"?e:null)}var lt=Symbol.for("react.client.reference");function ft(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===lt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case E:return"Fragment";case M:return"Profiler";case A:return"StrictMode";case z:return"Suspense";case B:return"SuspenseList";case U:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case S:return"Portal";case N:return(e.displayName||"Context")+".Provider";case O:return(e._context.displayName||"Context")+".Consumer";case D:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case G:return n=e.displayName||null,n!==null?n:ft(e.type)||"Memo";case j:n=e._payload,e=e._init;try{return ft(e(n))}catch{}}return null}var ot=Array.isArray,I=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,et=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},Mt=[],L=-1;function k(e){return{current:e}}function yt(e){0>L||(e.current=Mt[L],Mt[L]=null,L--)}function bt(e,n){L++,Mt[L]=e.current,e.current=n}var Ut=k(null),Ft=k(null),$=k(null),St=k(null);function wt(e,n){switch(bt($,n),bt(Ft,e),bt(Ut,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?r_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=r_(n),e=o_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}yt(Ut),bt(Ut,e)}function Qt(){yt(Ut),yt(Ft),yt($)}function Jt(e){e.memoizedState!==null&&bt(St,e);var n=Ut.current,a=o_(n,e.type);n!==a&&(bt(Ft,e),bt(Ut,a))}function pt(e){Ft.current===e&&(yt(Ut),yt(Ft)),St.current===e&&(yt(St),zo._currentValue=Z)}var ce=Object.prototype.hasOwnProperty,F=r.unstable_scheduleCallback,Oe=r.unstable_cancelCallback,oe=r.unstable_shouldYield,se=r.unstable_requestPaint,zt=r.unstable_now,Ge=r.unstable_getCurrentPriorityLevel,Kt=r.unstable_ImmediatePriority,_e=r.unstable_UserBlockingPriority,$e=r.unstable_NormalPriority,tn=r.unstable_LowPriority,P=r.unstable_IdlePriority,T=r.log,at=r.unstable_setDisableYieldValue,mt=null,_t=null;function ht(e){if(typeof T=="function"&&at(e),_t&&typeof _t.setStrictMode=="function")try{_t.setStrictMode(mt,e)}catch{}}var jt=Math.clz32?Math.clz32:qt,Lt=Math.log,kt=Math.LN2;function qt(e){return e>>>=0,e===0?32:31-(Lt(e)/kt|0)|0}var At=256,Ot=4194304;function ne(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Yt(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,h=e.suspendedLanes,b=e.pingedLanes;e=e.warmLanes;var R=o&134217727;return R!==0?(o=R&~h,o!==0?u=ne(o):(b&=R,b!==0?u=ne(b):a||(a=R&~e,a!==0&&(u=ne(a))))):(R=o&~h,R!==0?u=ne(R):b!==0?u=ne(b):a||(a=o&~e,a!==0&&(u=ne(a)))),u===0?0:n!==0&&n!==u&&(n&h)===0&&(h=u&-u,a=n&-n,h>=a||h===32&&(a&4194048)!==0)?n:u}function Pt(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function ye(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function W(){var e=At;return At<<=1,(At&4194048)===0&&(At=256),e}function Ct(){var e=Ot;return Ot<<=1,(Ot&62914560)===0&&(Ot=4194304),e}function Nt(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Xt(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Rt(e,n,a,o,u,h){var b=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var R=e.entanglements,H=e.expirationTimes,it=e.hiddenUpdates;for(a=b&~a;0<a;){var gt=31-jt(a),Et=1<<gt;R[gt]=0,H[gt]=-1;var st=it[gt];if(st!==null)for(it[gt]=null,gt=0;gt<st.length;gt++){var rt=st[gt];rt!==null&&(rt.lane&=-536870913)}a&=~Et}o!==0&&vt(e,o,0),h!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=h&~(b&~n))}function vt(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-jt(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&4194090}function $t(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-jt(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function de(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function nt(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function dt(){var e=et.p;return e!==0?e:(e=window.event,e===void 0?32:A_(e.type))}function Tt(e,n){var a=et.p;try{return et.p=e,n()}finally{et.p=a}}var Zt=Math.random().toString(36).slice(2),le="__reactFiber$"+Zt,It="__reactProps$"+Zt,Vt="__reactContainer$"+Zt,Ae="__reactEvents$"+Zt,pe="__reactListeners$"+Zt,He="__reactHandles$"+Zt,Vn="__reactResources$"+Zt,sn="__reactMarker$"+Zt;function Ke(e){delete e[le],delete e[It],delete e[Ae],delete e[pe],delete e[He]}function en(e){var n=e[le];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Vt]||a[le]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=f_(e);e!==null;){if(a=e[le])return a;e=f_(e)}return n}e=a,a=e.parentNode}return null}function vn(e){if(e=e[le]||e[Vt]){var n=e.tag;if(n===5||n===6||n===13||n===26||n===27||n===3)return e}return null}function Zn(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Pn(e){var n=e[Vn];return n||(n=e[Vn]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function cn(e){e[sn]=!0}var ie=new Set,Ui={};function w(e,n){K(e,n),K(e+"Capture",n)}function K(e,n){for(Ui[e]=n,e=0;e<n.length;e++)ie.add(n[e])}var ct=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ut={},J={};function Dt(e){return ce.call(J,e)?!0:ce.call(ut,e)?!1:ct.test(e)?J[e]=!0:(ut[e]=!0,!1)}function Bt(e,n,a){if(Dt(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function te(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function Ht(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+o)}}var fe,me;function ae(e){if(fe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);fe=n&&n[1]||"",me=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fe+e+me}var Ee=!1;function Ie(e,n){if(!e||Ee)return"";Ee=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Et=function(){throw Error()};if(Object.defineProperty(Et.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Et,[])}catch(rt){var st=rt}Reflect.construct(e,[],Et)}else{try{Et.call()}catch(rt){st=rt}e.call(Et.prototype)}}else{try{throw Error()}catch(rt){st=rt}(Et=e())&&typeof Et.catch=="function"&&Et.catch(function(){})}}catch(rt){if(rt&&st&&typeof rt.stack=="string")return[rt.stack,st.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=o.DetermineComponentFrameRoot(),b=h[0],R=h[1];if(b&&R){var H=b.split(`
`),it=R.split(`
`);for(u=o=0;o<H.length&&!H[o].includes("DetermineComponentFrameRoot");)o++;for(;u<it.length&&!it[u].includes("DetermineComponentFrameRoot");)u++;if(o===H.length||u===it.length)for(o=H.length-1,u=it.length-1;1<=o&&0<=u&&H[o]!==it[u];)u--;for(;1<=o&&0<=u;o--,u--)if(H[o]!==it[u]){if(o!==1||u!==1)do if(o--,u--,0>u||H[o]!==it[u]){var gt=`
`+H[o].replace(" at new "," at ");return e.displayName&&gt.includes("<anonymous>")&&(gt=gt.replace("<anonymous>",e.displayName)),gt}while(1<=o&&0<=u);break}}}finally{Ee=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ae(a):""}function rn(e){switch(e.tag){case 26:case 27:case 5:return ae(e.type);case 16:return ae("Lazy");case 13:return ae("Suspense");case 19:return ae("SuspenseList");case 0:case 15:return Ie(e.type,!1);case 11:return Ie(e.type.render,!1);case 1:return Ie(e.type,!0);case 31:return ae("Activity");default:return""}}function ke(e){try{var n="";do n+=rn(e),e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function be(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ue(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function an(e){var n=ue(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),o=""+e[n];if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var u=a.get,h=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(b){o=""+b,h.call(this,b)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return o},setValue:function(b){o=""+b},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function De(e){e._valueTracker||(e._valueTracker=an(e))}function jn(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=ue(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}function Ni(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Kn=/[\n"\\]/g;function Cn(e){return e.replace(Kn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Qe(e,n,a,o,u,h,b,R){e.name="",b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.type=b:e.removeAttribute("type"),n!=null?b==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+be(n)):e.value!==""+be(n)&&(e.value=""+be(n)):b!=="submit"&&b!=="reset"||e.removeAttribute("value"),n!=null?kn(e,b,be(n)):a!=null?kn(e,b,be(a)):o!=null&&e.removeAttribute("value"),u==null&&h!=null&&(e.defaultChecked=!!h),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?e.name=""+be(R):e.removeAttribute("name")}function Qn(e,n,a,o,u,h,b,R){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),n!=null||a!=null){if(!(h!=="submit"&&h!=="reset"||n!=null))return;a=a!=null?""+be(a):"",n=n!=null?""+be(n):a,R||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=R?e.checked:!!o,e.defaultChecked=!!o,b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"&&(e.name=b)}function kn(e,n,a){n==="number"&&Ni(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function fn(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+be(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function In(e,n,a){if(n!=null&&(n=""+be(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+be(a):""}function ks(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(ot(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=be(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o)}function ni(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Gv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rp(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||Gv.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function op(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&rp(e,u,o)}else for(var h in n)n.hasOwnProperty(h)&&rp(e,h,n[h])}function au(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),jv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cl(e){return jv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var su=null;function ru(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Xs=null,Ws=null;function lp(e){var n=vn(e);if(n&&(e=n.stateNode)){var a=e[It]||null;t:switch(e=n.stateNode,n.type){case"input":if(Qe(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Cn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[It]||null;if(!u)throw Error(s(90));Qe(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&jn(o)}break t;case"textarea":In(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&fn(e,!!a.multiple,n,!1)}}}var ou=!1;function cp(e,n,a){if(ou)return e(n,a);ou=!0;try{var o=e(n);return o}finally{if(ou=!1,(Xs!==null||Ws!==null)&&(Yl(),Xs&&(n=Xs,e=Ws,Ws=Xs=null,lp(n),e)))for(n=0;n<e.length;n++)lp(e[n])}}function Zr(e,n){var a=e.stateNode;if(a===null)return null;var o=a[It]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),lu=!1;if(ra)try{var Kr={};Object.defineProperty(Kr,"passive",{get:function(){lu=!0}}),window.addEventListener("test",Kr,Kr),window.removeEventListener("test",Kr,Kr)}catch{lu=!1}var Ca=null,cu=null,ul=null;function up(){if(ul)return ul;var e,n=cu,a=n.length,o,u="value"in Ca?Ca.value:Ca.textContent,h=u.length;for(e=0;e<a&&n[e]===u[e];e++);var b=a-e;for(o=1;o<=b&&n[a-o]===u[h-o];o++);return ul=u.slice(e,1<o?1-o:void 0)}function fl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function hl(){return!0}function fp(){return!1}function ii(e){function n(a,o,u,h,b){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=h,this.target=b,this.currentTarget=null;for(var R in e)e.hasOwnProperty(R)&&(a=e[R],this[R]=a?a(h):h[R]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?hl:fp,this.isPropagationStopped=fp,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=hl)},persist:function(){},isPersistent:hl}),n}var fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dl=ii(fs),Qr=v({},fs,{view:0,detail:0}),kv=ii(Qr),uu,fu,Jr,pl=v({},Qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:du,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jr&&(Jr&&e.type==="mousemove"?(uu=e.screenX-Jr.screenX,fu=e.screenY-Jr.screenY):fu=uu=0,Jr=e),uu)},movementY:function(e){return"movementY"in e?e.movementY:fu}}),hp=ii(pl),Xv=v({},pl,{dataTransfer:0}),Wv=ii(Xv),qv=v({},Qr,{relatedTarget:0}),hu=ii(qv),Yv=v({},fs,{animationName:0,elapsedTime:0,pseudoElement:0}),Zv=ii(Yv),Kv=v({},fs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Qv=ii(Kv),Jv=v({},fs,{data:0}),dp=ii(Jv),$v={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ex={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function nx(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=ex[e])?!!n[e]:!1}function du(){return nx}var ix=v({},Qr,{key:function(e){if(e.key){var n=$v[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=fl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?tx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:du,charCode:function(e){return e.type==="keypress"?fl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?fl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ax=ii(ix),sx=v({},pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pp=ii(sx),rx=v({},Qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:du}),ox=ii(rx),lx=v({},fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),cx=ii(lx),ux=v({},pl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),fx=ii(ux),hx=v({},fs,{newState:0,oldState:0}),dx=ii(hx),px=[9,13,27,32],pu=ra&&"CompositionEvent"in window,$r=null;ra&&"documentMode"in document&&($r=document.documentMode);var mx=ra&&"TextEvent"in window&&!$r,mp=ra&&(!pu||$r&&8<$r&&11>=$r),gp=" ",_p=!1;function vp(e,n){switch(e){case"keyup":return px.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var qs=!1;function gx(e,n){switch(e){case"compositionend":return xp(n);case"keypress":return n.which!==32?null:(_p=!0,gp);case"textInput":return e=n.data,e===gp&&_p?null:e;default:return null}}function _x(e,n){if(qs)return e==="compositionend"||!pu&&vp(e,n)?(e=up(),ul=cu=Ca=null,qs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return mp&&n.locale!=="ko"?null:n.data;default:return null}}var vx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function yp(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!vx[e.type]:n==="textarea"}function Sp(e,n,a,o){Xs?Ws?Ws.push(o):Ws=[o]:Xs=o,n=tc(n,"onChange"),0<n.length&&(a=new dl("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var to=null,eo=null;function xx(e){e_(e,0)}function ml(e){var n=Zn(e);if(jn(n))return e}function Mp(e,n){if(e==="change")return n}var Ep=!1;if(ra){var mu;if(ra){var gu="oninput"in document;if(!gu){var bp=document.createElement("div");bp.setAttribute("oninput","return;"),gu=typeof bp.oninput=="function"}mu=gu}else mu=!1;Ep=mu&&(!document.documentMode||9<document.documentMode)}function Tp(){to&&(to.detachEvent("onpropertychange",Ap),eo=to=null)}function Ap(e){if(e.propertyName==="value"&&ml(eo)){var n=[];Sp(n,eo,e,ru(e)),cp(xx,n)}}function yx(e,n,a){e==="focusin"?(Tp(),to=n,eo=a,to.attachEvent("onpropertychange",Ap)):e==="focusout"&&Tp()}function Sx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ml(eo)}function Mx(e,n){if(e==="click")return ml(n)}function Ex(e,n){if(e==="input"||e==="change")return ml(n)}function bx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var fi=typeof Object.is=="function"?Object.is:bx;function no(e,n){if(fi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!ce.call(n,u)||!fi(e[u],n[u]))return!1}return!0}function Rp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function wp(e,n){var a=Rp(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Rp(a)}}function Cp(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Cp(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Dp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Ni(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Ni(e.document)}return n}function _u(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Tx=ra&&"documentMode"in document&&11>=document.documentMode,Ys=null,vu=null,io=null,xu=!1;function Up(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;xu||Ys==null||Ys!==Ni(o)||(o=Ys,"selectionStart"in o&&_u(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),io&&no(io,o)||(io=o,o=tc(vu,"onSelect"),0<o.length&&(n=new dl("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=Ys)))}function hs(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Zs={animationend:hs("Animation","AnimationEnd"),animationiteration:hs("Animation","AnimationIteration"),animationstart:hs("Animation","AnimationStart"),transitionrun:hs("Transition","TransitionRun"),transitionstart:hs("Transition","TransitionStart"),transitioncancel:hs("Transition","TransitionCancel"),transitionend:hs("Transition","TransitionEnd")},yu={},Np={};ra&&(Np=document.createElement("div").style,"AnimationEvent"in window||(delete Zs.animationend.animation,delete Zs.animationiteration.animation,delete Zs.animationstart.animation),"TransitionEvent"in window||delete Zs.transitionend.transition);function ds(e){if(yu[e])return yu[e];if(!Zs[e])return e;var n=Zs[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Np)return yu[e]=n[a];return e}var Lp=ds("animationend"),Op=ds("animationiteration"),Pp=ds("animationstart"),Ax=ds("transitionrun"),Rx=ds("transitionstart"),wx=ds("transitioncancel"),Ip=ds("transitionend"),zp=new Map,Su="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Su.push("scrollEnd");function Li(e,n){zp.set(e,n),w(n,[e])}var Bp=new WeakMap;function Mi(e,n){if(typeof e=="object"&&e!==null){var a=Bp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:ke(n)},Bp.set(e,n),n)}return{value:e,source:n,stack:ke(n)}}var Ei=[],Ks=0,Mu=0;function gl(){for(var e=Ks,n=Mu=Ks=0;n<e;){var a=Ei[n];Ei[n++]=null;var o=Ei[n];Ei[n++]=null;var u=Ei[n];Ei[n++]=null;var h=Ei[n];if(Ei[n++]=null,o!==null&&u!==null){var b=o.pending;b===null?u.next=u:(u.next=b.next,b.next=u),o.pending=u}h!==0&&Fp(a,u,h)}}function _l(e,n,a,o){Ei[Ks++]=e,Ei[Ks++]=n,Ei[Ks++]=a,Ei[Ks++]=o,Mu|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Eu(e,n,a,o){return _l(e,n,a,o),vl(e)}function Qs(e,n){return _l(e,null,null,n),vl(e)}function Fp(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,h=e.return;h!==null;)h.childLanes|=a,o=h.alternate,o!==null&&(o.childLanes|=a),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(u=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,u&&n!==null&&(u=31-jt(a),e=h.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),h):null}function vl(e){if(50<Co)throw Co=0,Df=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Js={};function Cx(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hi(e,n,a,o){return new Cx(e,n,a,o)}function bu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function oa(e,n){var a=e.alternate;return a===null?(a=hi(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Hp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function xl(e,n,a,o,u,h){var b=0;if(o=e,typeof e=="function")bu(e)&&(b=1);else if(typeof e=="string")b=Uy(e,a,Ut.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case U:return e=hi(31,a,n,u),e.elementType=U,e.lanes=h,e;case E:return ps(a.children,u,h,n);case A:b=8,u|=24;break;case M:return e=hi(12,a,n,u|2),e.elementType=M,e.lanes=h,e;case z:return e=hi(13,a,n,u),e.elementType=z,e.lanes=h,e;case B:return e=hi(19,a,n,u),e.elementType=B,e.lanes=h,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case x:case N:b=10;break t;case O:b=9;break t;case D:b=11;break t;case G:b=14;break t;case j:b=16,o=null;break t}b=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=hi(b,a,n,u),n.elementType=e,n.type=o,n.lanes=h,n}function ps(e,n,a,o){return e=hi(7,e,o,n),e.lanes=a,e}function Tu(e,n,a){return e=hi(6,e,null,n),e.lanes=a,e}function Au(e,n,a){return n=hi(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var $s=[],tr=0,yl=null,Sl=0,bi=[],Ti=0,ms=null,la=1,ca="";function gs(e,n){$s[tr++]=Sl,$s[tr++]=yl,yl=e,Sl=n}function Gp(e,n,a){bi[Ti++]=la,bi[Ti++]=ca,bi[Ti++]=ms,ms=e;var o=la;e=ca;var u=32-jt(o)-1;o&=~(1<<u),a+=1;var h=32-jt(n)+u;if(30<h){var b=u-u%5;h=(o&(1<<b)-1).toString(32),o>>=b,u-=b,la=1<<32-jt(n)+u|a<<u|o,ca=h+e}else la=1<<h|a<<u|o,ca=e}function Ru(e){e.return!==null&&(gs(e,1),Gp(e,1,0))}function wu(e){for(;e===yl;)yl=$s[--tr],$s[tr]=null,Sl=$s[--tr],$s[tr]=null;for(;e===ms;)ms=bi[--Ti],bi[Ti]=null,ca=bi[--Ti],bi[Ti]=null,la=bi[--Ti],bi[Ti]=null}var Jn=null,hn=null,Fe=!1,_s=null,Yi=!1,Cu=Error(s(519));function vs(e){var n=Error(s(418,""));throw ro(Mi(n,e)),Cu}function Vp(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[le]=e,n[It]=o,a){case"dialog":Ne("cancel",n),Ne("close",n);break;case"iframe":case"object":case"embed":Ne("load",n);break;case"video":case"audio":for(a=0;a<Uo.length;a++)Ne(Uo[a],n);break;case"source":Ne("error",n);break;case"img":case"image":case"link":Ne("error",n),Ne("load",n);break;case"details":Ne("toggle",n);break;case"input":Ne("invalid",n),Qn(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0),De(n);break;case"select":Ne("invalid",n);break;case"textarea":Ne("invalid",n),ks(n,o.value,o.defaultValue,o.children),De(n)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||s_(n.textContent,a)?(o.popover!=null&&(Ne("beforetoggle",n),Ne("toggle",n)),o.onScroll!=null&&Ne("scroll",n),o.onScrollEnd!=null&&Ne("scrollend",n),o.onClick!=null&&(n.onclick=ec),n=!0):n=!1,n||vs(e)}function jp(e){for(Jn=e.return;Jn;)switch(Jn.tag){case 5:case 13:Yi=!1;return;case 27:case 3:Yi=!0;return;default:Jn=Jn.return}}function ao(e){if(e!==Jn)return!1;if(!Fe)return jp(e),Fe=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Wf(e.type,e.memoizedProps)),a=!a),a&&hn&&vs(e),jp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));t:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8)if(a=e.data,a==="/$"){if(n===0){hn=Pi(e.nextSibling);break t}n--}else a!=="$"&&a!=="$!"&&a!=="$?"||n++;e=e.nextSibling}hn=null}}else n===27?(n=hn,Xa(e.type)?(e=Kf,Kf=null,hn=e):hn=n):hn=Jn?Pi(e.stateNode.nextSibling):null;return!0}function so(){hn=Jn=null,Fe=!1}function kp(){var e=_s;return e!==null&&(ri===null?ri=e:ri.push.apply(ri,e),_s=null),e}function ro(e){_s===null?_s=[e]:_s.push(e)}var Du=k(null),xs=null,ua=null;function Da(e,n,a){bt(Du,n._currentValue),n._currentValue=a}function fa(e){e._currentValue=Du.current,yt(Du)}function Uu(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function Nu(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var h=u.dependencies;if(h!==null){var b=u.child;h=h.firstContext;t:for(;h!==null;){var R=h;h=u;for(var H=0;H<n.length;H++)if(R.context===n[H]){h.lanes|=a,R=h.alternate,R!==null&&(R.lanes|=a),Uu(h.return,a,e),o||(b=null);break t}h=R.next}}else if(u.tag===18){if(b=u.return,b===null)throw Error(s(341));b.lanes|=a,h=b.alternate,h!==null&&(h.lanes|=a),Uu(b,a,e),b=null}else b=u.child;if(b!==null)b.return=u;else for(b=u;b!==null;){if(b===e){b=null;break}if(u=b.sibling,u!==null){u.return=b.return,b=u;break}b=b.return}u=b}}function oo(e,n,a,o){e=null;for(var u=n,h=!1;u!==null;){if(!h){if((u.flags&524288)!==0)h=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var b=u.alternate;if(b===null)throw Error(s(387));if(b=b.memoizedProps,b!==null){var R=u.type;fi(u.pendingProps.value,b.value)||(e!==null?e.push(R):e=[R])}}else if(u===St.current){if(b=u.alternate,b===null)throw Error(s(387));b.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(zo):e=[zo])}u=u.return}e!==null&&Nu(n,e,a,o),n.flags|=262144}function Ml(e){for(e=e.firstContext;e!==null;){if(!fi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ys(e){xs=e,ua=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Xn(e){return Xp(xs,e)}function El(e,n){return xs===null&&ys(e),Xp(e,n)}function Xp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(e===null)throw Error(s(308));ua=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else ua=ua.next=n;return a}var Dx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},Ux=r.unstable_scheduleCallback,Nx=r.unstable_NormalPriority,En={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Lu(){return{controller:new Dx,data:new Map,refCount:0}}function lo(e){e.refCount--,e.refCount===0&&Ux(Nx,function(){e.controller.abort()})}var co=null,Ou=0,er=0,nr=null;function Lx(e,n){if(co===null){var a=co=[];Ou=0,er=zf(),nr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Ou++,n.then(Wp,Wp),n}function Wp(){if(--Ou===0&&co!==null){nr!==null&&(nr.status="fulfilled");var e=co;co=null,er=0,nr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Ox(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var qp=I.S;I.S=function(e,n){typeof n=="object"&&n!==null&&typeof n.then=="function"&&Lx(e,n),qp!==null&&qp(e,n)};var Ss=k(null);function Pu(){var e=Ss.current;return e!==null?e:nn.pooledCache}function bl(e,n){n===null?bt(Ss,Ss.current):bt(Ss,n.pool)}function Yp(){var e=Pu();return e===null?null:{parent:En._currentValue,pool:e}}var uo=Error(s(460)),Zp=Error(s(474)),Tl=Error(s(542)),Iu={then:function(){}};function Kp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Al(){}function Qp(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Al,Al),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,$p(e),e;default:if(typeof n.status=="string")n.then(Al,Al);else{if(e=nn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,$p(e),e}throw fo=n,uo}}var fo=null;function Jp(){if(fo===null)throw Error(s(459));var e=fo;return fo=null,e}function $p(e){if(e===uo||e===Tl)throw Error(s(483))}var Ua=!1;function zu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Bu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Na(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function La(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Ve&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=vl(e),Fp(e,null,a),n}return _l(e,o,n,a),vl(e)}function ho(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,$t(e,a)}}function Fu(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var b={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?u=h=b:h=h.next=b,a=a.next}while(a!==null);h===null?u=h=n:h=h.next=n}else u=h=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:h,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Hu=!1;function po(){if(Hu){var e=nr;if(e!==null)throw e}}function mo(e,n,a,o){Hu=!1;var u=e.updateQueue;Ua=!1;var h=u.firstBaseUpdate,b=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var H=R,it=H.next;H.next=null,b===null?h=it:b.next=it,b=H;var gt=e.alternate;gt!==null&&(gt=gt.updateQueue,R=gt.lastBaseUpdate,R!==b&&(R===null?gt.firstBaseUpdate=it:R.next=it,gt.lastBaseUpdate=H))}if(h!==null){var Et=u.baseState;b=0,gt=it=H=null,R=h;do{var st=R.lane&-536870913,rt=st!==R.lane;if(rt?(Pe&st)===st:(o&st)===st){st!==0&&st===er&&(Hu=!0),gt!==null&&(gt=gt.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var ve=e,he=R;st=n;var qe=a;switch(he.tag){case 1:if(ve=he.payload,typeof ve=="function"){Et=ve.call(qe,Et,st);break t}Et=ve;break t;case 3:ve.flags=ve.flags&-65537|128;case 0:if(ve=he.payload,st=typeof ve=="function"?ve.call(qe,Et,st):ve,st==null)break t;Et=v({},Et,st);break t;case 2:Ua=!0}}st=R.callback,st!==null&&(e.flags|=64,rt&&(e.flags|=8192),rt=u.callbacks,rt===null?u.callbacks=[st]:rt.push(st))}else rt={lane:st,tag:R.tag,payload:R.payload,callback:R.callback,next:null},gt===null?(it=gt=rt,H=Et):gt=gt.next=rt,b|=st;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;rt=R,R=rt.next,rt.next=null,u.lastBaseUpdate=rt,u.shared.pending=null}}while(!0);gt===null&&(H=Et),u.baseState=H,u.firstBaseUpdate=it,u.lastBaseUpdate=gt,h===null&&(u.shared.lanes=0),Ga|=b,e.lanes=b,e.memoizedState=Et}}function tm(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function em(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)tm(a[e],n)}var ir=k(null),Rl=k(0);function nm(e,n){e=va,bt(Rl,e),bt(ir,n),va=e|n.baseLanes}function Gu(){bt(Rl,va),bt(ir,ir.current)}function Vu(){va=Rl.current,yt(ir),yt(Rl)}var Oa=0,Re=null,Xe=null,xn=null,wl=!1,ar=!1,Ms=!1,Cl=0,go=0,sr=null,Px=0;function gn(){throw Error(s(321))}function ju(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!fi(e[a],n[a]))return!1;return!0}function ku(e,n,a,o,u,h){return Oa=h,Re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,I.H=e===null||e.memoizedState===null?Fm:Hm,Ms=!1,h=a(o,u),Ms=!1,ar&&(h=am(n,a,o,u)),im(e),h}function im(e){I.H=Pl;var n=Xe!==null&&Xe.next!==null;if(Oa=0,xn=Xe=Re=null,wl=!1,go=0,sr=null,n)throw Error(s(300));e===null||Dn||(e=e.dependencies,e!==null&&Ml(e)&&(Dn=!0))}function am(e,n,a,o){Re=e;var u=0;do{if(ar&&(sr=null),go=0,ar=!1,25<=u)throw Error(s(301));if(u+=1,xn=Xe=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}I.H=Vx,h=n(a,o)}while(ar);return h}function Ix(){var e=I.H,n=e.useState()[0];return n=typeof n.then=="function"?_o(n):n,e=e.useState()[0],(Xe!==null?Xe.memoizedState:null)!==e&&(Re.flags|=1024),n}function Xu(){var e=Cl!==0;return Cl=0,e}function Wu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function qu(e){if(wl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}wl=!1}Oa=0,xn=Xe=Re=null,ar=!1,go=Cl=0,sr=null}function ai(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?Re.memoizedState=xn=e:xn=xn.next=e,xn}function yn(){if(Xe===null){var e=Re.alternate;e=e!==null?e.memoizedState:null}else e=Xe.next;var n=xn===null?Re.memoizedState:xn.next;if(n!==null)xn=n,Xe=e;else{if(e===null)throw Re.alternate===null?Error(s(467)):Error(s(310));Xe=e,e={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},xn===null?Re.memoizedState=xn=e:xn=xn.next=e}return xn}function Yu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function _o(e){var n=go;return go+=1,sr===null&&(sr=[]),e=Qp(sr,e,n),n=Re,(xn===null?n.memoizedState:xn.next)===null&&(n=n.alternate,I.H=n===null||n.memoizedState===null?Fm:Hm),e}function Dl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return _o(e);if(e.$$typeof===N)return Xn(e)}throw Error(s(438,String(e)))}function Zu(e){var n=null,a=Re.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=Re.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Yu(),Re.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=C;return n.index++,a}function ha(e,n){return typeof n=="function"?n(e):n}function Ul(e){var n=yn();return Ku(n,Xe,e)}function Ku(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,h=o.pending;if(h!==null){if(u!==null){var b=u.next;u.next=h.next,h.next=b}n.baseQueue=u=h,o.pending=null}if(h=e.baseState,u===null)e.memoizedState=h;else{n=u.next;var R=b=null,H=null,it=n,gt=!1;do{var Et=it.lane&-536870913;if(Et!==it.lane?(Pe&Et)===Et:(Oa&Et)===Et){var st=it.revertLane;if(st===0)H!==null&&(H=H.next={lane:0,revertLane:0,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null}),Et===er&&(gt=!0);else if((Oa&st)===st){it=it.next,st===er&&(gt=!0);continue}else Et={lane:0,revertLane:it.revertLane,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},H===null?(R=H=Et,b=h):H=H.next=Et,Re.lanes|=st,Ga|=st;Et=it.action,Ms&&a(h,Et),h=it.hasEagerState?it.eagerState:a(h,Et)}else st={lane:Et,revertLane:it.revertLane,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},H===null?(R=H=st,b=h):H=H.next=st,Re.lanes|=Et,Ga|=Et;it=it.next}while(it!==null&&it!==n);if(H===null?b=h:H.next=R,!fi(h,e.memoizedState)&&(Dn=!0,gt&&(a=nr,a!==null)))throw a;e.memoizedState=h,e.baseState=b,e.baseQueue=H,o.lastRenderedState=h}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Qu(e){var n=yn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,h=n.memoizedState;if(u!==null){a.pending=null;var b=u=u.next;do h=e(h,b.action),b=b.next;while(b!==u);fi(h,n.memoizedState)||(Dn=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),a.lastRenderedState=h}return[h,o]}function sm(e,n,a){var o=Re,u=yn(),h=Fe;if(h){if(a===void 0)throw Error(s(407));a=a()}else a=n();var b=!fi((Xe||u).memoizedState,a);b&&(u.memoizedState=a,Dn=!0),u=u.queue;var R=lm.bind(null,o,u,e);if(vo(2048,8,R,[e]),u.getSnapshot!==n||b||xn!==null&&xn.memoizedState.tag&1){if(o.flags|=2048,rr(9,Nl(),om.bind(null,o,u,a,n),null),nn===null)throw Error(s(349));h||(Oa&124)!==0||rm(o,n,a)}return a}function rm(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=Re.updateQueue,n===null?(n=Yu(),Re.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function om(e,n,a,o){n.value=a,n.getSnapshot=o,cm(n)&&um(e)}function lm(e,n,a){return a(function(){cm(n)&&um(e)})}function cm(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!fi(e,a)}catch{return!0}}function um(e){var n=Qs(e,2);n!==null&&_i(n,e,2)}function Ju(e){var n=ai();if(typeof e=="function"){var a=e;if(e=a(),Ms){ht(!0);try{a()}finally{ht(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:e},n}function fm(e,n,a,o){return e.baseState=a,Ku(e,Xe,typeof o=="function"?o:ha)}function zx(e,n,a,o,u){if(Ol(e))throw Error(s(485));if(e=n.action,e!==null){var h={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(b){h.listeners.push(b)}};I.T!==null?a(!0):h.isTransition=!1,o(h),a=n.pending,a===null?(h.next=n.pending=h,hm(n,h)):(h.next=a.next,n.pending=a.next=h)}}function hm(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var h=I.T,b={};I.T=b;try{var R=a(u,o),H=I.S;H!==null&&H(b,R),dm(e,n,R)}catch(it){$u(e,n,it)}finally{I.T=h}}else try{h=a(u,o),dm(e,n,h)}catch(it){$u(e,n,it)}}function dm(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){pm(e,n,o)},function(o){return $u(e,n,o)}):pm(e,n,a)}function pm(e,n,a){n.status="fulfilled",n.value=a,mm(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,hm(e,a)))}function $u(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,mm(n),n=n.next;while(n!==o)}e.action=null}function mm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function gm(e,n){return n}function _m(e,n){if(Fe){var a=nn.formState;if(a!==null){t:{var o=Re;if(Fe){if(hn){e:{for(var u=hn,h=Yi;u.nodeType!==8;){if(!h){u=null;break e}if(u=Pi(u.nextSibling),u===null){u=null;break e}}h=u.data,u=h==="F!"||h==="F"?u:null}if(u){hn=Pi(u.nextSibling),o=u.data==="F!";break t}}vs(o)}o=!1}o&&(n=a[0])}}return a=ai(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gm,lastRenderedState:n},a.queue=o,a=Im.bind(null,Re,o),o.dispatch=a,o=Ju(!1),h=sf.bind(null,Re,!1,o.queue),o=ai(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=zx.bind(null,Re,u,h,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function vm(e){var n=yn();return xm(n,Xe,e)}function xm(e,n,a){if(n=Ku(e,n,gm)[0],e=Ul(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=_o(n)}catch(b){throw b===uo?Tl:b}else o=n;n=yn();var u=n.queue,h=u.dispatch;return a!==n.memoizedState&&(Re.flags|=2048,rr(9,Nl(),Bx.bind(null,u,a),null)),[o,h,e]}function Bx(e,n){e.action=n}function ym(e){var n=yn(),a=Xe;if(a!==null)return xm(n,a,e);yn(),n=n.memoizedState,a=yn();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function rr(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=Re.updateQueue,n===null&&(n=Yu(),Re.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function Nl(){return{destroy:void 0,resource:void 0}}function Sm(){return yn().memoizedState}function Ll(e,n,a,o){var u=ai();o=o===void 0?null:o,Re.flags|=e,u.memoizedState=rr(1|n,Nl(),a,o)}function vo(e,n,a,o){var u=yn();o=o===void 0?null:o;var h=u.memoizedState.inst;Xe!==null&&o!==null&&ju(o,Xe.memoizedState.deps)?u.memoizedState=rr(n,h,a,o):(Re.flags|=e,u.memoizedState=rr(1|n,h,a,o))}function Mm(e,n){Ll(8390656,8,e,n)}function Em(e,n){vo(2048,8,e,n)}function bm(e,n){return vo(4,2,e,n)}function Tm(e,n){return vo(4,4,e,n)}function Am(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Rm(e,n,a){a=a!=null?a.concat([e]):null,vo(4,4,Am.bind(null,n,e),a)}function tf(){}function wm(e,n){var a=yn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&ju(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function Cm(e,n){var a=yn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&ju(n,o[1]))return o[0];if(o=e(),Ms){ht(!0);try{e()}finally{ht(!1)}}return a.memoizedState=[o,n],o}function ef(e,n,a){return a===void 0||(Oa&1073741824)!==0?e.memoizedState=n:(e.memoizedState=a,e=Ng(),Re.lanes|=e,Ga|=e,a)}function Dm(e,n,a,o){return fi(a,n)?a:ir.current!==null?(e=ef(e,a,o),fi(e,n)||(Dn=!0),e):(Oa&42)===0?(Dn=!0,e.memoizedState=a):(e=Ng(),Re.lanes|=e,Ga|=e,n)}function Um(e,n,a,o,u){var h=et.p;et.p=h!==0&&8>h?h:8;var b=I.T,R={};I.T=R,sf(e,!1,n,a);try{var H=u(),it=I.S;if(it!==null&&it(R,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var gt=Ox(H,o);xo(e,n,gt,gi(e))}else xo(e,n,o,gi(e))}catch(Et){xo(e,n,{then:function(){},status:"rejected",reason:Et},gi())}finally{et.p=h,I.T=b}}function Fx(){}function nf(e,n,a,o){if(e.tag!==5)throw Error(s(476));var u=Nm(e).queue;Um(e,u,n,Z,a===null?Fx:function(){return Lm(e),a(o)})}function Nm(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:Z},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Lm(e){var n=Nm(e).next.queue;xo(e,n,{},gi())}function af(){return Xn(zo)}function Om(){return yn().memoizedState}function Pm(){return yn().memoizedState}function Hx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=gi();e=Na(a);var o=La(n,e,a);o!==null&&(_i(o,n,a),ho(o,n,a)),n={cache:Lu()},e.payload=n;return}n=n.return}}function Gx(e,n,a){var o=gi();a={lane:o,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},Ol(e)?zm(n,a):(a=Eu(e,n,a,o),a!==null&&(_i(a,e,o),Bm(a,n,o)))}function Im(e,n,a){var o=gi();xo(e,n,a,o)}function xo(e,n,a,o){var u={lane:o,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ol(e))zm(n,u);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var b=n.lastRenderedState,R=h(b,a);if(u.hasEagerState=!0,u.eagerState=R,fi(R,b))return _l(e,n,u,0),nn===null&&gl(),!1}catch{}finally{}if(a=Eu(e,n,u,o),a!==null)return _i(a,e,o),Bm(a,n,o),!0}return!1}function sf(e,n,a,o){if(o={lane:2,revertLane:zf(),action:o,hasEagerState:!1,eagerState:null,next:null},Ol(e)){if(n)throw Error(s(479))}else n=Eu(e,a,o,2),n!==null&&_i(n,e,2)}function Ol(e){var n=e.alternate;return e===Re||n!==null&&n===Re}function zm(e,n){ar=wl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Bm(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,$t(e,a)}}var Pl={readContext:Xn,use:Dl,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useLayoutEffect:gn,useInsertionEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useSyncExternalStore:gn,useId:gn,useHostTransitionStatus:gn,useFormState:gn,useActionState:gn,useOptimistic:gn,useMemoCache:gn,useCacheRefresh:gn},Fm={readContext:Xn,use:Dl,useCallback:function(e,n){return ai().memoizedState=[e,n===void 0?null:n],e},useContext:Xn,useEffect:Mm,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Ll(4194308,4,Am.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Ll(4194308,4,e,n)},useInsertionEffect:function(e,n){Ll(4,2,e,n)},useMemo:function(e,n){var a=ai();n=n===void 0?null:n;var o=e();if(Ms){ht(!0);try{e()}finally{ht(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=ai();if(a!==void 0){var u=a(n);if(Ms){ht(!0);try{a(n)}finally{ht(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=Gx.bind(null,Re,e),[o.memoizedState,e]},useRef:function(e){var n=ai();return e={current:e},n.memoizedState=e},useState:function(e){e=Ju(e);var n=e.queue,a=Im.bind(null,Re,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:tf,useDeferredValue:function(e,n){var a=ai();return ef(a,e,n)},useTransition:function(){var e=Ju(!1);return e=Um.bind(null,Re,e.queue,!0,!1),ai().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=Re,u=ai();if(Fe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),nn===null)throw Error(s(349));(Pe&124)!==0||rm(o,n,a)}u.memoizedState=a;var h={value:a,getSnapshot:n};return u.queue=h,Mm(lm.bind(null,o,h,e),[e]),o.flags|=2048,rr(9,Nl(),om.bind(null,o,h,a,n),null),a},useId:function(){var e=ai(),n=nn.identifierPrefix;if(Fe){var a=ca,o=la;a=(o&~(1<<32-jt(o)-1)).toString(32)+a,n="«"+n+"R"+a,a=Cl++,0<a&&(n+="H"+a.toString(32)),n+="»"}else a=Px++,n="«"+n+"r"+a.toString(32)+"»";return e.memoizedState=n},useHostTransitionStatus:af,useFormState:_m,useActionState:_m,useOptimistic:function(e){var n=ai();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=sf.bind(null,Re,!0,a),a.dispatch=n,[e,n]},useMemoCache:Zu,useCacheRefresh:function(){return ai().memoizedState=Hx.bind(null,Re)}},Hm={readContext:Xn,use:Dl,useCallback:wm,useContext:Xn,useEffect:Em,useImperativeHandle:Rm,useInsertionEffect:bm,useLayoutEffect:Tm,useMemo:Cm,useReducer:Ul,useRef:Sm,useState:function(){return Ul(ha)},useDebugValue:tf,useDeferredValue:function(e,n){var a=yn();return Dm(a,Xe.memoizedState,e,n)},useTransition:function(){var e=Ul(ha)[0],n=yn().memoizedState;return[typeof e=="boolean"?e:_o(e),n]},useSyncExternalStore:sm,useId:Om,useHostTransitionStatus:af,useFormState:vm,useActionState:vm,useOptimistic:function(e,n){var a=yn();return fm(a,Xe,e,n)},useMemoCache:Zu,useCacheRefresh:Pm},Vx={readContext:Xn,use:Dl,useCallback:wm,useContext:Xn,useEffect:Em,useImperativeHandle:Rm,useInsertionEffect:bm,useLayoutEffect:Tm,useMemo:Cm,useReducer:Qu,useRef:Sm,useState:function(){return Qu(ha)},useDebugValue:tf,useDeferredValue:function(e,n){var a=yn();return Xe===null?ef(a,e,n):Dm(a,Xe.memoizedState,e,n)},useTransition:function(){var e=Qu(ha)[0],n=yn().memoizedState;return[typeof e=="boolean"?e:_o(e),n]},useSyncExternalStore:sm,useId:Om,useHostTransitionStatus:af,useFormState:ym,useActionState:ym,useOptimistic:function(e,n){var a=yn();return Xe!==null?fm(a,Xe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Zu,useCacheRefresh:Pm},or=null,yo=0;function Il(e){var n=yo;return yo+=1,or===null&&(or=[]),Qp(or,e,n)}function So(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function zl(e,n){throw n.$$typeof===_?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Gm(e){var n=e._init;return n(e._payload)}function Vm(e){function n(Q,X){if(e){var tt=Q.deletions;tt===null?(Q.deletions=[X],Q.flags|=16):tt.push(X)}}function a(Q,X){if(!e)return null;for(;X!==null;)n(Q,X),X=X.sibling;return null}function o(Q){for(var X=new Map;Q!==null;)Q.key!==null?X.set(Q.key,Q):X.set(Q.index,Q),Q=Q.sibling;return X}function u(Q,X){return Q=oa(Q,X),Q.index=0,Q.sibling=null,Q}function h(Q,X,tt){return Q.index=tt,e?(tt=Q.alternate,tt!==null?(tt=tt.index,tt<X?(Q.flags|=67108866,X):tt):(Q.flags|=67108866,X)):(Q.flags|=1048576,X)}function b(Q){return e&&Q.alternate===null&&(Q.flags|=67108866),Q}function R(Q,X,tt,xt){return X===null||X.tag!==6?(X=Tu(tt,Q.mode,xt),X.return=Q,X):(X=u(X,tt),X.return=Q,X)}function H(Q,X,tt,xt){var ee=tt.type;return ee===E?gt(Q,X,tt.props.children,xt,tt.key):X!==null&&(X.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===j&&Gm(ee)===X.type)?(X=u(X,tt.props),So(X,tt),X.return=Q,X):(X=xl(tt.type,tt.key,tt.props,null,Q.mode,xt),So(X,tt),X.return=Q,X)}function it(Q,X,tt,xt){return X===null||X.tag!==4||X.stateNode.containerInfo!==tt.containerInfo||X.stateNode.implementation!==tt.implementation?(X=Au(tt,Q.mode,xt),X.return=Q,X):(X=u(X,tt.children||[]),X.return=Q,X)}function gt(Q,X,tt,xt,ee){return X===null||X.tag!==7?(X=ps(tt,Q.mode,xt,ee),X.return=Q,X):(X=u(X,tt),X.return=Q,X)}function Et(Q,X,tt){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Tu(""+X,Q.mode,tt),X.return=Q,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case y:return tt=xl(X.type,X.key,X.props,null,Q.mode,tt),So(tt,X),tt.return=Q,tt;case S:return X=Au(X,Q.mode,tt),X.return=Q,X;case j:var xt=X._init;return X=xt(X._payload),Et(Q,X,tt)}if(ot(X)||Y(X))return X=ps(X,Q.mode,tt,null),X.return=Q,X;if(typeof X.then=="function")return Et(Q,Il(X),tt);if(X.$$typeof===N)return Et(Q,El(Q,X),tt);zl(Q,X)}return null}function st(Q,X,tt,xt){var ee=X!==null?X.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return ee!==null?null:R(Q,X,""+tt,xt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case y:return tt.key===ee?H(Q,X,tt,xt):null;case S:return tt.key===ee?it(Q,X,tt,xt):null;case j:return ee=tt._init,tt=ee(tt._payload),st(Q,X,tt,xt)}if(ot(tt)||Y(tt))return ee!==null?null:gt(Q,X,tt,xt,null);if(typeof tt.then=="function")return st(Q,X,Il(tt),xt);if(tt.$$typeof===N)return st(Q,X,El(Q,tt),xt);zl(Q,tt)}return null}function rt(Q,X,tt,xt,ee){if(typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint")return Q=Q.get(tt)||null,R(X,Q,""+xt,ee);if(typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case y:return Q=Q.get(xt.key===null?tt:xt.key)||null,H(X,Q,xt,ee);case S:return Q=Q.get(xt.key===null?tt:xt.key)||null,it(X,Q,xt,ee);case j:var Ce=xt._init;return xt=Ce(xt._payload),rt(Q,X,tt,xt,ee)}if(ot(xt)||Y(xt))return Q=Q.get(tt)||null,gt(X,Q,xt,ee,null);if(typeof xt.then=="function")return rt(Q,X,tt,Il(xt),ee);if(xt.$$typeof===N)return rt(Q,X,tt,El(X,xt),ee);zl(X,xt)}return null}function ve(Q,X,tt,xt){for(var ee=null,Ce=null,re=X,ge=X=0,Nn=null;re!==null&&ge<tt.length;ge++){re.index>ge?(Nn=re,re=null):Nn=re.sibling;var ze=st(Q,re,tt[ge],xt);if(ze===null){re===null&&(re=Nn);break}e&&re&&ze.alternate===null&&n(Q,re),X=h(ze,X,ge),Ce===null?ee=ze:Ce.sibling=ze,Ce=ze,re=Nn}if(ge===tt.length)return a(Q,re),Fe&&gs(Q,ge),ee;if(re===null){for(;ge<tt.length;ge++)re=Et(Q,tt[ge],xt),re!==null&&(X=h(re,X,ge),Ce===null?ee=re:Ce.sibling=re,Ce=re);return Fe&&gs(Q,ge),ee}for(re=o(re);ge<tt.length;ge++)Nn=rt(re,Q,ge,tt[ge],xt),Nn!==null&&(e&&Nn.alternate!==null&&re.delete(Nn.key===null?ge:Nn.key),X=h(Nn,X,ge),Ce===null?ee=Nn:Ce.sibling=Nn,Ce=Nn);return e&&re.forEach(function(Ka){return n(Q,Ka)}),Fe&&gs(Q,ge),ee}function he(Q,X,tt,xt){if(tt==null)throw Error(s(151));for(var ee=null,Ce=null,re=X,ge=X=0,Nn=null,ze=tt.next();re!==null&&!ze.done;ge++,ze=tt.next()){re.index>ge?(Nn=re,re=null):Nn=re.sibling;var Ka=st(Q,re,ze.value,xt);if(Ka===null){re===null&&(re=Nn);break}e&&re&&Ka.alternate===null&&n(Q,re),X=h(Ka,X,ge),Ce===null?ee=Ka:Ce.sibling=Ka,Ce=Ka,re=Nn}if(ze.done)return a(Q,re),Fe&&gs(Q,ge),ee;if(re===null){for(;!ze.done;ge++,ze=tt.next())ze=Et(Q,ze.value,xt),ze!==null&&(X=h(ze,X,ge),Ce===null?ee=ze:Ce.sibling=ze,Ce=ze);return Fe&&gs(Q,ge),ee}for(re=o(re);!ze.done;ge++,ze=tt.next())ze=rt(re,Q,ge,ze.value,xt),ze!==null&&(e&&ze.alternate!==null&&re.delete(ze.key===null?ge:ze.key),X=h(ze,X,ge),Ce===null?ee=ze:Ce.sibling=ze,Ce=ze);return e&&re.forEach(function(jy){return n(Q,jy)}),Fe&&gs(Q,ge),ee}function qe(Q,X,tt,xt){if(typeof tt=="object"&&tt!==null&&tt.type===E&&tt.key===null&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case y:t:{for(var ee=tt.key;X!==null;){if(X.key===ee){if(ee=tt.type,ee===E){if(X.tag===7){a(Q,X.sibling),xt=u(X,tt.props.children),xt.return=Q,Q=xt;break t}}else if(X.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===j&&Gm(ee)===X.type){a(Q,X.sibling),xt=u(X,tt.props),So(xt,tt),xt.return=Q,Q=xt;break t}a(Q,X);break}else n(Q,X);X=X.sibling}tt.type===E?(xt=ps(tt.props.children,Q.mode,xt,tt.key),xt.return=Q,Q=xt):(xt=xl(tt.type,tt.key,tt.props,null,Q.mode,xt),So(xt,tt),xt.return=Q,Q=xt)}return b(Q);case S:t:{for(ee=tt.key;X!==null;){if(X.key===ee)if(X.tag===4&&X.stateNode.containerInfo===tt.containerInfo&&X.stateNode.implementation===tt.implementation){a(Q,X.sibling),xt=u(X,tt.children||[]),xt.return=Q,Q=xt;break t}else{a(Q,X);break}else n(Q,X);X=X.sibling}xt=Au(tt,Q.mode,xt),xt.return=Q,Q=xt}return b(Q);case j:return ee=tt._init,tt=ee(tt._payload),qe(Q,X,tt,xt)}if(ot(tt))return ve(Q,X,tt,xt);if(Y(tt)){if(ee=Y(tt),typeof ee!="function")throw Error(s(150));return tt=ee.call(tt),he(Q,X,tt,xt)}if(typeof tt.then=="function")return qe(Q,X,Il(tt),xt);if(tt.$$typeof===N)return qe(Q,X,El(Q,tt),xt);zl(Q,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,X!==null&&X.tag===6?(a(Q,X.sibling),xt=u(X,tt),xt.return=Q,Q=xt):(a(Q,X),xt=Tu(tt,Q.mode,xt),xt.return=Q,Q=xt),b(Q)):a(Q,X)}return function(Q,X,tt,xt){try{yo=0;var ee=qe(Q,X,tt,xt);return or=null,ee}catch(re){if(re===uo||re===Tl)throw re;var Ce=hi(29,re,null,Q.mode);return Ce.lanes=xt,Ce.return=Q,Ce}finally{}}}var lr=Vm(!0),jm=Vm(!1),Ai=k(null),Zi=null;function Pa(e){var n=e.alternate;bt(bn,bn.current&1),bt(Ai,e),Zi===null&&(n===null||ir.current!==null||n.memoizedState!==null)&&(Zi=e)}function km(e){if(e.tag===22){if(bt(bn,bn.current),bt(Ai,e),Zi===null){var n=e.alternate;n!==null&&n.memoizedState!==null&&(Zi=e)}}else Ia()}function Ia(){bt(bn,bn.current),bt(Ai,Ai.current)}function da(e){yt(Ai),Zi===e&&(Zi=null),yt(bn)}var bn=k(0);function Bl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||Zf(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}function rf(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:v({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var of={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=gi(),u=Na(o);u.payload=n,a!=null&&(u.callback=a),n=La(e,u,o),n!==null&&(_i(n,e,o),ho(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=gi(),u=Na(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=La(e,u,o),n!==null&&(_i(n,e,o),ho(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=gi(),o=Na(a);o.tag=2,n!=null&&(o.callback=n),n=La(e,o,a),n!==null&&(_i(n,e,a),ho(n,e,a))}};function Xm(e,n,a,o,u,h,b){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,h,b):n.prototype&&n.prototype.isPureReactComponent?!no(a,o)||!no(u,h):!0}function Wm(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&of.enqueueReplaceState(n,n.state,null)}function Es(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=v({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}var Fl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function qm(e){Fl(e)}function Ym(e){console.error(e)}function Zm(e){Fl(e)}function Hl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Km(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function lf(e,n,a){return a=Na(a),a.tag=3,a.payload={element:null},a.callback=function(){Hl(e,n)},a}function Qm(e){return e=Na(e),e.tag=3,e}function Jm(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var h=o.value;e.payload=function(){return u(h)},e.callback=function(){Km(n,a,o)}}var b=a.stateNode;b!==null&&typeof b.componentDidCatch=="function"&&(e.callback=function(){Km(n,a,o),typeof u!="function"&&(Va===null?Va=new Set([this]):Va.add(this));var R=o.stack;this.componentDidCatch(o.value,{componentStack:R!==null?R:""})})}function jx(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&oo(n,a,u,!0),a=Ai.current,a!==null){switch(a.tag){case 13:return Zi===null?Nf():a.alternate===null&&dn===0&&(dn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===Iu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Of(e,o,u)),!1;case 22:return a.flags|=65536,o===Iu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Of(e,o,u)),!1}throw Error(s(435,a.tag))}return Of(e,o,u),Nf(),!1}if(Fe)return n=Ai.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Cu&&(e=Error(s(422),{cause:o}),ro(Mi(e,a)))):(o!==Cu&&(n=Error(s(423),{cause:o}),ro(Mi(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=Mi(o,a),u=lf(e.stateNode,o,u),Fu(e,u),dn!==4&&(dn=2)),!1;var h=Error(s(520),{cause:o});if(h=Mi(h,a),wo===null?wo=[h]:wo.push(h),dn!==4&&(dn=2),n===null)return!0;o=Mi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=lf(a.stateNode,o,e),Fu(a,e),!1;case 1:if(n=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Va===null||!Va.has(h))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Qm(u),Jm(u,e,a,o),Fu(a,u),!1}a=a.return}while(a!==null);return!1}var $m=Error(s(461)),Dn=!1;function zn(e,n,a,o){n.child=e===null?jm(n,null,a,o):lr(n,e.child,a,o)}function tg(e,n,a,o,u){a=a.render;var h=n.ref;if("ref"in o){var b={};for(var R in o)R!=="ref"&&(b[R]=o[R])}else b=o;return ys(n),o=ku(e,n,a,b,h,u),R=Xu(),e!==null&&!Dn?(Wu(e,n,u),pa(e,n,u)):(Fe&&R&&Ru(n),n.flags|=1,zn(e,n,o,u),n.child)}function eg(e,n,a,o,u){if(e===null){var h=a.type;return typeof h=="function"&&!bu(h)&&h.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=h,ng(e,n,h,o,u)):(e=xl(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(h=e.child,!gf(e,u)){var b=h.memoizedProps;if(a=a.compare,a=a!==null?a:no,a(b,o)&&e.ref===n.ref)return pa(e,n,u)}return n.flags|=1,e=oa(h,o),e.ref=n.ref,e.return=n,n.child=e}function ng(e,n,a,o,u){if(e!==null){var h=e.memoizedProps;if(no(h,o)&&e.ref===n.ref)if(Dn=!1,n.pendingProps=o=h,gf(e,u))(e.flags&131072)!==0&&(Dn=!0);else return n.lanes=e.lanes,pa(e,n,u)}return cf(e,n,a,o,u)}function ig(e,n,a){var o=n.pendingProps,u=o.children,h=e!==null?e.memoizedState:null;if(o.mode==="hidden"){if((n.flags&128)!==0){if(o=h!==null?h.baseLanes|a:a,e!==null){for(u=n.child=e.child,h=0;u!==null;)h=h|u.lanes|u.childLanes,u=u.sibling;n.childLanes=h&~o}else n.childLanes=0,n.child=null;return ag(e,n,o,a)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&bl(n,h!==null?h.cachePool:null),h!==null?nm(n,h):Gu(),km(n);else return n.lanes=n.childLanes=536870912,ag(e,n,h!==null?h.baseLanes|a:a,a)}else h!==null?(bl(n,h.cachePool),nm(n,h),Ia(),n.memoizedState=null):(e!==null&&bl(n,null),Gu(),Ia());return zn(e,n,u,a),n.child}function ag(e,n,a,o){var u=Pu();return u=u===null?null:{parent:En._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},e!==null&&bl(n,null),Gu(),km(n),e!==null&&oo(e,n,o,!0),null}function Gl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function cf(e,n,a,o,u){return ys(n),a=ku(e,n,a,o,void 0,u),o=Xu(),e!==null&&!Dn?(Wu(e,n,u),pa(e,n,u)):(Fe&&o&&Ru(n),n.flags|=1,zn(e,n,a,u),n.child)}function sg(e,n,a,o,u,h){return ys(n),n.updateQueue=null,a=am(n,o,a,u),im(e),o=Xu(),e!==null&&!Dn?(Wu(e,n,h),pa(e,n,h)):(Fe&&o&&Ru(n),n.flags|=1,zn(e,n,a,h),n.child)}function rg(e,n,a,o,u){if(ys(n),n.stateNode===null){var h=Js,b=a.contextType;typeof b=="object"&&b!==null&&(h=Xn(b)),h=new a(o,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=of,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=o,h.state=n.memoizedState,h.refs={},zu(n),b=a.contextType,h.context=typeof b=="object"&&b!==null?Xn(b):Js,h.state=n.memoizedState,b=a.getDerivedStateFromProps,typeof b=="function"&&(rf(n,a,b,o),h.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(b=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),b!==h.state&&of.enqueueReplaceState(h,h.state,null),mo(n,o,h,u),po(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){h=n.stateNode;var R=n.memoizedProps,H=Es(a,R);h.props=H;var it=h.context,gt=a.contextType;b=Js,typeof gt=="object"&&gt!==null&&(b=Xn(gt));var Et=a.getDerivedStateFromProps;gt=typeof Et=="function"||typeof h.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,gt||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(R||it!==b)&&Wm(n,h,o,b),Ua=!1;var st=n.memoizedState;h.state=st,mo(n,o,h,u),po(),it=n.memoizedState,R||st!==it||Ua?(typeof Et=="function"&&(rf(n,a,Et,o),it=n.memoizedState),(H=Ua||Xm(n,a,H,o,st,it,b))?(gt||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=it),h.props=o,h.state=it,h.context=b,o=H):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{h=n.stateNode,Bu(e,n),b=n.memoizedProps,gt=Es(a,b),h.props=gt,Et=n.pendingProps,st=h.context,it=a.contextType,H=Js,typeof it=="object"&&it!==null&&(H=Xn(it)),R=a.getDerivedStateFromProps,(it=typeof R=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(b!==Et||st!==H)&&Wm(n,h,o,H),Ua=!1,st=n.memoizedState,h.state=st,mo(n,o,h,u),po();var rt=n.memoizedState;b!==Et||st!==rt||Ua||e!==null&&e.dependencies!==null&&Ml(e.dependencies)?(typeof R=="function"&&(rf(n,a,R,o),rt=n.memoizedState),(gt=Ua||Xm(n,a,gt,o,st,rt,H)||e!==null&&e.dependencies!==null&&Ml(e.dependencies))?(it||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(o,rt,H),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(o,rt,H)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||b===e.memoizedProps&&st===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||b===e.memoizedProps&&st===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=rt),h.props=o,h.state=rt,h.context=H,o=gt):(typeof h.componentDidUpdate!="function"||b===e.memoizedProps&&st===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||b===e.memoizedProps&&st===e.memoizedState||(n.flags|=1024),o=!1)}return h=o,Gl(e,n),o=(n.flags&128)!==0,h||o?(h=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,e!==null&&o?(n.child=lr(n,e.child,null,u),n.child=lr(n,null,a,u)):zn(e,n,a,u),n.memoizedState=h.state,e=n.child):e=pa(e,n,u),e}function og(e,n,a,o){return so(),n.flags|=256,zn(e,n,a,o),n.child}var uf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ff(e){return{baseLanes:e,cachePool:Yp()}}function hf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Ri),e}function lg(e,n,a){var o=n.pendingProps,u=!1,h=(n.flags&128)!==0,b;if((b=h)||(b=e!==null&&e.memoizedState===null?!1:(bn.current&2)!==0),b&&(u=!0,n.flags&=-129),b=(n.flags&32)!==0,n.flags&=-33,e===null){if(Fe){if(u?Pa(n):Ia(),Fe){var R=hn,H;if(H=R){t:{for(H=R,R=Yi;H.nodeType!==8;){if(!R){R=null;break t}if(H=Pi(H.nextSibling),H===null){R=null;break t}}R=H}R!==null?(n.memoizedState={dehydrated:R,treeContext:ms!==null?{id:la,overflow:ca}:null,retryLane:536870912,hydrationErrors:null},H=hi(18,null,null,0),H.stateNode=R,H.return=n,n.child=H,Jn=n,hn=null,H=!0):H=!1}H||vs(n)}if(R=n.memoizedState,R!==null&&(R=R.dehydrated,R!==null))return Zf(R)?n.lanes=32:n.lanes=536870912,null;da(n)}return R=o.children,o=o.fallback,u?(Ia(),u=n.mode,R=Vl({mode:"hidden",children:R},u),o=ps(o,u,a,null),R.return=n,o.return=n,R.sibling=o,n.child=R,u=n.child,u.memoizedState=ff(a),u.childLanes=hf(e,b,a),n.memoizedState=uf,o):(Pa(n),df(n,R))}if(H=e.memoizedState,H!==null&&(R=H.dehydrated,R!==null)){if(h)n.flags&256?(Pa(n),n.flags&=-257,n=pf(e,n,a)):n.memoizedState!==null?(Ia(),n.child=e.child,n.flags|=128,n=null):(Ia(),u=o.fallback,R=n.mode,o=Vl({mode:"visible",children:o.children},R),u=ps(u,R,a,null),u.flags|=2,o.return=n,u.return=n,o.sibling=u,n.child=o,lr(n,e.child,null,a),o=n.child,o.memoizedState=ff(a),o.childLanes=hf(e,b,a),n.memoizedState=uf,n=u);else if(Pa(n),Zf(R)){if(b=R.nextSibling&&R.nextSibling.dataset,b)var it=b.dgst;b=it,o=Error(s(419)),o.stack="",o.digest=b,ro({value:o,source:null,stack:null}),n=pf(e,n,a)}else if(Dn||oo(e,n,a,!1),b=(a&e.childLanes)!==0,Dn||b){if(b=nn,b!==null&&(o=a&-a,o=(o&42)!==0?1:de(o),o=(o&(b.suspendedLanes|a))!==0?0:o,o!==0&&o!==H.retryLane))throw H.retryLane=o,Qs(e,o),_i(b,e,o),$m;R.data==="$?"||Nf(),n=pf(e,n,a)}else R.data==="$?"?(n.flags|=192,n.child=e.child,n=null):(e=H.treeContext,hn=Pi(R.nextSibling),Jn=n,Fe=!0,_s=null,Yi=!1,e!==null&&(bi[Ti++]=la,bi[Ti++]=ca,bi[Ti++]=ms,la=e.id,ca=e.overflow,ms=n),n=df(n,o.children),n.flags|=4096);return n}return u?(Ia(),u=o.fallback,R=n.mode,H=e.child,it=H.sibling,o=oa(H,{mode:"hidden",children:o.children}),o.subtreeFlags=H.subtreeFlags&65011712,it!==null?u=oa(it,u):(u=ps(u,R,a,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,o=u,u=n.child,R=e.child.memoizedState,R===null?R=ff(a):(H=R.cachePool,H!==null?(it=En._currentValue,H=H.parent!==it?{parent:it,pool:it}:H):H=Yp(),R={baseLanes:R.baseLanes|a,cachePool:H}),u.memoizedState=R,u.childLanes=hf(e,b,a),n.memoizedState=uf,o):(Pa(n),a=e.child,e=a.sibling,a=oa(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(b=n.deletions,b===null?(n.deletions=[e],n.flags|=16):b.push(e)),n.child=a,n.memoizedState=null,a)}function df(e,n){return n=Vl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Vl(e,n){return e=hi(22,e,null,n),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function pf(e,n,a){return lr(n,e.child,null,a),e=df(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function cg(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Uu(e.return,n,a)}function mf(e,n,a,o,u){var h=e.memoizedState;h===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u}:(h.isBackwards=n,h.rendering=null,h.renderingStartTime=0,h.last=o,h.tail=a,h.tailMode=u)}function ug(e,n,a){var o=n.pendingProps,u=o.revealOrder,h=o.tail;if(zn(e,n,o.children,a),o=bn.current,(o&2)!==0)o=o&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&cg(e,a,n);else if(e.tag===19)cg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}switch(bt(bn,o),u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&Bl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),mf(n,!1,u,a,h);break;case"backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Bl(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}mf(n,!0,a,null,h);break;case"together":mf(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function pa(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Ga|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(oo(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=oa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=oa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function gf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Ml(e)))}function kx(e,n,a){switch(n.tag){case 3:wt(n,n.stateNode.containerInfo),Da(n,En,e.memoizedState.cache),so();break;case 27:case 5:Jt(n);break;case 4:wt(n,n.stateNode.containerInfo);break;case 10:Da(n,n.type,n.memoizedProps.value);break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Pa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?lg(e,n,a):(Pa(n),e=pa(e,n,a),e!==null?e.sibling:null);Pa(n);break;case 19:var u=(e.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(oo(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return ug(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),bt(bn,bn.current),o)break;return null;case 22:case 23:return n.lanes=0,ig(e,n,a);case 24:Da(n,En,e.memoizedState.cache)}return pa(e,n,a)}function fg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Dn=!0;else{if(!gf(e,a)&&(n.flags&128)===0)return Dn=!1,kx(e,n,a);Dn=(e.flags&131072)!==0}else Dn=!1,Fe&&(n.flags&1048576)!==0&&Gp(n,Sl,n.index);switch(n.lanes=0,n.tag){case 16:t:{e=n.pendingProps;var o=n.elementType,u=o._init;if(o=u(o._payload),n.type=o,typeof o=="function")bu(o)?(e=Es(o,e),n.tag=1,n=rg(null,n,o,e,a)):(n.tag=0,n=cf(null,n,o,e,a));else{if(o!=null){if(u=o.$$typeof,u===D){n.tag=11,n=tg(null,n,o,e,a);break t}else if(u===G){n.tag=14,n=eg(null,n,o,e,a);break t}}throw n=ft(o)||o,Error(s(306,n,""))}}return n;case 0:return cf(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Es(o,n.pendingProps),rg(e,n,o,u,a);case 3:t:{if(wt(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var h=n.memoizedState;u=h.element,Bu(e,n),mo(n,o,null,a);var b=n.memoizedState;if(o=b.cache,Da(n,En,o),o!==h.cache&&Nu(n,[En],a,!0),po(),o=b.element,h.isDehydrated)if(h={element:o,isDehydrated:!1,cache:b.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=og(e,n,o,a);break t}else if(o!==u){u=Mi(Error(s(424)),n),ro(u),n=og(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(hn=Pi(e.firstChild),Jn=n,Fe=!0,_s=null,Yi=!0,a=jm(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(so(),o===u){n=pa(e,n,a);break t}zn(e,n,o,a)}n=n.child}return n;case 26:return Gl(e,n),e===null?(a=m_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Fe||(a=n.type,e=n.pendingProps,o=nc($.current).createElement(a),o[le]=n,o[It]=e,Fn(o,a,e),cn(o),n.stateNode=o):n.memoizedState=m_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Jt(n),e===null&&Fe&&(o=n.stateNode=h_(n.type,n.pendingProps,$.current),Jn=n,Yi=!0,u=hn,Xa(n.type)?(Kf=u,hn=Pi(o.firstChild)):hn=u),zn(e,n,n.pendingProps.children,a),Gl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Fe&&((u=o=hn)&&(o=vy(o,n.type,n.pendingProps,Yi),o!==null?(n.stateNode=o,Jn=n,hn=Pi(o.firstChild),Yi=!1,u=!0):u=!1),u||vs(n)),Jt(n),u=n.type,h=n.pendingProps,b=e!==null?e.memoizedProps:null,o=h.children,Wf(u,h)?o=null:b!==null&&Wf(u,b)&&(n.flags|=32),n.memoizedState!==null&&(u=ku(e,n,Ix,null,null,a),zo._currentValue=u),Gl(e,n),zn(e,n,o,a),n.child;case 6:return e===null&&Fe&&((e=a=hn)&&(a=xy(a,n.pendingProps,Yi),a!==null?(n.stateNode=a,Jn=n,hn=null,e=!0):e=!1),e||vs(n)),null;case 13:return lg(e,n,a);case 4:return wt(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=lr(n,null,o,a):zn(e,n,o,a),n.child;case 11:return tg(e,n,n.type,n.pendingProps,a);case 7:return zn(e,n,n.pendingProps,a),n.child;case 8:return zn(e,n,n.pendingProps.children,a),n.child;case 12:return zn(e,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Da(n,n.type,o.value),zn(e,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,ys(n),u=Xn(u),o=o(u),n.flags|=1,zn(e,n,o,a),n.child;case 14:return eg(e,n,n.type,n.pendingProps,a);case 15:return ng(e,n,n.type,n.pendingProps,a);case 19:return ug(e,n,a);case 31:return o=n.pendingProps,a=n.mode,o={mode:o.mode,children:o.children},e===null?(a=Vl(o,a),a.ref=n.ref,n.child=a,a.return=n,n=a):(a=oa(e.child,o),a.ref=n.ref,n.child=a,a.return=n,n=a),n;case 22:return ig(e,n,a);case 24:return ys(n),o=Xn(En),e===null?(u=Pu(),u===null&&(u=nn,h=Lu(),u.pooledCache=h,h.refCount++,h!==null&&(u.pooledCacheLanes|=a),u=h),n.memoizedState={parent:o,cache:u},zu(n),Da(n,En,u)):((e.lanes&a)!==0&&(Bu(e,n),mo(n,null,null,a),po()),u=e.memoizedState,h=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Da(n,En,o)):(o=h.cache,Da(n,En,o),o!==u.cache&&Nu(n,[En],a,!0))),zn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ma(e){e.flags|=4}function hg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!y_(n)){if(n=Ai.current,n!==null&&((Pe&4194048)===Pe?Zi!==null:(Pe&62914560)!==Pe&&(Pe&536870912)===0||n!==Zi))throw fo=Iu,Zp;e.flags|=8192}}function jl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Ct():536870912,e.lanes|=n,hr|=n)}function Mo(e,n){if(!Fe)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function un(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function Xx(e,n,a){var o=n.pendingProps;switch(wu(n),n.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return un(n),null;case 1:return un(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),fa(En),Qt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ao(n)?ma(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,kp())),un(n),null;case 26:return a=n.memoizedState,e===null?(ma(n),a!==null?(un(n),hg(n,a)):(un(n),n.flags&=-16777217)):a?a!==e.memoizedState?(ma(n),un(n),hg(n,a)):(un(n),n.flags&=-16777217):(e.memoizedProps!==o&&ma(n),un(n),n.flags&=-16777217),null;case 27:pt(n),a=$.current;var u=n.type;if(e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ma(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return un(n),null}e=Ut.current,ao(n)?Vp(n):(e=h_(u,o,a),n.stateNode=e,ma(n))}return un(n),null;case 5:if(pt(n),a=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ma(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return un(n),null}if(e=Ut.current,ao(n))Vp(n);else{switch(u=nc($.current),e){case 1:e=u.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:e=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":e=u.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":e=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":e=u.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof o.is=="string"?u.createElement("select",{is:o.is}):u.createElement("select"),o.multiple?e.multiple=!0:o.size&&(e.size=o.size);break;default:e=typeof o.is=="string"?u.createElement(a,{is:o.is}):u.createElement(a)}}e[le]=n,e[It]=o;t:for(u=n.child;u!==null;){if(u.tag===5||u.tag===6)e.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break t;for(;u.sibling===null;){if(u.return===null||u.return===n)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}n.stateNode=e;t:switch(Fn(e,a,o),a){case"button":case"input":case"select":case"textarea":e=!!o.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&ma(n)}}return un(n),n.flags&=-16777217,null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&ma(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=$.current,ao(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=Jn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[le]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||s_(e.nodeValue,a)),e||vs(n)}else e=nc(e).createTextNode(o),e[le]=n,n.stateNode=e}return un(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=ao(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[le]=n}else so(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;un(n),u=!1}else u=kp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(da(n),n):(da(n),null)}if(da(n),(n.flags&128)!==0)return n.lanes=a,n;if(a=o!==null,e=e!==null&&e.memoizedState!==null,a){o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool);var h=null;o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(h=o.memoizedState.cachePool.pool),h!==u&&(o.flags|=2048)}return a!==e&&a&&(n.child.flags|=8192),jl(n,n.updateQueue),un(n),null;case 4:return Qt(),e===null&&Gf(n.stateNode.containerInfo),un(n),null;case 10:return fa(n.type),un(n),null;case 19:if(yt(bn),u=n.memoizedState,u===null)return un(n),null;if(o=(n.flags&128)!==0,h=u.rendering,h===null)if(o)Mo(u,!1);else{if(dn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(h=Bl(e),h!==null){for(n.flags|=128,Mo(u,!1),e=h.updateQueue,n.updateQueue=e,jl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Hp(a,e),a=a.sibling;return bt(bn,bn.current&1|2),n.child}e=e.sibling}u.tail!==null&&zt()>Wl&&(n.flags|=128,o=!0,Mo(u,!1),n.lanes=4194304)}else{if(!o)if(e=Bl(h),e!==null){if(n.flags|=128,o=!0,e=e.updateQueue,n.updateQueue=e,jl(n,e),Mo(u,!0),u.tail===null&&u.tailMode==="hidden"&&!h.alternate&&!Fe)return un(n),null}else 2*zt()-u.renderingStartTime>Wl&&a!==536870912&&(n.flags|=128,o=!0,Mo(u,!1),n.lanes=4194304);u.isBackwards?(h.sibling=n.child,n.child=h):(e=u.last,e!==null?e.sibling=h:n.child=h,u.last=h)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=zt(),n.sibling=null,e=bn.current,bt(bn,o?e&1|2:e&1),n):(un(n),null);case 22:case 23:return da(n),Vu(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(un(n),n.subtreeFlags&6&&(n.flags|=8192)):un(n),a=n.updateQueue,a!==null&&jl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&yt(Ss),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),fa(En),un(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Wx(e,n){switch(wu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return fa(En),Qt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 13:if(da(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));so()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return yt(bn),null;case 4:return Qt(),null;case 10:return fa(n.type),null;case 22:case 23:return da(n),Vu(),e!==null&&yt(Ss),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return fa(En),null;case 25:return null;default:return null}}function dg(e,n){switch(wu(n),n.tag){case 3:fa(En),Qt();break;case 26:case 27:case 5:pt(n);break;case 4:Qt();break;case 13:da(n);break;case 19:yt(bn);break;case 10:fa(n.type);break;case 22:case 23:da(n),Vu(),e!==null&&yt(Ss);break;case 24:fa(En)}}function Eo(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var h=a.create,b=a.inst;o=h(),b.destroy=o}a=a.next}while(a!==u)}}catch(R){Je(n,n.return,R)}}function za(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var h=u.next;o=h;do{if((o.tag&e)===e){var b=o.inst,R=b.destroy;if(R!==void 0){b.destroy=void 0,u=n;var H=a,it=R;try{it()}catch(gt){Je(u,H,gt)}}}o=o.next}while(o!==h)}}catch(gt){Je(n,n.return,gt)}}function pg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{em(n,a)}catch(o){Je(e,e.return,o)}}}function mg(e,n,a){a.props=Es(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){Je(e,n,o)}}function bo(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(u){Je(e,n,u)}}function Ki(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Je(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Je(e,n,u)}else a.current=null}function gg(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Je(e,e.return,u)}}function _f(e,n,a){try{var o=e.stateNode;dy(o,e.type,a,n),o[It]=n}catch(u){Je(e,e.return,u)}}function _g(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Xa(e.type)||e.tag===4}function vf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||_g(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Xa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function xf(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ec));else if(o!==4&&(o===27&&Xa(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(xf(e,n,a),e=e.sibling;e!==null;)xf(e,n,a),e=e.sibling}function kl(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(o!==4&&(o===27&&Xa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(kl(e,n,a),e=e.sibling;e!==null;)kl(e,n,a),e=e.sibling}function vg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Fn(n,o,a),n[le]=e,n[It]=a}catch(h){Je(e,e.return,h)}}var ga=!1,_n=!1,yf=!1,xg=typeof WeakSet=="function"?WeakSet:Set,Un=null;function qx(e,n){if(e=e.containerInfo,kf=lc,e=Dp(e),_u(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,h=o.focusNode;o=o.focusOffset;try{a.nodeType,h.nodeType}catch{a=null;break t}var b=0,R=-1,H=-1,it=0,gt=0,Et=e,st=null;e:for(;;){for(var rt;Et!==a||u!==0&&Et.nodeType!==3||(R=b+u),Et!==h||o!==0&&Et.nodeType!==3||(H=b+o),Et.nodeType===3&&(b+=Et.nodeValue.length),(rt=Et.firstChild)!==null;)st=Et,Et=rt;for(;;){if(Et===e)break e;if(st===a&&++it===u&&(R=b),st===h&&++gt===o&&(H=b),(rt=Et.nextSibling)!==null)break;Et=st,st=Et.parentNode}Et=rt}a=R===-1||H===-1?null:{start:R,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Xf={focusedElem:e,selectionRange:a},lc=!1,Un=n;Un!==null;)if(n=Un,e=n.child,(n.subtreeFlags&1024)!==0&&e!==null)e.return=n,Un=e;else for(;Un!==null;){switch(n=Un,h=n.alternate,e=n.flags,n.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&h!==null){e=void 0,a=n,u=h.memoizedProps,h=h.memoizedState,o=a.stateNode;try{var ve=Es(a.type,u,a.elementType===a.type);e=o.getSnapshotBeforeUpdate(ve,h),o.__reactInternalSnapshotBeforeUpdate=e}catch(he){Je(a,a.return,he)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Yf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Yf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,Un=e;break}Un=n.return}}function yg(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Ba(e,a),o&4&&Eo(5,a);break;case 1:if(Ba(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(b){Je(a,a.return,b)}else{var u=Es(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(b){Je(a,a.return,b)}}o&64&&pg(a),o&512&&bo(a,a.return);break;case 3:if(Ba(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{em(e,n)}catch(b){Je(a,a.return,b)}}break;case 27:n===null&&o&4&&vg(a);case 26:case 5:Ba(e,a),n===null&&o&4&&gg(a),o&512&&bo(a,a.return);break;case 12:Ba(e,a);break;case 13:Ba(e,a),o&4&&Eg(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ny.bind(null,a),yy(e,a))));break;case 22:if(o=a.memoizedState!==null||ga,!o){n=n!==null&&n.memoizedState!==null||_n,u=ga;var h=_n;ga=o,(_n=n)&&!h?Fa(e,a,(a.subtreeFlags&8772)!==0):Ba(e,a),ga=u,_n=h}break;case 30:break;default:Ba(e,a)}}function Sg(e){var n=e.alternate;n!==null&&(e.alternate=null,Sg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Ke(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var on=null,si=!1;function _a(e,n,a){for(a=a.child;a!==null;)Mg(e,n,a),a=a.sibling}function Mg(e,n,a){if(_t&&typeof _t.onCommitFiberUnmount=="function")try{_t.onCommitFiberUnmount(mt,a)}catch{}switch(a.tag){case 26:_n||Ki(a,n),_a(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:_n||Ki(a,n);var o=on,u=si;Xa(a.type)&&(on=a.stateNode,si=!1),_a(e,n,a),Lo(a.stateNode),on=o,si=u;break;case 5:_n||Ki(a,n);case 6:if(o=on,u=si,on=null,_a(e,n,a),on=o,si=u,on!==null)if(si)try{(on.nodeType===9?on.body:on.nodeName==="HTML"?on.ownerDocument.body:on).removeChild(a.stateNode)}catch(h){Je(a,n,h)}else try{on.removeChild(a.stateNode)}catch(h){Je(a,n,h)}break;case 18:on!==null&&(si?(e=on,u_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Go(e)):u_(on,a.stateNode));break;case 4:o=on,u=si,on=a.stateNode.containerInfo,si=!0,_a(e,n,a),on=o,si=u;break;case 0:case 11:case 14:case 15:_n||za(2,a,n),_n||za(4,a,n),_a(e,n,a);break;case 1:_n||(Ki(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&mg(a,n,o)),_a(e,n,a);break;case 21:_a(e,n,a);break;case 22:_n=(o=_n)||a.memoizedState!==null,_a(e,n,a),_n=o;break;default:_a(e,n,a)}}function Eg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Go(e)}catch(a){Je(n,n.return,a)}}function Yx(e){switch(e.tag){case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new xg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new xg),n;default:throw Error(s(435,e.tag))}}function Sf(e,n){var a=Yx(e);n.forEach(function(o){var u=iy.bind(null,e,o);a.has(o)||(a.add(o),o.then(u,u))})}function di(e,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],h=e,b=n,R=b;t:for(;R!==null;){switch(R.tag){case 27:if(Xa(R.type)){on=R.stateNode,si=!1;break t}break;case 5:on=R.stateNode,si=!1;break t;case 3:case 4:on=R.stateNode.containerInfo,si=!0;break t}R=R.return}if(on===null)throw Error(s(160));Mg(h,b,u),on=null,si=!1,h=u.alternate,h!==null&&(h.return=null),u.return=null}if(n.subtreeFlags&13878)for(n=n.child;n!==null;)bg(n,e),n=n.sibling}var Oi=null;function bg(e,n){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:di(n,e),pi(e),o&4&&(za(3,e,e.return),Eo(3,e),za(5,e,e.return));break;case 1:di(n,e),pi(e),o&512&&(_n||a===null||Ki(a,a.return)),o&64&&ga&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=Oi;if(di(n,e),pi(e),o&512&&(_n||a===null||Ki(a,a.return)),o&4){var h=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){t:{o=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(o){case"title":h=u.getElementsByTagName("title")[0],(!h||h[sn]||h[le]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=u.createElement(o),u.head.insertBefore(h,u.querySelector("head > title"))),Fn(h,o,a),h[le]=e,cn(h),o=h;break t;case"link":var b=v_("link","href",u).get(o+(a.href||""));if(b){for(var R=0;R<b.length;R++)if(h=b[R],h.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&h.getAttribute("rel")===(a.rel==null?null:a.rel)&&h.getAttribute("title")===(a.title==null?null:a.title)&&h.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){b.splice(R,1);break e}}h=u.createElement(o),Fn(h,o,a),u.head.appendChild(h);break;case"meta":if(b=v_("meta","content",u).get(o+(a.content||""))){for(R=0;R<b.length;R++)if(h=b[R],h.getAttribute("content")===(a.content==null?null:""+a.content)&&h.getAttribute("name")===(a.name==null?null:a.name)&&h.getAttribute("property")===(a.property==null?null:a.property)&&h.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&h.getAttribute("charset")===(a.charSet==null?null:a.charSet)){b.splice(R,1);break e}}h=u.createElement(o),Fn(h,o,a),u.head.appendChild(h);break;default:throw Error(s(468,o))}h[le]=e,cn(h),o=h}e.stateNode=o}else x_(u,e.type,e.stateNode);else e.stateNode=__(u,o,e.memoizedProps);else h!==o?(h===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):h.count--,o===null?x_(u,e.type,e.stateNode):__(u,o,e.memoizedProps)):o===null&&e.stateNode!==null&&_f(e,e.memoizedProps,a.memoizedProps)}break;case 27:di(n,e),pi(e),o&512&&(_n||a===null||Ki(a,a.return)),a!==null&&o&4&&_f(e,e.memoizedProps,a.memoizedProps);break;case 5:if(di(n,e),pi(e),o&512&&(_n||a===null||Ki(a,a.return)),e.flags&32){u=e.stateNode;try{ni(u,"")}catch(rt){Je(e,e.return,rt)}}o&4&&e.stateNode!=null&&(u=e.memoizedProps,_f(e,u,a!==null?a.memoizedProps:u)),o&1024&&(yf=!0);break;case 6:if(di(n,e),pi(e),o&4){if(e.stateNode===null)throw Error(s(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(rt){Je(e,e.return,rt)}}break;case 3:if(sc=null,u=Oi,Oi=ic(n.containerInfo),di(n,e),Oi=u,pi(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{Go(n.containerInfo)}catch(rt){Je(e,e.return,rt)}yf&&(yf=!1,Tg(e));break;case 4:o=Oi,Oi=ic(e.stateNode.containerInfo),di(n,e),pi(e),Oi=o;break;case 12:di(n,e),pi(e);break;case 13:di(n,e),pi(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Rf=zt()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Sf(e,o)));break;case 22:u=e.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,it=ga,gt=_n;if(ga=it||u,_n=gt||H,di(n,e),_n=gt,ga=it,pi(e),o&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||H||ga||_n||bs(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(h=H.stateNode,u)b=h.style,typeof b.setProperty=="function"?b.setProperty("display","none","important"):b.display="none";else{R=H.stateNode;var Et=H.memoizedProps.style,st=Et!=null&&Et.hasOwnProperty("display")?Et.display:null;R.style.display=st==null||typeof st=="boolean"?"":(""+st).trim()}}catch(rt){Je(H,H.return,rt)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(rt){Je(H,H.return,rt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Sf(e,a))));break;case 19:di(n,e),pi(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Sf(e,o)));break;case 30:break;case 21:break;default:di(n,e),pi(e)}}function pi(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(_g(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,h=vf(e);kl(e,h,u);break;case 5:var b=a.stateNode;a.flags&32&&(ni(b,""),a.flags&=-33);var R=vf(e);kl(e,R,b);break;case 3:case 4:var H=a.stateNode.containerInfo,it=vf(e);xf(e,it,H);break;default:throw Error(s(161))}}catch(gt){Je(e,e.return,gt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Tg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Tg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Ba(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)yg(e,n.alternate,n),n=n.sibling}function bs(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:za(4,n,n.return),bs(n);break;case 1:Ki(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&mg(n,n.return,a),bs(n);break;case 27:Lo(n.stateNode);case 26:case 5:Ki(n,n.return),bs(n);break;case 22:n.memoizedState===null&&bs(n);break;case 30:bs(n);break;default:bs(n)}e=e.sibling}}function Fa(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=e,h=n,b=h.flags;switch(h.tag){case 0:case 11:case 15:Fa(u,h,a),Eo(4,h);break;case 1:if(Fa(u,h,a),o=h,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(it){Je(o,o.return,it)}if(o=h,u=o.updateQueue,u!==null){var R=o.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)tm(H[u],R)}catch(it){Je(o,o.return,it)}}a&&b&64&&pg(h),bo(h,h.return);break;case 27:vg(h);case 26:case 5:Fa(u,h,a),a&&o===null&&b&4&&gg(h),bo(h,h.return);break;case 12:Fa(u,h,a);break;case 13:Fa(u,h,a),a&&b&4&&Eg(u,h);break;case 22:h.memoizedState===null&&Fa(u,h,a),bo(h,h.return);break;case 30:break;default:Fa(u,h,a)}n=n.sibling}}function Mf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&lo(a))}function Ef(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&lo(e))}function Qi(e,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Ag(e,n,a,o),n=n.sibling}function Ag(e,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Qi(e,n,a,o),u&2048&&Eo(9,n);break;case 1:Qi(e,n,a,o);break;case 3:Qi(e,n,a,o),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&lo(e)));break;case 12:if(u&2048){Qi(e,n,a,o),e=n.stateNode;try{var h=n.memoizedProps,b=h.id,R=h.onPostCommit;typeof R=="function"&&R(b,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(H){Je(n,n.return,H)}}else Qi(e,n,a,o);break;case 13:Qi(e,n,a,o);break;case 23:break;case 22:h=n.stateNode,b=n.alternate,n.memoizedState!==null?h._visibility&2?Qi(e,n,a,o):To(e,n):h._visibility&2?Qi(e,n,a,o):(h._visibility|=2,cr(e,n,a,o,(n.subtreeFlags&10256)!==0)),u&2048&&Mf(b,n);break;case 24:Qi(e,n,a,o),u&2048&&Ef(n.alternate,n);break;default:Qi(e,n,a,o)}}function cr(e,n,a,o,u){for(u=u&&(n.subtreeFlags&10256)!==0,n=n.child;n!==null;){var h=e,b=n,R=a,H=o,it=b.flags;switch(b.tag){case 0:case 11:case 15:cr(h,b,R,H,u),Eo(8,b);break;case 23:break;case 22:var gt=b.stateNode;b.memoizedState!==null?gt._visibility&2?cr(h,b,R,H,u):To(h,b):(gt._visibility|=2,cr(h,b,R,H,u)),u&&it&2048&&Mf(b.alternate,b);break;case 24:cr(h,b,R,H,u),u&&it&2048&&Ef(b.alternate,b);break;default:cr(h,b,R,H,u)}n=n.sibling}}function To(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:To(a,o),u&2048&&Mf(o.alternate,o);break;case 24:To(a,o),u&2048&&Ef(o.alternate,o);break;default:To(a,o)}n=n.sibling}}var Ao=8192;function ur(e){if(e.subtreeFlags&Ao)for(e=e.child;e!==null;)Rg(e),e=e.sibling}function Rg(e){switch(e.tag){case 26:ur(e),e.flags&Ao&&e.memoizedState!==null&&Ly(Oi,e.memoizedState,e.memoizedProps);break;case 5:ur(e);break;case 3:case 4:var n=Oi;Oi=ic(e.stateNode.containerInfo),ur(e),Oi=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Ao,Ao=16777216,ur(e),Ao=n):ur(e));break;default:ur(e)}}function wg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Ro(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Un=o,Dg(o,e)}wg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Cg(e),e=e.sibling}function Cg(e){switch(e.tag){case 0:case 11:case 15:Ro(e),e.flags&2048&&za(9,e,e.return);break;case 3:Ro(e);break;case 12:Ro(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Xl(e)):Ro(e);break;default:Ro(e)}}function Xl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Un=o,Dg(o,e)}wg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:za(8,n,n.return),Xl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Xl(n));break;default:Xl(n)}e=e.sibling}}function Dg(e,n){for(;Un!==null;){var a=Un;switch(a.tag){case 0:case 11:case 15:za(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:lo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Un=o;else t:for(a=e;Un!==null;){o=Un;var u=o.sibling,h=o.return;if(Sg(o),o===a){Un=null;break t}if(u!==null){u.return=h,Un=u;break t}Un=h}}}var Zx={getCacheForType:function(e){var n=Xn(En),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a}},Kx=typeof WeakMap=="function"?WeakMap:Map,Ve=0,nn=null,Ue=null,Pe=0,je=0,mi=null,Ha=!1,fr=!1,bf=!1,va=0,dn=0,Ga=0,Ts=0,Tf=0,Ri=0,hr=0,wo=null,ri=null,Af=!1,Rf=0,Wl=1/0,ql=null,Va=null,Bn=0,ja=null,dr=null,pr=0,wf=0,Cf=null,Ug=null,Co=0,Df=null;function gi(){if((Ve&2)!==0&&Pe!==0)return Pe&-Pe;if(I.T!==null){var e=er;return e!==0?e:zf()}return dt()}function Ng(){Ri===0&&(Ri=(Pe&536870912)===0||Fe?W():536870912);var e=Ai.current;return e!==null&&(e.flags|=32),Ri}function _i(e,n,a){(e===nn&&(je===2||je===9)||e.cancelPendingCommit!==null)&&(mr(e,0),ka(e,Pe,Ri,!1)),Xt(e,a),((Ve&2)===0||e!==nn)&&(e===nn&&((Ve&2)===0&&(Ts|=a),dn===4&&ka(e,Pe,Ri,!1)),Ji(e))}function Lg(e,n,a){if((Ve&6)!==0)throw Error(s(327));var o=!a&&(n&124)===0&&(n&e.expiredLanes)===0||Pt(e,n),u=o?$x(e,n):Lf(e,n,!0),h=o;do{if(u===0){fr&&!o&&ka(e,n,0,!1);break}else{if(a=e.current.alternate,h&&!Qx(a)){u=Lf(e,n,!1),h=!1;continue}if(u===2){if(h=n,e.errorRecoveryDisabledLanes&h)var b=0;else b=e.pendingLanes&-536870913,b=b!==0?b:b&536870912?536870912:0;if(b!==0){n=b;t:{var R=e;u=wo;var H=R.current.memoizedState.isDehydrated;if(H&&(mr(R,b).flags|=256),b=Lf(R,b,!1),b!==2){if(bf&&!H){R.errorRecoveryDisabledLanes|=h,Ts|=h,u=4;break t}h=ri,ri=u,h!==null&&(ri===null?ri=h:ri.push.apply(ri,h))}u=b}if(h=!1,u!==2)continue}}if(u===1){mr(e,0),ka(e,n,0,!0);break}t:{switch(o=e,h=u,h){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:ka(o,n,Ri,!Ha);break t;case 2:ri=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Rf+300-zt(),10<u)){if(ka(o,n,Ri,!Ha),Yt(o,0,!0)!==0)break t;o.timeoutHandle=l_(Og.bind(null,o,a,ri,ql,Af,n,Ri,Ts,hr,Ha,h,2,-0,0),u);break t}Og(o,a,ri,ql,Af,n,Ri,Ts,hr,Ha,h,0,-0,0)}}break}while(!0);Ji(e)}function Og(e,n,a,o,u,h,b,R,H,it,gt,Et,st,rt){if(e.timeoutHandle=-1,Et=n.subtreeFlags,(Et&8192||(Et&16785408)===16785408)&&(Io={stylesheets:null,count:0,unsuspend:Ny},Rg(n),Et=Oy(),Et!==null)){e.cancelPendingCommit=Et(Gg.bind(null,e,n,h,a,o,u,b,R,H,gt,1,st,rt)),ka(e,h,b,!it);return}Gg(e,n,h,a,o,u,b,R,H)}function Qx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],h=u.getSnapshot;u=u.value;try{if(!fi(h(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ka(e,n,a,o){n&=~Tf,n&=~Ts,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var h=31-jt(u),b=1<<h;o[h]=-1,u&=~b}a!==0&&vt(e,a,n)}function Yl(){return(Ve&6)===0?(Do(0),!1):!0}function Uf(){if(Ue!==null){if(je===0)var e=Ue.return;else e=Ue,ua=xs=null,qu(e),or=null,yo=0,e=Ue;for(;e!==null;)dg(e.alternate,e),e=e.return;Ue=null}}function mr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,my(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Uf(),nn=e,Ue=a=oa(e.current,null),Pe=n,je=0,mi=null,Ha=!1,fr=Pt(e,n),bf=!1,hr=Ri=Tf=Ts=Ga=dn=0,ri=wo=null,Af=!1,(n&8)!==0&&(n|=n&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=n;0<o;){var u=31-jt(o),h=1<<u;n|=e[u],o&=~h}return va=n,gl(),a}function Pg(e,n){Re=null,I.H=Pl,n===uo||n===Tl?(n=Jp(),je=3):n===Zp?(n=Jp(),je=4):je=n===$m?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,mi=n,Ue===null&&(dn=1,Hl(e,Mi(n,e.current)))}function Ig(){var e=I.H;return I.H=Pl,e===null?Pl:e}function zg(){var e=I.A;return I.A=Zx,e}function Nf(){dn=4,Ha||(Pe&4194048)!==Pe&&Ai.current!==null||(fr=!0),(Ga&134217727)===0&&(Ts&134217727)===0||nn===null||ka(nn,Pe,Ri,!1)}function Lf(e,n,a){var o=Ve;Ve|=2;var u=Ig(),h=zg();(nn!==e||Pe!==n)&&(ql=null,mr(e,n)),n=!1;var b=dn;t:do try{if(je!==0&&Ue!==null){var R=Ue,H=mi;switch(je){case 8:Uf(),b=6;break t;case 3:case 2:case 9:case 6:Ai.current===null&&(n=!0);var it=je;if(je=0,mi=null,gr(e,R,H,it),a&&fr){b=0;break t}break;default:it=je,je=0,mi=null,gr(e,R,H,it)}}Jx(),b=dn;break}catch(gt){Pg(e,gt)}while(!0);return n&&e.shellSuspendCounter++,ua=xs=null,Ve=o,I.H=u,I.A=h,Ue===null&&(nn=null,Pe=0,gl()),b}function Jx(){for(;Ue!==null;)Bg(Ue)}function $x(e,n){var a=Ve;Ve|=2;var o=Ig(),u=zg();nn!==e||Pe!==n?(ql=null,Wl=zt()+500,mr(e,n)):fr=Pt(e,n);t:do try{if(je!==0&&Ue!==null){n=Ue;var h=mi;e:switch(je){case 1:je=0,mi=null,gr(e,n,h,1);break;case 2:case 9:if(Kp(h)){je=0,mi=null,Fg(n);break}n=function(){je!==2&&je!==9||nn!==e||(je=7),Ji(e)},h.then(n,n);break t;case 3:je=7;break t;case 4:je=5;break t;case 7:Kp(h)?(je=0,mi=null,Fg(n)):(je=0,mi=null,gr(e,n,h,7));break;case 5:var b=null;switch(Ue.tag){case 26:b=Ue.memoizedState;case 5:case 27:var R=Ue;if(!b||y_(b)){je=0,mi=null;var H=R.sibling;if(H!==null)Ue=H;else{var it=R.return;it!==null?(Ue=it,Zl(it)):Ue=null}break e}}je=0,mi=null,gr(e,n,h,5);break;case 6:je=0,mi=null,gr(e,n,h,6);break;case 8:Uf(),dn=6;break t;default:throw Error(s(462))}}ty();break}catch(gt){Pg(e,gt)}while(!0);return ua=xs=null,I.H=o,I.A=u,Ve=a,Ue!==null?0:(nn=null,Pe=0,gl(),dn)}function ty(){for(;Ue!==null&&!oe();)Bg(Ue)}function Bg(e){var n=fg(e.alternate,e,va);e.memoizedProps=e.pendingProps,n===null?Zl(e):Ue=n}function Fg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=sg(a,n,n.pendingProps,n.type,void 0,Pe);break;case 11:n=sg(a,n,n.pendingProps,n.type.render,n.ref,Pe);break;case 5:qu(n);default:dg(a,n),n=Ue=Hp(n,va),n=fg(a,n,va)}e.memoizedProps=e.pendingProps,n===null?Zl(e):Ue=n}function gr(e,n,a,o){ua=xs=null,qu(n),or=null,yo=0;var u=n.return;try{if(jx(e,u,n,a,Pe)){dn=1,Hl(e,Mi(a,e.current)),Ue=null;return}}catch(h){if(u!==null)throw Ue=u,h;dn=1,Hl(e,Mi(a,e.current)),Ue=null;return}n.flags&32768?(Fe||o===1?e=!0:fr||(Pe&536870912)!==0?e=!1:(Ha=e=!0,(o===2||o===9||o===3||o===6)&&(o=Ai.current,o!==null&&o.tag===13&&(o.flags|=16384))),Hg(n,e)):Zl(n)}function Zl(e){var n=e;do{if((n.flags&32768)!==0){Hg(n,Ha);return}e=n.return;var a=Xx(n.alternate,n,va);if(a!==null){Ue=a;return}if(n=n.sibling,n!==null){Ue=n;return}Ue=n=e}while(n!==null);dn===0&&(dn=5)}function Hg(e,n){do{var a=Wx(e.alternate,e);if(a!==null){a.flags&=32767,Ue=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Ue=e;return}Ue=e=a}while(e!==null);dn=6,Ue=null}function Gg(e,n,a,o,u,h,b,R,H){e.cancelPendingCommit=null;do Kl();while(Bn!==0);if((Ve&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(h=n.lanes|n.childLanes,h|=Mu,Rt(e,a,h,b,R,H),e===nn&&(Ue=nn=null,Pe=0),dr=n,ja=e,pr=a,wf=h,Cf=u,Ug=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,ay($e,function(){return Wg(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=I.T,I.T=null,u=et.p,et.p=2,b=Ve,Ve|=4;try{qx(e,n,a)}finally{Ve=b,et.p=u,I.T=o}}Bn=1,Vg(),jg(),kg()}}function Vg(){if(Bn===1){Bn=0;var e=ja,n=dr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var o=et.p;et.p=2;var u=Ve;Ve|=4;try{bg(n,e);var h=Xf,b=Dp(e.containerInfo),R=h.focusedElem,H=h.selectionRange;if(b!==R&&R&&R.ownerDocument&&Cp(R.ownerDocument.documentElement,R)){if(H!==null&&_u(R)){var it=H.start,gt=H.end;if(gt===void 0&&(gt=it),"selectionStart"in R)R.selectionStart=it,R.selectionEnd=Math.min(gt,R.value.length);else{var Et=R.ownerDocument||document,st=Et&&Et.defaultView||window;if(st.getSelection){var rt=st.getSelection(),ve=R.textContent.length,he=Math.min(H.start,ve),qe=H.end===void 0?he:Math.min(H.end,ve);!rt.extend&&he>qe&&(b=qe,qe=he,he=b);var Q=wp(R,he),X=wp(R,qe);if(Q&&X&&(rt.rangeCount!==1||rt.anchorNode!==Q.node||rt.anchorOffset!==Q.offset||rt.focusNode!==X.node||rt.focusOffset!==X.offset)){var tt=Et.createRange();tt.setStart(Q.node,Q.offset),rt.removeAllRanges(),he>qe?(rt.addRange(tt),rt.extend(X.node,X.offset)):(tt.setEnd(X.node,X.offset),rt.addRange(tt))}}}}for(Et=[],rt=R;rt=rt.parentNode;)rt.nodeType===1&&Et.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<Et.length;R++){var xt=Et[R];xt.element.scrollLeft=xt.left,xt.element.scrollTop=xt.top}}lc=!!kf,Xf=kf=null}finally{Ve=u,et.p=o,I.T=a}}e.current=n,Bn=2}}function jg(){if(Bn===2){Bn=0;var e=ja,n=dr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=I.T,I.T=null;var o=et.p;et.p=2;var u=Ve;Ve|=4;try{yg(e,n.alternate,n)}finally{Ve=u,et.p=o,I.T=a}}Bn=3}}function kg(){if(Bn===4||Bn===3){Bn=0,se();var e=ja,n=dr,a=pr,o=Ug;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?Bn=5:(Bn=0,dr=ja=null,Xg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Va=null),nt(a),n=n.stateNode,_t&&typeof _t.onCommitFiberRoot=="function")try{_t.onCommitFiberRoot(mt,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=I.T,u=et.p,et.p=2,I.T=null;try{for(var h=e.onRecoverableError,b=0;b<o.length;b++){var R=o[b];h(R.value,{componentStack:R.stack})}}finally{I.T=n,et.p=u}}(pr&3)!==0&&Kl(),Ji(e),u=e.pendingLanes,(a&4194090)!==0&&(u&42)!==0?e===Df?Co++:(Co=0,Df=e):Co=0,Do(0)}}function Xg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,lo(n)))}function Kl(e){return Vg(),jg(),kg(),Wg()}function Wg(){if(Bn!==5)return!1;var e=ja,n=wf;wf=0;var a=nt(pr),o=I.T,u=et.p;try{et.p=32>a?32:a,I.T=null,a=Cf,Cf=null;var h=ja,b=pr;if(Bn=0,dr=ja=null,pr=0,(Ve&6)!==0)throw Error(s(331));var R=Ve;if(Ve|=4,Cg(h.current),Ag(h,h.current,b,a),Ve=R,Do(0,!1),_t&&typeof _t.onPostCommitFiberRoot=="function")try{_t.onPostCommitFiberRoot(mt,h)}catch{}return!0}finally{et.p=u,I.T=o,Xg(e,n)}}function qg(e,n,a){n=Mi(a,n),n=lf(e.stateNode,n,2),e=La(e,n,2),e!==null&&(Xt(e,2),Ji(e))}function Je(e,n,a){if(e.tag===3)qg(e,e,a);else for(;n!==null;){if(n.tag===3){qg(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Va===null||!Va.has(o))){e=Mi(a,e),a=Qm(2),o=La(n,a,2),o!==null&&(Jm(a,o,n,e),Xt(o,2),Ji(o));break}}n=n.return}}function Of(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new Kx;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(bf=!0,u.add(a),e=ey.bind(null,e,n,a),n.then(e,e))}function ey(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,nn===e&&(Pe&a)===a&&(dn===4||dn===3&&(Pe&62914560)===Pe&&300>zt()-Rf?(Ve&2)===0&&mr(e,0):Tf|=a,hr===Pe&&(hr=0)),Ji(e)}function Yg(e,n){n===0&&(n=Ct()),e=Qs(e,n),e!==null&&(Xt(e,n),Ji(e))}function ny(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Yg(e,a)}function iy(e,n){var a=0;switch(e.tag){case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),Yg(e,a)}function ay(e,n){return F(e,n)}var Ql=null,_r=null,Pf=!1,Jl=!1,If=!1,As=0;function Ji(e){e!==_r&&e.next===null&&(_r===null?Ql=_r=e:_r=_r.next=e),Jl=!0,Pf||(Pf=!0,ry())}function Do(e,n){if(!If&&Jl){If=!0;do for(var a=!1,o=Ql;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var h=0;else{var b=o.suspendedLanes,R=o.pingedLanes;h=(1<<31-jt(42|e)+1)-1,h&=u&~(b&~R),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,Jg(o,h))}else h=Pe,h=Yt(o,o===nn?h:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(h&3)===0||Pt(o,h)||(a=!0,Jg(o,h));o=o.next}while(a);If=!1}}function sy(){Zg()}function Zg(){Jl=Pf=!1;var e=0;As!==0&&(py()&&(e=As),As=0);for(var n=zt(),a=null,o=Ql;o!==null;){var u=o.next,h=Kg(o,n);h===0?(o.next=null,a===null?Ql=u:a.next=u,u===null&&(_r=a)):(a=o,(e!==0||(h&3)!==0)&&(Jl=!0)),o=u}Do(e)}function Kg(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var b=31-jt(h),R=1<<b,H=u[b];H===-1?((R&a)===0||(R&o)!==0)&&(u[b]=ye(R,n)):H<=n&&(e.expiredLanes|=R),h&=~R}if(n=nn,a=Pe,a=Yt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(je===2||je===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&Oe(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Pt(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&Oe(o),nt(a)){case 2:case 8:a=_e;break;case 32:a=$e;break;case 268435456:a=P;break;default:a=$e}return o=Qg.bind(null,e),a=F(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&Oe(o),e.callbackPriority=2,e.callbackNode=null,2}function Qg(e,n){if(Bn!==0&&Bn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Kl()&&e.callbackNode!==a)return null;var o=Pe;return o=Yt(e,e===nn?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Lg(e,o,n),Kg(e,zt()),e.callbackNode!=null&&e.callbackNode===a?Qg.bind(null,e):null)}function Jg(e,n){if(Kl())return null;Lg(e,n,!0)}function ry(){gy(function(){(Ve&6)!==0?F(Kt,sy):Zg()})}function zf(){return As===0&&(As=W()),As}function $g(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:cl(""+e)}function t_(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function oy(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var h=$g((u[It]||null).action),b=o.submitter;b&&(n=(n=b[It]||null)?$g(n.formAction):b.getAttribute("formAction"),n!==null&&(h=n,b=null));var R=new dl("action","action",null,o,u);e.push({event:R,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(As!==0){var H=b?t_(u,b):new FormData(u);nf(a,{pending:!0,data:H,method:u.method,action:h},null,H)}}else typeof h=="function"&&(R.preventDefault(),H=b?t_(u,b):new FormData(u),nf(a,{pending:!0,data:H,method:u.method,action:h},h,H))},currentTarget:u}]})}}for(var Bf=0;Bf<Su.length;Bf++){var Ff=Su[Bf],ly=Ff.toLowerCase(),cy=Ff[0].toUpperCase()+Ff.slice(1);Li(ly,"on"+cy)}Li(Lp,"onAnimationEnd"),Li(Op,"onAnimationIteration"),Li(Pp,"onAnimationStart"),Li("dblclick","onDoubleClick"),Li("focusin","onFocus"),Li("focusout","onBlur"),Li(Ax,"onTransitionRun"),Li(Rx,"onTransitionStart"),Li(wx,"onTransitionCancel"),Li(Ip,"onTransitionEnd"),K("onMouseEnter",["mouseout","mouseover"]),K("onMouseLeave",["mouseout","mouseover"]),K("onPointerEnter",["pointerout","pointerover"]),K("onPointerLeave",["pointerout","pointerover"]),w("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),w("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),w("onBeforeInput",["compositionend","keypress","textInput","paste"]),w("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),w("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),w("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Uo));function e_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var h=void 0;if(n)for(var b=o.length-1;0<=b;b--){var R=o[b],H=R.instance,it=R.currentTarget;if(R=R.listener,H!==h&&u.isPropagationStopped())break t;h=R,u.currentTarget=it;try{h(u)}catch(gt){Fl(gt)}u.currentTarget=null,h=H}else for(b=0;b<o.length;b++){if(R=o[b],H=R.instance,it=R.currentTarget,R=R.listener,H!==h&&u.isPropagationStopped())break t;h=R,u.currentTarget=it;try{h(u)}catch(gt){Fl(gt)}u.currentTarget=null,h=H}}}}function Ne(e,n){var a=n[Ae];a===void 0&&(a=n[Ae]=new Set);var o=e+"__bubble";a.has(o)||(n_(n,e,2,!1),a.add(o))}function Hf(e,n,a){var o=0;n&&(o|=4),n_(a,e,o,n)}var $l="_reactListening"+Math.random().toString(36).slice(2);function Gf(e){if(!e[$l]){e[$l]=!0,ie.forEach(function(a){a!=="selectionchange"&&(uy.has(a)||Hf(a,!1,e),Hf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[$l]||(n[$l]=!0,Hf("selectionchange",!1,n))}}function n_(e,n,a,o){switch(A_(n)){case 2:var u=zy;break;case 8:u=By;break;default:u=eh}a=u.bind(null,n,a,e),u=void 0,!lu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Vf(e,n,a,o,u){var h=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var b=o.tag;if(b===3||b===4){var R=o.stateNode.containerInfo;if(R===u)break;if(b===4)for(b=o.return;b!==null;){var H=b.tag;if((H===3||H===4)&&b.stateNode.containerInfo===u)return;b=b.return}for(;R!==null;){if(b=en(R),b===null)return;if(H=b.tag,H===5||H===6||H===26||H===27){o=h=b;continue t}R=R.parentNode}}o=o.return}cp(function(){var it=h,gt=ru(a),Et=[];t:{var st=zp.get(e);if(st!==void 0){var rt=dl,ve=e;switch(e){case"keypress":if(fl(a)===0)break t;case"keydown":case"keyup":rt=ax;break;case"focusin":ve="focus",rt=hu;break;case"focusout":ve="blur",rt=hu;break;case"beforeblur":case"afterblur":rt=hu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=hp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=Wv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=ox;break;case Lp:case Op:case Pp:rt=Zv;break;case Ip:rt=cx;break;case"scroll":case"scrollend":rt=kv;break;case"wheel":rt=fx;break;case"copy":case"cut":case"paste":rt=Qv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=pp;break;case"toggle":case"beforetoggle":rt=dx}var he=(n&4)!==0,qe=!he&&(e==="scroll"||e==="scrollend"),Q=he?st!==null?st+"Capture":null:st;he=[];for(var X=it,tt;X!==null;){var xt=X;if(tt=xt.stateNode,xt=xt.tag,xt!==5&&xt!==26&&xt!==27||tt===null||Q===null||(xt=Zr(X,Q),xt!=null&&he.push(No(X,xt,tt))),qe)break;X=X.return}0<he.length&&(st=new rt(st,ve,null,a,gt),Et.push({event:st,listeners:he}))}}if((n&7)===0){t:{if(st=e==="mouseover"||e==="pointerover",rt=e==="mouseout"||e==="pointerout",st&&a!==su&&(ve=a.relatedTarget||a.fromElement)&&(en(ve)||ve[Vt]))break t;if((rt||st)&&(st=gt.window===gt?gt:(st=gt.ownerDocument)?st.defaultView||st.parentWindow:window,rt?(ve=a.relatedTarget||a.toElement,rt=it,ve=ve?en(ve):null,ve!==null&&(qe=c(ve),he=ve.tag,ve!==qe||he!==5&&he!==27&&he!==6)&&(ve=null)):(rt=null,ve=it),rt!==ve)){if(he=hp,xt="onMouseLeave",Q="onMouseEnter",X="mouse",(e==="pointerout"||e==="pointerover")&&(he=pp,xt="onPointerLeave",Q="onPointerEnter",X="pointer"),qe=rt==null?st:Zn(rt),tt=ve==null?st:Zn(ve),st=new he(xt,X+"leave",rt,a,gt),st.target=qe,st.relatedTarget=tt,xt=null,en(gt)===it&&(he=new he(Q,X+"enter",ve,a,gt),he.target=tt,he.relatedTarget=qe,xt=he),qe=xt,rt&&ve)e:{for(he=rt,Q=ve,X=0,tt=he;tt;tt=vr(tt))X++;for(tt=0,xt=Q;xt;xt=vr(xt))tt++;for(;0<X-tt;)he=vr(he),X--;for(;0<tt-X;)Q=vr(Q),tt--;for(;X--;){if(he===Q||Q!==null&&he===Q.alternate)break e;he=vr(he),Q=vr(Q)}he=null}else he=null;rt!==null&&i_(Et,st,rt,he,!1),ve!==null&&qe!==null&&i_(Et,qe,ve,he,!0)}}t:{if(st=it?Zn(it):window,rt=st.nodeName&&st.nodeName.toLowerCase(),rt==="select"||rt==="input"&&st.type==="file")var ee=Mp;else if(yp(st))if(Ep)ee=Ex;else{ee=Sx;var Ce=yx}else rt=st.nodeName,!rt||rt.toLowerCase()!=="input"||st.type!=="checkbox"&&st.type!=="radio"?it&&au(it.elementType)&&(ee=Mp):ee=Mx;if(ee&&(ee=ee(e,it))){Sp(Et,ee,a,gt);break t}Ce&&Ce(e,st,it),e==="focusout"&&it&&st.type==="number"&&it.memoizedProps.value!=null&&kn(st,"number",st.value)}switch(Ce=it?Zn(it):window,e){case"focusin":(yp(Ce)||Ce.contentEditable==="true")&&(Ys=Ce,vu=it,io=null);break;case"focusout":io=vu=Ys=null;break;case"mousedown":xu=!0;break;case"contextmenu":case"mouseup":case"dragend":xu=!1,Up(Et,a,gt);break;case"selectionchange":if(Tx)break;case"keydown":case"keyup":Up(Et,a,gt)}var re;if(pu)t:{switch(e){case"compositionstart":var ge="onCompositionStart";break t;case"compositionend":ge="onCompositionEnd";break t;case"compositionupdate":ge="onCompositionUpdate";break t}ge=void 0}else qs?vp(e,a)&&(ge="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ge="onCompositionStart");ge&&(mp&&a.locale!=="ko"&&(qs||ge!=="onCompositionStart"?ge==="onCompositionEnd"&&qs&&(re=up()):(Ca=gt,cu="value"in Ca?Ca.value:Ca.textContent,qs=!0)),Ce=tc(it,ge),0<Ce.length&&(ge=new dp(ge,e,null,a,gt),Et.push({event:ge,listeners:Ce}),re?ge.data=re:(re=xp(a),re!==null&&(ge.data=re)))),(re=mx?gx(e,a):_x(e,a))&&(ge=tc(it,"onBeforeInput"),0<ge.length&&(Ce=new dp("onBeforeInput","beforeinput",null,a,gt),Et.push({event:Ce,listeners:ge}),Ce.data=re)),oy(Et,e,it,a,gt)}e_(Et,n)})}function No(e,n,a){return{instance:e,listener:n,currentTarget:a}}function tc(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,h=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||h===null||(u=Zr(e,a),u!=null&&o.unshift(No(e,u,h)),u=Zr(e,n),u!=null&&o.push(No(e,u,h))),e.tag===3)return o;e=e.return}return[]}function vr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function i_(e,n,a,o,u){for(var h=n._reactName,b=[];a!==null&&a!==o;){var R=a,H=R.alternate,it=R.stateNode;if(R=R.tag,H!==null&&H===o)break;R!==5&&R!==26&&R!==27||it===null||(H=it,u?(it=Zr(a,h),it!=null&&b.unshift(No(a,it,H))):u||(it=Zr(a,h),it!=null&&b.push(No(a,it,H)))),a=a.return}b.length!==0&&e.push({event:n,listeners:b})}var fy=/\r\n?/g,hy=/\u0000|\uFFFD/g;function a_(e){return(typeof e=="string"?e:""+e).replace(fy,`
`).replace(hy,"")}function s_(e,n){return n=a_(n),a_(e)===n}function ec(){}function We(e,n,a,o,u,h){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||ni(e,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&ni(e,""+o);break;case"className":te(e,"class",o);break;case"tabIndex":te(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":te(e,a,o);break;case"style":op(e,o,h);break;case"data":if(n!=="object"){te(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=cl(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(a==="formAction"?(n!=="input"&&We(e,n,"name",u.name,u,null),We(e,n,"formEncType",u.formEncType,u,null),We(e,n,"formMethod",u.formMethod,u,null),We(e,n,"formTarget",u.formTarget,u,null)):(We(e,n,"encType",u.encType,u,null),We(e,n,"method",u.method,u,null),We(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=cl(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=ec);break;case"onScroll":o!=null&&Ne("scroll",e);break;case"onScrollEnd":o!=null&&Ne("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=cl(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":Ne("beforetoggle",e),Ne("toggle",e),Bt(e,"popover",o);break;case"xlinkActuate":Ht(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ht(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ht(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ht(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ht(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ht(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ht(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ht(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ht(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Bt(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Vv.get(a)||a,Bt(e,a,o))}}function jf(e,n,a,o,u,h){switch(a){case"style":op(e,o,h);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof o=="string"?ni(e,o):(typeof o=="number"||typeof o=="bigint")&&ni(e,""+o);break;case"onScroll":o!=null&&Ne("scroll",e);break;case"onScrollEnd":o!=null&&Ne("scrollend",e);break;case"onClick":o!=null&&(e.onclick=ec);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Ui.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),h=e[It]||null,h=h!=null?h[a]:null,typeof h=="function"&&e.removeEventListener(n,h,u),typeof o=="function")){typeof h!="function"&&h!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,o,u);break t}a in e?e[a]=o:o===!0?e.setAttribute(a,""):Bt(e,a,o)}}}function Fn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ne("error",e),Ne("load",e);var o=!1,u=!1,h;for(h in a)if(a.hasOwnProperty(h)){var b=a[h];if(b!=null)switch(h){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(e,n,h,b,a,null)}}u&&We(e,n,"srcSet",a.srcSet,a,null),o&&We(e,n,"src",a.src,a,null);return;case"input":Ne("invalid",e);var R=h=b=u=null,H=null,it=null;for(o in a)if(a.hasOwnProperty(o)){var gt=a[o];if(gt!=null)switch(o){case"name":u=gt;break;case"type":b=gt;break;case"checked":H=gt;break;case"defaultChecked":it=gt;break;case"value":h=gt;break;case"defaultValue":R=gt;break;case"children":case"dangerouslySetInnerHTML":if(gt!=null)throw Error(s(137,n));break;default:We(e,n,o,gt,a,null)}}Qn(e,h,R,H,it,b,u,!1),De(e);return;case"select":Ne("invalid",e),o=b=h=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":h=R;break;case"defaultValue":b=R;break;case"multiple":o=R;default:We(e,n,u,R,a,null)}n=h,a=b,e.multiple=!!o,n!=null?fn(e,!!o,n,!1):a!=null&&fn(e,!!o,a,!0);return;case"textarea":Ne("invalid",e),h=u=o=null;for(b in a)if(a.hasOwnProperty(b)&&(R=a[b],R!=null))switch(b){case"value":o=R;break;case"defaultValue":u=R;break;case"children":h=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:We(e,n,b,R,a,null)}ks(e,o,u,h),De(e);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(o=a[H],o!=null))switch(H){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:We(e,n,H,o,a,null)}return;case"dialog":Ne("beforetoggle",e),Ne("toggle",e),Ne("cancel",e),Ne("close",e);break;case"iframe":case"object":Ne("load",e);break;case"video":case"audio":for(o=0;o<Uo.length;o++)Ne(Uo[o],e);break;case"image":Ne("error",e),Ne("load",e);break;case"details":Ne("toggle",e);break;case"embed":case"source":case"link":Ne("error",e),Ne("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(it in a)if(a.hasOwnProperty(it)&&(o=a[it],o!=null))switch(it){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(e,n,it,o,a,null)}return;default:if(au(n)){for(gt in a)a.hasOwnProperty(gt)&&(o=a[gt],o!==void 0&&jf(e,n,gt,o,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(o=a[R],o!=null&&We(e,n,R,o,a,null))}function dy(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,h=null,b=null,R=null,H=null,it=null,gt=null;for(rt in a){var Et=a[rt];if(a.hasOwnProperty(rt)&&Et!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":H=Et;default:o.hasOwnProperty(rt)||We(e,n,rt,null,o,Et)}}for(var st in o){var rt=o[st];if(Et=a[st],o.hasOwnProperty(st)&&(rt!=null||Et!=null))switch(st){case"type":h=rt;break;case"name":u=rt;break;case"checked":it=rt;break;case"defaultChecked":gt=rt;break;case"value":b=rt;break;case"defaultValue":R=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==Et&&We(e,n,st,rt,o,Et)}}Qe(e,b,R,H,it,gt,h,u);return;case"select":rt=b=R=st=null;for(h in a)if(H=a[h],a.hasOwnProperty(h)&&H!=null)switch(h){case"value":break;case"multiple":rt=H;default:o.hasOwnProperty(h)||We(e,n,h,null,o,H)}for(u in o)if(h=o[u],H=a[u],o.hasOwnProperty(u)&&(h!=null||H!=null))switch(u){case"value":st=h;break;case"defaultValue":R=h;break;case"multiple":b=h;default:h!==H&&We(e,n,u,h,o,H)}n=R,a=b,o=rt,st!=null?fn(e,!!a,st,!1):!!o!=!!a&&(n!=null?fn(e,!!a,n,!0):fn(e,!!a,a?[]:"",!1));return;case"textarea":rt=st=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!o.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:We(e,n,R,null,o,u)}for(b in o)if(u=o[b],h=a[b],o.hasOwnProperty(b)&&(u!=null||h!=null))switch(b){case"value":st=u;break;case"defaultValue":rt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==h&&We(e,n,b,u,o,h)}In(e,st,rt);return;case"option":for(var ve in a)if(st=a[ve],a.hasOwnProperty(ve)&&st!=null&&!o.hasOwnProperty(ve))switch(ve){case"selected":e.selected=!1;break;default:We(e,n,ve,null,o,st)}for(H in o)if(st=o[H],rt=a[H],o.hasOwnProperty(H)&&st!==rt&&(st!=null||rt!=null))switch(H){case"selected":e.selected=st&&typeof st!="function"&&typeof st!="symbol";break;default:We(e,n,H,st,o,rt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var he in a)st=a[he],a.hasOwnProperty(he)&&st!=null&&!o.hasOwnProperty(he)&&We(e,n,he,null,o,st);for(it in o)if(st=o[it],rt=a[it],o.hasOwnProperty(it)&&st!==rt&&(st!=null||rt!=null))switch(it){case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:We(e,n,it,st,o,rt)}return;default:if(au(n)){for(var qe in a)st=a[qe],a.hasOwnProperty(qe)&&st!==void 0&&!o.hasOwnProperty(qe)&&jf(e,n,qe,void 0,o,st);for(gt in o)st=o[gt],rt=a[gt],!o.hasOwnProperty(gt)||st===rt||st===void 0&&rt===void 0||jf(e,n,gt,st,o,rt);return}}for(var Q in a)st=a[Q],a.hasOwnProperty(Q)&&st!=null&&!o.hasOwnProperty(Q)&&We(e,n,Q,null,o,st);for(Et in o)st=o[Et],rt=a[Et],!o.hasOwnProperty(Et)||st===rt||st==null&&rt==null||We(e,n,Et,st,o,rt)}var kf=null,Xf=null;function nc(e){return e.nodeType===9?e:e.ownerDocument}function r_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function o_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Wf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var qf=null;function py(){var e=window.event;return e&&e.type==="popstate"?e===qf?!1:(qf=e,!0):(qf=null,!1)}var l_=typeof setTimeout=="function"?setTimeout:void 0,my=typeof clearTimeout=="function"?clearTimeout:void 0,c_=typeof Promise=="function"?Promise:void 0,gy=typeof queueMicrotask=="function"?queueMicrotask:typeof c_<"u"?function(e){return c_.resolve(null).then(e).catch(_y)}:l_;function _y(e){setTimeout(function(){throw e})}function Xa(e){return e==="head"}function u_(e,n){var a=n,o=0,u=0;do{var h=a.nextSibling;if(e.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(0<o&&8>o){a=o;var b=e.ownerDocument;if(a&1&&Lo(b.documentElement),a&2&&Lo(b.body),a&4)for(a=b.head,Lo(a),b=a.firstChild;b;){var R=b.nextSibling,H=b.nodeName;b[sn]||H==="SCRIPT"||H==="STYLE"||H==="LINK"&&b.rel.toLowerCase()==="stylesheet"||a.removeChild(b),b=R}}if(u===0){e.removeChild(h),Go(n);return}u--}else a==="$"||a==="$?"||a==="$!"?u++:o=a.charCodeAt(0)-48;else o=0;a=h}while(a);Go(n)}function Yf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Yf(a),Ke(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function vy(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[sn])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var h=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=Pi(e.nextSibling),e===null)break}return null}function xy(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Pi(e.nextSibling),e===null))return null;return e}function Zf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function yy(e,n){var a=e.ownerDocument;if(e.data!=="$?"||a.readyState==="complete")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Pi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="F!"||n==="F")break;if(n==="/$")return null}}return e}var Kf=null;function f_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(n===0)return e;n--}else a==="/$"&&n++}e=e.previousSibling}return null}function h_(e,n,a){switch(n=nc(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Lo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ke(e)}var wi=new Map,d_=new Set;function ic(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var xa=et.d;et.d={f:Sy,r:My,D:Ey,C:by,L:Ty,m:Ay,X:wy,S:Ry,M:Cy};function Sy(){var e=xa.f(),n=Yl();return e||n}function My(e){var n=vn(e);n!==null&&n.tag===5&&n.type==="form"?Lm(n):xa.r(e)}var xr=typeof document>"u"?null:document;function p_(e,n,a){var o=xr;if(o&&typeof n=="string"&&n){var u=Cn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),d_.has(u)||(d_.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Fn(n,"link",e),cn(n),o.head.appendChild(n)))}}function Ey(e){xa.D(e),p_("dns-prefetch",e,null)}function by(e,n){xa.C(e,n),p_("preconnect",e,n)}function Ty(e,n,a){xa.L(e,n,a);var o=xr;if(o&&e&&n){var u='link[rel="preload"][as="'+Cn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Cn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Cn(a.imageSizes)+'"]')):u+='[href="'+Cn(e)+'"]';var h=u;switch(n){case"style":h=yr(e);break;case"script":h=Sr(e)}wi.has(h)||(e=v({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),wi.set(h,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(Oo(h))||n==="script"&&o.querySelector(Po(h))||(n=o.createElement("link"),Fn(n,"link",e),cn(n),o.head.appendChild(n)))}}function Ay(e,n){xa.m(e,n);var a=xr;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Cn(o)+'"][href="'+Cn(e)+'"]',h=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Sr(e)}if(!wi.has(h)&&(e=v({rel:"modulepreload",href:e},n),wi.set(h,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Po(h)))return}o=a.createElement("link"),Fn(o,"link",e),cn(o),a.head.appendChild(o)}}}function Ry(e,n,a){xa.S(e,n,a);var o=xr;if(o&&e){var u=Pn(o).hoistableStyles,h=yr(e);n=n||"default";var b=u.get(h);if(!b){var R={loading:0,preload:null};if(b=o.querySelector(Oo(h)))R.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":n},a),(a=wi.get(h))&&Qf(e,a);var H=b=o.createElement("link");cn(H),Fn(H,"link",e),H._p=new Promise(function(it,gt){H.onload=it,H.onerror=gt}),H.addEventListener("load",function(){R.loading|=1}),H.addEventListener("error",function(){R.loading|=2}),R.loading|=4,ac(b,n,o)}b={type:"stylesheet",instance:b,count:1,state:R},u.set(h,b)}}}function wy(e,n){xa.X(e,n);var a=xr;if(a&&e){var o=Pn(a).hoistableScripts,u=Sr(e),h=o.get(u);h||(h=a.querySelector(Po(u)),h||(e=v({src:e,async:!0},n),(n=wi.get(u))&&Jf(e,n),h=a.createElement("script"),cn(h),Fn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function Cy(e,n){xa.M(e,n);var a=xr;if(a&&e){var o=Pn(a).hoistableScripts,u=Sr(e),h=o.get(u);h||(h=a.querySelector(Po(u)),h||(e=v({src:e,async:!0,type:"module"},n),(n=wi.get(u))&&Jf(e,n),h=a.createElement("script"),cn(h),Fn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function m_(e,n,a,o){var u=(u=$.current)?ic(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=yr(a.href),a=Pn(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=yr(a.href);var h=Pn(u).hoistableStyles,b=h.get(e);if(b||(u=u.ownerDocument||u,b={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,b),(h=u.querySelector(Oo(e)))&&!h._p&&(b.instance=h,b.state.loading=5),wi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},wi.set(e,a),h||Dy(u,e,a,b.state))),n&&o===null)throw Error(s(528,""));return b}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Sr(a),a=Pn(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function yr(e){return'href="'+Cn(e)+'"'}function Oo(e){return'link[rel="stylesheet"]['+e+"]"}function g_(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function Dy(e,n,a,o){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=e.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Fn(n,"link",a),cn(n),e.head.appendChild(n))}function Sr(e){return'[src="'+Cn(e)+'"]'}function Po(e){return"script[async]"+e}function __(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Cn(a.href)+'"]');if(o)return n.instance=o,cn(o),o;var u=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),cn(o),Fn(o,"style",u),ac(o,a.precedence,e),n.instance=o;case"stylesheet":u=yr(a.href);var h=e.querySelector(Oo(u));if(h)return n.state.loading|=4,n.instance=h,cn(h),h;o=g_(a),(u=wi.get(u))&&Qf(o,u),h=(e.ownerDocument||e).createElement("link"),cn(h);var b=h;return b._p=new Promise(function(R,H){b.onload=R,b.onerror=H}),Fn(h,"link",o),n.state.loading|=4,ac(h,a.precedence,e),n.instance=h;case"script":return h=Sr(a.src),(u=e.querySelector(Po(h)))?(n.instance=u,cn(u),u):(o=a,(u=wi.get(h))&&(o=v({},a),Jf(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),cn(u),Fn(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,ac(o,a.precedence,e));return n.instance}function ac(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,h=u,b=0;b<o.length;b++){var R=o[b];if(R.dataset.precedence===n)h=R;else if(h!==u)break}h?h.parentNode.insertBefore(e,h.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Qf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Jf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var sc=null;function v_(e,n,a){if(sc===null){var o=new Map,u=sc=new Map;u.set(a,o)}else u=sc,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var h=a[u];if(!(h[sn]||h[le]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var b=h.getAttribute(n)||"";b=e+b;var R=o.get(b);R?R.push(h):o.set(b,[h])}}return o}function x_(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function Uy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function y_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Io=null;function Ny(){}function Ly(e,n,a){if(Io===null)throw Error(s(475));var o=Io;if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var u=yr(a.href),h=e.querySelector(Oo(u));if(h){e=h._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(o.count++,o=rc.bind(o),e.then(o,o)),n.state.loading|=4,n.instance=h,cn(h);return}h=e.ownerDocument||e,a=g_(a),(u=wi.get(u))&&Qf(a,u),h=h.createElement("link"),cn(h);var b=h;b._p=new Promise(function(R,H){b.onload=R,b.onerror=H}),Fn(h,"link",a),n.instance=h}o.stylesheets===null&&(o.stylesheets=new Map),o.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(o.count++,n=rc.bind(o),e.addEventListener("load",n),e.addEventListener("error",n))}}function Oy(){if(Io===null)throw Error(s(475));var e=Io;return e.stylesheets&&e.count===0&&$f(e,e.stylesheets),0<e.count?function(n){var a=setTimeout(function(){if(e.stylesheets&&$f(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a)}}:null}function rc(){if(this.count--,this.count===0){if(this.stylesheets)$f(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var oc=null;function $f(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,oc=new Map,n.forEach(Py,e),oc=null,rc.call(e))}function Py(e,n){if(!(n.state.loading&4)){var a=oc.get(e);if(a)var o=a.get(null);else{a=new Map,oc.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<u.length;h++){var b=u[h];(b.nodeName==="LINK"||b.getAttribute("media")!=="not all")&&(a.set(b.dataset.precedence,b),o=b)}o&&a.set(null,o)}u=n.instance,b=u.getAttribute("data-precedence"),h=a.get(b)||o,h===o&&a.set(null,u),a.set(b,u),this.count++,o=rc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),h?h.parentNode.insertBefore(u,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var zo={$$typeof:N,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function Iy(e,n,a,o,u,h,b,R){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Nt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Nt(0),this.hiddenUpdates=Nt(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=h,this.onRecoverableError=b,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=R,this.incompleteTransitions=new Map}function S_(e,n,a,o,u,h,b,R,H,it,gt,Et){return e=new Iy(e,n,a,b,R,H,it,Et),n=1,h===!0&&(n|=24),h=hi(3,null,null,n),e.current=h,h.stateNode=e,n=Lu(),n.refCount++,e.pooledCache=n,n.refCount++,h.memoizedState={element:o,isDehydrated:a,cache:n},zu(h),e}function M_(e){return e?(e=Js,e):Js}function E_(e,n,a,o,u,h){u=M_(u),o.context===null?o.context=u:o.pendingContext=u,o=Na(n),o.payload={element:a},h=h===void 0?null:h,h!==null&&(o.callback=h),a=La(e,o,n),a!==null&&(_i(a,e,n),ho(a,e,n))}function b_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function th(e,n){b_(e,n),(e=e.alternate)&&b_(e,n)}function T_(e){if(e.tag===13){var n=Qs(e,67108864);n!==null&&_i(n,e,67108864),th(e,67108864)}}var lc=!0;function zy(e,n,a,o){var u=I.T;I.T=null;var h=et.p;try{et.p=2,eh(e,n,a,o)}finally{et.p=h,I.T=u}}function By(e,n,a,o){var u=I.T;I.T=null;var h=et.p;try{et.p=8,eh(e,n,a,o)}finally{et.p=h,I.T=u}}function eh(e,n,a,o){if(lc){var u=nh(o);if(u===null)Vf(e,n,o,cc,a),R_(e,o);else if(Hy(u,e,n,a,o))o.stopPropagation();else if(R_(e,o),n&4&&-1<Fy.indexOf(e)){for(;u!==null;){var h=vn(u);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var b=ne(h.pendingLanes);if(b!==0){var R=h;for(R.pendingLanes|=2,R.entangledLanes|=2;b;){var H=1<<31-jt(b);R.entanglements[1]|=H,b&=~H}Ji(h),(Ve&6)===0&&(Wl=zt()+500,Do(0))}}break;case 13:R=Qs(h,2),R!==null&&_i(R,h,2),Yl(),th(h,2)}if(h=nh(o),h===null&&Vf(e,n,o,cc,a),h===u)break;u=h}u!==null&&o.stopPropagation()}else Vf(e,n,o,null,a)}}function nh(e){return e=ru(e),ih(e)}var cc=null;function ih(e){if(cc=null,e=en(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=f(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return cc=e,null}function A_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ge()){case Kt:return 2;case _e:return 8;case $e:case tn:return 32;case P:return 268435456;default:return 32}default:return 32}}var ah=!1,Wa=null,qa=null,Ya=null,Bo=new Map,Fo=new Map,Za=[],Fy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function R_(e,n){switch(e){case"focusin":case"focusout":Wa=null;break;case"dragenter":case"dragleave":qa=null;break;case"mouseover":case"mouseout":Ya=null;break;case"pointerover":case"pointerout":Bo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fo.delete(n.pointerId)}}function Ho(e,n,a,o,u,h){return e===null||e.nativeEvent!==h?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:h,targetContainers:[u]},n!==null&&(n=vn(n),n!==null&&T_(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function Hy(e,n,a,o,u){switch(n){case"focusin":return Wa=Ho(Wa,e,n,a,o,u),!0;case"dragenter":return qa=Ho(qa,e,n,a,o,u),!0;case"mouseover":return Ya=Ho(Ya,e,n,a,o,u),!0;case"pointerover":var h=u.pointerId;return Bo.set(h,Ho(Bo.get(h)||null,e,n,a,o,u)),!0;case"gotpointercapture":return h=u.pointerId,Fo.set(h,Ho(Fo.get(h)||null,e,n,a,o,u)),!0}return!1}function w_(e){var n=en(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){e.blockedOn=n,Tt(e.priority,function(){if(a.tag===13){var o=gi();o=de(o);var u=Qs(a,o);u!==null&&_i(u,a,o),th(a,o)}});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function uc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=nh(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);su=o,a.target.dispatchEvent(o),su=null}else return n=vn(a),n!==null&&T_(n),e.blockedOn=a,!1;n.shift()}return!0}function C_(e,n,a){uc(e)&&a.delete(n)}function Gy(){ah=!1,Wa!==null&&uc(Wa)&&(Wa=null),qa!==null&&uc(qa)&&(qa=null),Ya!==null&&uc(Ya)&&(Ya=null),Bo.forEach(C_),Fo.forEach(C_)}function fc(e,n){e.blockedOn===n&&(e.blockedOn=null,ah||(ah=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Gy)))}var hc=null;function D_(e){hc!==e&&(hc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){hc===e&&(hc=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(ih(o||a)===null)continue;break}var h=vn(a);h!==null&&(e.splice(n,3),n-=3,nf(h,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Go(e){function n(H){return fc(H,e)}Wa!==null&&fc(Wa,e),qa!==null&&fc(qa,e),Ya!==null&&fc(Ya,e),Bo.forEach(n),Fo.forEach(n);for(var a=0;a<Za.length;a++){var o=Za[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Za.length&&(a=Za[0],a.blockedOn===null);)w_(a),a.blockedOn===null&&Za.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],h=a[o+1],b=u[It]||null;if(typeof h=="function")b||D_(a);else if(b){var R=null;if(h&&h.hasAttribute("formAction")){if(u=h,b=h[It]||null)R=b.formAction;else if(ih(u)!==null)continue}else R=b.action;typeof R=="function"?a[o+1]=R:(a.splice(o,3),o-=3),D_(a)}}}function sh(e){this._internalRoot=e}dc.prototype.render=sh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=gi();E_(a,o,e,n,null,null)},dc.prototype.unmount=sh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;E_(e.current,2,null,e,null,null),Yl(),n[Vt]=null}};function dc(e){this._internalRoot=e}dc.prototype.unstable_scheduleHydration=function(e){if(e){var n=dt();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Za.length&&n!==0&&n<Za[a].priority;a++);Za.splice(a,0,e),a===0&&w_(e)}};var U_=t.version;if(U_!=="19.1.1")throw Error(s(527,U_,"19.1.1"));et.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=g(n),e=e!==null?p(e):null,e=e===null?null:e.stateNode,e};var Vy={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pc.isDisabled&&pc.supportsFiber)try{mt=pc.inject(Vy),_t=pc}catch{}}return jo.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",u=qm,h=Ym,b=Zm,R=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(b=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(R=n.unstable_transitionCallbacks)),n=S_(e,1,!1,null,null,a,o,u,h,b,R,null),e[Vt]=n.current,Gf(e),new sh(n)},jo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,u="",h=qm,b=Ym,R=Zm,H=null,it=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(h=a.onUncaughtError),a.onCaughtError!==void 0&&(b=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(H=a.unstable_transitionCallbacks),a.formState!==void 0&&(it=a.formState)),n=S_(e,1,!0,n,a??null,o,u,h,b,R,H,it),n.context=M_(null),a=n.current,o=gi(),o=de(o),u=Na(o),u.callback=null,La(a,u,o),a=o,n.current.lanes=a,Xt(n,a),Ji(n),e[Vt]=n.current,Gf(e),new dc(n)},jo.version="19.1.1",jo}var G_;function Jy(){if(G_)return oh.exports;G_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),oh.exports=Qy(),oh.exports}var $y=Jy(),Wt=Vd();const wa=async r=>{const t=await fetch(r);if(!t.ok)throw new Error("Request failed: "+t.status);return t.json()},tv=async(r,t)=>{const i=await fetch(r,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!i.ok)throw new Error("Request failed: "+i.status);return i.json()},tS=()=>wa("/api/config"),eS=r=>fetch("/api/config/data-source",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({data_source:r})}).then(t=>{if(!t.ok)throw new Error("Request failed: "+t.status);return t.json()}),nS=()=>wa("/api/satellite/schedule"),iS=()=>wa("/api/satellite/status"),aS=()=>wa("/api/locations"),ev=async(r,t,i)=>wa(`/api/simulate?mode=${r}&floors=${t}&location=${i.id}`),sS=()=>wa("/api/street"),rS=(r,t)=>wa(`/api/satellite/series?lat=${r}&lon=${t}`),oS=(r,t)=>wa(`/api/satellite/scenes?lat=${r}&lon=${t}`),V_=(r=30)=>wa(`/api/readings?limit=${r}`),lS=r=>tv("/api/readings",r),cS=r=>tv("/api/classify",r),nv=(r,t,i)=>`/api/export.csv?mode=${r}&floors=${t}&location=${i}`,uS=(r="exact")=>`/api/export/street.csv?solver=${r}`,zs="DustOrbit AI",Kh="Dust Identification via Space, IoT and AI Agents: A Quantum-Optimized Satellite-to-Edge Framework for Construction Dust Monitoring",Qh="0.3.0",j_="https://orcid.org/0000-0002-2694-8807",Jo=r=>new Date(r+"T00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),fS=r=>new Date(r+"T00:00").toLocaleDateString("en-GB",{month:"short"}),ss=r=>Math.round(r).toLocaleString("en-US"),ti=r=>r>=1?r.toFixed(2)+" kg":Math.round(r*1e3)+" g",Gc=r=>(r%12||12)+(r<12?" am":" pm"),ia=r=>Math.round(r*100)+"%",hS=["north","north-east","east","south-east","south","south-west","west","north-west"],ki={build:{label:"Building construction",short:"Construction",days:"1 year",color:"var(--earth)",hex:"#a63f1e"},demolish:{label:"Building demolition",short:"Demolition",days:"3 months",color:"var(--violet)",hex:"#6b4fa0"},borewell:{label:"Borewell drilling (truck-mounted rig)",short:"Borewell rig",days:"10 days",color:"var(--mist)",hex:"#2f7fb5"}},Os=Object.keys(ki),iv=r=>r.mist[0]??r.hourly.indexOf(Math.max(...r.hourly));function jd(r){let t=0,i=0,s=0,l=0;return r.map(c=>({raw:t+=c.raw,net:i+=c.net,water:s+=c.water,est:l+=c.est}))}const dS="modulepreload",pS=function(r,t){return new URL(r,t).href},k_={},X_=function(t,i,s){let l=Promise.resolve();if(i&&i.length>0){let p=function(v){return Promise.all(v.map(_=>Promise.resolve(_).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const f=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),g=d?.nonce||d?.getAttribute("nonce");l=p(i.map(v=>{if(v=pS(v,s),v in k_)return;k_[v]=!0;const _=v.endsWith(".css"),y=_?'[rel="stylesheet"]':"";if(s)for(let E=f.length-1;E>=0;E--){const A=f[E];if(A.href===v&&(!_||A.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${y}`))return;const S=document.createElement("link");if(S.rel=_?"stylesheet":dS,_||(S.as="script"),S.crossOrigin="",S.href=v,g&&S.setAttribute("nonce",g),document.head.appendChild(S),_)return new Promise((E,A)=>{S.addEventListener("load",E),S.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${v}`)))})}))}function c(f){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=f,window.dispatchEvent(d),!d.defaultPrevented)throw f}return l.then(f=>{for(const d of f||[])d.status==="rejected"&&c(d.reason);return t().catch(c)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kd="180",Fr={ROTATE:0,DOLLY:1,PAN:2},Ir={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mS=0,W_=1,gS=2,av=1,sv=2,Ta=3,ls=0,ci=1,Vi=2,rs=0,Hr=1,q_=2,Y_=3,Z_=4,_S=5,Ps=100,vS=101,xS=102,yS=103,SS=104,MS=200,ES=201,bS=202,TS=203,Jh=204,$h=205,AS=206,RS=207,wS=208,CS=209,DS=210,US=211,NS=212,LS=213,OS=214,td=0,ed=1,nd=2,Vr=3,id=4,ad=5,sd=6,rd=7,Xd=0,PS=1,IS=2,os=0,zS=1,BS=2,FS=3,HS=4,GS=5,VS=6,jS=7,rv=300,jr=301,kr=302,od=303,ld=304,tu=306,cd=1e3,Bs=1001,ud=1002,Wi=1003,kS=1004,mc=1005,ea=1006,hh=1007,Fs=1008,aa=1009,ov=1010,lv=1011,$o=1012,Wd=1013,Hs=1014,Aa=1015,al=1016,qd=1017,Yd=1018,tl=1020,cv=35902,uv=35899,fv=1021,hv=1022,Xi=1023,el=1026,nl=1027,dv=1028,Zd=1029,pv=1030,Kd=1031,Qd=1033,Vc=33776,jc=33777,kc=33778,Xc=33779,fd=35840,hd=35841,dd=35842,pd=35843,md=36196,gd=37492,_d=37496,vd=37808,xd=37809,yd=37810,Sd=37811,Md=37812,Ed=37813,bd=37814,Td=37815,Ad=37816,Rd=37817,wd=37818,Cd=37819,Dd=37820,Ud=37821,Nd=36492,Ld=36494,Od=36495,Pd=36283,Id=36284,zd=36285,Bd=36286,XS=3200,WS=3201,mv=0,qS=1,as="",yi="srgb",Xr="srgb-linear",Zc="linear",Ye="srgb",Mr=7680,K_=519,YS=512,ZS=513,KS=514,gv=515,QS=516,JS=517,$S=518,tM=519,Q_=35044,J_="300 es",na=2e3,Kc=2001;class Vs{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,t);t.target=null}}}const qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wc=Math.PI/180,Fd=180/Math.PI;function sl(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(qn[r&255]+qn[r>>8&255]+qn[r>>16&255]+qn[r>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[i&63|128]+qn[i>>8&255]+"-"+qn[i>>16&255]+qn[i>>24&255]+qn[s&255]+qn[s>>8&255]+qn[s>>16&255]+qn[s>>24&255]).toLowerCase()}function we(r,t,i){return Math.max(t,Math.min(i,r))}function eM(r,t){return(r%t+t)%t}function dh(r,t,i){return(1-i)*r+i*t}function ko(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function oi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const nM={DEG2RAD:Wc};class xe{constructor(t=0,i=0){xe.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=we(this.x,t.x,i.x),this.y=we(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=we(this.x,t,i),this.y=we(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(we(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,f=this.y-t.y;return this.x=c*s-f*l+t.x,this.y=c*l+f*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gs{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,f,d){let g=s[l+0],p=s[l+1],v=s[l+2],_=s[l+3];const y=c[f+0],S=c[f+1],E=c[f+2],A=c[f+3];if(d===0){t[i+0]=g,t[i+1]=p,t[i+2]=v,t[i+3]=_;return}if(d===1){t[i+0]=y,t[i+1]=S,t[i+2]=E,t[i+3]=A;return}if(_!==A||g!==y||p!==S||v!==E){let M=1-d;const x=g*y+p*S+v*E+_*A,O=x>=0?1:-1,N=1-x*x;if(N>Number.EPSILON){const z=Math.sqrt(N),B=Math.atan2(z,x*O);M=Math.sin(M*B)/z,d=Math.sin(d*B)/z}const D=d*O;if(g=g*M+y*D,p=p*M+S*D,v=v*M+E*D,_=_*M+A*D,M===1-d){const z=1/Math.sqrt(g*g+p*p+v*v+_*_);g*=z,p*=z,v*=z,_*=z}}t[i]=g,t[i+1]=p,t[i+2]=v,t[i+3]=_}static multiplyQuaternionsFlat(t,i,s,l,c,f){const d=s[l],g=s[l+1],p=s[l+2],v=s[l+3],_=c[f],y=c[f+1],S=c[f+2],E=c[f+3];return t[i]=d*E+v*_+g*S-p*y,t[i+1]=g*E+v*y+p*_-d*S,t[i+2]=p*E+v*S+d*y-g*_,t[i+3]=v*E-d*_-g*y-p*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,f=t._order,d=Math.cos,g=Math.sin,p=d(s/2),v=d(l/2),_=d(c/2),y=g(s/2),S=g(l/2),E=g(c/2);switch(f){case"XYZ":this._x=y*v*_+p*S*E,this._y=p*S*_-y*v*E,this._z=p*v*E+y*S*_,this._w=p*v*_-y*S*E;break;case"YXZ":this._x=y*v*_+p*S*E,this._y=p*S*_-y*v*E,this._z=p*v*E-y*S*_,this._w=p*v*_+y*S*E;break;case"ZXY":this._x=y*v*_-p*S*E,this._y=p*S*_+y*v*E,this._z=p*v*E+y*S*_,this._w=p*v*_-y*S*E;break;case"ZYX":this._x=y*v*_-p*S*E,this._y=p*S*_+y*v*E,this._z=p*v*E-y*S*_,this._w=p*v*_+y*S*E;break;case"YZX":this._x=y*v*_+p*S*E,this._y=p*S*_+y*v*E,this._z=p*v*E-y*S*_,this._w=p*v*_-y*S*E;break;case"XZY":this._x=y*v*_-p*S*E,this._y=p*S*_-y*v*E,this._z=p*v*E+y*S*_,this._w=p*v*_+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],f=i[1],d=i[5],g=i[9],p=i[2],v=i[6],_=i[10],y=s+d+_;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(v-g)*S,this._y=(c-p)*S,this._z=(f-l)*S}else if(s>d&&s>_){const S=2*Math.sqrt(1+s-d-_);this._w=(v-g)/S,this._x=.25*S,this._y=(l+f)/S,this._z=(c+p)/S}else if(d>_){const S=2*Math.sqrt(1+d-s-_);this._w=(c-p)/S,this._x=(l+f)/S,this._y=.25*S,this._z=(g+v)/S}else{const S=2*Math.sqrt(1+_-s-d);this._w=(f-l)/S,this._x=(c+p)/S,this._y=(g+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,f=t._w,d=i._x,g=i._y,p=i._z,v=i._w;return this._x=s*v+f*d+l*p-c*g,this._y=l*v+f*g+c*d-s*p,this._z=c*v+f*p+s*g-l*d,this._w=f*v-s*d-l*g-c*p,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,f=this._w;let d=f*t._w+s*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=f,this._x=s,this._y=l,this._z=c,this;const g=1-d*d;if(g<=Number.EPSILON){const S=1-i;return this._w=S*f+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const p=Math.sqrt(g),v=Math.atan2(p,d),_=Math.sin((1-i)*v)/p,y=Math.sin(i*v)/p;return this._w=f*_+this._w*y,this._x=s*_+this._x*y,this._y=l*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,i=0,s=0){q.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion($_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion($_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,f=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*f,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,f=t.y,d=t.z,g=t.w,p=2*(f*l-d*s),v=2*(d*i-c*l),_=2*(c*s-f*i);return this.x=i+g*p+f*_-d*v,this.y=s+g*v+d*p-c*_,this.z=l+g*_+c*v-f*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=we(this.x,t.x,i.x),this.y=we(this.y,t.y,i.y),this.z=we(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=we(this.x,t,i),this.y=we(this.y,t,i),this.z=we(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,f=i.x,d=i.y,g=i.z;return this.x=l*g-c*d,this.y=c*f-s*g,this.z=s*d-l*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return ph.copy(this).projectOnVector(t),this.sub(ph)}reflect(t){return this.sub(ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(we(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ph=new q,$_=new Gs;class Me{constructor(t,i,s,l,c,f,d,g,p){Me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,f,d,g,p)}set(t,i,s,l,c,f,d,g,p){const v=this.elements;return v[0]=t,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=g,v[6]=s,v[7]=f,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,f=s[0],d=s[3],g=s[6],p=s[1],v=s[4],_=s[7],y=s[2],S=s[5],E=s[8],A=l[0],M=l[3],x=l[6],O=l[1],N=l[4],D=l[7],z=l[2],B=l[5],G=l[8];return c[0]=f*A+d*O+g*z,c[3]=f*M+d*N+g*B,c[6]=f*x+d*D+g*G,c[1]=p*A+v*O+_*z,c[4]=p*M+v*N+_*B,c[7]=p*x+v*D+_*G,c[2]=y*A+S*O+E*z,c[5]=y*M+S*N+E*B,c[8]=y*x+S*D+E*G,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],d=t[5],g=t[6],p=t[7],v=t[8];return i*f*v-i*d*p-s*c*v+s*d*g+l*c*p-l*f*g}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],d=t[5],g=t[6],p=t[7],v=t[8],_=v*f-d*p,y=d*g-v*c,S=p*c-f*g,E=i*_+s*y+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=_*A,t[1]=(l*p-v*s)*A,t[2]=(d*s-l*f)*A,t[3]=y*A,t[4]=(v*i-l*g)*A,t[5]=(l*c-d*i)*A,t[6]=S*A,t[7]=(s*g-p*i)*A,t[8]=(f*i-s*c)*A,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,f,d){const g=Math.cos(c),p=Math.sin(c);return this.set(s*g,s*p,-s*(g*f+p*d)+f+t,-l*p,l*g,-l*(-p*f+g*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(mh.makeScale(t,i)),this}rotate(t){return this.premultiply(mh.makeRotation(-t)),this}translate(t,i){return this.premultiply(mh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const mh=new Me;function _v(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Qc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function iM(){const r=Qc("canvas");return r.style.display="block",r}const t0={};function il(r){r in t0||(t0[r]=!0,console.warn(r))}function aM(r,t,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const e0=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),n0=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sM(){const r={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===Ye&&(l.r=Ra(l.r),l.g=Ra(l.g),l.b=Ra(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===Ye&&(l.r=Gr(l.r),l.g=Gr(l.g),l.b=Gr(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===as?Zc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return il("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return il("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(l,c)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[Xr]:{primaries:t,whitePoint:s,transfer:Zc,toXYZ:e0,fromXYZ:n0,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:t,whitePoint:s,transfer:Ye,toXYZ:e0,fromXYZ:n0,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),r}const Be=sM();function Ra(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Er;class rM{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Er===void 0&&(Er=Qc("canvas")),Er.width=t.width,Er.height=t.height;const l=Er.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Er}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Qc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=Ra(c[f]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ra(i[s]/255)*255):i[s]=Ra(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let oM=0;class Jd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=sl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?t.set(i.displayHeight,i.displayWidth,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,d=l.length;f<d;f++)l[f].isDataTexture?c.push(gh(l[f].image)):c.push(gh(l[f]))}else c=gh(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function gh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?rM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lM=0;const _h=new q;class ei extends Vs{constructor(t=ei.DEFAULT_IMAGE,i=ei.DEFAULT_MAPPING,s=Bs,l=Bs,c=ea,f=Fs,d=Xi,g=aa,p=ei.DEFAULT_ANISOTROPY,v=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lM++}),this.uuid=sl(),this.name="",this.source=new Jd(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=g,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cd:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case ud:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cd:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case ud:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=rv;ei.DEFAULT_ANISOTROPY=1;class mn{constructor(t=0,i=0,s=0,l=1){mn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*s+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*s+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*s+f[11]*l+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const g=t.elements,p=g[0],v=g[4],_=g[8],y=g[1],S=g[5],E=g[9],A=g[2],M=g[6],x=g[10];if(Math.abs(v-y)<.01&&Math.abs(_-A)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(_+A)<.1&&Math.abs(E+M)<.1&&Math.abs(p+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,D=(S+1)/2,z=(x+1)/2,B=(v+y)/4,G=(_+A)/4,j=(E+M)/4;return N>D&&N>z?N<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(N),l=B/s,c=G/s):D>z?D<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),s=B/l,c=j/l):z<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(z),s=G/c,l=j/c),this.set(s,l,c,i),this}let O=Math.sqrt((M-E)*(M-E)+(_-A)*(_-A)+(y-v)*(y-v));return Math.abs(O)<.001&&(O=1),this.x=(M-E)/O,this.y=(_-A)/O,this.z=(y-v)/O,this.w=Math.acos((p+S+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=we(this.x,t.x,i.x),this.y=we(this.y,t.y,i.y),this.z=we(this.z,t.z,i.z),this.w=we(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=we(this.x,t,i),this.y=we(this.y,t,i),this.z=we(this.z,t,i),this.w=we(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cM extends Vs{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ea,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new mn(0,0,t,i),this.scissorTest=!1,this.viewport=new mn(0,0,t,i);const l={width:t,height:i,depth:s.depth},c=new ei(l);this.textures=[];const f=s.count;for(let d=0;d<f;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(t={}){const i={minFilter:ea,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Jd(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cs extends cM{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class vv extends ei{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Wi,this.minFilter=Wi,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class uM extends ei{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Wi,this.minFilter=Wi,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rl{constructor(t=new q(1/0,1/0,1/0),i=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Ii.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Ii.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Ii.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,d=c.count;f<d;f++)t.isMesh===!0?t.getVertexPosition(f,Ii):Ii.fromBufferAttribute(c,f),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),gc.copy(s.boundingBox)),gc.applyMatrix4(t.matrixWorld),this.union(gc)}const l=t.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xo),_c.subVectors(this.max,Xo),br.subVectors(t.a,Xo),Tr.subVectors(t.b,Xo),Ar.subVectors(t.c,Xo),Qa.subVectors(Tr,br),Ja.subVectors(Ar,Tr),Rs.subVectors(br,Ar);let i=[0,-Qa.z,Qa.y,0,-Ja.z,Ja.y,0,-Rs.z,Rs.y,Qa.z,0,-Qa.x,Ja.z,0,-Ja.x,Rs.z,0,-Rs.x,-Qa.y,Qa.x,0,-Ja.y,Ja.x,0,-Rs.y,Rs.x,0];return!vh(i,br,Tr,Ar,_c)||(i=[1,0,0,0,1,0,0,0,1],!vh(i,br,Tr,Ar,_c))?!1:(vc.crossVectors(Qa,Ja),i=[vc.x,vc.y,vc.z],vh(i,br,Tr,Ar,_c))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ya),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ya=[new q,new q,new q,new q,new q,new q,new q,new q],Ii=new q,gc=new rl,br=new q,Tr=new q,Ar=new q,Qa=new q,Ja=new q,Rs=new q,Xo=new q,_c=new q,vc=new q,ws=new q;function vh(r,t,i,s,l){for(let c=0,f=r.length-3;c<=f;c+=3){ws.fromArray(r,c);const d=l.x*Math.abs(ws.x)+l.y*Math.abs(ws.y)+l.z*Math.abs(ws.z),g=t.dot(ws),p=i.dot(ws),v=s.dot(ws);if(Math.max(-Math.max(g,p,v),Math.min(g,p,v))>d)return!1}return!0}const fM=new rl,Wo=new q,xh=new q;class ol{constructor(t=new q,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):fM.setFromPoints(t).getCenter(s);let l=0;for(let c=0,f=t.length;c<f;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wo.subVectors(t,this.center);const i=Wo.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Wo,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wo.copy(t.center).add(xh)),this.expandByPoint(Wo.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Sa=new q,yh=new q,xc=new q,$a=new q,Sh=new q,yc=new q,Mh=new q;class eu{constructor(t=new q,i=new q(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sa)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Sa.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Sa.copy(this.origin).addScaledVector(this.direction,i),Sa.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){yh.copy(t).add(i).multiplyScalar(.5),xc.copy(i).sub(t).normalize(),$a.copy(this.origin).sub(yh);const c=t.distanceTo(i)*.5,f=-this.direction.dot(xc),d=$a.dot(this.direction),g=-$a.dot(xc),p=$a.lengthSq(),v=Math.abs(1-f*f);let _,y,S,E;if(v>0)if(_=f*g-d,y=f*d-g,E=c*v,_>=0)if(y>=-E)if(y<=E){const A=1/v;_*=A,y*=A,S=_*(_+f*y+2*d)+y*(f*_+y+2*g)+p}else y=c,_=Math.max(0,-(f*y+d)),S=-_*_+y*(y+2*g)+p;else y=-c,_=Math.max(0,-(f*y+d)),S=-_*_+y*(y+2*g)+p;else y<=-E?(_=Math.max(0,-(-f*c+d)),y=_>0?-c:Math.min(Math.max(-c,-g),c),S=-_*_+y*(y+2*g)+p):y<=E?(_=0,y=Math.min(Math.max(-c,-g),c),S=y*(y+2*g)+p):(_=Math.max(0,-(f*c+d)),y=_>0?c:Math.min(Math.max(-c,-g),c),S=-_*_+y*(y+2*g)+p);else y=f>0?-c:c,_=Math.max(0,-(f*y+d)),S=-_*_+y*(y+2*g)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(yh).addScaledVector(xc,y),S}intersectSphere(t,i){Sa.subVectors(t.center,this.origin);const s=Sa.dot(this.direction),l=Sa.dot(Sa)-s*s,c=t.radius*t.radius;if(l>c)return null;const f=Math.sqrt(c-l),d=s-f,g=s+f;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,f,d,g;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,y=this.origin;return p>=0?(s=(t.min.x-y.x)*p,l=(t.max.x-y.x)*p):(s=(t.max.x-y.x)*p,l=(t.min.x-y.x)*p),v>=0?(c=(t.min.y-y.y)*v,f=(t.max.y-y.y)*v):(c=(t.max.y-y.y)*v,f=(t.min.y-y.y)*v),s>f||c>l||((c>s||isNaN(s))&&(s=c),(f<l||isNaN(l))&&(l=f),_>=0?(d=(t.min.z-y.z)*_,g=(t.max.z-y.z)*_):(d=(t.max.z-y.z)*_,g=(t.min.z-y.z)*_),s>g||d>l)||((d>s||s!==s)&&(s=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Sa)!==null}intersectTriangle(t,i,s,l,c){Sh.subVectors(i,t),yc.subVectors(s,t),Mh.crossVectors(Sh,yc);let f=this.direction.dot(Mh),d;if(f>0){if(l)return null;d=1}else if(f<0)d=-1,f=-f;else return null;$a.subVectors(this.origin,t);const g=d*this.direction.dot(yc.crossVectors($a,yc));if(g<0)return null;const p=d*this.direction.dot(Sh.cross($a));if(p<0||g+p>f)return null;const v=-d*$a.dot(Mh);return v<0?null:this.at(v/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ln{constructor(t,i,s,l,c,f,d,g,p,v,_,y,S,E,A,M){ln.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,f,d,g,p,v,_,y,S,E,A,M)}set(t,i,s,l,c,f,d,g,p,v,_,y,S,E,A,M){const x=this.elements;return x[0]=t,x[4]=i,x[8]=s,x[12]=l,x[1]=c,x[5]=f,x[9]=d,x[13]=g,x[2]=p,x[6]=v,x[10]=_,x[14]=y,x[3]=S,x[7]=E,x[11]=A,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ln().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/Rr.setFromMatrixColumn(t,0).length(),c=1/Rr.setFromMatrixColumn(t,1).length(),f=1/Rr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,f=Math.cos(s),d=Math.sin(s),g=Math.cos(l),p=Math.sin(l),v=Math.cos(c),_=Math.sin(c);if(t.order==="XYZ"){const y=f*v,S=f*_,E=d*v,A=d*_;i[0]=g*v,i[4]=-g*_,i[8]=p,i[1]=S+E*p,i[5]=y-A*p,i[9]=-d*g,i[2]=A-y*p,i[6]=E+S*p,i[10]=f*g}else if(t.order==="YXZ"){const y=g*v,S=g*_,E=p*v,A=p*_;i[0]=y+A*d,i[4]=E*d-S,i[8]=f*p,i[1]=f*_,i[5]=f*v,i[9]=-d,i[2]=S*d-E,i[6]=A+y*d,i[10]=f*g}else if(t.order==="ZXY"){const y=g*v,S=g*_,E=p*v,A=p*_;i[0]=y-A*d,i[4]=-f*_,i[8]=E+S*d,i[1]=S+E*d,i[5]=f*v,i[9]=A-y*d,i[2]=-f*p,i[6]=d,i[10]=f*g}else if(t.order==="ZYX"){const y=f*v,S=f*_,E=d*v,A=d*_;i[0]=g*v,i[4]=E*p-S,i[8]=y*p+A,i[1]=g*_,i[5]=A*p+y,i[9]=S*p-E,i[2]=-p,i[6]=d*g,i[10]=f*g}else if(t.order==="YZX"){const y=f*g,S=f*p,E=d*g,A=d*p;i[0]=g*v,i[4]=A-y*_,i[8]=E*_+S,i[1]=_,i[5]=f*v,i[9]=-d*v,i[2]=-p*v,i[6]=S*_+E,i[10]=y-A*_}else if(t.order==="XZY"){const y=f*g,S=f*p,E=d*g,A=d*p;i[0]=g*v,i[4]=-_,i[8]=p*v,i[1]=y*_+A,i[5]=f*v,i[9]=S*_-E,i[2]=E*_-S,i[6]=d*v,i[10]=A*_+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hM,t,dM)}lookAt(t,i,s){const l=this.elements;return vi.subVectors(t,i),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),ts.crossVectors(s,vi),ts.lengthSq()===0&&(Math.abs(s.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),ts.crossVectors(s,vi)),ts.normalize(),Sc.crossVectors(vi,ts),l[0]=ts.x,l[4]=Sc.x,l[8]=vi.x,l[1]=ts.y,l[5]=Sc.y,l[9]=vi.y,l[2]=ts.z,l[6]=Sc.z,l[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,f=s[0],d=s[4],g=s[8],p=s[12],v=s[1],_=s[5],y=s[9],S=s[13],E=s[2],A=s[6],M=s[10],x=s[14],O=s[3],N=s[7],D=s[11],z=s[15],B=l[0],G=l[4],j=l[8],U=l[12],C=l[1],V=l[5],Y=l[9],lt=l[13],ft=l[2],ot=l[6],I=l[10],et=l[14],Z=l[3],Mt=l[7],L=l[11],k=l[15];return c[0]=f*B+d*C+g*ft+p*Z,c[4]=f*G+d*V+g*ot+p*Mt,c[8]=f*j+d*Y+g*I+p*L,c[12]=f*U+d*lt+g*et+p*k,c[1]=v*B+_*C+y*ft+S*Z,c[5]=v*G+_*V+y*ot+S*Mt,c[9]=v*j+_*Y+y*I+S*L,c[13]=v*U+_*lt+y*et+S*k,c[2]=E*B+A*C+M*ft+x*Z,c[6]=E*G+A*V+M*ot+x*Mt,c[10]=E*j+A*Y+M*I+x*L,c[14]=E*U+A*lt+M*et+x*k,c[3]=O*B+N*C+D*ft+z*Z,c[7]=O*G+N*V+D*ot+z*Mt,c[11]=O*j+N*Y+D*I+z*L,c[15]=O*U+N*lt+D*et+z*k,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],f=t[1],d=t[5],g=t[9],p=t[13],v=t[2],_=t[6],y=t[10],S=t[14],E=t[3],A=t[7],M=t[11],x=t[15];return E*(+c*g*_-l*p*_-c*d*y+s*p*y+l*d*S-s*g*S)+A*(+i*g*S-i*p*y+c*f*y-l*f*S+l*p*v-c*g*v)+M*(+i*p*_-i*d*S-c*f*_+s*f*S+c*d*v-s*p*v)+x*(-l*d*v-i*g*_+i*d*y+l*f*_-s*f*y+s*g*v)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],d=t[5],g=t[6],p=t[7],v=t[8],_=t[9],y=t[10],S=t[11],E=t[12],A=t[13],M=t[14],x=t[15],O=_*M*p-A*y*p+A*g*S-d*M*S-_*g*x+d*y*x,N=E*y*p-v*M*p-E*g*S+f*M*S+v*g*x-f*y*x,D=v*A*p-E*_*p+E*d*S-f*A*S-v*d*x+f*_*x,z=E*_*g-v*A*g-E*d*y+f*A*y+v*d*M-f*_*M,B=i*O+s*N+l*D+c*z;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/B;return t[0]=O*G,t[1]=(A*y*c-_*M*c-A*l*S+s*M*S+_*l*x-s*y*x)*G,t[2]=(d*M*c-A*g*c+A*l*p-s*M*p-d*l*x+s*g*x)*G,t[3]=(_*g*c-d*y*c-_*l*p+s*y*p+d*l*S-s*g*S)*G,t[4]=N*G,t[5]=(v*M*c-E*y*c+E*l*S-i*M*S-v*l*x+i*y*x)*G,t[6]=(E*g*c-f*M*c-E*l*p+i*M*p+f*l*x-i*g*x)*G,t[7]=(f*y*c-v*g*c+v*l*p-i*y*p-f*l*S+i*g*S)*G,t[8]=D*G,t[9]=(E*_*c-v*A*c-E*s*S+i*A*S+v*s*x-i*_*x)*G,t[10]=(f*A*c-E*d*c+E*s*p-i*A*p-f*s*x+i*d*x)*G,t[11]=(v*d*c-f*_*c-v*s*p+i*_*p+f*s*S-i*d*S)*G,t[12]=z*G,t[13]=(v*A*l-E*_*l+E*s*y-i*A*y-v*s*M+i*_*M)*G,t[14]=(E*d*l-f*A*l-E*s*g+i*A*g+f*s*M-i*d*M)*G,t[15]=(f*_*l-v*d*l+v*s*g-i*_*g-f*s*y+i*d*y)*G,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,f=t.x,d=t.y,g=t.z,p=c*f,v=c*d;return this.set(p*f+s,p*d-l*g,p*g+l*d,0,p*d+l*g,v*d+s,v*g-l*f,0,p*g-l*d,v*g+l*f,c*g*g+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,f){return this.set(1,s,c,0,t,1,f,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,f=i._y,d=i._z,g=i._w,p=c+c,v=f+f,_=d+d,y=c*p,S=c*v,E=c*_,A=f*v,M=f*_,x=d*_,O=g*p,N=g*v,D=g*_,z=s.x,B=s.y,G=s.z;return l[0]=(1-(A+x))*z,l[1]=(S+D)*z,l[2]=(E-N)*z,l[3]=0,l[4]=(S-D)*B,l[5]=(1-(y+x))*B,l[6]=(M+O)*B,l[7]=0,l[8]=(E+N)*G,l[9]=(M-O)*G,l[10]=(1-(y+A))*G,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=Rr.set(l[0],l[1],l[2]).length();const f=Rr.set(l[4],l[5],l[6]).length(),d=Rr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],zi.copy(this);const p=1/c,v=1/f,_=1/d;return zi.elements[0]*=p,zi.elements[1]*=p,zi.elements[2]*=p,zi.elements[4]*=v,zi.elements[5]*=v,zi.elements[6]*=v,zi.elements[8]*=_,zi.elements[9]*=_,zi.elements[10]*=_,i.setFromRotationMatrix(zi),s.x=c,s.y=f,s.z=d,this}makePerspective(t,i,s,l,c,f,d=na,g=!1){const p=this.elements,v=2*c/(i-t),_=2*c/(s-l),y=(i+t)/(i-t),S=(s+l)/(s-l);let E,A;if(g)E=c/(f-c),A=f*c/(f-c);else if(d===na)E=-(f+c)/(f-c),A=-2*f*c/(f-c);else if(d===Kc)E=-f/(f-c),A=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=y,p[12]=0,p[1]=0,p[5]=_,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,f,d=na,g=!1){const p=this.elements,v=2/(i-t),_=2/(s-l),y=-(i+t)/(i-t),S=-(s+l)/(s-l);let E,A;if(g)E=1/(f-c),A=f/(f-c);else if(d===na)E=-2/(f-c),A=-(f+c)/(f-c);else if(d===Kc)E=-1/(f-c),A=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=y,p[1]=0,p[5]=_,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const Rr=new q,zi=new ln,hM=new q(0,0,0),dM=new q(1,1,1),ts=new q,Sc=new q,vi=new q,i0=new ln,a0=new Gs;class sa{constructor(t=0,i=0,s=0,l=sa.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],f=l[4],d=l[8],g=l[1],p=l[5],v=l[9],_=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-we(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(we(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(g,c));break;case"ZYX":this._y=Math.asin(-we(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(g,c)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(we(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return i0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(i0,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return a0.setFromEuler(this),this.setFromQuaternion(a0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sa.DEFAULT_ORDER="XYZ";class xv{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pM=0;const s0=new q,wr=new Gs,Ma=new ln,Mc=new q,qo=new q,mM=new q,gM=new Gs,r0=new q(1,0,0),o0=new q(0,1,0),l0=new q(0,0,1),c0={type:"added"},_M={type:"removed"},Cr={type:"childadded",child:null},Eh={type:"childremoved",child:null};class An extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=sl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const t=new q,i=new sa,s=new Gs,l=new q(1,1,1);function c(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ln},normalMatrix:{value:new Me}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return wr.setFromAxisAngle(t,i),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,i){return wr.setFromAxisAngle(t,i),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(r0,t)}rotateY(t){return this.rotateOnAxis(o0,t)}rotateZ(t){return this.rotateOnAxis(l0,t)}translateOnAxis(t,i){return s0.copy(t).applyQuaternion(this.quaternion),this.position.add(s0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(r0,t)}translateY(t){return this.translateOnAxis(o0,t)}translateZ(t){return this.translateOnAxis(l0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?Mc.copy(t):Mc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(qo,Mc,this.up):Ma.lookAt(Mc,qo,this.up),this.quaternion.setFromRotationMatrix(Ma),l&&(Ma.extractRotation(l.matrixWorld),wr.setFromRotationMatrix(Ma),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(c0),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(_M),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ma.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ma),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(c0),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const f=this.children[s].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,mM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,gM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(t)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let p=0,v=g.length;p<v;p++){const _=g[p];c(t.shapes,_)}else c(t.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,p=this.material.length;g<p;g++)d.push(c(t.materials,this.material[g]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(c(t.animations,g))}}if(i){const d=f(t.geometries),g=f(t.materials),p=f(t.textures),v=f(t.images),_=f(t.shapes),y=f(t.skeletons),S=f(t.animations),E=f(t.nodes);d.length>0&&(s.geometries=d),g.length>0&&(s.materials=g),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function f(d){const g=[];for(const p in d){const v=d[p];delete v.metadata,g.push(v)}return g}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}An.DEFAULT_UP=new q(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new q,Ea=new q,bh=new q,ba=new q,Dr=new q,Ur=new q,u0=new q,Th=new q,Ah=new q,Rh=new q,wh=new mn,Ch=new mn,Dh=new mn;class ji{constructor(t=new q,i=new q,s=new q){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Bi.subVectors(t,i),l.cross(Bi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Bi.subVectors(l,i),Ea.subVectors(s,i),bh.subVectors(t,i);const f=Bi.dot(Bi),d=Bi.dot(Ea),g=Bi.dot(bh),p=Ea.dot(Ea),v=Ea.dot(bh),_=f*p-d*d;if(_===0)return c.set(0,0,0),null;const y=1/_,S=(p*g-d*v)*y,E=(f*v-d*g)*y;return c.set(1-S-E,E,S)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,ba)===null?!1:ba.x>=0&&ba.y>=0&&ba.x+ba.y<=1}static getInterpolation(t,i,s,l,c,f,d,g){return this.getBarycoord(t,i,s,l,ba)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(c,ba.x),g.addScaledVector(f,ba.y),g.addScaledVector(d,ba.z),g)}static getInterpolatedAttribute(t,i,s,l,c,f){return wh.setScalar(0),Ch.setScalar(0),Dh.setScalar(0),wh.fromBufferAttribute(t,i),Ch.fromBufferAttribute(t,s),Dh.fromBufferAttribute(t,l),f.setScalar(0),f.addScaledVector(wh,c.x),f.addScaledVector(Ch,c.y),f.addScaledVector(Dh,c.z),f}static isFrontFacing(t,i,s,l){return Bi.subVectors(s,i),Ea.subVectors(t,i),Bi.cross(Ea).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),Bi.cross(Ea).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ji.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ji.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return ji.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return ji.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ji.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let f,d;Dr.subVectors(l,s),Ur.subVectors(c,s),Th.subVectors(t,s);const g=Dr.dot(Th),p=Ur.dot(Th);if(g<=0&&p<=0)return i.copy(s);Ah.subVectors(t,l);const v=Dr.dot(Ah),_=Ur.dot(Ah);if(v>=0&&_<=v)return i.copy(l);const y=g*_-v*p;if(y<=0&&g>=0&&v<=0)return f=g/(g-v),i.copy(s).addScaledVector(Dr,f);Rh.subVectors(t,c);const S=Dr.dot(Rh),E=Ur.dot(Rh);if(E>=0&&S<=E)return i.copy(c);const A=S*p-g*E;if(A<=0&&p>=0&&E<=0)return d=p/(p-E),i.copy(s).addScaledVector(Ur,d);const M=v*E-S*_;if(M<=0&&_-v>=0&&S-E>=0)return u0.subVectors(c,l),d=(_-v)/(_-v+(S-E)),i.copy(l).addScaledVector(u0,d);const x=1/(M+A+y);return f=A*x,d=y*x,i.copy(s).addScaledVector(Dr,f).addScaledVector(Ur,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const yv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Ec={h:0,s:0,l:0};function Uh(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class Le{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=yi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Be.workingColorSpace){return this.r=t,this.g=i,this.b=s,Be.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Be.workingColorSpace){if(t=eM(t,1),i=we(i,0,1),s=we(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,f=2*s-c;this.r=Uh(f,c,t+1/3),this.g=Uh(f,c,t),this.b=Uh(f,c,t-1/3)}return Be.colorSpaceToWorking(this,l),this}setStyle(t,i=yi){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=l[1],d=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=yi){const s=yv[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ra(t.r),this.g=Ra(t.g),this.b=Ra(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yi){return Be.workingToColorSpace(Yn.copy(this),t),Math.round(we(Yn.r*255,0,255))*65536+Math.round(we(Yn.g*255,0,255))*256+Math.round(we(Yn.b*255,0,255))}getHexString(t=yi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Be.workingColorSpace){Be.workingToColorSpace(Yn.copy(this),i);const s=Yn.r,l=Yn.g,c=Yn.b,f=Math.max(s,l,c),d=Math.min(s,l,c);let g,p;const v=(d+f)/2;if(d===f)g=0,p=0;else{const _=f-d;switch(p=v<=.5?_/(f+d):_/(2-f-d),f){case s:g=(l-c)/_+(l<c?6:0);break;case l:g=(c-s)/_+2;break;case c:g=(s-l)/_+4;break}g/=6}return t.h=g,t.s=p,t.l=v,t}getRGB(t,i=Be.workingColorSpace){return Be.workingToColorSpace(Yn.copy(this),i),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=yi){Be.workingToColorSpace(Yn.copy(this),t);const i=Yn.r,s=Yn.g,l=Yn.b;return t!==yi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(es),this.setHSL(es.h+t,es.s+i,es.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(es),t.getHSL(Ec);const s=dh(es.h,Ec.h,i),l=dh(es.s,Ec.s,i),c=dh(es.l,Ec.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yn=new Le;Le.NAMES=yv;let vM=0;class js extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vM++}),this.uuid=sl(),this.name="",this.type="Material",this.blending=Hr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=$h,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(s.blending=this.blending),this.side!==ls&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Jh&&(s.blendSrc=this.blendSrc),this.blendDst!==$h&&(s.blendDst=this.blendDst),this.blendEquation!==Ps&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==K_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Mr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Mr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const f=[];for(const d in c){const g=c[d];delete g.metadata,f.push(g)}return f}if(i){const c=l(t.textures),f=l(t.images);c.length>0&&(s.textures=c),f.length>0&&(s.images=f)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class zr extends js{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sa,this.combine=Xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Sn=new q,bc=new xe;let xM=0;class qi{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xM++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=Q_,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)bc.fromBufferAttribute(this,i),bc.applyMatrix3(t),this.setXY(i,bc.x,bc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=ko(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=oi(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=ko(i,this.array)),i}setX(t,i){return this.normalized&&(i=oi(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=ko(i,this.array)),i}setY(t,i){return this.normalized&&(i=oi(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=ko(i,this.array)),i}setZ(t,i){return this.normalized&&(i=oi(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=ko(i,this.array)),i}setW(t,i){return this.normalized&&(i=oi(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=oi(i,this.array),s=oi(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=oi(i,this.array),s=oi(s,this.array),l=oi(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=oi(i,this.array),s=oi(s,this.array),l=oi(l,this.array),c=oi(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Q_&&(t.usage=this.usage),t}}class Sv extends qi{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Mv extends qi{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Gn extends qi{constructor(t,i,s){super(new Float32Array(t),i,s)}}let yM=0;const Ci=new ln,Nh=new An,Nr=new q,xi=new rl,Yo=new rl,Ln=new q;class ui extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=sl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_v(t)?Mv:Sv)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new Me().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,i,s){return Ci.makeTranslation(t,i,s),this.applyMatrix4(Ci),this}scale(t,i,s){return Ci.makeScale(t,i,s),this.applyMatrix4(Ci),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const f=t[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Gn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];xi.setFromBufferAttribute(c),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ol);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const s=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),i)for(let c=0,f=i.length;c<f;c++){const d=i[c];Yo.setFromBufferAttribute(d),this.morphTargetsRelative?(Ln.addVectors(xi.min,Yo.min),xi.expandByPoint(Ln),Ln.addVectors(xi.max,Yo.max),xi.expandByPoint(Ln)):(xi.expandByPoint(Yo.min),xi.expandByPoint(Yo.max))}xi.getCenter(s);let l=0;for(let c=0,f=t.count;c<f;c++)Ln.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(Ln));if(i)for(let c=0,f=i.length;c<f;c++){const d=i[c],g=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Ln.fromBufferAttribute(d,p),g&&(Nr.fromBufferAttribute(t,p),Ln.add(Nr)),l=Math.max(l,s.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qi(new Float32Array(4*s.count),4));const f=this.getAttribute("tangent"),d=[],g=[];for(let j=0;j<s.count;j++)d[j]=new q,g[j]=new q;const p=new q,v=new q,_=new q,y=new xe,S=new xe,E=new xe,A=new q,M=new q;function x(j,U,C){p.fromBufferAttribute(s,j),v.fromBufferAttribute(s,U),_.fromBufferAttribute(s,C),y.fromBufferAttribute(c,j),S.fromBufferAttribute(c,U),E.fromBufferAttribute(c,C),v.sub(p),_.sub(p),S.sub(y),E.sub(y);const V=1/(S.x*E.y-E.x*S.y);isFinite(V)&&(A.copy(v).multiplyScalar(E.y).addScaledVector(_,-S.y).multiplyScalar(V),M.copy(_).multiplyScalar(S.x).addScaledVector(v,-E.x).multiplyScalar(V),d[j].add(A),d[U].add(A),d[C].add(A),g[j].add(M),g[U].add(M),g[C].add(M))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let j=0,U=O.length;j<U;++j){const C=O[j],V=C.start,Y=C.count;for(let lt=V,ft=V+Y;lt<ft;lt+=3)x(t.getX(lt+0),t.getX(lt+1),t.getX(lt+2))}const N=new q,D=new q,z=new q,B=new q;function G(j){z.fromBufferAttribute(l,j),B.copy(z);const U=d[j];N.copy(U),N.sub(z.multiplyScalar(z.dot(U))).normalize(),D.crossVectors(B,U);const V=D.dot(g[j])<0?-1:1;f.setXYZW(j,N.x,N.y,N.z,V)}for(let j=0,U=O.length;j<U;++j){const C=O[j],V=C.start,Y=C.count;for(let lt=V,ft=V+Y;lt<ft;lt+=3)G(t.getX(lt+0)),G(t.getX(lt+1)),G(t.getX(lt+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new qi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new q,c=new q,f=new q,d=new q,g=new q,p=new q,v=new q,_=new q;if(t)for(let y=0,S=t.count;y<S;y+=3){const E=t.getX(y+0),A=t.getX(y+1),M=t.getX(y+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,A),f.fromBufferAttribute(i,M),v.subVectors(f,c),_.subVectors(l,c),v.cross(_),d.fromBufferAttribute(s,E),g.fromBufferAttribute(s,A),p.fromBufferAttribute(s,M),d.add(v),g.add(v),p.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,g.x,g.y,g.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),f.fromBufferAttribute(i,y+2),v.subVectors(f,c),_.subVectors(l,c),v.cross(_),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Ln.fromBufferAttribute(t,i),Ln.normalize(),t.setXYZ(i,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(d,g){const p=d.array,v=d.itemSize,_=d.normalized,y=new p.constructor(g.length*v);let S=0,E=0;for(let A=0,M=g.length;A<M;A++){d.isInterleavedBufferAttribute?S=g[A]*d.data.stride+d.offset:S=g[A]*v;for(let x=0;x<v;x++)y[E++]=p[S++]}return new qi(y,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ui,s=this.index.array,l=this.attributes;for(const d in l){const g=l[d],p=t(g,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const g=[],p=c[d];for(let v=0,_=p.length;v<_;v++){const y=p[v],S=t(y,s);g.push(S)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,g=f.length;d<g;d++){const p=f[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(t[p]=g[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const p=s[g];t.data.attributes[g]=p.toJSON(t.data)}const l={};let c=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],v=[];for(let _=0,y=p.length;_<y;_++){const S=p[_];v.push(S.toJSON(t.data))}v.length>0&&(l[g]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=t.morphAttributes;for(const p in c){const v=[],_=c[p];for(let y=0,S=_.length;y<S;y++)v.push(_[y].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let p=0,v=f.length;p<v;p++){const _=f[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=t.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const f0=new ln,Cs=new eu,Tc=new ol,h0=new q,Ac=new q,Rc=new q,wc=new q,Lh=new q,Cc=new q,d0=new q,Dc=new q;class Hn extends An{constructor(t=new ui,i=new zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){Cc.set(0,0,0);for(let g=0,p=c.length;g<p;g++){const v=d[g],_=c[g];v!==0&&(Lh.fromBufferAttribute(_,t),f?Cc.addScaledVector(Lh,v):Cc.addScaledVector(Lh.sub(i),v))}i.add(Cc)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Tc.copy(s.boundingSphere),Tc.applyMatrix4(c),Cs.copy(t.ray).recast(t.near),!(Tc.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Tc,h0)===null||Cs.origin.distanceToSquared(h0)>(t.far-t.near)**2))&&(f0.copy(c).invert(),Cs.copy(t.ray).applyMatrix4(f0),!(s.boundingBox!==null&&Cs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Cs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,f=this.material,d=c.index,g=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,y=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(f))for(let E=0,A=y.length;E<A;E++){const M=y[E],x=f[M.materialIndex],O=Math.max(M.start,S.start),N=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let D=O,z=N;D<z;D+=3){const B=d.getX(D),G=d.getX(D+1),j=d.getX(D+2);l=Uc(this,x,t,s,p,v,_,B,G,j),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(d.count,S.start+S.count);for(let M=E,x=A;M<x;M+=3){const O=d.getX(M),N=d.getX(M+1),D=d.getX(M+2);l=Uc(this,f,t,s,p,v,_,O,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(f))for(let E=0,A=y.length;E<A;E++){const M=y[E],x=f[M.materialIndex],O=Math.max(M.start,S.start),N=Math.min(g.count,Math.min(M.start+M.count,S.start+S.count));for(let D=O,z=N;D<z;D+=3){const B=D,G=D+1,j=D+2;l=Uc(this,x,t,s,p,v,_,B,G,j),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(g.count,S.start+S.count);for(let M=E,x=A;M<x;M+=3){const O=M,N=M+1,D=M+2;l=Uc(this,f,t,s,p,v,_,O,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function SM(r,t,i,s,l,c,f,d){let g;if(t.side===ci?g=s.intersectTriangle(f,c,l,!0,d):g=s.intersectTriangle(l,c,f,t.side===ls,d),g===null)return null;Dc.copy(d),Dc.applyMatrix4(r.matrixWorld);const p=i.ray.origin.distanceTo(Dc);return p<i.near||p>i.far?null:{distance:p,point:Dc.clone(),object:r}}function Uc(r,t,i,s,l,c,f,d,g,p){r.getVertexPosition(d,Ac),r.getVertexPosition(g,Rc),r.getVertexPosition(p,wc);const v=SM(r,t,i,s,Ac,Rc,wc,d0);if(v){const _=new q;ji.getBarycoord(d0,Ac,Rc,wc,_),l&&(v.uv=ji.getInterpolatedAttribute(l,d,g,p,_,new xe)),c&&(v.uv1=ji.getInterpolatedAttribute(c,d,g,p,_,new xe)),f&&(v.normal=ji.getInterpolatedAttribute(f,d,g,p,_,new q),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:g,c:p,normal:new q,materialIndex:0};ji.getNormal(Ac,Rc,wc,y.normal),v.face=y,v.barycoord=_}return v}class qr extends ui{constructor(t=1,i=1,s=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:f};const d=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const g=[],p=[],v=[],_=[];let y=0,S=0;E("z","y","x",-1,-1,s,i,t,f,c,0),E("z","y","x",1,-1,s,i,-t,f,c,1),E("x","z","y",1,1,t,s,i,l,f,2),E("x","z","y",1,-1,t,s,-i,l,f,3),E("x","y","z",1,-1,t,i,s,l,c,4),E("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(g),this.setAttribute("position",new Gn(p,3)),this.setAttribute("normal",new Gn(v,3)),this.setAttribute("uv",new Gn(_,2));function E(A,M,x,O,N,D,z,B,G,j,U){const C=D/G,V=z/j,Y=D/2,lt=z/2,ft=B/2,ot=G+1,I=j+1;let et=0,Z=0;const Mt=new q;for(let L=0;L<I;L++){const k=L*V-lt;for(let yt=0;yt<ot;yt++){const bt=yt*C-Y;Mt[A]=bt*O,Mt[M]=k*N,Mt[x]=ft,p.push(Mt.x,Mt.y,Mt.z),Mt[A]=0,Mt[M]=0,Mt[x]=B>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),_.push(yt/G),_.push(1-L/j),et+=1}}for(let L=0;L<j;L++)for(let k=0;k<G;k++){const yt=y+k+ot*L,bt=y+k+ot*(L+1),Ut=y+(k+1)+ot*(L+1),Ft=y+(k+1)+ot*L;g.push(yt,bt,Ft),g.push(bt,Ut,Ft),Z+=6}d.addGroup(S,Z,U),S+=Z,y+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Wr(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function $n(r){const t={};for(let i=0;i<r.length;i++){const s=Wr(r[i]);for(const l in s)t[l]=s[l]}return t}function MM(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function Ev(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}const EM={clone:Wr,merge:$n};var bM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class us extends js{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bM,this.fragmentShader=TM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=MM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class bv extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=na,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ns=new q,p0=new xe,m0=new xe;class Si extends bv{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Fd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fd*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,i){return this.getViewBounds(t,p0,m0),i.subVectors(m0,p0)}setViewOffset(t,i,s,l,c,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Wc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const g=f.fullWidth,p=f.fullHeight;c+=f.offsetX*l/g,i-=f.offsetY*s/p,l*=f.width/g,s*=f.height/p}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Lr=-90,Or=1;class AM extends An{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Si(Lr,Or,t,i);l.layers=this.layers,this.add(l);const c=new Si(Lr,Or,t,i);c.layers=this.layers,this.add(c);const f=new Si(Lr,Or,t,i);f.layers=this.layers,this.add(f);const d=new Si(Lr,Or,t,i);d.layers=this.layers,this.add(d);const g=new Si(Lr,Or,t,i);g.layers=this.layers,this.add(g);const p=new Si(Lr,Or,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,f,d,g]=i;for(const p of i)this.remove(p);if(t===na)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(t===Kc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,d,g,p,v]=this.children,_=t.getRenderTarget(),y=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,f),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,g),t.setRenderTarget(s,4,l),t.render(i,p),s.texture.generateMipmaps=A,t.setRenderTarget(s,5,l),t.render(i,v),t.setRenderTarget(_,y,S),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Tv extends ei{constructor(t=[],i=jr,s,l,c,f,d,g,p,v){super(t,i,s,l,c,f,d,g,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class RM extends cs{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new Tv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new qr(5,5,5),c=new us({name:"CubemapFromEquirect",uniforms:Wr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ci,blending:rs});c.uniforms.tEquirect.value=i;const f=new Hn(l,c),d=i.minFilter;return i.minFilter===Fs&&(i.minFilter=ea),new AM(1,10,this).update(t,f),i.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,s,l);t.setRenderTarget(c)}}class On extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wM={type:"move"};class Oh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,f=null;const d=this._targetRay,g=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){f=!0;for(const A of t.hand.values()){const M=i.getJointPose(A,s),x=this._getHandJoint(p,A);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],y=v.position.distanceTo(_.position),S=.02,E=.005;p.inputState.pinching&&y>S+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&y<=S-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else g!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(g.matrix.fromArray(c.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,c.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(c.linearVelocity)):g.hasLinearVelocity=!1,c.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(c.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(wM)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=c!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new On;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}class $d{constructor(t,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new Le(t),this.near=i,this.far=s}clone(){return new $d(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class CM extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sa,this.environmentIntensity=1,this.environmentRotation=new sa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ph=new q,DM=new q,UM=new Me;class is{constructor(t=new q(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Ph.subVectors(s,i).cross(DM.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(Ph),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||UM.getNormalMatrix(t),l=this.coplanarPoint(Ph).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ds=new ol,NM=new xe(.5,.5),Nc=new q;class tp{constructor(t=new is,i=new is,s=new is,l=new is,c=new is,f=new is){this.planes=[t,i,s,l,c,f]}set(t,i,s,l,c,f){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(f),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=na,s=!1){const l=this.planes,c=t.elements,f=c[0],d=c[1],g=c[2],p=c[3],v=c[4],_=c[5],y=c[6],S=c[7],E=c[8],A=c[9],M=c[10],x=c[11],O=c[12],N=c[13],D=c[14],z=c[15];if(l[0].setComponents(p-f,S-v,x-E,z-O).normalize(),l[1].setComponents(p+f,S+v,x+E,z+O).normalize(),l[2].setComponents(p+d,S+_,x+A,z+N).normalize(),l[3].setComponents(p-d,S-_,x-A,z-N).normalize(),s)l[4].setComponents(g,y,M,D).normalize(),l[5].setComponents(p-g,S-y,x-M,z-D).normalize();else if(l[4].setComponents(p-g,S-y,x-M,z-D).normalize(),i===na)l[5].setComponents(p+g,S+y,x+M,z+D).normalize();else if(i===Kc)l[5].setComponents(g,y,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ds.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);const i=NM.distanceTo(t.center);return Ds.radius=.7071067811865476+i,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Nc.x=l.normal.x>0?t.max.x:t.min.x,Nc.y=l.normal.y>0?t.max.y:t.min.y,Nc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Av extends js{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Jc=new q,$c=new q,g0=new ln,Zo=new eu,Lc=new ol,Ih=new q,_0=new q;class LM extends An{constructor(t=new ui,i=new Av){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Jc.fromBufferAttribute(i,l-1),$c.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Jc.distanceTo($c);t.setAttribute("lineDistance",new Gn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Lc.copy(s.boundingSphere),Lc.applyMatrix4(l),Lc.radius+=c,t.ray.intersectsSphere(Lc)===!1)return;g0.copy(l).invert(),Zo.copy(t.ray).applyMatrix4(g0);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=this.isLineSegments?2:1,v=s.index,y=s.attributes.position;if(v!==null){const S=Math.max(0,f.start),E=Math.min(v.count,f.start+f.count);for(let A=S,M=E-1;A<M;A+=p){const x=v.getX(A),O=v.getX(A+1),N=Oc(this,t,Zo,g,x,O,A);N&&i.push(N)}if(this.isLineLoop){const A=v.getX(E-1),M=v.getX(S),x=Oc(this,t,Zo,g,A,M,E-1);x&&i.push(x)}}else{const S=Math.max(0,f.start),E=Math.min(y.count,f.start+f.count);for(let A=S,M=E-1;A<M;A+=p){const x=Oc(this,t,Zo,g,A,A+1,A);x&&i.push(x)}if(this.isLineLoop){const A=Oc(this,t,Zo,g,E-1,S,E-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Oc(r,t,i,s,l,c,f){const d=r.geometry.attributes.position;if(Jc.fromBufferAttribute(d,l),$c.fromBufferAttribute(d,c),i.distanceSqToSegment(Jc,$c,Ih,_0)>s)return;Ih.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(Ih);if(!(p<t.near||p>t.far))return{distance:p,point:_0.clone().applyMatrix4(r.matrixWorld),index:f,face:null,faceIndex:null,barycoord:null,object:r}}class Rv extends js{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const v0=new ln,Hd=new eu,Pc=new ol,Ic=new q;class OM extends An{constructor(t=new ui,i=new Rv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Pc.copy(s.boundingSphere),Pc.applyMatrix4(l),Pc.radius+=c,t.ray.intersectsSphere(Pc)===!1)return;v0.copy(l).invert(),Hd.copy(t.ray).applyMatrix4(v0);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=s.index,_=s.attributes.position;if(p!==null){const y=Math.max(0,f.start),S=Math.min(p.count,f.start+f.count);for(let E=y,A=S;E<A;E++){const M=p.getX(E);Ic.fromBufferAttribute(_,M),x0(Ic,M,g,l,t,i,this)}}else{const y=Math.max(0,f.start),S=Math.min(_.count,f.start+f.count);for(let E=y,A=S;E<A;E++)Ic.fromBufferAttribute(_,E),x0(Ic,E,g,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function x0(r,t,i,s,l,c,f){const d=Hd.distanceSqToPoint(r);if(d<i){const g=new q;Hd.closestPointToPoint(r,g),g.applyMatrix4(s);const p=l.ray.origin.distanceTo(g);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:g,index:t,face:null,faceIndex:null,barycoord:null,object:f})}}class PM extends ei{constructor(t,i,s,l,c,f,d,g,p){super(t,i,s,l,c,f,d,g,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wv extends ei{constructor(t,i,s=Hs,l,c,f,d=Wi,g=Wi,p,v=el,_=1){if(v!==el&&v!==nl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:t,height:i,depth:_};super(y,l,c,f,d,g,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Cv extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class nu extends ui{constructor(t=1,i=1,s=1,l=32,c=1,f=!1,d=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:d,thetaLength:g};const p=this;l=Math.floor(l),c=Math.floor(c);const v=[],_=[],y=[],S=[];let E=0;const A=[],M=s/2;let x=0;O(),f===!1&&(t>0&&N(!0),i>0&&N(!1)),this.setIndex(v),this.setAttribute("position",new Gn(_,3)),this.setAttribute("normal",new Gn(y,3)),this.setAttribute("uv",new Gn(S,2));function O(){const D=new q,z=new q;let B=0;const G=(i-t)/s;for(let j=0;j<=c;j++){const U=[],C=j/c,V=C*(i-t)+t;for(let Y=0;Y<=l;Y++){const lt=Y/l,ft=lt*g+d,ot=Math.sin(ft),I=Math.cos(ft);z.x=V*ot,z.y=-C*s+M,z.z=V*I,_.push(z.x,z.y,z.z),D.set(ot,G,I).normalize(),y.push(D.x,D.y,D.z),S.push(lt,1-C),U.push(E++)}A.push(U)}for(let j=0;j<l;j++)for(let U=0;U<c;U++){const C=A[U][j],V=A[U+1][j],Y=A[U+1][j+1],lt=A[U][j+1];(t>0||U!==0)&&(v.push(C,V,lt),B+=3),(i>0||U!==c-1)&&(v.push(V,Y,lt),B+=3)}p.addGroup(x,B,0),x+=B}function N(D){const z=E,B=new xe,G=new q;let j=0;const U=D===!0?t:i,C=D===!0?1:-1;for(let Y=1;Y<=l;Y++)_.push(0,M*C,0),y.push(0,C,0),S.push(.5,.5),E++;const V=E;for(let Y=0;Y<=l;Y++){const ft=Y/l*g+d,ot=Math.cos(ft),I=Math.sin(ft);G.x=U*I,G.y=M*C,G.z=U*ot,_.push(G.x,G.y,G.z),y.push(0,C,0),B.x=ot*.5+.5,B.y=I*.5*C+.5,S.push(B.x,B.y),E++}for(let Y=0;Y<l;Y++){const lt=z+Y,ft=V+Y;D===!0?v.push(ft,ft+1,lt):v.push(ft+1,ft,lt),j+=3}p.addGroup(x,j,D===!0?1:2),x+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qo extends nu{constructor(t=1,i=1,s=32,l=1,c=!1,f=0,d=Math.PI*2){super(0,t,i,s,l,c,f,d),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:l,openEnded:c,thetaStart:f,thetaLength:d}}static fromJSON(t){return new Qo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ep extends ui{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const c=[],f=[];d(l),p(s),v(),this.setAttribute("position",new Gn(c,3)),this.setAttribute("normal",new Gn(c.slice(),3)),this.setAttribute("uv",new Gn(f,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(O){const N=new q,D=new q,z=new q;for(let B=0;B<i.length;B+=3)S(i[B+0],N),S(i[B+1],D),S(i[B+2],z),g(N,D,z,O)}function g(O,N,D,z){const B=z+1,G=[];for(let j=0;j<=B;j++){G[j]=[];const U=O.clone().lerp(D,j/B),C=N.clone().lerp(D,j/B),V=B-j;for(let Y=0;Y<=V;Y++)Y===0&&j===B?G[j][Y]=U:G[j][Y]=U.clone().lerp(C,Y/V)}for(let j=0;j<B;j++)for(let U=0;U<2*(B-j)-1;U++){const C=Math.floor(U/2);U%2===0?(y(G[j][C+1]),y(G[j+1][C]),y(G[j][C])):(y(G[j][C+1]),y(G[j+1][C+1]),y(G[j+1][C]))}}function p(O){const N=new q;for(let D=0;D<c.length;D+=3)N.x=c[D+0],N.y=c[D+1],N.z=c[D+2],N.normalize().multiplyScalar(O),c[D+0]=N.x,c[D+1]=N.y,c[D+2]=N.z}function v(){const O=new q;for(let N=0;N<c.length;N+=3){O.x=c[N+0],O.y=c[N+1],O.z=c[N+2];const D=M(O)/2/Math.PI+.5,z=x(O)/Math.PI+.5;f.push(D,1-z)}E(),_()}function _(){for(let O=0;O<f.length;O+=6){const N=f[O+0],D=f[O+2],z=f[O+4],B=Math.max(N,D,z),G=Math.min(N,D,z);B>.9&&G<.1&&(N<.2&&(f[O+0]+=1),D<.2&&(f[O+2]+=1),z<.2&&(f[O+4]+=1))}}function y(O){c.push(O.x,O.y,O.z)}function S(O,N){const D=O*3;N.x=t[D+0],N.y=t[D+1],N.z=t[D+2]}function E(){const O=new q,N=new q,D=new q,z=new q,B=new xe,G=new xe,j=new xe;for(let U=0,C=0;U<c.length;U+=9,C+=6){O.set(c[U+0],c[U+1],c[U+2]),N.set(c[U+3],c[U+4],c[U+5]),D.set(c[U+6],c[U+7],c[U+8]),B.set(f[C+0],f[C+1]),G.set(f[C+2],f[C+3]),j.set(f[C+4],f[C+5]),z.copy(O).add(N).add(D).divideScalar(3);const V=M(z);A(B,C+0,O,V),A(G,C+2,N,V),A(j,C+4,D,V)}}function A(O,N,D,z){z<0&&O.x===1&&(f[N]=O.x-1),D.x===0&&D.z===0&&(f[N]=z/2/Math.PI+.5)}function M(O){return Math.atan2(O.z,-O.x)}function x(O){return Math.atan2(-O.y,Math.sqrt(O.x*O.x+O.z*O.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ep(t.vertices,t.indices,t.radius,t.details)}}class IM{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let f=1;f<=t;f++)s=this.getPoint(f/t),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const s=this.getLengths();let l=0;const c=s.length;let f;i?f=i:f=t*s[c-1];let d=0,g=c-1,p;for(;d<=g;)if(l=Math.floor(d+(g-d)/2),p=s[l]-f,p<0)d=l+1;else if(p>0)g=l-1;else{g=l;break}if(l=g,s[l]===f)return l/(c-1);const v=s[l],y=s[l+1]-v,S=(f-v)/y;return(l+S)/(c-1)}getTangent(t,i){let l=t-1e-4,c=t+1e-4;l<0&&(l=0),c>1&&(c=1);const f=this.getPoint(l),d=this.getPoint(c),g=i||(f.isVector2?new xe:new q);return g.copy(d).sub(f).normalize(),g}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i=!1){const s=new q,l=[],c=[],f=[],d=new q,g=new ln;for(let S=0;S<=t;S++){const E=S/t;l[S]=this.getTangentAt(E,new q)}c[0]=new q,f[0]=new q;let p=Number.MAX_VALUE;const v=Math.abs(l[0].x),_=Math.abs(l[0].y),y=Math.abs(l[0].z);v<=p&&(p=v,s.set(1,0,0)),_<=p&&(p=_,s.set(0,1,0)),y<=p&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),f[0].crossVectors(l[0],c[0]);for(let S=1;S<=t;S++){if(c[S]=c[S-1].clone(),f[S]=f[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(we(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(g.makeRotationAxis(d,E))}f[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(we(c[0].dot(c[t]),-1,1));S/=t,l[0].dot(d.crossVectors(c[0],c[t]))>0&&(S=-S);for(let E=1;E<=t;E++)c[E].applyMatrix4(g.makeRotationAxis(l[E],S*E)),f[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:f}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function zM(r,t){const i=1-r;return i*i*t}function BM(r,t){return 2*(1-r)*r*t}function FM(r,t){return r*r*t}function zh(r,t,i,s){return zM(r,t)+BM(r,i)+FM(r,s)}class HM extends IM{constructor(t=new q,i=new q,s=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new q){const s=i,l=this.v0,c=this.v1,f=this.v2;return s.set(zh(t,l.x,c.x,f.x),zh(t,l.y,c.y,f.y),zh(t,l.z,c.z,f.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class np extends ep{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,c,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new np(t.radius,t.detail)}}class ll extends ui{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,f=i/2,d=Math.floor(s),g=Math.floor(l),p=d+1,v=g+1,_=t/d,y=i/g,S=[],E=[],A=[],M=[];for(let x=0;x<v;x++){const O=x*y-f;for(let N=0;N<p;N++){const D=N*_-c;E.push(D,-O,0),A.push(0,0,1),M.push(N/d),M.push(1-x/g)}}for(let x=0;x<g;x++)for(let O=0;O<d;O++){const N=O+p*x,D=O+p*(x+1),z=O+1+p*(x+1),B=O+1+p*x;S.push(N,D,B),S.push(D,z,B)}this.setIndex(S),this.setAttribute("position",new Gn(E,3)),this.setAttribute("normal",new Gn(A,3)),this.setAttribute("uv",new Gn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.width,t.height,t.widthSegments,t.heightSegments)}}class ip extends ui{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,f=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:f,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const g=Math.min(f+d,Math.PI);let p=0;const v=[],_=new q,y=new q,S=[],E=[],A=[],M=[];for(let x=0;x<=s;x++){const O=[],N=x/s;let D=0;x===0&&f===0?D=.5/i:x===s&&g===Math.PI&&(D=-.5/i);for(let z=0;z<=i;z++){const B=z/i;_.x=-t*Math.cos(l+B*c)*Math.sin(f+N*d),_.y=t*Math.cos(f+N*d),_.z=t*Math.sin(l+B*c)*Math.sin(f+N*d),E.push(_.x,_.y,_.z),y.copy(_).normalize(),A.push(y.x,y.y,y.z),M.push(B+D,1-N),O.push(p++)}v.push(O)}for(let x=0;x<s;x++)for(let O=0;O<i;O++){const N=v[x][O+1],D=v[x][O],z=v[x+1][O],B=v[x+1][O+1];(x!==0||f>0)&&S.push(N,D,B),(x!==s-1||g<Math.PI)&&S.push(D,z,B)}this.setIndex(S),this.setAttribute("position",new Gn(E,3)),this.setAttribute("normal",new Gn(A,3)),this.setAttribute("uv",new Gn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ip(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class GM extends js{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mv,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sa,this.combine=Xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class VM extends js{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=XS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jM extends js{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class kM extends Av{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class Dv extends An{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class XM extends Dv{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}const Bh=new ln,y0=new q,S0=new q;class WM{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=aa,this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tp,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;y0.setFromMatrixPosition(t.matrixWorld),i.position.copy(y0),S0.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(S0),i.updateMatrixWorld(),Bh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh,i.coordinateSystem,i.reversedDepth),i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Uv extends bv{constructor(t=-1,i=1,s=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,f=s+t,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,f=c+p*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,f,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class qM extends WM{constructor(){super(new Uv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class YM extends Dv{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new qM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ZM extends Si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class M0{constructor(t=1,i=0,s=0){this.radius=t,this.phi=i,this.theta=s}set(t,i,s){return this.radius=t,this.phi=i,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=we(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,s){return this.radius=Math.sqrt(t*t+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(we(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class KM extends Vs{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function E0(r,t,i,s){const l=QM(s);switch(i){case fv:return r*t;case dv:return r*t/l.components*l.byteLength;case Zd:return r*t/l.components*l.byteLength;case pv:return r*t*2/l.components*l.byteLength;case Kd:return r*t*2/l.components*l.byteLength;case hv:return r*t*3/l.components*l.byteLength;case Xi:return r*t*4/l.components*l.byteLength;case Qd:return r*t*4/l.components*l.byteLength;case Vc:case jc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case kc:case Xc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case hd:case pd:return Math.max(r,16)*Math.max(t,8)/4;case fd:case dd:return Math.max(r,8)*Math.max(t,8)/2;case md:case gd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _d:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case vd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xd:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case yd:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Sd:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Md:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ed:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case bd:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Td:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ad:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Rd:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case wd:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Cd:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Dd:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ud:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Nd:case Ld:case Od:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Pd:case Id:return Math.ceil(r/4)*Math.ceil(t/4)*8;case zd:case Bd:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function QM(r){switch(r){case aa:case ov:return{byteLength:1,components:1};case $o:case lv:case al:return{byteLength:2,components:1};case qd:case Yd:return{byteLength:2,components:4};case Hs:case Wd:case Aa:return{byteLength:4,components:1};case cv:case uv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kd);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nv(){let r=null,t=!1,i=null,s=null;function l(c,f){i(c,f),s=r.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function JM(r){const t=new WeakMap;function i(d,g){const p=d.array,v=d.usage,_=p.byteLength,y=r.createBuffer();r.bindBuffer(g,y),r.bufferData(g,p,v),d.onUploadCallback();let S;if(p instanceof Float32Array)S=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=r.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=r.HALF_FLOAT:S=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=r.SHORT;else if(p instanceof Uint32Array)S=r.UNSIGNED_INT;else if(p instanceof Int32Array)S=r.INT;else if(p instanceof Int8Array)S=r.BYTE;else if(p instanceof Uint8Array)S=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,g,p){const v=g.array,_=g.updateRanges;if(r.bindBuffer(p,d),_.length===0)r.bufferSubData(p,0,v);else{_.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<_.length;S++){const E=_[y],A=_[S];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++y,_[y]=A)}_.length=y+1;for(let S=0,E=_.length;S<E;S++){const A=_[S];r.bufferSubData(p,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=t.get(d);g&&(r.deleteBuffer(g.buffer),t.delete(d))}function f(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=t.get(d);(!v||v.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=t.get(d);if(p===void 0)t.set(d,i(d,g));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,g),p.version=d.version}}return{get:l,remove:c,update:f}}var $M=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,eE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,aE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,lE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_E=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,SE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ME=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,EE=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,TE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,AE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CE="gl_FragColor = linearToOutputTexel( gl_FragColor );",DE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,UE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,NE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,LE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,OE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,IE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,BE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,GE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,VE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,XE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,WE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ZE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,QE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,JE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$E=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ab=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ob=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ub=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_b=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ab=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Db=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ub=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ob=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Pb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ib=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$b=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,s1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,r1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,o1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,d1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,x1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,y1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,E1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,R1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,D1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,U1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Te={alphahash_fragment:$M,alphahash_pars_fragment:tE,alphamap_fragment:eE,alphamap_pars_fragment:nE,alphatest_fragment:iE,alphatest_pars_fragment:aE,aomap_fragment:sE,aomap_pars_fragment:rE,batching_pars_vertex:oE,batching_vertex:lE,begin_vertex:cE,beginnormal_vertex:uE,bsdfs:fE,iridescence_fragment:hE,bumpmap_pars_fragment:dE,clipping_planes_fragment:pE,clipping_planes_pars_fragment:mE,clipping_planes_pars_vertex:gE,clipping_planes_vertex:_E,color_fragment:vE,color_pars_fragment:xE,color_pars_vertex:yE,color_vertex:SE,common:ME,cube_uv_reflection_fragment:EE,defaultnormal_vertex:bE,displacementmap_pars_vertex:TE,displacementmap_vertex:AE,emissivemap_fragment:RE,emissivemap_pars_fragment:wE,colorspace_fragment:CE,colorspace_pars_fragment:DE,envmap_fragment:UE,envmap_common_pars_fragment:NE,envmap_pars_fragment:LE,envmap_pars_vertex:OE,envmap_physical_pars_fragment:XE,envmap_vertex:PE,fog_vertex:IE,fog_pars_vertex:zE,fog_fragment:BE,fog_pars_fragment:FE,gradientmap_pars_fragment:HE,lightmap_pars_fragment:GE,lights_lambert_fragment:VE,lights_lambert_pars_fragment:jE,lights_pars_begin:kE,lights_toon_fragment:WE,lights_toon_pars_fragment:qE,lights_phong_fragment:YE,lights_phong_pars_fragment:ZE,lights_physical_fragment:KE,lights_physical_pars_fragment:QE,lights_fragment_begin:JE,lights_fragment_maps:$E,lights_fragment_end:tb,logdepthbuf_fragment:eb,logdepthbuf_pars_fragment:nb,logdepthbuf_pars_vertex:ib,logdepthbuf_vertex:ab,map_fragment:sb,map_pars_fragment:rb,map_particle_fragment:ob,map_particle_pars_fragment:lb,metalnessmap_fragment:cb,metalnessmap_pars_fragment:ub,morphinstance_vertex:fb,morphcolor_vertex:hb,morphnormal_vertex:db,morphtarget_pars_vertex:pb,morphtarget_vertex:mb,normal_fragment_begin:gb,normal_fragment_maps:_b,normal_pars_fragment:vb,normal_pars_vertex:xb,normal_vertex:yb,normalmap_pars_fragment:Sb,clearcoat_normal_fragment_begin:Mb,clearcoat_normal_fragment_maps:Eb,clearcoat_pars_fragment:bb,iridescence_pars_fragment:Tb,opaque_fragment:Ab,packing:Rb,premultiplied_alpha_fragment:wb,project_vertex:Cb,dithering_fragment:Db,dithering_pars_fragment:Ub,roughnessmap_fragment:Nb,roughnessmap_pars_fragment:Lb,shadowmap_pars_fragment:Ob,shadowmap_pars_vertex:Pb,shadowmap_vertex:Ib,shadowmask_pars_fragment:zb,skinbase_vertex:Bb,skinning_pars_vertex:Fb,skinning_vertex:Hb,skinnormal_vertex:Gb,specularmap_fragment:Vb,specularmap_pars_fragment:jb,tonemapping_fragment:kb,tonemapping_pars_fragment:Xb,transmission_fragment:Wb,transmission_pars_fragment:qb,uv_pars_fragment:Yb,uv_pars_vertex:Zb,uv_vertex:Kb,worldpos_vertex:Qb,background_vert:Jb,background_frag:$b,backgroundCube_vert:t1,backgroundCube_frag:e1,cube_vert:n1,cube_frag:i1,depth_vert:a1,depth_frag:s1,distanceRGBA_vert:r1,distanceRGBA_frag:o1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:u1,linedashed_frag:f1,meshbasic_vert:h1,meshbasic_frag:d1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:_1,meshnormal_vert:v1,meshnormal_frag:x1,meshphong_vert:y1,meshphong_frag:S1,meshphysical_vert:M1,meshphysical_frag:E1,meshtoon_vert:b1,meshtoon_frag:T1,points_vert:A1,points_frag:R1,shadow_vert:w1,shadow_frag:C1,sprite_vert:D1,sprite_frag:U1},Gt={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},ta={basic:{uniforms:$n([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:$n([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Le(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:$n([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:$n([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:$n([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Le(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:$n([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:$n([Gt.points,Gt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:$n([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:$n([Gt.common,Gt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:$n([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:$n([Gt.sprite,Gt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:$n([Gt.common,Gt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:$n([Gt.lights,Gt.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};ta.physical={uniforms:$n([ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};const zc={r:0,b:0,g:0},Us=new sa,N1=new ln;function L1(r,t,i,s,l,c,f){const d=new Le(0);let g=c===!0?0:1,p,v,_=null,y=0,S=null;function E(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?i:t).get(D)),D}function A(N){let D=!1;const z=E(N);z===null?x(d,g):z&&z.isColor&&(x(z,1),D=!0);const B=r.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,f):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,f),(r.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(N,D){const z=E(D);z&&(z.isCubeTexture||z.mapping===tu)?(v===void 0&&(v=new Hn(new qr(1,1,1),new us({name:"BackgroundCubeMaterial",uniforms:Wr(ta.backgroundCube.uniforms),vertexShader:ta.backgroundCube.vertexShader,fragmentShader:ta.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(B,G,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Us.copy(D.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),v.material.uniforms.envMap.value=z,v.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(Us)),v.material.toneMapped=Be.getTransfer(z.colorSpace)!==Ye,(_!==z||y!==z.version||S!==r.toneMapping)&&(v.material.needsUpdate=!0,_=z,y=z.version,S=r.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null)):z&&z.isTexture&&(p===void 0&&(p=new Hn(new ll(2,2),new us({name:"BackgroundMaterial",uniforms:Wr(ta.background.uniforms),vertexShader:ta.background.vertexShader,fragmentShader:ta.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=z,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=Be.getTransfer(z.colorSpace)!==Ye,z.matrixAutoUpdate===!0&&z.updateMatrix(),p.material.uniforms.uvTransform.value.copy(z.matrix),(_!==z||y!==z.version||S!==r.toneMapping)&&(p.material.needsUpdate=!0,_=z,y=z.version,S=r.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function x(N,D){N.getRGB(zc,Ev(r)),s.buffers.color.setClear(zc.r,zc.g,zc.b,D,f)}function O(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),g=D,x(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(N){g=N,x(d,g)},render:A,addToRenderList:M,dispose:O}}function O1(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,f=!1;function d(C,V,Y,lt,ft){let ot=!1;const I=_(lt,Y,V);c!==I&&(c=I,p(c.object)),ot=S(C,lt,Y,ft),ot&&E(C,lt,Y,ft),ft!==null&&t.update(ft,r.ELEMENT_ARRAY_BUFFER),(ot||f)&&(f=!1,D(C,V,Y,lt),ft!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(ft).buffer))}function g(){return r.createVertexArray()}function p(C){return r.bindVertexArray(C)}function v(C){return r.deleteVertexArray(C)}function _(C,V,Y){const lt=Y.wireframe===!0;let ft=s[C.id];ft===void 0&&(ft={},s[C.id]=ft);let ot=ft[V.id];ot===void 0&&(ot={},ft[V.id]=ot);let I=ot[lt];return I===void 0&&(I=y(g()),ot[lt]=I),I}function y(C){const V=[],Y=[],lt=[];for(let ft=0;ft<i;ft++)V[ft]=0,Y[ft]=0,lt[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Y,attributeDivisors:lt,object:C,attributes:{},index:null}}function S(C,V,Y,lt){const ft=c.attributes,ot=V.attributes;let I=0;const et=Y.getAttributes();for(const Z in et)if(et[Z].location>=0){const L=ft[Z];let k=ot[Z];if(k===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),L===void 0||L.attribute!==k||k&&L.data!==k.data)return!0;I++}return c.attributesNum!==I||c.index!==lt}function E(C,V,Y,lt){const ft={},ot=V.attributes;let I=0;const et=Y.getAttributes();for(const Z in et)if(et[Z].location>=0){let L=ot[Z];L===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(L=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(L=C.instanceColor));const k={};k.attribute=L,L&&L.data&&(k.data=L.data),ft[Z]=k,I++}c.attributes=ft,c.attributesNum=I,c.index=lt}function A(){const C=c.newAttributes;for(let V=0,Y=C.length;V<Y;V++)C[V]=0}function M(C){x(C,0)}function x(C,V){const Y=c.newAttributes,lt=c.enabledAttributes,ft=c.attributeDivisors;Y[C]=1,lt[C]===0&&(r.enableVertexAttribArray(C),lt[C]=1),ft[C]!==V&&(r.vertexAttribDivisor(C,V),ft[C]=V)}function O(){const C=c.newAttributes,V=c.enabledAttributes;for(let Y=0,lt=V.length;Y<lt;Y++)V[Y]!==C[Y]&&(r.disableVertexAttribArray(Y),V[Y]=0)}function N(C,V,Y,lt,ft,ot,I){I===!0?r.vertexAttribIPointer(C,V,Y,ft,ot):r.vertexAttribPointer(C,V,Y,lt,ft,ot)}function D(C,V,Y,lt){A();const ft=lt.attributes,ot=Y.getAttributes(),I=V.defaultAttributeValues;for(const et in ot){const Z=ot[et];if(Z.location>=0){let Mt=ft[et];if(Mt===void 0&&(et==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),et==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),Mt!==void 0){const L=Mt.normalized,k=Mt.itemSize,yt=t.get(Mt);if(yt===void 0)continue;const bt=yt.buffer,Ut=yt.type,Ft=yt.bytesPerElement,$=Ut===r.INT||Ut===r.UNSIGNED_INT||Mt.gpuType===Wd;if(Mt.isInterleavedBufferAttribute){const St=Mt.data,wt=St.stride,Qt=Mt.offset;if(St.isInstancedInterleavedBuffer){for(let Jt=0;Jt<Z.locationSize;Jt++)x(Z.location+Jt,St.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Jt=0;Jt<Z.locationSize;Jt++)M(Z.location+Jt);r.bindBuffer(r.ARRAY_BUFFER,bt);for(let Jt=0;Jt<Z.locationSize;Jt++)N(Z.location+Jt,k/Z.locationSize,Ut,L,wt*Ft,(Qt+k/Z.locationSize*Jt)*Ft,$)}else{if(Mt.isInstancedBufferAttribute){for(let St=0;St<Z.locationSize;St++)x(Z.location+St,Mt.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let St=0;St<Z.locationSize;St++)M(Z.location+St);r.bindBuffer(r.ARRAY_BUFFER,bt);for(let St=0;St<Z.locationSize;St++)N(Z.location+St,k/Z.locationSize,Ut,L,k*Ft,k/Z.locationSize*St*Ft,$)}}else if(I!==void 0){const L=I[et];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv(Z.location,L);break;case 3:r.vertexAttrib3fv(Z.location,L);break;case 4:r.vertexAttrib4fv(Z.location,L);break;default:r.vertexAttrib1fv(Z.location,L)}}}}O()}function z(){j();for(const C in s){const V=s[C];for(const Y in V){const lt=V[Y];for(const ft in lt)v(lt[ft].object),delete lt[ft];delete V[Y]}delete s[C]}}function B(C){if(s[C.id]===void 0)return;const V=s[C.id];for(const Y in V){const lt=V[Y];for(const ft in lt)v(lt[ft].object),delete lt[ft];delete V[Y]}delete s[C.id]}function G(C){for(const V in s){const Y=s[V];if(Y[C.id]===void 0)continue;const lt=Y[C.id];for(const ft in lt)v(lt[ft].object),delete lt[ft];delete Y[C.id]}}function j(){U(),f=!0,c!==l&&(c=l,p(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:j,resetDefaultState:U,dispose:z,releaseStatesOfGeometry:B,releaseStatesOfProgram:G,initAttributes:A,enableAttribute:M,disableUnusedAttributes:O}}function P1(r,t,i){let s;function l(p){s=p}function c(p,v){r.drawArrays(s,p,v),i.update(v,s,1)}function f(p,v,_){_!==0&&(r.drawArraysInstanced(s,p,v,_),i.update(v,s,_))}function d(p,v,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,v,0,_);let S=0;for(let E=0;E<_;E++)S+=v[E];i.update(S,s,1)}function g(p,v,_,y){if(_===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<p.length;E++)f(p[E],v[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(s,p,0,v,0,y,0,_);let E=0;for(let A=0;A<_;A++)E+=v[A]*y[A];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function I1(r,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const G=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(G){return!(G!==Xi&&s.convert(G)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(G){const j=G===al&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(G!==aa&&s.convert(G)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==Aa&&!j)}function g(G){if(G==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=g(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),O=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),N=r.getParameter(r.MAX_VARYING_VECTORS),D=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),z=E>0,B=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:g,textureFormatReadable:f,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:O,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:z,maxSamples:B}}function z1(r){const t=this;let i=null,s=0,l=!1,c=!1;const f=new is,d=new Me,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const S=_.length!==0||y||s!==0||l;return l=y,s=_.length,S},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){i=v(_,y,0)},this.setState=function(_,y,S){const E=_.clippingPlanes,A=_.clipIntersection,M=_.clipShadows,x=r.get(_);if(!l||E===null||E.length===0||c&&!M)c?v(null):p();else{const O=c?0:s,N=O*4;let D=x.clippingState||null;g.value=D,D=v(E,y,N,S);for(let z=0;z!==N;++z)D[z]=i[z];x.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=O}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(_,y,S,E){const A=_!==null?_.length:0;let M=null;if(A!==0){if(M=g.value,E!==!0||M===null){const x=S+A*4,O=y.matrixWorldInverse;d.getNormalMatrix(O),(M===null||M.length<x)&&(M=new Float32Array(x));for(let N=0,D=S;N!==A;++N,D+=4)f.copy(_[N]).applyMatrix4(O,d),f.normal.toArray(M,D),M[D+3]=f.constant}g.value=M,g.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,M}}function B1(r){let t=new WeakMap;function i(f,d){return d===od?f.mapping=jr:d===ld&&(f.mapping=kr),f}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===od||d===ld)if(t.has(f)){const g=t.get(f).texture;return i(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const p=new RM(g.height);return p.fromEquirectangularTexture(r,f),t.set(f,p),f.addEventListener("dispose",l),i(p.texture,f.mapping)}else return null}}return f}function l(f){const d=f.target;d.removeEventListener("dispose",l);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}const Br=4,b0=[.125,.215,.35,.446,.526,.582],Is=20,Fh=new Uv,T0=new Le;let Hh=null,Gh=0,Vh=0,jh=!1;const Ls=(1+Math.sqrt(5))/2,Pr=1/Ls,A0=[new q(-Ls,Pr,0),new q(Ls,Pr,0),new q(-Pr,0,Ls),new q(Pr,0,Ls),new q(0,Ls,-Pr),new q(0,Ls,Pr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],F1=new q;class R0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100,c={}){const{size:f=256,position:d=F1}=c;Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(t,s,l,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hh,Gh,Vh),this._renderer.xr.enabled=jh,t.scissorTest=!1,Bc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===jr||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ea,minFilter:ea,generateMipmaps:!1,type:al,format:Xi,colorSpace:Xr,depthBuffer:!1},l=w0(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=w0(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H1(c)),this._blurMaterial=G1(c,t,i)}return l}_compileMaterial(t){const i=new Hn(this._lodPlanes[0],t);this._renderer.compile(i,Fh)}_sceneToCubeUV(t,i,s,l,c){const g=new Si(90,1,i,s),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,y=_.autoClear,S=_.toneMapping;_.getClearColor(T0),_.toneMapping=os,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(l),_.clearDepth(),_.setRenderTarget(null));const A=new zr({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),M=new Hn(new qr,A);let x=!1;const O=t.background;O?O.isColor&&(A.color.copy(O),t.background=null,x=!0):(A.color.copy(T0),x=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(g.up.set(0,p[N],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x+v[N],c.y,c.z)):D===1?(g.up.set(0,0,p[N]),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y+v[N],c.z)):(g.up.set(0,p[N],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y,c.z+v[N]));const z=this._cubeSize;Bc(l,D*z,N>2?z:0,z,z),_.setRenderTarget(l),x&&_.render(M,g),_.render(t,g)}M.geometry.dispose(),M.material.dispose(),_.toneMapping=S,_.autoClear=y,t.background=O}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===jr||t.mapping===kr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=D0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=C0());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new Hn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const g=this._cubeSize;Bc(i,0,0,3*g,2*g),s.setRenderTarget(i),s.render(f,Fh)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=A0[(l-c-1)%A0.length];this._blur(t,c-1,c,f,d)}i.autoClear=s}_blur(t,i,s,l,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,s,l,"latitudinal",c),this._halfBlur(f,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,f,d){const g=this._renderer,p=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new Hn(this._lodPlanes[l],p),y=p.uniforms,S=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Is-1),A=c/E,M=isFinite(c)?1+Math.floor(v*A):Is;M>Is&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Is}`);const x=[];let O=0;for(let G=0;G<Is;++G){const j=G/A,U=Math.exp(-j*j/2);x.push(U),G===0?O+=U:G<M&&(O+=2*U)}for(let G=0;G<x.length;G++)x[G]=x[G]/O;y.envMap.value=t.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=f==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:N}=this;y.dTheta.value=E,y.mipInt.value=N-s;const D=this._sizeLods[l],z=3*D*(l>N-Br?l-N+Br:0),B=4*(this._cubeSize-D);Bc(i,z,B,3*D,2*D),g.setRenderTarget(i),g.render(_,Fh)}}function H1(r){const t=[],i=[],s=[];let l=r;const c=r-Br+1+b0.length;for(let f=0;f<c;f++){const d=Math.pow(2,l);i.push(d);let g=1/d;f>r-Br?g=b0[f-r+Br-1]:f===0&&(g=0),s.push(g);const p=1/(d-2),v=-p,_=1+p,y=[v,v,_,v,_,_,v,v,_,_,v,_],S=6,E=6,A=3,M=2,x=1,O=new Float32Array(A*E*S),N=new Float32Array(M*E*S),D=new Float32Array(x*E*S);for(let B=0;B<S;B++){const G=B%3*2/3-1,j=B>2?0:-1,U=[G,j,0,G+2/3,j,0,G+2/3,j+1,0,G,j,0,G+2/3,j+1,0,G,j+1,0];O.set(U,A*E*B),N.set(y,M*E*B);const C=[B,B,B,B,B,B];D.set(C,x*E*B)}const z=new ui;z.setAttribute("position",new qi(O,A)),z.setAttribute("uv",new qi(N,M)),z.setAttribute("faceIndex",new qi(D,x)),t.push(z),l>Br&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function w0(r,t,i){const s=new cs(r,t,i);return s.texture.mapping=tu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Bc(r,t,i,s,l){r.viewport.set(t,i,s,l),r.scissor.set(t,i,s,l)}function G1(r,t,i){const s=new Float32Array(Is),l=new q(0,1,0);return new us({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function C0(){return new us({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function D0(){return new us({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function ap(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function V1(r){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const g=d.mapping,p=g===od||g===ld,v=g===jr||g===kr;if(p||v){let _=t.get(d);const y=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new R0(r)),_=p?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{const S=d.image;return p&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new R0(r)),_=p?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",c),_.texture):null}}}return d}function l(d){let g=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&g++;return g===p}function c(d){const g=d.target;g.removeEventListener("dispose",c);const p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function j1(r){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&il("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function k1(r,t,i,s){const l={},c=new WeakMap;function f(_){const y=_.target;y.index!==null&&t.remove(y.index);for(const E in y.attributes)t.remove(y.attributes[E]);y.removeEventListener("dispose",f),delete l[y.id];const S=c.get(y);S&&(t.remove(S),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(_,y){return l[y.id]===!0||(y.addEventListener("dispose",f),l[y.id]=!0,i.memory.geometries++),y}function g(_){const y=_.attributes;for(const S in y)t.update(y[S],r.ARRAY_BUFFER)}function p(_){const y=[],S=_.index,E=_.attributes.position;let A=0;if(S!==null){const O=S.array;A=S.version;for(let N=0,D=O.length;N<D;N+=3){const z=O[N+0],B=O[N+1],G=O[N+2];y.push(z,B,B,G,G,z)}}else if(E!==void 0){const O=E.array;A=E.version;for(let N=0,D=O.length/3-1;N<D;N+=3){const z=N+0,B=N+1,G=N+2;y.push(z,B,B,G,G,z)}}else return;const M=new(_v(y)?Mv:Sv)(y,1);M.version=A;const x=c.get(_);x&&t.remove(x),c.set(_,M)}function v(_){const y=c.get(_);if(y){const S=_.index;S!==null&&y.version<S.version&&p(_)}else p(_);return c.get(_)}return{get:d,update:g,getWireframeAttribute:v}}function X1(r,t,i){let s;function l(y){s=y}let c,f;function d(y){c=y.type,f=y.bytesPerElement}function g(y,S){r.drawElements(s,S,c,y*f),i.update(S,s,1)}function p(y,S,E){E!==0&&(r.drawElementsInstanced(s,S,c,y*f,E),i.update(S,s,E))}function v(y,S,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,y,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];i.update(M,s,1)}function _(y,S,E,A){if(E===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)p(y[x]/f,S[x],A[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,c,y,0,A,0,E);let x=0;for(let O=0;O<E;O++)x+=S[O]*A[O];i.update(x,s,1)}}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function W1(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,f,d){switch(i.calls++,f){case r.TRIANGLES:i.triangles+=d*(c/3);break;case r.LINES:i.lines+=d*(c/2);break;case r.LINE_STRIP:i.lines+=d*(c-1);break;case r.LINE_LOOP:i.lines+=d*c;break;case r.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function q1(r,t,i){const s=new WeakMap,l=new mn;function c(f,d,g){const p=f.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let y=s.get(d);if(y===void 0||y.count!==_){let U=function(){G.dispose(),s.delete(d),d.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();const S=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,A=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],x=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let N=0;S===!0&&(N=1),E===!0&&(N=2),A===!0&&(N=3);let D=d.attributes.position.count*N,z=1;D>t.maxTextureSize&&(z=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const B=new Float32Array(D*z*4*_),G=new vv(B,D,z,_);G.type=Aa,G.needsUpdate=!0;const j=N*4;for(let C=0;C<_;C++){const V=M[C],Y=x[C],lt=O[C],ft=D*z*4*C;for(let ot=0;ot<V.count;ot++){const I=ot*j;S===!0&&(l.fromBufferAttribute(V,ot),B[ft+I+0]=l.x,B[ft+I+1]=l.y,B[ft+I+2]=l.z,B[ft+I+3]=0),E===!0&&(l.fromBufferAttribute(Y,ot),B[ft+I+4]=l.x,B[ft+I+5]=l.y,B[ft+I+6]=l.z,B[ft+I+7]=0),A===!0&&(l.fromBufferAttribute(lt,ot),B[ft+I+8]=l.x,B[ft+I+9]=l.y,B[ft+I+10]=l.z,B[ft+I+11]=lt.itemSize===4?l.w:1)}}y={count:_,texture:G,size:new xe(D,z)},s.set(d,y),d.addEventListener("dispose",U)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)g.getUniforms().setValue(r,"morphTexture",f.morphTexture,i);else{let S=0;for(let A=0;A<p.length;A++)S+=p[A];const E=d.morphTargetsRelative?1:1-S;g.getUniforms().setValue(r,"morphTargetBaseInfluence",E),g.getUniforms().setValue(r,"morphTargetInfluences",p)}g.getUniforms().setValue(r,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(r,"morphTargetsTextureSize",y.size)}return{update:c}}function Y1(r,t,i,s){let l=new WeakMap;function c(g){const p=s.render.frame,v=g.geometry,_=t.get(g,v);if(l.get(_)!==p&&(t.update(_),l.set(_,p)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),l.get(g)!==p&&(i.update(g.instanceMatrix,r.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,r.ARRAY_BUFFER),l.set(g,p))),g.isSkinnedMesh){const y=g.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return _}function f(){l=new WeakMap}function d(g){const p=g.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:f}}const Lv=new ei,U0=new wv(1,1),Ov=new vv,Pv=new uM,Iv=new Tv,N0=[],L0=[],O0=new Float32Array(16),P0=new Float32Array(9),I0=new Float32Array(4);function Yr(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let c=N0[l];if(c===void 0&&(c=new Float32Array(l),N0[l]=c),t!==0){s.toArray(c,0);for(let f=1,d=0;f!==t;++f)d+=i,r[f].toArray(c,d)}return c}function Rn(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function wn(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function iu(r,t){let i=L0[t];i===void 0&&(i=new Int32Array(t),L0[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function Z1(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function K1(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Rn(i,t))return;r.uniform2fv(this.addr,t),wn(i,t)}}function Q1(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Rn(i,t))return;r.uniform3fv(this.addr,t),wn(i,t)}}function J1(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Rn(i,t))return;r.uniform4fv(this.addr,t),wn(i,t)}}function $1(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Rn(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),wn(i,t)}else{if(Rn(i,s))return;I0.set(s),r.uniformMatrix2fv(this.addr,!1,I0),wn(i,s)}}function tT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Rn(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),wn(i,t)}else{if(Rn(i,s))return;P0.set(s),r.uniformMatrix3fv(this.addr,!1,P0),wn(i,s)}}function eT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Rn(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),wn(i,t)}else{if(Rn(i,s))return;O0.set(s),r.uniformMatrix4fv(this.addr,!1,O0),wn(i,s)}}function nT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function iT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Rn(i,t))return;r.uniform2iv(this.addr,t),wn(i,t)}}function aT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Rn(i,t))return;r.uniform3iv(this.addr,t),wn(i,t)}}function sT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Rn(i,t))return;r.uniform4iv(this.addr,t),wn(i,t)}}function rT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function oT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Rn(i,t))return;r.uniform2uiv(this.addr,t),wn(i,t)}}function lT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Rn(i,t))return;r.uniform3uiv(this.addr,t),wn(i,t)}}function cT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Rn(i,t))return;r.uniform4uiv(this.addr,t),wn(i,t)}}function uT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(U0.compareFunction=gv,c=U0):c=Lv,i.setTexture2D(t||c,l)}function fT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||Pv,l)}function hT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||Iv,l)}function dT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||Ov,l)}function pT(r){switch(r){case 5126:return Z1;case 35664:return K1;case 35665:return Q1;case 35666:return J1;case 35674:return $1;case 35675:return tT;case 35676:return eT;case 5124:case 35670:return nT;case 35667:case 35671:return iT;case 35668:case 35672:return aT;case 35669:case 35673:return sT;case 5125:return rT;case 36294:return oT;case 36295:return lT;case 36296:return cT;case 35678:case 36198:case 36298:case 36306:case 35682:return uT;case 35679:case 36299:case 36307:return fT;case 35680:case 36300:case 36308:case 36293:return hT;case 36289:case 36303:case 36311:case 36292:return dT}}function mT(r,t){r.uniform1fv(this.addr,t)}function gT(r,t){const i=Yr(t,this.size,2);r.uniform2fv(this.addr,i)}function _T(r,t){const i=Yr(t,this.size,3);r.uniform3fv(this.addr,i)}function vT(r,t){const i=Yr(t,this.size,4);r.uniform4fv(this.addr,i)}function xT(r,t){const i=Yr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function yT(r,t){const i=Yr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function ST(r,t){const i=Yr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function MT(r,t){r.uniform1iv(this.addr,t)}function ET(r,t){r.uniform2iv(this.addr,t)}function bT(r,t){r.uniform3iv(this.addr,t)}function TT(r,t){r.uniform4iv(this.addr,t)}function AT(r,t){r.uniform1uiv(this.addr,t)}function RT(r,t){r.uniform2uiv(this.addr,t)}function wT(r,t){r.uniform3uiv(this.addr,t)}function CT(r,t){r.uniform4uiv(this.addr,t)}function DT(r,t,i){const s=this.cache,l=t.length,c=iu(i,l);Rn(s,c)||(r.uniform1iv(this.addr,c),wn(s,c));for(let f=0;f!==l;++f)i.setTexture2D(t[f]||Lv,c[f])}function UT(r,t,i){const s=this.cache,l=t.length,c=iu(i,l);Rn(s,c)||(r.uniform1iv(this.addr,c),wn(s,c));for(let f=0;f!==l;++f)i.setTexture3D(t[f]||Pv,c[f])}function NT(r,t,i){const s=this.cache,l=t.length,c=iu(i,l);Rn(s,c)||(r.uniform1iv(this.addr,c),wn(s,c));for(let f=0;f!==l;++f)i.setTextureCube(t[f]||Iv,c[f])}function LT(r,t,i){const s=this.cache,l=t.length,c=iu(i,l);Rn(s,c)||(r.uniform1iv(this.addr,c),wn(s,c));for(let f=0;f!==l;++f)i.setTexture2DArray(t[f]||Ov,c[f])}function OT(r){switch(r){case 5126:return mT;case 35664:return gT;case 35665:return _T;case 35666:return vT;case 35674:return xT;case 35675:return yT;case 35676:return ST;case 5124:case 35670:return MT;case 35667:case 35671:return ET;case 35668:case 35672:return bT;case 35669:case 35673:return TT;case 5125:return AT;case 36294:return RT;case 36295:return wT;case 36296:return CT;case 35678:case 36198:case 36298:case 36306:case 35682:return DT;case 35679:case 36299:case 36307:return UT;case 35680:case 36300:case 36308:case 36293:return NT;case 36289:case 36303:case 36311:case 36292:return LT}}class PT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=pT(i.type)}}class IT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=OT(i.type)}}class zT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const kh=/(\w+)(\])?(\[|\.)?/g;function z0(r,t){r.seq.push(t),r.map[t.id]=t}function BT(r,t,i){const s=r.name,l=s.length;for(kh.lastIndex=0;;){const c=kh.exec(s),f=kh.lastIndex;let d=c[1];const g=c[2]==="]",p=c[3];if(g&&(d=d|0),p===void 0||p==="["&&f+2===l){z0(i,p===void 0?new PT(d,r,t):new IT(d,r,t));break}else{let _=i.map[d];_===void 0&&(_=new zT(d),z0(i,_)),i=_}}}class qc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),f=t.getUniformLocation(i,c.name);BT(c,f,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,f=i.length;c!==f;++c){const d=i[c],g=s[d.id];g.needsUpdate!==!1&&d.setValue(t,g.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const f=t[l];f.id in i&&s.push(f)}return s}}function B0(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const FT=37297;let HT=0;function GT(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let f=l;f<c;f++){const d=f+1;s.push(`${d===t?">":" "} ${d}: ${i[f]}`)}return s.join(`
`)}const F0=new Me;function VT(r){Be._getMatrix(F0,Be.workingColorSpace,r);const t=`mat3( ${F0.elements.map(i=>i.toFixed(4))} )`;switch(Be.getTransfer(r)){case Zc:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function H0(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),c=(r.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const d=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+GT(r.getShaderSource(t),d)}else return c}function jT(r,t){const i=VT(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function kT(r,t){let i;switch(t){case zS:i="Linear";break;case BS:i="Reinhard";break;case FS:i="Cineon";break;case HS:i="ACESFilmic";break;case VS:i="AgX";break;case jS:i="Neutral";break;case GS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Fc=new q;function XT(){Be.getLuminanceCoefficients(Fc);const r=Fc.x.toFixed(4),t=Fc.y.toFixed(4),i=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function qT(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function YT(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(t,l),f=c.name;let d=1;c.type===r.FLOAT_MAT2&&(d=2),c.type===r.FLOAT_MAT3&&(d=3),c.type===r.FLOAT_MAT4&&(d=4),i[f]={type:c.type,location:r.getAttribLocation(t,f),locationSize:d}}return i}function Ko(r){return r!==""}function G0(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function V0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ZT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(r){return r.replace(ZT,QT)}const KT=new Map;function QT(r,t){let i=Te[t];if(i===void 0){const s=KT.get(t);if(s!==void 0)i=Te[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Gd(i)}const JT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j0(r){return r.replace(JT,$T)}function $T(r,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function k0(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function tA(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===av?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===sv?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ta&&(t="SHADOWMAP_TYPE_VSM"),t}function eA(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case jr:case kr:t="ENVMAP_TYPE_CUBE";break;case tu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nA(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case kr:t="ENVMAP_MODE_REFRACTION";break}return t}function iA(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Xd:t="ENVMAP_BLENDING_MULTIPLY";break;case PS:t="ENVMAP_BLENDING_MIX";break;case IS:t="ENVMAP_BLENDING_ADD";break}return t}function aA(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function sA(r,t,i,s){const l=r.getContext(),c=i.defines;let f=i.vertexShader,d=i.fragmentShader;const g=tA(i),p=eA(i),v=nA(i),_=iA(i),y=aA(i),S=WT(i),E=qT(c),A=l.createProgram();let M,x,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ko).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ko).join(`
`),x.length>0&&(x+=`
`)):(M=[k0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),x=[k0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==os?"#define TONE_MAPPING":"",i.toneMapping!==os?Te.tonemapping_pars_fragment:"",i.toneMapping!==os?kT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,jT("linearToOutputTexel",i.outputColorSpace),XT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ko).join(`
`)),f=Gd(f),f=G0(f,i),f=V0(f,i),d=Gd(d),d=G0(d,i),d=V0(d,i),f=j0(f),d=j0(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===J_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===J_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const N=O+M+f,D=O+x+d,z=B0(l,l.VERTEX_SHADER,N),B=B0(l,l.FRAGMENT_SHADER,D);l.attachShader(A,z),l.attachShader(A,B),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function G(V){if(r.debug.checkShaderErrors){const Y=l.getProgramInfoLog(A)||"",lt=l.getShaderInfoLog(z)||"",ft=l.getShaderInfoLog(B)||"",ot=Y.trim(),I=lt.trim(),et=ft.trim();let Z=!0,Mt=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,A,z,B);else{const L=H0(l,z,"vertex"),k=H0(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ot+`
`+L+`
`+k)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(I===""||et==="")&&(Mt=!1);Mt&&(V.diagnostics={runnable:Z,programLog:ot,vertexShader:{log:I,prefix:M},fragmentShader:{log:et,prefix:x}})}l.deleteShader(z),l.deleteShader(B),j=new qc(l,A),U=YT(l,A)}let j;this.getUniforms=function(){return j===void 0&&G(this),j};let U;this.getAttributes=function(){return U===void 0&&G(this),U};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(A,FT)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=HT++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=z,this.fragmentShader=B,this}let rA=0;class oA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),f=this._getShaderCacheForMaterial(t);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new lA(t),i.set(t,s)),s}}class lA{constructor(t){this.id=rA++,this.code=t,this.usedTimes=0}}function cA(r,t,i,s,l,c,f){const d=new xv,g=new oA,p=new Set,v=[],_=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(U){return p.add(U),U===0?"uv":`uv${U}`}function M(U,C,V,Y,lt){const ft=Y.fog,ot=lt.geometry,I=U.isMeshStandardMaterial?Y.environment:null,et=(U.isMeshStandardMaterial?i:t).get(U.envMap||I),Z=et&&et.mapping===tu?et.image.height:null,Mt=E[U.type];U.precision!==null&&(S=l.getMaxPrecision(U.precision),S!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",S,"instead."));const L=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,k=L!==void 0?L.length:0;let yt=0;ot.morphAttributes.position!==void 0&&(yt=1),ot.morphAttributes.normal!==void 0&&(yt=2),ot.morphAttributes.color!==void 0&&(yt=3);let bt,Ut,Ft,$;if(Mt){const dt=ta[Mt];bt=dt.vertexShader,Ut=dt.fragmentShader}else bt=U.vertexShader,Ut=U.fragmentShader,g.update(U),Ft=g.getVertexShaderID(U),$=g.getFragmentShaderID(U);const St=r.getRenderTarget(),wt=r.state.buffers.depth.getReversed(),Qt=lt.isInstancedMesh===!0,Jt=lt.isBatchedMesh===!0,pt=!!U.map,ce=!!U.matcap,F=!!et,Oe=!!U.aoMap,oe=!!U.lightMap,se=!!U.bumpMap,zt=!!U.normalMap,Ge=!!U.displacementMap,Kt=!!U.emissiveMap,_e=!!U.metalnessMap,$e=!!U.roughnessMap,tn=U.anisotropy>0,P=U.clearcoat>0,T=U.dispersion>0,at=U.iridescence>0,mt=U.sheen>0,_t=U.transmission>0,ht=tn&&!!U.anisotropyMap,jt=P&&!!U.clearcoatMap,Lt=P&&!!U.clearcoatNormalMap,kt=P&&!!U.clearcoatRoughnessMap,qt=at&&!!U.iridescenceMap,At=at&&!!U.iridescenceThicknessMap,Ot=mt&&!!U.sheenColorMap,ne=mt&&!!U.sheenRoughnessMap,Yt=!!U.specularMap,Pt=!!U.specularColorMap,ye=!!U.specularIntensityMap,W=_t&&!!U.transmissionMap,Ct=_t&&!!U.thicknessMap,Nt=!!U.gradientMap,Xt=!!U.alphaMap,Rt=U.alphaTest>0,vt=!!U.alphaHash,$t=!!U.extensions;let de=os;U.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(de=r.toneMapping);const nt={shaderID:Mt,shaderType:U.type,shaderName:U.name,vertexShader:bt,fragmentShader:Ut,defines:U.defines,customVertexShaderID:Ft,customFragmentShaderID:$,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:S,batching:Jt,batchingColor:Jt&&lt._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&lt.instanceColor!==null,instancingMorph:Qt&&lt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:St===null?r.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Xr,alphaToCoverage:!!U.alphaToCoverage,map:pt,matcap:ce,envMap:F,envMapMode:F&&et.mapping,envMapCubeUVHeight:Z,aoMap:Oe,lightMap:oe,bumpMap:se,normalMap:zt,displacementMap:y&&Ge,emissiveMap:Kt,normalMapObjectSpace:zt&&U.normalMapType===qS,normalMapTangentSpace:zt&&U.normalMapType===mv,metalnessMap:_e,roughnessMap:$e,anisotropy:tn,anisotropyMap:ht,clearcoat:P,clearcoatMap:jt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:kt,dispersion:T,iridescence:at,iridescenceMap:qt,iridescenceThicknessMap:At,sheen:mt,sheenColorMap:Ot,sheenRoughnessMap:ne,specularMap:Yt,specularColorMap:Pt,specularIntensityMap:ye,transmission:_t,transmissionMap:W,thicknessMap:Ct,gradientMap:Nt,opaque:U.transparent===!1&&U.blending===Hr&&U.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Rt,alphaHash:vt,combine:U.combine,mapUv:pt&&A(U.map.channel),aoMapUv:Oe&&A(U.aoMap.channel),lightMapUv:oe&&A(U.lightMap.channel),bumpMapUv:se&&A(U.bumpMap.channel),normalMapUv:zt&&A(U.normalMap.channel),displacementMapUv:Ge&&A(U.displacementMap.channel),emissiveMapUv:Kt&&A(U.emissiveMap.channel),metalnessMapUv:_e&&A(U.metalnessMap.channel),roughnessMapUv:$e&&A(U.roughnessMap.channel),anisotropyMapUv:ht&&A(U.anisotropyMap.channel),clearcoatMapUv:jt&&A(U.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&A(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&A(U.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&A(U.iridescenceMap.channel),iridescenceThicknessMapUv:At&&A(U.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&A(U.sheenColorMap.channel),sheenRoughnessMapUv:ne&&A(U.sheenRoughnessMap.channel),specularMapUv:Yt&&A(U.specularMap.channel),specularColorMapUv:Pt&&A(U.specularColorMap.channel),specularIntensityMapUv:ye&&A(U.specularIntensityMap.channel),transmissionMapUv:W&&A(U.transmissionMap.channel),thicknessMapUv:Ct&&A(U.thicknessMap.channel),alphaMapUv:Xt&&A(U.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(zt||tn),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!ot.attributes.uv&&(pt||Xt),fog:!!ft,useFog:U.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:U.flatShading===!0&&U.wireframe===!1,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:wt,skinning:lt.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:yt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:U.dithering,shadowMapEnabled:r.shadowMap.enabled&&V.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:pt&&U.map.isVideoTexture===!0&&Be.getTransfer(U.map.colorSpace)===Ye,decodeVideoTextureEmissive:Kt&&U.emissiveMap.isVideoTexture===!0&&Be.getTransfer(U.emissiveMap.colorSpace)===Ye,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Vi,flipSided:U.side===ci,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:$t&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&U.extensions.multiDraw===!0||Jt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return nt.vertexUv1s=p.has(1),nt.vertexUv2s=p.has(2),nt.vertexUv3s=p.has(3),p.clear(),nt}function x(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const V in U.defines)C.push(V),C.push(U.defines[V]);return U.isRawShaderMaterial===!1&&(O(C,U),N(C,U),C.push(r.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function O(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function N(U,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),U.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),U.push(d.mask)}function D(U){const C=E[U.type];let V;if(C){const Y=ta[C];V=EM.clone(Y.uniforms)}else V=U.uniforms;return V}function z(U,C){let V;for(let Y=0,lt=v.length;Y<lt;Y++){const ft=v[Y];if(ft.cacheKey===C){V=ft,++V.usedTimes;break}}return V===void 0&&(V=new sA(r,C,U,c),v.push(V)),V}function B(U){if(--U.usedTimes===0){const C=v.indexOf(U);v[C]=v[v.length-1],v.pop(),U.destroy()}}function G(U){g.remove(U)}function j(){g.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:D,acquireProgram:z,releaseProgram:B,releaseShaderCache:G,programs:v,dispose:j}}function uA(){let r=new WeakMap;function t(f){return r.has(f)}function i(f){let d=r.get(f);return d===void 0&&(d={},r.set(f,d)),d}function s(f){r.delete(f)}function l(f,d,g){r.get(f)[d]=g}function c(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function fA(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function X0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function W0(){const r=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function f(_,y,S,E,A,M){let x=r[t];return x===void 0?(x={id:_.id,object:_,geometry:y,material:S,groupOrder:E,renderOrder:_.renderOrder,z:A,group:M},r[t]=x):(x.id=_.id,x.object=_,x.geometry=y,x.material=S,x.groupOrder=E,x.renderOrder=_.renderOrder,x.z=A,x.group=M),t++,x}function d(_,y,S,E,A,M){const x=f(_,y,S,E,A,M);S.transmission>0?s.push(x):S.transparent===!0?l.push(x):i.push(x)}function g(_,y,S,E,A,M){const x=f(_,y,S,E,A,M);S.transmission>0?s.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function p(_,y){i.length>1&&i.sort(_||fA),s.length>1&&s.sort(y||X0),l.length>1&&l.sort(y||X0)}function v(){for(let _=t,y=r.length;_<y;_++){const S=r[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:g,finish:v,sort:p}}function hA(){let r=new WeakMap;function t(s,l){const c=r.get(s);let f;return c===void 0?(f=new W0,r.set(s,[f])):l>=c.length?(f=new W0,c.push(f)):f=c[l],f}function i(){r=new WeakMap}return{get:t,dispose:i}}function dA(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new q,color:new Le};break;case"SpotLight":i={position:new q,direction:new q,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new q,color:new Le,distance:0,decay:0};break;case"HemisphereLight":i={direction:new q,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":i={color:new Le,position:new q,halfWidth:new q,halfHeight:new q};break}return r[t.id]=i,i}}}function pA(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let mA=0;function gA(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function _A(r){const t=new dA,i=pA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new q);const l=new q,c=new ln,f=new ln;function d(p){let v=0,_=0,y=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let S=0,E=0,A=0,M=0,x=0,O=0,N=0,D=0,z=0,B=0,G=0;p.sort(gA);for(let U=0,C=p.length;U<C;U++){const V=p[U],Y=V.color,lt=V.intensity,ft=V.distance,ot=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)v+=Y.r*lt,_+=Y.g*lt,y+=Y.b*lt;else if(V.isLightProbe){for(let I=0;I<9;I++)s.probe[I].addScaledVector(V.sh.coefficients[I],lt);G++}else if(V.isDirectionalLight){const I=t.get(V);if(I.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const et=V.shadow,Z=i.get(V);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,s.directionalShadow[S]=Z,s.directionalShadowMap[S]=ot,s.directionalShadowMatrix[S]=V.shadow.matrix,O++}s.directional[S]=I,S++}else if(V.isSpotLight){const I=t.get(V);I.position.setFromMatrixPosition(V.matrixWorld),I.color.copy(Y).multiplyScalar(lt),I.distance=ft,I.coneCos=Math.cos(V.angle),I.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),I.decay=V.decay,s.spot[A]=I;const et=V.shadow;if(V.map&&(s.spotLightMap[z]=V.map,z++,et.updateMatrices(V),V.castShadow&&B++),s.spotLightMatrix[A]=et.matrix,V.castShadow){const Z=i.get(V);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,s.spotShadow[A]=Z,s.spotShadowMap[A]=ot,D++}A++}else if(V.isRectAreaLight){const I=t.get(V);I.color.copy(Y).multiplyScalar(lt),I.halfWidth.set(V.width*.5,0,0),I.halfHeight.set(0,V.height*.5,0),s.rectArea[M]=I,M++}else if(V.isPointLight){const I=t.get(V);if(I.color.copy(V.color).multiplyScalar(V.intensity),I.distance=V.distance,I.decay=V.decay,V.castShadow){const et=V.shadow,Z=i.get(V);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,Z.shadowCameraNear=et.camera.near,Z.shadowCameraFar=et.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=ot,s.pointShadowMatrix[E]=V.shadow.matrix,N++}s.point[E]=I,E++}else if(V.isHemisphereLight){const I=t.get(V);I.skyColor.copy(V.color).multiplyScalar(lt),I.groundColor.copy(V.groundColor).multiplyScalar(lt),s.hemi[x]=I,x++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Gt.LTC_FLOAT_1,s.rectAreaLTC2=Gt.LTC_FLOAT_2):(s.rectAreaLTC1=Gt.LTC_HALF_1,s.rectAreaLTC2=Gt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=y;const j=s.hash;(j.directionalLength!==S||j.pointLength!==E||j.spotLength!==A||j.rectAreaLength!==M||j.hemiLength!==x||j.numDirectionalShadows!==O||j.numPointShadows!==N||j.numSpotShadows!==D||j.numSpotMaps!==z||j.numLightProbes!==G)&&(s.directional.length=S,s.spot.length=A,s.rectArea.length=M,s.point.length=E,s.hemi.length=x,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=D+z-B,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=G,j.directionalLength=S,j.pointLength=E,j.spotLength=A,j.rectAreaLength=M,j.hemiLength=x,j.numDirectionalShadows=O,j.numPointShadows=N,j.numSpotShadows=D,j.numSpotMaps=z,j.numLightProbes=G,s.version=mA++)}function g(p,v){let _=0,y=0,S=0,E=0,A=0;const M=v.matrixWorldInverse;for(let x=0,O=p.length;x<O;x++){const N=p[x];if(N.isDirectionalLight){const D=s.directional[_];D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),_++}else if(N.isSpotLight){const D=s.spot[S];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),S++}else if(N.isRectAreaLight){const D=s.rectArea[E];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),f.identity(),c.copy(N.matrixWorld),c.premultiply(M),f.extractRotation(c),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(f),D.halfHeight.applyMatrix4(f),E++}else if(N.isPointLight){const D=s.point[y];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),y++}else if(N.isHemisphereLight){const D=s.hemi[A];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(M),A++}}}return{setup:d,setupView:g,state:s}}function q0(r){const t=new _A(r),i=[],s=[];function l(v){p.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function f(v){s.push(v)}function d(){t.setup(i)}function g(v){t.setupView(i,v)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:g,pushLight:c,pushShadow:f}}function vA(r){let t=new WeakMap;function i(l,c=0){const f=t.get(l);let d;return f===void 0?(d=new q0(r),t.set(l,[d])):c>=f.length?(d=new q0(r),f.push(d)):d=f[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const xA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function SA(r,t,i){let s=new tp;const l=new xe,c=new xe,f=new mn,d=new VM({depthPacking:WS}),g=new jM,p={},v=i.maxTextureSize,_={[ls]:ci,[ci]:ls,[Vi]:Vi},y=new us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:xA,fragmentShader:yA}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new ui;E.setAttribute("position",new qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Hn(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=av;let x=this.type;this.render=function(B,G,j){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const U=r.getRenderTarget(),C=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),Y=r.state;Y.setBlending(rs),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const lt=x!==Ta&&this.type===Ta,ft=x===Ta&&this.type!==Ta;for(let ot=0,I=B.length;ot<I;ot++){const et=B[ot],Z=et.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const Mt=Z.getFrameExtents();if(l.multiply(Mt),c.copy(Z.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/Mt.x),l.x=c.x*Mt.x,Z.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/Mt.y),l.y=c.y*Mt.y,Z.mapSize.y=c.y)),Z.map===null||lt===!0||ft===!0){const k=this.type!==Ta?{minFilter:Wi,magFilter:Wi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new cs(l.x,l.y,k),Z.map.texture.name=et.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();const L=Z.getViewportCount();for(let k=0;k<L;k++){const yt=Z.getViewport(k);f.set(c.x*yt.x,c.y*yt.y,c.x*yt.z,c.y*yt.w),Y.viewport(f),Z.updateMatrices(et,k),s=Z.getFrustum(),D(G,j,Z.camera,et,this.type)}Z.isPointLightShadow!==!0&&this.type===Ta&&O(Z,j),Z.needsUpdate=!1}x=this.type,M.needsUpdate=!1,r.setRenderTarget(U,C,V)};function O(B,G){const j=t.update(A);y.defines.VSM_SAMPLES!==B.blurSamples&&(y.defines.VSM_SAMPLES=B.blurSamples,S.defines.VSM_SAMPLES=B.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new cs(l.x,l.y)),y.uniforms.shadow_pass.value=B.map.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,r.setRenderTarget(B.mapPass),r.clear(),r.renderBufferDirect(G,null,j,y,A,null),S.uniforms.shadow_pass.value=B.mapPass.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,r.setRenderTarget(B.map),r.clear(),r.renderBufferDirect(G,null,j,S,A,null)}function N(B,G,j,U){let C=null;const V=j.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(V!==void 0)C=V;else if(C=j.isPointLight===!0?g:d,r.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){const Y=C.uuid,lt=G.uuid;let ft=p[Y];ft===void 0&&(ft={},p[Y]=ft);let ot=ft[lt];ot===void 0&&(ot=C.clone(),ft[lt]=ot,G.addEventListener("dispose",z)),C=ot}if(C.visible=G.visible,C.wireframe=G.wireframe,U===Ta?C.side=G.shadowSide!==null?G.shadowSide:G.side:C.side=G.shadowSide!==null?G.shadowSide:_[G.side],C.alphaMap=G.alphaMap,C.alphaTest=G.alphaToCoverage===!0?.5:G.alphaTest,C.map=G.map,C.clipShadows=G.clipShadows,C.clippingPlanes=G.clippingPlanes,C.clipIntersection=G.clipIntersection,C.displacementMap=G.displacementMap,C.displacementScale=G.displacementScale,C.displacementBias=G.displacementBias,C.wireframeLinewidth=G.wireframeLinewidth,C.linewidth=G.linewidth,j.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const Y=r.properties.get(C);Y.light=j}return C}function D(B,G,j,U,C){if(B.visible===!1)return;if(B.layers.test(G.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===Ta)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,B.matrixWorld);const lt=t.update(B),ft=B.material;if(Array.isArray(ft)){const ot=lt.groups;for(let I=0,et=ot.length;I<et;I++){const Z=ot[I],Mt=ft[Z.materialIndex];if(Mt&&Mt.visible){const L=N(B,Mt,U,C);B.onBeforeShadow(r,B,G,j,lt,L,Z),r.renderBufferDirect(j,null,lt,L,B,Z),B.onAfterShadow(r,B,G,j,lt,L,Z)}}}else if(ft.visible){const ot=N(B,ft,U,C);B.onBeforeShadow(r,B,G,j,lt,ot,null),r.renderBufferDirect(j,null,lt,ot,B,null),B.onAfterShadow(r,B,G,j,lt,ot,null)}}const Y=B.children;for(let lt=0,ft=Y.length;lt<ft;lt++)D(Y[lt],G,j,U,C)}function z(B){B.target.removeEventListener("dispose",z);for(const j in p){const U=p[j],C=B.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const MA={[td]:ed,[nd]:sd,[id]:rd,[Vr]:ad,[ed]:td,[sd]:nd,[rd]:id,[ad]:Vr};function EA(r,t){function i(){let W=!1;const Ct=new mn;let Nt=null;const Xt=new mn(0,0,0,0);return{setMask:function(Rt){Nt!==Rt&&!W&&(r.colorMask(Rt,Rt,Rt,Rt),Nt=Rt)},setLocked:function(Rt){W=Rt},setClear:function(Rt,vt,$t,de,nt){nt===!0&&(Rt*=de,vt*=de,$t*=de),Ct.set(Rt,vt,$t,de),Xt.equals(Ct)===!1&&(r.clearColor(Rt,vt,$t,de),Xt.copy(Ct))},reset:function(){W=!1,Nt=null,Xt.set(-1,0,0,0)}}}function s(){let W=!1,Ct=!1,Nt=null,Xt=null,Rt=null;return{setReversed:function(vt){if(Ct!==vt){const $t=t.get("EXT_clip_control");vt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Ct=vt;const de=Rt;Rt=null,this.setClear(de)}},getReversed:function(){return Ct},setTest:function(vt){vt?St(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(vt){Nt!==vt&&!W&&(r.depthMask(vt),Nt=vt)},setFunc:function(vt){if(Ct&&(vt=MA[vt]),Xt!==vt){switch(vt){case td:r.depthFunc(r.NEVER);break;case ed:r.depthFunc(r.ALWAYS);break;case nd:r.depthFunc(r.LESS);break;case Vr:r.depthFunc(r.LEQUAL);break;case id:r.depthFunc(r.EQUAL);break;case ad:r.depthFunc(r.GEQUAL);break;case sd:r.depthFunc(r.GREATER);break;case rd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Xt=vt}},setLocked:function(vt){W=vt},setClear:function(vt){Rt!==vt&&(Ct&&(vt=1-vt),r.clearDepth(vt),Rt=vt)},reset:function(){W=!1,Nt=null,Xt=null,Rt=null,Ct=!1}}}function l(){let W=!1,Ct=null,Nt=null,Xt=null,Rt=null,vt=null,$t=null,de=null,nt=null;return{setTest:function(dt){W||(dt?St(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(dt){Ct!==dt&&!W&&(r.stencilMask(dt),Ct=dt)},setFunc:function(dt,Tt,Zt){(Nt!==dt||Xt!==Tt||Rt!==Zt)&&(r.stencilFunc(dt,Tt,Zt),Nt=dt,Xt=Tt,Rt=Zt)},setOp:function(dt,Tt,Zt){(vt!==dt||$t!==Tt||de!==Zt)&&(r.stencilOp(dt,Tt,Zt),vt=dt,$t=Tt,de=Zt)},setLocked:function(dt){W=dt},setClear:function(dt){nt!==dt&&(r.clearStencil(dt),nt=dt)},reset:function(){W=!1,Ct=null,Nt=null,Xt=null,Rt=null,vt=null,$t=null,de=null,nt=null}}}const c=new i,f=new s,d=new l,g=new WeakMap,p=new WeakMap;let v={},_={},y=new WeakMap,S=[],E=null,A=!1,M=null,x=null,O=null,N=null,D=null,z=null,B=null,G=new Le(0,0,0),j=0,U=!1,C=null,V=null,Y=null,lt=null,ft=null;const ot=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,et=0;const Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Z)[1]),I=et>=1):Z.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),I=et>=2);let Mt=null,L={};const k=r.getParameter(r.SCISSOR_BOX),yt=r.getParameter(r.VIEWPORT),bt=new mn().fromArray(k),Ut=new mn().fromArray(yt);function Ft(W,Ct,Nt,Xt){const Rt=new Uint8Array(4),vt=r.createTexture();r.bindTexture(W,vt),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<Nt;$t++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(Ct,0,r.RGBA,1,1,Xt,0,r.RGBA,r.UNSIGNED_BYTE,Rt):r.texImage2D(Ct+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Rt);return vt}const $={};$[r.TEXTURE_2D]=Ft(r.TEXTURE_2D,r.TEXTURE_2D,1),$[r.TEXTURE_CUBE_MAP]=Ft(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[r.TEXTURE_2D_ARRAY]=Ft(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),$[r.TEXTURE_3D]=Ft(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),d.setClear(0),St(r.DEPTH_TEST),f.setFunc(Vr),se(!1),zt(W_),St(r.CULL_FACE),Oe(rs);function St(W){v[W]!==!0&&(r.enable(W),v[W]=!0)}function wt(W){v[W]!==!1&&(r.disable(W),v[W]=!1)}function Qt(W,Ct){return _[W]!==Ct?(r.bindFramebuffer(W,Ct),_[W]=Ct,W===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Ct),W===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Jt(W,Ct){let Nt=S,Xt=!1;if(W){Nt=y.get(Ct),Nt===void 0&&(Nt=[],y.set(Ct,Nt));const Rt=W.textures;if(Nt.length!==Rt.length||Nt[0]!==r.COLOR_ATTACHMENT0){for(let vt=0,$t=Rt.length;vt<$t;vt++)Nt[vt]=r.COLOR_ATTACHMENT0+vt;Nt.length=Rt.length,Xt=!0}}else Nt[0]!==r.BACK&&(Nt[0]=r.BACK,Xt=!0);Xt&&r.drawBuffers(Nt)}function pt(W){return E!==W?(r.useProgram(W),E=W,!0):!1}const ce={[Ps]:r.FUNC_ADD,[vS]:r.FUNC_SUBTRACT,[xS]:r.FUNC_REVERSE_SUBTRACT};ce[yS]=r.MIN,ce[SS]=r.MAX;const F={[MS]:r.ZERO,[ES]:r.ONE,[bS]:r.SRC_COLOR,[Jh]:r.SRC_ALPHA,[DS]:r.SRC_ALPHA_SATURATE,[wS]:r.DST_COLOR,[AS]:r.DST_ALPHA,[TS]:r.ONE_MINUS_SRC_COLOR,[$h]:r.ONE_MINUS_SRC_ALPHA,[CS]:r.ONE_MINUS_DST_COLOR,[RS]:r.ONE_MINUS_DST_ALPHA,[US]:r.CONSTANT_COLOR,[NS]:r.ONE_MINUS_CONSTANT_COLOR,[LS]:r.CONSTANT_ALPHA,[OS]:r.ONE_MINUS_CONSTANT_ALPHA};function Oe(W,Ct,Nt,Xt,Rt,vt,$t,de,nt,dt){if(W===rs){A===!0&&(wt(r.BLEND),A=!1);return}if(A===!1&&(St(r.BLEND),A=!0),W!==_S){if(W!==M||dt!==U){if((x!==Ps||D!==Ps)&&(r.blendEquation(r.FUNC_ADD),x=Ps,D=Ps),dt)switch(W){case Hr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case q_:r.blendFunc(r.ONE,r.ONE);break;case Y_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Z_:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Hr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case q_:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Y_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Z_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}O=null,N=null,z=null,B=null,G.set(0,0,0),j=0,M=W,U=dt}return}Rt=Rt||Ct,vt=vt||Nt,$t=$t||Xt,(Ct!==x||Rt!==D)&&(r.blendEquationSeparate(ce[Ct],ce[Rt]),x=Ct,D=Rt),(Nt!==O||Xt!==N||vt!==z||$t!==B)&&(r.blendFuncSeparate(F[Nt],F[Xt],F[vt],F[$t]),O=Nt,N=Xt,z=vt,B=$t),(de.equals(G)===!1||nt!==j)&&(r.blendColor(de.r,de.g,de.b,nt),G.copy(de),j=nt),M=W,U=!1}function oe(W,Ct){W.side===Vi?wt(r.CULL_FACE):St(r.CULL_FACE);let Nt=W.side===ci;Ct&&(Nt=!Nt),se(Nt),W.blending===Hr&&W.transparent===!1?Oe(rs):Oe(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),f.setFunc(W.depthFunc),f.setTest(W.depthTest),f.setMask(W.depthWrite),c.setMask(W.colorWrite);const Xt=W.stencilWrite;d.setTest(Xt),Xt&&(d.setMask(W.stencilWriteMask),d.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),d.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Kt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?St(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function se(W){C!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),C=W)}function zt(W){W!==mS?(St(r.CULL_FACE),W!==V&&(W===W_?r.cullFace(r.BACK):W===gS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),V=W}function Ge(W){W!==Y&&(I&&r.lineWidth(W),Y=W)}function Kt(W,Ct,Nt){W?(St(r.POLYGON_OFFSET_FILL),(lt!==Ct||ft!==Nt)&&(r.polygonOffset(Ct,Nt),lt=Ct,ft=Nt)):wt(r.POLYGON_OFFSET_FILL)}function _e(W){W?St(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function $e(W){W===void 0&&(W=r.TEXTURE0+ot-1),Mt!==W&&(r.activeTexture(W),Mt=W)}function tn(W,Ct,Nt){Nt===void 0&&(Mt===null?Nt=r.TEXTURE0+ot-1:Nt=Mt);let Xt=L[Nt];Xt===void 0&&(Xt={type:void 0,texture:void 0},L[Nt]=Xt),(Xt.type!==W||Xt.texture!==Ct)&&(Mt!==Nt&&(r.activeTexture(Nt),Mt=Nt),r.bindTexture(W,Ct||$[W]),Xt.type=W,Xt.texture=Ct)}function P(){const W=L[Mt];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{r.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function mt(){try{r.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{r.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ht(){try{r.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function jt(){try{r.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{r.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function kt(){try{r.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{r.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function At(){try{r.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ot(W){bt.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),bt.copy(W))}function ne(W){Ut.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),Ut.copy(W))}function Yt(W,Ct){let Nt=p.get(Ct);Nt===void 0&&(Nt=new WeakMap,p.set(Ct,Nt));let Xt=Nt.get(W);Xt===void 0&&(Xt=r.getUniformBlockIndex(Ct,W.name),Nt.set(W,Xt))}function Pt(W,Ct){const Xt=p.get(Ct).get(W);g.get(Ct)!==Xt&&(r.uniformBlockBinding(Ct,Xt,W.__bindingPointIndex),g.set(Ct,Xt))}function ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),v={},Mt=null,L={},_={},y=new WeakMap,S=[],E=null,A=!1,M=null,x=null,O=null,N=null,D=null,z=null,B=null,G=new Le(0,0,0),j=0,U=!1,C=null,V=null,Y=null,lt=null,ft=null,bt.set(0,0,r.canvas.width,r.canvas.height),Ut.set(0,0,r.canvas.width,r.canvas.height),c.reset(),f.reset(),d.reset()}return{buffers:{color:c,depth:f,stencil:d},enable:St,disable:wt,bindFramebuffer:Qt,drawBuffers:Jt,useProgram:pt,setBlending:Oe,setMaterial:oe,setFlipSided:se,setCullFace:zt,setLineWidth:Ge,setPolygonOffset:Kt,setScissorTest:_e,activeTexture:$e,bindTexture:tn,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:at,texImage2D:qt,texImage3D:At,updateUBOMapping:Yt,uniformBlockBinding:Pt,texStorage2D:Lt,texStorage3D:kt,texSubImage2D:mt,texSubImage3D:_t,compressedTexSubImage2D:ht,compressedTexSubImage3D:jt,scissor:Ot,viewport:ne,reset:ye}}function bA(r,t,i,s,l,c,f){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new xe,v=new WeakMap;let _;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,T){return S?new OffscreenCanvas(P,T):Qc("canvas")}function A(P,T,at){let mt=1;const _t=tn(P);if((_t.width>at||_t.height>at)&&(mt=at/Math.max(_t.width,_t.height)),mt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ht=Math.floor(mt*_t.width),jt=Math.floor(mt*_t.height);_===void 0&&(_=E(ht,jt));const Lt=T?E(ht,jt):_;return Lt.width=ht,Lt.height=jt,Lt.getContext("2d").drawImage(P,0,0,ht,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+ht+"x"+jt+")."),Lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),P;return P}function M(P){return P.generateMipmaps}function x(P){r.generateMipmap(P)}function O(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(P,T,at,mt,_t=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ht=T;if(T===r.RED&&(at===r.FLOAT&&(ht=r.R32F),at===r.HALF_FLOAT&&(ht=r.R16F),at===r.UNSIGNED_BYTE&&(ht=r.R8)),T===r.RED_INTEGER&&(at===r.UNSIGNED_BYTE&&(ht=r.R8UI),at===r.UNSIGNED_SHORT&&(ht=r.R16UI),at===r.UNSIGNED_INT&&(ht=r.R32UI),at===r.BYTE&&(ht=r.R8I),at===r.SHORT&&(ht=r.R16I),at===r.INT&&(ht=r.R32I)),T===r.RG&&(at===r.FLOAT&&(ht=r.RG32F),at===r.HALF_FLOAT&&(ht=r.RG16F),at===r.UNSIGNED_BYTE&&(ht=r.RG8)),T===r.RG_INTEGER&&(at===r.UNSIGNED_BYTE&&(ht=r.RG8UI),at===r.UNSIGNED_SHORT&&(ht=r.RG16UI),at===r.UNSIGNED_INT&&(ht=r.RG32UI),at===r.BYTE&&(ht=r.RG8I),at===r.SHORT&&(ht=r.RG16I),at===r.INT&&(ht=r.RG32I)),T===r.RGB_INTEGER&&(at===r.UNSIGNED_BYTE&&(ht=r.RGB8UI),at===r.UNSIGNED_SHORT&&(ht=r.RGB16UI),at===r.UNSIGNED_INT&&(ht=r.RGB32UI),at===r.BYTE&&(ht=r.RGB8I),at===r.SHORT&&(ht=r.RGB16I),at===r.INT&&(ht=r.RGB32I)),T===r.RGBA_INTEGER&&(at===r.UNSIGNED_BYTE&&(ht=r.RGBA8UI),at===r.UNSIGNED_SHORT&&(ht=r.RGBA16UI),at===r.UNSIGNED_INT&&(ht=r.RGBA32UI),at===r.BYTE&&(ht=r.RGBA8I),at===r.SHORT&&(ht=r.RGBA16I),at===r.INT&&(ht=r.RGBA32I)),T===r.RGB&&(at===r.UNSIGNED_INT_5_9_9_9_REV&&(ht=r.RGB9_E5),at===r.UNSIGNED_INT_10F_11F_11F_REV&&(ht=r.R11F_G11F_B10F)),T===r.RGBA){const jt=_t?Zc:Be.getTransfer(mt);at===r.FLOAT&&(ht=r.RGBA32F),at===r.HALF_FLOAT&&(ht=r.RGBA16F),at===r.UNSIGNED_BYTE&&(ht=jt===Ye?r.SRGB8_ALPHA8:r.RGBA8),at===r.UNSIGNED_SHORT_4_4_4_4&&(ht=r.RGBA4),at===r.UNSIGNED_SHORT_5_5_5_1&&(ht=r.RGB5_A1)}return(ht===r.R16F||ht===r.R32F||ht===r.RG16F||ht===r.RG32F||ht===r.RGBA16F||ht===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function D(P,T){let at;return P?T===null||T===Hs||T===tl?at=r.DEPTH24_STENCIL8:T===Aa?at=r.DEPTH32F_STENCIL8:T===$o&&(at=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hs||T===tl?at=r.DEPTH_COMPONENT24:T===Aa?at=r.DEPTH_COMPONENT32F:T===$o&&(at=r.DEPTH_COMPONENT16),at}function z(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wi&&P.minFilter!==ea?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function B(P){const T=P.target;T.removeEventListener("dispose",B),j(T),T.isVideoTexture&&v.delete(T)}function G(P){const T=P.target;T.removeEventListener("dispose",G),C(T)}function j(P){const T=s.get(P);if(T.__webglInit===void 0)return;const at=P.source,mt=y.get(at);if(mt){const _t=mt[T.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&U(P),Object.keys(mt).length===0&&y.delete(at)}s.remove(P)}function U(P){const T=s.get(P);r.deleteTexture(T.__webglTexture);const at=P.source,mt=y.get(at);delete mt[T.__cacheKey],f.memory.textures--}function C(P){const T=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let _t=0;_t<T.__webglFramebuffer[mt].length;_t++)r.deleteFramebuffer(T.__webglFramebuffer[mt][_t]);else r.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)r.deleteFramebuffer(T.__webglFramebuffer[mt]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const at=P.textures;for(let mt=0,_t=at.length;mt<_t;mt++){const ht=s.get(at[mt]);ht.__webglTexture&&(r.deleteTexture(ht.__webglTexture),f.memory.textures--),s.remove(at[mt])}s.remove(P)}let V=0;function Y(){V=0}function lt(){const P=V;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),V+=1,P}function ft(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ot(P,T){const at=s.get(P);if(P.isVideoTexture&&_e(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&at.__version!==P.version){const mt=P.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(at,P,T);return}}else P.isExternalTexture&&(at.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,at.__webglTexture,r.TEXTURE0+T)}function I(P,T){const at=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&at.__version!==P.version){$(at,P,T);return}i.bindTexture(r.TEXTURE_2D_ARRAY,at.__webglTexture,r.TEXTURE0+T)}function et(P,T){const at=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&at.__version!==P.version){$(at,P,T);return}i.bindTexture(r.TEXTURE_3D,at.__webglTexture,r.TEXTURE0+T)}function Z(P,T){const at=s.get(P);if(P.version>0&&at.__version!==P.version){St(at,P,T);return}i.bindTexture(r.TEXTURE_CUBE_MAP,at.__webglTexture,r.TEXTURE0+T)}const Mt={[cd]:r.REPEAT,[Bs]:r.CLAMP_TO_EDGE,[ud]:r.MIRRORED_REPEAT},L={[Wi]:r.NEAREST,[kS]:r.NEAREST_MIPMAP_NEAREST,[mc]:r.NEAREST_MIPMAP_LINEAR,[ea]:r.LINEAR,[hh]:r.LINEAR_MIPMAP_NEAREST,[Fs]:r.LINEAR_MIPMAP_LINEAR},k={[YS]:r.NEVER,[tM]:r.ALWAYS,[ZS]:r.LESS,[gv]:r.LEQUAL,[KS]:r.EQUAL,[$S]:r.GEQUAL,[QS]:r.GREATER,[JS]:r.NOTEQUAL};function yt(P,T){if(T.type===Aa&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ea||T.magFilter===hh||T.magFilter===mc||T.magFilter===Fs||T.minFilter===ea||T.minFilter===hh||T.minFilter===mc||T.minFilter===Fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Mt[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Mt[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Mt[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,L[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,k[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Wi||T.minFilter!==mc&&T.minFilter!==Fs||T.type===Aa&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const at=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function bt(P,T){let at=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",B));const mt=T.source;let _t=y.get(mt);_t===void 0&&(_t={},y.set(mt,_t));const ht=ft(T);if(ht!==P.__cacheKey){_t[ht]===void 0&&(_t[ht]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,at=!0),_t[ht].usedTimes++;const jt=_t[P.__cacheKey];jt!==void 0&&(_t[P.__cacheKey].usedTimes--,jt.usedTimes===0&&U(T)),P.__cacheKey=ht,P.__webglTexture=_t[ht].texture}return at}function Ut(P,T,at){return Math.floor(Math.floor(P/at)/T)}function Ft(P,T,at,mt){const ht=P.updateRanges;if(ht.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,at,mt,T.data);else{ht.sort((At,Ot)=>At.start-Ot.start);let jt=0;for(let At=1;At<ht.length;At++){const Ot=ht[jt],ne=ht[At],Yt=Ot.start+Ot.count,Pt=Ut(ne.start,T.width,4),ye=Ut(Ot.start,T.width,4);ne.start<=Yt+1&&Pt===ye&&Ut(ne.start+ne.count-1,T.width,4)===Pt?Ot.count=Math.max(Ot.count,ne.start+ne.count-Ot.start):(++jt,ht[jt]=ne)}ht.length=jt+1;const Lt=r.getParameter(r.UNPACK_ROW_LENGTH),kt=r.getParameter(r.UNPACK_SKIP_PIXELS),qt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let At=0,Ot=ht.length;At<Ot;At++){const ne=ht[At],Yt=Math.floor(ne.start/4),Pt=Math.ceil(ne.count/4),ye=Yt%T.width,W=Math.floor(Yt/T.width),Ct=Pt,Nt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ye),r.pixelStorei(r.UNPACK_SKIP_ROWS,W),i.texSubImage2D(r.TEXTURE_2D,0,ye,W,Ct,Nt,at,mt,T.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Lt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,kt),r.pixelStorei(r.UNPACK_SKIP_ROWS,qt)}}function $(P,T,at){let mt=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=r.TEXTURE_3D);const _t=bt(P,T),ht=T.source;i.bindTexture(mt,P.__webglTexture,r.TEXTURE0+at);const jt=s.get(ht);if(ht.version!==jt.__version||_t===!0){i.activeTexture(r.TEXTURE0+at);const Lt=Be.getPrimaries(Be.workingColorSpace),kt=T.colorSpace===as?null:Be.getPrimaries(T.colorSpace),qt=T.colorSpace===as||Lt===kt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let At=A(T.image,!1,l.maxTextureSize);At=$e(T,At);const Ot=c.convert(T.format,T.colorSpace),ne=c.convert(T.type);let Yt=N(T.internalFormat,Ot,ne,T.colorSpace,T.isVideoTexture);yt(mt,T);let Pt;const ye=T.mipmaps,W=T.isVideoTexture!==!0,Ct=jt.__version===void 0||_t===!0,Nt=ht.dataReady,Xt=z(T,At);if(T.isDepthTexture)Yt=D(T.format===nl,T.type),Ct&&(W?i.texStorage2D(r.TEXTURE_2D,1,Yt,At.width,At.height):i.texImage2D(r.TEXTURE_2D,0,Yt,At.width,At.height,0,Ot,ne,null));else if(T.isDataTexture)if(ye.length>0){W&&Ct&&i.texStorage2D(r.TEXTURE_2D,Xt,Yt,ye[0].width,ye[0].height);for(let Rt=0,vt=ye.length;Rt<vt;Rt++)Pt=ye[Rt],W?Nt&&i.texSubImage2D(r.TEXTURE_2D,Rt,0,0,Pt.width,Pt.height,Ot,ne,Pt.data):i.texImage2D(r.TEXTURE_2D,Rt,Yt,Pt.width,Pt.height,0,Ot,ne,Pt.data);T.generateMipmaps=!1}else W?(Ct&&i.texStorage2D(r.TEXTURE_2D,Xt,Yt,At.width,At.height),Nt&&Ft(T,At,Ot,ne)):i.texImage2D(r.TEXTURE_2D,0,Yt,At.width,At.height,0,Ot,ne,At.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){W&&Ct&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Xt,Yt,ye[0].width,ye[0].height,At.depth);for(let Rt=0,vt=ye.length;Rt<vt;Rt++)if(Pt=ye[Rt],T.format!==Xi)if(Ot!==null)if(W){if(Nt)if(T.layerUpdates.size>0){const $t=E0(Pt.width,Pt.height,T.format,T.type);for(const de of T.layerUpdates){const nt=Pt.data.subarray(de*$t/Pt.data.BYTES_PER_ELEMENT,(de+1)*$t/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Rt,0,0,de,Pt.width,Pt.height,1,Ot,nt)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Rt,0,0,0,Pt.width,Pt.height,At.depth,Ot,Pt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Rt,Yt,Pt.width,Pt.height,At.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Nt&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,Rt,0,0,0,Pt.width,Pt.height,At.depth,Ot,ne,Pt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,Rt,Yt,Pt.width,Pt.height,At.depth,0,Ot,ne,Pt.data)}else{W&&Ct&&i.texStorage2D(r.TEXTURE_2D,Xt,Yt,ye[0].width,ye[0].height);for(let Rt=0,vt=ye.length;Rt<vt;Rt++)Pt=ye[Rt],T.format!==Xi?Ot!==null?W?Nt&&i.compressedTexSubImage2D(r.TEXTURE_2D,Rt,0,0,Pt.width,Pt.height,Ot,Pt.data):i.compressedTexImage2D(r.TEXTURE_2D,Rt,Yt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Nt&&i.texSubImage2D(r.TEXTURE_2D,Rt,0,0,Pt.width,Pt.height,Ot,ne,Pt.data):i.texImage2D(r.TEXTURE_2D,Rt,Yt,Pt.width,Pt.height,0,Ot,ne,Pt.data)}else if(T.isDataArrayTexture)if(W){if(Ct&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Xt,Yt,At.width,At.height,At.depth),Nt)if(T.layerUpdates.size>0){const Rt=E0(At.width,At.height,T.format,T.type);for(const vt of T.layerUpdates){const $t=At.data.subarray(vt*Rt/At.data.BYTES_PER_ELEMENT,(vt+1)*Rt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,Ot,ne,$t)}T.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Ot,ne,At.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,Yt,At.width,At.height,At.depth,0,Ot,ne,At.data);else if(T.isData3DTexture)W?(Ct&&i.texStorage3D(r.TEXTURE_3D,Xt,Yt,At.width,At.height,At.depth),Nt&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Ot,ne,At.data)):i.texImage3D(r.TEXTURE_3D,0,Yt,At.width,At.height,At.depth,0,Ot,ne,At.data);else if(T.isFramebufferTexture){if(Ct)if(W)i.texStorage2D(r.TEXTURE_2D,Xt,Yt,At.width,At.height);else{let Rt=At.width,vt=At.height;for(let $t=0;$t<Xt;$t++)i.texImage2D(r.TEXTURE_2D,$t,Yt,Rt,vt,0,Ot,ne,null),Rt>>=1,vt>>=1}}else if(ye.length>0){if(W&&Ct){const Rt=tn(ye[0]);i.texStorage2D(r.TEXTURE_2D,Xt,Yt,Rt.width,Rt.height)}for(let Rt=0,vt=ye.length;Rt<vt;Rt++)Pt=ye[Rt],W?Nt&&i.texSubImage2D(r.TEXTURE_2D,Rt,0,0,Ot,ne,Pt):i.texImage2D(r.TEXTURE_2D,Rt,Yt,Ot,ne,Pt);T.generateMipmaps=!1}else if(W){if(Ct){const Rt=tn(At);i.texStorage2D(r.TEXTURE_2D,Xt,Yt,Rt.width,Rt.height)}Nt&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Ot,ne,At)}else i.texImage2D(r.TEXTURE_2D,0,Yt,Ot,ne,At);M(T)&&x(mt),jt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function St(P,T,at){if(T.image.length!==6)return;const mt=bt(P,T),_t=T.source;i.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+at);const ht=s.get(_t);if(_t.version!==ht.__version||mt===!0){i.activeTexture(r.TEXTURE0+at);const jt=Be.getPrimaries(Be.workingColorSpace),Lt=T.colorSpace===as?null:Be.getPrimaries(T.colorSpace),kt=T.colorSpace===as||jt===Lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const qt=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,Ot=[];for(let vt=0;vt<6;vt++)!qt&&!At?Ot[vt]=A(T.image[vt],!0,l.maxCubemapSize):Ot[vt]=At?T.image[vt].image:T.image[vt],Ot[vt]=$e(T,Ot[vt]);const ne=Ot[0],Yt=c.convert(T.format,T.colorSpace),Pt=c.convert(T.type),ye=N(T.internalFormat,Yt,Pt,T.colorSpace),W=T.isVideoTexture!==!0,Ct=ht.__version===void 0||mt===!0,Nt=_t.dataReady;let Xt=z(T,ne);yt(r.TEXTURE_CUBE_MAP,T);let Rt;if(qt){W&&Ct&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Xt,ye,ne.width,ne.height);for(let vt=0;vt<6;vt++){Rt=Ot[vt].mipmaps;for(let $t=0;$t<Rt.length;$t++){const de=Rt[$t];T.format!==Xi?Yt!==null?W?Nt&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,0,0,de.width,de.height,Yt,de.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,ye,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Nt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,0,0,de.width,de.height,Yt,Pt,de.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,ye,de.width,de.height,0,Yt,Pt,de.data)}}}else{if(Rt=T.mipmaps,W&&Ct){Rt.length>0&&Xt++;const vt=tn(Ot[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Xt,ye,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){W?Nt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Ot[vt].width,Ot[vt].height,Yt,Pt,Ot[vt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ye,Ot[vt].width,Ot[vt].height,0,Yt,Pt,Ot[vt].data);for(let $t=0;$t<Rt.length;$t++){const nt=Rt[$t].image[vt].image;W?Nt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,0,0,nt.width,nt.height,Yt,Pt,nt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,ye,nt.width,nt.height,0,Yt,Pt,nt.data)}}else{W?Nt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Yt,Pt,Ot[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ye,Yt,Pt,Ot[vt]);for(let $t=0;$t<Rt.length;$t++){const de=Rt[$t];W?Nt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,0,0,Yt,Pt,de.image[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,ye,Yt,Pt,de.image[vt])}}}M(T)&&x(r.TEXTURE_CUBE_MAP),ht.__version=_t.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function wt(P,T,at,mt,_t,ht){const jt=c.convert(at.format,at.colorSpace),Lt=c.convert(at.type),kt=N(at.internalFormat,jt,Lt,at.colorSpace),qt=s.get(T),At=s.get(at);if(At.__renderTarget=T,!qt.__hasExternalTextures){const Ot=Math.max(1,T.width>>ht),ne=Math.max(1,T.height>>ht);_t===r.TEXTURE_3D||_t===r.TEXTURE_2D_ARRAY?i.texImage3D(_t,ht,kt,Ot,ne,T.depth,0,jt,Lt,null):i.texImage2D(_t,ht,kt,Ot,ne,0,jt,Lt,null)}i.bindFramebuffer(r.FRAMEBUFFER,P),Kt(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,mt,_t,At.__webglTexture,0,Ge(T)):(_t===r.TEXTURE_2D||_t>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,mt,_t,At.__webglTexture,ht),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Qt(P,T,at){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){const mt=T.depthTexture,_t=mt&&mt.isDepthTexture?mt.type:null,ht=D(T.stencilBuffer,_t),jt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Lt=Ge(T);Kt(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Lt,ht,T.width,T.height):at?r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,ht,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ht,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,jt,r.RENDERBUFFER,P)}else{const mt=T.textures;for(let _t=0;_t<mt.length;_t++){const ht=mt[_t],jt=c.convert(ht.format,ht.colorSpace),Lt=c.convert(ht.type),kt=N(ht.internalFormat,jt,Lt,ht.colorSpace),qt=Ge(T);at&&Kt(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,kt,T.width,T.height):Kt(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qt,kt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,kt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Jt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ot(T.depthTexture,0);const _t=mt.__webglTexture,ht=Ge(T);if(T.depthTexture.format===el)Kt(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,_t,0,ht):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,_t,0);else if(T.depthTexture.format===nl)Kt(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,_t,0,ht):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function pt(P){const T=s.get(P),at=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const mt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const _t=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",_t)};mt.addEventListener("dispose",_t),T.__depthDisposeCallback=_t}T.__boundDepthTexture=mt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");const mt=P.texture.mipmaps;mt&&mt.length>0?Jt(T.__webglFramebuffer[0],P):Jt(T.__webglFramebuffer,P)}else if(at){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=r.createRenderbuffer(),Qt(T.__webglDepthbuffer[mt],P,!1);else{const _t=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[mt];r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,ht)}}else{const mt=P.texture.mipmaps;if(mt&&mt.length>0?i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Qt(T.__webglDepthbuffer,P,!1);else{const _t=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,ht)}}i.bindFramebuffer(r.FRAMEBUFFER,null)}function ce(P,T,at){const mt=s.get(P);T!==void 0&&wt(mt.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),at!==void 0&&pt(P)}function F(P){const T=P.texture,at=s.get(P),mt=s.get(T);P.addEventListener("dispose",G);const _t=P.textures,ht=P.isWebGLCubeRenderTarget===!0,jt=_t.length>1;if(jt||(mt.__webglTexture===void 0&&(mt.__webglTexture=r.createTexture()),mt.__version=T.version,f.memory.textures++),ht){at.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(T.mipmaps&&T.mipmaps.length>0){at.__webglFramebuffer[Lt]=[];for(let kt=0;kt<T.mipmaps.length;kt++)at.__webglFramebuffer[Lt][kt]=r.createFramebuffer()}else at.__webglFramebuffer[Lt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){at.__webglFramebuffer=[];for(let Lt=0;Lt<T.mipmaps.length;Lt++)at.__webglFramebuffer[Lt]=r.createFramebuffer()}else at.__webglFramebuffer=r.createFramebuffer();if(jt)for(let Lt=0,kt=_t.length;Lt<kt;Lt++){const qt=s.get(_t[Lt]);qt.__webglTexture===void 0&&(qt.__webglTexture=r.createTexture(),f.memory.textures++)}if(P.samples>0&&Kt(P)===!1){at.__webglMultisampledFramebuffer=r.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Lt=0;Lt<_t.length;Lt++){const kt=_t[Lt];at.__webglColorRenderbuffer[Lt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,at.__webglColorRenderbuffer[Lt]);const qt=c.convert(kt.format,kt.colorSpace),At=c.convert(kt.type),Ot=N(kt.internalFormat,qt,At,kt.colorSpace,P.isXRRenderTarget===!0),ne=Ge(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,Ot,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Lt,r.RENDERBUFFER,at.__webglColorRenderbuffer[Lt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(at.__webglDepthRenderbuffer=r.createRenderbuffer(),Qt(at.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ht){i.bindTexture(r.TEXTURE_CUBE_MAP,mt.__webglTexture),yt(r.TEXTURE_CUBE_MAP,T);for(let Lt=0;Lt<6;Lt++)if(T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)wt(at.__webglFramebuffer[Lt][kt],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,kt);else wt(at.__webglFramebuffer[Lt],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);M(T)&&x(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Lt=0,kt=_t.length;Lt<kt;Lt++){const qt=_t[Lt],At=s.get(qt);let Ot=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ot=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Ot,At.__webglTexture),yt(Ot,qt),wt(at.__webglFramebuffer,P,qt,r.COLOR_ATTACHMENT0+Lt,Ot,0),M(qt)&&x(Ot)}i.unbindTexture()}else{let Lt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Lt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Lt,mt.__webglTexture),yt(Lt,T),T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)wt(at.__webglFramebuffer[kt],P,T,r.COLOR_ATTACHMENT0,Lt,kt);else wt(at.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,Lt,0);M(T)&&x(Lt),i.unbindTexture()}P.depthBuffer&&pt(P)}function Oe(P){const T=P.textures;for(let at=0,mt=T.length;at<mt;at++){const _t=T[at];if(M(_t)){const ht=O(P),jt=s.get(_t).__webglTexture;i.bindTexture(ht,jt),x(ht),i.unbindTexture()}}}const oe=[],se=[];function zt(P){if(P.samples>0){if(Kt(P)===!1){const T=P.textures,at=P.width,mt=P.height;let _t=r.COLOR_BUFFER_BIT;const ht=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,jt=s.get(P),Lt=T.length>1;if(Lt)for(let qt=0;qt<T.length;qt++)i.bindFramebuffer(r.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+qt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,jt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+qt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const kt=P.texture.mipmaps;kt&&kt.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let qt=0;qt<T.length;qt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(_t|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(_t|=r.STENCIL_BUFFER_BIT)),Lt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,jt.__webglColorRenderbuffer[qt]);const At=s.get(T[qt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,At,0)}r.blitFramebuffer(0,0,at,mt,0,0,at,mt,_t,r.NEAREST),g===!0&&(oe.length=0,se.length=0,oe.push(r.COLOR_ATTACHMENT0+qt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(oe.push(ht),se.push(ht),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,se)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,oe))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Lt)for(let qt=0;qt<T.length;qt++){i.bindFramebuffer(r.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+qt,r.RENDERBUFFER,jt.__webglColorRenderbuffer[qt]);const At=s.get(T[qt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,jt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+qt,r.TEXTURE_2D,At,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&g){const T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Ge(P){return Math.min(l.maxSamples,P.samples)}function Kt(P){const T=s.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _e(P){const T=f.render.frame;v.get(P)!==T&&(v.set(P,T),P.update())}function $e(P,T){const at=P.colorSpace,mt=P.format,_t=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||at!==Xr&&at!==as&&(Be.getTransfer(at)===Ye?(mt!==Xi||_t!==aa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),T}function tn(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=lt,this.resetTextureUnits=Y,this.setTexture2D=ot,this.setTexture2DArray=I,this.setTexture3D=et,this.setTextureCube=Z,this.rebindTextures=ce,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Kt}function TA(r,t){function i(s,l=as){let c;const f=Be.getTransfer(l);if(s===aa)return r.UNSIGNED_BYTE;if(s===qd)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Yd)return r.UNSIGNED_SHORT_5_5_5_1;if(s===cv)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===uv)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===ov)return r.BYTE;if(s===lv)return r.SHORT;if(s===$o)return r.UNSIGNED_SHORT;if(s===Wd)return r.INT;if(s===Hs)return r.UNSIGNED_INT;if(s===Aa)return r.FLOAT;if(s===al)return r.HALF_FLOAT;if(s===fv)return r.ALPHA;if(s===hv)return r.RGB;if(s===Xi)return r.RGBA;if(s===el)return r.DEPTH_COMPONENT;if(s===nl)return r.DEPTH_STENCIL;if(s===dv)return r.RED;if(s===Zd)return r.RED_INTEGER;if(s===pv)return r.RG;if(s===Kd)return r.RG_INTEGER;if(s===Qd)return r.RGBA_INTEGER;if(s===Vc||s===jc||s===kc||s===Xc)if(f===Ye)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Vc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===jc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===kc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Xc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Vc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===jc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===kc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Xc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===fd||s===hd||s===dd||s===pd)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===fd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===hd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===dd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===pd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===md||s===gd||s===_d)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===md||s===gd)return f===Ye?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===_d)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===vd||s===xd||s===yd||s===Sd||s===Md||s===Ed||s===bd||s===Td||s===Ad||s===Rd||s===wd||s===Cd||s===Dd||s===Ud)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===vd)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===xd)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===yd)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Sd)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Md)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ed)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===bd)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Td)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ad)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Rd)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===wd)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Cd)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Dd)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ud)return f===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Nd||s===Ld||s===Od)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Nd)return f===Ye?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ld)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Od)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Pd||s===Id||s===zd||s===Bd)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Pd)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Id)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===zd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Bd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===tl?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const AA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class wA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new Cv(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new us({vertexShader:AA,fragmentShader:RA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Hn(new ll(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class CA extends Vs{constructor(t,i){super();const s=this;let l=null,c=1,f=null,d="local-floor",g=1,p=null,v=null,_=null,y=null,S=null,E=null;const A=typeof XRWebGLBinding<"u",M=new wA,x={},O=i.getContextAttributes();let N=null,D=null;const z=[],B=[],G=new xe;let j=null;const U=new Si;U.viewport=new mn;const C=new Si;C.viewport=new mn;const V=[U,C],Y=new ZM;let lt=null,ft=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let St=z[$];return St===void 0&&(St=new Oh,z[$]=St),St.getTargetRaySpace()},this.getControllerGrip=function($){let St=z[$];return St===void 0&&(St=new Oh,z[$]=St),St.getGripSpace()},this.getHand=function($){let St=z[$];return St===void 0&&(St=new Oh,z[$]=St),St.getHandSpace()};function ot($){const St=B.indexOf($.inputSource);if(St===-1)return;const wt=z[St];wt!==void 0&&(wt.update($.inputSource,$.frame,p||f),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){l.removeEventListener("select",ot),l.removeEventListener("selectstart",ot),l.removeEventListener("selectend",ot),l.removeEventListener("squeeze",ot),l.removeEventListener("squeezestart",ot),l.removeEventListener("squeezeend",ot),l.removeEventListener("end",I),l.removeEventListener("inputsourceschange",et);for(let $=0;$<z.length;$++){const St=B[$];St!==null&&(B[$]=null,z[$].disconnect(St))}lt=null,ft=null,M.reset();for(const $ in x)delete x[$];t.setRenderTarget(N),S=null,y=null,_=null,l=null,D=null,Ft.stop(),s.isPresenting=!1,t.setPixelRatio(j),t.setSize(G.width,G.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){c=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function($){p=$},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return _===null&&A&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function($){if(l=$,l!==null){if(N=t.getRenderTarget(),l.addEventListener("select",ot),l.addEventListener("selectstart",ot),l.addEventListener("selectend",ot),l.addEventListener("squeeze",ot),l.addEventListener("squeezestart",ot),l.addEventListener("squeezeend",ot),l.addEventListener("end",I),l.addEventListener("inputsourceschange",et),O.xrCompatible!==!0&&await i.makeXRCompatible(),j=t.getPixelRatio(),t.getSize(G),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Qt=null,Jt=null;O.depth&&(Jt=O.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,wt=O.stencil?nl:el,Qt=O.stencil?tl:Hs);const pt={colorFormat:i.RGBA8,depthFormat:Jt,scaleFactor:c};_=this.getBinding(),y=_.createProjectionLayer(pt),l.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),D=new cs(y.textureWidth,y.textureHeight,{format:Xi,type:aa,depthTexture:new wv(y.textureWidth,y.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:O.stencil,colorSpace:t.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const wt={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,wt),l.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new cs(S.framebufferWidth,S.framebufferHeight,{format:Xi,type:aa,colorSpace:t.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(g),p=null,f=await l.requestReferenceSpace(d),Ft.setContext(l),Ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function et($){for(let St=0;St<$.removed.length;St++){const wt=$.removed[St],Qt=B.indexOf(wt);Qt>=0&&(B[Qt]=null,z[Qt].disconnect(wt))}for(let St=0;St<$.added.length;St++){const wt=$.added[St];let Qt=B.indexOf(wt);if(Qt===-1){for(let pt=0;pt<z.length;pt++)if(pt>=B.length){B.push(wt),Qt=pt;break}else if(B[pt]===null){B[pt]=wt,Qt=pt;break}if(Qt===-1)break}const Jt=z[Qt];Jt&&Jt.connect(wt)}}const Z=new q,Mt=new q;function L($,St,wt){Z.setFromMatrixPosition(St.matrixWorld),Mt.setFromMatrixPosition(wt.matrixWorld);const Qt=Z.distanceTo(Mt),Jt=St.projectionMatrix.elements,pt=wt.projectionMatrix.elements,ce=Jt[14]/(Jt[10]-1),F=Jt[14]/(Jt[10]+1),Oe=(Jt[9]+1)/Jt[5],oe=(Jt[9]-1)/Jt[5],se=(Jt[8]-1)/Jt[0],zt=(pt[8]+1)/pt[0],Ge=ce*se,Kt=ce*zt,_e=Qt/(-se+zt),$e=_e*-se;if(St.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX($e),$.translateZ(_e),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Jt[10]===-1)$.projectionMatrix.copy(St.projectionMatrix),$.projectionMatrixInverse.copy(St.projectionMatrixInverse);else{const tn=ce+_e,P=F+_e,T=Ge-$e,at=Kt+(Qt-$e),mt=Oe*F/P*tn,_t=oe*F/P*tn;$.projectionMatrix.makePerspective(T,at,mt,_t,tn,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function k($,St){St===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(St.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(l===null)return;let St=$.near,wt=$.far;M.texture!==null&&(M.depthNear>0&&(St=M.depthNear),M.depthFar>0&&(wt=M.depthFar)),Y.near=C.near=U.near=St,Y.far=C.far=U.far=wt,(lt!==Y.near||ft!==Y.far)&&(l.updateRenderState({depthNear:Y.near,depthFar:Y.far}),lt=Y.near,ft=Y.far),Y.layers.mask=$.layers.mask|6,U.layers.mask=Y.layers.mask&3,C.layers.mask=Y.layers.mask&5;const Qt=$.parent,Jt=Y.cameras;k(Y,Qt);for(let pt=0;pt<Jt.length;pt++)k(Jt[pt],Qt);Jt.length===2?L(Y,U,C):Y.projectionMatrix.copy(U.projectionMatrix),yt($,Y,Qt)};function yt($,St,wt){wt===null?$.matrix.copy(St.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(St.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(St.projectionMatrix),$.projectionMatrixInverse.copy(St.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Fd*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(y===null&&S===null))return g},this.setFoveation=function($){g=$,y!==null&&(y.fixedFoveation=$),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=$)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(Y)},this.getCameraTexture=function($){return x[$]};let bt=null;function Ut($,St){if(v=St.getViewerPose(p||f),E=St,v!==null){const wt=v.views;S!==null&&(t.setRenderTargetFramebuffer(D,S.framebuffer),t.setRenderTarget(D));let Qt=!1;wt.length!==Y.cameras.length&&(Y.cameras.length=0,Qt=!0);for(let F=0;F<wt.length;F++){const Oe=wt[F];let oe=null;if(S!==null)oe=S.getViewport(Oe);else{const zt=_.getViewSubImage(y,Oe);oe=zt.viewport,F===0&&(t.setRenderTargetTextures(D,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(D))}let se=V[F];se===void 0&&(se=new Si,se.layers.enable(F),se.viewport=new mn,V[F]=se),se.matrix.fromArray(Oe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Oe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(oe.x,oe.y,oe.width,oe.height),F===0&&(Y.matrix.copy(se.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Qt===!0&&Y.cameras.push(se)}const Jt=l.enabledFeatures;if(Jt&&Jt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){_=s.getBinding();const F=_.getDepthInformation(wt[0]);F&&F.isValid&&F.texture&&M.init(F,l.renderState)}if(Jt&&Jt.includes("camera-access")&&A){t.state.unbindTexture(),_=s.getBinding();for(let F=0;F<wt.length;F++){const Oe=wt[F].camera;if(Oe){let oe=x[Oe];oe||(oe=new Cv,x[Oe]=oe);const se=_.getCameraImage(Oe);oe.sourceTexture=se}}}}for(let wt=0;wt<z.length;wt++){const Qt=B[wt],Jt=z[wt];Qt!==null&&Jt!==void 0&&Jt.update(Qt,St,p||f)}bt&&bt($,St),St.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:St}),E=null}const Ft=new Nv;Ft.setAnimationLoop(Ut),this.setAnimationLoop=function($){bt=$},this.dispose=function(){}}}const Ns=new sa,DA=new ln;function UA(r,t){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,Ev(r)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,O,N,D){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),_(M,x)):x.isMeshPhongMaterial?(c(M,x),v(M,x)):x.isMeshStandardMaterial?(c(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,D)):x.isMeshMatcapMaterial?(c(M,x),E(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),A(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(f(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?g(M,x,O,N):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===ci&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===ci&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const O=t.get(x),N=O.envMap,D=O.envMapRotation;N&&(M.envMap.value=N,Ns.copy(D),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),M.envMapRotation.value.setFromMatrix4(DA.makeRotationFromEuler(Ns)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function f(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function g(M,x,O,N){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*O,M.scale.value=N*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function _(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,O){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ci&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=O.texture,M.transmissionSamplerSize.value.set(O.width,O.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function A(M,x){const O=t.get(x).light;M.referencePosition.value.setFromMatrixPosition(O.matrixWorld),M.nearDistance.value=O.shadow.camera.near,M.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function NA(r,t,i,s){let l={},c={},f=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function g(O,N){const D=N.program;s.uniformBlockBinding(O,D)}function p(O,N){let D=l[O.id];D===void 0&&(E(O),D=v(O),l[O.id]=D,O.addEventListener("dispose",M));const z=N.program;s.updateUBOMapping(O,z);const B=t.render.frame;c[O.id]!==B&&(y(O),c[O.id]=B)}function v(O){const N=_();O.__bindingPointIndex=N;const D=r.createBuffer(),z=O.__size,B=O.usage;return r.bindBuffer(r.UNIFORM_BUFFER,D),r.bufferData(r.UNIFORM_BUFFER,z,B),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,N,D),D}function _(){for(let O=0;O<d;O++)if(f.indexOf(O)===-1)return f.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(O){const N=l[O.id],D=O.uniforms,z=O.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let B=0,G=D.length;B<G;B++){const j=Array.isArray(D[B])?D[B]:[D[B]];for(let U=0,C=j.length;U<C;U++){const V=j[U];if(S(V,B,U,z)===!0){const Y=V.__offset,lt=Array.isArray(V.value)?V.value:[V.value];let ft=0;for(let ot=0;ot<lt.length;ot++){const I=lt[ot],et=A(I);typeof I=="number"||typeof I=="boolean"?(V.__data[0]=I,r.bufferSubData(r.UNIFORM_BUFFER,Y+ft,V.__data)):I.isMatrix3?(V.__data[0]=I.elements[0],V.__data[1]=I.elements[1],V.__data[2]=I.elements[2],V.__data[3]=0,V.__data[4]=I.elements[3],V.__data[5]=I.elements[4],V.__data[6]=I.elements[5],V.__data[7]=0,V.__data[8]=I.elements[6],V.__data[9]=I.elements[7],V.__data[10]=I.elements[8],V.__data[11]=0):(I.toArray(V.__data,ft),ft+=et.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,Y,V.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function S(O,N,D,z){const B=O.value,G=N+"_"+D;if(z[G]===void 0)return typeof B=="number"||typeof B=="boolean"?z[G]=B:z[G]=B.clone(),!0;{const j=z[G];if(typeof B=="number"||typeof B=="boolean"){if(j!==B)return z[G]=B,!0}else if(j.equals(B)===!1)return j.copy(B),!0}return!1}function E(O){const N=O.uniforms;let D=0;const z=16;for(let G=0,j=N.length;G<j;G++){const U=Array.isArray(N[G])?N[G]:[N[G]];for(let C=0,V=U.length;C<V;C++){const Y=U[C],lt=Array.isArray(Y.value)?Y.value:[Y.value];for(let ft=0,ot=lt.length;ft<ot;ft++){const I=lt[ft],et=A(I),Z=D%z,Mt=Z%et.boundary,L=Z+Mt;D+=Mt,L!==0&&z-L<et.storage&&(D+=z-L),Y.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=D,D+=et.storage}}}const B=D%z;return B>0&&(D+=z-B),O.__size=D,O.__cache={},this}function A(O){const N={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(N.boundary=4,N.storage=4):O.isVector2?(N.boundary=8,N.storage=8):O.isVector3||O.isColor?(N.boundary=16,N.storage=12):O.isVector4?(N.boundary=16,N.storage=16):O.isMatrix3?(N.boundary=48,N.storage=48):O.isMatrix4?(N.boundary=64,N.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),N}function M(O){const N=O.target;N.removeEventListener("dispose",M);const D=f.indexOf(N.__bindingPointIndex);f.splice(D,1),r.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function x(){for(const O in l)r.deleteBuffer(l[O]);f=[],l={},c={}}return{bind:g,update:p,dispose:x}}class LA{constructor(t={}){const{canvas:i=iM(),context:s=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:y=!1}=t;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=f;const E=new Uint32Array(4),A=new Int32Array(4);let M=null,x=null;const O=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let z=!1;this._outputColorSpace=yi;let B=0,G=0,j=null,U=-1,C=null;const V=new mn,Y=new mn;let lt=null;const ft=new Le(0);let ot=0,I=i.width,et=i.height,Z=1,Mt=null,L=null;const k=new mn(0,0,I,et),yt=new mn(0,0,I,et);let bt=!1;const Ut=new tp;let Ft=!1,$=!1;const St=new ln,wt=new q,Qt=new mn,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function ce(){return j===null?Z:1}let F=s;function Oe(w,K){return i.getContext(w,K)}try{const w={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${kd}`),i.addEventListener("webglcontextlost",Nt,!1),i.addEventListener("webglcontextrestored",Xt,!1),i.addEventListener("webglcontextcreationerror",Rt,!1),F===null){const K="webgl2";if(F=Oe(K,w),F===null)throw Oe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let oe,se,zt,Ge,Kt,_e,$e,tn,P,T,at,mt,_t,ht,jt,Lt,kt,qt,At,Ot,ne,Yt,Pt,ye;function W(){oe=new j1(F),oe.init(),Yt=new TA(F,oe),se=new I1(F,oe,t,Yt),zt=new EA(F,oe),se.reversedDepthBuffer&&y&&zt.buffers.depth.setReversed(!0),Ge=new W1(F),Kt=new uA,_e=new bA(F,oe,zt,Kt,se,Yt,Ge),$e=new B1(D),tn=new V1(D),P=new JM(F),Pt=new O1(F,P),T=new k1(F,P,Ge,Pt),at=new Y1(F,T,P,Ge),At=new q1(F,se,_e),Lt=new z1(Kt),mt=new cA(D,$e,tn,oe,se,Pt,Lt),_t=new UA(D,Kt),ht=new hA,jt=new vA(oe),qt=new L1(D,$e,tn,zt,at,S,g),kt=new SA(D,at,se),ye=new NA(F,Ge,se,zt),Ot=new P1(F,oe,Ge),ne=new X1(F,oe,Ge),Ge.programs=mt.programs,D.capabilities=se,D.extensions=oe,D.properties=Kt,D.renderLists=ht,D.shadowMap=kt,D.state=zt,D.info=Ge}W();const Ct=new CA(D,F);this.xr=Ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(I,et,!1))},this.getSize=function(w){return w.set(I,et)},this.setSize=function(w,K,ct=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=w,et=K,i.width=Math.floor(w*Z),i.height=Math.floor(K*Z),ct===!0&&(i.style.width=w+"px",i.style.height=K+"px"),this.setViewport(0,0,w,K)},this.getDrawingBufferSize=function(w){return w.set(I*Z,et*Z).floor()},this.setDrawingBufferSize=function(w,K,ct){I=w,et=K,Z=ct,i.width=Math.floor(w*ct),i.height=Math.floor(K*ct),this.setViewport(0,0,w,K)},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(k)},this.setViewport=function(w,K,ct,ut){w.isVector4?k.set(w.x,w.y,w.z,w.w):k.set(w,K,ct,ut),zt.viewport(V.copy(k).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(yt)},this.setScissor=function(w,K,ct,ut){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,K,ct,ut),zt.scissor(Y.copy(yt).multiplyScalar(Z).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(w){zt.setScissorTest(bt=w)},this.setOpaqueSort=function(w){Mt=w},this.setTransparentSort=function(w){L=w},this.getClearColor=function(w){return w.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(w=!0,K=!0,ct=!0){let ut=0;if(w){let J=!1;if(j!==null){const Dt=j.texture.format;J=Dt===Qd||Dt===Kd||Dt===Zd}if(J){const Dt=j.texture.type,Bt=Dt===aa||Dt===Hs||Dt===$o||Dt===tl||Dt===qd||Dt===Yd,te=qt.getClearColor(),Ht=qt.getClearAlpha(),fe=te.r,me=te.g,ae=te.b;Bt?(E[0]=fe,E[1]=me,E[2]=ae,E[3]=Ht,F.clearBufferuiv(F.COLOR,0,E)):(A[0]=fe,A[1]=me,A[2]=ae,A[3]=Ht,F.clearBufferiv(F.COLOR,0,A))}else ut|=F.COLOR_BUFFER_BIT}K&&(ut|=F.DEPTH_BUFFER_BIT),ct&&(ut|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Nt,!1),i.removeEventListener("webglcontextrestored",Xt,!1),i.removeEventListener("webglcontextcreationerror",Rt,!1),qt.dispose(),ht.dispose(),jt.dispose(),Kt.dispose(),$e.dispose(),tn.dispose(),at.dispose(),Pt.dispose(),ye.dispose(),mt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Zt),Ct.removeEventListener("sessionend",le),It.stop()};function Nt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const w=Ge.autoReset,K=kt.enabled,ct=kt.autoUpdate,ut=kt.needsUpdate,J=kt.type;W(),Ge.autoReset=w,kt.enabled=K,kt.autoUpdate=ct,kt.needsUpdate=ut,kt.type=J}function Rt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function vt(w){const K=w.target;K.removeEventListener("dispose",vt),$t(K)}function $t(w){de(w),Kt.remove(w)}function de(w){const K=Kt.get(w).programs;K!==void 0&&(K.forEach(function(ct){mt.releaseProgram(ct)}),w.isShaderMaterial&&mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,K,ct,ut,J,Dt){K===null&&(K=Jt);const Bt=J.isMesh&&J.matrixWorld.determinant()<0,te=vn(w,K,ct,ut,J);zt.setMaterial(ut,Bt);let Ht=ct.index,fe=1;if(ut.wireframe===!0){if(Ht=T.getWireframeAttribute(ct),Ht===void 0)return;fe=2}const me=ct.drawRange,ae=ct.attributes.position;let Ee=me.start*fe,Ie=(me.start+me.count)*fe;Dt!==null&&(Ee=Math.max(Ee,Dt.start*fe),Ie=Math.min(Ie,(Dt.start+Dt.count)*fe)),Ht!==null?(Ee=Math.max(Ee,0),Ie=Math.min(Ie,Ht.count)):ae!=null&&(Ee=Math.max(Ee,0),Ie=Math.min(Ie,ae.count));const rn=Ie-Ee;if(rn<0||rn===1/0)return;Pt.setup(J,ut,te,ct,Ht);let ke,be=Ot;if(Ht!==null&&(ke=P.get(Ht),be=ne,be.setIndex(ke)),J.isMesh)ut.wireframe===!0?(zt.setLineWidth(ut.wireframeLinewidth*ce()),be.setMode(F.LINES)):be.setMode(F.TRIANGLES);else if(J.isLine){let ue=ut.linewidth;ue===void 0&&(ue=1),zt.setLineWidth(ue*ce()),J.isLineSegments?be.setMode(F.LINES):J.isLineLoop?be.setMode(F.LINE_LOOP):be.setMode(F.LINE_STRIP)}else J.isPoints?be.setMode(F.POINTS):J.isSprite&&be.setMode(F.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)il("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))be.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const ue=J._multiDrawStarts,an=J._multiDrawCounts,De=J._multiDrawCount,jn=Ht?P.get(Ht).bytesPerElement:1,Ni=Kt.get(ut).currentProgram.getUniforms();for(let Kn=0;Kn<De;Kn++)Ni.setValue(F,"_gl_DrawID",Kn),be.render(ue[Kn]/jn,an[Kn])}else if(J.isInstancedMesh)be.renderInstances(Ee,rn,J.count);else if(ct.isInstancedBufferGeometry){const ue=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,an=Math.min(ct.instanceCount,ue);be.renderInstances(Ee,rn,an)}else be.render(Ee,rn)};function nt(w,K,ct){w.transparent===!0&&w.side===Vi&&w.forceSinglePass===!1?(w.side=ci,w.needsUpdate=!0,sn(w,K,ct),w.side=ls,w.needsUpdate=!0,sn(w,K,ct),w.side=Vi):sn(w,K,ct)}this.compile=function(w,K,ct=null){ct===null&&(ct=w),x=jt.get(ct),x.init(K),N.push(x),ct.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),w!==ct&&w.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();const ut=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Dt=J.material;if(Dt)if(Array.isArray(Dt))for(let Bt=0;Bt<Dt.length;Bt++){const te=Dt[Bt];nt(te,ct,J),ut.add(te)}else nt(Dt,ct,J),ut.add(Dt)}),x=N.pop(),ut},this.compileAsync=function(w,K,ct=null){const ut=this.compile(w,K,ct);return new Promise(J=>{function Dt(){if(ut.forEach(function(Bt){Kt.get(Bt).currentProgram.isReady()&&ut.delete(Bt)}),ut.size===0){J(w);return}setTimeout(Dt,10)}oe.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let dt=null;function Tt(w){dt&&dt(w)}function Zt(){It.stop()}function le(){It.start()}const It=new Nv;It.setAnimationLoop(Tt),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(w){dt=w,Ct.setAnimationLoop(w),w===null?It.stop():It.start()},Ct.addEventListener("sessionstart",Zt),Ct.addEventListener("sessionend",le),this.render=function(w,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(K),K=Ct.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,K,j),x=jt.get(w,N.length),x.init(K),N.push(x),St.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Ut.setFromProjectionMatrix(St,na,K.reversedDepth),$=this.localClippingEnabled,Ft=Lt.init(this.clippingPlanes,$),M=ht.get(w,O.length),M.init(),O.push(M),Ct.enabled===!0&&Ct.isPresenting===!0){const Dt=D.xr.getDepthSensingMesh();Dt!==null&&Vt(Dt,K,-1/0,D.sortObjects)}Vt(w,K,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(Mt,L),pt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,pt&&qt.addToRenderList(M,w),this.info.render.frame++,Ft===!0&&Lt.beginShadows();const ct=x.state.shadowsArray;kt.render(ct,w,K),Ft===!0&&Lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=M.opaque,J=M.transmissive;if(x.setupLights(),K.isArrayCamera){const Dt=K.cameras;if(J.length>0)for(let Bt=0,te=Dt.length;Bt<te;Bt++){const Ht=Dt[Bt];pe(ut,J,w,Ht)}pt&&qt.render(w);for(let Bt=0,te=Dt.length;Bt<te;Bt++){const Ht=Dt[Bt];Ae(M,w,Ht,Ht.viewport)}}else J.length>0&&pe(ut,J,w,K),pt&&qt.render(w),Ae(M,w,K);j!==null&&G===0&&(_e.updateMultisampleRenderTarget(j),_e.updateRenderTargetMipmap(j)),w.isScene===!0&&w.onAfterRender(D,w,K),Pt.resetDefaultState(),U=-1,C=null,N.pop(),N.length>0?(x=N[N.length-1],Ft===!0&&Lt.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,O.pop(),O.length>0?M=O[O.length-1]:M=null};function Vt(w,K,ct,ut){if(w.visible===!1)return;if(w.layers.test(K.layers)){if(w.isGroup)ct=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(K);else if(w.isLight)x.pushLight(w),w.castShadow&&x.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ut.intersectsSprite(w)){ut&&Qt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(St);const Bt=at.update(w),te=w.material;te.visible&&M.push(w,Bt,te,ct,Qt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ut.intersectsObject(w))){const Bt=at.update(w),te=w.material;if(ut&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Qt.copy(w.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Qt.copy(Bt.boundingSphere.center)),Qt.applyMatrix4(w.matrixWorld).applyMatrix4(St)),Array.isArray(te)){const Ht=Bt.groups;for(let fe=0,me=Ht.length;fe<me;fe++){const ae=Ht[fe],Ee=te[ae.materialIndex];Ee&&Ee.visible&&M.push(w,Bt,Ee,ct,Qt.z,ae)}}else te.visible&&M.push(w,Bt,te,ct,Qt.z,null)}}const Dt=w.children;for(let Bt=0,te=Dt.length;Bt<te;Bt++)Vt(Dt[Bt],K,ct,ut)}function Ae(w,K,ct,ut){const J=w.opaque,Dt=w.transmissive,Bt=w.transparent;x.setupLightsView(ct),Ft===!0&&Lt.setGlobalState(D.clippingPlanes,ct),ut&&zt.viewport(V.copy(ut)),J.length>0&&He(J,K,ct),Dt.length>0&&He(Dt,K,ct),Bt.length>0&&He(Bt,K,ct),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function pe(w,K,ct,ut){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ut.id]===void 0&&(x.state.transmissionRenderTarget[ut.id]=new cs(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?al:aa,minFilter:Fs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace}));const Dt=x.state.transmissionRenderTarget[ut.id],Bt=ut.viewport||V;Dt.setSize(Bt.z*D.transmissionResolutionScale,Bt.w*D.transmissionResolutionScale);const te=D.getRenderTarget(),Ht=D.getActiveCubeFace(),fe=D.getActiveMipmapLevel();D.setRenderTarget(Dt),D.getClearColor(ft),ot=D.getClearAlpha(),ot<1&&D.setClearColor(16777215,.5),D.clear(),pt&&qt.render(ct);const me=D.toneMapping;D.toneMapping=os;const ae=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),x.setupLightsView(ut),Ft===!0&&Lt.setGlobalState(D.clippingPlanes,ut),He(w,ct,ut),_e.updateMultisampleRenderTarget(Dt),_e.updateRenderTargetMipmap(Dt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ie=0,rn=K.length;Ie<rn;Ie++){const ke=K[Ie],be=ke.object,ue=ke.geometry,an=ke.material,De=ke.group;if(an.side===Vi&&be.layers.test(ut.layers)){const jn=an.side;an.side=ci,an.needsUpdate=!0,Vn(be,ct,ut,ue,an,De),an.side=jn,an.needsUpdate=!0,Ee=!0}}Ee===!0&&(_e.updateMultisampleRenderTarget(Dt),_e.updateRenderTargetMipmap(Dt))}D.setRenderTarget(te,Ht,fe),D.setClearColor(ft,ot),ae!==void 0&&(ut.viewport=ae),D.toneMapping=me}function He(w,K,ct){const ut=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Dt=w.length;J<Dt;J++){const Bt=w[J],te=Bt.object,Ht=Bt.geometry,fe=Bt.group;let me=Bt.material;me.allowOverride===!0&&ut!==null&&(me=ut),te.layers.test(ct.layers)&&Vn(te,K,ct,Ht,me,fe)}}function Vn(w,K,ct,ut,J,Dt){w.onBeforeRender(D,K,ct,ut,J,Dt),w.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(D,K,ct,ut,w,Dt),J.transparent===!0&&J.side===Vi&&J.forceSinglePass===!1?(J.side=ci,J.needsUpdate=!0,D.renderBufferDirect(ct,K,ut,J,w,Dt),J.side=ls,J.needsUpdate=!0,D.renderBufferDirect(ct,K,ut,J,w,Dt),J.side=Vi):D.renderBufferDirect(ct,K,ut,J,w,Dt),w.onAfterRender(D,K,ct,ut,J,Dt)}function sn(w,K,ct){K.isScene!==!0&&(K=Jt);const ut=Kt.get(w),J=x.state.lights,Dt=x.state.shadowsArray,Bt=J.state.version,te=mt.getParameters(w,J.state,Dt,K,ct),Ht=mt.getProgramCacheKey(te);let fe=ut.programs;ut.environment=w.isMeshStandardMaterial?K.environment:null,ut.fog=K.fog,ut.envMap=(w.isMeshStandardMaterial?tn:$e).get(w.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&w.envMap===null?K.environmentRotation:w.envMapRotation,fe===void 0&&(w.addEventListener("dispose",vt),fe=new Map,ut.programs=fe);let me=fe.get(Ht);if(me!==void 0){if(ut.currentProgram===me&&ut.lightsStateVersion===Bt)return en(w,te),me}else te.uniforms=mt.getUniforms(w),w.onBeforeCompile(te,D),me=mt.acquireProgram(te,Ht),fe.set(Ht,me),ut.uniforms=te.uniforms;const ae=ut.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ae.clippingPlanes=Lt.uniform),en(w,te),ut.needsLights=Pn(w),ut.lightsStateVersion=Bt,ut.needsLights&&(ae.ambientLightColor.value=J.state.ambient,ae.lightProbe.value=J.state.probe,ae.directionalLights.value=J.state.directional,ae.directionalLightShadows.value=J.state.directionalShadow,ae.spotLights.value=J.state.spot,ae.spotLightShadows.value=J.state.spotShadow,ae.rectAreaLights.value=J.state.rectArea,ae.ltc_1.value=J.state.rectAreaLTC1,ae.ltc_2.value=J.state.rectAreaLTC2,ae.pointLights.value=J.state.point,ae.pointLightShadows.value=J.state.pointShadow,ae.hemisphereLights.value=J.state.hemi,ae.directionalShadowMap.value=J.state.directionalShadowMap,ae.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ae.spotShadowMap.value=J.state.spotShadowMap,ae.spotLightMatrix.value=J.state.spotLightMatrix,ae.spotLightMap.value=J.state.spotLightMap,ae.pointShadowMap.value=J.state.pointShadowMap,ae.pointShadowMatrix.value=J.state.pointShadowMatrix),ut.currentProgram=me,ut.uniformsList=null,me}function Ke(w){if(w.uniformsList===null){const K=w.currentProgram.getUniforms();w.uniformsList=qc.seqWithValue(K.seq,w.uniforms)}return w.uniformsList}function en(w,K){const ct=Kt.get(w);ct.outputColorSpace=K.outputColorSpace,ct.batching=K.batching,ct.batchingColor=K.batchingColor,ct.instancing=K.instancing,ct.instancingColor=K.instancingColor,ct.instancingMorph=K.instancingMorph,ct.skinning=K.skinning,ct.morphTargets=K.morphTargets,ct.morphNormals=K.morphNormals,ct.morphColors=K.morphColors,ct.morphTargetsCount=K.morphTargetsCount,ct.numClippingPlanes=K.numClippingPlanes,ct.numIntersection=K.numClipIntersection,ct.vertexAlphas=K.vertexAlphas,ct.vertexTangents=K.vertexTangents,ct.toneMapping=K.toneMapping}function vn(w,K,ct,ut,J){K.isScene!==!0&&(K=Jt),_e.resetTextureUnits();const Dt=K.fog,Bt=ut.isMeshStandardMaterial?K.environment:null,te=j===null?D.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xr,Ht=(ut.isMeshStandardMaterial?tn:$e).get(ut.envMap||Bt),fe=ut.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,me=!!ct.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),ae=!!ct.morphAttributes.position,Ee=!!ct.morphAttributes.normal,Ie=!!ct.morphAttributes.color;let rn=os;ut.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rn=D.toneMapping);const ke=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,be=ke!==void 0?ke.length:0,ue=Kt.get(ut),an=x.state.lights;if(Ft===!0&&($===!0||w!==C)){const fn=w===C&&ut.id===U;Lt.setState(ut,w,fn)}let De=!1;ut.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==an.state.version||ue.outputColorSpace!==te||J.isBatchedMesh&&ue.batching===!1||!J.isBatchedMesh&&ue.batching===!0||J.isBatchedMesh&&ue.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ue.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ue.instancing===!1||!J.isInstancedMesh&&ue.instancing===!0||J.isSkinnedMesh&&ue.skinning===!1||!J.isSkinnedMesh&&ue.skinning===!0||J.isInstancedMesh&&ue.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ue.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ue.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ue.instancingMorph===!1&&J.morphTexture!==null||ue.envMap!==Ht||ut.fog===!0&&ue.fog!==Dt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==Lt.numPlanes||ue.numIntersection!==Lt.numIntersection)||ue.vertexAlphas!==fe||ue.vertexTangents!==me||ue.morphTargets!==ae||ue.morphNormals!==Ee||ue.morphColors!==Ie||ue.toneMapping!==rn||ue.morphTargetsCount!==be)&&(De=!0):(De=!0,ue.__version=ut.version);let jn=ue.currentProgram;De===!0&&(jn=sn(ut,K,J));let Ni=!1,Kn=!1,Cn=!1;const Qe=jn.getUniforms(),Qn=ue.uniforms;if(zt.useProgram(jn.program)&&(Ni=!0,Kn=!0,Cn=!0),ut.id!==U&&(U=ut.id,Kn=!0),Ni||C!==w){zt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Qe.setValue(F,"projectionMatrix",w.projectionMatrix),Qe.setValue(F,"viewMatrix",w.matrixWorldInverse);const In=Qe.map.cameraPosition;In!==void 0&&In.setValue(F,wt.setFromMatrixPosition(w.matrixWorld)),se.logarithmicDepthBuffer&&Qe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Qe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,Kn=!0,Cn=!0)}if(J.isSkinnedMesh){Qe.setOptional(F,J,"bindMatrix"),Qe.setOptional(F,J,"bindMatrixInverse");const fn=J.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Qe.setValue(F,"boneTexture",fn.boneTexture,_e))}J.isBatchedMesh&&(Qe.setOptional(F,J,"batchingTexture"),Qe.setValue(F,"batchingTexture",J._matricesTexture,_e),Qe.setOptional(F,J,"batchingIdTexture"),Qe.setValue(F,"batchingIdTexture",J._indirectTexture,_e),Qe.setOptional(F,J,"batchingColorTexture"),J._colorsTexture!==null&&Qe.setValue(F,"batchingColorTexture",J._colorsTexture,_e));const kn=ct.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&At.update(J,ct,jn),(Kn||ue.receiveShadow!==J.receiveShadow)&&(ue.receiveShadow=J.receiveShadow,Qe.setValue(F,"receiveShadow",J.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Qn.envMap.value=Ht,Qn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&K.environment!==null&&(Qn.envMapIntensity.value=K.environmentIntensity),Kn&&(Qe.setValue(F,"toneMappingExposure",D.toneMappingExposure),ue.needsLights&&Zn(Qn,Cn),Dt&&ut.fog===!0&&_t.refreshFogUniforms(Qn,Dt),_t.refreshMaterialUniforms(Qn,ut,Z,et,x.state.transmissionRenderTarget[w.id]),qc.upload(F,Ke(ue),Qn,_e)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(qc.upload(F,Ke(ue),Qn,_e),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Qe.setValue(F,"center",J.center),Qe.setValue(F,"modelViewMatrix",J.modelViewMatrix),Qe.setValue(F,"normalMatrix",J.normalMatrix),Qe.setValue(F,"modelMatrix",J.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const fn=ut.uniformsGroups;for(let In=0,ks=fn.length;In<ks;In++){const ni=fn[In];ye.update(ni,jn),ye.bind(ni,jn)}}return jn}function Zn(w,K){w.ambientLightColor.needsUpdate=K,w.lightProbe.needsUpdate=K,w.directionalLights.needsUpdate=K,w.directionalLightShadows.needsUpdate=K,w.pointLights.needsUpdate=K,w.pointLightShadows.needsUpdate=K,w.spotLights.needsUpdate=K,w.spotLightShadows.needsUpdate=K,w.rectAreaLights.needsUpdate=K,w.hemisphereLights.needsUpdate=K}function Pn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,K,ct){const ut=Kt.get(w);ut.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Kt.get(w.texture).__webglTexture=K,Kt.get(w.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:ct,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,K){const ct=Kt.get(w);ct.__webglFramebuffer=K,ct.__useDefaultFramebuffer=K===void 0};const cn=F.createFramebuffer();this.setRenderTarget=function(w,K=0,ct=0){j=w,B=K,G=ct;let ut=!0,J=null,Dt=!1,Bt=!1;if(w){const Ht=Kt.get(w);if(Ht.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(F.FRAMEBUFFER,null),ut=!1;else if(Ht.__webglFramebuffer===void 0)_e.setupRenderTarget(w);else if(Ht.__hasExternalTextures)_e.rebindTextures(w,Kt.get(w.texture).__webglTexture,Kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ae=w.depthTexture;if(Ht.__boundDepthTexture!==ae){if(ae!==null&&Kt.has(ae)&&(w.width!==ae.image.width||w.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(w)}}const fe=w.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(Bt=!0);const me=Kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(me[K])?J=me[K][ct]:J=me[K],Dt=!0):w.samples>0&&_e.useMultisampledRTT(w)===!1?J=Kt.get(w).__webglMultisampledFramebuffer:Array.isArray(me)?J=me[ct]:J=me,V.copy(w.viewport),Y.copy(w.scissor),lt=w.scissorTest}else V.copy(k).multiplyScalar(Z).floor(),Y.copy(yt).multiplyScalar(Z).floor(),lt=bt;if(ct!==0&&(J=cn),zt.bindFramebuffer(F.FRAMEBUFFER,J)&&ut&&zt.drawBuffers(w,J),zt.viewport(V),zt.scissor(Y),zt.setScissorTest(lt),Dt){const Ht=Kt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ht.__webglTexture,ct)}else if(Bt){const Ht=K;for(let fe=0;fe<w.textures.length;fe++){const me=Kt.get(w.textures[fe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+fe,me.__webglTexture,ct,Ht)}}else if(w!==null&&ct!==0){const Ht=Kt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ht.__webglTexture,ct)}U=-1},this.readRenderTargetPixels=function(w,K,ct,ut,J,Dt,Bt,te=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ht=Ht[Bt]),Ht){zt.bindFramebuffer(F.FRAMEBUFFER,Ht);try{const fe=w.textures[te],me=fe.format,ae=fe.type;if(!se.textureFormatReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=w.width-ut&&ct>=0&&ct<=w.height-J&&(w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+te),F.readPixels(K,ct,ut,J,Yt.convert(me),Yt.convert(ae),Dt))}finally{const fe=j!==null?Kt.get(j).__webglFramebuffer:null;zt.bindFramebuffer(F.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(w,K,ct,ut,J,Dt,Bt,te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ht=Ht[Bt]),Ht)if(K>=0&&K<=w.width-ut&&ct>=0&&ct<=w.height-J){zt.bindFramebuffer(F.FRAMEBUFFER,Ht);const fe=w.textures[te],me=fe.format,ae=fe.type;if(!se.textureFormatReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.bufferData(F.PIXEL_PACK_BUFFER,Dt.byteLength,F.STREAM_READ),w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+te),F.readPixels(K,ct,ut,J,Yt.convert(me),Yt.convert(ae),0);const Ie=j!==null?Kt.get(j).__webglFramebuffer:null;zt.bindFramebuffer(F.FRAMEBUFFER,Ie);const rn=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await aM(F,rn,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Dt),F.deleteBuffer(Ee),F.deleteSync(rn),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,K=null,ct=0){const ut=Math.pow(2,-ct),J=Math.floor(w.image.width*ut),Dt=Math.floor(w.image.height*ut),Bt=K!==null?K.x:0,te=K!==null?K.y:0;_e.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,ct,0,0,Bt,te,J,Dt),zt.unbindTexture()};const ie=F.createFramebuffer(),Ui=F.createFramebuffer();this.copyTextureToTexture=function(w,K,ct=null,ut=null,J=0,Dt=null){Dt===null&&(J!==0?(il("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=J,J=0):Dt=0);let Bt,te,Ht,fe,me,ae,Ee,Ie,rn;const ke=w.isCompressedTexture?w.mipmaps[Dt]:w.image;if(ct!==null)Bt=ct.max.x-ct.min.x,te=ct.max.y-ct.min.y,Ht=ct.isBox3?ct.max.z-ct.min.z:1,fe=ct.min.x,me=ct.min.y,ae=ct.isBox3?ct.min.z:0;else{const kn=Math.pow(2,-J);Bt=Math.floor(ke.width*kn),te=Math.floor(ke.height*kn),w.isDataArrayTexture?Ht=ke.depth:w.isData3DTexture?Ht=Math.floor(ke.depth*kn):Ht=1,fe=0,me=0,ae=0}ut!==null?(Ee=ut.x,Ie=ut.y,rn=ut.z):(Ee=0,Ie=0,rn=0);const be=Yt.convert(K.format),ue=Yt.convert(K.type);let an;K.isData3DTexture?(_e.setTexture3D(K,0),an=F.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(_e.setTexture2DArray(K,0),an=F.TEXTURE_2D_ARRAY):(_e.setTexture2D(K,0),an=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,K.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,K.unpackAlignment);const De=F.getParameter(F.UNPACK_ROW_LENGTH),jn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ni=F.getParameter(F.UNPACK_SKIP_PIXELS),Kn=F.getParameter(F.UNPACK_SKIP_ROWS),Cn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ke.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ke.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,fe),F.pixelStorei(F.UNPACK_SKIP_ROWS,me),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ae);const Qe=w.isDataArrayTexture||w.isData3DTexture,Qn=K.isDataArrayTexture||K.isData3DTexture;if(w.isDepthTexture){const kn=Kt.get(w),fn=Kt.get(K),In=Kt.get(kn.__renderTarget),ks=Kt.get(fn.__renderTarget);zt.bindFramebuffer(F.READ_FRAMEBUFFER,In.__webglFramebuffer),zt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ks.__webglFramebuffer);for(let ni=0;ni<Ht;ni++)Qe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.get(w).__webglTexture,J,ae+ni),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.get(K).__webglTexture,Dt,rn+ni)),F.blitFramebuffer(fe,me,Bt,te,Ee,Ie,Bt,te,F.DEPTH_BUFFER_BIT,F.NEAREST);zt.bindFramebuffer(F.READ_FRAMEBUFFER,null),zt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||Kt.has(w)){const kn=Kt.get(w),fn=Kt.get(K);zt.bindFramebuffer(F.READ_FRAMEBUFFER,ie),zt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ui);for(let In=0;In<Ht;In++)Qe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kn.__webglTexture,J,ae+In):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kn.__webglTexture,J),Qn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fn.__webglTexture,Dt,rn+In):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fn.__webglTexture,Dt),J!==0?F.blitFramebuffer(fe,me,Bt,te,Ee,Ie,Bt,te,F.COLOR_BUFFER_BIT,F.NEAREST):Qn?F.copyTexSubImage3D(an,Dt,Ee,Ie,rn+In,fe,me,Bt,te):F.copyTexSubImage2D(an,Dt,Ee,Ie,fe,me,Bt,te);zt.bindFramebuffer(F.READ_FRAMEBUFFER,null),zt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Qn?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(an,Dt,Ee,Ie,rn,Bt,te,Ht,be,ue,ke.data):K.isCompressedArrayTexture?F.compressedTexSubImage3D(an,Dt,Ee,Ie,rn,Bt,te,Ht,be,ke.data):F.texSubImage3D(an,Dt,Ee,Ie,rn,Bt,te,Ht,be,ue,ke):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Dt,Ee,Ie,Bt,te,be,ue,ke.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Dt,Ee,Ie,ke.width,ke.height,be,ke.data):F.texSubImage2D(F.TEXTURE_2D,Dt,Ee,Ie,Bt,te,be,ue,ke);F.pixelStorei(F.UNPACK_ROW_LENGTH,De),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,jn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ni),F.pixelStorei(F.UNPACK_SKIP_ROWS,Kn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Cn),Dt===0&&K.generateMipmaps&&F.generateMipmap(an),zt.unbindTexture()},this.initRenderTarget=function(w){Kt.get(w).__webglFramebuffer===void 0&&_e.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?_e.setTextureCube(w,0):w.isData3DTexture?_e.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?_e.setTexture2DArray(w,0):_e.setTexture2D(w,0),zt.unbindTexture()},this.resetState=function(){B=0,G=0,j=null,zt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return na}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),i.unpackColorSpace=Be._getUnpackColorSpace()}}const Y0={type:"change"},sp={type:"start"},zv={type:"end"},Hc=new eu,Z0=new is,OA=Math.cos(70*nM.DEG2RAD),Tn=new q,li=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xh=1e-6;class PA extends KM{constructor(t,i=null){super(t,i),this.state=Ze.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fr.ROTATE,MIDDLE:Fr.DOLLY,RIGHT:Fr.PAN},this.touches={ONE:Ir.ROTATE,TWO:Ir.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Gs,this._lastTargetPosition=new q,this._quat=new Gs().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new M0,this._sphericalDelta=new M0,this._scale=1,this._panOffset=new q,this._rotateStart=new xe,this._rotateEnd=new xe,this._rotateDelta=new xe,this._panStart=new xe,this._panEnd=new xe,this._panDelta=new xe,this._dollyStart=new xe,this._dollyEnd=new xe,this._dollyDelta=new xe,this._dollyDirection=new q,this._mouse=new xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zA.bind(this),this._onPointerDown=IA.bind(this),this._onPointerUp=BA.bind(this),this._onContextMenu=XA.bind(this),this._onMouseWheel=GA.bind(this),this._onKeyDown=VA.bind(this),this._onTouchStart=jA.bind(this),this._onTouchMove=kA.bind(this),this._onMouseDown=FA.bind(this),this._onMouseMove=HA.bind(this),this._interceptControlDown=WA.bind(this),this._interceptControlUp=qA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Y0),this.update(),this.state=Ze.NONE}update(t=null){const i=this.object.position;Tn.copy(i).sub(this.target),Tn.applyQuaternion(this._quat),this._spherical.setFromVector3(Tn),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=li:s>Math.PI&&(s-=li),l<-Math.PI?l+=li:l>Math.PI&&(l-=li),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=f!=this._spherical.radius}if(Tn.setFromSpherical(this._spherical),Tn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const d=Tn.length();f=this._clampDistance(d*this._scale);const g=d-f;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),c=!!g}else if(this.object.isOrthographicCamera){const d=new q(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=g!==this.object.zoom;const p=new q(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),f=Tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(Hc.origin.copy(this.object.position),Hc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hc.direction))<OA?this.object.lookAt(this.target):(Z0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hc.intersectPlane(Z0,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>Xh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xh||this._lastTargetPosition.distanceToSquared(this.target)>Xh?(this.dispatchEvent(Y0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?li/60*this.autoRotateSpeed*t:li/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){Tn.setFromMatrixColumn(i,0),Tn.multiplyScalar(-t),this._panOffset.add(Tn)}_panUp(t,i){this.screenSpacePanning===!0?Tn.setFromMatrixColumn(i,1):(Tn.setFromMatrixColumn(i,0),Tn.crossVectors(this.object.up,Tn)),Tn.multiplyScalar(t),this._panOffset.add(Tn)}_pan(t,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Tn.copy(l).sub(this.target);let c=Tn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=t-s.left,c=i-s.top,f=s.width,d=s.height;this._mouse.x=l/f*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(li*this._rotateDelta.x/i.clientHeight),this._rotateUp(li*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),l=.5*(t.pageX+s.x),c=.5*(t.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(li*this._rotateDelta.x/i.clientHeight),this._rotateUp(li*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(t.pageX+i.x)*.5,d=(t.pageY+i.y)*.5;this._updateZoomParameters(f,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new xe,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function IA(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function zA(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function BA(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zv),this.state=Ze.NONE;break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function FA(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=Ze.DOLLY;break;case Fr.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Ze.ROTATE}break;case Fr.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(sp)}function HA(r){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function GA(r){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(r.preventDefault(),this.dispatchEvent(sp),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(zv))}function VA(r){this.enabled!==!1&&this._handleKeyDown(r)}function jA(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Ir.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=Ze.TOUCH_ROTATE;break;case Ir.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case Ir.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=Ze.TOUCH_DOLLY_PAN;break;case Ir.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(sp)}function kA(r){switch(this._trackPointer(r),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=Ze.NONE}}function XA(r){this.enabled!==!1&&r.preventDefault()}function WA(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qA(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const K0=[6.5,12.5,21.5],$i=7.4,Di=8.6,pn=-1.2,Fi=3,Gi={N:{name:"Sensor north",at:[0,1.9,-6.4]},E:{name:"Sensor east",at:[4.8,1.9,0]},S:{name:"Sensor south",at:[.6,1.9,6.4]},W:{name:"Sensor west",at:[-4.8,1.9,0]},edge:{name:"Edge device + camera",at:[8.4,5,9.4]},gun:{name:"Dust gun",at:[-3,2,5]},light:{name:"Street light sensor",at:[-9,3.6,8]},wind:{name:"Wind sensor",at:[4.7,3.7,-6.3]}},Wh=["N","E","S","W"],Mn=(r,t={})=>new GM({color:r,...t});function Bv(r,{onLabels:t,onVision:i}={}){const s=new LA({canvas:r,antialias:!0});s.setPixelRatio(Math.min(devicePixelRatio||1,2)),s.shadowMap.enabled=!0,s.shadowMap.type=sv;const l=new CM,c=new Le("#cfe3ea");l.background=c,l.fog=new $d(c,45,110);const f=new Si(42,1,.1,200);f.position.set(...K0);const d=new PA(f,r);d.target.set(0,2.4,0),d.enableDamping=!0,d.maxPolarAngle=1.5,d.minDistance=6,d.maxDistance=45,r.style.touchAction="pan-y",l.add(new XM("#ffffff","#b98a6a",1.7));const g=new YM("#fff1dc",2.2);g.position.set(14,22,10),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),Object.assign(g.shadow.camera,{left:-18,right:18,top:18,bottom:-18,far:60}),l.add(g);const p=(nt,dt,Tt,Zt,le=0,It=0,Vt=0,Ae=l)=>{const pe=new Hn(new qr(nt,dt,Tt),Zt);return pe.position.set(le,It,Vt),pe.castShadow=pe.receiveShadow=!0,Ae.add(pe),pe},v=(nt,dt,Tt,Zt,le,It,Vt,Ae=l,pe=14)=>{const He=new Hn(new nu(nt,dt,Tt,pe),Zt);return He.position.set(le,It,Vt),He.castShadow=!0,Ae.add(He),He},_={soil:Mn("#a9532f"),land:Mn("#c98f6a"),road:Mn("#5b5a58"),conc:Mn("#a8a49c"),brick:Mn("#b4512f"),plaster:Mn("#cfc7b8"),paint:Mn("#f3d9a4"),glass:Mn("#3f5a66"),steel:Mn("#6c7177"),dark:Mn("#2b2b2b"),net:Mn("#1f7a4d",{transparent:!0,opacity:.42,side:Vi,depthWrite:!1}),white:Mn("#f4f2ec"),yellow:Mn("#f0b323"),leaf:Mn("#3f7d3a"),blue:Mn("#2f7fb5"),rubble:Mn("#968c80"),pit:Mn("#6f3018")};p(120,.2,120,_.land,0,-.25,0),p(9.1,.12,12.2,_.soil,0,-.08,0),p(120,.06,6,_.road,0,-.1,10.6);for(let nt=-40;nt<40;nt+=4)p(1.6,.02,.12,_.white,nt,-.06,10.6);for(const[nt,dt,Tt,Zt]of[[-11,8,6.4,"#d9b28c"],[13.2,8,6.4,"#b9c7bd"],[-21,8,9.2,"#c9a7a0"],[23.2,8,9.2,"#d8cda9"]]){const le=Mn(Zt);p(dt,Tt,9.5,le,nt,Tt/2-.1,-2),p(dt+.3,.3,9.8,_.white,nt,Tt,-2);for(let It=1.6;It<Tt-.5;It+=3)for(const Vt of[-2,1.6])p(1.3,1.3,.1,_.glass,nt+Vt,It,2.8);v(.7,.7,1.2,_.dark,nt+2,Tt+.7,-4)}for(const[nt,dt]of[[-15.6,6],[16.4,6.2],[6.6,15.6],[-6,16],[-18,16],[19,16]]){v(.16,.22,2.4,Mn("#6b4a33"),nt,1.1,dt);const Tt=new Hn(new np(1.6,1),_.leaf);Tt.position.set(nt,3.4,dt),Tt.scale.y=1.15,Tt.castShadow=!0,l.add(Tt)}const y=p($i+.6,.05,Di+.6,_.pit,0,0,pn);y.castShadow=!1;const S=new Hn(new Qo(1.5,1.5,9),_.soil);S.position.set(2.9,.7,5),S.castShadow=!0,l.add(S);const E=new On;l.add(E);const A=[-$i/2+.2,0,$i/2-.2],M=[pn-Di/2+.2,pn,pn+Di/2-.2];for(const nt of A)for(const dt of M)p(.8,.5,.8,_.conc,nt,.15,dt,E);let x=null,O=0,N=[],D,z,B;function G(nt){x&&(l.remove(x),x.traverse(It=>It.geometry&&It.geometry.dispose())),x=new On,l.add(x),N=[],O=nt;for(let It=0;It<nt;It++){const Vt=new On;Vt.position.y=It*Fi,x.add(Vt);const Ae=A.flatMap(Ke=>M.map(en=>p(.3,Fi-.2,.3,_.conc,Ke,Fi/2-.1,en,Vt))),pe=p($i+.4,.2,Di+.4,_.conc,0,Fi-.1,pn,Vt),He=Fi-.2,Vn=[[$i,.2,0,pn+Di/2-.1],[$i,.2,0,pn-Di/2+.1],[.2,Di,$i/2-.1,pn],[.2,Di,-$i/2+.1,pn]].map(([Ke,en,vn,Zn])=>p(Ke,He,en,_.brick,vn,He/2,Zn,Vt)),sn=[];for(const Ke of[-2,2])for(const en of[pn+Di/2-.02,pn-Di/2+.02])sn.push(p(It===0&&Ke>0&&en>0?1.1:1.6,It===0&&Ke>0&&en>0?2.1:1.2,.1,It===0&&Ke>0&&en>0?Mn("#6b3f22"):_.glass,Ke,It===0&&Ke>0&&en>0?1.05:1.5,en,Vt));for(const Ke of[pn-2.2,pn+2.2])for(const en of[-1,1])sn.push(p(.1,1.2,1.6,_.glass,en*($i/2-.02),1.5,Ke,Vt));N.push({g:Vt,cols:Ae,slab:pe,walls:Vn,wins:sn,hw:He})}B=v(.7,.7,1.2,_.dark,-2,nt*Fi+.6,-4,x),z=new On,x.add(z);const dt=nt*Fi+.8,Tt=$i/2+.5,Zt=pn-Di/2-.5,le=pn+Di/2+.5;for(const It of[-Tt,-Tt/2,0,Tt/2,Tt])for(const Vt of[Zt,le])v(.05,.05,dt,_.steel,It,dt/2,Vt,z,6);for(let It=1.5;It<dt;It+=1.5)for(const Vt of[Zt,le])p(2*Tt,.05,.05,_.steel,0,It,Vt,z);D=new On,x.add(D);for(const[It,Vt,Ae,pe]of[[2*Tt,0,0,Zt],[2*Tt,0,0,le],[0,le-Zt,Tt,pn],[0,le-Zt,-Tt,pn]]){const He=new Hn(new ll(It||Vt,1),_.net);It||(He.rotation.y=Math.PI/2),He.position.set(Ae,.5,pe),D.add(He)}}const j=new On;l.add(j);let U=5;const C=()=>(U=U*16807%2147483647)/2147483647;for(let nt=0;nt<70;nt++){const dt=.3+C()*.8,Tt=C()*6.28,Zt=Math.sqrt(C())*3.6;p(dt,dt*.6,dt*.8,nt%3?_.rubble:_.brick,Math.cos(Tt)*Zt,Math.max(.15,(1-Zt/3.6)*1.5*C()+.2),pn+Math.sin(Tt)*Zt*1.1,j).rotation.set(C()*2,C()*3,C())}const V=new On;l.add(V),V.position.set(2.2,0,4.9),V.rotation.y=1.9;for(const nt of[-.6,.6])p(2.2,.5,.4,_.dark,0,.25,nt,V);p(1.6,.8,1.2,_.yellow,-.1,.95,0,V),p(.7,.9,.6,_.glass,.3,1.75,.25,V);const Y=new On;Y.position.set(.6,1.2,-.2),V.add(Y);const lt=p(2.6,.22,.22,_.yellow,1.1,.75,0,Y);lt.rotation.z=.6;const ft=p(1.7,.18,.18,_.yellow,2.6,.8,0,Y);ft.rotation.z=-1,p(.5,.5,.6,_.dark,3.05,.05,0,Y);const ot=new On;l.add(ot),ot.position.set(3.4,0,9),p(3.4,1.2,1.8,_.blue,-.6,1.2,0,ot),p(1.2,1.5,1.8,_.white,1.9,1.2,0,ot),p(3,.3,1.5,_.rubble,-.6,1.85,0,ot);for(const nt of[-1.6,0,1.9])for(const dt of[-.9,.9]){const Tt=v(.42,.42,.25,_.dark,nt,.4,dt,ot);Tt.rotation.x=Math.PI/2}const I=new On;l.add(I),I.position.set(1,0,-1),p(6.4,.35,2.1,_.dark,2.6,1,0,I),p(1.7,1.7,2,_.yellow,5,1.9,0,I),p(2.4,1.3,1.7,_.blue,2.4,1.85,0,I);for(const nt of[.6,3.4,5])for(const dt of[-1,1]){const Tt=v(.48,.48,.3,_.dark,nt,.48,dt,I);Tt.rotation.x=Math.PI/2}for(const nt of[-.35,.35])for(const dt of[-.35,.35])p(.09,9,.09,_.yellow,nt-.3,5,dt,I);for(let nt=1.2;nt<9.4;nt+=.9)p(.8,.06,.8,_.yellow,-.3,nt,0,I);const et=v(.1,.1,8,_.steel,-.3,4,0,I,6),Z=p(.6,.5,.6,_.blue,-.3,8,0,I),Mt=v(.5,.5,.25,_.steel,-.3,.12,0,I,18),L=new Hn(new Qo(1.7,1.3,10),_.rubble);L.position.set(-2.4,.6,1.6),L.castShadow=!0,l.add(L);const k=p(.12,.12,5,_.blue,-.3,.1,2.8,I);let yt=0;const bt={};for(const nt of Wh){const[dt,Tt,Zt]=Gi[nt].at;v(.05,.05,Tt,_.steel,dt,Tt/2,Zt),p(.42,.5,.3,_.white,dt,Tt,Zt),bt[nt]=new zr({color:"#1f7a4d"}),p(.44,.12,.32,bt[nt],dt,Tt+.1,Zt)}{const[nt,dt,Tt]=Gi.edge.at;v(.09,.12,dt,_.steel,nt,dt/2,Tt),p(.8,1,.4,_.dark,nt,2.2,Tt),p(.6,.06,.05,new zr({color:"#6fd3ff"}),nt,2.5,Tt+.21),p(.7,.35,.35,_.white,nt-.1,dt,Tt-.1).lookAt(0,2.5,pn),v(.02,.02,.9,_.dark,nt+.3,3.1,Tt);const le=p(1.1,.05,.8,_.blue,nt,dt+.6,Tt);le.rotation.x=.4}{const[nt,,dt]=Gi.light.at;v(.09,.13,6.6,_.steel,nt,3.3,dt),p(1.8,.1,.16,_.steel,nt+.8,6.6,dt),p(.8,.1,.3,_.white,nt+1.6,6.52,dt),p(.4,.5,.3,_.white,nt,3.6,dt+.2)}v(.04,.04,3.6,_.steel,4.7,1.8,-6.3);const Ut=new On;Ut.position.set(4.7,3.7,-6.3),l.add(Ut),p(.05,.05,1.1,_.dark,0,0,0,Ut),p(.04,.35,.3,_.yellow,0,0,.5,Ut);const Ft=new On;Ft.position.set(-3,0,5),l.add(Ft),p(1.3,.8,.9,_.blue,0,.7,0,Ft);for(const nt of[-.45,.45])for(const dt of[-.45,.45]){const Tt=v(.22,.22,.12,_.dark,nt,.22,dt,Ft);Tt.rotation.x=Math.PI/2}const $=new On;$.position.set(0,1.5,0),Ft.add($);const St=v(.42,.3,1.3,_.yellow,0,.1,-.3,$,20);St.rotation.x=-Math.PI/2+.45;const wt=[];for(const nt of[...Wh,"light","wind"]){const dt=new q(...Gi[nt].at),Tt=new q(8.4,2.6,9.4),Zt=dt.clone().lerp(Tt,.5);Zt.y+=2.6;const le=new HM(dt,Zt,Tt),It=new LM(new ui().setFromPoints(le.getPoints(30)),new kM({color:"#2f7fb5",dashSize:.25,gapSize:.2,transparent:!0,opacity:.55}));It.computeLineDistances(),l.add(It);const Vt=new Hn(new ip(.1,8,6),new zr({color:"#2f7fb5"}));l.add(Vt),wt.push({p:Vt,curve:le,l:It})}const Qt=new On;l.add(Qt),p(.8,.8,1.1,_.yellow,0,0,0,Qt);for(const nt of[-1.6,1.6])p(2,.05,.9,_.blue,nt,0,0,Qt);const Jt=new Hn(new Qo(6,17,4,1,!0),new zr({color:"#f0b323",transparent:!0,opacity:.12,side:Vi,depthWrite:!1}));Jt.position.y=-8.5,Jt.rotation.y=Math.PI/4,Qt.add(Jt),Qt.traverse(nt=>nt.castShadow=!1);const pt=document.createElement("canvas");pt.width=pt.height=64;const ce=pt.getContext("2d"),F=ce.createRadialGradient(32,32,2,32,32,32);F.addColorStop(0,"rgba(255,255,255,.9)"),F.addColorStop(1,"rgba(255,255,255,0)"),ce.fillStyle=F,ce.fillRect(0,0,64,64);const Oe=new PM(pt),oe=(nt,dt,Tt,Zt)=>{const le=new ui,It=new Float32Array(nt*3).fill(-50);le.setAttribute("position",new qi(It,3));const Vt=new OM(le,new Rv({map:Oe,color:dt,size:Tt,transparent:!0,opacity:Zt,depthWrite:!1}));return Vt.frustumCulled=!1,l.add(Vt),{m:Vt,pos:It,n:nt,v:new Float32Array(nt*3),life:new Float32Array(nt),g:le}},se=oe(700,"#c08a5e",1.5,.34),zt=oe(420,"#ffffff",.7,.5);let Ge=null,Kt=new q(0,.5,pn),_e=new q,$e=0,tn=!1;const P=matchMedia("(prefers-reduced-motion: reduce)").matches;function T(nt,dt,Tt,Zt,le){const It=N[nt],Vt=Math.min(1,dt/.7),Ae=dt>0;It.g.visible=Ae,Ae&&(It.cols.forEach(pe=>{pe.scale.y=Math.max(.02,Vt),pe.position.y=(Fi/2-.1)*Vt}),It.slab.visible=dt>.7,It.walls.forEach(pe=>{pe.visible=Tt>.02,pe.scale.y=Math.max(.02,Tt),pe.position.y=It.hw/2*Tt,pe.material=Zt}),It.wins.forEach(pe=>pe.visible=le&&Tt>.95))}function at(nt){nt.floors!==O&&G(nt.floors),Ge=nt;const dt=nt.floors,Tt=nt.p,Zt=nt.key,le=ie=>Math.min(1,Math.max(0,ie));let It=0,Vt=0,Ae=_.brick,pe=!1,He=0,Vn=0,sn=0,Ke=0,en=!1,vn=0;if(nt.mode==="build"){const ie=["excavate","foundation","structure","brick","plaster","tiles","finish","done"].indexOf(Zt);Vn=ie===0?Tt:ie===1?1-Tt*.5:0,Ke=ie===0?Tt:ie===1?1-Tt:0,He=ie===1?Tt:+(ie===2&&Tt<.3),It=ie===2?dt*Tt:ie>2?dt:0,Vt=ie===3?dt*Tt:ie>3?dt:0,Ae=ie<4?_.brick:ie<6?_.plaster:_.paint,pe=ie>5||ie===5&&Tt>.5,ie===4&&(Ae=null),ie===6&&Tt<.5&&(Ae=_.plaster),en=ie>=2&&ie<=4||ie===6&&Tt<.8,vn=ie>=2&&ie<=5?ie===2?Math.max(.4,Tt):1:0}else if(nt.mode==="demolish"){const ie=["prepare","strip","break","footing","load","clear"].indexOf(Zt);It=Vt=ie<2?dt:ie===2?dt*(1-Tt):0,Ae=_.paint,pe=ie===0||ie===1&&Tt<.5,He=ie<3?0:ie===3?1-Tt:0,sn=ie===2?Tt:ie===3?1:ie===4?1-Tt:0,vn=ie===0?Tt:ie===1?1:ie===2?1-Tt*.7:0,Vn=ie===3?.4:ie===5?.2*(1-Tt):0}const Zn=nt.mode==="borewell",Pn=["setup","soil","rock","flush","casing","tidy"].indexOf(Zt);I.visible=Zn&&Pn<5,Mt.visible=Zn,L.visible=Zn&&Pn>0,yt=Zn&&(Pn===1||Pn===2)?1:0,k.visible=!!nt.wet,L.scale.setScalar(Pn===5?Math.max(.1,1-Tt):Math.min(1,.3+Pn*.2)),L.position.y=.65*L.scale.y;for(let ie=0;ie<dt;ie++)T(ie,le(It-ie),le(Vt-ie),Ae||(nt.p*dt>ie+.5?_.plaster:_.brick),pe);B.visible=["finish","done","prepare"].includes(Zt),y.visible=Vn>.02,y.position.y=.02,y.scale.set(.4+.6*Vn,1,.4+.6*Vn),S.visible=Ke>.05,S.scale.setScalar(Math.max(.05,Ke)),S.position.y=.75*Ke-.05,E.visible=He>.02,E.children.forEach((ie,Ui)=>ie.visible=Ui/9<He),j.visible=sn>.02,j.scale.set(1,Math.max(.05,sn),1),j.children.forEach((ie,Ui)=>ie.visible=Ui/70<sn),z.visible=en,D.visible=vn>.02,D.children.forEach(ie=>{const Ui=vn*(dt*Fi+.8);ie.scale.y=Ui,ie.position.y=Ui/2}),V.visible=Zt==="excavate"||["break","footing","load"].includes(Zt),ot.visible=Zt==="load"||Zt==="excavate"||Zt==="clear"||Zt==="tidy",Kt.set(0,nt.mode==="build"?It?Math.max(.6,(Vt>0&&Vt<dt?Vt:It)*Fi*.7):.4:Math.max(.5,It*Fi),It?pn+1:1.5),Zn&&Kt.set(Pn===5?-2.4:.7,.6,Pn===5?1.6:-1);const cn=nt.dir*Math.PI/180;_e.set(-Math.sin(cn),0,Math.cos(cn)).multiplyScalar(nt.wind),Ut.rotation.y=Math.atan2(_e.x,_e.z),$e=Math.min(1,nt.level/60)*(nt.wet?.5:1),tn=nt.mist;for(const ie of Wh)bt[ie].color.set(nt.pm[ie]>100?"#d3341f":nt.pm[ie]>80?"#f0b323":"#1f9a5d");Qt.visible=!!nt.sat}function mt(nt,dt,Tt,Zt,le,It){for(let Vt=0;Vt<nt.n;Vt++){const Ae=Vt*3;if(nt.life[Vt]>0){nt.life[Vt]-=dt;for(let pe=0;pe<3;pe++){const He=[_e.x,0,_e.z][pe];nt.v[Ae+pe]+=(He*.55-nt.v[Ae+pe])*le*dt,pe===1&&(nt.v[Ae+1]+=It*dt),nt.pos[Ae+pe]+=nt.v[Ae+pe]*dt}nt.pos[Ae+1]<0&&(nt.life[Vt]=0)}nt.life[Vt]<=0&&(Math.random()<Tt*dt*1.6?Zt(Vt,Ae):nt.pos[Ae+1]=-50)}nt.g.attributes.position.needsUpdate=!0}const _t=nt=>(Math.random()-.5)*nt,ht=(nt,dt)=>{se.pos.set([Kt.x+_t(5),Kt.y+_t(.8),Kt.z+_t(4.5)],dt),se.v.set([_t(1.2),.5+Math.random()*1.1,_t(1.2)],dt),se.life[nt]=2+Math.random()*3},jt=(nt,dt)=>{const Tt=$.rotation.y;zt.pos.set([-3-Math.sin(Tt)*.8,2.1,5-Math.cos(Tt)*.8],dt),zt.v.set([-Math.sin(Tt)*9+_t(2),4.6+_t(1.6),-Math.cos(Tt)*9+_t(2)],dt),zt.life[nt]=1+Math.random()*.9};function Lt(nt,dt){mt(se,nt,$e,ht,.8,-.12),mt(zt,nt,+tn,jt,1.2,-5),P||($.rotation.y=-.25+Math.sin(dt*.7)*.45,yt&&(et.rotation.y=dt*5,et.position.y=5-dt*.5%2,Z.position.y=et.position.y+4),V.visible&&(Y.rotation.z=Math.sin(dt*1.3)*.18),wt.forEach((Zt,le)=>Zt.p.position.copy(Zt.curve.getPoint((dt*.35+le*.17)%1))));const Tt=P?0:dt*2.2%40-20;Qt.position.set(Tt,17,-Tt*.3)}const kt=160,qt=110,At=new Si(62,kt/qt,.1,100);At.position.set(7.7,5,8.6),At.lookAt(0,3,pn);const Ot=new cs(kt,qt);Ot.texture.colorSpace=yi;const ne=new Uint8Array(kt*qt*4),Yt=new Uint8Array(kt*qt*4);function Pt(){const nt=[zt.m,se.m,Qt,...wt.flatMap(Vt=>[Vt.p,Vt.l])],dt=nt.map(Vt=>Vt.visible);wt.forEach(Vt=>{Vt.p.visible=Vt.l.visible=!1}),Qt.visible=!1;const Tt=Vt=>{s.setRenderTarget(Ot),s.render(l,At),s.readRenderTargetPixels(Ot,0,0,kt,qt,Vt)};Tt(ne),se.m.visible=zt.m.visible=!1,Tt(Yt),nt.forEach((Vt,Ae)=>Vt.visible=dt[Ae]),s.setRenderTarget(null);const Zt=new ImageData(kt,qt),le=new ImageData(kt,qt);let It=0;for(let Vt=0;Vt<qt;Vt++)for(let Ae=0;Ae<kt;Ae++){const pe=((qt-1-Vt)*kt+Ae)*4,He=(Vt*kt+Ae)*4,Vn=Math.abs(ne[pe]-Yt[pe])+Math.abs(ne[pe+1]-Yt[pe+1])+Math.abs(ne[pe+2]-Yt[pe+2]);for(let vn=0;vn<3;vn++)Zt.data[He+vn]=ne[pe+vn];const sn=Math.min(1,Vn/130);Vn>14&&It++;const Ke=(Yt[pe]+Yt[pe+1]+Yt[pe+2])/3*.35,en=sn<.06?[Ke,Ke,Ke]:sn<.3?[40,90+sn*300,150]:sn<.6?[240,179,35]:[226,60,32];le.data.set([...en,255],He),Zt.data[He+3]=255}i(Zt,le,It/(kt*qt))}let ye=0,W=0,Ct=!0,Nt=performance.now(),Xt=0,Rt;const vt=new q;function $t(nt){if(Rt=requestAnimationFrame($t),!Ct||!Ge){Nt=nt;return}const dt=r.clientWidth,Tt=r.clientHeight;if(!dt)return;(dt!==ye||Tt!==W)&&(ye=dt,W=Tt,s.setSize(dt,Tt,!1),f.aspect=dt/Tt,f.fov=dt<520?54:42,f.updateProjectionMatrix());const Zt=Math.min(.05,(nt-Nt)/1e3);if(Nt=nt,Lt(Zt,nt/1e3),d.update(),i&&nt-Xt>450&&(Xt=nt,Pt()),s.render(l,f),!t)return;const le={};for(const It in Gi)vt.set(...Gi[It].at),vt.y+=.5,vt.project(f),le[It]=[(vt.x+1)/2*dt,(1-vt.y)/2*Tt,vt.z<1];t(le)}const de=new IntersectionObserver(nt=>{Ct=nt[0].isIntersecting});return de.observe(r),Rt=requestAnimationFrame($t),{update:at,zoom:nt=>{f.position.sub(d.target).multiplyScalar(nt).clampLength(6,45).add(d.target)},look:nt=>{const dt=nt&&Gi[nt].at;if(!dt){f.position.set(...K0),d.target.set(0,2.4,0);return}d.target.set(...dt),f.position.set(dt[0]+4.5,dt[1]+3,dt[2]+6.5)},dispose:()=>{cancelAnimationFrame(Rt),de.disconnect(),d.dispose(),Ot.dispose(),s.dispose(),s.forceContextLoss()}}}const Q0={build:115,demolish:34,borewell:3};function Fv({locs:r,loc:t,pick:i,cfg:s}){const l=Wt.useRef(),c=Wt.useRef(),f=Wt.useRef({});return Wt.useEffect(()=>{if(!r.length)return;let d=!1;return Promise.all([X_(()=>import("./leaflet-src-7ah4FPQk.js").then(g=>g.l),[],import.meta.url),X_(()=>Promise.resolve({}),__vite__mapDeps([0]),import.meta.url)]).then(([{default:g}])=>{if(d)return;const p=c.current=g.map(l.current,{scrollWheelZoom:!1}).setView(s?.local.map_center||[r[0].lat,r[0].lon],s?.local.map_zoom||11);g.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{maxZoom:18,attribution:"Imagery © Esri, Maxar, Earthstar Geographics"}).addTo(p);for(const v of r)f.current[v.id]=g.circleMarker([v.lat,v.lon],{radius:9,color:"#fff",fillColor:"#a63f1e",fillOpacity:1}).addTo(p).bindTooltip(v.name).on("click",()=>i(v.id));t&&p.setView([t.lat,t.lon],13)}),()=>{d=!0,c.current?.remove(),c.current=null}},[r]),Wt.useEffect(()=>{t&&c.current?.flyTo([t.lat,t.lon],15)},[t]),m.jsx("div",{ref:l,className:"map"})}function YA({mode:r,change:t}){return m.jsx("div",{className:"seg",role:"group","aria-label":"Use case",children:Os.map(i=>m.jsxs("button",{"aria-pressed":r===i,onClick:()=>t(i),children:[ki[i].short,", ",ki[i].days]},i))})}function ZA({locs:r,loc:t,setLocId:i,active:s,go:l,cfg:c}){const[f,d]=Wt.useState("build"),[g,p]=Wt.useState(2),[v,_]=Wt.useState(null),[y,S]=Wt.useState(""),[E,A]=Wt.useState(Q0.build),[M,x]=Wt.useState(null),[O,N]=Wt.useState(!1),[D,z]=Wt.useState(4),[B,G]=Wt.useState(null),[j,U]=Wt.useState(0),[C,V]=Wt.useState(""),[Y,lt]=Wt.useState(!0),ft=Wt.useRef(),ot=Wt.useRef(),I=Wt.useRef({}),et=Wt.useRef(),Z=Wt.useRef();Wt.useEffect(()=>{if(!t)return;let pt=!0;return ev(f,g,t).then(ce=>{pt&&(_(ce),S(""))}).catch(()=>pt&&S("The simulation did not load. Check that the backend server is running (start.bat).")),()=>{pt=!1}},[f,g,t]),Wt.useEffect(()=>{try{ot.current=Bv(ft.current,{onLabels:pt=>{for(const ce in pt){const F=I.current[ce];F&&(F.style.transform=`translate(-50%,-100%) translate(${pt[ce][0]}px,${pt[ce][1]}px)`,F.style.visibility=pt[ce][2]?"":"hidden")}},onVision:(pt,ce,F)=>{et.current?.getContext("2d").putImageData(pt,0,0),Z.current?.getContext("2d").putImageData(ce,0,0),U(F)}})}catch{S("This browser could not open the 3D view. The numbers below still work.")}return()=>ot.current?.dispose()},[]),Wt.useEffect(()=>{s||N(!1)},[s]);const Mt=v?.days.length||0,L=Math.min(E,Math.max(0,Mt-1)),k=v?.days[L],yt=M??(k?iv(k):10);Wt.useEffect(()=>{if(!O||!Mt)return;const pt=setInterval(()=>A(ce=>ce>=Mt-1?(N(!1),ce):ce+1),1e3/D);return()=>clearInterval(pt)},[O,D,Mt]),Wt.useEffect(()=>{k&&ot.current?.update({mode:v.mode,floors:v.floors,key:v.stages[k.stage].key,p:k.p,level:k.hourly[yt],mist:f!=="borewell"&&k.mist.includes(yt),wet:k.cover.includes(yt),wind:k.wind,dir:k.dir,pm:k.pm,sat:k.sat})},[v,k,yt]);const bt=Wt.useMemo(()=>{const pt={};for(const F of v?.days||[]){const Oe=F.date.slice(0,7),oe=pt[Oe]||={date:F.date,raw:0,net:0};oe.raw+=F.raw,oe.net+=F.net}const ce=(v?.stages||[]).map((F,Oe)=>({...F,from:v.days.findIndex(oe=>oe.stage===Oe),raw:v.days.filter(oe=>oe.stage===Oe).reduce((oe,se)=>oe+se.raw,0)}));return{cum:jd(v?.days||[]),months:Object.values(pt),st:ce}},[v]),Ut=bt.cum[L],Ft=bt.cum[Mt-1],$=pt=>{pt!==f&&(d(pt),_(null),A(Q0[pt]),x(null),N(!1))},St=pt=>k?Gi[pt].name.startsWith("Sensor")?`PM10 ${k.pm[pt].toFixed(0)} µg/m³ over the work day, ${Math.max(0,k.pm[pt]-k.bg).toFixed(0)} above the street`:{edge:"Edge-IoT gateway: reads 6 sensors, runs the camera check and switches the dust gun",gun:f==="borewell"?k.mist.length?`Parked. Water goes in at the drill bit: ${ss(k.water)} litres today`:"Parked":k.mist.length?`${k.mist.length} mist pulses today, ${ss(k.water)} litres`:k.rain?"Off: rain is doing the work":"Off: dust stayed under the limit",light:`Street background ${k.bg.toFixed(0)} µg/m³`,wind:`${k.wind} m/s from the ${hS[Math.round(k.dir/45)%8]}`}[pt]:"",wt=k?Math.max(15,...k.hourly)*1.1:1,Qt=v?v.days.slice(0,L+1).filter(pt=>pt.sat):[],Jt=Qt.filter(pt=>pt.sat==="clear");return m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"pagehead",children:[m.jsxs("div",{children:[m.jsxs("h2",{children:["Site simulation: ",ki[f].label]}),m.jsx("p",{children:"One 30 × 40 ft (9.1 × 12.2 m) plot, simulated day by day with an Edge-IoT sensor ring, a dust gun and a satellite overpass schedule."})]}),m.jsx(YA,{mode:f,change:$})]}),y&&m.jsx("p",{className:"err",role:"alert",children:y}),m.jsxs("section",{className:"stage",children:[m.jsx("canvas",{ref:ft,"aria-label":"3D view of the site. Drag to turn."}),m.jsx("div",{className:Y?"tags":"tags off",children:Object.keys(Gi).map(pt=>m.jsx("button",{ref:ce=>{I.current[pt]=ce},"aria-pressed":B===pt,"aria-label":Gi[pt].name,onClick:()=>{G(pt),ot.current?.look(pt)},children:"NESW".includes(pt)?pt:{edge:"Edge",gun:"Gun",light:"Street",wind:"Wind"}[pt]},pt))}),k&&m.jsxs("div",{className:"now",children:[m.jsx("b",{children:v.stages[k.stage].label}),m.jsxs("span",{children:[Jo(k.date),", ",Gc(yt),k.rain?", rain":""]}),k.depth!=null&&m.jsxs("span",{children:["Depth ",k.depth," m"]})]}),m.jsxs("div",{className:"cam",children:[m.jsx("button",{onClick:()=>ot.current?.zoom(.8),"aria-label":"Zoom in",children:"+"}),m.jsx("button",{onClick:()=>ot.current?.zoom(1.25),"aria-label":"Zoom out",children:"−"}),m.jsx("button",{onClick:()=>{ot.current?.look(),G(null)},children:"Reset"}),m.jsx("button",{"aria-pressed":Y,onClick:()=>lt(!Y),children:"Labels"})]})]}),m.jsxs("section",{className:"bar",children:[m.jsx("button",{className:"play",onClick:()=>{L>=Mt-1&&A(0),N(!O)},children:O?"Pause":"Play"}),m.jsxs("div",{className:"track",children:[m.jsxs("label",{htmlFor:"day",children:["Day ",L+1," of ",Mt||"…"]}),m.jsx("input",{id:"day",type:"range",min:"0",max:Math.max(0,Mt-1),value:L,onChange:pt=>{A(+pt.target.value),N(!1)}})]}),m.jsxs("label",{className:"pick",htmlFor:"speed",children:["Speed",m.jsxs("select",{id:"speed",value:D,onChange:pt=>z(+pt.target.value),children:[m.jsx("option",{value:"2",children:"2 days/s"}),m.jsx("option",{value:"4",children:"4 days/s"}),m.jsx("option",{value:"12",children:"12 days/s"})]})]}),m.jsxs("label",{className:"pick",htmlFor:"floors",children:["Floors",m.jsx("select",{id:"floors",value:g,onChange:pt=>p(+pt.target.value),children:[1,2,3].map(pt=>m.jsx("option",{value:pt,children:pt},pt))})]}),m.jsxs("label",{className:"pick",htmlFor:"area",children:["Area",m.jsx("select",{id:"area",value:t?.id||"",onChange:pt=>i(pt.target.value),children:r.map(pt=>m.jsx("option",{value:pt.id,children:pt.name},pt.id))})]})]}),B&&k&&m.jsxs("p",{className:"dev","aria-live":"polite",children:[m.jsx("b",{children:Gi[B].name})," ",St(B)]}),k&&m.jsxs("main",{children:[m.jsxs("section",{className:"kpi",children:[m.jsxs("div",{children:[m.jsx("strong",{children:ti(Ut.raw)}),m.jsx("span",{children:"PM10 dust made so far, before control"})]}),m.jsxs("div",{children:[m.jsx("strong",{children:ti(Ut.raw-Ut.net)}),m.jsx("span",{children:f==="borewell"?"kept out of the air by water at the bit":"kept out of the air by mist"})]}),m.jsxs("div",{children:[m.jsxs("strong",{children:[ss(Ut.water)," L"]}),m.jsx("span",{children:"water used to control it"})]}),f==="borewell"?m.jsxs("div",{children:[m.jsx("strong",{children:ti(Ft.raw)}),m.jsx("span",{children:"over the whole job, before control"})]}):m.jsxs("div",{children:[m.jsx("strong",{children:ti(Ft.raw/g)}),m.jsx("span",{children:"per floor over the whole job"})]})]}),m.jsxs("div",{className:"two",children:[m.jsxs("section",{children:[m.jsx("h2",{children:"Today, hour by hour"}),m.jsxs("p",{children:["Dust above the street level, in µg/m³. Tap an hour to see it on site. ",f==="borewell"?"Water runs at the bit above 15.":"Above 15, the gun sprays for 35 minutes. That keeps working for about 3 hours."]}),f==="borewell"&&m.jsx("p",{className:"warn",children:"Rock dust can contain crystalline silica, which causes permanent lung disease. Never drill dry. Workers need fitted respirators, and neighbours should stay well back."}),m.jsxs("div",{className:"hours",children:[k.hourly.map((pt,ce)=>m.jsx("button",{className:(k.cover.includes(ce)?"on ":"")+(ce===yt?"sel":""),"aria-label":`${Gc(ce)}, ${pt}`,onClick:()=>{x(ce),N(!1)},children:m.jsx("i",{style:{height:pt/wt*100+"%"}})},ce)),m.jsx("u",{style:{bottom:15/wt*100+"%"}})]}),m.jsxs("div",{className:"axis",children:[m.jsx("span",{children:"12 am"}),m.jsx("span",{children:"6 am"}),m.jsx("span",{children:"12 pm"}),m.jsx("span",{children:"6 pm"}),m.jsx("span",{children:"11 pm"})]}),m.jsxs("p",{className:"key",children:[m.jsx("i",{className:"a"}),"Dust ",m.jsx("i",{className:"b"}),"Dust while water is working ",m.jsx("i",{className:"c"}),"Start limit"]})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"What the edge camera sees"}),m.jsx("p",{children:"The edge device subtracts a clean picture of the site from the live one. What is left is dust or mist."}),m.jsxs("div",{className:"eyes",children:[m.jsxs("figure",{children:[m.jsx("canvas",{ref:et,width:"160",height:"110"}),m.jsx("figcaption",{children:"Live picture"})]}),m.jsxs("figure",{children:[m.jsx("canvas",{ref:Z,width:"160",height:"110"}),m.jsxs("figcaption",{children:["Dust map, ",Math.round(j*100),"% of view"]})]})]}),m.jsx("p",{className:"soft",children:"This runs on the 3D scene, not a real camera. Real sites also have moving people, shadows and changing light."})]})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"Dust, smoke or fog?"}),m.jsxs("p",{children:["The edge device compares four signals before it decides. It says “not sure” when they disagree. Try your own values on the ",m.jsx("a",{href:"#/edge",children:"Edge IoT page"}),"."]}),k.events.length?m.jsx("div",{className:"ev",children:k.events.map((pt,ce)=>m.jsxs("div",{children:[m.jsx("b",{className:pt.label==="dust"?"du":pt.label==="smoke"?"sm":pt.label==="not sure"?"":"fo",children:pt.label}),m.jsxs("span",{children:[Gc(pt.h),", actual cause: ",pt.source]}),m.jsxs("dl",{children:[m.jsx("dt",{children:"PM10 ÷ PM2.5"}),m.jsx("dd",{children:pt.ratio}),m.jsx("dt",{children:"Laser shape signal"}),m.jsx("dd",{children:pt.depol}),m.jsx("dt",{children:"CO"}),m.jsxs("dd",{children:[pt.co," ppm"]}),m.jsx("dt",{children:"Humidity"}),m.jsxs("dd",{children:[pt.rh,"%"]})]})]},ce))}):m.jsx("p",{className:"soft",children:"No event on this day. Move to a working day."})]}),m.jsxs("div",{className:"two",children:[m.jsxs("section",{children:[m.jsx("h2",{children:f==="borewell"?"Dust in total":"Dust by month"}),m.jsx("div",{className:"rows",children:bt.months.map(pt=>{const ce=Math.max(...bt.months.map(F=>F.raw));return m.jsxs("div",{children:[m.jsx("span",{children:fS(pt.date)}),m.jsxs("div",{className:"bar2",children:[m.jsx("i",{style:{width:pt.raw/ce*100+"%"}}),m.jsx("i",{style:{width:pt.net/ce*100+"%"}})]}),m.jsx("b",{children:ti(pt.raw)})]},pt.date)})}),m.jsxs("p",{className:"key",children:[m.jsx("i",{className:"a"}),"Left in the air ",m.jsx("i",{className:"d"}),"Stopped by water"]})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"Dust by stage"}),m.jsx("div",{className:"rows st",children:bt.st.map((pt,ce)=>m.jsxs("button",{"aria-pressed":ce===k.stage,onClick:()=>{A(Math.min(Mt-1,pt.from+(f==="borewell"?0:3))),x(null),N(!1)},children:[m.jsx("span",{children:pt.label}),m.jsx("div",{className:"bar2",children:m.jsx("i",{style:{width:pt.raw/Math.max(...bt.st.map(F=>F.raw))*100+"%"}})}),m.jsxs("b",{children:[Math.round(pt.raw/Ft.raw*100),"%"]})]},pt.key))}),m.jsx("ul",{children:v.advice.map(pt=>m.jsx("li",{children:pt},pt))})]})]}),m.jsxs("div",{className:"two",children:[m.jsxs("section",{children:[m.jsx("h2",{children:"Choose the area"}),m.jsx(Fv,{locs:r,loc:t,pick:i,cfg:c}),m.jsxs("p",{className:"soft",children:["The area sets the street background, taken from the nearest suitable public monitor: ",t?.station,"."]})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"Space layer on this site"}),m.jsxs("p",{children:[m.jsxs("b",{children:[Jt.length," clear"]})," of ",Qt.length," simulated satellite passes so far. ",Jt.length?`Last clear view: ${Jo(Jt.at(-1).date)}.`:""," The satellite confirms that work is happening. It cannot measure this plot’s dust: one 10 m pixel covers most of it."]}),m.jsx("p",{children:m.jsx("button",{className:"act ghost",onClick:()=>l("space"),children:"Open Space Monitoring"})}),m.jsx("h2",{children:"Extract the data"}),m.jsx("a",{className:"act",href:nv(f,g,t?.id),children:"Download daily CSV"}),m.jsx("p",{"aria-live":"polite",children:C}),m.jsxs("p",{className:"soft",children:["All three use cases, the street run and the area table can be extracted at once with ",m.jsx("code",{children:"python scripts/export_datasets.py"}),"."]})]})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"What is real and what is assumed"}),m.jsxs("ul",{children:[m.jsx("li",{children:"Real: background PM10 and wind from 14 public monitors in the reference city (Bengaluru), 2025 to 2026, and long-term rain days."}),m.jsx("li",{children:"Construction dust starts from the US EPA average for homes: 0.032 US tons of PM10 per acre per month. Sites elsewhere may be dustier."}),m.jsx("li",{children:"Demolition dust uses 0.00042 lb per cubic foot of building, plus 30% for debris (SCAQMD CEQA Handbook, 1993)."}),m.jsx("li",{children:"One 35-minute mist pulse is assumed to halve dust for 3 hours. A published field study (CEEW, Gurugram) saw PM2.5 fall by about 45 to 70% for 3 to 4 hours."}),m.jsx("li",{children:"Borewell dust assumes 0.01% of the drilled rock escapes as PM10 when dry. We found no published measurement, so treat it as a guess."}),m.jsx("li",{children:"Stage shares, floors effect and sensor signals are illustrative. A field pilot must replace them."}),m.jsxs("li",{children:["The sensor estimate for the whole job is ",ti(Ft.est),", against ",ti(Ft.raw)," actually released in the model."]})]})]})]})]})}function KA({mode:r,sim:t,p:i,onPick:s}){const l=Wt.useRef(),c=Wt.useRef(),[f,d]=Wt.useState(!1);Wt.useEffect(()=>{try{c.current=Bv(l.current)}catch{d(!0)}return()=>c.current?.dispose()},[]);const g=Wt.useMemo(()=>t?jd(t.days):[],[t]),p=t?.days.length||0,v=Math.round(i*Math.max(0,p-1)),_=t?.days[v],y=_?iv(_):10;Wt.useEffect(()=>{_&&c.current?.update({mode:r,floors:t.floors,key:t.stages[_.stage].key,p:_.p,level:_.hourly[y],mist:r!=="borewell"&&_.mist.includes(y),wet:_.cover.includes(y),wind:_.wind,dir:_.dir,pm:_.pm,sat:_.sat})},[t,_,y]);const S=ki[r],E=g[v];return m.jsxs("article",{className:"panel",style:{"--accent":S.color},children:[m.jsxs("header",{children:[m.jsx("h3",{children:S.label}),m.jsx("span",{children:S.days})]}),m.jsxs("div",{className:"mini",children:[m.jsx("canvas",{ref:l,"aria-label":`3D view: ${S.label}`}),f&&m.jsx("p",{className:"soft",children:"3D view unavailable in this browser."}),_&&m.jsxs("div",{className:"now",children:[m.jsx("b",{children:t.stages[_.stage].label}),m.jsxs("span",{children:["Day ",v+1," of ",p," · ",Jo(_.date),", ",Gc(y)]}),_.depth!=null&&m.jsxs("span",{children:["Depth ",_.depth," m"]})]})]}),t&&m.jsx("div",{className:"stagebar",role:"group","aria-label":`${S.label} stages`,children:t.stages.map((A,M)=>{const x=t.days.findIndex(N=>N.stage===M),O=p-[...t.days].reverse().findIndex(N=>N.stage===M);return m.jsx("button",{title:A.label,"aria-label":A.label,"aria-pressed":_?.stage===M,style:{flexGrow:Math.max(1,O-x)},onClick:()=>s((x+.5)/Math.max(1,p-1))},A.key)})}),E&&m.jsxs("dl",{className:"facts",children:[m.jsx("dt",{children:"PM10 made so far"}),m.jsx("dd",{children:ti(E.raw)}),m.jsx("dt",{children:"Stopped by water"}),m.jsx("dd",{children:ti(E.raw-E.net)}),m.jsx("dt",{children:"Water used"}),m.jsxs("dd",{children:[ss(E.water)," L"]}),m.jsx("dt",{children:"Today’s peak above street"}),m.jsxs("dd",{children:[Math.max(..._.hourly).toFixed(0)," µg/m³"]}),m.jsx("dt",{children:"Wind"}),m.jsxs("dd",{children:[_.wind," m/s",_.rain?", rain":""]})]})]})}function QA({sims:r,p:t}){const g=Os.filter(E=>r[E]);if(!g.length)return null;const p=Math.max(...g.map(E=>r[E].totals.raw_kg))*1.05,v=E=>56+E*688,_=E=>226-E/p*214,y=(E,A)=>{const M=jd(r[E].days),x=M.length;return M.map((O,N)=>`${N?"L":"M"}${v(N/Math.max(1,x-1)).toFixed(1)} ${_(O[A]).toFixed(1)}`).join("")},S=[0,.25,.5,.75,1].map(E=>E*p);return m.jsx("div",{className:"scroll",children:m.jsxs("svg",{viewBox:"0 0 760 260",className:"chart",role:"img","aria-label":"Cumulative PM10 made by each use case against share of job completed",children:[S.map(E=>m.jsxs("g",{children:[m.jsx("line",{x1:56,x2:744,y1:_(E),y2:_(E),stroke:"var(--line)"}),m.jsx("text",{x:48,y:_(E)+4,textAnchor:"end",className:"t3",children:E.toFixed(1)})]},E)),[0,.25,.5,.75,1].map(E=>m.jsx("text",{x:v(E),y:248,textAnchor:"middle",className:"t3",children:ia(E)},E)),m.jsx("text",{x:12,y:16,className:"t3",children:"kg"}),g.map(E=>m.jsxs("g",{children:[m.jsx("path",{d:y(E,"raw"),fill:"none",stroke:ki[E].hex,strokeWidth:"2.5"}),m.jsx("path",{d:y(E,"net"),fill:"none",stroke:ki[E].hex,strokeWidth:"1.5",strokeDasharray:"5 4"})]},E)),m.jsx("line",{x1:v(t),x2:v(t),y1:12,y2:226,stroke:"var(--ink)",strokeWidth:"1.5"})]})})}function JA({locs:r,loc:t,setLocId:i,active:s}){const[l,c]=Wt.useState(2),[f,d]=Wt.useState({}),[g,p]=Wt.useState(""),[v,_]=Wt.useState(.3),[y,S]=Wt.useState(!1);return Wt.useEffect(()=>{if(!t)return;let E=!0;return Promise.all(Os.map(A=>ev(A,l,t))).then(A=>{E&&(d(Object.fromEntries(Os.map((M,x)=>[M,A[x]]))),p(""))}).catch(()=>E&&p("The simulations did not load. Check that the backend server is running (start.bat).")),()=>{E=!1}},[l,t]),Wt.useEffect(()=>{s||S(!1)},[s]),Wt.useEffect(()=>{if(!y)return;const E=setInterval(()=>_(A=>A>=1?(S(!1),1):Math.min(1,A+.004)),80);return()=>clearInterval(E)},[y]),m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"pagehead",children:m.jsxs("div",{children:[m.jsx("h2",{children:"Three-scenario view"}),m.jsx("p",{children:"Building construction, building demolition and a truck-mounted borewell rig on identical 30 × 40 ft plots, side by side in one view. One timeline drives all three as a share of each job completed, so a 1-year build, a 3-month demolition and a 10-day drilling job can be compared stage for stage."})]})}),g&&m.jsx("p",{className:"err",role:"alert",children:g}),m.jsxs("section",{className:"bar",children:[m.jsx("button",{className:"play",onClick:()=>{v>=1&&_(0),S(!y)},children:y?"Pause":"Play"}),m.jsxs("div",{className:"track",children:[m.jsxs("label",{htmlFor:"prog",children:["Job progress ",ia(v)]}),m.jsx("input",{id:"prog",type:"range",min:"0",max:"1000",value:Math.round(v*1e3),onChange:E=>{_(+E.target.value/1e3),S(!1)}})]}),m.jsxs("label",{className:"pick",htmlFor:"cfloors",children:["Floors",m.jsx("select",{id:"cfloors",value:l,onChange:E=>c(+E.target.value),children:[1,2,3].map(E=>m.jsx("option",{value:E,children:E},E))})]}),m.jsxs("label",{className:"pick",htmlFor:"carea",children:["Area",m.jsx("select",{id:"carea",value:t?.id||"",onChange:E=>i(E.target.value),children:r.map(E=>m.jsx("option",{value:E.id,children:E.name},E.id))})]})]}),m.jsx("div",{className:"panels",children:Os.map(E=>m.jsx(KA,{mode:E,sim:f[E],p:v,onPick:A=>{_(A),S(!1)}},E))}),m.jsxs("main",{children:[m.jsxs("section",{children:[m.jsx("h2",{children:"Cumulative PM10 made, by share of job completed"}),m.jsx("p",{children:"Solid lines: dust made before control. Dashed lines: dust left in the air after mist or water at the drill bit. The vertical line is the current position of the timeline."}),m.jsx(QA,{sims:f,p:v}),m.jsx("p",{className:"key",children:Os.map(E=>m.jsxs("span",{children:[m.jsx("i",{style:{background:ki[E].hex}}),ki[E].label," "]},E))})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"Whole-job comparison"}),m.jsx("div",{className:"scroll",children:m.jsxs("table",{className:"tbl",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Use case"}),m.jsx("th",{children:"Duration"}),m.jsx("th",{children:"PM10 made"}),m.jsx("th",{children:"Left after control"}),m.jsx("th",{children:"Stopped"}),m.jsx("th",{children:"Water"}),m.jsx("th",{children:"Stopped per 1,000 L"}),m.jsx("th",{children:"Mean per day"}),m.jsx("th",{children:"Data"})]})}),m.jsx("tbody",{children:Os.filter(E=>f[E]).map(E=>{const A=f[E],M=A.totals;return m.jsxs("tr",{children:[m.jsxs("td",{children:[m.jsx("i",{className:"dot",style:{background:ki[E].hex}}),ki[E].label]}),m.jsxs("td",{children:[A.days.length," days"]}),m.jsx("td",{children:ti(M.raw_kg)}),m.jsx("td",{children:ti(M.net_kg)}),m.jsx("td",{children:ia(M.stopped_kg/M.raw_kg)}),m.jsxs("td",{children:[ss(M.water_l)," L"]}),m.jsxs("td",{children:[M.g_per_1000l," g"]}),m.jsx("td",{children:ti(M.raw_kg/A.days.length)}),m.jsx("td",{children:m.jsx("a",{href:nv(E,l,t?.id),children:"CSV"})})]},E)})})]})}),m.jsx("p",{className:"soft",children:"Simulated with published emission factors and stated assumptions; see the Site simulation page for the list. The borewell figure rests on an assumed release share: if the true value is 10 times lower or higher, its dust is roughly 10 times lower or higher too. Short jobs are more intense per day even when the total is smaller."})]})]})]})}const qh={Dust:[5.5,.25,.6,55],Smoke:[1.3,.04,6,60],"Fog or mist":[1.8,.03,.6,98],Mixed:[2.5,.12,2,80]},$A=[["pm_ratio","PM10 ÷ PM2.5",1,8,.1],["depol","Laser shape (depolarisation) signal",0,.4,.01],["co_ppm","Carbon monoxide, ppm",0,8,.1],["rh","Relative humidity, %",20,100,1]];function tR({active:r}){const[t,i]=Wt.useState([]),[s,l]=Wt.useState("");Wt.useEffect(()=>{if(!r)return;let g=!0;const p=()=>V_(30).then(_=>{g&&(i(_),l(""))}).catch(()=>g&&l("The backend could not be reached."));p();const v=setInterval(p,3e3);return()=>{g=!1,clearInterval(v)}},[r]);const c=async()=>{const g=Math.round((60+Math.random()*60)*10)/10;try{await lS({device_id:"browser-test",time:new Date().toISOString(),pm10:g,pm25:Math.round(g/4*10)/10,co_ppm:.6,rh:55}),i(await V_(30))}catch{l("The test reading was not accepted.")}},f=t.slice(-20),d=Math.max(150,...f.map(g=>g.pm10));return m.jsxs(m.Fragment,{children:[m.jsxs("p",{children:[m.jsx("button",{className:"act",onClick:c,children:"Send a test reading"})," ",m.jsxs("span",{className:"soft",children:["or run ",m.jsx("code",{children:"python edge/edge_agent.py"})," (also started by ",m.jsx("code",{children:"start_edge_device.bat"}),")."]})]}),s&&m.jsx("p",{className:"err",children:s}),t.length?m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"spark",role:"img","aria-label":"PM10 of the last readings",children:f.map((g,p)=>m.jsx("i",{title:`${g.device_id}: ${g.pm10} µg/m³`,style:{height:g.pm10/d*100+"%"}},p))}),m.jsx("div",{className:"scroll",children:m.jsxs("table",{className:"tbl",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Time (UTC)"}),m.jsx("th",{children:"Device"}),m.jsx("th",{children:"PM10 µg/m³"}),m.jsx("th",{children:"PM2.5 µg/m³"}),m.jsx("th",{children:"CO ppm"}),m.jsx("th",{children:"RH %"})]})}),m.jsx("tbody",{children:t.slice(-10).reverse().map((g,p)=>m.jsxs("tr",{children:[m.jsx("td",{children:g.time.slice(0,19).replace("T"," ")}),m.jsx("td",{children:g.device_id}),m.jsx("td",{children:g.pm10}),m.jsx("td",{children:g.pm25}),m.jsx("td",{children:g.co_ppm??"—"}),m.jsx("td",{children:g.rh??"—"})]},p))})]})}),m.jsx("p",{className:"soft",children:"Readings are kept in server memory only (last 5,000) and are lost on restart. The endpoint has no authentication: add device keys before any real deployment."})]}):m.jsx("p",{className:"soft",children:"No readings yet. Send a test reading or start the sample device."})]})}function eR(){const[r,t]=Wt.useState(qh.Dust),[i,s]=Wt.useState(null),[l,c]=Wt.useState("");return Wt.useEffect(()=>{let f=!0;const d=setTimeout(()=>cS({pm_ratio:r[0],depol:r[1],co_ppm:r[2],rh:r[3]}).then(g=>f&&(s(g),c(""))).catch(()=>f&&c("The classifier could not be reached.")),150);return()=>{f=!1,clearTimeout(d)}},[r]),m.jsxs(m.Fragment,{children:[m.jsx("p",{children:Object.keys(qh).map(f=>m.jsx("button",{className:"chip",onClick:()=>t(qh[f]),children:f},f))}),m.jsx("div",{className:"sliders",children:$A.map(([f,d,g,p,v],_)=>m.jsxs("label",{children:[m.jsxs("span",{children:[d,": ",m.jsx("b",{children:r[_]})]}),m.jsx("input",{type:"range",min:g,max:p,step:v,value:r[_],onChange:y=>t(r.map((S,E)=>E===_?+y.target.value:S))})]},f))}),l?m.jsx("p",{className:"err",children:l}):i&&m.jsxs("div",{className:"verdict",children:[m.jsx("b",{className:i.label==="dust"?"du":i.label==="smoke"?"sm":i.label==="not sure"?"":"fo",children:i.label}),m.jsxs("span",{children:["Scores: ",Object.entries(i.score).map(([f,d])=>`${f} ${d}`).join(" · "),". A label needs a score of at least 3 and a lead of at least 1."]})]}),m.jsx("p",{className:"soft",children:"Rule-based, tuned on synthetic signals. Public-monitor data showed that the PM ratio and CO alone barely change between smoke and dust, which is why the laser shape signal is included. That signal has not been tested with real hardware."})]})}function nR({active:r}){return m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"pagehead",children:m.jsxs("div",{children:[m.jsx("h2",{children:"Edge IoT layer"}),m.jsx("p",{children:"Low-cost sensors at the site and on the street report to an edge gateway, which subtracts the upwind background, labels events and switches the dust gun without waiting for the cloud."})]})}),m.jsxs("main",{children:[m.jsxs("section",{children:[m.jsx("h2",{children:"Devices in the design"}),m.jsx("div",{className:"scroll",children:m.jsxs("table",{className:"tbl",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Layer"}),m.jsx("th",{children:"Device"}),m.jsx("th",{children:"Role"}),m.jsx("th",{children:"Status in this repository"})]})}),m.jsxs("tbody",{children:[m.jsxs("tr",{children:[m.jsx("td",{children:"Site"}),m.jsx("td",{children:"4 boundary PM sensors (N, E, S, W)"}),m.jsx("td",{children:"Upwind and downwind PM10; downwind minus upwind is the site’s own dust"}),m.jsx("td",{children:"Simulated"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"Site"}),m.jsx("td",{children:"Wind sensor"}),m.jsx("td",{children:"Tells which sensor is downwind"}),m.jsx("td",{children:"Simulated (inputs from real monitor statistics)"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"Site"}),m.jsx("td",{children:"Edge gateway + fixed camera"}),m.jsx("td",{children:"Background subtraction, dust/smoke/fog label, dust-gun control"}),m.jsx("td",{children:"Simulated on the 3D scene; sample device script"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"Site"}),m.jsx("td",{children:"Dust gun / water at the drill bit"}),m.jsx("td",{children:"Mist pulses above 15 µg/m³ over background"}),m.jsx("td",{children:"Simulated"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"Street"}),m.jsx("td",{children:"Street-light sensors, 2 mobile sensors"}),m.jsx("td",{children:"Separate one site’s dust from its neighbours’"}),m.jsx("td",{children:"Simulated (Street agents page)"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"Any"}),m.jsxs("td",{children:["Real device via ",m.jsx("code",{children:"POST /api/readings"})]}),m.jsx("td",{children:"Ingest live readings"}),m.jsx("td",{children:"Implemented, in-memory, no authentication"})]})]})]})})]}),m.jsxs("div",{className:"two",children:[m.jsxs("section",{children:[m.jsx("h2",{children:"Live device feed"}),m.jsx(tR,{active:r})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"Dust, smoke or fog? Try the edge classifier"}),m.jsx(eR,{})]})]})]})]})}const J0=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Hv({cfg:r,setCfg:t,want:i}){const[s,l]=Wt.useState(!1),[c,f]=Wt.useState("");if(!r)return null;const d=r.data_source===i,g=async()=>{l(!0);try{t(await eS(i)),f("")}catch{f("The data source could not be changed.")}l(!1)};return m.jsxs("p",{className:"source",children:[d?m.jsx("span",{className:"pill on",children:"Active data source"}):m.jsx("button",{className:"act",onClick:g,disabled:s,children:i==="space"?"Connect to space (allow satellite calls)":"Use local configuration (offline)"}),c&&m.jsx("span",{className:"err",children:c})]})}function iR({cfg:r,setCfg:t}){const[i,s]=Wt.useState(null);if(Wt.useEffect(()=>{nS().then(s).catch(()=>{})},[]),!r)return m.jsx("p",{className:"soft",children:"Loading the configuration… (the backend must be running)"});const l=r.local,c=Math.max(1,...(i||[]).map(f=>f.passes));return m.jsxs(m.Fragment,{children:[m.jsx(Hv,{cfg:r,setCfg:t,want:"local"}),m.jsx("p",{children:"In local mode nothing leaves this computer. Ground data comes from the tables below, and satellite passes are simulated from a 5-day revisit and a monthly chance of cloud. Results are fully repeatable offline."}),m.jsxs("div",{className:"two",children:[m.jsxs("section",{children:[m.jsx("h3",{children:"Active configuration"}),m.jsxs("dl",{className:"facts wide",children:[m.jsx("dt",{children:"Configuration file"}),m.jsxs("dd",{children:["configs/",r.config_file]}),m.jsx("dt",{children:"City"}),m.jsx("dd",{children:l.city}),m.jsx("dt",{children:"Role"}),m.jsx("dd",{children:l.role||"—"}),m.jsx("dt",{children:"Data folder"}),m.jsx("dd",{children:l.data_dir}),m.jsx("dt",{children:"Background monitors"}),m.jsx("dd",{children:l.stations}),m.jsx("dt",{children:"Areas"}),m.jsx("dd",{children:l.locations})]}),m.jsx("h3",{children:"Local tables"}),m.jsx("div",{className:"scroll",children:m.jsxs("table",{className:"tbl",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"File"}),m.jsx("th",{children:"Rows"})]})}),m.jsx("tbody",{children:l.files.map(f=>m.jsxs("tr",{children:[m.jsx("td",{children:f.name}),m.jsx("td",{children:ss(f.rows)})]},f.name))})]})}),m.jsxs("p",{className:"soft",children:["To use another city, point ",m.jsx("code",{children:"DUSTORBIT_DATA_DIR"})," at a folder with the same table layout. See ",m.jsx("code",{children:"docs/ADAPT_TO_YOUR_CITY.md"}),"."]})]}),m.jsxs("section",{children:[m.jsx("h3",{children:"Simulated overpass schedule"}),i?m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"rows",children:i.map(f=>m.jsxs("div",{children:[m.jsx("span",{children:J0[f.month-1]}),m.jsxs("div",{className:"bar2",children:[m.jsx("i",{style:{width:f.passes/c*100+"%",background:"var(--line)"}}),m.jsx("i",{style:{width:f.expected_clear/c*100+"%",background:"var(--mist)"}})]}),m.jsx("b",{children:f.expected_clear})]},f.month))}),m.jsxs("p",{className:"key",children:[m.jsx("i",{style:{background:"var(--line)"}}),"Passes ",m.jsx("i",{className:"b"}),"Expected clear passes. Cloud chances are assumptions for the reference city, highest in its wet season."]})]}):m.jsx("p",{className:"soft",children:"Loading…"}),m.jsx("h3",{children:"City background PM10 by month (median of monitors)"}),m.jsxs("p",{className:"soft",children:[l.city_pm10_month.map((f,d)=>`${J0[d]} ${f}`).join(" · ")," µg/m³"]})]})]})]})}function aR({cfg:r,setCfg:t,locs:i,loc:s,setLocId:l}){const c=r?.data_source==="space",[f,d]=Wt.useState(null),[g,p]=Wt.useState({list:[],msg:""}),[v,_]=Wt.useState(null);Wt.useEffect(()=>{if(!s||!c)return;let E=!0;return _(null),p({list:[],msg:"Looking for recent Sentinel-2 images…"}),oS(s.lat,s.lon).then(A=>E&&p({list:A,msg:A.length?"":`No image with under ${r.space.max_cloud}% cloud in the last ${r.space.lookback_days} days.`})).catch(()=>E&&p({list:[],msg:"The satellite catalogue could not be reached. The server needs internet access for this layer."})),()=>{E=!1}},[s,c]);const y=async()=>{d({msg:"Testing the connection…"});try{const E=await iS();d({ok:!0,msg:`Connected to ${E.provider}. ${E.scenes_found} recent scenes found in ${ss(E.latency_ms)} ms.`})}catch{d({ok:!1,msg:"The catalogue did not answer. Check the server’s internet access."})}},S=async()=>{_({message:"Reading the satellite bands (this can take a minute)…",points:[]});try{_(await rS(s.lat,s.lon))}catch{_({message:"The satellite service could not be reached.",points:[]})}};return m.jsxs(m.Fragment,{children:[m.jsx(Hv,{cfg:r,setCfg:t,want:"space"}),r&&m.jsxs("p",{children:["Provider: ",r.space.provider,". Collection ",m.jsx("code",{children:r.space.collection}),", cloud below ",r.space.max_cloud,"%, last ",r.space.lookback_days," days. No key is needed."]}),c?m.jsxs(m.Fragment,{children:[m.jsxs("p",{children:[m.jsx("button",{className:"act ghost",onClick:y,children:"Test connection"})," ",f&&m.jsx("span",{className:f.ok===!1?"err":"soft","aria-live":"polite",children:f.msg})]}),m.jsxs("div",{className:"two",children:[m.jsxs("section",{children:[m.jsx("h3",{children:"Choose an area"}),m.jsx(Fv,{locs:i,loc:s,pick:l,cfg:r}),m.jsxs("label",{className:"pick",htmlFor:"sarea",children:["Area",m.jsx("select",{id:"sarea",value:s?.id||"",onChange:E=>l(E.target.value),children:i.map(E=>m.jsx("option",{value:E.id,children:E.name},E.id))})]})]}),m.jsxs("section",{children:[m.jsxs("h3",{children:["Recent scenes",s?` near ${s.name}`:""]}),g.msg&&m.jsx("p",{className:"soft",children:g.msg}),m.jsx("div",{className:"scenes",children:g.list.map(E=>m.jsxs("figure",{children:[E.thumbnail&&m.jsx("img",{src:E.thumbnail,alt:"Sentinel-2 scene "+E.date,loading:"lazy"}),m.jsxs("figcaption",{children:[Jo(E.date),", cloud ",E.cloud,"%"]})]},E.id))}),m.jsx("button",{className:"act",onClick:S,disabled:!s,children:"Compute bare-soil series here"}),v&&m.jsxs("p",{"aria-live":"polite",children:[v.message," ",v.points.map(E=>`${Jo(E.date)}: ${E.bare_soil}`).join(", "),v.hidden?` (${v.hidden} scenes hidden by cloud)`:""]}),m.jsx("p",{className:"soft",children:"Live calls have not yet been validated against sites with known start dates."})]})]})]}):m.jsx("p",{className:"soft",children:"The server is in local mode, so it makes no satellite calls. Connect to space above to use live imagery."})]})}function sR({locs:r,loc:t,setLocId:i,cfg:s,setCfg:l}){const[c,f]=Wt.useState("local");return Wt.useEffect(()=>{s&&f(s.data_source)},[!!s]),m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"pagehead",children:[m.jsxs("div",{children:[m.jsx("h2",{children:"Space monitoring: Satellite-as-a-Service"}),m.jsx("p",{children:"The space layer uses free Sentinel-2 imagery to notice new ground work around a site through a bare-soil index. It confirms activity; it does not measure dust from a single house. Choose where the data comes from: a local configuration that works offline, or a live connection to space."})]}),s&&m.jsxs("span",{className:"pill "+(s.data_source==="space"?"on":""),children:["Data source: ",s.data_source==="space"?"Space (live)":"Local (offline)"]})]}),m.jsx("div",{className:"tabs",role:"tablist","aria-label":"Data source",children:[["local","Local configuration"],["space","Space connection"]].map(([d,g])=>m.jsx("button",{role:"tab","aria-selected":c===d,onClick:()=>f(d),children:g},d))}),m.jsxs("main",{children:[m.jsx("section",{role:"tabpanel",children:c==="local"?m.jsx(iR,{cfg:s,setCfg:l}):m.jsx(aR,{cfg:s,setCfg:l,locs:r,loc:t,setLocId:i})}),m.jsxs("section",{children:[m.jsx("h2",{children:"How the space layer works"}),m.jsxs("ol",{className:"flow",children:[m.jsxs("li",{children:[m.jsx("b",{children:"Find scenes"})," Search the public STAC catalogue for Sentinel-2 L2A images over the site with acceptable cloud cover."]}),m.jsxs("li",{children:[m.jsx("b",{children:"Read a small window"})," About 60 × 60 m around the site, from the blue, red, near-infrared and short-wave infrared bands."]}),m.jsxs("li",{children:[m.jsx("b",{children:"Mask clouds"})," Keep only pixels the scene classification marks as vegetation, soil, water or unclassified."]}),m.jsxs("li",{children:[m.jsx("b",{children:"Bare-soil index"})," BSI = ((SWIR + red) − (NIR + blue)) / ((SWIR + red) + (NIR + blue)). Higher means more exposed soil."]}),m.jsxs("li",{children:[m.jsx("b",{children:"Alert the agents"})," A clear rise in BSI suggests newly opened ground; in the street simulation, a clear pass updates each site’s known work stage."]})]})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"Satellite-as-a-Service: the proposed extension"}),m.jsxs("p",{children:["The aim is to grow this layer into a shared service that cities, researchers and health programmes anywhere could subscribe to, especially in fast-growing cities where ground monitors are few. This part is a ",m.jsx("b",{children:"proposal, not a working product"}),"."]}),m.jsx("div",{className:"scroll",children:m.jsxs("table",{className:"tbl",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Capability"}),m.jsx("th",{children:"Status"})]})}),m.jsxs("tbody",{children:[m.jsxs("tr",{children:[m.jsx("td",{children:"Local (offline) and space (live) data sources with a runtime switch"}),m.jsx("td",{children:"Implemented"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"Scene search and bare-soil time series for one point"}),m.jsx("td",{children:"Implemented; live calls not yet validated"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"Simulated 5-day overpass schedule with cloud chance by month"}),m.jsx("td",{children:"Implemented (simulation)"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"City-wide detection of newly opened construction ground"}),m.jsx("td",{children:"Proposed"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"Linking active sites to ground sensors and to exposure of nearby homes, schools and clinics"}),m.jsx("td",{children:"Proposed"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"Dust-exposure layers to support research on dust allergy and respiratory wellbeing"}),m.jsx("td",{children:"Proposed; needs health-research partners and ethics review"})]}),m.jsxs("tr",{children:[m.jsx("td",{children:"Higher-resolution or commercial imagery, aerosol products"}),m.jsx("td",{children:"Proposed; licensing to be checked"})]})]})]})}),m.jsx("p",{className:"soft",children:"Imagery: Copernicus Sentinel-2 data via Earth Search. Basemap: Esri World Imagery; check Esri’s terms before commercial use."})]})]})]})}const rR=[{p:1,p_best:[.0732,.0706,.0758],quality:[.7685,.7625,.7746]},{p:2,p_best:[.0908,.0873,.0945],quality:[.7931,.7878,.7985]},{p:3,p_best:[.1619,.1517,.1721],quality:[.8462,.8423,.8502]}],oR={p_best:.01},lR={qaoa_32:[.97,.945,.99],random_32:[.225,.17,.285],qaoa_8:[.685,.62,.75],greedy:[.755,.695,.815],independent:[.215,.16,.27]},cR={random:{top_site_found:[.65,.6,.7017],error:[.4004,.3717,.4308],stopped_share:[.1495,.1449,.154],clashes:[.7778,.7544,.8033]},independent:{top_site_found:[.6344,.5822,.6861],error:[.445,.4102,.4817],stopped_share:[.2311,.2214,.2415],clashes:[1.2011,1.1211,1.2811]},greedy:{top_site_found:[.6739,.6289,.7206],error:[.3854,.3604,.4114],stopped_share:[.2158,.207,.2253],clashes:[.2456,.1994,.2956]},exact:{top_site_found:[.6661,.6217,.7117],error:[.3814,.3557,.4085],stopped_share:[.2191,.2096,.2293],clashes:[.1439,.1094,.1828]},quantum:{top_site_found:[.6661,.6217,.7122],error:[.3814,.356,.4084],stopped_share:[.2189,.2093,.2291],clashes:[.1517,.1161,.19]},no_satellite:{top_site_found:[.6639,.6139,.7128],error:[.4112,.3801,.4441],stopped_share:[.2204,.2112,.2302],clashes:[.1044,.0683,.1456]},no_mobile:{top_site_found:[.6217,.5678,.6756],error:[.4208,.3976,.4435],stopped_share:[.2137,.2044,.2235],clashes:[0,0,0]}},uR=[{factor:.1,raw_kg:.159,net_kg:.088,water_l:5902},{factor:1,raw_kg:1.758,net_kg:.719,water_l:17252},{factor:10,raw_kg:18.484,net_kg:7.395,water_l:22473}],fR={build:{raw_kg:8.139,net_kg:5.221,stopped_kg:2.918,water_l:113238,g_per_1000l:25.8,kg_per_floor:4.07,g_per_sqft:4.52},demolish:{raw_kg:3.755,net_kg:2.056,stopped_kg:1.699,water_l:45901,g_per_1000l:37,kg_per_floor:1.878,g_per_sqft:2.09},borewell:{raw_kg:1.758,net_kg:.719,stopped_kg:1.039,water_l:17252,g_per_1000l:60.2,kg_per_floor:.879,g_per_sqft:.98}},hR={train:14,test:200,streets:60,days:30},Hi={depth:rR,uniform:oR,solver:lR,street:cR,borewell:uR,sites:fR,setup:hR},$0=(r,t)=>t.map(i=>r[i].name.slice(-1)).join(" + "),Yh=r=>`${ia(r[0])} (${ia(r[1])} to ${ia(r[2])})`,dR=r=>`${(r[0]*100).toFixed(1)}% (${(r[1]*100).toFixed(1)} to ${(r[2]*100).toFixed(1)})`;function pR(){const[r,t]=Wt.useState(null),[i,s]=Wt.useState(20),[l,c]=Wt.useState("");if(Wt.useEffect(()=>{sS().then(t).catch(()=>c("The street simulation did not load. Check that the backend server is running."))},[]),!r)return m.jsx("section",{children:m.jsx("p",{children:l||"The agents are working through 30 days (the quantum circuit is simulated on this computer, so this takes a few seconds)…"})});const f=r.days[i],d=Math.max(...f.true,...f.est),g=f.quantum,p=_=>400+_*5,v=_=>128-_*5;return m.jsxs("section",{children:[m.jsxs("div",{className:"track",children:[m.jsxs("label",{htmlFor:"sday",children:["Street day ",i+1," of ",r.days.length]}),m.jsx("input",{id:"sday",type:"range",min:"0",max:r.days.length-1,value:i,onChange:_=>s(+_.target.value)})]}),m.jsx("div",{className:"scroll",children:m.jsxs("svg",{viewBox:"0 0 800 256",className:"street",role:"img","aria-label":`Street plan. ${r.sites[f.top].name} is the agents' top source.`,children:[m.jsx("rect",{width:"800",height:"256",fill:"var(--band)"}),m.jsx("rect",{y:"100",width:"800",height:"56",fill:"#5b5a58"}),m.jsx("path",{d:"M0 128H800",stroke:"#fff",strokeDasharray:"18 16",strokeWidth:"2"}),r.sites.map((_,y)=>m.jsxs("g",{children:[m.jsx("rect",{x:p(_.x)-46,y:v(_.y)-34,width:"92",height:"62",fill:y===f.top?"#a63f1e":"#b98a6a",rx:"3"}),m.jsx("text",{x:p(_.x),y:v(_.y)-12,textAnchor:"middle",className:"t1",children:_.name}),m.jsx("text",{x:p(_.x),y:v(_.y)+6,textAnchor:"middle",className:"t2",children:f.stage[y]}),m.jsxs("text",{x:p(_.x),y:v(_.y)+22,textAnchor:"middle",className:"t2",children:[Math.round(f.est[y]*1e3)," g?"]})]},y)),r.lights.map(_=>m.jsx("circle",{cx:p(_.x),cy:v(_.y),r:"7",fill:"#f0b323",stroke:"#22140f"},_.id)),f.plan.sensors.map(_=>m.jsx("rect",{x:p(r.mobile[_].x)-8,y:v(r.mobile[_].y)-8,width:"16",height:"16",fill:"#fff",stroke:"#22140f",strokeWidth:"3"},_)),f.plan.carts.map(_=>m.jsx("path",{d:`M${p(r.sites[_].x)-40} ${v(r.sites[_].y)+(r.sites[_].y>0?40:-47)}h28v9h-28z`,fill:"#74b9e6",stroke:"#22140f",strokeWidth:"2"},_)),m.jsx("g",{transform:`translate(764 34) rotate(${f.dir+180})`,children:m.jsx("path",{d:"M0 18V-12M-7 -4L0 -15L7 -4",stroke:"var(--ink)",strokeWidth:"4",fill:"none"})}),m.jsx("text",{x:"764",y:"68",textAnchor:"middle",className:"t3",children:"wind"})]})}),m.jsxs("p",{className:"key",children:[m.jsx("i",{style:{background:"#a63f1e"}}),"Agents’ top source ",m.jsx("i",{style:{background:"#f0b323",borderRadius:9}}),"Street-light sensor ",m.jsx("i",{style:{background:"#fff",border:"2px solid #22140f"}}),"Mobile sensor ",m.jsx("i",{style:{background:"#74b9e6"}}),"Mist cart"]}),m.jsxs("div",{className:"two",children:[m.jsxs("div",{children:[m.jsx("h3",{children:"What the agents said"}),m.jsx("ol",{className:"log",children:f.log.map((_,y)=>m.jsxs("li",{children:[m.jsx("b",{children:_.agent})," ",_.text]},y))})]}),m.jsxs("div",{children:[m.jsx("h3",{children:"True dust and the agents’ estimate"}),m.jsx("div",{className:"rows st",children:r.sites.map((_,y)=>m.jsxs("div",{children:[m.jsx("span",{children:_.name}),m.jsxs("div",{className:"pair",children:[m.jsx("i",{style:{width:f.true[y]/d*100+"%"}}),m.jsx("i",{style:{width:f.est[y]/d*100+"%"}})]}),m.jsxs("b",{children:[Math.round(f.true[y]*1e3)," g"]})]},y))}),m.jsxs("p",{className:"key",children:[m.jsx("i",{className:"a"}),"True ",m.jsx("i",{className:"b"}),"Estimated. ",f.hit?"The agents picked the right site today.":`The agents were wrong today. The dustiest site was ${r.sites[f.true.indexOf(Math.max(...f.true))].name}.`]}),g&&m.jsxs(m.Fragment,{children:[m.jsx("h3",{children:"How the quantum circuit weighed the plans"}),m.jsxs("p",{children:["100 plans are possible. Pure chance gives each one 1%. The circuit gave the best plan ",ia(g.p_best),"."]}),m.jsx("div",{className:"rows st",children:g.top.slice(0,5).map((_,y)=>m.jsxs("div",{children:[m.jsxs("span",{children:["Mist ",$0(r.sites,_.carts),", sensors ",$0(r.sites,_.sensors)]}),m.jsx("div",{className:"bar2",children:m.jsx("i",{style:{width:_.p/g.top[0].p*100+"%",background:_.best?"var(--net)":"var(--mist)"}})}),m.jsx("b",{children:ia(_.p)})]},y))}),m.jsxs("p",{className:"key",children:[m.jsx("i",{className:"d"}),"Best plan ",m.jsx("i",{className:"b"}),"Other plans"]})]})]})]}),m.jsx("p",{children:m.jsx("a",{className:"act",href:uS("exact"),children:"Download street log (CSV)"})})]})}function mR(){return m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"pagehead",children:m.jsxs("div",{children:[m.jsx("h2",{children:"Street agents and quantum planning"}),m.jsx("p",{children:"Five building sites share two mist carts and two mobile sensors. Six rule-based agents (Satellite, Edge, Trace, Quantum planner, Guard, Report) write their wishes into one shared cost; a 10-qubit QAOA circuit, simulated with PennyLane, samples plans that always respect the equipment limits, and a classical guard has the last word."})]})}),m.jsxs("main",{children:[m.jsx(pR,{}),m.jsxs("section",{children:[m.jsx("h2",{children:"The shared cost"}),m.jsx("pre",{className:"code",children:`cost =  - dust it can stop        * x   (mist agent)
        + price of a visit        * x   (water)
        - days since last visit   * x   (fairness)
        - what we would learn     * y   (trace agent)
        - age of last clear image * y   (satellite agent)
        + mist spoils a sensor    * x*y (edge agent)
        + same view twice         * y*y (edge agent)`}),m.jsxs("p",{className:"soft",children:["x: send a mist cart to a site (exactly 2). y: place a mobile sensor (exactly 2). The circuit starts in an equal mix of the 100 allowed plans (Dicke state) and mixes with XY gates, so it can never propose 3 carts or 1 sensor. ",m.jsx("b",{children:"No quantum advantage is claimed"}),": a normal computer checks all 100 plans instantly."]})]})]})]})}function gR(){const r=Hi.solver,t=Hi.street,i=(c,f)=>m.jsx("div",{className:"rows st",children:c.map(([d,g,p])=>m.jsxs("div",{children:[m.jsx("span",{children:d}),m.jsx("div",{className:"bar2",children:m.jsx("i",{style:{width:g[0]/f*100+"%",background:p||"var(--soft)"}})}),m.jsx("b",{children:ia(g[0])})]},d))}),s=[["quantum","Quantum agents"],["exact","Exact classical answer"],["greedy","Greedy"],["independent","Agents that do not negotiate"],["random","Random plans"],["no_satellite","Exact, no satellite"],["no_mobile","Exact, no mobile sensors"]],l={build:"Building construction, 2 floors, 1 year",demolish:"Building demolition, 2 floors, 3 months",borewell:"Borewell drilling, 300 m, 10 days"};return m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"pagehead",children:m.jsxs("div",{children:[m.jsx("h2",{children:"Research results (simulated)"}),m.jsxs("p",{children:["Every number here is produced by ",m.jsx("code",{children:"python research/run_experiments.py"})," (about 7 minutes) and stored in ",m.jsx("code",{children:"research/results.json"}),". Brackets are 95% bootstrap intervals. Nothing has been checked against a real building site."]})]})}),m.jsxs("main",{children:[m.jsxs("div",{className:"two",children:[m.jsxs("section",{children:[m.jsx("h3",{children:"How often each method finds the best plan"}),i([["Quantum circuit, 32 samples",r.qaoa_32,"var(--net)"],["Quantum circuit, 8 samples",r.qaoa_8],["Step-by-step classical (greedy)",r.greedy],["Random, 32 samples",r.random_32],["Agents that do not negotiate",r.independent]],1),m.jsxs("p",{className:"soft",children:[Hi.setup.train," training problems, ",Hi.setup.test," separate test problems. This shows the method works, not that quantum is faster."]})]}),m.jsxs("section",{children:[m.jsx("h3",{children:"Error in each site’s dust estimate (lower is better)"}),i([["Quantum agents",t.quantum.error,"var(--net)"],["Exact classical answer",t.exact.error],["No satellite",t.no_satellite.error],["No mobile sensors",t.no_mobile.error],["Agents that do not negotiate",t.independent.error]],.5),m.jsxs("p",{className:"soft",children:["Negotiation cut the error. The dustiest site was still named on only ",ia(t.quantum.top_site_found[0])," of days, below the 80% goal for a real pilot."]})]})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"Circuit depth"}),m.jsx("div",{className:"scroll",children:m.jsxs("table",{className:"tbl",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Circuit depth"}),m.jsx("th",{children:"Chance of the best plan in one sample"})]})}),m.jsxs("tbody",{children:[m.jsxs("tr",{children:[m.jsx("td",{children:"Pure chance"}),m.jsxs("td",{children:[(Hi.uniform.p_best*100).toFixed(1),"%"]})]}),Hi.depth.map(c=>m.jsxs("tr",{children:[m.jsx("td",{children:c.p}),m.jsx("td",{children:dR(c.p_best)})]},c.p))]})]})})]}),m.jsxs("section",{children:[m.jsxs("h2",{children:[Hi.setup.streets," simulated streets, ",Hi.setup.days," days each"]}),m.jsx("div",{className:"scroll",children:m.jsxs("table",{className:"tbl",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Setup"}),m.jsx("th",{children:"Dust estimate error"}),m.jsx("th",{children:"Dustiest site named"}),m.jsx("th",{children:"Dust stopped"}),m.jsx("th",{children:"Clashes a day"})]})}),m.jsx("tbody",{children:s.map(([c,f])=>m.jsxs("tr",{children:[m.jsx("td",{children:f}),m.jsx("td",{children:Yh(t[c].error)}),m.jsx("td",{children:Yh(t[c].top_site_found)}),m.jsx("td",{children:Yh(t[c].stopped_share)}),m.jsx("td",{children:t[c].clashes[0].toFixed(2)})]},c))})]})}),m.jsx("p",{className:"soft",children:"A clash is a mobile sensor placed where mist spoils its reading. Quantum, exact and greedy planning gave nearly the same street results: the gain comes from negotiation, not from quantum computing."})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"One 30 × 40 ft site, three use cases"}),m.jsx("div",{className:"scroll",children:m.jsxs("table",{className:"tbl",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Use case"}),m.jsx("th",{children:"PM10 made"}),m.jsx("th",{children:"Stopped by water"}),m.jsx("th",{children:"Water"})]})}),m.jsx("tbody",{children:Object.entries(Hi.sites).map(([c,f])=>m.jsxs("tr",{children:[m.jsx("td",{children:l[c]}),m.jsx("td",{children:ti(f.raw_kg)}),m.jsx("td",{children:ti(f.stopped_kg)}),m.jsxs("td",{children:[ss(f.water_l)," L"]})]},c))})]})}),m.jsxs("p",{className:"soft",children:["Borewell sensitivity: if the assumed release share is 10 times lower or higher, dust is ",Hi.borewell.map(c=>ti(c.raw_kg)).join(", ")," for factors ",Hi.borewell.map(c=>c.factor+"×").join(", "),"."]})]})]})]})}const _R=["construction dust","dust allergy","human respiratory wellbeing","PM10","air quality monitoring","Edge AI","Edge IoT","Internet of Things","quantum computing","QAOA","quantum optimisation","PennyLane","multi-agent systems","agentic AI","digital twin","Satellite-as-a-Service","space monitoring","Earth observation","Sentinel-2","remote sensing","smart cities","climate tech","environmental monitoring","public health","developing nations","sustainable construction","open research software","AI-generated"];function vR(){return m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"pagehead",children:m.jsxs("div",{children:[m.jsxs("h2",{children:["About ",zs]}),m.jsxs("p",{children:[Kh,". Version ",Qh,"."]})]})}),m.jsxs("main",{children:[m.jsxs("section",{className:"notice",children:[m.jsx("h2",{children:"AI-generated tool. Ongoing work."}),m.jsxs("p",{children:[zs," was produced with substantial help from AI systems: parts of the code, the simulation, the 3D scenes and the text were AI-generated and then reviewed by the author. It is an ",m.jsx("b",{children:"ongoing research prototype"}),", not a finished or validated product."]}),m.jsxs("ul",{children:[m.jsxs("li",{children:["Site dust, sensor signals, agent decisions and the 3D scenes come from a ",m.jsx("b",{children:"simulation"}),". They are not measurements of any real house, street, builder or person."]}),m.jsx("li",{children:"Information in this tool may be incomplete or wrong. Check every number against its source before relying on it."}),m.jsx("li",{children:"Do not use it for medical or allergy advice, health decisions, worker safety, fines, legal claims, permits or public accusations."}),m.jsxs("li",{children:["The software and its content are provided ",m.jsx("b",{children:"“as is”, without warranty of any kind"}),". To the extent the law allows, the author and contributors accept ",m.jsx("b",{children:"no responsibility or liability"})," for any loss, harm, error or misuse arising from it. Sections 7 and 8 of the Apache License 2.0 set out the full terms."]}),m.jsx("li",{children:"Anyone who connects real sensors or cameras is responsible for consent, privacy, calibration and local law."})]})]}),m.jsxs("div",{className:"two",children:[m.jsxs("section",{children:[m.jsx("h2",{children:"The core problem"}),m.jsx("p",{children:"Construction, demolition and drilling put fine mineral dust into the air that neighbours, workers and children breathe. Dust exposure is linked in the medical literature to allergic and respiratory symptoms, and dry drilling or cutting of rock can release crystalline silica. In fast-growing cities, especially in developing nations, there are few monitors and nobody can say which site made the dust or whether control worked."}),m.jsxs("p",{children:[zs," explores one possible approach to that ",m.jsx("b",{children:"human dust-allergy and respiratory-exposure problem"}),": combine Edge-IoT sensors at the site, sensors on the street, negotiating AI agents with a quantum-optimisation step, and space monitoring through a Satellite-as-a-Service layer, so that dust can be attributed and controlled. It has not been tested on people or real sites, and it does not claim any health benefit."]})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"We are looking for collaborators"}),m.jsxs("p",{children:[m.jsx("b",{children:"DustOrbit AI is the idea of Pavan Manjunath"})," (ORCID ",m.jsx("a",{href:j_,target:"_blank",rel:"noreferrer",children:"0000-0002-2694-8807"}),"). I am looking for collaboration to advance this research, and everyone is welcome to refer to it, download it and extend it. Contributions are especially welcome on:"]}),m.jsxs("ul",{children:[m.jsx("li",{children:"Real measurements beside a certified PM10 monitor at a building site"}),m.jsxs("li",{children:["Extending the space layer into a ",m.jsx("b",{children:"Satellite-as-a-Service"})," offering for city-wide monitoring of new construction"]}),m.jsx("li",{children:"Partnerships with public-health and allergy researchers (with ethics approval) to study dust exposure and wellbeing"}),m.jsx("li",{children:"Edge-IoT hardware, device security and a real database"}),m.jsx("li",{children:"Running the quantum step on real hardware and on larger problems"})]}),m.jsxs("p",{children:["See ",m.jsx("code",{children:"CONTRIBUTING.md"})," and ",m.jsx("code",{children:"ROADMAP.md"})," in the repository."]})]})]}),m.jsxs("div",{className:"two",children:[m.jsxs("section",{children:[m.jsx("h2",{children:"Cite this software"}),m.jsxs("p",{children:["Use the metadata in ",m.jsx("code",{children:"CITATION.cff"})," (GitHub’s “Cite this repository” button reads it). DOI (all versions): ",m.jsx("a",{href:"https://doi.org/10.5281/zenodo.25784870",target:"_blank",rel:"noreferrer",children:"10.5281/zenodo.25784870"}),"."]}),m.jsx("pre",{className:"code",children:`Manjunath, P. (2026). ${zs}: ${Kh}
(Version ${Qh}) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25784870`}),m.jsxs("p",{children:["Author: Pavan Manjunath, ORCID ",m.jsx("a",{href:j_,target:"_blank",rel:"noreferrer",children:"0000-0002-2694-8807"})]})]}),m.jsxs("section",{children:[m.jsx("h2",{children:"Licences and data credits"}),m.jsxs("ul",{children:[m.jsx("li",{children:"Code: Apache License 2.0. Text and figures: CC BY 4.0. Derived air data: ODbL 1.0. Climate normals: CC BY-SA 4.0."}),m.jsx("li",{children:"Reference-city air data: CPCB, through the India CPCB Air Quality archive by V. Matthew (ODbL 1.0)."}),m.jsx("li",{children:"Satellite imagery: Copernicus Sentinel-2 via Earth Search. Basemap: Esri World Imagery."})]}),m.jsx("h3",{children:"Keywords"}),m.jsx("p",{className:"tags-list",children:_R.map(r=>m.jsx("span",{children:r},r))})]})]})]})]})}const Yc=[["site","Site simulation"],["compare","Three-scenario view"],["edge","Edge IoT"],["street","Street agents & quantum"],["space","Space monitoring"],["results","Research results"],["about","About & disclaimer"]],Zh=()=>{const r=location.hash.replace(/^#\/?/,"");return Yc.some(t=>t[0]===r)?r:"site"};function xR(){const[r,t]=Wt.useState(Zh),[i,s]=Wt.useState(()=>new Set([Zh()])),[l,c]=Wt.useState([]),[f,d]=Wt.useState(null),[g,p]=Wt.useState(""),[v,_]=Wt.useState(null);Wt.useEffect(()=>{const M=()=>{const x=Zh();t(x),s(O=>new Set(O).add(x)),window.scrollTo(0,0)};return addEventListener("hashchange",M),()=>removeEventListener("hashchange",M)},[]),Wt.useEffect(()=>{aS().then(M=>{c(M),d(x=>x||M[0]?.id)}).catch(()=>p("The site data did not load. Start the backend (start.bat) and reload the page.")),tS().then(_).catch(()=>{})},[]),Wt.useEffect(()=>{document.title=`${zs}: ${Yc.find(M=>M[0]===r)[1]}`},[r]);const y=M=>{location.hash="#/"+M},S=l.find(M=>M.id===f),E={locs:l,loc:S,setLocId:d,go:y,cfg:v,setCfg:_},A={site:M=>m.jsx(ZA,{...E,active:M}),compare:M=>m.jsx(JA,{...E,active:M}),edge:M=>m.jsx(nR,{active:M}),street:()=>m.jsx(mR,{}),space:M=>m.jsx(sR,{...E,active:M}),results:()=>m.jsx(gR,{}),about:()=>m.jsx(vR,{})};return m.jsxs(m.Fragment,{children:[m.jsxs("header",{className:"top",children:[m.jsxs("div",{className:"brand",children:[m.jsx("a",{href:"#/site",children:m.jsx("b",{children:zs})}),m.jsx("span",{children:Kh})]}),m.jsx("p",{className:"badge",title:"See About & disclaimer",children:"AI-generated · Work in progress · Simulation, not measurement"}),m.jsx("nav",{"aria-label":"Pages",children:Yc.map(([M,x])=>m.jsx("a",{href:"#/"+M,"aria-current":r===M?"page":void 0,children:x},M))})]}),g&&m.jsx("p",{className:"err",role:"alert",children:g}),Yc.map(([M])=>i.has(M)&&m.jsx("div",{hidden:r!==M,className:"page",children:A[M](r===M)},M)),m.jsxs("footer",{className:"foot",children:[m.jsxs("p",{children:[m.jsx("b",{children:"AI-generated research prototype, ongoing work."})," Site dust, sensor signals and agent decisions come from a simulation. They are not measurements and may be wrong. Do not use them for health, allergy, safety, legal or regulatory decisions. Provided “as is” without warranty; the author accepts no responsibility for errors or misuse. ",m.jsx("a",{href:"#/about",children:"Full disclaimer"}),"."]}),m.jsxs("p",{children:["© 2026 Pavan Manjunath · ",zs," v",Qh," · Code Apache-2.0 · Text CC BY 4.0 · Derived air data ODbL 1.0 · Contributors welcome."]})]})]})}$y.createRoot(document.getElementById("root")).render(m.jsx(xR,{}));
