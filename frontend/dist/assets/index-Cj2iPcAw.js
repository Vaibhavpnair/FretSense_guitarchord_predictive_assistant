(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const u of a.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();function Kx(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Cd={exports:{}},Da={},Rd={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lv;function ET(){if(lv)return xt;lv=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),v=Symbol.iterator;function g(k){return k===null||typeof k!="object"?null:(k=v&&k[v]||k["@@iterator"],typeof k=="function"?k:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,T={};function _(k,Y,Ce){this.props=k,this.context=Y,this.refs=T,this.updater=Ce||x}_.prototype.isReactComponent={},_.prototype.setState=function(k,Y){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,Y,"setState")},_.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function M(){}M.prototype=_.prototype;function A(k,Y,Ce){this.props=k,this.context=Y,this.refs=T,this.updater=Ce||x}var P=A.prototype=new M;P.constructor=A,S(P,_.prototype),P.isPureReactComponent=!0;var C=Array.isArray,N=Object.prototype.hasOwnProperty,I={current:null},F={key:!0,ref:!0,__self:!0,__source:!0};function w(k,Y,Ce){var ke,$e={},ae=null,ve=null;if(Y!=null)for(ke in Y.ref!==void 0&&(ve=Y.ref),Y.key!==void 0&&(ae=""+Y.key),Y)N.call(Y,ke)&&!F.hasOwnProperty(ke)&&($e[ke]=Y[ke]);var ge=arguments.length-2;if(ge===1)$e.children=Ce;else if(1<ge){for(var Ve=Array(ge),We=0;We<ge;We++)Ve[We]=arguments[We+2];$e.children=Ve}if(k&&k.defaultProps)for(ke in ge=k.defaultProps,ge)$e[ke]===void 0&&($e[ke]=ge[ke]);return{$$typeof:n,type:k,key:ae,ref:ve,props:$e,_owner:I.current}}function D(k,Y){return{$$typeof:n,type:k.type,key:Y,ref:k.ref,props:k.props,_owner:k._owner}}function W(k){return typeof k=="object"&&k!==null&&k.$$typeof===n}function O(k){var Y={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Ce){return Y[Ce]})}var $=/\/+/g;function Z(k,Y){return typeof k=="object"&&k!==null&&k.key!=null?O(""+k.key):Y.toString(36)}function ee(k,Y,Ce,ke,$e){var ae=typeof k;(ae==="undefined"||ae==="boolean")&&(k=null);var ve=!1;if(k===null)ve=!0;else switch(ae){case"string":case"number":ve=!0;break;case"object":switch(k.$$typeof){case n:case e:ve=!0}}if(ve)return ve=k,$e=$e(ve),k=ke===""?"."+Z(ve,0):ke,C($e)?(Ce="",k!=null&&(Ce=k.replace($,"$&/")+"/"),ee($e,Y,Ce,"",function(We){return We})):$e!=null&&(W($e)&&($e=D($e,Ce+(!$e.key||ve&&ve.key===$e.key?"":(""+$e.key).replace($,"$&/")+"/")+k)),Y.push($e)),1;if(ve=0,ke=ke===""?".":ke+":",C(k))for(var ge=0;ge<k.length;ge++){ae=k[ge];var Ve=ke+Z(ae,ge);ve+=ee(ae,Y,Ce,Ve,$e)}else if(Ve=g(k),typeof Ve=="function")for(k=Ve.call(k),ge=0;!(ae=k.next()).done;)ae=ae.value,Ve=ke+Z(ae,ge++),ve+=ee(ae,Y,Ce,Ve,$e);else if(ae==="object")throw Y=String(k),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.");return ve}function Q(k,Y,Ce){if(k==null)return k;var ke=[],$e=0;return ee(k,ke,"","",function(ae){return Y.call(Ce,ae,$e++)}),ke}function X(k){if(k._status===-1){var Y=k._result;Y=Y(),Y.then(function(Ce){(k._status===0||k._status===-1)&&(k._status=1,k._result=Ce)},function(Ce){(k._status===0||k._status===-1)&&(k._status=2,k._result=Ce)}),k._status===-1&&(k._status=0,k._result=Y)}if(k._status===1)return k._result.default;throw k._result}var q={current:null},G={transition:null},ne={ReactCurrentDispatcher:q,ReactCurrentBatchConfig:G,ReactCurrentOwner:I};function ue(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:Q,forEach:function(k,Y,Ce){Q(k,function(){Y.apply(this,arguments)},Ce)},count:function(k){var Y=0;return Q(k,function(){Y++}),Y},toArray:function(k){return Q(k,function(Y){return Y})||[]},only:function(k){if(!W(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},xt.Component=_,xt.Fragment=t,xt.Profiler=o,xt.PureComponent=A,xt.StrictMode=i,xt.Suspense=d,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ne,xt.act=ue,xt.cloneElement=function(k,Y,Ce){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var ke=S({},k.props),$e=k.key,ae=k.ref,ve=k._owner;if(Y!=null){if(Y.ref!==void 0&&(ae=Y.ref,ve=I.current),Y.key!==void 0&&($e=""+Y.key),k.type&&k.type.defaultProps)var ge=k.type.defaultProps;for(Ve in Y)N.call(Y,Ve)&&!F.hasOwnProperty(Ve)&&(ke[Ve]=Y[Ve]===void 0&&ge!==void 0?ge[Ve]:Y[Ve])}var Ve=arguments.length-2;if(Ve===1)ke.children=Ce;else if(1<Ve){ge=Array(Ve);for(var We=0;We<Ve;We++)ge[We]=arguments[We+2];ke.children=ge}return{$$typeof:n,type:k.type,key:$e,ref:ae,props:ke,_owner:ve}},xt.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:a,_context:k},k.Consumer=k},xt.createElement=w,xt.createFactory=function(k){var Y=w.bind(null,k);return Y.type=k,Y},xt.createRef=function(){return{current:null}},xt.forwardRef=function(k){return{$$typeof:c,render:k}},xt.isValidElement=W,xt.lazy=function(k){return{$$typeof:p,_payload:{_status:-1,_result:k},_init:X}},xt.memo=function(k,Y){return{$$typeof:h,type:k,compare:Y===void 0?null:Y}},xt.startTransition=function(k){var Y=G.transition;G.transition={};try{k()}finally{G.transition=Y}},xt.unstable_act=ue,xt.useCallback=function(k,Y){return q.current.useCallback(k,Y)},xt.useContext=function(k){return q.current.useContext(k)},xt.useDebugValue=function(){},xt.useDeferredValue=function(k){return q.current.useDeferredValue(k)},xt.useEffect=function(k,Y){return q.current.useEffect(k,Y)},xt.useId=function(){return q.current.useId()},xt.useImperativeHandle=function(k,Y,Ce){return q.current.useImperativeHandle(k,Y,Ce)},xt.useInsertionEffect=function(k,Y){return q.current.useInsertionEffect(k,Y)},xt.useLayoutEffect=function(k,Y){return q.current.useLayoutEffect(k,Y)},xt.useMemo=function(k,Y){return q.current.useMemo(k,Y)},xt.useReducer=function(k,Y,Ce){return q.current.useReducer(k,Y,Ce)},xt.useRef=function(k){return q.current.useRef(k)},xt.useState=function(k){return q.current.useState(k)},xt.useSyncExternalStore=function(k,Y,Ce){return q.current.useSyncExternalStore(k,Y,Ce)},xt.useTransition=function(){return q.current.useTransition()},xt.version="18.3.1",xt}var uv;function em(){return uv||(uv=1,Rd.exports=ET()),Rd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cv;function TT(){if(cv)return Da;cv=1;var n=em(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,h){var p,v={},g=null,x=null;h!==void 0&&(g=""+h),d.key!==void 0&&(g=""+d.key),d.ref!==void 0&&(x=d.ref);for(p in d)i.call(d,p)&&!a.hasOwnProperty(p)&&(v[p]=d[p]);if(c&&c.defaultProps)for(p in d=c.defaultProps,d)v[p]===void 0&&(v[p]=d[p]);return{$$typeof:e,type:c,key:g,ref:x,props:v,_owner:o.current}}return Da.Fragment=t,Da.jsx=u,Da.jsxs=u,Da}var fv;function wT(){return fv||(fv=1,Cd.exports=TT()),Cd.exports}var pe=wT(),Ae=em();const AT=Kx(Ae);var Tu={},Pd={exports:{}},jn={},Dd={exports:{}},Ld={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dv;function bT(){return dv||(dv=1,(function(n){function e(G,ne){var ue=G.length;G.push(ne);e:for(;0<ue;){var k=ue-1>>>1,Y=G[k];if(0<o(Y,ne))G[k]=ne,G[ue]=Y,ue=k;else break e}}function t(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var ne=G[0],ue=G.pop();if(ue!==ne){G[0]=ue;e:for(var k=0,Y=G.length,Ce=Y>>>1;k<Ce;){var ke=2*(k+1)-1,$e=G[ke],ae=ke+1,ve=G[ae];if(0>o($e,ue))ae<Y&&0>o(ve,$e)?(G[k]=ve,G[ae]=ue,k=ae):(G[k]=$e,G[ke]=ue,k=ke);else if(ae<Y&&0>o(ve,ue))G[k]=ve,G[ae]=ue,k=ae;else break e}}return ne}function o(G,ne){var ue=G.sortIndex-ne.sortIndex;return ue!==0?ue:G.id-ne.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;n.unstable_now=function(){return a.now()}}else{var u=Date,c=u.now();n.unstable_now=function(){return u.now()-c}}var d=[],h=[],p=1,v=null,g=3,x=!1,S=!1,T=!1,_=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(G){for(var ne=t(h);ne!==null;){if(ne.callback===null)i(h);else if(ne.startTime<=G)i(h),ne.sortIndex=ne.expirationTime,e(d,ne);else break;ne=t(h)}}function C(G){if(T=!1,P(G),!S)if(t(d)!==null)S=!0,X(N);else{var ne=t(h);ne!==null&&q(C,ne.startTime-G)}}function N(G,ne){S=!1,T&&(T=!1,M(w),w=-1),x=!0;var ue=g;try{for(P(ne),v=t(d);v!==null&&(!(v.expirationTime>ne)||G&&!O());){var k=v.callback;if(typeof k=="function"){v.callback=null,g=v.priorityLevel;var Y=k(v.expirationTime<=ne);ne=n.unstable_now(),typeof Y=="function"?v.callback=Y:v===t(d)&&i(d),P(ne)}else i(d);v=t(d)}if(v!==null)var Ce=!0;else{var ke=t(h);ke!==null&&q(C,ke.startTime-ne),Ce=!1}return Ce}finally{v=null,g=ue,x=!1}}var I=!1,F=null,w=-1,D=5,W=-1;function O(){return!(n.unstable_now()-W<D)}function $(){if(F!==null){var G=n.unstable_now();W=G;var ne=!0;try{ne=F(!0,G)}finally{ne?Z():(I=!1,F=null)}}else I=!1}var Z;if(typeof A=="function")Z=function(){A($)};else if(typeof MessageChannel<"u"){var ee=new MessageChannel,Q=ee.port2;ee.port1.onmessage=$,Z=function(){Q.postMessage(null)}}else Z=function(){_($,0)};function X(G){F=G,I||(I=!0,Z())}function q(G,ne){w=_(function(){G(n.unstable_now())},ne)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(G){G.callback=null},n.unstable_continueExecution=function(){S||x||(S=!0,X(N))},n.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<G?Math.floor(1e3/G):5},n.unstable_getCurrentPriorityLevel=function(){return g},n.unstable_getFirstCallbackNode=function(){return t(d)},n.unstable_next=function(G){switch(g){case 1:case 2:case 3:var ne=3;break;default:ne=g}var ue=g;g=ne;try{return G()}finally{g=ue}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(G,ne){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var ue=g;g=G;try{return ne()}finally{g=ue}},n.unstable_scheduleCallback=function(G,ne,ue){var k=n.unstable_now();switch(typeof ue=="object"&&ue!==null?(ue=ue.delay,ue=typeof ue=="number"&&0<ue?k+ue:k):ue=k,G){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=ue+Y,G={id:p++,callback:ne,priorityLevel:G,startTime:ue,expirationTime:Y,sortIndex:-1},ue>k?(G.sortIndex=ue,e(h,G),t(d)===null&&G===t(h)&&(T?(M(w),w=-1):T=!0,q(C,ue-k))):(G.sortIndex=Y,e(d,G),S||x||(S=!0,X(N))),G},n.unstable_shouldYield=O,n.unstable_wrapCallback=function(G){var ne=g;return function(){var ue=g;g=ne;try{return G.apply(this,arguments)}finally{g=ue}}}})(Ld)),Ld}var hv;function CT(){return hv||(hv=1,Dd.exports=bT()),Dd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pv;function RT(){if(pv)return jn;pv=1;var n=em(),e=CT();function t(r){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+r,l=1;l<arguments.length;l++)s+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+r+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function a(r,s){u(r,s),u(r+"Capture",s)}function u(r,s){for(o[r]=s,r=0;r<s.length;r++)i.add(s[r])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},v={};function g(r){return d.call(v,r)?!0:d.call(p,r)?!1:h.test(r)?v[r]=!0:(p[r]=!0,!1)}function x(r,s,l,f){if(l!==null&&l.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:l!==null?!l.acceptsBooleans:(r=r.toLowerCase().slice(0,5),r!=="data-"&&r!=="aria-");default:return!1}}function S(r,s,l,f){if(s===null||typeof s>"u"||x(r,s,l,f))return!0;if(f)return!1;if(l!==null)switch(l.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function T(r,s,l,f,m,y,b){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=m,this.mustUseProperty=l,this.propertyName=r,this.type=s,this.sanitizeURL=y,this.removeEmptyString=b}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(r){_[r]=new T(r,0,!1,r,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(r){var s=r[0];_[s]=new T(s,1,!1,r[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(r){_[r]=new T(r,2,!1,r.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(r){_[r]=new T(r,2,!1,r,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(r){_[r]=new T(r,3,!1,r.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(r){_[r]=new T(r,3,!0,r,null,!1,!1)}),["capture","download"].forEach(function(r){_[r]=new T(r,4,!1,r,null,!1,!1)}),["cols","rows","size","span"].forEach(function(r){_[r]=new T(r,6,!1,r,null,!1,!1)}),["rowSpan","start"].forEach(function(r){_[r]=new T(r,5,!1,r.toLowerCase(),null,!1,!1)});var M=/[\-:]([a-z])/g;function A(r){return r[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(r){var s=r.replace(M,A);_[s]=new T(s,1,!1,r,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(r){var s=r.replace(M,A);_[s]=new T(s,1,!1,r,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(r){var s=r.replace(M,A);_[s]=new T(s,1,!1,r,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(r){_[r]=new T(r,1,!1,r.toLowerCase(),null,!1,!1)}),_.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(r){_[r]=new T(r,1,!1,r.toLowerCase(),null,!0,!0)});function P(r,s,l,f){var m=_.hasOwnProperty(s)?_[s]:null;(m!==null?m.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(S(s,l,m,f)&&(l=null),f||m===null?g(s)&&(l===null?r.removeAttribute(s):r.setAttribute(s,""+l)):m.mustUseProperty?r[m.propertyName]=l===null?m.type===3?!1:"":l:(s=m.attributeName,f=m.attributeNamespace,l===null?r.removeAttribute(s):(m=m.type,l=m===3||m===4&&l===!0?"":""+l,f?r.setAttributeNS(f,s,l):r.setAttribute(s,l))))}var C=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),I=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),w=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),W=Symbol.for("react.provider"),O=Symbol.for("react.context"),$=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),ee=Symbol.for("react.suspense_list"),Q=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),q=Symbol.for("react.offscreen"),G=Symbol.iterator;function ne(r){return r===null||typeof r!="object"?null:(r=G&&r[G]||r["@@iterator"],typeof r=="function"?r:null)}var ue=Object.assign,k;function Y(r){if(k===void 0)try{throw Error()}catch(l){var s=l.stack.trim().match(/\n( *(at )?)/);k=s&&s[1]||""}return`
`+k+r}var Ce=!1;function ke(r,s){if(!r||Ce)return"";Ce=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(ce){var f=ce}Reflect.construct(r,[],s)}else{try{s.call()}catch(ce){f=ce}r.call(s.prototype)}else{try{throw Error()}catch(ce){f=ce}r()}}catch(ce){if(ce&&f&&typeof ce.stack=="string"){for(var m=ce.stack.split(`
`),y=f.stack.split(`
`),b=m.length-1,B=y.length-1;1<=b&&0<=B&&m[b]!==y[B];)B--;for(;1<=b&&0<=B;b--,B--)if(m[b]!==y[B]){if(b!==1||B!==1)do if(b--,B--,0>B||m[b]!==y[B]){var z=`
`+m[b].replace(" at new "," at ");return r.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",r.displayName)),z}while(1<=b&&0<=B);break}}}finally{Ce=!1,Error.prepareStackTrace=l}return(r=r?r.displayName||r.name:"")?Y(r):""}function $e(r){switch(r.tag){case 5:return Y(r.type);case 16:return Y("Lazy");case 13:return Y("Suspense");case 19:return Y("SuspenseList");case 0:case 2:case 15:return r=ke(r.type,!1),r;case 11:return r=ke(r.type.render,!1),r;case 1:return r=ke(r.type,!0),r;default:return""}}function ae(r){if(r==null)return null;if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case F:return"Fragment";case I:return"Portal";case D:return"Profiler";case w:return"StrictMode";case Z:return"Suspense";case ee:return"SuspenseList"}if(typeof r=="object")switch(r.$$typeof){case O:return(r.displayName||"Context")+".Consumer";case W:return(r._context.displayName||"Context")+".Provider";case $:var s=r.render;return r=r.displayName,r||(r=s.displayName||s.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case Q:return s=r.displayName||null,s!==null?s:ae(r.type)||"Memo";case X:s=r._payload,r=r._init;try{return ae(r(s))}catch{}}return null}function ve(r){var s=r.type;switch(r.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return r=s.render,r=r.displayName||r.name||"",s.displayName||(r!==""?"ForwardRef("+r+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ae(s);case 8:return s===w?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function ge(r){switch(typeof r){case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function Ve(r){var s=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function We(r){var s=Ve(r)?"checked":"value",l=Object.getOwnPropertyDescriptor(r.constructor.prototype,s),f=""+r[s];if(!r.hasOwnProperty(s)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,y=l.set;return Object.defineProperty(r,s,{configurable:!0,get:function(){return m.call(this)},set:function(b){f=""+b,y.call(this,b)}}),Object.defineProperty(r,s,{enumerable:l.enumerable}),{getValue:function(){return f},setValue:function(b){f=""+b},stopTracking:function(){r._valueTracker=null,delete r[s]}}}}function rt(r){r._valueTracker||(r._valueTracker=We(r))}function qt(r){if(!r)return!1;var s=r._valueTracker;if(!s)return!0;var l=s.getValue(),f="";return r&&(f=Ve(r)?r.checked?"true":"false":r.value),r=f,r!==l?(s.setValue(r),!0):!1}function vt(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}function Et(r,s){var l=s.checked;return ue({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??r._wrapperState.initialChecked})}function Rt(r,s){var l=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;l=ge(s.value!=null?s.value:l),r._wrapperState={initialChecked:f,initialValue:l,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function dt(r,s){s=s.checked,s!=null&&P(r,"checked",s,!1)}function kt(r,s){dt(r,s);var l=ge(s.value),f=s.type;if(l!=null)f==="number"?(l===0&&r.value===""||r.value!=l)&&(r.value=""+l):r.value!==""+l&&(r.value=""+l);else if(f==="submit"||f==="reset"){r.removeAttribute("value");return}s.hasOwnProperty("value")?Bt(r,s.type,l):s.hasOwnProperty("defaultValue")&&Bt(r,s.type,ge(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(r.defaultChecked=!!s.defaultChecked)}function V(r,s,l){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+r._wrapperState.initialValue,l||s===r.value||(r.value=s),r.defaultValue=s}l=r.name,l!==""&&(r.name=""),r.defaultChecked=!!r._wrapperState.initialChecked,l!==""&&(r.name=l)}function Bt(r,s,l){(s!=="number"||vt(r.ownerDocument)!==r)&&(l==null?r.defaultValue=""+r._wrapperState.initialValue:r.defaultValue!==""+l&&(r.defaultValue=""+l))}var yt=Array.isArray;function St(r,s,l,f){if(r=r.options,s){s={};for(var m=0;m<l.length;m++)s["$"+l[m]]=!0;for(l=0;l<r.length;l++)m=s.hasOwnProperty("$"+r[l].value),r[l].selected!==m&&(r[l].selected=m),m&&f&&(r[l].defaultSelected=!0)}else{for(l=""+ge(l),s=null,m=0;m<r.length;m++){if(r[m].value===l){r[m].selected=!0,f&&(r[m].defaultSelected=!0);return}s!==null||r[m].disabled||(s=r[m])}s!==null&&(s.selected=!0)}}function ze(r,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return ue({},s,{value:void 0,defaultValue:void 0,children:""+r._wrapperState.initialValue})}function L(r,s){var l=s.value;if(l==null){if(l=s.children,s=s.defaultValue,l!=null){if(s!=null)throw Error(t(92));if(yt(l)){if(1<l.length)throw Error(t(93));l=l[0]}s=l}s==null&&(s=""),l=s}r._wrapperState={initialValue:ge(l)}}function E(r,s){var l=ge(s.value),f=ge(s.defaultValue);l!=null&&(l=""+l,l!==r.value&&(r.value=l),s.defaultValue==null&&r.defaultValue!==l&&(r.defaultValue=l)),f!=null&&(r.defaultValue=""+f)}function U(r){var s=r.textContent;s===r._wrapperState.initialValue&&s!==""&&s!==null&&(r.value=s)}function J(r){switch(r){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function he(r,s){return r==null||r==="http://www.w3.org/1999/xhtml"?J(s):r==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":r}var le,De=(function(r){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,l,f,m){MSApp.execUnsafeLocalFunction(function(){return r(s,l,f,m)})}:r})(function(r,s){if(r.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in r)r.innerHTML=s;else{for(le=le||document.createElement("div"),le.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=le.firstChild;r.firstChild;)r.removeChild(r.firstChild);for(;s.firstChild;)r.appendChild(s.firstChild)}});function Te(r,s){if(s){var l=r.firstChild;if(l&&l===r.lastChild&&l.nodeType===3){l.nodeValue=s;return}}r.textContent=s}var He={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},nt=["Webkit","ms","Moz","O"];Object.keys(He).forEach(function(r){nt.forEach(function(s){s=s+r.charAt(0).toUpperCase()+r.substring(1),He[s]=He[r]})});function Se(r,s,l){return s==null||typeof s=="boolean"||s===""?"":l||typeof s!="number"||s===0||He.hasOwnProperty(r)&&He[r]?(""+s).trim():s+"px"}function be(r,s){r=r.style;for(var l in s)if(s.hasOwnProperty(l)){var f=l.indexOf("--")===0,m=Se(l,s[l],f);l==="float"&&(l="cssFloat"),f?r.setProperty(l,m):r[l]=m}}var Ke=ue({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function je(r,s){if(s){if(Ke[r]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,r));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function Ie(r,s){if(r.indexOf("-")===-1)return typeof s.is=="string";switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ht=null;function H(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var Re=null,Ee=null,Ue=null;function Me(r){if(r=ga(r)){if(typeof Re!="function")throw Error(t(280));var s=r.stateNode;s&&(s=Bl(s),Re(r.stateNode,r.type,s))}}function me(r){Ee?Ue?Ue.push(r):Ue=[r]:Ee=r}function Xe(){if(Ee){var r=Ee,s=Ue;if(Ue=Ee=null,Me(r),s)for(r=0;r<s.length;r++)Me(s[r])}}function lt(r,s){return r(s)}function Ut(){}var At=!1;function oi(r,s,l){if(At)return r(s,l);At=!0;try{return lt(r,s,l)}finally{At=!1,(Ee!==null||Ue!==null)&&(Ut(),Xe())}}function Pn(r,s){var l=r.stateNode;if(l===null)return null;var f=Bl(l);if(f===null)return null;l=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(r=r.type,f=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!f;break e;default:r=!1}if(r)return null;if(l&&typeof l!="function")throw Error(t(231,s,typeof l));return l}var qs=!1;if(c)try{var lr={};Object.defineProperty(lr,"passive",{get:function(){qs=!0}}),window.addEventListener("test",lr,lr),window.removeEventListener("test",lr,lr)}catch{qs=!1}function $c(r,s,l,f,m,y,b,B,z){var ce=Array.prototype.slice.call(arguments,3);try{s.apply(l,ce)}catch(xe){this.onError(xe)}}var Cr=!1,us=null,ai=!1,cs=null,vl={onError:function(r){Cr=!0,us=r}};function _l(r,s,l,f,m,y,b,B,z){Cr=!1,us=null,$c.apply(vl,arguments)}function Ys(r,s,l,f,m,y,b,B,z){if(_l.apply(this,arguments),Cr){if(Cr){var ce=us;Cr=!1,us=null}else throw Error(t(198));ai||(ai=!0,cs=ce)}}function Wi(r){var s=r,l=r;if(r.alternate)for(;s.return;)s=s.return;else{r=s;do s=r,(s.flags&4098)!==0&&(l=s.return),r=s.return;while(r)}return s.tag===3?l:null}function fs(r){if(r.tag===13){var s=r.memoizedState;if(s===null&&(r=r.alternate,r!==null&&(s=r.memoizedState)),s!==null)return s.dehydrated}return null}function Jo(r){if(Wi(r)!==r)throw Error(t(188))}function xl(r){var s=r.alternate;if(!s){if(s=Wi(r),s===null)throw Error(t(188));return s!==r?null:r}for(var l=r,f=s;;){var m=l.return;if(m===null)break;var y=m.alternate;if(y===null){if(f=m.return,f!==null){l=f;continue}break}if(m.child===y.child){for(y=m.child;y;){if(y===l)return Jo(m),r;if(y===f)return Jo(m),s;y=y.sibling}throw Error(t(188))}if(l.return!==f.return)l=m,f=y;else{for(var b=!1,B=m.child;B;){if(B===l){b=!0,l=m,f=y;break}if(B===f){b=!0,f=m,l=y;break}B=B.sibling}if(!b){for(B=y.child;B;){if(B===l){b=!0,l=y,f=m;break}if(B===f){b=!0,f=y,l=m;break}B=B.sibling}if(!b)throw Error(t(189))}}if(l.alternate!==f)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?r:s}function yl(r){return r=xl(r),r!==null?Sl(r):null}function Sl(r){if(r.tag===5||r.tag===6)return r;for(r=r.child;r!==null;){var s=Sl(r);if(s!==null)return s;r=r.sibling}return null}var Ml=e.unstable_scheduleCallback,El=e.unstable_cancelCallback,Kc=e.unstable_shouldYield,Zc=e.unstable_requestPaint,R=e.unstable_now,K=e.unstable_getCurrentPriorityLevel,fe=e.unstable_ImmediatePriority,se=e.unstable_UserBlockingPriority,ie=e.unstable_NormalPriority,Le=e.unstable_LowPriority,Be=e.unstable_IdlePriority,Pe=null,Fe=null;function et(r){if(Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(Pe,r,void 0,(r.current.flags&128)===128)}catch{}}var it=Math.clz32?Math.clz32:It,mt=Math.log,tt=Math.LN2;function It(r){return r>>>=0,r===0?32:31-(mt(r)/tt|0)|0}var zt=64,Vt=4194304;function wt(r){switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return r&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return r}}function Qt(r,s){var l=r.pendingLanes;if(l===0)return 0;var f=0,m=r.suspendedLanes,y=r.pingedLanes,b=l&268435455;if(b!==0){var B=b&~m;B!==0?f=wt(B):(y&=b,y!==0&&(f=wt(y)))}else b=l&~m,b!==0?f=wt(b):y!==0&&(f=wt(y));if(f===0)return 0;if(s!==0&&s!==f&&(s&m)===0&&(m=f&-f,y=s&-s,m>=y||m===16&&(y&4194240)!==0))return s;if((f&4)!==0&&(f|=l&16),s=r.entangledLanes,s!==0)for(r=r.entanglements,s&=f;0<s;)l=31-it(s),m=1<<l,f|=r[l],s&=~m;return f}function Je(r,s){switch(r){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Dn(r,s){for(var l=r.suspendedLanes,f=r.pingedLanes,m=r.expirationTimes,y=r.pendingLanes;0<y;){var b=31-it(y),B=1<<b,z=m[b];z===-1?((B&l)===0||(B&f)!==0)&&(m[b]=Je(B,s)):z<=s&&(r.expiredLanes|=B),y&=~B}}function Mt(r){return r=r.pendingLanes&-1073741825,r!==0?r:r&1073741824?1073741824:0}function kn(){var r=zt;return zt<<=1,(zt&4194240)===0&&(zt=64),r}function Bn(r){for(var s=[],l=0;31>l;l++)s.push(r);return s}function Zn(r,s,l){r.pendingLanes|=s,s!==536870912&&(r.suspendedLanes=0,r.pingedLanes=0),r=r.eventTimes,s=31-it(s),r[s]=l}function Rr(r,s){var l=r.pendingLanes&~s;r.pendingLanes=s,r.suspendedLanes=0,r.pingedLanes=0,r.expiredLanes&=s,r.mutableReadLanes&=s,r.entangledLanes&=s,s=r.entanglements;var f=r.eventTimes;for(r=r.expirationTimes;0<l;){var m=31-it(l),y=1<<m;s[m]=0,f[m]=-1,r[m]=-1,l&=~y}}function Lt(r,s){var l=r.entangledLanes|=s;for(r=r.entanglements;l;){var f=31-it(l),m=1<<f;m&s|r[f]&s&&(r[f]|=s),l&=~m}}var ut=0;function Ei(r){return r&=-r,1<r?4<r?(r&268435455)!==0?16:536870912:4:1}var en,li,ur,Qo,Wm,Jc=!1,Tl=[],Pr=null,Dr=null,Lr=null,ea=new Map,ta=new Map,Nr=[],jM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function jm(r,s){switch(r){case"focusin":case"focusout":Pr=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Lr=null;break;case"pointerover":case"pointerout":ea.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":ta.delete(s.pointerId)}}function na(r,s,l,f,m,y){return r===null||r.nativeEvent!==y?(r={blockedOn:s,domEventName:l,eventSystemFlags:f,nativeEvent:y,targetContainers:[m]},s!==null&&(s=ga(s),s!==null&&li(s)),r):(r.eventSystemFlags|=f,s=r.targetContainers,m!==null&&s.indexOf(m)===-1&&s.push(m),r)}function XM(r,s,l,f,m){switch(s){case"focusin":return Pr=na(Pr,r,s,l,f,m),!0;case"dragenter":return Dr=na(Dr,r,s,l,f,m),!0;case"mouseover":return Lr=na(Lr,r,s,l,f,m),!0;case"pointerover":var y=m.pointerId;return ea.set(y,na(ea.get(y)||null,r,s,l,f,m)),!0;case"gotpointercapture":return y=m.pointerId,ta.set(y,na(ta.get(y)||null,r,s,l,f,m)),!0}return!1}function Xm(r){var s=ds(r.target);if(s!==null){var l=Wi(s);if(l!==null){if(s=l.tag,s===13){if(s=fs(l),s!==null){r.blockedOn=s,Wm(r.priority,function(){ur(l)});return}}else if(s===3&&l.stateNode.current.memoizedState.isDehydrated){r.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}r.blockedOn=null}function wl(r){if(r.blockedOn!==null)return!1;for(var s=r.targetContainers;0<s.length;){var l=ef(r.domEventName,r.eventSystemFlags,s[0],r.nativeEvent);if(l===null){l=r.nativeEvent;var f=new l.constructor(l.type,l);ht=f,l.target.dispatchEvent(f),ht=null}else return s=ga(l),s!==null&&li(s),r.blockedOn=l,!1;s.shift()}return!0}function qm(r,s,l){wl(r)&&l.delete(s)}function qM(){Jc=!1,Pr!==null&&wl(Pr)&&(Pr=null),Dr!==null&&wl(Dr)&&(Dr=null),Lr!==null&&wl(Lr)&&(Lr=null),ea.forEach(qm),ta.forEach(qm)}function ia(r,s){r.blockedOn===s&&(r.blockedOn=null,Jc||(Jc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,qM)))}function ra(r){function s(m){return ia(m,r)}if(0<Tl.length){ia(Tl[0],r);for(var l=1;l<Tl.length;l++){var f=Tl[l];f.blockedOn===r&&(f.blockedOn=null)}}for(Pr!==null&&ia(Pr,r),Dr!==null&&ia(Dr,r),Lr!==null&&ia(Lr,r),ea.forEach(s),ta.forEach(s),l=0;l<Nr.length;l++)f=Nr[l],f.blockedOn===r&&(f.blockedOn=null);for(;0<Nr.length&&(l=Nr[0],l.blockedOn===null);)Xm(l),l.blockedOn===null&&Nr.shift()}var $s=C.ReactCurrentBatchConfig,Al=!0;function YM(r,s,l,f){var m=ut,y=$s.transition;$s.transition=null;try{ut=1,Qc(r,s,l,f)}finally{ut=m,$s.transition=y}}function $M(r,s,l,f){var m=ut,y=$s.transition;$s.transition=null;try{ut=4,Qc(r,s,l,f)}finally{ut=m,$s.transition=y}}function Qc(r,s,l,f){if(Al){var m=ef(r,s,l,f);if(m===null)_f(r,s,f,bl,l),jm(r,f);else if(XM(m,r,s,l,f))f.stopPropagation();else if(jm(r,f),s&4&&-1<jM.indexOf(r)){for(;m!==null;){var y=ga(m);if(y!==null&&en(y),y=ef(r,s,l,f),y===null&&_f(r,s,f,bl,l),y===m)break;m=y}m!==null&&f.stopPropagation()}else _f(r,s,f,null,l)}}var bl=null;function ef(r,s,l,f){if(bl=null,r=H(f),r=ds(r),r!==null)if(s=Wi(r),s===null)r=null;else if(l=s.tag,l===13){if(r=fs(s),r!==null)return r;r=null}else if(l===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;r=null}else s!==r&&(r=null);return bl=r,null}function Ym(r){switch(r){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(K()){case fe:return 1;case se:return 4;case ie:case Le:return 16;case Be:return 536870912;default:return 16}default:return 16}}var Ir=null,tf=null,Cl=null;function $m(){if(Cl)return Cl;var r,s=tf,l=s.length,f,m="value"in Ir?Ir.value:Ir.textContent,y=m.length;for(r=0;r<l&&s[r]===m[r];r++);var b=l-r;for(f=1;f<=b&&s[l-f]===m[y-f];f++);return Cl=m.slice(r,1<f?1-f:void 0)}function Rl(r){var s=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&s===13&&(r=13)):r=s,r===10&&(r=13),32<=r||r===13?r:0}function Pl(){return!0}function Km(){return!1}function Jn(r){function s(l,f,m,y,b){this._reactName=l,this._targetInst=m,this.type=f,this.nativeEvent=y,this.target=b,this.currentTarget=null;for(var B in r)r.hasOwnProperty(B)&&(l=r[B],this[B]=l?l(y):y[B]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?Pl:Km,this.isPropagationStopped=Km,this}return ue(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),s}var Ks={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nf=Jn(Ks),sa=ue({},Ks,{view:0,detail:0}),KM=Jn(sa),rf,sf,oa,Dl=ue({},sa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:af,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==oa&&(oa&&r.type==="mousemove"?(rf=r.screenX-oa.screenX,sf=r.screenY-oa.screenY):sf=rf=0,oa=r),rf)},movementY:function(r){return"movementY"in r?r.movementY:sf}}),Zm=Jn(Dl),ZM=ue({},Dl,{dataTransfer:0}),JM=Jn(ZM),QM=ue({},sa,{relatedTarget:0}),of=Jn(QM),eE=ue({},Ks,{animationName:0,elapsedTime:0,pseudoElement:0}),tE=Jn(eE),nE=ue({},Ks,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),iE=Jn(nE),rE=ue({},Ks,{data:0}),Jm=Jn(rE),sE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},oE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},aE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lE(r){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(r):(r=aE[r])?!!s[r]:!1}function af(){return lE}var uE=ue({},sa,{key:function(r){if(r.key){var s=sE[r.key]||r.key;if(s!=="Unidentified")return s}return r.type==="keypress"?(r=Rl(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?oE[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:af,charCode:function(r){return r.type==="keypress"?Rl(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?Rl(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),cE=Jn(uE),fE=ue({},Dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qm=Jn(fE),dE=ue({},sa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:af}),hE=Jn(dE),pE=ue({},Ks,{propertyName:0,elapsedTime:0,pseudoElement:0}),mE=Jn(pE),gE=ue({},Dl,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),vE=Jn(gE),_E=[9,13,27,32],lf=c&&"CompositionEvent"in window,aa=null;c&&"documentMode"in document&&(aa=document.documentMode);var xE=c&&"TextEvent"in window&&!aa,eg=c&&(!lf||aa&&8<aa&&11>=aa),tg=" ",ng=!1;function ig(r,s){switch(r){case"keyup":return _E.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rg(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var Zs=!1;function yE(r,s){switch(r){case"compositionend":return rg(s);case"keypress":return s.which!==32?null:(ng=!0,tg);case"textInput":return r=s.data,r===tg&&ng?null:r;default:return null}}function SE(r,s){if(Zs)return r==="compositionend"||!lf&&ig(r,s)?(r=$m(),Cl=tf=Ir=null,Zs=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return eg&&s.locale!=="ko"?null:s.data;default:return null}}var ME={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sg(r){var s=r&&r.nodeName&&r.nodeName.toLowerCase();return s==="input"?!!ME[r.type]:s==="textarea"}function og(r,s,l,f){me(f),s=Fl(s,"onChange"),0<s.length&&(l=new nf("onChange","change",null,l,f),r.push({event:l,listeners:s}))}var la=null,ua=null;function EE(r){Tg(r,0)}function Ll(r){var s=no(r);if(qt(s))return r}function TE(r,s){if(r==="change")return s}var ag=!1;if(c){var uf;if(c){var cf="oninput"in document;if(!cf){var lg=document.createElement("div");lg.setAttribute("oninput","return;"),cf=typeof lg.oninput=="function"}uf=cf}else uf=!1;ag=uf&&(!document.documentMode||9<document.documentMode)}function ug(){la&&(la.detachEvent("onpropertychange",cg),ua=la=null)}function cg(r){if(r.propertyName==="value"&&Ll(ua)){var s=[];og(s,ua,r,H(r)),oi(EE,s)}}function wE(r,s,l){r==="focusin"?(ug(),la=s,ua=l,la.attachEvent("onpropertychange",cg)):r==="focusout"&&ug()}function AE(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return Ll(ua)}function bE(r,s){if(r==="click")return Ll(s)}function CE(r,s){if(r==="input"||r==="change")return Ll(s)}function RE(r,s){return r===s&&(r!==0||1/r===1/s)||r!==r&&s!==s}var Ti=typeof Object.is=="function"?Object.is:RE;function ca(r,s){if(Ti(r,s))return!0;if(typeof r!="object"||r===null||typeof s!="object"||s===null)return!1;var l=Object.keys(r),f=Object.keys(s);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var m=l[f];if(!d.call(s,m)||!Ti(r[m],s[m]))return!1}return!0}function fg(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function dg(r,s){var l=fg(r);r=0;for(var f;l;){if(l.nodeType===3){if(f=r+l.textContent.length,r<=s&&f>=s)return{node:l,offset:s-r};r=f}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=fg(l)}}function hg(r,s){return r&&s?r===s?!0:r&&r.nodeType===3?!1:s&&s.nodeType===3?hg(r,s.parentNode):"contains"in r?r.contains(s):r.compareDocumentPosition?!!(r.compareDocumentPosition(s)&16):!1:!1}function pg(){for(var r=window,s=vt();s instanceof r.HTMLIFrameElement;){try{var l=typeof s.contentWindow.location.href=="string"}catch{l=!1}if(l)r=s.contentWindow;else break;s=vt(r.document)}return s}function ff(r){var s=r&&r.nodeName&&r.nodeName.toLowerCase();return s&&(s==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||s==="textarea"||r.contentEditable==="true")}function PE(r){var s=pg(),l=r.focusedElem,f=r.selectionRange;if(s!==l&&l&&l.ownerDocument&&hg(l.ownerDocument.documentElement,l)){if(f!==null&&ff(l)){if(s=f.start,r=f.end,r===void 0&&(r=s),"selectionStart"in l)l.selectionStart=s,l.selectionEnd=Math.min(r,l.value.length);else if(r=(s=l.ownerDocument||document)&&s.defaultView||window,r.getSelection){r=r.getSelection();var m=l.textContent.length,y=Math.min(f.start,m);f=f.end===void 0?y:Math.min(f.end,m),!r.extend&&y>f&&(m=f,f=y,y=m),m=dg(l,y);var b=dg(l,f);m&&b&&(r.rangeCount!==1||r.anchorNode!==m.node||r.anchorOffset!==m.offset||r.focusNode!==b.node||r.focusOffset!==b.offset)&&(s=s.createRange(),s.setStart(m.node,m.offset),r.removeAllRanges(),y>f?(r.addRange(s),r.extend(b.node,b.offset)):(s.setEnd(b.node,b.offset),r.addRange(s)))}}for(s=[],r=l;r=r.parentNode;)r.nodeType===1&&s.push({element:r,left:r.scrollLeft,top:r.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<s.length;l++)r=s[l],r.element.scrollLeft=r.left,r.element.scrollTop=r.top}}var DE=c&&"documentMode"in document&&11>=document.documentMode,Js=null,df=null,fa=null,hf=!1;function mg(r,s,l){var f=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;hf||Js==null||Js!==vt(f)||(f=Js,"selectionStart"in f&&ff(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),fa&&ca(fa,f)||(fa=f,f=Fl(df,"onSelect"),0<f.length&&(s=new nf("onSelect","select",null,s,l),r.push({event:s,listeners:f}),s.target=Js)))}function Nl(r,s){var l={};return l[r.toLowerCase()]=s.toLowerCase(),l["Webkit"+r]="webkit"+s,l["Moz"+r]="moz"+s,l}var Qs={animationend:Nl("Animation","AnimationEnd"),animationiteration:Nl("Animation","AnimationIteration"),animationstart:Nl("Animation","AnimationStart"),transitionend:Nl("Transition","TransitionEnd")},pf={},gg={};c&&(gg=document.createElement("div").style,"AnimationEvent"in window||(delete Qs.animationend.animation,delete Qs.animationiteration.animation,delete Qs.animationstart.animation),"TransitionEvent"in window||delete Qs.transitionend.transition);function Il(r){if(pf[r])return pf[r];if(!Qs[r])return r;var s=Qs[r],l;for(l in s)if(s.hasOwnProperty(l)&&l in gg)return pf[r]=s[l];return r}var vg=Il("animationend"),_g=Il("animationiteration"),xg=Il("animationstart"),yg=Il("transitionend"),Sg=new Map,Mg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ur(r,s){Sg.set(r,s),a(s,[r])}for(var mf=0;mf<Mg.length;mf++){var gf=Mg[mf],LE=gf.toLowerCase(),NE=gf[0].toUpperCase()+gf.slice(1);Ur(LE,"on"+NE)}Ur(vg,"onAnimationEnd"),Ur(_g,"onAnimationIteration"),Ur(xg,"onAnimationStart"),Ur("dblclick","onDoubleClick"),Ur("focusin","onFocus"),Ur("focusout","onBlur"),Ur(yg,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var da="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),IE=new Set("cancel close invalid load scroll toggle".split(" ").concat(da));function Eg(r,s,l){var f=r.type||"unknown-event";r.currentTarget=l,Ys(f,s,void 0,r),r.currentTarget=null}function Tg(r,s){s=(s&4)!==0;for(var l=0;l<r.length;l++){var f=r[l],m=f.event;f=f.listeners;e:{var y=void 0;if(s)for(var b=f.length-1;0<=b;b--){var B=f[b],z=B.instance,ce=B.currentTarget;if(B=B.listener,z!==y&&m.isPropagationStopped())break e;Eg(m,B,ce),y=z}else for(b=0;b<f.length;b++){if(B=f[b],z=B.instance,ce=B.currentTarget,B=B.listener,z!==y&&m.isPropagationStopped())break e;Eg(m,B,ce),y=z}}}if(ai)throw r=cs,ai=!1,cs=null,r}function Gt(r,s){var l=s[Tf];l===void 0&&(l=s[Tf]=new Set);var f=r+"__bubble";l.has(f)||(wg(s,r,2,!1),l.add(f))}function vf(r,s,l){var f=0;s&&(f|=4),wg(l,r,f,s)}var Ul="_reactListening"+Math.random().toString(36).slice(2);function ha(r){if(!r[Ul]){r[Ul]=!0,i.forEach(function(l){l!=="selectionchange"&&(IE.has(l)||vf(l,!1,r),vf(l,!0,r))});var s=r.nodeType===9?r:r.ownerDocument;s===null||s[Ul]||(s[Ul]=!0,vf("selectionchange",!1,s))}}function wg(r,s,l,f){switch(Ym(s)){case 1:var m=YM;break;case 4:m=$M;break;default:m=Qc}l=m.bind(null,s,l,r),m=void 0,!qs||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(m=!0),f?m!==void 0?r.addEventListener(s,l,{capture:!0,passive:m}):r.addEventListener(s,l,!0):m!==void 0?r.addEventListener(s,l,{passive:m}):r.addEventListener(s,l,!1)}function _f(r,s,l,f,m){var y=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var b=f.tag;if(b===3||b===4){var B=f.stateNode.containerInfo;if(B===m||B.nodeType===8&&B.parentNode===m)break;if(b===4)for(b=f.return;b!==null;){var z=b.tag;if((z===3||z===4)&&(z=b.stateNode.containerInfo,z===m||z.nodeType===8&&z.parentNode===m))return;b=b.return}for(;B!==null;){if(b=ds(B),b===null)return;if(z=b.tag,z===5||z===6){f=y=b;continue e}B=B.parentNode}}f=f.return}oi(function(){var ce=y,xe=H(l),ye=[];e:{var _e=Sg.get(r);if(_e!==void 0){var Oe=nf,qe=r;switch(r){case"keypress":if(Rl(l)===0)break e;case"keydown":case"keyup":Oe=cE;break;case"focusin":qe="focus",Oe=of;break;case"focusout":qe="blur",Oe=of;break;case"beforeblur":case"afterblur":Oe=of;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Oe=Zm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Oe=JM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Oe=hE;break;case vg:case _g:case xg:Oe=tE;break;case yg:Oe=mE;break;case"scroll":Oe=KM;break;case"wheel":Oe=vE;break;case"copy":case"cut":case"paste":Oe=iE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Oe=Qm}var Ze=(s&4)!==0,tn=!Ze&&r==="scroll",te=Ze?_e!==null?_e+"Capture":null:_e;Ze=[];for(var j=ce,re;j!==null;){re=j;var we=re.stateNode;if(re.tag===5&&we!==null&&(re=we,te!==null&&(we=Pn(j,te),we!=null&&Ze.push(pa(j,we,re)))),tn)break;j=j.return}0<Ze.length&&(_e=new Oe(_e,qe,null,l,xe),ye.push({event:_e,listeners:Ze}))}}if((s&7)===0){e:{if(_e=r==="mouseover"||r==="pointerover",Oe=r==="mouseout"||r==="pointerout",_e&&l!==ht&&(qe=l.relatedTarget||l.fromElement)&&(ds(qe)||qe[cr]))break e;if((Oe||_e)&&(_e=xe.window===xe?xe:(_e=xe.ownerDocument)?_e.defaultView||_e.parentWindow:window,Oe?(qe=l.relatedTarget||l.toElement,Oe=ce,qe=qe?ds(qe):null,qe!==null&&(tn=Wi(qe),qe!==tn||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(Oe=null,qe=ce),Oe!==qe)){if(Ze=Zm,we="onMouseLeave",te="onMouseEnter",j="mouse",(r==="pointerout"||r==="pointerover")&&(Ze=Qm,we="onPointerLeave",te="onPointerEnter",j="pointer"),tn=Oe==null?_e:no(Oe),re=qe==null?_e:no(qe),_e=new Ze(we,j+"leave",Oe,l,xe),_e.target=tn,_e.relatedTarget=re,we=null,ds(xe)===ce&&(Ze=new Ze(te,j+"enter",qe,l,xe),Ze.target=re,Ze.relatedTarget=tn,we=Ze),tn=we,Oe&&qe)t:{for(Ze=Oe,te=qe,j=0,re=Ze;re;re=eo(re))j++;for(re=0,we=te;we;we=eo(we))re++;for(;0<j-re;)Ze=eo(Ze),j--;for(;0<re-j;)te=eo(te),re--;for(;j--;){if(Ze===te||te!==null&&Ze===te.alternate)break t;Ze=eo(Ze),te=eo(te)}Ze=null}else Ze=null;Oe!==null&&Ag(ye,_e,Oe,Ze,!1),qe!==null&&tn!==null&&Ag(ye,tn,qe,Ze,!0)}}e:{if(_e=ce?no(ce):window,Oe=_e.nodeName&&_e.nodeName.toLowerCase(),Oe==="select"||Oe==="input"&&_e.type==="file")var Qe=TE;else if(sg(_e))if(ag)Qe=CE;else{Qe=AE;var st=wE}else(Oe=_e.nodeName)&&Oe.toLowerCase()==="input"&&(_e.type==="checkbox"||_e.type==="radio")&&(Qe=bE);if(Qe&&(Qe=Qe(r,ce))){og(ye,Qe,l,xe);break e}st&&st(r,_e,ce),r==="focusout"&&(st=_e._wrapperState)&&st.controlled&&_e.type==="number"&&Bt(_e,"number",_e.value)}switch(st=ce?no(ce):window,r){case"focusin":(sg(st)||st.contentEditable==="true")&&(Js=st,df=ce,fa=null);break;case"focusout":fa=df=Js=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,mg(ye,l,xe);break;case"selectionchange":if(DE)break;case"keydown":case"keyup":mg(ye,l,xe)}var ot;if(lf)e:{switch(r){case"compositionstart":var ct="onCompositionStart";break e;case"compositionend":ct="onCompositionEnd";break e;case"compositionupdate":ct="onCompositionUpdate";break e}ct=void 0}else Zs?ig(r,l)&&(ct="onCompositionEnd"):r==="keydown"&&l.keyCode===229&&(ct="onCompositionStart");ct&&(eg&&l.locale!=="ko"&&(Zs||ct!=="onCompositionStart"?ct==="onCompositionEnd"&&Zs&&(ot=$m()):(Ir=xe,tf="value"in Ir?Ir.value:Ir.textContent,Zs=!0)),st=Fl(ce,ct),0<st.length&&(ct=new Jm(ct,r,null,l,xe),ye.push({event:ct,listeners:st}),ot?ct.data=ot:(ot=rg(l),ot!==null&&(ct.data=ot)))),(ot=xE?yE(r,l):SE(r,l))&&(ce=Fl(ce,"onBeforeInput"),0<ce.length&&(xe=new Jm("onBeforeInput","beforeinput",null,l,xe),ye.push({event:xe,listeners:ce}),xe.data=ot))}Tg(ye,s)})}function pa(r,s,l){return{instance:r,listener:s,currentTarget:l}}function Fl(r,s){for(var l=s+"Capture",f=[];r!==null;){var m=r,y=m.stateNode;m.tag===5&&y!==null&&(m=y,y=Pn(r,l),y!=null&&f.unshift(pa(r,y,m)),y=Pn(r,s),y!=null&&f.push(pa(r,y,m))),r=r.return}return f}function eo(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5);return r||null}function Ag(r,s,l,f,m){for(var y=s._reactName,b=[];l!==null&&l!==f;){var B=l,z=B.alternate,ce=B.stateNode;if(z!==null&&z===f)break;B.tag===5&&ce!==null&&(B=ce,m?(z=Pn(l,y),z!=null&&b.unshift(pa(l,z,B))):m||(z=Pn(l,y),z!=null&&b.push(pa(l,z,B)))),l=l.return}b.length!==0&&r.push({event:s,listeners:b})}var UE=/\r\n?/g,FE=/\u0000|\uFFFD/g;function bg(r){return(typeof r=="string"?r:""+r).replace(UE,`
`).replace(FE,"")}function Ol(r,s,l){if(s=bg(s),bg(r)!==s&&l)throw Error(t(425))}function kl(){}var xf=null,yf=null;function Sf(r,s){return r==="textarea"||r==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Mf=typeof setTimeout=="function"?setTimeout:void 0,OE=typeof clearTimeout=="function"?clearTimeout:void 0,Cg=typeof Promise=="function"?Promise:void 0,kE=typeof queueMicrotask=="function"?queueMicrotask:typeof Cg<"u"?function(r){return Cg.resolve(null).then(r).catch(BE)}:Mf;function BE(r){setTimeout(function(){throw r})}function Ef(r,s){var l=s,f=0;do{var m=l.nextSibling;if(r.removeChild(l),m&&m.nodeType===8)if(l=m.data,l==="/$"){if(f===0){r.removeChild(m),ra(s);return}f--}else l!=="$"&&l!=="$?"&&l!=="$!"||f++;l=m}while(l);ra(s)}function Fr(r){for(;r!=null;r=r.nextSibling){var s=r.nodeType;if(s===1||s===3)break;if(s===8){if(s=r.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return r}function Rg(r){r=r.previousSibling;for(var s=0;r;){if(r.nodeType===8){var l=r.data;if(l==="$"||l==="$!"||l==="$?"){if(s===0)return r;s--}else l==="/$"&&s++}r=r.previousSibling}return null}var to=Math.random().toString(36).slice(2),ji="__reactFiber$"+to,ma="__reactProps$"+to,cr="__reactContainer$"+to,Tf="__reactEvents$"+to,VE="__reactListeners$"+to,zE="__reactHandles$"+to;function ds(r){var s=r[ji];if(s)return s;for(var l=r.parentNode;l;){if(s=l[cr]||l[ji]){if(l=s.alternate,s.child!==null||l!==null&&l.child!==null)for(r=Rg(r);r!==null;){if(l=r[ji])return l;r=Rg(r)}return s}r=l,l=r.parentNode}return null}function ga(r){return r=r[ji]||r[cr],!r||r.tag!==5&&r.tag!==6&&r.tag!==13&&r.tag!==3?null:r}function no(r){if(r.tag===5||r.tag===6)return r.stateNode;throw Error(t(33))}function Bl(r){return r[ma]||null}var wf=[],io=-1;function Or(r){return{current:r}}function Wt(r){0>io||(r.current=wf[io],wf[io]=null,io--)}function Ht(r,s){io++,wf[io]=r.current,r.current=s}var kr={},En=Or(kr),Vn=Or(!1),hs=kr;function ro(r,s){var l=r.type.contextTypes;if(!l)return kr;var f=r.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var m={},y;for(y in l)m[y]=s[y];return f&&(r=r.stateNode,r.__reactInternalMemoizedUnmaskedChildContext=s,r.__reactInternalMemoizedMaskedChildContext=m),m}function zn(r){return r=r.childContextTypes,r!=null}function Vl(){Wt(Vn),Wt(En)}function Pg(r,s,l){if(En.current!==kr)throw Error(t(168));Ht(En,s),Ht(Vn,l)}function Dg(r,s,l){var f=r.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return l;f=f.getChildContext();for(var m in f)if(!(m in s))throw Error(t(108,ve(r)||"Unknown",m));return ue({},l,f)}function zl(r){return r=(r=r.stateNode)&&r.__reactInternalMemoizedMergedChildContext||kr,hs=En.current,Ht(En,r),Ht(Vn,Vn.current),!0}function Lg(r,s,l){var f=r.stateNode;if(!f)throw Error(t(169));l?(r=Dg(r,s,hs),f.__reactInternalMemoizedMergedChildContext=r,Wt(Vn),Wt(En),Ht(En,r)):Wt(Vn),Ht(Vn,l)}var fr=null,Hl=!1,Af=!1;function Ng(r){fr===null?fr=[r]:fr.push(r)}function HE(r){Hl=!0,Ng(r)}function Br(){if(!Af&&fr!==null){Af=!0;var r=0,s=ut;try{var l=fr;for(ut=1;r<l.length;r++){var f=l[r];do f=f(!0);while(f!==null)}fr=null,Hl=!1}catch(m){throw fr!==null&&(fr=fr.slice(r+1)),Ml(fe,Br),m}finally{ut=s,Af=!1}}return null}var so=[],oo=0,Gl=null,Wl=0,ui=[],ci=0,ps=null,dr=1,hr="";function ms(r,s){so[oo++]=Wl,so[oo++]=Gl,Gl=r,Wl=s}function Ig(r,s,l){ui[ci++]=dr,ui[ci++]=hr,ui[ci++]=ps,ps=r;var f=dr;r=hr;var m=32-it(f)-1;f&=~(1<<m),l+=1;var y=32-it(s)+m;if(30<y){var b=m-m%5;y=(f&(1<<b)-1).toString(32),f>>=b,m-=b,dr=1<<32-it(s)+m|l<<m|f,hr=y+r}else dr=1<<y|l<<m|f,hr=r}function bf(r){r.return!==null&&(ms(r,1),Ig(r,1,0))}function Cf(r){for(;r===Gl;)Gl=so[--oo],so[oo]=null,Wl=so[--oo],so[oo]=null;for(;r===ps;)ps=ui[--ci],ui[ci]=null,hr=ui[--ci],ui[ci]=null,dr=ui[--ci],ui[ci]=null}var Qn=null,ei=null,Xt=!1,wi=null;function Ug(r,s){var l=pi(5,null,null,0);l.elementType="DELETED",l.stateNode=s,l.return=r,s=r.deletions,s===null?(r.deletions=[l],r.flags|=16):s.push(l)}function Fg(r,s){switch(r.tag){case 5:var l=r.type;return s=s.nodeType!==1||l.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(r.stateNode=s,Qn=r,ei=Fr(s.firstChild),!0):!1;case 6:return s=r.pendingProps===""||s.nodeType!==3?null:s,s!==null?(r.stateNode=s,Qn=r,ei=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(l=ps!==null?{id:dr,overflow:hr}:null,r.memoizedState={dehydrated:s,treeContext:l,retryLane:1073741824},l=pi(18,null,null,0),l.stateNode=s,l.return=r,r.child=l,Qn=r,ei=null,!0):!1;default:return!1}}function Rf(r){return(r.mode&1)!==0&&(r.flags&128)===0}function Pf(r){if(Xt){var s=ei;if(s){var l=s;if(!Fg(r,s)){if(Rf(r))throw Error(t(418));s=Fr(l.nextSibling);var f=Qn;s&&Fg(r,s)?Ug(f,l):(r.flags=r.flags&-4097|2,Xt=!1,Qn=r)}}else{if(Rf(r))throw Error(t(418));r.flags=r.flags&-4097|2,Xt=!1,Qn=r}}}function Og(r){for(r=r.return;r!==null&&r.tag!==5&&r.tag!==3&&r.tag!==13;)r=r.return;Qn=r}function jl(r){if(r!==Qn)return!1;if(!Xt)return Og(r),Xt=!0,!1;var s;if((s=r.tag!==3)&&!(s=r.tag!==5)&&(s=r.type,s=s!=="head"&&s!=="body"&&!Sf(r.type,r.memoizedProps)),s&&(s=ei)){if(Rf(r))throw kg(),Error(t(418));for(;s;)Ug(r,s),s=Fr(s.nextSibling)}if(Og(r),r.tag===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(t(317));e:{for(r=r.nextSibling,s=0;r;){if(r.nodeType===8){var l=r.data;if(l==="/$"){if(s===0){ei=Fr(r.nextSibling);break e}s--}else l!=="$"&&l!=="$!"&&l!=="$?"||s++}r=r.nextSibling}ei=null}}else ei=Qn?Fr(r.stateNode.nextSibling):null;return!0}function kg(){for(var r=ei;r;)r=Fr(r.nextSibling)}function ao(){ei=Qn=null,Xt=!1}function Df(r){wi===null?wi=[r]:wi.push(r)}var GE=C.ReactCurrentBatchConfig;function va(r,s,l){if(r=l.ref,r!==null&&typeof r!="function"&&typeof r!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var f=l.stateNode}if(!f)throw Error(t(147,r));var m=f,y=""+r;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===y?s.ref:(s=function(b){var B=m.refs;b===null?delete B[y]:B[y]=b},s._stringRef=y,s)}if(typeof r!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,r))}return r}function Xl(r,s){throw r=Object.prototype.toString.call(s),Error(t(31,r==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":r))}function Bg(r){var s=r._init;return s(r._payload)}function Vg(r){function s(te,j){if(r){var re=te.deletions;re===null?(te.deletions=[j],te.flags|=16):re.push(j)}}function l(te,j){if(!r)return null;for(;j!==null;)s(te,j),j=j.sibling;return null}function f(te,j){for(te=new Map;j!==null;)j.key!==null?te.set(j.key,j):te.set(j.index,j),j=j.sibling;return te}function m(te,j){return te=qr(te,j),te.index=0,te.sibling=null,te}function y(te,j,re){return te.index=re,r?(re=te.alternate,re!==null?(re=re.index,re<j?(te.flags|=2,j):re):(te.flags|=2,j)):(te.flags|=1048576,j)}function b(te){return r&&te.alternate===null&&(te.flags|=2),te}function B(te,j,re,we){return j===null||j.tag!==6?(j=Md(re,te.mode,we),j.return=te,j):(j=m(j,re),j.return=te,j)}function z(te,j,re,we){var Qe=re.type;return Qe===F?xe(te,j,re.props.children,we,re.key):j!==null&&(j.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===X&&Bg(Qe)===j.type)?(we=m(j,re.props),we.ref=va(te,j,re),we.return=te,we):(we=gu(re.type,re.key,re.props,null,te.mode,we),we.ref=va(te,j,re),we.return=te,we)}function ce(te,j,re,we){return j===null||j.tag!==4||j.stateNode.containerInfo!==re.containerInfo||j.stateNode.implementation!==re.implementation?(j=Ed(re,te.mode,we),j.return=te,j):(j=m(j,re.children||[]),j.return=te,j)}function xe(te,j,re,we,Qe){return j===null||j.tag!==7?(j=Es(re,te.mode,we,Qe),j.return=te,j):(j=m(j,re),j.return=te,j)}function ye(te,j,re){if(typeof j=="string"&&j!==""||typeof j=="number")return j=Md(""+j,te.mode,re),j.return=te,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case N:return re=gu(j.type,j.key,j.props,null,te.mode,re),re.ref=va(te,null,j),re.return=te,re;case I:return j=Ed(j,te.mode,re),j.return=te,j;case X:var we=j._init;return ye(te,we(j._payload),re)}if(yt(j)||ne(j))return j=Es(j,te.mode,re,null),j.return=te,j;Xl(te,j)}return null}function _e(te,j,re,we){var Qe=j!==null?j.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return Qe!==null?null:B(te,j,""+re,we);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case N:return re.key===Qe?z(te,j,re,we):null;case I:return re.key===Qe?ce(te,j,re,we):null;case X:return Qe=re._init,_e(te,j,Qe(re._payload),we)}if(yt(re)||ne(re))return Qe!==null?null:xe(te,j,re,we,null);Xl(te,re)}return null}function Oe(te,j,re,we,Qe){if(typeof we=="string"&&we!==""||typeof we=="number")return te=te.get(re)||null,B(j,te,""+we,Qe);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case N:return te=te.get(we.key===null?re:we.key)||null,z(j,te,we,Qe);case I:return te=te.get(we.key===null?re:we.key)||null,ce(j,te,we,Qe);case X:var st=we._init;return Oe(te,j,re,st(we._payload),Qe)}if(yt(we)||ne(we))return te=te.get(re)||null,xe(j,te,we,Qe,null);Xl(j,we)}return null}function qe(te,j,re,we){for(var Qe=null,st=null,ot=j,ct=j=0,gn=null;ot!==null&&ct<re.length;ct++){ot.index>ct?(gn=ot,ot=null):gn=ot.sibling;var Pt=_e(te,ot,re[ct],we);if(Pt===null){ot===null&&(ot=gn);break}r&&ot&&Pt.alternate===null&&s(te,ot),j=y(Pt,j,ct),st===null?Qe=Pt:st.sibling=Pt,st=Pt,ot=gn}if(ct===re.length)return l(te,ot),Xt&&ms(te,ct),Qe;if(ot===null){for(;ct<re.length;ct++)ot=ye(te,re[ct],we),ot!==null&&(j=y(ot,j,ct),st===null?Qe=ot:st.sibling=ot,st=ot);return Xt&&ms(te,ct),Qe}for(ot=f(te,ot);ct<re.length;ct++)gn=Oe(ot,te,ct,re[ct],we),gn!==null&&(r&&gn.alternate!==null&&ot.delete(gn.key===null?ct:gn.key),j=y(gn,j,ct),st===null?Qe=gn:st.sibling=gn,st=gn);return r&&ot.forEach(function(Yr){return s(te,Yr)}),Xt&&ms(te,ct),Qe}function Ze(te,j,re,we){var Qe=ne(re);if(typeof Qe!="function")throw Error(t(150));if(re=Qe.call(re),re==null)throw Error(t(151));for(var st=Qe=null,ot=j,ct=j=0,gn=null,Pt=re.next();ot!==null&&!Pt.done;ct++,Pt=re.next()){ot.index>ct?(gn=ot,ot=null):gn=ot.sibling;var Yr=_e(te,ot,Pt.value,we);if(Yr===null){ot===null&&(ot=gn);break}r&&ot&&Yr.alternate===null&&s(te,ot),j=y(Yr,j,ct),st===null?Qe=Yr:st.sibling=Yr,st=Yr,ot=gn}if(Pt.done)return l(te,ot),Xt&&ms(te,ct),Qe;if(ot===null){for(;!Pt.done;ct++,Pt=re.next())Pt=ye(te,Pt.value,we),Pt!==null&&(j=y(Pt,j,ct),st===null?Qe=Pt:st.sibling=Pt,st=Pt);return Xt&&ms(te,ct),Qe}for(ot=f(te,ot);!Pt.done;ct++,Pt=re.next())Pt=Oe(ot,te,ct,Pt.value,we),Pt!==null&&(r&&Pt.alternate!==null&&ot.delete(Pt.key===null?ct:Pt.key),j=y(Pt,j,ct),st===null?Qe=Pt:st.sibling=Pt,st=Pt);return r&&ot.forEach(function(MT){return s(te,MT)}),Xt&&ms(te,ct),Qe}function tn(te,j,re,we){if(typeof re=="object"&&re!==null&&re.type===F&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case N:e:{for(var Qe=re.key,st=j;st!==null;){if(st.key===Qe){if(Qe=re.type,Qe===F){if(st.tag===7){l(te,st.sibling),j=m(st,re.props.children),j.return=te,te=j;break e}}else if(st.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===X&&Bg(Qe)===st.type){l(te,st.sibling),j=m(st,re.props),j.ref=va(te,st,re),j.return=te,te=j;break e}l(te,st);break}else s(te,st);st=st.sibling}re.type===F?(j=Es(re.props.children,te.mode,we,re.key),j.return=te,te=j):(we=gu(re.type,re.key,re.props,null,te.mode,we),we.ref=va(te,j,re),we.return=te,te=we)}return b(te);case I:e:{for(st=re.key;j!==null;){if(j.key===st)if(j.tag===4&&j.stateNode.containerInfo===re.containerInfo&&j.stateNode.implementation===re.implementation){l(te,j.sibling),j=m(j,re.children||[]),j.return=te,te=j;break e}else{l(te,j);break}else s(te,j);j=j.sibling}j=Ed(re,te.mode,we),j.return=te,te=j}return b(te);case X:return st=re._init,tn(te,j,st(re._payload),we)}if(yt(re))return qe(te,j,re,we);if(ne(re))return Ze(te,j,re,we);Xl(te,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,j!==null&&j.tag===6?(l(te,j.sibling),j=m(j,re),j.return=te,te=j):(l(te,j),j=Md(re,te.mode,we),j.return=te,te=j),b(te)):l(te,j)}return tn}var lo=Vg(!0),zg=Vg(!1),ql=Or(null),Yl=null,uo=null,Lf=null;function Nf(){Lf=uo=Yl=null}function If(r){var s=ql.current;Wt(ql),r._currentValue=s}function Uf(r,s,l){for(;r!==null;){var f=r.alternate;if((r.childLanes&s)!==s?(r.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),r===l)break;r=r.return}}function co(r,s){Yl=r,Lf=uo=null,r=r.dependencies,r!==null&&r.firstContext!==null&&((r.lanes&s)!==0&&(Hn=!0),r.firstContext=null)}function fi(r){var s=r._currentValue;if(Lf!==r)if(r={context:r,memoizedValue:s,next:null},uo===null){if(Yl===null)throw Error(t(308));uo=r,Yl.dependencies={lanes:0,firstContext:r}}else uo=uo.next=r;return s}var gs=null;function Ff(r){gs===null?gs=[r]:gs.push(r)}function Hg(r,s,l,f){var m=s.interleaved;return m===null?(l.next=l,Ff(s)):(l.next=m.next,m.next=l),s.interleaved=l,pr(r,f)}function pr(r,s){r.lanes|=s;var l=r.alternate;for(l!==null&&(l.lanes|=s),l=r,r=r.return;r!==null;)r.childLanes|=s,l=r.alternate,l!==null&&(l.childLanes|=s),l=r,r=r.return;return l.tag===3?l.stateNode:null}var Vr=!1;function Of(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Gg(r,s){r=r.updateQueue,s.updateQueue===r&&(s.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,effects:r.effects})}function mr(r,s){return{eventTime:r,lane:s,tag:0,payload:null,callback:null,next:null}}function zr(r,s,l){var f=r.updateQueue;if(f===null)return null;if(f=f.shared,(bt&2)!==0){var m=f.pending;return m===null?s.next=s:(s.next=m.next,m.next=s),f.pending=s,pr(r,l)}return m=f.interleaved,m===null?(s.next=s,Ff(f)):(s.next=m.next,m.next=s),f.interleaved=s,pr(r,l)}function $l(r,s,l){if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194240)!==0)){var f=s.lanes;f&=r.pendingLanes,l|=f,s.lanes=l,Lt(r,l)}}function Wg(r,s){var l=r.updateQueue,f=r.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var m=null,y=null;if(l=l.firstBaseUpdate,l!==null){do{var b={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};y===null?m=y=b:y=y.next=b,l=l.next}while(l!==null);y===null?m=y=s:y=y.next=s}else m=y=s;l={baseState:f.baseState,firstBaseUpdate:m,lastBaseUpdate:y,shared:f.shared,effects:f.effects},r.updateQueue=l;return}r=l.lastBaseUpdate,r===null?l.firstBaseUpdate=s:r.next=s,l.lastBaseUpdate=s}function Kl(r,s,l,f){var m=r.updateQueue;Vr=!1;var y=m.firstBaseUpdate,b=m.lastBaseUpdate,B=m.shared.pending;if(B!==null){m.shared.pending=null;var z=B,ce=z.next;z.next=null,b===null?y=ce:b.next=ce,b=z;var xe=r.alternate;xe!==null&&(xe=xe.updateQueue,B=xe.lastBaseUpdate,B!==b&&(B===null?xe.firstBaseUpdate=ce:B.next=ce,xe.lastBaseUpdate=z))}if(y!==null){var ye=m.baseState;b=0,xe=ce=z=null,B=y;do{var _e=B.lane,Oe=B.eventTime;if((f&_e)===_e){xe!==null&&(xe=xe.next={eventTime:Oe,lane:0,tag:B.tag,payload:B.payload,callback:B.callback,next:null});e:{var qe=r,Ze=B;switch(_e=s,Oe=l,Ze.tag){case 1:if(qe=Ze.payload,typeof qe=="function"){ye=qe.call(Oe,ye,_e);break e}ye=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ze.payload,_e=typeof qe=="function"?qe.call(Oe,ye,_e):qe,_e==null)break e;ye=ue({},ye,_e);break e;case 2:Vr=!0}}B.callback!==null&&B.lane!==0&&(r.flags|=64,_e=m.effects,_e===null?m.effects=[B]:_e.push(B))}else Oe={eventTime:Oe,lane:_e,tag:B.tag,payload:B.payload,callback:B.callback,next:null},xe===null?(ce=xe=Oe,z=ye):xe=xe.next=Oe,b|=_e;if(B=B.next,B===null){if(B=m.shared.pending,B===null)break;_e=B,B=_e.next,_e.next=null,m.lastBaseUpdate=_e,m.shared.pending=null}}while(!0);if(xe===null&&(z=ye),m.baseState=z,m.firstBaseUpdate=ce,m.lastBaseUpdate=xe,s=m.shared.interleaved,s!==null){m=s;do b|=m.lane,m=m.next;while(m!==s)}else y===null&&(m.shared.lanes=0);xs|=b,r.lanes=b,r.memoizedState=ye}}function jg(r,s,l){if(r=s.effects,s.effects=null,r!==null)for(s=0;s<r.length;s++){var f=r[s],m=f.callback;if(m!==null){if(f.callback=null,f=l,typeof m!="function")throw Error(t(191,m));m.call(f)}}}var _a={},Xi=Or(_a),xa=Or(_a),ya=Or(_a);function vs(r){if(r===_a)throw Error(t(174));return r}function kf(r,s){switch(Ht(ya,s),Ht(xa,r),Ht(Xi,_a),r=s.nodeType,r){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:he(null,"");break;default:r=r===8?s.parentNode:s,s=r.namespaceURI||null,r=r.tagName,s=he(s,r)}Wt(Xi),Ht(Xi,s)}function fo(){Wt(Xi),Wt(xa),Wt(ya)}function Xg(r){vs(ya.current);var s=vs(Xi.current),l=he(s,r.type);s!==l&&(Ht(xa,r),Ht(Xi,l))}function Bf(r){xa.current===r&&(Wt(Xi),Wt(xa))}var Yt=Or(0);function Zl(r){for(var s=r;s!==null;){if(s.tag===13){var l=s.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===r)break;for(;s.sibling===null;){if(s.return===null||s.return===r)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var Vf=[];function zf(){for(var r=0;r<Vf.length;r++)Vf[r]._workInProgressVersionPrimary=null;Vf.length=0}var Jl=C.ReactCurrentDispatcher,Hf=C.ReactCurrentBatchConfig,_s=0,$t=null,un=null,pn=null,Ql=!1,Sa=!1,Ma=0,WE=0;function Tn(){throw Error(t(321))}function Gf(r,s){if(s===null)return!1;for(var l=0;l<s.length&&l<r.length;l++)if(!Ti(r[l],s[l]))return!1;return!0}function Wf(r,s,l,f,m,y){if(_s=y,$t=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Jl.current=r===null||r.memoizedState===null?YE:$E,r=l(f,m),Sa){y=0;do{if(Sa=!1,Ma=0,25<=y)throw Error(t(301));y+=1,pn=un=null,s.updateQueue=null,Jl.current=KE,r=l(f,m)}while(Sa)}if(Jl.current=nu,s=un!==null&&un.next!==null,_s=0,pn=un=$t=null,Ql=!1,s)throw Error(t(300));return r}function jf(){var r=Ma!==0;return Ma=0,r}function qi(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?$t.memoizedState=pn=r:pn=pn.next=r,pn}function di(){if(un===null){var r=$t.alternate;r=r!==null?r.memoizedState:null}else r=un.next;var s=pn===null?$t.memoizedState:pn.next;if(s!==null)pn=s,un=r;else{if(r===null)throw Error(t(310));un=r,r={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},pn===null?$t.memoizedState=pn=r:pn=pn.next=r}return pn}function Ea(r,s){return typeof s=="function"?s(r):s}function Xf(r){var s=di(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=r;var f=un,m=f.baseQueue,y=l.pending;if(y!==null){if(m!==null){var b=m.next;m.next=y.next,y.next=b}f.baseQueue=m=y,l.pending=null}if(m!==null){y=m.next,f=f.baseState;var B=b=null,z=null,ce=y;do{var xe=ce.lane;if((_s&xe)===xe)z!==null&&(z=z.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),f=ce.hasEagerState?ce.eagerState:r(f,ce.action);else{var ye={lane:xe,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};z===null?(B=z=ye,b=f):z=z.next=ye,$t.lanes|=xe,xs|=xe}ce=ce.next}while(ce!==null&&ce!==y);z===null?b=f:z.next=B,Ti(f,s.memoizedState)||(Hn=!0),s.memoizedState=f,s.baseState=b,s.baseQueue=z,l.lastRenderedState=f}if(r=l.interleaved,r!==null){m=r;do y=m.lane,$t.lanes|=y,xs|=y,m=m.next;while(m!==r)}else m===null&&(l.lanes=0);return[s.memoizedState,l.dispatch]}function qf(r){var s=di(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=r;var f=l.dispatch,m=l.pending,y=s.memoizedState;if(m!==null){l.pending=null;var b=m=m.next;do y=r(y,b.action),b=b.next;while(b!==m);Ti(y,s.memoizedState)||(Hn=!0),s.memoizedState=y,s.baseQueue===null&&(s.baseState=y),l.lastRenderedState=y}return[y,f]}function qg(){}function Yg(r,s){var l=$t,f=di(),m=s(),y=!Ti(f.memoizedState,m);if(y&&(f.memoizedState=m,Hn=!0),f=f.queue,Yf(Zg.bind(null,l,f,r),[r]),f.getSnapshot!==s||y||pn!==null&&pn.memoizedState.tag&1){if(l.flags|=2048,Ta(9,Kg.bind(null,l,f,m,s),void 0,null),mn===null)throw Error(t(349));(_s&30)!==0||$g(l,s,m)}return m}function $g(r,s,l){r.flags|=16384,r={getSnapshot:s,value:l},s=$t.updateQueue,s===null?(s={lastEffect:null,stores:null},$t.updateQueue=s,s.stores=[r]):(l=s.stores,l===null?s.stores=[r]:l.push(r))}function Kg(r,s,l,f){s.value=l,s.getSnapshot=f,Jg(s)&&Qg(r)}function Zg(r,s,l){return l(function(){Jg(s)&&Qg(r)})}function Jg(r){var s=r.getSnapshot;r=r.value;try{var l=s();return!Ti(r,l)}catch{return!0}}function Qg(r){var s=pr(r,1);s!==null&&Ri(s,r,1,-1)}function e0(r){var s=qi();return typeof r=="function"&&(r=r()),s.memoizedState=s.baseState=r,r={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:r},s.queue=r,r=r.dispatch=qE.bind(null,$t,r),[s.memoizedState,r]}function Ta(r,s,l,f){return r={tag:r,create:s,destroy:l,deps:f,next:null},s=$t.updateQueue,s===null?(s={lastEffect:null,stores:null},$t.updateQueue=s,s.lastEffect=r.next=r):(l=s.lastEffect,l===null?s.lastEffect=r.next=r:(f=l.next,l.next=r,r.next=f,s.lastEffect=r)),r}function t0(){return di().memoizedState}function eu(r,s,l,f){var m=qi();$t.flags|=r,m.memoizedState=Ta(1|s,l,void 0,f===void 0?null:f)}function tu(r,s,l,f){var m=di();f=f===void 0?null:f;var y=void 0;if(un!==null){var b=un.memoizedState;if(y=b.destroy,f!==null&&Gf(f,b.deps)){m.memoizedState=Ta(s,l,y,f);return}}$t.flags|=r,m.memoizedState=Ta(1|s,l,y,f)}function n0(r,s){return eu(8390656,8,r,s)}function Yf(r,s){return tu(2048,8,r,s)}function i0(r,s){return tu(4,2,r,s)}function r0(r,s){return tu(4,4,r,s)}function s0(r,s){if(typeof s=="function")return r=r(),s(r),function(){s(null)};if(s!=null)return r=r(),s.current=r,function(){s.current=null}}function o0(r,s,l){return l=l!=null?l.concat([r]):null,tu(4,4,s0.bind(null,s,r),l)}function $f(){}function a0(r,s){var l=di();s=s===void 0?null:s;var f=l.memoizedState;return f!==null&&s!==null&&Gf(s,f[1])?f[0]:(l.memoizedState=[r,s],r)}function l0(r,s){var l=di();s=s===void 0?null:s;var f=l.memoizedState;return f!==null&&s!==null&&Gf(s,f[1])?f[0]:(r=r(),l.memoizedState=[r,s],r)}function u0(r,s,l){return(_s&21)===0?(r.baseState&&(r.baseState=!1,Hn=!0),r.memoizedState=l):(Ti(l,s)||(l=kn(),$t.lanes|=l,xs|=l,r.baseState=!0),s)}function jE(r,s){var l=ut;ut=l!==0&&4>l?l:4,r(!0);var f=Hf.transition;Hf.transition={};try{r(!1),s()}finally{ut=l,Hf.transition=f}}function c0(){return di().memoizedState}function XE(r,s,l){var f=jr(r);if(l={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null},f0(r))d0(s,l);else if(l=Hg(r,s,l,f),l!==null){var m=Nn();Ri(l,r,f,m),h0(l,s,f)}}function qE(r,s,l){var f=jr(r),m={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null};if(f0(r))d0(s,m);else{var y=r.alternate;if(r.lanes===0&&(y===null||y.lanes===0)&&(y=s.lastRenderedReducer,y!==null))try{var b=s.lastRenderedState,B=y(b,l);if(m.hasEagerState=!0,m.eagerState=B,Ti(B,b)){var z=s.interleaved;z===null?(m.next=m,Ff(s)):(m.next=z.next,z.next=m),s.interleaved=m;return}}catch{}finally{}l=Hg(r,s,m,f),l!==null&&(m=Nn(),Ri(l,r,f,m),h0(l,s,f))}}function f0(r){var s=r.alternate;return r===$t||s!==null&&s===$t}function d0(r,s){Sa=Ql=!0;var l=r.pending;l===null?s.next=s:(s.next=l.next,l.next=s),r.pending=s}function h0(r,s,l){if((l&4194240)!==0){var f=s.lanes;f&=r.pendingLanes,l|=f,s.lanes=l,Lt(r,l)}}var nu={readContext:fi,useCallback:Tn,useContext:Tn,useEffect:Tn,useImperativeHandle:Tn,useInsertionEffect:Tn,useLayoutEffect:Tn,useMemo:Tn,useReducer:Tn,useRef:Tn,useState:Tn,useDebugValue:Tn,useDeferredValue:Tn,useTransition:Tn,useMutableSource:Tn,useSyncExternalStore:Tn,useId:Tn,unstable_isNewReconciler:!1},YE={readContext:fi,useCallback:function(r,s){return qi().memoizedState=[r,s===void 0?null:s],r},useContext:fi,useEffect:n0,useImperativeHandle:function(r,s,l){return l=l!=null?l.concat([r]):null,eu(4194308,4,s0.bind(null,s,r),l)},useLayoutEffect:function(r,s){return eu(4194308,4,r,s)},useInsertionEffect:function(r,s){return eu(4,2,r,s)},useMemo:function(r,s){var l=qi();return s=s===void 0?null:s,r=r(),l.memoizedState=[r,s],r},useReducer:function(r,s,l){var f=qi();return s=l!==void 0?l(s):s,f.memoizedState=f.baseState=s,r={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:s},f.queue=r,r=r.dispatch=XE.bind(null,$t,r),[f.memoizedState,r]},useRef:function(r){var s=qi();return r={current:r},s.memoizedState=r},useState:e0,useDebugValue:$f,useDeferredValue:function(r){return qi().memoizedState=r},useTransition:function(){var r=e0(!1),s=r[0];return r=jE.bind(null,r[1]),qi().memoizedState=r,[s,r]},useMutableSource:function(){},useSyncExternalStore:function(r,s,l){var f=$t,m=qi();if(Xt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=s(),mn===null)throw Error(t(349));(_s&30)!==0||$g(f,s,l)}m.memoizedState=l;var y={value:l,getSnapshot:s};return m.queue=y,n0(Zg.bind(null,f,y,r),[r]),f.flags|=2048,Ta(9,Kg.bind(null,f,y,l,s),void 0,null),l},useId:function(){var r=qi(),s=mn.identifierPrefix;if(Xt){var l=hr,f=dr;l=(f&~(1<<32-it(f)-1)).toString(32)+l,s=":"+s+"R"+l,l=Ma++,0<l&&(s+="H"+l.toString(32)),s+=":"}else l=WE++,s=":"+s+"r"+l.toString(32)+":";return r.memoizedState=s},unstable_isNewReconciler:!1},$E={readContext:fi,useCallback:a0,useContext:fi,useEffect:Yf,useImperativeHandle:o0,useInsertionEffect:i0,useLayoutEffect:r0,useMemo:l0,useReducer:Xf,useRef:t0,useState:function(){return Xf(Ea)},useDebugValue:$f,useDeferredValue:function(r){var s=di();return u0(s,un.memoizedState,r)},useTransition:function(){var r=Xf(Ea)[0],s=di().memoizedState;return[r,s]},useMutableSource:qg,useSyncExternalStore:Yg,useId:c0,unstable_isNewReconciler:!1},KE={readContext:fi,useCallback:a0,useContext:fi,useEffect:Yf,useImperativeHandle:o0,useInsertionEffect:i0,useLayoutEffect:r0,useMemo:l0,useReducer:qf,useRef:t0,useState:function(){return qf(Ea)},useDebugValue:$f,useDeferredValue:function(r){var s=di();return un===null?s.memoizedState=r:u0(s,un.memoizedState,r)},useTransition:function(){var r=qf(Ea)[0],s=di().memoizedState;return[r,s]},useMutableSource:qg,useSyncExternalStore:Yg,useId:c0,unstable_isNewReconciler:!1};function Ai(r,s){if(r&&r.defaultProps){s=ue({},s),r=r.defaultProps;for(var l in r)s[l]===void 0&&(s[l]=r[l]);return s}return s}function Kf(r,s,l,f){s=r.memoizedState,l=l(f,s),l=l==null?s:ue({},s,l),r.memoizedState=l,r.lanes===0&&(r.updateQueue.baseState=l)}var iu={isMounted:function(r){return(r=r._reactInternals)?Wi(r)===r:!1},enqueueSetState:function(r,s,l){r=r._reactInternals;var f=Nn(),m=jr(r),y=mr(f,m);y.payload=s,l!=null&&(y.callback=l),s=zr(r,y,m),s!==null&&(Ri(s,r,m,f),$l(s,r,m))},enqueueReplaceState:function(r,s,l){r=r._reactInternals;var f=Nn(),m=jr(r),y=mr(f,m);y.tag=1,y.payload=s,l!=null&&(y.callback=l),s=zr(r,y,m),s!==null&&(Ri(s,r,m,f),$l(s,r,m))},enqueueForceUpdate:function(r,s){r=r._reactInternals;var l=Nn(),f=jr(r),m=mr(l,f);m.tag=2,s!=null&&(m.callback=s),s=zr(r,m,f),s!==null&&(Ri(s,r,f,l),$l(s,r,f))}};function p0(r,s,l,f,m,y,b){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(f,y,b):s.prototype&&s.prototype.isPureReactComponent?!ca(l,f)||!ca(m,y):!0}function m0(r,s,l){var f=!1,m=kr,y=s.contextType;return typeof y=="object"&&y!==null?y=fi(y):(m=zn(s)?hs:En.current,f=s.contextTypes,y=(f=f!=null)?ro(r,m):kr),s=new s(l,y),r.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=iu,r.stateNode=s,s._reactInternals=r,f&&(r=r.stateNode,r.__reactInternalMemoizedUnmaskedChildContext=m,r.__reactInternalMemoizedMaskedChildContext=y),s}function g0(r,s,l,f){r=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,f),s.state!==r&&iu.enqueueReplaceState(s,s.state,null)}function Zf(r,s,l,f){var m=r.stateNode;m.props=l,m.state=r.memoizedState,m.refs={},Of(r);var y=s.contextType;typeof y=="object"&&y!==null?m.context=fi(y):(y=zn(s)?hs:En.current,m.context=ro(r,y)),m.state=r.memoizedState,y=s.getDerivedStateFromProps,typeof y=="function"&&(Kf(r,s,y,l),m.state=r.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(s=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),s!==m.state&&iu.enqueueReplaceState(m,m.state,null),Kl(r,l,m,f),m.state=r.memoizedState),typeof m.componentDidMount=="function"&&(r.flags|=4194308)}function ho(r,s){try{var l="",f=s;do l+=$e(f),f=f.return;while(f);var m=l}catch(y){m=`
Error generating stack: `+y.message+`
`+y.stack}return{value:r,source:s,stack:m,digest:null}}function Jf(r,s,l){return{value:r,source:null,stack:l??null,digest:s??null}}function Qf(r,s){try{console.error(s.value)}catch(l){setTimeout(function(){throw l})}}var ZE=typeof WeakMap=="function"?WeakMap:Map;function v0(r,s,l){l=mr(-1,l),l.tag=3,l.payload={element:null};var f=s.value;return l.callback=function(){cu||(cu=!0,pd=f),Qf(r,s)},l}function _0(r,s,l){l=mr(-1,l),l.tag=3;var f=r.type.getDerivedStateFromError;if(typeof f=="function"){var m=s.value;l.payload=function(){return f(m)},l.callback=function(){Qf(r,s)}}var y=r.stateNode;return y!==null&&typeof y.componentDidCatch=="function"&&(l.callback=function(){Qf(r,s),typeof f!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})}),l}function x0(r,s,l){var f=r.pingCache;if(f===null){f=r.pingCache=new ZE;var m=new Set;f.set(s,m)}else m=f.get(s),m===void 0&&(m=new Set,f.set(s,m));m.has(l)||(m.add(l),r=fT.bind(null,r,s,l),s.then(r,r))}function y0(r){do{var s;if((s=r.tag===13)&&(s=r.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return r;r=r.return}while(r!==null);return null}function S0(r,s,l,f,m){return(r.mode&1)===0?(r===s?r.flags|=65536:(r.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(s=mr(-1,1),s.tag=2,zr(l,s,1))),l.lanes|=1),r):(r.flags|=65536,r.lanes=m,r)}var JE=C.ReactCurrentOwner,Hn=!1;function Ln(r,s,l,f){s.child=r===null?zg(s,null,l,f):lo(s,r.child,l,f)}function M0(r,s,l,f,m){l=l.render;var y=s.ref;return co(s,m),f=Wf(r,s,l,f,y,m),l=jf(),r!==null&&!Hn?(s.updateQueue=r.updateQueue,s.flags&=-2053,r.lanes&=~m,gr(r,s,m)):(Xt&&l&&bf(s),s.flags|=1,Ln(r,s,f,m),s.child)}function E0(r,s,l,f,m){if(r===null){var y=l.type;return typeof y=="function"&&!Sd(y)&&y.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(s.tag=15,s.type=y,T0(r,s,y,f,m)):(r=gu(l.type,null,f,s,s.mode,m),r.ref=s.ref,r.return=s,s.child=r)}if(y=r.child,(r.lanes&m)===0){var b=y.memoizedProps;if(l=l.compare,l=l!==null?l:ca,l(b,f)&&r.ref===s.ref)return gr(r,s,m)}return s.flags|=1,r=qr(y,f),r.ref=s.ref,r.return=s,s.child=r}function T0(r,s,l,f,m){if(r!==null){var y=r.memoizedProps;if(ca(y,f)&&r.ref===s.ref)if(Hn=!1,s.pendingProps=f=y,(r.lanes&m)!==0)(r.flags&131072)!==0&&(Hn=!0);else return s.lanes=r.lanes,gr(r,s,m)}return ed(r,s,l,f,m)}function w0(r,s,l){var f=s.pendingProps,m=f.children,y=r!==null?r.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(mo,ti),ti|=l;else{if((l&1073741824)===0)return r=y!==null?y.baseLanes|l:l,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:r,cachePool:null,transitions:null},s.updateQueue=null,Ht(mo,ti),ti|=r,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=y!==null?y.baseLanes:l,Ht(mo,ti),ti|=f}else y!==null?(f=y.baseLanes|l,s.memoizedState=null):f=l,Ht(mo,ti),ti|=f;return Ln(r,s,m,l),s.child}function A0(r,s){var l=s.ref;(r===null&&l!==null||r!==null&&r.ref!==l)&&(s.flags|=512,s.flags|=2097152)}function ed(r,s,l,f,m){var y=zn(l)?hs:En.current;return y=ro(s,y),co(s,m),l=Wf(r,s,l,f,y,m),f=jf(),r!==null&&!Hn?(s.updateQueue=r.updateQueue,s.flags&=-2053,r.lanes&=~m,gr(r,s,m)):(Xt&&f&&bf(s),s.flags|=1,Ln(r,s,l,m),s.child)}function b0(r,s,l,f,m){if(zn(l)){var y=!0;zl(s)}else y=!1;if(co(s,m),s.stateNode===null)su(r,s),m0(s,l,f),Zf(s,l,f,m),f=!0;else if(r===null){var b=s.stateNode,B=s.memoizedProps;b.props=B;var z=b.context,ce=l.contextType;typeof ce=="object"&&ce!==null?ce=fi(ce):(ce=zn(l)?hs:En.current,ce=ro(s,ce));var xe=l.getDerivedStateFromProps,ye=typeof xe=="function"||typeof b.getSnapshotBeforeUpdate=="function";ye||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(B!==f||z!==ce)&&g0(s,b,f,ce),Vr=!1;var _e=s.memoizedState;b.state=_e,Kl(s,f,b,m),z=s.memoizedState,B!==f||_e!==z||Vn.current||Vr?(typeof xe=="function"&&(Kf(s,l,xe,f),z=s.memoizedState),(B=Vr||p0(s,l,B,f,_e,z,ce))?(ye||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(s.flags|=4194308)):(typeof b.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=z),b.props=f,b.state=z,b.context=ce,f=B):(typeof b.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{b=s.stateNode,Gg(r,s),B=s.memoizedProps,ce=s.type===s.elementType?B:Ai(s.type,B),b.props=ce,ye=s.pendingProps,_e=b.context,z=l.contextType,typeof z=="object"&&z!==null?z=fi(z):(z=zn(l)?hs:En.current,z=ro(s,z));var Oe=l.getDerivedStateFromProps;(xe=typeof Oe=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(B!==ye||_e!==z)&&g0(s,b,f,z),Vr=!1,_e=s.memoizedState,b.state=_e,Kl(s,f,b,m);var qe=s.memoizedState;B!==ye||_e!==qe||Vn.current||Vr?(typeof Oe=="function"&&(Kf(s,l,Oe,f),qe=s.memoizedState),(ce=Vr||p0(s,l,ce,f,_e,qe,z)||!1)?(xe||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(f,qe,z),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(f,qe,z)),typeof b.componentDidUpdate=="function"&&(s.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof b.componentDidUpdate!="function"||B===r.memoizedProps&&_e===r.memoizedState||(s.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||B===r.memoizedProps&&_e===r.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=qe),b.props=f,b.state=qe,b.context=z,f=ce):(typeof b.componentDidUpdate!="function"||B===r.memoizedProps&&_e===r.memoizedState||(s.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||B===r.memoizedProps&&_e===r.memoizedState||(s.flags|=1024),f=!1)}return td(r,s,l,f,y,m)}function td(r,s,l,f,m,y){A0(r,s);var b=(s.flags&128)!==0;if(!f&&!b)return m&&Lg(s,l,!1),gr(r,s,y);f=s.stateNode,JE.current=s;var B=b&&typeof l.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,r!==null&&b?(s.child=lo(s,r.child,null,y),s.child=lo(s,null,B,y)):Ln(r,s,B,y),s.memoizedState=f.state,m&&Lg(s,l,!0),s.child}function C0(r){var s=r.stateNode;s.pendingContext?Pg(r,s.pendingContext,s.pendingContext!==s.context):s.context&&Pg(r,s.context,!1),kf(r,s.containerInfo)}function R0(r,s,l,f,m){return ao(),Df(m),s.flags|=256,Ln(r,s,l,f),s.child}var nd={dehydrated:null,treeContext:null,retryLane:0};function id(r){return{baseLanes:r,cachePool:null,transitions:null}}function P0(r,s,l){var f=s.pendingProps,m=Yt.current,y=!1,b=(s.flags&128)!==0,B;if((B=b)||(B=r!==null&&r.memoizedState===null?!1:(m&2)!==0),B?(y=!0,s.flags&=-129):(r===null||r.memoizedState!==null)&&(m|=1),Ht(Yt,m&1),r===null)return Pf(s),r=s.memoizedState,r!==null&&(r=r.dehydrated,r!==null)?((s.mode&1)===0?s.lanes=1:r.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(b=f.children,r=f.fallback,y?(f=s.mode,y=s.child,b={mode:"hidden",children:b},(f&1)===0&&y!==null?(y.childLanes=0,y.pendingProps=b):y=vu(b,f,0,null),r=Es(r,f,l,null),y.return=s,r.return=s,y.sibling=r,s.child=y,s.child.memoizedState=id(l),s.memoizedState=nd,r):rd(s,b));if(m=r.memoizedState,m!==null&&(B=m.dehydrated,B!==null))return QE(r,s,b,f,B,m,l);if(y){y=f.fallback,b=s.mode,m=r.child,B=m.sibling;var z={mode:"hidden",children:f.children};return(b&1)===0&&s.child!==m?(f=s.child,f.childLanes=0,f.pendingProps=z,s.deletions=null):(f=qr(m,z),f.subtreeFlags=m.subtreeFlags&14680064),B!==null?y=qr(B,y):(y=Es(y,b,l,null),y.flags|=2),y.return=s,f.return=s,f.sibling=y,s.child=f,f=y,y=s.child,b=r.child.memoizedState,b=b===null?id(l):{baseLanes:b.baseLanes|l,cachePool:null,transitions:b.transitions},y.memoizedState=b,y.childLanes=r.childLanes&~l,s.memoizedState=nd,f}return y=r.child,r=y.sibling,f=qr(y,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=l),f.return=s,f.sibling=null,r!==null&&(l=s.deletions,l===null?(s.deletions=[r],s.flags|=16):l.push(r)),s.child=f,s.memoizedState=null,f}function rd(r,s){return s=vu({mode:"visible",children:s},r.mode,0,null),s.return=r,r.child=s}function ru(r,s,l,f){return f!==null&&Df(f),lo(s,r.child,null,l),r=rd(s,s.pendingProps.children),r.flags|=2,s.memoizedState=null,r}function QE(r,s,l,f,m,y,b){if(l)return s.flags&256?(s.flags&=-257,f=Jf(Error(t(422))),ru(r,s,b,f)):s.memoizedState!==null?(s.child=r.child,s.flags|=128,null):(y=f.fallback,m=s.mode,f=vu({mode:"visible",children:f.children},m,0,null),y=Es(y,m,b,null),y.flags|=2,f.return=s,y.return=s,f.sibling=y,s.child=f,(s.mode&1)!==0&&lo(s,r.child,null,b),s.child.memoizedState=id(b),s.memoizedState=nd,y);if((s.mode&1)===0)return ru(r,s,b,null);if(m.data==="$!"){if(f=m.nextSibling&&m.nextSibling.dataset,f)var B=f.dgst;return f=B,y=Error(t(419)),f=Jf(y,f,void 0),ru(r,s,b,f)}if(B=(b&r.childLanes)!==0,Hn||B){if(f=mn,f!==null){switch(b&-b){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(f.suspendedLanes|b))!==0?0:m,m!==0&&m!==y.retryLane&&(y.retryLane=m,pr(r,m),Ri(f,r,m,-1))}return yd(),f=Jf(Error(t(421))),ru(r,s,b,f)}return m.data==="$?"?(s.flags|=128,s.child=r.child,s=dT.bind(null,r),m._reactRetry=s,null):(r=y.treeContext,ei=Fr(m.nextSibling),Qn=s,Xt=!0,wi=null,r!==null&&(ui[ci++]=dr,ui[ci++]=hr,ui[ci++]=ps,dr=r.id,hr=r.overflow,ps=s),s=rd(s,f.children),s.flags|=4096,s)}function D0(r,s,l){r.lanes|=s;var f=r.alternate;f!==null&&(f.lanes|=s),Uf(r.return,s,l)}function sd(r,s,l,f,m){var y=r.memoizedState;y===null?r.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:m}:(y.isBackwards=s,y.rendering=null,y.renderingStartTime=0,y.last=f,y.tail=l,y.tailMode=m)}function L0(r,s,l){var f=s.pendingProps,m=f.revealOrder,y=f.tail;if(Ln(r,s,f.children,l),f=Yt.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=s.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&D0(r,l,s);else if(r.tag===19)D0(r,l,s);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===s)break e;for(;r.sibling===null;){if(r.return===null||r.return===s)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}f&=1}if(Ht(Yt,f),(s.mode&1)===0)s.memoizedState=null;else switch(m){case"forwards":for(l=s.child,m=null;l!==null;)r=l.alternate,r!==null&&Zl(r)===null&&(m=l),l=l.sibling;l=m,l===null?(m=s.child,s.child=null):(m=l.sibling,l.sibling=null),sd(s,!1,m,l,y);break;case"backwards":for(l=null,m=s.child,s.child=null;m!==null;){if(r=m.alternate,r!==null&&Zl(r)===null){s.child=m;break}r=m.sibling,m.sibling=l,l=m,m=r}sd(s,!0,l,null,y);break;case"together":sd(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function su(r,s){(s.mode&1)===0&&r!==null&&(r.alternate=null,s.alternate=null,s.flags|=2)}function gr(r,s,l){if(r!==null&&(s.dependencies=r.dependencies),xs|=s.lanes,(l&s.childLanes)===0)return null;if(r!==null&&s.child!==r.child)throw Error(t(153));if(s.child!==null){for(r=s.child,l=qr(r,r.pendingProps),s.child=l,l.return=s;r.sibling!==null;)r=r.sibling,l=l.sibling=qr(r,r.pendingProps),l.return=s;l.sibling=null}return s.child}function eT(r,s,l){switch(s.tag){case 3:C0(s),ao();break;case 5:Xg(s);break;case 1:zn(s.type)&&zl(s);break;case 4:kf(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,m=s.memoizedProps.value;Ht(ql,f._currentValue),f._currentValue=m;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(Ht(Yt,Yt.current&1),s.flags|=128,null):(l&s.child.childLanes)!==0?P0(r,s,l):(Ht(Yt,Yt.current&1),r=gr(r,s,l),r!==null?r.sibling:null);Ht(Yt,Yt.current&1);break;case 19:if(f=(l&s.childLanes)!==0,(r.flags&128)!==0){if(f)return L0(r,s,l);s.flags|=128}if(m=s.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Ht(Yt,Yt.current),f)break;return null;case 22:case 23:return s.lanes=0,w0(r,s,l)}return gr(r,s,l)}var N0,od,I0,U0;N0=function(r,s){for(var l=s.child;l!==null;){if(l.tag===5||l.tag===6)r.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break;for(;l.sibling===null;){if(l.return===null||l.return===s)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},od=function(){},I0=function(r,s,l,f){var m=r.memoizedProps;if(m!==f){r=s.stateNode,vs(Xi.current);var y=null;switch(l){case"input":m=Et(r,m),f=Et(r,f),y=[];break;case"select":m=ue({},m,{value:void 0}),f=ue({},f,{value:void 0}),y=[];break;case"textarea":m=ze(r,m),f=ze(r,f),y=[];break;default:typeof m.onClick!="function"&&typeof f.onClick=="function"&&(r.onclick=kl)}je(l,f);var b;l=null;for(ce in m)if(!f.hasOwnProperty(ce)&&m.hasOwnProperty(ce)&&m[ce]!=null)if(ce==="style"){var B=m[ce];for(b in B)B.hasOwnProperty(b)&&(l||(l={}),l[b]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?y||(y=[]):(y=y||[]).push(ce,null));for(ce in f){var z=f[ce];if(B=m!=null?m[ce]:void 0,f.hasOwnProperty(ce)&&z!==B&&(z!=null||B!=null))if(ce==="style")if(B){for(b in B)!B.hasOwnProperty(b)||z&&z.hasOwnProperty(b)||(l||(l={}),l[b]="");for(b in z)z.hasOwnProperty(b)&&B[b]!==z[b]&&(l||(l={}),l[b]=z[b])}else l||(y||(y=[]),y.push(ce,l)),l=z;else ce==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,B=B?B.__html:void 0,z!=null&&B!==z&&(y=y||[]).push(ce,z)):ce==="children"?typeof z!="string"&&typeof z!="number"||(y=y||[]).push(ce,""+z):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(z!=null&&ce==="onScroll"&&Gt("scroll",r),y||B===z||(y=[])):(y=y||[]).push(ce,z))}l&&(y=y||[]).push("style",l);var ce=y;(s.updateQueue=ce)&&(s.flags|=4)}},U0=function(r,s,l,f){l!==f&&(s.flags|=4)};function wa(r,s){if(!Xt)switch(r.tailMode){case"hidden":s=r.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?r.tail=null:l.sibling=null;break;case"collapsed":l=r.tail;for(var f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?s||r.tail===null?r.tail=null:r.tail.sibling=null:f.sibling=null}}function wn(r){var s=r.alternate!==null&&r.alternate.child===r.child,l=0,f=0;if(s)for(var m=r.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags&14680064,f|=m.flags&14680064,m.return=r,m=m.sibling;else for(m=r.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags,f|=m.flags,m.return=r,m=m.sibling;return r.subtreeFlags|=f,r.childLanes=l,s}function tT(r,s,l){var f=s.pendingProps;switch(Cf(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(s),null;case 1:return zn(s.type)&&Vl(),wn(s),null;case 3:return f=s.stateNode,fo(),Wt(Vn),Wt(En),zf(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(r===null||r.child===null)&&(jl(s)?s.flags|=4:r===null||r.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,wi!==null&&(vd(wi),wi=null))),od(r,s),wn(s),null;case 5:Bf(s);var m=vs(ya.current);if(l=s.type,r!==null&&s.stateNode!=null)I0(r,s,l,f,m),r.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(t(166));return wn(s),null}if(r=vs(Xi.current),jl(s)){f=s.stateNode,l=s.type;var y=s.memoizedProps;switch(f[ji]=s,f[ma]=y,r=(s.mode&1)!==0,l){case"dialog":Gt("cancel",f),Gt("close",f);break;case"iframe":case"object":case"embed":Gt("load",f);break;case"video":case"audio":for(m=0;m<da.length;m++)Gt(da[m],f);break;case"source":Gt("error",f);break;case"img":case"image":case"link":Gt("error",f),Gt("load",f);break;case"details":Gt("toggle",f);break;case"input":Rt(f,y),Gt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!y.multiple},Gt("invalid",f);break;case"textarea":L(f,y),Gt("invalid",f)}je(l,y),m=null;for(var b in y)if(y.hasOwnProperty(b)){var B=y[b];b==="children"?typeof B=="string"?f.textContent!==B&&(y.suppressHydrationWarning!==!0&&Ol(f.textContent,B,r),m=["children",B]):typeof B=="number"&&f.textContent!==""+B&&(y.suppressHydrationWarning!==!0&&Ol(f.textContent,B,r),m=["children",""+B]):o.hasOwnProperty(b)&&B!=null&&b==="onScroll"&&Gt("scroll",f)}switch(l){case"input":rt(f),V(f,y,!0);break;case"textarea":rt(f),U(f);break;case"select":case"option":break;default:typeof y.onClick=="function"&&(f.onclick=kl)}f=m,s.updateQueue=f,f!==null&&(s.flags|=4)}else{b=m.nodeType===9?m:m.ownerDocument,r==="http://www.w3.org/1999/xhtml"&&(r=J(l)),r==="http://www.w3.org/1999/xhtml"?l==="script"?(r=b.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild)):typeof f.is=="string"?r=b.createElement(l,{is:f.is}):(r=b.createElement(l),l==="select"&&(b=r,f.multiple?b.multiple=!0:f.size&&(b.size=f.size))):r=b.createElementNS(r,l),r[ji]=s,r[ma]=f,N0(r,s,!1,!1),s.stateNode=r;e:{switch(b=Ie(l,f),l){case"dialog":Gt("cancel",r),Gt("close",r),m=f;break;case"iframe":case"object":case"embed":Gt("load",r),m=f;break;case"video":case"audio":for(m=0;m<da.length;m++)Gt(da[m],r);m=f;break;case"source":Gt("error",r),m=f;break;case"img":case"image":case"link":Gt("error",r),Gt("load",r),m=f;break;case"details":Gt("toggle",r),m=f;break;case"input":Rt(r,f),m=Et(r,f),Gt("invalid",r);break;case"option":m=f;break;case"select":r._wrapperState={wasMultiple:!!f.multiple},m=ue({},f,{value:void 0}),Gt("invalid",r);break;case"textarea":L(r,f),m=ze(r,f),Gt("invalid",r);break;default:m=f}je(l,m),B=m;for(y in B)if(B.hasOwnProperty(y)){var z=B[y];y==="style"?be(r,z):y==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&De(r,z)):y==="children"?typeof z=="string"?(l!=="textarea"||z!=="")&&Te(r,z):typeof z=="number"&&Te(r,""+z):y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&y!=="autoFocus"&&(o.hasOwnProperty(y)?z!=null&&y==="onScroll"&&Gt("scroll",r):z!=null&&P(r,y,z,b))}switch(l){case"input":rt(r),V(r,f,!1);break;case"textarea":rt(r),U(r);break;case"option":f.value!=null&&r.setAttribute("value",""+ge(f.value));break;case"select":r.multiple=!!f.multiple,y=f.value,y!=null?St(r,!!f.multiple,y,!1):f.defaultValue!=null&&St(r,!!f.multiple,f.defaultValue,!0);break;default:typeof m.onClick=="function"&&(r.onclick=kl)}switch(l){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return wn(s),null;case 6:if(r&&s.stateNode!=null)U0(r,s,r.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(t(166));if(l=vs(ya.current),vs(Xi.current),jl(s)){if(f=s.stateNode,l=s.memoizedProps,f[ji]=s,(y=f.nodeValue!==l)&&(r=Qn,r!==null))switch(r.tag){case 3:Ol(f.nodeValue,l,(r.mode&1)!==0);break;case 5:r.memoizedProps.suppressHydrationWarning!==!0&&Ol(f.nodeValue,l,(r.mode&1)!==0)}y&&(s.flags|=4)}else f=(l.nodeType===9?l:l.ownerDocument).createTextNode(f),f[ji]=s,s.stateNode=f}return wn(s),null;case 13:if(Wt(Yt),f=s.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(Xt&&ei!==null&&(s.mode&1)!==0&&(s.flags&128)===0)kg(),ao(),s.flags|=98560,y=!1;else if(y=jl(s),f!==null&&f.dehydrated!==null){if(r===null){if(!y)throw Error(t(318));if(y=s.memoizedState,y=y!==null?y.dehydrated:null,!y)throw Error(t(317));y[ji]=s}else ao(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;wn(s),y=!1}else wi!==null&&(vd(wi),wi=null),y=!0;if(!y)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=l,s):(f=f!==null,f!==(r!==null&&r.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(r===null||(Yt.current&1)!==0?cn===0&&(cn=3):yd())),s.updateQueue!==null&&(s.flags|=4),wn(s),null);case 4:return fo(),od(r,s),r===null&&ha(s.stateNode.containerInfo),wn(s),null;case 10:return If(s.type._context),wn(s),null;case 17:return zn(s.type)&&Vl(),wn(s),null;case 19:if(Wt(Yt),y=s.memoizedState,y===null)return wn(s),null;if(f=(s.flags&128)!==0,b=y.rendering,b===null)if(f)wa(y,!1);else{if(cn!==0||r!==null&&(r.flags&128)!==0)for(r=s.child;r!==null;){if(b=Zl(r),b!==null){for(s.flags|=128,wa(y,!1),f=b.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=l,l=s.child;l!==null;)y=l,r=f,y.flags&=14680066,b=y.alternate,b===null?(y.childLanes=0,y.lanes=r,y.child=null,y.subtreeFlags=0,y.memoizedProps=null,y.memoizedState=null,y.updateQueue=null,y.dependencies=null,y.stateNode=null):(y.childLanes=b.childLanes,y.lanes=b.lanes,y.child=b.child,y.subtreeFlags=0,y.deletions=null,y.memoizedProps=b.memoizedProps,y.memoizedState=b.memoizedState,y.updateQueue=b.updateQueue,y.type=b.type,r=b.dependencies,y.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext}),l=l.sibling;return Ht(Yt,Yt.current&1|2),s.child}r=r.sibling}y.tail!==null&&R()>go&&(s.flags|=128,f=!0,wa(y,!1),s.lanes=4194304)}else{if(!f)if(r=Zl(b),r!==null){if(s.flags|=128,f=!0,l=r.updateQueue,l!==null&&(s.updateQueue=l,s.flags|=4),wa(y,!0),y.tail===null&&y.tailMode==="hidden"&&!b.alternate&&!Xt)return wn(s),null}else 2*R()-y.renderingStartTime>go&&l!==1073741824&&(s.flags|=128,f=!0,wa(y,!1),s.lanes=4194304);y.isBackwards?(b.sibling=s.child,s.child=b):(l=y.last,l!==null?l.sibling=b:s.child=b,y.last=b)}return y.tail!==null?(s=y.tail,y.rendering=s,y.tail=s.sibling,y.renderingStartTime=R(),s.sibling=null,l=Yt.current,Ht(Yt,f?l&1|2:l&1),s):(wn(s),null);case 22:case 23:return xd(),f=s.memoizedState!==null,r!==null&&r.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(ti&1073741824)!==0&&(wn(s),s.subtreeFlags&6&&(s.flags|=8192)):wn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function nT(r,s){switch(Cf(s),s.tag){case 1:return zn(s.type)&&Vl(),r=s.flags,r&65536?(s.flags=r&-65537|128,s):null;case 3:return fo(),Wt(Vn),Wt(En),zf(),r=s.flags,(r&65536)!==0&&(r&128)===0?(s.flags=r&-65537|128,s):null;case 5:return Bf(s),null;case 13:if(Wt(Yt),r=s.memoizedState,r!==null&&r.dehydrated!==null){if(s.alternate===null)throw Error(t(340));ao()}return r=s.flags,r&65536?(s.flags=r&-65537|128,s):null;case 19:return Wt(Yt),null;case 4:return fo(),null;case 10:return If(s.type._context),null;case 22:case 23:return xd(),null;case 24:return null;default:return null}}var ou=!1,An=!1,iT=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function po(r,s){var l=r.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(f){Kt(r,s,f)}else l.current=null}function ad(r,s,l){try{l()}catch(f){Kt(r,s,f)}}var F0=!1;function rT(r,s){if(xf=Al,r=pg(),ff(r)){if("selectionStart"in r)var l={start:r.selectionStart,end:r.selectionEnd};else e:{l=(l=r.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var m=f.anchorOffset,y=f.focusNode;f=f.focusOffset;try{l.nodeType,y.nodeType}catch{l=null;break e}var b=0,B=-1,z=-1,ce=0,xe=0,ye=r,_e=null;t:for(;;){for(var Oe;ye!==l||m!==0&&ye.nodeType!==3||(B=b+m),ye!==y||f!==0&&ye.nodeType!==3||(z=b+f),ye.nodeType===3&&(b+=ye.nodeValue.length),(Oe=ye.firstChild)!==null;)_e=ye,ye=Oe;for(;;){if(ye===r)break t;if(_e===l&&++ce===m&&(B=b),_e===y&&++xe===f&&(z=b),(Oe=ye.nextSibling)!==null)break;ye=_e,_e=ye.parentNode}ye=Oe}l=B===-1||z===-1?null:{start:B,end:z}}else l=null}l=l||{start:0,end:0}}else l=null;for(yf={focusedElem:r,selectionRange:l},Al=!1,Ge=s;Ge!==null;)if(s=Ge,r=s.child,(s.subtreeFlags&1028)!==0&&r!==null)r.return=s,Ge=r;else for(;Ge!==null;){s=Ge;try{var qe=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ze=qe.memoizedProps,tn=qe.memoizedState,te=s.stateNode,j=te.getSnapshotBeforeUpdate(s.elementType===s.type?Ze:Ai(s.type,Ze),tn);te.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var re=s.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){Kt(s,s.return,we)}if(r=s.sibling,r!==null){r.return=s.return,Ge=r;break}Ge=s.return}return qe=F0,F0=!1,qe}function Aa(r,s,l){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var m=f=f.next;do{if((m.tag&r)===r){var y=m.destroy;m.destroy=void 0,y!==void 0&&ad(s,l,y)}m=m.next}while(m!==f)}}function au(r,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var l=s=s.next;do{if((l.tag&r)===r){var f=l.create;l.destroy=f()}l=l.next}while(l!==s)}}function ld(r){var s=r.ref;if(s!==null){var l=r.stateNode;switch(r.tag){case 5:r=l;break;default:r=l}typeof s=="function"?s(r):s.current=r}}function O0(r){var s=r.alternate;s!==null&&(r.alternate=null,O0(s)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(s=r.stateNode,s!==null&&(delete s[ji],delete s[ma],delete s[Tf],delete s[VE],delete s[zE])),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}function k0(r){return r.tag===5||r.tag===3||r.tag===4}function B0(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||k0(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function ud(r,s,l){var f=r.tag;if(f===5||f===6)r=r.stateNode,s?l.nodeType===8?l.parentNode.insertBefore(r,s):l.insertBefore(r,s):(l.nodeType===8?(s=l.parentNode,s.insertBefore(r,l)):(s=l,s.appendChild(r)),l=l._reactRootContainer,l!=null||s.onclick!==null||(s.onclick=kl));else if(f!==4&&(r=r.child,r!==null))for(ud(r,s,l),r=r.sibling;r!==null;)ud(r,s,l),r=r.sibling}function cd(r,s,l){var f=r.tag;if(f===5||f===6)r=r.stateNode,s?l.insertBefore(r,s):l.appendChild(r);else if(f!==4&&(r=r.child,r!==null))for(cd(r,s,l),r=r.sibling;r!==null;)cd(r,s,l),r=r.sibling}var _n=null,bi=!1;function Hr(r,s,l){for(l=l.child;l!==null;)V0(r,s,l),l=l.sibling}function V0(r,s,l){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(Pe,l)}catch{}switch(l.tag){case 5:An||po(l,s);case 6:var f=_n,m=bi;_n=null,Hr(r,s,l),_n=f,bi=m,_n!==null&&(bi?(r=_n,l=l.stateNode,r.nodeType===8?r.parentNode.removeChild(l):r.removeChild(l)):_n.removeChild(l.stateNode));break;case 18:_n!==null&&(bi?(r=_n,l=l.stateNode,r.nodeType===8?Ef(r.parentNode,l):r.nodeType===1&&Ef(r,l),ra(r)):Ef(_n,l.stateNode));break;case 4:f=_n,m=bi,_n=l.stateNode.containerInfo,bi=!0,Hr(r,s,l),_n=f,bi=m;break;case 0:case 11:case 14:case 15:if(!An&&(f=l.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){m=f=f.next;do{var y=m,b=y.destroy;y=y.tag,b!==void 0&&((y&2)!==0||(y&4)!==0)&&ad(l,s,b),m=m.next}while(m!==f)}Hr(r,s,l);break;case 1:if(!An&&(po(l,s),f=l.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=l.memoizedProps,f.state=l.memoizedState,f.componentWillUnmount()}catch(B){Kt(l,s,B)}Hr(r,s,l);break;case 21:Hr(r,s,l);break;case 22:l.mode&1?(An=(f=An)||l.memoizedState!==null,Hr(r,s,l),An=f):Hr(r,s,l);break;default:Hr(r,s,l)}}function z0(r){var s=r.updateQueue;if(s!==null){r.updateQueue=null;var l=r.stateNode;l===null&&(l=r.stateNode=new iT),s.forEach(function(f){var m=hT.bind(null,r,f);l.has(f)||(l.add(f),f.then(m,m))})}}function Ci(r,s){var l=s.deletions;if(l!==null)for(var f=0;f<l.length;f++){var m=l[f];try{var y=r,b=s,B=b;e:for(;B!==null;){switch(B.tag){case 5:_n=B.stateNode,bi=!1;break e;case 3:_n=B.stateNode.containerInfo,bi=!0;break e;case 4:_n=B.stateNode.containerInfo,bi=!0;break e}B=B.return}if(_n===null)throw Error(t(160));V0(y,b,m),_n=null,bi=!1;var z=m.alternate;z!==null&&(z.return=null),m.return=null}catch(ce){Kt(m,s,ce)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)H0(s,r),s=s.sibling}function H0(r,s){var l=r.alternate,f=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:if(Ci(s,r),Yi(r),f&4){try{Aa(3,r,r.return),au(3,r)}catch(Ze){Kt(r,r.return,Ze)}try{Aa(5,r,r.return)}catch(Ze){Kt(r,r.return,Ze)}}break;case 1:Ci(s,r),Yi(r),f&512&&l!==null&&po(l,l.return);break;case 5:if(Ci(s,r),Yi(r),f&512&&l!==null&&po(l,l.return),r.flags&32){var m=r.stateNode;try{Te(m,"")}catch(Ze){Kt(r,r.return,Ze)}}if(f&4&&(m=r.stateNode,m!=null)){var y=r.memoizedProps,b=l!==null?l.memoizedProps:y,B=r.type,z=r.updateQueue;if(r.updateQueue=null,z!==null)try{B==="input"&&y.type==="radio"&&y.name!=null&&dt(m,y),Ie(B,b);var ce=Ie(B,y);for(b=0;b<z.length;b+=2){var xe=z[b],ye=z[b+1];xe==="style"?be(m,ye):xe==="dangerouslySetInnerHTML"?De(m,ye):xe==="children"?Te(m,ye):P(m,xe,ye,ce)}switch(B){case"input":kt(m,y);break;case"textarea":E(m,y);break;case"select":var _e=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!y.multiple;var Oe=y.value;Oe!=null?St(m,!!y.multiple,Oe,!1):_e!==!!y.multiple&&(y.defaultValue!=null?St(m,!!y.multiple,y.defaultValue,!0):St(m,!!y.multiple,y.multiple?[]:"",!1))}m[ma]=y}catch(Ze){Kt(r,r.return,Ze)}}break;case 6:if(Ci(s,r),Yi(r),f&4){if(r.stateNode===null)throw Error(t(162));m=r.stateNode,y=r.memoizedProps;try{m.nodeValue=y}catch(Ze){Kt(r,r.return,Ze)}}break;case 3:if(Ci(s,r),Yi(r),f&4&&l!==null&&l.memoizedState.isDehydrated)try{ra(s.containerInfo)}catch(Ze){Kt(r,r.return,Ze)}break;case 4:Ci(s,r),Yi(r);break;case 13:Ci(s,r),Yi(r),m=r.child,m.flags&8192&&(y=m.memoizedState!==null,m.stateNode.isHidden=y,!y||m.alternate!==null&&m.alternate.memoizedState!==null||(hd=R())),f&4&&z0(r);break;case 22:if(xe=l!==null&&l.memoizedState!==null,r.mode&1?(An=(ce=An)||xe,Ci(s,r),An=ce):Ci(s,r),Yi(r),f&8192){if(ce=r.memoizedState!==null,(r.stateNode.isHidden=ce)&&!xe&&(r.mode&1)!==0)for(Ge=r,xe=r.child;xe!==null;){for(ye=Ge=xe;Ge!==null;){switch(_e=Ge,Oe=_e.child,_e.tag){case 0:case 11:case 14:case 15:Aa(4,_e,_e.return);break;case 1:po(_e,_e.return);var qe=_e.stateNode;if(typeof qe.componentWillUnmount=="function"){f=_e,l=_e.return;try{s=f,qe.props=s.memoizedProps,qe.state=s.memoizedState,qe.componentWillUnmount()}catch(Ze){Kt(f,l,Ze)}}break;case 5:po(_e,_e.return);break;case 22:if(_e.memoizedState!==null){j0(ye);continue}}Oe!==null?(Oe.return=_e,Ge=Oe):j0(ye)}xe=xe.sibling}e:for(xe=null,ye=r;;){if(ye.tag===5){if(xe===null){xe=ye;try{m=ye.stateNode,ce?(y=m.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none"):(B=ye.stateNode,z=ye.memoizedProps.style,b=z!=null&&z.hasOwnProperty("display")?z.display:null,B.style.display=Se("display",b))}catch(Ze){Kt(r,r.return,Ze)}}}else if(ye.tag===6){if(xe===null)try{ye.stateNode.nodeValue=ce?"":ye.memoizedProps}catch(Ze){Kt(r,r.return,Ze)}}else if((ye.tag!==22&&ye.tag!==23||ye.memoizedState===null||ye===r)&&ye.child!==null){ye.child.return=ye,ye=ye.child;continue}if(ye===r)break e;for(;ye.sibling===null;){if(ye.return===null||ye.return===r)break e;xe===ye&&(xe=null),ye=ye.return}xe===ye&&(xe=null),ye.sibling.return=ye.return,ye=ye.sibling}}break;case 19:Ci(s,r),Yi(r),f&4&&z0(r);break;case 21:break;default:Ci(s,r),Yi(r)}}function Yi(r){var s=r.flags;if(s&2){try{e:{for(var l=r.return;l!==null;){if(k0(l)){var f=l;break e}l=l.return}throw Error(t(160))}switch(f.tag){case 5:var m=f.stateNode;f.flags&32&&(Te(m,""),f.flags&=-33);var y=B0(r);cd(r,y,m);break;case 3:case 4:var b=f.stateNode.containerInfo,B=B0(r);ud(r,B,b);break;default:throw Error(t(161))}}catch(z){Kt(r,r.return,z)}r.flags&=-3}s&4096&&(r.flags&=-4097)}function sT(r,s,l){Ge=r,G0(r)}function G0(r,s,l){for(var f=(r.mode&1)!==0;Ge!==null;){var m=Ge,y=m.child;if(m.tag===22&&f){var b=m.memoizedState!==null||ou;if(!b){var B=m.alternate,z=B!==null&&B.memoizedState!==null||An;B=ou;var ce=An;if(ou=b,(An=z)&&!ce)for(Ge=m;Ge!==null;)b=Ge,z=b.child,b.tag===22&&b.memoizedState!==null?X0(m):z!==null?(z.return=b,Ge=z):X0(m);for(;y!==null;)Ge=y,G0(y),y=y.sibling;Ge=m,ou=B,An=ce}W0(r)}else(m.subtreeFlags&8772)!==0&&y!==null?(y.return=m,Ge=y):W0(r)}}function W0(r){for(;Ge!==null;){var s=Ge;if((s.flags&8772)!==0){var l=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:An||au(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!An)if(l===null)f.componentDidMount();else{var m=s.elementType===s.type?l.memoizedProps:Ai(s.type,l.memoizedProps);f.componentDidUpdate(m,l.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var y=s.updateQueue;y!==null&&jg(s,y,f);break;case 3:var b=s.updateQueue;if(b!==null){if(l=null,s.child!==null)switch(s.child.tag){case 5:l=s.child.stateNode;break;case 1:l=s.child.stateNode}jg(s,b,l)}break;case 5:var B=s.stateNode;if(l===null&&s.flags&4){l=B;var z=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&l.focus();break;case"img":z.src&&(l.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var ce=s.alternate;if(ce!==null){var xe=ce.memoizedState;if(xe!==null){var ye=xe.dehydrated;ye!==null&&ra(ye)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}An||s.flags&512&&ld(s)}catch(_e){Kt(s,s.return,_e)}}if(s===r){Ge=null;break}if(l=s.sibling,l!==null){l.return=s.return,Ge=l;break}Ge=s.return}}function j0(r){for(;Ge!==null;){var s=Ge;if(s===r){Ge=null;break}var l=s.sibling;if(l!==null){l.return=s.return,Ge=l;break}Ge=s.return}}function X0(r){for(;Ge!==null;){var s=Ge;try{switch(s.tag){case 0:case 11:case 15:var l=s.return;try{au(4,s)}catch(z){Kt(s,l,z)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var m=s.return;try{f.componentDidMount()}catch(z){Kt(s,m,z)}}var y=s.return;try{ld(s)}catch(z){Kt(s,y,z)}break;case 5:var b=s.return;try{ld(s)}catch(z){Kt(s,b,z)}}}catch(z){Kt(s,s.return,z)}if(s===r){Ge=null;break}var B=s.sibling;if(B!==null){B.return=s.return,Ge=B;break}Ge=s.return}}var oT=Math.ceil,lu=C.ReactCurrentDispatcher,fd=C.ReactCurrentOwner,hi=C.ReactCurrentBatchConfig,bt=0,mn=null,sn=null,xn=0,ti=0,mo=Or(0),cn=0,ba=null,xs=0,uu=0,dd=0,Ca=null,Gn=null,hd=0,go=1/0,vr=null,cu=!1,pd=null,Gr=null,fu=!1,Wr=null,du=0,Ra=0,md=null,hu=-1,pu=0;function Nn(){return(bt&6)!==0?R():hu!==-1?hu:hu=R()}function jr(r){return(r.mode&1)===0?1:(bt&2)!==0&&xn!==0?xn&-xn:GE.transition!==null?(pu===0&&(pu=kn()),pu):(r=ut,r!==0||(r=window.event,r=r===void 0?16:Ym(r.type)),r)}function Ri(r,s,l,f){if(50<Ra)throw Ra=0,md=null,Error(t(185));Zn(r,l,f),((bt&2)===0||r!==mn)&&(r===mn&&((bt&2)===0&&(uu|=l),cn===4&&Xr(r,xn)),Wn(r,f),l===1&&bt===0&&(s.mode&1)===0&&(go=R()+500,Hl&&Br()))}function Wn(r,s){var l=r.callbackNode;Dn(r,s);var f=Qt(r,r===mn?xn:0);if(f===0)l!==null&&El(l),r.callbackNode=null,r.callbackPriority=0;else if(s=f&-f,r.callbackPriority!==s){if(l!=null&&El(l),s===1)r.tag===0?HE(Y0.bind(null,r)):Ng(Y0.bind(null,r)),kE(function(){(bt&6)===0&&Br()}),l=null;else{switch(Ei(f)){case 1:l=fe;break;case 4:l=se;break;case 16:l=ie;break;case 536870912:l=Be;break;default:l=ie}l=nv(l,q0.bind(null,r))}r.callbackPriority=s,r.callbackNode=l}}function q0(r,s){if(hu=-1,pu=0,(bt&6)!==0)throw Error(t(327));var l=r.callbackNode;if(vo()&&r.callbackNode!==l)return null;var f=Qt(r,r===mn?xn:0);if(f===0)return null;if((f&30)!==0||(f&r.expiredLanes)!==0||s)s=mu(r,f);else{s=f;var m=bt;bt|=2;var y=K0();(mn!==r||xn!==s)&&(vr=null,go=R()+500,Ss(r,s));do try{uT();break}catch(B){$0(r,B)}while(!0);Nf(),lu.current=y,bt=m,sn!==null?s=0:(mn=null,xn=0,s=cn)}if(s!==0){if(s===2&&(m=Mt(r),m!==0&&(f=m,s=gd(r,m))),s===1)throw l=ba,Ss(r,0),Xr(r,f),Wn(r,R()),l;if(s===6)Xr(r,f);else{if(m=r.current.alternate,(f&30)===0&&!aT(m)&&(s=mu(r,f),s===2&&(y=Mt(r),y!==0&&(f=y,s=gd(r,y))),s===1))throw l=ba,Ss(r,0),Xr(r,f),Wn(r,R()),l;switch(r.finishedWork=m,r.finishedLanes=f,s){case 0:case 1:throw Error(t(345));case 2:Ms(r,Gn,vr);break;case 3:if(Xr(r,f),(f&130023424)===f&&(s=hd+500-R(),10<s)){if(Qt(r,0)!==0)break;if(m=r.suspendedLanes,(m&f)!==f){Nn(),r.pingedLanes|=r.suspendedLanes&m;break}r.timeoutHandle=Mf(Ms.bind(null,r,Gn,vr),s);break}Ms(r,Gn,vr);break;case 4:if(Xr(r,f),(f&4194240)===f)break;for(s=r.eventTimes,m=-1;0<f;){var b=31-it(f);y=1<<b,b=s[b],b>m&&(m=b),f&=~y}if(f=m,f=R()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*oT(f/1960))-f,10<f){r.timeoutHandle=Mf(Ms.bind(null,r,Gn,vr),f);break}Ms(r,Gn,vr);break;case 5:Ms(r,Gn,vr);break;default:throw Error(t(329))}}}return Wn(r,R()),r.callbackNode===l?q0.bind(null,r):null}function gd(r,s){var l=Ca;return r.current.memoizedState.isDehydrated&&(Ss(r,s).flags|=256),r=mu(r,s),r!==2&&(s=Gn,Gn=l,s!==null&&vd(s)),r}function vd(r){Gn===null?Gn=r:Gn.push.apply(Gn,r)}function aT(r){for(var s=r;;){if(s.flags&16384){var l=s.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var f=0;f<l.length;f++){var m=l[f],y=m.getSnapshot;m=m.value;try{if(!Ti(y(),m))return!1}catch{return!1}}}if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;else{if(s===r)break;for(;s.sibling===null;){if(s.return===null||s.return===r)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Xr(r,s){for(s&=~dd,s&=~uu,r.suspendedLanes|=s,r.pingedLanes&=~s,r=r.expirationTimes;0<s;){var l=31-it(s),f=1<<l;r[l]=-1,s&=~f}}function Y0(r){if((bt&6)!==0)throw Error(t(327));vo();var s=Qt(r,0);if((s&1)===0)return Wn(r,R()),null;var l=mu(r,s);if(r.tag!==0&&l===2){var f=Mt(r);f!==0&&(s=f,l=gd(r,f))}if(l===1)throw l=ba,Ss(r,0),Xr(r,s),Wn(r,R()),l;if(l===6)throw Error(t(345));return r.finishedWork=r.current.alternate,r.finishedLanes=s,Ms(r,Gn,vr),Wn(r,R()),null}function _d(r,s){var l=bt;bt|=1;try{return r(s)}finally{bt=l,bt===0&&(go=R()+500,Hl&&Br())}}function ys(r){Wr!==null&&Wr.tag===0&&(bt&6)===0&&vo();var s=bt;bt|=1;var l=hi.transition,f=ut;try{if(hi.transition=null,ut=1,r)return r()}finally{ut=f,hi.transition=l,bt=s,(bt&6)===0&&Br()}}function xd(){ti=mo.current,Wt(mo)}function Ss(r,s){r.finishedWork=null,r.finishedLanes=0;var l=r.timeoutHandle;if(l!==-1&&(r.timeoutHandle=-1,OE(l)),sn!==null)for(l=sn.return;l!==null;){var f=l;switch(Cf(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&Vl();break;case 3:fo(),Wt(Vn),Wt(En),zf();break;case 5:Bf(f);break;case 4:fo();break;case 13:Wt(Yt);break;case 19:Wt(Yt);break;case 10:If(f.type._context);break;case 22:case 23:xd()}l=l.return}if(mn=r,sn=r=qr(r.current,null),xn=ti=s,cn=0,ba=null,dd=uu=xs=0,Gn=Ca=null,gs!==null){for(s=0;s<gs.length;s++)if(l=gs[s],f=l.interleaved,f!==null){l.interleaved=null;var m=f.next,y=l.pending;if(y!==null){var b=y.next;y.next=m,f.next=b}l.pending=f}gs=null}return r}function $0(r,s){do{var l=sn;try{if(Nf(),Jl.current=nu,Ql){for(var f=$t.memoizedState;f!==null;){var m=f.queue;m!==null&&(m.pending=null),f=f.next}Ql=!1}if(_s=0,pn=un=$t=null,Sa=!1,Ma=0,fd.current=null,l===null||l.return===null){cn=1,ba=s,sn=null;break}e:{var y=r,b=l.return,B=l,z=s;if(s=xn,B.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var ce=z,xe=B,ye=xe.tag;if((xe.mode&1)===0&&(ye===0||ye===11||ye===15)){var _e=xe.alternate;_e?(xe.updateQueue=_e.updateQueue,xe.memoizedState=_e.memoizedState,xe.lanes=_e.lanes):(xe.updateQueue=null,xe.memoizedState=null)}var Oe=y0(b);if(Oe!==null){Oe.flags&=-257,S0(Oe,b,B,y,s),Oe.mode&1&&x0(y,ce,s),s=Oe,z=ce;var qe=s.updateQueue;if(qe===null){var Ze=new Set;Ze.add(z),s.updateQueue=Ze}else qe.add(z);break e}else{if((s&1)===0){x0(y,ce,s),yd();break e}z=Error(t(426))}}else if(Xt&&B.mode&1){var tn=y0(b);if(tn!==null){(tn.flags&65536)===0&&(tn.flags|=256),S0(tn,b,B,y,s),Df(ho(z,B));break e}}y=z=ho(z,B),cn!==4&&(cn=2),Ca===null?Ca=[y]:Ca.push(y),y=b;do{switch(y.tag){case 3:y.flags|=65536,s&=-s,y.lanes|=s;var te=v0(y,z,s);Wg(y,te);break e;case 1:B=z;var j=y.type,re=y.stateNode;if((y.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(Gr===null||!Gr.has(re)))){y.flags|=65536,s&=-s,y.lanes|=s;var we=_0(y,B,s);Wg(y,we);break e}}y=y.return}while(y!==null)}J0(l)}catch(Qe){s=Qe,sn===l&&l!==null&&(sn=l=l.return);continue}break}while(!0)}function K0(){var r=lu.current;return lu.current=nu,r===null?nu:r}function yd(){(cn===0||cn===3||cn===2)&&(cn=4),mn===null||(xs&268435455)===0&&(uu&268435455)===0||Xr(mn,xn)}function mu(r,s){var l=bt;bt|=2;var f=K0();(mn!==r||xn!==s)&&(vr=null,Ss(r,s));do try{lT();break}catch(m){$0(r,m)}while(!0);if(Nf(),bt=l,lu.current=f,sn!==null)throw Error(t(261));return mn=null,xn=0,cn}function lT(){for(;sn!==null;)Z0(sn)}function uT(){for(;sn!==null&&!Kc();)Z0(sn)}function Z0(r){var s=tv(r.alternate,r,ti);r.memoizedProps=r.pendingProps,s===null?J0(r):sn=s,fd.current=null}function J0(r){var s=r;do{var l=s.alternate;if(r=s.return,(s.flags&32768)===0){if(l=tT(l,s,ti),l!==null){sn=l;return}}else{if(l=nT(l,s),l!==null){l.flags&=32767,sn=l;return}if(r!==null)r.flags|=32768,r.subtreeFlags=0,r.deletions=null;else{cn=6,sn=null;return}}if(s=s.sibling,s!==null){sn=s;return}sn=s=r}while(s!==null);cn===0&&(cn=5)}function Ms(r,s,l){var f=ut,m=hi.transition;try{hi.transition=null,ut=1,cT(r,s,l,f)}finally{hi.transition=m,ut=f}return null}function cT(r,s,l,f){do vo();while(Wr!==null);if((bt&6)!==0)throw Error(t(327));l=r.finishedWork;var m=r.finishedLanes;if(l===null)return null;if(r.finishedWork=null,r.finishedLanes=0,l===r.current)throw Error(t(177));r.callbackNode=null,r.callbackPriority=0;var y=l.lanes|l.childLanes;if(Rr(r,y),r===mn&&(sn=mn=null,xn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||fu||(fu=!0,nv(ie,function(){return vo(),null})),y=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||y){y=hi.transition,hi.transition=null;var b=ut;ut=1;var B=bt;bt|=4,fd.current=null,rT(r,l),H0(l,r),PE(yf),Al=!!xf,yf=xf=null,r.current=l,sT(l),Zc(),bt=B,ut=b,hi.transition=y}else r.current=l;if(fu&&(fu=!1,Wr=r,du=m),y=r.pendingLanes,y===0&&(Gr=null),et(l.stateNode),Wn(r,R()),s!==null)for(f=r.onRecoverableError,l=0;l<s.length;l++)m=s[l],f(m.value,{componentStack:m.stack,digest:m.digest});if(cu)throw cu=!1,r=pd,pd=null,r;return(du&1)!==0&&r.tag!==0&&vo(),y=r.pendingLanes,(y&1)!==0?r===md?Ra++:(Ra=0,md=r):Ra=0,Br(),null}function vo(){if(Wr!==null){var r=Ei(du),s=hi.transition,l=ut;try{if(hi.transition=null,ut=16>r?16:r,Wr===null)var f=!1;else{if(r=Wr,Wr=null,du=0,(bt&6)!==0)throw Error(t(331));var m=bt;for(bt|=4,Ge=r.current;Ge!==null;){var y=Ge,b=y.child;if((Ge.flags&16)!==0){var B=y.deletions;if(B!==null){for(var z=0;z<B.length;z++){var ce=B[z];for(Ge=ce;Ge!==null;){var xe=Ge;switch(xe.tag){case 0:case 11:case 15:Aa(8,xe,y)}var ye=xe.child;if(ye!==null)ye.return=xe,Ge=ye;else for(;Ge!==null;){xe=Ge;var _e=xe.sibling,Oe=xe.return;if(O0(xe),xe===ce){Ge=null;break}if(_e!==null){_e.return=Oe,Ge=_e;break}Ge=Oe}}}var qe=y.alternate;if(qe!==null){var Ze=qe.child;if(Ze!==null){qe.child=null;do{var tn=Ze.sibling;Ze.sibling=null,Ze=tn}while(Ze!==null)}}Ge=y}}if((y.subtreeFlags&2064)!==0&&b!==null)b.return=y,Ge=b;else e:for(;Ge!==null;){if(y=Ge,(y.flags&2048)!==0)switch(y.tag){case 0:case 11:case 15:Aa(9,y,y.return)}var te=y.sibling;if(te!==null){te.return=y.return,Ge=te;break e}Ge=y.return}}var j=r.current;for(Ge=j;Ge!==null;){b=Ge;var re=b.child;if((b.subtreeFlags&2064)!==0&&re!==null)re.return=b,Ge=re;else e:for(b=j;Ge!==null;){if(B=Ge,(B.flags&2048)!==0)try{switch(B.tag){case 0:case 11:case 15:au(9,B)}}catch(Qe){Kt(B,B.return,Qe)}if(B===b){Ge=null;break e}var we=B.sibling;if(we!==null){we.return=B.return,Ge=we;break e}Ge=B.return}}if(bt=m,Br(),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(Pe,r)}catch{}f=!0}return f}finally{ut=l,hi.transition=s}}return!1}function Q0(r,s,l){s=ho(l,s),s=v0(r,s,1),r=zr(r,s,1),s=Nn(),r!==null&&(Zn(r,1,s),Wn(r,s))}function Kt(r,s,l){if(r.tag===3)Q0(r,r,l);else for(;s!==null;){if(s.tag===3){Q0(s,r,l);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Gr===null||!Gr.has(f))){r=ho(l,r),r=_0(s,r,1),s=zr(s,r,1),r=Nn(),s!==null&&(Zn(s,1,r),Wn(s,r));break}}s=s.return}}function fT(r,s,l){var f=r.pingCache;f!==null&&f.delete(s),s=Nn(),r.pingedLanes|=r.suspendedLanes&l,mn===r&&(xn&l)===l&&(cn===4||cn===3&&(xn&130023424)===xn&&500>R()-hd?Ss(r,0):dd|=l),Wn(r,s)}function ev(r,s){s===0&&((r.mode&1)===0?s=1:(s=Vt,Vt<<=1,(Vt&130023424)===0&&(Vt=4194304)));var l=Nn();r=pr(r,s),r!==null&&(Zn(r,s,l),Wn(r,l))}function dT(r){var s=r.memoizedState,l=0;s!==null&&(l=s.retryLane),ev(r,l)}function hT(r,s){var l=0;switch(r.tag){case 13:var f=r.stateNode,m=r.memoizedState;m!==null&&(l=m.retryLane);break;case 19:f=r.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(s),ev(r,l)}var tv;tv=function(r,s,l){if(r!==null)if(r.memoizedProps!==s.pendingProps||Vn.current)Hn=!0;else{if((r.lanes&l)===0&&(s.flags&128)===0)return Hn=!1,eT(r,s,l);Hn=(r.flags&131072)!==0}else Hn=!1,Xt&&(s.flags&1048576)!==0&&Ig(s,Wl,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;su(r,s),r=s.pendingProps;var m=ro(s,En.current);co(s,l),m=Wf(null,s,f,r,m,l);var y=jf();return s.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,zn(f)?(y=!0,zl(s)):y=!1,s.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,Of(s),m.updater=iu,s.stateNode=m,m._reactInternals=s,Zf(s,f,r,l),s=td(null,s,f,!0,y,l)):(s.tag=0,Xt&&y&&bf(s),Ln(null,s,m,l),s=s.child),s;case 16:f=s.elementType;e:{switch(su(r,s),r=s.pendingProps,m=f._init,f=m(f._payload),s.type=f,m=s.tag=mT(f),r=Ai(f,r),m){case 0:s=ed(null,s,f,r,l);break e;case 1:s=b0(null,s,f,r,l);break e;case 11:s=M0(null,s,f,r,l);break e;case 14:s=E0(null,s,f,Ai(f.type,r),l);break e}throw Error(t(306,f,""))}return s;case 0:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:Ai(f,m),ed(r,s,f,m,l);case 1:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:Ai(f,m),b0(r,s,f,m,l);case 3:e:{if(C0(s),r===null)throw Error(t(387));f=s.pendingProps,y=s.memoizedState,m=y.element,Gg(r,s),Kl(s,f,null,l);var b=s.memoizedState;if(f=b.element,y.isDehydrated)if(y={element:f,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},s.updateQueue.baseState=y,s.memoizedState=y,s.flags&256){m=ho(Error(t(423)),s),s=R0(r,s,f,l,m);break e}else if(f!==m){m=ho(Error(t(424)),s),s=R0(r,s,f,l,m);break e}else for(ei=Fr(s.stateNode.containerInfo.firstChild),Qn=s,Xt=!0,wi=null,l=zg(s,null,f,l),s.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(ao(),f===m){s=gr(r,s,l);break e}Ln(r,s,f,l)}s=s.child}return s;case 5:return Xg(s),r===null&&Pf(s),f=s.type,m=s.pendingProps,y=r!==null?r.memoizedProps:null,b=m.children,Sf(f,m)?b=null:y!==null&&Sf(f,y)&&(s.flags|=32),A0(r,s),Ln(r,s,b,l),s.child;case 6:return r===null&&Pf(s),null;case 13:return P0(r,s,l);case 4:return kf(s,s.stateNode.containerInfo),f=s.pendingProps,r===null?s.child=lo(s,null,f,l):Ln(r,s,f,l),s.child;case 11:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:Ai(f,m),M0(r,s,f,m,l);case 7:return Ln(r,s,s.pendingProps,l),s.child;case 8:return Ln(r,s,s.pendingProps.children,l),s.child;case 12:return Ln(r,s,s.pendingProps.children,l),s.child;case 10:e:{if(f=s.type._context,m=s.pendingProps,y=s.memoizedProps,b=m.value,Ht(ql,f._currentValue),f._currentValue=b,y!==null)if(Ti(y.value,b)){if(y.children===m.children&&!Vn.current){s=gr(r,s,l);break e}}else for(y=s.child,y!==null&&(y.return=s);y!==null;){var B=y.dependencies;if(B!==null){b=y.child;for(var z=B.firstContext;z!==null;){if(z.context===f){if(y.tag===1){z=mr(-1,l&-l),z.tag=2;var ce=y.updateQueue;if(ce!==null){ce=ce.shared;var xe=ce.pending;xe===null?z.next=z:(z.next=xe.next,xe.next=z),ce.pending=z}}y.lanes|=l,z=y.alternate,z!==null&&(z.lanes|=l),Uf(y.return,l,s),B.lanes|=l;break}z=z.next}}else if(y.tag===10)b=y.type===s.type?null:y.child;else if(y.tag===18){if(b=y.return,b===null)throw Error(t(341));b.lanes|=l,B=b.alternate,B!==null&&(B.lanes|=l),Uf(b,l,s),b=y.sibling}else b=y.child;if(b!==null)b.return=y;else for(b=y;b!==null;){if(b===s){b=null;break}if(y=b.sibling,y!==null){y.return=b.return,b=y;break}b=b.return}y=b}Ln(r,s,m.children,l),s=s.child}return s;case 9:return m=s.type,f=s.pendingProps.children,co(s,l),m=fi(m),f=f(m),s.flags|=1,Ln(r,s,f,l),s.child;case 14:return f=s.type,m=Ai(f,s.pendingProps),m=Ai(f.type,m),E0(r,s,f,m,l);case 15:return T0(r,s,s.type,s.pendingProps,l);case 17:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:Ai(f,m),su(r,s),s.tag=1,zn(f)?(r=!0,zl(s)):r=!1,co(s,l),m0(s,f,m),Zf(s,f,m,l),td(null,s,f,!0,r,l);case 19:return L0(r,s,l);case 22:return w0(r,s,l)}throw Error(t(156,s.tag))};function nv(r,s){return Ml(r,s)}function pT(r,s,l,f){this.tag=r,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(r,s,l,f){return new pT(r,s,l,f)}function Sd(r){return r=r.prototype,!(!r||!r.isReactComponent)}function mT(r){if(typeof r=="function")return Sd(r)?1:0;if(r!=null){if(r=r.$$typeof,r===$)return 11;if(r===Q)return 14}return 2}function qr(r,s){var l=r.alternate;return l===null?(l=pi(r.tag,s,r.key,r.mode),l.elementType=r.elementType,l.type=r.type,l.stateNode=r.stateNode,l.alternate=r,r.alternate=l):(l.pendingProps=s,l.type=r.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=r.flags&14680064,l.childLanes=r.childLanes,l.lanes=r.lanes,l.child=r.child,l.memoizedProps=r.memoizedProps,l.memoizedState=r.memoizedState,l.updateQueue=r.updateQueue,s=r.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},l.sibling=r.sibling,l.index=r.index,l.ref=r.ref,l}function gu(r,s,l,f,m,y){var b=2;if(f=r,typeof r=="function")Sd(r)&&(b=1);else if(typeof r=="string")b=5;else e:switch(r){case F:return Es(l.children,m,y,s);case w:b=8,m|=8;break;case D:return r=pi(12,l,s,m|2),r.elementType=D,r.lanes=y,r;case Z:return r=pi(13,l,s,m),r.elementType=Z,r.lanes=y,r;case ee:return r=pi(19,l,s,m),r.elementType=ee,r.lanes=y,r;case q:return vu(l,m,y,s);default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case W:b=10;break e;case O:b=9;break e;case $:b=11;break e;case Q:b=14;break e;case X:b=16,f=null;break e}throw Error(t(130,r==null?r:typeof r,""))}return s=pi(b,l,s,m),s.elementType=r,s.type=f,s.lanes=y,s}function Es(r,s,l,f){return r=pi(7,r,f,s),r.lanes=l,r}function vu(r,s,l,f){return r=pi(22,r,f,s),r.elementType=q,r.lanes=l,r.stateNode={isHidden:!1},r}function Md(r,s,l){return r=pi(6,r,null,s),r.lanes=l,r}function Ed(r,s,l){return s=pi(4,r.children!==null?r.children:[],r.key,s),s.lanes=l,s.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},s}function gT(r,s,l,f,m){this.tag=s,this.containerInfo=r,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Bn(0),this.expirationTimes=Bn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bn(0),this.identifierPrefix=f,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Td(r,s,l,f,m,y,b,B,z){return r=new gT(r,s,l,B,z),s===1?(s=1,y===!0&&(s|=8)):s=0,y=pi(3,null,null,s),r.current=y,y.stateNode=r,y.memoizedState={element:f,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Of(y),r}function vT(r,s,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:f==null?null:""+f,children:r,containerInfo:s,implementation:l}}function iv(r){if(!r)return kr;r=r._reactInternals;e:{if(Wi(r)!==r||r.tag!==1)throw Error(t(170));var s=r;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(zn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(r.tag===1){var l=r.type;if(zn(l))return Dg(r,l,s)}return s}function rv(r,s,l,f,m,y,b,B,z){return r=Td(l,f,!0,r,m,y,b,B,z),r.context=iv(null),l=r.current,f=Nn(),m=jr(l),y=mr(f,m),y.callback=s??null,zr(l,y,m),r.current.lanes=m,Zn(r,m,f),Wn(r,f),r}function _u(r,s,l,f){var m=s.current,y=Nn(),b=jr(m);return l=iv(l),s.context===null?s.context=l:s.pendingContext=l,s=mr(y,b),s.payload={element:r},f=f===void 0?null:f,f!==null&&(s.callback=f),r=zr(m,s,b),r!==null&&(Ri(r,m,b,y),$l(r,m,b)),b}function xu(r){if(r=r.current,!r.child)return null;switch(r.child.tag){case 5:return r.child.stateNode;default:return r.child.stateNode}}function sv(r,s){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var l=r.retryLane;r.retryLane=l!==0&&l<s?l:s}}function wd(r,s){sv(r,s),(r=r.alternate)&&sv(r,s)}function _T(){return null}var ov=typeof reportError=="function"?reportError:function(r){console.error(r)};function Ad(r){this._internalRoot=r}yu.prototype.render=Ad.prototype.render=function(r){var s=this._internalRoot;if(s===null)throw Error(t(409));_u(r,s,null,null)},yu.prototype.unmount=Ad.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var s=r.containerInfo;ys(function(){_u(null,r,null,null)}),s[cr]=null}};function yu(r){this._internalRoot=r}yu.prototype.unstable_scheduleHydration=function(r){if(r){var s=Qo();r={blockedOn:null,target:r,priority:s};for(var l=0;l<Nr.length&&s!==0&&s<Nr[l].priority;l++);Nr.splice(l,0,r),l===0&&Xm(r)}};function bd(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function Su(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11&&(r.nodeType!==8||r.nodeValue!==" react-mount-point-unstable "))}function av(){}function xT(r,s,l,f,m){if(m){if(typeof f=="function"){var y=f;f=function(){var ce=xu(b);y.call(ce)}}var b=rv(s,f,r,0,null,!1,!1,"",av);return r._reactRootContainer=b,r[cr]=b.current,ha(r.nodeType===8?r.parentNode:r),ys(),b}for(;m=r.lastChild;)r.removeChild(m);if(typeof f=="function"){var B=f;f=function(){var ce=xu(z);B.call(ce)}}var z=Td(r,0,!1,null,null,!1,!1,"",av);return r._reactRootContainer=z,r[cr]=z.current,ha(r.nodeType===8?r.parentNode:r),ys(function(){_u(s,z,l,f)}),z}function Mu(r,s,l,f,m){var y=l._reactRootContainer;if(y){var b=y;if(typeof m=="function"){var B=m;m=function(){var z=xu(b);B.call(z)}}_u(s,b,r,m)}else b=xT(l,s,r,m,f);return xu(b)}en=function(r){switch(r.tag){case 3:var s=r.stateNode;if(s.current.memoizedState.isDehydrated){var l=wt(s.pendingLanes);l!==0&&(Lt(s,l|1),Wn(s,R()),(bt&6)===0&&(go=R()+500,Br()))}break;case 13:ys(function(){var f=pr(r,1);if(f!==null){var m=Nn();Ri(f,r,1,m)}}),wd(r,1)}},li=function(r){if(r.tag===13){var s=pr(r,134217728);if(s!==null){var l=Nn();Ri(s,r,134217728,l)}wd(r,134217728)}},ur=function(r){if(r.tag===13){var s=jr(r),l=pr(r,s);if(l!==null){var f=Nn();Ri(l,r,s,f)}wd(r,s)}},Qo=function(){return ut},Wm=function(r,s){var l=ut;try{return ut=r,s()}finally{ut=l}},Re=function(r,s,l){switch(s){case"input":if(kt(r,l),s=l.name,l.type==="radio"&&s!=null){for(l=r;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<l.length;s++){var f=l[s];if(f!==r&&f.form===r.form){var m=Bl(f);if(!m)throw Error(t(90));qt(f),kt(f,m)}}}break;case"textarea":E(r,l);break;case"select":s=l.value,s!=null&&St(r,!!l.multiple,s,!1)}},lt=_d,Ut=ys;var yT={usingClientEntryPoint:!1,Events:[ga,no,Bl,me,Xe,_d]},Pa={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ST={bundleType:Pa.bundleType,version:Pa.version,rendererPackageName:Pa.rendererPackageName,rendererConfig:Pa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(r){return r=yl(r),r===null?null:r.stateNode},findFiberByHostInstance:Pa.findFiberByHostInstance||_T,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Eu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Eu.isDisabled&&Eu.supportsFiber)try{Pe=Eu.inject(ST),Fe=Eu}catch{}}return jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yT,jn.createPortal=function(r,s){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!bd(s))throw Error(t(200));return vT(r,s,null,l)},jn.createRoot=function(r,s){if(!bd(r))throw Error(t(299));var l=!1,f="",m=ov;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(m=s.onRecoverableError)),s=Td(r,1,!1,null,null,l,!1,f,m),r[cr]=s.current,ha(r.nodeType===8?r.parentNode:r),new Ad(s)},jn.findDOMNode=function(r){if(r==null)return null;if(r.nodeType===1)return r;var s=r._reactInternals;if(s===void 0)throw typeof r.render=="function"?Error(t(188)):(r=Object.keys(r).join(","),Error(t(268,r)));return r=yl(s),r=r===null?null:r.stateNode,r},jn.flushSync=function(r){return ys(r)},jn.hydrate=function(r,s,l){if(!Su(s))throw Error(t(200));return Mu(null,r,s,!0,l)},jn.hydrateRoot=function(r,s,l){if(!bd(r))throw Error(t(405));var f=l!=null&&l.hydratedSources||null,m=!1,y="",b=ov;if(l!=null&&(l.unstable_strictMode===!0&&(m=!0),l.identifierPrefix!==void 0&&(y=l.identifierPrefix),l.onRecoverableError!==void 0&&(b=l.onRecoverableError)),s=rv(s,null,r,1,l??null,m,!1,y,b),r[cr]=s.current,ha(r),f)for(r=0;r<f.length;r++)l=f[r],m=l._getVersion,m=m(l._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[l,m]:s.mutableSourceEagerHydrationData.push(l,m);return new yu(s)},jn.render=function(r,s,l){if(!Su(s))throw Error(t(200));return Mu(null,r,s,!1,l)},jn.unmountComponentAtNode=function(r){if(!Su(r))throw Error(t(40));return r._reactRootContainer?(ys(function(){Mu(null,null,r,!1,function(){r._reactRootContainer=null,r[cr]=null})}),!0):!1},jn.unstable_batchedUpdates=_d,jn.unstable_renderSubtreeIntoContainer=function(r,s,l,f){if(!Su(l))throw Error(t(200));if(r==null||r._reactInternals===void 0)throw Error(t(38));return Mu(r,s,l,!1,f)},jn.version="18.3.1-next-f1338f8080-20240426",jn}var mv;function PT(){if(mv)return Pd.exports;mv=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),Pd.exports=RT(),Pd.exports}var gv;function DT(){if(gv)return Tu;gv=1;var n=PT();return Tu.createRoot=n.createRoot,Tu.hydrateRoot=n.hydrateRoot,Tu}var LT=DT();const NT=Kx(LT);function Zx(n,e){return function(){return n.apply(e,arguments)}}const{toString:IT}=Object.prototype,{getPrototypeOf:tm}=Object,{iterator:Uc,toStringTag:Jx}=Symbol,Fc=(n=>e=>{const t=IT.call(e);return n[t]||(n[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),Hi=n=>(n=n.toLowerCase(),e=>Fc(e)===n),Oc=n=>e=>typeof e===n,{isArray:jo}=Array,ko=Oc("undefined");function rl(n){return n!==null&&!ko(n)&&n.constructor!==null&&!ko(n.constructor)&&qn(n.constructor.isBuffer)&&n.constructor.isBuffer(n)}const Qx=Hi("ArrayBuffer");function UT(n){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(n):e=n&&n.buffer&&Qx(n.buffer),e}const FT=Oc("string"),qn=Oc("function"),ey=Oc("number"),sl=n=>n!==null&&typeof n=="object",OT=n=>n===!0||n===!1,nc=n=>{if(Fc(n)!=="object")return!1;const e=tm(n);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Jx in n)&&!(Uc in n)},kT=n=>{if(!sl(n)||rl(n))return!1;try{return Object.keys(n).length===0&&Object.getPrototypeOf(n)===Object.prototype}catch{return!1}},BT=Hi("Date"),VT=Hi("File"),zT=n=>!!(n&&typeof n.uri<"u"),HT=n=>n&&typeof n.getParts<"u",GT=Hi("Blob"),WT=Hi("FileList"),jT=n=>sl(n)&&qn(n.pipe);function XT(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const vv=XT(),_v=typeof vv.FormData<"u"?vv.FormData:void 0,qT=n=>{let e;return n&&(_v&&n instanceof _v||qn(n.append)&&((e=Fc(n))==="formdata"||e==="object"&&qn(n.toString)&&n.toString()==="[object FormData]"))},YT=Hi("URLSearchParams"),[$T,KT,ZT,JT]=["ReadableStream","Request","Response","Headers"].map(Hi),QT=n=>n.trim?n.trim():n.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function ol(n,e,{allOwnKeys:t=!1}={}){if(n===null||typeof n>"u")return;let i,o;if(typeof n!="object"&&(n=[n]),jo(n))for(i=0,o=n.length;i<o;i++)e.call(null,n[i],i,n);else{if(rl(n))return;const a=t?Object.getOwnPropertyNames(n):Object.keys(n),u=a.length;let c;for(i=0;i<u;i++)c=a[i],e.call(null,n[c],c,n)}}function ty(n,e){if(rl(n))return null;e=e.toLowerCase();const t=Object.keys(n);let i=t.length,o;for(;i-- >0;)if(o=t[i],e===o.toLowerCase())return o;return null}const Us=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,ny=n=>!ko(n)&&n!==Us;function Nh(){const{caseless:n,skipUndefined:e}=ny(this)&&this||{},t={},i=(o,a)=>{if(a==="__proto__"||a==="constructor"||a==="prototype")return;const u=n&&ty(t,a)||a;nc(t[u])&&nc(o)?t[u]=Nh(t[u],o):nc(o)?t[u]=Nh({},o):jo(o)?t[u]=o.slice():(!e||!ko(o))&&(t[u]=o)};for(let o=0,a=arguments.length;o<a;o++)arguments[o]&&ol(arguments[o],i);return t}const ew=(n,e,t,{allOwnKeys:i}={})=>(ol(e,(o,a)=>{t&&qn(o)?Object.defineProperty(n,a,{value:Zx(o,t),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(n,a,{value:o,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:i}),n),tw=n=>(n.charCodeAt(0)===65279&&(n=n.slice(1)),n),nw=(n,e,t,i)=>{n.prototype=Object.create(e.prototype,i),Object.defineProperty(n.prototype,"constructor",{value:n,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(n,"super",{value:e.prototype}),t&&Object.assign(n.prototype,t)},iw=(n,e,t,i)=>{let o,a,u;const c={};if(e=e||{},n==null)return e;do{for(o=Object.getOwnPropertyNames(n),a=o.length;a-- >0;)u=o[a],(!i||i(u,n,e))&&!c[u]&&(e[u]=n[u],c[u]=!0);n=t!==!1&&tm(n)}while(n&&(!t||t(n,e))&&n!==Object.prototype);return e},rw=(n,e,t)=>{n=String(n),(t===void 0||t>n.length)&&(t=n.length),t-=e.length;const i=n.indexOf(e,t);return i!==-1&&i===t},sw=n=>{if(!n)return null;if(jo(n))return n;let e=n.length;if(!ey(e))return null;const t=new Array(e);for(;e-- >0;)t[e]=n[e];return t},ow=(n=>e=>n&&e instanceof n)(typeof Uint8Array<"u"&&tm(Uint8Array)),aw=(n,e)=>{const i=(n&&n[Uc]).call(n);let o;for(;(o=i.next())&&!o.done;){const a=o.value;e.call(n,a[0],a[1])}},lw=(n,e)=>{let t;const i=[];for(;(t=n.exec(e))!==null;)i.push(t);return i},uw=Hi("HTMLFormElement"),cw=n=>n.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,i,o){return i.toUpperCase()+o}),xv=(({hasOwnProperty:n})=>(e,t)=>n.call(e,t))(Object.prototype),fw=Hi("RegExp"),iy=(n,e)=>{const t=Object.getOwnPropertyDescriptors(n),i={};ol(t,(o,a)=>{let u;(u=e(o,a,n))!==!1&&(i[a]=u||o)}),Object.defineProperties(n,i)},dw=n=>{iy(n,(e,t)=>{if(qn(n)&&["arguments","caller","callee"].indexOf(t)!==-1)return!1;const i=n[t];if(qn(i)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},hw=(n,e)=>{const t={},i=o=>{o.forEach(a=>{t[a]=!0})};return jo(n)?i(n):i(String(n).split(e)),t},pw=()=>{},mw=(n,e)=>n!=null&&Number.isFinite(n=+n)?n:e;function gw(n){return!!(n&&qn(n.append)&&n[Jx]==="FormData"&&n[Uc])}const vw=n=>{const e=new Array(10),t=(i,o)=>{if(sl(i)){if(e.indexOf(i)>=0)return;if(rl(i))return i;if(!("toJSON"in i)){e[o]=i;const a=jo(i)?[]:{};return ol(i,(u,c)=>{const d=t(u,o+1);!ko(d)&&(a[c]=d)}),e[o]=void 0,a}}return i};return t(n,0)},_w=Hi("AsyncFunction"),xw=n=>n&&(sl(n)||qn(n))&&qn(n.then)&&qn(n.catch),ry=((n,e)=>n?setImmediate:e?((t,i)=>(Us.addEventListener("message",({source:o,data:a})=>{o===Us&&a===t&&i.length&&i.shift()()},!1),o=>{i.push(o),Us.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",qn(Us.postMessage)),yw=typeof queueMicrotask<"u"?queueMicrotask.bind(Us):typeof process<"u"&&process.nextTick||ry,Sw=n=>n!=null&&qn(n[Uc]),de={isArray:jo,isArrayBuffer:Qx,isBuffer:rl,isFormData:qT,isArrayBufferView:UT,isString:FT,isNumber:ey,isBoolean:OT,isObject:sl,isPlainObject:nc,isEmptyObject:kT,isReadableStream:$T,isRequest:KT,isResponse:ZT,isHeaders:JT,isUndefined:ko,isDate:BT,isFile:VT,isReactNativeBlob:zT,isReactNative:HT,isBlob:GT,isRegExp:fw,isFunction:qn,isStream:jT,isURLSearchParams:YT,isTypedArray:ow,isFileList:WT,forEach:ol,merge:Nh,extend:ew,trim:QT,stripBOM:tw,inherits:nw,toFlatObject:iw,kindOf:Fc,kindOfTest:Hi,endsWith:rw,toArray:sw,forEachEntry:aw,matchAll:lw,isHTMLForm:uw,hasOwnProperty:xv,hasOwnProp:xv,reduceDescriptors:iy,freezeMethods:dw,toObjectSet:hw,toCamelCase:cw,noop:pw,toFiniteNumber:mw,findKey:ty,global:Us,isContextDefined:ny,isSpecCompliantForm:gw,toJSONObject:vw,isAsyncFn:_w,isThenable:xw,setImmediate:ry,asap:yw,isIterable:Sw};let at=class sy extends Error{static from(e,t,i,o,a,u){const c=new sy(e.message,t||e.code,i,o,a);return c.cause=e,c.name=e.name,e.status!=null&&c.status==null&&(c.status=e.status),u&&Object.assign(c,u),c}constructor(e,t,i,o,a){super(e),Object.defineProperty(this,"message",{value:e,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,t&&(this.code=t),i&&(this.config=i),o&&(this.request=o),a&&(this.response=a,this.status=a.status)}toJSON(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:de.toJSONObject(this.config),code:this.code,status:this.status}}};at.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";at.ERR_BAD_OPTION="ERR_BAD_OPTION";at.ECONNABORTED="ECONNABORTED";at.ETIMEDOUT="ETIMEDOUT";at.ERR_NETWORK="ERR_NETWORK";at.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";at.ERR_DEPRECATED="ERR_DEPRECATED";at.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";at.ERR_BAD_REQUEST="ERR_BAD_REQUEST";at.ERR_CANCELED="ERR_CANCELED";at.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";at.ERR_INVALID_URL="ERR_INVALID_URL";const Mw=null;function Ih(n){return de.isPlainObject(n)||de.isArray(n)}function oy(n){return de.endsWith(n,"[]")?n.slice(0,-2):n}function Nd(n,e,t){return n?n.concat(e).map(function(o,a){return o=oy(o),!t&&a?"["+o+"]":o}).join(t?".":""):e}function Ew(n){return de.isArray(n)&&!n.some(Ih)}const Tw=de.toFlatObject(de,{},null,function(e){return/^is[A-Z]/.test(e)});function kc(n,e,t){if(!de.isObject(n))throw new TypeError("target must be an object");e=e||new FormData,t=de.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(T,_){return!de.isUndefined(_[T])});const i=t.metaTokens,o=t.visitor||p,a=t.dots,u=t.indexes,d=(t.Blob||typeof Blob<"u"&&Blob)&&de.isSpecCompliantForm(e);if(!de.isFunction(o))throw new TypeError("visitor must be a function");function h(S){if(S===null)return"";if(de.isDate(S))return S.toISOString();if(de.isBoolean(S))return S.toString();if(!d&&de.isBlob(S))throw new at("Blob is not supported. Use a Buffer instead.");return de.isArrayBuffer(S)||de.isTypedArray(S)?d&&typeof Blob=="function"?new Blob([S]):Buffer.from(S):S}function p(S,T,_){let M=S;if(de.isReactNative(e)&&de.isReactNativeBlob(S))return e.append(Nd(_,T,a),h(S)),!1;if(S&&!_&&typeof S=="object"){if(de.endsWith(T,"{}"))T=i?T:T.slice(0,-2),S=JSON.stringify(S);else if(de.isArray(S)&&Ew(S)||(de.isFileList(S)||de.endsWith(T,"[]"))&&(M=de.toArray(S)))return T=oy(T),M.forEach(function(P,C){!(de.isUndefined(P)||P===null)&&e.append(u===!0?Nd([T],C,a):u===null?T:T+"[]",h(P))}),!1}return Ih(S)?!0:(e.append(Nd(_,T,a),h(S)),!1)}const v=[],g=Object.assign(Tw,{defaultVisitor:p,convertValue:h,isVisitable:Ih});function x(S,T){if(!de.isUndefined(S)){if(v.indexOf(S)!==-1)throw Error("Circular reference detected in "+T.join("."));v.push(S),de.forEach(S,function(M,A){(!(de.isUndefined(M)||M===null)&&o.call(e,M,de.isString(A)?A.trim():A,T,g))===!0&&x(M,T?T.concat(A):[A])}),v.pop()}}if(!de.isObject(n))throw new TypeError("data must be an object");return x(n),e}function yv(n){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(n).replace(/[!'()~]|%20|%00/g,function(i){return e[i]})}function nm(n,e){this._pairs=[],n&&kc(n,this,e)}const ay=nm.prototype;ay.append=function(e,t){this._pairs.push([e,t])};ay.toString=function(e){const t=e?function(i){return e.call(this,i,yv)}:yv;return this._pairs.map(function(o){return t(o[0])+"="+t(o[1])},"").join("&")};function ww(n){return encodeURIComponent(n).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function ly(n,e,t){if(!e)return n;const i=t&&t.encode||ww,o=de.isFunction(t)?{serialize:t}:t,a=o&&o.serialize;let u;if(a?u=a(e,o):u=de.isURLSearchParams(e)?e.toString():new nm(e,o).toString(i),u){const c=n.indexOf("#");c!==-1&&(n=n.slice(0,c)),n+=(n.indexOf("?")===-1?"?":"&")+u}return n}class Sv{constructor(){this.handlers=[]}use(e,t,i){return this.handlers.push({fulfilled:e,rejected:t,synchronous:i?i.synchronous:!1,runWhen:i?i.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){de.forEach(this.handlers,function(i){i!==null&&e(i)})}}const im={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0},Aw=typeof URLSearchParams<"u"?URLSearchParams:nm,bw=typeof FormData<"u"?FormData:null,Cw=typeof Blob<"u"?Blob:null,Rw={isBrowser:!0,classes:{URLSearchParams:Aw,FormData:bw,Blob:Cw},protocols:["http","https","file","blob","url","data"]},rm=typeof window<"u"&&typeof document<"u",Uh=typeof navigator=="object"&&navigator||void 0,Pw=rm&&(!Uh||["ReactNative","NativeScript","NS"].indexOf(Uh.product)<0),Dw=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",Lw=rm&&window.location.href||"http://localhost",Nw=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:rm,hasStandardBrowserEnv:Pw,hasStandardBrowserWebWorkerEnv:Dw,navigator:Uh,origin:Lw},Symbol.toStringTag,{value:"Module"})),Rn={...Nw,...Rw};function Iw(n,e){return kc(n,new Rn.classes.URLSearchParams,{visitor:function(t,i,o,a){return Rn.isNode&&de.isBuffer(t)?(this.append(i,t.toString("base64")),!1):a.defaultVisitor.apply(this,arguments)},...e})}function Uw(n){return de.matchAll(/\w+|\[(\w*)]/g,n).map(e=>e[0]==="[]"?"":e[1]||e[0])}function Fw(n){const e={},t=Object.keys(n);let i;const o=t.length;let a;for(i=0;i<o;i++)a=t[i],e[a]=n[a];return e}function uy(n){function e(t,i,o,a){let u=t[a++];if(u==="__proto__")return!0;const c=Number.isFinite(+u),d=a>=t.length;return u=!u&&de.isArray(o)?o.length:u,d?(de.hasOwnProp(o,u)?o[u]=[o[u],i]:o[u]=i,!c):((!o[u]||!de.isObject(o[u]))&&(o[u]=[]),e(t,i,o[u],a)&&de.isArray(o[u])&&(o[u]=Fw(o[u])),!c)}if(de.isFormData(n)&&de.isFunction(n.entries)){const t={};return de.forEachEntry(n,(i,o)=>{e(Uw(i),o,t,0)}),t}return null}function Ow(n,e,t){if(de.isString(n))try{return(e||JSON.parse)(n),de.trim(n)}catch(i){if(i.name!=="SyntaxError")throw i}return(t||JSON.stringify)(n)}const al={transitional:im,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const i=t.getContentType()||"",o=i.indexOf("application/json")>-1,a=de.isObject(e);if(a&&de.isHTMLForm(e)&&(e=new FormData(e)),de.isFormData(e))return o?JSON.stringify(uy(e)):e;if(de.isArrayBuffer(e)||de.isBuffer(e)||de.isStream(e)||de.isFile(e)||de.isBlob(e)||de.isReadableStream(e))return e;if(de.isArrayBufferView(e))return e.buffer;if(de.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let c;if(a){if(i.indexOf("application/x-www-form-urlencoded")>-1)return Iw(e,this.formSerializer).toString();if((c=de.isFileList(e))||i.indexOf("multipart/form-data")>-1){const d=this.env&&this.env.FormData;return kc(c?{"files[]":e}:e,d&&new d,this.formSerializer)}}return a||o?(t.setContentType("application/json",!1),Ow(e)):e}],transformResponse:[function(e){const t=this.transitional||al.transitional,i=t&&t.forcedJSONParsing,o=this.responseType==="json";if(de.isResponse(e)||de.isReadableStream(e))return e;if(e&&de.isString(e)&&(i&&!this.responseType||o)){const u=!(t&&t.silentJSONParsing)&&o;try{return JSON.parse(e,this.parseReviver)}catch(c){if(u)throw c.name==="SyntaxError"?at.from(c,at.ERR_BAD_RESPONSE,this,null,this.response):c}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Rn.classes.FormData,Blob:Rn.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};de.forEach(["delete","get","head","post","put","patch"],n=>{al.headers[n]={}});const kw=de.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),Bw=n=>{const e={};let t,i,o;return n&&n.split(`
`).forEach(function(u){o=u.indexOf(":"),t=u.substring(0,o).trim().toLowerCase(),i=u.substring(o+1).trim(),!(!t||e[t]&&kw[t])&&(t==="set-cookie"?e[t]?e[t].push(i):e[t]=[i]:e[t]=e[t]?e[t]+", "+i:i)}),e},Mv=Symbol("internals");function La(n){return n&&String(n).trim().toLowerCase()}function ic(n){return n===!1||n==null?n:de.isArray(n)?n.map(ic):String(n)}function Vw(n){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let i;for(;i=t.exec(n);)e[i[1]]=i[2];return e}const zw=n=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(n.trim());function Id(n,e,t,i,o){if(de.isFunction(i))return i.call(this,e,t);if(o&&(e=t),!!de.isString(e)){if(de.isString(i))return e.indexOf(i)!==-1;if(de.isRegExp(i))return i.test(e)}}function Hw(n){return n.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,i)=>t.toUpperCase()+i)}function Gw(n,e){const t=de.toCamelCase(" "+e);["get","set","has"].forEach(i=>{Object.defineProperty(n,i+t,{value:function(o,a,u){return this[i].call(this,e,o,a,u)},configurable:!0})})}let Yn=class{constructor(e){e&&this.set(e)}set(e,t,i){const o=this;function a(c,d,h){const p=La(d);if(!p)throw new Error("header name must be a non-empty string");const v=de.findKey(o,p);(!v||o[v]===void 0||h===!0||h===void 0&&o[v]!==!1)&&(o[v||d]=ic(c))}const u=(c,d)=>de.forEach(c,(h,p)=>a(h,p,d));if(de.isPlainObject(e)||e instanceof this.constructor)u(e,t);else if(de.isString(e)&&(e=e.trim())&&!zw(e))u(Bw(e),t);else if(de.isObject(e)&&de.isIterable(e)){let c={},d,h;for(const p of e){if(!de.isArray(p))throw TypeError("Object iterator must return a key-value pair");c[h=p[0]]=(d=c[h])?de.isArray(d)?[...d,p[1]]:[d,p[1]]:p[1]}u(c,t)}else e!=null&&a(t,e,i);return this}get(e,t){if(e=La(e),e){const i=de.findKey(this,e);if(i){const o=this[i];if(!t)return o;if(t===!0)return Vw(o);if(de.isFunction(t))return t.call(this,o,i);if(de.isRegExp(t))return t.exec(o);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=La(e),e){const i=de.findKey(this,e);return!!(i&&this[i]!==void 0&&(!t||Id(this,this[i],i,t)))}return!1}delete(e,t){const i=this;let o=!1;function a(u){if(u=La(u),u){const c=de.findKey(i,u);c&&(!t||Id(i,i[c],c,t))&&(delete i[c],o=!0)}}return de.isArray(e)?e.forEach(a):a(e),o}clear(e){const t=Object.keys(this);let i=t.length,o=!1;for(;i--;){const a=t[i];(!e||Id(this,this[a],a,e,!0))&&(delete this[a],o=!0)}return o}normalize(e){const t=this,i={};return de.forEach(this,(o,a)=>{const u=de.findKey(i,a);if(u){t[u]=ic(o),delete t[a];return}const c=e?Hw(a):String(a).trim();c!==a&&delete t[a],t[c]=ic(o),i[c]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return de.forEach(this,(i,o)=>{i!=null&&i!==!1&&(t[o]=e&&de.isArray(i)?i.join(", "):i)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const i=new this(e);return t.forEach(o=>i.set(o)),i}static accessor(e){const i=(this[Mv]=this[Mv]={accessors:{}}).accessors,o=this.prototype;function a(u){const c=La(u);i[c]||(Gw(o,u),i[c]=!0)}return de.isArray(e)?e.forEach(a):a(e),this}};Yn.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);de.reduceDescriptors(Yn.prototype,({value:n},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>n,set(i){this[t]=i}}});de.freezeMethods(Yn);function Ud(n,e){const t=this||al,i=e||t,o=Yn.from(i.headers);let a=i.data;return de.forEach(n,function(c){a=c.call(t,a,o.normalize(),e?e.status:void 0)}),o.normalize(),a}function cy(n){return!!(n&&n.__CANCEL__)}let ll=class extends at{constructor(e,t,i){super(e??"canceled",at.ERR_CANCELED,t,i),this.name="CanceledError",this.__CANCEL__=!0}};function fy(n,e,t){const i=t.config.validateStatus;!t.status||!i||i(t.status)?n(t):e(new at("Request failed with status code "+t.status,[at.ERR_BAD_REQUEST,at.ERR_BAD_RESPONSE][Math.floor(t.status/100)-4],t.config,t.request,t))}function Ww(n){const e=/^([-+\w]{1,25})(:?\/\/|:)/.exec(n);return e&&e[1]||""}function jw(n,e){n=n||10;const t=new Array(n),i=new Array(n);let o=0,a=0,u;return e=e!==void 0?e:1e3,function(d){const h=Date.now(),p=i[a];u||(u=h),t[o]=d,i[o]=h;let v=a,g=0;for(;v!==o;)g+=t[v++],v=v%n;if(o=(o+1)%n,o===a&&(a=(a+1)%n),h-u<e)return;const x=p&&h-p;return x?Math.round(g*1e3/x):void 0}}function Xw(n,e){let t=0,i=1e3/e,o,a;const u=(h,p=Date.now())=>{t=p,o=null,a&&(clearTimeout(a),a=null),n(...h)};return[(...h)=>{const p=Date.now(),v=p-t;v>=i?u(h,p):(o=h,a||(a=setTimeout(()=>{a=null,u(o)},i-v)))},()=>o&&u(o)]}const _c=(n,e,t=3)=>{let i=0;const o=jw(50,250);return Xw(a=>{const u=a.loaded,c=a.lengthComputable?a.total:void 0,d=u-i,h=o(d),p=u<=c;i=u;const v={loaded:u,total:c,progress:c?u/c:void 0,bytes:d,rate:h||void 0,estimated:h&&c&&p?(c-u)/h:void 0,event:a,lengthComputable:c!=null,[e?"download":"upload"]:!0};n(v)},t)},Ev=(n,e)=>{const t=n!=null;return[i=>e[0]({lengthComputable:t,total:n,loaded:i}),e[1]]},Tv=n=>(...e)=>de.asap(()=>n(...e)),qw=Rn.hasStandardBrowserEnv?((n,e)=>t=>(t=new URL(t,Rn.origin),n.protocol===t.protocol&&n.host===t.host&&(e||n.port===t.port)))(new URL(Rn.origin),Rn.navigator&&/(msie|trident)/i.test(Rn.navigator.userAgent)):()=>!0,Yw=Rn.hasStandardBrowserEnv?{write(n,e,t,i,o,a,u){if(typeof document>"u")return;const c=[`${n}=${encodeURIComponent(e)}`];de.isNumber(t)&&c.push(`expires=${new Date(t).toUTCString()}`),de.isString(i)&&c.push(`path=${i}`),de.isString(o)&&c.push(`domain=${o}`),a===!0&&c.push("secure"),de.isString(u)&&c.push(`SameSite=${u}`),document.cookie=c.join("; ")},read(n){if(typeof document>"u")return null;const e=document.cookie.match(new RegExp("(?:^|; )"+n+"=([^;]*)"));return e?decodeURIComponent(e[1]):null},remove(n){this.write(n,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function $w(n){return typeof n!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(n)}function Kw(n,e){return e?n.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):n}function dy(n,e,t){let i=!$w(e);return n&&(i||t==!1)?Kw(n,e):e}const wv=n=>n instanceof Yn?{...n}:n;function Ws(n,e){e=e||{};const t={};function i(h,p,v,g){return de.isPlainObject(h)&&de.isPlainObject(p)?de.merge.call({caseless:g},h,p):de.isPlainObject(p)?de.merge({},p):de.isArray(p)?p.slice():p}function o(h,p,v,g){if(de.isUndefined(p)){if(!de.isUndefined(h))return i(void 0,h,v,g)}else return i(h,p,v,g)}function a(h,p){if(!de.isUndefined(p))return i(void 0,p)}function u(h,p){if(de.isUndefined(p)){if(!de.isUndefined(h))return i(void 0,h)}else return i(void 0,p)}function c(h,p,v){if(v in e)return i(h,p);if(v in n)return i(void 0,h)}const d={url:a,method:a,data:a,baseURL:u,transformRequest:u,transformResponse:u,paramsSerializer:u,timeout:u,timeoutMessage:u,withCredentials:u,withXSRFToken:u,adapter:u,responseType:u,xsrfCookieName:u,xsrfHeaderName:u,onUploadProgress:u,onDownloadProgress:u,decompress:u,maxContentLength:u,maxBodyLength:u,beforeRedirect:u,transport:u,httpAgent:u,httpsAgent:u,cancelToken:u,socketPath:u,responseEncoding:u,validateStatus:c,headers:(h,p,v)=>o(wv(h),wv(p),v,!0)};return de.forEach(Object.keys({...n,...e}),function(p){if(p==="__proto__"||p==="constructor"||p==="prototype")return;const v=de.hasOwnProp(d,p)?d[p]:o,g=v(n[p],e[p],p);de.isUndefined(g)&&v!==c||(t[p]=g)}),t}const hy=n=>{const e=Ws({},n);let{data:t,withXSRFToken:i,xsrfHeaderName:o,xsrfCookieName:a,headers:u,auth:c}=e;if(e.headers=u=Yn.from(u),e.url=ly(dy(e.baseURL,e.url,e.allowAbsoluteUrls),n.params,n.paramsSerializer),c&&u.set("Authorization","Basic "+btoa((c.username||"")+":"+(c.password?unescape(encodeURIComponent(c.password)):""))),de.isFormData(t)){if(Rn.hasStandardBrowserEnv||Rn.hasStandardBrowserWebWorkerEnv)u.setContentType(void 0);else if(de.isFunction(t.getHeaders)){const d=t.getHeaders(),h=["content-type","content-length"];Object.entries(d).forEach(([p,v])=>{h.includes(p.toLowerCase())&&u.set(p,v)})}}if(Rn.hasStandardBrowserEnv&&(i&&de.isFunction(i)&&(i=i(e)),i||i!==!1&&qw(e.url))){const d=o&&a&&Yw.read(a);d&&u.set(o,d)}return e},Zw=typeof XMLHttpRequest<"u",Jw=Zw&&function(n){return new Promise(function(t,i){const o=hy(n);let a=o.data;const u=Yn.from(o.headers).normalize();let{responseType:c,onUploadProgress:d,onDownloadProgress:h}=o,p,v,g,x,S;function T(){x&&x(),S&&S(),o.cancelToken&&o.cancelToken.unsubscribe(p),o.signal&&o.signal.removeEventListener("abort",p)}let _=new XMLHttpRequest;_.open(o.method.toUpperCase(),o.url,!0),_.timeout=o.timeout;function M(){if(!_)return;const P=Yn.from("getAllResponseHeaders"in _&&_.getAllResponseHeaders()),N={data:!c||c==="text"||c==="json"?_.responseText:_.response,status:_.status,statusText:_.statusText,headers:P,config:n,request:_};fy(function(F){t(F),T()},function(F){i(F),T()},N),_=null}"onloadend"in _?_.onloadend=M:_.onreadystatechange=function(){!_||_.readyState!==4||_.status===0&&!(_.responseURL&&_.responseURL.indexOf("file:")===0)||setTimeout(M)},_.onabort=function(){_&&(i(new at("Request aborted",at.ECONNABORTED,n,_)),_=null)},_.onerror=function(C){const N=C&&C.message?C.message:"Network Error",I=new at(N,at.ERR_NETWORK,n,_);I.event=C||null,i(I),_=null},_.ontimeout=function(){let C=o.timeout?"timeout of "+o.timeout+"ms exceeded":"timeout exceeded";const N=o.transitional||im;o.timeoutErrorMessage&&(C=o.timeoutErrorMessage),i(new at(C,N.clarifyTimeoutError?at.ETIMEDOUT:at.ECONNABORTED,n,_)),_=null},a===void 0&&u.setContentType(null),"setRequestHeader"in _&&de.forEach(u.toJSON(),function(C,N){_.setRequestHeader(N,C)}),de.isUndefined(o.withCredentials)||(_.withCredentials=!!o.withCredentials),c&&c!=="json"&&(_.responseType=o.responseType),h&&([g,S]=_c(h,!0),_.addEventListener("progress",g)),d&&_.upload&&([v,x]=_c(d),_.upload.addEventListener("progress",v),_.upload.addEventListener("loadend",x)),(o.cancelToken||o.signal)&&(p=P=>{_&&(i(!P||P.type?new ll(null,n,_):P),_.abort(),_=null)},o.cancelToken&&o.cancelToken.subscribe(p),o.signal&&(o.signal.aborted?p():o.signal.addEventListener("abort",p)));const A=Ww(o.url);if(A&&Rn.protocols.indexOf(A)===-1){i(new at("Unsupported protocol "+A+":",at.ERR_BAD_REQUEST,n));return}_.send(a||null)})},Qw=(n,e)=>{const{length:t}=n=n?n.filter(Boolean):[];if(e||t){let i=new AbortController,o;const a=function(h){if(!o){o=!0,c();const p=h instanceof Error?h:this.reason;i.abort(p instanceof at?p:new ll(p instanceof Error?p.message:p))}};let u=e&&setTimeout(()=>{u=null,a(new at(`timeout of ${e}ms exceeded`,at.ETIMEDOUT))},e);const c=()=>{n&&(u&&clearTimeout(u),u=null,n.forEach(h=>{h.unsubscribe?h.unsubscribe(a):h.removeEventListener("abort",a)}),n=null)};n.forEach(h=>h.addEventListener("abort",a));const{signal:d}=i;return d.unsubscribe=()=>de.asap(c),d}},e1=function*(n,e){let t=n.byteLength;if(t<e){yield n;return}let i=0,o;for(;i<t;)o=i+e,yield n.slice(i,o),i=o},t1=async function*(n,e){for await(const t of n1(n))yield*e1(t,e)},n1=async function*(n){if(n[Symbol.asyncIterator]){yield*n;return}const e=n.getReader();try{for(;;){const{done:t,value:i}=await e.read();if(t)break;yield i}}finally{await e.cancel()}},Av=(n,e,t,i)=>{const o=t1(n,e);let a=0,u,c=d=>{u||(u=!0,i&&i(d))};return new ReadableStream({async pull(d){try{const{done:h,value:p}=await o.next();if(h){c(),d.close();return}let v=p.byteLength;if(t){let g=a+=v;t(g)}d.enqueue(new Uint8Array(p))}catch(h){throw c(h),h}},cancel(d){return c(d),o.return()}},{highWaterMark:2})},bv=64*1024,{isFunction:wu}=de,i1=(({Request:n,Response:e})=>({Request:n,Response:e}))(de.global),{ReadableStream:Cv,TextEncoder:Rv}=de.global,Pv=(n,...e)=>{try{return!!n(...e)}catch{return!1}},r1=n=>{n=de.merge.call({skipUndefined:!0},i1,n);const{fetch:e,Request:t,Response:i}=n,o=e?wu(e):typeof fetch=="function",a=wu(t),u=wu(i);if(!o)return!1;const c=o&&wu(Cv),d=o&&(typeof Rv=="function"?(S=>T=>S.encode(T))(new Rv):async S=>new Uint8Array(await new t(S).arrayBuffer())),h=a&&c&&Pv(()=>{let S=!1;const T=new t(Rn.origin,{body:new Cv,method:"POST",get duplex(){return S=!0,"half"}}).headers.has("Content-Type");return S&&!T}),p=u&&c&&Pv(()=>de.isReadableStream(new i("").body)),v={stream:p&&(S=>S.body)};o&&["text","arrayBuffer","blob","formData","stream"].forEach(S=>{!v[S]&&(v[S]=(T,_)=>{let M=T&&T[S];if(M)return M.call(T);throw new at(`Response type '${S}' is not supported`,at.ERR_NOT_SUPPORT,_)})});const g=async S=>{if(S==null)return 0;if(de.isBlob(S))return S.size;if(de.isSpecCompliantForm(S))return(await new t(Rn.origin,{method:"POST",body:S}).arrayBuffer()).byteLength;if(de.isArrayBufferView(S)||de.isArrayBuffer(S))return S.byteLength;if(de.isURLSearchParams(S)&&(S=S+""),de.isString(S))return(await d(S)).byteLength},x=async(S,T)=>{const _=de.toFiniteNumber(S.getContentLength());return _??g(T)};return async S=>{let{url:T,method:_,data:M,signal:A,cancelToken:P,timeout:C,onDownloadProgress:N,onUploadProgress:I,responseType:F,headers:w,withCredentials:D="same-origin",fetchOptions:W}=hy(S),O=e||fetch;F=F?(F+"").toLowerCase():"text";let $=Qw([A,P&&P.toAbortSignal()],C),Z=null;const ee=$&&$.unsubscribe&&(()=>{$.unsubscribe()});let Q;try{if(I&&h&&_!=="get"&&_!=="head"&&(Q=await x(w,M))!==0){let k=new t(T,{method:"POST",body:M,duplex:"half"}),Y;if(de.isFormData(M)&&(Y=k.headers.get("content-type"))&&w.setContentType(Y),k.body){const[Ce,ke]=Ev(Q,_c(Tv(I)));M=Av(k.body,bv,Ce,ke)}}de.isString(D)||(D=D?"include":"omit");const X=a&&"credentials"in t.prototype,q={...W,signal:$,method:_.toUpperCase(),headers:w.normalize().toJSON(),body:M,duplex:"half",credentials:X?D:void 0};Z=a&&new t(T,q);let G=await(a?O(Z,W):O(T,q));const ne=p&&(F==="stream"||F==="response");if(p&&(N||ne&&ee)){const k={};["status","statusText","headers"].forEach($e=>{k[$e]=G[$e]});const Y=de.toFiniteNumber(G.headers.get("content-length")),[Ce,ke]=N&&Ev(Y,_c(Tv(N),!0))||[];G=new i(Av(G.body,bv,Ce,()=>{ke&&ke(),ee&&ee()}),k)}F=F||"text";let ue=await v[de.findKey(v,F)||"text"](G,S);return!ne&&ee&&ee(),await new Promise((k,Y)=>{fy(k,Y,{data:ue,headers:Yn.from(G.headers),status:G.status,statusText:G.statusText,config:S,request:Z})})}catch(X){throw ee&&ee(),X&&X.name==="TypeError"&&/Load failed|fetch/i.test(X.message)?Object.assign(new at("Network Error",at.ERR_NETWORK,S,Z,X&&X.response),{cause:X.cause||X}):at.from(X,X&&X.code,S,Z,X&&X.response)}}},s1=new Map,py=n=>{let e=n&&n.env||{};const{fetch:t,Request:i,Response:o}=e,a=[i,o,t];let u=a.length,c=u,d,h,p=s1;for(;c--;)d=a[c],h=p.get(d),h===void 0&&p.set(d,h=c?new Map:r1(e)),p=h;return h};py();const sm={http:Mw,xhr:Jw,fetch:{get:py}};de.forEach(sm,(n,e)=>{if(n){try{Object.defineProperty(n,"name",{value:e})}catch{}Object.defineProperty(n,"adapterName",{value:e})}});const Dv=n=>`- ${n}`,o1=n=>de.isFunction(n)||n===null||n===!1;function a1(n,e){n=de.isArray(n)?n:[n];const{length:t}=n;let i,o;const a={};for(let u=0;u<t;u++){i=n[u];let c;if(o=i,!o1(i)&&(o=sm[(c=String(i)).toLowerCase()],o===void 0))throw new at(`Unknown adapter '${c}'`);if(o&&(de.isFunction(o)||(o=o.get(e))))break;a[c||"#"+u]=o}if(!o){const u=Object.entries(a).map(([d,h])=>`adapter ${d} `+(h===!1?"is not supported by the environment":"is not available in the build"));let c=t?u.length>1?`since :
`+u.map(Dv).join(`
`):" "+Dv(u[0]):"as no adapter specified";throw new at("There is no suitable adapter to dispatch the request "+c,"ERR_NOT_SUPPORT")}return o}const my={getAdapter:a1,adapters:sm};function Fd(n){if(n.cancelToken&&n.cancelToken.throwIfRequested(),n.signal&&n.signal.aborted)throw new ll(null,n)}function Lv(n){return Fd(n),n.headers=Yn.from(n.headers),n.data=Ud.call(n,n.transformRequest),["post","put","patch"].indexOf(n.method)!==-1&&n.headers.setContentType("application/x-www-form-urlencoded",!1),my.getAdapter(n.adapter||al.adapter,n)(n).then(function(i){return Fd(n),i.data=Ud.call(n,n.transformResponse,i),i.headers=Yn.from(i.headers),i},function(i){return cy(i)||(Fd(n),i&&i.response&&(i.response.data=Ud.call(n,n.transformResponse,i.response),i.response.headers=Yn.from(i.response.headers))),Promise.reject(i)})}const gy="1.13.6",Bc={};["object","boolean","number","function","string","symbol"].forEach((n,e)=>{Bc[n]=function(i){return typeof i===n||"a"+(e<1?"n ":" ")+n}});const Nv={};Bc.transitional=function(e,t,i){function o(a,u){return"[Axios v"+gy+"] Transitional option '"+a+"'"+u+(i?". "+i:"")}return(a,u,c)=>{if(e===!1)throw new at(o(u," has been removed"+(t?" in "+t:"")),at.ERR_DEPRECATED);return t&&!Nv[u]&&(Nv[u]=!0,console.warn(o(u," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(a,u,c):!0}};Bc.spelling=function(e){return(t,i)=>(console.warn(`${i} is likely a misspelling of ${e}`),!0)};function l1(n,e,t){if(typeof n!="object")throw new at("options must be an object",at.ERR_BAD_OPTION_VALUE);const i=Object.keys(n);let o=i.length;for(;o-- >0;){const a=i[o],u=e[a];if(u){const c=n[a],d=c===void 0||u(c,a,n);if(d!==!0)throw new at("option "+a+" must be "+d,at.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new at("Unknown option "+a,at.ERR_BAD_OPTION)}}const rc={assertOptions:l1,validators:Bc},mi=rc.validators;let Vs=class{constructor(e){this.defaults=e||{},this.interceptors={request:new Sv,response:new Sv}}async request(e,t){try{return await this._request(e,t)}catch(i){if(i instanceof Error){let o={};Error.captureStackTrace?Error.captureStackTrace(o):o=new Error;const a=o.stack?o.stack.replace(/^.+\n/,""):"";try{i.stack?a&&!String(i.stack).endsWith(a.replace(/^.+\n.+\n/,""))&&(i.stack+=`
`+a):i.stack=a}catch{}}throw i}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=Ws(this.defaults,t);const{transitional:i,paramsSerializer:o,headers:a}=t;i!==void 0&&rc.assertOptions(i,{silentJSONParsing:mi.transitional(mi.boolean),forcedJSONParsing:mi.transitional(mi.boolean),clarifyTimeoutError:mi.transitional(mi.boolean),legacyInterceptorReqResOrdering:mi.transitional(mi.boolean)},!1),o!=null&&(de.isFunction(o)?t.paramsSerializer={serialize:o}:rc.assertOptions(o,{encode:mi.function,serialize:mi.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),rc.assertOptions(t,{baseUrl:mi.spelling("baseURL"),withXsrfToken:mi.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let u=a&&de.merge(a.common,a[t.method]);a&&de.forEach(["delete","get","head","post","put","patch","common"],S=>{delete a[S]}),t.headers=Yn.concat(u,a);const c=[];let d=!0;this.interceptors.request.forEach(function(T){if(typeof T.runWhen=="function"&&T.runWhen(t)===!1)return;d=d&&T.synchronous;const _=t.transitional||im;_&&_.legacyInterceptorReqResOrdering?c.unshift(T.fulfilled,T.rejected):c.push(T.fulfilled,T.rejected)});const h=[];this.interceptors.response.forEach(function(T){h.push(T.fulfilled,T.rejected)});let p,v=0,g;if(!d){const S=[Lv.bind(this),void 0];for(S.unshift(...c),S.push(...h),g=S.length,p=Promise.resolve(t);v<g;)p=p.then(S[v++],S[v++]);return p}g=c.length;let x=t;for(;v<g;){const S=c[v++],T=c[v++];try{x=S(x)}catch(_){T.call(this,_);break}}try{p=Lv.call(this,x)}catch(S){return Promise.reject(S)}for(v=0,g=h.length;v<g;)p=p.then(h[v++],h[v++]);return p}getUri(e){e=Ws(this.defaults,e);const t=dy(e.baseURL,e.url,e.allowAbsoluteUrls);return ly(t,e.params,e.paramsSerializer)}};de.forEach(["delete","get","head","options"],function(e){Vs.prototype[e]=function(t,i){return this.request(Ws(i||{},{method:e,url:t,data:(i||{}).data}))}});de.forEach(["post","put","patch"],function(e){function t(i){return function(a,u,c){return this.request(Ws(c||{},{method:e,headers:i?{"Content-Type":"multipart/form-data"}:{},url:a,data:u}))}}Vs.prototype[e]=t(),Vs.prototype[e+"Form"]=t(!0)});let u1=class vy{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(a){t=a});const i=this;this.promise.then(o=>{if(!i._listeners)return;let a=i._listeners.length;for(;a-- >0;)i._listeners[a](o);i._listeners=null}),this.promise.then=o=>{let a;const u=new Promise(c=>{i.subscribe(c),a=c}).then(o);return u.cancel=function(){i.unsubscribe(a)},u},e(function(a,u,c){i.reason||(i.reason=new ll(a,u,c),t(i.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=i=>{e.abort(i)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new vy(function(o){e=o}),cancel:e}}};function c1(n){return function(t){return n.apply(null,t)}}function f1(n){return de.isObject(n)&&n.isAxiosError===!0}const Fh={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Fh).forEach(([n,e])=>{Fh[e]=n});function _y(n){const e=new Vs(n),t=Zx(Vs.prototype.request,e);return de.extend(t,Vs.prototype,e,{allOwnKeys:!0}),de.extend(t,e,null,{allOwnKeys:!0}),t.create=function(o){return _y(Ws(n,o))},t}const rn=_y(al);rn.Axios=Vs;rn.CanceledError=ll;rn.CancelToken=u1;rn.isCancel=cy;rn.VERSION=gy;rn.toFormData=kc;rn.AxiosError=at;rn.Cancel=rn.CanceledError;rn.all=function(e){return Promise.all(e)};rn.spread=c1;rn.isAxiosError=f1;rn.mergeConfig=Ws;rn.AxiosHeaders=Yn;rn.formToJSON=n=>uy(de.isHTMLForm(n)?new FormData(n):n);rn.getAdapter=my.getAdapter;rn.HttpStatusCode=Fh;rn.default=rn;const{Axios:kI,AxiosError:BI,CanceledError:VI,isCancel:zI,CancelToken:HI,VERSION:GI,all:WI,Cancel:jI,isAxiosError:XI,spread:qI,toFormData:YI,AxiosHeaders:$I,HttpStatusCode:KI,formToJSON:ZI,getAdapter:JI,mergeConfig:QI}=rn;function Iv({target:n="parent",position:e="bottom",height:t="6rem",strength:i=2,divCount:o=6,curve:a="bezier",exponential:u=!1,opacity:c=1,className:d=""}){const h=Array.from({length:o},(v,g)=>g+1),p=()=>{switch(e){case"top":return{top:0,left:0,right:0,height:t,background:"linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)"};case"bottom":return{bottom:0,left:0,right:0,height:t,background:"linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)"};case"left":return{left:0,top:0,bottom:0,width:t};case"right":return{right:0,top:0,bottom:0,width:t};default:return{}}};return pe.jsx("div",{className:`absolute pointer-events-none z-20 ${d}`,style:{...p(),display:"flex",flexDirection:e==="left"||e==="right"?"row":"column"},children:h.map((v,g)=>{const x=v/o,S=u?i*Math.pow(2,x-1):i*x;return pe.jsx("div",{className:"absolute inset-0 w-full h-full",style:{zIndex:g,backdropFilter:`blur(${S}px)`,WebkitBackdropFilter:`blur(${S}px)`,maskImage:`linear-gradient(to ${e}, rgba(0,0,0,0) ${g/o*100}%, rgba(0,0,0,1) ${(g+1)/o*100}%)`,WebkitMaskImage:`linear-gradient(to ${e}, rgba(0,0,0,0) ${g/o*100}%, rgba(0,0,0,1) ${(g+1)/o*100}%)`}},g)})})}const d1=n=>{const e=Math.floor(n/60),t=Math.floor(n%60);return`${e}:${t.toString().padStart(2,"0")}`},h1=n=>{if(!n||n==="N")return"bg-surface/50 border-white/5 text-slate-500 hover:border-slate-500/30";const e=n.charAt(0);return{A:"bg-gradient-to-r from-amber-500/10 to-transparent border-amber-500/20 text-amber-100 hover:border-amber-500/50 hover:bg-amber-500/20",B:"bg-gradient-to-r from-amber-600/10 to-transparent border-amber-600/20 text-amber-100 hover:border-amber-600/50 hover:bg-amber-600/20",C:"bg-gradient-to-r from-sky-400/10 to-transparent border-sky-400/20 text-sky-100 hover:border-sky-400/50 hover:bg-sky-400/20",D:"bg-gradient-to-r from-sky-500/10 to-transparent border-sky-500/20 text-sky-100 hover:border-sky-500/50 hover:bg-sky-500/20",E:"bg-gradient-to-r from-violet-500/10 to-transparent border-violet-500/20 text-violet-100 hover:border-violet-500/50 hover:bg-violet-500/20",F:"bg-gradient-to-r from-violet-400/10 to-transparent border-violet-400/20 text-violet-100 hover:border-violet-400/50 hover:bg-violet-400/20",G:"bg-gradient-to-r from-amber-400/10 to-transparent border-amber-400/20 text-amber-100 hover:border-amber-400/50 hover:bg-amber-400/20"}[e]||"bg-gradient-to-r from-sky-500/10 to-transparent border-sky-500/20 text-sky-100 hover:border-sky-500/50 hover:bg-sky-500/20"};function p1({chords:n}){const e=Ae.useRef(null),[t,i]=Ae.useState(0),o=()=>{e.current&&requestAnimationFrame(()=>{i(e.current.scrollTop)})};return!n||n.length===0?pe.jsx("div",{className:"w-full h-96 flex items-center justify-center text-slate-500 text-sm italic glass-panel rounded-[2rem]",children:"No chord data available."}):pe.jsxs("div",{className:"relative w-full h-[500px] rounded-[2rem] glass-panel p-1 border-white/5 bg-surface/30 overflow-hidden scroll-section",children:[pe.jsx("div",{className:"absolute inset-0 z-0 bg-ink/50 backdrop-blur-md pointer-events-none"}),pe.jsxs("div",{ref:e,onScroll:o,className:"scroll-content timeline-mask-vertical relative z-10 h-full w-full overflow-y-auto px-6 py-12 space-y-3 no-scrollbar scroll-smooth",children:[n.map((a,u)=>{const c=a.end-a.start,d=h1(a.chord),p=(u*50-t)*.05;return pe.jsxs("div",{className:`relative group flex items-center justify-between p-4 rounded-xl border transition-all duration-300 transform-gpu hover:scale-[1.02] hover:-translate-y-[2px] cursor-default ${d} hover:shadow-lg`,style:{willChange:"transform",transform:`translate3d(0, ${Math.min(10,Math.max(-10,p))}px, 0)`},children:[pe.jsxs("div",{className:"flex flex-col",children:[pe.jsx("span",{className:"text-xs font-mono opacity-50 mb-1 tracking-widest uppercase group-hover:opacity-80 transition-opacity",children:"Start"}),pe.jsx("span",{className:"text-sm font-medium font-mono opacity-80 mix-blend-plus-lighter group-hover:text-white transition-colors",children:d1(a.start)})]}),pe.jsx("div",{className:"flex-grow flex justify-center",children:pe.jsx("span",{className:"font-display font-bold text-4xl tracking-tight drop-shadow-lg scale-95 group-hover:scale-110 transition-transform duration-300 ease-out",children:a.chord})}),pe.jsxs("div",{className:"flex flex-col items-end w-24",children:[pe.jsx("span",{className:"text-xs font-mono opacity-50 mb-1 tracking-widest uppercase group-hover:opacity-80 transition-opacity",children:"Duration"}),pe.jsxs("div",{className:"flex items-center space-x-2",children:[pe.jsxs("span",{className:"text-sm font-mono opacity-80 group-hover:text-white transition-colors",children:[c.toFixed(1),"s"]}),pe.jsx("div",{className:"w-1 h-8 bg-white/10 rounded-full overflow-hidden group-hover:bg-white/20 transition-colors",children:pe.jsx("div",{className:"w-full bg-current opacity-50 group-hover:opacity-100 transition-opacity",style:{height:`${Math.min(100,c*20)}%`}})})]})]})]},u)}),pe.jsx("div",{className:"h-24"})]}),pe.jsx("div",{className:"absolute bottom-4 right-6 text-[10px] text-slate-500 uppercase tracking-widest pointer-events-none writing-vertical-rl opacity-50 animate-pulse z-30",children:"Scroll Vertical"}),pe.jsx(Iv,{target:"parent",position:"top",height:"6rem",strength:2,divCount:6,curve:"bezier",exponential:!0,opacity:1}),pe.jsx(Iv,{target:"parent",position:"bottom",height:"6rem",strength:2,divCount:6,curve:"bezier",exponential:!0,opacity:1})]})}function m1({data:n,onReset:e}){if(!n)return null;const{song_key:t,tempo_bpm:i,guitar_version:o,chord_timeline:a,strumming_pattern:u}=n;return pe.jsxs("div",{className:"w-full animate-in slide-in-from-bottom-10 fade-in duration-1000",children:[pe.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-6 mb-12",children:[pe.jsxs("div",{className:"flex flex-wrap gap-4",children:[pe.jsxs("div",{className:"glass-pill px-8 py-3 flex items-center space-x-3 interaction-lift interaction-press hover:border-secondary/30",children:[pe.jsx("div",{className:"w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(242,140,40,0.8)] animate-pulse"}),pe.jsx("span",{className:"text-slate-400 text-sm font-medium uppercase tracking-wider",children:"Key"}),pe.jsx("span",{className:"text-xl font-display font-bold text-white transition-colors hover:text-secondary",children:t.name})]}),pe.jsxs("div",{className:"glass-pill px-8 py-3 flex items-center space-x-3 interaction-lift interaction-press hover:border-accent/30 delay-75",children:[pe.jsx("svg",{className:"w-5 h-5 text-accent",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:pe.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"})}),pe.jsx("span",{className:"text-slate-400 text-sm font-medium uppercase tracking-wider",children:"BPM"}),pe.jsx("span",{className:"text-xl font-display font-bold text-white transition-colors hover:text-accent",children:Math.round(i)})]})]}),pe.jsxs("button",{onClick:e,className:"group flex items-center space-x-2 text-slate-400 hover:text-white transition-colors px-4 py-2 cursor-hover",children:[pe.jsx("span",{className:"text-sm font-medium uppercase tracking-widest group-hover:-translate-x-1 transition-transform",children:"New Analysis"}),pe.jsx("svg",{className:"w-4 h-4 transform group-hover:rotate-180 transition-transform duration-500",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:pe.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"})})]})]}),pe.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12",children:[pe.jsxs("div",{className:"lg:col-span-8 space-y-4",children:[pe.jsx("div",{className:"flex items-end justify-between px-2",children:pe.jsx("h3",{className:"text-2xl font-display font-medium text-white",children:"Generative Timeline"})}),pe.jsxs("div",{className:"glass-panel p-1 rounded-[2rem] overflow-hidden relative group interaction-lift",children:[pe.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"}),pe.jsx(p1,{chords:a})]})]}),pe.jsxs("div",{className:"lg:col-span-4 flex flex-col gap-6",children:[pe.jsxs("div",{className:"glass-panel p-6 rounded-[2rem] relative overflow-hidden group interaction-lift hover:border-secondary/20",children:[pe.jsx("div",{className:"absolute top-0 right-0 w-32 h-32 bg-secondary/10 blur-3xl rounded-full -mr-10 -mt-10 transition-all duration-700 group-hover:bg-secondary/20 group-hover:scale-125"}),pe.jsx("h4",{className:"text-slate-400 text-sm font-medium uppercase tracking-wider mb-2 group-hover:text-secondary transition-colors",children:"Guitar Setup"}),pe.jsx("div",{className:"flex items-baseline space-x-4",children:pe.jsx("span",{className:"text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 group-hover:from-white group-hover:to-secondary transition-all duration-300",children:o.capo>0?`Capo ${o.capo}`:"No Capo"})}),o.capo>0&&pe.jsxs("p",{className:"mt-2 text-sm text-slate-400 group-hover:text-slate-300 transition-colors",children:["Place capo on fret ",o.capo," to play open shapes."]}),pe.jsx("div",{className:"mt-4 flex flex-wrap gap-2",children:(o.open_chords||[]).slice(0,5).map((c,d)=>pe.jsx("span",{className:"px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs font-mono text-secondary hover:bg-secondary/10 hover:border-secondary/30 transition-all cursor-default",children:c},d))})]}),pe.jsxs("div",{className:"glass-panel p-6 rounded-[2rem] flex-grow bg-surface/40 border-white/5 interaction-lift hover:border-accent/20 transition-colors duration-500",children:[pe.jsx("h4",{className:"text-slate-400 text-sm font-medium uppercase tracking-wider mb-4 group-hover:text-accent transition-colors",children:"Rhythmic Feel"}),pe.jsxs("div",{className:"space-y-6",children:[pe.jsxs("div",{className:"group/strum",children:[pe.jsx("div",{className:"text-xs text-slate-500 mb-1 group-hover/strum:text-accent/70 transition-colors",children:"Pattern Notation"}),pe.jsx("div",{className:"font-mono text-lg text-accent tracking-wider group-hover/strum:scale-105 transition-transform origin-left",children:u.notation||"D-DU-UD-"})]}),pe.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[pe.jsxs("div",{children:[pe.jsx("div",{className:"text-xs text-slate-500 mb-1",children:"Feel"}),pe.jsx("div",{className:"text-white font-medium hover:text-accent/80 transition-colors",children:u.rhythmic_feel})]}),pe.jsxs("div",{children:[pe.jsx("div",{className:"text-xs text-slate-500 mb-1",children:"Complexity"}),pe.jsxs("div",{className:"flex items-center space-x-1 group/complex",children:[pe.jsx("div",{className:`h-1.5 w-8 rounded-full transition-all duration-300 group-hover/complex:scale-x-110 ${u.complexity==="High"?"bg-amber-500":"bg-slate-700"}`}),pe.jsx("div",{className:`h-1.5 w-8 rounded-full transition-all duration-300 group-hover/complex:scale-x-110 delay-75 ${["Normal","High"].includes(u.complexity)?"bg-sky-500":"bg-slate-700"}`}),pe.jsx("div",{className:"h-1.5 w-8 rounded-full bg-emerald-500 transition-all duration-300 group-hover/complex:scale-x-110 delay-150"})]})]})]})]})]})]})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const om="183",g1=0,Uv=1,v1=2,sc=1,_1=2,Ha=3,os=0,$n=1,Er=2,Tr=0,Fo=1,Oh=2,Fv=3,Ov=4,x1=5,Ns=100,y1=101,S1=102,M1=103,E1=104,T1=200,w1=201,A1=202,b1=203,kh=204,Bh=205,C1=206,R1=207,P1=208,D1=209,L1=210,N1=211,I1=212,U1=213,F1=214,Vh=0,zh=1,Hh=2,Bo=3,Gh=4,Wh=5,jh=6,Xh=7,xy=0,O1=1,k1=2,tr=0,yy=1,Sy=2,My=3,Ey=4,Ty=5,wy=6,Ay=7,by=300,js=301,Vo=302,Od=303,kd=304,Vc=306,qh=1e3,ri=1001,Yh=1002,Sn=1003,B1=1004,Au=1005,ln=1006,Bd=1007,Fs=1008,_i=1009,Cy=1010,Ry=1011,Za=1012,am=1013,ir=1014,Oi=1015,rr=1016,lm=1017,um=1018,Ja=1020,Py=35902,Dy=35899,Ly=1021,Ny=1022,xi=1023,Ar=1026,Os=1027,Iy=1028,cm=1029,zo=1030,fm=1031,dm=1033,oc=33776,ac=33777,lc=33778,uc=33779,$h=35840,Kh=35841,Zh=35842,Jh=35843,Qh=36196,ep=37492,tp=37496,np=37488,ip=37489,rp=37490,sp=37491,op=37808,ap=37809,lp=37810,up=37811,cp=37812,fp=37813,dp=37814,hp=37815,pp=37816,mp=37817,gp=37818,vp=37819,_p=37820,xp=37821,yp=36492,Sp=36494,Mp=36495,Ep=36283,Tp=36284,wp=36285,Ap=36286,V1=3200,z1=0,H1=1,is="",vi="srgb",Ho="srgb-linear",xc="linear",Ft="srgb",_o=7680,kv=519,G1=512,W1=513,j1=514,hm=515,X1=516,q1=517,pm=518,Y1=519,Bv=35044,Vv="300 es",er=2e3,yc=2001;function $1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Sc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function K1(){const n=Sc("canvas");return n.style.display="block",n}const zv={};function Hv(...n){const e="THREE."+n.shift();console.log(e,...n)}function Uy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ft(...n){n=Uy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Dt(...n){n=Uy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Mc(...n){const e=n.join(" ");e in zv||(zv[e]=!0,ft(...n))}function Z1(n,e,t){return new Promise(function(i,o){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const J1={[Vh]:zh,[Hh]:jh,[Gh]:Xh,[Bo]:Wh,[zh]:Vh,[jh]:Hh,[Xh]:Gh,[Wh]:Bo};class Xo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let a=0,u=o.length;a<u;a++)o[a].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=Math.PI/180,bp=180/Math.PI;function ul(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function Tt(n,e,t){return Math.max(e,Math.min(t,n))}function Q1(n,e){return(n%e+e)%e}function zd(n,e,t){return(1-t)*n+t*e}function Na(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class pt{constructor(e=0,t=0){pt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),a=this.x-e.x,u=this.y-e.y;return this.x=a*i-u*o+e.x,this.y=a*o+u*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qo{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,a,u,c){let d=i[o+0],h=i[o+1],p=i[o+2],v=i[o+3],g=a[u+0],x=a[u+1],S=a[u+2],T=a[u+3];if(v!==T||d!==g||h!==x||p!==S){let _=d*g+h*x+p*S+v*T;_<0&&(g=-g,x=-x,S=-S,T=-T,_=-_);let M=1-c;if(_<.9995){const A=Math.acos(_),P=Math.sin(A);M=Math.sin(M*A)/P,c=Math.sin(c*A)/P,d=d*M+g*c,h=h*M+x*c,p=p*M+S*c,v=v*M+T*c}else{d=d*M+g*c,h=h*M+x*c,p=p*M+S*c,v=v*M+T*c;const A=1/Math.sqrt(d*d+h*h+p*p+v*v);d*=A,h*=A,p*=A,v*=A}}e[t]=d,e[t+1]=h,e[t+2]=p,e[t+3]=v}static multiplyQuaternionsFlat(e,t,i,o,a,u){const c=i[o],d=i[o+1],h=i[o+2],p=i[o+3],v=a[u],g=a[u+1],x=a[u+2],S=a[u+3];return e[t]=c*S+p*v+d*x-h*g,e[t+1]=d*S+p*g+h*v-c*x,e[t+2]=h*S+p*x+c*g-d*v,e[t+3]=p*S-c*v-d*g-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,a=e._z,u=e._order,c=Math.cos,d=Math.sin,h=c(i/2),p=c(o/2),v=c(a/2),g=d(i/2),x=d(o/2),S=d(a/2);switch(u){case"XYZ":this._x=g*p*v+h*x*S,this._y=h*x*v-g*p*S,this._z=h*p*S+g*x*v,this._w=h*p*v-g*x*S;break;case"YXZ":this._x=g*p*v+h*x*S,this._y=h*x*v-g*p*S,this._z=h*p*S-g*x*v,this._w=h*p*v+g*x*S;break;case"ZXY":this._x=g*p*v-h*x*S,this._y=h*x*v+g*p*S,this._z=h*p*S+g*x*v,this._w=h*p*v-g*x*S;break;case"ZYX":this._x=g*p*v-h*x*S,this._y=h*x*v+g*p*S,this._z=h*p*S-g*x*v,this._w=h*p*v+g*x*S;break;case"YZX":this._x=g*p*v+h*x*S,this._y=h*x*v+g*p*S,this._z=h*p*S-g*x*v,this._w=h*p*v-g*x*S;break;case"XZY":this._x=g*p*v-h*x*S,this._y=h*x*v-g*p*S,this._z=h*p*S+g*x*v,this._w=h*p*v+g*x*S;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],a=t[8],u=t[1],c=t[5],d=t[9],h=t[2],p=t[6],v=t[10],g=i+c+v;if(g>0){const x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(p-d)*x,this._y=(a-h)*x,this._z=(u-o)*x}else if(i>c&&i>v){const x=2*Math.sqrt(1+i-c-v);this._w=(p-d)/x,this._x=.25*x,this._y=(o+u)/x,this._z=(a+h)/x}else if(c>v){const x=2*Math.sqrt(1+c-i-v);this._w=(a-h)/x,this._x=(o+u)/x,this._y=.25*x,this._z=(d+p)/x}else{const x=2*Math.sqrt(1+v-i-c);this._w=(u-o)/x,this._x=(a+h)/x,this._y=(d+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,a=e._z,u=e._w,c=t._x,d=t._y,h=t._z,p=t._w;return this._x=i*p+u*c+o*h-a*d,this._y=o*p+u*d+a*c-i*h,this._z=a*p+u*h+i*d-o*c,this._w=u*p-i*c-o*d-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,o=e._y,a=e._z,u=e._w,c=this.dot(e);c<0&&(i=-i,o=-o,a=-a,u=-u,c=-c);let d=1-t;if(c<.9995){const h=Math.acos(c),p=Math.sin(h);d=Math.sin(d*h)/p,t=Math.sin(t*h)/p,this._x=this._x*d+i*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+u*t,this._onChangeCallback()}else this._x=this._x*d+i*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+u*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class oe{constructor(e=0,t=0,i=0){oe.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gv.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*o,this.y=a[1]*t+a[4]*i+a[7]*o,this.z=a[2]*t+a[5]*i+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,a=e.elements,u=1/(a[3]*t+a[7]*i+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*o+a[12])*u,this.y=(a[1]*t+a[5]*i+a[9]*o+a[13])*u,this.z=(a[2]*t+a[6]*i+a[10]*o+a[14])*u,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,a=e.x,u=e.y,c=e.z,d=e.w,h=2*(u*o-c*i),p=2*(c*t-a*o),v=2*(a*i-u*t);return this.x=t+d*h+u*v-c*p,this.y=i+d*p+c*h-a*v,this.z=o+d*v+a*p-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*o,this.y=a[1]*t+a[5]*i+a[9]*o,this.z=a[2]*t+a[6]*i+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,a=e.z,u=t.x,c=t.y,d=t.z;return this.x=o*d-a*c,this.y=a*u-i*d,this.z=i*c-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hd.copy(this).projectOnVector(e),this.sub(Hd)}reflect(e){return this.sub(Hd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hd=new oe,Gv=new qo;class gt{constructor(e,t,i,o,a,u,c,d,h){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,a,u,c,d,h)}set(e,t,i,o,a,u,c,d,h){const p=this.elements;return p[0]=e,p[1]=o,p[2]=c,p[3]=t,p[4]=a,p[5]=d,p[6]=i,p[7]=u,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,a=this.elements,u=i[0],c=i[3],d=i[6],h=i[1],p=i[4],v=i[7],g=i[2],x=i[5],S=i[8],T=o[0],_=o[3],M=o[6],A=o[1],P=o[4],C=o[7],N=o[2],I=o[5],F=o[8];return a[0]=u*T+c*A+d*N,a[3]=u*_+c*P+d*I,a[6]=u*M+c*C+d*F,a[1]=h*T+p*A+v*N,a[4]=h*_+p*P+v*I,a[7]=h*M+p*C+v*F,a[2]=g*T+x*A+S*N,a[5]=g*_+x*P+S*I,a[8]=g*M+x*C+S*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8];return t*u*p-t*c*h-i*a*p+i*c*d+o*a*h-o*u*d}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],v=p*u-c*h,g=c*d-p*a,x=h*a-u*d,S=t*v+i*g+o*x;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=v*T,e[1]=(o*h-p*i)*T,e[2]=(c*i-o*u)*T,e[3]=g*T,e[4]=(p*t-o*d)*T,e[5]=(o*a-c*t)*T,e[6]=x*T,e[7]=(i*d-h*t)*T,e[8]=(u*t-i*a)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,a,u,c){const d=Math.cos(a),h=Math.sin(a);return this.set(i*d,i*h,-i*(d*u+h*c)+u+e,-o*h,o*d,-o*(-h*u+d*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Gd.makeScale(e,t)),this}rotate(e){return this.premultiply(Gd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gd=new gt,Wv=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jv=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eA(){const n={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(o,a,u){return this.enabled===!1||a===u||!a||!u||(this.spaces[a].transfer===Ft&&(o.r=wr(o.r),o.g=wr(o.g),o.b=wr(o.b)),this.spaces[a].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ft&&(o.r=Oo(o.r),o.g=Oo(o.g),o.b=Oo(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===is?xc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,u){return o.copy(this.spaces[a].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,a){return Mc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,a)},toWorkingColorSpace:function(o,a){return Mc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ho]:{primaries:e,whitePoint:i,transfer:xc,toXYZ:Wv,fromXYZ:jv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:Wv,fromXYZ:jv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),n}const Ct=eA();function wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xo;class tA{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xo===void 0&&(xo=Sc("canvas")),xo.width=e.width,xo.height=e.height;const o=xo.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=xo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),a=o.data;for(let u=0;u<a.length;u++)a[u]=wr(a[u]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wr(t[i]/255)*255):t[i]=wr(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nA=0;class mm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nA++}),this.uuid=ul(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let u=0,c=o.length;u<c;u++)o[u].isDataTexture?a.push(Wd(o[u].image)):a.push(Wd(o[u]))}else a=Wd(o);i.url=a}return t||(e.images[this.uuid]=i),i}}function Wd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tA.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}let iA=0;const jd=new oe;class On extends Xo{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,i=ri,o=ri,a=ln,u=Fs,c=xi,d=_i,h=On.DEFAULT_ANISOTROPY,p=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iA++}),this.uuid=ul(),this.name="",this.source=new mm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=a,this.minFilter=u,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=d,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jd).x}get height(){return this.source.getSize(jd).y}get depth(){return this.source.getSize(jd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==by)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qh:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Yh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qh:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Yh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=by;On.DEFAULT_ANISOTROPY=1;class Jt{constructor(e=0,t=0,i=0,o=1){Jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,a=this.w,u=e.elements;return this.x=u[0]*t+u[4]*i+u[8]*o+u[12]*a,this.y=u[1]*t+u[5]*i+u[9]*o+u[13]*a,this.z=u[2]*t+u[6]*i+u[10]*o+u[14]*a,this.w=u[3]*t+u[7]*i+u[11]*o+u[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,a;const d=e.elements,h=d[0],p=d[4],v=d[8],g=d[1],x=d[5],S=d[9],T=d[2],_=d[6],M=d[10];if(Math.abs(p-g)<.01&&Math.abs(v-T)<.01&&Math.abs(S-_)<.01){if(Math.abs(p+g)<.1&&Math.abs(v+T)<.1&&Math.abs(S+_)<.1&&Math.abs(h+x+M-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(h+1)/2,C=(x+1)/2,N=(M+1)/2,I=(p+g)/4,F=(v+T)/4,w=(S+_)/4;return P>C&&P>N?P<.01?(i=0,o=.707106781,a=.707106781):(i=Math.sqrt(P),o=I/i,a=F/i):C>N?C<.01?(i=.707106781,o=0,a=.707106781):(o=Math.sqrt(C),i=I/o,a=w/o):N<.01?(i=.707106781,o=.707106781,a=0):(a=Math.sqrt(N),i=F/a,o=w/a),this.set(i,o,a,t),this}let A=Math.sqrt((_-S)*(_-S)+(v-T)*(v-T)+(g-p)*(g-p));return Math.abs(A)<.001&&(A=1),this.x=(_-S)/A,this.y=(v-T)/A,this.z=(g-p)/A,this.w=Math.acos((h+x+M-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rA extends Xo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];const o={width:e,height:t,depth:i.depth},a=new On(o),u=i.count;for(let c=0;c<u;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new mm(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends rA{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Fy extends On{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sA extends On{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nn{constructor(e,t,i,o,a,u,c,d,h,p,v,g,x,S,T,_){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,a,u,c,d,h,p,v,g,x,S,T,_)}set(e,t,i,o,a,u,c,d,h,p,v,g,x,S,T,_){const M=this.elements;return M[0]=e,M[4]=t,M[8]=i,M[12]=o,M[1]=a,M[5]=u,M[9]=c,M[13]=d,M[2]=h,M[6]=p,M[10]=v,M[14]=g,M[3]=x,M[7]=S,M[11]=T,M[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,i=e.elements,o=1/yo.setFromMatrixColumn(e,0).length(),a=1/yo.setFromMatrixColumn(e,1).length(),u=1/yo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*u,t[9]=i[9]*u,t[10]=i[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,a=e.z,u=Math.cos(i),c=Math.sin(i),d=Math.cos(o),h=Math.sin(o),p=Math.cos(a),v=Math.sin(a);if(e.order==="XYZ"){const g=u*p,x=u*v,S=c*p,T=c*v;t[0]=d*p,t[4]=-d*v,t[8]=h,t[1]=x+S*h,t[5]=g-T*h,t[9]=-c*d,t[2]=T-g*h,t[6]=S+x*h,t[10]=u*d}else if(e.order==="YXZ"){const g=d*p,x=d*v,S=h*p,T=h*v;t[0]=g+T*c,t[4]=S*c-x,t[8]=u*h,t[1]=u*v,t[5]=u*p,t[9]=-c,t[2]=x*c-S,t[6]=T+g*c,t[10]=u*d}else if(e.order==="ZXY"){const g=d*p,x=d*v,S=h*p,T=h*v;t[0]=g-T*c,t[4]=-u*v,t[8]=S+x*c,t[1]=x+S*c,t[5]=u*p,t[9]=T-g*c,t[2]=-u*h,t[6]=c,t[10]=u*d}else if(e.order==="ZYX"){const g=u*p,x=u*v,S=c*p,T=c*v;t[0]=d*p,t[4]=S*h-x,t[8]=g*h+T,t[1]=d*v,t[5]=T*h+g,t[9]=x*h-S,t[2]=-h,t[6]=c*d,t[10]=u*d}else if(e.order==="YZX"){const g=u*d,x=u*h,S=c*d,T=c*h;t[0]=d*p,t[4]=T-g*v,t[8]=S*v+x,t[1]=v,t[5]=u*p,t[9]=-c*p,t[2]=-h*p,t[6]=x*v+S,t[10]=g-T*v}else if(e.order==="XZY"){const g=u*d,x=u*h,S=c*d,T=c*h;t[0]=d*p,t[4]=-v,t[8]=h*p,t[1]=g*v+T,t[5]=u*p,t[9]=x*v-S,t[2]=S*v-x,t[6]=c*p,t[10]=T*v+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oA,e,aA)}lookAt(e,t,i){const o=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),$r.crossVectors(i,ni),$r.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),$r.crossVectors(i,ni)),$r.normalize(),bu.crossVectors(ni,$r),o[0]=$r.x,o[4]=bu.x,o[8]=ni.x,o[1]=$r.y,o[5]=bu.y,o[9]=ni.y,o[2]=$r.z,o[6]=bu.z,o[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,a=this.elements,u=i[0],c=i[4],d=i[8],h=i[12],p=i[1],v=i[5],g=i[9],x=i[13],S=i[2],T=i[6],_=i[10],M=i[14],A=i[3],P=i[7],C=i[11],N=i[15],I=o[0],F=o[4],w=o[8],D=o[12],W=o[1],O=o[5],$=o[9],Z=o[13],ee=o[2],Q=o[6],X=o[10],q=o[14],G=o[3],ne=o[7],ue=o[11],k=o[15];return a[0]=u*I+c*W+d*ee+h*G,a[4]=u*F+c*O+d*Q+h*ne,a[8]=u*w+c*$+d*X+h*ue,a[12]=u*D+c*Z+d*q+h*k,a[1]=p*I+v*W+g*ee+x*G,a[5]=p*F+v*O+g*Q+x*ne,a[9]=p*w+v*$+g*X+x*ue,a[13]=p*D+v*Z+g*q+x*k,a[2]=S*I+T*W+_*ee+M*G,a[6]=S*F+T*O+_*Q+M*ne,a[10]=S*w+T*$+_*X+M*ue,a[14]=S*D+T*Z+_*q+M*k,a[3]=A*I+P*W+C*ee+N*G,a[7]=A*F+P*O+C*Q+N*ne,a[11]=A*w+P*$+C*X+N*ue,a[15]=A*D+P*Z+C*q+N*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],a=e[12],u=e[1],c=e[5],d=e[9],h=e[13],p=e[2],v=e[6],g=e[10],x=e[14],S=e[3],T=e[7],_=e[11],M=e[15],A=d*x-h*g,P=c*x-h*v,C=c*g-d*v,N=u*x-h*p,I=u*g-d*p,F=u*v-c*p;return t*(T*A-_*P+M*C)-i*(S*A-_*N+M*I)+o*(S*P-T*N+M*F)-a*(S*C-T*I+_*F)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],v=e[9],g=e[10],x=e[11],S=e[12],T=e[13],_=e[14],M=e[15],A=t*c-i*u,P=t*d-o*u,C=t*h-a*u,N=i*d-o*c,I=i*h-a*c,F=o*h-a*d,w=p*T-v*S,D=p*_-g*S,W=p*M-x*S,O=v*_-g*T,$=v*M-x*T,Z=g*M-x*_,ee=A*Z-P*$+C*O+N*W-I*D+F*w;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Q=1/ee;return e[0]=(c*Z-d*$+h*O)*Q,e[1]=(o*$-i*Z-a*O)*Q,e[2]=(T*F-_*I+M*N)*Q,e[3]=(g*I-v*F-x*N)*Q,e[4]=(d*W-u*Z-h*D)*Q,e[5]=(t*Z-o*W+a*D)*Q,e[6]=(_*C-S*F-M*P)*Q,e[7]=(p*F-g*C+x*P)*Q,e[8]=(u*$-c*W+h*w)*Q,e[9]=(i*W-t*$-a*w)*Q,e[10]=(S*I-T*C+M*A)*Q,e[11]=(v*C-p*I-x*A)*Q,e[12]=(c*D-u*O-d*w)*Q,e[13]=(t*O-i*D+o*w)*Q,e[14]=(T*P-S*N-_*A)*Q,e[15]=(p*N-v*P+g*A)*Q,this}scale(e){const t=this.elements,i=e.x,o=e.y,a=e.z;return t[0]*=i,t[4]*=o,t[8]*=a,t[1]*=i,t[5]*=o,t[9]*=a,t[2]*=i,t[6]*=o,t[10]*=a,t[3]*=i,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),a=1-i,u=e.x,c=e.y,d=e.z,h=a*u,p=a*c;return this.set(h*u+i,h*c-o*d,h*d+o*c,0,h*c+o*d,p*c+i,p*d-o*u,0,h*d-o*c,p*d+o*u,a*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,a,u){return this.set(1,i,a,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,a=t._x,u=t._y,c=t._z,d=t._w,h=a+a,p=u+u,v=c+c,g=a*h,x=a*p,S=a*v,T=u*p,_=u*v,M=c*v,A=d*h,P=d*p,C=d*v,N=i.x,I=i.y,F=i.z;return o[0]=(1-(T+M))*N,o[1]=(x+C)*N,o[2]=(S-P)*N,o[3]=0,o[4]=(x-C)*I,o[5]=(1-(g+M))*I,o[6]=(_+A)*I,o[7]=0,o[8]=(S+P)*F,o[9]=(_-A)*F,o[10]=(1-(g+T))*F,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const a=this.determinant();if(a===0)return i.set(1,1,1),t.identity(),this;let u=yo.set(o[0],o[1],o[2]).length();const c=yo.set(o[4],o[5],o[6]).length(),d=yo.set(o[8],o[9],o[10]).length();a<0&&(u=-u),Pi.copy(this);const h=1/u,p=1/c,v=1/d;return Pi.elements[0]*=h,Pi.elements[1]*=h,Pi.elements[2]*=h,Pi.elements[4]*=p,Pi.elements[5]*=p,Pi.elements[6]*=p,Pi.elements[8]*=v,Pi.elements[9]*=v,Pi.elements[10]*=v,t.setFromRotationMatrix(Pi),i.x=u,i.y=c,i.z=d,this}makePerspective(e,t,i,o,a,u,c=er,d=!1){const h=this.elements,p=2*a/(t-e),v=2*a/(i-o),g=(t+e)/(t-e),x=(i+o)/(i-o);let S,T;if(d)S=a/(u-a),T=u*a/(u-a);else if(c===er)S=-(u+a)/(u-a),T=-2*u*a/(u-a);else if(c===yc)S=-u/(u-a),T=-u*a/(u-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=v,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,o,a,u,c=er,d=!1){const h=this.elements,p=2/(t-e),v=2/(i-o),g=-(t+e)/(t-e),x=-(i+o)/(i-o);let S,T;if(d)S=1/(u-a),T=u/(u-a);else if(c===er)S=-2/(u-a),T=-(u+a)/(u-a);else if(c===yc)S=-1/(u-a),T=-a/(u-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=v,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=S,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const yo=new oe,Pi=new nn,oA=new oe(0,0,0),aA=new oe(1,1,1),$r=new oe,bu=new oe,ni=new oe,Xv=new nn,qv=new qo;class br{constructor(e=0,t=0,i=0,o=br.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,a=o[0],u=o[4],c=o[8],d=o[1],h=o[5],p=o[9],v=o[2],g=o[6],x=o[10];switch(t){case"XYZ":this._y=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-u,a)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-v,a),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,x),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-Tt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-v,a)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,x),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qv.setFromEuler(this),this.setFromQuaternion(qv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}br.DEFAULT_ORDER="XYZ";class Oy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lA=0;const Yv=new oe,So=new qo,_r=new nn,Cu=new oe,Ia=new oe,uA=new oe,cA=new qo,$v=new oe(1,0,0),Kv=new oe(0,1,0),Zv=new oe(0,0,1),Jv={type:"added"},fA={type:"removed"},Mo={type:"childadded",child:null},Xd={type:"childremoved",child:null};class Kn extends Xo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lA++}),this.uuid=ul(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kn.DEFAULT_UP.clone();const e=new oe,t=new br,i=new qo,o=new oe(1,1,1);function a(){i.setFromEuler(t,!1)}function u(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new nn},normalMatrix:{value:new gt}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=Kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.multiply(So),this}rotateOnWorldAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.premultiply(So),this}rotateX(e){return this.rotateOnAxis($v,e)}rotateY(e){return this.rotateOnAxis(Kv,e)}rotateZ(e){return this.rotateOnAxis(Zv,e)}translateOnAxis(e,t){return Yv.copy(e).applyQuaternion(this.quaternion),this.position.add(Yv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($v,e)}translateY(e){return this.translateOnAxis(Kv,e)}translateZ(e){return this.translateOnAxis(Zv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Cu.copy(e):Cu.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(Ia,Cu,this.up):_r.lookAt(Cu,Ia,this.up),this.quaternion.setFromRotationMatrix(_r),o&&(_r.extractRotation(o.matrixWorld),So.setFromRotationMatrix(_r),this.quaternion.premultiply(So.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jv),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fA),Xd.child=e,this.dispatchEvent(Xd),Xd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld)),e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jv),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const u=this.children[i].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let a=0,u=o.length;a<u;a++)o[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,e,uA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,cA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,o=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*o,a[13]+=i-a[1]*t-a[5]*i-a[9]*o,a[14]+=o-a[2]*t-a[6]*i-a[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let a=0,u=o.length;a<u;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),this.static!==!1&&(o.static=this.static),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(c=>({...c})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const v=d[h];a(e.shapes,v)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,h=this.material.length;d<h;d++)c.push(a(e.materials,this.material[d]));o.material=c}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];o.animations.push(a(e.animations,d))}}if(t){const c=u(e.geometries),d=u(e.materials),h=u(e.textures),p=u(e.images),v=u(e.shapes),g=u(e.skeletons),x=u(e.animations),S=u(e.nodes);c.length>0&&(i.geometries=c),d.length>0&&(i.materials=d),h.length>0&&(i.textures=h),p.length>0&&(i.images=p),v.length>0&&(i.shapes=v),g.length>0&&(i.skeletons=g),x.length>0&&(i.animations=x),S.length>0&&(i.nodes=S)}return i.object=o,i;function u(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}Kn.DEFAULT_UP=new oe(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ru extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dA={type:"move"};class qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ru,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ru,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ru,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,a=null,u=null;const c=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const T of e.hand.values()){const _=t.getJointPose(T,i),M=this._getHandJoint(h,T);_!==null&&(M.matrix.fromArray(_.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=_.radius),M.visible=_!==null}const p=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],g=p.position.distanceTo(v.position),x=.02,S=.005;h.inputState.pinching&&g>x+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=x-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));c!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&a!==null&&(o=a),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(dA)))}return c!==null&&(c.visible=o!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ru;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ky={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kr={h:0,s:0,l:0},Pu={h:0,s:0,l:0};function Yd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Nt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,o=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.colorSpaceToWorking(this,o),this}setHSL(e,t,i,o=Ct.workingColorSpace){if(e=Q1(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,u=2*i-a;this.r=Yd(u,a,e+1/3),this.g=Yd(u,a,e),this.b=Yd(u,a,e-1/3)}return Ct.colorSpaceToWorking(this,o),this}setStyle(e,t=vi){function i(a){a!==void 0&&parseFloat(a)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const u=o[1],c=o[2];switch(u){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=o[1],u=a.length;if(u===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(a,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){const i=ky[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Ct.workingToColorSpace(Cn.copy(this),e),Math.round(Tt(Cn.r*255,0,255))*65536+Math.round(Tt(Cn.g*255,0,255))*256+Math.round(Tt(Cn.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Cn.copy(this),t);const i=Cn.r,o=Cn.g,a=Cn.b,u=Math.max(i,o,a),c=Math.min(i,o,a);let d,h;const p=(c+u)/2;if(c===u)d=0,h=0;else{const v=u-c;switch(h=p<=.5?v/(u+c):v/(2-u-c),u){case i:d=(o-a)/v+(o<a?6:0);break;case o:d=(a-i)/v+2;break;case a:d=(i-o)/v+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=vi){Ct.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,o=Cn.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Kr),this.setHSL(Kr.h+e,Kr.s+t,Kr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Kr),e.getHSL(Pu);const i=zd(Kr.h,Pu.h,t),o=zd(Kr.s,Pu.s,t),a=zd(Kr.l,Pu.l,t);return this.setHSL(i,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*o,this.g=a[1]*t+a[4]*i+a[7]*o,this.b=a[2]*t+a[5]*i+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new Nt;Nt.NAMES=ky;class Qv extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Di=new oe,xr=new oe,$d=new oe,yr=new oe,Eo=new oe,To=new oe,e_=new oe,Kd=new oe,Zd=new oe,Jd=new oe,Qd=new Jt,eh=new Jt,th=new Jt;class Fi{constructor(e=new oe,t=new oe,i=new oe){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),Di.subVectors(e,t),o.cross(Di);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,i,o,a){Di.subVectors(o,t),xr.subVectors(i,t),$d.subVectors(e,t);const u=Di.dot(Di),c=Di.dot(xr),d=Di.dot($d),h=xr.dot(xr),p=xr.dot($d),v=u*h-c*c;if(v===0)return a.set(0,0,0),null;const g=1/v,x=(h*d-c*p)*g,S=(u*p-c*d)*g;return a.set(1-x-S,S,x)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,i,o,a,u,c,d){return this.getBarycoord(e,t,i,o,yr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,yr.x),d.addScaledVector(u,yr.y),d.addScaledVector(c,yr.z),d)}static getInterpolatedAttribute(e,t,i,o,a,u){return Qd.setScalar(0),eh.setScalar(0),th.setScalar(0),Qd.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,i),th.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Qd,a.x),u.addScaledVector(eh,a.y),u.addScaledVector(th,a.z),u}static isFrontFacing(e,t,i,o){return Di.subVectors(i,t),xr.subVectors(e,t),Di.cross(xr).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),Di.cross(xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,a){return Fi.getInterpolation(e,this.a,this.b,this.c,t,i,o,a)}containsPoint(e){return Fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,a=this.c;let u,c;Eo.subVectors(o,i),To.subVectors(a,i),Kd.subVectors(e,i);const d=Eo.dot(Kd),h=To.dot(Kd);if(d<=0&&h<=0)return t.copy(i);Zd.subVectors(e,o);const p=Eo.dot(Zd),v=To.dot(Zd);if(p>=0&&v<=p)return t.copy(o);const g=d*v-p*h;if(g<=0&&d>=0&&p<=0)return u=d/(d-p),t.copy(i).addScaledVector(Eo,u);Jd.subVectors(e,a);const x=Eo.dot(Jd),S=To.dot(Jd);if(S>=0&&x<=S)return t.copy(a);const T=x*h-d*S;if(T<=0&&h>=0&&S<=0)return c=h/(h-S),t.copy(i).addScaledVector(To,c);const _=p*S-x*v;if(_<=0&&v-p>=0&&x-S>=0)return e_.subVectors(a,o),c=(v-p)/(v-p+(x-S)),t.copy(o).addScaledVector(e_,c);const M=1/(_+T+g);return u=T*M,c=g*M,t.copy(i).addScaledVector(Eo,u).addScaledVector(To,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class cl{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let u=0,c=a.count;u<c;u++)e.isMesh===!0?e.getVertexPosition(u,Li):Li.fromBufferAttribute(a,u),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Du.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Du.copy(i.boundingBox)),Du.applyMatrix4(e.matrixWorld),this.union(Du)}const o=e.children;for(let a=0,u=o.length;a<u;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),Lu.subVectors(this.max,Ua),wo.subVectors(e.a,Ua),Ao.subVectors(e.b,Ua),bo.subVectors(e.c,Ua),Zr.subVectors(Ao,wo),Jr.subVectors(bo,Ao),Ts.subVectors(wo,bo);let t=[0,-Zr.z,Zr.y,0,-Jr.z,Jr.y,0,-Ts.z,Ts.y,Zr.z,0,-Zr.x,Jr.z,0,-Jr.x,Ts.z,0,-Ts.x,-Zr.y,Zr.x,0,-Jr.y,Jr.x,0,-Ts.y,Ts.x,0];return!nh(t,wo,Ao,bo,Lu)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,wo,Ao,bo,Lu))?!1:(Nu.crossVectors(Zr,Jr),t=[Nu.x,Nu.y,Nu.z],nh(t,wo,Ao,bo,Lu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Sr=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Li=new oe,Du=new cl,wo=new oe,Ao=new oe,bo=new oe,Zr=new oe,Jr=new oe,Ts=new oe,Ua=new oe,Lu=new oe,Nu=new oe,ws=new oe;function nh(n,e,t,i,o){for(let a=0,u=n.length-3;a<=u;a+=3){ws.fromArray(n,a);const c=o.x*Math.abs(ws.x)+o.y*Math.abs(ws.y)+o.z*Math.abs(ws.z),d=e.dot(ws),h=t.dot(ws),p=i.dot(ws);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>c)return!1}return!0}const on=new oe,Iu=new pt;let hA=0;class Bi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bv,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Iu.fromBufferAttribute(this,t),Iu.applyMatrix3(e),this.setXY(t,Iu.x,Iu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Na(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Na(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Na(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Na(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Na(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),i=Xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),i=Xn(i,this.array),o=Xn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,a){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),i=Xn(i,this.array),o=Xn(o,this.array),a=Xn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bv&&(e.usage=this.usage),e}}class By extends Bi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Vy extends Bi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Vi extends Bi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const pA=new cl,Fa=new oe,ih=new oe;class zc{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):pA.setFromPoints(e).getCenter(i);let o=0;for(let a=0,u=e.length;a<u;a++)o=Math.max(o,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);const t=Fa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(Fa,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(ih)),this.expandByPoint(Fa.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let mA=0;const gi=new nn,rh=new Kn,Co=new oe,ii=new cl,Oa=new cl,vn=new oe;class Gi extends Xo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mA++}),this.uuid=ul(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($1(e)?Vy:By)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new gt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,i){return gi.makeTranslation(e,t,i),this.applyMatrix4(gi),this}scale(e,t,i){return gi.makeScale(e,t,i),this.applyMatrix4(gi),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,a=e.length;o<a;o++){const u=e[o];i.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Vi(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const a=t[i];ii.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let a=0,u=t.length;a<u;a++){const c=t[a];Oa.setFromBufferAttribute(c),this.morphTargetsRelative?(vn.addVectors(ii.min,Oa.min),ii.expandByPoint(vn),vn.addVectors(ii.max,Oa.max),ii.expandByPoint(vn)):(ii.expandByPoint(Oa.min),ii.expandByPoint(Oa.max))}ii.getCenter(i);let o=0;for(let a=0,u=e.count;a<u;a++)vn.fromBufferAttribute(e,a),o=Math.max(o,i.distanceToSquared(vn));if(t)for(let a=0,u=t.length;a<u;a++){const c=t[a],d=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)vn.fromBufferAttribute(c,h),d&&(Co.fromBufferAttribute(e,h),vn.add(Co)),o=Math.max(o,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bi(new Float32Array(4*i.count),4));const u=this.getAttribute("tangent"),c=[],d=[];for(let w=0;w<i.count;w++)c[w]=new oe,d[w]=new oe;const h=new oe,p=new oe,v=new oe,g=new pt,x=new pt,S=new pt,T=new oe,_=new oe;function M(w,D,W){h.fromBufferAttribute(i,w),p.fromBufferAttribute(i,D),v.fromBufferAttribute(i,W),g.fromBufferAttribute(a,w),x.fromBufferAttribute(a,D),S.fromBufferAttribute(a,W),p.sub(h),v.sub(h),x.sub(g),S.sub(g);const O=1/(x.x*S.y-S.x*x.y);isFinite(O)&&(T.copy(p).multiplyScalar(S.y).addScaledVector(v,-x.y).multiplyScalar(O),_.copy(v).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(O),c[w].add(T),c[D].add(T),c[W].add(T),d[w].add(_),d[D].add(_),d[W].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let w=0,D=A.length;w<D;++w){const W=A[w],O=W.start,$=W.count;for(let Z=O,ee=O+$;Z<ee;Z+=3)M(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}const P=new oe,C=new oe,N=new oe,I=new oe;function F(w){N.fromBufferAttribute(o,w),I.copy(N);const D=c[w];P.copy(D),P.sub(N.multiplyScalar(N.dot(D))).normalize(),C.crossVectors(I,D);const O=C.dot(d[w])<0?-1:1;u.setXYZW(w,P.x,P.y,P.z,O)}for(let w=0,D=A.length;w<D;++w){const W=A[w],O=W.start,$=W.count;for(let Z=O,ee=O+$;Z<ee;Z+=3)F(e.getX(Z+0)),F(e.getX(Z+1)),F(e.getX(Z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,x=i.count;g<x;g++)i.setXYZ(g,0,0,0);const o=new oe,a=new oe,u=new oe,c=new oe,d=new oe,h=new oe,p=new oe,v=new oe;if(e)for(let g=0,x=e.count;g<x;g+=3){const S=e.getX(g+0),T=e.getX(g+1),_=e.getX(g+2);o.fromBufferAttribute(t,S),a.fromBufferAttribute(t,T),u.fromBufferAttribute(t,_),p.subVectors(u,a),v.subVectors(o,a),p.cross(v),c.fromBufferAttribute(i,S),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,_),c.add(p),d.add(p),h.add(p),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(T,d.x,d.y,d.z),i.setXYZ(_,h.x,h.y,h.z)}else for(let g=0,x=t.count;g<x;g+=3)o.fromBufferAttribute(t,g+0),a.fromBufferAttribute(t,g+1),u.fromBufferAttribute(t,g+2),p.subVectors(u,a),v.subVectors(o,a),p.cross(v),i.setXYZ(g+0,p.x,p.y,p.z),i.setXYZ(g+1,p.x,p.y,p.z),i.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(c,d){const h=c.array,p=c.itemSize,v=c.normalized,g=new h.constructor(d.length*p);let x=0,S=0;for(let T=0,_=d.length;T<_;T++){c.isInterleavedBufferAttribute?x=d[T]*c.data.stride+c.offset:x=d[T]*p;for(let M=0;M<p;M++)g[S++]=h[x++]}return new Bi(g,p,v)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gi,i=this.index.array,o=this.attributes;for(const c in o){const d=o[c],h=e(d,i);t.setAttribute(c,h)}const a=this.morphAttributes;for(const c in a){const d=[],h=a[c];for(let p=0,v=h.length;p<v;p++){const g=h[p],x=e(g,i);d.push(x)}t.morphAttributes[c]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let c=0,d=u.length;c<d;c++){const h=u[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const d in i){const h=i[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let a=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let v=0,g=h.length;v<g;v++){const x=h[v];p.push(x.toJSON(e.data))}p.length>0&&(o[d]=p,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const o=e.attributes;for(const h in o){const p=o[h];this.setAttribute(h,p.clone(t))}const a=e.morphAttributes;for(const h in a){const p=[],v=a[h];for(let g=0,x=v.length;g<x;g++)p.push(v[g].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,p=u.length;h<p;h++){const v=u[h];this.addGroup(v.start,v.count,v.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let gA=0;class fl extends Xo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gA++}),this.uuid=ul(),this.name="",this.type="Material",this.blending=Fo,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=Bh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fo&&(i.blending=this.blending),this.side!==os&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kh&&(i.blendSrc=this.blendSrc),this.blendDst!==Bh&&(i.blendDst=this.blendDst),this.blendEquation!==Ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kv&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_o&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_o&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_o&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(a){const u=[];for(const c in a){const d=a[c];delete d.metadata,u.push(d)}return u}if(t){const a=o(e.textures),u=o(e.images);a.length>0&&(i.textures=a),u.length>0&&(i.images=u)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let a=0;a!==o;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Mr=new oe,sh=new oe,Uu=new oe,Qr=new oe,oh=new oe,Fu=new oe,ah=new oe;class zy{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){sh.copy(e).add(t).multiplyScalar(.5),Uu.copy(t).sub(e).normalize(),Qr.copy(this.origin).sub(sh);const a=e.distanceTo(t)*.5,u=-this.direction.dot(Uu),c=Qr.dot(this.direction),d=-Qr.dot(Uu),h=Qr.lengthSq(),p=Math.abs(1-u*u);let v,g,x,S;if(p>0)if(v=u*d-c,g=u*c-d,S=a*p,v>=0)if(g>=-S)if(g<=S){const T=1/p;v*=T,g*=T,x=v*(v+u*g+2*c)+g*(u*v+g+2*d)+h}else g=a,v=Math.max(0,-(u*g+c)),x=-v*v+g*(g+2*d)+h;else g=-a,v=Math.max(0,-(u*g+c)),x=-v*v+g*(g+2*d)+h;else g<=-S?(v=Math.max(0,-(-u*a+c)),g=v>0?-a:Math.min(Math.max(-a,-d),a),x=-v*v+g*(g+2*d)+h):g<=S?(v=0,g=Math.min(Math.max(-a,-d),a),x=g*(g+2*d)+h):(v=Math.max(0,-(u*a+c)),g=v>0?a:Math.min(Math.max(-a,-d),a),x=-v*v+g*(g+2*d)+h);else g=u>0?-a:a,v=Math.max(0,-(u*g+c)),x=-v*v+g*(g+2*d)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(sh).addScaledVector(Uu,g),x}intersectSphere(e,t){Mr.subVectors(e.center,this.origin);const i=Mr.dot(this.direction),o=Mr.dot(Mr)-i*i,a=e.radius*e.radius;if(o>a)return null;const u=Math.sqrt(a-o),c=i-u,d=i+u;return d<0?null:c<0?this.at(d,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,a,u,c,d;const h=1/this.direction.x,p=1/this.direction.y,v=1/this.direction.z,g=this.origin;return h>=0?(i=(e.min.x-g.x)*h,o=(e.max.x-g.x)*h):(i=(e.max.x-g.x)*h,o=(e.min.x-g.x)*h),p>=0?(a=(e.min.y-g.y)*p,u=(e.max.y-g.y)*p):(a=(e.max.y-g.y)*p,u=(e.min.y-g.y)*p),i>u||a>o||((a>i||isNaN(i))&&(i=a),(u<o||isNaN(o))&&(o=u),v>=0?(c=(e.min.z-g.z)*v,d=(e.max.z-g.z)*v):(c=(e.max.z-g.z)*v,d=(e.min.z-g.z)*v),i>d||c>o)||((c>i||i!==i)&&(i=c),(d<o||o!==o)&&(o=d),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,i,o,a){oh.subVectors(t,e),Fu.subVectors(i,e),ah.crossVectors(oh,Fu);let u=this.direction.dot(ah),c;if(u>0){if(o)return null;c=1}else if(u<0)c=-1,u=-u;else return null;Qr.subVectors(this.origin,e);const d=c*this.direction.dot(Fu.crossVectors(Qr,Fu));if(d<0)return null;const h=c*this.direction.dot(oh.cross(Qr));if(h<0||d+h>u)return null;const p=-c*Qr.dot(ah);return p<0?null:this.at(p/u,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hy extends fl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=xy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const t_=new nn,As=new zy,Ou=new zc,n_=new oe,ku=new oe,Bu=new oe,Vu=new oe,lh=new oe,zu=new oe,i_=new oe,Hu=new oe;class Si extends Kn{constructor(e=new Gi,t=new Hy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){const c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,a=i.morphAttributes.position,u=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const c=this.morphTargetInfluences;if(a&&c){zu.set(0,0,0);for(let d=0,h=a.length;d<h;d++){const p=c[d],v=a[d];p!==0&&(lh.fromBufferAttribute(v,e),u?zu.addScaledVector(lh,p):zu.addScaledVector(lh.sub(t),p))}t.add(zu)}return t}raycast(e,t){const i=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ou.copy(i.boundingSphere),Ou.applyMatrix4(a),As.copy(e.ray).recast(e.near),!(Ou.containsPoint(As.origin)===!1&&(As.intersectSphere(Ou,n_)===null||As.origin.distanceToSquared(n_)>(e.far-e.near)**2))&&(t_.copy(a).invert(),As.copy(e.ray).applyMatrix4(t_),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let o;const a=this.geometry,u=this.material,c=a.index,d=a.attributes.position,h=a.attributes.uv,p=a.attributes.uv1,v=a.attributes.normal,g=a.groups,x=a.drawRange;if(c!==null)if(Array.isArray(u))for(let S=0,T=g.length;S<T;S++){const _=g[S],M=u[_.materialIndex],A=Math.max(_.start,x.start),P=Math.min(c.count,Math.min(_.start+_.count,x.start+x.count));for(let C=A,N=P;C<N;C+=3){const I=c.getX(C),F=c.getX(C+1),w=c.getX(C+2);o=Gu(this,M,e,i,h,p,v,I,F,w),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const S=Math.max(0,x.start),T=Math.min(c.count,x.start+x.count);for(let _=S,M=T;_<M;_+=3){const A=c.getX(_),P=c.getX(_+1),C=c.getX(_+2);o=Gu(this,u,e,i,h,p,v,A,P,C),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let S=0,T=g.length;S<T;S++){const _=g[S],M=u[_.materialIndex],A=Math.max(_.start,x.start),P=Math.min(d.count,Math.min(_.start+_.count,x.start+x.count));for(let C=A,N=P;C<N;C+=3){const I=C,F=C+1,w=C+2;o=Gu(this,M,e,i,h,p,v,I,F,w),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const S=Math.max(0,x.start),T=Math.min(d.count,x.start+x.count);for(let _=S,M=T;_<M;_+=3){const A=_,P=_+1,C=_+2;o=Gu(this,u,e,i,h,p,v,A,P,C),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}}}function vA(n,e,t,i,o,a,u,c){let d;if(e.side===$n?d=i.intersectTriangle(u,a,o,!0,c):d=i.intersectTriangle(o,a,u,e.side===os,c),d===null)return null;Hu.copy(c),Hu.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Hu);return h<t.near||h>t.far?null:{distance:h,point:Hu.clone(),object:n}}function Gu(n,e,t,i,o,a,u,c,d,h){n.getVertexPosition(c,ku),n.getVertexPosition(d,Bu),n.getVertexPosition(h,Vu);const p=vA(n,e,t,i,ku,Bu,Vu,i_);if(p){const v=new oe;Fi.getBarycoord(i_,ku,Bu,Vu,v),o&&(p.uv=Fi.getInterpolatedAttribute(o,c,d,h,v,new pt)),a&&(p.uv1=Fi.getInterpolatedAttribute(a,c,d,h,v,new pt)),u&&(p.normal=Fi.getInterpolatedAttribute(u,c,d,h,v,new oe),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const g={a:c,b:d,c:h,normal:new oe,materialIndex:0};Fi.getNormal(ku,Bu,Vu,g.normal),p.face=g,p.barycoord=v}return p}class Gy extends On{constructor(e=null,t=1,i=1,o,a,u,c,d,h=Sn,p=Sn,v,g){super(null,u,c,d,h,p,o,a,v,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const uh=new oe,_A=new oe,xA=new gt;class Ds{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=uh.subVectors(i,t).cross(_A.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(uh),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/o;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||xA.getNormalMatrix(e),o=this.coplanarPoint(uh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bs=new zc,yA=new pt(.5,.5),Wu=new oe;class Wy{constructor(e=new Ds,t=new Ds,i=new Ds,o=new Ds,a=new Ds,u=new Ds){this.planes=[e,t,i,o,a,u]}set(e,t,i,o,a,u){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(o),c[4].copy(a),c[5].copy(u),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=er,i=!1){const o=this.planes,a=e.elements,u=a[0],c=a[1],d=a[2],h=a[3],p=a[4],v=a[5],g=a[6],x=a[7],S=a[8],T=a[9],_=a[10],M=a[11],A=a[12],P=a[13],C=a[14],N=a[15];if(o[0].setComponents(h-u,x-p,M-S,N-A).normalize(),o[1].setComponents(h+u,x+p,M+S,N+A).normalize(),o[2].setComponents(h+c,x+v,M+T,N+P).normalize(),o[3].setComponents(h-c,x-v,M-T,N-P).normalize(),i)o[4].setComponents(d,g,_,C).normalize(),o[5].setComponents(h-d,x-g,M-_,N-C).normalize();else if(o[4].setComponents(h-d,x-g,M-_,N-C).normalize(),t===er)o[5].setComponents(h+d,x+g,M+_,N+C).normalize();else if(t===yc)o[5].setComponents(d,g,_,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);const t=yA.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(Wu.x=o.normal.x>0?e.max.x:e.min.x,Wu.y=o.normal.y>0?e.max.y:e.min.y,Wu.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Wu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class SA extends fl{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ec=new oe,Tc=new oe,r_=new nn,ka=new zy,ju=new zc,ch=new oe,s_=new oe;class MA extends Kn{constructor(e=new Gi,t=new SA){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,a=t.count;o<a;o++)Ec.fromBufferAttribute(t,o-1),Tc.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Ec.distanceTo(Tc);e.setAttribute("lineDistance",new Vi(i,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,a=e.params.Line.threshold,u=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ju.copy(i.boundingSphere),ju.applyMatrix4(o),ju.radius+=a,e.ray.intersectsSphere(ju)===!1)return;r_.copy(o).invert(),ka.copy(e.ray).applyMatrix4(r_);const c=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,h=this.isLineSegments?2:1,p=i.index,g=i.attributes.position;if(p!==null){const x=Math.max(0,u.start),S=Math.min(p.count,u.start+u.count);for(let T=x,_=S-1;T<_;T+=h){const M=p.getX(T),A=p.getX(T+1),P=Xu(this,e,ka,d,M,A,T);P&&t.push(P)}if(this.isLineLoop){const T=p.getX(S-1),_=p.getX(x),M=Xu(this,e,ka,d,T,_,S-1);M&&t.push(M)}}else{const x=Math.max(0,u.start),S=Math.min(g.count,u.start+u.count);for(let T=x,_=S-1;T<_;T+=h){const M=Xu(this,e,ka,d,T,T+1,T);M&&t.push(M)}if(this.isLineLoop){const T=Xu(this,e,ka,d,S-1,x,S-1);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){const c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Xu(n,e,t,i,o,a,u){const c=n.geometry.attributes.position;if(Ec.fromBufferAttribute(c,o),Tc.fromBufferAttribute(c,a),t.distanceSqToSegment(Ec,Tc,ch,s_)>i)return;ch.applyMatrix4(n.matrixWorld);const h=e.ray.origin.distanceTo(ch);if(!(h<e.near||h>e.far))return{distance:h,point:s_.clone().applyMatrix4(n.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:n}}const o_=new oe,a_=new oe;class EA extends MA{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let o=0,a=t.count;o<a;o+=2)o_.fromBufferAttribute(t,o),a_.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+o_.distanceTo(a_);e.setAttribute("lineDistance",new Vi(i,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jy extends On{constructor(e=[],t=js,i,o,a,u,c,d,h,p){super(e,t,i,o,a,u,c,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qa extends On{constructor(e,t,i=ir,o,a,u,c=Sn,d=Sn,h,p=Ar,v=1){if(p!==Ar&&p!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:v};super(g,o,a,u,c,d,p,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class TA extends Qa{constructor(e,t=ir,i=js,o,a,u=Sn,c=Sn,d,h=Ar){const p={width:e,height:e,depth:1},v=[p,p,p,p,p,p];super(e,e,t,i,o,a,u,c,d,h),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xy extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dl extends Gi{constructor(e=1,t=1,i=1,o=1,a=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:a,depthSegments:u};const c=this;o=Math.floor(o),a=Math.floor(a),u=Math.floor(u);const d=[],h=[],p=[],v=[];let g=0,x=0;S("z","y","x",-1,-1,i,t,e,u,a,0),S("z","y","x",1,-1,i,t,-e,u,a,1),S("x","z","y",1,1,e,i,t,o,u,2),S("x","z","y",1,-1,e,i,-t,o,u,3),S("x","y","z",1,-1,e,t,i,o,a,4),S("x","y","z",-1,-1,e,t,-i,o,a,5),this.setIndex(d),this.setAttribute("position",new Vi(h,3)),this.setAttribute("normal",new Vi(p,3)),this.setAttribute("uv",new Vi(v,2));function S(T,_,M,A,P,C,N,I,F,w,D){const W=C/F,O=N/w,$=C/2,Z=N/2,ee=I/2,Q=F+1,X=w+1;let q=0,G=0;const ne=new oe;for(let ue=0;ue<X;ue++){const k=ue*O-Z;for(let Y=0;Y<Q;Y++){const Ce=Y*W-$;ne[T]=Ce*A,ne[_]=k*P,ne[M]=ee,h.push(ne.x,ne.y,ne.z),ne[T]=0,ne[_]=0,ne[M]=I>0?1:-1,p.push(ne.x,ne.y,ne.z),v.push(Y/F),v.push(1-ue/w),q+=1}}for(let ue=0;ue<w;ue++)for(let k=0;k<F;k++){const Y=g+k+Q*ue,Ce=g+k+Q*(ue+1),ke=g+(k+1)+Q*(ue+1),$e=g+(k+1)+Q*ue;d.push(Y,Ce,$e),d.push(Ce,ke,$e),G+=6}c.addGroup(x,G,D),x+=G,g+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class zs extends Gi{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const a=e/2,u=t/2,c=Math.floor(i),d=Math.floor(o),h=c+1,p=d+1,v=e/c,g=t/d,x=[],S=[],T=[],_=[];for(let M=0;M<p;M++){const A=M*g-u;for(let P=0;P<h;P++){const C=P*v-a;S.push(C,-A,0),T.push(0,0,1),_.push(P/c),_.push(1-M/d)}}for(let M=0;M<d;M++)for(let A=0;A<c;A++){const P=A+h*M,C=A+h*(M+1),N=A+1+h*(M+1),I=A+1+h*M;x.push(P,C,I),x.push(C,N,I)}this.setIndex(x),this.setAttribute("position",new Vi(S,3)),this.setAttribute("normal",new Vi(T,3)),this.setAttribute("uv",new Vi(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.width,e.height,e.widthSegments,e.heightSegments)}}function Go(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function In(n){const e={};for(let t=0;t<n.length;t++){const i=Go(n[t]);for(const o in i)e[o]=i[o]}return e}function wA(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const AA={clone:Go,merge:In};var bA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,CA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sr extends fl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bA,this.fragmentShader=CA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Go(e.uniforms),this.uniformsGroups=wA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ga extends sr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class RA extends fl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class PA extends fl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const qu=new oe,Yu=new qo,$i=new oe;class wc extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qu,Yu,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qu,Yu,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(qu,Yu,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qu,Yu,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const es=new oe,l_=new pt,u_=new pt;class Ui extends wc{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bp*2*Math.atan(Math.tan(Vd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,l_,u_),t.subVectors(u_,l_)}setViewOffset(e,t,i,o,a,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vd*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,a=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,h=u.fullHeight;a+=u.offsetX*o/d,t-=u.offsetY*i/h,o*=u.width/d,i*=u.height/h}const c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Yy extends wc{constructor(e=-1,t=1,i=1,o=-1,a=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=a,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,a,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=i-e,u=i+e,c=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,u=a+h*this.view.width,c-=p*this.view.offsetY,d=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,u,c,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ro=-90,Po=1;class DA extends Kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Ui(Ro,Po,e,t);o.layers=this.layers,this.add(o);const a=new Ui(Ro,Po,e,t);a.layers=this.layers,this.add(a);const u=new Ui(Ro,Po,e,t);u.layers=this.layers,this.add(u);const c=new Ui(Ro,Po,e,t);c.layers=this.layers,this.add(c);const d=new Ui(Ro,Po,e,t);d.layers=this.layers,this.add(d);const h=new Ui(Ro,Po,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,a,u,c,d]=t;for(const h of t)this.remove(h);if(e===er)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===yc)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,u,c,d,h,p]=this.children,v=e.getRenderTarget(),g=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const T=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(i,2,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(i,4,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=T,e.setRenderTarget(i,5,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(v,g,x),e.xr.enabled=S,i.texture.needsPMREMUpdate=!0}}class LA extends Ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class NA{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ft("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function c_(n,e,t,i){const o=IA(i);switch(t){case Ly:return n*e;case Iy:return n*e/o.components*o.byteLength;case cm:return n*e/o.components*o.byteLength;case zo:return n*e*2/o.components*o.byteLength;case fm:return n*e*2/o.components*o.byteLength;case Ny:return n*e*3/o.components*o.byteLength;case xi:return n*e*4/o.components*o.byteLength;case dm:return n*e*4/o.components*o.byteLength;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kh:case Jh:return Math.max(n,16)*Math.max(e,8)/4;case $h:case Zh:return Math.max(n,8)*Math.max(e,8)/2;case Qh:case ep:case np:case ip:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tp:case rp:case sp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case op:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ap:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case up:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _p:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case yp:case Sp:case Mp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ep:case Tp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wp:case Ap:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function IA(n){switch(n){case _i:case Cy:return{byteLength:1,components:1};case Za:case Ry:case rr:return{byteLength:2,components:1};case lm:case um:return{byteLength:2,components:4};case ir:case am:case Oi:return{byteLength:4,components:1};case Py:case Dy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:om}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=om);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $y(){let n=null,e=!1,t=null,i=null;function o(a,u){t(a,u),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function UA(n){const e=new WeakMap;function t(c,d){const h=c.array,p=c.usage,v=h.byteLength,g=n.createBuffer();n.bindBuffer(d,g),n.bufferData(d,h,p),c.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:v}}function i(c,d,h){const p=d.array,v=d.updateRanges;if(n.bindBuffer(h,c),v.length===0)n.bufferSubData(h,0,p);else{v.sort((x,S)=>x.start-S.start);let g=0;for(let x=1;x<v.length;x++){const S=v[g],T=v[x];T.start<=S.start+S.count+1?S.count=Math.max(S.count,T.start+T.count-S.start):(++g,v[g]=T)}v.length=g+1;for(let x=0,S=v.length;x<S;x++){const T=v[x];n.bufferSubData(h,T.start*p.BYTES_PER_ELEMENT,p,T.start,T.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=e.get(c);d&&(n.deleteBuffer(d.buffer),e.delete(c))}function u(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,d));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,d),h.version=c.version}}return{get:o,remove:a,update:u}}var FA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OA=`#ifdef USE_ALPHAHASH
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
#endif`,kA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HA=`#ifdef USE_AOMAP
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
#endif`,GA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WA=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,XA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$A=`#ifdef USE_IRIDESCENCE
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
#endif`,KA=`#ifdef USE_BUMPMAP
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
#endif`,ZA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sb=`#define PI 3.141592653589793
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
} // validated`,ob=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ab=`vec3 transformedNormal = objectNormal;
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
#endif`,lb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ub=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,db="gl_FragColor = linearToOutputTexel( gl_FragColor );",hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pb=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gb=`#ifdef USE_ENVMAP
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
#endif`,vb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_b=`#ifdef USE_ENVMAP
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
#endif`,xb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eb=`#ifdef USE_GRADIENTMAP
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
}`,Tb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bb=`uniform bool receiveShadow;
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
#endif`,Cb=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Rb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Db=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ib=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ub=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Ob=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jb=`#if defined( USE_POINTS_UV )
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
#endif`,Xb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$b=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zb=`#ifdef USE_MORPHTARGETS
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
#endif`,Jb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eC=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rC=`#ifdef USE_NORMALMAP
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
#endif`,sC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cC=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vC=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_C=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yC=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,SC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MC=`#ifdef USE_SKINNING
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
#endif`,EC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TC=`#ifdef USE_SKINNING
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
#endif`,wC=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AC=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bC=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CC=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RC=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,PC=`#ifdef USE_TRANSMISSION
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
#endif`,DC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const UC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FC=`uniform sampler2D t2D;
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
}`,OC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kC=`#ifdef ENVMAP_TYPE_CUBE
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
}`,BC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zC=`#include <common>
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
}`,HC=`#if DEPTH_PACKING == 3200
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
}`,GC=`#define DISTANCE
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
}`,WC=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,XC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qC=`uniform float scale;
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
}`,YC=`uniform vec3 diffuse;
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
}`,$C=`#include <common>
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
}`,KC=`uniform vec3 diffuse;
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
}`,ZC=`#define LAMBERT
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
}`,JC=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,QC=`#define MATCAP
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
}`,eR=`#define MATCAP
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
}`,tR=`#define NORMAL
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
}`,nR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,iR=`#define PHONG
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
}`,rR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,sR=`#define STANDARD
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
}`,oR=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,aR=`#define TOON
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
}`,lR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,uR=`uniform float size;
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
}`,cR=`uniform vec3 diffuse;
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
}`,fR=`#include <common>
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
}`,dR=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,hR=`uniform float rotation;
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
}`,pR=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:FA,alphahash_pars_fragment:OA,alphamap_fragment:kA,alphamap_pars_fragment:BA,alphatest_fragment:VA,alphatest_pars_fragment:zA,aomap_fragment:HA,aomap_pars_fragment:GA,batching_pars_vertex:WA,batching_vertex:jA,begin_vertex:XA,beginnormal_vertex:qA,bsdfs:YA,iridescence_fragment:$A,bumpmap_pars_fragment:KA,clipping_planes_fragment:ZA,clipping_planes_pars_fragment:JA,clipping_planes_pars_vertex:QA,clipping_planes_vertex:eb,color_fragment:tb,color_pars_fragment:nb,color_pars_vertex:ib,color_vertex:rb,common:sb,cube_uv_reflection_fragment:ob,defaultnormal_vertex:ab,displacementmap_pars_vertex:lb,displacementmap_vertex:ub,emissivemap_fragment:cb,emissivemap_pars_fragment:fb,colorspace_fragment:db,colorspace_pars_fragment:hb,envmap_fragment:pb,envmap_common_pars_fragment:mb,envmap_pars_fragment:gb,envmap_pars_vertex:vb,envmap_physical_pars_fragment:Cb,envmap_vertex:_b,fog_vertex:xb,fog_pars_vertex:yb,fog_fragment:Sb,fog_pars_fragment:Mb,gradientmap_pars_fragment:Eb,lightmap_pars_fragment:Tb,lights_lambert_fragment:wb,lights_lambert_pars_fragment:Ab,lights_pars_begin:bb,lights_toon_fragment:Rb,lights_toon_pars_fragment:Pb,lights_phong_fragment:Db,lights_phong_pars_fragment:Lb,lights_physical_fragment:Nb,lights_physical_pars_fragment:Ib,lights_fragment_begin:Ub,lights_fragment_maps:Fb,lights_fragment_end:Ob,logdepthbuf_fragment:kb,logdepthbuf_pars_fragment:Bb,logdepthbuf_pars_vertex:Vb,logdepthbuf_vertex:zb,map_fragment:Hb,map_pars_fragment:Gb,map_particle_fragment:Wb,map_particle_pars_fragment:jb,metalnessmap_fragment:Xb,metalnessmap_pars_fragment:qb,morphinstance_vertex:Yb,morphcolor_vertex:$b,morphnormal_vertex:Kb,morphtarget_pars_vertex:Zb,morphtarget_vertex:Jb,normal_fragment_begin:Qb,normal_fragment_maps:eC,normal_pars_fragment:tC,normal_pars_vertex:nC,normal_vertex:iC,normalmap_pars_fragment:rC,clearcoat_normal_fragment_begin:sC,clearcoat_normal_fragment_maps:oC,clearcoat_pars_fragment:aC,iridescence_pars_fragment:lC,opaque_fragment:uC,packing:cC,premultiplied_alpha_fragment:fC,project_vertex:dC,dithering_fragment:hC,dithering_pars_fragment:pC,roughnessmap_fragment:mC,roughnessmap_pars_fragment:gC,shadowmap_pars_fragment:vC,shadowmap_pars_vertex:_C,shadowmap_vertex:xC,shadowmask_pars_fragment:yC,skinbase_vertex:SC,skinning_pars_vertex:MC,skinning_vertex:EC,skinnormal_vertex:TC,specularmap_fragment:wC,specularmap_pars_fragment:AC,tonemapping_fragment:bC,tonemapping_pars_fragment:CC,transmission_fragment:RC,transmission_pars_fragment:PC,uv_pars_fragment:DC,uv_pars_vertex:LC,uv_vertex:NC,worldpos_vertex:IC,background_vert:UC,background_frag:FC,backgroundCube_vert:OC,backgroundCube_frag:kC,cube_vert:BC,cube_frag:VC,depth_vert:zC,depth_frag:HC,distance_vert:GC,distance_frag:WC,equirect_vert:jC,equirect_frag:XC,linedashed_vert:qC,linedashed_frag:YC,meshbasic_vert:$C,meshbasic_frag:KC,meshlambert_vert:ZC,meshlambert_frag:JC,meshmatcap_vert:QC,meshmatcap_frag:eR,meshnormal_vert:tR,meshnormal_frag:nR,meshphong_vert:iR,meshphong_frag:rR,meshphysical_vert:sR,meshphysical_frag:oR,meshtoon_vert:aR,meshtoon_frag:lR,points_vert:uR,points_frag:cR,shadow_vert:fR,shadow_frag:dR,sprite_vert:hR,sprite_frag:pR},Ne={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Ji={basic:{uniforms:In([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:In([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:In([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:In([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:In([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Nt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:In([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:In([Ne.points,Ne.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:In([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:In([Ne.common,Ne.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:In([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:In([Ne.sprite,Ne.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:In([Ne.common,Ne.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:In([Ne.lights,Ne.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ji.physical={uniforms:In([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const $u={r:0,b:0,g:0},Cs=new br,mR=new nn;function gR(n,e,t,i,o,a){const u=new Nt(0);let c=o===!0?0:1,d,h,p=null,v=0,g=null;function x(A){let P=A.isScene===!0?A.background:null;if(P&&P.isTexture){const C=A.backgroundBlurriness>0;P=e.get(P,C)}return P}function S(A){let P=!1;const C=x(A);C===null?_(u,c):C&&C.isColor&&(_(C,1),P=!0);const N=n.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(A,P){const C=x(P);C&&(C.isCubeTexture||C.mapping===Vc)?(h===void 0&&(h=new Si(new dl(1,1,1),new sr({name:"BackgroundCubeMaterial",uniforms:Go(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,I,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Cs.copy(P.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mR.makeRotationFromEuler(Cs)),h.material.toneMapped=Ct.getTransfer(C.colorSpace)!==Ft,(p!==C||v!==C.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,p=C,v=C.version,g=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(d===void 0&&(d=new Si(new zs(2,2),new sr({name:"BackgroundMaterial",uniforms:Go(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(d)),d.material.uniforms.t2D.value=C,d.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,d.material.toneMapped=Ct.getTransfer(C.colorSpace)!==Ft,C.matrixAutoUpdate===!0&&C.updateMatrix(),d.material.uniforms.uvTransform.value.copy(C.matrix),(p!==C||v!==C.version||g!==n.toneMapping)&&(d.material.needsUpdate=!0,p=C,v=C.version,g=n.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null))}function _(A,P){A.getRGB($u,qy(n)),t.buffers.color.setClear($u.r,$u.g,$u.b,P,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return u},setClearColor:function(A,P=1){u.set(A),c=P,_(u,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,_(u,c)},render:S,addToRenderList:T,dispose:M}}function vR(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=g(null);let a=o,u=!1;function c(O,$,Z,ee,Q){let X=!1;const q=v(O,ee,Z,$);a!==q&&(a=q,h(a.object)),X=x(O,ee,Z,Q),X&&S(O,ee,Z,Q),Q!==null&&e.update(Q,n.ELEMENT_ARRAY_BUFFER),(X||u)&&(u=!1,C(O,$,Z,ee),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function d(){return n.createVertexArray()}function h(O){return n.bindVertexArray(O)}function p(O){return n.deleteVertexArray(O)}function v(O,$,Z,ee){const Q=ee.wireframe===!0;let X=i[$.id];X===void 0&&(X={},i[$.id]=X);const q=O.isInstancedMesh===!0?O.id:0;let G=X[q];G===void 0&&(G={},X[q]=G);let ne=G[Z.id];ne===void 0&&(ne={},G[Z.id]=ne);let ue=ne[Q];return ue===void 0&&(ue=g(d()),ne[Q]=ue),ue}function g(O){const $=[],Z=[],ee=[];for(let Q=0;Q<t;Q++)$[Q]=0,Z[Q]=0,ee[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:Z,attributeDivisors:ee,object:O,attributes:{},index:null}}function x(O,$,Z,ee){const Q=a.attributes,X=$.attributes;let q=0;const G=Z.getAttributes();for(const ne in G)if(G[ne].location>=0){const k=Q[ne];let Y=X[ne];if(Y===void 0&&(ne==="instanceMatrix"&&O.instanceMatrix&&(Y=O.instanceMatrix),ne==="instanceColor"&&O.instanceColor&&(Y=O.instanceColor)),k===void 0||k.attribute!==Y||Y&&k.data!==Y.data)return!0;q++}return a.attributesNum!==q||a.index!==ee}function S(O,$,Z,ee){const Q={},X=$.attributes;let q=0;const G=Z.getAttributes();for(const ne in G)if(G[ne].location>=0){let k=X[ne];k===void 0&&(ne==="instanceMatrix"&&O.instanceMatrix&&(k=O.instanceMatrix),ne==="instanceColor"&&O.instanceColor&&(k=O.instanceColor));const Y={};Y.attribute=k,k&&k.data&&(Y.data=k.data),Q[ne]=Y,q++}a.attributes=Q,a.attributesNum=q,a.index=ee}function T(){const O=a.newAttributes;for(let $=0,Z=O.length;$<Z;$++)O[$]=0}function _(O){M(O,0)}function M(O,$){const Z=a.newAttributes,ee=a.enabledAttributes,Q=a.attributeDivisors;Z[O]=1,ee[O]===0&&(n.enableVertexAttribArray(O),ee[O]=1),Q[O]!==$&&(n.vertexAttribDivisor(O,$),Q[O]=$)}function A(){const O=a.newAttributes,$=a.enabledAttributes;for(let Z=0,ee=$.length;Z<ee;Z++)$[Z]!==O[Z]&&(n.disableVertexAttribArray(Z),$[Z]=0)}function P(O,$,Z,ee,Q,X,q){q===!0?n.vertexAttribIPointer(O,$,Z,Q,X):n.vertexAttribPointer(O,$,Z,ee,Q,X)}function C(O,$,Z,ee){T();const Q=ee.attributes,X=Z.getAttributes(),q=$.defaultAttributeValues;for(const G in X){const ne=X[G];if(ne.location>=0){let ue=Q[G];if(ue===void 0&&(G==="instanceMatrix"&&O.instanceMatrix&&(ue=O.instanceMatrix),G==="instanceColor"&&O.instanceColor&&(ue=O.instanceColor)),ue!==void 0){const k=ue.normalized,Y=ue.itemSize,Ce=e.get(ue);if(Ce===void 0)continue;const ke=Ce.buffer,$e=Ce.type,ae=Ce.bytesPerElement,ve=$e===n.INT||$e===n.UNSIGNED_INT||ue.gpuType===am;if(ue.isInterleavedBufferAttribute){const ge=ue.data,Ve=ge.stride,We=ue.offset;if(ge.isInstancedInterleavedBuffer){for(let rt=0;rt<ne.locationSize;rt++)M(ne.location+rt,ge.meshPerAttribute);O.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let rt=0;rt<ne.locationSize;rt++)_(ne.location+rt);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let rt=0;rt<ne.locationSize;rt++)P(ne.location+rt,Y/ne.locationSize,$e,k,Ve*ae,(We+Y/ne.locationSize*rt)*ae,ve)}else{if(ue.isInstancedBufferAttribute){for(let ge=0;ge<ne.locationSize;ge++)M(ne.location+ge,ue.meshPerAttribute);O.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ge=0;ge<ne.locationSize;ge++)_(ne.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let ge=0;ge<ne.locationSize;ge++)P(ne.location+ge,Y/ne.locationSize,$e,k,Y*ae,Y/ne.locationSize*ge*ae,ve)}}else if(q!==void 0){const k=q[G];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(ne.location,k);break;case 3:n.vertexAttrib3fv(ne.location,k);break;case 4:n.vertexAttrib4fv(ne.location,k);break;default:n.vertexAttrib1fv(ne.location,k)}}}}A()}function N(){D();for(const O in i){const $=i[O];for(const Z in $){const ee=$[Z];for(const Q in ee){const X=ee[Q];for(const q in X)p(X[q].object),delete X[q];delete ee[Q]}}delete i[O]}}function I(O){if(i[O.id]===void 0)return;const $=i[O.id];for(const Z in $){const ee=$[Z];for(const Q in ee){const X=ee[Q];for(const q in X)p(X[q].object),delete X[q];delete ee[Q]}}delete i[O.id]}function F(O){for(const $ in i){const Z=i[$];for(const ee in Z){const Q=Z[ee];if(Q[O.id]===void 0)continue;const X=Q[O.id];for(const q in X)p(X[q].object),delete X[q];delete Q[O.id]}}}function w(O){for(const $ in i){const Z=i[$],ee=O.isInstancedMesh===!0?O.id:0,Q=Z[ee];if(Q!==void 0){for(const X in Q){const q=Q[X];for(const G in q)p(q[G].object),delete q[G];delete Q[X]}delete Z[ee],Object.keys(Z).length===0&&delete i[$]}}}function D(){W(),u=!0,a!==o&&(a=o,h(a.object))}function W(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:c,reset:D,resetDefaultState:W,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfObject:w,releaseStatesOfProgram:F,initAttributes:T,enableAttribute:_,disableUnusedAttributes:A}}function _R(n,e,t){let i;function o(h){i=h}function a(h,p){n.drawArrays(i,h,p),t.update(p,i,1)}function u(h,p,v){v!==0&&(n.drawArraysInstanced(i,h,p,v),t.update(p,i,v))}function c(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,p,0,v);let x=0;for(let S=0;S<v;S++)x+=p[S];t.update(x,i,1)}function d(h,p,v,g){if(v===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let S=0;S<h.length;S++)u(h[S],p[S],g[S]);else{x.multiDrawArraysInstancedWEBGL(i,h,0,p,0,g,0,v);let S=0;for(let T=0;T<v;T++)S+=p[T]*g[T];t.update(S,i,1)}}this.setMode=o,this.render=a,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function xR(n,e,t,i){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(F){return!(F!==xi&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(F){const w=F===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==_i&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Oi&&!w)}function d(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=d(h);p!==h&&(ft("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const v=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),M=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),I=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:S,maxTextureSize:T,maxCubemapSize:_,maxAttributes:M,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:C,maxSamples:N,samples:I}}function yR(n){const e=this;let t=null,i=0,o=!1,a=!1;const u=new Ds,c=new gt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const x=v.length!==0||g||i!==0||o;return o=g,i=v.length,x},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(v,g){t=p(v,g,0)},this.setState=function(v,g,x){const S=v.clippingPlanes,T=v.clipIntersection,_=v.clipShadows,M=n.get(v);if(!o||S===null||S.length===0||a&&!_)a?p(null):h();else{const A=a?0:i,P=A*4;let C=M.clippingState||null;d.value=C,C=p(S,g,P,x);for(let N=0;N!==P;++N)C[N]=t[N];M.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=A}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(v,g,x,S){const T=v!==null?v.length:0;let _=null;if(T!==0){if(_=d.value,S!==!0||_===null){const M=x+T*4,A=g.matrixWorldInverse;c.getNormalMatrix(A),(_===null||_.length<M)&&(_=new Float32Array(M));for(let P=0,C=x;P!==T;++P,C+=4)u.copy(v[P]).applyMatrix4(A,c),u.normal.toArray(_,C),_[C+3]=u.constant}d.value=_,d.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,_}}const rs=4,f_=[.125,.215,.35,.446,.526,.582],Is=20,SR=256,Ba=new Yy,d_=new Nt;let fh=null,dh=0,hh=0,ph=!1;const MR=new oe;class h_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,o=100,a={}){const{size:u=256,position:c=MR}=a;fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,i,o,d,c),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(fh,dh,hh),this._renderer.xr.enabled=ph,e.scissorTest=!1,Do(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Vo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:rr,format:xi,colorSpace:Ho,depthBuffer:!1},o=p_(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=p_(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ER(a)),this._blurMaterial=wR(a,e,t),this._ggxMaterial=TR(a,e,t)}return o}_compileMaterial(e){const t=new Si(new Gi,e);this._renderer.compile(t,Ba)}_sceneToCubeUV(e,t,i,o,a){const d=new Ui(90,1,t,i),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,x=v.toneMapping;v.getClearColor(d_),v.toneMapping=tr,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(o),v.clearDepth(),v.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Si(new dl,new Hy({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1})));const T=this._backgroundBox,_=T.material;let M=!1;const A=e.background;A?A.isColor&&(_.color.copy(A),e.background=null,M=!0):(_.color.copy(d_),M=!0);for(let P=0;P<6;P++){const C=P%3;C===0?(d.up.set(0,h[P],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x+p[P],a.y,a.z)):C===1?(d.up.set(0,0,h[P]),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y+p[P],a.z)):(d.up.set(0,h[P],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y,a.z+p[P]));const N=this._cubeSize;Do(o,C*N,P>2?N:0,N,N),v.setRenderTarget(o),M&&v.render(T,d),v.render(e,d)}v.toneMapping=x,v.autoClear=g,e.background=A}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===js||e.mapping===Vo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=g_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=m_());const a=o?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=a;const c=a.uniforms;c.envMap.value=e;const d=this._cubeSize;Do(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(u,Ba)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodMeshes.length;for(let a=1;a<o;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const o=this._renderer,a=this._pingPongRenderTarget,u=this._ggxMaterial,c=this._lodMeshes[i];c.material=u;const d=u.uniforms,h=i/(this._lodMeshes.length-1),p=t/(this._lodMeshes.length-1),v=Math.sqrt(h*h-p*p),g=0+h*1.25,x=v*g,{_lodMax:S}=this,T=this._sizeLods[i],_=3*T*(i>S-rs?i-S+rs:0),M=4*(this._cubeSize-T);d.envMap.value=e.texture,d.roughness.value=x,d.mipInt.value=S-t,Do(a,_,M,3*T,2*T),o.setRenderTarget(a),o.render(c,Ba),d.envMap.value=a.texture,d.roughness.value=0,d.mipInt.value=S-i,Do(e,_,M,3*T,2*T),o.setRenderTarget(e),o.render(c,Ba)}_blur(e,t,i,o,a){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,i,o,"latitudinal",a),this._halfBlur(u,e,i,i,o,"longitudinal",a)}_halfBlur(e,t,i,o,a,u,c){const d=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Dt("blur direction must be either latitudinal or longitudinal!");const p=3,v=this._lodMeshes[o];v.material=h;const g=h.uniforms,x=this._sizeLods[i]-1,S=isFinite(a)?Math.PI/(2*x):2*Math.PI/(2*Is-1),T=a/S,_=isFinite(a)?1+Math.floor(p*T):Is;_>Is&&ft(`sigmaRadians, ${a}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Is}`);const M=[];let A=0;for(let F=0;F<Is;++F){const w=F/T,D=Math.exp(-w*w/2);M.push(D),F===0?A+=D:F<_&&(A+=2*D)}for(let F=0;F<M.length;F++)M[F]=M[F]/A;g.envMap.value=e.texture,g.samples.value=_,g.weights.value=M,g.latitudinal.value=u==="latitudinal",c&&(g.poleAxis.value=c);const{_lodMax:P}=this;g.dTheta.value=S,g.mipInt.value=P-i;const C=this._sizeLods[o],N=3*C*(o>P-rs?o-P+rs:0),I=4*(this._cubeSize-C);Do(t,N,I,3*C,2*C),d.setRenderTarget(t),d.render(v,Ba)}}function ER(n){const e=[],t=[],i=[];let o=n;const a=n-rs+1+f_.length;for(let u=0;u<a;u++){const c=Math.pow(2,o);e.push(c);let d=1/c;u>n-rs?d=f_[u-n+rs-1]:u===0&&(d=0),t.push(d);const h=1/(c-2),p=-h,v=1+h,g=[p,p,v,p,v,v,p,p,v,v,p,v],x=6,S=6,T=3,_=2,M=1,A=new Float32Array(T*S*x),P=new Float32Array(_*S*x),C=new Float32Array(M*S*x);for(let I=0;I<x;I++){const F=I%3*2/3-1,w=I>2?0:-1,D=[F,w,0,F+2/3,w,0,F+2/3,w+1,0,F,w,0,F+2/3,w+1,0,F,w+1,0];A.set(D,T*S*I),P.set(g,_*S*I);const W=[I,I,I,I,I,I];C.set(W,M*S*I)}const N=new Gi;N.setAttribute("position",new Bi(A,T)),N.setAttribute("uv",new Bi(P,_)),N.setAttribute("faceIndex",new Bi(C,M)),i.push(new Si(N,null)),o>rs&&o--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function p_(n,e,t){const i=new ki(n,e,t);return i.texture.mapping=Vc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Do(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function TR(n,e,t){return new sr({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:SR,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function wR(n,e,t){const i=new Float32Array(Is),o=new oe(0,1,0);return new sr({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function m_(){return new sr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function g_(){return new sr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}class Ky extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new jy(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new dl(5,5,5),a=new sr({name:"CubemapFromEquirect",uniforms:Go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:Tr});a.uniforms.tEquirect.value=t;const u=new Si(o,a),c=t.minFilter;return t.minFilter===Fs&&(t.minFilter=ln),new DA(1,10,this).update(e,u),t.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){const a=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,i,o);e.setRenderTarget(a)}}function AR(n){let e=new WeakMap,t=new WeakMap,i=null;function o(g,x=!1){return g==null?null:x?u(g):a(g)}function a(g){if(g&&g.isTexture){const x=g.mapping;if(x===Od||x===kd)if(e.has(g)){const S=e.get(g).texture;return c(S,g.mapping)}else{const S=g.image;if(S&&S.height>0){const T=new Ky(S.height);return T.fromEquirectangularTexture(n,g),e.set(g,T),g.addEventListener("dispose",h),c(T.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture){const x=g.mapping,S=x===Od||x===kd,T=x===js||x===Vo;if(S||T){let _=t.get(g);const M=_!==void 0?_.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==M)return i===null&&(i=new h_(n)),_=S?i.fromEquirectangular(g,_):i.fromCubemap(g,_),_.texture.pmremVersion=g.pmremVersion,t.set(g,_),_.texture;if(_!==void 0)return _.texture;{const A=g.image;return S&&A&&A.height>0||T&&A&&d(A)?(i===null&&(i=new h_(n)),_=S?i.fromEquirectangular(g):i.fromCubemap(g),_.texture.pmremVersion=g.pmremVersion,t.set(g,_),g.addEventListener("dispose",p),_.texture):null}}}return g}function c(g,x){return x===Od?g.mapping=js:x===kd&&(g.mapping=Vo),g}function d(g){let x=0;const S=6;for(let T=0;T<S;T++)g[T]!==void 0&&x++;return x===S}function h(g){const x=g.target;x.removeEventListener("dispose",h);const S=e.get(x);S!==void 0&&(e.delete(x),S.dispose())}function p(g){const x=g.target;x.removeEventListener("dispose",p);const S=t.get(x);S!==void 0&&(t.delete(x),S.dispose())}function v(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:o,dispose:v}}function bR(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const o=n.getExtension(i);return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Mc("WebGLRenderer: "+i+" extension not supported."),o}}}function CR(n,e,t,i){const o={},a=new WeakMap;function u(v){const g=v.target;g.index!==null&&e.remove(g.index);for(const S in g.attributes)e.remove(g.attributes[S]);g.removeEventListener("dispose",u),delete o[g.id];const x=a.get(g);x&&(e.remove(x),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(v,g){return o[g.id]===!0||(g.addEventListener("dispose",u),o[g.id]=!0,t.memory.geometries++),g}function d(v){const g=v.attributes;for(const x in g)e.update(g[x],n.ARRAY_BUFFER)}function h(v){const g=[],x=v.index,S=v.attributes.position;let T=0;if(S===void 0)return;if(x!==null){const A=x.array;T=x.version;for(let P=0,C=A.length;P<C;P+=3){const N=A[P+0],I=A[P+1],F=A[P+2];g.push(N,I,I,F,F,N)}}else{const A=S.array;T=S.version;for(let P=0,C=A.length/3-1;P<C;P+=3){const N=P+0,I=P+1,F=P+2;g.push(N,I,I,F,F,N)}}const _=new(S.count>=65535?Vy:By)(g,1);_.version=T;const M=a.get(v);M&&e.remove(M),a.set(v,_)}function p(v){const g=a.get(v);if(g){const x=v.index;x!==null&&g.version<x.version&&h(v)}else h(v);return a.get(v)}return{get:c,update:d,getWireframeAttribute:p}}function RR(n,e,t){let i;function o(g){i=g}let a,u;function c(g){a=g.type,u=g.bytesPerElement}function d(g,x){n.drawElements(i,x,a,g*u),t.update(x,i,1)}function h(g,x,S){S!==0&&(n.drawElementsInstanced(i,x,a,g*u,S),t.update(x,i,S))}function p(g,x,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,a,g,0,S);let _=0;for(let M=0;M<S;M++)_+=x[M];t.update(_,i,1)}function v(g,x,S,T){if(S===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let M=0;M<g.length;M++)h(g[M]/u,x[M],T[M]);else{_.multiDrawElementsInstancedWEBGL(i,x,0,a,g,0,T,0,S);let M=0;for(let A=0;A<S;A++)M+=x[A]*T[A];t.update(M,i,1)}}this.setMode=o,this.setIndex=c,this.render=d,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=v}function PR(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,u,c){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=c*(a/3);break;case n.LINES:t.lines+=c*(a/2);break;case n.LINE_STRIP:t.lines+=c*(a-1);break;case n.LINE_LOOP:t.lines+=c*a;break;case n.POINTS:t.points+=c*a;break;default:Dt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function DR(n,e,t){const i=new WeakMap,o=new Jt;function a(u,c,d){const h=u.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,v=p!==void 0?p.length:0;let g=i.get(c);if(g===void 0||g.count!==v){let W=function(){w.dispose(),i.delete(c),c.removeEventListener("dispose",W)};var x=W;g!==void 0&&g.texture.dispose();const S=c.morphAttributes.position!==void 0,T=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,M=c.morphAttributes.position||[],A=c.morphAttributes.normal||[],P=c.morphAttributes.color||[];let C=0;S===!0&&(C=1),T===!0&&(C=2),_===!0&&(C=3);let N=c.attributes.position.count*C,I=1;N>e.maxTextureSize&&(I=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const F=new Float32Array(N*I*4*v),w=new Fy(F,N,I,v);w.type=Oi,w.needsUpdate=!0;const D=C*4;for(let O=0;O<v;O++){const $=M[O],Z=A[O],ee=P[O],Q=N*I*4*O;for(let X=0;X<$.count;X++){const q=X*D;S===!0&&(o.fromBufferAttribute($,X),F[Q+q+0]=o.x,F[Q+q+1]=o.y,F[Q+q+2]=o.z,F[Q+q+3]=0),T===!0&&(o.fromBufferAttribute(Z,X),F[Q+q+4]=o.x,F[Q+q+5]=o.y,F[Q+q+6]=o.z,F[Q+q+7]=0),_===!0&&(o.fromBufferAttribute(ee,X),F[Q+q+8]=o.x,F[Q+q+9]=o.y,F[Q+q+10]=o.z,F[Q+q+11]=ee.itemSize===4?o.w:1)}}g={count:v,texture:w,size:new pt(N,I)},i.set(c,g),c.addEventListener("dispose",W)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let S=0;for(let _=0;_<h.length;_++)S+=h[_];const T=c.morphTargetsRelative?1:1-S;d.getUniforms().setValue(n,"morphTargetBaseInfluence",T),d.getUniforms().setValue(n,"morphTargetInfluences",h)}d.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:a}}function LR(n,e,t,i,o){let a=new WeakMap;function u(h){const p=o.render.frame,v=h.geometry,g=e.get(h,v);if(a.get(g)!==p&&(e.update(g),a.set(g,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==p&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),a.set(h,p))),h.isSkinnedMesh){const x=h.skeleton;a.get(x)!==p&&(x.update(),a.set(x,p))}return g}function c(){a=new WeakMap}function d(h){const p=h.target;p.removeEventListener("dispose",d),i.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:u,dispose:c}}const NR={[yy]:"LINEAR_TONE_MAPPING",[Sy]:"REINHARD_TONE_MAPPING",[My]:"CINEON_TONE_MAPPING",[Ey]:"ACES_FILMIC_TONE_MAPPING",[wy]:"AGX_TONE_MAPPING",[Ay]:"NEUTRAL_TONE_MAPPING",[Ty]:"CUSTOM_TONE_MAPPING"};function IR(n,e,t,i,o){const a=new ki(e,t,{type:n,depthBuffer:i,stencilBuffer:o}),u=new ki(e,t,{type:rr,depthBuffer:!1,stencilBuffer:!1}),c=new Gi;c.setAttribute("position",new Vi([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Vi([0,2,0,0,2,0],2));const d=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Si(c,d),p=new Yy(-1,1,1,-1,0,1);let v=null,g=null,x=!1,S,T=null,_=[],M=!1;this.setSize=function(A,P){a.setSize(A,P),u.setSize(A,P);for(let C=0;C<_.length;C++){const N=_[C];N.setSize&&N.setSize(A,P)}},this.setEffects=function(A){_=A,M=_.length>0&&_[0].isRenderPass===!0;const P=a.width,C=a.height;for(let N=0;N<_.length;N++){const I=_[N];I.setSize&&I.setSize(P,C)}},this.begin=function(A,P){if(x||A.toneMapping===tr&&_.length===0)return!1;if(T=P,P!==null){const C=P.width,N=P.height;(a.width!==C||a.height!==N)&&this.setSize(C,N)}return M===!1&&A.setRenderTarget(a),S=A.toneMapping,A.toneMapping=tr,!0},this.hasRenderPass=function(){return M},this.end=function(A,P){A.toneMapping=S,x=!0;let C=a,N=u;for(let I=0;I<_.length;I++){const F=_[I];if(F.enabled!==!1&&(F.render(A,N,C,P),F.needsSwap!==!1)){const w=C;C=N,N=w}}if(v!==A.outputColorSpace||g!==A.toneMapping){v=A.outputColorSpace,g=A.toneMapping,d.defines={},Ct.getTransfer(v)===Ft&&(d.defines.SRGB_TRANSFER="");const I=NR[g];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,A.setRenderTarget(T),A.render(h,p),T=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),u.dispose(),c.dispose(),d.dispose()}}const Zy=new On,Cp=new Qa(1,1),Jy=new Fy,Qy=new sA,eS=new jy,v_=[],__=[],x_=new Float32Array(16),y_=new Float32Array(9),S_=new Float32Array(4);function Yo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const o=e*t;let a=v_[o];if(a===void 0&&(a=new Float32Array(o),v_[o]=a),e!==0){i.toArray(a,0);for(let u=1,c=0;u!==e;++u)c+=t,n[u].toArray(a,c)}return a}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gc(n,e){let t=__[e];t===void 0&&(t=new Int32Array(e),__[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function UR(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function FR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function OR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function kR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function BR(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,i))return;S_.set(i),n.uniformMatrix2fv(this.addr,!1,S_),hn(t,i)}}function VR(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,i))return;y_.set(i),n.uniformMatrix3fv(this.addr,!1,y_),hn(t,i)}}function zR(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,i))return;x_.set(i),n.uniformMatrix4fv(this.addr,!1,x_),hn(t,i)}}function HR(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function GR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function WR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function jR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function XR(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function YR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function $R(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function KR(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let a;this.type===n.SAMPLER_2D_SHADOW?(Cp.compareFunction=t.isReversedDepthBuffer()?pm:hm,a=Cp):a=Zy,t.setTexture2D(e||a,o)}function ZR(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||Qy,o)}function JR(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||eS,o)}function QR(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||Jy,o)}function eP(n){switch(n){case 5126:return UR;case 35664:return FR;case 35665:return OR;case 35666:return kR;case 35674:return BR;case 35675:return VR;case 35676:return zR;case 5124:case 35670:return HR;case 35667:case 35671:return GR;case 35668:case 35672:return WR;case 35669:case 35673:return jR;case 5125:return XR;case 36294:return qR;case 36295:return YR;case 36296:return $R;case 35678:case 36198:case 36298:case 36306:case 35682:return KR;case 35679:case 36299:case 36307:return ZR;case 35680:case 36300:case 36308:case 36293:return JR;case 36289:case 36303:case 36311:case 36292:return QR}}function tP(n,e){n.uniform1fv(this.addr,e)}function nP(n,e){const t=Yo(e,this.size,2);n.uniform2fv(this.addr,t)}function iP(n,e){const t=Yo(e,this.size,3);n.uniform3fv(this.addr,t)}function rP(n,e){const t=Yo(e,this.size,4);n.uniform4fv(this.addr,t)}function sP(n,e){const t=Yo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function oP(n,e){const t=Yo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function aP(n,e){const t=Yo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lP(n,e){n.uniform1iv(this.addr,e)}function uP(n,e){n.uniform2iv(this.addr,e)}function cP(n,e){n.uniform3iv(this.addr,e)}function fP(n,e){n.uniform4iv(this.addr,e)}function dP(n,e){n.uniform1uiv(this.addr,e)}function hP(n,e){n.uniform2uiv(this.addr,e)}function pP(n,e){n.uniform3uiv(this.addr,e)}function mP(n,e){n.uniform4uiv(this.addr,e)}function gP(n,e,t){const i=this.cache,o=e.length,a=Gc(t,o);dn(i,a)||(n.uniform1iv(this.addr,a),hn(i,a));let u;this.type===n.SAMPLER_2D_SHADOW?u=Cp:u=Zy;for(let c=0;c!==o;++c)t.setTexture2D(e[c]||u,a[c])}function vP(n,e,t){const i=this.cache,o=e.length,a=Gc(t,o);dn(i,a)||(n.uniform1iv(this.addr,a),hn(i,a));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Qy,a[u])}function _P(n,e,t){const i=this.cache,o=e.length,a=Gc(t,o);dn(i,a)||(n.uniform1iv(this.addr,a),hn(i,a));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||eS,a[u])}function xP(n,e,t){const i=this.cache,o=e.length,a=Gc(t,o);dn(i,a)||(n.uniform1iv(this.addr,a),hn(i,a));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Jy,a[u])}function yP(n){switch(n){case 5126:return tP;case 35664:return nP;case 35665:return iP;case 35666:return rP;case 35674:return sP;case 35675:return oP;case 35676:return aP;case 5124:case 35670:return lP;case 35667:case 35671:return uP;case 35668:case 35672:return cP;case 35669:case 35673:return fP;case 5125:return dP;case 36294:return hP;case 36295:return pP;case 36296:return mP;case 35678:case 36198:case 36298:case 36306:case 35682:return gP;case 35679:case 36299:case 36307:return vP;case 35680:case 36300:case 36308:case 36293:return _P;case 36289:case 36303:case 36311:case 36292:return xP}}class SP{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=eP(t.type)}}class MP{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yP(t.type)}}class EP{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let a=0,u=o.length;a!==u;++a){const c=o[a];c.setValue(e,t[c.id],i)}}}const mh=/(\w+)(\])?(\[|\.)?/g;function M_(n,e){n.seq.push(e),n.map[e.id]=e}function TP(n,e,t){const i=n.name,o=i.length;for(mh.lastIndex=0;;){const a=mh.exec(i),u=mh.lastIndex;let c=a[1];const d=a[2]==="]",h=a[3];if(d&&(c=c|0),h===void 0||h==="["&&u+2===o){M_(t,h===void 0?new SP(c,n,e):new MP(c,n,e));break}else{let v=t.map[c];v===void 0&&(v=new EP(c),M_(t,v)),t=v}}}class cc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<i;++u){const c=e.getActiveUniform(t,u),d=e.getUniformLocation(t,c.name);TP(c,d,this)}const o=[],a=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):a.push(u);o.length>0&&(this.seq=o.concat(a))}setValue(e,t,i,o){const a=this.map[t];a!==void 0&&a.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let a=0,u=t.length;a!==u;++a){const c=t[a],d=i[c.id];d.needsUpdate!==!1&&c.setValue(e,d.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,a=e.length;o!==a;++o){const u=e[o];u.id in t&&i.push(u)}return i}}function E_(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const wP=37297;let AP=0;function bP(n,e){const t=n.split(`
`),i=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let u=o;u<a;u++){const c=u+1;i.push(`${c===e?">":" "} ${c}: ${t[u]}`)}return i.join(`
`)}const T_=new gt;function CP(n){Ct._getMatrix(T_,Ct.workingColorSpace,n);const e=`mat3( ${T_.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case xc:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function w_(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const u=/ERROR: 0:(\d+)/.exec(a);if(u){const c=parseInt(u[1]);return t.toUpperCase()+`

`+a+`

`+bP(n.getShaderSource(e),c)}else return a}function RP(n,e){const t=CP(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const PP={[yy]:"Linear",[Sy]:"Reinhard",[My]:"Cineon",[Ey]:"ACESFilmic",[wy]:"AgX",[Ay]:"Neutral",[Ty]:"Custom"};function DP(n,e){const t=PP[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ku=new oe;function LP(){Ct.getLuminanceCoefficients(Ku);const n=Ku.x.toFixed(4),e=Ku.y.toFixed(4),t=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NP(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function IP(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function UP(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const a=n.getActiveAttrib(e,o),u=a.name;let c=1;a.type===n.FLOAT_MAT2&&(c=2),a.type===n.FLOAT_MAT3&&(c=3),a.type===n.FLOAT_MAT4&&(c=4),t[u]={type:a.type,location:n.getAttribLocation(e,u),locationSize:c}}return t}function Wa(n){return n!==""}function A_(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function b_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const FP=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(n){return n.replace(FP,kP)}const OP=new Map;function kP(n,e){let t=_t[e];if(t===void 0){const i=OP.get(e);if(i!==void 0)t=_t[i],ft('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Rp(t)}const BP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C_(n){return n.replace(BP,VP)}function VP(n,e,t,i){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function R_(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const zP={[sc]:"SHADOWMAP_TYPE_PCF",[Ha]:"SHADOWMAP_TYPE_VSM"};function HP(n){return zP[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const GP={[js]:"ENVMAP_TYPE_CUBE",[Vo]:"ENVMAP_TYPE_CUBE",[Vc]:"ENVMAP_TYPE_CUBE_UV"};function WP(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":GP[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const jP={[Vo]:"ENVMAP_MODE_REFRACTION"};function XP(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jP[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qP={[xy]:"ENVMAP_BLENDING_MULTIPLY",[O1]:"ENVMAP_BLENDING_MIX",[k1]:"ENVMAP_BLENDING_ADD"};function YP(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qP[n.combine]||"ENVMAP_BLENDING_NONE"}function $P(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function KP(n,e,t,i){const o=n.getContext(),a=t.defines;let u=t.vertexShader,c=t.fragmentShader;const d=HP(t),h=WP(t),p=XP(t),v=YP(t),g=$P(t),x=NP(t),S=IP(a),T=o.createProgram();let _,M,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Wa).join(`
`),_.length>0&&(_+=`
`),M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Wa).join(`
`),M.length>0&&(M+=`
`)):(_=[R_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),M=[R_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?_t.tonemapping_pars_fragment:"",t.toneMapping!==tr?DP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,RP("linearToOutputTexel",t.outputColorSpace),LP(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),u=Rp(u),u=A_(u,t),u=b_(u,t),c=Rp(c),c=A_(c,t),c=b_(c,t),u=C_(u),c=C_(c),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,_=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,M=["#define varying in",t.glslVersion===Vv?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const P=A+_+u,C=A+M+c,N=E_(o,o.VERTEX_SHADER,P),I=E_(o,o.FRAGMENT_SHADER,C);o.attachShader(T,N),o.attachShader(T,I),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function F(O){if(n.debug.checkShaderErrors){const $=o.getProgramInfoLog(T)||"",Z=o.getShaderInfoLog(N)||"",ee=o.getShaderInfoLog(I)||"",Q=$.trim(),X=Z.trim(),q=ee.trim();let G=!0,ne=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,T,N,I);else{const ue=w_(o,N,"vertex"),k=w_(o,I,"fragment");Dt("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Q+`
`+ue+`
`+k)}else Q!==""?ft("WebGLProgram: Program Info Log:",Q):(X===""||q==="")&&(ne=!1);ne&&(O.diagnostics={runnable:G,programLog:Q,vertexShader:{log:X,prefix:_},fragmentShader:{log:q,prefix:M}})}o.deleteShader(N),o.deleteShader(I),w=new cc(o,T),D=UP(o,T)}let w;this.getUniforms=function(){return w===void 0&&F(this),w};let D;this.getAttributes=function(){return D===void 0&&F(this),D};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=o.getProgramParameter(T,wP)),W},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AP++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=N,this.fragmentShader=I,this}let ZP=0;class JP{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),a=this._getShaderStage(i),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(a)===!1&&(u.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new QP(e),t.set(e,i)),i}}class QP{constructor(e){this.id=ZP++,this.code=e,this.usedTimes=0}}function e2(n,e,t,i,o,a){const u=new Oy,c=new JP,d=new Set,h=[],p=new Map,v=i.logarithmicDepthBuffer;let g=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(w){return d.add(w),w===0?"uv":`uv${w}`}function T(w,D,W,O,$){const Z=O.fog,ee=$.geometry,Q=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,X=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,q=e.get(w.envMap||Q,X),G=q&&q.mapping===Vc?q.image.height:null,ne=x[w.type];w.precision!==null&&(g=i.getMaxPrecision(w.precision),g!==w.precision&&ft("WebGLProgram.getParameters:",w.precision,"not supported, using",g,"instead."));const ue=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,k=ue!==void 0?ue.length:0;let Y=0;ee.morphAttributes.position!==void 0&&(Y=1),ee.morphAttributes.normal!==void 0&&(Y=2),ee.morphAttributes.color!==void 0&&(Y=3);let Ce,ke,$e,ae;if(ne){const At=Ji[ne];Ce=At.vertexShader,ke=At.fragmentShader}else Ce=w.vertexShader,ke=w.fragmentShader,c.update(w),$e=c.getVertexShaderID(w),ae=c.getFragmentShaderID(w);const ve=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Ve=$.isInstancedMesh===!0,We=$.isBatchedMesh===!0,rt=!!w.map,qt=!!w.matcap,vt=!!q,Et=!!w.aoMap,Rt=!!w.lightMap,dt=!!w.bumpMap,kt=!!w.normalMap,V=!!w.displacementMap,Bt=!!w.emissiveMap,yt=!!w.metalnessMap,St=!!w.roughnessMap,ze=w.anisotropy>0,L=w.clearcoat>0,E=w.dispersion>0,U=w.iridescence>0,J=w.sheen>0,he=w.transmission>0,le=ze&&!!w.anisotropyMap,De=L&&!!w.clearcoatMap,Te=L&&!!w.clearcoatNormalMap,He=L&&!!w.clearcoatRoughnessMap,nt=U&&!!w.iridescenceMap,Se=U&&!!w.iridescenceThicknessMap,be=J&&!!w.sheenColorMap,Ke=J&&!!w.sheenRoughnessMap,je=!!w.specularMap,Ie=!!w.specularColorMap,ht=!!w.specularIntensityMap,H=he&&!!w.transmissionMap,Re=he&&!!w.thicknessMap,Ee=!!w.gradientMap,Ue=!!w.alphaMap,Me=w.alphaTest>0,me=!!w.alphaHash,Xe=!!w.extensions;let lt=tr;w.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(lt=n.toneMapping);const Ut={shaderID:ne,shaderType:w.type,shaderName:w.name,vertexShader:Ce,fragmentShader:ke,defines:w.defines,customVertexShaderID:$e,customFragmentShaderID:ae,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:g,batching:We,batchingColor:We&&$._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&$.instanceColor!==null,instancingMorph:Ve&&$.morphTexture!==null,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Ho,alphaToCoverage:!!w.alphaToCoverage,map:rt,matcap:qt,envMap:vt,envMapMode:vt&&q.mapping,envMapCubeUVHeight:G,aoMap:Et,lightMap:Rt,bumpMap:dt,normalMap:kt,displacementMap:V,emissiveMap:Bt,normalMapObjectSpace:kt&&w.normalMapType===H1,normalMapTangentSpace:kt&&w.normalMapType===z1,metalnessMap:yt,roughnessMap:St,anisotropy:ze,anisotropyMap:le,clearcoat:L,clearcoatMap:De,clearcoatNormalMap:Te,clearcoatRoughnessMap:He,dispersion:E,iridescence:U,iridescenceMap:nt,iridescenceThicknessMap:Se,sheen:J,sheenColorMap:be,sheenRoughnessMap:Ke,specularMap:je,specularColorMap:Ie,specularIntensityMap:ht,transmission:he,transmissionMap:H,thicknessMap:Re,gradientMap:Ee,opaque:w.transparent===!1&&w.blending===Fo&&w.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Me,alphaHash:me,combine:w.combine,mapUv:rt&&S(w.map.channel),aoMapUv:Et&&S(w.aoMap.channel),lightMapUv:Rt&&S(w.lightMap.channel),bumpMapUv:dt&&S(w.bumpMap.channel),normalMapUv:kt&&S(w.normalMap.channel),displacementMapUv:V&&S(w.displacementMap.channel),emissiveMapUv:Bt&&S(w.emissiveMap.channel),metalnessMapUv:yt&&S(w.metalnessMap.channel),roughnessMapUv:St&&S(w.roughnessMap.channel),anisotropyMapUv:le&&S(w.anisotropyMap.channel),clearcoatMapUv:De&&S(w.clearcoatMap.channel),clearcoatNormalMapUv:Te&&S(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&S(w.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&S(w.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&S(w.iridescenceThicknessMap.channel),sheenColorMapUv:be&&S(w.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&S(w.sheenRoughnessMap.channel),specularMapUv:je&&S(w.specularMap.channel),specularColorMapUv:Ie&&S(w.specularColorMap.channel),specularIntensityMapUv:ht&&S(w.specularIntensityMap.channel),transmissionMapUv:H&&S(w.transmissionMap.channel),thicknessMapUv:Re&&S(w.thicknessMap.channel),alphaMapUv:Ue&&S(w.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(kt||ze),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ee.attributes.uv&&(rt||Ue),fog:!!Z,useFog:w.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||ee.attributes.normal===void 0&&kt===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:ge,skinning:$.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:Y,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&W.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:rt&&w.map.isVideoTexture===!0&&Ct.getTransfer(w.map.colorSpace)===Ft,decodeVideoTextureEmissive:Bt&&w.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(w.emissiveMap.colorSpace)===Ft,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Er,flipSided:w.side===$n,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xe&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&w.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ut.vertexUv1s=d.has(1),Ut.vertexUv2s=d.has(2),Ut.vertexUv3s=d.has(3),d.clear(),Ut}function _(w){const D=[];if(w.shaderID?D.push(w.shaderID):(D.push(w.customVertexShaderID),D.push(w.customFragmentShaderID)),w.defines!==void 0)for(const W in w.defines)D.push(W),D.push(w.defines[W]);return w.isRawShaderMaterial===!1&&(M(D,w),A(D,w),D.push(n.outputColorSpace)),D.push(w.customProgramCacheKey),D.join()}function M(w,D){w.push(D.precision),w.push(D.outputColorSpace),w.push(D.envMapMode),w.push(D.envMapCubeUVHeight),w.push(D.mapUv),w.push(D.alphaMapUv),w.push(D.lightMapUv),w.push(D.aoMapUv),w.push(D.bumpMapUv),w.push(D.normalMapUv),w.push(D.displacementMapUv),w.push(D.emissiveMapUv),w.push(D.metalnessMapUv),w.push(D.roughnessMapUv),w.push(D.anisotropyMapUv),w.push(D.clearcoatMapUv),w.push(D.clearcoatNormalMapUv),w.push(D.clearcoatRoughnessMapUv),w.push(D.iridescenceMapUv),w.push(D.iridescenceThicknessMapUv),w.push(D.sheenColorMapUv),w.push(D.sheenRoughnessMapUv),w.push(D.specularMapUv),w.push(D.specularColorMapUv),w.push(D.specularIntensityMapUv),w.push(D.transmissionMapUv),w.push(D.thicknessMapUv),w.push(D.combine),w.push(D.fogExp2),w.push(D.sizeAttenuation),w.push(D.morphTargetsCount),w.push(D.morphAttributeCount),w.push(D.numDirLights),w.push(D.numPointLights),w.push(D.numSpotLights),w.push(D.numSpotLightMaps),w.push(D.numHemiLights),w.push(D.numRectAreaLights),w.push(D.numDirLightShadows),w.push(D.numPointLightShadows),w.push(D.numSpotLightShadows),w.push(D.numSpotLightShadowsWithMaps),w.push(D.numLightProbes),w.push(D.shadowMapType),w.push(D.toneMapping),w.push(D.numClippingPlanes),w.push(D.numClipIntersection),w.push(D.depthPacking)}function A(w,D){u.disableAll(),D.instancing&&u.enable(0),D.instancingColor&&u.enable(1),D.instancingMorph&&u.enable(2),D.matcap&&u.enable(3),D.envMap&&u.enable(4),D.normalMapObjectSpace&&u.enable(5),D.normalMapTangentSpace&&u.enable(6),D.clearcoat&&u.enable(7),D.iridescence&&u.enable(8),D.alphaTest&&u.enable(9),D.vertexColors&&u.enable(10),D.vertexAlphas&&u.enable(11),D.vertexUv1s&&u.enable(12),D.vertexUv2s&&u.enable(13),D.vertexUv3s&&u.enable(14),D.vertexTangents&&u.enable(15),D.anisotropy&&u.enable(16),D.alphaHash&&u.enable(17),D.batching&&u.enable(18),D.dispersion&&u.enable(19),D.batchingColor&&u.enable(20),D.gradientMap&&u.enable(21),w.push(u.mask),u.disableAll(),D.fog&&u.enable(0),D.useFog&&u.enable(1),D.flatShading&&u.enable(2),D.logarithmicDepthBuffer&&u.enable(3),D.reversedDepthBuffer&&u.enable(4),D.skinning&&u.enable(5),D.morphTargets&&u.enable(6),D.morphNormals&&u.enable(7),D.morphColors&&u.enable(8),D.premultipliedAlpha&&u.enable(9),D.shadowMapEnabled&&u.enable(10),D.doubleSided&&u.enable(11),D.flipSided&&u.enable(12),D.useDepthPacking&&u.enable(13),D.dithering&&u.enable(14),D.transmission&&u.enable(15),D.sheen&&u.enable(16),D.opaque&&u.enable(17),D.pointsUvs&&u.enable(18),D.decodeVideoTexture&&u.enable(19),D.decodeVideoTextureEmissive&&u.enable(20),D.alphaToCoverage&&u.enable(21),w.push(u.mask)}function P(w){const D=x[w.type];let W;if(D){const O=Ji[D];W=AA.clone(O.uniforms)}else W=w.uniforms;return W}function C(w,D){let W=p.get(D);return W!==void 0?++W.usedTimes:(W=new KP(n,D,w,o),h.push(W),p.set(D,W)),W}function N(w){if(--w.usedTimes===0){const D=h.indexOf(w);h[D]=h[h.length-1],h.pop(),p.delete(w.cacheKey),w.destroy()}}function I(w){c.remove(w)}function F(){c.dispose()}return{getParameters:T,getProgramCacheKey:_,getUniforms:P,acquireProgram:C,releaseProgram:N,releaseShaderCache:I,programs:h,dispose:F}}function t2(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let c=n.get(u);return c===void 0&&(c={},n.set(u,c)),c}function i(u){n.delete(u)}function o(u,c,d){n.get(u)[c]=d}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:a}}function n2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function P_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function D_(){const n=[];let e=0;const t=[],i=[],o=[];function a(){e=0,t.length=0,i.length=0,o.length=0}function u(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function c(g,x,S,T,_,M){let A=n[e];return A===void 0?(A={id:g.id,object:g,geometry:x,material:S,materialVariant:u(g),groupOrder:T,renderOrder:g.renderOrder,z:_,group:M},n[e]=A):(A.id=g.id,A.object=g,A.geometry=x,A.material=S,A.materialVariant=u(g),A.groupOrder=T,A.renderOrder=g.renderOrder,A.z=_,A.group=M),e++,A}function d(g,x,S,T,_,M){const A=c(g,x,S,T,_,M);S.transmission>0?i.push(A):S.transparent===!0?o.push(A):t.push(A)}function h(g,x,S,T,_,M){const A=c(g,x,S,T,_,M);S.transmission>0?i.unshift(A):S.transparent===!0?o.unshift(A):t.unshift(A)}function p(g,x){t.length>1&&t.sort(g||n2),i.length>1&&i.sort(x||P_),o.length>1&&o.sort(x||P_)}function v(){for(let g=e,x=n.length;g<x;g++){const S=n[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:i,transparent:o,init:a,push:d,unshift:h,finish:v,sort:p}}function i2(){let n=new WeakMap;function e(i,o){const a=n.get(i);let u;return a===void 0?(u=new D_,n.set(i,[u])):o>=a.length?(u=new D_,a.push(u)):u=a[o],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function r2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new oe,color:new Nt};break;case"SpotLight":t={position:new oe,direction:new oe,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":t={color:new Nt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return n[e.id]=t,t}}}function s2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let o2=0;function a2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function l2(n){const e=new r2,t=s2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new oe);const o=new oe,a=new nn,u=new nn;function c(h){let p=0,v=0,g=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let x=0,S=0,T=0,_=0,M=0,A=0,P=0,C=0,N=0,I=0,F=0;h.sort(a2);for(let D=0,W=h.length;D<W;D++){const O=h[D],$=O.color,Z=O.intensity,ee=O.distance;let Q=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===zo?Q=O.shadow.map.texture:Q=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)p+=$.r*Z,v+=$.g*Z,g+=$.b*Z;else if(O.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(O.sh.coefficients[X],Z);F++}else if(O.isDirectionalLight){const X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const q=O.shadow,G=t.get(O);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.directionalShadow[x]=G,i.directionalShadowMap[x]=Q,i.directionalShadowMatrix[x]=O.shadow.matrix,A++}i.directional[x]=X,x++}else if(O.isSpotLight){const X=e.get(O);X.position.setFromMatrixPosition(O.matrixWorld),X.color.copy($).multiplyScalar(Z),X.distance=ee,X.coneCos=Math.cos(O.angle),X.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),X.decay=O.decay,i.spot[T]=X;const q=O.shadow;if(O.map&&(i.spotLightMap[N]=O.map,N++,q.updateMatrices(O),O.castShadow&&I++),i.spotLightMatrix[T]=q.matrix,O.castShadow){const G=t.get(O);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.spotShadow[T]=G,i.spotShadowMap[T]=Q,C++}T++}else if(O.isRectAreaLight){const X=e.get(O);X.color.copy($).multiplyScalar(Z),X.halfWidth.set(O.width*.5,0,0),X.halfHeight.set(0,O.height*.5,0),i.rectArea[_]=X,_++}else if(O.isPointLight){const X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),X.distance=O.distance,X.decay=O.decay,O.castShadow){const q=O.shadow,G=t.get(O);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,i.pointShadow[S]=G,i.pointShadowMap[S]=Q,i.pointShadowMatrix[S]=O.shadow.matrix,P++}i.point[S]=X,S++}else if(O.isHemisphereLight){const X=e.get(O);X.skyColor.copy(O.color).multiplyScalar(Z),X.groundColor.copy(O.groundColor).multiplyScalar(Z),i.hemi[M]=X,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=v,i.ambient[2]=g;const w=i.hash;(w.directionalLength!==x||w.pointLength!==S||w.spotLength!==T||w.rectAreaLength!==_||w.hemiLength!==M||w.numDirectionalShadows!==A||w.numPointShadows!==P||w.numSpotShadows!==C||w.numSpotMaps!==N||w.numLightProbes!==F)&&(i.directional.length=x,i.spot.length=T,i.rectArea.length=_,i.point.length=S,i.hemi.length=M,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=C+N-I,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=F,w.directionalLength=x,w.pointLength=S,w.spotLength=T,w.rectAreaLength=_,w.hemiLength=M,w.numDirectionalShadows=A,w.numPointShadows=P,w.numSpotShadows=C,w.numSpotMaps=N,w.numLightProbes=F,i.version=o2++)}function d(h,p){let v=0,g=0,x=0,S=0,T=0;const _=p.matrixWorldInverse;for(let M=0,A=h.length;M<A;M++){const P=h[M];if(P.isDirectionalLight){const C=i.directional[v];C.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(_),v++}else if(P.isSpotLight){const C=i.spot[x];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(_),x++}else if(P.isRectAreaLight){const C=i.rectArea[S];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(_),u.identity(),a.copy(P.matrixWorld),a.premultiply(_),u.extractRotation(a),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),S++}else if(P.isPointLight){const C=i.point[g];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(_),g++}else if(P.isHemisphereLight){const C=i.hemi[T];C.direction.setFromMatrixPosition(P.matrixWorld),C.direction.transformDirection(_),T++}}}return{setup:c,setupView:d,state:i}}function L_(n){const e=new l2(n),t=[],i=[];function o(p){h.camera=p,t.length=0,i.length=0}function a(p){t.push(p)}function u(p){i.push(p)}function c(){e.setup(t)}function d(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:u}}function u2(n){let e=new WeakMap;function t(o,a=0){const u=e.get(o);let c;return u===void 0?(c=new L_(n),e.set(o,[c])):a>=u.length?(c=new L_(n),u.push(c)):c=u[a],c}function i(){e=new WeakMap}return{get:t,dispose:i}}const c2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,d2=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],h2=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],N_=new nn,Va=new oe,gh=new oe;function p2(n,e,t){let i=new Wy;const o=new pt,a=new pt,u=new Jt,c=new RA,d=new PA,h={},p=t.maxTextureSize,v={[os]:$n,[$n]:os,[Er]:Er},g=new sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:c2,fragmentShader:f2}),x=g.clone();x.defines.HORIZONTAL_PASS=1;const S=new Gi;S.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Si(S,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let M=this.type;this.render=function(I,F,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;this.type===_1&&(ft("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=sc);const D=n.getRenderTarget(),W=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),$=n.state;$.setBlending(Tr),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const Z=M!==this.type;Z&&F.traverse(function(ee){ee.material&&(Array.isArray(ee.material)?ee.material.forEach(Q=>Q.needsUpdate=!0):ee.material.needsUpdate=!0)});for(let ee=0,Q=I.length;ee<Q;ee++){const X=I[ee],q=X.shadow;if(q===void 0){ft("WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;o.copy(q.mapSize);const G=q.getFrameExtents();o.multiply(G),a.copy(q.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(a.x=Math.floor(p/G.x),o.x=a.x*G.x,q.mapSize.x=a.x),o.y>p&&(a.y=Math.floor(p/G.y),o.y=a.y*G.y,q.mapSize.y=a.y));const ne=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=ne,q.map===null||Z===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ha){if(X.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ki(o.x,o.y,{format:zo,type:rr,minFilter:ln,magFilter:ln,generateMipmaps:!1}),q.map.texture.name=X.name+".shadowMap",q.map.depthTexture=new Qa(o.x,o.y,Oi),q.map.depthTexture.name=X.name+".shadowMapDepth",q.map.depthTexture.format=Ar,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Sn,q.map.depthTexture.magFilter=Sn}else X.isPointLight?(q.map=new Ky(o.x),q.map.depthTexture=new TA(o.x,ir)):(q.map=new ki(o.x,o.y),q.map.depthTexture=new Qa(o.x,o.y,ir)),q.map.depthTexture.name=X.name+".shadowMap",q.map.depthTexture.format=Ar,this.type===sc?(q.map.depthTexture.compareFunction=ne?pm:hm,q.map.depthTexture.minFilter=ln,q.map.depthTexture.magFilter=ln):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Sn,q.map.depthTexture.magFilter=Sn);q.camera.updateProjectionMatrix()}const ue=q.map.isWebGLCubeRenderTarget?6:1;for(let k=0;k<ue;k++){if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,k),n.clear();else{k===0&&(n.setRenderTarget(q.map),n.clear());const Y=q.getViewport(k);u.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),$.viewport(u)}if(X.isPointLight){const Y=q.camera,Ce=q.matrix,ke=X.distance||Y.far;ke!==Y.far&&(Y.far=ke,Y.updateProjectionMatrix()),Va.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Va),gh.copy(Y.position),gh.add(d2[k]),Y.up.copy(h2[k]),Y.lookAt(gh),Y.updateMatrixWorld(),Ce.makeTranslation(-Va.x,-Va.y,-Va.z),N_.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),q._frustum.setFromProjectionMatrix(N_,Y.coordinateSystem,Y.reversedDepth)}else q.updateMatrices(X);i=q.getFrustum(),C(F,w,q.camera,X,this.type)}q.isPointLightShadow!==!0&&this.type===Ha&&A(q,w),q.needsUpdate=!1}M=this.type,_.needsUpdate=!1,n.setRenderTarget(D,W,O)};function A(I,F){const w=e.update(T);g.defines.VSM_SAMPLES!==I.blurSamples&&(g.defines.VSM_SAMPLES=I.blurSamples,x.defines.VSM_SAMPLES=I.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ki(o.x,o.y,{format:zo,type:rr})),g.uniforms.shadow_pass.value=I.map.depthTexture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(F,null,w,g,T,null),x.uniforms.shadow_pass.value=I.mapPass.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(F,null,w,x,T,null)}function P(I,F,w,D){let W=null;const O=w.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)W=O;else if(W=w.isPointLight===!0?d:c,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const $=W.uuid,Z=F.uuid;let ee=h[$];ee===void 0&&(ee={},h[$]=ee);let Q=ee[Z];Q===void 0&&(Q=W.clone(),ee[Z]=Q,F.addEventListener("dispose",N)),W=Q}if(W.visible=F.visible,W.wireframe=F.wireframe,D===Ha?W.side=F.shadowSide!==null?F.shadowSide:F.side:W.side=F.shadowSide!==null?F.shadowSide:v[F.side],W.alphaMap=F.alphaMap,W.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,W.map=F.map,W.clipShadows=F.clipShadows,W.clippingPlanes=F.clippingPlanes,W.clipIntersection=F.clipIntersection,W.displacementMap=F.displacementMap,W.displacementScale=F.displacementScale,W.displacementBias=F.displacementBias,W.wireframeLinewidth=F.wireframeLinewidth,W.linewidth=F.linewidth,w.isPointLight===!0&&W.isMeshDistanceMaterial===!0){const $=n.properties.get(W);$.light=w}return W}function C(I,F,w,D,W){if(I.visible===!1)return;if(I.layers.test(F.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&W===Ha)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,I.matrixWorld);const Z=e.update(I),ee=I.material;if(Array.isArray(ee)){const Q=Z.groups;for(let X=0,q=Q.length;X<q;X++){const G=Q[X],ne=ee[G.materialIndex];if(ne&&ne.visible){const ue=P(I,ne,D,W);I.onBeforeShadow(n,I,F,w,Z,ue,G),n.renderBufferDirect(w,null,Z,ue,I,G),I.onAfterShadow(n,I,F,w,Z,ue,G)}}}else if(ee.visible){const Q=P(I,ee,D,W);I.onBeforeShadow(n,I,F,w,Z,Q,null),n.renderBufferDirect(w,null,Z,Q,I,null),I.onAfterShadow(n,I,F,w,Z,Q,null)}}const $=I.children;for(let Z=0,ee=$.length;Z<ee;Z++)C($[Z],F,w,D,W)}function N(I){I.target.removeEventListener("dispose",N);for(const w in h){const D=h[w],W=I.target.uuid;W in D&&(D[W].dispose(),delete D[W])}}}function m2(n,e){function t(){let H=!1;const Re=new Jt;let Ee=null;const Ue=new Jt(0,0,0,0);return{setMask:function(Me){Ee!==Me&&!H&&(n.colorMask(Me,Me,Me,Me),Ee=Me)},setLocked:function(Me){H=Me},setClear:function(Me,me,Xe,lt,Ut){Ut===!0&&(Me*=lt,me*=lt,Xe*=lt),Re.set(Me,me,Xe,lt),Ue.equals(Re)===!1&&(n.clearColor(Me,me,Xe,lt),Ue.copy(Re))},reset:function(){H=!1,Ee=null,Ue.set(-1,0,0,0)}}}function i(){let H=!1,Re=!1,Ee=null,Ue=null,Me=null;return{setReversed:function(me){if(Re!==me){const Xe=e.get("EXT_clip_control");me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Re=me;const lt=Me;Me=null,this.setClear(lt)}},getReversed:function(){return Re},setTest:function(me){me?ve(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(me){Ee!==me&&!H&&(n.depthMask(me),Ee=me)},setFunc:function(me){if(Re&&(me=J1[me]),Ue!==me){switch(me){case Vh:n.depthFunc(n.NEVER);break;case zh:n.depthFunc(n.ALWAYS);break;case Hh:n.depthFunc(n.LESS);break;case Bo:n.depthFunc(n.LEQUAL);break;case Gh:n.depthFunc(n.EQUAL);break;case Wh:n.depthFunc(n.GEQUAL);break;case jh:n.depthFunc(n.GREATER);break;case Xh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=me}},setLocked:function(me){H=me},setClear:function(me){Me!==me&&(Me=me,Re&&(me=1-me),n.clearDepth(me))},reset:function(){H=!1,Ee=null,Ue=null,Me=null,Re=!1}}}function o(){let H=!1,Re=null,Ee=null,Ue=null,Me=null,me=null,Xe=null,lt=null,Ut=null;return{setTest:function(At){H||(At?ve(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(At){Re!==At&&!H&&(n.stencilMask(At),Re=At)},setFunc:function(At,oi,Pn){(Ee!==At||Ue!==oi||Me!==Pn)&&(n.stencilFunc(At,oi,Pn),Ee=At,Ue=oi,Me=Pn)},setOp:function(At,oi,Pn){(me!==At||Xe!==oi||lt!==Pn)&&(n.stencilOp(At,oi,Pn),me=At,Xe=oi,lt=Pn)},setLocked:function(At){H=At},setClear:function(At){Ut!==At&&(n.clearStencil(At),Ut=At)},reset:function(){H=!1,Re=null,Ee=null,Ue=null,Me=null,me=null,Xe=null,lt=null,Ut=null}}}const a=new t,u=new i,c=new o,d=new WeakMap,h=new WeakMap;let p={},v={},g=new WeakMap,x=[],S=null,T=!1,_=null,M=null,A=null,P=null,C=null,N=null,I=null,F=new Nt(0,0,0),w=0,D=!1,W=null,O=null,$=null,Z=null,ee=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,q=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=q>=2);let ne=null,ue={};const k=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),Ce=new Jt().fromArray(k),ke=new Jt().fromArray(Y);function $e(H,Re,Ee,Ue){const Me=new Uint8Array(4),me=n.createTexture();n.bindTexture(H,me),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<Ee;Xe++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(Re+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return me}const ae={};ae[n.TEXTURE_2D]=$e(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=$e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=$e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=$e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),c.setClear(0),ve(n.DEPTH_TEST),u.setFunc(Bo),dt(!1),kt(Uv),ve(n.CULL_FACE),Et(Tr);function ve(H){p[H]!==!0&&(n.enable(H),p[H]=!0)}function ge(H){p[H]!==!1&&(n.disable(H),p[H]=!1)}function Ve(H,Re){return v[H]!==Re?(n.bindFramebuffer(H,Re),v[H]=Re,H===n.DRAW_FRAMEBUFFER&&(v[n.FRAMEBUFFER]=Re),H===n.FRAMEBUFFER&&(v[n.DRAW_FRAMEBUFFER]=Re),!0):!1}function We(H,Re){let Ee=x,Ue=!1;if(H){Ee=g.get(Re),Ee===void 0&&(Ee=[],g.set(Re,Ee));const Me=H.textures;if(Ee.length!==Me.length||Ee[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Xe=Me.length;me<Xe;me++)Ee[me]=n.COLOR_ATTACHMENT0+me;Ee.length=Me.length,Ue=!0}}else Ee[0]!==n.BACK&&(Ee[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(Ee)}function rt(H){return S!==H?(n.useProgram(H),S=H,!0):!1}const qt={[Ns]:n.FUNC_ADD,[y1]:n.FUNC_SUBTRACT,[S1]:n.FUNC_REVERSE_SUBTRACT};qt[M1]=n.MIN,qt[E1]=n.MAX;const vt={[T1]:n.ZERO,[w1]:n.ONE,[A1]:n.SRC_COLOR,[kh]:n.SRC_ALPHA,[L1]:n.SRC_ALPHA_SATURATE,[P1]:n.DST_COLOR,[C1]:n.DST_ALPHA,[b1]:n.ONE_MINUS_SRC_COLOR,[Bh]:n.ONE_MINUS_SRC_ALPHA,[D1]:n.ONE_MINUS_DST_COLOR,[R1]:n.ONE_MINUS_DST_ALPHA,[N1]:n.CONSTANT_COLOR,[I1]:n.ONE_MINUS_CONSTANT_COLOR,[U1]:n.CONSTANT_ALPHA,[F1]:n.ONE_MINUS_CONSTANT_ALPHA};function Et(H,Re,Ee,Ue,Me,me,Xe,lt,Ut,At){if(H===Tr){T===!0&&(ge(n.BLEND),T=!1);return}if(T===!1&&(ve(n.BLEND),T=!0),H!==x1){if(H!==_||At!==D){if((M!==Ns||C!==Ns)&&(n.blendEquation(n.FUNC_ADD),M=Ns,C=Ns),At)switch(H){case Fo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFunc(n.ONE,n.ONE);break;case Fv:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ov:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",H);break}else switch(H){case Fo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fv:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ov:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",H);break}A=null,P=null,N=null,I=null,F.set(0,0,0),w=0,_=H,D=At}return}Me=Me||Re,me=me||Ee,Xe=Xe||Ue,(Re!==M||Me!==C)&&(n.blendEquationSeparate(qt[Re],qt[Me]),M=Re,C=Me),(Ee!==A||Ue!==P||me!==N||Xe!==I)&&(n.blendFuncSeparate(vt[Ee],vt[Ue],vt[me],vt[Xe]),A=Ee,P=Ue,N=me,I=Xe),(lt.equals(F)===!1||Ut!==w)&&(n.blendColor(lt.r,lt.g,lt.b,Ut),F.copy(lt),w=Ut),_=H,D=!1}function Rt(H,Re){H.side===Er?ge(n.CULL_FACE):ve(n.CULL_FACE);let Ee=H.side===$n;Re&&(Ee=!Ee),dt(Ee),H.blending===Fo&&H.transparent===!1?Et(Tr):Et(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),u.setFunc(H.depthFunc),u.setTest(H.depthTest),u.setMask(H.depthWrite),a.setMask(H.colorWrite);const Ue=H.stencilWrite;c.setTest(Ue),Ue&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Bt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(H){W!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),W=H)}function kt(H){H!==g1?(ve(n.CULL_FACE),H!==O&&(H===Uv?n.cullFace(n.BACK):H===v1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),O=H}function V(H){H!==$&&(X&&n.lineWidth(H),$=H)}function Bt(H,Re,Ee){H?(ve(n.POLYGON_OFFSET_FILL),(Z!==Re||ee!==Ee)&&(Z=Re,ee=Ee,u.getReversed()&&(Re=-Re),n.polygonOffset(Re,Ee))):ge(n.POLYGON_OFFSET_FILL)}function yt(H){H?ve(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function St(H){H===void 0&&(H=n.TEXTURE0+Q-1),ne!==H&&(n.activeTexture(H),ne=H)}function ze(H,Re,Ee){Ee===void 0&&(ne===null?Ee=n.TEXTURE0+Q-1:Ee=ne);let Ue=ue[Ee];Ue===void 0&&(Ue={type:void 0,texture:void 0},ue[Ee]=Ue),(Ue.type!==H||Ue.texture!==Re)&&(ne!==Ee&&(n.activeTexture(Ee),ne=Ee),n.bindTexture(H,Re||ae[H]),Ue.type=H,Ue.texture=Re)}function L(){const H=ue[ne];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(H){Dt("WebGLState:",H)}}function U(){try{n.compressedTexImage3D(...arguments)}catch(H){Dt("WebGLState:",H)}}function J(){try{n.texSubImage2D(...arguments)}catch(H){Dt("WebGLState:",H)}}function he(){try{n.texSubImage3D(...arguments)}catch(H){Dt("WebGLState:",H)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Dt("WebGLState:",H)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Dt("WebGLState:",H)}}function Te(){try{n.texStorage2D(...arguments)}catch(H){Dt("WebGLState:",H)}}function He(){try{n.texStorage3D(...arguments)}catch(H){Dt("WebGLState:",H)}}function nt(){try{n.texImage2D(...arguments)}catch(H){Dt("WebGLState:",H)}}function Se(){try{n.texImage3D(...arguments)}catch(H){Dt("WebGLState:",H)}}function be(H){Ce.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Ce.copy(H))}function Ke(H){ke.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ke.copy(H))}function je(H,Re){let Ee=h.get(Re);Ee===void 0&&(Ee=new WeakMap,h.set(Re,Ee));let Ue=Ee.get(H);Ue===void 0&&(Ue=n.getUniformBlockIndex(Re,H.name),Ee.set(H,Ue))}function Ie(H,Re){const Ue=h.get(Re).get(H);d.get(Re)!==Ue&&(n.uniformBlockBinding(Re,Ue,H.__bindingPointIndex),d.set(Re,Ue))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},ne=null,ue={},v={},g=new WeakMap,x=[],S=null,T=!1,_=null,M=null,A=null,P=null,C=null,N=null,I=null,F=new Nt(0,0,0),w=0,D=!1,W=null,O=null,$=null,Z=null,ee=null,Ce.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),a.reset(),u.reset(),c.reset()}return{buffers:{color:a,depth:u,stencil:c},enable:ve,disable:ge,bindFramebuffer:Ve,drawBuffers:We,useProgram:rt,setBlending:Et,setMaterial:Rt,setFlipSided:dt,setCullFace:kt,setLineWidth:V,setPolygonOffset:Bt,setScissorTest:yt,activeTexture:St,bindTexture:ze,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:U,texImage2D:nt,texImage3D:Se,updateUBOMapping:je,uniformBlockBinding:Ie,texStorage2D:Te,texStorage3D:He,texSubImage2D:J,texSubImage3D:he,compressedTexSubImage2D:le,compressedTexSubImage3D:De,scissor:be,viewport:Ke,reset:ht}}function g2(n,e,t,i,o,a,u){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pt,p=new WeakMap;let v;const g=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(L,E){return x?new OffscreenCanvas(L,E):Sc("canvas")}function T(L,E,U){let J=1;const he=ze(L);if((he.width>U||he.height>U)&&(J=U/Math.max(he.width,he.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const le=Math.floor(J*he.width),De=Math.floor(J*he.height);v===void 0&&(v=S(le,De));const Te=E?S(le,De):v;return Te.width=le,Te.height=De,Te.getContext("2d").drawImage(L,0,0,le,De),ft("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+le+"x"+De+")."),Te}else return"data"in L&&ft("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),L;return L}function _(L){return L.generateMipmaps}function M(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(L,E,U,J,he=!1){if(L!==null){if(n[L]!==void 0)return n[L];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let le=E;if(E===n.RED&&(U===n.FLOAT&&(le=n.R32F),U===n.HALF_FLOAT&&(le=n.R16F),U===n.UNSIGNED_BYTE&&(le=n.R8)),E===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(le=n.R8UI),U===n.UNSIGNED_SHORT&&(le=n.R16UI),U===n.UNSIGNED_INT&&(le=n.R32UI),U===n.BYTE&&(le=n.R8I),U===n.SHORT&&(le=n.R16I),U===n.INT&&(le=n.R32I)),E===n.RG&&(U===n.FLOAT&&(le=n.RG32F),U===n.HALF_FLOAT&&(le=n.RG16F),U===n.UNSIGNED_BYTE&&(le=n.RG8)),E===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(le=n.RG8UI),U===n.UNSIGNED_SHORT&&(le=n.RG16UI),U===n.UNSIGNED_INT&&(le=n.RG32UI),U===n.BYTE&&(le=n.RG8I),U===n.SHORT&&(le=n.RG16I),U===n.INT&&(le=n.RG32I)),E===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(le=n.RGB8UI),U===n.UNSIGNED_SHORT&&(le=n.RGB16UI),U===n.UNSIGNED_INT&&(le=n.RGB32UI),U===n.BYTE&&(le=n.RGB8I),U===n.SHORT&&(le=n.RGB16I),U===n.INT&&(le=n.RGB32I)),E===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),U===n.UNSIGNED_INT&&(le=n.RGBA32UI),U===n.BYTE&&(le=n.RGBA8I),U===n.SHORT&&(le=n.RGBA16I),U===n.INT&&(le=n.RGBA32I)),E===n.RGB&&(U===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),E===n.RGBA){const De=he?xc:Ct.getTransfer(J);U===n.FLOAT&&(le=n.RGBA32F),U===n.HALF_FLOAT&&(le=n.RGBA16F),U===n.UNSIGNED_BYTE&&(le=De===Ft?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function C(L,E){let U;return L?E===null||E===ir||E===Ja?U=n.DEPTH24_STENCIL8:E===Oi?U=n.DEPTH32F_STENCIL8:E===Za&&(U=n.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ir||E===Ja?U=n.DEPTH_COMPONENT24:E===Oi?U=n.DEPTH_COMPONENT32F:E===Za&&(U=n.DEPTH_COMPONENT16),U}function N(L,E){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==ln?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function I(L){const E=L.target;E.removeEventListener("dispose",I),w(E),E.isVideoTexture&&p.delete(E)}function F(L){const E=L.target;E.removeEventListener("dispose",F),W(E)}function w(L){const E=i.get(L);if(E.__webglInit===void 0)return;const U=L.source,J=g.get(U);if(J){const he=J[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&D(L),Object.keys(J).length===0&&g.delete(U)}i.remove(L)}function D(L){const E=i.get(L);n.deleteTexture(E.__webglTexture);const U=L.source,J=g.get(U);delete J[E.__cacheKey],u.memory.textures--}function W(L){const E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let he=0;he<E.__webglFramebuffer[J].length;he++)n.deleteFramebuffer(E.__webglFramebuffer[J][he]);else n.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)n.deleteFramebuffer(E.__webglFramebuffer[J]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const U=L.textures;for(let J=0,he=U.length;J<he;J++){const le=i.get(U[J]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),u.memory.textures--),i.remove(U[J])}i.remove(L)}let O=0;function $(){O=0}function Z(){const L=O;return L>=o.maxTextures&&ft("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),O+=1,L}function ee(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function Q(L,E){const U=i.get(L);if(L.isVideoTexture&&yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&U.__version!==L.version){const J=L.image;if(J===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(U,L,E);return}}else L.isExternalTexture&&(U.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+E)}function X(L,E){const U=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&U.__version!==L.version){ae(U,L,E);return}else L.isExternalTexture&&(U.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+E)}function q(L,E){const U=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&U.__version!==L.version){ae(U,L,E);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+E)}function G(L,E){const U=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&U.__version!==L.version){ve(U,L,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+E)}const ne={[qh]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[Yh]:n.MIRRORED_REPEAT},ue={[Sn]:n.NEAREST,[B1]:n.NEAREST_MIPMAP_NEAREST,[Au]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[Bd]:n.LINEAR_MIPMAP_NEAREST,[Fs]:n.LINEAR_MIPMAP_LINEAR},k={[G1]:n.NEVER,[Y1]:n.ALWAYS,[W1]:n.LESS,[hm]:n.LEQUAL,[j1]:n.EQUAL,[pm]:n.GEQUAL,[X1]:n.GREATER,[q1]:n.NOTEQUAL};function Y(L,E){if(E.type===Oi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===ln||E.magFilter===Bd||E.magFilter===Au||E.magFilter===Fs||E.minFilter===ln||E.minFilter===Bd||E.minFilter===Au||E.minFilter===Fs)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ne[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ne[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ne[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ue[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,k[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==Au&&E.minFilter!==Fs||E.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ce(L,E){let U=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",I));const J=E.source;let he=g.get(J);he===void 0&&(he={},g.set(J,he));const le=ee(E);if(le!==L.__cacheKey){he[le]===void 0&&(he[le]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,U=!0),he[le].usedTimes++;const De=he[L.__cacheKey];De!==void 0&&(he[L.__cacheKey].usedTimes--,De.usedTimes===0&&D(E)),L.__cacheKey=le,L.__webglTexture=he[le].texture}return U}function ke(L,E,U){return Math.floor(Math.floor(L/U)/E)}function $e(L,E,U,J){const le=L.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,U,J,E.data);else{le.sort((Se,be)=>Se.start-be.start);let De=0;for(let Se=1;Se<le.length;Se++){const be=le[De],Ke=le[Se],je=be.start+be.count,Ie=ke(Ke.start,E.width,4),ht=ke(be.start,E.width,4);Ke.start<=je+1&&Ie===ht&&ke(Ke.start+Ke.count-1,E.width,4)===Ie?be.count=Math.max(be.count,Ke.start+Ke.count-be.start):(++De,le[De]=Ke)}le.length=De+1;const Te=n.getParameter(n.UNPACK_ROW_LENGTH),He=n.getParameter(n.UNPACK_SKIP_PIXELS),nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Se=0,be=le.length;Se<be;Se++){const Ke=le[Se],je=Math.floor(Ke.start/4),Ie=Math.ceil(Ke.count/4),ht=je%E.width,H=Math.floor(je/E.width),Re=Ie,Ee=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,ht,H,Re,Ee,U,J,E.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Te),n.pixelStorei(n.UNPACK_SKIP_PIXELS,He),n.pixelStorei(n.UNPACK_SKIP_ROWS,nt)}}function ae(L,E,U){let J=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=n.TEXTURE_3D);const he=Ce(L,E),le=E.source;t.bindTexture(J,L.__webglTexture,n.TEXTURE0+U);const De=i.get(le);if(le.version!==De.__version||he===!0){t.activeTexture(n.TEXTURE0+U);const Te=Ct.getPrimaries(Ct.workingColorSpace),He=E.colorSpace===is?null:Ct.getPrimaries(E.colorSpace),nt=E.colorSpace===is||Te===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Se=T(E.image,!1,o.maxTextureSize);Se=St(E,Se);const be=a.convert(E.format,E.colorSpace),Ke=a.convert(E.type);let je=P(E.internalFormat,be,Ke,E.colorSpace,E.isVideoTexture);Y(J,E);let Ie;const ht=E.mipmaps,H=E.isVideoTexture!==!0,Re=De.__version===void 0||he===!0,Ee=le.dataReady,Ue=N(E,Se);if(E.isDepthTexture)je=C(E.format===Os,E.type),Re&&(H?t.texStorage2D(n.TEXTURE_2D,1,je,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,je,Se.width,Se.height,0,be,Ke,null));else if(E.isDataTexture)if(ht.length>0){H&&Re&&t.texStorage2D(n.TEXTURE_2D,Ue,je,ht[0].width,ht[0].height);for(let Me=0,me=ht.length;Me<me;Me++)Ie=ht[Me],H?Ee&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,be,Ke,Ie.data):t.texImage2D(n.TEXTURE_2D,Me,je,Ie.width,Ie.height,0,be,Ke,Ie.data);E.generateMipmaps=!1}else H?(Re&&t.texStorage2D(n.TEXTURE_2D,Ue,je,Se.width,Se.height),Ee&&$e(E,Se,be,Ke)):t.texImage2D(n.TEXTURE_2D,0,je,Se.width,Se.height,0,be,Ke,Se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,je,ht[0].width,ht[0].height,Se.depth);for(let Me=0,me=ht.length;Me<me;Me++)if(Ie=ht[Me],E.format!==xi)if(be!==null)if(H){if(Ee)if(E.layerUpdates.size>0){const Xe=c_(Ie.width,Ie.height,E.format,E.type);for(const lt of E.layerUpdates){const Ut=Ie.data.subarray(lt*Xe/Ie.data.BYTES_PER_ELEMENT,(lt+1)*Xe/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,lt,Ie.width,Ie.height,1,be,Ut)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,Se.depth,be,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,je,Ie.width,Ie.height,Se.depth,0,Ie.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,Se.depth,be,Ke,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,je,Ie.width,Ie.height,Se.depth,0,be,Ke,Ie.data)}else{H&&Re&&t.texStorage2D(n.TEXTURE_2D,Ue,je,ht[0].width,ht[0].height);for(let Me=0,me=ht.length;Me<me;Me++)Ie=ht[Me],E.format!==xi?be!==null?H?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,be,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,je,Ie.width,Ie.height,0,Ie.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Ee&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,be,Ke,Ie.data):t.texImage2D(n.TEXTURE_2D,Me,je,Ie.width,Ie.height,0,be,Ke,Ie.data)}else if(E.isDataArrayTexture)if(H){if(Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,je,Se.width,Se.height,Se.depth),Ee)if(E.layerUpdates.size>0){const Me=c_(Se.width,Se.height,E.format,E.type);for(const me of E.layerUpdates){const Xe=Se.data.subarray(me*Me/Se.data.BYTES_PER_ELEMENT,(me+1)*Me/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,Se.width,Se.height,1,be,Ke,Xe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,be,Ke,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,je,Se.width,Se.height,Se.depth,0,be,Ke,Se.data);else if(E.isData3DTexture)H?(Re&&t.texStorage3D(n.TEXTURE_3D,Ue,je,Se.width,Se.height,Se.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,be,Ke,Se.data)):t.texImage3D(n.TEXTURE_3D,0,je,Se.width,Se.height,Se.depth,0,be,Ke,Se.data);else if(E.isFramebufferTexture){if(Re)if(H)t.texStorage2D(n.TEXTURE_2D,Ue,je,Se.width,Se.height);else{let Me=Se.width,me=Se.height;for(let Xe=0;Xe<Ue;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,je,Me,me,0,be,Ke,null),Me>>=1,me>>=1}}else if(ht.length>0){if(H&&Re){const Me=ze(ht[0]);t.texStorage2D(n.TEXTURE_2D,Ue,je,Me.width,Me.height)}for(let Me=0,me=ht.length;Me<me;Me++)Ie=ht[Me],H?Ee&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,be,Ke,Ie):t.texImage2D(n.TEXTURE_2D,Me,je,be,Ke,Ie);E.generateMipmaps=!1}else if(H){if(Re){const Me=ze(Se);t.texStorage2D(n.TEXTURE_2D,Ue,je,Me.width,Me.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Ke,Se)}else t.texImage2D(n.TEXTURE_2D,0,je,be,Ke,Se);_(E)&&M(J),De.__version=le.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ve(L,E,U){if(E.image.length!==6)return;const J=Ce(L,E),he=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+U);const le=i.get(he);if(he.version!==le.__version||J===!0){t.activeTexture(n.TEXTURE0+U);const De=Ct.getPrimaries(Ct.workingColorSpace),Te=E.colorSpace===is?null:Ct.getPrimaries(E.colorSpace),He=E.colorSpace===is||De===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);const nt=E.isCompressedTexture||E.image[0].isCompressedTexture,Se=E.image[0]&&E.image[0].isDataTexture,be=[];for(let me=0;me<6;me++)!nt&&!Se?be[me]=T(E.image[me],!0,o.maxCubemapSize):be[me]=Se?E.image[me].image:E.image[me],be[me]=St(E,be[me]);const Ke=be[0],je=a.convert(E.format,E.colorSpace),Ie=a.convert(E.type),ht=P(E.internalFormat,je,Ie,E.colorSpace),H=E.isVideoTexture!==!0,Re=le.__version===void 0||J===!0,Ee=he.dataReady;let Ue=N(E,Ke);Y(n.TEXTURE_CUBE_MAP,E);let Me;if(nt){H&&Re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ht,Ke.width,Ke.height);for(let me=0;me<6;me++){Me=be[me].mipmaps;for(let Xe=0;Xe<Me.length;Xe++){const lt=Me[Xe];E.format!==xi?je!==null?H?Ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,lt.width,lt.height,je,lt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,ht,lt.width,lt.height,0,lt.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,lt.width,lt.height,je,Ie,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,ht,lt.width,lt.height,0,je,Ie,lt.data)}}}else{if(Me=E.mipmaps,H&&Re){Me.length>0&&Ue++;const me=ze(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ht,me.width,me.height)}for(let me=0;me<6;me++)if(Se){H?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,be[me].width,be[me].height,je,Ie,be[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ht,be[me].width,be[me].height,0,je,Ie,be[me].data);for(let Xe=0;Xe<Me.length;Xe++){const Ut=Me[Xe].image[me].image;H?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,Ut.width,Ut.height,je,Ie,Ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,ht,Ut.width,Ut.height,0,je,Ie,Ut.data)}}else{H?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,je,Ie,be[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ht,je,Ie,be[me]);for(let Xe=0;Xe<Me.length;Xe++){const lt=Me[Xe];H?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,je,Ie,lt.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,ht,je,Ie,lt.image[me])}}}_(E)&&M(n.TEXTURE_CUBE_MAP),le.__version=he.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ge(L,E,U,J,he,le){const De=a.convert(U.format,U.colorSpace),Te=a.convert(U.type),He=P(U.internalFormat,De,Te,U.colorSpace),nt=i.get(E),Se=i.get(U);if(Se.__renderTarget=E,!nt.__hasExternalTextures){const be=Math.max(1,E.width>>le),Ke=Math.max(1,E.height>>le);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,le,He,be,Ke,E.depth,0,De,Te,null):t.texImage2D(he,le,He,be,Ke,0,De,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Bt(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,he,Se.__webglTexture,0,V(E)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,he,Se.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(L,E,U){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){const J=E.depthTexture,he=J&&J.isDepthTexture?J.type:null,le=C(E.stencilBuffer,he),De=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Bt(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,V(E),le,E.width,E.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,V(E),le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,le,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,L)}else{const J=E.textures;for(let he=0;he<J.length;he++){const le=J[he],De=a.convert(le.format,le.colorSpace),Te=a.convert(le.type),He=P(le.internalFormat,De,Te,le.colorSpace);Bt(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,V(E),He,E.width,E.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,V(E),He,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,He,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(L,E,U){const J=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=i.get(E.depthTexture);if(he.__renderTarget=E,(!he.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J){if(he.__webglInit===void 0&&(he.__webglInit=!0,E.depthTexture.addEventListener("dispose",I)),he.__webglTexture===void 0){he.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Y(n.TEXTURE_CUBE_MAP,E.depthTexture);const nt=a.convert(E.depthTexture.format),Se=a.convert(E.depthTexture.type);let be;E.depthTexture.format===Ar?be=n.DEPTH_COMPONENT24:E.depthTexture.format===Os&&(be=n.DEPTH24_STENCIL8);for(let Ke=0;Ke<6;Ke++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,be,E.width,E.height,0,nt,Se,null)}}else Q(E.depthTexture,0);const le=he.__webglTexture,De=V(E),Te=J?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,He=E.depthTexture.format===Os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ar)Bt(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,He,Te,le,0,De):n.framebufferTexture2D(n.FRAMEBUFFER,He,Te,le,0);else if(E.depthTexture.format===Os)Bt(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,He,Te,le,0,De):n.framebufferTexture2D(n.FRAMEBUFFER,He,Te,le,0);else throw new Error("Unknown depthTexture format")}function rt(L){const E=i.get(L),U=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",he)};J.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=J}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(U)for(let J=0;J<6;J++)We(E.__webglFramebuffer[J],L,J);else{const J=L.texture.mipmaps;J&&J.length>0?We(E.__webglFramebuffer[0],L,0):We(E.__webglFramebuffer,L,0)}else if(U){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=n.createRenderbuffer(),Ve(E.__webglDepthbuffer[J],L,!1);else{const he=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,le)}}else{const J=L.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ve(E.__webglDepthbuffer,L,!1);else{const he=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(L,E,U){const J=i.get(L);E!==void 0&&ge(J.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&rt(L)}function vt(L){const E=L.texture,U=i.get(L),J=i.get(E);L.addEventListener("dispose",F);const he=L.textures,le=L.isWebGLCubeRenderTarget===!0,De=he.length>1;if(De||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=E.version,u.memory.textures++),le){U.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(E.mipmaps&&E.mipmaps.length>0){U.__webglFramebuffer[Te]=[];for(let He=0;He<E.mipmaps.length;He++)U.__webglFramebuffer[Te][He]=n.createFramebuffer()}else U.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){U.__webglFramebuffer=[];for(let Te=0;Te<E.mipmaps.length;Te++)U.__webglFramebuffer[Te]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(De)for(let Te=0,He=he.length;Te<He;Te++){const nt=i.get(he[Te]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),u.memory.textures++)}if(L.samples>0&&Bt(L)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Te=0;Te<he.length;Te++){const He=he[Te];U.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[Te]);const nt=a.convert(He.format,He.colorSpace),Se=a.convert(He.type),be=P(He.internalFormat,nt,Se,He.colorSpace,L.isXRRenderTarget===!0),Ke=V(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,be,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,U.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(U.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Y(n.TEXTURE_CUBE_MAP,E);for(let Te=0;Te<6;Te++)if(E.mipmaps&&E.mipmaps.length>0)for(let He=0;He<E.mipmaps.length;He++)ge(U.__webglFramebuffer[Te][He],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,He);else ge(U.__webglFramebuffer[Te],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);_(E)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Te=0,He=he.length;Te<He;Te++){const nt=he[Te],Se=i.get(nt);let be=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(be=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,Se.__webglTexture),Y(be,nt),ge(U.__webglFramebuffer,L,nt,n.COLOR_ATTACHMENT0+Te,be,0),_(nt)&&M(be)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,J.__webglTexture),Y(Te,E),E.mipmaps&&E.mipmaps.length>0)for(let He=0;He<E.mipmaps.length;He++)ge(U.__webglFramebuffer[He],L,E,n.COLOR_ATTACHMENT0,Te,He);else ge(U.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,Te,0);_(E)&&M(Te),t.unbindTexture()}L.depthBuffer&&rt(L)}function Et(L){const E=L.textures;for(let U=0,J=E.length;U<J;U++){const he=E[U];if(_(he)){const le=A(L),De=i.get(he).__webglTexture;t.bindTexture(le,De),M(le),t.unbindTexture()}}}const Rt=[],dt=[];function kt(L){if(L.samples>0){if(Bt(L)===!1){const E=L.textures,U=L.width,J=L.height;let he=n.COLOR_BUFFER_BIT;const le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(L),Te=E.length>1;if(Te)for(let nt=0;nt<E.length;nt++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const He=L.texture.mipmaps;He&&He.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let nt=0;nt<E.length;nt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[nt]);const Se=i.get(E[nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,U,J,0,0,U,J,he,n.NEAREST),d===!0&&(Rt.length=0,dt.length=0,Rt.push(n.COLOR_ATTACHMENT0+nt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Rt.push(le),dt.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let nt=0;nt<E.length;nt++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,De.__webglColorRenderbuffer[nt]);const Se=i.get(E[nt]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&d){const E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function V(L){return Math.min(o.maxSamples,L.samples)}function Bt(L){const E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function yt(L){const E=u.render.frame;p.get(L)!==E&&(p.set(L,E),L.update())}function St(L,E){const U=L.colorSpace,J=L.format,he=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||U!==Ho&&U!==is&&(Ct.getTransfer(U)===Ft?(J!==xi||he!==_i)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",U)),E}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=$,this.setTexture2D=Q,this.setTexture2DArray=X,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=qt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Bt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function v2(n,e){function t(i,o=is){let a;const u=Ct.getTransfer(o);if(i===_i)return n.UNSIGNED_BYTE;if(i===lm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===um)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Py)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cy)return n.BYTE;if(i===Ry)return n.SHORT;if(i===Za)return n.UNSIGNED_SHORT;if(i===am)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===rr)return n.HALF_FLOAT;if(i===Ly)return n.ALPHA;if(i===Ny)return n.RGB;if(i===xi)return n.RGBA;if(i===Ar)return n.DEPTH_COMPONENT;if(i===Os)return n.DEPTH_STENCIL;if(i===Iy)return n.RED;if(i===cm)return n.RED_INTEGER;if(i===zo)return n.RG;if(i===fm)return n.RG_INTEGER;if(i===dm)return n.RGBA_INTEGER;if(i===oc||i===ac||i===lc||i===uc)if(u===Ft)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===oc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===oc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$h||i===Kh||i===Zh||i===Jh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===$h)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qh||i===ep||i===tp||i===np||i===ip||i===rp||i===sp)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Qh||i===ep)return u===Ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===tp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===np)return a.COMPRESSED_R11_EAC;if(i===ip)return a.COMPRESSED_SIGNED_R11_EAC;if(i===rp)return a.COMPRESSED_RG11_EAC;if(i===sp)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===op||i===ap||i===lp||i===up||i===cp||i===fp||i===dp||i===hp||i===pp||i===mp||i===gp||i===vp||i===_p||i===xp)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===op)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ap)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===up)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_p)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xp)return u===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yp||i===Sp||i===Mp)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===yp)return u===Ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sp)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mp)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ep||i===Tp||i===wp||i===Ap)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ep)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Tp)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wp)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ap)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ja?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const _2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x2=`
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

}`;class y2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Xy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new sr({vertexShader:_2,fragmentShader:x2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Si(new zs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S2 extends Xo{constructor(e,t){super();const i=this;let o=null,a=1,u=null,c="local-floor",d=1,h=null,p=null,v=null,g=null,x=null,S=null;const T=typeof XRWebGLBinding<"u",_=new y2,M={},A=t.getContextAttributes();let P=null,C=null;const N=[],I=[],F=new pt;let w=null;const D=new Ui;D.viewport=new Jt;const W=new Ui;W.viewport=new Jt;const O=[D,W],$=new LA;let Z=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ve=N[ae];return ve===void 0&&(ve=new qd,N[ae]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ae){let ve=N[ae];return ve===void 0&&(ve=new qd,N[ae]=ve),ve.getGripSpace()},this.getHand=function(ae){let ve=N[ae];return ve===void 0&&(ve=new qd,N[ae]=ve),ve.getHandSpace()};function Q(ae){const ve=I.indexOf(ae.inputSource);if(ve===-1)return;const ge=N[ve];ge!==void 0&&(ge.update(ae.inputSource,ae.frame,h||u),ge.dispatchEvent({type:ae.type,data:ae.inputSource}))}function X(){o.removeEventListener("select",Q),o.removeEventListener("selectstart",Q),o.removeEventListener("selectend",Q),o.removeEventListener("squeeze",Q),o.removeEventListener("squeezestart",Q),o.removeEventListener("squeezeend",Q),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",q);for(let ae=0;ae<N.length;ae++){const ve=I[ae];ve!==null&&(I[ae]=null,N[ae].disconnect(ve))}Z=null,ee=null,_.reset();for(const ae in M)delete M[ae];e.setRenderTarget(P),x=null,g=null,v=null,o=null,C=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){a=ae,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){c=ae,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(ae){h=ae},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return v===null&&T&&(v=new XRWebGLBinding(o,t)),v},this.getFrame=function(){return S},this.getSession=function(){return o},this.setSession=async function(ae){if(o=ae,o!==null){if(P=e.getRenderTarget(),o.addEventListener("select",Q),o.addEventListener("selectstart",Q),o.addEventListener("selectend",Q),o.addEventListener("squeeze",Q),o.addEventListener("squeezestart",Q),o.addEventListener("squeezeend",Q),o.addEventListener("end",X),o.addEventListener("inputsourceschange",q),A.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(F),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ve=null,We=null;A.depth&&(We=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=A.stencil?Os:Ar,Ve=A.stencil?Ja:ir);const rt={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:a};v=this.getBinding(),g=v.createProjectionLayer(rt),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new ki(g.textureWidth,g.textureHeight,{format:xi,type:_i,depthTexture:new Qa(g.textureWidth,g.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const ge={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(o,t,ge),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),C=new ki(x.framebufferWidth,x.framebufferHeight,{format:xi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await o.requestReferenceSpace(c),$e.setContext(o),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(ae){for(let ve=0;ve<ae.removed.length;ve++){const ge=ae.removed[ve],Ve=I.indexOf(ge);Ve>=0&&(I[Ve]=null,N[Ve].disconnect(ge))}for(let ve=0;ve<ae.added.length;ve++){const ge=ae.added[ve];let Ve=I.indexOf(ge);if(Ve===-1){for(let rt=0;rt<N.length;rt++)if(rt>=I.length){I.push(ge),Ve=rt;break}else if(I[rt]===null){I[rt]=ge,Ve=rt;break}if(Ve===-1)break}const We=N[Ve];We&&We.connect(ge)}}const G=new oe,ne=new oe;function ue(ae,ve,ge){G.setFromMatrixPosition(ve.matrixWorld),ne.setFromMatrixPosition(ge.matrixWorld);const Ve=G.distanceTo(ne),We=ve.projectionMatrix.elements,rt=ge.projectionMatrix.elements,qt=We[14]/(We[10]-1),vt=We[14]/(We[10]+1),Et=(We[9]+1)/We[5],Rt=(We[9]-1)/We[5],dt=(We[8]-1)/We[0],kt=(rt[8]+1)/rt[0],V=qt*dt,Bt=qt*kt,yt=Ve/(-dt+kt),St=yt*-dt;if(ve.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(St),ae.translateZ(yt),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),We[10]===-1)ae.projectionMatrix.copy(ve.projectionMatrix),ae.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const ze=qt+yt,L=vt+yt,E=V-St,U=Bt+(Ve-St),J=Et*vt/L*ze,he=Rt*vt/L*ze;ae.projectionMatrix.makePerspective(E,U,J,he,ze,L),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function k(ae,ve){ve===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ve.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(o===null)return;let ve=ae.near,ge=ae.far;_.texture!==null&&(_.depthNear>0&&(ve=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),$.near=W.near=D.near=ve,$.far=W.far=D.far=ge,(Z!==$.near||ee!==$.far)&&(o.updateRenderState({depthNear:$.near,depthFar:$.far}),Z=$.near,ee=$.far),$.layers.mask=ae.layers.mask|6,D.layers.mask=$.layers.mask&-5,W.layers.mask=$.layers.mask&-3;const Ve=ae.parent,We=$.cameras;k($,Ve);for(let rt=0;rt<We.length;rt++)k(We[rt],Ve);We.length===2?ue($,D,W):$.projectionMatrix.copy(D.projectionMatrix),Y(ae,$,Ve)};function Y(ae,ve,ge){ge===null?ae.matrix.copy(ve.matrixWorld):(ae.matrix.copy(ge.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ve.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ve.projectionMatrix),ae.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=bp*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(g===null&&x===null))return d},this.setFoveation=function(ae){d=ae,g!==null&&(g.fixedFoveation=ae),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ae)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh($)},this.getCameraTexture=function(ae){return M[ae]};let Ce=null;function ke(ae,ve){if(p=ve.getViewerPose(h||u),S=ve,p!==null){const ge=p.views;x!==null&&(e.setRenderTargetFramebuffer(C,x.framebuffer),e.setRenderTarget(C));let Ve=!1;ge.length!==$.cameras.length&&($.cameras.length=0,Ve=!0);for(let vt=0;vt<ge.length;vt++){const Et=ge[vt];let Rt=null;if(x!==null)Rt=x.getViewport(Et);else{const kt=v.getViewSubImage(g,Et);Rt=kt.viewport,vt===0&&(e.setRenderTargetTextures(C,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(C))}let dt=O[vt];dt===void 0&&(dt=new Ui,dt.layers.enable(vt),dt.viewport=new Jt,O[vt]=dt),dt.matrix.fromArray(Et.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Et.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),vt===0&&($.matrix.copy(dt.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Ve===!0&&$.cameras.push(dt)}const We=o.enabledFeatures;if(We&&We.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){v=i.getBinding();const vt=v.getDepthInformation(ge[0]);vt&&vt.isValid&&vt.texture&&_.init(vt,o.renderState)}if(We&&We.includes("camera-access")&&T){e.state.unbindTexture(),v=i.getBinding();for(let vt=0;vt<ge.length;vt++){const Et=ge[vt].camera;if(Et){let Rt=M[Et];Rt||(Rt=new Xy,M[Et]=Rt);const dt=v.getCameraImage(Et);Rt.sourceTexture=dt}}}}for(let ge=0;ge<N.length;ge++){const Ve=I[ge],We=N[ge];Ve!==null&&We!==void 0&&We.update(Ve,ve,h||u)}Ce&&Ce(ae,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),S=null}const $e=new $y;$e.setAnimationLoop(ke),this.setAnimationLoop=function(ae){Ce=ae},this.dispose=function(){}}}const Rs=new br,M2=new nn;function E2(n,e){function t(_,M){_.matrixAutoUpdate===!0&&_.updateMatrix(),M.value.copy(_.matrix)}function i(_,M){M.color.getRGB(_.fogColor.value,qy(n)),M.isFog?(_.fogNear.value=M.near,_.fogFar.value=M.far):M.isFogExp2&&(_.fogDensity.value=M.density)}function o(_,M,A,P,C){M.isMeshBasicMaterial?a(_,M):M.isMeshLambertMaterial?(a(_,M),M.envMap&&(_.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(a(_,M),v(_,M)):M.isMeshPhongMaterial?(a(_,M),p(_,M),M.envMap&&(_.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(a(_,M),g(_,M),M.isMeshPhysicalMaterial&&x(_,M,C)):M.isMeshMatcapMaterial?(a(_,M),S(_,M)):M.isMeshDepthMaterial?a(_,M):M.isMeshDistanceMaterial?(a(_,M),T(_,M)):M.isMeshNormalMaterial?a(_,M):M.isLineBasicMaterial?(u(_,M),M.isLineDashedMaterial&&c(_,M)):M.isPointsMaterial?d(_,M,A,P):M.isSpriteMaterial?h(_,M):M.isShadowMaterial?(_.color.value.copy(M.color),_.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function a(_,M){_.opacity.value=M.opacity,M.color&&_.diffuse.value.copy(M.color),M.emissive&&_.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(_.map.value=M.map,t(M.map,_.mapTransform)),M.alphaMap&&(_.alphaMap.value=M.alphaMap,t(M.alphaMap,_.alphaMapTransform)),M.bumpMap&&(_.bumpMap.value=M.bumpMap,t(M.bumpMap,_.bumpMapTransform),_.bumpScale.value=M.bumpScale,M.side===$n&&(_.bumpScale.value*=-1)),M.normalMap&&(_.normalMap.value=M.normalMap,t(M.normalMap,_.normalMapTransform),_.normalScale.value.copy(M.normalScale),M.side===$n&&_.normalScale.value.negate()),M.displacementMap&&(_.displacementMap.value=M.displacementMap,t(M.displacementMap,_.displacementMapTransform),_.displacementScale.value=M.displacementScale,_.displacementBias.value=M.displacementBias),M.emissiveMap&&(_.emissiveMap.value=M.emissiveMap,t(M.emissiveMap,_.emissiveMapTransform)),M.specularMap&&(_.specularMap.value=M.specularMap,t(M.specularMap,_.specularMapTransform)),M.alphaTest>0&&(_.alphaTest.value=M.alphaTest);const A=e.get(M),P=A.envMap,C=A.envMapRotation;P&&(_.envMap.value=P,Rs.copy(C),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),_.envMapRotation.value.setFromMatrix4(M2.makeRotationFromEuler(Rs)),_.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=M.reflectivity,_.ior.value=M.ior,_.refractionRatio.value=M.refractionRatio),M.lightMap&&(_.lightMap.value=M.lightMap,_.lightMapIntensity.value=M.lightMapIntensity,t(M.lightMap,_.lightMapTransform)),M.aoMap&&(_.aoMap.value=M.aoMap,_.aoMapIntensity.value=M.aoMapIntensity,t(M.aoMap,_.aoMapTransform))}function u(_,M){_.diffuse.value.copy(M.color),_.opacity.value=M.opacity,M.map&&(_.map.value=M.map,t(M.map,_.mapTransform))}function c(_,M){_.dashSize.value=M.dashSize,_.totalSize.value=M.dashSize+M.gapSize,_.scale.value=M.scale}function d(_,M,A,P){_.diffuse.value.copy(M.color),_.opacity.value=M.opacity,_.size.value=M.size*A,_.scale.value=P*.5,M.map&&(_.map.value=M.map,t(M.map,_.uvTransform)),M.alphaMap&&(_.alphaMap.value=M.alphaMap,t(M.alphaMap,_.alphaMapTransform)),M.alphaTest>0&&(_.alphaTest.value=M.alphaTest)}function h(_,M){_.diffuse.value.copy(M.color),_.opacity.value=M.opacity,_.rotation.value=M.rotation,M.map&&(_.map.value=M.map,t(M.map,_.mapTransform)),M.alphaMap&&(_.alphaMap.value=M.alphaMap,t(M.alphaMap,_.alphaMapTransform)),M.alphaTest>0&&(_.alphaTest.value=M.alphaTest)}function p(_,M){_.specular.value.copy(M.specular),_.shininess.value=Math.max(M.shininess,1e-4)}function v(_,M){M.gradientMap&&(_.gradientMap.value=M.gradientMap)}function g(_,M){_.metalness.value=M.metalness,M.metalnessMap&&(_.metalnessMap.value=M.metalnessMap,t(M.metalnessMap,_.metalnessMapTransform)),_.roughness.value=M.roughness,M.roughnessMap&&(_.roughnessMap.value=M.roughnessMap,t(M.roughnessMap,_.roughnessMapTransform)),M.envMap&&(_.envMapIntensity.value=M.envMapIntensity)}function x(_,M,A){_.ior.value=M.ior,M.sheen>0&&(_.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),_.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(_.sheenColorMap.value=M.sheenColorMap,t(M.sheenColorMap,_.sheenColorMapTransform)),M.sheenRoughnessMap&&(_.sheenRoughnessMap.value=M.sheenRoughnessMap,t(M.sheenRoughnessMap,_.sheenRoughnessMapTransform))),M.clearcoat>0&&(_.clearcoat.value=M.clearcoat,_.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(_.clearcoatMap.value=M.clearcoatMap,t(M.clearcoatMap,_.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,t(M.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(_.clearcoatNormalMap.value=M.clearcoatNormalMap,t(M.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===$n&&_.clearcoatNormalScale.value.negate())),M.dispersion>0&&(_.dispersion.value=M.dispersion),M.iridescence>0&&(_.iridescence.value=M.iridescence,_.iridescenceIOR.value=M.iridescenceIOR,_.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(_.iridescenceMap.value=M.iridescenceMap,t(M.iridescenceMap,_.iridescenceMapTransform)),M.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=M.iridescenceThicknessMap,t(M.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),M.transmission>0&&(_.transmission.value=M.transmission,_.transmissionSamplerMap.value=A.texture,_.transmissionSamplerSize.value.set(A.width,A.height),M.transmissionMap&&(_.transmissionMap.value=M.transmissionMap,t(M.transmissionMap,_.transmissionMapTransform)),_.thickness.value=M.thickness,M.thicknessMap&&(_.thicknessMap.value=M.thicknessMap,t(M.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=M.attenuationDistance,_.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(_.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(_.anisotropyMap.value=M.anisotropyMap,t(M.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=M.specularIntensity,_.specularColor.value.copy(M.specularColor),M.specularColorMap&&(_.specularColorMap.value=M.specularColorMap,t(M.specularColorMap,_.specularColorMapTransform)),M.specularIntensityMap&&(_.specularIntensityMap.value=M.specularIntensityMap,t(M.specularIntensityMap,_.specularIntensityMapTransform))}function S(_,M){M.matcap&&(_.matcap.value=M.matcap)}function T(_,M){const A=e.get(M).light;_.referencePosition.value.setFromMatrixPosition(A.matrixWorld),_.nearDistance.value=A.shadow.camera.near,_.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function T2(n,e,t,i){let o={},a={},u=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function d(A,P){const C=P.program;i.uniformBlockBinding(A,C)}function h(A,P){let C=o[A.id];C===void 0&&(S(A),C=p(A),o[A.id]=C,A.addEventListener("dispose",_));const N=P.program;i.updateUBOMapping(A,N);const I=e.render.frame;a[A.id]!==I&&(g(A),a[A.id]=I)}function p(A){const P=v();A.__bindingPointIndex=P;const C=n.createBuffer(),N=A.__size,I=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,N,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,P,C),C}function v(){for(let A=0;A<c;A++)if(u.indexOf(A)===-1)return u.push(A),A;return Dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){const P=o[A.id],C=A.uniforms,N=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let I=0,F=C.length;I<F;I++){const w=Array.isArray(C[I])?C[I]:[C[I]];for(let D=0,W=w.length;D<W;D++){const O=w[D];if(x(O,I,D,N)===!0){const $=O.__offset,Z=Array.isArray(O.value)?O.value:[O.value];let ee=0;for(let Q=0;Q<Z.length;Q++){const X=Z[Q],q=T(X);typeof X=="number"||typeof X=="boolean"?(O.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,$+ee,O.__data)):X.isMatrix3?(O.__data[0]=X.elements[0],O.__data[1]=X.elements[1],O.__data[2]=X.elements[2],O.__data[3]=0,O.__data[4]=X.elements[3],O.__data[5]=X.elements[4],O.__data[6]=X.elements[5],O.__data[7]=0,O.__data[8]=X.elements[6],O.__data[9]=X.elements[7],O.__data[10]=X.elements[8],O.__data[11]=0):(X.toArray(O.__data,ee),ee+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,$,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(A,P,C,N){const I=A.value,F=P+"_"+C;if(N[F]===void 0)return typeof I=="number"||typeof I=="boolean"?N[F]=I:N[F]=I.clone(),!0;{const w=N[F];if(typeof I=="number"||typeof I=="boolean"){if(w!==I)return N[F]=I,!0}else if(w.equals(I)===!1)return w.copy(I),!0}return!1}function S(A){const P=A.uniforms;let C=0;const N=16;for(let F=0,w=P.length;F<w;F++){const D=Array.isArray(P[F])?P[F]:[P[F]];for(let W=0,O=D.length;W<O;W++){const $=D[W],Z=Array.isArray($.value)?$.value:[$.value];for(let ee=0,Q=Z.length;ee<Q;ee++){const X=Z[ee],q=T(X),G=C%N,ne=G%q.boundary,ue=G+ne;C+=ne,ue!==0&&N-ue<q.storage&&(C+=N-ue),$.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=C,C+=q.storage}}}const I=C%N;return I>0&&(C+=N-I),A.__size=C,A.__cache={},this}function T(A){const P={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(P.boundary=4,P.storage=4):A.isVector2?(P.boundary=8,P.storage=8):A.isVector3||A.isColor?(P.boundary=16,P.storage=12):A.isVector4?(P.boundary=16,P.storage=16):A.isMatrix3?(P.boundary=48,P.storage=48):A.isMatrix4?(P.boundary=64,P.storage=64):A.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ft("WebGLRenderer: Unsupported uniform value type.",A),P}function _(A){const P=A.target;P.removeEventListener("dispose",_);const C=u.indexOf(P.__bindingPointIndex);u.splice(C,1),n.deleteBuffer(o[P.id]),delete o[P.id],delete a[P.id]}function M(){for(const A in o)n.deleteBuffer(o[A]);u=[],o={},a={}}return{bind:d,update:h,dispose:M}}const w2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function A2(){return Ki===null&&(Ki=new Gy(w2,16,16,zo,rr),Ki.name="DFG_LUT",Ki.minFilter=ln,Ki.magFilter=ln,Ki.wrapS=ri,Ki.wrapT=ri,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class b2{constructor(e={}){const{canvas:t=K1(),context:i=null,depth:o=!0,stencil:a=!1,alpha:u=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:g=!1,outputBufferType:x=_i}=e;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=u;const T=x,_=new Set([dm,fm,cm]),M=new Set([_i,ir,Za,Ja,lm,um]),A=new Uint32Array(4),P=new Int32Array(4);let C=null,N=null;const I=[],F=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let W=!1;this._outputColorSpace=vi;let O=0,$=0,Z=null,ee=-1,Q=null;const X=new Jt,q=new Jt;let G=null;const ne=new Nt(0);let ue=0,k=t.width,Y=t.height,Ce=1,ke=null,$e=null;const ae=new Jt(0,0,k,Y),ve=new Jt(0,0,k,Y);let ge=!1;const Ve=new Wy;let We=!1,rt=!1;const qt=new nn,vt=new oe,Et=new Jt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function kt(){return Z===null?Ce:1}let V=i;function Bt(R,K){return t.getContext(R,K)}try{const R={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${om}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ut,!1),V===null){const K="webgl2";if(V=Bt(K,R),V===null)throw Bt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Dt("WebGLRenderer: "+R.message),R}let yt,St,ze,L,E,U,J,he,le,De,Te,He,nt,Se,be,Ke,je,Ie,ht,H,Re,Ee,Ue;function Me(){yt=new bR(V),yt.init(),Re=new v2(V,yt),St=new xR(V,yt,e,Re),ze=new m2(V,yt),St.reversedDepthBuffer&&g&&ze.buffers.depth.setReversed(!0),L=new PR(V),E=new t2,U=new g2(V,yt,ze,E,St,Re,L),J=new AR(D),he=new UA(V),Ee=new vR(V,he),le=new CR(V,he,L,Ee),De=new LR(V,le,he,Ee,L),Ie=new DR(V,St,U),be=new yR(E),Te=new e2(D,J,yt,St,Ee,be),He=new E2(D,E),nt=new i2,Se=new u2(yt),je=new gR(D,J,ze,De,S,d),Ke=new p2(D,De,St),Ue=new T2(V,L,St,ze),ht=new _R(V,yt,L),H=new RR(V,yt,L),L.programs=Te.programs,D.capabilities=St,D.extensions=yt,D.properties=E,D.renderLists=nt,D.shadowMap=Ke,D.state=ze,D.info=L}Me(),T!==_i&&(w=new IR(T,t.width,t.height,o,a));const me=new S2(D,V);this.xr=me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(R){R!==void 0&&(Ce=R,this.setSize(k,Y,!1))},this.getSize=function(R){return R.set(k,Y)},this.setSize=function(R,K,fe=!0){if(me.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,Y=K,t.width=Math.floor(R*Ce),t.height=Math.floor(K*Ce),fe===!0&&(t.style.width=R+"px",t.style.height=K+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(k*Ce,Y*Ce).floor()},this.setDrawingBufferSize=function(R,K,fe){k=R,Y=K,Ce=fe,t.width=Math.floor(R*fe),t.height=Math.floor(K*fe),this.setViewport(0,0,R,K)},this.setEffects=function(R){if(T===_i){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let K=0;K<R.length;K++)if(R[K].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(X)},this.getViewport=function(R){return R.copy(ae)},this.setViewport=function(R,K,fe,se){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,K,fe,se),ze.viewport(X.copy(ae).multiplyScalar(Ce).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,K,fe,se){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,K,fe,se),ze.scissor(q.copy(ve).multiplyScalar(Ce).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){ze.setScissorTest(ge=R)},this.setOpaqueSort=function(R){ke=R},this.setTransparentSort=function(R){$e=R},this.getClearColor=function(R){return R.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,fe=!0){let se=0;if(R){let ie=!1;if(Z!==null){const Le=Z.texture.format;ie=_.has(Le)}if(ie){const Le=Z.texture.type,Be=M.has(Le),Pe=je.getClearColor(),Fe=je.getClearAlpha(),et=Pe.r,it=Pe.g,mt=Pe.b;Be?(A[0]=et,A[1]=it,A[2]=mt,A[3]=Fe,V.clearBufferuiv(V.COLOR,0,A)):(P[0]=et,P[1]=it,P[2]=mt,P[3]=Fe,V.clearBufferiv(V.COLOR,0,P))}else se|=V.COLOR_BUFFER_BIT}K&&(se|=V.DEPTH_BUFFER_BIT),fe&&(se|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&V.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ut,!1),je.dispose(),nt.dispose(),Se.dispose(),E.dispose(),J.dispose(),De.dispose(),Ee.dispose(),Ue.dispose(),Te.dispose(),me.dispose(),me.removeEventListener("sessionstart",Cr),me.removeEventListener("sessionend",us),ai.stop()};function Xe(R){R.preventDefault(),Hv("WebGLRenderer: Context Lost."),W=!0}function lt(){Hv("WebGLRenderer: Context Restored."),W=!1;const R=L.autoReset,K=Ke.enabled,fe=Ke.autoUpdate,se=Ke.needsUpdate,ie=Ke.type;Me(),L.autoReset=R,Ke.enabled=K,Ke.autoUpdate=fe,Ke.needsUpdate=se,Ke.type=ie}function Ut(R){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function At(R){const K=R.target;K.removeEventListener("dispose",At),oi(K)}function oi(R){Pn(R),E.remove(R)}function Pn(R){const K=E.get(R).programs;K!==void 0&&(K.forEach(function(fe){Te.releaseProgram(fe)}),R.isShaderMaterial&&Te.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,fe,se,ie,Le){K===null&&(K=Rt);const Be=ie.isMesh&&ie.matrixWorld.determinant()<0,Pe=yl(R,K,fe,se,ie);ze.setMaterial(se,Be);let Fe=fe.index,et=1;if(se.wireframe===!0){if(Fe=le.getWireframeAttribute(fe),Fe===void 0)return;et=2}const it=fe.drawRange,mt=fe.attributes.position;let tt=it.start*et,It=(it.start+it.count)*et;Le!==null&&(tt=Math.max(tt,Le.start*et),It=Math.min(It,(Le.start+Le.count)*et)),Fe!==null?(tt=Math.max(tt,0),It=Math.min(It,Fe.count)):mt!=null&&(tt=Math.max(tt,0),It=Math.min(It,mt.count));const zt=It-tt;if(zt<0||zt===1/0)return;Ee.setup(ie,se,Pe,fe,Fe);let Vt,wt=ht;if(Fe!==null&&(Vt=he.get(Fe),wt=H,wt.setIndex(Vt)),ie.isMesh)se.wireframe===!0?(ze.setLineWidth(se.wireframeLinewidth*kt()),wt.setMode(V.LINES)):wt.setMode(V.TRIANGLES);else if(ie.isLine){let Qt=se.linewidth;Qt===void 0&&(Qt=1),ze.setLineWidth(Qt*kt()),ie.isLineSegments?wt.setMode(V.LINES):ie.isLineLoop?wt.setMode(V.LINE_LOOP):wt.setMode(V.LINE_STRIP)}else ie.isPoints?wt.setMode(V.POINTS):ie.isSprite&&wt.setMode(V.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Mc("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))wt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const Qt=ie._multiDrawStarts,Je=ie._multiDrawCounts,Dn=ie._multiDrawCount,Mt=Fe?he.get(Fe).bytesPerElement:1,kn=E.get(se).currentProgram.getUniforms();for(let Bn=0;Bn<Dn;Bn++)kn.setValue(V,"_gl_DrawID",Bn),wt.render(Qt[Bn]/Mt,Je[Bn])}else if(ie.isInstancedMesh)wt.renderInstances(tt,zt,ie.count);else if(fe.isInstancedBufferGeometry){const Qt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Je=Math.min(fe.instanceCount,Qt);wt.renderInstances(tt,zt,Je)}else wt.render(tt,zt)};function qs(R,K,fe){R.transparent===!0&&R.side===Er&&R.forceSinglePass===!1?(R.side=$n,R.needsUpdate=!0,fs(R,K,fe),R.side=os,R.needsUpdate=!0,fs(R,K,fe),R.side=Er):fs(R,K,fe)}this.compile=function(R,K,fe=null){fe===null&&(fe=R),N=Se.get(fe),N.init(K),F.push(N),fe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(K.layers)&&(N.pushLight(ie),ie.castShadow&&N.pushShadow(ie))}),R!==fe&&R.traverseVisible(function(ie){ie.isLight&&ie.layers.test(K.layers)&&(N.pushLight(ie),ie.castShadow&&N.pushShadow(ie))}),N.setupLights();const se=new Set;return R.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Le=ie.material;if(Le)if(Array.isArray(Le))for(let Be=0;Be<Le.length;Be++){const Pe=Le[Be];qs(Pe,fe,ie),se.add(Pe)}else qs(Le,fe,ie),se.add(Le)}),N=F.pop(),se},this.compileAsync=function(R,K,fe=null){const se=this.compile(R,K,fe);return new Promise(ie=>{function Le(){if(se.forEach(function(Be){E.get(Be).currentProgram.isReady()&&se.delete(Be)}),se.size===0){ie(R);return}setTimeout(Le,10)}yt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let lr=null;function $c(R){lr&&lr(R)}function Cr(){ai.stop()}function us(){ai.start()}const ai=new $y;ai.setAnimationLoop($c),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(R){lr=R,me.setAnimationLoop(R),R===null?ai.stop():ai.start()},me.addEventListener("sessionstart",Cr),me.addEventListener("sessionend",us),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;const fe=me.enabled===!0&&me.isPresenting===!0,se=w!==null&&(Z===null||fe)&&w.begin(D,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(K),K=me.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,K,Z),N=Se.get(R,F.length),N.init(K),F.push(N),qt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Ve.setFromProjectionMatrix(qt,er,K.reversedDepth),rt=this.localClippingEnabled,We=be.init(this.clippingPlanes,rt),C=nt.get(R,I.length),C.init(),I.push(C),me.enabled===!0&&me.isPresenting===!0){const Be=D.xr.getDepthSensingMesh();Be!==null&&cs(Be,K,-1/0,D.sortObjects)}cs(R,K,0,D.sortObjects),C.finish(),D.sortObjects===!0&&C.sort(ke,$e),dt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,dt&&je.addToRenderList(C,R),this.info.render.frame++,We===!0&&be.beginShadows();const ie=N.state.shadowsArray;if(Ke.render(ie,R,K),We===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset(),(se&&w.hasRenderPass())===!1){const Be=C.opaque,Pe=C.transmissive;if(N.setupLights(),K.isArrayCamera){const Fe=K.cameras;if(Pe.length>0)for(let et=0,it=Fe.length;et<it;et++){const mt=Fe[et];_l(Be,Pe,R,mt)}dt&&je.render(R);for(let et=0,it=Fe.length;et<it;et++){const mt=Fe[et];vl(C,R,mt,mt.viewport)}}else Pe.length>0&&_l(Be,Pe,R,K),dt&&je.render(R),vl(C,R,K)}Z!==null&&$===0&&(U.updateMultisampleRenderTarget(Z),U.updateRenderTargetMipmap(Z)),se&&w.end(D),R.isScene===!0&&R.onAfterRender(D,R,K),Ee.resetDefaultState(),ee=-1,Q=null,F.pop(),F.length>0?(N=F[F.length-1],We===!0&&be.setGlobalState(D.clippingPlanes,N.state.camera)):N=null,I.pop(),I.length>0?C=I[I.length-1]:C=null};function cs(R,K,fe,se){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)N.pushLight(R),R.castShadow&&N.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ve.intersectsSprite(R)){se&&Et.setFromMatrixPosition(R.matrixWorld).applyMatrix4(qt);const Be=De.update(R),Pe=R.material;Pe.visible&&C.push(R,Be,Pe,fe,Et.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ve.intersectsObject(R))){const Be=De.update(R),Pe=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Et.copy(R.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Et.copy(Be.boundingSphere.center)),Et.applyMatrix4(R.matrixWorld).applyMatrix4(qt)),Array.isArray(Pe)){const Fe=Be.groups;for(let et=0,it=Fe.length;et<it;et++){const mt=Fe[et],tt=Pe[mt.materialIndex];tt&&tt.visible&&C.push(R,Be,tt,fe,Et.z,mt)}}else Pe.visible&&C.push(R,Be,Pe,fe,Et.z,null)}}const Le=R.children;for(let Be=0,Pe=Le.length;Be<Pe;Be++)cs(Le[Be],K,fe,se)}function vl(R,K,fe,se){const{opaque:ie,transmissive:Le,transparent:Be}=R;N.setupLightsView(fe),We===!0&&be.setGlobalState(D.clippingPlanes,fe),se&&ze.viewport(X.copy(se)),ie.length>0&&Ys(ie,K,fe),Le.length>0&&Ys(Le,K,fe),Be.length>0&&Ys(Be,K,fe),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function _l(R,K,fe,se){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[se.id]===void 0){const tt=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[se.id]=new ki(1,1,{generateMipmaps:!0,type:tt?rr:_i,minFilter:Fs,samples:Math.max(4,St.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}const Le=N.state.transmissionRenderTarget[se.id],Be=se.viewport||X;Le.setSize(Be.z*D.transmissionResolutionScale,Be.w*D.transmissionResolutionScale);const Pe=D.getRenderTarget(),Fe=D.getActiveCubeFace(),et=D.getActiveMipmapLevel();D.setRenderTarget(Le),D.getClearColor(ne),ue=D.getClearAlpha(),ue<1&&D.setClearColor(16777215,.5),D.clear(),dt&&je.render(fe);const it=D.toneMapping;D.toneMapping=tr;const mt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),N.setupLightsView(se),We===!0&&be.setGlobalState(D.clippingPlanes,se),Ys(R,fe,se),U.updateMultisampleRenderTarget(Le),U.updateRenderTargetMipmap(Le),yt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let It=0,zt=K.length;It<zt;It++){const Vt=K[It],{object:wt,geometry:Qt,material:Je,group:Dn}=Vt;if(Je.side===Er&&wt.layers.test(se.layers)){const Mt=Je.side;Je.side=$n,Je.needsUpdate=!0,Wi(wt,fe,se,Qt,Je,Dn),Je.side=Mt,Je.needsUpdate=!0,tt=!0}}tt===!0&&(U.updateMultisampleRenderTarget(Le),U.updateRenderTargetMipmap(Le))}D.setRenderTarget(Pe,Fe,et),D.setClearColor(ne,ue),mt!==void 0&&(se.viewport=mt),D.toneMapping=it}function Ys(R,K,fe){const se=K.isScene===!0?K.overrideMaterial:null;for(let ie=0,Le=R.length;ie<Le;ie++){const Be=R[ie],{object:Pe,geometry:Fe,group:et}=Be;let it=Be.material;it.allowOverride===!0&&se!==null&&(it=se),Pe.layers.test(fe.layers)&&Wi(Pe,K,fe,Fe,it,et)}}function Wi(R,K,fe,se,ie,Le){R.onBeforeRender(D,K,fe,se,ie,Le),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(D,K,fe,se,R,Le),ie.transparent===!0&&ie.side===Er&&ie.forceSinglePass===!1?(ie.side=$n,ie.needsUpdate=!0,D.renderBufferDirect(fe,K,se,ie,R,Le),ie.side=os,ie.needsUpdate=!0,D.renderBufferDirect(fe,K,se,ie,R,Le),ie.side=Er):D.renderBufferDirect(fe,K,se,ie,R,Le),R.onAfterRender(D,K,fe,se,ie,Le)}function fs(R,K,fe){K.isScene!==!0&&(K=Rt);const se=E.get(R),ie=N.state.lights,Le=N.state.shadowsArray,Be=ie.state.version,Pe=Te.getParameters(R,ie.state,Le,K,fe),Fe=Te.getProgramCacheKey(Pe);let et=se.programs;se.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?K.environment:null,se.fog=K.fog;const it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;se.envMap=J.get(R.envMap||se.environment,it),se.envMapRotation=se.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,et===void 0&&(R.addEventListener("dispose",At),et=new Map,se.programs=et);let mt=et.get(Fe);if(mt!==void 0){if(se.currentProgram===mt&&se.lightsStateVersion===Be)return xl(R,Pe),mt}else Pe.uniforms=Te.getUniforms(R),R.onBeforeCompile(Pe,D),mt=Te.acquireProgram(Pe,Fe),et.set(Fe,mt),se.uniforms=Pe.uniforms;const tt=se.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(tt.clippingPlanes=be.uniform),xl(R,Pe),se.needsLights=Ml(R),se.lightsStateVersion=Be,se.needsLights&&(tt.ambientLightColor.value=ie.state.ambient,tt.lightProbe.value=ie.state.probe,tt.directionalLights.value=ie.state.directional,tt.directionalLightShadows.value=ie.state.directionalShadow,tt.spotLights.value=ie.state.spot,tt.spotLightShadows.value=ie.state.spotShadow,tt.rectAreaLights.value=ie.state.rectArea,tt.ltc_1.value=ie.state.rectAreaLTC1,tt.ltc_2.value=ie.state.rectAreaLTC2,tt.pointLights.value=ie.state.point,tt.pointLightShadows.value=ie.state.pointShadow,tt.hemisphereLights.value=ie.state.hemi,tt.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,tt.spotLightMatrix.value=ie.state.spotLightMatrix,tt.spotLightMap.value=ie.state.spotLightMap,tt.pointShadowMatrix.value=ie.state.pointShadowMatrix),se.currentProgram=mt,se.uniformsList=null,mt}function Jo(R){if(R.uniformsList===null){const K=R.currentProgram.getUniforms();R.uniformsList=cc.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function xl(R,K){const fe=E.get(R);fe.outputColorSpace=K.outputColorSpace,fe.batching=K.batching,fe.batchingColor=K.batchingColor,fe.instancing=K.instancing,fe.instancingColor=K.instancingColor,fe.instancingMorph=K.instancingMorph,fe.skinning=K.skinning,fe.morphTargets=K.morphTargets,fe.morphNormals=K.morphNormals,fe.morphColors=K.morphColors,fe.morphTargetsCount=K.morphTargetsCount,fe.numClippingPlanes=K.numClippingPlanes,fe.numIntersection=K.numClipIntersection,fe.vertexAlphas=K.vertexAlphas,fe.vertexTangents=K.vertexTangents,fe.toneMapping=K.toneMapping}function yl(R,K,fe,se,ie){K.isScene!==!0&&(K=Rt),U.resetTextureUnits();const Le=K.fog,Be=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?K.environment:null,Pe=Z===null?D.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ho,Fe=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,et=J.get(se.envMap||Be,Fe),it=se.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,mt=!!fe.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),tt=!!fe.morphAttributes.position,It=!!fe.morphAttributes.normal,zt=!!fe.morphAttributes.color;let Vt=tr;se.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Vt=D.toneMapping);const wt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Qt=wt!==void 0?wt.length:0,Je=E.get(se),Dn=N.state.lights;if(We===!0&&(rt===!0||R!==Q)){const en=R===Q&&se.id===ee;be.setState(se,R,en)}let Mt=!1;se.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Dn.state.version||Je.outputColorSpace!==Pe||ie.isBatchedMesh&&Je.batching===!1||!ie.isBatchedMesh&&Je.batching===!0||ie.isBatchedMesh&&Je.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Je.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Je.instancing===!1||!ie.isInstancedMesh&&Je.instancing===!0||ie.isSkinnedMesh&&Je.skinning===!1||!ie.isSkinnedMesh&&Je.skinning===!0||ie.isInstancedMesh&&Je.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Je.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Je.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Je.instancingMorph===!1&&ie.morphTexture!==null||Je.envMap!==et||se.fog===!0&&Je.fog!==Le||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==be.numPlanes||Je.numIntersection!==be.numIntersection)||Je.vertexAlphas!==it||Je.vertexTangents!==mt||Je.morphTargets!==tt||Je.morphNormals!==It||Je.morphColors!==zt||Je.toneMapping!==Vt||Je.morphTargetsCount!==Qt)&&(Mt=!0):(Mt=!0,Je.__version=se.version);let kn=Je.currentProgram;Mt===!0&&(kn=fs(se,K,ie));let Bn=!1,Zn=!1,Rr=!1;const Lt=kn.getUniforms(),ut=Je.uniforms;if(ze.useProgram(kn.program)&&(Bn=!0,Zn=!0,Rr=!0),se.id!==ee&&(ee=se.id,Zn=!0),Bn||Q!==R){ze.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(V,"projectionMatrix",R.projectionMatrix),Lt.setValue(V,"viewMatrix",R.matrixWorldInverse);const li=Lt.map.cameraPosition;li!==void 0&&li.setValue(V,vt.setFromMatrixPosition(R.matrixWorld)),St.logarithmicDepthBuffer&&Lt.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Lt.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,Zn=!0,Rr=!0)}if(Je.needsLights&&(Dn.state.directionalShadowMap.length>0&&Lt.setValue(V,"directionalShadowMap",Dn.state.directionalShadowMap,U),Dn.state.spotShadowMap.length>0&&Lt.setValue(V,"spotShadowMap",Dn.state.spotShadowMap,U),Dn.state.pointShadowMap.length>0&&Lt.setValue(V,"pointShadowMap",Dn.state.pointShadowMap,U)),ie.isSkinnedMesh){Lt.setOptional(V,ie,"bindMatrix"),Lt.setOptional(V,ie,"bindMatrixInverse");const en=ie.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Lt.setValue(V,"boneTexture",en.boneTexture,U))}ie.isBatchedMesh&&(Lt.setOptional(V,ie,"batchingTexture"),Lt.setValue(V,"batchingTexture",ie._matricesTexture,U),Lt.setOptional(V,ie,"batchingIdTexture"),Lt.setValue(V,"batchingIdTexture",ie._indirectTexture,U),Lt.setOptional(V,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Lt.setValue(V,"batchingColorTexture",ie._colorsTexture,U));const Ei=fe.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&Ie.update(ie,fe,kn),(Zn||Je.receiveShadow!==ie.receiveShadow)&&(Je.receiveShadow=ie.receiveShadow,Lt.setValue(V,"receiveShadow",ie.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&K.environment!==null&&(ut.envMapIntensity.value=K.environmentIntensity),ut.dfgLUT!==void 0&&(ut.dfgLUT.value=A2()),Zn&&(Lt.setValue(V,"toneMappingExposure",D.toneMappingExposure),Je.needsLights&&Sl(ut,Rr),Le&&se.fog===!0&&He.refreshFogUniforms(ut,Le),He.refreshMaterialUniforms(ut,se,Ce,Y,N.state.transmissionRenderTarget[R.id]),cc.upload(V,Jo(Je),ut,U)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(cc.upload(V,Jo(Je),ut,U),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Lt.setValue(V,"center",ie.center),Lt.setValue(V,"modelViewMatrix",ie.modelViewMatrix),Lt.setValue(V,"normalMatrix",ie.normalMatrix),Lt.setValue(V,"modelMatrix",ie.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const en=se.uniformsGroups;for(let li=0,ur=en.length;li<ur;li++){const Qo=en[li];Ue.update(Qo,kn),Ue.bind(Qo,kn)}}return kn}function Sl(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Ml(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,K,fe){const se=E.get(R);se.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),E.get(R.texture).__webglTexture=K,E.get(R.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:fe,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){const fe=E.get(R);fe.__webglFramebuffer=K,fe.__useDefaultFramebuffer=K===void 0};const El=V.createFramebuffer();this.setRenderTarget=function(R,K=0,fe=0){Z=R,O=K,$=fe;let se=null,ie=!1,Le=!1;if(R){const Pe=E.get(R);if(Pe.__useDefaultFramebuffer!==void 0){ze.bindFramebuffer(V.FRAMEBUFFER,Pe.__webglFramebuffer),X.copy(R.viewport),q.copy(R.scissor),G=R.scissorTest,ze.viewport(X),ze.scissor(q),ze.setScissorTest(G),ee=-1;return}else if(Pe.__webglFramebuffer===void 0)U.setupRenderTarget(R);else if(Pe.__hasExternalTextures)U.rebindTextures(R,E.get(R.texture).__webglTexture,E.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const it=R.depthTexture;if(Pe.__boundDepthTexture!==it){if(it!==null&&E.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(R)}}const Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Le=!0);const et=E.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[K])?se=et[K][fe]:se=et[K],ie=!0):R.samples>0&&U.useMultisampledRTT(R)===!1?se=E.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?se=et[fe]:se=et,X.copy(R.viewport),q.copy(R.scissor),G=R.scissorTest}else X.copy(ae).multiplyScalar(Ce).floor(),q.copy(ve).multiplyScalar(Ce).floor(),G=ge;if(fe!==0&&(se=El),ze.bindFramebuffer(V.FRAMEBUFFER,se)&&ze.drawBuffers(R,se),ze.viewport(X),ze.scissor(q),ze.setScissorTest(G),ie){const Pe=E.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pe.__webglTexture,fe)}else if(Le){const Pe=K;for(let Fe=0;Fe<R.textures.length;Fe++){const et=E.get(R.textures[Fe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Fe,et.__webglTexture,fe,Pe)}}else if(R!==null&&fe!==0){const Pe=E.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pe.__webglTexture,fe)}ee=-1},this.readRenderTargetPixels=function(R,K,fe,se,ie,Le,Be,Pe=0){if(!(R&&R.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=E.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Fe=Fe[Be]),Fe){ze.bindFramebuffer(V.FRAMEBUFFER,Fe);try{const et=R.textures[Pe],it=et.format,mt=et.type;if(R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pe),!St.textureFormatReadable(it)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(mt)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-se&&fe>=0&&fe<=R.height-ie&&V.readPixels(K,fe,se,ie,Re.convert(it),Re.convert(mt),Le)}finally{const et=Z!==null?E.get(Z).__webglFramebuffer:null;ze.bindFramebuffer(V.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(R,K,fe,se,ie,Le,Be,Pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=E.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Fe=Fe[Be]),Fe)if(K>=0&&K<=R.width-se&&fe>=0&&fe<=R.height-ie){ze.bindFramebuffer(V.FRAMEBUFFER,Fe);const et=R.textures[Pe],it=et.format,mt=et.type;if(R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pe),!St.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,tt),V.bufferData(V.PIXEL_PACK_BUFFER,Le.byteLength,V.STREAM_READ),V.readPixels(K,fe,se,ie,Re.convert(it),Re.convert(mt),0);const It=Z!==null?E.get(Z).__webglFramebuffer:null;ze.bindFramebuffer(V.FRAMEBUFFER,It);const zt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Z1(V,zt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,tt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Le),V.deleteBuffer(tt),V.deleteSync(zt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,fe=0){const se=Math.pow(2,-fe),ie=Math.floor(R.image.width*se),Le=Math.floor(R.image.height*se),Be=K!==null?K.x:0,Pe=K!==null?K.y:0;U.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,fe,0,0,Be,Pe,ie,Le),ze.unbindTexture()};const Kc=V.createFramebuffer(),Zc=V.createFramebuffer();this.copyTextureToTexture=function(R,K,fe=null,se=null,ie=0,Le=0){let Be,Pe,Fe,et,it,mt,tt,It,zt;const Vt=R.isCompressedTexture?R.mipmaps[Le]:R.image;if(fe!==null)Be=fe.max.x-fe.min.x,Pe=fe.max.y-fe.min.y,Fe=fe.isBox3?fe.max.z-fe.min.z:1,et=fe.min.x,it=fe.min.y,mt=fe.isBox3?fe.min.z:0;else{const ut=Math.pow(2,-ie);Be=Math.floor(Vt.width*ut),Pe=Math.floor(Vt.height*ut),R.isDataArrayTexture?Fe=Vt.depth:R.isData3DTexture?Fe=Math.floor(Vt.depth*ut):Fe=1,et=0,it=0,mt=0}se!==null?(tt=se.x,It=se.y,zt=se.z):(tt=0,It=0,zt=0);const wt=Re.convert(K.format),Qt=Re.convert(K.type);let Je;K.isData3DTexture?(U.setTexture3D(K,0),Je=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(U.setTexture2DArray(K,0),Je=V.TEXTURE_2D_ARRAY):(U.setTexture2D(K,0),Je=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);const Dn=V.getParameter(V.UNPACK_ROW_LENGTH),Mt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),kn=V.getParameter(V.UNPACK_SKIP_PIXELS),Bn=V.getParameter(V.UNPACK_SKIP_ROWS),Zn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Vt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Vt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,et),V.pixelStorei(V.UNPACK_SKIP_ROWS,it),V.pixelStorei(V.UNPACK_SKIP_IMAGES,mt);const Rr=R.isDataArrayTexture||R.isData3DTexture,Lt=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){const ut=E.get(R),Ei=E.get(K),en=E.get(ut.__renderTarget),li=E.get(Ei.__renderTarget);ze.bindFramebuffer(V.READ_FRAMEBUFFER,en.__webglFramebuffer),ze.bindFramebuffer(V.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let ur=0;ur<Fe;ur++)Rr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,E.get(R).__webglTexture,ie,mt+ur),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,E.get(K).__webglTexture,Le,zt+ur)),V.blitFramebuffer(et,it,Be,Pe,tt,It,Be,Pe,V.DEPTH_BUFFER_BIT,V.NEAREST);ze.bindFramebuffer(V.READ_FRAMEBUFFER,null),ze.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ie!==0||R.isRenderTargetTexture||E.has(R)){const ut=E.get(R),Ei=E.get(K);ze.bindFramebuffer(V.READ_FRAMEBUFFER,Kc),ze.bindFramebuffer(V.DRAW_FRAMEBUFFER,Zc);for(let en=0;en<Fe;en++)Rr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ut.__webglTexture,ie,mt+en):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ut.__webglTexture,ie),Lt?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ei.__webglTexture,Le,zt+en):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ei.__webglTexture,Le),ie!==0?V.blitFramebuffer(et,it,Be,Pe,tt,It,Be,Pe,V.COLOR_BUFFER_BIT,V.NEAREST):Lt?V.copyTexSubImage3D(Je,Le,tt,It,zt+en,et,it,Be,Pe):V.copyTexSubImage2D(Je,Le,tt,It,et,it,Be,Pe);ze.bindFramebuffer(V.READ_FRAMEBUFFER,null),ze.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Lt?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Je,Le,tt,It,zt,Be,Pe,Fe,wt,Qt,Vt.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Je,Le,tt,It,zt,Be,Pe,Fe,wt,Vt.data):V.texSubImage3D(Je,Le,tt,It,zt,Be,Pe,Fe,wt,Qt,Vt):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Le,tt,It,Be,Pe,wt,Qt,Vt.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Le,tt,It,Vt.width,Vt.height,wt,Vt.data):V.texSubImage2D(V.TEXTURE_2D,Le,tt,It,Be,Pe,wt,Qt,Vt);V.pixelStorei(V.UNPACK_ROW_LENGTH,Dn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,kn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Bn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Zn),Le===0&&K.generateMipmaps&&V.generateMipmap(Je),ze.unbindTexture()},this.initRenderTarget=function(R){E.get(R).__webglFramebuffer===void 0&&U.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?U.setTextureCube(R,0):R.isData3DTexture?U.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?U.setTexture2DArray(R,0):U.setTexture2D(R,0),ze.unbindTexture()},this.resetState=function(){O=0,$=0,Z=null,ze.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}function C2({mouseForce:n=20,cursorSize:e=100,isViscous:t=!1,viscous:i=30,iterationsViscous:o=32,iterationsPoisson:a=32,dt:u=.014,BFECC:c=!0,resolution:d=.5,isBounce:h=!1,colors:p=["#5227FF","#FF9FFC","#B19EEF"],style:v={},className:g="",autoDemo:x=!0,autoSpeed:S=.5,autoIntensity:T=2.2,takeoverDuration:_=.25,autoResumeDelay:M=1e3,autoRampDuration:A=.6}){const P=Ae.useRef(null),C=Ae.useRef(null),N=Ae.useRef(null),I=Ae.useRef(null),F=Ae.useRef(null),w=Ae.useRef(!0),D=Ae.useRef(null);return Ae.useEffect(()=>{if(!P.current)return;function W(L){let E;Array.isArray(L)&&L.length>0?L.length===1?E=[L[0],L[0]]:E=L:E=["#ffffff","#ffffff"];const U=E.length,J=new Uint8Array(U*4);for(let le=0;le<U;le++){const De=new Nt(E[le]);J[le*4+0]=Math.round(De.r*255),J[le*4+1]=Math.round(De.g*255),J[le*4+2]=Math.round(De.b*255),J[le*4+3]=255}const he=new Gy(J,U,1,xi);return he.magFilter=ln,he.minFilter=ln,he.wrapS=ri,he.wrapT=ri,he.generateMipmaps=!1,he.needsUpdate=!0,he}const O=W(p),$=new Jt(0,0,0,0);class Z{constructor(){this.width=0,this.height=0,this.aspect=1,this.pixelRatio=1,this.isMobile=!1,this.breakpoint=768,this.fboWidth=null,this.fboHeight=null,this.time=0,this.delta=0,this.container=null,this.renderer=null,this.clock=null}init(E){this.container=E,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.resize(),this.renderer=new b2({antialias:!0,alpha:!0}),this.renderer.autoClear=!1,this.renderer.setClearColor(new Nt(0),0),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(this.width,this.height),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",this.clock=new NA,this.clock.start()}resize(){if(!this.container)return;const E=this.container.getBoundingClientRect();this.width=Math.max(1,Math.floor(E.width)),this.height=Math.max(1,Math.floor(E.height)),this.aspect=this.width/this.height,this.renderer&&this.renderer.setSize(this.width,this.height,!1)}update(){this.delta=this.clock.getDelta(),this.time+=this.delta}}const ee=new Z;class Q{constructor(){this.mouseMoved=!1,this.coords=new pt,this.coords_old=new pt,this.diff=new pt,this.timer=null,this.container=null,this.docTarget=null,this.listenerTarget=null,this.isHoverInside=!1,this.hasUserControl=!1,this.isAutoActive=!1,this.autoIntensity=2,this.takeoverActive=!1,this.takeoverStartTime=0,this.takeoverDuration=.25,this.takeoverFrom=new pt,this.takeoverTo=new pt,this.onInteract=null,this._onMouseMove=this.onDocumentMouseMove.bind(this),this._onTouchStart=this.onDocumentTouchStart.bind(this),this._onTouchMove=this.onDocumentTouchMove.bind(this),this._onTouchEnd=this.onTouchEnd.bind(this),this._onDocumentLeave=this.onDocumentLeave.bind(this)}init(E){this.container=E,this.docTarget=E.ownerDocument||null;const U=this.docTarget&&this.docTarget.defaultView||(typeof window<"u"?window:null);U&&(this.listenerTarget=U,this.listenerTarget.addEventListener("mousemove",this._onMouseMove),this.listenerTarget.addEventListener("touchstart",this._onTouchStart,{passive:!0}),this.listenerTarget.addEventListener("touchmove",this._onTouchMove,{passive:!0}),this.listenerTarget.addEventListener("touchend",this._onTouchEnd),this.docTarget&&this.docTarget.addEventListener("mouseleave",this._onDocumentLeave))}dispose(){this.listenerTarget&&(this.listenerTarget.removeEventListener("mousemove",this._onMouseMove),this.listenerTarget.removeEventListener("touchstart",this._onTouchStart),this.listenerTarget.removeEventListener("touchmove",this._onTouchMove),this.listenerTarget.removeEventListener("touchend",this._onTouchEnd)),this.docTarget&&this.docTarget.removeEventListener("mouseleave",this._onDocumentLeave),this.listenerTarget=null,this.docTarget=null,this.container=null}isPointInside(E,U){if(!this.container)return!1;const J=this.container.getBoundingClientRect();return J.width===0||J.height===0?!1:E>=J.left&&E<=J.right&&U>=J.top&&U<=J.bottom}updateHoverState(E,U){return this.isHoverInside=this.isPointInside(E,U),this.isHoverInside}setCoords(E,U){if(!this.container)return;this.timer&&window.clearTimeout(this.timer);const J=this.container.getBoundingClientRect();if(J.width===0||J.height===0)return;const he=(E-J.left)/J.width,le=(U-J.top)/J.height;this.coords.set(he*2-1,-(le*2-1)),this.mouseMoved=!0,this.timer=window.setTimeout(()=>{this.mouseMoved=!1},100)}setNormalized(E,U){this.coords.set(E,U),this.mouseMoved=!0}onDocumentMouseMove(E){if(this.updateHoverState(E.clientX,E.clientY)){if(this.onInteract&&this.onInteract(),this.isAutoActive&&!this.hasUserControl&&!this.takeoverActive){if(!this.container)return;const U=this.container.getBoundingClientRect();if(U.width===0||U.height===0)return;const J=(E.clientX-U.left)/U.width,he=(E.clientY-U.top)/U.height;this.takeoverFrom.copy(this.coords),this.takeoverTo.set(J*2-1,-(he*2-1)),this.takeoverStartTime=performance.now(),this.takeoverActive=!0,this.hasUserControl=!0,this.isAutoActive=!1;return}this.setCoords(E.clientX,E.clientY),this.hasUserControl=!0}}onDocumentTouchStart(E){if(E.touches.length!==1)return;const U=E.touches[0];this.updateHoverState(U.clientX,U.clientY)&&(this.onInteract&&this.onInteract(),this.setCoords(U.clientX,U.clientY),this.hasUserControl=!0)}onDocumentTouchMove(E){if(E.touches.length!==1)return;const U=E.touches[0];this.updateHoverState(U.clientX,U.clientY)&&(this.onInteract&&this.onInteract(),this.setCoords(U.clientX,U.clientY))}onTouchEnd(){this.isHoverInside=!1}onDocumentLeave(){this.isHoverInside=!1}update(){if(this.takeoverActive){const E=(performance.now()-this.takeoverStartTime)/(this.takeoverDuration*1e3);if(E>=1)this.takeoverActive=!1,this.coords.copy(this.takeoverTo),this.coords_old.copy(this.coords),this.diff.set(0,0);else{const U=E*E*(3-2*E);this.coords.copy(this.takeoverFrom).lerp(this.takeoverTo,U)}}this.diff.subVectors(this.coords,this.coords_old),this.coords_old.copy(this.coords),this.coords_old.x===0&&this.coords_old.y===0&&this.diff.set(0,0),this.isAutoActive&&!this.takeoverActive&&this.diff.multiplyScalar(this.autoIntensity)}}const X=new Q;class q{constructor(E,U,J){this.mouse=E,this.manager=U,this.enabled=J.enabled,this.speed=J.speed,this.resumeDelay=J.resumeDelay||3e3,this.rampDurationMs=(J.rampDuration||0)*1e3,this.active=!1,this.current=new pt(0,0),this.target=new pt,this.lastTime=performance.now(),this.activationTime=0,this.margin=.2,this._tmpDir=new pt,this.pickNewTarget()}pickNewTarget(){const E=Math.random;this.target.set((E()*2-1)*(1-this.margin),(E()*2-1)*(1-this.margin))}forceStop(){this.active=!1,this.mouse.isAutoActive=!1}update(){if(!this.enabled)return;const E=performance.now();if(E-this.manager.lastUserInteraction<this.resumeDelay){this.active&&this.forceStop();return}if(this.mouse.isHoverInside){this.active&&this.forceStop();return}if(this.active||(this.active=!0,this.current.copy(this.mouse.coords),this.lastTime=E,this.activationTime=E),!this.active)return;this.mouse.isAutoActive=!0;let J=(E-this.lastTime)/1e3;this.lastTime=E,J>.2&&(J=.016);const he=this._tmpDir.subVectors(this.target,this.current),le=he.length();if(le<.01){this.pickNewTarget();return}he.normalize();let De=1;if(this.rampDurationMs>0){const nt=Math.min(1,(E-this.activationTime)/this.rampDurationMs);De=nt*nt*(3-2*nt)}const Te=this.speed*J*De,He=Math.min(Te,le);this.current.addScaledVector(he,He),this.mouse.setNormalized(this.current.x,this.current.y)}}const G=`
  attribute vec3 position;
  uniform vec2 px;
  uniform vec2 boundarySpace;
  varying vec2 uv;
  precision highp float;
  void main(){
  vec3 pos = position;
  vec2 scale = 1.0 - boundarySpace * 2.0;
  pos.xy = pos.xy * scale;
  uv = vec2(0.5)+(pos.xy)*0.5;
  gl_Position = vec4(pos, 1.0);
}
`,ne=`
  attribute vec3 position;
  uniform vec2 px;
  precision highp float;
  varying vec2 uv;
  void main(){
  vec3 pos = position;
  uv = 0.5 + pos.xy * 0.5;
  vec2 n = sign(pos.xy);
  pos.xy = abs(pos.xy) - px * 1.0;
  pos.xy *= n;
  gl_Position = vec4(pos, 1.0);
}
`,ue=`
    precision highp float;
    attribute vec3 position;
    attribute vec2 uv;
    uniform vec2 center;
    uniform vec2 scale;
    uniform vec2 px;
    varying vec2 vUv;
    void main(){
    vec2 pos = position.xy * scale * 2.0 * px + center;
    vUv = uv;
    gl_Position = vec4(pos, 0.0, 1.0);
}
`,k=`
    precision highp float;
    uniform sampler2D velocity;
    uniform float dt;
    uniform bool isBFECC;
    uniform vec2 fboSize;
    uniform vec2 px;
    varying vec2 uv;
    void main(){
    vec2 ratio = max(fboSize.x, fboSize.y) / fboSize;
    if(isBFECC == false){
        vec2 vel = texture2D(velocity, uv).xy;
        vec2 uv2 = uv - vel * dt * ratio;
        vec2 newVel = texture2D(velocity, uv2).xy;
        gl_FragColor = vec4(newVel, 0.0, 0.0);
    } else {
        vec2 spot_new = uv;
        vec2 vel_old = texture2D(velocity, uv).xy;
        vec2 spot_old = spot_new - vel_old * dt * ratio;
        vec2 vel_new1 = texture2D(velocity, spot_old).xy;
        vec2 spot_new2 = spot_old + vel_new1 * dt * ratio;
        vec2 error = spot_new2 - spot_new;
        vec2 spot_new3 = spot_new - error / 2.0;
        vec2 vel_2 = texture2D(velocity, spot_new3).xy;
        vec2 spot_old2 = spot_new3 - vel_2 * dt * ratio;
        vec2 newVel2 = texture2D(velocity, spot_old2).xy; 
        gl_FragColor = vec4(newVel2, 0.0, 0.0);
    }
}
`,Y=`
    precision highp float;
    uniform sampler2D velocity;
    uniform sampler2D palette;
    uniform vec4 bgColor;
    varying vec2 uv;
    void main(){
    vec2 vel = texture2D(velocity, uv).xy;
    float lenv = clamp(length(vel), 0.0, 1.0);
    vec3 c = texture2D(palette, vec2(lenv, 0.5)).rgb;
    vec3 outRGB = mix(bgColor.rgb, c, lenv);
    float outA = mix(bgColor.a, 1.0, lenv);
    gl_FragColor = vec4(outRGB, outA);
}
`,Ce=`
    precision highp float;
    uniform sampler2D velocity;
    uniform float dt;
    uniform vec2 px;
    varying vec2 uv;
    void main(){
    float x0 = texture2D(velocity, uv-vec2(px.x, 0.0)).x;
    float x1 = texture2D(velocity, uv+vec2(px.x, 0.0)).x;
    float y0 = texture2D(velocity, uv-vec2(0.0, px.y)).y;
    float y1 = texture2D(velocity, uv+vec2(0.0, px.y)).y;
    float divergence = (x1 - x0 + y1 - y0) / 2.0;
    gl_FragColor = vec4(divergence / dt);
}
`,ke=`
    precision highp float;
    uniform vec2 force;
    uniform vec2 center;
    uniform vec2 scale;
    uniform vec2 px;
    varying vec2 vUv;
    void main(){
    vec2 circle = (vUv - 0.5) * 2.0;
    float d = 1.0 - min(length(circle), 1.0);
    d *= d;
    gl_FragColor = vec4(force * d, 0.0, 1.0);
}
`,$e=`
    precision highp float;
    uniform sampler2D pressure;
    uniform sampler2D divergence;
    uniform vec2 px;
    varying vec2 uv;
    void main(){
    float p0 = texture2D(pressure, uv + vec2(px.x * 2.0, 0.0)).r;
    float p1 = texture2D(pressure, uv - vec2(px.x * 2.0, 0.0)).r;
    float p2 = texture2D(pressure, uv + vec2(0.0, px.y * 2.0)).r;
    float p3 = texture2D(pressure, uv - vec2(0.0, px.y * 2.0)).r;
    float div = texture2D(divergence, uv).r;
    float newP = (p0 + p1 + p2 + p3) / 4.0 - div;
    gl_FragColor = vec4(newP);
}
`,ae=`
    precision highp float;
    uniform sampler2D pressure;
    uniform sampler2D velocity;
    uniform vec2 px;
    uniform float dt;
    varying vec2 uv;
    void main(){
    float step = 1.0;
    float p0 = texture2D(pressure, uv + vec2(px.x * step, 0.0)).r;
    float p1 = texture2D(pressure, uv - vec2(px.x * step, 0.0)).r;
    float p2 = texture2D(pressure, uv + vec2(0.0, px.y * step)).r;
    float p3 = texture2D(pressure, uv - vec2(0.0, px.y * step)).r;
    vec2 v = texture2D(velocity, uv).xy;
    vec2 gradP = vec2(p0 - p1, p2 - p3) * 0.5;
    v = v - gradP * dt;
    gl_FragColor = vec4(v, 0.0, 1.0);
}
`,ve=`
    precision highp float;
    uniform sampler2D velocity;
    uniform sampler2D velocity_new;
    uniform float v;
    uniform vec2 px;
    uniform float dt;
    varying vec2 uv;
    void main(){
    vec2 old = texture2D(velocity, uv).xy;
    vec2 new0 = texture2D(velocity_new, uv + vec2(px.x * 2.0, 0.0)).xy;
    vec2 new1 = texture2D(velocity_new, uv - vec2(px.x * 2.0, 0.0)).xy;
    vec2 new2 = texture2D(velocity_new, uv + vec2(0.0, px.y * 2.0)).xy;
    vec2 new3 = texture2D(velocity_new, uv - vec2(0.0, px.y * 2.0)).xy;
    vec2 newv = 4.0 * old + v * dt * (new0 + new1 + new2 + new3);
    newv /= 4.0 * (1.0 + v * dt);
    gl_FragColor = vec4(newv, 0.0, 0.0);
}
`;class ge{constructor(E){var U;this.props=E||{},this.uniforms=(U=this.props.material)==null?void 0:U.uniforms,this.scene=null,this.camera=null,this.material=null,this.geometry=null,this.plane=null}init(){this.scene=new Qv,this.camera=new wc,this.uniforms&&(this.material=new Ga(this.props.material),this.geometry=new zs(2,2),this.plane=new Si(this.geometry,this.material),this.scene.add(this.plane))}update(){ee.renderer.setRenderTarget(this.props.output||null),ee.renderer.render(this.scene,this.camera),ee.renderer.setRenderTarget(null)}}class Ve extends ge{constructor(E){super({material:{vertexShader:G,fragmentShader:k,uniforms:{boundarySpace:{value:E.cellScale},px:{value:E.cellScale},fboSize:{value:E.fboSize},velocity:{value:E.src.texture},dt:{value:E.dt},isBFECC:{value:!0}}},output:E.dst}),this.uniforms=this.props.material.uniforms,this.init()}init(){super.init(),this.createBoundary()}createBoundary(){const E=new Gi,U=new Float32Array([-1,-1,0,-1,1,0,-1,1,0,1,1,0,1,1,0,1,-1,0,1,-1,0,-1,-1,0]);E.setAttribute("position",new Bi(U,3));const J=new Ga({vertexShader:ne,fragmentShader:k,uniforms:this.uniforms});this.line=new EA(E,J),this.scene.add(this.line)}update({dt:E,isBounce:U,BFECC:J}){this.uniforms.dt.value=E,this.line.visible=U,this.uniforms.isBFECC.value=J,super.update()}}class We extends ge{constructor(E){super({output:E.dst}),this.init(E)}init(E){super.init();const U=new zs(1,1),J=new Ga({vertexShader:ue,fragmentShader:ke,blending:Oh,depthWrite:!1,uniforms:{px:{value:E.cellScale},force:{value:new pt(0,0)},center:{value:new pt(0,0)},scale:{value:new pt(E.cursor_size,E.cursor_size)}}});this.mouse=new Si(U,J),this.scene.add(this.mouse)}update(E){const U=X.diff.x/2*E.mouse_force,J=X.diff.y/2*E.mouse_force,he=E.cursor_size*E.cellScale.x,le=E.cursor_size*E.cellScale.y,De=Math.min(Math.max(X.coords.x,-1+he+E.cellScale.x*2),1-he-E.cellScale.x*2),Te=Math.min(Math.max(X.coords.y,-1+le+E.cellScale.y*2),1-le-E.cellScale.y*2),He=this.mouse.material.uniforms;He.force.value.set(U,J),He.center.value.set(De,Te),He.scale.value.set(E.cursor_size,E.cursor_size),super.update()}}class rt extends ge{constructor(E){super({material:{vertexShader:G,fragmentShader:ve,uniforms:{boundarySpace:{value:E.boundarySpace},velocity:{value:E.src.texture},velocity_new:{value:E.dst_.texture},v:{value:E.viscous},px:{value:E.cellScale},dt:{value:E.dt}}},output:E.dst,output0:E.dst_,output1:E.dst}),this.init()}update({viscous:E,iterations:U,dt:J}){let he,le;this.uniforms.v.value=E;for(let De=0;De<U;De++)De%2===0?(he=this.props.output0,le=this.props.output1):(he=this.props.output1,le=this.props.output0),this.uniforms.velocity_new.value=he.texture,this.props.output=le,this.uniforms.dt.value=J,super.update();return le}}class qt extends ge{constructor(E){super({material:{vertexShader:G,fragmentShader:Ce,uniforms:{boundarySpace:{value:E.boundarySpace},velocity:{value:E.src.texture},px:{value:E.cellScale},dt:{value:E.dt}}},output:E.dst}),this.init()}update({vel:E}){this.uniforms.velocity.value=E.texture,super.update()}}class vt extends ge{constructor(E){super({material:{vertexShader:G,fragmentShader:$e,uniforms:{boundarySpace:{value:E.boundarySpace},pressure:{value:E.dst_.texture},divergence:{value:E.src.texture},px:{value:E.cellScale}}},output:E.dst,output0:E.dst_,output1:E.dst}),this.init()}update({iterations:E}){let U,J;for(let he=0;he<E;he++)he%2===0?(U=this.props.output0,J=this.props.output1):(U=this.props.output1,J=this.props.output0),this.uniforms.pressure.value=U.texture,this.props.output=J,super.update();return J}}class Et extends ge{constructor(E){super({material:{vertexShader:G,fragmentShader:ae,uniforms:{boundarySpace:{value:E.boundarySpace},pressure:{value:E.src_p.texture},velocity:{value:E.src_v.texture},dst:{value:E.dst},px:{value:E.cellScale},dt:{value:E.dt}}},output:E.dst}),this.init()}update({vel:E,pressure:U}){this.uniforms.velocity.value=E.texture,this.uniforms.pressure.value=U.texture,super.update()}}class Rt{constructor(E){this.options={iterations_poisson:32,iterations_viscous:32,mouse_force:20,resolution:.5,cursor_size:100,viscous:30,isBounce:!1,dt:.014,isViscous:!1,BFECC:!0,...E},this.fbos={vel_0:null,vel_1:null,vel_viscous0:null,vel_viscous1:null,div:null,pressure_0:null,pressure_1:null},this.fboSize=new pt,this.cellScale=new pt,this.boundarySpace=new pt,this.init()}init(){this.calcSize(),this.createAllFBO(),this.createShaderPass()}getFloatType(){return/(iPad|iPhone|iPod)/i.test(navigator.userAgent)?rr:Oi}createAllFBO(){const U={type:this.getFloatType(),depthBuffer:!1,stencilBuffer:!1,minFilter:ln,magFilter:ln,wrapS:ri,wrapT:ri};for(let J in this.fbos)this.fbos[J]=new ki(this.fboSize.x,this.fboSize.y,U)}createShaderPass(){this.advection=new Ve({cellScale:this.cellScale,fboSize:this.fboSize,dt:this.options.dt,src:this.fbos.vel_0,dst:this.fbos.vel_1}),this.externalForce=new We({cellScale:this.cellScale,cursor_size:this.options.cursor_size,dst:this.fbos.vel_1}),this.viscous=new rt({cellScale:this.cellScale,boundarySpace:this.boundarySpace,viscous:this.options.viscous,src:this.fbos.vel_1,dst:this.fbos.vel_viscous1,dst_:this.fbos.vel_viscous0,dt:this.options.dt}),this.divergence=new qt({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src:this.fbos.vel_viscous0,dst:this.fbos.div,dt:this.options.dt}),this.poisson=new vt({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src:this.fbos.div,dst:this.fbos.pressure_1,dst_:this.fbos.pressure_0}),this.pressure=new Et({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src_p:this.fbos.pressure_0,src_v:this.fbos.vel_viscous0,dst:this.fbos.vel_0,dt:this.options.dt})}calcSize(){const E=Math.max(1,Math.round(this.options.resolution*ee.width)),U=Math.max(1,Math.round(this.options.resolution*ee.height)),J=1/E,he=1/U;this.cellScale.set(J,he),this.fboSize.set(E,U)}resize(){this.calcSize();for(let E in this.fbos)this.fbos[E].setSize(this.fboSize.x,this.fboSize.y)}update(){this.options.isBounce?this.boundarySpace.set(0,0):this.boundarySpace.copy(this.cellScale),this.advection.update({dt:this.options.dt,isBounce:this.options.isBounce,BFECC:this.options.BFECC}),this.externalForce.update({cursor_size:this.options.cursor_size,mouse_force:this.options.mouse_force,cellScale:this.cellScale});let E=this.fbos.vel_1;this.options.isViscous&&(E=this.viscous.update({viscous:this.options.viscous,iterations:this.options.iterations_viscous,dt:this.options.dt})),this.divergence.update({vel:E});const U=this.poisson.update({iterations:this.options.iterations_poisson});this.pressure.update({vel:E,pressure:U})}}class dt{constructor(){this.init()}init(){this.simulation=new Rt,this.scene=new Qv,this.camera=new wc,this.output=new Si(new zs(2,2),new Ga({vertexShader:G,fragmentShader:Y,transparent:!0,depthWrite:!1,uniforms:{velocity:{value:this.simulation.fbos.vel_0.texture},boundarySpace:{value:new pt},palette:{value:O},bgColor:{value:$}}})),this.scene.add(this.output)}addScene(E){this.scene.add(E)}resize(){this.simulation.resize()}render(){ee.renderer.setRenderTarget(null),ee.renderer.render(this.scene,this.camera)}update(){this.simulation.update(),this.render()}}class kt{constructor(E){this.props=E,ee.init(E.$wrapper),X.init(E.$wrapper),X.autoIntensity=E.autoIntensity,X.takeoverDuration=E.takeoverDuration,this.lastUserInteraction=performance.now(),X.onInteract=()=>{this.lastUserInteraction=performance.now(),this.autoDriver&&this.autoDriver.forceStop()},this.autoDriver=new q(X,this,{enabled:E.autoDemo,speed:E.autoSpeed,resumeDelay:E.autoResumeDelay,rampDuration:E.autoRampDuration}),this.init(),this._loop=this.loop.bind(this),this._resize=this.resize.bind(this),window.addEventListener("resize",this._resize),this._onVisibility=()=>{document.hidden?this.pause():w.current&&this.start()},document.addEventListener("visibilitychange",this._onVisibility),this.running=!1}init(){this.props.$wrapper.prepend(ee.renderer.domElement),this.output=new dt}resize(){ee.resize(),this.output.resize()}render(){this.autoDriver&&this.autoDriver.update(),X.update(),ee.update(),this.output.update()}loop(){this.running&&(this.render(),I.current=requestAnimationFrame(this._loop))}start(){this.running||(this.running=!0,this._loop())}pause(){this.running=!1,I.current&&(cancelAnimationFrame(I.current),I.current=null)}dispose(){try{if(window.removeEventListener("resize",this._resize),document.removeEventListener("visibilitychange",this._onVisibility),X.dispose(),ee.renderer){const E=ee.renderer.domElement;E&&E.parentNode&&E.parentNode.removeChild(E),ee.renderer.dispose(),ee.renderer.forceContextLoss()}}catch{}}}const V=P.current;V.style.position=V.style.position||"relative",V.style.overflow=V.style.overflow||"hidden";const Bt=new kt({$wrapper:V,autoDemo:x,autoSpeed:S,autoIntensity:T,takeoverDuration:_,autoResumeDelay:M,autoRampDuration:A});C.current=Bt,(()=>{var U;if(!C.current)return;const L=(U=C.current.output)==null?void 0:U.simulation;if(!L)return;const E=L.options.resolution;Object.assign(L.options,{mouse_force:n,cursor_size:e,isViscous:t,viscous:i,iterations_viscous:o,iterations_poisson:a,dt:u,BFECC:c,resolution:d,isBounce:h}),d!==E&&L.resize()})(),Bt.start();const St=new IntersectionObserver(L=>{const E=L[0],U=E.isIntersecting&&E.intersectionRatio>0;w.current=U,C.current&&(U&&!document.hidden?C.current.start():C.current.pause())},{threshold:[0,.01,.1]});St.observe(V),F.current=St;const ze=new ResizeObserver(()=>{C.current&&(D.current&&cancelAnimationFrame(D.current),D.current=requestAnimationFrame(()=>{C.current&&C.current.resize()}))});return ze.observe(V),N.current=ze,()=>{if(I.current&&cancelAnimationFrame(I.current),N.current)try{N.current.disconnect()}catch{}if(F.current)try{F.current.disconnect()}catch{}C.current&&C.current.dispose(),C.current=null}},[c,e,u,h,t,a,o,n,d,i,p,x,S,T,_,M,A]),Ae.useEffect(()=>{var Z;const W=C.current;if(!W)return;const O=(Z=W.output)==null?void 0:Z.simulation;if(!O)return;const $=O.options.resolution;Object.assign(O.options,{mouse_force:n,cursor_size:e,isViscous:t,viscous:i,iterations_viscous:o,iterations_poisson:a,dt:u,BFECC:c,resolution:d,isBounce:h}),W.autoDriver&&(W.autoDriver.enabled=x,W.autoDriver.speed=S,W.autoDriver.resumeDelay=M,W.autoDriver.rampDurationMs=A*1e3,W.autoDriver.mouse&&(W.autoDriver.mouse.autoIntensity=T,W.autoDriver.mouse.takeoverDuration=_)),d!==$&&O.resize()},[n,e,t,i,o,a,u,c,d,h,x,S,T,_,M,A]),pe.jsx("div",{ref:P,className:`liquid-ether-container ${g||""}`,style:v})}const R2=({sparkColor:n="#fff",sparkSize:e=10,sparkRadius:t=15,sparkCount:i=8,duration:o=400,easing:a="ease-out",extraScale:u=1,children:c})=>{const d=Ae.useRef(null),h=Ae.useRef([]),p=Ae.useRef(null);Ae.useEffect(()=>{const x=d.current;if(!x)return;const S=x.parentElement;if(!S)return;let T;const _=()=>{const{width:P,height:C}=S.getBoundingClientRect();(x.width!==P||x.height!==C)&&(x.width=P,x.height=C)},M=()=>{clearTimeout(T),T=setTimeout(_,100)},A=new ResizeObserver(M);return A.observe(S),_(),()=>{A.disconnect(),clearTimeout(T)}},[]);const v=Ae.useCallback(x=>{switch(a){case"linear":return x;case"ease-in":return x*x;case"ease-in-out":return x<.5?2*x*x:-1+(4-2*x)*x;default:return x*(2-x)}},[a]);Ae.useEffect(()=>{const x=d.current;if(!x)return;const S=x.getContext("2d");let T;const _=M=>{p.current||(p.current=M),S.clearRect(0,0,x.width,x.height),h.current=h.current.filter(A=>{const P=M-A.startTime;if(P>=o)return!1;const C=P/o,N=v(C),I=N*t*u,F=e*(1-N),w=A.x+I*Math.cos(A.angle),D=A.y+I*Math.sin(A.angle),W=A.x+(I+F)*Math.cos(A.angle),O=A.y+(I+F)*Math.sin(A.angle);return S.strokeStyle=n,S.lineWidth=2,S.beginPath(),S.moveTo(w,D),S.lineTo(W,O),S.stroke(),!0}),T=requestAnimationFrame(_)};return T=requestAnimationFrame(_),()=>{cancelAnimationFrame(T)}},[n,e,t,i,o,v,u]);const g=x=>{const S=d.current;if(!S)return;const T=S.getBoundingClientRect(),_=x.clientX-T.left,M=x.clientY-T.top,A=performance.now(),P=Array.from({length:i},(C,N)=>({x:_,y:M,angle:2*Math.PI*N/i,startTime:A}));h.current.push(...P)};return pe.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",isolate:"isolate"},onClick:g,className:"click-spark-wrapper",children:[pe.jsx("canvas",{ref:d,style:{width:"100%",height:"100%",display:"block",userSelect:"none",position:"absolute",top:0,left:0,pointerEvents:"none",zIndex:9999}}),c]})},tS=Ae.createContext({});function gm(n){const e=Ae.useRef(null);return e.current===null&&(e.current=n()),e.current}const P2=typeof window<"u",nS=P2?Ae.useLayoutEffect:Ae.useEffect,vm=Ae.createContext(null);function _m(n,e){n.indexOf(e)===-1&&n.push(e)}function Ac(n,e){const t=n.indexOf(e);t>-1&&n.splice(t,1)}const or=(n,e,t)=>t>e?e:t<n?n:t;let xm=()=>{};const as={},iS=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n);function rS(n){return typeof n=="object"&&n!==null}const sS=n=>/^0[^.\s]+$/u.test(n);function oS(n){let e;return()=>(e===void 0&&(e=n()),e)}const Mi=n=>n,D2=(n,e)=>t=>e(n(t)),hl=(...n)=>n.reduce(D2),el=(n,e,t)=>{const i=e-n;return i===0?1:(t-n)/i};class ym{constructor(){this.subscriptions=[]}add(e){return _m(this.subscriptions,e),()=>Ac(this.subscriptions,e)}notify(e,t,i){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,t,i);else for(let a=0;a<o;a++){const u=this.subscriptions[a];u&&u(e,t,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const si=n=>n*1e3,yi=n=>n/1e3;function aS(n,e){return e?n*(1e3/e):0}const lS=(n,e,t)=>(((1-3*t+3*e)*n+(3*t-6*e))*n+3*e)*n,L2=1e-7,N2=12;function I2(n,e,t,i,o){let a,u,c=0;do u=e+(t-e)/2,a=lS(u,i,o)-n,a>0?t=u:e=u;while(Math.abs(a)>L2&&++c<N2);return u}function pl(n,e,t,i){if(n===e&&t===i)return Mi;const o=a=>I2(a,0,1,n,t);return a=>a===0||a===1?a:lS(o(a),e,i)}const uS=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2,cS=n=>e=>1-n(1-e),fS=pl(.33,1.53,.69,.99),Sm=cS(fS),dS=uS(Sm),hS=n=>n>=1?1:(n*=2)<1?.5*Sm(n):.5*(2-Math.pow(2,-10*(n-1))),Mm=n=>1-Math.sin(Math.acos(n)),pS=cS(Mm),mS=uS(Mm),U2=pl(.42,0,1,1),F2=pl(0,0,.58,1),gS=pl(.42,0,.58,1),O2=n=>Array.isArray(n)&&typeof n[0]!="number",vS=n=>Array.isArray(n)&&typeof n[0]=="number",k2={linear:Mi,easeIn:U2,easeInOut:gS,easeOut:F2,circIn:Mm,circInOut:mS,circOut:pS,backIn:Sm,backInOut:dS,backOut:fS,anticipate:hS},B2=n=>typeof n=="string",I_=n=>{if(vS(n)){xm(n.length===4);const[e,t,i,o]=n;return pl(e,t,i,o)}else if(B2(n))return k2[n];return n},Zu=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function V2(n,e){let t=new Set,i=new Set,o=!1,a=!1;const u=new WeakSet;let c={delta:0,timestamp:0,isProcessing:!1};function d(p){u.has(p)&&(h.schedule(p),n()),p(c)}const h={schedule:(p,v=!1,g=!1)=>{const S=g&&o?t:i;return v&&u.add(p),S.add(p),p},cancel:p=>{i.delete(p),u.delete(p)},process:p=>{if(c=p,o){a=!0;return}o=!0;const v=t;t=i,i=v,t.forEach(d),t.clear(),o=!1,a&&(a=!1,h.process(p))}};return h}const z2=40;function _S(n,e){let t=!1,i=!0;const o={delta:0,timestamp:0,isProcessing:!1},a=()=>t=!0,u=Zu.reduce((P,C)=>(P[C]=V2(a),P),{}),{setup:c,read:d,resolveKeyframes:h,preUpdate:p,update:v,preRender:g,render:x,postRender:S}=u,T=()=>{const P=as.useManualTiming,C=P?o.timestamp:performance.now();t=!1,P||(o.delta=i?1e3/60:Math.max(Math.min(C-o.timestamp,z2),1)),o.timestamp=C,o.isProcessing=!0,c.process(o),d.process(o),h.process(o),p.process(o),v.process(o),g.process(o),x.process(o),S.process(o),o.isProcessing=!1,t&&e&&(i=!1,n(T))},_=()=>{t=!0,i=!0,o.isProcessing||n(T)};return{schedule:Zu.reduce((P,C)=>{const N=u[C];return P[C]=(I,F=!1,w=!1)=>(t||_(),N.schedule(I,F,w)),P},{}),cancel:P=>{for(let C=0;C<Zu.length;C++)u[Zu[C]].cancel(P)},state:o,steps:u}}const{schedule:Ot,cancel:ar,state:yn,steps:vh}=_S(typeof requestAnimationFrame<"u"?requestAnimationFrame:Mi,!0);let fc;function H2(){fc=void 0}const Un={now:()=>(fc===void 0&&Un.set(yn.isProcessing||as.useManualTiming?yn.timestamp:performance.now()),fc),set:n=>{fc=n,queueMicrotask(H2)}},xS=n=>e=>typeof e=="string"&&e.startsWith(n),yS=xS("--"),G2=xS("var(--"),Em=n=>G2(n)?W2.test(n.split("/*")[0].trim()):!1,W2=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function U_(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}const $o={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},tl={...$o,transform:n=>or(0,1,n)},Ju={...$o,default:1},Xa=n=>Math.round(n*1e5)/1e5,Tm=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function j2(n){return n==null}const X2=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,wm=(n,e)=>t=>!!(typeof t=="string"&&X2.test(t)&&t.startsWith(n)||e&&!j2(t)&&Object.prototype.hasOwnProperty.call(t,e)),SS=(n,e,t)=>i=>{if(typeof i!="string")return i;const[o,a,u,c]=i.match(Tm);return{[n]:parseFloat(o),[e]:parseFloat(a),[t]:parseFloat(u),alpha:c!==void 0?parseFloat(c):1}},q2=n=>or(0,255,n),_h={...$o,transform:n=>Math.round(q2(n))},ks={test:wm("rgb","red"),parse:SS("red","green","blue"),transform:({red:n,green:e,blue:t,alpha:i=1})=>"rgba("+_h.transform(n)+", "+_h.transform(e)+", "+_h.transform(t)+", "+Xa(tl.transform(i))+")"};function Y2(n){let e="",t="",i="",o="";return n.length>5?(e=n.substring(1,3),t=n.substring(3,5),i=n.substring(5,7),o=n.substring(7,9)):(e=n.substring(1,2),t=n.substring(2,3),i=n.substring(3,4),o=n.substring(4,5),e+=e,t+=t,i+=i,o+=o),{red:parseInt(e,16),green:parseInt(t,16),blue:parseInt(i,16),alpha:o?parseInt(o,16)/255:1}}const Pp={test:wm("#"),parse:Y2,transform:ks.transform},ml=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),ts=ml("deg"),nr=ml("%"),Ye=ml("px"),$2=ml("vh"),K2=ml("vw"),F_={...nr,parse:n=>nr.parse(n)/100,transform:n=>nr.transform(n*100)},No={test:wm("hsl","hue"),parse:SS("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:i=1})=>"hsla("+Math.round(n)+", "+nr.transform(Xa(e))+", "+nr.transform(Xa(t))+", "+Xa(tl.transform(i))+")"},an={test:n=>ks.test(n)||Pp.test(n)||No.test(n),parse:n=>ks.test(n)?ks.parse(n):No.test(n)?No.parse(n):Pp.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?ks.transform(n):No.transform(n),getAnimatableNone:n=>{const e=an.parse(n);return e.alpha=0,an.transform(e)}},Z2=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function J2(n){var e,t;return isNaN(n)&&typeof n=="string"&&(((e=n.match(Tm))==null?void 0:e.length)||0)+(((t=n.match(Z2))==null?void 0:t.length)||0)>0}const MS="number",ES="color",Q2="var",eD="var(",O_="${}",tD=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Wo(n){const e=n.toString(),t=[],i={color:[],number:[],var:[]},o=[];let a=0;const c=e.replace(tD,d=>(an.test(d)?(i.color.push(a),o.push(ES),t.push(an.parse(d))):d.startsWith(eD)?(i.var.push(a),o.push(Q2),t.push(d)):(i.number.push(a),o.push(MS),t.push(parseFloat(d))),++a,O_)).split(O_);return{values:t,split:c,indexes:i,types:o}}function nD(n){return Wo(n).values}function TS({split:n,types:e}){const t=n.length;return i=>{let o="";for(let a=0;a<t;a++)if(o+=n[a],i[a]!==void 0){const u=e[a];u===MS?o+=Xa(i[a]):u===ES?o+=an.transform(i[a]):o+=i[a]}return o}}function iD(n){return TS(Wo(n))}const rD=n=>typeof n=="number"?0:an.test(n)?an.getAnimatableNone(n):n,sD=(n,e)=>typeof n=="number"?e!=null&&e.trim().endsWith("/")?n:0:rD(n);function oD(n){const e=Wo(n);return TS(e)(e.values.map((i,o)=>sD(i,e.split[o])))}const zi={test:J2,parse:nD,createTransformer:iD,getAnimatableNone:oD};function xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function aD({hue:n,saturation:e,lightness:t,alpha:i}){n/=360,e/=100,t/=100;let o=0,a=0,u=0;if(!e)o=a=u=t;else{const c=t<.5?t*(1+e):t+e-t*e,d=2*t-c;o=xh(d,c,n+1/3),a=xh(d,c,n),u=xh(d,c,n-1/3)}return{red:Math.round(o*255),green:Math.round(a*255),blue:Math.round(u*255),alpha:i}}function bc(n,e){return t=>t>0?e:n}const jt=(n,e,t)=>n+(e-n)*t,yh=(n,e,t)=>{const i=n*n,o=t*(e*e-i)+i;return o<0?0:Math.sqrt(o)},lD=[Pp,ks,No],uD=n=>lD.find(e=>e.test(n));function k_(n){const e=uD(n);if(!e)return!1;let t=e.parse(n);return e===No&&(t=aD(t)),t}const B_=(n,e)=>{const t=k_(n),i=k_(e);if(!t||!i)return bc(n,e);const o={...t};return a=>(o.red=yh(t.red,i.red,a),o.green=yh(t.green,i.green,a),o.blue=yh(t.blue,i.blue,a),o.alpha=jt(t.alpha,i.alpha,a),ks.transform(o))},Dp=new Set(["none","hidden"]);function cD(n,e){return Dp.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function fD(n,e){return t=>jt(n,e,t)}function Am(n){return typeof n=="number"?fD:typeof n=="string"?Em(n)?bc:an.test(n)?B_:pD:Array.isArray(n)?wS:typeof n=="object"?an.test(n)?B_:dD:bc}function wS(n,e){const t=[...n],i=t.length,o=n.map((a,u)=>Am(a)(a,e[u]));return a=>{for(let u=0;u<i;u++)t[u]=o[u](a);return t}}function dD(n,e){const t={...n,...e},i={};for(const o in t)n[o]!==void 0&&e[o]!==void 0&&(i[o]=Am(n[o])(n[o],e[o]));return o=>{for(const a in i)t[a]=i[a](o);return t}}function hD(n,e){const t=[],i={color:0,var:0,number:0};for(let o=0;o<e.values.length;o++){const a=e.types[o],u=n.indexes[a][i[a]],c=n.values[u]??0;t[o]=c,i[a]++}return t}const pD=(n,e)=>{const t=zi.createTransformer(e),i=Wo(n),o=Wo(e);return i.indexes.var.length===o.indexes.var.length&&i.indexes.color.length===o.indexes.color.length&&i.indexes.number.length>=o.indexes.number.length?Dp.has(n)&&!o.values.length||Dp.has(e)&&!i.values.length?cD(n,e):hl(wS(hD(i,o),o.values),t):bc(n,e)};function AS(n,e,t){return typeof n=="number"&&typeof e=="number"&&typeof t=="number"?jt(n,e,t):Am(n)(n,e)}const mD=n=>{const e=({timestamp:t})=>n(t);return{start:(t=!0)=>Ot.update(e,t),stop:()=>ar(e),now:()=>yn.isProcessing?yn.timestamp:Un.now()}},bS=(n,e,t=10)=>{let i="";const o=Math.max(Math.round(e/t),2);for(let a=0;a<o;a++)i+=Math.round(n(a/(o-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`},Cc=2e4;function bm(n){let e=0;const t=50;let i=n.next(e);for(;!i.done&&e<Cc;)e+=t,i=n.next(e);return e>=Cc?1/0:e}function gD(n,e=100,t){const i=t({...n,keyframes:[0,e]}),o=Math.min(bm(i),Cc);return{type:"keyframes",ease:a=>i.next(o*a).value/e,duration:yi(o)}}const Zt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Lp(n,e){return n*Math.sqrt(1-e*e)}const vD=12;function _D(n,e,t){let i=t;for(let o=1;o<vD;o++)i=i-n(i)/e(i);return i}const Sh=.001;function xD({duration:n=Zt.duration,bounce:e=Zt.bounce,velocity:t=Zt.velocity,mass:i=Zt.mass}){let o,a,u=1-e;u=or(Zt.minDamping,Zt.maxDamping,u),n=or(Zt.minDuration,Zt.maxDuration,yi(n)),u<1?(o=h=>{const p=h*u,v=p*n,g=p-t,x=Lp(h,u),S=Math.exp(-v);return Sh-g/x*S},a=h=>{const v=h*u*n,g=v*t+t,x=Math.pow(u,2)*Math.pow(h,2)*n,S=Math.exp(-v),T=Lp(Math.pow(h,2),u);return(-o(h)+Sh>0?-1:1)*((g-x)*S)/T}):(o=h=>{const p=Math.exp(-h*n),v=(h-t)*n+1;return-Sh+p*v},a=h=>{const p=Math.exp(-h*n),v=(t-h)*(n*n);return p*v});const c=5/n,d=_D(o,a,c);if(n=si(n),isNaN(d))return{stiffness:Zt.stiffness,damping:Zt.damping,duration:n};{const h=Math.pow(d,2)*i;return{stiffness:h,damping:u*2*Math.sqrt(i*h),duration:n}}}const yD=["duration","bounce"],SD=["stiffness","damping","mass"];function V_(n,e){return e.some(t=>n[t]!==void 0)}function MD(n){let e={velocity:Zt.velocity,stiffness:Zt.stiffness,damping:Zt.damping,mass:Zt.mass,isResolvedFromDuration:!1,...n};if(!V_(n,SD)&&V_(n,yD))if(e.velocity=0,n.visualDuration){const t=n.visualDuration,i=2*Math.PI/(t*1.2),o=i*i,a=2*or(.05,1,1-(n.bounce||0))*Math.sqrt(o);e={...e,mass:Zt.mass,stiffness:o,damping:a}}else{const t=xD({...n,velocity:0});e={...e,...t,mass:Zt.mass},e.isResolvedFromDuration=!0}return e}function Rc(n=Zt.visualDuration,e=Zt.bounce){const t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n;let{restSpeed:i,restDelta:o}=t;const a=t.keyframes[0],u=t.keyframes[t.keyframes.length-1],c={done:!1,value:a},{stiffness:d,damping:h,mass:p,duration:v,velocity:g,isResolvedFromDuration:x}=MD({...t,velocity:-yi(t.velocity||0)}),S=g||0,T=h/(2*Math.sqrt(d*p)),_=u-a,M=yi(Math.sqrt(d/p)),A=Math.abs(_)<5;i||(i=A?Zt.restSpeed.granular:Zt.restSpeed.default),o||(o=A?Zt.restDelta.granular:Zt.restDelta.default);let P,C,N,I,F,w;if(T<1)N=Lp(M,T),I=(S+T*M*_)/N,P=W=>{const O=Math.exp(-T*M*W);return u-O*(I*Math.sin(N*W)+_*Math.cos(N*W))},F=T*M*I+_*N,w=T*M*_-I*N,C=W=>Math.exp(-T*M*W)*(F*Math.sin(N*W)+w*Math.cos(N*W));else if(T===1){P=O=>u-Math.exp(-M*O)*(_+(S+M*_)*O);const W=S+M*_;C=O=>Math.exp(-M*O)*(M*W*O-S)}else{const W=M*Math.sqrt(T*T-1);P=ee=>{const Q=Math.exp(-T*M*ee),X=Math.min(W*ee,300);return u-Q*((S+T*M*_)*Math.sinh(X)+W*_*Math.cosh(X))/W};const O=(S+T*M*_)/W,$=T*M*O-_*W,Z=T*M*_-O*W;C=ee=>{const Q=Math.exp(-T*M*ee),X=Math.min(W*ee,300);return Q*($*Math.sinh(X)+Z*Math.cosh(X))}}const D={calculatedDuration:x&&v||null,velocity:W=>si(C(W)),next:W=>{if(!x&&T<1){const $=Math.exp(-T*M*W),Z=Math.sin(N*W),ee=Math.cos(N*W),Q=u-$*(I*Z+_*ee),X=si($*(F*Z+w*ee));return c.done=Math.abs(X)<=i&&Math.abs(u-Q)<=o,c.value=c.done?u:Q,c}const O=P(W);if(x)c.done=W>=v;else{const $=si(C(W));c.done=Math.abs($)<=i&&Math.abs(u-O)<=o}return c.value=c.done?u:O,c},toString:()=>{const W=Math.min(bm(D),Cc),O=bS($=>D.next(W*$).value,W,30);return W+"ms "+O},toTransition:()=>{}};return D}Rc.applyToOptions=n=>{const e=gD(n,100,Rc);return n.ease=e.ease,n.duration=si(e.duration),n.type="keyframes",n};const ED=5;function CS(n,e,t){const i=Math.max(e-ED,0);return aS(t-n(i),e-i)}function Np({keyframes:n,velocity:e=0,power:t=.8,timeConstant:i=325,bounceDamping:o=10,bounceStiffness:a=500,modifyTarget:u,min:c,max:d,restDelta:h=.5,restSpeed:p}){const v=n[0],g={done:!1,value:v},x=w=>c!==void 0&&w<c||d!==void 0&&w>d,S=w=>c===void 0?d:d===void 0||Math.abs(c-w)<Math.abs(d-w)?c:d;let T=t*e;const _=v+T,M=u===void 0?_:u(_);M!==_&&(T=M-v);const A=w=>-T*Math.exp(-w/i),P=w=>M+A(w),C=w=>{const D=A(w),W=P(w);g.done=Math.abs(D)<=h,g.value=g.done?M:W};let N,I;const F=w=>{x(g.value)&&(N=w,I=Rc({keyframes:[g.value,S(g.value)],velocity:CS(P,w,g.value),damping:o,stiffness:a,restDelta:h,restSpeed:p}))};return F(0),{calculatedDuration:null,next:w=>{let D=!1;return!I&&N===void 0&&(D=!0,C(w),F(w)),N!==void 0&&w>=N?I.next(w-N):(!D&&C(w),g)}}}function TD(n,e,t){const i=[],o=t||as.mix||AS,a=n.length-1;for(let u=0;u<a;u++){let c=o(n[u],n[u+1]);if(e){const d=Array.isArray(e)?e[u]||Mi:e;c=hl(d,c)}i.push(c)}return i}function RS(n,e,{clamp:t=!0,ease:i,mixer:o}={}){const a=n.length;if(xm(a===e.length),a===1)return()=>e[0];if(a===2&&e[0]===e[1])return()=>e[1];const u=n[0]===n[1];n[0]>n[a-1]&&(n=[...n].reverse(),e=[...e].reverse());const c=TD(e,i,o),d=c.length,h=p=>{if(u&&p<n[0])return e[0];let v=0;if(d>1)for(;v<n.length-2&&!(p<n[v+1]);v++);const g=el(n[v],n[v+1],p);return c[v](g)};return t?p=>h(or(n[0],n[a-1],p)):h}function wD(n,e){const t=n[n.length-1];for(let i=1;i<=e;i++){const o=el(0,e,i);n.push(jt(t,1,o))}}function AD(n){const e=[0];return wD(e,n.length-1),e}function bD(n,e){return n.map(t=>t*e)}function CD(n,e){return n.map(()=>e||gS).splice(0,n.length-1)}function qa({duration:n=300,keyframes:e,times:t,ease:i="easeInOut"}){const o=O2(i)?i.map(I_):I_(i),a={done:!1,value:e[0]},u=bD(t&&t.length===e.length?t:AD(e),n),c=RS(u,e,{ease:Array.isArray(o)?o:CD(e,o)});return{calculatedDuration:n,next:d=>(a.value=c(d),a.done=d>=n,a)}}const RD=n=>n!==null;function Wc(n,{repeat:e,repeatType:t="loop"},i,o=1){const a=n.filter(RD),c=o<0||e&&t!=="loop"&&e%2===1?0:a.length-1;return!c||i===void 0?a[c]:i}const PD={decay:Np,inertia:Np,tween:qa,keyframes:qa,spring:Rc};function PS(n){typeof n.type=="string"&&(n.type=PD[n.type])}class Cm{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,t){return this.finished.then(e,t)}}const DD=n=>n/100;class Pc extends Cm{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var i,o;const{motionValue:t}=this.options;t&&t.updatedAt!==Un.now()&&this.tick(Un.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(o=(i=this.options).onStop)==null||o.call(i))},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){const{options:e}=this;PS(e);const{type:t=qa,repeat:i=0,repeatDelay:o=0,repeatType:a,velocity:u=0}=e;let{keyframes:c}=e;const d=t||qa;d!==qa&&typeof c[0]!="number"&&(this.mixKeyframes=hl(DD,AS(c[0],c[1])),c=[0,100]);const h=d({...e,keyframes:c});a==="mirror"&&(this.mirroredGenerator=d({...e,keyframes:[...c].reverse(),velocity:-u})),h.calculatedDuration===null&&(h.calculatedDuration=bm(h));const{calculatedDuration:p}=h;this.calculatedDuration=p,this.resolvedDuration=p+o,this.totalDuration=this.resolvedDuration*(i+1)-o,this.generator=h}updateTime(e){const t=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=t}tick(e,t=!1){const{generator:i,totalDuration:o,mixKeyframes:a,mirroredGenerator:u,resolvedDuration:c,calculatedDuration:d}=this;if(this.startTime===null)return i.next(0);const{delay:h=0,keyframes:p,repeat:v,repeatType:g,repeatDelay:x,type:S,onUpdate:T,finalKeyframe:_}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-o/this.speed,this.startTime)),t?this.currentTime=e:this.updateTime(e);const M=this.currentTime-h*(this.playbackSpeed>=0?1:-1),A=this.playbackSpeed>=0?M<0:M>o;this.currentTime=Math.max(M,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=o);let P=this.currentTime,C=i;if(v){const w=Math.min(this.currentTime,o)/c;let D=Math.floor(w),W=w%1;!W&&w>=1&&(W=1),W===1&&D--,D=Math.min(D,v+1),!!(D%2)&&(g==="reverse"?(W=1-W,x&&(W-=x/c)):g==="mirror"&&(C=u)),P=or(0,1,W)*c}let N;A?(this.delayState.value=p[0],N=this.delayState):N=C.next(P),a&&!A&&(N.value=a(N.value));let{done:I}=N;!A&&d!==null&&(I=this.playbackSpeed>=0?this.currentTime>=o:this.currentTime<=0);const F=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&I);return F&&S!==Np&&(N.value=Wc(p,this.options,_,this.speed)),T&&T(N.value),F&&this.finish(),N}then(e,t){return this.finished.then(e,t)}get duration(){return yi(this.calculatedDuration)}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+yi(e)}get time(){return yi(this.currentTime)}set time(e){e=si(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){const e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);const t=this.generator.next(e).value;return CS(i=>this.generator.next(i).value,e,t)}get speed(){return this.playbackSpeed}set speed(e){const t=this.playbackSpeed!==e;t&&this.driver&&this.updateTime(Un.now()),this.playbackSpeed=e,t&&this.driver&&(this.time=yi(this.currentTime))}play(){var o,a;if(this.isStopped)return;const{driver:e=mD,startTime:t}=this.options;this.driver||(this.driver=e(u=>this.tick(u))),(a=(o=this.options).onPlay)==null||a.call(o);const i=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=i):this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime||(this.startTime=t??i),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Un.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var e,t;this.notifyFinished(),this.teardown(),this.state="finished",(t=(e=this.options).onComplete)==null||t.call(e)}cancel(){var e,t;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(t=(e=this.options).onCancel)==null||t.call(e)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){var t;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(t=this.driver)==null||t.stop(),e.observe(this)}}function LD(n){for(let e=1;e<n.length;e++)n[e]??(n[e]=n[e-1])}const Bs=n=>n*180/Math.PI,Ip=n=>{const e=Bs(Math.atan2(n[1],n[0]));return Up(e)},ND={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:Ip,rotateZ:Ip,skewX:n=>Bs(Math.atan(n[1])),skewY:n=>Bs(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},Up=n=>(n=n%360,n<0&&(n+=360),n),z_=Ip,H_=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]),G_=n=>Math.sqrt(n[4]*n[4]+n[5]*n[5]),ID={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:H_,scaleY:G_,scale:n=>(H_(n)+G_(n))/2,rotateX:n=>Up(Bs(Math.atan2(n[6],n[5]))),rotateY:n=>Up(Bs(Math.atan2(-n[2],n[0]))),rotateZ:z_,rotate:z_,skewX:n=>Bs(Math.atan(n[4])),skewY:n=>Bs(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function Fp(n){return n.includes("scale")?1:0}function Op(n,e){if(!n||n==="none")return Fp(e);const t=n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let i,o;if(t)i=ID,o=t;else{const c=n.match(/^matrix\(([-\d.e\s,]+)\)$/u);i=ND,o=c}if(!o)return Fp(e);const a=i[e],u=o[1].split(",").map(FD);return typeof a=="function"?a(u):u[a]}const UD=(n,e)=>{const{transform:t="none"}=getComputedStyle(n);return Op(t,e)};function FD(n){return parseFloat(n.trim())}const Ko=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Zo=new Set(Ko),W_=n=>n===$o||n===Ye,OD=new Set(["x","y","z"]),kD=Ko.filter(n=>!OD.has(n));function BD(n){const e=[];return kD.forEach(t=>{const i=n.getValue(t);i!==void 0&&(e.push([t,i.get()]),i.set(t.startsWith("scale")?1:0))}),e}const ss={width:({x:n},{paddingLeft:e="0",paddingRight:t="0",boxSizing:i})=>{const o=n.max-n.min;return i==="border-box"?o:o-parseFloat(e)-parseFloat(t)},height:({y:n},{paddingTop:e="0",paddingBottom:t="0",boxSizing:i})=>{const o=n.max-n.min;return i==="border-box"?o:o-parseFloat(e)-parseFloat(t)},top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:(n,{transform:e})=>Op(e,"x"),y:(n,{transform:e})=>Op(e,"y")};ss.translateX=ss.x;ss.translateY=ss.y;const Hs=new Set;let kp=!1,Bp=!1,Vp=!1;function DS(){if(Bp){const n=Array.from(Hs).filter(i=>i.needsMeasurement),e=new Set(n.map(i=>i.element)),t=new Map;e.forEach(i=>{const o=BD(i);o.length&&(t.set(i,o),i.render())}),n.forEach(i=>i.measureInitialState()),e.forEach(i=>{i.render();const o=t.get(i);o&&o.forEach(([a,u])=>{var c;(c=i.getValue(a))==null||c.set(u)})}),n.forEach(i=>i.measureEndState()),n.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}Bp=!1,kp=!1,Hs.forEach(n=>n.complete(Vp)),Hs.clear()}function LS(){Hs.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Bp=!0)})}function VD(){Vp=!0,LS(),DS(),Vp=!1}class Rm{constructor(e,t,i,o,a,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=i,this.motionValue=o,this.element=a,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(Hs.add(this),kp||(kp=!0,Ot.read(LS),Ot.resolveKeyframes(DS))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:t,element:i,motionValue:o}=this;if(e[0]===null){const a=o==null?void 0:o.get(),u=e[e.length-1];if(a!==void 0)e[0]=a;else if(i&&t){const c=i.readValue(t,u);c!=null&&(e[0]=c)}e[0]===void 0&&(e[0]=u),o&&a===void 0&&o.set(e[0])}LD(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Hs.delete(this)}cancel(){this.state==="scheduled"&&(Hs.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const zD=n=>n.startsWith("--");function NS(n,e,t){zD(e)?n.style.setProperty(e,t):n.style[e]=t}const HD={};function IS(n,e){const t=oS(n);return()=>HD[e]??t()}const GD=IS(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),US=IS(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),ja=([n,e,t,i])=>`cubic-bezier(${n}, ${e}, ${t}, ${i})`,j_={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:ja([0,.65,.55,1]),circOut:ja([.55,0,1,.45]),backIn:ja([.31,.01,.66,-.59]),backOut:ja([.33,1.53,.69,.99])};function FS(n,e){if(n)return typeof n=="function"?US()?bS(n,e):"ease-out":vS(n)?ja(n):Array.isArray(n)?n.map(t=>FS(t,e)||j_.easeOut):j_[n]}function WD(n,e,t,{delay:i=0,duration:o=300,repeat:a=0,repeatType:u="loop",ease:c="easeOut",times:d}={},h=void 0){const p={[e]:t};d&&(p.offset=d);const v=FS(c,o);Array.isArray(v)&&(p.easing=v);const g={delay:i,duration:o,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:a+1,direction:u==="reverse"?"alternate":"normal"};return h&&(g.pseudoElement=h),n.animate(p,g)}function OS(n){return typeof n=="function"&&"applyToOptions"in n}function jD({type:n,...e}){return OS(n)&&US()?n.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}class kS extends Cm{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;const{element:t,name:i,keyframes:o,pseudoElement:a,allowFlatten:u=!1,finalKeyframe:c,onComplete:d}=e;this.isPseudoElement=!!a,this.allowFlatten=u,this.options=e,xm(typeof e.type!="string");const h=jD(e);this.animation=WD(t,i,o,h,a),h.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!a){const p=Wc(o,this.options,c,this.speed);this.updateMotionValue&&this.updateMotionValue(p),NS(t,i,p),this.animation.cancel()}d==null||d(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var e,t;(t=(e=this.animation).finish)==null||t.call(e)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var t,i,o;const e=(t=this.options)==null?void 0:t.element;!this.isPseudoElement&&(e!=null&&e.isConnected)&&((o=(i=this.animation).commitStyles)==null||o.call(i))}get duration(){var t,i;const e=((i=(t=this.animation.effect)==null?void 0:t.getComputedTiming)==null?void 0:i.call(t).duration)||0;return yi(Number(e))}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+yi(e)}get time(){return yi(Number(this.animation.currentTime)||0)}set time(e){const t=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=si(e),t&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:t,rangeEnd:i,observe:o}){var a;return this.allowFlatten&&((a=this.animation.effect)==null||a.updateTiming({easing:"linear"})),this.animation.onfinish=null,e&&GD()?(this.animation.timeline=e,t&&(this.animation.rangeStart=t),i&&(this.animation.rangeEnd=i),Mi):o(this)}}const BS={anticipate:hS,backInOut:dS,circInOut:mS};function XD(n){return n in BS}function qD(n){typeof n.ease=="string"&&XD(n.ease)&&(n.ease=BS[n.ease])}const Mh=10;class YD extends kS{constructor(e){qD(e),PS(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){const{motionValue:t,onUpdate:i,onComplete:o,element:a,...u}=this.options;if(!t)return;if(e!==void 0){t.set(e);return}const c=new Pc({...u,autoplay:!1}),d=Math.max(Mh,Un.now()-this.startTime),h=or(0,Mh,d-Mh),p=c.sample(d).value,{name:v}=this.options;a&&v&&NS(a,v,p),t.setWithVelocity(c.sample(Math.max(0,d-h)).value,p,h),c.stop()}}const X_=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(zi.test(n)||n==="0")&&!n.startsWith("url("));function $D(n){const e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function KD(n,e,t,i){const o=n[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const a=n[n.length-1],u=X_(o,e),c=X_(a,e);return!u||!c?!1:$D(n)||(t==="spring"||OS(t))&&i}function zp(n){n.duration=0,n.type="keyframes"}const VS=new Set(["opacity","clipPath","filter","transform"]),ZD=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function JD(n){for(let e=0;e<n.length;e++)if(typeof n[e]=="string"&&ZD.test(n[e]))return!0;return!1}const QD=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),e3=oS(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function t3(n){var v;const{motionValue:e,name:t,repeatDelay:i,repeatType:o,damping:a,type:u,keyframes:c}=n;if(!(((v=e==null?void 0:e.owner)==null?void 0:v.current)instanceof HTMLElement))return!1;const{onUpdate:h,transformTemplate:p}=e.owner.getProps();return e3()&&t&&(VS.has(t)||QD.has(t)&&JD(c))&&(t!=="transform"||!p)&&!h&&!i&&o!=="mirror"&&a!==0&&u!=="inertia"}const n3=40;class i3 extends Cm{constructor({autoplay:e=!0,delay:t=0,type:i="keyframes",repeat:o=0,repeatDelay:a=0,repeatType:u="loop",keyframes:c,name:d,motionValue:h,element:p,...v}){var S;super(),this.stop=()=>{var T,_;this._animation&&(this._animation.stop(),(T=this.stopTimeline)==null||T.call(this)),(_=this.keyframeResolver)==null||_.cancel()},this.createdAt=Un.now();const g={autoplay:e,delay:t,type:i,repeat:o,repeatDelay:a,repeatType:u,name:d,motionValue:h,element:p,...v},x=(p==null?void 0:p.KeyframeResolver)||Rm;this.keyframeResolver=new x(c,(T,_,M)=>this.onKeyframesResolved(T,_,g,!M),d,h,p),(S=this.keyframeResolver)==null||S.scheduleResolve()}onKeyframesResolved(e,t,i,o){var M,A;this.keyframeResolver=void 0;const{name:a,type:u,velocity:c,delay:d,isHandoff:h,onUpdate:p}=i;this.resolvedAt=Un.now();let v=!0;KD(e,a,u,c)||(v=!1,(as.instantAnimations||!d)&&(p==null||p(Wc(e,i,t))),e[0]=e[e.length-1],zp(i),i.repeat=0);const x={startTime:o?this.resolvedAt?this.resolvedAt-this.createdAt>n3?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:t,...i,keyframes:e},S=v&&!h&&t3(x),T=(A=(M=x.motionValue)==null?void 0:M.owner)==null?void 0:A.current;let _;if(S)try{_=new YD({...x,element:T})}catch{_=new Pc(x)}else _=new Pc(x);_.finished.then(()=>{this.notifyFinished()}).catch(Mi),this.pendingTimeline&&(this.stopTimeline=_.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=_}get finished(){return this._animation?this.animation.finished:this._finished}then(e,t){return this.finished.finally(e).then(()=>{})}get animation(){var e;return this._animation||((e=this.keyframeResolver)==null||e.resume(),VD()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var e;this._animation&&this.animation.cancel(),(e=this.keyframeResolver)==null||e.cancel()}}function zS(n,e,t,i=0,o=1){const a=Array.from(n).sort((h,p)=>h.sortNodePosition(p)).indexOf(e),u=n.size,c=(u-1)*i;return typeof t=="function"?t(a,u):o===1?a*i:c-a*i}const r3=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function s3(n){const e=r3.exec(n);if(!e)return[,];const[,t,i,o]=e;return[`--${t??i}`,o]}function HS(n,e,t=1){const[i,o]=s3(n);if(!i)return;const a=window.getComputedStyle(e).getPropertyValue(i);if(a){const u=a.trim();return iS(u)?parseFloat(u):u}return Em(o)?HS(o,e,t+1):o}const o3={type:"spring",stiffness:500,damping:25,restSpeed:10},a3=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),l3={type:"keyframes",duration:.8},u3={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},c3=(n,{keyframes:e})=>e.length>2?l3:Zo.has(n)?n.startsWith("scale")?a3(e[1]):o3:u3;function GS(n,e){if(n!=null&&n.inherit&&e){const{inherit:t,...i}=n;return{...e,...i}}return n}function Pm(n,e){const t=(n==null?void 0:n[e])??(n==null?void 0:n.default)??n;return t!==n?GS(t,n):t}const f3=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function d3(n){for(const e in n)if(!f3.has(e))return!0;return!1}const Dm=(n,e,t,i={},o,a)=>u=>{const c=Pm(i,n)||{},d=c.delay||i.delay||0;let{elapsed:h=0}=i;h=h-si(d);const p={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-h,onUpdate:g=>{e.set(g),c.onUpdate&&c.onUpdate(g)},onComplete:()=>{u(),c.onComplete&&c.onComplete()},name:n,motionValue:e,element:a?void 0:o};d3(c)||Object.assign(p,c3(n,p)),p.duration&&(p.duration=si(p.duration)),p.repeatDelay&&(p.repeatDelay=si(p.repeatDelay)),p.from!==void 0&&(p.keyframes[0]=p.from);let v=!1;if((p.type===!1||p.duration===0&&!p.repeatDelay)&&(zp(p),p.delay===0&&(v=!0)),(as.instantAnimations||as.skipAnimations||o!=null&&o.shouldSkipAnimations)&&(v=!0,zp(p),p.delay=0),p.allowFlatten=!c.type&&!c.ease,v&&!a&&e.get()!==void 0){const g=Wc(p.keyframes,c);if(g!==void 0){Ot.update(()=>{p.onUpdate(g),p.onComplete()});return}}return c.isSync?new Pc(p):new i3(p)};function q_(n){const e=[{},{}];return n==null||n.values.forEach((t,i)=>{e[0][i]=t.get(),e[1][i]=t.getVelocity()}),e}function Lm(n,e,t,i){if(typeof e=="function"){const[o,a]=q_(i);e=e(t!==void 0?t:n.custom,o,a)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){const[o,a]=q_(i);e=e(t!==void 0?t:n.custom,o,a)}return e}function Gs(n,e,t){const i=n.getProps();return Lm(i,e,t!==void 0?t:i.custom,n)}const WS=new Set(["width","height","top","left","right","bottom",...Ko]),Y_=30,h3=n=>!isNaN(parseFloat(n)),Ya={current:void 0};class p3{constructor(e,t={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=i=>{var a;const o=Un.now();if(this.updatedAt!==o&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(i),this.current!==this.prev&&((a=this.events.change)==null||a.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Un.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=h3(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new ym);const i=this.events[e].add(t);return e==="change"?()=>{i(),Ot.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,t,i){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var e;(e=this.events.change)==null||e.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return Ya.current&&Ya.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const e=Un.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Y_)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,Y_);return aS(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var e,t;(e=this.dependents)==null||e.clear(),(t=this.events.destroy)==null||t.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Xs(n,e){return new p3(n,e)}const Hp=n=>Array.isArray(n);function m3(n,e,t){n.hasValue(e)?n.getValue(e).set(t):n.addValue(e,Xs(t))}function g3(n){return Hp(n)?n[n.length-1]||0:n}function v3(n,e){const t=Gs(n,e);let{transitionEnd:i={},transition:o={},...a}=t||{};a={...a,...i};for(const u in a){const c=g3(a[u]);m3(n,u,c)}}const Mn=n=>!!(n&&n.getVelocity);function _3(n){return!!(Mn(n)&&n.add)}function Gp(n,e){const t=n.getValue("willChange");if(_3(t))return t.add(e);if(!t&&as.WillChange){const i=new as.WillChange("auto");n.addValue("willChange",i),i.add(e)}}function Nm(n){return n.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}const x3="framerAppearId",jS="data-"+Nm(x3);function XS(n){return n.props[jS]}function y3({protectedKeys:n,needsAnimating:e},t){const i=n.hasOwnProperty(t)&&e[t]!==!0;return e[t]=!1,i}function qS(n,e,{delay:t=0,transitionOverride:i,type:o}={}){let{transition:a,transitionEnd:u,...c}=e;const d=n.getDefaultTransition();a=a?GS(a,d):d;const h=a==null?void 0:a.reduceMotion;i&&(a=i);const p=[],v=o&&n.animationState&&n.animationState.getState()[o];for(const g in c){const x=n.getValue(g,n.latestValues[g]??null),S=c[g];if(S===void 0||v&&y3(v,g))continue;const T={delay:t,...Pm(a||{},g)},_=x.get();if(_!==void 0&&!x.isAnimating()&&!Array.isArray(S)&&S===_&&!T.velocity){Ot.update(()=>x.set(S));continue}let M=!1;if(window.MotionHandoffAnimation){const C=XS(n);if(C){const N=window.MotionHandoffAnimation(C,g,Ot);N!==null&&(T.startTime=N,M=!0)}}Gp(n,g);const A=h??n.shouldReduceMotion;x.start(Dm(g,x,S,A&&WS.has(g)?{type:!1}:T,n,M));const P=x.animation;P&&p.push(P)}if(u){const g=()=>Ot.update(()=>{u&&v3(n,u)});p.length?Promise.all(p).then(g):g()}return p}function Wp(n,e,t={}){var d;const i=Gs(n,e,t.type==="exit"?(d=n.presenceContext)==null?void 0:d.custom:void 0);let{transition:o=n.getDefaultTransition()||{}}=i||{};t.transitionOverride&&(o=t.transitionOverride);const a=i?()=>Promise.all(qS(n,i,t)):()=>Promise.resolve(),u=n.variantChildren&&n.variantChildren.size?(h=0)=>{const{delayChildren:p=0,staggerChildren:v,staggerDirection:g}=o;return S3(n,e,h,p,v,g,t)}:()=>Promise.resolve(),{when:c}=o;if(c){const[h,p]=c==="beforeChildren"?[a,u]:[u,a];return h().then(()=>p())}else return Promise.all([a(),u(t.delay)])}function S3(n,e,t=0,i=0,o=0,a=1,u){const c=[];for(const d of n.variantChildren)d.notify("AnimationStart",e),c.push(Wp(d,e,{...u,delay:t+(typeof i=="function"?0:i)+zS(n.variantChildren,d,i,o,a)}).then(()=>d.notify("AnimationComplete",e)));return Promise.all(c)}function M3(n,e,t={}){n.notify("AnimationStart",e);let i;if(Array.isArray(e)){const o=e.map(a=>Wp(n,a,t));i=Promise.all(o)}else if(typeof e=="string")i=Wp(n,e,t);else{const o=typeof e=="function"?Gs(n,e,t.custom):e;i=Promise.all(qS(n,o,t))}return i.then(()=>{n.notify("AnimationComplete",e)})}const E3={test:n=>n==="auto",parse:n=>n},YS=n=>e=>e.test(n),$S=[$o,Ye,nr,ts,K2,$2,E3],$_=n=>$S.find(YS(n));function T3(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||sS(n):!0}const w3=new Set(["brightness","contrast","saturate","opacity"]);function A3(n){const[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;const[i]=t.match(Tm)||[];if(!i)return n;const o=t.replace(i,"");let a=w3.has(e)?1:0;return i!==t&&(a*=100),e+"("+a+o+")"}const b3=/\b([a-z-]*)\(.*?\)/gu,jp={...zi,getAnimatableNone:n=>{const e=n.match(b3);return e?e.map(A3).join(" "):n}},Xp={...zi,getAnimatableNone:n=>{const e=zi.parse(n);return zi.createTransformer(n)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}},K_={...$o,transform:Math.round},C3={rotate:ts,rotateX:ts,rotateY:ts,rotateZ:ts,scale:Ju,scaleX:Ju,scaleY:Ju,scaleZ:Ju,skew:ts,skewX:ts,skewY:ts,distance:Ye,translateX:Ye,translateY:Ye,translateZ:Ye,x:Ye,y:Ye,z:Ye,perspective:Ye,transformPerspective:Ye,opacity:tl,originX:F_,originY:F_,originZ:Ye},Im={borderWidth:Ye,borderTopWidth:Ye,borderRightWidth:Ye,borderBottomWidth:Ye,borderLeftWidth:Ye,borderRadius:Ye,borderTopLeftRadius:Ye,borderTopRightRadius:Ye,borderBottomRightRadius:Ye,borderBottomLeftRadius:Ye,width:Ye,maxWidth:Ye,height:Ye,maxHeight:Ye,top:Ye,right:Ye,bottom:Ye,left:Ye,inset:Ye,insetBlock:Ye,insetBlockStart:Ye,insetBlockEnd:Ye,insetInline:Ye,insetInlineStart:Ye,insetInlineEnd:Ye,padding:Ye,paddingTop:Ye,paddingRight:Ye,paddingBottom:Ye,paddingLeft:Ye,paddingBlock:Ye,paddingBlockStart:Ye,paddingBlockEnd:Ye,paddingInline:Ye,paddingInlineStart:Ye,paddingInlineEnd:Ye,margin:Ye,marginTop:Ye,marginRight:Ye,marginBottom:Ye,marginLeft:Ye,marginBlock:Ye,marginBlockStart:Ye,marginBlockEnd:Ye,marginInline:Ye,marginInlineStart:Ye,marginInlineEnd:Ye,fontSize:Ye,backgroundPositionX:Ye,backgroundPositionY:Ye,...C3,zIndex:K_,fillOpacity:tl,strokeOpacity:tl,numOctaves:K_},R3={...Im,color:an,backgroundColor:an,outlineColor:an,fill:an,stroke:an,borderColor:an,borderTopColor:an,borderRightColor:an,borderBottomColor:an,borderLeftColor:an,filter:jp,WebkitFilter:jp,mask:Xp,WebkitMask:Xp},KS=n=>R3[n],P3=new Set([jp,Xp]);function ZS(n,e){let t=KS(n);return P3.has(t)||(t=zi),t.getAnimatableNone?t.getAnimatableNone(e):void 0}const D3=new Set(["auto","none","0"]);function L3(n,e,t){let i=0,o;for(;i<n.length&&!o;){const a=n[i];typeof a=="string"&&!D3.has(a)&&Wo(a).values.length&&(o=n[i]),i++}if(o&&t)for(const a of e)n[a]=ZS(t,o)}class N3 extends Rm{constructor(e,t,i,o,a){super(e,t,i,o,a,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:t,name:i}=this;if(!t||!t.current)return;super.readKeyframes();for(let p=0;p<e.length;p++){let v=e[p];if(typeof v=="string"&&(v=v.trim(),Em(v))){const g=HS(v,t.current);g!==void 0&&(e[p]=g),p===e.length-1&&(this.finalKeyframe=v)}}if(this.resolveNoneKeyframes(),!WS.has(i)||e.length!==2)return;const[o,a]=e,u=$_(o),c=$_(a),d=U_(o),h=U_(a);if(d!==h&&ss[i]){this.needsMeasurement=!0;return}if(u!==c)if(W_(u)&&W_(c))for(let p=0;p<e.length;p++){const v=e[p];typeof v=="string"&&(e[p]=parseFloat(v))}else ss[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:t}=this,i=[];for(let o=0;o<e.length;o++)(e[o]===null||T3(e[o]))&&i.push(o);i.length&&L3(e,i,t)}measureInitialState(){const{element:e,unresolvedKeyframes:t,name:i}=this;if(!e||!e.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=ss[i](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;const o=t[t.length-1];o!==void 0&&e.getValue(i,o).jump(o,!1)}measureEndState(){var c;const{element:e,name:t,unresolvedKeyframes:i}=this;if(!e||!e.current)return;const o=e.getValue(t);o&&o.jump(this.measuredOrigin,!1);const a=i.length-1,u=i[a];i[a]=ss[t](e.measureViewportBox(),window.getComputedStyle(e.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(c=this.removedTransforms)!=null&&c.length&&this.removedTransforms.forEach(([d,h])=>{e.getValue(d).set(h)}),this.resolveNoneKeyframes()}}function JS(n,e,t){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=document;const o=(t==null?void 0:t[n])??i.querySelectorAll(n);return o?Array.from(o):[]}return Array.from(n).filter(i=>i!=null)}const QS=(n,e)=>e&&typeof n=="number"?e.transform(n):n;function I3(n){return rS(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}const{schedule:Um}=_S(queueMicrotask,!1),Ii={x:!1,y:!1};function eM(){return Ii.x||Ii.y}function U3(n){return n==="x"||n==="y"?Ii[n]?null:(Ii[n]=!0,()=>{Ii[n]=!1}):Ii.x||Ii.y?null:(Ii.x=Ii.y=!0,()=>{Ii.x=Ii.y=!1})}function tM(n,e){const t=JS(n),i=new AbortController,o={passive:!0,...e,signal:i.signal};return[t,o,()=>i.abort()]}function F3(n){return!(n.pointerType==="touch"||eM())}function O3(n,e,t={}){const[i,o,a]=tM(n,t);return i.forEach(u=>{let c=!1,d=!1,h;const p=()=>{u.removeEventListener("pointerleave",S)},v=_=>{h&&(h(_),h=void 0),p()},g=_=>{c=!1,window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",g),d&&(d=!1,v(_))},x=()=>{c=!0,window.addEventListener("pointerup",g,o),window.addEventListener("pointercancel",g,o)},S=_=>{if(_.pointerType!=="touch"){if(c){d=!0;return}v(_)}},T=_=>{if(!F3(_))return;d=!1;const M=e(u,_);typeof M=="function"&&(h=M,u.addEventListener("pointerleave",S,o))};u.addEventListener("pointerenter",T,o),u.addEventListener("pointerdown",x,o)}),a}const nM=(n,e)=>e?n===e?!0:nM(n,e.parentElement):!1,Fm=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,k3=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function B3(n){return k3.has(n.tagName)||n.isContentEditable===!0}const V3=new Set(["INPUT","SELECT","TEXTAREA"]);function z3(n){return V3.has(n.tagName)||n.isContentEditable===!0}const dc=new WeakSet;function Z_(n){return e=>{e.key==="Enter"&&n(e)}}function Eh(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const H3=(n,e)=>{const t=n.currentTarget;if(!t)return;const i=Z_(()=>{if(dc.has(t))return;Eh(t,"down");const o=Z_(()=>{Eh(t,"up")}),a=()=>Eh(t,"cancel");t.addEventListener("keyup",o,e),t.addEventListener("blur",a,e)});t.addEventListener("keydown",i,e),t.addEventListener("blur",()=>t.removeEventListener("keydown",i),e)};function J_(n){return Fm(n)&&!eM()}const Q_=new WeakSet;function G3(n,e,t={}){const[i,o,a]=tM(n,t),u=c=>{const d=c.currentTarget;if(!J_(c)||Q_.has(c))return;dc.add(d),t.stopPropagation&&Q_.add(c);const h=e(d,c),p=(x,S)=>{window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",g),dc.has(d)&&dc.delete(d),J_(x)&&typeof h=="function"&&h(x,{success:S})},v=x=>{p(x,d===window||d===document||t.useGlobalTarget||nM(d,x.target))},g=x=>{p(x,!1)};window.addEventListener("pointerup",v,o),window.addEventListener("pointercancel",g,o)};return i.forEach(c=>{(t.useGlobalTarget?window:c).addEventListener("pointerdown",u,o),I3(c)&&(c.addEventListener("focus",h=>H3(h,o)),!B3(c)&&!c.hasAttribute("tabindex")&&(c.tabIndex=0))}),a}function Om(n){return rS(n)&&"ownerSVGElement"in n}const hc=new WeakMap;let ns;const iM=(n,e,t)=>(i,o)=>o&&o[0]?o[0][n+"Size"]:Om(i)&&"getBBox"in i?i.getBBox()[e]:i[t],W3=iM("inline","width","offsetWidth"),j3=iM("block","height","offsetHeight");function X3({target:n,borderBoxSize:e}){var t;(t=hc.get(n))==null||t.forEach(i=>{i(n,{get width(){return W3(n,e)},get height(){return j3(n,e)}})})}function q3(n){n.forEach(X3)}function Y3(){typeof ResizeObserver>"u"||(ns=new ResizeObserver(q3))}function $3(n,e){ns||Y3();const t=JS(n);return t.forEach(i=>{let o=hc.get(i);o||(o=new Set,hc.set(i,o)),o.add(e),ns==null||ns.observe(i)}),()=>{t.forEach(i=>{const o=hc.get(i);o==null||o.delete(e),o!=null&&o.size||ns==null||ns.unobserve(i)})}}const pc=new Set;let Io;function K3(){Io=()=>{const n={get width(){return window.innerWidth},get height(){return window.innerHeight}};pc.forEach(e=>e(n))},window.addEventListener("resize",Io)}function Z3(n){return pc.add(n),Io||K3(),()=>{pc.delete(n),!pc.size&&typeof Io=="function"&&(window.removeEventListener("resize",Io),Io=void 0)}}function ex(n,e){return typeof n=="function"?Z3(n):$3(n,e)}function J3(n){return Om(n)&&n.tagName==="svg"}function Q3(...n){const e=!Array.isArray(n[0]),t=e?0:-1,i=n[0+t],o=n[1+t],a=n[2+t],u=n[3+t],c=RS(o,a,u);return e?c(i):c}const eL=[...$S,an,zi],tL=n=>eL.find(YS(n)),tx=()=>({translate:0,scale:1,origin:0,originPoint:0}),Uo=()=>({x:tx(),y:tx()}),nx=()=>({min:0,max:0}),fn=()=>({x:nx(),y:nx()}),nL=new WeakMap;function jc(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}function nl(n){return typeof n=="string"||Array.isArray(n)}const km=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Bm=["initial",...km];function Xc(n){return jc(n.animate)||Bm.some(e=>nl(n[e]))}function rM(n){return!!(Xc(n)||n.variants)}function iL(n,e,t){for(const i in e){const o=e[i],a=t[i];if(Mn(o))n.addValue(i,o);else if(Mn(a))n.addValue(i,Xs(o,{owner:n}));else if(a!==o)if(n.hasValue(i)){const u=n.getValue(i);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=n.getStaticValue(i);n.addValue(i,Xs(u!==void 0?u:o,{owner:n}))}}for(const i in t)e[i]===void 0&&n.removeValue(i);return e}const qp={current:null},sM={current:!1},rL=typeof window<"u";function sL(){if(sM.current=!0,!!rL)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),e=()=>qp.current=n.matches;n.addEventListener("change",e),e()}else qp.current=!1}const ix=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let Dc={};function oM(n){Dc=n}function oL(){return Dc}class aL{scrapeMotionValuesFromProps(e,t,i){return{}}constructor({parent:e,props:t,presenceContext:i,reducedMotionConfig:o,skipAnimations:a,blockInitialAnimation:u,visualState:c},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Rm,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const x=Un.now();this.renderScheduledAt<x&&(this.renderScheduledAt=x,Ot.render(this.render,!1,!0))};const{latestValues:h,renderState:p}=c;this.latestValues=h,this.baseTarget={...h},this.initialValues=t.initial?{...h}:{},this.renderState=p,this.parent=e,this.props=t,this.presenceContext=i,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.skipAnimationsConfig=a,this.options=d,this.blockInitialAnimation=!!u,this.isControllingVariants=Xc(t),this.isVariantNode=rM(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:v,...g}=this.scrapeMotionValuesFromProps(t,{},this);for(const x in g){const S=g[x];h[x]!==void 0&&Mn(S)&&S.set(h[x])}}mount(e){var t,i;if(this.hasBeenMounted)for(const o in this.initialValues)(t=this.values.get(o))==null||t.jump(this.initialValues[o]),this.latestValues[o]=this.initialValues[o];this.current=e,nL.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((o,a)=>this.bindToMotionValue(a,o)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(sM.current||sL(),this.shouldReduceMotion=qp.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(i=this.parent)==null||i.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var e;this.projection&&this.projection.unmount(),ar(this.notifyUpdate),ar(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(e=this.parent)==null||e.removeChild(this);for(const t in this.events)this.events[t].clear();for(const t in this.features){const i=this.features[t];i&&(i.unmount(),i.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,t){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),t.accelerate&&VS.has(e)&&this.current instanceof HTMLElement){const{factory:u,keyframes:c,times:d,ease:h,duration:p}=t.accelerate,v=new kS({element:this.current,name:e,keyframes:c,times:d,ease:h,duration:si(p)}),g=u(v);this.valueSubscriptions.set(e,()=>{g(),v.cancel()});return}const i=Zo.has(e);i&&this.onBindTransform&&this.onBindTransform();const o=t.on("change",u=>{this.latestValues[e]=u,this.props.onUpdate&&Ot.preRender(this.notifyUpdate),i&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let a;typeof window<"u"&&window.MotionCheckAppearSync&&(a=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{o(),a&&a(),t.owner&&t.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Dc){const t=Dc[e];if(!t)continue;const{isEnabled:i,Feature:o}=t;if(!this.features[e]&&o&&i(this.props)&&(this.features[e]=new o(this)),this.features[e]){const a=this.features[e];a.isMounted?a.update():(a.mount(),a.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):fn()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let i=0;i<ix.length;i++){const o=ix[i];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const a="on"+o,u=e[a];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=iL(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){const i=this.values.get(e);t!==i&&(i&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let i=this.values.get(e);return i===void 0&&t!==void 0&&(i=Xs(t===null?void 0:t,{owner:this}),this.addValue(e,i)),i}readValue(e,t){let i=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return i!=null&&(typeof i=="string"&&(iS(i)||sS(i))?i=parseFloat(i):!tL(i)&&zi.test(t)&&(i=ZS(e,t)),this.setBaseTarget(e,Mn(i)?i.get():i)),Mn(i)?i.get():i}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var a;const{initial:t}=this.props;let i;if(typeof t=="string"||typeof t=="object"){const u=Lm(this.props,t,(a=this.presenceContext)==null?void 0:a.custom);u&&(i=u[e])}if(t&&i!==void 0)return i;const o=this.getBaseTargetFromProps(this.props,e);return o!==void 0&&!Mn(o)?o:this.initialValues[e]!==void 0&&i===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new ym),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}scheduleRenderMicrotask(){Um.render(this.render)}}class aM extends aL{constructor(){super(...arguments),this.KeyframeResolver=N3}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){const i=e.style;return i?i[t]:void 0}removeValueFromRenderState(e,{vars:t,style:i}){delete t[e],delete i[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Mn(e)&&(this.childSubscription=e.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}}class ls{constructor(e){this.isMounted=!1,this.node=e}update(){}}function lM({top:n,left:e,right:t,bottom:i}){return{x:{min:e,max:t},y:{min:n,max:i}}}function lL({x:n,y:e}){return{top:e.min,right:n.max,bottom:e.max,left:n.min}}function uL(n,e){if(!e)return n;const t=e({x:n.left,y:n.top}),i=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:i.y,right:i.x}}function Th(n){return n===void 0||n===1}function Yp({scale:n,scaleX:e,scaleY:t}){return!Th(n)||!Th(e)||!Th(t)}function Ls(n){return Yp(n)||uM(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function uM(n){return rx(n.x)||rx(n.y)}function rx(n){return n&&n!=="0%"}function Lc(n,e,t){const i=n-t,o=e*i;return t+o}function sx(n,e,t,i,o){return o!==void 0&&(n=Lc(n,o,i)),Lc(n,t,i)+e}function $p(n,e=0,t=1,i,o){n.min=sx(n.min,e,t,i,o),n.max=sx(n.max,e,t,i,o)}function cM(n,{x:e,y:t}){$p(n.x,e.translate,e.scale,e.originPoint),$p(n.y,t.translate,t.scale,t.originPoint)}const ox=.999999999999,ax=1.0000000000001;function cL(n,e,t,i=!1){var c;const o=t.length;if(!o)return;e.x=e.y=1;let a,u;for(let d=0;d<o;d++){a=t[d],u=a.projectionDelta;const{visualElement:h}=a.options;h&&h.props.style&&h.props.style.display==="contents"||(i&&a.options.layoutScroll&&a.scroll&&a!==a.root&&(Qi(n.x,-a.scroll.offset.x),Qi(n.y,-a.scroll.offset.y)),u&&(e.x*=u.x.scale,e.y*=u.y.scale,cM(n,u)),i&&Ls(a.latestValues)&&mc(n,a.latestValues,(c=a.layout)==null?void 0:c.layoutBox))}e.x<ax&&e.x>ox&&(e.x=1),e.y<ax&&e.y>ox&&(e.y=1)}function Qi(n,e){n.min+=e,n.max+=e}function lx(n,e,t,i,o=.5){const a=jt(n.min,n.max,o);$p(n,e,t,a,i)}function ux(n,e){return typeof n=="string"?parseFloat(n)/100*(e.max-e.min):n}function mc(n,e,t){const i=t??n;lx(n.x,ux(e.x,i.x),e.scaleX,e.scale,e.originX),lx(n.y,ux(e.y,i.y),e.scaleY,e.scale,e.originY)}function fM(n,e){return lM(uL(n.getBoundingClientRect(),e))}function fL(n,e,t){const i=fM(n,t),{scroll:o}=e;return o&&(Qi(i.x,o.offset.x),Qi(i.y,o.offset.y)),i}const dL={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},hL=Ko.length;function pL(n,e,t){let i="",o=!0;for(let a=0;a<hL;a++){const u=Ko[a],c=n[u];if(c===void 0)continue;let d=!0;if(typeof c=="number")d=c===(u.startsWith("scale")?1:0);else{const h=parseFloat(c);d=u.startsWith("scale")?h===1:h===0}if(!d||t){const h=QS(c,Im[u]);if(!d){o=!1;const p=dL[u]||u;i+=`${p}(${h}) `}t&&(e[u]=h)}}return i=i.trim(),t?i=t(e,o?"":i):o&&(i="none"),i}function Vm(n,e,t){const{style:i,vars:o,transformOrigin:a}=n;let u=!1,c=!1;for(const d in e){const h=e[d];if(Zo.has(d)){u=!0;continue}else if(yS(d)){o[d]=h;continue}else{const p=QS(h,Im[d]);d.startsWith("origin")?(c=!0,a[d]=p):i[d]=p}}if(e.transform||(u||t?i.transform=pL(e,n.transform,t):i.transform&&(i.transform="none")),c){const{originX:d="50%",originY:h="50%",originZ:p=0}=a;i.transformOrigin=`${d} ${h} ${p}`}}function dM(n,{style:e,vars:t},i,o){const a=n.style;let u;for(u in e)a[u]=e[u];o==null||o.applyProjectionStyles(a,i);for(u in t)a.setProperty(u,t[u])}function cx(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}const za={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(Ye.test(n))n=parseFloat(n);else return n;const t=cx(n,e.target.x),i=cx(n,e.target.y);return`${t}% ${i}%`}},mL={correct:(n,{treeScale:e,projectionDelta:t})=>{const i=n,o=zi.parse(n);if(o.length>5)return i;const a=zi.createTransformer(n),u=typeof o[0]!="number"?1:0,c=t.x.scale*e.x,d=t.y.scale*e.y;o[0+u]/=c,o[1+u]/=d;const h=jt(c,d,.5);return typeof o[2+u]=="number"&&(o[2+u]/=h),typeof o[3+u]=="number"&&(o[3+u]/=h),a(o)}},Kp={borderRadius:{...za,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:za,borderTopRightRadius:za,borderBottomLeftRadius:za,borderBottomRightRadius:za,boxShadow:mL};function hM(n,{layout:e,layoutId:t}){return Zo.has(n)||n.startsWith("origin")||(e||t!==void 0)&&(!!Kp[n]||n==="opacity")}function zm(n,e,t){var u;const i=n.style,o=e==null?void 0:e.style,a={};if(!i)return a;for(const c in i)(Mn(i[c])||o&&Mn(o[c])||hM(c,n)||((u=t==null?void 0:t.getValue(c))==null?void 0:u.liveStyle)!==void 0)&&(a[c]=i[c]);return a}function gL(n){return window.getComputedStyle(n)}class vL extends aM{constructor(){super(...arguments),this.type="html",this.renderInstance=dM}readValueFromInstance(e,t){var i;if(Zo.has(t))return(i=this.projection)!=null&&i.isProjecting?Fp(t):UD(e,t);{const o=gL(e),a=(yS(t)?o.getPropertyValue(t):o[t])||0;return typeof a=="string"?a.trim():a}}measureInstanceViewportBox(e,{transformPagePoint:t}){return fM(e,t)}build(e,t,i){Vm(e,t,i.transformTemplate)}scrapeMotionValuesFromProps(e,t,i){return zm(e,t,i)}}const _L={offset:"stroke-dashoffset",array:"stroke-dasharray"},xL={offset:"strokeDashoffset",array:"strokeDasharray"};function yL(n,e,t=1,i=0,o=!0){n.pathLength=1;const a=o?_L:xL;n[a.offset]=`${-i}`,n[a.array]=`${e} ${t}`}const SL=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function pM(n,{attrX:e,attrY:t,attrScale:i,pathLength:o,pathSpacing:a=1,pathOffset:u=0,...c},d,h,p){if(Vm(n,c,h),d){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:v,style:g}=n;v.transform&&(g.transform=v.transform,delete v.transform),(g.transform||v.transformOrigin)&&(g.transformOrigin=v.transformOrigin??"50% 50%",delete v.transformOrigin),g.transform&&(g.transformBox=(p==null?void 0:p.transformBox)??"fill-box",delete v.transformBox);for(const x of SL)v[x]!==void 0&&(g[x]=v[x],delete v[x]);e!==void 0&&(v.x=e),t!==void 0&&(v.y=t),i!==void 0&&(v.scale=i),o!==void 0&&yL(v,o,a,u,!1)}const mM=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),gM=n=>typeof n=="string"&&n.toLowerCase()==="svg";function ML(n,e,t,i){dM(n,e,void 0,i);for(const o in e.attrs)n.setAttribute(mM.has(o)?o:Nm(o),e.attrs[o])}function vM(n,e,t){const i=zm(n,e,t);for(const o in n)if(Mn(n[o])||Mn(e[o])){const a=Ko.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;i[a]=n[o]}return i}class EL extends aM{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=fn}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Zo.has(t)){const i=KS(t);return i&&i.default||0}return t=mM.has(t)?t:Nm(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,i){return vM(e,t,i)}build(e,t,i){pM(e,t,this.isSVGTag,i.transformTemplate,i.style)}renderInstance(e,t,i,o){ML(e,t,i,o)}mount(e){this.isSVGTag=gM(e.tagName),super.mount(e)}}const TL=Bm.length;function _M(n){if(!n)return;if(!n.isControllingVariants){const t=n.parent?_M(n.parent)||{}:{};return n.props.initial!==void 0&&(t.initial=n.props.initial),t}const e={};for(let t=0;t<TL;t++){const i=Bm[t],o=n.props[i];(nl(o)||o===!1)&&(e[i]=o)}return e}function xM(n,e){if(!Array.isArray(e))return!1;const t=e.length;if(t!==n.length)return!1;for(let i=0;i<t;i++)if(e[i]!==n[i])return!1;return!0}const wL=[...km].reverse(),AL=km.length;function bL(n){return e=>Promise.all(e.map(({animation:t,options:i})=>M3(n,t,i)))}function CL(n){let e=bL(n),t=fx(),i=!0,o=!1;const a=h=>(p,v)=>{var x;const g=Gs(n,v,h==="exit"?(x=n.presenceContext)==null?void 0:x.custom:void 0);if(g){const{transition:S,transitionEnd:T,..._}=g;p={...p,..._,...T}}return p};function u(h){e=h(n)}function c(h){const{props:p}=n,v=_M(n.parent)||{},g=[],x=new Set;let S={},T=1/0;for(let M=0;M<AL;M++){const A=wL[M],P=t[A],C=p[A]!==void 0?p[A]:v[A],N=nl(C),I=A===h?P.isActive:null;I===!1&&(T=M);let F=C===v[A]&&C!==p[A]&&N;if(F&&(i||o)&&n.manuallyAnimateOnMount&&(F=!1),P.protectedKeys={...S},!P.isActive&&I===null||!C&&!P.prevProp||jc(C)||typeof C=="boolean")continue;if(A==="exit"&&P.isActive&&I!==!0){P.prevResolvedValues&&(S={...S,...P.prevResolvedValues});continue}const w=RL(P.prevProp,C);let D=w||A===h&&P.isActive&&!F&&N||M>T&&N,W=!1;const O=Array.isArray(C)?C:[C];let $=O.reduce(a(A),{});I===!1&&($={});const{prevResolvedValues:Z={}}=P,ee={...Z,...$},Q=G=>{D=!0,x.has(G)&&(W=!0,x.delete(G)),P.needsAnimating[G]=!0;const ne=n.getValue(G);ne&&(ne.liveStyle=!1)};for(const G in ee){const ne=$[G],ue=Z[G];if(S.hasOwnProperty(G))continue;let k=!1;Hp(ne)&&Hp(ue)?k=!xM(ne,ue):k=ne!==ue,k?ne!=null?Q(G):x.add(G):ne!==void 0&&x.has(G)?Q(G):P.protectedKeys[G]=!0}P.prevProp=C,P.prevResolvedValues=$,P.isActive&&(S={...S,...$}),(i||o)&&n.blockInitialAnimation&&(D=!1);const X=F&&w;D&&(!X||W)&&g.push(...O.map(G=>{const ne={type:A};if(typeof G=="string"&&(i||o)&&!X&&n.manuallyAnimateOnMount&&n.parent){const{parent:ue}=n,k=Gs(ue,G);if(ue.enteringChildren&&k){const{delayChildren:Y}=k.transition||{};ne.delay=zS(ue.enteringChildren,n,Y)}}return{animation:G,options:ne}}))}if(x.size){const M={};if(typeof p.initial!="boolean"){const A=Gs(n,Array.isArray(p.initial)?p.initial[0]:p.initial);A&&A.transition&&(M.transition=A.transition)}x.forEach(A=>{const P=n.getBaseTarget(A),C=n.getValue(A);C&&(C.liveStyle=!0),M[A]=P??null}),g.push({animation:M})}let _=!!g.length;return i&&(p.initial===!1||p.initial===p.animate)&&!n.manuallyAnimateOnMount&&(_=!1),i=!1,o=!1,_?e(g):Promise.resolve()}function d(h,p){var g;if(t[h].isActive===p)return Promise.resolve();(g=n.variantChildren)==null||g.forEach(x=>{var S;return(S=x.animationState)==null?void 0:S.setActive(h,p)}),t[h].isActive=p;const v=c(h);for(const x in t)t[x].protectedKeys={};return v}return{animateChanges:c,setActive:d,setAnimateFunction:u,getState:()=>t,reset:()=>{t=fx(),o=!0}}}function RL(n,e){return typeof e=="string"?e!==n:Array.isArray(e)?!xM(e,n):!1}function Ps(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function fx(){return{animate:Ps(!0),whileInView:Ps(),whileHover:Ps(),whileTap:Ps(),whileDrag:Ps(),whileFocus:Ps(),exit:Ps()}}function Zp(n,e){n.min=e.min,n.max=e.max}function Ni(n,e){Zp(n.x,e.x),Zp(n.y,e.y)}function dx(n,e){n.translate=e.translate,n.scale=e.scale,n.originPoint=e.originPoint,n.origin=e.origin}const yM=1e-4,PL=1-yM,DL=1+yM,SM=.01,LL=0-SM,NL=0+SM;function Fn(n){return n.max-n.min}function IL(n,e,t){return Math.abs(n-e)<=t}function hx(n,e,t,i=.5){n.origin=i,n.originPoint=jt(e.min,e.max,n.origin),n.scale=Fn(t)/Fn(e),n.translate=jt(t.min,t.max,n.origin)-n.originPoint,(n.scale>=PL&&n.scale<=DL||isNaN(n.scale))&&(n.scale=1),(n.translate>=LL&&n.translate<=NL||isNaN(n.translate))&&(n.translate=0)}function $a(n,e,t,i){hx(n.x,e.x,t.x,i?i.originX:void 0),hx(n.y,e.y,t.y,i?i.originY:void 0)}function px(n,e,t,i=0){const o=i?jt(t.min,t.max,i):t.min;n.min=o+e.min,n.max=n.min+Fn(e)}function UL(n,e,t,i){px(n.x,e.x,t.x,i==null?void 0:i.x),px(n.y,e.y,t.y,i==null?void 0:i.y)}function mx(n,e,t,i=0){const o=i?jt(t.min,t.max,i):t.min;n.min=e.min-o,n.max=n.min+Fn(e)}function Nc(n,e,t,i){mx(n.x,e.x,t.x,i==null?void 0:i.x),mx(n.y,e.y,t.y,i==null?void 0:i.y)}function gx(n,e,t,i,o){return n-=e,n=Lc(n,1/t,i),o!==void 0&&(n=Lc(n,1/o,i)),n}function FL(n,e=0,t=1,i=.5,o,a=n,u=n){if(nr.test(e)&&(e=parseFloat(e),e=jt(u.min,u.max,e/100)-u.min),typeof e!="number")return;let c=jt(a.min,a.max,i);n===a&&(c-=e),n.min=gx(n.min,e,t,c,o),n.max=gx(n.max,e,t,c,o)}function vx(n,e,[t,i,o],a,u){FL(n,e[t],e[i],e[o],e.scale,a,u)}const OL=["x","scaleX","originX"],kL=["y","scaleY","originY"];function _x(n,e,t,i){vx(n.x,e,OL,t?t.x:void 0,i?i.x:void 0),vx(n.y,e,kL,t?t.y:void 0,i?i.y:void 0)}function xx(n){return n.translate===0&&n.scale===1}function MM(n){return xx(n.x)&&xx(n.y)}function yx(n,e){return n.min===e.min&&n.max===e.max}function BL(n,e){return yx(n.x,e.x)&&yx(n.y,e.y)}function Sx(n,e){return Math.round(n.min)===Math.round(e.min)&&Math.round(n.max)===Math.round(e.max)}function EM(n,e){return Sx(n.x,e.x)&&Sx(n.y,e.y)}function Mx(n){return Fn(n.x)/Fn(n.y)}function Ex(n,e){return n.translate===e.translate&&n.scale===e.scale&&n.originPoint===e.originPoint}function Zi(n){return[n("x"),n("y")]}function VL(n,e,t){let i="";const o=n.x.translate/e.x,a=n.y.translate/e.y,u=(t==null?void 0:t.z)||0;if((o||a||u)&&(i=`translate3d(${o}px, ${a}px, ${u}px) `),(e.x!==1||e.y!==1)&&(i+=`scale(${1/e.x}, ${1/e.y}) `),t){const{transformPerspective:h,rotate:p,rotateX:v,rotateY:g,skewX:x,skewY:S}=t;h&&(i=`perspective(${h}px) ${i}`),p&&(i+=`rotate(${p}deg) `),v&&(i+=`rotateX(${v}deg) `),g&&(i+=`rotateY(${g}deg) `),x&&(i+=`skewX(${x}deg) `),S&&(i+=`skewY(${S}deg) `)}const c=n.x.scale*e.x,d=n.y.scale*e.y;return(c!==1||d!==1)&&(i+=`scale(${c}, ${d})`),i||"none"}const TM=["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"],zL=TM.length,Tx=n=>typeof n=="string"?parseFloat(n):n,wx=n=>typeof n=="number"||Ye.test(n);function HL(n,e,t,i,o,a){o?(n.opacity=jt(0,t.opacity??1,GL(i)),n.opacityExit=jt(e.opacity??1,0,WL(i))):a&&(n.opacity=jt(e.opacity??1,t.opacity??1,i));for(let u=0;u<zL;u++){const c=TM[u];let d=Ax(e,c),h=Ax(t,c);if(d===void 0&&h===void 0)continue;d||(d=0),h||(h=0),d===0||h===0||wx(d)===wx(h)?(n[c]=Math.max(jt(Tx(d),Tx(h),i),0),(nr.test(h)||nr.test(d))&&(n[c]+="%")):n[c]=h}(e.rotate||t.rotate)&&(n.rotate=jt(e.rotate||0,t.rotate||0,i))}function Ax(n,e){return n[e]!==void 0?n[e]:n.borderRadius}const GL=wM(0,.5,pS),WL=wM(.5,.95,Mi);function wM(n,e,t){return i=>i<n?0:i>e?1:t(el(n,e,i))}function jL(n,e,t){const i=Mn(n)?n:Xs(n);return i.start(Dm("",i,e,t)),i.animation}function il(n,e,t,i={passive:!0}){return n.addEventListener(e,t,i),()=>n.removeEventListener(e,t)}const XL=(n,e)=>n.depth-e.depth;class qL{constructor(){this.children=[],this.isDirty=!1}add(e){_m(this.children,e),this.isDirty=!0}remove(e){Ac(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(XL),this.isDirty=!1,this.children.forEach(e)}}function YL(n,e){const t=Un.now(),i=({timestamp:o})=>{const a=o-t;a>=e&&(ar(i),n(a-e))};return Ot.setup(i,!0),()=>ar(i)}function gc(n){return Mn(n)?n.get():n}class $L{constructor(){this.members=[]}add(e){_m(this.members,e);for(let t=this.members.length-1;t>=0;t--){const i=this.members[t];if(i===e||i===this.lead||i===this.prevLead)continue;const o=i.instance;(!o||o.isConnected===!1)&&!i.snapshot&&(Ac(this.members,i),i.unmount())}e.scheduleRender()}remove(e){if(Ac(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const t=this.members[this.members.length-1];t&&this.promote(t)}}relegate(e){var t;for(let i=this.members.indexOf(e)-1;i>=0;i--){const o=this.members[i];if(o.isPresent!==!1&&((t=o.instance)==null?void 0:t.isConnected)!==!1)return this.promote(o),!0}return!1}promote(e,t){var o;const i=this.lead;if(e!==i&&(this.prevLead=i,this.lead=e,e.show(),i)){i.updateSnapshot(),e.scheduleRender();const{layoutDependency:a}=i.options,{layoutDependency:u}=e.options;(a===void 0||a!==u)&&(e.resumeFrom=i,t&&(i.preserveOpacity=!0),i.snapshot&&(e.snapshot=i.snapshot,e.snapshot.latestValues=i.animationValues||i.latestValues),(o=e.root)!=null&&o.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&i.hide()}}exitAnimationComplete(){this.members.forEach(e=>{var t,i,o,a,u;(i=(t=e.options).onExitComplete)==null||i.call(t),(u=(o=e.resumingFrom)==null?void 0:(a=o.options).onExitComplete)==null||u.call(a)})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){var e;(e=this.lead)!=null&&e.snapshot&&(this.lead.snapshot=void 0)}}const vc={hasAnimatedSinceResize:!0,hasEverUpdated:!1},wh=["","X","Y","Z"],KL=1e3;let ZL=0;function Ah(n,e,t,i){const{latestValues:o}=e;o[n]&&(t[n]=o[n],e.setStaticValue(n,0),i&&(i[n]=0))}function AM(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:e}=n.options;if(!e)return;const t=XS(e);if(window.MotionHasOptimisedAnimation(t,"transform")){const{layout:o,layoutId:a}=n.options;window.MotionCancelOptimisedAnimation(t,"transform",Ot,!(o||a))}const{parent:i}=n;i&&!i.hasCheckedOptimisedAppear&&AM(i)}function bM({attachResizeListener:n,defaultParent:e,measureScroll:t,checkIsScrollRoot:i,resetTransform:o}){return class{constructor(u={},c=e==null?void 0:e()){this.id=ZL++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(eN),this.nodes.forEach(oN),this.nodes.forEach(aN),this.nodes.forEach(tN)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new qL)}addEventListener(u,c){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new ym),this.eventHandlers.get(u).add(c)}notifyListeners(u,...c){const d=this.eventHandlers.get(u);d&&d.notify(...c)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=Om(u)&&!J3(u),this.instance=u;const{layoutId:c,layout:d,visualElement:h}=this.options;if(h&&!h.current&&h.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(d||c)&&(this.isLayoutDirty=!0),n){let p,v=0;const g=()=>this.root.updateBlockedByResize=!1;Ot.read(()=>{v=window.innerWidth}),n(u,()=>{const x=window.innerWidth;x!==v&&(v=x,this.root.updateBlockedByResize=!0,p&&p(),p=YL(g,250),vc.hasAnimatedSinceResize&&(vc.hasAnimatedSinceResize=!1,this.nodes.forEach(Rx)))})}c&&this.root.registerSharedNode(c,this),this.options.animate!==!1&&h&&(c||d)&&this.addEventListener("didUpdate",({delta:p,hasLayoutChanged:v,hasRelativeLayoutChanged:g,layout:x})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const S=this.options.transition||h.getDefaultTransition()||dN,{onLayoutAnimationStart:T,onLayoutAnimationComplete:_}=h.getProps(),M=!this.targetLayout||!EM(this.targetLayout,x),A=!v&&g;if(this.options.layoutRoot||this.resumeFrom||A||v&&(M||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const P={...Pm(S,"layout"),onPlay:T,onComplete:_};(h.shouldReduceMotion||this.options.layoutRoot)&&(P.delay=0,P.type=!1),this.startAnimation(P),this.setAnimationOrigin(p,A)}else v||Rx(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=x})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),ar(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(lN),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&AM(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let p=0;p<this.path.length;p++){const v=this.path[p];v.shouldResetTransform=!0,(typeof v.latestValues.x=="string"||typeof v.latestValues.y=="string")&&(v.isLayoutDirty=!0),v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:c,layout:d}=this.options;if(c===void 0&&!d)return;const h=this.getTransformTemplate();this.prevTransformTemplateValue=h?h(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const d=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),d&&this.nodes.forEach(iN),this.nodes.forEach(bx);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(Cx);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(rN),this.nodes.forEach(sN),this.nodes.forEach(JL),this.nodes.forEach(QL)):this.nodes.forEach(Cx),this.clearAllSnapshots();const c=Un.now();yn.delta=or(0,1e3/60,c-yn.timestamp),yn.timestamp=c,yn.isProcessing=!0,vh.update.process(yn),vh.preRender.process(yn),vh.render.process(yn),yn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Um.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(nN),this.sharedNodes.forEach(uN)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Ot.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Ot.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Fn(this.snapshot.measuredBox.x)&&!Fn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=fn()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let c=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(c=!1),c&&this.instance){const d=i(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:d,offset:t(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,c=this.projectionDelta&&!MM(this.projectionDelta),d=this.getTransformTemplate(),h=d?d(this.latestValues,""):void 0,p=h!==this.prevTransformTemplateValue;u&&this.instance&&(c||Ls(this.latestValues)||p)&&(o(this.instance,h),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const c=this.measurePageBox();let d=this.removeElementScroll(c);return u&&(d=this.removeTransform(d)),hN(d),{animationId:this.root.animationId,measuredBox:c,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var h;const{visualElement:u}=this.options;if(!u)return fn();const c=u.measureViewportBox();if(!(((h=this.scroll)==null?void 0:h.wasRoot)||this.path.some(pN))){const{scroll:p}=this.root;p&&(Qi(c.x,p.offset.x),Qi(c.y,p.offset.y))}return c}removeElementScroll(u){var d;const c=fn();if(Ni(c,u),(d=this.scroll)!=null&&d.wasRoot)return c;for(let h=0;h<this.path.length;h++){const p=this.path[h],{scroll:v,options:g}=p;p!==this.root&&v&&g.layoutScroll&&(v.wasRoot&&Ni(c,u),Qi(c.x,v.offset.x),Qi(c.y,v.offset.y))}return c}applyTransform(u,c=!1,d){var p,v;const h=d||fn();Ni(h,u);for(let g=0;g<this.path.length;g++){const x=this.path[g];!c&&x.options.layoutScroll&&x.scroll&&x!==x.root&&(Qi(h.x,-x.scroll.offset.x),Qi(h.y,-x.scroll.offset.y)),Ls(x.latestValues)&&mc(h,x.latestValues,(p=x.layout)==null?void 0:p.layoutBox)}return Ls(this.latestValues)&&mc(h,this.latestValues,(v=this.layout)==null?void 0:v.layoutBox),h}removeTransform(u){var d;const c=fn();Ni(c,u);for(let h=0;h<this.path.length;h++){const p=this.path[h];if(!Ls(p.latestValues))continue;let v;p.instance&&(Yp(p.latestValues)&&p.updateSnapshot(),v=fn(),Ni(v,p.measurePageBox())),_x(c,p.latestValues,(d=p.snapshot)==null?void 0:d.layoutBox,v)}return Ls(this.latestValues)&&_x(c,this.latestValues),c}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==yn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var x;const c=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=c.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=c.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=c.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==c;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||(x=this.parent)!=null&&x.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:p,layoutId:v}=this.options;if(!this.layout||!(p||v))return;this.resolvedRelativeTargetAt=yn.timestamp;const g=this.getClosestProjectingParent();g&&this.linkedParentVersion!==g.layoutVersion&&!g.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&g&&g.layout?this.createRelativeTarget(g,this.layout.layoutBox,g.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=fn(),this.targetWithTransforms=fn()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),UL(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Ni(this.target,this.layout.layoutBox),cM(this.target,this.targetDelta)):Ni(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&g&&!!g.resumingFrom==!!this.resumingFrom&&!g.options.layoutScroll&&g.target&&this.animationProgress!==1?this.createRelativeTarget(g,this.target,g.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||Yp(this.parent.latestValues)||uM(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(u,c,d){this.relativeParent=u,this.linkedParentVersion=u.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=fn(),this.relativeTargetOrigin=fn(),Nc(this.relativeTargetOrigin,c,d,this.options.layoutAnchor||void 0),Ni(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var S;const u=this.getLead(),c=!!this.resumingFrom||this!==u;let d=!0;if((this.isProjectionDirty||(S=this.parent)!=null&&S.isProjectionDirty)&&(d=!1),c&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===yn.timestamp&&(d=!1),d)return;const{layout:h,layoutId:p}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(h||p))return;Ni(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,g=this.treeScale.y;cL(this.layoutCorrected,this.treeScale,this.path,c),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=fn());const{target:x}=u;if(!x){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(dx(this.prevProjectionDelta.x,this.projectionDelta.x),dx(this.prevProjectionDelta.y,this.projectionDelta.y)),$a(this.projectionDelta,this.layoutCorrected,x,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==g||!Ex(this.projectionDelta.x,this.prevProjectionDelta.x)||!Ex(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",x))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var c;if((c=this.options.visualElement)==null||c.scheduleRender(),u){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Uo(),this.projectionDelta=Uo(),this.projectionDeltaWithTransform=Uo()}setAnimationOrigin(u,c=!1){const d=this.snapshot,h=d?d.latestValues:{},p={...this.latestValues},v=Uo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const g=fn(),x=d?d.source:void 0,S=this.layout?this.layout.source:void 0,T=x!==S,_=this.getStack(),M=!_||_.members.length<=1,A=!!(T&&!M&&this.options.crossfade===!0&&!this.path.some(fN));this.animationProgress=0;let P;this.mixTargetDelta=C=>{const N=C/1e3;Px(v.x,u.x,N),Px(v.y,u.y,N),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Nc(g,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),cN(this.relativeTarget,this.relativeTargetOrigin,g,N),P&&BL(this.relativeTarget,P)&&(this.isProjectionDirty=!1),P||(P=fn()),Ni(P,this.relativeTarget)),T&&(this.animationValues=p,HL(p,h,this.latestValues,N,A,M)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=N},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var c,d,h;this.notifyListeners("animationStart"),(c=this.currentAnimation)==null||c.stop(),(h=(d=this.resumingFrom)==null?void 0:d.currentAnimation)==null||h.stop(),this.pendingAnimation&&(ar(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Ot.update(()=>{vc.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Xs(0)),this.motionValue.jump(0,!1),this.currentAnimation=jL(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:p=>{this.mixTargetDelta(p),u.onUpdate&&u.onUpdate(p)},onStop:()=>{},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(KL),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:c,target:d,layout:h,latestValues:p}=u;if(!(!c||!d||!h)){if(this!==u&&this.layout&&h&&CM(this.options.animationType,this.layout.layoutBox,h.layoutBox)){d=this.target||fn();const v=Fn(this.layout.layoutBox.x);d.x.min=u.target.x.min,d.x.max=d.x.min+v;const g=Fn(this.layout.layoutBox.y);d.y.min=u.target.y.min,d.y.max=d.y.min+g}Ni(c,d),mc(c,p),$a(this.projectionDeltaWithTransform,this.layoutCorrected,c,p)}}registerSharedNode(u,c){this.sharedNodes.has(u)||this.sharedNodes.set(u,new $L),this.sharedNodes.get(u).add(c);const h=c.options.initialPromotionConfig;c.promote({transition:h?h.transition:void 0,preserveFollowOpacity:h&&h.shouldPreserveFollowOpacity?h.shouldPreserveFollowOpacity(c):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var c;const{layoutId:u}=this.options;return u?((c=this.getStack())==null?void 0:c.lead)||this:this}getPrevLead(){var c;const{layoutId:u}=this.options;return u?(c=this.getStack())==null?void 0:c.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:c,preserveFollowOpacity:d}={}){const h=this.getStack();h&&h.promote(this,d),u&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let c=!1;const{latestValues:d}=u;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(c=!0),!c)return;const h={};d.z&&Ah("z",u,h,this.animationValues);for(let p=0;p<wh.length;p++)Ah(`rotate${wh[p]}`,u,h,this.animationValues),Ah(`skew${wh[p]}`,u,h,this.animationValues);u.render();for(const p in h)u.setStaticValue(p,h[p]),this.animationValues&&(this.animationValues[p]=h[p]);u.scheduleRender()}applyProjectionStyles(u,c){if(!this.instance||this.isSVG)return;if(!this.isVisible){u.visibility="hidden";return}const d=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,u.visibility="",u.opacity="",u.pointerEvents=gc(c==null?void 0:c.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none";return}const h=this.getLead();if(!this.projectionDelta||!this.layout||!h.target){this.options.layoutId&&(u.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,u.pointerEvents=gc(c==null?void 0:c.pointerEvents)||""),this.hasProjected&&!Ls(this.latestValues)&&(u.transform=d?d({},""):"none",this.hasProjected=!1);return}u.visibility="";const p=h.animationValues||h.latestValues;this.applyTransformsToTarget();let v=VL(this.projectionDeltaWithTransform,this.treeScale,p);d&&(v=d(p,v)),u.transform=v;const{x:g,y:x}=this.projectionDelta;u.transformOrigin=`${g.origin*100}% ${x.origin*100}% 0`,h.animationValues?u.opacity=h===this?p.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:p.opacityExit:u.opacity=h===this?p.opacity!==void 0?p.opacity:"":p.opacityExit!==void 0?p.opacityExit:0;for(const S in Kp){if(p[S]===void 0)continue;const{correct:T,applyTo:_,isCSSVariable:M}=Kp[S],A=v==="none"?p[S]:T(p[S],h);if(_){const P=_.length;for(let C=0;C<P;C++)u[_[C]]=A}else M?this.options.visualElement.renderState.vars[S]=A:u[S]=A}this.options.layoutId&&(u.pointerEvents=h===this?gc(c==null?void 0:c.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var c;return(c=u.currentAnimation)==null?void 0:c.stop()}),this.root.nodes.forEach(bx),this.root.sharedNodes.clear()}}}function JL(n){n.updateLayout()}function QL(n){var t;const e=((t=n.resumeFrom)==null?void 0:t.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&e&&n.hasListeners("didUpdate")){const{layoutBox:i,measuredBox:o}=n.layout,{animationType:a}=n.options,u=e.source!==n.layout.source;if(a==="size")Zi(v=>{const g=u?e.measuredBox[v]:e.layoutBox[v],x=Fn(g);g.min=i[v].min,g.max=g.min+x});else if(a==="x"||a==="y"){const v=a==="x"?"y":"x";Zp(u?e.measuredBox[v]:e.layoutBox[v],i[v])}else CM(a,e.layoutBox,i)&&Zi(v=>{const g=u?e.measuredBox[v]:e.layoutBox[v],x=Fn(i[v]);g.max=g.min+x,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[v].max=n.relativeTarget[v].min+x)});const c=Uo();$a(c,i,e.layoutBox);const d=Uo();u?$a(d,n.applyTransform(o,!0),e.measuredBox):$a(d,i,e.layoutBox);const h=!MM(c);let p=!1;if(!n.resumeFrom){const v=n.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:g,layout:x}=v;if(g&&x){const S=n.options.layoutAnchor||void 0,T=fn();Nc(T,e.layoutBox,g.layoutBox,S);const _=fn();Nc(_,i,x.layoutBox,S),EM(T,_)||(p=!0),v.options.layoutRoot&&(n.relativeTarget=_,n.relativeTargetOrigin=T,n.relativeParent=v)}}}n.notifyListeners("didUpdate",{layout:i,snapshot:e,delta:d,layoutDelta:c,hasLayoutChanged:h,hasRelativeLayoutChanged:p})}else if(n.isLead()){const{onExitComplete:i}=n.options;i&&i()}n.options.transition=void 0}function eN(n){n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function tN(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function nN(n){n.clearSnapshot()}function bx(n){n.clearMeasurements()}function iN(n){n.isLayoutDirty=!0,n.updateLayout()}function Cx(n){n.isLayoutDirty=!1}function rN(n){n.isAnimationBlocked&&n.layout&&!n.isLayoutDirty&&(n.snapshot=n.layout,n.isLayoutDirty=!0)}function sN(n){const{visualElement:e}=n.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),n.resetTransform()}function Rx(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function oN(n){n.resolveTargetDelta()}function aN(n){n.calcProjection()}function lN(n){n.resetSkewAndRotation()}function uN(n){n.removeLeadSnapshot()}function Px(n,e,t){n.translate=jt(e.translate,0,t),n.scale=jt(e.scale,1,t),n.origin=e.origin,n.originPoint=e.originPoint}function Dx(n,e,t,i){n.min=jt(e.min,t.min,i),n.max=jt(e.max,t.max,i)}function cN(n,e,t,i){Dx(n.x,e.x,t.x,i),Dx(n.y,e.y,t.y,i)}function fN(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const dN={duration:.45,ease:[.4,0,.1,1]},Lx=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),Nx=Lx("applewebkit/")&&!Lx("chrome/")?Math.round:Mi;function Ix(n){n.min=Nx(n.min),n.max=Nx(n.max)}function hN(n){Ix(n.x),Ix(n.y)}function CM(n,e,t){return n==="position"||n==="preserve-aspect"&&!IL(Mx(e),Mx(t),.2)}function pN(n){var e;return n!==n.root&&((e=n.scroll)==null?void 0:e.wasRoot)}const mN=bM({attachResizeListener:(n,e)=>il(n,"resize",e),measureScroll:()=>{var n,e;return{x:document.documentElement.scrollLeft||((n=document.body)==null?void 0:n.scrollLeft)||0,y:document.documentElement.scrollTop||((e=document.body)==null?void 0:e.scrollTop)||0}},checkIsScrollRoot:()=>!0}),bh={current:void 0},RM=bM({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!bh.current){const n=new mN({});n.mount(window),n.setOptions({layoutScroll:!0}),bh.current=n}return bh.current},resetTransform:(n,e)=>{n.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),qc=Ae.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});function gN(n=!0){const e=Ae.useContext(vm);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:i,register:o}=e,a=Ae.useId();Ae.useEffect(()=>{if(n)return o(a)},[n]);const u=Ae.useCallback(()=>n&&i&&i(a),[a,i,n]);return!t&&i?[!1,u]:[!0]}const PM=Ae.createContext({strict:!1}),Ux={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let Fx=!1;function vN(){if(Fx)return;const n={};for(const e in Ux)n[e]={isEnabled:t=>Ux[e].some(i=>!!t[i])};oM(n),Fx=!0}function DM(){return vN(),oL()}function _N(n){const e=DM();for(const t in n)e[t]={...e[t],...n[t]};oM(e)}const xN=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Ic(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||xN.has(n)}let LM=n=>!Ic(n);function yN(n){typeof n=="function"&&(LM=e=>e.startsWith("on")?!Ic(e):n(e))}try{yN(require("@emotion/is-prop-valid").default)}catch{}function SN(n,e,t){const i={};for(const o in n)o==="values"&&typeof n.values=="object"||Mn(n[o])||(LM(o)||t===!0&&Ic(o)||!e&&!Ic(o)||n.draggable&&o.startsWith("onDrag"))&&(i[o]=n[o]);return i}const Yc=Ae.createContext({});function MN(n,e){if(Xc(n)){const{initial:t,animate:i}=n;return{initial:t===!1||nl(t)?t:void 0,animate:nl(i)?i:void 0}}return n.inherit!==!1?e:{}}function EN(n){const{initial:e,animate:t}=MN(n,Ae.useContext(Yc));return Ae.useMemo(()=>({initial:e,animate:t}),[Ox(e),Ox(t)])}function Ox(n){return Array.isArray(n)?n.join(" "):n}const Hm=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function NM(n,e,t){for(const i in e)!Mn(e[i])&&!hM(i,t)&&(n[i]=e[i])}function TN({transformTemplate:n},e){return Ae.useMemo(()=>{const t=Hm();return Vm(t,e,n),Object.assign({},t.vars,t.style)},[e])}function wN(n,e){const t=n.style||{},i={};return NM(i,t,n),Object.assign(i,TN(n,e)),i}function AN(n,e){const t={},i=wN(n,e);return n.drag&&n.dragListener!==!1&&(t.draggable=!1,i.userSelect=i.WebkitUserSelect=i.WebkitTouchCallout="none",i.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(t.tabIndex=0),t.style=i,t}const IM=()=>({...Hm(),attrs:{}});function bN(n,e,t,i){const o=Ae.useMemo(()=>{const a=IM();return pM(a,e,gM(i),n.transformTemplate,n.style),{...a.attrs,style:{...a.style}}},[e]);if(n.style){const a={};NM(a,n.style,n),o.style={...a,...o.style}}return o}const CN=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Gm(n){return typeof n!="string"||n.includes("-")?!1:!!(CN.indexOf(n)>-1||/[A-Z]/u.test(n))}function RN(n,e,t,{latestValues:i},o,a=!1,u){const d=(u??Gm(n)?bN:AN)(e,i,o,n),h=SN(e,typeof n=="string",a),p=n!==Ae.Fragment?{...h,...d,ref:t}:{},{children:v}=e,g=Ae.useMemo(()=>Mn(v)?v.get():v,[v]);return Ae.createElement(n,{...p,children:g})}function PN({scrapeMotionValuesFromProps:n,createRenderState:e},t,i,o){return{latestValues:DN(t,i,o,n),renderState:e()}}function DN(n,e,t,i){const o={},a=i(n,{});for(const g in a)o[g]=gc(a[g]);let{initial:u,animate:c}=n;const d=Xc(n),h=rM(n);e&&h&&!d&&n.inherit!==!1&&(u===void 0&&(u=e.initial),c===void 0&&(c=e.animate));let p=t?t.initial===!1:!1;p=p||u===!1;const v=p?c:u;if(v&&typeof v!="boolean"&&!jc(v)){const g=Array.isArray(v)?v:[v];for(let x=0;x<g.length;x++){const S=Lm(n,g[x]);if(S){const{transitionEnd:T,transition:_,...M}=S;for(const A in M){let P=M[A];if(Array.isArray(P)){const C=p?P.length-1:0;P=P[C]}P!==null&&(o[A]=P)}for(const A in T)o[A]=T[A]}}}return o}const UM=n=>(e,t)=>{const i=Ae.useContext(Yc),o=Ae.useContext(vm),a=()=>PN(n,e,i,o);return t?a():gm(a)},LN=UM({scrapeMotionValuesFromProps:zm,createRenderState:Hm}),NN=UM({scrapeMotionValuesFromProps:vM,createRenderState:IM}),IN=Symbol.for("motionComponentSymbol");function UN(n,e,t){const i=Ae.useRef(t);Ae.useInsertionEffect(()=>{i.current=t});const o=Ae.useRef(null);return Ae.useCallback(a=>{var c;a&&((c=n.onMount)==null||c.call(n,a));const u=i.current;if(typeof u=="function")if(a){const d=u(a);typeof d=="function"&&(o.current=d)}else o.current?(o.current(),o.current=null):u(a);else u&&(u.current=a);e&&(a?e.mount(a):e.unmount())},[e])}const FM=Ae.createContext({});function Lo(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function FN(n,e,t,i,o,a){var P,C;const{visualElement:u}=Ae.useContext(Yc),c=Ae.useContext(PM),d=Ae.useContext(vm),h=Ae.useContext(qc),p=h.reducedMotion,v=h.skipAnimations,g=Ae.useRef(null),x=Ae.useRef(!1);i=i||c.renderer,!g.current&&i&&(g.current=i(n,{visualState:e,parent:u,props:t,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:p,skipAnimations:v,isSVG:a}),x.current&&g.current&&(g.current.manuallyAnimateOnMount=!0));const S=g.current,T=Ae.useContext(FM);S&&!S.projection&&o&&(S.type==="html"||S.type==="svg")&&ON(g.current,t,o,T);const _=Ae.useRef(!1);Ae.useInsertionEffect(()=>{S&&_.current&&S.update(t,d)});const M=t[jS],A=Ae.useRef(!!M&&typeof window<"u"&&!((P=window.MotionHandoffIsComplete)!=null&&P.call(window,M))&&((C=window.MotionHasOptimisedAnimation)==null?void 0:C.call(window,M)));return nS(()=>{x.current=!0,S&&(_.current=!0,window.MotionIsMounted=!0,S.updateFeatures(),S.scheduleRenderMicrotask(),A.current&&S.animationState&&S.animationState.animateChanges())}),Ae.useEffect(()=>{S&&(!A.current&&S.animationState&&S.animationState.animateChanges(),A.current&&(queueMicrotask(()=>{var N;(N=window.MotionHandoffMarkAsComplete)==null||N.call(window,M)}),A.current=!1),S.enteringChildren=void 0)}),S}function ON(n,e,t,i){const{layoutId:o,layout:a,drag:u,dragConstraints:c,layoutScroll:d,layoutRoot:h,layoutAnchor:p,layoutCrossfade:v}=e;n.projection=new t(n.latestValues,e["data-framer-portal-id"]?void 0:OM(n.parent)),n.projection.setOptions({layoutId:o,layout:a,alwaysMeasureLayout:!!u||c&&Lo(c),visualElement:n,animationType:typeof a=="string"?a:"both",initialPromotionConfig:i,crossfade:v,layoutScroll:d,layoutRoot:h,layoutAnchor:p})}function OM(n){if(n)return n.options.allowProjection!==!1?n.projection:OM(n.parent)}function Ch(n,{forwardMotionProps:e=!1,type:t}={},i,o){i&&_N(i);const a=t?t==="svg":Gm(n),u=a?NN:LN;function c(h,p){let v;const g={...Ae.useContext(qc),...h,layoutId:kN(h)},{isStatic:x}=g,S=EN(h),T=u(h,x);if(!x&&typeof window<"u"){BN();const _=VN(g);v=_.MeasureLayout,S.visualElement=FN(n,T,g,o,_.ProjectionNode,a)}return pe.jsxs(Yc.Provider,{value:S,children:[v&&S.visualElement?pe.jsx(v,{visualElement:S.visualElement,...g}):null,RN(n,h,UN(T,S.visualElement,p),T,x,e,a)]})}c.displayName=`motion.${typeof n=="string"?n:`create(${n.displayName??n.name??""})`}`;const d=Ae.forwardRef(c);return d[IN]=n,d}function kN({layoutId:n}){const e=Ae.useContext(tS).id;return e&&n!==void 0?e+"-"+n:n}function BN(n,e){Ae.useContext(PM).strict}function VN(n){const e=DM(),{drag:t,layout:i}=e;if(!t&&!i)return{};const o={...t,...i};return{MeasureLayout:t!=null&&t.isEnabled(n)||i!=null&&i.isEnabled(n)?o.MeasureLayout:void 0,ProjectionNode:o.ProjectionNode}}function zN(n,e){if(typeof Proxy>"u")return Ch;const t=new Map,i=(a,u)=>Ch(a,u,n,e),o=(a,u)=>i(a,u);return new Proxy(o,{get:(a,u)=>u==="create"?i:(t.has(u)||t.set(u,Ch(u,void 0,n,e)),t.get(u))})}const HN=(n,e)=>e.isSVG??Gm(n)?new EL(e):new vL(e,{allowProjection:n!==Ae.Fragment});class GN extends ls{constructor(e){super(e),e.animationState||(e.animationState=CL(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();jc(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)==null||e.call(this)}}let WN=0;class jN extends ls{constructor(){super(...arguments),this.id=WN++,this.isExitComplete=!1}update(){var a;if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:i}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===i)return;if(e&&i===!1){if(this.isExitComplete){const{initial:u,custom:c}=this.node.getProps();if(typeof u=="string"){const d=Gs(this.node,u,c);if(d){const{transition:h,transitionEnd:p,...v}=d;for(const g in v)(a=this.node.getValue(g))==null||a.jump(v[g])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const o=this.node.animationState.setActive("exit",!e);t&&!e&&o.then(()=>{this.isExitComplete=!0,t(this.id)})}mount(){const{register:e,onExitComplete:t}=this.node.presenceContext||{};t&&t(this.id),e&&(this.unmount=e(this.id))}unmount(){}}const XN={animation:{Feature:GN},exit:{Feature:jN}};function gl(n){return{point:{x:n.pageX,y:n.pageY}}}const qN=n=>e=>Fm(e)&&n(e,gl(e));function Ka(n,e,t,i){return il(n,e,qN(t),i)}const kM=({current:n})=>n?n.ownerDocument.defaultView:null,kx=(n,e)=>Math.abs(n-e);function YN(n,e){const t=kx(n.x,e.x),i=kx(n.y,e.y);return Math.sqrt(t**2+i**2)}const Bx=new Set(["auto","scroll"]);class BM{constructor(e,t,{transformPagePoint:i,contextWindow:o=window,dragSnapToOrigin:a=!1,distanceThreshold:u=3,element:c}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=x=>{this.handleScroll(x.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Qu(this.lastRawMoveEventInfo,this.transformPagePoint));const x=Rh(this.lastMoveEventInfo,this.history),S=this.startEvent!==null,T=YN(x.offset,{x:0,y:0})>=this.distanceThreshold;if(!S&&!T)return;const{point:_}=x,{timestamp:M}=yn;this.history.push({..._,timestamp:M});const{onStart:A,onMove:P}=this.handlers;S||(A&&A(this.lastMoveEvent,x),this.startEvent=this.lastMoveEvent),P&&P(this.lastMoveEvent,x)},this.handlePointerMove=(x,S)=>{this.lastMoveEvent=x,this.lastRawMoveEventInfo=S,this.lastMoveEventInfo=Qu(S,this.transformPagePoint),Ot.update(this.updatePoint,!0)},this.handlePointerUp=(x,S)=>{this.end();const{onEnd:T,onSessionEnd:_,resumeAnimation:M}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&M&&M(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const A=Rh(x.type==="pointercancel"?this.lastMoveEventInfo:Qu(S,this.transformPagePoint),this.history);this.startEvent&&T&&T(x,A),_&&_(x,A)},!Fm(e))return;this.dragSnapToOrigin=a,this.handlers=t,this.transformPagePoint=i,this.distanceThreshold=u,this.contextWindow=o||window;const d=gl(e),h=Qu(d,this.transformPagePoint),{point:p}=h,{timestamp:v}=yn;this.history=[{...p,timestamp:v}];const{onSessionStart:g}=t;g&&g(e,Rh(h,this.history)),this.removeListeners=hl(Ka(this.contextWindow,"pointermove",this.handlePointerMove),Ka(this.contextWindow,"pointerup",this.handlePointerUp),Ka(this.contextWindow,"pointercancel",this.handlePointerUp)),c&&this.startScrollTracking(c)}startScrollTracking(e){let t=e.parentElement;for(;t;){const i=getComputedStyle(t);(Bx.has(i.overflowX)||Bx.has(i.overflowY))&&this.scrollPositions.set(t,{x:t.scrollLeft,y:t.scrollTop}),t=t.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(e){const t=this.scrollPositions.get(e);if(!t)return;const i=e===window,o=i?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},a={x:o.x-t.x,y:o.y-t.y};a.x===0&&a.y===0||(i?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=a.x,this.lastMoveEventInfo.point.y+=a.y):this.history.length>0&&(this.history[0].x-=a.x,this.history[0].y-=a.y),this.scrollPositions.set(e,o),Ot.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),ar(this.updatePoint)}}function Qu(n,e){return e?{point:e(n.point)}:n}function Vx(n,e){return{x:n.x-e.x,y:n.y-e.y}}function Rh({point:n},e){return{point:n,delta:Vx(n,VM(e)),offset:Vx(n,$N(e)),velocity:KN(e,.1)}}function $N(n){return n[0]}function VM(n){return n[n.length-1]}function KN(n,e){if(n.length<2)return{x:0,y:0};let t=n.length-1,i=null;const o=VM(n);for(;t>=0&&(i=n[t],!(o.timestamp-i.timestamp>si(e)));)t--;if(!i)return{x:0,y:0};i===n[0]&&n.length>2&&o.timestamp-i.timestamp>si(e)*2&&(i=n[1]);const a=yi(o.timestamp-i.timestamp);if(a===0)return{x:0,y:0};const u={x:(o.x-i.x)/a,y:(o.y-i.y)/a};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function ZN(n,{min:e,max:t},i){return e!==void 0&&n<e?n=i?jt(e,n,i.min):Math.max(n,e):t!==void 0&&n>t&&(n=i?jt(t,n,i.max):Math.min(n,t)),n}function zx(n,e,t){return{min:e!==void 0?n.min+e:void 0,max:t!==void 0?n.max+t-(n.max-n.min):void 0}}function JN(n,{top:e,left:t,bottom:i,right:o}){return{x:zx(n.x,t,o),y:zx(n.y,e,i)}}function Hx(n,e){let t=e.min-n.min,i=e.max-n.max;return e.max-e.min<n.max-n.min&&([t,i]=[i,t]),{min:t,max:i}}function QN(n,e){return{x:Hx(n.x,e.x),y:Hx(n.y,e.y)}}function eI(n,e){let t=.5;const i=Fn(n),o=Fn(e);return o>i?t=el(e.min,e.max-i,n.min):i>o&&(t=el(n.min,n.max-o,e.min)),or(0,1,t)}function tI(n,e){const t={};return e.min!==void 0&&(t.min=e.min-n.min),e.max!==void 0&&(t.max=e.max-n.min),t}const Jp=.35;function nI(n=Jp){return n===!1?n=0:n===!0&&(n=Jp),{x:Gx(n,"left","right"),y:Gx(n,"top","bottom")}}function Gx(n,e,t){return{min:Wx(n,e),max:Wx(n,t)}}function Wx(n,e){return typeof n=="number"?n:n[e]||0}const iI=new WeakMap;class rI{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=fn(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:t=!1,distanceThreshold:i}={}){const{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;const a=v=>{t&&this.snapToCursor(gl(v).point),this.stopAnimation()},u=(v,g)=>{const{drag:x,dragPropagation:S,onDragStart:T}=this.getProps();if(x&&!S&&(this.openDragLock&&this.openDragLock(),this.openDragLock=U3(x),!this.openDragLock))return;this.latestPointerEvent=v,this.latestPanInfo=g,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Zi(M=>{let A=this.getAxisMotionValue(M).get()||0;if(nr.test(A)){const{projection:P}=this.visualElement;if(P&&P.layout){const C=P.layout.layoutBox[M];C&&(A=Fn(C)*(parseFloat(A)/100))}}this.originPoint[M]=A}),T&&Ot.update(()=>T(v,g),!1,!0),Gp(this.visualElement,"transform");const{animationState:_}=this.visualElement;_&&_.setActive("whileDrag",!0)},c=(v,g)=>{this.latestPointerEvent=v,this.latestPanInfo=g;const{dragPropagation:x,dragDirectionLock:S,onDirectionLock:T,onDrag:_}=this.getProps();if(!x&&!this.openDragLock)return;const{offset:M}=g;if(S&&this.currentDirection===null){this.currentDirection=oI(M),this.currentDirection!==null&&T&&T(this.currentDirection);return}this.updateAxis("x",g.point,M),this.updateAxis("y",g.point,M),this.visualElement.render(),_&&Ot.update(()=>_(v,g),!1,!0)},d=(v,g)=>{this.latestPointerEvent=v,this.latestPanInfo=g,this.stop(v,g),this.latestPointerEvent=null,this.latestPanInfo=null},h=()=>{const{dragSnapToOrigin:v}=this.getProps();(v||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:p}=this.getProps();this.panSession=new BM(e,{onSessionStart:a,onStart:u,onMove:c,onSessionEnd:d,resumeAnimation:h},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:p,distanceThreshold:i,contextWindow:kM(this.visualElement),element:this.visualElement.current})}stop(e,t){const i=e||this.latestPointerEvent,o=t||this.latestPanInfo,a=this.isDragging;if(this.cancel(),!a||!o||!i)return;const{velocity:u}=o;this.startAnimation(u);const{onDragEnd:c}=this.getProps();c&&Ot.postRender(()=>c(i,o))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:i}=this.getProps();!i&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,t,i){const{drag:o}=this.getProps();if(!i||!ec(e,o,this.currentDirection))return;const a=this.getAxisMotionValue(e);let u=this.originPoint[e]+i[e];this.constraints&&this.constraints[e]&&(u=ZN(u,this.constraints[e],this.elastic[e])),a.set(u)}resolveConstraints(){var a;const{dragConstraints:e,dragElastic:t}=this.getProps(),i=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(a=this.visualElement.projection)==null?void 0:a.layout,o=this.constraints;e&&Lo(e)?this.constraints||(this.constraints=this.resolveRefConstraints()):e&&i?this.constraints=JN(i.layoutBox,e):this.constraints=!1,this.elastic=nI(t),o!==this.constraints&&!Lo(e)&&i&&this.constraints&&!this.hasMutatedConstraints&&Zi(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=tI(i.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!Lo(e))return!1;const i=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;const a=fL(i,o.root,this.visualElement.getTransformPagePoint());let u=QN(o.layout.layoutBox,a);if(t){const c=t(lL(u));this.hasMutatedConstraints=!!c,c&&(u=lM(c))}return u}startAnimation(e){const{drag:t,dragMomentum:i,dragElastic:o,dragTransition:a,dragSnapToOrigin:u,onDragTransitionEnd:c}=this.getProps(),d=this.constraints||{},h=Zi(p=>{if(!ec(p,t,this.currentDirection))return;let v=d&&d[p]||{};(u===!0||u===p)&&(v={min:0,max:0});const g=o?200:1e6,x=o?40:1e7,S={type:"inertia",velocity:i?e[p]:0,bounceStiffness:g,bounceDamping:x,timeConstant:750,restDelta:1,restSpeed:10,...a,...v};return this.startAxisValueAnimation(p,S)});return Promise.all(h).then(c)}startAxisValueAnimation(e,t){const i=this.getAxisMotionValue(e);return Gp(this.visualElement,e),i.start(Dm(e,i,0,t,this.visualElement,!1))}stopAnimation(){Zi(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){const t=`_drag${e.toUpperCase()}`,i=this.visualElement.getProps(),o=i[t];return o||this.visualElement.getValue(e,(i.initial?i.initial[e]:void 0)||0)}snapToCursor(e){Zi(t=>{const{drag:i}=this.getProps();if(!ec(t,i,this.currentDirection))return;const{projection:o}=this.visualElement,a=this.getAxisMotionValue(t);if(o&&o.layout){const{min:u,max:c}=o.layout.layoutBox[t],d=a.get()||0;a.set(e[t]-jt(u,c,.5)+d)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:i}=this.visualElement;if(!Lo(t)||!i||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};Zi(u=>{const c=this.getAxisMotionValue(u);if(c&&this.constraints!==!1){const d=c.get();o[u]=eI({min:d,max:d},this.constraints[u])}});const{transformTemplate:a}=this.visualElement.getProps();this.visualElement.current.style.transform=a?a({},""):"none",i.root&&i.root.updateScroll(),i.updateLayout(),this.constraints=!1,this.resolveConstraints(),Zi(u=>{if(!ec(u,e,null))return;const c=this.getAxisMotionValue(u),{min:d,max:h}=this.constraints[u];c.set(jt(d,h,o[u]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;iI.set(this.visualElement,this);const e=this.visualElement.current,t=Ka(e,"pointerdown",h=>{const{drag:p,dragListener:v=!0}=this.getProps(),g=h.target,x=g!==e&&z3(g);p&&v&&!x&&this.start(h)});let i;const o=()=>{const{dragConstraints:h}=this.getProps();Lo(h)&&h.current&&(this.constraints=this.resolveRefConstraints(),i||(i=sI(e,h.current,()=>this.scalePositionWithinConstraints())))},{projection:a}=this.visualElement,u=a.addEventListener("measure",o);a&&!a.layout&&(a.root&&a.root.updateScroll(),a.updateLayout()),Ot.read(o);const c=il(window,"resize",()=>this.scalePositionWithinConstraints()),d=a.addEventListener("didUpdate",(({delta:h,hasLayoutChanged:p})=>{this.isDragging&&p&&(Zi(v=>{const g=this.getAxisMotionValue(v);g&&(this.originPoint[v]+=h[v].translate,g.set(g.get()+h[v].translate))}),this.visualElement.render())}));return()=>{c(),t(),u(),d&&d(),i&&i()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:i=!1,dragPropagation:o=!1,dragConstraints:a=!1,dragElastic:u=Jp,dragMomentum:c=!0}=e;return{...e,drag:t,dragDirectionLock:i,dragPropagation:o,dragConstraints:a,dragElastic:u,dragMomentum:c}}}function jx(n){let e=!0;return()=>{if(e){e=!1;return}n()}}function sI(n,e,t){const i=ex(n,jx(t)),o=ex(e,jx(t));return()=>{i(),o()}}function ec(n,e,t){return(e===!0||e===n)&&(t===null||t===n)}function oI(n,e=10){let t=null;return Math.abs(n.y)>e?t="y":Math.abs(n.x)>e&&(t="x"),t}class aI extends ls{constructor(e){super(e),this.removeGroupControls=Mi,this.removeListeners=Mi,this.controls=new rI(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Mi}update(){const{dragControls:e}=this.node.getProps(),{dragControls:t}=this.node.prevProps||{};e!==t&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const Ph=n=>(e,t)=>{n&&Ot.update(()=>n(e,t),!1,!0)};class lI extends ls{constructor(){super(...arguments),this.removePointerDownListener=Mi}onPointerDown(e){this.session=new BM(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:kM(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:i,onPanEnd:o}=this.node.getProps();return{onSessionStart:Ph(e),onStart:Ph(t),onMove:Ph(i),onEnd:(a,u)=>{delete this.session,o&&Ot.postRender(()=>o(a,u))}}}mount(){this.removePointerDownListener=Ka(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let Dh=!1;class uI extends Ae.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:i,layoutId:o}=this.props,{projection:a}=e;a&&(t.group&&t.group.add(a),i&&i.register&&o&&i.register(a),Dh&&a.root.didUpdate(),a.addEventListener("animationComplete",()=>{this.safeToRemove()}),a.setOptions({...a.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),vc.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:i,drag:o,isPresent:a}=this.props,{projection:u}=i;return u&&(u.isPresent=a,e.layoutDependency!==t&&u.setOptions({...u.options,layoutDependency:t}),Dh=!0,o||e.layoutDependency!==t||t===void 0||e.isPresent!==a?u.willUpdate():this.safeToRemove(),e.isPresent!==a&&(a?u.promote():u.relegate()||Ot.postRender(()=>{const c=u.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:e,layoutAnchor:t}=this.props,{projection:i}=e;i&&(i.options.layoutAnchor=t,i.root.didUpdate(),Um.postRender(()=>{!i.currentAnimation&&i.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:i}=this.props,{projection:o}=e;Dh=!0,o&&(o.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(o),i&&i.deregister&&i.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function zM(n){const[e,t]=gN(),i=Ae.useContext(tS);return pe.jsx(uI,{...n,layoutGroup:i,switchLayoutGroup:Ae.useContext(FM),isPresent:e,safeToRemove:t})}const cI={pan:{Feature:lI},drag:{Feature:aI,ProjectionNode:RM,MeasureLayout:zM}};function Xx(n,e,t){const{props:i}=n;n.animationState&&i.whileHover&&n.animationState.setActive("whileHover",t==="Start");const o="onHover"+t,a=i[o];a&&Ot.postRender(()=>a(e,gl(e)))}class fI extends ls{mount(){const{current:e}=this.node;e&&(this.unmount=O3(e,(t,i)=>(Xx(this.node,i,"Start"),o=>Xx(this.node,o,"End"))))}unmount(){}}class dI extends ls{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=hl(il(this.node.current,"focus",()=>this.onFocus()),il(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function qx(n,e,t){const{props:i}=n;if(n.current instanceof HTMLButtonElement&&n.current.disabled)return;n.animationState&&i.whileTap&&n.animationState.setActive("whileTap",t==="Start");const o="onTap"+(t==="End"?"":t),a=i[o];a&&Ot.postRender(()=>a(e,gl(e)))}class hI extends ls{mount(){const{current:e}=this.node;if(!e)return;const{globalTapTarget:t,propagate:i}=this.node.props;this.unmount=G3(e,(o,a)=>(qx(this.node,a,"Start"),(u,{success:c})=>qx(this.node,u,c?"End":"Cancel")),{useGlobalTarget:t,stopPropagation:(i==null?void 0:i.tap)===!1})}unmount(){}}const Qp=new WeakMap,Lh=new WeakMap,pI=n=>{const e=Qp.get(n.target);e&&e(n)},mI=n=>{n.forEach(pI)};function gI({root:n,...e}){const t=n||document;Lh.has(t)||Lh.set(t,{});const i=Lh.get(t),o=JSON.stringify(e);return i[o]||(i[o]=new IntersectionObserver(mI,{root:n,...e})),i[o]}function vI(n,e,t){const i=gI(e);return Qp.set(n,t),i.observe(n),()=>{Qp.delete(n),i.unobserve(n)}}const _I={some:0,all:1};class xI extends ls{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var d;(d=this.stopObserver)==null||d.call(this);const{viewport:e={}}=this.node.getProps(),{root:t,margin:i,amount:o="some",once:a}=e,u={root:t?t.current:void 0,rootMargin:i,threshold:typeof o=="number"?o:_I[o]},c=h=>{const{isIntersecting:p}=h;if(this.isInView===p||(this.isInView=p,a&&!p&&this.hasEnteredView))return;p&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",p);const{onViewportEnter:v,onViewportLeave:g}=this.node.getProps(),x=p?v:g;x&&x(h)};this.stopObserver=vI(this.node.current,u,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:t}=this.node;["amount","margin","root"].some(yI(e,t))&&this.startObserver()}unmount(){var e;(e=this.stopObserver)==null||e.call(this),this.hasEnteredView=!1,this.isInView=!1}}function yI({viewport:n={}},{viewport:e={}}={}){return t=>n[t]!==e[t]}const SI={inView:{Feature:xI},tap:{Feature:hI},focus:{Feature:dI},hover:{Feature:fI}},MI={layout:{ProjectionNode:RM,MeasureLayout:zM}},EI={...XN,...SI,...cI,...MI},HM=zN(EI,HN);function GM(n){const e=gm(()=>Xs(n)),{isStatic:t}=Ae.useContext(qc);if(t){const[,i]=Ae.useState(n);Ae.useEffect(()=>e.on("change",i),[])}return e}function WM(n,e){const t=GM(e()),i=()=>t.set(e());return i(),nS(()=>{const o=()=>Ot.preRender(i,!1,!0),a=n.map(u=>u.on("change",o));return()=>{a.forEach(u=>u()),ar(i)}}),t}function TI(n){Ya.current=[],n();const e=WM(Ya.current,n);return Ya.current=void 0,e}function wI(n,e,t,i){if(typeof n=="function")return TI(n);const a=typeof e=="function"?e:Q3(e,t,i),u=Array.isArray(n)?Yx(n,a):Yx([n],([d])=>a(d)),c=Array.isArray(n)?void 0:n.accelerate;return c&&!c.isTransformed&&typeof e!="function"&&Array.isArray(t)&&(i==null?void 0:i.clamp)!==!1&&(u.accelerate={...c,times:e,keyframes:t,isTransformed:!0}),u}function Yx(n,e){const t=gm(()=>[]);return WM(n,()=>{t.length=0;const i=n.length;for(let o=0;o<i;o++)t[o]=n[o].get();return e(t)})}function AI(n){const e=Ae.useRef(0),{isStatic:t}=Ae.useContext(qc);Ae.useEffect(()=>{if(t)return;const i=({timestamp:o,delta:a})=>{e.current||(e.current=o),n(o-e.current,a)};return Ot.update(i,!0),()=>ar(i)},[n])}const bI=(n,e)=>{const t=new Set([...Object.keys(n),...e.flatMap(o=>Object.keys(o))]),i={};return t.forEach(o=>{i[o]=[n[o],...e.map(a=>a[o])]}),i},tc=({text:n="",delay:e=200,className:t="",animateBy:i="words",direction:o="top",threshold:a=.1,rootMargin:u="0px",animationFrom:c,animationTo:d,easing:h=g=>g,onAnimationComplete:p,stepDuration:v=.35})=>{const g=i==="words"?n.split(" "):n.split(""),[x,S]=Ae.useState(!1),T=Ae.useRef(null);Ae.useEffect(()=>{if(!T.current)return;const F=new IntersectionObserver(([w])=>{w.isIntersecting&&(S(!0),F.unobserve(T.current))},{threshold:a,rootMargin:u});return F.observe(T.current),()=>F.disconnect()},[a,u]);const _=Ae.useMemo(()=>o==="top"?{filter:"blur(10px)",opacity:0,y:-50}:{filter:"blur(10px)",opacity:0,y:50},[o]),M=Ae.useMemo(()=>[{filter:"blur(5px)",opacity:.5,y:o==="top"?5:-5},{filter:"blur(0px)",opacity:1,y:0}],[o]),A=c??_,P=d??M,C=P.length+1,N=v*(C-1),I=Array.from({length:C},(F,w)=>C===1?0:w/(C-1));return pe.jsx("p",{ref:T,className:t,style:{display:"flex",flexWrap:"wrap"},children:g.map((F,w)=>{const D=bI(A,P),W={duration:N,times:I,delay:w*e/1e3};return W.ease=h,pe.jsxs(HM.span,{className:"inline-block will-change-[transform,filter,opacity]",initial:A,animate:x?D:A,transition:W,onAnimationComplete:w===g.length-1?p:void 0,children:[F===" "?" ":F,i==="words"&&w<g.length-1&&" "]},w)})})},$x=["G","D","Em","C","Am","F","Bm","A","E","Dm","G7","Cmaj7"];function CI(){const n=Ae.useMemo(()=>Array.from({length:15}).map((e,t)=>({id:t,text:$x[Math.floor(Math.random()*$x.length)],left:`${Math.random()*100}%`,top:`${Math.random()*100}%`,fontSize:`${Math.random()*2+1.5}rem`,animationDuration:`${Math.random()*10+15}s`,animationDelay:`-${Math.random()*20}s`,opacity:Math.random()*.07+.05})),[]);return pe.jsxs("div",{className:"absolute inset-0 overflow-hidden pointer-events-none z-0 select-none",children:[pe.jsx("style",{children:`
          @keyframes float-chord {
            0% {
              transform: translateY(0) translateX(0) rotate(0deg);
              opacity: 0;
            }
            10% {
              opacity: var(--target-opacity);
            }
            50% {
              transform: translateY(-40px) translateX(20px) rotate(5deg);
              opacity: var(--target-opacity);
            }
            90% {
              opacity: var(--target-opacity);
            }
            100% {
              transform: translateY(-80px) translateX(0) rotate(-5deg);
              opacity: 0;
            }
          }
        `}),n.map(e=>pe.jsx("div",{className:"absolute font-semibold tracking-wide",style:{left:e.left,top:e.top,fontSize:e.fontSize,filter:"blur(0.5px)",color:"rgba(255,255,255,0.08)",animationName:"float-chord",animationTimingFunction:"linear",animationIterationCount:"infinite",animationDuration:e.animationDuration,animationDelay:e.animationDelay,"--target-opacity":e.opacity},children:e.text},e.id))]})}const RI=({text:n,disabled:e=!1,speed:t=2,className:i="",color:o="#b5b5b5",shineColor:a="#ffffff",spread:u=120,yoyo:c=!1,pauseOnHover:d=!1,direction:h="left",delay:p=0})=>{const[v,g]=Ae.useState(!1),x=GM(0),S=Ae.useRef(0),T=Ae.useRef(null),_=Ae.useRef(h==="left"?1:-1),M=t*1e3,A=p*1e3;AI(F=>{if(e||v){T.current=null;return}if(T.current===null){T.current=F;return}const w=F-T.current;if(T.current=F,S.current+=w,c){const D=M+A,W=D*2,O=S.current%W;if(O<M){const $=O/M*100;x.set(_.current===1?$:100-$)}else if(O<D)x.set(_.current===1?100:0);else if(O<D+M){const Z=100-(O-D)/M*100;x.set(_.current===1?Z:100-Z)}else x.set(_.current===1?0:100)}else{const D=M+A,W=S.current%D;if(W<M){const O=W/M*100;x.set(_.current===1?O:100-O)}else x.set(_.current===1?100:0)}}),Ae.useEffect(()=>{_.current=h==="left"?1:-1,S.current=0,x.set(0)},[h]);const P=wI(x,F=>`${150-F*2}% center`),C=Ae.useCallback(()=>{d&&g(!0)},[d]),N=Ae.useCallback(()=>{d&&g(!1)},[d]),I={backgroundImage:`linear-gradient(${u}deg, ${o} 0%, ${o} 35%, ${a} 50%, ${o} 65%, ${o} 100%)`,backgroundSize:"200% auto",WebkitBackgroundClip:"text",backgroundClip:"text",WebkitTextFillColor:"transparent"};return pe.jsx(HM.span,{className:`shiny-text ${i}`,style:{...I,backgroundPosition:P},onMouseEnter:C,onMouseLeave:N,children:n})},PI=({onUpload:n})=>{const e=["G","D","Em","C"],[t,i]=Ae.useState(0),o=Ae.useRef(null);Ae.useEffect(()=>{const c=setInterval(()=>{i(d=>(d+1)%e.length)},1500);return()=>clearInterval(c)},[]);const a=()=>{var c;(c=o.current)==null||c.click()},u=c=>{const d=c.target.files[0];d&&n&&n(d)};return pe.jsx("div",{className:"w-full max-w-3xl mx-auto",children:pe.jsxs("div",{className:"relative w-full p-6",children:[pe.jsxs("div",{className:"flex justify-between items-center mb-10",children:[pe.jsx("h3",{className:"text-3xl font-poppins text-white/95 font-semibold tracking-tight",children:"Live Preview"}),pe.jsx("div",{className:"flex gap-1 items-end h-6 opacity-80",children:[...Array(5)].map((c,d)=>pe.jsx("div",{className:"w-1 bg-amber-400 rounded-t animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.5)]",style:{height:`${[40,75,100,65,40][d]}%`,animationDuration:"1s",animationDelay:`${d*.15}s`}},d))})]}),pe.jsxs("div",{className:"flex justify-center mb-10",children:[pe.jsx("input",{type:"file",ref:o,onChange:u,className:"hidden",accept:"audio/*"}),pe.jsx("button",{onClick:a,className:"btn-primary group/btn flex items-center gap-3 !rounded-full !px-8 !py-4 transition-transform duration-300 hover:scale-105",children:pe.jsx(RI,{text:"Upload musical piece",disabled:!1,speed:3,className:"font-poppins font-semibold text-lg",color:"#ffffff",shineColor:"#ffe4b5"})})]}),pe.jsx("div",{className:"relative pt-4 pb-2 px-2",children:pe.jsx("div",{className:"flex justify-between items-center gap-2",children:e.map((c,d)=>pe.jsx("div",{className:`
                relative px-6 py-2 md:px-8 md:py-3 rounded-full text-sm md:text-base font-semibold tracking-wide transition-all duration-300 ease-out cursor-default select-none font-poppins
                ${d===t?"scale-110 bg-gradient-to-br from-amber-400 to-orange-500 text-black shadow-[0_0_25px_rgba(245,158,11,0.5)] z-10":"bg-white/5 text-white/30 border border-white/5 blur-[0.5px]"}
              `,children:c},d))})})]})})},DI=({children:n,className:e="",spotlightColor:t="rgba(255, 255, 255, 0.25)"})=>{const i=Ae.useRef(null),o=a=>{if(!i.current)return;const u=i.current.getBoundingClientRect(),c=a.clientX-u.left,d=a.clientY-u.top;i.current.style.setProperty("--mouse-x",`${c}px`),i.current.style.setProperty("--mouse-y",`${d}px`),i.current.style.setProperty("--mouse-x-num",c),i.current.style.setProperty("--mouse-y-num",d)};return pe.jsx("div",{ref:i,onMouseMove:o,className:`card-spotlight ${e}`,style:{"--spotlight-color":t},children:n})},LI="http://127.0.0.1:8001";function NI(n){const e=(n==null?void 0:n.analysis)||n||{},t=Array.isArray(e.chord_timeline)?e.chord_timeline:(e.chords||[]).map((i,o)=>({start:o*2,end:o*2+2,chord:i,confidence:1}));return{song_key:{name:e.key||"Unknown",confidence:1},tempo_bpm:e.tempo_bpm||0,chord_timeline:t,guitar_version:{capo:e.capo?Number(e.capo):0,open_chords:e.open_chords||e.chords||[]},strumming_pattern:{notation:e.strumming_notation||"Unknown",rhythmic_feel:e.rhythmic_feel||"Standard",complexity:"Normal"},progression:e.progression||[]}}function II(){const[n,e]=Ae.useState(null),[t,i]=Ae.useState(!1),[o,a]=Ae.useState(null),u=async d=>{i(!0),a(null),e(null);const h=new FormData;h.append("file",d);try{const p=await rn.post(`${LI}/upload`,h),v=NI(p.data);e(v)}catch(p){a("Analysis failed. Please try again."),console.error(p)}finally{i(!1)}},c=()=>{e(null),a(null)};return pe.jsxs("div",{className:"relative min-h-screen w-full overflow-hidden bg-ink text-slate-200 antialiased selection:bg-highlight/30 selection:text-highlight",children:[pe.jsx("div",{className:"fixed inset-0 z-0 opacity-60",children:pe.jsx(C2,{colors:["#DA2C38","#F28C28","#F2D45C"],mouseForce:100,cursorSize:120,isViscous:!0,viscous:50,iterationsViscous:32,iterationsPoisson:32,resolution:.5,dt:.008,isBounce:!1,autoDemo:!0,autoSpeed:.2,autoIntensity:2.2,takeoverDuration:.25,autoResumeDelay:3e3,autoRampDuration:.6})}),pe.jsx("div",{className:"fixed inset-0 z-0 bg-ink/70 backdrop-blur-[20px] pointer-events-none"}),pe.jsx(CI,{}),pe.jsx(R2,{sparkColor:"#F2D45C",sparkSize:10,sparkRadius:15,sparkCount:8,duration:400,children:pe.jsxs("main",{className:"relative z-10 container mx-auto px-6 py-12 min-h-screen flex flex-col justify-center",children:[pe.jsxs("header",{className:"absolute top-8 left-6 md:left-12 flex items-center space-x-3",children:[pe.jsx("div",{className:"w-3 h-3 rounded-full bg-gradient-to-r from-primary to-secondary animate-pulse"}),pe.jsxs("h1",{className:"font-display text-xl tracking-tight text-white/90",children:["Fret",pe.jsx("span",{className:"font-light text-white/50",children:"Sense"})]})]}),pe.jsxs("div",{className:"w-full max-w-5xl mx-auto transition-all duration-700 ease-out",children:[!n&&!t&&pe.jsxs("div",{className:"flex flex-col items-center justify-center min-h-[60vh] space-y-12",children:[pe.jsxs("div",{className:"text-center space-y-6 max-w-2xl",children:[pe.jsxs("div",{className:"flex flex-col items-center gap-2",children:[pe.jsx(tc,{text:"Hear it.",className:"text-6xl md:text-8xl font-display font-medium leading-none tracking-tighter text-white drop-shadow-2xl justify-center mb-0",delay:150,animateBy:"words",direction:"top"}),pe.jsxs("div",{className:"flex flex-wrap justify-center gap-x-4",children:[" ",pe.jsx(tc,{text:"See it.",className:"text-6xl md:text-8xl font-display font-medium leading-none tracking-tighter text-secondary drop-shadow-2xl justify-center",delay:300,animateBy:"words",direction:"top"}),pe.jsx(tc,{text:"Play it.",className:"text-6xl md:text-8xl font-display font-medium leading-none tracking-tighter text-accent drop-shadow-2xl justify-center",delay:450,animateBy:"words",direction:"top"})]})]}),pe.jsx("h3",{className:"hidden",children:"Hear it. See it. Play it."})," ",pe.jsx(tc,{text:"Unveil the soul of your music. See harmony, rhythm, and emotion come alive.",className:"text-lg md:text-xl text-white/80 font-light max-w-lg mx-auto leading-relaxed justify-center text-center mt-4",delay:50,animateBy:"words",direction:"top"})]}),pe.jsx(DI,{className:"w-full max-w-3xl rounded-[2.5rem] border border-white/10 bg-black/40 backdrop-blur-md shadow-2xl",spotlightColor:"rgba(242, 140, 40, 0.4)",children:pe.jsx(PI,{onUpload:u})})]}),t&&pe.jsxs("div",{className:"flex flex-col items-center justify-center min-h-[50vh] space-y-8 animate-in fade-in zoom-in duration-700",children:[pe.jsxs("div",{className:"relative w-24 h-24",children:[pe.jsx("div",{className:"absolute inset-0 rounded-full border-2 border-secondary/30 animate-ping"}),pe.jsx("div",{className:"absolute inset-2 rounded-full border-2 border-accent/50 animate-spin"}),pe.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:pe.jsx("div",{className:"w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]"})})]}),pe.jsx("h3",{className:"text-2xl font-display font-light tracking-wide animate-pulse",children:"Analysing frequencies..."})]}),n&&pe.jsx(m1,{data:n,onReset:c}),o&&pe.jsxs("div",{className:"fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-4 rounded-full bg-highlight/10 border border-highlight/20 backdrop-blur-xl flex items-center space-x-3 shadow-2xl animate-in slide-in-from-bottom-5",children:[pe.jsx("svg",{className:"w-5 h-5 text-highlight",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:pe.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"})}),pe.jsx("span",{className:"text-orange-100 font-medium",children:o}),pe.jsx("button",{onClick:()=>a(null),className:"ml-4 text-orange-300 hover:text-white transition-colors",children:pe.jsx("svg",{className:"w-4 h-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:pe.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]})]})]})})]})}NT.createRoot(document.getElementById("root")).render(pe.jsx(AT.StrictMode,{children:pe.jsx(II,{})}));
